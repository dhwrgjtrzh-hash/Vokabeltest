/* Lernziele der Mathepläne mit den Erklärungen («So geht's») und den Seiten im Buch und Arbeitsheft («buch») – automatisch aus den Mathe-Trainern übernommen.
   Wird vom Lernportal (index.html) gebraucht, um den Kindern zu zeigen, was sie noch üben sollten.
   Mathepläne (LZK 6.5, seit 01.12.2026): Addieren und Subtrahieren · Multiplizieren und Dividieren · Überschlagen · Flexibel rechnen.
   Das Portal zeigt nur Pläne, deren Trainer sichtbar ist (index.html: versteckt:true blendet einen Plan aus).
   Ändert sich ein Lernziel oder eine Erklärung in einem Mathe-Trainer, muss diese Datei neu erzeugt werden. */
window.MATHE_PLAENE = [
 {
  "plan": "Addieren und Subtrahieren",
  "url": "addieren-subtrahieren.html",
  "ziele": [
   {
    "id": "AK",
    "titel": "Im Kopf rechnen",
    "info": "Dezimalzahlen im Kopf addieren und subtrahieren",
    "erw": false,
    "hilfe": "<p>Rechne Schritt für Schritt: zuerst die <b>Ganzen</b>, dann die <b>Zehntel</b>, <b>Hundertstel</b> …</p> <p><b>4.6 + 3.7</b>:<br>4 + 3 = 7<br>0.6 + 0.7 = 1.3<br>7 + 1.3 = <b>8.3</b></p> <p><b>9.1 − 3.4</b>:<br>zuerst die Ganzen: 9.1 − 3 = 6.1<br>dann den Rest: 6.1 − 0.4 = <b>5.7</b></p> <p>Bei kleinen Zahlen hilft es, in Hundertsteln oder Tausendsteln zu rechnen:<br><b>0.25 + 0.18</b> → 25 + 18 = 43 Hundertstel = <b>0.43</b></p>",
    "buch": "Buch S. 51 · Arbeitsheft S. 3–4"
   },
   {
    "id": "AV",
    "titel": "Geeignetes Vorgehen",
    "info": "Im Kopf, mit Notizen oder schriftlich – passend wählen und ausrechnen",
    "erw": false,
    "hilfe": "<p>Schau zuerst die Zahlen an: <b>Im Kopf</b>, wenn du es sicher kannst – dann schreibst du nur das Resultat auf. <b>Mit Notizen</b>, wenn es dir hilft. <b>Schriftlich</b>, wenn du keinen einfachen Weg siehst.</p> <p><b>Mit Notizen:</b> 24.57 + 3.29<br>24 + 3 = 27<br>0.57 + 0.29 = 0.86<br>27 + 0.86 = <b>27.86</b></p> <div class=\"kar-paar\"><div><p><b>Schriftlich:</b> Die gleichen Stellen und die Punkte genau untereinander.</p> <div class=\"tabwrap\"><table class=\"kar\"><tr><td>4</td><td>1<span class=\"pkt\">.</span></td><td>6</td><td></td><td></td></tr><tr><td class=\"u\"></td><td class=\"u\">7<span class=\"pkt\">.</span></td><td class=\"u\">2</td><td class=\"u\">5</td><td class=\"u\">8</td></tr><tr><td class=\"uu\">4</td><td class=\"uu\">8<span class=\"pkt\">.</span></td><td class=\"uu\">8</td><td class=\"uu\">5</td><td class=\"uu\">8</td></tr></table></div></div> <div><p>Beim <b>Subtrahieren</b>: Hat die obere Zahl weniger Stellen nach dem Punkt, schreibst du Nullen dazu.</p> <div class=\"tabwrap\"><table class=\"kar\"><tr><td></td><td>5</td><td>2<span class=\"pkt\">.</span></td><td>4</td><td class=\"null\">0</td></tr><tr class=\"mit-ue\"><td class=\"u\">−</td><td class=\"u\"><span class=\"ue\">1</span></td><td class=\"u\">7<span class=\"pkt\">.</span></td><td class=\"u\">3<span class=\"ue\">1</span></td><td class=\"u\">6</td></tr><tr><td></td><td class=\"uu\">4</td><td class=\"uu\">5<span class=\"pkt\">.</span></td><td class=\"uu\">0</td><td class=\"uu\">4</td></tr></table></div></div></div> <p>Mach immer einen <b>Überschlag</b> zur Kontrolle: 42 + 7 = 49 ✓</p>",
    "buch": "Buch S. 48–50 · Arbeitsheft S. 6–7"
   },
   {
    "id": "DP",
    "titel": "Dezimalpunkte ergänzen",
    "info": "Den fehlenden Dezimalpunkt mit einem Überschlag richtig setzen",
    "erw": false,
    "hilfe": "<p>Mach zuerst einen <b>Überschlag</b>. Er sagt dir, wie gross das Resultat ungefähr ist.</p> <p><b>27.3 + 8.416 = 35716</b> → Überschlag: 27 + 8 = 35 → der Punkt kommt nach 35: <b>35.716</b></p> <p>Fehlen die Punkte links vom Gleichheitszeichen, schau dir das Resultat an:<br> <b>4 1 6 + 2 3 7 = 6.53</b> → Das Resultat ist etwa 6.5, also müssen die beiden Zahlen klein sein. Das Resultat hat Hundertstel.<br> → <b>4.16 + 2.37 = 6.53</b> ✓</p>",
    "buch": "Buch S. 49 · Arbeitsheft S. 5"
   },
   {
    "id": "MZ",
    "titel": "Mehrere Zahlen",
    "info": "Mehrere Dezimalzahlen addieren oder subtrahieren",
    "erw": true,
    "hilfe": "<p>Schreibe alle Zahlen untereinander: die gleichen Stellen und die <b>Punkte genau untereinander</b>.</p> <p>Musst du mehrere Zahlen <b>subtrahieren</b>, geht es oft einfacher so: Addiere zuerst alle Zahlen, die du subtrahierst. Subtrahiere dann diese Summe auf einmal.</p> <p><b>50 − 12.6 − 8.35</b>:<br>12.6 + 8.35 = 20.95<br>50 − 20.95 = <b>29.05</b></p>",
    "buch": "Buch S. 50 · Arbeitsheft S. 6"
   }
  ]
 },
 {
  "plan": "Multiplizieren und Dividieren",
  "url": "multiplizieren-dividieren.html",
  "ziele": [
   {
    "id": "MK",
    "titel": "Im Kopf rechnen",
    "info": "Dezimalzahlen im Kopf multiplizieren und dividieren",
    "erw": false,
    "hilfe": "<p>Rechne vom <b>Einmaleins</b> aus und überlege, wie gross das Resultat sein muss.</p> <p><b>7 · 0.6</b>: 7 · 6 = 42 Zehntel = <b>4.2</b></p> <p><b>4 · 0.035</b>: 4 · 35 = 140 Tausendstel = <b>0.14</b></p> <p><b>4.2 : 7</b>: 42 Zehntel : 7 = 6 Zehntel = <b>0.6</b></p> <p><b>78 : 20</b>: zuerst durch 2 dividieren: 39<br>dann durch 10: <b>3.9</b></p>",
    "buch": "Buch S. 55 · Arbeitsheft S. 9"
   },
   {
    "id": "ZH",
    "titel": "Mit Zehnern und Hundertern",
    "info": "Mit 20, 300, 4000 … multiplizieren und dividieren – zuerst mit der Ziffer rechnen",
    "erw": false,
    "hilfe": "<p>Rechne zuerst mit der <b>Ziffer</b>. Dann multiplizierst oder dividierst du mit 10, 100, 1000.</p> <p><b>40 · 0.32</b> = 4 · 0.32 · 10 → 4 · 0.32 = 1.28 → · 10 = <b>12.8</b></p> <p><b>4.5 : 50</b> = 4.5 : 5 : 10 → 4.5 : 5 = 0.9 → : 10 = <b>0.09</b></p> <p><b>210 : 700</b>: Dividiere beide Zahlen durch 100 → 2.1 : 7 = <b>0.3</b></p> <p>Mit 10 multiplizieren: Der Punkt rückt eine Stelle nach rechts. Durch 10 dividieren: eine Stelle nach links.</p>",
    "buch": "Buch S. 55 · Arbeitsheft S. 8"
   },
   {
    "id": "DR",
    "titel": "Dezimalpunkt im Resultat",
    "info": "Mit einem Überschlag den fehlenden Dezimalpunkt setzen",
    "erw": false,
    "hilfe": "<p>Die Ziffern stimmen – wo kommt der Punkt hin? Mach einen <b>Überschlag</b>.</p> <p><b>6 · 18.45 = 1107</b> → Überschlag: 6 · 20 = 120 → <b>110.7</b></p> <p><b>39.2 : 8 = 49</b> → Überschlag: 40 : 8 = 5 → <b>4.9</b></p> <p>Überlege schon vor dem Rechnen, wie gross das Resultat ungefähr ist. So setzt du den Punkt richtig.</p>",
    "buch": "Buch S. 52–53 · Arbeitsheft S. 10"
   },
   {
    "id": "GV",
    "titel": "Geeignetes Vorgehen",
    "info": "Im Kopf, mit Notizen oder schriftlich – passend wählen und ausrechnen",
    "erw": false,
    "hilfe": "<p>Schau zuerst die Zahlen an: <b>Im Kopf</b>, wenn du es sicher kannst. <b>Mit Notizen</b>, wenn es dir hilft. <b>Schriftlich</b>, wenn du keinen einfachen Weg siehst.</p> <p><b>Mit Notizen:</b> 8 · 0.27<br>8 · 0.2 = 1.6<br>8 · 0.07 = 0.56<br>1.6 + 0.56 = <b>2.16</b></p> <p><b>Mit einer zweistelligen Zahl:</b> zerlegen<br>23 · 4.1 = 20 · 4.1 + 3 · 4.1 = 82 + 12.3 = <b>94.3</b></p> <div class=\"kar-paar\"><div><p><b>Schriftlich multiplizieren:</b> die Zahl mit einer Ziffer zuerst, Punkt unter Punkt.</p><div class=\"tabwrap\"><table class=\"kar\"><tr class=\"mit-ue\"><td class=\"u\">6</td><td class=\"u\">·</td><td class=\"u\">3<span class=\"ue\">4</span></td><td class=\"u\">8<span class=\"pkt\">.</span><span class=\"ue\">1</span></td><td class=\"u\">2<span class=\"ue\">4</span></td><td class=\"u\">7</td></tr><tr><td></td><td class=\"uu\">2</td><td class=\"uu\">2</td><td class=\"uu\">9<span class=\"pkt\">.</span></td><td class=\"uu\">6</td><td class=\"uu\">2</td></tr></table></div></div> <div><p><b>Schriftlich dividieren:</b> Sobald du die erste Ziffer nach dem Punkt herunterholst, setzt du im Resultat den Punkt.</p><div class=\"tabwrap\"><table class=\"kar\"><tr><td></td><td>4</td><td>5<span class=\"pkt\">.</span></td><td>5</td><td>:</td><td>7</td><td>=</td><td class=\"uu\">6<span class=\"pkt\">.</span></td><td class=\"uu\">5</td></tr><tr><td>−</td><td class=\"u\">4</td><td class=\"u\">2</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td>3</td><td>5</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>−</td><td class=\"u\">3</td><td class=\"u\">5</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td>0</td><td></td><td></td><td></td><td></td><td></td></tr></table></div></div></div> <p>Kontrolliere mit einem <b>Überschlag</b>: 6 · 40 = 240 ✓ · 42 : 7 = 6 ✓</p>",
    "buch": "Buch S. 52–54 · Arbeitsheft S. 11"
   },
   {
    "id": "GR",
    "titel": "Grosse Rechnungen",
    "info": "Mit zweistelligen Zahlen multiplizieren und dividieren",
    "erw": true,
    "hilfe": "<p>Zerlege die zweistellige Zahl:</p> <p><b>23 · 6.15</b> = 20 · 6.15 + 3 · 6.15 = 123 + 18.45 = <b>141.45</b></p> <p>Beim Dividieren zerlegst du die Zahl, durch die du dividierst: <b>: 12</b> = zuerst <b>: 2</b>, dann <b>: 6</b>.<br> <b>45.6 : 12</b> → 45.6 : 2 = 22.8 → 22.8 : 6 = <b>3.8</b></p> <p>Durch 25 dividieren ist das Gleiche wie durch 100 dividieren und mit 4 multiplizieren.<br> <b>31.5 : 25</b> → 31.5 : 100 = 0.315 → · 4 = <b>1.26</b></p> <p>Kontrolliere mit einem <b>Überschlag</b>: 20 · 7 = 140 ✓</p>",
    "buch": "Buch S. 55"
   }
  ]
 },
 {
  "plan": "Überschlagen",
  "url": "ueberschlagen.html",
  "ziele": [
   {
    "id": "UA",
    "titel": "Beim Addieren und Subtrahieren",
    "info": "Mit gerundeten Zahlen das ungefähre Resultat finden",
    "erw": false,
    "hilfe": "<p>Meistens reichen die <b>vordersten Stellen</b>. Viel kleinere Zahlen lässt du weg:<br><b>6238 + 2791 + 34</b> ≈ 6200 + 2800 = <b>9000</b></p> <p>Liegen die Antworten <b>nahe beieinander</b>, rundest du weniger stark:<br><b>6.47 + 3.29</b> ≈ ? (8 / 9 / 10)<br>grob: 6 + 3 = 9 · genauer: 6.5 + 3.3 = 9.8 → <b>10</b></p>",
    "buch": "Buch S. 56, 58 · Arbeitsheft S. 13"
   },
   {
    "id": "UM",
    "titel": "Beim Multiplizieren und Dividieren",
    "info": "Multiplikationen und Divisionen ungefähr ausrechnen",
    "erw": false,
    "hilfe": "<p><b>Multiplizieren:</b> Hat eine Zahl nur eine Ziffer, rundest du nur die andere: <b>6 · 487</b> ≈ 6 · 500 = <b>3000</b><br>Sonst hilft oft: eine Zahl auf-, die andere abrunden. <b>64 · 33</b> ≈ 70 · 30 = <b>2100</b></p> <p><b>Dividieren:</b> Verändere so, dass es aufgeht: <b>4.27 : 7</b> ≈ 4.2 : 7 = <b>0.6</b><br>Veränderst du beide: beide grösser oder beide kleiner. <b>2683 : 38</b> ≈ 2800 : 40 = <b>70</b></p>",
    "buch": "Buch S. 57–58 · Arbeitsheft S. 14"
   },
   {
    "id": "UK",
    "titel": "Kann das stimmen?",
    "info": "Mit einem Überschlag prüfen, ob ein Resultat passen kann",
    "erw": false,
    "hilfe": "<p>Oft reicht ein Überschlag: <b>19 · 312 = 5928</b> → 20 · 300 = 6000, das liegt nahe → <b>kann stimmen</b></p> <p>Oder du suchst den <b>Bereich</b>. Beim Addieren und Multiplizieren: alle Zahlen abrunden, dann alle aufrunden. Das Resultat muss dazwischen liegen:<br><b>27 · 63 = 17’010</b> → 20 · 60 = 1200, 30 · 70 = 2100 → <b>kann nicht stimmen</b></p>",
    "buch": "Buch S. 57 · Arbeitsheft S. 12"
   },
   {
    "id": "UV",
    "titel": "Grösser oder kleiner?",
    "info": "Zwei Rechnungen überschlagen und vergleichen",
    "erw": false,
    "hilfe": "<p>Überschlage <b>beide Seiten</b> und vergleiche. Sind sie fast gleich, rundest du weniger stark.</p> <p><b>2810 + 595</b> <span style=\"display:inline-block;min-width:1.4em;line-height:1.25;text-align:center;border-radius:5px;background:rgba(240,140,50,.28);font-weight:700\">?</span> <b>1490 + 2430</b><br>links ≈ 2800 + 600 = 3400<br>rechts ≈ 1500 + 2400 = 3900<br>→ links ist kleiner: <span style=\"display:inline-block;min-width:1.4em;line-height:1.25;text-align:center;border-radius:5px;background:rgba(240,140,50,.28);font-weight:700\">&lt;</span></p> <p>Die Spitze von &lt; und &gt; zeigt auf die <b>kleinere</b> Seite.</p>",
    "buch": "Arbeitsheft S. 16"
   },
   {
    "id": "UX",
    "titel": "Mehrere Rechnungen",
    "info": "Rechnungen mit mehreren Schritten überschlagen – vier Antworten",
    "erw": true,
    "hilfe": "<p>Runde alle Zahlen auf die <b>gleiche Stelle</b>:<br><b>24.17 − 8.93 + 31.05 − 15.88</b> ≈ 24 − 9 + 31 − 16 = <b>30</b></p> <p>Beim Multiplizieren und Dividieren rundest du so, dass es <b>aufgeht</b>:<br><b>34 · 23 : 20</b> ≈ 40 · 20 : 20 = 800 : 20 = <b>40</b></p>",
    "buch": "Buch S. 58 · Arbeitsheft S. 15"
   }
  ]
 },
 {
  "plan": "Flexibel rechnen",
  "url": "flexibel-rechnen.html",
  "ziele": [
   {
    "id": "FA",
    "titel": "Geschickt addieren",
    "info": "Zahlen so kombinieren, dass runde Zahlen entstehen",
    "erw": false,
    "hilfe": "<p>Suche Zahlen, die zusammen eine <b>runde Zahl</b> geben – oder rechne mit einer runden Zahl und korrigiere.</p> <p><b>3.75 + 6.8 + 1.25 + 0.2</b> → (3.75 + 1.25) + (6.8 + 0.2) = 5 + 7 = <b>12</b></p> <p><b>2.95 + 2.95 + 2.95</b> → 3 + 3 + 3 = 9, aber jedes Mal 0.05 zu viel: 9 − 0.15 = <b>8.85</b></p> <p><b>99.4 + 101.6 + 100.5</b> → 3 · 100 = 300, dazu −0.6 + 1.6 + 0.5 = 1.5 → <b>301.5</b></p>",
    "buch": "Buch S. 60, 62 · Arbeitsheft S. 17"
   },
   {
    "id": "FM",
    "titel": "Geschickt multiplizieren",
    "info": "Die Reihenfolge ändern und Partner suchen, die 1, 10 oder 100 geben",
    "erw": false,
    "hilfe": "<p>Beim <b>Multiplizieren</b> darfst du die Reihenfolge ändern. Suche Partner, die zusammen <b>1, 10, 100 …</b> geben.</p> <p><b>4 · 7.6 · 2.5</b> → 4 · 2.5 = 10 → 10 · 7.6 = <b>76</b></p> <p><b>0.5 · 36 · 20</b> → 0.5 · 20 = 10 → 10 · 36 = <b>360</b></p> <p>Gute Partner:<br>2 · 5 = 10 &nbsp;&nbsp; 4 · 25 = 100 &nbsp;&nbsp; 8 · 125 = 1000<br>4 · 0.25 = 1 &nbsp;&nbsp; 2 · 0.5 = 1 &nbsp;&nbsp; 5 · 0.2 = 1</p>",
    "buch": "Buch S. 61 · Arbeitsheft S. 18"
   },
   {
    "id": "FN",
    "titel": "Fast 10, 100 oder 1000",
    "info": "Mit der runden Zahl rechnen und dann korrigieren",
    "erw": false,
    "hilfe": "<p>Ist eine Zahl <b>fast 10, 100 oder 1000</b>? Rechne mit der runden Zahl und korrigiere.</p> <p><b>99 · 4.6</b> = 100 · 4.6 − 4.6 = 460 − 4.6 = <b>455.4</b></p> <p><b>9 · 3.25</b> = 10 · 3.25 − 3.25 = 32.5 − 3.25 = <b>29.25</b></p> <p><b>101 · 2.7</b> = 100 · 2.7 + 2.7 = 270 + 2.7 = <b>272.7</b></p>",
    "buch": "Buch S. 61–62 · Arbeitsheft S. 20"
   },
   {
    "id": "FH",
    "titel": "Mit 5, 25 und 50",
    "info": "Mit 5 multiplizieren = mit 10 multiplizieren und halbieren; halbieren und verdoppeln",
    "erw": false,
    "hilfe": "<p><b>Mit 5 multiplizieren</b> ist das Gleiche wie <b>mit 10 multiplizieren und dann halbieren</b>:<br><b>5 · 3.46</b> → 10 · 3.46 = 34.6 → : 2 = <b>17.3</b></p> <p><b>Mit 50</b>: mit 100 multiplizieren, dann halbieren<br><b>Mit 25</b>: mit 100 multiplizieren, dann durch 4 dividieren</p> <p><b>Durch 5 dividieren</b> ist das Gleiche wie <b>durch 10 dividieren und dann verdoppeln</b>:<br><b>47.3 : 5</b> → 4.73 · 2 = <b>9.46</b></p> <p><b>Halbieren und verdoppeln:</b> 8 · 6.5 = 4 · 13 = 2 · 26 = <b>52</b></p>",
    "buch": "Buch S. 61, 63 · Arbeitsheft S. 18, 20"
   },
   {
    "id": "FD",
    "titel": "Gleiche Zahlen zusammenfassen",
    "info": "Rechnungen mit der gleichen Zahl geschickt zusammenfassen",
    "erw": true,
    "hilfe": "<p>Kommt in mehreren Rechnungen die <b>gleiche Zahl</b> vor, kannst du zusammenfassen:</p> <p><b>(17 · 0.46) + (33 · 0.46)</b> = 50 · 0.46 = <b>23</b></p> <p><b>(64.8 : 4) − (4.8 : 4)</b> = 60 : 4 = <b>15</b></p> <p>Achte auf + und −: <b>(108 · 2.5) − (8 · 2.5)</b> = 100 · 2.5 = <b>250</b></p>",
    "buch": "Buch S. 63"
   }
  ]
 }
];
