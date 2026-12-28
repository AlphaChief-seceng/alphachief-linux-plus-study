// Extras for /podcast/: playback speed, one episode at a time, and picking up where you left off.
// The players still work without this file.
(function () {
  'use strict';
  var players = Array.from(document.querySelectorAll('audio[data-ep]'));
  var rate = document.getElementById('rate');

  // Private browsing can block storage, so the page must work without it.
  function read(key) { try { return localStorage.getItem('lpp-' + key); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem('lpp-' + key, value); } catch (e) { /* not saved */ } }
  function clock(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  function setRate() {
    players.forEach(function (p) { p.defaultPlaybackRate = p.playbackRate = Number(rate.value); });
  }
  if (read('rate')) rate.value = read('rate');
  if (!rate.value) rate.value = '1';
  setRate();
  rate.addEventListener('change', function () { write('rate', rate.value); setRate(); });
  document.getElementById('speed').hidden = false;

  players.forEach(function (p) {
    var id = p.dataset.ep, state = p.parentNode.querySelector('.state'), last = 0;
    function show() {
      var at = Number(read('at-' + id));
      state.textContent = p.error ? 'This episode could not be loaded.' : at ? 'Resume at ' + clock(at) : read('done-' + id) ? 'Finished' : '';
    }
    show();
    p.addEventListener('loadedmetadata', function () {
      var at = Number(read('at-' + id));
      if (at && at < p.duration - 5) p.currentTime = at;
    });
    p.addEventListener('play', function () {
      state.textContent = '';
      players.forEach(function (o) { if (o !== p) o.pause(); });
    });
    p.addEventListener('timeupdate', function () {
      if (!p.ended && p.currentTime > 5 && Math.abs(p.currentTime - last) >= 3) { last = p.currentTime; write('at-' + id, last); }
    });
    p.addEventListener('pause', function () {
      if (p.ended) return;
      if (p.currentTime > 5) write('at-' + id, p.currentTime);
      show();
    });
    p.addEventListener('ended', function () { write('at-' + id, 0); write('done-' + id, 1); show(); });
    p.addEventListener('error', show);
  });
})();
