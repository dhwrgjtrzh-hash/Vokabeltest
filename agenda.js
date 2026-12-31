/* =====================================================================
   Lernportal 6b – Termine für den Fragen-Helfer («Wann ist die nächste Prüfung?») und für «Das würde ich jetzt üben» auf der Startseite

   Nur Klassentermine, wie in der Agenda auf Schabi. OHNE Uhrzeit und OHNE Ort: Das Lernportal ist öffentlich.
   Vergangene Termine zeigt der Helfer von selbst nicht mehr an.
   Eintrag: { datum:'JJJJ-MM-TT', bis:'JJJJ-MM-TT' (nur bei mehreren Tagen), was:'…', fach:'mathe|deutsch|englisch|nmg|mi' (oder weglassen),
              art:'pruefung' (Lernzielkontrolle) | 'anlass' | 'frei',
              ueben:['…'] (nur bei Prüfungen) }

   ueben: welche Trainer zum Test passen. Damit schlägt die Startseite sie ab 14 Tagen vorher bis am Tag davor vor («Test am 15. Januar»).
   Ohne ueben erscheint dort nichts. Nur Tests eintragen, die der Klasse schon angekündigt sind. Beispiele:
     'ueberschlagen.html'              ein Matheplan (auch mehrere: Das Kind bekommt zuerst den, der noch nicht sicher ist)
     'roemer.html'                     der Römer-Trainer
     'tierwoerter.html?unit=3'         Vokabeln Unit 3
     'grammatik.html#verben'           ein Thema der Grammatik (Kennungen in grammatik-aufgaben.js)
     'rechtschreibung.html#regel=DS'   eine Regel im Regeltraining (Kennungen in rs-regeln.js)
   Nach jeder Änderung bei agenda.js?v= in index.html die Zahl erhöhen.

   Stand: 29.12.2026, aus der Agenda auf Schabi übernommen.
   ===================================================================== */
window.LP_AGENDA = [
  { datum:'2027-01-08', was:'Elektrotag', art:'anlass' },
  { datum:'2027-01-29', was:'Zeugnisübergabe (1. Semester)', art:'anlass' },
  { datum:'2027-03-15', bis:'2027-03-19', was:'Mottowoche', art:'anlass' }
];
