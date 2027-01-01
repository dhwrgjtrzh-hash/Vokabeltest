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
  /* Kästchen für das Zeichen < oder > – orange wie im Arbeitsheft S. 16 */
  const kasten = z => `<span style="display:inline-block;min-width:1.4em;line-height:1.25;text-align:center;border-radius:5px;background:rgba(240,140,50,.28);font-weight:700">${z}</span>`;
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
          bsp: '6 · 7 = 42<br>60 · 0.7 = <b>42</b><br>4.2 : 7 = <b>0.6</b>' },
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
      /* Themenbuch S. 56–58, Lehrerkommentar S. 143–148: «Überschlagsrechnungen werden nicht nach starren Regeln gebildet.» */
      buch: 'Buch S. 56–59',
      vorgehen: '<b>Überschlagen</b> heisst: mit vereinfachten Zahlen im Kopf rechnen. So weisst du, wie gross das Resultat ungefähr ist (≈). Schau die Zahlen an und wähle, was passt.',
      teile: [
        { titel: 'Addieren und subtrahieren', text: 'Rechne nur mit den vordersten Stellen. Ist eine Zahl viel kleiner als die anderen, lässt du sie weg.',
          bsp: '6238 + 2791 + 34<br>≈ 6200 + 2800<br>= <b>9000</b>' },
        { titel: 'Multiplizieren und dividieren', text: 'Multiplizieren: oft eine Zahl auf-, die andere abrunden. Dividieren: so verändern, dass es aufgeht, zum Beispiel beide Zahlen grösser.',
          bsp: '64 · 33<br>≈ 70 · 30 = <b>2100</b><br>2683 : 38<br>≈ 2800 : 40 = <b>70</b>' },
        { titel: 'Kann das stimmen?', text: 'Runde beim Multiplizieren beide Zahlen ab, dann beide auf. Liegt das Resultat dazwischen, kann es stimmen. Sonst ist es falsch.',
          bsp: '27 · 63 = 17’010 ?<br>20 · 60 = 1200<br>30 · 70 = 2100<br>→ <b>sicher falsch!</b>' },
        { titel: 'Grösser oder kleiner?', text: 'Überschlage beide Seiten. Sind sie fast gleich, überschlage genauer. Die Spitze von < und > zeigt auf die kleinere Seite.',
          bsp: `4.9 · 6 ${kasten('?')} 3.1 · 8<br>links ≈ 5 · 6 = 30<br>rechts ≈ 3 · 8 = 24<br>4.9 · 6 ${kasten('&gt;')} 3.1 · 8` }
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
