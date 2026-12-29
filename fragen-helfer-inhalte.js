/* =====================================================================
   Lernportal 6b – Fragen-Helfer: Inhalte (Dezember 2026, Wunsch René)

   Woraus der Helfer antwortet. Er erfindet nichts: Er zeigt nur Erklärungen, die schon im Lernportal stehen.
   Damit eine geänderte Regel auch hier stimmt, werden die Texte nicht kopiert, sondern aus den Dateien der Trainer geholt:
     Mathe           mathe-erklaerungen.js («So geht's») und mathe-lernziele.js – nach Buch und Lehrerkommentar
     Rechtschreibung rs-regeln.js (Regeln und Seiten im Übungsheft)
     Grammatik       grammatik-aufgaben.js (Zeilen aus «So geht's»)
     Kommas          komma-saetze.js
     Englisch        englisch-vokabeln.js (Wörter Unit 1–5)
     PowerPoint      powerpoint-daten.js («Nachschlagen»)
   Ausnahme: Die Römer-Sätze stammen aus den Erklärungen in roemer.html (dort nicht einzeln abrufbar) und stehen unten als Text.
   Ändert sich dort etwas, hier nachführen.

   WICHTIG: Keine Aufgaben aus Lernzielkontrollen – auch nicht als Beispiel.

   Ein Eintrag: { id, fach, titel, worte (so fragen die Kinder; durch Leerzeichen getrennt), muster (sicherer Treffer, RegExp auf
     die Frage in Kleinschrift ohne Umlaute), text (HTML), bsp (Beispiel, HTML), quelle (Buch/Heft), url + knopf (Trainer) }
   ===================================================================== */
(function(){
  /* Termine: Liste in agenda.js (window.LP_AGENDA) */

  function bauen(){
    const L = [];
    const neu = e => { if (e && e.text) L.push(e); };

    /* ---------------------------------------------------------------- Mathe */
    const erkl = window.MATHE_ERKLAERUNGEN || {}, plaene = window.MATHE_PLAENE || [];
    const planUrl = plan => (plaene.find(p => p.plan === plan) || {}).url;
    /* Kästchen aus «So geht's» */
    const teil = (id, plan, titel, neuTitel, worte, mehr) => {
      const p = erkl[plan], t = p && p.teile.find(x => x.titel === titel);
      if (t) neu(Object.assign({ id, fach:'mathe', titel: neuTitel || titel, worte, text: t.text, bsp: t.bsp, quelle: p.buch, url: planUrl(plan), knopf: plan }, mehr || {}));
    };
    /* Erklärung zu einem Lernziel (wie bei «Das solltest du noch üben») */
    const ziel = (id, plan, zid, titel, worte, mehr) => {
      const p = plaene.find(x => x.plan === plan), z = p && p.ziele.find(x => x.id === zid);
      if (z) neu(Object.assign({ id, fach:'mathe', titel, worte, text: z.hilfe, lang: true, quelle: z.buch, url: p.url + '?ziel=' + encodeURIComponent(zid), knopf: plan }, mehr || {}));
    };
    const AS = 'Addieren und Subtrahieren', MD = 'Multiplizieren und Dividieren', UE = 'Überschlagen', FR = 'Flexibel rechnen';
    teil('m-add-notizen', AS, 'Mit Notizen', 'Addieren mit Notizen', 'addieren notizen rechenschritte halbschriftlich zusammenzaehlen plus rechnen');
    teil('m-add', AS, 'Schriftlich addieren', '', 'addieren schriftlich plus plusrechnen zusammenzaehlen untereinander dezimalzahlen addition', { prio:1.2 });
    teil('m-sub', AS, 'Schriftlich subtrahieren', '', 'subtrahieren schriftlich minus minusrechnen abziehen wegnehmen untereinander dezimalzahlen subtraktion', { prio:1.2 });
    teil('m-punkt-add', AS, 'Wo kommt der Punkt hin?', 'Wo kommt der Punkt hin? (Addieren, Subtrahieren)', 'punkt dezimalpunkt komma setzen addieren subtrahieren resultat');
    ziel('m-mehrere', AS, 'MZ', 'Mehrere Zahlen addieren oder subtrahieren', 'mehrere viele zahlen addieren subtrahieren summe nacheinander');
    ziel('m-add-kopf', AS, 'AK', 'Im Kopf addieren und subtrahieren', 'kopf kopfrechnen addieren subtrahieren ganze zehntel hundertstel dezimalzahlen');
    teil('m-mul-kopf', MD, 'Im Kopf', 'Im Kopf multiplizieren und dividieren', 'kopf kopfrechnen multiplizieren dividieren einmaleins dezimalzahlen');
    teil('m-mul-notizen', MD, 'Mit Notizen', 'Multiplizieren mit Notizen', 'multiplizieren notizen zweistellige zerlegen teilrechnungen teilresultate mal rechnen');
    teil('m-mul', MD, 'Schriftlich multiplizieren', '', 'multiplizieren schriftlich mal malrechnen malnehmen multiplikation dezimalzahlen', { prio:1.2 });
    teil('m-div', MD, 'Schriftlich dividieren', '', 'dividieren schriftlich durch geteilt teilen durchrechnen geteiltrechnen division dezimalzahlen', { prio:1.2 });
    ziel('m-zehner', MD, 'ZH', 'Mit 10, 100, 20, 300 … rechnen', 'zehner hunderter tausender zehn hundert tausend 10 100 1000 20 300 multiplizieren dividieren punkt verschieben ruecken stellen');
    ziel('m-punkt', MD, 'DR', 'Wo kommt der Punkt hin?', 'punkt dezimalpunkt komma setzen resultat stelle wohin multiplizieren dividieren');
    ziel('m-gross', MD, 'GR', 'Mit zweistelligen Zahlen multiplizieren und dividieren', 'zweistellig zweistellige grosse zahlen zerlegen dividieren multiplizieren 12 25');
    if (erkl[MD]) neu({ id:'m-vorgehen', fach:'mathe', titel:'Im Kopf, mit Notizen oder schriftlich?', worte:'vorgehen weg rechenweg waehlen kopf notizen schriftlich wann besser geeignetes', text: erkl[MD].vorgehen, quelle: erkl[MD].buch, url: planUrl(MD), knopf: MD });
    if (erkl[UE]) neu({ id:'m-ueberschlag', fach:'mathe', titel:'Was heisst überschlagen?', worte:'ueberschlagen ueberschlag ungefaehr runden gerundet aufrunden abrunden schaetzen', muster:[/was (heisst|ist|bedeutet).*ueberschl/, /≈/], text: erkl[UE].vorgehen, bsp: (erkl[UE].teile[0] || {}).bsp, quelle: erkl[UE].buch, url: planUrl(UE), knopf: UE });
    teil('m-ue-add', UE, 'Addieren und subtrahieren', 'Überschlagen beim Addieren und Subtrahieren', 'ueberschlagen ueberschlag addieren subtrahieren runden plus minus');
    teil('m-ue-mul', UE, 'Multiplizieren und dividieren', 'Überschlagen beim Multiplizieren und Dividieren', 'ueberschlagen ueberschlag multiplizieren dividieren runden aufrunden abrunden aufgeht mal');
    teil('m-stimmt', UE, 'Kann das stimmen?', '', 'stimmen stimmt resultat pruefen kontrollieren kontrolle ueberpruefen richtig ueberschlag');
    teil('m-groesser', UE, 'Grösser oder kleiner?', '', 'groesser kleiner vergleichen vergleich zeichen spitze krokodil', { muster:[/groesser.*kleiner|kleiner.*groesser/, /[<>]/] });
    teil('m-partner', FR, 'Partner suchen', 'Geschickt rechnen: Partner suchen', 'partner runde zahl geschickt flexibel reihenfolge vertauschen vorteilhaft schlau rechnen');
    teil('m-fast', FR, 'Fast 10, 100, 1000', 'Mit 9, 99 oder 101 rechnen', 'fast 9 99 101 999 korrigieren runde zahl geschickt trick');
    teil('m-fuenf', FR, 'Mit 5, 50 und 25', 'Mit 5, 50 und 25 multiplizieren', '5 50 25 fuenf fuenfzig halbieren verdoppeln trick multiplizieren');
    teil('m-gleiche', FR, 'Gleiche Zahlen zusammenfassen', '', 'gleiche zahlen zusammenfassen klammer klammern zweimal');
    neu({ id:'m-woerter', fach:'mathe', titel:'So heissen die Rechnungen', worte:'fachwort fachwoerter begriff addieren subtrahieren multiplizieren dividieren bedeutet name',
      muster:[/was (heisst|bedeutet|ist) (denn )?(addier|subtrahier|multiplizier|dividier)\w*\W*$/, /was (heisst|bedeutet|ist) (denn )?(plus|minus|mal|durch) (rechnen|auf|in)/],
      text:'<b>addieren</b> (+) · <b>subtrahieren</b> (−)<br><b>multiplizieren</b> (·) · <b>dividieren</b> (:)', url: planUrl(MD), knopf: MD });
    neu({ id:'m-einmaleins', fach:'mathe', titel:'Einmaleins üben', worte:'einmaleins 1x1 1×1 reihen reihe malreihen kleines grosses auswendig',
      text:'Im Einmaleins-Trainer übst du das kleine und das grosse 1×1. Das grosse 1×1 wird frei, wenn 41 von 45 Rechnungen vom kleinen 1×1 sitzen. «Sitzt» heisst: richtig und schnell.', url:'einmaleins.html', knopf:'Einmaleins-Trainer',
      muster:[/(gross|klein)\w* (1 ?[x×] ?1|einmaleins)/] });
    neu({ id:'m-farben', fach:'mathe', titel:'Was bedeuten die Farben?', worte:'farbe farben gelb gruen rot grau balken bedeuten leuchtet grundanforderung erweiterte anforderung', muster:[/(gelb|gruen|rot|grau)\w*.*(bedeut|heiss|warum)|(bedeut|heiss|warum).*(gelb|gruen|rot|grau|farbe)/],
      text:'<b>Gelb:</b> Grundanforderung geschafft.<br><b>Grün:</b> erweiterte Anforderung geschafft.<br><b>Rot:</b> noch nicht geschafft – zuerst kommen ganz einfache Aufgaben.<br><b>Grau:</b> angefangen.' });
    neu({ id:'m-pause', fach:'mathe', titel:'Warum habe ich «Pause bis morgen»?', nurMuster:true, muster:[/pause.*morgen|warum.*pause|morgen.*pause/],
      text:'Die einfachen Aufgaben haben mehrmals hintereinander nicht geklappt. Das ist nicht schlimm. Übe zuerst im Matheplan im Buch und im Arbeitsheft. Wenn du nicht weiterkommst: Frag nach. Morgen kannst du hier wieder üben. Deine Punkte bleiben gespeichert.' });

    /* ---------------------------------------------------------------- Deutsch: Rechtschreibung */
    const rs = (id, c, titel, worte, mehr) => {
      if (typeof CATS === 'undefined' || !CATS[c]) return;
      const heft = typeof HEFT !== 'undefined' && HEFT[c];
      neu(Object.assign({ id, fach:'deutsch', titel: titel || CATS[c].name, worte, text: CATS[c].tipp, quelle: heft || '', url:'rechtschreibung.html', knopf:'Rechtschreibung' }, mehr || {}));
    };
    rs('d-dass', 'DS', 'das oder dass?', 'dass', { muster:[/\bdass?\b.*\bdass?\b/, /\bdass\b/, /\bdas\b.*\bmit (einem|zwei|doppel) ?s/] });
    rs('d-gross', 'GK', 'Gross oder klein?', 'gross klein grossschreibung kleinschreibung grossgeschrieben kleingeschrieben schreibt nomen satzanfang nachsilben', { prio:.9, muster:[/gross.*klein|klein.*gross/, /(wann|warum|was|welche).*(schreib|geschrieben).*gross|gross.*(schreib|geschrieben)/, /schreib\w* (man|ich|mann) .*\b(gross|klein)\b/] });
    rs('d-nominal', 'NG', 'Wann schreibt man Verben und Adjektive gross?', 'verben adjektive nomen nominalisierung nominalisiert gross signalwort signalwoerter beim zum etwas viel', { prio:.7, muster:[/(verb|adjektiv|wiewort|tuwort)\w*.*gross|gross.*(verb|adjektiv|tuwort|wiewort)/, /nominalis/] });
    rs('d-doppel', 'DK', 'Wann schreibt man zwei gleiche Mitlaute?', 'doppelkonsonanten doppelkonsonant doppelmitlaut mitlaute doppelt verdoppeln zwei ll mm nn tt ss pp ff kurz selbstlaut konsonant');
    rs('d-ss', 'SS', 's oder ss?', 'ss eszett s', { muster:[/\bs oder ss\b|\bss oder s\b|scharfes s|eszett/] });
    rs('d-ck', 'CK', 'ck oder k, tz oder z?', 'ck tz k z kk zz', { muster:[/\bck\b|\btz\b/] });
    rs('d-ie', 'IE', 'ie oder i?', 'ie i langes lang', { muster:[/\bie\b.*\bi\b|\bi\b.*\bie\b|\bmit ie\b|langes i\b/] });
    rs('d-dehnung', 'DH', 'Wörter mit h oder mit aa, ee, oo', 'dehnungsh dehnung stummes h aa ee oo selbstlaut lang doppelter vokal', { muster:[/dehnung|stummes h\b|\bmit h\b|\b(aa|ee|oo)\b/] });
    rs('d-verlaengern', 'AV', 'd oder t, b oder p, g oder k am Ende?', 'verlaengern verlaengerung wortende ende d t b p g k', { muster:[/\bd oder t\b|\bt oder d\b|\bb oder p\b|\bp oder b\b|\bg oder k\b|\bk oder g\b/] });
    rs('d-ableiten', 'AE', 'ä oder e, äu oder eu?', 'ableiten ableitung verwandtes wort umlaut', { muster:[/\bae oder e\b|\be oder ae\b|\baeu oder eu\b|\beu oder aeu\b/] });
    rs('d-v', 'V', 'v oder f?', 'v f', { muster:[/\bv oder [fw]\b|\b[fw] oder v\b|\bmit v\b/] });
    rs('d-hinhoeren', 'SO', 'Buchstaben vergessen? So hörst du genau hin', 'buchstaben vergessen vertauscht silben hinhoeren diktat rechtschreibung verbessern besser');
    neu({ id:'d-kiste', fach:'deutsch', titel:'Was ist die Fehlerkiste?', worte:'fehlerkiste kiste lernwoerter', muster:[/fehlerkiste|lernwoerter/],
      text:'In der Fehlerkiste sind Wörter, die noch nicht sicher sitzen, und deine Lernwörter. Schreibst du ein Wort zweimal richtig, ist es draussen.', url:'rechtschreibung.html', knopf:'Rechtschreibung' });

    /* ---------------------------------------------------------------- Deutsch: Grammatik */
    const HEFT_G = { nomen:'S. 36–41, Erklärung S. 84–89', verben:'S. 42–47, Erklärung S. 90–93', zeitformen:'S. 42–47, Erklärung S. 90–93', adjektive:'S. 48–51, Erklärung S. 94–95',
      pronomen:'S. 52, Erklärung S. 96–98', partikeln:'S. 53, Erklärung S. 99', kreisel:'S. 54–55, Erklärung S. 100–101', morpheme:'S. 56–59, Erklärung S. 102–105', saetze:'S. 60–63, Erklärung S. 106–109' };
    const gThemen = (window.GRAMMATIK || {}).THEMEN || [];
    /* zeilen: Anfänge der Zeilen aus «So geht's», die zur Frage passen */
    const gr = (id, tid, titel, worte, zeilen, mehr) => {
      const t = gThemen.find(x => x.id === tid); if (!t) return;
      const roh = zeilen.map(r => t.hilfe.find(h => r.test(h.replace(/<[^>]+>/g, '')))).filter(Boolean);
      if (roh.length !== zeilen.length) return;   // «So geht's» wurde umgeschrieben: lieber keine als eine halbe Antwort
      neu(Object.assign({ id, fach:'deutsch', titel, worte, text: roh.map(h => `<p>${h.replace(/^<b>(Knacknuss|Genauer|Stolperfalle):<\/b> /, '')}</p>`).join(''), quelle:'Übungsheft ' + HEFT_G[tid], url:'grammatik.html', knopf:'Grammatik' }, mehr || {}));
    };
    gr('g-nomen', 'nomen', 'Was ist ein Nomen?', 'nomen namenwort namenwoerter hauptwort substantiv begleiterprobe begleiter erkennen', [/^Nomen sind Namen/, /^Begleiterprobe/, /festes Geschlecht/], { prio:1.3, muster:[/\beine? nomen\b/] });
    gr('g-verb', 'verben', 'Was ist ein Verb?', 'verb verben tunwort tuwort zeitwort konjugieren konjugationsprobe erkennen', [/^Verben sagen/, /^Konjugationsprobe/], { prio:1.3, muster:[/\beine? verb\b/] });
    gr('g-grundform', 'verben', 'Grundform und Personalform', 'grundform infinitiv personalform konjugiert person', [/^Grundform/], {});
    gr('g-verbteile', 'verben', 'Verben aus mehreren Teilen', 'verbteile verbteil mehrere teile zweiteilig satzende', [/^Ein Verb kann aus mehreren/]);
    gr('g-adjektiv', 'adjektive', 'Was ist ein Adjektiv?', 'adjektiv adjektive wiewort wiewoerter eigenschaftswort vergleichsprobe erkennen steigern', [/^Adjektive sagen/, /^Vergleichsprobe/, /^Viele Adjektive/], { prio:1.3, muster:[/\beine? adjektiv\b/] });
    gr('g-steigern', 'adjektive', 'Adjektive vergleichen', 'vergleichen vergleich steigern steigerung komparativ superlativ', [/^Vergleichsprobe/, /Unregelm/]);
    gr('g-pronomen', 'pronomen', 'Was ist ein Pronomen?', 'pronomen fuerwort fuerwoerter pronomenliste begleiter ersetzen', [/^Pronomen können/, /^Auch die Begleiter/, /Fragewörter/], { prio:1.3, muster:[/\beine? pronomen\b/] });
    gr('g-partikel', 'partikeln', 'Was ist eine Partikel?', 'partikel partikeln restgruppe unveraenderbar', [/^Partikeln kann man/, /^Probe/], { prio:1.3, muster:[/\beine? partikel\b/] });
    gr('g-praeposition', 'partikeln', 'Präpositionen und Konjunktionen', 'praeposition praepositionen konjunktion konjunktionen bindewort bindewoerter verhaeltniswort', [/^Genauer/]);
    gr('g-wortart', 'kreisel', 'Wie finde ich die Wortart heraus?', 'wortart wortarten bestimmen kreisel wortartenkreisel proben herausfinden', [/^1\./, /^2\./, /^3\./, /^4\./]);
    gr('g-morphem', 'morpheme', 'Was ist ein Morphem?', 'morphem morpheme wortbaustein bausteine stammmorphem stamm wortstamm wortfamilie', [/^Wörter bestehen/, /^Das Stamm-Morphem/]);
    gr('g-vormorphem', 'morpheme', 'Vormorphem und Nachmorphem', 'vormorphem nachmorphem vorsilbe nachsilbe endung', [/^Ein Vormorphem/, /^Das Nachmorphem/]);
    gr('g-zeitformen', 'zeitformen', 'Welche Zeitformen gibt es?', 'zeitform zeitformen vergangenheit gegenwart zukunft', [/^Präsens/, /^Perfekt/, /^Futur/], { muster:[/welche zeiten/] });
    gr('g-praesens', 'zeitformen', 'Präsens und Präteritum', 'praesens praeteritum gegenwart vergangenheit geschichten berichte imperfekt', [/^Präsens/]);
    gr('g-perfekt', 'zeitformen', 'Perfekt und Partizip', 'perfekt partizip ge haben sein vergangenheit', [/^Perfekt/, /^Partizip/]);
    gr('g-pqp', 'zeitformen', 'Wann braucht man das Plusquamperfekt?', 'plusquamperfekt vorvergangenheit nachdem hatte war frueher', [/^Perfekt/, /^Das Plusquamperfekt/]);
    gr('g-futur', 'zeitformen', 'Futur', 'futur zukunft wird werden', [/^Futur/, /^Stolperfalle/]);
    gr('g-satzglied', 'saetze', 'Was ist ein Satzglied?', 'satzglied satzglieder verschiebeprobe umstellen satz', [/^Verschiebeprobe/, /^Verbenfächer/]);
    gr('g-satz', 'saetze', 'Wo steht das Verb im Satz?', 'satz personalform stelle aussagesatz satzbau verbenfaecher', [/^Im Aussagesatz/, /^Weitere Verbteile/]);

    /* ---------------------------------------------------------------- Deutsch: Kommas
       mittel: diese Regeln übt man in Rechtschreibung › Regeltraining › Kommas; die anderen im Kommatrainer (Gymi- und Oberstufen-Niveau) */
    const kr = (window.KOMMA || {}).REGELN || {};
    const ko = (id, r, mittel, titel, worte, mehr) => { const x = kr[r]; if (x) neu(Object.assign({ id, fach:'deutsch', titel, worte: worte + ' komma kommas beistrich kommaregel', text: x.text, bsp: x.bsp, url: mittel ? 'komma.html?mittel' : 'komma.html', knopf: mittel ? 'Kommas' : 'Kommatrainer' }, mehr || {})); };
    if (kr.az) neu({ id:'k-alle', fach:'deutsch', titel:'Wann braucht es ein Komma?', worte:'komma kommas beistrich kommaregel kommaregeln setzen', prio:1.2, muster:[/^(?!.*(zahl|rechn|dezimal|\d)).*(wann|wo|warum|wie).{0,25}(ein |das |man )?kommas?( hin| setz\w*)?\W*$/],
      text:'Zum Beispiel bei diesen Regeln: ' + ['az', 'gg', 'ns', 'rs', 'an', 'dr'].filter(k => kr[k]).map(k => '<b>' + kr[k].name.replace(/ \(.*/, '') + '</b>').join(', ') + '. Tippe unten auf eine Regel, dann erkläre ich sie dir.', url:'komma.html?mittel', knopf:'Kommas', weitere:['k-aufz', 'k-neben', 'k-rede', 'k-anrede'] });
    ko('k-aufz', 'az', true, 'Komma bei Aufzählungen', 'aufzaehlung aufzaehlungen und oder', { muster:[/komma.*(vor|bei) und\b/] });
    ko('k-neben', 'ns', true, 'Komma vor weil, dass, wenn …', 'nebensatz nebensaetze weil dass wenn als ob bindewort', { muster:[/komma.*\b(weil|dass|wenn|als|ob)\b/, /\b(weil|dass|wenn|ob)\b.*komma/] });
    ko('k-rede', 'dr', true, 'Komma bei der direkten Rede', 'direkte rede woertliche begleitsatz anfuehrungszeichen redezeichen', { muster:[/direkte\w* rede|woertliche\w* rede/] });
    ko('k-anrede', 'an', true, 'Komma bei der Anrede', 'anrede ansprechen');
    ko('k-ja', 'au', true, 'Komma nach Ja, Nein, Oh', 'ausruf ja nein oh ach');
    ko('k-aber', 'gg', false, 'Komma vor aber, sondern, doch', 'gegensatz aber sondern doch jedoch', { muster:[/komma.*\b(aber|sondern|doch)\b/] });
    ko('k-haupt', 'hs', false, 'Komma zwischen zwei Hauptsätzen', 'hauptsatz hauptsaetze zwei');
    ko('k-relativ', 'rs', false, 'Komma beim Relativsatz', 'relativsatz relativsaetze');
    ko('k-zu', 'ig', false, 'Komma bei Wortgruppen mit «zu»', 'infinitiv um zu ohne statt wortgruppe', { muster:[/\bum\b.*\bzu\b/] });
    ko('k-beisatz', 'ap', false, 'Komma beim Beisatz', 'beisatz einschub');
    ko('k-nachtrag', 'za', false, 'Komma vor «zum Beispiel», «vor allem»', 'nachtrag zusatz beispiel vor allem naemlich');

    /* ---------------------------------------------------------------- Englisch: Tipps aus dem Schreibtrainer */
    const en = (id, titel, worte, text, bsp, mehr) => neu(Object.assign({ id, fach:'englisch', titel, worte, text, bsp, url:'englisch-schreiben.html', knopf:'Schreiben' }, mehr || {}));
    en('e-s', 'he, she, it: das -s nicht vergessen', 'he she it s drinks englisch verb endung dritte person', 'Bei he, she, it bekommt das Verb ein -s. Bei I, you, we, they nicht.', 'She never drink<b>s</b> coffee.<br>We recycle our bottles.', { muster:[/\bhe\b.*\bshe\b|\bshe\b.*\bit\b/] });
    en('e-past', 'past simple (Vergangenheit)', 'past simple vergangenheit englisch ed didnt did', 'Das past simple braucht man für die Vergangenheit. Verneinung: didn’t + Verb.', 'visit → visit<b>ed</b><br>invent → invent<b>ed</b><br>She <b>didn’t go</b> to school.', { muster:[/past simple|simple past/, /vergangenheit.*englisch|englisch\w*.*vergangenheit/] });
    en('e-ing', 'Jetzt gerade: is + Verb mit -ing', 'ing jetzt gerade verlaufsform continuous progressive englisch', 'Was jetzt gerade passiert, schreibst du mit is + Verb mit -ing.', 'She <b>is melting</b> the chocolate now.', { muster:[/\bing\b|continuous|progressive/] });
    en('e-usually', 'Wo stehen always, usually, never?', 'always usually never often sometimes stelle englisch satz', 'always, usually und never stehen vor dem Verb.', 'I <b>usually</b> eat cereal for breakfast.', { muster:[/(wo|wohin).*\b(always|usually|never|often)\b/] });
    en('e-much', 'how much oder how many?', 'much many how viel viele', '<b>how much</b>: wie viel (Wasser, Zeit …)<br><b>how many</b>: wie viele (Äpfel, Eier …)', 'How many apples are there in the bag?', { url:'tierwoerter.html?unit=1', knopf:'Vokabeln Unit 1', muster:[/\bmuch\b.*\bmany\b|\bmany\b.*\bmuch\b|how (much|many)/] });

    /* ---------------------------------------------------------------- NMG: Die Römer (Sätze aus den Erklärungen in roemer.html) */
    const ro = (id, titel, worte, text, kap, mehr) => neu(Object.assign({ id, fach:'nmg', titel, worte, text, quelle: kap ? 'Dossier, Kapitel ' + kap : '', url:'roemer.html', knopf:'Römer-Trainer' }, mehr || {}));
    ro('r-phasen', 'Die drei Phasen der Römer', 'phase phasen monarchie republik kaiserreich roemer drei', '<b>Monarchie</b> (753–509 v. Chr.): Ein König regierte.<br><b>Republik</b> (509–32 v. Chr.): Der Senat regierte mit zwei Konsuln.<br><b>Kaiserreich</b> (31 v. Chr.–476 n. Chr.): Ein Kaiser regierte.', '1');
    ro('r-gruendung', 'Wie wurde Rom gegründet?', 'gruendung gegruendet gruendete rom romulus remus woelfin zwillinge geier faustulus 753', 'Nach der Sage fand eine Wölfin die Zwillinge Romulus und Remus am Tiber. Der Hirte Faustulus zog sie gross. Wer mehr Geier am Himmel sah, sollte die Stadt regieren: Romulus. Er wurde 753 v. Chr. der erste König.', '2');
    ro('r-huegel', 'Rom, die Stadt auf den sieben Hügeln', 'huegel sieben tiber fluss lage latium latiner', 'Rom liegt am Fluss Tiber, auf sieben Hügeln. Dort war man geschützt und konnte die Kaufleute kontrollieren. Der Tiber war eine bequeme Wasserstrasse. Das Gebiet rund um Rom heisst Latium.', '2');
    ro('r-monarchie', 'Die Monarchie', 'monarchie koenig koenige koenigszeit etrusker tarquinius', 'Monarchie heisst «Herrschaft eines Einzelnen». Ein König regierte sein Leben lang. Der Senat beriet und kontrollierte ihn. 509 v. Chr. jagte das Volk den letzten König davon.', '3', { prio:1.15 });
    ro('r-patrizier', 'Patrizier und Plebejer', 'patrizier plebejer vornehm einfache buerger', '<b>Patrizier</b>: die vornehmen, reichen Familien. Ihnen gehörten grosse Ländereien und Viehherden.<br><b>Plebejer</b>: Bauern, Handwerker und Händler. Sie waren frei, durften aber nicht mitregieren.', '3');
    ro('r-republik', 'Die Republik', 'republik senat konsul konsuln res publica regierte wahl provinz', 'Das Wort kommt von «res publica», der öffentlichen Angelegenheit. Der <b>Senat</b> beschloss die Gesetze. Die zwei <b>Konsuln</b> hatten das höchste Amt. Sie wurden für ein Jahr gewählt. Eine <b>Provinz</b> war ein erobertes Gebiet ausserhalb Italiens.', '4', { prio:1.15 });
    ro('r-karthago', 'Karthago und Hannibal', 'karthago hannibal elefanten alpen punier punische kriege', 'Karthago war eine Stadt in Nordafrika und Roms grösster Gegner. Die Römer nannten die Einwohner Punier. Hannibal zog mit Kriegselefanten über die Alpen.', '4');
    ro('r-caesar', 'Julius Cäsar', 'caesar julius caesars diktator gallien ermordet iden maerz veni vidi vici', 'Cäsar stammte aus einer Patrizierfamilie und wurde Konsul. Er eroberte Gallien, das heutige Frankreich. Danach musste ihn der Senat zum Diktator ausrufen. Am 15. März 44 v. Chr. wurde er ermordet.', '5');
    ro('r-augustus', 'Augustus, der erste Kaiser', 'augustus octavianus erster kaiser', 'Octavianus gab sich 27 v. Chr. den Titel Augustus, «der Göttliche». Er war der erste römische Kaiser – nicht Julius Cäsar, der war Diktator.', '6', { muster:[/erste\w* (roemische\w* )?kaiser/] });
    ro('r-untergang', 'Warum ging das Römische Reich unter?', 'untergang untergegangen unterging ende reich westroemisch 476 warum', 'Es gab mehrere Gründe: Das Reich war zu gross, die Beamten korrupt, das Heer teuer – und von aussen drangen fremde Völker ein. Das Weströmische Reich ging 476 n. Chr. unter.', '6', { muster:[/(reich|roemer).*(unter|ende)/] });
    ro('r-groesste', 'Wann war das Römische Reich am grössten?', 'trajan 117 britannien aegypten reich', 'Am grössten war es 117 n. Chr. unter Kaiser Trajan. Es reichte von Britannien bis Ägypten.', '6', { nurMuster:true, muster:[/reich.*groesst|groesst.*reich|wie gross.*reich/, /trajan/] });
    ro('r-pyramide', 'Die Gesellschaftspyramide', 'gesellschaft gesellschaftspyramide pyramide schichten schicht gesellschaftsschichten senatoren ritter sklaven', 'Von oben nach unten: Kaiser, Senatoren, Patrizier, Ritter, Plebejer, Sklaven.', '7');
    ro('r-kolosseum', 'Das Kolosseum', 'kolosseum colosseum amphitheater arena gladiator gladiatoren kaempfe ludus magnus', 'Das Kolosseum in Rom war das grösste Amphitheater, mit Platz für rund 50 000 Zuschauer. Die Gladiatoren waren meist Sklaven oder Kriegsgefangene. Ausgebildet wurden sie in Schulen wie dem Ludus Magnus.', '8');
    ro('r-aquaedukt', 'Aquädukt', 'aquaedukt aquaedukte wasserleitung trinkwasser wasser bruecke', 'Ein Aquädukt führte das Trinkwasser über Bogenbrücken bis in die Stadt, oft über viele Kilometer.', '8');
    ro('r-forum', 'Das Forum Romanum', 'forum romanum marktplatz', 'Das Forum Romanum war Marktplatz und Zentrum des öffentlichen Lebens.', '8');
    ro('r-thermen', 'Die Thermen', 'therme thermen bad baden badehaus badehaeuser', 'Die Thermen waren öffentliche Badehäuser. Man badete dort nicht nur – man traf auch Freunde und diskutierte.', '8');
    ro('r-circus', 'Der Circus Maximus', 'circus maximus wagenrennen rennbahn vierergespann', 'Der Circus Maximus war die Rennbahn für Wagenrennen mit Vierergespannen.', '8');
    ro('r-bogen', 'Triumphbogen, Tempel und Strassen', 'triumphbogen tempel pantheon roemerstrasse strassen', 'Ein Triumphbogen erinnerte an den Sieg eines Kaisers. Das Pantheon in Rom ist ein Tempel für die Götter. Gepflasterte Römerstrassen verbanden das ganze Reich.', '8');
    ro('r-legion', 'Die Legion', 'legion legionaer legionaere soldat soldaten armee heer zenturie contubernium kohorte ausbildung', 'Legionär konnte nur ein römischer Bürger werden. Er diente 25 Jahre. Eine Zenturie hatte 80 Legionäre, eine Kohorte 480. Eine Legion bestand aus 10 Kohorten, also ungefähr 5000 Soldaten.', '9');
    ro('r-testudo', 'Die Testudo (Schildkröte)', 'testudo schildkroete formation schilde', 'Die Testudo ist eine Formation: Die Schilde bildeten ein Dach, an dem Pfeile und Steine abprallten.', '9');
    ro('r-zahlen', 'Römische Zahlen', 'roemische zahl zahlen ziffern umrechnen', 'I = 1 · V = 5 · X = 10 · L = 50 · C = 100 · D = 500 · M = 1000<br>Steht eine kleinere Zahl vor einer grösseren, wird sie abgezogen.', '10', { bsp:'XIV = X + IV<br>= 10 + 4 = <b>14</b>', muster:[/roemische\w* (zahl|ziffer)/] });
    ro('r-latein', 'Latein und das Mittelmeer', 'latein sprache mare nostrum mittelmeer toga', 'Die Römer sprachen Latein. Daraus sind Italienisch, Französisch, Spanisch, Portugiesisch und Rumänisch entstanden. Das Mittelmeer nannten sie «mare nostrum», unser Meer.', '');
    ro('r-toga', 'Die Toga', 'toga gewand', 'Die Toga war das Gewand des freien römischen Bürgers. Sklaven durften sie nicht tragen.', '');
    ro('r-brot', 'Brot und Spiele', '', 'Die Kaiser verteilten Getreide und veranstalteten Spiele, damit das Volk zufrieden blieb.', '', { nurMuster:true, muster:[/brot.*spiele/] });

    /* ---------------------------------------------------------------- Medien und Informatik: «Nachschlagen» aus dem PowerPoint-, Word- und Excel-Übungsraum
       Texte und Titel kommen live aus powerpoint-daten.js, word-daten.js, excel-daten.js. Hier stehen nur Wörter, mit denen die Kinder danach fragen (Schlüssel = Titel). */
    const FORM = { 'Rückgängig':'zurueck', 'Fett, kursiv, unterstrichen':'fettgedruckt schrift text', 'Schriftgrösse':'schrift groesser kleiner', 'Schriftfarbe':'schrift farbe text aendern', 'Speichern':'herunterladen datei sichern', 'Drucken':'ausdrucken drucker papier', 'Piktogramme':'symbole zeichen' };
    const APPS = [
      ['p', 'PowerPoint', window.PP, 'powerpoint.html', { 'Neue Folie':'folie hinzufuegen einfuegen fuege', 'Folie löschen, duplizieren':'folie loeschen entfernen kopieren weg', 'Folien verschieben':'reihenfolge', 'Textfeld':'text schreiben einfuegen', 'Aufzählung':'liste punkte',
        'Bild vom Tablet':'bild bilder foto einfuegen fuege hinzufuegen', 'Bild aus dem Internet':'bild bilder internet google', 'Grösse ändern':'bild groesser kleiner', 'Design wählen':'hintergrund farbe', 'Übergang':'folienwechsel', 'Animation':'bewegen effekt', 'Präsentieren':'praesentation starten zeigen vollbild' }],
      ['w', 'Word', window.WORD, 'word.html', { 'Text markieren':'auswaehlen', 'Kopieren und einfügen':'kopiere text verschieben', 'Wörter zählen':'anzahl', 'Schriftart':'schrift aendern andere', 'Leuchtstift':'markieren gelb hervorheben textmarker', 'Alles wieder normal':'formatierung loeschen entfernen', 'Zentrieren, rechts, Blocksatz':'mitte zentriert text',
        'Zeilenabstand':'abstand zeilen', 'Liste mit Punkten oder Nummern':'aufzaehlung nummerierung', 'Überschriften':'ueberschrift titel', 'Wörter ersetzen':'suchen', 'Tabelle einfügen':'tabelle hinzufuegen erstellen', 'Zeile oder Spalte einfügen':'tabelle hinzufuegen', 'Zellen verbinden':'tabelle', 'Zellen färben':'tabelle farbe', 'Tabelle löschen':'entfernen',
        'Bild vom Gerät':'bild bilder foto einfuegen fuege hinzufuegen', 'Text neben dem Bild':'bild verschieben textumbruch', 'Querformat':'quer blatt drehen', 'Seitenränder':'rand raender', 'Neue Seite':'seitenumbruch', 'Kopfzeile und Seitenzahl':'fusszeile seitenzahlen', 'Rahmen um die Seite':'rand' }],
      ['x', 'Excel', window.EXCEL, 'excel.html', { 'Zelle ändern':'bearbeiten', 'Markieren':'zellen spalte zeile auswaehlen', 'Reihen ausfüllen':'ausfuellen ziehen kopieren', 'Neue Zeile in einer Zelle':'', 'Rahmenlinien':'rahmen linien rand', 'Füllfarbe':'farbe zelle faerben', 'Zellen verbinden':'', 'Text in mehreren Zeilen':'textumbruch', 'Spaltenbreite und Zeilenhöhe':'spalte breiter schmaler hoeher',
        'Von selbst einfärben':'bedingte formatierung farbe', 'Franken':'geld preis waehrung', 'Prozent':'prozentzeichen', 'Stellen nach dem Punkt':'dezimalstellen', 'Rechnen':'formel formeln', 'SUMME, MITTELWERT, MAX, MIN':'durchschnitt formel', 'ANZAHL und ZÄHLENWENN':'zaehlen formel', 'Das Dollarzeichen $':'dollar', 'Alle Funktionen':'funktion', 'Alle Formeln sehen':'formel anzeigen',
        'Sortieren':'ordnen reihenfolge alphabetisch', 'Zeile oder Spalte einfügen':'hinzufuegen', 'Diagramm einfügen':'diagramme saeulendiagramm kreisdiagramm erstellen', 'Titel und Zahlen im Diagramm':'beschriften', 'Welches Diagramm passt?':'saeulen linie kreis' }]
    ];
    /* Diese passen nur, wenn das Muster vorkommt (sonst störten sie bei Fragen zu Mathe oder Deutsch) */
    const NUR = { 'Rechnen':[/excel.*(rechn|addier|subtrah|multipl|divid)|(rechn|addier|subtrah|multipl|divid)\w*.*excel|\bformel/], 'WENN':[/excel.*\bwenn\b|\bwenn\b.*(excel|funktion|formel)/], 'Was heisst ####?':[/##|raute|gartenzaun|hashtag/], '#NAME?':[/# ?name/], '#DIV/0!':[/# ?div/], '#WERT!':[/# ?wert/], '#BEZUG!':[/# ?bezug/],
      'Datum':[/excel.*\bdatum\b|\bdatum\b.*excel/], 'Prozent':[/excel.*prozent|prozent\w*.*excel/] };
    APPS.forEach(([v, app, D, url, W]) => ((D || {}).NACHSCHLAGEN || []).forEach((g, gi) => g.eintraege.forEach((e, i) => neu(Object.assign({ id:`${v}-${gi}-${i}`, fach:'mi', app, titel: e.t, chip:`${e.t} (${app})`, titelTag: app, worte:`${e.t} ${app} ${W[e.t] === undefined ? FORM[e.t] || '' : W[e.t]}`,
      text: e.w.replace(/&/g, '&amp;').replace(/</g, '&lt;'), url, knopf: app + '-Übungsraum' }, app === 'Excel' && NUR[e.t] ? { nurMuster:true, muster: NUR[e.t] } : {})))));

    /* ---------------------------------------------------------------- Rund ums Lernportal */
    const al = (id, titel, worte, text, mehr) => neu(Object.assign({ id, fach:'', titel, worte, text }, mehr || {}));
    al('a-zahl', 'Glückszahl vergessen?', 'glueckszahl zahl nummer vergessen welche meine', 'Frag deine Lehrperson nach deiner Glückszahl. Nimm nie die Zahl von jemand anderem – sonst zählen deine Aufgaben beim falschen Kind.', { muster:[/glueckszahl/] });
    al('a-ton', 'Du hörst nichts?', 'ton hoere hoeren nichts kopfhoerer lautstaerke audio leise', 'Setz die Kopfhörer auf und stell das Gerät lauter. In «Rechtschreibung» kannst du mit dem Knopf «🔊 Ton testen» prüfen, ob es klappt.', { muster:[/(hoere|hoert)\b.*\bnicht|kein ton|ton.*(geht|kommt|funktioniert) nicht/], url:'rechtschreibung.html', knopf:'Rechtschreibung' });
    al('a-weiter', 'Du kommst bei einer Aufgabe nicht weiter?', '', 'In den Mathe-Trainern zeigt dir «So geht’s», wie du rechnest. Mit «Ich komme nicht weiter» siehst du die Lösung – die Aufgabe zählt dann als falsch. Oder frag mich mit einem Stichwort, zum Beispiel «dividieren».', { nurMuster:true, muster:[/komm\w* nicht (mehr )?weiter|(verstehe?|kapiere?|check\w*) (es|das|die aufgabe|gar)? ?(einfach )?(nicht|nichts)\W*$/] });
    al('a-wort', 'Ein einzelnes Wort richtig schreiben', 'woerterbuch duden nachschlagen', 'Einzelne Wörter schlägst du am besten im Wörterbuch nach. Diese Regeln helfen dir beim Schreiben:', { weitere:['d-gross', 'd-doppel', 'd-ie', 'd-hinhoeren'] });
    al('a-haus', 'Hausaufgaben', 'hausaufgabe hausaufgaben ufzgi', 'Die Hausaufgaben stehen auf Schabi bei «Agenda &amp; Hausaufgaben».', { muster:[/hausaufgabe|ufzgi/] });
    return L;
  }

  window.LP_HELFER_INHALTE = {
    bauen,
    /* Dateien, die erst beim ersten Öffnen des Helfers geladen werden (die Startseite bleibt so schnell wie vorher) */
    dateien: ['rs-regeln.js?v=1', 'grammatik-aufgaben.js', 'komma-saetze.js', 'englisch-vokabeln.js', 'powerpoint-daten.js?v=3', 'word-daten.js?v=2', 'excel-daten.js?v=2'],
    /* Beispielfragen im leeren Fenster (pro Fach; '' = Startseite) */
    beispiele: {
      '': ['Wie dividiere ich schriftlich?', 'das oder dass?', 'Was heisst Honig auf Englisch?'],
      mathe: ['Wie dividiere ich schriftlich?', 'Was heisst überschlagen?', 'Wie rechne ich mit 99?', 'Was bedeuten die Farben?'],
      deutsch: ['das oder dass?', 'Was ist ein Adjektiv?', 'Wann kommt ein Komma?', 'Wann schreibt man ck?'],
      englisch: ['Was heisst Honig auf Englisch?', 'Was bedeutet harvest?', 'how much oder how many?', 'Wie geht das past simple?'],
      nmg: ['Wer war Julius Cäsar?', 'Was ist ein Aquädukt?', 'Wie gehen römische Zahlen?', 'Wie wurde Rom gegründet?'],
      mi: ['Wie mache ich eine neue Folie?', 'Wie mache ich in Word eine Tabelle?', 'Wie rechne ich in Excel?', 'Wie füge ich ein Bild ein?']
    }
  };
})();
