/* =====================================================================
   PowerPoint-Übungsraum – Speichern als echte PowerPoint-Datei (.pptx)

   Baut die Datei selbst zusammen (mit JSZip), damit sie sich im echten PowerPoint wie eine normale
   Präsentation verhält:
   - echte Folienlayouts mit Namen wie in PowerPoint (Titelfolie, Titel und Inhalt, Zwei Inhalte, Nur Titel, Leer)
     → «Neue Folie» im echten PowerPoint gibt wieder dieselben Layouts im gewählten Design
   - Titel und Text stehen in echten Platzhaltern, Textfelder, Bilder und Formen als normale Objekte
   - Design: Hintergrund, Schmuck am Rand (im Folienmaster, darum nicht verschiebbar), Farben und Schriften
   - Übergänge und Animationen (Eingang) werden mitgespeichert
   Masse im Übungsraum sind Punkte (Folie 960 × 540 pt); 1 pt = 12 700 EMU.
   ===================================================================== */
(function(){
  'use strict';
  const PP = window.PP;
  const EMU = 12700;
  const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  const KOPF = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const x = s => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, '')
    .replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const emu = v => Math.round((+v || 0) * EMU);
  const xfrm = e => `<a:xfrm><a:off x="${emu(e.x)}" y="${emu(e.y)}"/><a:ext cx="${Math.max(1, emu(e.w))}" cy="${Math.max(1, emu(e.h))}"/></a:xfrm>`;
  const GRP = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';

  /* ---------- Farben ---------- */
  function hex6(f){
    if (!f) return null;
    f = String(f).trim().toLowerCase();
    let m;
    if ((m = f.match(/^#?([0-9a-f]{6})$/))) return m[1].toUpperCase();
    if ((m = f.match(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/))) return (m[1] + m[1] + m[2] + m[2] + m[3] + m[3]).toUpperCase();
    if ((m = f.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/))) return [m[1], m[2], m[3]].map(v => (+v).toString(16).padStart(2, '0')).join('').toUpperCase();
    const namen = { black:'000000', white:'FFFFFF', red:'FF0000', green:'008000', blue:'0000FF', yellow:'FFFF00', orange:'FFA500', purple:'800080', gray:'808080', grey:'808080' };
    return namen[f] || null;
  }
  function luminanz(h){
    const c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  PP.hex6 = hex6;
  PP.kontrast = (a, b) => { const l1 = luminanz(a), l2 = luminanz(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  PP.istDunkel = h => luminanz(h) < 0.2;
  PP.formTextFarbe = fuell => PP.kontrast('FFFFFF', fuell) >= 3 ? 'FFFFFF' : '1F1F1F';      // Text in einer Form: weiss oder dunkel, je nach Farbe der Form

  /* ---------- Text aus dem Übungsraum (HTML) in Absätze und Textstücke zerlegen ---------- */
  function absaetzeAus(html){
    const box = document.createElement('div');
    box.innerHTML = html || '';
    const abs = [];
    let cur = null;
    const neu = () => { cur = { runs:[] }; abs.push(cur); };
    const block = t => t === 'DIV' || t === 'P' || t === 'LI' || t === 'UL' || t === 'OL';
    function stil(n, f){
      const t = n.tagName;
      if (t === 'B' || t === 'STRONG') f.b = true;
      if (t === 'I' || t === 'EM') f.i = true;
      if (t === 'U') f.u = true;
      if (t === 'FONT' && n.getAttribute('color')) f.farbe = hex6(n.getAttribute('color')) || f.farbe;
      const s = n.style;
      if (s){
        if (s.fontWeight) f.b = /bold|[6-9]00/.test(s.fontWeight);
        if (s.fontStyle) f.i = /italic|oblique/.test(s.fontStyle);
        const td = s.textDecorationLine || s.textDecoration;
        if (td) f.u = /underline/.test(td);
        if (s.color) f.farbe = hex6(s.color) || f.farbe;
      }
    }
    function lauf(node, fmt){
      for (const n of node.childNodes){
        if (n.nodeType === 3){
          const t = n.nodeValue.replace(/ /g, ' ').replace(/[\r\n\t]+/g, ' ');
          if (!t) continue;
          if (!cur) neu();
          cur.runs.push(Object.assign({ t }, fmt));
        } else if (n.nodeType === 1){
          if (n.tagName === 'BR'){
            if (!cur) neu();
            if (!n.nextSibling) continue;                  // <br> am Ende eines Absatzes ist nur ein Platzhalter
            cur.runs.push(Object.assign({ br:true }, fmt));
            continue;
          }
          const f = Object.assign({}, fmt);
          stil(n, f);
          if (block(n.tagName)){ neu(); lauf(n, f); cur = null; }
          else lauf(n, f);
        }
      }
    }
    lauf(box, {});
    return abs;
  }
  PP.absaetzeAus = absaetzeAus;
  PP.klartext = html => absaetzeAus(html).map(a => a.runs.map(r => r.br ? '\n' : r.t).join('')).join('\n');

  /* ---------- Design-Teile ---------- */
  const FMT = '<a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:schemeClr val="phClr"><a:lumMod val="110000"/><a:satMod val="105000"/><a:tint val="67000"/></a:schemeClr></a:gs><a:gs pos="50000"><a:schemeClr val="phClr"><a:lumMod val="105000"/><a:satMod val="103000"/><a:tint val="73000"/></a:schemeClr></a:gs><a:gs pos="100000"><a:schemeClr val="phClr"><a:lumMod val="105000"/><a:satMod val="109000"/><a:tint val="81000"/></a:schemeClr></a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:schemeClr val="phClr"><a:satMod val="103000"/><a:lumMod val="102000"/><a:tint val="94000"/></a:schemeClr></a:gs><a:gs pos="50000"><a:schemeClr val="phClr"><a:satMod val="110000"/><a:lumMod val="100000"/><a:shade val="100000"/></a:schemeClr></a:gs><a:gs pos="100000"><a:schemeClr val="phClr"><a:lumMod val="99000"/><a:satMod val="120000"/><a:shade val="78000"/></a:schemeClr></a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/><a:miter lim="800000"/></a:ln><a:ln w="12700" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/><a:miter lim="800000"/></a:ln><a:ln w="19050" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/><a:miter lim="800000"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad="57150" dist="19050" dir="5400000" algn="ctr" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="63000"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"><a:tint val="95000"/><a:satMod val="170000"/></a:schemeClr></a:solidFill><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="93000"/><a:satMod val="150000"/><a:shade val="98000"/><a:lumMod val="102000"/></a:schemeClr></a:gs><a:gs pos="50000"><a:schemeClr val="phClr"><a:tint val="98000"/><a:satMod val="130000"/><a:shade val="90000"/><a:lumMod val="103000"/></a:schemeClr></a:gs><a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="63000"/><a:satMod val="120000"/></a:schemeClr></a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill></a:bgFillStyleLst></a:fmtScheme>';

  function themeXML(d, dunkel){
    const a = d.akzente;
    /* PowerPoint-Regel: dk1/lt1 = dunkle/helle Grundfarbe; welche davon Hintergrund ist, sagt der Folienmaster (clrMap) */
    const dk1 = dunkel ? d.bg : d.text, lt1 = dunkel ? d.text : d.bg;
    const dk2 = dunkel ? d.bg : d.titel, lt2 = dunkel ? d.titel : d.bg;
    const c = (n, v) => `<a:${n}><a:srgbClr val="${v}"/></a:${n}>`;
    return KOPF + `<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="${x(d.name)}"><a:themeElements>`
      + `<a:clrScheme name="${x(d.name)}">${c('dk1', dk1)}${c('lt1', lt1)}${c('dk2', dk2)}${c('lt2', lt2)}`
      + a.map((v, i) => c('accent' + (i + 1), v)).join('') + c('hlink', '0563C1') + c('folHlink', '954F72') + '</a:clrScheme>'
      + `<a:fontScheme name="${x(d.name)}"><a:majorFont><a:latin typeface="${x(d.titelSchrift)}"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>`
      + `<a:minorFont><a:latin typeface="${x(d.textSchrift)}"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>`
      + FMT + '</a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>';
  }

  const PRST = { rect:'rect', ellipse:'ellipse' };
  function dekoXML(d, startId){
    return d.deko.map((s, i) => `<p:sp><p:nvSpPr><p:cNvPr id="${startId + i}" name="Schmuck ${i + 1}"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr>`
      + `<p:spPr>${xfrm(s)}<a:prstGeom prst="${PRST[s.form] || 'rect'}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${s.farbe}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>`
      + `<p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="de-CH" dirty="0"/></a:p></p:txBody></p:sp>`).join('');
  }

  function stufe(n, marL, sz, zeichen){
    return `<a:lvl${n}pPr marL="${marL}" indent="-228600" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPts val="${n === 1 ? 1000 : 500}"/></a:spcBef><a:buFont typeface="Arial" panose="020B0604020202020204" pitchFamily="34" charset="0"/><a:buChar char="${zeichen}"/><a:defRPr sz="${sz}" kern="1200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl${n}pPr>`;
  }

  function masterXML(d, dunkel, anzahlLayouts){
    const T = PP.LAYOUTS.inhalt.felder[0], B = PP.LAYOUTS.inhalt.felder[1];
    const n = d.deko.length;
    const clrMap = dunkel
      ? 'bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2"'
      : 'bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2"';
    return KOPF + `<p:sldMaster ${NS}><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="${d.bg}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>${GRP}`
      + dekoXML(d, 2)
      + `<p:sp><p:nvSpPr><p:cNvPr id="${n + 2}" name="Titelplatzhalter 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>`
      + `<p:spPr>${xfrm(T)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>`
      + `<p:txBody><a:bodyPr vert="horz" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0" anchor="ctr"><a:normAutofit/></a:bodyPr><a:lstStyle/>`
      + `<a:p><a:r><a:rPr lang="de-DE"/><a:t>Mastertitelformat bearbeiten</a:t></a:r><a:endParaRPr lang="de-CH"/></a:p></p:txBody></p:sp>`
      + `<p:sp><p:nvSpPr><p:cNvPr id="${n + 3}" name="Textplatzhalter 2"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr>`
      + `<p:spPr>${xfrm(B)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>`
      + `<p:txBody><a:bodyPr vert="horz" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0"><a:normAutofit/></a:bodyPr><a:lstStyle/>`
      + `<a:p><a:pPr lvl="0"/><a:r><a:rPr lang="de-DE"/><a:t>Mastertextformat bearbeiten</a:t></a:r></a:p>`
      + `<a:p><a:pPr lvl="1"/><a:r><a:rPr lang="de-DE"/><a:t>Zweite Ebene</a:t></a:r><a:endParaRPr lang="de-CH"/></a:p></p:txBody></p:sp>`
      + `</p:spTree></p:cSld>`
      + `<p:clrMap ${clrMap} accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>`
      + '<p:sldLayoutIdLst>' + Array.from({ length:anzahlLayouts }, (_, i) => `<p:sldLayoutId id="${2147483649 + i}" r:id="rId${i + 1}"/>`).join('') + '</p:sldLayoutIdLst>'
      + '<p:txStyles><p:titleStyle><a:lvl1pPr algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPct val="0"/></a:spcBef><a:buNone/>'
      + '<a:defRPr sz="4400" kern="1200"><a:solidFill><a:schemeClr val="tx2"/></a:solidFill><a:latin typeface="+mj-lt"/><a:ea typeface="+mj-ea"/><a:cs typeface="+mj-cs"/></a:defRPr></a:lvl1pPr></p:titleStyle>'
      + '<p:bodyStyle>' + stufe(1, 228600, 2800, '•') + stufe(2, 685800, 2400, '•') + stufe(3, 1143000, 2000, '•') + '</p:bodyStyle>'
      + '<p:otherStyle><a:defPPr><a:defRPr lang="de-CH"/></a:defPPr><a:lvl1pPr marL="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1800" kern="1200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl1pPr></p:otherStyle></p:txStyles>'
      + '</p:sldMaster>';
  }

  /* Platzhalter-Angaben je Rolle und Layout (wie im echten PowerPoint) */
  function phAttr(layoutId, rolle){
    if (rolle === 'titel') return layoutId === 'titel' ? 'type="ctrTitle"' : 'type="title"';
    if (rolle === 'untertitel') return 'type="subTitle" idx="1"';
    if (rolle === 'inhalt') return layoutId === 'zwei' ? 'sz="half" idx="1"' : 'idx="1"';
    if (rolle === 'inhalt2') return 'sz="half" idx="2"';
    return '';
  }
  const PH_NAME = { titel:'Titel', untertitel:'Untertitel', inhalt:'Inhaltsplatzhalter', inhalt2:'Inhaltsplatzhalter' };

  function layoutXML(id){
    const L = PP.LAYOUTS[id];
    const sp = L.felder.map((f, i) => {
      let lst = '', body = '<a:bodyPr/>';
      if (f.rolle === 'titel' && id === 'titel'){ body = '<a:bodyPr anchor="b"/>'; lst = '<a:lvl1pPr algn="ctr"><a:defRPr sz="6000"/></a:lvl1pPr>'; }
      if (f.rolle === 'untertitel') lst = '<a:lvl1pPr marL="0" indent="0" algn="ctr"><a:buNone/><a:defRPr sz="2400"/></a:lvl1pPr>';
      const prompt = f.rolle === 'titel' ? 'Mastertitelformat bearbeiten' : f.rolle === 'untertitel' ? 'Masteruntertitelformat bearbeiten' : 'Mastertextformat bearbeiten';
      return `<p:sp><p:nvSpPr><p:cNvPr id="${i + 2}" name="${PH_NAME[f.rolle]} ${i + 1}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ${phAttr(id, f.rolle)}/></p:nvPr></p:nvSpPr>`
        + `<p:spPr>${xfrm(f)}</p:spPr><p:txBody>${body}<a:lstStyle>${lst}</a:lstStyle><a:p><a:r><a:rPr lang="de-DE"/><a:t>${prompt}</a:t></a:r><a:endParaRPr lang="de-CH"/></a:p></p:txBody></p:sp>`;
    }).join('');
    return KOPF + `<p:sldLayout ${NS} type="${L.typ}" preserve="1"><p:cSld name="${x(L.name)}"><p:spTree>${GRP}${sp}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
  }

  /* ---------- Text eines Elements ---------- */
  function textKoerper(el, platzhalter, design, inForm){
    const abs = absaetzeAus(el.html);
    if (!abs.length) abs.push({ runs:[] });
    const sz = Math.max(100, Math.min(400000, Math.round((+el.gr || 18) * 100)));
    const latin = el.schrift ? `<a:latin typeface="${x(el.schrift)}"/>` : '';
    const algn = { l:'l', c:'ctr', r:'r' }[el.ausr || 'l'];
    const anker = { t:'t', m:'ctr', b:'b' }[el.vert || 't'];
    let pPr;
    if (platzhalter){
      const inhalt = /^inhalt/.test(el.rolle);
      pPr = inhalt && !el.aufz ? `<a:pPr marL="0" indent="0" algn="${algn}"><a:buNone/></a:pPr>` : `<a:pPr algn="${algn}"/>`;
    } else {
      pPr = el.aufz ? `<a:pPr marL="228600" indent="-228600" algn="${algn}"><a:buFont typeface="Arial" panose="020B0604020202020204" pitchFamily="34" charset="0"/><a:buChar char="•"/></a:pPr>` : `<a:pPr algn="${algn}"/>`;
    }
    const rPr = r => {
      const c = r.farbe || inForm, farbe = c ? `<a:solidFill><a:srgbClr val="${c}"/></a:solidFill>` : '';
      return `<a:rPr lang="de-CH" sz="${sz}"${r.b ? ' b="1"' : ''}${r.i ? ' i="1"' : ''}${r.u ? ' u="sng"' : ''} dirty="0">${farbe}${latin}</a:rPr>`;
    };
    const ps = abs.map(a => {
      const runs = a.runs.map(r => r.br ? `<a:br>${rPr(r)}</a:br>` : `<a:r>${rPr(r)}<a:t>${x(r.t)}</a:t></a:r>`).join('');
      return `<a:p>${pPr}${runs}<a:endParaRPr lang="de-CH" sz="${sz}" dirty="0">${latin}</a:endParaRPr></a:p>`;
    }).join('');
    const body = platzhalter
      ? `<a:bodyPr${el.vert && el.vert !== el.vert0 ? ` anchor="${anker}"` : ''}><a:normAutofit/></a:bodyPr>`
      : `<a:bodyPr wrap="square" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0" anchor="${anker}">${inForm ? '<a:noAutofit/>' : '<a:spAutoFit/>'}</a:bodyPr>`;
    return `<p:txBody>${body}<a:lstStyle/>${ps}</p:txBody>`;
  }

  /* ---------- Übergänge ---------- */
  const UEB = {
    verblassen:'<p:fade/>', schieben:'<p:push dir="u"/>', wischen:'<p:wipe/>', teilen:'<p:split orient="vert" dir="out"/>',
    aufdecken:'<p:pull/>', bedecken:'<p:cover/>', form:'<p:circle/>'
  };

  /* ---------- Animationen (Eingangseffekte) ---------- */
  const ANIM = {
    erscheinen:{ preset:1, sub:0, dauer:0 }, verblassen:{ preset:10, sub:0, dauer:500 }, einfliegen:{ preset:2, sub:4, dauer:500 },
    schweben:{ preset:42, sub:0, dauer:1000 }, wischen:{ preset:22, sub:4, dauer:500 }, zoom:{ preset:53, sub:16, dauer:500 }
  };
  function timingXML(folie, spid){
    const anims = folie.els.filter(e => e.anim && ANIM[e.anim.art] && spid[e.id]).sort((a, b) => a.anim.nr - b.anim.nr);
    if (!anims.length) return '';
    let id = 2;
    const nid = () => ++id;
    const ziel = s => `<p:tgtEl><p:spTgt spid="${s}"/></p:tgtEl>`;
    function anim(s, attr, von, bis, dauer){
      const v = typeof von === 'number' ? `<p:fltVal val="${von}"/>` : `<p:strVal val="${von}"/>`;
      return `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="${nid()}" dur="${dauer}" fill="hold"/>${ziel(s)}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr>`
        + `<p:tavLst><p:tav tm="0"><p:val>${v}</p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="${bis}"/></p:val></p:tav></p:tavLst></p:anim>`;
    }
    const effektFilter = (s, filter, dauer) => `<p:animEffect transition="in" filter="${filter}"><p:cBhvr><p:cTn id="${nid()}" dur="${dauer}"/>${ziel(s)}</p:cBhvr></p:animEffect>`;
    function effekt(e, nodeType){
      const A = ANIM[e.anim.art], s = spid[e.id];
      const cid = nid();
      let innen = `<p:set><p:cBhvr><p:cTn id="${nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${ziel(s)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
      if (e.anim.art === 'verblassen') innen += effektFilter(s, 'fade', A.dauer);
      if (e.anim.art === 'einfliegen') innen += anim(s, 'ppt_x', '#ppt_x', '#ppt_x', A.dauer) + anim(s, 'ppt_y', '1+#ppt_h/2', '#ppt_y', A.dauer);
      if (e.anim.art === 'schweben') innen += effektFilter(s, 'fade', A.dauer) + anim(s, 'ppt_x', '#ppt_x', '#ppt_x', A.dauer) + anim(s, 'ppt_y', '#ppt_y+.1', '#ppt_y', A.dauer);
      if (e.anim.art === 'wischen') innen += effektFilter(s, 'wipe(up)', A.dauer);
      if (e.anim.art === 'zoom') innen += anim(s, 'ppt_w', 0, '#ppt_w', A.dauer) + anim(s, 'ppt_h', 0, '#ppt_h', A.dauer) + effektFilter(s, 'fade', A.dauer);
      return `<p:par><p:cTn id="${cid}" presetID="${A.preset}" presetClass="entr" presetSubtype="${A.sub}" fill="hold" grpId="0" nodeType="${nodeType}"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${innen}</p:childTnLst></p:cTn></p:par>`;
    }
    /* Gruppen: jede beginnt mit «Beim Klicken» (die erste darf auch von selbst starten) */
    const gruppen = [];
    for (const e of anims){
      const st = e.anim.start || 'klick';
      if (st === 'klick' || !gruppen.length){ gruppen.push({ auto:st !== 'klick', pars:[[e]] }); continue; }
      const g = gruppen[gruppen.length - 1];
      if (st === 'mit') g.pars[g.pars.length - 1].push(e); else g.pars.push([e]);
    }
    const dauer = e => Math.max(1, ANIM[e.anim.art].dauer);
    const klicks = gruppen.map(g => {
      const gid = nid();
      let zeit = 0;
      const pars = g.pars.map(p => {
        const pid = nid();
        const inhalt = p.map(e => effekt(e, ({ klick:'clickEffect', mit:'withEffect', nach:'afterEffect' })[e.anim.start || 'klick'])).join('');
        const xml = `<p:par><p:cTn id="${pid}" fill="hold"><p:stCondLst><p:cond delay="${zeit}"/></p:stCondLst><p:childTnLst>${inhalt}</p:childTnLst></p:cTn></p:par>`;
        zeit += Math.max(...p.map(dauer));
        return xml;
      }).join('');
      const start = g.auto ? '<p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>' : '<p:cond delay="indefinite"/>';
      return `<p:par><p:cTn id="${gid}" fill="hold"><p:stCondLst>${start}</p:stCondLst><p:childTnLst>${pars}</p:childTnLst></p:cTn></p:par>`;
    }).join('');
    const bld = [...new Set(anims.filter(e => e.typ !== 'bild' && e.typ !== 'picto').map(e => spid[e.id]))]
      .map(s => `<p:bldP spid="${s}" grpId="0" animBg="1"/>`).join('');
    return '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
      + `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${klicks}</p:childTnLst></p:cTn>`
      + '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
      + '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
      + '</p:childTnLst></p:cTn></p:par></p:tnLst>' + (bld ? `<p:bldLst>${bld}</p:bldLst>` : '') + '</p:timing>';
  }

  /* ---------- Bilder ---------- */
  function datenAusUrl(url){
    const m = /^data:image\/(png|jpeg|jpg);base64,(.*)$/.exec(url || '');
    if (!m) return null;
    return { ext:m[1] === 'png' ? 'png' : 'jpeg', b64:m[2] };
  }
  /* Piktogramm (Emoji) als Bild zeichnen – so sieht es auch ohne die Emoji-Schrift überall gleich aus */
  function piktoBild(el){
    const max = 512, v = el.w / el.h;
    const w = Math.round(v >= 1 ? max : max * v), h = Math.round(v >= 1 ? max / v : max);
    const c = document.createElement('canvas');
    c.width = Math.max(8, w); c.height = Math.max(8, h);
    const g = c.getContext('2d');
    g.scale(c.width / 100, c.height / 100);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '86px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.fillText(el.zeichen, 50, 54);
    return c.toDataURL('image/png');
  }

  /* ---------- Formen ---------- */
  const FORM_PRST = {};
  PP.FORMEN.forEach(f => { FORM_PRST[f.id] = f; });

  /* ---------- Hauptfunktion ---------- */
  PP.exportiere = async function(pres){
    if (!window.JSZip) throw new Error('JSZip fehlt');
    const d = PP.DESIGNS.find(z => z.id === pres.design) || PP.DESIGNS[0];
    const dunkel = PP.istDunkel(d.bg);
    window.JSZip.defaults.createFolders = false;      // keine leeren Ordner in der Datei (sonst mögen OneDrive und Teams sie nicht)
    const zip = new JSZip();
    const layouts = PP.LAYOUT_REIHE;
    const folien = pres.folien;
    let medienNr = 0;
    const medien = new Map();
    const ct = [];

    folien.forEach((f, i) => {
      const n = i + 1;
      const rels = [`<Relationship Id="rId1" Type="${REL}/slideLayout" Target="../slideLayouts/slideLayout${layouts.indexOf(f.layout) + 1}.xml"/>`];
      const spid = {};
      let nr = 1;
      const teile = f.els.map(el => {
        const id = ++nr;
        spid[el.id] = id;
        if (el.typ === 'text'){
          const ph = el.rolle && PP.LAYOUTS[f.layout].felder.some(fe => fe.rolle === el.rolle);
          if (ph){
            return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${PH_NAME[el.rolle]} ${id - 1}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ${phAttr(f.layout, el.rolle)}/></p:nvPr></p:nvSpPr>`
              + `<p:spPr>${xfrm(el)}</p:spPr>${textKoerper(el, true, d)}</p:sp>`;
          }
          return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="Textfeld ${id - 1}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>`
            + `<p:spPr>${xfrm(el)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr>${textKoerper(el, false, d)}</p:sp>`;
        }
        if (el.typ === 'bild' || el.typ === 'picto'){
          const daten = datenAusUrl(el.typ === 'picto' ? piktoBild(el) : el.src);
          if (!daten){ delete spid[el.id]; return ''; }
          let name = medien.get(daten.b64);          // gleiches Bild nur einmal in die Datei
          if (!name){ name = `bild${++medienNr}.${daten.ext}`; medien.set(daten.b64, name); zip.file('ppt/media/' + name, daten.b64, { base64:true }); }
          const rid = 'rId' + (rels.length + 1);
          rels.push(`<Relationship Id="${rid}" Type="${REL}/image" Target="../media/${name}"/>`);
          return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Grafik ${id - 1}"${el.typ === 'picto' ? ' descr="Piktogramm"' : ''}/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>`
            + `<p:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>`
            + `<p:spPr>${xfrm(el)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
        }
        if (el.typ === 'form'){
          const F = FORM_PRST[el.form] || FORM_PRST.rechteck;
          const fuell = hex6(el.fuell) || d.akzente[0];
          return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${x(F.name.split(':')[0])} ${id - 1}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>`
            + `<p:spPr>${xfrm(el)}<a:prstGeom prst="${F.prst}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${fuell}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>`
            + `${textKoerper(Object.assign({}, el, { ausr:el.ausr || 'c', vert:'m' }), false, d, PP.formTextFarbe(fuell))}</p:sp>`;
        }
        delete spid[el.id];
        return '';
      }).join('');
      const ueb = UEB[f.uebergang] ? `<p:transition spd="med">${UEB[f.uebergang]}</p:transition>` : '';
      zip.file(`ppt/slides/slide${n}.xml`, KOPF + `<p:sld ${NS}><p:cSld><p:spTree>${GRP}${teile}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>${ueb}${timingXML(f, spid)}</p:sld>`);
      zip.file(`ppt/slides/_rels/slide${n}.xml.rels`, KOPF + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels.join('')}</Relationships>`);
      ct.push(`<Override PartName="/ppt/slides/slide${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`);
    });

    layouts.forEach((id, i) => {
      zip.file(`ppt/slideLayouts/slideLayout${i + 1}.xml`, layoutXML(id));
      zip.file(`ppt/slideLayouts/_rels/slideLayout${i + 1}.xml.rels`, KOPF + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`);
      ct.push(`<Override PartName="/ppt/slideLayouts/slideLayout${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>`);
    });
    zip.file('ppt/slideMasters/slideMaster1.xml', masterXML(d, dunkel, layouts.length));
    zip.file('ppt/slideMasters/_rels/slideMaster1.xml.rels', KOPF + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + layouts.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${REL}/slideLayout" Target="../slideLayouts/slideLayout${i + 1}.xml"/>`).join('')
      + `<Relationship Id="rId${layouts.length + 1}" Type="${REL}/theme" Target="../theme/theme1.xml"/></Relationships>`);
    zip.file('ppt/theme/theme1.xml', themeXML(d, dunkel));

    zip.file('ppt/presentation.xml', KOPF + `<p:presentation ${NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>`
      + '<p:sldIdLst>' + folien.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 6}"/>`).join('') + '</p:sldIdLst>'
      + '<p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>');
    zip.file('ppt/_rels/presentation.xml.rels', KOPF + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + `<Relationship Id="rId1" Type="${REL}/slideMaster" Target="slideMasters/slideMaster1.xml"/>`
      + `<Relationship Id="rId2" Type="${REL}/presProps" Target="presProps.xml"/>`
      + `<Relationship Id="rId3" Type="${REL}/viewProps" Target="viewProps.xml"/>`
      + `<Relationship Id="rId4" Type="${REL}/theme" Target="theme/theme1.xml"/>`
      + `<Relationship Id="rId5" Type="${REL}/tableStyles" Target="tableStyles.xml"/>`
      + folien.map((_, i) => `<Relationship Id="rId${i + 6}" Type="${REL}/slide" Target="slides/slide${i + 1}.xml"/>`).join('')
      + '</Relationships>');
    zip.file('ppt/presProps.xml', KOPF + `<p:presentationPr ${NS}/>`);
    zip.file('ppt/viewProps.xml', KOPF + `<p:viewPr ${NS}><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:gridSpacing cx="72008" cy="72008"/></p:viewPr>`);
    zip.file('ppt/tableStyles.xml', KOPF + '<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>');

    const jetzt = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    const titel = PP.titelVon ? PP.titelVon(pres) : 'Präsentation';
    zip.file('docProps/core.xml', KOPF + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
      + `<dc:title>${x(titel)}</dc:title><dc:creator>Lernportal</dc:creator><cp:lastModifiedBy>Lernportal</cp:lastModifiedBy><cp:revision>1</cp:revision>`
      + `<dcterms:created xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:modified></cp:coreProperties>`);
    zip.file('docProps/app.xml', KOPF + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">'
      + `<TotalTime>0</TotalTime><Application>Microsoft Office PowerPoint</Application><PresentationFormat>Breitbild</PresentationFormat><Slides>${folien.length}</Slides></Properties>`);

    zip.file('[Content_Types].xml', KOPF + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
      + '<Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/>'
      + '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>'
      + '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>'
      + ct.join('')
      + '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
      + '<Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>'
      + '<Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/>'
      + '<Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>'
      + '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
      + '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'
      + '</Types>');
    zip.file('_rels/.rels', KOPF + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>'
      + '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
      + '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>'
      + '</Relationships>');

    return zip.generateAsync({ type:'blob', mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation', compression:'DEFLATE' });
  };
})();
