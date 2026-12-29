/* =====================================================================
   Übungsräume PowerPoint, Word und Excel – gemeinsame Teile (29.12.2026)

   - kleine Helfer, Symbole, Menüs, Fragen und Hinweise (Word und Excel; PowerPoint hat eigene, gleich aussehende)
   - ANLEITUNG rechts (alle drei): Etappen, Projekte aus dem Schulalltag, Nachschlagen
   - HILFE (alle drei): führt Schritt für Schritt zum richtigen Knopf. Ein Rahmen leuchtet auf der Stelle, eine
     Sprechblase sagt, was zu tun ist. Sobald das Kind es gemacht hat, kommt von selbst der nächste Schritt.

   Ein Auftrag (in den Dateien …-daten.js):
     { id, text, wie, hilfe:[Schritte], test:H => ja/nein, profi:true, knopf:'Geschafft', werte:[[…]], bsp:'…' }
   Ein Schritt der Hilfe:
     { z:Ziel, t:'Was zu tun ist', bis:H => fertig?, vor:H => noch gültig? (sonst ein Schritt zurück) }
     Ziel: 'start:fett' (Reiter:Knopf – ist der Reiter zu, wird zuerst der Reiter gezeigt), '@datei', '@menue', '@menue:wert',
           '@dialog', '@dialog:CSS', '@seite:laden' oder ein eigenes Ziel des Programms ('text', 'zelle:B3', 'platz:titel' …)
     z und t dürfen auch Funktionen sein (H => …), zum Beispiel für «die nächste leere Zelle».
     zug:[Ziel, Ziel] zeigt eine Hand, die vom ersten zum zweiten Ziel zieht (Markieren, Ausfüllen, Verschieben).
     Ohne «bis» gilt der Schritt als gemacht, sobald das Ziel angetippt (bei Auswahllisten: geändert) wurde.
   ===================================================================== */
window.UR = (function(){
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const neueId = () => Math.random().toString(36).slice(2, 10);
  const klon = o => JSON.parse(JSON.stringify(o));

  /* ---------- Symbole ---------- */
  const sv = (inhalt, extra) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"${extra || ''}>${inhalt}</svg>`;
  const ICON = {
    rueck: sv('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    vor: sv('<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    einfuegen: sv('<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2.5" width="6" height="4" rx="1" fill="#fff"/><path d="M9 11h6M9 15h4"/>'),
    ausschneiden: sv('<circle cx="6.5" cy="17.5" r="2.8"/><circle cx="17.5" cy="17.5" r="2.8"/><path d="M8.5 15.5L18 4M15.5 15.5L6 4"/>'),
    kopieren: sv('<rect x="8" y="8" width="12" height="13" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v11A1.5 1.5 0 0 0 5.5 18H8"/>'),
    aufzaehlung: sv('<circle cx="5" cy="7" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="17" r="1.2" fill="currentColor"/><path d="M9 7h11M9 12h11M9 17h11"/>'),
    links: sv('<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'),
    zentriert: sv('<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'),
    rechts: sv('<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>'),
    block: sv('<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>'),
    fuellen: sv('<path d="M4.5 11.5l7-7 7 7-7 7z"/><path d="M4.5 11.5h14"/><path d="M20.5 14.5s-1.6 2-1.6 3.1a1.6 1.6 0 0 0 3.2 0c0-1.1-1.6-3.1-1.6-3.1z" fill="currentColor"/>'),
    bilder: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 8"/>'),
    piktogramme: sv('<circle cx="7.5" cy="7.5" r="3.5"/><path d="M14 4h6v6h-6zM3.5 20l4-6.5 4 6.5z"/><path d="M17 13.5l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z"/>'),
    tabelle: sv('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14.5h18M9 4v16M15 4v16"/>'),
    herunterladen: sv('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    neu: sv('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M12 11v6M9 14h6"/>'),
    zu: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
    pfeilZurueck: sv('<circle cx="12" cy="12" r="9"/><path d="M13 8l-4 4 4 4M9 12h7"/>'),
    haken: sv('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>'),
    zeig: sv('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>')
  };

  /* ---------- Bausteine fürs Menüband ---------- */
  const gross = (cmd, icon, text, o) => `<button type="button" class="b-gross" data-cmd="${cmd}" data-wo="${o && o.wo || ''}" title="${esc(o && o.titel || String(text).replace(/<[^>]+>/g, ''))}"${o && o.aus ? ' disabled' : ''}>${icon}<span>${text}${o && o.menu ? ' <i class="pfeil">▾</i>' : ''}</span></button>`;
  const klein = (cmd, icon, text, o) => `<button type="button" class="b-klein${o && o.nurIcon ? ' nur-icon' : ''}${o && o.an ? ' an' : ''}" data-cmd="${cmd}" data-wo="${o && o.wo || ''}"${o && o.wert != null ? ` data-wert="${esc(o.wert)}"` : ''} title="${esc(o && o.titel || text)}">${icon}${o && o.nurIcon ? '' : `<span>${text}${o && o.menu ? ' <i class="pfeil">▾</i>' : ''}</span>`}</button>`;
  const gruppe = (name, innen, kl) => `<div class="b-gruppe ${kl || ''}"><div class="b-innen">${innen}</div><div class="b-name">${name}</div></div>`;
  /* Knopf mit Farbstreifen und kleinem Pfeil (Schriftfarbe, Füllfarbe …) */
  const farbknopf = (cmd, icon, titel, farbe, wo) => `<span class="b-farbe" data-wo="${wo}"><button type="button" class="b-klein nur-icon" data-cmd="${cmd}" title="${esc(titel)}">${icon}<i class="farbbalken" style="background:${farbe ? '#' + farbe : 'transparent'}"></i></button><button type="button" class="b-pfeil" data-cmd="${cmd}Menu" title="${esc(titel)} wählen">▾</button></span>`;

  const DESIGNFARBEN = [ { f:'FFFFFF', n:'Weiss' }, { f:'000000', n:'Schwarz' }, { f:'E7E6E6', n:'Hellgrau' }, { f:'44546A', n:'Blaugrau' }, { f:'4472C4', n:'Blau' }, { f:'ED7D31', n:'Orange' }, { f:'A5A5A5', n:'Grau' }, { f:'FFC000', n:'Gold' }, { f:'5B9BD5', n:'Hellblau' }, { f:'70AD47', n:'Grün' } ];
  const HELLE = [ { f:'F2F2F2', n:'Sehr hellgrau' }, { f:'7F7F7F', n:'Mittelgrau' }, { f:'D0CECE', n:'Grau, hell' }, { f:'D6DCE4', n:'Blaugrau, hell' }, { f:'D9E2F3', n:'Blau, hell' }, { f:'FBE5D5', n:'Orange, hell' }, { f:'EDEDED', n:'Grau, sehr hell' }, { f:'FFF2CC', n:'Gelb, hell' }, { f:'DEEBF6', n:'Hellblau, hell' }, { f:'E2EFD9', n:'Grün, hell' } ];
  const STANDARDFARBEN = [ { f:'C00000', n:'Dunkelrot' }, { f:'FF0000', n:'Rot' }, { f:'FFC000', n:'Orange' }, { f:'FFFF00', n:'Gelb' }, { f:'92D050', n:'Hellgrün' }, { f:'00B050', n:'Grün' }, { f:'00B0F0', n:'Hellblau' }, { f:'0070C0', n:'Blau' }, { f:'002060', n:'Dunkelblau' }, { f:'7030A0', n:'Lila' } ];

  /* ---------- Hinweis, Menüs, Fragen ---------- */
  let hinweisUhr = null;
  function hinweis(text, dauer){
    const h = $('#hinweis'); if (!h) return;
    h.textContent = text; h.classList.add('an');
    clearTimeout(hinweisUhr); hinweisUhr = setTimeout(() => h.classList.remove('an'), dauer || 3800);
  }
  function schliesseMenue(){ $$('.pp-menue').forEach(m => m.remove()); }
  function oeffneMenue(anker, html, beiKlick, kl){
    schliesseMenue();
    const m = document.createElement('div');
    m.className = 'pp-menue ' + (kl || '');
    m.innerHTML = html;
    $('#pp').appendChild(m);
    const pp = $('#pp').getBoundingClientRect();
    let x, y;
    if (anker && anker.getBoundingClientRect){ const r = anker.getBoundingClientRect(); x = r.left - pp.left; y = r.bottom - pp.top + 2; }
    else { x = anker.x - pp.left; y = anker.y - pp.top; }
    const mw = m.offsetWidth, mh = m.offsetHeight;
    x = Math.max(4, Math.min(x, pp.width - mw - 4));
    if (y + mh > pp.height - 4) y = Math.max(4, pp.height - mh - 4);
    m.style.left = x + 'px'; m.style.top = y + 'px';
    m.addEventListener('pointerdown', e => { if (!e.target.closest('input')) e.preventDefault(); });
    m.addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b || b.disabled) return; schliesseMenue(); beiKlick(b.dataset.w, b); });
    return m;
  }
  const zeile = (w, text, icon) => `<button type="button" class="m-zeile" data-w="${esc(w)}">${icon || ''}${text}</button>`;
  /* art: 'text' (Automatisch), 'fuell' (Keine Füllung), 'marker' (Keine Farbe, nur Leuchtfarben) */
  function farbMenue(anker, art, beiKlick){
    const knopf = f => `<button type="button" class="m-farbe" data-w="${f.f}" title="${esc(f.n)}" style="background:#${f.f}"></button>`;
    if (art === 'marker'){
      const L = [ { f:'FFFF00', n:'Gelb' }, { f:'00FF00', n:'Hellgrün' }, { f:'00FFFF', n:'Türkis' }, { f:'FF00FF', n:'Rosa' }, { f:'FF0000', n:'Rot' }, { f:'C0C0C0', n:'Grau' } ];
      return oeffneMenue(anker, `<div class="m-farben">${L.map(knopf).join('')}</div>${zeile('ohne', 'Keine Farbe')}`, beiKlick, 'farbmenue');
    }
    return oeffneMenue(anker, (art === 'text' ? '<button type="button" class="m-zeile" data-w="auto"><i class="m-farbe-mini" style="background:#000"></i>Automatisch</button>' : '')
      + `<p class="m-titel">Designfarben</p><div class="m-farben">${DESIGNFARBEN.map(knopf).join('')}${HELLE.map(knopf).join('')}</div>`
      + `<p class="m-titel">Standardfarben</p><div class="m-farben">${STANDARDFARBEN.map(knopf).join('')}</div>`
      + (art === 'fuell' ? zeile('ohne', art === 'fuell' ? 'Keine Füllung' : '') : ''), beiKlick, 'farbmenue');
  }
  function schliesseDialog(){ $$('.pp-dialog-hg').forEach(d => d.remove()); }
  function dialog(titel, innen, kl){
    schliesseDialog();
    const h = document.createElement('div');
    h.className = 'pp-dialog-hg';
    h.innerHTML = `<div class="pp-dialog ${kl || ''}" role="dialog" aria-label="${esc(titel)}"><div class="d-kopf"><b>${esc(titel)}</b><button type="button" class="d-zu" data-d="zu" title="Schliessen">${ICON.zu}</button></div><div class="d-innen">${innen}</div></div>`;
    $('#pp').appendChild(h);
    h.addEventListener('pointerdown', e => { if (e.target === h) schliesseDialog(); });
    $('[data-d="zu"]', h).onclick = schliesseDialog;
    return h;
  }
  function frage(text, ja, nein, beiJa){
    const h = dialog('Bitte bestätigen', `<p class="d-text">${text}</p><div class="d-fuss"><button type="button" class="d-knopf warn" data-d="ja">${esc(ja)}</button><button type="button" class="d-knopf" data-d="nein">${esc(nein)}</button></div>`);
    $('[data-d="ja"]', h).onclick = () => { schliesseDialog(); beiJa(); };
    $('[data-d="nein"]', h).onclick = schliesseDialog;
  }

  /* ---------- Piktogramme (für Word gleich wie in PowerPoint) ---------- */
  const PIKTOGRAMME = [
    { name:'Schule', zeichen:'🏫 🎒 ✏️ 📝 📖 📚 📐 📏 🔬 🔭 💡 💻 🎨 🎵 ⏰ 📅 🧮 🌍 🔔 🧪 🪑 🗑️' },
    { name:'Tiere', zeichen:'🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🦅 🦉 🐴 🐝 🦋 🐌 🐞 🐢 🐍 🐙 🐬 🐳 🦈 🐘 🦒 🦓 🦔' },
    { name:'Natur', zeichen:'🌳 🌲 🌴 🌻 🌷 🍀 🍁 🍂 🌋 🏔️ 🌊 ☀️ 🌙 ⭐ ⛅ 🌧️ ⛈️ ❄️ ☃️ 🌈 🔥 💧' },
    { name:'Essen', zeichen:'🍎 🍌 🍓 🍇 🍉 🍒 🥕 🌽 🍕 🍔 🍟 🌭 🥨 🧀 🍫 🍦 🍰 🧁 🍪 🥐 🍞 🥛' },
    { name:'Sport und Freizeit', zeichen:'⚽ 🏀 🏐 🎾 🏓 🏸 ⛷️ 🏂 🏊 🚴 🛹 🏆 🥇 🎮 🎭 🎸 🎹 🥁 🎤 🎧 🧩 🎲 🎈 🎉' },
    { name:'Reisen und Orte', zeichen:'🚗 🚌 🚂 🚀 ✈️ 🚁 🚢 ⛵ 🚲 🛴 🏠 🏰 🗼 ⛪ 🏟️ 🌉 🎡 ⛺ 🗺️ 🧭 🔦 🥾' },
    { name:'Gefühle und Zeichen', zeichen:'😀 😃 😊 😎 🤔 😮 😢 😡 🥳 👍 👏 🙌 💪 👀 ❤️ 💬 ❓ ❗ ✅ ❌' }
  ];
  let piktoKat = 0;
  function piktoDialog(beiWahl){
    let wahl = null;
    const h = dialog('Piktogramme', `<div class="pk-wrap"><nav class="pk-kat">${PIKTOGRAMME.map((k, i) => `<button type="button" data-k="${i}">${esc(k.name)}</button>`).join('')}</nav><div class="pk-raster"></div></div>
      <div class="d-fuss"><span class="d-leise">Bild antippen, dann «Einfügen».</span><button type="button" class="d-knopf haupt" data-d="ok" disabled>Einfügen</button><button type="button" class="d-knopf" data-d="abbrechen">Abbrechen</button></div>`, 'pikto');
    const raster = $('.pk-raster', h), ok = $('[data-d="ok"]', h);
    const zeichne = () => {
      $$('.pk-kat button', h).forEach(b => b.classList.toggle('an', +b.dataset.k === piktoKat));
      raster.innerHTML = PIKTOGRAMME[piktoKat].zeichen.split(/\s+/).filter(Boolean).map(z => `<button type="button" data-z="${esc(z)}">${esc(z)}</button>`).join('');
      wahl = null; ok.disabled = true;
    };
    $('.pk-kat', h).onclick = e => { const b = e.target.closest('[data-k]'); if (b){ piktoKat = +b.dataset.k; zeichne(); } };
    raster.onclick = e => { const b = e.target.closest('[data-z]'); if (!b) return; $$('button', raster).forEach(x => x.classList.toggle('an', x === b)); wahl = b.dataset.z; ok.disabled = false; };
    raster.ondblclick = e => { const b = e.target.closest('[data-z]'); if (b){ schliesseDialog(); beiWahl(b.dataset.z); } };
    ok.onclick = () => { if (wahl){ schliesseDialog(); beiWahl(wahl); } };
    $('[data-d="abbrechen"]', h).onclick = schliesseDialog;
    zeichne();
  }
  function piktoBild(zeichen){
    const c = document.createElement('canvas'); c.width = c.height = 220;
    const g = c.getContext('2d');
    g.scale(2.2, 2.2); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '84px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.fillText(zeichen, 50, 55);
    return c.toDataURL('image/png');
  }

  /* ---------- Start mit Rettung: Bleibt der Start einmal hängen, kommt beim nächsten Mal eine Rettungsseite ---------- */
  function start(o){
    const MARKE = o.speicher + '.start';
    function rettung(text, erklaerung){
      const pp = $('#pp');
      pp.innerHTML = `<div class="pp-rettung"><h2>${esc(text)}</h2>
        <p>${esc(erklaerung || 'Versuche es nochmals. Wenn es nicht klappt, fängst du neu an – deine alten Sachen sind dann weg.')}</p>
        <div><button type="button" data-r="normal" class="haupt">Nochmals öffnen</button><button type="button" data-r="neu">Neu anfangen</button></div></div>`;
      pp.onclick = e => {
        const b = e.target.closest('[data-r]'); if (!b) return;
        try {
          localStorage.removeItem(MARKE);
          if (b.dataset.r === 'neu') Object.keys(localStorage).filter(k => k === o.speicher || k.startsWith(o.speicher + '.')).forEach(k => localStorage.removeItem(k));
        } catch (x) {}
        location.replace(location.pathname);
      };
    }
    let hing = false;
    try { hing = !!localStorage.getItem(MARKE); localStorage.setItem(MARKE, String(Date.now())); } catch (e) {}
    if (/[?&]neu\b/.test(location.search)) rettung('Möchtest du im Übungsraum neu anfangen?', 'Mit «Neu anfangen» wird alles gelöscht, was du hier gemacht hast.');
    else if (hing) rettung('Der Übungsraum ist beim letzten Öffnen hängen geblieben.');
    else { try { o.los(); } catch (e) { console.error(e); rettung('Der Übungsraum konnte deine Sachen nicht öffnen.'); } }
    /* Gestartet: Marke weg – auch wenn die Seite gleich wieder verlassen wird (sonst käme die Rettungsseite ohne Grund) */
    const weg = () => { try { localStorage.removeItem(MARKE); } catch (e) {} };
    addEventListener('pagehide', weg); setTimeout(weg, 400);
  }

  /* ---------- Datei herunterladen ---------- */
  const dateiName = (t, sonst) => (String(t || '').replace(/[\\/:*?"<>|#%{}~&]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50) || sonst);
  function ladeHerunter(blob, name){
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  /* =====================================================================
     ANLEITUNG + HILFE
     o = { app:'Word', ui, daten:{ ETAPPEN, PROJEKTE, NACHSCHLAGEN }, erledigt:() => Set, helfer:() => H, speichern,
           ziel:z => Element|Rechteck|null, reiter:() => offener Reiter, dokument:id => wechseln, neuBeginnen:id,
           groesse:() => nach dem Ein-/Ausblenden, knopf:(auftrag) => true/false, vorbereiten:z => …,
           check:{ kurz, titel, pruefungen:() => [{ ok, t, f }], tipps:[…] } }
     ===================================================================== */
  function anleitung(o){
    const ui = o.ui, D = o.daten, PROJ = D.PROJEKTE || [];
    const E = D.ETAPPEN;
    const erl = () => o.erledigt();
    const projekt = () => PROJ.find(p => p.id === ui.projekt) || null;
    const schluessel = (wo, a) => (wo.auftraege === undefined ? '' : (PROJ.includes(wo) ? 'p-' : '')) + wo.id + '.' + a.id;
    const grund = x => x.auftraege.filter(a => !a.profi);
    const fertigIst = x => grund(x).every(a => erl().has(schluessel(x, a)));
    const anzahlFertig = x => x.auftraege.filter(a => erl().has(schluessel(x, a))).length;
    /* Der Bereich, dessen Aufträge gerade gelten */
    const bereich = () => ui.ansicht === 'projekte' ? projekt() : (ui.etappe < E.length ? E[ui.etappe] : null);
    function fokusVon(x){
      if (!x) return null;
      const offen = x.auftraege.find(a => !a.profi && !erl().has(schluessel(x, a))) || x.auftraege.find(a => !erl().has(schluessel(x, a)));
      return (ui.auftrag && x.auftraege.find(a => a.id === ui.auftrag)) || offen || null;
    }

    /* ---------- Zeichnen ---------- */
    function zeichne(){
      const a = $('#anleitung');
      $('#pp').classList.toggle('anl-zu', !ui.anleitung);
      dokName();
      if (!ui.anleitung){ a.innerHTML = ''; o.groesse(); return; }
      const alt = $('.anl-inhalt', a), oben = alt && a.dataset.seite === seiteSchluessel() ? alt.scrollTop : 0;
      let innen, nav = '';
      if (ui.ansicht === 'nachschlagen') innen = nachschlagenHTML();
      else if (ui.ansicht === 'projekte') innen = projekt() ? projektHTML(projekt()) : projekteHTML();
      else {
        nav = `<nav class="anl-etappen">${E.map((et, i) => `<button type="button" class="anl-pille${i === ui.etappe ? ' an' : ''}${fertigIst(et) ? ' fertig' : ''}" data-anl="etappe" data-nr="${i}" title="${esc(et.titel)}">${fertigIst(et) ? '✓' : i + 1}</button>`).join('')}<button type="button" class="anl-pille check${ui.etappe >= E.length ? ' an' : ''}" data-anl="etappe" data-nr="${E.length}" title="${esc(o.check.kurz)}">★</button></nav>`;
        innen = ui.etappe >= E.length ? checkHTML() : etappeHTML(E[ui.etappe]);
      }
      const r = (w, t, kl) => `<button type="button" data-anl="ansicht" data-w="${w}" class="${ui.ansicht === w ? 'an' : ''} ${kl || ''}">${t}</button>`;
      a.innerHTML = `<div class="anl-kopf"><div class="anl-umschalt">${r('auftraege', 'Etappen')}${r('projekte', 'Projekte')}${r('nachschlagen', 'Nachschlagen', 'lang')}</div><button type="button" class="anl-zu" data-anl="zu" title="Anleitung ausblenden">${ICON.zu}</button></div>
        ${nav}<div class="anl-inhalt">${innen}</div><div class="anl-banner" id="anl-banner"></div><div class="anl-lob" id="anl-lob"></div>`;
      a.dataset.seite = seiteSchluessel();
      const i = $('.anl-inhalt', a), f = $('.anl-a.fokus', a);
      i.scrollTop = oben;
      if (f){ const fr = f.getBoundingClientRect(), ir = i.getBoundingClientRect(); if (fr.bottom > ir.bottom) i.scrollTop += Math.min(fr.bottom - ir.bottom + 6, fr.top - ir.top); else if (fr.top < ir.top) i.scrollTop -= ir.top - fr.top + 6; }
    }
    const seiteSchluessel = () => ui.ansicht + '|' + (ui.ansicht === 'projekte' ? ui.projekt || '' : ui.etappe);
    function dokName(){
      const d = $('#dokname'); if (!d) return;
      const p = PROJ.find(x => x.id === ui.dok);
      d.innerHTML = p ? `Projekt: <b>${esc(p.titel)}</b>` : '';
    }
    function auftragHTML(x, a, fokus){
      const ok = erl().has(schluessel(x, a)), f = a === fokus;
      const werte = a.werte ? `<table class="anl-werte">${a.werte.map((z, i) => `<tr>${z.map(w => a.werteKopf !== false && i === 0 ? `<th>${esc(w)}</th>` : `<td>${esc(w)}</td>`).join('')}</tr>`).join('')}</table>` : '';
      return `<li class="anl-a${ok ? ' ok' : ''}${f ? ' fokus' : ''}${a.profi ? ' profi' : ''}" data-anl="auftrag" data-id="${a.id}">
        <span class="anl-mark">${ok ? ICON.haken : a.profi ? '⭐' : ''}</span><div class="anl-text"><b>${esc(a.text)}</b>
        ${f ? `<p>${esc(a.wie)}</p>${a.bsp ? `<p class="anl-bsp">${esc(a.bsp)}</p>` : ''}${werte}${!ok && ui.fehlt && ui.fehlt.s === schluessel(x, a) ? `<p class="anl-fehlt"><b>Das fehlt noch:</b> ${esc(ui.fehlt.t)}</p>` : ''}<div class="anl-knoepfe">${a.hilfe || a.knopf ? '<button type="button" class="hilfe" data-anl="hilfe"><i>?</i>Hilfe</button>' : ''}${a.knopf && !ok ? `<button type="button" class="haupt" data-anl="knopf" data-id="${a.id}">${esc(a.knopf)}</button>` : ''}</div>` : ''}</div></li>`;
    }
    function listenHTML(x){
      const fokus = fokusVon(x), g = grund(x), p = x.auftraege.filter(a => a.profi);
      return `<ol class="anl-liste">${g.map(a => auftragHTML(x, a, fokus)).join('')}</ol>
        ${p.length ? `<p class="anl-profi-titel">⭐ Für Profis</p><ol class="anl-liste">${p.map(a => auftragHTML(x, a, fokus)).join('')}</ol>` : ''}`;
    }
    function etappeHTML(et){
      const i = E.indexOf(et);
      return `<h3><small>Etappe ${i + 1} von ${E.length}</small>${esc(et.titel)}</h3>${et.ein ? `<p class="anl-ein">${esc(et.ein)}</p>` : ''}
        ${listenHTML(et)}
        ${et.tipp ? `<p class="anl-tipp">💡 ${esc(et.tipp)}</p>` : ''}
        <div class="anl-fuss">${i > 0 ? `<button type="button" data-anl="etappe" data-nr="${i - 1}">‹ Zurück</button>` : '<span></span>'}<button type="button" data-anl="etappe" data-nr="${i + 1}">${i + 1 < E.length ? 'Weiter ›' : 'Check ›'}</button></div>`;
    }
    function projekteHTML(){
      return `<h3><small>Für die Schule und den Alltag</small>Projekte</h3>
        <p class="anl-ein">${esc(o.dingText || `Jedes Projekt hat ein eigenes ${o.ding}.`)} Du kannst jederzeit aufhören und später weiterarbeiten.</p>
        <div class="anl-projekte">${PROJ.map(p => { const n = anzahlFertig(p), f = fertigIst(p); return `<button type="button" class="anl-projekt${f ? ' fertig' : n ? ' offen' : ''}" data-anl="projekt" data-id="${p.id}"><span class="ic">${p.icon}</span><b>${esc(p.titel)}</b><span class="st">${f ? '✓ ' : ''}${n}/${p.auftraege.length}</span><small>${esc(p.kurz)}</small></button>`; }).join('')}</div>`;
    }
    function projektHTML(p){
      const n = anzahlFertig(p);
      return `<button type="button" class="anl-alle" data-anl="projekte">‹ Alle Projekte</button>
        <h3>${p.icon} ${esc(p.titel)}</h3><div class="anl-balken" title="${n} von ${p.auftraege.length} erledigt"><i style="width:${n / p.auftraege.length * 100}%"></i></div>
        <p class="anl-ein">${esc(p.text)}</p>
        ${listenHTML(p)}
        ${p.ideen ? `<div class="anl-tipp">💡 Schon fertig? Ideen zum Weiterarbeiten:<ul class="anl-ideen">${p.ideen.map(z => `<li>${esc(z)}</li>`).join('')}</ul></div>` : ''}
        <div class="anl-fuss"><button type="button" data-anl="nochmals">Neu beginnen</button><button type="button" data-anl="laden">Herunterladen</button></div>`;
    }
    function checkHTML(){
      const r = o.check.pruefungen(), ok = r.filter(x => x.ok).length;
      const tipps = o.check.tipps || [], tipp = tipps[(ui.tippNr || 0) % (tipps.length || 1)];
      return `<h3><small>${esc(o.check.kurz)}</small>${esc(o.check.titel)}</h3>
        <p class="anl-check-stand">${ok} von ${r.length} Punkten erfüllt</p>
        <ul class="anl-check">${r.map(x => `<li class="${x.ok ? 'ok' : 'nein'}"><span class="anl-mark">${x.ok ? ICON.haken : '!'}</span><div><b>${esc(x.t)}</b>${x.ok ? '' : `<p>${esc(x.f)}</p>`}</div></li>`).join('')}</ul>
        ${tipp ? `<p class="anl-tipp">💡 ${esc(tipp)} <button type="button" class="anl-link" data-anl="tipp">Nächster Tipp</button></p>` : ''}
        <p class="anl-tipp">🎒 Weiter geht's mit den <button type="button" class="anl-link" data-anl="projekte">Projekten für die Schule</button>.</p>
        <div class="anl-fuss"><button type="button" data-anl="etappe" data-nr="${E.length - 1}">‹ Zurück</button><span></span></div>`;
    }
    function nachschlagenHTML(){
      return `<h3><small>So geht es im echten ${esc(o.app)}</small>Nachschlagen</h3>` + D.NACHSCHLAGEN.map((g, gi) => `<details class="anl-ns"${ui.nsOffen === g.gruppe ? ' open' : ''} data-g="${esc(g.gruppe)}"><summary>${esc(g.gruppe)}</summary><ul>${g.eintraege.map((e, ei) => `<li><b>${esc(e.t)}</b><p>${esc(e.w)}</p>${e.wo || e.hilfe ? `<button type="button" class="anl-link" data-anl="zeig" data-nr="${gi}.${ei}">Zeig mir wo</button>` : ''}</li>`).join('')}</ul></details>`).join('');
    }

    /* ---------- Klicks in der Anleitung ---------- */
    function klick(e){
      const b = e.target.closest('[data-anl]'); if (!b) return;
      const w = b.dataset.anl;
      if (w === 'etappe'){ beendeTour(); ui.etappe = +b.dataset.nr; ui.auftrag = null; ui.ansicht = 'auftraege'; dokWechsel(); zeichne(); o.speichern(); }
      else if (w === 'auftrag'){ if (e.target.closest('button')) return; beendeTour(); ui.auftrag = b.dataset.id; zeichne(); }
      else if (w === 'hilfe') hilfe();
      else if (w === 'zeig'){ const [gi, ei] = b.dataset.nr.split('.').map(Number), x = D.NACHSCHLAGEN[gi].eintraege[ei]; starteTour(x.hilfe || [{ z:x.wo, t:x.w }], null); }
      else if (w === 'knopf'){ const x = bereich(), a = x && x.auftraege.find(z => z.id === b.dataset.id); if (!a) return;
        const grundNein = o.knopf ? o.knopf(x, a) : true;                    // true = in Ordnung, sonst ein Satz, was noch fehlt
        if (grundNein === true){ ui.fehlt = null; erl().add(schluessel(x, a)); gemeldet([{ x, a }], false); }
        else { beendeTour(); ui.auftrag = a.id; ui.fehlt = { s:schluessel(x, a), t:String(grundNein) }; zeichne(); }
      }
      else if (w === 'ansicht'){ beendeTour(); ui.ansicht = b.dataset.w; ui.auftrag = null; if (ui.ansicht !== 'nachschlagen') dokWechsel(); zeichne(); o.speichern(); }
      else if (w === 'projekte'){ beendeTour(); ui.ansicht = 'projekte'; ui.projekt = null; ui.auftrag = null; zeichne(); o.speichern(); }
      else if (w === 'projekt'){ ui.ansicht = 'projekte'; ui.projekt = b.dataset.id; ui.auftrag = null; dokWechsel(); zeichne(); o.speichern(); }
      else if (w === 'nochmals'){ const p = projekt(); frage(`Möchtest du «${esc(p.titel)}» wirklich neu beginnen? Was du in diesem Projekt gemacht hast, ist dann weg.`, 'Ja, neu beginnen', 'Abbrechen', () => { p.auftraege.forEach(a => erl().delete(schluessel(p, a))); ui.auftrag = null; o.neuBeginnen(p.id); zeichne(); o.speichern(); }); }
      else if (w === 'laden') o.herunterladen();
      else if (w === 'zu'){ ui.anleitung = false; zeichne(); o.groesse(); o.speichern(); }
      else if (w === 'auf'){ ui.anleitung = true; zeichne(); o.groesse(); o.speichern(); }
      else if (w === 'tipp'){ ui.tippNr = (ui.tippNr || 0) + 1; zeichne(); }
    }
    /* Etappen und jedes Projekt haben ein eigenes Dokument */
    function dokWechsel(){
      const soll = ui.ansicht === 'projekte' ? (projekt() ? projekt().id : ui.dok) : 'kurs';
      if (soll !== ui.dok) o.dokument(soll);
    }

    /* ---------- Prüfen: Aufträge haken sich von selbst ab ---------- */
    let uhr = null;
    function spaeterPruefen(ms){ clearTimeout(uhr); uhr = setTimeout(pruefe, ms || 250); }
    function pruefe(){
      const H = o.helfer(), neu = [];
      const bereiche = ui.dok === 'kurs' ? E : PROJ.filter(p => p.id === ui.dok);
      bereiche.forEach(x => x.auftraege.forEach(a => {
        if (!a.test || erl().has(schluessel(x, a))) return;
        let ok = false;
        try { ok = !!a.test(H); } catch (e) {}
        if (ok){ erl().add(schluessel(x, a)); neu.push({ x, a }); }
      }));
      if (neu.length) gemeldet(neu, true);
      else if (ui.ansicht === 'auftraege' && ui.etappe >= E.length){ const i = $('#anleitung .anl-inhalt'); if (i) i.innerHTML = checkHTML(); }
    }
    function gemeldet(neu){
      const x = bereich();
      const warFertig = x && grund(x).every(a => erl().has(schluessel(x, a)) && !neu.some(n => n.x === x && n.a === a));
      ui.auftrag = null;
      o.speichern(); zeichne();
      const n = neu[neu.length - 1];
      if (x && !warFertig && fertigIst(x) && neu.some(m => m.x === x)) feiere(x);
      else lob(n.a.profi ? '⭐ Profi-Auftrag geschafft!' : 'Super, erledigt!');
    }
    function lob(text){ const l = $('#anl-lob'); if (!l) return; l.textContent = text; l.classList.remove('an'); void l.offsetWidth; l.classList.add('an'); }
    function feiere(x){
      const b = $('#anl-banner'); if (!b) return;
      const profiOffen = x.auftraege.some(a => a.profi && !erl().has(schluessel(x, a)));
      if (PROJ.includes(x)){
        b.innerHTML = `<b>🎉 Projekt geschafft!</b><span>${profiOffen ? 'Es gibt noch ⭐ Profi-Aufträge. Oder:' : 'Du kannst es herunterladen:'}</span><div class="anl-knoepfe"><button type="button" data-anl="laden">Herunterladen</button><button type="button" data-anl="projekte">Nächstes Projekt ›</button></div>`;
      } else {
        const naechste = E[E.indexOf(x) + 1];
        b.innerHTML = `<b>🎉 Etappe geschafft!</b><span>${profiOffen ? 'Willst du noch einen ⭐ Profi-Auftrag? Oder weiter:' : 'Weiter geht\'s:'}</span><button type="button" data-anl="etappe" data-nr="${naechste ? E.indexOf(naechste) : E.length}">${naechste ? esc(naechste.titel) : esc(o.check.kurz)} ›</button>`;
      }
      b.classList.add('an');
    }

    /* =====================================================================
       HILFE: Schritt für Schritt
       ===================================================================== */
    const tour = { an:false, i:0, s:[], key:null, auftrag:null, uhr:null, ende:0, gescrollt:'', warErledigt:false };
    function hilfe(){
      const x = bereich(), a = fokusVon(x);
      if (!ui.anleitung && innerWidth > 980){ ui.anleitung = true; zeichne(); o.groesse(); }
      if (ui.ansicht === 'nachschlagen'){ hinweis('Tippe rechts auf ein Thema und dann auf «Zeig mir wo».', 5000); return; }
      if (ui.ansicht === 'projekte' && !x){ hinweis('Wähle zuerst rechts ein Projekt aus.', 4500); return; }
      if (!x){ hinweis('Hier siehst du, ob alles gut ist. Bei einem «!» steht, was du noch ändern kannst.', 5500); return; }
      if (!a){ hinweis(PROJ.includes(x) ? 'Hier ist alles erledigt. Super!' : 'Diese Etappe ist erledigt. Tippe rechts auf «Weiter ›».', 4500); return; }
      if (!a.hilfe && !a.knopf){ hinweis(a.wie, 8000); return; }
      /* Aufträge mit eigenem Knopf («Geprüft»): am Schluss den Knopf zeigen */
      const ende = a.knopf && !erl().has(schluessel(x, a)) ? [{ z:'@knopf', t:(a.hilfe ? 'Fertig? ' : a.wie + ' ') + `Dann tippe hier auf «${a.knopf}».` }] : [];
      starteTour((a.hilfe || []).concat(ende), a, schluessel(x, a));
    }
    function starteTour(schritte, a, key){
      beendeTour();
      schliesseMenue(); schliesseDialog();
      const datei = $('.pp-datei'); if (datei && !/^@(datei|seite)/.test(typeof schritte[0].z === 'string' ? schritte[0].z : '')) o.dateiZu && o.dateiZu();
      Object.assign(tour, { an:true, i:0, s:schritte, key:key || null, auftrag:a, ende:0, gescrollt:'', warErledigt:key ? erl().has(key) : false });
      $('#pp').classList.add('tour-an');
      o.groesse();
      tick();
      tour.uhr = setInterval(tick, 130);
    }
    function beendeTour(){
      if (!tour.an) return;
      tour.an = false; clearInterval(tour.uhr);
      $$('.ur-licht, .ur-blase, .ur-hand').forEach(n => n.remove());
      $('#pp').classList.remove('tour-an');
      o.groesse();
    }
    const menueOffen = () => !!$('.pp-menue'), dialogOffen = () => !!$('.pp-dialog-hg'), dateiOffen = () => !!$('.pp-datei');
    /* Schritt mit eingesetzten Funktionen */
    const fest = (s, H) => s && (typeof s.z === 'function' || typeof s.t === 'function' || typeof s.zug === 'function') ? Object.assign({}, s, { z:typeof s.z === 'function' ? s.z(H) : s.z, t:typeof s.t === 'function' ? s.t(H) : s.t, zug:typeof s.zug === 'function' ? s.zug(H) : s.zug }) : s;
    function vorGilt(s, H){
      if (s.vor) return !!s.vor(H);
      const z = typeof s.z === 'string' ? s.z : '';
      if (/^@menue/.test(z)) return menueOffen();
      if (/^@dialog/.test(z)) return dialogOffen();
      if (/^@seite/.test(z)) return dateiOffen();
      return true;
    }
    /* Ziel eines Schritts: { el | rect, text?, tab? } */
    function zielVon(s){
      const z = s.z;
      if (!z) return {};
      if (z === '@datei') return { el:$('.pp-reiter[data-reiter="datei"]') };
      if (z === '@rueck') return { el:$('[data-cmd="rueckgaengig"]') };
      if (z === '@knopf') return { el:$('#anleitung [data-anl="knopf"]') };
      if (z === '@menue') return { el:$('.pp-menue') };
      if (z.startsWith('@menue:')) return { el:$(`.pp-menue [data-w="${z.slice(7)}"]`) || $('.pp-menue') };
      if (z === '@dialog') return { el:$('.pp-dialog') };
      if (z.startsWith('@dialog:')) return { el:$('.pp-dialog ' + z.slice(8)) || $('.pp-dialog') };
      if (z.startsWith('@seite:')) return { el:$(`.pp-datei .dd-inhalt [data-dd="${z.slice(7)}"]`) || $(`.pp-datei [data-dd="${z.slice(7)}"]`) };
      const m = z.match(/^([a-z]+):([A-Za-z]+)$/), tab = m && $(`.pp-reiter[data-reiter="${m[1]}"]`);
      if (tab){
        if (dateiOffen()) return { el:$('.pp-datei [data-dd="zurueck"]'), text:'Tippe zuerst auf «Zurück».', tab:true };
        if (o.reiter() !== m[1]) return { el:tab, text:`Tippe zuerst oben auf «${tab.textContent}».`, tab:true };
        return { el:(/Menu$/.test(m[2]) && $(`#band [data-cmd="${m[2]}"]`)) || $(`#band [data-wo="${z}"]`) || $(`#band [data-cmd="${m[2]}"]`) };
      }
      const r = o.ziel(z);
      return !r ? {} : r.nodeType ? { el:r } : { rect:r };
    }
    let aktZiel = null, aktRect = null;
    function tick(){
      if (!tour.an) return;
      const H = o.helfer();
      if (tour.key && !tour.warErledigt && erl().has(tour.key)) return erfolg();
      let n = 0;
      while (n++ < 90){
        const s = tour.s[tour.i];
        if (!s) break;
        let fertig = false;
        if (s.bis){ try { fertig = !!s.bis(H); } catch (e) {} }
        if (fertig){ tour.i++; continue; }
        if (tour.i > 0 && !vorGilt(s, H)){ tour.i--; continue; }
        break;
      }
      let s = fest(tour.s[tour.i], H);
      if (s && o.hindernis){ const h = o.hindernis(s.z); if (h) s = Object.assign({}, h, { bis:null, hindernis:true }); }      // zum Beispiel ein Diagramm über der Zelle
      tour.jetzt = s;
      if (!s){
        $$('.ur-licht, .ur-hand').forEach(n => n.remove());
        if (tour.key && !tour.ende && !tour.warErledigt && Date.now() - letzteTaste > 1200){ pruefe(); if (erl().has(tour.key)) return erfolg(); }
        if (!tour.ende) tour.ende = Date.now();
        if (!tour.key || tour.warErledigt) return erfolg();
        if (Date.now() - tour.ende > 900){ pruefe(); return erl().has(tour.key) ? erfolg() : nichtGanz(); }
        return;
      }
      tour.ende = 0;
      $('#pp').classList.toggle('tour-an', s.z !== '@knopf');
      const Z = zielVon(s);
      aktZiel = Z.el || null; aktRect = Z.rect || null;
      if (tour.gescrollt !== tour.i + '|' + s.z + (Z.tab ? 't' : '')){
        tour.gescrollt = tour.i + '|' + s.z + (Z.tab ? 't' : '');
        if (!Z.tab && o.vorbereiten) o.vorbereiten(s.z, s);
        if (Z.el) Z.el.scrollIntoView({ block:'nearest', inline:'nearest' });
      }
      zeige(Z, Z.text || s.t, s);
    }
    function blase(kl, innen){
      let b = $('.ur-blase');
      if (!b){
        b = document.createElement('div'); b.setAttribute('role', 'status');
        b.addEventListener('mousedown', e => e.preventDefault());        // Schreibmarke bleibt, wo sie ist
        b.addEventListener('click', e => { const k = e.target.closest('[data-t]'); if (!k) return; e.stopPropagation(); if (k.dataset.t === 'zu') beendeTour(); else if (k.dataset.t === 'weiter'){ tour.i++; tick(); } else if (k.dataset.t === 'nochmals') starteTour(tour.s, tour.auftrag, tour.key); });
        $('#pp').appendChild(b);
      }
      b.className = 'ur-blase ' + (kl || '');
      if (b.dataset.h !== innen){ b.dataset.h = innen; b.innerHTML = innen; }
      return b;
    }
    function zeige(Z, text, s){
      const pp = $('#pp').getBoundingClientRect();
      const q = Z.el ? Z.el.getBoundingClientRect() : Z.rect || null;
      let r = q && q.width > 0 ? { l:q.left - pp.left, t:q.top - pp.top, w:q.width, h:q.height } : null;
      if (r){ const l = Math.max(2, r.l), t = Math.max(2, r.t), re = Math.min(pp.width - 2, r.l + r.w), un = Math.min(pp.height - 2, r.t + r.h); r = re - l > 4 && un - t > 4 ? { l, t, w:re - l, h:un - t } : null; }
      const b = blase('', `<small>Schritt ${tour.i + 1} von ${tour.s.length}</small><p>${esc(text)}</p><div>${s.weiter ? '<button type="button" class="haupt" data-t="weiter">Weiter ›</button>' : ''}<button type="button" data-t="zu">Hilfe schliessen</button></div>`);
      let li = $('.ur-licht');
      if (!r){ if (li) li.remove(); }
      else {
        if (!li){ li = document.createElement('div'); $('#pp').appendChild(li); }
        const gross = r.w * r.h > pp.width * pp.height * 0.2;
        li.className = 'ur-licht' + (gross || s.hell || s.zug ? ' gross' : '');
        const p = gross ? 0 : 4;
        li.style.cssText = `left:${r.l - p}px;top:${r.t - p}px;width:${r.w + 2 * p}px;height:${r.h + 2 * p}px`;
      }
      const zugPunkte = hand(s, pp, Z.tab);
      const bw = b.offsetWidth, bh = b.offsetHeight, W = pp.width, Ho = pp.height, a = 16;
      let x, y, kl = '';
      const klemm = (v, max) => Math.max(8, Math.min(v, max));
      if (!r){ x = (W - bw) / 2; y = Ho - bh - 40; }
      else {
        const mx = r.l + r.w / 2, my = r.t + r.h / 2;
        /* Grosse Fläche (Blatt, Folie, Tabelle): Die Blase darf nichts verdecken, was man antippen muss.
           Zuerst in die Anleitung (aber nicht über den aktuellen Auftrag), sonst über das Menüband, sonst unten hinein */
        if (r.w * r.h > W * Ho * 0.2 && r.h > bh + 40 && !(Z.el && Z.el.closest('.pp-dialog, .pp-menue'))){
          const an = $('#anleitung').getBoundingClientRect(), fo = $('#anleitung .anl-a.fokus'), fr = fo && fo.getBoundingClientRect(), al = an.left - pp.left, frei = yy => !fr || yy + bh < fr.top - pp.top || yy > fr.bottom - pp.top;
          const u = Ho - bh - 32, o1 = an.top - pp.top + 4;
          if (an.width > 100 && innerWidth > 980 && (frei(u) || frei(o1))){ x = al + (an.width - bw) / 2; y = frei(u) ? u : o1; kl = ''; if (x + bw > W - 4) x = W - bw - 4; }
          else if (r.t > bh * 0.8){ x = klemm(r.l + r.w - bw, W - bw - 8); y = Math.max(4, r.t - bh - 6); }
          else { x = klemm(mx - bw / 2, W - bw - 8); y = klemm(r.t + r.h - bh - 12, Ho - bh - 8); }
        }
        else if (r.t + r.h + a + bh < Ho - 6){ kl = 'unten'; x = klemm(mx - bw / 2, W - bw - 8); y = r.t + r.h + a; }
        else if (r.l + r.w + a + bw < W - 6){ kl = 'rechts'; x = r.l + r.w + a; y = klemm(my - bh / 2, Ho - bh - 8); }
        else if (r.l - a - bw > 6){ kl = 'links'; x = r.l - a - bw; y = klemm(my - bh / 2, Ho - bh - 8); }
        else if (r.t - a - bh > 6){ kl = 'oben'; x = klemm(mx - bw / 2, W - bw - 8); y = r.t - a - bh; }
        else { x = klemm(r.l + r.w - bw - 14, W - bw - 8); y = klemm(r.t + r.h - bh - 14, Ho - bh - 8); }
        b.style.setProperty('--px', Math.max(20, Math.min(bw - 20, mx - x)) + 'px');
        b.style.setProperty('--py', Math.max(18, Math.min(bh - 18, my - y)) + 'px');
      }
      /* Offenes Menü nicht verdecken */
      const m = $('.pp-menue');
      if (m && !(Z.el && m.contains(Z.el))){
        const q = m.getBoundingClientRect(), ml = q.left - pp.left, mo = q.top - pp.top; kl = '';
        x = ml > bw + 20 ? 10 : W - bw - 10; y = mo + q.height + bh + 14 < Ho && mo < 200 ? Ho - bh - 14 : ml > bw + 20 || ml + q.width < W - bw - 20 ? Ho - bh - 14 : 8;
      }
      /* Beim Ziehen dürfen Anfang und Ende nie unter der Blase liegen */
      if (zugPunkte){
        const frei = (x, y) => zugPunkte.every(p => p.x < x - 14 || p.x > x + bw + 14 || p.y < y - 14 || p.y > y + bh + 14);
        if (!frei(x, y)){ const an = $('#anleitung').getBoundingClientRect(), o1 = [an.left - pp.left + (an.width - bw) / 2, Ho - bh - 32], L = [[8, Ho - bh - 40], [W - bw - 8, Ho - bh - 40], [8, 60], [W - bw - 8, 60], [(W - bw) / 2, 4]]; if (an.width > 100 && innerWidth > 980) L.unshift([Math.min(o1[0], W - bw - 4), o1[1]]); const g = L.find(q => frei(...q)); if (g){ [x, y] = g; kl = ''; } }
      }
      b.classList.remove('unten', 'oben', 'links', 'rechts'); if (kl) b.classList.add(kl);
      b.style.left = x + 'px'; b.style.top = y + 'px';
    }
    /* Hand, die zeigt, wie man zieht */
    const HAND = '<svg viewBox="0 0 24 30" width="30" height="38"><path d="M8 3.6a2 2 0 0 1 4 0V13l1-.1a1.9 1.9 0 0 1 3.4.6 1.9 1.9 0 0 1 3.1 1.2 1.8 1.8 0 0 1 2.7 1.6V21c0 4.300-2.800 7.500-7.200 7.500-3.400 0-5.300-1.400-6.900-4L3.600 18.400c-.9-1.500 1-3.100 2.400-1.900L8 18.400z" fill="#fff" stroke="#1b2433" stroke-width="1.700" stroke-linejoin="round"/></svg>';
    function hand(s, pp, tab){
      let h = $('.ur-hand'); const r = z => { const q = zielVon({ z }), k = q.el ? q.el.getBoundingClientRect() : q.rect; return k && k.width ? { x:k.left + k.width / 2 - pp.left, y:k.top + k.height / 2 - pp.top } : null; };
      const a = s.zug && !tab && !zieht ? r(s.zug[0]) : null, b = a && r(s.zug[1]);
      if (!a || !b){ if (h) h.remove(); return null; }
      if (!h){ h = document.createElement('div'); h.className = 'ur-hand'; h.innerHTML = HAND; $('#pp').appendChild(h); }
      const css = `left:${Math.round(a.x)}px;top:${Math.round(a.y)}px;--dx:${Math.round(b.x - a.x)}px;--dy:${Math.round(b.y - a.y)}px`; if (h.dataset.c !== css){ h.dataset.c = css; h.style.cssText = css; }
      return [a, b];
    }
    let zieht = false, letzteTaste = 0;
    document.addEventListener('keydown', () => { letzteTaste = Date.now(); }, true);
    document.addEventListener('pointerdown', () => { zieht = true; }, true); ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { zieht = false; }, true));
    function mitte(b){ const pp = $('#pp').getBoundingClientRect(); b.style.left = (pp.width - b.offsetWidth) / 2 + 'px'; b.style.top = Math.max(90, pp.height - b.offsetHeight - 60) + 'px'; }
    function erfolg(){
      clearInterval(tour.uhr); $$('.ur-licht, .ur-hand').forEach(n => n.remove());
      mitte(blase('fertig', '<small>Geschafft</small><p>👍 Genau so geht das!</p><div></div>'));
      const jetzt = tour.s; setTimeout(() => { if (tour.an && tour.s === jetzt && $('.ur-blase.fertig')) beendeTour(); }, 1500);
    }
    function nichtGanz(){
      clearInterval(tour.uhr); $$('.ur-licht, .ur-hand').forEach(n => n.remove());
      mitte(blase('', `<small>Fast!</small><p>Der Auftrag ist noch nicht ganz erledigt: ${esc(tour.auftrag ? tour.auftrag.text : '')}</p><div><button type="button" class="haupt" data-t="nochmals">Nochmals zeigen</button><button type="button" data-t="zu">Hilfe schliessen</button></div>`));
      /* Klappt es danach doch noch: Blase von selbst weg */
      tour.uhr = setInterval(() => { if (tour.key && erl().has(tour.key)) erfolg(); }, 300);
    }
    /* Angetippt? Dann nächster Schritt (für Schritte ohne eigene Prüfung) */
    function getippt(e){
      if (!tour.an) return;
      const s = tour.jetzt;
      if (s && s.hindernis) return;
      if (s && !s.bis && !s.weiter){ const F = zielVon(s); if (!F.tab && F.el && F.el !== aktZiel && F.el.contains(e.target)) aktZiel = F.el; }      // sehr schnell getippt: Ziel frisch bestimmen
      if (!aktZiel){                                          // Stelle im Dokument (Rechteck)
        const q = aktRect; if (!q || !s || s.bis || s.weiter || e.type !== 'click' || e.target.closest('.ur-blase')) return;
        if (e.clientX >= q.left - 6 && e.clientX <= q.left + q.width + 6 && e.clientY >= q.top - 6 && e.clientY <= q.top + q.height + 6){ tour.i++; setTimeout(tick, 30); }
        return;
      }
      if (!s || s.bis || s.weiter || !aktZiel.contains(e.target)) return;
      const Z = zielVon(s);
      if (Z.tab || Z.el !== aktZiel) return;                 // zuerst war noch der Reiter dran
      const liste = aktZiel.matches('select, input') || !!aktZiel.querySelector('select');
      if (e.type === 'change' ? !liste : liste) return;
      if (aktZiel.matches('.pp-menue, .pp-dialog') && !e.target.closest('button, td, [data-w]')) return;
      tour.i++;
      setTimeout(tick, 30);
    }
    document.addEventListener('click', getippt, true);
    document.addEventListener('change', getippt, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && tour.an && !menueOffen() && !dialogOffen()) beendeTour(); });

    /* Antippen in der Anleitung nimmt dem Dokument die Schreibmarke nicht weg */
    $('#anleitung').addEventListener('mousedown', e => { if (!e.target.closest('input, summary')) e.preventDefault(); });
    $('#anleitung').addEventListener('click', klick);
    $('#anleitung').addEventListener('toggle', e => { const d = e.target.closest && e.target.closest('details'); if (d && d.open) ui.nsOffen = d.dataset.g; }, true);
    $$('.pp-hilfe').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); hilfe(); }));
    $$('.pp-anl-auf').forEach(b => b.addEventListener('click', () => { ui.anleitung = true; zeichne(); o.groesse(); o.speichern(); }));
    return { zeichne, pruefe, spaeterPruefen, hilfe, starteTour, beendeTour, tour, dokName, bereich, fokus:() => fokusVon(bereich()), schluessel, tick };
  }

  return { $, $$, esc, neueId, klon, sv, ICON, gross, klein, gruppe, farbknopf, zeile, hinweis, oeffneMenue, schliesseMenue, farbMenue, dialog, schliesseDialog, frage, piktoDialog, piktoBild,
    start, dateiName, ladeHerunter, anleitung, STANDARDFARBEN, DESIGNFARBEN };
})();
