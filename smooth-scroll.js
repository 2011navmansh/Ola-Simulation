/* Media guard: block devtools shortcuts and the video save/copy context menu. */
(function () {
  'use strict';
  if (window.__AB_MEDIA_GUARD) return;
  window.__AB_MEDIA_GUARD = true;

  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (k === 'f12' || e.keyCode === 123) { e.preventDefault(); return false; }
    if (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) { e.preventDefault(); return false; }
    if (e.ctrlKey && !e.shiftKey && k === 'u') { e.preventDefault(); return false; }
  }, true);

  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (t && t.tagName === 'VIDEO') { e.preventDefault(); return false; }
  }, true);

  function markVideos() {
    try {
      var vids = document.querySelectorAll('video');
      for (var i = 0; i < vids.length; i++) vids[i].setAttribute('controlsList', 'nodownload');
    } catch (err) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markVideos);
  else markVideos();

  /* If devtools still gets opened (menu / Inspect), reload the page. Ctrl+F is untouched. */
  function devtoolsOpen() {
    try {
      if (window.outerWidth - window.innerWidth > 200) return true;
      if (window.outerHeight - window.innerHeight > 200) return true;
    } catch (e) {}
    return false;
  }
  setInterval(function () {
    var t = Date.now();
    try { debugger; } catch (e) {}
    if (Date.now() - t > 100 || devtoolsOpen()) { try { location.reload(); } catch (e) {} }
  }, 1000);
})();

(function () {
  'use strict';
  if (window.__AB_SMOOTH) return;
  window.__AB_SMOOTH = true;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  } catch (e) {}

  var style = document.createElement('style');
  style.textContent = 'html.lenis,html.lenis body{height:auto}html.lenis,.lenis.lenis-smooth{scroll-behavior:auto!important}';
  document.head.appendChild(style);

  var LERP = 0.0625;

  function canScroll(node) {
    if (!node || node === document.body || node === document.documentElement || !node.hasAttribute) return false;
    if (node.hasAttribute('data-lenis-prevent') || node.hasAttribute('data-lenis-prevent-wheel') || node.hasAttribute('data-lenis-prevent-touch')) return true;
    var st;
    try { st = getComputedStyle(node); } catch (e) { return false; }
    var oy = st.overflowY, ox = st.overflowX;
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 2) return true;
    if ((ox === 'auto' || ox === 'scroll' || ox === 'overlay') && node.scrollWidth > node.clientWidth + 2) return true;
    return false;
  }

  function locked() {
    var h = document.documentElement, b = document.body;
    if (!b) return false;
    if (h.classList.contains('has-intro') || b.classList.contains('menu-open')) return true;
    if (b.style.overflow === 'hidden' || h.style.overflow === 'hidden') return true;
    return false;
  }

  function boot() {
    if (typeof Lenis === 'undefined' || window.AB_LENIS) return;
    var lenis = new Lenis({
      autoRaf: true,
      lerp: LERP,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: LERP,
      touchInertiaMultiplier: 16,
      wheelMultiplier: 1,
      touchMultiplier: 1.15,
      anchors: true,
      prevent: canScroll
    });
    window.AB_LENIS = lenis;

    function syncLock() {
      try { if (locked()) lenis.stop(); else lenis.start(); } catch (e) {}
    }
    syncLock();
    var mo = new MutationObserver(syncLock);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });

    var native = window.scrollTo.bind(window);
    window.scrollTo = function (a, b) {
      if (!window.AB_LENIS) return native(a, b);
      if (a && typeof a === 'object') {
        if (a.behavior === 'instant' || a.behavior === 'auto') return native(a);
        if (typeof a.top === 'number') {
          window.AB_LENIS.scrollTo(a.top);
          return;
        }
      }
      if (typeof a === 'number' && typeof b === 'number') {
        window.AB_LENIS.scrollTo(b);
        return;
      }
      return native(a, b);
    };
  }

  if (typeof Lenis !== 'undefined') {
    boot();
    return;
  }
  var s = document.createElement('script');
  s.src = 'lenis.min.js?v=1.1.19';
  s.onload = boot;
  document.head.appendChild(s);
})();

/* Site-wide notice: announces the new name and domain for 5 seconds on page open. */
(function () {
  'use strict';
  if (window.__AB_DOMAIN_NOTICE) return;
  window.__AB_DOMAIN_NOTICE = true;

  var TEXT = 'Site name and domain changing to Olasimulation.dpdns.org by 10 Dec';
  /* ModelScope serves the file with Content-Disposition: attachment, so a copy on a
     CDN that streams audio inline is used for playback. Source link stays below. */
  var SOUND_URL = 'https://cdn.jsdelivr.net/gh/premiumcaps11-design/ola-notification-sound@master/notify.wav';
  var SOURCE_URL = 'https://www.modelscope.ai/datasets/navmansh/nasdiasdf/file/view/master/notify.wav?id=64053';
  var audio = null;

  function playSound() {
    if (!document.getElementById('ab-domain-notice')) return;
    if (!audio) {
      audio = new Audio(SOUND_URL);
      audio.preload = 'auto';
    }
    audio.currentTime = 0;
    var playing = audio.play();
    if (playing && typeof playing.catch === 'function') playing.catch(function () {});
  }

  function show() {
    if (document.getElementById('ab-domain-notice') || !document.body) return;

    var css = document.createElement('style');
    css.textContent = [
      '.ab-notice{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;display:flex;align-items:center;flex-wrap:wrap;gap:12px;max-width:min(92vw,520px);padding:14px 16px;border:1px solid rgba(255,255,255,.16);border-radius:14px;background:rgba(17,17,20,.96);color:#ecebe6;font:14px/1.45 system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);animation:ab-notice-in .45s cubic-bezier(.16,1,.3,1) both}',
      '.ab-notice.is-out{animation:ab-notice-out .35s ease-in forwards}',
      '.ab-notice-dot{width:8px;height:8px;flex:none;border-radius:50%;background:#ffd27a;box-shadow:0 0 0 4px rgba(255,210,122,.16)}',
      '.ab-notice-body{display:flex;flex-direction:column;gap:2px}',
      '.ab-notice-body strong{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#fff}',
      '.ab-notice-source{color:rgba(255,255,255,.5)!important;font-size:12px;text-decoration:underline;text-underline-offset:2px}',
      '.ab-notice-source:hover{color:#fff!important}',
      '.ab-notice-close{margin-left:auto;padding:0 2px;border:0;background:transparent;color:rgba(255,255,255,.55);font-size:20px;line-height:1;cursor:pointer;flex:none}',
      '.ab-notice-close:hover{color:#fff}',
      '@keyframes ab-notice-in{from{opacity:0;transform:translate(-50%,18px)}to{opacity:1;transform:translate(-50%,0)}}',
      '@keyframes ab-notice-out{from{opacity:1;transform:translate(-50%,0)}to{opacity:0;transform:translate(-50%,18px)}}',
      '@media(max-width:600px){.ab-notice{bottom:16px;font-size:13px}}'
    ].join('');
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.id = 'ab-domain-notice';
    box.className = 'ab-notice';
    box.setAttribute('role', 'status');
    box.innerHTML = '<span class="ab-notice-dot"></span><div class="ab-notice-body"><strong>Important update</strong><span>' + TEXT + '</span><a class="ab-notice-source" href="' + SOURCE_URL + '" target="_blank" rel="noopener">Source file</a></div><button class="ab-notice-close" type="button" aria-label="Dismiss notice">&times;</button>';
    document.body.appendChild(box);
    playSound();

    /* If the browser blocks autoplay, catch the visitor's first click/key press. */
    var events = ['pointerdown', 'touchstart', 'keydown'];
    function onGesture() {
      events.forEach(function (name) { document.removeEventListener(name, onGesture); });
      if (!audio || audio.paused) playSound();
    }
    events.forEach(function (name) { document.addEventListener(name, onGesture); });

    var timer = setTimeout(hide, 5000);
    function hide() {
      clearTimeout(timer);
      events.forEach(function (name) { document.removeEventListener(name, onGesture); });
      box.classList.add('is-out');
      setTimeout(function () {
        if (box.parentNode) box.parentNode.removeChild(box);
      }, 350);
    }
    box.querySelector('.ab-notice-close').addEventListener('click', hide);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();
