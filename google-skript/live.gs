/**
 * Lernportal Live (01.12.2026, Version 2 ab 01.12.2026 nachmittags, Version 3 ab 19.12.2026, Version 4 ab 29.12.2026)
 * Zeigt der Station während der Lektion, wer gerade im Lernportal übt, wer es verlassen hat
 * und wer seit ein paar Minuten nichts mehr eingibt.
 * Version 3 (19.12.2026, Wunsch René): zählt zusätzlich die Seitenaufrufe pro Tag für Renés iPhone-App «Lernportal»
 * (siehe unten «Seitenaufrufe pro Tag»).
 * Version 4 (29.12.2026, Wunsch René): nimmt Fragen an, die Kinder im Fragen-Helfer «An Herrn Amro senden»
 * (siehe unten «Fragen der Kinder»). Lesen kann sie nur Renés iPhone-App «Lernportal» oder die Station.
 *
 * Datenschutz:
 * - Die Tablets schicken nur ihre Glückszahl (nie einen Namen), den Zustand und den Namen des Trainers.
 * - Live speichert NICHTS dauerhaft: keine Tabelle, nur der Zwischenspeicher (CacheService).
 *   Einträge verfallen nach höchstens 3 Stunden von selbst.
 * - Dauerhaft bleibt nur die Zählung der Seitenaufrufe: pro Tag, Fach und Glückszahl eine Anzahl
 *   (keine Uhrzeit, keine Gerätekennung, kein Trainer), nach AUFRUFE_TAGE Tagen gelöscht –
 *   und die gesendeten Fragen: nur Text, Fach und Tag, nie wer gefragt hat, nach FRAGEN_TAGE Tagen gelöscht.
 * - Angenommen wird nur, solange die Lehrperson in der Station «Live» gestartet hat. Sonst verwirft das Skript
 *   die Meldungen sofort (z. B. bei den Hausaufgaben zu Hause).
 * - «Live beenden» in der Station löscht alles sofort.
 * - Lesen, starten und beenden darf nur die Station (Schlüssel, wie bei uebungen.gs).
 *
 * Zustände: da · ruhig (3 Min. keine Eingabe) · nebenher (Portal sichtbar, aber anderes Fenster aktiv)
 *           · weg (Portal nicht sichtbar) · extern (Link hinaus) · zu (Seite im Portal gewechselt → Eintrag löschen)
 * Version 2: Jede geöffnete Seite (Tab, Fenster) hat einen eigenen Eintrag «Gerät|Seite». Die Station nimmt pro Kind
 * den besten Zustand – ein zweiter, liegengebliebener Tab macht ein arbeitendes Kind nicht mehr rot.
 * Tablets ohne gespeicherte Glückszahl melden sich ohne Zahl («anon») – die Station zählt sie.
 *
 * Einrichten (eigenes Apps-Script-Projekt «Lernportal Live», nicht in der Tabelle):
 * 1. script.google.com → Neues Projekt → diesen Inhalt hineinkopieren → speichern.
 * 2. Bereitstellen → Neue Bereitstellung → Typ «Web-App» · Ausführen als: «Ich» · Zugriff: «Jeder».
 *    Neue Version: Bereitstellen → Bereitstellungen verwalten → Stift → Version «Neue Version» → Bereitstellen (URL bleibt).
 * 3. Die Web-App-URL (endet auf /exec) in lp-live.js (ENDPOINT) und in der Station (LIVE_URL – nicht in QUELLEN!) eintragen.
 * Der Schlüssel der Station meldet sich beim ersten Abruf selbst an (Skripteigenschaft «SCHLUESSEL»).
 * Neu einrichten: Projekteinstellungen → Skripteigenschaften → «SCHLUESSEL» löschen.
 */

const LIVE_CACHE_S = 3 * 3600;          // höchstens 3 Stunden im Zwischenspeicher
const LIVE_MIN = 5, LIVE_MAX = 180;     // Live läuft 5 bis 180 Minuten
const LIVE_ZAHLEN = 99;                 // Glückszahlen 1–21, dazu Platz für Test-Zahlen
const LIVE_ZUSTAENDE = ["da", "weg", "ruhig", "nebenher", "extern", "zu"];
const LIVE_VERGESSEN_MS = 60 * 60000;   // Seiten, die sich so lange nicht gemeldet haben, vergessen
const LIVE_PRO_GERAET = 6;              // höchstens so viele Seiten pro Gerät merken (die neuesten)

function liveJson_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function liveCache_() { return CacheService.getScriptCache(); }

/* Läuft Live gerade? → {bis: ms} oder null */
function liveAktiv_(c) {
  let a = null;
  try { a = JSON.parse(c.get("aktiv") || "null"); } catch (x) {}
  return a && Number(a.bis) > Date.now() ? a : null;
}

/* Zugang wie in uebungen.gs: Der Schlüssel der Station meldet sich beim allerersten Mal an. */
function liveZugang_(schluessel, einrichten) {
  schluessel = String(schluessel || "");
  const props = PropertiesService.getScriptProperties();
  const gespeichert = props.getProperty("SCHLUESSEL");
  if (gespeichert) return schluessel === gespeichert ? "ok" : "falsch";
  if (!einrichten || !/^[A-Za-z0-9_-]{24,}$/.test(schluessel)) return "fehlt";
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const nochmal = props.getProperty("SCHLUESSEL");
    if (nochmal) return schluessel === nochmal ? "ok" : "falsch";
    props.setProperty("SCHLUESSEL", schluessel);
    return "ok";
  } finally { lock.releaseLock(); }
}

const LIVE_MELDUNG = {
  falsch: "Der Schlüssel dieser Station passt nicht zum Live-Dienst.",
  fehlt: "Der Live-Dienst ist noch nicht eingerichtet."
};

const liveText_ = function (v, n) { return String(v == null ? "" : v).replace(/[<>|]/g, "").slice(0, n); };

/* Einträge aufräumen: alte Seiten vergessen, pro Gerät nur die neuesten behalten */
function liveAufraeumen_(eintraege) {
  const jetzt = Date.now(), proGeraet = {};
  Object.keys(eintraege).forEach(function (k) {
    if (jetzt - Number(eintraege[k].r) > LIVE_VERGESSEN_MS) { delete eintraege[k]; return; }
    const g = k.split("|")[0];
    (proGeraet[g] = proGeraet[g] || []).push(k);
  });
  Object.keys(proGeraet).forEach(function (g) {
    const ks = proGeraet[g].sort(function (a, b) { return Number(eintraege[b].r) - Number(eintraege[a].r); });
    ks.slice(LIVE_PRO_GERAET).forEach(function (k) { delete eintraege[k]; });
  });
  return eintraege;
}

/* Meldungen der Tablets (POST, Text als JSON) */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return liveJson_({ ok: false, fehler: "Ungültige Anfrage" }); }
  if (d && d.typ === "aufruf") return liveJson_(aufrufZaehlen_(d));
  if (d && d.typ === "frage") return liveJson_(frageMerken_(d));
  if (!d || d.typ !== "live") return liveJson_({ ok: false, fehler: "Unbekannter Typ" });
  const g = String(d.glueckszahl || "").replace(/\D/g, "");
  if (g && (+g < 1 || +g > LIVE_ZAHLEN)) return liveJson_({ ok: false, fehler: "Glückszahl ungültig" });
  const c = liveCache_();
  const a = liveAktiv_(c);
  if (!a) return liveJson_({ ok: true, aktiv: false });   // Live ist aus: nichts speichern
  const z = LIVE_ZUSTAENDE.indexOf(d.zustand) >= 0 ? d.zustand : "da";
  const geraet = liveText_(d.geraet, 24) || "?";
  const seite = liveText_(d.inst, 12) || "v1";            // Version 1 der Tablets kannte keine Seiten-Kennung
  const t = Number(d.t) || 0, seit = Number(d.seit) || t;
  const key = g ? "k:" + (+g) : "anon";
  const id = geraet + "|" + seite;
  const lock = LockService.getScriptLock();
  let gesperrt = false;
  try { gesperrt = lock.tryLock(5000); } catch (x) {}
  try {
    let eintraege = {};
    try { eintraege = JSON.parse(c.get(key) || "{}") || {}; } catch (x) {}
    const alt = eintraege[id];
    /* Meldungen derselben Seite können sich überholen – die neuere zählt */
    if (alt && Number(alt.t) > t) return liveJson_({ ok: true, aktiv: true, bis: a.bis });
    if (z === "zu") delete eintraege[id];
    else eintraege[id] = { z: z, s: liveText_(d.seite, 60), ziel: liveText_(d.ziel, 60), t: t, seit: Math.min(seit, t), r: Date.now() };
    /* Diese Seite hat im selben Tab eine andere ersetzt: deren Eintrag löschen (falls ihr «zu» unterwegs verloren ging) */
    const alteSeite = liveText_(d.ersetzt, 12);
    if (alteSeite && alteSeite !== seite) {
      delete eintraege[geraet + "|" + alteSeite];
      const ag = String(d.ersetzt_gz || "").replace(/\D/g, "");
      const aKey = ag && +ag >= 1 && +ag <= LIVE_ZAHLEN ? "k:" + (+ag) : "anon";
      if (aKey !== key) {
        try {
          const andere = JSON.parse(c.get(aKey) || "{}") || {};
          if (andere[geraet + "|" + alteSeite]) { delete andere[geraet + "|" + alteSeite]; c.put(aKey, JSON.stringify(andere), LIVE_CACHE_S); }
        } catch (x) {}
      }
    }
    c.put(key, JSON.stringify(liveAufraeumen_(eintraege)), LIVE_CACHE_S);
  } finally { if (gesperrt) lock.releaseLock(); }
  return liveJson_({ ok: true, aktiv: true, bis: a.bis });
}

/* Station (Skript-Tag/JSONP):
 *   ohne aktion                → Funktionstest
 *   aktion=status              → Live an/aus und alle Meldungen
 *   aktion=start&minuten=60    → Live starten bzw. verlängern
 *   aktion=stop                → Live beenden und alles löschen
 *   aktion=aufrufe&tage=31     → Seitenaufrufe pro Tag (auch mit dem Schlüssel der iPhone-App, siehe unten)
 *   aktion=fragen              → Fragen der Kinder (ebenso, siehe unten); dazu frage-erledigt, frage-offen, frage-loeschen mit &nr=… */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const cb = String(p.callback || "");
  const antwort = function (obj) {
    if (/^[A-Za-z_][\w.]*$/.test(cb)) {
      return ContentService.createTextOutput(cb + "(" + JSON.stringify(obj) + ");").setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return liveJson_(obj);
  };
  const aktion = String(p.aktion || "");
  if (!aktion) return liveJson_({ ok: true, bereit: true, dienst: "lernportal-live", version: 4, aufrufe: true, fragen: true, eingerichtet: !!PropertiesService.getScriptProperties().getProperty("SCHLUESSEL") });
  /* Seitenaufrufe und Fragen: Station oder iPhone-App (eigener Schlüssel, gilt nur hierfür) – vor dem Live-Zugang,
     damit sich der Schlüssel der App nie als Schlüssel der Station anmelden kann */
  if (aktion === "aufrufe" || FRAGEN_AKTIONEN.indexOf(aktion) >= 0) {
    const za = liveZugang_(p.schluessel, false) === "ok" ? "ok" : appZugang_(p.schluessel, p.einrichten === "1");
    if (za !== "ok") return antwort({ ok: false, grund: za, fehler: za === "falsch" ? "Der Schlüssel dieser App passt nicht zum Live-Dienst." : LIVE_MELDUNG.fehlt });
    try { return antwort(aktion === "aufrufe" ? aufrufeLesen_(p.tage) : fragen_(aktion, p.nr)); } catch (err) { return antwort({ ok: false, fehler: String(err) }); }
  }
  const z = liveZugang_(p.schluessel, p.einrichten === "1");
  if (z !== "ok") return antwort({ ok: false, grund: z, fehler: LIVE_MELDUNG[z] });
  const c = liveCache_();
  try {
    if (aktion === "start") {
      const min = Math.max(LIVE_MIN, Math.min(LIVE_MAX, Number(p.minuten) || 60));
      c.put("aktiv", JSON.stringify({ bis: Date.now() + min * 60000, start: Date.now() }), Math.min(LIVE_CACHE_S, min * 60 + 60));
      return antwort(liveStatus_(c));
    }
    if (aktion === "stop") {
      c.remove("aktiv");
      c.removeAll(liveKeys_());
      return antwort(liveStatus_(c));
    }
    if (aktion === "status") return antwort(liveStatus_(c));
  } catch (err) { return antwort({ ok: false, fehler: String(err) }); }
  return antwort({ ok: false, fehler: "Unbekannte Aktion" });
}

function liveKeys_() {
  const k = ["anon"];
  for (let i = 1; i <= LIVE_ZAHLEN; i++) k.push("k:" + i);
  return k;
}

function liveStatus_(c) {
  const a = liveAktiv_(c);
  const kinder = {};
  let anon = {};
  if (a) {
    const alle = c.getAll(liveKeys_());
    Object.keys(alle).forEach(function (key) {
      let v = {};
      try { v = JSON.parse(alle[key]) || {}; } catch (x) {}
      if (key === "anon") anon = v; else kinder[key.slice(2)] = v;
    });
  }
  return { ok: true, version: 2, aktiv: !!a, bis: a ? a.bis : 0, start: a ? a.start : 0, jetzt: Date.now(), kinder: kinder, anon: anon };
}

/* =====================================================================
 * Seitenaufrufe pro Tag (Version 3, 19.12.2026, Wunsch René)
 * - Jede Seite im Lernportal meldet beim Öffnen einmal {typ:"aufruf", fach, glueckszahl} (lp-live.js),
 *   auch wenn Live aus ist. Nicht gezählt: Renés Apps, ?vorschau, eingebettete Seiten.
 * - Gespeichert pro Tag in einer Skripteigenschaft «aufrufe:JJJJ-MM-TT» = {"Fach|Glückszahl": Anzahl}.
 *   Glückszahl 0 = ohne Glückszahl. Fächer siehe AUFRUFE_FAECHER, sonst «Andere».
 * - Lesen: ?aktion=aufrufe&tage=31&schluessel=… → {ok, heute, tage:{"JJJJ-MM-TT":{…}}}
 *   mit dem Schlüssel der Station oder dem der iPhone-App «Lernportal» (Skripteigenschaft «SCHLUESSEL_APP»;
 *   meldet sich beim ersten Abruf mit einrichten=1 selbst an. Neu einrichten: «SCHLUESSEL_APP» löschen).
 * ===================================================================== */
const AUFRUFE_TAGE = 400;               // so lange bleiben die Zählungen, dann werden sie gelöscht
const AUFRUFE_TZ = "Europe/Zurich";
const AUFRUFE_FAECHER = ["Portal", "Mathe", "Deutsch", "Englisch", "Französisch", "NMG", "M&I", "Filme"];
const AUFRUFE_PREFIX = "aufrufe:";

function aufrufTag_(ms) { return Utilities.formatDate(new Date(ms), AUFRUFE_TZ, "yyyy-MM-dd"); }

function appZugang_(schluessel, einrichten) {
  schluessel = String(schluessel || "");
  const props = PropertiesService.getScriptProperties();
  const gespeichert = props.getProperty("SCHLUESSEL_APP");
  if (gespeichert) return schluessel === gespeichert ? "ok" : "falsch";
  if (!einrichten || !/^[A-Za-z0-9_-]{32,}$/.test(schluessel)) return "fehlt";
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const nochmal = props.getProperty("SCHLUESSEL_APP");
    if (nochmal) return schluessel === nochmal ? "ok" : "falsch";
    props.setProperty("SCHLUESSEL_APP", schluessel);
    return "ok";
  } finally { lock.releaseLock(); }
}

/* Eine Meldung zählen */
function aufrufZaehlen_(d) {
  const g = String(d.glueckszahl || "").replace(/\D/g, "");
  const gz = g && +g >= 1 && +g <= LIVE_ZAHLEN ? String(+g) : "0";
  const fach = AUFRUFE_FAECHER.indexOf(String(d.fach || "")) >= 0 ? String(d.fach) : "Andere";
  const tag = aufrufTag_(Date.now());
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  let gesperrt = false;
  try { gesperrt = lock.tryLock(8000); } catch (x) {}
  try {
    let z = {};
    try { z = JSON.parse(props.getProperty(AUFRUFE_PREFIX + tag) || "{}") || {}; } catch (x) {}
    const k = fach + "|" + gz;
    z[k] = (Number(z[k]) || 0) + 1;
    const text = JSON.stringify(z);
    try { props.setProperty(AUFRUFE_PREFIX + tag, text); }
    catch (voll) { aufrufeAufraeumen_(props, tag, true); props.setProperty(AUFRUFE_PREFIX + tag, text); }
    if (props.getProperty("aufrufe-geraeumt") !== tag) aufrufeAufraeumen_(props, tag, false);
  } finally { if (gesperrt) lock.releaseLock(); }
  return { ok: true };
}

/* Alte Tage löschen (einmal pro Tag). knapp = Speicher voll: zusätzlich die ältesten 30 Tage löschen. */
function aufrufeAufraeumen_(props, heute, knapp) {
  const grenze = aufrufTag_(Date.now() - AUFRUFE_TAGE * 864e5);
  const tage = props.getKeys().filter(function (k) { return k.indexOf(AUFRUFE_PREFIX) === 0; }).sort();
  tage.forEach(function (k, i) {
    if (k.slice(AUFRUFE_PREFIX.length) < grenze || (knapp && i < 30 && k.slice(AUFRUFE_PREFIX.length) !== heute)) props.deleteProperty(k);
  });
  props.setProperty("aufrufe-geraeumt", heute);
}

/* Die letzten «tage» Tage für die App (Tage ohne Aufrufe fehlen in der Antwort) */
function aufrufeLesen_(tage) {
  tage = Math.max(1, Math.min(AUFRUFE_TAGE, Math.floor(Number(tage)) || 31));
  const jetzt = Date.now(), von = aufrufTag_(jetzt - (tage - 1) * 864e5);
  const alle = PropertiesService.getScriptProperties().getProperties(), aus = {};
  Object.keys(alle).forEach(function (k) {
    if (k.indexOf(AUFRUFE_PREFIX) !== 0) return;
    const tag = k.slice(AUFRUFE_PREFIX.length);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tag) || tag < von) return;
    try { aus[tag] = JSON.parse(alle[k]) || {}; } catch (x) {}
  });
  return { ok: true, version: 3, heute: aufrufTag_(jetzt), von: von, tage: aus };
}

/* =====================================================================
 * Fragen der Kinder an Herrn Amro (Version 4, 29.12.2026, Wunsch René)
 * - Findet der Fragen-Helfer (fragen-helfer.js) nichts, kann das Kind die Frage senden: {typ:"frage", frage, fach, gezeigt}.
 *   Kein Name, keine Glückszahl, keine Gerätekennung, keine Uhrzeit – nur der Tag.
 * - Gespeichert als Skripteigenschaft «frage:00001» = {t: Tag, f: Frage, a: Fach, g: vom Helfer gezeigt, n: wie oft gefragt, e: erledigt am}.
 *   Dieselbe Frage nochmals: nur n + 1.
 * - Gelöscht wird von selbst: offene nach FRAGEN_TAGE, erledigte nach FRAGEN_ERLEDIGT_TAGE Tagen.
 * - Lesen, erledigen, löschen: ?aktion=fragen | frage-erledigt&nr=… | frage-offen&nr=… | frage-loeschen&nr=…, je mit Schlüssel
 *   → immer {ok, heute, fragen:[{nr, tag, frage, fach, gezeigt, anzahl, erledigt}]}, neueste zuerst
 * ===================================================================== */
const FRAGEN_TAGE = 60, FRAGEN_ERLEDIGT_TAGE = 14;
const FRAGEN_MAX = 200, FRAGEN_PRO_TAG = 80;   // Schutz, falls jemand den Dienst zumüllt (für die ganze Klasse zusammen)
const FRAGEN_PREFIX = "frage:";
const FRAGEN_AKTIONEN = ["fragen", "frage-erledigt", "frage-offen", "frage-loeschen"];
const FRAGEN_FAECHER = ["Mathe", "Deutsch", "Englisch", "NMG", "Medien und Informatik"];

const frageText_ = function (v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); };
const frageGleich_ = function (v) { return String(v).toLowerCase().replace(/[^a-z0-9äöüàâéèêëïîôùûç]+/g, " ").trim(); };

/* Alle gespeicherten Fragen nach Nummer; abgelaufene werden gleich gelöscht */
function fragenAlle_(props) {
  const alle = props.getProperties(), aus = [];
  const alt = aufrufTag_(Date.now() - FRAGEN_TAGE * 864e5), altErledigt = aufrufTag_(Date.now() - FRAGEN_ERLEDIGT_TAGE * 864e5);
  Object.keys(alle).forEach(function (k) {
    if (k.indexOf(FRAGEN_PREFIX) !== 0) return;
    let x = null;
    try { x = JSON.parse(alle[k]); } catch (err) {}
    if (!x || !x.f || x.t < alt || (x.e && x.e < altErledigt)) { props.deleteProperty(k); return; }
    x.nr = +k.slice(FRAGEN_PREFIX.length);
    aus.push(x);
  });
  return aus.sort(function (a, b) { return a.nr - b.nr; });
}

const frageKey_ = function (nr) { return FRAGEN_PREFIX + ("0000" + nr).slice(-5); };
function frageSichern_(props, x) {
  props.setProperty(frageKey_(x.nr), JSON.stringify({ t: x.t, f: x.f, a: x.a, g: x.g, n: x.n, e: x.e || "" }));
}

/* Eine Frage annehmen. ok:false → das Kind sieht «Das hat nicht geklappt» und kann es nochmals versuchen. */
function frageMerken_(d) {
  const text = frageText_(d.frage, 160);
  if (frageGleich_(text).length < 3) return { ok: false, fehler: "Leere Frage" };
  const fach = FRAGEN_FAECHER.indexOf(String(d.fach || "")) >= 0 ? String(d.fach) : "";
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  let gesperrt = false;
  try { gesperrt = lock.tryLock(10000); } catch (x) {}
  if (!gesperrt) return { ok: false, fehler: "Besetzt" };
  try {
    const heute = aufrufTag_(Date.now()), alle = fragenAlle_(props);
    if (alle.reduce(function (s, x) { return s + (x.t === heute ? x.n : 0); }, 0) >= FRAGEN_PRO_TAG) return { ok: false, fehler: "Heute sind schon sehr viele Fragen gekommen" };
    const gleich = alle.filter(function (x) { return !x.e && frageGleich_(x.f) === frageGleich_(text); })[0];
    if (gleich) { gleich.n = (Number(gleich.n) || 1) + 1; gleich.t = heute; frageSichern_(props, gleich); return { ok: true }; }
    /* voll: zuerst die älteste erledigte, sonst die älteste Frage löschen */
    if (alle.length >= FRAGEN_MAX) props.deleteProperty(frageKey_((alle.filter(function (x) { return x.e; })[0] || alle[0]).nr));
    const nr = Math.max(Number(props.getProperty("fragen-nr")) || 0, alle.length ? alle[alle.length - 1].nr : 0) % 99999 + 1;
    frageSichern_(props, { nr: nr, t: heute, f: text, a: fach, g: frageText_(d.gezeigt, 60), n: 1 });
    props.setProperty("fragen-nr", String(nr));
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* Lesen, erledigen, wieder öffnen, löschen – die Antwort ist immer die aktuelle Liste */
function fragen_(aktion, nr) {
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let alle = fragenAlle_(props);
    const heute = aufrufTag_(Date.now()), x = alle.filter(function (y) { return y.nr === Number(nr); })[0];
    if (aktion === "frage-loeschen" && x) { props.deleteProperty(frageKey_(x.nr)); alle = alle.filter(function (y) { return y !== x; }); }
    if ((aktion === "frage-erledigt" || aktion === "frage-offen") && x) { x.e = aktion === "frage-erledigt" ? heute : ""; frageSichern_(props, x); }
    return { ok: true, version: 4, heute: heute, fragen: alle.reverse().map(function (y) {
      return { nr: y.nr, tag: y.t, frage: y.f, fach: y.a || "", gezeigt: y.g || "", anzahl: Number(y.n) || 1, erledigt: y.e || "" };
    }) };
  } finally { lock.releaseLock(); }
}
