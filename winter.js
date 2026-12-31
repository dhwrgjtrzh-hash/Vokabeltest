/* =====================================================================
   Lernportal 6b – Jahreszeiten-Look: Winter (seit 15.12.2026), Frühling, Sommer, Herbst (seit 19.12.2026)
   Die Datei heisst weiter «winter.js», weil die Trainer sie unter diesem Namen einbinden.

   JAHRESZEITEN (19.12.2026, Wunsch René): Oben rechts im Kopf der Startseite wählt man Winter, Frühling, Sommer oder
   Herbst (Knopf wie in Renés Lernportal-Vorschau). Die Wahl gilt nur auf diesem Gerät (localStorage «lp.jahreszeit»),
   auch in den Trainern und in der iPhone-App «Lernportal», die diese Seite zeigt. Ohne Wahl kommt die Jahreszeit nach dem
   Datum (Dez.–Feb. Winter, März–Mai Frühling, Juni–Aug. Sommer, Sept.–Nov. Herbst). Wählt man die Jahreszeit, die gerade
   ist, folgt das Gerät wieder dem Datum.
   Farben wie in Renés Vorschau (lernportal-vorschau.html, «themes»). Der Winter bleibt genau wie bisher.
   - Frühling: hellgrüne Hügel mit Blumen, Blütenblätter fallen, Schmetterlinge, Blüten auf dem Logo, Wiese mit Blumen
     auf den Fächern
   - Sommer: Sommerwiese mit Mohn, Pusteblumen-Samen fliegen (dunkel: Glühwürmchen), Sonnenbrille auf dem Logo,
     Wimpelkette auf den Fächern
   - Herbst: Hügel mit Laub und Pilzen, Blätter fallen, Blätter auf Logo und Fächern
   Zum Ansehen ohne zu wählen: index.html?jahreszeit=fruehling (sommer, herbst, winter).

   Winter – Portal-Seite (index.html), zusammen mit winter.css:
   - setzt die Klasse «winter» an <html> (erst dann gelten die Regeln in winter.css)
   - Winterhimmel mit Schneehügeln und gut sichtbarem Schneefall (runde Flocken und Sternflocken),
     alles HINTER dem Inhalt, nie anklickbar
   - Schneehauben auf dem Logo
   Die zwei Kinder mit der Schneeballschlacht (15.–31.12.2026) sind auf Wunsch von René entfernt; letzte Fassung mit ihnen: Commit 515255f.
   In den Trainern (Seiten mit <html data-fach>, nur winter.js, ohne winter.css): nur wenige, kleine
   Flocken ganz im Hintergrund – sonst bleibt alles gleich (Wunsch René 15.12.: dort, wo die Kinder
   lernen, nur im Hintergrund). Nicht, wenn der Trainer eingebettet ist (z. B. in der Deutsch-Station).
   - Der Schnee bewegt sich auch, wenn am Gerät «Bewegung reduzieren» / «Animationen aus» eingestellt ist
     (Wunsch René 15.12.2026: auf den Schulgeräten der Kinder stand sonst alles still).
   - Der Schneefall läuft nur, solange die Seite sichtbar ist (spart Akku).

   EIN/AUS: JAHRESZEITEN_AN = false schaltet den ganzen Look ab (bis 19.12.2026 gab es nur den Winter bis WINTER_BIS).
   Ganz entfernen: in index.html die Zeilen mit «winter.css», «jahreszeiten.css» und «winter.js» löschen,
   in den Trainern die Zeile mit «winter.js» (unten neben lp-live.js).
   Zum Vergleichen: index.html?jahreszeit=aus (oder ?winter=aus) zeigt das Portal ohne Jahreszeiten-Look.
   ===================================================================== */
(function(){
  'use strict';
  var JAHRESZEITEN_AN = true;
  if (!JAHRESZEITEN_AN) return;
  if (/[?&](winter|jahreszeit)=aus\b/.test(location.search)) return;

  /* ---------- Welche Jahreszeit? ---------- */
  var ALLE = ['winter', 'fruehling', 'sommer', 'herbst'];
  var NAME = { winter: 'Winter', fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst' };
  var SPEICHER = 'lp.jahreszeit';
  function nachDatum(){ var m = new Date().getMonth(); return m === 11 || m <= 1 ? 'winter' : m <= 4 ? 'fruehling' : m <= 7 ? 'sommer' : 'herbst'; }
  function gemerkt(){ try { var s = localStorage.getItem(SPEICHER); return ALLE.indexOf(s) >= 0 ? s : null; } catch(e){ return null; } }
  var gefragt = (location.search.match(/[?&]jahreszeit=([a-z]+)/) || [])[1];
  var S = ALLE.indexOf(gefragt) >= 0 ? gefragt : (gemerkt() || nachDatum());
  var W = S === 'winter';

  var root = document.documentElement;
  var imTrainer = root.hasAttribute('data-fach');
  if (!imTrainer){ root.classList.add('saison'); root.classList.add(S); }       // Winter: Klasse «winter» wie bisher
  /* Für index.html: Schmuck auf den Fächer-Kacheln (im Winter macht das Renés schneepolster() in index.html) */
  window.LP_JAHRESZEIT = { name: S, titel: NAME[S], deko: function(id){ return deko(id); } };

  var SVG = 'http://www.w3.org/2000/svg';
  /* Schneehaube für ein Logo-Quadrat (22 × 22, Ecken gerundet), oben leicht überstehend */
  var KAPPE = 'M-.6 7.2C-.6 2 2.6-1.4 7-1.4H15C19.4-1.4 22.6 2 22.6 7.2C21.6 9.4 19.6 8.2 18.2 9C16.6 11.6 14 11.2 13.4 8.9' +
              'C12 7.5 9.8 9.2 7.8 8.7C5.4 8.2 3.8 10.6 1.8 9.7C.4 9.1-.6 8.4-.6 7.2Z';
  /* Herbstblätter (48 × 48): Ahornblatt und schmales Blatt */
  var AHORN = 'M24 3.5L27.4 12.6L33.6 8.6L31.6 18.2L41.4 15.8L36.4 23.8L42.6 28L32.4 30.2L33.6 36.4L26.2 33.2L25.2 44H22.8L21.8 33.2' +
              'L14.4 36.4L15.6 30.2L5.4 28L11.6 23.8L6.6 15.8L16.4 18.2L14.4 8.6L20.6 12.6Z';
  var OVALBLATT = 'M24 4.5C35.5 13 37.5 29.5 24 41.5C10.5 29.5 12.5 13 24 4.5Z';
  var LAUBFARBEN = ['#e8590c', '#f08c00', '#c92a2a', '#e0a800', '#b5532a'];
  /* Symbole wie in Renés Lernportal-Vorschau (Schneeflocke, Blume, Sonne, Blatt) */
  var PFAD = {
    winter: 'M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1',
    fruehling: 'M12 12C5 13 2 6 8 6Q10 0 13 5Q20 1 19 8Q25 12 18 14Q15 21 12 12ZM12 12V22M12 21Q4 21 3 15Q10 15 12 21',
    sommer: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    herbst: 'M5 18C-3 3 15 7 20 2Q24 23 5 18M3 22L15 10',
    runter: 'M6 9l6 6 6-6', haken: 'M4 12l5 5L20 6'
  };
  function ikon(id, kl){
    return '<svg class="' + (kl || 'sz-ico') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + PFAD[id] +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function logoKappen(){
    var logo = document.querySelector('header svg.logo');
    if (!logo || logo.querySelector('.winter-kappen')) return;
    var g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'winter-kappen');
    Array.prototype.forEach.call(logo.querySelectorAll('rect'), function(r){
      var p = document.createElementNS(SVG, 'path');
      var s = (+r.getAttribute('width') || 22) / 22;
      p.setAttribute('d', KAPPE);
      p.setAttribute('transform', 'translate(' + (+r.getAttribute('x') || 0) + ' ' + (+r.getAttribute('y') || 0) + ') scale(' + s + ')');
      g.appendChild(p);
    });
    logo.appendChild(g);
  }

  /* Frühling, Sommer, Herbst: kleiner Schmuck auf dem Logo (im Winter die Schneehauben) */
  function logoDeko(){
    if (W) return logoKappen();
    var logo = document.querySelector('header svg.logo');
    if (!logo || logo.querySelector('.saison-logo')) return;
    var g = document.createElementNS(SVG, 'g'), html = '';
    g.setAttribute('class', 'saison-logo');
    Array.prototype.forEach.call(logo.querySelectorAll('rect'), function(r, i){
      var x = +r.getAttribute('x') || 0, y = +r.getAttribute('y') || 0;
      if (S === 'fruehling'){                                              // Blüte oben rechts auf jedem Quadrat
        html += '<g transform="translate(' + (x + 17.2) + ' ' + (y + 4.4) + ') rotate(' + (i * 23) + ')">';
        for (var k = 0; k < 5; k++) html += '<ellipse cx="0" cy="-2.35" rx="1.75" ry="2.45" fill="' + (i % 2 ? '#ffc8e0' : '#ffffff') +
          '" stroke="#d9739a" stroke-width=".35" transform="rotate(' + k * 72 + ')"/>';
        html += '<circle r="1.15" fill="#ffc83d"/></g>';
      } else if (S === 'herbst'){                                          // ein Blatt liegt auf jedem Quadrat
        var farbe = ['#f08c00', '#c92a2a', '#e8590c', '#d9a400'][i % 4];
        html += '<g transform="translate(' + (x + (i % 2 ? 7.5 : 14.5)) + ' ' + (y + 3.6) + ') rotate(' + [-24, 31, -38, 18][i % 4] + ') scale(.29 .21) translate(-24 -24)">' +
          '<path d="' + AHORN + '" fill="' + farbe + '" stroke="#7a3a12" stroke-opacity=".35" stroke-width="1.4"/>' +
          '<path d="M24 40V12M24 30L13 21M24 30L35 21" stroke="#7a3a12" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>';
      } else if (S === 'sommer' && i === 0){                               // Sonnenbrille auf dem ersten Quadrat
        html += '<g class="saison-brille"><path d="M3.6 9.3H22.4" stroke="#1b1f2e" stroke-width="1.15" stroke-linecap="round"/>' +
          '<path d="M4.6 9.1h6.6q.2 5-3.3 5t-3.3-5Z" fill="#1b1f2e"/><path d="M14.8 9.1h6.6q0 5-3.3 5t-3.3-5Z" fill="#1b1f2e"/>' +
          '<path d="M5.9 10.4q.4 1.9 2 2.4M16.1 10.4q.4 1.9 2 2.4" stroke="#8fd8ff" stroke-width=".8" stroke-linecap="round" fill="none"/></g>';
      }
    });
    g.innerHTML = html;
    logo.appendChild(g);
  }

  function himmel(){
    var d = document.createElement('div');
    d.className = 'winter-himmel';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg class="winter-huegel" viewBox="0 0 1200 150" preserveAspectRatio="none">' +
      '<path class="hinten" d="M-6 63C170 24 360 30 560 70S930 34 1206 54V160H-6Z"/>' +
      '<path class="vorne" d="M-6 105C190 78 340 84 520 108S880 76 1206 98V160H-6Z"/></svg>';
    /* Frühling, Sommer, Herbst: Sonne und Wolken wie in Renés Vorschau (im Winter nichts davon) */
    if (!W){
      var wolke = '<svg viewBox="0 -78 180 80"><path d="M0 0Q0 -28 31 -23C44 -76 104 -62 111 -32Q144 -43 149 -13Q174 -16 178 0Z"/></svg>';
      d.insertAdjacentHTML('afterbegin', '<div class="saison-sonne"></div>' +
        '<div class="saison-wolke w1">' + wolke + '</div><div class="saison-wolke w2">' + wolke + '</div><div class="saison-wolke w3">' + wolke + '</div>');
    }
    return d;
  }

  /* ---------- Schneefall ---------- */
  function schneefall(leise){
    var cv = document.createElement('canvas');
    cv.className = 'winter-schnee';
    cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext('2d');
    if (!ctx) return cv;
    var mqDunkel = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    var flocken = [], w = 0, h = 0, punkt = null, stern = null, letzte = 0, laeuft = false;

    function dunkel(){
      var t = root.getAttribute('data-theme');
      return t === 'dark' || (t !== 'light' && !!(mqDunkel && mqDunkel.matches));
    }
    /* zwei Flockenbilder, einmal gezeichnet und dann nur noch kopiert:
       «punkt» = weiche runde Flocke, «stern» = Schneeflocke mit sechs Armen */
    function machSprites(){
      var d = dunkel(), n = 48, c = document.createElement('canvas');
      c.width = c.height = n;
      var g = c.getContext('2d'), gr;
      if (d){
        gr = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(240,246,255,.85)'); gr.addColorStop(1, 'rgba(240,246,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, n, n);
      } else {
        /* auf hellem Himmel: ein bläulicher Schatten etwas darunter, darauf die weisse Flocke – so sieht man sie gut */
        var sh = g.createRadialGradient(n/2, n/2 + 3, 0, n/2, n/2 + 3, n/2 - 2);
        sh.addColorStop(0, 'rgba(70,105,160,.6)'); sh.addColorStop(1, 'rgba(70,105,160,0)');
        g.fillStyle = sh; g.fillRect(0, 0, n, n);
        gr = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2 * .62);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.75, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, n, n);
      }
      punkt = c;

      var m = 64, k = document.createElement('canvas');
      k.width = k.height = m;
      var q = k.getContext('2d');
      function arme(farbe, breite, dx, dy){
        q.save(); q.translate(m/2 + dx, m/2 + dy);
        q.strokeStyle = farbe; q.lineWidth = breite; q.lineCap = 'round';
        for (var i = 0; i < 6; i++){
          q.beginPath(); q.moveTo(0, 0); q.lineTo(0, -26);
          q.moveTo(0, -15); q.lineTo(-7, -21); q.moveTo(0, -15); q.lineTo(7, -21);
          q.moveTo(0, -8); q.lineTo(-4.5, -12); q.moveTo(0, -8); q.lineTo(4.5, -12);
          q.stroke(); q.rotate(Math.PI / 3);
        }
        q.restore();
      }
      if (d){ arme('rgba(160,200,255,.35)', 7, 0, 0); arme('rgba(255,255,255,.95)', 3.2, 0, 0); }
      else { arme('rgba(70,105,160,.45)', 6, 0, 2); arme('#ffffff', 3.6, 0, 0); }
      stern = k;
      if (!W) saisonSprites(d);
    }
    /* Frühling, Sommer, Herbst: Bilder für Blütenblätter, Blüten, Laub, Pusteblumen-Samen und Glühwürmchen,
       einmal gezeichnet und dann nur noch kopiert (wie die Schneeflocken). Auf hellem Himmel mit leichtem Schatten. */
    var blattSp = [], laubSp = [], bluete = null, samen = null, gluehen = null;
    function leinwand(n){ var c = document.createElement('canvas'); c.width = c.height = n; return c; }
    function saisonSprites(d){
      blattSp = []; laubSp = [];
      var k, c, q, p;
      if (S === 'fruehling'){
        [['#ffeef5', '#ffb8d2'], ['#ffd3e5', '#f490b6'], ['#ffffff', '#ffd6e6']].forEach(function(f){
          c = leinwand(40); q = c.getContext('2d');
          p = new Path2D('M20 36C9 30 6 17 12 8.5C14.4 5.6 17 6.4 20 10C23 6.4 25.6 5.6 28 8.5C34 17 31 30 20 36Z');
          if (!d){ q.save(); q.translate(0, 2.2); q.fillStyle = 'rgba(190,80,125,.26)'; q.fill(p); q.restore(); }
          var gr = q.createLinearGradient(0, 6, 0, 36); gr.addColorStop(0, f[0]); gr.addColorStop(1, f[1]);
          q.fillStyle = gr; q.fill(p);
          q.strokeStyle = 'rgba(214,100,150,.5)'; q.lineWidth = 1; q.stroke(p);
          q.strokeStyle = 'rgba(255,255,255,.75)'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(20, 31); q.quadraticCurveTo(18, 22, 20.5, 13); q.stroke();
          blattSp.push(c);
        });
        c = leinwand(64); q = c.getContext('2d'); q.translate(32, 32);
        for (k = 0; k < 5; k++){
          q.save(); q.rotate(k * Math.PI * 2 / 5);
          p = new Path2D('M0 -2C-9 -6 -11 -19 -6 -26C-4 -28.5 -2 -28 0 -25C2 -28 4 -28.5 6 -26C11 -19 9 -6 0 -2Z');
          if (!d){ q.save(); q.translate(0, 1.6); q.fillStyle = 'rgba(190,80,125,.2)'; q.fill(p); q.restore(); }
          var g2 = q.createLinearGradient(0, -28, 0, 0); g2.addColorStop(0, k % 2 ? '#ffd3e5' : '#fff3f8'); g2.addColorStop(1, '#f7a3c4');
          q.fillStyle = g2; q.fill(p); q.strokeStyle = 'rgba(214,100,150,.45)'; q.lineWidth = .9; q.stroke(p);
          q.restore();
        }
        q.fillStyle = '#ffcf3d'; q.beginPath(); q.arc(0, 0, 4.6, 0, 7); q.fill();
        q.fillStyle = '#e39a12'; for (k = 0; k < 7; k++){ q.beginPath(); q.arc(Math.cos(k * .9) * 2.4, Math.sin(k * .9) * 2.4, .9, 0, 7); q.fill(); }
        bluete = c;
      } else if (S === 'herbst'){
        LAUBFARBEN.forEach(function(farbe){
          [AHORN, OVALBLATT].forEach(function(form, j){
            c = leinwand(48); q = c.getContext('2d'); p = new Path2D(form);
            if (!d){ q.save(); q.translate(0, 2.2); q.fillStyle = 'rgba(110,55,20,.24)'; q.fill(p); q.restore(); }
            q.fillStyle = farbe; q.fill(p);
            q.save(); q.clip(p); q.fillStyle = 'rgba(255,255,255,.17)'; q.fillRect(0, 0, 24, 48); q.restore();
            q.strokeStyle = 'rgba(90,40,10,.45)'; q.lineWidth = 1.3; q.stroke(p);
            q.strokeStyle = 'rgba(90,40,10,.5)'; q.lineWidth = 1.4; q.lineCap = 'round'; q.beginPath();
            if (!j){ q.moveTo(24, 46); q.lineTo(24, 12); q.moveTo(24, 30); q.lineTo(12, 20); q.moveTo(24, 30); q.lineTo(36, 20);
                     q.moveTo(24, 34); q.lineTo(14, 33); q.moveTo(24, 34); q.lineTo(34, 33); }
            else { q.moveTo(24, 46); q.lineTo(24, 9); for (k = 0; k < 3; k++){ q.moveTo(24, 17 + k * 8); q.lineTo(17, 12 + k * 8); q.moveTo(24, 17 + k * 8); q.lineTo(31, 12 + k * 8); } }
            q.stroke();
            laubSp.push(c);
          });
        });
      } else {
        /* Pusteblumen-Samen: feiner Schirm aus Härchen, darunter das Korn */
        c = leinwand(48); q = c.getContext('2d'); q.lineCap = 'round';
        var schirm = function(farbe, dy, breite){
          q.strokeStyle = farbe; q.lineWidth = breite; q.beginPath();
          for (var n = 0; n < 15; n++){ var a = Math.PI * (1.04 + .92 * n / 14); q.moveTo(24, 16 + dy); q.lineTo(24 + Math.cos(a) * 14, 16 + dy + Math.sin(a) * 12.5); }
          q.moveTo(24, 16 + dy); q.lineTo(24, 39 + dy); q.stroke();
        };
        if (!d) schirm('rgba(70,105,160,.42)', 1.3, 2.3);
        schirm(d ? 'rgba(255,255,255,.85)' : '#ffffff', 0, 1.15);
        q.fillStyle = d ? '#e6d8b0' : '#9a7444'; q.beginPath(); q.ellipse(24, 41, 1.7, 3.4, 0, 0, 7); q.fill();
        samen = c;
        /* Glühwürmchen (Sommernacht) */
        c = leinwand(32); q = c.getContext('2d');
        var gl = q.createRadialGradient(16, 16, 0, 16, 16, 16);
        gl.addColorStop(0, '#fffde0'); gl.addColorStop(.18, 'rgba(236,255,140,.95)'); gl.addColorStop(.45, 'rgba(200,255,90,.35)'); gl.addColorStop(1, 'rgba(200,255,90,0)');
        q.fillStyle = gl; q.fillRect(0, 0, 32, 32);
        gluehen = c;
      }
    }
    function neuSaison(irgendwo){
      var f = { x: Math.random() * w, p: Math.random() * 6.283, w: Math.random() * 6.283, f: .06 + Math.random() * .14 };
      if (S === 'fruehling'){
        var bl = !leise && Math.random() < .13;
        f.typ = bl ? 'bluete' : 'blatt'; f.i = Math.floor(Math.random() * 3);
        f.r = bl ? 7 + Math.random() * 4 : leise ? 3 + Math.random() * 2.2 : 4.5 + Math.random() * 4;
        f.v = leise ? 12 + Math.random() * 10 : 16 + Math.random() * 20;
        f.a = 16 + Math.random() * 30; f.dw = (Math.random() - .5) * (bl ? 1 : 2.4); f.k = 1 + Math.random() * 2.4;
      } else if (S === 'herbst'){
        f.typ = 'laub'; f.i = Math.floor(Math.random() * 10);
        f.r = leise ? 4.5 + Math.random() * 3 : 7 + Math.random() * 7;
        f.v = leise ? 16 + Math.random() * 12 : 24 + Math.random() * 24;
        f.a = 20 + Math.random() * 42; f.dw = (Math.random() - .5) * 2.6; f.k = .9 + Math.random() * 2.2;
      } else if (dunkel()){
        f.typ = 'gluehen'; f.r = leise ? 2.5 + Math.random() * 2 : 3.5 + Math.random() * 3.5;
        f.v = (Math.random() - .5) * 10; f.a = 18 + Math.random() * 40; f.k = .7 + Math.random() * 1.5; f.y = Math.random() * h;
        return f;
      } else {
        f.typ = 'samen'; f.r = leise ? 5 + Math.random() * 3 : 8 + Math.random() * 7;
        f.v = 5 + Math.random() * 12; f.a = 12 + Math.random() * 26; f.wind = 6 + Math.random() * 16; f.k = .4 + Math.random() * .6;
        if (Math.random() < .25) f.v = -f.v * .5;                          // manche steigen mit dem Wind
        f.y = irgendwo ? Math.random() * h : (f.v < 0 ? h + 20 + Math.random() * 30 : -16 - Math.random() * 40);
        return f;
      }
      f.y = irgendwo ? Math.random() * h : -16 - Math.random() * 40;
      return f;
    }
    function saisonAnzahl(){
      var a = w * h, z = function(min, max, t){ return Math.round(Math.max(min, Math.min(max, a / t))); };
      if (S === 'fruehling') return leise ? z(6, 18, 50000) : z(22, 70, 14000);
      if (S === 'herbst') return leise ? z(5, 14, 60000) : z(18, 56, 16000);
      if (dunkel()) return leise ? z(5, 12, 70000) : z(16, 40, 22000);
      return leise ? z(4, 10, 90000) : z(12, 34, 26000);
    }
    function saisonTeil(f, x, t, dpr){
      var sp, d = f.r * 2, rot, fx;
      if (f.typ === 'gluehen'){
        var y = f.y + Math.sin(t * .7 * f.k + f.p * 2) * f.a * .5, an = Math.max(0, Math.sin(t * f.k * 2 + f.p));
        ctx.globalAlpha = (leise ? .7 : 1) * (.12 + .88 * an);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.drawImage(gluehen, x - d * 1.5, y - d * 1.5, d * 3, d * 3);
        ctx.globalAlpha = leise ? .9 : 1;
        return;
      }
      if (f.typ === 'samen'){ rot = Math.sin(t * f.k + f.p) * .45; fx = 1; sp = samen; }
      else {
        rot = f.w + t * f.dw; fx = Math.cos(t * f.k + f.p);
        if (f.typ === 'bluete') fx = .65 + .35 * Math.abs(fx);
        else if (Math.abs(fx) < .14) fx = fx < 0 ? -.14 : .14;
        sp = f.typ === 'laub' ? laubSp[f.i % laubSp.length] : f.typ === 'bluete' ? bluete : blattSp[f.i % blattSp.length];
      }
      if (!sp) return;
      var c = Math.cos(rot), s = Math.sin(rot);
      ctx.setTransform(dpr * c * fx, dpr * s * fx, -dpr * s, dpr * c, dpr * x, dpr * f.y);
      ctx.drawImage(sp, -d / 2, -d / 2, d, d);
    }
    function neu(irgendwo){
      if (!W) return neuSaison(irgendwo);
      var s = !leise && Math.random() < .22;                       // Portal: etwa jede fünfte ist eine Sternflocke
      var r = s ? 6 + Math.random() * 5 : leise ? 1.7 + Math.pow(Math.random(), 1.8) * 2.2 : 2 + Math.pow(Math.random(), 1.6) * 3.6;
      return { s: s, x: Math.random() * w, y: irgendwo ? Math.random() * h : -14 - Math.random() * 40, r: r,
               v: s ? 22 + Math.random() * 16 : leise ? 10 + r * 6 + Math.random() * 5 : 16 + r * 8 + Math.random() * 8,   // Pixel pro Sekunde
               a: 8 + Math.random() * 18, f: .07 + Math.random() * .16, p: Math.random() * 6.283,
               w: Math.random() * 6.283, dw: (Math.random() - .5) * .9 };          // Drehung der Sternflocken
    }

    function groesse(){
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var soll = !W ? saisonAnzahl() : leise ? Math.round(Math.max(10, Math.min(34, w * h / 32000))) : Math.round(Math.max(40, Math.min(130, w * h / 9000)));
      while (flocken.length < soll) flocken.push(neu(true));
      flocken.length = soll;
    }

    /* ---------- Frühling, Sommer, Herbst: Wiese bzw. Laub auf den Hügeln (Portal-Seite) ----------
       Einmal in ein eigenes Bild gezeichnet (bei jeder Grössenänderung neu) und dann nur noch kopiert. */
    var deko = null, dekoOben = 0;
    function huegelLinie(sel){
      var pfad = document.querySelector(sel), svg = pfad && pfad.ownerSVGElement;
      if (!pfad || !svg || !pfad.getTotalLength) return null;
      var r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      var L = pfad.getTotalLength(), pts = [];
      for (var i = 0; i <= 240; i++){
        var q = pfad.getPointAtLength(L * i / 240);
        if (q.y < 150 && (!pts.length || q.x > pts[pts.length - 1].x)) pts.push({ x: q.x, y: q.y });
      }
      if (pts.length < 2) return null;
      return function(xs){
        var xv = (xs - r.left) / r.width * 1200;
        for (var j = 1; j < pts.length; j++) if (pts[j].x >= xv){
          var a = pts[j - 1], b = pts[j], k = (xv - a.x) / ((b.x - a.x) || 1);
          return r.top + (a.y + (b.y - a.y) * k) / 150 * r.height;
        }
        return r.top + pts[pts.length - 1].y / 150 * r.height;
      };
    }
    function bodenDeko(){
      deko = null;
      if (W || leise) return;
      var vorne = huegelLinie('.winter-huegel .vorne'), hinten = huegelLinie('.winter-huegel .hinten');
      if (!vorne || !hinten || !w || !h) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1), x, i, oben = h;
      for (x = 0; x <= w; x += 8) oben = Math.min(oben, hinten(x));
      oben = Math.max(0, Math.floor(oben - 34));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round((h - oben) * dpr));
      var g = c.getContext('2d');
      if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, -oben * dpr);
      g.lineCap = 'round'; g.lineJoin = 'round';
      var seed = 11, zz = function(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      var k = Math.max(.85, Math.min(1.35, (h - vorne(w / 2)) / 95));          // Grösse passend zur Höhe der Hügel
      var dunkelModus = dunkel();
      if (dunkelModus) g.globalAlpha = .72;
      function punkt(px, py, r, farbe){ g.fillStyle = farbe; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
      function oval2(px, py, rx, ry, rot, farbe){ g.fillStyle = farbe; g.beginPath(); g.ellipse(px, py, rx, ry, rot, 0, 7); g.fill(); }
      function stiel(px, py, hh, s){ g.strokeStyle = '#3f8f3a'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + .8 * s, py - hh * .5, px, py - hh); g.stroke(); }
      function gras(px, py, s, farbe){
        g.strokeStyle = farbe; g.lineWidth = 1.15 * s;
        for (var b = -1; b <= 1; b++){ g.beginPath(); g.moveTo(px + b * 1.5 * s, py); g.quadraticCurveTo(px + b * 1.8 * s, py - 4.5 * s, px + b * 3.6 * s + .6 * s, py - (6.5 + (b ? 0 : 2.5)) * s); g.stroke(); }
      }
      function bluemchen(px, py, s, blatt, mitte, n){                       // Gänseblümchen, Butterblume
        stiel(px, py, 6 * s, s);
        for (var b = 0; b < n; b++){ var a = b * 6.283 / n; oval2(px + Math.cos(a) * 1.9 * s, py - 6 * s + Math.sin(a) * 1.9 * s, 1.75 * s, 1 * s, a, blatt); }
        punkt(px, py - 6 * s, 1.15 * s, mitte);
      }
      function tulpe(px, py, s, farbe){
        stiel(px, py, 8 * s, s);
        g.fillStyle = '#4caf50'; g.beginPath(); g.moveTo(px, py - 1 * s); g.quadraticCurveTo(px - 4 * s, py - 4 * s, px - 2.5 * s, py - 7 * s); g.quadraticCurveTo(px - 1 * s, py - 4 * s, px, py - 2.5 * s); g.fill();
        g.fillStyle = farbe; g.beginPath();
        g.moveTo(px - 2.6 * s, py - 12.5 * s); g.quadraticCurveTo(px - 2.8 * s, py - 7.6 * s, px, py - 7.6 * s); g.quadraticCurveTo(px + 2.8 * s, py - 7.6 * s, px + 2.6 * s, py - 12.5 * s);
        g.lineTo(px + 1.3 * s, py - 10.8 * s); g.lineTo(px, py - 13.2 * s); g.lineTo(px - 1.3 * s, py - 10.8 * s); g.closePath(); g.fill();
      }
      function mohn(px, py, s){
        stiel(px, py, 9 * s, s);
        for (var b = 0; b < 4; b++){ var a = b * 1.571 + .4; oval2(px + Math.cos(a) * 1.8 * s, py - 9 * s + Math.sin(a) * 1.5 * s, 2.3 * s, 1.8 * s, a, b % 2 ? '#e03131' : '#f03e3e'); }
        punkt(px, py - 9 * s, .9 * s, '#2b2129');
      }
      function sonnenblume(px, py, s){                                     // Sommer: hohe Sonnenblume
        var hh = 15 * s, b;
        stiel(px, py, hh, s * 1.3);
        oval2(px - 2.2 * s, py - hh * .45, 2.6 * s, 1.2 * s, -.5, '#4caf50'); oval2(px + 2.2 * s, py - hh * .62, 2.6 * s, 1.2 * s, .5, '#4caf50');
        for (b = 0; b < 12; b++){ var a = b * .5236; oval2(px + Math.cos(a) * 3.1 * s, py - hh + Math.sin(a) * 3.1 * s, 2.1 * s, .9 * s, a, b % 2 ? '#fcc419' : '#ffd43b'); }
        punkt(px, py - hh, 2.2 * s, '#7a4a1e'); punkt(px - .6 * s, py - hh - .6 * s, .9 * s, '#9c6230');
      }
      function liegendesBlatt(px, py, s, rot){
        var sp = laubSp[Math.floor(zz() * laubSp.length)];
        if (!sp) return;
        g.save(); g.translate(px, py); g.rotate(rot); g.scale(1, .55); g.drawImage(sp, -5.5 * s, -5.5 * s, 11 * s, 11 * s); g.restore();
      }
      function pilz(px, py, s){
        g.fillStyle = '#f4ecdc'; g.beginPath(); g.moveTo(px - 1.6 * s, py); g.lineTo(px - 1.2 * s, py - 5 * s); g.lineTo(px + 1.2 * s, py - 5 * s); g.lineTo(px + 1.6 * s, py); g.fill();
        g.fillStyle = '#d63a2f'; g.beginPath(); g.ellipse(px, py - 5 * s, 5 * s, 3.8 * s, 0, Math.PI, 0); g.fill();
        punkt(px - 2 * s, py - 6.4 * s, .75 * s, '#fff'); punkt(px + 1.6 * s, py - 7.3 * s, .65 * s, '#fff'); punkt(px + 3 * s, py - 5.6 * s, .55 * s, '#fff');
      }
      function kastanie(px, py, s){
        oval2(px, py - 1.9 * s, 2.6 * s, 2.2 * s, 0, '#7b3f1d'); oval2(px - .7 * s, py - 2.6 * s, .9 * s, .6 * s, -.5, '#c8875a');
        oval2(px, py - .6 * s, 2.1 * s, .8 * s, 0, '#d9b38a');
      }
      /* hinterer Hügel: kleine Farbtupfer */
      var tupfer = S === 'herbst' ? ['#e8590c', '#f08c00', '#c92a2a', '#b5532a', '#e0a800'] : S === 'sommer' ? ['#ffd43b', '#ffffff', '#f03e3e', '#ffe066'] : ['#ffffff', '#ffe066', '#ffc8e0', '#f7a3c4'];
      for (i = 0; i < w / (S === 'herbst' ? 7 : 9); i++){
        x = zz() * w; var y0 = hinten(x) + 4, y1 = Math.min(vorne(x) - 2, h);
        if (y1 <= y0) continue;
        punkt(x, y0 + Math.pow(zz(), 1.3) * (y1 - y0), (S === 'herbst' ? 1.3 : 1) + zz() * .9, tupfer[Math.floor(zz() * tupfer.length)]);
      }
      /* vorderer Hügel */
      var anzahl = Math.round(w / (S === 'herbst' ? 7 : S === 'sommer' ? 12 : 14));
      var teile = [];
      for (i = 0; i < anzahl; i++){
        x = zz() * w; var y = vorne(x) + 5 + Math.pow(zz(), 1.25) * Math.max(4, h - vorne(x) - 10);
        teile.push({ x: x, y: y, s: k * (.85 + zz() * .45), r: zz() });
      }
      for (i = 0; i < w / (S === 'herbst' ? 22 : 8); i++){                  // Grasbüschel (Herbst: wenige, trocken)
        x = zz() * w;
        teile.push({ x: x, y: vorne(x) + 3 + Math.pow(zz(), 1.6) * Math.max(4, h - vorne(x) - 8), s: k * (.8 + zz() * .5), r: -1 });
      }
      teile.sort(function(a, b){ return a.y - b.y; });                      // weiter hinten zuerst
      teile.forEach(function(t){
        if (t.r < 0){ gras(t.x, t.y, t.s, S === 'herbst' ? '#b08a4a' : zz() < .5 ? '#5aa845' : '#4b9a3c'); return; }
        if (S === 'fruehling'){
          if (t.r < .45) bluemchen(t.x, t.y, t.s, '#ffffff', '#ffc83d', 8);
          else if (t.r < .8) tulpe(t.x, t.y, t.s, ['#ef476f', '#ffd166', '#ff8fab', '#f2668b'][Math.floor(zz() * 4)]);
          else bluemchen(t.x, t.y, t.s * .9, '#b197fc', '#ffe066', 6);
        } else if (S === 'sommer'){
          if (t.r < .22) sonnenblume(t.x, t.y, t.s);
          else if (t.r < .55) mohn(t.x, t.y, t.s);
          else if (t.r < .85) bluemchen(t.x, t.y, t.s * .85, '#ffd43b', '#f59f00', 5);
          else bluemchen(t.x, t.y, t.s, '#ffffff', '#ffc83d', 8);
        } else {
          if (t.r < .9) liegendesBlatt(t.x, t.y, t.s * (.9 + zz() * .5), zz() * 6.28);
          else if (t.r < .95) pilz(t.x, t.y, t.s);
          else kastanie(t.x, t.y, t.s);
        }
      });
      deko = c; dekoOben = oben;
    }

    /* Frühling und Sommer: zwei Schmetterlinge flattern hinter dem Inhalt herum (Portal-Seite, nicht in der Nacht) */
    function falter(t, dpr){
      if (W || leise || dunkel() || S === 'herbst') return;
      var farben = S === 'sommer' ? [['#ff922b', '#ffd8a8'], ['#4dabf7', '#d0ebff']] : [['#ffe066', '#fff3bf'], ['#f783ac', '#ffdeeb']];
      for (var k = 0; k < 2; k++){
        var s1 = t * (k ? .052 : .041) + k * 2.1;
        var x = w * (.5 + .47 * Math.sin(s1)) + 20 * Math.sin(t * .9 + k);
        var y = h * (.5 + .26 * Math.sin(t * (k ? .11 : .083) + k * 1.7)) + 14 * Math.sin(t * 1.6 + k);
        var richtung = Math.cos(s1) >= 0 ? 1 : -1, flap = .18 + .82 * Math.abs(Math.sin(t * 9 + k * 1.3)), gr = Math.max(1, Math.min(1.5, h / 600));
        ctx.setTransform(dpr * gr, 0, 0, dpr * gr, dpr * x, dpr * y);
        ctx.rotate(richtung * .35);
        var f = farben[k];
        [-1, 1].forEach(function(seite){
          ctx.save(); ctx.scale(seite * flap, 1);
          ctx.fillStyle = f[0]; ctx.strokeStyle = 'rgba(60,40,30,.45)'; ctx.lineWidth = .6;
          ctx.beginPath(); ctx.ellipse(4.2, -3, 4.4, 3.5, -.5, 0, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = f[1]; ctx.beginPath(); ctx.ellipse(3.6, 2.6, 3, 2.4, .5, 0, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = 'rgba(60,40,30,.5)'; ctx.beginPath(); ctx.arc(5.2, -3.4, .9, 0, 7); ctx.fill();
          ctx.restore();
        });
        ctx.fillStyle = '#3a2a2a'; ctx.beginPath(); ctx.ellipse(0, 0, .9, 4.2, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#3a2a2a'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-1.4, -6.6); ctx.moveTo(0, -4); ctx.lineTo(1.4, -6.6); ctx.stroke();
      }
    }

    function zeichnen(t){
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = leise ? .9 : 1;
      var dpr = cv.width / (w || 1);
      if (deko){ ctx.drawImage(deko, 0, Math.round(dekoOben * dpr)); }
      for (var i = 0; i < flocken.length; i++){
        var f = flocken[i];
        var x = f.x + Math.sin(t * f.f * 6.283 + f.p) * f.a;
        if (f.typ){ saisonTeil(f, x, t, dpr); continue; }
        if (f.s){
          var d2 = f.r * 2, c = Math.cos(f.w + t * f.dw), sn = Math.sin(f.w + t * f.dw);
          ctx.setTransform(dpr * c, dpr * sn, -dpr * sn, dpr * c, dpr * x, dpr * f.y);
          ctx.drawImage(stern, -d2/2, -d2/2, d2, d2);
        } else {
          var d = f.r * 3.2;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.drawImage(punkt, x - d/2, f.y - d/2, d, d);
        }
      }
      falter(t, dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function schritt(jetzt){
      if (!laeuft) return;
      requestAnimationFrame(schritt);
      if (jetzt - letzte < 33) return;                             // etwa 30 Bilder pro Sekunde reichen
      var dt = Math.min(.1, (jetzt - letzte) / 1000); letzte = jetzt;
      for (var i = 0; i < flocken.length; i++){
        var f = flocken[i];
        if (f.wind){ f.x += f.wind * dt; if (f.x - f.a > w + 30) f.x -= w + 60 + 2 * f.a; }
        f.y += f.v * dt;
        if (f.typ === 'gluehen'){ if (f.y < -20 || f.y > h + 20) flocken[i] = neu(false); continue; }
        if (f.y - f.r * 2 > h || (f.v < 0 && f.y + f.r * 2 < -10)) flocken[i] = neu(false);
      }
      zeichnen(jetzt / 1000);
    }
    function start(){
      if (S === 'sommer') flocken = [];                            // Tag: Pusteblumen-Samen, Nacht: Glühwürmchen
      groesse(); machSprites(); bodenDeko();
      if (!laeuft){ laeuft = true; letzte = performance.now(); requestAnimationFrame(schritt); }
    }
    var warte = 0;
    window.addEventListener('resize', function(){ clearTimeout(warte); warte = setTimeout(function(){ groesse(); bodenDeko(); if (!laeuft) zeichnen(0); }, 120); });
    function beobachte(mq){ if (!mq) return; var fn = function(){ start(); }; if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
    beobachte(mqDunkel);
    cv._start = start;
    return cv;
  }

  /* ---------- Schmuck auf den Fächer-Kacheln der Startseite (Frühling, Sommer, Herbst) ----------
     index.html setzt das Ergebnis oben in jede Kachel (wie im Winter Renés Schneepolster). Alles fest gross, nicht verzogen,
     die Lage in Prozent der Kachelbreite. Nie anklickbar. */
  function deko(id){
    if (W || imTrainer) return '';
    var seed = 0, n;
    for (n = 0; n < id.length; n++) seed = seed * 31 + id.charCodeAt(n);
    var zz = function(k){ var x = Math.sin(k * 12.9898 + seed * .731) * 43758.5453; return x - Math.floor(x); };
    var html = '';
    if (S === 'fruehling'){
      /* Kirschblüten-Zweig über der oberen rechten Ecke (Wunsch René 19.12.2026: die Wiese auf den Kacheln war nicht gut).
         Zweig, kleine Seitenzweige, Blüten mit fünf Blättern, Knospen und junge Blätter; ein Blütenblatt fällt beim Darüberfahren. */
      var gr = 'translate(' + (zz(1) * 6 - 3).toFixed(1) + ' 0)';
      function bluete(x, y, r, rot){
        var t = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">';
        for (var k = 0; k < 5; k++) t += '<path d="M0 0C' + (-r * .62).toFixed(2) + ' ' + (-r * .42).toFixed(2) + ' ' + (-r * .5).toFixed(2) + ' ' + (-r * 1.02).toFixed(2) + ' ' + (-r * .16).toFixed(2) + ' ' + (-r * 1.06).toFixed(2) +
          'L0 ' + (-r * .9).toFixed(2) + 'L' + (r * .16).toFixed(2) + ' ' + (-r * 1.06).toFixed(2) + 'C' + (r * .5).toFixed(2) + ' ' + (-r * 1.02).toFixed(2) + ' ' + (r * .62).toFixed(2) + ' ' + (-r * .42).toFixed(2) + ' 0 0Z" fill="#ffc4da" stroke="#ee8fb4" stroke-width=".45" transform="rotate(' + k * 72 + ')"/>';
        t += '<circle r="' + (r * .3).toFixed(2) + '" fill="#e2558a"/>';
        for (k = 0; k < 5; k++) t += '<circle cx="' + (Math.cos(k * 1.257 + .6) * r * .42).toFixed(2) + '" cy="' + (Math.sin(k * 1.257 + .6) * r * .42).toFixed(2) + '" r="' + (r * .1).toFixed(2) + '" fill="#ffd43b"/>';
        return t + '</g>';
      }
      function knospe(x, y, rot){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><ellipse cy="-2.2" rx="1.9" ry="2.7" fill="#f783ac" stroke="#d6457f" stroke-width=".4"/><path d="M-1.8 -.6Q0 1.4 1.8 -.6L0 .8Z" fill="#6bb36b"/></g>'; }
      function blatt(x, y, rot){ return '<path d="M0 0Q4.4 -3 9 0Q4.4 3 0 0Z" fill="#8fd18a" stroke="#4f9f54" stroke-width=".4" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"/>'; }
      var svg = '<svg viewBox="0 0 120 32"><g transform="' + gr + '">' +
        '<path d="M127 7C108 7.6 90 12 70 15.4" fill="none" stroke="#6e4127" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M70 15.4C52 18.4 34 17.6 12 21.6" fill="none" stroke="#6e4127" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M90 12C84 7.4 78 4.6 70 3.8" fill="none" stroke="#6e4127" stroke-width="1.7" stroke-linecap="round"/>' +
        '<path d="M46 18.2C41 22.6 35 25.4 28 26.4" fill="none" stroke="#6e4127" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M106 8.2C104 12.6 100 15.6 95 17.4" fill="none" stroke="#6e4127" stroke-width="1.3" stroke-linecap="round"/>' +
        blatt(99, 10, 200) + blatt(57, 17.6, 160) + blatt(80, 6.4, 230) + blatt(21, 20, 200) + blatt(37, 24.6, 170) +
        bluete(112, 6.4, 7.2, 10) + bluete(95, 17.6, 6, 35) + bluete(90, 11.2, 6.4, -20) + bluete(71, 4.2, 5.8, -12) +
        bluete(66, 16.6, 6.8, 25) + bluete(48, 17.4, 5.8, -30) + bluete(30, 26.4, 5.4, 12) + bluete(122, 3.2, 4.6, 40) +
        knospe(14, 21, -70) + knospe(80, 14.6, 30) + knospe(58, 20.6, 150) + '</g></svg>';
      html += '<span class="sd-zweig' + (zz(2) < .5 ? ' sd-zweig-b' : '') + '">' + svg + '</span>' +
        '<span class="sd-blatt-rosa sd-faellt" style="left:' + (70 + zz(4) * 12).toFixed(1) + '%;--r:' + Math.round(zz(5) * 360) + 'deg"><svg viewBox="0 0 10 10"><path d="M5 9.5C1 7 .8 2.8 3.6 .8L5 2.2L6.4 .8C9.2 2.8 9 7 5 9.5Z" fill="#ffc4da" stroke="#ee8fb4" stroke-width=".5"/></svg></span>';
    } else if (S === 'sommer'){
      /* Wimpelkette: Schnur von Ecke zu Ecke, leicht durchhängend; die Wimpel hängen daran */
      var farben = ['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#f97316', '#ec4899'], anz = 9, start = Math.floor(zz(1) * farben.length);
      html += '<svg class="sd-schnur" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 2Q50 22 100 2" fill="none" stroke="#8a6a4a" stroke-width="1.3" vector-effect="non-scaling-stroke"/></svg>';
      for (n = 0; n < anz; n++){
        var t = (n + .5) / anz, y = 2 + 40 * t * (1 - t), winkel = Math.atan(40 * (1 - 2 * t) / 230) * 180 / Math.PI;
        html += '<span class="sd-wimpel" style="left:' + (t * 100).toFixed(1) + '%;top:' + y.toFixed(1) + 'px;--r:' + winkel.toFixed(1) + 'deg;--d:' + n * 55 + 'ms">' +
          '<svg viewBox="0 0 12 15"><path d="M0 0H12L6 15Z" fill="' + farben[(start + n) % farben.length] + '"/><path d="M0 0H12L11.2 2H.8Z" fill="#00000026"/></svg></span>';
      }
    } else if (S === 'herbst'){
      var lagen = [2, 7, 13, 20, 29, 41, 55, 66, 74, 82, 89, 96], fallend = Math.floor(zz(3) * lagen.length);
      lagen.forEach(function(p, k){
        if (zz(k + 20) < .18 && k !== fallend) return;                    // nicht überall gleich dicht
        var farbe = LAUBFARBEN[Math.floor(zz(k + 30) * LAUBFARBEN.length)], ahorn = zz(k + 40) < .6;
        html += '<span class="sd-blatt' + (k === fallend ? ' sd-faellt' : '') + '" style="left:' + (p + (zz(k + 50) - .5) * 3).toFixed(1) + '%;bottom:' + (zz(k + 60) * 5).toFixed(1) +
          'px;--r:' + Math.round(zz(k + 70) * 360) + 'deg;--k:' + (.8 + zz(k + 80) * .45).toFixed(2) + '"><svg viewBox="0 0 48 48"><path d="' + (ahorn ? AHORN : OVALBLATT) + '" fill="' + farbe +
          '" stroke="#5a2a0a" stroke-opacity=".35" stroke-width="1.3"/><path d="' + (ahorn ? 'M24 44V12M24 30L12 20M24 30L36 20' : 'M24 46V8') +
          '" stroke="#5a2a0a" stroke-opacity=".45" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg></span>';
      });
      html += '<span class="sd-kastanie" style="left:' + (30 + zz(9) * 40).toFixed(1) + '%"><svg viewBox="0 0 12 11"><ellipse cx="6" cy="6" rx="5.2" ry="4.6" fill="#7b3f1d"/>' +
        '<ellipse cx="6" cy="9" rx="4.2" ry="1.7" fill="#d9b38a"/><ellipse cx="4.2" cy="4.2" rx="1.6" ry=".9" fill="#ffffff55" transform="rotate(-25 4.2 4.2)"/></svg></span>';
    }
    return '<span class="saison-deko sd-' + S + '" aria-hidden="true">' + html + '</span>';
  }

  /* ---------- Knopf «Jahreszeit» oben rechts (wie in Renés Lernportal-Vorschau) ----------
     Zeigt Symbol und Namen (am Handy nur das Symbol). Tippen öffnet die Auswahl; die gewählte Jahreszeit hat ein Häkchen.
     Nach der Wahl lädt die Seite kurz neu (so passen auch die Farbstreifen oben und unten in der iPhone-App). */
  function waehler(){
    var kopf = document.querySelector('header');
    if (!kopf || kopf.querySelector('.sz-box')) return;
    var box = document.createElement('div');
    box.className = 'sz-box';
    box.innerHTML = '<button class="sz-knopf" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Jahreszeit ändern, aktuell ' + NAME[S] + '" title="Jahreszeit ändern">' +
      ikon(S) + '<span class="sz-name">' + NAME[S] + '</span>' + ikon('runter', 'sz-pfeil') + '</button>';
    kopf.appendChild(box);
    var knopf = box.firstChild, menue = null;
    function zu(fokus){
      if (!menue) return;
      menue.remove(); menue = null; knopf.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', aussen, true); document.removeEventListener('keydown', taste, true);
      if (fokus) knopf.focus();
    }
    function aussen(e){ if (menue && !box.contains(e.target)) zu(false); }
    function taste(e){
      if (!menue) return;
      if (e.key === 'Escape'){ e.preventDefault(); zu(true); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){
        var k = Array.prototype.slice.call(menue.querySelectorAll('button')), j = k.indexOf(document.activeElement);
        e.preventDefault(); k[(j + (e.key === 'ArrowDown' ? 1 : k.length - 1)) % k.length].focus();
      }
    }
    function auf(){
      var jetzt = nachDatum();
      menue = document.createElement('div');
      menue.className = 'sz-menue'; menue.setAttribute('role', 'menu'); menue.setAttribute('aria-label', 'Jahreszeit');
      menue.innerHTML = ALLE.map(function(s){
        return '<button type="button" role="menuitemradio" aria-checked="' + (s === S) + '" data-s="' + s + '" class="sz-' + s + '">' + ikon(s) +
          '<span class="sz-wort">' + NAME[s] + (s === jetzt ? '<small>jetzt</small>' : '') + '</span>' + (s === S ? ikon('haken', 'sz-haken') : '') + '</button>';
      }).join('');
      box.appendChild(menue);
      knopf.setAttribute('aria-expanded', 'true');
      setTimeout(function(){ document.addEventListener('click', aussen, true); }, 0);
      document.addEventListener('keydown', taste, true);
      menue.addEventListener('click', function(e){ var b = e.target.closest('button'); if (b) waehlen(b.getAttribute('data-s')); });
      var akt = menue.querySelector('[aria-checked="true"]'); if (akt) akt.focus({ preventScroll: true });
    }
    knopf.addEventListener('click', function(){ if (menue) zu(false); else auf(); });
    function waehlen(s){
      if (s === S && !gefragt){ zu(true); return; }
      var gespeichert = true;
      try { if (s === nachDatum()) localStorage.removeItem(SPEICHER); else localStorage.setItem(SPEICHER, s); } catch(e){ gespeichert = false; }
      zu(false);
      /* ?jahreszeit=… in der Adresse würde die Wahl überdecken: weg damit (ohne Speicher bleibt sie die einzige Möglichkeit) */
      var such = location.search.replace(/([?&])jahreszeit=[a-z]+&?/, '$1').replace(/[?&]$/, '');
      if (!gespeichert) such += (such ? '&' : '?') + 'jahreszeit=' + s;
      var ziel = location.pathname + such + location.hash;
      var schleier = document.createElement('div');
      schleier.className = 'sz-schleier sz-schleier-' + s;
      document.body.appendChild(schleier);
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ schleier.classList.add('an'); }); });
      setTimeout(function(){
        if (ziel === location.pathname + location.search + location.hash) location.reload(); else location.replace(ziel);
      }, 200);
    }
  }

  function los(){
    if (!document.body || document.querySelector('.winter-schnee')) return;
    if (imTrainer){
      /* Trainer: nur leiser Schnee (bzw. Blüten, Samen, Laub) ganz hinten. Nicht eingebettet (Deutsch-Station o. ä.). */
      if (document.body.classList.contains('eingebettet')) return;
      try { if (window.self !== window.top) return; } catch(e){ return; }
      var leise = schneefall(true);
      leise.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
      /* eigene Ebene für den Seiteninhalt, damit der Schnee immer HINTER dem Inhalt, aber über dem Hintergrund liegt */
      document.body.style.isolation = 'isolate';
      document.body.insertBefore(leise, document.body.firstChild);
      if (leise._start) leise._start();
      return;
    }
    var cv = schneefall();
    document.body.insertBefore(cv, document.body.firstChild);
    document.body.insertBefore(himmel(), document.body.firstChild);
    logoDeko();
    waehler();
    if (cv._start) cv._start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
