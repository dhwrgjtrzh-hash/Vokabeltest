/* =====================================================================
   Lernportal 6b – Live-Meldung an die Station (01.12.2026)

   Damit René in der Station (Reiter «Live») sieht, wer während der Lektion im Lernportal übt:
   - «da»     : Portal ist vorne, das Kind arbeitet
   - «ruhig»  : Portal ist vorne, aber seit 3 Minuten keine Eingabe (Tippen, Schreiben, Scrollen; Ton zählt als Arbeit)
   - «weg»    : anderer Tab, anderer Browser, anderes Programm oder Fenster minimiert
   - «extern» : über einen Link im Portal auf eine fremde Seite gewechselt (z. B. ZVV-Reise auf claude.ai)

   Datenschutz:
   - geschickt wird nur die Glückszahl (nie ein Name), der Zustand, der Name des Trainers und die Gerätekennung
   - der Live-Dienst nimmt Meldungen nur an, solange René in der Station «Live» gestartet hat; sonst verwirft er sie
     sofort und das Tablet fragt nur noch einmal pro Minute nach (z. B. bei Hausaufgaben zu Hause)
   - gespeichert wird nichts dauerhaft (nur Zwischenspeicher, «Live beenden» löscht alles) – siehe google-skript/live.gs

   Einbinden: <script src="lp-live.js" defer></script> in jeder Seite des Portals (nicht in lernwoerter.html).
   ===================================================================== */
(function(){
  "use strict";
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbwwBTpi7L1zrtRREM_a5bcRHOPVKGktTxfObvu09NrDnUDfJJWtf8r1phqbAJ6cmMEd/exec";
  if (!/^https:\/\/script\.google\.com\//.test(ENDPOINT)) return;
  if (/[?&]vorschau/.test(location.search)) return;

  const RUHIG_MS = 3 * 60000;      // so lange ohne Eingabe gilt als «ruhig»
  const PULS_MS = 60000;           // Lebenszeichen, solange die Seite vorne ist
  const PAUSE_MS = 60000;          // Live ist aus: so lange warten, bis das Tablet wieder fragt

  const store = {
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
    del(k){ try{ localStorage.removeItem(k); }catch(e){} }
  };
  /* gleiche Gerätekennung wie lp-ergebnisse.js und der Rechtschreibtrainer */
  const GERAET = (() => { let g = store.get("rs.geraet"); if(!g){ g = Date.now().toString(36) + Math.random().toString(36).slice(2,8); store.set("rs.geraet", g); } return g; })();
  const glueckszahl = () => {
    const z = String(store.get("uebung.gz") || store.get("rs.gz") || store.get("dz.gz") || "").replace(/\D/g, "");
    return /^\d{1,2}$/.test(z) && +z >= 1 && +z <= 21 ? String(+z) : "";
  };

  /* Name der Seite, wie ihn die Station zeigt */
  const SEITEN = {
    "addieren-subtrahieren.html":"Mathe · Addieren und Subtrahieren",
    "multiplizieren-dividieren.html":"Mathe · Multiplizieren und Dividieren", "ueberschlagen.html":"Mathe · Überschlagen",
    "flexibel-rechnen.html":"Mathe · Flexibel rechnen", "einmaleins.html":"Mathe · Einmaleins", "gymi.html":"Mathe · Gymi-Training",
    "rechtschreibung.html":"Deutsch · Rechtschreibung", "grammatik.html":"Deutsch · Grammatik", "lesen.html":"Deutsch · Leseverstehen",
    "hoeren.html":"Deutsch · Hörverstehen", "faelle.html":"Deutsch · Fälle",
    "tierwoerter.html":"Englisch · Vokabeln", "kurzueberpruefung-unit2.html":"Englisch · Kurzüberprüfung Unit 2",
    "englisch-lesen.html":"Englisch · Leseverstehen",
    "englisch-hoeren.html":"Englisch · Hörverstehen", "englisch-schreiben.html":"Englisch · Schreiben",
    "franzoesisch.html":"Französisch · Vokabeln", "roemer.html":"NMG · Römer-Trainer", "ki-lernwerkstatt.html":"M&I · KI-Lernwerkstatt",
    "filme.html":"Filmrangliste"
  };
  const FAECHER = { mathe:"Mathe", deutsch:"Deutsch", englisch:"Englisch", franzoesisch:"Französisch", nmg:"NMG", mi:"Medien und Informatik" };
  function seite(){
    const datei = location.pathname.split("/").pop();
    if (SEITEN[datei]) return SEITEN[datei];
    const fach = FAECHER[(location.hash || "").slice(1)];
    return fach ? "Portal · " + fach : "Portal (Fächerwahl)";
  }

  /* ---------- Zustand ---------- */
  let zustand = "", seit = Date.now(), ziel = "";
  let letzteEingabe = Date.now();
  let gesendet = { z:"", s:"", um:0 };   // was zuletzt angekommen ist
  let versuchUm = 0, unterwegs = 0, intern = 0, extern = null;

  const vorne = () => document.visibilityState === "visible" && document.hasFocus();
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
  function meldung(){
    return { typ:"live", v:1, glueckszahl:glueckszahl(), geraet:GERAET, zustand, seite:seite(), ziel, t:Date.now(), seit };
  }
  const pausiert = () => Number(store.get("lp.live.pause") || 0) > Date.now();

  /* normal senden (Antwort sagt, ob Live läuft) */
  function senden(dringend){
    const m = meldung();
    if (!m.glueckszahl || !zustand) return;
    if (pausiert()) return;
    const jetzt = Date.now();
    const gleich = gesendet.z === m.zustand && gesendet.s === m.seite;
    if (!dringend && gleich && jetzt - gesendet.um < PULS_MS - 5000) return;
    if (jetzt - versuchUm < 4000 && gleich) return;
    if (!dringend && unterwegs && jetzt - unterwegs < 10000) return;   // Antwort steht noch aus
    versuchUm = unterwegs = jetzt;
    fetch(ENDPOINT, { method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(m), keepalive:true })
      .then(r => r.json())
      .then(d => {
        if (!d || !d.ok) return;
        if (d.aktiv === false) { store.set("lp.live.pause", String(Date.now() + PAUSE_MS)); gesendet = { z:"", s:"", um:0 }; return; }
        store.del("lp.live.pause");
        gesendet = { z:m.zustand, s:m.seite, um:Date.now() };
      })
      .catch(() => {})
      .then(() => { unterwegs = 0; });
  }
  /* beim Verlassen: ohne auf eine Antwort zu warten */
  function abschied(){
    const m = meldung();
    if (!m.glueckszahl || !zustand || pausiert()) return;
    if (gesendet.z === m.zustand && gesendet.s === m.seite && Date.now() - gesendet.um < 20000) return;   // schon gemeldet
    const daten = JSON.stringify(m);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([daten], { type:"text/plain;charset=utf-8" }))) { gesendet = { z:m.zustand, s:m.seite, um:Date.now() }; return; }
    } catch(e){}
    try { fetch(ENDPOINT, { method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:daten, keepalive:true }).catch(() => {}); } catch(e){}
  }

  function weg(){
    if (extern && Date.now() - extern.um < 4000) { setze("extern"); ziel = extern.ziel; }
    else setze("weg");
    abschied();
  }
  function da(){
    extern = null;
    letzteEingabe = Date.now();
    if (setze("da")) senden(true);
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") weg();
    else if (document.hasFocus()) da();
  });
  /* anderes Fenster (z. B. zweiter Browser daneben) – kurz warten, ob der Fokus wirklich weg ist */
  window.addEventListener("blur", () => {
    setTimeout(() => {
      if (document.visibilityState !== "visible" || document.hasFocus()) return;
      const a = document.activeElement;
      if (a && a.tagName === "IFRAME") return;          // Fokus in einem Rahmen der Seite: bleibt im Portal
      weg();
    }, 1200);
  });
  window.addEventListener("focus", () => { if (document.visibilityState === "visible") da(); });
  window.addEventListener("pageshow", e => { if (e.persisted && vorne()) { zustand = ""; da(); } });
  window.addEventListener("pagehide", () => {
    if (Date.now() - intern < 4000) return;             // Wechsel zu einem anderen Trainer im Portal: die neue Seite meldet sich
    weg();
  });
  window.addEventListener("hashchange", () => { if (zustand === "da" || zustand === "ruhig") { letzteEingabe = Date.now(); setze("da"); senden(true); } });

  /* Links: im Portal bleiben oder hinaus (z. B. ZVV-Reise, KI-Test) */
  document.addEventListener("click", e => {
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    let url; try { url = new URL(a.href, location.href); } catch(x){ return; }
    /* im Portal bleibt, wer im Ordner des Portals bleibt (Wagenrennen u. a. liegen auf demselben Server, aber ausserhalb) */
    const basis = location.pathname.replace(/[^/]*$/, "");
    if (url.origin === location.origin && url.pathname.startsWith(basis)) { intern = Date.now(); return; }
    const n = a.querySelector(".t-name,.x-name");
    const text = ((n ? n.firstChild && n.firstChild.textContent : "") || a.textContent || url.hostname).replace(/\s+/g, " ").trim().slice(0, 40);
    extern = { um:Date.now(), ziel:text };
    setze("extern"); ziel = text;
    abschied();
  }, true);

  /* Eingaben: Kind arbeitet */
  const eingabe = () => {
    letzteEingabe = Date.now();
    if (zustand === "ruhig" && vorne()) { setze("da"); senden(true); }
  };
  ["pointerdown","keydown","input","touchstart","wheel","scroll"].forEach(t => window.addEventListener(t, eingabe, { capture:true, passive:true }));

  /* ---------- Takt: Ruhe erkennen und Lebenszeichen ---------- */
  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (tonLaeuft()) letzteEingabe = Date.now();
    if (vorne()) {
      if (zustand !== "da" && zustand !== "ruhig") { extern = null; letzteEingabe = Date.now(); setze("da"); }
      else if (zustand === "da" && Date.now() - letzteEingabe > RUHIG_MS) setze("ruhig", letzteEingabe);
    } else if (zustand === "da" || zustand === "ruhig") setze("weg");
    senden(false);
  }, 15000 + Math.floor(Math.random() * 3000));

  /* Start (leicht verzögert, damit nicht alle Tablets gleichzeitig senden) */
  setze(vorne() ? "da" : "weg");
  setTimeout(() => { if (vorne() && zustand !== "da") setze("da"); senden(true); }, 600 + Math.floor(Math.random() * 2500));

  window.LPLive = { zustand: () => ({ zustand, seit, ziel, seite: seite(), glueckszahl: glueckszahl(), pausiert: pausiert() }) };
})();
