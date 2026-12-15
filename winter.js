/* =====================================================================
   Lernportal 6b – Winter-Look (15.12.2026)

   Portal-Seite (index.html), zusammen mit winter.css:
   - setzt die Klasse «winter» an <html> (erst dann gelten die Regeln in winter.css)
   - Winterhimmel mit Schneehügeln und gut sichtbarem Schneefall (runde Flocken und Sternflocken),
     alles HINTER dem Inhalt, nie anklickbar
   - Schneehauben auf dem Logo
   - zwei Kinder, die auf dem vorderen Schneehügel herumrennen und sich Schneebälle zuwerfen (seit 15.12.2026, Wunsch René)
   In den Trainern (Seiten mit <html data-fach>, nur winter.js, ohne winter.css): nur wenige, kleine
   Flocken ganz im Hintergrund – sonst bleibt alles gleich (Wunsch René 15.12.: dort, wo die Kinder
   lernen, nur im Hintergrund). Nicht, wenn der Trainer eingebettet ist (z. B. in der Deutsch-Station).
   - Wer am Gerät «Bewegung reduzieren» eingeschaltet hat, sieht den Schnee ohne Bewegung.
   - Der Schneefall läuft nur, solange die Seite sichtbar ist (spart Akku).

   EIN/AUS: Der Winter-Look erscheint bis und mit WINTER_BIS und verschwindet danach von selbst.
   Früher abschalten: Datum in die Vergangenheit setzen (z. B. '2026-01-01').
   Ganz entfernen: in index.html die beiden Zeilen mit «winter.css» und «winter.js» löschen,
   in den Trainern die Zeile mit «winter.js» (unten neben lp-live.js).
   Zum Vergleichen: index.html?winter=aus zeigt das Portal ohne Winter-Look.
   ===================================================================== */
(function(){
  'use strict';
  var WINTER_BIS = '2027-02-28';

  var ende = new Date(WINTER_BIS + 'T23:59:59');
  if (!(new Date() <= ende)) return;
  if (/[?&]winter=aus\b/.test(location.search)) return;

  var root = document.documentElement;
  var imTrainer = root.hasAttribute('data-fach');
  if (!imTrainer) root.classList.add('winter');

  var SVG = 'http://www.w3.org/2000/svg';
  /* Schneehaube für ein Logo-Quadrat (22 × 22, Ecken gerundet), oben leicht überstehend */
  var KAPPE = 'M-.6 7.2C-.6 2 2.6-1.4 7-1.4H15C19.4-1.4 22.6 2 22.6 7.2C21.6 9.4 19.6 8.2 18.2 9C16.6 11.6 14 11.2 13.4 8.9' +
              'C12 7.5 9.8 9.2 7.8 8.7C5.4 8.2 3.8 10.6 1.8 9.7C.4 9.1-.6 8.4-.6 7.2Z';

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

  function himmel(){
    var d = document.createElement('div');
    d.className = 'winter-himmel';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg class="winter-huegel" viewBox="0 0 1200 150" preserveAspectRatio="none">' +
      '<path class="hinten" d="M-6 63C170 24 360 30 560 70S930 34 1206 54V160H-6Z"/>' +
      '<path class="vorne" d="M-6 105C190 78 340 84 520 108S880 76 1206 98V160H-6Z"/></svg>';
    return d;
  }

  /* ---------- Schneefall ---------- */
  function schneefall(leise){
    var cv = document.createElement('canvas');
    cv.className = 'winter-schnee';
    cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext('2d');
    if (!ctx) return cv;
    var mqRuhig = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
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
    }
    function neu(irgendwo){
      var s = !leise && Math.random() < .22;                       // Portal: etwa jede fünfte ist eine Sternflocke
      var r = s ? 6 + Math.random() * 5 : leise ? 1.7 + Math.pow(Math.random(), 1.8) * 2.2 : 2 + Math.pow(Math.random(), 1.6) * 3.6;
      return { s: s, x: Math.random() * w, y: irgendwo ? Math.random() * h : -14 - Math.random() * 40, r: r,
               v: s ? 22 + Math.random() * 16 : leise ? 10 + r * 6 + Math.random() * 5 : 16 + r * 8 + Math.random() * 8,   // Pixel pro Sekunde
               a: 8 + Math.random() * 18, f: .07 + Math.random() * .16, p: Math.random() * 6.283,
               w: Math.random() * 6.283, dw: (Math.random() - .5) * .9 };          // Drehung der Sternflocken
    }

    /* ---------- Kinder mit Schneeballschlacht auf der Schneedecke (nur Portal, Wunsch René 15.12.2026) ----------
       Zwei Kinder auf dem vorderen Schneehügel, jedes in seiner Hälfte. In jeder Runde rennen beide an einen neuen
       Platz, dann holt eines Schnee, holt aus und wirft; das andere hüpft kurz, wenn es getroffen wird. Danach wirft
       das andere zurück. Gezeichnet auf derselben Fläche wie der Schnee, also ebenfalls HINTER dem Inhalt. */
    var LOOKS = [
      { haut:'#f1c7a1', jacke:'#e0533d', muetze:'#f6c343', schal:'#2f6fd6' },
      { haut:'#8d5a3b', jacke:'#2f6fd6', muetze:'#e45a8b', schal:'#f6c343' }
    ];
    var paar = null, boden = null, ks = 1, RUNDE = 4, LAUF = 1.3, WURF = 2.2, AUSWEICH = [1.35, 2.25];
    function glatt(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function zufall(n, k){ var x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }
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
          return r.top + (a.y + (b.y - a.y) * k) / 150 * r.height + 3 * ks;
        }
        return r.top + pts[pts.length - 1].y / 150 * r.height + 3 * ks;
      };
      ks = Math.max(1, Math.min(1.5, r.height / 88));
      /* jedes Kind rennt in seiner Hälfte herum; auf breiten Bildschirmen nicht zu weit auseinander */
      var mitte = w / 2, spiel = Math.min(w * .44, 380);
      paar = [ { look: LOOKS[0], von: mitte - spiel, bis: mitte - Math.max(50, spiel * .28) },
               { look: LOOKS[1], von: mitte + Math.max(50, spiel * .28), bis: mitte + spiel } ];
    }
    /* Plätze eines Kindes (immer gleich für dieselbe Runde – so braucht es keinen gespeicherten Zustand), 0 … 1 in seiner Hälfte:
       zu Beginn der Runde rennen beide an einen neuen Platz; das Kind, das gleich beworfen wird, rennt danach noch einmal weg. */
    function band(n, i){ var r = zufall(n, i + 1); return ((n + i) % 2 === 0) ? .05 + .3 * r : .65 + .3 * r; }   // abwechselnd vorne und hinten
    function platz1(n, i){ return band(n, i); }
    function platz2(n, i){ var b = band(n, i), r = zufall(n + .5, i + 3); return b < .5 ? .5 + .25 * r : .25 + .25 * r; }
    function ende0(n, i){ return (((n % 2) + 2) % 2 === i) ? platz1(n, i) : platz2(n, i); }   // wer wirft, bleibt am 1. Platz
    function px(i, f){ var K = paar[i]; return K.von + f * (K.bis - K.von); }
    function rr(x, y, b, h, r){
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + b - r, y); ctx.quadraticCurveTo(x + b, y, x + b, y + r);
      ctx.lineTo(x + b, y + h - r); ctx.quadraticCurveTo(x + b, y + h, x + b - r, y + h); ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }
    /* Wurfhand in Bildschirm-Koordinaten (a: 0 = hängt, π/2 = nach hinten, π = oben, 3π/2 = nach vorne) */
    function hand(x, y, dir, a){
      return { x: x + ks * (dir * 1 - dir * Math.sin(a) * 10), y: y + ks * (-29 + Math.cos(a) * 10) };
    }
    function kind(x, y, look, dir, pose, dpr){
      var c = pose.hocke || 0, lk = look, a = pose.arm == null ? .3 : pose.arm, lauf = pose.lauf;
      var hopp = (pose.hopp || 0) + (lauf != null ? Math.abs(Math.sin(lauf)) * 2 : 0);
      ctx.setTransform(dpr * ks, 0, 0, dpr * ks, dpr * x, dpr * (y - hopp * ks));
      ctx.rotate(-(pose.kipp || 0) * dir);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var huefte = -15 + c * 6, oben = -33 + c * 7, vor = dir * (c * 2.5 + (lauf != null ? 1.5 : 0));
      /* Beine und Stiefel: beim Rennen schwingen sie gegeneinander */
      ctx.strokeStyle = '#3b4a6b'; ctx.lineWidth = 4.6;
      var fuesse = [];
      [-1, 1].forEach(function(seite){
        var bx = seite * 3;
        if (lauf != null){
          var wi = Math.sin(lauf) * .7 * seite, len = 13;
          var fx = bx * .4 + dir * Math.sin(wi) * len, fy = huefte + Math.cos(wi) * len;
          ctx.beginPath(); ctx.moveTo(bx * .5 + vor, huefte); ctx.lineTo(fx, Math.min(fy, -2.5)); ctx.stroke();
          fuesse.push([fx, Math.min(fy, -2.5) + .7]);
        } else {
          ctx.beginPath(); ctx.moveTo(bx * .7 + vor, huefte); ctx.lineTo(bx + dir * c * 5, (huefte - 2) / 2); ctx.lineTo(bx, -2.5); ctx.stroke();
          fuesse.push([bx, -1.8]);
        }
      });
      ctx.fillStyle = '#2b3040';
      fuesse.forEach(function(f){ ctx.beginPath(); ctx.ellipse(f[0] + dir * 1.4, f[1], 3.6, 2.3, 0, 0, 6.283); ctx.fill(); });
      /* hintere Hand: schwingt beim Rennen mit */
      var sx = dir * 1 + vor, sy = oben + 4, b2 = lauf != null ? -.2 - Math.sin(lauf) * .9 : -.45;
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dir * Math.sin(b2) * 9, sy + Math.cos(b2) * 9); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(sx - dir * Math.sin(b2) * 10, sy + Math.cos(b2) * 10, 2.1, 0, 6.283); ctx.fill();
      /* Jacke */
      ctx.fillStyle = lk.jacke; rr(-7 + vor, oben, 14, huefte - oben + 3, 5); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-7 + vor, huefte - 1, 14, 2.2);
      /* Schal mit Zipfel (weht beim Rennen nach hinten) */
      ctx.fillStyle = lk.schal; rr(-6.5 + vor, oben - 1.5, 13, 4, 2); ctx.fill();
      ctx.strokeStyle = lk.schal; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-dir * 4 + vor, oben + 1);
      if (lauf != null) ctx.lineTo(-dir * 11 + vor, oben + 3 + Math.sin(lauf * 2) * 1.5); else ctx.lineTo(-dir * 6.5 + vor, oben + 8);
      ctx.stroke();
      /* Kopf, Auge, Wange */
      var hx = dir * 1 + vor, hy = oben - 7;
      ctx.fillStyle = lk.haut; ctx.beginPath(); ctx.arc(hx, hy, 6.6, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#1b2433'; ctx.beginPath(); ctx.arc(hx + dir * 3, hy - .3, 1, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(230,90,90,.35)'; ctx.beginPath(); ctx.arc(hx + dir * 2.2, hy + 2.6, 1.6, 0, 6.283); ctx.fill();
      /* Mütze mit Bommel */
      ctx.fillStyle = lk.muetze; ctx.beginPath(); ctx.arc(hx, hy - 1.2, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#f4f7fc'; rr(hx - 7.4, hy - 2.4, 14.8, 3, 1.5); ctx.fill();
      ctx.beginPath(); ctx.arc(hx - dir * 1.5 - (lauf != null ? dir : 0), hy - 9.4, 2.6, 0, 6.283); ctx.fill();
      /* Wurfhand (vorne) */
      if (lauf != null) a = .2 + Math.sin(lauf) * .9;
      var hxw = sx - dir * Math.sin(a) * 10, hyw = sy + Math.cos(a) * 10;
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dir * Math.sin(a) * 9, sy + Math.cos(a) * 9); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(hxw, hyw, 2.2, 0, 6.283); ctx.fill();
      if (pose.ball) schneeball(hxw + dir * 1.5, hyw - 1.5, 2.8);
    }
    function schneeball(x, y, r){
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      if (!dunkel()){ ctx.strokeStyle = 'rgba(80,110,155,.55)'; ctx.lineWidth = .9; ctx.stroke(); }
    }
    function kinderZeichnen(t, dpr){
      if (!paar || !boden) return;
      var n = Math.floor(t / RUNDE), u = t - n * RUNDE;
      var iW = ((n % 2) + 2) % 2, iZ = 1 - iW;                                      // wer wirft in dieser Runde
      /* Plätze: beide rennen zu Beginn der Runde vom alten an den neuen Platz */
      var x = [], laeuft = [], richtung = [];
      for (var i = 0; i < 2; i++){
        var a0 = px(i, ende0(n - 1, i)), a1 = px(i, platz1(n, i)), x0 = a0, x1 = a1, g = glatt(u / LAUF), rennt = u < LAUF;
        if (i === iZ && u >= AUSWEICH[0]){                                // ausweichen: noch einmal wegrennen
          x0 = a1; x1 = px(i, platz2(n, i)); g = glatt((u - AUSWEICH[0]) / (AUSWEICH[1] - AUSWEICH[0])); rennt = u < AUSWEICH[1];
        } else if (u >= LAUF){ x0 = x1 = a1; }
        x[i] = x0 + (x1 - x0) * g;
        laeuft[i] = rennt && Math.abs(x1 - x0) > 4;
        richtung[i] = laeuft[i] ? (x1 > x0 ? 1 : -1) : (i === 0 ? 1 : -1);   // beim Rennen in Laufrichtung, sonst zum anderen Kind
      }
      var xW = x[iW], xZ = x[iZ], yW = boden(xW), yZ = boden(xZ), dW = richtung[iW], dZ = richtung[iZ];
      var dist = Math.abs(xZ - xW), FLUG = .55 + dist / 1400, treffen = WURF + FLUG;
      /* Werfer nach dem Rennen: Schnee holen – ausholen – werfen – Arm locker */
      var v = u - LAUF, hocke = 0, arm = .3, kipp = 0;
      if (v >= 0){
        if (v < .45){ hocke = Math.sin(Math.PI * v / .45); arm = .3 + hocke * .5; }
        else if (v < .85){ arm = .5 + glatt((v - .45) / .4) * 1.9; kipp = .12 * glatt((v - .45) / .4); }
        else if (v < 1.0){ arm = 2.4 + glatt((v - .85) / .15) * 1.9; kipp = .12 - .22 * glatt((v - .85) / .15); }
        else if (v < 1.45){ arm = 4.3 + glatt((v - 1.0) / .45) * (6.583 - 4.3); kipp = -.1 * (1 - glatt((v - 1.0) / .45)); }
      }
      var q2 = (u - treffen) / .45, hopp = 0, kippZ = 0;
      if (q2 >= 0 && q2 < 1){ hopp = Math.sin(Math.PI * q2) * 5; kippZ = .25 * Math.sin(Math.PI * q2); }
      var rennPhase = function(i){ return laeuft[i] ? t * 13 + i * 1.3 : null; };
      kind(xZ, yZ, paar[iZ].look, dZ, { arm: .3, hopp: hopp + (laeuft[iZ] ? 0 : Math.sin(t * 2.1) * .4), kipp: kippZ, lauf: rennPhase(iZ) }, dpr);
      kind(xW, yW, paar[iW].look, dW, { hocke: hocke, arm: arm, kipp: kipp, ball: v >= .4 && u < WURF, lauf: rennPhase(iW) }, dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Schneeball im Flug */
      var ziel = { x: xZ, y: yZ - 26 * ks };
      if (u >= WURF && u < treffen){
        var q = (u - WURF) / FLUG, h0 = hand(xW, yW, dW, 3.35);
        var hoch = 26 * ks + Math.abs(ziel.x - h0.x) * .13;
        schneeball(h0.x + (ziel.x - h0.x) * q, h0.y + (ziel.y - h0.y) * q - Math.sin(Math.PI * q) * hoch, 3.2 * ks);
      }
      /* Schneestaub beim Treffer */
      if (q2 >= 0 && q2 < 1){
        ctx.fillStyle = 'rgba(255,255,255,' + (1 - q2) + ')';
        for (var m = 0; m < 7; m++){
          var wi = m / 7 * 6.283 + .4, d = (3 + q2 * 11) * ks;
          ctx.beginPath(); ctx.arc(ziel.x + Math.cos(wi) * d, ziel.y + Math.sin(wi) * d * .8, (1.6 - q2) * ks + .4, 0, 6.283); ctx.fill();
        }
      }
    }
    function groesse(){
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var soll = leise ? Math.round(Math.max(10, Math.min(34, w * h / 32000))) : Math.round(Math.max(40, Math.min(130, w * h / 9000)));
      while (flocken.length < soll) flocken.push(neu(true));
      flocken.length = soll;
      if (!leise) kinderLayout();
    }
    function zeichnen(t){
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = leise ? .9 : 1;
      var dpr = cv.width / (w || 1);
      if (!leise && paar){ kinderZeichnen(t, dpr); ctx.setTransform(1, 0, 0, 1, 0, 0); }
      for (var i = 0; i < flocken.length; i++){
        var f = flocken[i];
        var x = f.x + Math.sin(t * f.f * 6.283 + f.p) * f.a;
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
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function schritt(jetzt){
      if (!laeuft) return;
      requestAnimationFrame(schritt);
      if (jetzt - letzte < 33) return;                             // etwa 30 Bilder pro Sekunde reichen
      var dt = Math.min(.1, (jetzt - letzte) / 1000); letzte = jetzt;
      for (var i = 0; i < flocken.length; i++){
        var f = flocken[i];
        f.y += f.v * dt;
        if (f.y - f.r * 2 > h) flocken[i] = neu(false);
      }
      zeichnen(jetzt / 1000);
    }
    function start(){
      groesse(); machSprites();
      if (mqRuhig && mqRuhig.matches){ laeuft = false; zeichnen(0); return; }   // ohne Bewegung: stehender Schnee
      if (!laeuft){ laeuft = true; letzte = performance.now(); requestAnimationFrame(schritt); }
    }
    var warte = 0;
    window.addEventListener('resize', function(){ clearTimeout(warte); warte = setTimeout(function(){ groesse(); if (!laeuft) zeichnen(0); }, 120); });
    function beobachte(mq){ if (!mq) return; var fn = function(){ start(); }; if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
    beobachte(mqRuhig); beobachte(mqDunkel);
    cv._start = start;
    return cv;
  }

  function los(){
    if (!document.body || document.querySelector('.winter-schnee')) return;
    if (imTrainer){
      /* Trainer: nur leiser Schnee ganz hinten. Nicht eingebettet (Deutsch-Station o. ä.). */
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
    logoKappen();
    if (cv._start) cv._start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
