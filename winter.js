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
       Zwei Kinder auf dem vorderen Schneehügel, jedes in seiner Hälfte. Jede Runde läuft etwas anders ab (für dieselbe
       Runde immer gleich, so braucht es keinen gespeicherten Zustand): Beide rennen an einen neuen Platz – mal zur Mitte,
       mal nach aussen, manchmal mit einem Sprung. Dann wirft eines (normal, aus dem Sprung oder schnell aus dem Lauf).
       Das andere wird getroffen (hüpft oder fällt um) oder weicht aus (ducken, hochspringen, zur Seite hechten).
       Danach wird manchmal gejubelt. Gezeichnet auf derselben Fläche wie der Schnee, also ebenfalls HINTER dem Inhalt. */
    var LOOKS = [
      { haut:'#f1c7a1', jacke:'#e0533d', muetze:'#f6c343', schal:'#2f6fd6' },
      { haut:'#8d5a3b', jacke:'#2f6fd6', muetze:'#e45a8b', schal:'#f6c343' }
    ];
    var paar = null, boden = null, ks = 1, RUNDE = 4.4, LAUF = 1.2, PI = Math.PI;
    function glatt(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function zufall(n, k){                                                // gleichmässige «Zufallszahl» 0 … 1 für Runde n
      var h = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 1, 0xc2b2ae35);
      h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    }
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
    /* Ablauf einer Runde: wer wirft (nie mehr als zweimal hintereinander dasselbe Kind), wie geworfen wird, wie das andere reagiert */
    function plan(n){
      var erst = zufall(Math.floor(n / 2), 7) < .5 ? 0 : 1, iW = (((n % 2) + 2) % 2 === 0) ? erst : 1 - erst;
      var r = zufall(n, 8), werfen = r < .45 ? 'normal' : r < .72 ? 'sprung' : 'schnell';
      r = zufall(n, 9);
      var reakt = r < .27 ? 'treffer' : r < .42 ? 'umfallen' : r < .6 ? 'ducken' : r < .76 ? 'springen' : 'hechten';
      return { iW: iW, iZ: 1 - iW, werfen: werfen, reakt: reakt, wurf: LAUF + (werfen === 'schnell' ? .25 : .9),
               weg: werfen !== 'schnell' && zufall(n, 10) < .5,           // vor dem Wurf noch einmal wegrennen
               jubel: zufall(n, 11) < .75, hupf: [zufall(n, 20) < .3, zufall(n, 21) < .3] };
    }
    /* Plätze eines Kindes, 0 … 1 in seiner Hälfte (vorne, Mitte oder hinten – meist ein anderer Bereich als vorher) */
    function bereich(n, i){ return Math.floor(zufall(n, i + 1) * 3); }
    function platz1(n, i){
      var b = bereich(n, i); if (b === bereich(n - 1, i)) b = (b + 1 + (zufall(n, i + 17) < .5 ? 1 : 0)) % 3;
      return (b + .15 + .7 * zufall(n, i + 11)) / 3;
    }
    function platz2(n, i){
      var p = platz1(n, i), o = (.25 + .2 * zufall(n, i + 13)) * (zufall(n, i + 15) < .5 ? -1 : 1);
      if (p + o < 0 || p + o > 1) o = -o;
      return p + o;
    }
    function standZ(n, P){ return P.weg ? platz2(n, P.iZ) : platz1(n, P.iZ); }
    function hechtWeite(i){ return 40 * ks / Math.max(40, paar[i].bis - paar[i].von); }
    function ende0(n, i){                                                  // wo das Kind am Ende der Runde steht
      var P = plan(n);
      if (i === P.iW) return platz1(n, i);
      var s = standZ(n, P);
      if (P.reakt !== 'hechten') return s;
      var d = (zufall(n, 12) < .6) === (i === 0) ? -1 : 1, f = hechtWeite(i);   // meist vom anderen Kind weg
      if (s + d * f < 0 || s + d * f > 1) d = -d;
      return Math.max(0, Math.min(1, s + d * f));
    }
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
    function winkel(a){ a = (a + PI) % (2 * PI); if (a < 0) a += 2 * PI; return a - PI; }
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
      /* Arme: beim Rennen schwingen sie mit; beim Jubeln (oder Hechten) gehen beide hoch, beim Ducken über den Kopf */
      var b2 = lauf != null ? -.2 - Math.sin(lauf) * .9 : -.45;
      if (lauf != null) a = .2 + Math.sin(lauf) * .9;
      var j = pose.jubel || 0, dk = pose.deck || 0, wv = pose.welle || 0;
      if (j || dk){
        a = winkel(a); b2 = winkel(b2);
        a = a + ((-PI + .6 + wv) * j + (-2.55) * dk - a * (j + dk));
        b2 = b2 + ((-PI - .6 - wv) * j + (-2.85) * dk - b2 * (j + dk));
      }
      var sx = dir * 1 + vor, sy = oben + 4, al = 9 + 5 * j;               // hochgestreckte Arme etwas länger, damit man sie sieht
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dir * Math.sin(b2) * al, sy + Math.cos(b2) * al); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(sx - dir * Math.sin(b2) * (al + 1), sy + Math.cos(b2) * (al + 1), 2.1, 0, 6.283); ctx.fill();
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
      ctx.fillStyle = lk.muetze; ctx.beginPath(); ctx.arc(hx, hy - 1.2, 7, PI, 0); ctx.fill();
      ctx.fillStyle = '#f4f7fc'; rr(hx - 7.4, hy - 2.4, 14.8, 3, 1.5); ctx.fill();
      ctx.beginPath(); ctx.arc(hx - dir * 1.5 - (lauf != null ? dir : 0), hy - 9.4, 2.6, 0, 6.283); ctx.fill();
      /* Wurfhand (vorne) */
      var hxw = sx - dir * Math.sin(a) * (al + 1), hyw = sy + Math.cos(a) * (al + 1);
      ctx.strokeStyle = lk.jacke; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dir * Math.sin(a) * al, sy + Math.cos(a) * al); ctx.stroke();
      ctx.fillStyle = lk.schal; ctx.beginPath(); ctx.arc(hxw, hyw, 2.2, 0, 6.283); ctx.fill();
      if (pose.ball) schneeball(hxw + dir * 1.5, hyw - 1.5, 2.8);
    }
    function schneeball(x, y, r){
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      if (!dunkel()){ ctx.strokeStyle = 'rgba(80,110,155,.55)'; ctx.lineWidth = .9; ctx.stroke(); }
    }
    function staub(x, y, s, oben){                                           // Schneestaub (Treffer oder Aufprall im Schnee)
      ctx.fillStyle = 'rgba(255,255,255,' + (1 - s) + ')';
      for (var m = 0; m < 7; m++){
        var wi = oben ? PI + (m + .5) / 7 * PI : m / 7 * 6.283 + .4, d = (3 + s * 11) * ks;
        ctx.beginPath(); ctx.arc(x + Math.cos(wi) * d, y + Math.sin(wi) * d * .8 + (oben ? s * s * 8 * ks : 0), (1.6 - s) * ks + .4, 0, 6.283); ctx.fill();
      }
    }
    function jubeln(p, s, t){                                               // zwei Freudensprünge mit Armen hoch
      p.jubel = Math.min(1, s * 5, (1 - s) * 5); p.welle = Math.sin(t * 16) * .25;
      p.hopp = (p.hopp || 0) + Math.abs(Math.sin(2 * PI * s)) * 5;
    }
    function kinderZeichnen(t, dpr){
      if (!paar || !boden) return;
      var n = Math.floor(t / RUNDE), u = t - n * RUNDE, P = plan(n), iW = P.iW, iZ = P.iZ, s, d;
      var pose = [{ dir: 1, hopp: 0 }, { dir: -1, hopp: 0 }], x = [];
      /* 1. beide rennen vom alten an den neuen Platz (manchmal mit einem Sprung unterwegs) */
      for (var i = 0; i < 2; i++){
        var a0 = px(i, ende0(n - 1, i)), a1 = px(i, platz1(n, i));
        x[i] = a0 + (a1 - a0) * glatt(u / LAUF);
        if (u < LAUF && Math.abs(a1 - a0) > 4){
          pose[i].lauf = t * 13 + i * 1.3; pose[i].dir = a1 > a0 ? 1 : -1;
          s = (u / LAUF - .3) / .38;
          if (P.hupf[i] && Math.abs(a1 - a0) > 45 && s > 0 && s < 1){ pose[i].hopp = Math.sin(PI * s) * 11; pose[i].lauf = PI / 2; }
        }
      }
      var W = pose[iW], Z = pose[iZ], xS = px(iZ, standZ(n, P));
      /* 2. das beworfene Kind rennt manchmal vorher noch einmal weg */
      if (P.weg && u >= LAUF + .05){
        var b0 = px(iZ, platz1(n, iZ));
        x[iZ] = b0 + (xS - b0) * glatt((u - LAUF - .05) / .65);
        if (u < LAUF + .7){ Z.lauf = t * 13 + 2; Z.dir = xS > b0 ? 1 : -1; }
      }
      /* 3. Werfen: normal (Schnee holen, ausholen, werfen), aus dem Sprung oder schnell gleich nach dem Rennen */
      var v = u - LAUF, xW = x[iW], yW = boden(xW), dW = W.dir;
      if (v >= 0){
        if (P.werfen === 'schnell'){
          if (v < .15){ s = glatt(v / .15); W.arm = .3 + s * 2.1; W.kipp = .12 * s; }
          else if (v < .32){ s = glatt((v - .15) / .17); W.arm = 2.4 + s * 1.9; W.kipp = .12 - .22 * s; }
          else if (v < .75){ s = glatt((v - .32) / .43); W.arm = 4.3 + s * (6.583 - 4.3); W.kipp = -.1 * (1 - s); }
        } else {
          if (v < .45){ W.hocke = Math.sin(PI * v / .45); W.arm = .3 + W.hocke * .5; }
          else if (v < .85){ s = glatt((v - .45) / .4); W.arm = .5 + s * 1.9; W.kipp = .12 * s; }
          else if (v < 1.0){ s = glatt((v - .85) / .15); W.arm = 2.4 + s * 1.9; W.kipp = .12 - .22 * s; }
          else if (v < 1.45){ s = glatt((v - 1.0) / .45); W.arm = 4.3 + s * (6.583 - 4.3); W.kipp = -.1 * (1 - s); }
          if (P.werfen === 'sprung'){
            if (v >= .45 && v < .6) W.hocke = .6 * Math.sin(PI * (v - .45) / .15);
            else if (v >= .6 && v < 1.2) W.hopp = Math.sin(PI * (v - .6) / .6) * 14;
          }
        }
      }
      W.ball = u < P.wurf && (P.werfen === 'schnell' || v >= .4);
      /* 4. das andere Kind: getroffen (hüpfen oder umfallen) oder ausweichen (ducken, hochspringen, hechten) */
      var dist = Math.abs(xS - xW), FLUG = .5 + dist / 1600, tr = P.wurf + FLUG, q = u - tr;
      var trifft = P.reakt === 'treffer' || P.reakt === 'umfallen', yS = boden(xS);
      if (P.reakt === 'treffer' && q >= 0 && q < .45){ s = q / .45; Z.hopp += Math.sin(PI * s) * 5; Z.kipp = .25 * Math.sin(PI * s); }
      if (P.reakt === 'umfallen' && q >= 0 && q < 1.2){
        if (q < .3){ s = glatt(q / .3); Z.kipp = 1.4 * s; Z.hopp += Math.sin(PI * q / .3) * 4; Z.jubel = .7 * s; }
        else if (q < .8){ Z.kipp = 1.4; Z.hopp += 2.5; Z.lauf = t * 10; Z.jubel = .7; }          // liegt im Schnee und strampelt
        else { s = glatt((q - .8) / .4); Z.kipp = 1.4 * (1 - s); Z.hocke = Math.sin(PI * s) * .8; Z.hopp += 2.5 * (1 - s); }
      }
      if (P.reakt === 'ducken'){ d = u - tr + .4; if (d >= 0 && d < .65){ Z.hocke = Math.min(1, d / .15, (.65 - d) / .2); Z.deck = Z.hocke; Z.kipp = -.3 * Z.hocke; } }
      if (P.reakt === 'springen'){ d = (u - tr + .3) / .6; if (d >= 0 && d < 1){ Z.hopp += Math.sin(PI * d) * 22; Z.hocke = .5 * Math.sin(PI * d); Z.jubel = Math.sin(PI * d); } }
      if (P.reakt === 'hechten'){
        var xE = px(iZ, ende0(n, iZ)), hd = xE === xS ? (iZ === 0 ? -1 : 1) : (xE > xS ? 1 : -1);
        d = u - tr + .38;
        if (d >= 0 && d < .45){ s = glatt(d / .45); x[iZ] = xS + (xE - xS) * .35 * s; Z.kipp = -1.35 * s; Z.hopp += Math.sin(PI * d / .45) * 7; Z.dir = hd; Z.jubel = s; }
        else if (d >= .45 && d < .93){ x[iZ] = xS + (xE - xS) * .35; Z.kipp = -1.35; Z.hopp += 2.5; Z.dir = hd; Z.jubel = 1; }
        else if (d >= .93 && d < 1.33){ s = glatt((d - .93) / .4); x[iZ] = xS + (xE - xS) * (.35 + .65 * s); Z.kipp = -1.35 * (1 - s); Z.hocke = Math.sin(PI * s) * .8; Z.hopp += 2.5 * (1 - s); Z.dir = hd; Z.jubel = 1 - s; }
        else if (d >= 1.33) x[iZ] = xE;
      }
      /* 5. Freude: wer getroffen hat – oder wer ausgewichen ist */
      if (P.jubel){
        d = trifft ? q - .1 : q - (P.reakt === 'hechten' ? 1.0 : .35);
        if (d >= 0 && d < .9 && tr + (trifft ? .1 : P.reakt === 'hechten' ? 1.0 : .35) + .9 <= RUNDE) jubeln(trifft ? W : Z, d / .9, t);
      }
      if (Z.lauf == null && !Z.hopp && !Z.kipp && !Z.hocke) Z.hopp = Math.sin(t * 2.1) * .4;   // wartet und wippt leicht
      var xZ = x[iZ], yZ = boden(xZ);
      kind(xZ, yZ, paar[iZ].look, Z.dir, Z, dpr);
      kind(xW, yW, paar[iW].look, dW, W, dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Schneeball im Flug: trifft – oder fliegt über, unter oder an der leeren Stelle vorbei und landet dahinter im Schnee */
      var hoehe = P.reakt === 'ducken' ? 50 : P.reakt === 'springen' ? 9 : 26;
      var ziel = { x: xS, y: yS - hoehe * ks }, sg = xS > xW ? 1 : -1;
      var lx = xS + sg * 36 * ks, land = { x: lx, y: boden(lx) - 2 * ks };
      if (u >= P.wurf && u < tr){
        var g = (u - P.wurf) / FLUG, h0 = hand(xW, yW - (P.werfen === 'sprung' ? 14 : 0) * ks, dW, 3.35);
        var hoch = 26 * ks + Math.abs(ziel.x - h0.x) * .13;
        schneeball(h0.x + (ziel.x - h0.x) * g, h0.y + (ziel.y - h0.y) * g - Math.sin(PI * g) * hoch, 3.2 * ks);
      }
      if (trifft){ if (q >= 0 && q < .45) staub(ziel.x, ziel.y, q / .45, false); }
      else if (q >= 0){
        if (q < .28){ s = q / .28; schneeball(ziel.x + (land.x - ziel.x) * s, ziel.y + (land.y - ziel.y) * s, 3.2 * ks); }
        else if (q < .73) staub(land.x, land.y, (q - .28) / .45, true);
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
