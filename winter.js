/* =====================================================================
   Lernportal 6b – Winter-Look (15.12.2026)

   Portal-Seite (index.html), zusammen mit winter.css:
   - setzt die Klasse «winter» an <html> (erst dann gelten die Regeln in winter.css)
   - Winterhimmel mit Schneehügeln und gut sichtbarem Schneefall (runde Flocken und Sternflocken),
     alles HINTER dem Inhalt, nie anklickbar
   - Schneehauben auf dem Logo
   - Kinder mit Schneeballschlacht auf dem vorderen Schneehügel (seit 15.12.2026, Wunsch René)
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
       Zwei Kinder (breite Bildschirme: zwei Paare) stehen auf dem vorderen Schneehügel und werfen sich abwechselnd
       Schneebälle zu: Schnee holen, ausholen, werfen – das andere Kind hüpft kurz, wenn es getroffen wird.
       Gezeichnet auf derselben Fläche wie der Schnee, also ebenfalls HINTER dem Inhalt. */
    var LOOKS = [
      { haut:'#f1c7a1', jacke:'#e0533d', muetze:'#f6c343', schal:'#2f6fd6' },
      { haut:'#8d5a3b', jacke:'#2f6fd6', muetze:'#e45a8b', schal:'#f6c343' },
      { haut:'#c68a5e', jacke:'#2a9d6a', muetze:'#f08a2c', schal:'#e0533d' },
      { haut:'#e8b48c', jacke:'#7a5ad6', muetze:'#13a3a0', schal:'#f6c343' }
    ];
    var paare = [], ks = 1, RUNDE = 2.6, FLUG = .72;
    function glatt(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function kinderLayout(){
      paare = [];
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
      function boden(xs){
        var xv = (xs - r.left) / r.width * 1200;
        for (var j = 1; j < pts.length; j++) if (pts[j].x >= xv){
          var a = pts[j - 1], b = pts[j], k = (xv - a.x) / ((b.x - a.x) || 1);
          return r.top + (a.y + (b.y - a.y) * k) / 150 * r.height;
        }
        return r.top + pts[pts.length - 1].y / 150 * r.height;
      }
      ks = Math.max(1, Math.min(1.5, r.height / 88));
      var lagen = w >= 760 ? [[.07, .26], [.74, .93]] : [[.1, .9]];
      lagen.forEach(function(l, n){
        var xa = l[0] * w, xb = l[1] * w;
        paare.push({ a: { x: xa, y: boden(xa) + 3 * ks, look: LOOKS[n * 2] }, b: { x: xb, y: boden(xb) + 3 * ks, look: LOOKS[n * 2 + 1] }, phase: n * 1.7 });
      });
    }
    function rr(x, y, b, h, r){
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + b - r, y); ctx.quadraticCurveTo(x + b, y, x + b, y + r);
      ctx.lineTo(x + b, y + h - r); ctx.quadraticCurveTo(x + b, y + h, x + b - r, y + h); ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }
    /* Hand der Wurfhand in Bildschirm-Koordinaten (a: 0 = hängt, π/2 = nach hinten, π = oben, 3π/2 = nach vorne) */
    function hand(k, dir, a, c){
      var sx = dir * 1, sy = -33 + c * 7 + 4;
      return { x: k.x + ks * (sx - dir * Math.sin(a) * 10), y: k.y + ks * (sy + Math.cos(a) * 10) };
    }
    function kind(k, dir, pose, dpr){
      var c = pose.hocke || 0, lk = k.look, a = pose.arm == null ? .3 : pose.arm;
      ctx.setTransform(dpr * ks, 0, 0, dpr * ks, dpr * k.x, dpr * (k.y - (pose.hopp || 0) * ks));
      ctx.rotate(-(pose.kipp || 0) * dir);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var huefte = -15 + c * 6, oben = -33 + c * 7, vor = dir * c * 2.5;
      /* Beine und Stiefel */
      ctx.strokeStyle = '#3b4a6b'; ctx.lineWidth = 4.6;
      [-3, 3].forEach(function(bx){
        ctx.beginPath(); ctx.moveTo(bx * .7 + vor, huefte); ctx.lineTo(bx + dir * c * 5, (huefte - 2) / 2); ctx.lineTo(bx, -2.5); ctx.stroke();
      });
      ctx.fillStyle = '#2b3040';
      [-3, 3].forEach(function(bx){ ctx.beginPath(); ctx.ellipse(bx + dir * 1.4, -1.8, 3.6, 2.3, 0, 0, 6.283); ctx.fill(); });
      /* hintere Hand (nach vorne) */
      var sx = dir * 1 + vor, sy = oben + 4;
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + dir * Math.sin(.45) * 9, sy + Math.cos(.45) * 9); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(sx + dir * Math.sin(.45) * 10, sy + Math.cos(.45) * 10, 2.1, 0, 6.283); ctx.fill();
      /* Jacke */
      ctx.fillStyle = lk.jacke; rr(-7 + vor, oben, 14, huefte - oben + 3, 5); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-7 + vor, huefte - 1, 14, 2.2);
      /* Schal mit Zipfel */
      ctx.fillStyle = lk.schal; rr(-6.5 + vor, oben - 1.5, 13, 4, 2); ctx.fill();
      ctx.strokeStyle = lk.schal; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-dir * 4 + vor, oben + 1); ctx.lineTo(-dir * 6.5 + vor, oben + 8 + (pose.hopp ? 1.5 : 0)); ctx.stroke();
      /* Kopf, Auge, Wange */
      var hx = dir * 1 + vor, hy = oben - 7;
      ctx.fillStyle = lk.haut; ctx.beginPath(); ctx.arc(hx, hy, 6.6, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#1b2433'; ctx.beginPath(); ctx.arc(hx + dir * 3, hy - .3, 1, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(230,90,90,.35)'; ctx.beginPath(); ctx.arc(hx + dir * 2.2, hy + 2.6, 1.6, 0, 6.283); ctx.fill();
      /* Mütze mit Bommel */
      ctx.fillStyle = lk.muetze; ctx.beginPath(); ctx.arc(hx, hy - 1.2, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#f4f7fc'; rr(hx - 7.4, hy - 2.4, 14.8, 3, 1.5); ctx.fill();
      ctx.beginPath(); ctx.arc(hx - dir * 1.5, hy - 9.4, 2.6, 0, 6.283); ctx.fill();
      /* Wurfhand (vorne) */
      var hxw = sx - dir * Math.sin(a) * 10, hyw = sy + Math.cos(a) * 10;
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dir * Math.sin(a) * 9, sy + Math.cos(a) * 9); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(hxw, hyw, 2.2, 0, 6.283); ctx.fill();
      if (pose.ball){ schneeball(hxw + dir * 1.5, hyw - 1.5, 2.8); }
    }
    function schneeball(x, y, r){
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      if (!dunkel()){ ctx.strokeStyle = 'rgba(80,110,155,.55)'; ctx.lineWidth = .9; ctx.stroke(); }
    }
    function kinderZeichnen(t, dpr){
      for (var n = 0; n < paare.length; n++){
        var P = paare[n], tt = t + P.phase, runde = Math.floor(tt / RUNDE), u = tt - runde * RUNDE;
        var W = runde % 2 === 0 ? P.a : P.b, Z = W === P.a ? P.b : P.a;
        var dW = Z.x > W.x ? 1 : -1, dZ = -dW;
        /* Werfer: Schnee holen – ausholen – werfen – Arm locker */
        var hocke = u < .5 ? Math.sin(Math.PI * u / .5) : 0, arm, kipp = 0;
        if (u < .5) arm = .3 + hocke * .5;
        else if (u < .95){ arm = .5 + glatt((u - .5) / .45) * 1.9; kipp = .12 * glatt((u - .5) / .45); }
        else if (u < 1.1){ arm = 2.4 + glatt((u - .95) / .15) * 1.9; kipp = .12 - .22 * glatt((u - .95) / .15); }
        else if (u < 1.6){ arm = 4.3 + glatt((u - 1.1) / .5) * (6.583 - 4.3); kipp = -.1 * (1 - glatt((u - 1.1) / .5)); }
        else arm = .3;
        /* Ziel: kurz hüpfen und zurücklehnen, wenn der Ball trifft */
        var treffen = 1 + FLUG, q2 = (u - treffen) / .45, hopp = 0, kippZ = 0;
        if (q2 >= 0 && q2 < 1){ hopp = Math.sin(Math.PI * q2) * 5; kippZ = .25 * Math.sin(Math.PI * q2); }
        var atmenZ = Math.sin(t * 2.1 + Z.x) * .4;
        kind(Z, dZ, { arm: .3, hopp: hopp + atmenZ, kipp: kippZ }, dpr);
        kind(W, dW, { hocke: hocke, arm: arm, kipp: kipp, ball: u >= .45 && u < 1.0 }, dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        /* Schneeball im Flug */
        var ziel = { x: Z.x - dZ * 1 * ks, y: Z.y - 26 * ks };
        if (u >= 1.0 && u < treffen){
          var q = (u - 1.0) / FLUG, h0 = hand(W, dW, 3.35, 0);
          var hoch = 26 * ks + Math.abs(ziel.x - h0.x) * .13;
          schneeball(h0.x + (ziel.x - h0.x) * q, h0.y + (ziel.y - h0.y) * q - Math.sin(Math.PI * q) * hoch, 3.2 * ks);
        }
        /* Schneestaub beim Treffer */
        if (q2 >= 0 && q2 < 1){
          ctx.fillStyle = dunkel() ? 'rgba(255,255,255,' + (1 - q2) + ')' : 'rgba(255,255,255,' + (1 - q2) + ')';
          for (var m = 0; m < 7; m++){
            var wi = m / 7 * 6.283 + .4, dist = (3 + q2 * 11) * ks;
            ctx.beginPath(); ctx.arc(ziel.x + Math.cos(wi) * dist, ziel.y + Math.sin(wi) * dist * .8, (1.6 - q2) * ks + .4, 0, 6.283); ctx.fill();
          }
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
      if (!leise && paare.length){ kinderZeichnen(t, dpr); ctx.setTransform(1, 0, 0, 1, 0, 0); }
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
