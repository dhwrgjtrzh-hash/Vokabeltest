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
     auf den Fächern; die Kinder werfen sich Blüten zu
   - Sommer: Sommerwiese mit Mohn, Pusteblumen-Samen fliegen (dunkel: Glühwürmchen), Sonnenbrille auf dem Logo,
     Wimpelkette auf den Fächern; die Kinder machen eine Wasserbomben-Schlacht
   - Herbst: Hügel mit Laub und Pilzen, Blätter fallen, Blätter auf Logo und Fächern; die Kinder werfen sich Laub zu
   Zum Ansehen ohne zu wählen: index.html?jahreszeit=fruehling (sommer, herbst, winter).

   Winter – Portal-Seite (index.html), zusammen mit winter.css:
   - setzt die Klasse «winter» an <html> (erst dann gelten die Regeln in winter.css)
   - Winterhimmel mit Schneehügeln und gut sichtbarem Schneefall (runde Flocken und Sternflocken),
     alles HINTER dem Inhalt, nie anklickbar
   - Schneehauben auf dem Logo
   - zwei Kinder, die auf dem vorderen Schneehügel herumrennen und sich Schneebälle zuwerfen (seit 15.12.2026, Wunsch René)
   In den Trainern (Seiten mit <html data-fach>, nur winter.js, ohne winter.css): nur wenige, kleine
   Flocken ganz im Hintergrund – sonst bleibt alles gleich (Wunsch René 15.12.: dort, wo die Kinder
   lernen, nur im Hintergrund). Nicht, wenn der Trainer eingebettet ist (z. B. in der Deutsch-Station).
   - Schnee und Kinder bewegen sich auch, wenn am Gerät «Bewegung reduzieren» / «Animationen aus» eingestellt ist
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

    /* Schneeballschlacht (18.12.2026): Platz und Schneehügel wie bisher.
       Die Kinder und die Schneebälle werden direkt im Schnee-Canvas gezeichnet. */
    var paar = null, boden = null, ks = 1, ksB = 1;
    var modus = null, ziel = null, kAlpha = 0, letztT = 0, letztePruefung = -9;
    /* tief: Kinder spielen weiter vorne im Schnee, ganz unten im Fenster (unter dem Inhalt) · SPR: wie hoch sie springen (0 … 1)
       decke: Unterkante des Inhalts über den Kindern – höher fliegt der Schneeball nicht */
    var tief = false, SPR = 1, decke = -1e9, FUSS = 5;                       // FUSS: Abstand der Füsse vom unteren Rand
    function kinderLayout(){
      paar = null; boden = null;
      var pfad = document.querySelector('.winter-huegel .vorne'), svg = pfad && pfad.ownerSVGElement;
      if (!pfad || !svg || !pfad.getTotalLength) return;
      var r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var L = pfad.getTotalLength(), pts = [];
      for (var i = 0; i <= 320; i++){
        var q = pfad.getPointAtLength(L * i / 320);
        if (q.y < 150 && (!pts.length || q.x > pts[pts.length - 1].x)) pts.push({ x: q.x, y: q.y });
      }
      if (pts.length < 2) return;
      boden = function(xs){
        var xv = (xs - r.left) / r.width * 1200;
        for (var j = 1; j < pts.length; j++) if (pts[j].x >= xv){
          var a = pts[j - 1], b = pts[j], k = (xv - a.x) / ((b.x - a.x) || 1);
          return r.top + (a.y + (b.y - a.y) * k) / 150 * r.height + 3 * ksB;
        }
        return r.top + pts[pts.length - 1].y / 150 * r.height + 3 * ksB;
      };
      ks = ksB = Math.max(1, Math.min(1.5, r.height / 88));
      modus = null; letztePruefung = -9;                                   // Platz neu prüfen (z. B. nach Drehen des Geräts)
    }
    /* Wo haben die Kinder Platz? (Wunsch René 17.12.2026: Kinder sollen nie vom Inhalt verdeckt werden)
       Gesucht wird auf der Höhe der Kinder (Boden bis Kopf, inkl. Sprung): Alles, was dort vom Inhalt sichtbar ist
       (Text, Kacheln, Knöpfe, Rahmen), wird ausgespart. Jedes Kind bekommt in seiner Bildschirmhälfte den freien Bereich,
       der am nächsten bei der Mitte liegt.
       1. wie bisher auf dem Schneehügel (Kamm des vorderen Hügels)
       2. ist dort die Mitte besetzt (z. B. Mathe mit «Das solltest du noch üben»): weiter vorne im Schnee, ganz unten
          im Fenster, unter dem Inhalt (Wunsch René 17.12.2026) – wenn nötig mit kleineren Sprüngen oder etwas kleiner.
       Gewählt wird, was näher bei der Mitte liegt. Ist nirgends Platz, erscheinen keine Kinder – der Schnee fällt trotzdem. */
    function sichtbar(el, cs){
      if (el.tagName === 'svg' || el.tagName === 'IMG') return true;
      if (cs.backgroundColor && cs.backgroundColor !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(cs.backgroundColor)) return true;
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return true;
      if (parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0) return true;
      for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true;
      return false;
    }
    function platzSuchen(){
      var mitte = w / 2, spiel = Math.min(w * .44, 310 * ksB), rand = Math.max(50, spiel * .28);
      var kamm = 1e9, kammUnten = -1e9, x, i;
      for (x = 16; x <= w - 16; x += 20){ kamm = Math.min(kamm, boden(x)); kammUnten = Math.max(kammUnten, boden(x)); }
      /* sichtbarer Inhalt im unteren Teil des Fensters */
      var teile = [], wrap = document.querySelector('.wrap'), alle = wrap ? wrap.getElementsByTagName('*') : [];
      var abY = Math.min(kamm - 109 * ksB, h - 116 * ksB);
      for (i = 0; i < alle.length; i++){
        var r = alle[i].getBoundingClientRect();
        if (r.width < 1 || r.height < 1 || r.bottom < abY || r.top > h) continue;
        var cs = getComputedStyle(alle[i]);
        if (cs.visibility === 'hidden' || cs.opacity === '0' || !sichtbar(alle[i], cs)) continue;
        teile.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
      }
      function zonen(oben, unten, k){
        var belegt = [];
        teile.forEach(function(e){ if (e.b >= oben - 2 && e.t <= unten) belegt.push([e.l - 22 * k, e.r + 22 * k]); });
        function frei(von, bis){                                           // freie Stücke zwischen von und bis
          var stuecke = [[von, bis]];
          belegt.forEach(function(bl){
            var neu = [];
            stuecke.forEach(function(st){
              if (bl[1] <= st[0] || bl[0] >= st[1]){ neu.push(st); return; }
              if (bl[0] > st[0]) neu.push([st[0], bl[0]]);
              if (bl[1] < st[1]) neu.push([bl[1], st[1]]);
            });
            stuecke = neu;
          });
          return stuecke;
        }
        function wahl(von, bis, wunschVon, wunschBis, links){
          var f = frei(wunschVon, wunschBis);
          if (f.length === 1 && f[0][0] === wunschVon && f[0][1] === wunschBis) return { von: wunschVon, bis: wunschBis };   // Mitte frei
          var best = null;
          frei(von, bis).forEach(function(st){
            if (st[1] - st[0] < 70) return;
            var d = links ? mitte - st[1] : st[0] - mitte;                 // Abstand zur Mitte
            if (!best || d < best.d) best = { d: d, von: st[0], bis: st[1] };
          });
          if (!best) return null;
          if (best.bis - best.von > 300){ if (links) best.von = best.bis - 300; else best.bis = best.von + 300; }
          return { von: best.von, bis: best.bis };
        }
        var z0 = wahl(16, mitte - rand, mitte - spiel, mitte - rand, true), z1 = wahl(mitte + rand, w - 16, mitte + rand, mitte + spiel, false);
        if (!z0 || !z1) return null;
        return { z: [z0, z1], d: (mitte - rand - z0.bis) + (z1.von - mitte - rand) };
      }
      /* Möglichkeiten: auf dem Hügel – oder unten im Schnee (grosse, mittlere, kleine Sprünge; zuletzt etwas kleiner) */
      var best = null, kand = [{ tief: false, k: ksB, hf: 1, extra: 0 }], kk;
      [[1, 15], [.6, 25], [.35, 35]].forEach(function(c){ kand.push({ tief: true, k: ksB, hf: c[0], extra: c[1] }); });
      for (kk = ksB * .92, i = 0; kk >= .64; kk -= .06, i++) kand.push({ tief: true, k: kk, hf: .25, extra: 45 + 5 * i });
      kand.forEach(function(c){
        if (best && best.d === 0) return;                                  // Mitte schon gefunden
        var g = h - FUSS * c.k, res = c.tief ? zonen(g - (67 + 13 * c.hf) * c.k, g + 2 * c.k, c.k) : zonen(kamm - 80 * ksB, kammUnten, ksB);
        if (!res) return;
        var wert = res.d + c.extra;
        if (!best || wert < best.wert) best = { wert: wert, d: res.d, z: res.z, c: c };
      });
      if (!best) return { modus: 'aus', z: null };
      /* Unterkante des Inhalts zwischen den Kindern (für die Flughöhe des Schneeballs) */
      var c = best.c, von = best.z[0].von, bis = best.z[1].bis, boden0 = c.tief ? h - FUSS * c.k : 1e9, dk = -1e9;
      if (!c.tief) for (x = von; x <= bis; x += 16) boden0 = Math.min(boden0, boden(x));
      teile.forEach(function(e){ if (e.r > von && e.l < bis && e.t < boden0 && e.b < boden0 - 24 * c.k) dk = Math.max(dk, e.b); });
      return { modus: best.z.map(function(z){ return Math.round(z.von / 24) + ',' + Math.round(z.bis / 24); }).join(',') +
                      (c.tief ? ' unten ' + Math.round(c.k * 20) + ',' + Math.round(c.hf * 10) : ''),
               z: best.z, tief: c.tief, k: c.k, hf: c.hf, decke: dk };
    }
    // Eine Runde dauert 5,2 s. Die beiden Würfe ergeben eine nahtlose Schleife.
    const K=2.42,P=Math.PI,T=10.4,D=5.2
    const {sin,cos,abs,min,max,sqrt,atan2,acos}=Math
    const sat=x=>min(1,max(0,x)),mix=(a,b,f)=>a+(b-a)*f,glatt=t=>sat(t)**2*(3-2*sat(t)),step=(t,a,b)=>glatt((t-a)/(b-a)),pulse=(t,a,b,c,d)=>step(t,a,b)-step(t,c,d),arc=x=>4*sat(x)*(1-sat(x))
    function at(x,y,a,fn,sx=1,sy=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(sx,sy);fn();ctx.restore()}
    function paint(shape,col,line,w=1){if(col){ctx.fillStyle=col;ctx.fill(shape)}if(line){ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke(shape)}}
    const path=(d,...a)=>paint(new Path2D(d),...a)
    function oval(x,y,w,h,...a){let b=new Path2D();b.ellipse(x,y,w,h,0,0,2*P);paint(b,...a)}
    function rect(x,y,w,h,r,...a){let b=new Path2D();if(b.roundRect)b.roundRect(x,y,w,h,r);else b.rect(x,y,w,h);paint(b,...a)}
    const pen=(d,c,w)=>path(d,null,c,w)
    function stroke(pts,c,w){let b=new Path2D();b.moveTo(...pts[0]);for(let v of pts.slice(1))b.lineTo(...v);paint(b,null,c,w)}
    function grad(a,b,y,v,x=0,u=0){let g=ctx.createLinearGradient(x,y,u,v);g.addColorStop(0,a);g.addColorStop(1,b);return g}
    const winterLooks=[
    {coat:'#f85032',hi:'#ff8150',dark:'#b52f22',trim:'#8e3324',hat:'#ffba2c',hc:'#ffdf67',edge:'#df8623',scarf:'#2267bc',sc:'#489ef0',sd:'#164888',hair:'#813922',skin:'#ffd2aa',shade:'#ec956a',cheek:'#f88470',pants:'#243860',legs:'#374f7b',shoe:'#673d31'},
    {coat:'#2474db',hi:'#50a1fc',dark:'#17489f',trim:'#163d84',hat:'#e64077',hc:'#ff88a5',edge:'#b61e5b',scarf:'#ffb824',sc:'#ffe05e',sd:'#d18208',hair:'#2a1c2a',skin:'#b77349',shade:'#834025',cheek:'#d75c4f',pants:'#2f394b',legs:'#435574',shoe:'#403241'}]
    /* Frühling, Sommer, Herbst (19.12.2026): dieselben zwei Kinder, angezogen für die Jahreszeit.
       hut: muetze (mit Bommel, Winter) · muetze-ohne · cap · sonnenhut · keiner – aermel/hose: lang oder kurz – haende: handschuh oder haut
       schuh: stiefel (Winter) · turnschuh · gummistiefel – schal: true/false – ballon: Farbe der Wasserbombe */
    const KIND0={hair:'#813922',skin:'#ffd2aa',shade:'#ec956a',cheek:'#f88470'},KIND1={hair:'#2a1c2a',skin:'#b77349',shade:'#834025',cheek:'#d75c4f'}
    const saisonLooks={
    fruehling:[
     Object.assign({coat:'#2f9e63',hi:'#5fd08f',dark:'#1d6e43',trim:'#145234',hat:'#e8463c',hc:'#ff7a6b',edge:'#b8302a',scarf:'#2f9e63',sc:'#5fd08f',sd:'#1d6e43',pants:'#33558f',legs:'#4a6fae',shoe:'#e8463c',
       hut:'cap',aermel:'lang',haende:'haut',hose:'lang',schuh:'turnschuh',schal:false},KIND0),
     Object.assign({coat:'#f06595',hi:'#ff9cc0',dark:'#c2255c',trim:'#a61e4d',hat:'#f06595',hc:'#ff9cc0',edge:'#c2255c',scarf:'#f06595',sc:'#ff9cc0',sd:'#c2255c',pants:'#5c4b99',legs:'#7563b8',shoe:'#3b82d6',
       hut:'keiner',aermel:'lang',haende:'haut',hose:'lang',schuh:'turnschuh',schal:false},KIND1)],
    sommer:[
     Object.assign({coat:'#ef4444',hi:'#ff7b6b',dark:'#b91c1c',trim:'#ffffff',hat:'#2563eb',hc:'#60a5fa',edge:'#1e40af',scarf:'#ef4444',sc:'#ff7b6b',sd:'#b91c1c',pants:'#1e3a8a',legs:'#2f4fa8',shoe:'#2563eb',
       hut:'cap',aermel:'kurz',haende:'haut',hose:'kurz',schuh:'turnschuh',schal:false,ballon:'#3d9cf0'},KIND0),
     Object.assign({coat:'#facc15',hi:'#fde68a',dark:'#ca8a04',trim:'#16a34a',hat:'#f3d58a',hc:'#fff0c2',edge:'#c9a45c',band:'#e8463c',scarf:'#facc15',sc:'#fde68a',sd:'#ca8a04',pants:'#0f766e',legs:'#14918a',shoe:'#f472b6',
       hut:'sonnenhut',aermel:'kurz',haende:'haut',hose:'kurz',schuh:'turnschuh',schal:false,ballon:'#ff5d8f'},KIND1)],
    herbst:[
     Object.assign({coat:'#fcc419',hi:'#ffe066',dark:'#d19a00',trim:'#9c7200',hat:'#c92a2a',hc:'#f25555',edge:'#8f1d1d',scarf:'#7048e8',sc:'#9775fa',sd:'#4c2fb5',pants:'#343a5a',legs:'#454c72',shoe:'#d6336c',
       hut:'muetze-ohne',aermel:'lang',haende:'haut',hose:'lang',schuh:'gummistiefel',schal:true},KIND0),
     Object.assign({coat:'#e8590c',hi:'#ff8a3d',dark:'#a8400a',trim:'#7a2e06',hat:'#e8590c',hc:'#ff8a3d',edge:'#a8400a',scarf:'#2b8a3e',sc:'#51cf66',sd:'#1b5e2a',pants:'#3a3f4f',legs:'#4c5366',shoe:'#2b8a3e',
       hut:'keiner',aermel:'lang',haende:'haut',hose:'lang',schuh:'gummistiefel',schal:true},KIND1)]
    }
    const looks=W?winterLooks:saisonLooks[S]
    const dir=i=>1-2*i
    const startX=[0,0],endX=[0,0]
    let scale=1
    function ground(x){return (tief?h-FUSS*ks:boden(x*scale))/scale}
    // Die Laufphase folgt der zurückgelegten Strecke, damit die Stiefel nicht rutschen.
    // Vier kurze Schritte. Der belastete Schuh bleibt bis zum nächsten Abdruck im Schnee stehen.
    function jog(t,i){
      const back=t>=D,u=t%D,sgn=back?-1:1
      const from=back?endX[i]:startX[i],to=back?startX[i]:endX[i]
      const dt=(u-(i===0?.05:.21))/(i===0?1.10:1.03),f=sat(dt)
      const dist=abs(to-from)/K,stage=4*f,n=min(3,Math.floor(stage)),z=stage-n
      const stride=dist/4,stance=min(5.4,stride*.46)
      const progress=(stage-.19*sin(2*P*z)/(2*P))*stride
      const x=from+dir(i)*sgn*K*progress
      const moving=(i===0?.94:1)*pulse(dt,-.075,.22,.8,1.08)
      const feet=[0,1].map(j=>{
        let first=sgn===1?0:1
        const foot=j===first?0:1
        const stop=idx=>idx<0?(foot?stance:-stance):idx>1?dist+(foot?stance:-stance):(idx+1.48)*stride
        let pos,up=0,tilt=0
        if(n%2===foot){
          const swing=step(z,.025,.97)
          pos=mix(stop(n-2),stop(n),swing)
          up=sin(P*z)*min(6.9,dist*.17)*(.78+.27*cos(P*z))
          tilt=sgn*sin(P*z)*(.15+.53*cos(P*z))
        }else pos=stop(n-1)
        const fx=sgn*(pos-progress)
        return [fx,(ground(x+fx*dir(i)*K)-ground(x))/K-up,tilt]
      })
      return {x,f,phase:stage*P,m:moving,sgn,feet,stance}
    }
    // Schnee holen, formen, ausholen, werfen. Der Blick und die Reaktion folgen dem Ball.
    function pose(i,t){
      t=(t+T)%T
      let shot=t>=D?1:0,u=t%D,thrower=i===shot,j=jog(t,i),{x,phase,m,sgn}=j
      let air=0,duck=0,prep=0,winding=0,release=0,finish=0,hit=0,joy=0,brace=0,hold=false,packing=0,raise=0,blink=0
      let wave=sin(4*P*t/T+i*1.7),sw=sin(phase),stride=cos(phase-.32)
      if(thrower){
          duck=pulse(u,1.11,1.53,1.72,2.12)
          prep=pulse(u,1.18,1.5,2.22,2.55)
          packing=pulse(u,1.7,2.1,2.23,2.48)
          winding=pulse(u,2.22,2.59,2.64,2.86)
          release=pulse(u,2.61,2.85,2.85,3.17)
          finish=pulse(u,2.81,3.12,3.14,3.55)
          hold=u>=1.6&&u<2.84
          joy=pulse(u,3.92,4.22,4.52,4.97)
          raise=joy*(shot?.36:.07)
      }else{
          brace=.62*pulse(u,1.54,2.33,2.77,3.27)
          if(!shot){
              duck=pulse(u,3.11,3.51,3.71,4.04)
              joy=pulse(u,4.02,4.25,4.58,5.05)
              raise=.72*joy
              air=arc((u-4.14)/.49)*8.8
              duck+=.35*pulse(u,4.02,4.12,4.12,4.22)+.28*pulse(u,4.6,4.68,4.68,4.87)
          }else{
              hit=pulse(u,3.59,3.77,3.82,4.22)
              air=arc((u-3.6)/.32)*1.8
              duck=.32*pulse(u,3.88,3.99,4,4.24)
              joy=pulse(u,4.19,4.34,4.75,5.09)
              raise=joy*.28
          }
          blink=duck+hit
      }
      const settling=sin(2*phase-.6)*m
      let crouch=duck,body=.035+.20*m*sgn+.13*brace+.91*crouch-.30*winding+.33*release+.22*finish-.3*hit+.046*joy*sin(u*16)+.014*wave
      air*=SPR
      let hx=-5.8*crouch-3*winding+3.7*release+2.5*finish-1.9*hit+.4*settling
      let hy=-21.7+11.9*crouch+1.55*m*stride*stride+1.55*brace+.32*wave+.54*joy*sin(16*u)+1.3*winding+1.2*finish
      let sx=hx+17.35*sin(body),sy=hy-17.35*cos(body)
      let hdir=thrower?0:sin(P*sat((u-2.84)/.82))
      let angle=.015+.16*body+.54*prep-.27*packing-.33*hdir-.13*hit+.05*joy*sin(16*u)+.02*wave-.03*settling
      if(!thrower)angle+=.16*duck
      if(thrower)angle-=.14*pulse(u,2.51,2.8,3.1,3.3)
      let feet=j.feet.map(([fx,fy,tilt],n)=>{
        // Leichter Ausfallschritt vor dem Wurf. Die hintere Ferse löst sich beim Nachschwingen.
        const stepOut=thrower?pulse(u,2.03,2.47,3.38,3.9):pulse(u,1.36,1.79,4.15,4.76)
        const load=thrower?pulse(u,2.68,2.93,3.11,3.48):0
        const reach=thrower?3.3:2.3
        const side=n?1:-1
        let ahead=fx+side*stepOut*reach
        if(n)fy-=sin(stepOut*P)*2.3
        else{tilt+=.47*load;fy-=2.7*load}
        fy-=side*air*.16
        tilt+=air*.04
        return [ahead,fy,tilt]
      })
      let arms=[0,1].map(n=>{
          let side=n?1:-1,X=sx+(n?7:1.5)+side*.6*wave,Y=sy+(n?13.7:15.6)
          function aim(a,b,q){X=mix(X,a,q);Y=mix(Y,b,q)}
          aim(sx+3+side*11*stride,sy+9-side*3*stride,m)
          aim(sx+(n?13:7),sy+(n?1:5),brace)
          if(thrower){
            aim(sx+(n?10:4),mix(sy+6,-2.45,crouch),prep)
            aim(sx+(n?13:6)+side*.92*cos(26*u),sy+4+.75*sin(u*26),packing)
            aim(sx+(n?16:-13),sy+(n?1:-8),winding)
            aim(sx+(n?-6:14),sy+(n?10:-8.3),release)
            aim(sx+(n?-7:14),sy+(n?12:6),finish)
            if(!n&&u>=2.64&&u<=2.84){let a=step(u,2.64,2.84);X=sx+mix(-13,14,a);Y=sy-8.3-10.3*sin(P*a)}
          }else{
            aim(sx+(n?8:-5),sy-9,Math.pow(min(1,duck),2))
            aim(sx+(n?14:9),sy+3,shot?pulse(u,3,3.51,3.57,3.8):0)
            aim(sx+(n?12:-13),sy-7,hit)
          }
          aim(sx+(n?12:4),sy+6+sin(16*u),joy)
          aim(sx+side*(11+1.2*sin(23*u)),sy-12,raise)
          return [X,Y]
      })
      return {i,t,u,x,y:ground(x)-K*air,air,hx,hy,sx,sy,body,angle,feet,arms,look:looks[i],phase,m,sgn,joy,hit,duck,hold,blink:blink>.63||joy>.68||((t+i*.91)%2.6>2.49),winding,release,thrower,prep,packing,brace,raise}
    }
    // Knie und Ellbogen aus Fuss- und Handposition bestimmen.
    function joint(a,b,len,sign){
      let x=b[0]-a[0],y=b[1]-a[1],ang=atan2(y,x)+sign*acos(min(1,Math.hypot(x,y)/2/len))
      return [a[0]+len*cos(ang),a[1]+len*sin(ang)]
    }
    function ball(x,y,r){
      oval(x,y,r,r,grad('#ffffff','#c6dcf5',y,y+r),'#7da6cc',r*.14)
      oval(x-r*.23,y-r*.2,r*.55,r*.48,'#fff')
    }
    // Was die Kinder werfen: Winter Schneeball, Frühling eine Handvoll Blüten, Sommer Wasserbombe, Herbst eine Handvoll Laub.
    function projektil(x,y,r,wer,dreh=0){
      if(W){ball(x,y,r);return}
      if(r<=.05)return
      if(S==='sommer'){
        const c=looks[wer].ballon
        at(x,y,dreh*.15,()=>{
          oval(-r*1.12,0,r*.26,r*.22,c)
          oval(0,0,r*1.12,r,grad('#ffffffcc',c,-r,r*.4),'#00000030',r*.12)
          oval(r*.28,-r*.36,r*.36,r*.2,'#ffffffb0')
        })
      }else if(S==='fruehling'){
        for(let k=0;k<6;k++)blattBild(x+cos(k*1.05+dreh)*r*.55,y+sin(k*1.05+dreh)*r*.5,r*.75,k*1.05+dreh+P/2,1,k)
        oval(x,y,r*.32,r*.32,'#ffd43b')
      }else{
        for(let k=0;k<4;k++)laubBild(x+cos(k*1.6+dreh)*r*.45,y+sin(k*1.6+dreh)*r*.4,r*.95,k*1.6+dreh,1,k*3+wer)
      }
    }
    function blattBild(x,y,r,rot,fl,k){const sp=blattSp[k%blattSp.length];if(sp)at(x,y,rot,()=>ctx.drawImage(sp,-r,-r,2*r,2*r),fl,1)}
    function laubBild(x,y,r,rot,fl,k){const sp=laubSp[k%laubSp.length];if(sp)at(x,y,rot,()=>ctx.drawImage(sp,-r,-r,2*r,2*r),fl,1)}
    function limb(a,b,d,col,hi,w){stroke([a,b,d],col,w);stroke([a,b,d],hi,w*.8)}
    // Treffer auf der Jacke: Schnee, Blüten, Wasserflecken oder Laubstückchen
    const TREFFER={winter:()=>'#fff',fruehling:q=>q%2?'#ffc8e0':'#ffffff',sommer:q=>q%3?'#2f86d699':'#9fd6ffcc',herbst:q=>LAUBFARBEN[q%LAUBFARBEN.length]}
    // Kleidung, Schal und Mützen folgen der Körperbewegung.
    function kid(o){
      const {i,t,u,x,y,hx,hy,sx,sy,body,angle,feet,arms,look:L,phase,m,sgn,joy,hit,duck,blink,winding,thrower,prep,packing,raise}=o
      let bounce=sin(phase*2-1.3)*m+.6*o.release-.4*winding,wind=m*sgn,flow=sin(t/T*P*6+i)
      const schal=W||L.schal
      function arm(n){
          let a=[sx+(n?2:-2.5),sy+1.7],d=arms[n],b=joint(a,d,9.2,1)
          let col=n?L.dark:L.coat
          if(!W&&L.aermel==='kurz'){
            // T-Shirt: kurzer Ärmel, darunter der nackte Arm
            limb(a,b,d,L.shade,L.skin,5.6)
            let e=[mix(a[0],b[0],.72),mix(a[1],b[1],.72)]
            stroke([a,e],L.dark,7.8);stroke([a,e],col,6.4)
          }else{
            limb(a,b,d,L.dark,col,6.7)
            stroke([b,[mix(b[0],d[0],.76),mix(b[1],d[1],.76)]],n?L.dark:L.hi,3.9)
          }
          at(...d,atan2(d[1]-b[1],d[0]-b[0]),()=>{
            if(!W&&L.haende==='haut'){
              if(L.aermel!=='kurz')rect(-4.3,-3.1,3.3,6.2,1.2,L.dark)
              oval(.5,0,3.1,2.8,L.skin,L.shade,.5)
              oval(-.2,-2.3,1.35,1.1,L.skin)
              return
            }
            rect(-4,-3.3,3.5,6.6,1.2,L.sd)
            oval(.5,0,4,3.5,n?L.sd:L.scarf)
            oval(0,-2.7,1.6,1.4,n?L.sd:L.scarf)
            oval(1.3,-1.2,1.8,.88,'#ffffff44')
          })
      }
      function boot(n){
        let a=[hx+(n?1.5:-1.6),hy],d=[feet[n][0],feet[n][1]-2.6],b=joint(a,d,10.85,-1)
        if(!W&&L.hose==='kurz'){
          // kurze Hose, nackte Beine, weisse Socken
          limb(a,b,d,L.shade,L.skin,5.5)
          let e=[mix(a[0],b[0],.8),mix(a[1],b[1],.8)]
          stroke([a,e],L.pants,8);stroke([a,e],n?L.pants:L.legs,6.7)
          stroke([[mix(b[0],d[0],.78),mix(b[1],d[1],.78)],d],'#f4f6fa',5.4)
        }else limb(a,b,d,L.pants,n?L.pants:L.legs,7.1)
        at(...feet[n],()=>{
          if(!W&&L.schuh==='turnschuh'){
            rect(-3.5,-5,9.8,4.8,2.3,L.shoe)
            rect(-3.9,-1.8,10.8,2.2,1,'#f4f6fa')
            rect(-3.9,-.5,10.8,.9,.45,'#00000026')
            pen('M-.4 -4.3l2 .9M1.5 -4.6l2 .9','#ffffffcc',.6)
            return
          }
          if(!W&&L.schuh==='gummistiefel'){
            rect(-3.6,-10.4,7.2,9.8,1.8,L.shoe)
            rect(-3.9,-5,10.6,5.2,2.3,L.shoe)
            rect(-4,-1.5,11,1.9,.85,'#1d1f2b')
            rect(-2.5,-9.6,1.5,6.6,.75,'#ffffff4d')
            return
          }
          rect(-3.7,-7.2,7.1,6.8,2,L.shoe)
          rect(-4.1,-7.3,8,2.3,1.1,n?'#d2d5e7':'#faffff')
          rect(-3.9,-4.8,10.7,5,2.3,L.shoe)
          rect(-4,-1.5,11.1,1.9,.85,'#19273e')
          rect(-2,-4.1,4.4,1.2,.6,'#ffffff44')
        })
      }
      at(x,y,0,()=>{
        boot(1);boot(0);arm(1)
        if(schal)at(sx-4,sy-1,0,()=>{
            let end=-10-5*wind-1.9*flow+1.2*winding-2.2*o.release,down=9-5*m+flow*1.6+1.3*bounce-6*duck
            let pathD='M1 0 Q-5 -3 -8 '+(down*.55)+' T'+end+' '+down
            pen(pathD,L.sd,5.3);pen(pathD,L.scarf,4.4)
            at(end,down,-.24,()=>{for(let x=-1;x<3;x+=1.6)stroke([[x,1],[x-1,3.7]],L.sc,1.1)})
        })
        at(hx,hy,body,()=>{
          let coat='M-7 1 Q-9 -5 -7 -14 Q-6 -18 0 -18 Q6 -18 7 -14 Q10 -3 8 1 Q2 4 -7 1Z'
          path(coat,grad(L.dark,L.hi,0,-9,-6,6),L.dark,.85)
          ctx.clip(new Path2D(coat))
          if(W){
            for(let z=-10;z<=1;z+=5){pen('M-10 '+z+' q12 3 21 0',L.dark,.8);pen('M-10 '+(z+1)+' q12 3 21 0','#ffffff38',.7)}
            pen('M4 -16 Q6 -8 5 3',L.trim,1.3)
            pen('M4.7 -16 Q6.7 -8 5.7 3','#ffedac',.6)
            pen('M-5 -6l3 4',L.trim,1.15)
            pen('M-4 -6l3 4',L.hi,.56)
          }else if(S==='sommer'){
            // T-Shirt mit Streifen und rundem Ausschnitt
            pen('M-10 -9 q12 3 21 0',L.trim,2.4)
            pen('M-3.4 -17.8 q3.4 3 6.8 0',L.dark,1.2)
          }else if(S==='fruehling'){
            // leichte Jacke mit Reissverschluss und Bund
            pen('M4 -16 Q6 -8 5 3',L.trim,1.2);pen('M4.7 -16 Q6.7 -8 5.7 3','#ffffff70',.5)
            pen('M-5 -6l3 4',L.trim,1.1)
            pen('M-10 -1.4 q12 3 21 0',L.dark,1.6)
          }else{
            // Herbst: Regenjacke mit Knöpfen (Kind 1) oder Pulli mit Bauchtasche (Kind 2)
            if(!i){for(let k=0;k<3;k++)oval(5.2,-13.5+k*5,.9,.9,L.trim);pen('M3.8 -16 Q5.8 -8 4.8 3',L.dark,.8)}
            else pen('M-5 -6 q5 -2.4 10 0 l-1 5 h-8z',L.dark,.95)
            pen('M-10 -1.2 q12 3 21 0',L.dark,1.6)
          }
          if(!thrower && t>=D && u>=3.62){
            const dust=pulse(u,3.62,3.7,4.3,4.98)
            for(let q=0;q<11;q++)oval(6-random(q)*5,-9+7*random(q+8),dust*1.35,dust*1.01,TREFFER[S](q))
          }
        },.97,1.1)
        let bx=sx+.8+sin(body)*5.1,by=sy-8.9+1.55*duck
        if(!schal)at(sx,sy,.12*body,()=>{rect(-2.6,-5.4,5.6,5,2,L.shade)})          // Hals (ohne Schal sichtbar)
        at(bx,by,angle,()=>{
            if(i){for(let n=0;n<6;n++)oval(-7+4*cos(n*1.2),3+4*sin(n*1.2),3.5,3.8,L.hair)}
            oval(-1,0,11.1,10.7,L.hair)
            oval(2,.65,9.7,9.4,grad(L.skin,L.shade,1,10))
            oval(11.05,2.5,1.7,1.54,L.skin)
            oval(-4,2.8,2.6,2.8,L.skin);oval(-4,2.8,1.6,1.65,L.shade)
            oval(3.9,4.4,2.35,1.43,L.cheek)
            if(blink)pen('M4.2 2 Q6 -.2 7.8 2','#261d2b',1.2)
            else{oval(6,1.2,1.15,1.66,'#261d2b');oval(6.35,.53,.46,.50,'#fff')}
            pen('M4 -1.8 Q5.5 -2.8 7.9 -2.1',L.hair,.8)
            if(joy>.18||hit>.2){oval(7.6,6,1.65,1.5,'#5a2930');oval(7.4,6.65,1.05,.61,'#ff8781')}
            else pen('M6 5.75 Q7.3 7.2 9.15 5.35','#653238',.85)
            path('M-9 2Q-4 0 -2 3Q0 2 .8 -2L5 -3L3 -6L-10 -6Z',L.hair)
            if(i)for(let v=0;v<5;v++)oval(-7+v*2.42,-2.7+sin(v*1.4),1.95,1.9,L.hair)
            if(!W&&L.hut==='keiner'){
              // ohne Mütze: Haare oben (Kind 2 mit Locken)
              if(i)for(let v=0;v<6;v++)oval(-8.5+v*3.3,-9.6+1.3*sin(v*1.9),2.9,2.7,L.hair)
              else path('M-10 -4 Q-8 -12.5 1 -12.2 Q9 -11.8 10.6 -4.5 Q6 -9 1 -8.6 Q-5 -8.4 -10 -4Z',L.hair)
              return
            }
            at(-1,-3,-.05+.045*bounce-.06*wind,()=>{
              if(!W&&L.hut==='cap'){
                // Dächlikappe, Schild nach vorne
                path('M-11.6 -.4 Q-12.2 -12 -1 -12.9 Q10 -12.7 11.3 -.4 Z',grad(L.hc,L.hat,-12,-1),L.edge,.6)
                pen('M-1 -12.7 Q0 -6 -.4 -.6',L.edge,.55)
                path('M7 -2.1 Q14.5 -3.4 17.6 -.5 Q13 1.4 7 .5 Z',L.edge)
                oval(-1,-12.6,1.7,1.05,L.edge)
                return
              }
              if(!W&&L.hut==='sonnenhut'){
                // Strohhut mit breiter Krempe und Band
                oval(.5,-1.3,17.5,3.7,grad(L.hc,L.hat,-5,2),L.edge,.6)
                path('M-8.6 -1.8 Q-9 -11.8 .4 -12.3 Q9.4 -11.8 9 -1.8 Z',grad(L.hc,L.hat,-12,-1),L.edge,.6)
                rect(-8.8,-5.2,17.8,3,1.3,L.band)
                for(let a=-14;a<=15;a+=4.2)pen('M'+a+' -2.2l1.6 2',L.edge+'88',.5)
                return
              }
              path('M-12 0Q-13 -11 -3 -13Q9 -14 12 0Z',grad(L.hc,L.hat,-11,-1),L.edge,.55)
              for(let a=-7;a<=8;a+=5)pen('M'+a+' -2 Q'+a+' -9 -2 -12','#fff5ce65',.85)
              rect(-12.8,-4,25.5,5.7,2.45,L.edge)
              rect(-12.7,-4.45,25.35,4.55,2,L.hat)
              for(let a=-10;a<12;a+=2.6)pen('M'+a+' -3.2v2.3',L.edge,.76)
              pen('M-11 -5Q1 -8 11 -5','#ffefd8cc',1.2)
              if(!W&&L.hut==='muetze-ohne')return
              let xc=-3.5-2*wind+1.2*bounce+flow*.4
              oval(xc,-13.4+bounce*.7,4.2,4.15,'#d8e6f3')
              oval(xc-.6,-14.2+bounce*.7,3.75,3.6,'white')
            })
        },.79,.83)
        if(schal)at(sx,sy,.12*body,()=>{
            rect(-8,-3.8,17.3,6.2,3.1,L.sd);rect(-8,-4.5,17.3,5.1,2.5,L.scarf)
            rect(-6,-3.8,13,1.5,.75,L.sc)
            for(let j=0;j<2;j++)rect(2+2.3*j,-4.5,1.2,5,1,'#fffcdf')
        })
        // Beim Ausatmen löst sich eine kleine Wolke in der kalten Luft auf (nur im Winter).
        const breath=((t+.45+i*.93)%2.6)/.86
        if(W && breath<1 && m<.25 && duck<.2){
          ctx.save();ctx.globalAlpha*=.52*sin(P*breath)
          for(let k=0;k<4;k++){
            let z=1+3.2*breath
            oval(bx+9+breath*(11+k*2),by+4-breath*(3+k*1.6)+sin(k*4),z*1.25,z,'#fff')
          }
          ctx.restore()
        }
        if(o.hold&&o.u<2.36)projektil(arms[0][0]+3,arms[0][1]-.8,3.4*step(u,1.6,1.84),i)
        arm(0)
        if(o.hold&&o.u>=2.36)projektil(arms[0][0]+3,arms[0][1]-.8,3.4,i)
      },dir(i)*K,K)
    }
    
    function random(i){let b=sin(i*137.22+54)*21835.111;return b-Math.floor(b)}
    function burst(x,y,dt,size,n=17){
      if(!W)return saisonBurst(x,y,dt,size,n)
      if(dt<0||dt>.6)return
      for(let i=0;i<n;i++){
        let a=random(i+9)*P*.96+P*.02,d=dt/(.27+.32*random(2*i))
        if(d<=0||d>=1)continue
        let v=size*(.32+random(i-14))*d
        ctx.save();ctx.globalAlpha*=1-d*d
        let r=(1.2+random(i+3)*3.4)*(1-d*.7)
        oval(x+cos(a)*v,y-sin(a)*v+size*d*d*.65,r,r,'#fff','#b7d0e599',.95);ctx.restore()
      }
    }
    // Frühling und Herbst: Blüten oder Blätter fliegen auseinander und flattern langsam hinunter.
    // Sommer: Wasser spritzt und bildet eine kleine Pfütze.
    function saisonBurst(x,y,dt,size,n){
      const life=S==='sommer'?.7:S==='fruehling'?1.2:1.3
      if(dt<0||dt>life)return
      for(let i=0;i<n;i++){
        let a=random(i+9)*P*.96+P*.02,d=dt/(life*(.55+.45*random(2*i)))
        if(d<=0||d>=1)continue
        ctx.save();ctx.globalAlpha*=1-d*d*d
        if(S==='sommer'){
          let v=size*(.32+random(i-14))*min(1,d*1.5)
          let r=(1.1+random(i+3)*2.2)*(1-d*.45)
          oval(x+cos(a)*v,y-sin(a)*v*1.25+size*d*d*1.3,r*.8,r,'#a8dcff','#2f86d6',.55)
        }else{
          let e=1-(1-min(1,d*2.2))**2,v=size*(.3+random(i-14))*e
          let px=x+cos(a)*v+sin(d*9+i)*size*.06,py=y-sin(a)*v*.9+size*d*d*.55
          let rot=i*1.7+d*(4+random(i)*5),fl=cos(d*12+i);if(abs(fl)<.15)fl=fl<0?-.15:.15
          if(S==='fruehling')blattBild(px,py,1.5+random(i+3)*1.6,rot,fl,i)
          else laubBild(px,py,2.3+random(i+3)*2.3,rot,fl,i)
        }
        ctx.restore()
      }
      if(S==='sommer'&&n>=20){
        ctx.save();ctx.globalAlpha*=.55*(1-dt/life);oval(x,y+3,size*.34*min(1,dt*5),size*.055,'#4f9fe0');ctx.restore()
      }
    }
    // Schatten unter den Kindern: bläulich im Schnee, grünlich auf der Wiese, bräunlich im Laub
    const SCHATTEN={winter:['#678eb534','#779acc33'],fruehling:['#2f6b2a33','#3d7a3330'],sommer:['#3d6b2033','#4a7a2a30'],herbst:['#7a4a1a33','#8a5a2a30']}[S]
    
    function spiel(t,dpr){
      scale=ks/K
      for(let i=0;i<2;i++){
          let zone=paar[i],mid=(zone.von+zone.bis)/2
          let span=min((i===0?24:21)*ks,(zone.bis-zone.von)*.315)
          startX[i]=(mid-dir(i)*span)/scale
          endX[i]=(mid+dir(i)*span)/scale
      }
      ctx.setTransform(dpr*scale,0,0,dpr*scale,0,0)
      ctx.globalAlpha=kAlpha
      ctx.lineJoin=ctx.lineCap='round'
      let a=t>=D?1:0,u=t%D
      for(let i=0;i<2;i++){
          let o=pose(i,t)
          for(let j=0;j<4;j++){
              let when=(i===0?.05:.21)+(j+1)*.25*(i===0?1.1:1.03),ft=(j+a)%2
              let elapsed=u-when
              if(elapsed<0||elapsed>=2.6)continue
              let then=jog(a*D+when,i),fx=then.x+dir(i)*K*then.feet[ft][0]
              if(W){
                  ctx.save();ctx.globalAlpha*=.48*(1-elapsed/2.6);oval(fx,ground(fx)+2+ft*4,9,2.35,'#9dbad9');ctx.restore()
                  burst(fx,ground(fx),elapsed,21,6)
              }else if(S==='herbst')burst(fx,ground(fx),elapsed,18,3)       // Laub raschelt unter den Füssen
          }
          let width=K*(15+o.duck*2-o.air*.46)
          oval(o.x,ground(o.x)+1,width,5,SCHATTEN[0])
          oval(o.x,ground(o.x),width*.76,3.5,SCHATTEN[1])
          kid(o)
          if(W)for(let [dx,dy] of o.feet)if(dy>-.9&&o.air<1){const xx=o.x+dir(i)*dx*K;oval(xx,ground(xx)+2,11,2.1,"#e8f4ffd1")}
          if(i===a&&S!=='sommer')burst(o.x+dir(i)*K*13,ground(o.x)-3,u-1.53,29,9)
          if(i!==a&&!a)burst(o.x,ground(o.x)-2,u-4.62,30,9)

      }
      if(u<2.84||u>(W?4.72:5.15))return
      let w=pose(a,a*D+2.84),z=pose(1-a,a*D+3.62),sx=w.x+dir(a)*K*(w.arms[0][0]+3),sy=w.y+K*(w.arms[0][1]-.8)
      let ex=z.x-dir(a)*K*6,ey=z.y-K*(a?29:57)
      let g=(u-2.84)/.78,high=min(a?98:82,43+abs(ex-sx)*.054)
      // Platz unter dem Inhalt und hinter dem ausweichenden Kind berücksichtigen.
      let ceiling=decke/scale+5*K
      high=max(0,min(high,min(sy,ey)-ceiling))
      const xat=v=>mix(sx,ex,v)
      const yat=v=>mix(sy,ey,v)-4*high*v*(1-v)
      let limit=1
      let landX=ex,landY=ey
      if(!a){
          const edge=min(xat(1.42),window.innerWidth/scale-7*K)
          let lo=1,hi=1.42
          for(let k=0;k<9;k++){
              let mid=(lo+hi)/2
              if(yat(mid)<ground(xat(mid))-5&&xat(mid)<edge)lo=mid;else hi=mid
          }
          limit=hi;landX=xat(limit);landY=ground(landX)-5
      }
      function height(v){
          if(v<=1||a)return yat(v)
          let z=(v-1)/(limit-1)
          return yat(v)+(landY-yat(limit))*z*z
      }
      if(g>=0&&g<limit){
          projektil(xat(g),height(g),K*3.4,a,g*7)
      }
      burst(landX,landY,(g-limit)*.78,a?78:66,a?30:24)
    
    }
    
    function kinderZeichnen(t, dpr){
      if (!boden) return;
      /* Platz prüfen (alle 0,4 s, weil sich der Inhalt beim Scrollen oder Wechseln des Fachs verschiebt);
         bei einem Wechsel blenden die Kinder kurz aus und am neuen Ort wieder ein */
      var dtk = Math.max(0, Math.min(.2, t - letztT)); letztT = t;
      if (t - letztePruefung > .4 || t < letztePruefung){ letztePruefung = t; ziel = platzSuchen(); if (ziel.modus === modus) decke = ziel.decke; }
      if (ziel && (modus !== ziel.modus)){
        kAlpha -= dtk * 4;
        if (kAlpha <= 0 || modus === null){
          kAlpha = 0; modus = ziel.modus; cv.setAttribute('data-kinder', modus);
          paar = ziel.z;
          if (ziel.z){ tief = ziel.tief; ks = ziel.k; SPR = ziel.hf; decke = ziel.decke; }
        }
      } else if (modus !== 'aus') kAlpha = Math.min(1, kAlpha + dtk * 3);
      if (!paar || modus === 'aus' || kAlpha <= 0) return;
      ctx.save();
      // Eine kurze Pause nach jedem zweiten Wurf verhindert einen mechanischen Gleichschritt.
      const clock=t+0.25*Math.sin(t*.84)+.14*Math.sin(t*1.42)
      try { spiel(clock % T, dpr); } finally { ctx.restore(); }
    }
    function groesse(){
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var soll = !W ? saisonAnzahl() : leise ? Math.round(Math.max(10, Math.min(34, w * h / 32000))) : Math.round(Math.max(40, Math.min(130, w * h / 9000)));
      while (flocken.length < soll) flocken.push(neu(true));
      flocken.length = soll;
      if (!leise) kinderLayout();
    }

    /* ---------- Frühling, Sommer, Herbst: Wiese bzw. Laub auf den Hügeln (Portal-Seite) ----------
       Einmal in ein eigenes Bild gezeichnet (bei jeder Grössenänderung neu) und dann hinter die Kinder kopiert. */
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
          if (t.r < .35) mohn(t.x, t.y, t.s);
          else if (t.r < .75) bluemchen(t.x, t.y, t.s * .85, '#ffd43b', '#f59f00', 5);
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
      if (!leise && boden){ kinderZeichnen(t, dpr); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; }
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
      var blumen = {
        tulpe: function(f){ return '<svg viewBox="0 0 14 26"><path d="M7 26V12" stroke="#3f8f3a" stroke-width="1.8" stroke-linecap="round"/>' +
          '<path d="M7 23Q2 19 3 12.5Q6 16.5 7 19.5Z" fill="#4caf50"/>' +
          '<path d="M2.2 4.6Q1.8 13.2 7 13.4Q12.2 13.2 11.8 4.6L9.6 7.3L7 2.8L4.4 7.3Z" fill="' + f + '" stroke="#00000022" stroke-width=".5"/>' +
          '<path d="M4.1 6.6Q4 10.6 5.9 11.8" stroke="#ffffff99" stroke-width="1" fill="none" stroke-linecap="round"/></svg>'; },
        margerite: function(){ var s = '<svg viewBox="0 0 18 24"><path d="M9 24V11" stroke="#3f8f3a" stroke-width="1.6" stroke-linecap="round"/><path d="M9 20Q13.5 17 14 13Q11 15 9 18Z" fill="#4caf50"/>';
          for (var k = 0; k < 8; k++) s += '<ellipse cx="9" cy="3.3" rx="1.9" ry="3.5" fill="#fff" stroke="#d8cfe0" stroke-width=".45" transform="rotate(' + k * 45 + ' 9 8)"/>';
          return s + '<circle cx="9" cy="8" r="2.5" fill="#ffc83d" stroke="#e39a12" stroke-width=".5"/></svg>'; },
        krokus: function(){ return '<svg viewBox="0 0 12 22"><path d="M6 22V12" stroke="#3f8f3a" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M1.8 5Q1.4 13 6 13.4Q10.6 13 10.2 5Q8.2 7.6 6 2.6Q3.8 7.6 1.8 5Z" fill="#9c6ade" stroke="#00000022" stroke-width=".5"/>' +
          '<path d="M6 5.5V12" stroke="#ffe066" stroke-width="1" stroke-linecap="round"/></svg>'; }
      };
      var orte = [8, 21, 35, 63, 78, 91], arten = ['tulpe', 'margerite', 'krokus', 'margerite', 'tulpe', 'margerite'];
      var tulpen = ['#ef476f', '#ffd166', '#ff8fab'];
      html += '<span class="sd-gras"></span>';
      orte.forEach(function(p, k){
        var art = arten[(k + Math.floor(zz(1) * 3)) % arten.length];
        html += '<span class="sd-blume sd-' + art + '" style="left:' + (p + (zz(k + 2) - .5) * 5).toFixed(1) + '%;--d:' + k * 70 + 'ms;--k:' + (.85 + zz(k + 9) * .3).toFixed(2) + '">' +
          blumen[art](tulpen[Math.floor(zz(k + 5) * 3)]) + '</span>';
      });
      if (id === 'deutsch' || id === 'mi' || id === 'zuletzt')                                     // ein Marienkäfer
        html += '<span class="sd-kaefer" style="left:' + (44 + zz(7) * 10).toFixed(1) + '%"><svg viewBox="0 0 12 9"><circle cx="10" cy="5.2" r="2" fill="#1b1f2e"/>' +
          '<ellipse cx="5.6" cy="5" rx="4.8" ry="3.8" fill="#e03131" stroke="#1b1f2e" stroke-width=".6"/><path d="M5.6 1.3V8.7" stroke="#1b1f2e" stroke-width=".6"/>' +
          '<circle cx="3.6" cy="4" r=".9" fill="#1b1f2e"/><circle cx="7.6" cy="3.9" r=".8" fill="#1b1f2e"/><circle cx="4" cy="6.6" r=".75" fill="#1b1f2e"/><circle cx="7.4" cy="6.5" r=".75" fill="#1b1f2e"/>' +
          '<ellipse cx="4" cy="2.8" rx="1.3" ry=".6" fill="#ffffff66"/></svg></span>';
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
