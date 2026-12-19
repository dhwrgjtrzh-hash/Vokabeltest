/* =====================================================================
   Lernportal 6b – Bausteine für die Mathe-Trainer zu den Rechenoperationen (seit 30.11.2026)
   Mathepläne 12–15: «Addieren und Subtrahieren», «Multiplizieren und Dividieren»,
   «Überschlagen», «Flexibel rechnen» – gemeinsame Lernzielkontrolle LZK 6.5.

   Wird nach mathe-trainer.js geladen. Enthält:
   - Rechnen ohne Rundungsfehler (höchstens 3 Stellen nach dem Punkt) und Zufallszahlen
   - Darstellung: Rechnung, schriftlich untereinander, kurze Division, Überschlag
   - SPERRE: Aufgaben aus der LZK 6.5, den Beweisen und den Kompetenznachweisen der vier
     Mathepläne kommen in keinem der vier Trainer vor – auch nicht vertauscht (3 + 5 = 5 + 3).
     Jede Aufgabe trägt in k den Schlüssel ihrer Rechnung (kanon), der hier geprüft wird.
   ===================================================================== */

/* ---------- Zahlen ---------- */
const OPS = {"+":"+", "-":"−", "*":"·", ":":":"};
const hat3 = x => Math.abs(x*1000 - Math.round(x*1000)) < 1e-6;      // höchstens 3 Stellen nach dem Punkt
const exakt = x => rund(x, 6);
/* Zahl ohne Tausender-Zeichen: 1250.5 */
function roh(x){ return rund(x,3).toFixed(3).replace(/\.?0+$/,"") || "0"; }
const stellen = x => (roh(x).split(".")[1] || "").length;
/* Zufällige Dezimalzahl: ganzer Teil von a bis b, genau d Stellen nach dem Punkt (letzte Stelle nicht 0) */
function dz(a, b, d){
  const g = rnd(a, b); if(!d) return g;
  let f = rnd(0, 10**d - 1); if(f % 10 === 0) f += rnd(1, 9);
  return rund(g + f/10**d, 3);
}
const plus = (...z) => exakt(z.reduce((a,b)=>a+b, 0));
const malE = (a, b) => exakt(a*b);
const durchE = (a, b) => exakt(a/b);

/* ---------- Rechnung als Text ---------- */
/* zahlen [7.3, 3.5], ops ["+"] → «7.3 + 3.5» (mit Tausender-Zeichen wie überall im Lernportal) */
const rz = (zahlen, ops) => zahlen.map((z,i)=> (i ? " "+OPS[ops[i-1]]+" " : "") + zahl(z)).join("");
/* Schlüssel einer Rechnung für die Sperrliste: nur + oder nur · → Reihenfolge egal */
function schluessel(zahlen, ops){
  const z = zahlen.map(roh);
  if(ops.length && (ops.every(o=>o==="+") || ops.every(o=>o==="*"))) return z.slice().sort().join(ops[0]);
  return z.map((x,i)=> i ? ops[i-1]+x : x).join("");
}
/* Schlüssel aus einem Text wie «7.3 + 3.5», «(60 · 7.1) + (22 · 7.1)», «38 · 32 : 60» */
function kanon(s){
  s = String(s).replace(/[\s’']/g,"").replace(/[−–]/g,"-").replace(/[·×•x]/g,"*");
  if(/[()]/.test(s)) return s.replace(/\d+(\.\d+)?/g, n=>roh(+n));
  const zahlen = s.split(/[+\-*:]/).map(Number), ops = s.match(/[+\-*:]/g) || [];
  return schluessel(zahlen, ops);
}
const kk = (zahlen, ops) => schluessel(zahlen, ops);

/* ---------- Sperrliste LZK 6.5 ---------- */
const LZK65_LISTE = [
  /* LZK 6.5, Grundanforderungen */
  "7.3+3.5","0.44+0.38","11-5.8","0.106-0.025","3*0.8","6*0.025","56:20","0.036:6",                         // 1
  "14.365+53.57","55*0.76","125.47-33.32","12.267:9",                                                         // 2
  "6.51+7.3+7.08","646.3-1.75",                                                                                // 3
  "3*2.2","30*0.22","60*0.012","600*1.2","5.6:8","5.6:80","240:300","2.4:300",                                // 4
  "50*6.04","200*0.036","24.9:30","20.8:400",                                                                  // 5
  "500*0.187","999*2.15",                                                                                      // 6
  "6.616+2.661","32815+8995+22906","82612-8503","103.85-47.976","7*921","40*7.82","34815:5","2.22:3",          // 7
  "2.15+1.95+1.95+2+4.05+1.95","4.25+4.25+4.25+4.25","4*4.25",                                                // 8
  /* LZK 6.5, erweiterte Anforderungen */
  "88.304-7.02-25.4-38.682-14",                                                                               // 9
  "16.18-7.955+42.07-31.851","38*32:60",                                                                      // 10
  "(60*7.1)+(22*7.1)-(68*7.1)","(56*0.44)-(120*0.22)+(96*0.11)",                                              // 11
  /* Beweise */
  "147+82","1.47+8.2","553-48","0.553-0.048","602.9+56.3","602.95+56.36","33.022-0.99","33.022-0.96","3.407+4.793","8.92+7.053+0.107",
  "4*45","4*0.45","50*66","500*6.6","360:90","36:90","720:80","72:800","7*48.03","43*28.71","238.32:6","109650:6000",
  "29204-8975","8.693+1.542+14.819","4776:8","53*281.3","9905+8517","188.43-49.07","38*421","38.448:48",
  "450+452+454+456+458+460","19.6+21.6+24.6+18.6+22.6+16.6","800*2.1*0.5","990*1.58",
  /* Kompetenznachweise */
  "456+97","4.56+0.97","4.56+9.7","782-49","0.782-0.049","0.782-0.49","45.81+5.47","0.756+0.45+0.714","761.57+23.29",
  "64.4+23.65","9.64+7.476+0.098","72.6-31.75","307.6-73.9",
  "5*47","5*0.47","70*36","70*3.6","630:70","63:70","810:90","81:90","5*14.025","30*9.47","31.23:9","357.6:40"
];
const LZK65 = new Set(LZK65_LISTE.map(kanon));
/* gesperrt, wenn eine der Rechnungen der Aufgabe (k) in der Lernzielkontrolle, einem Beweis oder Kompetenznachweis vorkommt */
function SPERRE(t){ return (t.k||[]).some(k=>LZK65.has(k)); }

/* ---------- Darstellung ---------- */
/* Rechnung gross, mit Eingabefeld dahinter (Feld kommt vom Trainer) */
const rechnung = text => text + " =";
/* ---------- Schriftlich wie im Lehrmittel (Mathematik 6, Themenbuch S. 48–55, Handbuch S. 129–139) ----------
   Kariert wie im Heft: jede Ziffer in ein Häuschen, der Punkt zwischen den Häuschen.
   Addieren: kein Pluszeichen, Überträge klein in der letzten Zeile, Resultat doppelt unterstrichen.
   Subtrahieren: Minus links, fehlende Stellen oben mit (roten) Nullen ergänzen, Überträge klein unter der unteren Zahl.
   Multiplizieren: einstellige Zahl · Dezimalzahl in einer Zeile, Überträge klein darunter, Punkt unter Punkt.
   Dividieren: «29.16 : 4 = 7.29», darunter −28, 11, −8 …; Nullen werden heruntergeholt, nicht oben angehängt.
   Gleiche Darstellung wie in den Erklär-Fenstern des Portals (mathe-erklaerungen.js); CSS .kar in mathe-trainer.css. */
function kar(zeilen){
  const breite = Math.max(...zeilen.map(r => r.z.length));
  const zelle = (c, i, r) => {
    const cls = [];
    if((r.u || []).includes(i)) cls.push("u");
    if((r.uu || []).includes(i)) cls.push("uu");
    let t = c || "";
    if(t.endsWith("*")){ t = t.slice(0, -1); cls.push("null"); }
    const pkt = t.length > 1 && t.endsWith(".");
    if(pkt) t = t.slice(0, -1);
    const ue = (r.ue || {})[i];
    return `<td${cls.length ? ` class="${cls.join(" ")}"` : ""}>${t}${pkt ? '<span class="pkt">.</span>' : ""}${ue ? `<span class="ue">${ue}</span>` : ""}</td>`;
  };
  return '<div class="tabwrap"><table class="kar">' + zeilen.map(r => {
    const z = r.z.concat(Array(breite - r.z.length).fill(""));
    return `<tr${r.ue ? ' class="mit-ue"' : ""}>` + z.map((c, i) => zelle(c, i, r)).join("") + "</tr>";
  }).join("") + "</table></div>";
}
const karBis = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
/* Zahl in Häuschen: G Stellen vor dem Punkt (rechtsbündig), F nach dem Punkt; f = so viele Stellen nach dem Punkt zeigen, nullen = fehlende mit «0*» ergänzen */
function karZahl(x, G, F, nullen=false, f=null){
  let [g, n=""] = roh(x).split(".");
  if(f !== null) n = n.padEnd(f, "0");
  const zellen = Array(G - g.length).fill("").concat(g.split(""));
  if(n.length || (nullen && F)) zellen[zellen.length-1] += ".";
  for(let i=0; i<F; i++) zellen.push(i < n.length ? n[i] : nullen ? "0*" : "");
  return zellen;
}
/* Schriftlich addieren (zahlen) oder subtrahieren (a − b) wie im Buch.
   zeilen: [{z, op}] wie früher (op "+" oder "-", bei der ersten Zahl leer), erg = Resultat.
   Gemischte Rechnungen (+ und −) oder mehrere Minus werden nicht untereinander gezeigt (das Buch zeigt das nicht). */
function untereinander(zeilen, erg){
  const ops = zeilen.slice(1).map(r => r.op);
  const minus = ops.length === 1 && ops[0] === "-";
  if(!minus && ops.some(o => o !== "+")) return "";
  const zahlen = zeilen.map(r => r.z);
  const T = zahlen.concat([erg]).map(x => { const [g, f=""] = roh(x).split("."); return {g, f}; });
  const G = Math.max(...T.map(t => t.g.length)), F = Math.max(...T.map(t => t.f.length));
  const ziffer = (x, j) => {   // Ziffer an Stelle j (0 = ganz links in G+F)
    const [g, f=""] = roh(x).split("."), s = g.padStart(G, "0") + f.padEnd(F, "0");
    return +s[j];
  };
  const N = G + F, ue = {};
  let rest = 0;
  if(!minus){
    for(let j=N-1; j>=0; j--){
      const summe = zahlen.reduce((a, x) => a + ziffer(x, j), 0) + rest;
      rest = Math.floor(summe / 10);
      if(rest && j > 0) ue[j-1] = String(rest);
    }
    const reihen = zahlen.map(x => ({z: karZahl(x, G, F)}));
    if(Object.keys(ue).length) reihen[reihen.length-1].ue = ue;
    reihen[reihen.length-1].u = karBis(0, N-1);
    reihen.push({z: karZahl(erg, G, F, false, F), uu: karBis(0, N-1)});
    return kar(reihen);
  }
  const [a, b] = zahlen;
  for(let j=N-1; j>=0; j--){                    // ergänzen: Übertrag 1 klein unter die untere Zahl, eine Stelle weiter links
    const oben = ziffer(a, j), unten = ziffer(b, j) + rest;
    rest = oben < unten ? 1 : 0;
    if(rest && j > 0) ue[j] = "1";              // Spalte j-1 der Zahl = Häuschen j (Häuschen 0 ist das Minus)
  }
  const ueM = Object.keys(ue).length ? ue : undefined;
  return kar([
    {z: [""].concat(karZahl(a, G, F, true))},
    {z: ["−"].concat(karZahl(b, G, F)), ue: ueM, u: karBis(0, N)},
    {z: [""].concat(karZahl(erg, G, F, false, F)), uu: karBis(1, N)}]);
}
/* Schriftlich multiplizieren wie im Buch: d (eine Ziffer) · x */
function karMal(d, x){
  const [g, f=""] = roh(x).split("."), ziff = (g + f).split("").map(Number), s = f.length;
  const ue = {}; let rest = 0; const erg = [];
  for(let i=ziff.length-1; i>=0; i--){
    const p = d * ziff[i] + rest;
    erg.unshift(p % 10); rest = Math.floor(p / 10);
    if(rest && i > 0) ue[2 + i - 1] = String(rest);
  }
  if(rest) String(rest).split("").reverse().forEach(c => erg.unshift(+c));
  /* Resultat: führende Nullen weg (aber «0.» bleibt), Punkt wie oben */
  while(erg.length > s + 1 && erg[0] === 0) erg.shift();
  const zellenX = g.split("").concat(f.split(""));
  if(s) zellenX[g.length-1] += ".";
  const zellenE = erg.map(String);
  if(s) zellenE[zellenE.length - s - 1] += ".";
  const N = 2 + zellenX.length;                 // Spalten: d, ·, Ziffern von x
  const start = N - zellenE.length;
  return kar([
    {z: [String(d), "·"].concat(zellenX), ue: Object.keys(ue).length ? ue : undefined, u: karBis(0, N-1)},
    {z: Array(start).fill("").concat(zellenE), uu: karBis(start, N-1)}]);
}
/* Schriftlich dividieren wie im Buch: D : d (d eine Ziffer). Nullen werden heruntergeholt, nicht oben angehängt. */
function karDurch(D, d){
  const q = durchE(D, d), qs = stellen(q);
  const [g, f=""] = roh(D).split(".");
  const ziff = (g + f).split("").map(Number), nG = g.length;
  const N = nG + Math.max(f.length, qs);       // so viele Ziffern werden verarbeitet (mit heruntergeholten Nullen)
  const reihen = [];                            // Arbeitszeilen: {spalten: {col: text}, u: []}
  const qz = [];                                // Ziffern des Resultats
  let r = 0, begonnen = false, offen = null;    // offen: Zeile mit dem aktuellen Rest, an die heruntergeholt wird
  for(let i=0; i<N; i++){
    const z = i < ziff.length ? ziff[i] : 0, col = 1 + i;
    const cur = r * 10 + z;
    if(!begonnen && cur < d && i < nG - 1){ r = cur; qz.push(null); continue; }
    const qd = Math.floor(cur / d);
    qz.push(qd);
    if(offen) offen.spalten[col] = String(z);         // Ziffer herunterholen
    begonnen = true;
    if(qd === 0 && i < N - 1){ r = cur; continue; }   // geht nicht: nächste Ziffer dazu
    const prod = String(qd * d);
    const breite = Math.max(prod.length, offen ? col - offen.start + 1 : String(cur).length);
    const sub = {spalten: {}, u: karBis(col - breite + 1, col)};
    prod.split("").forEach((c, k) => { sub.spalten[col - prod.length + 1 + k] = c; });
    sub.spalten[col - breite] = "−";
    reihen.push(sub);
    r = cur - qd * d;
    offen = {spalten: {[col]: String(r)}, start: col};
    reihen.push(offen);
  }
  /* Resultat als Text mit Punkt: führende Nullen im ganzen Teil weg, ausser der letzten */
  const ganzT = qz.slice(0, nG).map(x => x === null ? 0 : x).join("").replace(/^0+(?=\d)/, "");
  const restT = qz.slice(nG).join("");
  const ergZellen = ganzT.split("").concat(restT.split(""));
  if(restT.length) ergZellen[ganzT.length - 1] += ".";
  /* erste Zeile: Dividend : d = Resultat */
  const dividend = g.split("").concat(f.split(""));
  if(f.length) dividend[nG - 1] += ".";
  const kopf = [""].concat(dividend, [":"], String(d).split(""), ["="]);
  const ergStart = kopf.length;
  const erste = {z: kopf.concat(ergZellen), uu: karBis(ergStart, ergStart + ergZellen.length - 1)};
  const breite = Math.max(erste.z.length, ...reihen.map(rw => Math.max(...Object.keys(rw.spalten).map(Number)) + 1));
  const zeilen = [erste].concat(reihen.map(rw => {
    const z = Array(breite).fill("");
    Object.entries(rw.spalten).forEach(([c, t]) => { z[+c] = t; });
    return {z, u: rw.u};
  }));
  return kar(zeilen);
}
/* Kurze (schriftliche) Division mit einstelligem oder zweistelligem Teiler: Schritte als Liste */
function kurzeDivision(D, d){
  const q = durchE(D, d);
  let [g, f=""] = roh(D).split(".");
  while(f.length < stellen(q)) f += "0";
  const schritte = []; let r = 0, angefangen = false;
  const ziffern = (g + f).split("").map(Number), nG = g.length;
  ziffern.forEach((z, i)=>{
    const cur = r*10 + z, qd = Math.floor(cur/d); r = cur % d;
    const letzteGanze = i === nG-1;
    if(!angefangen && qd === 0 && !letzteGanze && i < nG){ r = cur; return; }   // noch zu klein: nächste Ziffer dazunehmen
    angefangen = true;
    schritte.push(`${cur} : ${d} = ${qd}${r ? `, Rest ${r}` : ""}${letzteGanze && f.length ? " → jetzt kommt der Punkt" : ""}`);
  });
  return schritte;
}
/* Ganze Zahlen mal rechnen, mit Teilprodukten: 55 · 76 = 55 · 70 + 55 · 6 */
function teilprodukte(a, b){
  if(b < 10 || a < 10) return `${zahl(a)} · ${zahl(b)} = <b>${zahl(a*b)}</b>`;
  const [gross, klein] = a >= b ? [a, b] : [b, a];
  const teile = String(klein).split("").map((c,i,arr)=>+c * 10**(arr.length-1-i)).filter(Boolean);
  if(teile.length === 1) return `${zahl(gross)} · ${zahl(klein)} = <b>${zahl(gross*klein)}</b>`;
  return teile.map(t=>`${zahl(gross)} · ${zahl(t)} = ${zahl(gross*t)}`).join("<br>") + `<br>zusammen: ${teile.map(t=>zahl(gross*t)).join(" + ")} = <b>${zahl(gross*klein)}</b>`;
}
/* Zahl ohne Punkt als ganze Zahl: 0.76 → 76, 14.025 → 14025 */
const ohnePunkt = x => +roh(x).replace(".","");

/* ---------- Überschlag ---------- */
/* Runden auf eine Stelle p (z. B. 1000, 10, 0.1) */
const rundAuf = (x, p) => rund(Math.round(rund(x/p, 6))*p, 3);   // rund(…, 6): 0.235 / 0.01 gibt sonst 23.4999… statt 23.5
const stelleName = p => ({100000:"Hunderttausender", 10000:"Zehntausender", 1000:"Tausender", 100:"Hunderter", 10:"Zehner", 1:"Ganze", 0.1:"Zehntel", 0.01:"Hundertstel", 0.001:"Tausendstel"})[p] || zahl(p);
/* grösste «Stelle» (Zehnerpotenz) höchstens x */
const potenz = x => 10**Math.floor(Math.log10(Math.abs(x) + 1e-12));
/* Zahl auf 1 oder 2 wichtige Stellen gerundet (für Überschläge beim Multiplizieren und Dividieren) */
function grob(x, wichtig=1){ const p = potenz(x) / 10**(wichtig-1); return rundAuf(x, p); }

/* Antwortknöpfe mit Zahlen: drei (oder vier) Zahlen im Abstand s, die richtige c */
function zahlKnoepfe(werte, richtig){ return {options: werte.map(w=>({label: zahl(w)})), answer: werte.findIndex(w=>Math.abs(w-richtig) < 1e-9)}; }

/* ---------- Kleine Helfer ---------- */
const satz = (text) => `<p>${text}</p>`;
const fett = x => `<b>${x}</b>`;
const nichtNull = (a, b) => { let x; do { x = rnd(a, b); } while(x % 10 === 0); return x; };
