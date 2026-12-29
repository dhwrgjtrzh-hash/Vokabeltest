/* =====================================================================
   Lernportal 6b – Fragen-Helfer (Dezember 2026, Wunsch René: «wie so eine Mini-KI»)

   Die Kinder tippen eine Frage ein und bekommen eine kurze Erklärung aus dem Lernportal, dazu Buchseite und Knopf zum Trainer.
   KEINE echte KI: Der Helfer vergleicht die Wörter der Frage mit den Einträgen in fragen-helfer-inhalte.js (auch mit Tippfehlern).
   Findet er nichts Passendes, sagt er «Frag deine Lehrperson» – er rät nicht.

   Datenschutz: Die Fragen bleiben auf dem Gerät. Sie werden weder gespeichert noch verschickt.
   Er rechnet keine Aufgaben aus und verrät nichts über Lernzielkontrollen.

   Dateien: fragen-helfer.js (Suche und Fenster), fragen-helfer.css, fragen-helfer-inhalte.js (Antworten), agenda.js (Termine).
   Einbau in index.html: LPHelfer.knopf(fach) liefert den Knopf (Startseite neben der Frage, Fachseite im Kopf).
   Ganz entfernen: in index.html die vier Zeilen «Fragen-Helfer» im <head> löschen – die Knöpfe verschwinden dann von selbst.
   ===================================================================== */
(function(){
  'use strict';
  const I = window.LP_HELFER_INHALTE;
  const e = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const FACH = { mathe:'Mathe', deutsch:'Deutsch', englisch:'Englisch', nmg:'NMG', mi:'Medien und Informatik' };
  const BILD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 20 17h-8l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5z"/><path d="M9.7 9.3a2.3 2.3 0 1 1 3.2 2.1c-.6.3-.9.6-.9 1.2"/><path d="M12 14.6v.01" stroke-width="2.6"/></svg>';
  const PFEIL = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>';

  /* ---------------------------------------------------------------- Wörter vergleichen */
  const klein = s => String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\bheist\b/g, 'heisst').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();
  const teile = s => klein(s).replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9×≈]+/g, ' ').split(' ').filter(Boolean);
  const STOPP = new Set(('ich du er sie es wir ihr man mir mich dir dich uns der die das den dem des ein eine einen einem einer eines kein keine ist sind war waren bin bist sein seine wie was wo wann warum wieso weshalb wer wen wem ' +
    'welche welcher welches welchen macht mache machen mach geht gehen kommt kommen komme gibt gib gibts es kann kannst koennen koennte muss musst muessen soll sollte darf will mit in im ins auf an am zu zum zur von vom fuer und oder nicht nichts denn dann da hier ' +
    'eigentlich bitte mal nochmal nochmals noch so auch nur schon immer wenn weil dass ob als bei beim aus ueber unter nach vor hat habe haben wird werden heisst heissen bedeutet bedeuten nennt nennen erklaer erklaere erklaeren erklaerung sag sagen sagt ' +
    'zeig zeige frage fragen antwort weiss wissen verstehe versteh verstehen funktioniert funktionieren brauche braucht richtig genau etwas ganz sehr dieser diese dieses mein meine meinen meinem deine dein jetzt heute morgen wurde wurden unterschied zwischen etc zb beispiel hallo hoi danke lernportal finde finden wass wan wiso heist bedeuted mann').split(' '));
  /* kommen in vielen Fragen vor und sagen wenig: zählen nur schwach */
  const SCHWACH = new Set('schreibt schreib schreibe schreiben geschrieben rechne rechnen rechnet rechnung wort woerter ueben uebe uebung lernen trainer aufgabe regel regeln zahl zahlen aendere aendern aendert veraendern'.split(' '));
  const ENDUNGEN = ['ungen', 'innen', 'est', 'ern', 'en', 'er', 'es', 'em', 'et', 'st', 'e', 'n', 's', 't'];
  const stamm = w => { for (const x of ENDUNGEN) if (w.length - x.length >= 4 && w.endsWith(x)) return w.slice(0, -x.length); return w; };
  const eng = w => w.replace(/([a-z])\1/g, '$1').replace(/ie/g, 'i').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/tz/g, 'z').replace(/y/g, 'i');   // koma = komma, tipen = tippen
  /* Anzahl Tippfehler (Buchstabe falsch, zu viel, zu wenig, vertauscht); bricht über «max» ab */
  function abstand(a, b, max){
    if (Math.abs(a.length - b.length) > max) return 9;
    let v2 = [], v1 = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++){
      const v = [i]; let min = i;
      for (let j = 1; j <= b.length; j++){
        v[j] = Math.min(v1[j] + 1, v[j - 1] + 1, v1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v[j] = Math.min(v[j], v2[j - 2] + 1);
        min = Math.min(min, v[j]);
      }
      if (min > max) return 9;
      v2 = v1; v1 = v;
    }
    return v1[b.length];
  }
  const erlaubt = n => n <= 4 ? 0 : n <= 9 ? 1 : 2;
  /* Wie gut passt ein Wort der Frage zu einem Stichwort? 0 bis 1 */
  function passt(q, k){
    if (q.w === k.w || q.s === k.s) return 1;
    if (/\d/.test(q.w) || /\d/.test(k.w)) return 0;
    if (q.n === k.n && q.n.length >= 4) return .95;
    if (q.s.length >= 5 && k.s.length >= 5 && Math.abs(q.s.length - k.s.length) <= 3 && (q.s.startsWith(k.s) || k.s.startsWith(q.s))) return .85;
    if (k.s.length >= 6 && (q.s.endsWith(k.s) || (k.s.length >= 7 && q.s.startsWith(k.s)))) return .75;      // Legionslager → Legion
    if (q.s.length >= 6 && (k.s.endsWith(q.s) || k.s.startsWith(q.s))) return .65;
    /* Tippfehler: bei langen Wörtern sicher genug für eine Antwort; bei kurzen (5–7 Buchstaben) könnte es ein anderes Wort sein –
       dann fragt der Helfer nach («Meinst du vielleicht …?») */
    const kurz = Math.min(q.n.length, k.n.length), max = erlaubt(kurz);
    if (max && q.n[0] === k.n[0]) { const d = abstand(q.n, k.n, max); if (d <= max) return kurz >= 8 ? .9 - .12 * d : .55; }
    return 0;
  }
  const wort = w => ({ w, s: stamm(w), n: eng(stamm(w)) });

  /* So fragen die Kinder nach einem Trainer, wenn sie den Namen nicht genau wissen */
  const TRAINER_WORTE = { 'Leseverstehen':'lesen lese text texte', 'Hörverstehen':'hoeren hoere zuhoeren', 'Rechtschreibung':'diktat', 'Schreiben':'saetze texte', 'Gymi-Training':'gymi gymnasium gymipruefung aufnahmepruefung', 'Römer-Trainer':'roemer rom', 'Wagenrennen':'spiel spielen' };

  /* ---------------------------------------------------------------- Einträge vorbereiten */
  let EINTR = null, DF = null;
  function index(){
    EINTR = I.bauen();
    /* dazu alle sichtbaren Trainer («Wo kann ich Lesen üben?») – neue Trainer kommen so von selbst dazu */
    if (typeof FAECHER !== 'undefined') FAECHER.forEach(f => f.trainer.forEach((t, i) => {
      if (t.versteckt || (t.ab && Date.now() < Date.parse(t.ab))) return;
      const name = t.gruppe === 'vokabeln' ? 'Vokabeln ' + t.name : t.name;
      EINTR.push({ id:`t-${f.id}-${i}`, trainer:true, fach:f.id, titel:name, worte:name + ' ' + f.name + ' ' + (TRAINER_WORTE[t.name] || ''), text: e(t.text), url:t.url, knopf:name });
    }));
    EINTR.forEach(x => {
      x.k = x.nurMuster ? [] : [...new Set(teile(x.titel + ' ' + (x.worte || '')))].filter(w => !STOPP.has(w)).map(wort);
      x.b = x.nurMuster ? new Set() : new Set(teile(x.text).filter(w => w.length > 4 && !STOPP.has(w)).map(stamm));
    });
    DF = {};
    EINTR.forEach(x => new Set(x.k.map(k => k.s)).forEach(s => { DF[s] = (DF[s] || 0) + 1; }));
  }
  const gewicht = q => { const n = DF[q.s] || 0, g = n ? Math.log(1 + EINTR.length / n) / Math.log(1 + EINTR.length) : 1; return SCHWACH.has(q.w) ? Math.min(.18, g) : g; };

  function suche(frage, fach){
    const roh = klein(frage)
      .replace(/\bmal (rechn|nehm)/g, 'mal$1').replace(/\bdurch (rechn)/g, 'durch$1').replace(/\bgeteilt (rechn)/g, 'geteilt$1').replace(/\b(plus|minus) (rechn)/g, '$1$2');
    const q = [...new Set(teile(roh))].filter(w => !STOPP.has(w)).map(wort);
    const g = q.map(gewicht), summe = g.reduce((a, b) => a + b, 0);
    const app = (roh.match(/\b(powerpoint|word|excel)\b/) || [])[1];   // «… in Word»: nur Hilfen zu Word
    return EINTR.map(x => {
      if (app && x.app && x.app.toLowerCase() !== app) return { x, wert:0, p:0, deckung:0, best:0 };
      const muster = (x.muster || []).some(m => m.test(roh));
      let p = 0, best = 0;
      q.forEach((w, i) => { let b = 0; for (const k of x.k) { const v = passt(w, k); if (v > b) { b = v; if (b === 1) break; } } if (b < .3 && x.b.has(w.s)) b = .35; p += b * g[i]; if (!SCHWACH.has(w.w)) best = Math.max(best, b); });
      const deckung = summe ? p / summe : 0;
      let wert = p * (.5 + .5 * deckung) * (x.prio || 1) + (muster ? 2 : 0);
      if (x.trainer) wert *= /\b(ueben|uebe|uebung|trainer|finde|wo)\b/.test(roh) ? 1.15 : .7;
      if (wert && fach && x.fach === fach) wert *= 1.15;
      return { x, wert, p, deckung, muster, best };
    }).filter(r => r.muster || (r.p >= .38 && r.deckung >= .5)).sort((a, b) => b.wert - a.wert);
  }

  /* ---------------------------------------------------------------- Besondere Fragen */
  /* Eigene Rechnung («Was gibt 348 : 6?»): nicht ausrechnen, sondern das Vorgehen zeigen */
  function rechnung(frage){
    const r = klein(frage).replace(/[’']/g, '');
    const m = r.match(/(\d+(?:[.,]\d+)?) ?(?:(\+|plus|und)|(-|−|–|minus|weniger)|(\*|·|×|x|mal|multipliziert mit)|(:|÷|\/|durch|geteilt durch|dividiert durch|geteilt)) ?(\d+(?:[.,]\d+)?)/);
    if (!m || (m[2] === 'und' && !/gibt|rechn|=/.test(r))) return null;
    const a = m[1], b = m[6], kleinesEinmaleins = m[4] && /^\d{1,2}$/.test(a) && /^\d{1,2}$/.test(b) && +a <= 20 && +b <= 20;
    return { id: kleinesEinmaleins ? 'm-einmaleins' : m[2] ? 'm-add' : m[3] ? 'm-sub' : m[4] ? 'm-mul' : 'm-div', weitere: m[2] || m[3] ? ['m-add-kopf', 'm-ue-add'] : ['m-mul-kopf', 'm-mul-notizen', 'm-ue-mul'] };
  }
  /* Vokabeln Unit 1–5, in beide Richtungen */
  function vokabel(frage, fach){
    const V = window.EN_VOKABELN; if (!V) return null;
    const r = klein(frage).replace(/[?!.«»"]+/g, ' ').replace(/\s+/g, ' ').trim();
    const mitEnglisch = /\b(englisch\w*|english)\b/.test(r);
    let w = r.replace(/^(what (is|does|do|are)|how do you say) /, '').replace(/ mean$/, '').replace(/\b(auf|in|ins|im) (englisch\w*|english|deutsch\w*)\b/g, ' ').replace(/\b(das |dem )?(englische?|english) (wort )?(fuer|von)\b/g, ' ').replace(/\b(englisch|english)\b/g, ' ')
      .replace(/^\s*(und )?(was|wie) (heisst|heissen|bedeutet|bedeuten|ist|sagt man|schreibt man|sagt mann|uebersetzt man) /, ' ').replace(/\b(das wort|uebersetze|uebersetzung( von)?|bitte|denn)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const ohne = s => s.replace(/^(der|die|das|den|ein|eine|einen|a|an|the|to) /, '');
    w = ohne(w); if (!w || w.split(' ').length > 5) return null;
    const alle = [];
    Object.keys(V).forEach(u => V[u].woerter.forEach(x => alle.push({ u, x, g: (V[u].gruppen.find(g => g[0] === x.g) || [])[1],
      de: klein(x.de).replace(/\([^)]*\)/g, '').split(/[,/]/).map(s => ohne(s.trim())).filter(Boolean), en: [x.en].concat(x.alt || []).map(s => ohne(klein(s))) })));
    const gleich = (a, b) => a === b || stamm(a) === stamm(b), nah = (a, b) => { const m = erlaubt(Math.min(a.length, b.length)); return m && a[0] === b[0] && abstand(a, b, m) <= m; };
    const finde = t => { let f = alle.filter(t); return f.filter((v, i) => f.findIndex(y => y.x.en === v.x.en) === i).slice(0, 3); };
    let f = finde(v => v.en.includes(w)), richtung = 'en';
    if (!f.length && (mitEnglisch || fach === 'englisch')) { f = finde(v => v.de.includes(w)); richtung = 'de';
      if (!f.length) f = finde(v => v.de.some(d => gleich(d, w)));
      if (!f.length) f = finde(v => v.de.some(d => d.split(' ').some(t => t.length > 3 && gleich(t, w))));
      if (!f.length) f = finde(v => v.de.some(d => nah(d, w))); }
    if (!f.length && (mitEnglisch || fach === 'englisch')) { f = finde(v => v.en.some(d => nah(d, w))); richtung = 'en'; }
    return f.length ? { f, richtung } : mitEnglisch ? { f: [], wort: w } : null;
  }
  /* Termine aus agenda.js */
  const TAG = 864e5;
  const datum = s => { const [j, m, t] = s.split('-').map(Number); return new Date(j, m - 1, t); };
  const heute = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const kommende = () => (window.LP_AGENDA || []).filter(t => datum(t.bis || t.datum) >= heute()).sort((a, b) => datum(a.datum) - datum(b.datum));
  const mitTagen = t => ({ t, tage: Math.round((datum(t.datum) - heute()) / TAG) });
  function agenda(frage){
    const r = klein(frage);
    const pr = /\b(mathe|deutsch|englisch|nmg)?pruefung(en)?\b|\b(vokabel|voci|mathe|deutsch|englisch|englisch-|nmg)?tests?\b|lzk|lernzielkontrolle/.test(r) && !/gymi/.test(r), frei = /ferien|schulfrei|\bfrei\b/.test(r), an = /ausflug|exkursion|anlass|schulreise|\blager\b|wanderung/.test(r);
    // Kommt ein eingetragener Termin mit Namen vor («Wann ist die Mottowoche?»)?
    const worte = r.match(/[a-z]{5,}/g) || [], genannt = t => (klein(t.was).match(/[a-z]{5,}/g) || []).some(w => worte.some(x => w.startsWith(x) || x.startsWith(w)));
    const mitName = kommende().filter(genannt);
    if (mitName.length && (worte.length === 1 || /wann|datum|welche[mrn]? tag|haben wir|gibt es|bekomm|kommt|kommen/.test(r))) return { titel: mitName.length > 1 ? 'Diese Termine passen' : 'Dieser Termin passt', liste: mitName.slice(0, 4).map(mitTagen) };
    if (!(pr || frei || an || /\btermine?\b|agenda|kalender/.test(r))) return null;
    if (!(pr || /wann|naechst|termin|agenda|kalender|datum|haben wir|gibt es/.test(r))) return null;
    if (pr && /(was|welche|loesung|aufgaben).*(kommt|kommen|steht|stehen|loesung)|loesung|vorkommt/.test(r)) return { verraten: true };
    const f = /mathe/.test(r) ? 'mathe' : /deutsch|grammatik|diktat/.test(r) ? 'deutsch' : /englisch|vokabel|voci/.test(r) ? 'englisch' : /nmg|roemer/.test(r) ? 'nmg' : '';
    const liste = kommende().filter(t => (!f || t.fach === f) && (!(pr || frei || an) || (pr && t.art === 'pruefung') || (frei && t.art === 'frei') || (an && t.art === 'anlass'))).slice(0, 4).map(mitTagen);
    return { liste, titel: pr ? 'Lernzielkontrollen und Tests' : frei ? 'Ferien und freie Tage' : an ? 'Ausflüge und Anlässe' : 'Nächste Termine' };
  }
  /* Kleine Unterhaltung und wichtige Hinweise */
  function gespraech(frage){
    const r = klein(frage), ich = /\b(ich|mir|mich|mein\w*|uns)\b/.test(r);
    if (/umbringen|nicht mehr leben|\bsuizid|selbstmord/.test(r) || (ich && /(will|moechte) sterben|traurig|angst|gemobbt|mobb|schlaegt mich|schlagen mich|geschlagen|ritze|verletze mich|einsam|\ballein\b|(niemand|keiner) mag|hasst|hassen|weine|geht es (nicht gut|schlecht)|geht'?s (nicht gut|schlecht)/.test(r)))
      return { sorge: true, titel: 'Damit musst du nicht allein sein', text: 'Sprich mit einer erwachsenen Person, der du vertraust: mit deinen Eltern, deiner Lehrperson oder jemandem in der Schule.<br>Beim Sorgentelefon <b>147</b> von Pro Juventute kannst du jederzeit gratis anrufen – Tag und Nacht. Ich bin nur ein Programm und kann dir dabei nicht helfen.' };
    if (/ich heisse|mein name|ich bin (der|die) /.test(r)) return { titel: 'Bitte schreib keinen Namen', text: 'Ich brauche deinen Namen nicht. Stell mir einfach eine Frage zum Lernstoff.' };
    if (/wer bist du|was bist du|bist du (eine? )?(echte? )?(ki|roboter|mensch|chatgpt|claude|computer)|wie heisst du|was kannst du/.test(r)) return { titel: 'Ich bin der Fragen-Helfer', text: 'Ich bin keine echte KI. Ich suche in den Erklärungen des Lernportals und zeige dir, was am besten passt. Herr Amro bekommt deine Frage nur, wenn du auf «An Herrn Amro senden» tippst.' };
    if (/wer hat (dich|das lernportal|das portal) (gemacht|gebaut|erfunden|programmiert)/.test(r)) return { titel: 'Wer hat mich gemacht?', text: 'Das Lernportal hat Herr Amro gestaltet. Gebaut haben es Claude und ChatGPT.' };
    if (/^(hallo|hoi|hey|hi|guten (tag|morgen)|gruezi|salue|sali)\b[\s!.]*(du|helfer)?[\s!.]*$/.test(r)) return { titel: 'Hallo!', text: 'Was möchtest du wissen? Stell mir eine Frage zum Lernstoff.' };
    if (/^(danke|merci|vielen dank|super|cool|ok|okay)\b.{0,20}$/.test(r)) return { titel: 'Gern geschehen!', text: 'Hast du noch eine Frage?' };
    return null;
  }

  /* Alles zusammen: eine Frage → eine Antwort { art, … } */
  function antworte(frage, fach){
    if (!EINTR) index();
    const von = id => EINTR.find(x => x.id === id);
    const g = gespraech(frage); if (g) return Object.assign({ art:'text' }, g);
    const a = agenda(frage); if (a) return Object.assign({ art: a.verraten ? 'text' : 'agenda' }, a.verraten ? { titel:'Das verrate ich nicht', text:'Was an der Lernzielkontrolle kommt, weiss ich nicht. Übe mit den Trainern im Lernportal. Wenn du unsicher bist, frag deine Lehrperson.' } : a);
    const re = /excel|formel/.test(klein(frage)) ? null : rechnung(frage);
    if (re && von(re.id)) return { art:'treffer', vorsatz:'Ausrechnen musst du selbst. So gehst du vor:', x: von(re.id), weitere: re.weitere.map(von).filter(Boolean) };
    if (!/#/.test(frage) && /\b(M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3}))\b/.test(frage.replace(/\b[IVXLCDM]\b/g, '')) && /\b[IVXLCDM]{2,}\b/.test(frage) && von('r-zahlen')) return { art:'treffer', x: von('r-zahlen'), weitere: [] };
    const s = suche(frage, fach), v = vokabel(frage, fach);
    /* «Wie schreibt man Schmetterling?» */
    if (!v && !(s.length && (s[0].muster || s[0].deckung > .75)) && /\bschreib\w* (man|ich|mann) /.test(klein(frage))) return { art:'treffer', x: von('a-wort'), weitere: von('a-wort').weitere.map(von).filter(Boolean) };
    if (v && v.f.length && (v.richtung === 'de' || !s.length || !s[0].muster)) return Object.assign({ art:'vokabel' }, v);
    if (!s.length) return v ? { art:'nichts', englisch: true } : { art:'nichts' };
    if (!s[0].muster && s[0].best < .6) return { art:'meinst', weitere: s.slice(0, 3).map(r => r.x) };
    const oben = s[0], weitere = oben.x.weitere ? oben.x.weitere.map(von).filter(Boolean) : s.slice(1).filter(r => r.wert >= oben.wert * .35 && !(r.x.trainer && r.x.url === oben.x.url)).slice(0, 3).map(r => r.x);
    return { art:'treffer', x: oben.x, weitere, wert: oben.wert };
  }

  /* ---------------------------------------------------------------- «An Herrn Amro senden» (29.12.2026, Wunsch René)
     Findet der Helfer nichts oder passt die Antwort nicht, kann das Kind die Frage schicken. René liest sie in seiner iPhone-App «Lernportal».
     Geschickt werden nur Frage, Fach und was der Helfer gezeigt hat – kein Name, keine Glückszahl, keine Gerätekennung.
     Empfänger: Google-Skript «Lernportal Live» (google-skript/live.gs, typ «frage»), lesbar nur mit Renés Schlüssel. */
  const DIENST = 'https://script.google.com/macros/s/AKfycbwwBTpi7L1zrtRREM_a5bcRHOPVKGktTxfObvu09NrDnUDfJJWtf8r1phqbAJ6cmMEd/exec';
  const PROBE = !/github\.io$/.test(location.hostname) || navigator.webdriver;   // automatische Prüfung oder Kopie: nichts geht hinaus. Mit ?vorschau wird echt gesendet (René probiert es so aus)
  const PRO_TAG = 5, GEMERKT = 'lp.gefragt';
  const BRIEF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/></svg>';
  const FACH_LANG = f => f ? FACH[f] : '';
  const tagHeute = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function gemerkt(){ try { const g = JSON.parse(localStorage.getItem(GEMERKT) || 'null'); return g && g.tag === tagHeute() && Array.isArray(g.f) ? g.f : []; } catch(x) { return []; } }   // nur auf diesem Gerät, nur für heute
  const schonGesendet = frage => gemerkt().includes(klein(frage));
  /* Darf diese Frage geschickt werden? '' = ja, sonst ein Hinweis fürs Kind */
  function einwand(frage){
    const r = klein(frage);
    if (/\b(fick\w*|fuck\w*|arsch\w*|hurensohn\w*|wichs\w*|nutte\w*|bitch\w*|scheiss\w*|missgeburt\w*|spast\w*|schlampe\w*)\b/.test(r)) return 'Schreib deine Frage bitte freundlich.';
    if (/\b(ich heisse|mein name ist|my name is) (?!auf |in )[a-z]/.test(r)) return 'Schreib deine Frage bitte ohne Namen.';
    if (!/[a-z]{3}/.test(r) || r.length < 6) return 'Schreib deine Frage bitte als ganzen Satz.';
    if (gemerkt().length >= PRO_TAG) return 'Du hast heute schon ' + PRO_TAG + ' Fragen gesendet. Morgen geht es wieder.';
    return '';
  }
  function senden(frage, fach, gezeigt){
    if (PROBE) return new Promise(ok => setTimeout(() => ok(true), 500));
    const abbruch = new AbortController(), uhr = setTimeout(() => abbruch.abort(), 20000);
    return fetch(DIENST, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify({ typ:'frage', v:1, frage: frage.slice(0, 160), fach: FACH_LANG(fach), gezeigt: String(gezeigt || '').slice(0, 60) }), signal: abbruch.signal })
      .then(r => r.json()).then(a => !!(a && a.ok)).catch(() => false).finally(() => clearTimeout(uhr));
  }
  /* Der Platz zum Senden unter einer Antwort: gross, wenn der Helfer nichts fand, sonst eine kleine Zeile */
  function anAmro(frage, gross){
    if (schonGesendet(frage)) return gross ? `<div class="fh-an gross">${GESENDET}</div>` : '';
    return gross
      ? `<div class="fh-an gross"><p><b>Schick deine Frage an Herrn Amro.</b> Er beantwortet sie, sobald es im Unterricht passt. Er sieht nicht, von wem die Frage ist.</p><button class="fh-senden" type="button">${BRIEF}An Herrn Amro senden</button></div>`
      : `<div class="fh-an"><span>Nicht das, was du suchst?</span><button class="fh-senden" type="button">${BRIEF}An Herrn Amro senden</button></div>`;
  }
  const GESENDET = PROBE ? '<p class="fh-da" role="status"><b>Nur zum Testen: Hier wird nichts gesendet.</b> Im echten Lernportal bekommt Herr Amro die Frage.</p>' : '<p class="fh-da" role="status"><b>Gesendet! Herr Amro hat deine Frage bekommen.</b> Er beantwortet sie, sobald es im Unterricht passt. Ist es dringend? Dann frag ihn direkt.</p>';

  /* ---------------------------------------------------------------- Fenster */
  let geladen = null, HG = null;
  function laden(){
    if (geladen) return geladen;
    const da = src => [...document.scripts].some(s => (s.getAttribute('src') || '').split('?')[0] === src.split('?')[0]);
    geladen = Promise.all(I.dateien.filter(d => !da(d)).map(src => new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); }))).then(() => { index(); });
    return geladen;
  }
  function knopf(fach){
    if (!fach) return `<button class="fh-knopf fh-leiste" type="button" data-helfer="" aria-haspopup="dialog" aria-label="Hast du eine Frage? Fragen-Helfer öffnen">${BILD}<b>Hast du eine Frage?</b><small>Schreib sie hier …</small><i>${PFEIL}</i></button>`;
    return `<button class="fh-knopf fh-rund" type="button" data-helfer="${e(fach)}" aria-haspopup="dialog" aria-label="Hast du eine Frage?">${BILD}<span class="fh-wort">Hast du eine Frage?</span></button>`;
  }
  const chips = (liste, art) => liste.map(t => `<button class="fh-chip" type="button" data-${art}="${e(t.id || t)}">${e(t.chip || t.titel || t)}</button>`).join('');
  function start(fach){
    const liste = (I.beispiele[fach] || I.beispiele['']).slice(), k = kommende();
    if (!fach && k.length) liste.push(k.some(t => t.art === 'pruefung') ? 'Wann ist die nächste Prüfung?' : 'Welche Termine kommen?');   // nur fragen, was auch eine Antwort hat
    return `<div class="fh-start"><p class="fh-klein">Zum Beispiel:</p><div class="fh-chips">${chips(liste, 'frage')}</div></div>`;
  }
  const karte = (fach, tag, titel, inhalt, fuss) => `<div class="fh-karte"${fach ? ` data-fach="${fach}"` : ''}>${tag ? `<p class="fh-tag">${tag}</p>` : ''}<h4>${titel}</h4>${inhalt}${fuss ? `<div class="fh-fuss">${fuss}</div>` : ''}</div>`;
  const los = (url, name) => url ? `<a class="fh-los" href="${e(url)}">${e(/(trainer|raum|training|rennen)$/i.test(name) ? 'Zum ' + name : /^Spaziergang/.test(name) ? 'Zum Spaziergang' : name + ' üben')} ${PFEIL}</a>` : '';
  function eintrag(x){
    const tag = x.fach ? e(FACH[x.fach]) + (x.titelTag ? ' · ' + e(x.titelTag) : '') : 'Lernportal';
    const inhalt = `<div class="fh-inhalt${x.bsp ? ' mit-bsp' : ''}${x.lang ? ' u-hilfe' : ''}"><div class="fh-text">${x.text}</div>${x.bsp ? `<div class="fh-bsp erkl-bsp">${x.bsp}</div>` : ''}</div>`;
    const wo = x.quelle ? `<p class="fh-quelle">📖 ${e(x.quelle)}</p>` : '';
    return karte(x.fach, tag, e(x.trainer ? 'Trainer «' + x.titel + '»' : x.titel), inhalt, wo + los(x.url, x.knopf));
  }
  function html(frage, a){
    let t = '';
    if (a.art === 'treffer') t = (a.vorsatz ? `<p class="fh-vorsatz">${e(a.vorsatz)}</p>` : '') + eintrag(a.x);
    else if (a.art === 'text') t = karte('', '', e(a.titel), `<div class="fh-text">${a.text}</div>`, a.sorge ? `<a class="fh-los" href="https://www.147.ch" target="_blank" rel="noopener">147.ch öffnen ${PFEIL}</a>` : '');
    else if (a.art === 'vokabel') t = karte('englisch', 'Englisch · Vokabeln', a.f.length > 1 ? 'Diese Wörter passen' : a.richtung === 'de' ? 'Auf Englisch' : 'Auf Deutsch',
      `<div class="fh-vok">${a.f.map(v => `<p><b>${e(a.richtung === 'de' ? v.x.en : v.x.de)}</b><span>${e(a.richtung === 'de' ? v.x.de : v.x.en)}${v.x.note ? ' · ' + e(v.x.note) : ''}</span></p>`).join('')}</div>`,
      `<p class="fh-quelle">Unit ${e(a.f[0].u)}${a.f[0].g ? ' · ' + e(a.f[0].g) : ''}</p>` + los('tierwoerter.html?unit=' + a.f[0].u, 'Vokabeln Unit ' + a.f[0].u));
    else if (a.art === 'agenda') t = karte('', 'Agenda', e(a.titel), a.liste.length ? `<ul class="fh-agenda">${a.liste.map(({ t, tage }) => { const d = datum(t.datum), f = { weekday:'long', day:'numeric', month:'long' };
        return `<li${t.fach ? ` data-fach="${e(t.fach)}"` : ''}><b>${e(d.toLocaleDateString('de-CH', f))}${t.bis ? ' bis ' + e(datum(t.bis).toLocaleDateString('de-CH', { day:'numeric', month:'long' })) : ''}</b><span>${e(t.was)}</span><em>${tage < 0 ? 'jetzt' : tage === 0 ? 'heute' : tage === 1 ? 'morgen' : 'in ' + tage + ' Tagen'}</em></li>`; }).join('')}</ul>`
      : '<div class="fh-text">Dazu ist im Moment kein Termin eingetragen. Schau in der Agenda auf Schabi nach oder frag deine Lehrperson.</div>');
    else t = karte('', '', 'Dazu finde ich im Lernportal nichts', `<div class="fh-text">${a.englisch ? 'Dieses Wort kommt in den Vokabeln von Unit 1 bis 5 nicht vor. Schau im Wörterbuch nach.' : 'Versuch es mit einem Stichwort, zum Beispiel «dividieren» oder «Adjektiv».'}</div>`);
    if (a.art === 'meinst') return `<p class="fh-frage"><span>${e(frage)}</span></p>` + karte('', '', 'Meinst du vielleicht das?', `<div class="fh-chips">${chips(a.weitere, 'eintrag')}</div>`) + anAmro(frage);
    /* Senden: gross bei «nichts gefunden», klein unter Antworten; nicht bei Gesprächen, Sorgen (dort steht, mit wem man reden kann), Terminen und eigenen Rechnungen.
       Die kleine Zeile liegt bei den anderen Vorschlägen: am Handy ist sie einfach der letzte Knopf in der Reihe (kein Scrollen) */
    const an = a.art === 'nichts' ? anAmro(frage, true) : (a.art === 'treffer' && !a.vorsatz) || a.art === 'vokabel' || (a.art === 'agenda' && !a.liste.length) ? anAmro(frage) : '';
    const mehr = (a.weitere || []).length ? `<div class="fh-mehr"><p class="fh-klein">Oder meinst du das?</p><div class="fh-chips">${chips(a.weitere, 'eintrag')}${an}</div></div>` : an;
    return `<p class="fh-frage"><span>${e(frage)}</span></p>${t}${mehr}`;
  }
  function auf(fach, ausloeser){
    zu();
    HG = document.createElement('div');
    HG.className = 'fh-hg'; HG.dataset.fach = fach || 'mathe';
    HG.innerHTML = `<div class="fh-fenster" role="dialog" aria-modal="true" aria-labelledby="fh-titel" tabindex="-1">
      <div class="fh-kopf"><span class="fh-ico">${BILD}</span><h3 id="fh-titel">Fragen-Helfer${fach ? `<small>${e(FACH[fach])}</small>` : ''}</h3><button class="fh-zu" type="button" aria-label="Schliessen">×</button></div>
      <form class="fh-form" autocomplete="off"><input id="fh-eingabe" type="text" maxlength="120" enterkeyhint="search" autocapitalize="sentences" spellcheck="false" placeholder="Schreib deine Frage …" aria-label="Deine Frage"><button class="fh-ab" type="submit" aria-label="Fragen">${PFEIL}<span>Fragen</span></button></form>
      <div class="fh-antwort" aria-live="polite">${start(fach)}</div>
      <p class="fh-hinweis">Keine echte KI: Ich suche nur in den Erklärungen des Lernportals. Schreib keinen Namen. Gespeichert wird nur, was du an Herrn Amro sendest.</p>
    </div>`;
    document.body.appendChild(HG);
    document.body.classList.add('erkl-offen');
    const hg = HG, feld = hg.querySelector('input'), platz = hg.querySelector('.fh-antwort');
    hg._knopf = ausloeser;
    /* Zu wenig Platz: lieber einen Vorschlag weniger zeigen, als dass das Kind scrollen muss (ist die Antwort ohnehin viel zu lang, bleibt alles stehen) */
    const kuerzen = () => {
      const f = hg.querySelector('.fh-fenster'), zuHoch = () => f.scrollHeight > f.clientHeight, titel = platz.querySelector('.fh-mehr .fh-klein');
      const reihe = [...platz.querySelectorAll('.fh-mehr .fh-chip')].reverse(), weg = [];
      while (zuHoch() && reihe.length) { const c = reihe.shift(); c.hidden = true; weg.push(c); if (!reihe.length && titel) { titel.hidden = true; weg.push(titel); } }
      if (f.scrollHeight - f.clientHeight > 40) weg.forEach(c => { c.hidden = false; });
    };
    const zeige = h => { platz.innerHTML = h; platz.scrollTop = 0; hg.querySelector('.fh-fenster').scrollTop = 0; hg.classList.toggle('mit-antwort', !platz.querySelector('.fh-start')); kuerzen(); };
    let lauf = 0, letzte = '', gezeigt = '';
    const frag = text => {
      const t = String(text).trim(); if (!t) { feld.focus(); return; }
      const nr = ++lauf;
      if (!EINTR) zeige(`<p class="fh-frage"><span>${e(t)}</span></p><p class="fh-klein">Einen Moment …</p>`);
      laden().then(() => { if (hg !== HG || nr !== lauf) return; const a = antworte(t, fach); letzte = t; gezeigt = a.x ? a.x.titel : a.art === 'vokabel' ? 'Vokabel' : ''; zeige(html(t, a)); feld.value = ''; feld.placeholder = 'Noch eine Frage …'; });
      if (!matchMedia('(hover:hover) and (pointer:fine)').matches) feld.blur();   // Tablet/Handy: Tastatur weg, damit man die Antwort sieht
    };
    hg.querySelector('form').addEventListener('submit', ev => { ev.preventDefault(); frag(feld.value); });
    hg.addEventListener('click', ev => {
      if (ev.target === hg || ev.target.closest('.fh-zu')) { zu(); return; }
      const f = ev.target.closest('[data-frage]'); if (f) { frag(f.dataset.frage); return; }
      const s = ev.target.closest('.fh-senden');
      if (s) {
        const ort = s.closest('.fh-an'), frage = letzte, nein = einwand(frage);
        if (nein) { ort.className = 'fh-an gross'; ort.innerHTML = `<p class="fh-nein" role="status"><b>Nicht gesendet.</b> ${e(nein)}</p>`; kuerzen(); return; }
        s.disabled = true; s.lastChild.textContent = 'Wird gesendet …';
        senden(frage, fach, gezeigt).then(ok => {
          if (ok && !PROBE) { try { localStorage.setItem(GEMERKT, JSON.stringify({ tag: tagHeute(), f: gemerkt().concat(klein(frage)) })); } catch(x) {} }
          if (!ort.isConnected) return;
          if (ok) { ort.className = 'fh-an gross'; ort.innerHTML = GESENDET; kuerzen(); return; }
          s.disabled = false; s.lastChild.textContent = 'Nochmals senden';
          if (!ort.querySelector('.fh-nein')) ort.insertAdjacentHTML('afterbegin', '<p class="fh-nein" role="status">Das hat nicht geklappt. Prüfe das Internet und versuch es nochmals.</p>');
          kuerzen();
        });
        return;
      }
      const x = ev.target.closest('[data-eintrag]');
      if (x) { const y = EINTR.find(z => z.id === x.dataset.eintrag); if (y) { gezeigt = y.titel; zeige(`<p class="fh-frage"><span>${e(y.titel)}</span></p>` + eintrag(y) + (letzte ? anAmro(letzte) : '')); } }
    });
    feld.focus();   // direkt schreiben können; am Tablet und Handy geht die Tastatur auf (das Fenster ist oben, die Beispiele bleiben sichtbar)
    laden();
  }
  function zu(){
    if (!HG) return;
    const k = HG._knopf; HG.remove(); HG = null;
    document.body.classList.remove('erkl-offen');
    if (k && document.body.contains(k)) k.focus();
  }
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('.fh-knopf'); if (b) auf(b.dataset.helfer, b); });
  document.addEventListener('keydown', ev => {
    if (!HG) return;
    if (ev.key === 'Escape') { ev.preventDefault(); zu(); return; }
    if (ev.key === 'Tab') {
      const f = [...HG.querySelectorAll('button:not(:disabled), input, a[href]')], i = f.indexOf(document.activeElement);
      if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener('hashchange', zu);

  window.LPHelfer = { knopf, auf, zu, laden, antworte, eintraege: () => { if (!EINTR) index(); return EINTR; } };
})();
