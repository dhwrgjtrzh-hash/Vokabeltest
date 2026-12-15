/* =====================================================================
   PowerPoint-Übungsraum (Medien und Informatik) – Inhalte
   Hier stehen alle Texte und Listen, die man ohne Programmierkenntnisse anpassen kann:
   Designs, Layouts, Schriften, Farben, Übergänge, Animationen, Piktogramme,
   die Aufträge (Etappen), die Tipps für gute Präsentationen und «Nachschlagen».

   Masse: Punkte (pt). Eine Folie ist 960 × 540 pt gross – genau wie eine «Breitbild»-Folie (16:9)
   in PowerPoint. Darum stimmen Schriftgrössen 1:1 mit dem echten PowerPoint überein.
   ===================================================================== */
window.PP = window.PP || {};

/* ---------- Folienlayouts (Namen wie im echten PowerPoint) ---------- */
PP.LAYOUTS = {
  titel:   { name:'Titelfolie', typ:'title', felder:[
             { rolle:'titel', ph:'ctrTitle', x:120, y:88,  w:720, h:188, gr:60, ausr:'c', vert:'b' },
             { rolle:'untertitel', ph:'subTitle', idx:1, x:120, y:284, w:720, h:130, gr:24, ausr:'c', vert:'t' } ]},
  inhalt:  { name:'Titel und Inhalt', typ:'obj', felder:[
             { rolle:'titel', ph:'title', x:66, y:29, w:828, h:105, gr:44, ausr:'l', vert:'m' },
             { rolle:'inhalt', ph:'body', idx:1, x:66, y:144, w:828, h:343, gr:28, ausr:'l', vert:'t', aufz:true } ]},
  zwei:    { name:'Zwei Inhalte', typ:'twoObj', felder:[
             { rolle:'titel', ph:'title', x:66, y:29, w:828, h:105, gr:44, ausr:'l', vert:'m' },
             { rolle:'inhalt', ph:'body', idx:1, x:66, y:144, w:408, h:343, gr:28, ausr:'l', vert:'t', aufz:true },
             { rolle:'inhalt2', ph:'body', idx:2, x:486, y:144, w:408, h:343, gr:28, ausr:'l', vert:'t', aufz:true } ]},
  nurtitel:{ name:'Nur Titel', typ:'titleOnly', felder:[
             { rolle:'titel', ph:'title', x:66, y:29, w:828, h:105, gr:44, ausr:'l', vert:'m' } ]},
  leer:    { name:'Leer', typ:'blank', felder:[] }
};
PP.LAYOUT_REIHE = ['titel', 'inhalt', 'zwei', 'nurtitel', 'leer'];

/* Text, der in leeren Platzhaltern steht (wie im echten PowerPoint) */
PP.PROMPT = {
  titel:'Titel durch Klicken hinzufügen',
  untertitel:'Untertitel durch Klicken hinzufügen',
  inhalt:'Text durch Klicken hinzufügen',
  inhalt2:'Text durch Klicken hinzufügen'
};

/* ---------- Schriften: Name wie in PowerPoint → Schrift im Browser ---------- */
PP.SCHRIFTEN = {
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
PP.SCHRIFTLISTE = ['Arial', 'Calibri', 'Calibri Light', 'Century Gothic', 'Comic Sans MS', 'Georgia', 'Impact', 'Segoe UI', 'Times New Roman', 'Trebuchet MS', 'Verdana'];
/* Schriftgrade wie in der Liste von PowerPoint */
PP.GRADE = [8, 9, 10, 10.5, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 54, 60, 66, 72, 80, 88, 96];

/* ---------- Designs (eigene, einfache Designs – im echten PowerPoint gibt es noch viel mehr) ----------
   bg = Hintergrund, titel = Titelfarbe, text = Textfarbe, akzente = Farben für Formen,
   deko = Schmuck am Rand (Rechtecke/Kreise), der auf allen Folien gleich ist. */
PP.DESIGNS = [
  { id:'schlicht', name:'Schlicht', bg:'FFFFFF', titel:'1F2937', text:'374151',
    akzente:['C43E1C', '2563EB', '16A34A', 'F59E0B', '7C3AED', '0891B2'],
    titelSchrift:'Calibri Light', textSchrift:'Calibri', deko:[] },
  { id:'meer', name:'Meer', bg:'E8F6FD', titel:'075985', text:'0C4A6E',
    akzente:['0EA5E9', '0369A1', '14B8A6', 'F59E0B', 'F97316', '6366F1'],
    titelSchrift:'Segoe UI', textSchrift:'Segoe UI',
    deko:[ { form:'rect', x:0, y:498, w:960, h:42, farbe:'0EA5E9' }, { form:'rect', x:0, y:488, w:960, h:6, farbe:'7DD3FC' } ] },
  { id:'wald', name:'Wald', bg:'F1F8F2', titel:'166534', text:'1C3D27',
    akzente:['16A34A', '65A30D', 'CA8A04', '92400E', '0F766E', '4D7C0F'],
    titelSchrift:'Georgia', textSchrift:'Verdana',
    deko:[ { form:'rect', x:0, y:0, w:22, h:540, farbe:'166534' }, { form:'rect', x:22, y:0, w:6, h:540, farbe:'86EFAC' } ] },
  { id:'sonne', name:'Sonne', bg:'FFFBEB', titel:'9A3412', text:'431407',
    akzente:['F59E0B', 'EA580C', 'DC2626', '65A30D', '0284C7', 'A16207'],
    titelSchrift:'Century Gothic', textSchrift:'Century Gothic',
    deko:[ { form:'ellipse', x:820, y:-100, w:240, h:240, farbe:'FCD34D' }, { form:'ellipse', x:870, y:-50, w:140, h:140, farbe:'F59E0B' } ] },
  { id:'papier', name:'Papier', bg:'FAF6EE', titel:'3F3A33', text:'44403C',
    akzente:['B45309', '7C2D12', '4D7C0F', '1E40AF', 'BE123C', '57534E'],
    titelSchrift:'Georgia', textSchrift:'Georgia',
    deko:[ { form:'rect', x:0, y:0, w:960, h:12, farbe:'E7D8BF' }, { form:'rect', x:0, y:528, w:960, h:12, farbe:'E7D8BF' } ] },
  { id:'nacht', name:'Nacht', bg:'14213D', titel:'FCA311', text:'E5E7EB',
    akzente:['FCA311', '38BDF8', 'F472B6', '4ADE80', 'A78BFA', 'FB7185'],
    titelSchrift:'Trebuchet MS', textSchrift:'Trebuchet MS',
    deko:[ { form:'rect', x:0, y:0, w:960, h:10, farbe:'FCA311' } ] },
  { id:'beere', name:'Beere', bg:'4A044E', titel:'F9A8D4', text:'FCE7F3',
    akzente:['F472B6', 'C084FC', 'FB923C', 'FDE047', '5EEAD4', 'E879F9'],
    titelSchrift:'Century Gothic', textSchrift:'Century Gothic',
    deko:[ { form:'rect', x:0, y:522, w:960, h:18, farbe:'BE185D' } ] },
  { id:'kreide', name:'Wandtafel', bg:'23402F', titel:'FFFFFF', text:'E6F2EA',
    akzente:['FDE68A', 'FCA5A5', '93C5FD', 'BBF7D0', 'F9A8D4', 'FFFFFF'],
    titelSchrift:'Comic Sans MS', textSchrift:'Comic Sans MS',
    deko:[ { form:'rect', x:0, y:0, w:960, h:14, farbe:'8B5A2B' }, { form:'rect', x:0, y:526, w:960, h:14, farbe:'8B5A2B' },
           { form:'rect', x:0, y:0, w:14, h:540, farbe:'8B5A2B' }, { form:'rect', x:946, y:0, w:14, h:540, farbe:'8B5A2B' } ] }
];

/* Standardfarben (wie im Farbmenü von PowerPoint) */
PP.STANDARDFARBEN = [
  { f:'C00000', n:'Dunkelrot' }, { f:'FF0000', n:'Rot' }, { f:'FFC000', n:'Orange' }, { f:'FFFF00', n:'Gelb' },
  { f:'92D050', n:'Hellgrün' }, { f:'00B050', n:'Grün' }, { f:'00B0F0', n:'Hellblau' }, { f:'0070C0', n:'Blau' },
  { f:'002060', n:'Dunkelblau' }, { f:'7030A0', n:'Lila' }
];
PP.GRUNDFARBEN = [ { f:'FFFFFF', n:'Weiss' }, { f:'000000', n:'Schwarz' }, { f:'7F7F7F', n:'Grau' } ];

/* ---------- Übergänge und Animationen (Namen wie im echten PowerPoint) ---------- */
PP.UEBERGAENGE = [
  { id:'ohne', name:'Ohne' }, { id:'verblassen', name:'Verblassen' }, { id:'schieben', name:'Schieben' },
  { id:'wischen', name:'Wischen' }, { id:'teilen', name:'Teilen' }, { id:'aufdecken', name:'Aufdecken' },
  { id:'bedecken', name:'Bedecken' }, { id:'form', name:'Form' }
];
PP.ANIMATIONEN = [
  { id:'ohne', name:'Ohne' }, { id:'erscheinen', name:'Erscheinen', dauer:0 }, { id:'verblassen', name:'Verblassen', dauer:500 },
  { id:'einfliegen', name:'Einfliegen', dauer:500 }, { id:'schweben', name:'Schweben', dauer:1000 },
  { id:'wischen', name:'Wischen', dauer:500 }, { id:'zoom', name:'Zoom', dauer:500 }
];
PP.ANIM_START = [ { id:'klick', name:'Beim Klicken' }, { id:'mit', name:'Mit Vorherigen' }, { id:'nach', name:'Nach Vorherigen' } ];

/* ---------- Formen ---------- */
PP.FORMEN = [
  { id:'rechteck', name:'Rechteck', prst:'rect' }, { id:'abgerundet', name:'Rechteck: abgerundete Ecken', prst:'roundRect' },
  { id:'ellipse', name:'Ellipse', prst:'ellipse' }, { id:'dreieck', name:'Gleichschenkliges Dreieck', prst:'triangle' },
  { id:'pfeil', name:'Pfeil: nach rechts', prst:'rightArrow' }, { id:'stern', name:'Stern: 5 Zacken', prst:'star5' },
  { id:'herz', name:'Herz', prst:'heart' }, { id:'sprechblase', name:'Sprechblase: Rechteck mit abgerundeten Ecken', prst:'wedgeRoundRectCallout' }
];

/* ---------- Piktogramme (Bilder zum Einfügen; sie funktionieren auch ohne Internet) ---------- */
PP.PIKTOGRAMME = [
  { name:'Tiere', zeichen:'🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦅 🦉 🐴 🦄 🐝 🦋 🐌 🐞 🐢 🐍 🦖 🐙 🐬 🐳 🦈 🐟 🐘 🦒 🦓 🦔' },
  { name:'Natur', zeichen:'🌳 🌲 🌴 🌵 🌻 🌷 🌹 🍀 🍁 🍂 🌍 🌋 🏔️ 🌊 ☀️ 🌙 ⭐ ⛅ 🌧️ ⛈️ ❄️ ☃️ 🌈 🔥 💧' },
  { name:'Essen', zeichen:'🍎 🍌 🍓 🍇 🍉 🍒 🥕 🌽 🥦 🍕 🍔 🍟 🌭 🥨 🧀 🍫 🍦 🍰 🧁 🍪 🥐 🍞 🥛 ☕' },
  { name:'Sport und Freizeit', zeichen:'⚽ 🏀 🏈 ⚾ 🎾 🏐 🏓 🏸 ⛷️ 🏂 🏊 🚴 🛹 🏆 🥇 🎮 🎨 🎭 🎸 🎹 🥁 🎤 🎧 📚 🧩 🎲' },
  { name:'Reisen und Orte', zeichen:'🚗 🚌 🚂 🚀 ✈️ 🚁 🚢 ⛵ 🚲 🛴 🏠 🏫 🏰 🗼 🗽 ⛪ 🏟️ 🌉 🎡 ⛺ 🗺️ 🧭' },
  { name:'Schule und Technik', zeichen:'✏️ 📝 📖 📐 📏 🔬 🔭 💡 💻 📱 ⌚ 📷 🎥 🔋 🧲 ⚙️ 🔧 🤖 🧪' },
  { name:'Gefühle und Zeichen', zeichen:'😀 😃 😊 😎 🤔 😮 😢 😡 🥳 👍 👏 🙌 💪 👀 ❤️ 💬 ❓ ❗ ✅ ❌' }
];

/* =====================================================================
   AUFTRÄGE
   Jede Etappe hat Grundaufträge (für alle) und ⭐ Profi-Aufträge (freiwillig, für alle, die schon mehr können).
   Ein Auftrag hakt sich von selbst ab, sobald er erledigt ist (Prüfung: test).
   wo = was «Zeig mir wo» aufleuchten lässt: 'reiter:knopf', 'platz:titel' (Feld auf der Folie; titel = Folie 1, titel2 = eine spätere Folie),
        'folienliste' oder 'auswahl' (das ausgewählte Ding).
   ===================================================================== */
PP.ETAPPEN = [
  { id:'start', titel:'Die erste Folie', kurz:'Erste Folie', auftraege:[
    { id:'titel', text:'Schreibe den Titel deiner Präsentation.',
      wie:'Tippe auf «Titel durch Klicken hinzufügen» und schreibe. Dein Thema wählst du selbst – zum Beispiel ein Tier, ein Land, ein Hobby oder eine Erfindung.',
      wo:'platz:titel', test:H => H.irgendeinText(f => f === 0, 'titel') },
    { id:'untertitel', text:'Schreibe einen Untertitel.',
      wie:'Tippe auf das untere Feld. Zum Beispiel eine Frage, die du beantwortest: «Warum frieren Pinguine nicht?»',
      wo:'platz:untertitel', test:H => H.irgendeinText(null, 'untertitel') },
    { id:'schriftart', profi:true, text:'Gib dem Titel eine andere Schriftart.',
      wie:'Tippe auf den Titel. Dann Start → Schriftart (das Feld mit dem Namen der Schrift).',
      wo:'start:schriftart', test:H => H.elemente(e => e.rolle === 'titel' && e.schrift).length > 0 }
  ]},
  { id:'folien', titel:'Neue Folien', kurz:'Folien', auftraege:[
    { id:'neu', text:'Füge eine neue Folie ein.',
      wie:'Start → Neue Folie. Die neue Folie erscheint links in der Folienübersicht.',
      wo:'start:neueFolie', test:H => H.folien.length >= 2 },
    { id:'titel2', text:'Schreibe einen Titel auf die neue Folie.',
      wie:'Tippe auf «Titel durch Klicken hinzufügen».',
      wo:'platz:titel2', test:H => H.irgendeinText(f => f > 0, 'titel') },
    { id:'stichworte', text:'Schreibe drei Stichworte in das grosse Feld.',
      wie:'Drücke nach jedem Stichwort die Eingabetaste ↵. Stichworte sind kurz – nur ein paar Wörter, keine langen Sätze.',
      wo:'platz:inhalt', test:H => H.elemente(e => /^inhalt/.test(e.rolle || '') && H.absaetze(e) >= 3).length > 0 },
    { id:'zwei', profi:true, text:'Füge eine Folie mit dem Layout «Zwei Inhalte» ein.',
      wie:'Start → beim Knopf «Neue Folie» auf den kleinen Pfeil ▾ tippen → Zwei Inhalte.',
      wo:'start:neueFolieMenu', test:H => H.folien.some(f => f.layout === 'zwei') },
    { id:'verschieben', profi:true, text:'Verschiebe eine Folie an einen anderen Platz.',
      wie:'Halte links in der Folienübersicht eine Folie gedrückt und ziehe sie nach oben oder unten.',
      wo:'folienliste', test:H => H.flag('folieVerschoben') },
    { id:'duplizieren', profi:true, text:'Dupliziere eine Folie.',
      wie:'Halte die Folie links gedrückt (oder Rechtsklick auf die Folie) → Folie duplizieren.',
      wo:'folienliste', test:H => H.flag('folieDupliziert') }
  ]},
  { id:'text', titel:'Text gestalten', kurz:'Text', auftraege:[
    { id:'fett', text:'Mache ein wichtiges Wort fett.',
      wie:'Markiere das Wort (doppelt darauf tippen). Dann Start → F (Fett).',
      wo:'start:fett', test:H => H.texte().some(e => /<(b|strong)\b|font-weight:\s*(bold|[6-9]00)/i.test(e.html || '')) },
    { id:'farbe', text:'Gib einem Wort eine andere Farbe.',
      wie:'Markiere das Wort. Dann Start → beim A mit dem Farbstreifen auf den kleinen Pfeil ▾ → Farbe wählen.',
      wo:'start:schriftfarbeMenu', test:H => H.texte().some(e => /<font[^>]*color|[^-]color:/i.test(e.html || '')) },
    { id:'groesser', text:'Mache einen Titel grösser.',
      wie:'Tippe auf den Titel. Dann Start → A▲ (Schriftgrad vergrössern) oder wähle beim Schriftgrad eine grössere Zahl.',
      wo:'start:groesser', test:H => H.elemente(e => e.rolle === 'titel' && e.gr > H.standardGrad(e)).length > 0 },
    { id:'zentriert', profi:true, text:'Zentriere die Stichworte auf einer Folie.',
      wie:'Tippe in das Feld mit den Stichworten. Dann Start → Zentriert.',
      wo:'start:zentriert', test:H => H.elemente(e => e.typ === 'text' && e.rolle !== 'titel' && e.rolle !== 'untertitel' && e.ausr === 'c' && H.hatText(e)).length > 0 },
    { id:'textfeld', profi:true, text:'Füge ein Textfeld ein und schreibe etwas hinein.',
      wie:'Einfügen → Textfeld. Das Textfeld kannst du überall hinschieben.',
      wo:'einfuegen:textfeld', test:H => H.elemente(e => e.typ === 'text' && !e.rolle && H.hatText(e)).length > 0 },
    { id:'aufzaehlung', profi:true, text:'Nimm in einem Feld die Aufzählungspunkte weg.',
      wie:'Tippe in das Feld mit den Stichworten. Dann Start → Aufzählungszeichen (ausschalten).',
      wo:'start:aufzaehlung', test:H => H.elemente(e => /^inhalt/.test(e.rolle || '') && !e.aufz && H.hatText(e)).length > 0 }
  ]},
  { id:'bilder', titel:'Bilder und Formen', kurz:'Bilder', auftraege:[
    { id:'bild', text:'Füge ein Bild ein.',
      wie:'Einfügen → Piktogramme. Wähle ein Bild und tippe auf «Einfügen».',
      wo:'einfuegen:piktogramme', test:H => H.elemente(e => e.typ === 'bild' || e.typ === 'picto').length > 0 },
    { id:'groesse', text:'Mache das Bild grösser oder kleiner.',
      wie:'Tippe auf das Bild. Ziehe dann an einem runden Punkt in einer Ecke.',
      wo:'auswahl', test:H => H.flag('bildGroesse') },
    { id:'platz', text:'Schiebe das Bild an einen guten Platz.',
      wie:'Halte das Bild gedrückt und ziehe es dorthin, wo es gut passt. Es soll nichts verdecken.',
      wo:'auswahl', test:H => H.flag('bildVerschoben') },
    { id:'foto', profi:true, text:'Füge ein eigenes Foto vom Tablet ein.',
      wie:'Einfügen → Bilder → Dieses Gerät … und ein Foto auswählen.',
      wo:'einfuegen:bilder', test:H => H.elemente(e => e.typ === 'bild').length > 0 },
    { id:'form', profi:true, text:'Füge eine Form ein und gib ihr eine andere Farbe.',
      wie:'Einfügen → Formen. Danach Start → Fülleffekt (Farbeimer) → Farbe wählen.',
      wo:'einfuegen:formen', test:H => H.flag('formGefaerbt') },
    { id:'hintergrund', profi:true, text:'Lege eine Form hinter einen Text.',
      wie:'Tippe auf die Form. Dann Start → Anordnen → In den Hintergrund.',
      wo:'start:anordnen', test:H => H.flag('inDenHintergrund') }
  ]},
  { id:'design', titel:'Design', kurz:'Design', auftraege:[
    { id:'design', text:'Gib deiner Präsentation ein Design.',
      wie:'Entwurf → tippe auf ein Design. Das Design gilt für alle Folien.',
      wo:'entwurf:designs', test:H => H.flag('designGewaehlt') },
    { id:'lesbar', text:'Prüfe: Kann man alles gut lesen?',
      wie:'Schau alle Folien an. Hebt sich die Schrift gut vom Hintergrund ab? Ist sie gross genug? Wenn ja, tippe auf «Geprüft».',
      knopf:'Geprüft', test:H => H.flag('lesbarGeprueft') },
    { id:'drei', profi:true, text:'Probiere drei verschiedene Designs aus und entscheide dich.',
      wie:'Entwurf → nacheinander verschiedene Designs antippen.',
      wo:'entwurf:designs', test:H => (H.flags.designs || []).length >= 3 }
  ]},
  { id:'uebergaenge', titel:'Übergänge', kurz:'Übergänge', auftraege:[
    { id:'uebergang', text:'Gib einer Folie einen Übergang.',
      wie:'Wähle links eine Folie. Dann Übergänge → zum Beispiel Verblassen.',
      wo:'uebergaenge:galerie', test:H => H.folien.some(f => f.uebergang && f.uebergang !== 'ohne') },
    { id:'vorschau', text:'Schau dir den Übergang an.',
      wie:'Übergänge → Vorschau (ganz links).',
      wo:'uebergaenge:vorschau', test:H => H.flag('uebergangVorschau') },
    { id:'alle', profi:true, text:'Gib allen Folien denselben Übergang.',
      wie:'Übergänge → Für alle übernehmen.',
      wo:'uebergaenge:fuerAlle', test:H => H.flag('fuerAlle') }
  ], tipp:'Ein ruhiger Übergang für alle Folien wirkt besser als viele verschiedene.' },
  { id:'animationen', titel:'Animationen', kurz:'Animationen', auftraege:[
    { id:'animation', text:'Gib einem Bild oder Text eine Animation.',
      wie:'Tippe zuerst auf das Bild. Dann Animationen → zum Beispiel Einfliegen. Die kleine Zahl daneben zeigt die Reihenfolge.',
      wo:'animationen:galerie', test:H => H.elemente(e => e.anim).length > 0 },
    { id:'vorschau', text:'Schau dir die Animation an.',
      wie:'Animationen → Vorschau (ganz links).',
      wo:'animationen:vorschau', test:H => H.flag('animVorschau') },
    { id:'reihenfolge', profi:true, text:'Animiere zwei Dinge auf einer Folie und ändere die Reihenfolge.',
      wie:'Tippe auf ein animiertes Ding. Dann Animationen → Früher oder Später.',
      wo:'animationen:frueher', test:H => H.flag('animReihenfolge') },
    { id:'vonselbst', profi:true, text:'Lass eine Animation von selbst starten.',
      wie:'Tippe auf ein animiertes Ding. Dann Animationen → Start: Nach Vorherigen.',
      wo:'animationen:start', test:H => H.elemente(e => e.anim && e.anim.start && e.anim.start !== 'klick').length > 0 }
  ], tipp:'Weniger ist mehr: Animationen sollen helfen, nicht ablenken.' },
  { id:'praesentieren', titel:'Präsentieren', kurz:'Präsentieren', auftraege:[
    { id:'start', text:'Starte deine Präsentation von Anfang an.',
      wie:'Bildschirmpräsentation → Von Beginn an. Weiter: tippen oder Pfeiltaste →. Zurück: Pfeiltaste ←.',
      wo:'praesentation:vonBeginn', test:H => H.flag('showGestartet') },
    { id:'ende', text:'Schau sie bis zum Schluss an.',
      wie:'Am Ende steht «Ende der Bildschirmpräsentation». Tippe dann noch einmal oder drücke Esc.',
      test:H => H.flag('showBisEnde') },
    { id:'aktuelle', profi:true, text:'Starte ab der Folie, die gerade ausgewählt ist.',
      wie:'Bildschirmpräsentation → Ab aktueller Folie.',
      wo:'praesentation:abAktueller', test:H => H.flag('showAbAktueller') }
  ], tipp:'Beim Präsentieren schaust du die Zuschauer an – nicht die Folie.' },
  { id:'speichern', titel:'Speichern und weitermachen', kurz:'Speichern', auftraege:[
    { id:'download', text:'Speichere deine Präsentation als PowerPoint-Datei.',
      wie:'Datei → Herunterladen. Die Datei landet im Ordner «Downloads».',
      wo:'datei', test:H => H.flag('heruntergeladen') },
    { id:'oeffnen', text:'Öffne die Datei im echten PowerPoint und arbeite dort weiter.',
      wie:'Tippe auf die heruntergeladene Datei. Steht oben ein gelber Balken «Geschützte Ansicht»? Dann tippe auf «Bearbeitung aktivieren». Speichere sie danach mit Datei → Speichern unter in deinem Ordner.',
      knopf:'Geschafft', test:H => H.flag('geoeffnet') }
  ]}
];

/* ---------- Präsentations-Check und Tipps (letzter Reiter in der Anleitung) ---------- */
PP.TIPPS = [
  'Sprich frei und schau dein Publikum an. Lies nicht einfach von den Folien ab.',
  'Schreibe Stichworte, keine langen Sätze. Den Rest erzählst du.',
  'Bilder aus dem Internet: Schreibe klein dazu, woher sie sind (Quelle).',
  'Übe deinen Vortrag laut, am besten mit einer Uhr.',
  'Am Schluss: eine Folie mit dem Wichtigsten oder mit «Habt ihr Fragen?».'
];

/* ---------- Nachschlagen: So geht es im echten PowerPoint ---------- */
PP.NACHSCHLAGEN = [
  { gruppe:'Folien', eintraege:[
    { t:'Neue Folie', w:'Start → Neue Folie. Mit dem kleinen Pfeil ▾ wählst du das Layout.', wo:'start:neueFolie' },
    { t:'Layout ändern', w:'Start → Layout → zum Beispiel «Zwei Inhalte».', wo:'start:layout' },
    { t:'Folie löschen, duplizieren', w:'Rechtsklick auf die Folie links in der Übersicht (auf dem Tablet: gedrückt halten) → Folie löschen oder Folie duplizieren.', wo:'folienliste' },
    { t:'Folien verschieben', w:'Links in der Übersicht die Folie an den neuen Platz ziehen.', wo:'folienliste' },
    { t:'Rückgängig', w:'Strg + Z oder der gebogene Pfeil ↶ oben links.', wo:'rueckgaengig' }
  ]},
  { gruppe:'Text', eintraege:[
    { t:'Fett, kursiv, unterstrichen', w:'Text markieren → Start → F, K oder U.', wo:'start:fett' },
    { t:'Schriftgrösse', w:'Start → Schriftgrad (die Zahl) oder A▲ / A▼.', wo:'start:schriftgrad' },
    { t:'Schriftfarbe', w:'Start → A mit dem Farbstreifen → kleiner Pfeil ▾.', wo:'start:schriftfarbeMenu' },
    { t:'Aufzählung', w:'Start → Aufzählungszeichen.', wo:'start:aufzaehlung' },
    { t:'Textfeld', w:'Einfügen → Textfeld. Im echten PowerPoint ziehst du danach auf der Folie ein Rechteck auf.', wo:'einfuegen:textfeld' }
  ]},
  { gruppe:'Bilder und Formen', eintraege:[
    { t:'Bild vom Tablet', w:'Einfügen → Bilder → Dieses Gerät …', wo:'einfuegen:bilder' },
    { t:'Bild aus dem Internet', w:'Einfügen → Bilder → Onlinebilder … oder Stockbilder … (nur im echten PowerPoint). Schreibe die Quelle dazu.', wo:'einfuegen:bilder' },
    { t:'Piktogramme', w:'Einfügen → Piktogramme. Im echten PowerPoint sind es einfarbige Zeichen, die du einfärben kannst.', wo:'einfuegen:piktogramme' },
    { t:'Grösse ändern', w:'Bild antippen, an einem Punkt in der Ecke ziehen.', wo:'auswahl' },
    { t:'Formen', w:'Einfügen → Formen. Farbe: Start → Fülleffekt (oder Formformat → Fülleffekt).', wo:'einfuegen:formen' },
    { t:'Nach vorne, nach hinten', w:'Start → Anordnen → In den Vordergrund / In den Hintergrund.', wo:'start:anordnen' }
  ]},
  { gruppe:'Design', eintraege:[
    { t:'Design wählen', w:'Entwurf → ein Design antippen.', wo:'entwurf:designs' },
    { t:'Designer', w:'Nur im echten PowerPoint: Start → Designer. Er schlägt dir fertige Folien-Ideen vor.', wo:null }
  ]},
  { gruppe:'Übergänge und Animationen', eintraege:[
    { t:'Übergang', w:'Folie wählen → Übergänge → Übergang antippen. «Für alle übernehmen» gibt allen Folien denselben.', wo:'uebergaenge:galerie' },
    { t:'Animation', w:'Bild oder Text antippen → Animationen → Animation antippen.', wo:'animationen:galerie' },
    { t:'Reihenfolge der Animationen', w:'Animationen → Früher / Später. Im echten PowerPoint zeigt der «Animationsbereich» alle Animationen.', wo:'animationen:frueher' }
  ]},
  { gruppe:'Präsentieren und Speichern', eintraege:[
    { t:'Präsentieren', w:'Bildschirmpräsentation → Von Beginn an (Taste F5). Beenden mit Esc.', wo:'praesentation:vonBeginn' },
    { t:'Speichern', w:'Im echten PowerPoint: Datei → Speichern unter. Hier im Übungsraum: Datei → Herunterladen.', wo:'datei' },
    { t:'Gelber Balken «Geschützte Ansicht»', w:'Erscheint bei heruntergeladenen Dateien. Tippe auf «Bearbeitung aktivieren», dann kannst du weiterarbeiten.', wo:null }
  ]}
];
