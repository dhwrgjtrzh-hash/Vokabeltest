/* =====================================================================
   Lernportal 6b – Kommatrainer (Beta, 04.12.2026): Regeln, Sätze, Gymi-Texte

   Alle Sätze und Texte sind selbst geschrieben (Regeln nach der amtlichen
   Rechtschreibung, Schweizer Schreibweise: ss statt ß, «Guillemets»).
   Bewusst nur Kommas, die man setzen MUSS – keine «Kann-Kommas»
   (z. B. «und» zwischen zwei Hauptsätzen), damit die Bewertung eindeutig ist.

   Schreibweise der Sätze:
     «Komma nach einem Wort»   Haus,         → Regel des Themas (std)
     «andere Regel»            Haus,{rs}     → Relativsatz usw. (siehe REGELN)
     «darf, muss nicht»        Haus,?{hs}    → wird nie als Fehler gezählt
   Ein Satz ist ein Text oder {s:"…", x:"Extra-Erklärung (z. B. warum KEIN Komma)"}.
   ===================================================================== */
(function(){

const REGELN = {
  az:{name:"Aufzählung", text:"Aufgezählte Wörter oder Wortgruppen trennt man mit Komma. Vor «und», «oder», «sowie» steht in einer Aufzählung kein Komma.", bsp:"Äpfel, Birnen und Trauben"},
  gg:{name:"Gegensatz (aber, sondern, doch)", text:"Vor «aber», «sondern», «doch» und «jedoch» steht ein Komma, wenn sie zwei Teile einander gegenüberstellen.", bsp:"klein, aber stark"},
  hs:{name:"Zwei Hauptsätze", text:"Zwei Hauptsätze (jeder mit eigener Personalform) trennt man mit Komma, wenn kein «und» oder «oder» dazwischen steht.", bsp:"Es klingelte, alle rannten hinaus."},
  ns:{name:"Nebensatz", text:"Ein Nebensatz beginnt mit einem Bindewort (weil, dass, wenn, als, ob …) oder einem Fragewort (wie, wann, warum, wo, wer …). Seine Personalform steht am Schluss. Er wird mit Komma vom Hauptsatz getrennt – steht er in der Mitte, vorne und hinten.", bsp:"Ich bleibe zu Hause, weil ich krank bin."},
  rs:{name:"Relativsatz", text:"Ein Relativsatz erklärt ein Nomen genauer. Er beginnt mit «der, die, das, welcher …» (manchmal mit einer Präposition davor: «mit dem») oder mit «wo, was». Er wird mit Komma abgetrennt – steht er in der Mitte, vorne und hinten.", bsp:"Das Velo, mit dem ich fahre, ist rot."},
  ig:{name:"Wortgruppe mit «zu»", text:"Eine Wortgruppe mit «zu» + Grundform trennt man mit Komma ab, wenn sie mit «um, ohne, statt, anstatt, ausser, als» beginnt, wenn sie zu einem Nomen gehört (die Idee, …) oder wenn ein Hinweiswort auf sie zeigt (es, darauf, daran …).", bsp:"Wir gehen in den Wald, um Pilze zu suchen."},
  ap:{name:"Beisatz", text:"Ein Beisatz erklärt ein Nomen genauer, ohne eigene Personalform. Er wird mit Kommas eingeschlossen – vorne und hinten (am Satzende nur vorne).", bsp:"Frau Keller, unsere Lehrerin, ist krank."},
  za:{name:"Nachtrag (zum Beispiel, vor allem …)", text:"Ein Zusatz mit «zum Beispiel, vor allem, besonders, nämlich, und zwar» wird mit Komma abgetrennt – steht er in der Mitte, vorne und hinten.", bsp:"Ich esse gern Obst, vor allem Erdbeeren."},
  an:{name:"Anrede", text:"Spricht man jemanden direkt an (Lea, liebe Klasse …), trennt man die Anrede mit Komma ab.", bsp:"Lea, kommst du mit?"},
  au:{name:"Ausruf, Ja oder Nein", text:"Ausrufe wie «Oh», «Ach», «Juhu» und ein «Ja» oder «Nein» am Satzanfang trennt man mit Komma ab.", bsp:"Ja, ich komme."},
  dr:{name:"Direkte Rede (Begleitsatz)", text:"Folgt der Begleitsatz auf die wörtliche Rede, steht nach dem Schlusszeichen » ein Komma – auch nach ? und !. Ist der Begleitsatz eingeschoben, kommt vorne und hinten ein Komma. Steht er vorne, folgt ein Doppelpunkt (kein Komma).", bsp:"«Kommst du?», fragte Tim."}
};
/* Für «Warum steht hier ein Komma?»: Regeln, die man leicht verwechselt, kommen zuerst als falsche Antworten dran */
const NAH = {ns:["rs","ig","hs"], rs:["ns","ap","za"], ig:["ns","rs","za"], ap:["rs","za","an"], za:["ap","az","gg"], an:["au","ap","dr"],
  au:["an","hs","ap"], dr:["ns","hs","an"], az:["gg","hs","za"], gg:["az","hs","za"], hs:["az","ns","gg"]};

const THEMEN = [
{ id:"aufzaehlung", name:"Aufzählungen", zeichen:"a, b", farbe:"#2f6fd6", std:"az",
  stufen:[{titel:"Grundlagen", text:"Wörter aufzählen – mit und ohne «und»"},
          {titel:"Vertiefung", text:"Wortgruppen, Gegensätze, Hauptsätze"},
          {titel:"Knacknüsse", text:"sowohl … als auch, weder … noch, nicht nur …, sondern auch"}],
  hilfe:["Zwischen aufgezählten Wörtern oder Wortgruppen steht ein Komma: <i>Äpfel, Birnen, Trauben</i>.",
    "Vor <b>und</b>, <b>oder</b>, <b>sowie</b> steht in einer Aufzählung <b>kein</b> Komma: <i>Äpfel, Birnen und Trauben</i>.",
    "Vor <b>aber, sondern, doch, jedoch</b> steht ein Komma: <i>klein, aber stark</i>.",
    "Zwei Hauptsätze ohne «und» oder «oder» trennst du mit Komma: <i>Es klingelte, alle rannten hinaus.</i>",
    "Kein Komma bei <b>sowohl … als auch</b>, <b>weder … noch</b>, <b>entweder … oder</b>. Aber: <i>nicht nur …<b>,</b> sondern auch</i>."],
  saetze:[[
    "Im Rucksack hat Lea ein Znünibrot, einen Apfel, eine Trinkflasche und ein Buch.",
    "Wir brauchen Schere, Leim, Papier und Farbstifte.",
    "Am Wochenende gehe ich schwimmen, wandern oder Velo fahren.",
    "Noah, Mia und Elias spielen auf dem Pausenplatz Fussball.",
    "Der Hund bellt, springt und rennt durch den Garten.",
    "Zum Zmittag gibt es Reis, Gemüse und Poulet.",
    {s:"Ich trinke Tee oder Milch.", x:"Vor «oder» steht in einer Aufzählung kein Komma."},
    {s:"Lina und Ben gehen zusammen in die Bibliothek.", x:"Nur zwei Namen, verbunden mit «und» – da braucht es kein Komma."},
    "Im Herbst werden die Blätter gelb, orange, rot und braun.",
    "Die Kinder lachen, singen und tanzen im Schulzimmer.",
    "Am Montag, am Mittwoch und am Freitag haben wir Turnen.",
    "Möchtest du Spaghetti, Pizza oder Risotto?",
    "Auf dem Markt kaufen wir Äpfel, Birnen, Trauben und Nüsse.",
    {s:"Sara malt mit Wasserfarben und Farbstiften.", x:"Zwei Teile, verbunden mit «und» – kein Komma."}
  ],[
    "Wir packen warme Kleider, feste Schuhe und eine Taschenlampe ein.",
    "Das Wasser war kalt,{gg} aber sehr klar.",
    "Nicht Jonas,{gg} sondern Aylin hat das Rennen gewonnen.",
    "Der Weg war lang,{gg} doch niemand beklagte sich.",
    "Es klingelte,{hs} die Kinder rannten auf den Pausenplatz.",
    "Die Sonne schien,{hs} die Vögel sangen,{hs} der Frühling war da.",
    "Der Hund hatte ein weiches, warmes, glänzendes Fell.",
    "Am Nachmittag lesen wir eine Geschichte, schreiben einen Brief und üben das Einmaleins.",
    "Ich wollte ins Kino gehen,{gg} aber ich hatte kein Geld mehr.",
    "Elias spielt Gitarre,{hs} Lena spielt Klavier,{hs} Matteo spielt Schlagzeug.",
    "Wir fuhren mit dem Zug nach Luzern, mit dem Schiff über den See und mit der Bahn auf die Rigi.",
    "Die Aufgabe war schwierig,{gg} jedoch lösbar.",
    "Sie bestellt eine Pizza mit Tomaten, Mozzarella und frischem Basilikum.",
    "Lea isst gern Gemüse,{gg} aber keine Pilze."
  ],[
    {s:"Wir brauchen sowohl Papier als auch Farbstifte.", x:"Bei «sowohl … als auch» steht kein Komma."},
    {s:"Er mag weder Spinat noch Rosenkohl.", x:"Bei «weder … noch» steht kein Komma."},
    {s:"Sie kommt nicht nur pünktlich,{gg} sondern auch gut vorbereitet.", x:"Bei «nicht nur …, sondern auch» steht vor «sondern» ein Komma."},
    {s:"Wir fahren entweder mit dem Velo oder mit dem Bus.", x:"Bei «entweder … oder» steht kein Komma."},
    {s:"Das ist aber ein schöner Hund!", x:"Hier verbindet «aber» nichts – es ist ein Füllwort, das den Ausruf verstärkt. Darum kein Komma."},
    {s:"Wir fanden weder den Schlüssel noch die Taschenlampe,{gg} aber zum Glück war die Tür offen.", x:"Bei «weder … noch» steht kein Komma, vor dem Gegensatz mit «aber» schon."},
    "Nicht nur die Kinder,{gg} sondern auch die Lehrerinnen tanzten mit.",
    {s:"Sowohl Mia als auch Noah haben die Prüfung bestanden,{gg} aber Mia war schneller.", x:"Bei «sowohl … als auch» steht kein Komma, vor dem Gegensatz mit «aber» schon."},
    "Es regnete stark,{hs} der Bach trat über die Ufer,{hs} die Strasse wurde gesperrt.",
    {s:"Mehl, Zucker, Eier und Butter sowie eine Prise Salz braucht man für den Teig.", x:"Vor «und» und «sowie» steht in einer Aufzählung kein Komma."},
    "Die Wanderung war lang, steil und heiss,{gg} doch die Aussicht war wunderbar.",
    "Wir lesen das Buch nicht heute,{gg} sondern morgen.",
    "Er ist klein,{gg} aber sehr schnell."
  ]]},

{ id:"nebensatz", name:"Nebensätze", zeichen:"NS", farbe:"#d6402f", std:"ns",
  stufen:[{titel:"Grundlagen", text:"Nebensatz vorne oder hinten"},
          {titel:"Vertiefung", text:"Eingeschoben, Fragewörter, zwei Nebensätze"},
          {titel:"Knacknüsse", text:"als, wie, und – wann ein Komma und wann nicht"}],
  hilfe:["Ein Nebensatz hat eine eigene Personalform – meistens ganz am Schluss: <i>…, weil ich krank <b>bin</b>.</i>",
    "Er beginnt oft mit einem Bindewort: <b>weil, dass, wenn, als, ob, obwohl, damit, bevor, nachdem, während, bis, seit, sobald, falls</b> …",
    "Oder mit einem Fragewort: <b>wie, wann, warum, wo, wer</b> …: <i>Ich weiss nicht, wann der Zug fährt.</i>",
    "Der Nebensatz wird mit Komma abgetrennt. Steht er in der Mitte, kommt vorne <b>und</b> hinten ein Komma.",
    "Kein Komma ohne Personalform: <i>Nach dem Essen …</i>, <i>grösser als ich</i>, <i>wie ein Vogel</i>.",
    "Zwei Nebensätze, die mit «und» verbunden sind: dazwischen <b>kein</b> Komma."],
  saetze:[[
    "Ich bleibe zu Hause, weil ich krank bin.",
    "Weil es regnet, nehmen wir den Bus.",
    "Wir gehen baden, wenn die Sonne scheint.",
    "Als ich nach Hause kam, war das Essen schon fertig.",
    "Ich hoffe, dass du morgen kommst.",
    "Obwohl er müde war, spielte er weiter.",
    "Mia fragt, ob sie mitkommen darf.",
    "Bevor wir essen, waschen wir die Hände.",
    "Ich spare mein Sackgeld, damit ich ein Velo kaufen kann.",
    "Nachdem die Glocke geläutet hatte, gingen alle ins Schulzimmer.",
    "Wenn du Hilfe brauchst, kannst du mich fragen.",
    {s:"Wir gehen heute Nachmittag in den Zoo.", x:"Das ist ein einziger Hauptsatz – ohne Bindewort, ohne Nebensatz. Kein Komma."},
    "Er lacht, weil der Clown hingefallen ist.",
    {s:"Nach dem Essen putzen wir die Zähne.", x:"«Nach dem Essen» hat keine Personalform – das ist kein Nebensatz. Kein Komma."}
  ],[
    "Wir gingen, als es dunkel wurde, nach Hause.",
    "Ich weiss nicht, wann der Zug fährt.",
    "Kannst du mir sagen, wie spät es ist?",
    "Während die anderen spielten, las Lara ein Buch.",
    "Falls es morgen schneit, bauen wir einen Schneemann.",
    "Seit wir einen Hund haben, gehen wir jeden Tag spazieren.",
    "Er rannte so schnell, dass er ausser Atem war.",
    "Ich frage mich, warum der Himmel blau ist.",
    "Dass du gewonnen hast, freut mich sehr.",
    "Der Lehrer erklärte, wo wir uns treffen.",
    "Obwohl es regnete, gingen wir hinaus, weil wir frische Luft brauchten.",
    "Wir warteten, bis der Bus kam.",
    {s:"Trotz des Regens spielten wir draussen.", x:"«Trotz des Regens» hat keine Personalform – das ist kein Nebensatz. Kein Komma."},
    "Sobald die Pause beginnt, rennen alle hinaus."
  ],[
    {s:"Ich hoffe, dass es nicht regnet und dass wir draussen essen können.", x:"Zwei Nebensätze, die mit «und» verbunden sind, trennt man nicht mit Komma."},
    {s:"Es war viel kälter, als wir gedacht hatten.", x:"Nach «als» folgt hier ein Nebensatz mit der Personalform «hatten» – darum steht ein Komma."},
    {s:"Er ist grösser als sein Vater.", x:"«als sein Vater» hat keine Personalform – das ist ein Vergleich, kein Nebensatz. Kein Komma."},
    {s:"Sie singt wie eine Nachtigall.", x:"«wie eine Nachtigall» hat keine Personalform – das ist ein Vergleich, kein Nebensatz. Kein Komma."},
    "Ich weiss nicht, wie das funktioniert.",
    "Wenn wir uns beeilen, erreichen wir den Zug,{rs} der um acht Uhr fährt.",
    "Lea fragte sich, ob sie wirklich alles eingepackt hatte,{rs} was sie brauchte.",
    {s:"Weil der Bus Verspätung hatte und es stark regnete, kamen wir zu spät.", x:"Die beiden Teile nach «weil» sind mit «und» verbunden – dazwischen steht kein Komma."},
    {s:"Je mehr ich übe, desto besser spiele ich Klavier.", x:"«Je mehr ich übe» ist ein Nebensatz (Personalform «übe» am Schluss). Bei «je …, desto» steht immer ein Komma."},
    "Ich gehe erst schlafen, wenn ich das Buch fertig gelesen habe.",
    {s:"Als wir oben ankamen und die Aussicht sahen, staunten alle.", x:"Die beiden Teile nach «als» sind mit «und» verbunden – dazwischen steht kein Komma."},
    "Wie die Römer gelebt haben, lernen wir im NMG.",
    "Der Film war spannender, als ich erwartet hatte.",
    "Damit niemand friert, nehmen wir Decken mit,{rs} die wir im Keller gefunden haben."
  ]]},

{ id:"relativsatz", name:"Relativsätze", zeichen:"der", farbe:"#8a4fd1", std:"rs",
  stufen:[{titel:"Grundlagen", text:"Relativsatz am Ende des Satzes"},
          {titel:"Vertiefung", text:"In der Mitte, mit Präposition, mit wo und was"},
          {titel:"Knacknüsse", text:"das oder dass? Mehrere Teilsätze"}],
  hilfe:["Ein Relativsatz erklärt ein Nomen genauer: <i>der Hund, <b>der</b> immer bellt</i>.",
    "Er beginnt mit <b>der, die, das, welcher, welche, welches, dessen, deren</b> – manchmal mit einer Präposition davor (<i>mit dem, in der</i>) – oder mit <b>wo</b> oder <b>was</b>.",
    "Seine Personalform steht am Schluss: <i>…, der immer <b>bellt</b>.</i>",
    "Steht der Relativsatz in der Mitte, kommt vorne <b>und</b> hinten ein Komma: <i>Der Kuchen, den Opa gebacken hat, ist fein.</i>",
    "Tipp: «<b>dass</b>» mit ss ist ein Bindewort. «<b>das</b>» kann einen Relativsatz einleiten – oder einfach ein Begleiter sein (<i>das Haus</i>)."],
  saetze:[[
    "Ich lese ein Buch, das sehr spannend ist.",
    "Das ist der Hund, der immer bellt.",
    "Wir besuchen die Grossmutter, die in Bern wohnt.",
    "Hast du den Film gesehen, der gestern lief?",
    "Elias hat einen Freund, der gut zeichnen kann.",
    "Das ist die Lehrerin, die mit uns singt.",
    "Ich mag Geschichten, die gut ausgehen.",
    "Wir wohnen in einem Haus, das einen grossen Garten hat.",
    "Kennst du das Mädchen, das neben Lea sitzt?",
    "Das ist der Kuchen, den Opa gebacken hat.",
    {s:"Die Katze schläft auf dem Sofa.", x:"Hier ist «Die» ein Begleiter vor dem Nomen «Katze» – es gibt keinen Relativsatz. Kein Komma."},
    "Er trägt die Jacke, die er zum Geburtstag bekommen hat.",
    "Wir brauchen einen Ball, der nicht so hart ist.",
    "Mia zeigt uns die Muscheln, die sie am Meer gesammelt hat."
  ],[
    "Der Kuchen, den Opa gebacken hat, schmeckt herrlich.",
    "Das Velo, mit dem ich zur Schule fahre, ist rot.",
    "Die Stadt, in der ich wohne, liegt am See.",
    "Alles, was du brauchst, liegt auf dem Tisch.",
    "Der Platz, wo wir uns treffen, ist beim Brunnen.",
    "Die Kinder, die den Wettbewerb gewonnen haben, bekommen einen Preis.",
    "Das ist das Beste, was mir heute passiert ist.",
    "Der Mann, dessen Hund entlaufen war, suchte überall.",
    "Die Römer bauten Strassen, auf denen man schnell reisen konnte.",
    "Mein Bruder, der schon in die Sek geht, hilft mir bei den Aufgaben.",
    "Das Buch, welches auf dem Pult liegt, gehört Nora.",
    "Wir fahren nach Basel, wo meine Tante wohnt.",
    "Das Spiel, auf das wir uns so gefreut hatten, fiel aus.",
    "Der Junge, dem ich den Ball zugeworfen habe, fing ihn sicher."
  ],[
    {s:"Das Haus, das wir gesehen haben, ist alt.", x:"Das erste «Das» ist ein Begleiter, das zweite «das» leitet den Relativsatz ein."},
    "Ich glaube,{ns} dass das Spiel, das morgen stattfindet, spannend wird.",
    "Er hat alle Aufgaben gelöst, was die Lehrerin sehr freute.",
    {s:"Die Kinder, die im Chor singen und die jeden Freitag üben, treten am Konzert auf.", x:"Zwei Relativsätze, die mit «und» verbunden sind, trennt man nicht mit Komma."},
    "Das ist der Berg, auf dem wir letzten Sommer waren,{ns} als es so heiss war.",
    "Die Frau, die uns den Weg zeigte, war sehr freundlich, was uns überraschte.",
    "Die Römer, deren Reich sehr gross war, bauten viele Strassen.",
    "Das Lied, das du gesungen hast, kenne ich auch.",
    {s:"Kennst du jemanden, der Italienisch spricht und uns helfen kann?", x:"«der Italienisch spricht und uns helfen kann» ist ein einziger Relativsatz – vor «und» kein Komma."},
    "Wir besuchten das Museum, in dem die alten Römerfunde ausgestellt sind.",
    "Der Brief, den ich gestern bekommen habe, ist von meiner Brieffreundin, die in Kanada lebt.",
    "Sie erzählte uns alles, was sie in den Ferien erlebt hatte.",
    "Das Mädchen, das du meinst, heisst Elif.",
    {s:"Ich weiss,{ns} dass das stimmt.", x:"«dass» mit ss ist ein Bindewort und leitet einen Nebensatz ein. «das» ist hier ein Pronomen. Ein Komma steht nur vor «dass»."}
  ]]},

{ id:"infinitiv", name:"Infinitivgruppen", zeichen:"zu", farbe:"#2f9e44", std:"ig",
  stufen:[{titel:"Grundlagen", text:"um … zu, ohne … zu, statt … zu"},
          {titel:"Vertiefung", text:"Mit Nomen und Hinweiswort (es, darauf …)"},
          {titel:"Knacknüsse", text:"Fallen und lange Sätze"}],
  hilfe:["Eine Infinitivgruppe ist eine Wortgruppe mit <b>zu</b> + Grundform: <i>um Pilze zu suchen</i>.",
    "Immer mit Komma, wenn sie mit <b>um, ohne, statt, anstatt, ausser, als</b> beginnt.",
    "Immer mit Komma, wenn sie zu einem <b>Nomen</b> gehört: <i>die Idee, ein Fest zu feiern</i>.",
    "Immer mit Komma, wenn ein <b>Hinweiswort</b> auf sie zeigt: <i><b>Es</b> macht Spass, …</i> / <i>Ich freue mich <b>darauf</b>, …</i>",
    "Kein Komma bei «<i>um acht Uhr</i>» (Zeitangabe) oder bei «<i>ist leicht zu lösen</i>», «<i>habe viel zu tun</i>».",
    "Steht die Wortgruppe in der Mitte, kommt vorne <b>und</b> hinten ein Komma."],
  saetze:[[
    "Wir gehen in den Wald, um Pilze zu suchen.",
    "Er ging hinaus, ohne die Tür zu schliessen.",
    "Lea las ein Buch, statt fernzusehen.",
    "Ich stehe früh auf, um den Zug zu erreichen.",
    "Sie half ihrem Bruder, anstatt zu spielen.",
    "Wir sparen, um ein Zelt zu kaufen.",
    "Noah verliess das Zimmer, ohne ein Wort zu sagen.",
    "Mia fährt mit dem Velo, um Zeit zu sparen.",
    {s:"Wir gehen heute schwimmen.", x:"Hier gibt es kein «zu» und keine Wortgruppe mit «um», «ohne» oder «statt». Kein Komma."},
    "Er übt jeden Tag, um besser Klavier zu spielen.",
    "Statt zu streiten, sollten wir eine Lösung suchen.",
    "Um pünktlich zu sein, nahm ich den früheren Bus.",
    "Ohne zu fragen, nahm er mein Lineal.",
    "Sie ging in die Bibliothek, um ein Buch auszuleihen."
  ],[
    "Ich habe keine Lust, mein Zimmer aufzuräumen.",
    "Sie hatte die Idee, ein Klassenfest zu organisieren.",
    "Wir freuen uns darauf, euch bald zu sehen.",
    "Er dachte nicht daran, die Hausaufgaben zu machen.",
    "Es macht mir Spass, mit dir zu spielen.",
    "Hast du den Mut, vom Dreimeterbrett zu springen?",
    "Es ist wichtig, genug Wasser zu trinken.",
    "Wir hatten keine Zeit, das Spiel fertig zu spielen.",
    "Um den Gipfel zu erreichen, mussten wir zwei Stunden wandern.",
    "Er hat den Wunsch, einmal nach Japan zu reisen.",
    "Ich bin stolz darauf, das Rennen beendet zu haben.",
    "Anstatt den Bus zu nehmen, gingen wir zu Fuss.",
    "Es fällt mir schwer, früh aufzustehen.",
    "Wir hatten den Plan, eine Hütte zu bauen."
  ],[
    {s:"Wir treffen uns um acht Uhr beim Bahnhof.", x:"Hier ist «um» Teil einer Zeitangabe – es gibt keine Wortgruppe mit «zu». Kein Komma."},
    {s:"Ich habe heute noch viel zu tun.", x:"«habe … zu tun» gehört zusammen – das ist keine Wortgruppe, die man abtrennt. Kein Komma."},
    {s:"Das Rätsel ist leicht zu lösen.", x:"«ist … zu lösen» gehört zusammen – das ist keine Wortgruppe, die man abtrennt. Kein Komma."},
    {s:"Er ging in die Küche, um etwas zu trinken, und kam mit einem Glas Milch zurück.", x:"«um etwas zu trinken» ist eingeschoben. Es wird vorne und hinten mit Komma abgetrennt – auch wenn danach «und» kommt."},
    "Statt mir zu helfen, lachte er nur,{rs} was mich ärgerte.",
    "Es war eine gute Idee, früher loszugehen,{ns} weil der Weg lang war.",
    "Ohne lange zu überlegen, sprang sie ins Wasser, um den Ball zu holen.",
    "Wir freuen uns darauf, die Burg zu besichtigen,{rs} die auf dem Hügel steht.",
    {s:"Um acht Uhr beginnt der Unterricht.", x:"«Um acht Uhr» ist eine Zeitangabe – kein «zu», kein Komma."},
    "Anstatt sich zu entschuldigen, ging er einfach weg.",
    "Sie hatte grosse Angst davor, den Vortrag zu halten.",
    "Es ist nicht leicht, eine Fremdsprache zu lernen,{gg} aber es lohnt sich.",
    "Lara übt jeden Tag, um an der Gymiprüfung gut abzuschneiden.",
    "Nachdem wir gegessen hatten,{ns} machten wir uns auf den Weg, um den Gipfel zu erreichen."
  ]]},

{ id:"einschub", name:"Anrede, Einschub", zeichen:"Ja,", farbe:"#d9822b", std:"ap",
  stufen:[{titel:"Grundlagen", text:"Anrede, Ausruf, Ja und Nein"},
          {titel:"Vertiefung", text:"Beisatz und Nachtrag (zum Beispiel, vor allem …)"},
          {titel:"Knacknüsse", text:"Alles zusammen – mit Nebensätzen"}],
  hilfe:["<b>Anrede:</b> <i>Lea, kommst du?</i> – <i>Kommst du, Lea?</i> – <i>Hör mal, Tim, das ist wichtig.</i>",
    "<b>Ausruf, Ja, Nein:</b> <i>Oh, wie schön!</i> – <i>Ja, ich komme.</i> – <i>Nein, das stimmt nicht.</i>",
    "<b>Beisatz:</b> Er erklärt ein Nomen genauer: <i>Frau Keller, unsere Lehrerin, ist krank.</i> – vorne und hinten ein Komma.",
    "<b>Nachtrag</b> mit <b>zum Beispiel, vor allem, besonders, nämlich, und zwar</b>: <i>Ich esse gern Obst, vor allem Erdbeeren.</i>",
    "Kein Komma bei festen Beinamen: <i>Karl der Grosse</i>. Und kein Komma, wenn man nur <b>über</b> jemanden spricht: <i>Lea kommt heute.</i>"],
  saetze:[[
    "Lea,{an} kommst du mit?",
    "Kommst du mit,{an} Lea?",
    "Ja,{au} ich habe die Aufgaben gemacht.",
    "Nein,{au} das stimmt nicht.",
    "Oh,{au} wie schön ist das!",
    "Liebe Klasse,{an} heute machen wir einen Ausflug.",
    "Ach,{au} das macht doch nichts.",
    "Juhu,{au} wir haben gewonnen!",
    "Hör mal,{an} Tim,{an} das ist wichtig.",
    "Guten Morgen,{an} Frau Keller!",
    "Aua,{au} das tut weh!",
    "Kinder,{an} räumt bitte eure Pulte auf.",
    {s:"Lea kommt heute nicht mit.", x:"Hier wird Lea nicht angesprochen – man spricht über sie. Kein Komma."},
    "Herr Müller,{an} darf ich das Fenster öffnen?"
  ],[
    "Frau Keller, unsere Lehrerin, ist heute krank.",
    "Das ist Bello, unser Hund.",
    "Wir besuchen Basel, die Stadt am Rheinknie.",
    "Ich esse gern Obst,{za} vor allem Erdbeeren.",
    "Viele Tiere schlafen im Winter,{za} zum Beispiel der Igel und der Siebenschläfer.",
    "Wir treffen uns morgen,{za} und zwar um neun Uhr.",
    "Elias, mein bester Freund, wohnt gleich nebenan.",
    "Sie hat zwei Haustiere,{za} nämlich eine Katze und einen Hasen.",
    "Der Rhein, ein grosser Fluss, fliesst durch Basel.",
    "Im Sommer,{za} besonders im Juli,{za} ist es in der Badi voll.",
    "Unsere Klasse besichtigte Augusta Raurica, eine alte Römerstadt.",
    "Mein Onkel, ein Bauer aus dem Emmental, hat viele Kühe.",
    "Lea liebt Tiere,{za} besonders Pferde.",
    "Herr Bühler, der Hauswart, hat den Schlüssel."
  ],[
    "Liebe Eltern,{an} wir laden Sie herzlich zum Elternabend ein.",
    "Ja,{au} Mama,{an} ich komme gleich.",
    {s:"Karl der Grosse liess viele Schulen gründen.", x:"«der Grosse» gehört fest zum Namen. Das ist kein Beisatz – kein Komma."},
    "Der Gotthard, einer der wichtigsten Alpenpässe, verbindet die Deutschschweiz mit dem Tessin.",
    "Wir brauchen noch einiges,{za} zum Beispiel Zelte,{az} Schlafsäcke und eine Pfanne.",
    "Oh nein,{au} ich habe mein Etui vergessen!",
    "Frau Meier, die neue Schulleiterin, begrüsste uns,{za} und zwar sehr herzlich.",
    "Tim,{an} weisst du,{ns} wo mein Buch ist?",
    "Die Aare, ein Fluss mit grünem Wasser, fliesst durch Bern.",
    "Ach,{au} Nora,{an} du hast ja heute Geburtstag!",
    "Viele gebildete Römer sprachen zwei Sprachen,{za} nämlich Latein und Griechisch.",
    "Lea kann viele Sprachen sprechen,{za} zum Beispiel Türkisch,{az} Englisch und Deutsch.",
    "Ja,{au} das war Julius Cäsar, ein berühmter Römer.",
    "Leo,{an} hast du gesehen,{ns} dass es schneit?"
  ]]},

{ id:"rede", name:"Direkte Rede", zeichen:"«»", farbe:"#0f8b8d", std:"dr",
  stufen:[{titel:"Grundlagen", text:"Begleitsatz hinten oder vorne"},
          {titel:"Vertiefung", text:"Fragen, Ausrufe, eingeschobener Begleitsatz"},
          {titel:"Knacknüsse", text:"Kommas auch in der Rede"}],
  hilfe:["<b>Begleitsatz hinten:</b> Nach dem Schlusszeichen » kommt ein Komma: <i>«Ich komme», rief Mia.</i>",
    "Das gilt auch nach <b>?</b> und <b>!</b>: <i>«Kommst du?», fragte Tim.</i>",
    "<b>Begleitsatz eingeschoben:</b> vorne und hinten ein Komma: <i>«Morgen», sagte sie, «gehen wir.»</i>",
    "<b>Begleitsatz vorne:</b> Doppelpunkt, kein Komma: <i>Lea sagte: «Ich habe Hunger.»</i>",
    "In der Rede selbst setzt du die Kommas wie in jedem Satz: <i>«Lea, kommst du?», fragte Mia.</i>"],
  saetze:[[
    "«Ich komme gleich», rief Mia.",
    "«Das ist mein Platz», sagte Noah.",
    "«Heute ist es kalt», meinte die Lehrerin.",
    {s:"Lea sagte: «Ich habe Hunger.»", x:"Steht der Begleitsatz vorne, folgt ein Doppelpunkt – kein Komma."},
    "«Wir gehen in den Zoo», erzählte Elias.",
    {s:"Der Lehrer rief: «Alle in den Kreis!»", x:"Steht der Begleitsatz vorne, folgt ein Doppelpunkt – kein Komma."},
    "«Ich bin müde», gähnte Ben.",
    "«Morgen regnet es», sagte die Wetterfee.",
    {s:"Mama fragte: «Hast du Hunger?»", x:"Steht der Begleitsatz vorne, folgt ein Doppelpunkt – kein Komma."},
    "«Das Spiel beginnt um drei Uhr», sagte der Trainer.",
    "«Ich habe meinen Schlüssel verloren», jammerte Aylin.",
    "«Der Bus kommt gleich», sagte Papa.",
    "Nora flüsterte: «Pst,{au} das Baby schläft.»",
    "«Wir müssen leise sein», flüsterte Jonas."
  ],[
    "«Kommst du mit?», fragte Tim.",
    "«Pass auf!», rief Mia.",
    "«Ich glaube», sagte Lea, «dass es heute noch regnet.»",
    "«Wo ist mein Turnsack?», fragte Luca.",
    "«Morgen», sagte die Lehrerin, «schreiben wir einen Test.»",
    "«Hurra!», riefen alle Kinder.",
    "«Hast du die Hausaufgaben gemacht?», fragte Mama.",
    "«Wenn es schneit», meinte Papa, «fahren wir Schlitten.»",
    "«Das war ein tolles Fest!», schwärmte Zoe.",
    {s:"Er fragte: «Darf ich mitspielen?»", x:"Steht der Begleitsatz vorne, folgt ein Doppelpunkt – kein Komma."},
    "«Leise!», mahnte der Hauswart.",
    "«Ich habe», erklärte Sara, «das ganze Buch gelesen.»",
    "«Warum lachst du?», wollte Ben wissen.",
    "«Kannst du mir helfen?», fragte Elif ihre Schwester."
  ],[
    "«Lea,{an} kommst du mit?», fragte Mia.",
    "«Ich weiss nicht,{ns} ob ich Zeit habe», antwortete Lea.",
    "Der Lehrer sagte: «Wer fertig ist,{ns} darf lesen.»",
    "«Ja,{au} das ist richtig», lobte die Lehrerin.",
    "«Nachdem wir gegessen haben», sagte Papa, «gehen wir spazieren.»",
    "Als wir ankamen,{ns} rief Oma: «Wie schön,{ns} dass ihr da seid!»",
    "«Kinder,{an} räumt bitte auf!», rief die Lehrerin.",
    "«Das Buch,{rs} das ich lese,{rs} ist spannend», erzählte Nora.",
    {s:"Mia fragte,{ns} ob sie mitkommen dürfe.", x:"Das ist keine wörtliche Rede, sondern ein Nebensatz mit «ob» – er wird mit Komma abgetrennt."},
    "«Wir haben Äpfel,{az} Birnen und Trauben gekauft», berichtete Papa.",
    "«Weisst du,{ns} wann der Film beginnt?», fragte Leon.",
    "«Oh,{au} es schneit!», rief Zoe.",
    "Ben rief: «Halt,{au} warte auf mich!»",
    "«Komm,{hs} wir gehen», sagte Lea."
  ]]},

{ id:"mix", name:"Alles gemischt", zeichen:"Mix", farbe:"#c2255c", mix:true,
  stufen:[{titel:"Grundlagen gemischt", text:"Alle Regeln durcheinander"},
          {titel:"Vertiefung gemischt", text:"Mit Fehlersuche und «Warum?»"},
          {titel:"Knacknüsse gemischt", text:"Wie an der Gymiprüfung"}],
  hilfe:["Hier kommen Sätze aus allen Themen gemischt – wie an einer Prüfung.",
    "Tipp: Suche zuerst alle <b>Personalformen</b>. Wo zwei Personalformen in einem Satz sind, gibt es meistens zwei Teilsätze – und dazwischen oft ein Komma.",
    "Prüfe danach: Gibt es eine Aufzählung, einen Einschub, eine Anrede oder eine wörtliche Rede?",
    "Manche Sätze brauchen gar kein Komma. Dann tippst du einfach auf «Prüfen».",
    "Alle Regeln findest du unter «📋 Kommaregeln»."],
  saetze:null}
];

/* ===== Gymi-Texte: ganze Texte, alle Kommas fehlen ===== */
const TEXTE = [
{ id:"t1", titel:"Der verlorene Schlüssel", text:
  "Als Lea am Montag von der Schule nach Hause kam,{ns} merkte sie,{ns} dass ihr Schlüssel fehlte. " +
  "Sie suchte in der Jackentasche,{az} im Rucksack und im Turnsack,{gg} doch der Schlüssel blieb verschwunden. " +
  "«Mama,{an} hast du einen Ersatzschlüssel?»,{dr} fragte sie am Telefon. " +
  "«Ja,{au} er liegt bei Frau Huber,{ap} unserer Nachbarin»,{dr} antwortete die Mutter. " +
  "Lea klingelte bei der Nachbarin,{rs} die sofort öffnete. " +
  "Frau Huber lachte und sagte: «Weisst du,{ns} wo ich deinen Schlüssel gefunden habe? Er lag vor meiner Tür,{ns} weil du ihn heute Morgen fallen gelassen hast.»" },
{ id:"t2", titel:"Die Römer in der Schweiz", text:
  "Vor rund 2000 Jahren kamen die Römer in das Gebiet,{rs} das heute die Schweiz ist. " +
  "Sie bauten Strassen,{az} Brücken und ganze Städte,{za} zum Beispiel Augusta Raurica. " +
  "Weil die Römer gute Handwerker waren,{ns} sind manche ihrer Bauten bis heute erhalten. " +
  "In Augusta Raurica,{ap} einer Römerstadt bei Basel,{ap} kann man noch heute ein Theater besichtigen. " +
  "Die Römer brachten auch neue Pflanzen mit,{za} vor allem Reben und Obstbäume. " +
  "Wer heute durch das Museum geht,{ns} staunt über die vielen Funde. " +
  "Man sieht Münzen,{az} Schmuck und Werkzeuge,{rs} die Archäologen ausgegraben haben." },
{ id:"t3", titel:"Das Klassenlager", text:
  "Am Montagmorgen standen alle Kinder am Bahnhof,{ns} als der Zug endlich einfuhr. " +
  "Herr Keller,{ap} unser Lehrer,{ap} zählte die Kinder zweimal,{ig} um sicher zu sein,{ns} dass niemand fehlte. " +
  "Die Fahrt dauerte drei Stunden,{gg} aber niemandem wurde langweilig. " +
  "Wir spielten Karten,{az} assen Sandwiches und sangen Lieder. " +
  "Im Lagerhaus,{rs} das mitten im Wald lag,{rs} bezogen wir zuerst die Zimmer. " +
  "«Wer möchte beim Kochen helfen?»,{dr} fragte die Lagerköchin. " +
  "Sofort meldeten sich Elias,{az} Nora und Amir. " +
  "Am Abend sassen wir am Feuer,{ns} bis es ganz dunkel war." },
{ id:"t4", titel:"Ein Tag ohne Handy", text:
  "Unsere Lehrerin hatte die Idee,{ig} einen Tag ganz ohne Handy zu verbringen. " +
  "Zuerst waren alle skeptisch,{gg} doch am Ende fanden es die meisten gut. " +
  "Statt Nachrichten zu schreiben,{ig} redeten wir in der Pause miteinander. " +
  "Luca,{rs} der sonst immer Videos schaut,{rs} spielte Pingpong. " +
  "«Ich hätte nicht gedacht,{ns} dass das so lustig ist»,{dr} sagte er. " +
  "Ohne Handy merkt man,{ns} wie viel Zeit man eigentlich hat. " +
  "Ja,{au} wir wollen das bald wiederholen,{za} und zwar schon im Januar." },
{ id:"t5", titel:"Der Igel im Winter", text:
  "Im Herbst sucht der Igel ein Versteck,{rs} in dem er den Winter verbringen kann. " +
  "Vorher frisst er sich ein dickes Fettpolster an,{ns} damit er den Winterschlaf übersteht. " +
  "Igel fressen vor allem Käfer,{az} Raupen und Regenwürmer. " +
  "Wenn es kalt wird,{ns} rollt sich der Igel in einem Laubhaufen zusammen. " +
  "Sein Herz schlägt dann viel langsamer,{ns} als es im Sommer schlägt. " +
  "Im Frühling,{za} meistens im März oder April,{za} wacht der Igel wieder auf. " +
  "Wer einen Igel im Garten hat,{ns} sollte einen Laubhaufen liegen lassen. " +
  "Es ist wichtig,{ig} den Igel im Winterschlaf nicht zu stören." },
{ id:"t6", titel:"Das Fussballturnier", text:
  "Am Samstag fand das Schulturnier statt,{rs} auf das wir uns lange gefreut hatten. " +
  "Unsere Mannschaft,{ap} die «Blitze aus der 6b»,{ap} trat gegen fünf andere Teams an. " +
  "Obwohl wir das erste Spiel verloren,{ns} gaben wir nicht auf. " +
  "Im zweiten Spiel schossen Aylin,{az} Matteo und Sara je ein Tor. " +
  "«Super,{au} weiter so!»,{dr} rief unser Trainer. " +
  "Im Final standen wir gegen die 5a,{rs} die bis dahin jedes Spiel gewonnen hatte. " +
  "Es stand lange unentschieden,{gg} doch in der letzten Minute traf Noah. " +
  "Nicht die 5a,{gg} sondern wir holten den Pokal!" },
{ id:"t7", titel:"Wie entsteht ein Gewitter?", text:
  "An heissen Sommertagen steigt warme,{az} feuchte Luft nach oben. " +
  "Dort oben ist es viel kälter,{ns} als man denkt. " +
  "Die Feuchtigkeit bildet Wolken,{rs} die immer höher und dunkler werden. " +
  "In den Wolken stossen Eiskörner und Wassertropfen zusammen,{hs} dabei laden sie sich elektrisch auf. " +
  "Wenn sich die Ladung plötzlich ausgleicht,{ns} sehen wir einen Blitz. " +
  "Kurz danach hören wir den Donner,{ns} weil sich die Luft beim Blitz schlagartig ausdehnt. " +
  "Wer draussen von einem Gewitter überrascht wird,{ns} sollte sich nicht unter einen einzelnen Baum stellen,{gg} sondern in einem Haus oder Auto Schutz suchen. " +
  "Es ist auch gefährlich,{ig} bei Gewitter im See zu baden." },
{ id:"t8", titel:"Im Verkehrshaus", text:
  "Letzte Woche besuchten wir das Verkehrshaus in Luzern,{rs} wo es Züge,{az} Flugzeuge und Schiffe zu sehen gibt. " +
  "Damit wir nichts verpassten,{ns} hatte Frau Brunner,{ap} unsere Lehrerin,{ap} einen Plan gemacht. " +
  "Zuerst gingen wir ins Planetarium,{rs} wo wir die Sterne bestaunten. " +
  "Danach durften wir selbst ausprobieren,{ns} wie man eine Lokomotive steuert. " +
  "«Das ist schwieriger,{ns} als es aussieht»,{dr} meinte Ben. " +
  "Am meisten gefiel mir die Halle mit den Flugzeugen,{za} besonders die alten Propellerflugzeuge. " +
  "Müde,{gg} aber glücklich fuhren wir am Abend nach Hause." },
{ id:"t9", titel:"Vom Korn zum Brot", text:
  "Brot gehört zu den ältesten Nahrungsmitteln,{rs} die wir kennen. " +
  "Um Brot zu backen,{ig} braucht man Mehl,{az} Wasser,{az} Salz und Hefe. " +
  "Das Mehl wird aus Getreide gemahlen,{za} zum Beispiel aus Weizen,{az} Dinkel oder Roggen. " +
  "Früher mahlte man das Korn mit Steinen,{ns} bis ein feines Pulver entstand. " +
  "Heute erledigen das grosse Mühlen,{rs} die viele Tonnen am Tag schaffen. " +
  "Der Teig muss ruhen,{ns} damit die Hefe arbeiten kann. " +
  "Wer schon einmal frisches Brot gerochen hat,{ns} weiss,{ns} wie fein das ist." },
{ id:"t10", titel:"Der neue Schüler", text:
  "Am ersten Schultag nach den Ferien stand ein Junge vor der Tür,{rs} den niemand kannte. " +
  "«Das ist Emir,{ap} euer neuer Mitschüler»,{dr} sagte die Lehrerin. " +
  "Emir,{rs} der aus Bern hergezogen war,{rs} schaute etwas schüchtern in die Klasse. " +
  "Weil neben Jonas noch ein Platz frei war,{ns} durfte er sich dorthin setzen. " +
  "In der Pause fragte Jonas: «Spielst du gern Fussball?» " +
  "Emir nickte und lachte zum ersten Mal. " +
  "Schon nach einer Woche wusste niemand mehr,{ns} dass Emir neu war,{ns} weil er so gut in die Klasse passte." }
];

/* ===== Satz zerlegen: Wörter + Kommas (nach welchem Wort, welche Regel) ===== */
const KOMMA = /^(.+?),(\?)?(?:\{([a-z]+)\})?$/;
function zerlege(item, std){
  const src = typeof item === "string" ? item : item.s;
  const woerter = [], kommas = {};
  src.trim().split(/ +/).forEach(tok => {
    const m = tok.match(KOMMA);
    if(m){ woerter.push(m[1]); kommas[woerter.length - 1] = {r:m[3] || std, opt:!!m[2]}; }
    else woerter.push(tok);
  });
  return {woerter, kommas, x:(typeof item === "object" && item.x) || ""};
}
/* Nach einem Satzende (Punkt, Doppelpunkt, ? oder ! ohne ») kann nie ein Komma stehen – dort gibt es keine Lücke */
const luecke = (woerter, i) => i < woerter.length - 1 && !/[.:]»?$/.test(woerter[i]) && !/[?!]$/.test(woerter[i]);
const muss = p => Object.keys(p.kommas).filter(i => !p.kommas[i].opt).map(Number);
const darf = p => Object.keys(p.kommas).filter(i => p.kommas[i].opt).map(Number);

const zufall = n => Math.floor(Math.random() * n);
const mische = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = zufall(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nimm = a => a[zufall(a.length)];

/* Fehlersuche: ein Komma fehlt und/oder eines ist zu viel – nie identisch mit der Lösung */
const PLAUSIBEL = /^(und|oder|sowie|als|wie|noch|der|die|das|den|dem|zu|um|mit|im|in|auf|nach|am|sehr|so|nicht|auch)$/i;
function verfaelsche(p){
  const richtig = muss(p), opt = new Set(darf(p));
  const frei = p.woerter.map((_, i) => i).filter(i => luecke(p.woerter, i) && !(i in p.kommas));
  const gut = frei.filter(i => PLAUSIBEL.test(p.woerter[i + 1].replace(/[«»]/g, "")));
  const set = new Set(richtig);
  const weg = () => set.delete(nimm(richtig));
  const dazu = () => { const k = gut.length ? nimm(gut) : nimm(frei); if(k != null) set.add(k); };
  if(!richtig.length || !frei.length){ if(richtig.length) weg(); else dazu(); }
  else { const r = Math.random(); if(r < .4) weg(); else if(r < .7) dazu(); else { weg(); dazu(); } }
  opt.forEach(i => set.delete(i));
  return set;
}
/* «Warum steht hier ein Komma?»: richtige Regel + 3 andere (zuerst die leicht verwechselbaren) */
function warumOptionen(r){
  const andere = mische(NAH[r] || []).slice(0, 2);
  const rest = mische(Object.keys(REGELN).filter(k => k !== r && !andere.includes(k)));
  return mische([r, ...andere, ...rest].slice(0, 4));
}

/* ===== Runde zusammenstellen ===== */
const PLAN = {   // pro Stufe: wie viele Aufgaben von welcher Art (8 pro Runde)
  1:{setzen:8, korr:0, warum:0},
  2:{setzen:6, korr:1, warum:1},
  3:{setzen:5, korr:2, warum:1}
};
const PLAN_MIX = {1:{setzen:7, korr:0, warum:1}, 2:{setzen:5, korr:2, warum:1}, 3:{setzen:4, korr:3, warum:1}};
function pool(themaId, s){
  const t = THEMEN.find(x => x.id === themaId);
  const von = t.mix ? THEMEN.filter(x => !x.mix) : [t];
  const liste = [];
  von.forEach(th => th.saetze[s - 1].forEach((item, k) => liste.push({id:`${th.id}.${s}.${k + 1}`, thema:th.id, p:zerlege(item, th.std)})));
  return liste;
}
function runde(themaId, s){
  const t = THEMEN.find(x => x.id === themaId);
  const plan = (t.mix ? PLAN_MIX : PLAN)[s];
  const alle = mische(pool(themaId, s));
  const maxOhne = s === 1 ? 1 : 2;
  const benutzt = new Set(), aufgaben = [];
  const hole = (bedingung) => { const x = alle.find(y => !benutzt.has(y.id) && bedingung(y)); if(x) benutzt.add(x.id); return x; };
  /* Warum-Aufgabe: Satz mit mindestens einem Komma */
  for(let i = 0; i < plan.warum; i++){
    const x = hole(y => muss(y.p).length);
    if(x){ const k = nimm(muss(x.p)); aufgaben.push({typ:"warum", id:x.id, thema:x.thema, p:x.p, ziel:k, optionen:warumOptionen(x.p.kommas[k].r)}); }
  }
  /* Fehlersuche und Kommas setzen: höchstens maxOhne Sätze ganz ohne Komma */
  let ohneZahl = 0;
  const naechster = () => {
    const x = hole(y => muss(y.p).length || ohneZahl < maxOhne);
    if(x && !muss(x.p).length) ohneZahl++;
    return x;
  };
  for(let i = 0; i < plan.korr; i++){ const x = naechster(); if(x) aufgaben.push({typ:"korr", id:x.id, thema:x.thema, p:x.p, start:[...verfaelsche(x.p)]}); }
  for(let i = 0; i < plan.setzen; i++){ const x = naechster(); if(x) aufgaben.push({typ:"setzen", id:x.id, thema:x.thema, p:x.p}); }
  /* Reihenfolge: zuerst Kommas setzen, dann gemischt – die erste Aufgabe ist nie «Warum?» */
  const erst = aufgaben.filter(a => a.typ === "setzen").slice(0, 2);
  const rest = mische(aufgaben.filter(a => !erst.includes(a)));
  return erst.concat(rest);
}

/* Gymi-Text: Wörter des ganzen Textes, Satzgrenzen für die Auswertung pro Satz */
function text(id){
  const t = TEXTE.find(x => x.id === id);
  const p = zerlege(t.text, "ns");
  const n = muss(p).length;
  return {id:t.id, titel:t.titel, p, n, minuten:Math.max(3, Math.ceil(n * 0.4))};
}

window.KOMMA = {REGELN, THEMEN, TEXTE, zerlege, luecke, muss, darf, verfaelsche, warumOptionen, runde, pool, text, mische};
})();
