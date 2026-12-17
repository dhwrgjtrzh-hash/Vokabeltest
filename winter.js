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
   - Schnee und Kinder bewegen sich auch, wenn am Gerät «Bewegung reduzieren» / «Animationen aus» eingestellt ist
     (Wunsch René 15.12.2026: auf den Schulgeräten der Kinder stand sonst alles still).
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
      { haut:'#f1c7a1', haar:'#8a5a2b', jacke:'#d9503b', hose:'#2d3b5e', stiefel:'#4a3328', muetze:'#f2bd3a', schal:'#2f6fd6', hand:'#2f6fd6' },
      { haut:'#8d5a3b', haar:'#1f1816', jacke:'#2f6bd0', hose:'#3d4652', stiefel:'#2a2f3a', muetze:'#e0588a', schal:'#f2bd3a', hand:'#f2bd3a' }
    ];
    var paar = null, boden = null, ks = 1, ksB = 1, RUNDE = 4.4, LAUF = 1.2, PI = Math.PI, spuren = [], letzteSpur = [0, 0];
    var modus = null, ziel = null, kAlpha = 0, letztT = 0, letztePruefung = -9;
    /* tief: Kinder spielen weiter vorne im Schnee, ganz unten im Fenster (unter dem Inhalt) · SPR: wie hoch sie springen (0 … 1)
       decke: Unterkante des Inhalts über den Kindern – höher fliegt der Schneeball nicht */
    var tief = false, SPR = 1, decke = -1e9, FUSS = 5;                       // FUSS: Abstand der Füsse vom unteren Rand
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
      var mitte = w / 2, spiel = Math.min(w * .44, 380), rand = Math.max(50, spiel * .28);
      var kamm = 1e9, kammUnten = -1e9, x, i;
      for (x = 16; x <= w - 16; x += 20){ kamm = Math.min(kamm, boden(x)); kammUnten = Math.max(kammUnten, boden(x)); }
      /* sichtbarer Inhalt im unteren Teil des Fensters */
      var teile = [], wrap = document.querySelector('.wrap'), alle = wrap ? wrap.getElementsByTagName('*') : [];
      var abY = Math.min(kamm - 66 * ksB, h - 80 * ksB);
      for (i = 0; i < alle.length; i++){
        var r = alle[i].getBoundingClientRect();
        if (r.width < 1 || r.height < 1 || r.bottom < abY || r.top > h) continue;
        var cs = getComputedStyle(alle[i]);
        if (cs.visibility === 'hidden' || cs.opacity === '0' || !sichtbar(alle[i], cs)) continue;
        teile.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
      }
      function zonen(oben, unten, k){
        var belegt = [];
        teile.forEach(function(e){ if (e.b >= oben - 2 && e.t <= unten) belegt.push([e.l - 12 * k, e.r + 12 * k]); });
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
      for (kk = ksB * .92, i = 0; kk >= .78; kk -= .06, i++) kand.push({ tief: true, k: kk, hf: .25, extra: 45 + 5 * i });
      kand.forEach(function(c){
        if (best && best.d === 0) return;                                  // Mitte schon gefunden
        var g = h - FUSS * c.k, res = c.tief ? zonen(g - (54 + 16 * c.hf) * c.k, g + 2 * c.k, c.k) : zonen(kamm - 66 * ksB, kammUnten, ksB);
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
    /* ---------- Figur: Gelenke (Knie, Ellbogen), Winterkleider, Gesicht ----------
       Gezeichnet mit Blick nach rechts (bei dir = -1 gespiegelt); Füsse bei y = 0, Masse in «Einheiten» (× ks).
       Armwinkel a: 0 = hängt, π/2 = nach hinten, π = oben, 3π/2 (= -π/2) = nach vorne. */
    var OS = 10.6, US = 10.6, OA = 7.4, UA = 6.9;                            // Ober-/Unterschenkel, Ober-/Unterarm
    function knie(hx, hy, fx, fy){                                          // Knie liegt immer vorne
      var dx = fx - hx, dy = fy - hy, d = Math.max(.01, Math.min(OS + US - .01, Math.sqrt(dx * dx + dy * dy)));
      var b = Math.atan2(dy, dx), g = Math.acos(Math.max(-1, Math.min(1, (OS * OS + d * d - US * US) / (2 * OS * d))));
      return [hx + Math.cos(b - g) * OS, hy + Math.sin(b - g) * OS];
    }
    function armPunkte(sx, sy, a, beuge){
      var ex = sx - Math.sin(a) * OA, ey = sy + Math.cos(a) * OA, a2 = a - beuge;
      return [ex, ey, ex - Math.sin(a2) * UA, ey + Math.cos(a2) * UA];
    }
    function beugeVon(a){ return .3 + .85 * Math.max(0, Math.sin(a)); }       // ausholen: Ellbogen gebeugt, werfen: gestreckt
    function strich(x1, y1, x2, y2, x3, y3, farbe, b1, b2, dunkler){
      ctx.strokeStyle = farbe; ctx.lineWidth = b1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.lineWidth = b2; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x3, y3); ctx.stroke();
      if (dunkler){
        ctx.strokeStyle = 'rgba(0,0,0,' + dunkler + ')'; ctx.lineWidth = b1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.lineWidth = b2; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x3, y3); ctx.stroke();
      }
    }
    function stiefel(fx, fy, farbe, dunkler){
      ctx.fillStyle = farbe; rr(fx - 2.6, fy - 3.6, 6.6, 3.8, 1.7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(fx - 2.4, fy - .9, 6.2, .9);            // Sohle
      if (dunkler){ ctx.fillStyle = 'rgba(0,0,0,' + dunkler + ')'; rr(fx - 2.6, fy - 3.6, 6.6, 3.8, 1.7); ctx.fill(); }
    }
    /* Wurfhand in Bildschirm-Koordinaten (für den Abwurf des Schneeballs) */
    function hand(x, y, dir, a){
      var p = armPunkte(1.3, -33.6, a, beugeVon(a));
      return { x: x + dir * ks * p[2], y: y + ks * p[3] };
    }
    function winkel(a){ a = (a + PI) % (2 * PI); if (a < 0) a += 2 * PI; return a - PI; }
    function kind(x, y, look, dir, pose, dpr){
      var c = pose.hocke || 0, lk = look, lauf = pose.lauf, beine;
      var hopp = (pose.hopp || 0) + (lauf != null ? Math.abs(Math.cos(lauf)) * 1.5 : 0);
      ctx.setTransform(dpr * ks * dir, 0, 0, dpr * ks, dpr * x, dpr * (y - hopp * ks));
      ctx.rotate(-(pose.kipp || 0));
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      /* Hüfte und Beine: beim Rennen schwingen Ober- und Unterschenkel, sonst stehen die Füsse und die Knie beugen sich */
      var hx = -1.6 * c, hy = -20.4 + 8.5 * c, neig = .08 + .42 * c;
      if (lauf != null){
        neig = .3; hy = -20.4;
        beine = [lauf, lauf + PI].map(function(p){
          var th = .62 * Math.sin(p), kb = .2 + 1.05 * Math.max(0, Math.cos(p));
          if (pose.strampeln){ th = .8 + .45 * Math.sin(p); kb = .5 + .6 * Math.max(0, Math.cos(p)); }   // liegt: Beine strampeln in der Luft
          var kx = hx + Math.sin(th) * OS, ky = hy + Math.cos(th) * OS, sh = th - kb;
          return [kx, ky, kx + Math.sin(sh) * US, Math.min(0, ky + Math.cos(sh) * US)];
        });
      } else {
        var sp = 2.3 + c * 1.4 + (pose.schritt || 0) * 3.4;
        beine = [[sp + .6, 0], [-sp + .6, 0]].map(function(f){ var k = knie(hx, hy, f[0], f[1]); return [k[0], k[1], f[0], f[1]]; });
      }
      var sx = hx + Math.sin(neig) * 15.6, sy = hy - Math.cos(neig) * 15.6;              // Schultern
      var ax = sx - Math.sin(neig) * 1.8, ay = sy + Math.cos(neig) * 1.8;                 // Armgelenk
      /* Arme: Winkel und Ellbogen */
      var a = pose.arm == null ? .12 : pose.arm, b2 = pose.arm2 == null ? -.12 : pose.arm2, be1 = beugeVon(a), be2 = .45;
      if (lauf != null){ a = .8 * Math.sin(lauf); b2 = -.8 * Math.sin(lauf); be1 = be2 = 1.45; }
      var j = pose.jubel || 0, dk = pose.deck || 0, wv = pose.welle || 0;
      if (j || dk){
        a = winkel(a); b2 = winkel(b2);
        a = a + ((-PI + .55 + wv) * j + (-2.5) * dk - a * (j + dk));
        b2 = b2 + ((-PI - .55 - wv) * j + (-2.8) * dk - b2 * (j + dk));
        be1 = be1 + (.25 * j + 1.6 * dk - be1 * (j + dk)); be2 = be2 + (.25 * j + 1.6 * dk - be2 * (j + dk));
      }
      var A1 = armPunkte(ax, ay, a, be1), A2 = armPunkte(ax - 1, ay, b2, be2);
      /* hinterer Arm und hinteres Bein (etwas dunkler) */
      strich(ax - 1, ay, A2[0], A2[1], A2[2], A2[3], lk.jacke, 3.9, 3.5, .2);
      ctx.fillStyle = lk.hand; ctx.beginPath(); ctx.arc(A2[2], A2[3], 2.05, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
      var B = beine[1];
      strich(hx - .6, hy, B[0], B[1], B[2], B[3], lk.hose, 4.9, 4.3, .2);
      stiefel(B[2], B[3], lk.stiefel, .15);
      B = beine[0];
      strich(hx + .6, hy, B[0], B[1], B[2], B[3], lk.hose, 4.9, 4.3, 0);
      stiefel(B[2], B[3], lk.stiefel, 0);
      /* Schal-Zipfel hinten (weht beim Rennen) */
      ctx.strokeStyle = lk.schal; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(sx - 3.2, sy + 1.2);
      if (lauf != null) ctx.quadraticCurveTo(sx - 8, sy + 1.5, sx - 12, sy + 2.5 + Math.sin(lauf * 2) * 1.6);
      else ctx.quadraticCurveTo(sx - 5.4, sy + 3, sx - 5.2, sy + 8.5);
      ctx.stroke();
      /* Jacke (Daunenjacke mit Nähten, hinten etwas Schatten) */
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(neig);
      rr(-6.4, -17.2, 12.8, 19.6, 5.4); ctx.fillStyle = lk.jacke; ctx.fill(); ctx.clip();
      ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.fillRect(-7, -18, 4.4, 21);
      ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.fillRect(2.6, -18, 4.2, 21);
      ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = .7;
      ctx.beginPath(); ctx.moveTo(-7, -5.2); ctx.quadraticCurveTo(0, -4.4, 7, -5.2); ctx.moveTo(-7, -10.8); ctx.quadraticCurveTo(0, -10, 7, -10.8); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(-7, .6, 14, 1.8);                    // Saum
      ctx.restore();
      /* Schal um den Hals */
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(neig);
      rr(-4.6, -2.6, 9.2, 4.2, 2); ctx.fillStyle = lk.schal; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = .7;
      ctx.beginPath(); ctx.moveTo(-1.6, -2.3); ctx.lineTo(-1.6, 1.4); ctx.moveTo(1.4, -2.3); ctx.lineTo(1.4, 1.4); ctx.stroke();
      ctx.restore();
      /* Kopf: Haare, Gesicht mit Nase, Auge, Ohr, Mund; Mütze mit Umschlag und Bommel */
      var kx = sx + Math.sin(neig * .5) * 7.2, ky = sy - Math.cos(neig * .5) * 7.2;
      ctx.fillStyle = lk.haar; ctx.beginPath(); ctx.arc(kx - 1.1, ky + .5, 5.4, 0, 6.283); ctx.fill();
      ctx.fillStyle = lk.haut; ctx.beginPath(); ctx.arc(kx + .4, ky, 5.2, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(kx + 5.3, ky + .9, 1.15, 0, 6.283); ctx.fill();                  // Nase
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.beginPath(); ctx.arc(kx - 1, ky + .8, 1.4, 0, 6.283); ctx.fill();   // Ohr
      ctx.fillStyle = '#1b2433'; ctx.beginPath(); ctx.arc(kx + 3, ky - .4, .8, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(225,85,85,.3)'; ctx.beginPath(); ctx.arc(kx + 2.4, ky + 2, 1.5, 0, 6.283); ctx.fill();
      if (j > .3){ ctx.fillStyle = '#7a2a2a'; ctx.beginPath(); ctx.ellipse(kx + 3.9, ky + 3, .9, 1.1 * j, 0, 0, 6.283); ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(90,35,35,.65)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(kx + 3.1, ky + 3); ctx.lineTo(kx + 4.4, ky + 2.8); ctx.stroke(); }
      ctx.fillStyle = lk.muetze; ctx.beginPath(); ctx.arc(kx + .2, ky - .7, 5.9, PI * 1.02, -PI * .02); ctx.closePath(); ctx.fill();
      rr(kx - 5.9, ky - 2.1, 12.2, 2.9, 1.3); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = .5; ctx.beginPath();
      for (var r = -4; r <= 4; r += 2){ ctx.moveTo(kx + r, ky - 2); ctx.lineTo(kx + r, ky + .7); }
      ctx.stroke();
      ctx.fillStyle = '#f3efe6'; ctx.beginPath(); ctx.arc(kx - 1.6 - (lauf != null ? 1.2 : 0), ky - 7.2, 2.4, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.beginPath(); ctx.arc(kx - 1.2 - (lauf != null ? 1.2 : 0), ky - 6.6, 1.5, 0, 6.283); ctx.fill();
      /* vorderer Arm mit Handschuh (und Schneeball) */
      strich(ax, ay, A1[0], A1[1], A1[2], A1[3], lk.jacke, 4.1, 3.7, 0);
      ctx.fillStyle = lk.hand; ctx.beginPath(); ctx.arc(A1[2], A1[3], 2.15, 0, 6.283); ctx.fill();
      if (pose.ball) schneeball(A1[2] + 1.6, A1[3] - 1.4, 2.8);
    }
    /* Schatten im Schnee (wird kleiner und heller beim Springen, länger beim Liegen) */
    function schatten(x, y, pose, dir, dpr){
      var hp = Math.max(0, pose.hopp || 0), k = pose.kipp || 0, s = Math.max(.35, 1 - hp / 30);
      var cx = x - dir * Math.sin(k) * 19 * ks, rx = (8.5 + 12 * Math.abs(Math.sin(k))) * ks * s;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = dunkel() ? 'rgba(0,0,0,' + (.32 * s) + ')' : 'rgba(70,105,160,' + (.2 * s) + ')';
      ctx.beginPath(); ctx.ellipse(cx, y - .5 * ks, rx, 2.3 * ks * s, 0, 0, 6.283); ctx.fill();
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
      p.hopp = (p.hopp || 0) + Math.abs(Math.sin(2 * PI * s)) * 5 * Math.max(.6, SPR);
    }
    function kinderZeichnen(t, dpr){
      if (!boden) return;
      function grund(x){ return tief ? h - FUSS * ks : boden(x); }   // Boden unter den Kindern
      /* Platz prüfen (alle 0,4 s, weil sich der Inhalt beim Scrollen oder Wechseln des Fachs verschiebt);
         bei einem Wechsel blenden die Kinder kurz aus und am neuen Ort wieder ein */
      var dtk = Math.max(0, Math.min(.2, t - letztT)); letztT = t;
      if (t - letztePruefung > .4 || t < letztePruefung){ letztePruefung = t; ziel = platzSuchen(); if (ziel.modus === modus) decke = ziel.decke; }
      if (ziel && (modus !== ziel.modus)){
        kAlpha -= dtk * 4;
        if (kAlpha <= 0 || modus === null){
          kAlpha = 0; modus = ziel.modus; spuren = []; cv.setAttribute('data-kinder', modus);
          paar = ziel.z ? [ { look: LOOKS[0], von: ziel.z[0].von, bis: ziel.z[0].bis }, { look: LOOKS[1], von: ziel.z[1].von, bis: ziel.z[1].bis } ] : null;
          if (ziel.z){ tief = ziel.tief; ks = ziel.k; SPR = ziel.hf; decke = ziel.decke; }
        }
      } else if (modus !== 'aus') kAlpha = Math.min(1, kAlpha + dtk * 3);
      if (!paar || modus === 'aus' || kAlpha <= 0) return;
      ctx.globalAlpha = kAlpha;
      var n = Math.floor(t / RUNDE), u = t - n * RUNDE, P = plan(n), iW = P.iW, iZ = P.iZ, s, d;
      var pose = [{ dir: 1, hopp: 0 }, { dir: -1, hopp: 0 }], x = [];
      /* 1. beide rennen vom alten an den neuen Platz (manchmal mit einem Sprung unterwegs) */
      for (var i = 0; i < 2; i++){
        var a0 = px(i, ende0(n - 1, i)), a1 = px(i, platz1(n, i));
        x[i] = a0 + (a1 - a0) * glatt(u / LAUF);
        if (u < LAUF && Math.abs(a1 - a0) > 4){
          pose[i].lauf = t * 13 + i * 1.3; pose[i].dir = a1 > a0 ? 1 : -1;
          s = (u / LAUF - .3) / .38;
          if (P.hupf[i] && Math.abs(a1 - a0) > 45 && s > 0 && s < 1){ pose[i].hopp = Math.sin(PI * s) * 11 * SPR; pose[i].lauf = PI / 2; }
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
      var v = u - LAUF, xW = x[iW], yW = grund(xW), dW = W.dir;
      if (v >= 0){
        if (P.werfen === 'schnell'){
          if (v < .15){ s = glatt(v / .15); W.arm = .12 + s * 2.28; W.arm2 = -.12 - s * 1.1; W.kipp = .12 * s; W.schritt = .8 * s; }
          else if (v < .32){ s = glatt((v - .15) / .17); W.arm = 2.4 + s * 1.9; W.arm2 = -1.22 + s * 1.6; W.kipp = .12 - .22 * s; W.schritt = .8 + .2 * s; }
          else if (v < .75){ s = glatt((v - .32) / .43); W.arm = 4.3 + s * (6.403 - 4.3); W.arm2 = .38 - s * .5; W.kipp = -.1 * (1 - s); W.schritt = 1 - s; }
        } else {
          if (v < .45){ W.hocke = Math.sin(PI * v / .45); W.arm = .12 - W.hocke * .95; W.arm2 = -.12 - W.hocke * .75; }   // Schnee holen
          else if (v < .85){ s = glatt((v - .45) / .4); W.arm = .12 + s * 2.28; W.arm2 = -.12 - s * 1.1; W.kipp = .12 * s; W.schritt = .8 * s; }
          else if (v < 1.0){ s = glatt((v - .85) / .15); W.arm = 2.4 + s * 1.9; W.arm2 = -1.22 + s * 1.6; W.kipp = .12 - .22 * s; W.schritt = .8 + .2 * s; }
          else if (v < 1.45){ s = glatt((v - 1.0) / .45); W.arm = 4.3 + s * (6.403 - 4.3); W.arm2 = .38 - s * .5; W.kipp = -.1 * (1 - s); W.schritt = 1 - s; }
          if (P.werfen === 'sprung'){
            if (v >= .45 && v < .6) W.hocke = .6 * Math.sin(PI * (v - .45) / .15);
            else if (v >= .6 && v < 1.2) W.hopp = Math.sin(PI * (v - .6) / .6) * 14 * SPR;
          }
        }
      }
      W.ball = u < P.wurf && (P.werfen === 'schnell' || v >= .4);
      /* 4. das andere Kind: getroffen (hüpfen oder umfallen) oder ausweichen (ducken, hochspringen, hechten) */
      var dist = Math.abs(xS - xW), FLUG = Math.min(1.05, .5 + dist / 1600), tr = P.wurf + FLUG, q = u - tr;
      var trifft = P.reakt === 'treffer' || P.reakt === 'umfallen', yS = grund(xS);
      if (P.reakt === 'treffer' && q >= 0 && q < .45){ s = q / .45; Z.hopp += Math.sin(PI * s) * 5; Z.kipp = .25 * Math.sin(PI * s); }
      if (P.reakt === 'umfallen' && q >= 0 && q < 1.2){
        if (q < .3){ s = glatt(q / .3); Z.kipp = 1.4 * s; Z.hopp += Math.sin(PI * q / .3) * 4; Z.jubel = .7 * s; }
        else if (q < .8){ Z.kipp = 1.4; Z.hopp += 2.5; Z.lauf = t * 10; Z.strampeln = true; Z.jubel = .7; }          // liegt im Schnee und strampelt
        else { s = glatt((q - .8) / .4); Z.kipp = 1.4 * (1 - s); Z.hocke = Math.sin(PI * s) * .8; Z.hopp += 2.5 * (1 - s); }
      }
      if (P.reakt === 'ducken'){ d = u - tr + .4; if (d >= 0 && d < .65){ Z.hocke = Math.min(1, d / .15, (.65 - d) / .2); Z.deck = Z.hocke; Z.kipp = -.3 * Z.hocke; } }
      if (P.reakt === 'springen'){ d = (u - tr + .3) / .6; if (d >= 0 && d < 1){ Z.hopp += Math.sin(PI * d) * 22 * SPR; Z.hocke = .5 * Math.sin(PI * d); Z.jubel = Math.sin(PI * d); } }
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
      var xZ = x[iZ], yZ = grund(xZ);
      /* Fussspuren im Schnee (verblassen nach ein paar Sekunden) */
      for (i = 0; i < 2; i++){
        if (pose[i].lauf != null && (pose[i].hopp || 0) < 1 && !pose[i].kipp && (t - letzteSpur[i] > .14 || t < letzteSpur[i])){
          spuren.push({ x: x[i] + pose[i].dir * (spuren.length % 2 ? 2.5 : -1) * ks, t: t }); letzteSpur[i] = t;
        }
      }
      spuren = spuren.filter(function(p){ return t - p.t < 3.5 && p.t <= t; }).slice(-60);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spuren.forEach(function(p){
        var al = .3 * (1 - (t - p.t) / 3.5);
        ctx.fillStyle = dunkel() ? 'rgba(0,0,0,' + (al * 1.3) + ')' : 'rgba(95,130,180,' + al + ')';
        ctx.beginPath(); ctx.ellipse(p.x, grund(p.x) - .3 * ks, 2.3 * ks, .85 * ks, 0, 0, 6.283); ctx.fill();
      });
      schatten(xZ, yZ, Z, Z.dir, dpr); schatten(xW, yW, W, dW, dpr);
      kind(xZ, yZ, paar[iZ].look, Z.dir, Z, dpr);
      kind(xW, yW, paar[iW].look, dW, W, dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Schnee stiebt auf, wenn ein Kind hinfällt oder hechtet */
      if (P.reakt === 'umfallen' && q >= .22 && q < .6) staub(xZ - Z.dir * 16 * ks, yZ - 2 * ks, (q - .22) / .38, true);
      if (P.reakt === 'hechten'){ d = u - tr + .38; if (d >= .38 && d < .75) staub(x[iZ] + Z.dir * 22 * ks, yZ - 2 * ks, (d - .38) / .37, true); }
      /* Schneeball im Flug: trifft – oder fliegt über, unter oder an der leeren Stelle vorbei und landet dahinter im Schnee */
      var hoehe = P.reakt === 'ducken' ? 50 : P.reakt === 'springen' ? 9 * SPR : 26;
      var zp = { x: xS, y: Math.min(yS - 8 * ks, Math.max(yS - hoehe * ks, decke + 4 * ks)) }, sg = xS > xW ? 1 : -1;
      var lx = xS + sg * 36 * ks, land = { x: lx, y: grund(lx) - 2 * ks };
      if (u >= P.wurf && u < tr){
        var g = (u - P.wurf) / FLUG, h0 = hand(xW, yW - (P.werfen === 'sprung' ? 14 * SPR : 0) * ks, dW, 3.35);
        var hoch = Math.min(26 * ks + Math.abs(zp.x - h0.x) * .13, Math.max(0, (h0.y + zp.y) / 2 - decke - 5 * ks));   // nicht hinter den Inhalt
        schneeball(h0.x + (zp.x - h0.x) * g, Math.max(decke + 4 * ks, h0.y + (zp.y - h0.y) * g - Math.sin(PI * g) * hoch), 3.2 * ks);
      }
      if (trifft){ if (q >= 0 && q < .45) staub(zp.x, zp.y, q / .45, false); }
      else if (q >= 0){
        if (q < .28){ s = q / .28; schneeball(zp.x + (land.x - zp.x) * s, zp.y + (land.y - zp.y) * s, 3.2 * ks); }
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
      if (!leise && boden){ kinderZeichnen(t, dpr); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; }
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
      if (!laeuft){ laeuft = true; letzte = performance.now(); requestAnimationFrame(schritt); }
    }
    var warte = 0;
    window.addEventListener('resize', function(){ clearTimeout(warte); warte = setTimeout(function(){ groesse(); if (!laeuft) zeichnen(0); }, 120); });
    function beobachte(mq){ if (!mq) return; var fn = function(){ start(); }; if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
    beobachte(mqDunkel);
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
