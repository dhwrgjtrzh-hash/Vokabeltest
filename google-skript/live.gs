/**
 * Lernportal Live (01.12.2026)
 * Zeigt der Station während der Lektion, wer gerade im Lernportal übt, wer es verlassen hat
 * und wer seit ein paar Minuten nichts mehr eingibt.
 *
 * Datenschutz:
 * - Die Tablets schicken nur ihre Glückszahl (nie einen Namen), den Zustand (da, weg, ruhig, extern)
 *   und den Namen des Trainers.
 * - Gespeichert wird NICHTS dauerhaft: keine Tabelle, nur der Zwischenspeicher (CacheService).
 *   Einträge verfallen nach höchstens 3 Stunden von selbst.
 * - Angenommen wird nur, solange die Lehrperson in der Station «Live» gestartet hat. Sonst verwirft das Skript
 *   die Meldungen sofort (z. B. bei den Hausaufgaben zu Hause).
 * - «Live beenden» in der Station löscht alles sofort.
 * - Lesen, starten und beenden darf nur die Station (Schlüssel, wie bei uebungen.gs).
 *
 * Einrichten (eigenes Apps-Script-Projekt «Lernportal Live», nicht in der Tabelle):
 * 1. script.google.com → Neues Projekt → diesen Inhalt hineinkopieren → speichern.
 * 2. Bereitstellen → Neue Bereitstellung → Typ «Web-App» · Ausführen als: «Ich» · Zugriff: «Jeder».
 * 3. Die Web-App-URL (endet auf /exec) in lp-live.js (ENDPOINT) und in der Station (LIVE_URL – nicht in QUELLEN!) eintragen.
 * Der Schlüssel der Station meldet sich beim ersten Abruf selbst an (Skripteigenschaft «SCHLUESSEL»).
 * Neu einrichten: Projekteinstellungen → Skripteigenschaften → «SCHLUESSEL» löschen.
 */

const LIVE_CACHE_S = 3 * 3600;          // höchstens 3 Stunden im Zwischenspeicher
const LIVE_MIN = 5, LIVE_MAX = 180;     // Live läuft 5 bis 180 Minuten
const LIVE_ZAHLEN = 99;                 // Glückszahlen 1–21, dazu Platz für Test-Zahlen
const LIVE_ZUSTAENDE = ["da", "weg", "ruhig", "extern"];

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

const liveText_ = function (v, n) { return String(v == null ? "" : v).replace(/[<>]/g, "").slice(0, n); };

/* Meldungen der Tablets (POST, Text als JSON) */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return liveJson_({ ok: false, fehler: "Ungültige Anfrage" }); }
  if (!d || d.typ !== "live") return liveJson_({ ok: false, fehler: "Unbekannter Typ" });
  const g = String(d.glueckszahl || "").replace(/\D/g, "");
  if (!g || +g < 1 || +g > LIVE_ZAHLEN) return liveJson_({ ok: false, fehler: "Glückszahl fehlt" });
  const c = liveCache_();
  const a = liveAktiv_(c);
  if (!a) return liveJson_({ ok: true, aktiv: false });   // Live ist aus: nichts speichern
  const z = LIVE_ZUSTAENDE.indexOf(d.zustand) >= 0 ? d.zustand : "da";
  const geraet = liveText_(d.geraet, 24) || "?";
  const t = Number(d.t) || 0, seit = Number(d.seit) || t;
  const eintrag = { z: z, s: liveText_(d.seite, 60), ziel: liveText_(d.ziel, 60), t: t, seit: Math.min(seit, t), r: Date.now() };
  const key = "k:" + (+g);
  let geraete = {};
  try { geraete = JSON.parse(c.get(key) || "{}") || {}; } catch (x) {}
  const alt = geraete[geraet];
  /* Meldungen eines Geräts können sich überholen (z. B. «weg» der alten Seite nach «da» der neuen) – die neuere zählt */
  if (alt && Number(alt.t) > t) return liveJson_({ ok: true, aktiv: true, bis: a.bis });
  geraete[geraet] = eintrag;
  /* Geräte, die sich seit 15 Minuten nicht mehr gemeldet haben, vergessen */
  Object.keys(geraete).forEach(function (k) { if (Date.now() - Number(geraete[k].r) > 15 * 60000) delete geraete[k]; });
  c.put(key, JSON.stringify(geraete), LIVE_CACHE_S);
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
  if (!aktion) return liveJson_({ ok: true, bereit: true, dienst: "lernportal-live", eingerichtet: !!PropertiesService.getScriptProperties().getProperty("SCHLUESSEL") });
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
  const k = [];
  for (let i = 1; i <= LIVE_ZAHLEN; i++) k.push("k:" + i);
  return k;
}

function liveStatus_(c) {
  const a = liveAktiv_(c);
  const kinder = {};
  if (a) {
    const alle = c.getAll(liveKeys_());
    Object.keys(alle).forEach(function (key) {
      try { kinder[key.slice(2)] = JSON.parse(alle[key]); } catch (x) {}
    });
  }
  return { ok: true, aktiv: !!a, bis: a ? a.bis : 0, start: a ? a.start : 0, jetzt: Date.now(), kinder: kinder };
}
