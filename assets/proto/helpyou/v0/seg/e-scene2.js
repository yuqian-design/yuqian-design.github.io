(function () {
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function keepScroll(c) {
    if (c.restored) return;
    var a = c.outEl && c.outEl.querySelectorAll('.fl-region'), b = c.inEl && c.inEl.querySelectorAll('.fl-region');
    if (!a || !b || a.length !== b.length) return;
    for (var i = 0; i < a.length; i++) { b[i].scrollTop = a[i].scrollTop; }
  }
  function keepFade(ms) {
    return function (c) {
      keepScroll(c);
      var top = c.reverse ? c.outEl : c.inEl;
      return c.anim(top, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], ms || c.MOTION.fade);
    };
  }
  function slide(d, toScroll) {
    return function (c) {
      if (toScroll != null && !c.reverse) { var v = c.inEl._regions && c.inEl._regions.doc; if (v) v.view.scrollTop = toScroll; }
      else keepScroll(c);
      var top = c.reverse ? c.outEl : c.inEl;
      var dir = { direction: c.reverse ? 'reverse' : 'normal' };
      var reg = top.querySelector('.fl-region');
      var jobs = [c.anim(top, [{ opacity: 0 }, { opacity: 1 }], c.MOTION.fade, dir)];
      if (reg) jobs.push(c.anim(reg.firstChild, [{ transform: 'translateX(' + (40 * d) + 'px)' }, { transform: 'none' }], c.MOTION.morph, dir));
      return Promise.all(jobs);
    };
  }
  function holdReduced(ctx, ms) { return ctx.reduced ? new Promise(function (r) { setTimeout(r, ms); }) : null; }
  function css(e, o) { for (var k in o) e.style[k] = o[k]; return e; }
  function mk(tag, parent, st, txt) { var e = document.createElement(tag); if (st) css(e, st); if (txt != null) e.textContent = txt; if (parent) parent.appendChild(e); return e; }
  function hotByLabel(el, label) { var hs = el._hots || []; for (var i = 0; i < hs.length; i++) if (hs[i]._hot && hs[i]._hot.label === label) return hs[i]; return null; }
  function content(el) { return el.querySelector('.fl-content') || el; }
  var FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif';
  function fadeIn(M, e, ms, shift, delay) {
    return e.animate([{ opacity: 0, transform: 'translateY(' + (shift || 0) + 'px)' }, { opacity: 1, transform: 'none' }],
      { duration: REDUCED ? M.reducedFade : ms, delay: REDUCED ? 0 : (delay || 0), easing: M.listEase, fill: 'both' }).finished.catch(function () {});
  }
  function fadeOut(M, e, ms, delay) {
    return e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REDUCED ? M.reducedFade : ms, delay: REDUCED ? 0 : (delay || 0), easing: M.replaceEase, fill: 'both' }).finished.catch(function () {});
  }

  var PLAY0 = 1 * 3600 + 19 * 60 + 24;
  function hms(s) { var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function livePlaying(ctx) {
    var K = ctx.kit, st = ctx.state, el = ctx.el;
    try { d88(ctx); } catch (x) { console.error('[e-scene2] D88 出错', x); }
    try { reviewedCard(ctx); } catch (x) { console.error('[e-scene2] D216 出错', x); }
    if (!st.hdPlayStart) st.hdPlayStart = Date.now();
    var R = { x: 1044, y: 283, w: 45, h: 14, in: 'doc' };
    K.patch(el, R, { from: { x: 1093, y: 290 } });
    R = { x: 1042, y: 285, w: 45, h: 14, in: 'doc' };
    var cur = function () { return PLAY0 + Math.floor((Date.now() - st.hdPlayStart) / 1000); };
    var t = K.text(el, R, hms(cur()), { in: 'doc', font: 'Inter, ' + FONT, size: 11.5, weight: 300, color: '#FAF9F5', align: 'right', lineHeight: 14 });
    var PX = (834 - 505) / PLAY0;
    var bg = K.patch(el, { x: 831, y: 308, w: 5, h: 20, in: 'doc' }, { in: 'doc', from: { x: 832, y: 310 } });
    var bar = K.patch(el, { x: 831, y: 317, w: 5, h: 6, in: 'doc' }, { in: 'doc', from: { x: 829, y: 320 } });
    var head = K.crop(el, { in: 'doc', rect: { x: 831, y: 308, w: 5, h: 20 } });
    var bh = null; [].forEach.call(el.querySelectorAll('.fl-hot'), function (d) { var h = d._hot; if (h && h.kind === 'badge' && /· 1:19:24$/.test((h.tip && (h.tip.text || h.tip)) || '')) bh = d; });
    if (bh && bh.parentNode === head.parentNode) [bg, bar, head].forEach(function (n) { bh.parentNode.insertBefore(n, bh); });
    function moveHead(sec) { head.style.transform = 'translateX(' + ((sec - PLAY0) * PX).toFixed(2) + 'px)'; }
    if (ctx.reduced) { t.firstChild.textContent = hms(PLAY0); bg.remove(); bar.remove(); head.remove(); return; }
    moveHead(cur());
    var iv = setInterval(function () {
      if (!el.isConnected) { clearInterval(iv); return; }
      var c = cur();
      t.firstChild.textContent = hms(c);
      moveHead(c);
    }, 250);
  }

  var REV_IDS = {}; ['40000772:192443', '40000772:168555', 'h10-second', 'h10-dismissed', 'h10-end', '40000773:283966', '40000773:286756', '40000773:289612', '40000773:292438'].forEach(function (k) { REV_IDS[k] = 1; });
  var REV_BODY = 'Your notes ask whether the $2,500 threshold applies to a full replacement.';
  function reviewedCard(ctx) {
    var el = ctx.el, K = ctx.kit, st = ctx.state, M = ctx.MOTION;
    if (!REV_IDS[ctx.screen && ctx.screen.id] || el._rev) return;
    var btn = hotByLabel(el, 'Mark reviewed（D216 乙：卡收起、计数 +1）');
    if (!btn) return;
    var side = el._regions && el._regions.side; if (!side) return;
    var host = side.el, OX = 1128, OY = 92, built = null, on = false;
    function put(n, wrap, wx, wy) { n.style.left = (parseFloat(n.style.left) - (wx - OX)) + 'px'; n.style.top = (parseFloat(n.style.top) - (wy - OY)) + 'px'; wrap.appendChild(n); return n; }
    function build() {
      if (built) return built;
      var b = {};
      K.patch(el, { x: 1225, y: 112, w: 12, h: 15, in: 'side' }, { in: 'side', from: { x: 1229, y: 112 } });
      b.badge = K.text(el, { x: 1224, y: 112.5, w: 14, h: 16, in: 'side' }, '3', { in: 'side', size: 12, weight: 510, color: '#5C54B7', align: 'center', lineHeight: 16 });
      K.patch(el, { x: 1247, y: 111, w: 92, h: 17, in: 'side' }, { in: 'side', from: { x: 1244, y: 120 } });
      b.count = K.text(el, { x: 1248, y: 112.5, w: 120, h: 16, in: 'side' }, '0 of 3 reviewed', { in: 'side', size: 12, weight: 400, color: '#31312F', lineHeight: 16, letterSpacing: 0.15 });
      b.badge.style.webkitFontSmoothing = b.count.style.webkitFontSmoothing = 'antialiased';
      var W = { x: 1129, y: 145, w: 371, h: 837 };
      var wrap = b.wrap = K.cover(el, { x: W.x, y: W.y, w: W.w, h: W.h, in: 'side' }, '#FFFFFF');
      wrap.style.overflow = 'hidden'; wrap.style.display = 'none';
      b.full = put(K.crop(el, { in: 'side', rect: { x: 1140, y: 145, w: 348, h: 578 } }), wrap, W.x, W.y);
      var cc = b.cc = document.createElement('div'); cc.style.cssText = 'position:absolute;left:0;top:0;width:' + W.w + 'px;height:' + W.h + 'px';
      wrap.appendChild(cc);
      put(K.crop(el, { in: 'side', rect: { x: 1140, y: 726, w: 348, h: 96 }, at: { x: 1140, y: 146 } }), cc, W.x, W.y);
      put(K.patch(el, { x: 1159, y: 161, w: 135, h: 16, in: 'side' }, { in: 'side', from: { x: 1300, y: 760 } }), cc, W.x, W.y);
      put(K.patch(el, { x: 1439, y: 161, w: 10, h: 14, in: 'side' }, { in: 'side', from: { x: 1420, y: 748 } }), cc, W.x, W.y);
      put(K.patch(el, { x: 1159, y: 184, w: 310, h: 41, in: 'side' }, { in: 'side', from: { x: 1300, y: 760 } }), cc, W.x, W.y);
      put(K.crop(el, { in: 'side', rect: { x: 1159, y: 164, w: 150, h: 18 }, at: { x: 1159, y: 159.5 } }), cc, W.x, W.y);
      var bt = K.text(el, { x: 1160, y: 182, w: 300, h: 42, in: 'side' }, REV_BODY, { in: 'side', size: 14, weight: 400, color: '#272725', lineHeight: 21, wrap: true });
      bt.style.webkitFontSmoothing = 'antialiased';
      put(bt, cc, W.x, W.y);
      var rc = K.crop(el, { in: 'side', rect: { x: 1140, y: 726, w: 348, h: 196 }, at: { x: 1140, y: 246 } });
      rc._x = parseFloat(rc.style.left); rc._y = parseFloat(rc.style.top);
      d88Card(K, el, 762 - 480, rc);
      b.rest = put(rc, wrap, W.x, W.y);
      var hit = b.hit = document.createElement('div');
      hit.style.cssText = 'position:absolute;left:' + (1143 - W.x) + 'px;top:' + (148 - W.y) + 'px;width:342px;height:90px;border-radius:12px;cursor:pointer;pointer-events:auto;' +
        'mix-blend-mode:multiply;transition:background ' + M.hoverSlow + 'ms ' + M.hoverEase;
      hit.addEventListener('mouseenter', function () { hit.style.background = 'rgba(28,25,23,.06)'; });
      hit.addEventListener('mouseleave', function () { hit.style.background = ''; });
      hit.addEventListener('click', function () { if (on) toggle(false, true); });
      wrap.appendChild(hit);
      built = b; return b;
    }
    function setBtns(enabled) {
      (el._hots || []).forEach(function (d) { var h = d._hot; if (h && h.in === 'side' && h.y === 670) { d.style.pointerEvents = enabled ? '' : 'none'; if (d.tabIndex >= 0 || d._tab) { d._tab = 1; d.tabIndex = enabled ? 0 : -1; } } });
    }
    function toggle(v, animate) {
      var b = build(), R = ctx.reduced || !animate;
      on = v; st.hd10Reviewed = v;
      setBtns(!v);
      b.badge.set(v ? '2' : '3', R ? { fade: 0 } : { seq: true });
      b.count.set(v ? '1 of 3 reviewed' : '0 of 3 reviewed', R ? { fade: 0 } : { seq: true });
      var wrap = b.wrap;
      b.full.style.transformOrigin = '0 0';
      if (R) {
        wrap.style.display = v ? '' : 'none';
        b.full.style.opacity = 0; b.cc.style.opacity = 1; b.rest.style.transform = 'none';
        return;
      }
      wrap.style.display = '';
      var E = M.panelEase, T = M.collapse;
      if (v) {
        b.full.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scaleY(' + (96 / 578).toFixed(3) + ')' }], { duration: T, easing: E, fill: 'forwards' });
        b.cc.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.replaceIn, delay: 120, easing: M.replaceEase, fill: 'both' });
        b.rest.animate([{ transform: 'translateY(480px)' }, { transform: 'none' }], { duration: T, easing: E, fill: 'both' });
      } else {
        b.cc.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.replaceOut, easing: M.replaceEase, fill: 'forwards' });
        b.full.animate([{ opacity: 0, transform: 'scaleY(' + (96 / 578).toFixed(3) + ')' }, { opacity: 1, transform: 'none' }], { duration: T, easing: E, fill: 'forwards' });
        var a = b.rest.animate([{ transform: 'none' }, { transform: 'translateY(480px)' }], { duration: T, easing: E, fill: 'forwards' });
        a.finished.then(function () { if (!on) { wrap.style.display = 'none'; b.full.getAnimations().forEach(function (x) { x.cancel(); }); b.cc.getAnimations().forEach(function (x) { x.cancel(); }); a.cancel(); } }).catch(function () {});
      }
    }
    btn.addEventListener('click', function () { if (!on && !FLOW.busy()) toggle(true, true); });
    el._rev = 1;
    if (st.hd10Reviewed) toggle(true, false);
  }

  var D88 = {
    line1: 'He said he hadn’t seen her texts, but her July 2 text to his phone shows',
    card: 'Larkin said he hadn’t seen her texts; Exhibit 7 shows he read her July 2 text that day.',
    ev: 'At 1:19:08 Larkin says he hasn’t seen the texts.', evT: '1:19:08',
    ls: 0.3, dy: 0
  };
  window.HY_D88 = D88;
  var D88_Y = { '40000773:295235': 1165, '40000773:298068': 1225 };
  var D88_CARD = { '40000773:295235': 309, '40000773:298068': 309 };
  var D88_SKIP = { '40000776:527985': 1 };
  function d88Card(K, el, y, parent) {
    var big = y < 400 && !parent;
    var pa = K.patch(el, { x: 1158, y: y - 1, w: 316, h: 44, in: 'side' }, { in: 'side', from: { x: 1300, y: y - 14 } });
    var t = K.text(el, { x: 1160, y: y - 0.5, w: 304, h: 44, in: 'side' }, D88.card, { in: 'side', size: 14, weight: big ? 510 : 400, color: big ? '#4A4845' : '#272725', lineHeight: 21, wrap: true });
    t.style.webkitFontSmoothing = 'antialiased';
    if (parent) [pa, t].forEach(function (n) { n.style.left = (parseFloat(n.style.left) - parent._x) + 'px'; n.style.top = (parseFloat(n.style.top) - parent._y) + 'px'; parent.appendChild(n); });
    return t;
  }
  window.HY_D88_CARD = d88Card;
  function d88(ctx) {
    var K = ctx.kit, el = ctx.el, id = ctx.screen && ctx.screen.id;
    if (D88_SKIP[id] || el._d88) return; el._d88 = 1;
    var y = D88_Y[id] || 1043;
    var pt = K.patch(el, { x: 474, y: y + 2, w: 560, h: 22, in: 'doc' }, { in: 'doc', from: { x: 1040, y: y + 12 } });
    var t = K.text(el, { x: 476, y: y + D88.dy, w: 600, h: 24, in: 'doc' }, D88.line1, { in: 'doc', size: 16, weight: 400, color: '#2D2C28', lineHeight: 24, letterSpacing: D88.ls });
    t.style.webkitFontSmoothing = 'antialiased';
    var mL = ctx.layers && (ctx.layers.menu || ctx.layers.ev);
    if (mL && mL.parentNode && mL.parentNode === t.parentNode) { mL.parentNode.insertBefore(pt, mL); mL.parentNode.insertBefore(t, mL); }
    var side = el._regions && el._regions.side;
    if (side) d88Card(K, el, D88_CARD[id] || 762);
    if (id === ID10E && ctx.layers && ctx.layers.ev) {
      var L0 = ctx.layers.ev, OX = 726, OY = 747;
      var L = document.createElement('div');
      L.style.cssText = 'position:absolute;pointer-events:none;left:' + L0.style.left + ';top:' + L0.style.top + ';width:' + L0.style.width + ';height:' + L0.style.height;
      L0.parentNode.insertBefore(L, L0.nextSibling);
      (function sync() { if (!el.isConnected) return; var cs = getComputedStyle(L0); L.style.opacity = cs.opacity; L.style.transform = cs.transform === 'none' ? '' : cs.transform; requestAnimationFrame(sync); })();
      [[K.cover(el, { x: 753, y: 975, w: 330, h: 15, in: 'doc' }, '#FFFFFF'), 0],
       [K.text(el, { x: 755, y: 974, w: 330, h: 16, in: 'doc' }, D88.ev, { in: 'doc', size: 12, weight: 400, color: '#2B2926', lineHeight: 16 }), 1],
       [K.cover(el, { x: 775, y: 1002, w: 42, h: 16, in: 'doc' }, '#141413'), 0],
       [K.text(el, { x: 776, y: 1003.5, w: 42, h: 16, in: 'doc' }, D88.evT, { in: 'doc', size: 11, weight: 400, color: '#FFFFFF', lineHeight: 16 }), 2]
      ].forEach(function (a) { var n = a[0]; if (a[1] === 1) n.style.webkitFontSmoothing = 'antialiased';
        n.style.left = (parseFloat(n.style.left) - (OX - 442)) + 'px'; n.style.top = (parseFloat(n.style.top) - (OY - 92)) + 'px'; L.appendChild(n); });
    }
  }

  var S2a = '场景二 · 1 补材料之前到整理中', S2b = '场景二 · 2 还原现场文档';
  var ID09B = '40000776:530285', ID09C = '40000772:278848', ID09D = '40000772:268186', ID09E = '40000772:261992', ID10A = '40000772:192443';
  var ID10 = '40000772:168555', ID10_2 = 'h10-second', ID10_3 = 'h10-end', ID10_DIS = 'h10-dismissed', ID10_ADDED = '40000817:422670';
  var ID10B = '40000773:283966', ID10C = '40000773:286756', ID10D = '40000772:221220', ID10E = '40000773:289612', ID10F = '40000773:292438';

  var DOC10 = 'img/40000772-168593.webp';
  var CORNER4 = { node: '40000772:171016', in: 'doc', x: 1066, y: 1043, w: 26, h: 26 };
  var CITES = [
    [1082, 454, 1], [1082, 585, 1], [1061, 716, 1], [1082, 716, 2], [1082, 804, 2], [1070, 935, 1], [1070, 1109, 1], [1082, 1228, 1], [1082, 1290, 5], [1082, 1352, 6]
  ];
  var CITE_TIP = { 1: '1 · Recording', 2: '2 · Lease – 18 Dover Ln.pdf · §9.2', 5: '5 · Exhibit 12 – compressor invoice.pdf', 6: '6 · Move-out checklist.pdf' };
  var MARKS = [
    [675, 316, 'Lease – 18 Dover Ln.pdf · 0:41:30'], [701, 316, 'Handwritten note · 0:47:52'], [833, 316, 'Exhibit 7 – text messages.pdf · 1:19:24'],
    [945, 316, 'Exhibit 12 – compressor invoice.pdf · 1:46:15 · placed by AI'], [1015, 316, 'Move-out checklist.pdf · 2:03:12 · placed by AI']
  ];
  var CHIPS = [
    [947, 409, 148, '0:00:00 – 0:14:00'], [949, 540, 146, '0:14:00 – 0:41:00'], [952, 671, 143, '0:41:00 – 1:12:00'], [940, 888, 143, '1:12:00 – 1:46:00', true], [947, 1183, 148, '1:46:00 – 2:08:00']
  ];
  var NEWTAGS = [[506, 829, 'Lease – 18 Dover Ln.pdf'], [642, 1072, 'Exhibit 7 – text messages.pdf'], [548, 1315, 'Exhibit 12 – compressor invoice.pdf'], [550, 1377, 'Move-out checklist.pdf']];
  var ADDED = { in: 'doc', x: 444, y: 204, w: 252, h: 28 };

  function docHots(o) {
    o = o || {};
    var hs = [];
    hs.push({ node: 'I40000772:168597;40000247:65374', in: 'doc', x: 1046, y: 122, w: 28, h: 24, tip: 'Version 2 of 2 · with your files' });
    if (!o.noNext) hs.push({ node: 'I40000772:168597;40000247:65376', in: 'doc', x: 1076, y: 122, w: 24, h: 24, kind: 'icon', tip: 'This is the latest version' });
    hs.push({ node: '40000772:168620', in: 'doc', x: 792, y: 206, w: 80, h: 24, tip: 'Re-organized with your 6 files' });
    MARKS.forEach(function (m) { hs.push({ in: 'doc', x: m[0] - 6, y: m[1] - 6, w: 19, h: 20, kind: 'badge', radius: 6, tip: m[2] }); });
    hs.push({ node: '40000776:508271', in: 'doc', x: 597, y: 310, w: 23, h: 20, kind: 'badge', radius: 6, tip: '0:22:30 – 0:27:10 · not in the summary' });
    CHIPS.forEach(function (c) { hs.push({ in: 'doc', x: c[0], y: c[1], w: c[2], h: 26, kind: 'pill', radius: 'half', tip: c[4] ? 'Pause' : 'Play ' + c[3] }); });
    if (!o.noCites) CITES.forEach(function (c) { hs.push({ in: 'doc', x: c[0] - 2, y: c[1] - 2, w: 22, h: 22, kind: 'badge', radius: 'half', fxInset: 2, tip: CITE_TIP[c[2]] }); });
    if (o.newTags) NEWTAGS.forEach(function (t) { hs.push({ in: 'doc', x: t[0], y: t[1], w: 38, h: 20, kind: 'badge', radius: 6, tip: 'Added from ' + t[2] }); });
    if (o.avoid) { var A = o.avoid; hs = hs.filter(function (h) { return h.x + h.w <= A.x || h.x >= A.x + A.w || h.y + h.h <= A.y || h.y >= A.y + A.h; }); }
    return hs;
  }
  function sideHots(y) {
    y = y || 670;
    return [
      y === 670 ? { in: 'side', x: 1160, y: y, w: 120, h: 32, kind: 'primary-dark', radius: 'half', fn: function () {}, label: 'Mark reviewed（D216 乙：卡收起、计数 +1）' }
        : { in: 'side', x: 1160, y: y, w: 120, h: 32, tip: 'Mark this analysis as checked', label: 'Mark reviewed（只给提示）' },
      { in: 'side', x: 1288, y: y, w: 50, h: 32, tip: 'Edit this analysis', label: 'Edit（只给提示）' },
      { in: 'side', x: 1347, y: y, w: 74, h: 32, tip: 'Dismiss', label: 'Dismiss（只给提示）' }
    ];
  }

  function tagSwap(c) {
    var top = c.reverse ? c.outEl : c.inEl;
    var M = c.MOTION;
    if (c.reverse) {
      var jobsR = NEWTAGS.map(function (t, i) {
        var d = c.kit.crop(c.outEl, { in: 'doc', src: DOC10, rect: { x: t[0] - 442, y: t[1] - 92, w: 66, h: 20 }, at: { x: t[0], y: t[1] } });
        d.style.opacity = 0;
        return fadeIn(M, d, M.replace, 0, i * M.listGap);
      });
      return Promise.all(jobsR);
    }
    var jobs = NEWTAGS.map(function (t, i) {
      var d = c.kit.crop(top, { in: 'doc', src: DOC10, rect: { x: t[0] - 442, y: t[1] - 92, w: 66, h: 20 }, at: { x: t[0], y: t[1] } });
      return fadeOut(M, d, M.replace, i * M.listGap).then(function () { d.remove(); });
    });
    return Promise.all(jobs);
  }

  function s10(id, alias, name, main, mainHot, extra) {
    var hs = [
      { node: CORNER4.node, on: 'hover', in: 'doc', x: CORNER4.x, y: CORNER4.y, w: CORNER4.w, h: CORNER4.h, to: ID10E, t: 'pop', layer: 'ev', from: 'below', keep: 'ev', main: mainHot === 'corner', label: '悬停角标 4（速读证据）' },
      { node: '40000776:508272', in: 'doc', x: 874, y: 308, w: 35, h: 24, to: ID10F, t: 'pop', layer: 'nin', main: mainHot === 'grey', kind: 'badge', radius: 6, tip: '1:29:50 – 1:35:20 · not in the summary', label: '灰段 1:29:50–1:35:20' },
      { node: 'I40000772:168597;40000247:65371', in: 'doc', x: 1021, y: 122, w: 24, h: 24, to: ID10D, t: 'custom', fn: slide(-1), keepScroll: true, main: mainHot === 'prev', kind: 'icon', tip: 'Version 1 · AI draft', label: '‹ 版本一' },
      { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'custom', fn: tagSwap, keepScroll: true, kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' }
    ].concat(docHots({ newTags: true }), sideHots());
    var o = {
      id: id, alias: alias, name: name, figma: ID10, w: 1512, h: 1825, main: main, group: S2b,
      img: 'img/40000772-168555__c0_0_1512_982.webp',
      regions: [
        { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: DOC10, cx: 442, cy: 92, cw: 658, ch: 1693 },
        { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000772-168935.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
      ],
      hotspots: hs,
      fn: livePlaying
    };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var GREY_TOP = 150;
  function revealCorner(ctx) {
    livePlaying(ctx);
    var v = ctx.el.querySelector('.fl-region[data-region="doc"]');
    if (!v) return;
    var y = CORNER4.y - 92, g = 308 - 92;
    var ok = function (t) { return t >= 0 && g >= t && y + CORNER4.h <= t + v.clientHeight; };
    if (!ok(v.scrollTop)) v.scrollTop = GREY_TOP;
  }

  function folderPath(hole) {
    var x = 336, y = 227, w = 840, h = 548, r = 28, t = 196;
    return "path(" + (hole ? "evenodd, 'M0 0H1512V982H0Z M" : "'M") + x + ' ' + t + 'H' + (x + 302) + 'V' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) +
      'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + "Z')";
  }
  function riseFolder(c) {
    var src = c.reverse ? c.outEl : c.inEl;
    var M = c.MOTION;
    var dir = c.reverse ? 'reverse' : 'normal';
    var pre = c.reverse ? [] : cover09c(c.kit, src);
    var back = c.snapshot(src), panel = c.snapshot(src);
    back.style.clipPath = folderPath(true);
    panel.style.clipPath = folderPath();
    src.style.opacity = 0;
    var tv = M.panelTravel;
    var j1 = back.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.panelBack, easing: M.panelEase, direction: dir, fill: 'both' }).finished.catch(function () {});
    var j2 = panel.animate([{ opacity: 0, transform: 'translateY(' + tv + 'px) scale(.98)' }, { opacity: 1, transform: 'none' }],
      { duration: M.panel, easing: M.panelEase, direction: dir, fill: 'both' }).finished.catch(function () {});
    panel.style.transformOrigin = '756px 775px';
    return Promise.all([j1, j2]).then(function () { back.remove(); panel.remove(); src.style.opacity = ''; pre.forEach(function (d) { d.remove(); }); });
  }
  function cover09c(K, el) {
    return [
      K.patch(el, { x: 384, y: 300, w: 452, h: 80 }, { from: { x: 378, y: 330 } }),
      K.patch(el, { x: 384, y: 416, w: 478, h: 222 }, { from: { x: 378, y: 500 } }),
      K.patch(el, { x: 768, y: 645, w: 94, h: 18 }, { from: { x: 764, y: 654 } }),
      K.crop(el, { src: '02', rect: { x: 1112, y: 701, w: 40, h: 40 }, clip: 20 }),
      K.patch(el, { x: 489, y: 342, w: 8, h: 36 }, { from: { x: 502, y: 360 } })
    ];
  }

  var ROWS09C = [419, 463, 507, 551, 595];
  function intro09c(ctx) {
    var K = ctx.kit, el = ctx.el, M = ctx.MOTION, T = ctx.tl;
    var cv = cover09c(K, el), grey = cv[3];
    var rows = ROWS09C.map(function (y) { var d = K.crop(el, { rect: { x: 386, y: y, w: 473, h: 40 }, clip: 10 }); d.style.opacity = 0; return d; });
    var cntTxt = K.crop(el, { rect: { x: 768, y: 645, w: 94, h: 18 } }); cntTxt.style.opacity = 0;
    cv.concat(rows, [cntTxt]).forEach(function (d) { K.under(d); });
    var typed = null;
    T.at(120, function (fast) {
      rows.forEach(function (d, i) { if (fast) d.style.opacity = 1; else fadeIn(M, d, M.listItem, M.listShift, i * M.listGap); });
      if (fast) cntTxt.style.opacity = 1; else fadeIn(M, cntTxt, M.listItem, 0, 4 * M.listGap);
    }).at(120 + 4 * 50 + 300, function (fast) {
      typed = K.type(el, {
        lines: [{ x: 386, y: 303, w: 446, h: 38 }, { x: 386, y: 341, w: 106, h: 38 }],
        text: ['Add these exhibits and show me what ', 'changes.'],
        caret: { color: '#8A6A12', h: 28, w: 2 }
      });
      cv[0].remove();
      if (fast) typed.finish();
      if (fast) grey.remove(); else setTimeout(function () { fadeOut(M, grey, M.replace).then(function () { grey.remove(); }); }, 60);
    });
    return T.done().then(function () { return typed ? typed.done : null; });
  }

  function morph09(c) {
    var M = c.MOTION;
    var m = c.hot.morph || {};
    var a = c.reverse ? c.outEl._layers[m.to] : c.outEl._layers[m.from];
    var b = c.reverse ? c.inEl._layers[m.from] : c.inEl._layers[m.to];
    var jobs = [
      c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { easing: 'ease-in', fill: 'forwards' }),
      c.anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], M.replace, { delay: M.replaceOut, easing: 'ease-out', fill: 'both' })
    ];
    if (!a || !b) return Promise.all(jobs);
    var st = c.stage.getBoundingClientRect(), k = st.width / c.VW;
    function box(e) { var r = e.getBoundingClientRect(); return { x: (r.left - st.left) / k, y: (r.top - st.top) / k, w: r.width / k, h: r.height / k }; }
    var A = box(a), B = box(b);
    var fa = a.cloneNode();
    fa.className = 'fl-flyer'; css(fa, { left: A.x + 'px', top: A.y + 'px', width: A.w + 'px', height: A.h + 'px' }); c.stage.appendChild(fa);
    a.style.visibility = 'hidden';
    var tr = 'translate(' + (B.x - A.x) + 'px,' + (B.y - A.y) + 'px) scale(' + (B.w / A.w) + ',' + (B.h / A.h) + ')';
    var T = M.replaceOut + M.morph, r = M.replaceOut / T;
    jobs.push(c.anim(fa, [{ transform: 'none', offset: 0 }, { transform: 'none', offset: r, easing: M.panelEase }, { transform: tr }], T, { easing: 'linear' }));
    jobs.push(c.anim(fa, [{ opacity: 1, offset: 0 }, { opacity: 1, offset: r }, { opacity: 0, offset: r + .25 * (1 - r) }, { opacity: 0 }], T, { easing: 'linear' }));
    return Promise.all(jobs).then(function () { fa.remove(); a.style.visibility = ''; });
  }

  var P9 = { dx: 464, dy: 44 }, P9R = -16, P9C = -8;
  var DEST = { x: 548 + P9.dx, y: 204 + P9.dy, w: 446 + P9R, h: 58 };
  var HM = window.HY_MEET || {};
  function sub(k) { var m = HM[k] || []; return m.join(' · '); }
  var MEETINGS = [
    { name: 'Deposition of Martin Larkin', sub: sub('dep'), meta: 'Okafor v. Larkin · ' + sub('dep'), cur: true },
    { name: 'Lease Review — Alvarez / Unit 4B', sub: sub('lease') },
    { name: 'Repair Notice — Alvarez / Unit 4B', sub: sub('repair') },
    { name: 'Ms. Alvarez — roof leak and withheld rent…', sub: sub('alv') },
    { name: 'Housing Inspection — Evidence Review', sub: sub('housing') }
  ];
  function fn09d(ctx) {
    var el = ctx.el, K = ctx.kit, M = ctx.MOTION, st = ctx.state;
    var row = hotByLabel(el, '目的地那一行');
    if (!row) return;
    var C = content(el);
    var chg = mk('div', C, { position: 'absolute', left: (904 + P9.dx + P9R) + 'px', top: (206 + P9.dy) + 'px', width: '68px', height: '16px', lineHeight: '16px', textAlign: 'right',
      font: '400 12px ' + FONT, color: '#6B665F', opacity: 0, pointerEvents: 'none', transition: 'opacity ' + M.hoverFast + 'ms ' + M.hoverEase }, 'Change');
    row.addEventListener('mouseenter', function () { chg.style.opacity = 1; });
    row.addEventListener('mouseleave', function () { if (!menu) chg.style.opacity = 0; });
    var nameT = null, metaT = null;
    function ensureMeta() {
      if (metaT) return;
      var cur = MEETINGS.filter(function (x) { return x.name === st.hdDest; })[0] || MEETINGS[0];
      var pm = K.patch(el, { x: 558 + P9.dx, y: 236 + P9.dy, w: 340, h: 17 }, { from: { x: 554 + P9.dx, y: 244 + P9.dy } });
      metaT = K.text(el, { x: 558 + P9.dx, y: 236 + P9.dy, w: 340, h: 16 }, cur.meta || cur.sub, { size: 12, weight: 400, color: '#6B665F', lineHeight: 16, letterSpacing: 0.15 });
      metaT.style.webkitFontSmoothing = 'antialiased';
      if (window.HY_ADOPT) window.HY_ADOPT(el, [pm, metaT]);
      if (cur !== MEETINGS[0]) ensureName(cur.name);
    }
    function ensureName(nm) {
      if (nameT) return;
      var pn = K.patch(el, { x: 558 + P9.dx, y: 214 + P9.dy, w: 340, h: 21 }, { from: { x: 554 + P9.dx, y: 226 + P9.dy } });
      nameT = K.text(el, { x: 558 + P9.dx, y: 214 + P9.dy, w: 340, h: 20 }, nm || MEETINGS[0].name, { size: 14, weight: 510, color: '#262320', lineHeight: 20 });
      if (window.HY_ADOPT) window.HY_ADOPT(el, [pn, nameT]);
    }
    ensureMeta();
    function pick(m) {
      st.hdDest = m.cur ? null : m.name;
      if (!m.cur || nameT) { ensureName(); nameT.set(m.name, { seq: true }); }
      metaT.set(m.meta || m.sub, { seq: true });
    }
    var menu = null, keyH = null;
    var NOPICK = 'None of these files mention this meeting';
    var tipEl = null, tipT = null;
    function tipOff() { clearTimeout(tipT); tipT = null; if (tipEl) { tipEl.remove(); tipEl = null; } }
    function tipNow(text, e) {
      tipOff();
      var r = C.getBoundingClientRect(), k = r.width / (C.offsetWidth || 1512);
      tipEl = mk('div', C, { left: Math.round((e.clientX - r.left) / k - 6) + 'px', top: Math.round((e.clientY - r.top) / k + 18) + 'px' }, text);
      tipEl.className = 'fl-tip';
      if (!REDUCED) tipEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.tipIn, easing: 'ease-out' });
    }
    function tipSoon(text, e) { tipOff(); var ev = { clientX: e.clientX, clientY: e.clientY }; tipT = setTimeout(function () { if (menu) tipNow(text, ev); }, M.tipDelay); }
    function close() {
      tipOff();
      if (!menu) return;
      var m0 = menu; menu = null;
      m0.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REDUCED ? 0 : M.popOut, easing: M.popEase, fill: 'both' }).finished.then(function () { m0.remove(); }, function () { m0.remove(); });
      if (!row.matches(':hover')) chg.style.opacity = 0;
      window.removeEventListener('keydown', keyH, true);
    }
    function open() {
      menu = mk('div', C, { position: 'absolute', left: (548 + P9.dx) + 'px', top: (266 + P9.dy) + 'px', width: '336px', boxSizing: 'border-box', padding: '8px', background: '#FFFDF9',
        borderRadius: '20px', boxShadow: '0 8px 48px rgba(0,0,0,.10)', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 30, font: '400 14px/22px ' + FONT, color: '#000' });
      menu.className = 'hd-menu';
      var cur = st.hdDest || MEETINGS[0].name;
      MEETINGS.forEach(function (m) {
        var it = mk('div', menu, { position: 'relative', height: '54px', boxSizing: 'border-box', padding: '6px 30px 6px 8px', borderRadius: '10px', cursor: 'pointer',
          transition: 'background-color ' + M.hoverFast + 'ms ' + M.hoverEase });
        mk('div', it, { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', height: '22px' }, m.name);
        mk('div', it, { font: '400 12px/18px ' + FONT, color: 'rgba(0,0,0,.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, m.sub);
        if (m.name === cur) { var ck = mk('img', it, { position: 'absolute', right: '8px', top: '20px', width: '14px', height: '14px' }); ck.src = 'img/HD_对勾.webp'; ck.alt = ''; }
        it.addEventListener('mouseenter', function (e) { it.style.background = '#F5F5F5'; if (!m.cur) tipSoon(NOPICK, e); });
        it.addEventListener('mouseleave', function () { it.style.background = ''; tipOff(); });
        if (!m.cur) it.style.cursor = 'default';
        it.addEventListener('click', function (e) { e.stopPropagation(); if (m.cur) { close(); return; } tipNow(NOPICK, e); });
      });
      mk('div', menu, { height: '1px', background: '#F5F5F5', margin: '0 8px' });
      var nn = mk('div', menu, { height: '34px', boxSizing: 'border-box', padding: '6px 8px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
        transition: 'background-color ' + M.hoverFast + 'ms ' + M.hoverEase });
      var pl = mk('img', nn, { width: '20px', height: '20px', margin: '0 -2px' }); pl.src = 'img/HD_加号.webp'; pl.alt = '';
      mk('span', nn, null, 'New note');
      nn.addEventListener('mouseenter', function (e) { nn.style.background = '#F5F5F5'; tipSoon('New note', e); });
      nn.addEventListener('mouseleave', function () { nn.style.background = ''; tipOff(); });
      nn.style.cursor = 'default';
      nn.addEventListener('click', function (e) { e.stopPropagation(); tipNow('New note', e); });
      menu.animate([{ opacity: 0, transform: 'translateY(-' + M.popShift + 'px)' }, { opacity: 1, transform: 'none' }], { duration: REDUCED ? M.reducedFade : M.popIn, easing: M.popEase, fill: 'both' });
      keyH = function (e) {
        if (!el.isConnected) { window.removeEventListener('keydown', keyH, true); return; }
        if (e.key === 'Escape' || e.key === 'Enter') { e.stopImmediatePropagation(); e.preventDefault(); close(); }
      };
      window.addEventListener('keydown', keyH, true);
      setTimeout(function () {
        var off = function (e) { if (!menu) { document.removeEventListener('mousedown', off, true); return; } if (!menu.contains(e.target)) { document.removeEventListener('mousedown', off, true); if (e.target !== row) close(); } };
        document.addEventListener('mousedown', off, true);
      }, 0);
    }
    row.addEventListener('click', function () { if (menu) close(); else open(); });
  }

  var ROWS09E = [
    { ic: [584, 202], tx: [602, 198, 172, 32], at: 350 },
    { ic: [816 + P9C, 202], tx: [834 + P9C, 198, 172, 32], at: 800 },
    { ic: [584, 276], tx: [602, 272, 172, 32], at: 1400 },
    { ic: [816 + P9C, 276], tx: [834 + P9C, 292, 172, 32], at: 1900 },
    { ic: [584, 370], tx: [602, 366, 172, 16], at: 2500 },
    { ic: [816 + P9C, 370], tx: [834 + P9C, 366, 172, 16], at: 3300, last: true }
  ];
  ROWS09E.forEach(function (r) { r.ic = [r.ic[0] + P9.dx, r.ic[1] + P9.dy]; r.tx = [r.tx[0] + P9.dx, r.tx[1] + P9.dy, r.tx[2], r.tx[3]]; });
  function intro09e(ctx) {
    var K = ctx.kit, el = ctx.el, M = ctx.MOTION, T = ctx.tl;
    var agent = null;
    ROWS09E.forEach(function (r) {
      var cv = r.last ? null : K.patch(el, { x: r.tx[0], y: r.tx[1], w: r.tx[2], h: r.tx[3] }, { from: { x: r.tx[0] - 4, y: r.tx[1] + 2 } });
      var tx = r.last ? null : K.text(el, { x: r.tx[0], y: r.tx[1], w: r.tx[2], h: 16 }, 'Matching it to the recording', { size: 12, color: '#7A5C0E', lineHeight: 16 });
      var dot = K.cover(el, { x: r.ic[0] - 1, y: r.ic[1] - 1, w: 14, h: 14 }, '#FFFDF9', { radius: 7 });
      var sp = K.spinner(el, { x: r.ic[0], y: r.ic[1], size: 12, color: '#7A5C0E', type: 'ring', stroke: 1.5 });
      T.at(r.at, function (fast) {
        var done = [dot, sp].concat(cv ? [cv, tx] : []);
        if (r.last) {
          K.patch(el, { x: 834 + P9.dx + P9C, y: 366 + P9.dy, w: 172, h: 16 }, { from: { x: 830 + P9.dx + P9C, y: 368 + P9.dy } });
          var t2 = K.text(el, { x: 834 + P9.dx + P9C, y: 366 + P9.dy, w: 172, h: 16 }, '2 h 03 m · Deposit deadline', { size: 12, color: '#6B665F', lineHeight: 16 });
          var ok = K.crop(el, { rect: { x: 583 + P9.dx, y: 201 + P9.dy, w: 14, h: 14 }, at: { x: 815 + P9.dx + P9C, y: 369 + P9.dy } });
          if (!fast) { fadeIn(M, t2, M.replace); fadeIn(M, ok, M.replace); }
          if (agent) agent.set('Placed 5 of 6 files. Updating the summary…', fast ? { fade: 0 } : { seq: true });
        }
        done.forEach(function (d) { if (fast) d.remove(); else fadeOut(M, d, M.replace).then(function () { d.remove(); }); });
      });
    });
    K.patch(el, { x: 582 + P9.dx, y: 398 + P9.dy, w: 424 + P9R, h: 22 }, { from: { x: 578 + P9.dx, y: 409 + P9.dy } });
    agent = K.text(el, { x: 582 + P9.dx, y: 398 + P9.dy, w: 424 + P9R, h: 22 }, 'I’ll match each file to where it comes up in the recording.', { size: 14, color: '#262320', lineHeight: 22 });
    T.at(3300 + M.progressHold, function () {});
    return T.done().then(function () { return holdReduced(ctx, 3300 + M.progressHold); });
  }

  function toResult(c) {
    var M = c.MOTION;
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    var src = c.inEl;
    var rect = function (x, y, w, h) { return "path('M" + x + ' ' + y + 'h' + w + 'v' + h + 'h' + (-w) + "Z')"; };
    var hole = "path(evenodd, 'M0 0H1512V982H0Z M64 92h352v890h-352Z M1128 92h372v890h-372Z')";
    var base = c.snapshot(src), list = c.snapshot(src), side = c.snapshot(src);
    base.style.clipPath = hole; list.style.clipPath = rect(64, 92, 352, 890); side.style.clipPath = rect(1128, 92, 372, 890);
    src.style.opacity = 0;
    var pl = c.outEl._layers && c.outEl._layers.panel, fly = null;
    if (pl) {
      fly = pl.cloneNode(true); c.stage.appendChild(fly);
      var r0 = c.viewRect(c.outEl, { x: 474 + P9.dx, y: 56 + P9.dy, w: 616 + P9R, h: 528 });
      css(fly, { position: 'absolute', left: r0.x + 'px', top: r0.y + 'px', width: r0.w + 'px', height: r0.h + 'px', transformOrigin: '0 0', zIndex: 50, opacity: 1 });
      pl.style.opacity = 0;
    }
    var jobs = [
      base.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.replace, easing: M.replaceEase, fill: 'both' }).finished,
      list.animate([{ opacity: 0, transform: 'translateX(-24px)' }, { opacity: 1, transform: 'none' }], { duration: M.panel, easing: M.panelEase, fill: 'both' }).finished,
      side.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: M.panel, delay: 80, easing: M.panelEase, fill: 'both' }).finished
    ];
    if (fly) jobs.push(fly.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(' + (446 - 474 - P9.dx) + 'px,' + (208 - 56 - P9.dy) + 'px) scale(.2)' }],
      { duration: M.grow, easing: M.panelEase, fill: 'both' }).finished);
    return Promise.all(jobs).catch(function () {}).then(function () { base.remove(); list.remove(); side.remove(); if (fly) fly.remove(); src.style.opacity = ''; });
  }

  var NEW4 = [[444, 796, 656, 60], [456, 1039, 632, 60], [444, 1282, 656, 60], [444, 1344, 656, 60]];
  function intro10a(ctx) {
    var K = ctx.kit, el = ctx.el, M = ctx.MOTION, T = ctx.tl;
    var hl = NEW4.map(function (r) { var d = K.cover(el, { x: r[0], y: r[1], w: r[2], h: r[3], in: 'doc' }, '#EFEBFD', { radius: 8 }); d.style.mixBlendMode = 'multiply'; d.style.opacity = 0; return d; });
    T.at(0, function (fast) { hl.forEach(function (d, i) { if (fast) d.style.opacity = 1; else fadeIn(M, d, M.replace, 0, i * M.listGap); }); })
      .at(350 + 1600, function (fast) { hl.forEach(function (d) { if (fast) d.remove(); else d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-in-out', fill: 'both' }).finished.then(function () { d.remove(); }); }); })
      .at(350 + 1600 + 600, function () {});
    return T.done().then(function () { return holdReduced(ctx, 350 + 1600 + 600); });
  }


  var ADD_Y = 1143, ADD_DY = 56;
  var ROW_END = { x: 448, y: 1141, w: 648, h: 50, in: 'doc' };
  var END_SCROLL = 480;
  var CARD10F = { x: 740, y: 338, w: 360, h: 170, in: 'doc' };
  function sh(y) { return y >= ADD_Y ? y + ADD_DY : y; }
  function addToSection(c) {
    var M = c.MOTION, K = c.kit;
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    var vo = c.outEl._regions && c.outEl._regions.doc, vi = c.inEl._regions && c.inEl._regions.doc;
    var s0 = vo ? vo.view.scrollTop : 150;
    if (vi) vi.view.scrollTop = END_SCROLL;
    var B = c.viewRect(c.inEl, ROW_END);
    if (vi) vi.view.scrollTop = s0;
    var ADD_TOP = ADD_Y - 2, CUT = { x: 442, y: ADD_TOP + ADD_DY, w: 658, h: 92 + 1749 - (ADD_TOP + ADD_DY) };
    var below = K.crop(c.inEl, { rect: CUT, at: { x: CUT.x, y: ADD_TOP }, in: 'doc' });
    var L = c.outEl._layers && c.outEl._layers.nin, fly = null, jobs1 = [];
    if (L) {
      fly = L.cloneNode(true); fly.className += ' fl-clone'; c.stage.appendChild(fly);
      var LR = c.viewRect(c.outEl, { x: 726, y: 328, w: 388, h: 198, in: 'doc' });
      css(fly, { position: 'absolute', left: LR.x + 'px', top: LR.y + 'px', width: LR.w + 'px', height: LR.h + 'px', zIndex: 55, opacity: 1, pointerEvents: 'none', transformOrigin: '50% 100%' });
      var dx = Math.round(B.x + B.w / 2 - (LR.x + LR.w / 2)), dy = Math.max(0, Math.round(Math.min(B.y, c.VH) - (LR.y + LR.h)));
      jobs1.push(fly.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(' + dx * .15 + 'px,' + Math.min(dy * .15, 24) + 'px) scale(.92)' }],
        { duration: M.replace, easing: M.replaceEase || 'ease-out', fill: 'forwards' }).finished);
      L.style.opacity = 0;
    }
    jobs1.push(c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.replace, { easing: 'ease-out' }));
    return Promise.all(jobs1).catch(function () {}).then(function () {
      if (fly) fly.remove();
      if (!vi || END_SCROLL === s0 || !vi.view.isConnected) return;
      return new Promise(function (res) {
        var t0 = null, v = vi.view;
        function easeInOut(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
        function step(now) {
          if (t0 == null) t0 = now;
          var k = Math.min(1, (now - t0) / M.grow);
          v.scrollTop = s0 + (END_SCROLL - s0) * easeInOut(k);
          if (k < 1 && v.isConnected) requestAnimationFrame(step); else res();
        }
        requestAnimationFrame(step);
      });
    }).then(function () {
      if (vi) vi.view.scrollTop = END_SCROLL;
      return below.animate([{ transform: 'none' }, { transform: 'translateY(' + ADD_DY + 'px)' }], { duration: M.grow, easing: M.growEase || M.panelEase, fill: 'forwards' }).finished;
    }).catch(function () {}).then(function () { below.remove(); });
  }
  function fnEnd(ctx) {
    livePlaying(ctx);
    if (ctx.reverse || !ctx.from || ctx.from.id !== ID10F) return;
    ctx.kit.flashRow(ctx.el, ROW_END, { radius: 6 });
  }
  function endHots() {
    var hs = [
      { node: 'I40000817:422712;40000247:65371', in: 'doc', x: 1021, y: 122, w: 24, h: 24, kind: 'icon', press: true, tip: 'Version 1 · AI draft', label: '‹ 版本一（结尾屏只给提示）' },
      { node: CORNER4.node, in: 'doc', x: CORNER4.x, y: CORNER4.y, w: CORNER4.w, h: CORNER4.h, kind: 'badge', radius: 'half', fxInset: 4, tip: 'Exhibit 7 – text messages.pdf', label: '角标 4（结尾屏只给提示）' },
      { node: '40000817:425818', in: 'doc', x: 474, y: 1169, w: 200, h: 22, kind: 'badge', radius: 6, tip: 'Play from 1:29:50', label: 'Added from recording · 1:29:50 小标（〔我拟〕提示）' }
    ];
    docHots({ newTags: true }).forEach(function (h) {
      if (h.node === '40000776:508271' || h.y < ADD_Y) { hs.push(h); return; }
      var o = {}; for (var k in h) o[k] = h[k]; o.y = sh(h.y); hs.push(o);
    });
    return hs.concat(sideHots());
  }

  function fn10a(ctx) {
    livePlaying(ctx);
    var el = ctx.el, done = false;
    function pause() {
      if (done || !el.isConnected) return;
      done = true;
      el.removeEventListener('pointermove', pause); el.removeEventListener('pointerdown', pause);
      if (window.FLOW && FLOW.debug && FLOW.debug.pauseAutos && FLOW.current() === ctx.screen) FLOW.debug.pauseAutos();
    }
    setTimeout(function () { if (el.isConnected) { el.addEventListener('pointermove', pause); el.addEventListener('pointerdown', pause); } }, 0);
  }

  var SEG = {
    name: 'e-scene2',
    screens: [
      {
        id: '40000772:265065', alias: '09', name: '09 会议详情 · AI summary · 补材料之前', w: 1512, h: 1386, main: 40, group: S2a,
        img: 'img/40000772-265065__c0_0_1512_982.webp',
        regions: [{ id: 'doc', x: 416, y: 92, w: 1084, h: 890, img: 'img/40000772-265101.webp', cx: 416, cy: 92, cw: 1084, ch: 1282 }],
        hotspots: [
          { node: '40000772:265079', x: 485, y: 48, w: 115, h: 40, to: ID09B, t: 'fade', main: true, kind: 'tab', radius: 10, label: 'Original Note' },
          { node: 'I40000772:267670;40000247:65371', in: 'doc', x: 1396, y: 136, w: 24, h: 24, kind: 'icon', tip: 'Only one version so far' },
          { node: 'I40000772:267670;40000247:65376', in: 'doc', x: 1448, y: 136, w: 24, h: 24, kind: 'icon', tip: 'Only one version so far' },
          { node: '40000772:267691', in: 'doc', x: 535, y: 220, w: 51, h: 24, tip: 'Drafted from the recording' },
          { in: 'doc', x: 444, y: 336, w: 111, h: 30, kind: 'pill', radius: 'half', tip: 'Group by speaker' },
          { in: 'doc', x: 666, y: 336, w: 110, h: 30, kind: 'pill', radius: 'half', tip: 'Group by chapter' }
        ]
      },
      {
        id: ID09B, alias: '09b', name: '09b 会议详情 · Original Note · 录音转写', w: 1512, h: 1666, main: 41, group: S2a,
        img: 'img/40000776-530285__c0_0_1512_982.webp',
        regions: [
          { id: 'orig', x: 64, y: 92, w: 690, h: 890, img: 'img/40000776-530323.webp', cx: 64, cy: 92, cw: 690, ch: 1550 },
          { id: 'doc', x: 754, y: 92, w: 746, h: 890, img: 'img/40000776-530436.webp', cx: 754, cy: 92, cw: 746, ch: 1550 }
        ],
        hotspots: [
          { node: '40000776:530303', x: 276, y: 48, w: 106, h: 40, to: '40000772:265065', t: 'fade', kind: 'tab', radius: 10, label: 'AI summary' },
          { node: 'I40000776:530865;4165:94082', x: 4, y: 551, w: 56, h: 66, to: ID09C, t: 'custom', fn: riseFolder, main: true, kind: 'nav', tip: 'Digest', label: 'Digest（补材料，D105 甲）' },
          { node: '40000776:530329', in: 'orig', x: 96, y: 206, w: 40, h: 24, kind: 'icon', tip: 'Play' },
          { node: '40000776:530344', in: 'orig', x: 674, y: 206, w: 48, h: 24, kind: 'icon', tip: 'Playback speed' },
          { node: '40000776:530863', x: 756, y: 484, w: 24, h: 30, tip: 'Drag to resize', cursor: 'col-resize' }
        ]
      },
      {
        id: '40000763:139202', name: '09b 会议详情 · Original Note · 录音转写 · 试点 1213', w: 1512, h: 1666, group: S2a,
        img: 'img/40000763-139202__c0_0_1512_982.webp',
        regions: [
          { id: 'orig', x: 64, y: 92, w: 690, h: 890, img: 'img/40000763-139240.webp', cx: 64, cy: 92, cw: 690, ch: 1550 },
          { id: 'doc', x: 754, y: 92, w: 746, h: 890, img: 'img/40000763-139352.webp', cx: 754, cy: 92, cw: 746, ch: 1550 }
        ]
      },
      {
        id: ID09C, alias: '09c', name: '09c 把会后拿到的材料放进来', w: 1512, h: 982, main: 42, group: S2a,
        img: 'img/40000772-278848.webp',
        layers: [{ id: 'folder', node: '40000772:278853', x: 288, y: 196, w: 936, h: 655, img: 'img/B4_09c_文件夹_冷10.webp', hidden: true }],
        intro: intro09c,
        hotspots: [
          { node: '40000772:278907', x: 1112, y: 701, w: 40, h: 40, to: ID09D, t: 'custom', fn: morph09, morph: { from: 'folder', to: 'panel' }, main: true, kind: 'primary', radius: 'half', tip: 'Send', label: '发送' },
          { on: 'key', key: 'Enter', to: ID09D, t: 'custom', fn: morph09, morph: { from: 'folder', to: 'panel' } },
          { node: '40000772:278874', x: 1120, y: 247, w: 32, h: 32, to: 'back', fallback: ID09B, kind: 'icon', radius: 'half', tip: 'Close', label: '关闭' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID09B },
          { node: '40000772:278924', x: 386, y: 419, w: 473, h: 40, kind: 'row', radius: 10, tip: 'Lease – 18 Dover Ln.pdf' },
          { node: '40000772:281077', x: 386, y: 463, w: 473, h: 40, kind: 'row', radius: 10, tip: 'Exhibit 7 – text messages.pdf' },
          { node: '40000772:281084', x: 386, y: 507, w: 473, h: 40, kind: 'row', radius: 10, tip: 'Exhibit 12 – compressor invoice.pdf' },
          { node: '40000772:281091', x: 386, y: 551, w: 473, h: 40, kind: 'row', radius: 10, tip: 'Move-out checklist.pdf' },
          { node: '40000772:281098', x: 386, y: 595, w: 473, h: 40, kind: 'row', radius: 10, tip: 'HVAC service log.pdf' },
          { node: '40000772:278868', x: 986, y: 301, w: 164, h: 134, kind: 'card', radius: 10, tip: 'Handwritten note · photo' },
          { node: '40000772:278885', x: 831, y: 705, w: 158, h: 32, kind: 'pill', radius: 'half', tip: 'Choose how to organize' },
          { node: '40000772:278898', x: 1000, y: 701, w: 40, h: 40, kind: 'icon', radius: 'half', tip: 'Add files' },
          { node: '40000772:278902', x: 1051, y: 701, w: 40, h: 40, kind: 'icon', radius: 'half', tip: 'Dictate' }
        ]
      },
      {
        id: ID09D, alias: '09d', name: '09d 这些属于哪一场', w: 1512, h: 1666, main: 43, group: S2a,
        stale: true,
        img: 'img/40000772-268186__c0_0_1512_982.webp',
        regions: [
          { id: 'orig', x: 64, y: 92, w: 690, h: 890, img: 'img/40000772-268224.webp', cx: 64, cy: 92, cw: 690, ch: 1550 },
          { id: 'doc', x: 754, y: 92, w: 746, h: 890, img: 'img/40000772-268337.webp', cx: 754, cy: 92, cw: 746, ch: 1550 }
        ],
        layers: [{ id: 'panel', node: '40000772:268926', x: 474 + P9.dx, y: 56 + P9.dy, w: 616 + P9R, h: 360, img: 'img/D219_09d_面板_窄16.webp' }],
        fn: fn09d,
        hotspots: [
          { node: '40000772:269178', x: 913 + P9.dx + P9R, y: 268 + P9.dy, w: 93, h: 36,   scale: 1, to: ID09E, t: 'morph', morph: { from: 'panel', to: 'panel' }, main: true, kind: 'primary', radius: 'half', label: 'Add here' },
          { on: 'key', key: 'Enter', to: ID09E, t: 'morph', morph: { from: 'panel', to: 'panel' } },
          { node: '40000772:269162', x: DEST.x, y: DEST.y, w: DEST.w, h: DEST.h, kind: 'row', radius: 12, press: true, pressFx: false, tab: true, label: '目的地那一行' },
          { node: '40000772:268943', x: 978 + P9.dx + P9R, y: 132 + P9.dy, w: 28, h: 28, kind: 'icon', radius: 'half', tip: 'Collapse' }
        ]
      },
      {
        id: ID09E, alias: '09e', name: '09e 整理中 · 把材料对回谈话里的位置', w: 1512, h: 1666, main: 44, group: S2a,
        stale: true,
        img: 'img/40000772-261992__c0_0_1512_982.webp',
        regions: [
          { id: 'orig', x: 64, y: 92, w: 690, h: 890, img: 'img/40000772-262030.webp', cx: 64, cy: 92, cw: 690, ch: 1550 },
          { id: 'doc', x: 754, y: 92, w: 746, h: 890, img: 'img/40000772-262143.webp', cx: 754, cy: 92, cw: 746, ch: 1550 }
        ],
        layers: [{ id: 'panel', node: '40000772:262732', x: 474 + P9.dx, y: 56 + P9.dy, w: 616 + P9R, h: 528, img: 'img/D219_09e_面板_窄16.webp' }],
        intro: intro09e,
        hotspots: [
          { on: 'timer', ms: 450, to: ID10A, t: 'custom', fn: toResult, label: '读完自动进版本二' },
          { node: '40000772:262793', x: 558 + P9.dx, y: 438 + P9.dy, w: 43, h: 32,   scale: 1, to: 'back', fallback: ID09D, kind: 'button', radius: 8, label: 'Cancel' }
        ]
      },

      {
        id: ID10A, alias: '10a', name: '10a 还原现场文档 · 新补的 4 条', w: 1512, h: 1825, main: 45, group: S2b,
        img: 'img/40000772-168555__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: DOC10, cx: 442, cy: 92, cw: 658, ch: 1693 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000772-168935.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        intro: intro10a, fn: fn10a,
        hotspots: [
          { on: 'timer', ms: 3000, to: ID10, t: 'custom', fn: keepFade(320), keepScroll: true, label: '高亮退成 New 后进版本二' },
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'custom', fn: tagSwap, keepScroll: true, kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' },
          { node: 'I40000772:192485;40000247:65371', in: 'doc', x: 1021, y: 122, w: 24, h: 24, kind: 'icon', tip: 'Version 1 · AI draft' }
        ].concat(docHots({ newTags: true }), sideHots())
      },
      s10(ID10, '10', '10 还原现场文档 · 版本二', 46, 'prev'),
      {
        id: ID10E, alias: '10e', name: '10e 还原现场文档 · 速读证据', w: 1512, h: 1825, main: 49, group: S2b,
        img: 'img/40000773-289612__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-289650.webp', cx: 442, cy: 92, cw: 658, ch: 1693 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-290402.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        layers: [{ id: 'ev', node: '40000773:292394', in: 'doc', x: 726, y: 747, w: 388, h: 310, img: 'img/40000773-292394.webp' }],
        fn: livePlaying,
        hotspots: [
          { node: '40000773:292397', in: 'doc', x: 1067, y: 768, w: 24, h: 24, to: 'back', fallback: ID10_2, kind: 'icon', radius: 'half', tip: 'Close', label: '×' },
          { node: '40000776:509816', in: 'doc', x: 874, y: 308, w: 35, h: 24, to: ID10F, t: 'pop', layer: 'nin', main: true, kind: 'badge', radius: 6, tip: '1:29:50 – 1:35:20 · not in the summary', label: '灰段 1:29:50–1:35:20' },
          { node: '40000773:292433', in: 'doc', x: 755, y: 1000, w: 69, h: 24, kind: 'pill', press: true, scale: 1, tone: 'dark', radius: 'half', tip: 'Play from 1:19:08' },
          { node: '40000773:292404', in: 'doc', x: 832, y: 998, w: 110, h: 28,   scale: 1, kind: 'button', press: true, radius: 8, tip: 'Open Exhibit 7 – text messages.pdf' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID10_2 },
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'custom', fn: tagSwap, keepScroll: true, kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' }
        ].concat(docHots({ newTags: true, avoid: { x: 740, y: 757, w: 360, h: 282 } }), sideHots())
      },
      {
        id: ID10F, alias: '10f', name: '10f 还原现场文档 · 录音里说过、纪要没写', w: 1512, h: 1825, main: 50, group: S2b,
        img: 'img/40000773-292438__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-292476.webp', cx: 442, cy: 92, cw: 658, ch: 1693, scroll: 150 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-293228.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        layers: [{ id: 'nin', node: '40000773:295222', in: 'doc', x: 726, y: 328, w: 388, h: 198, img: 'img/40000773-295222.webp' }],
        fn: livePlaying,
        hotspots: [
          { node: '40000773:295230', in: 'doc', x: 755, y: 467, w: 115, h: 28,   scale: 1, kind: 'primary-dark', radius: 8, to: ID10_3, t: 'custom', fn: addToSection, main: true, tip: 'Add to “When Larkin learned the AC was out”', label: 'Add to → 10-end（补进那一节）' },
          { on: 'key', key: 'Enter', to: ID10_3, t: 'custom', fn: addToSection },
          { node: '40000773:295232', in: 'doc', x: 878, y: 467, w: 66, h: 28,   scale: 1, to: ID10_DIS, t: 'pop', layer: 'nin', reverse: true, kind: 'button', radius: 8, label: 'Dismiss → 10-dismissed' },
          { on: 'key', key: 'Escape', to: ID10_DIS, t: 'pop', layer: 'nin', reverse: true },
          { node: '40000773:295225', in: 'doc', x: 1067, y: 349, w: 24, h: 24, to: ID10_DIS, t: 'pop', layer: 'nin', reverse: true, kind: 'icon', radius: 'half', tip: 'Close' },
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'custom', fn: tagSwap, keepScroll: true, kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' }
        ].concat(docHots({ newTags: true, avoid: { x: 740, y: 338, w: 360, h: 170 } }), sideHots())
      },
      {
        id: ID10D, alias: '10d', name: '10d 还原现场文档 · 翻回版本一', w: 1512, h: 1562, main: 47, group: S2b,
        img: 'img/40000772-221220__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000772-221258.webp', cx: 444, cy: 92, cw: 656, ch: 1430 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000772-222010.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        hotspots: [
          { node: 'I40000772:221262;40000247:65376', in: 'doc', x: 1076, y: 122, w: 24, h: 24, to: ID10_2, t: 'custom', fn: slide(1, GREY_TOP), main: true, kind: 'icon', tip: 'Version 2 · with your files', label: '› 回版本二（第二次）' },
          { node: 'I40000772:221262;40000247:65371', in: 'doc', x: 1023, y: 122, w: 24, h: 24, kind: 'icon', tip: 'This is the first version' },
          { node: 'I40000772:221262;40000247:65374', in: 'doc', x: 1048, y: 122, w: 26, h: 24, tip: 'Version 1 of 2 · AI draft' }
        ].concat(sideHots(466))
      },
      s10(ID10_2, '10-again', '10 还原现场文档 · 版本二（第二次）', 48, 'corner', { fn: revealCorner, aliases: ['10（第二次）'] }),
      {
        id: ID10_3, alias: '10-end', aliases: ['10（结尾）'], name: '10 还原现场文档 · 版本二（结尾）', figma: ID10_ADDED, w: 1512, h: 1881, main: 51, group: S2b,
        img: 'img/40000817-422670__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000817-422710.webp', cx: 442, cy: 92, cw: 658, ch: 1749, scroll: END_SCROLL },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000817-423761.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        hotspots: endHots(),
        fn: fnEnd
      },
      s10(ID10_DIS, '10-dismissed', '10 还原现场文档 · 版本二（关掉没写进纪要的那段）', null, 'grey', { aliases: [] }),
      {
        id: ID10B, alias: '10b', name: '10b 还原现场文档 · 对上了、AI 推测、没对上', w: 1512, h: 1825, group: S2b,
        img: 'img/40000773-283966__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-284004.webp', cx: 442, cy: 92, cw: 658, ch: 1693 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-284756.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        fn: livePlaying,
        hotspots: [
          { node: '40000773:286752', in: 'doc', x: 548, y: 1315, w: 63, h: 20, to: ID10C, t: 'pop', layer: 'menu', from: 'below', kind: 'badge', radius: 6, tip: 'Placed by AI · check where it goes', label: 'AI guess → 10c' },
          { node: '40000773:286754', in: 'doc', x: 550, y: 1377, w: 63, h: 20, kind: 'badge', radius: 6, tip: 'Placed by AI · check where it goes' },
          { node: '40000773:286748', in: 'doc', x: 506, y: 829, w: 64, h: 20, kind: 'badge', radius: 6, tip: 'Matched to the recording' },
          { node: '40000773:286750', in: 'doc', x: 642, y: 1072, w: 64, h: 20, kind: 'badge', radius: 6, tip: 'Matched to the recording' },
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: 'back', fallback: ID10, kind: 'row', radius: 6, tip: 'Back to New tags', label: '标题行 → 回去' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID10 }
        ].concat(docHots(), sideHots())
      },
      {
        id: ID10C, alias: '10c', name: '10c 还原现场文档 · 改对齐', w: 1512, h: 1833, group: S2b,
        img: 'img/40000773-286756__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-286794.webp', cx: 442, cy: 92, cw: 658, ch: 1701 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-287550.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        layers: [{ id: 'menu', node: '40000773:289574', in: 'doc', x: 520, y: 997, w: 488, h: 293, img: 'img/40000773-289574.webp' }],
        fn: livePlaying,
        hotspots: [
          { on: 'key', key: 'Escape', to: 'back', fallback: ID10B },
          { node: '40000773:289584', in: 'doc', x: 565, y: 1193, w: 415, h: 36, to: 'back', fallback: ID10B, kind: 'menuitem', radius: 8, label: '当前这一节（关菜单）' },
          { node: '40000773:289580', in: 'doc', x: 565, y: 1049, w: 415, h: 36, kind: 'menuitem', radius: 8, tip: 'Move this point here' },
          { node: '40000773:289588', in: 'doc', x: 565, y: 1085, w: 415, h: 36, kind: 'menuitem', radius: 8, tip: 'Move this point here' },
          { node: '40000773:289600', in: 'doc', x: 565, y: 1121, w: 415, h: 36, kind: 'menuitem', radius: 8, tip: 'Move this point here' },
          { node: '40000773:289604', in: 'doc', x: 565, y: 1157, w: 415, h: 36, kind: 'menuitem', radius: 8, tip: 'Move this point here' },
          { node: '40000773:289592', in: 'doc', x: 565, y: 1229, w: 415, h: 29, kind: 'menuitem', radius: 8, tip: 'Remove it from the summary' }
        ]
      },
      {
        id: '40000773:295235', alias: '10g', name: '10g 还原现场文档 · 编辑 · 打字', w: 1512, h: 1947, group: S2b,
        img: 'img/40000773-295235__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-295273.webp', cx: 442, cy: 92, cw: 658, ch: 1815 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-296025.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        fn: livePlaying,
        hotspots: [
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'fade', kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' }
        ]
      },
      {
        id: '40000773:298068', alias: '10h', name: '10h 还原现场文档 · 编辑 · 说出来改', w: 1512, h: 2007, group: S2b,
        img: 'img/40000773-298068__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000773-298106.webp', cx: 442, cy: 92, cw: 658, ch: 1875 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000773-298858.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ],
        fn: livePlaying,
        hotspots: [
          { in: 'doc', x: ADDED.x, y: ADDED.y, w: ADDED.w, h: ADDED.h, to: ID10B, t: 'fade', kind: 'row', radius: 6, tip: 'Show how each new point was matched', label: '标题行 → 10b（D84 甲）' }
        ]
      },
      {
        id: '40000776:527985', name: '10a 还原现场文档 · 新补的 4 条 · 正在播照 09b 的画法（对照）（不进链路）', w: 1512, h: 1857, group: S2b,
        img: 'img/40000776-527985__c0_0_1512_982.webp',
        regions: [
          { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000776-528023.webp', cx: 442, cy: 92, cw: 658, ch: 1725 },
          { id: 'side', x: 1128, y: 92, w: 372, h: 890, img: 'img/40000776-529050.webp', cx: 1128, cy: 92, cw: 373, ch: 890, cut: true }
        ]
      }
    ]
  };
  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push(SEG);
})();
