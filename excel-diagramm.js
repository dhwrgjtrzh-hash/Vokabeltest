/* =====================================================================
   Excel-Übungsraum – Diagramme zeichnen (29.12.2026)
   Säulen, Balken, Linien und Kreis – sieht aus wie im echten Excel (Office-Farben, Titel oben, Legende unten).
   XD.daten(d, wert)  → { kat:[…], reihen:[{ name, werte }] }   (wert(z, s) liefert den Zellwert)
   XD.svg(d, daten, b, h, anzeige) → SVG-Text
   ===================================================================== */
(function(){
  'use strict';
  const XF = window.XF, XD = window.XD = {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  XD.TYPEN = { saeule:'Gruppierte Säulen', balken:'Gruppierte Balken', linie:'Linie', kreis:'Kreis' };
  XD.FARBEN = [
    { n:'Farbig 1', f:['4472C4', 'ED7D31', 'A5A5A5', 'FFC000', '5B9BD5', '70AD47', '264478', '9E480E', '636363', '997300'] },
    { n:'Farbig 2', f:['70AD47', '5B9BD5', 'FFC000', 'ED7D31', '4472C4', 'A5A5A5', '43682B', '255E91', '997300', '9E480E'] },
    { n:'Farbig 3', f:['C0504D', '9BBB59', '8064A2', '4BACC6', 'F79646', '4F81BD', '772C2A', '5F7530', '4D3B62', '276A7C'] },
    { n:'Blau', f:['1F4E79', '2E75B6', '5B9BD5', '9DC3E6', 'BDD7EE', '203864', '2F5597', '8FAADC', 'B4C7E7', 'DAE3F3'] },
    { n:'Orange', f:['C55A11', 'ED7D31', 'F4B183', 'F8CBAD', '843C0C', 'FFC000', 'BF9000', 'FFD966', 'FFE699', '7F6000'] },
    { n:'Grün', f:['385723', '548235', '70AD47', 'A9D18E', 'C5E0B4', '00B050', '007A37', '92D050', 'B9E08A', '275317'] }
  ];
  const text = v => v == null ? '' : typeof v === 'number' ? String(XF.rund(v)) : v === true ? 'WAHR' : v === false ? 'FALSCH' : v.fehler || String(v);

  XD.daten = (d, wert, zeigt) => {
    const B = d.b.map(XF.bereich), z0 = B[0].z0, z1 = B[0].z1, gleich = B.every(b => b.z0 === z0 && b.z1 === z1);
    let M = [], O = [];                                                        // O: wo steht der Wert (für die Excel-Datei)
    if (gleich){ for (let z = z0; z <= z1; z++){ const r = [], o = []; B.forEach(b => { for (let s = b.s0; s <= b.s1; s++){ r.push(wert(z, s)); o.push([z, s]); } }); M.push(r); O.push(o); } }
    else B.forEach(b => { for (let z = b.z0; z <= b.z1; z++){ const r = [], o = []; for (let s = b.s0; s <= b.s1; s++){ r.push(wert(z, s)); o.push([z, s]); } M.push(r); O.push(o); } });
    const istText = v => typeof v === 'string' && v !== '', leer = v => v == null || v === '';
    const br = Math.max(...M.map(r => r.length)); M.forEach((r, i) => { while (r.length < br){ r.push(null); O[i].push(null); } });
    let kopf = M.length > 1 && (M[0].slice(br > 1 ? 1 : 0).some(istText) || (br > 1 && leer(M[0][0]) && M[0].slice(1).some(v => !leer(v)))), kat = br > 1 && (M.slice(kopf ? 1 : 0).some(r => istText(r[0])) || (kopf && leer(M[0][0])));
    /* Wie Excel: Die längere Richtung sind die Beschriftungen */
    if (br - (kat ? 1 : 0) > M.length - (kopf ? 1 : 0)){ M = M[0].map((x, s) => M.map(r => r[s])); O = O[0].map((x, s) => O.map(r => r[s])); [kopf, kat] = [kat, kopf]; }
    const n = M.length, m = M[0].length, a = kopf ? 1 : 0, k = kat ? 1 : 0, zz = (i, j) => zeigt && O[i][j] ? zeigt(...O[i][j]) : text(M[i][j]);
    const D = { kat:[], katOrt:null, reihen:[] };
    for (let i = a; i < n; i++) D.kat.push(kat ? zz(i, 0) : String(i - a + 1));
    if (kat) D.katOrt = [O[a][0], O[n - 1][0]];
    for (let j = k; j < m; j++){ const w = [], t = []; for (let i = a; i < n; i++){ const v = M[i][j]; w.push(typeof v === 'number' ? v : null); t.push(typeof v === 'number' ? zz(i, j) : ''); } D.reihen.push({ name:kopf ? text(M[0][j]) : 'Datenreihen' + (j - k + 1), nameOrt:kopf ? O[0][j] : null, ort:[O[a][j], O[n - 1][j]], werte:w, texte:t }); }
    return D;
  };
  XD.titel = (d, D) => d.titel === null ? null : d.titel !== undefined && d.titel !== '' ? d.titel : D.reihen.length === 1 && D.reihen[0].nameOrt ? D.reihen[0].name : 'Diagrammtitel';
  XD.legende = (d, D) => d.leg == null ? D.reihen.length > 1 || d.typ === 'kreis' : !!d.leg;
  function schritte(lo, hi, n){
    if (lo === hi){ if (hi === 0) hi = 1; else if (hi > 0) lo = 0; else hi = 0; }
    lo = Math.min(0, lo); hi = Math.max(0, hi);
    const roh = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(roh))), s = [1, 2, 5, 10].map(f => f * p).find(x => x >= roh - 1e-12);
    const a = Math.floor(lo / s + 1e-9) * s; let b = Math.ceil(hi / s - 1e-9) * s; if (hi > 0 && b - hi < s * .05) b += s;
    const L = []; for (let v = a; v <= b + s / 1e6; v += s) L.push(XF.rund(v)); return L;
  }
  const zahl = v => { const t = String(XF.rund(v)), [g, k] = t.replace('-', '').split('.'); return (v < 0 ? '-' : '') + (g.length > 4 ? g.replace(/\B(?=(\d{3})+$)/g, '’') : g) + (k ? '.' + k : ''); };

  XD.svg = (d, D, B, H, skala) => {
    const q = skala || 1, F = (XD.FARBEN[d.farben || 0] || XD.FARBEN[0]).f, fs = 12 * q, T = XD.titel(d, D), leg = XD.legende(d, D), einzeln = d.typ === 'kreis';
    let o = '', oben = 10 * q, unten = H - 8 * q;
    const kuerze = (t, br, g) => { const max = Math.max(1, Math.floor(br / (g * .54))); return t.length > max ? t.slice(0, Math.max(1, max - 1)) + '…' : t; };
    if (T !== null){ const g = Math.min(18 * q, B / Math.max(8, T.length) * 1.75); o += `<text class="xd-titel" x="${B / 2}" y="${oben + 17 * q}" text-anchor="middle" font-size="${g.toFixed(1)}" fill="#595959">${esc(T)}</text>`; oben += 32 * q; }
    if (leg){
      const namen = einzeln ? D.kat : D.reihen.map(r => r.name), br = namen.map(n => 22 * q + String(n).length * fs * .55), zeilen = [[]]; let w = 0;
      namen.forEach((n, i) => { if (w + br[i] > B - 16 * q && zeilen[zeilen.length - 1].length){ zeilen.push([]); w = 0; } zeilen[zeilen.length - 1].push(i); w += br[i]; });
      const L = zeilen.slice(0, 3); let y = unten - (L.length - 1) * 17 * q - 3 * q;
      L.forEach(z => { let x = (B - z.reduce((a, i) => a + br[i], 0)) / 2; z.forEach(i => { o += `<rect x="${x + 2 * q}" y="${y - 8 * q}" width="${9 * q}" height="${9 * q}" fill="#${F[i % F.length]}"/><text x="${x + 15 * q}" y="${y}" font-size="${fs}" fill="#595959">${esc(namen[i])}</text>`; x += br[i]; }); y += 17 * q; });
      unten -= L.length * 17 * q + 6 * q;
    }
    const alle = D.reihen.flatMap(r => r.werte).filter(v => v != null);
    if (!alle.length) return kopf(B, H) + o + `<text x="${B / 2}" y="${(oben + unten) / 2}" text-anchor="middle" font-size="${fs}" fill="#a4262c">Hier sind noch keine Zahlen.</text></svg>`;
    if (d.typ === 'kreis'){
      const W = D.reihen[0].werte.map(v => v > 0 ? v : 0), S = W.reduce((a, b) => a + b, 0), r = Math.max(10, Math.min(B - 30 * q, unten - oben - 8 * q) / 2 - (d.werte ? 4 * q : 0)), mx = B / 2, my = (oben + unten) / 2; let w0 = -Math.PI / 2;
      if (!S) return kopf(B, H) + o + '</svg>';
      W.forEach((v, i) => {
        if (!v) return; const w1 = w0 + v / S * 2 * Math.PI, P = w => `${(mx + r * Math.cos(w)).toFixed(1)},${(my + r * Math.sin(w)).toFixed(1)}`;
        o += v === S ? `<circle cx="${mx}" cy="${my}" r="${r}" fill="#${F[i % F.length]}"/>` : `<path d="M${mx},${my}L${P(w0)}A${r},${r} 0 ${w1 - w0 > Math.PI ? 1 : 0} 1 ${P(w1)}Z" fill="#${F[i % F.length]}" stroke="#fff" stroke-width="${1.5 * q}"/>`;
        if (d.werte){ const m = (w0 + w1) / 2, rr = r * .72; o += `<text x="${(mx + rr * Math.cos(m)).toFixed(1)}" y="${(my + rr * Math.sin(m) + 4 * q).toFixed(1)}" text-anchor="middle" font-size="${fs}" fill="#fff" stroke="#404040" stroke-width="${2.4 * q}" paint-order="stroke" stroke-linejoin="round">${esc(D.reihen[0].texte[i])}</text>`; }
        w0 = w1;
      });
      return kopf(B, H) + o + '</svg>';
    }
    const quer = d.typ === 'balken', ti = schritte(Math.min(...alle), Math.max(...alle), quer ? 5 : Math.max(3, Math.min(7, Math.round((unten - oben) / (34 * q))))), lo = ti[0], hi = ti[ti.length - 1];
    const n = D.kat.length, k = D.reihen.length;
    let links, rechts = B - 14 * q;
    if (quer){
      links = Math.min(B * .4, Math.max(...D.kat.map(t => t.length)) * fs * .55 + 14 * q); unten -= 18 * q;
      const X = v => links + (v - lo) / (hi - lo) * (rechts - links), b = (unten - oben) / n;
      ti.forEach(v => { o += `<path d="M${X(v)},${oben}V${unten}" stroke="${v === 0 ? '#bfbfbf' : '#d9d9d9'}"/><text x="${X(v)}" y="${unten + 14 * q}" text-anchor="middle" font-size="${fs}" fill="#595959">${zahl(v)}</text>`; });
      D.kat.forEach((t, i) => {                                               // im echten Excel steht das Erste unten
        const y = unten - (i + 1) * b, bb = b / (k + (k > 1 ? 1 : 1.2)); o += `<text x="${links - 7 * q}" y="${y + b / 2 + 4 * q}" text-anchor="end" font-size="${fs}" fill="#595959">${esc(kuerze(t, links - 10 * q, fs))}</text>`;
        D.reihen.forEach((r, j) => { const v = r.werte[i]; if (v == null) return; const x0 = X(Math.max(lo, 0)), x1 = X(v), yy = y + (b - bb * k) / 2 + bb * (k - 1 - j); o += `<rect x="${Math.min(x0, x1)}" y="${yy}" width="${Math.abs(x1 - x0)}" height="${bb * .96}" fill="#${F[j % F.length]}"/>`; if (d.werte) o += `<text x="${x1 + 5 * q}" y="${yy + bb / 2 + 4 * q}" font-size="${fs}" fill="#404040">${esc(r.texte[i])}</text>`; });
      });
      return kopf(B, H) + o + '</svg>';
    }
    links = Math.max(...ti.map(v => zahl(v).length)) * fs * .56 + 14 * q;
    const b = (rechts - links) / n, schraeg = Math.max(...D.kat.map(t => t.length)) * fs * .55 > b * .98 && Math.max(...D.kat.map(t => t.length)) > 3, tief = schraeg ? Math.min(62 * q, Math.max(...D.kat.map(t => t.length)) * fs * .4 + 14 * q) : 18 * q; unten -= tief;
    const Y = v => unten - (v - lo) / (hi - lo) * (unten - oben), y0 = Y(Math.max(lo, 0));
    ti.forEach(v => { o += `<path d="M${links},${Y(v).toFixed(1)}H${rechts}" stroke="${v === 0 ? '#bfbfbf' : '#d9d9d9'}"/><text x="${links - 6 * q}" y="${Y(v) + 4 * q}" text-anchor="end" font-size="${fs}" fill="#595959">${zahl(v)}</text>`; });
    const jede = !schraeg && n > 1 ? Math.max(1, Math.ceil(Math.max(...D.kat.map(t => t.length)) * fs * .55 / b)) : Math.max(1, Math.ceil(fs * 1.05 / b));
    D.kat.forEach((t, i) => { if (i % jede) return; const x = links + b * (i + .5); o += schraeg ? `<text transform="translate(${x + 4 * q},${unten + 13 * q}) rotate(-40)" text-anchor="end" font-size="${fs}" fill="#595959">${esc(kuerze(t, 78 * q, fs))}</text>` : `<text x="${x}" y="${unten + 14 * q}" text-anchor="middle" font-size="${fs}" fill="#595959">${esc(t)}</text>`; });
    D.reihen.forEach((r, j) => {
      const f = F[j % F.length];
      if (d.typ === 'linie'){
        let p = '', auf = false; r.werte.forEach((v, i) => { if (v == null){ auf = false; return; } p += `${auf ? 'L' : 'M'}${(links + b * (i + .5)).toFixed(1)},${Y(v).toFixed(1)}`; auf = true; });
        o += `<path d="${p}" fill="none" stroke="#${f}" stroke-width="${2.6 * q}" stroke-linejoin="round" stroke-linecap="round"/>`;
        r.werte.forEach((v, i) => { if (v == null) return; const x = links + b * (i + .5); o += `<circle cx="${x}" cy="${Y(v)}" r="${3.2 * q}" fill="#${f}"/>`; if (d.werte) o += `<text x="${x}" y="${Y(v) - 8 * q}" text-anchor="middle" font-size="${fs}" fill="#404040">${esc(r.texte[i])}</text>`; });
      } else {
        const bb = b / (k + (k > 1 ? 1 : 1.2)), ab = (b - bb * k) / 2;
        r.werte.forEach((v, i) => { if (v == null) return; const x = links + b * i + ab + bb * j, y = Y(v); o += `<rect x="${x.toFixed(1)}" y="${Math.min(y, y0).toFixed(1)}" width="${(bb * .96).toFixed(1)}" height="${Math.abs(y0 - y).toFixed(1)}" fill="#${f}"/>`; if (d.werte) o += `<text x="${(x + bb * .48).toFixed(1)}" y="${(v < 0 ? y + 14 * q : y - 5 * q).toFixed(1)}" text-anchor="middle" font-size="${fs}" fill="#404040">${esc(r.texte[i])}</text>`; });
      }
    });
    return kopf(B, H) + o + '</svg>';
  };
  const kopf = (B, H) => `<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${H}" viewBox="0 0 ${B} ${H}" font-family="Calibri, Carlito, 'Segoe UI', Arial, sans-serif">`;
})();
