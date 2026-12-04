/* =====================================================================
   Lernportal 6b – Kurzantworten prüfen (Lese- und Hörverstehen, Deutsch und Englisch)
   Benutzt von verstehen.js (Englisch Lesen, Englisch Hören, Deutsch Hören) und lesen.html (Deutsch Lesen).
   Tests: node werkzeuge/antwort-test.js

   Grundsatz: Geprüft wird das Verstehen, nicht die Form.
   Richtig ist eine Antwort, wenn eine Lösung darin vorkommt und alles andere nur aus
   Füllwörtern, Wörtern aus der Frage oder anderen richtigen Lösungen besteht.

   Toleriert wird:
   - Gross/klein, Satzzeichen, Akzente und Umlaute (Sofia = Sofía, Zuerich = Zürich)
   - ganze Sätze («He drinks about 4 or 5 glasses.», «Die Weste ist gelb.»)
   - Schätzwörter (about, around, maybe, etwa, ungefähr, circa …)
   - Zahlen als Ziffer oder Wort, auch auf Deutsch bei englischen Fragen (4 = four = vier, 72 = seventy-two)
   - Bereiche (4 or 5 = 4-5 = 4 to 5 = 5 or 4 = 4/5 = between 4 and 5)
   - Uhrzeiten (half past six = 6.30 = 6:30 = six thirty, halb fünf = 4.30 = 16.30, 8 Uhr 15 = 8.15)
   - Einzahl/Mehrzahl und Endungen (glass/glasses, rot/rote/roten)
   - kleine Tippfehler (5–7 Buchstaben: 1 Fehler, ab 8 Buchstaben: 2; Buchstabendreher zählen als 1;
     kürzere Wörter müssen stimmen) – auch bei Zahlwörtern (fife = five, dreisig = dreissig)
     → dann zeigt der Trainer die richtige Schreibweise
   - bei Zahlfragen dürfen weitere Wörter dabei sein («4 or 5 cups of tea»)

   Nicht richtig:
   - Raten mit Aufzählungen («4 or 6», «rot oder blau», «big or small»)
   - Verneinungen («not 4», «nicht in der Küche»)
   - Zahlen müssen genau stimmen (kein Tippfehler-Spielraum bei Ziffern)
   - ein Wort, das so im Text vorkommt oder leicht zu verwechseln ist (Juni/Juli, red/rod),
     gilt nie als Tippfehler eines anderen Worts

   Hörverstehen (Option hoeren:true, seit 04.12.2026): Die Kinder haben das Wort nie geschrieben gesehen.
   Deshalb zählt dort der Klang, nicht die Schreibweise:
   - gleich klingende Schreibweisen sind richtig (see/sea, Roht/Rot, si ju leiter = see you later, gray/grey)
   - auch grössere Schreibfehler, wenn das Wort ähnlich klingt (Fleiks = Flakes, Kakaomasse = cocoa mass,
     Firtel nach acht = Viertel nach acht, haf pass six = half past six, sixti = sixty, thörti = thirty)
   - Schutz: Liegt die Eingabe näher an einem anderen Wort aus dem Hörtext (oder an Juni/Juli, rot/tot …),
     gilt sie nicht als Schreibfehler. Kurze Wörter (bis 4 Laute) müssen genau gleich klingen. Ziffern bleiben exakt.
   - Schweizer «Viertel ab acht» = 8.15 (gilt überall)

   AntwortPruefen.kurz(eingabe, loesungen, frage, {sprache:"de"|"en", text:"…", hoeren:true|false})
     → {ok:true|false, tippfehler:true|false, loesung:"passende Lösung"}
   ===================================================================== */
(function(global){
"use strict";

/* ---------- 1. Zeichen vereinheitlichen ---------- */
const UML = {"ä":"ae", "ö":"oe", "ü":"ue"};
function zeichen(s){
  let x = String(s == null ? "" : s).normalize("NFC").toLowerCase()
    .replace(/ß/g, "ss").replace(/[äöü]/g, c => UML[c])
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC")   // é → e, í → i
    .replace(/[’‘`´ʼ]/g, "'")
    .replace(/[‐‑‒–—―−]/g, "-");
  x = x.replace(/(\d)[.,'’](\d{3})(?!\d)/g, "$1$2")          // 1'000 / 1,000 → 1000
       .replace(/(\d)\s*[.:]\s*(\d\d)(?!\d)/g, "$1:$2")       // 6.30 / 6:30 → 6:30
       .replace(/(\d)h(\d\d)(?!\d)/g, "$1:$2")                // 6h30 → 6:30
       .replace(/(\d)[.,](\d+)/g, "$1,$2")                     // 2.5 → 2,5 (Dezimalzahl bleibt ein Wort)
       .replace(/(\d):00(?!\d)/g, "$1")                        // 2:00 → 2
       .replace(/(\d)([a-z])/g, "$1 $2").replace(/([a-z])(\d)/g, "$1 $2")   // 800ml → 800 ml, 4or5 → 4 or 5
       .replace(/(\d)\s*[-\/]\s*(\d)/g, "$1 ~ $2")             // 4-5 / 4/5 → Bereich
       .replace(/[^a-z0-9'~:,\s]/g, " ")                        // übrige Satzzeichen
       .replace(/([,:])(?!\d)/g, " ").replace(/(^|\D)[,:]/g, "$1 ");   // Komma/Doppelpunkt nur zwischen Ziffern
  return x;
}
const woerterRoh = s => zeichen(s).split(/\s+/).map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean);

/* ---------- 2. Zahlwörter → Ziffern ---------- */
const EN = {
  zero:[0,1], one:[1,1], two:[2,1], three:[3,1], four:[4,1], five:[5,1], six:[6,1], seven:[7,1], eight:[8,1], nine:[9,1], eigth:[8,1], eigt:[8,1],
  ten:[10,10], eleven:[11,10], twelve:[12,10], twelf:[12,10], thirteen:[13,10], fourteen:[14,10], fifteen:[15,10], fiveteen:[15,10], fivteen:[15,10],
  sixteen:[16,10], seventeen:[17,10], eighteen:[18,10], eightteen:[18,10], nineteen:[19,10],
  twenty:[20,20], thirty:[30,20], forty:[40,20], fourty:[40,20], fifty:[50,20], sixty:[60,20], seventy:[70,20], eighty:[80,20], ninety:[90,20], ninty:[90,20]
};
function enWort(w){
  if(w == null) return null;
  if(EN[w]) return {n:EN[w][0], art:EN[w][1]};
  const m = w.match(/^(twenty|thirty|forty|fourty|fifty|sixty|seventy|eighty|ninety|ninty)(one|two|three|four|five|six|seven|eight|nine)$/);
  return m ? {n:EN[m[1]][0] + EN[m[2]][0], art:20} : null;    // seventytwo
}
const DE = {
  null:0, eins:1, zwei:2, zwo:2, drei:3, vier:4, fuenf:5, funf:5, sechs:6, sieben:7, acht:8, neun:9,
  zehn:10, elf:11, zwoelf:12, zwolf:12, dreizehn:13, vierzehn:14, fuenfzehn:15, funfzehn:15, sechzehn:16, sechszehn:16,
  siebzehn:17, siebenzehn:17, achtzehn:18, neunzehn:19,
  zwanzig:20, dreissig:30, dreisig:30, vierzig:40, fuenfzig:50, funfzig:50, sechzig:60, sechszig:60, siebzig:70, siebenzig:70, achtzig:80, neunzig:90
};
const DE_EINER = {ein:1, zwei:2, drei:3, vier:4, fuenf:5, funf:5, sechs:6, sieben:7, acht:8, neun:9};
function deZahl(w){
  if(!w) return null;
  if(DE[w] != null) return DE[w];
  let m = w.match(/^(.*?)tausend(.*)$/);
  if(m){ const a = m[1] ? (m[1] === "ein" ? 1 : deZahl(m[1])) : 1, b = m[2] ? deZahl(m[2].replace(/^und/, "")) : 0; return a != null && b != null ? a*1000 + b : null; }
  m = w.match(/^(.*?)hundert(.*)$/);
  if(m){ const a = m[1] ? (m[1] === "ein" ? 1 : DE_EINER[m[1]]) : 1, b = m[2] ? deZahl(m[2].replace(/^und/, "")) : 0; return a != null && b != null ? a*100 + b : null; }
  m = w.match(/^(ein|zwei|drei|vier|fuenf|funf|sechs|sieben|acht|neun)und(.+)$/);
  if(m && DE[m[2]] >= 20 && DE[m[2]] % 10 === 0) return DE_EINER[m[1]] + DE[m[2]];
  return null;
}
const DE_TEIL = /^(ein|eins|zwei|drei|vier|fuenf|funf|sechs|sieben|acht|neun|und|hundert|tausend|einhundert|.+zig|dreissig|.+zehn)$/;

function enLauf(t, i, zeit){
  let cur = 0, j = i, da = false, jahr = false;
  while(j < t.length){
    const w = t[j];
    if(w === "a" && !da && (t[j+1] === "hundred" || t[j+1] === "thousand")){ j++; continue; }
    if(w === "hundred"){ if(cur >= 100) break; cur = (da ? cur : 1) * 100; da = true; j++; continue; }
    if(w === "thousand"){ if(cur >= 1000) break; cur = (da ? cur : 1) * 1000; da = true; j++; continue; }
    if(w === "and" && da && cur >= 100 && cur % 100 === 0 && enWort(t[j+1])){ j++; continue; }
    const e = enWort(w); if(!e) break;
    const rest = cur % 100;
    if(!da){ cur = e.n; da = true; j++; continue; }
    if(e.art === 1 && rest >= 20 && rest % 10 === 0){ cur += e.n; j++; continue; }           // seventy two
    if(rest === 0 && cur >= 100){ cur += e.n; j++; continue; }                               // hundred (and) forty
    if(!zeit && !jahr && e.art >= 10 && cur >= 11 && cur <= 99){ cur = cur*100 + e.n; jahr = true; j++; continue; }   // eighteen forty-seven
    break;
  }
  return da ? {n:cur, j} : null;
}
/* Vertippte Zahlwörter erkennen (fife → five, sibzig → siebzig), aber nie Füllwörter wie «there» oder «then» */
const ZAHLWORT = [...Object.keys(EN), ...Object.keys(DE)];
const zahlWertVon = c => EN[c] ? EN[c][0] : DE[c];
function zahlKorrektur(w, schutz, hoeren, sprache){
  if(w.length < 3 || EN[w] || DE[w] != null || /\d/.test(w) || schutz(w)) return w;
  if(hoeren){ const k = zahlNachKlang(w, sprache); if(k) return k; }
  if(w.length >= 4){
    const kand = ZAHLWORT.filter(c => (w.length === 4 ? c.length === 4 && EN[c] && c[0] === w[0] : c.length >= 5) && osa(w, c) <= 1);
    const werte = new Set(kand.map(zahlWertVon));
    if(werte.size === 1) return kand[0];
  }
  return w;
}
/* Hören: Zahlwort nach Klang (sixti, twenti, fiftin, thörti, zwanzich, fümf)
   – nur wenn genau eine Zahl am nächsten liegt und kein Uhrzeit-Wort näher klingt (Firtel = Viertel, nicht vierzehn) */
const ORDINAL = /^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|\w+teenth|\w+tieth)$|^(erst|zweit|dritt|viert|fuenft|funft|sechst|siebt|siebent|acht|neunt|zehnt|elft|zwoelft|zwolft|\w+zehnt|\w+zigst|\w+ssigst)e[nrsm]?$/;
function zahlNachKlang(w, sprache){
  if(ORDINAL.test(w)) return null;                     // third ≠ thirty, zwölfte ≠ zwölf
  let best = Infinity, kand = [];
  for(const c of ZAHLWORT){
    const sp = EN[c] ? "en" : "de", d = klangAbstand(w, c, sp);
    if(d == null) continue;
    if(d < best){ best = d; kand = [c]; } else if(d === best) kand.push(c);
  }
  if(new Set(kand.map(zahlWertVon)).size > 1) kand = kand.filter(c => (EN[c] ? "en" : "de") === sprache);   // gleich nah: Sprache der Frage
  if(!kand.length || new Set(kand.map(zahlWertVon)).size !== 1) return null;
  if(ZEITWORT.some(([z, sp]) => lautAbstand(laut(w, sp), laut(z, sp)) < best)) return null;
  return kand[0];
}
function zahlen(t, zeit, schutz, hoeren, sprache){
  const o = [];
  t = t.map(w => zahlKorrektur(w, schutz || (() => false), hoeren, sprache));
  for(let i = 0; i < t.length; ){
    let fertig = false;
    for(let j = Math.min(t.length, i + 4); j > i; j--){                 // deutsch, auch «zwei und siebzig»
      const teil = t.slice(i, j);
      if(teil[0] === "und" || teil[teil.length-1] === "und") continue;
      if(teil.length > 1 && !teil.every(x => DE_TEIL.test(x))) continue;
      const n = deZahl(teil.join(""));
      if(n != null){ o.push(String(n)); i = j; fertig = true; break; }
    }
    if(fertig) continue;
    const r = enLauf(t, i, zeit);
    if(r && r.j > i){ o.push(String(r.n)); i = r.j; continue; }
    o.push(t[i]); i++;
  }
  return o;
}

/* ---------- 3. Uhrzeiten ---------- */
const ganz = x => /^\d+$/.test(x || "") ? +x : null;
const vorher = h => h <= 1 ? 12 : h === 13 ? 12 : h - 1;
function zeiten(t){
  const o = [];
  for(let i = 0; i < t.length; i++){
    const a = t[i], b = t[i+1], c = t[i+2];
    if(a === "half" && b === "past" && ganz(c) != null){ o.push(c + ":30"); i += 2; continue; }
    if(a === "quarter" && (b === "past" || b === "to") && ganz(c) != null){ o.push(b === "past" ? c + ":15" : vorher(+c) + ":45"); i += 2; continue; }
    if(a === "half" && ganz(b) != null){ o.push(b + ":30"); i++; continue; }                       // half six (britisch)
    if(a === "halb" && ganz(b) != null){ o.push(vorher(+b) + ":30"); i++; continue; }              // halb fünf = 4:30
    if(a === "viertel" && (b === "nach" || b === "ab" || b === "vor") && ganz(c) != null){ o.push(b === "vor" ? vorher(+c) + ":45" : c + ":15"); i += 2; continue; }   // «Viertel ab acht» (Schweiz) = 8.15
    if(a === "dreiviertel" && ganz(b) != null){ o.push(vorher(+b) + ":45"); i++; continue; }
    const h = ganz(a);
    if(h != null && h <= 24){
      if(b === "uhr" && /^\d\d?$/.test(c || "") && +c < 60){ o.push(a + ":" + c.padStart(2, "0")); i += 2; continue; }   // 8 Uhr 15
      if(b === "o'clock" || b === "oclock" || b === "uhr"){ o.push(a); i++; continue; }
      if(b === "o" && c === "clock"){ o.push(a); i += 2; continue; }
      if(b === "00"){ o.push(a); i++; continue; }                                                // 14 00
      if(/^\d\d$/.test(b || "") && +b >= 10 && +b < 60){ o.push(a + ":" + b); i++; continue; }  // six thirty
    }
    o.push(a);
  }
  return o.filter(x => x !== "uhr" && x !== "o'clock" && x !== "oclock");
}
/* Hören: vertippte Uhrzeit-Wörter nach Klang zurechtrücken (haf pass six, kwoter, Firtel nach acht) */
const ZEITWORT = [["half","en"], ["past","en"], ["quarter","en"], ["o'clock","en"],
  ["halb","de"], ["viertel","de"], ["nach","de"], ["vor","de"], ["dreiviertel","de"], ["uhr","de"]];
const UHR_HOMOPHON = {to:"2", too:"2", tu:"2", tow:"2", for:"4", fore:"4", won:"1", ate:"8"};   // «to o'clock» = 2 o'clock
function zeitKorrektur(t, schutz, sprache){
  const istUhr = (a, b) => a === "uhr" || laut(a || "", "en") === laut("o'clock", "en") || (a === "o" && laut(b || "", "en") === laut("clock", "en"));
  return t.map((w, i) => {
    if(UHR_HOMOPHON[w] && istUhr(t[i+1], t[i+2])) return UHR_HOMOPHON[w];
    if(w.length < 3 || /\d/.test(w) || schutz(w) || w === "oclock" || ZEITWORT.some(([z]) => z === w)) return w;
    let best = Infinity, kand = [];
    for(const [z, sp] of ZEITWORT){
      const lz = laut(z, sp), d = lautAbstand(laut(w, sp), lz);
      if(d > (lz.length >= 6 ? 4 : 2)) continue;
      if(d < best){ best = d; kand = [[z, sp]]; } else if(d === best) kand.push([z, sp]);
    }
    if(kand.length > 1) kand = kand.filter(([, sp]) => sp === sprache);   // halv: half (englische Frage) statt halb
    return kand.length === 1 ? kand[0][0] : w;
  });
}
const zeitWert =x => { const m = /^(\d{1,2})(?::(\d\d))?$/.exec(x); return m && +m[1] <= 24 ? (+m[1] % 12) * 60 + (+(m[2] || 0)) : null; };

/* ---------- 4. Bereiche: 4 or 5 = 4-5 = 4 to 5 = 5 or 4 ---------- */
const istZahl = x => /^\d+(,\d+)?$/.test(x || "");
const zahlWert = x => parseFloat(String(x).replace(",", "."));
function bereiche(t){
  const o = [];
  for(let i = 0; i < t.length; i++){
    const a = t[i], s = t[i+1], b = t[i+2];
    const zw = (o[o.length-1] === "between" || o[o.length-1] === "zwischen") && (s === "and" || s === "und");
    if(istZahl(a) && istZahl(b) && (["~", "or", "to", "oder", "bis"].includes(s) || zw)){
      const [x, y] = [a, b].sort((p, q) => zahlWert(p) - zahlWert(q));
      o.push(x + "~" + y); i += 2; continue;
    }
    o.push(a);
  }
  return o.filter(x => x !== "~");
}

/* ---------- 5. Wortstamm (Einzahl/Mehrzahl, Endungen) ---------- */
function stamm(w, sp){
  if(/\d/.test(w) || w.length < 4) return w;
  if(sp === "en"){
    w = w.replace(/'s$/, "");
    if(w.length < 4) return w;
    if(/ies$/.test(w)) return w.slice(0, -3) + "y";
    if(/(ss|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if(/[^su]s$/.test(w)) return w.slice(0, -1);
    if(/ing$/.test(w) && w.length > 5) return w.slice(0, -3);
    if(/ed$/.test(w) && w.length > 4) return w.slice(0, -2);
    return w;
  }
  if(/ss$/.test(w)) return w;
  const m = w.match(/^(.{3,}?)(en|em|er|es|e|n|s)$/);
  return m ? m[1] : w;
}
/* Ist das eine Wort das andere mit einer Endung? (murmeltier/murmeltiere, glass/glasses, strawberry/strawberries) */
const ENDUNG = {en: ["s", "es", "'s", "d", "ed", "ing"], de: ["e", "en", "n", "er", "es", "s", "em", "ern", "ns"]};
function beugung(a, b, sp){
  const [k, l] = a.length <= b.length ? [a, b] : [b, a];
  if(k.length < 3 || /\d/.test(l)) return false;
  if(l.startsWith(k) && ENDUNG[sp].includes(l.slice(k.length))) return true;
  return sp === "en" && /y$/.test(k) && l === k.slice(0, -1) + "ies";
}

/* ---------- 6. Wortlisten ---------- */
const liste = s => new Set(s.split(/\s+/).filter(Boolean).map(zeichen));
const FUELL = {
  en: liste(`the a an it is are was were be been they he she we i you me him her us them its their his my our your
    in on at to of for by with from and about around there this that these those has have had do does did
    can could will would it's they're he's she's there's i'm that's every each one ones some lot lots very really
    so then just only also too approximately approx roughly nearly almost maybe perhaps probably circa ca like exactly
    think guess am pm usually often always sometimes answer yes`),
  de: liste(`der die das den dem des ein eine einen einem einer es er sie ihn ihm ihr ihre ihren sein seine seinen mein meine meinen meinem dein deine unser unsere man
    ist sind war waren hat haben heisst heissen nennt nennen in im ins auf am an aus bei beim um ab bis zu zum zur mit
    von vom nach etwa ca circa ungefähr rund fast beinahe knapp vielleicht wohl pro nummer nr dann jetzt da dort so
    und auch noch schon immer meistens oft ich glaube denke glaub ja genau antwort uhr pm`)
};
const NEIN = liste(`not no none never nothing nein don't doesn't didn't isn't aren't wasn't weren't can't cannot won't nor
  dont doesnt didnt isnt arent wasnt werent cant wont nicht kein keine keinen keiner keinem keines nie niemals weder`);
const ODER = liste("or oder");
/* Wörter, die nie als Tippfehler eines anderen Worts gelten (zu leicht verwechselbar) */
const VERWECHSEL = liste(`january february march april may june july august september october november december
  januar februar maerz mai juni juli oktober dezember
  monday tuesday wednesday thursday friday saturday sunday montag dienstag mittwoch donnerstag freitag samstag sonntag
  red green blue black white brown grey gray yellow pink orange purple rot gruen blau schwarz weiss braun grau gelb rosa lila
  left right links rechts up down oben unten big small gross klein old new alt neu hot cold heiss kalt`);
const ZEITFRAGE = /\b(time|o'clock|when|uhr|wann|uhrzeit)\b/;

/* ---------- 7. Vergleich ---------- */
function osa(a, b){   // Tippfehler-Abstand, Buchstabendreher zählt als 1
  const m = a.length, n = b.length, d = Array.from({length:m+1}, (_, i) => { const r = new Array(n+1).fill(0); r[0] = i; return r; });
  for(let j = 0; j <= n; j++) d[0][j] = j;
  for(let i = 1; i <= m; i++) for(let j = 1; j <= n; j++){
    const k = a[i-1] === b[j-1] ? 0 : 1;
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + k);
    if(i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  }
  return d[m][n];
}
const grenze = b => b.length < 5 ? 0 : b.length < 8 ? 1 : 2;   // kurze Wörter (gelb/Geld, Juni/Juli) müssen stimmen
/* 0 = gleich · 1 = gleicher Stamm (Mehrzahl, Endung) · 2 = Tippfehler · -1 = passt nicht */
function wortPasst(a, b, K, zusammen){   // zusammen: zusammengesetzte Wörter (sea grass = seagrass) – dort keine Klang-Ähnlichkeit
  if(a === b) return 0;
  if(/\d/.test(a) || /\d/.test(b)){
    if(K.zeit){ const x = zeitWert(a), y = zeitWert(b); if(x != null && x === y) return 0; }
    return -1;
  }
  const sa = stamm(a, K.sp), sb = stamm(b, K.sp);
  if(sa === sb || beugung(a, b, K.sp)) return 1;
  if(K.hoeren && a.length >= 2 && (laut(a, K.sp, true) === laut(b, K.sp, true) || laut(sa, K.sp, true) === laut(sb, K.sp, true))) return 2;   // klingt gleich: see/sea, roht/rot
  if(VERWECHSEL.has(a) || VERWECHSEL.has(sa) || K.text.has(a)) return -1;   // echtes anderes Wort, kein Tippfehler
  if(grenze(b) && osa(a, b) <= grenze(b)) return 2;
  if(grenze(sb) && osa(sa, sb) <= grenze(sb)) return 2;
  if(K.hoeren && !zusammen && (klingtWie(a, b, K) || klingtWie(sa, sb, K))) return 2;
  return -1;
}

/* ---------- 7b. Hören: Klang statt Schreibweise ---------- */
/* Lautform: Schreibweisen, die gleich klingen, ergeben dieselbe Form.
   Englisch so, wie Deutschschweizer Kinder englische Laute oft schreiben (ju = you, leiter ≈ later, twenti = twenty).
   stimmhaft=false: Auslaut verhärtet (Rod = Rot, Hunt = Hund) – nur für den Ähnlichkeitsvergleich. */
const LAUT = new Map();
function laut(w, sp, stimmhaft){
  const key = sp + (stimmhaft ? "+" : "-") + w;
  if(LAUT.has(key)) return LAUT.get(key);
  let x = String(w).replace(/'/g, "");
  if(sp === "en"){
    x = x.replace(/^kn/, "n").replace(/^wr/, "r").replace(/mb$/, "m")
      .replace(/[dt]sch/g, "ch").replace(/tch/g, "ch").replace(/sch/g, "sh")
      .replace(/eigh/g, "ai").replace(/igh/g, "ai").replace(/gh/g, "")
      .replace(/ph/g, "f").replace(/th/g, "t").replace(/wh/g, "w").replace(/ck/g, "k")
      .replace(/qu/g, "kw").replace(/q/g, "k").replace(/x/g, "ks")
      .replace(/c(?=[eiy])/g, "s").replace(/c/g, "k")
      .replace(/([^aeiou])e(s?)$/, "$1$2")                       // stummes e: flake(s) → flak(s), five → fiv
      .replace(/ow$/, "o").replace(/ow/g, "au")                  // yellow → yello, brown → braun
      .replace(/ay|ey|ai|ei/g, "ai")
      .replace(/ee|ea|ie/g, "i").replace(/[yj]/g, "i")           // see = sea, you = ju
      .replace(/oo|ou|ew|ue/g, "u").replace(/oa/g, "o");
  } else {
    x = x.replace(/^s(?=[pt])/, "S").replace(/sch/g, "S").replace(/ch/g, "X").replace(/ck/g, "k")
      .replace(/ph/g, "f").replace(/th/g, "t").replace(/dt/g, "t").replace(/qu/g, "kv")
      .replace(/tz|z/g, "ts").replace(/x/g, "ks").replace(/c/g, "k")
      .replace(/v/g, "f").replace(/w/g, "v")                     // Viertel = Firtel
      .replace(/ig$/, "iX")                                      // zwanzig = zwanzich
      .replace(/ieh|ie|ih|y/g, "i").replace(/aeu|eu|oi|oy/g, "oi").replace(/ei|ai|ey|ay/g, "ai")
      .replace(/ae/g, "e").replace(/oe/g, "ö").replace(/ue/g, "ü").replace(/j/g, "i")
      .replace(/([aeiouöü])h(?![aeiouöü])/g, "$1");              // Dehnungs-h: Roht = Rot
  }
  x = x.replace(/(.)\1+/g, "$1");                                // Doppelbuchstaben
  if(!stimmhaft) x = x.replace(/d$/, "t").replace(/b$/, "p").replace(/g$/, "k");
  LAUT.set(key, x);
  return x;
}
/* Abstand zweier Lautformen, in halben Fehlern: Selbstlaute (und h) fehlen/vertauschen = ½ (later/leiter, Flakes/Fleiks),
   ähnliche Mitlaute (b/p, d/t, g/k, f/v/w, s/z, m/n) = ½ (twendy, fümf), andere Mitlaute fehlen = 1, ersetzen = 1½ (rollen ≠ roten),
   Buchstabendreher = 1. Rückgabe in halben Fehlern (ganze Zahl). */
const SELBST = new Set("aeiouöü");
const AEHNLICH = ["bp", "dt", "gk", "fvw", "sz", "mn"];
const ersetzen = (x, y) => x === y ? 0 : SELBST.has(x) && SELBST.has(y) ? 1 : AEHNLICH.some(g => g.includes(x) && g.includes(y)) ? 1 : 3;
const einfuegen = x => SELBST.has(x) || x === "h" ? 1 : 2;
function lautAbstand(a, b){
  const m = a.length, n = b.length, d = Array.from({length:m+1}, () => new Array(n+1).fill(0));
  for(let i = 1; i <= m; i++) d[i][0] = d[i-1][0] + einfuegen(a[i-1]);
  for(let j = 1; j <= n; j++) d[0][j] = d[0][j-1] + einfuegen(b[j-1]);
  for(let i = 1; i <= m; i++) for(let j = 1; j <= n; j++){
    d[i][j] = Math.min(d[i-1][j] + einfuegen(a[i-1]), d[i][j-1] + einfuegen(b[j-1]), d[i-1][j-1] + ersetzen(a[i-1], b[j-1]));
    if(i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 2);
  }
  return d[m][n];
}
/* Erlaubter Abstand (halbe Fehler) nach Länge der Lautform: bis 3 Laute gleich klingen (rot ≠ tot), 4: ein Selbstlaut, … */
const hgrenze = L => L <= 3 ? 0 : L === 4 ? 1 : L <= 6 ? 2 : L <= 9 ? 3 : 4;
/* Abstand nach Klang, oder null, wenn die Wörter nicht ähnlich genug klingen */
function klangAbstand(a, b, sp){
  const la = laut(a, sp), lb = laut(b, sp);
  if(la.length < 2) return null;
  const d = lautAbstand(la, lb);
  return d <= hgrenze(lb.length) ? d : null;
}
/* Klingt a wie die Lösung b – und nicht mindestens so sehr wie ein anderes Wort aus dem Hörtext? */
function klingtWie(a, b, K){
  if(!a || !b || /\d/.test(a + b)) return false;
  const d = klangAbstand(a, b, K.sp);
  if(d == null) return false;
  const la = laut(a, K.sp);
  return !K.nachbarn.some(n => lautAbstand(la, n.l) <= d);
}
/* Lösungswörter der Reihe nach in der Antwort suchen; erlaubt auch «sea grass» = «seagrass». */
function finde(inp, kern, K){
  const used = new Set(); let tipp = false, i = 0;
  for(let j = 0; j < kern.length; j++){
    let t = null;
    for(let k = i; k < inp.length && !t; k++){
      if(used.has(k)) continue;
      let p = wortPasst(inp[k], kern[j], K);
      if(p >= 0){ t = {k, n:1, p}; break; }
      if(k + 1 < inp.length && !/\d/.test(inp[k] + inp[k+1])){ p = wortPasst(inp[k] + inp[k+1], kern[j], K, true); if(p >= 0){ t = {k, n:2, p}; break; } }
      if(j + 1 < kern.length && !/\d/.test(inp[k] + kern[j] + kern[j+1])){ p = wortPasst(inp[k], kern[j] + kern[j+1], K, true); if(p >= 0){ t = {k, n:1, p, zwei:true}; break; } }
    }
    if(!t) return null;
    for(let x = 0; x < t.n; x++) used.add(t.k + x);
    if(t.p === 2) tipp = true;
    if(t.zwei) j++;
    i = t.k + t.n;
  }
  return {used, tipp};
}

function vorbereiten(eingabe, loesungen, frage, opt){
  const sp = opt && opt.sprache === "en" ? "en" : "de";
  const roh = loesungen.map(zeichen).join(" ");
  const zahl = /\d/.test(roh);
  const zeit = zahl && (/\d:\d\d/.test(roh) || ZEITFRAGE.test(zeichen(frage)));
  const hoeren = !!(opt && opt.hoeren);
  const frageRoh = new Set(woerterRoh(frage));
  const textRoh = new Set(woerterRoh(opt && opt.text || ""));
  const loesRoh = new Set(loesungen.flatMap(l => woerterRoh(l)));
  /* Füllwörter, Verneinungen, Wörter aus der Frage – und beim Hören echte andere Wörter aus dem Hörtext (tree ≠ three) – nie umdeuten */
  const schutz = w => FUELL.en.has(w) || FUELL.de.has(w) || NEIN.has(w) || frageRoh.has(w)
    || (hoeren && (textRoh.has(w) || loesRoh.has(w) || ZEITWORT.some(([z]) => z === w)));   // vertippte Zahlwörter kommen so nicht vor
  let korrigiert = false;                                         // ein Zahl- oder Uhrzeit-Wort der Antwort wurde zurechtgerückt
  const merke = (vorher, nachher, eingabe) => { if(eingabe && nachher.some((w, i) => w !== vorher[i])) korrigiert = true; return nachher; };
  const tok = (s, eingabe) => {
    let t = woerterRoh(s);
    if(zahl){ t = merke(t, t.map(w => zahlKorrektur(w, schutz, hoeren, sp)), eingabe); t = zahlen(t, zeit, schutz, hoeren, sp); }
    if(zeit && hoeren) t = merke(t, zeitKorrektur(t, schutz, sp), eingabe);
    /* Hören, englische Zahlfrage ohne jede Zahl in der Antwort: «for points» = four points, «to» = two */
    if(eingabe && hoeren && zahl && sp === "en" && !t.some(x => /\d/.test(x))) t = merke(t, t.map(x => frageRoh.has(x) ? x : UHR_HOMOPHON[x] || x), eingabe);
    if(zeit) t = zeiten(t);
    if(zahl) t = bereiche(t);
    return t.filter(x => x !== "~");
  };
  const K = {sp, zahl, zeit, hoeren};
  K.fuell = FUELL[sp];
  K.fuellStamm = new Set([...FUELL[sp]].map(w => stamm(w, sp)));
  K.frage = tok(frage);
  K.frageStamm = new Set(K.frage.map(w => stamm(w, sp)));
  K.loes = loesungen.map(l => ({orig:l, t:tok(l)}));
  K.loesStamm = new Set(K.loes.flatMap(l => l.t).map(w => stamm(w, sp)));
  K.text = new Set(textRoh);
  K.loes.forEach(l => l.t.forEach(w => K.text.delete(w)));
  if(hoeren){
    /* Andere gehörte Wörter: Liegt eine Eingabe näher an einem davon, ist sie kein Schreibfehler der Lösung.
       Ausgenommen: Lösungswörter und ihre Formen (Murmeltiere, Flocke). Dazu die Verwechsel-Wörter (Juni/Juli, rot/blau …). */
    const loesW = K.loes.flatMap(l => l.t).filter(w => !/\d/.test(w));
    const zurLoesung = w => loesW.some(l => stamm(w, sp) === stamm(l, sp) || beugung(w, l, sp) || laut(w, sp, true) === laut(l, sp, true));
    K.nachbarn = [...new Set([...K.text, ...VERWECHSEL])]
      .filter(w => w.length >= 2 && !/\d/.test(w) && !zurLoesung(w))
      .map(w => ({w, l: laut(w, sp)}));
    K.fuellLaut = new Set([...FUELL[sp]].map(w => laut(w, sp, true)));
  }
  const inp = tok(eingabe, true);
  K.korrigiert = korrigiert;
  return {K, inp};
}
const istFuell = (w, K) => K.fuell.has(w) || K.fuellStamm.has(stamm(w, K.sp));
function ausFrage(w, K){
  if(K.frageStamm.has(stamm(w, K.sp))) return true;
  return w.length >= 4 && !/\d/.test(w) && K.frage.some(f => f.length >= 5 && !/\d/.test(f) && osa(w, f) <= 1);
}
/* Alles ausserhalb der Lösung: Füllwörter, Frage, andere richtige Lösungen – keine Verneinung, kein Raten. */
function restOk(rest, K){
  let oder = false, nurLoes = true;
  for(const w of rest){
    if(NEIN.has(w)) return false;
    if(ODER.has(w)){ oder = true; continue; }
    if(istFuell(w, K)) continue;
    if(K.hoeren && w.length >= 2 && K.fuellLaut.has(laut(w, K.sp, true))) continue;   // Hören: «ju» = you, «dö» = the
    const loes = K.loesStamm.has(stamm(w, K.sp));
    if(/\d/.test(w)){
      if(loes) continue;
      if(K.frage.includes(w)){ nurLoes = false; continue; }
      return false;                                   // eine weitere Zahl = Raten
    }
    if(loes) continue;
    if(ausFrage(w, K)){ nurLoes = false; continue; }
    if(K.zahl){ nurLoes = false; continue; }          // Zahlfrage: weitere Wörter sind egal («cups», «kilos»)
    return false;
  }
  return !(oder && !nurLoes);
}

function kurz(eingabe, loesungen, frage, opt){
  const {K, inp} = vorbereiten(eingabe, loesungen || [], frage || "", opt || {});
  if(!inp.length || inp.length > 18) return {ok:false, tippfehler:false, loesung:""};
  let best = null;
  for(const L of K.loes){
    let kern = L.t.filter(w => !istFuell(w, K));
    if(!kern.length) kern = L.t;
    if(!kern.length) continue;
    const m = finde(inp, kern, K);
    if(!m) continue;
    if(!restOk(inp.filter((_, i) => !m.used.has(i)), K)) continue;
    const r = {ok:true, tippfehler:m.tipp || K.korrigiert, loesung:L.orig};
    if(!r.tippfehler) return r;
    /* Bei einem Schreibfehler die Lösung zeigen, die der Eingabe am ähnlichsten ist (sixti franks → «sixty francs», nicht «60») */
    r.abstand = osa(zeichen(eingabe).replace(/\s+/g, " ").trim(), zeichen(L.orig).replace(/\s+/g, " ").trim());
    if(!best || r.abstand < best.abstand) best = r;
  }
  if(best){ delete best.abstand; return best; }
  return {ok:false, tippfehler:false, loesung:""};
}

global.AntwortPruefen = {kurz, _intern:{zeichen, woerterRoh, zahlen, zeiten, bereiche, stamm, vorbereiten, laut, lautAbstand, klangAbstand}};
})(typeof window !== "undefined" ? window : globalThis);
