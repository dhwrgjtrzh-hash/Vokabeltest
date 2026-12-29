/* =====================================================================
   Lernportal 6b – Live-Meldung an die Station (01.12.2026, Version 2)

   Damit René in der Station (Reiter «Live») sieht, wer während der Lektion im Lernportal übt:
   - «da»       : Portal ist sichtbar, das Kind arbeitet
   - «ruhig»    : Portal ist sichtbar, aber seit 3 Minuten keine Eingabe (Tippen, Schreiben, Scrollen; Ton zählt als Arbeit)
   - «nebenher» : Portal ist noch sichtbar, aber ein anderes Fenster ist aktiv (z. B. zweiter Browser daneben)
   - «weg»      : Portal ist nicht sichtbar – anderer Tab, anderer Browser oder anderes Programm davor, Fenster minimiert
   - «extern»   : über einen Link im Portal auf eine fremde Seite gewechselt (z. B. KI-Test)
   - «zu»       : Seite im Portal gewechselt (die neue Seite meldet sich selbst) – der Dienst löscht diesen Eintrag

   Version 2 (01.12.2026 nachmittags, nach falschen «nicht im Portal»-Meldungen):
   - jede geöffnete Seite meldet mit eigener Kennung (INST); die Station nimmt pro Kind den besten Zustand.
     Ein zweiter, liegengebliebener Tab oder ein Fenster im Hintergrund macht ein arbeitendes Kind nicht mehr rot.
   - rot («weg») nur noch, wenn das Portal wirklich nicht sichtbar ist. Fehlender Fokus allein (Fokus in der
     Adresszeile, Seite ohne Fokus geladen) zählt nicht; ein Wechsel in ein anderes Fenster daneben ist gelb («nebenher»).
   - Glückszahl passend zum Trainer (Rechtschreibung und Fälle: rs.gz zuerst, sonst uebung.gz).
   - Tablets ohne gespeicherte Glückszahl melden sich ohne Zahl – die Station zählt sie («ohne Glückszahl»).

   Datenschutz:
   - geschickt wird nur die Glückszahl (nie ein Name), der Zustand, der Name des Trainers und die Gerätekennung
   - der Live-Dienst nimmt Meldungen nur an, solange René in der Station «Live» gestartet hat; sonst verwirft er sie
     sofort und das Tablet fragt nur noch einmal pro Minute nach (z. B. bei Hausaufgaben zu Hause)
   - gespeichert wird nichts dauerhaft (nur Zwischenspeicher, «Live beenden» löscht alles) – siehe google-skript/live.gs

   Seit 19.12.2026 meldet jede Seite zusätzlich einmal einen Seitenaufruf (Fach + Glückszahl, siehe unten) –
   der Dienst zählt nur die Anzahl pro Tag, für Renés iPhone-App «Lernportal».

   Einbinden: <script src="lp-live.js?v=7" defer></script> in JEDER Seite (bei Änderungen an dieser Datei die Zahl erhöhen, damit die Tablets sofort die neue Fassung laden) des Portals (nicht in lernwoerter.html),
   ausserhalb des Ordners mit voller Adresse (z. B. Wagenrennen). Neue Seite → Namen unten in SEITEN eintragen.
   ===================================================================== */
(function(){
  "use strict";
  if (window.LPLive) return;                            // doppelt eingebunden
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbwwBTpi7L1zrtRREM_a5bcRHOPVKGktTxfObvu09NrDnUDfJJWtf8r1phqbAJ6cmMEd/exec";
  if (!/^https:\/\/script\.google\.com\//.test(ENDPOINT)) return;
  if (/[?&]vorschau/.test(location.search)) return;
  /* Renés eigene Mac-App «Stationen» (Reiter Lernportal) meldet nicht – sonst erschiene sein Mac als Tablet */
  try { if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.station) return; } catch(e){}

  const RUHIG_MS = 3 * 60000;      // so lange ohne Eingabe gilt als «ruhig»
  const PULS_MS = 45000;           // Lebenszeichen, solange die Seite sichtbar ist
  const PAUSE_MS = 60000;          // Live ist aus: so lange warten, bis das Tablet wieder fragt
  const FOKUS_MS = 1500;           // so lange warten, ob der Fokus wirklich in ein anderes Fenster ging

  const store = {
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
    del(k){ try{ localStorage.removeItem(k); }catch(e){} }
  };
  /* gleiche Gerätekennung wie lp-ergebnisse.js und der Rechtschreibtrainer; dazu eine Kennung für diese Seite */
  const GERAET = (() => { let g = store.get("rs.geraet"); if(!g){ g = Date.now().toString(36) + Math.random().toString(36).slice(2,8); store.set("rs.geraet", g); } return g; })();
  const INST = Math.random().toString(36).slice(2, 10);
  const DATEI = location.pathname.split("/").pop();
  const zahl = v => { const z = String(v || "").replace(/\D/g, ""); return /^\d{1,2}$/.test(z) && +z >= 1 && +z <= 21 ? String(+z) : ""; };
  /* die Glückszahl, mit der dieser Trainer arbeitet */
  const REIHENFOLGE = /^(rechtschreibung|faelle)\.html$/.test(DATEI) ? ["rs.gz", "uebung.gz", "dz.gz"] : ["uebung.gz", "rs.gz", "dz.gz"];
  const glueckszahl = () => { for (const k of REIHENFOLGE){ const z = zahl(store.get(k)); if (z) return z; } return ""; };

  /* Name der Seite, wie ihn die Station zeigt */
  const SEITEN = {
    "addieren-subtrahieren.html":"Mathe · Addieren und Subtrahieren",
    "multiplizieren-dividieren.html":"Mathe · Multiplizieren und Dividieren", "ueberschlagen.html":"Mathe · Überschlagen",
    "flexibel-rechnen.html":"Mathe · Flexibel rechnen", "einmaleins.html":"Mathe · Einmaleins", "gymi.html":"Mathe · Gymi-Training",
    "rechtschreibung.html":"Deutsch · Rechtschreibung", "grammatik.html":"Deutsch · Grammatik", "lesen.html":"Deutsch · Leseverstehen",
    "hoeren.html":"Deutsch · Hörverstehen", "faelle.html":"Deutsch · Fälle", "komma.html":"Deutsch · Kommatrainer",
    "tierwoerter.html":"Englisch · Vokabeln", "kurzueberpruefung-unit2.html":"Englisch · Kurzüberprüfung Unit 2",
    "englisch-lesen.html":"Englisch · Leseverstehen",
    "englisch-hoeren.html":"Englisch · Hörverstehen", "englisch-schreiben.html":"Englisch · Schreiben",
    "franzoesisch.html":"Französisch · Vokabeln", "roemer.html":"NMG · Römer-Trainer", "zvv-reise.html":"NMG · ZVV-Reise", "rom-rundgang.html":"NMG · Rundgang durch Rom", "ki-lernwerkstatt.html":"M&I · KI-Lernwerkstatt", "powerpoint.html":"M&I · PowerPoint-Übungsraum", "word.html":"M&I · Word-Übungsraum", "excel.html":"M&I · Excel-Übungsraum",
    "filme.html":"Filmrangliste"
  };
  const ORDNER = { "/Wagenrennen/":"NMG · Wagenrennen durch Rom" };   // Seiten ausserhalb des Portal-Ordners
  const FAECHER = { mathe:"Mathe", deutsch:"Deutsch", englisch:"Englisch", franzoesisch:"Französisch", nmg:"NMG", mi:"Medien und Informatik" };
  function seite(){
    /* Vokabeln: eine Seite für Unit 1–5 (?unit=N, ohne Angabe Unit 2) – seit 10.12.2026 */
    if (DATEI === "tierwoerter.html") return "Englisch · Vokabeln Unit " + ((location.search.match(/[?&]unit=([1-5])/) || [])[1] || "2");
    if (SEITEN[DATEI]) return SEITEN[DATEI];
    for (const o in ORDNER) if (location.pathname.startsWith(o)) return ORDNER[o];
    const fach = FAECHER[(location.hash || "").slice(1)];
    if (fach) return "Portal · " + fach;
    return /^(|index\.html)$/.test(DATEI) ? "Portal (Fächerwahl)" : "Portal · " + DATEI.replace(/\.html$/, "");
  }

  /* Welche Seite hat diese im selben Tab ersetzt? (sessionStorage gilt pro Tab und übersteht den Seitenwechsel –
     zuverlässiger als eine Meldung beim Verlassen, die unterwegs verloren gehen kann) */
  let ersetzt = null;
  try {
    const v = JSON.parse(sessionStorage.getItem("lp.live.vorher") || "null");
    sessionStorage.removeItem("lp.live.vorher");
    if (v && v.inst && v.inst !== INST && Date.now() - (+v.um || 0) < 20000) ersetzt = { inst: String(v.inst), gz: String(v.gz || ""), bis: Date.now() + 60000 };
  } catch(e){}
  const vorherMerken = () => { try { sessionStorage.setItem("lp.live.vorher", JSON.stringify({ inst: INST, gz: glueckszahl(), um: Date.now() })); } catch(e){} };

  /* ---------- Zustand ---------- */
  let zustand = "", seit = Date.now(), ziel = "";
  let letzteEingabe = Date.now();
  let fokusWeg = false, fokusWegSeit = 0;   // nur nach einem echten Wechsel in ein anderes Fenster
  let gesendet = { z:"", s:"", um:0 };      // was zuletzt angekommen ist
  let versuchUm = 0, unterwegs = 0, intern = 0, extern = null;

  const sichtbar = () => document.visibilityState === "visible";
  function tonLaeuft(){
    try { if (window.speechSynthesis && speechSynthesis.speaking) return true; } catch(e){}
    return [...document.querySelectorAll("audio,video")].some(m => !m.paused && !m.ended);
  }
  function setze(z, zeit){
    if (z === zustand) return false;
    zustand = z; seit = zeit || Date.now();
    if (z !== "extern") ziel = "";
    return true;
  }
  /* Wie steht es gerade um diese Seite? */
  function lage(){
    if (!sichtbar()) return extern && Date.now() - extern.um < 5000 ? ["extern", extern.um] : ["weg", Date.now()];
    if (fokusWeg) return ["nebenher", fokusWegSeit];
    if (tonLaeuft()) letzteEingabe = Date.now();
    if (Date.now() - letzteEingabe > RUHIG_MS) return ["ruhig", letzteEingabe];
    return ["da", Date.now()];
  }
  function meldung(z){
    const m = { typ:"live", v:2, glueckszahl:glueckszahl(), geraet:GERAET, inst:INST, zustand:z || zustand, seite:seite(), ziel, t:Date.now(), seit };
    if (ersetzt && Date.now() < ersetzt.bis) { m.ersetzt = ersetzt.inst; m.ersetzt_gz = ersetzt.gz; }
    return m;
  }
  const pausiert = () => Number(store.get("lp.live.pause") || 0) > Date.now();

  /* normal senden (Antwort sagt, ob Live läuft) */
  function senden(dringend){
    const m = meldung();
    if (!zustand || pausiert()) return;
    const jetzt = Date.now();
    const gleich = gesendet.z === m.zustand && gesendet.s === m.seite && gesendet.g === m.glueckszahl;
    if (!dringend && gleich && jetzt - gesendet.um < PULS_MS - 5000) return;
    if (jetzt - versuchUm < 3000 && gleich) return;
    if (!dringend && unterwegs && jetzt - unterwegs < 10000) return;   // Antwort steht noch aus
    versuchUm = unterwegs = jetzt;
    fetch(ENDPOINT, { method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(m), keepalive:true })
      .then(r => r.json())
      .then(d => {
        if (!d || !d.ok) return;
        if (d.aktiv === false) { store.set("lp.live.pause", String(Date.now() + PAUSE_MS)); gesendet = { z:"", s:"", g:"", um:0 }; return; }
        store.del("lp.live.pause");
        gesendet = { z:m.zustand, s:m.seite, g:m.glueckszahl, um:Date.now() };
      })
      .catch(() => {})
      .then(() => { unterwegs = 0; });
  }
  /* beim Verlassen: ohne auf eine Antwort zu warten */
  function beacon(m){
    const daten = JSON.stringify(m);
    try { if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([daten], { type:"text/plain;charset=utf-8" }))) return true; } catch(e){}
    try { fetch(ENDPOINT, { method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:daten, keepalive:true }).catch(() => {}); return true; } catch(e){}
    return false;
  }
  function abschied(){
    const m = meldung();
    if (!zustand || pausiert()) return;
    if (gesendet.z === m.zustand && gesendet.s === m.seite && Date.now() - gesendet.um < 20000) return;   // schon gemeldet
    if (beacon(m)) gesendet = { z:m.zustand, s:m.seite, g:m.glueckszahl, um:Date.now() };
  }
  /* Zustand neu bestimmen und melden, wenn er sich geändert hat (oder ein Lebenszeichen fällig ist) */
  function aktualisieren(dringend){
    const [z, zeit] = lage();
    const neu = setze(z, zeit);
    if (z === "extern" && extern) ziel = extern.ziel;
    if (z === "weg" || z === "extern") abschied();
    else senden(dringend || neu);
  }
  const imPortalWechsel = () => Date.now() - intern < 4000;

  /* ---------- Ereignisse ---------- */
  document.addEventListener("visibilitychange", () => {
    if (!sichtbar() && imPortalWechsel()) return;        // Seite wird gerade durch einen anderen Trainer ersetzt
    if (sichtbar()) { extern = null; if (document.hasFocus()) { fokusWeg = false; letzteEingabe = Date.now(); } }
    aktualisieren(true);
  });
  /* anderes Fenster (z. B. zweiter Browser daneben) – kurz warten, ob der Fokus wirklich weg ist.
     Zählt nur gelb («nebenher»): Das Portal ist ja noch sichtbar. */
  window.addEventListener("blur", () => {
    setTimeout(() => {
      if (!sichtbar() || document.hasFocus()) return;
      const a = document.activeElement;
      if (a && a.tagName === "IFRAME") return;          // Fokus in einem Rahmen der Seite: bleibt im Portal
      if (!fokusWeg) { fokusWeg = true; fokusWegSeit = Date.now(); }
      aktualisieren(true);
    }, FOKUS_MS);
  });
  window.addEventListener("focus", () => { fokusWeg = false; letzteEingabe = Date.now(); if (sichtbar()) aktualisieren(true); });
  window.addEventListener("pageshow", e => { if (e.persisted){ extern = null; fokusWeg = false; letzteEingabe = Date.now(); zustand = ""; aktualisieren(true); } });
  window.addEventListener("pagehide", () => {
    vorherMerken();
    if (imPortalWechsel()) { if (zustand && !pausiert()) beacon(meldung("zu")); return; }   // neue Seite im Portal meldet sich selbst
    if (extern && Date.now() - extern.um < 5000) { setze("extern", extern.um); ziel = extern.ziel; } else setze("weg");
    abschied();
  });
  window.addEventListener("hashchange", () => { letzteEingabe = Date.now(); aktualisieren(true); });

  /* Links: im Portal bleiben oder hinaus (z. B. ZVV-Reise, KI-Test) */
  document.addEventListener("click", e => {
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    let url; try { url = new URL(a.href, location.href); } catch(x){ return; }
    const neuerTab = !!a.target && a.target !== "_self";  // neuer Tab: diese Seite bleibt offen
    /* im Portal bleibt, wer im Ordner des Portals bleibt (Wagenrennen u. a. liegen auf demselben Server, aber ausserhalb) */
    const basis = location.pathname.replace(/[^/]*$/, "");
    if (url.origin === location.origin && url.pathname.startsWith(basis)) { if (!neuerTab && url.pathname !== location.pathname) intern = Date.now(); return; }
    const n = a.querySelector(".t-name,.x-name");
    const text = ((n ? n.firstChild && n.firstChild.textContent : "") || a.textContent || url.hostname).replace(/\s+/g, " ").trim().slice(0, 40);
    extern = { um:Date.now(), ziel:text };               // geht die Seite gleich unsichtbar, heisst es «ausserhalb: …»
    if (!neuerTab) { setze("extern"); ziel = text; abschied(); }
  }, true);

  /* Eingaben: Kind arbeitet in dieser Seite (eine Eingabe beweist auch, dass sie den Fokus hat) */
  const eingabe = () => {
    letzteEingabe = Date.now();
    if (fokusWeg && document.hasFocus()) fokusWeg = false;
    if (zustand !== "da" && sichtbar()) aktualisieren(true);
  };
  ["pointerdown","keydown","input","touchstart","wheel","scroll"].forEach(t => window.addEventListener(t, eingabe, { capture:true, passive:true }));

  /* ---------- Takt: Ruhe erkennen und Lebenszeichen ---------- */
  setInterval(() => {
    if (!sichtbar()) return;
    if (fokusWeg && document.hasFocus()) fokusWeg = false;   // falls das focus-Ereignis fehlte
    aktualisieren(false);
  }, 15000 + Math.floor(Math.random() * 3000));

  /* Start (leicht verzögert, damit nicht alle Tablets gleichzeitig senden). Eine Seite, die ohne Fokus lädt
     (z. B. Fokus noch in der Adresszeile), zählt als «da» – das Kind sieht sie ja. */
  setTimeout(() => aktualisieren(true), 200 + Math.floor(Math.random() * 1000));

  /* ---------- Seitenaufrufe pro Tag (19.12.2026, Wunsch René) ----------
     Jede geöffnete Seite meldet einmal Fach und Glückszahl, auch wenn Live aus ist. Der Live-Dienst zählt pro Tag
     (google-skript/live.gs, «Seitenaufrufe pro Tag»); René sieht die Zahlen in seiner iPhone-App «Lernportal».
     Nicht gezählt: Renés Apps (Mac: siehe oben, iPhone: messageHandlers.lernportalApp), ?vorschau (oben),
     eingebettete Seiten und Vorschau-Seiten. Kein Name, keine Gerätekennung, kein Trainername – nur das Fach. */
  const FACH_KURZ = { "Mathe":1, "Deutsch":1, "Englisch":1, "Französisch":1, "NMG":1, "M&I":1 };
  const FACH_DATEI = { "filme.html":"Filme", "filmwahl.html":"Filme", "rom-rundgang-v2.html":"NMG" };
  function aufrufFach(){
    if (FACH_DATEI[DATEI]) return FACH_DATEI[DATEI];
    const s = seite();
    if (/^Portal/.test(s)) return /^(|index\.html)$/.test(DATEI) ? "Portal" : "Andere";
    const vorne = s.split(" · ")[0];
    return FACH_KURZ[vorne] ? vorne : "Andere";
  }
  /* 28.12.2026 (René: «13 Aufrufe, 1 Kind» wirkt komisch): Die Startseite zählt nur einmal pro Besuch (pro Tab) –
     jedes Zurück aus einem Trainer war vorher ein neuer Aufruf. Nicht gezählt werden ausserdem automatisch gesteuerte
     Browser (navigator.webdriver) und Renés eigene Browser: einmal …/?nichtzaehlen öffnen, dann zählt dieser Browser nie
     mehr (localStorage «lp.nichtzaehlen»; zurück mit ?zaehlen). */
  try {
    if (/[?&]nichtzaehlen/.test(location.search)) store.set("lp.nichtzaehlen", "1");
    else if (/[?&]zaehlen(&|=|$)/.test(location.search)) store.del("lp.nichtzaehlen");
  } catch(e){}
  function aufrufMelden(){
    try { if (window.top !== window) return; } catch(e){ return; }
    if (/[?&]eingebettet/.test(location.search) || /vorschau/.test(DATEI)) return;
    try { if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.lernportalApp) return; } catch(e){}
    try { if (navigator.webdriver) return; } catch(e){}
    if (store.get("lp.nichtzaehlen") === "1") return;
    const fach = aufrufFach();
    if (fach === "Portal") {
      try { if (sessionStorage.getItem("lp.aufruf.start")) return; sessionStorage.setItem("lp.aufruf.start", "1"); } catch(e){}
    }
    beacon({ typ:"aufruf", v:1, fach, glueckszahl:glueckszahl() });
  }
  setTimeout(aufrufMelden, 300 + Math.floor(Math.random() * 1500));          // nicht alle Tablets im selben Augenblick
  window.addEventListener("pageshow", e => { if (e.persisted) aufrufMelden(); });   // zurück zu einem Trainer = neuer Aufruf (Startseite nicht)

  window.LPLive = { version: 3, aufrufFach, zustand: () => ({ zustand, seit, ziel, seite: seite(), glueckszahl: glueckszahl(), pausiert: pausiert(), inst: INST, fokusWeg }) };
})();

/* =====================================================================
   «Zuletzt geübt» (18.12.2026, Wunsch René): Jeder Trainer merkt sich auf dem Gerät, dass das Kind darin gearbeitet hat.
   Die Startseite (index.html, Funktion zuletztGeuebt) zeigt die letzten drei als Knöpfe zum direkten Weitermachen.
   - nur im Browser (localStorage «lp.zuletzt»): Seite, Zeit und Glückszahl – nie ein Name, nichts geht an einen Server
   - zählt erst nach 8 Sekunden auf der Seite und bei einer Eingabe (Tippen, Schreiben), nicht beim Klick auf einen Link
     (nur öffnen und gleich zurück zählt nicht)
   - unabhängig von der Live-Meldung oben: zählt auch in Renés App «Stationen» und mit ?vorschau (bleibt ja auf dem Gerät),
     damit René es beim Ausprobieren selbst sieht (18.12.2026)
   ===================================================================== */
(function(){
  "use strict";
  if (window.LPZuletzt) return;
  window.LPZuletzt = true;
  try { if (window.top !== window) return; } catch(e){ return; }          // eingebettet (z. B. in der Station)
  if (/[?&]eingebettet/.test(location.search)) return;
  const DATEI = location.pathname.split("/").pop();
  if (!DATEI || DATEI === "index.html" || /vorschau/.test(DATEI)) return;   // Startseite, Seiten ausserhalb (z. B. Wagenrennen)
  /* gleicher Schlüssel wie seitenSchluessel() in index.html: Vokabeln mit Unit, Kommas der Rechtschreibung (?mittel) für sich */
  const unit = (location.search.match(/[?&]unit=([1-9])/) || [])[1];
  const SEITE = DATEI === "tierwoerter.html" ? DATEI + "?unit=" + (unit || "2") : /[?&]mittel(&|=|$)/.test(location.search) ? DATEI + "?mittel" : DATEI;
  const KEY = "lp.zuletzt", START = Date.now();
  const lies = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const zahl = v => { const z = String(v || "").replace(/\D/g, ""); return /^\d{1,2}$/.test(z) && +z >= 1 && +z <= 21 ? String(+z) : ""; };
  const REIHENFOLGE = /^(rechtschreibung|faelle)\.html$/.test(DATEI) ? ["rs.gz", "uebung.gz"] : ["uebung.gz", "rs.gz"];
  const glueckszahl = () => { for (const k of REIHENFOLGE){ const z = zahl(lies(k)); if (z) return z; } return ""; };
  let gemerkt = 0;
  function merken(e){
    const jetzt = Date.now();
    if (jetzt - START < 8000 || jetzt - gemerkt < 30000) return;
    if (e && e.type === "pointerdown" && e.target && e.target.closest && e.target.closest("a[href]")) return;
    gemerkt = jetzt;
    let liste = [];
    try { liste = JSON.parse(lies(KEY) || "[]"); } catch(x){}
    if (!Array.isArray(liste)) liste = [];
    const gz = glueckszahl();
    /* pro Seite und Glückszahl ein Eintrag (zwei Kinder am selben Tablet behalten je ihre Liste); höchstens 12 */
    liste = [{ s: SEITE, gz, t: jetzt }].concat(liste.filter(x => x && x.s && !(x.s === SEITE && (!x.gz || !gz || x.gz === gz)))).slice(0, 12);
    try { localStorage.setItem(KEY, JSON.stringify(liste)); } catch(x){}
  }
  ["pointerdown", "keydown", "input"].forEach(t => window.addEventListener(t, merken, { capture:true, passive:true }));
})();
