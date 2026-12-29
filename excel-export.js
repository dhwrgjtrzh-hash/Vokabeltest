/* =====================================================================
   Excel-Übungsraum – Speichern als echte Excel-Datei (.xlsx) – 29.12.2026

   Baut die Datei selbst zusammen (mit JSZip), damit sie sich im echten Excel wie eine normale Arbeitsmappe verhält:
   echte Formeln (in der Datei immer englisch, Excel zeigt sie wieder deutsch), Zahlenformate, Rahmen, verbundene Zellen,
   bedingte Formatierung und echte Diagramme.
   ===================================================================== */
(function(){
  'use strict';
  const E = window.EXCEL, XF = window.XF, XD = window.XD;
  const KOPF = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', SS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', PR = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const x = s => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const FEHLER = { '#WERT!':'#VALUE!', '#BEZUG!':'#REF!', '#NV':'#N/A', '#ZAHL!':'#NUM!' };
  const emu = p => Math.round(p * 9525);

  function format(f){
    if (!f) return null; const n = f.n == null ? (f.t === 'p' ? 0 : 2) : f.n, k = n ? '.' + '0'.repeat(n) : '';
    if (f.t === 'z') return (f.k ? '#,##0' : '0') + k;
    if (f.t === 'w') return f.a ? `_ "CHF"\\ * #,##0${k}_ ;_ "CHF"\\ * \\-#,##0${k}_ ;_ "CHF"\\ * "-"${n ? '?'.repeat(n) : ''}_ ;_ @_ ` : `"CHF"\\ #,##0${k}`;
    if (f.t === 'p') return '0' + k + '%'; return f.t === 'd' ? 14 : f.t === 'u' ? 20 : 49;
  }

  async function exportiere(q, titel){
    window.JSZip.defaults.createFolders = false;      // keine leeren Ordner in der Datei (sonst mögen OneDrive und Teams sie nicht)
    const { D, wert, zeigt, breite, hoehe, MG } = q, zip = new window.JSZip();
    /* ---------- Formate ---------- */
    const fonts = ['<font><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font>'], fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'], borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], numf = [], xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], dxf = [];
    const nr = (L, t) => { let i = L.indexOf(t); if (i < 0){ L.push(t); i = L.length - 1; } return i; };
    function stil(st){
      if (!st || !Object.keys(st).length) return 0;
      const fo = nr(fonts, `<font>${st.b ? '<b/>' : ''}${st.i ? '<i/>' : ''}${st.u ? '<u/>' : ''}<sz val="${st.gr || 11}"/><color rgb="FF${st.fa || '000000'}"/><name val="${x(st.art || 'Calibri')}"/><family val="2"/></font>`), fi = st.fu ? nr(fills, `<fill><patternFill patternType="solid"><fgColor rgb="FF${st.fu}"/><bgColor indexed="64"/></patternFill></fill>`) : 0;
      const r = st.rl || {}, s = (n, k) => r[k] ? `<${n} style="${r[k] === 2 ? 'medium' : 'thin'}"><color rgb="FF000000"/></${n}>` : `<${n}/>`, bo = nr(borders, `<border>${s('left', 'l')}${s('right', 'r')}${s('top', 'o')}${s('bottom', 'u')}<diagonal/></border>`);
      const f = format(st.zf), nf = f == null ? 0 : typeof f === 'number' ? f : 164 + nr(numf, f), al = [st.h ? ` horizontal="${{ l:'left', c:'center', r:'right' }[st.h]}"` : '', st.v ? ` vertical="${{ o:'top', m:'center', u:'bottom' }[st.v]}"` : '', st.um ? ' wrapText="1"' : ''].join('');
      return nr(xfs, `<xf numFmtId="${nf}" fontId="${fo}" fillId="${fi}" borderId="${bo}" xfId="0"${nf ? ' applyNumberFormat="1"' : ''}${fo ? ' applyFont="1"' : ''}${fi ? ' applyFill="1"' : ''}${bo ? ' applyBorder="1"' : ''}${al ? ` applyAlignment="1"><alignment${al}/></xf>` : '/>'}`);
    }
    /* ---------- Zellen ---------- */
    const Z = new Map(), texte = [], tnr = t => nr(texte, t); let bis = { z:0, s:0 };
    const setze = (z, s, inhalt) => { if (!Z.has(z)) Z.set(z, new Map()); Z.get(z).set(s, inhalt); bis = { z:Math.max(bis.z, z), s:Math.max(bis.s, s) }; };
    Object.keys(D.z).forEach(k => {
      const o = XF.ort(k), c = D.z[k], m = MG.find(b => o.z >= b.z0 && o.z <= b.z1 && o.s >= b.s0 && o.s <= b.s1); if (m && (m.z0 !== o.z || m.s0 !== o.s)) return;
      const s = stil(c.st), a = `<c r="${k}"${s ? ` s="${s}"` : ''}`; let t = a + '/>';
      if (c.f !== undefined){
        const v = wert(o.z, o.s); let f = null; try { XF.lies(c.f); f = XF.englisch(c.f); } catch (e) {}
        if (/#BEZUG!/.test(c.f)) f = '#REF!';
        if (f === null) t = `${a} t="s"><v>${tnr(c.f)}</v></c>`;
        else if (v && v.fehler) t = `${a} t="e"><f>${x(f)}</f><v>${FEHLER[v.fehler] || v.fehler}</v></c>`; else if (typeof v === 'boolean') t = `${a} t="b"><f>${x(f)}</f><v>${v ? 1 : 0}</v></c>`; else if (typeof v === 'string') t = `${a} t="str"><f>${x(f)}</f><v>${x(v)}</v></c>`; else t = `${a}><f>${x(f)}</f><v>${v == null ? 0 : v}</v></c>`;
      } else if (c.n !== undefined) t = `${a}><v>${c.n}</v></c>`; else if (c.x !== undefined && c.x !== '') t = `${a} t="s"><v>${tnr(c.x[0] === "'" ? c.x.slice(1) : c.x)}</v></c>`;
      setze(o.z, o.s, t);
      if (m && s) for (let z = m.z0; z <= m.z1; z++) for (let j = m.s0; j <= m.s1; j++) if (z !== o.z || j !== o.s) setze(z, j, `<c r="${XF.name(z, j)}" s="${s}"/>`);
    });
    for (let z = 0; z < XF.ZEILEN; z++) if (hoehe(z) !== 20 && !Z.has(z)) Z.set(z, new Map());
    const zeilen = [...Z.keys()].sort((a, b) => a - b).map(z => { const h = hoehe(z), c = Z.get(z); return `<row r="${z + 1}"${h !== 20 ? ` ht="${XF.rund(h * .75)}" customHeight="1"` : ''}>${[...c.keys()].sort((a, b) => a - b).map(s => c.get(s)).join('')}</row>`; }).join('');
    const cols = Object.keys(D.sb).map(Number).sort((a, b) => a - b).map(s => `<col min="${s + 1}" max="${s + 1}" width="${(breite(s) / 7).toFixed(4)}" customWidth="1"/>`).join('');
    /* ---------- Bedingte Formatierung ---------- */
    let prio = 0; const bed = D.bed.map(b => {
      prio++; if (b.art === 'balken') return `<conditionalFormatting sqref="${b.b}"><cfRule type="dataBar" priority="${prio}"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FF638EC6"/></dataBar></cfRule></conditionalFormatting>`;
      const w = E.BED[b.stil] || E.BED[0], id = nr(dxf, `<dxf><font><color rgb="FF${w.fa}"/></font><fill><patternFill><bgColor rgb="FF${w.fu}"/></patternFill></fill></dxf>`), v = typeof b.w === 'number' ? b.w : `"${String(b.w).replace(/"/g, '""')}"`;
      return `<conditionalFormatting sqref="${b.b}"><cfRule type="cellIs" dxfId="${id}" priority="${prio}" operator="${{ gt:'greaterThan', lt:'lessThan', eq:'equal' }[b.art]}"><formula>${x(v)}</formula></cfRule></conditionalFormatting>`;
    }).join('');
    const mitDia = D.dia.length > 0;
    zip.file('xl/worksheets/sheet1.xml', `${KOPF}<worksheet xmlns="${SS}" xmlns:r="${REL}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1${bis.z || bis.s ? ':' + XF.name(bis.z, bis.s) : ''}"/><sheetViews><sheetView${D.linien ? '' : ' showGridLines="0"'} tabSelected="1" workbookViewId="0"/></sheetViews><sheetFormatPr baseColWidth="10" defaultColWidth="11.4258" defaultRowHeight="15"/>${cols ? `<cols>${cols}</cols>` : ''}<sheetData>${zeilen}</sheetData>${D.mg.length ? `<mergeCells count="${D.mg.length}">${D.mg.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}${bed}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${D.quer ? 'landscape' : 'portrait'}" fitToHeight="0"/>${mitDia ? '<drawing r:id="rId1"/>' : ''}</worksheet>`);
    zip.file('xl/styles.xml', `${KOPF}<styleSheet xmlns="${SS}">${numf.length ? `<numFmts count="${numf.length}">${numf.map((f, i) => `<numFmt numFmtId="${164 + i}" formatCode="${x(f)}"/>`).join('')}</numFmts>` : ''}<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Standard" xfId="0" builtinId="0"/></cellStyles><dxfs count="${dxf.length}">${dxf.join('')}</dxfs></styleSheet>`);
    zip.file('xl/sharedStrings.xml', `${KOPF}<sst xmlns="${SS}" count="${texte.length}" uniqueCount="${texte.length}">${texte.map(t => `<si><t xml:space="preserve">${x(t)}</t></si>`).join('')}</sst>`);
    /* ---------- Diagramme ---------- */
    if (mitDia){
      const stelle = p => { let s = 0, r = p.x; while (s < XF.SPALTEN - 1 && r >= breite(s)){ r -= breite(s); s++; } let z = 0, u = p.y; while (z < XF.ZEILEN - 1 && u >= hoehe(z)){ u -= hoehe(z); z++; } return `<xdr:from><xdr:col>${s}</xdr:col><xdr:colOff>${emu(r)}</xdr:colOff><xdr:row>${z}</xdr:row><xdr:rowOff>${emu(u)}</xdr:rowOff></xdr:from>`; };
      zip.file('xl/worksheets/_rels/sheet1.xml.rels', `${KOPF}<Relationships xmlns="${PR}"><Relationship Id="rId1" Type="${REL}/drawing" Target="../drawings/drawing1.xml"/></Relationships>`);
      zip.file('xl/drawings/drawing1.xml', `${KOPF}<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">${D.dia.map((d, i) => `<xdr:oneCellAnchor>${stelle(d)}<xdr:ext cx="${emu(d.w)}" cy="${emu(d.h)}"/><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i + 2}" name="Diagramm ${i + 1}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="${REL}" r:id="rId${i + 1}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:oneCellAnchor>`).join('')}</xdr:wsDr>`);
      zip.file('xl/drawings/_rels/drawing1.xml.rels', `${KOPF}<Relationships xmlns="${PR}">${D.dia.map((d, i) => `<Relationship Id="rId${i + 1}" Type="${REL}/chart" Target="../charts/chart${i + 1}.xml"/>`).join('')}</Relationships>`);
      D.dia.forEach((d, i) => zip.file(`xl/charts/chart${i + 1}.xml`, diagramm(d, XD.daten(d, wert, zeigt))));
    }
    zip.file('xl/workbook.xml', `${KOPF}<workbook xmlns="${SS}" xmlns:r="${REL}"><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="24000" windowHeight="12000"/></bookViews><sheets><sheet name="Tabelle1" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`);
    zip.file('xl/_rels/workbook.xml.rels', `${KOPF}<Relationships xmlns="${PR}"><Relationship Id="rId1" Type="${REL}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${REL}/styles" Target="styles.xml"/><Relationship Id="rId3" Type="${REL}/sharedStrings" Target="sharedStrings.xml"/></Relationships>`);
    const jetzt = new Date().toISOString().slice(0, 19) + 'Z';
    zip.file('docProps/core.xml', `${KOPF}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(titel)}</dc:title><dcterms:created xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${jetzt}</dcterms:modified></cp:coreProperties>`);
    zip.file('docProps/app.xml', `${KOPF}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Excel</Application></Properties>`);
    zip.file('_rels/.rels', `${KOPF}<Relationships xmlns="${PR}"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="${REL}/extended-properties" Target="docProps/app.xml"/></Relationships>`);
    const T = 'application/vnd.openxmlformats-officedocument.';
    zip.file('[Content_Types].xml', `${KOPF}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${T}spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${T}spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${T}spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="${T}spreadsheetml.sharedStrings+xml"/>${mitDia ? `<Override PartName="/xl/drawings/drawing1.xml" ContentType="${T}drawing+xml"/>` + D.dia.map((d, i) => `<Override PartName="/xl/charts/chart${i + 1}.xml" ContentType="${T}drawingml.chart+xml"/>`).join('') : ''}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="${T}extended-properties+xml"/></Types>`);
    return zip.generateAsync({ type:'blob', mimeType:T + 'spreadsheetml.sheet', compression:'DEFLATE' });
  }
  E.exportiere = exportiere;

  const abs = o => `$${XF.spalte(o[1])}$${o[0] + 1}`, bez = (a, b) => 'Tabelle1!' + abs(a) + (b && (b[0] !== a[0] || b[1] !== a[1]) ? ':' + abs(b) : '');
  function diagramm(d, D){
    const F = (XD.FARBEN[d.farben || 0] || XD.FARBEN[0]).f, T = XD.titel(d, D), leg = XD.legende(d, D), fuell = f => `<c:spPr><a:solidFill><a:srgbClr val="${f}"/></a:solidFill></c:spPr>`, kreis = d.typ === 'kreis', linie = d.typ === 'linie';
    const grau = g => `<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="${g}"><a:solidFill><a:srgbClr val="595959"/></a:solidFill></a:defRPr></a:pPr><a:endParaRPr lang="de-CH"/></a:p></c:txPr>`;
    const lab = d.werte ? `<c:dLbls><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>${grau(1000)}${kreis ? '' : linie ? '<c:dLblPos val="t"/>' : '<c:dLblPos val="outEnd"/>'}<c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>` : '';
    const kat = `<c:cat><c:strRef>${D.katOrt ? `<c:f>${bez(...D.katOrt)}</c:f>` : ''}<c:strCache><c:ptCount val="${D.kat.length}"/>${D.kat.map((t, i) => `<c:pt idx="${i}"><c:v>${x(t)}</c:v></c:pt>`).join('')}</c:strCache></c:strRef></c:cat>`;
    const R = (kreis ? D.reihen.slice(0, 1) : D.reihen).map((r, i) => `<c:ser><c:idx val="${i}"/><c:order val="${i}"/>${r.nameOrt ? `<c:tx><c:strRef><c:f>${bez(r.nameOrt)}</c:f><c:strCache><c:ptCount val="1"/><c:pt idx="0"><c:v>${x(r.name)}</c:v></c:pt></c:strCache></c:strRef></c:tx>` : ''}`
      + (kreis ? D.kat.map((k, j) => `<c:dPt><c:idx val="${j}"/><c:bubble3D val="0"/><c:spPr><a:solidFill><a:srgbClr val="${F[j % F.length]}"/></a:solidFill><a:ln w="19050"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:ln></c:spPr></c:dPt>`).join('') : linie ? `<c:spPr><a:ln w="28575" cap="rnd"><a:solidFill><a:srgbClr val="${F[i % F.length]}"/></a:solidFill><a:round/></a:ln></c:spPr><c:marker><c:symbol val="circle"/><c:size val="5"/>${fuell(F[i % F.length])}</c:marker>` : fuell(F[i % F.length]) + '<c:invertIfNegative val="0"/>')
      + lab + (D.katOrt ? kat : '') + `<c:val><c:numRef><c:f>${bez(...r.ort)}</c:f><c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="${r.werte.length}"/>${r.werte.map((v, j) => v == null ? '' : `<c:pt idx="${j}"><c:v>${v}</c:v></c:pt>`).join('')}</c:numCache></c:numRef></c:val>${linie ? '<c:smooth val="0"/>' : ''}</c:ser>`).join('');
    const achsen = '<c:axId val="111111111"/><c:axId val="222222222"/>', quer = d.typ === 'balken';
    const art = kreis ? `<c:pieChart><c:varyColors val="1"/>${R}<c:firstSliceAng val="0"/></c:pieChart>` : linie ? `<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>${R}<c:marker val="1"/>${achsen}</c:lineChart>` : `<c:barChart><c:barDir val="${quer ? 'bar' : 'col'}"/><c:grouping val="clustered"/><c:varyColors val="0"/>${R}<c:gapWidth val="${D.reihen.length > 1 ? 100 : 120}"/>${achsen}</c:barChart>`;
    const ln = f => `<c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="${f}"/></a:solidFill></a:ln></c:spPr>`;
    const ax = kreis ? '' : `<c:catAx><c:axId val="111111111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="${quer ? 'l' : 'b'}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>${ln('BFBFBF')}${grau(1000)}<c:crossAx val="222222222"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx><c:valAx><c:axId val="222222222"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="${quer ? 'b' : 'l'}"/><c:majorGridlines>${ln('D9D9D9')}</c:majorGridlines><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${grau(1000)}<c:crossAx val="111111111"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx>`;
    return `${KOPF}<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="${REL}"><c:roundedCorners val="0"/><c:chart>${T === null ? '<c:autoTitleDeleted val="1"/>' : `<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1400" b="0"/></a:pPr><a:r><a:rPr lang="de-CH" sz="1400" b="0"><a:solidFill><a:srgbClr val="595959"/></a:solidFill></a:rPr><a:t>${x(T)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>`}<c:plotArea><c:layout/>${art}${ax}</c:plotArea>${leg ? `<c:legend><c:legendPos val="b"/><c:overlay val="0"/>${grau(1000)}</c:legend>` : ''}<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="D9D9D9"/></a:solidFill></a:ln></c:spPr></c:chartSpace>`;
  }
})();
