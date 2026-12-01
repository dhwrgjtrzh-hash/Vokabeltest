/**
 * Google-Skript für das Rechtschreibtraining (und weitere Übungsseiten)
 * Speichert jede Abgabe als Zeile im Blatt «Runden» und liefert die Daten der Auswertung in der Deutsch-Station.
 *
 * Einrichten:
 * 1. Google-Tabelle → Erweiterungen → Apps Script, diesen Inhalt hineinkopieren.
 * 2. Bereitstellen → Neue Bereitstellung → Typ «Web-App» · Ausführen als: «Ich» · Zugriff: «Jeder»
 * 3. Die Web-App-URL (endet auf /exec) in der Übungsseite bei ENDPOINT eintragen.
 *
 * Zugang zur Auswertung: Die Deutsch-Station erzeugt beim ersten Öffnen einen langen, zufälligen
 * Schlüssel und meldet ihn hier an (gespeichert in den Skripteigenschaften als «SCHLUESSEL»).
 * Danach bekommt nur noch diese Station die Daten – ohne Passwort-Eingabe.
 * Neu einrichten (z. B. anderer Computer): Projekteinstellungen (Zahnrad) → Skripteigenschaften →
 * «SCHLUESSEL» löschen, dann die Auswertung in der Station öffnen.
 *
 * Datenschutz: Die Kinder schicken nur ihre Glückszahl, keinen Namen.
 */

const BLATT = "Runden";
/* Zugang für die Lernportal-Station auf dem Mac (nur Abfragen und Löschen über doGet) */
const STATION_SCHLUESSEL = "";   // im Apps-Script-Editor eintragen (nicht hier im öffentlichen Repository)
const KOPF = ["ID", "Zeit", "Übung", "Glückszahl", "Thema", "Punkte", "Max", "Daten"];

function blatt_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(BLATT);
  if (!sh) {
    sh = ss.insertSheet(BLATT);
    sh.appendRow(KOPF);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, KOPF.length).setFontWeight("bold");
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* Zugang prüfen. Nur die Station darf beim allerersten Mal ihren Schlüssel anmelden (einrichten = true). */
function zugang_(schluessel, einrichten) {
  schluessel = String(schluessel || "");
  const props = PropertiesService.getScriptProperties();
  const gespeichert = props.getProperty("SCHLUESSEL");
  if (gespeichert) return schluessel === gespeichert ? "ok" : "falsch";
  if (!einrichten || !/^[a-f0-9]{32,}$/.test(schluessel)) return "fehlt";
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const nochmal = props.getProperty("SCHLUESSEL");
    if (nochmal) return schluessel === nochmal ? "ok" : "falsch";
    props.setProperty("SCHLUESSEL", schluessel);
    return "ok";
  } finally { lock.releaseLock(); }
}

function runde_(z) {
  let daten = {};
  try { daten = JSON.parse(z[7] || "{}"); } catch (x) {}
  return Object.assign(daten, {
    id: z[0], zeit: z[1] instanceof Date ? z[1].toISOString() : String(z[1]),
    uebung: z[2], glueckszahl: String(z[3]).replace(/^'/, ""), thema: z[4], punkte: z[5], max: z[6]
  });
}

function daten_(uebung) {
  const sh = blatt_();
  const n = sh.getLastRow() - 1;
  const zeilen = n > 0 ? sh.getRange(2, 1, n, KOPF.length).getValues() : [];
  const runden = [];
  zeilen.forEach(function (z) {
    if (uebung && String(z[2]) !== uebung) return;
    runden.push(runde_(z));
  });
  const a = { ok: true, tabelle: SpreadsheetApp.getActiveSpreadsheet().getUrl(), runden: runden };
  if (!uebung) { a.stand = {}; a.stand[BLATT] = [zeilen.length, zeilen.length ? String(zeilen[zeilen.length - 1][0]) : ""]; }
  return a;
}

/* Nur die neuen Runden seit dem letzten Abruf der Station (viel schneller als alle).
   «seit» = Stand der Station: [Anzahl Zeilen, ID der letzten Zeile].
   Passt das nicht mehr (z. B. weil Runden gelöscht wurden), kommen wie bisher alle Runden. */
function datenSeit_(seit) {
  let s = null;
  try { s = JSON.parse(seit); } catch (x) {}
  const b = s && s[BLATT];
  const ab = b ? Number(b[0]) || 0 : 0;
  if (ab < 1) return daten_("");
  const sh = blatt_();
  const n = sh.getLastRow() - 1;
  if (ab > n) return daten_("");
  const w = sh.getRange(ab + 1, 1, n - ab + 1, KOPF.length).getValues();
  if (String(w[0][0]) !== String(b[1])) return daten_("");
  const stand = {};
  stand[BLATT] = [n, String(w[w.length - 1][0])];
  return { ok: true, neu: true, tabelle: SpreadsheetApp.getActiveSpreadsheet().getUrl(), runden: w.slice(1).map(runde_), stand: stand };
}

function befehle_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("BEFEHLE") || "{}") || {}; } catch (x) { return {}; }
}

const MELDUNG = {
  falsch: "Der Schlüssel dieser Station passt nicht zur Tabelle.",
  fehlt: "Die Auswertung ist noch nicht eingerichtet."
};

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, fehler: "Ungültige Anfrage" }); }

  /* Lernwörter (Seite lernwoerter.html und Lernportal-Station): Code prüfen */
  if (d.typ === "lernwoerter-code") return json_({ ok: lernwoerterErlaubt_(d), fehler: "Der Code stimmt nicht." });
  if (d.typ === "stand-speichern" && String(d.uebung) === "Lernwörter" && !lernwoerterErlaubt_(d))
    return json_({ ok: false, grund: "code", fehler: "Der Code stimmt nicht." });

  /* Übersicht für die Lernwörter-Seite: wie die Kinder an Lernwörtern und Fehlerkiste arbeiten (nur mit Code) */
  if (d.typ === "lernwoerter-uebersicht") {
    if (!lernwoerterErlaubt_(d)) return json_({ ok: false, grund: "code", fehler: "Der Code stimmt nicht." });
    try { return json_(lwUebersicht_()); } catch (x) { return json_({ ok: false, fehler: String(x) }); }
  }

  /* Lernstand speichern und laden (pro Glückszahl) */
  if (d.typ === "stand-laden" || d.typ === "stand-speichern") {
    try { return json_(stand_(d, SpreadsheetApp.getActiveSpreadsheet())); } catch (x) { return json_({ ok: false, fehler: String(x) }); }
  }

  /* Auswertung für die Deutsch-Station */
  if (d.typ === "lehrer-daten") {
    const z = zugang_(d.schluessel, d.einrichten === true);
    if (z !== "ok") return json_({ ok: false, grund: z, fehler: MELDUNG[z] });
    const antwort = daten_(String(d.uebung || ""));
    antwort.befehle = befehle_();
    return json_(antwort);
  }

  /* Auftrag der Lehrperson an das Tablet eines Kindes (z. B. Standortbestimmung zurücksetzen) */
  if (d.typ === "lehrer-befehl") {
    const z = zugang_(d.schluessel, false);
    if (z !== "ok") return json_({ ok: false, grund: z, fehler: MELDUNG[z] });
    const g = String(d.glueckszahl || "").replace(/\D/g, "");
    if (!g || ["sb-reset", "abbrechen"].indexOf(d.befehl) < 0) return json_({ ok: false, fehler: "Ungültiger Auftrag" });
    const b = befehle_();
    if (d.befehl === "abbrechen") delete b[g];
    else b[g] = { befehl: d.befehl, id: Utilities.getUuid().slice(0, 8), zeit: new Date().toISOString() };
    PropertiesService.getScriptProperties().setProperty("BEFEHLE", JSON.stringify(b));
    return json_({ ok: true, befehle: b });
  }

  /* Das Tablet fragt nach einem offenen Auftrag für seine Glückszahl */
  if (d.typ === "befehl-abfragen") {
    const g = String(d.glueckszahl || "").replace(/\D/g, "");
    return json_({ ok: true, befehl: befehle_()[g] || null });
  }

  /* Das Tablet meldet: Auftrag ausgeführt */
  if (d.typ === "befehl-erledigt") {
    const g = String(d.glueckszahl || "").replace(/\D/g, "");
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const b = befehle_();
      if (b[g] && b[g].id === d.id) {
        delete b[g];
        PropertiesService.getScriptProperties().setProperty("BEFEHLE", JSON.stringify(b));
      }
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  }

  /* Abgaben der Kinder */
  if (d.typ !== "uebung-runde") return json_({ ok: false, fehler: "Unbekannter Typ" });
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const sh = blatt_();
    const id = String(d.id || Utilities.getUuid());
    // doppelte Abgaben (z. B. nach schlechtem WLAN) nicht zweimal speichern
    if (sh.getLastRow() > 1) {
      const gefunden = sh.getRange(2, 1, sh.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
      if (gefunden) return json_({ ok: true, doppelt: true });
    }
    const daten = Object.assign({}, d);
    ["typ", "uebung", "glueckszahl", "thema", "punkte", "max"].forEach(function (k) { delete daten[k]; });
    let text = JSON.stringify(daten);
    if (text.length > 49000) text = JSON.stringify(Object.assign({}, daten, { aufgaben: (daten.aufgaben || []).slice(0, 150), gekuerzt: true }));
    sh.appendRow([id, new Date(), String(d.uebung || ""), "'" + String(d.glueckszahl || ""), String(d.thema || ""), Number(d.punkte) || 0, Number(d.max) || 0, text]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, fehler: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* Ohne Parameter: einfacher Funktionstest (zeigt «bereit»).
 * Mit Schlüssel (für die Lernportal-Station auf dem Mac, per Skript-Tag/JSONP):
 *   aktion=daten               → alle Runden (optional &uebung=…)
 *   aktion=loeschen&ids=a,b,c  → einzelne Runden löschen (Blatt «Runden»)
 *   aktion=lernstand-loeschen&glueckszahl=12[&uebung=…] → gespeicherten Lernstand zurücksetzen
 * «code» gilt als anderer Name für «schluessel» (frühere Mathe-Station). */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const cb = String(p.callback || "");
  const antwort = function (obj) {
    if (/^[A-Za-z_][\w.]*$/.test(cb)) {
      return ContentService.createTextOutput(cb + "(" + JSON.stringify(obj) + ");").setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return json_(obj);
  };
  const aktion = String(p.aktion || (p.code ? "daten" : ""));
  if (!aktion) return json_({ ok: true, bereit: true, eingerichtet: !!PropertiesService.getScriptProperties().getProperty("SCHLUESSEL") });
  const z = String(p.schluessel || p.code || "") === STATION_SCHLUESSEL && STATION_SCHLUESSEL ? "ok" : zugang_(p.schluessel || p.code, false);
  if (z !== "ok") return antwort({ ok: false, grund: z, fehler: MELDUNG[z] });
  try {
    if (aktion === "daten") { const a = p.seit ? datenSeit_(String(p.seit)) : daten_(String(p.uebung || "")); a.befehle = befehle_(); return antwort(a); }
    if (aktion === "loeschen") return antwort(loeschen_(String(p.ids || "").split(",").filter(Boolean)));
    if (aktion === "lernstand-loeschen") return antwort(lernstandLoeschen_(String(p.glueckszahl || ""), String(p.uebung || "")));
  } catch (err) { return antwort({ ok: false, fehler: String(err) }); }
  return antwort({ ok: false, fehler: "Unbekannte Aktion" });
}

/* Runden anhand ihrer ID aus dem Blatt «Runden» entfernen */
function loeschen_(ids) {
  if (!ids.length) return { ok: true, geloescht: 0 };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = blatt_();
    const n = sh.getLastRow() - 1;
    if (n < 1) return { ok: true, geloescht: 0 };
    const spalte = sh.getRange(2, 1, n, 1).getValues();
    const set = {};
    ids.forEach(function (i) { set[String(i)] = true; });
    let anzahl = 0;
    for (let i = spalte.length - 1; i >= 0; i--) {
      if (set[String(spalte[i][0])]) { sh.deleteRow(i + 2); anzahl++; }
    }
    return { ok: true, geloescht: anzahl };
  } finally { lock.releaseLock(); }
}

/* Gespeicherten Lernstand einer Glückszahl entfernen (das Kind beginnt wieder bei null) */
function lernstandLoeschen_(g, uebung) {
  g = String(g).replace(/\D/g, "");
  if (!g) return { ok: false, fehler: "Glückszahl fehlt" };
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Lernstand");
  if (!sh || sh.getLastRow() < 2) return { ok: true, geloescht: 0 };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const n = sh.getLastRow() - 1;
    const w = sh.getRange(2, 1, n, 2).getValues();
    let anzahl = 0;
    for (let i = w.length - 1; i >= 0; i--) {
      if (String(w[i][1]).replace(/^'/, "") === g && (!uebung || String(w[i][0]) === uebung)) { sh.deleteRow(i + 2); anzahl++; }
    }
    return { ok: true, geloescht: anzahl };
  } finally { lock.releaseLock(); }
}


/* Lernstand der Kinder (pro Übung und Glückszahl), damit sie auf jedem Gerät dort weitermachen, wo sie aufgehört haben. Kein Name, nur die Glückszahl. */
function stand_(d, ss) {
  const g = String(d.glueckszahl || "").replace(/\D/g, "").slice(0, 4);
  const u = String(d.uebung || "").slice(0, 60);
  if (!g || !u) return { ok: false, fehler: "Glückszahl oder Übung fehlt" };
  let sh = ss.getSheetByName("Lernstand");
  if (!sh) { sh = ss.insertSheet("Lernstand"); sh.appendRow(["Übung", "Glückszahl", "Zeit", "Stand"]); sh.setFrozenRows(1); }
  const finde = function () {
    const n = sh.getLastRow() - 1;
    const w = n > 0 ? sh.getRange(2, 1, n, 2).getValues() : [];
    for (let i = 0; i < w.length; i++) if (String(w[i][0]) === u && String(w[i][1]).replace(/^'/, "") === g) return i + 2;
    return -1;
  };
  if (d.typ === "stand-laden") {
    const z = finde();
    if (z < 0) return { ok: true, stand: null };
    const r = sh.getRange(z, 3, 1, 2).getValues()[0];
    return { ok: true, t: Number(r[0]) || 0, stand: String(r[1] || "") };
  }
  const text = String(d.stand || "");
  if (!text || text.length > 45000) return { ok: false, fehler: "Stand fehlt oder ist zu gross" };
  const t = Number(d.t) || Date.now();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const z = finde();
    if (z < 0) sh.appendRow([u, "'" + g, t, text]);
    else if (t >= (Number(sh.getRange(z, 3).getValue()) || 0)) sh.getRange(z, 3, 1, 2).setValues([[t, text]]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* Wer darf Lernwörter speichern? Die Lernportal-Station (mit ihrem Schlüssel) oder wer den Code kennt.
 * Den Code legt die Lehrperson fest: Projekteinstellungen (Zahnrad) → Skripteigenschaften → «LERNWOERTER_CODE». */
function lernwoerterErlaubt_(d) {
  const s = String(d.schluessel || "");
  if (s && typeof STATION_SCHLUESSEL !== "undefined" && STATION_SCHLUESSEL && s === STATION_SCHLUESSEL) return true;
  if (s && typeof zugang_ === "function" && zugang_(s, false) === "ok") return true;
  const code = PropertiesService.getScriptProperties().getProperty("LERNWOERTER_CODE");
  return !!code && String(d.code || "").trim().toLowerCase() === String(code).trim().toLowerCase();
}

/* Pro Glückszahl: Lernwörter-Liste, Fehlerkiste und Stufe aus dem Lernstand sowie die Rechtschreib-Runden
 * der letzten 60 Tage (nur Antworten auf Lernwörter und Wörter aus der Fehlerkiste). Keine Namen – nur Glückszahlen.
 * Seit 01.12.2026 zusätzlich (für die Übersicht der Fachpersonen):
 *   woerter: die letzten 400 geschriebenen Wörter [Wort, Antwort, richtig 1/0, im Satz 1/0] – für die Rechtschreibbereiche
 *   wz:      {Wort: [Versuche, davon falsch, [falsche Schreibweisen, neueste zuerst], zuletzt richtig 1/0]} – Wörter aus
 *            Fehlerkiste und Lernwörter-Liste sowie alle Wörter, die mindestens 3-mal falsch waren (für den Hinweis
 *            «immer wieder falsch»); seit Beginn, aus allen Übungsarten (auch Etappen und Sätzen)
 *   tage:    {"JJJJ-MM-TT": [aktive Minuten, geschriebene Wörter]} – Übungsmenge im Rechtschreibtrainer, seit Beginn
 *            (aktive Zeit wie in der Station: Pausen über 2 Minuten zählen nicht, neue Sitzung nach 15 Minuten) */
function lwUebersicht_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), kinder = {};
  const k = function (g) { return kinder[g] || (kinder[g] = { lernwoerter: null, stand: null, runden: [] }); };
  const sh = ss.getSheetByName("Lernstand");
  if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues().forEach(function (z) {
    const u = String(z[0]), g = String(z[1]).replace(/^'/, "");
    try {
      if (u === "Lernwörter") { const L = JSON.parse(String(z[3] || "{}")); k(g).lernwoerter = { t: L.t || Number(z[2]) || 0, woerter: L.woerter || [] }; }
      else if (u === "Rechtschreibung") { const P = JSON.parse(String(z[3] || "{}"));
        k(g).stand = { t: P.t || Number(z[2]) || 0, stufe: P.stufe || 0, etappe: P.etappe || 0, kiste: P.kiste || {}, lw: Object.keys(P.lw || {}) }; }
    } catch (x) {}
  });
  /* Wörter, deren Fehler gezählt werden: Fehlerkiste und Lernwörter-Liste (Schreibweise wie im Trainer) */
  const ohneDach = function (w) { return String(w || "").replace(/^\^/, ""); };
  const norm = function (s) { return String(s || "").replace(/­/g, "").normalize("NFC").replace(/ß/g, "ss").replace(/ẞ/g, "SS").replace(/[‘’`´]/g, "'").replace(/\s+/g, " ").trim(); };
  const wichtig = {};
  Object.keys(kinder).forEach(function (g) {
    const K = kinder[g], m = wichtig[g] = {};
    if (K.stand) Object.keys(K.stand.kiste).forEach(function (key) { const v = K.stand.kiste[key]; if (v && v.w) m[ohneDach(v.w)] = 1; });
    if (K.lernwoerter) K.lernwoerter.woerter.forEach(function (e) { const w = norm(e && e.w).replace(/[.!?,;:]+$/, ""); if (w) m[w] = 1; });
  });
  const seit = Date.now() - 60 * 864e5, W = {}, Z = {}, PKT = {};
  daten_("Rechtschreibung").runden.forEach(function (r) {
    const t = Date.parse(r.datum || r.zeit), g = String(r.glueckszahl);
    const auf = (r.aufgaben || []).filter(function (x) { return x; });
    if (auf.length) {
      const w = W[g] || (W[g] = []), z = Z[g] || (Z[g] = {}), m = wichtig[g] || {}, p = PKT[g] || (PKT[g] = []);
      auf.forEach(function (x) {
        const tx = Number(x.t) > 1e12 ? Number(x.t) : t, ok = x.ok ? 1 : 0;
        w.push([String(x.w || ""), String(x.a || ""), ok, (x.k === "S" || x.ims) ? 1 : 0, tx]);
        const ow = ohneDach(x.w);
        if (ow) { const e = z[ow] || (z[ow] = [0, 0, [], 1, 0]); e[0]++; if (!ok) { e[1]++; if (x.a) e[2].push([String(x.a).slice(0, 40), tx]); }
          if (tx >= e[4]) { e[4] = tx; e[3] = ok; } }
      });
      /* Zeitpunkte wie in der Station: jedes Wort ein Punkt, ein Satz ein Punkt */
      const start = Number(r.start) > 1e12 ? Number(r.start) : 0;
      if (auf.every(function (x) { return Number(x.t) > 1e12; })) {
        const saetze = {};
        auf.forEach(function (x) {
          if (x.k === "S") { const s = saetze[x.z] || (saetze[x.z] = { zeit: 0, n: 0, start: start }); s.zeit = Math.max(s.zeit, Number(x.t)); if (x.w) s.n++; }
          else p.push({ zeit: Number(x.t), n: x.w ? 1 : 0, start: start });
        });
        Object.keys(saetze).forEach(function (q) { p.push(saetze[q]); });
      } else if (!isNaN(t)) p.push({ zeit: t, n: auf.filter(function (x) { return x.w; }).length, alt: true, m: Math.max(1, Number(r.max) || auf.length) });
    }
    if (!(t >= seit)) return;
    const a = auf.filter(function (x) { return x.w && (x.lw || x.q === "K"); })
      .map(function (x) { return { w: x.w, a: x.a, ok: x.ok ? 1 : 0, t: x.t || t, lw: x.lw ? 1 : 0 }; });
    k(g).runden.push({ zeit: t, start: Number(r.start) || 0, art: r.art || "", punkte: Number(r.punkte) || 0, max: Number(r.max) || 0, antworten: a });
  });
  const tz = Session.getScriptTimeZone() || "Europe/Zurich";
  Object.keys(W).forEach(function (g) {
    const K = k(g);
    K.woerter = W[g].sort(function (a, b) { return a[4] - b[4]; }).slice(-400).map(function (x) { return x.slice(0, 4); });
    K.wz = {};
    const m = wichtig[g] || {};
    Object.keys(Z[g] || {}).forEach(function (w) { const e = Z[g][w], gesehen = {}, liste = [];
      if (!m[w] && e[1] < 3) return;
      e[2].sort(function (a, b) { return b[1] - a[1]; }).forEach(function (f) { if (!gesehen[f[0]] && liste.length < 6) { gesehen[f[0]] = 1; liste.push(f[0]); } });
      K.wz[w] = [e[0], e[1], liste, e[3]]; });
    /* Sitzungen und aktive Zeit (wie sessions() in der Station), pro Tag des Sitzungsendes */
    const tage = {}, ps = (PKT[g] || []).sort(function (a, b) { return a.zeit - b.zeit; });
    const tag = function (ms) { return Utilities.formatDate(new Date(ms), tz, "yyyy-MM-dd"); };
    let s = null;
    const abschliessen = function () { if (!s) return; const d = tage[tag(s.bis)] || (tage[tag(s.bis)] = [0, 0]); d[0] += s.aktiv; d[1] += s.n; };
    ps.forEach(function (q) {
      if (!s || q.zeit - s.bis > 15 * 60e3) {
        abschliessen();
        const erst = q.alt ? q.m * 15e3 : (q.start && q.zeit - q.start > 0 && q.zeit - q.start <= 15 * 60e3 ? q.zeit - q.start : 15e3);
        s = { bis: q.zeit, aktiv: Math.min(erst, 120e3), n: q.n };
      } else { s.aktiv += Math.min(q.zeit - s.bis, q.alt ? q.m * 120e3 : 120e3); s.bis = q.zeit; s.n += q.n; }
    });
    abschliessen();
    Object.keys(tage).forEach(function (d) { tage[d][0] = Math.round(tage[d][0] / 6e3) / 10; });
    K.tage = tage;
  });
  return { ok: true, v: 3, kinder: kinder };
}
