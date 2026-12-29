/* =====================================================================
   Excel-Übungsraum – Rechnen mit deutschen Formeln (29.12.2026)

   Versteht Formeln wie im echten Excel mit Schweizer Einstellung: =SUMME(B4:B7), =B4*C4, =WENN(D4>20;"gut";"weniger"), $B$1
   Dezimalzeichen ist der Punkt, zwischen den Teilen steht der Strichpunkt.
   XF.lies(text)          → Baum (oder Fehler mit einer Erklärung für Kinder)
   XF.rechne(baum, hole)  → Zahl, Text, true/false, null (leer) oder { fehler:'#DIV/0!' }
   XF.schiebe(text, dz, ds)  → Formel beim Kopieren oder Ausfüllen anpassen
   XF.verschoben(text, …)    → Formel nach dem Einfügen oder Löschen von Zeilen und Spalten anpassen
   XF.englisch(text)         → für die Excel-Datei (dort stehen die Namen immer englisch und mit Komma)
   ===================================================================== */
(function(){
  'use strict';
  const XF = window.XF = {};
  XF.ZEILEN = 100; XF.SPALTEN = 26;
  const F = t => ({ fehler:t });
  const istF = v => !!v && typeof v === 'object' && !!v.fehler;
  XF.istFehler = istF;
  XF.spalte = n => { let s = ''; n++; while (n > 0){ const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = (n - 1 - r) / 26; } return s; };
  XF.nummer = s => { let n = 0; for (const c of s.toUpperCase()) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };
  XF.name = (z, s) => XF.spalte(s) + (z + 1);
  XF.ort = t => { const m = /^\$?([A-Za-z]{1,2})\$?(\d{1,3})$/.exec(t); return m ? { z:+m[2] - 1, s:XF.nummer(m[1]) } : null; };
  XF.bereich = t => { const [a, b] = String(t).split(':'), p = XF.ort(a), q = b ? XF.ort(b) : p; return p && q ? { z0:Math.min(p.z, q.z), z1:Math.max(p.z, q.z), s0:Math.min(p.s, q.s), s1:Math.max(p.s, q.s) } : null; };
  XF.bereichName = b => XF.name(b.z0, b.s0) + (b.z0 === b.z1 && b.s0 === b.s1 ? '' : ':' + XF.name(b.z1, b.s1));

  /* ---------- Funktionen: deutsch → englisch, Beschreibung ---------- */
  XF.FUNKTIONEN = {
    SUMME:['SUM', 'Zahl1; Zahl2; …', 'Addiert alle Zahlen.'], MITTELWERT:['AVERAGE', 'Zahl1; Zahl2; …', 'Berechnet den Durchschnitt.'],
    MAX:['MAX', 'Zahl1; Zahl2; …', 'Zeigt die grösste Zahl.'], MIN:['MIN', 'Zahl1; Zahl2; …', 'Zeigt die kleinste Zahl.'],
    ANZAHL:['COUNT', 'Bereich', 'Zählt, in wie vielen Feldern eine Zahl steht.'], ANZAHL2:['COUNTA', 'Bereich', 'Zählt alle Felder, die nicht leer sind.'],
    WENN:['IF', 'Prüfung; Dann; Sonst', 'Entscheidet: Stimmt die Prüfung? Dann das eine, sonst das andere.'],
    'ZÄHLENWENN':['COUNTIF', 'Bereich; Kriterium', 'Zählt nur die Felder, die passen.'], SUMMEWENN:['SUMIF', 'Bereich; Kriterium; Summenbereich', 'Addiert nur die Zahlen, die passen.'],
    MITTELWERTWENN:['AVERAGEIF', 'Bereich; Kriterium; Bereich', 'Durchschnitt nur von den Zahlen, die passen.'],
    RUNDEN:['ROUND', 'Zahl; Stellen', 'Rundet auf so viele Stellen nach dem Punkt.'], AUFRUNDEN:['ROUNDUP', 'Zahl; Stellen', 'Rundet immer auf.'], ABRUNDEN:['ROUNDDOWN', 'Zahl; Stellen', 'Rundet immer ab.'],
    PRODUKT:['PRODUCT', 'Zahl1; Zahl2; …', 'Multipliziert alle Zahlen.'], RANG:['RANK', 'Zahl; Bereich; 0 oder 1', 'Zeigt den Rang: 1 = die grösste Zahl (mit ;1 am Schluss: die kleinste).'],
    MEDIAN:['MEDIAN', 'Bereich', 'Zeigt den Wert genau in der Mitte.'], 'KGRÖSSTE':['LARGE', 'Bereich; Nummer', 'Zeigt die zweit-, dritt-… grösste Zahl.'], KKLEINSTE:['SMALL', 'Bereich; Nummer', 'Zeigt die zweit-, dritt-… kleinste Zahl.'],
    UND:['AND', 'Prüfung1; Prüfung2', 'Stimmen alle Prüfungen?'], ODER:['OR', 'Prüfung1; Prüfung2', 'Stimmt mindestens eine Prüfung?'], NICHT:['NOT', 'Prüfung', 'Dreht die Antwort um.'],
    HEUTE:['TODAY', '', 'Zeigt das Datum von heute.'], REST:['MOD', 'Zahl; Teiler', 'Zeigt den Rest beim Dividieren.'], GANZZAHL:['INT', 'Zahl', 'Schneidet alles nach dem Punkt ab.'], ABS:['ABS', 'Zahl', 'Zahl ohne Minus.'],
    WURZEL:['SQRT', 'Zahl', 'Berechnet die Quadratwurzel.'], POTENZ:['POWER', 'Zahl; Hochzahl', 'Rechnet hoch.'], ZUFALLSBEREICH:['RANDBETWEEN', 'von; bis', 'Zeigt eine zufällige ganze Zahl.'],
    'LÄNGE':['LEN', 'Text', 'Zählt die Zeichen.'], GROSS:['UPPER', 'Text', 'Schreibt alles in Grossbuchstaben.'], KLEIN:['LOWER', 'Text', 'Schreibt alles in Kleinbuchstaben.'], VERKETTEN:['CONCATENATE', 'Text1; Text2', 'Hängt Texte zusammen.'],
    TAG:['DAY', 'Datum', 'Tag aus einem Datum.'], MONAT:['MONTH', 'Datum', 'Monat aus einem Datum.'], JAHR:['YEAR', 'Datum', 'Jahr aus einem Datum.'], WENNFEHLER:['IFERROR', 'Formel; sonst', 'Zeigt etwas anderes, wenn die Formel einen Fehler hat.']
  };
  const EN = {}; Object.keys(XF.FUNKTIONEN).forEach(d => { EN[XF.FUNKTIONEN[d][0]] = d; });
  XF.deutschVon = n => EN[n.toUpperCase()] || null;

  /* ---------- Zerlegen ---------- */
  function Ungueltig(kurz, text){ this.kurz = kurz; this.text = text; }
  XF.Ungueltig = Ungueltig;
  function stuecke(t){
    const L = []; let i = 0;
    while (i < t.length){
      const r = t.slice(i); let m;
      if ((m = /^\s+/.exec(r))){ i += m[0].length; continue; }
      if ((m = /^"((?:[^"]|"")*)"/.exec(r))){ L.push({ a:'text', v:m[1].replace(/""/g, '"'), t:m[0], i }); i += m[0].length; continue; }
      if (r[0] === '"') throw new Ungueltig('gaensefuesschen', 'Es fehlt ein Anführungszeichen ". Text in einer Formel steht immer zwischen zwei ".');
      if ((m = /^[«»„“”]/.exec(r))) throw new Ungueltig('gaensefuesschen', 'In Formeln brauchst du die geraden Anführungszeichen ".');
      if ((m = /^\$?[A-Za-z]{1,2}\$?\d{1,3}(?![\wÄÖÜäöü(])/.exec(r)) && XF.ort(m[0])){ L.push({ a:'ort', t:m[0].toUpperCase(), i }); i += m[0].length; continue; }
      if ((m = /^[A-Za-zÄÖÜäöü_][\wÄÖÜäöü.]*/.exec(r))){ L.push({ a:'name', t:m[0], i }); i += m[0].length; continue; }
      if ((m = /^\d+(?:\.\d+)?|^\.\d+/.exec(r))){ L.push({ a:'zahl', v:parseFloat(m[0]), t:m[0], i }); i += m[0].length; continue; }
      if ((m = /^(<=|>=|<>|[-+*\/^&=<>%():;])/.exec(r))){ L.push({ a:m[0], t:m[0], i }); i += m[0].length; continue; }
      if (r[0] === ',') throw new Ungueltig('komma', /\d$/.test(t.slice(0, i)) && /^,\d/.test(r) ? 'Schreibe Kommazahlen in Excel mit einem Punkt, zum Beispiel 2.50.' : 'Zwischen den Teilen einer Formel steht ein Strichpunkt ; und kein Komma.');
      if (r[0] === '×' || r[0] === '·') throw new Ungueltig('mal', 'Zum Multiplizieren brauchst du in Excel den Stern *.');
      if (r[0] === '÷') throw new Ungueltig('durch', 'Zum Dividieren brauchst du in Excel den Schrägstrich /.');
      throw new Ungueltig('zeichen', `Das Zeichen «${r[0]}» versteht Excel in einer Formel nicht.`);
    }
    return L;
  }
  XF.stuecke = stuecke;

  /* ---------- Baum ---------- */
  function lies(text){
    const L = stuecke(text.replace(/^=/, '')); let p = 0;
    const da = a => L[p] && L[p].a === a, nimm = () => L[p++];
    if (!L.length) throw new Ungueltig('leer', 'Nach dem = fehlt noch die Rechnung.');
    const zwei = (ops, weiter) => { let l = weiter(); while (L[p] && ops.includes(L[p].a)){ const o = nimm().a; if (!L[p]) throw new Ungueltig('ende', `Nach dem Zeichen ${o} fehlt noch etwas.`); l = { a:'op', o, l, r:weiter() }; } return l; };
    const vergleich = () => zwei(['=', '<>', '<', '>', '<=', '>='], kette), kette = () => zwei(['&'], summe), summe = () => zwei(['+', '-'], mal), mal = () => zwei(['*', '/'], hoch), hoch = () => zwei(['^'], vorz);
    function vorz(){ if (da('-')){ nimm(); return { a:'neg', x:vorz() }; } if (da('+')){ nimm(); return vorz(); } let x = atom(); while (da('%')){ nimm(); x = { a:'proz', x }; } return x; }
    function atom(){
      const s = nimm();
      if (!s) throw new Ungueltig('ende', 'Die Formel ist noch nicht fertig.');
      if (s.a === 'zahl' || s.a === 'text') return { a:'wert', v:s.v };
      if (s.a === 'ort'){
        if (da(':')){ nimm(); const e = nimm(); if (!e || e.a !== 'ort') throw new Ungueltig('bereich', 'Nach dem Doppelpunkt fehlt das zweite Feld, zum Beispiel B4:B7.'); return { a:'bereich', b:XF.bereich(s.t + ':' + e.t) }; }
        return { a:'ort', o:XF.ort(s.t) };
      }
      if (s.a === '('){ const x = vergleich(); if (da(')')) nimm(); else if (L[p]) throw new Ungueltig('klammer', 'Es fehlt eine Klammer ).'); return x; }
      if (s.a === 'name'){
        const N = s.t.toUpperCase();
        if (da('(')){
          nimm(); const A = [];
          if (da(')')) nimm();
          else for (;;){
            if (da(';') || da(')')) A.push({ a:'leer' }); else A.push(vergleich());
            if (da(';')){ nimm(); continue; }
            if (da(')')){ nimm(); break; }
            if (!L[p]) break;                                   // Klammer am Schluss vergessen: Excel ergänzt sie
            throw new Ungueltig('klammer', 'In der Klammer stimmt etwas nicht. Fehlt ein Strichpunkt ; oder eine Klammer ) ?');
          }
          return { a:'fn', n:N, A };
        }
        if (N === 'WAHR' || N === 'FALSCH') return { a:'wert', v:N === 'WAHR' };
        if (XF.FUNKTIONEN[N]) throw new Ungueltig('klammer', `Nach ${N} kommt eine Klammer (, zum Beispiel ${N}(B4:B7).`);
        if (/^(\$?[A-Z]{1,2}\$?\d{1,3})?X(\$?[A-Z]{1,2}\$?\d{1,3}|\d+)?$/.test(N)) throw new Ungueltig('mal', 'Zum Multiplizieren brauchst du in Excel den Stern * und nicht das x.');
        return { a:'fehler', v:'#NAME?' };
      }
      throw new Ungueltig('reihe', `An dieser Stelle passt das Zeichen ${s.t} nicht.`);
    }
    const b = vergleich();
    if (L[p]){
      if ((L[p].a === 'name' || L[p].a === 'ort') && /^x/i.test(L[p].t)) throw new Ungueltig('mal', 'Zum Multiplizieren brauchst du in Excel den Stern * und nicht das x.');
      if (L[p].a === ':') throw new Ungueltig('durch', 'Zum Dividieren brauchst du in Excel den Schrägstrich / und nicht den Doppelpunkt.');
      if (L[p].a === ')') throw new Ungueltig('klammer', 'Es hat eine Klammer ) zu viel.');
      throw new Ungueltig('reihe', `Vor «${L[p].t}» fehlt ein Rechenzeichen.`);
    }
    return b;
  }
  XF.lies = lies;
  /* Fehlende Klammern am Schluss ergänzen und Namen gross schreiben (wie Excel) */
  XF.schoen = text => {
    const L = stuecke(text.replace(/^=/, '')); let k = 0; L.forEach(s => { if (s.a === '(') k++; if (s.a === ')') k--; });
    let t = text.replace(/^=/, ''), v = 0;
    L.forEach(s => { const n = s.a === 'ort' || s.a === 'name' ? s.t.toUpperCase() : null; if (n){ t = t.slice(0, s.i + v) + n + t.slice(s.i + v + s.t.length); } });
    return '=' + t.trim() + ')'.repeat(Math.max(0, k));
  };

  /* ---------- Rechnen ---------- */
  const zahl = v => { if (istF(v)) return v; if (v == null || v === '') return 0; if (v === true) return 1; if (v === false) return 0; if (typeof v === 'number') return v; const t = String(v).trim().replace(/['’]/g, ''); return /^[-+]?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : F('#WERT!'); };
  const text = v => v == null ? '' : v === true ? 'WAHR' : v === false ? 'FALSCH' : typeof v === 'number' ? String(XF.rund(v)) : String(v);
  XF.rund = v => { if (!isFinite(v)) return v; const r = parseFloat(v.toPrecision(12)); return Object.is(r, -0) ? 0 : r; };
  function passt(v, k){
    if (istF(v)) return false;
    let op = '=', r = k; const m = typeof k === 'string' && /^(<=|>=|<>|<|>|=)(.*)$/.exec(k); if (m){ op = m[1]; r = m[2]; }
    const rn = typeof r === 'number' ? r : /^[-+]?\d+(\.\d+)?$/.test(String(r).trim()) ? parseFloat(r) : null;
    if (rn !== null){ if (typeof v !== 'number') return op === '<>'; return { '=':v === rn, '<>':v !== rn, '<':v < rn, '>':v > rn, '<=':v <= rn, '>=':v >= rn }[op]; }
    const a = text(v).toLowerCase(), b = String(r == null ? '' : r).toLowerCase();
    const gl = /[*?]/.test(b) ? new RegExp('^' + b.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$').test(a) : a === b;
    return op === '=' ? gl : op === '<>' ? !gl : false;
  }
  const RUND = (v, n, art) => { const f = Math.pow(10, n), x = XF.rund(v * f); return XF.rund((art === 'auf' ? Math.sign(x) * Math.ceil(Math.abs(x)) : art === 'ab' ? Math.trunc(x) : Math.sign(x) * Math.round(Math.abs(x))) / f); };
  XF.datumZahl = (j, m, t) => Math.round((Date.UTC(j, m - 1, t) - Date.UTC(1899, 11, 30)) / 864e5);
  XF.zahlDatum = n => new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 864e5);

  function rechne(k, hole){
    const W = x => rechne(x, hole);
    const felder = x => { if (x.a === 'bereich'){ const L = []; for (let z = x.b.z0; z <= x.b.z1; z++) for (let s = x.b.s0; s <= x.b.s1; s++) L.push(hole(z, s)); return L; } if (x.a === 'ort') return [hole(x.o.z, x.o.s)]; return null; };
    /* Zahlen aus Bereichen (Text und Leeres zählt nicht) und einzelne Werte */
    const zahlen = A => { const L = []; for (const x of A){ const f = felder(x); if (f){ for (const v of f){ if (istF(v)) return v; if (typeof v === 'number') L.push(v); } } else if (x.a !== 'leer'){ const v = zahl(W(x)); if (istF(v)) return v; L.push(v); } } return L; };
    switch (k.a){
      case 'wert': return k.v;
      case 'leer': return null;
      case 'fehler': return F(k.v);
      case 'ort': { const v = hole(k.o.z, k.o.s); return v; }
      case 'bereich': return F('#WERT!');
      case 'neg': { const v = zahl(W(k.x)); return istF(v) ? v : -v; }
      case 'proz': { const v = zahl(W(k.x)); return istF(v) ? v : v / 100; }
      case 'op': {
        const a = W(k.l), b = W(k.r); if (istF(a)) return a; if (istF(b)) return b;
        if (k.o === '&') return text(a) + text(b);
        if (['=', '<>', '<', '>', '<=', '>='].includes(k.o)){
          const lz = v => v == null, na = lz(a) ? (typeof b === 'string' ? '' : 0) : a, nb = lz(b) ? (typeof a === 'string' ? '' : 0) : b, rg = v => typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2;
          let c = rg(na) !== rg(nb) ? rg(na) - rg(nb) : typeof na === 'string' ? na.localeCompare(nb, 'de', { sensitivity:'accent' }) : XF.rund(na) - XF.rund(nb); c = Math.sign(c);
          return { '=':c === 0, '<>':c !== 0, '<':c < 0, '>':c > 0, '<=':c <= 0, '>=':c >= 0 }[k.o];
        }
        const x = zahl(a), y = zahl(b); if (istF(x)) return x; if (istF(y)) return y;
        if (k.o === '+') return XF.rund(x + y); if (k.o === '-') return XF.rund(x - y); if (k.o === '*') return XF.rund(x * y);
        if (k.o === '/') return y === 0 ? F('#DIV/0!') : XF.rund(x / y);
        const h = Math.pow(x, y); return isFinite(h) ? XF.rund(h) : F('#ZAHL!');
      }
      case 'fn': {
        const A = k.A, n = k.n;
        if (!XF.FUNKTIONEN[n]) return F('#NAME?');
        const z1 = i => A[i] && A[i].a !== 'leer' ? zahl(W(A[i])) : 0;
        switch (n){
          case 'SUMME': { const L = zahlen(A); return istF(L) ? L : XF.rund(L.reduce((a, b) => a + b, 0)); }
          case 'PRODUKT': { const L = zahlen(A); return istF(L) ? L : L.length ? XF.rund(L.reduce((a, b) => a * b, 1)) : 0; }
          case 'MITTELWERT': { const L = zahlen(A); return istF(L) ? L : L.length ? XF.rund(L.reduce((a, b) => a + b, 0) / L.length) : F('#DIV/0!'); }
          case 'MAX': { const L = zahlen(A); return istF(L) ? L : L.length ? Math.max(...L) : 0; }
          case 'MIN': { const L = zahlen(A); return istF(L) ? L : L.length ? Math.min(...L) : 0; }
          case 'MEDIAN': { const L = zahlen(A); if (istF(L)) return L; if (!L.length) return F('#ZAHL!'); L.sort((a, b) => a - b); const m = L.length >> 1; return L.length % 2 ? L[m] : XF.rund((L[m - 1] + L[m]) / 2); }
          case 'ANZAHL': return A.reduce((s, x) => { const f = felder(x); return s + (f ? f.filter(v => typeof v === 'number').length : typeof W(x) === 'number' ? 1 : 0); }, 0);
          case 'ANZAHL2': return A.reduce((s, x) => { const f = felder(x); return s + (f ? f.filter(v => v != null && v !== '').length : 1); }, 0);
          case 'KGRÖSSTE': case 'KKLEINSTE': { const L = zahlen(A.slice(0, 1)), i = z1(1); if (istF(L)) return L; if (istF(i)) return i; L.sort((a, b) => n === 'KGRÖSSTE' ? b - a : a - b); return i >= 1 && i <= L.length ? L[i - 1] : F('#ZAHL!'); }
          case 'RANG': { if (!A[1]) return F('#WERT!'); const v = z1(0), L = zahlen([A[1]]), auf = z1(2); if (istF(v)) return v; if (istF(L)) return L; if (!L.includes(v)) return F('#NV'); return 1 + L.filter(x => auf ? x < v : x > v).length; }
          case 'WENN': { if (A.length < 2) return F('#WERT!'); const p = W(A[0]); if (istF(p)) return p; const j = typeof p === 'string' ? F('#WERT!') : !!p; if (istF(j)) return j; const e = j ? A[1] : A[2]; if (!e) return false; const v = W(e); return v == null ? 0 : v; }
          case 'WENNFEHLER': { const v = W(A[0]); return istF(v) ? (A[1] ? W(A[1]) : 0) : v; }
          case 'UND': case 'ODER': { const L = []; for (const x of A){ const f = felder(x) || [W(x)]; for (const v of f){ if (istF(v)) return v; if (v != null && typeof v !== 'string') L.push(!!v); } } return n === 'UND' ? L.every(Boolean) : L.some(Boolean); }
          case 'NICHT': { const v = W(A[0]); return istF(v) ? v : !v; }
          case 'ZÄHLENWENN': { const f = A[0] && felder(A[0]); if (!f || !A[1]) return F('#WERT!'); const c = W(A[1]); return istF(c) ? c : f.filter(v => (v != null && v !== '' || c === '') && passt(v, c)).length; }
          case 'SUMMEWENN': case 'MITTELWERTWENN': { const f = A[0] && felder(A[0]), g = A[2] ? felder(A[2]) : f; if (!f || !g || !A[1]) return F('#WERT!'); const c = W(A[1]); if (istF(c)) return c; const L = f.map((v, i) => v != null && passt(v, c) ? g[i] : null).filter(v => typeof v === 'number'), s = L.reduce((a, b) => a + b, 0); return n === 'SUMMEWENN' ? XF.rund(s) : L.length ? XF.rund(s / L.length) : F('#DIV/0!'); }
          case 'RUNDEN': case 'AUFRUNDEN': case 'ABRUNDEN': { const v = z1(0), s = z1(1); return istF(v) ? v : istF(s) ? s : RUND(v, s, { AUFRUNDEN:'auf', ABRUNDEN:'ab' }[n]); }
          case 'GANZZAHL': { const v = z1(0); return istF(v) ? v : Math.floor(v); }
          case 'ABS': { const v = z1(0); return istF(v) ? v : Math.abs(v); }
          case 'WURZEL': { const v = z1(0); return istF(v) ? v : v < 0 ? F('#ZAHL!') : XF.rund(Math.sqrt(v)); }
          case 'POTENZ': { const v = z1(0), h = z1(1); return istF(v) ? v : istF(h) ? h : XF.rund(Math.pow(v, h)); }
          case 'REST': { const v = z1(0), t = z1(1); return istF(v) ? v : istF(t) ? t : t === 0 ? F('#DIV/0!') : XF.rund(v - t * Math.floor(v / t)); }
          case 'ZUFALLSBEREICH': { const a = z1(0), b = z1(1); return istF(a) ? a : istF(b) ? b : Math.floor(Math.random() * (Math.floor(b) - Math.ceil(a) + 1)) + Math.ceil(a); }
          case 'HEUTE': { const d = new Date(); return XF.datumZahl(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
          case 'TAG': case 'MONAT': case 'JAHR': { const v = z1(0); if (istF(v)) return v; const d = XF.zahlDatum(v); return n === 'TAG' ? d.getUTCDate() : n === 'MONAT' ? d.getUTCMonth() + 1 : d.getUTCFullYear(); }
          case 'LÄNGE': { const v = W(A[0]); return istF(v) ? v : text(v).length; }
          case 'GROSS': { const v = W(A[0]); return istF(v) ? v : text(v).toUpperCase(); }
          case 'KLEIN': { const v = W(A[0]); return istF(v) ? v : text(v).toLowerCase(); }
          case 'VERKETTEN': { let s = ''; for (const x of A){ const v = W(x); if (istF(v)) return v; s += text(v); } return s; }
        }
        return F('#NAME?');
      }
    }
    return F('#WERT!');
  }
  XF.rechne = rechne;

  /* ---------- Bezüge anpassen ---------- */
  const ORT = /"(?:[^"]|"")*"|(\$?)([A-Za-z]{1,2})(\$?)(\d{1,3})(?![\wÄÖÜäöü(])/g;
  const ersetze = (t, fn) => t.replace(/^=/, '').replace(ORT, function(m, d1, s, d2, z, pos, ganz){ if (!s) return m; const v = ganz[pos - 1]; if (v && /[\wÄÖÜäöü.$]/.test(v)) return m; const r = fn(XF.nummer(s), +z - 1, !!d1, !!d2); return r === null ? '#BEZUG!' : d1 + XF.spalte(r[0]) + d2 + (r[1] + 1); });
  /* Beim Kopieren und Ausfüllen wandern Bezüge ohne $ mit */
  XF.schiebe = (t, dz, ds) => '=' + ersetze(t, (s, z, fs, fz) => { const a = fs ? s : s + ds, b = fz ? z : z + dz; return a < 0 || b < 0 || a >= XF.SPALTEN || b >= XF.ZEILEN ? null : [a, b]; });
  /* Zeilen (art 'z') oder Spalten ('s') ab «ab»: n > 0 eingefügt, n < 0 gelöscht */
  XF.verschoben = (t, art, ab, n) => {
    /* Bereiche als Ganzes: B4:B7 wird kleiner, wenn darin eine Zeile gelöscht wird */
    const neu = v => v < ab ? v : n > 0 ? v + n : v >= ab - n ? v + n : null;
    const B = /"(?:[^"]|"")*"|(\$?[A-Za-z]{1,2}\$?\d{1,3}):(\$?[A-Za-z]{1,2}\$?\d{1,3})/g, sp = [];
    let r = t.replace(/^=/, '').replace(B, (m, a, b) => {
      if (!a) return m; const p = XF.ort(a), q = XF.ort(b); let v0 = p[art], v1 = q[art]; if (v0 > v1) [v0, v1] = [v1, v0];
      let n0 = neu(v0), n1 = neu(v1); if (n0 === null && n1 === null) return '#BEZUG!'; if (n0 === null) n0 = ab; if (n1 === null) n1 = ab - 1; if (n1 < n0) return '#BEZUG!';
      const f = (o, v, w) => { const d = /^(\$?)[A-Za-z]+(\$?)/.exec(w); return d[1] + XF.spalte(art === 's' ? v : o.s) + d[2] + ((art === 'z' ? v : o.z) + 1); };
      sp.push(f(p, n0, a) + ':' + f(q, n1, b)); return '\u0001' + (sp.length - 1) + '\u0001';
    });
    r = ersetze(r, (s, z) => { const v = neu(art === 'z' ? z : s); return v === null ? null : art === 'z' ? [s, v] : [v, z]; });
    return '=' + r.replace(/\u0001(\d+)\u0001/g, (m, i) => sp[+i]);
  };
  XF.englisch = t => stuecke(t.replace(/^=/, '')).map(s => s.a === 'name' ? (XF.FUNKTIONEN[s.t.toUpperCase()] || [s.t.toUpperCase() === 'WAHR' ? 'TRUE' : s.t.toUpperCase() === 'FALSCH' ? 'FALSE' : s.t])[0] : s.a === ';' ? ',' : s.t).join('');
})();
