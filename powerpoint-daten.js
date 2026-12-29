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
   Etappen (eine gemeinsame Präsentation) und Projekte (jedes mit eigener Präsentation).
   Es gibt Grundaufträge (für alle) und ⭐ Profi-Aufträge (freiwillig, für alle, die schon mehr können).
   Ein Auftrag hakt sich von selbst ab, sobald er erledigt ist (Prüfung: test).
   hilfe = Schritte, die «Hilfe» zeigt (Aufbau: siehe uebungsraum.js). Ziele auf der Folie:
        'platz:titel' (leeres Feld), 'text:inhalt' (Feld mit Text), 'bild', 'form', 'feld' (Textfeld), 'animiert', 'sel' (Auswahl),
        'griff' (Punkt zum Ziehen), 'folie:3' (links in der Folienübersicht), 'liste', 'flaeche' (ganze Folie).
   ===================================================================== */
(function(){
  const S = (z, t, bis, extra) => Object.assign({ z, t }, bis ? { bis } : {}, extra || {});
  /* ---------- Bausteine für die Hilfe ---------- */
  /* Zur ersten Folie wechseln, auf die etwas zutrifft */
  const zuFolie = (passt, text, sonst) => S(H => 'folie:' + (H.folien.findIndex((f, i) => passt(H, i)) + 1), text, H => passt(H, H.nr) || !!(sonst && sonst(H)));
  const istInhalt = e => /^inhalt/.test(e.rolle || ''), istTitel = e => e.rolle === 'titel', istFeld = e => e.typ === 'text' && !e.rolle, bildDing = e => e.typ === 'bild' || e.typ === 'picto';
  const mitInhalt = (H, i) => H.hat(i, e => istInhalt(e) && H.hatText(e));
  const mitText = (H, i) => H.hat(i, e => e.typ === 'text' && H.hatText(e));
  const gew = (H, fn) => { const e = H.gewaehlt(); return !!e && fn(e); };
  const Z_TITEL = bsp => S('platz:titel', `Tippe auf dieses Feld und schreibe ${bsp}.`, H => H.titel(H.nr).length >= 2);
  const Z_UNTER = bsp => S('platz:untertitel', `Tippe hier und schreibe ${bsp}.`, H => H.hat(H.nr, e => e.rolle === 'untertitel' && H.text(e).length >= 2));
  const ERSTE = S('folie:1', 'Tippe links auf die erste Folie.', H => H.nr === 0);
  /* Eine Folie mit Titel und k Stichworten – bis n solche Folien da sind */
  const volleFolie = (n, k, titel, was) => {
    const da = H => H.volle(k) >= n, st = (z, t, bis) => S(z, t, H => da(H) || bis(H));
    return [
      st('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.offen(k) > 0 || H.menue()),
      st('@menue:inhalt', 'Tippe auf «Titel und Inhalt».', H => H.offen(k) > 0),
      st(H => 'folie:' + (H.offen(k) + 1), 'Tippe links auf diese Folie. Hier fehlt noch etwas.', H => H.nr === H.offen(k)),
      st('platz:titel', `Tippe hier und schreibe den Titel, zum Beispiel ${titel}.`, H => H.titel(H.nr).length >= 2),
      st('platz:inhalt', `Tippe hier und schreibe ${was}. Nach jedem Stichwort drückst du die Eingabetaste ↵.`, H => H.stichworte(H.nr) >= k)
    ];
  };
  /* Piktogramm einfügen; fertig(H) = es ist schon eines da */
  const PIKTO = (fertig, was) => [
    S('einfuegen:piktogramme', 'Tippe auf «Piktogramme».', H => fertig(H) || H.dialog()),
    S('@dialog:.pk-raster', `Links wählst du ein Thema. Tippe dann auf ${was || 'ein Bild, das passt'}.`, H => fertig(H) || H.dialogWahl(), { vor:H => fertig(H) || H.dialog() }),
    S('@dialog:[data-d="ok"]', 'Tippe auf «Einfügen».', fertig, { vor:H => fertig(H) || H.dialog() })
  ];
  /* Bilder auf n verschiedenen Folien (ab Folie «ab») */
  const BILDER = (n, ab) => [].concat(...Array.from({ length:n }, (_, q) => {
    const da = H => H.mitBild() > q, ohne = (H, i) => i >= (ab == null ? 1 : ab) && !H.hatBild(i);
    return [ zuFolie(ohne, 'Tippe links auf eine Folie, die noch kein Bild hat.', da), ...PIKTO(da) ];
  }));
  const FELD = (text, da) => [
    S('einfuegen:textfeld', 'Tippe auf «Textfeld».', H => da(H) || (!!H.schreibt() && istFeld(H.schreibt()))),
    S('feld', text, da)
  ];
  const DESIGN = S('entwurf:designs', 'Tippe auf ein Design, das zu deinem Thema passt.', H => H.flag('designGewaehlt'));
  const LADEN = [ S('@datei', 'Tippe ganz oben links auf «Datei».'), S('@seite:laden', 'Tippe auf «Als PowerPoint-Datei herunterladen».') ];
  const UEBERGANG = S('uebergaenge:galerie', 'Tippe zum Beispiel auf «Verblassen».', H => (H.folien[H.nr].uebergang || 'ohne') !== 'ohne');
  const BISENDE = t => S('praesentation:vonBeginn', t || 'Tippe auf «Von Beginn an». Tippe dann weiter, bis oben «Ende der Bildschirmpräsentation» steht. Dann tippst du noch einmal.', H => H.flag('showBisEnde'));
  const MARKIERE = (z, t) => S(z, t || 'Tippe in den Text. Tippe dann zweimal schnell auf ein wichtiges Wort. Es wird blau.', H => H.markiert());
  const textZiel = H => mitInhalt(H, H.nr) ? 'text:inhalt' : 'text:titel';
  const fett = e => /<(b|strong)\b|font-weight:\s*(bold|[6-9]00)/i.test(e.html || '');
  /* Sprechblase mit Text darin auf der gleichen Folie */
  const istBlase = e => e.typ === 'form' && e.form === 'sprechblase';
  const blase = (H, i) => H.hat(i, istBlase) && H.hat(i, e => (istBlase(e) || istFeld(e)) && H.hatText(e));      // Text in der Sprechblase oder in einem Textfeld darauf
  const BLASE = [
    S('einfuegen:formen', 'Tippe auf «Formen».', H => H.hat(H.nr, e => e.form === 'sprechblase') || H.menue()),
    S('@menue:sprechblase', 'Tippe auf die Sprechblase.', H => H.hat(H.nr, e => e.form === 'sprechblase')),
    S('form', 'Tippe auf die Sprechblase.', H => gew(H, e => e.form === 'sprechblase') || H.hat(H.nr, e => e.form === 'sprechblase' && e.gefaerbt)),
    S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue() || H.hat(H.nr, e => e.form === 'sprechblase' && e.gefaerbt)),
    S('@menue', 'Wähle eine helle Farbe, zum Beispiel Gelb. So kann man den Text gut lesen.', H => H.hat(H.nr, e => e.form === 'sprechblase' && e.gefaerbt)),
    S('form', 'Tippe zweimal schnell auf die Sprechblase. Schreibe dann den Text hinein.', H => H.hat(H.nr, e => (istBlase(e) || istFeld(e)) && H.text(e).length > 1))
  ];

  /* ---------- Aufträge, die in mehreren Projekten vorkommen ---------- */
  const aDesign = text => ({ id:'design', text:text || 'Wähle ein Design, das zum Thema passt.', wie:'Entwurf → ein Design antippen. Schau nachher alle Folien an: Ist alles gut lesbar?', hilfe:[ DESIGN ], test:H => H.flag('designGewaehlt') });
  const aUebergang = { id:'uebergang', text:'Gib allen Folien den gleichen ruhigen Übergang.', wie:'Übergänge → zum Beispiel Verblassen. Danach «Für alle übernehmen».', hilfe:[ UEBERGANG, S('uebergaenge:fuerAlle', 'Tippe auf «Für alle übernehmen».', H => H.flag('fuerAlle')) ], test:H => H.flag('fuerAlle') };
  const aCheck = { id:'check', text:'Kontrolliere deine Folien.', wie:'Hat jede Folie einen Titel? Sind es Stichworte und keine langen Sätze? Ist die Schrift gross genug und gut lesbar? Hat es genug Bilder? Tippe auf «Kontrollieren», dann sagt dir der Übungsraum, was noch fehlt.', knopf:'Kontrollieren', pruefe:'alles' };
  const aLaden = text => ({ id:'laden', text:text || 'Speichere die Präsentation als PowerPoint-Datei.', wie:'Datei → Herunterladen. Die Datei landet im Ordner «Downloads». Im echten PowerPoint kannst du damit weiterarbeiten.', hilfe:LADEN, test:H => H.flag('heruntergeladen') });
  const aZeigen = (text, wie) => ({ id:'zeigen', text, wie, hilfe:[ BISENDE() ], test:H => H.flag('showBisEnde') });
  const letzte = H => H.folien.length - 1;

  /* =====================================================================
     ETAPPEN
     ===================================================================== */
  PP.ETAPPEN = [
    { id:'start', titel:'Die erste Folie', kurz:'Erste Folie', auftraege:[
      { id:'titel', text:'Schreibe den Titel deiner Präsentation.',
        wie:'Tippe auf «Titel durch Klicken hinzufügen» und schreibe. Dein Thema wählst du selbst – zum Beispiel ein Tier, ein Land, ein Hobby oder eine Erfindung.',
        hilfe:[ ERSTE, S('platz:titel', 'Tippe auf dieses Feld. Schreibe dann dein Thema, zum Beispiel «Pinguine».', H => H.titel(0).length >= 2) ], test:H => H.irgendeinText(f => f === 0, 'titel') },
      { id:'untertitel', text:'Schreibe einen Untertitel.',
        wie:'Tippe auf das untere Feld. Zum Beispiel eine Frage, die du beantwortest: «Warum frieren Pinguine nicht?»',
        hilfe:[ ERSTE, S('platz:untertitel', 'Tippe auf dieses Feld. Schreibe eine Frage, die neugierig macht.', H => H.irgendeinText(null, 'untertitel')) ], test:H => H.irgendeinText(null, 'untertitel') },
      { id:'schriftart', profi:true, text:'Gib dem Titel eine andere Schriftart.',
        wie:'Tippe auf den Titel. Dann Start → Schriftart (das Feld mit dem Namen der Schrift).',
        hilfe:[ S('text:titel', 'Tippe auf den Titel.', H => gew(H, istTitel)), S('start:schriftart', 'Tippe hier und wähle eine andere Schrift.') ], test:H => H.elemente(e => e.rolle === 'titel' && e.schrift).length > 0 }
    ]},
    { id:'folien', titel:'Neue Folien', kurz:'Folien', auftraege:[
      { id:'neu', text:'Füge eine neue Folie ein.',
        wie:'Start → Neue Folie. Die neue Folie erscheint links in der Folienübersicht.',
        hilfe:[ S('start:neueFolie', 'Tippe auf «Neue Folie».', H => H.folien.length >= 2) ], test:H => H.folien.length >= 2 },
      { id:'titel2', text:'Schreibe einen Titel auf die neue Folie.',
        wie:'Tippe auf «Titel durch Klicken hinzufügen». Zum Beispiel «So leben Pinguine».',
        hilfe:[ zuFolie((H, i) => i > 0 && !H.titel(i), 'Tippe links auf die neue Folie.'), S('platz:titel', 'Tippe auf dieses Feld und schreibe den Titel.', H => H.irgendeinText(f => f > 0, 'titel')) ], test:H => H.irgendeinText(f => f > 0, 'titel') },
      { id:'stichworte', text:'Schreibe drei Stichworte in das grosse Feld.',
        wie:'Drücke nach jedem Stichwort die Eingabetaste ↵. Stichworte sind kurz – nur ein paar Wörter, keine langen Sätze.',
        hilfe:[ zuFolie((H, i) => H.hat(i, istInhalt), 'Tippe links auf eine Folie mit einem grossen Textfeld.'), S('platz:inhalt', 'Tippe hier und schreibe das erste Stichwort. Drücke dann die Eingabetaste ↵ und schreibe das nächste.', H => H.elemente(e => istInhalt(e) && H.absaetze(e) >= 3).length > 0) ],
        test:H => H.elemente(e => istInhalt(e) && H.absaetze(e) >= 3).length > 0 },
      { id:'mehr', text:'Mache noch zwei solche Folien: jede mit Titel und mindestens zwei Stichworten.',
        wie:'Überlege zuerst: Was ist an deinem Thema auch noch spannend? Eine Folie = ein Gedanke.',
        hilfe:[ ...volleFolie(2, 2, '«Das fressen sie»', 'zwei Stichworte dazu'), ...volleFolie(3, 2, '«Gefahren»', 'zwei Stichworte dazu') ], test:H => H.volle(2) >= 3 },
      { id:'zwei', profi:true, text:'Füge eine Folie mit dem Layout «Zwei Inhalte» ein.',
        wie:'Start → beim Knopf «Neue Folie» auf den kleinen Pfeil ▾ tippen → Zwei Inhalte.',
        hilfe:[ S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.'), S('@menue:zwei', 'Tippe auf «Zwei Inhalte».') ], test:H => H.folien.some(f => f.layout === 'zwei') },
      { id:'verschieben', profi:true, text:'Verschiebe eine Folie an einen anderen Platz.',
        wie:'Halte links in der Folienübersicht eine Folie gedrückt und ziehe sie nach oben oder unten.',
        hilfe:[ S('liste', 'Halte links eine Folie gedrückt und ziehe sie über eine andere Folie.', H => H.flag('folieVerschoben'), { hell:true, zug:H => ['folie:' + Math.max(2, H.folien.length), 'vor:' + Math.max(1, H.folien.length - 1)] }) ], test:H => H.flag('folieVerschoben') },
      { id:'duplizieren', profi:true, text:'Dupliziere eine Folie.',
        wie:'Rechtsklick auf die Folie links (auf dem Tablet: gedrückt halten) → Folie duplizieren.',
        hilfe:[ S(H => 'folie:' + (H.nr + 1), 'Mache einen Rechtsklick auf diese Folie. Auf dem Tablet hältst du sie einen Moment gedrückt.', H => H.menue() || H.flag('folieDupliziert')), S('@menue:dup', 'Tippe auf «Folie duplizieren».', H => H.flag('folieDupliziert')) ], test:H => H.flag('folieDupliziert') }
    ]},
    { id:'text', titel:'Text gestalten', kurz:'Text', auftraege:[
      { id:'fett', text:'Mache ein wichtiges Wort fett.',
        wie:'Markiere das Wort (zweimal schnell darauf tippen). Dann Start → F (Fett).',
        hilfe:[ zuFolie(mitText, 'Tippe links auf eine Folie mit Text.'), MARKIERE(textZiel), S('start:fett', 'Tippe auf das F. Das heisst «Fett».') ], test:H => H.texte().some(fett) },
      { id:'farbe', text:'Gib einem Wort eine andere Farbe.',
        wie:'Markiere das Wort. Dann Start → beim A mit dem Farbstreifen auf den kleinen Pfeil ▾ → Farbe wählen.',
        hilfe:[ zuFolie(mitText, 'Tippe links auf eine Folie mit Text.'), MARKIERE(textZiel, 'Tippe in den Text. Tippe dann zweimal schnell auf ein Wort. Es wird blau.'), S('start:schriftfarbeMenu', 'Tippe beim A auf den kleinen Pfeil ▾.'), S('@menue', 'Wähle eine Farbe, die man gut lesen kann.') ], test:H => H.texte().some(e => /<font[^>]*color|[^-]color:/i.test(e.html || '')) },
      { id:'groesser', text:'Mache einen Titel grösser.',
        wie:'Tippe auf den Titel. Dann Start → A▲ (Schriftgrad vergrössern) oder wähle beim Schriftgrad eine grössere Zahl.',
        hilfe:[ zuFolie((H, i) => !!H.titel(i), 'Tippe links auf eine Folie mit einem Titel.'), S('text:titel', 'Tippe auf den Titel.', H => gew(H, istTitel)), S('start:groesser', 'Tippe auf das grosse A mit dem Pfeil nach oben. Du kannst auch mehrmals tippen.') ], test:H => H.elemente(e => e.rolle === 'titel' && e.gr > H.standardGrad(e)).length > 0 },
      { id:'zentriert', profi:true, text:'Zentriere die Stichworte auf einer Folie.',
        wie:'Tippe in das Feld mit den Stichworten. Dann Start → Zentriert.',
        hilfe:[ zuFolie(mitInhalt, 'Tippe links auf eine Folie mit Stichworten.'), S('text:inhalt', 'Tippe in das Feld mit den Stichworten.', H => gew(H, istInhalt)), S('start:zentriert', 'Tippe auf «Zentriert».') ], test:H => H.elemente(e => e.typ === 'text' && e.rolle !== 'titel' && e.rolle !== 'untertitel' && e.ausr === 'c' && H.hatText(e)).length > 0 },
      { id:'textfeld', profi:true, text:'Füge ein Textfeld ein und schreibe etwas hinein.',
        wie:'Einfügen → Textfeld. Das Textfeld kannst du überall hinschieben.',
        hilfe:FELD('Schreibe jetzt etwas in das Textfeld.', H => H.elemente(e => istFeld(e) && H.text(e).length > 1).length > 0), test:H => H.elemente(e => istFeld(e) && H.hatText(e)).length > 0 },
      { id:'aufzaehlung', profi:true, text:'Nimm in einem Feld die Aufzählungspunkte weg.',
        wie:'Tippe in das Feld mit den Stichworten. Dann Start → Aufzählungszeichen (ausschalten).',
        hilfe:[ zuFolie(mitInhalt, 'Tippe links auf eine Folie mit Stichworten.'), S('text:inhalt', 'Tippe in das Feld mit den Stichworten.', H => gew(H, istInhalt)), S('start:aufzaehlung', 'Tippe auf «Aufzählungszeichen». Damit schaltest du die Punkte aus.') ], test:H => H.elemente(e => istInhalt(e) && !e.aufz && H.hatText(e)).length > 0 }
    ]},
    { id:'bilder', titel:'Bilder und Formen', kurz:'Bilder', auftraege:[
      { id:'bild', text:'Füge ein Bild ein.',
        wie:'Einfügen → Piktogramme. Wähle ein Bild und tippe auf «Einfügen».',
        hilfe:PIKTO(H => H.elemente(bildDing).length > 0), test:H => H.elemente(bildDing).length > 0 },
      { id:'groesse', text:'Mache das Bild grösser oder kleiner.',
        wie:'Tippe auf das Bild. Ziehe dann an einem runden Punkt in einer Ecke.',
        hilfe:[ zuFolie((H, i) => H.hatBild(i), 'Tippe links auf die Folie mit dem Bild.'), S('bild', 'Tippe auf das Bild.', H => gew(H, bildDing)), S('griff', 'Drücke auf diesen runden Punkt, halte ihn gedrückt und ziehe.', H => H.flag('bildGroesse'), { zug:['griff', 'griffweiter'], vor:H => gew(H, bildDing) }) ], test:H => H.flag('bildGroesse') },
      { id:'platz', text:'Schiebe das Bild an einen guten Platz.',
        wie:'Halte das Bild gedrückt und ziehe es dorthin, wo es gut passt. Es soll nichts verdecken.',
        hilfe:[ zuFolie((H, i) => H.hatBild(i), 'Tippe links auf die Folie mit dem Bild.'), S('bild', 'Drücke mitten auf das Bild, halte es gedrückt und ziehe es an einen guten Platz.', H => H.flag('bildVerschoben'), { zug:['bild', 'punkt:82,74'] }) ], test:H => H.flag('bildVerschoben') },
      { id:'nocheins', text:'Füge auf einer anderen Folie auch ein passendes Bild ein.',
        wie:'Wähle links zuerst die andere Folie. Dann Einfügen → Piktogramme.',
        hilfe:BILDER(2, 0), test:H => H.mitBild() >= 2 },
      { id:'foto', profi:true, text:'Füge ein eigenes Foto vom Tablet ein.',
        wie:'Einfügen → Bilder → Dieses Gerät … und ein Foto auswählen.',
        hilfe:[ S('einfuegen:bilder', 'Tippe auf «Bilder».', H => H.menue() || H.elemente(e => e.typ === 'bild').length > 0), S('@menue:geraet', 'Tippe auf «Dieses Gerät …». Wähle dann ein Foto und tippe auf «Öffnen».'), S('flaeche', 'Wähle ein Foto und tippe auf «Öffnen». Dann erscheint es hier.', H => H.elemente(e => e.typ === 'bild').length > 0) ], test:H => H.elemente(e => e.typ === 'bild').length > 0 },
      { id:'form', profi:true, text:'Füge eine Form ein und gib ihr eine andere Farbe.',
        wie:'Einfügen → Formen. Danach Start → Fülleffekt (Farbeimer) → Farbe wählen.',
        hilfe:[ S('einfuegen:formen', 'Tippe auf «Formen».', H => H.menue() || H.hat(H.nr, e => e.typ === 'form')), S('@menue', 'Tippe auf eine Form, die dir gefällt.', H => H.hat(H.nr, e => e.typ === 'form')), S('form', 'Tippe auf die Form.', H => gew(H, e => e.typ === 'form')), S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue()), S('@menue', 'Wähle eine Farbe.') ], test:H => H.flag('formGefaerbt') },
      { id:'hintergrund', profi:true, text:'Lege eine Form hinter einen Text.',
        wie:'Schiebe die Form auf einen Text. Dann Start → Anordnen → In den Hintergrund.',
        hilfe:[ zuFolie((H, i) => H.hat(i, e => e.typ === 'form'), 'Tippe links auf eine Folie mit einer Form. Es gibt noch keine? Dann füge zuerst eine ein: Einfügen → Formen.'), S('form', 'Tippe auf die Form.', H => gew(H, e => e.typ === 'form')), S('start:anordnen', 'Tippe auf «Anordnen».'), S('@menue:hinten', 'Tippe auf «In den Hintergrund».') ], test:H => H.flag('inDenHintergrund') }
    ]},
    { id:'design', titel:'Design', kurz:'Design', auftraege:[
      { id:'design', text:'Gib deiner Präsentation ein Design.',
        wie:'Entwurf → tippe auf ein Design. Das Design gilt für alle Folien.',
        hilfe:[ DESIGN ], test:H => H.flag('designGewaehlt') },
      { id:'lesbar', text:'Prüfe: Kann man alles gut lesen?',
        wie:'Schau alle Folien an. Hebt sich die Schrift gut vom Hintergrund ab? Ist sie gross genug? Wenn ja, tippe auf «Geprüft».',
        knopf:'Geprüft', pruefe:'lesbar', test:H => H.flag('lesbarGeprueft') },
      { id:'drei', profi:true, text:'Probiere drei verschiedene Designs aus und entscheide dich.',
        wie:'Entwurf → nacheinander verschiedene Designs antippen.',
        hilfe:[ S('entwurf:designs', H => `Tippe auf ein Design. Du hast schon ${(H.flags.designs || []).length} von 3 ausprobiert.`, H => (H.flags.designs || []).length >= 3) ], test:H => (H.flags.designs || []).length >= 3 }
    ]},
    { id:'uebergaenge', titel:'Übergänge', kurz:'Übergänge', auftraege:[
      { id:'uebergang', text:'Gib einer Folie einen Übergang.',
        wie:'Wähle links eine Folie. Dann Übergänge → zum Beispiel Verblassen.',
        hilfe:[ UEBERGANG ], test:H => H.folien.some(f => f.uebergang && f.uebergang !== 'ohne') },
      { id:'vorschau', text:'Schau dir den Übergang an.',
        wie:'Übergänge → Vorschau (ganz links).',
        hilfe:[ zuFolie((H, i) => (H.folien[i].uebergang || 'ohne') !== 'ohne', 'Tippe links auf eine Folie mit einem Übergang. Sie hat einen kleinen Stern ★.'), S('uebergaenge:vorschau', 'Tippe auf «Vorschau».') ], test:H => H.flag('uebergangVorschau') },
      { id:'alle', profi:true, text:'Gib allen Folien denselben Übergang.',
        wie:'Übergänge → Für alle übernehmen.',
        hilfe:aUebergang.hilfe, test:H => H.flag('fuerAlle') }
    ], tipp:'Ein ruhiger Übergang für alle Folien wirkt besser als viele verschiedene.' },
    { id:'animationen', titel:'Animationen', kurz:'Animationen', auftraege:[
      { id:'animation', text:'Gib einem Bild oder Text eine Animation.',
        wie:'Tippe zuerst auf das Bild. Dann Animationen → zum Beispiel Einfliegen. Die kleine Zahl daneben zeigt die Reihenfolge.',
        hilfe:[ zuFolie((H, i) => H.hatBild(i), 'Tippe links auf eine Folie mit einem Bild.'), S('bild', 'Tippe auf das Bild.', H => gew(H, bildDing)), S('animationen:galerie', 'Tippe zum Beispiel auf «Einfliegen».', H => gew(H, e => !!e.anim), { vor:H => !!H.gewaehlt() }) ], test:H => H.elemente(e => e.anim).length > 0 },
      { id:'vorschau', text:'Schau dir die Animation an.',
        wie:'Animationen → Vorschau (ganz links).',
        hilfe:[ zuFolie((H, i) => H.hat(i, e => e.anim), 'Tippe links auf die Folie mit der Animation.'), S('animationen:vorschau', 'Tippe auf «Vorschau».') ], test:H => H.flag('animVorschau') },
      { id:'reihenfolge', profi:true, text:'Animiere zwei Dinge auf einer Folie und ändere die Reihenfolge.',
        wie:'Tippe auf ein animiertes Ding. Dann Animationen → Früher oder Später.',
        hilfe:[ zuFolie((H, i) => H.hat(i, e => e.anim && e.typ !== 'text') && !!H.titel(i), 'Tippe links auf eine Folie mit einer Animation und einem Titel.'), S('text:titel', 'Tippe jetzt auf den Titel.', H => gew(H, istTitel)), S('animationen:galerie', 'Gib auch dem Titel eine Animation. Tippe zum Beispiel auf «Wischen».', H => gew(H, e => !!e.anim), { vor:H => !!H.gewaehlt() }), S('animationen:frueher', 'Tippe auf «Früher». Jetzt kommt der Titel zuerst.', H => H.flag('animReihenfolge')) ], test:H => H.flag('animReihenfolge') },
      { id:'vonselbst', profi:true, text:'Lass eine Animation von selbst starten.',
        wie:'Tippe auf ein animiertes Ding. Dann Animationen → Start: Nach Vorherigen.',
        hilfe:[ zuFolie((H, i) => H.hat(i, e => e.anim), 'Tippe links auf eine Folie mit einer Animation.'), S('animiert', 'Tippe auf etwas mit einer Animation. Es hat eine kleine Zahl.', H => gew(H, e => !!e.anim)), S('animationen:start', 'Tippe hier und wähle «Nach Vorherigen».', H => gew(H, e => e.anim && e.anim.start && e.anim.start !== 'klick')) ], test:H => H.elemente(e => e.anim && e.anim.start && e.anim.start !== 'klick').length > 0 }
    ], tipp:'Weniger ist mehr: Animationen sollen helfen, nicht ablenken.' },
    { id:'praesentieren', titel:'Präsentieren', kurz:'Präsentieren', auftraege:[
      { id:'start', text:'Starte deine Präsentation von Anfang an.',
        wie:'Bildschirmpräsentation → Von Beginn an. Weiter: tippen oder Pfeiltaste →. Zurück: Pfeiltaste ←.',
        hilfe:[ S('praesentation:vonBeginn', 'Tippe auf «Von Beginn an». Weiter kommst du mit Tippen oder mit der Pfeiltaste →.') ], test:H => H.flag('showGestartet') },
      { id:'ende', text:'Schau sie bis zum Schluss an.',
        wie:'Am Ende steht «Ende der Bildschirmpräsentation». Tippe dann noch einmal oder drücke Esc.',
        hilfe:[ BISENDE() ], test:H => H.flag('showBisEnde') },
      { id:'aktuelle', profi:true, text:'Starte ab der Folie, die gerade ausgewählt ist.',
        wie:'Wähle links eine Folie, aber nicht die erste. Dann Bildschirmpräsentation → Ab aktueller Folie.',
        hilfe:[ zuFolie((H, i) => i > 0, 'Tippe links auf diese Folie.'), S('praesentation:abAktueller', 'Tippe auf «Ab aktueller Folie». Mit Esc hörst du wieder auf.') ], test:H => H.flag('showAbAktueller') }
    ], tipp:'Beim Präsentieren schaust du die Zuschauer an – nicht die Folie.' },
    { id:'speichern', titel:'Speichern und weitermachen', kurz:'Speichern', auftraege:[
      { id:'download', text:'Speichere deine Präsentation als PowerPoint-Datei.',
        wie:'Datei → Herunterladen. Die Datei landet im Ordner «Downloads».',
        hilfe:LADEN, test:H => H.flag('heruntergeladen') },
      { id:'oeffnen', text:'Öffne die Datei im echten PowerPoint und arbeite dort weiter.',
        wie:'Tippe auf die heruntergeladene Datei. Steht oben ein gelber Balken «Geschützte Ansicht»? Dann tippe auf «Bearbeitung aktivieren». Speichere sie danach mit Datei → Speichern unter in deinem Ordner.',
        knopf:'Geschafft', test:H => H.flag('geoeffnet') }
    ]}
  ];

  /* =====================================================================
     PROJEKTE – aus dem Schulalltag, jedes mit eigener Präsentation
     ===================================================================== */
  const fragen = H => H.mit((f, i) => i > 0 && /\?/.test(H.titel(i)) && f.els.some(e => istInhalt(e) && H.absaetze(e) >= 3));
  const frageFolie = (H, i) => i > 0 && /\?/.test(H.titel(i));
  const verschieden = (H, was) => new Set(H.folien.map((f, i) => frageFolie(H, i) ? was(f, i) : '').filter(Boolean)).size;
  const loesung = (H, i) => H.auf(i).find(e => istFeld(e) && H.text(e).length > 0);
  const unten = e => e.y + e.h / 2 > 380;
  const szenen = H => H.mit((f, i) => i > 0 && f.layout === 'leer' && f.els.filter(bildDing).length >= 2);
  const szenenText = H => new Set(H.folien.map((f, i) => { const e = f.layout === 'leer' && f.els.filter(x => istFeld(x) && unten(x) && H.text(x).length > 5)[0]; return e ? H.text(e) : ''; }).filter(Boolean)).size;
  const fotoFolien = H => H.mit((f, i) => i > 0 && f.layout === 'nurtitel' && H.titel(i).length > 1 && H.hatBild(i));
  const grosseBilder = H => H.mit((f, i) => i > 0 && f.els.some(e => bildDing(e) && Math.max(e.w, e.h) >= 230));

  PP.PROJEKTE = [
    { id:'vortrag', titel:'Vortrag', icon:'🎤', kurz:'Titel, Übersicht, drei Teile, Quellen, Schluss', text:'Bereite einen kurzen Vortrag vor, zum Beispiel für NMG. Nimm ein Thema, über das du etwas weisst oder ein Buch hast.', auftraege:[
      { id:'titel', text:'Titelfolie: Schreibe dein Thema und darunter eine Frage, die neugierig macht.', wie:'Zum Beispiel «Vulkane» und «Warum spuckt ein Berg Feuer?»', hilfe:[ ERSTE, Z_TITEL('dein Thema'), Z_UNTER('eine Frage, die neugierig macht') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'ueberblick', text:'Zweite Folie: Zeige, worum es geht. Schreibe drei Punkte.', wie:'Titel zum Beispiel «Darum geht es». Die drei Punkte sind die drei Teile von deinem Vortrag.', hilfe:volleFolie(1, 3, '«Darum geht es»', 'die drei Teile von deinem Vortrag'), test:H => H.volle(3) >= 1 },
      { id:'teile', text:'Mache für jeden der drei Teile eine eigene Folie mit Titel und drei Stichworten.', wie:'Suche in einem Buch oder in einem Heft. Schreibe nur Stichworte auf, die du selbst verstehst und erklären kannst.', hilfe:[ ...volleFolie(2, 3, '«So entsteht ein Vulkan»', 'drei Stichworte zum ersten Teil'), ...volleFolie(3, 3, 'den Namen vom zweiten Teil', 'drei Stichworte zum zweiten Teil'), ...volleFolie(4, 3, 'den Namen vom dritten Teil', 'drei Stichworte zum dritten Teil') ], test:H => H.volle(3) >= 4 },
      { id:'bilder', text:'Füge auf mindestens vier Folien ein passendes Bild ein.', wie:'Einfügen → Piktogramme oder Bilder. Das Bild soll zeigen, worüber du sprichst.', hilfe:BILDER(4, 0), test:H => H.mitBild() >= 4 },
      { id:'zahl', text:'Zeige etwas Besonderes riesengross: eine Zahl oder ein Wort im Schriftgrad 66.', wie:'Zum Beispiel «1200 °C». Einfügen → Textfeld, schreiben, dann Start → Schriftgrad → 66. Ziehe es an einen freien Platz.', hilfe:[ zuFolie((H, i) => i > 0, 'Tippe links auf die Folie, zu der die Zahl passt.'), ...FELD('Schreibe deine Zahl oder dein Wort.', H => H.hat(H.nr, e => istFeld(e) && H.text(e).length > 0)), S('feld', 'Tippe auf das Textfeld.', H => gew(H, istFeld)), S('start:schriftgrad', 'Wähle hier die Zahl 66.', H => gew(H, e => istFeld(e) && e.gr >= 60)) ], test:H => H.elemente(e => istFeld(e) && e.gr >= 60 && H.hatText(e)).length > 0 },
      { id:'wichtig', text:'Mache auf drei Folien das wichtigste Wort fett.', wie:'Zweimal schnell auf das Wort tippen, dann F.', hilfe:[].concat(...[1, 2, 3].map(n => { const da = H => H.mit(f => f.els.some(e => istInhalt(e) && fett(e))) >= n; return [ zuFolie((H, i) => mitInhalt(H, i) && !H.hat(i, e => istInhalt(e) && fett(e)), 'Tippe links auf eine Folie, auf der noch nichts fett ist.', da), S('text:inhalt', 'Tippe in die Stichworte. Tippe dann zweimal schnell auf das wichtigste Wort.', H => da(H) || H.markiert()), S('start:fett', 'Tippe auf das F.', da, { vor:H => da(H) || H.markiert() }) ]; })), test:H => H.mit(f => f.els.some(e => istInhalt(e) && fett(e))) >= 3 },
      { id:'quellen', text:'Mache eine Folie «Quellen»: Woher weisst du das alles?', wie:'Buch: Titel und Seite. Internet: Name oder Adresse der Seite. So können andere nachschauen.', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H) || H.offen(1) > 0), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.offen(1) > 0 || H.menue()), S('@menue:inhalt', 'Tippe auf «Titel und Inhalt».', H => H.offen(1) > 0), S('platz:titel', 'Schreibe hier «Quellen».', H => /quelle/i.test(H.titel(H.nr))), S('platz:inhalt', 'Schreibe hier, wo du nachgeschaut hast.', H => H.stichworte(H.nr) >= 1) ], test:H => H.mit((f, i) => /quelle/i.test(H.titel(i)) && H.stichworte(i) >= 1) > 0 },
      { id:'schluss', text:'Letzte Folie: ein guter Schluss, zum Beispiel «Habt ihr Fragen?»', wie:'Du kannst auch «Danke fürs Zuhören» schreiben oder das Wichtigste nochmals in einem Satz.', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H)), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => !H.titel(letzte(H)) || schlussTitel(H) || H.menue()), S('@menue:nurtitel', 'Tippe auf «Nur Titel».', H => !H.titel(letzte(H)) || schlussTitel(H)), S('platz:titel', 'Schreibe hier deinen Schluss, zum Beispiel «Habt ihr Fragen?».', schlussTitel) ], test:schlussTitel },
      aDesign(), aUebergang, aCheck,
      aZeigen('Übe deinen Vortrag: Starte die Präsentation und sprich laut dazu.', 'Bildschirmpräsentation → Von Beginn an. Lies die Stichworte nicht ab, sondern erzähle.'),
      aLaden(),
      { id:'zeit', profi:true, text:'Miss die Zeit: Dein Vortrag soll 3 bis 5 Minuten dauern.', wie:'Nimm eine Uhr. Zu kurz? Erzähle zu jedem Stichwort ein Beispiel. Zu lang? Lass etwas weg.', knopf:'Gemessen' },
      { id:'karten', profi:true, text:'Schreibe auf ein Blatt zu jeder Folie zwei Sätze, die du sagen willst.', wie:'Die Sätze stehen auf deinem Blatt, nicht auf den Folien. Beim Vortragen schaust du nur kurz darauf.', knopf:'Geschrieben' }
    ], ideen:['Baue ein kleines Quiz ein: drei Fragen an die Klasse.', 'Ersetze ein Piktogramm durch ein eigenes Foto oder eine Zeichnung, die du fotografiert hast.'] },

    { id:'buch', titel:'Buchvorstellung', icon:'📚', kurz:'Figuren, Handlung, Lieblingsstelle, Meinung', text:'Stelle der Klasse ein Buch vor, das du gelesen hast. Die anderen sollen Lust bekommen, es auch zu lesen.', auftraege:[
      { id:'titel', text:'Titelfolie: Schreibe den Titel vom Buch und darunter, wer es geschrieben hat.', wie:'Beides steht vorne auf dem Buch.', hilfe:[ ERSTE, Z_TITEL('den Titel vom Buch'), Z_UNTER('den Namen der Autorin oder des Autors') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'figuren', text:'Wer kommt vor? Stelle die wichtigsten Figuren mit drei Stichworten vor.', wie:'Zum Beispiel: Name, Alter, was die Figur besonders macht.', hilfe:volleFolie(1, 3, '«Die Hauptfiguren»', 'drei Stichworte zu den Figuren'), test:H => H.volle(3) >= 1 },
      { id:'inhalt', text:'Worum geht es? Schreibe drei Stichworte. Verrate den Schluss nicht!', wie:'Wo spielt die Geschichte? Was ist das Problem? Was wollen die Figuren?', hilfe:volleFolie(2, 3, '«Darum geht es»', 'drei Stichworte zur Geschichte'), test:H => H.volle(3) >= 2 },
      { id:'stelle', text:'Mache eine Folie zu deiner Lieblingsstelle.', wie:'Drei Stichworte: Was passiert? Auf welcher Seite? Warum gefällt sie dir?', hilfe:volleFolie(3, 3, '«Meine Lieblingsstelle»', 'drei Stichworte zu dieser Stelle'), test:H => H.volle(3) >= 3 },
      { id:'meinung', text:'Wie findest du das Buch? Schreibe drei Gründe.', wie:'Zum Beispiel: spannend von Anfang an, lustige Sprache, etwas zu lang.', hilfe:volleFolie(4, 3, '«So finde ich das Buch»', 'drei Gründe'), test:H => H.volle(3) >= 4 },
      { id:'sterne', text:'Gib dem Buch 1 bis 5 Sterne. Füge sie auf der Folie mit deiner Meinung ein.', wie:'Einfügen → Formen → Stern. Mehrere Sterne: Stern antippen, Strg + C, dann Strg + V.', hilfe:[ S('folie:5', 'Tippe links auf die Folie mit deiner Meinung.', H => H.nr >= 4 || H.folien.length < 5), S('einfuegen:formen', 'Tippe auf «Formen».', H => H.menue() || H.hat(H.nr, e => e.form === 'stern')), S('@menue:stern', 'Tippe auf den Stern.', H => H.hat(H.nr, e => e.form === 'stern')) ], test:H => H.elemente(e => e.form === 'stern').length > 0 },
      { id:'sternfarbe', text:'Gib den Sternen eine passende Farbe und ziehe sie an einen freien Platz.', wie:'Stern antippen → Start → Fülleffekt ▾ → zum Beispiel Orange oder Gelb.', hilfe:[ zuFolie((H, i) => H.hat(i, e => e.form === 'stern'), 'Tippe links auf die Folie mit dem Stern.'), S('form', 'Tippe auf den Stern.', H => gew(H, e => e.typ === 'form')), S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue() || H.flag('formGefaerbt')), S('@menue', 'Wähle zum Beispiel Orange.', H => H.flag('formGefaerbt')), S('form', 'Ziehe den Stern an einen freien Platz.', null, { weiter:true, zug:['form', 'punkt:86,80'] }) ], test:H => H.flag('formGefaerbt') },
      { id:'bilder', text:'Füge auf mindestens drei Folien ein passendes Bild ein.', wie:'Zum Beispiel ein Tier, ein Haus oder ein Gegenstand aus der Geschichte.', hilfe:BILDER(3, 0), test:H => H.mitBild() >= 3 },
      { id:'schrift', text:'Gestalte den Titel auf der ersten Folie mit einer Schriftart, die zum Buch passt.', wie:'Lustig, spannend oder altmodisch? Titel antippen → Start → Schriftart.', hilfe:[ ERSTE, S('text:titel', 'Tippe auf den Titel.', H => gew(H, istTitel)), S('start:schriftart', 'Tippe hier und wähle eine Schrift.') ], test:H => H.hat(0, e => istTitel(e) && !!e.schrift) },
      aDesign(), aUebergang, aCheck,
      aZeigen('Übe die Buchvorstellung: Starte die Präsentation und sprich laut dazu.', 'Bildschirmpräsentation → Von Beginn an. Lies am Schluss eine kurze Stelle aus dem Buch vor.'),
      aLaden(),
      { id:'anim', profi:true, text:'Lass die Sterne erst erscheinen, wenn du tippst.', wie:'Stern antippen → Animationen → Zoom. So bleibt es bis zum Schluss spannend.', hilfe:[ zuFolie((H, i) => H.hat(i, e => e.form === 'stern'), 'Tippe links auf die Folie mit dem Stern.'), S('form', 'Tippe auf den Stern.', H => gew(H, e => e.typ === 'form')), S('animationen:galerie', 'Tippe zum Beispiel auf «Zoom».', H => gew(H, e => !!e.anim), { vor:H => !!H.gewaehlt() }) ], test:H => H.elemente(e => e.form === 'stern' && e.anim).length > 0 },
      { id:'zwei', profi:true, text:'Vergleiche auf einer Folie mit «Zwei Inhalte»: Was hat dir gefallen, was nicht?', wie:'Start → Neue Folie ▾ → Zwei Inhalte. Links das Gute, rechts das andere.', hilfe:[ S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || H.folien.some(f => f.layout === 'zwei')), S('@menue:zwei', 'Tippe auf «Zwei Inhalte».', H => H.folien.some(f => f.layout === 'zwei')), zuFolie((H, i) => H.folien[i].layout === 'zwei', 'Tippe links auf diese Folie.'), Z_TITEL('zum Beispiel «Gut und weniger gut»'), S('platz:inhalt', 'Schreibe hier, was dir gefallen hat.', H => H.hat(H.nr, e => e.rolle === 'inhalt' && H.hatText(e))), S('platz:inhalt2', 'Schreibe hier, was dir weniger gefallen hat.', H => H.hat(H.nr, e => e.rolle === 'inhalt2' && H.hatText(e))) ], test:H => H.folien.some(f => f.layout === 'zwei' && f.els.filter(e => istInhalt(e) && H.hatText(e)).length >= 2) }
    ], ideen:['Mache noch eine Folie: «Dieses Buch passt zu dir, wenn du … magst».', 'Stelle auf die gleiche Art einen Film, ein Hörbuch oder ein Spiel vor.'] },

    { id:'quiz', titel:'Quiz für die Klasse', icon:'❓', kurz:'Fünf Fragen, die Lösung erscheint beim Tippen', text:'Baue ein Quiz mit fünf Fragen. Die Lösung erscheint erst, wenn du tippst. Danach kannst du es mit anderen Kindern spielen.', auftraege:[
      { id:'titel', text:'Titelfolie: Wie heisst dein Quiz?', wie:'Zum Beispiel «Das grosse Tier-Quiz» und darunter «5 Fragen für Schlaue».', hilfe:[ ERSTE, Z_TITEL('den Namen von deinem Quiz'), Z_UNTER('zum Beispiel «5 Fragen für Schlaue»') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'frage', text:'Erste Frage: Schreibe die Frage in den Titel und darunter drei Antworten.', wie:'Vergiss das Fragezeichen nicht. Schreibe A, B und C vor die Antworten. Nur eine Antwort ist richtig.', bsp:'Welches Tier schläft im Stehen?  A Hund  B Pferd  C Igel', hilfe:volleFolie(1, 3, '«Welches Tier schläft im Stehen?»', 'drei Antworten: A …, B … und C …'), test:H => fragen(H) >= 1 },
      { id:'punkte', text:'Nimm bei den Antworten die Aufzählungspunkte weg.', wie:'In die Antworten tippen → Start → Aufzählungszeichen. A, B und C reichen.', hilfe:[ zuFolie(frageFolie, 'Tippe links auf die Folie mit der Frage.'), S('text:inhalt', 'Tippe in die Antworten.', H => gew(H, istInhalt)), S('start:aufzaehlung', 'Tippe auf «Aufzählungszeichen». Damit schaltest du die Punkte aus.', H => gew(H, e => istInhalt(e) && !e.aufz)) ], test:H => H.elemente(e => istInhalt(e) && !e.aufz && H.hatText(e)).length > 0 },
      { id:'loesung', text:'Schreibe die richtige Antwort in ein Textfeld, gross und unten auf der Folie.', wie:'Einfügen → Textfeld. Zum Beispiel «Richtig ist B». Dann Schriftgrad 32 und nach unten ziehen.', hilfe:[ zuFolie(frageFolie, 'Tippe links auf die Folie mit der Frage.'), ...FELD('Schreibe die Lösung, zum Beispiel «Richtig ist B».', H => H.hat(H.nr, e => istFeld(e) && H.text(e).length > 1)), S('feld', 'Tippe auf das Textfeld.', H => gew(H, istFeld)), S('start:schriftgrad', 'Wähle hier die Zahl 32.', H => H.hat(H.nr, e => istFeld(e) && e.gr >= 24)), S('sel', 'Drücke auf den Rand vom Textfeld, halte ihn gedrückt und ziehe es nach unten.', H => H.hat(H.nr, e => istFeld(e) && unten(e)), { zug:['selrand', 'punkt:50,86'], vor:H => gew(H, istFeld) || H.hat(H.nr, e => istFeld(e) && unten(e)) }) ], test:H => H.mit((f, i) => frageFolie(H, i) && f.els.some(e => istFeld(e) && H.hatText(e) && e.gr >= 24 && unten(e))) >= 1 },
      { id:'erscheinen', text:'Die Lösung soll erst erscheinen, wenn du tippst.', wie:'Textfeld antippen → Animationen → Erscheinen.', hilfe:[ zuFolie((H, i) => frageFolie(H, i) && !!loesung(H, i), 'Tippe links auf die Folie mit der Frage.'), S('feld', 'Tippe auf die Lösung.', H => gew(H, istFeld)), S('animationen:galerie', 'Tippe auf «Erscheinen».', H => gew(H, e => !!e.anim), { vor:H => !!H.gewaehlt() }) ], test:H => H.mit((f, i) => frageFolie(H, i) && f.els.some(e => istFeld(e) && e.anim)) >= 1 },
      { id:'fuenf', text:'Dupliziere die Folie, bis du fünf Fragen hast. Ändere überall Frage, Antworten und Lösung.', wie:'Rechtsklick auf die Folie links → Folie duplizieren. So musst du nichts neu einstellen: Die Animation ist schon dabei.', hilfe:[].concat(...[2, 3, 4, 5].map(n => { const da = H => verschieden(H, (f, i) => H.titel(i)) >= n && verschieden(H, f => f.els.filter(istInhalt).map(e => H.text(e)).join('|')) >= n; return [
        S(H => 'folie:' + (H.nr + 1), 'Mache einen Rechtsklick auf diese Folie. Auf dem Tablet hältst du sie einen Moment gedrückt.', H => da(H) || H.menue() || H.mit((f, i) => frageFolie(H, i)) >= n),
        S('@menue:dup', 'Tippe auf «Folie duplizieren».', H => da(H) || H.mit((f, i) => frageFolie(H, i)) >= n),
        S('text:titel', H => `Frage ${n}: Drücke in diesem Feld Strg + A und schreibe eine neue Frage mit Fragezeichen.`, H => da(H) || verschieden(H, (f, i) => H.titel(i)) >= n),
        S('text:inhalt', 'Drücke auch hier Strg + A und schreibe drei neue Antworten.', da),
        S('feld', 'Stimmt die Lösung noch? Tippe hinein und ändere den Buchstaben.', null, { weiter:true })
      ]; })), test:H => fragen(H) >= 5 && verschieden(H, (f, i) => H.titel(i)) >= 5 && verschieden(H, f => f.els.filter(istInhalt).map(e => H.text(e)).join('|')) >= 5 },
      { id:'bilder', text:'Füge bei mindestens drei Fragen ein passendes Bild ein.', wie:'Achtung: Das Bild darf die Lösung nicht verraten!', hilfe:BILDER(3, 1), test:H => H.mitBild() >= 3 },
      { id:'schluss', text:'Letzte Folie: Zeige, was die Punkte bedeuten. Schreibe drei Zeilen.', wie:'Titel zum Beispiel «Wie viele hast du richtig». Darunter: «5: Superhirn», «3 bis 4: sehr gut», «0 bis 2: probiere es nochmals».', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H)), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || !loesung(H, letzte(H))), S('@menue:inhalt', 'Tippe auf «Titel und Inhalt».', H => !loesung(H, letzte(H))), S('platz:titel', 'Schreibe hier «Wie viele hast du richtig».', H => H.titel(H.nr).length > 1), S('platz:inhalt', 'Schreibe drei Zeilen, zum Beispiel «5: Superhirn».', H => H.stichworte(H.nr) >= 3) ], test:H => H.folien.length > 5 && !loesung(H, letzte(H)) && H.titel(letzte(H)).length > 1 && H.stichworte(letzte(H)) >= 3 },
      aDesign('Wähle ein Design, das zu deinem Quiz passt.'),
      aZeigen('Teste dein Quiz bis zum Schluss: Erscheint die Lösung wirklich erst nach dem Tippen?', 'Bildschirmpräsentation → Von Beginn an. Kontrolliere auch, ob alle Lösungen stimmen.'),
      aLaden('Speichere dein Quiz als PowerPoint-Datei.'),
      { id:'spielen', profi:true, text:'Spiele dein Quiz mit einem anderen Kind.', wie:'Frage nachher: War eine Frage zu leicht, zu schwierig oder nicht klar? Verbessere sie.', knopf:'Gespielt' },
      { id:'uebergang', profi:true, text:'Gib allen Folien den gleichen Übergang.', wie:aUebergang.wie, hilfe:aUebergang.hilfe, test:aUebergang.test }
    ], ideen:['Mache noch fünf Fragen zu einem Thema, das ihr gerade in der Schule habt.', 'Baue eine Schätzfrage ein: Wer am nächsten ist, bekommt den Punkt.'] },

    { id:'anleitung', titel:'Anleitung: So geht’s', icon:'🛠️', kurz:'Etwas Schritt für Schritt erklären', text:'Erkläre etwas, das du gut kannst: einen Papierflieger falten, einen Fruchtsalat machen, ein Spiel spielen, einen Zaubertrick … Jeder Schritt bekommt eine Folie.', auftraege:[
      { id:'titel', text:'Titelfolie: Was erklärst du?', wie:'Zum Beispiel «So faltest du einen Papierflieger» und darunter «In vier Schritten».', hilfe:[ ERSTE, Z_TITEL('zum Beispiel «So machst du einen Fruchtsalat»'), Z_UNTER('zum Beispiel «In vier Schritten»') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'material', text:'Was braucht man? Schreibe mindestens drei Dinge auf.', wie:'Titel «Das brauchst du». Schreibe auch, wie viel: «3 Äpfel», «1 Blatt Papier».', hilfe:volleFolie(1, 3, '«Das brauchst du»', 'drei Dinge, die man braucht'), test:H => H.mit((f, i) => i > 0 && H.titel(i).length > 1 && H.stichworte(i) >= 3) >= 1 },
      { id:'schritte', text:'Mache vier Folien: auf jeder ein Schritt mit Titel und kurzem Text.', wie:'Titel «1. Schritt», «2. Schritt» … Schreibe so, dass man es gleich nachmachen kann: «Schneide die Äpfel in kleine Stücke».', hilfe:[].concat(...[1, 2, 3, 4].map(n => volleFolie(n + 1, 1, `«${n}. Schritt»`, 'kurz, was man tun muss'))), test:H => H.volle(1) >= 5 },
      { id:'bilder', text:'Füge auf mindestens vier Folien ein passendes Bild ein.', wie:'Einfügen → Piktogramme. Noch besser sind eigene Fotos: Einfügen → Bilder → Dieses Gerät.', hilfe:BILDER(4, 1), test:H => H.mitBild() >= 4 },
      { id:'pfeile', text:'Zeige auf zwei Folien mit einem Pfeil auf etwas Wichtiges.', wie:'Einfügen → Formen → Pfeil. Ziehe ihn an den richtigen Platz.', hilfe:[].concat(...[1, 2].map(n => { const da = H => H.mit(f => f.els.some(e => e.form === 'pfeil')) >= n; return [ zuFolie((H, i) => i > 1 && !H.hat(i, e => e.form === 'pfeil'), 'Tippe links auf eine Folie mit einem Schritt.', da), S('einfuegen:formen', 'Tippe auf «Formen».', H => da(H) || H.menue()), S('@menue:pfeil', 'Tippe auf den Pfeil.', da), S('form', 'Ziehe den Pfeil dorthin, wo er etwas Wichtiges zeigt.', null, { weiter:true, zug:['form', 'punkt:62,70'] }) ]; })), test:H => H.mit(f => f.els.some(e => e.form === 'pfeil')) >= 2 },
      { id:'pfeilfarbe', text:'Gib den Pfeilen eine Farbe, die auffällt.', wie:'Pfeil antippen → Start → Fülleffekt ▾ → Farbe wählen.', hilfe:[ zuFolie((H, i) => H.hat(i, e => e.form === 'pfeil'), 'Tippe links auf eine Folie mit einem Pfeil.'), S('form', 'Tippe auf den Pfeil.', H => gew(H, e => e.typ === 'form')), S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue() || H.flag('formGefaerbt')), S('@menue', 'Wähle eine Farbe, die auffällt.', H => H.flag('formGefaerbt')) ], test:H => H.flag('formGefaerbt') },
      { id:'tipp', text:'Gib einen Tipp in einer Sprechblase.', wie:'Einfügen → Formen → Sprechblase. Gib ihr eine helle Farbe. Tippe dann zweimal schnell darauf und schreibe den Tipp hinein: «Vorsicht mit dem Messer!»', hilfe:[ zuFolie((H, i) => i > 1, 'Tippe links auf die Folie, zu der dein Tipp passt.'), ...BLASE ], test:H => H.mit((f, i) => blase(H, i)) >= 1 },
      { id:'tippgross', text:'Mache den Text in der Sprechblase gross genug: Schriftgrad 24.', wie:'Sprechblase antippen → Start → Schriftgrad → 24. Passt der Text nicht hinein? Dann ziehe die Sprechblase an einer Ecke grösser.', hilfe:[ zuFolie(blase, 'Tippe links auf die Folie mit der Sprechblase.'), S(H => H.hat(H.nr, e => istBlase(e) && H.hatText(e)) ? 'form' : 'feld', 'Tippe auf die Sprechblase.', H => gew(H, e => (istBlase(e) || istFeld(e)) && H.hatText(e))), S('start:schriftgrad', 'Wähle hier die Zahl 24.', H => gew(H, e => (istBlase(e) || istFeld(e)) && e.gr >= 20)) ], test:H => H.mit((f, i) => blase(H, i) && f.els.filter(e => (istFeld(e) || istBlase(e)) && H.hatText(e)).every(e => e.gr >= 20)) >= 1 },
      { id:'schluss', text:'Letzte Folie: Zeige, wie es am Schluss aussieht, mit Titel und Bild.', wie:'Titel zum Beispiel «Fertig!» Dazu ein schönes Bild.', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H)), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || H.folien[letzte(H)].layout === 'nurtitel'), S('@menue:nurtitel', 'Tippe auf «Nur Titel».', H => H.folien[letzte(H)].layout === 'nurtitel'), Z_TITEL('zum Beispiel «Fertig!»'), ...PIKTO(H => H.hatBild(letzte(H))) ], test:H => H.folien.length >= 7 && H.titel(letzte(H)).length > 1 && H.hatBild(letzte(H)) && H.folien[letzte(H)].layout === 'nurtitel' },
      { id:'reihenfolge', text:'Lies alles nochmals: Stimmt die Reihenfolge? Fehlt ein Schritt?', wie:'Falsche Reihenfolge? Ziehe die Folie links in der Übersicht an den richtigen Platz.', knopf:'Stimmt' },
      aDesign(), aUebergang,
      aZeigen('Schau deine Anleitung als Präsentation an.', 'Bildschirmpräsentation → Von Beginn an.'),
      aLaden('Speichere deine Anleitung als PowerPoint-Datei.'),
      { id:'probe', profi:true, text:'Lass ein anderes Kind deine Anleitung ausprobieren.', wie:'Sag dabei nichts. Wo kommt das Kind nicht weiter? Verbessere diese Folie.', knopf:'Ausprobiert' }
    ], ideen:['Mache eine zweite Anleitung: «So funktioniert unser Ämtli» oder «So geht unser Pausenspiel».', 'Lass die Pfeile mit einer Animation erscheinen.'] },

    { id:'lager', titel:'Klassenlager oder Ausflug', icon:'🏕️', kurz:'Ein Rückblick mit grossen Bildern', text:'Mache einen Rückblick auf ein Klassenlager, eine Schulreise oder einen Ausflug. Die Eltern oder andere Klassen sollen sehen, was ihr erlebt habt.', auftraege:[
      { id:'titel', text:'Titelfolie: Wo wart ihr? Schreibe darunter, wann das war.', wie:'Zum Beispiel «Unser Klassenlager in Flims» und «5. bis 9. Juni».', hilfe:[ ERSTE, Z_TITEL('zum Beispiel «Unser Klassenlager in Flims»'), Z_UNTER('wann das war') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'programm', text:'Was habt ihr alles gemacht? Schreibe mindestens vier Stichworte.', wie:'Titel zum Beispiel «Unser Programm». Stichworte: Wanderung, Lagerfeuer, Schwimmbad, Disco …', hilfe:volleFolie(1, 4, '«Unser Programm»', 'vier Dinge, die ihr gemacht habt'), test:H => H.volle(4) >= 1 },
      { id:'fotos', text:'Mache drei Folien mit dem Layout «Nur Titel»: oben ein kurzer Titel, darunter ein Bild.', wie:'Start → Neue Folie ▾ → Nur Titel. Dann Einfügen → Piktogramme oder ein eigenes Foto.', hilfe:[].concat(...[1, 2, 3].map(n => { const da = H => fotoFolien(H) >= n, halb = H => H.folien.findIndex((f, i) => i > 0 && f.layout === 'nurtitel' && (H.titel(i).length < 2 || !H.hatBild(i))); return [
        S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => da(H) || H.menue() || halb(H) > 0),
        S('@menue:nurtitel', 'Tippe auf «Nur Titel».', H => da(H) || halb(H) > 0),
        S(H => 'folie:' + (halb(H) + 1), 'Tippe links auf diese Folie. Hier fehlt noch etwas.', H => da(H) || H.nr === halb(H)),
        S('platz:titel', `Schreibe hier einen kurzen Titel, zum Beispiel ${['«Die lange Wanderung»', '«Am Lagerfeuer»', '«Im Schwimmbad»'][n - 1]}.`, H => da(H) || H.titel(H.nr).length > 1),
        ...PIKTO(H => da(H) || H.hatBild(H.nr))
      ]; })), test:H => fotoFolien(H) >= 3 },
      { id:'gross', text:'Mache die drei Bilder schön gross.', wie:'Bild antippen und an einem runden Punkt in der Ecke ziehen. Danach in die Mitte schieben.', hilfe:[].concat(...[1, 2, 3].map(n => { const da = H => grosseBilder(H) >= n; return [ zuFolie((H, i) => i > 0 && H.hatBild(i) && !H.hat(i, e => bildDing(e) && Math.max(e.w, e.h) >= 230), 'Tippe links auf eine Folie mit einem kleinen Bild.', da), S('bild', 'Tippe auf das Bild.', H => da(H) || gew(H, bildDing)), S('griff', 'Drücke auf diesen runden Punkt, halte ihn gedrückt und ziehe, bis das Bild schön gross ist.', da, { zug:['griff', 'griffweit'], vor:H => da(H) || gew(H, bildDing) }) ]; })), test:H => grosseBilder(H) >= 3 },
      { id:'lustig', text:'Was war lustig? Schreibe es auf einer Bild-Folie in eine Sprechblase.', wie:'Einfügen → Formen → Sprechblase. Gib ihr eine helle Farbe. Tippe dann zweimal schnell darauf und schreibe: «Wer hat die Marshmallows gegessen?»', hilfe:[ zuFolie((H, i) => i > 0 && H.hatBild(i), 'Tippe links auf eine Folie mit einem Bild.'), ...BLASE ], test:H => H.mit((f, i) => blase(H, i)) >= 1 },
      { id:'zoom', text:'Lass ein Bild mit der Animation «Zoom» erscheinen.', wie:'Bild antippen → Animationen → Zoom.', hilfe:[ zuFolie((H, i) => i > 0 && H.hatBild(i), 'Tippe links auf eine Folie mit einem Bild.'), S('bild', 'Tippe auf das Bild.', H => gew(H, bildDing)), S('animationen:galerie', 'Tippe auf «Zoom».', H => gew(H, e => e.anim && e.anim.art === 'zoom'), { vor:H => !!H.gewaehlt() }) ], test:H => H.elemente(e => bildDing(e) && e.anim && e.anim.art === 'zoom').length > 0 },
      { id:'danke', text:'Letzte Folie: Sage Danke und füge ein Herz ein.', wie:'Zum Beispiel «Danke an alle, die für uns gekocht haben!» Das Herz findest du bei Einfügen → Formen.', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H)), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || !H.hatBild(letzte(H))), S('@menue:nurtitel', 'Tippe auf «Nur Titel».', H => !H.hatBild(letzte(H))), Z_TITEL('zum Beispiel «Danke für das tolle Lager!»'), S('einfuegen:formen', 'Tippe auf «Formen».', H => H.menue() || H.hat(letzte(H), e => e.form === 'herz')), S('@menue:herz', 'Tippe auf das Herz.', H => H.hat(letzte(H), e => e.form === 'herz')) ], test:H => H.folien.length > 4 && H.titel(letzte(H)).length > 1 && H.hat(letzte(H), e => e.form === 'herz') },
      aDesign('Wähle ein Design, das zu eurem Ausflug passt.'), aUebergang,
      aZeigen('Schau deinen Rückblick bis zum Schluss an.', 'Bildschirmpräsentation → Von Beginn an.'),
      aLaden('Speichere deinen Rückblick als PowerPoint-Datei.'),
      { id:'foto', profi:true, text:'Füge ein eigenes Foto ein.', wie:'Einfügen → Bilder → Dieses Gerät. Sind andere Kinder darauf? Dann frage sie zuerst, ob das für sie gut ist.', hilfe:[ S('einfuegen:bilder', 'Tippe auf «Bilder».', H => H.menue() || H.elemente(e => e.typ === 'bild').length > 0), S('@menue:geraet', 'Tippe auf «Dieses Gerät …». Wähle dann ein Foto und tippe auf «Öffnen».'), S('flaeche', 'Wähle ein Foto und tippe auf «Öffnen». Dann erscheint es hier.', H => H.elemente(e => e.typ === 'bild').length > 0) ], test:H => H.elemente(e => e.typ === 'bild').length > 0 },
      { id:'selbst', profi:true, text:'Lass die Animation von selbst starten.', wie:'Bild mit Animation antippen → Animationen → Start: Nach Vorherigen.', hilfe:[ zuFolie((H, i) => H.hat(i, e => e.anim), 'Tippe links auf die Folie mit der Animation.'), S('animiert', 'Tippe auf das Bild mit der kleinen Zahl.', H => gew(H, e => !!e.anim)), S('animationen:start', 'Tippe hier und wähle «Nach Vorherigen».', H => gew(H, e => e.anim && e.anim.start && e.anim.start !== 'klick')) ], test:H => H.elemente(e => e.anim && e.anim.start && e.anim.start !== 'klick').length > 0 }
    ], ideen:['Mache noch eine Folie: «Das nehmen wir beim nächsten Mal mit».', 'Plane mit PowerPoint euren Traum-Ausflug: Wohin, wie, was kostet es?'] },

    { id:'geschichte', titel:'Bildergeschichte', icon:'💬', kurz:'Ein Comic mit Figuren und Sprechblasen', text:'Erfinde eine kleine Geschichte in fünf Bildern. Jede Folie ist eine Szene, wie in einem Comic.', auftraege:[
      { id:'titel', text:'Titelfolie: Wie heisst deine Geschichte?', wie:'Zum Beispiel «Der Fuchs und die verschwundene Pizza» und darunter «Eine Bildergeschichte».', hilfe:[ ERSTE, Z_TITEL('den Titel von deiner Geschichte'), Z_UNTER('zum Beispiel «Eine Bildergeschichte»') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'figur', text:'Wähle deine Hauptfigur und füge sie auf der Titelfolie ein.', wie:'Einfügen → Piktogramme → Tiere oder Gefühle.', hilfe:[ ERSTE, ...PIKTO(H => H.hatBild(0), 'deine Hauptfigur') ], test:H => H.hatBild(0) },
      { id:'szene', text:'Erste Szene: Mache eine leere Folie mit deiner Figur und noch einem zweiten Bild.', wie:'Start → Neue Folie ▾ → Leer. Dann zweimal Einfügen → Piktogramme, zum Beispiel Fuchs und Pizza.', hilfe:[ S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || H.folien.some(f => f.layout === 'leer')), S('@menue:leer', 'Tippe auf «Leer».', H => H.folien.some(f => f.layout === 'leer')), zuFolie((H, i) => H.folien[i].layout === 'leer', 'Tippe links auf die leere Folie.'), ...PIKTO(H => H.auf(H.nr).filter(bildDing).length >= 1, 'deine Hauptfigur'), ...PIKTO(H => H.auf(H.nr).filter(bildDing).length >= 2, 'ein zweites Bild für die Szene') ], test:H => szenen(H) >= 1 },
      { id:'platz', text:'Ziehe die Figuren auseinander und mache eine davon grösser.', wie:'Bild gedrückt halten und ziehen. Grösser wird es, wenn du an einem Punkt in der Ecke ziehst.', hilfe:[ zuFolie((H, i) => H.folien[i].layout === 'leer', 'Tippe links auf die Folie mit der Szene.'), S('bild', 'Drücke mitten auf das Bild, halte es gedrückt und ziehe es zur Seite.', H => H.flag('bildVerschoben'), { zug:['bild', 'punkt:78,58'] }), S('bild', 'Tippe auf das Bild.', H => gew(H, bildDing)), S('griff', 'Drücke auf diesen runden Punkt, halte ihn gedrückt und ziehe.', H => H.flag('bildGroesse'), { zug:['griff', 'griffweiter'], vor:H => gew(H, bildDing) }) ], test:H => H.flag('bildVerschoben') && H.flag('bildGroesse') },
      { id:'boden', text:'Baue einen Boden: ein breites, farbiges Rechteck ganz im Hintergrund.', wie:'Einfügen → Formen → Rechteck. Farbe: Start → Fülleffekt ▾. Nach hinten: Start → Anordnen → In den Hintergrund. Dann unten auf der ganzen Breite aufziehen.', hilfe:[ zuFolie((H, i) => H.folien[i].layout === 'leer', 'Tippe links auf die Folie mit der Szene.'), S('einfuegen:formen', 'Tippe auf «Formen».', H => H.menue() || H.hat(H.nr, e => e.form === 'rechteck')), S('@menue:rechteck', 'Tippe auf das Rechteck.', H => H.hat(H.nr, e => e.form === 'rechteck')), S('form', 'Tippe auf das Rechteck.', H => gew(H, e => e.typ === 'form')), S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue() || H.flag('formGefaerbt')), S('@menue', 'Wähle eine Farbe für den Boden, zum Beispiel Grün.', H => H.flag('formGefaerbt')), S('start:anordnen', 'Tippe auf «Anordnen».', H => H.menue() || H.flag('inDenHintergrund'), { vor:H => gew(H, e => e.typ === 'form') || H.flag('inDenHintergrund') }), S('@menue:hinten', 'Tippe auf «In den Hintergrund».', H => H.flag('inDenHintergrund')), S('form', 'Schiebe das Rechteck nach unten links. Ziehe es dann an einem Punkt, bis es so breit ist wie die Folie.', null, { weiter:true }) ], test:H => H.flag('formGefaerbt') && H.flag('inDenHintergrund') && H.elemente(e => e.form === 'rechteck').length > 0 },
      { id:'sprechen', text:'Lass deine Figur etwas sagen: Sprechblase mit Text.', wie:'Einfügen → Formen → Sprechblase. Gib ihr eine helle Farbe. Tippe dann zweimal schnell darauf und schreibe.', hilfe:[ zuFolie((H, i) => H.folien[i].layout === 'leer', 'Tippe links auf die Folie mit der Szene.'), ...BLASE ], test:H => H.mit((f, i) => blase(H, i)) >= 1 },
      { id:'szenen', text:'Dupliziere die Szene, bis du fünf hast. Ändere jede ein wenig, damit die Geschichte weitergeht.', wie:'Rechtsklick auf die Folie links → Folie duplizieren. Dann Figuren verschieben, grösser machen oder ein neues Bild dazunehmen.', hilfe:[].concat(...[2, 3, 4, 5].map(n => { const da = H => szenen(H) >= n; return [ S(H => 'folie:' + (H.nr + 1), 'Mache einen Rechtsklick auf diese Folie. Auf dem Tablet hältst du sie einen Moment gedrückt.', H => da(H) || H.menue()), S('@menue:dup', 'Tippe auf «Folie duplizieren».', da), S('flaeche', `Szene ${n}: Was passiert jetzt? Verschiebe die Bilder oder füge ein neues ein.`, null, { weiter:true }) ]; })), test:H => szenen(H) >= 5 },
      { id:'erzaehlen', text:'Schreibe unten auf jede Szene einen Satz, der die Geschichte erzählt.', wie:'Einfügen → Textfeld. Ziehe es ganz nach unten. Fünf Szenen, fünf verschiedene Sätze.', hilfe:[].concat(...[1, 2, 3, 4, 5].map(n => { const da = H => szenenText(H) >= n, hat = (H, i) => H.hat(i, e => istFeld(e) && unten(e) && H.text(e).length > 5), ohne = (H, i) => H.folien[i].layout === 'leer' && !hat(H, i); return [ zuFolie(ohne, 'Tippe links auf eine Szene, bei der unten noch kein Satz steht.', da), S('einfuegen:textfeld', 'Tippe auf «Textfeld».', H => da(H) || (!!H.schreibt() && istFeld(H.schreibt()))), S('feld', 'Schreibe einen Satz: Was passiert hier?', H => da(H) || gew(H, e => istFeld(e) && H.text(e).length > 5)), S('sel', 'Drücke auf den Rand vom Textfeld, halte ihn gedrückt und ziehe es nach unten.', H => da(H) || hat(H, H.nr), { zug:['selrand', 'punkt:50,91'] }) ]; })), test:H => szenenText(H) >= 5 },
      { id:'bewegung', text:'Lass in einer Szene ein Bild hineinfliegen.', wie:'Bild antippen → Animationen → Einfliegen.', hilfe:[ zuFolie((H, i) => H.folien[i].layout === 'leer' && H.hatBild(i), 'Tippe links auf eine Szene.'), S('bild', 'Tippe auf das Bild.', H => gew(H, bildDing)), S('animationen:galerie', 'Tippe auf «Einfliegen».', H => gew(H, e => !!e.anim), { vor:H => !!H.gewaehlt() }) ], test:H => H.elemente(e => bildDing(e) && e.anim).length > 0 },
      { id:'ende', text:'Letzte Folie: Schreibe gross «Ende».', wie:'Start → Neue Folie ▾ → Titelfolie. Du kannst auch einen lustigen Schlusssatz schreiben.', hilfe:[ S(H => 'folie:' + H.folien.length, 'Tippe links auf die letzte Folie.', H => H.nr === letzte(H)), S('start:neueFolieMenu', 'Tippe unten bei «Neue Folie» auf den kleinen Pfeil ▾.', H => H.menue() || H.folien[letzte(H)].layout !== 'leer'), S('@menue:titel', 'Tippe auf «Titelfolie».', H => H.folien[letzte(H)].layout !== 'leer'), Z_TITEL('«Ende»') ], test:H => H.folien.length > 5 && /ende/i.test(H.titel(letzte(H))) },
      aUebergang,
      aZeigen('Schau deine Geschichte wie einen Film an.', 'Bildschirmpräsentation → Von Beginn an.'),
      aLaden('Speichere deine Geschichte als PowerPoint-Datei.'),
      { id:'vorlesen', profi:true, text:'Lies deine Geschichte einem anderen Kind vor und tippe dabei weiter.', wie:'Sprich die Figuren mit verschiedenen Stimmen.', knopf:'Vorgelesen' }
    ], ideen:['Erzähle eine bekannte Geschichte oder eine Sage in fünf Bildern nach.', 'Mache einen zweiten Teil: Wie geht die Geschichte weiter?'] },

    { id:'eigenes', titel:'Eigene Idee', icon:'✨', kurz:'Hobby, Verein, Lieblingsort – du entscheidest', text:'Jetzt bestimmst du selbst: dein Hobby, dein Lieblingsort, eine Erfindung, ein Land … Deine Präsentation soll alles haben, was du gelernt hast.', auftraege:[
      { id:'plan', text:'Überlege auf Papier: Was soll auf welche Folie?', wie:'Zeichne sechs kleine Rechtecke. Schreibe in jedes, was dort hinkommt.', knopf:'Geplant' },
      { id:'titel', text:'Titelfolie mit Titel und Untertitel.', wie:'Der Titel soll neugierig machen.', hilfe:[ ERSTE, Z_TITEL('deinen Titel'), Z_UNTER('etwas, das neugierig macht') ], test:H => H.titel(0).length > 1 && H.hat(0, e => e.rolle === 'untertitel' && H.hatText(e)) },
      { id:'folien', text:'Mindestens sechs Folien, davon vier mit Titel und Stichworten.', wie:'Eine Folie = ein Gedanke. Höchstens sechs Stichworte pro Folie.', hilfe:[ ...volleFolie(1, 2, 'das erste Thema', 'zwei Stichworte'), ...volleFolie(2, 2, 'das zweite Thema', 'zwei Stichworte'), ...volleFolie(3, 2, 'das dritte Thema', 'zwei Stichworte'), ...volleFolie(4, 2, 'das vierte Thema', 'zwei Stichworte'), S('start:neueFolie', 'Mache noch eine Folie, zum Beispiel für den Schluss. Tippe auf «Neue Folie».', H => H.folien.length >= 6), S('platz:titel', 'Schreibe auch hier einen Titel.', H => H.titel(H.nr).length > 1) ], test:H => H.volle(2) >= 4 && H.folien.length >= 6 },
      { id:'bilder', text:'Auf mindestens drei Folien ein Bild.', wie:'Einfügen → Piktogramme oder Bilder.', hilfe:BILDER(3, 0), test:H => H.mitBild() >= 3 },
      { id:'form', text:'Mindestens eine Form in einer passenden Farbe.', wie:'Einfügen → Formen, dann Start → Fülleffekt ▾.', hilfe:[ S('einfuegen:formen', 'Tippe auf «Formen».', H => H.menue() || H.hat(H.nr, e => e.typ === 'form')), S('@menue', 'Tippe auf eine Form.', H => H.hat(H.nr, e => e.typ === 'form')), S('form', 'Tippe auf die Form.', H => gew(H, e => e.typ === 'form')), S('start:fuelleffektMenu', 'Tippe bei «Fülleffekt» auf den kleinen Pfeil ▾.', H => H.menue()), S('@menue', 'Wähle eine Farbe.') ], test:H => H.flag('formGefaerbt') },
      { id:'betont', text:'Mindestens zwei wichtige Wörter fett oder farbig.', wie:'Wort markieren, dann F oder Schriftfarbe.', hilfe:[].concat(...[1, 2].map(n => { const zahl = H => H.texte().reduce((s, e) => s + ((e.html || '').match(/<(b|strong|font)\b/gi) || []).length, 0), da = H => zahl(H) >= n; return [ zuFolie(mitInhalt, 'Tippe links auf eine Folie mit Stichworten.', da), S('text:inhalt', n === 1 ? 'Tippe in den Text. Tippe dann zweimal schnell auf ein wichtiges Wort.' : 'Tippe zweimal schnell auf ein anderes wichtiges Wort.', H => da(H) || (H.markiert() && !H.markiertFett())), S('start:fett', 'Tippe auf das F.', da, { vor:H => da(H) || H.markiert() }) ]; })), test:H => H.texte().reduce((s, e) => s + ((e.html || '').match(/<(b|strong|font)\b/gi) || []).length, 0) >= 2 },
      aDesign(), aUebergang, aCheck,
      aZeigen('Schau deine Präsentation bis zum Schluss an.', 'Bildschirmpräsentation → Von Beginn an.'),
      aLaden(),
      { id:'partner', profi:true, text:'Zeige sie einem anderen Kind und frage: Was ist gut, was kann ich verbessern?', wie:'Verbessere danach mindestens eine Sache.', knopf:'Verbessert' }
    ], ideen:['Zeige deine Präsentation der Klasse.', 'Baue am Schluss eine Quizfrage ein.'] }
  ];
  /* Schluss-Folie vom Vortrag */
  function schlussTitel(H){ const t = H.titel(letzte(H)); return H.folien.length > 4 && !/quelle/i.test(t) && /\?|frage|danke|schluss|ende|wichtigste|merk/i.test(t); }
})();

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
    { t:'Neue Folie', w:'Start → Neue Folie. Mit dem kleinen Pfeil ▾ wählst du das Layout.', wo:'start:neueFolieMenu' },
    { t:'Layout ändern', w:'Start → Layout → zum Beispiel «Zwei Inhalte».', wo:'start:layout' },
    { t:'Folie löschen, duplizieren', w:'Rechtsklick auf die Folie links in der Übersicht (auf dem Tablet: gedrückt halten) → Folie löschen oder Folie duplizieren.', wo:'liste' },
    { t:'Folien verschieben', w:'Links in der Übersicht die Folie an den neuen Platz ziehen.', wo:'liste' },
    { t:'Rückgängig', w:'Strg + Z oder der gebogene Pfeil ↶ oben links.', wo:'@rueck' }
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
    { t:'Grösse ändern', w:'Bild antippen, an einem Punkt in der Ecke ziehen.', wo:'bild' },
    { t:'Formen', w:'Einfügen → Formen. Farbe: Start → Fülleffekt (oder Formformat → Fülleffekt).', wo:'einfuegen:formen' },
    { t:'Text in einer Form', w:'Form antippen und losschreiben. Auf dem Tablet: zweimal schnell auf die Form tippen.', wo:'form' },
    { t:'Nach vorne, nach hinten', w:'Start → Anordnen → In den Vordergrund / In den Hintergrund.', wo:'start:anordnen' }
  ]},
  { gruppe:'Design', eintraege:[
    { t:'Design wählen', w:'Entwurf → ein Design antippen.', wo:'entwurf:designs' },
    { t:'Designer', w:'Nur im echten PowerPoint: Start → Designer. Er schlägt dir fertige Folien-Ideen vor.', wo:null }
  ]},
  { gruppe:'Übergänge und Animationen', eintraege:[
    { t:'Übergang', w:'Folie wählen → Übergänge → Übergang antippen. «Für alle übernehmen» gibt allen Folien denselben. In neueren Versionen heisst der Knopf «Auf alle anwenden».', wo:'uebergaenge:galerie' },
    { t:'Animation', w:'Bild oder Text antippen → Animationen → Animation antippen.', wo:'animationen:galerie' },
    { t:'Reihenfolge der Animationen', w:'Animationen → Früher / Später. Im echten PowerPoint zeigt der «Animationsbereich» alle Animationen.', wo:'animationen:frueher' }
  ]},
  { gruppe:'Präsentieren und Speichern', eintraege:[
    { t:'Präsentieren', w:'Bildschirmpräsentation → Von Beginn an (Taste F5). Beenden mit Esc.', wo:'praesentation:vonBeginn' },
    { t:'Speichern', w:'Im echten PowerPoint: Datei → Speichern unter. Hier im Übungsraum: Datei → Herunterladen.', wo:'@datei' },
    { t:'Gelber Balken «Geschützte Ansicht»', w:'Erscheint bei heruntergeladenen Dateien. Tippe auf «Bearbeitung aktivieren», dann kannst du weiterarbeiten.', wo:null }
  ]}
];
