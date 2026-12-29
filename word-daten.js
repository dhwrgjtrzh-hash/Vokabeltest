/* =====================================================================
   Word-Übungsraum (Medien und Informatik) – Inhalte (29.12.2026)
   Hier stehen alle Texte, die man ohne Programmierkenntnisse anpassen kann:
   die Etappen, die Projekte aus dem Schulalltag, die Hilfe-Schritte, die Tipps und «Nachschlagen».
   Aufbau eines Auftrags und der Hilfe-Schritte: siehe oben in uebungsraum.js.
   «Tippe auf …» = mit der Maus oder dem Finger, «Schreibe …» = mit der Tastatur.
   ===================================================================== */
(function(){
  'use strict';
  const W = window.WORD = window.WORD || {};

  /* ---------- Schriften, Seitenränder, Formatvorlagen, Tabellen ---------- */
  W.SCHRIFTEN = {
    'Arial':'Arial, Helvetica, sans-serif',
    'Calibri':'Calibri, Carlito, "Segoe UI", Arial, sans-serif',
    'Calibri Light':'"Calibri Light", Calibri, Carlito, "Segoe UI Light", "Segoe UI", Arial, sans-serif',
    'Century Gothic':'"Century Gothic", "Avenir Next", Avenir, "Trebuchet MS", sans-serif',
    'Comic Sans MS':'"Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive',
    'Georgia':'Georgia, "Times New Roman", serif',
    'Impact':'Impact, "Arial Black", "Arial Narrow Bold", sans-serif',
    'Segoe UI':'"Segoe UI", system-ui, -apple-system, Arial, sans-serif',
    'Times New Roman':'"Times New Roman", Times, serif',
    'Trebuchet MS':'"Trebuchet MS", "Segoe UI", sans-serif',
    'Verdana':'Verdana, Geneva, sans-serif'
  };
  W.SCHRIFTLISTE = Object.keys(W.SCHRIFTEN);
  W.GRADE = [8, 9, 10, 10.5, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72];
  /* Seitenränder wie in Word (o, u, l, r in Punkten; cm = Anzeige: oben, unten, seitlich) */
  W.RAENDER = {
    normal:{ name:'Normal', cm:['2,5', '2', '2,5'], o:70.9, u:56.7, l:70.9, r:70.9 },
    schmal:{ name:'Schmal', cm:['1,27', '1,27', '1,27'], o:36, u:36, l:36, r:36 },
    mittel:{ name:'Mittel', cm:['2,54', '2,54', '1,91'], o:72, u:72, l:54, r:54 },
    breit:{ name:'Breit', cm:['2,54', '2,54', '5,08'], o:72, u:72, l:144, r:144 }
  };
  W.VORLAGEN = [
    { id:'', kurz:'Standard', name:'Standard' },
    { id:'fv-u1', kurz:'Eins', name:'Überschrift 1' },
    { id:'fv-u2', kurz:'Zwei', name:'Überschrift 2' },
    { id:'fv-titel', kurz:'Titel', name:'Titel' },
    { id:'fv-unter', kurz:'Untertitel', name:'Untertitel' }
  ];
  /* kopf = Farbe der ersten Zeile, band = jede zweite Zeile, linie = Rahmen */
  W.TABVORLAGEN = [
    { id:'raster', kurz:'Raster', name:'Tabellenraster', kopf:null, band:null, linie:'000000' },
    { id:'hell', kurz:'Grau', name:'Gitternetztabelle, grau', kopf:'D9D9D9', band:'F2F2F2', linie:'7F7F7F' },
    { id:'blau', kurz:'Blau', name:'Gitternetztabelle, blau', kopf:'4472C4', band:'D9E2F3', linie:'8EAADB' },
    { id:'orange', kurz:'Orange', name:'Gitternetztabelle, orange', kopf:'ED7D31', band:'FBE4D5', linie:'F4B083' },
    { id:'gold', kurz:'Gold', name:'Gitternetztabelle, gold', kopf:'FFC000', band:'FFF2CC', linie:'FFD966' },
    { id:'gruen', kurz:'Grün', name:'Gitternetztabelle, grün', kopf:'70AD47', band:'E2EFD9', linie:'A8D08D' }
  ];
  W.SYMBOLE = ['☐', '☑', '✓', '✗', '★', '☆', '♥', '♦', '♫', '☺', '☀', '☎', '✉', '✂', '→', '←', '↑', '↓', '⇒', '•', '…', '«', '»', '–', '°', '½', '¼', '¾', '²', '³', '€', '£', '$', '©', '±', '×', '÷', '≈', '≤', '≥', 'à', 'é', 'è', 'ç', 'ñ'];

  /* ---------- Bausteine für die Hilfe ---------- */
  const schreib = (z, t, bis, vor) => ({ z, t, bis, vor });
  /* hin = irgendwo in den Absatz, hinEnde / hinAnfang = genau ans Ende / an den Anfang (sonst zerteilt die Eingabetaste den Satz) */
  const hin = (n, t) => ({ z:'abs:' + n, t, bis:H => H.schreibmarkeIn(n) });
  const hinEnde = (n, t) => ({ z:'schluss:' + n, t, bis:H => H.amEndeVon(n) });
  const hinAnfang = (n, t) => ({ z:'anfang:' + n, t, bis:H => H.amAnfangVon(n) });
  const hinAnfangOhne = { z:'anfang:ohne', t:'Tippe ganz an den Anfang von diesem Absatz.', bis:H => H.gibt('neu') || H.amAnfangVon('ohne') };
  const leereZeile = (z, t) => ({ z:z || 'ende', t:t || 'Drücke die Eingabetaste ↵, damit eine neue, leere Zeile kommt.', bis:H => H.block() && !H.block().t });
  const markTitel = { z:'abs:0', t:'Markiere den ganzen Titel: Tippe dreimal schnell darauf. Er wird blau.', bis:H => H.wahlIn(0) };
  const mark = { vor:H => H.markiert() };
  const mitMarke = (z, t) => Object.assign({ z, t }, mark);
  const inTab = t => ({ z:'tabelle', t:t || 'Tippe in die Tabelle.', bis:H => H.inTabelle() });
  const feld = (z, s, t) => ({ z:'feld:' + z + ',' + s, t, bis:H => { const f = H.zelleJetzt(); return !!f && f.z === z && f.s === s; } });
  const tabVor = { vor:H => H.inTabelle() };
  const tab = (z, t) => Object.assign({ z, t }, tabVor);
  const bildWahl = { z:'bild', t:'Tippe auf das Bild. Rundherum erscheinen kleine Punkte.', bis:H => H.bildGewaehlt() };
  const bild = (z, t) => ({ z, t, vor:H => H.bildGewaehlt() });
  const ans = t => ({ z:'ende', t:t || 'Tippe unten ans Ende von deinem Text.', bis:H => H.amEnde() });
  const PIKTO = [ { z:'einfuegen:piktogramme', t:'Tippe auf «Piktogramme».' }, { z:'@dialog:.pk-raster', t:'Links wählst du ein Thema. Tippe dann auf ein Bild, das passt.' }, { z:'@dialog:[data-d="ok"]', t:'Tippe auf «Einfügen».' } ];
  const LADEN = [ { z:'@datei', t:'Tippe ganz oben links auf «Datei».' }, { z:'@seite:laden', t:'Tippe auf «Als Word-Datei herunterladen».' } ];
  const laden = (text) => ({ id:'laden', text:text || 'Speichere dein Dokument als Word-Datei.', wie:'Datei → Herunterladen. Die Datei landet im Ordner «Downloads». Du kannst sie im echten Word öffnen und ausdrucken.', hilfe:LADEN, test:H => H.flag('heruntergeladen') });
  const kopfzeileMarkieren = [ { z:'tabzeile', t:'Tippe in ein Feld der obersten Zeile.', bis:H => (H.zelleJetzt() || {}).z === 0 }, tab('tabellenlayout:auswaehlen', 'Tippe auf «Auswählen».'), { z:'@menue:zeile', t:'Tippe auf «Zeile auswählen».', bis:H => H.zellen() > 1 } ];
  const zellenWahl = { vor:H => H.zellen() > 1 };
  const anfang = (H, n) => H.voll[n || 0] ? H.voll[n || 0].t : '';
  const laeufe = (H, n) => H.lauf.filter(l => H.voll[n] && l.p === H.voll[n].el);
  const titelForm = (H, re) => H.voll.some(a => a.fv === 'fv-titel' && (!re || re.test(a.t)));
  const T0 = H => H.tabellen[0] || { zeilen:0, spalten:0, voll:0, farben:0, gefaerbt:0, kopf:[], kopfFarben:0, kopfFett:0, spalteVoll:() => 0, text:'', mitte:0 };
  const irgendTab = (H, fn) => H.tabellen.some(fn);

  /* =====================================================================
     ETAPPEN – ein gemeinsames Dokument: «Mein schönster Ausflug»
     ===================================================================== */
  W.ETAPPEN = [
    { id:'schreiben', titel:'Schreiben', ein:'Du schreibst einen kurzen Bericht über einen Ausflug. Er wird in jeder Etappe schöner.', auftraege:[
      { id:'titel', text:'Schreibe einen Titel.', wie:'Tippe auf das weisse Blatt und schreibe zum Beispiel: Mein schönster Ausflug',
        hilfe:[ { z:'text', t:'Tippe oben auf das weisse Blatt.', bis:H => H.imText() }, schreib('text', 'Schreibe jetzt mit der Tastatur: Mein schönster Ausflug', H => anfang(H).length >= 5) ],
        test:H => anfang(H).length >= 5 },
      { id:'absatz', text:'Schreibe darunter drei Sätze.', wie:'Drücke die Eingabetaste ↵. So beginnt eine neue Zeile. Erzähle: Wohin ging der Ausflug? Wer war dabei? Wie seid ihr gereist?',
        bsp:'Im Sommer waren wir im Tierpark. Wir fuhren mit dem Zug und wanderten danach durch den Wald. Am besten gefielen mir die Luchse.',
        hilfe:[ hinEnde(0, 'Tippe ans Ende von deinem Titel.'), schreib('text', 'Drücke die Eingabetaste ↵ und schreibe drei Sätze über deinen Ausflug.', H => H.voll.length >= 2 && H.woerter >= 20) ],
        test:H => H.voll.length >= 2 && H.woerter >= 20 },
      { id:'zwei', text:'Schreibe noch einen Absatz.', wie:'Drücke wieder die Eingabetaste ↵. Erzähle in mindestens drei Sätzen, was du erlebt hast. Schreibe weiter, ohne am Ende der Zeile Enter zu drücken. Word macht die neue Zeile selbst.',
        hilfe:[ ans(), schreib('ende', 'Drücke die Eingabetaste ↵ und schreibe mindestens drei Sätze.', H => H.voll.length >= 3 && H.woerter >= 45) ],
        test:H => H.voll.length >= 3 && H.woerter >= 45 },
      { id:'zurueck', text:'Mache etwas rückgängig.', wie:'Schreibe irgendwo ein lustiges Wort. Nimm es dann mit dem Pfeil ↶ oben links zurück (oder mit Strg + Z).',
        hilfe:[ ans(), { z:'ende', t:'Schreibe hier irgendein lustiges Wort. Dann tippe auf «Weiter».', weiter:true }, { z:'@rueck', t:'Tippe oben links auf den Pfeil ↶. Das Wort verschwindet wieder.', bis:H => H.flag('zurueck') } ],
        test:H => H.flag('zurueck') },
      { id:'verschieben', profi:true, text:'Verschiebe einen Satz an eine andere Stelle.', wie:'Markiere den Satz mit gedrückter Maustaste. Drücke Strg + X (ausschneiden). Tippe an die neue Stelle und drücke Strg + V (einfügen).',
        hilfe:[ { z:'text', t:'Markiere einen Satz: Fahre mit gedrückter Maustaste darüber.', bis:H => H.markiert() || H.flag('kopiert') }, { z:'start:ausschneiden', t:'Drücke Strg + X oder tippe auf die Schere.', bis:H => H.flag('kopiert') }, { z:'text', t:'Tippe an die neue Stelle und drücke Strg + V.', bis:H => H.flag('eingefuegt') } ],
        test:H => H.flag('kopiert') && H.flag('eingefuegt') }
    ], tipp:'Nach Punkt und Komma kommt immer ein Leerschlag, davor keiner.' },

    { id:'zeichen', titel:'Text gestalten', auftraege:[
      { id:'fett', text:'Mache ein wichtiges Wort fett.', wie:'Markiere das Wort (zweimal schnell darauf tippen). Dann Start → F (Fett).',
        hilfe:[ { z:'text', t:'Tippe zweimal schnell auf ein wichtiges Wort im Text. Es wird blau.', bis:H => H.markiert() }, mitMarke('start:fett', 'Tippe auf das F. Das heisst «Fett».') ],
        test:H => H.lauf.some(l => l.fett && !l.fv && !l.inTab) },
      { id:'grad', text:'Mache den Titel grösser: Schriftgrad 28.', wie:'Markiere den ganzen Titel (dreimal schnell darauf tippen). Dann Start → Schriftgrad (die Zahl) → 28.',
        hilfe:[ markTitel, mitMarke('start:schriftgrad', 'Wähle hier die Zahl 28.') ],
        test:H => laeufe(H, 0).some(l => l.gr >= 24) },
      { id:'farbe', text:'Gib dem Titel eine Farbe.', wie:'Markiere den Titel. Dann Start → beim A mit dem Farbstreifen auf den kleinen Pfeil ▾ → Farbe wählen.',
        hilfe:[ markTitel, mitMarke('start:schriftfarbeMenu', 'Tippe beim A mit dem Farbstreifen auf den kleinen Pfeil ▾.'), { z:'@menue', t:'Wähle eine Farbe, die man gut lesen kann.' } ],
        test:H => laeufe(H, 0).some(l => l.farbe) },
      { id:'schrift', text:'Gib dem Titel eine andere Schriftart.', wie:'Markiere den Titel. Dann Start → Schriftart (das Feld mit dem Namen der Schrift).',
        hilfe:[ markTitel, mitMarke('start:schriftart', 'Wähle hier eine andere Schrift, zum Beispiel Georgia.') ],
        test:H => laeufe(H, 0).some(l => l.font && !/^(calibri|carlito)$/i.test(l.font)) },
      { id:'marker', text:'Hebe eine wichtige Stelle hervor, wie mit einem Leuchtstift.', wie:'Markiere die Stelle. Dann Start → Texthervorhebungsfarbe (der Stift mit dem gelben Streifen).',
        hilfe:[ { z:'text', t:'Markiere ein paar Wörter: Fahre mit gedrückter Maustaste darüber.', bis:H => H.markiert() }, mitMarke('start:marker', 'Tippe auf den Leuchtstift.') ],
        test:H => H.lauf.some(l => l.marker) },
      { id:'loeschen', profi:true, text:'Lösche eine Formatierung wieder.', wie:'Markiere die hervorgehobene Stelle. Dann Start → Alle Formatierungen löschen (A mit dem roten Kreuz).',
        hilfe:[ { z:'text', t:'Markiere eine Stelle, die du gestaltet hast.', bis:H => H.markiert() }, mitMarke('start:formatWeg', 'Tippe auf «Alle Formatierungen löschen».') ], test:H => H.flag('formatWeg') },
      { id:'tasten', profi:true, text:'Formatiere ein Wort nur mit der Tastatur.', wie:'Stelle die Schreibmarke vor ein Wort. Halte Umschalt gedrückt und drücke die Pfeiltaste →, bis das Wort blau ist. Dann Strg + Umschalt + K (kursiv).',
        hilfe:[ { z:'text', t:'Tippe direkt vor ein Wort. Halte die Umschalttaste und drücke →, bis das Wort blau ist.', bis:H => H.markiert() }, { z:'text', t:'Drücke zusammen: Strg + Umschalt + K. Das Wort wird kursiv.', bis:H => H.flag('tastenFormat') } ], test:H => H.flag('tastenFormat') }
    ], tipp:'Weniger ist mehr: Zwei Schriftarten und zwei Farben reichen für ein Dokument.' },

    { id:'absatz', titel:'Absätze', auftraege:[
      { id:'zentriert', text:'Zentriere den Titel.', wie:'Tippe in den Titel. Dann Start → Zentriert.',
        hilfe:[ hin(0, 'Tippe in den Titel.'), { z:'start:zentriert', t:'Tippe auf «Zentriert».' } ], test:H => H.voll[0] && H.voll[0].ausr === 'center' },
      { id:'abstand', text:'Mache mehr Platz zwischen den Zeilen: Zeilenabstand 1.5.', wie:'Markiere alles mit Strg + A. Dann Start → Zeilenabstand → 1.5.',
        hilfe:[ { z:'text', t:'Drücke Strg + A. Dann ist der ganze Text blau.', bis:H => H.absGewaehlt() >= 3 }, mitMarke('start:zeilenabstand', 'Tippe auf «Zeilenabstand».'), { z:'@menue:1.5', t:'Tippe auf 1.5.' } ],
        test:H => H.voll.filter(a => +a.za >= 1.5).length >= 2 },
      { id:'datum', text:'Schreibe unten das Datum, ganz rechts.', wie:'Neue Zeile am Schluss. Einfügen → Datum und Uhrzeit → Datum wählen. Dann Start → Rechtsbündig.',
        hilfe:[ ans('Tippe ans Ende von deinem Text.'), leereZeile(), { z:'einfuegen:datum', t:'Tippe auf «Datum und Uhrzeit».' }, { z:'@dialog:.w-daten', t:'Tippe auf das Datum, das dir gefällt.' }, { z:'start:rechts', t:'Tippe auf «Rechtsbündig».' } ],
        test:H => H.flag('datum') && H.voll.some(a => a.ausr === 'right') },
      { id:'block', text:'Stelle einen langen Absatz auf Blocksatz.', wie:'Tippe in den Absatz. Dann Start → Blocksatz. Jetzt sind beide Ränder gerade, wie in einem Buch.',
        hilfe:[ { z:'text', t:'Tippe in deinen längsten Absatz.', bis:H => H.block() && H.block().t.length > 60 }, { z:'start:blocksatz', t:'Tippe auf «Blocksatz».' } ], test:H => H.voll.some(a => a.ausr === 'justify') },
      { id:'links', profi:true, text:'Vergleiche: Wie liest sich dein Text am besten?', wie:'Probiere bei einem Absatz Linksbündig, Zentriert und Blocksatz aus. Entscheide dich und stelle alle langen Absätze gleich ein.', knopf:'Entschieden', hilfe:[ { z:'text', t:'Tippe in einen langen Absatz.', bis:H => H.block() && H.block().t.length > 60 }, { z:'start:links', t:'Probiere hier die vier Knöpfe nebeneinander aus.' } ] }
    ], tipp:'Zentriert ist gut für Titel. Lange Texte liest man linksbündig oder im Blocksatz besser.' },

    { id:'vorlagen', titel:'Formatvorlagen', ein:'Mit Formatvorlagen sehen alle Überschriften gleich aus. So arbeiten Profis.', auftraege:[
      { id:'titel', text:'Gib dem Titel die Formatvorlage «Titel».', wie:'Tippe in den Titel. Dann Start → Formatvorlagen → Titel.',
        hilfe:[ hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H) },
      { id:'eins', text:'Setze eine Überschrift vor den ersten Absatz.', wie:'Tippe ganz an den Anfang vom ersten Absatz. Schreibe zum Beispiel «Die Reise» und drücke die Eingabetaste ↵. Tippe in die neue Zeile. Dann Start → Überschrift 1.',
        hilfe:[ hinAnfangOhne, schreib('text', 'Schreibe eine kurze Überschrift, zum Beispiel «Die Reise», und drücke die Eingabetaste ↵.', H => H.gibt('neu')), { z:'abs:neu', t:'Tippe jetzt in deine neue Überschrift.', bis:H => H.schreibmarkeIn('neu') }, { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' } ],
        test:H => H.vorlage('fv-u1') >= 1 },
      { id:'zwei', text:'Setze eine zweite Überschrift vor den nächsten Absatz.', wie:'Genau gleich: Überschrift schreiben, Eingabetaste ↵, in die Zeile tippen, «Überschrift 1». Zum Beispiel: «Das habe ich erlebt».',
        hilfe:[ hinAnfangOhne, schreib('text', 'Schreibe eine kurze Überschrift, zum Beispiel «Das habe ich erlebt», und drücke die Eingabetaste ↵.', H => H.gibt('neu')), { z:'abs:neu', t:'Tippe jetzt in deine neue Überschrift.', bis:H => H.schreibmarkeIn('neu') }, { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' } ],
        test:H => H.vorlage('fv-u1') >= 2 },
      { id:'drei', text:'Schreibe einen neuen Teil mit Überschrift und zwei Sätzen.', wie:'Tippe ans Ende. Schreibe eine Überschrift, zum Beispiel «Mein Tipp für euch», und gib ihr «Überschrift 1». Schreibe darunter zwei Sätze.',
        hilfe:[ ans(), leereZeile(), { z:'start:links', t:'Die neue Zeile steht noch rechts, wie das Datum. Tippe auf «Linksbündig».', bis:H => H.block() && H.block().ausr !== 'right' }, schreib('ende', 'Schreibe eine kurze Überschrift.', H => H.block() && H.block().t.length > 3 && H.block().t.length < 45), { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».', vor:H => H.block() && H.block().t.length < 45 }, schreib('ende', 'Drücke die Eingabetaste ↵ und schreibe zwei Sätze.', H => H.vorlage('fv-u1') >= 3 && H.woerter >= 65) ],
        test:H => H.vorlage('fv-u1') >= 3 && H.woerter >= 65 },
      { id:'unter', profi:true, text:'Setze unter den Titel einen Untertitel.', wie:'Neue Zeile unter dem Titel, zum Beispiel «Ein Bericht vom letzten Sommer». Dann Start → Untertitel.',
        hilfe:[ hinEnde(0, 'Tippe ans Ende vom Titel.'), schreib('text', 'Drücke die Eingabetaste ↵ und schreibe einen Untertitel.', H => H.block() && H.voll[1] && H.block().t === H.voll[1].t && H.block().t.length > 5), { z:'start:vorlageUntertitel', t:'Tippe auf «Untertitel».' } ], test:H => H.vorlage('fv-unter') >= 1 }
    ], tipp:'Im echten Word kann man aus den Überschriften später von selbst ein Inhaltsverzeichnis machen.' },

    { id:'listen', titel:'Listen', auftraege:[
      { id:'punkte', text:'Mache eine Liste: Das war in meinem Rucksack.', wie:'Schreibe am Schluss mindestens vier Dinge untereinander (nach jedem die Eingabetaste ↵). Markiere sie. Dann Start → Aufzählungszeichen.',
        hilfe:[ ans(), schreib('ende', 'Drücke die Eingabetaste ↵. Dann tippe auf «Aufzählungszeichen», bevor du schreibst.', H => H.block() && (!H.block().t || H.block().liste)), { z:'start:aufzaehlung', t:'Tippe auf «Aufzählungszeichen».', bis:H => H.block() && H.block().liste === 'punkt' }, schreib('ende', 'Schreibe vier Dinge aus deinem Rucksack. Nach jedem drückst du die Eingabetaste ↵.', H => H.listen('punkt') >= 4) ],
        test:H => H.listen('punkt') >= 4 },
      { id:'beenden', text:'Beende die Liste und schreibe normal weiter.', wie:'Drücke am Ende der Liste zweimal die Eingabetaste ↵. Der Punkt verschwindet. Schreibe dann einen normalen Satz.',
        hilfe:[ ans('Tippe ans Ende der Liste.'), schreib('ende', 'Drücke zweimal die Eingabetaste ↵. Der Punkt verschwindet.', H => H.block() && !H.block().liste), schreib('ende', 'Schreibe jetzt einen normalen Satz, zum Beispiel: So lief unser Tag ab.', H => H.nachListe('punkt')) ],
        test:H => H.nachListe('punkt') },
      { id:'nummern', text:'Mache eine Liste mit Nummern: So lief der Tag ab.', wie:'Schreibe mindestens vier Schritte in der richtigen Reihenfolge. Start → Nummerierung.',
        bsp:'1. Treffpunkt beim Bahnhof   2. Fahrt mit dem Zug   3. Znüni im Wald   4. Besuch bei den Luchsen',
        hilfe:[ ans(), schreib('ende', 'Drücke die Eingabetaste ↵, damit eine leere Zeile kommt.', H => H.block() && (!H.block().t || H.block().liste === 'nummer')), { z:'start:nummerierung', t:'Tippe auf «Nummerierung».', bis:H => H.block() && H.block().liste === 'nummer' }, schreib('ende', 'Schreibe vier Schritte. Nach jedem drückst du die Eingabetaste ↵.', H => H.listen('nummer') >= 4) ],
        test:H => H.listen('nummer') >= 4 },
      { id:'auto', profi:true, text:'Lass Word eine Liste von selbst machen.', wie:'Beginne eine neue, normale Zeile mit einem Bindestrich und einem Leerschlag: «- ». Word macht daraus sofort eine Liste.',
        hilfe:[ ans(), schreib('ende', 'Drücke die Eingabetaste ↵, bis die Zeile leer ist und keine Nummer hat.', H => H.flag('autoListe') || (H.block() && !H.block().t && !H.block().liste)), schreib('ende', 'Schreibe einen Bindestrich - und dann einen Leerschlag.', H => H.flag('autoListe')) ], test:H => H.flag('autoListe') }
    ], tipp:'Punkte, wenn die Reihenfolge egal ist. Nummern, wenn sie wichtig ist.' },

    { id:'bilder', titel:'Bilder', auftraege:[
      { id:'pikto', text:'Füge ein Bild ein, das zu deinem Ausflug passt.', wie:'Tippe in einen Absatz. Dann Einfügen → Piktogramme. Bild wählen und «Einfügen».',
        hilfe:[ { z:'anfang:lang', t:'Tippe an den Anfang von diesem Absatz. Dort kommt das Bild hin.', bis:H => H.amAnfangVon('lang') }, ...PIKTO ], test:H => H.bilder.length >= 1 },
      { id:'groesse', text:'Mache das Bild grösser oder kleiner.', wie:'Tippe auf das Bild. Ziehe an einem runden Punkt in einer Ecke.',
        hilfe:[ bildWahl, { z:'griff', t:'Halte diesen Punkt gedrückt und ziehe daran.', vor:H => H.bildGewaehlt(), bis:H => H.flag('bildGroesse') } ], test:H => H.flag('bildGroesse') },
      { id:'umbruch', text:'Lass den Text neben dem Bild vorbeifliessen.', wie:'Tippe auf das Bild. Dann Bildformat → Textumbruch → Quadrat.',
        hilfe:[ bildWahl, bild('bildformat:textumbruch', 'Tippe auf «Textumbruch».'), { z:'@menue:quadrat', t:'Tippe auf «Quadrat».' } ], test:H => H.bilder.some(b => b.um === 'quadrat') },
      { id:'platz', text:'Schiebe das Bild an einen anderen Platz.', wie:'Halte das Bild gedrückt und ziehe es zu einem anderen Absatz oder auf die andere Seite.',
        hilfe:[ { z:'bild', t:'Halte das Bild gedrückt und ziehe es an einen anderen Ort. Lass los, wenn der blaue Strich am richtigen Platz ist.', bis:H => H.flag('bildVerschoben') } ], test:H => H.flag('bildVerschoben') },
      { id:'foto', profi:true, text:'Füge ein eigenes Foto von diesem Gerät ein.', wie:'Einfügen → Bilder → Dieses Gerät … Keine Fotos von anderen Personen, ohne zu fragen.',
        hilfe:[ { z:'einfuegen:bilder', t:'Tippe auf «Bilder».' }, { z:'@menue:geraet', t:'Tippe auf «Dieses Gerät …».' }, { t:'Wähle jetzt ein Foto aus und bestätige.', bis:H => H.flag('foto') } ], test:H => H.flag('foto') }
    ], tipp:'Bilder aus dem Internet: Schreibe klein dazu, woher sie sind (Quelle).' },

    { id:'tabelle', titel:'Tabellen', auftraege:[
      { id:'neu', text:'Füge am Schluss eine Tabelle ein: 3 Spalten, 4 Zeilen.', wie:'Tippe ans Ende. Dann Einfügen → Tabelle. Fahre im Gitter auf 3 × 4 und tippe.',
        hilfe:[ ans(), { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue:3x4', t:'Tippe auf dieses Kästchen: 3 Spalten und 4 Zeilen.' } ],
        test:H => irgendTab(H, t => t.spalten === 3 && t.zeilen >= 4) },
      { id:'fuellen', text:'Fülle die Tabelle aus: Was kostete der Ausflug?', wie:'Mit der Taste Tab ⇥ springst du ins nächste Feld. Du darfst auch eigene Zahlen nehmen.',
        werte:[['Was', 'Anzahl', 'Preis'], ['Billett', '2', 'CHF 8.40'], ['Eintritt', '1', 'CHF 6.00'], ['Glace', '1', 'CHF 3.50']],
        hilfe:[ feld(0, 0, 'Tippe ins erste Feld der Tabelle.'), schreib('tabelle', 'Schreibe die Wörter und Zahlen ab, die rechts beim Auftrag stehen. Mit der Taste Tab ⇥ geht es ins nächste Feld.', H => irgendTab(H, t => t.voll >= 12)) ],
        test:H => irgendTab(H, t => t.voll >= 12) },
      { id:'zeile', text:'Füge unten eine neue Zeile dazu und fülle sie aus.', wie:'Tippe in die unterste Zeile. Dann Tabellenlayout → Darunter einfügen. Schreibe zum Beispiel: Postkarte, 2, CHF 2.00',
        hilfe:[ { z:'tabunten', t:'Tippe in die unterste Zeile der Tabelle.', bis:H => (H.zelleJetzt() || {}).letzte }, tab('tabellenlayout:darunter', 'Tippe auf «Darunter einfügen».'), schreib('tabelle', 'Fülle die neue Zeile aus.', H => irgendTab(H, t => t.zeilen >= 5 && t.voll >= 15)) ],
        test:H => irgendTab(H, t => t.zeilen >= 5 && t.voll >= 15) },
      { id:'kopf', text:'Färbe die oberste Zeile.', wie:'Tippe in die oberste Zeile. Tabellenlayout → Auswählen → Zeile auswählen. Dann Tabellenentwurf → Schattierung ▾ → Farbe.',
        hilfe:[ ...kopfzeileMarkieren, Object.assign({ z:'tabellenentwurf:schattierungMenu', t:'Tippe bei «Schattierung» auf den kleinen Pfeil ▾.' }, zellenWahl), { z:'@menue', t:'Wähle eine helle Farbe.' } ],
        test:H => irgendTab(H, t => t.kopfFarben >= Math.min(3, t.spalten)) },
      { id:'breite', text:'Mache die erste Spalte breiter oder schmaler.', wie:'Halte die Linie zwischen zwei Spalten gedrückt und ziehe sie. Oder: Tabellenlayout → Breite.',
        hilfe:[ { z:'tabrand', t:'Halte diese Linie gedrückt und ziehe sie nach links oder rechts.', bis:H => H.flag('spalteBreite') } ], test:H => H.flag('spalteBreite') },
      { id:'vorlage', profi:true, text:'Probiere eine Tabellenformatvorlage aus.', wie:'Tippe in die Tabelle. Dann Tabellenentwurf → eine farbige Vorlage.',
        hilfe:[ inTab(), tab('tabellenentwurf:tabvorlagen', 'Tippe auf eine Vorlage, die dir gefällt.') ], test:H => H.flag('tabvorlage') }
    ], tipp:'In einer Tabelle steht alles schön untereinander. Mit vielen Leerschlägen klappt das nie genau.' },

    { id:'seite', titel:'Seite einrichten', auftraege:[
      { id:'kopf', text:'Schreibe eine Kopfzeile.', wie:'Einfügen → Kopfzeile. Schreibe zum Beispiel «Mein Ausflug». Sie steht oben auf jeder Seite.',
        hilfe:[ { z:'einfuegen:kopfzeile', t:'Tippe auf «Kopfzeile».', bis:H => H.imKopf() === 'kopf' }, { z:'kf', t:'Schreibe hier: Mein Ausflug', bis:H => H.kopf.length >= 4 }, { z:'kopffuss:kfZu', t:'Tippe auf «Kopf- und Fusszeile schliessen».', bis:H => !H.imKopf() } ],
        test:H => H.kopf.length >= 4 && !H.imKopf() },
      { id:'zahl', text:'Füge unten eine Seitenzahl ein.', wie:'Einfügen → Seitenzahl → Seitenende → Mitte.',
        hilfe:[ { z:'einfuegen:seitenzahl', t:'Tippe auf «Seitenzahl».' }, { z:'@menue:unten|c', t:'Tippe bei «Seitenende» auf «Mitte».' } ], test:H => H.nr && H.nr.wo === 'unten' },
      { id:'raender', text:'Mache die Seitenränder schmal.', wie:'Layout → Seitenränder → Schmal. Schau, wie viel Platz es jetzt hat.',
        hilfe:[ { z:'layout:seitenraender', t:'Tippe auf «Seitenränder».' }, { z:'@menue:schmal', t:'Tippe auf «Schmal».' } ], test:H => H.seite.rand === 'schmal' },
      { id:'umbruch', text:'Lass die Tabelle auf einer neuen Seite beginnen.', wie:'Tippe in die Zeile vor der Tabelle, ganz ans Ende. Dann Einfügen → Seitenumbruch.',
        hilfe:[ { z:'vortabelle', t:'Tippe ganz ans Ende von dieser Zeile.', bis:H => H.imText() && !H.inTabelle() }, { z:'einfuegen:seitenumbruch', t:'Tippe auf «Seitenumbruch». Danach siehst du unten «Seite 1 von 2».' } ], test:H => H.flag('seitenumbruch') && H.seiten >= 2 },
      { id:'rahmen', profi:true, text:'Gib der Seite einen farbigen Rahmen.', wie:'Entwurf → Seitenränder → Farbe wählen.', hilfe:[ { z:'entwurf:seitenrahmen', t:'Tippe auf «Seitenränder».' }, { z:'@menue', t:'Wähle eine Farbe für den Rahmen.' } ], test:H => !!H.seite.rahmen }
    ], tipp:'Nie mit vielen leeren Zeilen auf die nächste Seite springen. Dafür gibt es den Seitenumbruch.' },

    { id:'speichern', titel:'Prüfen und speichern', auftraege:[
      { id:'ersetzen', text:'Ersetze ein Wort im ganzen Text auf einmal.', wie:'Start → Ersetzen. Schreibe oben ein Wort, das oft vorkommt (zum Beispiel «dann»), und unten ein anderes (zum Beispiel «danach»). Dann «Alle ersetzen».',
        hilfe:[ { z:'start:ersetzen', t:'Tippe auf «Ersetzen».' }, { z:'@dialog', t:'Oben: ein Wort aus deinem Text. Unten: das neue Wort. Dann tippe auf «Alle ersetzen».', bis:H => H.flag('ersetzt') } ], test:H => H.flag('ersetzt') },
      { id:'lesen', text:'Lies deinen Text genau durch und verbessere Fehler.', wie:'Ist ein Wort rot unterstrichen? Dann prüfe es. Rechtsklick darauf zeigt Vorschläge (auf dem Tablet gedrückt halten). Achtung: Word findet nicht alle Fehler.', knopf:'Geprüft',
        hilfe:[ { z:'text', t:'Lies jeden Satz langsam. Rot unterstrichene Wörter: Rechtsklick (oder gedrückt halten) und Vorschlag wählen.', weiter:true } ] },
      laden(),
      { id:'oeffnen', text:'Öffne die Datei im echten Word.', wie:'Tippe auf die heruntergeladene Datei. Steht oben ein gelber Balken «Geschützte Ansicht»? Dann tippe auf «Bearbeitung aktivieren». Speichere sie danach mit Datei → Speichern unter in deinem Ordner.', knopf:'Geschafft' }
    ], tipp:'Gib deinen Dateien Namen, die du wiederfindest: «Bericht Ausflug» ist besser als «Dokument 1».' }
  ];

  /* Genau ein Wort markiert (nicht die ganze Regel) */
  const einWort = H => H.markiert() && H.markText().length < 25 && !/\s\S+\s/.test(H.markText());
  /* Regeln, in denen ein Wort fett und farbig ist, der Rest aber nicht */
  const schluesselWoerter = H => { const M = new Map(); H.lauf.forEach(l => { if (!l.p || !l.p.dataset.liste || !/\S/.test(l.t || '')) return; const m = M.get(l.p) || {}; m[l.fett && l.farbe ? 'ja' : 'nein'] = true; M.set(l.p, m); }); return [...M.values()].filter(m => m.ja && m.nein).length; };

  /* =====================================================================
     PROJEKTE – aus dem Schulalltag, jedes mit eigenem Dokument
     ===================================================================== */
  const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
  /* Absatz über seinen Text finden (Stellen verschieben sich, wenn die Kinder etwas ergänzen) */
  const wo = (H, re) => H.voll.findIndex(a => re.test(a.t)), hinZu = (re, t, art) => ({ z:H => (art || 'abs') + ':' + wo(H, re), t, bis:H => { const n = wo(H, re); return n >= 0 && (art === 'schluss' ? H.amEndeVon(n) : art === 'anfang' ? H.amAnfangVon(n) : H.schreibmarkeIn(n)); } });
  /* mehrere Zeilen markieren: die Hand zeigt, wo man beginnt und wo man aufhört */
  const vonBis = (a, z, n, t, fertig) => ({ z:'text', zug:H => ['anfang:' + wo(H, a), 'schluss:' + wo(H, z)], t, bis:H => H.absGewaehlt() >= n || (!!fertig && fertig(H)) });
  const REZEPT = ['Omeletten', 'Zutaten für 4 Personen', '200 g Mehl', '1/2 Teelöffel Salz', '4 dl Milch', '4 Eier', 'etwas Butter', 'So geht es', 'Mische das Mehl und das Salz in einer Schüssel.', 'Verrühre die Milch und die Eier in einem Krug.', 'Giesse alles langsam zum Mehl. Rühre, bis der Teig glatt ist.', 'Lass den Teig 30 Minuten stehen.', 'Erhitze wenig Butter in der Bratpfanne. Vorsicht, die Pfanne ist heiss!', 'Giesse etwas Teig in die Pfanne. Backe die Omelette auf beiden Seiten goldgelb.'];
  const FEHLER = [['Schulhauss', 'Schulhaus'], ['Rucksak', 'Rucksack'], ['Haltestele', 'Haltestelle'], ['Schlitschuhe', 'Schlittschuhe'], ['schwirig', 'schwierig'], ['pletzlich', 'plötzlich'], ['Kartofelsuppe', 'Kartoffelsuppe'], ['Nachmitag', 'Nachmittag'], ['lusdig', 'lustig'], ['Heimfart', 'Heimfahrt'], ['zufriden', 'zufrieden'], ['nechstes', 'nächstes']];
  const mitFehlern = t => t.replace(/\{(\w+)\}/g, (m, w) => { const f = FEHLER.find(x => x[0] === w), a = { Schulhauss:'Schulhaus|Schulhausen', Rucksak:'Rucksack|Rucksäcke', Haltestele:'Haltestelle|Haltestellen', Schlitschuhe:'Schlittschuhe|Schlittschuh', schwirig:'schwierig|schwirrig', pletzlich:'plötzlich|plätzlich', Kartofelsuppe:'Kartoffelsuppe|Kartoffelsuppen', Nachmitag:'Nachmittag|Nachmittage', lusdig:'lustig|lästig', Heimfart:'Heimfahrt|Heimfahrten', zufriden:'zufrieden|zufriedene', nechstes:'nächstes|nächster' }[w]; return `<span class="rf" data-v="${a || f[1]}">${w}</span>`; });

  W.PROJEKTE = [
    { id:'stundenplan', titel:'Mein Stundenplan', icon:'📅', kurz:'Querformat, Tabelle, Farben für jedes Fach', text:'Du gestaltest deinen eigenen Stundenplan. Hol zuerst deinen richtigen Stundenplan, damit alles stimmt.', auftraege:[
      { id:'quer', text:'Drehe das Blatt ins Querformat.', wie:'Layout → Ausrichtung → Querformat.', hilfe:[ { z:'layout:ausrichtung', t:'Tippe auf «Ausrichtung».' }, { z:'@menue:quer', t:'Tippe auf «Querformat».' } ], test:H => H.seite.quer },
      { id:'titel', text:'Schreibe den Titel «Mein Stundenplan».', wie:'Schreibe ihn oben aufs Blatt. Dann Start → Formatvorlagen → Titel.', hilfe:[ schreib('text', 'Tippe aufs Blatt und schreibe: Mein Stundenplan', H => /stundenplan/i.test(H.text)), hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H, /stundenplan/i) },
      { id:'tabelle', text:'Füge darunter eine Tabelle ein: 6 Spalten, 8 Zeilen.', wie:'Eine Spalte für die Zeit und fünf für die Tage. Neue Zeile, dann Einfügen → Tabelle → 6 × 8.',
        hilfe:[ ans('Tippe ans Ende vom Titel.'), schreib('ende', 'Drücke die Eingabetaste ↵, damit eine neue Zeile kommt.', H => H.block() && !H.block().t), { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue:6x8', t:'Tippe auf dieses Kästchen: 6 Spalten, 8 Zeilen.' } ], test:H => irgendTab(H, t => t.spalten === 6 && t.zeilen >= 7) },
      { id:'tage', text:'Schreibe oben hin: Zeit und die fünf Wochentage.', wie:'Oberste Zeile: Zeit, Montag, Dienstag, Mittwoch, Donnerstag, Freitag. Mit Tab ⇥ geht es ins nächste Feld.',
        hilfe:[ feld(0, 0, 'Tippe ins erste Feld oben links.'), schreib('tabzeile', 'Schreibe: Zeit. Drücke Tab ⇥ und schreibe Montag, dann Dienstag und so weiter bis Freitag.', H => TAGE.every(d => T0(H).kopf.join(' ').includes(d))) ], test:H => TAGE.every(d => T0(H).kopf.join(' ').includes(d)) },
      { id:'zeiten', text:'Schreibe links die Zeiten hin.', wie:'Schau auf deinem richtigen Stundenplan nach. Du brauchst auch eine Zeile für den Mittag.', bsp:'Zum Beispiel: 8.20–9.05',
        hilfe:[ feld(1, 0, 'Tippe ins Feld unter «Zeit».'), schreib('tabelle', 'Schreibe die erste Zeit. Mit der Pfeiltaste ↓ kommst du ins Feld darunter. Fülle die ganze linke Spalte.', H => T0(H).spalteVoll(0) >= 6) ], test:H => T0(H).spalteVoll(0) >= 6 },
      { id:'faecher', text:'Trage alle Fächer ein.', wie:'Schreibe in jedes Feld das Fach. Freie Nachmittage lässt du leer. Tipp: Ein Fach kopieren mit Strg + C und einfügen mit Strg + V geht schneller.',
        hilfe:[ feld(1, 1, 'Tippe ins Feld unter «Montag».'), schreib('tabelle', 'Trage deine Fächer ein, ein Feld nach dem anderen.', H => T0(H).voll >= 30) ], test:H => T0(H).voll >= 30 },
      { id:'mittag', text:'Verbinde die Felder in der Mittagszeile zu einem grossen Feld.', wie:'Markiere die Felder in der Mittagszeile (vom Montag bis zum Freitag ziehen). Dann Tabellenlayout → Zellen verbinden. Schreibe «Mittag» hinein.',
        hilfe:[ { z:'tabelle', t:'Drücke in der Mittagszeile ins Feld vom Montag und ziehe bis zum Freitag. Alle Felder werden blau.', bis:H => H.zellen() > 2 || T0(H).verbunden }, Object.assign({ z:'tabellenlayout:verbinden', t:'Tippe auf «Zellen verbinden».', bis:H => T0(H).verbunden }), schreib('tabelle', 'Schreibe in das grosse Feld: Mittag', H => T0(H).verbunden && /mittag|pause|znüni/i.test(T0(H).text)) ], test:H => T0(H).verbunden && /mittag|pause/i.test(T0(H).text) },
      { id:'kopf', text:'Mache die Zeile mit den Wochentagen farbig und fett.', wie:'Tippe in die oberste Zeile. Tabellenlayout → Auswählen → Zeile. Dann Tabellenentwurf → Schattierung und Start → F.',
        hilfe:[ ...kopfzeileMarkieren, Object.assign({ z:'tabellenentwurf:schattierungMenu', t:'Tippe bei «Schattierung» auf den kleinen Pfeil ▾.' }, zellenWahl), { z:'@menue', t:'Wähle eine Farbe.' }, Object.assign({ z:'start:fett', t:'Die Zeile ist noch markiert. Tippe jetzt auf das F (Fett).' }, zellenWahl) ], test:H => T0(H).kopfFarben >= 5 && T0(H).kopfFett >= 5 },
      { id:'farben', text:'Gib jedem Fach eine eigene Farbe.', wie:'Tippe in ein Feld, dann Tabellenentwurf → Schattierung ▾. Gleiches Fach = gleiche Farbe. Brauche mindestens vier Farben.',
        hilfe:[ inTab('Tippe in ein Feld mit einem Fach.'), tab('tabellenentwurf:schattierungMenu', 'Tippe bei «Schattierung» auf den kleinen Pfeil ▾.'), { z:'@menue', t:'Wähle eine helle Farbe für dieses Fach.' }, schreib('tabelle', 'Mache das bei allen Fächern. Für die gleiche Farbe reicht ein Tipp auf den Farbeimer.', H => T0(H).farben >= 5) ], test:H => T0(H).farben >= 5 && T0(H).gefaerbt >= 18 },
      { id:'mitte', text:'Setze den Text in allen Feldern in die Mitte.', wie:'Tabellenlayout → Auswählen → Tabelle auswählen. Dann bei «Ausrichtung» das Feld in der Mitte.',
        hilfe:[ inTab(), tab('tabellenlayout:auswaehlen', 'Tippe auf «Auswählen».'), { z:'@menue:tabelle', t:'Tippe auf «Tabelle auswählen».', bis:H => H.zellen() > 20 }, Object.assign({ z:'tabellenlayout:zellAusrichtung', t:'Tippe auf das Kästchen genau in der Mitte.' }, zellenWahl) ], test:H => T0(H).mitte >= 24 },
      { id:'hoehe', text:'Mache alle Zeilen gleich hoch: 1.2 cm.', wie:'Tabelle auswählen. Dann Tabellenlayout → Höhe: 1.2 eingeben und die Eingabetaste ↵ drücken.',
        hilfe:[ inTab(), tab('tabellenlayout:auswaehlen', 'Tippe auf «Auswählen».'), { z:'@menue:tabelle', t:'Tippe auf «Tabelle auswählen».', bis:H => H.zellen() > 20 }, Object.assign({ z:'tabellenlayout:zellHoehe', t:'Schreibe hier 1.2 und drücke die Eingabetaste ↵.', bis:H => H.flag('zeilenHoehe') }, zellenWahl) ], test:H => H.flag('zeilenHoehe') },
      laden('Speichere deinen Stundenplan als Word-Datei.'),
      { id:'bild', profi:true, text:'Setze neben den Titel ein passendes Bild.', wie:'Ans Ende vom Titel tippen, dann Einfügen → Piktogramme.', hilfe:[ hinEnde(0, 'Tippe ans Ende vom Titel.'), ...PIKTO ], test:H => H.bilder.length >= 1 },
      { id:'freizeit', profi:true, text:'Mache eine zweite Tabelle: Meine Freizeit-Woche.', wie:'Unter dem Stundenplan: Überschrift schreiben, dann eine Tabelle mit Training, Musikstunde, Ämtli, Hausaufgaben.', hilfe:[ ans('Tippe unter die Tabelle.'), schreib('ende', 'Schreibe eine Überschrift, zum Beispiel: Meine Freizeit-Woche', H => H.block() && H.block().t.length > 5 && !H.inTabelle()), leereZeile(), { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue', t:'Wähle selbst, wie gross die Tabelle sein soll.' }, { z:'tabelle', t:'Fülle die Tabelle aus.', bis:H => H.tabellen.length >= 2 && H.tabellen[H.tabellen.length - 1].voll >= 8 } ], test:H => H.tabellen.length >= 2 && H.tabellen[1].voll >= 8 }
    ], ideen:['Trage bei jedem Fach das Zimmer ein.', 'Drucke den Stundenplan im echten Word aus und hänge ihn zu Hause auf.', 'Mache eine Version in Schwarz-Weiss, die man selbst anmalen kann.'] },

    { id:'einladung', titel:'Einladung zum Klassenfest', icon:'🎉', kurz:'Grosser Titel, Bild, Rahmen, wichtige Angaben', text:'Gestalte eine Einladung an die Eltern. Sie sollen auf einen Blick sehen: Was? Wann? Wo?', auftraege:[
      { id:'titel', text:'Schreibe einen Titel, der auffällt.', wie:'Zum Beispiel «Herzliche Einladung zum Klassenfest». Mache ihn gross (mindestens 28), farbig und zentriert.',
        hilfe:[ schreib('text', 'Tippe aufs Blatt und schreibe deinen Titel.', H => anfang(H).length >= 8), markTitel, mitMarke('start:schriftgrad', 'Wähle hier 28 oder 36.'), mitMarke('start:schriftfarbeMenu', 'Tippe beim A auf den kleinen Pfeil ▾.'), { z:'@menue', t:'Wähle eine Farbe.' }, { z:'start:zentriert', t:'Tippe auf «Zentriert».' } ],
        test:H => H.voll[0] && H.voll[0].t.length >= 8 && H.voll[0].ausr === 'center' && laeufe(H, 0).some(l => l.gr >= 28) && laeufe(H, 0).some(l => l.farbe) },
      { id:'bild', text:'Füge unter dem Titel ein passendes Bild ein, in der Mitte.', wie:'Neue Zeile, Einfügen → Piktogramme. Danach Start → Zentriert.', hilfe:[ hinEnde(0, 'Tippe ans Ende vom Titel.'), schreib('ende', 'Drücke die Eingabetaste ↵.', H => H.block() && !H.block().t), ...PIKTO, { z:'start:zentriert', t:'Tippe auf «Zentriert».' } ], test:H => H.bilder.length >= 1 && H.bilder.some(b => b.mitte) },
      { id:'anrede', text:'Schreibe die Anrede und zwei bis drei Sätze.', wie:'Neue Zeile unter dem Bild. Zuerst Start → Alle Formatierungen löschen, damit die Schrift wieder klein und schwarz ist. Dann: «Liebe Eltern» und darunter, warum ihr das Fest macht und was es gibt.', bsp:'Liebe Eltern\nWir laden Sie herzlich zu unserem Klassenfest ein. Wir zeigen Ihnen, woran wir gearbeitet haben. Danach gibt es feine Sachen zu essen.',
        hilfe:[ ans('Tippe rechts neben das Bild.'), leereZeile(), { z:'start:formatWeg', t:'Tippe auf «Alle Formatierungen löschen». Dann ist die Schrift wieder normal.' }, schreib('ende', 'Schreibe: Liebe Eltern. Drücke ↵ und schreibe zwei bis drei Sätze.', H => /liebe|hallo|guten/i.test(H.text) && H.woerter >= 25) ], test:H => /liebe|hallo|guten/i.test(H.text) && H.woerter >= 25 && H.lauf.some(l => l.gr <= 18) },
      { id:'angaben', text:'Mache eine Tabelle mit Wann, Wo und Mitbringen.', wie:'Einfügen → Tabelle → 2 × 4. Links die Frage, rechts die Antwort.', werte:[['Datum', 'Freitag, 12. März'], ['Zeit', '18.00 bis 20.30 Uhr'], ['Ort', 'Singsaal'], ['Mitbringen', 'Teller, Becher und Besteck']], werteKopf:false,
        hilfe:[ ans(), schreib('ende', 'Drücke die Eingabetaste ↵.', H => H.block() && !H.block().t), { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue:2x4', t:'Tippe auf dieses Kästchen: 2 Spalten, 4 Zeilen.' }, schreib('tabelle', 'Fülle alle acht Felder aus. Tab ⇥ springt ins nächste Feld.', H => irgendTab(H, t => t.voll >= 8)) ], test:H => irgendTab(H, t => t.spalten === 2 && t.voll >= 8) },
      { id:'ohne', text:'Nimm bei der Tabelle den Rahmen weg.', wie:'Tippe in die Tabelle. Tabellenentwurf → Rahmen → Kein Rahmen. So sieht sie eleganter aus.', hilfe:[ inTab(), tab('tabellenentwurf:rahmen', 'Tippe auf «Rahmen».'), { z:'@menue:keine', t:'Tippe auf «Kein Rahmen».' } ], test:H => irgendTab(H, t => t.rahmen === 'keine') },
      { id:'gruss', text:'Schreibe unten einen Gruss.', wie:'Unter der Tabelle: «Wir freuen uns auf Sie!» und in einer neuen Zeile «Die Klasse». Schreibe keine Namen von Kindern.', hilfe:[ ans('Tippe unter die Tabelle.'), schreib('ende', 'Schreibe: Wir freuen uns auf Sie! Drücke die Eingabetaste ↵ und schreibe: Die Klasse', H => /freu/i.test(H.text) && /klasse\s*$/i.test(H.text)) ], test:H => /freu|gr[uü]ss/i.test(H.text) && H.nachTabelle() >= 2 },
      { id:'rahmen', text:'Gib der Seite einen farbigen Rahmen.', wie:'Entwurf → Seitenränder → Farbe wählen.', hilfe:[ { z:'entwurf:seitenrahmen', t:'Tippe auf «Seitenränder».' }, { z:'@menue', t:'Wähle eine Farbe, die zum Titel passt.' } ], test:H => !!H.seite.rahmen },
      { id:'platz', text:'Kontrolliere: Hat alles auf einer Seite Platz und ist gut lesbar?', wie:'Unten links muss «Seite 1 von 1» stehen. Sonst machst du etwas kleiner.', knopf:'Kontrolliert' },
      laden('Speichere die Einladung als Word-Datei.'),
      { id:'talon', profi:true, text:'Mache unten einen Abschnitt zum Abtrennen: Anmeldung.', wie:'Schreibe eine Linie aus Strichen - - - - und darunter «Wir kommen mit ____ Personen».', test:H => /(-\s?){10,}|_{3,}/.test(H.text) }
    ], ideen:['Gestalte die gleiche Einladung für die Grosseltern oder für eine andere Klasse.', 'Schreibe dazu ein Programm: Um welche Zeit passiert was?'] },

    { id:'packliste', titel:'Packliste fürs Klassenlager', icon:'🎒', kurz:'Überschriften, Listen und Kästchen zum Abhaken', text:'Bald geht es ins Lager! Mache eine Packliste, damit niemand etwas vergisst.', auftraege:[
      { id:'titel', text:'Schreibe den Titel «Packliste fürs Klassenlager».', wie:'Schreibe ihn oben hin. Dann Start → Titel.', hilfe:[ schreib('text', 'Tippe aufs Blatt und schreibe: Packliste fürs Klassenlager', H => /packliste/i.test(H.text)), hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H, /packliste/i) },
      { id:'ueber', text:'Schreibe drei Überschriften: Kleider, Waschsachen, Für die Wanderung.', wie:'Jede auf eine eigene Zeile. Markiere alle drei und wähle Start → Überschrift 1.', hilfe:[ ans('Tippe ans Ende vom Titel.'), schreib('ende', 'Drücke ↵. Schreibe: Kleider ↵ Waschsachen ↵ Für die Wanderung', H => H.voll.length >= 4), { z:'text', t:'Markiere die drei Zeilen mit gedrückter Maustaste.', bis:H => H.absGewaehlt() >= 3 || H.vorlage('fv-u1') >= 3 }, mitMarke('start:vorlageEins', 'Tippe auf «Überschrift 1».') ], test:H => H.vorlage('fv-u1') >= 3 },
      { id:'kleider', text:'Schreibe unter «Kleider» eine Liste mit mindestens fünf Dingen.', wie:'Tippe ans Ende von «Kleider», Eingabetaste ↵, Start → Aufzählungszeichen. Schreibe auch, wie viele: «5 Paar Socken».', hilfe:[ hinEnde(1, 'Tippe ans Ende von «Kleider».'), schreib('text', 'Drücke die Eingabetaste ↵.', H => H.block() && !H.block().t), { z:'start:aufzaehlung', t:'Tippe auf «Aufzählungszeichen».', bis:H => H.block() && H.block().liste }, schreib('text', 'Schreibe fünf Dinge. Nach jedem die Eingabetaste ↵.', H => H.listen('punkt') >= 5) ], test:H => H.listen('punkt') >= 5 },
      { id:'rest', text:'Fülle auch die beiden anderen Listen aus.', wie:'Insgesamt mindestens zwölf Dinge. Denk an Zahnbürste, Sonnencreme, Trinkflasche, Regenjacke …', hilfe:[ { z:'text', t:'Tippe ans Ende der nächsten Überschrift, drücke ↵ und mache wieder eine Liste mit Start → Aufzählungszeichen. Insgesamt brauchst du zwölf Dinge.', bis:H => H.listen('punkt') >= 12 } ], test:H => H.listen('punkt') >= 12 && H.gruppen('punkt') >= 3 },
      { id:'kasten', text:'Setze vor die Dinge ein Kästchen ☐ zum Abhaken.', wie:'Tippe vor ein Wort. Einfügen → Symbol → ☐. Dann einen Leerschlag. Mache das bei mindestens fünf Dingen (kopieren geht auch).', hilfe:[ { z:'anfang:kasten', t:'Tippe hier in der Liste ganz an den Anfang, vor das erste Wort.', bis:H => H.amAnfangListe() }, { z:'einfuegen:symbol', t:'Tippe auf «Symbol».' }, { z:'@menue:☐', t:'Tippe auf das leere Kästchen ☐.' }, { z:'text', t:'Mache das bei fünf Dingen. Schneller geht es mit Kopieren: Strg + C und Strg + V.', bis:H => (H.text.match(/☐/g) || []).length >= 5 } ], test:H => (H.text.match(/☐/g) || []).length >= 5 },
      { id:'wichtig', text:'Hebe das Allerwichtigste hervor.', wie:'Was darf man auf keinen Fall vergessen? Markiere es und nimm Start → Texthervorhebungsfarbe.', hilfe:[ { z:'text', t:'Markiere das wichtigste Ding (zweimal schnell darauf tippen).', bis:H => H.markiert() }, mitMarke('start:marker', 'Tippe auf den Leuchtstift.') ], test:H => H.lauf.some(l => l.marker) },
      { id:'nicht', text:'Schreibe eine Überschrift «Bleibt zu Hause» mit mindestens drei Dingen.', wie:'Zum Beispiel: teurer Schmuck, … Überlege dir: Was stört im Lager?', hilfe:[ ans(), schreib('ende', 'Beende die Liste mit zweimal ↵. Schreibe: Bleibt zu Hause', H => /zu ?hause|daheim/i.test(H.text)), { z:'start:vorlageEins', t:'Die Schreibmarke ist in der neuen Zeile. Tippe auf «Überschrift 1».', bis:H => H.vorlage('fv-u1') >= 4 }, schreib('ende', 'Schreibe darunter drei Dinge als Liste.', H => H.listen('punkt') >= 15) ], test:H => H.vorlage('fv-u1') >= 4 && H.listen('punkt') >= 14 },
      { id:'fuss', text:'Schreibe in die Fusszeile: Gepackt am …', wie:'Einfügen → Fusszeile. Dort kann man später das Datum hineinschreiben.', hilfe:[ { z:'einfuegen:fusszeile', t:'Tippe auf «Fusszeile».', bis:H => H.imKopf() === 'fuss' }, { z:'kf', t:'Schreibe hier: Gepackt am ____________', bis:H => H.fuss.length >= 6 }, { z:'kopffuss:kfZu', t:'Tippe auf «Kopf- und Fusszeile schliessen».', bis:H => !H.imKopf() } ], test:H => H.fuss.length >= 6 && !H.imKopf() },
      { id:'bild', text:'Setze rechts neben die erste Liste ein passendes Bild.', wie:'Einfügen → Piktogramme. Danach Bildformat → Textumbruch → Quadrat und Ausrichten → Rechtsbündig.', hilfe:[ hinAnfang(1, 'Tippe an den Anfang von «Kleider».'), ...PIKTO, bild('bildformat:textumbruch', 'Tippe auf «Textumbruch».'), { z:'@menue:quadrat', t:'Tippe auf «Quadrat».' }, bild('bildformat:bildAusrichten', 'Tippe auf «Ausrichten».'), { z:'@menue:r', t:'Tippe auf «Rechtsbündig».' } ], test:H => H.bilder.some(b => b.um && b.seite === 'r') },
      laden('Speichere die Packliste als Word-Datei.')
    ], ideen:['Mache eine zweite Packliste für einen Tag in der Badi oder im Schnee.', 'Schreibe oben hin: Datum, Treffpunkt und Abfahrtszeit.'] },

    { id:'rezept', titel:'Ein Rezept gestalten', icon:'🥞', kurz:'Aus langweiligem Text wird ein Rezept fürs Kochbuch', text:'Alles steht da, aber man findet nichts. Gestalte das Rezept so, dass man es beim Kochen auf einen Blick lesen kann.',
      start:{ html:REZEPT.map(t => `<p>${t}</p>`).join('') }, auftraege:[
      { id:'titel', text:'Gib «Omeletten» die Formatvorlage «Titel».', wie:'Tippe in die oberste Zeile. Dann Start → Titel.', hilfe:[ hinZu(/^omelett/i, 'Tippe in das Wort «Omeletten».'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H) },
      { id:'ueber', text:'Mache «Zutaten für 4 Personen» und «So geht es» zu Überschriften.', wie:'In die Zeile tippen, dann Start → Überschrift 1. Mache das bei beiden.', hilfe:[ hinZu(/^zutaten/i, 'Tippe in die Zeile «Zutaten für 4 Personen».'), { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' }, hinZu(/^so geht/i, 'Tippe in die Zeile «So geht es».'), { z:'start:vorlageEins', t:'Tippe nochmals auf «Überschrift 1».' } ], test:H => H.vorlage('fv-u1') >= 2 },
      { id:'zutaten', text:'Mache aus den fünf Zutaten eine Liste mit Punkten.', wie:'Markiere die Zeilen von «200 g Mehl» bis «etwas Butter». Dann Start → Aufzählungszeichen.', hilfe:[ vonBis(/^200 g/, /^etwas Butter/, 5, 'Markiere die fünf Zutaten: Drücke vor «200 g Mehl», halte gedrückt und ziehe bis hinter «etwas Butter».'), mitMarke('start:aufzaehlung', 'Tippe auf «Aufzählungszeichen».') ], test:H => H.listen('punkt') >= 5 },
      { id:'schritte', text:'Nummeriere die sechs Schritte. Beim Kochen ist die Reihenfolge wichtig.', wie:'Markiere alle Zeilen unter «So geht es». Dann Start → Nummerierung.', hilfe:[ vonBis(/^Mische/, /goldgelb/, 6, 'Markiere die sechs Schritte: Drücke vor «Mische», halte gedrückt und ziehe bis hinter «goldgelb.»'), mitMarke('start:nummerierung', 'Tippe auf «Nummerierung».') ], test:H => H.listen('nummer') >= 6 },
      { id:'bruch', text:'Ersetze «1/2» durch das richtige Zeichen: ½', wie:'Lösche 1/2 mit der Rücktaste ⌫. Dann Einfügen → Symbol → ½.', hilfe:[ { z:H => 'abs:' + wo(H, /Teelöffel/), t:'Tippe hier genau hinter die 2 von «1/2». Drücke dreimal die Rücktaste ⌫, bis «1/2» weg ist.', bis:H => !/1\s?\/\s?2|1\/|\/2/.test(H.text) && !/^1\s*Teel/.test((H.voll[wo(H, /Teelöffel/)] || {}).t) }, { z:'einfuegen:symbol', t:'Tippe auf «Symbol».' }, { z:'@menue:½', t:'Tippe auf ½.' } ], test:H => /½/.test(H.text) && !/1\/2/.test(H.text) },
      { id:'tabelle', text:'Setze unter den Titel eine kleine Tabelle: Menge, Zeit und Geräte.', wie:'Ans Ende vom Titel tippen, ↵, dann Einfügen → Tabelle → 2 × 3. Links steht, worum es geht. Rechts steht die Angabe.', werte:[['Menge', '4 Personen'], ['Zeit', '1 Stunde'], ['Geräte', 'Schüssel, Krug, Schwingbesen, Bratpfanne']], werteKopf:false, hilfe:[ hinZu(/^omelett/i, 'Tippe ans Ende vom Titel.', 'schluss'), { z:'text', t:'Drücke die Eingabetaste ↵, damit eine leere Zeile kommt.', bis:H => H.block() && !H.block().t }, { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue:2x3', t:'Tippe auf dieses Kästchen: 2 Spalten, 3 Zeilen.' }, schreib('tabelle', 'Fülle alle sechs Felder aus. Tab ⇥ springt ins nächste Feld.', H => irgendTab(H, t => t.voll >= 6)) ], test:H => irgendTab(H, t => t.spalten === 2 && t.voll >= 6) },
      { id:'bild', text:'Setze rechts neben die Zutaten ein passendes Bild.', wie:'Vor «Zutaten» tippen. Einfügen → Piktogramme. Danach Bildformat → Textumbruch → Quadrat und Ausrichten → Rechtsbündig.', hilfe:[ hinZu(/^zutaten/i, 'Tippe ganz an den Anfang von «Zutaten für 4 Personen».', 'anfang'), ...PIKTO, bild('bildformat:textumbruch', 'Tippe auf «Textumbruch».'), { z:'@menue:quadrat', t:'Tippe auf «Quadrat».' }, bild('bildformat:bildAusrichten', 'Tippe auf «Ausrichten».'), { z:'@menue:r', t:'Tippe auf «Rechtsbündig».' } ], test:H => H.bilder.some(b => b.um && b.seite === 'r') },
      { id:'vorsicht', text:'Mache die Warnung «Vorsicht» fett und rot.', wie:'Zweimal schnell auf das Wort tippen. Dann F und Schriftfarbe. So sieht man die Gefahr sofort.', hilfe:[ { z:H => 'abs:' + wo(H, /vorsicht/i), t:'Tippe zweimal schnell auf das Wort «Vorsicht». Nur dieses Wort soll blau sein.', bis:H => /^vorsicht[,!]?$/i.test(H.markText()) }, { z:'start:fett', t:'Tippe auf das F.', vor:H => H.markiert() }, { z:'start:schriftfarbeMenu', t:'Tippe beim A auf den kleinen Pfeil ▾.', vor:H => H.markiert() }, { z:'@menue', t:'Wähle Rot.' } ], test:H => H.lauf.some(l => /vorsicht/i.test(l.t) && l.fett && l.farbe && l.t.trim().length < 40) },
      { id:'gross', text:'In der Küche liest man von weiter weg. Mache Zutaten und Schritte grösser: Schriftgrad 14.', wie:'Beide Listen markieren, dann Start → Schriftgrad → 14.', hilfe:[ vonBis(/^200 g/, /^etwas Butter/, 5, 'Markiere die fünf Zutaten.', H => H.lauf.filter(l => l.p && l.p.dataset.liste === 'punkt' && l.gr >= 14).length >= 5), Object.assign({ z:'start:schriftgrad', t:'Wähle hier die Zahl 14.' }, { vor:H => H.markiert() }), vonBis(/^Mische/, /goldgelb/, 6, 'Markiere jetzt die sechs Schritte.'), Object.assign({ z:'start:schriftgrad', t:'Wähle nochmals die Zahl 14.' }, { vor:H => H.markiert() }) ], test:H => ['punkt', 'nummer'].every(x => { const L = H.lauf.filter(l => l.p && l.p.dataset.liste === x && /\S/.test(l.t)); return L.length >= 5 && L.every(l => l.gr >= 14); }) },
      { id:'tipp', text:'Schreibe unten einen eigenen Tipp mit der Überschrift «Tipp».', wie:'Was passt dazu? Zum Beispiel Apfelmus, Käse oder Zimt und Zucker. Schreibe ein bis zwei Sätze.', bsp:'Omeletten schmecken süss mit Apfelmus oder salzig mit Käse und Tomaten. Halte die fertigen im Ofen warm.', hilfe:[ ans(), { z:'ende', t:'Drücke zweimal die Eingabetaste ↵. Dann hört die Nummerierung auf.', bis:H => H.block() && !H.block().t && !H.block().liste }, { z:'start:formatWeg', t:'Tippe auf «Alle Formatierungen löschen».' }, schreib('ende', 'Schreibe: Tipp', H => H.voll.some(a => /^tipp/i.test(a.t))), { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' }, schreib('ende', 'Drücke die Eingabetaste ↵ und schreibe deinen Tipp.', H => { const n = wo(H, /^tipp/i); return n >= 0 && H.voll.slice(n + 1).map(a => a.t).join(' ').length > 25; }) ], test:H => { const n = H.voll.findIndex(a => /^tipp/i.test(a.t) && a.fv === 'fv-u1'); return n >= 0 && H.voll.slice(n + 1).map(a => a.t).join(' ').length > 25; } },
      { id:'eine', text:'Kontrolliere: Hat das Rezept auf einer Seite Platz?', wie:'Unten links muss «Seite 1 von 1» stehen. Sonst machst du das Bild etwas kleiner. Könnte jetzt jemand danach kochen, ohne zu fragen?', knopf:'Kontrolliert' },
      laden('Speichere das Rezept als Word-Datei.'),
      { id:'eigenes', profi:true, text:'Schreibe auf einer zweiten Seite dein Lieblingsrezept, im gleichen Stil.', wie:'Einfügen → Seitenumbruch. Wieder mit Titel, Zutaten als Punkte und Schritten mit Nummern. Frage zu Hause nach dem Rezept.', hilfe:[ ans(), { z:'einfuegen:seitenumbruch', t:'Tippe auf «Seitenumbruch».' }, schreib('ende', 'Schreibe den Namen von deinem Rezept.', H => H.amEnde() && H.block() && H.block().t.length > 2), { z:'start:vorlageTitel', t:'Tippe auf «Titel». Mache danach weiter wie beim ersten Rezept.' } ], test:H => H.seiten >= 2 && H.vorlage('fv-titel') >= 2 && H.listen('punkt') >= 8 && H.gruppen('nummer') >= 2 }
    ], ideen:['Sammelt die Rezepte der Klasse und macht ein Kochbuch daraus.', 'Rechne die Zutaten im Excel-Übungsraum für die ganze Klasse um.', 'Schreibe ein Quatsch-Rezept: «Rezept für einen perfekten Ferientag».'] },

    { id:'ueberarbeiten', titel:'Einen Text überarbeiten', icon:'✏️', kurz:'Fehler finden, Absätze machen, Wörter ersetzen', text:'Dieser Bericht ist noch nicht fertig: Er hat Fehler, keine Absätze und immer das gleiche Wort. Mach ihn besser!',
      start:{ html:'<p>Unser Tag auf dem Eis</p><p>' + mitFehlern('Am Morgen trafen wir uns um halb neun beim {Schulhauss}. Alle hatten warme Kleider an und einen {Rucksak} dabei. Mit dem Tram fuhren wir bis zur {Haltestele} beim Eisfeld. Zuerst mussten wir die {Schlitschuhe} anziehen. Das war mega {schwirig}, weil die Schuhe mega eng waren. Am Anfang hielten sich viele am Rand fest. Einige konnten schon mega gut fahren und halfen den anderen. Dann fiel {pletzlich} jemand hin und alle lachten, auch das Kind auf dem Eis. Am Mittag gab es {Kartofelsuppe} und Brot. Das war mega fein, denn wir hatten kalte Hände. Am {Nachmitag} spielten wir Fangen auf dem Eis. Das war {lusdig} und mega anstrengend. Auf der {Heimfart} waren alle müde, aber {zufriden}. Hoffentlich gehen wir {nechstes} Jahr wieder!') + '</p>' },
      auftraege:[
      { id:'fehler', text:'Verbessere die zwölf rot unterstrichenen Wörter.', wie:'Tippe auf ein rotes Wort. Wähle in der Liste das richtige Wort. Achtung: Nicht jeder Vorschlag stimmt!', hilfe:[ { z:'fehler', t:'Tippe auf dieses Wort. Eine Liste geht auf.' }, { z:'@menue', t:'Wähle das Wort, das richtig geschrieben ist.' }, { z:'fehler', t:'Gut! Mache das mit allen roten Wörtern.', bis:H => !H.fehler } ], test:H => H.woerter > 80 && !FEHLER.some(f => H.text.includes(f[0])) && FEHLER.filter(f => H.text.includes(f[1])).length >= 10 },
      { id:'mega', text:'Das Wort «mega» kommt sechsmal vor. Ersetze alle auf einmal durch «sehr».', wie:'Start → Ersetzen. Suchen nach: mega. Ersetzen durch: sehr. Dann «Alle ersetzen».', hilfe:[ { z:'start:ersetzen', t:'Tippe auf «Ersetzen».' }, { z:'@dialog', t:'Schreibe oben «mega» und unten «sehr». Tippe dann auf «Alle ersetzen».', bis:H => H.flag('ersetzt') } ], test:H => H.woerter > 80 && !/mega/i.test(H.text) },
      { id:'sehr', text:'Jetzt steht überall «sehr». Finde bei mindestens drei Stellen etwas Besseres.', wie:'Zum Beispiel: «ziemlich eng», «richtig gut», «besonders fein». Oder streiche das Wort ganz.', hilfe:[ { z:'text', t:'Suche das Wort «sehr». Tippe zweimal schnell darauf und schreibe ein anderes Wort.', bis:H => (H.text.match(/\bsehr\b/gi) || []).length <= 3 } ], test:H => H.woerter > 80 && !/mega/i.test(H.text) && H.flag('ersetzt') && (H.text.match(/\bsehr\b/gi) || []).length <= 3 },
      { id:'absaetze', text:'Teile den Text in drei Absätze: Morgen, Mittag, Nachmittag.', wie:'Tippe genau vor «Am Mittag» und drücke die Eingabetaste ↵. Mache dasselbe vor «Am Nachmittag».', hilfe:[ { z:'text', t:'Tippe genau vor «Am Mittag gab es» und drücke die Eingabetaste ↵.', bis:H => H.voll.some(a => /^am mittag/i.test(a.t)) }, { z:'text', t:'Tippe genau vor «Am Nachmittag spielten» und drücke die Eingabetaste ↵.', bis:H => H.voll.some(a => /^am nachmit/i.test(a.t)) } ], test:H => H.voll.some(a => /^am mittag/i.test(a.t)) && H.voll.some(a => /^am nachmit/i.test(a.t)) },
      { id:'titel', text:'Gib dem Titel die Formatvorlage «Titel».', wie:'Tippe in den Titel. Dann Start → Titel.', hilfe:[ hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H) },
      { id:'ueber', text:'Setze vor jeden Absatz eine passende Überschrift.', wie:'Drei Überschriften mit «Überschrift 1». Sie sollen neugierig machen: nicht «Morgen», sondern zum Beispiel «Wacklige Beine».', hilfe:[ hinAnfangOhne, schreib('text', 'Schreibe eine kurze Überschrift, die neugierig macht, und drücke die Eingabetaste ↵.', H => H.gibt('neu')), { z:'abs:neu', t:'Tippe jetzt in deine neue Überschrift.', bis:H => H.schreibmarkeIn('neu') }, { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' }, { z:'text', t:'Mache dasselbe bei den anderen Absätzen, bis du drei Überschriften hast.', bis:H => H.vorlage('fv-u1') >= 3 } ], test:H => H.vorlage('fv-u1') >= 3 },
      { id:'form', text:'Mache den Text gut lesbar: Zeilenabstand 1.5 und Blocksatz.', wie:'Alles markieren mit Strg + A. Dann Start → Zeilenabstand → 1.5 und Start → Blocksatz.', hilfe:[ { z:'text', t:'Drücke Strg + A. Dann ist alles blau.', bis:H => H.absGewaehlt() >= 4 }, mitMarke('start:zeilenabstand', 'Tippe auf «Zeilenabstand».'), { z:'@menue:1.5', t:'Tippe auf 1.5.' }, mitMarke('start:blocksatz', 'Tippe auf «Blocksatz».') ], test:H => H.voll.filter(a => +a.za >= 1.5 && a.t.length > 60).length >= 3 && H.voll.filter(a => a.ausr === 'justify').length >= 3 },
      { id:'schluss', text:'Schreibe selbst zwei Sätze als Schluss dazu.', wie:'Was war das Beste an diesem Tag? Was nimmt man das nächste Mal mit?', hilfe:[ ans(), schreib('ende', 'Schreibe zwei Sätze dazu.', H => H.woerter >= 145) ], test:H => H.woerter >= 145 },
      laden('Speichere den Bericht als Word-Datei.'),
      { id:'bild', profi:true, text:'Füge ein passendes Bild ein, neben dem Text.', wie:'Einfügen → Piktogramme. Dann Bildformat → Textumbruch → Quadrat.', hilfe:[ hinAnfang(2, 'Tippe an den Anfang von diesem Absatz.'), ...PIKTO, bild('bildformat:textumbruch', 'Tippe auf «Textumbruch».'), { z:'@menue:quadrat', t:'Tippe auf «Quadrat».' } ], test:H => H.bilder.some(b => b.um) }
    ], ideen:['Erzähle den gleichen Tag aus der Sicht von der Person, die hingefallen ist.', 'Überarbeite danach einen eigenen Text auf die gleiche Art.'] },

    { id:'brief', titel:'Ein Dankesbrief', icon:'💌', kurz:'Datum, Anrede, Absätze, Gruss', text:'Nach einem Ausflug bedankt sich die Klasse: bei der Försterin, beim Bäcker oder bei jemandem aus der Schule.', auftraege:[
      { id:'datum', text:'Schreibe oben rechts Ort und Datum.', wie:'Schreibe «Zürich, » und dann Einfügen → Datum und Uhrzeit. Danach Start → Rechtsbündig.', hilfe:[ schreib('text', 'Tippe aufs Blatt. Schreibe: Zürich, und einen Leerschlag', H => /,\s*$|\d/.test(anfang(H)) && anfang(H).length > 3), { z:'einfuegen:datum', t:'Tippe auf «Datum und Uhrzeit».' }, { z:'@dialog:.w-daten', t:'Tippe auf das ausgeschriebene Datum.' }, { z:'start:rechts', t:'Tippe auf «Rechtsbündig».' } ], test:H => H.voll[0] && /\d{4}/.test(H.voll[0].t) && H.voll[0].ausr === 'right' },
      { id:'betreff', text:'Schreibe eine fette Zeile, worum es geht.', wie:'Zwei neue Zeilen, zurück auf Linksbündig. Zum Beispiel «Vielen Dank für die Führung im Wald». Markieren und fett machen.', hilfe:[ ans('Tippe ans Ende vom Datum.'), schreib('ende', 'Drücke zweimal die Eingabetaste ↵.', H => H.block() && !H.block().t), { z:'start:links', t:'Tippe auf «Linksbündig».' }, schreib('ende', 'Schreibe, worum es geht: Vielen Dank für …', H => H.voll.length >= 2 && H.voll[1].t.length >= 8), { z:'abs:1', t:'Markiere diese Zeile: dreimal schnell darauf tippen.', bis:H => H.wahlIn(1) }, mitMarke('start:fett', 'Tippe auf das F (Fett).') ], test:H => H.voll[1] && H.voll[1].t.length >= 8 && H.voll[1].ausr !== 'right' && laeufe(H, 1).some(l => l.fett) },
      { id:'anrede', text:'Schreibe die Anrede.', wie:'«Liebe Frau …» oder «Lieber Herr …». In der Schweiz schreibt man danach kein Komma und beginnt die nächste Zeile gross. Erfinde einen Namen. Ist noch alles fett? Dann schalte das F wieder aus.', hilfe:[ ans(), leereZeile('ende', 'Drücke zweimal die Eingabetaste ↵.'), { z:'start:fett', t:'Das F ist noch eingeschaltet. Tippe darauf, damit die Schrift wieder normal ist.', bis:H => !H.fettAn() }, schreib('ende', 'Schreibe die Anrede: Liebe Frau … oder Lieber Herr …', H => H.voll.some(a => /^(liebe|lieber|guten tag|sehr geehrte)/i.test(a.t))) ], test:H => H.voll.some(a => /^(liebe|lieber|guten tag|sehr geehrte)/i.test(a.t)) },
      { id:'eins', text:'Schreibe den ersten Absatz: Wofür bedankt ihr euch?', wie:'Mindestens zwei Sätze. Wann wart ihr dort? Was habt ihr gemacht?', bsp:'Vielen Dank, dass Sie uns letzte Woche den Wald gezeigt haben. Wir haben viel über die Tiere gelernt.', hilfe:[ ans(), schreib('ende', 'Drücke ↵ und schreibe mindestens zwei Sätze.', H => H.woerter >= 30) ], test:H => H.woerter >= 30 && H.voll.some(a => a.t.length > 70) },
      { id:'zwei', text:'Schreibe den zweiten Absatz: Was hat euch am besten gefallen?', wie:'Neuer Absatz mit der Eingabetaste ↵. Erzähle etwas Genaues, dann freut sich die Person am meisten.', hilfe:[ ans(), schreib('ende', 'Drücke ↵ und erzähle in zwei oder drei Sätzen, was euch gefallen hat.', H => H.woerter >= 55) ], test:H => H.woerter >= 55 && H.voll.filter(a => a.t.length > 60).length >= 2 },
      { id:'gruss', text:'Schreibe den Gruss und «Die Klasse».', wie:'«Freundliche Grüsse» oder «Herzliche Grüsse», neue Zeile, «Die Klasse». In der Schweiz schreibt man Grüsse mit ss.', hilfe:[ ans(), schreib('ende', 'Drücke ↵, schreibe: Freundliche Grüsse. Dann ↵ und: Die Klasse', H => /gr[üu]ss/i.test(H.text) && /klasse/i.test(H.voll[H.voll.length - 1].t)) ], test:H => /gr[üu]sse?/i.test(H.text) && /klasse/i.test(H.voll[H.voll.length - 1].t) },
      { id:'pruefen', text:'Lies den Brief durch: Sind «Sie», «Ihnen» und «Ihr» gross geschrieben?', wie:'Wenn du eine erwachsene Person mit «Sie» ansprichst, schreibst du auch «Ihnen» und «Ihr» gross.', knopf:'Geprüft', hilfe:[ { z:'text', t:'Lies jeden Satz. Suche «sie», «ihnen» und «ihr»: Ist die Person gemeint, die den Brief bekommt? Dann gross.', weiter:true } ] },
      laden('Speichere den Brief als Word-Datei.'),
      { id:'bild', profi:true, text:'Setze unten ein kleines Bild in den Brief.', wie:'Einfügen → Piktogramme, dann kleiner machen. Es soll zum Thema passen.', hilfe:[ ans(), ...PIKTO ], test:H => H.bilder.length >= 1 },
      { id:'karte', profi:true, text:'Mache aus dem Brief eine kurze Dankeskarte.', wie:'Seitenumbruch einfügen. Auf der neuen Seite: grosses «Danke!», ein Satz und ein Bild.', hilfe:[ ans(), { z:'einfuegen:seitenumbruch', t:'Tippe auf «Seitenumbruch».' }, { z:'start:schriftgrad', t:'Wähle eine grosse Zahl, zum Beispiel 48.' }, schreib('ende', 'Schreibe jetzt gross: Danke!', H => H.lauf.some(l => l.gr >= 28 && /dank/i.test(l.t))) ], test:H => H.seiten >= 2 && H.lauf.some(l => l.gr >= 28 && /dank/i.test(l.t)) }
    ], ideen:['Schreibe auch einen Brief an eine Klasse in einem anderen Land.', 'Schreibe eine Anfrage: Darf unsere Klasse euren Betrieb besuchen?'] },

    { id:'steckbrief', titel:'Tier-Steckbrief', icon:'🦊', kurz:'Bild, Tabelle mit Merkmalen, Text in eigenen Worten', text:'Gestalte einen Steckbrief über ein Tier. Suche die Angaben in einem Sachbuch oder im Internet.', auftraege:[
      { id:'titel', text:'Schreibe den Namen des Tieres als Titel.', wie:'Zum Beispiel «Der Rotfuchs». Dann Start → Titel.', hilfe:[ schreib('text', 'Tippe aufs Blatt und schreibe den Namen des Tieres.', H => anfang(H).length >= 3), hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H) },
      { id:'bild', text:'Füge ein Bild vom Tier ein.', wie:'Einfügen → Piktogramme → Tiere. Oder Einfügen → Bilder → Dieses Gerät …', hilfe:[ ans('Tippe ans Ende vom Titel.'), schreib('ende', 'Drücke die Eingabetaste ↵.', H => H.block() && !H.block().t), ...PIKTO ], test:H => H.bilder.length >= 1 },
      { id:'tabelle', text:'Mache eine Tabelle mit den Merkmalen: 2 Spalten, 6 Zeilen.', wie:'Unter dem Bild: Einfügen → Tabelle → 2 × 6.', hilfe:[ ans('Tippe rechts neben das Bild.'), schreib('ende', 'Drücke die Eingabetaste ↵.', H => H.block() && !H.block().t), { z:'einfuegen:tabelle', t:'Tippe auf «Tabelle».' }, { z:'@menue:2x6', t:'Tippe auf dieses Kästchen: 2 Spalten, 6 Zeilen.' } ], test:H => irgendTab(H, t => t.spalten === 2 && t.zeilen >= 6) },
      { id:'merkmale', text:'Fülle die Tabelle aus.', wie:'Links das Merkmal, rechts die Angabe für dein Tier.', werte:[['Grösse', '…'], ['Gewicht', '…'], ['Lebensraum', '…'], ['Nahrung', '…'], ['Feinde', '…'], ['Alter', '…']], werteKopf:false, hilfe:[ feld(0, 0, 'Tippe ins erste Feld.'), schreib('tabelle', 'Links: Grösse, Gewicht, Lebensraum, Nahrung, Feinde, Alter. Rechts: die Angaben zu deinem Tier.', H => irgendTab(H, t => t.voll >= 12)) ], test:H => irgendTab(H, t => t.voll >= 12) },
      { id:'links', text:'Mache die linke Spalte fett und farbig.', wie:'Tippe in die linke Spalte. Tabellenlayout → Auswählen → Spalte. Dann Schattierung und F.', hilfe:[ { z:'tablinks', t:'Tippe in ein Feld der linken Spalte.', bis:H => (H.zelleJetzt() || {}).s === 0 }, tab('tabellenlayout:auswaehlen', 'Tippe auf «Auswählen».'), { z:'@menue:spalte', t:'Tippe auf «Spalte auswählen».', bis:H => H.zellen() > 1 }, Object.assign({ z:'tabellenentwurf:schattierungMenu', t:'Tippe bei «Schattierung» auf den kleinen Pfeil ▾.' }, zellenWahl), { z:'@menue', t:'Wähle eine helle Farbe.' }, Object.assign({ z:'start:fett', t:'Tippe auf das F (Fett).' }, zellenWahl) ], test:H => irgendTab(H, t => t.gefaerbt >= 6 && t.spalte0Fett >= 5) },
      { id:'texte', text:'Schreibe zwei Abschnitte mit Überschrift.', wie:'Zum Beispiel «So lebt der Fuchs» und «Wusstest du …?». Zusammen mindestens 60 Wörter in eigenen Worten, nicht abgeschrieben.', hilfe:[ ans('Tippe unter die Tabelle.'), schreib('ende', 'Schreibe eine Überschrift. Tippe oben bei Start auf «Überschrift 1». Dann ↵ und einige Sätze. Mache das zweimal.', H => H.vorlage('fv-u1') >= 2 && H.woerterFrei() >= 60) ], test:H => H.vorlage('fv-u1') >= 2 && H.woerterFrei() >= 60 },
      { id:'quelle', text:'Schreibe unten klein die Quelle hin.', wie:'Woher hast du die Angaben? Zum Beispiel: «Quelle: Buch ‹Tiere im Wald›, Seite 12». Mache die Zeile kursiv und Schriftgrad 9.', hilfe:[ ans(), schreib('ende', 'Drücke ↵ und schreibe: Quelle: … (Buch oder Internetseite)', H => /quelle/i.test(H.text)), { z:'ende', t:'Markiere diese Zeile: dreimal schnell darauf tippen.', bis:H => H.markiert() && H.block() && /quelle/i.test(H.block().t) }, mitMarke('start:kursiv', 'Tippe auf das K (Kursiv).'), mitMarke('start:schriftgrad', 'Wähle hier die Zahl 9.') ], test:H => H.lauf.some(l => /quelle/i.test(l.t) && l.gr <= 10 && l.kursiv) },
      { id:'umbruch', text:'Lass die Tabelle und das Bild schön aussehen.', wie:'Bild grösser oder kleiner, zentrieren, Spaltenbreite anpassen, bis alles auf einer Seite Platz hat.', knopf:'Sieht gut aus', hilfe:[ bildWahl, bild('bildformat:bildAusrichten', 'Probiere hier aus: Linksbündig oder Horizontal zentrieren.') ] },
      laden('Speichere den Steckbrief als Word-Datei.'),
      { id:'zweites', profi:true, text:'Mache auf einer zweiten Seite einen Steckbrief von einem verwandten Tier.', wie:'Einfügen → Seitenumbruch. Dann die Tabelle kopieren und die Angaben ändern.', hilfe:[ ans(), { z:'einfuegen:seitenumbruch', t:'Tippe auf «Seitenumbruch».' } ], test:H => H.seiten >= 2 && H.tabellen.length >= 2 }
    ], ideen:['Vergleiche zwei Tiere in einer Tabelle mit drei Spalten.', 'Mache mit anderen Kindern zusammen ein kleines Tier-Lexikon.'] },

    { id:'plakat', titel:'Plakat: So lernen wir gut', icon:'📌', kurz:'Grosse Schrift, Nummern, Farben für die Wand', text:'Mache ein Plakat fürs Schulzimmer mit Regeln, die beim Lernen helfen. Man soll es von weitem lesen können.', auftraege:[
      { id:'titel', text:'Schreibe einen Titel in Schriftgrad 48.', wie:'Zum Beispiel «So lernen wir gut». Markieren, dann Start → Schriftgrad → 48. Zentrieren.', hilfe:[ schreib('text', 'Tippe aufs Blatt und schreibe den Titel.', H => anfang(H).length >= 5), markTitel, mitMarke('start:schriftgrad', 'Wähle hier die Zahl 48.'), { z:'start:zentriert', t:'Tippe auf «Zentriert».' } ], test:H => laeufe(H, 0).some(l => l.gr >= 40) && H.voll[0].ausr === 'center' },
      { id:'regeln', text:'Schreibe mindestens fünf Regeln mit Nummern.', wie:'Kurze Sätze, die sagen, was man tun soll. Also «Wir hören einander zu» statt «Nicht reinreden». Neue Zeile, Start → Alle Formatierungen löschen, dann Start → Nummerierung.', hilfe:[ ans('Tippe ans Ende vom Titel.'), leereZeile(), { z:'start:formatWeg', t:'Tippe auf «Alle Formatierungen löschen», damit die Schrift wieder klein ist.' }, { z:'start:nummerierung', t:'Tippe auf «Nummerierung».', bis:H => H.block() && H.block().liste === 'nummer' }, schreib('ende', 'Schreibe fünf Regeln. Nach jeder die Eingabetaste ↵.', H => H.listen('nummer') >= 5) ], test:H => H.listen('nummer') >= 5 },
      { id:'gross', text:'Mache die Regeln gross: Schriftgrad 26.', wie:'Alle Regeln markieren, dann Start → Schriftgrad → 26. Zu gross für eine Seite? Dann kürze die Sätze.', hilfe:[ { z:'text', t:'Markiere alle Regeln: Fahre mit gedrückter Maustaste von der ersten bis zur letzten.', bis:H => H.absGewaehlt() >= 4 }, mitMarke('start:schriftgrad', 'Wähle hier die Zahl 26.') ], test:H => H.lauf.filter(l => l.p && l.p.dataset.liste === 'nummer' && l.gr >= 22).length >= 5 },
      { id:'links', text:'Stelle die Regeln linksbündig, damit die Nummern untereinander stehen.', wie:'Regeln markieren, dann Start → Linksbündig.', hilfe:[ { z:'text', t:'Markiere alle Regeln.', bis:H => H.absGewaehlt() >= 4 }, mitMarke('start:links', 'Tippe auf «Linksbündig».') ], test:H => H.listen('nummer') >= 5 && H.abs.filter(a => a.liste === 'nummer' && a.t).every(a => a.ausr === 'left') },
      { id:'schluessel', text:'Mache in jeder Regel das wichtigste Wort farbig und fett.', wie:'Nur ein Wort pro Regel markieren, dann F und Schriftfarbe. Bei mindestens vier Regeln.', hilfe:[ { z:'text', t:'Tippe in einer Regel zweimal schnell auf das wichtigste Wort. Nur dieses Wort soll blau sein.', bis:einWort }, { z:'start:fett', t:'Tippe auf das F.', vor:einWort }, { z:'start:schriftfarbe', t:'Tippe auf das A mit dem Farbstreifen.', vor:einWort }, { z:'text', t:'Mache das bei vier Regeln.', bis:H => schluesselWoerter(H) >= 4 } ], test:H => schluesselWoerter(H) >= 4 },
      { id:'farbe', text:'Gib dem Blatt eine helle Seitenfarbe und einen Rahmen.', wie:'Entwurf → Seitenfarbe und Entwurf → Seitenränder. Die Schrift muss gut lesbar bleiben.', hilfe:[ { z:'entwurf:seitenfarbe', t:'Tippe auf «Seitenfarbe».' }, { z:'@menue', t:'Wähle eine helle Farbe.' }, { z:'entwurf:seitenrahmen', t:'Tippe auf «Seitenränder».' }, { z:'@menue', t:'Wähle eine Farbe für den Rahmen.' } ], test:H => !!H.seite.farbe && !!H.seite.rahmen },
      { id:'bilder', text:'Füge zwei passende Bilder ein.', wie:'Einfügen → Piktogramme. Zum Beispiel oben und unten.', hilfe:[ ans(), ...PIKTO, { z:'text', t:'Füge auf die gleiche Art noch ein zweites Bild ein.', bis:H => H.bilder.length >= 2 } ], test:H => H.bilder.length >= 2 },
      { id:'eine', text:'Kontrolliere: Ist alles auf einer Seite und von weitem lesbar?', wie:'Stelle dich zwei Meter vom Bildschirm weg. Kannst du alles lesen?', knopf:'Kontrolliert' },
      laden('Speichere das Plakat als Word-Datei.')
    ], ideen:['Mache ein zweites Plakat: «So streiten wir fair» oder «Regeln für die Pause».', 'Probiere das Plakat im Querformat (Layout → Ausrichtung).'] },

    { id:'eigenes', titel:'Eigene Idee', icon:'✨', kurz:'Geschichte, Bericht, Zeitung – du entscheidest', text:'Jetzt bestimmst du selbst: eine Geschichte, eine Klassenzeitung, ein Quiz, ein Bericht über dein Hobby … Dein Dokument soll alles haben, was du gelernt hast.', auftraege:[
      { id:'titel', text:'Dein Dokument hat einen Titel.', wie:'Start → Formatvorlagen → Titel.', hilfe:[ schreib('text', 'Schreibe zuerst deinen Titel.', H => anfang(H).length >= 3), hin(0, 'Tippe in den Titel.'), { z:'start:vorlageTitel', t:'Tippe auf «Titel».' } ], test:H => titelForm(H) },
      { id:'text', text:'Du hast mindestens 120 Wörter geschrieben.', wie:'Die Zahl der Wörter siehst du unten links.', test:H => H.woerter >= 120 },
      { id:'ueber', text:'Es hat mindestens zwei Überschriften.', wie:'Start → Überschrift 1.', hilfe:[ { z:'text', t:'Tippe in eine Zeile, die eine Überschrift sein soll.', bis:H => H.block() && H.block().t && !H.block().fv }, { z:'start:vorlageEins', t:'Tippe auf «Überschrift 1».' } ], test:H => H.vorlage('fv-u1') >= 2 },
      { id:'liste', text:'Es hat eine Liste oder eine Tabelle.', wie:'Start → Aufzählungszeichen oder Einfügen → Tabelle.', hilfe:[ ans(), { z:'einfuegen:tabelle', t:'Zum Beispiel eine Tabelle: Tippe hier und wähle die Grösse.' } ], test:H => H.listen('punkt') + H.listen('nummer') >= 3 || irgendTab(H, t => t.voll >= 6) },
      { id:'bild', text:'Es hat ein Bild, das passt.', wie:'Einfügen → Piktogramme oder Bilder.', hilfe:[ { z:'text', t:'Tippe dorthin, wo das Bild sein soll.', bis:H => H.imText() }, ...PIKTO ], test:H => H.bilder.length >= 1 },
      { id:'zahl', text:'Es hat eine Seitenzahl.', wie:'Einfügen → Seitenzahl → Seitenende.', hilfe:[ { z:'einfuegen:seitenzahl', t:'Tippe auf «Seitenzahl».' }, { z:'@menue:unten|c', t:'Tippe bei «Seitenende» auf «Mitte».' } ], test:H => !!H.nr },
      { id:'partner', text:'Ein anderes Kind hat dein Dokument gelesen und dir einen Tipp gegeben.', wie:'Verbessere danach mindestens eine Sache.', knopf:'Erledigt' },
      laden()
    ] }
  ];

  /* ---------- Dokument-Check (letzter Reiter der Etappen) ---------- */
  W.TIPPS = [
    'Mache nach einem Absatz nicht viele leere Zeilen. Eine reicht.',
    'Für eine neue Seite nimmst du den Seitenumbruch, nicht die Eingabetaste.',
    'Drücke am Ende der Zeile nicht die Eingabetaste. Word macht die neue Zeile selbst.',
    'Speichere im echten Word früh und oft: Strg + S.',
    'Lies deinen Text am Schluss laut. So hörst du Fehler, die du nicht siehst.',
    'Texte und Bilder aus dem Internet: Schreibe dazu, woher sie sind.'
  ];
  W.pruefungen = H => {
    const lang = H.lauf.filter(l => l.p && l.p.textContent.length > 60 && !l.fv), schriften = new Set(H.lauf.map(l => l.font.toLowerCase())), farben = new Set(H.lauf.map(l => l.farbe).filter(Boolean));
    let leer = 0, maxLeer = 0; H.abs.forEach(a => { if (a.t || a.inTab || a.el.querySelector('img')) leer = 0; else maxLeer = Math.max(maxLeer, ++leer); });
    return [
      { ok:titelForm(H), t:'Der Titel hat die Formatvorlage «Titel».', f:'Tippe in den Titel. Dann Start → Titel.' },
      { ok:H.vorlage('fv-u1') >= 2, t:'Der Text hat Überschriften.', f:'Setze vor jeden Teil eine Zeile mit «Überschrift 1».' },
      { ok:H.woerter >= 60, t:'Es hat genug Text.', f:'Schreibe noch etwas mehr: mindestens 60 Wörter.' },
      { ok:lang.length > 0 && lang.every(l => l.gr >= 10 && l.gr <= 16), t:'Die Schrift im Text ist gut lesbar.', f:'Lange Texte liest man am besten in Schriftgrad 11 bis 14.' },
      { ok:schriften.size > 0 && schriften.size <= 3, t:'Nicht zu viele Schriftarten.', f:'Zwei Schriftarten reichen: eine für Titel, eine für den Text.' },
      { ok:farben.size <= 4, t:'Nicht zu viele Farben.', f:'Nimm höchstens drei oder vier Schriftfarben.' },
      { ok:H.voll.length > 0 && maxLeer <= 2, t:'Keine grossen Löcher aus leeren Zeilen.', f:'Lösche leere Zeilen. Für eine neue Seite: Einfügen → Seitenumbruch.' },
      { ok:H.voll.length > 0 && !/ {2,}/.test(H.text) && !/\s[,.!?](?=\s|$)/.test(H.text), t:'Leerschläge am richtigen Ort.', f:'Es hat zwei Leerschläge nacheinander oder einen Leerschlag vor einem Satzzeichen.' },
      { ok:H.bilder.length > 0, t:'Es hat ein Bild.', f:'Einfügen → Piktogramme.' },
      { ok:!!H.nr, t:'Es hat eine Seitenzahl.', f:'Einfügen → Seitenzahl.' }
    ];
  };

  /* ---------- Nachschlagen: So geht es im echten Word ---------- */
  const zeig = (t, w, ...hilfe) => ({ t, w, hilfe:hilfe.length ? hilfe : null });
  const s = (z, t, x) => Object.assign({ z, t }, x || {});
  W.NACHSCHLAGEN = [
    { gruppe:'Schreiben und markieren', eintraege:[
      zeig('Text markieren', 'Mit gedrückter Maustaste darüberfahren. Zweimal schnell tippen = ein Wort, dreimal = der ganze Absatz, Strg + A = alles.'),
      zeig('Rückgängig', 'Der Pfeil ↶ oben links oder Strg + Z.', s('@rueck', 'Hier machst du den letzten Schritt rückgängig.')),
      zeig('Kopieren und einfügen', 'Markieren, Strg + C, neue Stelle antippen, Strg + V. Verschieben: Strg + X statt Strg + C.', s('start:kopieren', 'Hier kopierst du. Daneben ist die Schere zum Ausschneiden.')),
      zeig('Wörter zählen', 'Unten links in der Leiste steht, wie viele Wörter du geschrieben hast.')
    ]},
    { gruppe:'Schrift', eintraege:[
      zeig('Fett, kursiv, unterstrichen', 'Text markieren → Start → F, K oder U.', s('start:fett', 'F = fett, daneben K = kursiv und U = unterstrichen.')),
      zeig('Schriftgrösse', 'Start → Schriftgrad (die Zahl) oder A▲ / A▼.', s('start:schriftgrad', 'Hier wählst du die Grösse der Schrift.')),
      zeig('Schriftart', 'Start → Schriftart (das Feld mit dem Namen).', s('start:schriftart', 'Hier wählst du die Schriftart.')),
      zeig('Schriftfarbe', 'Start → A mit dem Farbstreifen → kleiner Pfeil ▾.', s('start:schriftfarbeMenu', 'Tippe auf den kleinen Pfeil ▾ und wähle eine Farbe.')),
      zeig('Leuchtstift', 'Start → Texthervorhebungsfarbe.', s('start:markerMenu', 'Hier ist der Leuchtstift.')),
      zeig('Alles wieder normal', 'Markieren → Start → Alle Formatierungen löschen.', s('start:formatWeg', 'Hier löschst du die Formatierung.'))
    ]},
    { gruppe:'Absätze und Listen', eintraege:[
      zeig('Zentrieren, rechts, Blocksatz', 'In den Absatz tippen → Start → Absatz.', s('start:zentriert', 'Diese vier Knöpfe: links, Mitte, rechts, Blocksatz.')),
      zeig('Zeilenabstand', 'Start → Zeilenabstand → zum Beispiel 1.5.', s('start:zeilenabstand', 'Hier änderst du den Abstand zwischen den Zeilen.')),
      zeig('Liste mit Punkten oder Nummern', 'Start → Aufzählungszeichen oder Nummerierung. Beenden: zweimal ↵.', s('start:aufzaehlung', 'Punkte. Gleich daneben ist die Nummerierung.')),
      zeig('Überschriften', 'In die Zeile tippen → Start → Formatvorlagen → Überschrift 1.', s('start:formatvorlagen', 'Hier sind die Formatvorlagen.')),
      zeig('Wörter ersetzen', 'Start → Ersetzen. Im echten Word: ganz rechts bei «Bearbeiten».', s('start:ersetzen', 'Hier ersetzt du ein Wort im ganzen Text.'))
    ]},
    { gruppe:'Tabellen', eintraege:[
      zeig('Tabelle einfügen', 'Einfügen → Tabelle → im Gitter die Grösse wählen.', s('einfuegen:tabelle', 'Hier fügst du eine Tabelle ein.')),
      zeig('Zeile oder Spalte einfügen', 'In die Tabelle tippen → Tabellenlayout → Darüber, Darunter, Links oder Rechts einfügen. In der letzten Zelle geht auch Tab ⇥.', s('tabelle', 'Tippe zuerst in eine Tabelle. (Noch keine da? Dann zuerst Einfügen → Tabelle.)', { bis:H => H.inTabelle() }), s('tabellenlayout:darunter', 'Hier fügst du Zeilen und Spalten ein.')),
      zeig('Zellen verbinden', 'Zellen markieren → Tabellenlayout → Zellen verbinden.', s('tabelle', 'Tippe zuerst in eine Tabelle.', { bis:H => H.inTabelle() }), s('tabellenlayout:verbinden', 'Zuerst mehrere Zellen markieren, dann hier tippen.')),
      zeig('Zellen färben', 'Tabellenentwurf → Schattierung ▾.', s('tabelle', 'Tippe zuerst in eine Tabelle.', { bis:H => H.inTabelle() }), s('tabellenentwurf:schattierungMenu', 'Hier färbst du die Zelle.')),
      zeig('Tabelle löschen', 'Tabellenlayout → Löschen → Tabelle löschen.', s('tabelle', 'Tippe zuerst in eine Tabelle.', { bis:H => H.inTabelle() }), s('tabellenlayout:tabLoeschen', 'Hier löschst du Zeilen, Spalten oder die ganze Tabelle.'))
    ]},
    { gruppe:'Bilder', eintraege:[
      zeig('Bild vom Gerät', 'Einfügen → Bilder → Dieses Gerät …', s('einfuegen:bilder', 'Hier fügst du Bilder ein.')),
      zeig('Piktogramme', 'Einfügen → Piktogramme. Im echten Word sind es einfarbige Zeichen, die du einfärben kannst.', s('einfuegen:piktogramme', 'Hier sind die Piktogramme.')),
      zeig('Text neben dem Bild', 'Bild antippen → Bildformat → Textumbruch → Quadrat. Dann kannst du das Bild überall hinziehen.', s('bild', 'Tippe zuerst auf ein Bild.', { bis:H => H.bildGewaehlt() }), s('bildformat:textumbruch', 'Hier bestimmst du, wie der Text um das Bild fliesst.'))
    ]},
    { gruppe:'Seite', eintraege:[
      zeig('Querformat', 'Layout → Ausrichtung → Querformat.', s('layout:ausrichtung', 'Hier drehst du das Blatt.')),
      zeig('Seitenränder', 'Layout → Seitenränder.', s('layout:seitenraender', 'Hier machst du die Ränder schmaler oder breiter.')),
      zeig('Neue Seite', 'Einfügen → Seitenumbruch oder Strg + ↵.', s('einfuegen:seitenumbruch', 'Hier beginnst du eine neue Seite.')),
      zeig('Kopfzeile und Seitenzahl', 'Einfügen → Kopfzeile, Fusszeile oder Seitenzahl.', s('einfuegen:kopfzeile', 'Kopfzeile, Fusszeile und Seitenzahl.')),
      zeig('Rahmen um die Seite', 'Entwurf → Seitenränder.', s('entwurf:seitenrahmen', 'Hier gibst du der Seite einen Rahmen.'))
    ]},
    { gruppe:'Speichern und drucken', eintraege:[
      zeig('Speichern', 'Im echten Word: Datei → Speichern unter. Hier im Übungsraum: Datei → Herunterladen.', s('@datei', 'Tippe auf «Datei» und dann auf «Herunterladen».')),
      zeig('Drucken', 'Im echten Word: Datei → Drucken (Strg + P). Schau zuerst die Vorschau an.'),
      zeig('Gelber Balken «Geschützte Ansicht»', 'Erscheint bei heruntergeladenen Dateien. Tippe auf «Bearbeitung aktivieren», dann kannst du weiterarbeiten.')
    ]}
  ];
})();
