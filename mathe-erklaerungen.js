/* Kurze Erklärungen zu den Mathe-Plänen (seit 17.12.2026, Wunsch René: «wie die gelben Seiten im Buch»).
   Das Portal (index.html) zeigt in jeder Kachel der Box «Mathepläne» einen Knopf 💡. Er öffnet ein Fenster mit diesen Erklärungen.
   Nur Pläne, die hier stehen, bekommen den Knopf. Schlüssel = Name des Plans wie in index.html.

   Inhalt nach dem Lehrmittel (Mathematik 6 Primarstufe): Themenbuch S. 48–63 und Lehrerkommentar (Handbuch S. 123–157).
   Die Erklärungen decken die Lernziele der Pläne ab (mathe-lernziele.js). Wörter: addieren, subtrahieren, multiplizieren, dividieren.

   WICHTIG: Keine Aufgaben aus der Lernzielkontrolle – auch nicht als Beispiel.
   Alle Beispielrechnungen hier (auch die Zwischenschritte) sind gegen die Sperrliste LZK 6.5 in mathe-rechnen.js geprüft,
   und keine Dezimalzahl aus der Sperrliste kommt vor. Bei neuen Beispielen wieder prüfen.

   Aufbau: buch = Seiten im Themenbuch · vorgehen = Satz über den Kästchen (HTML) · teile = Kästchen mit titel, text und bsp (Beispiel, HTML).
   Schriftliche Verfahren kariert wie im Lehrmittel: kar(zeilen). Eine Zeile = {
     z:  Häuschen von links (Ziffer, «7.» = Ziffer mit Punkt danach, «0*» = ergänzte 0 (rot wie im Buch), Zeichen),
     ue: kleine Ziffern unten im Häuschen (Überträge), z. B. { 2: '1' },
     u:  Häuschen mit Strich darunter, uu: Häuschen mit Doppelstrich (Resultat) }.
   Wie im Buch: beim Addieren kein Pluszeichen, beim Subtrahieren das Minus links, beim Multiplizieren die Zahl mit einer Ziffer zuerst. */
(function(){
  /* Kariertes Rechnen wie im Heft: jede Ziffer in ein Häuschen, der Punkt zwischen den Häuschen */
  function kar(zeilen){
    const breite = Math.max(...zeilen.map(r => r.z.length));
    const zelle = (c, i, r) => {
      const cls = [];
      if ((r.u || []).includes(i)) cls.push('u');
      if ((r.uu || []).includes(i)) cls.push('uu');
      let t = c || '';
      if (t.endsWith('*')) { t = t.slice(0, -1); cls.push('null'); }
      const pkt = t.length > 1 && t.endsWith('.');
      if (pkt) t = t.slice(0, -1);
      const ue = (r.ue || {})[i];
      return `<td${cls.length ? ` class="${cls.join(' ')}"` : ''}>${t}${pkt ? '<span class="pkt">.</span>' : ''}${ue ? `<span class="ue">${ue}</span>` : ''}</td>`;
    };
    return '<table class="kar">' + zeilen.map(r => {
      const z = r.z.concat(Array(breite - r.z.length).fill(''));
      return `<tr${r.ue ? ' class="mit-ue"' : ''}>` + z.map((c, i) => zelle(c, i, r)).join('') + '</tr>';
    }).join('') + '</table>';
  }
  const alle = [0, 1, 2, 3, 4, 5];
  const vorgehen = 'Schau zuerst die Zahlen an: <b>Im Kopf</b>, wenn du es sicher kannst. ' +
    '<b>Mit Notizen</b>, wenn es dir hilft. <b>Schriftlich</b>, wenn du keinen einfachen Weg siehst.';

  window.MATHE_ERKLAERUNGEN = {
    'Addieren und Subtrahieren': {
      buch: 'Buch S. 48–51',
      vorgehen,
      teile: [
        { titel: 'Mit Notizen', text: 'Notiere ein paar Rechenschritte: zuerst die Ganzen, dann den Rest. Im Kopf schreibst du nur das Resultat auf.',
          bsp: '25.07 + 6.81<br>25 + 6 = 31<br>0.07 + 0.81 = 0.88<br>31 + 0.88 = <b>31.88</b>' },
        { titel: 'Schriftlich addieren', text: 'Die gleichen Stellen und die Punkte stehen genau untereinander. Was du dir merken musst, schreibst du klein auf.',
          bsp: kar([
            { z: ['4', '6.', '2', '5'] },
            { z: ['', '8.', '7'] },
            { z: ['', '0.', '9', '3', '6'], ue: { 0: '1', 1: '1' }, u: [0, 1, 2, 3, 4] },
            { z: ['5', '5.', '8', '8', '6'], uu: [0, 1, 2, 3, 4] }]) },
        { titel: 'Schriftlich subtrahieren', text: 'Punkt unter Punkt. Hat die obere Zahl weniger Stellen nach dem Punkt, schreibst du Nullen dazu.',
          bsp: kar([
            { z: ['', '5', '2.', '4', '0*'] },
            { z: ['−', '', '7.', '3', '6'], ue: { 1: '1', 3: '1' }, u: [0, 1, 2, 3, 4] },
            { z: ['', '4', '5.', '0', '4'], uu: [1, 2, 3, 4] }]) },
        { titel: 'Wo kommt der Punkt hin?', text: 'Überlege vor dem Rechnen, wie gross das Resultat ungefähr ist. So setzt du den Punkt richtig.',
          bsp: '17.4 + 4.75 = 2215 ?<br>≈ 17 + 5 = 22<br>→ <b>22.15</b>' }
      ]
    },
    'Multiplizieren und Dividieren': {
      buch: 'Buch S. 52–55',
      vorgehen,
      teile: [
        { titel: 'Im Kopf', text: 'Rechne vom Einmaleins aus. Überlege, wie gross das Resultat sein muss.',
          bsp: '8 · 6 = 48<br>80 · 0.6 = <b>48</b><br>4.8 : 6 = <b>0.8</b>' },
        { titel: 'Mit Notizen', text: 'Zerlege in einfache Teilrechnungen und addiere die Teilresultate. So geht es auch mit zweistelligen Zahlen.',
          bsp: '23 · 4.1<br>20 · 4.1 = 82<br>3 · 4.1 = 12.3<br>82 + 12.3 = <b>94.3</b>' },
        { titel: 'Schriftlich multiplizieren', text: 'Die Zahl mit einer Ziffer zuerst. Was du dir merken musst, schreibst du klein darunter. Punkt unter Punkt.',
          bsp: kar([
            { z: ['6', '·', '3', '8.', '2', '7'], ue: { 2: '4', 3: '1', 4: '4' }, u: alle },
            { z: ['', '2', '2', '9.', '6', '2'], uu: [1, 2, 3, 4, 5] }]) +
            '<span class="erkl-unter">Überschlag: 6 · 40 = 240 ✓</span>' },
        { titel: 'Schriftlich dividieren', text: 'Sobald du die erste Ziffer nach dem Punkt herunterholst, setzt du im Resultat den Punkt.',
          bsp: kar([
            { z: ['', '4', '5.', '5', ':', '7', '=', '6.', '5'], uu: [7, 8] },
            { z: ['−', '4', '2'], u: [1, 2] },
            { z: ['', '', '3', '5'] },
            { z: ['', '−', '3', '5'], u: [2, 3] },
            { z: ['', '', '', '0'] }]) +
            '<span class="erkl-unter">Überschlag: 42 : 7 = 6 ✓</span>' }
      ]
    },
    'Überschlagen': {
      buch: 'Buch S. 56–59',
      vorgehen: '<b>Überschlagen</b> heisst: mit vereinfachten Zahlen rechnen. So weisst du, wie gross das Resultat ungefähr ist. ≈ heisst «ungefähr gleich».',
      teile: [
        { titel: 'Addieren und subtrahieren', text: 'Runde so, dass du gut im Kopf rechnen kannst. Ganz kleine Zahlen darfst du weglassen.',
          bsp: '38.7 + 21.4 + 0.35<br>≈ 39 + 21 = <b>60</b>' },
        { titel: 'Multiplizieren und dividieren', text: 'Runde eine Zahl auf und die andere ab. Beim Dividieren: Verändere die Zahlen so, dass es aufgeht.',
          bsp: '29 · 71<br>≈ 30 · 70 = <b>2100</b><br>365 : 9<br>≈ 360 : 9 = <b>40</b>' },
        { titel: 'Kann das stimmen?', text: 'Finde heraus, zwischen welchen Zahlen das Resultat liegt. Liegt es nicht dort, stimmt es nicht.',
          bsp: '5 · 3.9 = 195 ?<br>grösser als 5 · 3 = 15<br>kleiner als 5 · 4 = 20<br>→ <b>stimmt nicht!</b>' },
        { titel: 'Grösser oder kleiner?', text: 'Überschlage beide Seiten und vergleiche. Die Spitze von < und > zeigt auf die kleinere Seite.',
          bsp: '4.9 · 6 ○ 3.1 · 8<br>links ≈ 5 · 6 = 30<br>rechts ≈ 3 · 8 = 24<br>→ <b>&gt;</b>' }
      ]
    },
    'Flexibel rechnen': {
      buch: 'Buch S. 60–63',
      vorgehen: 'Schau die Zahlen zuerst an. Oft gibt es einen kürzeren Weg – er ist einfacher und du machst weniger Fehler.',
      teile: [
        { titel: 'Partner suchen', text: 'Suche Zahlen, die zusammen eine runde Zahl geben. Beim Multiplizieren darfst du die Reihenfolge ändern.',
          bsp: '3.7 + 4.6 + 2.3<br>= 6 + 4.6 = <b>10.6</b><br>4 · 9 · 2.5<br>= 10 · 9 = <b>90</b>' },
        { titel: 'Fast 10, 100, 1000', text: 'Rechne mit der runden Zahl und korrigiere danach.',
          bsp: '99 · 8.3<br>100 · 8.3 = 830<br>830 − 8.3 = <b>821.7</b>' },
        { titel: 'Mit 5, 50 und 25', text: 'Mit 5 multiplizieren: zuerst mit 10 multiplizieren, dann halbieren. Oder: eine Zahl halbieren, die andere verdoppeln.',
          bsp: '5 · 4.8<br>10 · 4.8 = 48<br>48 : 2 = <b>24</b>' },
        { titel: 'Gleiche Zahlen zusammenfassen', text: 'Kommt die gleiche Zahl zweimal vor, fasst du zuerst zusammen.',
          bsp: '(23 · 0.6) + (17 · 0.6)<br>= 40 · 0.6 = <b>24</b>' }
      ]
    }
  };
})();
