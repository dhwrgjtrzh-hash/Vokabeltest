/* =====================================================================
   Word-Übungsraum – Speichern als echte Word-Datei (.docx) – 29.12.2026

   Baut die Datei selbst zusammen (mit JSZip), damit sie sich im echten Word wie ein normales Dokument verhält:
   - echte Formatvorlagen (Standard, Titel, Untertitel, Überschrift 1 und 2), echte Listen, Tabellen und Seitenzahlen
   - Kopf- und Fusszeile, Seitenränder, Querformat, Seitenfarbe und Seitenrahmen
   - Bilder «Mit Text in Zeile», «Quadrat» oder «Oben und unten»
   Masse im Übungsraum sind Punkte: 1 pt = 20 Twips = 12 700 EMU.
   ===================================================================== */
(function(){
  'use strict';
  const W = window.WORD;
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const KOPF = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const x = s => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const tw = pt => Math.round((+pt || 0) * 20), emu = pt => Math.max(1, Math.round((+pt || 0) * 12700));
  function hex6(f){
    if (!f) return null; f = String(f).trim().toLowerCase(); let m;
    if ((m = f.match(/^#?([0-9a-f]{6})$/))) return m[1].toUpperCase();
    if ((m = f.match(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/))) return (m[1] + m[1] + m[2] + m[2] + m[3] + m[3]).toUpperCase();
    if ((m = f.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?/))) return m[4] === '0' ? null : [m[1], m[2], m[3]].map(v => (+v).toString(16).padStart(2, '0')).join('').toUpperCase();
    return { black:'000000', white:'FFFFFF', red:'FF0000', green:'008000', blue:'0000FF', yellow:'FFFF00', lime:'00FF00', aqua:'00FFFF', cyan:'00FFFF', magenta:'FF00FF', fuchsia:'FF00FF', silver:'C0C0C0', gray:'808080', orange:'FFA500', purple:'800080' }[f] || null;
  }
  const MARKER = { FFFF00:'yellow', '00FF00':'green', '00FFFF':'cyan', FF00FF:'magenta', FF0000:'red', C0C0C0:'lightGray' };
  const VORLAGE = { 'fv-titel':'Titel', 'fv-unter':'Untertitel', 'fv-u1':'berschrift1', 'fv-u2':'berschrift2' };
  const JC = { center:'center', right:'right', justify:'both' };
  const ZEILE = { '1':240, '1.15':276, '1.5':360, '2':480, '2.5':600, '3':720 };

  function exportiere(D){
    const box = document.createElement('div'); box.innerHTML = D.html;
    const bilder = [], nummern = [];                         // nummern: jede Liste zählt neu
    const R = W.RAENDER[D.seite.rand] || W.RAENDER.normal, q = D.seite.quer, SB = q ? 841.9 : 595.3, SH = q ? 595.3 : 841.9, breite = SB - R.l - R.r;
    let bildNr = 0, letzteListe = null;

    /* ---------- Text ---------- */
    function rPr(f){
      let s = '';
      if (f.font) s += `<w:rFonts w:ascii="${x(f.font)}" w:hAnsi="${x(f.font)}" w:cs="${x(f.font)}"/>`;
      if (f.b != null) s += f.b ? '<w:b/><w:bCs/>' : '<w:b w:val="0"/><w:bCs w:val="0"/>';
      if (f.i) s += '<w:i/><w:iCs/>';
      if (f.farbe) s += `<w:color w:val="${f.farbe}"/>`;
      if (f.gr) s += `<w:sz w:val="${Math.round(f.gr * 2)}"/><w:szCs w:val="${Math.round(f.gr * 2)}"/>`;
      if (f.marker && MARKER[f.marker]) s += `<w:highlight w:val="${MARKER[f.marker]}"/>`;
      if (f.u) s += '<w:u w:val="single"/>';
      if (f.marker && !MARKER[f.marker]) s += `<w:shd w:val="clear" w:color="auto" w:fill="${f.marker}"/>`;
      return s ? `<w:rPr>${s}</w:rPr>` : '';
    }
    function textStueck(t, f){
      const eig = rPr(f);
      return t.replace(/\u00A0/g, ' ').replace(/[\r\n]+/g, ' ').split('\t').map((s, i) => (i ? `<w:r>${eig}<w:tab/></w:r>` : '') + (s ? `<w:r>${eig}<w:t xml:space="preserve">${x(s)}</w:t></w:r>` : '')).join('');
    }
    function lauf(n, f){
      let s = '';
      for (const k of n.childNodes){
        if (k.nodeType === 3){ s += textStueck(k.data, f); continue; }
        if (k.nodeType !== 1) continue;
        const g = k.tagName;
        if (g === 'BR'){ if (k.nextSibling) s += '<w:r><w:br/></w:r>'; continue; }
        if (g === 'IMG'){ s += bild(k); continue; }
        const h = Object.assign({}, f), st = k.style;
        if (g === 'B' || g === 'STRONG') h.b = true;
        if (g === 'I' || g === 'EM') h.i = true;
        if (g === 'U') h.u = true;
        if (g === 'FONT'){ if (k.getAttribute('color')) h.farbe = hex6(k.getAttribute('color')) || h.farbe; if (k.getAttribute('face')) h.font = k.getAttribute('face').split(',')[0].replace(/["']/g, '').trim(); }
        if (st){
          if (st.fontWeight) h.b = /bold|[6-9]00/.test(st.fontWeight);
          if (st.fontStyle) h.i = /italic/.test(st.fontStyle);
          if (/underline/.test(st.textDecorationLine || '') && !k.classList.contains('rf')) h.u = true;
          if (st.color) h.farbe = hex6(st.color) || h.farbe;
          if (st.backgroundColor) h.marker = hex6(st.backgroundColor);
          if (/pt$/.test(st.fontSize)) h.gr = parseFloat(st.fontSize);
          if (st.fontFamily) h.font = st.fontFamily.split(',')[0].replace(/["']/g, '').trim();
        }
        s += lauf(k, h);
      }
      return s;
    }
    function bild(k){
      const src = k.getAttribute('src') || '', m = src.match(/^data:image\/(png|jpeg);base64,(.+)$/); if (!m) return '';
      let i = bilder.findIndex(b => b.src === src); if (i < 0){ bilder.push({ src, typ:m[1], daten:m[2] }); i = bilder.length - 1; }
      const nr = ++bildNr, b = parseFloat(k.style.width) || 90, h = parseFloat(k.style.height) || 90, um = k.dataset.um, seite = k.dataset.seite || 'l';
      const graf = `<wp:docPr id="${nr}" name="Bild ${nr}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${nr}" name="Bild ${nr}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdB${i + 1}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${emu(b)}" cy="${emu(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic>`;
      if (!um) return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${emu(b)}" cy="${emu(h)}"/>${graf}</wp:inline></w:drawing></w:r>`;
      const wrap = um === 'quadrat' ? '<wp:wrapSquare wrapText="bothSides"/>' : '<wp:wrapTopAndBottom/>';
      return `<w:r><w:drawing><wp:anchor distT="25400" distB="50800" distL="114300" distR="114300" simplePos="0" relativeHeight="${251658240 + nr}" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="column"><wp:align>${{ l:'left', c:'center', r:'right' }[seite]}</wp:align></wp:positionH><wp:positionV relativeFrom="paragraph"><wp:posOffset>25400</wp:posOffset></wp:positionV><wp:extent cx="${emu(b)}" cy="${emu(h)}"/><wp:effectExtent l="0" t="0" r="0" b="0"/>${wrap}${graf}</wp:anchor></w:drawing></w:r>`;
    }
    function absatz(p, grund){
      const art = p.dataset.liste; let s = '';
      if (VORLAGE[p.className]) s += `<w:pStyle w:val="${VORLAGE[p.className]}"/>`; else if (art) s += '<w:pStyle w:val="Listenabsatz"/>';
      if (p.dataset.umbruch) s += '<w:pageBreakBefore/>';
      if (art){ let id = 1; if (art === 'nummer'){ if (letzteListe !== 'nummer') nummern.push(nummern.length + 2); id = nummern[nummern.length - 1]; } s += `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${id}"/></w:numPr>`; }
      letzteListe = art || null;
      if (ZEILE[p.dataset.za]) s += `<w:spacing w:line="${ZEILE[p.dataset.za]}" w:lineRule="auto"/>`; else if (grund.tab) s += '<w:spacing w:after="0" w:line="240" w:lineRule="auto"/>';
      if (JC[p.style.textAlign]) s += `<w:jc w:val="${JC[p.style.textAlign]}"/>`;
      const text = lauf(p, grund.f || {}), sz = art && /<w:r><w:rPr>.*?<\/w:rPr>/.exec(text), gr = sz && /<w:sz w:val="\d+"\/><w:szCs w:val="\d+"\/>/.exec(sz[0]);
      if (gr) s += `<w:rPr>${gr[0]}</w:rPr>`;                              // Nummer so gross wie der Text
      return `<w:p>${s ? `<w:pPr>${s}</w:pPr>` : ''}${text}</w:p>`;
    }

    /* ---------- Tabellen ---------- */
    function tabelle(t){
      const V = W.TABVORLAGEN.find(v => v.id === t.dataset.fv) || W.TABVORLAGEN[0], rahmen = t.dataset.rahmen || 'alle';
      const cols = Array.from(t.querySelectorAll('col')).map(c => tw(parseFloat(c.style.width) || 60));
      const linie = a => a ? `w:val="single" w:sz="${V.id === 'raster' ? 6 : 4}" w:space="0" w:color="${V.id === 'raster' ? 'auto' : V.linie}"` : 'w:val="nil"';
      const aussen = rahmen !== 'keine', innen = rahmen === 'alle';
      let s = `<w:tbl><w:tblPr><w:tblStyle w:val="Tabellenraster"/><w:tblW w:w="${cols.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblBorders><w:top ${linie(aussen)}/><w:left ${linie(aussen)}/><w:bottom ${linie(aussen)}/><w:right ${linie(aussen)}/><w:insideH ${linie(innen)}/><w:insideV ${linie(innen)}/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid>${cols.map(c => `<w:gridCol w:w="${c}"/>`).join('')}</w:tblGrid>`;
      const offen = [];                                       // offen[spalte] = { rest, sb } für verbundene Zellen
      Array.from(t.rows).forEach((tr, zi) => {
        const h = parseFloat(tr.style.height); let c = 0, z = '';
        const weiter = () => { while (offen[c] && offen[c].rest > 0){ const o = offen[c]; z += `<w:tc><w:tcPr><w:tcW w:w="${cols.slice(c, c + o.sb).reduce((a, b) => a + b, 0)}" w:type="dxa"/>${o.sb > 1 ? `<w:gridSpan w:val="${o.sb}"/>` : ''}<w:vMerge/>${o.fuell ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fuell}"/>` : ''}</w:tcPr><w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:p></w:tc>`; o.rest--; c += o.sb; } };
        weiter();
        Array.from(tr.cells).forEach(td => {
          const sb = td.colSpan, zh = td.rowSpan, kopf = zi === 0 && V.id !== 'raster';
          const fuell = hex6(td.style.backgroundColor) || (zi === 0 ? V.kopf : (V.id === 'hell' ? zi % 2 === 0 : zi % 2 === 1) ? V.band : null);
          const f = kopf ? { b:true } : {}; if (kopf && ['blau', 'orange', 'gruen'].includes(V.id) && !td.style.backgroundColor) f.farbe = 'FFFFFF';
          const va = { middle:'center', bottom:'bottom' }[td.style.verticalAlign];
          letzteListe = null;
          const P = Array.from(td.querySelectorAll(':scope > p')).map(p => absatz(p, { tab:true, f })).join('') || '<w:p/>';
          z += `<w:tc><w:tcPr><w:tcW w:w="${cols.slice(c, c + sb).reduce((a, b) => a + b, 0)}" w:type="dxa"/>${sb > 1 ? `<w:gridSpan w:val="${sb}"/>` : ''}${zh > 1 ? '<w:vMerge w:val="restart"/>' : ''}${fuell ? `<w:shd w:val="clear" w:color="auto" w:fill="${fuell}"/>` : ''}${va ? `<w:vAlign w:val="${va}"/>` : ''}</w:tcPr>${P}</w:tc>`;
          if (zh > 1) offen[c] = { rest:zh - 1, sb, fuell };
          c += sb; weiter();
        });
        s += `<w:tr>${h ? `<w:trPr><w:trHeight w:val="${tw(h)}"/></w:trPr>` : ''}${z || '<w:tc><w:p/></w:tc>'}</w:tr>`;
      });
      letzteListe = null;
      return s + '</w:tbl>';
    }

    let koerper = Array.from(box.children).map(k => k.tagName === 'TABLE' ? tabelle(k) : k.tagName === 'P' ? absatz(k, {}) : '').join('');
    if (!koerper || /<\/w:tbl>$/.test(koerper)) koerper += '<w:p/>';

    /* ---------- Kopf- und Fusszeile, Seite ---------- */
    const A = { l:'', c:'<w:jc w:val="center"/>', r:'<w:jc w:val="right"/>' };
    function kfTeil(art){
      const X = D[art] || { t:'', a:'l' }, P = D.nr && D.nr.wo === (art === 'kopf' ? 'oben' : 'unten') ? D.nr : null;
      if (!X.t && !P) return null;
      const st = art === 'kopf' ? 'Kopfzeile' : 'Fuzeile', el = art === 'kopf' ? 'hdr' : 'ftr';
      return `${KOPF}<w:${el} ${NS}>${X.t || !P ? `<w:p><w:pPr><w:pStyle w:val="${st}"/>${A[X.a] || ''}</w:pPr><w:r><w:t xml:space="preserve">${x(X.t)}</w:t></w:r></w:p>` : ''}${P ? `<w:p><w:pPr><w:pStyle w:val="${st}"/>${A[P.a]}</w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>` : ''}</w:${el}>`;
    }
    const kopf = kfTeil('kopf'), fuss = kfTeil('fuss'), sr = D.seite.rahmen;
    const rand = sr ? `<w:pgBorders w:offsetFrom="page">${['top', 'left', 'bottom', 'right'].map(k => `<w:${k} w:val="single" w:sz="18" w:space="20" w:color="${sr}"/>`).join('')}</w:pgBorders>` : '';
    const sect = `<w:sectPr>${kopf ? '<w:headerReference w:type="default" r:id="rIdKopf"/>' : ''}${fuss ? '<w:footerReference w:type="default" r:id="rIdFuss"/>' : ''}<w:pgSz w:w="${q ? 16838 : 11906}" w:h="${q ? 11906 : 16838}"${q ? ' w:orient="landscape"' : ''}/><w:pgMar w:top="${tw(R.o)}" w:right="${tw(R.r)}" w:bottom="${tw(R.u)}" w:left="${tw(R.l)}" w:header="${tw(Math.min(35.4, R.o / 2))}" w:footer="${tw(Math.min(35.4, R.u / 2))}" w:gutter="0"/>${rand}<w:cols w:space="708"/><w:docGrid w:linePitch="360"/></w:sectPr>`;
    const dok = `${KOPF}<w:document ${NS}>${D.seite.farbe ? `<w:background w:color="${D.seite.farbe}"/>` : ''}<w:body>${koerper}${sect}</w:body></w:document>`;

    const FONT = '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>', LIGHT = '<w:rFonts w:ascii="Calibri Light" w:hAnsi="Calibri Light" w:eastAsia="Times New Roman" w:cs="Times New Roman"/>';
    const stil = (id, name, innen, extra) => `<w:style w:type="paragraph" ${extra || ''}w:styleId="${id}"><w:name w:val="${name}"/>${innen}</w:style>`;
    const styles = `${KOPF}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr>${FONT}<w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="de-CH" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="259" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>`
      + stil('Standard', 'Normal', '<w:qFormat/>', 'w:default="1" ')
      + stil('berschrift1', 'heading 1', `<w:basedOn w:val="Standard"/><w:next w:val="Standard"/><w:uiPriority w:val="9"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="160" w:after="60" w:line="240" w:lineRule="auto"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr>${LIGHT}<w:color w:val="2F5496"/><w:sz w:val="36"/><w:szCs w:val="36"/></w:rPr>`)
      + stil('berschrift2', 'heading 2', `<w:basedOn w:val="Standard"/><w:next w:val="Standard"/><w:uiPriority w:val="9"/><w:unhideWhenUsed/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="80" w:after="40" w:line="240" w:lineRule="auto"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr>${LIGHT}<w:color w:val="2F5496"/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr>`)
      + stil('Titel', 'Title', `<w:basedOn w:val="Standard"/><w:next w:val="Standard"/><w:uiPriority w:val="10"/><w:qFormat/><w:pPr><w:spacing w:after="80" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr>${LIGHT}<w:spacing w:val="-10"/><w:kern w:val="28"/><w:sz w:val="56"/><w:szCs w:val="56"/></w:rPr>`)
      + stil('Untertitel', 'Subtitle', '<w:basedOn w:val="Standard"/><w:next w:val="Standard"/><w:uiPriority w:val="11"/><w:qFormat/><w:rPr><w:color w:val="5A5A5A"/><w:spacing w:val="15"/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr>')
      + stil('Listenabsatz', 'List Paragraph', '<w:basedOn w:val="Standard"/><w:uiPriority w:val="34"/><w:qFormat/><w:pPr><w:spacing w:after="40"/><w:ind w:left="720"/></w:pPr>')
      + stil('Kopfzeile', 'header', '<w:basedOn w:val="Standard"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="22"/></w:rPr>')
      + stil('Fuzeile', 'footer', '<w:basedOn w:val="Standard"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="22"/></w:rPr>')
      + '<w:style w:type="table" w:default="1" w:styleId="NormaleTabelle"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
      + '<w:style w:type="table" w:styleId="Tabellenraster"><w:name w:val="Table Grid"/><w:basedOn w:val="NormaleTabelle"/><w:uiPriority w:val="39"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:left w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:right w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="auto"/></w:tblBorders></w:tblPr></w:style></w:styles>';
    const lvl = (fmt, text, font) => `<w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr>${font ? `<w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:hint="default"/></w:rPr>` : ''}</w:lvl>`;
    const numbering = `${KOPF}<w:numbering ${NS}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/>${lvl('bullet', '\uF0B7', 'Symbol')}</w:abstractNum><w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="singleLevel"/>${lvl('decimal', '%1.')}</w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>${nummern.map(n => `<w:num w:numId="${n}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('')}</w:numbering>`;
    const settings = `${KOPF}<w:settings ${NS}><w:zoom w:percent="100"/>${D.seite.farbe ? '<w:displayBackgroundShape/>' : ''}<w:defaultTabStop w:val="708"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat><w:themeFontLang w:val="de-CH"/><w:decimalSymbol w:val="."/><w:listSeparator w:val=";"/></w:settings>`;

    window.JSZip.defaults.createFolders = false;      // keine leeren Ordner in der Datei (sonst mögen OneDrive und Teams sie nicht)
    const zip = new JSZip(), jetzt = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    zip.file('[Content_Types].xml', `${KOPF}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>${kopf ? '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>' : ''}${fuss ? '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' : ''}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`);
    zip.file('_rels/.rels', `${KOPF}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="${REL}/extended-properties" Target="docProps/app.xml"/></Relationships>`);
    zip.file('docProps/core.xml', `${KOPF}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:creator>Word-Übungsraum</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:modified></cp:coreProperties>`);
    zip.file('docProps/app.xml', `${KOPF}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Office Word</Application></Properties>`);
    zip.file('word/document.xml', dok); zip.file('word/styles.xml', styles); zip.file('word/numbering.xml', numbering); zip.file('word/settings.xml', settings);
    if (kopf) zip.file('word/header1.xml', kopf);
    if (fuss) zip.file('word/footer1.xml', fuss);
    bilder.forEach((b, i) => zip.file(`word/media/bild${i + 1}.${b.typ}`, b.daten, { base64:true }));
    zip.file('word/_rels/document.xml.rels', `${KOPF}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${REL}/numbering" Target="numbering.xml"/><Relationship Id="rId3" Type="${REL}/settings" Target="settings.xml"/>${kopf ? `<Relationship Id="rIdKopf" Type="${REL}/header" Target="header1.xml"/>` : ''}${fuss ? `<Relationship Id="rIdFuss" Type="${REL}/footer" Target="footer1.xml"/>` : ''}${bilder.map((b, i) => `<Relationship Id="rIdB${i + 1}" Type="${REL}/image" Target="media/bild${i + 1}.${b.typ}"/>`).join('')}</Relationships>`);
    void breite; void SH;
    return zip.generateAsync({ type:'blob', mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression:'DEFLATE' });
  }
  W.exportiere = exportiere;
})();
