/* =====================================================================
   Excel-Übungsraum (Lernportal › Medien und Informatik) – 29.12.2026

   Aufbau wie der PowerPoint- und der Word-Übungsraum: oben das Menüband wie im echten Excel, darunter Namenfeld und
   Bearbeitungsleiste, in der Mitte die Tabelle, rechts die Anleitung (uebungsraum.js).
   Die Etappen und jedes Projekt haben eine eigene Tabelle. Am Schluss laden die Kinder sie als echte Excel-Datei herunter.

   Datenschutz: Es wird nichts verschickt. Alles bleibt nur auf dem Gerät (localStorage «lp.excel.v1…»), keine Glückszahl, kein Name.
   Inhalte (Aufträge, Texte): excel-daten.js · Formeln: excel-formeln.js · Diagramme: excel-diagramm.js · Datei: excel-export.js

   Eine Zelle: { n:Zahl | x:'Text' | f:'=Formel', st:{ b,i,u, gr, art, fa, fu, h, v, um, zf, rl } }
   Masse in Excel-Bildpunkten (Spalte 80, Zeile 20), auf dem Bildschirm mal ui.s.
   ===================================================================== */
(function(){
  'use strict';
  const U = window.UR, XF = window.XF, XD = window.XD, E = window.EXCEL, { $, $$, esc, klon, neueId, ICON, sv, gross, klein, gruppe, farbknopf, zeile, hinweis, oeffneMenue, schliesseMenue, farbMenue, dialog, schliesseDialog, frage } = U;
  const SPEICHER = 'lp.excel.v1', SPEICHER_MAX = 400000, NZ = XF.ZEILEN, NS = XF.SPALTEN, BR = 80, HO = 20, KB = 34, KH = 22;
  const nam = XF.name, bn = XF.bereichName, ort = XF.ort, ber = XF.bereich;

  /* ---------- Zustand ---------- */
  let D = null;                              // die offene Tabelle: { z:{B4:Zelle}, sb:{Spalte:Breite}, zh:{Zeile:Höhe}, mg:['A1:D1'], dia:[…], bed:[…], quer, linien, flags }
  let erledigt = new Set();
  const ui = { dok:'kurs', reiter:'start', ansicht:'auftraege', etappe:0, projekt:null, auftrag:null, anleitung:true, willkommen:true, tippNr:0, zoom:1.15, s:1.15,
               a:{ z:0, s:0 }, b:{ z0:0, z1:0, s0:0, s1:0 }, mehr:[], anker:{ z:0, s:0 }, dia:null, farbe:'FF0000', fuell:'FFFF00', rahmen:'alle', tab:null, clip:null, formelnZeigen:false };
  let verlauf = { zurueck:[], vor:[] }, anl = null, B = null;      // B: gerade offene Eingabe
  let XS = [0], YS = [0], W = new Map(), MG = [], RECHNET = new Set(), kreis = false;

  const leer = () => ({ v:1, z:{}, sb:{}, zh:{}, mg:[], dia:[], bed:[], quer:false, linien:true, flags:{} });
  function neuesDok(id){
    const p = E.PROJEKTE.find(x => x.id === id), d = leer(), st = p && p.start;
    if (st){ Object.assign(d, klon(st), { z:{} }); d.flags = {}; Object.keys(st.z || {}).forEach(k => { const w = st.z[k], c = {}; if (Array.isArray(w)){ Object.assign(c, deute(w[0])); c.st = Object.assign({}, c.st, w[1]); } else Object.assign(c, deute(w)); d.z[k] = c; }); }
    return d;
  }

  /* ---------- Speichern auf dem Gerät ---------- */
  const lies = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  function laden(){
    const z = lies(SPEICHER) || {}, u = z.ui || {};
    erledigt = new Set(Array.isArray(z.erledigt) ? z.erledigt : []);
    if (Number.isFinite(u.etappe)) ui.etappe = Math.max(0, Math.min(u.etappe, E.ETAPPEN.length));
    ['anleitung', 'willkommen'].forEach(k => { if (typeof u[k] === 'boolean') ui[k] = u[k]; });
    if (['auftraege', 'projekte', 'nachschlagen'].includes(u.ansicht)) ui.ansicht = u.ansicht;
    if (Number.isFinite(u.zoom)) ui.zoom = Math.max(.7, Math.min(2, u.zoom));
    if (E.PROJEKTE.some(p => p.id === u.projekt)) ui.projekt = u.projekt;
    ui.dok = E.PROJEKTE.some(p => p.id === u.dok) ? u.dok : 'kurs';
    if (ui.ansicht === 'auftraege') ui.dok = 'kurs'; else if (ui.ansicht === 'projekte' && ui.projekt) ui.dok = ui.projekt;
    D = dokLaden(ui.dok);
  }
  const FARBE = /^[0-9A-F]{6}$/;
  function sauberStil(s){
    const n = {}; if (!s || typeof s !== 'object') return undefined;
    ['b', 'i', 'u', 'um'].forEach(k => { if (s[k]) n[k] = 1; });
    if (s.gr >= 6 && s.gr <= 96) n.gr = +s.gr; if (E.SCHRIFTEN[s.art]) n.art = s.art;
    ['fa', 'fu'].forEach(k => { if (FARBE.test(s[k] || '')) n[k] = s[k]; });
    if (['l', 'c', 'r'].includes(s.h)) n.h = s.h; if (['o', 'm', 'u'].includes(s.v)) n.v = s.v;
    if (s.zf && 'zwpdut'.includes(s.zf.t)) n.zf = { t:s.zf.t }; if (n.zf){ if (Number.isFinite(s.zf.n)) n.zf.n = Math.max(0, Math.min(8, s.zf.n)); if (s.zf.k) n.zf.k = 1; if (s.zf.a) n.zf.a = 1; }
    if (s.rl && typeof s.rl === 'object'){ const r = {}; 'lrou'.split('').forEach(k => { if (s.rl[k] === 1 || s.rl[k] === 2) r[k] = s.rl[k]; }); if (Object.keys(r).length) n.rl = r; }
    return Object.keys(n).length ? n : undefined;
  }
  function dokLaden(id){
    const d = lies(SPEICHER + '.d.' + id), n = neuesDok(id);
    if (!d || !d.z || typeof d.z !== 'object') return n;
    n.z = {}; n.mg = []; n.dia = []; n.bed = []; n.sb = {}; n.zh = {};
    Object.keys(d.z).forEach(k => { const o = ort(k), c = d.z[k]; if (!o || o.z >= NZ || o.s >= NS || !c) return; const e = {}; if (typeof c.f === 'string') e.f = c.f.slice(0, 500); else if (Number.isFinite(c.n)) e.n = c.n; else if (typeof c.x === 'string') e.x = c.x.slice(0, 2000); const st = sauberStil(c.st); if (st) e.st = st; if (Object.keys(e).length) n.z[nam(o.z, o.s)] = e; });
    const masse = (q, z, max) => Object.keys(q || {}).forEach(k => { if (+k >= 0 && +q[k] >= 4) z[+k] = Math.min(max, +q[k]); }); masse(d.sb, n.sb, 700); masse(d.zh, n.zh, 400);
    (Array.isArray(d.mg) ? d.mg : []).forEach(m => { if (ber(m)) n.mg.push(m); });
    (Array.isArray(d.dia) ? d.dia : []).slice(0, 8).forEach(x => { if (XD.TYPEN[x.typ] && Array.isArray(x.b) && x.b.length && x.b.every(ber)) n.dia.push({ id:neueId(), typ:x.typ, b:x.b, titel:x.titel === null ? null : typeof x.titel === 'string' ? x.titel.slice(0, 120) : undefined, werte:!!x.werte, leg:x.leg == null ? null : !!x.leg, farben:XD.FARBEN[x.farben] ? x.farben : 0, x:+x.x || 0, y:+x.y || 0, w:Math.max(120, +x.w || 380), h:Math.max(90, +x.h || 230) }); });
    (Array.isArray(d.bed) ? d.bed : []).slice(0, 20).forEach(x => { if (ber(x.b) && ['gt', 'lt', 'eq', 'balken'].includes(x.art)) n.bed.push({ b:x.b, art:x.art, w:x.w, stil:+x.stil || 0 }); });
    n.quer = !!d.quer; n.linien = d.linien !== false; n.flags = d.flags && typeof d.flags === 'object' ? d.flags : {};
    return n;
  }
  let speicherUhr = null;
  function speichern(){ clearTimeout(speicherUhr); speicherUhr = setTimeout(schreiben, 400); }
  function schreiben(){
    clearTimeout(speicherUhr);
    try {
      let andere = 0; for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (k.startsWith(SPEICHER + '.d.') && k !== SPEICHER + '.d.' + ui.dok) andere += (localStorage.getItem(k) || '').length; }
      const text = JSON.stringify(D); if (text.length + andere > SPEICHER_MAX) throw new Error('zu gross');
      localStorage.setItem(SPEICHER + '.d.' + ui.dok, text);
      localStorage.setItem(SPEICHER, JSON.stringify({ erledigt:[...erledigt], ui:{ dok:ui.dok, etappe:ui.etappe, projekt:ui.projekt, ansicht:ui.ansicht, anleitung:ui.anleitung, willkommen:ui.willkommen, zoom:ui.zoom } }));
      status(true);
    } catch (e) { status(false); hinweis('Der Speicher auf diesem Gerät ist voll. Lade deine Tabelle herunter: Datei → Herunterladen.', 6000); }
  }
  function status(ok){ const s = $('#status-gesp'); if (s){ s.textContent = ok ? 'Auf diesem Gerät gespeichert ✓' : 'Nicht gespeichert!'; s.classList.toggle('warn', !ok); } }
  function frisch(){ verlauf = { zurueck:[], vor:[] }; B = null; ui.a = { z:0, s:0 }; ui.anker = { z:0, s:0 }; ui.b = { z0:0, z1:0, s0:0, s1:0 }; ui.mehr = []; ui.dia = null; ui.clip = null; ui.tab = null; ui.formelnZeigen = false; }
  function dokument(id){ if (B) uebernimm(0, 0, true); schreiben(); ui.dok = id; D = dokLaden(id); frisch(); zeigeDok(); speichern(); anl.spaeterPruefen(); }
  function neuBeginnen(id){ const v = schnappschuss(); D = neuesDok(id); frisch(); verlauf.zurueck.push(v); zeigeDok(); speichern(); }

  /* ---------- Rückgängig ---------- */
  const schnappschuss = () => JSON.stringify({ D:Object.assign({}, D, { flags:undefined }), a:ui.a, b:ui.b });
  function merke(){ verlauf.zurueck.push(schnappschuss()); if (verlauf.zurueck.length > 80) verlauf.zurueck.shift(); verlauf.vor = []; }
  function schritt(von, nach, leerText){
    if (B){ abbrechen(); return; }
    if (!von.length){ hinweis(leerText); return; }
    nach.push(schnappschuss()); const s = JSON.parse(von.pop()), fl = D.flags; D = s.D; D.flags = fl; fl.zurueck = true; ui.a = s.a; ui.b = s.b; ui.anker = s.a; ui.mehr = []; ui.dia = null; ui.clip = null; nach_();
  }
  function aendere(fn){ if (B && !uebernimm(0, 0)) return false; merke(); fn(); nach_(); return true; }
  function nach_(){ neuRechnen(); zeichne(); zustand(); speichern(); if (anl) anl.spaeterPruefen(); }

  /* ---------- Zellen ---------- */
  const zelle = (z, s) => D.z[nam(z, s)];
  const mach = (z, s) => D.z[nam(z, s)] || (D.z[nam(z, s)] = {});
  const hatInhalt = c => !!c && (c.f !== undefined || c.n !== undefined || (c.x !== undefined && c.x !== ''));
  const voll = (z, s) => hatInhalt(zelle(z, s));
  const stil = (z, s) => (zelle(z, s) || {}).st || {};
  function putze(k){ const c = D.z[k]; if (c && c.st && !Object.keys(c.st).length) delete c.st; if (c && !hatInhalt(c)){ delete c.x; if (!c.st) delete D.z[k]; } }
  const jede = (b, fn) => { for (let z = b.z0; z <= b.z1; z++) for (let s = b.s0; s <= b.s1; s++) fn(z, s); };
  const bereiche = () => [ui.b].concat(ui.mehr);
  const jedeGewaehlte = fn => bereiche().forEach(b => jede(b, (z, s) => { const m = verbund(z, s); if (m && (m.z0 !== z || m.s0 !== s)) return; fn(z, s); }));
  const verbund = (z, s) => MG.find(m => z >= m.z0 && z <= m.z1 && s >= m.s0 && s <= m.s1) || null;
  const einzeln = b => b.z0 === b.z1 && b.s0 === b.s1 || (m => !!m && m.z0 === b.z0 && m.z1 === b.z1 && m.s0 === b.s0 && m.s1 === b.s1)(verbund(b.z0, b.s0));

  function wert(z, s){
    if (z < 0 || s < 0 || z >= NZ || s >= NS) return null; const k = nam(z, s); if (W.has(k)) return W.get(k); const c = D.z[k]; let v = null;
    if (c){
      if (c.f !== undefined){
        if (RECHNET.has(k)){ kreis = true; return 0; }
        RECHNET.add(k); try { v = XF.rechne(XF.lies(c.f), wert); if (v == null) v = 0; } catch (e) { v = { fehler:'#NAME?' }; } RECHNET.delete(k);
      } else if (c.n !== undefined) v = c.n; else if (c.x !== undefined && c.x !== '') v = c.x[0] === "'" ? c.x.slice(1) : c.x;
    }
    W.set(k, v); return v;
  }
  function neuRechnen(){ W = new Map(); kreis = false; MG = D.mg.map(ber); }

  /* ---------- Eingaben deuten: Zahl, Prozent, Franken, Datum, Uhrzeit, Formel oder Text ---------- */
  const zwei = n => String(n).padStart(2, '0');
  function deute(t){
    t = String(t); const s = t.trim(); let m;
    if (s === '') return {};
    if (/^=./.test(s)) return { f:s };
    if ((m = /^([+-]?)(\d{1,3}(?:['’]\d{3})+|\d+|(?=\.\d))(\.\d*)?$/.exec(s))){ const n = parseFloat(m[1] + (m[2] || '0').replace(/['’]/g, '') + (m[3] || '')); return /['’]/.test(s) ? { n, st:{ zf:{ t:'z', k:1, n:(m[3] || '.').length - 1 } } } : { n }; }
    if ((m = /^([+-]?\d+(\.\d+)?)\s?%$/.exec(s))) return { n:XF.rund(parseFloat(m[1]) / 100), st:{ zf:{ t:'p', n:m[2] ? m[2].length - 1 : 0 } } };
    if ((m = /^(?:CHF\s?(-?[\d'’]+(?:\.\d+)?)|(-?[\d'’]+(?:\.\d+)?)\s?CHF)$/i.exec(s))) return { n:parseFloat((m[1] || m[2]).replace(/['’]/g, '')), st:{ zf:{ t:'w', n:2 } } };
    if ((m = /^(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4}|\d{2})?$/.exec(s))){ const j = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : new Date().getFullYear(), d = new Date(Date.UTC(j, +m[2] - 1, +m[1])); if (d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1) return { n:XF.datumZahl(j, +m[2], +m[1]), st:{ zf:{ t:'d' } } }; }
    if ((m = /^(\d{1,2}):(\d{2})$/.exec(s)) && +m[1] < 24 && +m[2] < 60) return { n:(+m[1] * 60 + +m[2]) / 1440, st:{ zf:{ t:'u' } } };
    return { x:t };
  }
  /* So steht es in der Bearbeitungsleiste */
  function roh(z, s){
    const c = zelle(z, s); if (!c) return ''; if (c.f !== undefined) return c.f; if (c.n === undefined) return c.x || '';
    const f = (c.st || {}).zf || {}; if (f.t === 'p') return XF.rund(c.n * 100) + '%'; if (f.t === 'd') return datum(c.n); if (f.t === 'u') return uhr(c.n); return String(c.n);
  }
  const datum = n => { const d = XF.zahlDatum(n); return `${zwei(d.getUTCDate())}.${zwei(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`; };
  const uhr = n => { const m = Math.round((n - Math.floor(n)) * 1440) % 1440; return `${zwei(Math.floor(m / 60))}:${zwei(m % 60)}`; };
  const tausend = t => t.replace(/^(-?)(\d+)/, (m, v, g) => v + g.replace(/\B(?=(\d{3})+$)/g, '’'));
  const stellen = (v, n) => { const f = Math.pow(10, n), r = Math.sign(v) * Math.round(XF.rund(Math.abs(v) * f)) / f; return (Object.is(r, -0) ? 0 : r).toFixed(n); };
  function standardZahl(v, max){
    let t = String(XF.rund(v)); if (t.replace(/[-.]/g, '').length > 11) t = String(parseFloat(v.toPrecision(10))); if (max == null) return t;
    if (t.length > max && t.includes('.')){ const g = t.split('.')[0].length; t = String(parseFloat(v.toFixed(Math.max(0, max - g - 1)))); } return t;
  }
  /* Zellwert als Text, wie er in der Tabelle steht */
  function zeigt(z, s, max){
    const v = wert(z, s); if (v == null) return ''; if (typeof v === 'string') return v; if (v === true) return 'WAHR'; if (v === false) return 'FALSCH'; if (v.fehler) return v.fehler;
    const f = stil(z, s).zf; if (!f || f.t === 't') return standardZahl(v, max);
    if (f.t === 'z'){ const t = stellen(v, f.n == null ? 2 : f.n); return f.k ? tausend(t) : t; }
    if (f.t === 'w') return 'CHF ' + tausend(stellen(v, f.n == null ? 2 : f.n));
    if (f.t === 'p') return stellen(v * 100, f.n || 0) + '%';
    return v < 0 ? '########' : f.t === 'd' ? datum(v) : uhr(v);
  }

  /* Text in eine Zelle schreiben. Gibt bei einer unfertigen Formel die Erklärung zurück */
  function setzeText(z, s, t){
    const k = nam(z, s), alt = D.z[k] || {}, st = klon(alt.st || {});
    if (st.zf && st.zf.t === 't') { D.z[k] = { x:t, st }; putze(k); return; }
    let e = deute(t);
    if (e.f){ e.f = XF.schoen(e.f); if (!st.zf){ const q = formatAus(e.f); if (q) st.zf = q; } }
    if (e.st){ if (!st.zf || st.zf.t !== e.st.zf.t) st.zf = e.st.zf; delete e.st; }
    /* 25 in einer Prozent-Zelle heisst 25 % */
    if (st.zf && st.zf.t === 'p' && e.n !== undefined && !/%/.test(t)) e.n = XF.rund(e.n / 100);
    if (/[\n]/.test(t)) st.um = 1;
    e.st = st; D.z[k] = e; putze(k);
  }
  /* Wie Excel: Rechnet eine Formel mit Franken, wird auch das Resultat in Franken angezeigt */
  function formatAus(f){
    if (/^=\s*(ANZAHL|ANZAHL2|ZÄHLENWENN|RANG|WENN|UND|ODER|LÄNGE|TAG|MONAT|JAHR|RUNDEN)\b/i.test(f)) return /^=\s*HEUTE/i.test(f) ? { t:'d' } : null;
    if (/^=\s*HEUTE\(\)/i.test(f)) return { t:'d' };
    let L = []; try { L = XF.stuecke(f.slice(1)); } catch (e) { return null; }
    for (const x of L) if (x.a === 'ort'){ const o = ort(x.t), q = stil(o.z, o.s).zf; if (q && (q.t === 'w' || (q.t === 'z' && q.k))) return klon(q); }
    return null;
  }

  /* ---------- Masse ---------- */
  const px = v => v * ui.s;
  const breite = s => D.sb[s] || BR;
  function grundHoehe(z){ if (D.zh[z]) return D.zh[z]; let h = HO; for (let s = 0; s < NS; s++){ const c = zelle(z, s); if (!c) continue; const st = c.st || {}, m = verbund(z, s); if (m && m.z1 > m.z0) continue; if (st.gr > 11) h = Math.max(h, Math.ceil(st.gr * 1.333 * 1.28 + 1)); if (st.um && hatInhalt(c)){ let b = 0; for (let i = s; i <= (m ? m.s1 : s); i++) b += breite(i); h = Math.max(h, umbruchHoehe(zeigt(z, s), b - 6, st) + 3); } } return Math.min(h, 400); }
  const misch = document.createElement('canvas').getContext('2d'), UH = new Map();
  const schriftFam = st => E.SCHRIFTEN[st.art] || E.SCHRIFTEN.Calibri;
  const fontCss = (st, q) => `${st.i ? 'italic ' : ''}${st.b ? '700 ' : ''}${((st.gr || 11) * 1.3333 * (q || 1)).toFixed(2)}px ${schriftFam(st)}`;
  const textBreite = (t, st) => { misch.font = fontCss(st); return Math.max(...String(t).split('\n').map(x => misch.measureText(x).width)); };
  function umbruchHoehe(t, b, st){
    const k = t + '|' + b + '|' + fontCss(st); if (UH.has(k)) return UH.get(k); misch.font = fontCss(st); let n = 0;
    String(t).split('\n').forEach(a => { let w = 0; n++; a.split(/(?<=[ \-–/])/).forEach(x => { const l = misch.measureText(x).width, lo = misch.measureText(x.trimEnd()).width; if (w && w + lo > b){ n++; w = 0; } if (lo > b) n += Math.ceil(lo / b) - 1; w += l; }); });
    const h = Math.ceil(n * (st.gr || 11) * 1.3333 * 1.22); if (UH.size > 500) UH.clear(); UH.set(k, h); return h;
  }
  function masse(){ XS = [0]; YS = [0]; for (let s = 0; s < NS; s++) XS.push(Math.round((XS[s] + breite(s) * ui.s) * 100) / 100); for (let z = 0; z < NZ; z++) YS.push(YS[z] + grundHoehe(z) * ui.s); XS = XS.map(Math.round); YS = YS.map(Math.round); }
  const kasten = b => { const m = b.z0 === b.z1 && b.s0 === b.s1 ? verbund(b.z0, b.s0) || b : b; return { l:XS[m.s0], t:YS[m.z0], w:XS[m.s1 + 1] - XS[m.s0], h:YS[m.z1 + 1] - YS[m.z0] }; };
  const beiX = x => { let s = 0; while (s < NS - 1 && x >= XS[s + 1]) s++; return s; }, beiY = y => { let z = 0; while (z < NZ - 1 && y >= YS[z + 1]) z++; return z; };

  /* ---------- Zeichnen: Tabelle ---------- */
  const BED = [ { n:'hellroter Füllung 2 und dunkelrotem Text', fu:'FFC7CE', fa:'9C0006' }, { n:'gelber Füllung 2 und dunkelgelbem Text', fu:'FFEB9C', fa:'9C5700' }, { n:'grüner Füllung 2 und dunkelgrünem Text', fu:'C6EFCE', fa:'006100' } ];
  E.BED = BED;
  function bedingt(z, s){
    let r = null; const v = wert(z, s); if (v == null || v.fehler) return null;
    D.bed.forEach(x => { const b = ber(x.b); if (z < b.z0 || z > b.z1 || s < b.s0 || s > b.s1) return;
      if (x.art === 'balken'){ if (typeof v !== 'number') return; let max = 0; jede(b, (i, j) => { const q = wert(i, j); if (typeof q === 'number') max = Math.max(max, q); }); r = Object.assign(r || {}, { balken:max > 0 ? Math.max(0, v / max) : 0 }); return; }
      const w = typeof x.w === 'number' ? x.w : /^-?\d+(\.\d+)?$/.test(x.w) ? parseFloat(x.w) : String(x.w).toLowerCase(), q = typeof v === 'string' ? v.toLowerCase() : v;
      if (typeof q === typeof w && (x.art === 'gt' ? q > w : x.art === 'lt' ? q < w : q === w)) r = Object.assign(r || {}, BED[x.stil] || BED[0]); });
    return r;
  }
  const QU = { l:'flex-start', c:'center', r:'flex-end' }, SE = { o:'flex-start', m:'center', u:'flex-end' };
  function zeichne(){
    masse(); const g = $('#x-gitter'), hx = XS[NS], hy = YS[NZ]; let f = '', t = '', r = '', l = '';
    if (D.linien){ for (let s = 1; s <= NS; s++) l += `<i style="left:${XS[s] - 1}px;top:0;width:1px;height:${hy}px"></i>`; for (let z = 1; z <= NZ; z++) l += `<i style="left:0;top:${YS[z] - 1}px;width:${hx}px;height:1px"></i>`; }
    Object.keys(D.z).forEach(k => {
      const o = ort(k), c = D.z[k], st = c.st || {}, m = verbund(o.z, o.s); if (m && (m.z0 !== o.z || m.s0 !== o.s)) return;
      const q = kasten({ z0:o.z, z1:o.z, s0:o.s, s1:o.s }), be = D.bed.length ? bedingt(o.z, o.s) : null, fu = (be && be.fu) || st.fu, pos = `left:${q.l - 1}px;top:${q.t - 1}px;width:${q.w + 1}px;height:${q.h + 1}px`;
      if (fu || m) f += `<b style="${pos};background:#${fu || 'FFFFFF'}${fu ? '' : ';left:' + q.l + 'px;top:' + q.t + 'px;width:' + (q.w - 1) + 'px;height:' + (q.h - 1) + 'px'}"></b>`;
      if (be && be.balken) f += `<b class="x-balken" style="left:${q.l + 1}px;top:${q.t + 1}px;width:${Math.round((q.w - 4) * be.balken)}px;height:${q.h - 3}px"></b>`;
      if (st.rl) r += `<b style="${pos};${Object.keys(st.rl).map(x => `border-${{ l:'left', r:'right', o:'top', u:'bottom' }[x]}:${st.rl[x]}px solid #000`).join(';')}"></b>`;
      if (!hatInhalt(c)) return;
      const v = ui.formelnZeigen && c.f !== undefined ? c.f : wert(o.z, o.s), zahl = typeof v === 'number', fehl = !!(v && v.fehler), h = st.h || (zahl ? 'r' : fehl || typeof v === 'boolean' ? 'c' : 'l'), fa = (be && be.fa) || st.fa;
      let tx = ui.formelnZeigen && c.f !== undefined ? c.f : zeigt(o.z, o.s), le = q.l, wi = q.w - 1; const br = q.w / ui.s - 7, inn = 3 * ui.s;
      if (zahl && textBreite(tx, st) > br){                                     // zu schmal: runden oder ####
        misch.font = fontCss(st); const zb = misch.measureText('0').width; if (!st.zf || st.zf.t === 't') tx = zeigt(o.z, o.s, Math.floor(br / zb)); if (textBreite(tx, st) > br + 1) tx = '#'.repeat(Math.max(1, Math.floor(br / misch.measureText('#').width)));
      } else if (!zahl && !st.um && !m){                                        // Text läuft über leere Nachbarn hinaus
        const tb = px(textBreite(tx, st) + 8); if (tb > q.w){ let s0 = o.s, s1 = o.s; if (h !== 'r') while (s1 < NS - 1 && XS[s1 + 1] - q.l < tb + (h === 'c' ? tb : 0) && !voll(o.z, s1 + 1) && !verbund(o.z, s1 + 1)) s1++; if (h !== 'l') while (s0 > 0 && q.l + q.w - XS[s0] < tb + (h === 'c' ? tb : 0) && !voll(o.z, s0 - 1) && !verbund(o.z, s0 - 1)) s0--;
          if (h === 'c'){ const a = Math.min(q.l - XS[s0], XS[s1 + 1] - q.l - q.w); le = q.l - a; wi = q.w + 2 * a - 1; } else { le = XS[s0]; wi = XS[s1 + 1] - XS[s0] - 1; } }
      }
      const chf = zahl && st.zf && st.zf.t === 'w' && st.zf.a && tx.startsWith('CHF ');
      t += `<div class="x-z${st.um ? ' um' : ''}${fehl ? ' fehl' : ''}" data-k="${k}" style="left:${le}px;top:${q.t}px;width:${wi}px;height:${q.h - 1}px;padding:0 ${inn.toFixed(1)}px;font:${fontCss(st, ui.s).replace(/"/g, "'")};line-height:1.2;justify-content:${chf ? 'space-between' : QU[h]};align-items:${SE[st.v || 'u']};text-align:${{ l:'left', c:'center', r:'right' }[h]}${fa ? ';color:#' + fa : ''}${st.u ? ';text-decoration:underline' : ''}">${chf ? `<span>CHF</span><span>${esc(tx.slice(4))}</span>` : `<span>${esc(tx)}</span>`}</div>`;
    });
    g.style.width = hx + 'px'; g.style.height = hy + 'px';
    $('#x-linien').innerHTML = l; $('#x-fuell').innerHTML = f; $('#x-text').innerHTML = t; $('#x-rahmen').innerHTML = r;
    let ks = '', kz = ''; for (let s = 0; s < NS; s++) ks += `<div data-s="${s}" style="left:${XS[s]}px;width:${XS[s + 1] - XS[s]}px">${XF.spalte(s)}<i data-rand="${s}"></i></div>`; for (let z = 0; z < NZ; z++) kz += `<div data-z="${z}" style="top:${YS[z]}px;height:${YS[z + 1] - YS[z]}px">${z + 1}<i data-rand="${z}"></i></div>`;
    $('#x-ks').innerHTML = ks; $('#x-ks').style.width = hx + 'px'; $('#x-kz').innerHTML = kz; $('#x-kz').style.height = hy + 'px';
    zeichneDia(); auswahlZeichnen();
  }
  function zeichneDia(){
    $('#x-dia').innerHTML = D.dia.map(d => { const b = px(d.w), h = px(d.h); return `<div class="x-dia${ui.dia === d.id ? ' an' : ''}" data-dia="${d.id}" style="left:${px(d.x)}px;top:${px(d.y)}px;width:${b}px;height:${h}px">${XD.svg(d, XD.daten(d, wert, zeigt), b, h, ui.s * .95)}${ui.dia === d.id ? ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map(g => `<i class="pp-griff g-${g}" data-g="${g}"></i>`).join('') : ''}</div>`; }).join('');
  }
  const BEZUG = ['4472C4', 'C0392B', '7030A0', '0E8A5F', 'C55A11'];
  function auswahlZeichnen(){
    let o = ''; const pos = b => { const q = kasten(b); return `left:${q.l - 1}px;top:${q.t - 1}px;width:${q.w + 1}px;height:${q.h + 1}px`; };
    if (!ui.dia){
      bereiche().forEach((b, i) => { if (!(einzeln(b))) o += `<div class="x-wahl" style="${pos(b)}"></div>`; });
      const ak = kasten({ z0:ui.a.z, z1:ui.a.z, s0:ui.a.s, s1:ui.a.s });
      if (!einzeln(ui.b) || ui.mehr.length) o += `<div class="x-aktiv" style="left:${ak.l}px;top:${ak.t}px;width:${ak.w - 1}px;height:${ak.h - 1}px"></div>`;
      o += `<div class="x-sel${B ? ' bearb' : ''}" style="${pos(ui.b)}">${B || ui.mehr.length ? '' : '<i class="x-kaestchen" id="x-kaestchen"></i>'}</div>`;
    }
    if (ui.clip) o += `<div class="x-ameisen" style="${pos(ui.clip.b)}"></div>`;
    if (B && B.el.value[0] === '='){ let n = 0; const da = {}; bezuege(B.el.value).forEach(x => { const k = bn(x); if (da[k] === undefined) da[k] = n++; const f = '#' + BEZUG[da[k] % BEZUG.length]; o += `<div class="x-bezug" style="${pos(x)};border-color:${f};background:${f}22"></div>`; }); }
    $('#x-wahl').innerHTML = o;
    const an = (el, a, z) => { const i = +el.dataset[a]; el.classList.toggle('an', !ui.dia && bereiche().some(b => i >= b[z + '0'] && i <= b[z + '1'])); };
    $$('#x-ks > div').forEach(e => an(e, 's', 's')); $$('#x-kz > div').forEach(e => an(e, 'z', 'z'));
    platziereFeld(); statusZeile();
  }
  function bezuege(t){ const L = []; let S; try { S = XF.stuecke(t.slice(1)); } catch (e) { return L; } for (let i = 0; i < S.length; i++) if (S[i].a === 'ort'){ if (S[i + 1] && S[i + 1].a === ':' && S[i + 2] && S[i + 2].a === 'ort'){ L.push(ber(S[i].t + ':' + S[i + 2].t)); i += 2; } else L.push(ber(S[i].t)); } return L.filter(b => b && b.z1 < NZ && b.s1 < NS); }
  function statusZeile(){
    let n = 0, a = 0, su = 0; if (!ui.dia) bereiche().forEach(b => jede(b, (z, s) => { const v = wert(z, s); if (v == null || v === '') return; a++; if (typeof v === 'number'){ n++; su += v; } }));
    const f = stil(ui.a.z, ui.a.s).zf, z = v => { v = XF.rund(v); return f && f.t === 'w' ? 'CHF ' + tausend(stellen(v, 2)) : standardZahl(+v.toFixed(4)); };
    $('#x-modus').textContent = B ? (B.punkt ? 'Zeigen' : B.neu ? 'Eingeben' : 'Bearbeiten') : 'Bereit';
    $('#x-summe').innerHTML = a > 1 ? `${n ? `<span>Mittelwert: <b>${z(su / n)}</b></span>` : ''}<span>Anzahl: <b>${a}</b></span>${n ? `<span>Summe: <b>${z(su)}</b></span>` : ''}` : '';
    const nf = $('#x-name'); if (document.activeElement !== nf) nf.value = ui.dia ? 'Diagramm ' + (D.dia.findIndex(d => d.id === ui.dia) + 1) : nam(ui.a.z, ui.a.s);
    const le = $('#x-leiste'); if (!B) le.value = ui.dia ? '' : roh(ui.a.z, ui.a.s); $('#x-haken').disabled = $('#x-kreuz').disabled = !B; $('.x-formel').classList.toggle('an', !!B);
    $('#zoom').textContent = Math.round(ui.s * 100) + ' %';
  }

  /* ---------- Auswählen ---------- */
  const mitVerbund = b => { let n = Object.assign({}, b), w = true; while (w){ w = false; MG.forEach(m => { if (m.z0 <= n.z1 && m.z1 >= n.z0 && m.s0 <= n.s1 && m.s1 >= n.s0 && (m.z0 < n.z0 || m.z1 > n.z1 || m.s0 < n.s0 || m.s1 > n.s1)){ n = { z0:Math.min(n.z0, m.z0), z1:Math.max(n.z1, m.z1), s0:Math.min(n.s0, m.s0), s1:Math.max(n.s1, m.s1) }; w = true; } }); } return n; };
  function waehle(a, e, zusatz){
    a = { z:Math.max(0, Math.min(NZ - 1, a.z)), s:Math.max(0, Math.min(NS - 1, a.s)) }; e = e || a; const m = verbund(a.z, a.s); if (m && a === e) a = { z:m.z0, s:m.s0 };
    if (zusatz) ui.mehr.push(ui.b); else ui.mehr = [];
    ui.a = a; ui.anker = a; ui.b = mitVerbund({ z0:Math.min(a.z, e.z), z1:Math.max(a.z, e.z), s0:Math.min(a.s, e.s), s1:Math.max(a.s, e.s) }); ui.dia = null; nachWahl();
  }
  function erweitere(e){ e = { z:Math.max(0, Math.min(NZ - 1, e.z)), s:Math.max(0, Math.min(NS - 1, e.s)) }; const a = ui.anker; ui.b = mitVerbund({ z0:Math.min(a.z, e.z), z1:Math.max(a.z, e.z), s0:Math.min(a.s, e.s), s1:Math.max(a.s, e.s) }); ui.ende = e; nachWahl(); }
  function nachWahl(){ auswahlZeichnen(); zustand(); if (anl) anl.spaeterPruefen(120); }
  function sichtbar(z, s){ const b = $('#x-buehne'), q = kasten({ z0:z, z1:z, s0:s, s1:s }), vw = b.clientWidth - KB, vh = b.clientHeight - KH; if (q.l < b.scrollLeft) b.scrollLeft = q.l; else if (q.l + q.w > b.scrollLeft + vw) b.scrollLeft = Math.min(q.l, q.l + q.w - vw + 4); if (q.t < b.scrollTop) b.scrollTop = q.t; else if (q.t + q.h > b.scrollTop + vh) b.scrollTop = Math.min(q.t, q.t + q.h - vh + 4); }
  function gehe(dz, ds, weit){
    let z = ui.a.z, s = ui.a.s; const m = verbund(z, s); if (m){ if (dz > 0) z = m.z1; if (ds > 0) s = m.s1; }
    if (weit){ const v = voll(z + dz, s + ds) && voll(z, s); for (;;){ const nz = z + dz, ns = s + ds; if (nz < 0 || ns < 0 || nz >= NZ || ns >= NS) break; if (v && !voll(nz, ns)) break; z = nz; s = ns; if (!v && voll(z, s)) break; } } else { z += dz; s += ds; }
    waehle({ z, s }); sichtbar(ui.a.z, ui.a.s);
  }
  /* Der zusammenhängende Block rund um eine Zelle (wie Strg + A) */
  function block(z, s){
    let b = { z0:z, z1:z, s0:s, s1:s }, w = true; const hat = (z0, z1, s0, s1) => { for (let i = Math.max(0, z0); i <= Math.min(NZ - 1, z1); i++) for (let j = Math.max(0, s0); j <= Math.min(NS - 1, s1); j++) if (voll(i, j)) return true; return false; };
    while (w){ w = false; if (b.z0 > 0 && hat(b.z0 - 1, b.z0 - 1, b.s0 - 1, b.s1 + 1)){ b.z0--; w = true; } if (b.z1 < NZ - 1 && hat(b.z1 + 1, b.z1 + 1, b.s0 - 1, b.s1 + 1)){ b.z1++; w = true; } if (b.s0 > 0 && hat(b.z0 - 1, b.z1 + 1, b.s0 - 1, b.s0 - 1)){ b.s0--; w = true; } if (b.s1 < NS - 1 && hat(b.z0 - 1, b.z1 + 1, b.s1 + 1, b.s1 + 1)){ b.s1++; w = true; } }
    while (b.z0 < b.z1 && !hat(b.z0, b.z0, b.s0, b.s1)) b.z0++; while (b.z1 > b.z0 && !hat(b.z1, b.z1, b.s0, b.s1)) b.z1--; while (b.s0 < b.s1 && !hat(b.z0, b.z1, b.s0, b.s0)) b.s0++; while (b.s1 > b.s0 && !hat(b.z0, b.z1, b.s1, b.s1)) b.s1--;
    return b;
  }

  /* =====================================================================
     SCHREIBEN IN DER ZELLE UND IN DER BEARBEITUNGSLEISTE
     ===================================================================== */
  const F = () => $('#x-feld'), L = () => $('#x-leiste');
  const fokus = () => { const f = F(); if (document.activeElement !== f) f.focus({ preventScroll:true }); };
  function starte(neu, inLeiste, text){
    if (ui.dia) return; const { z, s } = ui.a; ui.b = mitVerbund({ z0:z, z1:z, s0:s, s1:s }); ui.mehr = []; ui.clip = null;
    const alt = roh(z, s), t = text !== undefined ? text : neu ? '' : alt; B = { z, s, neu, alt, el:inLeiste ? L() : F(), punkt:null, wahl:0 };
    F().value = t; L().value = t; if (!inLeiste){ fokus(); if (text === undefined || !neu) F().setSelectionRange(t.length, t.length); }
    sichtbar(z, s); auswahlZeichnen(); vorschlaege(); if (anl) anl.spaeterPruefen(400);
  }
  function abbrechen(){ if (!B) return; B = null; F().value = ''; vorschlaege(); auswahlZeichnen(); fokus(); }
  function schreibt(el){ if (!B) return; B.el = el; B.punkt = null; B.wahl = 0; (el === F() ? L() : F()).value = el.value; auswahlZeichnen(); vorschlaege(); }
  function platziereFeld(){
    const f = F(), a = B || ui.a, q = kasten({ z0:a.z, z1:a.z, s0:a.s, s1:a.s }), st = stil(a.z, a.s); f.classList.toggle('an', !!B);
    f.style.left = q.l + 'px'; f.style.top = q.t + 'px'; f.style.height = q.h - 1 + 'px'; f.style.font = fontCss(st, ui.s); f.style.lineHeight = 1.2; f.style.color = st.fa && B && B.el.value[0] !== '=' ? '#' + st.fa : '';
    f.style.textAlign = B && B.el.value[0] === '=' ? 'left' : { l:'left', c:'center', r:'right' }[st.h] || 'left'; f.style.whiteSpace = st.um || /\n/.test(f.value) ? 'pre-wrap' : 'pre';
    if (!B){ f.style.width = q.w - 1 + 'px'; return; }
    const max = Math.max(q.w, $('#x-gitter').clientWidth - q.l - 4), w = st.um ? q.w - 1 : Math.min(max, Math.max(q.w - 1, px(textBreite(f.value + 'm', st) + 8))); f.style.width = w + 'px'; f.style.height = q.h - 1 + 'px'; if (f.scrollHeight > q.h) f.style.height = f.scrollHeight + 'px';
    f.style.paddingTop = '0'; const zh = parseFloat(getComputedStyle(f).lineHeight) || 18; if (!st.um && !/\n/.test(f.value)) f.style.paddingTop = Math.max(0, (st.v === 'o' ? 0 : st.v === 'm' ? (q.h - zh) / 2 : q.h - zh - 1)) + 'px';
  }
  /* Eingabe übernehmen und weitergehen. still: beim Wechseln – unfertige Formeln werden verworfen */
  function uebernimm(dz, ds, still){
    if (!B) return true; const t = B.el.value, { z, s } = B, neu = t !== B.alt;
    if (neu && /^\s*=/.test(t) && t.trim() !== '=' && stilText(z, s) !== true){
      try { XF.lies(t.trim()); } catch (e) { if (still){ abbrechen(); return true; } formelFehler(e.text || 'Excel versteht diese Formel noch nicht.'); return false; }
    }
    B = null; F().value = '';
    if (neu){ merke(); setzeText(z, s, t); neuRechnen(); wert(z, s); if (kreis){ Object.keys(D.z).forEach(k => { const o = ort(k); wert(o.z, o.s); }); hinweis('Achtung: Diese Formel rechnet mit sich selbst. Nimm nur andere Zellen in die Formel.', 6000); } tippHilfe(z, s, t); nach_(); }
    vorschlaege();
    if (dz || ds) gehe(dz, ds); else auswahlZeichnen(); if (neu) zustand(); if (!still) fokus(); if (anl) anl.spaeterPruefen(60);
    return true;
  }
  const stilText = (z, s) => (stil(z, s).zf || {}).t === 't';
  function formelFehler(text){
    const h = dialog('Da stimmt etwas noch nicht', `<p class="d-text">${esc(text)}</p><div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="ok">Formel verbessern</button><button type="button" class="d-knopf" data-d="weg">Eingabe löschen</button></div>`), el = B.el;
    const zu = () => { schliesseDialog(); el.focus(); }; $('[data-d="ok"]', h).onclick = zu; $('[data-d="zu"]', h).onclick = zu; $('[data-d="weg"]', h).onclick = () => { schliesseDialog(); abbrechen(); }; $('[data-d="ok"]', h).focus();
  }
  /* Kleine Hinweise bei typischen Fehlern */
  function tippHilfe(z, s, t){
    const v = wert(z, s); t = t.trim(); let m;
    if (/^\d+,\d+$/.test(t)) hinweis(`Schreibe Kommazahlen in Excel mit einem Punkt: ${t.replace(',', '.')}. Mit ${t} kann Excel nicht rechnen.`, 6500);
    else if ((m = /^(?:Fr\.?|sFr\.?)?\s*(\d+(?:[.,]\d+)?)\s*(kg|g|l|dl|ml|m|cm|km|stück|stk\.?|fr\.?|franken|rp\.?|min\.?|minuten|std\.?|stunden|h|mal|x|\.–|\.-)$/i.exec(t)) || (m = /^(?:Fr\.?|sFr\.?)\s*(\d+(?:[.,]\d+)?)$/i.exec(t))) hinweis(`Mit «${t}» kann Excel nicht rechnen. Schreibe nur die Zahl ${m[1].replace(',', '.')} in die Zelle.`, 6500);
    else if (v && v.fehler === '#NAME?'){ const f = (t.match(/[A-Za-zÄÖÜäöü]+(?=\s*\()/g) || []).find(x => !XF.FUNKTIONEN[x.toUpperCase()]), d = f && XF.deutschVon(f); hinweis(d ? `Im deutschen Excel heisst ${f.toUpperCase()} so: ${d}.` : '#NAME? heisst: Excel kennt ein Wort in deiner Formel nicht. Ist alles richtig geschrieben?', 6500); }
    else if (v && v.fehler === '#DIV/0!') hinweis('#DIV/0! heisst: Hier wird durch 0 oder durch eine leere Zelle dividiert.', 6000);
    else if (v && v.fehler === '#WERT!') hinweis('#WERT! heisst: Eine Zelle in der Rechnung enthält Text statt einer Zahl.', 6000);
    else if (/^\d[\d.\s]*[+\-*\/x×:]\s*[\d.]+$/.test(t) && !/^\d{1,2}[:.]\d{2}\s*[-–]/.test(t) && !/^\d{1,2}:\d\d$/.test(t) && !/-/.test(t)) hinweis('Eine Rechnung beginnt in Excel immer mit dem Gleichheitszeichen =.', 6000);
  }

  /* Formel: Zellen antippen statt abschreiben */
  function kannZeigen(){
    if (!B || B.el.value[0] !== '=') return false; if (B.punkt) return true;
    const v = B.el.value, p = B.el.selectionStart, vor = v.slice(0, p).trimEnd(), nach = v.slice(p).trimStart(); return /[=(;+\-*\/^&<>:]$/.test(vor) && !/^[A-Za-z0-9$]/.test(nach);
  }
  function setzePunkt(a, b){
    const el = B.el, v = el.value, p = B.punkt || { von:el.selectionStart, bis:el.selectionStart }, m = verbund(a.z, a.s); if (m && a.z === b.z && a.s === b.s) a = b = { z:m.z0, s:m.s0 };
    const n = bn({ z0:Math.min(a.z, b.z), z1:Math.max(a.z, b.z), s0:Math.min(a.s, b.s), s1:Math.max(a.s, b.s) }), t = v.slice(0, p.von) + n + v.slice(p.bis);
    F().value = L().value = t; B.punkt = { von:p.von, bis:p.von + n.length, a, b }; el.focus({ preventScroll:true }); el.setSelectionRange(B.punkt.bis, B.punkt.bis); auswahlZeichnen(); vorschlaege();
  }
  /* $ setzen mit F4 */
  function dollar(){
    const el = B.el, v = el.value, p = el.selectionStart; let von = p, bis = p; while (von > 0 && /[A-Za-z0-9$]/.test(v[von - 1])) von--; while (bis < v.length && /[A-Za-z0-9$]/.test(v[bis])) bis++;
    const m = /^(\$?)([A-Za-z]{1,2})(\$?)(\d{1,3})$/.exec(v.slice(von, bis)); if (!m) return; const f = { '00':'11', '11':'01', '01':'10', '10':'00' }[(m[1] ? 1 : 0) + '' + (m[3] ? 1 : 0)], n = (f[0] === '1' ? '$' : '') + m[2].toUpperCase() + (f[1] === '1' ? '$' : '') + m[4];
    F().value = L().value = v.slice(0, von) + n + v.slice(bis); el.setSelectionRange(von + n.length, von + n.length); B.punkt = null; auswahlZeichnen();
  }
  /* Funktionen vorschlagen (=SU → SUMME) und zeigen, was in die Klammer gehört */
  let VL = [];
  function vorschlaege(){
    let k = $('#x-vor'); VL = []; const weg = () => { if (k) k.remove(); };
    if (!B || B.el.value[0] !== '=') return weg(); const el = B.el, bis = el.value.slice(0, el.selectionStart), m = /(?:^=|[=(;+\-*\/^&<>])([A-Za-zÄÖÜäöü]{1,}[A-Za-zÄÖÜäöü0-9]*)$/.exec(bis); let h = '';
    if (m){ const g = m[1].toUpperCase(); VL = Object.keys(XF.FUNKTIONEN).filter(n => n.startsWith(g)).sort((a, b) => (E.WICHTIG.includes(b) - E.WICHTIG.includes(a)) || a.localeCompare(b)).slice(0, 6); if (VL.length){ B.wort = m[1]; h = VL.map((n, i) => `<button type="button" data-v="${n}" class="${i === B.wahl ? 'an' : ''}"><i>fx</i><b>${n}</b><span>${esc(XF.FUNKTIONEN[n][2])}</span></button>`).join(''); } }
    if (!h){ let t = 0, i = bis.length - 1; for (; i >= 0; i--){ if (bis[i] === ')') t++; if (bis[i] === '('){ if (!t) break; t--; } } const f = i > 0 && /([A-Za-zÄÖÜäöü0-9]+)$/.exec(bis.slice(0, i)), n = f && f[1].toUpperCase(); if (n && XF.FUNKTIONEN[n] && XF.FUNKTIONEN[n][1]) h = `<p><b>${n}</b>(${esc(XF.FUNKTIONEN[n][1])})</p>`; }
    if (!h) return weg(); if (!k){ k = document.createElement('div'); k.id = 'x-vor'; k.addEventListener('pointerdown', e => e.preventDefault()); k.addEventListener('mousedown', e => e.preventDefault()); k.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) nimmVorschlag(b.dataset.v); }); $('.x-mitte').append(k); }
    if (k.dataset.h !== h){ k.dataset.h = h; k.innerHTML = h; }
    const r = (el === F() ? F() : L()).getBoundingClientRect(), p = $('.x-mitte').getBoundingClientRect(); k.style.left = Math.max(4, Math.min(r.left - p.left, p.width - k.offsetWidth - 8)) + 'px'; let y = r.bottom - p.top + 5; if (y + k.offsetHeight > p.height - 4) y = r.top - p.top - k.offsetHeight - 5; k.style.top = y + 'px';
  }
  function nimmVorschlag(n){ const el = B.el, p = el.selectionStart, v = el.value, t = v.slice(0, p - B.wort.length) + n + '(' + v.slice(p).replace(/^\(/, ''), q = p - B.wort.length + n.length + 1; F().value = L().value = t; el.focus(); el.setSelectionRange(q, q); B.punkt = null; auswahlZeichnen(); vorschlaege(); }

  /* ---------- Tastatur ---------- */
  function taste(e){
    const ak = document.activeElement; if ($('.pp-dialog-hg') || $('.pp-datei')){ if (e.key === 'Escape'){ if ($('.pp-dialog-hg')){ const z = $('.pp-dialog-hg [data-d="zu"]'); if (z) z.click(); } else dateiZu(); fokus(); } return; }
    if (ak && ak !== document.body && ak !== F() && ak !== L() && ak.matches('input, select, textarea')) return;
    const st = e.ctrlKey || e.metaKey, k = e.key;
    if (B){
      if (k === 'Enter' && e.altKey){ e.preventDefault(); const el = F(), p = B.el.selectionStart; el.value = B.el.value.slice(0, p) + '\n' + B.el.value.slice(p); el.focus(); el.setSelectionRange(p + 1, p + 1); B.el = el; schreibt(el); return; }
      if (k === 'Enter'){ e.preventDefault(); const t = ui.tab; if (uebernimm(e.shiftKey ? -1 : 1, 0) && t != null && !e.shiftKey){ waehle({ z:ui.a.z, s:t }); sichtbar(ui.a.z, ui.a.s); } ui.tab = null; return; }
      if (k === 'Tab'){ e.preventDefault(); if (VL.length){ nimmVorschlag(VL[B.wahl] || VL[0]); return; } if (ui.tab == null) ui.tab = B.s; uebernimm(0, e.shiftKey ? -1 : 1); return; }
      if (k === 'Escape'){ e.preventDefault(); abbrechen(); return; }
      if (k === 'F4'){ e.preventDefault(); dollar(); return; }
      if (st && k.toLowerCase() === 'z'){ e.preventDefault(); abbrechen(); return; }
      const P = { ArrowUp:[-1, 0], ArrowDown:[1, 0], ArrowLeft:[0, -1], ArrowRight:[0, 1] }[k];
      if (P){
        if (VL.length && P[0]){ e.preventDefault(); B.wahl = (B.wahl + P[0] + VL.length) % VL.length; vorschlaege(); return; }
        if (B.neu && B.el.value[0] === '=' && kannZeigen()){ e.preventDefault(); const a = B.punkt ? (e.shiftKey ? B.punkt.b : B.punkt.b) : { z:B.z, s:B.s }, n = { z:Math.max(0, Math.min(NZ - 1, a.z + P[0])), s:Math.max(0, Math.min(NS - 1, a.s + P[1])) }; setzePunkt(e.shiftKey && B.punkt ? B.punkt.a : n, n); return; }
        if (B.neu && B.el === F()){ e.preventDefault(); ui.tab = null; uebernimm(P[0], P[1]); }
      }
      return;
    }
    const c = k.toLowerCase();
    if (st && !e.altKey){
      if (c === 'z'){ e.preventDefault(); e.shiftKey ? befehl('wiederholen') : befehl('rueckgaengig'); return; } if (c === 'y'){ e.preventDefault(); befehl('wiederholen'); return; }
      if (c === 'b' || (e.shiftKey && c === 'f')){ e.preventDefault(); befehl('fett'); return; } if (c === 'i' || (e.shiftKey && c === 'k')){ e.preventDefault(); befehl('kursiv'); return; } if (c === 'u'){ e.preventDefault(); befehl('unterstrichen'); return; }
      if (c === 'a'){ e.preventDefault(); const b = block(ui.a.z, ui.a.s), a = ui.a; ui.b = einzeln(b) ? { z0:0, z1:NZ - 1, s0:0, s1:NS - 1 } : b; ui.mehr = []; ui.a = a; nachWahl(); return; }
      if (c === 's' || c === 'p'){ e.preventDefault(); hinweis(c === 's' ? 'Hier wird alles von selbst gespeichert. Als Datei: Datei → Herunterladen.' : 'Drucken geht im echten Excel: Lade die Datei zuerst herunter.', 4500); return; }
      if (k === 'Home'){ e.preventDefault(); waehle({ z:0, s:0 }); sichtbar(0, 0); return; }
      if (c === 'c' || c === 'x' || c === 'v'){ fokus(); return; }                // erledigen die Ereignisse copy, cut und paste
    }
    if (ui.dia){ if (k === 'Delete' || k === 'Backspace'){ e.preventDefault(); befehl('diaWeg'); } else if (k === 'Escape'){ ui.dia = null; kontext(); zeichneDia(); nachWahl(); } return; }
    const P = { ArrowUp:[-1, 0], ArrowDown:[1, 0], ArrowLeft:[0, -1], ArrowRight:[0, 1] }[k];
    if (P){ e.preventDefault(); ui.tab = null; if (e.shiftKey){ const x = ui.ende && !einzeln(ui.b) ? ui.ende : ui.a; erweitere({ z:x.z + P[0], s:x.s + P[1] }); sichtbar(ui.ende.z, ui.ende.s); } else gehe(P[0], P[1], st); return; }
    if (k === 'Enter' || k === 'Tab'){
      e.preventDefault(); const r = e.shiftKey ? -1 : 1, b = ui.b;
      if (!einzeln(b)){ let { z, s } = ui.a; if (k === 'Tab'){ s += r; if (s > b.s1){ s = b.s0; z++; } if (s < b.s0){ s = b.s1; z--; } if (z > b.z1) z = b.z0; if (z < b.z0) z = b.z1; } else { z += r; if (z > b.z1){ z = b.z0; s++; } if (z < b.z0){ z = b.z1; s--; } if (s > b.s1) s = b.s0; if (s < b.s0) s = b.s1; } ui.a = { z, s }; nachWahl(); sichtbar(z, s); return; }
      if (k === 'Tab'){ if (ui.tab == null) ui.tab = ui.a.s; gehe(0, r); } else { const t = ui.tab; gehe(r, 0); if (t != null && r > 0) waehle({ z:ui.a.z, s:t }); ui.tab = null; } return;
    }
    if (k === 'Delete' || k === 'Backspace'){ e.preventDefault(); befehl('inhaltWeg'); return; }
    if (k === 'F2'){ e.preventDefault(); starte(false); return; }
    if (k === 'Escape'){ if (ui.clip){ ui.clip = null; auswahlZeichnen(); } return; }
    if (k === 'Home'){ e.preventDefault(); waehle({ z:ui.a.z, s:0 }); sichtbar(ui.a.z, 0); return; } if (k === 'PageDown' || k === 'PageUp'){ e.preventDefault(); gehe(k === 'PageDown' ? 15 : -15, 0); return; }
    if (k.length === 1 && !st){ if (ak !== F()){ F().value = ''; fokus(); } }
  }

  /* =====================================================================
     MAUS UND FINGER
     ===================================================================== */
  let gedrueckt = null, gedruecktSp = false, zug = null, finger = new Map(), roll = null;
  const punkt = e => { const r = $('#x-gitter').getBoundingClientRect(); return { x:e.clientX - r.left, y:e.clientY - r.top }; };
  const zelleBei = e => { const p = punkt(e); return { z:beiY(p.y), s:beiX(p.x) }; };
  function runter(e){
    if (e.target.closest('#x-vor')) return; const b = $('#x-buehne'); schliesseMenue(); gedrueckt = e.target; gedruecktSp = !!e.target.closest('#x-ks');
    if (e.pointerType === 'touch'){ finger.set(e.pointerId, { x:e.clientX, y:e.clientY }); if (finger.size === 2){ zug = null; return; } }
    if (e.button === 2){ return; }
    if (e.target === F() && B) return;                                         // in der Zelle die Schreibmarke setzen
    if (e.clientX > b.getBoundingClientRect().left + b.clientWidth || e.clientY > b.getBoundingClientRect().top + b.clientHeight) return;   // Rollbalken
    const kr = e.target.closest('[data-rand]'), ks = e.target.closest('#x-ks > div'), kz = e.target.closest('#x-kz > div'), di = e.target.closest('[data-dia]'), gr = e.target.closest('[data-g]');
    e.preventDefault(); if (!B && document.activeElement && document.activeElement !== F()) fokus();
    if (e.target.closest('.x-ecke')){ if (B && !uebernimm(0, 0)) return; ui.b = { z0:0, z1:NZ - 1, s0:0, s1:NS - 1 }; ui.mehr = []; ui.a = { z:0, s:0 }; ui.dia = null; nachWahl(); return; }
    if (kr){ if (B && !uebernimm(0, 0)) return; const sp = !!ks, i = +kr.dataset.rand; zug = { art:'rand', sp, i, start:sp ? e.clientX : e.clientY, alt:sp ? breite(i) : grundHoehe(i), neu:null }; fang(e); return; }
    if (ks || kz){ const i = ks ? +ks.dataset.s : +kz.dataset.z; if (B && !uebernimm(0, 0)) return; const v = ks ? 's' : 'z'; if (e.shiftKey){ kopfWahl(v, ui.a[v], i); return; } kopfWahl(v, i, i, e.ctrlKey || e.metaKey); zug = { art:'kopf', v, i }; fang(e); return; }
    if (di){ if (B && !uebernimm(0, 0)) return; const d = D.dia.find(x => x.id === di.dataset.dia); if (ui.dia !== d.id){ ui.dia = d.id; zeichneDia(); kontext(true); nachWahl(); } zug = { art:gr ? 'diaGriff' : 'dia', g:gr && gr.dataset.g, d, x:e.clientX, y:e.clientY, v:{ x:d.x, y:d.y, w:d.w, h:d.h }, bewegt:false }; fang(e); return; }
    const z = zelleBei(e);
    if (e.target.id === 'x-kaestchen'){ zug = { art:'fuellen', b:klon(ui.b), ziel:null }; fang(e); return; }
    if (B){ if (kannZeigen()){ if (e.shiftKey && B.punkt) setzePunkt(B.punkt.a, z); else setzePunkt(z, z); zug = { art:'zeigen', a:e.shiftKey && B.punkt ? B.punkt.a : z }; fang(e); return; } ui.tab = null; if (!uebernimm(0, 0)) return; }
    ui.tab = null; const warDia = ui.dia;
    if (e.shiftKey) erweitere(z); else waehle(z, null, (e.ctrlKey || e.metaKey) && !warDia);
    if (warDia){ zeichneDia(); kontext(); }
    zug = { art:'wahl' }; fang(e); fokus();
  }
  const fang = e => { try { $('#x-buehne').setPointerCapture(e.pointerId); } catch (x) {} };
  function kopfWahl(v, a, b, dazu){ if (dazu) ui.mehr.push(ui.b); else ui.mehr = []; const lo = Math.min(a, b), hi = Math.max(a, b); ui.dia = null; ui.b = v === 's' ? { z0:0, z1:NZ - 1, s0:lo, s1:hi } : { z0:lo, z1:hi, s0:0, s1:NS - 1 }; ui.a = v === 's' ? { z:0, s:a } : { z:a, s:0 }; ui.anker = ui.a; kontext(); zeichneDia(); nachWahl(); }
  function bewegen(e){
    if (finger.has(e.pointerId)){ const f = finger.get(e.pointerId), dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; if (finger.size === 2){ const b = $('#x-buehne'); b.scrollLeft -= dx / 2; b.scrollTop -= dy / 2; return; } }
    if (!zug) return; rollen(e); ziehe(e);
  }
  function ziehe(e){
    if (!zug) return; const z = zelleBei(e);
    if (zug.art === 'wahl'){ if (!ui.ende || ui.ende.z !== z.z || ui.ende.s !== z.s || einzeln(ui.b)) if (z.z !== ui.a.z || z.s !== ui.a.s || !einzeln(ui.b)) erweitere(z); }
    else if (zug.art === 'zeigen') setzePunkt(zug.a, z);
    else if (zug.art === 'kopf') kopfWahl(zug.v, zug.i, z[zug.v]);
    else if (zug.art === 'fuellen'){ const b = zug.b, p = punkt(e), q = kasten(b), dy = p.y > q.t + q.h ? p.y - q.t - q.h : p.y < q.t ? p.y - q.t : 0, dx = p.x > q.l + q.w ? p.x - q.l - q.w : p.x < q.l ? p.x - q.l : 0; zug.ziel = !dx && !dy ? null : Math.abs(dy) >= Math.abs(dx) ? { r:dy > 0 ? 'u' : 'o', bis:z.z } : { r:dx > 0 ? 'r' : 'l', bis:z.s }; zeigeFuellen(); }
    else if (zug.art === 'rand'){ const d = ((zug.sp ? e.clientX : e.clientY) - zug.start) / ui.s; if (!zug.neu && Math.abs(d) < 2) return; if (!zug.neu) merke(); zug.neu = Math.max(zug.sp ? 12 : 12, Math.round(zug.alt + d)); (zug.sp ? D.sb : D.zh)[zug.i] = zug.neu; zeichne(); }
    else if (zug.art === 'dia' || zug.art === 'diaGriff'){
      const dx = (e.clientX - zug.x) / ui.s, dy = (e.clientY - zug.y) / ui.s, v = zug.v, d = zug.d; if (!zug.bewegt && Math.hypot(dx, dy) < 4) return; if (!zug.bewegt){ zug.bewegt = true; merke(); }
      if (zug.art === 'dia'){ d.x = Math.max(0, v.x + dx); d.y = Math.max(0, v.y + dy); } else { const g = zug.g; if (g.includes('e')) d.w = Math.max(140, v.w + dx); if (g.includes('s')) d.h = Math.max(100, v.h + dy); if (g.includes('w')){ d.w = Math.max(140, v.w - dx); d.x = Math.max(0, v.x + v.w - d.w); } if (g.includes('n')){ d.h = Math.max(100, v.h - dy); d.y = Math.max(0, v.y + v.h - d.h); } } zeichneDia();
    }
  }
  function zeigeFuellen(){ let m = $('#x-fuellmarke'); const n = fuellZiel(zug.b, zug.ziel); if (!n){ if (m) m.remove(); return; } if (!m){ m = document.createElement('div'); m.id = 'x-fuellmarke'; $('#x-gitter').append(m); } const q = kasten(n); m.style.cssText = `left:${q.l - 1}px;top:${q.t - 1}px;width:${q.w + 1}px;height:${q.h + 1}px`; const h = $('#x-fuelltext') || m.appendChild(Object.assign(document.createElement('span'), { id:'x-fuelltext' })); const L = reihe(zug.b, zug.ziel); h.textContent = L || ''; h.hidden = !L; }
  /* Am Rand weiterrollen */
  function rollen(e){ clearInterval(roll); if (!zug || ['rand', 'dia', 'diaGriff'].includes(zug.art)) return; const r = $('#x-buehne').getBoundingClientRect(), dx = e.clientX > r.right - 14 ? 1 : e.clientX < r.left + KB ? -1 : 0, dy = e.clientY > r.bottom - 14 ? 1 : e.clientY < r.top + KH ? -1 : 0; if (!dx && !dy) return; roll = setInterval(() => { if (!zug){ clearInterval(roll); return; } $('#x-buehne').scrollBy(dx * 24, dy * 16); ziehe(e); }, 60); }
  function hoch(e){
    clearInterval(roll); if (e) finger.delete(e.pointerId); const z = zug; zug = null; if (!z) return;
    if (z.art === 'fuellen'){ const m = $('#x-fuellmarke'); if (m) m.remove(); if (z.ziel) fuellen(z.b, z.ziel); }
    else if (z.art === 'rand' && z.neu){ D.flags[z.sp ? 'spaltenBreite' : 'zeilenHoehe'] = true; nach_(); }
    else if ((z.art === 'dia' || z.art === 'diaGriff') && z.bewegt){ D.flags[z.art === 'dia' ? 'diaBewegt' : 'diaGroesse'] = true; nach_(); }
  }
  function doppelt(e){
    /* Beim Ziehen fängt die Tabelle den Zeiger ein – darum zählt, worauf gedrückt wurde */
    const T = gedrueckt || e.target, kr = T.closest('[data-rand]'); if (kr){ const sp = gedruecktSp, i = +kr.dataset.rand; aendere(() => { if (sp){ const b = ui.b; const L = b.z0 === 0 && b.z1 === NZ - 1 && i >= b.s0 && i <= b.s1 ? b : { s0:i, s1:i }; for (let s = L.s0; s <= L.s1; s++) passeAn(s); D.flags.spaltenBreite = true; } else delete D.zh[i]; }); return; }
    if (T.id === 'x-kaestchen'){ const b = ui.b, n = b.s0 > 0 && voll(b.z0, b.s0 - 1) ? b.s0 - 1 : b.s1 < NS - 1 && voll(b.z0, b.s1 + 1) ? b.s1 + 1 : null; if (n == null) return; let z = b.z1; while (z < NZ - 1 && voll(z + 1, n)) z++; if (z > b.z1) fuellen(b, { r:'u', bis:z }); return; }
    if (e.target.closest('.x-diatitel')) return; const di = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.matches('.x-dia')); if (di){ const t = $('.xd-titel', di), r = t && t.getBoundingClientRect(); if (r && e.clientY > r.top - 8 && e.clientY < r.bottom + 8 && e.clientX > r.left - 30 && e.clientX < r.right + 30) titelSchreiben(); return; }
    const r = $('#x-buehne').getBoundingClientRect(); if (e.clientX < r.left + KB || e.clientY < r.top + KH || B) return; starte(false);
  }
  function passeAn(s){ let b = 0; for (let z = 0; z < NZ; z++){ const c = zelle(z, s); if (!hatInhalt(c) || verbund(z, s) || (c.st || {}).um) continue; b = Math.max(b, textBreite(zeigt(z, s), c.st || {}) + ((c.st || {}).zf && c.st.zf.a ? 14 : 0)); } if (b) D.sb[s] = Math.min(500, Math.max(20, Math.ceil(b + 10))); }

  /* ---------- Ausfüllen: Reihen weiterführen ---------- */
  const LISTEN = [ ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'], ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], ['Jan', 'Feb', 'Mrz', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'] ];
  function muster(Z){                                                           // Z: Zellen in Zugrichtung → fn(i) = Zelle Nummer i nach dem Ende (0, 1, 2 …)
    const n = Z.length;
    if (Z.every(c => c && c.n !== undefined)){
      const w = Z.map(c => c.n), d = ((Z[0].st || {}).zf || {}).t === 'd';
      if (n === 1) return d ? i => ({ n:w[0] + i + 1 }) : null;
      const k = w.slice(1).map((v, i) => v - w[i]), gl = k.every(x => Math.abs(x - k[0]) < 1e-9); if (gl) return i => ({ n:XF.rund(w[n - 1] + k[0] * (i + 1)) });
      const mi = (n - 1) / 2, mw = w.reduce((a, b) => a + b, 0) / n, st = w.reduce((a, v, i) => a + (i - mi) * (v - mw), 0) / w.reduce((a, v, i) => a + (i - mi) * (i - mi), 0); return i => ({ n:XF.rund(mw + st * (n + i - mi)) });
    }
    if (Z.every(c => c && typeof c.x === 'string')){
      const t = Z.map(c => c.x.trim());
      for (const l of LISTEN){ const p = t.map(x => l.findIndex(y => y.toLowerCase() === x.toLowerCase())); if (p.some(x => x < 0)) continue; const g = n > 1 ? p[1] - p[0] : 1; if (p.slice(1).some((x, i) => ((x - p[i] - g) % l.length + l.length) % l.length)) continue; return i => ({ x:l[(((p[n - 1] + g * (i + 1)) % l.length) + l.length) % l.length] }); }
      const m = t.map(x => /^(.*?)(\d+)(\.?)$/.exec(x)); if (m.every(x => x && x[1] === m[0][1] && x[1].trim())){ const a = m.map(x => +x[2]), g = n > 1 ? a[1] - a[0] : 1; if (a.slice(1).every((x, i) => x - a[i] === g)) return i => ({ x:m[0][1] + Math.max(0, a[n - 1] + g * (i + 1)) + m[0][3] }); }
      const o = t.map(x => /^(\d+)\.(\s.+)?$/.exec(x)); if (o.every(x => x && x[2] === o[0][2])){ const a = o.map(x => +x[1]), g = n > 1 ? a[1] - a[0] : 1; return i => ({ x:(a[n - 1] + g * (i + 1)) + '.' + (o[0][2] || '') }); }
    }
    return null;
  }
  function fuellZiel(b, z){ if (!z) return null; const n = klon(b); if (z.r === 'u') n.z1 = Math.max(b.z1, z.bis); if (z.r === 'o') n.z0 = Math.min(b.z0, z.bis); if (z.r === 'r') n.s1 = Math.max(b.s1, z.bis); if (z.r === 'l') n.s0 = Math.min(b.s0, z.bis); return n; }
  /* Kleine Vorschau beim Ziehen: was kommt am Ende in die Zelle? */
  function reihe(b, z){ const n = fuellZiel(b, z); if (!n) return ''; const senk = z.r === 'u' || z.r === 'o', vor = z.r === 'u' || z.r === 'r'; let Z = []; for (let i = senk ? b.z0 : b.s0; i <= (senk ? b.z1 : b.s1); i++) Z.push(senk ? zelle(i, b.s0) : zelle(b.z0, i)); if (!vor) Z.reverse(); const f = muster(Z), k = (senk ? n.z1 - n.z0 - b.z1 + b.z0 : n.s1 - n.s0 - b.s1 + b.s0) - 1; if (k < 0) return ''; const c = f ? f(k) : Z[k % Z.length]; return !c || c.f ? '' : c.x !== undefined ? c.x : c.n !== undefined ? (((Z[0].st || {}).zf || {}).t === 'd' ? datum(c.n) : standardZahl(c.n)) : ''; }
  function fuellen(b, z){
    const n = fuellZiel(b, z), senk = z.r === 'u' || z.r === 'o', vor = z.r === 'u' || z.r === 'r';
    if (z.bis >= b[senk ? 'z0' : 's0'] && z.bis <= b[senk ? 'z1' : 's1']) return;
    aendere(() => {
      for (let q = senk ? b.s0 : b.z0; q <= (senk ? b.s1 : b.z1); q++){
        const K = []; for (let i = senk ? b.z0 : b.s0; i <= (senk ? b.z1 : b.s1); i++) K.push(senk ? [i, q] : [q, i]); if (!vor) K.reverse();
        const Z = K.map(o => zelle(...o)), fn = muster(Z), len = (senk ? n.z1 - n.z0 - b.z1 + b.z0 : n.s1 - n.s0 - b.s1 + b.s0), start = vor ? (senk ? b.z1 : b.s1) + 1 : (senk ? b.z0 : b.s0) - 1;
        for (let i = 0; i < len; i++){ const p = start + (vor ? i : -i), o = senk ? [p, q] : [q, p], j = i % Z.length, v = Z[j], c = {}; if (v && v.f !== undefined) c.f = XF.schiebe(v.f, o[0] - K[j][0], o[1] - K[j][1]); else if (fn) Object.assign(c, fn(i)); else if (v){ if (v.n !== undefined) c.n = v.n; if (v.x !== undefined) c.x = v.x; } if (v && v.st) c.st = klon(v.st); D.z[nam(...o)] = c; putze(nam(...o)); }
      }
      D.flags.gefuellt = (D.flags.gefuellt || 0) + 1; ui.b = n;
    });
  }

  /* ---------- Kopieren und Einfügen ---------- */
  const tsv = b => { const Z = []; for (let z = b.z0; z <= b.z1; z++){ const r = []; for (let s = b.s0; s <= b.s1; s++) r.push(zeigt(z, s).replace(/[\t\n]/g, ' ')); Z.push(r.join('\t')); } return Z.join('\n'); };
  function kopiere(aus){ if (ui.dia) return ''; if (B) return null; const b = Object.assign({}, ui.b); b.z1 = Math.min(b.z1, NZ - 1); const Z = {}; jede(b, (z, s) => { const c = zelle(z, s); if (c) Z[(z - b.z0) + ',' + (s - b.s0)] = klon(c); }); const text = tsv(b.z1 - b.z0 > 98 ? Object.assign({}, b, { z1:b.z0 + 60 }) : b); ui.clip = { b, Z, aus, text, mg:MG.filter(m => m.z0 >= b.z0 && m.z1 <= b.z1 && m.s0 >= b.s0 && m.s1 <= b.s1) }; auswahlZeichnen(); return text; }
  function kopierEreignis(e, aus){ const a = document.activeElement; if (B || (a && a !== F() && a !== document.body)) return; const t = kopiere(aus); if (t == null) return; e.preventDefault(); if (e.clipboardData) e.clipboardData.setData('text/plain', t); D.flags.kopiert = true; }
  function einfuegen(t){
    const gleich = ui.clip && (t == null || t.replace(/\r/g, '').trimEnd() === ui.clip.text.trimEnd());
    if (gleich){
      const c = ui.clip, h = c.b.z1 - c.b.z0 + 1, w = c.b.s1 - c.b.s0 + 1, zh = ui.b.z1 - ui.b.z0 + 1, zw = ui.b.s1 - ui.b.s0 + 1, mz = !c.aus && zh % h === 0 && zh < NZ ? zh / h : 1, ms = !c.aus && zw % w === 0 && zw < NS ? zw / w : 1, a = { z:ui.b.z0, s:ui.b.s0 };
      aendere(() => {
        if (c.aus) jede(c.b, (z, s) => { delete D.z[nam(z, s)]; });
        for (let i = 0; i < mz; i++) for (let j = 0; j < ms; j++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){ const z = a.z + i * h + y, s = a.s + j * w + x; if (z >= NZ || s >= NS) continue; const q = c.Z[y + ',' + x], k = nam(z, s); if (!q){ delete D.z[k]; continue; } const n = klon(q); if (n.f && !c.aus) n.f = XF.schiebe(n.f, z - c.b.z0 - y, s - c.b.s0 - x); D.z[k] = n; }
        if (c.mg.length){ if (c.aus) D.mg = D.mg.filter(m => !c.mg.some(q => bn(q) === m)); c.mg.forEach(m => { const n = bn({ z0:m.z0 - c.b.z0 + a.z, z1:m.z1 - c.b.z0 + a.z, s0:m.s0 - c.b.s0 + a.s, s1:m.s1 - c.b.s0 + a.s }); if (!D.mg.includes(n)) D.mg.push(n); }); }
        ui.b = { z0:a.z, z1:Math.min(NZ - 1, a.z + h * mz - 1), s0:a.s, s1:Math.min(NS - 1, a.s + w * ms - 1) }; ui.a = a; ui.anker = a; if (c.aus) ui.clip = null; D.flags.eingefuegt = true;
      }); return;
    }
    if (!t) return; const Z = t.replace(/\r/g, '').replace(/\n$/, '').split('\n').map(r => r.split('\t')), a = { z:ui.b.z0, s:ui.b.s0 }; if (Z.length > 95 || Z.some(r => r.length > NS)){ hinweis('Das ist zu gross für diese Tabelle.'); return; }
    aendere(() => { Z.forEach((r, i) => r.forEach((x, j) => { if (a.z + i < NZ && a.s + j < NS) setzeText(a.z + i, a.s + j, x); })); ui.b = { z0:a.z, z1:Math.min(NZ - 1, a.z + Z.length - 1), s0:a.s, s1:Math.min(NS - 1, a.s + Math.max(...Z.map(r => r.length)) - 1) }; ui.clip = null; D.flags.eingefuegt = true; });
  }

  /* ---------- Zeilen und Spalten einfügen oder löschen ---------- */
  function verschiebe(v, ab, n){                                                // v: 'z' oder 's'; n > 0 einfügen, n < 0 löschen
    const max = v === 'z' ? NZ : NS, neu = {}, wo = i => i < ab ? i : n > 0 ? i + n : i >= ab - n ? i + n : null;
    if (n > 0){ for (const k in D.z){ const o = ort(k); if (o[v] + n >= max && hatInhalt(D.z[k])){ hinweis('Am Ende der Tabelle ist kein Platz mehr.'); return false; } } }
    for (const k in D.z){ const o = ort(k), i = wo(o[v]); if (i == null || i >= max) continue; const c = D.z[k]; if (c.f !== undefined) c.f = XF.verschoben(c.f, v, ab, n); neu[v === 'z' ? nam(i, o.s) : nam(o.z, i)] = c; }
    D.z = neu; const mq = v === 'z' ? 'zh' : 'sb', m = {}; Object.keys(D[mq]).forEach(k => { const i = wo(+k); if (i != null && i < max) m[i] = D[mq][k]; }); if (n > 0 && ab > 0 && v === 's' && D.sb[ab - 1]) for (let i = 0; i < n; i++) m[ab + i] = D.sb[ab - 1]; D[mq] = m;
    const um = b => { const r = XF.verschoben('=' + b, v, ab, n).slice(1); return /#/.test(r) ? null : r; }; D.mg = D.mg.map(um).filter(x => x && x.includes(':')); D.dia = D.dia.filter(d => { d.b = d.b.map(um).filter(Boolean); return d.b.length; }); D.bed = D.bed.filter(x => (x.b = um(x.b)));
    /* Neue Zeilen und Spalten übernehmen das Aussehen von oben oder links */
    if (n > 0 && ab > 0) for (let i = 0; i < n; i++) for (let j = 0; j < (v === 'z' ? NS : NZ); j++){ const st = v === 'z' ? stil(ab - 1, j) : stil(j, ab - 1), nz = v === 'z' ? [ab + i, j] : [j, ab + i], da = v === 'z' ? zelle(ab + n, j) : zelle(j, ab + n); if (Object.keys(st).length && da && da.st) D.z[nam(...nz)] = { st:klon(st) }; }
    return true;
  }
  function zeilenSpalten(v, ein){ const b = ui.b, a = b[v + '0'], n = Math.min(b[v + '1'], v === 'z' ? NZ - 1 : NS - 1) - a + 1; if (n > 40){ hinweis('Markiere zuerst nur eine Zeile oder Spalte.'); return; } aendere(() => { const q = D.dia.map(d => [d, d.x, d.y]); if (verschiebe(v, a, ein ? n : -n) === false) return; q.forEach(([d, x, y]) => { let p = 0; for (let i = 0; i < a; i++) p += v === 'z' ? grundHoehe(i) : breite(i); if (v === 'z' ? y >= p : x >= p) d[v === 'z' ? 'y' : 'x'] = Math.max(0, (v === 'z' ? y : x) + (ein ? 1 : -1) * n * (v === 'z' ? HO : BR)); }); D.flags[(v === 'z' ? 'zeile' : 'spalte') + (ein ? 'Neu' : 'Weg')] = true; }); }

  /* ---------- Verbinden, Rahmen, Formate ---------- */
  function verbinde(art){
    const b = ui.b, da = D.mg.filter(m => { const q = ber(m); return q.z0 <= b.z1 && q.z1 >= b.z0 && q.s0 <= b.s1 && q.s1 >= b.s0; });
    if (art === 'auf' || (art === 'mitte' && da.length && einzeln(b))){ if (!da.length) return; aendere(() => { D.mg = D.mg.filter(m => !da.includes(m)); if (art === 'mitte'){ const c = zelle(b.z0, b.s0); if (c && c.st) delete c.st.h; } }); return; }
    if (b.z0 === b.z1 && b.s0 === b.s1){ hinweis('Markiere zuerst mehrere Zellen, zum Beispiel A1 bis D1.'); return; }
    let n = 0; jede(b, (z, s) => { if (voll(z, s)) n++; });
    const los = () => aendere(() => { D.mg = D.mg.filter(m => !da.includes(m)); const teile = art === 'zeilen' ? Array.from({ length:b.z1 - b.z0 + 1 }, (x, i) => ({ z0:b.z0 + i, z1:b.z0 + i, s0:b.s0, s1:b.s1 })) : [b]; teile.forEach(t => { let e = null; jede(t, (z, s) => { if (!e && voll(z, s)) e = zelle(z, s); }); const q = Object.assign({}, e || {}), rl = {}, st = klon((zelle(t.z0, t.s0) || {}).st || (e && e.st) || {}); [['l', stil(t.z0, t.s0).rl], ['o', stil(t.z0, t.s0).rl], ['r', stil(t.z1, t.s1).rl], ['u', stil(t.z1, t.s1).rl]].forEach(([k, r]) => { if (r && r[k]) rl[k] = r[k]; }); jede(t, (z, s) => { delete D.z[nam(z, s)]; }); if (Object.keys(rl).length) st.rl = rl; if (art === 'mitte') st.h = 'c'; q.st = st; D.z[nam(t.z0, t.s0)] = q; putze(nam(t.z0, t.s0)); if (t.s1 > t.s0 || t.z1 > t.z0) D.mg.push(bn(t)); }); });
    if (n > 1 && art !== 'zeilen') frage('Beim Verbinden bleibt nur der Text aus der Zelle oben links. Alles andere in diesen Zellen wird gelöscht.', 'Trotzdem verbinden', 'Abbrechen', los); else los();
  }
  function setze(st){ aendere(() => jedeGewaehlte((z, s) => { const c = mach(z, s); c.st = c.st || {}; Object.keys(st).forEach(k => { if (st[k] == null) delete c.st[k]; else c.st[k] = st[k]; }); putze(nam(z, s)); })); }
  function schalte(k){ const an = !stil(ui.a.z, ui.a.s)[k]; setze({ [k]:an ? 1 : null }); }
  function rahmen(art){
    aendere(() => bereiche().forEach(b => {
      if (art === 'ohne'){ jede({ z0:Math.max(0, b.z0 - 1), z1:Math.min(NZ - 1, b.z1 + 1), s0:Math.max(0, b.s0 - 1), s1:Math.min(NS - 1, b.s1 + 1) }, (z, s) => { const c = zelle(z, s), r = c && c.st && c.st.rl; if (!r) return; const inZ = z >= b.z0 && z <= b.z1, inS = s >= b.s0 && s <= b.s1; if (inZ && inS) delete c.st.rl; else { if (inS && z === b.z0 - 1) delete r.u; if (inS && z === b.z1 + 1) delete r.o; if (inZ && s === b.s0 - 1) delete r.r; if (inZ && s === b.s1 + 1) delete r.l; if (!Object.keys(r).length) delete c.st.rl; } putze(nam(z, s)); }); return; }
      jede(b, (z, s) => { const m = verbund(z, s); if (m && (m.z0 !== z || m.s0 !== s)) return; const e = m || { z0:z, z1:z, s0:s, s1:s }, r = {}; if (art === 'alle') Object.assign(r, { l:1, r:1, o:1, u:1 }); else if (art === 'aussen' || art === 'dick'){ const d = art === 'dick' ? 2 : 1; if (e.z0 === b.z0) r.o = d; if (e.z1 === b.z1) r.u = d; if (e.s0 === b.s0) r.l = d; if (e.s1 === b.s1) r.r = d; } else if (art === 'unten'){ if (e.z1 === b.z1) r.u = 1; } else if (art === 'oben'){ if (e.z0 === b.z0) r.o = 1; } if (!Object.keys(r).length) return; const c = mach(z, s); c.st = c.st || {}; c.st.rl = Object.assign({}, c.st.rl, r); });
    }));
  }
  const ZF = { standard:null, zahl:{ t:'z', n:2 }, waehrung:{ t:'w', n:2 }, buch:{ t:'w', n:2, a:1 }, datum:{ t:'d' }, zeit:{ t:'u' }, prozent:{ t:'p', n:0 }, text:{ t:'t' } };
  const zfArt = f => !f ? 'standard' : f.t === 'w' ? (f.a ? 'buch' : 'waehrung') : { z:'zahl', d:'datum', u:'zeit', p:'prozent', t:'text' }[f.t];
  function dezimal(d){ aendere(() => jedeGewaehlte((z, s) => { const v = wert(z, s), c = zelle(z, s); if (!c || typeof v !== 'number') return; c.st = c.st || {}; const f = c.st.zf ? klon(c.st.zf) : { t:'z', n:Math.min(6, (standardZahl(v, Math.floor((breite(s) - 7) / 7.5)).split('.')[1] || '').length) }; if ('du'.includes(f.t)) return; if (f.n == null) f.n = f.t === 'p' ? 0 : 2; f.n = Math.max(0, Math.min(8, f.n + d)); c.st.zf = f; })); D.flags.dezimal = true; }

  /* ---------- AutoSumme ---------- */
  function autosumme(fn){
    fn = fn || 'SUMME'; if (B){ uebernimm(1, 0); return; }
    const b = ui.b;
    if (!einzeln(b)){                                                           // Zahlen markiert: Resultat darunter (oder rechts)
      const quer = b.z0 === b.z1 && b.s1 > b.s0; let letzte = quer ? b.s1 : b.z1; const leerR = quer ? !voll(b.z0, b.s1) : Array.from({ length:b.s1 - b.s0 + 1 }, (x, i) => !voll(b.z1, b.s0 + i)).every(Boolean); if (!leerR) letzte++; if (letzte >= (quer ? NS : NZ)) return;
      aendere(() => { if (quer) setzeText(b.z0, letzte, `=${fn}(${bn({ z0:b.z0, z1:b.z0, s0:b.s0, s1:letzte - 1 })})`); else for (let s = b.s0; s <= b.s1; s++) if (Array.from({ length:letzte - b.z0 }, (x, i) => typeof wert(b.z0 + i, s) === 'number').some(Boolean)) setzeText(letzte, s, `=${fn}(${bn({ z0:b.z0, z1:letzte - 1, s0:s, s1:s })})`); ui.b = quer ? { z0:b.z0, z1:b.z0, s0:b.s0, s1:letzte } : { z0:b.z0, z1:letzte, s0:b.s0, s1:b.s1 }; D.flags.autosumme = true; }); return;
    }
    const { z, s } = ui.a, num = (a, c) => a >= 0 && c >= 0 && typeof wert(a, c) === 'number'; let r = null, i;
    if (num(z - 1, s)){ i = z - 1; while (num(i - 1, s)) i--; r = { z0:i, z1:z - 1, s0:s, s1:s }; } else if (num(z, s - 1)){ i = s - 1; while (num(z, i - 1)) i--; r = { z0:z, z1:z, s0:i, s1:s - 1 }; }
    else { i = z - 1; while (i >= 0 && !voll(i, s)) i--; if (i >= 0 && num(i, s)){ let j = i; while (num(j - 1, s)) j--; r = { z0:j, z1:z - 1, s0:s, s1:s }; } }
    D.flags.autosumme = true; const t = `=${fn}(${r ? bn(r) : ''})`; starte(true, false, t); const p = t.length - 1; F().setSelectionRange(p, p); if (r){ B.punkt = { von:fn.length + 2, bis:p, a:{ z:r.z0, s:r.s0 }, b:{ z:r.z1, s:r.s1 } }; } auswahlZeichnen(); vorschlaege();
  }

  /* ---------- Sortieren ---------- */
  function sortierBereich(){
    let b = einzeln(ui.b) ? block(ui.a.z, ui.a.s) : klon(ui.b); if (einzeln(ui.b)) while (b.z0 < b.z1 && (MG.some(m => m.z0 === b.z0) || zeileVoll(b, b.z0) === 1) && b.s1 > b.s0) b.z0++;      // Titel darüber gehört nicht dazu
    if (einzeln(ui.b)){                                                          // steht weiter rechts noch etwas anderes (mit leerer Spalte dazwischen)? Das gehört auch nicht dazu
      const sv = s => { for (let z = b.z0; z <= b.z1; z++) if (voll(z, s)) return true; return false; }; let l = ui.a.s, r = ui.a.s; while (l > b.s0 && sv(l - 1)) l--; while (r < b.s1 && sv(r + 1)) r++; b.s0 = l; b.s1 = r;
    }
    let kopf = false; if (b.z1 > b.z0){ const k = [], v = []; for (let s = b.s0; s <= b.s1; s++){ k.push(wert(b.z0, s)); v.push(wert(b.z0 + 1, s)); } kopf = k.every(x => x == null || typeof x === 'string') && (v.some(x => typeof x === 'number') || !!(stil(b.z0, b.s0).b && !stil(b.z0 + 1, b.s0).b) || !!(stil(b.z0, b.s0).fu && stil(b.z0, b.s0).fu !== stil(b.z0 + 1, b.s0).fu)); }
    let total = null; const u = wert(b.z1, b.s0); if (typeof u === 'string' && /^(total|summe|gesamt|zusammen|durchschnitt|mittelwert)/i.test(u.trim()) && b.z1 > b.z0 + 1){ total = u.trim(); b.z1--; while (b.z1 > b.z0 + 1 && /^(total|summe|gesamt|zusammen|durchschnitt|mittelwert|$)/i.test(String(wert(b.z1, b.s0) == null ? '' : wert(b.z1, b.s0)).trim())) b.z1--; }
    return { b, kopf, total };
  }
  const zeileVoll = (b, z) => { let n = 0; for (let s = b.s0; s <= b.s1; s++) if (voll(z, s)) n++; return n; };
  function sortiere(b, regeln, total){
    if (MG.some(m => m.z0 <= b.z1 && m.z1 >= b.z0 && m.s0 <= b.s1 && m.s1 >= b.s0)){ hinweis('Verbundene Zellen kann Excel nicht sortieren. Markiere nur die Liste.', 5000); return; }
    const rg = v => v == null || v === '' ? 9 : typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2;
    aendere(() => {
      const R = []; for (let z = b.z0; z <= b.z1; z++) R.push(z); const w = new Map(R.map(z => [z, regeln.map(r => wert(z, r.s))]));
      R.sort((x, y) => { for (let i = 0; i < regeln.length; i++){ const p = w.get(x)[i], q = w.get(y)[i], a = rg(p), c = rg(q); if (a === 9 || c === 9){ if (a !== c) return a - c; continue; } let d = a !== c ? a - c : typeof p === 'string' ? p.localeCompare(q, 'de', { sensitivity:'base', numeric:false }) : p - q; if (d) return regeln[i].ab ? -d : d; } return x - y; });
      const neu = {}; R.forEach((alt, i) => { const z = b.z0 + i; for (let s = b.s0; s <= b.s1; s++){ const c = zelle(alt, s); if (c){ if (c.f !== undefined) c.f = XF.schiebe(c.f, z - alt, 0); neu[nam(z, s)] = c; } } });
      /* Rahmen und Füllung bleiben am Platz, wenn sie vorher ein Muster bildeten – wie Excel wandern sie sonst mit */
      jede(b, (z, s) => { delete D.z[nam(z, s)]; }); Object.assign(D.z, neu); D.flags.sortiert = (D.flags.sortiert || 0) + 1; if (einzeln(ui.b)) ui.b = ui.b; });
    if (total) hinweis(`Die Zeile «${total}» bleibt unten. Im echten Excel markierst du vor dem Sortieren nur die Liste ohne «${total}».`, 6500);
  }
  function sortSchnell(ab){
    if (!einzeln(ui.b) && ui.b.s0 === ui.b.s1){                                 // nur eine Spalte markiert, daneben stehen aber Daten
      const g = block(ui.a.z, ui.a.s); if (g.s1 > g.s0){ const h = dialog('Sortierwarnung', `<p class="d-text">Neben deiner Markierung stehen noch mehr Daten. Was gehört zusammen?</p><div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="mehr">Markierung erweitern</button><button type="button" class="d-knopf" data-d="nur">Nur diese Spalte</button></div>`), sp = ui.a.s; $('[data-d="mehr"]', h).onclick = () => { schliesseDialog(); const a = ui.a; ui.b = { z0:a.z, z1:a.z, s0:a.s, s1:a.s }; los(sortierBereich(), sp); }; $('[data-d="nur"]', h).onclick = () => { schliesseDialog(); los(sortierBereich(), sp); }; return; }
    }
    const los = (q, sp) => { if (q.kopf) q.b.z0++; if (q.b.z1 <= q.b.z0){ hinweis('Tippe zuerst in die Liste, die du sortieren willst.'); return; } sortiere(q.b, [{ s:sp, ab }], q.total); }; if (B && !uebernimm(0, 0)) return; los(sortierBereich(), ui.a.s);
  }
  function sortDialog(){
    if (B && !uebernimm(0, 0)) return; const q = sortierBereich(); if (q.b.z1 <= q.b.z0){ hinweis('Tippe zuerst in die Liste, die du sortieren willst.'); return; }
    ui.b = klon(q.b); auswahlZeichnen(); const SP = []; for (let s = q.b.s0; s <= q.b.s1; s++) SP.push([s, q.kopf && wert(q.b.z0, s) != null ? zeigt(q.b.z0, s) : 'Spalte ' + XF.spalte(s)]); const op = l => l.map(([w, t]) => `<option value="${w}">${esc(t)}</option>`).join('');
    const zahl = s => typeof wert(q.b.z0 + (q.kopf ? 1 : 0), s) === 'number', ord = s => zahl(s) ? [['auf', 'Nach Grösse (aufsteigend)'], ['ab', 'Nach Grösse (absteigend)']] : [['auf', 'A bis Z'], ['ab', 'Z bis A']];
    const h = dialog('Sortieren', `<div class="x-sort"><label>Sortieren nach<select data-f="s1">${op(SP)}</select></label><label>Reihenfolge<select data-f="o1"></select></label><label>Dann nach<select data-f="s2"><option value="">(nichts)</option>${op(SP)}</select></label><label>Reihenfolge<select data-f="o2"></select></label></div>
      <label class="x-kopfwahl"><input type="checkbox" data-f="kopf" ${q.kopf ? 'checked' : ''}> Daten haben Überschriften</label><div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="ok">OK</button><button type="button" class="d-knopf" data-d="ab">Abbrechen</button></div>`), f = n => $(`[data-f="${n}"]`, h);
    const neu = i => { f('o' + i).innerHTML = f('s' + i).value === '' ? '<option>–</option>' : op(ord(+f('s' + i).value)); }; f('s1').value = SP.some(x => x[0] === ui.a.s) ? ui.a.s : SP[0][0]; neu(1); neu(2); f('s1').onchange = () => neu(1); f('s2').onchange = () => neu(2);
    $('[data-d="ab"]', h).onclick = schliesseDialog; $('[data-d="ok"]', h).onclick = () => { const r = [{ s:+f('s1').value, ab:f('o1').value === 'ab' }]; if (f('s2').value !== '') r.push({ s:+f('s2').value, ab:f('o2').value === 'ab' }); const b = klon(q.b); if (f('kopf').checked) b.z0++; schliesseDialog(); D.flags.sortDialog = true; sortiere(b, r, q.total); fokus(); };
  }

  /* ---------- Bedingte Formatierung ---------- */
  function bedDialog(art){
    const h = dialog({ gt:'Grösser als', lt:'Kleiner als', eq:'Gleich' }[art], `<p class="d-text">Zellen formatieren, die ${{ gt:'GRÖSSER ALS', lt:'KLEINER ALS', eq:'GLEICH' }[art]} sind:</p><div class="x-sort"><label>Wert<input type="text" data-f="w" autocomplete="off"></label><label>mit<select data-f="st">${BED.map((b, i) => `<option value="${i}">${esc(b.n)}</option>`).join('')}</select></label></div><div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="ok">OK</button><button type="button" class="d-knopf" data-d="ab">Abbrechen</button></div>`), w = $('[data-f="w"]', h); w.focus();
    const ok = () => { const t = w.value.trim(); if (!t){ w.focus(); return; } const n = deute(t); schliesseDialog(); aendere(() => bereiche().forEach(b => D.bed.push({ b:bn(engster(b)), art, w:n.n !== undefined ? n.n : t, stil:+$('[data-f="st"]', h).value }))); fokus(); };
    w.onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); ok(); } }; $('[data-d="ok"]', h).onclick = ok; $('[data-d="ab"]', h).onclick = schliesseDialog;
  }
  const engster = b => b.z1 - b.z0 > 60 ? Object.assign({}, b, { z1:59 }) : b;

  /* ---------- Diagramme ---------- */
  function diagramm(typ){
    if (B && !uebernimm(0, 0)) return; let L = bereiche().map(klon), z0 = 0;
    if (L.length === 1 && einzeln(L[0])){ const q = sortierBereich(); L = [q.b]; } L = L.sort((a, b) => a.s0 - b.s0).map(b => { b = Object.assign({}, b); while (b.z1 > b.z0 && !zeileVoll(b, b.z1)) b.z1--; return b; });
    let zahlen = 0; L.forEach(b => jede(b, (z, s) => { if (typeof wert(z, s) === 'number') zahlen++; })); if (!zahlen){ hinweis('Markiere zuerst die Zellen mit den Namen und den Zahlen. Dann füge das Diagramm ein.', 5500); return; }
    if (D.dia.length >= 8){ hinweis('Es hat schon acht Diagramme. Lösche zuerst eines.'); return; }
    const gb = L.map(b => block(b.z0, b.s0)), re = Math.max(...L.map(b => b.s1), ...gb.map(b => b.s1)), be = $('#x-buehne'), sx = (XS[re + 1]) / ui.s + 20; let x = sx, y = YS[Math.min(...L.map(b => b.z0))] / ui.s + 4; const w = 380, h = 240, vis = (be.scrollLeft + be.clientWidth - KB) / ui.s; if (x + w > vis){ if (sx - 14 + w <= vis) x = sx - 14; else { const un = YS[Math.max(...gb.map(b => b.z1)) + 1] / ui.s + 14; if (un + h * .8 < (be.scrollTop + be.clientHeight - KH) / ui.s){ x = 40; y = un; } } } D.dia.forEach(d => { if (Math.abs(d.x - x) < 30 && Math.abs(d.y - y) < 60) y = d.y + d.h + 12; });
    aendere(() => { const d = { id:neueId(), typ, b:L.map(bn), titel:undefined, werte:false, leg:null, farben:0, x, y, w, h }; D.dia.push(d); ui.dia = d.id; }); kontext(true); zustand();
    const e = $('.x-dia.an'); if (e) e.scrollIntoView({ block:'nearest', inline:'nearest' });
  }
  const dia = () => D.dia.find(d => d.id === ui.dia) || null;
  const mitDia = fn => { const d = dia() || (D.dia.length === 1 ? D.dia[0] : null); if (!d){ hinweis('Tippe zuerst auf ein Diagramm.'); return; } aendere(() => fn(d)); };
  function titelSchreiben(){
    const d = dia(); if (!d) return; if (d.titel === null) d.titel = undefined; zeichneDia(); const box = $('.x-dia.an'), i = document.createElement('input'); i.className = 'x-diatitel'; i.maxLength = 80; i.value = XD.titel(d, XD.daten(d, wert)); i.setAttribute('aria-label', 'Diagrammtitel'); box.append(i); i.focus(); i.select(); let zu = false;
    const fertig = ja => { if (zu) return; zu = true; const t = i.value.trim(); i.remove(); if (ja && t && t !== XD.titel(d, XD.daten(d, wert))){ aendere(() => { d.titel = t; }); } else zeichneDia(); fokus(); }; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter'){ e.preventDefault(); fertig(true); } if (e.key === 'Escape') fertig(false); }; i.onblur = () => fertig(true); ['pointerdown', 'dblclick'].forEach(t => i.addEventListener(t, e => e.stopPropagation()));
  }

  /* =====================================================================
     MENÜBAND
     ===================================================================== */
  const IC = {
    summe:sv('<path d="M18 7V4H6l7 8-7 8h12v-3" stroke-width="2"/>'), rahmen:sv('<rect x="4" y="4" width="16" height="16"/><path d="M12 4v16M4 12h16"/>'), umbruch:sv('<path d="M4 6h16M4 12h13a3 3 0 0 1 0 6h-4M4 18h5"/><path d="M15 15.5L12.5 18l2.5 2.5"/>'), verbinden:sv('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9h18M3 15h18"/><path d="M7 12h10M9 10.5L7 12l2 1.5M15 10.5l2 1.5-2 1.5"/>'),
    vo:sv('<path d="M4 4h16M7 8h10M9 12h6"/>'), vm:sv('<path d="M4 12h16M7 8h10M7 16h10"/>'), vu:sv('<path d="M4 20h16M7 16h10M9 12h6"/>'), geld:sv('<rect x="3" y="7" width="18" height="11" rx="1.5"/><circle cx="12" cy="12.5" r="2.6"/><path d="M6 10v5M18 10v5"/>'),
    bed:sv('<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9.3h16M4 14.6h16M10 4v16"/><path d="M10.5 9.8h9v4.3h-9z" fill="#f4a7a7" stroke="none"/>'), ein:sv('<rect x="4" y="3" width="16" height="6"/><rect x="4" y="15" width="16" height="6"/><path d="M12 10.5v3M10.5 12h3"/>'), weg:sv('<rect x="4" y="3" width="16" height="6"/><rect x="4" y="15" width="16" height="6"/><path d="M9.5 12h5" stroke="#c0392b" stroke-width="2"/>'), format:sv('<path d="M4 4v16M20 4v16"/><path d="M7 12h10M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5"/>'),
    radierer:sv('<path d="M8 19h12M5.5 15.5l9-9 5 5-7.5 7.5H9z"/>'), sort:sv('<path d="M5 4v15M5 19l-2.5-3M5 19l2.5-3"/><text x="10" y="11" font-size="9" font-weight="700" fill="currentColor" stroke="none">A</text><text x="10" y="21" font-size="9" font-weight="700" fill="currentColor" stroke="none">Z</text><path d="M18 8l3 3-3 3"/>'), sortAuf:'<i class="x-az">A<br>Z</i>', sortAb:'<i class="x-az">Z<br>A</i>',
    saeule:sv('<path d="M3 20h18"/><rect x="5" y="11" width="3.6" height="9" fill="#5b9bd5"/><rect x="10.2" y="5" width="3.6" height="15" fill="#ed7d31"/><rect x="15.4" y="8" width="3.6" height="12" fill="#a5a5a5"/>'), balken:sv('<path d="M4 3v18"/><rect x="4" y="5" width="9" height="3.6" fill="#5b9bd5"/><rect x="4" y="10.2" width="15" height="3.6" fill="#ed7d31"/><rect x="4" y="15.4" width="12" height="3.6" fill="#a5a5a5"/>'), linie:sv('<path d="M3 20h18M3 4v16"/><path d="M5 16l5-6 4 3 6-8" stroke="#4472c4" stroke-width="2.2"/>'), kreis:sv('<circle cx="12" cy="12" r="8.5" fill="#5b9bd5"/><path d="M12 12V3.5A8.5 8.5 0 0 1 20.5 12z" fill="#ed7d31"/><path d="M12 12h8.5a8.5 8.5 0 0 1-4.2 7.3z" fill="#ffc000"/>'),
    element:sv('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 16v-4M11 16V9M15 16v-6"/><path d="M18 2v6M15 5h6" stroke="#107c41" stroke-width="2"/>'), farben:sv('<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.6" fill="#4472c4"/><circle cx="12.5" cy="7.5" r="1.6" fill="#ed7d31"/><circle cx="16" cy="11" r="1.6" fill="#70ad47"/><circle cx="9.5" cy="15" r="1.6" fill="#ffc000"/>'), typ:sv('<path d="M3 20h18"/><rect x="5" y="10" width="3.5" height="10"/><rect x="10.5" y="5" width="3.5" height="15"/><path d="M17 9l3 3-3 3"/>'), papierkorb:sv('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'),
    fx:'<i class="x-fx">fx</i>', quer:sv('<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M8 3.5h5l-1.7-1.7M8 3.5"/>'), formeln:sv('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M7 10h4M7 14h4M13.5 9.5l4 5M17.5 9.5l-4 5"/>')
  };
  const buchst = (t, kl) => `<i class="t-icon ${kl || ''}">${t}</i>`, REITER = [['datei', 'Datei'], ['start', 'Start'], ['einfuegen', 'Einfügen'], ['seitenlayout', 'Seitenlayout'], ['formeln', 'Formeln'], ['daten', 'Daten'], ['diagramm', 'Diagrammentwurf']];
  const o = (wo, x) => Object.assign({ wo }, x || {});
  const summeKnopf = r => `<div class="b-geteilt" data-wo="${r}:autosumme"><button type="button" class="b-gross oben" data-cmd="autosumme" title="AutoSumme">${IC.summe}<span>AutoSumme</span></button><button type="button" class="b-unten" data-cmd="autosummeMenu" data-wo="${r}:autosummeMenu" title="Weitere Funktionen">▾</button></div>`;
  function bandHTML(){
    const st = ui.dia ? {} : stil(ui.a.z, ui.a.s), gr = st.gr || 11, art = st.art || 'Calibri', zf = zfArt(st.zf), h = st.h, v = st.v || 'u', kn = (c, i, t, x) => klein(c, i, t, Object.assign({ nurIcon:true, wo:'start:' + c }, x));
    if (ui.reiter === 'start') return gruppe('Zwischenablage', gross('einfuegen', ICON.einfuegen, 'Einfügen', o('start:einfuegen')) + `<div class="b-stapel">${kn('ausschneiden', ICON.ausschneiden, 'Ausschneiden (Strg + X)')}${kn('kopieren', ICON.kopieren, 'Kopieren (Strg + C)')}</div>`)
      + gruppe('Schriftart', `<div class="b-zeilen"><div class="b-zeile"><select class="b-wahl schrift" data-cmd="schriftart" data-wo="start:schriftart" title="Schriftart">${E.SCHRIFTLISTE.map(n => `<option${n === art ? ' selected' : ''}>${n}</option>`).join('')}</select><select class="b-wahl grad" data-cmd="schriftgrad" data-wo="start:schriftgrad" title="Schriftgrad">${[...new Set([...E.GRADE, gr])].sort((a, b) => a - b).map(n => `<option${n === gr ? ' selected' : ''}>${n}</option>`).join('')}</select>${kn('groesser', buchst('A<sup>▲</sup>'), 'Schriftgrad vergrössern')}${kn('kleiner', buchst('A<sup>▼</sup>'), 'Schriftgrad verkleinern')}</div>
        <div class="b-zeile">${kn('fett', buchst('F'), 'Fett (Strg + Shift + F)', { an:st.b })}${kn('kursiv', buchst('K', 'k'), 'Kursiv', { an:st.i })}${kn('unterstrichen', buchst('U', 'u'), 'Unterstrichen (Strg + U)', { an:st.u })}<span class="b-farbe" data-wo="start:rahmen"><button type="button" class="b-klein nur-icon" data-cmd="rahmen" title="Rahmenlinien">${IC.rahmen}</button><button type="button" class="b-pfeil" data-cmd="rahmenMenu" title="Rahmenlinien wählen">▾</button></span>${farbknopf('fuellfarbe', ICON.fuellen, 'Füllfarbe', ui.fuell, 'start:fuellfarbe')}${farbknopf('schriftfarbe', buchst('A'), 'Schriftfarbe', ui.farbe, 'start:schriftfarbe')}</div></div>`)
      + gruppe('Ausrichtung', `<div class="b-zeilen"><div class="b-zeile">${kn('oben', IC.vo, 'Oben ausrichten', { an:v === 'o' })}${kn('mittig', IC.vm, 'Vertikal zentrieren', { an:v === 'm' })}${kn('unten', IC.vu, 'Unten ausrichten', { an:v === 'u' })}${klein('umbruch', IC.umbruch, 'Textumbruch', { wo:'start:umbruch', an:st.um })}</div>
        <div class="b-zeile">${kn('links', ICON.links, 'Linksbündig', { an:h === 'l' })}${kn('zentriert', ICON.zentriert, 'Zentrieren', { an:h === 'c' })}${kn('rechts', ICON.rechts, 'Rechtsbündig', { an:h === 'r' })}<span class="b-farbe breit" data-wo="start:verbinden">${klein('verbinden', IC.verbinden, 'Verbinden und zentrieren', { an:!!verbund(ui.a.z, ui.a.s) })}<button type="button" class="b-pfeil" data-cmd="verbindenMenu" title="Weitere Möglichkeiten">▾</button></span></div></div>`)
      + gruppe('Zahl', `<div class="b-zeilen"><select class="b-wahl x-zahl" data-cmd="zahlenformat" data-wo="start:zahlenformat" title="Zahlenformat">${[['standard', 'Standard'], ['zahl', 'Zahl'], ['waehrung', 'Währung'], ['buch', 'Buchhaltung'], ['datum', 'Datum, kurz'], ['zeit', 'Zeit'], ['prozent', 'Prozent'], ['text', 'Text']].map(([w, t]) => `<option value="${w}"${w === zf ? ' selected' : ''}>${t}</option>`).join('')}</select>
        <div class="b-zeile">${kn('chf', IC.geld, 'Buchhaltungszahlenformat (CHF)')}${kn('prozent', buchst('%'), 'Prozentformat')}${kn('tausender', '<i class="x-mini">000</i>', '1000er-Trennzeichen')}${kn('dezPlus', '<i class="x-mini">←.0<br>.00</i>', 'Dezimalstelle hinzufügen')}${kn('dezMinus', '<i class="x-mini">.00<br>→.0</i>', 'Dezimalstelle entfernen')}</div></div>`)
      + gruppe('Formatvorlagen', gross('bedingt', IC.bed, 'Bedingte Format.', o('start:bedingt', { menu:true, titel:'Bedingte Formatierung' })))
      + gruppe('Zellen', `<div class="b-stapel x-drei">${klein('zEinfuegen', IC.ein, 'Einfügen', { wo:'start:zEinfuegen', menu:true, titel:'Zeilen und Spalten einfügen' })}${klein('zLoeschen', IC.weg, 'Löschen', { wo:'start:zLoeschen', menu:true, titel:'Zeilen und Spalten löschen' })}${klein('zFormat', IC.format, 'Format', { wo:'start:zFormat', menu:true, titel:'Zeilenhöhe und Spaltenbreite' })}</div>`)
      + gruppe('Bearbeiten', `<div class="b-stapel x-drei"><span class="b-farbe breit" data-wo="start:autosumme">${klein('autosumme', IC.summe, 'AutoSumme')}<button type="button" class="b-pfeil" data-cmd="autosummeMenu" data-wo="start:autosummeMenu" title="Weitere Funktionen">▾</button></span>${klein('loeschen', IC.radierer, 'Löschen', { wo:'start:loeschen', menu:true })}</div>` + gross('sortieren', IC.sort, 'Sortieren und Filtern', o('start:sortieren', { menu:true })));
    if (ui.reiter === 'einfuegen') return gruppe('Diagramme', gross('dSaeule', IC.saeule, 'Säule', o('einfuegen:dSaeule', { menu:true, titel:'Säulen- oder Balkendiagramm einfügen' })) + gross('dLinie', IC.linie, 'Linie', o('einfuegen:dLinie', { menu:true, titel:'Liniendiagramm einfügen' })) + gross('dKreis', IC.kreis, 'Kreis', o('einfuegen:dKreis', { menu:true, titel:'Kreisdiagramm einfügen' }))) + gruppe('Symbole', gross('symbol', '<i class="x-om">Ω</i>', 'Symbol', o('einfuegen:symbol', { menu:true })));
    if (ui.reiter === 'seitenlayout') return gruppe('Seite einrichten', gross('ausrichtung', IC.quer, 'Ausrichtung', o('seitenlayout:ausrichtung', { menu:true }))) + gruppe('Blattoptionen', `<label class="x-haken" data-wo="seitenlayout:gitter"><input type="checkbox" data-cmd="gitter"${D.linien ? ' checked' : ''}> Gitternetzlinien anzeigen</label>`);
    if (ui.reiter === 'formeln') return gruppe('Funktionsbibliothek', gross('funktion', IC.fx, 'Funktion einfügen', o('formeln:funktion')) + summeKnopf('formeln')) + gruppe('Formelüberwachung', gross('formelnZeigen', IC.formeln, 'Formeln anzeigen', o('formeln:formelnZeigen')));
    if (ui.reiter === 'daten') return gruppe('Sortieren und Filtern', `<div class="b-stapel">${klein('sortAuf', IC.sortAuf, 'Von A bis Z sortieren', { nurIcon:true, wo:'daten:sortAuf', titel:'Von A bis Z / vom kleinsten zum grössten sortieren' })}${klein('sortAb', IC.sortAb, 'Von Z bis A sortieren', { nurIcon:true, wo:'daten:sortAb', titel:'Von Z bis A / vom grössten zum kleinsten sortieren' })}</div>` + gross('sortDialog', IC.sort, 'Sortieren', o('daten:sortDialog')));
    return gruppe('Diagrammlayouts', gross('element', IC.element, 'Diagrammelement hinzufügen', o('diagramm:element', { menu:true }))) + gruppe('Diagrammformatvorlagen', gross('farben', IC.farben, 'Farben ändern', o('diagramm:farben', { menu:true }))) + gruppe('Typ', gross('typ', IC.typ, 'Diagrammtyp ändern', o('diagramm:typ', { menu:true }))) + gruppe('Löschen', gross('diaWeg', IC.papierkorb, 'Diagramm löschen', o('diagramm:diaWeg')));
  }
  let bandAlt = '';
  function zustand(){ const h = bandHTML(); if (h !== bandAlt && !$('.pp-menue')){ bandAlt = h; const b = $('#band'), l = b.scrollLeft; b.innerHTML = h; b.scrollLeft = l; } }
  function renderBand(){ $$('.pp-reiter').forEach(b => b.classList.toggle('an', b.dataset.reiter === ui.reiter)); bandAlt = ''; zustand(); $('#band').scrollLeft = 0; }
  function kontext(oeffne){ const d = $('.pp-reiter[data-reiter="diagramm"]'), da = !!ui.dia; d.hidden = !da; if (da && oeffne && ui.reiter !== 'diagramm'){ ui.vorher = ui.reiter; ui.reiter = 'diagramm'; renderBand(); } else if (!da && ui.reiter === 'diagramm'){ ui.reiter = ui.vorher || 'start'; renderBand(); } }

  /* ---------- Befehle ---------- */
  const OFFEN = ['autosumme', 'einfuegen'];
  function befehl(cmd, k, w){
    if (cmd === 'zoomPlus' || cmd === 'zoomMinus'){ zoome(cmd === 'zoomPlus' ? .1 : -.1); return; }
    if (cmd === 'rueckgaengig') return schritt(verlauf.zurueck, verlauf.vor, 'Es gibt nichts rückgängig zu machen.'); if (cmd === 'wiederholen') return schritt(verlauf.vor, verlauf.zurueck, 'Es gibt nichts zu wiederholen.');
    if (B && !OFFEN.includes(cmd) && !uebernimm(0, 0)) return;
    if (B && cmd === 'einfuegen'){ return; }
    const st = stil(ui.a.z, ui.a.s), menue = (h, fn, kl) => oeffneMenue(k, h, w => { fn(w); if (!B && !$('.pp-dialog-hg') && !$('.x-diatitel')) fokus(); }, kl), zi = (w, t, i) => zeile(w, t, i);
    switch (cmd){
      case 'fett': schalte('b'); break; case 'kursiv': schalte('i'); break; case 'unterstrichen': schalte('u'); break;
      case 'groesser': case 'kleiner': { const g = st.gr || 11, L = E.GRADE; setze({ gr:cmd === 'groesser' ? L.find(x => x > g) || g : L.slice().reverse().find(x => x < g) || g }); break; }
      case 'fuellfarbe': setze({ fu:ui.fuell }); break; case 'schriftfarbe': setze({ fa:ui.farbe }); break;
      case 'fuellfarbeMenu': farbMenue(k, 'fuell', f => { if (f !== 'ohne') ui.fuell = f; setze({ fu:f === 'ohne' ? null : f }); fokus(); }); break;
      case 'schriftfarbeMenu': farbMenue(k, 'text', f => { if (f !== 'auto') ui.farbe = f; setze({ fa:f === 'auto' ? null : f }); fokus(); }); break;
      case 'rahmen': rahmen(ui.rahmen); break;
      case 'rahmenMenu': menue(zi('unten', 'Rahmenlinie unten') + zi('oben', 'Rahmenlinie oben') + '<hr>' + zi('ohne', 'Kein Rahmen') + zi('alle', 'Alle Rahmenlinien', IC.rahmen) + zi('aussen', 'Rahmenlinien aussen') + zi('dick', 'Dicke Rahmenlinien aussen'), a => { ui.rahmen = a; rahmen(a); }); break;
      case 'oben': setze({ v:'o' }); break; case 'mittig': setze({ v:'m' }); break; case 'unten': setze({ v:null }); break;
      case 'links': setze({ h:st.h === 'l' ? null : 'l' }); break; case 'zentriert': setze({ h:st.h === 'c' ? null : 'c' }); break; case 'rechts': setze({ h:st.h === 'r' ? null : 'r' }); break;
      case 'umbruch': schalte('um'); break; case 'verbinden': verbinde('mitte'); break;
      case 'verbindenMenu': menue(zi('mitte', 'Verbinden und zentrieren', IC.verbinden) + zi('zeilen', 'Zeilenweise verbinden') + zi('verbinden', 'Zellen verbinden') + zi('auf', 'Zellverbund aufheben'), verbinde); break;
      case 'chf': setze({ zf:klon(ZF.buch) }); break; case 'prozent': setze({ zf:klon(ZF.prozent) }); break; case 'tausender': setze({ zf:{ t:'z', n:2, k:1 } }); break; case 'dezPlus': dezimal(1); break; case 'dezMinus': dezimal(-1); break;
      case 'bedingt': menue('<p class="m-titel">Regeln zum Hervorheben von Zellen</p>' + zi('gt', 'Grösser als …') + zi('lt', 'Kleiner als …') + zi('eq', 'Gleich …') + '<hr>' + zi('balken', 'Datenbalken') + '<hr>' + zi('weg', 'Regeln löschen'), a => { if (a === 'balken') aendere(() => bereiche().forEach(b => D.bed.push({ b:bn(engster(b)), art:'balken' }))); else if (a === 'weg') aendere(() => { D.bed = D.bed.filter(x => { const q = ber(x.b); return !bereiche().some(b => q.z0 <= b.z1 && q.z1 >= b.z0 && q.s0 <= b.s1 && q.s1 >= b.s0); }); }); else bedDialog(a); }); break;
      case 'zEinfuegen': menue(zi('z', 'Blattzeilen einfügen') + zi('s', 'Blattspalten einfügen'), a => zeilenSpalten(a, true)); break; case 'zLoeschen': menue(zi('z', 'Blattzeilen löschen') + zi('s', 'Blattspalten löschen'), a => zeilenSpalten(a, false)); break;
      case 'zFormat': menue(zi('hoehe', 'Zeilenhöhe …') + zi('hAuto', 'Zeilenhöhe automatisch anpassen') + '<hr>' + zi('breite', 'Spaltenbreite …') + zi('bAuto', 'Spaltenbreite automatisch anpassen'), a => { if (a === 'hoehe' || a === 'breite') massDialog(a); else aendere(() => { const b = ui.b; if (a === 'hAuto') for (let z = b.z0; z <= b.z1; z++) delete D.zh[z]; else { for (let s = b.s0; s <= b.s1; s++) passeAn(s); D.flags.spaltenBreite = true; } }); }); break;
      case 'autosumme': autosumme(); break; case 'autosummeMenu': menue([['SUMME', 'Summe'], ['MITTELWERT', 'Mittelwert'], ['ANZAHL', 'Zahlen zählen'], ['MAX', 'Max.'], ['MIN', 'Min.']].map(([f, t]) => zi(f, t)).join('') + '<hr>' + zi('mehr', 'Weitere Funktionen …'), a => a === 'mehr' ? funktionDialog() : autosumme(a)); break;
      case 'loeschen': menue(zi('alle', 'Alle löschen') + zi('formate', 'Formate löschen') + zi('inhalte', 'Inhalte löschen'), a => { if (a === 'inhalte') befehl('inhaltWeg'); else aendere(() => { jedeGewaehlte((z, s) => { const n = nam(z, s), c = D.z[n]; if (!c) return; if (a === 'alle') delete D.z[n]; else { delete c.st; putze(n); } }); const b = ui.b; D.mg = D.mg.filter(m => { const q = ber(m); return !(q.z0 >= b.z0 && q.z1 <= b.z1 && q.s0 >= b.s0 && q.s1 <= b.s1); }); }); }); break;
      case 'inhaltWeg': if (ui.dia) return befehl('diaWeg'); aendere(() => { jedeGewaehlte((z, s) => { const n = nam(z, s), c = D.z[n]; if (!c) return; delete c.n; delete c.x; delete c.f; putze(n); }); D.flags.geloescht = true; }); break;
      case 'sortieren': { const t = typeof wert(ui.a.z, ui.a.s) === 'number'; menue(zi('auf', t ? 'Nach Grösse sortieren (aufsteigend)' : 'Von A bis Z sortieren', IC.sortAuf) + zi('ab', t ? 'Nach Grösse sortieren (absteigend)' : 'Von Z bis A sortieren', IC.sortAb) + zi('dialog', 'Benutzerdefiniertes Sortieren …', IC.sort), a => a === 'dialog' ? sortDialog() : sortSchnell(a === 'ab')); break; }
      case 'sortAuf': sortSchnell(false); break; case 'sortAb': sortSchnell(true); break; case 'sortDialog': sortDialog(); break;
      case 'kopieren': case 'ausschneiden': { const t = kopiere(cmd === 'ausschneiden'); D.flags.kopiert = true; if (t && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(() => {}); hinweis(cmd === 'kopieren' ? 'Kopiert. Tippe auf eine andere Zelle und dann auf «Einfügen».' : 'Ausgeschnitten. Tippe auf eine andere Zelle und dann auf «Einfügen».'); break; }
      case 'einfuegen': if (ui.clip) einfuegen(null); else if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(t => t ? einfuegen(t) : hinweis('Kopiere zuerst etwas.')).catch(() => hinweis('Kopiere zuerst etwas. Von ausserhalb geht es mit Strg + V.')); else hinweis('Kopiere zuerst etwas.'); break;
      case 'dSaeule': menue(zi('saeule', '2D-Säule: Gruppierte Säulen', IC.saeule) + zi('balken', '2D-Balken: Gruppierte Balken', IC.balken), diagramm); break; case 'dLinie': menue(zi('linie', '2D-Linie', IC.linie), diagramm); break; case 'dKreis': menue(zi('kreis', '2D-Kreis', IC.kreis), diagramm); break;
      case 'symbol': menue(`<div class="x-symbole">${E.SYMBOLE.map(z => `<button type="button" data-w="${z}">${z}</button>`).join('')}</div>`, z => { const c = zelle(ui.a.z, ui.a.s), a = c && c.f === undefined ? roh(ui.a.z, ui.a.s) : ''; aendere(() => setzeText(ui.a.z, ui.a.s, a + z)); }); break;
      case 'ausrichtung': menue(zi('hoch', 'Hochformat' + (D.quer ? '' : ' ✓')) + zi('quer', 'Querformat' + (D.quer ? ' ✓' : '')), a => { aendere(() => { D.quer = a === 'quer'; }); hinweis(D.quer ? 'Beim Drucken liegt das Blatt jetzt quer.' : 'Beim Drucken steht das Blatt jetzt hoch.'); }); break;
      case 'funktion': funktionDialog(); break; case 'formelnZeigen': ui.formelnZeigen = !ui.formelnZeigen; D.flags.formelnGezeigt = true; zeichne(); hinweis(ui.formelnZeigen ? 'Jetzt siehst du die Formeln. Nochmals tippen zeigt wieder die Resultate.' : 'Jetzt siehst du wieder die Resultate.'); anl.spaeterPruefen(); break;
      case 'element': { const d = dia(); if (!d) return; const l = XD.legende(d, XD.daten(d, wert)); menue(zi('titel', 'Diagrammtitel: Über Diagramm') + zi('titelOhne', 'Diagrammtitel: Ohne') + '<hr>' + zi('werte', 'Datenbeschriftungen' + (d.werte ? ': Ohne' : ': einblenden')) + zi('leg', 'Legende' + (l ? ': Ohne' : ': Unten')), a => { if (a === 'titel'){ titelSchreiben(); return; } mitDia(x => { if (a === 'titelOhne') x.titel = null; else if (a === 'werte') x.werte = !x.werte; else x.leg = !l; }); }); break; }
      case 'farben': menue(XD.FARBEN.map((f, i) => `<button type="button" class="m-zeile" data-w="${i}"><span class="x-farbreihe">${f.f.slice(0, 6).map(c => `<i style="background:#${c}"></i>`).join('')}</span>${f.n}</button>`).join(''), i => mitDia(d => { d.farben = +i; D.flags.diaFarben = true; })); break;
      case 'typ': menue(Object.keys(XD.TYPEN).map(t => zi(t, XD.TYPEN[t], IC[t])).join(''), t => mitDia(d => { d.typ = t; })); break;
      case 'diaWeg': if (ui.dia) aendere(() => { D.dia = D.dia.filter(d => d.id !== ui.dia); ui.dia = null; }); kontext(); zeichneDia(); auswahlZeichnen(); fokus(); break;
    }
  }
  function zoome(d){ ui.zoom = Math.round(Math.max(.7, Math.min(1.9, ui.zoom + d)) * 100) / 100; ui.s = ui.zoom; zeichne(); speichern(); }
  function massDialog(a){
    const h = dialog(a === 'hoehe' ? 'Zeilenhöhe' : 'Spaltenbreite', `<div class="x-sort"><label>${a === 'hoehe' ? 'Zeilenhöhe' : 'Spaltenbreite'}<input type="text" inputmode="decimal" data-f="w" value="${a === 'hoehe' ? XF.rund(grundHoehe(ui.a.z) * .75) : ((breite(ui.a.s) - 5) / 7).toFixed(2).replace(/\.?0+$/, '')}"></label></div><p class="d-leise">${a === 'hoehe' ? 'Üblich sind 15. Probiere zum Beispiel 25.' : 'Üblich sind etwa 11. Probiere zum Beispiel 20.'}</p><div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="ok">OK</button><button type="button" class="d-knopf" data-d="ab">Abbrechen</button></div>`), i = $('[data-f="w"]', h); i.focus(); i.select();
    const ok = () => { const n = parseFloat(i.value.replace(',', '.')); if (!(n > 0)){ i.focus(); return; } schliesseDialog(); aendere(() => { const b = ui.b; if (a === 'hoehe') for (let z = b.z0; z <= b.z1; z++) D.zh[z] = Math.max(8, Math.min(400, Math.round(n / .75))); else for (let s = b.s0; s <= b.s1; s++) D.sb[s] = Math.max(12, Math.min(600, Math.round(n * 7 + 5))); D.flags[a === 'hoehe' ? 'zeilenHoehe' : 'spaltenBreite'] = true; }); fokus(); };
    i.onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); ok(); } }; $('[data-d="ok"]', h).onclick = ok; $('[data-d="ab"]', h).onclick = () => { schliesseDialog(); fokus(); };
  }
  function funktionDialog(){
    let w = null; const N = Object.keys(XF.FUNKTIONEN).sort((a, b) => (E.WICHTIG.includes(b) - E.WICHTIG.includes(a)) || (E.WICHTIG.includes(a) ? E.WICHTIG.indexOf(a) - E.WICHTIG.indexOf(b) : a.localeCompare(b)));
    const h = dialog('Funktion einfügen', `<div class="x-funk">${N.map(n => `<button type="button" data-n="${n}"><b>${n}</b><span>${esc(XF.FUNKTIONEN[n][2])}</span></button>`).join('')}</div><div class="d-fuss"><span class="d-leise">Funktion antippen, dann OK.</span><button type="button" class="d-knopf haupt" data-d="ok" disabled>OK</button><button type="button" class="d-knopf" data-d="ab">Abbrechen</button></div>`);
    const los = () => { schliesseDialog(); starte(true, false, `=${w}(`); F().setSelectionRange(w.length + 2, w.length + 2); vorschlaege(); }; $('.x-funk', h).onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; w = b.dataset.n; $$('.x-funk button', h).forEach(x => x.classList.toggle('an', x === b)); $('[data-d="ok"]', h).disabled = false; }; $('.x-funk', h).ondblclick = () => { if (w) los(); }; $('[data-d="ok"]', h).onclick = los; $('[data-d="ab"]', h).onclick = () => { schliesseDialog(); fokus(); };
  }
  function rechtsklick(e){
    e.preventDefault(); if (B || e.target.closest('[data-dia]')) return; const z = zelleBei(e), b = ui.b, kopf = e.target.closest('#x-ks > div, #x-kz > div'); if (!kopf && !(z.z >= b.z0 && z.z <= b.z1 && z.s >= b.s0 && z.s <= b.s1)) waehle(z); if (kopf){ const v = kopf.dataset.s !== undefined ? 's' : 'z', i = +kopf.dataset[v]; if (!(b[v + '0'] <= i && b[v + '1'] >= i)) kopfWahl(v, i, i); }
    const nz = !kopf || kopf.dataset.z !== undefined, ns = !kopf || kopf.dataset.s !== undefined;
    oeffneMenue({ x:e.clientX, y:e.clientY }, zeile('ausschneiden', 'Ausschneiden', ICON.ausschneiden) + zeile('kopieren', 'Kopieren', ICON.kopieren) + zeile('einfuegen', 'Einfügen', ICON.einfuegen) + '<hr>' + (nz ? zeile('zn', 'Blattzeile einfügen') + zeile('zw', 'Blattzeile löschen') : '') + (ns ? zeile('sn', 'Blattspalte einfügen') + zeile('sw', 'Blattspalte löschen') : '') + '<hr>' + zeile('inhaltWeg', 'Inhalte löschen'), w => { if (/^[zs][nw]$/.test(w)) zeilenSpalten(w[0], w[1] === 'n'); else befehl(w); fokus(); });
  }

  /* ---------- Datei ---------- */
  const titelVon = () => { const p = E.PROJEKTE.find(x => x.id === ui.dok); if (p) return p.titel; const c = wert(0, 0); return typeof c === 'string' ? c : ''; };
  const dateiname = () => U.dateiName(titelVon(), 'Meine Tabelle') + '.xlsx';
  function dateiZu(){ const d = $('.pp-datei'); if (d) d.remove(); }
  function dateiAnsicht(seite){
    if (B) uebernimm(0, 0, true); schliesseMenue(); seite = seite || 'herunterladen'; let d = $('.pp-datei'); if (!d){ d = document.createElement('div'); d.className = 'pp-datei'; $('#pp').appendChild(d); }
    const inhalt = seite === 'neu' ? `<h2>Neu</h2><p>Möchtest du diese Tabelle leeren und neu beginnen? Was jetzt darin steht, wird gelöscht.</p><p class="leise">Tipp: Lade sie vorher herunter, wenn du sie noch brauchst.</p><button type="button" class="d-gross" data-dd="leeren">${ICON.neu}<span>Leere Arbeitsmappe</span></button>`
      : `<h2>Herunterladen</h2><p>Speichere deine Tabelle als <b>Excel-Datei</b>. Dann kannst du im echten Excel weiterarbeiten. Formeln und Diagramme funktionieren dort auch.</p><button type="button" class="d-gross" id="dl-knopf" data-dd="laden">${ICON.herunterladen}<span>Als Excel-Datei herunterladen</span></button>
         <ol class="d-schritte"><li>Die Datei <b>${esc(dateiname())}</b> landet im Ordner <b>Downloads</b>.</li><li>Tippe sie an. Sie öffnet sich im echten Excel.</li><li>Oben ein gelber Balken <b>«Geschützte Ansicht»</b>? Tippe auf <b>«Bearbeitung aktivieren»</b>.</li><li>Im echten Excel: <b>Datei → Speichern unter</b> und in deinem Ordner speichern.</li></ol><p class="leise">Im Übungsraum bleibt deine Tabelle nur auf diesem Gerät gespeichert.</p>`;
    d.innerHTML = `<nav class="dd-nav"><button type="button" data-dd="zurueck" class="dd-zurueck">${ICON.pfeilZurueck}<span>Zurück</span></button><button type="button" data-dd="herunterladen" class="${seite !== 'neu' ? 'an' : ''}">Herunterladen</button><button type="button" data-dd="neu" class="${seite === 'neu' ? 'an' : ''}">Neu</button></nav><div class="dd-inhalt">${inhalt}</div>`;
    d.onclick = e => { const b = e.target.closest('[data-dd]'); if (!b) return; const w = b.dataset.dd; if (w === 'zurueck'){ dateiZu(); fokus(); } else if (w === 'herunterladen' || w === 'neu') dateiAnsicht(w); else if (w === 'laden') herunterladen(); else if (w === 'leeren') frage('Wirklich alles löschen und neu beginnen?', 'Ja, neu beginnen', 'Abbrechen', () => { dateiZu(); neuBeginnen(ui.dok); anl.zeichne(); }); };
  }
  const daten = () => ({ D, wert, zeigt, breite, hoehe:grundHoehe, MG });
  async function herunterladen(){
    try { const blob = await E.exportiere(daten(), titelVon() || 'Meine Tabelle'); U.ladeHerunter(blob, dateiname()); window.__letzteDatei = blob; D.flags.heruntergeladen = true; speichern(); anl.spaeterPruefen(); hinweis(`Gespeichert als «${dateiname()}» im Ordner Downloads.`, 5000); }
    catch (e) { console.error(e); hinweis('Das Herunterladen hat nicht geklappt. Versuche es noch einmal.', 5000); }
  }

  /* =====================================================================
     WAS DIE AUFTRÄGE PRÜFEN KÖNNEN, WAS DIE HILFE ZEIGEN KANN
     ===================================================================== */
  const norm = t => String(t == null ? '' : t).toLowerCase().replace(/[«»"'’!?.,:;]/g, '').replace(/ß/g, 'ss').replace(/[–—]/g, '-').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim(), eng = t => norm(t).replace(/[\s-]/g, '');
  function helfer(){
    const c = k => { const p = ort(k); return D.z[nam(p.z, p.s)]; }, w = k => { const p = ort(k), m = verbund(p.z, p.s); return m ? wert(m.z0, m.s0) : wert(p.z, p.s); }, st = k => (c(k) || {}).st || {}, liste = b => { const L = [], q = ber(b); jede(q, (z, s) => L.push(nam(z, s))); return L; };
    const H = {
      w, st, liste, norm, zahl:k => typeof w(k) === 'number', text:k => typeof w(k) === 'string' ? w(k) : '', zeigt:k => { const p = ort(k); return zeigt(p.z, p.s); }, leer:k => { const v = w(k); return v == null || v === ''; }, formel:k => (c(k) || {}).f || '', istFormel:k => !!(c(k) || {}).f && !XF.istFehler(w(k)),
      ist:(k, t) => typeof t === 'number' ? w(k) === t : typeof w(k) !== 'object' && eng(w(k)) === eng(t), gleich:(k, f) => ((c(k) || {}).f || '').replace(/[\s$]/g, '').toUpperCase() === f.replace(/[\s$]/g, '').toUpperCase(),
      aktiv:() => ui.dia ? '' : nam(ui.a.z, ui.a.s), wahl:() => ui.dia ? '' : bereiche().map(bn).sort().join('+'), gewaehlt:b => !ui.dia && bereiche().map(bn).sort().join('+') === b.split('+').sort().join('+'), mehrere:() => !ui.dia && !einzeln(ui.b), bearb:() => B ? nam(B.z, B.s) : '', eingabe:() => B ? B.el.value.replace(/\s/g, '').toUpperCase() : '',
      alle:(b, fn) => liste(b).every(k => fn(k)), anzahl:(b, fn) => liste(b).filter(k => fn(k)).length, zellen:() => Object.keys(D.z).filter(k => hatInhalt(D.z[k])), formeln:() => Object.keys(D.z).filter(k => D.z[k].f !== undefined).map(k => ({ k, f:D.z[k].f.toUpperCase(), w:w(k), ok:!XF.istFehler(w(k)) })),
      rahmen:k => { const r = st(k).rl || {}, p = ort(k), n = (z, s, x) => z >= 0 && s >= 0 && !!(stil(z, s).rl || {})[x]; return !!((r.l || n(p.z, p.s - 1, 'r')) && (r.r || n(p.z, p.s + 1, 'l')) && (r.o || n(p.z - 1, p.s, 'u')) && (r.u || n(p.z + 1, p.s, 'o'))); }, verbunden:k => { const p = ort(k), m = verbund(p.z, p.s); return m ? bn(m) : ''; },
      breite:s => breite(XF.nummer(s)), hoehe:z => grundHoehe(z - 1), passt:s => { const i = XF.nummer(s); let b = 0; for (let z = 0; z < NZ; z++){ const q = zelle(z, i); if (hatInhalt(q) && !verbund(z, i) && !(q.st || {}).um) b = Math.max(b, textBreite(zeigt(z, i), q.st || {})); } return breite(i) >= b + 3; }, dias:() => D.dia.map(d => Object.assign({ daten:XD.daten(d, wert), t:XD.titel(d, XD.daten(d, wert)) }, d)), dia:() => { const d = dia(); return d ? Object.assign({ daten:XD.daten(d, wert), t:XD.titel(d, XD.daten(d, wert)) }, d) : null; }, titelOffen:() => !!$('.x-diatitel'), bed:() => D.bed.map(x => x), quer:() => D.quer, linien:() => D.linien, flag:n => D.flags[n], merken:(n, v) => { D.flags[n] = v; }, spalteVon:(z, t) => { for (let s = 0; s < NS; s++) if (norm(wert(z - 1, s)) === norm(t)) return XF.spalte(s); return null; },
      zeileVon:(sp, t) => { const s = XF.nummer(sp); for (let z = 1; z < NZ; z++) if (eng(wert(z, s)) === eng(t)) return z + 1; return null; },
      /* Zeilen einer Liste: ab Zeile z, solange in Spalte s etwas steht (ohne Total) */
      reihe:(k, stopp) => { const p = ort(k), L = []; for (let z = p.z; z < NZ && voll(z, p.s); z++){ if (/^(total|summe|durchschnitt|mittelwert)/i.test(String(wert(z, p.s)).trim())) break; L.push(z + 1); } return L; }
    };
    return H;
  }
  const rechteck = (l, t, w, h) => ({ left:l, top:t, width:w, height:h });
  function feldRechteck(b){ const g = $('#x-gitter').getBoundingClientRect(), q = kasten(b), v = $('#x-buehne').getBoundingClientRect(), l = Math.max(g.left + q.l, v.left + KB), t = Math.max(g.top + q.t, v.top + KH), r = Math.min(g.left + q.l + q.w, v.right), u = Math.min(g.top + q.t + q.h, v.bottom); return r > l && u > t ? rechteck(l, t, r - l, u - t) : null; }
  function ziel(z){
    let m; if ((m = /^zelle:([A-Z]+\d+)$/.exec(z)) || (m = /^bereich:([A-Z]+\d+:[A-Z]+\d+)$/.exec(z))) return feldRechteck(ber(m[1]));
    if (z === 'kaestchen'){ const k = $('#x-kaestchen'); if (!k) return null; const r = k.getBoundingClientRect(); return rechteck(r.left - 4, r.top - 4, r.width + 8, r.height + 8); }
    if ((m = /^spalte:([A-Z]+)$/.exec(z))) return $(`#x-ks [data-s="${XF.nummer(m[1])}"]`); if ((m = /^zeile:(\d+)$/.exec(z))) return $(`#x-kz [data-z="${m[1] - 1}"]`);
    if ((m = /^rand:([A-Z]+)$/.exec(z))){ const r = $(`#x-ks [data-s="${XF.nummer(m[1])}"]`).getBoundingClientRect(); return rechteck(r.right - 9, r.top, 18, r.height); }
    if ((m = /^zrand:(\d+)$/.exec(z))){ const r = $(`#x-kz [data-z="${m[1] - 1}"]`).getBoundingClientRect(); return rechteck(r.left, r.bottom - 7, r.width, 14); }
    if (z === 'name') return $('#x-name'); if (z === 'leiste') return $('#x-leiste'); if (z === 'haken') return $('#x-haken'); if (z === 'vor') return $('#x-vor'); if (z === 'summe') return $('#x-summe'); if (z === 'blatt') return $('#x-buehne');
    if ((m = /^dianr:(\d+)$/.exec(z))) return $$('.x-dia')[+m[1]] || null;
    if ((m = /^frei:(\d+),(\d+),(\d+)$/.exec(z))){                              // freier Platz: rechts daneben oder darunter
      const d = D.dia[+m[1]], g = $('#x-gitter').getBoundingClientRect(), v = $('#x-buehne').getBoundingClientRect(), w = px(d.w), h = px(d.h), b = block(ui.a.z, ui.a.s), re = Math.max(+m[2], XS[b.s1 + 1]) + 24, un = Math.max(+m[3], YS[b.z1 + 1]) + 24; let x = g.left + re + w / 2, y = g.top + px(d.y) + h / 2;
      if (x > v.right - 30){ if (g.top + un + h / 2 < v.bottom - 20){ x = g.left + px(d.x) + w / 2; y = g.top + un + h / 2; } else { x = Math.min(x, v.right - 20); } } return rechteck(x - 5, y - 5, 10, 10);
    }
    if (z === 'diaplatz'){                                                       // guter Platz fürs gewählte Diagramm: neben oder unter den Zahlen, im sichtbaren Teil
      const q = ziel('dia'); if (!q) return null; const r = q.getBoundingClientRect(), g = $('#x-gitter').getBoundingClientRect(), v = $('#x-buehne').getBoundingClientRect(), O = Object.keys(D.z).map(ort), L = O.map(o => kasten({ z0:o.z, z1:o.z, s0:o.s, s1:o.s }));
      const re = Math.max(0, ...L.map(k => k.l + k.w)), un = Math.max(0, ...L.map(k => k.t + k.h)), mx = r.left + r.width / 2, my = r.top + r.height / 2;
      const deckt = (dx, dy) => L.filter(k => k.l < r.right - g.left + dx - 4 && k.l + k.w > r.left - g.left + dx + 4 && k.t < r.bottom - g.top + dy - 4 && k.t + k.h > r.top - g.top + dy + 4).length;
      const W = [[g.left + re + 14 - r.left, 0], [0, g.top + un + 14 - r.top], [45, 25], [45, -25], [-45, 25], [-45, -25]].filter(([dx, dy]) => Math.hypot(dx, dy) > 24 && mx + dx > v.left + 50 && mx + dx < v.right - 14 && my + dy > v.top + 34 && my + dy < v.bottom - 14).sort((a, b) => deckt(...a) - deckt(...b))[0] || [-30, 0];
      return rechteck(mx + W[0] - 5, my + W[1] - 5, 10, 10);
    }
    if (z === 'dia') return $('.x-dia.an') || $$('.x-dia').pop() || null; if (z === 'diatitel') return $('.x-diatitel') || $('.x-dia.an .xd-titel') || $$('.xd-titel').pop() || null; return null;
  }
  /* Liegt ein Diagramm über der Zelle, die als Nächstes dran ist? Dann zuerst zur Seite ziehen */
  function hindernis(z){
    const m = /^(?:zelle|bereich):([A-Z]+\d+(?::[A-Z]+\d+)?)$/.exec(z || ''); if (!m || !D.dia.length) return null; const q = kasten(ber(m[1])), i = D.dia.findIndex(d => px(d.x) < q.l + q.w - 6 && px(d.x + d.w) > q.l + 6 && px(d.y) < q.t + q.h - 4 && px(d.y + d.h) > q.t + 4); if (i < 0) return null;
    return { z:'dianr:' + i, zug:['dianr:' + i, 'frei:' + i + ',' + Math.round(q.l + q.w) + ',' + Math.round(q.t + q.h)], t:'Hier ist ein Diagramm im Weg. Drücke darauf und ziehe es zur Seite.' };
  }
  /* Passt der ganze Weg (von … bis …) nicht ins Fenster? Dann die Ansicht verkleinern, damit man beide Enden sieht */
  function passend(L){
    const Q = L.map(z => z === 'kaestchen' ? kasten(ui.b) : (/^(?:zelle|bereich):/.test(z) ? kasten(ber(z.split(':').slice(1).join(':'))) : null)).filter(Boolean); if (!Q.length) return;
    const b = $('#x-buehne'), w = Math.max(...Q.map(q => q.l + q.w)) - Math.min(...Q.map(q => q.l)), h = Math.max(...Q.map(q => q.t + q.h)) - Math.min(...Q.map(q => q.t)), f = Math.min((b.clientWidth - KB - 6) / w, (b.clientHeight - KH - 6) / h); if (f >= 1 || ui.zoom <= .7) return;
    zoome(Math.max(.7, Math.floor(ui.zoom * f * 20) / 20) - ui.zoom);
  }
  function vorbereiten(z, s){ if (s && s.zug || /^bereich:/.test(z || '')) passend([z].concat(s && s.zug || [])); const m = /^(?:zelle|bereich):([A-Z]+\d+)(?::([A-Z]+\d+))?$/.exec(z || ''); if (m){ const a = ort(m[1]), b = m[2] ? ort(m[2]) : a; sichtbar(b.z, b.s); sichtbar(a.z, a.s); } else if (z === 'kaestchen') sichtbar(ui.b.z1, ui.b.s1); else if (/^(spalte|rand):/.test(z || '')) sichtbar(ui.a.z, XF.nummer(z.split(':')[1])); else if (/^zeile:/.test(z || '')) sichtbar(+z.split(':')[1] - 1, ui.a.s); else if (z === 'dia' || z === 'diatitel'){ const d = ziel('dia'); if (d) d.scrollIntoView({ block:'nearest', inline:'nearest' }); } }

  /* ---------- Anzeige ---------- */
  function zeigeDok(){ ui.s = ui.zoom; neuRechnen(); $('#x-buehne').scrollTo(0, 0); kontext(); zeichne(); renderBand(); }
  function willkommen(){
    const h = dialog('Willkommen im Excel-Übungsraum!', `<div class="d-willk"><p>Hier sieht fast alles aus wie im <b>echten Excel</b>: oben das Menüband, darunter die Tabelle mit vielen Zellen.</p>
      <p><b>Rechts</b> steht, was du tun sollst. In den <b>Etappen</b> lernst du, wie Excel funktioniert und für dich rechnet. Danach machst du <b>Projekte</b>: zum Beispiel deinen Stundenplan oder den Einkauf fürs Klassenlager.</p>
      <p>Weisst du nicht weiter? Tippe auf <b class="d-hilfe">? Hilfe</b>. Dann zeigt dir der Übungsraum Schritt für Schritt, wo du tippen musst.</p></div>
      <div class="d-fuss"><span class="d-leise">Alles bleibt nur auf diesem Gerät.</span><button type="button" class="d-knopf haupt" data-d="los">Los geht's</button></div>`, 'willk');
    const zu = () => { ui.willkommen = false; speichern(); schliesseDialog(); fokus(); }; $('[data-d="los"]', h).onclick = () => { zu(); setTimeout(() => anl.hilfe(), 250); }; $('[data-d="zu"]', h).onclick = zu;
  }
  function aufbau(){
    const pp = $('#pp');
    pp.innerHTML = `
      <div class="pp-reiterzeile" role="tablist">
        <div class="pp-schnell"><button type="button" data-cmd="rueckgaengig" title="Rückgängig (Strg + Z)">${ICON.rueck}</button><button type="button" data-cmd="wiederholen" title="Wiederholen (Strg + Y)">${ICON.vor}</button></div>
        ${REITER.map(([id, n]) => `<button type="button" class="pp-reiter${id === 'diagramm' ? ' kontext' : ''}" role="tab" data-reiter="${id}"${id === 'diagramm' ? ' hidden' : ''}>${n}</button>`).join('')}
        <span class="pp-dokname" id="dokname"></span>
        <button type="button" class="pp-anl-auf">${ICON.zeig}<span>Anleitung</span></button>
        <button type="button" class="pp-hilfe" title="Zeigt dir Schritt für Schritt, wo du tippen musst"><i>?</i>Hilfe</button>
      </div>
      <div class="pp-band" id="band"></div>
      <div class="pp-arbeit">
        <div class="x-mitte">
          <div class="x-formel"><input id="x-name" title="Namenfeld" aria-label="Namenfeld" autocomplete="off" spellcheck="false" maxlength="9"><button type="button" id="x-kreuz" title="Abbrechen (Esc)">✕</button><button type="button" id="x-haken" title="Eingeben (↵)">✓</button><button type="button" id="x-fx" title="Funktion einfügen">fx</button><input id="x-leiste" title="Bearbeitungsleiste" aria-label="Bearbeitungsleiste" autocomplete="off" spellcheck="false"></div>
          <div class="x-buehne" id="x-buehne" tabindex="-1">
            <div class="x-ecke" title="Alles markieren"></div><div class="x-ks"><div id="x-ks"></div></div><div class="x-kz"><div id="x-kz"></div></div>
            <div id="x-gitter"><div id="x-linien"></div><div id="x-fuell"></div><div id="x-rahmen"></div><div id="x-text"></div><div id="x-wahl"></div><textarea id="x-feld" rows="1" aria-label="Zelle" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea><div id="x-dia"></div></div>
          </div>
          <div class="x-blaetter"><span class="an">Tabelle1</span></div>
          <div class="pp-hinweis" id="hinweis" role="status"></div>
        </div>
        <aside class="pp-anleitung" id="anleitung" aria-label="Anleitung"></aside>
      </div>
      <div class="pp-status"><span id="x-modus">Bereit</span><span id="status-gesp">Auf diesem Gerät gespeichert ✓</span><span class="pp-flex"></span><span id="x-summe"></span><span class="w-zoom"><button type="button" data-cmd="zoomMinus" title="Verkleinern">−</button><span id="zoom">100 %</span><button type="button" data-cmd="zoomPlus" title="Vergrössern">+</button></span></div>`;
    const KN = '.pp-reiterzeile button, .pp-band button, .pp-menue button, .w-zoom button, .x-formel button';
    pp.addEventListener('pointerdown', e => { if (e.target.closest(KN)) e.preventDefault(); if (!e.target.closest('.pp-menue') && !e.target.closest('.pp-band')) schliesseMenue(); }, true);
    pp.addEventListener('mousedown', e => { if (e.target.closest(KN)) e.preventDefault(); }, true);
    $('.pp-reiterzeile').addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r){ schliesseMenue(); if (r.dataset.reiter === 'datei'){ dateiAnsicht(); return; } ui.reiter = r.dataset.reiter; renderBand(); return; } const c = e.target.closest('[data-cmd]'); if (c) befehl(c.dataset.cmd, c); });
    $('#band').addEventListener('click', e => { const c = e.target.closest('button[data-cmd]'); if (!c || c.disabled) return; const offen = $('.pp-menue'), war = offen && offen.dataset.von === c.dataset.cmd; schliesseMenue(); if (war) return; befehl(c.dataset.cmd, c); const m = $('.pp-menue'); if (m) m.dataset.von = c.dataset.cmd; });
    $('.w-zoom').addEventListener('click', e => { const c = e.target.closest('[data-cmd]'); if (c) befehl(c.dataset.cmd, c); });
    $('#band').addEventListener('change', e => { const s = e.target.closest('[data-cmd]'); if (!s) return; const v = s.value; s.blur(); switch (s.dataset.cmd){ case 'schriftart': setze({ art:v === 'Calibri' ? null : v }); break; case 'schriftgrad': setze({ gr:+v === 11 ? null : +v }); break; case 'zahlenformat': setze({ zf:ZF[v] ? klon(ZF[v]) : null }); break; case 'gitter': aendere(() => { D.linien = s.checked; }); break; } fokus(); });
    /* Bearbeitungsleiste und Namenfeld */
    const f = F(), l = L(), n = $('#x-name'); let neuImNamenfeld = false;
    f.addEventListener('input', () => { if (!B){ const t = f.value; if (ui.dia){ f.value = ''; return; } if (!t) return; starte(true, false, t); } else schreibt(f); });
    f.addEventListener('compositionstart', () => { if (!B && !ui.dia) starte(true, false, ''); });
    l.addEventListener('focus', () => { if (ui.dia){ fokus(); return; } if (!B){ starte(false, true); } B.el = l; B.neu = false; auswahlZeichnen(); }); l.addEventListener('input', () => schreibt(l)); f.addEventListener('focus', () => { if (B) B.el = f; });
    ['click', 'keyup'].forEach(t => [f, l].forEach(x => x.addEventListener(t, e => { if (B && B.punkt && (t === 'click' || /^(Arrow(Left|Right)|Home|End)$/.test(e.key)) && x.selectionStart !== B.punkt.bis) B.punkt = null; if (B && (t === 'click' || e.key.startsWith('Arrow'))) vorschlaege(); })));
    n.addEventListener('focus', () => { if (B) uebernimm(0, 0, true); neuImNamenfeld = true; setTimeout(() => n.select(), 0); }); n.addEventListener('click', () => { if (neuImNamenfeld) n.select(); neuImNamenfeld = false; }); n.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter'){ e.preventDefault(); const b = ber(n.value.trim().toUpperCase()); if (b && b.z1 < NZ && b.s1 < NS){ D.flags.namenfeld = n.value.trim().toUpperCase(); waehle({ z:b.z0, s:b.s0 }, { z:b.z1, s:b.s1 }); sichtbar(b.z0, b.s0); } else hinweis('Schreibe zuerst den Buchstaben, dann die Zahl. Zum Beispiel: B20', 4500); fokus(); auswahlZeichnen(); } if (e.key === 'Escape'){ fokus(); auswahlZeichnen(); } }); n.addEventListener('blur', () => auswahlZeichnen());
    $('#x-haken').onclick = () => uebernimm(0, 0); $('#x-kreuz').onclick = abbrechen; $('#x-fx').onclick = () => { if (B && !uebernimm(0, 0)) return; funktionDialog(); };
    /* Tabelle */
    const b = $('#x-buehne'); b.addEventListener('pointerdown', runter); b.addEventListener('pointermove', bewegen); b.addEventListener('pointerup', hoch); b.addEventListener('pointercancel', hoch); b.addEventListener('dblclick', doppelt); b.addEventListener('contextmenu', rechtsklick); b.addEventListener('mousedown', e => { if (e.target !== F() || !B) if (!e.target.closest('.x-diatitel')) e.preventDefault(); });
    b.addEventListener('scroll', () => { if (B) vorschlaege(); });
    document.addEventListener('keydown', taste);
    document.addEventListener('copy', e => kopierEreignis(e, false)); document.addEventListener('cut', e => kopierEreignis(e, true)); document.addEventListener('paste', e => { const a = document.activeElement; if (B || (a && a !== F() && a !== document.body)) return; e.preventDefault(); const t = e.clipboardData ? e.clipboardData.getData('text/plain') : ''; if (!t && !ui.clip){ if (e.clipboardData && e.clipboardData.files.length) hinweis('Bilder kannst du hier nicht einfügen, nur Text und Zahlen.'); return; } einfuegen(t || null); });
    addEventListener('pagehide', () => { if (B) uebernimm(0, 0, true); schreiben(); });
    anl = U.anleitung({ app:'Excel', ding:'Blatt', ui, daten:E, erledigt:() => erledigt, helfer, speichern, ziel, vorbereiten, hindernis, reiter:() => ui.reiter, dokument, neuBeginnen, herunterladen:() => dateiAnsicht(), dateiZu, groesse:() => { if (!B && !$('.pp-dialog-hg')) zustand(); },
      check:{ kurz:'Tabellen-Check', titel:'Ist deine Tabelle gut?', pruefungen:() => E.pruefungen(helfer()), tipps:E.TIPPS } });
  }

  U.start({ speicher:SPEICHER, los(){
    laden(); if (!lies(SPEICHER)) ui.zoom = innerWidth > 1380 && innerHeight > 820 ? 1.15 : 1; aufbau(); zeigeDok(); anl.zeichne(); if (ui.willkommen) willkommen(); else fokus(); anl.pruefe(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { UH.clear(); if (!B) zeichne(); });
  } });

  /* Für Tests */
  window.__x = { get D(){ return D; }, ui, helfer, befehl, erledigt:() => [...erledigt], anl:() => anl, dokument, wert, setzeText:(k, t) => { const p = ort(k); aendere(() => setzeText(p.z, p.s, t)); }, waehle, exportiere:() => E.exportiere(daten(), titelVon()), ziel, daten, rect:k => ziel((/:/.test(k) ? 'bereich:' : 'zelle:') + k) };
})();
