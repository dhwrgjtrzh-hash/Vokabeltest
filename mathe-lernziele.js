/* Lernziele der Mathepläne mit den Erklärungen («So geht's») und den Seiten im Buch und Arbeitsheft («buch») – automatisch aus den Mathe-Trainern übernommen.
   Wird vom Lernportal (index.html) gebraucht, um den Kindern zu zeigen, was sie noch üben sollten.
   Mathepläne: Proportionalität · Umgekehrte Proportionalität · Wertepaare und Wertetabellen (LZK 6.4)
             · Addieren und Subtrahieren · Multiplizieren und Dividieren · Überschlagen · Flexibel rechnen (LZK 6.5, seit 30.11.2026).
   Das Portal zeigt nur Pläne, deren Trainer sichtbar ist (index.html: versteckt:true blendet einen Plan aus).
   Ändert sich ein Lernziel oder eine Erklärung in einem Mathe-Trainer, muss diese Datei neu erzeugt werden. */
window.MATHE_PLAENE = [
 {
  "plan": "Proportionalität",
  "url": "proportionalitaet.html",
  "ziele": [
   {
    "id": "WT",
    "titel": "Wertetabelle ergänzen",
    "info": "Fehlende Werte in einer proportionalen Tabelle bestimmen",
    "erw": false,
    "hilfe": "<p><b>Proportional</b> heisst: Rechnest du den einen Wert <b>mal</b> oder <b>durch</b> eine Zahl, rechnest du den anderen Wert genau gleich.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Zeit</th><th></th><th>Strecke</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">60 min</td><td class=\"sep\">–</td><td class=\"w \">54 km</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 3</td><td class=\"w \">20 min</td><td class=\"sep\">–</td><td class=\"w \">18 km</td><td class=\"op\">: 3</td></tr><tr class=\" \"><td class=\"op\">· 2</td><td class=\"w \">40 min</td><td class=\"sep\">–</td><td class=\"w \">36 km</td><td class=\"op\">· 2</td></tr></table></div> <p>Ein Bus fährt 54 km/h. In 20 min fährt er 18 km, in 40 min doppelt so weit: 36 km.</p>",
    "buch": "Buch S. 32, 35 · Arbeitsheft S. 3"
   },
   {
    "id": "SZ",
    "titel": "Strecke und Zeit",
    "info": "Wie weit? Wie lange? Mit der Geschwindigkeit rechnen",
    "erw": false,
    "hilfe": "<p>1. Schreibe das bekannte Wertepaar oben hin, zum Beispiel <b>60 min – 66 km</b> (66 km/h).<br>2. Darunter, was gesucht ist: <b>50 min – ?</b><br>3. Suche einen Zwischenschritt, mit dem du gut rechnen kannst, zum Beispiel 10 min.<br>4. Rechne links und rechts gleich.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Zeit</th><th></th><th>Strecke</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">60 min</td><td class=\"sep\">–</td><td class=\"w \">66 km</td><td class=\"op\"></td></tr><tr class=\"strich \"><td class=\"op\"></td><td class=\"w \">50 min</td><td class=\"sep\">–</td><td class=\"w frage \">?</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">60 min</td><td class=\"sep\">–</td><td class=\"w \">66 km</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 6</td><td class=\"w \">10 min</td><td class=\"sep\">–</td><td class=\"w \">11 km</td><td class=\"op\">: 6</td></tr><tr class=\" fett\"><td class=\"op\">· 5</td><td class=\"w \">50 min</td><td class=\"sep\">–</td><td class=\"w ziel\">55 km</td><td class=\"op\">· 5</td></tr></table></div> <p>Für eine Zeitdauer gehst du gleich vor – nur rechnest du dann die Strecke um und schaust, wie sich die Zeit verändert.</p>",
    "buch": "Buch S. 32 · Arbeitsheft S. 3–4"
   },
   {
    "id": "GS",
    "titel": "Geschwindigkeit in km/h",
    "info": "Die durchschnittliche Geschwindigkeit berechnen",
    "erw": false,
    "hilfe": "<p>Die Geschwindigkeit in <b>km/h</b> sagt, wie weit man in <b>1 Stunde</b> kommt. Rechne die Strecke auf 60 min hoch.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Zeit</th><th></th><th>Strecke</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">10 min</td><td class=\"sep\">–</td><td class=\"w \">4 km</td><td class=\"op\"></td></tr><tr class=\" fett\"><td class=\"op\">· 6</td><td class=\"w \">60 min</td><td class=\"sep\">–</td><td class=\"w ziel\">24 km</td><td class=\"op\">· 6</td></tr></table></div> <p>4 km in 10 min → <b>24 km/h</b>.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Zeit</th><th></th><th>Strecke</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">15 s</td><td class=\"sep\">–</td><td class=\"w \">100 m</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">· 4</td><td class=\"w \">1 min</td><td class=\"sep\">–</td><td class=\"w \">400 m</td><td class=\"op\">· 4</td></tr><tr class=\" fett\"><td class=\"op\">· 60</td><td class=\"w \">60 min</td><td class=\"sep\">–</td><td class=\"w ziel\">24’000 m = 24 km</td><td class=\"op\">· 60</td></tr></table></div> <p>100 m in 15 s → ebenfalls <b>24 km/h</b>.</p>",
    "buch": "Buch S. 33 · Arbeitsheft S. 4"
   },
   {
    "id": "PN",
    "titel": "Proportional oder nicht?",
    "info": "Prüfen, ob Wertepaare proportional zueinander sind",
    "erw": false,
    "hilfe": "<p>Rechne bei jedem Wertepaar aus, wie viel es für <b>1</b> gibt (zum Beispiel für 1 h, 1 min oder 100 g). Ist es überall gleich viel, sind die Wertepaare proportional.</p> <p>In 2 h verdient Tom 30 Fr., in 5 h verdient er 75 Fr.<br>→ 30 Fr. : 2 = <b>15 Fr.</b> pro Stunde und 75 Fr. : 5 = <b>15 Fr.</b> pro Stunde → <b>proportional</b> ✓</p> <p>In 3 h verdient Lea 42 Fr., in 4 h verdient sie 60 Fr.<br>→ 14 Fr. und 15 Fr. pro Stunde → <b>nicht proportional</b></p>",
    "buch": "Buch S. 33 · Arbeitsheft S. 5–6"
   },
   {
    "id": "DM",
    "titel": "Preis, Menge und Durchfluss",
    "info": "Mit proportionalen Wertepaaren im Alltag rechnen",
    "erw": false,
    "hilfe": "<p>Gleich wie bei Strecke und Zeit: das bekannte Wertepaar oben, das Gesuchte darunter, dann über einen Zwischenschritt rechnen.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Gewicht</th><th></th><th>Preis</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">200 g</td><td class=\"sep\">–</td><td class=\"w \">5.20 Fr.</td><td class=\"op\"></td></tr><tr class=\"strich \"><td class=\"op\"></td><td class=\"w \">500 g</td><td class=\"sep\">–</td><td class=\"w frage \">?</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">200 g</td><td class=\"sep\">–</td><td class=\"w \">5.20 Fr.</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 2</td><td class=\"w \">100 g</td><td class=\"sep\">–</td><td class=\"w \">2.60 Fr.</td><td class=\"op\">: 2</td></tr><tr class=\" fett\"><td class=\"op\">· 5</td><td class=\"w \">500 g</td><td class=\"sep\">–</td><td class=\"w ziel\">13.00 Fr.</td><td class=\"op\">· 5</td></tr></table></div> <p>Beim Durchfluss gibt die Zahl an, wie viel Wasser in <b>1 Minute</b> fliesst: 8 l/min heisst 8 l in 1 min, also 40 l in 5 min.</p>",
    "buch": "Buch S. 34–35 · Arbeitsheft S. 3, 6"
   },
   {
    "id": "ZW",
    "titel": "Mit Zwischenschritten",
    "info": "Bei schwierigen Zahlen einen geschickten Zwischenschritt finden",
    "erw": true,
    "hilfe": "<p>Bei schwierigen Zahlen hilft ein geschickter Zwischenschritt. Oft geht es gut über <b>1 Minute</b>.</p> <p>Eine Anlage füllt in 1 h 1500 l Saft ab. Wie lange braucht sie für 2350 l?</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Saft</th><th></th><th>Zeit</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">1500 l</td><td class=\"sep\">–</td><td class=\"w \">60 min</td><td class=\"op\"></td></tr><tr class=\"strich \"><td class=\"op\"></td><td class=\"w \">2350 l</td><td class=\"sep\">–</td><td class=\"w frage \">?</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">1500 l</td><td class=\"sep\">–</td><td class=\"w \">60 min</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 60</td><td class=\"w \">25 l</td><td class=\"sep\">–</td><td class=\"w \">1 min</td><td class=\"op\">: 60</td></tr><tr class=\" fett\"><td class=\"op\">· 94</td><td class=\"w \">2350 l</td><td class=\"sep\">–</td><td class=\"w ziel\">94 min</td><td class=\"op\">· 94</td></tr></table></div> <p>2350 : 25 = 94 → 94 min = <b>1 h 34 min</b>.</p>",
    "buch": "Buch S. 35 · Arbeitsheft S. 4"
   },
   {
    "id": "TR",
    "titel": "Treffpunkt",
    "info": "Zwei kommen sich entgegen: Wann und wo treffen sie sich?",
    "erw": true,
    "hilfe": "<p>Kommen zwei einander entgegen, rückt jede und jeder ein Stück näher. Darum zählst du die beiden Geschwindigkeiten <b>zusammen</b>.</p> <p>Sara fährt mit 16 km/h Velo, Ben geht mit 4 km/h zu Fuss. Sie sind 5 km voneinander entfernt.<br>Zusammen: 16 + 4 = <b>20 km pro Stunde</b>.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Strecke</th><th></th><th>Zeit</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">20 km</td><td class=\"sep\">–</td><td class=\"w \">60 min</td><td class=\"op\"></td></tr><tr class=\" fett\"><td class=\"op\">: 4</td><td class=\"w \">5 km</td><td class=\"sep\">–</td><td class=\"w ziel\">15 min</td><td class=\"op\">: 4</td></tr></table></div> <p>Sie treffen sich nach 15 min. Sara ist dann 4 km gefahren (16 km : 4), Ben 1 km gegangen (4 km : 4).</p>",
    "buch": "Buch S. 174"
   }
  ]
 },
 {
  "plan": "Umgekehrte Proportionalität",
  "url": "umgekehrte-proportionalitaet.html",
  "ziele": [
   {
    "id": "UT",
    "titel": "Wertetabelle ergänzen",
    "info": "Umgekehrt proportionale Tabellen ergänzen",
    "erw": false,
    "hilfe": "<p><b>Umgekehrt proportional</b> heisst: Wird der eine Wert <b>doppelt</b> so gross, wird der andere Wert <b>halb</b> so gross.</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Anzahl Kinder</th><th></th><th>Sticker pro Kind</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">3</td><td class=\"sep\">–</td><td class=\"w \">20</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">· 2</td><td class=\"w \">6</td><td class=\"sep\">–</td><td class=\"w \">10</td><td class=\"op\">: 2</td></tr><tr class=\" \"><td class=\"op\">: 3</td><td class=\"w \">2</td><td class=\"sep\">–</td><td class=\"w \">30</td><td class=\"op\">· 3</td></tr></table></div> <p>60 Sticker werden verteilt. Bei 3 Kindern bekommt jedes 20 Sticker, bei 6 Kindern nur noch 10.<br><b>Kontrolle:</b> Anzahl Kinder · Sticker pro Kind gibt immer 60.</p>",
    "buch": "Buch S. 36, 38 · Arbeitsheft S. 7, 9"
   },
   {
    "id": "AN",
    "titel": "Doppelte, Hälfte, Drittel …",
    "info": "Die passende Angabe finden: das Doppelte, die Hälfte, ein Drittel …",
    "erw": false,
    "hilfe": "<p>Überlege zuerst: Wird es <b>mehr</b> oder <b>weniger</b>?</p> <p>4 Kinder räumen den Werkraum in 30 min auf. 8 Kinder sind doppelt so viele → sie brauchen <b>die Hälfte</b> der Zeit.<br>2 Kinder sind halb so viele → sie brauchen <b>das Doppelte</b> der Zeit.</p> <p>· 2 → das Doppelte<br>· 3 → das Dreifache<br>· 4 → das Vierfache<br>: 2 → die Hälfte<br>: 3 → ein Drittel<br>: 4 → ein Viertel</p>",
    "buch": "Buch S. 37 · Arbeitsheft S. 8"
   },
   {
    "id": "BE",
    "titel": "Stimmt die Aussage?",
    "info": "Behauptungen zur umgekehrten Proportionalität beurteilen",
    "erw": false,
    "hilfe": "<p>1. Überlege: Was passiert mit dem zweiten Wert, wenn der erste grösser wird – wird er grösser oder kleiner?<br>2. Bei Zahlen: Rechne nach.</p> <p>«3 Maschinen brauchen 8 Tage. 6 Maschinen brauchen 16 Tage.»<br>Doppelt so viele Maschinen brauchen nur <b>die Hälfte</b> der Zeit: 8 Tage : 2 = 4 Tage. → Die Aussage <b>stimmt nicht</b>.</p>",
    "buch": "Buch S. 37"
   },
   {
    "id": "UR",
    "titel": "Sachaufgaben rechnen",
    "info": "Mit umgekehrt proportionalen Wertepaaren rechnen",
    "erw": false,
    "hilfe": "<p>1. Schreibe das bekannte Wertepaar oben hin.<br>2. Darunter, was gesucht ist.<br>3. Rechne links und rechts <b>umgekehrt</b>: links · 2 → rechts : 2.</p> <p>Ein Futtervorrat reicht für 4 Ziegen 15 Tage. Wie lange reicht er für 6 Ziegen?</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Ziegen</th><th></th><th>Tage</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">4</td><td class=\"sep\">–</td><td class=\"w \">15</td><td class=\"op\"></td></tr><tr class=\"strich \"><td class=\"op\"></td><td class=\"w \">6</td><td class=\"sep\">–</td><td class=\"w frage \">?</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">4</td><td class=\"sep\">–</td><td class=\"w \">15</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 2</td><td class=\"w \">2</td><td class=\"sep\">–</td><td class=\"w \">30</td><td class=\"op\">· 2</td></tr><tr class=\" fett\"><td class=\"op\">· 3</td><td class=\"w \">6</td><td class=\"sep\">–</td><td class=\"w ziel\">10</td><td class=\"op\">: 3</td></tr></table></div> <p>Er reicht <b>10 Tage</b>. Kontrolle: 4 · 15 = 60 und 6 · 10 = 60.</p>",
    "buch": "Buch S. 37–39 · Arbeitsheft S. 8, 10"
   },
   {
    "id": "UZ",
    "titel": "Mit Zwischenschritten",
    "info": "Schwierige Zahlen: über einen Zwischenwert oder das Ganze rechnen",
    "erw": true,
    "hilfe": "<p>Bei schwierigen Zahlen hilft ein Zwischenschritt – oder du rechnest zuerst <b>das Ganze</b> aus.</p> <p>Bei 16 l/min ist ein Becken in 1 h 30 min voll. Wie lange dauert es bei 20 l/min?</p> <div class=\"tabwrap\"><table class=\"wp\"><tr><th></th><th>Zufluss</th><th></th><th>Zeit</th><th></th></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">16 l/min</td><td class=\"sep\">–</td><td class=\"w \">90 min</td><td class=\"op\"></td></tr><tr class=\"strich \"><td class=\"op\"></td><td class=\"w \">20 l/min</td><td class=\"sep\">–</td><td class=\"w frage \">?</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\"></td><td class=\"w \">16 l/min</td><td class=\"sep\">–</td><td class=\"w \">90 min</td><td class=\"op\"></td></tr><tr class=\" \"><td class=\"op\">: 4</td><td class=\"w \">4 l/min</td><td class=\"sep\">–</td><td class=\"w \">360 min</td><td class=\"op\">· 4</td></tr><tr class=\" fett\"><td class=\"op\">· 5</td><td class=\"w \">20 l/min</td><td class=\"sep\">–</td><td class=\"w ziel\">72 min</td><td class=\"op\">: 5</td></tr></table></div> <p>72 min = <b>1 h 12 min</b>. Oder: Das Becken fasst 16 · 90 = 1440 l. 1440 : 20 = 72 min.</p>",
    "buch": "Buch S. 39, 174"
   }
  ]
 },
 {
  "plan": "Wertepaare und Wertetabellen",
  "url": "wertetabellen.html",
  "ziele": [
   {
    "id": "PU",
    "titel": "Proportional oder umgekehrt?",
    "info": "Erkennen: proportional, umgekehrt proportional oder weder noch",
    "erw": false,
    "hilfe": "<p>Prüfe jedes Wertepaar:</p> <p>• Gibt <b>rechts : links</b> immer das Gleiche? → <b>proportional</b><br>• Gibt <b>links · rechts</b> immer das Gleiche? → <b>umgekehrt proportional</b><br>• Beides nicht? → <b>weder noch</b></p> <div class=\"tabwrap\"><table class=\"wtab\"><tr><th>Anzahl Hefte</th><th class=\"strich\"></th><th>Preis in Fr.</th></tr><tr><td>2</td><td class=\"strich\">–</td><td>5</td></tr><tr><td>4</td><td class=\"strich\">–</td><td>10</td></tr><tr><td>6</td><td class=\"strich\">–</td><td>15</td></tr></table></div> <p>5 : 2 = 2.5, 10 : 4 = 2.5, 15 : 6 = 2.5 → immer gleich → <b>proportional</b>.</p>",
    "buch": "Buch S. 40–41 · Arbeitsheft S. 11–12"
   },
   {
    "id": "DH",
    "titel": "Doppelt, halb oder weder noch?",
    "info": "Was passiert, wenn sich ein Wert verdoppelt oder halbiert?",
    "erw": false,
    "hilfe": "<p>• <b>Proportional:</b> doppelt so viel → doppelt so viel<br>• <b>Umgekehrt proportional:</b> doppelt so viel → halb so viel<br>• <b>Weder noch:</b> Rechne nach – es ist weder das Doppelte noch die Hälfte.</p> <p>Beispiel: Tim ist 10 Jahre alt, sein Bruder 13. Wenn Tim doppelt so alt ist (20), ist sein Bruder 23 – das ist <b>weder doppelt noch halb</b> so alt wie 13.</p>",
    "buch": "Buch S. 40 · Arbeitsheft S. 12"
   },
   {
    "id": "WE",
    "titel": "Wertetabellen ergänzen",
    "info": "Den Zusammenhang erkennen und fehlende Werte ergänzen",
    "erw": false,
    "hilfe": "<p>1. Lies die Situation genau.<br>2. Schau die vollständigen Wertepaare an: Wie hängen sie zusammen?<br>3. Rechne die fehlenden Werte mit der gleichen Regel aus.</p> <div class=\"tabwrap\"><table class=\"wtab\"><tr><th>Gelesene Seiten</th><th class=\"strich\"></th><th>Seiten noch zu lesen</th></tr><tr><td>20</td><td class=\"strich\">–</td><td>130</td></tr><tr><td>50</td><td class=\"strich\">–</td><td>100</td></tr><tr><td>70</td><td class=\"strich\">–</td><td>?</td></tr></table></div> <p>Das Buch hat 150 Seiten: links + rechts gibt immer 150. Also 150 − 70 = <b>80</b>.</p>",
    "buch": "Buch S. 40–42 · Arbeitsheft S. 11"
   },
   {
    "id": "SA",
    "titel": "Sachaufgaben",
    "info": "Zuerst den Zusammenhang erkennen, dann rechnen",
    "erw": false,
    "hilfe": "<p>1. Überlege zuerst: <b>proportional</b>, <b>umgekehrt proportional</b> oder <b>weder noch</b>?<br>2. Erstelle eine kleine Tabelle mit dem bekannten Wertepaar.<br>3. Rechne mit der passenden Regel.</p> <p>Tim ist 8, seine Tante 31. Wie alt ist die Tante, wenn Tim 16 ist?<br>→ Nicht proportional! Der Unterschied bleibt immer 23 Jahre: 16 + 23 = <b>39</b>.</p>",
    "buch": "Buch S. 42 · Arbeitsheft S. 13"
   },
   {
    "id": "MU",
    "titel": "Muster in Tabellen",
    "info": "Verdoppeln, Halbieren und andere Muster fortsetzen",
    "erw": true,
    "hilfe": "<p>Schau, wie sich der Wert von Zeile zu Zeile verändert: Kommt immer gleich viel dazu? Wird er jedes Mal verdoppelt? Wird er halbiert?</p> <div class=\"tabwrap\"><table class=\"wtab\"><tr><th>Anzahl Faltungen</th><th class=\"strich\"></th><th>Anzahl Teile</th></tr><tr><td>1</td><td class=\"strich\">–</td><td>2</td></tr><tr><td>2</td><td class=\"strich\">–</td><td>4</td></tr><tr><td>3</td><td class=\"strich\">–</td><td>8</td></tr><tr><td>4</td><td class=\"strich\">–</td><td>?</td></tr></table></div> <p>Bei jeder Faltung verdoppelt sich die Anzahl Teile: 8 · 2 = <b>16</b>.</p>",
    "buch": "Buch S. 40–41"
   }
  ]
 },
 {
  "plan": "Addieren und Subtrahieren",
  "url": "addieren-subtrahieren.html",
  "ziele": [
   {
    "id": "AK",
    "titel": "Im Kopf rechnen",
    "info": "Dezimalzahlen im Kopf addieren und subtrahieren",
    "erw": false,
    "hilfe": "<p>Rechne Schritt für Schritt: zuerst die <b>Ganzen</b>, dann die <b>Zehntel</b>, <b>Hundertstel</b> …</p> <p><b>4.6 + 2.7</b>: 4 + 2 = 6 · 0.6 + 0.7 = 1.3 · 6 + 1.3 = <b>7.3</b></p> <p><b>9.2 − 3.4</b>: zuerst die Ganzen: 9.2 − 3 = 6.2 · dann den Rest: 6.2 − 0.4 = <b>5.8</b></p> <p>Bei kleinen Zahlen hilft es, in Hundertsteln oder Tausendsteln zu rechnen:<br><b>0.25 + 0.18</b> → 25 + 18 = 43 Hundertstel = <b>0.43</b></p>",
    "buch": "Buch S. 51 · Arbeitsheft S. 3–4"
   },
   {
    "id": "AV",
    "titel": "Geeignetes Vorgehen",
    "info": "Im Kopf, mit Notizen oder schriftlich – passend wählen und ausrechnen",
    "erw": false,
    "hilfe": "<p>Schau dir zuerst die Zahlen an: <b>Im Kopf</b>, <b>mit Notizen</b> oder <b>schriftlich</b>?</p> <p><b>Mit Notizen:</b> 23.46 + 5.38 → 23 + 5 = 28 · 0.46 + 0.38 = 0.84 · 28 + 0.84 = <b>28.84</b></p> <p><b>Schriftlich:</b> Dezimalpunkt unter Dezimalpunkt, leere Stellen mit 0 auffüllen:</p> <div class=\"tabwrap\"><table class=\"schr\"><tr class=\"\"><td class=\"op\"></td><td>4</td><td>1</td><td class=\"pkt\">.</td><td>6</td><td class=\"nul\">0</td><td class=\"nul\">0</td></tr><tr class=\"\"><td class=\"op\">+</td><td></td><td>7</td><td class=\"pkt\">.</td><td>2</td><td>5</td><td>8</td></tr><tr class=\"summe\"><td class=\"op\"></td><td>4</td><td>8</td><td class=\"pkt\">.</td><td>8</td><td>5</td><td>8</td></tr></table></div> <p>Mach immer einen <b>Überschlag</b> zur Kontrolle: 42 + 7 = 49 ✓</p>",
    "buch": "Buch S. 48–50 · Arbeitsheft S. 6–7"
   },
   {
    "id": "DP",
    "titel": "Dezimalpunkte ergänzen",
    "info": "Den fehlenden Dezimalpunkt mit einem Überschlag richtig setzen",
    "erw": false,
    "hilfe": "<p>Mach zuerst einen <b>Überschlag</b>. Er sagt dir, wie gross das Resultat ungefähr ist.</p> <p><b>27.3 + 8.416 = 35716</b> → Überschlag: 27 + 8 = 35 → der Punkt kommt nach 35: <b>35.716</b></p> <p>Fehlen die Punkte links vom Gleichheitszeichen, schau dir das Resultat an:<br> <b>4 1 6 + 2 3 5 = 6.51</b> → Das Resultat ist etwa 6.5, also müssen die beiden Zahlen klein sein. Das Resultat hat Hundertstel.<br> → <b>4.16 + 2.35 = 6.51</b> ✓</p>",
    "buch": "Buch S. 49 · Arbeitsheft S. 5"
   },
   {
    "id": "MZ",
    "titel": "Mehrere Zahlen",
    "info": "Mehrere Dezimalzahlen addieren oder subtrahieren",
    "erw": true,
    "hilfe": "<p>Schreibe alle Zahlen untereinander – <b>Dezimalpunkt unter Dezimalpunkt</b> – und fülle leere Stellen mit 0 auf.</p> <p>Musst du mehrere Zahlen <b>abziehen</b>, geht es oft einfacher so: Zuerst alle Zahlen zusammenzählen, die du abziehst. Dann diese Summe auf einmal abziehen.</p> <p><b>50 − 12.6 − 8.35</b>: 12.6 + 8.35 = 20.95 · 50 − 20.95 = <b>29.05</b></p>",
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
    "titel": "Im Kopf mal und durch",
    "info": "Dezimalzahlen im Kopf multiplizieren und dividieren",
    "erw": false,
    "hilfe": "<p>Rechne zuerst mit den <b>Ziffern</b>, ohne Dezimalpunkt. Setze dann den Punkt.</p> <p><b>7 · 0.6</b>: 7 · 6 = 42 Zehntel = <b>4.2</b></p> <p><b>4 · 0.035</b>: 4 · 35 = 140 Tausendstel = <b>0.14</b></p> <p><b>4.8 : 6</b>: 48 Zehntel : 6 = 8 Zehntel = <b>0.8</b></p> <p><b>78 : 20</b>: zuerst durch 2: 39 · dann durch 10: <b>3.9</b></p>",
    "buch": "Buch S. 55 · Arbeitsheft S. 9"
   },
   {
    "id": "ZH",
    "titel": "Mit Zehnern und Hundertern",
    "info": "Mal und durch 20, 300, 4000 … – zuerst mit der Ziffer rechnen",
    "erw": false,
    "hilfe": "<p>Rechne zuerst mit der <b>Ziffer</b>, dann mal oder durch 10, 100, 1000.</p> <p><b>40 · 0.32</b> = 4 · 0.32 · 10 → 4 · 0.32 = 1.28 → · 10 = <b>12.8</b></p> <p><b>4.5 : 50</b> = 4.5 : 5 : 10 → 4.5 : 5 = 0.9 → : 10 = <b>0.09</b></p> <p><b>180 : 300</b>: Teile beide Zahlen durch 100 → 1.8 : 3 = <b>0.6</b></p> <p>Mal 10: Der Punkt rückt eine Stelle nach rechts. Durch 10: eine Stelle nach links.</p>",
    "buch": "Buch S. 55 · Arbeitsheft S. 8"
   },
   {
    "id": "DR",
    "titel": "Dezimalpunkt im Resultat",
    "info": "Mit einem Überschlag den fehlenden Dezimalpunkt setzen",
    "erw": false,
    "hilfe": "<p>Die Ziffern stimmen – wo kommt der Punkt hin? Mach einen <b>Überschlag</b>.</p> <p><b>6 · 18.45 = 1107</b> → Überschlag: 6 · 20 = 120 → <b>110.7</b></p> <p><b>39.2 : 8 = 49</b> → Überschlag: 40 : 8 = 5 → <b>4.9</b></p> <p>Bei mal hilft auch: Zähle die Stellen nach dem Punkt in beiden Zahlen. 6 · 18.45 → 2 Stellen → 6 · 1845 = 11070 → 110.70 = 110.7</p>",
    "buch": "Buch S. 52–53 · Arbeitsheft S. 10"
   },
   {
    "id": "GV",
    "titel": "Geeignetes Vorgehen",
    "info": "Im Kopf, mit Notizen oder schriftlich – passend wählen und ausrechnen",
    "erw": false,
    "hilfe": "<p>Schau zuerst die Zahlen an: <b>im Kopf</b>, <b>mit Notizen</b> oder <b>schriftlich</b>?</p> <p><b>Mit Notizen:</b> 6 · 0.37 → 6 · 0.3 = 1.8 · 6 · 0.07 = 0.42 · 1.8 + 0.42 = <b>2.22</b></p> <p><b>Schriftlich mal:</b> 36 · 0.48 → ohne Punkt: 36 · 48 = 1728 → 0.48 hat 2 Stellen nach dem Punkt → <b>17.28</b></p> <p><b>Schriftlich durch:</b> 18.36 : 4 → 18 : 4 = 4, Rest 2 → 23 : 4 = 5, Rest 3 → 36 : 4 = 9 → <b>4.59</b></p> <p>Kontrolliere mit einem <b>Überschlag</b>: 36 · 0.5 = 18 ✓ · 20 : 4 = 5 ✓</p>",
    "buch": "Buch S. 52–54 · Arbeitsheft S. 11"
   },
   {
    "id": "GR",
    "titel": "Grosse Rechnungen",
    "info": "Mit zweistelligen Zahlen multiplizieren und dividieren",
    "erw": true,
    "hilfe": "<p>Zerlege die zweistellige Zahl:</p> <p><b>23 · 6.15</b> = 20 · 6.15 + 3 · 6.15 = 123 + 18.45 = <b>141.45</b></p> <p>Bei durch hilft manchmal ein Umweg: <b>: 25</b> ist das Gleiche wie <b>: 100 · 4</b>.<br> <b>31.5 : 25</b> → 31.5 : 100 = 0.315 → · 4 = <b>1.26</b></p> <p>Kontrolliere mit einem Überschlag: 20 · 6 = 120 ✓</p>",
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
    "titel": "Plus und minus überschlagen",
    "info": "Mit gerundeten Zahlen das ungefähre Resultat finden",
    "erw": false,
    "hilfe": "<p>Beim Überschlagen rechnest du mit <b>gerundeten Zahlen</b>. So weisst du schnell, wie gross das Resultat ungefähr ist.</p> <p><b>4867 + 3120</b> ≈ 4900 + 3100 = <b>8000</b></p> <p><b>7.84 − 2.91</b> ≈ 7.8 − 2.9 = <b>4.9</b> → am nächsten liegt 5</p> <p>Runde so, dass du gut im Kopf rechnen kannst – aber nicht zu grob, sonst landest du bei der falschen Zahl.</p>",
    "buch": "Buch S. 56, 58 · Arbeitsheft S. 13"
   },
   {
    "id": "UM",
    "titel": "Mal und durch überschlagen",
    "info": "Multiplikationen und Divisionen ungefähr ausrechnen",
    "erw": false,
    "hilfe": "<p>Runde die Zahlen so, dass du gut im Kopf rechnen kannst.</p> <p><b>6 · 487</b> ≈ 6 · 500 = <b>3000</b></p> <p><b>38 · 52</b> ≈ 40 · 50 = <b>2000</b></p> <p>Bei <b>durch</b> rundest du am besten so, dass die Division aufgeht:<br><b>2950 : 6</b> ≈ 3000 : 6 = <b>500</b> · <b>4.83 : 6</b> ≈ 4.8 : 6 = <b>0.8</b></p>",
    "buch": "Buch S. 57–58 · Arbeitsheft S. 14"
   },
   {
    "id": "UK",
    "titel": "Kann das stimmen?",
    "info": "Mit einem Überschlag prüfen, ob ein Resultat passen kann",
    "erw": false,
    "hilfe": "<p>Überschlage die Rechnung. Ist das Resultat weit weg vom Überschlag, <b>kann es nicht stimmen</b>.</p> <p><b>19 · 312 = 5928</b> → Überschlag: 20 · 300 = 6000 → passt → <b>kann stimmen</b></p> <p><b>48.5 + 27.3 + 19.8 = 195.6</b> → Überschlag: 50 + 30 + 20 = 100 → viel zu gross → <b>kann nicht stimmen</b></p> <p>Achte auch auf den <b>Dezimalpunkt</b>: 4 · 2.15 = 86 kann nicht stimmen, denn 4 · 2 = 8.</p>",
    "buch": "Buch S. 57 · Arbeitsheft S. 12"
   },
   {
    "id": "UV",
    "titel": "Grösser oder kleiner?",
    "info": "Zwei Rechnungen überschlagen und vergleichen",
    "erw": false,
    "hilfe": "<p>Überschlage <b>beide Seiten</b> und vergleiche die Überschläge.</p> <p><b>2810 + 595</b> ○ <b>1490 + 2430</b><br>links ≈ 2800 + 600 = 3400 · rechts ≈ 1500 + 2400 = 3900 → links ist kleiner: <b>&lt;</b></p> <p>Merke: Die Spitze von &lt; und &gt; zeigt immer auf die <b>kleinere</b> Seite.</p>",
    "buch": "Arbeitsheft S. 16"
   },
   {
    "id": "UX",
    "titel": "Mehrere Rechnungen",
    "info": "Rechnungen mit mehreren Schritten überschlagen – vier Antworten",
    "erw": true,
    "hilfe": "<p>Runde <b>jede Zahl</b> und rechne Schritt für Schritt mit den gerundeten Zahlen.</p> <p><b>24.17 − 8.92 + 31.05 − 15.88</b> ≈ 24 − 9 + 31 − 16 = <b>30</b></p> <p><b>29 · 41 : 20</b> ≈ 30 · 40 : 20 = 1200 : 20 = <b>60</b></p>",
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
    "hilfe": "<p>Suche Zahlen, die zusammen eine <b>runde Zahl</b> geben – oder rechne mit einer runden Zahl und korrigiere.</p> <p><b>3.75 + 6.8 + 1.25 + 0.2</b> → (3.75 + 1.25) + (6.8 + 0.2) = 5 + 7 = <b>12</b></p> <p><b>2.95 + 2.95 + 2.95</b> → 3 + 3 + 3 = 9, aber jedes Mal 0.05 zu viel: 9 − 0.15 = <b>8.85</b></p> <p><b>99.4 + 101.2 + 100.5</b> → 3 · 100 = 300, dazu −0.6 + 1.2 + 0.5 = 1.1 → <b>301.1</b></p>",
    "buch": "Buch S. 60, 62 · Arbeitsheft S. 17"
   },
   {
    "id": "FM",
    "titel": "Geschickt multiplizieren",
    "info": "Die Reihenfolge ändern und Partner suchen, die 1, 10 oder 100 geben",
    "erw": false,
    "hilfe": "<p>Bei <b>mal</b> darfst du die Reihenfolge ändern. Suche Partner, die zusammen <b>1, 10, 100 …</b> geben.</p> <p><b>4 · 7.3 · 2.5</b> → 4 · 2.5 = 10 → 10 · 7.3 = <b>73</b></p> <p><b>0.5 · 36 · 20</b> → 0.5 · 20 = 10 → 10 · 36 = <b>360</b></p> <p>Gute Partner: 2 · 5 = 10 · 4 · 25 = 100 · 8 · 125 = 1000 · 4 · 0.25 = 1 · 2 · 0.5 = 1 · 5 · 0.2 = 1</p>",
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
    "info": "Mal 5 = mal 10 und halbieren · halbieren und verdoppeln",
    "erw": false,
    "hilfe": "<p><b>Mal 5</b> ist das Gleiche wie <b>mal 10 und dann durch 2</b>:<br><b>5 · 3.46</b> → 10 · 3.46 = 34.6 → : 2 = <b>17.3</b></p> <p><b>Mal 50</b>: mal 100, dann durch 2 · <b>Mal 25</b>: mal 100, dann durch 4</p> <p><b>Durch 5</b> ist das Gleiche wie <b>durch 10 und dann mal 2</b>:<br><b>47.3 : 5</b> → 4.73 · 2 = <b>9.46</b></p> <p><b>Halbieren und verdoppeln:</b> 8 · 4.25 = 4 · 8.5 = 2 · 17 = <b>34</b></p>",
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
