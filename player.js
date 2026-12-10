/* ==========================================================================
   VB Player — inline replica of the Booming Bulls course player.
   Add data-vb-player to a <video>; the rest of the UI is built here.
   ========================================================================== */
(function () {
  'use strict';

  var THUMB = {
    db: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=thumbnail-1h-Ks3n-OWf4A-1280x720.jpg',
    fix: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=thumbnail-k169e-Qzptg8-1280x720.jpg',
    install: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=image.png',
    skydome: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=thumbnail-1Dyj-Jpz-JGc-M-1280x720.jpg',
    dmr: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=nV4zzBe.png',
    manager: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=hqdefault.jpg'
  };
  var GROUPS = {
    linkhold: [
      { t: 'DB Tracks — Installation Tutorial', u: 'db-tracks.html', d: 'High quality DB Tracks textures for MSTS & Open Rails.', img: THUMB.db },
      { t: 'MSTS Activity Manager', u: 'msts-activity-manager.html', d: 'Build the tool every MSTS & Open Rails user needs.', img: THUMB.manager },
      { t: 'OpenRails Smooth Zoom', u: 'openrails-smooth-zoom-version.html', d: 'Smooth zoom version coded by @Piravex Bay.', img: THUMB.fix },
      { t: 'Old MSTS Installation Files', u: 'old-msts-installation-files-tutorial.html', d: 'Installing and patching MSTS for Windows 11.', img: THUMB.install },
      { t: 'New Launcher of OpenRails', u: 'new-launcher-of-openrails-cracked.html', d: 'A new launcher for the Indian train simulator.', img: THUMB.skydome }
    ],
    ola: [
      { t: 'DB Tracks, in one click', u: 'msts-tutorial-db-tracks.html', d: 'Download & install high quality DB Tracks textures.', img: THUMB.db },
      { t: 'Fix Activity Error & Edit Consists', u: 'msts-tutorial-fix-activity-error.html', d: 'TSRE5 in MSTS / OpenRails — 100% working.', img: THUMB.fix },
      { t: 'Installing and Patching MSTS', u: 'msts-tutorial-old-msts-installation-files.html', d: 'MSTS for Windows 11 (2022 Edition).', img: THUMB.install },
      { t: 'Create Activity in MSTS', u: 'msts-tutorial-make-activity-old-editor.html', d: 'Commentary · MSTS Open Rails, old editor.' },
      { t: 'High Quality Skydome', u: 'msts-tutorial-skydome.html', d: 'Change the sky to the next level in MSTS.', img: THUMB.skydome },
      { t: 'Old MSTS Installation Files', u: 'old-msts-installation-files-tutorials.html', d: 'Every installation file, in one guide.', img: THUMB.install },
      { t: 'Dakshina Madhya Railway', u: 'dakshina-madhya-railway.html', d: 'Secunderabad to Hubli — the real DMR-1 preview.', img: THUMB.dmr }
    ]
  };

  /* original Booming Bulls button artwork (same PNG files as the course player) */
  var IMG = {
    back10: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled.png',
    fwd10: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled_2.png',
    settings: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled_3.png',
    full: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled_4.png',
    epPrev: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled_5.png',
    epNext: 'https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/allimagesai/repo?Revision=master&FilePath=Untitled_6.png'
  };
  function png(url) { return '<img src="' + url + '" alt="" />'; }

  var ICONS = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    play: '<svg class="vb-i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 4.8a1 1 0 0 1 1.5-.86l10.2 6.4a1.9 1.9 0 0 1 0 3.32l-10.2 6.4A1 1 0 0 1 8 19.2z"/></svg>',
    pause: '<svg class="vb-i-pause" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    back10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 5 6.5 9l5 4"/><path d="M6.5 9h8a5 5 0 0 1 5 5"/><text x="13" y="19.5" font-size="7" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">10</text></svg>',
    fwd10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 5 17.5 9l-5 4"/><path d="M17.5 9h-8a5 5 0 0 0-5 5"/><text x="11" y="19.5" font-size="7" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">10</text></svg>',
    vol: '<svg class="vb-i-vol" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
    muted: '<svg class="vb-i-muted" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L16 12l-6.4 3.6Z"/></svg>',
    queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 6h13M3 12h13M3 18h9"/><path d="m17 12 5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    bull: '<svg class="vb-loader__logo" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M10 16 4 8l8 4 4 6zM38 16l6-8-8 4-4 6z"/><rect x="8" y="16" width="32" height="24" rx="8"/><circle cx="19" cy="27" r="2.2" fill="#0b0b0b"/><circle cx="29" cy="27" r="2.2" fill="#0b0b0b"/><path d="M18 34c3 3 9 3 12 0" stroke="#0b0b0b" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'
  };

  /* inject the stylesheet once (pages live in the project root) */
  function injectCSS() {
    if (document.querySelector('link[data-vb-player-css]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'player.css?v=2';
    link.setAttribute('data-vb-player-css', '');
    (document.head || document.documentElement).appendChild(link);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var m = Math.floor(s / 60);
    return m + ':' + String(s % 60).padStart(2, '0');
  }
  function parseEps(raw, group) {
    if (raw) {
      try { var a = JSON.parse(raw); if (Array.isArray(a) && a.length) return a; } catch (e) {}
    }
    return (GROUPS[group] || []).slice();
  }

  function epCards(eps, currentFile) {
    return eps.map(function (ep, i) {
      var now = String(ep.u).split('/').pop() === currentFile;
      var badge = now ? 'S1E' + (i + 1) + ' • Now Playing' : 'S1E' + (i + 1);
      var bg = ep.img ? ' style="background-image:url(\'' + esc(ep.img) + '\')"' : '';
      return '<a class="vb-ep-card" href="' + esc(ep.u) + '">' +
        '<div class="vb-ep-card__thumb vb-t' + ((i % 6) + 1) + '"' + bg + '"><span class="vb-ep-card__badge">' + esc(badge) + '</span></div>' +
        '<div class="vb-ep-card__title">' + esc(ep.t) + '</div>' +
        '<div class="vb-ep-card__desc">' + esc(ep.d || '') + '</div>' +
        '</a>';
    }).join('');
  }
  function detailEps(eps, currentFile) {
    return eps.map(function (ep, i) {
      var now = String(ep.u).split('/').pop() === currentFile;
      var bg = ep.img ? ' style="background-image:url(\'' + esc(ep.img) + '\')"' : '';
      return '<a class="vb-detail-ep" href="' + esc(ep.u) + '">' +
        '<div class="vb-detail-ep__thumb vb-t' + ((i % 6) + 1) + '"' + bg + '">' +
          '<span class="vb-detail-ep__badge">E' + (i + 1) + '</span>' +
          '<span class="vb-detail-ep__time">' + fmt(ep.len || (i + 2) * 187 + 33) + '</span>' +
          (now ? '<span class="vb-detail-ep__playing">S1E' + (i + 1) + ' • Now Playing</span>' : '') +
        '</div>' +
        '<div class="vb-detail-ep__title">' + esc(ep.t) + '</div>' +
        '<div class="vb-detail-ep__desc">' + esc(ep.d || '') + '</div>' +
        '</a>';
    }).join('');
  }

  function template(cfg, eps) {
    var currentFile = location.pathname.split('/').pop();
    var yt = cfg.youtube || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(cfg.title));
    var hero = cfg.poster ? ' style="background-image:url(\'' + esc(cfg.poster) + '\')"' : '';
    return '' +
    '<button class="vb-back" aria-label="Back">' + ICONS.back + '</button>' +
    '<div class="vb-stage">' +
      '<div class="vb-loader">' + ICONS.bull +
        '<div class="vb-loader__text">Testing Connection<span class="vb-dots"><i>.</i><i>.</i><i>.</i></span></div>' +
      '</div>' +
      '<div class="vb-title-block" role="button" tabindex="0">' +
        '<h1>' + esc(cfg.title) + '<span class="vb-title-tip">View details</span></h1>' +
        '<p>' + esc(cfg.subtitle) + '</p>' +
      '</div>' +
      '<div class="vb-idle-overlay-bg"></div>' +
      '<div class="vb-idle-overlay">' +
        '<div class="vb-idle-overlay__title">' + esc(cfg.title) + '</div>' +
        '<div class="vb-idle-overlay__meta"><span>2026</span><span class="vb-tv-badge">TV</span><span>' + esc(cfg.subtitle) + '</span></div>' +
        '<p class="vb-idle-overlay__desc">' + esc(cfg.desc) + '</p>' +
      '</div>' +
      '<div class="vb-ep-panel">' +
        '<div class="vb-ep-panel__head">Video guides</div>' +
        '<div class="vb-ep-panel__body">' +
          '<button class="vb-ep-panel__arrow prev" aria-label="Previous">' + png(IMG.epPrev) + '</button>' +
          '<div class="vb-ep-panel__row">' + epCards(eps, currentFile) + '</div>' +
          '<button class="vb-ep-panel__arrow next" aria-label="Next">' + png(IMG.epNext) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="vb-controls-bar">' +
        '<div class="vb-progress"><div class="vb-progress__track"><div class="vb-progress__fill"></div></div><div class="vb-progress__tip">0:00</div></div>' +
        '<div class="vb-controls">' +
          '<div class="vb-controls__left">' +
            '<button class="vb-ctrl vb-play" aria-label="Play">' + ICONS.play + ICONS.pause + '</button>' +
            '<button class="vb-ctrl vb-back10" aria-label="Back 10 seconds">' + png(IMG.back10) + '</button>' +
            '<button class="vb-ctrl vb-fwd10" aria-label="Forward 10 seconds">' + png(IMG.fwd10) + '</button>' +
            '<button class="vb-ctrl vb-mute" aria-label="Volume">' + ICONS.vol + ICONS.muted + '</button>' +
            '<span class="vb-time">0:00 / 0:00</span>' +
          '</div>' +
          '<div class="vb-controls__right">' +
            '<button class="vb-ctrl vb-settings" aria-label="Settings">' + png(IMG.settings) + '</button>' +
            '<button class="vb-ctrl vb-full" aria-label="Fullscreen">' + png(IMG.full) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="vb-sheet">' +
        '<div class="vb-sheet__page" data-page="main">' +
          '<button class="vb-row vb-speed-row"><span>Playback Speed</span><span class="vb-row__right"><span class="vb-speed-label">1x</span> <b>›</b></span></button>' +
          '<button class="vb-row vb-sleep-row"><span>Sleep Timer</span><span class="vb-row__right">›</span></button>' +
        '</div>' +
        '<div class="vb-sheet__page" data-page="speed" hidden>' +
          '<button class="vb-sheet__back" data-back>' + ICONS.back + ' Playback Speed</button>' +
          '<div class="vb-sheet__title">Speed</div>' +
          '<button class="vb-speed-opt" data-speed="0.25">0.25x</button>' +
          '<button class="vb-speed-opt" data-speed="0.5">0.5x</button>' +
          '<button class="vb-speed-opt active" data-speed="1">1x</button>' +
          '<button class="vb-speed-opt" data-speed="1.5">1.5x</button>' +
          '<button class="vb-speed-opt" data-speed="2">2x</button>' +
        '</div>' +
        '<div class="vb-sheet__page" data-page="sleep" hidden>' +
          '<button class="vb-sheet__back" data-back>' + ICONS.back + ' Sleep Timer</button>' +
          '<div class="vb-timer-row"><div><div class="vb-timer-row__t">Timer</div><div class="vb-timer-row__s vb-timer-state">Off</div></div>' +
          '<div class="vb-stepper"><button class="vb-minus">−</button><span class="vb-timer-value">30</span><button class="vb-plus">+</button></div></div>' +
          '<div class="vb-toggle-row"><span>End of episode</span><label class="vb-switch"><input type="checkbox" class="vb-end-toggle" /><span></span></label></div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="vb-ctx-menu"><button class="vb-about-open">' + ICONS.info + ' About this video</button></div>' +
    '<div class="vb-about-modal"><div class="vb-about-modal__inner">' +
      '<div class="vb-about-modal__head"><b>About this video</b><button class="vb-about-close" aria-label="Close">×</button></div>' +
      '<div class="vb-about-modal__grid">' +
        '<div class="vb-about-stat"><span>Resolution</span><b>1920 x 1080p</b></div>' +
        '<div class="vb-about-stat"><span>Frame rate</span><b>60 fps</b></div>' +
        '<div class="vb-about-stat"><span>Engine</span><b>HTML5 Video</b></div>' +
        '<div class="vb-about-stat"><span>Server</span><b>' + esc(cfg.server) + '</b></div>' +
      '</div>' +
    '</div></div>' +
    '<div class="vb-detail-modal"><div class="vb-detail-modal__inner">' +
      '<button class="vb-detail-modal__close" aria-label="Close">×</button>' +
      '<div class="vb-detail-modal__hero"' + hero + '><div class="vb-detail-modal__hero-title">' + esc(cfg.title) + '</div></div>' +
      '<div class="vb-detail-modal__body">' +
        '<div class="vb-detail-modal__actions"><button class="vb-resume"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg> Resume video</button></div>' +
        '<div class="vb-detail-modal__grid"><div>' +
          '<div class="vb-detail-meta"><span>2026</span><span class="vb-tv-badge">TV</span><span class="vb-star">★ 8.2</span></div>' +
          '<p class="vb-detail-desc">' + esc(cfg.desc) + '</p>' +
        '</div><div class="vb-detail-cast"><span>From:</span> ' + esc(cfg.server) + ' — free downloads and guides.</div></div>' +
        '<div class="vb-detail-season"><b>Video guides</b><label>' + ICONS.search + '<input class="vb-ep-search" placeholder="Search episodes" /></label></div>' +
        '<div class="vb-detail-eps">' + detailEps(eps, currentFile) + '</div>' +
      '</div>' +
    '</div></div>';
  }

  function build(video) {
    if (video.getAttribute('data-vb-built')) return;
    video.setAttribute('data-vb-built', '1');
    injectCSS();

    var d = video.dataset;
    var cfg = {
      title: d.vbTitle || video.getAttribute('title') || document.title,
      subtitle: d.vbSubtitle || 'Video guide',
      desc: d.vbDesc || 'A free video guide from ' + (d.vbServer || 'Ola Simulations') + '.',
      poster: d.vbPoster || video.getAttribute('poster') || '',
      youtube: d.vbYoutube || '',
      server: d.vbServer || (location.hostname.indexOf('linkhost') > -1 ? 'LinkHost' : 'Ola Simulations'),
      group: d.vbGroup || ''
    };
    var eps = parseEps(d.vbEps, cfg.group);
    var currentFile = location.pathname.split('/').pop();
    for (var e = 0; e < eps.length; e++) {
      if (String(eps[e].u).split('/').pop() === currentFile) {
        if (!cfg.poster && eps[e].img) {
          cfg.poster = eps[e].img;
          video.setAttribute('poster', eps[e].img);
        }
        break;
      }
    }

    var root = document.createElement('div');
    root.className = 'vb-player';
    root.innerHTML = template(cfg, eps);

    var parent = video.parentNode;
    parent.insertBefore(root, video);
    root.querySelector('.vb-stage').insertBefore(video, root.querySelector('.vb-stage').firstChild);
    video.classList.add('vb-video');
    video.removeAttribute('controls');

    wire(root, video, cfg);
  }

  function wire(root, video, cfg) {
    var q = function (s) { return root.querySelector(s); };
    var stage = q('.vb-stage');
    var loader = q('.vb-loader');
    var playBtn = q('.vb-play');
    var muteBtn = q('.vb-mute');
    var timeEl = q('.vb-time');
    var fill = q('.vb-progress__fill');
    var progress = q('.vb-progress');
    var tip = q('.vb-progress__tip');
    var sheet = q('.vb-sheet');
    var epPanel = q('.vb-ep-panel');
    var epRow = q('.vb-ep-panel__row');
    var idleOverlay = q('.vb-idle-overlay');
    var idleBg = q('.vb-idle-overlay-bg');
    var ctxMenu = root.parentNode.querySelector('.vb-ctx-menu');
    var aboutModal = root.parentNode.querySelector('.vb-about-modal');
    var modal = root.parentNode.querySelector('.vb-detail-modal');

    var DURATION = 0, current = 0, speed = 1, playing = false;
    var timerMinutes = 30, timerLeft = 0, dragging = false, showEndsAt = false;
    var minElapsed = false, canPlay = false, loaderDone = false;
    var uiTimer = null, idleTimer = null;

    /* resume position */
    var COOKIE = 'vb_player_' + (location.pathname.split('/').pop().replace(/\.html?$/, '') || 'video');
    var restored = false, lastSaved = 0;
    function readSavedTime() {
      var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=(\\d+(?:\\.\\d+)?)'));
      return m ? parseFloat(m[1]) : 0;
    }
    function saveTime(t) {
      if (!restored || !isFinite(t)) return;
      document.cookie = COOKIE + '=' + Math.floor(t) + '; path=/; max-age=' + (30 * 24 * 60 * 60) + '; SameSite=Lax';
    }

    function clockTime(date) {
      return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }
    function render() {
      var label = fmt(current) + ' / ' + fmt(DURATION);
      if (showEndsAt) {
        var ends = new Date(Date.now() + Math.max(0, DURATION - current) * 1000);
        label += ' • Ends at ' + clockTime(ends);
      }
      timeEl.textContent = label;
      fill.style.width = (DURATION ? (current / DURATION * 100) : 0) + '%';
    }
    timeEl.addEventListener('click', function (e) { e.stopPropagation(); showEndsAt = !showEndsAt; render(); });

    /* loader stays until the video is actually ready (min 1.5s) */
    function maybeHideLoader() {
      if (minElapsed && canPlay && !loaderDone) {
        loaderDone = true;
        loader.classList.add('gone');
      }
    }
    setTimeout(function () { minElapsed = true; maybeHideLoader(); }, 1500);
    function videoReady() { canPlay = true; maybeHideLoader(); }
    video.addEventListener('canplay', videoReady);
    video.addEventListener('loadeddata', videoReady);
    setTimeout(function () { if (!loaderDone) { loaderDone = true; loader.classList.add('gone'); } }, 10000);

    video.addEventListener('loadedmetadata', function () {
      if (isFinite(video.duration) && video.duration > 0) DURATION = Math.round(video.duration);
      var saved = readSavedTime();
      if (saved > 1 && saved < DURATION - 5) {
        try { video.currentTime = saved; current = saved; } catch (e) {}
      }
      lastSaved = saved;
      restored = true;
      render();
    });
    video.addEventListener('timeupdate', function () {
      if (!dragging) { current = video.currentTime; render(); }
      if (restored && video.currentTime - lastSaved >= 2) {
        lastSaved = video.currentTime;
        saveTime(video.currentTime);
      }
    });
    video.addEventListener('play', function () { playing = true; playBtn.classList.add('playing'); showUI(); });
    video.addEventListener('pause', function () { playing = false; playBtn.classList.remove('playing'); showUI(); saveTime(video.currentTime); });
    video.addEventListener('ended', function () { playing = false; playBtn.classList.remove('playing'); showUI(); saveTime(0); });
    window.addEventListener('pagehide', function () { saveTime(video.currentTime); });
    window.addEventListener('beforeunload', function () { saveTime(video.currentTime); });

    setInterval(function () {
      if (timerLeft > 0 && playing) {
        timerLeft--;
        if (timerLeft <= 0) { video.pause(); timerLeft = 0; q('.vb-timer-state').textContent = 'Off'; }
      }
    }, 1000);

    function armIdleOverlay() {
      idleOverlay.classList.remove('show');
      idleBg.classList.remove('show');
      clearTimeout(idleTimer);
      if (!playing) {
        idleTimer = setTimeout(function () {
          if (!playing && !dragging) { idleOverlay.classList.add('show'); idleBg.classList.add('show'); }
        }, 1500);
      }
    }
    function showUI() {
      root.classList.remove('ui-hidden');
      clearTimeout(uiTimer);
      if (playing) {
        uiTimer = setTimeout(function () { if (playing) root.classList.add('ui-hidden'); }, 1500);
      }
      armIdleOverlay();
    }
    function setPlaying(on) {
      if (on) video.play().catch(function () {});
      else video.pause();
      showUI();
    }
    playBtn.addEventListener('click', function (e) { e.stopPropagation(); setPlaying(!playing); });

    stage.addEventListener('mousemove', showUI);
    stage.addEventListener('click', function (e) {
      if (dragging) return;
      if (e.target.closest('.vb-controls-bar, .vb-sheet, .vb-title-block, .vb-back, .vb-ep-panel')) return;
      showUI();
      setPlaying(!playing);
    });

    q('.vb-back').addEventListener('click', function (e) {
      e.stopPropagation();
      if (history.length > 1) history.back();
    });
    q('.vb-back10').addEventListener('click', function (e) {
      e.stopPropagation(); video.currentTime = Math.max(0, video.currentTime - 10); showUI();
    });
    q('.vb-fwd10').addEventListener('click', function (e) {
      e.stopPropagation(); video.currentTime = Math.min(DURATION || video.duration || 0, video.currentTime + 10); showUI();
    });
    muteBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      video.muted = !video.muted;
      muteBtn.classList.toggle('muted', video.muted);
    });

    function paintSeek(clientX) {
      var r = progress.getBoundingClientRect();
      var x = Math.max(0, Math.min(r.width, clientX - r.left));
      var t = r.width ? (x / r.width) * DURATION : 0;
      current = t;
      fill.style.width = (r.width ? x / r.width * 100 : 0) + '%';
      tip.style.left = x + 'px';
      tip.textContent = fmt(t);
    }
    progress.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
      dragging = true;
      progress.classList.add('dragging');
      showUI();
      paintSeek(e.clientX);
      if (progress.setPointerCapture) { try { progress.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    window.addEventListener('pointermove', function (e) {
      if (dragging) paintSeek(e.clientX);
      else if (root.matches(':hover')) {
        var r = progress.getBoundingClientRect();
        var x = Math.max(0, Math.min(r.width, e.clientX - r.left));
        tip.style.left = x + 'px';
        tip.textContent = fmt(r.width ? (x / r.width) * DURATION : 0);
      }
    }, { passive: true });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      progress.classList.remove('dragging');
      try { video.currentTime = current; } catch (e) {}
      render();
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    q('.vb-full').addEventListener('click', function (e) {
      e.stopPropagation();
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
    });

    /* liquid-glass episode selector */
    var queueBtn = q('.vb-queue');
    if (queueBtn) queueBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showUI();
      sheet.classList.remove('open');
      epPanel.classList.toggle('open');
    });
    epPanel.addEventListener('click', function (e) { e.stopPropagation(); });
    var epPrev = q('.vb-ep-panel__arrow.prev'), epNext = q('.vb-ep-panel__arrow.next');
    function updateArrows() {
      epPrev.style.opacity = epRow.scrollLeft <= 2 ? '0.65' : '1';
      epNext.style.opacity = epRow.scrollLeft + epRow.clientWidth >= epRow.scrollWidth - 2 ? '0.65' : '1';
    }
    epRow.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
    epPrev.addEventListener('click', function () { epRow.scrollBy({ left: -280, behavior: 'smooth' }); });
    epNext.addEventListener('click', function () { epRow.scrollBy({ left: 280, behavior: 'smooth' }); });
    document.addEventListener('click', function () { epPanel.classList.remove('open'); });

    /* settings pages */
    function page(name) {
      sheet.querySelectorAll('.vb-sheet__page').forEach(function (p) { p.hidden = p.dataset.page !== name; });
    }
    q('.vb-settings').addEventListener('click', function (e) {
      e.stopPropagation();
      sheet.classList.toggle('open');
      if (sheet.classList.contains('open')) page('main');
    });
    sheet.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { sheet.classList.remove('open'); });
    sheet.querySelectorAll('[data-back]').forEach(function (b) {
      b.addEventListener('click', function () { page('main'); });
    });
    q('.vb-speed-row').addEventListener('click', function () { page('speed'); });
    q('.vb-sleep-row').addEventListener('click', function () { timerLeft = timerMinutes * 60; page('sleep'); });
    sheet.querySelectorAll('.vb-speed-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        speed = parseFloat(btn.dataset.speed);
        video.playbackRate = speed;
        q('.vb-speed-label').textContent = btn.dataset.speed + 'x';
        sheet.querySelectorAll('.vb-speed-opt').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        page('main');
      });
    });
    function showTimer() {
      q('.vb-timer-value').textContent = timerMinutes;
      q('.vb-timer-state').textContent = timerMinutes > 0 ? timerMinutes + ' min' : 'Off';
    }
    q('.vb-minus').addEventListener('click', function () { timerMinutes = Math.max(0, timerMinutes - 5); showTimer(); });
    q('.vb-plus').addEventListener('click', function () { timerMinutes = Math.min(240, timerMinutes + 5); showTimer(); });
    q('.vb-end-toggle').addEventListener('change', function () {
      timerMinutes = this.checked ? 0 : 30;
      showTimer();
    });

    /* title → details modal */
    function openModal() { root.classList.remove('ui-hidden'); modal.classList.add('open'); }
    function closeModal() { modal.classList.remove('open'); }
    var titleBlock = q('.vb-title-block');
    titleBlock.addEventListener('click', openModal);
    titleBlock.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
    });
    q('.vb-detail-modal__close').addEventListener('click', closeModal);
    q('.vb-resume').addEventListener('click', function () { closeModal(); setPlaying(true); });
    q('.vb-ep-search').addEventListener('input', function () {
      var term = this.value.trim().toLowerCase();
      modal.querySelectorAll('.vb-detail-ep').forEach(function (card) {
        card.style.display = card.textContent.toLowerCase().includes(term) ? '' : 'none';
      });
    });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

    /* custom right-click menu */
    root.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      ctxMenu.style.left = Math.min(e.clientX, innerWidth - 200) + 'px';
      ctxMenu.style.top = Math.min(e.clientY, innerHeight - 80) + 'px';
      ctxMenu.classList.add('open');
    });
    video.addEventListener('dragstart', function (e) { e.preventDefault(); });
    ctxMenu.addEventListener('click', function (e) { e.stopPropagation(); });
    function closeAbout() { aboutModal.classList.remove('open'); }
    q('.vb-about-open').addEventListener('click', function () {
      ctxMenu.classList.remove('open');
      aboutModal.classList.add('open');
    });
    q('.vb-about-close').addEventListener('click', closeAbout);
    aboutModal.addEventListener('click', function (e) { if (e.target === aboutModal) closeAbout(); });

    document.addEventListener('click', function () { ctxMenu.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeAbout(); ctxMenu.classList.remove('open'); }
      var t = e.target;
      if (t && ((t.tagName || '').toLowerCase() === 'input' || (t.tagName || '').toLowerCase() === 'textarea' || t.isContentEditable)) return;
      if (!root.matches(':hover') && !root.contains(document.activeElement)) return;
      if (modal.classList.contains('open') || aboutModal.classList.contains('open')) return;
      if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); setPlaying(!playing); }
      else if (e.key && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (document.fullscreenElement) document.exitFullscreen();
        else if (root.requestFullscreen) root.requestFullscreen();
      } else if (e.key === 'ArrowLeft') { e.preventDefault(); video.currentTime = Math.max(0, video.currentTime - 5); showUI(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); video.currentTime = Math.min(DURATION || video.duration || 0, video.currentTime + 5); showUI(); }
    });

    render();
    armIdleOverlay();
  }

  function init() {
    var vids = document.querySelectorAll('video[data-vb-player]');
    for (var i = 0; i < vids.length; i++) build(vids[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
