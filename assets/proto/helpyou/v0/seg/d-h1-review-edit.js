(function () {
  var ID = {
    s07: '40000763:136571', s07d: '40000772:179097', s07h: '40000772:186995', s07i: '40000772:195233', s07j: '40000772:197948',
    s07k: '40000772:189691', s07l: '40000772:200670', s07q: '40000775:313386', s07b: '40000772:241965', s07c: '40000772:244570',
    s07n: '40000772:258417', s07o: '40000772:271033', s08d: '40000772:274014',
    s07f: '40000793:548137', s07f2: '40000793:551991', s07g: '40000793:555394', s07h2: '40000793:558798',
    s07i2: '40000793:542534', s07r: '40000793:545429'
  };
  var G = '场景一 · 4 看结果、逐条核', GS = '场景一 · 4 来源和原件';
  var R07d = { x: 416, y: 92, w: 712, h: 890 }, R07 = { x: 416, y: 92, w: 1084, h: 890 };
  var ACT = function () {};
  function mid(base, img, ch, extra) {
    var r = { id: 'mid', x: base.x, y: base.y, w: base.w, h: base.h, img: img, cx: 416, cy: 92, cw: base.w, ch: ch };
    for (var k in (extra || {})) r[k] = extra[k];
    return [r];
  }
  function orig(img, extra) {
    var r = { id: 'doc', x: 416, y: 92, w: 712, h: 890, img: img, cx: 416, cy: 126, cw: 712, ch: 1298 };
    for (var k in (extra || {})) r[k] = extra[k];
    return [r];
  }
  function hotsWith(el, key) { return [].filter.call(el.querySelectorAll('.fl-hot'), function (d) { return d._hot && d._hot[key]; }); }

  var TB = {};
  function tb(id, o) { TB[id] = o; }
  [ID.s07, ID.s07d, ID.s07h, ID.s07k, ID.s07i, ID.s07j, ID.s07l, ID.s07q, ID.s07b, ID.s07c, ID.s07h2].forEach(function (id) { tb(id, { keys: 3, view: ID.s07n, tab: 'sum' }); });
  tb(ID.s07n, { keys: 3, view: 'close', active: true, tab: 'sum' });
  tb(ID.s08d, { keys: 3, view: 'close', active: true, tab: 'sum' });
  tb(ID.s07i2, { keys: 3, view: null, tab: 'sum', tipsOnly: true });
  tb(ID.s07f, { keys: 1, view: ID.s07n, active: true, tab: 'orig', tabTo: ID.s07n });
  tb(ID.s07f2, { keys: 1, view: ID.s07n, tab: 'orig', tabTo: ID.s07d });
  tb(ID.s07g, { keys: 1, view: ID.s07n, tab: 'orig', tabTo: ID.s07d });
  var SIDEBAR = { x: 1128, y: 92, w: 372, h: 878 };
  function toolbar(id) {
    var t = TB[id];
    if (!t) return [];
    var only = !!t.tipsOnly;
    var hs = [{ x: 428, y: 52, w: 32, h: 32, kind: 'icon', tip: 'Hide sidebar', label: '列表开关（不接）' }];
    if (t.tab === 'sum') {
      hs.push({ x: 489, y: 52, w: 128, h: 32, kind: 'tab', tip: 'Show the original', label: 'Original Note 页签（不接）' });
      if (!only) hs.push({ x: 618, y: 52, w: 100, h: 32, kind: 'tab', fn: ACT, tab: false, label: 'AI summary 页签（当前）' });
    } else {
      hs.push({ x: 489, y: 52, w: 128, h: 32, kind: 'tab', fn: ACT, tab: false, label: 'Original Note 页签（当前）' });
      hs.push({ x: 618, y: 52, w: 100, h: 32, kind: 'tab', to: t.tabTo, t: 'swap', region: [{ x: 416, y: 40, w: 712, h: 942 }], keepScroll: false, dur: MOTION_REPLACE(), label: 'AI summary 页签 → 回摘要' });
    }
    var view = null;
    if (t.keys === 3) {
      hs.push(only ? { x: 936, y: 52, w: 108, h: 32, kind: 'pill', tip: 'Change format', label: 'Organize as（原地改时不接）' }
        : { x: 936, y: 52, w: 108, h: 32, kind: 'pill', to: ID.s07o, t: 'pop', layer: 'm1', label: 'Organize as → 换一种写法' });
      view = { x: 1060, y: 52, w: 128, h: 32 };
      hs.push(only ? { x: 1204, y: 52, w: 62, h: 32, kind: 'pill', tip: 'Edit summary', label: 'Edit（原地改时不接）' }
        : { x: 1204, y: 52, w: 62, h: 32, kind: 'pill', to: ID.s07r, t: 'custom', fn: toEdit, label: 'Edit → 编辑模式' });
    } else if (t.keys === 1) view = { x: 1138, y: 52, w: 128, h: 32 };
    if (view) {
      view.kind = 'pill'; view.label = 'View 5 sources';
      if (t.active) view.active = true;
      if (only || !t.view) view.tip = t.active ? 'Hide sources' : 'Show sources';
      else if (t.view === 'close') {
        view.to = 'back'; view.fallback = ID.s07; view.t = 'sidebar'; view.reverse = true; view.panel = SIDEBAR; view.label = 'View 5 sources（开着）→ 关栏';
      } else if (id === ID.s07) { view.to = t.view; view.t = 'sidebar'; view.panel = SIDEBAR; }
      else { view.to = t.view; view.t = 'fade'; }
      hs.push(view);
    }
    [[1291, 'Lock'], [1331, 'Share'], [1371, 'Find in note'], [1411, 'More'], [1460, 'Enter full screen']].forEach(function (k) {
      hs.push({ x: k[0], y: 52, w: 32, h: 32, kind: 'icon', tip: k[1], label: k[1] + '（不接）' });
    });
    return hs;
  }
  (function () {
    if (document.getElementById('hc-on-hv')) return;
    var st = document.createElement('style'); st.id = 'hc-on-hv';
    st.textContent = '.fl-fx.on.hv .fl-fx-in::after{content:"";position:absolute;inset:0;border-radius:var(--r,8px);background:rgba(0,0,0,.05);mix-blend-mode:multiply;pointer-events:none}';
    (document.head || document.documentElement).appendChild(st);
  })();
  function MOTION_REPLACE() { return (window.FLOW && FLOW.MOTION && FLOW.MOTION.replace) || 200; }

  function stepFx(spec) {
    return function (c) {
      var M = c.MOTION, out = c.outEl, inn = c.inEl, st = c.stage, VW = c.VW, VH = c.VH;
      if (c.reverse || !out) return c.anim(out || inn, [{ opacity: 1 }, { opacity: 0 }], M.fade);
      if (spec.keepScroll) c.copyScroll(out, inn);
      if (spec.pre) spec.pre(c);
      out.style.zIndex = 2;
      var z = 3, jobs = [], PE = M.panelEase, RE = M.replaceEase;
      function ins(v, r) { return 'inset(' + v.y + 'px ' + (VW - v.x - v.w) + 'px ' + (VH - v.y - v.h) + 'px ' + v.x + 'px' + (r ? ' round ' + r + 'px' : '') + ')'; }
      function cover(r, color) {
        var d = document.createElement('div');
        d.className = 'fl-clone';
        d.style.cssText = 'position:absolute;left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;background:' + color + ';z-index:' + (z++) + ';pointer-events:none';
        st.appendChild(d); return d;
      }
      function piece(src, r, rad) {
        var s = c.snapshot(src);
        s.style.clipPath = ins(c.viewRect(src, r), rad);
        s.style.zIndex = z++; s.style.pointerEvents = 'none'; s.style.opacity = 1;
        return s;
      }
      function fadeIn(r, at, ms, rad) { var p = piece(inn, r, rad); p.style.opacity = 0; jobs.push(c.anim(p, [{ opacity: 0 }, { opacity: 1 }], ms, { delay: at, easing: RE })); return p; }
      function seqSwap(r, at, bg) {
        cover(r, bg || '#FFFFFF');
        var o = piece(out, r);
        jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { delay: at, easing: RE }));
        fadeIn(r, at + M.replaceOut, M.replaceIn);
      }
      cover(spec.col, spec.colBg || '#FFFFFF');
      var g = piece(out, spec.gone, 14);
      var gv = c.viewRect(out, spec.gone);
      g.style.transformOrigin = '0 ' + gv.y + 'px';
      jobs.push(c.anim(g, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scaleY(0)' }], M.collapse, { easing: PE }));
      (spec.oldMoves || []).forEach(function (m) {
        var p = piece(out, m.r, 14);
        jobs.push(c.anim(p, [{ transform: 'none' }, { transform: 'translateY(' + m.dy + 'px)' }], M.collapse, { easing: PE }));
        if (m.fadeAt != null) jobs.push(c.anim(p, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { delay: m.fadeAt, easing: RE, fill: 'forwards' }));
      });
      if (spec.grow) {
        var gr = spec.grow, p2 = piece(inn, gr.r, 14), v2 = c.viewRect(inn, gr.r);
        var v0 = { x: v2.x, y: v2.y, w: v2.w, h: gr.from };
        p2.style.opacity = 0;
        jobs.push(c.anim(p2, [{ opacity: 0, clipPath: ins(v0, 14) }, { opacity: 1, clipPath: ins(v0, 14), offset: 0.3 }, { opacity: 1, clipPath: ins(v2, 14) }], M.replaceIn + 40, { delay: gr.at, easing: PE }));
      }
      (spec.newMoves || []).forEach(function (m) {
        var p = piece(inn, m.r, 14), total = m.path[m.path.length - 1][0];
        var kf = m.path.map(function (s) { return { transform: s[1] ? 'translateY(' + s[1] + 'px)' : 'none', offset: s[0] / total, easing: PE }; });
        jobs.push(c.anim(p, kf, total, { easing: 'linear' }));
      });
      (spec.swaps || []).forEach(function (s) { seqSwap(s.r, s.at || 0, s.bg); });
      (spec.fades || []).forEach(function (s) { cover(s.r, s.bg || '#FFFFFF'); var o = piece(out, s.r); fadeIn(s.r, 0, s.ms || M.replace); jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], s.ms || M.replace, { easing: RE })); });
      (spec.crosses || []).forEach(function (s) { piece(inn, s.r); var o = piece(out, s.r); jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], s.ms || M.replace, { easing: RE })); });
      (spec.outs || []).forEach(function (s) { cover(s.r, s.bg || '#FFFFFF'); var o = piece(out, s.r); jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], M.replace, { delay: s.at || 0, easing: RE })); });
      if (spec.toolbar) {
        var tbr = spec.toolbar;
        cover(tbr.r, '#FFFFFF');
        var vp = piece(out, tbr.from, 16);
        jobs.push(c.anim(vp, [{ transform: 'none' }, { transform: 'translateX(' + (tbr.to.x - tbr.from.x) + 'px)' }], M.replace, { easing: PE }));
        (tbr.add || []).forEach(function (r) { fadeIn(r, 80, M.replaceIn, 16); });
      }
      return Promise.all(jobs);
    };
  }
  var TO07H = stepFx({
    col: { x: 1130, y: 140, w: 364, h: 778 },
    gone: { x: 1143, y: 146, w: 342, h: 586 },
    oldMoves: [{ r: { x: 1143, y: 738, w: 342, h: 94 }, dy: -592, fadeAt: 300 }],
    grow: { r: { x: 1143, y: 146, w: 342, h: 424 }, from: 94, at: 240 },
    newMoves: [{ r: { x: 1143, y: 575, w: 342, h: 94 }, path: [[0, 252], [240, -328], [440, 0]] }],
    swaps: [
      { r: { x: 1214, y: 106, w: 128, h: 28 }, at: 120 },
      { r: { x: 1150, y: 926, w: 300, h: 32 }, at: 240 },
      { r: { x: 489, y: 46, w: 232, h: 42 }, at: 0 }
    ],
    crosses: [{ r: { x: 416, y: 92, w: 712, h: 890 } }],
    pre: function (c) { var g = c.inEl._regions && c.inEl._regions.mid; if (g) g.view.scrollTop = Math.max(0, Math.round(1222 - 92 - 890 * 0.4)); },
    toolbar: { r: { x: 928, y: 46, w: 346, h: 44 }, from: { x: 1138, y: 52, w: 128, h: 32 }, to: { x: 1060, y: 52 },
      add: [{ x: 936, y: 52, w: 108, h: 32 }, { x: 1204, y: 52, w: 62, h: 32 }] }
  });
  var TO07K = stepFx({
    keepScroll: true,
    col: { x: 1130, y: 140, w: 364, h: 772 },
    gone: { x: 1143, y: 146, w: 342, h: 204 },
    swaps: [{ r: { x: 1214, y: 106, w: 128, h: 28 }, at: 120 }],
    outs: [{ r: { x: 1140, y: 912, w: 348, h: 58 }, at: 60 }],
    crosses: [{ r: { x: 416, y: 92, w: 712, h: 890 } }]
  });

  var EV = {
    p2badge: { x: 1358, y: 297, w: 104, h: 22 },
    leaseBadgeAt: { x: 1358, y: 499 },
    p2row: { x: 640, y: 708, w: 268, h: 44, in: 'doc' },
    leaseRow: { x: 450, y: 1318, w: 620, h: 56, in: 'doc' }
  };
  var DIG = {
    status: { cover: { x: 1393, y: 163, w: 7, h: 18 }, two: { x: 1418, y: 163, w: 7, h: 18 }, at: { x: 1393, y: 163 }, bg: { x: 1401, y: 158 } },
    count: { cover: { x: 1159, y: 651, w: 7, h: 18 }, two: { x: 1184, y: 651, w: 7, h: 18 }, at: { x: 1159, y: 651 }, bg: { x: 1153, y: 660 } }
  };
  function ev(state) { return state.viewedEvidence || (state.viewedEvidence = {}); }
  function applyEvidence(el, kit, state) {
    if (el._ev) return el._ev;
    var v = ev(state), o = { two: [] };
    ['status', 'count'].forEach(function (k) {
      var d = DIG[k];
      o.two.push(kit.patch(el, d.cover, { from: d.bg }));
      o.two.push(kit.crop(el, { src: 'self', rect: d.two, at: d.at }));
    });
    o.p2cover = kit.patch(el, EV.p2badge, { from: { x: 1352, y: 308 } });
    o.lease = kit.crop(el, { src: 'self', rect: EV.p2badge, at: EV.leaseBadgeAt });
    o.paint = function (anim) {
      var both = !!(v.photo2 && v.lease);
      var tr = anim ? 'opacity ' + MOTION_REPLACE() + 'ms' : '';
      o.two.forEach(function (n) { n.style.transition = tr; n.style.opacity = both ? 1 : 0; });
      o.p2cover.style.opacity = v.photo2 ? 0 : 1;
      o.lease.style.transition = tr;
      o.lease.style.opacity = v.lease ? 1 : 0;
    };
    o.paint(false);
    el._ev = o;
    return o;
  }
  function toOriginal(which) {
    return function (c) {
      var state = c.state, v = ev(state);
      state.openOriginal = which;
      if (which === 'lease') v.lease = true; else v.photo2 = true;
      if (c.reverse || !c.outEl) return c.anim(c.outEl || c.inEl, [{ opacity: 1 }, { opacity: 0 }], c.MOTION.fade);
      var same = c.outEl._regions && c.outEl._regions.doc && c.inEl._regions && c.inEl._regions.doc;
      if (same) c.copyScroll(c.outEl, c.inEl);
      applyEvidence(c.inEl, c.kit, state);
      if (!same) return c.anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], c.MOTION.fade);
      var rs = [{ x: 1380, y: 158, w: 96, h: 28 }, EV.p2badge, { x: EV.leaseBadgeAt.x, y: EV.leaseBadgeAt.y, w: 104, h: 22 }, { x: 1152, y: 646, w: 190, h: 28 }, EV.p2row, EV.leaseRow];
      var snap = c.snapshot(c.outEl);
      var VW = c.VW, VH = c.VH;
      snap.style.clipPath = "path('" + rs.map(function (r) { var q = c.viewRect(c.outEl, r); return 'M' + q.x + ' ' + q.y + 'h' + q.w + 'v' + q.h + 'h' + (-q.w) + 'Z'; }).join(' ') + "')";
      snap.style.zIndex = 5;
      c.outEl.style.opacity = 0;
      return c.anim(snap, [{ opacity: 1 }, { opacity: 0 }], c.MOTION.replace, { easing: c.MOTION.replaceEase });
    };
  }
  window.HC_SEG = { toOriginal: function (which) { return toOriginal(which); } };
  var DOC_P2 = 523, DOC_LEASE = 524;
  function s07gFn(ctx) {
    var el = ctx.el, kit = ctx.kit, state = ctx.state, v = ev(state);
    var which = state.openOriginal || (ctx.hot && ctx.hot.openOriginal) || null;
    delete state.openOriginal;
    if (!ctx.reverse) {
      if (which === 'lease') v.lease = true;
      else if (!(ctx.from && ctx.from.id === ID.s07g)) v.photo2 = true;
    }
    var o = applyEvidence(el, kit, state);
    o.paint(false);
    function go(target, row) {
      return kit.scrollTo(el, 'doc', target, { ms: ctx.MOTION.scroll }).then(function () { return kit.flashRow(el, row, { radius: 8 }); });
    }
    if (!ctx.reverse && ctx.from && ctx.from.id !== ID.s07g) {
      if (which === 'lease') go(DOC_LEASE, EV.leaseRow); else go(DOC_P2, EV.p2row);
    }
    hotsWith(el, 'hcOpen').forEach(function (d) {
      d.addEventListener('click', function () {
        if (FLOW.current() !== ctx.screen) return;
        var w = d._hot.hcOpen;
        if (w === 'lease') { var first = !v.lease; v.lease = true; o.paint(first); go(DOC_LEASE, EV.leaseRow); }
        else { var f2 = !v.photo2; v.photo2 = true; o.paint(f2); go(DOC_P2, EV.p2row); }
      });
    });
  }
  function s07h2Fn(ctx) {
    if (ctx.reverse || !ctx.from || ctx.from.id !== ID.s07h) return;
    var y = 924 - 92 - Math.round(890 * 0.4);
    ctx.kit.scrollTo(ctx.el, 'mid', y, { ms: ctx.MOTION.scroll }).then(function () {
      if (FLOW.current() !== ctx.screen) return;
      ctx.kit.flashRow(ctx.el, { x: 456, y: 980, w: 180, h: 26, in: 'mid' });
    });
  }

  function dockFull(prefix, rowsTo) {
    return [
      { node: prefix + ';40000793:548085', x: 1144, y: 816, w: 340, h: 98, kind: 'card', to: rowsTo, t: 'fade', keepScroll: rowsTo === ID.s07f2, label: 'Review 组件（这一条）' },
      { node: prefix + ';40000793:548111', x: 1346, y: 922, w: 124, h: 32, kind: 'primary-dark', radius: 'half', to: ID.s07h, t: 'fade', label: 'Mark reviewed' }
    ];
  }
  function cardButtons(ids, mainMark) {
    return [
      { node: ids[0], x: 1160, y: 682, w: 120, h: 32, kind: 'primary-dark', radius: 'half', to: ID.s07h, t: 'custom', fn: TO07H, main: !!mainMark, label: 'Mark reviewed' },
      { node: ids[1], x: 1286, y: 682, w: 53, h: 32, kind: 'pill', to: ID.s07i, t: 'fade', label: 'Edit（右栏卡片）' },
      { node: ids[2], x: 1345, y: 682, w: 78, h: 32, kind: 'pill', to: ID.s07j, t: 'fade', label: 'Dismiss' }
    ];
  }
  function railTips(cards) {
    var hs = [{ x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', tip: 'Close', label: '栏关闭 ✕（不接：回 07 会丢掉已核计数）' }];
    (cards || []).forEach(function (y) { hs.push({ x: 1446, y: y, w: 22, h: 22, kind: 'icon', tip: 'Expand', label: '收起的卡 ⌄（不接）' }); });
    return hs;
  }
  var SRC_NAMES = ['Handwritten notes', 'Lease agreement – signed.pdf', 'Repair estimates.pdf', 'Inspection report.pdf', 'Claude · Withholding rent over a roof leak'];

  var ORIGINAL = 'The Apr 2 phone call may not satisfy §12.3’s written-notice requirement, so the 30-day repair period cannot be calculated until written notice is verified.';
  var SENTENCE = 'The Apr 2 phone call is not written notice under §12.3, so the 30-day repair period has not started.';
  var CUT_FROM = ORIGINAL.indexOf('may not satisfy'), CUT_TO = ORIGINAL.length - 1;
  var TYPED = 'is not written notice under §12.3, so the 30-day repair period has not started';
  var BOXO = { x: 464, y: 946, w: 938, h: 44 };
  var ORIG_LINES = { x: 460, y: 992, w: 946, h: 54 };
  function leave(fromEl) {
    var c = FLOW.current();
    FLOW.back();
    if (FLOW.current() === c && !FLOW.busy()) FLOW.go(ID.s07);
    var to = FLOW.current();
    if (!to || to === c || !(window.HB_SEG && HB_SEG.paintEdited)) return;
    var el = [].filter.call(document.querySelectorAll('.fl-stage > [data-id]:not(.fl-clone)'), function (e) { return e.dataset.id === to.id && e !== fromEl; })[0];
    if (el) { try { HB_SEG.paintEdited({ inEl: el, kit: FLOW.kit, state: FLOW.state, MOTION: FLOW.MOTION }, to.id); } catch (x) { console.error('[d-h1] paintEdited', x); } }
  }
  function inlineEdit(ctx) {
    var el = ctx.el, kit = ctx.kit, M = ctx.MOTION;
    var reg = el._regions && el._regions.mid;
    if (!reg) return;
    var cover = kit.patch(el, Object.assign({ in: 'mid' }, ORIG_LINES), { from: { x: 456, y: 1000 } });
    var inp = document.createElement('textarea');
    inp.className = 'fl-field fl-kit';
    inp.value = ORIGINAL;
    inp.setAttribute('aria-label', 'Edit sentence');
    inp.spellcheck = false; inp.rows = 1;
    var s = inp.style;
    s.position = 'absolute'; s.boxSizing = 'border-box'; s.resize = 'none'; s.overflow = 'hidden'; s.outline = 'none'; s.margin = '0';
    s.left = (BOXO.x - reg.ox) + 'px'; s.top = (BOXO.y - reg.oy) + 'px'; s.width = BOXO.w + 'px'; s.height = BOXO.h + 'px';
    s.border = '1.5px solid #D1CAEA'; s.borderRadius = '8px'; s.padding = '6.5px 10px 0 10.5px';
    s.font = '400 16px/28px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';
    s.color = '#3A3632'; s.background = '#F1EAFC'; s.caretColor = '#5C54B7';
    s.pointerEvents = 'auto'; s.userSelect = 'text'; s.cursor = 'text';
    s.transition = ctx.reduced ? 'none' : 'height ' + M.grow + 'ms ' + M.growEase;
    reg.el.appendChild(inp);
    var shown = null;
    function sync() {
      s.height = '0px'; s.transition = 'none';
      var need = inp.scrollHeight > 46 ? 72 : 44;
      s.height = (inp._h || 44) + 'px'; void inp.offsetHeight;
      s.transition = ctx.reduced ? 'none' : 'height ' + M.grow + 'ms ' + M.growEase;
      s.height = need + 'px'; inp._h = need;
      var diff = inp.value !== ORIGINAL;
      if (diff !== shown) {
        shown = diff;
        cover.style.transition = ctx.reduced ? 'none' : 'opacity ' + M.replace + 'ms ' + M.replaceEase;
        cover.style.opacity = diff ? 0 : 1;
      }
    }
    sync();
    var done = false, demo = null;
    function stopDemo(complete) {
      if (!demo) return;
      clearTimeout(demo.t); demo = null;
      if (complete) { inp.value = ORIGINAL.slice(0, CUT_FROM) + TYPED + ORIGINAL.slice(CUT_TO); inp.setSelectionRange(inp.value.length, inp.value.length); sync(); }
    }
    function finish(save) {
      if (done || FLOW.current() !== ctx.screen) return;
      if (save) stopDemo(true); else stopDemo(false);
      done = true;
      document.removeEventListener('click', outside, true);
      if (save) keep();
      leave(el);
    }
    function outside(e) {
      if (e.target === inp) { stopDemo(true); return; }
      if (e.target.closest && e.target.closest('.fl-bar, .fl-qpanel, .fl-cat, .fl-restart')) return;
      var hd = e.target.closest && e.target.closest('.fl-hot');
      var hh = hd && hd._hot;
      if (hh && hh.edAct) return;
      if (hh && hh.to == null && !hh.fn && !hh.show && !hh.hide) return;
      if (hh) { stopDemo(true); keep(); done = true; document.removeEventListener('click', outside, true); return; }
      finish(true);
    }
    function keep() { if (inp.value.trim() && inp.value !== ORIGINAL) ctx.state.editedSentence = { text: inp.value, at: '16:32', via: '07i2' }; }
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.stopPropagation(); finish(true); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); return; }
      stopDemo(true);
      if (e.key === 'Home' || e.key === 'End' || e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        var at = (e.key === 'Home' || e.key === 'PageUp') ? 0 : inp.value.length;
        if (e.shiftKey) inp.setSelectionRange(Math.min(at, inp.selectionStart), Math.max(at, inp.selectionEnd)); else inp.setSelectionRange(at, at);
      }
    });
    inp.addEventListener('input', sync);
    document.addEventListener('click', outside, true);
    hotsWith(el, 'edAct').forEach(function (d) {
      d.addEventListener('pointerdown', function () { if (d._hot.edAct === 'cancel') stopDemo(false); });
      d.addEventListener('click', function (e) { e.stopPropagation(); finish(d._hot.edAct === 'save'); }, true);
    });
    setTimeout(function () {
      if (FLOW.current() !== ctx.screen || done) return;
      inp.focus({ preventScroll: true });
      inp.setSelectionRange(inp.value.length, inp.value.length);
      if (ctx.reverse || ctx.reduced) return;
      demo = { typing: false };
      demo.t = setTimeout(function () {
        if (!demo) return;
        inp.setSelectionRange(CUT_FROM, CUT_TO);
        demo.t = setTimeout(function () {
          if (!demo) return;
          demo.typing = true;
          inp.setRangeText('', CUT_FROM, CUT_TO, 'end'); sync();
          var i = 0;
          (function step() {
            if (!demo) return;
            if (i >= TYPED.length) { demo = null; inp.setSelectionRange(inp.value.length, inp.value.length); return; }
            var ch = TYPED.charAt(i++);
            var pos = CUT_FROM + i - 1;
            inp.setRangeText(ch, pos, pos, 'end'); sync();
            var dt = 1000 / M.typeCps * (1 + (Math.random() * 2 - 1) * M.typeJitter);
            if (ch === ',' || ch === ';') dt += M.typeComma;
            if (ch === '.') dt += M.typePeriod;
            demo.t = setTimeout(step, dt);
          })();
        }, 500);
      }, 600);
    }, 0);
    var obs = setInterval(function () { if (FLOW.current() !== ctx.screen) { clearInterval(obs); stopDemo(false); document.removeEventListener('click', outside, true); } }, 300);
  }

  var R_LINES = [[142, 168, 1238], [204, 218, 1273], [277, 302, 596], [320, 332, 712], [384, 393, 893], [422, 432, 690], [493, 518, 828], [538, 553, 1196], [570, 584, 1296], [602, 616, 986],
    [638, 653, 1226], [667, 689, 996], [706, 721, 1399], [740, 755, 1258], [774, 789, 1381], [802, 814, 728], [875, 900, 619], [920, 935, 1202], [954, 969, 1419], [982, 994, 685], [1016, 1031, 1319],
    [1089, 1114, 710], [1134, 1149, 877], [1168, 1183, 986], [1202, 1217, 878], [1236, 1251, 1048], [1270, 1285, 802], [1304, 1319, 817], [1338, 1353, 837], [1411, 1436, 817], [1476, 1494, 1089],
    [1506, 1517, 1246], [1537, 1550, 1202], [1559, 1573, 1238], [1594, 1604, 1094]];
  var PILL_FROM = {};
  PILL_FROM[ID.s07h] = ['img/40000772-187031.webp', 150]; PILL_FROM[ID.s07j] = ['img/40000772-197984.webp', 150];
  PILL_FROM[ID.s07h2] = ['img/40000793-558837.webp', 148]; PILL_FROM[ID.s07k] = ['img/40000772-189727.webp', 144];
  function paintPill07r(el, kit, fromId) {
    var p = PILL_FROM[fromId];
    if (!p || el._xhPill || !(el._regions && el._regions.mid)) return;
    el._xhPill = true;
    kit.patch(el, { x: 1134, y: 194, w: 154, h: 32, in: 'mid' }, { from: { x: 1300, y: 210 } });
    kit.crop(el, { src: p[0], rect: { x: 335, y: 192, w: p[1], h: 29 }, at: { x: 1136, y: 196 }, in: 'mid' });
  }
  var REV07R = {};
  REV07R[ID.s07h2] = [
    { line: { x: 464, y: 732, w: 969, h: 28 }, cut: 762, rev: { x: 48, y: 892, w: 161, h: 18 } },
    { line: { x: 464, y: 946, w: 938, h: 56 }, cut: 1004, rev: { x: 48, y: 1240, w: 161, h: 18 } }
  ];
  var REV_DY = 26, CH07R = 1760, TOP07R = 92;
  function shift07r(el, y) { var d = 0; (el._xhRev || []).forEach(function (R) { if (y >= R.cut) d += REV_DY; }); return d; }
  function paintReviewed07r(el, kit, fromId) {
    var list = REV07R[fromId], reg = el._regions && el._regions.mid;
    if (!list || el._xhRev || !reg) return;
    el._xhRev = list;
    var bottom = TOP07R + CH07R;
    reg.el.style.height = (CH07R + REV_DY * list.length) + 'px';
    list.forEach(function (R, i) {
      var end = i + 1 < list.length ? list[i + 1].cut : bottom, dy = REV_DY * (i + 1);
      kit.crop(el, { rect: { x: 416, y: R.cut, w: 1084, h: end - R.cut }, at: { x: 416, y: R.cut + dy }, in: 'mid' });
      kit.cover(el, { x: 416, y: R.cut + dy - REV_DY, w: 1084, h: REV_DY, in: 'mid' }, '#FFFFFF');
    });
    list.forEach(function (R, i) {
      var dy = REV_DY * i;
      var c = kit.crop(el, { rect: R.line, at: { x: R.line.x, y: R.line.y + dy }, in: 'mid' });
      c.style.filter = 'grayscale(1) contrast(2.4)';
      kit.crop(el, { src: 'img/40000793-558837.webp', rect: R.rev, at: { x: 464, y: R.cut + dy + 2 }, in: 'mid' });
    });
  }
  function toEdit(c) {
    if (!c.reverse && c.inEl) { paintPill07r(c.inEl, c.kit, c.from && c.from.id); paintReviewed07r(c.inEl, c.kit, c.from && c.from.id); }
    var top = c.reverse ? c.outEl : c.inEl;
    return c.anim(top, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], c.ms || c.MOTION.fade);
  }
  function editMode(ctx) {
    var el = ctx.el, kit = ctx.kit, reg = el._regions && el._regions.mid;
    if (!reg) return;
    if (!ctx.reverse) { paintPill07r(el, kit, ctx.from && ctx.from.id); paintReviewed07r(el, kit, ctx.from && ctx.from.id); }
    var IMG07 = 'img/40000763-136607.webp';
    function from07(x, w) { return kit.crop(el, { src: IMG07, rect: { x: x - 416, y: 663 - 92, w: w, h: 30 }, at: { x: x, y: 663 }, in: 'mid' }); }
    from07(993, 2);
    var caret = kit.caret(el, { x: 993, y: 668, h: 20, w: 2, color: '#5C54B7', in: 'mid' });
    var plain = null;
    reg.view.style.cursor = 'text';
    reg.el.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.fl-hot')) return;
      var rr = reg.view.getBoundingClientRect(), k = rr.width / reg.r.w;
      var y = (e.clientY - rr.top) / k + reg.view.scrollTop + reg.r.y;
      var best = null;
      R_LINES.forEach(function (L) { var o = shift07r(el, L[0]), d = y < L[0] + o ? L[0] + o - y : y > L[1] + o ? y - L[1] - o : 0; if (d < 12 && (!best || d < best.d)) best = { d: d, L: L }; });
      if (!best) return;
      var L = best.L, mid_ = (L[0] + L[1]) / 2;
      var sh = shift07r(el, L[0]); if (sh) mid_ += sh;
      caret.moveTo(L[2] + 1, Math.round(mid_ - 10));
      if (!plain) {
        plain = from07(936, 61);
        caret.el.parentNode.appendChild(caret.el);
        if (!ctx.reduced) plain.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ctx.MOTION.replaceIn, easing: 'ease-out', fill: 'both' });
      }
    });
  }

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'd-h1-review-edit',
    screens: [
      { id: ID.s07f, alias: '07f', name: '07f 结果页 · 原件 · 从来源点进来 · 右栏还在', w: 1512, h: 1594, group: GS,
        img: 'img/40000793-548137__c0_0_1512_982.webp',
        regions: orig('img/40000793-551437.webp'),
        hotspots: [].concat(
          [{ x: 1144, y: 147, w: 340, h: 91, kind: 'card', fn: ACT, tab: false, label: '1 · Handwritten notes（正在看）' }],
          SRC_NAMES.slice(1).map(function (n, i) { return { x: 1144, y: 247 + i * 100, w: 340, h: 91, kind: 'card', tip: n, label: (i + 2) + ' · ' + n + '（不接）' }; }),
          [{ x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', tip: 'Close', label: '来源栏 ✕（不接）' }],
          dockFull('I40000793:551927', ID.s07f2),
          [{ on: 'key', key: 'Escape', to: ID.s07n, t: 'swap', region: [{ x: 416, y: 40, w: 712, h: 942 }], keepScroll: false }]) },
      { id: ID.s07f2, alias: '07f2', name: '07f2 结果页 · 原件 · 点了 Review 组件 · 右栏换成这一条', w: 1512, h: 1594, group: GS,
        img: 'img/40000793-551991__c0_0_1512_982.webp',
        regions: orig('img/40000793-554861.webp'),
        hotspots: [
          { node: 'I40000793:554821;40000247:65233', x: 1166, y: 446, w: 90, h: 28, kind: 'link', to: ID.s07g, t: 'custom', fn: toOriginal('photo2'), openOriginal: 'photo2', label: 'Open original（Photo 2）' },
          { x: 1166, y: 606, w: 90, h: 28, kind: 'link', to: ID.s07g, t: 'custom', fn: toOriginal('lease'), openOriginal: 'lease', label: 'Open original（Lease §12.3）' }
        ].concat(cardButtons(['40000793:554827', '40000793:554828', '40000793:554829'], false), railTips([745, 845]),
          [{ x: 1154, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Previous', label: '栏底 ‹（不接；返修 FH D157 乙）' },
           { x: 1438, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Next', label: '栏底 ›（不接）' },
           { on: 'key', key: 'Escape', to: ID.s07d, t: 'swap', region: [{ x: 416, y: 40, w: 712, h: 942 }], keepScroll: false }]) },
      { id: ID.s07g, alias: '07g', name: '07g 结果页 · 原件 · 已看来源 · 右栏还在', w: 1512, h: 1594, main: 35, group: G,
        img: 'img/40000793-555394__c0_0_1512_982.webp',
        regions: orig('img/40000793-558264.webp', { ch: 1380, scroll: 523 }),
        fn: s07gFn,
        hotspots: [
          { x: 1166, y: 446, w: 90, h: 28, kind: 'link', fn: ACT, hcOpen: 'photo2', label: 'Open original（Photo 2，不换屏：滚到那一行）' },
          { x: 1166, y: 606, w: 90, h: 28, kind: 'link', fn: ACT, hcOpen: 'lease', label: 'Open original（Lease，不换屏：滚到 §12.3）' }
        ].concat(cardButtons(['40000793:558230', '40000793:558231', '40000793:558232'], true), railTips([745, 845]),
          [{ x: 1154, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Previous', label: '栏底 ‹（不接；返修 FH D157 乙）' },
           { x: 1438, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Next', label: '栏底 ›（不接）' },
           { on: 'key', key: 'Escape', to: 'back', fallback: ID.s07d, label: 'Esc 回上一屏' }]) },

      { id: ID.s07h2, alias: '07h2', name: '07h2 结果页 · 核完 2 条', w: 1512, h: 2258, main: 36.5, group: G,
        img: 'img/40000793-558798__c0_0_1512_982.webp',
        regions: mid(R07d, 'img/40000793-558837.webp', 2136),
        fn: s07h2Fn,
        hotspots: [
          { node: '40000793:561557', x: 1160, y: 301, w: 120, h: 32, kind: 'primary', radius: 'half', to: ID.s07k, t: 'custom', fn: TO07K, main: true, label: 'Mark reviewed（Deadline or next step）' },
          { x: 1286, y: 301, w: 53, h: 32, kind: 'pill', tip: 'Edit this point', label: 'Edit（不接）' },
          { x: 1345, y: 301, w: 78, h: 32, kind: 'pill', tip: 'Dismiss this point', label: 'Dismiss（不接）' }
        ].concat(railTips([])) },

      { id: ID.s07i2, alias: '07i2', name: '07i2 结果页 · 改这一句 · 在正文里原地改', w: 1512, h: 1943, group: G,
        img: 'img/40000793-542534__c0_0_1512_982.webp',
        regions: mid(R07, 'img/40000793-542573.webp', 1836, { scroll: 526 }),
        autoScroll: false,
        fn: inlineEdit,
        hotspots: [
          { node: 'I40000793:542848;40000247:65198', x: 466, y: 1050, w: 71, h: 26, in: 'mid', kind: 'primary', radius: 'half', edAct: 'save', to: 'back', fallback: ID.s07, label: '✓ Save' },
          { node: 'I40000793:542848;40000247:65203', x: 545, y: 1050, w: 64, h: 26, in: 'mid', kind: 'pill', edAct: 'cancel', to: 'back', fallback: ID.s07, label: 'Cancel' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID.s07 }
        ] },
      { id: ID.s07r, alias: '07r', name: '07r 结果页 · 编辑模式 · 全文可改', w: 1512, h: 1864, group: G,
        img: 'img/40000793-545429__c0_0_1512_982.webp',
        regions: mid(R07, 'img/40000793-545465.webp', 1760),
        fn: editMode,
        hotspots: [
          { node: '40000793:548029', x: 1193, y: 52, w: 70, h: 32, kind: 'pill', fn: ACT, label: 'Undo（不换屏，只给按下）' },
          { node: '40000793:548036', x: 1271, y: 52, w: 68, h: 32, tip: 'Nothing to redo', label: 'Redo（灰：没有可重做的）' },
          { node: '40000793:548050', x: 1356, y: 52, w: 61, h: 32, kind: 'pill', to: 'back', fallback: ID.s07d, label: 'Cancel' },
          { node: '40000793:548057', x: 1425, y: 52, w: 67, h: 32, kind: 'primary', radius: 'half', to: 'back', fallback: ID.s07d, label: '✓ Save' },
          { x: 428, y: 52, w: 32, h: 32, kind: 'icon', tip: 'Hide sidebar', label: '列表开关（不接）' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID.s07d }
        ] }
    ],
    extraHotspots: (function () {
      var ex = {};
      Object.keys(TB).forEach(function (id) { var h = toolbar(id); if (h.length) ex[id] = h; });
      ex[ID.s07n] = ex[ID.s07n].concat(dockFull('I40000795:561574', ID.s07d));
      ex[ID.s08d] = ex[ID.s08d].concat(dockFull('I40000795:561603', ID.s07d));
      return ex;
    })()
  });

  var FB = {
    'img/40000763-136607.webp': 1794, 'img/40000772-242001.webp': 1794, 'img/40000772-244606.webp': 1794, 'img/40000772-271069.webp': 1794,
    'img/40000772-179133.webp': 2126, 'img/40000772-258454.webp': 2126, 'img/40000772-274051.webp': 2126, 'img/40000772-187031.webp': 2114,
    'img/40000772-189727.webp': 2158, 'img/40000772-195269.webp': 2168, 'img/40000772-197984.webp': 2058, 'img/40000772-200706.webp': 2124,
    'img/40000775-313422.webp': 1830, 'img/40000793-542573.webp': 1836, 'img/40000793-545465.webp': 1760, 'img/40000793-558837.webp': 2136
  };
  var thanked = false;
  window.addEventListener('flow:restart', function () { thanked = false; });
  var DOWN_TEXT = 'Thanks — we’ll look at this.';
  function downText(ctx, L) {
    var lay = (ctx.screen.layers || []).filter(function (l) { return l.id === 'fbThanks'; })[0];
    if (!lay) return null;
    var t = ctx.kit.text(ctx.el, { x: lay.x + 108, y: lay.y + 18, w: 200, h: 18, in: lay.in }, DOWN_TEXT,
      { size: 13, weight: 600, color: '#808080', lineHeight: 18, bg: '#FFFFFF', letterSpacing: -0.08 });
    t.style.paddingLeft = '1px';
    if (L && L.parentNode) L.parentNode.appendChild(t);
    return t;
  }
  function fbFn(prev) {
    return function (ctx) {
      if (prev) prev(ctx);
      var L = ctx.layers && ctx.layers.fbThanks;
      if (!L) return;
      function drop() {
        [].forEach.call(ctx.el.querySelectorAll('.fl-hot'), function (x) { if (x._hot && (x._hot.fbThumb || x._hot.fbPin)) x.remove(); });
        ctx.el._hots = ctx.el._hots.filter(function (x) { return !(x._hot && (x._hot.fbThumb || x._hot.fbPin)); });
      }
      if (thanked) { if (thanked === 'down') downText(ctx, L); drop(); return; }
      hotsWith(ctx.el, 'fbThumb').forEach(function (d) {
        d.addEventListener('click', function () {
          if (thanked) return;
          var h = d._hot, kit = ctx.kit, M = ctx.MOTION, red = ctx.reduced;
          thanked = h.fbDown ? 'down' : 'up';
          var g = kit.crop(ctx.el, { src: 'self', rect: { x: h.x + 6, y: h.y + 6, w: 20, h: 20 }, in: h.in });
          g.style.mixBlendMode = 'multiply';
          if (!red) g.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)', offset: .6 }, { transform: 'none' }], { duration: M.pressMs, easing: 'cubic-bezier(.2,.8,.2,1)' });
          var row = { x: 482, y: h.y - 11, w: 254, h: 76, in: h.in };
          setTimeout(function () {
            var cv = kit.patch(ctx.el, row, { from: { x: row.x + 4, y: row.y + 30 } });
            var j = red ? Promise.resolve() : cv.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.replaceOut, easing: M.replaceEase, fill: 'both' }).finished;
            j.then(function () {
              L.parentNode.appendChild(L);
              L.style.opacity = 1;
              var tx = thanked === 'down' ? downText(ctx, L) : null;
              [L, tx].forEach(function (n) {
                if (n && !red) n.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: M.replaceIn, easing: M.replaceEase, fill: 'both' });
              });
              drop();
            });
          }, red ? 0 : 80);
        });
      });
    };
  }
  (window.FLOW_SEGMENTS || []).forEach(function (seg) {
    (seg.screens || []).forEach(function (s) {
      (s.regions || []).forEach(function (r) {
        var H = FB[r.img];
        if (!H || r.ch !== H) return;
        var Q = H - 171, y0 = (r.cy != null ? r.cy : r.y);
        r.ch = Q + 90; r.cut = true;
        var lay = { id: 'fbThanks', node: 'Thanks, noted.', in: r.id, x: 416, y: y0 + Q + 2, w: 320, h: 76, img: 'img/fb-thanks.webp' };
        Object.defineProperty(lay, 'hidden', { get: function () { return !thanked; }, enumerable: true });
        s.layers = (s.layers || []).concat([lay]);
        s.hotspots = (s.hotspots || []).concat([
          { node: '固定到笔记', fbPin: true, x: 444, y: y0 + Q + 13, w: 32, h: 32, in: r.id, kind: 'icon', tip: 'Pin to note', label: '图钉（不接）' },
          { node: 'thumb up', fbThumb: true, x: 645, y: y0 + Q + 13, w: 32, h: 32, in: r.id, kind: 'icon', fn: ACT, tip: 'Good organization', label: '👍（换成 Thanks, noted.）' },
          { node: 'thumb down', fbThumb: true, fbDown: true, x: 685, y: y0 + Q + 13, w: 32, h: 32, in: r.id, kind: 'icon', fn: ACT, tip: 'Needs work', label: '👎（换成 Thanks — we’ll look at this.）' }
        ]);
        s.fn = fbFn(s.fn);
        s.fbDone = true;
      });
    });
  });
})();
