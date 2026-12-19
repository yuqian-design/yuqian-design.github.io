(function () {
  'use strict';

  var MOTION = {
    ease: 'cubic-bezier(.2,.8,.2,1)',
    fade: 240,
    rise: 320,
    riseDim: 0.32,
    riseBlur: 8,
    mask: 360,
    morph: 320,
    swap: 200,
    hoverGo: 140,
    hoverBack: 450,
    push: 320,
    pushParallax: 0.3,
    alert: 240,
    alertScale: 1.08,
    pop: 120,
    flashIn: 300,
    inkStep: 120,
    flash: 700,

    hoverFast: 100,
    hoverSlow: 150,
    hoverEase: 'cubic-bezier(.25,.46,.45,.94)',
    pressScale: 0.98,
    pressMs: 150,
    tipDelay: 450,
    tipIn: 100,
    tipWarm: 600,
    popIn: 200,
    popOut: 110,
    popShift: 8,
    popEase: 'cubic-bezier(0,0,.58,1)',
    panel: 320,
    panelEase: 'cubic-bezier(.32,.72,0,1)',
    panelTravel: 32,
    panelBack: 280,
    miniIn: 180,
    miniOut: 180,
    miniShift: 10,
    listItem: 300,
    listGap: 50,
    listMax: 6,
    listShift: 8,
    listEase: 'cubic-bezier(.23,1,.32,1)',
    replace: 200,
    replaceOut: 100,
    replaceIn: 160,
    replaceEase: 'cubic-bezier(.25,.46,.45,.94)',
    swapOut: 100,
    swapIn: 160,
    collapse: 240,
    progressStall: 900,
    progressHold: 250,
    typeCps: 22,
    typeJitter: 0.3,
    typeComma: 100,
    typePeriod: 120,
    caretPeriod: 1000,
    caret: 1000,
    caretW: 2,
    stream: 180,
    streamGap: 40,
    pulse: 2000,
    pulseEase: 'cubic-bezier(.4,0,.6,1)',
    focus: 200,
    grow: 300,
    growEase: 'cubic-bezier(.23,1,.32,1)',
    scroll: 450,
    scrollEase: 'cubic-bezier(.32,.72,0,1)',
    flashRow: 600,
    shake: 240,
    hint: 600,
    hintWindow: 4000,
    handoffOut: 200,
    handoffIn: 280,
    reducedFade: 120,
    duo: 380,
    duoEase: 'cubic-bezier(.32,.72,0,1)',
    gradText: 2400,
    gradTextIn: 300
  };

  MOTION.stagger = MOTION.listItem;
  MOTION.staggerGap = MOTION.listGap;
  MOTION.hover = MOTION.hoverSlow;

  var CFG = window.FLOW_CONFIG || {};
  var DEV = CFG.device || 'mac';
  var VW = CFG.width || (DEV === 'phone' ? 402 : 1512);
  var VH = CFG.height || (DEV === 'phone' ? 874 : 982);
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var QS = new URLSearchParams(location.search);
  var EMBED = true;
  var BASEONLY = QS.get('debugBaseOnly') === '1';
  var APP = CFG.app || ((location.pathname.match(/proto\/([^\/]+)\//) || [])[1]) || '';
  var SCENES = (CFG.scenes && CFG.scenes.length) ? CFG.scenes : null;
  var scene = null;
  var inFrame = (function () { try { return window.parent && window.parent !== window; } catch (e) { return true; } })();

  var screens = [];
  var byId = {};
  var byAlias = {};
  var cur = null;
  var curEl = null;
  var hist = [];
  var busy = false;
  var timers = [];
  var stage, bar, cat, qpanel;
  var warned = {};
  var hoverWatch = null;
  var autos = [];
  var autoPauseKey = false;
  var autoPauseHover = false;
  var autoTick = null;
  var introRun = null;
  var missTimes = [];
  var tipEl = null, tipTimer = null, lastTipHide = 0;
  var STATE = {};
  var restartBtn = null, idleTimer = null;
  var KINDS = {
    primary:  { ms: 'slow', radius: 8, tone: 'dark', scale: 'press' },
    'primary-dark': { ms: 'slow', radius: 8, tone: 'dark', scale: 'press', hover: 'rgba(255,255,255,.14)', pressFx: 'rgba(255,255,255,.22)' },
    button:   { ms: 'slow', radius: 8, scale: 'press' },
    pill:     { ms: 'slow', radius: 'half', scale: 'press' },
    chip:     { ms: 'slow', radius: 'half' },
    card:     { ms: 'slow', radius: 12 },
    shutter:  { ms: 'slow', radius: 'half', scale: 'press' },
    icon:     { ms: 'fast', radius: 8 },
    row:      { ms: 'fast', radius: 10 },
    tab:      { ms: 'fast', radius: 8 },
    menuitem: { ms: 'fast', radius: 6 },
    badge:    { ms: 'fast', radius: 'half' },
    nav:      { ms: 'fast', radius: 8, hover: false, filter: 'brightness(.785) contrast(1.61)', pressFx: 'rgba(28,25,23,.08)' },
    link:     { ms: 'fast', radius: 4, hover: false, pressFx: false },
    field:    { ms: 'fast', radius: 6, hover: false, pressFx: false, cursor: 'text' }
  };
  var TONE = {
    light: { hover: 'rgba(28,25,23,.06)', pressFx: 'rgba(28,25,23,.10)', blend: 'multiply' },
    dark:  { hover: 'rgba(255,255,255,.10)', pressFx: 'rgba(255,255,255,.18)', blend: 'screen' }
  };
  var TOC_LOOK = {
    dashW: 12, curW: 18, dashH: 1, gap: 20,
    dashColor: '#9C9C98', hoverColor: '#30302E', curColor: '#141413',
    pillBg: '#141413', pillColor: '#FAF9F5', pillH: 24, pillR: 12, pillPadX: 12, pillGap: 10,
    font: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif', fontSize: 12, fontWeight: 400,
    hitW: 30,
    dashMs: 250, pillMs: 180, pillShift: 4, fadeMs: 300,
    jumpGap: 32,
    spyRatio: 0.4,
    dragPx: 4, dragMin: 0.8,
    hideBelow: 0.5
  };

  function normId(s) {
    if (s == null) return '';
    s = String(s).trim();
    try { s = decodeURIComponent(s); } catch (e) {}
    if (/^I?\d+-\d+([;_]\d+-\d+)*$/.test(s)) s = s.replace(/-/g, ':').replace(/_/g, ';');
    return s;
  }
  function find(key) {
    if (key == null) return null;
    if (typeof key === 'object') return key;
    var id = normId(key);
    if (byId[id]) return byId[id];
    var a = byAlias[String(key)];
    if (a && a.length === 1) return a[0];
    return null;
  }
  function urlKey(s) {
    if (s.alias && byAlias[s.alias] && byAlias[s.alias].length === 1) return s.alias;
    return s.id.replace(/:/g, '-').replace(/;/g, '_');
  }
  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function px(e, r) {
    e.style.left = r.x + 'px'; e.style.top = r.y + 'px';
    if (r.w != null) e.style.width = r.w + 'px';
    if (r.h != null) e.style.height = r.h + 'px';
  }
  function warnOnce(k, msg) {
    if (warned[k]) return;
    warned[k] = 1;
    console.warn('[flow] ' + msg);
  }
  function anim(e, kf, ms, extra) {
    var o = { duration: ms, easing: MOTION.ease, fill: 'both' };
    for (var k in (extra || {})) o[k] = extra[k];
    return e.animate(kf, o).finished.catch(function () {});
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function decode(img) {
    if (!img || !img.decode) return Promise.resolve();
    return Promise.race([img.decode().catch(function () {}), wait(1500)]);
  }
  function holeClip(r) {
    return "path(evenodd, 'M0 0H" + VW + 'V' + 99999 + 'H0Z ' + [].concat(r).map(rectD).join(' ') + "')";
  }
  function rectD(r) { return 'M' + r.x + ' ' + r.y + 'h' + r.w + 'v' + r.h + 'h' + (-r.w) + 'Z'; }
  function rectsClip(rs) { return rs.length ? "path('" + rs.map(rectD).join(' ') + "')" : 'inset(100%)'; }

  function place(s) {
    if (!s) return { k: 1, ox: 0, oy: 0 };
    if (s._pl) return s._pl;
    var k = 1, ox = 0, oy = 0;
    if (s.fit === 'contain' || s.fit === 'width') {
      k = s.fit === 'width' ? VW / s.w : Math.min(VW / s.w, VH / s.h);
      ox = (VW - s.w * k) / 2; oy = Math.max(0, (VH - s.h * k) / 2);
    } else if (s.pos) {
      ox = s.pos.x || 0; oy = s.pos.y || 0;
    } else if (s.shell === 'none' && !s.regions && (s.w > VW || s.h > VH)) {
      k = Math.min(VW / s.w, VH / s.h);
      ox = (VW - s.w * k) / 2; oy = (VH - s.h * k) / 2;
    } else if (!s.regions && s.w < VW && s.h < VH && s.place !== 'topleft') {
      ox = Math.round((VW - s.w) / 2); oy = Math.round((VH - s.h) / 2);
    }
    return (s._pl = { k: k, ox: ox, oy: oy });
  }
  function screenOf(e) { return e && e.dataset ? byId[e.dataset.id] : null; }
  function viewRect(e, r) {
    var s = screenOf(e), p = place(s);
    var x = r.x, y = r.y, w = r.w, h = r.h;
    var reg = r.in && e._regions ? e._regions[r.in] : null;
    if (reg) {
      y -= reg.view.scrollTop; x -= reg.view.scrollLeft;
      var R = reg.r, x1 = Math.max(x, R.x), y1 = Math.max(y, R.y), x2 = Math.min(x + w, R.x + R.w), y2 = Math.min(y + h, R.y + R.h);
      x = x1; y = y1; w = Math.max(0, x2 - x1); h = Math.max(0, y2 - y1);
    } else if (e.classList.contains('fl-scroll')) {
      y -= e.scrollTop;
    }
    return { x: p.ox + x * p.k, y: p.oy + y * p.k, w: w * p.k, h: h * p.k };
  }
  function viewRects(e, rs) { return [].concat(rs || []).map(function (r) { return viewRect(e, r); }); }
  function copyScroll(a, b) {
    if (!a || !b) return;
    if (a.classList.contains('fl-scroll') && b.classList.contains('fl-scroll')) b.scrollTop = a.scrollTop;
    var ra = a._regions || {}, rb = b._regions || {};
    var ka = Object.keys(ra), kb = Object.keys(rb), hit = 0;
    ka.forEach(function (id) { if (rb[id]) { rb[id].view.scrollTop = ra[id].view.scrollTop; hit++; } });
    if (!hit && ka.length && ka.length === kb.length) ka.forEach(function (id, i) { rb[kb[i]].view.scrollTop = ra[id].view.scrollTop; });
  }
  function grabScroll(e) {
    if (!e) return null;
    var o = { whole: e.classList.contains('fl-scroll') ? e.scrollTop : null, regions: {} };
    var r = e._regions || {};
    Object.keys(r).forEach(function (id) { o.regions[id] = r[id].view.scrollTop; });
    return o;
  }
  function putScroll(e, o) {
    if (!e || !o) return;
    if (o.whole != null && e.classList.contains('fl-scroll')) e.scrollTop = o.whole;
    var r = e._regions || {};
    Object.keys(o.regions || {}).forEach(function (id) { if (r[id]) r[id].view.scrollTop = o.regions[id]; });
  }
  function snapshot(src, before) {
    var c = src.cloneNode(true);
    c.classList.add('fl-clone');
    var regs = {};
    [].forEach.call(c.querySelectorAll('.fl-region'), function (v) { regs[v.dataset.region] = { view: v }; });
    c._regions = regs;
    if (before) before.parentNode.insertBefore(c, before.nextSibling); else stage.appendChild(c);
    copyScroll(src, c);
    return c;
  }

  function bezier(str) {
    var m = /cubic-bezier\(([^)]+)\)/.exec(str || '');
    var p = m ? m[1].split(',').map(parseFloat) : [0.25, 0.1, 0.25, 1];
    function bx(t) { return 3 * (1 - t) * (1 - t) * t * p[0] + 3 * (1 - t) * t * t * p[2] + t * t * t; }
    function by(t) { return 3 * (1 - t) * (1 - t) * t * p[1] + 3 * (1 - t) * t * t * p[3] + t * t * t; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
      return by(t);
    };
  }
  function onLeave(e, fn) { if (e) (e._cleanup = e._cleanup || []).push(fn); }
  function runCleanup(e) { var c = e && e._cleanup; if (!c) return; e._cleanup = []; c.forEach(function (f) { try { f(); } catch (x) {} }); }
  function addFinisher(e, fn) { if (e) (e._finishers = e._finishers || []).push(fn); }
  function toStage(e, pt) { var p = place(screenOf(e)); return { x: p.ox + pt.x * p.k, y: p.oy + pt.y * p.k }; }
  function clientToStage(r) {
    var st = stage.getBoundingClientRect(), k = st.width / VW;
    return { x: (r.left - st.left) / k, y: (r.top - st.top) / k, w: r.width / k, h: r.height / k };
  }
  function hostOf(e, inId) {
    var s = screenOf(e);
    var reg = inId && e._regions ? e._regions[inId] : null;
    if (inId && !reg) warnOnce('in' + inId, '没有这个滚动区：' + inId + '（' + (s ? s.alias || s.id : '') + '）');
    if (reg) return { el: reg.el, ox: reg.ox, oy: reg.oy, src: reg.r.img, w: reg.r.cw || reg.r.w, h: null, reg: reg };
    return { el: e.querySelector('.fl-content') || e, ox: 0, oy: 0, src: s ? s.img : '', w: s ? s.w : VW, h: s ? (s.regions ? VH : s.h) : VH, reg: null };
  }
  function srcInfo(e, src, H) {
    if (!src || src === 'self') return { src: H.src, ox: H.ox, oy: H.oy, w: H.w, h: H.h };
    var s2 = find(src);
    if (s2) return { src: s2.img, ox: 0, oy: 0, w: s2.w, h: s2.regions ? VH : s2.h };
    return { src: src, ox: 0, oy: 0, w: null, h: null };
  }
  function imgBox(parent, info, rect, at, O) {
    var d = el('div', 'fl-kit', parent);
    var a = at || rect;
    px(d, { x: a.x - O.ox, y: a.y - O.oy, w: rect.w, h: rect.h });
    d.style.overflow = 'hidden';
    var im = el('img', '', d);
    im.alt = ''; im.draggable = false;
    im.style.position = 'absolute'; im.style.maxWidth = 'none';
    im.style.left = -(rect.x - info.ox) + 'px'; im.style.top = -(rect.y - info.oy) + 'px';
    if (info.w) im.style.width = info.w + 'px';
    else im.addEventListener('load', function () { im.style.width = (im.naturalWidth / (info.k || 2)) + 'px'; });
    if (info.h) im.style.height = info.h + 'px';
    im.src = info.src;
    return d;
  }
  function patchBox(parent, info, rect, from, O) {
    var d = el('div', 'fl-kit fl-patch', parent);
    px(d, { x: rect.x - O.ox, y: rect.y - O.oy, w: rect.w, h: rect.h });
    d.style.overflow = 'hidden';
    var s2 = el('div', '', d);
    s2.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;overflow:hidden;transform-origin:0 0;transform:scale(' + (rect.w / 2) + ',' + (rect.h / 2) + ')';
    var im = el('img', '', s2);
    im.alt = ''; im.draggable = false;
    im.style.cssText = 'position:absolute;max-width:none;image-rendering:pixelated;left:' + (-(from.x - 1 - info.ox)) + 'px;top:' + (-(from.y - 1 - info.oy)) + 'px;' +
      (info.w ? 'width:' + info.w + 'px;' : '') + (info.h ? 'height:' + info.h + 'px;' : '');
    im.src = info.src;
    return d;
  }

  function underFx(host, d) {
    for (var c = host.firstChild; c; c = c.nextSibling) {
      if (c !== d && c.nodeType === 1 && (c.classList.contains('fl-hot') || c.classList.contains('fl-fx'))) { host.insertBefore(d, c); return; }
    }
  }


  function hexRgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function gradAt(stops, f) {
    for (var i = 1; i < stops.length; i++) if (f <= stops[i][0]) {
      var a = stops[i - 1], b = stops[i], t = (f - a[0]) / Math.max(1e-6, b[0] - a[0]), A = hexRgb(a[1]), B = hexRgb(b[1]);
      return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
    }
    return hexRgb(stops[stops.length - 1][1]);
  }

  var KIT = {
    under: function (d) { if (d && d.parentNode) underFx(d.parentNode, d); return d; },
    gradientText: function (e, rect, o) {
      o = o || {};
      var api = { el: null, stop: function () {} };
      if (reduced || BASEONLY) return api;
      var stops = (o.stops || [[0, '#5C54B7'], [0.5, '#E8E8FF'], [1, '#5C54B7']]).map(function (x) { return [x[0], x[1]]; });
      var H = hostOf(e, o.in || rect.in), info = srcInfo(e, o.src, H);
      var d = el('div', 'fl-kit fl-gtext', H.el);
      underFx(H.el, d);
      px(d, { x: rect.x - H.ox, y: rect.y - H.oy, w: rect.w, h: rect.h });
      d.style.opacity = 0;
      api.el = d;
      var anims = [], dead = false;
      api.stop = function () { dead = true; anims.forEach(function (a) { try { a.cancel(); } catch (x) {} }); };
      onLeave(e, api.stop);
      var im = new Image();
      im.onload = function () {
        if (dead) return;
        var sc = info.w ? im.naturalWidth / info.w : (info.k || 2);
        var cw = Math.round(rect.w * sc), ch = Math.round(rect.h * sc);
        var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
        var g = cv.getContext('2d'), px0;
        g.drawImage(im, (rect.x - info.ox) * sc, (rect.y - info.oy) * sc, rect.w * sc, rect.h * sc, 0, 0, cw, ch);
        try { px0 = g.getImageData(0, 0, cw, ch); } catch (x) { warnOnce('gt', 'gradientText 读不到底图像素（要用 http 打开，不能用 file://），不加动效'); d.remove(); return; }
        var D = px0.data, bg;
        if (o.bg) bg = hexRgb(o.bg);
        else {
          var cnt = {}, best = null, bn = 0;
          for (var y = 0; y < ch; y++) for (var x = 0; x < cw; x++) {
            if (x > 1 && x < cw - 2 && y > 1 && y < ch - 2) continue;
            var i4 = (y * cw + x) * 4, key = (D[i4] >> 2) + ',' + (D[i4 + 1] >> 2) + ',' + (D[i4 + 2] >> 2);
            cnt[key] = (cnt[key] || 0) + 1;
            if (cnt[key] > bn) { bn = cnt[key]; best = [D[i4], D[i4 + 1], D[i4 + 2]]; }
          }
          bg = best || [255, 255, 255];
        }
        var stopsSrc = o.srcStops || stops;
        function build(url) {
          if (dead) return;
          paint(url, bg);
        }
        if (o.mask) {
          var mi = new Image();
          mi.onload = function () {
            var c2 = document.createElement('canvas'); c2.width = cw; c2.height = ch;
            var g2 = c2.getContext('2d'); g2.drawImage(mi, 0, 0, cw, ch);
            try { g2.getImageData(0, 0, 1, 1); } catch (x) { warnOnce('gt', 'gradientText 读不到字形图像素（要用 http 打开），不加动效'); d.remove(); return; }
            build('url(' + c2.toDataURL('image/png') + ')');
          };
          mi.onerror = function () { warnOnce('gtm', 'gradientText 字形图载入失败：' + o.mask); d.remove(); };
          mi.src = o.mask;
          return;
        }
        var mk = g.createImageData(cw, ch), M_ = mk.data;
        for (var yy = 0; yy < ch; yy++) for (var xx = 0; xx < cw; xx++) {
          var j = (yy * cw + xx) * 4, t = gradAt(stopsSrc, (xx + 0.5) / cw);
          var tx = t[0] - bg[0], ty = t[1] - bg[1], tz = t[2] - bg[2], tt = tx * tx + ty * ty + tz * tz;
          var a = tt < 1 ? 0 : ((D[j] - bg[0]) * tx + (D[j + 1] - bg[1]) * ty + (D[j + 2] - bg[2]) * tz) / tt;
          a = Math.max(0, Math.min(1, (a - 0.08) / 0.84));
          M_[j] = M_[j + 1] = M_[j + 2] = 255; M_[j + 3] = Math.round(a * 255);
        }
        g.putImageData(mk, 0, 0);
        build('url(' + cv.toDataURL('image/png') + ')');
      };
      function paint(url, bg) {
        var cov = el('div', '', d); cov.style.cssText = 'position:absolute;inset:0;background:rgb(' + bg.join(',') + ')';
        var gl = el('div', '', d); gl.style.cssText = 'position:absolute;inset:0';
        var S = gl.style;
        S.webkitMaskImage = S.maskImage = url;
        S.webkitMaskSize = S.maskSize = '100% 100%';
        S.webkitMaskRepeat = S.maskRepeat = 'no-repeat';
        S.backgroundImage = 'linear-gradient(90deg, ' + stops.map(function (x) { return x[1] + ' ' + (x[0] * 100) + '%'; }).join(', ') + ')';
        S.backgroundSize = rect.w + 'px 100%';
        S.backgroundRepeat = 'repeat-x';
        var dur = o.dur || MOTION.gradText;
        setTimeout(function () {
          if (dead) return;
          anims.push(gl.animate([{ backgroundPosition: '0px 0px' }, { backgroundPosition: rect.w + 'px 0px' }], { duration: dur, iterations: Infinity, easing: o.ease || 'ease-in-out' }));
          anims.push(d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MOTION.gradTextIn, fill: 'forwards', easing: 'ease-out' }));
        }, o.delay || 0);
      }
      im.src = info.src;
      return api;
    },
    crop: function (e, o) {
      var H = hostOf(e, o.in), info = srcInfo(e, o.src, H);
      if (o.k) info.k = o.k;
      var d = imgBox(H.el, info, o.rect, o.at, H);
      if (o.clip != null) { if (typeof o.clip === 'number') d.style.borderRadius = o.clip + 'px'; else d.style.clipPath = o.clip; }
      return d;
    },
    patch: function (e, rect, o) {
      o = o || {};
      var H = hostOf(e, o.in || rect.in);
      return patchBox(H.el, srcInfo(e, o.src, H), rect, o.from || { x: rect.x - 3, y: rect.y + rect.h / 2 }, H);
    },
    cover: function (e, rect, color, o) {
      o = o || {};
      var H = hostOf(e, o.in || rect.in);
      var d = el('div', 'fl-kit', H.el);
      px(d, { x: rect.x - H.ox, y: rect.y - H.oy, w: rect.w, h: rect.h });
      d.style.background = color;
      if (o.radius != null) d.style.borderRadius = o.radius + 'px';
      return d;
    },
    text: function (e, rect, str, st) {
      st = st || {};
      var H = hostOf(e, st.in || rect.in);
      var d = el('div', 'fl-kit fl-text', H.el);
      px(d, { x: rect.x - H.ox, y: rect.y - H.oy, w: rect.w, h: rect.h });
      var c = d.style;
      c.fontFamily = st.font || '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif';
      c.fontSize = (st.size || 13) + 'px'; c.fontWeight = st.weight || 400; c.color = st.color || '#1C1917';
      if (st.letterSpacing != null) c.letterSpacing = typeof st.letterSpacing === 'number' ? st.letterSpacing + 'px' : st.letterSpacing;
      c.textAlign = st.align || 'left';
      c.lineHeight = st.lineHeight != null ? (typeof st.lineHeight === 'number' ? st.lineHeight + 'px' : st.lineHeight) : rect.h + 'px';
      c.whiteSpace = st.wrap ? 'normal' : 'nowrap';
      if (st.bg) c.background = st.bg;
      if (st.numeric !== false) c.fontVariantNumeric = 'tabular-nums';
      var span = el('span', '', d);
      span.textContent = str;
      d.value = str;
      d.set = function (v, op) {
        op = op || {};
        d.value = v;
        if (reduced || op.fade === 0) { span.textContent = v; return Promise.resolve(); }
        var old = span;
        span = el('span', '', d); span.textContent = v;
        old.style.cssText = 'position:absolute;left:0;right:0;top:0';
        var oe = { easing: MOTION.replaceEase };
        if (op.seq) {
          span.style.opacity = 0;
          return anim(old, [{ opacity: 1 }, { opacity: 0 }], MOTION.replaceOut, oe).then(function () {
            old.remove(); span.style.opacity = '';
            return anim(span, [{ opacity: 0 }, { opacity: 1 }], MOTION.replaceIn, oe);
          });
        }
        var ms = op.fade || MOTION.replace;
        return Promise.all([anim(old, [{ opacity: 1 }, { opacity: 0 }], ms, oe), anim(span, [{ opacity: 0 }, { opacity: 1 }], ms, oe)]).then(function () { old.remove(); });
      };
      return d;
    },
    spinner: function (e, o) {
      o = o || {};
      var H = hostOf(e, o.in);
      var S = o.size || 16, type = o.type || 'ios';
      var d = el('div', 'fl-kit fl-spin fl-spin-' + type, H.el);
      px(d, { x: o.x - H.ox, y: o.y - H.oy, w: S, h: S });
      d.style.color = o.color || '#8A8580';
      var i, b;
      if (type === 'ring') { d.style.border = (o.stroke || 2) + 'px solid currentColor'; d.style.borderTopColor = 'transparent'; }
      else if (type === 'dots') { for (i = 0; i < 3; i++) { b = el('i', '', d); b.style.animationDelay = (i * 150) + 'ms'; } }
      else { for (i = 0; i < 8; i++) { b = el('i', '', d); b.style.transform = 'rotate(' + (-i * 45) + 'deg)'; b.style.opacity = (1 - i * 0.11).toFixed(2); } }
      return d;
    },
    caret: function (e, o) {
      o = o || {};
      var H = hostOf(e, o.in);
      var d = el('div', 'fl-kit fl-caret blink', H.el);
      d.style.width = (o.w || MOTION.caretW) + 'px'; d.style.height = (o.h || 18) + 'px';
      d.style.background = o.color || '#1C1917';
      d.style.setProperty('--cp', MOTION.caretPeriod + 'ms');
      var t = null;
      var api = {
        el: d,
        moveTo: function (x, y) {
          d.style.left = (x - H.ox) + 'px'; if (y != null) d.style.top = (y - H.oy) + 'px';
          d.classList.remove('blink'); clearTimeout(t);
          t = setTimeout(function () { d.classList.add('blink'); }, 500);
        },
        hide: function () { d.style.display = 'none'; },
        show: function () { d.style.display = ''; }
      };
      d.style.left = (o.x - H.ox) + 'px'; d.style.top = (o.y - H.oy) + 'px';
      onLeave(e, function () { clearTimeout(t); });
      return api;
    },
    type: function (e, o) {
      o = o || {};
      var H = hostOf(e, o.in);
      var info = srcInfo(e, o.src, H);
      var lines = [].concat(o.lines || []);
      var texts = null;
      if (Array.isArray(o.text)) texts = o.text;
      else if (typeof o.text === 'string' && lines.length) {
        var tw = lines.reduce(function (a, r) { return a + r.w; }, 0), pos = 0;
        texts = lines.map(function (r, i) {
          if (i === lines.length - 1) return o.text.slice(pos);
          var n = Math.round(o.text.length * r.w / tw), cut = o.text.lastIndexOf(' ', pos + n);
          if (cut <= pos) cut = pos + n;
          var s = o.text.slice(pos, cut + 1); pos = cut + 1; return s;
        });
      }
      var cps = o.cps || MOTION.typeCps, jit = o.jitter != null ? o.jitter : MOTION.typeJitter;
      var parts = lines.map(function (r, i) {
        var from = r.from || o.from || { x: r.x - 3, y: r.y + r.h / 2 };
        var p = patchBox(H.el, H, r, from, H);
        var c = imgBox(H.el, info, r, null, H);
        c.style.clipPath = 'inset(0 100% 0 0)';
        var n = texts ? Math.max(1, texts[i].length) : (r.chars || Math.max(1, Math.round(r.w / 7)));
        return { r: r, p: p, c: c, n: n, t: texts ? texts[i] : null };
      });
      var cr = o.caret && lines.length ? KIT.caret(e, { x: lines[0].x, y: lines[0].y, h: o.caret.h || lines[0].h, w: o.caret.w, color: o.caret.color, in: o.in }) : null;
      var dead = false, timer = null, res, li = 0, ci = 0;
      var done = new Promise(function (r) { res = r; });
      function reveal(i, f) {
        var P = parts[i];
        P.c.style.clipPath = 'inset(-2px ' + (100 - f * 100).toFixed(3) + '% -2px -2px)';
        if (cr) cr.moveTo(P.r.x + P.r.w * f, P.r.y + (P.r.h - (o.caret.h || P.r.h)) / 2);
      }
      function end() {
        if (dead) return;
        dead = true; clearTimeout(timer);
        parts.forEach(function (P) { P.p.remove(); P.c.remove(); });
        if (cr) {
          var L = parts[parts.length - 1].r;
          cr.moveTo(L.x + L.w, L.y + (L.h - (o.caret.h || L.h)) / 2);
          if (o.caretAfter === 'hide') cr.hide();
        }
        res();
      }
      function step() {
        if (dead) return;
        if (li >= parts.length) return end();
        var P = parts[li];
        ci++;
        reveal(li, Math.min(1, ci / P.n));
        var ch = P.t ? P.t.charAt(ci - 1) : '';
        var dt = 1000 / cps * (1 + (Math.random() * 2 - 1) * jit);
        if (ch === ',' || ch === ';' || ch === ':') dt += MOTION.typeComma;
        if (ch === '.' || ch === '!' || ch === '?') dt += MOTION.typePeriod;
        if (ci >= P.n) { li++; ci = 0; }
        timer = setTimeout(step, dt);
      }
      if (reduced) end(); else timer = setTimeout(step, o.delay || 0);
      onLeave(e, function () { dead = true; clearTimeout(timer); });
      addFinisher(e, end);
      return { done: done, finish: end, caret: cr };
    },
    progress: function (e, o) {
      o = o || {};
      var H = hostOf(e, o.in);
      var f = o.fill;
      var under = o.trackColor ? KIT.cover(e, f, o.trackColor, { in: o.in }) : patchBox(H.el, H, f, o.track || { x: f.x + f.w + 2, y: f.y + f.h / 2 }, H);
      var rad = o.radius != null ? o.radius : f.h / 2;
      var bar;
      if (o.color) { bar = KIT.cover(e, f, o.color, { in: o.in, radius: rad }); }
      else bar = imgBox(H.el, srcInfo(e, o.from, H), f, null, H);
      var label = null;
      if (o.label) {
        if (o.label.cover) patchBox(H.el, H, o.label.rect, o.label.cover === true ? { x: o.label.rect.x - 3, y: o.label.rect.y + o.label.rect.h / 2 } : o.label.cover, H);
        label = KIT.text(e, o.label.rect, '0%', Object.assign({ in: o.in }, o.label.style || {}));
      }
      var st = (o.steps || [[1200, 100]]).map(function (x) { return [x[0], x[1]]; });
      if (st[0][0] !== 0) st.unshift([0, o.start || 0]);
      for (var i = 1; i < st.length; i++) {
        if (st[i][1] < st[i - 1][1] || st[i][0] < st[i - 1][0]) warnOnce('pg' + i, 'progress 的 steps 要单调往前');
        if (st[i][1] === st[i - 1][1] && st[i][0] - st[i - 1][0] > MOTION.progressStall) warnOnce('pgs' + i, 'progress 有一段停住超过 ' + MOTION.progressStall + ' ms');
      }
      var total = st[st.length - 1][0], v = st[0][1], raf = null, dead = false, res, t0 = null;
      var ez = bezier('cubic-bezier(.4,0,.2,1)');
      var done = new Promise(function (r) { res = r; });
      function paint(x) {
        v = x;
        bar.style.clipPath = 'inset(0 ' + (100 - x).toFixed(3) + '% 0 0 round ' + rad + 'px)';
        if (label) label.firstChild.textContent = Math.round(x) + '%';
      }
      function at(t) {
        for (var j = 1; j < st.length; j++) if (t <= st[j][0]) {
          var a = st[j - 1], b = st[j], k = b[0] === a[0] ? 1 : (t - a[0]) / (b[0] - a[0]);
          return a[1] + (b[1] - a[1]) * ez(k);
        }
        return st[st.length - 1][1];
      }
      function tick(now) {
        if (dead) return;
        if (t0 == null) t0 = now;
        var t = now - t0;
        paint(at(t));
        if (t >= total) { dead = true; setTimeout(res, MOTION.progressHold); return; }
        raf = requestAnimationFrame(tick);
      }
      function finish() { if (dead && t0 === -1) return; cancelAnimationFrame(raf); dead = true; t0 = -1; paint(st[st.length - 1][1]); res(); }
      paint(v);
      if (reduced) finish(); else raf = requestAnimationFrame(tick);
      onLeave(e, function () { dead = true; cancelAnimationFrame(raf); });
      addFinisher(e, finish);
      return { done: done, finish: finish, value: function () { return v; }, bar: bar, label: label };
    },
    tl: function (e) {
      var items = [], dead = false, waiters = [];
      function check() {
        if (!dead && !items.every(function (it) { return it.done; })) return;
        var w = waiters; waiters = []; w.forEach(function (f) { f(); });
      }
      var T2 = {
        at: function (ms, fn) {
          var it = { fn: fn, done: false };
          it.id = setTimeout(function () { if (dead || it.done) return; it.done = true; try { fn(false); } catch (x) { console.error('[flow] tl 出错', x); } check(); }, reduced ? 0 : ms);
          items.push(it);
          return T2;
        },
        finish: function () { items.forEach(function (it) { if (!it.done) { clearTimeout(it.id); it.done = true; try { it.fn(true); } catch (x) { console.error('[flow] tl 出错', x); } } }); check(); },
        cancel: function () { dead = true; items.forEach(function (it) { clearTimeout(it.id); }); check(); },
        done: function () { return new Promise(function (r) { waiters.push(r); check(); }); }
      };
      onLeave(e, T2.cancel);
      addFinisher(e, T2.finish);
      return T2;
    },
    scrollTo: function (e, regionId, y, o) {
      o = o || {};
      var box = regionId && e._regions && e._regions[regionId] ? e._regions[regionId].view : (e.classList.contains('fl-scroll') ? e : null);
      if (!box) return Promise.resolve();
      var y1 = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, y)), y0 = box.scrollTop;
      var ms = o.ms != null ? o.ms : MOTION.scroll;
      if (reduced || ms <= 0 || Math.abs(y1 - y0) < 1) { box.scrollTop = y1; return Promise.resolve(); }
      var ez = bezier(o.ease || MOTION.scrollEase), t0 = null, alive = true;
      onLeave(e, function () { alive = false; });
      return new Promise(function (res) {
        function f(now) {
          if (!alive) return res();
          if (t0 == null) t0 = now;
          var k = Math.min(1, (now - t0) / ms);
          box.scrollTop = y0 + (y1 - y0) * ez(k);
          if (k < 1) requestAnimationFrame(f); else res();
        }
        requestAnimationFrame(f);
      });
    },
    flashRow: function (e, rect, o) {
      o = o || {};
      var H = hostOf(e, o.in || rect.in);
      var d = el('div', 'fl-kit', H.el);
      px(d, { x: rect.x - H.ox, y: rect.y - H.oy, w: rect.w, h: rect.h });
      d.style.background = o.color || '#F1EAFC'; d.style.mixBlendMode = 'multiply';
      d.style.borderRadius = (o.radius != null ? o.radius : 6) + 'px';
      return anim(d, [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], reduced ? MOTION.reducedFade : (o.ms || MOTION.flashRow), { easing: 'ease-out' })
        .then(function () { d.remove(); });
    },
    shake: function (e, rect, o) {
      o = o || {};
      if (reduced) return Promise.resolve();
      var H = hostOf(e, o.in || rect.in);
      var p = patchBox(H.el, H, rect, o.from || { x: rect.x - 3, y: rect.y + rect.h / 2 }, H);
      var c = imgBox(H.el, H, rect, null, H);
      var a = o.px || 3, kf = [{ transform: 'none' }];
      for (var i = 0; i < (o.times || 2); i++) { kf.push({ transform: 'translateX(' + (-a) + 'px)' }); kf.push({ transform: 'translateX(' + a + 'px)' }); }
      kf.push({ transform: 'none' });
      return anim(c, kf, o.ms || MOTION.shake, { easing: 'ease-in-out' }).then(function () { c.remove(); p.remove(); });
    },
    dropzone: function (e, o) { return dropzone(e, o || {}); },
    state: STATE
  };

  function dropzone(e, o) {
    var H = hostOf(e, o.in);
    var on = false, parts = null, alive = true;
    function frameXY(cx, cy) {
      var st = stage.getBoundingClientRect(), k = st.width / VW, p = place(screenOf(e));
      return { x: ((cx - st.left) / k - p.ox) / p.k, y: ((cy - st.top) / k - p.oy) / p.k };
    }
    function build() {
      var P = {};
      var R = o.outline;
      if (R) {
        P.out = el('div', 'fl-kit fl-drop-outline', H.el);
        px(P.out, { x: R.x - H.ox, y: R.y - H.oy, w: R.w, h: R.h });
        P.out.style.borderRadius = (o.radius != null ? o.radius : 16) + 'px';
        if (o.color) P.out.style.borderColor = o.color;
      }
      if (o.lift) {
        var L = o.lift.rect;
        P.liftPatch = patchBox(H.el, H, L, o.lift.from || { x: L.x - 3, y: L.y + L.h / 2 }, H);
        P.lift = imgBox(H.el, H, L, null, H);
      }
      if (o.thumb) {
        P.thumb = el('img', 'fl-kit fl-drop-thumb', H.el);
        P.thumb.src = o.thumb.src; P.thumb.alt = '';
        P.thumb.style.width = o.thumb.rect.w + 'px'; P.thumb.style.height = o.thumb.rect.h + 'px';
        P.thumb.style.display = 'none';
      }
      return P;
    }
    function show() {
      if (on) return;
      on = true;
      parts = build();
      var ms = reduced ? MOTION.reducedFade : MOTION.panel;
      if (parts.out) anim(parts.out, [{ opacity: 0 }, { opacity: 1 }], reduced ? MOTION.reducedFade : MOTION.popIn, { easing: MOTION.popEase });
      if (parts.lift) anim(parts.lift, [{ transform: 'none' }, { transform: 'translateY(' + (o.lift.dy != null ? o.lift.dy : -12) + 'px)' }], ms, { easing: MOTION.panelEase });
    }
    function moveThumb(x, y) {
      if (!parts || !parts.thumb) return;
      var t = o.thumb.rect;
      parts.thumb.style.display = '';
      parts.thumb.style.left = (x - H.ox - (t.ax != null ? t.ax : t.w / 2)) + 'px';
      parts.thumb.style.top = (y - H.oy - (t.ay != null ? t.ay : t.h / 2)) + 'px';
    }
    function hide() {
      if (!on) return Promise.resolve();
      on = false;
      var P = parts; parts = null;
      var jobs = [];
      if (P.thumb) P.thumb.remove();
      if (P.out) jobs.push(anim(P.out, [{ opacity: 1 }, { opacity: 0 }], MOTION.popOut));
      if (P.lift) jobs.push(anim(P.lift, [{ transform: 'translateY(' + (o.lift.dy != null ? o.lift.dy : -12) + 'px)' }, { transform: 'none' }], reduced ? 0 : MOTION.panel, { easing: MOTION.panelEase }));
      return Promise.all(jobs).then(function () { [P.out, P.lift, P.liftPatch].forEach(function (x) { if (x) x.remove(); }); });
    }
    function isFiles(ev) { var t = ev.dataTransfer && ev.dataTransfer.types; return !!t && [].indexOf.call(t, 'Files') >= 0; }
    function mine() { return alive && curEl === e && !busy; }
    function enter(ev) { if (!mine() || !isFiles(ev)) return; ev.preventDefault(); show(); var p = frameXY(ev.clientX, ev.clientY); moveThumb(p.x, p.y); }
    function over(ev) { if (!mine() || !isFiles(ev)) return; ev.preventDefault(); if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'copy'; if (!on) show(); var p = frameXY(ev.clientX, ev.clientY); moveThumb(p.x, p.y); }
    function leave(ev) {
      if (!on || !mine()) return;
      if (ev.relatedTarget || (ev.clientX > 0 && ev.clientY > 0 && ev.clientX < window.innerWidth && ev.clientY < window.innerHeight)) return;
      hide(); if (o.onLeave) o.onLeave(ev);
    }
    function drop(ev) { if (!mine() || !isFiles(ev)) return; ev.preventDefault(); var was = on; hide(); if (was || true) { if (o.onDrop) o.onDrop(ev); } }
    function key(ev) { if (on && ev.key === 'Escape') { hide(); if (o.onLeave) o.onLeave(ev); } }
    document.addEventListener('dragenter', enter);
    document.addEventListener('dragover', over);
    document.addEventListener('dragleave', leave);
    document.addEventListener('drop', drop);
    document.addEventListener('keydown', key, true);
    onLeave(e, function () {
      alive = false;
      document.removeEventListener('dragenter', enter); document.removeEventListener('dragover', over);
      document.removeEventListener('dragleave', leave); document.removeEventListener('drop', drop);
      document.removeEventListener('keydown', key, true);
    });
    var api = {
      show: show, hide: hide,
      demo: function (d) {
        d = d || o.demo || {};
        var A = d.from || { x: 1400, y: 900 }, B = d.to || (o.outline ? { x: o.outline.x + o.outline.w / 2, y: o.outline.y + o.outline.h / 2 } : { x: VW / 2, y: VH / 2 });
        var ms = Math.max(280, Math.min(600, d.ms || 520));
        var cur_ = el('div', 'fl-kit fl-fakecursor', H.el);
        show();
        var ez = bezier(MOTION.panelEase), t0 = null;
        return new Promise(function (res) {
          function f(now) {
            if (!alive) { cur_.remove(); return res(); }
            if (t0 == null) t0 = now;
            var k = Math.min(1, (now - t0) / (reduced ? 1 : ms)), q = ez(k);
            var x = A.x + (B.x - A.x) * q, y = A.y + (B.y - A.y) * q;
            cur_.style.left = (x - H.ox) + 'px'; cur_.style.top = (y - H.oy) + 'px';
            moveThumb(x + 14, y + 18);
            if (k < 1) return requestAnimationFrame(f);
            setTimeout(function () { cur_.remove(); hide(); if (o.onDrop) o.onDrop({ demo: true }); res(); }, 160);
          }
          requestAnimationFrame(f);
        });
      }
    };
    return api;
  }

  function kindOf(h, s) {
    if (!h.kind) return null;
    var base = KINDS[h.kind];
    if (!base) { warnOnce('k' + h.kind, '没有这种 kind：' + h.kind + '（当 button 处理）'); base = KINDS.button; }
    var k = {}, a;
    for (a in base) k[a] = base[a];
    var sk = s && s.kinds && s.kinds[h.kind];
    if (sk) for (a in sk) k[a] = sk[a];
    ['radius', 'hover', 'pressFx', 'scale', 'tone', 'cursor', 'filter', 'blend'].forEach(function (x) { if (h[x] !== undefined) k[x] = h[x]; });
    if (h.hoverMs != null) k.ms = h.hoverMs;
    var tone = TONE[k.tone === 'dark' || (k.tone == null && s && s.dark) ? 'dark' : 'light'];
    if (k.hover === undefined) k.hover = tone.hover;
    if (k.pressFx === undefined) k.pressFx = tone.pressFx;
    if (!k.blend) k.blend = tone.blend;
    k.ins = h.fxInset || 0;
    k.r = k.radius === 'half' ? (Math.min(h.w, h.h) - k.ins * 2) / 2 : (k.radius != null ? k.radius : 8);
    k.rs = h.corners ? h.corners.map(function (c) { return c + 'px'; }).join(' ') : k.r + 'px';
    k.dur = k.ms === 'slow' ? MOTION.hoverSlow : k.ms === 'fast' ? MOTION.hoverFast : (typeof k.ms === 'number' ? k.ms : MOTION.hoverFast);
    k.sc = k.scale === 'press' ? MOTION.pressScale : (typeof k.scale === 'number' ? k.scale : 1);
    return k;
  }
  function makeFx(d, h, k, H, inert) {
    var fx = el('div', 'fl-fx', null);
    d.parentNode.insertBefore(fx, d.nextSibling);
    var rect = { x: h.x + k.ins, y: h.y + k.ins, w: h.w - k.ins * 2, h: h.h - k.ins * 2 }, O = { ox: rect.x, oy: rect.y };
    px(fx, { x: rect.x - H.ox, y: rect.y - H.oy, w: rect.w, h: rect.h });
    var S = fx.style;
    S.setProperty('--r', k.rs);
    S.setProperty('--ms', k.dur + 'ms');
    S.setProperty('--pms', MOTION.pressMs + 'ms');
    S.setProperty('--ez', MOTION.hoverEase);
    S.setProperty('--hv', k.hover || 'transparent');
    S.setProperty('--pr', k.pressFx || k.hover || 'transparent');
    S.setProperty('--bm', k.blend);
    S.setProperty('--sc', k.sc);
    if (DEV === 'phone') S.setProperty('--ho', '.5');
    var inner = el('div', 'fl-fx-in', fx);
    if (k.filter) {
      var fc = imgBox(inner, H, rect, null, O);
      fc.classList.add('fl-fx-f');
      fc.style.filter = k.filter;
    }
    el('div', 'fl-fx-t', inner);
    var pressBuilt = false;
    function ensurePress() {
      if (pressBuilt || k.sc === 1) return;
      pressBuilt = true;
      var bg = h.bgAt || { x: h.x - 3, y: h.y + h.h / 2 };
      var pp = patchBox(fx, H, rect, bg, O); pp.classList.add('fl-fx-p');
      fx.insertBefore(pp, inner);
      var sc = imgBox(inner, H, rect, null, O); sc.classList.add('fl-fx-s');
      inner.insertBefore(sc, inner.firstChild);
    }
    if (h.active) fx.classList.add('on');
    if (k.sc !== 1) fx.classList.add('sc');
    var upT = null;
    function release() {
      if (!fx.classList.contains('dn')) return;
      fx.classList.remove('dn'); fx.classList.add('up');
      clearTimeout(upT); upT = setTimeout(function () { fx.classList.remove('up'); }, MOTION.pressMs + 40);
    }
    d.addEventListener('pointerenter', function () { fx.classList.add('hv'); });
    d.addEventListener('pointerleave', function () { fx.classList.remove('hv'); release(); });
    if (!inert && (k.pressFx || k.sc !== 1)) {
      d.addEventListener('pointerdown', function (ev) { if (ev.button > 0 || introRun) return; ensurePress(); fx.classList.remove('up'); fx.classList.add('dn'); });
      d.addEventListener('pointerup', release);
      d.addEventListener('pointercancel', release);
    }
    d._fx = fx;
    return fx;
  }
  function bigHot(h, s) {
    if (!h || h.x == null) return false;
    var k = place(s || cur).k;
    return h.w * k >= VW * 0.9 && h.h * k >= VH * 0.9;
  }

  function tipAttach(d, h) {
    var t = typeof h.tip === 'string' ? { text: h.tip } : h.tip;
    var xy = [0, 0];
    d.addEventListener('pointermove', function (ev) { xy = [ev.clientX, ev.clientY]; });
    d.addEventListener('pointerenter', function (ev) {
      xy = [ev.clientX, ev.clientY];
      clearTimeout(tipTimer);
      var warm = lastTipHide > 0 && Date.now() - lastTipHide < MOTION.tipWarm;
      tipTimer = setTimeout(function () {
        if (d.isConnected && d.matches(':hover') && !busy) showTip(d, t, xy);
      }, warm ? 0 : (t.delay != null ? t.delay : MOTION.tipDelay));
    });
    d.addEventListener('pointerleave', function () { clearTimeout(tipTimer); hideTip(); });
    d.addEventListener('pointerdown', function () { clearTimeout(tipTimer); hideTip(); });
  }
  function showTip(d, t, xy) {
    hideTip(true);
    var dark = t.style === 'dark';
    var b = el('div', 'fl-tip' + (dark ? ' fl-tip-dark' : ''), stage);
    var s1 = el('div', 'fl-tip-l', b); s1.textContent = t.text || '';
    if (t.sub) el('div', 'fl-tip-s', b).textContent = t.sub;
    var c = b.style;
    if (t.bg) c.background = t.bg;
    if (t.color) c.color = t.color;
    if (t.size) c.fontSize = t.size + 'px';
    if (t.lineHeight) c.lineHeight = t.lineHeight + 'px';
    if (t.padX != null || t.padY != null) c.padding = (t.padY != null ? t.padY : dark ? 8 : 3) + 'px ' + (t.padX != null ? t.padX : dark ? 10 : 7) + 'px';
    if (t.radius != null) c.borderRadius = t.radius + 'px';
    if (t.w) { c.width = t.w + 'px'; c.whiteSpace = 'normal'; }
    var bw = b.offsetWidth, bh = b.offsetHeight;
    var st = stage.getBoundingClientRect(), k = st.width / VW, x, y;
    if (!t.at && !dark) {
      x = (xy[0] - st.left) / k - 6; y = (xy[1] - st.top) / k + 18;
      if (y + bh > VH - 4) y = (xy[1] - st.top) / k - 10 - bh;
    } else {
      var R = clientToStage(d.getBoundingClientRect()), gap = t.gap != null ? t.gap : 6, at = t.at || 'below';
      if (at === 'below') { x = R.x + R.w / 2 - bw / 2; y = R.y + R.h + gap; }
      else if (at === 'top') { x = R.x + R.w / 2 - bw / 2; y = R.y - bh - gap; }
      else if (at === 'left') { x = R.x - bw - gap; y = R.y + R.h / 2 - bh / 2; }
      else { x = R.x + R.w + gap; y = R.y + R.h / 2 - bh / 2; }
    }
    x = Math.max(4, Math.min(VW - bw - 4, x)); y = Math.max(4, Math.min(VH - bh - 4, y));
    c.left = Math.round(x) + 'px'; c.top = Math.round(y) + 'px';
    anim(b, [{ opacity: 0 }, { opacity: 1 }], reduced ? 0 : MOTION.tipIn, { easing: 'ease-out' });
    tipEl = b;
  }
  function hideTip(silent) {
    if (!tipEl) return;
    tipEl.remove(); tipEl = null;
    if (!silent) lastTipHide = Date.now();
  }

  function mountToc(e, s, regId, cfg) {
    var L = {}, a;
    for (a in TOC_LOOK) L[a] = TOC_LOOK[a];
    for (a in (cfg.look || {})) L[a] = cfg.look[a];
    var items = typeof cfg.items === 'function' ? cfg.items(s) : (cfg.items || []);
    var reg = regId && e._regions ? e._regions[regId] : null;
    if (!items.length || (!reg && !cfg.rest)) return;
    if (cfg.coverBaked) {
      var cb = cfg.coverBaked, cbH = hostOf(e, cb.in !== undefined ? cb.in : (reg ? regId : null));
      patchBox(cbH.el, cbH, cb, cb.from || { x: cb.x - 3, y: cb.y + cb.h / 2 }, cbH).classList.add('fl-toc-cover');
    }
    var n = items.length, G = L.gap;
    var R = cfg.right != null ? cfg.right : reg ? reg.r.x + reg.r.w - 4 : cfg.rest.x + L.curW;
    var Y = cfg.y === 'center' && reg ? Math.round(reg.r.y + (reg.r.h - n * G) / 2 + G / 2)
      : typeof cfg.y === 'number' ? cfg.y : cfg.stickTop != null ? cfg.stickTop : cfg.rest ? cfg.rest.y : (reg ? reg.r.y + 50 : 142);
    var hitW = L.hitW, padR = 4;
    var H = hostOf(e, null);
    var box = el('div', 'fl-toc', H.el);
    px(box, { x: R + padR - hitW - H.ox, y: Y - G / 2 - H.oy, w: hitW, h: n * G });
    var bs = box.style;
    bs.setProperty('--dw', L.dashW + 'px'); bs.setProperty('--cw', L.curW + 'px');
    bs.setProperty('--dc', L.dashColor); bs.setProperty('--hc', L.hoverColor); bs.setProperty('--cc', L.curColor);
    bs.setProperty('--dms', (reduced ? 0 : L.dashMs) + 'ms'); bs.setProperty('--pms', (reduced ? 0 : L.pillMs) + 'ms');
    bs.setProperty('--pshift', L.pillShift + 'px'); bs.setProperty('--fms', (reduced ? 0 : L.fadeMs) + 'ms');
    var rows = items.map(function (it, i) {
      var row = el('div', 'fl-toc-row', box);
      row.style.top = (i * G) + 'px'; row.style.height = G + 'px'; row.style.paddingRight = padR + 'px';
      row.tabIndex = 0; row.setAttribute('role', 'link'); row.setAttribute('aria-label', it.label);
      el('i', '', row);
      var pill = el('span', 'fl-toc-pill', row);
      var pc = pill.style;
      pc.background = L.pillBg; pc.color = L.pillColor; pc.height = L.pillH + 'px'; pc.lineHeight = L.pillH + 'px';
      pc.borderRadius = L.pillR + 'px'; pc.padding = '0 ' + L.pillPadX + 'px'; pc.fontFamily = L.font; pc.fontSize = L.fontSize + 'px'; pc.fontWeight = L.fontWeight;
      pc.right = (padR + L.curW + L.pillGap) + 'px'; pc.top = ((G - L.pillH) / 2) + 'px';
      pill.textContent = it.label;
      row.addEventListener('pointerenter', function () { if (!drag.on) row.classList.add('hv'); });
      row.addEventListener('pointerleave', function () { row.classList.remove('hv'); });
      row.addEventListener('click', function (ev) { ev.stopPropagation(); if (drag.eat) { drag.eat = false; return; } go_(i); });
      return row;
    });
    var curI = -1, lock = null;
    function setCur(i) {
      if (i === curI) return;
      curI = i;
      rows.forEach(function (r, j) { r.classList.toggle('cur', j === i); });
    }
    function lim(v) { return Math.max(0, Math.min(v, reg.view.scrollHeight - reg.view.clientHeight)); }
    function spy() {
      if (!reg) { setCur(0); return; }
      var v = reg.view, top = v.scrollTop, i0 = 0;
      if (lock && Math.abs(top - lock.top) <= 1) { setCur(lock.i); return; }
      lock = null;
      var line = reg.r.y + L.spyRatio * reg.r.h;
      for (var i = 0; i < n; i++) if (items[i].y - top <= line) i0 = i;
      if (top + v.clientHeight >= v.scrollHeight - 2 && v.scrollHeight > v.clientHeight + 2) i0 = n - 1;
      setCur(i0);
      var shown = items[0].y - top < reg.r.y + reg.r.h / 2;
      if (shown !== box.classList.contains('shown')) box.classList.toggle('shown', shown);
    }
    function go_(i) {
      setCur(i);
      if (!reg) return;
      var v = reg.view;
      v.scrollTop = lim(items[i].y - reg.r.y - L.jumpGap);
      lock = { i: i, top: v.scrollTop };
    }
    var drag = { on: false, eat: false, y0: 0, armed: false };
    function sNow() { var st = stage.getBoundingClientRect(); return st.width / VW; }
    box.addEventListener('pointerdown', function (ev) {
      if (ev.button > 0 || !reg || sNow() < L.dragMin) return;
      drag.armed = true; drag.y0 = ev.clientY; drag.eat = false;
    });
    box.addEventListener('pointermove', function (ev) {
      if (!drag.armed) return;
      if (!drag.on && Math.abs(ev.clientY - drag.y0) <= L.dragPx) return;
      if (!drag.on) { drag.on = true; box.classList.add('drag'); try { box.setPointerCapture(ev.pointerId); } catch (x) {} rows.forEach(function (r) { r.classList.remove('hv'); }); }
      var r = box.getBoundingClientRect(), f = Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height));
      var A = Math.max(0, items[0].y - reg.r.y - 96), B = reg.view.scrollHeight - reg.view.clientHeight;
      lock = null;
      reg.view.scrollTop = A + f * (B - A);
      spy();
    });
    function endDrag() { if (drag.on) { drag.eat = true; setTimeout(function () { drag.eat = false; }, 0); } drag.on = false; drag.armed = false; box.classList.remove('drag'); }
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);
    box.addEventListener('lostpointercapture', function () { if (drag.on) endDrag(); });
    function rescale() {
      var k = sNow();
      bs.setProperty('--dh', Math.max(L.dashH, 1 / Math.max(k, 0.01)) + 'px');
      box.classList.toggle('tiny', k < L.hideBelow);
    }
    if (reg) reg.view.addEventListener('scroll', spy, { passive: true });
    e._toc = { box: box, rows: rows, items: items, go: go_, spy: spy, rescale: rescale, current: function () { return curI; } };
    box.classList.add('instant');
    rescale(); spy();
    if (!reg) box.classList.add('shown');
    setTimeout(function () { spy(); box.classList.remove('instant'); }, 0);
  }

  function loadSegments(done) {
    var files = (window.FLOW_SEG_FILES || []).slice().sort(function (a, b) {
      var fa = a.split('/').pop(), fb = b.split('/').pop();
      return fa < fb ? -1 : fa > fb ? 1 : 0;
    });
    var left = files.length;
    if (!left) return done();
    files.forEach(function (f) {
      var s = document.createElement('script');
      s.async = false;
      s.src = f;
      s.onload = function () { if (!--left) done(); };
      s.onerror = function () { console.error('[flow] 清单文件载入失败：' + f); if (!--left) done(); };
      document.head.appendChild(s);
    });
  }

  function overlapOf(a, b) {
    var w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (w <= 0 || h <= 0 || !b.w || !b.h) return 0;
    return (w * h) / (b.w * b.h);
  }
  function copyObj(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function mergeCommon() {
    (window.FLOW_SEGMENTS || []).forEach(function (seg) {
      var ks = seg.kinds;
      if (ks) Object.keys(ks).forEach(function (k) { var b = KINDS[k] = KINDS[k] || {}; for (var a in ks[k]) b[a] = ks[k][a]; });
    });
    (window.FLOW_SEGMENTS || []).forEach(function (seg) {
      [].concat(seg.common || []).forEach(function (c) {
        if (!c) return;
        var match;
        if (typeof c.screens === 'function') match = c.screens;
        else {
          var set = {};
          [].concat(c.screens || []).forEach(function (k) { var s = find(k); if (s) set[s.id] = 1; else console.warn('[flow] common 的屏不存在：' + k + '（' + seg.name + '）'); });
          match = function (s) { return !!set[s.id]; };
        }
        var thr = c.skipOverlap != null ? c.skipOverlap : 0.8;
        screens.forEach(function (s) {
          var ok = false;
          try { ok = !!match(s); } catch (x) { console.error('[flow] common 的 screens 函数出错（' + seg.name + '）', x); }
          if (!ok) return;
          var regIds = {}; (s.regions || []).forEach(function (r) { regIds[r.id] = 1; });
          var own = (s.hotspots || []).filter(function (h) { return h.x != null; });
          var add = [];
          [].concat(c.hotspots || []).forEach(function (h0) {
            if (h0.in && !regIds[h0.in]) return;
            if (h0.x != null && own.some(function (o) { return (o.in || null) === (h0.in || null) && overlapOf(o, h0) >= thr; })) return;
            var h = copyObj(h0); h.fromSeg = seg.name; h.common = true;
            add.push(h);
          });
          s.hotspots = add.concat(s.hotspots || []);
          if (c.layers) s.layers = [].concat(c.layers).filter(function (l) { return !l.in || regIds[l.in]; }).map(copyObj).concat(s.layers || []);
          if (c.toc) s._commonToc = c.toc;
        });
      });
    });
  }

  function register() {
    (window.FLOW_SEGMENTS || []).forEach(function (seg) {
      (seg.screens || []).forEach(function (s) {
        s.id = normId(s.id);
        s.seg = seg.name;
        s.w = s.w || VW; s.h = s.h || VH;
        if (byId[s.id]) { console.warn('[flow] 屏重复（后面的覆盖前面的）：' + s.id + '（' + seg.name + '）'); screens.splice(screens.indexOf(byId[s.id]), 1); }
        byId[s.id] = s;
        screens.push(s);
      });
    });
    screens.forEach(function (s) {
      if (s.alias) (byAlias[s.alias] = byAlias[s.alias] || []).push(s);
      [].concat(s.aliases || []).forEach(function (a) { if (a && a !== s.alias) (byAlias[a] = byAlias[a] || []).push(s); });
    });
    (window.FLOW_SEGMENTS || []).forEach(function (seg) {
      var ex = seg.extraHotspots;
      if (!ex) return;
      Object.keys(ex).forEach(function (key) {
        var s = find(key);
        if (!s) { console.warn('[flow] extraHotspots 的屏不存在：' + key + '（' + seg.name + '）'); return; }
        s.hotspots = (s.hotspots || []).concat([].concat(ex[key]).map(function (h) { h.fromSeg = seg.name; return h; }));
      });
    });
    mergeCommon();
    var broken = 0;
    screens.forEach(function (s) {
      (s.hotspots || []).forEach(function (h) {
        if (h.to == null || h.to === 'back') return;
        if (!find(h.to)) {
          h.broken = true; broken++;
          var dup = byAlias[String(h.to)] && byAlias[String(h.to)].length > 1;
          console.warn('[flow] 热区目标' + (dup ? '屏号重名、认不出' : '不存在') + '：' + (s.alias || '') + ' ' + s.id + ' → ' + h.to + (h.node ? '（热区节点 ' + h.node + '）' : ''));
        }
      });
    });
    return broken;
  }

  function build(s) {
    var root = el('div', 'fl-screen');
    root.dataset.id = s.id;
    var pl = place(s);
    var placed = pl.k !== 1 || pl.ox || pl.oy;
    var scrollWhole = !s.regions && s.h > VH && !s.fit;
    if (scrollWhole) root.classList.add('fl-scroll');
    if (s.bg) root.style.background = s.bg;
    else if (s.shell === 'none') root.style.background = 'transparent';
    else if (placed) root.style.background = DEV === 'phone' ? '#EDEAE6' : '#E9E8E6';
    var content = el('div', 'fl-content', root);
    content.style.width = s.w + 'px';
    content.style.height = (s.regions ? VH : s.h) + 'px';
    if (placed) { content.style.transformOrigin = '0 0'; content.style.transform = 'translate(' + pl.ox + 'px,' + pl.oy + 'px) scale(' + pl.k + ')'; }
    var base = el('img', 'fl-base', content);
    base.alt = ''; base.draggable = false;
    base.src = s.img;
    base.style.width = s.w + 'px';
    if (s.regions) base.style.height = VH + 'px';
    base.onerror = imgErr;
    var regionEls = {};
    (s.regions || []).forEach(function (r) {
      var v = el('div', 'fl-region', content);
      v.dataset.region = r.id;
      px(v, r);
      var rc = el('div', 'fl-rcontent', v);
      var cx = r.cx != null ? r.cx : r.x, cy = r.cy != null ? r.cy : r.y;
      rc.style.width = (r.cw || r.w) + 'px';
      rc.style.height = (r.ch || r.h) + 'px';
      rc.style.marginLeft = (cx - r.x) + 'px';
      rc.style.marginTop = (cy - r.y) + 'px';
      if (r.cut) rc.style.overflow = 'hidden';
      var ri = el('img', 'fl-base', rc);
      ri.src = r.img; ri.alt = ''; ri.draggable = false; ri.onerror = imgErr;
      ri.style.width = (r.cw || r.w) + 'px';
      regionEls[r.id] = { el: rc, ox: cx, oy: cy, view: v, r: r };
      v.addEventListener('scroll', checkNext, { passive: true });
    });
    if (scrollWhole) root.addEventListener('scroll', checkNext, { passive: true });
    var layerEls = {};
    (s.layers || []).forEach(function (l) {
      var host = l.in && regionEls[l.in] ? regionEls[l.in] : null;
      var li = el('img', 'fl-layer', host ? host.el : content);
      li.src = l.img; li.alt = ''; li.draggable = false; li.onerror = imgErr;
      px(li, { x: l.x - (host ? host.ox : 0), y: l.y - (host ? host.oy : 0), w: l.w, h: l.h });
      if (l.hidden) li.style.opacity = 0;
      li.dataset.layer = l.id;
      layerEls[l.id] = li;
    });
    var hotEls = [];
    var chips = el('div', 'fl-chips', root);
    (s.hotspots || []).forEach(function (h) {
      var on = h.on || 'click';
      var tgt = find(h.to);
      var label = h.label || '';
      var dest = h.to === 'back' ? '后退' : tgt ? (tgt.alias || tgt.id) : String(h.to || '');
      var text = (label ? label + ' ' : '') + (h.to != null ? '→ ' + dest : '') + (h.pop ? '（回上一层）' : '');
      if (h.x == null || on === 'timer' || on === 'key') {
        var c = el('div', 'fl-chip' + (h.broken ? ' broken' : ''), chips);
        c.textContent = (on === 'timer' ? '⏱ ' + (h.ms / 1000) + 's ' : on === 'key' ? '⌨ ' + h.key + ' ' : on === 'wheel' ? '滚轮' + (h.dir === 'up' ? '↑' : '↓') + ' ' : on === 'hover' ? '悬停 ' : '') + text;
        if (on === 'wheel' && h.x == null) bindWheel(root, h, root);
        if (h.x == null) return;
      }
      var host = h.in && regionEls[h.in] ? regionEls[h.in] : null;
      var d = el('div', 'fl-hot fl-' + on + (h.broken ? ' broken' : '') + (h.main ? ' main' : '') + (h.press ? ' fl-press' : ''), host ? host.el : content);
      if (h.press && h.radius != null) d.style.borderRadius = h.radius + 'px';
      px(d, { x: h.x - (host ? host.ox : 0), y: h.y - (host ? host.oy : 0), w: h.w, h: h.h });
      d.dataset.label = (on === 'hover' && h.to != null ? '悬停 ' : on === 'wheel' ? '滚轮 ' : '') + text;
      d.title = '';
      d._hot = h;
      var inert = !!h.tip && h.to == null && !h.press && !h.fn && !h.show && !h.hide && on === 'click';
      if (inert) d.classList.add('fl-inert');
      if (h.kind) d.classList.add('fl-k-' + h.kind);
      var kk = kindOf(h, s);
      if (h.cursor) d.style.cursor = h.cursor; else if (kk && kk.cursor) d.style.cursor = kk.cursor;
      if (kk && !BASEONLY && (kk.hover || kk.pressFx || kk.filter || kk.sc !== 1 || h.active)) {
        var HH = host ? { el: host.el, ox: host.ox, oy: host.oy, src: host.r.img, w: host.r.cw || host.r.w, h: null }
          : { el: content, ox: 0, oy: 0, src: s.img, w: s.w, h: s.regions ? VH : s.h };
        makeFx(d, h, kk, HH, inert);
      }
      if (h.tip && !BASEONLY && (DEV !== 'phone' || h.tipPhone)) tipAttach(d, h);
      if (on === 'hover') {
        var pend = null;
        d.addEventListener('mouseenter', function () {
          hoverShow(h, layerEls, true);
          if (h.to != null && !h.broken) pend = setTimeout(function () { pend = null; hoverGo(h); }, reduced ? 0 : (h.delay != null ? h.delay : MOTION.hoverGo));
        });
        d.addEventListener('mouseleave', function () { if (pend) { clearTimeout(pend); pend = null; } hoverShow(h, layerEls, false); });
        if (h.to != null) d.addEventListener('click', function (e) { if (pend) { clearTimeout(pend); pend = null; } hoverGo(h); });
      } else if (on === 'click') {
        d.addEventListener('click', function (e) {
          if (h.press) { d.classList.remove('fl-pressed'); void d.offsetWidth; d.classList.add('fl-pressed'); setTimeout(function () { d.classList.remove('fl-pressed'); }, 220); }
          activate(h, e);
        });
      } else if (on === 'wheel') {
        bindWheel(d, h, host ? host.view : root);
      }
      if (!inert && on === 'click' && h.tab !== false && !h.broken && (h.to != null || h.press || h.fn || h.show || h.hide) && !bigHot(h, s)) {
        d.tabIndex = 0;
        d.setAttribute('role', 'button');
        var al = h.label || (typeof h.tip === 'string' ? h.tip : (h.tip && h.tip.text) || '');
        al = String(al).replace(/[（〔(][^）〕)]*[）〕)]/g, '').split(/ → | =/)[0].trim();
        if (al) d.setAttribute('aria-label', al);
        d.style.setProperty('--fr', kk ? kk.rs : (h.radius != null ? h.radius : 8) + 'px');
      }
      hotEls.push(d);
    });
    root._layers = layerEls;
    root._hots = hotEls;
    root._base = base;
    root._regions = regionEls;
    if (!BASEONLY) {
      var tocDone = false;
      (s.regions || []).forEach(function (r) { if (r.toc) { tocDone = true; try { mountToc(root, s, r.id, r.toc); } catch (x) { console.error('[flow] 小导航出错 ' + s.id, x); } } });
      var ct = s._commonToc;
      if (ct && !tocDone) {
        try { mountToc(root, s, ct.region && regionEls[ct.region] ? ct.region : null, ct); } catch (x) { console.error('[flow] 小导航出错 ' + s.id, x); }
      }
    }
    return root;
  }
  function imgErr(e) { console.error('[flow] 图片加载失败：' + (e.target && e.target.getAttribute('src'))); }

  function bindWheel(target, h, scroller) {
    var acc = 0, y0 = null;
    function atEnd(down) {
      if (!scroller || scroller.scrollHeight <= scroller.clientHeight + 1) return true;
      return down ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2 : scroller.scrollTop <= 1;
    }
    function fire() { acc = 0; if (screenOf(target.closest ? target.closest('.fl-screen') : null) === cur) activate(h); }
    var down = h.dir !== 'up';
    target.addEventListener('wheel', function (e) {
      if (idle || busy || !atEnd(down)) return;
      if ((down && e.deltaY > 0) || (!down && e.deltaY < 0)) { acc += Math.abs(e.deltaY); if (acc > (h.threshold || 40)) fire(); }
    }, { passive: true });
    target.addEventListener('pointerdown', function (e) { y0 = e.clientY; });
    target.addEventListener('pointerup', function (e) {
      if (y0 == null) return;
      var dy = y0 - e.clientY; y0 = null;
      if (busy || !atEnd(down)) return;
      if ((down && dy > 40) || (!down && dy < -40)) fire();
    });
  }

  function hoverShow(h, layers, on) {
    var ids = [].concat(h.show || []);
    ids.forEach(function (id) {
      var l = layers[id];
      if (!l) { warnOnce('hv' + id, '悬停要显示的图层不存在：' + id); return; }
      anim(l, [{ opacity: getComputedStyle(l).opacity }, { opacity: on ? 1 : 0 }], reduced ? 0 : MOTION.hoverSlow);
    });
    [].concat(h.hide || []).forEach(function (id) {
      var l = layers[id];
      if (l) anim(l, [{ opacity: getComputedStyle(l).opacity }, { opacity: on ? 0 : 1 }], reduced ? 0 : MOTION.hoverSlow);
    });
    if (typeof h.fn === 'function' && h.on === 'hover') h.fn({ on: on, layers: layers, screen: cur, el: curEl, MOTION: MOTION });
  }

  function hoverGo(h) {
    if (busy || !cur) return;
    var tgt = find(h.to);
    if (!tgt || tgt === cur) return;
    var from = cur;
    var hot = {}; for (var k in h) hot[k] = h[k];
    hot.keepScroll = true; if (!hot.t) hot.t = 'fade';
    go(tgt, { hot: hot, push: true }).then(function () {
      if (cur !== tgt) return;
      var area = { x: h.x, y: h.y, w: h.w, h: h.h, in: h.in };
      var pad = h.pad != null ? h.pad : 6;
      var pendBack = null;
      function cancelBack() { if (pendBack) { clearTimeout(pendBack); pendBack = null; } }
      function doBack() {
        pendBack = null;
        if (cur !== tgt) return stopHoverWatch();
        if (busy) { pendBack = setTimeout(doBack, 60); return; }
        stopHoverWatch();
        var last = hist[hist.length - 1];
        if (last && last.from === from) back(); else go(from, { hot: hot, reverse: true });
      }
      function mv(e) {
        if (cur !== tgt) return stopHoverWatch();
        var tg = e.target;
        if (tg && tg.closest && tg.closest('.fl-bar, .fl-qpanel, .fl-cat, .fl-restart')) return cancelBack();
        var st = stage.getBoundingClientRect(), kk = st.width / VW;
        var px_ = (e.clientX - st.left) / kk, py_ = (e.clientY - st.top) / kk;
        if (px_ < 0 || px_ > VW || py_ < 0 || py_ > VH) return cancelBack();
        var r = viewRect(curEl, area);
        var inKeep = false;
        if (h.keep) {
          var ks = [].concat(h.keep);
          inKeep = ks.some(function (kp) {
            var R;
            if (typeof kp === 'string') { var L = curEl._layers && curEl._layers[kp]; if (!L) { warnOnce('keep' + kp, 'keep 找不到图层：' + kp); return false; } R = clientToStage(L.getBoundingClientRect()); }
            else R = viewRect(curEl, kp);
            return px_ >= R.x - 12 && px_ <= R.x + R.w + 12 && py_ >= R.y - 12 && py_ <= R.y + R.h + 12;
          });
        }
        if (!inKeep && (px_ < r.x - pad || px_ > r.x + r.w + pad || py_ < r.y - pad || py_ > r.y + r.h + pad)) {
          if (!pendBack) pendBack = setTimeout(doBack, reduced ? 0 : MOTION.hoverBack);
        } else cancelBack();
      }
      mv.cancel = cancelBack;
      stopHoverWatch();
      document.addEventListener('mousemove', mv);
      hoverWatch = mv;
    });
  }
  function stopHoverWatch() { if (hoverWatch) { if (hoverWatch.cancel) hoverWatch.cancel(); document.removeEventListener('mousemove', hoverWatch); hoverWatch = null; } }

  function activate(h, ev) {
    if (busy) return;
    if (h.to === 'back') {
      if (!hist.length && h.fallback && find(h.fallback)) return go(h.fallback, { hot: h, push: true });
      return back();
    }
    if (h.broken) { warnOnce('b' + h.to, '这个热区的目标屏不存在：' + h.to); return; }
    var tgt = find(h.to);
    if (!tgt) return;
    var origin = null;
    if (h.x != null && curEl) {
      var r = viewRect(curEl, h);
      origin = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    }
    if (h.pop) {
      var rs = null;
      for (var i = hist.length - 1; i >= 0; i--) if (hist[i].from === tgt) { rs = hist[i].scroll; hist.length = i; break; }
      return go(tgt, { hot: h, origin: origin, reverse: true, restore: rs });
    }
    return go(tgt, { hot: h, origin: origin, push: true });
  }

  function go(tgt, o) {
    o = o || {};
    tgt = find(tgt);
    if (!tgt || busy) return Promise.resolve();
    if (o.push && cur) hist.push({ from: cur, hot: o.hot || null, origin: o.origin, scroll: grabScroll(curEl) });
    return show(tgt, o.hot || {}, !!o.reverse, o.origin, o.restore);
  }

  function back() {
    if (busy) return;
    var e = hist.pop();
    if (e) return show(e.from, e.hot || {}, true, e.origin, e.scroll);
    var p = mainNeighbor(-1);
    if (p) return show(p, {}, false, null);
  }

  function allMain() {
    return screens.filter(function (s) { return s.main != null; }).sort(function (a, b) { return a.main - b.main; });
  }
  function sceneOf(s) {
    if (!SCENES || !s || s.main == null) return null;
    for (var i = 0; i < SCENES.length; i++) {
      var c = SCENES[i];
      if ((c.min == null || s.main >= c.min) && (c.max == null || s.main <= c.max)) return c;
    }
    return null;
  }
  function sceneByKey(k) {
    if (!SCENES || k == null) return null;
    for (var i = 0; i < SCENES.length; i++) if (String(SCENES[i].key) === String(k)) return SCENES[i];
    return null;
  }
  function mainList(sc) {
    var m = allMain(), c = sc || scene;
    if (!SCENES || !c) return m;
    return m.filter(function (s) { return sceneOf(s) === c; });
  }
  function mainNeighbor(d) {
    var m = mainList();
    if (!cur || cur.main == null) return d > 0 ? m[0] : null;
    var i = m.indexOf(cur);
    return m[i + d] || null;
  }
  function isMainEnd(s) { return !!s && s.main != null && !mainNeighbor(1); }
  function forward() {
    if (busy || !cur) return;
    if (isMainEnd(cur)) return;
    var h = (cur.hotspots || []).filter(function (x) { return x.main && !x.broken && x.to != null; })[0];
    if (h) return h.on === 'hover' ? go(find(h.to), { hot: h, push: true }) : activate(h);
    var n = mainNeighbor(1);
    if (n) go(n, { push: true });
  }

  function clearTimers() {
    timers.forEach(clearTimeout); timers = [];
    autos.forEach(function (a) { if (a.id) clearTimeout(a.id); }); autos = [];
    autoPauseKey = false;
    if (autoTick) { clearInterval(autoTick); autoTick = null; }
    renderAuto();
  }

  function autoPaused() { return autoPauseKey || autoPauseHover; }
  function startAuto(h) {
    var a = { h: h, left: h.ms || 2000, t0: null, id: null };
    autos.push(a);
    if (!autoPaused()) runAuto(a);
    if (!autoTick) autoTick = setInterval(renderAuto, 200);
    renderAuto();
  }
  function runAuto(a) {
    a.t0 = Date.now();
    a.id = setTimeout(function () {
      a.id = null; a.left = 0;
      autos.splice(autos.indexOf(a), 1);
      renderAuto();
      activate(a.h);
    }, Math.max(0, a.left));
  }
  function syncAuto() {
    var p = autoPaused();
    autos.forEach(function (a) {
      if (p && a.id) { clearTimeout(a.id); a.id = null; a.left -= Date.now() - a.t0; a.t0 = null; }
      else if (!p && !a.id) runAuto(a);
    });
    renderAuto();
  }
  function autoLeft(a) { return a.t0 != null ? a.left - (Date.now() - a.t0) : a.left; }
  function renderAuto() {
    if (!bar) return;
    var e = bar.querySelector('.fl-auto');
    if (!autos.length) { e.style.display = 'none'; return; }
    var a = autos.slice().sort(function (x, y) { return autoLeft(x) - autoLeft(y); })[0];
    var sec = Math.max(0, Math.ceil(autoLeft(a) / 1000));
    e.style.display = '';
    e.classList.toggle('paused', autoPaused());
    e.textContent = '自动走 · ' + sec + ' s' + (autoPaused() ? '　已暂停' + (autoPauseKey ? '（空格继续）' : '（鼠标在工具条上）') : '　空格暂停');
  }

  function show(tgt, hot, reverse, origin, restore) {
    busy = true;
    clearTimers();
    clearTimeout(tipTimer); hideTip(true);
    introRun = null;
    if (hoverWatch && !hot.keepScroll) stopHoverWatch();
    var outEl = curEl;
    var inEl = build(tgt);
    var t = hot.t || 'fade';
    if (reduced && t !== 'fade') t = 'fade';
    if (!outEl) t = 'none';
    var rigCutting = rig && (tgt.shell === 'none' || (cur && cur.shell === 'none'));
    if (rigCutting) { t = 'none'; rigCut(); }
    var play = hot.reverse ? !reverse : reverse;
    if (play && outEl) stage.insertBefore(inEl, outEl); else stage.appendChild(inEl);
    var prev = cur;
    cur = tgt; curEl = inEl;
    if (rigCutting) { if (rigDev(tgt)) rigStand(tgt, hot, prev, outEl); else rigDrop(true); rigPlace(); }
    var sc = sceneOf(tgt); if (sc) scene = sc;
    setShell(tgt);
    setShellStyle(tgt);
    shellBg(tgt, inEl);
    var duoOut = null;
    if (duo && t !== 'duo') { if (duo.set[tgt.id]) duoBg(); else duoOut = duoEnd(!!outEl); }
    if (tgt.scrollTop && inEl.classList.contains('fl-scroll')) inEl.scrollTop = tgt.scrollTop;
    var carried = !!(outEl && (hot.keepScroll || t === 'swap' || t === 'pop') && hot.keepScroll !== false);
    (tgt.regions || []).forEach(function (r) { var g = inEl._regions[r.id]; if (r.scroll && g) g.view.scrollTop = r.scroll; });
    if (carried) copyScroll(outEl, inEl);
    var restored = !!(restore && outEl && hot.on !== 'hover');
    if (restored) { putScroll(inEl, restore); carried = true; }
    inEl.style.visibility = 'hidden';
    return decode(inEl._base).then(function () {
      inEl.style.visibility = '';
      var ctx = { inEl: inEl, outEl: outEl, reverse: play, back: reverse, restored: restored, hot: hot, origin: origin, from: prev, to: tgt, stage: stage, MOTION: MOTION, VW: VW, VH: VH, anim: anim,
        viewRect: viewRect, place: place, copyScroll: copyScroll, snapshot: snapshot, kit: KIT, state: STATE,
        shellHold: function () { return shellHold(prev, tgt); },
        ms: reduced ? MOTION.reducedFade : (hot.dur || undefined) };
      var fn = t === 'none' ? function () { return Promise.resolve(); } : (typeof hot.fn === 'function' && t === 'custom') ? hot.fn : T[t];
      if (!fn) { warnOnce('t' + t, '没有这种转场：' + t + '，用 fade'); fn = T.fade; }
      return Promise.all([fn(ctx), duoOut]);
    }).catch(function (e) { console.error('[flow] 转场出错', e); }).then(function () {
      if (outEl) runCleanup(outEl);
      if (outEl && outEl.parentNode) outEl.parentNode.removeChild(outEl);
      [].forEach.call(stage.querySelectorAll('.fl-clone'), function (n) { n.remove(); });
      [inEl].concat([].slice.call(inEl.querySelectorAll('*'))).forEach(function (n) { n.getAnimations && n.getAnimations().forEach(function (a) { if (a.playState === 'finished') a.cancel(); }); });
      inEl.style.opacity = ''; inEl.style.transform = ''; inEl.style.clipPath = ''; inEl.style.filter = ''; inEl.style.zIndex = '';
      busy = false;
      entered(tgt, inEl, reverse, prev, carried, hot);
    });
  }

  function setShellStyle(s) {
    var shell = document.querySelector('.fl-shell');
    if (!shell) return;
    var st = (s && s.shellStyle) || {};
    shell.classList.toggle('fl-fin-black', st.finish === 'black');
    if (st.bg) shell.style.setProperty('--band', st.bg); else shell.style.removeProperty('--band');
    if (st.ring) shell.style.setProperty('--edge-out', st.ring); else shell.style.removeProperty('--edge-out');
  }
  function shellHold(from, to) {
    var sh = document.querySelector('.fl-shell');
    if (!sh) return function () {};
    sh.style.transition = 'none';
    setShellStyle(from);
    void sh.offsetWidth; sh.style.transition = '';
    return function () { if (cur === to) setShellStyle(to); };
  }

  function setShell(s) {
    var none = s.shell === 'none';
    var shell = document.querySelector('.fl-shell');
    if (shell) shell.classList.toggle('fl-noshell', none);
    document.documentElement.style.background = '';
    document.body.style.background = none && s.bg && !rig ? s.bg : '';
  }
  function shellBg(s, e) {
    if (s.shell !== 'none' || s.bg || rig) return;
    var c = getComputedStyle(e).backgroundColor;
    if (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') document.body.style.background = c;
  }

  function entered(s, e, reverse, prev, carried, hot) {
    shellBg(s, e);
    try {
      var up = new URLSearchParams(location.search);
      up.set('s', urlKey(s));
      if (scene) up.set('scene', scene.key);
      history.replaceState(null, '', location.pathname + '?' + up.toString());
    } catch (x) {}
    postStep(s);
    if (typeof s.fn === 'function' && !BASEONLY) {
      try { s.fn({ el: e, screen: s, layers: e._layers, reverse: reverse, MOTION: MOTION, anim: anim, kit: KIT, tl: KIT.tl(e), state: STATE, from: prev, hot: hot || {}, carried: carried, reduced: reduced }); }
      catch (x) { console.error('[flow] 屏函数出错 ' + s.id, x); }
    }
    function startTimers() {
      if (curEl !== e) return;
      (s.hotspots || []).forEach(function (h) {
        if (h.on !== 'timer' || h.to == null || h.broken) return;
        if (reverse && prev && find(h.to) === prev && !h.onBack) return;
        startAuto(h);
      });
    }
    var from = [].concat(s.introFrom || []);
    var playIntro = typeof s.intro === 'function' && !BASEONLY && !reverse && !carried &&
      (!from.length || (prev && from.some(function (k) { var t = find(k); return t ? t === prev : normId(k) === prev.id; })));
    if (playIntro) runIntro(s, e, prev, hot || {}, startTimers); else startTimers();
    if (!reduced && !EMBED && !BASEONLY) e._hots.forEach(function (d) { if (bigHot(d._hot, s)) return; d.classList.remove('fl-flash'); void d.offsetWidth; d.classList.add('fl-flash'); });
    updateBar();
    if (!carried && s.autoScroll !== false && !BASEONLY) autoReveal();
    checkNext();
    preload(s);
    focusRegion(s, e);
  }

  function runFinishers(e) {
    for (var n = 0; n < 6 && e && e._finishers && e._finishers.length; n++) {
      var f = e._finishers; e._finishers = [];
      f.forEach(function (fn) { try { fn(); } catch (x) { console.error('[flow] finish 出错', x); } });
    }
  }
  function runIntro(s, e, prev, hot, after) {
    var done = false;
    var ctx = { el: e, screen: s, layers: e._layers, kit: KIT, tl: KIT.tl(e), from: prev, hot: hot, MOTION: MOTION, anim: anim, state: STATE, reduced: reduced };
    var run = { el: e, ctx: ctx };
    function end() {
      if (done) return;
      done = true;
      if (introRun === run) introRun = null;
      e.classList.remove('fl-intro');
      after();
    }
    ctx.finish = run.finish = function () { if (done) return; runFinishers(e); ctx.tl.finish(); end(); };
    introRun = run;
    e.classList.add('fl-intro');
    var p;
    try { p = s.intro(ctx); } catch (x) { console.error('[flow] intro 出错 ' + s.id, x); }
    if (p && typeof p.then === 'function') p.then(end, function (x) { console.error('[flow] intro 出错 ' + s.id, x); end(); });
    else ctx.tl.done().then(end);
    onLeave(e, function () { done = true; if (introRun === run) introRun = null; });
  }
  function focusRegion(s, e) {
    if (!s.regions || !s.regions.length || BASEONLY) return;
    var id = s.focusRegion || s.regions[0].id, g = e._regions[id];
    if (!g) return;
    g.view.tabIndex = -1;
    try { if (document.hasFocus()) g.view.focus({ preventScroll: true }); } catch (x) {}
  }
  function scrollBox() {
    if (!curEl) return null;
    var a = document.activeElement;
    if (a && a.classList && a.classList.contains('fl-region') && curEl.contains(a)) return null;
    if (cur.regions && cur.regions.length) { var g = curEl._regions[cur.focusRegion || cur.regions[0].id]; return g ? g.view : null; }
    return curEl.classList.contains('fl-scroll') ? curEl : null;
  }
  function keyScroll(e, k) {
    var box = scrollBox();
    if (!box) return false;
    var page = box.clientHeight * 0.875;
    var dy = k === 'ArrowDown' ? 40 : k === 'ArrowUp' ? -40 : k === 'PageDown' || k === ' ' ? page : k === 'PageUp' ? -page : 0;
    if (!dy) return false;
    e.preventDefault();
    box.scrollBy({ top: dy, behavior: reduced ? 'auto' : 'smooth' });
    return true;
  }

  function missFlash(ev) {
    if (busy || !curEl || !curEl._hots.length) return;
    if (ev.target && ev.target.closest && ev.target.closest('.fl-hot, .fl-field, .fl-toc, .fl-live, .fl-restart')) return;
    if (BASEONLY) return;
    if (!EMBED) {
      curEl._hots.forEach(function (d) {
        if (bigHot(d._hot, cur)) return;
        d.classList.remove('fl-flash', 'fl-miss'); void d.offsetWidth; d.classList.add('fl-miss');
      });
      return;
    }
    var now = Date.now();
    missTimes = missTimes.filter(function (t) { return now - t < MOTION.hintWindow; });
    missTimes.push(now);
    if (missTimes.length < 2) return;
    missTimes = [];
    var d = nextHot();
    if (d && !bigHot(d._hot, cur)) hintHot(d);
  }
  function hintHot(d) {
    var h = d._hot, fx = d._fx;
    var o = { duration: reduced ? MOTION.reducedFade : MOTION.hint, iterations: reduced ? 1 : 2, easing: 'ease-out' };
    var kf = [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }];
    if (fx) {
      var parts = [].slice.call(fx.querySelectorAll('.fl-fx-f'));
      var t = fx.querySelector('.fl-fx-t');
      var k = kindOf(h, cur);
      if (t && k && k.hover) parts.push(t);
      if (parts.length) { parts.forEach(function (p) { p.animate(kf, o); }); return; }
    }
    var dark = (h.tone || (cur && cur.dark ? 'dark' : 'light')) === 'dark';
    var tn = TONE[dark ? 'dark' : 'light'];
    var g = el('div', 'fl-nudge', null);
    d.parentNode.insertBefore(g, d.nextSibling);
    g.style.left = d.style.left; g.style.top = d.style.top; g.style.width = d.style.width; g.style.height = d.style.height;
    g.style.background = tn.hover.replace(/[\d.]+\)$/, dark ? '.16)' : '.08)');
    g.style.mixBlendMode = tn.blend;
    g.style.borderRadius = (h.radius != null ? h.radius : 8) + 'px';
    g.style.opacity = 0;
    g.animate(kf, o).finished.then(function () { g.remove(); }, function () { g.remove(); });
  }

  function nextHot() {
    if (!cur || !curEl) return null;
    for (var i = 0; i < curEl._hots.length; i++) { var h = curEl._hots[i]._hot; if (h.main && h.x != null && (h.on || 'click') === 'click') return curEl._hots[i]; }
    return null;
  }
  function nextHidden(d) {
    var h = d._hot, reg = h.in && curEl._regions[h.in];
    var top, lo, hi;
    if (reg) { top = h.y - reg.view.scrollTop; lo = reg.r.y; hi = reg.r.y + reg.r.h; }
    else { top = h.y - (curEl.classList.contains('fl-scroll') ? curEl.scrollTop : 0); lo = 0; hi = VH; }
    if (top + h.h <= lo + 4) return 'up';
    if (top >= hi - 4) return 'down';
    return null;
  }
  function checkNext() {
    if (!bar) return;
    var tip = bar.querySelector('.fl-next');
    var d = nextHot();
    var dir = d ? nextHidden(d) : null;
    tip.style.display = dir ? '' : 'none';
    tip.textContent = dir === 'up' ? '下一步在上面，往上滚 ↑' : '下一步在下面，往下滚 ↓';
  }
  function autoReveal() {
    var d = nextHot(); if (!d || !nextHidden(d)) return;
    var h = d._hot, reg = h.in && curEl._regions[h.in];
    var box = reg ? reg.view : curEl.classList.contains('fl-scroll') ? curEl : null;
    if (!box) return;
    var y0 = reg ? reg.r.y : 0, vh = reg ? reg.r.h : VH;
    var top = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, Math.round(h.y - y0 - (vh - h.h) / 2)));
    var smooth = !reduced;
    box.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' });
    var el0 = curEl;
    setTimeout(function () {
      if (curEl !== el0) return;
      if (!EMBED && !bigHot(d._hot, cur)) { d.classList.remove('fl-flash', 'fl-miss'); void d.offsetWidth; d.classList.add('fl-flash'); }
      checkNext();
    }, smooth ? 500 : 0);
  }
  function revealNext() {
    var d = nextHot(); if (!d) return;
    d.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    setTimeout(function () { if (!EMBED) { d.classList.remove('fl-flash'); void d.offsetWidth; d.classList.add('fl-flash'); } checkNext(); }, reduced ? 0 : 450);
  }

  function dirOf(c) { return { direction: c.reverse ? 'reverse' : 'normal' }; }
  function splitPanel(src, rects) {
    var vr = viewRects(src, rects);
    var back = snapshot(src, src), panel = snapshot(src, back);
    back.style.clipPath = holeClip(vr);
    panel.style.clipPath = rectsClip(vr);
    src.style.opacity = 0;
    return { back: back, panel: panel, vr: vr, done: function () { back.remove(); panel.remove(); src.style.opacity = ''; } };
  }
  var T = {
    fade: function (c) {
      var top = c.reverse ? c.outEl : c.inEl;
      return anim(top, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], c.ms || MOTION.fade);
    },
    rise: function (c) {
      var src = c.reverse ? c.outEl : c.inEl;
      var under = c.reverse ? c.inEl : c.outEl;
      var dir = dirOf(c);
      var p = c.hot.panel;
      var jobs = [];
      if (c.hot.travel != null) {
        var tv = c.hot.travel, sc0 = c.hot.scale != null ? c.hot.scale : 1;
        var ez = { direction: dir.direction, easing: MOTION.panelEase };
        var from_ = { opacity: 0, transform: 'translateY(' + tv + 'px)' + (sc0 !== 1 ? ' scale(' + sc0 + ')' : '') };
        if (p) {
          var sp2 = splitPanel(src, p);
          sp2.panel.style.transformOrigin = (sp2.vr[0].x + sp2.vr[0].w / 2) + 'px ' + (sp2.vr[0].y + sp2.vr[0].h) + 'px';
          jobs.push(anim(sp2.back, [{ opacity: 0 }, { opacity: 1 }], MOTION.panelBack, ez));
          jobs.push(anim(sp2.panel, [from_, { opacity: 1, transform: 'none' }], MOTION.panel, ez));
          return Promise.all(jobs).then(sp2.done);
        }
        return anim(src, [from_, { opacity: 1, transform: 'none' }], MOTION.panel, ez);
      }
      if (p) {
        var sp = splitPanel(src, p);
        var top = sp.vr[0].y;
        jobs.push(anim(sp.back, [{ opacity: 0 }, { opacity: 1 }], MOTION.rise, dir));
        jobs.push(anim(sp.panel, [{ transform: 'translateY(' + (VH - top) + 'px)' }, { transform: 'none' }], MOTION.rise, dir));
        return Promise.all(jobs).then(sp.done);
      }
      var veil = el('div', 'fl-veil', null);
      under.appendChild(veil);
      if (c.hot.under === 'blur') jobs.push(anim(under.firstChild, [{ filter: 'blur(0)' }, { filter: 'blur(' + MOTION.riseBlur + 'px)' }], MOTION.rise, dir));
      if (c.hot.under !== 'none') jobs.push(anim(veil, [{ opacity: 0 }, { opacity: MOTION.riseDim }], MOTION.rise, dir));
      jobs.push(anim(src, [{ transform: 'translateY(' + VH + 'px)' }, { transform: 'none' }], MOTION.rise, dir));
      return Promise.all(jobs).then(function () { veil.remove(); under.firstChild.getAnimations().forEach(function (a) { a.cancel(); }); });
    },
    mask: function (c) {
      var src = c.reverse ? c.inEl : c.outEl, top = c.reverse ? c.outEl : c.inEl;
      var o = null;
      if (c.hot.from) { var r0 = viewRect(src, { x: c.hot.from.x, y: c.hot.from.y, w: 0, h: 0, in: c.hot.from.in }); o = { x: r0.x, y: r0.y }; }
      else if (c.origin) o = c.origin;
      else if (c.hot.x != null) { var r1 = viewRect(src, c.hot); o = { x: r1.x + r1.w / 2, y: r1.y + r1.h / 2 }; }
      else o = { x: VW / 2, y: VH / 2 };
      var R = Math.ceil(Math.max(Math.hypot(o.x, o.y), Math.hypot(VW - o.x, o.y), Math.hypot(o.x, VH - o.y), Math.hypot(VW - o.x, VH - o.y)));
      var at = ' at ' + o.x + 'px ' + o.y + 'px)';
      return anim(top, [{ clipPath: 'circle(0px' + at }, { clipPath: 'circle(' + R + 'px' + at }], c.ms || MOTION.mask, dirOf(c));
    },
    alert: function (c) {
      var src = c.reverse ? c.outEl : c.inEl;
      var p = c.hot.panel;
      if (!p) return T.fade(c);
      var sp = splitPanel(src, p), r = sp.vr[0], dir = dirOf(c);
      if (c.hot.radius != null) sp.panel.style.clipPath = 'inset(' + r.y + 'px ' + (VW - r.x - r.w) + 'px ' + (VH - r.y - r.h) + 'px ' + r.x + 'px round ' + c.hot.radius + 'px)';
      sp.panel.style.transformOrigin = (r.x + r.w / 2) + 'px ' + (r.y + r.h / 2) + 'px';
      return Promise.all([
        anim(sp.back, [{ opacity: 0 }, { opacity: 1 }], MOTION.alert, dir),
        anim(sp.panel, [{ opacity: 0, transform: 'scale(' + MOTION.alertScale + ')' }, { opacity: 1, transform: 'none' }], MOTION.alert, dir)
      ]).then(sp.done);
    },
    push: function (c) {
      var W = VW, P = MOTION.pushParallax;
      return Promise.all([
        anim(c.inEl, [{ transform: 'translateX(' + (c.reverse ? -W * P : W) + 'px)' }, { transform: 'none' }], MOTION.push),
        anim(c.outEl, [{ transform: 'none' }, { transform: 'translateX(' + (c.reverse ? W : -W * P) + 'px)' }], MOTION.push)
      ]);
    },
    pop: function (c) {
      var src = c.reverse ? c.outEl : c.inEl, dir = dirOf(c);
      var L = c.hot.layer && src._layers ? src._layers[c.hot.layer] : null;
      if (c.hot.layer && !L) warnOnce('p' + c.hot.layer, 'pop 找不到图层：' + c.hot.layer);
      var jobs = [anim(src, [{ opacity: 0 }, { opacity: 1 }], MOTION.pop, dir)];
      var dy0 = (c.hot.from === 'below' ? 1 : -1) * MOTION.popShift + 'px';
      if (L) jobs.push(c.reverse ? anim(L, [{ opacity: 0 }, { opacity: 1 }], MOTION.popOut, { direction: 'reverse', easing: 'ease-out' })
        : anim(L, [{ opacity: 0, transform: 'translateY(' + dy0 + ')' }, { opacity: 1, transform: 'none' }], MOTION.popIn, { easing: MOTION.popEase }));
      return Promise.all(jobs);
    },
    flash: function (c) {
      if (c.reverse) return T.fade(c);
      var w = el('div', 'fl-veil', stage);
      w.style.background = c.hot.color || '#fff'; w.style.zIndex = 60;
      w.classList.add('fl-clone');
      return Promise.all([
        anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], 60),
        anim(w, [{ opacity: 1 }, { opacity: 0 }], MOTION.flashIn)
      ]);
    },
    inkflip: function (c) {
      var srcEl = c.outEl;
      var r = c.hot.screen ? viewRect(srcEl, c.hot.screen) : { x: 0, y: 0, w: VW, h: VH };
      if (!c.reverse) c.inEl.style.opacity = 0;
      var inv = snapshot(srcEl);
      inv.style.zIndex = 60;
      inv.style.clipPath = rectsClip([r]);
      inv.style.filter = 'invert(1)';
      var wh = el('div', 'fl-veil fl-clone', stage);
      wh.style.inset = 'auto'; px(wh, r); wh.style.background = '#fff'; wh.style.zIndex = 61;
      return wait(MOTION.inkStep).then(function () {
        wh.style.opacity = 1;
        return wait(MOTION.inkStep);
      }).then(function () {
        if (c.reverse) c.outEl.style.opacity = 0; else c.inEl.style.opacity = '';
        inv.remove(); wh.remove();
      });
    },
    morph: function (c) {
      var m = c.hot.morph || {};
      if (m.fromRect && m.toRect) return morphRect(c, m);
      var a = c.reverse ? c.outEl._layers[m.to] : c.outEl._layers[m.from];
      var b = c.reverse ? c.inEl._layers[m.from] : c.inEl._layers[m.to];
      var job = T.fade(c);
      if (!a || !b) { warnOnce('m' + m.from + m.to, 'morph 找不到图层：' + m.from + ' → ' + m.to); return job; }
      var sr = a.getBoundingClientRect(), dr = b.getBoundingClientRect(), st = stage.getBoundingClientRect(), k = st.width / VW;
      function box(r) { return { x: (r.left - st.left) / k, y: (r.top - st.top) / k, w: r.width / k, h: r.height / k }; }
      var A = box(sr), B = box(dr);
      var fa = a.cloneNode(), fb = b.cloneNode();
      [fa, fb].forEach(function (f) { f.className = 'fl-flyer'; px(f, A); f.style.opacity = 1; stage.appendChild(f); });
      a.style.visibility = 'hidden'; b.style.visibility = 'hidden';
      var tr = 'translate(' + (B.x - A.x) + 'px,' + (B.y - A.y) + 'px) scale(' + (B.w / A.w) + ',' + (B.h / A.h) + ')';
      var j1 = anim(fa, [{ transform: 'none', opacity: 1 }, { transform: tr, opacity: 0 }], MOTION.morph);
      var j2 = anim(fb, [{ transform: 'none', opacity: 0 }, { transform: tr, opacity: 1 }], MOTION.morph);
      return Promise.all([job, j1, j2]).then(function () { fa.remove(); fb.remove(); b.style.visibility = ''; a.style.visibility = ''; });
    },
    stagger: function (c) {
      if (c.reverse) return T.fade(c);
      var sg = c.to.stagger || {};
      var ids = c.hot.layers || sg.layers || [];
      var covers = [].concat(c.hot.cover || sg.cover || []);
      var gap = sg.gap || MOTION.listGap;
      var content = c.inEl.firstChild;
      var cs = covers.map(function (r) {
        var d = el('div', 'fl-cover', null); px(d, r); d.style.background = r.color || '#fff';
        var first = c.inEl._layers[ids[0]];
        content.insertBefore(d, first && first.parentNode === content ? first : null);
        return d;
      });
      var ls = ids.map(function (id) { var l = c.inEl._layers[id]; if (!l) warnOnce('s' + id, 'stagger 找不到图层：' + id); return l; }).filter(Boolean);
      ls.forEach(function (l) { l.style.opacity = 0; });
      return T.fade(c).then(function () {
        return Promise.all(ls.map(function (l, i) {
          return anim(l, [{ opacity: 0, transform: 'translateY(' + MOTION.listShift + 'px)' }, { opacity: 1, transform: 'none' }], MOTION.listItem, { delay: Math.min(i, MOTION.listMax - 1) * gap, easing: MOTION.listEase || MOTION.ease });
        }));
      }).then(function () {
        cs.forEach(function (d) { d.remove(); });
        ls.forEach(function (l) { l.getAnimations().forEach(function (a) { a.cancel(); }); l.style.opacity = ''; });
      });
    },
    swap: function (c) {
      var rs = c.hot.region;
      if (!rs) return T.fade(c);
      var top = c.reverse ? c.outEl : c.inEl;
      var leaving = c.reverse ? c.inEl : c.outEl;
      if (c.reverse) {
        top.style.clipPath = rectsClip(viewRects(top, rs));
        return anim(top, [{ opacity: 1 }, { opacity: 0 }], c.ms || MOTION.swap);
      }
      var snap = snapshot(leaving);
      snap.style.clipPath = rectsClip(viewRects(leaving, rs));
      leaving.style.opacity = 0;
      if (c.hot.seq) {
        var covers = [].concat(rs).map(function (r) {
          var H = hostOf(c.inEl, r.in);
          return patchBox(H.el, H, r, c.hot.bgAt || { x: r.x - 3, y: r.y + r.h / 2 }, H);
        });
        var ez = { easing: MOTION.replaceEase };
        return anim(snap, [{ opacity: 1 }, { opacity: 0 }], MOTION.swapOut, ez).then(function () {
          snap.remove();
          return Promise.all(covers.map(function (cv) { return anim(cv, [{ opacity: 1 }, { opacity: 0 }], MOTION.swapIn, ez); }));
        }).then(function () { covers.forEach(function (cv) { cv.remove(); }); });
      }
      return anim(snap, [{ opacity: 1 }, { opacity: 0 }], c.ms || MOTION.swap).then(function () { snap.remove(); });
    },

    popover: function (c) {
      var p = c.hot.panel;
      if (!p) return T.fade(c);
      var src = c.reverse ? c.outEl : c.inEl;
      var sp = splitPanel(src, p), r = sp.vr[0];
      if (c.hot.radius != null) sp.panel.style.clipPath = 'inset(' + r.y + 'px ' + (VW - r.x - r.w) + 'px ' + (VH - r.y - r.h) + 'px ' + r.x + 'px round ' + c.hot.radius + 'px)';
      if (c.reverse) {
        sp.back.style.opacity = 0;
        return anim(sp.panel, [{ opacity: 1 }, { opacity: 0 }], MOTION.popOut, { easing: 'ease-out' }).then(sp.done);
      }
      var oSrc = c.outEl, o = null;
      if (c.hot.origin) { var ro = viewRect(oSrc, { x: c.hot.origin.x, y: c.hot.origin.y, w: 0, h: 0, in: c.hot.origin.in }); o = { x: ro.x, y: ro.y }; }
      else if (c.origin) o = c.origin;
      var sh = MOTION.popShift, tf = 'translateY(' + (-sh) + 'px)';
      if (o) {
        if (o.y <= r.y + 4) tf = 'translateY(' + (-sh) + 'px)';
        else if (o.y >= r.y + r.h - 4) tf = 'translateY(' + sh + 'px)';
        else if (o.x <= r.x) tf = 'translateX(' + (-sh) + 'px)';
        else if (o.x >= r.x + r.w) tf = 'translateX(' + sh + 'px)';
      }
      return anim(sp.panel, [{ opacity: 0, transform: tf }, { opacity: 1, transform: 'none' }], MOTION.popIn, { easing: MOTION.popEase }).then(sp.done);
    },
    collapse: function (c) {
      var cr = c.hot.collapse;
      if (!cr || c.reverse) return T.fade(c);
      var out = c.outEl, inn = c.inEl;
      out.style.zIndex = 2;
      var H = hostOf(out, cr.in);
      var info = { src: H.src, ox: H.ox, oy: H.oy, w: H.w, h: H.h };
      var bottom = H.reg ? H.oy + (H.reg.r.ch || H.reg.r.h) : (H.h || VH);
      if (c.hot.until != null) bottom = c.hot.until;
      var col = { x: cr.x, y: cr.y, w: cr.w, h: Math.max(cr.h, bottom - cr.y) };
      var below = { x: cr.x, y: cr.y + cr.h, w: cr.w, h: Math.max(0, bottom - cr.y - cr.h) };
      var bg = patchBox(H.el, info, col, c.hot.bgAt || { x: cr.x + cr.w / 2, y: cr.y - 2 }, H);
      var blk = imgBox(H.el, info, cr, null, H);
      blk.style.transformOrigin = '50% 0';
      var mv = below.h > 0 ? imgBox(H.el, info, below, null, H) : null;
      var ms = MOTION.collapse, ez = { easing: MOTION.panelEase };
      var also = [].concat(c.hot.also || []).map(function (a) { return a.rect || a; });
      var jobs = [anim(blk, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scaleY(0)' }], ms, ez)];
      if (mv) jobs.push(anim(mv, [{ transform: 'none' }, { transform: 'translateY(' + (-cr.h - (c.hot.gap || 0)) + 'px)' }], ms, ez));
      if (also.length) {
        var sa = snapshot(inn, out);
        sa.style.clipPath = rectsClip(viewRects(inn, also)); sa.style.zIndex = 3;
        jobs.push(anim(sa, [{ opacity: 0 }, { opacity: 1 }], MOTION.swap, { easing: MOTION.replaceEase }));
      }
      return Promise.all(jobs).then(function () {
        var th = [].concat(c.hot.then || []);
        var snap = th.length ? snapshot(out, out) : null;
        if (snap) { snap.style.clipPath = rectsClip(viewRects(out, th)); snap.style.zIndex = 3; [].forEach.call(snap.querySelectorAll('.fl-kit'), function (n) { n.remove(); }); }
        out.style.opacity = 0;
        if (!snap) return;
        return anim(snap, [{ opacity: 1 }, { opacity: 0 }], MOTION.swap, { easing: MOTION.replaceEase }).then(function () { snap.remove(); });
      });
    },
    sidebar: function (c) {
      var p = c.hot.panel;
      if (!p) return T.fade(c);
      var src = c.reverse ? c.outEl : c.inEl;
      var sp = splitPanel(src, p), r = sp.vr[0];
      var dx = VW - r.x;
      var dm = c.hot.delayMain != null ? c.hot.delayMain : 140;
      var ez = { easing: MOTION.panelEase };
      if (c.reverse) {
        return Promise.all([
          anim(sp.panel, [{ transform: 'none' }, { transform: 'translateX(' + dx + 'px)' }], MOTION.panel, ez),
          anim(sp.back, [{ opacity: 1 }, { opacity: 0 }], 120, { easing: 'ease-out' })
        ]).then(sp.done);
      }
      sp.back.style.opacity = 0;
      return Promise.all([
        anim(sp.panel, [{ transform: 'translateX(' + dx + 'px)' }, { transform: 'none' }], MOTION.panel, ez),
        anim(sp.back, [{ opacity: 0 }, { opacity: 1 }], 120, { delay: dm, easing: 'ease-out' })
      ]).then(sp.done);
    },
    clip: function (c) {
      var A = c.hot.clipFrom || c.hot.from, B = c.hot.clipTo || c.hot.to;
      if (!A || !B || typeof A !== 'object' || typeof B !== 'object') { warnOnce('clip' + (c.hot.x || 0), 'clip 缺 clipFrom / clipTo 矩形，退成淡变'); return T.fade(c); }
      var s0 = c.reverse ? B : A, s1 = c.reverse ? A : B;
      var big = c.reverse ? c.inEl : c.outEl;
      function ins(r) { return 'inset(' + r.y + 'px ' + (VW - r.x - r.w) + 'px ' + (VH - r.y - r.h) + 'px ' + r.x + 'px round ' + (r.r || 0) + 'px)'; }
      var shape = el('div', 'fl-clone fl-clipshape', stage);
      shape.style.cssText = 'position:absolute;left:0;top:0;width:' + VW + 'px;height:' + VH + 'px;z-index:55;overflow:hidden';
      var bs = screenOf(big), bgFrom = c.hot.bgAt || { x: A.x + Math.max(A.r || 0, 8) + 2, y: A.y + Math.max(A.r || 0, 8) + 2 };
      patchBox(shape, { src: bs.img, ox: 0, oy: 0, w: bs.w, h: bs.regions ? VH : bs.h }, { x: 0, y: 0, w: VW, h: VH }, bgFrom, { ox: 0, oy: 0 });
      var oc = c.outEl.cloneNode(true), nc = c.inEl.cloneNode(true);
      [oc, nc].forEach(function (n) { n.classList.add('fl-clone'); n.style.zIndex = ''; shape.appendChild(n); });
      copyScroll(c.outEl, oc); copyScroll(c.inEl, nc);
      nc.style.opacity = 0;
      if (c.reverse) c.inEl.style.opacity = 0;
      var ms = MOTION.panel, ez = { easing: MOTION.panelEase };
      return Promise.all([
        anim(shape, [{ clipPath: ins(s0) }, { clipPath: ins(s1) }], ms, ez),
        anim(oc, [{ opacity: 1 }, { opacity: 0 }], 120, { easing: 'ease-out' }),
        anim(nc, [{ opacity: 0 }, { opacity: 1 }], 140, { delay: ms - 140, easing: 'ease-in' })
      ]).then(function () { shape.remove(); c.inEl.style.opacity = ''; });
    },
    duo: function (c) { return duoTrans(c); },
    handoff: function (c) {
      var sx = (c.hot.dir === 'left' ? -24 : 24);
      var out = c.outEl, inn = c.inEl;
      if (!c.reverse) {
        inn.style.opacity = 0;
        return anim(out, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.92)' }], MOTION.handoffOut, { easing: MOTION.replaceEase }).then(function () {
          inn.style.opacity = '';
          return anim(inn, [{ opacity: 0, transform: 'translateX(' + sx + 'px)' }, { opacity: 1, transform: 'none' }], MOTION.handoffIn, { easing: MOTION.panelEase });
        });
      }
      inn.style.opacity = 0;
      return anim(out, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + sx + 'px)' }], MOTION.handoffOut, { easing: MOTION.replaceEase }).then(function () {
        out.style.opacity = 0; inn.style.opacity = '';
        return anim(inn, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], MOTION.handoffIn, { easing: MOTION.panelEase });
      });
    }
  };
  function morphRect(c, m) {
    var srcEl = c.reverse ? c.inEl : c.outEl, dstEl = c.reverse ? c.outEl : c.inEl;
    var srcS = screenOf(srcEl);
    var A = viewRect(srcEl, m.fromRect), B = viewRect(dstEl, m.toRect);
    var p = place(srcS);
    var fly = el('div', 'fl-flyer fl-clone', stage);
    px(fly, A); fly.style.overflow = 'hidden';
    var im = el('img', '', fly);
    im.src = srcS.img; im.alt = '';
    im.style.position = 'absolute'; im.style.width = (srcS.w * p.k) + 'px';
    if (srcS.regions) im.style.height = (VH * p.k) + 'px';
    im.style.left = (-(m.fromRect.x * p.k)) + 'px'; im.style.top = (-(m.fromRect.y * p.k)) + 'px';
    var tr = 'translate(' + (B.x - A.x) + 'px,' + (B.y - A.y) + 'px) scale(' + (B.w / A.w) + ',' + (B.h / A.h) + ')';
    var job = T.fade(c);
    var j = anim(fly, [{ transform: 'none', opacity: 1 }, { transform: tr, opacity: 1, offset: 0.8 }, { transform: tr, opacity: 0 }], MOTION.morph, dirOf(c));
    return Promise.all([job, j]).then(function () { fly.remove(); });
  }
  var preloaded = {}, pq = [], pbusy = 0;
  function pump() {
    while (pbusy < 2 && pq.length) {
      pbusy++;
      var i = new Image(); i.fetchPriority = 'low';
      i.onload = i.onerror = function () { pbusy--; pump(); };
      i.src = pq.shift();
    }
  }
  function warm(list) {
    list.forEach(function (u) { if (u && !preloaded[u]) { preloaded[u] = 1; pq.push(u); } });
    if (cur && !pbusy) pump();
  }
  function preload(s) {
    var list = [], want = [];
    var n = mainNeighbor(1); if (n) list.push(n);
    if (!(EMBED && window.innerWidth < 600)) (s.hotspots || []).forEach(function (h) { var t = find(h.to); if (t && list.indexOf(t) < 0) list.push(t); });
    list.forEach(function (t) {
      [t.img].concat((t.layers || []).map(function (l) { return l.img; })).concat((t.regions || []).map(function (r) { return r.img; })).forEach(function (src) {
        if (!src || preloaded[src]) return;
        preloaded[src] = 1; want.push(src);
      });
    });
    pq = want.concat(pq);
    var own = curEl ? [].slice.call(curEl.querySelectorAll('img')).filter(function (m) { return !m.complete; }) : [];
    Promise.all(own.map(function (m) { return new Promise(function (r) { m.addEventListener('load', r, { once: true }); m.addEventListener('error', r, { once: true }); }); })).then(pump);
  }

  var idle = EMBED && (QS.get('idle') === '1' || (function () { try { return inFrame && new URLSearchParams(window.parent.location.search).get('idle') === '1'; } catch (x) { return false; } })());
  function wake() { if (!idle) return; idle = false; document.documentElement.classList.remove('fl-idle'); }
  if (idle) {
    document.documentElement.classList.add('fl-idle');
    ['click', 'keydown'].forEach(function (n) { window.addEventListener(n, wake, { capture: true }); });
    ['pointermove', 'wheel'].forEach(function (n) {
      window.addEventListener(n, function () {
        if (!idle) return;
        try { if (getComputedStyle(window.frameElement.parentElement).position === 'fixed') wake(); } catch (x) {}
      }, { capture: true, passive: true });
    });
  }

  function questionsFor(s) {
    return (window.FLOW_QUESTIONS || []).filter(function (q) {
      if (q.screen) return normId(q.screen) === s.id;
      var f = normId(q.figma || q.frame); return f === s.id || (s.figma && f === normId(s.figma)); });
  }
  function updateBar() {
    var m = mainList(), s = cur;
    var step = (scene ? scene.name + ' · ' : '') + (s.main != null ? '主线 ' + (m.indexOf(s) + 1) + ' / ' + m.length : '支线');
    [].forEach.call(bar.querySelectorAll('.fl-scenebtn'), function (b) { b.classList.toggle('on', !!scene && b.dataset.key === String(scene.key)); });
    bar.querySelector('.fl-name').textContent = (s.name || s.alias || s.id) + '　·　' + step + (s.stale ? '　·　stale' : '');
    var g = bar.querySelector('.fl-group');
    g.textContent = s.group || '';
    g.style.display = s.group ? '' : 'none';
    var nx = mainNeighbor(1);
    var noEntry = s.main != null && nx && !(s.hotspots || []).some(function (h) {
      return !h.broken && h.to != null && (h.main || (h.on === 'timer' && find(h.to) === nx));
    });
    bar.querySelector('.fl-noentry').style.display = noEntry ? '' : 'none';
    bar.querySelector('.fl-nextb').classList.toggle('hl', !!noEntry);
    var end = isMainEnd(s);
    bar.querySelector('.fl-end').style.display = end ? '' : 'none';
    bar.querySelector('.fl-nextb').disabled = end;
    var qs = questionsFor(s);
    var qb = bar.querySelector('.fl-qbtn');
    qb.textContent = '题' + (qs.length ? ' ' + qs.length : '');
    qb.classList.toggle('on', qs.length > 0);
    if (qpanel.classList.contains('open')) renderQ();
  }
  function renderQ() {
    var qs = questionsFor(cur);
    qpanel.innerHTML = '';
    var h = el('div', 'fl-qhead', qpanel);
    var looks = qs.filter(function (q) { return q.look; }).length;
    h.textContent = !qs.length ? '这一屏没有待定的题' : (looks === qs.length ? '这一屏请你过目' : '这一屏还没定的题');
    qs.forEach(function (q) {
      var b = el('div', 'fl-q', qpanel);
      el('div', 'fl-qid', b).textContent = (q.d || q.id || '') + (q.frameName ? '　' + q.frameName : '');
      el('div', 'fl-qnow', b).textContent = q.now || '';
      var ul = el('ul', '', b);
      (q.options || []).forEach(function (o) { el('li', '', ul).textContent = o; });
      if (q.fallback) el('div', 'fl-qfb', b).textContent = q.fallback;
    });
  }
  function toggleQ() {
    qpanel.classList.toggle('open');
    if (qpanel.classList.contains('open')) renderQ();
  }
  function renderCat() {
    cat.innerHTML = '';
    var head = el('div', 'fl-cathead', cat);
    head.textContent = (CFG.title || '原型') + ' · 全部屏（' + screens.length + '）　L 关闭';
    var groups = SCENES ? SCENES.map(function (c) { return ['主线 · ' + c.name, mainList(c)]; }) : [['主线', mainList()]];
    var others = {};
    screens.forEach(function (s) {
      if (s.main != null) return;
      var g = s.group || '其他';
      (others[g] = others[g] || []).push(s);
    });
    Object.keys(others).forEach(function (g) { groups.push([g, others[g]]); });
    groups.forEach(function (g) {
      if (!g[1].length) return;
      var sec = el('div', 'fl-catsec', cat);
      el('div', 'fl-catg', sec).textContent = g[0];
      var lastG = null;
      g[1].forEach(function (s) {
        if (g[0].indexOf('主线') === 0 && (s.group || '') !== lastG) { lastG = s.group || ''; if (lastG) el('div', 'fl-catsub', sec).textContent = lastG; }
        var a = el('button', 'fl-catitem' + (s === cur ? ' cur' : ''), sec);
        a.textContent = (s.main != null ? '★ ' : '') + (s.alias ? s.alias + '　' : '') + (s.name || s.id) + (s.stale ? '　· stale' : '') + ((s.hotspots || []).length ? '' : '　· 没接热区');
        a.addEventListener('click', function () { cat.classList.remove('open'); if (s !== cur) go(s, { push: true }); });
      });
    });
  }
  function toggleCat() {
    if (cat.classList.toggle('open')) renderCat();
  }

  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tg = e.target;
    var k = e.key;
    if (EMBED && k === 'Tab' && tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) { if (tabMove(e.shiftKey ? -1 : 1)) e.preventDefault(); else tabExit(e.shiftKey); return; }
    if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    if (k === 'Escape' && (cat.classList.contains('open') || qpanel.classList.contains('open'))) {
      cat.classList.remove('open'); qpanel.classList.remove('open'); return;
    }
    if (cat.classList.contains('open') && k !== 'l' && k !== 'L') return;
    if (introRun && introRun.el === curEl && (k === 'ArrowRight' || k === 'Enter' || k === ' ')) { e.preventDefault(); introRun.finish(); return; }
    if (EMBED && k === 'Tab') { if (tabMove(e.shiftKey ? -1 : 1)) e.preventDefault(); else tabExit(e.shiftKey); return; }
    var ae = document.activeElement;
    if ((k === 'Enter' || k === ' ') && ae && ae.classList && (ae.classList.contains('fl-hot') || ae.classList.contains('fl-toc-row')) && ae.tabIndex === 0 && curEl && curEl.contains(ae)) { e.preventDefault(); ae.click(); return; }
    if (cur && (k === 'Enter' || k === 'Escape')) {
      var h = (cur.hotspots || []).filter(function (x) { return x.on === 'key' && x.key === k; })[0];
      if (h) { e.preventDefault(); return activate(h); }
    }
    if ((k === ' ' || k === 'Spacebar') && autos.length) { e.preventDefault(); autoPauseKey = !autoPauseKey; syncAuto(); return; }
    if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'PageUp' || k === 'PageDown' || (k === ' ' && EMBED)) { if (!busy) keyScroll(e, k); return; }
    if (k === 'ArrowRight') { e.preventDefault(); forward(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); back(); }
    else if (EMBED) return;
    else if (k === 'h' || k === 'H') document.body.classList.toggle('fl-showhot');
    else if (k === 'l' || k === 'L') toggleCat();
    else if (k === 'r' || k === 'R') restart();
  }

  function tabMove(dir) {
    if (!curEl) return false;
    var hs = tabList();
    if (!hs.length) return false;
    var i = hs.indexOf(document.activeElement);
    if (i >= 0 && (i + dir < 0 || i + dir >= hs.length)) return false;
    if (busy) return true;
    var n = i < 0 ? (dir > 0 ? hs[0] : hs[hs.length - 1]) : hs[i + dir];
    n.focus();
    return true;
  }
  function tabList() {
    var hs = (curEl._hots || []).filter(function (n) { return n.tabIndex === 0 && n.isConnected && n.getClientRects().length; });
    [].forEach.call(curEl.querySelectorAll('textarea, input, select, button, [contenteditable="true"]'), function (n) {
      if (n.tabIndex >= 0 && !n.disabled && hs.indexOf(n) < 0 && n.getClientRects().length && !(n.closest && n.closest('.fl-toc'))) hs.push(n);
    });
    var toc = curEl._toc && curEl._toc.rows ? curEl._toc.rows.filter(function (n) { return n.tabIndex === 0 && n.getClientRects().length; }) : [];
    return tabOrder(hs).concat(toc);
  }
  function tabExit(back) {
    var id = back ? 'fl-tabhead' : 'fl-tabtail';
    var g = document.getElementById(id);
    if (!g) { g = el('span', '', null); g.id = id; g.tabIndex = -1; g.setAttribute('aria-hidden', 'true'); g.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none'; }
    if (back) document.body.insertBefore(g, document.body.firstChild); else document.body.appendChild(g);
    g.tabIndex = 0;
    g.focus({ preventScroll: true });
    setTimeout(function () { g.tabIndex = -1; }, 0);
  }

  var focusAway = true;
  window.addEventListener('blur', function () { focusAway = true; });
  document.addEventListener('focusin', function (e) {
    var away = focusAway; focusAway = false;
    if (!away || !EMBED || !curEl) return;
    var t = e.target;
    try { if (!t || !t.matches(':focus-visible')) return; } catch (x) { return; }
    var L = tabList(); if (L.length < 2 || L.indexOf(t) < 0) return;
    var dom = L.slice().sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
    if (t === dom[dom.length - 1] && t !== L[L.length - 1]) L[L.length - 1].focus({ preventScroll: true });
    else if (t === dom[0] && t !== L[0]) L[0].focus({ preventScroll: true });
  }, true);

  function tabOrder(hs) {
    var m = hs.filter(function (d) { return d._hot && d._hot.main; })[0];
    function pos(d) { var x = 0, y = 0, n = d; while (n && n !== curEl && n.offsetParent !== undefined) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { top: y, left: x }; }
    var rest = hs.filter(function (d) { return d !== m; }).map(function (d, i) { return { d: d, r: pos(d), i: i }; });
    rest.sort(function (a, b) { return Math.abs(a.r.top - b.r.top) > 6 ? a.r.top - b.r.top : (a.r.left - b.r.left) || (a.i - b.i); });
    return (m ? [m] : []).concat(rest.map(function (x) { return x.d; }));
  }

  function first() { return (scene && mainList()[0]) || find(CFG.start) || mainList()[0] || screens[0]; }
  function restart(sc) {
    if (sc) scene = sc;
    Object.keys(STATE).forEach(function (k) { delete STATE[k]; });
    try { window.dispatchEvent(new CustomEvent('flow:restart')); } catch (x) {}
    stopHoverWatch();
    duoEnd(false);
    var f = first();
    if (!f) return Promise.resolve();
    hist = [];
    if (f === cur) { postStep(cur); return Promise.resolve(); }
    return goWhenIdle(f, {});
  }
  function switchScene(c) { if (c && (c !== scene || cur !== mainList(c)[0])) restart(c); }

  function post(msg) {
    if (!inFrame) return;
    try { window.parent.postMessage(msg, '*'); } catch (e) {}
  }
  function postStep(s) {
    if (!s) return;
    var m = mainList(), i = m.indexOf(s);
    post({ type: 'proto-step', app: APP, id: s.id, alias: s.alias || null, name: s.name || '',
      mainIndex: i >= 0 ? i + 1 : null, mainTotal: m.length,
      scene: scene ? String(scene.key) : null, sceneName: scene ? scene.name : null, mainEnd: isMainEnd(s) });
  }
  function findTarget(to) {
    var s = find(to);
    if (s) return s;
    var a = byAlias[String(to)];
    if (!a) return null;
    var inMain = a.filter(function (x) { return mainList().indexOf(x) >= 0; });
    if (inMain.length === 1) return inMain[0];
    var inAll = a.filter(function (x) { return x.main != null; });
    return inAll.length === 1 ? inAll[0] : null;
  }
  function goWhenIdle(tgt, o) {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function tryGo() {
        if (busy && Date.now() - t0 < 3000) return setTimeout(tryGo, 50);
        res(go(tgt, o));
      })();
    });
  }
  function onMessage(e) {
    if (e.source !== window.parent) return;
    var d = e.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'proto-go') {
      var t = findTarget(d.to);
      if (!t) { console.warn('[flow] proto-go 的目标认不出：' + d.to); post({ type: 'proto-error', app: APP, to: d.to, reason: 'not-found' }); return; }
      stopHoverWatch();
      if (t === cur) { postStep(cur); return; }
      goWhenIdle(t, { push: true, hot: { t: d.t || 'fade' } });
    } else if (d.type === 'proto-restart') {
      restart(sceneByKey(d.scene));
    } else if (d.type === 'proto-rig') onRig(d);
  }

  var duo = null, singleK = 1;

  var RIG = false, rig = null, rigGhost = null;
  function rigDev(s) { return !!(rig && s && s.shell === 'none'); }
  function rigTf(cx, cy, k) { return 'translate(' + (cx - window.innerWidth / 2) + 'px,' + (cy - window.innerHeight / 2) + 'px) translate(-50%,-50%) scale(' + k + ')'; }
  function rigPlace() {
    var shell = document.querySelector('.fl-shell'), sc = document.querySelector('.fl-scaler');
    var kp = rig.phone.h / shell.offsetHeight, tp = rigTf(rig.phone.cx, rig.phone.cy, kp);
    singleK = kp;
    if (rigGhost) rigGhost.style.transform = tp;
    if (rigDev(cur)) {
      var kd = rig.dev.w / 293.46;
      sc.style.transform = rigTf(rig.dev.x + rig.dev.w / 2 + 12.73 * kd, rig.dev.y + rig.dev.h / 2 + 12.73 * kd, kd);
    } else sc.style.transform = tp;
  }
  function rigStand(tgt, hot, prev, outEl) {
    var want = !(hot && hot.main) && rig.stand && tgt.alias ? find(rig.stand[tgt.alias]) : null;
    if (rigGhost && (!want || rigGhost._id === want.id)) return;
    var from = want || (prev && prev.shell !== 'none' ? prev : null), keep = from === prev ? outEl : null, tmp = null;
    if (!from) return;
    if (!keep) { tmp = keep = build(from); stage.insertBefore(tmp, stage.firstChild); }
    var old = rigGhost;
    rigGhost = duoGhost(from, keep); rigGhost._id = from.id;
    if (tmp) { runCleanup(tmp); tmp.remove(); }
    if (old) old.remove();
  }
  function rigCut() {
    var shell = document.querySelector('.fl-shell');
    shell.classList.add('fl-rigcut');
    requestAnimationFrame(function () { requestAnimationFrame(function () { shell.classList.remove('fl-rigcut'); }); });
  }
  function rigDrop(animate) {
    var g = rigGhost; rigGhost = null;
    if (!g) return;
    g.parentNode.appendChild(g);
    if (animate && !reduced) anim(g, [{ opacity: 1 }, { opacity: 0 }], MOTION.handoffIn, { easing: MOTION.replaceEase }).then(function () { g.remove(); });
    else g.remove();
  }
  function onRig(d) {
    if (!RIG) return;
    document.body.classList.remove('fl-rigwait');
    if (d.phone && d.dev && d.phone.h > 0 && d.dev.w > 0) {
      var first = !rig;
      rig = { phone: d.phone, dev: d.dev, stand: d.stand || {} };
      document.body.classList.add('fl-rig');
      if (first) { if (duo) duoEnd(false); rigCut(); document.body.style.background = ''; if (rigDev(cur)) rigStand(cur, null, null, null); }
    } else if (rig) {
      rig = null; document.body.classList.remove('fl-rig'); rigDrop(false);
      if (cur) { setShell(cur); if (curEl) shellBg(cur, curEl); }
    }
    layout();
  }
  var DUO_W = 1366, DUO_DEV = 1.3, DUO_GAP = 120;
  function duoOK() {
    if (DEV !== 'phone') return false;
    var pad = EMBED ? 16 : 32, w = window.innerWidth - pad, h = window.innerHeight - pad - (EMBED ? 0 : 34);
    return h > 0 && w / h >= 1.2;
  }
  function duoGeom() {
    var shell = document.querySelector('.fl-shell'), sw = shell.offsetWidth, sh = shell.offsetHeight;
    var pad = EMBED ? 16 : 32, aw = window.innerWidth - pad, ah = window.innerHeight - pad - (EMBED ? 0 : 34);
    var dw = 402 * DUO_DEV, W = sw + DUO_GAP + dw;
    var kc = Math.min(aw / W, ah / sh, 1.4);
    return { kc: kc, xp: (-W / 2 + sw / 2) * kc, xd: (W / 2 - dw / 2) * kc };
  }
  function duoTf(dx, k) { return 'translate(' + dx + 'px,0px) translate(-50%,-50%) scale(' + k + ')'; }
  function duoPlace() {
    var g = duoGeom(), sc = document.querySelector('.fl-scaler');
    sc.style.transform = duo.live === 'device' ? duoTf(g.xd, g.kc * DUO_DEV) : duoTf(g.xp, g.kc);
    if (duo.ghostP) duo.ghostP.style.transform = duoTf(g.xp, g.kc);
    if (duo.ghostD) duo.ghostD.style.transform = duoTf(g.xd, g.kc * DUO_DEV);
  }
  function duoGhost(from, keep) {
    var shell = document.querySelector('.fl-shell');
    var g = el('div', 'fl-scaler fl-duo-ghost', null);
    var c = shell.cloneNode(true);
    c.style.transition = 'none';
    [].forEach.call(c.querySelectorAll('.fl-stage > *'), function (n) {
      if (!n.classList.contains('fl-screen') || n.dataset.id !== keep.dataset.id) n.remove();
      else { n.style.opacity = ''; n.style.transform = ''; n.style.visibility = ''; n.classList.add('fl-clone'); }
    });
    c.classList.toggle('fl-noshell', from.shell === 'none');
    var st = from.shellStyle || {};
    c.classList.toggle('fl-fin-black', st.finish === 'black');
    if (st.bg) c.style.setProperty('--band', st.bg); else c.style.removeProperty('--band');
    g.appendChild(c);
    g.inert = true; g.setAttribute('aria-hidden', 'true');
    document.querySelector('.fl-root').appendChild(g);
    var cs = c.querySelector('.fl-screen'); if (cs) copyScroll(keep, cs);
    return g;
  }
  function duoBg() { if (duo) document.body.style.background = duo.bg; }
  function duoEnd(animate) {
    if (!duo) return Promise.resolve();
    var d = duo; duo = null;
    var sc = document.querySelector('.fl-scaler'), jobs = [];
    var to = 'translate(-50%,-50%) scale(' + singleK + ')', ez = { easing: MOTION.duoEase };
    [d.ghostP, d.ghostD].forEach(function (g) {
      if (!g) return;
      if (animate && !reduced) jobs.push(anim(g, [{ opacity: 1 }, { opacity: 0 }], MOTION.handoffOut, { easing: 'ease-out' }).then(function () { g.remove(); }));
      else g.remove();
    });
    if (animate && !reduced) {
      var from = sc.style.transform;
      sc.style.transform = to;
      jobs.push(anim(sc, [{ transform: from }, { transform: to }], MOTION.duo, ez).then(function () { sc.getAnimations().forEach(function (a) { a.cancel(); }); }));
    } else sc.style.transform = to;
    if (cur) { setShell(cur); if (curEl) shellBg(cur, curEl); }
    return Promise.all(jobs);
  }
  function duoTrans(c) {
    var D = c.hot.duo || {}, step = D.step || 'in';
    if (c.reverse || !duoOK() || (step === 'back' && !duo)) {
      var end = duoEnd(true);
      return Promise.all([end, T.handoff(c)]);
    }
    var sc = document.querySelector('.fl-scaler'), shell = sc.querySelector('.fl-shell');
    var g = duoGeom(), ez = { easing: MOTION.duoEase }, jobs = [];
    shell.style.transition = 'none'; void shell.offsetWidth;
    if (step === 'in') {
      var set = {};
      [].concat(D.screens || []).forEach(function (k) { var x = find(k); if (x) set[x.id] = 1; });
      set[c.from.id] = 1; set[c.to.id] = 1;
      var gp = duoGhost(c.from, c.outEl);
      var from0 = 'translate(-50%,-50%) scale(' + singleK + ')';
      if (duo && duo.ghostD) duo.ghostD.remove();
      duo = { set: set, live: 'device', ghostP: gp, ghostD: null, bg: D.bg || '#EDEAE6' };
      duoBg();
      c.outEl.style.opacity = 0;
      c.inEl.style.opacity = 0;
      duoPlace();
      var to0 = gp.style.transform;
      jobs.push(anim(gp, [{ transform: from0 }, { transform: to0 }], MOTION.duo, ez).then(function () { gp.getAnimations().forEach(function (a) { a.cancel(); }); }));
      jobs.push(anim(c.inEl, [{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], MOTION.handoffIn, { delay: MOTION.duo * 0.5, easing: MOTION.panelEase }));
    } else {
      var gd = duoGhost(c.from, c.outEl);
      var gp2 = duo.ghostP;
      duo.ghostD = gd; duo.ghostP = null; duo.live = 'phone';
      duoBg();
      c.outEl.style.opacity = 0;
      duoPlace();
      if (gp2) {
        gp2.parentNode.appendChild(gp2);
        jobs.push(anim(gp2, [{ opacity: 1 }, { opacity: 0 }], MOTION.handoffIn, { easing: MOTION.replaceEase }).then(function () { gp2.remove(); }));
      } else jobs.push(anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], MOTION.handoffIn));
    }
    return Promise.all(jobs).then(function () { shell.style.transition = ''; });
  }

  function layout() {
    var shell = document.querySelector('.fl-shell');
    var sw = shell.offsetWidth, sh = shell.offsetHeight;
    var pad = EMBED ? (DEV === 'phone' ? 16 : 0) : 32;
    var aw = window.innerWidth - pad, ah = window.innerHeight - pad - (EMBED ? 0 : 34);
    var k = Math.min(aw / sw, ah / sh);
    if (DEV === 'phone') k = Math.min(k, 1.4);
    var sc = document.querySelector('.fl-scaler');
    if (rig) { rigPlace(); return; }
    singleK = k;
    if (duo && !duoOK()) duoEnd(false);
    if (duo) duoPlace(); else sc.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
    placeRestart();
    if (curEl && curEl._toc && curEl._toc.rescale) curEl._toc.rescale();
  }
  function placeRestart() {
    if (!restartBtn || DEV !== 'mac') return;
    var st = stage.getBoundingClientRect(), k = st.width / VW;
    restartBtn.style.left = (st.left + st.width / 2) + 'px';
    restartBtn.style.top = (st.top + 8 * k) + 'px';
    restartBtn.style.transform = 'translateX(-50%) scale(' + k + ')';
  }
  function restartRect() {
    if (!restartBtn) return null;
    var r = clientToStage(restartBtn.getBoundingClientRect());
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h) };
  }
  function wakeRestart() {
    if (!restartBtn) return;
    restartBtn.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { restartBtn.classList.add('idle'); }, 2000);
  }

  function boot() {
    var broken = register();
    document.body.classList.add('fl-dev-' + DEV);
    if (EMBED) { document.body.classList.add('fl-embed'); document.documentElement.classList.add('fl-embed'); }
    scene = SCENES ? (sceneByKey(QS.get('scene')) || SCENES[0]) : null;
    if (SCENES && QS.get('scene') && !sceneByKey(QS.get('scene'))) console.warn('[flow] 网址里的场景认不出：' + QS.get('scene'));
    window.addEventListener('message', onMessage);
    RIG = EMBED && DEV === 'phone' && QS.get('rig') === '1';
    if (RIG) { document.body.classList.add('fl-rigwait'); setTimeout(function () { document.body.classList.remove('fl-rigwait'); }, 1500); post({ type: 'proto-rig-ready', app: APP }); }
    var root = el('div', 'fl-root', document.body);
    var scaler = el('div', 'fl-scaler', root);
    var shell = el('div', 'fl-shell fl-' + DEV, scaler);
    stage = el('div', 'fl-stage', shell);
    stage.style.width = VW + 'px'; stage.style.height = VH + 'px';
    if (DEV === 'phone') {
      ['act', 'volup', 'voldn', 'power', 'cam'].forEach(function (n) { el('i', 'fl-pbtn fl-pbtn-' + n, shell); });
      if (CFG.island !== false) el('i', 'fl-island', shell);
      if (QS.get('shellFront') === 'silver') shell.classList.add('fl-front-silver');
    }
    stage.addEventListener('click', missFlash);
    bar = el('div', 'fl-bar', document.body);
    var prevB = el('button', 'fl-arrow fl-prevb', bar); prevB.textContent = '‹ 上一步'; prevB.title = '后退（← 键同）';
    var nextB = el('button', 'fl-arrow fl-nextb', bar); nextB.textContent = '下一步 ›'; nextB.title = '沿主线前进（→ 键同）';
    if (SCENES) {
      var scw = el('span', 'fl-scenes', bar);
      SCENES.forEach(function (c) {
        var b = el('button', 'fl-scenebtn', scw);
        b.textContent = c.name; b.dataset.key = String(c.key); b.title = '去' + c.name + '的第一屏';
        b.addEventListener('click', function () { switchScene(c); });
      });
    }
    el('span', 'fl-group', bar);
    el('span', 'fl-name', bar);
    var noEntry = el('span', 'fl-noentry', bar); noEntry.style.display = 'none';
    noEntry.textContent = '这一屏的画面里没有去下一步的入口 · 点 下一步 ›';
    var endT = el('span', 'fl-end', bar); endT.style.display = 'none';
    endT.textContent = '主线到这里结束';
    var autoT = el('span', 'fl-auto', bar); autoT.style.display = 'none';
    var qb = el('button', 'fl-qbtn', bar); qb.textContent = '题';
    var nx = el('button', 'fl-next', bar); nx.style.display = 'none'; nx.title = '点一下滚到下一步的位置';
    nx.addEventListener('click', revealNext);
    var hint = el('span', 'fl-hint', bar); hint.textContent = 'H 热区　L 目录　R 回第一屏';
    prevB.addEventListener('click', back);
    nextB.addEventListener('click', forward);
    qb.addEventListener('click', toggleQ);
    cat = el('div', 'fl-cat', document.body);
    qpanel = el('div', 'fl-qpanel', document.body);
    [bar, qpanel].forEach(function (x) {
      x.addEventListener('mouseenter', function () { autoPauseHover = true; syncAuto(); });
      x.addEventListener('mouseleave', function () { autoPauseHover = bar.matches(':hover') || (qpanel.classList.contains('open') && qpanel.matches(':hover')); syncAuto(); });
    });
    if (EMBED && QS.get('restart') !== '0') {
      var rs = el('button', 'fl-restart' + (DEV === 'mac' ? ' fl-restart-top' : ''), document.body);
      rs.textContent = '↺ Restart'; rs.title = '回到第一屏';
      rs.tabIndex = -1;
      rs.addEventListener('click', function () { rs.blur(); restart(); });
      rs.addEventListener('mousedown', function (e) { e.preventDefault(); });
      restartBtn = rs;
      document.addEventListener('mousemove', wakeRestart, { passive: true });
      wakeRestart();
    }
    stage.addEventListener('pointerdown', function (e) { if (introRun && introRun.el === curEl) e.stopPropagation(); }, true);
    stage.addEventListener('click', function (e) {
      if (introRun && introRun.el === curEl) { e.stopPropagation(); e.preventDefault(); introRun.finish(); }
    }, true);
    window.addEventListener('resize', layout);
    document.addEventListener('keydown', onKey);
    layout();
    if (!screens.length) { console.warn('[flow] 清单里没有屏（FLOW_SEG_FILES 是空的？）'); return; }
    var q = QS.get('s') || (location.hash ? location.hash.slice(1) : '');
    var s0 = q ? find(q) : null;
    if (q && !s0) console.warn('[flow] 网址里的屏认不出（不存在或屏号重名）：' + q);
    go(s0 || first(), {});
    if (EMBED) setTimeout(firstShown, 0);
    if (broken) console.warn('[flow] 共 ' + broken + ' 个热区的目标屏不存在，按 H 看红色的那几个');
  }

  function firstShown() {
    var done = false, imgs = [].slice.call(stage.querySelectorAll('img'));
    function on() { if (done) return; done = true; document.documentElement.classList.remove('fl-first'); post({ type: 'proto-shown', app: APP }); }
    Promise.all(imgs.map(function (m) {
      return m.complete ? 0 : new Promise(function (r) { m.addEventListener('load', r, { once: true }); m.addEventListener('error', r, { once: true }); });
    })).then(function () { return Promise.all(imgs.map(function (m) { return m.decode ? m.decode().catch(function () {}) : 0; })); }).then(on);
    setTimeout(on, 8000);
  }

  window.FLOW = { go: function (k, opts) { return go(k, { push: true, hot: opts || null }); }, back: back, forward: forward, current: function () { return cur; }, wake: wake, warm: warm, busy: function () { return busy; }, screens: screens, MOTION: MOTION, find: find,
    mainList: function (key) { return mainList(sceneByKey(key)); }, scene: function () { return scene; }, scenes: SCENES, restart: function (key) { return restart(sceneByKey(key)); }, embed: EMBED, app: APP,
    kit: KIT, state: STATE, KINDS: KINDS,
    nextHot: function () { return nextHot(); }, introOn: function () { return !!introRun; },
    nextMain: function () { if (!cur || !curEl) return null; for (var i = 0; i < curEl._hots.length; i++) { var h = curEl._hots[i]._hot, on = h.on || 'click'; if (h.main && h.x != null && (on === 'click' || on === 'hover')) return curEl._hots[i]; } return null; },
    nextAuto: function () { return !!(cur && (cur.hotspots || []).some(function (h) { return h.on === 'timer' && h.to != null; })); },
    debug: {
      hots: function () {
        if (!curEl) return [];
        var sr = stage.getBoundingClientRect();
        return curEl._hots.map(function (d) {
          var h = d._hot, r = d.getBoundingClientRect(), s = clientToStage(r);
          var v = { l: Math.max(r.left, sr.left), t: Math.max(r.top, sr.top), r: Math.min(r.right, sr.right), b: Math.min(r.bottom, sr.bottom) };
          var rv = d.closest('.fl-region');
          if (rv) { var q = rv.getBoundingClientRect(); v = { l: Math.max(v.l, q.left), t: Math.max(v.t, q.top), r: Math.min(v.r, q.right), b: Math.min(v.b, q.bottom) }; }
          var vis = v.r - v.l > 0.5 && v.b - v.t > 0.5 ? clientToStage({ left: v.l, top: v.t, width: v.r - v.l, height: v.b - v.t }) : null;
          return { x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h),
            page: { x: r.left, y: r.top, w: r.width, h: r.height },
            vis: vis ? { x: Math.round(vis.x), y: Math.round(vis.y), w: Math.round(vis.w), h: Math.round(vis.h), page: { x: v.l, y: v.t, w: v.r - v.l, h: v.b - v.t } } : null,
            hasFx: !!d._fx, press: !!h.press,
            kind: h.kind || null, tip: h.tip ? (typeof h.tip === 'string' ? h.tip : h.tip.text) : null, to: h.to == null ? null : String(h.to),
            on: h.on || 'click', main: !!h.main, inert: d.classList.contains('fl-inert'), big: bigHot(h, cur), common: !!h.common,
            label: h.label || '', region: h.in || null, cursor: getComputedStyle(d).cursor };
        });
      },
      finishIntro: function () { var had = !!introRun; if (introRun) introRun.finish(); runFinishers(curEl); return had; },
      introRunning: function () { return !!introRun; },
      flashes: function () { return document.querySelectorAll('.fl-flash, .fl-miss').length; },
      autos: function () { return autos.length; },
      hotAt: function (x, y) { var e = document.elementFromPoint(x, y), d = e && e.closest && e.closest('.fl-hot'); return d && curEl ? curEl._hots.indexOf(d) : -1; },
      pauseAutos: function () { autoPauseKey = true; syncAuto(); return autos.length; },
      restartRect: restartRect,
      liveRects: function () {
        return [].map.call(document.querySelectorAll('.fl-caret, .fl-spin, .fl-tip, .fl-gtext'), function (n) { var s = clientToStage(n.getBoundingClientRect()); return { x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h) }; });
      },
      baseOnly: BASEONLY
    } };

  function start() { loadSegments(boot); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
