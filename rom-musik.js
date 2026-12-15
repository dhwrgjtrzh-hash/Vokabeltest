// Hintergrundmusik für den Spaziergang: eigenes Orchesterstück (audio/rom-musik.mp3), läuft in Schleife.
// Standardmässig an (15.12.2026, René), startet schon auf der Startseite. Lässt der Browser das nicht zu,
// beginnt sie beim ersten Tippen oder Klicken. Im Kolosseum wird sie leiser (romMusik.ducken).
(function () {
  var an = true, audio = null, fade = null, ZIEL = 0.6, spielt = false, duck = 1;
  try { an = localStorage.getItem('rom320-musik2') !== 'aus'; } catch (e) {}
  function knoepfe() { return document.querySelectorAll('.musikKnopf'); }
  function knopf() {
    var aktiv = an, k = knoepfe(), h = document.getElementById('musikHinweis');
    if (h) h.hidden = !(an && !spielt);
    for (var i = 0; i < k.length; i++) {
      k[i].classList.toggle('aus', !aktiv); k[i].setAttribute('aria-pressed', aktiv ? 'true' : 'false');
      k[i].title = aktiv ? 'Musik ausschalten' : 'Musik einschalten';
    }
  }
  function blende(ziel, ms, danach) {
    clearInterval(fade); var start = audio.volume, t0 = Date.now();
    fade = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / ms); audio.volume = start + (ziel - start) * k;
      if (k >= 1) { clearInterval(fade); if (danach) danach(); }
    }, 50);
  }
  function start() {
    if (!audio) {
      audio = new Audio(); audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
      audio.addEventListener('playing', function () { spielt = true; knopf(); });
      audio.addEventListener('pause', function () { spielt = !audio.paused; knopf(); });
    }
    if (!audio.src) audio.src = 'audio/rom-musik.mp3';
    if (!audio.paused && spielt) { blende(ZIEL * duck, 1500); return; }
    var p = audio.play();
    if (p && p.then) p.then(function () { spielt = true; knopf(); blende(ZIEL * duck, 2500); }, function () { spielt = !audio.paused; knopf(); });
    else blende(ZIEL * duck, 2500);
  }
  function stopp() { if (audio) blende(0, 600, function () { audio.pause(); }); }
  // Erste Berührung irgendwo auf der Seite: Musik starten, falls der Browser sie vorher blockiert hat
  function freischalten(e) {
    if (e && e.target && e.target.closest && e.target.closest('.musikKnopf')) return;
    if (an && !spielt) start();
  }
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'keydown', 'touchstart', 'touchend'].forEach(function (t) {
    window.addEventListener(t, freischalten, { capture: true, passive: true });
  });
  window.romMusik = {
    an: function () { return an; },
    ducken: function (f) { if (Math.abs(f - duck) < 0.01) return; duck = f; if (audio && spielt && an) blende(ZIEL * duck, 900); }
  };
  // Sofort versuchen (Startseite)
  if (an) start();
  document.addEventListener('DOMContentLoaded', function () {
    knopf();
    var go = document.getElementById('go');
    if (go) go.addEventListener('click', function () { if (an && !spielt) start(); });
    var k = knoepfe();
    for (var i = 0; i < k.length; i++) k[i].addEventListener('click', function () {
      // Ist die Musik eingeschaltet, aber noch still (Browser hat blockiert), startet der Knopf sie
      if (an && !spielt) { start(); return; }
      an = !an; try { localStorage.setItem('rom320-musik2', an ? 'an' : 'aus'); } catch (e) {}
      an ? start() : stopp(); knopf();
    });
    document.addEventListener('visibilitychange', function () { if (!audio) return; if (document.hidden) stopp(); else if (an) start(); });
  });
})();
