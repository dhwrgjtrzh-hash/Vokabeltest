/* =====================================================================
   Hörverstehen Deutsch – Texte und Fragen (Lernportal 6b)
   Alle Texte sind eigens für das Lernportal geschrieben. Gesprochen mit Microsoft-Stimmen (Azure).

   Aufbau eines Hörtexts:
     id, stufe (1–3), titel, art (Durchsage, Gespräch …), thema,
     situation: was das Kind vor dem Hören erfährt,
     rollen: {Kürzel: {name, stimme}}   – stimme siehe HOER_STIMMEN (für das Aufnahme-Skript)
     teile: [[Kürzel, "Was gesagt wird."], …]
     fragen: […]  (Fragearten wie im Leseverstehen: mc, multi, tf, kurz, ordnen;
                   «Wer sagt das?» = tf mit wahl:[Namen])
     Seit 11.12.2026: 10–12 Fragen pro Text, pro Runde kommen 6 (proRunde in hoeren.html) – zuerst die,
     die das Kind am längsten nicht hatte. Jede Frage muss darum für sich allein verständlich sein.

   Fähigkeit (art) – für die Auswertung:
     finden      Einzelheiten heraushören (Zahlen, Namen, Orte, Zeiten)
     verbinden   mehrere Stellen verbinden, Reihenfolge, wer sagt was
     schliessen  Gefühle, Gründe, Absichten erkennen
     wortschatz  Wörter aus dem Zusammenhang verstehen
     ganz        verstehen, worum es geht (Hauptaussage, Tatsache/Meinung)
   ===================================================================== */
/* Nur Stimmen aus Deutschland (de-DE): Die Schweizer Stimmen (Leni/Jan) klangen für die Kinder
   nach Schweizerdeutsch – darum am 01.12.2026 ersetzt. Keine Schweizer Stimmen mehr verwenden. */
const HOER_STIMMEN = {
  erzaehlerin: "de-DE-KatjaNeural",
  frau:        "de-DE-SeraphinaMultilingualNeural",
  mann:        "de-DE-ConradNeural",
  mann2:       "de-DE-FlorianMultilingualNeural",
  maedchen:    "de-DE-GiselaNeural",
  junge:       "de-DE-KillianNeural"
};

const HOERTEXTE = [

/* ===================== Stufe 1: Genau zuhören ===================== */
{ id:"h1-bahnhof", stufe:1, titel:"Durchsage am Bahnhof", art:"Durchsage", thema:"Unterwegs mit dem Zug",
  situation:"Du bist im Hauptbahnhof Zürich und willst mit dem Zug nach Chur fahren. Da kommt eine Durchsage.",
  rollen:{ D:{name:"Durchsage", stimme:"mann2"} },
  teile:[
    ["D","Achtung, eine Information zum Interregio nach Chur, Abfahrt zehn Uhr zweiunddreissig. Dieser Zug fährt heute nicht auf Gleis neun, sondern auf Gleis sieben. Der Zug hat etwa zehn Minuten Verspätung. Grund dafür ist eine Störung bei Thalwil. Bitte beachten Sie: Heute gibt es in diesem Zug keinen Speisewagen."],
    ["D","Ich wiederhole: Der Interregio nach Chur, Abfahrt zehn Uhr zweiunddreissig, fährt heute auf Gleis sieben. Er hat etwa zehn Minuten Verspätung. Wir bitten um Entschuldigung."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Wohin fährt der Zug?", richtig:"nach Chur", falsch:["nach Thalwil","nach Bern","an den Flughafen"] },
    { typ:"kurz", art:"finden", frage:"Auf welchem Gleis fährt der Zug heute ab?", loesung:["7","sieben","Gleis 7","Gleis sieben"] },
    { typ:"mc", art:"verbinden", frage:"Um wie viel Uhr fährt der Zug heute ungefähr wirklich ab?", richtig:"um etwa 10.42 Uhr", falsch:["um 10.32 Uhr","um 10.22 Uhr","um etwa 11.32 Uhr"] },
    { typ:"tf", art:"finden", frage:"Stimmt das?", aussagen:[["Der Zug fährt heute auf Gleis neun.","Stimmt nicht"],["Im Zug gibt es heute keinen Speisewagen.","Stimmt"],["Der Zug ist heute besonders voll.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"ganz", frage:"Warum gibt es diese Durchsage?", richtig:"Beim Zug nach Chur hat sich heute etwas geändert.", falsch:["Der Zug nach Chur fällt heute aus.","Alle Reisenden müssen in Thalwil umsteigen.","Man kann im Zug ein Mittagessen kaufen."] },
    {typ:"kurz",art:"finden",frage:"Wie viele Minuten Verspätung hat der Zug?",loesung:["10","zehn","10 Minuten","zehn Minuten","etwa 10 Minuten"]},
    {typ:"mc",art:"verbinden",frage:"Auf welchem Gleis fährt der Zug normalerweise ab?",richtig:"auf Gleis 9",falsch:["auf Gleis 7","auf Gleis 2","auf Gleis 10"]},
    {typ:"mc",art:"finden",frage:"Wo gibt es eine Störung?",richtig:"bei Thalwil",falsch:["in Chur","im Hauptbahnhof Zürich","bei Winterthur"]},
    {typ:"mc",art:"finden",frage:"Was für ein Zug fährt nach Chur?",richtig:"ein Interregio",falsch:["eine S-Bahn","ein Intercity","ein Nachtzug"]},
    {typ:"mc",art:"wortschatz",frage:"In der Durchsage heisst es: «Ich wiederhole.» Was bedeutet das?",richtig:"Das Wichtigste wird noch einmal gesagt.",falsch:["Der Zug fährt noch einmal zurück.","Die Durchsage ist jetzt fertig.","Jetzt kommt eine neue Änderung."]},
    {typ:"tf",art:"finden",frage:"Stimmt das?",aussagen:[["Die Durchsage entschuldigt sich für die Verspätung.","Stimmt"],["Der Zug nach Chur fällt heute aus.","Stimmt nicht"],["Alle Reisenden bekommen ein Gratisgetränk.","Wurde nicht gesagt"]]},
    {typ:"mc",art:"schliessen",frage:"Ein Mann wollte im Zug zu Mittag essen. Was macht er nach der Durchsage am besten?",richtig:"Er kauft sich vor der Abfahrt etwas zu essen.",falsch:["Er geht schnell auf Gleis 9.","Er wartet im Zug auf den Speisewagen.","Er fährt zuerst nach Thalwil."]}
  ]},

{ id:"h1-training", stufe:1, titel:"Eine Nachricht von der Trainerin", art:"Telefonnachricht", thema:"Freizeit",
  situation:"Nora spielt Fussball in einem Verein. Auf ihrem Handy ist eine Sprachnachricht von ihrer Trainerin Sandra.",
  rollen:{ S:{name:"Sandra", stimme:"frau"} },
  teile:[
    ["S","Hallo Nora, hier ist Sandra vom Fussballclub. Ich melde mich, weil sich beim Training am Donnerstag etwas ändert. Nach dem vielen Regen ist der Rasen zu nass. Darum trainieren wir am Donnerstag in der Turnhalle. Das Training beginnt wie immer um fünf Uhr, aber es dauert heute nur bis sechs."],
    ["S","Bitte bring Hallenschuhe mit, keine Fussballschuhe! Und vergiss deine Trinkflasche nicht."],
    ["S","Noch etwas: Am Samstag spielen wir ein Turnier in Winterthur. Wir treffen uns um Viertel nach acht beim Bahnhof Stettbach. Wenn du am Samstag nicht kannst, schick mir bitte bis Freitag eine Nachricht. Tschüss, bis Donnerstag!"]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Warum ist das Training am Donnerstag nicht auf dem Rasen?", richtig:"Der Rasen ist zu nass.", falsch:["Der Rasen wird neu gemacht.","Es ist draussen zu kalt.","Auf dem Rasen spielt eine andere Mannschaft."] },
    { typ:"multi", art:"finden", frage:"Was soll Nora ins Training mitbringen?", richtig:["Hallenschuhe","eine Trinkflasche"], falsch:["Fussballschuhe","einen Ball","eine Regenjacke"] },
    { typ:"tf", art:"verbinden", frage:"Stimmt das?", aussagen:[["Das Training beginnt am Donnerstag später als sonst.","Stimmt nicht"],["Das Training ist am Donnerstag kürzer als sonst.","Stimmt"],["Das Turnier am Samstag ist in Winterthur.","Stimmt"]] },
    { typ:"kurz", art:"finden", frage:"Um wie viel Uhr trifft sich die Mannschaft am Samstag?", loesung:["Viertel nach acht","8.15","8:15","8 Uhr 15","acht Uhr fünfzehn","viertel nach 8","8.15 Uhr"] },
    { typ:"mc", art:"verbinden", frage:"Was muss Nora tun, wenn sie am Samstag nicht kann?", richtig:"Sandra bis Freitag eine Nachricht schicken.", falsch:["Sandra am Samstagmorgen anrufen.","Nichts – sie muss nicht Bescheid geben.","Ihre Eltern zum Bahnhof schicken."] },
    {typ:"kurz",art:"finden",frage:"Wo trainiert die Mannschaft am Donnerstag?",loesung:["in der Turnhalle","Turnhalle","Halle","in der Halle"]},
    {typ:"mc",art:"finden",frage:"Bis wann dauert das Training am Donnerstag?",richtig:"bis 6 Uhr",falsch:["bis 5 Uhr","bis 7 Uhr","bis halb 7"]},
    {typ:"mc",art:"finden",frage:"Wo trifft sich die Mannschaft am Samstag?",richtig:"beim Bahnhof Stettbach",falsch:["beim Bahnhof Winterthur","auf dem Fussballplatz","vor der Turnhalle"]},
    {typ:"mc",art:"verbinden",frage:"Warum soll Nora am Donnerstag keine Fussballschuhe mitbringen?",richtig:"Weil die Mannschaft in der Turnhalle trainiert.",falsch:["Weil ihre Fussballschuhe kaputt sind.","Weil am Donnerstag kein Training ist.","Weil sie am Samstag neue bekommt."]},
    {typ:"mc",art:"ganz",frage:"Warum schickt Sandra diese Nachricht?",richtig:"Sie informiert Nora über das Training und das Turnier.",falsch:["Sie lädt Nora zu einem Geburtstagsfest ein.","Sie sagt das Turnier ab.","Sie sucht eine neue Trainerin."]},
    {typ:"tf",art:"verbinden",frage:"Stimmt das?",aussagen:[["Sandra ist Noras Trainerin.","Stimmt"],["Nora soll bis Donnerstag Bescheid geben, wenn sie am Samstag nicht kann.","Stimmt nicht"],["Nora muss für das Turnier einen Kuchen mitbringen.","Wurde nicht gesagt"]]},
    {typ:"mc",art:"wortschatz",frage:"Was ist ein «Turnier»?",richtig:"ein Wettkampf, bei dem mehrere Mannschaften gegeneinander spielen",falsch:["ein Training in der Turnhalle","ein Ausflug mit dem Zug","ein Fest am Ende der Saison"]}
  ]},

{ id:"h1-biber", stufe:1, titel:"Der Biber", art:"Radiobeitrag", thema:"NMG Tiere",
  situation:"Im Kinderradio gibt es jeden Tag einen kurzen Beitrag über ein Tier. Heute geht es um den Biber.",
  rollen:{ E:{name:"Sprecherin", stimme:"erzaehlerin"} },
  teile:[
    ["E","Weisst du, welches Tier das grösste Nagetier in Europa ist? Es ist der Biber. Ein erwachsener Biber kann bis zu dreissig Kilogramm schwer werden – so schwer wie ein grosser Hund."],
    ["E","Biber leben am Wasser: an Bächen, Flüssen und Seen. Dort bauen sie ihre Wohnung, die Biberburg. Der Eingang der Burg liegt unter dem Wasser. So kommen Feinde nicht hinein. Biber sind gute Schwimmer. Sie können bis zu fünfzehn Minuten unter Wasser bleiben."],
    ["E","Mit ihren starken Zähnen fällen Biber sogar Bäume. Sie fressen aber kein Fleisch und keine Fische, sondern Rinde, Zweige, Blätter und Wasserpflanzen. Tagsüber schlafen die Biber meistens. Erst am Abend werden sie aktiv."],
    ["E","Vor etwa zweihundert Jahren gab es in der Schweiz keine Biber mehr. Die Menschen hatten sie gejagt. Heute leben wieder mehrere tausend Biber bei uns."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Wie schwer kann ein erwachsener Biber werden?", richtig:"bis zu 30 Kilogramm", falsch:["bis zu 3 Kilogramm","bis zu 13 Kilogramm","bis zu 300 Kilogramm"] },
    { typ:"multi", art:"finden", frage:"Was frisst der Biber?", richtig:["Rinde","Zweige","Wasserpflanzen"], falsch:["Fische","Mäuse","Frösche"] },
    { typ:"mc", art:"verbinden", frage:"Warum liegt der Eingang der Biberburg unter Wasser?", richtig:"Damit keine Feinde hineinkommen.", falsch:["Damit es in der Burg warm bleibt.","Damit die Biber leichter Futter finden.","Damit kein Wasser in die Burg läuft."] },
    { typ:"tf", art:"finden", frage:"Stimmt das?", aussagen:[["Biber sind vor allem am Tag unterwegs.","Stimmt nicht"],["Biber können bis zu 15 Minuten unter Wasser bleiben.","Stimmt"],["Ein Biber wird etwa zehn Jahre alt.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"ganz", frage:"Worum geht es in diesem Beitrag?", richtig:"Wie der Biber lebt und was er frisst.", falsch:["Warum Biber für Menschen gefährlich sind.","Wie man einen Biber füttert.","Wo man in Zürich Biber beobachten kann."] },
    {typ:"kurz",art:"finden",frage:"Wie heisst die Wohnung der Biber?",loesung:["Biberburg","Burg","die Biberburg"]},
    {typ:"mc",art:"finden",frage:"Wo leben Biber?",richtig:"an Bächen, Flüssen und Seen",falsch:["im Wald, weit weg vom Wasser","in Höhlen in den Bergen","auf Wiesen und Feldern"]},
    {typ:"mc",art:"finden",frage:"Wann werden Biber aktiv?",richtig:"am Abend",falsch:["am frühen Morgen","am Mittag","nur im Winter"]},
    {typ:"mc",art:"verbinden",frage:"Warum gab es vor etwa 200 Jahren in der Schweiz keine Biber mehr?",richtig:"Die Menschen hatten sie gejagt.",falsch:["Es gab zu wenig Bäume.","Die Flüsse waren zu kalt.","Eine Krankheit hatte sie getötet."]},
    {typ:"mc",art:"wortschatz",frage:"Biber «fällen» Bäume. Was bedeutet das?",richtig:"Sie bringen Bäume zum Umfallen.",falsch:["Sie klettern auf Bäume.","Sie pflanzen neue Bäume.","Sie schlafen unter Bäumen."]},
    {typ:"mc",art:"finden",frage:"Womit vergleicht die Sprecherin das Gewicht eines Bibers?",richtig:"mit einem grossen Hund",falsch:["mit einer Katze","mit einem Schaf","mit einem kleinen Kind"]},
    {typ:"tf",art:"finden",frage:"Stimmt das?",aussagen:[["Der Biber ist das grösste Nagetier in Europa.","Stimmt"],["Biber fressen gern Fische.","Stimmt nicht"],["Heute leben wieder mehrere tausend Biber in der Schweiz.","Stimmt"],["Biber bauen ihre Burg nur im Winter.","Wurde nicht gesagt"]]}
  ]},

{ id:"h1-hallenbad", stufe:1, titel:"Durchsage im Hallenbad", art:"Durchsage", thema:"Freizeit",
  situation:"Du bist mit deiner Familie im Hallenbad. Aus dem Lautsprecher kommt eine Durchsage.",
  rollen:{ D:{name:"Durchsage", stimme:"frau"} },
  teile:[
    ["D","Liebe Badegäste. Um vierzehn Uhr dreissig beginnt im grossen Becken das Wellenbad. Es dauert zwanzig Minuten. Kinder unter acht Jahren dürfen nur zusammen mit einer erwachsenen Person ins Wellenbad."],
    ["D","Die Rutschbahn ist heute leider geschlossen, weil sie repariert wird. Ab Montag ist sie wieder offen."],
    ["D","In der Garderobe wurde eine blaue Badetasche mit einer Schwimmbrille gefunden. Sie kann an der Kasse abgeholt werden."],
    ["D","Bitte beachten Sie: Das Hallenbad schliesst heute schon um achtzehn Uhr. Vielen Dank und viel Spass beim Baden!"]
  ],
  fragen:[
    { typ:"kurz", art:"finden", frage:"Um wie viel Uhr beginnt das Wellenbad?", loesung:["14.30","14:30","halb drei","halb 3","vierzehn Uhr dreissig","14 Uhr 30","14.30 Uhr","2.30"] },
    { typ:"mc", art:"finden", frage:"Wie lange dauert das Wellenbad?", richtig:"20 Minuten", falsch:["10 Minuten","30 Minuten","eine Stunde"] },
    { typ:"mc", art:"verbinden", frage:"Tim ist sieben Jahre alt. Darf er allein ins Wellenbad?", richtig:"Nein, nur mit einer erwachsenen Person.", falsch:["Ja, alle Kinder dürfen allein hinein.","Nein, Kinder dürfen gar nicht ins Wellenbad.","Ja, aber nur mit einer Schwimmbrille."] },
    { typ:"mc", art:"finden", frage:"Warum ist die Rutschbahn heute geschlossen?", richtig:"Sie wird repariert.", falsch:["Es hat zu viele Leute.","Das Wasser ist zu kalt.","Das Wellenbad läuft."] },
    { typ:"mc", art:"finden", frage:"Ab wann ist die Rutschbahn wieder offen?", richtig:"ab Montag", falsch:["ab morgen","ab 18 Uhr","in zwei Wochen"] },
    { typ:"multi", art:"finden", frage:"Was wurde in der Garderobe gefunden?", richtig:["eine blaue Badetasche","eine Schwimmbrille"], falsch:["eine rote Badetasche","ein Badetuch","ein Handy"] },
    { typ:"kurz", art:"finden", frage:"Wo kann man die gefundenen Sachen abholen?", loesung:["an der Kasse","Kasse","bei der Kasse"] },
    { typ:"mc", art:"finden", frage:"Wann schliesst das Hallenbad heute?", richtig:"um 18 Uhr", falsch:["um 14.30 Uhr","um 17 Uhr","um 20 Uhr"] },
    { typ:"tf", art:"finden", frage:"Stimmt das?", aussagen:[["Das Wellenbad ist im grossen Becken.","Stimmt"],["Die Rutschbahn ist heute offen.","Stimmt nicht"],["Der Eintritt ist heute günstiger.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"wortschatz", frage:"Die Durchsage beginnt mit «Liebe Badegäste». Wer ist damit gemeint?", richtig:"die Leute, die im Hallenbad baden", falsch:["die Leute, die im Hallenbad arbeiten","nur die Kinder im Schwimmkurs","die Gäste in einem Hotel"] },
    { typ:"mc", art:"ganz", frage:"Wozu gibt es diese Durchsage?", richtig:"Sie informiert die Leute im Bad über Wichtiges für heute.", falsch:["Sie lädt zu einem Schwimmwettkampf ein.","Sie erklärt, wie man richtig schwimmt.","Sie sagt, dass das Bad sofort schliesst."] }
  ]},

{ id:"h1-igel", stufe:1, titel:"Der Igel", art:"Radiobeitrag", thema:"NMG Tiere",
  situation:"Im Kinderradio gibt es jeden Tag einen kurzen Beitrag über ein Tier. Heute geht es um den Igel.",
  rollen:{ E:{name:"Sprecherin", stimme:"erzaehlerin"} },
  teile:[
    ["E","Im Herbst sieht man am Abend manchmal einen Igel durch den Garten laufen. Ein Igel hat sechs- bis achttausend Stacheln. Wenn er Angst hat, rollt er sich zu einer stacheligen Kugel zusammen. So kann ihn kaum ein Feind packen."],
    ["E","Igel fressen vor allem Käfer, Regenwürmer und Schnecken. Milch dürfen Igel nicht trinken. Davon bekommen sie Bauchweh. Wenn du einem Igel helfen willst, stell ihm eine flache Schale mit Wasser hin."],
    ["E","Von November bis März halten Igel Winterschlaf. Sie schlafen in einem Nest aus Blättern, zum Beispiel unter einer Hecke oder in einem Laubhaufen. Ihr Herz schlägt dann ganz langsam."],
    ["E","Darum ein Tipp: Lass im Herbst in einer Ecke im Garten einen Haufen Blätter liegen. Vielleicht zieht dort ein Igel ein."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Wie viele Stacheln hat ein Igel?", richtig:"6000 bis 8000", falsch:["600 bis 800","60 bis 80","60 000 bis 80 000"] },
    { typ:"mc", art:"finden", frage:"Was macht ein Igel, wenn er Angst hat?", richtig:"Er rollt sich zu einer Kugel zusammen.", falsch:["Er rennt schnell davon.","Er gräbt sich in die Erde ein.","Er klettert auf einen Baum."] },
    { typ:"multi", art:"finden", frage:"Was fressen Igel?", richtig:["Käfer","Regenwürmer","Schnecken"], falsch:["Brot","Gras","Nüsse"] },
    { typ:"mc", art:"verbinden", frage:"Warum soll man einem Igel keine Milch geben?", richtig:"Er bekommt davon Bauchweh.", falsch:["Milch ist zu teuer.","Igel mögen keine Milch.","Er wird davon zu dick."] },
    { typ:"kurz", art:"finden", frage:"Womit kann man einem Igel helfen?", loesung:["eine Schale mit Wasser","Wasser","eine flache Schale mit Wasser","Schale Wasser"] },
    { typ:"mc", art:"finden", frage:"Wann halten Igel Winterschlaf?", richtig:"von November bis März", falsch:["von Oktober bis Dezember","von Dezember bis Februar","von Januar bis Mai"] },
    { typ:"mc", art:"finden", frage:"Woraus ist das Nest für den Winterschlaf?", richtig:"aus Blättern", falsch:["aus Moos und Federn","aus Erde","aus Ästen"] },
    { typ:"mc", art:"verbinden", frage:"Warum soll man im Herbst einen Haufen Blätter im Garten liegen lassen?", richtig:"Ein Igel kann dort sein Winternest machen.", falsch:["Igel fressen die Blätter.","Die Blätter schützen den Rasen.","Das sieht schöner aus."] },
    { typ:"tf", art:"finden", frage:"Stimmt das?", aussagen:[["Igel sind oft am Abend unterwegs.","Stimmt"],["Im Winterschlaf schlägt das Herz des Igels sehr schnell.","Stimmt nicht"],["Igel können gut schwimmen.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"wortschatz", frage:"Was ist ein «Laubhaufen»?", richtig:"ein Haufen aus Blättern", falsch:["ein Haufen aus Steinen","ein Haufen aus Holz","ein Haufen aus Erde"] },
    { typ:"mc", art:"ganz", frage:"Worum geht es in diesem Beitrag?", richtig:"Wie der Igel lebt und wie man ihm helfen kann.", falsch:["Wie man einen Igel als Haustier hält.","Warum Igel für Menschen gefährlich sind.","Wo man im Zoo Igel sehen kann."] }
  ]},

/* ===================== Stufe 2: Zusammenhänge verstehen ===================== */
{ id:"h2-schulreise", stufe:2, titel:"Die Schulreise", art:"Gespräch", thema:"Schulalltag / Ausflug",
  situation:"Mia kommt von der Schule nach Hause. Sie erzählt ihrem Vater von der Schulreise.",
  rollen:{ V:{name:"Vater", stimme:"mann"}, M:{name:"Mia", stimme:"maedchen"} },
  teile:[
    ["V","Hallo Mia! Wie war die Schule?"],
    ["M","Gut! Frau Keller hat uns heute erzählt, wohin die Schulreise geht. Wir gehen auf den Uetliberg!"],
    ["V","Oh, schön. Fahrt ihr mit dem Zug hinauf?"],
    ["M","Ja. Zuerst fahren wir mit dem Tram zum Hauptbahnhof und dann mit der S10 auf den Uetliberg. Oben wandern wir auf dem Planetenweg bis zur Felsenegg."],
    ["V","Den Planetenweg kenne ich. Da steht bei jedem Planeten eine Tafel, oder?"],
    ["M","Genau. Wir bekommen ein Arbeitsblatt und müssen bei jeder Tafel eine Frage beantworten. Bei der Felsenegg essen wir dann unser Picknick."],
    ["V","Und wie kommt ihr wieder hinunter?"],
    ["M","Mit der Seilbahn nach Adliswil. Und von dort mit dem Zug zurück nach Zürich. Um halb fünf sind wir wieder beim Schulhaus."],
    ["V","Was musst du alles mitnehmen?"],
    ["M","Ein Picknick, etwas zum Trinken, gute Schuhe und eine Regenjacke. Frau Keller sagt, auf dem Berg kann das Wetter schnell ändern. Geld brauchen wir keins, die Schule bezahlt die Fahrkarten."],
    ["V","Und wann ist die Schulreise?"],
    ["M","Am Dienstag. Wenn es regnet, gehen wir am Donnerstag."],
    ["V","Gut. Dann kaufen wir am Montag zusammen etwas Feines fürs Picknick ein."],
    ["M","Au ja! Ich freue mich schon so! Darf ich auch eine kleine Schokolade mitnehmen?"],
    ["V","Eine kleine, ja."]
  ],
  fragen:[
    { typ:"ordnen", art:"verbinden", frage:"In welcher Reihenfolge passiert das an der Schulreise?", items:["mit dem Tram zum Hauptbahnhof","mit der S10 auf den Uetliberg","auf dem Planetenweg wandern","Picknick bei der Felsenegg","mit der Seilbahn nach Adliswil"] },
    { typ:"multi", art:"finden", frage:"Was muss Mia mitnehmen?", richtig:["eine Regenjacke","gute Schuhe","etwas zum Trinken"], falsch:["Geld für die Fahrkarte","ein Arbeitsblatt","eine Taschenlampe"] },
    { typ:"mc", art:"verbinden", frage:"Warum braucht Mia eine Regenjacke, auch wenn am Morgen die Sonne scheint?", richtig:"Weil das Wetter auf dem Berg schnell ändern kann.", falsch:["Weil es am Dienstag sicher regnet.","Weil es bei der Seilbahn nass ist.","Weil die Klasse bei Regen trotzdem geht."] },
    { typ:"tf", art:"verbinden", frage:"Stimmt das?", aussagen:[["Wenn es regnet, ist die Schulreise am Donnerstag.","Stimmt"],["Mia muss ihre Fahrkarte selbst bezahlen.","Stimmt nicht"],["Die Klasse übernachtet auf der Felsenegg.","Stimmt nicht"],["Mia war schon einmal auf dem Uetliberg.","Wurde nicht gesagt"]] },
    { typ:"kurz", art:"finden", frage:"Um wie viel Uhr ist die Klasse wieder beim Schulhaus?", loesung:["halb fünf","16.30","16:30","4.30","4:30","16 Uhr 30","sechzehn Uhr dreissig","halb 5","16.30 Uhr"] },
    { typ:"mc", art:"schliessen", frage:"Wie geht es Mia, wenn sie an die Schulreise denkt?", richtig:"Sie freut sich darauf.", falsch:["Sie hat ein bisschen Angst davor.","Sie findet die Schulreise langweilig.","Sie ist traurig, weil sie kein Geld hat."] },
    {typ:"kurz",art:"finden",frage:"Wie heisst Mias Lehrerin?",loesung:["Frau Keller","Keller"]},
    {typ:"mc",art:"finden",frage:"An welchem Tag ist die Schulreise, wenn das Wetter gut ist?",richtig:"am Dienstag",falsch:["am Montag","am Mittwoch","am Donnerstag"]},
    {typ:"mc",art:"finden",frage:"Was müssen die Kinder auf dem Planetenweg machen?",richtig:"Bei jeder Tafel eine Frage auf dem Arbeitsblatt beantworten.",falsch:["Bei jeder Tafel ein Foto machen.","Alle Planeten auswendig lernen.","Einen Planeten zeichnen."]},
    {typ:"tf",art:"verbinden",frage:"Wer sagt das?",wahl:["Mia","Vater"],aussagen:[["«Den Planetenweg kenne ich.»","Vater"],["«Geld brauchen wir keins.»","Mia"],["«Dann kaufen wir am Montag zusammen etwas Feines fürs Picknick ein.»","Vater"],["«Darf ich auch eine kleine Schokolade mitnehmen?»","Mia"]]},
    {typ:"mc",art:"verbinden",frage:"Wie kommt die Klasse von der Felsenegg wieder hinunter?",richtig:"mit der Seilbahn nach Adliswil",falsch:["mit der S10 zum Hauptbahnhof","mit dem Tram zum Schulhaus","zu Fuss bis nach Zürich"]},
    {typ:"mc",art:"ganz",frage:"Worum geht es in diesem Gespräch?",richtig:"Mia erzählt ihrem Vater, wie die Schulreise geplant ist.",falsch:["Mia erzählt, was sie auf der Schulreise erlebt hat.","Der Vater plant eine Wanderung für die Familie.","Mia und ihr Vater streiten über das Picknick."]}
  ]},

{ id:"h2-pet", stufe:2, titel:"Was passiert mit der PET-Flasche?", art:"Interview im Radio", thema:"NMG Umwelt",
  situation:"In einer Radiosendung spricht die Moderatorin mit Herrn Graf. Er arbeitet in einer Recyclingfirma.",
  rollen:{ M:{name:"Moderatorin", stimme:"erzaehlerin"}, G:{name:"Herr Graf", stimme:"mann2"} },
  teile:[
    ["M","Willkommen bei «Wissen am Mittag». In der Schweiz trinken wir jedes Jahr aus über einer Milliarde PET-Flaschen. Was passiert eigentlich mit diesen Flaschen? Das frage ich Herrn Graf. Er arbeitet in einer Recyclingfirma. Herr Graf, wohin gehört eine leere PET-Flasche?"],
    ["G","In die PET-Sammlung. Sammelstellen gibt es in fast jedem Supermarkt und an vielen Bahnhöfen. Ganz wichtig: Nur Getränkeflaschen aus PET gehören hinein. Flaschen von Shampoo oder Putzmitteln gehören nicht in die PET-Sammlung."],
    ["M","Und was passiert dann mit den Flaschen?"],
    ["G","Ein Lastwagen bringt sie in ein Sortierwerk. Dort werden sie nach Farben sortiert: durchsichtig, hellblau, grün und braun. Danach werden die Flaschen in ganz kleine Stücke zerschnitten und gewaschen. Diese Stücke nennt man Flakes, auf Deutsch Flocken."],
    ["M","Und aus diesen Flocken macht man wieder neue Flaschen?"],
    ["G","Ja. Die Flocken werden geschmolzen. Daraus entstehen kleine Körner. Aus den Körnern macht eine Fabrik wieder neue Flaschen. Aus farbigen Flocken macht man zum Beispiel auch Fasern für Pullover."],
    ["M","Wie viele Flaschen kommen denn zurück?"],
    ["G","Mehr als acht von zehn Flaschen. Das ist schon viel. Aber jede Flasche, die im Abfall landet, ist eine verlorene Flasche. Darum mein Tipp: Leere Flaschen flach drücken und immer zur Sammelstelle bringen."],
    ["M","Herzlichen Dank, Herr Graf."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Was gehört in die PET-Sammlung?", richtig:"leere Getränkeflaschen aus PET", falsch:["Shampooflaschen","Flaschen von Putzmitteln","alle Flaschen aus Plastik"] },
    { typ:"ordnen", art:"verbinden", frage:"Was passiert mit der Flasche? Bring die Schritte in die richtige Reihenfolge.", items:["Die Flasche kommt in die PET-Sammlung.","Ein Lastwagen bringt sie ins Sortierwerk.","Die Flaschen werden nach Farben sortiert.","Sie werden zerschnitten und gewaschen.","Die Flocken werden geschmolzen.","Eine Fabrik macht neue Flaschen."] },
    { typ:"kurz", art:"wortschatz", frage:"Wie nennt man die ganz kleinen Plastikstücke?", loesung:["Flakes","Flocken"] },
    { typ:"tf", art:"verbinden", frage:"Stimmt das?", aussagen:[["Mehr als die Hälfte der PET-Flaschen kommt zurück.","Stimmt"],["Aus farbigen Flocken kann man Fasern für Pullover machen.","Stimmt"],["Herr Graf arbeitet in einem Supermarkt.","Stimmt nicht"],["Eine PET-Flasche braucht 100 Jahre, bis sie zerfällt.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"ganz", frage:"Was will Herr Graf den Zuhörerinnen und Zuhörern vor allem sagen?", richtig:"Leere PET-Flaschen sollte man immer zur Sammelstelle bringen.", falsch:["Man sollte keine PET-Flaschen mehr kaufen.","Man muss die Flaschen vor dem Sammeln waschen.","PET-Recycling lohnt sich nicht."] },
    {typ:"mc",art:"finden",frage:"Wo gibt es Sammelstellen für PET-Flaschen?",richtig:"in fast jedem Supermarkt und an vielen Bahnhöfen",falsch:["nur beim Recyclinghof","nur in den Schulhäusern","bei jeder Post"]},
    {typ:"multi",art:"finden",frage:"Nach welchen Farben werden die Flaschen sortiert?",richtig:["durchsichtig","hellblau","grün","braun"],falsch:["rot","gelb"]},
    {typ:"mc",art:"finden",frage:"Wie heisst die Radiosendung?",richtig:"Wissen am Mittag",falsch:["Wissen am Morgen","Radio Recycling","Fragen am Mittag"]},
    {typ:"mc",art:"verbinden",frage:"Was entsteht, wenn man die Flocken schmilzt?",richtig:"kleine Körner",falsch:["Flaschendeckel","Plastiktüten","Farbe"]},
    {typ:"mc",art:"schliessen",frage:"Herr Graf sagt: «Jede Flasche, die im Abfall landet, ist eine verlorene Flasche.» Was meint er damit?",richtig:"Aus dieser Flasche kann man nichts Neues mehr machen.",falsch:["Jemand hat diese Flasche verloren.","Diese Flasche ist kaputt.","Man muss im Abfall nach Flaschen suchen."]},
    {typ:"tf",art:"finden",frage:"Stimmt das?",aussagen:[["In der Schweiz trinkt man jedes Jahr aus über einer Milliarde PET-Flaschen.","Stimmt"],["Im Sortierwerk werden die Flaschen nach ihrer Grösse sortiert.","Stimmt nicht"],["Neue Flaschen aus Flocken sind billiger.","Wurde nicht gesagt"]]}
  ]},

{ id:"h2-schluessel", stufe:2, titel:"Der verschwundene Schlüssel", art:"Geschichte", thema:"Schulalltag",
  situation:"Eine kurze Geschichte aus dem Schulhaus. Es geht um Elif und den Schlüssel für den Pausenkiosk.",
  rollen:{ E:{name:"Erzählerin", stimme:"erzaehlerin"}, L:{name:"Elif", stimme:"maedchen"}, B:{name:"Herr Brunner", stimme:"mann"} },
  teile:[
    ["E","Jeden Freitag verkauft die Klasse 5a am Pausenkiosk Äpfel und Brötchen. Das Geld kommt in die Klassenkasse. Heute ist Elif für den Schlüssel zuständig. Doch als sie den Kiosk öffnen will, ist der Schlüssel weg."],
    ["L","Oh nein! Heute Morgen war er doch noch in meiner Jackentasche. Das weiss ich genau. Im Tram habe ich ihn noch gespürt."],
    ["E","Elif überlegt. Nach dem Tram ist sie direkt ins Schulhaus gegangen. Im Gang hat sie die Jacke an den Haken gehängt. Danach hatte sie Turnen. Die Jacke hatte sie in der Turnhalle gar nicht dabei. Elif geht zum Hauswart."],
    ["L","Herr Brunner, hat jemand einen Schlüssel abgegeben? Er hat einen roten Anhänger."],
    ["B","Einen Schlüssel mit rotem Anhänger? Nein, tut mir leid. Aber heute Morgen habe ich im Gang vor deinem Schulzimmer geputzt. Dort lag eine Jacke am Boden. Ich habe sie wieder an den Haken gehängt."],
    ["E","Elif rennt zurück zu ihrer Jacke. Sie schaut unter die Garderobe. Und tatsächlich: Ganz hinten, zwischen zwei Turnsäcken, liegt der Schlüssel mit dem roten Anhänger."],
    ["L","Da ist er ja! Er ist bestimmt aus der Tasche gefallen, als die Jacke vom Haken gerutscht ist. Danke, Herr Brunner!"],
    ["E","Zehn Minuten später ist der Kiosk offen. Und Elif macht ab jetzt immer den Reissverschluss ihrer Jackentasche zu."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Was verkauft die Klasse am Pausenkiosk?", richtig:"Äpfel und Brötchen", falsch:["Äpfel und Schokolade","Brötchen und Getränke","Kuchen und Äpfel"] },
    { typ:"mc", art:"schliessen", frage:"Wie fühlt sich Elif, als sie merkt, dass der Schlüssel weg ist?", richtig:"Sie erschrickt.", falsch:["Sie ist fröhlich.","Sie ist gelangweilt.","Sie ist stolz."] },
    { typ:"ordnen", art:"verbinden", frage:"Bring die Geschichte in die richtige Reihenfolge.", items:["Elif fährt mit dem Tram zur Schule.","Elif hängt ihre Jacke an den Haken.","Elif hat Turnen.","Elif fragt den Hauswart nach dem Schlüssel.","Elif findet den Schlüssel unter der Garderobe."] },
    { typ:"kurz", art:"finden", frage:"Welche Farbe hat der Anhänger am Schlüssel?", loesung:["rot","roten","rote"] },
    { typ:"mc", art:"verbinden", frage:"Wie ist der Schlüssel unter die Garderobe gekommen?", richtig:"Die Jacke ist vom Haken gerutscht, und der Schlüssel ist aus der Tasche gefallen.", falsch:["Elif hat ihn dort versteckt.","Der Hauswart hat ihn dort hingelegt.","Ein anderes Kind hat ihn verloren."] },
    {typ:"mc",art:"finden",frage:"Wohin kommt das Geld vom Pausenkiosk?",richtig:"in die Klassenkasse",falsch:["in die Schulkasse","zum Hauswart","an ein Tierheim"]},
    {typ:"kurz",art:"finden",frage:"An welchem Wochentag verkauft die Klasse am Pausenkiosk?",loesung:["Freitag","am Freitag","jeden Freitag"]},
    {typ:"mc",art:"finden",frage:"Womit ist Elif zur Schule gefahren?",richtig:"mit dem Tram",falsch:["mit dem Bus","mit dem Velo","mit dem Zug"]},
    {typ:"mc",art:"verbinden",frage:"Warum kann Elif den Schlüssel nicht in der Turnhalle verloren haben?",richtig:"Sie hatte die Jacke in der Turnhalle nicht dabei.",falsch:["Die Turnhalle war geschlossen.","Sie hatte heute kein Turnen.","Der Hauswart hatte die Turnhalle schon geputzt."]},
    {typ:"mc",art:"verbinden",frage:"Was erzählt Herr Brunner, das Elif weiterhilft?",richtig:"Er hat eine Jacke am Boden gefunden und wieder aufgehängt.",falsch:["Er hat den Schlüssel in seinem Büro.","Er hat ein Kind mit dem Schlüssel gesehen.","Er hat einen zweiten Schlüssel."]},
    {typ:"mc",art:"schliessen",frage:"Warum macht Elif ab jetzt immer den Reissverschluss der Jackentasche zu?",richtig:"Sie will nicht noch einmal etwas verlieren.",falsch:["Ihre Mutter hat es ihr befohlen.","Der Reissverschluss ist neu.","Herr Brunner hat es verlangt."]},
    {typ:"mc",art:"schliessen",frage:"Wie fühlt sich Elif wohl, als sie den Schlüssel findet?",richtig:"erleichtert",falsch:["enttäuscht","wütend","gelangweilt"]}
  ]},

{ id:"h2-velo", stufe:2, titel:"Im Veloladen", art:"Gespräch", thema:"Alltag / Verkehr",
  situation:"Jonas bringt sein Velo in einen Veloladen. Er spricht mit der Velomechanikerin Frau Ott.",
  rollen:{ O:{name:"Frau Ott", stimme:"frau"}, J:{name:"Jonas", stimme:"junge"} },
  teile:[
    ["O","Hallo! Wie kann ich dir helfen?"],
    ["J","Hallo. Mein Velo macht seit einer Woche komische Geräusche. Und die Bremse vorne funktioniert fast nicht mehr. Nächsten Mittwoch habe ich die Veloprüfung."],
    ["O","Zeig mal her. … Aha. Die Kette ist ganz trocken, die muss man ölen. Das geht schnell. Aber die Bremsklötze vorne sind völlig abgefahren. Die muss ich ersetzen."],
    ["J","Wie viel kostet das?"],
    ["O","Die Bremsklötze kosten fünfzehn Franken. Das Ölen mache ich gratis. Aber schau mal hier: Dein Licht hinten fehlt. Ohne Rücklicht darfst du an der Veloprüfung nicht mitfahren."],
    ["J","Oh nein. Das ist letzte Woche abgebrochen. Mein Bruder ist mit seinem Velo dagegengefahren."],
    ["O","Ein neues Rücklicht kostet zwanzig Franken. Zusammen macht das fünfunddreissig Franken."],
    ["J","Ich habe aber nur dreissig Franken dabei. Das ist mein ganzes Taschengeld."],
    ["O","Dann machen wir es so: Heute mache ich die Bremse und die Kette. Das Rücklicht kannst du am Samstag mit deinen Eltern holen."],
    ["J","Okay. Wann ist das Velo fertig?"],
    ["O","Komm morgen nach der Schule vorbei, so um vier Uhr. Dann ist alles bereit."],
    ["J","Super, danke! Und eigentlich muss mein Bruder das Rücklicht bezahlen, oder?"],
    ["O","Hm, das müsst ihr zu Hause besprechen."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Wann ist Jonas' Veloprüfung?", richtig:"nächsten Mittwoch", falsch:["morgen","am Samstag","nächsten Donnerstag"] },
    { typ:"multi", art:"finden", frage:"Was stimmt an Jonas' Velo nicht?", richtig:["Es macht komische Geräusche.","Die vordere Bremse funktioniert fast nicht.","Das Rücklicht fehlt."], falsch:["Ein Reifen ist platt.","Die Klingel ist kaputt."] },
    { typ:"mc", art:"finden", frage:"Wie viel kosten die neuen Bremsklötze?", richtig:"15 Franken", falsch:["20 Franken","30 Franken","35 Franken"] },
    { typ:"kurz", art:"verbinden", frage:"Wie viel kosten Bremsklötze und Rücklicht zusammen?", loesung:["35","35 Franken","fünfunddreissig","fünfunddreissig Franken","35 Fr."] },
    { typ:"mc", art:"verbinden", frage:"Warum kann Jonas heute nicht alles machen lassen?", richtig:"Er hat nur 30 Franken dabei.", falsch:["Der Laden schliesst gleich.","Frau Ott hat kein Rücklicht mehr.","Seine Eltern haben es verboten."] },
    { typ:"mc", art:"verbinden", frage:"Warum braucht Jonas unbedingt ein neues Rücklicht?", richtig:"Ohne Rücklicht darf er an der Veloprüfung nicht mitfahren.", falsch:["Das alte war zu schwach.","Frau Ott verkauft gern Rücklichter.","Seine Eltern wünschen sich ein neues."] },
    { typ:"mc", art:"finden", frage:"Wie ist das Rücklicht kaputtgegangen?", richtig:"Jonas' Bruder ist mit seinem Velo dagegengefahren.", falsch:["Jonas ist mit dem Velo gestürzt.","Jemand hat es gestohlen.","Es ist im Regen kaputtgegangen."] },
    { typ:"kurz", art:"finden", frage:"Um wie viel Uhr kann Jonas morgen sein Velo abholen?", loesung:["um vier","vier","4","4 Uhr","16 Uhr","16.00","16:00","vier Uhr"] },
    { typ:"tf", art:"verbinden", frage:"Stimmt das?", aussagen:[["Das Ölen der Kette kostet nichts.","Stimmt"],["Frau Ott repariert heute auch das Rücklicht.","Stimmt nicht"],["Jonas holt das Rücklicht am Samstag mit seinen Eltern.","Stimmt"],["Jonas' Velo ist zwei Jahre alt.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"schliessen", frage:"Frau Ott sagt: «Das müsst ihr zu Hause besprechen.» Was meint sie damit?", richtig:"Sie will nicht entscheiden, wer das Rücklicht bezahlt.", falsch:["Der Bruder muss das Rücklicht sicher bezahlen.","Jonas soll sein Velo zu Hause reparieren.","Sie findet Jonas unhöflich."] },
    { typ:"mc", art:"ganz", frage:"Worum geht es in diesem Gespräch?", richtig:"Jonas lässt sein Velo vor der Veloprüfung reparieren.", falsch:["Jonas kauft sich ein neues Velo.","Jonas übt mit Frau Ott für die Veloprüfung.","Jonas streitet mit seinem Bruder."] }
  ]},

{ id:"h2-wasser", stufe:2, titel:"Woher kommt unser Trinkwasser?", art:"Interview im Radio", thema:"NMG Wasser",
  situation:"In der Radiosendung «Wissen am Mittag» spricht der Moderator mit Frau Bühler. Sie arbeitet bei der Wasserversorgung.",
  rollen:{ M:{name:"Moderator", stimme:"mann"}, B:{name:"Frau Bühler", stimme:"frau"} },
  teile:[
    ["M","Willkommen bei «Wissen am Mittag». Wir drehen den Wasserhahn auf – und schon kommt sauberes Wasser. Aber woher kommt es eigentlich? Das frage ich Frau Bühler von der Wasserversorgung. Frau Bühler, woher kommt das Trinkwasser in Zürich?"],
    ["B","Das meiste, etwa siebzig Prozent, kommt aus dem Zürichsee. Der Rest ist Grundwasser und Quellwasser. Das Quellwasser kommt aus den Hügeln rund um die Stadt."],
    ["M","Wasser aus dem See? Kann man das einfach so trinken?"],
    ["B","Nein, nicht direkt. Wir pumpen das Wasser aus etwa dreissig Metern Tiefe herauf. Dort ist es sauberer und das ganze Jahr kühl. Dann wird es in mehreren Schritten gereinigt, zum Beispiel mit Sandfiltern und mit Kohle. Erst danach kommt es in die Leitungen."],
    ["M","Wie viel Wasser braucht eine Person pro Tag?"],
    ["B","Im Haushalt etwa hundertvierzig Liter. Zum Trinken und Kochen brauchen wir davon nur wenige Liter. Am meisten Wasser brauchen wir für die Toilette, zum Duschen und für die Waschmaschine."],
    ["M","Haben Sie einen Tipp zum Wassersparen?"],
    ["B","Lieber kurz duschen als baden. In eine Badewanne passen etwa hundertfünfzig Liter. Wer fünf Minuten duscht, braucht nur etwa halb so viel. Und beim Zähneputzen: Wasserhahn zu!"],
    ["M","Aber muss man in der Schweiz überhaupt Wasser sparen? Wir haben doch so viele Seen."],
    ["B","Das stimmt, bei uns gibt es viel Wasser. Aber das Pumpen und das Reinigen brauchen viel Energie. Darum lohnt es sich trotzdem."],
    ["M","Vielen Dank, Frau Bühler."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Woher kommt das meiste Trinkwasser in Zürich?", richtig:"aus dem Zürichsee", falsch:["aus der Limmat","aus den Bergen","aus dem Regen"] },
    { typ:"kurz", art:"finden", frage:"Wie viel Prozent des Trinkwassers kommen aus dem See?", loesung:["70","siebzig","70 Prozent","siebzig Prozent","70 %"] },
    { typ:"multi", art:"finden", frage:"Woher kommt der Rest des Trinkwassers?", richtig:["Grundwasser","Quellwasser"], falsch:["Regenwasser","Wasser aus der Limmat","Meerwasser"] },
    { typ:"mc", art:"finden", frage:"Aus welcher Tiefe wird das Seewasser heraufgepumpt?", richtig:"aus etwa 30 Metern", falsch:["aus etwa 3 Metern","aus etwa 13 Metern","aus etwa 300 Metern"] },
    { typ:"mc", art:"verbinden", frage:"Was passiert mit dem Seewasser, bevor es in die Leitungen kommt?", richtig:"Es wird in mehreren Schritten gereinigt.", falsch:["Es wird gekocht.","Es wird mit Mineralwasser gemischt.","Es wird gar nicht verändert."] },
    { typ:"mc", art:"finden", frage:"Wie viel Wasser braucht eine Person im Haushalt pro Tag?", richtig:"etwa 140 Liter", falsch:["etwa 14 Liter","etwa 40 Liter","etwa 1400 Liter"] },
    { typ:"multi", art:"finden", frage:"Wofür brauchen wir am meisten Wasser?", richtig:["für die Toilette","zum Duschen","für die Waschmaschine"], falsch:["zum Trinken","zum Kochen","zum Blumengiessen"] },
    { typ:"mc", art:"verbinden", frage:"Wie viel Wasser braucht man etwa, wenn man fünf Minuten duscht?", richtig:"etwa 75 Liter", falsch:["etwa 15 Liter","etwa 150 Liter","etwa 300 Liter"] },
    { typ:"mc", art:"schliessen", frage:"Warum lohnt es sich auch in der Schweiz, Wasser zu sparen?", richtig:"Pumpen und Reinigen brauchen viel Energie.", falsch:["Die Seen trocknen bald aus.","Wasser kostet in der Schweiz sehr viel.","Es gibt in der Schweiz wenig Wasser."] },
    { typ:"tf", art:"finden", frage:"Stimmt das?", aussagen:[["Das Quellwasser kommt aus den Hügeln rund um die Stadt.","Stimmt"],["Zum Trinken und Kochen braucht man am meisten Wasser.","Stimmt nicht"],["In 30 Metern Tiefe ist das Seewasser das ganze Jahr kühl.","Stimmt"],["Zürcher Leitungswasser ist gesünder als Mineralwasser.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"ganz", frage:"Was erfährt man in dieser Sendung?", richtig:"Woher das Trinkwasser kommt und wie man Wasser sparen kann.", falsch:["Wie man im Zürichsee sicher schwimmt.","Warum Leitungswasser ungesund ist.","Wie Mineralwasser hergestellt wird."] }
  ]},

/* ===================== Stufe 3: Zwischen den Zeilen hören ===================== */
{ id:"h3-klassenrat", stufe:3, titel:"Streit um den Pausenplatz", art:"Gespräch im Klassenrat", thema:"Schulalltag",
  situation:"Im Klassenrat besprechen die Kinder Probleme aus dem Schulalltag. Heute hat Lina ein Thema mitgebracht.",
  rollen:{ F:{name:"Frau Meier", stimme:"frau"}, L:{name:"Lina", stimme:"maedchen"}, B:{name:"Ben", stimme:"junge"} },
  teile:[
    ["F","Im Klassenrat haben wir heute ein Thema von Lina. Lina, erzähl mal."],
    ["L","Also … in der grossen Pause spielen die Jungs aus unserer Klasse immer Fussball, und zwar auf dem ganzen Platz. Wir können dort gar nicht mehr Seil springen oder Fangen spielen. Gestern hat mich ein Ball am Kopf getroffen. Das hat richtig wehgetan."],
    ["B","Das war aber keine Absicht! Ich habe mich sofort entschuldigt."],
    ["L","Ja, das stimmt. Trotzdem: Es ist jeden Tag dasselbe."],
    ["F","Ben, wie siehst du das?"],
    ["B","Ehrlich gesagt verstehe ich Lina schon. Aber Fussball braucht halt viel Platz. Und das kleine Feld hinter der Turnhalle ist immer nass und rutschig."],
    ["F","Hat jemand eine Idee, wie wir das lösen könnten?"],
    ["L","Vielleicht könnten wir den Platz in zwei Hälften teilen. Eine Hälfte für Fussball und eine Hälfte für die anderen Spiele."],
    ["B","Hm. Oder wir wechseln ab: Am Montag, Mittwoch und Freitag spielen wir Fussball auf dem grossen Platz, und am Dienstag und Donnerstag gehört er euch."],
    ["L","Das finde ich nicht so fair. Dann habt ihr drei Tage und wir nur zwei."],
    ["F","Dann stimmen wir ab. Wer ist für Linas Vorschlag mit den zwei Hälften? … Das ist die Mehrheit. Wir probieren es zwei Wochen lang aus und sprechen dann im Klassenrat wieder darüber."],
    ["B","Okay. Ich sage es den anderen aus dem Fussballteam."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Worüber beschwert sich Lina?", richtig:"Die Fussballer brauchen in der Pause den ganzen Platz.", falsch:["Niemand will mit ihr Fussball spielen.","Das Feld hinter der Turnhalle ist nass.","Ben hat sich nicht entschuldigt."] },
    { typ:"tf", art:"verbinden", frage:"Wer sagt das?", wahl:["Lina","Ben","Frau Meier"], aussagen:[["«Fussball braucht halt viel Platz.»","Ben"],["«Wir könnten den Platz in zwei Hälften teilen.»","Lina"],["«Wir probieren es zwei Wochen lang aus.»","Frau Meier"],["«Dann habt ihr drei Tage und wir nur zwei.»","Lina"]] },
    { typ:"mc", art:"schliessen", frage:"Ben sagt: «Ehrlich gesagt verstehe ich Lina schon.» Was zeigt dieser Satz?", richtig:"Ben kann Linas Ärger verstehen, auch wenn er weiter Fussball spielen will.", falsch:["Ben will nie mehr Fussball spielen.","Ben glaubt Lina nicht.","Ben ist wütend auf Lina."] },
    { typ:"mc", art:"schliessen", frage:"Warum findet Lina Bens Vorschlag nicht fair?", richtig:"Die Fussballer hätten mehr Tage als die anderen Kinder.", falsch:["Am Mittwoch ist keine Schule.","Sie spielt selbst lieber Fussball.","Frau Meier ist dagegen."] },
    { typ:"mc", art:"ganz", frage:"Wie endet der Klassenrat?", richtig:"Die Klasse probiert Linas Vorschlag zwei Wochen lang aus.", falsch:["Fussball ist in der Pause jetzt verboten.","Die Fussballer spielen nur noch hinter der Turnhalle.","Bens Vorschlag wird angenommen."] },
    {typ:"mc",art:"finden",frage:"Was ist Lina gestern passiert?",richtig:"Ein Ball hat sie am Kopf getroffen.",falsch:["Sie ist beim Seilspringen gestürzt.","Ben hat sie geschubst.","Sie durfte nicht mitspielen."]},
    {typ:"mc",art:"verbinden",frage:"Warum wollen die Jungs nicht auf dem Feld hinter der Turnhalle spielen?",richtig:"Das Feld ist immer nass und rutschig.",falsch:["Dort ist Fussball verboten.","Das Feld ist zu weit weg.","Dort spielen die Kleinen."]},
    {typ:"multi",art:"finden",frage:"Was möchten Lina und andere Kinder auf dem Platz spielen?",richtig:["Seil springen","Fangen"],falsch:["Fussball","Basketball","Verstecken"]},
    {typ:"mc",art:"schliessen",frage:"Lina sagt: «Ja, das stimmt. Trotzdem: Es ist jeden Tag dasselbe.» Was meint sie?",richtig:"Ben hat sich zwar entschuldigt, aber das Problem ist nicht gelöst.",falsch:["Ben hat sich gar nicht entschuldigt.","Lina will auch jeden Tag Fussball spielen.","Lina ist nicht mehr verärgert."]},
    {typ:"mc",art:"verbinden",frage:"Wie entscheidet die Klasse, welcher Vorschlag gilt?",richtig:"Sie stimmt ab.",falsch:["Frau Meier entscheidet allein.","Ben und Lina losen.","Die Fussballer entscheiden."]},
    {typ:"mc",art:"schliessen",frage:"Ben sagt am Schluss: «Okay. Ich sage es den anderen aus dem Fussballteam.» Was zeigt das?",richtig:"Ben hält sich an den Entscheid, auch wenn er einen anderen Vorschlag hatte.",falsch:["Ben ist beleidigt und will nicht mehr mitmachen.","Ben will die Abstimmung wiederholen.","Ben hört mit Fussball ganz auf."]}
  ]},

{ id:"h3-tierheim", stufe:3, titel:"Zu Besuch im Tierheim", art:"Interview", thema:"NMG Tiere / Berufe",
  situation:"Emma schreibt für die Schülerzeitung. Sie besucht ein Tierheim und spricht mit der Tierpflegerin Frau Studer.",
  rollen:{ R:{name:"Emma", stimme:"maedchen"}, S:{name:"Frau Studer", stimme:"frau"} },
  teile:[
    ["R","Hallo, ich bin Emma von der Schülerzeitung. Ich bin heute im Tierheim und spreche mit Frau Studer. Sie ist Tierpflegerin. Frau Studer, wie viele Tiere leben zurzeit hier?"],
    ["S","Im Moment haben wir vierzehn Hunde, etwa dreissig Katzen und viele Kaninchen und Meerschweinchen."],
    ["R","Woher kommen die Tiere?"],
    ["S","Manche wurden gefunden, zum Beispiel eine Katze, die sich verlaufen hat. Andere werden abgegeben. Oft hören wir: «Wir haben keine Zeit mehr für den Hund.» Oder: «Unser Kind hat keine Lust mehr auf das Kaninchen.»"],
    ["R","Das klingt traurig."],
    ["S","Ja, das ist es manchmal. Ein Tier ist kein Spielzeug. Ein Kaninchen kann acht bis zehn Jahre alt werden, eine Katze sogar fünfzehn Jahre oder mehr. Man muss sich also gut überlegen, ob man so lange für ein Tier sorgen will."],
    ["R","Was ist das Schönste an Ihrer Arbeit?"],
    ["S","Wenn ein Tier, das lange bei uns war, endlich ein neues Zuhause findet. Letzte Woche hat ein älteres Ehepaar unseren Hund Bruno abgeholt. Bruno war fast ein Jahr hier, weil niemand einen alten Hund wollte. Als er ins Auto gesprungen ist, hat er mit dem Schwanz gewedelt wie verrückt. Da hatte ich Tränen in den Augen."],
    ["R","Und was ist schwierig?"],
    ["S","Die vielen Wochenenden. Die Tiere brauchen auch am Sonntag Futter und Bewegung. Aber ehrlich gesagt: Ich würde mit keinem anderen Beruf tauschen."],
    ["R","Vielen Dank, Frau Studer!"]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Wie viele Hunde leben zurzeit im Tierheim?", richtig:"14", falsch:["4","30","40"] },
    { typ:"multi", art:"verbinden", frage:"Warum kommen Tiere ins Tierheim? Wähle alle Gründe, die Frau Studer nennt.", richtig:["Sie wurden gefunden.","Die Besitzer haben keine Zeit mehr.","Ein Kind hat keine Lust mehr auf das Tier."], falsch:["Die Tiere sind krank.","Die Besitzer ziehen ins Ausland.","Das Futter ist zu teuer."] },
    { typ:"mc", art:"schliessen", frage:"Warum hatte Frau Studer Tränen in den Augen, als Bruno abgeholt wurde?", richtig:"Sie hat sich gefreut, dass Bruno endlich ein Zuhause hat.", falsch:["Sie war traurig, weil sie Bruno behalten wollte.","Bruno hat sie gebissen.","Das Ehepaar war unfreundlich zu ihr."] },
    { typ:"mc", art:"schliessen", frage:"Frau Studer sagt: «Ein Tier ist kein Spielzeug.» Was meint sie damit?", richtig:"Ein Tier braucht viele Jahre lang Pflege – man kann es nicht einfach weglegen.", falsch:["Man darf mit Tieren nicht spielen.","Tiere mögen kein Spielzeug.","Spielzeug ist für Tiere gefährlich."] },
    { typ:"tf", art:"ganz", frage:"Tatsache oder Meinung?", wahl:["Tatsache","Meinung"], aussagen:[["Ein Kaninchen kann acht bis zehn Jahre alt werden.","Tatsache"],["Ich würde mit keinem anderen Beruf tauschen.","Meinung"],["Bruno war fast ein Jahr im Tierheim.","Tatsache"]] },
    { typ:"mc", art:"ganz", frage:"Was möchte Frau Studer den Zuhörenden vor allem mitgeben?", richtig:"Man soll sich gut überlegen, ob man lange für ein Tier sorgen kann.", falsch:["Man soll nur junge Tiere aus dem Tierheim holen.","Tierpflegerin ist ein einfacher Beruf.","Katzen sind bessere Haustiere als Kaninchen."] },
    {typ:"kurz",art:"finden",frage:"Für welche Zeitung macht Emma das Interview?",loesung:["Schülerzeitung","für die Schülerzeitung","die Schülerzeitung"]},
    {typ:"mc",art:"finden",frage:"Wie alt kann eine Katze werden?",richtig:"15 Jahre oder mehr",falsch:["8 bis 10 Jahre","etwa 5 Jahre","bis zu 30 Jahre"]},
    {typ:"mc",art:"verbinden",frage:"Warum war Bruno so lange im Tierheim?",richtig:"Niemand wollte einen alten Hund.",falsch:["Bruno war lange krank.","Bruno hat zu viel gebellt.","Bruno hatte Angst vor Menschen."]},
    {typ:"mc",art:"schliessen",frage:"Bruno hat «mit dem Schwanz gewedelt wie verrückt». Was zeigt das?",richtig:"Bruno hat sich sehr gefreut.",falsch:["Bruno hatte Angst vor dem Auto.","Bruno wollte im Tierheim bleiben.","Bruno war sehr müde."]},
    {typ:"mc",art:"finden",frage:"Was findet Frau Studer an ihrer Arbeit schwierig?",richtig:"dass sie auch an vielen Wochenenden arbeiten muss",falsch:["dass die Hunde oft beissen","dass sie sehr früh aufstehen muss","dass es zu wenig Futter gibt"]},
    {typ:"tf",art:"verbinden",frage:"Wer sagt das?",wahl:["Emma","Frau Studer"],aussagen:[["«Das klingt traurig.»","Emma"],["«Ein Tier ist kein Spielzeug.»","Frau Studer"],["«Was ist das Schönste an Ihrer Arbeit?»","Emma"],["«Da hatte ich Tränen in den Augen.»","Frau Studer"]]}
  ]},

{ id:"h3-lager", stufe:3, titel:"Der erste Abend im Lager", art:"Geschichte", thema:"Klassenlager",
  situation:"Eine Geschichte aus dem Klassenlager in den Bergen. Hör genau hin, wie es Noa geht.",
  rollen:{ E:{name:"Erzählerin", stimme:"erzaehlerin"}, K:{name:"Frau Keller", stimme:"frau"}, N:{name:"Noa", stimme:"maedchen"} },
  teile:[
    ["E","Es ist der erste Abend im Klassenlager. Die anderen Mädchen im Zimmer lachen und erzählen Witze. Noa liegt in ihrem Schlafsack und schaut an die Decke. Sie sagt kein Wort. Da klopft es an der Tür. Frau Keller schaut herein."],
    ["K","Noa, kommst du kurz mit? Ich brauche jemanden, der mir hilft, den Tee für morgen vorzubereiten."],
    ["E","Noa steht auf. In der Küche ist es ruhig. Frau Keller stellt ihr eine Tasse warmen Tee hin."],
    ["K","Weisst du, in meinem ersten Lager war ich auch ganz still. Ich habe die ganze erste Nacht an meinen Hund gedacht."],
    ["N","Ich vermisse meine kleine Schwester. Zu Hause schlafen wir im selben Zimmer. Und jetzt ist alles so … anders."],
    ["K","Das verstehe ich gut. Möchtest du ihr morgen eine Postkarte schreiben? Dann kannst du ihr erzählen, was ihr hier alles erlebt."],
    ["N","Ja … das wäre schön. Ich könnte ihr ein Murmeltier zeichnen. Murmeltiere findet sie lustig."],
    ["E","Als Noa zurück ins Zimmer kommt, rückt Sara ein Stück zur Seite und fragt: «Willst du auch einen Witz hören?» Noa lächelt – zum ersten Mal an diesem Abend."]
  ],
  fragen:[
    { typ:"mc", art:"schliessen", frage:"Wie geht es Noa am Anfang der Geschichte?", richtig:"Sie hat Heimweh.", falsch:["Sie ist wütend auf die anderen Mädchen.","Sie freut sich auf den nächsten Tag.","Sie hat Bauchweh vom Essen."] },
    { typ:"mc", art:"schliessen", frage:"Warum holt Frau Keller Noa wohl in die Küche?", richtig:"Sie hat gemerkt, dass es Noa nicht gut geht, und will mit ihr reden.", falsch:["Sie schafft die Arbeit allein nicht.","Noa soll für alle das Abendessen kochen.","Noa war im Zimmer zu laut."] },
    { typ:"mc", art:"finden", frage:"Wen vermisst Noa?", richtig:"ihre kleine Schwester", falsch:["ihren Hund","ihre Mutter","ihre beste Freundin"] },
    { typ:"kurz", art:"finden", frage:"Was will Noa auf die Postkarte zeichnen?", loesung:["ein Murmeltier","Murmeltier","Murmeltiere"] },
    { typ:"mc", art:"schliessen", frage:"Warum erzählt Frau Keller von ihrem ersten Lager?", richtig:"Noa soll merken, dass es anderen auch schon so ging.", falsch:["Sie erzählt gern von ihrem Hund.","Sie will Noa zeigen, dass Haustiere wichtig sind.","Sie will, dass Noa schneller einschläft."] },
    { typ:"mc", art:"ganz", frage:"Was zeigt der Schluss der Geschichte?", richtig:"Es geht Noa jetzt besser.", falsch:["Noa findet Saras Witze dumm.","Noa will sofort nach Hause.","Noa hat den ganzen Abend gelacht."] },
    {typ:"mc",art:"finden",frage:"Was machen die anderen Mädchen im Zimmer am Anfang der Geschichte?",richtig:"Sie lachen und erzählen Witze.",falsch:["Sie schlafen schon.","Sie spielen Karten.","Sie streiten miteinander."]},
    {typ:"mc",art:"finden",frage:"Woran hat Frau Keller in ihrem ersten Lager gedacht?",richtig:"an ihren Hund",falsch:["an ihre Schwester","an ihre Mutter","an ihre Katze"]},
    {typ:"mc",art:"verbinden",frage:"Warum vermisst Noa ihre Schwester gerade am Abend so sehr?",richtig:"Zu Hause schlafen die beiden im selben Zimmer.",falsch:["Ihre Schwester ist krank.","Ihre Schwester hat Geburtstag.","Ihre Schwester ist auch im Lager."]},
    {typ:"mc",art:"schliessen",frage:"Warum ist die Idee mit der Postkarte gut für Noa?",richtig:"Sie kann ihrer Schwester erzählen, was sie erlebt, und fühlt sich ihr nahe.",falsch:["Sie muss dann nicht ins Zimmer zurück.","Sie bekommt dafür eine gute Note.","Ihre Schwester kommt dann ins Lager."]},
    {typ:"mc",art:"schliessen",frage:"Sara rückt zur Seite und fragt Noa, ob sie einen Witz hören will. Was zeigt das?",richtig:"Sara möchte, dass Noa dazugehört.",falsch:["Sara will Noa auslachen.","Sara will Noas Platz haben.","Sara ist müde und will schlafen."]},
    {typ:"ordnen",art:"verbinden",frage:"Bring die Geschichte in die richtige Reihenfolge.",items:["Noa liegt still in ihrem Schlafsack.","Frau Keller holt Noa in die Küche.","Noa erzählt von ihrer Schwester.","Frau Keller schlägt eine Postkarte vor.","Sara fragt Noa, ob sie einen Witz hören will."]}
  ]},

{ id:"h3-plakat", stufe:3, titel:"Die vergessenen Bilder", art:"Gespräch", thema:"Schulalltag / Gruppenarbeit",
  situation:"Aylin und Leon machen zusammen ein Plakat. Ihr Lehrer, Herr Roth, kommt zu ihrem Gruppentisch.",
  rollen:{ R:{name:"Herr Roth", stimme:"mann"}, A:{name:"Aylin", stimme:"maedchen"}, L:{name:"Leon", stimme:"junge"} },
  teile:[
    ["R","So, wie weit seid ihr mit eurem Plakat über die Fledermäuse? Am Freitag stellt ihr es der Klasse vor."],
    ["A","Also, ich habe die Texte geschrieben. Leon wollte heute die Bilder mitbringen. Leon?"],
    ["L","Ähm … die habe ich vergessen."],
    ["A","Super. Genau wie letzte Woche mit dem Leim."],
    ["L","Ja, ja. Du musst nicht gleich so tun."],
    ["R","Leon, du wirkst heute müde. Ist alles in Ordnung?"],
    ["L","Nicht wirklich. Meine Grossmutter ist am Samstag gestürzt und musste ins Spital. Wir waren das ganze Wochenende bei ihr. Ich habe einfach nicht mehr an die Bilder gedacht."],
    ["A","Oh … das wusste ich nicht. Geht es ihr wieder besser?"],
    ["L","Ein bisschen. Sie hat sich das Handgelenk gebrochen. Am Donnerstag darf sie nach Hause."],
    ["A","Tut mir leid wegen vorhin. Weisst du was? Ich drucke heute Abend die Bilder aus. Mein Vater hat einen Drucker."],
    ["L","Echt? Danke. Dann zeichne ich dafür die Karte, wo die Fledermäuse im Winter schlafen. Zeichnen kann ich gut."],
    ["R","Das klingt nach einem guten Plan. Und Leon: Wenn du Hilfe brauchst, sag es einfach."],
    ["L","Mach ich."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Worüber machen Aylin und Leon ein Plakat?", richtig:"über Fledermäuse", falsch:["über Vögel im Winter","über Igel","über das Spital"] },
    { typ:"mc", art:"finden", frage:"Wann stellen die beiden ihr Plakat der Klasse vor?", richtig:"am Freitag", falsch:["am Donnerstag","am Montag","morgen"] },
    { typ:"mc", art:"schliessen", frage:"Aylin sagt: «Super. Genau wie letzte Woche mit dem Leim.» Wie meint sie das?", richtig:"Sie ist verärgert, weil Leon schon wieder etwas vergessen hat.", falsch:["Sie findet es wirklich super.","Sie freut sich aufs Basteln mit Leim.","Sie lobt Leon für seine Arbeit."] },
    { typ:"mc", art:"schliessen", frage:"Warum fragt Herr Roth Leon, ob alles in Ordnung ist?", richtig:"Leon wirkt müde.", falsch:["Leon war im Unterricht laut.","Aylin hat sich über Leon beschwert.","Das Plakat ist nicht schön."] },
    { typ:"mc", art:"verbinden", frage:"Warum hat Leon die Bilder vergessen?", richtig:"Er war das ganze Wochenende bei seiner Grossmutter im Spital.", falsch:["Er hat keinen Drucker.","Er hatte keine Lust.","Herr Roth hat ihm nichts gesagt."] },
    { typ:"mc", art:"finden", frage:"Was ist mit Leons Grossmutter passiert?", richtig:"Sie ist gestürzt und hat sich das Handgelenk gebrochen.", falsch:["Sie ist gestürzt und hat sich das Bein gebrochen.","Sie hat eine Grippe.","Sie ist in eine andere Stadt gezogen."] },
    { typ:"mc", art:"finden", frage:"Wann darf die Grossmutter nach Hause?", richtig:"am Donnerstag", falsch:["am Freitag","am Samstag","schon heute"] },
    { typ:"mc", art:"schliessen", frage:"Wie verändern sich Aylins Gefühle im Gespräch?", richtig:"Zuerst ist sie verärgert, dann tut es ihr leid.", falsch:["Zuerst ist sie traurig, dann wütend.","Sie bleibt die ganze Zeit verärgert.","Sie ist die ganze Zeit fröhlich."] },
    { typ:"tf", art:"verbinden", frage:"Wer sagt das?", wahl:["Aylin","Leon","Herr Roth"], aussagen:[["«Du musst nicht gleich so tun.»","Leon"],["«Tut mir leid wegen vorhin.»","Aylin"],["«Wenn du Hilfe brauchst, sag es einfach.»","Herr Roth"],["«Mein Vater hat einen Drucker.»","Aylin"]] },
    { typ:"multi", art:"verbinden", frage:"Wie teilen Aylin und Leon die Arbeit neu auf?", richtig:["Aylin druckt die Bilder aus.","Leon zeichnet eine Karte."], falsch:["Leon schreibt die Texte.","Herr Roth bringt die Bilder mit.","Aylin hält den Vortrag allein."] },
    { typ:"mc", art:"ganz", frage:"Was kann man aus diesem Gespräch lernen?", richtig:"Es lohnt sich nachzufragen, bevor man über jemanden urteilt.", falsch:["Gruppenarbeiten klappen nie.","Plakate macht man besser allein.","Wer etwas vergisst, darf nicht mehr mitmachen."] }
  ]},

{ id:"h3-theater", stufe:3, titel:"Nur die Erzählerin?", art:"Geschichte", thema:"Schulalltag / Familie",
  situation:"Samiras Klasse probt ein Theater. Heute erfahren die Kinder, wer welche Rolle spielt.",
  rollen:{ E:{name:"Erzählerin", stimme:"erzaehlerin"}, S:{name:"Samira", stimme:"maedchen"}, M:{name:"Mutter", stimme:"frau"} },
  teile:[
    ["E","Heute hängt Herr Weber die Liste mit den Rollen an die Tür. Samira hat sich die Rolle der Königin gewünscht. Den Text der Königin hat sie zu Hause schon geübt. Sie schaut auf die Liste. Königin: Jana. Erzählerin: Samira."],
    ["S","Ach so. Die Erzählerin. Ist doch auch okay."],
    ["E","Sie lächelt, aber sie dreht sich schnell weg. Am Abend sitzt Samira am Küchentisch und stochert in ihrem Teller herum."],
    ["M","Du hast ja kaum etwas gegessen. Und vom Theater hast du heute noch gar nichts erzählt. Sonst redest du von nichts anderem."],
    ["S","Es gibt nichts zu erzählen. Jana ist die Königin. Ich bin nur die Erzählerin."],
    ["M","Nur die Erzählerin? Weisst du, was eine Erzählerin macht? Sie steht die ganze Zeit auf der Bühne. Ohne sie versteht niemand, wie die Geschichte zusammenhängt."],
    ["S","Hm. Das hat Herr Weber auch gesagt. Er braucht jemanden, der laut und deutlich spricht und nicht nervös wird."],
    ["M","Na also. Er hat dich nicht vergessen. Er hat dich ausgesucht."],
    ["E","Samira sagt eine Weile nichts. Dann holt sie ihr Theaterheft aus dem Schulsack und beginnt, ihren neuen Text mit einem Leuchtstift anzumalen."]
  ],
  fragen:[
    { typ:"mc", art:"finden", frage:"Welche Rolle hat sich Samira gewünscht?", richtig:"die Königin", falsch:["die Erzählerin","die Prinzessin","die Hexe"] },
    { typ:"kurz", art:"finden", frage:"Wer spielt die Königin?", loesung:["Jana"] },
    { typ:"mc", art:"schliessen", frage:"Samira sagt: «Ist doch auch okay.» Aber sie dreht sich schnell weg. Was zeigt das?", richtig:"Sie ist enttäuscht, will es aber nicht zeigen.", falsch:["Sie ist wirklich zufrieden.","Sie hat die Liste nicht richtig gelesen.","Sie freut sich sehr für Jana."] },
    { typ:"mc", art:"verbinden", frage:"Woran merkt die Mutter, dass etwas nicht stimmt?", richtig:"Samira isst kaum etwas und erzählt nichts vom Theater.", falsch:["Samira weint laut.","Herr Weber hat angerufen.","Samira will nicht mehr zur Schule."] },
    { typ:"mc", art:"schliessen", frage:"Warum ist Samira besonders enttäuscht?", richtig:"Sie hatte den Text der Königin schon geübt.", falsch:["Jana ist ihre Feindin.","Die Erzählerin muss singen.","Sie darf gar nicht mitspielen."] },
    { typ:"mc", art:"finden", frage:"Was sagt die Mutter über die Rolle der Erzählerin?", richtig:"Sie steht die ganze Zeit auf der Bühne und erklärt, wie alles zusammenhängt.", falsch:["Sie spricht nur ganz am Anfang.","Sie ist nicht so wichtig.","Sie muss keinen Text lernen."] },
    { typ:"multi", art:"finden", frage:"Warum hat Herr Weber Samira als Erzählerin ausgesucht?", richtig:["Sie spricht laut und deutlich.","Sie wird nicht nervös."], falsch:["Sie kann gut singen.","Sie ist die Älteste.","Jana wollte nicht Erzählerin sein."] },
    { typ:"mc", art:"schliessen", frage:"Die Mutter sagt: «Er hat dich nicht vergessen. Er hat dich ausgesucht.» Was will sie Samira zeigen?", richtig:"Herr Weber traut Samira diese wichtige Rolle zu.", falsch:["Herr Weber hat einen Fehler gemacht.","Samira soll mit Jana tauschen.","Samira soll sich bei Herrn Weber beschweren."] },
    { typ:"mc", art:"wortschatz", frage:"Samira «stochert in ihrem Teller herum». Was bedeutet das?", richtig:"Sie schiebt das Essen hin und her, isst aber kaum.", falsch:["Sie isst sehr schnell.","Sie räumt den Teller ab.","Sie kocht das Abendessen."] },
    { typ:"tf", art:"verbinden", frage:"Stimmt das?", aussagen:[["Herr Weber hängt die Liste an die Tür.","Stimmt"],["Die Erzählerin steht nur am Anfang auf der Bühne.","Stimmt nicht"],["Jana und Samira sind beste Freundinnen.","Wurde nicht gesagt"]] },
    { typ:"mc", art:"ganz", frage:"Wie geht die Geschichte aus?", richtig:"Samira nimmt ihre Rolle an und beginnt zu üben.", falsch:["Samira will nicht mehr mitspielen.","Samira ist wütend auf ihre Mutter.","Samira tauscht die Rolle mit Jana."] }
  ]}
];
