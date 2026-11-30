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
/* Schriftlich untereinander: Dezimalpunkt unter Dezimalpunkt, leere Stellen grau mit 0 aufgefüllt.
   zeilen: [{z, op}] (op "+" oder "-", bei der ersten Zahl leer), erg = Resultat */
function untereinander(zeilen, erg){
  const alle = zeilen.map(r=>r.z).concat([erg]);
  const T = alle.map(x=>{ const [g, f=""] = roh(x).split("."); return {g, f}; });
  const G = Math.max(...T.map(t=>t.g.length)), F = Math.max(...T.map(t=>t.f.length));
  const reihe = (t, op, cls) => {
    let h = `<td class="op">${op ? OPS[op] : ""}</td>`;
    const g = t.g.padStart(G, " ");
    for(const c of g) h += `<td>${c===" " ? "" : c}</td>`;
    if(F){ h += `<td class="pkt${t.f.length ? "" : " nul"}">.</td>`; for(let i=0;i<F;i++) h += i < t.f.length ? `<td>${t.f[i]}</td>` : `<td class="nul">0</td>`; }
    return `<tr class="${cls||""}">${h}</tr>`;
  };
  return `<div class="tabwrap"><table class="schr">${zeilen.map((r,i)=>reihe(T[i], r.op)).join("")}${reihe(T[T.length-1], "", "summe")}</table></div>`;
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
/* Zahl auf 1 oder 2 wichtige Stellen gerundet (für Überschläge bei mal und durch) */
function grob(x, wichtig=1){ const p = potenz(x) / 10**(wichtig-1); return rundAuf(x, p); }

/* Antwortknöpfe mit Zahlen: drei (oder vier) Zahlen im Abstand s, die richtige c */
function zahlKnoepfe(werte, richtig){ return {options: werte.map(w=>({label: zahl(w)})), answer: werte.findIndex(w=>Math.abs(w-richtig) < 1e-9)}; }

/* ---------- Kleine Helfer ---------- */
const satz = (text) => `<p>${text}</p>`;
const fett = x => `<b>${x}</b>`;
const nichtNull = (a, b) => { let x; do { x = rnd(a, b); } while(x % 10 === 0); return x; };
