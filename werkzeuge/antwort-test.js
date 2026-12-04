/* Tests für antwort-pruefen.js – im Ordner Vokabeltest ausführen:  node werkzeuge/antwort-test.js
   1. Jede hinterlegte Lösung aller Kurzantwort-Fragen muss als richtig gelten (auch als ganzer Satz).
   2. Fälle aus dem Unterricht und typische Varianten müssen richtig sein.
   3. Raten, Verneinungen, falsche Zahlen und verwechselbare Wörter müssen falsch bleiben. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = path.join(__dirname, "..");
const ctx = {console};
vm.createContext(ctx);
for(const f of ["antwort-pruefen.js", "lesen-texte.js", "englisch-texte.js", "englisch-lesetexte.js", "hoeren-texte.js"])
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8") + "\n;this.__x = (typeof LESETEXTE!=='undefined'?{LESETEXTE,EN_HOERTEXTE:typeof EN_HOERTEXTE!=='undefined'?EN_HOERTEXTE:[],EN_LESETEXTE:typeof EN_LESETEXTE!=='undefined'?EN_LESETEXTE:[],HOERTEXTE:typeof HOERTEXTE!=='undefined'?HOERTEXTE:[]}:null);", ctx, {filename:f});
const T = vm.runInContext("({de_lesen:LESETEXTE, en_lesen:EN_LESETEXTE, en_hoeren:EN_HOERTEXTE, de_hoeren:HOERTEXTE})", ctx);
const P = ctx.AntwortPruefen;
const textVon = t => [].concat(...(t.absaetze || []), (t.teile || []).map(x => x[1]), t.situation || "").join(" ");

let fehler = 0, n = 0;
const fragen = [];
for(const [quelle, liste] of Object.entries(T)) for(const t of liste) for(const q of t.fragen) if(q.typ === "kurz")
  fragen.push({quelle, t, q, sp: quelle.startsWith("en") ? "en" : "de"});
const pruef = (f, eingabe) => P.kurz(eingabe, f.q.loesung, f.q.frage, {sprache:f.sp, text:textVon(f.t), hoeren:f.quelle.endsWith("hoeren")});   // wie im Trainer (verstehen.js)
function erwarte(f, eingabe, soll, tipp){
  n++;
  const r = pruef(f, eingabe);
  if(r.ok !== soll || (tipp != null && r.ok && r.tippfehler !== tipp)){
    fehler++;
    console.log(`✗ [${f.t.id}] «${f.q.frage}»\n    Eingabe «${eingabe}» → ${r.ok ? "richtig" : "falsch"}${r.tippfehler ? " (Tippfehler)" : ""}, erwartet ${soll ? "richtig" : "falsch"}${tipp != null ? (tipp ? " mit Tippfehler" : " ohne Tippfehler") : ""}`);
  }
}
const F = id => { const f = fragen.find(x => x.t.id === id); if(!f) throw new Error("Text fehlt: " + id); return f; };

/* 1. Alle Lösungen, auch mit Satzzeichen, Grossbuchstaben und als Satz */
for(const f of fragen) for(const l of f.q.loesung){
  erwarte(f, l, true, false);
  erwarte(f, l.toUpperCase() + ".", true, false);
}

/* 2. Varianten, die richtig sein müssen */
const RICHTIG = {
  "e1-breakfasts": ["about 4 or 5", "About 4 or 5.", "about 4 or 5 glasses", "4 or 5 glasses", "about 4 or 5 glasses of tea",
    "He drinks about 4 or 5 glasses.", "He often drinks four or five glasses of black tea!", "about 4 to 5", "4 - 5", "4–5", "5 or 4", "4/5",
    "around four or five", "about 4or5", "between 4 and 5", "maybe 4 or 5", "4 or 5 cups", "vier oder fünf", "4 o 5".replace(" o ", " or "),
    "I think 4 or 5", "4", "five glasses", "Emre's grandfather drinks 4 or 5 glasses"],
  "e3-telephone": ["in 1876", "1876.", "He got the patent in 1876", "Bell got a patent in 1876"],
  "e-lena-klasse": [],
};
const RICHTIG_FREI = [   // [Frage-Teil, Eingabe, Tippfehler?]
  ["How many glasses of tea", "4 or 5 glases", false], ["How many glasses of tea", "four or fife", null], ["How many glasses of tea", "fuor or five", null],
  ["What time does Isla get up", "6.30", false], ["What time does Isla get up", "6:30 am", false], ["What time does Isla get up", "half past 6", false],
  ["What time does Isla get up", "six thirty", false], ["What time does Isla get up", "at half past six", false], ["What time does Isla get up", "She gets up at 6.30", false],
  ["What time does Isla get up", "6h30", false], ["What time does Isla get up", "18:30", false],
  ["Until what time is the cable car", "until 2 o'clock", false], ["Until what time is the cable car", "14.00", false], ["Until what time is the cable car", "2 pm", false],
  ["Until what time is the cable car", "It is closed until 2", false], ["Until what time is the cable car", "two oclock", false],
  ["How long can a cheetah", "about 30 seconds", false], ["How long can a cheetah", "30 sec.", false], ["How long can a cheetah", "thirty secunds", false],
  ["In which year did the first railway", "in 1847", false], ["In which year did the first railway", "eighteen forty-seven", false],
  ["How much do they pay altogether", "15 Fr.", false], ["How much do they pay altogether", "CHF 15.-", false], ["How much do they pay altogether", "They pay 15 francs", false],
  ["How much do they pay altogether", "15.00 CHF", false], ["How much do they pay altogether", "fiveteen", false],
  ["What does Ollie eat", "seagrass", false], ["What does Ollie eat", "sea grass and algae", false], ["What does Ollie eat", "Ollie eats sea grass.", false],
  ["What does Ollie eat", "sea gras", null], ["What does Ollie eat", "alge", true],
  ["What does «C U L8R» mean", "See you later!", false], ["What does «C U L8R» mean", "it means see you later", false], ["What does «C U L8R» mean", "see you latter", true],
  ["How much does Lara's snowboard", "60 francs for three days", false], ["How much does Lara's snowboard", "sixty", false],
  ["What do they call the thick brown", "cocoa mass", false], ["What do they call the thick brown", "It's called cocoa mass.", false], ["What do they call the thick brown", "coco mass", true],
  ["How much milk", "800ml", false], ["How much milk", "800 milliliters", false],
  ["How many months do marmots", "about 6 months", false], ["How many months do marmots", "They sleep six months.", false], ["How many months do marmots", "6 month", false],
  ["How many kilograms of chocolate", "about 11 kg", false], ["How many kilograms of chocolate", "11 kilos", false], ["How many kilograms of chocolate", "eleven kilogram", false],
  ["How much rubbish was there on Friday", "1 kg", false], ["How much rubbish was there on Friday", "one kilo of rubbish", false],
  ["How long was the flight", "20 minutes", false], ["How long was the flight", "It was 20 min long", false],
  ["How many waterfalls", "seventy two", false], ["How many waterfalls", "seventytwo", false], ["How many waterfalls", "There are 72 waterfalls.", false], ["How many waterfalls", "zweiundsiebzig", false],
  ["How old is Tom", "Tom is 8 years old.", false], ["How old is Tom", "eigth", false], ["How old is Tom", "He is eight", false],
  ["How many strawberries", "12 strawberrys", false], ["How many strawberries", "twelve strawberries", false],
  ["How many children are there in Lena", "There are twenty children", false], ["How many children are there in Lena", "20 kids", false],
  ["How many points does Lily", "she gets 4 points", false],
  ["In welchem Monat dürfen die Kinder", "im Juni", false], ["In welchem Monat dürfen die Kinder", "Sie dürfen im Juni ernten.", false], ["In welchem Monat dürfen die Kinder", "JUNI!", false],
  ["Welche Farbe hat die Weste", "Die Weste ist gelb.", false], ["Welche Farbe hat die Weste", "gelben", false],
  ["Wie nennt man den langen Schlaf", "Winterschlaf", false], ["Wie nennt man den langen Schlaf", "Winter Schlaf", false], ["Wie nennt man den langen Schlaf", "winterschalf", true],
  ["Wie heisst die Maschine", "Mähdrescher", false], ["Wie heisst die Maschine", "Maehdrescher", false], ["Wie heisst die Maschine", "Mädrescher", true], ["Wie heisst die Maschine", "Das ist der Mähdrescher.", false],
  ["Auf welchem Gleis fährt der Zug ab?", "Gleis 3", false], ["Auf welchem Gleis fährt der Zug ab?", "auf Gleis drei", false], ["Auf welchem Gleis fährt der Zug ab?", "Der Zug fährt auf Gleis 3 ab.", false],
  ["Wie viele Liter Wasser", "ca. 140 Liter", false], ["Wie viele Liter Wasser", "ungefähr 140 l pro Tag", false], ["Wie viele Liter Wasser", "hundertvierzig", false], ["Wie viele Liter Wasser", "hundert vierzig Liter", false],
  ["Wo schläft Maras Handy", "In der Küche.", false], ["Wo schläft Maras Handy", "Es schläft in der Küche", false], ["Wo schläft Maras Handy", "kuche", null], ["Wo schläft Maras Handy", "in der Kühce", true], ["Wo schläft Maras Handy", "in der Kueche", false], ["Wo schläft Maras Handy", "Mein Handy schläft jetzt in der Küche.", false],
  ["Auf welchem Gleis fährt der Zug heute", "Gleis 7", false], ["Auf welchem Gleis fährt der Zug heute", "auf gleis sieben", false],
  ["Um wie viel Uhr trifft sich", "um Viertel nach 8", false], ["Um wie viel Uhr trifft sich", "8.15 Uhr", false], ["Um wie viel Uhr trifft sich", "acht Uhr fünfzehn", false],
  ["Um wie viel Uhr trifft sich", "20.15", false], ["Um wie viel Uhr trifft sich", "um 8:15 am Samstag", false], ["Um wie viel Uhr trifft sich", "8 15", false],
  ["Um wie viel Uhr ist die Klasse", "halb 5", false], ["Um wie viel Uhr ist die Klasse", "um 16:30 Uhr", false], ["Um wie viel Uhr ist die Klasse", "4.30", false],
  ["Um wie viel Uhr ist die Klasse", "sechzehn Uhr dreissig", false], ["Um wie viel Uhr ist die Klasse", "halb fünf am Nachmittag", null],
  ["Wie nennt man die ganz kleinen Plastikstücke", "Flocken", false], ["Wie nennt man die ganz kleinen Plastikstücke", "Flakes", false], ["Wie nennt man die ganz kleinen Plastikstücke", "Man nennt sie Flakes.", false],
  ["Welche Farbe hat der Anhänger", "rot", false], ["Welche Farbe hat der Anhänger", "Der Anhänger ist rot.", false], ["Welche Farbe hat der Anhänger", "ein roter", false],
  ["Was will Noa auf die Postkarte", "ein Murmeltier", false], ["Was will Noa auf die Postkarte", "Murmeltiere", false], ["Was will Noa auf die Postkarte", "Noa will ein Murmeltier zeichnen.", false],
];
/* 3. Muss falsch bleiben */
const FALSCH_FREI = [
  ["How many glasses of tea", "4 or 6"], ["How many glasses of tea", "3"], ["How many glasses of tea", "4 or 5 or 6"], ["How many glasses of tea", "not 4 or 5"],
  ["How many glasses of tea", "two"], ["How many glasses of tea", "45"], ["How many glasses of tea", "4, 5, 6"], ["How many glasses of tea", "5 or 6 glasses"],
  ["How many glasses of tea", "4 or 5 or more"], ["How many glasses of tea", "4 or 5 or fore"], ["How many glasses of tea", "more"], ["How many glasses of tea", "one"],
  ["What time does Isla get up", "7:30"], ["What time does Isla get up", "half past seven"], ["What time does Isla get up", "6 or 7"], ["What time does Isla get up", "6:45"],
  ["Until what time is the cable car", "3 o'clock"], ["Until what time is the cable car", "12"],
  ["How long can a cheetah", "30 minutes or 30 seconds"], ["How long can a cheetah", "13 seconds"], ["How long can a cheetah", "300"],
  ["In which year did the first railway", "1874"], ["In which year did the first railway", "1847 or 1874"],
  ["How much do they pay altogether", "50"], ["How much do they pay altogether", "5 francs"],
  ["What does Ollie eat", "fish"], ["What does Ollie eat", "sea grass or fish"], ["What does Ollie eat", "grass"],
  ["What does «C U L8R» mean", "see you"], ["What does «C U L8R» mean", "c u later"], ["What does «C U L8R» mean", "see you soon"],
  ["How much does Lara's snowboard", "3"], ["How much does Lara's snowboard", "20 francs a day"],
  ["What do they call the thick brown", "chocolate"], ["What do they call the thick brown", "mass"],
  ["How much milk", "8 dl or 800 ml or 1 l"], ["How many months do marmots", "6 or 7 months"],
  ["How many waterfalls", "27"], ["How many waterfalls", "70"],
  ["How old is Tom", "eighteen"], ["How old is Tom", "nein"], ["Wie viele Liter Wasser", "Liter"], ["How old is Tom", "8 or 9"], ["How old is Tom", "not eight"],
  ["In welchem Monat dürfen die Kinder", "Juli"], ["In welchem Monat dürfen die Kinder", "Juni oder Juli"], ["In welchem Monat dürfen die Kinder", "nicht im Juni"],
  ["Welche Farbe hat die Weste", "gelb oder orange"], ["Welche Farbe hat die Weste", "Geld"], ["Welche Farbe hat die Weste", "orange"],
  ["Wie nennt man den langen Schlaf", "Schlaf"], ["Wie nennt man den langen Schlaf", "Winterruhe"],
  ["Wie heisst die Maschine", "Traktor"], ["Wie heisst die Maschine", "Traktor oder Mähdrescher"],
  ["Auf welchem Gleis fährt der Zug ab?", "Gleis 8"], ["Auf welchem Gleis fährt der Zug ab?", "3 oder 4"],
  ["Wie viele Liter Wasser", "14"], ["Wie viele Liter Wasser", "140 oder 150"], ["Wie viele Liter Wasser", "1400"],
  ["Wo schläft Maras Handy", "im Zimmer"], ["Wo schläft Maras Handy", "in der Küche oder im Bad"], ["Wo schläft Maras Handy", "nicht in der Küche"],
  ["Um wie viel Uhr trifft sich", "halb 9"], ["Um wie viel Uhr trifft sich", "8"], ["Um wie viel Uhr trifft sich", "Viertel vor 8"],
  ["Um wie viel Uhr ist die Klasse", "halb 4"], ["Um wie viel Uhr ist die Klasse", "17:30"],
  ["Welche Farbe hat der Anhänger", "rot oder blau"], ["Welche Farbe hat der Anhänger", "blau"], ["Welche Farbe hat der Anhänger", "rosa"], ["Welche Farbe hat der Anhänger", "tot"],
  ["Was will Noa auf die Postkarte", "einen Steinbock"], ["Was will Noa auf die Postkarte", "ein Murmeltier oder einen Steinbock"],
];
/* 4. Hörverstehen (hoeren:true): Schreibweise zählt nicht, nur der Klang – die Kinder haben die Wörter nie geschrieben gesehen */
const HOEREN_RICHTIG = [
  ["How many children are there in Lena", ["twenti", "tweny", "tventy", "twentie", "twanty", "twendy", "zwanzich", "twenty chidren"]],
  ["What time does Isla get up", ["haf past six", "half pass six", "half paste six", "halv past six", "half past sics", "half pased six", "half bast six", "six törti", "six thirti", "haf pas 6", "halb sieben"]],
  ["How long can a cheetah", ["thirti seconds", "thörti seconds", "therty secunds", "törti", "about tirty seconds", "thirdy", "tirti sekonds"]],
  ["In which year did the first railway", ["eitin forti seven"]],
  ["Until what time is the cable car", ["tu oclock", "to o'clock", "too oclock", "two o clok", "2 o'clok"]],
  ["How many strawberries", ["twelf", "twelfe", "tvelve", "twelv strawberrys"]],
  ["How much do they pay altogether", ["fiftien", "fiftin", "fifeteen", "fiftteen", "fifteen franks"]],
  ["What does Ollie eat", ["see gras", "seegras", "si gras", "see grass", "sigrass", "sea crass", "algea"]],
  ["How many points does Lily", ["for points", "fore", "foure", "she gets for points"]],
  ["What does «C U L8R» mean", ["si ju leiter", "see ju later", "see you leiter", "si you later", "see yu later", "see you laiter", "sea you later", "see you leter"]],
  ["How much does Lara's snowboard", ["sixti", "sexty", "sixtie", "sixti franks"]],
  ["What do they call the thick brown", ["kokoa mass", "cocoa mas", "kokoa", "cocoa masse", "cocao mass"]],
  ["Auf welchem Gleis fährt der Zug heute", ["Gleis siben", "Glais 7", "Gleis sibe"]],
  ["Um wie viel Uhr trifft sich", ["Firtel nach acht", "Virtel nach 8", "fiertel nach acht", "Viertel ab acht", "Virtl nach acht", "viertel nah acht"]],
  ["Um wie viel Uhr ist die Klasse", ["halb fümf", "halp fünf", "halb fünnf"]],
  ["Wie nennt man die ganz kleinen Plastikstücke", ["Fleiks", "Flaks", "Fleks", "Floken", "Flokken", "Fläks", "Fläiks"]],
  ["Welche Farbe hat der Anhänger", ["Roht", "Rod", "root", "Rott", "rohd"]],
  ["Was will Noa auf die Postkarte", ["Murmeltir", "Murmelthier", "Mormeltier", "Murmeldier", "Murmeltiehr", "Murmältier"]],
];
const HOEREN_FALSCH = [
  ["How many children are there in Lena", ["twelve", "thirty", "21", "seventy", "plenty"]],
  ["What time does Isla get up", ["half past seven", "half past five", "quarter past six", "half seven", "seven thirty", "halb sechs", "haf past sefen"]],
  ["How long can a cheetah", ["thirteen seconds", "forty seconds", "third", "trade"]],
  ["Until what time is the cable car", ["three o'clock", "one o'clock", "to the top", "3"]],
  ["How many strawberries", ["twenty", "eleven", "twelfth"]],
  ["How much do they pay altogether", ["fifty", "fifty francs", "fifteen or fifty", "sixteen"]],
  ["What does Ollie eat", ["plants", "seaweed", "see", "sea", "small fish", "sea horse"]],
  ["How many points does Lily", ["five", "fourteen", "forty", "few", "full", "food", "fair", "view"]],
  ["What does «C U L8R» mean", ["see you tomorrow", "see ya", "sea you", "letter", "sister"]],
  ["How much does Lara's snowboard", ["sixteen", "six", "sixty or seventy", "sexteen"]],
  ["What do they call the thick brown", ["cocoa butter", "butter", "cocoa beans", "brown mass", "cocoa milk"]],
  ["Auf welchem Gleis fährt der Zug heute", ["Gleis 17", "siebzehn", "sechs", "sibzig"]],
  ["Um wie viel Uhr trifft sich", ["Viertel vor acht", "halb neun", "Viertel nach neun", "um acht", "Viertel ab neun", "Firtel vor acht"]],
  ["Um wie viel Uhr ist die Klasse", ["halb vier", "halb sechs", "16 Uhr", "fünf"]],
  ["Wie nennt man die ganz kleinen Plastikstücke", ["Flaschen", "Kugeln", "Fasern", "Schnipsel", "Körner", "Pellets", "Granulat", "Fäden", "Splitter", "Pulver"]],
  ["Welche Farbe hat der Anhänger", ["Rad", "Rat", "Brot", "rost", "rollen", "grün"]],
  ["Was will Noa auf die Postkarte", ["Berge", "einen Adler", "Gämse"]],
];
const FF = teil => { const f = fragen.find(x => x.q.frage.includes(teil)); if(!f) throw new Error("Frage fehlt: " + teil); return f; };
for(const [id, liste] of Object.entries(RICHTIG)) if(liste.length) for(const e of liste) erwarte(F(id), e, true);
for(const [teil, e, tipp] of RICHTIG_FREI) erwarte(FF(teil), e, true, tipp);
for(const [teil, e] of FALSCH_FREI) erwarte(FF(teil), e, false);
/* Die Frage abschreiben ist keine Antwort */
for(const f of fragen) erwarte(f, f.q.frage, false);

/* Hörverstehen */
for(const [teil, liste] of HOEREN_RICHTIG) for(const e of liste) erwarte(FF(teil), e, true);
for(const [teil, liste] of HOEREN_FALSCH) for(const e of liste) erwarte(FF(teil), e, false);
/* Beim Lesen bleibt es streng: dort steht das Wort im Text */
for(const [teil, e] of [["Wie nennt man die ganz kleinen Plastikstücke", "Fleiks"], ["What does «C U L8R» mean", "si ju leiter"], ["How long can a cheetah", "thörti"]]){
  n++; const f = FF(teil), r = P.kurz(e, f.q.loesung, f.q.frage, {sprache:f.sp, text:textVon(f.t)});
  if(r.ok){ fehler++; console.log(`✗ ohne hoeren:true richtig: «${e}»`); }
}

console.log(`\n${fragen.length} Kurzantwort-Fragen · ${n} Prüfungen · ${fehler ? fehler + " Fehler" : "alles korrekt ✓"}`);
process.exitCode = fehler ? 1 : 0;
