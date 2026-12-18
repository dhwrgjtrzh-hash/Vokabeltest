/* =====================================================================
   PowerPoint-Übungsraum (Lernportal › Medien und Informatik) – 15.12.2026

   Ein Fenster für alles: oben das Menüband wie im echten PowerPoint, links die Folienübersicht,
   in der Mitte die Folie, rechts die Anleitung mit den Aufträgen (Grundaufträge und ⭐ Profi-Aufträge).
   Am Schluss laden die Kinder ihre Folien als echte PowerPoint-Datei herunter und arbeiten dort weiter.

   Datenschutz: Es wird nichts verschickt. Die Folien bleiben nur auf dem Gerät (localStorage),
   es gibt keine Glückszahl und keinen Namen.
   Inhalte (Texte der Aufträge, Designs …): powerpoint-daten.js · Datei-Export: powerpoint-export.js
   ===================================================================== */
(function(){
  'use strict';
  const P = window.PP;
  const SPEICHER = 'lp.powerpoint.v1';
  const SPEICHER_MAX = 2500000;             // höchstens etwa die Hälfte des Browser-Speichers – die anderen Trainer brauchen auch Platz
  const FW = 960, FH = 540;                 // Foliengrösse in Punkten (16:9)
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const neueId = () => Math.random().toString(36).slice(2, 10);
  const klon = o => JSON.parse(JSON.stringify(o));
  const runde = v => Math.round(v * 10) / 10;

  /* ---------- Zustand ---------- */
  let pres = null, flags = {}, erledigt = new Set();
  const ui = { folie:0, auswahl:null, bearbeiten:null, reiter:'start', etappe:0, auftrag:null, anleitung:true, ansicht:'auftraege',
               willkommen:true, s:0.6, ox:0, oy:0, fokus:'folie', range:null, tippNr:0 };
  const verlauf = { zurueck:[], vor:[] };
  let ablage = null;

  function feldElement(f){
    return { id:neueId(), typ:'text', rolle:f.rolle, x:f.x, y:f.y, w:f.w, h:f.h, html:'', gr:f.gr, std:f.gr, ausr:f.ausr, vert:f.vert, vert0:f.vert, aufz:!!f.aufz };
  }
  function neueFolieObj(layout){ return { id:neueId(), layout, uebergang:'ohne', els:P.LAYOUTS[layout].felder.map(feldElement) }; }
  function leerePraesentation(){ return { v:1, design:'schlicht', folien:[neueFolieObj('titel')] }; }
  const design = () => P.DESIGNS.find(d => d.id === pres.design) || P.DESIGNS[0];
  const folie = () => pres.folien[ui.folie];
  const elVon = id => folie().els.find(e => e.id === id);
  const aktEl = () => ui.auswahl ? elVon(ui.auswahl) : null;
  const hatText = html => /\S/.test(P.klartext(html || ''));
  P.titelVon = p => { for (const f of p.folien){ const t = f.els.find(e => e.rolle === 'titel' && hatText(e.html)); if (t) return P.klartext(t.html).replace(/\s+/g, ' ').trim(); } return 'Meine Präsentation'; };

  /* ---------- Speichern auf dem Gerät ---------- */
  function laden(){
    try {
      const d = JSON.parse(localStorage.getItem(SPEICHER) || 'null');
      if (d && d.pres && Array.isArray(d.pres.folien) && d.pres.folien.length){
        pres = repariere(d.pres); flags = (d.flags && typeof d.flags === 'object') ? d.flags : {};
        const u = d.ui || {};
        ['folie', 'etappe'].forEach(k => { if (Number.isFinite(u[k])) ui[k] = u[k]; });
        if (REITER.some(r => r[0] === u.reiter && r[0] !== 'datei')) ui.reiter = u.reiter;
        ['anleitung', 'willkommen'].forEach(k => { if (typeof u[k] === 'boolean') ui[k] = u[k]; });
        if (u.ansicht === 'nachschlagen' || u.ansicht === 'auftraege') ui.ansicht = u.ansicht;
      }
    } catch (e) { pres = null; }
    if (!Array.isArray(flags.erledigt)) flags.erledigt = [];
    ui.etappe = Math.max(0, Math.min(ui.etappe || 0, P.ETAPPEN.length));
    if (!pres) pres = leerePraesentation();
    erledigt = new Set(flags.erledigt || []);
    ui.folie = Math.max(0, Math.min(ui.folie || 0, pres.folien.length - 1));
    ui.auswahl = null; ui.bearbeiten = null;
  }
  /* Gespeicherten Stand prüfen: Kaputtes weglassen, damit der Übungsraum sicher startet */
  function repariere(p){
    const zahl = (v, d, min, max) => Number.isFinite(+v) ? Math.max(min, Math.min(max, +v)) : d;
    const folien = (Array.isArray(p.folien) ? p.folien : []).filter(f => f && typeof f === 'object').slice(0, 200).map(f => {
      const layout = P.LAYOUTS[f.layout] ? f.layout : 'leer';
      const els = (Array.isArray(f.els) ? f.els : []).filter(e => e && typeof e === 'object' && ['text', 'bild', 'picto', 'form'].includes(e.typ)).slice(0, 300).map(e => {
        const n = Object.assign({}, e);
        n.id = typeof e.id === 'string' && e.id ? e.id : neueId();
        n.w = zahl(e.w, 200, 4, 4000); n.h = zahl(e.h, 60, 4, 4000);
        n.x = zahl(e.x, 100, 20 - n.w, FW - 20); n.y = zahl(e.y, 100, 20 - n.h, FH - 20);    // immer noch ein Stück sichtbar
        if (n.typ === 'text'){ n.html = typeof e.html === 'string' ? saeubern(e.html.slice(0, 200000)) : ''; n.gr = zahl(e.gr, 18, 1, 400); }
        if (n.typ === 'bild' && !(typeof e.src === 'string' && /^data:image\//.test(e.src))) return null;
        if (n.typ === 'picto' && typeof e.zeichen !== 'string') return null;
        if (n.anim && !(typeof n.anim === 'object' && n.anim.art)) delete n.anim;
        return n;
      }).filter(Boolean);
      return { id:typeof f.id === 'string' ? f.id : neueId(), layout, uebergang:typeof f.uebergang === 'string' ? f.uebergang : 'ohne', els };
    });
    if (!folien.length) return null;
    return { v:1, design:P.DESIGNS.some(d => d.id === p.design) ? p.design : 'schlicht', folien };
  }
  let speicherUhr = null;
  function speichern(){ clearTimeout(speicherUhr); speicherUhr = setTimeout(schreiben, 350); }
  function schreiben(){
    try {
      flags.erledigt = [...erledigt];
      const text = JSON.stringify({ pres, flags, ui:{ folie:ui.folie, reiter:ui.reiter, etappe:ui.etappe, anleitung:ui.anleitung, ansicht:ui.ansicht, willkommen:ui.willkommen } });
      if (text.length > SPEICHER_MAX) throw new Error('zu gross');
      localStorage.setItem(SPEICHER, text);
      statusGespeichert(true);
    } catch (e) {
      statusGespeichert(false);
      hinweis('Der Speicher auf diesem Gerät ist voll. Lade deine Präsentation herunter (Datei → Herunterladen) oder lösche ein grosses Foto.', 6000);
    }
  }

  /* ---------- Rückgängig / Wiederholen ---------- */
  /* Fotos (lange Texte) stehen in den Schnappschüssen nur als kurzer Verweis – das spart viel Arbeitsspeicher */
  const bildRef = new Map(), bildVon = new Map();
  function snapErsatz(k, v){
    if (k !== 'src' || typeof v !== 'string' || v.length < 300) return v;
    let r = bildRef.get(v);
    if (!r){ r = '#bild' + bildRef.size; bildRef.set(v, r); bildVon.set(r, v); }
    return r;
  }
  const snapZurueck = (k, v) => (k === 'src' && bildVon.has(v)) ? bildVon.get(v) : v;
  const schnappschuss = () => JSON.stringify({ pres, folie:ui.folie }, snapErsatz);
  const ausSchnappschuss = s => JSON.parse(s, snapZurueck);
  function merke(s){ verlauf.zurueck.push(s || schnappschuss()); if (verlauf.zurueck.length > 60) verlauf.zurueck.shift(); verlauf.vor = []; }
  function zurueckSetzen(von, nach, leer){
    beendeBearbeiten();
    if (!von.length){ hinweis(leer); return; }
    nach.push(schnappschuss());
    const s = ausSchnappschuss(von.pop());
    pres = s.pres; ui.folie = Math.min(s.folie, pres.folien.length - 1); ui.auswahl = null;
    alles(); speichern();
  }
  const rueckgaengig = () => zurueckSetzen(verlauf.zurueck, verlauf.vor, 'Es gibt nichts rückgängig zu machen.');
  const wiederholen = () => zurueckSetzen(verlauf.vor, verlauf.zurueck, 'Es gibt nichts zu wiederholen.');
  function aendere(fn, opt){
    opt = opt || {};
    if (!opt.ohneMerken) merke();
    fn();
    if (opt.render !== false) alles(); else { renderListe(); renderStatus(); }
    speichern(); spaeterPruefen();
  }

  /* ---------- Hilfen fürs Zeichnen ---------- */
  const SCHRIFT = n => P.SCHRIFTEN[n] || ('"' + n + '", sans-serif');
  function textStil(el, d){
    const name = el.schrift || (el.rolle === 'titel' ? d.titelSchrift : d.textSchrift);
    return `left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;font-size:${el.gr}px;font-family:${SCHRIFT(name)};`
      + `color:#${el.rolle === 'titel' ? d.titel : d.text};text-align:${({ l:'left', c:'center', r:'right' })[el.ausr || 'l']};font-weight:${/Light/.test(name) ? 300 : 400}`;
  }
  const box = el => `left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px`;
  function formPfad(form, w, h){
    const m = Math.min(w, h);
    const rr = (r, unten) => `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}${unten || ''}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
    switch (form){
      case 'abgerundet': return rr(m * 0.1667);
      case 'ellipse': return `M0 ${h / 2}A${w / 2} ${h / 2} 0 1 0 ${w} ${h / 2}A${w / 2} ${h / 2} 0 1 0 0 ${h / 2}Z`;
      case 'dreieck': return `M${w / 2} 0L${w} ${h}H0Z`;
      case 'pfeil': { const x1 = w - m * 0.5; return `M0 ${h * 0.25}H${x1}V0L${w} ${h / 2}L${x1} ${h}V${h * 0.75}H0Z`; }
      case 'stern': {
        const pts = [];
        for (let k = 0; k < 10; k++){ const r = k % 2 ? 0.382 : 1, a = (-90 + k * 36) * Math.PI / 180; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        return 'M' + pts.map(p => `${(p[0] - x0) / (x1 - x0) * w} ${(p[1] - y0) / (y1 - y0) * h}`).join('L') + 'Z';
      }
      case 'herz': { const X = v => v * w, Y = v => v * h;
        return `M${X(.5)} ${Y(.25)}C${X(.5)} ${Y(0)} ${X(0)} ${Y(0)} ${X(0)} ${Y(.33)}C${X(0)} ${Y(.6)} ${X(.35)} ${Y(.75)} ${X(.5)} ${Y(1)}C${X(.65)} ${Y(.75)} ${X(1)} ${Y(.6)} ${X(1)} ${Y(.33)}C${X(1)} ${Y(0)} ${X(.5)} ${Y(0)} ${X(.5)} ${Y(.25)}Z`; }
      case 'sprechblase': { const r = m * 0.1667;
        return `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${w * 0.42}L${w * 0.29} ${h * 1.125}L${w * 0.25} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`; }
      default: return `M0 0H${w}V${h}H0Z`;
    }
  }
  function dekoHTML(d){
    return d.deko.map(s => `<div class="pp-deko" style="${box(s)};background:#${s.farbe};${s.form === 'ellipse' ? 'border-radius:50%' : ''}"></div>`).join('');
  }
  /* modus: 'edit' (Bearbeiten), 'mini' (Folienübersicht), 'show' (Präsentation) */
  function elHTML(el, modus, d){
    if (el.typ === 'text'){
      const leer = !hatText(el.html);
      if (leer && modus !== 'edit' && ui.bearbeiten !== el.id) return '';
      const kl = ['pp-el', 'text', 'v-' + (el.vert || 't')];
      if (el.aufz) kl.push('aufz');
      if (/^inhalt/.test(el.rolle || '')) kl.push('absatz');
      if (el.rolle) kl.push('ph');
      if (leer && ui.bearbeiten !== el.id) kl.push('leer');
      let innen;
      if (leer && ui.bearbeiten !== el.id){
        innen = `<div class="tx"><div class="prompt">${esc(P.PROMPT[el.rolle] || '')}</div></div>`;
        if (/^inhalt/.test(el.rolle || '')) innen += `<div class="ph-icons"><button type="button" data-act="platzBild" title="Bilder">${ICON.bilder}</button><button type="button" data-act="platzPikto" title="Piktogramme">${ICON.piktogramme}</button></div>`;
      } else innen = `<div class="tx">${el.html}</div>`;
      return `<div class="${kl.join(' ')}" data-id="${el.id}" style="${esc(textStil(el, d))}">${innen}</div>`;
    }
    if (el.typ === 'bild') return `<div class="pp-el bild" data-id="${el.id}" style="${box(el)}"><img src="${esc(el.src)}" alt="" draggable="false"></div>`;
    if (el.typ === 'picto') return `<div class="pp-el picto" data-id="${el.id}" style="${box(el)}"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><text x="50" y="54" text-anchor="middle" dominant-baseline="middle" font-size="86">${esc(el.zeichen)}</text></svg></div>`;
    if (el.typ === 'form') return `<div class="pp-el form" data-id="${el.id}" style="${box(el)}"><svg viewBox="0 0 ${el.w} ${el.h}" preserveAspectRatio="none" overflow="visible"><path d="${formPfad(el.form, el.w, el.h)}" fill="#${el.fuell || design().akzente[0]}"/></svg></div>`;
    return '';
  }
  function folieHTML(f, modus, s, extra){
    const d = design();
    return `<div class="pp-folie ${modus}" style="background:#${d.bg};transform:scale(${s})"${extra || ''}>${dekoHTML(d)}${f.els.map(e => elHTML(e, modus, d)).join('')}</div>`;
  }

  /* ---------- Symbole ---------- */
  const sv = (inhalt, extra) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"${extra || ''}>${inhalt}</svg>`;
  const ICON = {
    rueck: sv('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    vor: sv('<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    einfuegen: sv('<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2.5" width="6" height="4" rx="1" fill="#fff"/><path d="M9 11h6M9 15h4"/>'),
    ausschneiden: sv('<circle cx="6.5" cy="17.5" r="2.8"/><circle cx="17.5" cy="17.5" r="2.8"/><path d="M8.5 15.5L18 4M15.5 15.5L6 4"/>'),
    kopieren: sv('<rect x="8" y="8" width="12" height="13" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v11A1.5 1.5 0 0 0 5.5 18H8"/>'),
    neueFolie: sv('<rect x="2.5" y="4" width="15" height="11" rx="1.5"/><path d="M19.5 14.5v7M16 18h7" stroke="#C43E1C" stroke-width="2"/>'),
    layout: sv('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M12 9v11"/>'),
    aufzaehlung: sv('<circle cx="5" cy="7" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="17" r="1.2" fill="currentColor"/><path d="M9 7h11M9 12h11M9 17h11"/>'),
    links: sv('<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'),
    zentriert: sv('<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'),
    rechts: sv('<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>'),
    fuellen: sv('<path d="M4.5 11.5l7-7 7 7-7 7z"/><path d="M4.5 11.5h14"/><path d="M20.5 14.5s-1.6 2-1.6 3.1a1.6 1.6 0 0 0 3.2 0c0-1.1-1.6-3.1-1.6-3.1z" fill="currentColor"/>'),
    anordnen: sv('<rect x="3" y="3" width="11" height="11" rx="1"/><rect x="10" y="10" width="11" height="11" rx="1" fill="#e8e8e8"/>'),
    bilder: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 8"/>'),
    piktogramme: sv('<circle cx="7.5" cy="7.5" r="3.5"/><path d="M14 4h6v6h-6zM3.5 20l4-6.5 4 6.5z"/><path d="M17 13.5l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z"/>'),
    formen: sv('<circle cx="8.5" cy="8.5" r="5"/><rect x="11" y="11" width="10" height="10" rx="1" fill="#fff"/>'),
    textfeld: sv('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M8 9h8M12 9v8"/>'),
    play: sv('<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>'),
    vorschau: sv('<path d="M12 3.5l2.4 5 5.5.7-4 3.8 1 5.4-4.9-2.7-4.9 2.7 1-5.4-4-3.8 5.5-.7z" fill="#5c9e31" stroke="#3f7a1d"/>'),
    fuerAlle: sv('<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="3" y="14" width="8" height="6" rx="1"/><rect x="13" y="14" width="8" height="6" rx="1"/>'),
    vonBeginn: sv('<rect x="2.5" y="3.5" width="19" height="13" rx="1.5"/><path d="M10 7.5v5l4.3-2.5z" fill="currentColor"/><path d="M12 16.5v3.5M8 21h8"/>'),
    abAktueller: sv('<rect x="2.5" y="3.5" width="19" height="13" rx="1.5"/><path d="M8.5 7.5v5" stroke-width="2"/><path d="M11 7.5v5l4.3-2.5z" fill="currentColor"/><path d="M12 16.5v3.5M8 21h8"/>'),
    herunterladen: sv('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    neu: sv('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M12 11v6M9 14h6"/>'),
    hoch: sv('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    runter: sv('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    zu: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
    links2: sv('<path d="M15 5l-7 7 7 7"/>'),
    rechts2: sv('<path d="M9 5l7 7-7 7"/>'),
    pfeilZurueck: sv('<circle cx="12" cy="12" r="9"/><path d="M13 8l-4 4 4 4M9 12h7"/>'),
    stern: sv('<path d="M12 3.5l2.4 5 5.5.7-4 3.8 1 5.4-4.9-2.7-4.9 2.7 1-5.4-4-3.8 5.5-.7z" fill="currentColor" stroke="none"/>'),
    haken: sv('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>'),
    zeig: sv('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>')
  };
  function uebergangIcon(id){
    const r = '<rect x="2.5" y="4.5" width="19" height="15" rx="1.5" fill="#fff"/>';
    const t = {
      ohne: r,
      verblassen: '<defs><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#c43e1c" stop-opacity=".9"/><stop offset="1" stop-color="#c43e1c" stop-opacity=".05"/></linearGradient></defs>' + r + '<rect x="3.5" y="5.5" width="17" height="13" fill="url(#vg)" stroke="none"/>',
      schieben: r + '<rect x="3.5" y="12" width="17" height="6.5" fill="#c43e1c" stroke="none"/><path d="M12 11V6.5M9.5 9L12 6.5 14.5 9" stroke="#c43e1c"/>',
      wischen: r + '<rect x="12" y="5.5" width="8.5" height="13" fill="#c43e1c" stroke="none"/><path d="M10.5 12H5M7 10l-2 2 2 2"/>',
      teilen: r + '<rect x="9" y="5.5" width="6" height="13" fill="#c43e1c" stroke="none"/><path d="M8 12H4.5M16 12h3.5"/>',
      aufdecken: '<rect x="7" y="4.5" width="15" height="15" rx="1.5" fill="#f5c6b8"/><rect x="2" y="4.5" width="10" height="15" rx="1.5" fill="#fff"/><path d="M10 12H4.5M6.5 10l-2 2 2 2"/>',
      bedecken: r + '<rect x="11" y="5.5" width="9.5" height="13" fill="#c43e1c" stroke="none"/><path d="M14 12h-3.5"/>',
      form: r + '<circle cx="12" cy="12" r="4.5" fill="#c43e1c" stroke="none"/>'
    }[id] || r;
    return sv(t);
  }
  function animIcon(id){
    if (id === 'ohne') return sv('<path d="M12 3.5l2.4 5 5.5.7-4 3.8 1 5.4-4.9-2.7-4.9 2.7 1-5.4-4-3.8 5.5-.7z" fill="#e5e5e5" stroke="#9a9a9a"/><path d="M4 20L20 4" stroke="#9a9a9a"/>');
    const zusatz = { verblassen:' fill-opacity=".45"', zoom:' transform="translate(3.6 3.6) scale(.7)"', schweben:' transform="translate(0 -1.5)"' }[id] || '';
    const deko = { einfliegen:'<path d="M12 23v-3" stroke="#3f7a1d"/>', schweben:'<path d="M8 22h8" stroke="#3f7a1d"/>', wischen:'<path d="M3 21h18" stroke="#3f7a1d" stroke-dasharray="2 2"/>' }[id] || '';
    return sv(`<path d="M12 3.5l2.4 5 5.5.7-4 3.8 1 5.4-4.9-2.7-4.9 2.7 1-5.4-4-3.8 5.5-.7z" fill="#5c9e31" stroke="#3f7a1d"${zusatz}/>${deko}`);
  }
  function layoutIcon(id){
    const L = P.LAYOUTS[id];
    const kasten = L.felder.map(f => `<rect x="${f.x / 960 * 64 + 2}" y="${f.y / 540 * 36 + 2}" width="${f.w / 960 * 64}" height="${f.h / 540 * 36}" fill="none" stroke="#8a8a8a" stroke-width=".8" stroke-dasharray="${f.rolle === 'titel' ? '0' : '2 1.5'}"/>`).join('');
    return `<svg viewBox="0 0 68 40" class="lay-ico"><rect x="1" y="1" width="66" height="38" fill="#fff" stroke="#bcbcbc"/>${kasten}</svg>`;
  }

  /* ---------- Menüband ---------- */
  const REITER = [ ['datei', 'Datei'], ['start', 'Start'], ['einfuegen', 'Einfügen'], ['entwurf', 'Entwurf'], ['uebergaenge', 'Übergänge'], ['animationen', 'Animationen'], ['praesentation', 'Bildschirmpräsentation'] ];
  const gross = (cmd, icon, text, o) => `<button type="button" class="b-gross${o && o.menu ? ' mit-menu' : ''}" data-cmd="${cmd}" data-wo="${o && o.wo || ''}" title="${esc(o && o.titel || text)}">${icon}<span>${text}${o && o.menu ? ' <i class="pfeil">▾</i>' : ''}</span></button>`;
  const klein = (cmd, icon, text, o) => `<button type="button" class="b-klein${o && o.nurIcon ? ' nur-icon' : ''}" data-cmd="${cmd}" data-wo="${o && o.wo || ''}" title="${esc(o && o.titel || text)}">${icon}${o && o.nurIcon ? '' : `<span>${text}</span>`}</button>`;
  const gruppe = (name, innen, kl) => `<div class="b-gruppe ${kl || ''}"><div class="b-innen">${innen}</div><div class="b-name">${name}</div></div>`;
  function geteilt(cmd, icon, text, menuCmd){
    return `<div class="b-geteilt" data-wo="${menuCmd}"><button type="button" class="b-gross oben" data-cmd="${cmd}" title="${esc(text)}">${icon}</button><button type="button" class="b-unten" data-cmd="${menuCmd}" title="${esc(text)} – Layout wählen">${text} <i class="pfeil">▾</i></button></div>`;
  }
  function bandHTML(){
    const el = aktEl(), d = design(), f = folie();
    switch (ui.reiter){
      case 'start': {
        const istText = el && el.typ === 'text';
        const schriftName = istText ? (el.schrift || (el.rolle === 'titel' ? d.titelSchrift : d.textSchrift)) : '';
        const optSchrift = P.SCHRIFTLISTE.map(n => `<option value="${esc(n)}"${n === schriftName ? ' selected' : ''} style="font-family:${esc(SCHRIFT(n))}">${esc(n)}</option>`).join('');
        const grade = P.GRADE.slice();
        if (istText && grade.indexOf(el.gr) < 0) grade.push(el.gr), grade.sort((a, b) => a - b);
        const optGrad = grade.map(g => `<option value="${g}"${istText && g === el.gr ? ' selected' : ''}>${String(g).replace('.', ',')}</option>`).join('');
        const farbe = ui.letzteFarbe || 'C00000', fuell = ui.letzteFuellung || d.akzente[0];
        return gruppe('Zwischenablage', gross('einfuegenAblage', ICON.einfuegen, 'Einfügen') + `<div class="b-stapel">${klein('ausschneiden', ICON.ausschneiden, 'Ausschneiden', { nurIcon:true })}${klein('kopieren', ICON.kopieren, 'Kopieren', { nurIcon:true })}</div>`)
          + gruppe('Folien', geteilt('neueFolie', ICON.neueFolie, 'Neue Folie', 'neueFolieMenu') + `<div class="b-stapel">${klein('layout', ICON.layout, 'Layout ▾', { wo:'start:layout' })}</div>`)
          + gruppe('Schriftart', `<div class="b-zeilen"><div class="b-zeile">
                <select class="b-wahl schrift" data-cmd="schriftart" data-wo="start:schriftart" title="Schriftart"${istText ? '' : ' disabled'}><option value="">${istText ? '' : ''}</option>${optSchrift}</select>
                <select class="b-wahl grad" data-cmd="schriftgrad" data-wo="start:schriftgrad" title="Schriftgrad"${istText ? '' : ' disabled'}>${istText ? '' : '<option></option>'}${optGrad}</select>
                ${klein('groesser', '<b class="t-icon">A<sup>▲</sup></b>', 'Schriftgrad vergrössern', { nurIcon:true, wo:'start:groesser' })}${klein('kleiner', '<b class="t-icon">A<sup>▼</sup></b>', 'Schriftgrad verkleinern', { nurIcon:true })}
              </div><div class="b-zeile">
                ${klein('fett', '<b class="t-icon f">F</b>', 'Fett', { nurIcon:true, wo:'start:fett' })}${klein('kursiv', '<b class="t-icon k">K</b>', 'Kursiv', { nurIcon:true })}${klein('unterstrichen', '<b class="t-icon u">U</b>', 'Unterstrichen', { nurIcon:true })}
                <span class="b-farbe" data-wo="start:schriftfarbeMenu"><button type="button" class="b-klein nur-icon" data-cmd="schriftfarbe" title="Schriftfarbe"><b class="t-icon">A</b><i class="farbbalken" style="background:#${farbe}"></i></button><button type="button" class="b-pfeil" data-cmd="schriftfarbeMenu" title="Schriftfarbe wählen">▾</button></span>
              </div></div>`)
          + gruppe('Absatz', `<div class="b-zeilen"><div class="b-zeile">${klein('aufzaehlung', ICON.aufzaehlung, 'Aufzählungszeichen', { nurIcon:true, wo:'start:aufzaehlung' })}</div>
              <div class="b-zeile">${klein('links', ICON.links, 'Linksbündig', { nurIcon:true })}${klein('zentriert', ICON.zentriert, 'Zentriert', { nurIcon:true, wo:'start:zentriert' })}${klein('rechts', ICON.rechts, 'Rechtsbündig', { nurIcon:true })}</div></div>`)
          + gruppe('Zeichnen', `<div class="b-stapel">
              <span class="b-farbe breit" data-wo="start:fuelleffekt"><button type="button" class="b-klein" data-cmd="fuelleffekt" title="Fülleffekt">${ICON.fuellen}<i class="farbbalken" style="background:#${fuell}"></i><span>Fülleffekt</span></button><button type="button" class="b-pfeil" data-cmd="fuelleffektMenu" title="Füllfarbe wählen">▾</button></span>
              ${klein('anordnen', ICON.anordnen, 'Anordnen ▾', { wo:'start:anordnen' })}</div>`);
      }
      case 'einfuegen':
        return gruppe('Folien', geteilt('neueFolie', ICON.neueFolie, 'Neue Folie', 'neueFolieMenu'))
          + gruppe('Bilder', gross('bilder', ICON.bilder, 'Bilder', { menu:true, wo:'einfuegen:bilder' }))
          + gruppe('Illustrationen', gross('formen', ICON.formen, 'Formen', { menu:true, wo:'einfuegen:formen' }) + gross('piktogramme', ICON.piktogramme, 'Piktogramme', { wo:'einfuegen:piktogramme' }))
          + gruppe('Text', gross('textfeld', ICON.textfeld, 'Textfeld', { wo:'einfuegen:textfeld' }));
      case 'entwurf':
        return gruppe('Designs', `<div class="b-galerie designs" data-wo="entwurf:designs">${P.DESIGNS.map(z => `<button type="button" class="g-design${z.id === pres.design ? ' an' : ''}" data-cmd="design" data-wert="${z.id}" title="${esc(z.name)}">
            <span class="g-mini" style="background:#${z.bg}">${z.deko.map(s => `<i style="left:${s.x / 960 * 100}%;top:${s.y / 540 * 100}%;width:${s.w / 960 * 100}%;height:${s.h / 540 * 100}%;background:#${s.farbe};${s.form === 'ellipse' ? 'border-radius:50%' : ''}"></i>`).join('')}
            <b style="color:#${z.titel};font-family:${esc(SCHRIFT(z.titelSchrift))}">Aa</b><span class="g-punkte">${z.akzente.slice(0, 4).map(a => `<i style="background:#${a}"></i>`).join('')}</span></span>
            <span class="g-name">${esc(z.name)}</span></button>`).join('')}</div>`, 'weit');
      case 'uebergaenge':
        return gruppe('Vorschau', gross('uebergangVorschau', ICON.vorschau, 'Vorschau', { wo:'uebergaenge:vorschau' }))
          + gruppe('Übergang zu dieser Folie', `<div class="b-galerie kacheln" data-wo="uebergaenge:galerie">${P.UEBERGAENGE.map(u => `<button type="button" class="g-kachel${(f.uebergang || 'ohne') === u.id ? ' an' : ''}" data-cmd="uebergang" data-wert="${u.id}">${uebergangIcon(u.id)}<span>${u.name}</span></button>`).join('')}</div>`, 'weit')
          + gruppe('Anzeigedauer', `<div class="b-stapel">${klein('fuerAlle', ICON.fuerAlle, 'Für alle übernehmen', { wo:'uebergaenge:fuerAlle' })}</div>`);
      case 'animationen': {
        const ok = el && !(el.typ === 'text' && !hatText(el.html));
        const art = el && el.anim ? el.anim.art : 'ohne';
        return gruppe('Vorschau', gross('animVorschau', ICON.vorschau, 'Vorschau', { wo:'animationen:vorschau' }))
          + gruppe('Animation', `<div class="b-galerie kacheln${ok ? '' : ' aus'}" data-wo="animationen:galerie">${P.ANIMATIONEN.map(a => `<button type="button" class="g-kachel${ok && art === a.id ? ' an' : ''}" data-cmd="animation" data-wert="${a.id}">${animIcon(a.id)}<span>${a.name}</span></button>`).join('')}</div>`
            + (ok ? '' : '<p class="b-leer">Tippe zuerst auf der Folie auf ein Bild oder einen Text.</p>'), 'weit')
          + gruppe('Anzeigedauer', `<div class="b-zeilen"><div class="b-zeile"><label class="b-label">Start:</label>
              <select class="b-wahl start" data-cmd="animStart" data-wo="animationen:start"${el && el.anim ? '' : ' disabled'}>${P.ANIM_START.map(s => `<option value="${s.id}"${el && el.anim && (el.anim.start || 'klick') === s.id ? ' selected' : ''}>${s.name}</option>`).join('')}</select></div>
              <div class="b-zeile" data-wo="animationen:frueher"><span class="b-label">Animation neu anordnen:</span>${klein('frueher', ICON.hoch, 'Früher')}${klein('spaeter', ICON.runter, 'Später')}</div></div>`);
      }
      case 'praesentation':
        return gruppe('Bildschirmpräsentation starten', gross('vonBeginn', ICON.vonBeginn, 'Von Beginn an', { wo:'praesentation:vonBeginn', titel:'Von Beginn an (F5)' }) + gross('abAktueller', ICON.abAktueller, 'Ab aktueller Folie', { wo:'praesentation:abAktueller', titel:'Ab aktueller Folie (Umschalt + F5)' }));
    }
    return '';
  }
  function renderBand(){
    $$('.pp-reiter').forEach(b => b.classList.toggle('an', b.dataset.reiter === ui.reiter));
    $('#band').innerHTML = bandHTML();
    zustandFormat();
  }
  /* Knöpfe F/K/U leuchten, wenn der markierte Text so formatiert ist */
  function zustandFormat(){
    const map = { fett:'bold', kursiv:'italic', unterstrichen:'underline' };
    const el = aktEl();
    for (const k in map){
      const b = $(`#band [data-cmd="${k}"]`);
      if (!b) continue;
      let an = false;
      if (ui.bearbeiten){ try { an = document.queryCommandState(map[k]); } catch (e) {} }
      b.classList.toggle('an', an);
    }
    if (el && el.typ === 'text'){
      const a = { l:'links', c:'zentriert', r:'rechts' }[el.ausr || 'l'];
      ['links', 'zentriert', 'rechts'].forEach(k => { const b = $(`#band [data-cmd="${k}"]`); if (b) b.classList.toggle('an', k === a); });
      const b = $('#band [data-cmd="aufzaehlung"]'); if (b) b.classList.toggle('an', !!el.aufz);
    }
  }

  /* ---------- Folienübersicht (links) ---------- */
  function renderListe(){
    const liste = $('#liste');
    const breite = liste.clientWidth - 34;
    const s = Math.max(60, breite) / FW;
    liste.innerHTML = pres.folien.map((f, i) => `<div class="pp-mini-zeile${i === ui.folie ? ' an' : ''}" data-nr="${i}">
        <span class="nr">${i + 1}${f.uebergang && f.uebergang !== 'ohne' ? `<i class="stern" title="Übergang">${ICON.stern}</i>` : ''}</span>
        <div class="pp-mini" style="width:${FW * s}px;height:${FH * s}px">${folieHTML(f, 'mini', s)}</div></div>`).join('');
  }
  let miniUhr = null;
  function miniSpaeter(){ clearTimeout(miniUhr); miniUhr = setTimeout(() => {
    const z = $(`#liste .pp-mini-zeile[data-nr="${ui.folie}"] .pp-mini`);
    if (!z) return renderListe();
    const s = z.clientWidth / FW;
    z.innerHTML = folieHTML(folie(), 'mini', s);
  }, 200); }

  /* ---------- Bühne (Folie in der Mitte) ---------- */
  function masse(){
    const b = $('#buehne');
    const bw = b.clientWidth, bh = b.clientHeight;
    const rand = bw < 560 ? 10 : 22;
    const s = Math.max(0.1, Math.min((bw - 2 * rand) / FW, (bh - 2 * rand) / FH));
    ui.s = s; ui.ox = Math.round((bw - FW * s) / 2); ui.oy = Math.round((bh - FH * s) / 2);
    const r = $('#rahmen');
    r.style.cssText = `left:${ui.ox}px;top:${ui.oy}px;width:${FW * s}px;height:${FH * s}px`;
    const fo = $('#rahmen .pp-folie'); if (fo) fo.style.transform = `scale(${s})`;
  }
  function renderBuehne(){
    masse();
    $('#rahmen').innerHTML = folieHTML(folie(), 'edit', ui.s, ' id="folie"');
    renderAuswahl();
  }
  function elDom(id){ return $(`#folie .pp-el[data-id="${id}"]`); }
  function aktualisiereEl(el){
    const alt = elDom(el.id);
    if (!alt) return;
    if (ui.bearbeiten === el.id){
      const d = design();
      alt.style.cssText = textStil(el, d);
      alt.className = ['pp-el', 'text', 'v-' + (el.vert || 't'), el.aufz ? 'aufz' : '', /^inhalt/.test(el.rolle || '') ? 'absatz' : '', el.rolle ? 'ph' : '', 'bearbeiten'].filter(Boolean).join(' ');
      return;
    }
    const t = document.createElement('div');
    t.innerHTML = elHTML(el, 'edit', design());
    if (t.firstElementChild) alt.replaceWith(t.firstElementChild); else alt.remove();
  }
  function bildschirm(el){ const s = ui.s; return { x:ui.ox + el.x * s, y:ui.oy + el.y * s, w:el.w * s, h:el.h * s }; }
  function renderAuswahl(fuehrung){
    const a = $('#auswahl');
    let h = '';
    if (ui.reiter === 'animationen'){
      const anims = folie().els.filter(e => e.anim).sort((p, q) => p.anim.nr - q.anim.nr);
      let n = 0;
      anims.forEach((e, i) => { if ((e.anim.start || 'klick') === 'klick') n++; const r = bildschirm(e); h += `<span class="pp-animnr" style="left:${r.x - 20}px;top:${r.y}px">${i === 0 && e.anim.start && e.anim.start !== 'klick' ? 0 : n}</span>`; });
    }
    const el = aktEl();
    if (el){
      const r = bildschirm(el);
      const griffe = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map(g => `<i class="pp-griff g-${g}" data-g="${g}"></i>`).join('');
      const kanten = ['ko', 'ku', 'kl', 'kr'].map(k => `<i class="pp-kante ${k}" data-g="move"></i>`).join('');
      h += `<div class="pp-sel${ui.bearbeiten === el.id ? ' bearb' : ''}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px">${kanten}${griffe}</div>`;
    }
    if (fuehrung){
      if (fuehrung.v) h += `<i class="pp-fuehrung v" style="left:${ui.ox + FW / 2 * ui.s}px;top:${ui.oy}px;height:${FH * ui.s}px"></i>`;
      if (fuehrung.h) h += `<i class="pp-fuehrung h" style="top:${ui.oy + FH / 2 * ui.s}px;left:${ui.ox}px;width:${FW * ui.s}px"></i>`;
    }
    a.innerHTML = h;
  }

  /* ---------- Auswählen und Text bearbeiten ---------- */
  function waehle(id){
    if (ui.auswahl === id) return;
    if (ui.bearbeiten && ui.bearbeiten !== id) beendeBearbeiten();
    ui.auswahl = id;
    if (['start', 'animationen'].includes(ui.reiter)) renderBand();
    renderAuswahl();
  }
  let vorBearbeiten = null;
  function starteBearbeiten(id, px, py){
    const el = elVon(id);
    if (!el || el.typ !== 'text') return;
    if (ui.bearbeiten && ui.bearbeiten !== id) beendeBearbeiten();
    ui.auswahl = id;
    if (ui.bearbeiten !== id){
      vorBearbeiten = schnappschuss();
      ui.bearbeiten = id;
      aktualisiereEl(Object.assign({}, el));             // neu zeichnen ohne Platzhaltertext
      const dom = elDom(id);
      const tx = dom && $('.tx', dom);
      if (!tx) return;
      dom.classList.add('bearbeiten');
      dom.classList.remove('leer');
      $$('.ph-icons', dom).forEach(n => n.remove());
      if (!hatText(el.html)) tx.innerHTML = '<div><br></div>';
      tx.contentEditable = 'true';
      tx.spellcheck = true;
      tx.setAttribute('lang', 'de-CH');
      tx.focus({ preventScroll:true });
      let r = null;
      if (px != null && hatText(el.html)){
        if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(px, py);
        else if (document.caretPositionFromPoint){ const c = document.caretPositionFromPoint(px, py); if (c){ r = document.createRange(); r.setStart(c.offsetNode, c.offset); } }
        if (r && !tx.contains(r.startContainer)) r = null;
      }
      if (!r){ r = document.createRange(); r.selectNodeContents(tx.lastElementChild || tx); r.collapse(false); }
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      if (['start', 'animationen'].includes(ui.reiter)) renderBand();
    }
    renderAuswahl();
    renderStatus();
  }
  function saeubern(html){
    const t = document.createElement('div');
    t.innerHTML = html;
    const erlaubt = { DIV:1, BR:1, B:1, STRONG:1, I:1, EM:1, U:1, FONT:1, SPAN:1, P:1 };
    (function geh(n){
      for (const k of Array.from(n.childNodes)){
        if (k.nodeType === 1){
          if (!erlaubt[k.tagName]){ if (/^(SCRIPT|STYLE|IFRAME|OBJECT|IMG|SVG)$/.test(k.tagName)) k.remove(); else { geh(k); k.replaceWith(...k.childNodes); } continue; }
          for (const a of Array.from(k.attributes)){
            if (k.tagName === 'FONT' && a.name === 'color') continue;
            if (a.name === 'style'){
              const s = k.style, behalte = [];
              if (s.fontWeight) behalte.push('font-weight:' + s.fontWeight);
              if (s.fontStyle) behalte.push('font-style:' + s.fontStyle);
              if (s.textDecorationLine) behalte.push('text-decoration:' + s.textDecorationLine);
              if (s.color) behalte.push('color:' + s.color);
              if (behalte.length) k.setAttribute('style', behalte.join(';')); else k.removeAttribute('style');
              continue;
            }
            k.removeAttribute(a.name);
          }
          geh(k);
        } else if (k.nodeType !== 3) k.remove();
      }
    })(t);
    return t.innerHTML;
  }
  function textAusDom(el){
    const tx = $('.tx', elDom(el.id) || document.createElement('div'));
    if (!tx) return;
    el.html = hatText(tx.innerHTML) ? saeubern(tx.innerHTML) : '';
  }
  function beendeBearbeiten(){
    if (!ui.bearbeiten) return;
    const id = ui.bearbeiten;
    const el = folie().els.find(e => e.id === id) || pres.folien.flatMap(f => f.els).find(e => e.id === id);
    const dom = elDom(id), tx = dom && $('.tx', dom);
    ui.bearbeiten = null; ui.range = null;
    if (el && tx){
      const vorher = el.html;
      el.html = hatText(tx.innerHTML) ? saeubern(tx.innerHTML) : '';
      tx.contentEditable = 'false';
      const f = pres.folien.find(fo => fo.els.includes(el));
      if (!el.rolle && !el.html && f){ f.els.splice(f.els.indexOf(el), 1); if (ui.auswahl === id) ui.auswahl = null; }
      if (vorher !== el.html || !f.els.includes(el)){ if (vorBearbeiten) merke(vorBearbeiten); }
      if (el.html && vorBearbeiten && ausSchnappschuss(vorBearbeiten).pres.folien.flatMap(x => x.els).find(x => x.id === id && x.html === el.html)){ /* unverändert */ }
    }
    vorBearbeiten = null;
    try { getSelection().removeAllRanges(); } catch (e) {}
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (el && elDom(id)) aktualisiereEl(el); else if (dom) dom.remove();
    renderAuswahl(); miniSpaeter(); renderStatus(); speichern(); spaeterPruefen();
    if (['start', 'animationen'].includes(ui.reiter)) renderBand();
  }
  /* Textfelder wachsen mit dem Text (wie im echten PowerPoint) */
  function passeHoeheAn(el){
    if (el.rolle) return;
    const dom = elDom(el.id), tx = dom && $('.tx', dom);
    if (!tx) return;
    const noetig = runde(tx.offsetHeight + 7.2);
    if (Math.abs(noetig - el.h) > 0.5){ el.h = noetig; dom.style.height = el.h + 'px'; renderAuswahl(); }
  }

  /* ---------- Text formatieren ---------- */
  function sichereAuswahl(){
    if (!ui.bearbeiten) return;
    const sel = getSelection();
    if (!sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    const tx = $('.tx', elDom(ui.bearbeiten) || document.createElement('div'));
    if (tx && tx.contains(r.commonAncestorContainer)) ui.range = r.cloneRange();
  }
  function brauchtText(){
    const el = aktEl();
    if (!el || el.typ !== 'text'){ hinweis('Tippe zuerst auf einen Text auf der Folie.'); return null; }
    return el;
  }
  function textBefehl(befehl, wert){
    const el = brauchtText(); if (!el) return;
    const dom = elDom(el.id), tx = dom && $('.tx', dom);
    if (!tx) return;
    const warAn = ui.bearbeiten === el.id;
    if (!warAn && !hatText(el.html)){ hinweis('Schreibe zuerst etwas in das Feld.'); return; }
    const vorher = schnappschuss();
    const sel = getSelection();
    const ganz = !warAn || !ui.range || ui.range.collapsed;
    if (!warAn) tx.contentEditable = 'true';
    tx.focus({ preventScroll:true });
    const r = document.createRange();
    if (ganz) r.selectNodeContents(tx); else { r.setStart(ui.range.startContainer, ui.range.startOffset); r.setEnd(ui.range.endContainer, ui.range.endOffset); }
    sel.removeAllRanges(); sel.addRange(r);
    try { document.execCommand('styleWithCSS', false, false); } catch (e) {}
    if (befehl === 'automatisch'){
      document.execCommand('foreColor', false, '#010203');
      $$('font', tx).forEach(f => { if (PP.hex6(f.getAttribute('color')) === '010203') f.replaceWith(...f.childNodes); });
      $$('[style]', tx).forEach(s => { if (PP.hex6(s.style.color) === '010203') s.style.color = ''; });
    } else document.execCommand(befehl, false, wert);
    const neu = saeubern(tx.innerHTML);
    if (neu !== el.html) merke(vorher);
    el.html = neu;
    if (!warAn){ tx.contentEditable = 'false'; sel.removeAllRanges(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); aktualisiereEl(el); }
    else if (ganz){ const e = document.createRange(); e.selectNodeContents(tx); e.collapse(false); sel.removeAllRanges(); sel.addRange(e); }
    else sichereAuswahl();
    zustandFormat(); miniSpaeter(); speichern(); spaeterPruefen();
  }
  function setzeText(fn){
    const el = brauchtText(); if (!el) return;
    merke();
    fn(el);
    aktualisiereEl(el);
    if (ui.bearbeiten === el.id){ passeHoeheAn(el); const tx = $('.tx', elDom(el.id)); if (tx){ tx.focus({ preventScroll:true }); if (ui.range){ const s = getSelection(); s.removeAllRanges(); s.addRange(ui.range); } } }
    else passeHoeheFrei(el);
    renderAuswahl(); miniSpaeter(); speichern(); spaeterPruefen();
    if (ui.reiter === 'start'){ const b = $('#band'); const sel1 = $('select.schrift', b), sel2 = $('select.grad', b); renderBand(); if (!sel1 || !sel2) return; }
  }
  function passeHoeheFrei(el){
    if (el.rolle) return;
    const dom = elDom(el.id), tx = dom && $('.tx', dom);
    if (tx){ el.h = runde(tx.offsetHeight + 7.2); dom.style.height = el.h + 'px'; }
  }
  function naechsterGrad(g, rauf){
    const L = P.GRADE;
    if (rauf){ for (const v of L) if (v > g) return v; return Math.min(400, g + 8); }
    for (let i = L.length - 1; i >= 0; i--) if (L[i] < g) return L[i];
    return Math.max(1, g - 1);
  }

  /* ---------- Folien ---------- */
  function neueFolie(layout){
    beendeBearbeiten();
    const akt = folie();
    if (!layout) layout = akt.layout === 'titel' ? 'inhalt' : akt.layout;
    aendere(() => {
      const f = neueFolieObj(layout);
      pres.folien.splice(ui.folie + 1, 0, f);
      ui.folie++; ui.auswahl = null;
    });
    const z = $(`#liste .pp-mini-zeile[data-nr="${ui.folie}"]`); if (z) z.scrollIntoView({ block:'nearest' });
  }
  function folieDuplizieren(i){
    beendeBearbeiten();
    aendere(() => {
      const f = klon(pres.folien[i]);
      f.id = neueId(); f.els.forEach(e => { e.id = neueId(); });
      pres.folien.splice(i + 1, 0, f);
      ui.folie = i + 1; ui.auswahl = null;
      flags.folieDupliziert = true;
    });
  }
  function folieLoeschen(i){
    beendeBearbeiten();
    if (pres.folien.length <= 1){ hinweis('Eine Folie muss bleiben.'); return; }
    aendere(() => { pres.folien.splice(i, 1); ui.folie = Math.max(0, Math.min(ui.folie, pres.folien.length - 1)); ui.auswahl = null; });
    hinweis('Folie gelöscht. Mit ↶ (Rückgängig) holst du sie zurück.');
  }
  function zeigeFolie(i){
    if (i === ui.folie) return;
    beendeBearbeiten();
    ui.folie = i; ui.auswahl = null;
    renderBuehne(); renderListe(); renderStatus();
    if (ui.reiter !== 'entwurf') renderBand();
    speichern();
  }
  function layoutAendern(id){
    beendeBearbeiten();
    aendere(() => {
      const f = folie(), L = P.LAYOUTS[id];
      const neu = [];
      const uebrig = f.els.slice();
      L.felder.forEach(fe => {
        let e = uebrig.find(z => z.rolle === fe.rolle);
        if (!e && fe.rolle === 'inhalt') e = uebrig.find(z => z.rolle === 'untertitel' && hatText(z.html));
        if (e){
          uebrig.splice(uebrig.indexOf(e), 1);
          if (e.gr === e.std) e.gr = fe.gr;
          Object.assign(e, { rolle:fe.rolle, x:fe.x, y:fe.y, w:fe.w, h:fe.h, std:fe.gr, ausr:e.ausr === ({ titel:'c', untertitel:'c' }[e.rolle] || 'l') ? fe.ausr : e.ausr, vert:fe.vert, vert0:fe.vert });
          if (/^inhalt/.test(fe.rolle) && e.aufz === undefined) e.aufz = true;
          neu.push(e);
        } else neu.push(feldElement(fe));
      });
      uebrig.forEach(e => {
        if (e.rolle){ if (!hatText(e.html)) return; e.rolle = null; }
        neu.push(e);
      });
      /* Reihenfolge: Platzhalter unten, alles andere darüber – wie vorher */
      f.els = neu;
      f.layout = id;
      ui.auswahl = null;
    });
  }
  function verschiebeFolie(von, nach){
    if (von === nach) return;
    aendere(() => {
      const [f] = pres.folien.splice(von, 1);
      pres.folien.splice(nach, 0, f);
      ui.folie = nach;
      flags.folieVerschoben = true;
    });
  }

  /* ---------- Einfügen ---------- */
  function fuegeEin(el, opt){
    beendeBearbeiten();
    aendere(() => { folie().els.push(el); ui.auswahl = el.id; });
    if (opt && opt.bearbeiten) setTimeout(() => starteBearbeiten(el.id), 30);
  }
  function textfeld(){
    const el = { id:neueId(), typ:'text', rolle:null, x:330, y:230, w:300, h:40, html:'', gr:18, std:18, ausr:'l', vert:'t', aufz:false };
    beendeBearbeiten();
    aendere(() => { folie().els.push(el); ui.auswahl = el.id; });
    starteBearbeiten(el.id);
    hinweis('Schreibe jetzt. Das Textfeld kannst du am Rand verschieben.');
  }
  function platzFuer(w0, h0, platz){
    if (platz){ const v = Math.min(platz.w / w0, platz.h / h0); const w = w0 * v, h = h0 * v; return { x:runde(platz.x + (platz.w - w) / 2), y:runde(platz.y + (platz.h - h) / 2), w:runde(w), h:runde(h) }; }
    const v = Math.min(1, 300 / Math.max(w0, h0));
    const w = runde(w0 * v), h = runde(h0 * v);
    return { x:runde((FW - w) / 2), y:runde((FH - h) / 2), w, h };
  }
  function ersetzePlatz(platzId, neu){
    beendeBearbeiten();
    aendere(() => {
      const f = folie();
      const i = f.els.findIndex(e => e.id === platzId);
      if (i >= 0) f.els.splice(i, 1, neu); else f.els.push(neu);
      ui.auswahl = neu.id;
    });
  }
  let platzZiel = null;
  function piktoEinfuegen(zeichen){
    const ziel = platzZiel && elVon(platzZiel);
    const pos = platzFuer(160, 160, ziel ? { x:ziel.x, y:ziel.y, w:ziel.w, h:Math.min(ziel.h, 220) } : null);
    if (!ziel){ const n = folie().els.filter(e => e.typ === 'picto' || e.typ === 'bild').length; pos.x += n * 18; pos.y += n * 12; }
    const el = Object.assign({ id:neueId(), typ:'picto', zeichen }, pos);
    if (ziel) ersetzePlatz(ziel.id, el); else fuegeEin(el);
    platzZiel = null;
  }
  function fotoWaehlen(){
    const inp = $('#datei-bild');
    inp.value = '';
    inp.onchange = () => {
      const datei = inp.files && inp.files[0];
      if (!datei) return;
      const ziel = platzZiel && elVon(platzZiel);
      platzZiel = null;
      bildAusBlob(datei, ziel);
    };
    inp.click();
  }
  /* Bild (Datei, Zwischenablage, hineingezogen) verkleinern und auf die Folie setzen */
  function bildAusBlob(blob, ziel){
    return new Promise(fertig => {
      if (!blob || !/^image\//.test(blob.type || '')){ hinweis('Das ist kein Bild.'); fertig(false); return; }
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); fertig(bildAusImg(img, blob.type === 'image/png', ziel)); };
      img.onerror = () => { URL.revokeObjectURL(url); hinweis('Dieses Bild kann nicht geöffnet werden.'); fertig(false); };
      img.src = url;
    });
  }
  function bildAusImg(img, png0, ziel){
    if (!img.naturalWidth || !img.naturalHeight){ hinweis('Dieses Bild kann nicht geöffnet werden.'); return false; }
    const max = 1000, v = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * v)); c.height = Math.max(1, Math.round(img.naturalHeight * v));
    const g = c.getContext('2d');
    const png = png0 && c.width * c.height < 600 * 600;
    if (!png){ g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(img, 0, 0, c.width, c.height);
    let src;
    try { src = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.8); } catch (e) { return false; }   // fremdes Bild ohne Erlaubnis
    if (JSON.stringify(pres).length + src.length > SPEICHER_MAX - 50000){
      hinweis('Im Übungsraum hat es keinen Platz mehr für noch ein Foto. Lösche ein Foto oder nimm ein Piktogramm.', 6000);
      return false;
    }
    if (ziel && !elVon(ziel.id)) ziel = null;
    const pos = platzFuer(c.width, c.height, ziel || null);
    const el = Object.assign({ id:neueId(), typ:'bild', src }, pos);
    if (ziel) ersetzePlatz(ziel.id, el); else fuegeEin(el);
    return true;
  }
  /* Bild von einer Internetadresse – geht nur, wenn die Seite es erlaubt */
  function bildAusUrl(src){
    if (/^data:image\//i.test(src)) return fetch(src).then(r => r.blob()).then(b => bildAusBlob(b)).catch(() => false);
    if (!/^https?:/i.test(src)) return Promise.resolve(false);
    return new Promise(fertig => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => fertig(bildAusImg(img, false, null));
      img.onerror = () => fertig(false);
      img.src = src;
      setTimeout(() => fertig(false), 8000);
    });
  }
  const NICHT_EINFUEGBAR = 'Dieses Bild lässt sich so nicht einfügen. Mache auf dem Bild einen Rechtsklick (oder halte den Finger darauf) → «Bild kopieren». Dann hier Strg + V.';

  /* ---------- Zwischenablage: Strg + C / Strg + X / Strg + V (auch Bilder aus dem Internet) ---------- */
  const KOPIE_MARKE = 'data-pp-kopie';
  function kopierEreignis(e, ausschneiden){
    if (ui.bearbeiten || show.an || $('.pp-dialog-hg') || $('.pp-datei')) return;     // Text kopiert der Browser selbst
    if (e.target && e.target.closest && e.target.closest('input, select, textarea')) return;
    const el = aktEl();
    if (!el){
      if (ui.fokus !== 'liste') return;
      e.preventDefault(); kopierTreffer = true;
      try { e.clipboardData.setData('text/html', '<span data-pp-folie="1"></span>'); e.clipboardData.setData('text/plain', ' '); } catch (x) {}
      kopiereFolie(ausschneiden);
      return;
    }
    e.preventDefault(); kopierTreffer = true;
    try {
      let html = `<span ${KOPIE_MARKE}="1"></span>`;
      if (el.typ === 'bild') html += `<img src="${el.src}">`;
      else if (el.typ === 'text') html += el.html;
      e.clipboardData.setData('text/html', html);
      e.clipboardData.setData('text/plain', el.typ === 'text' ? P.klartext(el.html) : ' ');
    } catch (x) {}
    kopiere(ausschneiden);
  }
  /* Inhalt der Zwischenablage einfügen: { bild:Blob|null, html, text } */
  function einfuegenAus(z){
    const text = z.text || '', html = z.html || '';
    if (z.bild){ beendeBearbeiten(); bildAusBlob(z.bild); return true; }
    if (html.includes('data-pp-folie') && ablageFolie){ fuegeFolieEin(); return true; }
    if (html.includes(KOPIE_MARKE) && ablage){ beendeBearbeiten(); fuegeAblageEin(); return true; }
    const m = html.match(/<img[^>]+src\s*=\s*["']([^"']+)["']/i) || (z.url ? [0, z.url] : null);
    if (m && (!ui.bearbeiten || !text.trim()) && text.trim().length < 4){
      beendeBearbeiten();
      bildAusUrl(m[1].replace(/&amp;/g, '&')).then(ok => { if (!ok) hinweis(NICHT_EINFUEGBAR, 8000); });
      return true;
    }
    if (ui.bearbeiten){ if (text) document.execCommand('insertText', false, text.slice(0, 5000)); return true; }
    if (text.trim()){
      const t = text.trim().slice(0, 2000);
      const el = { id:neueId(), typ:'text', rolle:null, x:180, y:200, w:600, h:40, html:t.split(/\r?\n/).map(z => `<div>${esc(z) || '<br>'}</div>`).join(''), gr:18, std:18, ausr:'l', vert:'t', vert0:'t', aufz:false };
      fuegeEin(el); setTimeout(() => passeHoeheFrei(el), 0);
      return true;
    }
    if (ablage){ fuegeAblageEin(); return true; }
    return false;
  }
  function ausZwischenablage(cd){
    let bild = null;
    for (const it of Array.from(cd.items || [])) if (it.kind === 'file' && /^image\//.test(it.type)){ bild = it.getAsFile(); if (bild) break; }
    if (!bild) bild = Array.from(cd.files || []).find(f => /^image\//.test(f.type)) || null;
    return { bild, html:cd.getData('text/html'), text:cd.getData('text/plain'), url:(cd.getData('text/uri-list') || '').split(/\r?\n/).find(z => z && !z.startsWith('#')) || '' };
  }
  /* Knopf «Einfügen» im Menüband: der Browser fragt evtl. einmal, ob er die Zwischenablage lesen darf */
  async function einfuegenKnopf(){
    if (navigator.clipboard && navigator.clipboard.read){
      try {
        const z = { bild:null, html:'', text:'' };
        for (const it of await navigator.clipboard.read()){
          const t = it.types.find(t => /^image\//.test(t));
          if (t && !z.bild) z.bild = await it.getType(t);
          if (it.types.includes('text/html') && !z.html) z.html = await (await it.getType('text/html')).text();
          if (it.types.includes('text/plain') && !z.text) z.text = await (await it.getType('text/plain')).text();
        }
        if (einfuegenAus(z)) return;
      } catch (e) {}
    }
    if (ablage && !ui.bearbeiten){ fuegeAblageEin(); return; }
    hinweis('Drücke Strg + V auf der Tastatur, um einzufügen.', 5000);
  }
  function formEinfuegen(id){
    const quadrat = ['stern', 'herz', 'ellipse'].includes(id);
    const w = quadrat ? 150 : 200, h = quadrat ? 150 : 120;
    const n = folie().els.filter(e => e.typ === 'form').length;
    fuegeEin({ id:neueId(), typ:'form', form:id, fuell:design().akzente[0], x:(FW - w) / 2 + n * 16, y:(FH - h) / 2 + n * 12, w, h });
  }

  /* ---------- Ebenen, Ablage, Löschen ---------- */
  function ebene(richtung){
    const el = aktEl();
    if (!el){ hinweis('Tippe zuerst auf ein Bild, eine Form oder einen Text.'); return; }
    aendere(() => {
      const L = folie().els, i = L.indexOf(el);
      L.splice(i, 1);
      if (richtung === 'vorne') L.push(el);
      else if (richtung === 'hinten'){ L.unshift(el); flags.inDenHintergrund = true; }
      else if (richtung === 'vor') L.splice(Math.min(L.length, i + 1), 0, el);
      else { L.splice(Math.max(0, i - 1), 0, el); if (i - 1 <= 0) flags.inDenHintergrund = true; }
    });
  }
  function loescheEl(){
    const el = aktEl(); if (!el) return;
    aendere(() => {
      if (el.rolle && el.typ === 'text' && hatText(el.html)) el.html = '';
      else { folie().els.splice(folie().els.indexOf(el), 1); ui.auswahl = null; }
    });
  }
  let ablageInfo = null, ablageFolie = null, kopierTreffer = false;
  function kopiere(ausschneiden){
    const el = aktEl();
    if (!el){ if (ui.fokus === 'liste') return kopiereFolie(ausschneiden); hinweis('Tippe zuerst auf etwas auf der Folie.'); return; }
    ablage = klon(el);
    ablageInfo = { folie:folie().id, aus:!!ausschneiden, zaehler:{} };
    if (ausschneiden){ aendere(() => { folie().els.splice(folie().els.indexOf(el), 1); ui.auswahl = null; }); hinweis('Ausgeschnitten. Mit «Einfügen» setzt du es wieder ein.'); }
    else hinweis('Kopiert. Mit «Einfügen» setzt du eine Kopie ein.');
  }
  function kopiereFolie(ausschneiden){
    beendeBearbeiten();
    ablageFolie = klon(folie());
    if (ausschneiden && pres.folien.length > 1){ folieLoeschen(ui.folie); hinweis('Folie ausgeschnitten. Mit Strg + V fügst du sie wieder ein.'); }
    else hinweis('Folie kopiert. Mit Strg + V fügst du sie ein.');
    ui.fokus = 'liste';
  }
  function fuegeFolieEin(){
    beendeBearbeiten();
    aendere(() => {
      const f = klon(ablageFolie);
      f.id = neueId(); f.els.forEach(e => { e.id = neueId(); });
      pres.folien.splice(ui.folie + 1, 0, f);
      ui.folie++; ui.auswahl = null;
    });
    ui.fokus = 'liste';
  }
  function dupliziereEl(){
    const el = aktEl(); if (!el) return;
    beendeBearbeiten();
    const n = klon(el);
    n.id = neueId(); n.x += 20; n.y += 20;
    if (n.rolle) n.rolle = null;
    delete n.anim;
    fuegeEin(n);
  }
  function fuegeAblageEin(){
    if (ui.bearbeiten){
      if (navigator.clipboard && navigator.clipboard.readText){
        navigator.clipboard.readText().then(t => { const tx = $('.tx', elDom(ui.bearbeiten) || document.createElement('div')); if (tx && t){ tx.focus(); document.execCommand('insertText', false, t); } }).catch(() => hinweis('Drücke Strg + V, um Text einzufügen.'));
      } else hinweis('Drücke Strg + V, um Text einzufügen.');
      return;
    }
    if (!ablage){ hinweis('Zuerst etwas kopieren: Tippe auf ein Ding und dann auf «Kopieren».'); return; }
    const el = klon(ablage);
    el.id = neueId();
    /* Wie PowerPoint: auf einer anderen Folie (oder nach Ausschneiden) am gleichen Platz, sonst etwas versetzt */
    const info = ablageInfo || { folie:null, aus:false, zaehler:{} }, ziel = folie().id;
    const n = (info.zaehler[ziel] || 0) + (ziel === info.folie && !info.aus ? 1 : 0);
    info.zaehler[ziel] = (info.zaehler[ziel] || 0) + 1;
    el.x += 20 * n; el.y += 20 * n;
    if (el.rolle && folie().els.some(e => e.rolle === el.rolle)) el.rolle = null;
    delete el.anim;
    fuegeEin(el);
  }

  /* ---------- Animationen ---------- */
  function setzeAnimation(art){
    const el = aktEl();
    if (!el){ hinweis('Tippe zuerst auf der Folie auf ein Bild oder einen Text.'); leuchte($('#rahmen')); return; }
    if (el.typ === 'text' && !hatText(el.html)){ hinweis('Dieses Feld ist leer. Schreibe zuerst etwas hinein.'); return; }
    beendeBearbeiten();
    aendere(() => {
      if (art === 'ohne'){ delete el.anim; return; }
      const max = Math.max(0, ...folie().els.filter(e => e.anim).map(e => e.anim.nr));
      el.anim = el.anim ? Object.assign(el.anim, { art }) : { art, start:'klick', nr:max + 1 };
    }, { render:false });
    renderBand(); renderAuswahl(); miniSpaeter();
    if (art !== 'ohne') spieleAnimationVorschau([el.id]);
  }
  function animReihenfolge(richtung){
    const el = aktEl();
    if (!el || !el.anim){ hinweis('Tippe zuerst auf ein Ding mit Animation (es hat eine kleine Zahl).'); return; }
    const L = folie().els.filter(e => e.anim).sort((a, b) => a.anim.nr - b.anim.nr);
    const i = L.indexOf(el), j = richtung === 'frueher' ? i - 1 : i + 1;
    if (j < 0 || j >= L.length){ hinweis(richtung === 'frueher' ? 'Diese Animation kommt schon zuerst.' : 'Diese Animation kommt schon zuletzt.'); return; }
    aendere(() => { const t = L[j].anim.nr; L[j].anim.nr = el.anim.nr; el.anim.nr = t; flags.animReihenfolge = true; }, { render:false });
    renderAuswahl();
  }

  /* ---------- Spieler: Präsentation, Vorschau von Übergängen und Animationen ---------- */
  function gruppenVon(f){
    const anims = f.els.filter(e => e.anim && e.anim.art !== 'ohne' && !(e.typ === 'text' && !hatText(e.html))).sort((a, b) => a.anim.nr - b.anim.nr);
    const gruppen = [];
    for (const e of anims){
      const st = e.anim.start || 'klick';
      if (st === 'klick' || !gruppen.length){ gruppen.push({ auto:st !== 'klick', pars:[[e]] }); continue; }
      const g = gruppen[gruppen.length - 1];
      if (st === 'mit') g.pars[g.pars.length - 1].push(e); else g.pars.push([e]);
    }
    return gruppen;
  }
  const ANIM_DAUER = id => (P.ANIMATIONEN.find(a => a.id === id) || {}).dauer || 0;
  function ebeneFuer(f, s, wartend){
    const e = document.createElement('div');
    e.className = 'pp-ebene';
    e.style.cssText = `width:${FW * s}px;height:${FH * s}px`;
    e.innerHTML = folieHTML(f, 'show', s);
    if (wartend) f.els.forEach(el => { if (el.anim && el.anim.art !== 'ohne'){ const d = $(`.pp-el[data-id="${el.id}"]`, e); if (d) d.classList.add('wartet'); } });
    return e;
  }
  function spieleEl(ebeneEl, el){
    const d = $(`.pp-el[data-id="${el.id}"]`, ebeneEl);
    if (!d) return;
    d.classList.remove('wartet');
    d.style.setProperty('--dy', (FH - el.y + 10) + 'px');
    if (el.anim.art !== 'erscheinen'){ d.classList.remove('ani-' + el.anim.art); void d.offsetWidth; d.classList.add('ani-' + el.anim.art); }
  }
  function spieleGruppe(ebeneEl, g){
    let zeit = 0;
    const uhren = [];
    g.pars.forEach(p => { const t = zeit; uhren.push(setTimeout(() => p.forEach(el => spieleEl(ebeneEl, el)), t)); zeit += Math.max(...p.map(el => ANIM_DAUER(el.anim.art))); });
    return new Promise(res => uhren.push(setTimeout(res, zeit + 30)));
  }
  function uebergang(behaelter, alt, neu, art){
    return new Promise(res => {
      if (!art || art === 'ohne' || !alt){ if (alt) alt.remove(); res(); return; }
      behaelter.classList.add('im-uebergang');
      neu.classList.add('ue-' + art + '-neu');
      if (alt) alt.classList.add('ue-' + art + '-alt');
      if (art === 'aufdecken') alt.style.zIndex = 3;
      setTimeout(() => { if (alt) alt.remove(); neu.className = 'pp-ebene'; behaelter.classList.remove('im-uebergang'); res(); }, 760);
    });
  }
  /* Vorschau auf der Bühne (Übergänge → Vorschau, Animationen → Vorschau) */
  let vorschauLaeuft = false;
  function vorschauBehaelter(){
    const v = document.createElement('div');
    v.className = 'pp-vorschau';
    v.style.cssText = `left:${ui.ox}px;top:${ui.oy}px;width:${FW * ui.s}px;height:${FH * ui.s}px`;
    $('#buehne').appendChild(v);
    return v;
  }
  async function spieleUebergangVorschau(){
    if (vorschauLaeuft) return;
    beendeBearbeiten();
    const f = folie();
    if (!f.uebergang || f.uebergang === 'ohne'){ hinweis('Diese Folie hat noch keinen Übergang. Wähle zuerst einen aus.'); return; }
    vorschauLaeuft = true;
    const v = vorschauBehaelter();
    const vorher = pres.folien[ui.folie - 1];
    const alt = vorher ? ebeneFuer(vorher, ui.s, false) : document.createElement('div');
    if (!vorher){ alt.className = 'pp-ebene'; alt.style.cssText = `width:${FW * ui.s}px;height:${FH * ui.s}px;background:#000`; }
    v.appendChild(alt);
    await new Promise(r => setTimeout(r, 250));
    const neu = ebeneFuer(f, ui.s, false);
    v.appendChild(neu);
    await uebergang(v, alt, neu, f.uebergang);
    await new Promise(r => setTimeout(r, 300));
    v.remove(); vorschauLaeuft = false;
  }
  async function spieleAnimationVorschau(nurIds){
    if (vorschauLaeuft) return;
    beendeBearbeiten();
    const f = folie();
    let gruppen = gruppenVon(f);
    if (nurIds) gruppen = [{ pars:[f.els.filter(e => nurIds.includes(e.id) && e.anim)] }];
    if (!gruppen.length || !gruppen[0].pars[0].length){ hinweis('Auf dieser Folie gibt es noch keine Animation.'); return; }
    vorschauLaeuft = true;
    const v = vorschauBehaelter();
    const e = ebeneFuer(f, ui.s, true);
    if (nurIds) f.els.forEach(el => { if (!nurIds.includes(el.id)){ const d = $(`.pp-el[data-id="${el.id}"]`, e); if (d) d.classList.remove('wartet'); } });
    v.appendChild(e);
    await new Promise(r => setTimeout(r, 300));
    for (const g of gruppen){ await spieleGruppe(e, g); await new Promise(r => setTimeout(r, 350)); }
    await new Promise(r => setTimeout(r, 400));
    v.remove(); vorschauLaeuft = false;
  }

  /* Bildschirmpräsentation */
  const show = { an:false, nr:0, schritt:0, gruppen:[], ebene:null, ende:false, s:1, busy:false };
  function starteShow(ab){
    beendeBearbeiten(); waehle(null);
    const o = document.createElement('div');
    o.className = 'pp-show';
    o.innerHTML = `<div class="pp-show-buehne"></div><div class="pp-show-steuer"><button type="button" data-s="zurueck" title="Zurück">${ICON.links2}</button><button type="button" data-s="weiter" title="Weiter">${ICON.rechts2}</button><button type="button" data-s="ende" title="Beenden (Esc)">${ICON.zu}</button><span class="pp-show-nr"></span></div>`;
    document.body.appendChild(o);
    try { if (o.requestFullscreen) o.requestFullscreen().catch(() => {}); } catch (e) {}
    Object.assign(show, { an:true, ende:false, nr:ab, el:o });
    flags.showGestartet = true;
    if (ab > 0) flags.showAbAktueller = true;
    speichern(); spaeterPruefen();
    showMasse();
    zeigeShowFolie(ab, false, false);
    let zeigUhr = null;
    const zeigeSteuer = () => { o.classList.add('steuer-an'); clearTimeout(zeigUhr); zeigUhr = setTimeout(() => o.classList.remove('steuer-an'), 2200); };
    o.addEventListener('pointermove', zeigeSteuer);
    let tx0 = null;
    o.addEventListener('pointerdown', e => {
      const b = e.target.closest('[data-s]');
      if (b){ e.stopPropagation(); zeigeSteuer(); ({ weiter:showWeiter, zurueck:showZurueck, ende:beendeShow })[b.dataset.s](); return; }
      tx0 = { x:e.clientX, y:e.clientY, t:Date.now() };
    });
    o.addEventListener('pointerup', e => {
      if (!tx0 || e.target.closest('[data-s]')) return;
      const dx = e.clientX - tx0.x;
      tx0 = null;
      if (e.button === 2) return;
      if (dx > 60) showZurueck(); else showWeiter();
      if (e.pointerType === 'touch') zeigeSteuer();
    });
    o.addEventListener('contextmenu', e => { e.preventDefault(); showZurueck(); });
  }
  function showMasse(){
    if (!show.an) return;
    const b = $('.pp-show-buehne', show.el);
    show.s = Math.min(innerWidth / FW, innerHeight / FH);
    b.style.cssText = `width:${FW * show.s}px;height:${FH * show.s}px`;
  }
  async function zeigeShowFolie(nr, mitUebergang, alleSichtbar){
    const b = $('.pp-show-buehne', show.el);
    const f = pres.folien[nr];
    const alt = show.ebene;
    show.busy = true;
    $$('.pp-show-ende', show.el).forEach(n => n.remove());
    const neu = ebeneFuer(f, show.s, !alleSichtbar);
    b.appendChild(neu);
    show.ebene = neu; show.nr = nr; show.ende = false;
    show.gruppen = gruppenVon(f); show.schritt = alleSichtbar ? show.gruppen.length : 0;
    $('.pp-show-nr', show.el).textContent = `Folie ${nr + 1} von ${pres.folien.length}`;
    await uebergang(b, alt, neu, mitUebergang ? f.uebergang : null);
    show.busy = false;
    if (!alleSichtbar && show.gruppen[0] && show.gruppen[0].auto){ show.schritt = 1; spieleGruppe(neu, show.gruppen[0]); }
  }
  function showWeiter(){
    if (!show.an || show.busy) return;
    if (show.ende){ beendeShow(); return; }
    if (show.schritt < show.gruppen.length){ spieleGruppe(show.ebene, show.gruppen[show.schritt++]); return; }
    if (show.nr < pres.folien.length - 1){ zeigeShowFolie(show.nr + 1, true, false); return; }
    show.ende = true;
    flags.showBisEnde = true; speichern(); spaeterPruefen();
    if (show.ebene){ show.ebene.remove(); show.ebene = null; }
    const e = document.createElement('div');
    e.className = 'pp-show-ende';
    e.textContent = 'Ende der Bildschirmpräsentation. Zum Beenden klicken.';
    $('.pp-show-buehne', show.el).appendChild(e);
    $('.pp-show-nr', show.el).textContent = '';
  }
  function showZurueck(){
    if (!show.an || show.busy) return;
    if (show.ende){ zeigeShowFolie(pres.folien.length - 1, false, true); return; }
    if (show.nr > 0) zeigeShowFolie(show.nr - 1, false, true);
  }
  function beendeShow(){
    if (!show.an) return;
    show.an = false;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    show.el.remove(); show.el = null; show.ebene = null;
    renderAnleitung();
  }

  /* ---------- Herunterladen ---------- */
  function dateiname(){
    const t = P.titelVon(pres).replace(/[\\/:*?"<>|#%{}~&]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50);
    return (t || 'Meine Präsentation') + '.pptx';
  }
  async function herunterladen(){
    beendeBearbeiten();
    const knopf = $('#dl-knopf');
    if (knopf){ knopf.disabled = true; knopf.querySelector('span').textContent = 'Datei wird erstellt …'; }
    try {
      const blob = await P.exportiere(pres);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = dateiname();
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      flags.heruntergeladen = true; speichern(); spaeterPruefen();
      window.__ppLetzteDatei = blob;
      if (knopf){ knopf.querySelector('span').textContent = 'Heruntergeladen ✓'; setTimeout(() => { knopf.disabled = false; knopf.querySelector('span').textContent = 'Als PowerPoint-Datei herunterladen'; }, 2500); }
      hinweis(`Gespeichert als «${dateiname()}» im Ordner Downloads.`, 5000);
    } catch (e) {
      console.error(e);
      if (knopf){ knopf.disabled = false; knopf.querySelector('span').textContent = 'Als PowerPoint-Datei herunterladen'; }
      hinweis('Das Herunterladen hat nicht geklappt. Versuche es noch einmal.', 5000);
    }
  }

  /* ---------- Menüs und Dialoge ---------- */
  function schliesseMenue(){ $$('.pp-menue').forEach(m => m.remove()); }
  function oeffneMenue(anker, html, beiKlick, kl){
    schliesseMenue();
    const m = document.createElement('div');
    m.className = 'pp-menue ' + (kl || '');
    m.innerHTML = html;
    $('#pp').appendChild(m);
    const pp = $('#pp').getBoundingClientRect();
    let x, y;
    if (anker && anker.getBoundingClientRect){ const r = anker.getBoundingClientRect(); x = r.left - pp.left; y = r.bottom - pp.top + 2; }
    else { x = anker.x - pp.left; y = anker.y - pp.top; }
    const mw = m.offsetWidth, mh = m.offsetHeight;
    x = Math.max(4, Math.min(x, pp.width - mw - 4));
    if (y + mh > pp.height - 4) y = Math.max(4, pp.height - mh - 4);
    m.style.left = x + 'px'; m.style.top = y + 'px';
    m.addEventListener('pointerdown', e => e.preventDefault());
    m.addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b || b.disabled) return; schliesseMenue(); beiKlick(b.dataset.w, b); });
    return m;
  }
  function layoutMenue(anker, beiKlick, titel){
    return oeffneMenue(anker, `<p class="m-titel">${titel}</p><div class="m-layouts">${P.LAYOUT_REIHE.map(id => `<button type="button" data-w="${id}"${id === folie().layout && titel === 'Layout' ? ' class="an"' : ''}>${layoutIcon(id)}<span>${P.LAYOUTS[id].name}</span></button>`).join('')}</div>`, beiKlick);
  }
  function farbMenue(anker, art, beiKlick){
    const d = design();
    const design1 = [d.text, d.titel, ...d.akzente];
    const knopf = f => `<button type="button" class="m-farbe" data-w="${f.f}" title="${esc(f.n)}" style="background:#${f.f}"></button>`;
    return oeffneMenue(anker, (art === 'text' ? '<button type="button" class="m-zeile" data-w="auto"><i class="m-farbe-mini" style="background:#' + d.text + '"></i>Automatisch</button>' : '')
      + `<p class="m-titel">Designfarben</p><div class="m-farben">${design1.map((f, i) => knopf({ f, n:i === 0 ? 'Text' : i === 1 ? 'Titel' : 'Akzent ' + (i - 1) })).join('')}${P.GRUNDFARBEN.map(knopf).join('')}</div>`
      + `<p class="m-titel">Standardfarben</p><div class="m-farben">${P.STANDARDFARBEN.map(knopf).join('')}</div>`, beiKlick, 'farbmenue');
  }
  function dialog(titel, innen, kl){
    schliesseDialog();
    const h = document.createElement('div');
    h.className = 'pp-dialog-hg';
    h.innerHTML = `<div class="pp-dialog ${kl || ''}" role="dialog" aria-label="${esc(titel)}"><div class="d-kopf"><b>${esc(titel)}</b><button type="button" class="d-zu" data-d="zu" title="Schliessen">${ICON.zu}</button></div><div class="d-innen">${innen}</div></div>`;
    $('#pp').appendChild(h);
    h.addEventListener('pointerdown', e => { if (e.target === h) schliesseDialog(); });
    $('[data-d="zu"]', h).onclick = schliesseDialog;
    return h;
  }
  function schliesseDialog(){ $$('.pp-dialog-hg').forEach(d => d.remove()); }
  function piktoDialog(){
    let kat = ui.piktoKat || 0, wahl = null;
    const h = dialog('Piktogramme', `<div class="pk-wrap"><nav class="pk-kat">${P.PIKTOGRAMME.map((k, i) => `<button type="button" data-k="${i}">${esc(k.name)}</button>`).join('')}</nav><div class="pk-raster"></div></div>
      <div class="d-fuss"><span class="d-leise">Bild antippen, dann «Einfügen».</span><button type="button" class="d-knopf haupt" data-d="ok" disabled>Einfügen</button><button type="button" class="d-knopf" data-d="abbrechen">Abbrechen</button></div>`, 'pikto');
    const raster = $('.pk-raster', h), ok = $('[data-d="ok"]', h);
    const zeichne = () => {
      $$('.pk-kat button', h).forEach(b => b.classList.toggle('an', +b.dataset.k === kat));
      raster.innerHTML = P.PIKTOGRAMME[kat].zeichen.split(/\s+/).filter(Boolean).map(z => `<button type="button" data-z="${esc(z)}">${esc(z)}</button>`).join('');
      wahl = null; ok.disabled = true;
    };
    $('.pk-kat', h).onclick = e => { const b = e.target.closest('[data-k]'); if (b){ kat = ui.piktoKat = +b.dataset.k; zeichne(); } };
    raster.onclick = e => { const b = e.target.closest('[data-z]'); if (!b) return; $$('button', raster).forEach(x => x.classList.toggle('an', x === b)); wahl = b.dataset.z; ok.disabled = false; };
    raster.ondblclick = e => { const b = e.target.closest('[data-z]'); if (b){ schliesseDialog(); piktoEinfuegen(b.dataset.z); } };
    ok.onclick = () => { if (wahl){ schliesseDialog(); piktoEinfuegen(wahl); } };
    $('[data-d="abbrechen"]', h).onclick = () => { platzZiel = null; schliesseDialog(); };
    zeichne();
  }
  function onlineBilderDialog(){
    const h = dialog('Onlinebilder', `<p class="d-text">Im <b>echten PowerPoint</b> kannst du hier im Internet nach Bildern suchen. Im Übungsraum geht das nicht.</p>
      <p class="d-text">Nimm hier <b>Piktogramme</b> oder ein Foto von <b>diesem Gerät</b>. Und denk daran: Wenn du später ein Bild aus dem Internet nimmst, schreibst du klein dazu, woher es ist.</p>
      <div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="pikto">Piktogramme öffnen</button><button type="button" class="d-knopf" data-d="abbrechen">Schliessen</button></div>`);
    $('[data-d="pikto"]', h).onclick = () => { schliesseDialog(); piktoDialog(); };
    $('[data-d="abbrechen"]', h).onclick = schliesseDialog;
  }
  function frage(text, ja, nein, beiJa){
    const h = dialog('Bitte bestätigen', `<p class="d-text">${text}</p><div class="d-fuss"><button type="button" class="d-knopf warn" data-d="ja">${esc(ja)}</button><button type="button" class="d-knopf" data-d="nein">${esc(nein)}</button></div>`);
    $('[data-d="ja"]', h).onclick = () => { schliesseDialog(); beiJa(); };
    $('[data-d="nein"]', h).onclick = schliesseDialog;
  }
  /* Datei (wie die «Backstage»-Ansicht im echten PowerPoint) */
  function dateiAnsicht(seite){
    beendeBearbeiten(); schliesseMenue();
    seite = seite || 'herunterladen';
    let d = $('.pp-datei');
    if (!d){ d = document.createElement('div'); d.className = 'pp-datei'; $('#pp').appendChild(d); }
    const inhalt = seite === 'neu'
      ? `<h2>Neu</h2><p>Möchtest du mit einer leeren Präsentation neu beginnen? Deine jetzigen Folien werden dabei gelöscht.</p>
         <p class="leise">Tipp: Lade sie vorher herunter, wenn du sie noch brauchst.</p>
         <button type="button" class="d-gross" data-dd="leeren">${ICON.neu}<span>Leere Präsentation</span></button>`
      : `<h2>Herunterladen</h2><p>Speichere deine Präsentation als <b>PowerPoint-Datei</b>. Dann kannst du im echten PowerPoint weiterarbeiten.</p>
         <button type="button" class="d-gross" id="dl-knopf" data-dd="laden">${ICON.herunterladen}<span>Als PowerPoint-Datei herunterladen</span></button>
         <ol class="d-schritte"><li>Die Datei <b>${esc(dateiname())}</b> landet im Ordner <b>Downloads</b>.</li>
         <li>Tippe sie an. Sie öffnet sich im echten PowerPoint.</li>
         <li>Oben ein gelber Balken <b>«Geschützte Ansicht»</b>? Tippe auf <b>«Bearbeitung aktivieren»</b>.</li>
         <li>Im echten PowerPoint: <b>Datei → Speichern unter</b> und in deinem Ordner speichern.</li></ol>
         <p class="leise">Im Übungsraum bleiben deine Folien nur auf diesem Gerät gespeichert.</p>`;
    d.innerHTML = `<nav class="dd-nav"><button type="button" data-dd="zurueck" class="dd-zurueck">${ICON.pfeilZurueck}<span>Zurück</span></button>
      <button type="button" data-dd="herunterladen" class="${seite !== 'neu' ? 'an' : ''}">Herunterladen</button><button type="button" data-dd="neu" class="${seite === 'neu' ? 'an' : ''}">Neu</button></nav><div class="dd-inhalt">${inhalt}</div>`;
    d.onclick = e => {
      const b = e.target.closest('[data-dd]'); if (!b) return;
      const w = b.dataset.dd;
      if (w === 'zurueck'){ d.remove(); if (ui.reiter === 'datei') ui.reiter = 'start'; renderBand(); }
      else if (w === 'herunterladen' || w === 'neu') dateiAnsicht(w);
      else if (w === 'laden') herunterladen();
      else if (w === 'leeren') frage('Wirklich alle Folien löschen und neu beginnen?', 'Ja, neu beginnen', 'Abbrechen', () => {
        merke(); pres = leerePraesentation(); ui.folie = 0; ui.auswahl = null; d.remove(); ui.reiter = 'start'; alles(); speichern();
      });
    };
  }

  /* ---------- Hinweise und «Zeig mir wo» ---------- */
  let hinweisUhr = null;
  function hinweis(text, dauer){
    const h = $('#hinweis');
    h.textContent = text; h.classList.add('an');
    clearTimeout(hinweisUhr); hinweisUhr = setTimeout(() => h.classList.remove('an'), dauer || 3500);
  }
  function versteckeHinweis(){ clearTimeout(hinweisUhr); const h = $('#hinweis'); if (h) h.classList.remove('an'); }
  /* Jedes Element hat seine eigene Uhr – sonst löscht ein früheres «Zeig mir wo» das Leuchten zu früh */
  const zeigUhren = new WeakMap();
  function leuchte(el){
    if (!el) return;
    clearTimeout(zeigUhren.get(el));
    el.classList.remove('pp-zeig'); void el.offsetWidth; el.classList.add('pp-zeig');
    zeigUhren.set(el, setTimeout(() => el.classList.remove('pp-zeig'), 4200));
    machePlatz(el);
  }
  /* Liegt das Ziel unter der Anleitung (kleiner Bildschirm), wird die Anleitung kurz durchsichtig */
  let durchUhr = null;
  function machePlatz(el){
    const a = $('#anleitung');
    if (!a || !ui.anleitung || getComputedStyle(a).position !== 'absolute') return;
    const r = el.getBoundingClientRect(), q = a.getBoundingClientRect();
    if (r.right <= q.left || r.left >= q.right || r.bottom <= q.top || r.top >= q.bottom) return;
    a.classList.add('durch');
    clearTimeout(durchUhr); durchUhr = setTimeout(() => a.classList.remove('durch'), 3500);
  }
  function woElement(wo){
    if (!wo) return null;
    if (wo === 'folienliste') return $('#liste');
    if (wo === 'rueckgaengig') return $('[data-cmd="rueckgaengig"]');
    if (wo === 'datei') return $('.pp-reiter[data-reiter="datei"]');
    const [reiter, cmd] = wo.split(':');
    return $(`#band [data-wo="${wo}"]`) || $(`#band [data-cmd="${cmd}"]`);
  }
  function oeffneReiter(reiter){
    if (ui.reiter === reiter) return null;
    ui.reiter = reiter; renderBand(); renderAuswahl(); speichern();
    return $(`.pp-reiter[data-reiter="${reiter}"]`);
  }
  /* Knopf im Menüband zeigen: Reiter öffnen (und kurz mitleuchten lassen), dann den Knopf */
  function zeigeKnopf(wo, text){
    const tab = oeffneReiter(wo.split(':')[0]);
    const el = woElement(wo);
    if (tab) leuchte(tab);
    if (el) leuchte(el);
    const aus = el && (el.matches(':disabled') || el.classList.contains('aus') || el.querySelector('select:disabled'));
    if (text) hinweis(text, 5000);
    else if (aus) hinweis(/^animationen/.test(wo) ? 'Tippe zuerst auf der Folie auf ein Bild oder einen Text – dann geht das.' : 'Tippe zuerst auf der Folie auf einen Text – dann geht das.', 5000);
    else if (tab) hinweis(`Ich habe oben «${tab.textContent}» geöffnet. Der Knopf blinkt.`, 4500);
    else versteckeHinweis();
  }
  /* Feld auf einer Folie zeigen – wenn nötig zuerst zur passenden Folie wechseln */
  function zeigePlatz(art){
    const r = art.replace(/2$/, '');
    const feld = f => f.els.find(e => e.rolle === r) || f.els.find(e => e.rolle && e.rolle.startsWith(r));
    const passt = i => !!feld(pres.folien[i]) && (art === 'titel' ? i === 0 : art === 'titel2' ? i > 0 : true);
    let nr = passt(ui.folie) ? ui.folie : pres.folien.findIndex((f, i) => passt(i));
    if (nr < 0){
      if (art === 'titel2' || r === 'inhalt') zeigeKnopf('start:neueFolieMenu', 'Dafür brauchst du eine neue Folie mit «Titel und Inhalt». Tippe auf den blinkenden Knopf.');
      else zeigeKnopf('start:layout', 'Diese Folie hat kein solches Feld. Wähle ein anderes Layout.');
      return;
    }
    if (nr !== ui.folie){ beendeBearbeiten(); zeigeFolie(nr); hinweis(`Hier, auf Folie ${nr + 1}.`, 3000); }
    else versteckeHinweis();
    const el = feld(pres.folien[nr]);
    setTimeout(() => leuchte(elDom(el.id)), 60);
  }
  /* Bild auf der Folie zeigen (zum Verschieben und Grösse ändern) */
  function zeigeBild(){
    const istBild = e => e.typ === 'bild' || e.typ === 'picto' || e.typ === 'form';
    const a = aktEl();
    if (a && istBild(a)){ versteckeHinweis(); leuchte($('#auswahl .pp-sel')); return; }
    let nr = folie().els.some(istBild) ? ui.folie : pres.folien.findIndex(f => f.els.some(istBild));
    if (nr < 0){ zeigeKnopf('einfuegen:bilder', 'Füge zuerst ein Bild ein. Der Knopf blinkt.'); return; }
    const gewechselt = nr !== ui.folie;
    if (gewechselt){ beendeBearbeiten(); zeigeFolie(nr); }
    const el = pres.folien[nr].els.find(istBild);
    hinweis((gewechselt ? `Hier, auf Folie ${nr + 1}: ` : '') + 'Tippe auf das Bild. Dann erscheinen die Punkte zum Ziehen.', 4500);
    setTimeout(() => leuchte(elDom(el.id)), 60);
  }
  function zeigeWo(wo){
    if (!wo) return;
    schliesseMenue();
    /* Die Datei-Ansicht verdeckt alles andere */
    if (wo !== 'datei' && $('.pp-datei')){ $('.pp-datei').remove(); if (ui.reiter === 'datei') ui.reiter = 'start'; renderBand(); }
    if (wo.startsWith('platz:')) return zeigePlatz(wo.slice(6));
    if (wo === 'auswahl') return zeigeBild();
    if (wo.includes(':')) return zeigeKnopf(wo);
    versteckeHinweis();
    leuchte(woElement(wo));
  }

  /* ---------- Anleitung (rechts) ---------- */
  function helfer(){
    const folien = pres.folien;
    const alle = [];
    folien.forEach((f, i) => f.els.forEach(e => alle.push({ e, i })));
    const absaetze = e => P.absaetzeAus(e.html).filter(a => a.runs.some(r => r.t && /\S/.test(r.t))).length;
    return {
      folien, flags,
      elemente: fn => alle.filter(o => fn(o.e, o.i)).map(o => o.e),
      texte: () => alle.filter(o => o.e.typ === 'text').map(o => o.e),
      hatText: e => hatText(e.html),
      absaetze,
      irgendeinText: (fFn, rolle) => alle.some(o => (!fFn || fFn(o.i)) && o.e.rolle === rolle && hatText(o.e.html)),
      flag: n => !!flags[n],
      standardGrad: e => e.std || 18
    };
  }
  let pruefUhr = null;
  function spaeterPruefen(){ clearTimeout(pruefUhr); pruefUhr = setTimeout(pruefe, 250); }
  function pruefe(){
    const H = helfer();
    const neu = [];
    P.ETAPPEN.forEach(et => et.auftraege.forEach(a => {
      const k = et.id + '.' + a.id;
      if (erledigt.has(k)) return;
      let ok = false;
      try { ok = !!a.test(H); } catch (e) {}
      if (ok){ erledigt.add(k); neu.push({ et, a }); }
    }));
    if (neu.length){
      speichern();
      const et = P.ETAPPEN[ui.etappe];
      const grundFertigVorher = et && et.auftraege.filter(a => !a.profi).every(a => erledigt.has(et.id + '.' + a.id) && !neu.some(n => n.et === et && n.a === a));
      ui.auftrag = null;
      renderAnleitung();
      const n = neu[neu.length - 1];
      const fertig = et && et.auftraege.filter(a => !a.profi).every(a => erledigt.has(et.id + '.' + a.id));
      if (fertig && !grundFertigVorher && neu.some(x => x.et === et)) feiere(et);
      else lob(n.a.profi ? '⭐ Profi-Auftrag geschafft!' : 'Super, erledigt!');
    } else renderAnleitungLeicht();
  }
  function lob(text){
    const l = $('#anl-lob');
    if (!l) return;
    l.textContent = text; l.classList.remove('an'); void l.offsetWidth; l.classList.add('an');
  }
  function feiere(et){
    const b = $('#anl-banner');
    if (!b) return;
    const naechste = P.ETAPPEN[P.ETAPPEN.indexOf(et) + 1];
    const profiOffen = et.auftraege.some(a => a.profi && !erledigt.has(et.id + '.' + a.id));
    b.innerHTML = `<b>🎉 Etappe geschafft!</b><span>${profiOffen ? 'Willst du noch einen ⭐ Profi-Auftrag? Oder weiter:' : 'Weiter geht\'s:'}</span><button type="button" data-anl="etappe" data-nr="${naechste ? P.ETAPPEN.indexOf(naechste) : P.ETAPPEN.length}">${naechste ? esc(naechste.titel) : 'Präsentations-Check'} ›</button>`;
    b.classList.add('an');
  }
  function etappeFertig(et){ return et.auftraege.filter(a => !a.profi).every(a => erledigt.has(et.id + '.' + a.id)); }
  function renderAnleitung(){
    const a = $('#anleitung');
    $('#pp').classList.toggle('anl-zu', !ui.anleitung);
    if (!ui.anleitung){ a.innerHTML = ''; masse(); renderAuswahl(); return; }
    const anz = P.ETAPPEN.length;
    const nav = P.ETAPPEN.map((et, i) => `<button type="button" class="anl-pille${i === ui.etappe ? ' an' : ''}${etappeFertig(et) ? ' fertig' : ''}" data-anl="etappe" data-nr="${i}" title="${esc(et.titel)}">${etappeFertig(et) ? '✓' : i + 1}</button>`).join('')
      + `<button type="button" class="anl-pille check${ui.etappe === anz ? ' an' : ''}" data-anl="etappe" data-nr="${anz}" title="Präsentations-Check">★</button>`;
    let inhalt;
    if (ui.ansicht === 'nachschlagen') inhalt = nachschlagenHTML();
    else if (ui.etappe >= anz) inhalt = checkHTML();
    else inhalt = etappeHTML(P.ETAPPEN[ui.etappe]);
    a.innerHTML = `<div class="anl-kopf"><div class="anl-umschalt"><button type="button" data-anl="ansicht" data-w="auftraege" class="${ui.ansicht !== 'nachschlagen' ? 'an' : ''}">Aufträge</button><button type="button" data-anl="ansicht" data-w="nachschlagen" class="${ui.ansicht === 'nachschlagen' ? 'an' : ''}">Nachschlagen</button></div><button type="button" class="anl-zu" data-anl="zu" title="Anleitung ausblenden">${ICON.zu}</button></div>
      ${ui.ansicht === 'nachschlagen' ? '' : `<nav class="anl-etappen">${nav}</nav>`}
      <div class="anl-inhalt">${inhalt}</div>
      <div class="anl-banner" id="anl-banner"></div><div class="anl-lob" id="anl-lob"></div>`;
  }
  function renderAnleitungLeicht(){ if (ui.etappe >= P.ETAPPEN.length && ui.ansicht !== 'nachschlagen'){ const i = $('#anleitung .anl-inhalt'); if (i) i.innerHTML = checkHTML(); } }
  function etappeHTML(et){
    const i = P.ETAPPEN.indexOf(et);
    const offen = et.auftraege.find(a => !erledigt.has(et.id + '.' + a.id) && !a.profi) || et.auftraege.find(a => !erledigt.has(et.id + '.' + a.id));
    const fokus = (ui.auftrag && et.auftraege.find(a => a.id === ui.auftrag)) || offen;
    const zeile = a => {
      const ok = erledigt.has(et.id + '.' + a.id), f = a === fokus;
      return `<li class="anl-a${ok ? ' ok' : ''}${f ? ' fokus' : ''}${a.profi ? ' profi' : ''}" data-anl="auftrag" data-id="${a.id}">
        <span class="anl-mark">${ok ? ICON.haken : a.profi ? '⭐' : ''}</span><div class="anl-text"><b>${esc(a.text)}</b>
        ${f ? `<p>${esc(a.wie)}</p><div class="anl-knoepfe">${a.wo ? `<button type="button" data-anl="zeig" data-wo="${a.wo}">${ICON.zeig}Zeig mir wo</button>` : ''}${a.knopf && !ok ? `<button type="button" class="haupt" data-anl="knopf" data-id="${a.id}">${esc(a.knopf)}</button>` : ''}</div>` : ''}</div></li>`;
    };
    const grund = et.auftraege.filter(a => !a.profi), profi = et.auftraege.filter(a => a.profi);
    return `<h3><small>Etappe ${i + 1} von ${P.ETAPPEN.length}</small>${esc(et.titel)}</h3>
      <ol class="anl-liste">${grund.map(zeile).join('')}</ol>
      ${profi.length ? `<p class="anl-profi-titel">⭐ Für Profis</p><ol class="anl-liste">${profi.map(zeile).join('')}</ol>` : ''}
      ${et.tipp ? `<p class="anl-tipp">💡 ${esc(et.tipp)}</p>` : ''}
      <div class="anl-fuss">${i > 0 ? `<button type="button" data-anl="etappe" data-nr="${i - 1}">‹ Zurück</button>` : '<span></span>'}<button type="button" data-anl="etappe" data-nr="${i + 1}">${i + 1 < P.ETAPPEN.length ? 'Weiter ›' : 'Check ›'}</button></div>`;
  }
  function pruefungen(){
    const d = design(), F = pres.folien;
    const nrn = arr => arr.map(i => i + 1).join(', ');
    const res = [];
    const ohneTitel = F.map((f, i) => (f.layout !== 'leer' && !f.els.some(e => e.rolle === 'titel' && hatText(e.html))) ? i : -1).filter(i => i >= 0);
    res.push({ ok:!ohneTitel.length, t:'Jede Folie hat einen Titel.', f:`Folie ${nrn(ohneTitel)}: Titel fehlt.` });
    const vielText = F.map((f, i) => { const T = f.els.filter(e => e.typ === 'text' && e.rolle !== 'titel'); const abs = T.reduce((s, e) => s + P.absaetzeAus(e.html).filter(a => a.runs.some(r => r.t && /\S/.test(r.t))).length, 0); const w = T.reduce((s, e) => s + (P.klartext(e.html).match(/\S+/g) || []).length, 0); return abs > 6 || w > 40 ? i : -1; }).filter(i => i >= 0);
    res.push({ ok:!vielText.length, t:'Wenig Text: höchstens 6 Stichworte pro Folie.', f:`Folie ${nrn(vielText)}: viel Text. Kürze ihn auf Stichworte.` });
    const klein = F.map((f, i) => f.els.some(e => e.typ === 'text' && hatText(e.html) && e.gr < 20) ? i : -1).filter(i => i >= 0);
    res.push({ ok:!klein.length, t:'Schrift gross genug: mindestens 20 Punkt.', f:`Folie ${nrn(klein)}: Schrift kleiner als 20.` });
    const mitBild = F.filter(f => f.els.some(e => e.typ === 'bild' || e.typ === 'picto')).length;
    const brauch = Math.ceil(F.length / 2);
    res.push({ ok:mitBild >= brauch && F.length > 1, t:'Bilder helfen: mindestens auf jeder zweiten Folie ein Bild.', f:F.length < 2 ? 'Du hast erst eine Folie.' : `Erst auf ${mitBild} von ${F.length} Folien ein Bild.` });
    const schlecht = F.map((f, i) => f.els.some(e => {
      if (e.typ !== 'text' || !hatText(e.html)) return false;
      const grund = e.rolle === 'titel' ? d.titel : d.text;
      const farben = [grund].concat(P.absaetzeAus(e.html).flatMap(a => a.runs.map(r => r.farbe).filter(Boolean)));
      return farben.some(c => P.kontrast(c, d.bg) < (e.gr >= 24 ? 3 : 4.5));
    }) ? i : -1).filter(i => i >= 0);
    res.push({ ok:!schlecht.length, t:'Gut lesbar: Die Schrift hebt sich vom Hintergrund ab.', f:`Folie ${nrn(schlecht)}: eine Farbe ist schlecht lesbar.` });
    const vielAnim = F.map((f, i) => f.els.filter(e => e.anim).length > 3 ? i : -1).filter(i => i >= 0);
    res.push({ ok:!vielAnim.length, t:'Ruhig: höchstens 3 Animationen pro Folie.', f:`Folie ${nrn(vielAnim)}: viele Animationen.` });
    const ueb = new Set(F.map(f => f.uebergang).filter(u => u && u !== 'ohne'));
    res.push({ ok:ueb.size <= 2, t:'Höchstens 2 verschiedene Übergänge.', f:`Du hast ${ueb.size} verschiedene Übergänge.` });
    return res;
  }
  function checkHTML(){
    const r = pruefungen();
    const ok = r.filter(x => x.ok).length;
    const tipp = P.TIPPS[ui.tippNr % P.TIPPS.length];
    return `<h3><small>Präsentations-Check</small>Ist deine Präsentation gut?</h3>
      <p class="anl-check-stand">${ok} von ${r.length} Punkten erfüllt</p>
      <ul class="anl-check">${r.map(x => `<li class="${x.ok ? 'ok' : 'nein'}"><span class="anl-mark">${x.ok ? ICON.haken : '!'}</span><div><b>${esc(x.t)}</b>${x.ok ? '' : `<p>${esc(x.f)}</p>`}</div></li>`).join('')}</ul>
      <p class="anl-tipp">💡 ${esc(tipp)} <button type="button" class="anl-link" data-anl="tipp">Nächster Tipp</button></p>
      <div class="anl-fuss"><button type="button" data-anl="etappe" data-nr="${P.ETAPPEN.length - 1}">‹ Zurück</button><span></span></div>`;
  }
  function nachschlagenHTML(){
    return `<h3><small>So geht es im echten PowerPoint</small>Nachschlagen</h3>` + P.NACHSCHLAGEN.map(g => `<details class="anl-ns"${ui.nsOffen === g.gruppe ? ' open' : ''} data-g="${esc(g.gruppe)}"><summary>${esc(g.gruppe)}</summary><ul>${g.eintraege.map(e => `<li><b>${esc(e.t)}</b><p>${esc(e.w)}</p>${e.wo ? `<button type="button" class="anl-link" data-anl="zeig" data-wo="${e.wo}">Zeig mir wo</button>` : ''}</li>`).join('')}</ul></details>`).join('');
  }
  function anleitungKlick(e){
    const b = e.target.closest('[data-anl]');
    if (!b) return;
    const w = b.dataset.anl;
    if (w === 'etappe'){ ui.etappe = +b.dataset.nr; ui.auftrag = null; ui.ansicht = 'auftraege'; renderAnleitung(); speichern(); }
    else if (w === 'auftrag'){ if (e.target.closest('button')) return; ui.auftrag = b.dataset.id; renderAnleitung(); }
    else if (w === 'zeig') zeigeWo(b.dataset.wo);
    else if (w === 'knopf'){
      const id = b.dataset.id;
      if (id === 'lesbar'){
        const r = pruefungen().find(x => /lesbar/.test(x.t));
        if (r && !r.ok){ hinweis(r.f + ' Ändere die Farbe oder wähle ein anderes Design.', 6000); return; }
        flags.lesbarGeprueft = true;
      }
      if (id === 'oeffnen') flags.geoeffnet = true;
      speichern(); pruefe();
    }
    else if (w === 'ansicht'){ ui.ansicht = b.dataset.w; renderAnleitung(); speichern(); }
    else if (w === 'zu'){ ui.anleitung = false; renderAnleitung(); masse(); renderBuehne(); renderListe(); speichern(); }
    else if (w === 'tipp'){ ui.tippNr++; renderAnleitung(); }
  }

  /* ---------- Statusleiste ---------- */
  function renderStatus(){
    $('#status-folie').textContent = `Folie ${ui.folie + 1} von ${pres.folien.length}`;
    $('#status-hilfe').textContent = ui.bearbeiten ? 'Fertig geschrieben? Tippe neben die Folie.' : '';
  }
  function statusGespeichert(ok){ const s = $('#status-gesp'); if (s){ s.textContent = ok ? 'Auf diesem Gerät gespeichert ✓' : 'Nicht gespeichert!'; s.classList.toggle('warn', !ok); } }

  function alles(){
    renderBand(); renderListe(); renderBuehne(); renderAnleitung(); renderStatus();
  }

  /* ---------- Befehle aus dem Menüband ---------- */
  function befehl(cmd, knopf){
    const el = aktEl();
    switch (cmd){
      case 'rueckgaengig': rueckgaengig(); break;
      case 'wiederholen': wiederholen(); break;
      case 'einfuegenAblage': einfuegenKnopf(); break;
      case 'ausschneiden': if (ui.bearbeiten){ document.execCommand('cut'); } else { kopierTreffer = false; try { document.execCommand('cut'); } catch (e) {} if (!kopierTreffer) kopiere(true); } break;
      case 'kopieren': if (ui.bearbeiten){ document.execCommand('copy'); hinweis('Kopiert.'); } else { kopierTreffer = false; try { document.execCommand('copy'); } catch (e) {} if (!kopierTreffer) kopiere(false); } break;
      case 'neueFolie': neueFolie(); break;
      case 'neueFolieMenu': layoutMenue(knopf.closest('.b-geteilt') || knopf, id => neueFolie(id), 'Neue Folie'); break;
      case 'layout': layoutMenue(knopf, id => layoutAendern(id), 'Layout'); break;
      case 'groesser': setzeText(e => { e.gr = naechsterGrad(e.gr, true); }); break;
      case 'kleiner': setzeText(e => { e.gr = naechsterGrad(e.gr, false); }); break;
      case 'fett': textBefehl('bold'); break;
      case 'kursiv': textBefehl('italic'); break;
      case 'unterstrichen': textBefehl('underline'); break;
      case 'schriftfarbe': textBefehl('foreColor', '#' + (ui.letzteFarbe || 'C00000')); break;
      case 'schriftfarbeMenu': farbMenue(knopf.closest('.b-farbe'), 'text', f => { if (f === 'auto') textBefehl('automatisch'); else { ui.letzteFarbe = f; textBefehl('foreColor', '#' + f); renderBand(); } }); break;
      case 'aufzaehlung': setzeText(e => { e.aufz = !e.aufz; }); break;
      case 'links': setzeText(e => { e.ausr = 'l'; }); break;
      case 'zentriert': setzeText(e => { e.ausr = 'c'; }); break;
      case 'rechts': setzeText(e => { e.ausr = 'r'; }); break;
      case 'fuelleffekt': fuelle(ui.letzteFuellung || design().akzente[0]); break;
      case 'fuelleffektMenu': farbMenue(knopf.closest('.b-farbe'), 'form', f => { ui.letzteFuellung = f; fuelle(f); renderBand(); }); break;
      case 'anordnen': oeffneMenue(knopf, `<button type="button" class="m-zeile" data-w="vorne">In den Vordergrund</button><button type="button" class="m-zeile" data-w="vor">Eine Ebene nach vorne</button><button type="button" class="m-zeile" data-w="zurueck">Eine Ebene nach hinten</button><button type="button" class="m-zeile" data-w="hinten">In den Hintergrund</button>`, w => ebene(w)); break;
      case 'bilder': oeffneMenue(knopf, `<p class="m-titel">Bild einfügen von</p><button type="button" class="m-zeile" data-w="geraet">${ICON.bilder}Dieses Gerät …</button><button type="button" class="m-zeile" data-w="stock">${ICON.piktogramme}Stockbilder …</button><button type="button" class="m-zeile" data-w="online">${ICON.bilder}Onlinebilder …</button>`, w => { if (w === 'geraet') fotoWaehlen(); else if (w === 'stock') piktoDialog(); else onlineBilderDialog(); }); break;
      case 'formen': oeffneMenue(knopf, `<p class="m-titel">Formen</p><div class="m-formen">${P.FORMEN.map(f => `<button type="button" data-w="${f.id}" title="${esc(f.name)}"><svg viewBox="-2 -2 36 32" overflow="visible"><path d="${formPfad(f.id, 32, f.id === 'sprechblase' ? 22 : 28)}" fill="#dfe6f3" stroke="#44546a" stroke-width="1.2"/></svg></button>`).join('')}</div>`, id => formEinfuegen(id)); break;
      case 'piktogramme': piktoDialog(); break;
      case 'textfeld': textfeld(); break;
      case 'design': {
        const id = knopf.dataset.wert;
        beendeBearbeiten();
        aendere(() => { pres.design = id; flags.designGewaehlt = true; flags.designs = [...new Set([...(flags.designs || []), id])]; });
        break;
      }
      case 'uebergang': {
        const id = knopf.dataset.wert;
        aendere(() => { folie().uebergang = id; }, { render:false });
        renderBand(); renderListe();
        if (id !== 'ohne') spieleUebergangVorschau();
        break;
      }
      case 'uebergangVorschau': flags.uebergangVorschau = true; spieleUebergangVorschau(); spaeterPruefen(); speichern(); break;
      case 'fuerAlle': {
        const u = folie().uebergang || 'ohne';
        if (u === 'ohne'){ hinweis('Diese Folie hat noch keinen Übergang. Wähle zuerst einen aus.'); break; }
        aendere(() => { pres.folien.forEach(f => { f.uebergang = u; }); flags.fuerAlle = pres.folien.length > 1; }, { render:false });
        renderListe(); hinweis(`Alle Folien haben jetzt den Übergang «${P.UEBERGAENGE.find(x => x.id === u).name}».`);
        break;
      }
      case 'animation': setzeAnimation(knopf.dataset.wert); break;
      case 'animVorschau': flags.animVorschau = true; spieleAnimationVorschau(); spaeterPruefen(); speichern(); break;
      case 'frueher': animReihenfolge('frueher'); break;
      case 'spaeter': animReihenfolge('spaeter'); break;
      case 'vonBeginn': starteShow(0); break;
      case 'abAktueller': starteShow(ui.folie); break;
      case 'anleitung': ui.anleitung = true; renderAnleitung(); masse(); renderBuehne(); renderListe(); speichern(); break;
    }
  }
  function fuelle(f){
    const el = aktEl();
    if (!el || el.typ !== 'form'){ hinweis('Tippe zuerst auf eine Form (Einfügen → Formen).'); return; }
    aendere(() => { el.fuell = f; if (f !== design().akzente[0]) flags.formGefaerbt = true; }, { render:false });
    aktualisiereEl(el); miniSpaeter();
  }

  /* ---------- Ziehen auf der Folie ---------- */
  let druck = null;
  function bühneDown(e){
    if (show.an || vorschauLaeuft) return;
    schliesseMenue();
    ui.fokus = 'folie';
    if (e.button === 2) return;
    const griff = e.target.closest('.pp-griff, .pp-kante');
    const el = aktEl();
    if (griff && el){
      e.preventDefault();
      druck = { art:griff.dataset.g === 'move' ? 'move' : 'gross', g:griff.dataset.g, x0:e.clientX, y0:e.clientY, start:{ x:el.x, y:el.y, w:el.w, h:el.h }, id:el.id, bewegt:false };
      $('#buehne').setPointerCapture(e.pointerId);
      return;
    }
    const icon = e.target.closest('[data-act]');
    if (icon){
      e.preventDefault();
      const id = e.target.closest('.pp-el').dataset.id;
      platzZiel = id;
      if (icon.dataset.act === 'platzBild') oeffneMenue(icon, `<p class="m-titel">Bild einfügen von</p><button type="button" class="m-zeile" data-w="geraet">${ICON.bilder}Dieses Gerät …</button><button type="button" class="m-zeile" data-w="stock">${ICON.piktogramme}Stockbilder …</button>`, w => { if (w === 'geraet') fotoWaehlen(); else piktoDialog(); });
      else piktoDialog();
      return;
    }
    const d = e.target.closest('#folie .pp-el');
    if (d){
      const id = d.dataset.id;
      if (ui.bearbeiten === id && e.target.closest('.tx')) return;      // Schreibmarke setzen, markieren
      e.preventDefault();
      const x = elVon(id);
      druck = { art:'move', id, x0:e.clientX, y0:e.clientY, start:{ x:x.x, y:x.y, w:x.w, h:x.h }, bewegt:false, pt:e.pointerType };
      $('#buehne').setPointerCapture(e.pointerId);
      return;
    }
    ui.fokus = 'folie';
    if (ui.bearbeiten) beendeBearbeiten();
    waehle(null);
  }
  function bühneMove(e){
    if (!druck) return;
    const dx = (e.clientX - druck.x0) / ui.s, dy = (e.clientY - druck.y0) / ui.s;
    if (!druck.bewegt){
      if (Math.hypot(e.clientX - druck.x0, e.clientY - druck.y0) < (druck.pt === 'touch' ? 9 : 4)) return;
      druck.bewegt = true;
      druck.vorher = schnappschuss();
      if (ui.bearbeiten && ui.bearbeiten !== druck.id) beendeBearbeiten();
      if (ui.auswahl !== druck.id) waehle(druck.id);
    }
    const el = elVon(druck.id); if (!el) return;
    const s = druck.start;
    let fuehrung = null;
    if (druck.art === 'move'){
      let nx = s.x + dx, ny = s.y + dy;
      const fang = 6 / ui.s * 0.6 + 3;
      fuehrung = {};
      if (Math.abs(nx + s.w / 2 - FW / 2) < fang){ nx = FW / 2 - s.w / 2; fuehrung.v = true; }
      if (Math.abs(ny + s.h / 2 - FH / 2) < fang){ ny = FH / 2 - s.h / 2; fuehrung.h = true; }
      el.x = runde(nx); el.y = runde(ny);
    } else {
      const g = druck.g, min = 16;
      let x = s.x, y = s.y, w = s.w, h = s.h;
      if (g.includes('e')) w = Math.max(min, s.w + dx);
      if (g.includes('s')) h = Math.max(min, s.h + dy);
      if (g.includes('w')){ w = Math.max(min, s.w - dx); x = s.x + s.w - w; }
      if (g.includes('n')){ h = Math.max(min, s.h - dy); y = s.y + s.h - h; }
      const ecke = g.length === 2;
      if (ecke && (el.typ === 'bild' || el.typ === 'picto' || e.shiftKey)){
        const v = Math.max(w / s.w, h / s.h);
        w = Math.max(min, s.w * v); h = Math.max(min, s.h * v);
        if (g.includes('w')) x = s.x + s.w - w;
        if (g.includes('n')) y = s.y + s.h - h;
      }
      Object.assign(el, { x:runde(x), y:runde(y), w:runde(w), h:runde(h) });
    }
    const dom = elDom(el.id);
    if (dom){
      dom.style.left = el.x + 'px'; dom.style.top = el.y + 'px'; dom.style.width = el.w + 'px'; dom.style.height = el.h + 'px';
      if (el.typ === 'form' && druck.art !== 'move'){ const svg = $('svg', dom); svg.setAttribute('viewBox', `0 0 ${el.w} ${el.h}`); $('path', svg).setAttribute('d', formPfad(el.form, el.w, el.h)); }
      if (el.typ === 'text' && !el.rolle && druck.art !== 'move' && ui.bearbeiten !== el.id){ const tx = $('.tx', dom); if (tx){ const hh = runde(tx.offsetHeight + 7.2); if (hh > el.h){ el.h = hh; dom.style.height = hh + 'px'; } } }
    }
    renderAuswahl(fuehrung);
  }
  function bühneUp(e){
    if (!druck) return;
    const d = druck; druck = null;
    const el = elVon(d.id);
    if (!d.bewegt){
      if (!el) return;
      if (d.art === 'move' && el.typ === 'text'){ waehle(el.id); starteBearbeiten(el.id, e.clientX, e.clientY); }
      else { if (ui.bearbeiten && ui.bearbeiten !== el.id) beendeBearbeiten(); waehle(el.id); }
      return;
    }
    merke(d.vorher);
    if (el && (el.typ === 'bild' || el.typ === 'picto')){
      if (d.art === 'move') flags.bildVerschoben = true; else if (Math.abs(el.w - d.start.w) > 2) flags.bildGroesse = true;
    }
    renderAuswahl(); miniSpaeter(); speichern(); spaeterPruefen();
    if (ui.bearbeiten === d.id){ const tx = $('.tx', elDom(d.id)); if (tx) tx.focus({ preventScroll:true }); }
  }

  /* ---------- Folienübersicht: antippen, ziehen, Kontextmenü ---------- */
  let listeDruck = null;
  function listeDown(e){
    const z = e.target.closest('.pp-mini-zeile');
    if (!z || e.button === 2) return;
    ui.fokus = 'liste';
    const L = $('#liste');
    listeDruck = { nr:+z.dataset.nr, y0:e.clientY, x0:e.clientX, bewegt:false, zeile:z, finger:e.pointerType === 'touch', scroll0:L.scrollTop, modus:'' };
    L.setPointerCapture(e.pointerId);
    /* Mit dem Finger: wischen = Liste scrollen; kurz festhalten, dann ziehen = Folie verschieben */
    if (listeDruck.finger){
      const d = listeDruck;
      d.uhr = setTimeout(() => { if (listeDruck === d && !d.modus){ d.modus = 'ziehen'; d.zeile.classList.add('zieht'); } }, 300);
    }
  }
  function listeMove(e){
    if (!listeDruck) return;
    const L = $('#liste');
    const d0 = listeDruck;
    if (d0.finger && d0.modus !== 'ziehen'){
      if (!d0.modus){
        if (Math.abs(e.clientY - d0.y0) < 8 && Math.abs(e.clientX - d0.x0) < 8) return;
        clearTimeout(d0.uhr); d0.modus = 'scrollen';
      }
      L.scrollTop = d0.scroll0 - (e.clientY - d0.y0);
      return;
    }
    if (!listeDruck.bewegt){
      if (Math.abs(e.clientY - listeDruck.y0) < 8) return;
      listeDruck.bewegt = true;
      listeDruck.zeile.classList.add('zieht');
    }
    const zeilen = $$('.pp-mini-zeile', L);
    let ziel = zeilen.length - 1;
    for (let i = 0; i < zeilen.length; i++){ const r = zeilen[i].getBoundingClientRect(); if (e.clientY < r.top + r.height / 2){ ziel = i; break; } }
    zeilen.forEach((z, i) => z.classList.toggle('ziel-vor', i === ziel && ziel !== listeDruck.nr && ziel !== listeDruck.nr + 1));
    const nachUnten = e.clientY > zeilen[zeilen.length - 1].getBoundingClientRect().bottom - 10 && ziel === zeilen.length - 1;
    $('#liste').classList.toggle('ziel-ende', nachUnten && listeDruck.nr !== zeilen.length - 1);
    listeDruck.ziel = nachUnten ? zeilen.length : ziel;
    const lr = L.getBoundingClientRect();
    if (e.clientY < lr.top + 30) L.scrollTop -= 8; else if (e.clientY > lr.bottom - 30) L.scrollTop += 8;
  }
  function listeUp(){
    if (!listeDruck) return;
    const d = listeDruck; listeDruck = null;
    clearTimeout(d.uhr);
    $('#liste').classList.remove('ziel-ende');
    d.zeile.classList.remove('zieht');
    if (d.modus === 'scrollen') return;
    if (!d.bewegt){
      /* Folie in der Übersicht angetippt: wie in PowerPoint gilt Strg+C, Entf usw. jetzt für die Folie */
      beendeBearbeiten(); ui.auswahl = null; ui.fokus = 'liste';
      if (d.nr !== ui.folie) zeigeFolie(d.nr); else { renderAuswahl(); renderBand(); }
      return;
    }
    let nach = d.ziel == null ? d.nr : d.ziel;
    if (nach > d.nr) nach--;
    beendeBearbeiten();
    if (nach !== d.nr) verschiebeFolie(d.nr, nach); else renderListe();
  }
  function kontextmenue(e){
    const z = e.target.closest('.pp-mini-zeile');
    const d = e.target.closest('#folie .pp-el');
    if (!z && !d) return;
    e.preventDefault();
    if (z && listeDruck && listeDruck.bewegt) return;   // Finger zieht gerade eine Folie
    if (listeDruck){ clearTimeout(listeDruck.uhr); listeDruck.zeile.classList.remove('zieht'); }
    listeDruck = null; druck = null;
    if (z){
      const nr = +z.dataset.nr;
      if (nr !== ui.folie) zeigeFolie(nr);
      oeffneMenue({ x:e.clientX, y:e.clientY }, `<button type="button" class="m-zeile" data-w="neu">${ICON.neueFolie}Neue Folie</button><button type="button" class="m-zeile" data-w="dup">${ICON.kopieren}Folie duplizieren</button><button type="button" class="m-zeile" data-w="weg">${ICON.zu}Folie löschen</button>`,
        w => { if (w === 'neu') neueFolie(); else if (w === 'dup') folieDuplizieren(nr); else folieLoeschen(nr); });
      return;
    }
    const id = d.dataset.id;
    if (ui.bearbeiten === id && e.target.closest('.tx')){ e.preventDefault(); }
    if (ui.bearbeiten && ui.bearbeiten !== id) beendeBearbeiten();
    waehle(id);
    oeffneMenue({ x:e.clientX, y:e.clientY }, `<button type="button" class="m-zeile" data-w="aus">${ICON.ausschneiden}Ausschneiden</button><button type="button" class="m-zeile" data-w="kop">${ICON.kopieren}Kopieren</button><button type="button" class="m-zeile" data-w="ein">${ICON.einfuegen}Einfügen</button><button type="button" class="m-zeile" data-w="weg">${ICON.zu}Löschen</button><hr><button type="button" class="m-zeile" data-w="vorne">In den Vordergrund</button><button type="button" class="m-zeile" data-w="hinten">In den Hintergrund</button>`,
      w => { if (w === 'aus') kopiere(true); else if (w === 'kop') kopiere(false); else if (w === 'ein') fuegeAblageEin(); else if (w === 'weg'){ beendeBearbeiten(); ui.auswahl = id; loescheEl(); } else ebene(w); });
  }

  /* ---------- Tastatur ---------- */
  /* Tastenkürzel wie im echten PowerPoint (deutsch): F/K/U auch mit Umschalt, Ausrichten, Schrift grösser/kleiner */
  function textKuerzel(e){
    const kl = (e.key || '').toLowerCase(), sh = e.shiftKey;
    if (e.altKey) return null;
    if ((!sh && kl === 'b') || (sh && kl === 'f')) return 'fett';
    if ((!sh && kl === 'i') || (sh && kl === 'k')) return 'kursiv';
    if (kl === 'u') return 'unterstrichen';
    if (!sh && kl === 'e') return 'zentriert';
    if (!sh && kl === 'l') return 'links';
    if (!sh && kl === 'r') return 'rechts';
    if (e.key === '>' || e.key === ']') return 'groesser';
    if (e.key === '<' || e.key === '[') return 'kleiner';
    return null;
  }
  function naechstesEl(r){
    const L = folie().els; if (!L.length) return;
    const i = L.findIndex(x => x.id === ui.auswahl);
    const j = i < 0 ? (r > 0 ? 0 : L.length - 1) : (i + r + L.length) % L.length;
    ui.fokus = 'folie'; waehle(L[j].id);
  }
  function taste(e){
    if (show.an){
      const k = e.key;
      if (['ArrowRight', 'ArrowDown', ' ', 'Enter', 'PageDown', 'n', 'N'].includes(k)){ e.preventDefault(); showWeiter(); }
      else if (['ArrowLeft', 'ArrowUp', 'Backspace', 'PageUp', 'p', 'P'].includes(k)){ e.preventDefault(); showZurueck(); }
      else if (k === 'Escape'){ e.preventDefault(); beendeShow(); }
      return;
    }
    const strg = e.ctrlKey || e.metaKey;
    const k = e.key || '', kl = k.toLowerCase();
    const feld = e.target.closest && e.target.closest('select, input, textarea');
    if (feld && !strg) return;                        // Auswahlliste bedienen (Pfeile, Buchstaben)
    if (feld && feld.tagName === 'SELECT') feld.blur();
    if (k === 'F5'){ e.preventDefault(); starteShow(e.shiftKey ? ui.folie : 0); return; }
    if ($('.pp-dialog-hg')){ if (k === 'Escape') schliesseDialog(); return; }
    /* Browser-Kürzel, die hier sonst etwas Fremdes täten */
    if (strg && !e.altKey && kl === 's'){ e.preventDefault(); hinweis('Der Übungsraum speichert von selbst. Für das echte PowerPoint: Datei → Herunterladen.', 5000); return; }
    if (strg && !e.altKey && kl === 'p'){ e.preventDefault(); hinweis('Drucken geht im Übungsraum nicht.'); return; }
    if (strg && !e.altKey && kl === 'o'){ e.preventDefault(); hinweis('Öffnen geht im Übungsraum nicht – deine Folien sind schon da.'); return; }
    if (k === 'Escape'){
      schliesseMenue();
      if ($('.pp-datei')){ $('.pp-datei').remove(); if (ui.reiter === 'datei') ui.reiter = 'start'; renderBand(); return; }
      if (ui.bearbeiten){ const id = ui.bearbeiten; beendeBearbeiten(); if (elVon(id)) waehle(id); } else waehle(null);
      return;
    }
    if (strg && kl === 'm'){ e.preventDefault(); neueFolie(); return; }
    const el = aktEl();
    /* Text gestalten: beim Schreiben für die Markierung, sonst für das ganze Textfeld */
    if (strg && (ui.bearbeiten || (el && el.typ === 'text'))){
      const cmd = textKuerzel(e);
      if (cmd){
        if (ui.bearbeiten && !e.shiftKey && ['fett', 'kursiv', 'unterstrichen'].includes(cmd)) return;   // macht der Browser selbst (wie PowerPoint: nur die Markierung)
        e.preventDefault();
        if (ui.bearbeiten && ['fett', 'kursiv', 'unterstrichen'].includes(cmd)) document.execCommand({ fett:'bold', kursiv:'italic', unterstrichen:'underline' }[cmd]);
        else befehl(cmd);
        return;
      }
    }
    if (ui.bearbeiten){
      if (k === 'Tab') e.preventDefault();             // Fokus bleibt im Text (Einzüge gibt es im Übungsraum nicht)
      return;                                          // sonst macht der Browser den Rest (auch Strg+Z im Text)
    }
    if (e.target.closest && e.target.closest('button') && (k === 'Enter' || k === ' ')) return;
    if (strg && kl === 'z'){ e.preventDefault(); if (e.shiftKey) wiederholen(); else rueckgaengig(); return; }
    if (strg && kl === 'y'){ e.preventDefault(); wiederholen(); return; }
    if (strg && kl === 'a'){ e.preventDefault(); return; }                 // nicht die ganze Seite markieren
    if (strg && kl === 'd'){ e.preventDefault(); if (el) dupliziereEl(); else if (ui.fokus === 'liste') folieDuplizieren(ui.folie); return; }
    if (el && el.typ === 'text' && (k === 'Enter' || k === 'F2')){ e.preventDefault(); starteBearbeiten(el.id); return; }
    if (k === 'Tab' && !strg){ e.preventDefault(); naechstesEl(e.shiftKey ? -1 : 1); return; }
    if ((k === 'Delete' || k === 'Backspace')){
      if (el){ e.preventDefault(); loescheEl(); }
      else if (ui.fokus === 'liste'){ e.preventDefault(); folieLoeschen(ui.folie); }
      return;
    }
    if (el && k.startsWith('Arrow')){
      e.preventDefault();
      const s = e.shiftKey ? 10 : strg ? 0.5 : 2;
      aendere(() => { if (k === 'ArrowLeft') el.x -= s; if (k === 'ArrowRight') el.x += s; if (k === 'ArrowUp') el.y -= s; if (k === 'ArrowDown') el.y += s; }, { render:false });
      aktualisiereEl(el); renderAuswahl();
      return;
    }
    if (!el && ['PageDown', 'ArrowDown', 'ArrowRight'].includes(k) && ui.folie < pres.folien.length - 1){ e.preventDefault(); zeigeFolie(ui.folie + 1); }
    if (!el && ['PageUp', 'ArrowUp', 'ArrowLeft'].includes(k) && ui.folie > 0){ e.preventDefault(); zeigeFolie(ui.folie - 1); }
    if (!el && k === 'Home' && ui.folie > 0){ e.preventDefault(); zeigeFolie(0); }
    if (!el && k === 'End' && ui.folie < pres.folien.length - 1){ e.preventDefault(); zeigeFolie(pres.folien.length - 1); }
  }

  /* ---------- Willkommen ---------- */
  function willkommen(){
    const h = dialog('Willkommen im PowerPoint-Übungsraum!', `<div class="d-willk">
      <p>Hier sieht fast alles aus wie im <b>echten PowerPoint</b>: oben das Menüband, links deine Folien, in der Mitte die Folie.</p>
      <p><b>Rechts in der Anleitung</b> steht, was du tun sollst. Erledigte Aufträge haken sich von selbst ab. ⭐ Profi-Aufträge sind für alle, die schon mehr können.</p>
      <p>Überlege dir ein <b>Thema</b> für deine Präsentation – zum Beispiel ein Tier, ein Land, ein Hobby oder eine Erfindung.</p>
      <p>Am Schluss speicherst du deine Folien als PowerPoint-Datei und machst im echten PowerPoint weiter.</p></div>
      <div class="d-fuss"><span class="d-leise">Deine Folien bleiben nur auf diesem Gerät.</span><button type="button" class="d-knopf haupt" data-d="los">Los geht's</button></div>`, 'willk');
    $('[data-d="los"]', h).onclick = () => { ui.willkommen = false; speichern(); schliesseDialog(); setTimeout(() => zeigeWo('platz:titel'), 300); };
    $('[data-d="zu"]', h).onclick = () => { ui.willkommen = false; speichern(); schliesseDialog(); };
  }

  /* ---------- Start ---------- */
  function aufbau(){
    const pp = $('#pp');
    pp.innerHTML = `
      <div class="pp-reiterzeile" role="tablist">
        <div class="pp-schnell"><button type="button" data-cmd="rueckgaengig" title="Rückgängig (Strg + Z)">${ICON.rueck}</button><button type="button" data-cmd="wiederholen" title="Wiederholen (Strg + Y)">${ICON.vor}</button></div>
        ${REITER.map(([id, n]) => `<button type="button" class="pp-reiter${id === 'datei' ? ' datei' : ''}" role="tab" data-reiter="${id}">${n}</button>`).join('')}
        <span class="pp-flex"></span>
        <button type="button" class="pp-anl-auf" data-cmd="anleitung">${ICON.zeig}<span>Anleitung</span></button>
      </div>
      <div class="pp-band" id="band"></div>
      <div class="pp-arbeit">
        <div class="pp-liste" id="liste" aria-label="Folienübersicht"></div>
        <div class="pp-buehne" id="buehne"><div class="pp-rahmen" id="rahmen"></div><div class="pp-auswahl" id="auswahl"></div><div class="pp-hinweis" id="hinweis" role="status"></div></div>
        <aside class="pp-anleitung" id="anleitung" aria-label="Anleitung"></aside>
      </div>
      <div class="pp-status"><span id="status-folie"></span><span class="pp-status-sprache">Deutsch (Schweiz)</span><span id="status-hilfe" class="pp-status-hilfe"></span><span class="pp-flex"></span><span id="status-gesp">Auf diesem Gerät gespeichert ✓</span></div>
      <input type="file" id="datei-bild" accept="image/*" hidden>`;

    /* Menüband: Knöpfe nehmen dem Text den Fokus nicht weg (sonst ginge die Markierung verloren) */
    pp.addEventListener('pointerdown', e => {
      const b = e.target.closest('.pp-reiterzeile button, .pp-band button, .pp-menue button');
      if (b) e.preventDefault();
      if (!e.target.closest('.pp-menue') && !e.target.closest('[data-cmd$="Menu"], [data-cmd="layout"], [data-cmd="bilder"], [data-cmd="formen"], [data-cmd="anordnen"]')) schliesseMenue();
    }, true);
    $('.pp-reiterzeile', pp).addEventListener('click', e => {
      const r = e.target.closest('[data-reiter]');
      if (r){
        if (r.dataset.reiter === 'datei'){ dateiAnsicht(); return; }
        ui.reiter = r.dataset.reiter; renderBand(); renderAuswahl(); speichern(); return;
      }
      const c = e.target.closest('[data-cmd]'); if (c) befehl(c.dataset.cmd, c);
    });
    $('#band').addEventListener('click', e => { const c = e.target.closest('button[data-cmd]'); if (c && !c.disabled) befehl(c.dataset.cmd, c); });
    $('#band').addEventListener('change', e => {
      const s = e.target.closest('select[data-cmd]'); if (!s) return;
      const v = s.value;
      if (s.dataset.cmd === 'schriftart' && v) setzeText(el => { el.schrift = v; });
      if (s.dataset.cmd === 'schriftgrad' && v) setzeText(el => { el.gr = +v; });
      if (!ui.bearbeiten) s.blur();
      if (s.dataset.cmd === 'animStart'){ const el = aktEl(); if (el && el.anim){ aendere(() => { el.anim.start = v; }, { render:false }); renderAuswahl(); } }
    });
    const b = $('#buehne');
    b.addEventListener('pointerdown', bühneDown);
    let radSumme = 0, radZeit = 0;
    b.addEventListener('wheel', e => {
      if (e.ctrlKey || ui.bearbeiten || show.an || vorschauLaeuft) return;
      e.preventDefault();
      const jetzt = Date.now();
      if (jetzt - radZeit < 300){ radSumme = 0; return; }
      radSumme += e.deltaY;
      if (Math.abs(radSumme) < 50) return;
      const n = ui.folie + (radSumme > 0 ? 1 : -1);
      radSumme = 0; radZeit = jetzt;
      if (n >= 0 && n < pres.folien.length) zeigeFolie(n);
    }, { passive:false });
    b.addEventListener('pointermove', bühneMove);
    b.addEventListener('pointerup', bühneUp);
    b.addEventListener('pointercancel', () => { druck = null; });
    b.addEventListener('dblclick', e => { const d = e.target.closest('#folie .pp-el'); if (d && elVon(d.dataset.id) && elVon(d.dataset.id).typ === 'text' && ui.bearbeiten !== d.dataset.id) starteBearbeiten(d.dataset.id, e.clientX, e.clientY); });
    b.addEventListener('input', e => {
      const tx = e.target.closest('.tx'); if (!tx || !ui.bearbeiten) return;
      const el = elVon(ui.bearbeiten); if (!el) return;
      el.html = tx.innerHTML;
      passeHoeheAn(el); miniSpaeter(); speichern(); spaeterPruefen();
    });
    document.addEventListener('copy', e => kopierEreignis(e, false));
    document.addEventListener('cut', e => kopierEreignis(e, true));
    document.addEventListener('paste', e => {
      if (show.an || $('.pp-dialog-hg') || !e.clipboardData) return;
      if (e.target && e.target.closest && e.target.closest('input, select, textarea')) return;
      e.preventDefault();
      if (!einfuegenAus(ausZwischenablage(e.clipboardData))) hinweis('In der Zwischenablage ist nichts zum Einfügen.');
    });
    /* Bild hineinziehen (aus dem Explorer oder einem anderen Fenster) – sonst würde der Browser das Bild öffnen und den Übungsraum verlassen */
    document.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; });
    document.addEventListener('drop', e => {
      e.preventDefault();
      if (show.an || $('.pp-dialog-hg') || !e.dataTransfer) return;
      const z = ausZwischenablage(e.dataTransfer);
      if (z.bild || /<img/i.test(z.html || '') || z.url) einfuegenAus(Object.assign(z, { text:'' }));
    });
    const L = $('#liste');
    L.addEventListener('pointerdown', listeDown);
    L.addEventListener('pointermove', listeMove);
    L.addEventListener('pointerup', listeUp);
    L.addEventListener('pointercancel', () => { listeDruck = null; renderListe(); });
    pp.addEventListener('contextmenu', kontextmenue);
    $('#anleitung').addEventListener('click', anleitungKlick);
    $('#anleitung').addEventListener('toggle', e => { const d = e.target.closest && e.target.closest('details'); if (d && d.open) ui.nsOffen = d.dataset.g; }, true);
    document.addEventListener('keydown', taste);
    document.addEventListener('selectionchange', () => { if (ui.bearbeiten){ sichereAuswahl(); zustandFormat(); } });
    new ResizeObserver(() => { masse(); renderAuswahl(); }).observe(b);
    let breite = 0;
    new ResizeObserver(() => { const w = L.clientWidth; if (Math.abs(w - breite) > 2){ breite = w; renderListe(); } }).observe(L);
    addEventListener('resize', showMasse);
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && show.an) setTimeout(showMasse, 50); });
  }

  const START_MARKE = SPEICHER + '.start';
  function rettung(text, erklaerung){
    const pp = $('#pp');
    pp.innerHTML = `<div class="pp-rettung"><h2>${esc(text)}</h2>
      <p>${esc(erklaerung || 'Versuche es nochmals. Wenn es nicht klappt, fängst du neu an – deine alten Folien sind dann weg.')}</p>
      <div><button type="button" data-r="normal" class="haupt">Nochmals öffnen</button><button type="button" data-r="neu">Neu anfangen</button></div></div>`;
    pp.onclick = e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      try {
        localStorage.removeItem(START_MARKE);
        if (b.dataset.r === 'neu') localStorage.removeItem(SPEICHER);
      } catch (x) {}
      location.replace(location.pathname);
    };
  }
  let startHing = false;
  try { startHing = !!localStorage.getItem(START_MARKE); localStorage.setItem(START_MARKE, String(Date.now())); } catch (e) {}
  if (/[?&]neu\b/.test(location.search)) rettung('Möchtest du im Übungsraum neu anfangen?', 'Mit «Neu anfangen» werden deine jetzigen Folien gelöscht.');
  else if (startHing) rettung('Der Übungsraum ist beim letzten Öffnen hängen geblieben.');
  else {
    try {
      laden();
      aufbau();
      alles();
      if (ui.willkommen) willkommen();
      pruefe();
    } catch (e) {
      console.error(e);
      rettung('Der Übungsraum konnte deine Folien nicht öffnen.');
    }
  }
  /* Ging der Start gut, Marke wieder weg (bleibt sie stehen, hat der Start gehangen) */
  setTimeout(() => { try { localStorage.removeItem(START_MARKE); } catch (e) {} }, 400);

  /* Für Tests (z. B. automatisches Prüfen der Seite) */
  window.__pp = { get pres(){ return pres; }, set pres(p){ pres = p; ui.folie = 0; ui.auswahl = null; alles(); }, ui, flags:() => flags, erledigt:() => [...erledigt], befehl, alles, waehle, starteBearbeiten, beendeBearbeiten, zeigeFolie, herunterladen, pruefungen, exportiere:() => P.exportiere(pres), starteShow, showWeiter, beendeShow, layoutAendern, neueFolie };
})();
