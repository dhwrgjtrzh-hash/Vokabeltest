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
        { titel: 'Im Kopf', text: 'Zuerst die Ganzen, dann die Zehntel. Zum Schluss zusammenzählen.',
          bsp: '5.4 + 2.9<br>5 + 2 = 7<br>0.4 + 0.9 = 1.3<br>7 + 1.3 = <b>8.3</b>' },
        { titel: 'Schriftlich plus', text: 'Punkt unter Punkt. Leere Stellen mit 0 auffüllen. Von rechts nach links rechnen.',
          bsp: schr([['', '36.4', '0'], ['+', '8.75'], ['', '<b>45.15</b>']]) },
        { titel: 'Schriftlich minus', text: 'Genau gleich: Punkt unter Punkt, mit 0 auffüllen, von rechts nach links.',
          bsp: schr([['', '52', '.0'], ['−', '7.6'], ['', '<b>44.4</b>']]) },
        { titel: 'Überschlag', text: 'Runde und rechne ungefähr. So merkst du, ob dein Resultat stimmen kann.',
          bsp: '36.40 + 8.75<br>≈ 36 + 9 = 45 ✓' }
      ]
    },
    'Multiplizieren und Dividieren': {
      buch: 'Buch S. 52–55',
      teile: [
        { titel: 'Mal', text: 'Rechne zuerst ohne Punkt. Das Resultat bekommt so viele Stellen nach dem Punkt wie beide Zahlen zusammen.',
          bsp: '3 · 1.25<br>3 · 125 = 375<br>2 Stellen → <b>3.75</b>' },
        { titel: 'Durch', text: 'Teile Stelle für Stelle. Kommst du zum Punkt, setzt du ihn auch im Resultat.',
          bsp: '9.6 : 4<br>9 : 4 = 2 Rest 1<br>Punkt setzen: 2.<br>16 : 4 = 4 → <b>2.4</b>' },
        { titel: 'Mal und durch 10, 100, 1000', text: 'Mal: Der Punkt rückt nach rechts. Durch: nach links. Pro Null eine Stelle.',
          bsp: '3.7 · 100 = <b>370</b><br>3.7 : 100 = <b>0.037</b>' },
        { titel: 'Mit Zehnern und Hundertern', text: 'Zuerst mit der Ziffer rechnen, dann mal oder durch 10, 100 …',
          bsp: '20 · 0.7<br>2 · 0.7 = 1.4<br>1.4 · 10 = <b>14</b>' }
      ]
    },
    'Überschlagen': {
      buch: 'Buch S. 56–59',
      teile: [
        { titel: 'Was ist ein Überschlag?', text: 'Du rundest die Zahlen und rechnest ungefähr. ≈ heisst «ungefähr gleich».',
          bsp: '4.9 + 3.2<br>≈ 5 + 3 = <b>8</b>' },
        { titel: 'Gut runden', text: 'Runde so, dass du gut im Kopf rechnen kannst – aber nicht zu grob.',
          bsp: '29 · 7<br>≈ 30 · 7 = <b>210</b><br>612 − 189<br>≈ 600 − 200 = <b>400</b>' },
        { titel: 'Bei durch', text: 'Runde so, dass die Division aufgeht.',
          bsp: '365 : 9<br>≈ 360 : 9 = <b>40</b>' },
        { titel: 'Kann das stimmen?', text: 'Vergleiche dein Resultat mit dem Überschlag. Ist es weit weg, stimmt etwas nicht.',
          bsp: '5 · 3.9 = 195 ?<br>≈ 5 · 4 = 20<br>→ <b>stimmt nicht!</b>' }
      ]
    },
    'Flexibel rechnen': {
      buch: 'Buch S. 60–63',
      teile: [
        { titel: 'Partner suchen', text: 'Suche Zahlen, die zusammen eine runde Zahl geben. Rechne sie zuerst.',
          bsp: '2.6 + 5.7 + 1.4<br>2.6 + 1.4 = 4<br>4 + 5.7 = <b>9.7</b>' },
        { titel: 'Reihenfolge ändern', text: 'Bei mal darfst du die Reihenfolge ändern. Gute Partner: 4 · 25 = 100, 5 · 0.2 = 1',
          bsp: '25 · 9 · 4<br>25 · 4 = 100<br>100 · 9 = <b>900</b>' },
        { titel: 'Fast 10, 100, 1000', text: 'Rechne mit der runden Zahl und korrigiere danach.',
          bsp: '99 · 7<br>100 · 7 = 700<br>700 − 7 = <b>693</b>' },
        { titel: 'Mal 5', text: 'Mal 5 ist das Gleiche wie mal 10 und dann halbieren.',
          bsp: '5 · 4.8<br>10 · 4.8 = 48<br>48 : 2 = <b>24</b>' }
      ]
    }
  };
})();
