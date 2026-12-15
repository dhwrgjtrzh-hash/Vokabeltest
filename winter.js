/* =====================================================================
   Lernportal 6b – Winter-Look (15.12.2026)

   Nur auf der Portal-Seite (index.html). Zusammen mit winter.css.
   - setzt die Klasse «winter» an <html> (erst dann gelten die Regeln in winter.css)
   - Winterhimmel mit Schneehügeln und leisem Schneefall – alles HINTER dem Inhalt, nie anklickbar
   - Schneehauben auf dem Logo
   - Wer am Gerät «Bewegung reduzieren» eingeschaltet hat, sieht den Schnee ohne Bewegung.
   - Der Schneefall läuft nur, solange die Seite sichtbar ist (spart Akku).

   EIN/AUS: Der Winter-Look erscheint bis und mit WINTER_BIS und verschwindet danach von selbst.
   Früher abschalten: Datum in die Vergangenheit setzen (z. B. '2026-01-01').
   Ganz entfernen: in index.html die beiden Zeilen mit «winter.css» und «winter.js» löschen.
   Zum Vergleichen: index.html?winter=aus zeigt das Portal ohne Winter-Look.
   ===================================================================== */
(function(){
  'use strict';
  var WINTER_BIS = '2027-02-28';

  var ende = new Date(WINTER_BIS + 'T23:59:59');
  if (!(new Date() <= ende)) return;
  if (/[?&]winter=aus\b/.test(location.search)) return;

  var root = document.documentElement;
  root.classList.add('winter');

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
  function schneefall(){
    var cv = document.createElement('canvas');
    cv.className = 'winter-schnee';
    cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext('2d');
    if (!ctx) return cv;
    var mqRuhig = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    var mqDunkel = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    var flocken = [], w = 0, h = 0, sprite = null, letzte = 0, laeuft = false;

    function dunkel(){
      var t = root.getAttribute('data-theme');
      return t === 'dark' || (t !== 'light' && !!(mqDunkel && mqDunkel.matches));
    }
    /* eine weiche Flocke, einmal gezeichnet und dann nur noch kopiert */
    function machSprite(){
      var n = 48, c = document.createElement('canvas');
      c.width = c.height = n;
      var g = c.getContext('2d'), gr = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2);
      if (dunkel()){
        gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.45, 'rgba(240,246,255,.8)'); gr.addColorStop(1, 'rgba(240,246,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, n, n);
      } else {
        /* auf hellem Himmel: ein weicher, bläulicher Schatten etwas darunter, darauf die weisse Flocke – so sieht man sie */
        var sh = g.createRadialGradient(n/2, n/2 + 3, 0, n/2, n/2 + 3, n/2 - 3);
        sh.addColorStop(0, 'rgba(90,125,175,.42)'); sh.addColorStop(1, 'rgba(90,125,175,0)');
        g.fillStyle = sh; g.fillRect(0, 0, n, n);
        gr = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2 * .62);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.7, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, n, n);
      }
      sprite = c;
    }
    function neu(irgendwo){
      var r = 1.5 + Math.pow(Math.random(), 1.7) * 3;          // meist kleine, ein paar grössere Flocken
      return { x: Math.random() * w, y: irgendwo ? Math.random() * h : -8 - Math.random() * 30, r: r,
               v: 12 + r * 8 + Math.random() * 6,                  // Pixel pro Sekunde: langsam
               a: 6 + Math.random() * 16, f: .08 + Math.random() * .18, p: Math.random() * 6.283 };
    }
    function groesse(){
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var soll = Math.round(Math.max(22, Math.min(70, w * h / 22000)));
      while (flocken.length < soll) flocken.push(neu(true));
      flocken.length = soll;
    }
    function zeichnen(t){
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flocken.length; i++){
        var f = flocken[i], d = f.r * 3.2;
        var x = f.x + Math.sin(t * f.f * 6.283 + f.p) * f.a;
        ctx.drawImage(sprite, x - d/2, f.y - d/2, d, d);
      }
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
      groesse(); machSprite();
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
    if (!document.body || document.querySelector('.winter-himmel')) return;
    var cv = schneefall();
    document.body.insertBefore(cv, document.body.firstChild);
    document.body.insertBefore(himmel(), document.body.firstChild);
    logoKappen();
    if (cv._start) cv._start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
