/**
 * Lernportal Live (01.12.2026, Version 2 ab 01.12.2026 nachmittags)
 * Zeigt der Station während der Lektion, wer gerade im Lernportal übt, wer es verlassen hat
 * und wer seit ein paar Minuten nichts mehr eingibt.
 *
 * Datenschutz:
 * - Die Tablets schicken nur ihre Glückszahl (nie einen Namen), den Zustand und den Namen des Trainers.
 * - Gespeichert wird NICHTS dauerhaft: keine Tabelle, nur der Zwischenspeicher (CacheService).
 *   Einträge verfallen nach höchstens 3 Stunden von selbst.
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
 *   aktion=stop                → Live beenden und alles löschen */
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
  if (!aktion) return liveJson_({ ok: true, bereit: true, dienst: "lernportal-live", version: 2, eingerichtet: !!PropertiesService.getScriptProperties().getProperty("SCHLUESSEL") });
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
