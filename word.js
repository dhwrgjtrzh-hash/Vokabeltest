/* =====================================================================
   Word-Übungsraum (Lernportal › Medien und Informatik) – 29.12.2026

   Aufbau wie der PowerPoint-Übungsraum: oben das Menüband wie im echten Word, in der Mitte das Blatt (A4, Masse in Punkten),
   rechts die Anleitung mit Etappen, Projekten und Nachschlagen (uebungsraum.js).
   Die Etappen und jedes Projekt haben ein eigenes Dokument. Am Schluss laden die Kinder es als echte Word-Datei herunter.

   Datenschutz: Es wird nichts verschickt. Alles bleibt nur auf dem Gerät (localStorage «lp.word.v1…»), keine Glückszahl, kein Name.
   Inhalte (Aufträge, Texte): word-daten.js · Datei-Export: word-export.js
   ===================================================================== */
(function(){
  'use strict';
  const U = window.UR, W = window.WORD, { $, $$, esc, klon, ICON, sv, gross, klein, gruppe, farbknopf, zeile, hinweis, oeffneMenue, schliesseMenue, farbMenue, dialog, schliesseDialog, frage } = U;
  const SPEICHER = 'lp.word.v1';
  const SPEICHER_MAX = 1300000;              // alle Word-Dokumente zusammen – die anderen Trainer brauchen auch Platz
  const LUECKE = 14;                         // Abstand zwischen zwei Seiten (Punkte)
  const CM = 28.3465;                        // 1 cm in Punkten
  const HELL = { quer:false, rand:'normal', farbe:null, rahmen:null };

  /* ---------- Zustand ---------- */
  let D = null;                              // das offene Dokument: { html, seite, kopf, fuss, nr, flags }
  let erledigt = new Set();
  const ui = { dok:'kurs', reiter:'start', ansicht:'auftraege', etappe:0, projekt:null, auftrag:null, anleitung:true, willkommen:true, tippNr:0, zoom:null, s:1, seiten:1,
               range:null, bild:null, kf:null, farbe:'C00000', marker:'FFFF00', schatt:'FFF2CC', pend:null };
  let verlauf = { zurueck:[], vor:[] }, tippUhr = 0, anl = null, hCache = null;
  const T = () => $('#text');

  const leer = () => ({ v:1, html:'<p><br></p>', seite:klon(HELL), kopf:{ t:'', a:'l' }, fuss:{ t:'', a:'l' }, nr:null, flags:{} });
  function neuesDok(id){
    const p = W.PROJEKTE.find(x => x.id === id);
    return Object.assign(leer(), p && p.start ? klon(p.start) : {});
  }

  /* ---------- Speichern auf dem Gerät ---------- */
  const lies = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  function laden(){
    const z = lies(SPEICHER) || {};
    erledigt = new Set(Array.isArray(z.erledigt) ? z.erledigt : []);
    const u = z.ui || {};
    if (Number.isFinite(u.etappe)) ui.etappe = Math.max(0, Math.min(u.etappe, W.ETAPPEN.length));
    ['anleitung', 'willkommen'].forEach(k => { if (typeof u[k] === 'boolean') ui[k] = u[k]; });
    if (['auftraege', 'projekte', 'nachschlagen'].includes(u.ansicht)) ui.ansicht = u.ansicht;
    if (W.PROJEKTE.some(p => p.id === u.projekt)) ui.projekt = u.projekt;
    ui.dok = W.PROJEKTE.some(p => p.id === u.dok) ? u.dok : 'kurs';
    if (ui.ansicht === 'auftraege') ui.dok = 'kurs'; else if (ui.ansicht === 'projekte' && ui.projekt) ui.dok = ui.projekt;
    D = dokLaden(ui.dok);
  }
  function dokLaden(id){
    const d = lies(SPEICHER + '.d.' + id), n = neuesDok(id);
    if (!d || typeof d.html !== 'string') return n;
    n.html = saeubern(d.html) || '<p><br></p>';
    if (d.seite && typeof d.seite === 'object') n.seite = Object.assign(klon(HELL), { quer:!!d.seite.quer, rand:W.RAENDER[d.seite.rand] ? d.seite.rand : 'normal', farbe:/^[0-9A-F]{6}$/.test(d.seite.farbe || '') ? d.seite.farbe : null, rahmen:/^[0-9A-F]{6}$/.test(d.seite.rahmen || '') ? d.seite.rahmen : null });
    ['kopf', 'fuss'].forEach(k => { if (d[k] && typeof d[k].t === 'string') n[k] = { t:d[k].t.slice(0, 300), a:['l', 'c', 'r'].includes(d[k].a) ? d[k].a : 'l' }; });
    n.nr = d.nr && ['oben', 'unten'].includes(d.nr.wo) ? { wo:d.nr.wo, a:['l', 'c', 'r'].includes(d.nr.a) ? d.nr.a : 'c' } : null;
    n.flags = d.flags && typeof d.flags === 'object' ? d.flags : {};
    return n;
  }
  let speicherUhr = null;
  function speichern(){ clearTimeout(speicherUhr); speicherUhr = setTimeout(schreiben, 400); }
  function andereGroesse(){ let n = 0; try { for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (k.startsWith(SPEICHER + '.d.') && k !== SPEICHER + '.d.' + ui.dok) n += (localStorage.getItem(k) || '').length; } } catch (e) {} return n; }
  function schreiben(){
    clearTimeout(speicherUhr);
    try {
      D.html = holeHTML();
      const text = JSON.stringify(D);
      if (text.length + andereGroesse() > SPEICHER_MAX) throw new Error('zu gross');
      localStorage.setItem(SPEICHER + '.d.' + ui.dok, text);
      localStorage.setItem(SPEICHER, JSON.stringify({ erledigt:[...erledigt], ui:{ dok:ui.dok, etappe:ui.etappe, projekt:ui.projekt, ansicht:ui.ansicht, anleitung:ui.anleitung, willkommen:ui.willkommen } }));
      statusGespeichert(true);
    } catch (e) {
      statusGespeichert(false);
      hinweis('Der Speicher auf diesem Gerät ist voll. Lade dein Dokument herunter (Datei → Herunterladen) oder lösche ein grosses Foto.', 6000);
    }
  }
  function statusGespeichert(ok){ const s = $('#status-gesp'); if (s){ s.textContent = ok ? 'Auf diesem Gerät gespeichert ✓' : 'Nicht gespeichert!'; s.classList.toggle('warn', !ok); } }
  function dokument(id){
    schreiben(); schliesseKF(); ui.dok = id; D = dokLaden(id); verlauf = { zurueck:[], vor:[] }; ui.bild = null; ui.range = null; ui.pend = null;
    zeigeDok(); speichern(); anl.spaeterPruefen();
  }
  function neuBeginnen(id){ merke(); D = neuesDok(id); ui.bild = null; ui.range = null; zeigeDok(); speichern(); }

  /* ---------- HTML sauber halten ---------- */
  const STILE = { SPAN:['font-size', 'font-family', 'color', 'background-color', 'font-weight', 'font-style', 'text-decoration-line'], P:['text-align'], TD:['background-color', 'vertical-align'], TR:['height'], COL:['width'], IMG:['width', 'height'] };
  const ATTR = { P:['class', 'data-liste', 'data-za', 'data-umbruch'], TABLE:['data-fv', 'data-rahmen'], TD:['colspan', 'rowspan'], IMG:['src', 'data-um', 'data-seite', 'alt'], FONT:['color', 'face', 'size'], SPAN:['class', 'data-v'] };
  function saeubern(html){
    const t = document.createElement('template'); t.innerHTML = html;
    const erlaubt = /^(P|TABLE|TBODY|TR|TD|COLGROUP|COL|SPAN|B|STRONG|I|EM|U|S|STRIKE|FONT|BR|IMG)$/;
    (function geh(n){
      for (const k of Array.from(n.childNodes)){
        if (k.nodeType === 3) continue;
        if (k.nodeType !== 1){ k.remove(); continue; }
        const g = k.tagName;
        if (!erlaubt.test(g)){
          if (/^(SCRIPT|STYLE|IFRAME|OBJECT|SVG|META|LINK|TITLE)$/i.test(g)) k.remove();
          else { geh(k); if (/^(DIV|H\d|LI|BLOCKQUOTE)$/.test(g) && k.parentNode === t.content){ const p = document.createElement('p'); p.append(...k.childNodes); if (!p.childNodes.length) p.innerHTML = '<br>'; k.replaceWith(p); } else k.replaceWith(...k.childNodes); }
          continue;
        }
        if (g === 'IMG' && !/^data:image\/(png|jpeg);/.test(k.getAttribute('src') || '')){ k.remove(); continue; }
        const st = k.style ? (STILE[g] || []).map(s => [s, k.style.getPropertyValue(s)]).filter(x => x[1] && !(x[0] === 'background-color' && /transparent|rgba\(0, 0, 0, 0\)|initial/.test(x[1])) && !/var\(/.test(x[1])) : [];
        for (const a of Array.from(k.attributes)){
          const ok = (ATTR[g] || []).includes(a.name);
          if (!ok) k.removeAttribute(a.name);
          else if (a.name === 'class'){
            const kl = a.value.split(/\s+/).filter(c => (g === 'P' && /^fv-(titel|unter|u1|u2)$/.test(c)) || (g === 'SPAN' && c === 'rf'));
            if (kl.length) k.className = kl[0]; else k.removeAttribute('class');
          }
        }
        if (st.length) k.setAttribute('style', st.map(x => x.join(':')).join(';'));
        geh(k);
        if (g === 'SPAN' && !k.attributes.length) k.replaceWith(...k.childNodes);
      }
    })(t.content);
    const d = document.createElement('div'); d.append(t.content);
    return d.innerHTML;
  }
  function holeHTML(){
    const t = T(); if (!t) return D.html;
    const k = t.cloneNode(true);
    $$('[style*="--schub"]', k).forEach(e => { e.style.removeProperty('--schub'); if (!e.getAttribute('style')) e.removeAttribute('style'); });
    $$('.zsel', k).forEach(e => { e.classList.remove('zsel'); if (!e.className) e.removeAttribute('class'); });
    $$('.mehr', k).forEach(e => { e.classList.remove('mehr'); if (!e.className) e.removeAttribute('class'); });
    return k.innerHTML;
  }

  /* ---------- Auswahl ---------- */
  const istIn = n => { const t = T(); return !!t && !!n && (n === t || t.contains(n)); };
  function echteAuswahl(){ const s = getSelection(); if (!s.rangeCount) return null; const r = s.getRangeAt(0); return istIn(r.startContainer) && istIn(r.endContainer) ? r : null; }
  const auswahl = () => echteAuswahl() || (ui.range && istIn(ui.range.startContainer) && istIn(ui.range.endContainer) ? ui.range : null);
  function setzeAuswahl(r, fokus){
    if (fokus !== false && document.activeElement !== T()) T().focus({ preventScroll:true });
    const s = getSelection(); s.removeAllRanges(); s.addRange(r); ui.range = r.cloneRange();
  }
  function cursorIn(el, anfang){
    const r = document.createRange();
    let n = el;
    if (!anfang){ while (n.lastChild && n.lastChild.nodeType === 1 && n.lastChild.tagName !== 'BR' && n.lastChild.tagName !== 'IMG') n = n.lastChild; if (n.lastChild && n.lastChild.nodeType === 3) n = n.lastChild; }
    else { while (n.firstChild && n.firstChild.nodeType === 1 && n.firstChild.tagName !== 'BR' && n.firstChild.tagName !== 'IMG') n = n.firstChild; if (n.firstChild && n.firstChild.nodeType === 3) n = n.firstChild; }
    r.selectNodeContents(n);
    if (n.lastChild && n.lastChild.tagName === 'BR' && !anfang) r.setEndBefore(n.lastChild);
    r.collapse(!!anfang);
    setzeAuswahl(r);
  }
  /* Vor jedem Befehl: Schreibmarke zurück ins Dokument (z. B. nach der Schriftliste) */
  function holeAuswahl(){
    let r = auswahl();
    if (!r){ const L = $$('p', T()); cursorIn(L[L.length - 1] || T()); return echteAuswahl(); }
    if (!echteAuswahl() || document.activeElement !== T()) setzeAuswahl(r);
    return echteAuswahl();
  }
  const knoten = n => n && (n.nodeType === 1 ? n : n.parentElement);
  const blockVon = n => { const e = knoten(n); return e && istIn(e) ? e.closest('#text p') : null; };
  const zelleVon = n => { const e = knoten(n); return e && istIn(e) ? e.closest('#text td') : null; };
  function aktBlock(){ const r = auswahl(); return r ? blockVon(r.startContainer) || blockVon(r.startContainer.childNodes && r.startContainer.childNodes[r.startOffset]) : null; }
  const aktZelle = () => { const r = auswahl(); return r ? zelleVon(r.startContainer) : null; };
  const aktTabelle = () => { const z = aktZelle(); return z ? z.closest('table') : null; };
  /* Mehrere Tabellenzellen markiert → Rechteck */
  function zellAuswahl(){
    const s = getSelection(); let a = null, b = null;
    if (echteAuswahl()){ a = zelleVon(s.anchorNode); b = zelleVon(s.focusNode); }
    else if (ui.range){ a = zelleVon(ui.range.startContainer); b = zelleVon(ui.range.endContainer); }
    if (!a || !b || a === b || a.closest('table') !== b.closest('table')) return a && !b ? [a] : a && a === b ? [a] : [];
    const M = raster(a.closest('table')), pa = platz(M, a), pb = platz(M, b);
    let z0 = Math.min(pa.z, pb.z), z1 = Math.max(pa.z + pa.zh, pb.z + pb.zh) - 1, s0 = Math.min(pa.s, pb.s), s1 = Math.max(pa.s + pa.sb, pb.s + pb.sb) - 1;
    for (let mehr = true; mehr;){                    // verbundene Zellen ganz mitnehmen
      mehr = false;
      for (let z = z0; z <= z1; z++) for (let c = s0; c <= s1; c++){ const p = platz(M, M[z][c]); if (p.z < z0){ z0 = p.z; mehr = true; } if (p.z + p.zh - 1 > z1){ z1 = p.z + p.zh - 1; mehr = true; } if (p.s < s0){ s0 = p.s; mehr = true; } if (p.s + p.sb - 1 > s1){ s1 = p.s + p.sb - 1; mehr = true; } }
    }
    const L = []; for (let z = z0; z <= z1; z++) for (let c = s0; c <= s1; c++) if (!L.includes(M[z][c])) L.push(M[z][c]);
    L.rechteck = { z0, z1, s0, s1 };
    return L;
  }
  function bloecke(){
    const z = zellAuswahl(); if (z.length > 1) return z.flatMap(td => $$('p', td));
    const r = auswahl(); if (!r) return [];
    let L = $$('p', T()).filter(p => r.intersectsNode(p));
    if (L.length > 1 && !r.collapsed){ const x = document.createRange(); x.selectNodeContents(L[L.length - 1]); x.setEnd(r.endContainer, r.endOffset); if (!x.toString() && !$('img', x.cloneContents())) L = L.slice(0, -1); }
    return L;
  }

  /* ---------- Rückgängig ---------- */
  const bildRef = new Map(), bildVon = [];
  const kurz = html => html.replace(/src="(data:[^"]+)"/g, (m, u) => { if (!bildRef.has(u)){ bildRef.set(u, bildVon.length); bildVon.push(u); } return `src="#b${bildRef.get(u)}"`; });
  const lang = html => html.replace(/src="#b(\d+)"/g, (m, n) => `src="${bildVon[+n]}"`);
  function pfad(n){ const p = []; while (n && n !== T()){ p.unshift(Array.prototype.indexOf.call(n.parentNode.childNodes, n)); n = n.parentNode; } return p; }
  function vonPfad(p){ let n = T(); for (const i of p){ if (!n.childNodes[i]) return null; n = n.childNodes[i]; } return n; }
  function schnappschuss(){
    const r = auswahl();
    return { html:kurz(holeHTML()), rest:JSON.stringify([D.seite, D.kopf, D.fuss, D.nr]), sel:r ? [pfad(r.startContainer), r.startOffset, pfad(r.endContainer), r.endOffset] : null };
  }
  function merke(){ verlauf.zurueck.push(schnappschuss()); if (verlauf.zurueck.length > 80) verlauf.zurueck.shift(); verlauf.vor = []; tippUhr = 0; }
  function schritt(von, nach, leerText){
    schliesseKF();
    if (!von.length){ hinweis(leerText); return; }
    nach.push(schnappschuss());
    const s = von.pop();
    D.html = lang(s.html); [D.seite, D.kopf, D.fuss, D.nr] = JSON.parse(s.rest);
    ui.bild = null; ui.range = null; tippUhr = 0;
    T().innerHTML = D.html;
    if (s.sel){ const a = vonPfad(s.sel[0]), b = vonPfad(s.sel[2]); if (a && b){ try { const r = document.createRange(); r.setStart(a, Math.min(s.sel[1], a.length != null ? a.length : a.childNodes.length)); r.setEnd(b, Math.min(s.sel[3], b.length != null ? b.length : b.childNodes.length)); setzeAuswahl(r); } catch (e) {} } }
    D.flags.zurueck = true;
    masse(); nach_();
  }
  const rueckgaengig = () => schritt(verlauf.zurueck, verlauf.vor, 'Es gibt nichts rückgängig zu machen.');
  const wiederholen = () => schritt(verlauf.vor, verlauf.zurueck, 'Es gibt nichts zu wiederholen.');

  /* Nach jeder Änderung */
  function nach_(schreibt){ normalisiere(); hCache = null; seitenUmbruch(); renderBild(); zustand(); renderStatus(); speichern(); if (anl) anl.spaeterPruefen(schreibt ? 1300 : 0); }
  function aendere(fn){ holeAuswahl(); merke(); fn(); const r = echteAuswahl(); if (r) ui.range = r.cloneRange(); nach_(); }

  /* Aufbau des Textes in Ordnung halten: nur Absätze und Tabellen, nie ganz leer */
  function normalisiere(){
    const t = T();
    const leerP = () => { const p = document.createElement('p'); p.innerHTML = '<br>'; return p; };
    let halt = null;
    for (const k of Array.from(t.childNodes)){
      if (k.nodeType === 1 && (k.tagName === 'P' || k.tagName === 'TABLE')){ halt = null; continue; }
      if (k.nodeType === 1 && k.tagName === 'DIV'){ const p = document.createElement('p'); const r = echteAuswahl(), a = r && [r.startContainer, r.startOffset]; p.append(...k.childNodes); if (!p.childNodes.length) p.innerHTML = '<br>'; k.replaceWith(p); if (a && p.contains(a[0])) try { const n = document.createRange(); n.setStart(a[0], a[1]); setzeAuswahl(n); } catch (e) {} halt = null; continue; }
      if (k.nodeType === 3 && !/\S/.test(k.data)){ k.remove(); continue; }
      const r = echteAuswahl(), a = r && [r.startContainer, r.startOffset];
      if (!halt){ halt = document.createElement('p'); k.before(halt); }
      halt.append(k);
      if (a && halt.contains(a[0])) try { const n = document.createRange(); n.setStart(a[0], a[1]); setzeAuswahl(n); } catch (e) {}
    }
    if (!t.firstChild){ t.append(leerP()); cursorIn(t.firstChild); }
    $$('td', t).forEach(td => { if (!$('p', td)){ const p = leerP(); if (td.textContent) p.replaceChildren(...td.childNodes); const war = document.activeElement === t && zelleVon(getSelection().anchorNode) === td; td.replaceChildren(p); if (war) cursorIn(p); } });
    $$('table', t).forEach(tb => { if (!$('td', tb)){ const p = leerP(); tb.replaceWith(p); cursorIn(p); return; } const n = tb.nextElementSibling; if (!n || n.tagName === 'TABLE') tb.after(leerP()); });
    /* Dunkle Zellen: Schrift «Automatisch» wird weiss (wie im echten Word) */
    $$('td', t).forEach(td => { const m = (td.style.backgroundColor || '').match(/(\d+), (\d+), (\d+)/), d = !!m && .299 * m[1] + .587 * m[2] + .114 * m[3] < 75; if (d !== !!td.dataset.dunkel){ if (d) td.dataset.dunkel = '1'; else delete td.dataset.dunkel; } });
    /* Rote Wellenlinie weg, sobald das Wort stimmt */
    $$('.rf', t).forEach(s => { const v = (s.dataset.v || '').split('|')[0]; if (s.textContent.trim() === v || !s.textContent) entpacke(s); });
  }
  function entpacke(s){ const r = echteAuswahl(), a = r && [r.startContainer, r.startOffset, r.endContainer, r.endOffset]; s.replaceWith(...s.childNodes); if (a && istIn(a[0]) && istIn(a[2])) try { const n = document.createRange(); n.setStart(a[0], a[1]); n.setEnd(a[2], a[3]); setzeAuswahl(n, document.activeElement === T()); } catch (e) {} }

  /* ---------- Seite: Masse, Seitenumbruch, Kopf- und Fusszeile ---------- */
  function seitenMass(){ const R = W.RAENDER[D.seite.rand], q = D.seite.quer; return { b:q ? 841.9 : 595.3, h:q ? 595.3 : 841.9, o:R.o, u:R.u, l:R.l, r:R.r }; }
  const PXPT = 96 / 72;
  function masse(){
    const m = seitenMass(), b = $('#buehne'); if (!b || !T()) return;
    const platzB = b.clientWidth - 24;
    ui.s = ui.zoom || Math.min(1.15, Math.max(0.45, platzB / (m.b * PXPT)));
    const d = $('#doc');
    d.style.width = m.b + 'pt'; d.style.transform = `scale(${ui.s})`;
    const t = T();
    t.style.left = m.l + 'pt'; t.style.top = m.o + 'pt'; t.style.width = (m.b - m.l - m.r) + 'pt';
    $('#zoom').textContent = Math.round(ui.s * 100) + ' %';
    seitenUmbruch(); renderBild();
  }
  /* Echte Seiten: Was nicht mehr auf die Seite passt, rutscht (über --schub) auf die nächste */
  function seitenUmbruch(){
    const t = T(); if (!t) return;
    const m = seitenMass(), H = (m.h + LUECKE) * PXPT, I = (m.h - m.o - m.u) * PXPT;
    /* Nummer und Punkt so gross wie der Text dahinter (wie in Word) */
    $$('p[data-liste]', t).forEach(p => { const w = document.createTreeWalker(p, 4); let n = w.nextNode(); while (n && !/\S/.test(n.data)) n = w.nextNode(); const g = n ? getComputedStyle(n.parentElement).fontSize : '', neu = g && g !== getComputedStyle(p).fontSize ? g : ''; if (p.style.getPropertyValue('--nr') === neu) return; if (neu) p.style.setProperty('--nr', neu); else { p.style.removeProperty('--nr'); if (!p.getAttribute('style')) p.removeAttribute('style'); } });
    const L = Array.from(t.children);
    L.forEach(e => { if (e.style.getPropertyValue('--schub')){ e.style.removeProperty('--schub'); if (!e.getAttribute('style')) e.removeAttribute('style'); } });
    let ende = 0;
    for (const e of L){
      const o = e.offsetTop, h = e.offsetHeight, s = Math.max(0, Math.floor((o + 0.5) / H)), grenze = s * H + I;
      const muss = e.dataset.umbruch && o > s * H + 2 && e !== L[0];
      if (muss || (o + h > grenze + 1 && o > s * H + 2 && (h <= I || o > grenze))) e.style.setProperty('--schub', ((s + 1) * H - o) + 'px');
      ende = Math.max(ende, e.offsetTop + e.offsetHeight);
    }
    const n = Math.max(1, Math.ceil((ende - 1) / H - 0.0001) || 1);
    ui.seiten = (ende - (n - 1) * H) > I + 2 ? n + 1 : n;
    zeichneSeiten(m);
  }
  function zeichneSeiten(m){
    const sig = JSON.stringify([ui.seiten, D.seite, D.kopf, D.fuss, D.nr, ui.kf, m]);
    const w = $('#seiten'), d = $('#doc');
    const ganz = ui.seiten * m.h + (ui.seiten - 1) * LUECKE;
    d.style.height = ganz + 'pt';
    T().style.minHeight = (m.h - m.o - m.u) + 'pt';
    $('#skala').style.cssText = `width:${m.b * PXPT * ui.s}px;height:${ganz * PXPT * ui.s}px`;
    if (w.dataset.sig === sig) return;
    w.dataset.sig = sig;
    const A = { l:'left', c:'center', r:'right' };
    const teil = (art, nr) => {
      const X = D[art], P = D.nr && D.nr.wo === (art === 'kopf' ? 'oben' : 'unten') ? D.nr : null, akt = ui.kf === art && nr === 1;
      const rand = art === 'kopf' ? `top:${Math.min(35.4, m.o / 2)}pt` : `bottom:${Math.min(35.4, m.u / 2)}pt`;
      return `<div class="w-kf ${art}" data-kf="${art}" style="${rand};left:${m.l}pt;right:${m.r}pt"><div class="w-kft"${akt ? ' contenteditable="true" id="kf-feld" spellcheck="true"' : ''} style="text-align:${A[X.a]}">${esc(X.t)}</div>${P ? `<div class="w-nr" style="text-align:${A[P.a]}">${nr}</div>` : ''}${ui.kf ? `<i>${art === 'kopf' ? 'Kopfzeile' : 'Fusszeile'}</i>` : ''}</div>`;
    };
    w.innerHTML = Array.from({ length:ui.seiten }, (_, i) => `<div class="w-blatt" style="top:${i * (m.h + LUECKE)}pt;height:${m.h}pt;background:#${D.seite.farbe || 'FFFFFF'}">${D.seite.rahmen ? `<div class="w-rahmen" style="border-color:#${D.seite.rahmen}"></div>` : ''}${teil('kopf', i + 1)}${teil('fuss', i + 1)}</div>`).join('');
  }
  function oeffneKF(art){
    ui.bild = null; renderBild(); merke(); ui.kf = art; $('#pp').classList.add('kf-an'); T().contentEditable = 'false';
    seitenUmbruch(); kontext('kopffuss');
    const f = $('#kf-feld'); f.focus();
    const r = document.createRange(); r.selectNodeContents(f); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    f.scrollIntoView({ block:'center' });
    f.addEventListener('input', () => { D[art].t = f.textContent.replace(/\s+/g, ' ').slice(0, 300); $$(`.w-kf.${art} .w-kft`).forEach(x => { if (x !== f) x.textContent = D[art].t; }); hCache = null; speichern(); anl.spaeterPruefen(); });
    f.addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); schliesseKF(true); } });
    f.addEventListener('paste', e => { e.preventDefault(); e.stopPropagation(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain').replace(/\s+/g, ' ')); });
  }
  function schliesseKF(fokus){
    if (!ui.kf) return;
    const f = $('#kf-feld'), art = ui.kf; if (f) D[art].t = f.textContent.replace(/\s+/g, ' ').trim().slice(0, 300);
    ui.kf = null; $('#pp').classList.remove('kf-an'); T().contentEditable = 'true'; hCache = null;
    seitenUmbruch(); kontext(); speichern(); if (anl) anl.spaeterPruefen();
    if (fokus) holeAuswahl();
  }

  /* ---------- Menüband ---------- */
  const IC = {
    marker: sv('<path d="M14 4l6 6-8.5 8.5-6-6z"/><path d="M5.5 12.5L4 18l1.5 1.5 6-1"/>'),
    loeschFormat: sv('<path d="M5 6h11M10 6L7 17"/><path d="M14 13l6 6M20 13l-6 6" stroke="#c43e1c"/>'),
    nummer: sv('<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4 5.5h1V9M4 11h1.6L4 13.4h1.7M4 15.4h1.6v1.4H4.6M5.6 16.8v1.6H4" stroke-width="1.1"/>'),
    zeilenabstand: sv('<path d="M10 6h10M10 12h10M10 18h10"/><path d="M5 5v14M3 7l2-2 2 2M3 17l2 2 2-2"/>'),
    ersetzen: sv('<path d="M4 9a6 6 0 0 1 11-3M20 15a6 6 0 0 1-11 3"/><path d="M15 2v4h-4M9 22v-4h4"/>'),
    umbruch: sv('<path d="M6 3h12v6H6zM6 21h12v-6H6z"/><path d="M3 12h3M8.500 12h3M14 12h3M19.500 12h2"/>'),
    kopfzeile: sv('<path d="M5 3h14v18H5z"/><path d="M5 3h14v5H5z" fill="#bcd3f0"/>'),
    fusszeile: sv('<path d="M5 3h14v18H5z"/><path d="M5 16h14v5H5z" fill="#bcd3f0"/>'),
    seitenzahl: sv('<path d="M5 3h14v18H5z"/><path d="M10 13h4M9.700 16h4M11.500 11.500l-.8 6M13.600 11.500l-.8 6" stroke="#185abd"/>'),
    datum: sv('<rect x="4" y="5" width="16" height="15" rx="1.500"/><path d="M4 9.500h16M8 3v4M16 3v4"/><path d="M12 12v3.500l2 1"/>'),
    symbol: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="19" text-anchor="middle" font-size="21" font-family="Georgia, serif" fill="currentColor">Ω</text></svg>',
    seitenfarbe: sv('<path d="M6 3h8l4 4v14H6z" fill="#cfe3c4"/><path d="M14 3v4h4"/>'),
    seitenrahmen: sv('<path d="M5 3h14v18H5z"/><path d="M7.500 5.500h9v13h-9z" stroke="#185abd" stroke-width="2"/>'),
    seitenraender: sv('<path d="M5 3h14v18H5z"/><path d="M8 3v18M16 3v18M5 6.500h14M5 17.500h14" stroke="#185abd" stroke-dasharray="1.500 1.500"/>'),
    ausrichtung: sv('<path d="M3 4h10v13H3z"/><path d="M9 11h12v9H9z" fill="#fff"/>'),
    auswaehlen: sv('<path d="M5 4l5.500 14 2-5.500 5.500-2z"/>'),
    loeschen: sv('<rect x="3" y="5" width="13" height="14" rx="1"/><path d="M3 10h13M9.500 5v14"/><path d="M15 14l6 6M21 14l-6 6" stroke="#c43e1c" stroke-width="2"/>'),
    darueber: sv('<rect x="4" y="11" width="16" height="9"/><path d="M12 11v9M4 15.500h16"/><path d="M12 8V2.500M9.500 5L12 2.500 14.500 5" stroke="#185abd" stroke-width="2"/>'),
    darunter: sv('<rect x="4" y="4" width="16" height="9"/><path d="M12 4v9M4 8.500h16"/><path d="M12 16v5.500M9.500 19l2.500 2.500 2.500-2.500" stroke="#185abd" stroke-width="2"/>'),
    linksEin: sv('<rect x="11" y="4" width="9" height="16"/><path d="M11 12h9M15.500 4v16"/><path d="M8 12H2.500M5 9.500L2.500 12 5 14.500" stroke="#185abd" stroke-width="2"/>'),
    rechtsEin: sv('<rect x="4" y="4" width="9" height="16"/><path d="M4 12h9M8.500 4v16"/><path d="M16 12h5.500M19 9.500l2.500 2.500-2.500 2.500" stroke="#185abd" stroke-width="2"/>'),
    verbinden: sv('<rect x="3" y="5" width="18" height="14"/><path d="M12 5v3M12 16v3"/><path d="M6 12h4M8.500 10l2 2-2 2M18 12h-4M15.500 10l-2 2 2 2" stroke="#185abd"/>'),
    teilen: sv('<rect x="3" y="5" width="18" height="14"/><path d="M12 5v14" stroke-dasharray="2 2"/><path d="M10 12H6M7.500 10l-2 2 2 2M14 12h4M16.500 10l2 2-2 2" stroke="#185abd"/>'),
    verteilen: sv('<rect x="3" y="5" width="18" height="14"/><path d="M9 5v14M15 5v14"/>'),
    rahmen: sv('<rect x="4" y="4" width="16" height="16"/><path d="M12 4v16M4 12h16"/>'),
    textumbruch: sv('<path d="M4 5h16M4 19h16M4 9.500h3M4 14.500h3M17 9.500h3M17 14.500h3"/><rect x="9" y="8" width="6" height="8" fill="#bcd3f0" stroke="#185abd"/>'),
    ausrichten: sv('<path d="M4 3v18"/><rect x="7" y="5" width="12" height="5"/><rect x="7" y="14" width="7" height="5"/>'),
    schliessen: sv('<rect x="4" y="4" width="16" height="16" rx="1" fill="#c43e1c" stroke="#c43e1c"/><path d="M9 9l6 6M15 9l-6 6" stroke="#fff" stroke-width="2"/>')
  };
  const REITER = [ ['datei', 'Datei'], ['start', 'Start'], ['einfuegen', 'Einfügen'], ['entwurf', 'Entwurf'], ['layout', 'Layout'], ['tabellenentwurf', 'Tabellenentwurf'], ['tabellenlayout', 'Tabellenlayout'], ['bildformat', 'Bildformat'], ['kopffuss', 'Kopf- und Fusszeile'] ];
  const KONTEXT = ['tabellenentwurf', 'tabellenlayout', 'bildformat', 'kopffuss'];
  function bandHTML(){
    switch (ui.reiter){
      case 'start':
        return gruppe('Zwischenablage', gross('einfuegenAblage', ICON.einfuegen, 'Einfügen') + `<div class="b-stapel">${klein('ausschneiden', ICON.ausschneiden, 'Ausschneiden', { nurIcon:true })}${klein('kopieren', ICON.kopieren, 'Kopieren', { nurIcon:true })}</div>`)
          + gruppe('Schriftart', `<div class="b-zeilen"><div class="b-zeile">
              <select class="b-wahl schrift" data-cmd="schriftart" data-wo="start:schriftart" title="Schriftart">${W.SCHRIFTLISTE.map(n => `<option value="${esc(n)}" style="font-family:${esc(W.SCHRIFTEN[n])}">${esc(n)}</option>`).join('')}</select>
              <select class="b-wahl grad" data-cmd="schriftgrad" data-wo="start:schriftgrad" title="Schriftgrad">${W.GRADE.map(g => `<option value="${g}">${String(g).replace('.', ',')}</option>`).join('')}</select>
              ${klein('groesser', '<b class="t-icon">A<sup>▲</sup></b>', 'Schriftgrad vergrössern', { nurIcon:true, wo:'start:groesser' })}${klein('kleiner', '<b class="t-icon">A<sup>▼</sup></b>', 'Schriftgrad verkleinern', { nurIcon:true, wo:'start:kleiner' })}
            </div><div class="b-zeile">
              ${klein('fett', '<b class="t-icon f">F</b>', 'Fett', { nurIcon:true, wo:'start:fett' })}${klein('kursiv', '<b class="t-icon k">K</b>', 'Kursiv', { nurIcon:true, wo:'start:kursiv' })}${klein('unterstrichen', '<b class="t-icon u">U</b>', 'Unterstrichen', { nurIcon:true, wo:'start:unterstrichen' })}
              ${farbknopf('marker', IC.marker, 'Texthervorhebungsfarbe', ui.marker, 'start:markerMenu')}${farbknopf('schriftfarbe', '<b class="t-icon">A</b>', 'Schriftfarbe', ui.farbe, 'start:schriftfarbeMenu')}
              ${klein('formatWeg', IC.loeschFormat, 'Alle Formatierungen löschen', { nurIcon:true, wo:'start:formatWeg' })}</div></div>`)
          + gruppe('Absatz', `<div class="b-zeilen"><div class="b-zeile">${klein('aufzaehlung', ICON.aufzaehlung, 'Aufzählungszeichen', { nurIcon:true, wo:'start:aufzaehlung' })}${klein('nummerierung', IC.nummer, 'Nummerierung', { nurIcon:true, wo:'start:nummerierung' })}${klein('zeilenabstand', IC.zeilenabstand + '<i class="pfeil">▾</i>', 'Zeilen- und Absatzabstand', { nurIcon:true, wo:'start:zeilenabstand' })}</div>
              <div class="b-zeile">${klein('links', ICON.links, 'Linksbündig', { nurIcon:true, wo:'start:links' })}${klein('zentriert', ICON.zentriert, 'Zentriert', { nurIcon:true, wo:'start:zentriert' })}${klein('rechts', ICON.rechts, 'Rechtsbündig', { nurIcon:true, wo:'start:rechts' })}${klein('blocksatz', ICON.block, 'Blocksatz', { nurIcon:true, wo:'start:blocksatz' })}</div></div>`)
          + gruppe('Formatvorlagen', `<div class="b-galerie w-fv" data-wo="start:formatvorlagen">${W.VORLAGEN.map(v => `<button type="button" class="g-kachel" data-cmd="vorlage" data-wert="${v.id}" data-wo="start:vorlage${v.kurz}" title="Formatvorlage «${v.name}»"><b class="${v.id || 'fv-standard'}">AaBb</b><span>${v.name}</span></button>`).join('')}</div>`)
          + gruppe('Bearbeiten', gross('ersetzen', IC.ersetzen, 'Ersetzen', { wo:'start:ersetzen' }));
      case 'einfuegen':
        return gruppe('Seiten', gross('seitenumbruch', IC.umbruch, 'Seiten&shy;umbruch', { wo:'einfuegen:seitenumbruch', titel:'Seitenumbruch' }))
          + gruppe('Tabellen', gross('tabelle', ICON.tabelle, 'Tabelle', { menu:true, wo:'einfuegen:tabelle' }))
          + gruppe('Illustrationen', gross('bilder', ICON.bilder, 'Bilder', { menu:true, wo:'einfuegen:bilder' }) + gross('piktogramme', ICON.piktogramme, 'Piktogramme', { wo:'einfuegen:piktogramme' }))
          + gruppe('Kopf- und Fusszeile', gross('kopfzeile', IC.kopfzeile, 'Kopfzeile', { wo:'einfuegen:kopfzeile' }) + gross('fusszeile', IC.fusszeile, 'Fusszeile', { wo:'einfuegen:fusszeile' }) + gross('seitenzahl', IC.seitenzahl, 'Seitenzahl', { menu:true, wo:'einfuegen:seitenzahl' }))
          + gruppe('Text', gross('datum', IC.datum, 'Datum und Uhrzeit', { wo:'einfuegen:datum' }))
          + gruppe('Symbole', gross('symbol', IC.symbol, 'Symbol', { menu:true, wo:'einfuegen:symbol' }));
      case 'entwurf':
        return gruppe('Seitenhintergrund', gross('seitenfarbe', IC.seitenfarbe, 'Seiten&shy;farbe', { menu:true, wo:'entwurf:seitenfarbe', titel:'Seitenfarbe' }) + gross('seitenrahmen', IC.seitenrahmen, 'Seiten&shy;ränder', { menu:true, wo:'entwurf:seitenrahmen', titel:'Seitenränder (Rahmen um die Seite)' }));
      case 'layout':
        return gruppe('Seite einrichten', gross('seitenraender', IC.seitenraender, 'Seiten&shy;ränder', { menu:true, wo:'layout:seitenraender', titel:'Seitenränder' }) + gross('ausrichtung', IC.ausrichtung, 'Ausrichtung', { menu:true, wo:'layout:ausrichtung' }) + gross('seitenumbruch', IC.umbruch, 'Umbruch', { wo:'layout:umbruch', titel:'Seitenumbruch einfügen' }));
      case 'tabellenentwurf': {
        const t = aktTabelle(), fv = t ? t.dataset.fv || 'raster' : '';
        return gruppe('Tabellenformatvorlagen', `<div class="b-galerie" data-wo="tabellenentwurf:tabvorlagen">${W.TABVORLAGEN.map(v => `<button type="button" class="g-kachel${v.id === fv ? ' an' : ''}" data-cmd="tabvorlage" data-wert="${v.id}" title="${esc(v.name)}"><span class="w-tv" style="--k:#${v.kopf || 'fff'};--b:#${v.band || 'fff'};--l:#${v.linie}">${'<i></i>'.repeat(12)}</span><span>${esc(v.kurz)}</span></button>`).join('')}</div>`)
          + gruppe('Schattierung', `<span class="b-farbe breit" data-wo="tabellenentwurf:schattierungMenu"><button type="button" class="b-klein" data-cmd="schattierung" title="Schattierung">${ICON.fuellen}<i class="farbbalken" style="background:#${ui.schatt}"></i><span>Schattierung</span></button><button type="button" class="b-pfeil" data-cmd="schattierungMenu" title="Farbe wählen">▾</button></span>`)
          + gruppe('Rahmen', gross('rahmen', IC.rahmen, 'Rahmen', { menu:true, wo:'tabellenentwurf:rahmen' }));
      }
      case 'tabellenlayout':
        return gruppe('Tabelle', gross('auswaehlen', IC.auswaehlen, 'Auswählen', { menu:true, wo:'tabellenlayout:auswaehlen' }))
          + gruppe('Zeilen und Spalten', gross('tabLoeschen', IC.loeschen, 'Löschen', { menu:true, wo:'tabellenlayout:tabLoeschen' }) + gross('darueber', IC.darueber, 'Darüber einfügen', { wo:'tabellenlayout:darueber' }) + gross('darunter', IC.darunter, 'Darunter einfügen', { wo:'tabellenlayout:darunter' }) + gross('spalteLinks', IC.linksEin, 'Links einfügen', { wo:'tabellenlayout:spalteLinks' }) + gross('spalteRechts', IC.rechtsEin, 'Rechts einfügen', { wo:'tabellenlayout:spalteRechts' }))
          + gruppe('Zusammenführen', gross('verbinden', IC.verbinden, 'Zellen verbinden', { wo:'tabellenlayout:verbinden' }) + gross('teilen', IC.teilen, 'Zellen teilen', { wo:'tabellenlayout:teilen' }))
          + gruppe('Zellengrösse', `<div class="b-zeilen"><div class="b-zeile"><span class="b-label w-lab">Höhe:</span><input type="number" class="b-wahl w-zahl" data-cmd="zellHoehe" data-wo="tabellenlayout:zellHoehe" min="0.4" max="10" step="0.1" title="Zeilenhöhe in cm"><span class="b-label">cm</span></div>
              <div class="b-zeile"><span class="b-label w-lab">Breite:</span><input type="number" class="b-wahl w-zahl" data-cmd="zellBreite" data-wo="tabellenlayout:zellBreite" min="0.8" max="25" step="0.1" title="Spaltenbreite in cm"><span class="b-label">cm</span></div></div>
              <div class="b-stapel">${klein('spaltenVerteilen', IC.verteilen, 'Spalten verteilen', { wo:'tabellenlayout:spaltenVerteilen' })}</div>`)
          + gruppe('Ausrichtung', `<div class="w-neun" data-wo="tabellenlayout:zellAusrichtung">${['top', 'middle', 'bottom'].map((v, i) => ['left', 'center', 'right'].map((h, j) => `<button type="button" data-cmd="zellAusrichtung" data-wert="${v}|${h}" title="${['Oben', 'Mitte', 'Unten'][i]} ${['links', 'zentriert', 'rechts'][j]} ausrichten"><svg viewBox="0 0 18 18"><rect x="1.500" y="1.500" width="15" height="15" fill="#fff" stroke="#9a9a9a"/><path d="M${[4, 5.5, 7][j]} ${[4.5, 7.7, 11][i]}h7M${[4, 7, 10][j]} ${[7, 10.2, 13.5][i]}h4" stroke="#444" stroke-width="1.300"/></svg></button>`).join('')).join('')}</div>`);
      case 'bildformat':
        return gruppe('Anordnen', gross('textumbruch', IC.textumbruch, 'Text&shy;umbruch', { menu:true, wo:'bildformat:textumbruch', titel:'Textumbruch' }) + gross('bildAusrichten', IC.ausrichten, 'Ausrichten', { menu:true, wo:'bildformat:bildAusrichten' }))
          + gruppe('Grösse', `<div class="b-zeilen"><div class="b-zeile"><span class="b-label w-lab">Höhe:</span><input type="number" class="b-wahl w-zahl" data-cmd="bildHoehe" data-wo="bildformat:bildHoehe" min="0.5" max="25" step="0.1"><span class="b-label">cm</span></div>
              <div class="b-zeile"><span class="b-label w-lab">Breite:</span><input type="number" class="b-wahl w-zahl" data-cmd="bildBreite" data-wo="bildformat:bildBreite" min="0.5" max="25" step="0.1"><span class="b-label">cm</span></div></div>`)
          + gruppe('Löschen', gross('bildWeg', IC.loeschen, 'Bild löschen'));
      case 'kopffuss':
        return gruppe('Kopf- und Fusszeile', gross('seitenzahl', IC.seitenzahl, 'Seitenzahl', { menu:true, wo:'kopffuss:seitenzahl' }) + gross('kopfzeile', IC.kopfzeile, 'Kopfzeile') + gross('fusszeile', IC.fusszeile, 'Fusszeile'))
          + gruppe('Absatz', `<div class="b-zeile">${klein('links', ICON.links, 'Linksbündig', { nurIcon:true })}${klein('zentriert', ICON.zentriert, 'Zentriert', { nurIcon:true })}${klein('rechts', ICON.rechts, 'Rechtsbündig', { nurIcon:true })}</div>`)
          + gruppe('Schliessen', gross('kfZu', IC.schliessen, 'Kopf- und Fusszeile schliessen', { wo:'kopffuss:kfZu' }));
    }
    return '';
  }
  function renderBand(){
    $$('.pp-reiter').forEach(b => { b.classList.toggle('an', b.dataset.reiter === ui.reiter); });
    $('#band').innerHTML = bandHTML();
    zustand();
  }
  /* Reiter, die nur erscheinen, wenn man in einer Tabelle ist, ein Bild gewählt hat oder in der Kopfzeile schreibt */
  let kontextAlt = '';
  function kontext(oeffne){
    const an = { tabellenentwurf:!ui.kf && !ui.bild && !!aktTabelle(), bildformat:!!ui.bild, kopffuss:!!ui.kf };
    an.tabellenlayout = an.tabellenentwurf;
    const sig = JSON.stringify(an);
    if (sig !== kontextAlt){ kontextAlt = sig; KONTEXT.forEach(k => { $(`.pp-reiter[data-reiter="${k}"]`).hidden = !an[k]; }); }
    if (KONTEXT.includes(ui.reiter) && !an[ui.reiter]){ ui.reiter = 'start'; renderBand(); }
    else if (oeffne && an[oeffne] && ui.reiter !== oeffne){ ui.reiter = oeffne; renderBand(); }
  }
  const pt = px => Math.round(px * 0.75 * 2) / 2;
  function schriftAn(n){
    const e = knoten(n) || T(), c = getComputedStyle(e);
    const erste = (c.fontFamily.split(',')[0] || '').replace(/["']/g, '').trim();
    return { gr:pt(parseFloat(c.fontSize)), font:W.SCHRIFTLISTE.find(x => x.toLowerCase() === erste.toLowerCase()) || erste };
  }
  /* Menüband zeigt, wie die Stelle bei der Schreibmarke formatiert ist */
  function zustand(){
    const b = $('#band'); if (!b) return;
    kontext();
    const r = auswahl(), an = (cmd, ja) => { const k = $(`[data-cmd="${cmd}"]`, b); if (k) k.classList.toggle('an', !!ja); };
    if (ui.reiter === 'start' && r){
      let n = r.startContainer; if (n.nodeType === 1 && n.childNodes[r.startOffset]) n = n.childNodes[r.startOffset];
      if (n.nodeType === 3 && r.startOffset === n.length && !r.collapsed && r.endContainer !== n){ const w = document.createTreeWalker(T(), 4); w.currentNode = n; const m = w.nextNode(); if (m) n = m; }
      const s = schriftAn(n), g = $('select.grad', b), f = $('select.schrift', b);
      const gr = ui.pend && ui.pend.gr || s.gr;
      if (g && document.activeElement !== g){ if (![...g.options].some(o => +o.value === gr)){ const o = document.createElement('option'); o.value = gr; o.textContent = String(gr).replace('.', ','); g.append(o); } g.value = gr; }
      if (f && document.activeElement !== f) f.value = s.font;
      ['fett|bold', 'kursiv|italic', 'unterstrichen|underline'].forEach(x => { const [c, q] = x.split('|'); let ja = false; try { ja = document.activeElement === T() && document.queryCommandState(q); } catch (e) {} an(c, ja); });
      const p = aktBlock();
      if (p){
        const a = p.style.textAlign || 'left';
        an('links', a === 'left' || a === 'start'); an('zentriert', a === 'center'); an('rechts', a === 'right'); an('blocksatz', a === 'justify');
        an('aufzaehlung', p.dataset.liste === 'punkt'); an('nummerierung', p.dataset.liste === 'nummer');
        $$('.w-fv .g-kachel', b).forEach(k => k.classList.toggle('an', k.dataset.wert === (p.className || '')));
      }
    }
    if (ui.reiter === 'tabellenlayout'){
      const z = aktZelle(); if (z){ const h = $('[data-cmd="zellHoehe"]', b), w = $('[data-cmd="zellBreite"]', b); if (document.activeElement !== h) h.value = (z.parentNode.offsetHeight * .75 / CM).toFixed(1); if (document.activeElement !== w) w.value = (z.offsetWidth * .75 / CM).toFixed(1); }
    }
    if (ui.reiter === 'bildformat' && ui.bild){ const h = $('[data-cmd="bildHoehe"]', b), w = $('[data-cmd="bildBreite"]', b); if (document.activeElement !== h) h.value = (ui.bild.offsetHeight * .75 / CM).toFixed(1); if (document.activeElement !== w) w.value = (ui.bild.offsetWidth * .75 / CM).toFixed(1); }
    zellenZeigen();
  }
  function zellenZeigen(){
    const L = zellAuswahl(), mehr = L.length > 1;
    $$('.zsel', T()).forEach(z => { if (!mehr || !L.includes(z)) z.classList.remove('zsel'); });
    $$('table.mehr', T()).forEach(t => { if (!mehr || t !== L[0].closest('table')) t.classList.remove('mehr'); });
    if (mehr){ L.forEach(z => z.classList.add('zsel')); L[0].closest('table').classList.add('mehr'); }
  }

  /* ---------- Zeichen formatieren ---------- */
  /* Ohne Markierung: steht die Schreibmarke in einem Wort, gilt der Befehl für das ganze Wort (wie im echten Word) */
  function wortBereich(r){
    if (!r.collapsed || r.startContainer.nodeType !== 3) return null;
    const t = r.startContainer.data, i = r.startOffset, w = /[\p{L}\p{N}]/u;
    if (!(i > 0 && i < t.length && w.test(t[i - 1]) && w.test(t[i]))) return null;
    let a = i, b = i; while (a > 0 && w.test(t[a - 1])) a--; while (b < t.length && w.test(t[b])) b++;
    const n = document.createRange(); n.setStart(r.startContainer, a); n.setEnd(r.startContainer, b); return n;
  }
  function jeBereich(fn){
    const z = zellAuswahl(), r = holeAuswahl();
    if (z.length > 1){
      const a = [getSelection().anchorNode, getSelection().anchorOffset, getSelection().focusNode, getSelection().focusOffset];
      z.forEach(td => { if (!td.textContent.trim() && !$('img', td)) return; const n = document.createRange(); n.selectNodeContents(td); const s = getSelection(); s.removeAllRanges(); s.addRange(n); fn(); });
      try { getSelection().setBaseAndExtent(a[0], a[1], a[2], a[3]); } catch (e) { getSelection().setBaseAndExtent($('p', z[0]), 0, $('p', z[z.length - 1]), 0); }
      return;
    }
    const w = wortBereich(r);
    if (w){ const a = [r.startContainer, r.startOffset]; const s = getSelection(); s.removeAllRanges(); s.addRange(w); fn(); const e = echteAuswahl(); if (e){ if (istIn(a[0]) && a[0].length >= a[1]){ const n = document.createRange(); n.setStart(a[0], a[1]); s.removeAllRanges(); s.addRange(n); } else { e.collapse(false); } } return; }
    fn();
  }
  function zeichen(cmd, wert){
    aendere(() => jeBereich(() => { document.execCommand('styleWithCSS', false, false); document.execCommand(cmd, false, wert); }));
  }
  function farbeWeg(){
    aendere(() => jeBereich(() => {
      document.execCommand('styleWithCSS', false, false); document.execCommand('foreColor', false, '#010203');
      $$('font', T()).forEach(f => { if (/#010203|rgb\(1, 2, 3\)/i.test(f.getAttribute('color') || '')){ f.removeAttribute('color'); if (!f.attributes.length) entpacke(f); } });
      $$('[style*="color"]', T()).forEach(s => { if (s.style.color === 'rgb(1, 2, 3)') s.style.color = ''; });
    }));
  }
  /* Schriftgrad in Punkten: Der Browser kennt nur 7 Stufen – Stufe 7 dient als Marke und wird durch die echte Grösse ersetzt */
  function fontMarken(gr){
    const L = $$('font[size="7"]', T()); if (!L.length) return;
    const r = echteAuswahl(), a = r && [r.startContainer, r.startOffset, r.endContainer, r.endOffset];
    L.forEach(f => {
      const s = document.createElement('span'); s.style.fontSize = gr + 'pt';
      if (f.getAttribute('color')) s.style.color = f.getAttribute('color');
      if (f.getAttribute('face')) s.style.fontFamily = W.SCHRIFTEN[f.getAttribute('face')] || f.getAttribute('face');
      $$('[style*="font-size"]', f).forEach(x => { x.style.fontSize = ''; if (!x.getAttribute('style')) x.removeAttribute('style'); });
      if (a){ if (a[0] === f) a[0] = s; if (a[2] === f) a[2] = s; }
      s.append(...f.childNodes); f.replaceWith(s);
    });
    if (a) try { const n = document.createRange(); n.setStart(a[0], a[1]); n.setEnd(a[2], a[3]); const s = getSelection(); s.removeAllRanges(); s.addRange(n); } catch (e) {}
  }
  function schriftgrad(gr){
    holeAuswahl();
    const nurMarke = echteAuswahl().collapsed && !wortBereich(echteAuswahl()) && zellAuswahl().length < 2;
    aendere(() => jeBereich(() => {
      document.execCommand('styleWithCSS', false, false); document.execCommand('fontSize', false, '7');
      if (!nurMarke) fontMarken(gr);
    }));
    ui.pend = nurMarke ? { gr } : null;
    zustand();
  }
  function gradSchritt(rauf){
    const r = holeAuswahl(); let n = r.startContainer; if (n.nodeType === 1 && n.childNodes[r.startOffset]) n = n.childNodes[r.startOffset];
    const g = ui.pend && ui.pend.gr || schriftAn(n).gr, L = W.GRADE;
    schriftgrad(rauf ? (L.find(v => v > g) || g + 8) : ([...L].reverse().find(v => v < g) || Math.max(1, g - 1)));
  }
  function formatWeg(){
    aendere(() => {
      D.flags.formatWeg = true;
      /* Leere Zeile: alles zurück auf normal (sonst ginge die grosse, farbige Titelschrift weiter) */
      const leer = aktBlock(); if (echteAuswahl() && echteAuswahl().collapsed && leer && !leer.textContent && !$('img', leer)){ leer.innerHTML = '<br>'; leer.removeAttribute('class'); leer.removeAttribute('style'); delete leer.dataset.za; delete leer.dataset.liste; cursorIn(leer, true); return; }
      jeBereich(() => document.execCommand('removeFormat'));
      const r = echteAuswahl();
      $$('span[style], font', T()).forEach(s => { if (r && r.intersectsNode(s) && !r.collapsed && !s.classList.contains('rf')){ const x = document.createRange(); x.selectNode(s); if (r.toString().includes(s.textContent)) entpacke(s); } });
      bloecke().forEach(p => { p.removeAttribute('class'); p.style.textAlign = ''; if (!p.getAttribute('style')) p.removeAttribute('style'); p.removeAttribute('data-za'); });
    });
  }

  /* ---------- Absätze ---------- */
  function absatz(fn){ aendere(() => bloecke().forEach(fn)); }
  function ausrichten(a){
    if (ui.kf){ D[ui.kf].a = { left:'l', center:'c', right:'r' }[a] || 'l'; const f = $('#kf-feld'); $$(`.w-kf.${ui.kf} .w-kft`).forEach(x => { x.style.textAlign = a; }); f.focus(); speichern(); return; }
    absatz(p => { p.style.textAlign = a === 'left' ? '' : a; if (!p.getAttribute('style')) p.removeAttribute('style'); });
  }
  function liste(art){
    const L = (holeAuswahl(), bloecke()), an = L.length && L.every(p => p.dataset.liste === art);
    absatz(p => { if (an) delete p.dataset.liste; else p.dataset.liste = art; });
  }
  function vorlage(id){
    absatz(p => {
      if (id) p.className = id; else p.removeAttribute('class');
      delete p.dataset.liste;
      $$('span[style], font', p).forEach(s => { if (s.classList.contains('rf')) return; if (s.tagName === 'SPAN'){ s.style.fontSize = ''; s.style.fontFamily = ''; if (id) s.style.color = ''; if (!s.getAttribute('style')) entpacke(s); } else { s.removeAttribute('face'); if (id) s.removeAttribute('color'); if (!s.attributes.length) entpacke(s); } });
    });
  }

  /* ---------- Tabellen ---------- */
  function raster(t){
    const M = [];
    Array.from(t.rows).forEach((tr, z) => { M[z] = M[z] || []; let c = 0; Array.from(tr.cells).forEach(td => { while (M[z][c]) c++; for (let i = 0; i < td.rowSpan; i++) for (let j = 0; j < td.colSpan; j++){ (M[z + i] = M[z + i] || [])[c + j] = td; } c += td.colSpan; }); });
    M.length = t.rows.length;
    return M;
  }
  function platz(M, td){ for (let z = 0; z < M.length; z++){ const s = M[z].indexOf(td); if (s >= 0) return { z, s, zh:td.rowSpan, sb:td.colSpan }; } return { z:0, s:0, zh:1, sb:1 }; }
  const neueZelle = vor => { const td = document.createElement('td'); td.innerHTML = '<p><br></p>'; if (vor){ if (vor.style.verticalAlign) td.style.verticalAlign = vor.style.verticalAlign; const p = $('p', vor); if (p && p.style.textAlign) td.firstChild.style.textAlign = p.style.textAlign; } return td; };
  const spalten = t => { let g = $('colgroup', t); if (!g){ g = document.createElement('colgroup'); const M = raster(t), n = Math.max(...M.map(z => z.length)); for (let i = 0; i < n; i++) g.append(document.createElement('col')); t.prepend(g); } return Array.from(g.children); };
  const colB = c => parseFloat(c.style.width) || 60;
  function tabelleEinfuegen(s, z){
    aendere(() => {
      const m = seitenMass(), b = m.b - m.l - m.r;
      const t = document.createElement('table'); t.className = 'w-tab'; t.dataset.fv = 'raster';
      t.innerHTML = '<colgroup>' + Array.from({ length:s }, () => `<col style="width:${(b / s).toFixed(1)}pt">`).join('') + '</colgroup><tbody>' + Array.from({ length:z }, () => '<tr>' + '<td><p><br></p></td>'.repeat(s) + '</tr>').join('') + '</tbody>';
      let p = aktBlock(); const inTab = aktTabelle();
      if (inTab) inTab.after(document.createElement('p'), t);
      else if (p && !p.dataset.umbruch && !p.textContent.trim() && !$('img', p)) p.replaceWith(t); else if (p) p.after(t); else T().append(t);
      cursorIn($('td p', t), true);
      D.flags.tabelle = true;
    });
    hinweis('Mit der Taste Tab ⇥ springst du ins nächste Feld.', 4500);
  }
  function tabBefehl(fn){ const td = (holeAuswahl(), aktZelle()); if (!td){ hinweis('Tippe zuerst in eine Tabelle.'); return; } aendere(() => fn(td.closest('table'), td)); }
  function zeileEin(t, td, unten){
    const M = raster(t), L = zellAuswahl(), q = L.rechteck, p = platz(M, td);
    const z = unten ? (q ? q.z1 : p.z + p.zh - 1) + 1 : (q ? q.z0 : p.z), n = M[0].length, vor = M[Math.min(M.length - 1, Math.max(0, unten ? z - 1 : z))];
    const tr = document.createElement('tr'); if (vor[0] && vor[0].parentNode.style.height) tr.style.height = t.rows[Math.min(M.length - 1, Math.max(0, unten ? z - 1 : z))].style.height;
    for (let c = 0; c < n; c++){
      const o = z > 0 && M[z - 1] ? M[z - 1][c] : null, u = M[z] ? M[z][c] : null;
      if (o && o === u){ if (c === 0 || M[z][c - 1] !== o) o.rowSpan++; continue; }
      tr.append(neueZelle(vor[c]));
    }
    if (z < t.rows.length) t.rows[z].before(tr); else t.tBodies[0].append(tr);
    cursorIn($('p', tr) || $('p', t), true);
    D.flags.zeileEin = true;
  }
  function spalteEin(t, td, rechts){
    const M = raster(t), L = zellAuswahl(), q = L.rechteck, p = platz(M, td), S = spalten(t);
    const s = rechts ? (q ? q.s1 : p.s + p.sb - 1) + 1 : (q ? q.s0 : p.s);
    for (let z = 0; z < M.length; z++){
      const l = s > 0 ? M[z][s - 1] : null, r = M[z][s] || null;
      if (l && l === r){ if (z === 0 || M[z - 1][s] !== l) l.colSpan++; continue; }
      const neu = neueZelle(l || r);
      let c = s, ziel = null; while (c < M[z].length){ const x = M[z][c]; if (x.parentNode === t.rows[z]){ ziel = x; break; } c++; }
      if (ziel) ziel.before(neu); else t.rows[z].append(neu);
    }
    const summe = S.reduce((a, c) => a + colB(c), 0), neuC = document.createElement('col'), b = summe / (S.length + 1);
    S.forEach(c => { c.style.width = (colB(c) * summe / (summe + b)).toFixed(1) + 'pt'; }); neuC.style.width = (b * summe / (summe + b)).toFixed(1) + 'pt';
    if (S[s]) S[s].before(neuC); else S[S.length - 1].after(neuC);
    cursorIn($('p', raster(t)[p.z][s]), true);
    D.flags.spalteEin = true;
  }
  function zeilenWeg(t, z0, z1){
    if (z1 - z0 + 1 >= t.rows.length) return tabelleWeg(t);
    const M = raster(t), gesehen = new Set();
    for (let z = z0; z <= z1; z++) M[z].forEach(td => {
      if (gesehen.has(td)) return; gesehen.add(td);
      const p = platz(M, td), a = Math.max(p.z, z0), b = Math.min(p.z + p.zh - 1, z1), weg = b - a + 1;
      if (weg >= p.zh) return;
      if (p.z >= z0){ const ziel = t.rows[z1 + 1]; let c = p.s + p.sb, vor = null; while (c < M[z1 + 1].length){ if (M[z1 + 1][c].parentNode === ziel){ vor = M[z1 + 1][c]; break; } c++; } if (vor) vor.before(td); else ziel.append(td); }
      td.rowSpan = p.zh - weg;
    });
    for (let z = z1; z >= z0; z--) t.rows[z].remove();
    cursorIn($('p', t.rows[Math.min(z0, t.rows.length - 1)]) || $('p', t), true);
  }
  function spaltenWeg(t, s0, s1){
    const M = raster(t); if (s1 - s0 + 1 >= M[0].length) return tabelleWeg(t);
    new Set(M.flat()).forEach(td => { const p = platz(M, td), weg = Math.min(p.s + p.sb - 1, s1) - Math.max(p.s, s0) + 1; if (weg <= 0) return; if (weg >= p.sb) td.remove(); else td.colSpan = p.sb - weg; });
    spalten(t).slice(s0, s1 + 1).forEach(c => c.remove());
    cursorIn($('p', t), true);
  }
  function tabelleWeg(t){ const p = document.createElement('p'); p.innerHTML = '<br>'; t.replaceWith(p); cursorIn(p); }
  function verbinden(){
    const L = (holeAuswahl(), zellAuswahl());
    if (L.length < 2){ hinweis('Markiere zuerst mindestens zwei Zellen: Drücke in die erste Zelle und ziehe bis zur letzten.', 5500); return; }
    aendere(() => {
      const q = L.rechteck, a = L[0], inhalt = L.flatMap(td => $$(':scope > p', td)).filter(p => p.textContent.trim() || $('img', p));
      L.slice(1).forEach(td => td.remove());
      a.colSpan = q.s1 - q.s0 + 1; a.rowSpan = q.z1 - q.z0 + 1;
      if (inhalt.length) a.replaceChildren(...inhalt); else a.innerHTML = '<p><br></p>';
      a.classList.remove('zsel');
      cursorIn($('p', a)); D.flags.verbunden = true;
    });
  }
  function teilen(){
    tabBefehl((t, td) => {
      const M = raster(t), p = platz(M, td);
      if (p.zh === 1 && p.sb === 1){ hinweis('Diese Zelle ist nicht verbunden.'); return; }
      td.colSpan = 1; td.rowSpan = 1;
      for (let z = p.z; z < p.z + p.zh; z++) for (let s = p.s; s < p.s + p.sb; s++){
        if (z === p.z && s === p.s) continue;
        const neu = neueZelle(td); let vor = null, c = p.s + p.sb; while (c < M[z].length){ if (M[z][c].parentNode === t.rows[z]){ vor = M[z][c]; break; } c++; }
        if (vor) vor.before(neu); else t.rows[z].append(neu);
      }
    });
  }
  function auswaehlen(w){
    holeAuswahl(); const td = aktZelle(); if (!td) return;
    const t = td.closest('table'), M = raster(t), p = platz(M, td), n = M[0].length - 1, m = M.length - 1;
    const [a, b] = w === 'zelle' ? [td, td] : w === 'zeile' ? [M[p.z][0], M[p.z][n]] : w === 'spalte' ? [M[0][p.s], M[m][p.s]] : [M[0][0], M[m][n]];
    const pb = $$('p', b).pop();
    T().focus({ preventScroll:true });
    getSelection().setBaseAndExtent($('p', a), 0, pb, pb.childNodes.length);
    ui.range = getSelection().getRangeAt(0).cloneRange(); D.flags['wahl_' + w] = true; hCache = null; zustand();
  }
  const zielZellen = () => { const L = zellAuswahl(); return L.length ? L : aktZelle() ? [aktZelle()] : []; };

  /* Spaltenbreite mit der Maus ziehen */
  function spaltenRand(e){
    const td = e.target.closest && e.target.closest('#text td'); if (!td) return null;
    const r = td.getBoundingClientRect(), n = e.pointerType === 'touch' ? 9 : 4, t = td.closest('table'), M = raster(t), p = platz(M, td);
    if (Math.abs(e.clientX - r.right) <= n) return { t, i:p.s + p.sb - 1 };
    if (Math.abs(e.clientX - r.left) <= n && p.s > 0) return { t, i:p.s - 1 };
    return null;
  }

  /* ---------- Bilder ---------- */
  function setzeBildEin(src, b, h){
    aendere(() => {
      const m = seitenMass(), max = m.b - m.l - m.r, v = Math.min(1, max / b, 300 / h);
      const img = document.createElement('img'); img.src = src; img.alt = ''; img.draggable = false; img.style.width = (b * v).toFixed(1) + 'pt'; img.style.height = (h * v).toFixed(1) + 'pt';
      const r = echteAuswahl(); if (ui.bild && istIn(ui.bild)){ r.setStartAfter(ui.bild); r.collapse(true); } else r.deleteContents();     // ist noch ein Bild gewählt, kommt das neue daneben
      r.insertNode(img);
      const p = blockVon(img); if (p) $$('br', p).forEach(x => { if (x === p.lastChild || !p.textContent) x.remove(); });
      ui.bild = img; D.flags.bild = true;
    });
    waehleBild(ui.bild);
  }
  function bildAusBlob(blob){
    if (!blob || !/^image\//.test(blob.type || '')){ hinweis('Das ist kein Bild.'); return; }
    const url = URL.createObjectURL(blob), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); hinweis('Dieses Bild kann nicht geöffnet werden.'); };
    img.onload = () => {
      URL.revokeObjectURL(url);
      const v = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * v)); c.height = Math.max(1, Math.round(img.naturalHeight * v));
      const g = c.getContext('2d'), png = blob.type === 'image/png' && c.width * c.height < 250000;
      if (!png){ g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
      g.drawImage(img, 0, 0, c.width, c.height);
      const src = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.78);
      if (holeHTML().length + src.length + andereGroesse() > SPEICHER_MAX - 30000){ hinweis('Im Übungsraum hat es keinen Platz mehr für noch ein Foto. Lösche ein Foto oder nimm ein Piktogramm.', 6000); return; }
      D.flags.foto = true; setzeBildEin(src, c.width * .75, c.height * .75);
    };
    img.src = url;
  }
  function waehleBild(img){
    ui.bild = img || null;
    if (img){ const r = document.createRange(); r.selectNode(img); T().focus({ preventScroll:true }); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ui.range = r.cloneRange(); }
    hCache = null; renderBild(); zustand();
  }
  function renderBild(){
    const a = $('#rahmen'); if (!a) return;
    if (!ui.bild || !istIn(ui.bild)){ ui.bild = null; a.innerHTML = ''; return; }
    const d = $('#doc').getBoundingClientRect(), r = ui.bild.getBoundingClientRect(), s = ui.s;
    a.innerHTML = `<div class="pp-sel" style="left:${(r.left - d.left) / s}px;top:${(r.top - d.top) / s}px;width:${r.width / s}px;height:${r.height / s}px">${['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map(g => `<i class="pp-griff g-${g}" data-g="${g}"></i>`).join('')}</div>`;
  }
  function bildUmbruch(w){
    if (!ui.bild) return;
    const i = ui.bild; merke();
    if (w === 'zeile'){ delete i.dataset.um; delete i.dataset.seite; } else { i.dataset.um = w; if (!i.dataset.seite) i.dataset.seite = w === 'quadrat' ? 'l' : 'c'; const p = blockVon(i); if (p && p.firstChild !== i) p.prepend(i); if (p && !p.textContent.trim()){ const n = p.nextElementSibling; if (w === 'quadrat' && n && n.tagName === 'P' && n.textContent.trim()){ n.prepend(i); if (!p.childNodes.length) p.remove(); } else if (!$('br', p)) p.append(document.createElement('br')); } }
    D.flags.umbruch = w !== 'zeile'; nach_(); waehleBild(i);
  }
  function bildAusrichten(a){
    const i = ui.bild; if (!i) return; merke();
    if (!i.dataset.um){ const p = blockVon(i); if (p) p.style.textAlign = { l:'', c:'center', r:'right' }[a]; }
    else { if (i.dataset.um === 'quadrat' && a === 'c'){ i.dataset.um = 'obenunten'; hinweis('In der Mitte steht der Text im Übungsraum über und unter dem Bild.', 4500); } i.dataset.seite = a; }
    D.flags.bildAusgerichtet = true; nach_(); waehleBild(i);
  }
  function bildWeg(){ const i = ui.bild; if (!i) return; merke(); const p = blockVon(i); i.remove(); ui.bild = null; if (p && !p.childNodes.length) p.innerHTML = '<br>'; if (p) cursorIn(p); nach_(); }
  function bildMass(b, h){ const i = ui.bild, m = seitenMass(), max = m.b - m.l - m.r; const v = i.offsetWidth / i.offsetHeight; if (b == null) b = h * v; if (h == null) h = b / v; if (b > max){ h *= max / b; b = max; } i.style.width = b.toFixed(1) + 'pt'; i.style.height = h.toFixed(1) + 'pt'; }

  /* ---------- Suchen und Ersetzen ---------- */
  function ersetzenDialog(){
    const h = dialog('Suchen und Ersetzen', `<div class="w-suche"><label>Suchen nach:<input type="text" data-f="s"></label><label>Ersetzen durch:<input type="text" data-f="e"></label></div>
      <div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="alle">Alle ersetzen</button><button type="button" class="d-knopf" data-d="weg">Schliessen</button></div>`, 'schmal');
    const s = $('[data-f="s"]', h), e = $('[data-f="e"]', h), r = auswahl();
    if (r && !r.collapsed && r.toString().length < 40) s.value = r.toString().trim();
    s.focus();
    $('[data-d="weg"]', h).onclick = schliesseDialog;
    $('[data-d="alle"]', h).onclick = () => {
      const q = s.value; if (!q){ s.focus(); return; }
      merke(); let n = 0;
      T().normalize();
      const w = document.createTreeWalker(T(), 4), L = []; while (w.nextNode()) L.push(w.currentNode);
      const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      L.forEach(x => { const t = x.data.replace(re, m => { n++; const w = e.value; return m[0] !== m[0].toLowerCase() && w && q[0] === q[0].toLowerCase() ? w[0].toUpperCase() + w.slice(1) : w; }); if (t !== x.data) x.data = t; });
      if (n) D.flags.ersetzt = true; ui.range = null;
      nach_(); schliesseDialog();
      hinweis(n ? `${n} ${n === 1 ? 'Stelle' : 'Stellen'} ersetzt.` : `«${q}» kommt im Text nicht vor.`, 4500);
    };
  }

  /* ---------- Befehle ---------- */
  const heute = () => new Date().toLocaleDateString('de-CH', { day:'numeric', month:'long', year:'numeric' });
  function einfuegenText(t){ aendere(() => document.execCommand('insertText', false, t)); }
  function befehl(cmd, knopf){
    const wert = knopf && knopf.dataset ? knopf.dataset.wert : null;
    if (ui.kf && !['links', 'zentriert', 'rechts', 'blocksatz', 'kfZu', 'seitenzahl', 'kopfzeile', 'fusszeile', 'rueckgaengig', 'wiederholen'].includes(cmd)) schliesseKF(true);
    switch (cmd){
      case 'rueckgaengig': rueckgaengig(); break;
      case 'wiederholen': wiederholen(); break;
      case 'kopieren': holeAuswahl(); document.execCommand('copy'); D.flags.kopiert = true; hinweis('Kopiert. Mit «Einfügen» setzt du es an einer anderen Stelle ein.'); break;
      case 'ausschneiden': holeAuswahl(); merke(); document.execCommand('cut'); D.flags.kopiert = true; nach_(); break;
      case 'einfuegenAblage': einfuegenKnopf(); break;
      case 'fett': zeichen('bold'); break;
      case 'kursiv': zeichen('italic'); break;
      case 'unterstrichen': zeichen('underline'); break;
      case 'groesser': gradSchritt(true); break;
      case 'kleiner': gradSchritt(false); break;
      case 'schriftfarbe': zeichen('foreColor', '#' + ui.farbe); break;
      case 'schriftfarbeMenu': farbMenue(knopf.closest('.b-farbe'), 'text', f => { if (f === 'auto') farbeWeg(); else { ui.farbe = f; zeichen('foreColor', '#' + f); renderBand(); } }); break;
      case 'marker': zeichen('hiliteColor', '#' + ui.marker); break;
      case 'markerMenu': farbMenue(knopf.closest('.b-farbe'), 'marker', f => { if (f === 'ohne') zeichen('hiliteColor', 'transparent'); else { ui.marker = f; zeichen('hiliteColor', '#' + f); renderBand(); } }); break;
      case 'formatWeg': formatWeg(); break;
      case 'aufzaehlung': liste('punkt'); break;
      case 'nummerierung': liste('nummer'); break;
      case 'links': ausrichten('left'); break;
      case 'zentriert': ausrichten('center'); break;
      case 'rechts': ausrichten('right'); break;
      case 'blocksatz': ausrichten('justify'); break;
      case 'zeilenabstand': { const p = aktBlock(), z = p && p.dataset.za || ''; oeffneMenue(knopf, ['1', '1.15', '1.5', '2', '2.5', '3'].map(v => zeile(v, (z === v ? '✓ ' : '') + (v.includes('.') ? v : v + '.0'))).join(''), v => absatz(q => { q.dataset.za = v; })); break; }
      case 'vorlage': vorlage(wert); break;
      case 'ersetzen': ersetzenDialog(); break;
      case 'seitenumbruch': aendere(() => { document.execCommand('insertParagraph'); const p = aktBlock(); if (p && !aktTabelle()) p.dataset.umbruch = '1'; D.flags.seitenumbruch = true; }); { const p = aktBlock(); if (p) p.scrollIntoView({ block:'center' }); } break;
      case 'tabelle': tabelleMenue(knopf); break;
      case 'bilder': oeffneMenue(knopf, `<p class="m-titel">Bild einfügen von</p>${zeile('geraet', 'Dieses Gerät …', ICON.bilder)}${zeile('stock', 'Stockbilder …', ICON.piktogramme)}${zeile('online', 'Onlinebilder …', ICON.bilder)}`, w => { if (w === 'geraet') $('#datei-bild').click(); else if (w === 'stock') pikto(); else onlineDialog(); }); break;
      case 'piktogramme': pikto(); break;
      case 'kopfzeile': schliesseKF(); oeffneKF('kopf'); break;
      case 'fusszeile': schliesseKF(); oeffneKF('fuss'); break;
      case 'kfZu': schliesseKF(true); break;
      case 'seitenzahl': oeffneMenue(knopf, `<p class="m-titel">Seitenanfang</p>${zeile('oben|l', 'Links')}${zeile('oben|c', 'Mitte')}${zeile('oben|r', 'Rechts')}<p class="m-titel">Seitenende</p>${zeile('unten|l', 'Links')}${zeile('unten|c', 'Mitte')}${zeile('unten|r', 'Rechts')}<hr>${zeile('weg', 'Seitenzahlen entfernen')}`, w => {
          merke(); if (w === 'weg') D.nr = null; else { const [wo, a] = w.split('|'); D.nr = { wo, a }; }
          hCache = null; seitenUmbruch(); speichern(); anl.spaeterPruefen();
          if (D.nr){ const e = $$('.w-nr')[0]; if (e) e.scrollIntoView({ block:'center' }); hinweis(D.nr.wo === 'unten' ? 'Die Seitenzahl steht jetzt unten auf jeder Seite.' : 'Die Seitenzahl steht jetzt oben auf jeder Seite.', 4500); }
        }); break;
      case 'datum': oeffneDatum(); break;
      case 'symbol': oeffneMenue(knopf, `<div class="w-symbole">${W.SYMBOLE.map(s => `<button type="button" data-w="${s}">${s}</button>`).join('')}</div>`, w => { einfuegenText(w); D.flags.symbol = true; }); break;
      case 'seitenfarbe': farbMenue(knopf, 'fuell', f => { merke(); D.seite.farbe = f === 'ohne' ? null : f; hCache = null; seitenUmbruch(); speichern(); anl.spaeterPruefen(); }); break;
      case 'seitenrahmen': farbMenue(knopf, 'fuell', f => { merke(); D.seite.rahmen = f === 'ohne' ? null : f; hCache = null; seitenUmbruch(); speichern(); anl.spaeterPruefen(); }); $('.pp-menue').insertAdjacentHTML('afterbegin', '<p class="m-titel">Rahmen um die Seite – Farbe wählen</p>'); { const l = $('.pp-menue [data-w="ohne"]'); if (l) l.textContent = 'Ohne Rahmen'; } break;
      case 'seitenraender': oeffneMenue(knopf, Object.keys(W.RAENDER).map(k => { const R = W.RAENDER[k]; return zeile(k, `<span>${D.seite.rand === k ? '✓ ' : ''}<b>${R.name}</b><br><small>oben ${R.cm[0]} cm, unten ${R.cm[1]} cm, links und rechts ${R.cm[2]} cm</small></span>`); }).join(''), w => { merke(); D.seite.rand = w; tabellenEinpassen(); masse(); nach_(); }); break;
      case 'ausrichtung': oeffneMenue(knopf, zeile('hoch', (D.seite.quer ? '' : '✓ ') + 'Hochformat') + zeile('quer', (D.seite.quer ? '✓ ' : '') + 'Querformat'), w => { merke(); const alt = seitenMass(); D.seite.quer = w === 'quer'; tabellenEinpassen(alt); masse(); nach_(); }); break;
      case 'tabvorlage': tabBefehl(t => { t.dataset.fv = wert; delete t.dataset.rahmen; D.flags.tabvorlage = wert !== 'raster'; }); renderBand(); break;
      case 'schattierung': tabBefehl(() => { zielZellen().forEach(td => { td.style.backgroundColor = '#' + ui.schatt; }); }); break;
      case 'schattierungMenu': farbMenue(knopf.closest('.b-farbe'), 'fuell', f => { tabBefehl(() => { zielZellen().forEach(td => { td.style.backgroundColor = f === 'ohne' ? '' : '#' + f; if (!td.getAttribute('style')) td.removeAttribute('style'); }); }); if (f !== 'ohne') ui.schatt = f; renderBand(); }); break;
      case 'rahmen': oeffneMenue(knopf, zeile('alle', 'Alle Rahmenlinien') + zeile('aussen', 'Rahmenlinien aussen') + zeile('keine', 'Kein Rahmen'), w => tabBefehl(t => { t.dataset.rahmen = w; })); break;
      case 'auswaehlen': oeffneMenue(knopf, zeile('zelle', 'Zelle auswählen') + zeile('spalte', 'Spalte auswählen') + zeile('zeile', 'Zeile auswählen') + zeile('tabelle', 'Tabelle auswählen'), auswaehlen); break;
      case 'tabLoeschen': oeffneMenue(knopf, zeile('spalten', 'Spalten löschen') + zeile('zeilen', 'Zeilen löschen') + zeile('tabelle', 'Tabelle löschen'), w => tabBefehl((t, td) => { const L = zellAuswahl(), p = platz(raster(t), td), q = L.rechteck || { z0:p.z, z1:p.z + p.zh - 1, s0:p.s, s1:p.s + p.sb - 1 }; if (w === 'tabelle') tabelleWeg(t); else if (w === 'zeilen') zeilenWeg(t, q.z0, q.z1); else spaltenWeg(t, q.s0, q.s1); })); break;
      case 'darueber': tabBefehl((t, td) => zeileEin(t, td, false)); break;
      case 'darunter': tabBefehl((t, td) => zeileEin(t, td, true)); break;
      case 'spalteLinks': tabBefehl((t, td) => spalteEin(t, td, false)); break;
      case 'spalteRechts': tabBefehl((t, td) => spalteEin(t, td, true)); break;
      case 'verbinden': verbinden(); break;
      case 'teilen': teilen(); break;
      case 'spaltenVerteilen': tabBefehl(t => { const S = spalten(t), b = S.reduce((a, c) => a + colB(c), 0) / S.length; S.forEach(c => { c.style.width = b.toFixed(1) + 'pt'; }); D.flags.verteilt = true; }); break;
      case 'zellAusrichtung': { const [v, h] = wert.split('|'); tabBefehl(() => zielZellen().forEach(td => { td.style.verticalAlign = v === 'top' ? '' : v; $$('p', td).forEach(p => { p.style.textAlign = h === 'left' ? '' : h; }); D.flags.zellAusrichtung = true; })); break; }
      case 'textumbruch': oeffneMenue(knopf, zeile('zeile', 'Mit Text in Zeile') + zeile('quadrat', 'Quadrat') + zeile('obenunten', 'Oben und unten'), bildUmbruch); break;
      case 'bildAusrichten': oeffneMenue(knopf, zeile('l', 'Linksbündig') + zeile('c', 'Horizontal zentrieren') + zeile('r', 'Rechtsbündig'), bildAusrichten); break;
      case 'bildWeg': bildWeg(); break;
      case 'zoomPlus': case 'zoomMinus': { const s = Math.round(ui.s * 10) / 10 + (cmd === 'zoomPlus' ? .1 : -.1); ui.zoom = Math.max(.5, Math.min(2, s)); masse(); break; }
    }
  }
  function tabellenEinpassen(){ const m = seitenMass(), b = m.b - m.l - m.r; $$('table', T()).forEach(t => { const S = spalten(t), s = S.reduce((a, c) => a + colB(c), 0); S.forEach(c => { c.style.width = (colB(c) * b / s).toFixed(1) + 'pt'; }); }); $$('img', T()).forEach(i => { const w = i.offsetWidth * .75; if (w > b){ const v = b / w; i.style.width = (w * v).toFixed(1) + 'pt'; i.style.height = (i.offsetHeight * .75 * v).toFixed(1) + 'pt'; } }); }
  function tabelleMenue(knopf){
    const m = oeffneMenue(knopf, `<p class="m-titel" id="tab-gr">Tabelle einfügen</p><div class="w-gitter">${Array.from({ length:8 }, (_, z) => Array.from({ length:10 }, (_, s) => `<button type="button" data-w="${s + 1}x${z + 1}" title="${s + 1} Spalten, ${z + 1} Zeilen"></button>`).join('')).join('')}</div><hr>${zeile('dialog', 'Tabelle einfügen …', ICON.tabelle)}`,
      w => { if (w === 'dialog') return tabelleDialog(); const [s, z] = w.split('x').map(Number); tabelleEinfuegen(s, z); });
    const zeig = e => { const b = e.target.closest('.w-gitter [data-w]'); if (!b) return; const [s, z] = b.dataset.w.split('x').map(Number); $$('.w-gitter button', m).forEach(k => { const [a, c] = k.dataset.w.split('x').map(Number); k.classList.toggle('an', a <= s && c <= z); }); $('#tab-gr').textContent = `${s} × ${z} Tabelle`; $('#tab-gr').title = `${s} Spalten, ${z} Zeilen`; };
    m.addEventListener('pointerover', zeig); m.addEventListener('pointerdown', zeig);
  }
  function tabelleDialog(){
    const h = dialog('Tabelle einfügen', `<div class="w-suche"><label>Spaltenanzahl:<input type="number" data-f="s" min="1" max="12" value="5"></label><label>Zeilenanzahl:<input type="number" data-f="z" min="1" max="40" value="2"></label></div>
      <div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="ok">OK</button><button type="button" class="d-knopf" data-d="weg">Abbrechen</button></div>`, 'schmal');
    const n = (f, max) => Math.max(1, Math.min(max, Math.round(+$(`[data-f="${f}"]`, h).value) || 1));
    $('[data-d="weg"]', h).onclick = schliesseDialog;
    $('[data-d="ok"]', h).onclick = () => { const s = n('s', 12), z = n('z', 40); schliesseDialog(); tabelleEinfuegen(s, z); };
  }
  function pikto(){ U.piktoDialog(z => setzeBildEin(U.piktoBild(z), 90, 90)); }
  function onlineDialog(){
    const h = dialog('Onlinebilder', `<p class="d-text">Im <b>echten Word</b> kannst du hier im Internet nach Bildern suchen. Im Übungsraum geht das nicht.</p>
      <p class="d-text">Nimm hier <b>Piktogramme</b> oder ein Foto von <b>diesem Gerät</b>. Und denk daran: Wenn du später ein Bild aus dem Internet nimmst, schreibst du klein dazu, woher es ist.</p>
      <div class="d-fuss"><button type="button" class="d-knopf haupt" data-d="pikto">Piktogramme öffnen</button><button type="button" class="d-knopf" data-d="weg">Schliessen</button></div>`);
    $('[data-d="pikto"]', h).onclick = () => { schliesseDialog(); pikto(); };
    $('[data-d="weg"]', h).onclick = schliesseDialog;
  }
  function oeffneDatum(){
    const d = new Date(), L = [d.toLocaleDateString('de-CH', { day:'2-digit', month:'2-digit', year:'numeric' }), d.toLocaleDateString('de-CH', { weekday:'long', day:'numeric', month:'long', year:'numeric' }), heute(), d.toLocaleTimeString('de-CH', { hour:'2-digit', minute:'2-digit' })];
    const h = dialog('Datum und Uhrzeit', `<p class="d-text">Verfügbare Formate:</p><div class="w-daten">${L.map((x, i) => `<button type="button" data-x="${i}">${esc(x)}</button>`).join('')}</div>`, 'schmal');
    $('.w-daten', h).onclick = e => { const b = e.target.closest('[data-x]'); if (!b) return; schliesseDialog(); einfuegenText(L[+b.dataset.x]); D.flags.datum = true; anl.spaeterPruefen(); };
  }

  /* ---------- Kopieren und Einfügen ---------- */
  function kopierEreignis(e){
    const r = echteAuswahl(); if (!r || r.collapsed || ui.kf) return;
    if (e.type === 'cut') merke();
    const L = zellAuswahl(), d = document.createElement('div');
    if (L.length > 1) L.forEach(td => $$('p', td).forEach(p => d.append(p.cloneNode(true)))); else d.append(r.cloneContents());
    e.preventDefault();
    e.clipboardData.setData('text/html', '<span data-w-kopie="1"></span>' + saeubern(d.innerHTML));
    e.clipboardData.setData('text/plain', L.length > 1 ? L.map(td => td.textContent).join('\t') : getSelection().toString());
    if (e.type === 'cut'){ if (L.length > 1) L.forEach(td => { td.innerHTML = '<p><br></p>'; }); else document.execCommand('delete'); ui.bild = null; nach_(); }
  }
  function einfuegenAus(cd){
    let bild = null;
    for (const it of Array.from(cd.items || [])) if (it.kind === 'file' && /^image\//.test(it.type)){ bild = it.getAsFile(); break; }
    const html = cd.getData('text/html') || '', text = cd.getData('text/plain') || '';
    if (bild && !text.trim()){ bildAusBlob(bild); return; }
    if (html.includes('data-w-kopie')){ einfuegenHTML(saeubern(html)); return; }
    if (text) einfuegenZeilen(text); else if (/<img/i.test(html)) hinweis('Dieses Bild lässt sich so nicht einfügen. Mache auf dem Bild einen Rechtsklick → «Bild kopieren». Dann hier Strg + V.', 7000);
  }
  function einfuegenHTML(html){
    aendere(() => {
      const t = document.createElement('div'); t.innerHTML = html;
      if ($('table', t) || ($$('p', t).length > 1 && !aktZelle())){
        /* ganze Absätze oder Tabellen: hinter den aktuellen Absatz setzen */
        const p = (aktTabelle() || aktBlock()), L = Array.from(t.childNodes).map(n => { if (n.nodeType === 1 && /^(P|TABLE)$/.test(n.tagName)) return n; const q = document.createElement('p'); q.append(n); return q; }).filter(n => n.textContent.trim() || $('img, td', n));
        if (!L.length) return;
        L.forEach(n => { if (n.tagName === 'TABLE') n.className = 'w-tab'; });
        if (p.dataset.umbruch && L[0].tagName === 'P' && !p.textContent.trim() && !$('img', p)) L[0].dataset.umbruch = '1';      // der Seitenumbruch bleibt
        if (p.tagName === 'P' && !p.textContent.trim() && !$('img', p) && !(p.dataset.umbruch && L[0].tagName !== 'P')) p.replaceWith(...L); else p.after(...L);
        cursorIn($$('p', L[L.length - 1]).pop() || L[L.length - 1]);
      } else {
        const r = echteAuswahl(); r.deleteContents();
        const f = document.createDocumentFragment(); const q = $('p', t); f.append(...(q ? q.childNodes : t.childNodes));
        const z = f.lastChild; if (!z) return; r.insertNode(f);
        const n = document.createRange(); n.setStartAfter(z); setzeAuswahl(n);
      }
      D.flags.eingefuegt = true;
    });
  }
  function einfuegenZeilen(text){
    aendere(() => { const L = text.replace(/\r/g, '').slice(0, 20000).split('\n'); L.forEach((z, i) => { if (i) document.execCommand('insertParagraph'); if (z) document.execCommand('insertText', false, z); }); D.flags.eingefuegt = true; });
  }
  async function einfuegenKnopf(){
    holeAuswahl();
    try {
      const Z = { items:[], d:{}, getData(t){ return this.d[t] || ''; } };
      for (const it of await navigator.clipboard.read()){
        const b = it.types.find(t => /^image\//.test(t)); if (b){ const blob = await it.getType(b); Z.items.push({ kind:'file', type:b, getAsFile:() => blob }); }
        for (const t of ['text/html', 'text/plain']) if (it.types.includes(t)) Z.d[t] = await (await it.getType(t)).text();
      }
      einfuegenAus(Z);
    } catch (e) { hinweis('Drücke Strg + V auf der Tastatur, um einzufügen.', 5000); }
  }

  /* ---------- Schreiben ---------- */
  function ersteZelle(L, leeren){ if (leeren){ merke(); L[0].innerHTML = '<p><br></p>'; } cursorIn($('p', L[0])); zustand(); }
  function vorEingabe(e){
    const a = e.inputType;
    { const L = zellAuswahl(); if (L.length > 1 && /^insert/.test(a)){ e.preventDefault(); ersteZelle(L, a !== 'insertParagraph'); if (e.data) document.execCommand('insertText', false, e.data); return; } }
    if (a === 'historyUndo'){ e.preventDefault(); rueckgaengig(); return; }
    if (a === 'historyRedo'){ e.preventDefault(); wiederholen(); return; }
    const jetzt = Date.now(), gruppeA = /^insert(Text|Composition)/.test(a) ? 't' : /^delete/.test(a) ? 'd' : a;
    if (gruppeA !== vorEingabe.alt || jetzt - tippUhr > 1500 || gruppeA === a || (e.data === ' ' && jetzt - vorEingabe.start > 4000)){ merke(); vorEingabe.start = jetzt; }
    vorEingabe.alt = gruppeA; tippUhr = jetzt;
    if (ui.bild && gruppeA === 't'){ ui.bild = null; renderBild(); }
  }
  function eingabe(e){
    if (ui.pend){ if ($('font[size="7"]', T())) fontMarken(ui.pend.gr); else if (e.inputType !== 'insertText') ui.pend = null; }
    const p = aktBlock();
    if (e.inputType === 'insertParagraph' && p){
      delete p.dataset.umbruch;
      const v = p.previousElementSibling;
      /* Nach einem Titel oder einer Überschrift geht es normal weiter (wie im echten Word) */
      if (v && v.className && p.className && !p.textContent.trim()){ p.removeAttribute('class'); p.style.textAlign = ''; if (!p.getAttribute('style')) p.removeAttribute('style'); p.innerHTML = '<br>'; cursorIn(p, true); }
    }
    /* «- » oder «1. » am Zeilenanfang wird von selbst zur Liste (wie im echten Word) */
    if (p && e.inputType === 'insertText' && e.data === ' ' && !p.dataset.liste){
      const m = p.textContent.match(/^([-*]|1[.)])[\s ]$/);
      if (m){ merke(); p.innerHTML = '<br>'; p.dataset.liste = /\d/.test(m[1]) ? 'nummer' : 'punkt'; cursorIn(p, true); D.flags.autoListe = true; }
    }
    nach_(true);
  }
  function taste(e){
    if ($('.pp-dialog-hg')){ if (e.key === 'Escape') schliesseDialog(); return; }
    const strg = (e.ctrlKey || e.metaKey) && !e.altKey, k = e.key, kl = (k || '').toLowerCase(), imText = document.activeElement === T() || document.activeElement === document.body;
    if (strg && kl === 's'){ e.preventDefault(); hinweis('Der Übungsraum speichert von selbst. Für das echte Word: Datei → Herunterladen.', 5000); return; }
    if (strg && kl === 'p'){ e.preventDefault(); hinweis('Drucken geht im Übungsraum nicht. Lade das Dokument herunter und drucke es im echten Word.', 5000); return; }
    if (strg && kl === 'o'){ e.preventDefault(); return; }
    if (k === 'Escape'){ schliesseMenue(); if ($('.pp-datei')) dateiZu(); else if (ui.kf) schliesseKF(true); else if (ui.bild){ const b = ui.bild; ui.bild = null; const r = document.createRange(); r.setStartAfter(b); r.collapse(true); setzeAuswahl(r); renderBild(); zustand(); } return; }
    if (e.target.closest && e.target.closest('input, select') && !strg){ if (k === 'Enter' && e.target.matches('input.w-zahl')){ e.preventDefault(); e.target.dispatchEvent(new Event('change', { bubbles:true })); T().focus(); } return; }
    if (ui.kf) return;
    if (strg && kl === 'z'){ e.preventDefault(); e.shiftKey ? wiederholen() : rueckgaengig(); return; }
    if (strg && kl === 'y'){ e.preventDefault(); wiederholen(); return; }
    if (!imText) return;
    if (strg){
      const c = !e.shiftKey ? { b:'fett', i:'kursiv', u:'unterstrichen', e:'zentriert', l:'links', r:'rechts', j:'blocksatz', h:'ersetzen' }[kl] : { f:'fett', k:'kursiv', u:'unterstrichen' }[kl];
      if (c){ e.preventDefault(); if (/^(fett|kursiv|unterstrichen)$/.test(c)) D.flags.tastenFormat = true; befehl(c); return; }
      if (k === '>' || k === ']'){ e.preventDefault(); befehl('groesser'); return; }
      if (k === '<' || k === '['){ e.preventDefault(); befehl('kleiner'); return; }
      if (k === 'Enter'){ e.preventDefault(); befehl('seitenumbruch'); return; }
      if (kl === 'a' && ui.bild){ ui.bild = null; renderBild(); }
      return;
    }
    if (ui.bild && (k === 'Delete' || k === 'Backspace')){ e.preventDefault(); bildWeg(); return; }
    const p = aktBlock(), td = aktZelle(), r = echteAuswahl(), L = zellAuswahl();
    if ((k === 'Delete' || k === 'Backspace') && L.length > 1){ e.preventDefault(); aendere(() => { L.forEach(z => { z.innerHTML = '<p><br></p>'; }); cursorIn($('p', L[0])); }); return; }
    if (L.length > 1 && !e.altKey && (k === 'Enter' || (k && k.length === 1))){ if (k === 'Enter') e.preventDefault(); ersteZelle(L, k !== 'Enter'); if (k === 'Enter') return; }
    /* Pfeiltasten in der Tabelle: ins Feld darunter oder darüber (wie im echten Word) */
    if (td && (k === 'ArrowDown' || k === 'ArrowUp') && !e.shiftKey && !e.altKey && r && r.collapsed){
      const ab = k === 'ArrowDown', q = r.getBoundingClientRect().height ? r.getBoundingClientRect() : p.getBoundingClientRect(), PZ = $$('p', td), rand = (ab ? PZ[PZ.length - 1] : PZ[0]).getBoundingClientRect(), h = Math.max(8, q.height);
      if (ab ? q.bottom > rand.bottom - h * .6 : q.top < rand.top + h * .6){
        const t = td.closest('table'), M = raster(t), pl = platz(M, td), z = M[ab ? pl.z + pl.zh : pl.z - 1];
        e.preventDefault();
        if (z) cursorIn(ab ? $('p', z[pl.s]) : $$('p', z[pl.s]).pop()); else { const n = ab ? t.nextElementSibling : t.previousElementSibling; if (n) cursorIn($('p', n) || n, ab); }
        zustand(); return;
      }
    }
    if (k === 'Tab'){
      e.preventDefault();
      if (td){
        const t = td.closest('table'), Z = $$('td', t), i = Z.indexOf(td) + (e.shiftKey ? -1 : 1);
        if (i >= Z.length) aendere(() => zeileEin(t, td, true)); else if (i >= 0){ const q = $('p', Z[i]); const n = document.createRange(); n.selectNodeContents(q); if (!q.textContent) n.collapse(true); setzeAuswahl(n); zustand(); }
      } else if (!e.shiftKey) einfuegenText('\t');
      return;
    }
    const amAnfang = () => { if (!r || !r.collapsed || !p) return false; const x = document.createRange(); x.selectNodeContents(p); x.setEnd(r.startContainer, r.startOffset); return !x.toString() && !$('img', x.cloneContents()); };
    if (p && p.dataset.liste && ((k === 'Enter' && !e.shiftKey && !p.textContent.trim() && !$('img', p)) || (k === 'Backspace' && amAnfang()))){ e.preventDefault(); aendere(() => { delete p.dataset.liste; }); return; }
    /* Rücktaste am Anfang nach einer Tabelle: Tabelle nicht zerstören */
    if (k === 'Backspace' && p && !td && amAnfang() && p.previousElementSibling && p.previousElementSibling.tagName === 'TABLE'){ e.preventDefault(); return; }
    if (k === 'Backspace' && td && amAnfang() && p === $('p', td)){ e.preventDefault(); return; }
    if (k === 'Delete' && p && !td && r && r.collapsed && p.nextElementSibling && p.nextElementSibling.tagName === 'TABLE'){ const x = document.createRange(); x.selectNodeContents(p); x.setStart(r.startContainer, r.startOffset); if (!x.toString()){ e.preventDefault(); if (!p.textContent && p.previousElementSibling){ aendere(() => { const t = p.nextElementSibling; p.remove(); cursorIn($('td p', t), true); }); } return; } }
  }

  /* ---------- Maus und Finger ---------- */
  let zug = null;
  function runter(e){
    if (e.button === 2) return;
    schliesseMenue();
    const g = e.target.closest('.pp-griff');
    if (g && ui.bild){ e.preventDefault(); zug = { art:'gross', g:g.dataset.g, x:e.clientX, y:e.clientY, b:ui.bild.offsetWidth, h:ui.bild.offsetHeight, vor:schnappschuss() }; $('#buehne').setPointerCapture(e.pointerId); return; }
    const kf = e.target.closest('.w-kf');
    if (ui.kf){ if (!kf){ e.preventDefault(); schliesseKF(true); } else if (kf.dataset.kf !== ui.kf){ e.preventDefault(); const a = kf.dataset.kf; schliesseKF(); oeffneKF(a); } return; }
    const img = e.target.closest('#text img');
    if (img){ e.preventDefault(); waehleBild(img); zug = { art:'schieb', x:e.clientX, y:e.clientY, id:e.pointerId, bewegt:false }; return; }
    if (ui.bild){ ui.bild = null; renderBild(); }
    const sp = spaltenRand(e);
    if (sp){ e.preventDefault(); const S = spalten(sp.t); zug = { art:'spalte', t:sp.t, i:sp.i, x:e.clientX, y:e.clientY, S, b:S.map(colB), vor:schnappschuss() }; $('#buehne').setPointerCapture(e.pointerId); return; }
    if (!e.target.closest('#text')){
      /* Neben den Text getippt: Schreibmarke an den Anfang oder das Ende dieser Zeile, darunter: ganz ans Ende */
      e.preventDefault(); const q = T().getBoundingClientRect(), L = $$('#text > p'), u = (L[L.length - 1] || T()).getBoundingClientRect().bottom;
      const r = e.clientY < u && e.clientY > q.top && document.caretRangeFromPoint ? document.caretRangeFromPoint(Math.max(q.left + 1, Math.min(e.clientX, q.right - 1)), e.clientY) : null;
      if (r && istIn(r.startContainer)) setzeAuswahl(r); else cursorIn(L[L.length - 1] || T());
      zustand();
    }
  }
  function bewegen(e){
    if (!zug){ if (e.pointerType !== 'touch') T().style.cursor = spaltenRand(e) ? 'col-resize' : ''; return; }
    const dx = (e.clientX - zug.x) / ui.s, dy = (e.clientY - zug.y) / ui.s;
    if (zug.art === 'spalte'){
      const d = dx * .75, i = zug.i, min = 18; let a = Math.max(min, zug.b[i] + d);
      if (zug.b[i + 1] != null){ a = Math.min(a, zug.b[i] + zug.b[i + 1] - min); zug.S[i + 1].style.width = (zug.b[i] + zug.b[i + 1] - a).toFixed(1) + 'pt'; }
      else { const m = seitenMass(), rest = zug.b.reduce((x, y, j) => j === i ? x : x + y, 0); a = Math.min(a, m.b - m.l - m.r - rest + 2); }
      zug.S[i].style.width = a.toFixed(1) + 'pt'; zug.bewegt = true; return;
    }
    if (zug.art === 'gross'){
      const g = zug.g; let b = zug.b + (g.includes('e') ? dx : g.includes('w') ? -dx : 0), h = zug.h + (g.includes('s') ? dy : g.includes('n') ? -dy : 0);
      if (g.length === 2){ const v = Math.max(b / zug.b, h / zug.h); b = zug.b * v; h = zug.h * v; }
      b = Math.max(16, b); h = Math.max(16, h);
      const m = seitenMass(), max = (m.b - m.l - m.r) * PXPT; if (b > max){ if (g.length === 2) h *= max / b; b = max; }
      ui.bild.style.width = (b * .75).toFixed(1) + 'pt'; ui.bild.style.height = (h * .75).toFixed(1) + 'pt'; zug.bewegt = true; renderBild(); return;
    }
    if (zug.art === 'schieb'){
      if (!zug.bewegt && Math.hypot(e.clientX - zug.x, e.clientY - zug.y) < 7) return;
      if (!zug.bewegt){ zug.bewegt = true; zug.vor = schnappschuss(); $('#buehne').setPointerCapture(zug.id); $('#buehne').classList.add('schiebt'); }
      const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(e.clientX, e.clientY) : null;
      zug.ziel = r && istIn(r.startContainer) ? r : zug.ziel; zug.rechts = e.clientX > $('#doc').getBoundingClientRect().left + $('#doc').getBoundingClientRect().width / 2;
      const m = $('#marke'), q = zug.ziel && blockVon(zug.ziel.startContainer);
      if (q){ let c = zug.ziel.getBoundingClientRect(); if (!c.height) c = q.getBoundingClientRect(); const d = $('#doc').getBoundingClientRect(), fl = ui.bild.dataset.um; const br = fl ? q.getBoundingClientRect() : c; m.style.cssText = `display:block;left:${(br.left - d.left) / ui.s}px;top:${(br.top - d.top) / ui.s}px;height:${Math.max(14, (fl ? Math.min(br.height, 40) : c.height) / ui.s)}px`; }
    }
  }
  function hoch(){
    const z = zug; zug = null; if (!z) return;
    $('#buehne').classList.remove('schiebt'); $('#marke').style.display = 'none';
    if (!z.bewegt){ if (z.art === 'spalte' && document.caretRangeFromPoint){ const r = document.caretRangeFromPoint(z.x - 6, z.y); if (r && istIn(r.startContainer)){ setzeAuswahl(r); zustand(); } } return; }
    if (z.art === 'schieb'){
      const i = ui.bild, q = z.ziel && blockVon(z.ziel.startContainer); if (!i || !q){ return; }
      verlauf.zurueck.push(z.vor); verlauf.vor = [];
      const alt = blockVon(i);
      if (i.dataset.um){ q.prepend(i); i.dataset.seite = i.dataset.um === 'quadrat' ? (z.rechts ? 'r' : 'l') : i.dataset.seite; }
      else if (!i.contains(z.ziel.startContainer)) z.ziel.insertNode(i);
      if (alt && alt !== q && !alt.childNodes.length) alt.innerHTML = '<br>';
      if (alt && alt !== q && !alt.textContent.trim() && !$('img', alt) && alt.parentNode.children.length > 1 && !$('br', alt)) alt.innerHTML = '<br>';
      if ($('br', q) && q.lastChild.tagName === 'BR' && q.childNodes.length > 1) q.lastChild.remove();
      D.flags.bildVerschoben = true; nach_(); waehleBild(i); return;
    }
    verlauf.zurueck.push(z.vor); verlauf.vor = [];
    if (z.art === 'gross') D.flags.bildGroesse = true; else D.flags.spalteBreite = true;
    nach_(); if (z.art === 'gross') waehleBild(ui.bild);
  }
  function rechtsklick(e){
    const f = e.target.closest('#text .rf');
    if (f){
      e.preventDefault();
      const V = (f.dataset.v || '').split('|').filter(Boolean);
      oeffneMenue({ x:e.clientX, y:e.clientY }, `<p class="m-titel">Rechtschreibung</p>${V.map(v => zeile(v, `<b>${esc(v)}</b>`)).join('')}<hr>${zeile('#egal', 'Alle ignorieren')}`, w => { merke(); if (w !== '#egal') f.textContent = w; else D.flags.ignoriert = true; if (f.isConnected) entpacke(f); if (w !== '#egal') D.flags.korrigiert = (D.flags.korrigiert || 0) + 1; nach_(); });
      return;
    }
    const i = e.target.closest('#text img');
    if (i){ e.preventDefault(); waehleBild(i); oeffneMenue({ x:e.clientX, y:e.clientY }, zeile('kop', 'Kopieren', ICON.kopieren) + zeile('weg', 'Löschen', ICON.zu) + '<hr>' + zeile('zeile', 'Textumbruch: Mit Text in Zeile') + zeile('quadrat', 'Textumbruch: Quadrat') + zeile('obenunten', 'Textumbruch: Oben und unten'), w => { if (w === 'kop') befehl('kopieren'); else if (w === 'weg') bildWeg(); else bildUmbruch(w); }); }
  }

  /* ---------- Datei ---------- */
  const titelVon = () => { const p = W.PROJEKTE.find(x => x.id === ui.dok); if (p) return p.titel; const f = $$('p', T()).find(x => x.textContent.trim()); return f ? f.textContent.trim() : ''; };
  const dateiname = () => U.dateiName(titelVon(), 'Mein Dokument') + '.docx';
  function dateiZu(){ const d = $('.pp-datei'); if (d) d.remove(); }
  function dateiAnsicht(seite){
    schliesseMenue(); schliesseKF(); seite = seite || 'herunterladen';
    let d = $('.pp-datei'); if (!d){ d = document.createElement('div'); d.className = 'pp-datei'; $('#pp').appendChild(d); }
    const inhalt = seite === 'neu'
      ? `<h2>Neu</h2><p>Möchtest du dieses Dokument leeren und neu beginnen? Was jetzt darin steht, wird gelöscht.</p><p class="leise">Tipp: Lade es vorher herunter, wenn du es noch brauchst.</p><button type="button" class="d-gross" data-dd="leeren">${ICON.neu}<span>Leeres Dokument</span></button>`
      : `<h2>Herunterladen</h2><p>Speichere dein Dokument als <b>Word-Datei</b>. Dann kannst du im echten Word weiterarbeiten.</p>
         <button type="button" class="d-gross" id="dl-knopf" data-dd="laden">${ICON.herunterladen}<span>Als Word-Datei herunterladen</span></button>
         <ol class="d-schritte"><li>Die Datei <b>${esc(dateiname())}</b> landet im Ordner <b>Downloads</b>.</li><li>Tippe sie an. Sie öffnet sich im echten Word.</li>
         <li>Oben ein gelber Balken <b>«Geschützte Ansicht»</b>? Tippe auf <b>«Bearbeitung aktivieren»</b>.</li><li>Im echten Word: <b>Datei → Speichern unter</b> und in deinem Ordner speichern.</li></ol>
         <p class="leise">Im Übungsraum bleibt dein Dokument nur auf diesem Gerät gespeichert.</p>`;
    d.innerHTML = `<nav class="dd-nav"><button type="button" data-dd="zurueck" class="dd-zurueck">${ICON.pfeilZurueck}<span>Zurück</span></button><button type="button" data-dd="herunterladen" class="${seite !== 'neu' ? 'an' : ''}">Herunterladen</button><button type="button" data-dd="neu" class="${seite === 'neu' ? 'an' : ''}">Neu</button></nav><div class="dd-inhalt">${inhalt}</div>`;
    d.onclick = e => {
      const b = e.target.closest('[data-dd]'); if (!b) return; const w = b.dataset.dd;
      if (w === 'zurueck') dateiZu(); else if (w === 'herunterladen' || w === 'neu') dateiAnsicht(w); else if (w === 'laden') herunterladen();
      else if (w === 'leeren') frage('Wirklich alles löschen und neu beginnen?', 'Ja, neu beginnen', 'Abbrechen', () => { dateiZu(); neuBeginnen(ui.dok); anl.zeichne(); });
    };
  }
  async function herunterladen(){
    schliesseKF(); D.html = holeHTML();
    try {
      const blob = await W.exportiere(D, titelVon() || 'Mein Dokument');
      U.ladeHerunter(blob, dateiname()); window.__letzteDatei = blob;
      D.flags.heruntergeladen = true; speichern(); anl.spaeterPruefen();
      hinweis(`Gespeichert als «${dateiname()}» im Ordner Downloads.`, 5000);
    } catch (e) { console.error(e); hinweis('Das Herunterladen hat nicht geklappt. Versuche es noch einmal.', 5000); }
  }

  /* ---------- Was die Aufträge prüfen können ---------- */
  function helfer(){
    if (hCache) return hCache;
    const t = T(), P = $$('p', t), txt = p => p.textContent.replace(/ /g, ' ').trim();
    const lauf = [], w = document.createTreeWalker(t, 4);
    while (w.nextNode()){ const n = w.currentNode; if (!/\S/.test(n.data)) continue; const e = n.parentElement, c = getComputedStyle(e), p = e.closest('p'); let bg = null; for (let x = e; x && x !== p; x = x.parentElement) if (x.style && x.style.backgroundColor && !/transparent|rgba\(0, 0, 0, 0\)/.test(x.style.backgroundColor)) bg = x.style.backgroundColor; lauf.push({ t:n.data, gr:pt(parseFloat(c.fontSize)), fett:+c.fontWeight >= 600, kursiv:c.fontStyle === 'italic', unter:!!e.closest('u') || /underline/.test(e.style.textDecorationLine || ''), farbe:e.closest('font[color], span[style*="color"]') && c.color !== 'rgb(0, 0, 0)' ? c.color : null, marker:bg, font:(c.fontFamily.split(',')[0] || '').replace(/["']/g, ''), p, fv:p ? p.className : '', inTab:!!e.closest('td') }); }
    const tabellen = $$('table', t).map(tb => { const Z = $$('td', tb), M = raster(tb); return { el:tb, zeilen:tb.rows.length, spalten:Math.max(...M.map(z => z.length)), voll:Z.filter(z => txt(z)).length, farben:new Set(Z.map(z => z.style.backgroundColor).filter(Boolean)).size, gefaerbt:Z.filter(z => z.style.backgroundColor).length, verbunden:Z.some(z => z.colSpan > 1 || z.rowSpan > 1), fv:tb.dataset.fv || 'raster', rahmen:tb.dataset.rahmen || 'alle', kopf:Array.from(tb.rows[0].cells).map(txt), kopfFarben:tb.rows[0].cells.length > 1 ? Array.from(tb.rows[0].cells).filter(z => z.style.backgroundColor).length : 0, kopfFett:Array.from(tb.rows[0].cells).filter(z => lauf.some(l => l.fett && z.contains(l.p))).length, spalte0Fett:M.filter(z => z[0] && lauf.some(l => l.fett && z[0].contains(l.p))).length, spalteVoll:n => M.slice(1).filter(z => z[n] && txt(z[n])).length, text:tb.innerText || tb.textContent, zellen:Z.map(txt), mitte:Z.filter(z => { const p = $('p', z); return p && p.style.textAlign === 'center'; }).length }; });
    const abs = P.map(p => ({ el:p, t:txt(p), fv:p.className, liste:p.dataset.liste || null, za:p.dataset.za || null, ausr:p.style.textAlign || 'left', inTab:!!p.closest('td'), umbruch:!!p.dataset.umbruch }));
    hCache = {
      text:abs.map(a => a.t).join('\n'), abs, voll:abs.filter(a => a.t), frei:abs.filter(a => a.t && !a.inTab), lauf, tabellen, bilder:$$('img', t).map(i => { const p = i.closest('p'); return { el:i, um:i.dataset.um || null, seite:i.dataset.seite || null, mitte:!i.dataset.um ? !!p && p.style.textAlign === 'center' : i.dataset.seite === 'c' }; }),
      woerter:(abs.map(a => a.t).join(' ').match(/[\p{L}\p{N}]+/gu) || []).length, fehler:$$('.rf', t).length,
      seite:D.seite, kopf:D.kopf.t.trim(), fuss:D.fuss.t.trim(), nr:D.nr, flags:D.flags, flag:n => !!D.flags[n],
      woerterFrei:() => (abs.filter(a => !a.inTab).map(a => a.t).join(' ').match(/[\p{L}\p{N}]+/gu) || []).length,
      kurzeZeilen:() => abs.filter(a => a.t && !a.inTab && a.t.length < 40 && !a.liste).length,
      nachListe:art => { const V = abs.filter(a => a.t && !a.inTab), i = V.findIndex(a => a.liste === art); return i >= 0 && V.slice(i + 1).some(a => !a.liste && a.t.length > 8); },
      gruppen:art => { let n = 0, war = false; abs.filter(a => a.t).forEach(a => { const ja = a.liste === art; if (ja && !war) n++; war = ja; }); return n; },
      nachTabelle:() => { const L = Array.from(t.children), i = L.map(e => e.tagName).lastIndexOf('TABLE'); return i < 0 ? 0 : L.slice(i + 1).filter(e => txt(e)).length; },
      vorlage:id => abs.filter(a => a.t && a.fv === id).length, listen:art => abs.filter(a => a.t && a.liste === art).length, seiten:ui.seiten,
      /* aktuelle Lage (für die Hilfe) */
      markText:() => { const r = echteAuswahl() || auswahl(); return r ? r.toString().trim() : ''; },
      markiert:() => { const r = echteAuswahl() || auswahl(); return !!r && !r.collapsed && /\S/.test(r.toString()); }, zellen:() => zellAuswahl().length,
      absGewaehlt:() => { const r = auswahl(); return r && !r.collapsed ? bloecke().filter(p => txt(p)).length : 0; },
      wahlIn:n => { const r = auswahl(), v = hCache.voll[n]; if (!r || r.collapsed || !v) return false; const L = bloecke().filter(p => txt(p)); return L.length === 1 && L[0] === v.el && r.toString().trim().length >= v.t.length - 1; },
      schreibmarkeIn:n => { const v = absatzVon(n); return document.activeElement === t && !!v && aktBlock() === v; },
      amAnfangVon:n => { const v = absatzVon(n); return document.activeElement === t && !!v && aktBlock() === v && amRand(v, true); },
      amAnfangListe:() => { const p = aktBlock(); return document.activeElement === t && !!p && !!p.dataset.liste && amRand(p, true); },
      gibt:n => !!absatzVon(n),
      amEndeVon:n => { const v = absatzVon(n); return document.activeElement === t && !!v && aktBlock() === v && amRand(v, false); },
      amEnde:() => { if (document.activeElement !== t || !amRand(aktBlock(), false)) return false; const p = aktBlock(), L = $$(':scope > p', t), i = L.indexOf(p); return i >= 0 && !L.slice(i + 1).some(x => txt(x) || $('img', x)) && !(p.nextElementSibling && $$('table', t).some(tb => p.compareDocumentPosition(tb) & 4)); }, inTabelle:() => !!aktTabelle() && !ui.bild,
      zelleJetzt:() => { const z = aktZelle(); if (!z || ui.bild) return null; const tb = z.closest('table'), q = platz(raster(tb), z); return { z:q.z, s:q.s, letzte:q.z + q.zh === tb.rows.length }; }, imKopf:() => ui.kf, bildGewaehlt:() => !!ui.bild, fettAn:() => { try { return document.queryCommandState('bold'); } catch (e) { return false; } },
      block:() => { const p = aktBlock(); return p ? { t:txt(p) || ($('img', p) ? '▣' : ''), fv:p.className, liste:p.dataset.liste || null, ausr:p.style.textAlign || 'left' } : null; }, imText:() => document.activeElement === T() && !!echteAuswahl(), reiter:() => ui.reiter
    };
    return hCache;
  }
  /* Absatz für die Hilfe: Nummer oder 'lang' (erster lange Absatz), 'ohne' (langer Absatz ohne Überschrift davor), 'neu' (frisch geschriebene Überschrift) */
  function absatzVon(n){
    const L = $$(':scope > p', T()).filter(p => p.textContent.trim()), lang = p => p && p.textContent.trim().length > 60 && !p.className && !p.dataset.liste, vor = p => { let v = p.previousElementSibling; while (v && !v.textContent.trim() && !$('img, td', v)) v = v.previousElementSibling; return v; };
    if (n === 'lang') return L.find(lang) || null;
    if (n === 'ohne') return L.find(p => lang(p) && !(vor(p) && /^fv-u/.test(vor(p).className)) && !istNeu(vor(p))) || null;
    if (n === 'kasten') return $$('p[data-liste]', T()).find(p => p.textContent.trim() && !/^\s*☐/.test(p.textContent)) || null;
    if (n === 'neu') return L.find(p => istNeu(p) && lang(p.nextElementSibling)) || null;
    return $$('p', T()).filter(p => p.textContent.trim())[+n] || null;
  }
  const istNeu = p => !!p && p.tagName === 'P' && !p.className && !p.dataset.liste && p.textContent.trim().length > 1 && p.textContent.trim().length < 45 && !/[.,:]\s*$/.test(p.textContent);
  /* Steht die Schreibmarke ganz am Anfang oder ganz am Ende des Absatzes? */
  function amRand(p, anfang){
    const r = echteAuswahl(); if (!p || !r || !r.collapsed || !p.contains(r.startContainer)) return false;
    const x = document.createRange(); x.selectNodeContents(p); if (anfang) x.setEnd(r.startContainer, r.startOffset); else x.setStart(r.startContainer, r.startOffset);
    return !x.toString().trim() && !$('img', x.cloneContents());
  }
  /* Eigene Ziele der Hilfe */
  function ziel(z){
    const vis = r => { const b = $('#buehne').getBoundingClientRect(), l = Math.max(r.left, b.left), t = Math.max(r.top, b.top), re = Math.min(r.right, b.right), u = Math.min(r.bottom, b.bottom); return re > l && u > t ? { left:l, top:t, width:re - l, height:u - t } : null; };
    if (z === 'text'){ const m = seitenMass(), d = T().getBoundingClientRect(); return vis({ left:d.left, top:d.top, right:d.right, bottom:Math.min(d.bottom, d.top + (m.h - m.o - m.u) * PXPT * ui.s) }); }
    /* Genau die Stelle am Anfang oder Ende eines Absatzes */
    const rand = (p, anfang) => {
      const q = p.getBoundingClientRect(), B = $$('img', p).pop();
      const nachB = document.createRange(); if (B && !anfang){ nachB.selectNodeContents(p); nachB.setStartAfter(B); }
      if (B && !anfang && !nachB.toString().trim()){ const g = B.getBoundingClientRect(); return vis({ left:g.right + 2, right:Math.max(g.right + 30, Math.min(g.right + 60, q.right)), top:g.bottom - Math.min(40, g.height), bottom:g.bottom }); }
      if (!p.textContent.trim()) return vis(q);
      const w = document.createTreeWalker(p, 4), L = []; while (w.nextNode()) if (w.currentNode.data) L.push(w.currentNode);
      const n = anfang ? L[0] : L[L.length - 1], r = document.createRange(); r.setStart(n, anfang ? 0 : Math.max(0, n.length - 1)); r.setEnd(n, anfang ? Math.min(1, n.length) : n.length);
      const e = r.getBoundingClientRect(); if (!e.height) return vis(q);
      return anfang ? vis({ left:e.left - 14, right:e.left + 9, top:e.top, bottom:e.bottom }) : vis({ left:e.right - 4, right:Math.min(e.right + 46, q.right + 30), top:e.top, bottom:e.bottom });
    };
    if (z === 'ende'){ const p = letzter(); return p ? rand(p, false) : null; }
    if (z.startsWith('anfang:') || z.startsWith('schluss:')){ const [w, n] = z.split(':'), p = absatzVon(n); return p ? rand(p, w === 'anfang') : null; }
    if (z === 'vortabelle'){ const L = $$('table', T()); let p = L.length ? L[L.length - 1].previousElementSibling : null; while (p && p.tagName !== 'P') p = p.previousElementSibling; return p ? vis(p.getBoundingClientRect()) : null; }
    if (z === 'tabelle'){ const L = $$('table', T()), t = aktTabelle() || L[L.length - 1]; return t ? vis(t.getBoundingClientRect()) : null; }
    if (z === 'tabzeile'){ const t = aktTabelle() || $('table', T()); return t ? vis(t.rows[0].getBoundingClientRect()) : null; }
    if (z.startsWith('feld:')){ const t = aktTabelle() || $$('table', T()).pop(), [a, b] = z.slice(5).split(',').map(Number), c = t && (raster(t)[a] || [])[b]; return c ? vis(c.getBoundingClientRect()) : null; }
    if (z === 'tabunten'){ const t = aktTabelle() || $$('table', T()).pop(); return t ? vis(t.rows[t.rows.length - 1].getBoundingClientRect()) : null; }
    if (z === 'tablinks'){ const t = aktTabelle() || $$('table', T()).pop(); if (!t) return null; const a = t.rows[0].cells[0].getBoundingClientRect(), q = t.getBoundingClientRect(); return vis({ left:a.left, right:a.right, top:q.top, bottom:q.bottom }); }
    if (z === 'tabrand'){ const t = aktTabelle() || $('table', T()); if (!t) return null; const r = t.rows[0].cells[0].getBoundingClientRect(); return vis({ left:r.right - 7, right:r.right + 7, top:r.top, bottom:t.getBoundingClientRect().bottom }); }
    if (z === 'bild'){ const L = $$('img', T()), i = ui.bild || L[L.length - 1]; return i ? vis(i.getBoundingClientRect()) : null; }
    if (z === 'griff'){ const g = $('.pp-griff.g-se'); return g ? vis(g.getBoundingClientRect()) : ziel('bild'); }
    if (z === 'kf'){ const f = $('#kf-feld'); return f ? vis(f.parentElement.getBoundingClientRect()) : null; }
    if (z === 'fehler'){ const f = $('.rf', T()); return f ? vis(f.getBoundingClientRect()) : null; }
    if (z === 'zoom') return $('.w-zoom');
    if (z.startsWith('abs:')){ const p = absatzVon(z.slice(4)); return p ? vis(p.getBoundingClientRect()) : null; }
    return null;
  }
  /* Der Absatz, an dem man unten weiterschreibt: der leere, in dem die Schreibmarke schon steht, sonst der letzte volle */
  function letzter(){
    const L = Array.from(T().children), voll = L.filter(e => e.textContent.trim() || $('img', e)), i = voll.length ? L.indexOf(voll[voll.length - 1]) : 0, b = aktBlock(), j = L.indexOf(b);
    if (document.activeElement === T() && j > i) return b;
    return L[i].tagName === 'P' ? L[i] : L.slice(i + 1).find(e => e.tagName === 'P') || $$('#text > p').pop();
  }
  function vorbereiten(z){
    const e = z === 'tabunten' ? ($$('table', T()).pop() || { rows:[] }).rows[($$('table', T()).pop() || { rows:[] }).rows.length - 1] : /^(tab|feld:)/.test(z || '') ? aktTabelle() || $$('table', T()).pop() : z === 'vortabelle' ? ($$('table', T()).pop() || {}).previousElementSibling : z === 'bild' || z === 'griff' ? ui.bild || $$('img', T()).pop() : z === 'fehler' ? $('.rf', T()) : z === 'ende' ? letzter() : z === 'text' ? T().firstElementChild : /^(abs|anfang|schluss):/.test(z || '') ? absatzVon(z.split(':')[1]) : null;
    if (e){ const b = $('#buehne').getBoundingClientRect(), r = e.getBoundingClientRect(); if (r.top < b.top || r.top > b.bottom - 60 || (z !== 'text' && r.bottom > b.bottom)) e.scrollIntoView({ block:z === 'text' ? 'start' : 'center' }); }
  }

  /* ---------- Anzeige ---------- */
  function renderStatus(){ const n = (T().innerText.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-.]*/gu) || []).length; $('#status-seite').textContent = ui.seiten === 1 ? 'Seite 1 von 1' : `${ui.seiten} Seiten`; $('#status-woerter').textContent = `${n} ${n === 1 ? 'Wort' : 'Wörter'}`; }
  function zeigeDok(){
    T().innerHTML = D.html; $$('table', T()).forEach(t => { t.className = 'w-tab'; });
    hCache = null; normalisiere(); $('#buehne').scrollTop = 0; masse();
    if (!auswahl()){ const L = $$('#text > p'), r = document.createRange(); r.selectNodeContents(L[L.length - 1]); r.collapse(!L[L.length - 1].textContent); ui.range = r; }
    renderBand(); renderStatus();
  }
  function willkommen(){
    const h = dialog('Willkommen im Word-Übungsraum!', `<div class="d-willk"><p>Hier sieht fast alles aus wie im <b>echten Word</b>: oben das Menüband, darunter dein Blatt.</p>
      <p><b>Rechts</b> steht, was du tun sollst. Zuerst lernst du in den <b>Etappen</b>, wie Word funktioniert. Danach machst du <b>Projekte</b>: zum Beispiel deinen Stundenplan oder eine Einladung.</p>
      <p>Weisst du nicht weiter? Tippe auf <b class="d-hilfe">? Hilfe</b>. Dann zeigt dir der Übungsraum Schritt für Schritt, wo du tippen musst.</p></div>
      <div class="d-fuss"><span class="d-leise">Alles bleibt nur auf diesem Gerät.</span><button type="button" class="d-knopf haupt" data-d="los">Los geht's</button></div>`, 'willk');
    const zu = () => { ui.willkommen = false; speichern(); schliesseDialog(); };
    $('[data-d="los"]', h).onclick = () => { zu(); setTimeout(() => anl.hilfe(), 250); };
    $('[data-d="zu"]', h).onclick = zu;
  }

  function aufbau(){
    const pp = $('#pp');
    pp.innerHTML = `
      <div class="pp-reiterzeile" role="tablist">
        <div class="pp-schnell"><button type="button" data-cmd="rueckgaengig" title="Rückgängig (Strg + Z)">${ICON.rueck}</button><button type="button" data-cmd="wiederholen" title="Wiederholen (Strg + Y)">${ICON.vor}</button></div>
        ${REITER.map(([id, n]) => `<button type="button" class="pp-reiter${KONTEXT.includes(id) ? ' kontext' : ''}" role="tab" data-reiter="${id}"${KONTEXT.includes(id) ? ' hidden' : ''}>${n}</button>`).join('')}
        <span class="pp-dokname" id="dokname"></span>
        <button type="button" class="pp-anl-auf">${ICON.zeig}<span>Anleitung</span></button>
        <button type="button" class="pp-hilfe" title="Zeigt dir Schritt für Schritt, wo du tippen musst"><i>?</i>Hilfe</button>
      </div>
      <div class="pp-band" id="band"></div>
      <div class="pp-arbeit">
        <div class="w-mitte"><div class="w-buehne" id="buehne"><div id="skala"><div id="doc"><div id="seiten"></div><div class="w-text" id="text" contenteditable="true" spellcheck="true" lang="de-CH" role="textbox" aria-multiline="true" aria-label="Dokument"></div><div id="rahmen"></div><i id="marke"></i></div></div></div><div class="pp-hinweis" id="hinweis" role="status"></div></div>
        <aside class="pp-anleitung" id="anleitung" aria-label="Anleitung"></aside>
      </div>
      <div class="pp-status"><span id="status-seite"></span><span id="status-woerter"></span><span class="pp-status-sprache">Deutsch (Schweiz)</span><span class="pp-flex"></span><span id="status-gesp">Auf diesem Gerät gespeichert ✓</span><span class="w-zoom"><button type="button" data-cmd="zoomMinus" title="Verkleinern">−</button><span id="zoom">100 %</span><button type="button" data-cmd="zoomPlus" title="Vergrössern">+</button></span></div>
      <input type="file" id="datei-bild" accept="image/*" hidden>`;
    const st = document.createElement('style'); st.textContent = W.SCHRIFTLISTE.map(n => `.w-text font[face="${n}"]{font-family:${W.SCHRIFTEN[n]}}`).join('\n'); document.head.append(st);
    try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) {}
    /* Knöpfe nehmen dem Text die Schreibmarke nicht weg */
    pp.addEventListener('pointerdown', e => {
      const b = e.target.closest('.pp-reiterzeile button, .pp-band button, .pp-menue button, .w-zoom button'); if (b) e.preventDefault();
      if (!e.target.closest('.pp-menue') && !e.target.closest('.pp-band')) schliesseMenue();
    }, true);
    pp.addEventListener('mousedown', e => { if (e.target.closest('.pp-reiterzeile button, .pp-band button, .pp-menue button, .w-zoom button')) e.preventDefault(); }, true);
    $('.pp-reiterzeile').addEventListener('click', e => {
      const r = e.target.closest('[data-reiter]');
      if (r){ schliesseMenue(); if (r.dataset.reiter === 'datei'){ dateiAnsicht(); return; } ui.reiter = r.dataset.reiter; renderBand(); return; }
      const c = e.target.closest('[data-cmd]'); if (c) befehl(c.dataset.cmd, c);
    });
    $('#band').addEventListener('click', e => { const c = e.target.closest('button[data-cmd]'); if (!c || c.disabled) return; const offen = $('.pp-menue'), war = offen && offen.dataset.von === c.dataset.cmd; schliesseMenue(); if (war) return; befehl(c.dataset.cmd, c); const m = $('.pp-menue'); if (m) m.dataset.von = c.dataset.cmd; });
    $('.w-zoom').addEventListener('click', e => { const c = e.target.closest('[data-cmd]'); if (c) befehl(c.dataset.cmd, c); });
    $('#band').addEventListener('change', e => {
      const s = e.target.closest('[data-cmd]'); if (!s) return; const v = s.value, n = parseFloat(String(v).replace(',', '.'));
      switch (s.dataset.cmd){
        case 'schriftart': if (v){ s.blur(); zeichen('fontName', v); } break;
        case 'schriftgrad': s.blur(); schriftgrad(+v); break;
        case 'zellHoehe': if (n > 0) tabBefehl(() => { new Set(zielZellen().map(td => td.parentNode)).forEach(tr => { tr.style.height = (n * CM).toFixed(1) + 'pt'; }); D.flags.zeilenHoehe = true; }); break;
        case 'zellBreite': if (n > 0) tabBefehl((t, td) => { const M = raster(t), S = spalten(t), m = seitenMass(), max = m.b - m.l - m.r; new Set(zielZellen().map(z => platz(M, z).s)).forEach(i => { S[i].style.width = (n * CM).toFixed(1) + 'pt'; }); const su = S.reduce((a, c) => a + colB(c), 0); if (su > max) S.forEach(c => { c.style.width = (colB(c) * max / su).toFixed(1) + 'pt'; }); D.flags.spalteBreite = true; }); break;
        case 'bildHoehe': case 'bildBreite': if (n > 0 && ui.bild){ merke(); s.dataset.cmd === 'bildHoehe' ? bildMass(null, n * CM) : bildMass(n * CM, null); D.flags.bildGroesse = true; nach_(); } break;
      }
    });
    const t = T(), b = $('#buehne');
    t.addEventListener('beforeinput', vorEingabe);
    t.addEventListener('input', eingabe);
    t.addEventListener('copy', kopierEreignis); t.addEventListener('cut', kopierEreignis);
    t.addEventListener('paste', e => { e.preventDefault(); einfuegenAus(e.clipboardData); });
    t.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; });
    document.addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer && Array.from(e.dataTransfer.files || []).find(x => /^image\//.test(x.type)); if (f) bildAusBlob(f); });
    b.addEventListener('pointerdown', runter); b.addEventListener('pointermove', bewegen); b.addEventListener('pointerup', hoch); b.addEventListener('pointercancel', () => { zug = null; $('#marke').style.display = 'none'; b.classList.remove('schiebt'); });
    b.addEventListener('contextmenu', rechtsklick);
    /* Mit dem Finger oder der Maus auf ein rot unterstrichenes Wort: Vorschläge zeigen */
    b.addEventListener('click', e => { if (e.target.closest('#text .rf') && getSelection().isCollapsed) rechtsklick(e); });
    b.addEventListener('dblclick', e => { const k = e.target.closest('.w-kf'); if (k && !ui.kf){ oeffneKF(k.dataset.kf); return; } if (ui.kf || e.target.closest('#text')) return; const r = e.target.closest('.w-blatt'); if (!r) return; const q = r.getBoundingClientRect(), m = seitenMass(); if ((e.clientY - q.top) / ui.s < m.o * PXPT) oeffneKF('kopf'); else if ((q.bottom - e.clientY) / ui.s < m.u * PXPT) oeffneKF('fuss'); });
    $('#datei-bild').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) bildAusBlob(f); e.target.value = ''; });
    document.addEventListener('keydown', taste);
    document.addEventListener('selectionchange', () => { const r = echteAuswahl(); if (!r) return; if (ui.range && ui.pend && !(ui.range.startContainer === r.startContainer && Math.abs(ui.range.startOffset - r.startOffset) < 2)) ui.pend = null; ui.range = r.cloneRange(); if (ui.bild && !(r.startContainer.childNodes && r.startContainer.childNodes[r.startOffset] === ui.bild) && !zug && document.activeElement === T()){ ui.bild = null; renderBild(); } zustand(); });
    let breite = 0; new ResizeObserver(() => { if (Math.abs(b.clientWidth - breite) > 1){ breite = b.clientWidth; masse(); } }).observe(b);
    addEventListener('pagehide', schreiben);
    anl = U.anleitung({ app:'Word', ding:'Dokument', ui, daten:W, erledigt:() => erledigt, helfer, speichern, ziel, vorbereiten, reiter:() => ui.reiter, dokument, neuBeginnen, herunterladen:() => dateiAnsicht(), dateiZu, groesse:() => { masse(); },
      check:{ kurz:'Dokument-Check', titel:'Ist dein Dokument gut?', pruefungen:() => W.pruefungen(helfer()), tipps:W.TIPPS } });
  }

  U.start({ speicher:SPEICHER, los(){
    laden(); aufbau(); zeigeDok(); anl.zeichne();
    if (ui.willkommen) willkommen(); else { const L = $$('#text > p'); cursorIn(L[L.length - 1] || T()); $('#buehne').scrollTop = 0; }
    anl.pruefe();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => masse());
  } });

  /* Für Tests */
  window.__w = { get D(){ return D; }, ui, helfer, befehl, erledigt:() => [...erledigt], anl:() => anl, dokument, holeHTML, exportiere:() => { D.html = holeHTML(); return W.exportiere(D, titelVon()); }, tabelleEinfuegen, setzeBildEin, auswaehlen, cursorIn, zellAuswahl };
})();
