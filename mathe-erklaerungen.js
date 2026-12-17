/* Kurze Erklärungen zu den Mathe-Plänen (seit 17.12.2026, Wunsch René: «wie die gelben Seiten im Buch»).
   Das Portal (index.html) zeigt in jeder Kachel der Box «Mathepläne» einen Knopf 💡. Er öffnet ein Fenster mit diesen Erklärungen.
   Nur Pläne, die hier stehen, bekommen den Knopf. Schlüssel = Name des Plans wie in index.html.

   WICHTIG: Keine Aufgaben aus der Lernzielkontrolle – auch nicht als Beispiel.
   Alle Beispielrechnungen hier (auch die Zwischenschritte) sind gegen die Sperrliste LZK 6.5 in mathe-rechnen.js geprüft,
   und keine Dezimalzahl aus der Sperrliste kommt vor. Bei neuen Beispielen wieder prüfen.

   Aufbau: buch = Seiten im Themenbuch · teile = Kästchen mit titel, text und bsp (Beispiel, HTML).
   Schriftlich untereinander: schr([['', '36.4', '0'], ['+', '8.75'], ['', '45.15']]) – das dritte Feld ist eine aufgefüllte 0 (leise). */
(function(){
  /* Rechnung untereinander: Zeilen [Zeichen, Zahl, aufgefüllte Nullen]; die letzte Zeile ist das Resultat */
  function schr(zeilen){
    return '<table class="schr">' + zeilen.map((z, i) =>
      `<tr${i === zeilen.length - 2 ? ' class="strich"' : ''}><td class="op">${z[0]}</td><td>${z[1]}${z[2] ? `<span class="null">${z[2]}</span>` : ''}</td></tr>`).join('') + '</table>';
  }
  window.MATHE_ERKLAERUNGEN = {
    'Addieren und Subtrahieren': {
      buch: 'Buch S. 48–51',
      teile: [
        { titel: 'Welches Vorgehen?', text: 'Im Kopf, mit Notizen oder schriftlich? Schau zuerst die Zahlen an. Mit Notizen: zuerst die Ganzen, dann die Zehntel.',
          bsp: '5.4 + 2.9<br>5 + 2 = 7<br>0.4 + 0.9 = 1.3<br>7 + 1.3 = <b>8.3</b>' },
        { titel: 'Schriftlich addieren', text: 'Punkt unter Punkt. Leere Stellen mit 0 auffüllen. Von rechts nach links rechnen.',
          bsp: schr([['', '36.4', '0'], ['+', '8.75'], ['', '<b>45.15</b>']]) },
        { titel: 'Schriftlich subtrahieren', text: 'Genau gleich: Punkt unter Punkt, mit 0 auffüllen, von rechts nach links.',
          bsp: schr([['', '52', '.0'], ['−', '7.6'], ['', '<b>44.4</b>']]) },
        { titel: 'Überschlag', text: 'Runde und rechne ungefähr. So merkst du, ob dein Resultat stimmen kann und wo der Punkt hingehört.',
          bsp: '36.40 + 8.75<br>≈ 36 + 9 = 45 ✓' }
      ]
    },
    'Multiplizieren und Dividieren': {
      buch: 'Buch S. 52–55',
      teile: [
        { titel: 'Welches Vorgehen?', text: 'Im Kopf, mit Notizen oder schriftlich? Schau zuerst die Zahlen an. Kontrolliere am Schluss mit einem Überschlag.',
          bsp: '6 · 0.4 → im Kopf<br>7 · 2.35 → mit Notizen<br>18 · 4.7 → schriftlich' },
        { titel: 'Schriftlich multiplizieren', text: 'Rechne ohne Punkt. Das Resultat bekommt so viele Stellen nach dem Punkt wie beide Zahlen zusammen.',
          bsp: '23 · 1.4<br>23 · 10 = 230<br>23 · 4 = 92<br>zusammen 322 → <b>32.2</b>' },
        { titel: 'Schriftlich dividieren', text: 'Teile Stelle für Stelle. Kommst du zum Punkt, setzt du ihn auch im Resultat.',
          bsp: '9.2 : 4<br>9 : 4 = 2, Rest 1<br>jetzt kommt der Punkt<br>12 : 4 = 3 → <b>2.3</b>' },
        { titel: 'Mit 10, 100, 1000 …', text: 'Multiplizieren: Der Punkt rückt nach rechts. Dividieren: nach links. Bei 20, 300 …: zuerst mit 2, 3 … rechnen.',
          bsp: '3.7 · 100 = <b>370</b><br>3.7 : 100 = <b>0.037</b><br>20 · 0.7<br>= 2 · 0.7 · 10 = <b>14</b>' }
      ]
    },
    'Überschlagen': {
      buch: 'Buch S. 56–59',
      teile: [
        { titel: 'Was ist ein Überschlag?', text: 'Du rundest die Zahlen und rechnest ungefähr. ≈ heisst «ungefähr gleich». Runde nicht zu grob.',
          bsp: '4.9 + 3.2<br>≈ 5 + 3 = <b>8</b><br>612 − 189<br>≈ 600 − 200 = <b>400</b>' },
        { titel: 'Multiplizieren und dividieren', text: 'Runde so, dass du gut im Kopf rechnen kannst. Beim Dividieren so, dass die Division aufgeht.',
          bsp: '29 · 7<br>≈ 30 · 7 = <b>210</b><br>365 : 9<br>≈ 360 : 9 = <b>40</b>' },
        { titel: 'Kann das stimmen?', text: 'Vergleiche dein Resultat mit dem Überschlag. Ist es weit weg, stimmt etwas nicht.',
          bsp: '5 · 3.9 = 195 ?<br>≈ 5 · 4 = 20<br>→ <b>stimmt nicht!</b>' },
        { titel: 'Grösser oder kleiner?', text: 'Überschlage beide Rechnungen und vergleiche. Die Spitze von &lt; und &gt; zeigt auf die kleinere Seite.',
          bsp: '4.9 · 6 ○ 3.1 · 8<br>links ≈ 5 · 6 = 30<br>rechts ≈ 3 · 8 = 24<br>→ <b>&gt;</b>' }
      ]
    },
    'Flexibel rechnen': {
      buch: 'Buch S. 60–63',
      teile: [
        { titel: 'Partner suchen', text: 'Suche Zahlen, die zusammen eine runde Zahl geben. Rechne sie zuerst.',
          bsp: '3.7 + 4.6 + 2.3<br>3.7 + 2.3 = 6<br>6 + 4.6 = <b>10.6</b>' },
        { titel: 'Reihenfolge ändern', text: 'Beim Multiplizieren darfst du die Reihenfolge ändern. Gute Partner: 4 · 25 = 100, 5 · 0.2 = 1',
          bsp: '25 · 9 · 4<br>25 · 4 = 100<br>100 · 9 = <b>900</b>' },
        { titel: 'Fast 10, 100, 1000', text: 'Rechne mit der runden Zahl und korrigiere danach.',
          bsp: '99 · 7<br>100 · 7 = 700<br>700 − 7 = <b>693</b>' },
        { titel: 'Mit 5 multiplizieren', text: 'Das ist das Gleiche wie mit 10 multiplizieren und dann halbieren.',
          bsp: '5 · 4.8<br>10 · 4.8 = 48<br>48 : 2 = <b>24</b>' }
      ]
    }
  };
})();
