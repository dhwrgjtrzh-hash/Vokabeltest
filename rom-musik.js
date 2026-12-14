// Hintergrundmusik für den Spaziergang: eigenes Orchesterstück (musik.mp3), läuft in Schleife
(function () {
  var an = true, audio = null, blobUrl = null, fade = null, ZIEL = 0.55;
  try { an = localStorage.getItem('rom320-musik') !== 'aus'; } catch (e) {}
  fetch('audio/rom-musik.mp3').then(function (r) { return r.ok ? r.blob() : null; })
    .then(function (b) { if (b) { blobUrl = URL.createObjectURL(b); if (audio && !audio.src) audio.src = blobUrl; } })
    .catch(function () {});
  function knopf() {
    var b = document.getElementById('musikBtn'); if (!b) return;
    b.classList.toggle('aus', !an); b.setAttribute('aria-pressed', an ? 'true' : 'false');
    b.title = an ? 'Musik ausschalten' : 'Musik einschalten';
  }
  function blende(ziel, ms, danach) {
    clearInterval(fade); var start = audio.volume, t0 = Date.now();
    fade = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / ms); audio.volume = start + (ziel - start) * k;
      if (k >= 1) { clearInterval(fade); if (danach) danach(); }
    }, 50);
  }
  function start() {
    if (!audio) { audio = new Audio(); audio.loop = true; audio.preload = 'auto'; audio.volume = 0; }
    if (!audio.src) audio.src = blobUrl || 'audio/rom-musik.mp3';
    var p = audio.play(); if (p && p.catch) p.catch(function () {});
    blende(ZIEL, 2500);
  }
  function stopp() { if (audio) blende(0, 600, function () { audio.pause(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    knopf();
    var go = document.getElementById('go');
    if (go) go.addEventListener('click', function () { if (an) start(); });
    var b = document.getElementById('musikBtn');
    if (b) b.addEventListener('click', function () {
      an = !an; try { localStorage.setItem('rom320-musik', an ? 'an' : 'aus'); } catch (e) {}
      knopf(); an ? start() : stopp();
    });
    document.addEventListener('visibilitychange', function () { if (!audio) return; if (document.hidden) stopp(); else if (an) start(); });
  });
})();
