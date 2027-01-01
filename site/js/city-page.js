/* City pages: theme switch, background videos, menu state and the form shortcut.
   The homepage does these in its app script; these pages are plain HTML. */
(function () {
  'use strict';
  var root = document.documentElement;

  function themeSwitches() {
    var buttons = document.querySelectorAll('.theme-switch');
    function sync() {
      var light = root.dataset.theme === 'light';
      buttons.forEach(function (b) {
        b.dataset.on = light ? 'light' : 'dark';
        b.setAttribute('aria-checked', String(light));
        b.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
        b.title = light ? 'Dark mode' : 'Light mode';
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        try { localStorage.setItem('qd-theme', root.dataset.theme); } catch (error) { console.warn('[theme] choice not saved', error); }
        sync();
      });
    });
    sync();
  }

  function play(video) {
    video.play().catch(function (error) { console.info('[city] background video not started', error.name); });
  }

  function startWall(video) {
    var src = video.dataset.src;
    if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = src; play(video); return; }
    var script = document.createElement('script');
    script.src = 'https://unpkg.com/hls.js@1/dist/hls.min.js';
    script.onload = function () {
      if (!window.Hls || !window.Hls.isSupported()) return;
      var hls = new window.Hls({ capLevelToPlayerSize: true });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, function () { play(video); });
    };
    document.head.appendChild(script);
  }

  /* After load only, and never for reduced motion or data saving (same rule as the homepage). */
  function videos() {
    var connection = navigator.connection;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (connection && connection.saveData)) return;
    var hero = document.querySelector('.hero-light > video');
    var wall = document.querySelector('.city-wall video');
    setTimeout(function () {
      if (hero) { hero.src = hero.dataset.src; play(hero); }
      if (wall) startWall(wall);
    }, 350);
  }

  function menu() {
    var plates = document.querySelectorAll('.nav-desktop > a, .nav-desktop > .liquid-glass');
    function plate() { plates.forEach(function (el) { el.classList.toggle('nav-plated', scrollY > 8); }); }
    addEventListener('scroll', plate, { passive: true });
    plate();

    var links = [].slice.call(document.querySelectorAll('.nav-desktop a[href^="#"]:not(.nav-cta), .nav-mobile a[href^="#"]:not([href="#contact"])'));
    if (!('IntersectionObserver' in window)) return;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('.city-main section').forEach(function (section) { spy.observe(section); });
  }

  /* "Get free plan" scrolls to the form; put the cursor in the first field too. */
  function formShortcuts() {
    document.querySelectorAll('a[href="#contact"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var field = document.querySelector('#contact input[name="name"]');
        // After the browser's own jump to #contact, which would otherwise clear the focus.
        if (field) setTimeout(function () { field.focus({ preventScroll: true }); }, 50);
      });
    });
  }

  themeSwitches();
  menu();
  formShortcuts();
  if (document.readyState === 'complete') videos(); else addEventListener('load', videos);
})();
