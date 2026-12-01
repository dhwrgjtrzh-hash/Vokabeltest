/* Rechtschreibregeln des Rechtschreibtrainers: Bereiche, Wort- und Satzprüfung.
   Gemeinsam genutzt von rechtschreibung.html (Trainer) und lernwoerter.html (Übersicht für Lehr- und Fachpersonen).
   Ausgelagert am 01.12.2026 – unverändert aus dem Trainer übernommen, ausser: wortAusSatz nimmt kein fremdes Satzwort mehr.
   Achtung: Die Namen hier sind global (klassisches Skript). Seiten, die diese Datei laden, dürfen sie nicht nochmals deklarieren. */
const ohneDach = w => String(w).replace(/^\^/,"");
/* ===== Rechtschreibbereiche ===== */
const CATS = {
  GK:{name:"Gross- und Kleinschreibung", kurz:"Gross/klein", farbe:"#2f5bea",
      tipp:"Nomen schreibt man gross. Probe: Kannst du «der», «die», «das» oder «ein» davorsetzen? Dann ist es ein Nomen. Auch die Nachsilben -ung, -heit, -keit, -nis und -schaft zeigen dir: Das Wort ist ein Nomen (Zeitung, Freiheit, Möglichkeit, Ergebnis, Freundschaft). Am Satzanfang schreibt man immer gross. Alle anderen Wörter schreibt man klein.",
      satzanfang:"Am Satzanfang schreibt man immer gross – egal, was für ein Wort es ist. Schau nach jedem Punkt, Fragezeichen oder Ausrufezeichen: Das nächste Wort beginnt gross.",
      lp:"Nomenprobe (Begleiter davorsetzen), Nachsilben als Nomen-Signal (-ung, -heit, -keit, -nis, -schaft) und Satzanfänge gezielt kontrollieren."},
  NG:{name:"Verben und Adjektive als Nomen", kurz:"Nominalisierung", farbe:"#5b3fd6",
      tipp:"Auch Verben und Adjektive werden zu Nomen, wenn ein Signalwort davorsteht: das Lesen, beim Spielen, zum Schreiben, etwas Schönes, viel Neues, alles Gute. Dann schreibt man sie gross.",
      lp:"Signalwörter für Nominalisierungen trainieren (das, beim, zum, etwas, viel, nichts, alles + Verb/Adjektiv)."},
  DK:{name:"Doppelte Mitlaute (ll, mm, nn, ss, tt …)", kurz:"Doppel-Mitlaut", farbe:"#d0451b",
      tipp:"Sprich das Wort langsam und hör genau hin: Ist der Selbstlaut davor kurz (Sonne, Mitte, Teller)? Dann folgen meistens zwei gleiche Mitlaute. Ist er lang (Hose, Vater), steht nur einer. Ausnahme sind ss-Wörter wie gross oder Strasse: Die muss man sich merken.",
      lp:"Vokallänge abhören (kurz/lang) und Silben schwingen: Bei kurzem Vokal wird der Mitlaut am Silbengelenk verdoppelt (Son-ne)."},
  SS:{name:"ss nach langem Selbstlaut (statt ß)", kurz:"ss nach lang", farbe:"#00838f",
      tipp:"Nach einem langen Selbstlaut oder nach ei, au, eu, ie steht oft nur ein s: Hose, Reise, Haus, Wiese. Manche Wörter haben dort aber ss, zum Beispiel gross, Strasse, Fuss, süss, heiss, draussen, schliessen. Das kommt daher, dass man in der Schweiz kein ß schreibt, sondern ss. Diese Wörter musst du dir merken. Wörter aus derselben Familie schreibt man gleich: gross – grösser – Grösse, Fuss – Füsse – Fussball.",
      lp:"ss nach langem Selbstlaut und nach ei/au/eu/ie als Merkwörter üben (in der Schweiz steht ss statt ß); Wortfamilien bilden (gross – grösser – Grösse, Fuss – Füsse – Fussball)."},
  CK:{name:"ck und tz", kurz:"ck / tz", farbe:"#b26b00",
      tipp:"Nach einem kurzen Selbstlaut schreibt man ck statt kk und tz statt zz: Zucker, Katze. Nach l, n, r steht nie ck oder tz: Onkel, Herz, Pilz. Nach einem langen Selbstlaut auch nicht: Haken, Brezel.",
      lp:"ck/tz nur nach kurzem Vokal; Merksatz «Nach l, n, r – das merke ja – steht nie tz und nie ck»."},
  IE:{name:"ie oder i", kurz:"ie / i", farbe:"#0f8a6b",
      tipp:"Das lange i schreibt man meistens ie: Biene, spielen, Brief. Ein paar Wörter musst du dir merken, weil sie nur i haben: mir, dir, wir, Tiger, Igel, Maschine, Kino. Kurzes i schreibt man immer i.",
      lp:"Langes i = ie als Regelfall; Ausnahmen (mir, dir, Tiger, Maschine …) als Merkwörter in der Lernkartei."},
  DH:{name:"Dehnungs-h und doppelte Selbstlaute", kurz:"h / aa, ee, oo", farbe:"#a12d6e",
      tipp:"Manche Wörter mit langem Selbstlaut haben ein h (Zahl, fahren, Schuh) oder einen doppelten Selbstlaut (Meer, Boot, Haar). Das hört man nicht – diese Wörter muss man sich merken und oft üben.",
      lp:"Merkwörter mit Dehnungs-h und Doppelvokal regelmässig in einer Lernkartei üben; Wortfamilien bilden (fahren – Fahrt – Fahrer)."},
  AV:{name:"Verlängern: d/t, b/p, g/k am Ende", kurz:"Verlängern", farbe:"#3f7d20",
      tipp:"Am Wortende klingt d wie t, b wie p und g wie k. Verlängere das Wort, dann hörst du es: Hund – die Hunde, Korb – die Körbe, Zug – die Züge, wichtig – eine wichtige Frage.",
      lp:"Verlängerungsprobe üben: Mehrzahl bilden, Adjektiv steigern oder Verb in die Grundform setzen (Hund – Hunde, wichtig – wichtiger, gibt – geben)."},
  AE:{name:"Ableiten: ä/e und äu/eu", kurz:"ä / äu", farbe:"#0b6fa4",
      tipp:"Suche ein verwandtes Wort mit a oder au: Bäume kommt von Baum, Hände von Hand, fährt von fahren. Findest du keins, schreibt man meistens e oder eu.",
      lp:"Ableitungsprobe: verwandtes Wort mit a/au suchen (Bäume – Baum, gefährlich – Gefahr)."},
  V:{name:"Wörter mit v", kurz:"v / f", farbe:"#7a5a00",
      tipp:"Die Wortbausteine ver- und vor- schreibt man immer mit v: verlieren, vorlesen, Vorsicht. Auch Vater, Vogel, viel, vier, voll schreibt man mit v. Das sind Merkwörter.",
      lp:"Vorsilben ver-/vor- als feste Bausteine einprägen und v-Merkwörter sammeln."},
  DS:{name:"das oder dass", kurz:"das / dass", farbe:"#6b4f9e",
      tipp:"Kannst du «dieses», «jenes» oder «welches» einsetzen? Dann schreibst du das. Wenn nicht, schreibst du dass. Nach Wörtern wie «hoffen», «wissen», «glauben», «sagen» und einem Komma steht oft dass.",
      lp:"Ersatzprobe üben: Lässt sich «dieses/welches» einsetzen, steht «das»; sonst «dass»."},
  SO:{name:"Genau hinhören (Buchstaben vergessen oder vertauscht)", kurz:"Genau hören", farbe:"#5d6b82",
      tipp:"Sprich das Wort beim Schreiben langsam und in Silben mit: Ge-burts-tag, Schmet-ter-ling. Schreib jeden Laut, den du hörst, und lies das Wort danach nochmals genau durch.",
      lp:"Langsames, silbiertes Mitsprechen beim Schreiben und Kontrolllesen; Wörter nach dem Schreiben Buchstabe für Buchstabe vergleichen."}
};
/* Übungsheft «Deutsch Sechs» (LMVZ): wo die Kinder dasselbe (oder Ähnliches) im Heft üben können (24.11.2026).
   Grammatik S. 36–63, Rechtschreibung S. 64–79; Erklärungen S. 84–117. Für «Genau hinhören» gibt es keine passende Seite. */
const HEFT = {
  GK:"Ähnlich im Übungsheft: Nomen erkennen, S. 36–41. Die Erklärung steht auf S. 84–89.",
  NG:"Ähnlich im Übungsheft: Nomen erkennen mit den Proben, S. 36–41. Die Erklärung steht auf S. 84–89.",
  DK:"Im Übungsheft: Die Doppelkonsonanten-Regel, S. 64–67. Die Erklärung steht auf S. 110–111.",
  SS:"Im Übungsheft: s oder ss?, S. 67 (Aufgaben 6 und 7). Die Erklärung zur Doppelkonsonanten-Regel steht auf S. 110–111.",
  CK:"Im Übungsheft: Die Doppelkonsonanten-Regel (auch ck und tz), S. 64–67. Die Erklärung steht auf S. 110–111.",
  IE:"Ähnlich im Übungsheft: Lernwörter-Postentraining, S. 76–77.",
  DH:"Im Übungsheft: Postentraining S. 76–77, Wörtergruppe «Wörter mit langem Vokal und h».",
  AV:"Ähnlich im Übungsheft: Wörter mithilfe von Morphemen richtig schreiben, S. 68–71. Die Erklärung steht auf S. 112–113.",
  AE:"Im Übungsheft: e oder ä, eu oder äu, S. 69 (Aufgabe 4). Die Erklärung steht auf S. 112–113.",
  V:"Im Übungsheft: Postentraining S. 76–77, Wörtergruppe «Wörter mit v». Das Vormorphem ver- übst du auf S. 70.",
  DS:"Im Übungsheft: das oder dass?, S. 78."
};
const CAT_ORDER = ["GK","NG","DK","SS","CK","IE","DH","AV","AE","V","DS","SO"];

const VOK = "aeiouäöüy";
const isVok = c => !!c && VOK.includes(c);
const isLetter = c => !!c && /[a-zäöüß]/i.test(c);
const isUpper = c => c !== c.toLowerCase() && c === c.toUpperCase();
/* ss nach langem Selbstlaut: In der Schweiz steht ss statt ß (gross, Strasse, heiss). Das ist kein Doppel-Mitlaut
   nach kurzem Selbstlaut, sondern ein Merkwort. Sicher erkennbar nach ei/ai/au/äu/eu/ie; bei einfachen langen
   Selbstlauten nur über bekannte Wortstämme (Spass, Masse, Floss sind mehrdeutig und bleiben Doppel-Mitlaut). */
const SS_NACH_DOPPELLAUT = /(ei|ai|au|äu|eu|ie)$/;
const SS_LANGE_STAEMME = ["stra","gro","grö","fu","fü","sü","gru","grü","blo","sto","stö","klo","klö","gefä","gesä"];
const ssNachLang = (L, i) => { const vor = L.slice(0, i); return SS_NACH_DOPPELLAUT.test(vor) || SS_LANGE_STAEMME.some(st => vor.endsWith(st)); };

/* Normalisieren: Leerzeichen, ß → ss, typografische Zeichen */
function norm(s){
  return String(s||"").normalize("NFC").replace(/ß/g,"ss").replace(/ẞ/g,"SS").replace(/[‘’`´]/g,"'").replace(/\s+/g," ").trim();
}
const stripPunct = t => t.replace(/^[«»"„“”'(\[]+|[«»"„“”'.,;:!?)\]]+$/g,"");

/* Stellen im Zielwort, an denen eine Regel greift */
function stellen(w, imSatz){
  let ng = false;
  if(w[0]==="^"){ ng = true; w = w.slice(1); }
  const L = w.toLowerCase(), o = [];
  o.push({c: ng ? "NG" : "GK", s:0, e:1});
  if(imSatz && (L==="das" || L==="dass")){ o.push({c:"DS", s:0, e:L.length}); return o; }
  let m;
  const re1 = /([bdfglmnprst])\1+/g;
  while((m = re1.exec(L))) o.push({c: m[1]==="s" && ssNachLang(L, m.index) ? "SS" : "DK", s:m.index, e:m.index+m[0].length});
  const re2 = /ck|tz/g;
  while((m = re2.exec(L))) o.push({c:"CK", s:m.index, e:m.index+2});
  const re3 = /ie/g;
  while((m = re3.exec(L))) o.push({c:"IE", s:m.index, e:m.index+2});
  for(let i=1;i<L.length;i++){ if(L[i]==="h" && isVok(L[i-1])) o.push({c:"DH", s:i-1, e:i+1}); }
  const re4 = /aa|ee|oo/g;
  while((m = re4.exec(L))) o.push({c:"DH", s:m.index, e:m.index+2});
  for(let i=1;i<L.length;i++){
    const c = L[i], p = L[i-1], n = L[i+1];
    if(!"dbg".includes(c) || p===c || n===c) continue;
    if(c==="g" && p==="n") continue;
    if(n===undefined || (!isVok(n) && n!=="r" && n!=="h" && n!=="j")) o.push({c:"AV", s:i, e:i+1});
  }
  const re5 = /äu|ä/g;
  while((m = re5.exec(L))) o.push({c:"AE", s:m.index, e:m.index+m[0].length});
  const re6 = /v/g;
  while((m = re6.exec(L))) o.push({c:"V", s:m.index, e:m.index+1});
  return o;
}

/* Zeichen-Ausrichtung (Levenshtein mit Rückverfolgung) */
function ausrichten(t, a){
  const n = t.length, m = a.length, D = [];
  for(let i=0;i<=n;i++){ D.push(new Array(m+1).fill(0)); D[i][0] = i; }
  for(let j=0;j<=m;j++) D[0][j] = j;
  for(let i=1;i<=n;i++) for(let j=1;j<=m;j++){
    const sub = D[i-1][j-1] + (t[i-1]===a[j-1] ? 0 : 1);
    D[i][j] = Math.min(sub, D[i-1][j]+1, D[i][j-1]+1);
  }
  const map = new Array(n).fill(null), mapIdx = new Array(n).fill(-1), ins = [];
  for(let i=0;i<=n;i++) ins.push([]);
  let i=n, j=m;
  while(i>0 || j>0){
    if(i>0 && j>0 && D[i][j] === D[i-1][j-1] + (t[i-1]===a[j-1]?0:1)){ map[i-1]=a[j-1]; mapIdx[i-1]=j-1; i--; j--; }
    else if(i>0 && D[i][j] === D[i-1][j]+1){ i--; }
    else { ins[i].unshift(j-1); j--; }
  }
  return {map, mapIdx, ins, dist:D[n][m]};
}

/* Ein Wort prüfen.  ziel: Zielwort (evtl. mit ^), antwort: Eingabe.
   Rückgabe: ok, stellen (mit Fehlerkennzeichen), zusatz (Fehler ausserhalb der Regelstellen),
   markT (Zielwort-Indizes zum Hervorheben), markA (falsche Zeichen in der Eingabe), luecken (fehlende Zeichen) */
function pruefeWort(ziel, antwort, imSatz){
  const zielRein = ziel.replace(/^\^/,"");
  const a = norm(antwort);
  const res = {ok: a === zielRein, stellen: stellen(ziel, imSatz).map(s=>({...s, f:false})), zusatz:[], markT:new Set(), markA:new Set(), luecken:[] };
  if(res.ok) return res;
  if(!a){ res.fehlt = true; res.zusatz.push({c:"SO"}); for(let k=0;k<zielRein.length;k++) res.markT.add(k); return res; }
  const t = zielRein.toLowerCase(), al = a.toLowerCase();
  const A = ausrichten(t, al);
  const covered = new Set();          // Zielpositionen, die durch eine Regelstelle erklärt sind
  const coveredIns = new Set();       // Einfügepositionen (Index in ins), die erklärt sind
  // Regelstellen prüfen
  for(const st of res.stellen){
    if(st.c==="GK" || st.c==="NG") continue;
    let seg = "";
    for(let k=st.s;k<st.e;k++){ if(k>st.s) seg += A.ins[k].map(j=>al[j]).join(""); seg += A.map[k]||""; }
    if(seg !== t.slice(st.s, st.e)){
      st.f = true;
      for(let k=st.s;k<st.e;k++){ covered.add(k); res.markT.add(k); }
      for(let k=st.s;k<=st.e;k++) coveredIns.add(k);
    }
  }
  // Gross/klein: erster Buchstabe und Buchstaben im Wort
  const gk = res.stellen.find(s=>s.c==="GK"||s.c==="NG");
  const a0 = a[0], t0 = zielRein[0];
  let gkFehler = false;
  if(isLetter(a0) && isLetter(t0) && isUpper(a0) !== isUpper(t0)) gkFehler = true;
  for(let k=1;k<zielRein.length;k++){
    const j = A.mapIdx[k];
    if(j>=0 && al[j]===t[k] && isLetter(a[j]) && isUpper(a[j]) !== isUpper(zielRein[k])){ gkFehler = true; res.markA.add(j); res.markT.add(k); }
  }
  if(gkFehler){ gk.f = true; res.markT.add(0); if(isLetter(a0)) res.markA.add(0); }
  // übrige Abweichungen einordnen
  const zusatz = c => res.zusatz.push({c});
  for(let k=0;k<t.length;k++){
    // Einfügungen vor Position k
    if(A.ins[k].length && !coveredIns.has(k)){
      const x = A.ins[k].map(j=>al[j]).join(""), prev = k>0 ? (A.map[k-1]||t[k-1]) : "", next = t[k];
      A.ins[k].forEach(j=>res.markA.add(j));
      if(k>0) res.markT.add(k-1);
      zusatz(einordnenEinfuegung(x, prev, next));
    }
    if(covered.has(k)) continue;
    const got = A.map[k];
    if(got === null){ res.markT.add(k); res.luecken.push(k); zusatz(einordnenFehlend(t, k)); }
    else if(got !== t[k]){ res.markT.add(k); res.markA.add(A.mapIdx[k]); zusatz(einordnenTausch(t, k, got)); }
  }
  if(A.ins[t.length].length && !coveredIns.has(t.length)){
    const x = A.ins[t.length].map(j=>al[j]).join("");
    A.ins[t.length].forEach(j=>res.markA.add(j));
    res.markT.add(t.length-1);
    zusatz(einordnenEinfuegung(x, A.map[t.length-1]||t[t.length-1], ""));
  }
  // gleiche Zusatzfehler in einem Wort nur einmal zählen
  const seen = new Set(); res.zusatz = res.zusatz.filter(z=>{ if(seen.has(z.c)) return false; seen.add(z.c); return true; });
  return res;
}
function einordnenEinfuegung(x, prev, next){
  const c = x[x.length-1], first = x[0];
  if(x==="c" && next==="k") return "CK";
  if(x==="t" && next==="z") return "CK";
  if(x.length===1 && /[bdfglmnprst]/.test(c) && (c===prev || c===next)) return "DK";
  if(x==="e" && prev==="i") return "IE";
  if(x==="h" && isVok(prev)) return "DH";
  if(x.length===1 && isVok(c) && "aeo".includes(c) && (c===prev || c===next)) return "DH";
  if(first==="h" && isVok(prev)) return "DH";
  return "SO";
}
function einordnenFehlend(t, k){
  const c = t[k];
  // ein Buchstabe eines Doppelmitlauts fehlt (sollte als Regelstelle erfasst sein, Sicherheitsnetz)
  if(/[bdfglmnprst]/.test(c) && (t[k-1]===c || t[k+1]===c)) return "DK";
  if(c==="h" && isVok(t[k-1])) return "DH";
  return "SO";
}
function einordnenTausch(t, k, got){
  const c = t[k];
  const paar = c+got;
  if(paar==="eä" || paar==="äe") return "AE";
  if(paar==="fv" || paar==="wv" || paar==="vf" || paar==="vw") return "V";
  if(["td","pb","kg","dt","bp","gk"].includes(paar) && (k===t.length-1 || !isVok(t[k+1]))) return "AV";
  if(c==="z" && got==="s") return "SO";
  return "SO";
}

/* Satz prüfen: Wörter einander zuordnen */
function satzTokens(s){ return norm(s).split(" ").map(stripPunct).filter(Boolean); }
function pruefeSatz(ziel, antwort){
  const T = satzTokens(ziel), A = satzTokens(antwort);
  const n = T.length, m = A.length;
  const cost = (x,y)=>{ const a=x.replace(/^\^/,"").toLowerCase(), b=y.toLowerCase(); if(a===b) return x.replace(/^\^/,"")===y?0:0.05;
    const d = ausrichten(a,b).dist / Math.max(a.length,b.length); return d > 0.5 ? 2.5 : d*1.7; };   // ganz andere Wörter nicht paaren
  const D = []; for(let i=0;i<=n;i++){ D.push(new Array(m+1).fill(0)); D[i][0]=i; } for(let j=0;j<=m;j++) D[0][j]=j;
  for(let i=1;i<=n;i++) for(let j=1;j<=m;j++) D[i][j] = Math.min(D[i-1][j-1]+cost(T[i-1],A[j-1]), D[i-1][j]+1, D[i][j-1]+1);
  const paare = []; let i=n, j=m;
  while(i>0 || j>0){
    if(i>0 && j>0 && Math.abs(D[i][j] - (D[i-1][j-1]+cost(T[i-1],A[j-1])))<1e-9){ paare.unshift({z:T[i-1], a:A[j-1]}); i--; j--; }
    else if(i>0 && Math.abs(D[i][j]-(D[i-1][j]+1))<1e-9){ paare.unshift({z:T[i-1], a:""}); i--; }
    else { paare.unshift({z:null, a:A[j-1]}); j--; }
  }
  // Wort richtig geschrieben, aber an einer anderen Stelle im Satz: zählt als richtig geschrieben
  for(const p of paare){
    if(p.z===null || p.a) continue;
    const k = paare.findIndex(q => q.z===null && q.a === p.z.replace(/^\^/,""));
    if(k >= 0){ p.a = paare[k].a; paare.splice(k,1); }
  }
  let idx = 0;
  return paare.map(p => { if(p.z===null) return {z:null, a:p.a, ok:false, extra:true};
    const r = {z:p.z, a:p.a, idx, erstes: idx===0, ...pruefeWort(p.z, p.a, true)}; idx++; return r; });
}

/* Wortmodus: Begleiter vor einem Nomen erlauben («der Hund») */
function wortEingabe(ziel, eingabe, satz){
  let a = norm(eingabe).replace(/[.!?,;:]+$/,"");
  const n = ziel.split(" ").length;
  if(n === 1 && isUpper(ziel[0])){ const m = a.match(/^(der|die|das|ein|eine|einen)\s+(\S+)$/i); if(m) a = m[2]; }
  if(satzTokens(a).length > n) a = wortAusSatz(ziel, a, satz);
  return a;
}

/* Ganzer Satz statt nur das Wort: Viele Kinder überlesen, dass nur das Wort gefragt ist, und schreiben
   den ganzen Satz. Dann wird das Wort an seiner Stelle im Satz herausgesucht und nur dieses geprüft.
   ziel: gesuchtes Wort · satz: Satz, in dem es vorkommt (falls vorhanden) · pos: seine Stelle im Satz */
function wortAusSatz(ziel, eingabe, satz, pos){
  const v = norm(eingabe).replace(/[.!?,;:]+$/,"");
  const A = satzTokens(v), zr = ohneDach(ziel), zl = zr.toLowerCase(), ZT = zr.split(" "), n = ZT.length;
  if(A.length <= n) return v;                      // nur das Wort (oder die Wortgruppe): wie bisher
  const fenster = i => A.slice(i, i+n).join(" ");
  const aehnlichstes = () => { let best = {t:"", d:Infinity};
    for(let i=0; i+n<=A.length; i++){ const t = fenster(i), d = ausrichten(zl, t.toLowerCase()).dist; if(d < best.d) best = {t, d}; }
    // Nur ein ähnliches Wort zählt als Versuch. Fehlt das gesuchte Wort, wird nicht irgendein anderes Wort aus dem Satz
  // als «Antwort» genommen (sonst stand z. B. «falsch geschrieben: Wandern» bei «habe») – dann gilt das Wort als fehlend.
  return best.t && best.d / Math.max(zl.length, best.t.length) < 0.5 ? best.t : ""; };
  if(!satz){ for(let i=0; i+n<=A.length; i++) if(fenster(i) === zr) return zr; return aehnlichstes(); }
  const paare = pruefeSatz(satz, v).filter(p=>!p.extra);
  const ab = (i, gk) => ZT.every((t,j)=>paare[i+j] && (gk ? ohneDach(paare[i+j].z) === t : ohneDach(paare[i+j].z).toLowerCase() === t.toLowerCase()));
  let i0 = Number.isInteger(pos) && ab(pos, false) ? pos : -1;
  if(i0 < 0) i0 = paare.findIndex((_,i)=>ab(i, true));
  if(i0 < 0) i0 = paare.findIndex((_,i)=>ab(i, false));
  if(i0 < 0) return aehnlichstes();
  const P = paare.slice(i0, i0+n);
  if(P.every(p=>!p.a)) return aehnlichstes();
  // so geschrieben wie im Satz (z. B. am Satzanfang gross: «Heute regnet es.») – das gilt als richtig
  if(P.every(p=>p.a === ohneDach(p.z))) return zr;
  return P.map(p=>p.a).filter(Boolean).join(" ");
}

/* Zählen pro Bereich: Chancen und Fehler */
function zaehle(res, acc){
  for(const s of res.stellen){ const x = acc[s.c] || (acc[s.c]={n:0,f:0}); x.n++; if(s.f) x.f++; }
  for(const z of res.zusatz){ if(z.c==="SO") continue; const x = acc[z.c] || (acc[z.c]={n:0,f:0}); x.n++; x.f++; }
  const so = acc.SO || (acc.SO={n:0,f:0}); so.n++; if(res.zusatz.some(z=>z.c==="SO")) so.f++;
  return acc;
}
/* Eigene Statistik eines Kindes: Wird ein Bereich zu gross, zählen ältere Versuche nur noch halb.
   So merkt das Programm, wenn ein Kind besser geworden ist (die Auswertung der Lehrperson zählt separat). */
function kappe(acc){
  for(const c in acc){ const x = acc[c]; if(x.n > STAT_FENSTER){ const k = STAT_FENSTER/2/x.n; x.n = STAT_FENSTER/2; x.f = Math.round(x.f*k*100)/100; } }
  return acc;
}
function fehlerBereiche(res){
  const f = res.stellen.filter(s=>s.f).map(s=>s.c).concat(res.zusatz.map(z=>z.c));
  return [...new Set(f)];
}
