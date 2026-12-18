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
    const sat=x=>min(1,max(0,x)),mix=(a,b,f)=>a+(b-a)*f,S=t=>sat(t)**2*(3-2*sat(t)),step=(t,a,b)=>S((t-a)/(b-a)),pulse=(t,a,b,c,d)=>step(t,a,b)-step(t,c,d),arc=x=>4*sat(x)*(1-sat(x))
    function at(x,y,a,fn,sx=1,sy=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(sx,sy);fn();ctx.restore()}
    function paint(shape,col,line,w=1){if(col){ctx.fillStyle=col;ctx.fill(shape)}if(line){ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke(shape)}}
    const path=(d,...a)=>paint(new Path2D(d),...a)
    function oval(x,y,w,h,...a){let b=new Path2D();b.ellipse(x,y,w,h,0,0,2*P);paint(b,...a)}
    function rect(x,y,w,h,r,...a){let b=new Path2D();if(b.roundRect)b.roundRect(x,y,w,h,r);else b.rect(x,y,w,h);paint(b,...a)}
    const pen=(d,c,w)=>path(d,null,c,w)
    function stroke(pts,c,w){let b=new Path2D();b.moveTo(...pts[0]);for(let v of pts.slice(1))b.lineTo(...v);paint(b,null,c,w)}
    function grad(a,b,y,v,x=0,u=0){let g=ctx.createLinearGradient(x,y,u,v);g.addColorStop(0,a);g.addColorStop(1,b);return g}
    const looks=[
    {coat:'#f85032',hi:'#ff8150',dark:'#b52f22',trim:'#8e3324',hat:'#ffba2c',hc:'#ffdf67',edge:'#df8623',scarf:'#2267bc',sc:'#489ef0',sd:'#164888',hair:'#813922',skin:'#ffd2aa',shade:'#ec956a',cheek:'#f88470',pants:'#243860',legs:'#374f7b',shoe:'#673d31'},
    {coat:'#2474db',hi:'#50a1fc',dark:'#17489f',trim:'#163d84',hat:'#e64077',hc:'#ff88a5',edge:'#b61e5b',scarf:'#ffb824',sc:'#ffe05e',sd:'#d18208',hair:'#2a1c2a',skin:'#b77349',shade:'#834025',cheek:'#d75c4f',pants:'#2f394b',legs:'#435574',shoe:'#403241'}]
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
    function limb(a,b,d,col,hi,w){stroke([a,b,d],col,w);stroke([a,b,d],hi,w*.8)}
    // Kleidung, Schal und Mützen folgen der Körperbewegung.
    function kid(o){
      const {i,t,u,x,y,hx,hy,sx,sy,body,angle,feet,arms,look:L,phase,m,sgn,joy,hit,duck,blink,winding,thrower,prep,packing,raise}=o
      let bounce=sin(phase*2-1.3)*m+.6*o.release-.4*winding,wind=m*sgn,flow=sin(t/T*P*6+i)
      function arm(n){
          let a=[sx+(n?2:-2.5),sy+1.7],d=arms[n],b=joint(a,d,9.2,1)
          let col=n?L.dark:L.coat
          limb(a,b,d,L.dark,col,6.7)
          stroke([b,[mix(b[0],d[0],.76),mix(b[1],d[1],.76)]],n?L.dark:L.hi,3.9)
          at(...d,atan2(d[1]-b[1],d[0]-b[0]),()=>{
            rect(-4,-3.3,3.5,6.6,1.2,L.sd)
            oval(.5,0,4,3.5,n?L.sd:L.scarf)
            oval(0,-2.7,1.6,1.4,n?L.sd:L.scarf)
            oval(1.3,-1.2,1.8,.88,'#ffffff44')
          })
      }
      function boot(n){
        let a=[hx+(n?1.5:-1.6),hy],d=[feet[n][0],feet[n][1]-2.6],b=joint(a,d,10.85,-1)
        limb(a,b,d,L.pants,n?L.pants:L.legs,7.1)
        at(...feet[n],()=>{
          rect(-3.7,-7.2,7.1,6.8,2,L.shoe)
          rect(-4.1,-7.3,8,2.3,1.1,n?'#d2d5e7':'#faffff')
          rect(-3.9,-4.8,10.7,5,2.3,L.shoe)
          rect(-4,-1.5,11.1,1.9,.85,'#19273e')
          rect(-2,-4.1,4.4,1.2,.6,'#ffffff44')
        })
      }
      at(x,y,0,()=>{
        boot(1);boot(0);arm(1)
        at(sx-4,sy-1,0,()=>{
            let end=-10-5*wind-1.9*flow+1.2*winding-2.2*o.release,down=9-5*m+flow*1.6+1.3*bounce-6*duck
            let pathD='M1 0 Q-5 -3 -8 '+(down*.55)+' T'+end+' '+down
            pen(pathD,L.sd,5.3);pen(pathD,L.scarf,4.4)
            at(end,down,-.24,()=>{for(let x=-1;x<3;x+=1.6)stroke([[x,1],[x-1,3.7]],L.sc,1.1)})
        })
        at(hx,hy,body,()=>{
          let coat='M-7 1 Q-9 -5 -7 -14 Q-6 -18 0 -18 Q6 -18 7 -14 Q10 -3 8 1 Q2 4 -7 1Z'
          path(coat,grad(L.dark,L.hi,0,-9,-6,6),L.dark,.85)
          ctx.clip(new Path2D(coat))
          for(let z=-10;z<=1;z+=5){pen('M-10 '+z+' q12 3 21 0',L.dark,.8);pen('M-10 '+(z+1)+' q12 3 21 0','#ffffff38',.7)}
          pen('M4 -16 Q6 -8 5 3',L.trim,1.3)
          pen('M4.7 -16 Q6.7 -8 5.7 3','#ffedac',.6)
          pen('M-5 -6l3 4',L.trim,1.15)
          pen('M-4 -6l3 4',L.hi,.56)
          if(!thrower && t>=D && u>=3.62){
            const dust=pulse(u,3.62,3.7,4.3,4.98)
            for(let q=0;q<11;q++)oval(6-random(q)*5,-9+7*random(q+8),dust*1.35,dust*1.01,'#fff')
          }
        },.97,1.1)
        let bx=sx+.8+sin(body)*5.1,by=sy-8.9+1.55*duck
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
            at(-1,-3,-.05+.045*bounce-.06*wind,()=>{
              path('M-12 0Q-13 -11 -3 -13Q9 -14 12 0Z',grad(L.hc,L.hat,-11,-1),L.edge,.55)
              for(let a=-7;a<=8;a+=5)pen('M'+a+' -2 Q'+a+' -9 -2 -12','#fff5ce65',.85)
              rect(-12.8,-4,25.5,5.7,2.45,L.edge)
              rect(-12.7,-4.45,25.35,4.55,2,L.hat)
              for(let a=-10;a<12;a+=2.6)pen('M'+a+' -3.2v2.3',L.edge,.76)
              pen('M-11 -5Q1 -8 11 -5','#ffefd8cc',1.2)
              let xc=-3.5-2*wind+1.2*bounce+flow*.4
              oval(xc,-13.4+bounce*.7,4.2,4.15,'#d8e6f3')
              oval(xc-.6,-14.2+bounce*.7,3.75,3.6,'white')
            })
        },.79,.83)
        at(sx,sy,.12*body,()=>{
            rect(-8,-3.8,17.3,6.2,3.1,L.sd);rect(-8,-4.5,17.3,5.1,2.5,L.scarf)
            rect(-6,-3.8,13,1.5,.75,L.sc)
            for(let j=0;j<2;j++)rect(2+2.3*j,-4.5,1.2,5,1,'#fffcdf')
        })
        // Beim Ausatmen löst sich eine kleine Wolke in der kalten Luft auf.
        const breath=((t+.45+i*.93)%2.6)/.86
        if(breath<1 && m<.25 && duck<.2){
          ctx.save();ctx.globalAlpha*=.52*sin(P*breath)
          for(let k=0;k<4;k++){
            let z=1+3.2*breath
            oval(bx+9+breath*(11+k*2),by+4-breath*(3+k*1.6)+sin(k*4),z*1.25,z,'#fff')
          }
          ctx.restore()
        }
        if(o.hold&&o.u<2.36)ball(arms[0][0]+3,arms[0][1]-.8,3.4*step(u,1.6,1.84))
        arm(0)
        if(o.hold&&o.u>=2.36)ball(arms[0][0]+3,arms[0][1]-.8,3.4)
      },dir(i)*K,K)
    }
    
    function random(i){let b=sin(i*137.22+54)*21835.111;return b-Math.floor(b)}
    function burst(x,y,dt,size,n=17){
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
              {
                  ctx.save();ctx.globalAlpha*=.48*(1-elapsed/2.6);oval(fx,ground(fx)+2+ft*4,9,2.35,'#9dbad9');ctx.restore()
                  burst(fx,ground(fx),elapsed,21,6)
              }
          }
          let width=K*(15+o.duck*2-o.air*.46)
          oval(o.x,ground(o.x)+1,width,5,'#678eb534')
          oval(o.x,ground(o.x),width*.76,3.5,'#779acc33')
          kid(o)
          for(let [dx,dy] of o.feet)if(dy>-.9&&o.air<1){const xx=o.x+dir(i)*dx*K;oval(xx,ground(xx)+2,11,2.1,"#e8f4ffd1")}
          if(i===a)burst(o.x+dir(i)*K*13,ground(o.x)-3,u-1.53,29,9)
          if(i!==a&&!a)burst(o.x,ground(o.x)-2,u-4.62,30,9)

      }
      if(u<2.84||u>4.72)return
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
          ball(xat(g),height(g),K*3.4)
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
