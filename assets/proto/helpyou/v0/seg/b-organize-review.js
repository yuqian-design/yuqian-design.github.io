(function () {
  var R07 = { x: 416, y: 92, w: 1084, h: 890 };
  var R07d = { x: 416, y: 92, w: 712, h: 890 };
  function mid(base, img, ch) {
    return [{ id: 'mid', x: base.x, y: base.y, w: base.w, h: base.h, img: img, cx: 416, cy: 92, cw: base.w, ch: ch }];
  }
  function MO() { return (window.FLOW && FLOW.MOTION) || {}; }
  function inset(r, VW, VH, rad) { return 'inset(' + r.y + 'px ' + (VW - r.x - r.w) + 'px ' + Math.max(0, VH - r.y - r.h) + 'px ' + r.x + 'px' + (rad ? ' round ' + rad + 'px' : '') + ')'; }
  function hotsWith(el, key) { return [].filter.call(el.querySelectorAll('.fl-hot'), function (d) { return d._hot && d._hot[key] != null; }); }
  function here(ctx) { return window.FLOW && FLOW.current() === ctx.screen && ctx.el.isConnected; }
  var ACT = function () {};

  var ID = {
    s06: '40000772:161618', s06fold: '40000772:174639', s06done: '40000772:182560', s06b: '40000772:205636',
    s06c: '40000772:251730', s06d: '40000775:308927', s06pilot: '40000763:146766',
    s07: '40000763:136571', s07d: '40000772:179097', s07h: '40000772:186995', s07i: '40000772:195233',
    s07j: '40000772:197948', s07k: '40000772:189691', s07l: '40000772:200670', s07q: '40000775:313386',
    input5: '40000775:301837',
    s07c: '40000772:244570', s07b: '40000772:241965', s07n: '40000772:258417',
    s07g: '40000793:555394', s07h2: '40000793:558798', s07i2: '40000793:542534', s07f2: '40000793:551991'
  };
  var PANEL = { x: 496, y: 40, w: 520, h: 500 };
  var BOTTOM = { x: 512, y: 420, w: 488, h: 60 };
  var SIDE = { x: 1128, y: 92, w: 372, h: 878 };
  var G3 = '场景一 · 3 整理中', G4 = '场景一 · 4 看结果、逐条核';
  var PANEL_SHAPE = { x: 496, y: 56, w: 520, h: 448, r: 24 }, CAPSULE = { x: 566, y: 56, w: 380, h: 56, r: 20 };

  var ORG = {
    total: 4000,
    R: { start: 0, steps: [[0, 40], [260, 52], [520, 58], [820, 80], [1100, 100]], done: 1350 },
    I: { start: 1350, steps: [[1350, 0], [1600, 22], [2050, 40], [2300, 71], [2600, 100]], done: 2850 },
    C: { start: 2850, steps: [[2850, 0], [3050, 34], [3350, 58], [3700, 100]], done: 3950 }
  };
  function orgElapsed(state) { return state.hbOrgT0 ? Date.now() - state.hbOrgT0 : 0; }
  function orgLeft(state) { return state && state.hbOrgT0 ? Math.max(300, ORG.total - orgElapsed(state)) : ORG.total; }
  function progAt(steps, t) {
    if (t <= steps[0][0]) return steps[0][1];
    for (var j = 1; j < steps.length; j++) if (t <= steps[j][0]) {
      var a = steps[j - 1], b = steps[j], k = (t - a[0]) / (b[0] - a[0]);
      k = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      return a[1] + (b[1] - a[1]) * k;
    }
    return steps[steps.length - 1][1];
  }
  var PROG = { R: 0, I: 0, C: 0 };
  var ITEMS = {
    R: { icon: { x: 536, y: 240, w: 44, h: 56 }, label: { x: 576, y: 270, w: 180, h: 20 },
      doneIcon: { src: ID.s06done, rect: { x: 536, y: 240, w: 44, h: 56 } }, doneLabel: { src: ID.s06done, rect: { x: 576, y: 270, w: 180, h: 20 } } },
    I: { icon: { x: 768, y: 240, w: 44, h: 56 }, label: { x: 808, y: 270, w: 180, h: 20 }, bars: { x: 806, y: 270, w: 142, h: 26 },
      doneIcon: { src: ID.s06done, rect: { x: 768, y: 240, w: 44, h: 56 } }, doneLabel: { src: ID.s06done, rect: { x: 808, y: 270, w: 180, h: 20 } },
      readText: 'Reading the report',
      spark: { rect: { x: 558, y: 274, w: 16, h: 16 }, at: { x: 790, y: 274 } } },
    C: { icon: { x: 536, y: 304, w: 44, h: 52 }, label: { x: 576, y: 354, w: 180, h: 20 }, bars: { x: 574, y: 354, w: 142, h: 26 },
      readIcon: { src: ID.s06c, rect: { x: 536, y: 324, w: 44, h: 52 } }, readLabel: { src: ID.s06c, rect: { x: 576, y: 374, w: 180, h: 20 } },
      doneIcon: { src: ID.s06d, rect: { x: 536, y: 324, w: 44, h: 52 } }, doneLabel: { src: ID.s06d, rect: { x: 576, y: 374, w: 180, h: 20 } } }
  };
  var GOLD = '#7A5C0E';
  var BAR = { R: { x: 576, y: 300 }, I: { x: 808, y: 300 }, C: { x: 576, y: 384 } }, BAR_W = 172, BAR_TRACK = '#EEEEEE', BAR_DONE = '#5E54B7';
  function s06Fn(ctx) {
    var el = ctx.el, kit = ctx.kit, st = ctx.state, M = ctx.MOTION;
    var fromId = ctx.from && ctx.from.id;
    var cont = st.hbOrgT0 && (fromId === ID.s06fold || fromId === ID.s06b || ctx.reverse);
    if (!cont) st.hbOrgT0 = Date.now();
    if (ctx.reduced) return;
    var t0 = orgElapsed(st);
    var ez = { easing: M.replaceEase, fill: 'both' };
    function fadeIn(n, ms, delay) { if (ms <= 0) return; n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay: delay || 0, easing: M.replaceEase, fill: 'backwards' }); }
    function crop(src, rect, at) { return kit.crop(el, { src: src, rect: rect, at: at }); }
    function bar(key) {
      var b = BAR[key], r = { x: b.x, y: b.y, w: BAR_W, h: 2 };
      var track = kit.text(el, r, '', { bg: BAR_TRACK }); track.style.borderRadius = '1px';
      var fill = kit.text(el, { x: b.x, y: b.y, w: 0, h: 2 }, '', { bg: GOLD }); fill.style.borderRadius = '1px';
      return { fill: fill, done: function (ms) {
        fill.style.width = BAR_W + 'px';
        if (ms > 0) fill.animate([{ backgroundColor: GOLD }, { backgroundColor: BAR_DONE }], { duration: ms, easing: M.replaceEase });
        fill.style.background = BAR_DONE;
      } };
    }
    var BARS = {};
    function meter(key, make) {
      var lab = make(), fill = BARS[key].fill;
      var S = ORG[key].steps, end = S[S.length - 1][0];
      function paint() {
        if (!here(ctx) || PROG[key] >= 100) return;
        var t = orgElapsed(st), v = progAt(S, t);
        PROG[key] = Math.min(v, 99.9);
        fill.style.width = (BAR_W * v / 100).toFixed(1) + 'px';
        if (t < end) requestAnimationFrame(paint);
      }
      paint();
      return [lab];
    }
    function pending(it) {
      kit.patch(el, it.bars, { from: { x: it.bars.x + it.bars.w + 6, y: it.bars.y + 4 } });
      var b = crop('self', it.bars);
      b.animate([{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: M.pulse, iterations: Infinity, easing: M.pulseEase });
      return b;
    }
    function startReading(key, ms) {
      var it = ITEMS[key], nodes = [];
      if (key === 'R') {
        kit.patch(el, it.label, { from: { x: it.label.x - 4, y: it.label.y + 10 } });
        nodes = meter('R', function () { return crop('self', it.label); });
        return nodes;
      }
      nodes.push(kit.patch(el, it.bars, { from: { x: it.bars.x + it.bars.w + 6, y: it.bars.y + 4 } }));
      if (key === 'I') {
        nodes = nodes.concat(meter('I', function () { return kit.text(el, { x: 808, y: 272, w: 172, h: 16 }, it.readText, { size: 12, color: GOLD, lineHeight: 16 }); }));
        nodes.push(crop('self', it.spark.rect, it.spark.at));
      } else {
        nodes = nodes.concat(meter('C', function () { return crop(it.readLabel.src, it.readLabel.rect, it.label); }));
        nodes.push(crop(it.readIcon.src, it.readIcon.rect, it.icon));
      }
      nodes.forEach(function (n) { fadeIn(n, ms); });
      return nodes;
    }
    function finish(key, ms) {
      var it = ITEMS[key];
      kit.patch(el, it.label, { from: { x: it.label.x - 4, y: it.label.y + 10 } });
      var a = crop(it.doneLabel.src, it.doneLabel.rect, it.label), b = crop(it.doneIcon.src, it.doneIcon.rect, it.icon);
      fadeIn(a, ms); fadeIn(b, ms);
      PROG[key] = 100;
      BARS[key].done(ms ? M.replace : 0);
    }
    var bars = {};
    ['R', 'I', 'C'].forEach(function (key) { BARS[key] = bar(key); });
    ['R', 'I', 'C'].forEach(function (key) {
      var o = ORG[key];
      if (t0 >= o.done) { finish(key, 0); return; }
      if (key !== 'R' && t0 < o.start) bars[key] = pending(ITEMS[key]);
      if (t0 >= o.start) startReading(key, 0);
      else ctx.tl.at(o.start - t0, function (fast) { if (bars[key]) { bars[key].getAnimations().forEach(function (a) { a.cancel(); }); bars[key].remove(); } startReading(key, fast ? 0 : M.replace); });
      ctx.tl.at(o.done - t0, function (fast) { finish(key, fast ? 0 : M.replaceIn); });
    });
  }
  var FOLD_NAMES = [[0, '2 of 5', null], [1350, '3 of 5', 'Inspection report'], [2850, '4 of 5', 'Claude chat']];
  var FOLD_BG = 'linear-gradient(180deg,#EEE4EC,#F1E7E7)';
  function s06foldFn(ctx) {
    var el = ctx.el, kit = ctx.kit, st = ctx.state;
    if (!st.hbOrgT0) st.hbOrgT0 = Date.now();
    if (ctx.reduced) return;
    var t0 = orgElapsed(st), cnt = null, name = null;
    function show(i, anim) {
      var f = FOLD_NAMES[i];
      if (!cnt) {
        cnt = kit.text(el, { x: 654, y: 76, w: 40, h: 16 }, FOLD_NAMES[0][1], { size: 13, weight: 590, color: '#524E49', lineHeight: 16, bg: FOLD_BG });
        cnt.style.paddingLeft = '2px';
        name = kit.text(el, { x: 765, y: 74, w: 104, h: 20 }, 'Repair estimates', { size: 14, weight: 510, color: '#262320', lineHeight: 20, bg: FOLD_BG });
        name.style.overflow = 'hidden'; name.style.textOverflow = 'ellipsis';
      }
      var op = anim ? { seq: true } : { fade: 0 };
      if (cnt.value !== f[1]) cnt.set(f[1], op);
      if (f[2] && name.value !== f[2]) name.set(f[2], op);
    }
    for (var i = FOLD_NAMES.length - 1; i > 0; i--) if (t0 >= FOLD_NAMES[i][0]) { show(i, false); break; }
    FOLD_NAMES.forEach(function (f, i) { if (i && t0 < f[0]) ctx.tl.at(f[0] - t0, function (fast) { show(i, !fast); }); });
  }
  function orgTimer(to, label, main) {
    var h = { on: 'timer', to: to, t: 'swap', region: PANEL, label: label };
    if (main) h.main = true;
    Object.defineProperty(h, 'ms', { get: function () { return orgLeft(window.FLOW && FLOW.state); }, enumerable: true });
    return h;
  }

  var CLIP06 = { x: 496, y: 56, w: 520, h: 440, r: 24 }, CLIP07 = { x: 416, y: 92, w: 1084, h: 890 };
  function expand07(c) {
    var M = c.MOTION, VW = c.VW, VH = c.VH;
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    function ins(r) { return 'inset(' + r.y + 'px ' + (VW - r.x - r.w) + 'px ' + (VH - r.y - r.h) + 'px ' + r.x + 'px round ' + (r.r || 0) + 'px)'; }
    var back = c.snapshot(c.outEl);
    back.style.zIndex = 50; back.style.pointerEvents = 'none';
    var shape = document.createElement('div');
    shape.className = 'fl-clone';
    shape.style.cssText = 'position:absolute;left:0;top:0;width:' + VW + 'px;height:' + VH + 'px;z-index:55;overflow:hidden;background:#FFFFFF;pointer-events:none';
    c.stage.appendChild(shape);
    var mark = document.createElement('i'); shape.appendChild(mark);
    var nc = c.snapshot(c.inEl, mark), oc = c.snapshot(c.outEl, mark);
    oc.style.zIndex = ''; nc.style.zIndex = ''; nc.style.opacity = 0;
    var ms = M.panel;
    return Promise.all([
      c.anim(shape, [{ clipPath: ins(CLIP06) }, { clipPath: ins(CLIP07) }], ms, { easing: M.panelEase }),
      c.anim(oc, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { easing: 'ease-in', fill: 'forwards' }),
      c.anim(nc, [{ opacity: 0 }, { opacity: 1 }], M.replaceIn, { delay: M.replaceOut * .8, easing: 'ease-out', fill: 'forwards' }),
      c.anim(back, [{ opacity: 1 }, { opacity: 0 }], M.replace, { easing: 'ease-out', fill: 'forwards' })
    ]);
  }
  var BLOCKS07 = [{ x: 416, y: 258, w: 1084, h: 200 }, { x: 416, y: 474, w: 1084, h: 354 }, { x: 416, y: 856, w: 1084, h: 200 }];
  var BLOCKS07Q = [{ x: 416, y: 294, w: 1084, h: 200 }, { x: 416, y: 510, w: 1084, h: 354 }, { x: 416, y: 892, w: 1084, h: 200 }];
  function gather(panelH, blocks) {
    return function (c) {
      var M = c.MOTION;
      if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
      var P = { x: 496, y: 56, w: 520, h: panelH }, T = { x: 1124, y: 68 };
      var g = c.outEl.cloneNode(true);
      g.classList.add('fl-clone');
      g.style.clipPath = inset(P, c.VW, c.VH);
      g.style.transformOrigin = (P.x + P.w / 2) + 'px ' + (P.y + P.h / 2) + 'px';
      c.stage.appendChild(g);
      var dx = T.x - (P.x + P.w / 2), dy = T.y - (P.y + P.h / 2);
      var jobs = [
        c.anim(g, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.06)', opacity: 0 }], M.morph + 160),
        c.anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], M.fade, { delay: 80 })
      ];
      var tmp = [];
      (blocks || []).slice(0, M.listMax || 6).forEach(function (b, i) {
        var r = { x: b.x, y: b.y, w: b.w, h: b.h, in: 'mid' };
        var cv = c.kit.patch(c.inEl, r, { from: { x: b.x + 4, y: b.y + 4 } });
        var cp = c.kit.crop(c.inEl, { src: 'self', in: 'mid', rect: r });
        cp.style.opacity = 0;
        tmp.push(cv, cp);
        jobs.push(c.anim(cp, [{ opacity: 0, transform: 'translateY(' + M.listShift + 'px)' }, { opacity: 1, transform: 'none' }], M.listItem,
          { delay: 200 + i * M.listGap, easing: M.listEase, fill: 'forwards' }));
      });
      return Promise.all(jobs).then(function () { g.remove(); tmp.forEach(function (n) { n.remove(); }); });
    };
  }

  function stepFx(spec) {
    return function (c) {
      var M = c.MOTION, out = c.outEl, inn = c.inEl, st = c.stage, VW = c.VW, VH = c.VH;
      if (c.reverse || !out) return c.anim(out || inn, [{ opacity: 1 }, { opacity: 0 }], M.fade);
      if (spec.before) spec.before(c);
      if (spec.keepScroll) c.copyScroll(out, inn);
      out.style.zIndex = 2;
      var z = 3, jobs = [], PE = M.panelEase, RE = M.replaceEase;
      function cover(r, color) {
        var d = document.createElement('div');
        d.className = 'fl-clone';
        d.style.cssText = 'position:absolute;left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;background:' + color + ';z-index:' + (z++) + ';pointer-events:none';
        st.appendChild(d); return d;
      }
      function piece(src, r, rad) {
        var s = c.snapshot(src);
        s.style.clipPath = inset(c.viewRect(src, r), VW, VH, rad);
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
      cover(spec.col, '#FFFFFF');
      var g = piece(out, spec.gone, 14), gv = c.viewRect(out, spec.gone);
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
        jobs.push(c.anim(p2, [{ opacity: 0, clipPath: inset(v0, VW, VH, 14) }, { opacity: 1, clipPath: inset(v0, VW, VH, 14), offset: 0.3 }, { opacity: 1, clipPath: inset(v2, VW, VH, 14) }], M.replaceIn + 40, { delay: gr.at, easing: PE }));
      }
      (spec.newMoves || []).forEach(function (m) {
        var p = piece(inn, m.r, 14), total = m.path[m.path.length - 1][0];
        var kf = m.path.map(function (s) { return { transform: s[1] ? 'translateY(' + s[1] + 'px)' : 'none', offset: s[0] / total, easing: PE }; });
        jobs.push(c.anim(p, kf, total, { easing: 'linear' }));
      });
      (spec.swaps || []).forEach(function (s) { seqSwap(s.r, s.at || 0, s.bg); });
      (spec.fades || []).forEach(function (s) { cover(s.r, '#FFFFFF'); var o = piece(out, s.r); fadeIn(s.r, 0, s.ms || M.replace); jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], s.ms || M.replace, { easing: RE })); });
      (spec.crosses || []).forEach(function (s) { piece(inn, s.r); var o = piece(out, s.r); jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], s.ms || M.replace, { easing: RE })); });
      return Promise.all(jobs);
    };
  }
  var HEAD = { x: 1214, y: 106, w: 128, h: 28 };
  var DOCK_ROW = { x: 1150, y: 926, w: 300, h: 32 };
  var MIDV = { x: 416, y: 92, w: 712, h: 890 };
  var COL07D = {
    col: { x: 1130, y: 140, w: 364, h: 778 },
    gone: { x: 1143, y: 146, w: 342, h: 574 },
    oldMoves: [{ r: { x: 1143, y: 726, w: 342, h: 94 }, dy: -580, fadeAt: 300 }],
    grow: { r: { x: 1143, y: 146, w: 342, h: 424 }, from: 94, at: 240 },
    newMoves: [{ r: { x: 1143, y: 575, w: 342, h: 94 }, path: [[0, 252], [240, -328], [440, 0]] }],
    swaps: [{ r: HEAD, at: 120 }, { r: DOCK_ROW, at: 240 }],
    crosses: [{ r: MIDV }],
    keepScroll: true
  };
  function withSpec(base, extra) { var o = {}, k; for (k in base) o[k] = base[k]; for (k in extra) o[k] = extra[k]; return o; }
  var TO07H = stepFx(COL07D);
  var TO07H2 = stepFx({
    col: { x: 1130, y: 140, w: 364, h: 778 },
    gone: { x: 1143, y: 146, w: 342, h: 424 },
    oldMoves: [{ r: { x: 1143, y: 575, w: 342, h: 94 }, dy: -429, fadeAt: 300 }],
    grow: { r: { x: 1143, y: 146, w: 342, h: 204 }, from: 94, at: 240 },
    swaps: [{ r: HEAD, at: 120 }, { r: DOCK_ROW, at: 240 }],
    crosses: [{ r: MIDV }],
    keepScroll: true
  });
  var TO07J = stepFx(withSpec(COL07D, { before: function (c) { prepareStrike(c.inEl, c.kit); } }));
  function sidebarHot(o) { o.t = 'sidebar'; o.panel = SIDE; return o; }

  var STRIKE = { strip: { x: 462, y: 1236, w: 462, h: 3 }, above: { x: 462, y: 1233, w: 462, h: 3 }, row: { x: 460, y: 1250, w: 120, h: 24 } };
  function prepareStrike(el, kit) {
    if (el._hbStrike) return el._hbStrike;
    var s = {};
    s.clean = kit.crop(el, { src: 'self', in: 'mid', rect: STRIKE.above, at: STRIKE.strip });
    s.line = kit.crop(el, { src: 'self', in: 'mid', rect: STRIKE.strip });
    s.line.style.clipPath = 'inset(0 100% 0 0)';
    s.row = kit.patch(el, { x: STRIKE.row.x, y: STRIKE.row.y, w: STRIKE.row.w, h: STRIKE.row.h, in: 'mid' }, { from: { x: 456, y: 1262 } });
    el._hbStrike = s;
    return s;
  }
  function playStrike(el, M, reduced) {
    var s = el._hbStrike;
    if (!s) return Promise.resolve();
    var ms = reduced ? 0 : M.collapse;
    var a = s.line.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: ms, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished;
    return a.then(function () {
      return s.row.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced ? 0 : M.replace, easing: M.replaceEase, fill: 'forwards' }).finished;
    }).then(function () { s.clean.remove(); s.line.remove(); s.row.remove(); el._hbStrike = null; });
  }
  function undoFx(c) {
    var M = c.MOTION, out = c.outEl, inn = c.inEl, VW = c.VW, VH = c.VH;
    if (c.reverse || !out) return c.anim(out || inn, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    c.copyScroll(out, inn);
    out.style.zIndex = 2;
    var kit = c.kit, z = 3, jobs = [], PE = M.panelEase, RE = M.replaceEase;
    var s = { clean: kit.crop(out, { src: 'self', in: 'mid', rect: STRIKE.above, at: STRIKE.strip }), line: kit.crop(out, { src: 'self', in: 'mid', rect: STRIKE.strip }) };
    var row = kit.patch(out, { x: STRIKE.row.x, y: STRIKE.row.y, w: STRIKE.row.w, h: STRIKE.row.h, in: 'mid' }, { from: { x: 456, y: 1262 } });
    row.style.opacity = 0;
    jobs.push(s.line.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 100% 0 0)' }], { duration: M.collapse, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished);
    jobs.push(row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.replaceOut, easing: RE, fill: 'forwards' }).finished);
    function cover(r) {
      var d = document.createElement('div');
      d.className = 'fl-clone';
      d.style.cssText = 'position:absolute;left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;background:#FFFFFF;z-index:' + (z++) + ';pointer-events:none';
      c.stage.appendChild(d); return d;
    }
    function piece(src, r, rad) {
      var p = c.snapshot(src);
      p.style.clipPath = inset(c.viewRect(src, r), VW, VH, rad);
      p.style.zIndex = z++; p.style.pointerEvents = 'none';
      return p;
    }
    var at = M.collapse;
    cover({ x: 1130, y: 140, w: 364, h: 778 });
    var oc = piece(out, { x: 1143, y: 146, w: 342, h: 524 }, 14);
    jobs.push(c.anim(oc, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { delay: at, easing: RE, fill: 'forwards' }));
    var card = piece(inn, { x: 1143, y: 146, w: 342, h: 574 }, 14), cv = c.viewRect(inn, { x: 1143, y: 146, w: 342, h: 574 });
    card.style.opacity = 0;
    jobs.push(c.anim(card, [{ opacity: 0, clipPath: inset({ x: cv.x, y: cv.y, w: cv.w, h: 0 }, VW, VH, 14) }, { opacity: 1, clipPath: inset({ x: cv.x, y: cv.y, w: cv.w, h: 94 }, VW, VH, 14), offset: 0.25 }, { opacity: 1, clipPath: inset(cv, VW, VH, 14) }], M.panel, { delay: at, easing: PE, fill: 'backwards' }));
    var below = piece(inn, { x: 1143, y: 726, w: 342, h: 194 }, 14);
    jobs.push(c.anim(below, [{ transform: 'translateY(-580px)', opacity: 0 }, { transform: 'translateY(-560px)', opacity: 1, offset: 0.1 }, { transform: 'none', opacity: 1 }], M.panel, { delay: at, easing: PE, fill: 'backwards' }));
    [HEAD, DOCK_ROW].forEach(function (r) {
      cover(r);
      var o = piece(out, r);
      jobs.push(c.anim(o, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { delay: at, easing: RE, fill: 'forwards' }));
      var n = piece(inn, r); n.style.opacity = 0;
      jobs.push(c.anim(n, [{ opacity: 0 }, { opacity: 1 }], M.replaceIn, { delay: at + M.replaceOut, easing: RE, fill: 'forwards' }));
    });
    var mn = piece(inn, MIDV);
    mn.style.opacity = 0;
    jobs.push(c.anim(mn, [{ opacity: 0 }, { opacity: 1 }], M.replace, { delay: at, easing: RE, fill: 'forwards' }));
    return Promise.all(jobs);
  }

  function stopAt(y) { return Math.max(0, Math.round(y - 92 - 890 * 0.4)); }
  function flashReviewed(ctx, rect) { return ctx.kit.flashRow(ctx.el, rect, { color: '#F1EAFC', ms: 1200 }); }

  var ORIGINAL = 'The Apr 2 phone call may not satisfy §12.3’s written-notice requirement, so the 30-day repair period cannot be calculated until written notice is verified.';
  var SENTENCE = 'The Apr 2 phone call is not written notice under §12.3, so the 30-day repair period has not started.';
  var CUT_FROM = ORIGINAL.indexOf('may not satisfy'), CUT_TO = ORIGINAL.length - 1;
  var TYPED = 'is not written notice under §12.3, so the 30-day repair period has not started';
  var EDITED_BY = 'Edited by S. Chen · 16:32';
  var BODY = { size: 16, lineHeight: 28, color: '#3A3632', wrap: true };
  var META = { size: 12, lineHeight: 18, color: 'rgba(0,0,0,.5)' };
  var EDIT_AT = {};
  EDIT_AT[ID.s07] = { patch: { x: 460, y: 943, w: 944, h: 58 }, x: 464, y: 946, w: 936, maxLines: 2, side: { x: 780, y: 1004 } };
  EDIT_AT[ID.s07h] = { patch: { x: 460, y: 1219, w: 584, h: 86 }, x: 464, y: 1222, w: 566, maxLines: 3 };
  EDIT_AT[ID.s07k] = { patch: { x: 460, y: 1263, w: 584, h: 86 }, x: 464, y: 1266, w: 566, maxLines: 3 };
  function showEdited(ctx) {
    var el = ctx.el, kit = ctx.kit, M = ctx.MOTION;
    if (el._hbEd) return el._hbEd;
    var ed = ctx.state.editedSentence, P = EDIT_AT[ctx.screen.id];
    if (!ed || !P || !ed.text) return null;
    kit.patch(el, { x: P.patch.x, y: P.patch.y, w: P.patch.w, h: P.patch.h, in: 'mid' }, { from: { x: P.patch.x - 2, y: P.patch.y + 20 } });
    var tx = kit.text(el, { x: P.x, y: P.y, w: P.w, h: P.maxLines * 28, in: 'mid' }, ed.text, BODY);
    var lines = Math.max(1, Math.round((tx.firstChild.offsetHeight || 28) / 28));
    var mr = (P.side && lines >= 2) ? { x: P.side.x, y: P.side.y, w: 240, h: 18 } : { x: P.x, y: P.y + lines * 28 + 6, w: 240, h: 18 };
    var meta = kit.text(el, { x: mr.x, y: mr.y, w: mr.w, h: mr.h, in: 'mid' }, EDITED_BY, META);
    el._hbEd = {
      lines: lines,
      flash: function (reduced) {
        if (reduced) return;
        meta.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.replace, easing: M.replaceEase, fill: 'backwards' });
        kit.flashRow(el, { x: P.x - 8, y: P.y - 2, w: P.w + 16, h: lines * 28 + 4, in: 'mid' }, { color: '#F1EAFC', ms: 1200 });
      }
    };
    return el._hbEd;
  }
  function edCtx(c, id) { return { el: c.inEl, kit: c.kit, state: c.state, MOTION: c.MOTION, screen: FLOW.find(id) }; }

  var BOX = { x: 464, y: 1222, w: 566, h: 72 }, ORIG_LINES = { x: 460, y: 1296, w: 572, h: 50 };
  function buildEdit(el, kit, M) {
    if (el._hbBox) return el._hbBox;
    if (!el._regions || !el._regions.mid) return null;
    kit.patch(el, { x: 460, y: 1218, w: 574, h: 130, in: 'mid' }, { from: { x: 458, y: 1260 } });
    var orig = kit.crop(el, { src: 'self', in: 'mid', rect: ORIG_LINES });
    orig.style.transition = 'opacity ' + M.replace + 'ms ' + M.replaceEase;
    var box = kit.cover(el, { x: BOX.x, y: BOX.y, w: BOX.w, h: BOX.h, in: 'mid' }, '#F1EAFC', { in: 'mid', radius: 6 });
    box.style.transition = 'height ' + M.grow + 'ms ' + M.growEase;
    var inp = document.createElement('textarea');
    inp.className = 'fl-field hb-edit';
    inp.setAttribute('aria-label', 'Edit this point');
    inp.spellcheck = false;
    inp.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box;margin:0;padding:8px 12px;border:0;outline:none;resize:none;overflow:hidden;' +
      'background:transparent;font:400 16px/28px -apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",sans-serif;color:#3A3632;caret-color:#5C54B7;';
    inp.value = ORIGINAL;
    box.appendChild(inp);
    function fit() {
      inp.style.height = '0px';
      var need = Math.max(BOX.h, inp.scrollHeight);
      inp.style.height = '100%';
      box.style.height = need + 'px';
      var changed = inp.value.trim() !== ORIGINAL;
      orig.style.opacity = changed && need <= BOX.h ? 1 : 0;
    }
    fit();
    inp.addEventListener('input', fit);
    el._hbBox = { inp: inp, fit: fit };
    return el._hbBox;
  }
  function s07iFn(ctx) {
    var el = ctx.el, kit = ctx.kit, M = ctx.MOTION;
    var B = buildEdit(el, kit, M);
    if (!B) return;
    var inp = B.inp, fit = B.fit;
    setTimeout(fit, 0);
    var stop = false, timer = null;
    function halt() { stop = true; clearTimeout(timer); }
    inp.addEventListener('pointerdown', halt);
    function hot(key) { return hotsWith(el, key)[0]; }
    inp.addEventListener('keydown', function (e) {
      halt();
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); var s = hot('hbSave'); if (s) s.click(); }
      else if (e.key === 'Escape') { e.preventDefault(); var c = hot('hbCancel'); if (c) c.click(); }
    });
    function outside(e) {
      if (!here(ctx)) { document.removeEventListener('pointerdown', outside, true); return; }
      if (e.target === inp || (e.target.closest && e.target.closest('.fl-hot, .fl-bar, .fl-toc'))) return;
      if (!el.contains(e.target)) return;
      document.removeEventListener('pointerdown', outside, true);
      var s = hot('hbSave'); if (s) setTimeout(function () { s.click(); }, 0);
    }
    document.addEventListener('pointerdown', outside, true);
    function focusEnd() { try { inp.focus({ preventScroll: true }); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (x) {} }
    var reg = el._regions.mid.view, target = Math.max(0, BOX.y - 92 - Math.round(890 / 3));
    var p = (reg.scrollTop > target + 300 || reg.scrollTop < target - 300) || ctx.from ? kit.scrollTo(el, 'mid', target, { ms: M.scroll }) : Promise.resolve();
    p.then(function () { if (here(ctx)) focusEnd(); });
    if (ctx.reduced) return;
    timer = setTimeout(function () {
      if (stop || !here(ctx)) return;
      inp.setSelectionRange(CUT_FROM, CUT_TO);
      var pre = ORIGINAL.slice(0, CUT_FROM), post = ORIGINAL.slice(CUT_TO), i = 0;
      function step() {
        if (stop || !here(ctx)) return;
        i++;
        inp.value = pre + TYPED.slice(0, i) + post;
        inp.setSelectionRange(pre.length + i, pre.length + i);
        fit();
        if (i >= TYPED.length) return;
        var ch = TYPED.charAt(i - 1), dt = 1000 / M.typeCps * (1 + (Math.random() * 2 - 1) * M.typeJitter);
        if (ch === ',') dt += M.typeComma;
        timer = setTimeout(step, dt);
      }
      timer = setTimeout(step, M.listItem);
    }, 600);
  }
  function commitEdit(c) {
    var ta = c.outEl && c.outEl.querySelector('textarea.hb-edit');
    if (!ta) return;
    ta.textContent = ta.value;
    var v = ta.value.replace(/\s+/g, ' ').trim();
    if (v && v !== ORIGINAL) c.state.editedSentence = { text: v, at: '16:32', via: '07i' };
    showEdited(edCtx(c, ID.s07h));
  }
  var SAVE07I = stepFx(withSpec(COL07D, { before: commitEdit }));
  var EDIT_SWAP = [{ x: 1390, y: 156, w: 96, h: 32 }, { x: 1150, y: 660, w: 300, h: 50 }, MIDV];
  function editHot(o) { o.t = 'swap'; o.region = EDIT_SWAP; o.keepScroll = true; return o; }
  function editIn(c) {
    var M = c.MOTION;
    if (c.reverse || !c.outEl) return c.anim(c.outEl || c.inEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    c.copyScroll(c.outEl, c.inEl);
    buildEdit(c.inEl, c.kit, M);
    var snap = c.snapshot(c.outEl);
    snap.style.clipPath = "path('" + EDIT_SWAP.map(function (r) { var q = c.viewRect(c.outEl, r); return 'M' + q.x + ' ' + q.y + 'h' + q.w + 'v' + q.h + 'h' + (-q.w) + 'Z'; }).join(' ') + "')";
    snap.style.zIndex = 5;
    c.outEl.style.opacity = 0;
    return c.anim(snap, [{ opacity: 1 }, { opacity: 0 }], M.swap, { easing: M.replaceEase });
  }
  function editInHot(o) { o.t = 'custom'; o.fn = editIn; o.keepScroll = true; return o; }

  var CHIPS = [['Client goals', 444, 78, 0, 'goal'], ['Leak timeline', 534, 85, 0, 'leak'], ['Repair notice', 631, 85, 0, 'repair'], ['Rent withheld', 728, 87, 0, 'rent'],
    ['Lease §12.3', 827, 77, 0, 'lease'], ['Default & cure', 444, 89, 1, 'default'], ['Inspection', 545, 72, 1, 'insp'], ['Next steps', 629, 73, 1, 'next']];
  var LINES = {};
  function L(id, chip, a) { LINES[id] = { chip: chip, y: { goal: a[0], leak: a[1], repair: a[2], rent: a[3], lease: a[4], 'default': a[5], insp: a[6], next: a[7] } }; }
  L(ID.s07, 381, [732, 564, 596, 664, 912, 766, 698, 1118]);
  L(ID.s07q, 417, [768, 600, 632, 700, 948, 802, 734, 1154]);
  [ID.s07d, ID.s07i, ID.s07l].forEach(function (id) { L(id, 469, [924, 680, 732, 828, 1160, 986, 862, id === ID.s07i ? 1492 : id === ID.s07l ? 1448 : 1450]); });
  L(ID.s07h, 469, [924, 680, 732, 828, 1160, 986, 862, 1438]);
  L(ID.s07j, 469, [924, 680, 732, 828, 1160, 986, 862, 1382]);
  L(ID.s07k, 469, [924, 680, 732, 828, 1204, 1008, 862, 1482]);
  function chipHots(id) {
    var o = LINES[id];
    return CHIPS.map(function (c) {
      return { x: c[1], y: o.chip - 7 + c[3] * 39, w: c[2], h: 27, in: 'mid', kind: 'chip', fn: ACT, hbChip: c[4], label: '章节胶囊 ' + c[0] + '（滚到那一行）' };
    });
  }
  function wireChips(ctx) {
    var o = LINES[ctx.screen.id];
    if (!o) return;
    var wide = ctx.screen.regions && ctx.screen.regions[0].w > 800;
    hotsWith(ctx.el, 'hbChip').forEach(function (d) {
      d.addEventListener('click', function () {
        if (!here(ctx) || FLOW.busy()) return;
        var k = d._hot.hbChip, y = o.y[k];
        var big = k === 'next';
        ctx.kit.scrollTo(ctx.el, 'mid', y - 92 - 24, { ms: ctx.MOTION.scroll }).then(function () {
          if (!here(ctx)) return;
          ctx.kit.flashRow(ctx.el, { x: big ? 436 : 452, y: y - 4, w: wide ? 1012 : 648, h: big ? 44 : 36, in: 'mid' });
        });
      });
    });
  }

  var SRC = { 1: 'Handwritten notes', 2: 'Lease agreement – signed.pdf', 3: 'Repair estimates.pdf', 4: 'Inspection report.pdf', 5: 'Claude · Withholding rent over a roof leak' };
  var PH1 = 'Photo 1 · Alvarez – lease mtg', PH2 = 'Photo 2 · Timeline', L123 = 'Lease agreement – signed.pdf · §12.3';
  var Q123 = '12.3 Landlord shall repair the roof and structural elements within thirty (30) days after written notice from Tenant.';
  var L181 = 'Lease agreement – signed.pdf · §18.1', L182 = 'Lease agreement – signed.pdf · §18.2';
  var BADGES07 = [[1443, 535, 1, 'sec. 12.3 repairs?', PH1], [1443, 569, 1, '3/14 first leak', PH2], [1443, 635, 1, 'landlord: “tenant’s job”', PH1], [1443, 669, 1, 'rent withheld Jun–Aug', PH1],
    [1421, 703, 3, 'Roof flashing repair · total $6,400', 'Repair estimates.pdf'], [1442, 703, 4, 'Cause: failed flashing (inspected 10/20)', 'Inspection report.pdf'],
    [1443, 737, 1, '1/15 target move-out', PH2], [1422, 771, 1, 'notice emailed 9/2', PH1], [1442, 771, 2, '18.1 … ten (10) days after written notice to cure', L181],
    [1459, 917, 2, Q123, L123], [1439, 951, 1, '4/02 called property manager', PH2], [1459, 951, 2, Q123, L123],
    [1459, 1047, 2, '18.2 … may terminate on thirty (30) days’ written notice', L182], [1459, 1267, 5, 'Does a phone call count as written notice?', 'Claude · Withholding rent over a roof leak']];
  function badgeHots() {
    var hs = BADGES07.map(function (b) {
      var tip = b[3] ? { text: '“' + b[3] + '”', sub: b[4], style: 'dark', at: 'top' } : { text: SRC[b[2]], style: 'dark', at: 'top' };
      if (b[3] && b[3].length > 90) tip.w = 300;
      return { x: b[0] - 6, y: b[1] - 5, w: 18, h: 23, in: 'mid', kind: 'badge', tip: tip, label: '来源角标 ' + b[2] + '（' + SRC[b[2]] + '）' };
    });
    hs.push({ x: 1406, y: 946, w: 26, h: 23, in: 'mid', kind: 'badge', tip: { text: 'AI inference · not stated in your files', style: 'dark', at: 'top' }, label: 'AI 角标（〔我拟〕提示）' });
    return hs;
  }

  function railTips(o) {
    var hs = [];
    if (o.close) hs.push({ x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', tip: 'Close', label: '栏关闭 ✕（只给提示：回 07 会丢掉已核计数）' });
    (o.chev || []).forEach(function (y) { hs.push({ x: 1446, y: y, w: 22, h: 22, kind: 'icon', tip: 'Expand', label: '收起的卡 ⌄（只给提示）' }); });
    if (o.next) hs.push({ x: 1154, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Previous', label: '栏底 ‹（只给提示）' });
    if (o.next) hs.push({ x: 1438, y: 926, w: 32, h: 32, kind: 'icon', tip: 'Next', label: '栏底 ›（只给提示）' });
    return hs;
  }
  function metaPills(x0, y, toCheck) {
    var hs = [
      { x: x0, y: y, w: 123, h: 28, in: 'mid', kind: 'pill', tip: 'Change document type', label: 'Internal memo（只给提示，〔我拟〕）' },
      { x: x0 + 139, y: y, w: 152, h: 28, in: 'mid', kind: 'pill', tip: 'Set jurisdiction', label: 'Jurisdiction not set（只给提示，〔我拟〕）' }
    ];
    if (toCheck) hs.push(toCheck);
    return hs;
  }
  function inlineRow(y, o) {
    return [
      Object.assign({ node: o.ids[0], x: 466, y: y, w: 132, h: 26, in: 'mid', kind: 'primary-dark', radius: 'half', label: 'Mark reviewed（正文）' }, o.mark || { tip: 'Mark reviewed' }),
      Object.assign({ node: o.ids[1], x: 603, y: y, w: 65, h: 26, in: 'mid', kind: 'pill', label: 'Edit（正文）' }, o.edit || { tip: 'Edit this point' }),
      Object.assign({ node: o.ids[2], x: 673, y: y, w: 90, h: 26, in: 'mid', kind: 'pill', label: 'Dismiss（正文）' }, o.dismiss || { tip: 'Dismiss this point' })
    ];
  }
  function toLease(c) {
    c.state.openOriginal = 'lease';
    if (window.HC_SEG && HC_SEG.toOriginal) return HC_SEG.toOriginal('lease')(c);
    return c.anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], c.MOTION.fade);
  }
  function cardHots(o) {
    var hs = [
      { node: o.ids[0], x: 1166, y: 446, w: 90, h: 28, kind: 'link', to: ID.s07g, t: 'fade', label: 'Open original（Photo 2）' },
      { node: o.ids[1], x: 1166, y: 594, w: 90, h: 28, kind: 'link', to: ID.s07g, t: 'custom', fn: toLease, openOriginal: 'lease', label: 'Open original（Lease §12.3）→ 07g 滚到 Lease' },
      Object.assign({ node: o.ids[2], x: 1160, y: 670, w: 120, h: 32, kind: 'primary-dark', radius: 'half', label: 'Mark reviewed（右栏卡）' }, o.mark || { tip: 'Mark reviewed' }),
      Object.assign({ node: o.ids[3], x: 1286, y: 670, w: 53, h: 32, kind: 'pill', label: 'Edit（右栏卡）' }, o.edit || { tip: 'Edit this point' }),
      Object.assign({ node: o.ids[4], x: 1345, y: 670, w: 78, h: 32, kind: 'pill', label: 'Dismiss（右栏卡）' }, o.dismiss || { tip: 'Dismiss this point' })
    ];
    if (o.main) hs[0].main = true;
    return hs;
  }

  function s07Fn(ctx) {
    wireChips(ctx);
    var ed = showEdited(ctx);
    if (ed && ctx.from && ctx.from.id === ID.s07i2) ed.flash(ctx.reduced);
  }
  function s07dFn(ctx) { wireChips(ctx); }
  function s07hFn(ctx) {
    wireChips(ctx);
    ctx.kit.crop(ctx.el, { src: ID.s07g, rect: { x: 1361, y: 300, w: 57, h: 16 }, at: { x: 1400, y: 311 } });
    var f = ctx.from && ctx.from.id;
    var ed = showEdited(ctx);
    if (ctx.reverse || !f || [ID.s07d, ID.s07, ID.s07i, ID.s07l, ID.s07g, ID.s07f2].indexOf(f) < 0) return;
    ctx.kit.scrollTo(ctx.el, 'mid', stopAt(1222), { ms: ctx.MOTION.scroll }).then(function () {
      if (!here(ctx)) return;
      if (ed && f === ID.s07i) ed.flash(ctx.reduced);
      flashReviewed(ctx, { x: 456, y: 1306, w: 180, h: 26, in: 'mid' });
    });
  }
  function s07jFn(ctx) {
    wireChips(ctx);
    var el = ctx.el, f = ctx.from && ctx.from.id;
    if (!ctx.reverse && (f === ID.s07d || f === ID.s07)) {
      prepareStrike(el, ctx.kit);
      ctx.kit.scrollTo(el, 'mid', stopAt(1222), { ms: ctx.MOTION.scroll }).then(function () { if (here(ctx)) playStrike(el, ctx.MOTION, ctx.reduced); });
    }
    function key(e) {
      if (!here(ctx)) { document.removeEventListener('keydown', key, true); return; }
      if (!(e.metaKey || e.ctrlKey) || (e.key !== 'z' && e.key !== 'Z') || e.shiftKey) return;
      if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) return;
      e.preventDefault();
      var u = hotsWith(el, 'hbUndo')[0];
      if (u && !FLOW.busy()) u.click();
    }
    document.addEventListener('keydown', key, true);
  }
  var CHECK = { box: { x: 1296, y: 194, w: 36, h: 32 }, text: { x: 1240, y: 232, w: 148, h: 22 } };
  function s07kFn(ctx) {
    wireChips(ctx);
    showEdited(ctx);
    var el = ctx.el, kit = ctx.kit, M = ctx.MOTION, f = ctx.from && ctx.from.id;
    if (ctx.reverse || !f) return;
    if (f === ID.s07h2 || f === ID.s07h) {
      kit.scrollTo(el, 'mid', stopAt(1008), { ms: M.scroll }).then(function () { if (here(ctx)) flashReviewed(ctx, { x: 456, y: 1092, w: 180, h: 26, in: 'mid' }); });
    }
    if (ctx.reduced) return;
    var pc = kit.patch(el, CHECK.box, { from: { x: 1290, y: 190 } });
    var pt = kit.patch(el, CHECK.text, { from: { x: 1236, y: 240 } });
    var host = pc.parentNode, ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'fl-kit'); svg.setAttribute('width', CHECK.box.w); svg.setAttribute('height', CHECK.box.h);
    svg.style.cssText = 'position:absolute;left:' + pc.style.left + ';top:' + pc.style.top + ';overflow:visible;pointer-events:none';
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M9 17.5 L15 24.5 L28 7');
    path.setAttribute('fill', 'none'); path.setAttribute('stroke', '#000'); path.setAttribute('stroke-width', '2.2');
    path.setAttribute('stroke-linecap', 'round'); path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path); host.appendChild(svg);
    var len = 32;
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: M.collapse, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished.then(function () {
      if (!el.isConnected) return;
      pc.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.replaceIn, fill: 'forwards' }).finished.then(function () { pc.remove(); svg.remove(); });
    });
    pt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.replace, delay: 80, easing: M.replaceEase, fill: 'forwards' }).finished.then(function () { pt.remove(); });
  }
  var UPDATED_TIP = 'Photo 2 · Handwritten notes was updated at 16:34';

  var INLINE07 = ['I40000763:136833;40000247:65198', 'I40000763:136833;40000247:65203', 'I40000763:136833;40000247:65208'];
  var INLINE07D = ['I40000772:179404;40000247:65198', 'I40000772:179404;40000247:65203', 'I40000772:179404;40000247:65208'];
  var CARD07D = ['40000772:181717', '40000772:181718', '40000772:181723', '40000772:181724', '40000772:181725'];

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'b-organize-review',
    extraHotspots: {
      '40000772:241965': [
        sidebarHot({ node: '40000772:242020', x: 1136, y: 196, w: 149, h: 28, in: 'mid', kind: 'pill', to: ID.s07d, main: true, hbQueue: 1, label: '3 to check → To check 栏' })
      ]
    },
    screens: [
      { id: ID.s06, alias: '06', name: '06 整理中 · 每份材料的进度', w: 1512, h: 982, img: 'img/40000772-161618.webp', main: 30, group: G3, fn: s06Fn,
        hotspots: [
          orgTimer(ID.s06done, '读完（剩下的时间，共 4 秒）', true),
          { node: '40000772:162582', x: 952, y: 132, w: 28, h: 28, kind: 'icon', radius: 'half', tip: 'Collapse', to: ID.s06fold, t: 'clip', clipFrom: PANEL_SHAPE, clipTo: CAPSULE, label: '收起 → 胶囊' },
          { node: '40000772:162626', x: 532, y: 434, w: 43, h: 32, kind: 'button', to: ID.s06b, t: 'swap', region: BOTTOM, label: 'Cancel' },
          { on: 'key', key: 'Escape', to: ID.s06b, t: 'swap', region: BOTTOM }
        ] },
      { id: ID.s06fold, alias: '06-fold', name: '06 整理中 · 收成一行', w: 1512, h: 982, img: 'img/40000772-174639.webp', group: G3, fn: s06foldFn,
        hotspots: [
          { node: 'I40000772:179062;40000236:162180', x: 904, y: 70, w: 28, h: 28, kind: 'icon', radius: 'half', tip: 'Expand', to: ID.s06, t: 'clip', clipFrom: CAPSULE, clipTo: PANEL_SHAPE, label: '展开 → 面板' },
          orgTimer(ID.s06done, '读完（剩下的时间）')
        ] },
      { id: ID.s06done, alias: '06-done', name: '06 整理中 · 全部读完', w: 1512, h: 982, img: 'img/40000772-182560.webp', main: 31, group: G3,
        hotspots: [
          { node: '40000772:186993', x: 867, y: 420, w: 113, h: 36, kind: 'primary-dark', radius: 'half', to: ID.s07, t: 'custom', fn: expand07, clipFrom: CLIP06, clipTo: CLIP07, main: true, label: 'View results' },
          { on: 'key', key: 'Enter', to: ID.s07, t: 'custom', fn: expand07, clipFrom: CLIP06, clipTo: CLIP07 }
        ] },
      { id: ID.s06b, alias: '06b', name: '06b 整理中 · 取消', w: 1512, h: 982, img: 'img/40000772-205636.webp', group: G3,
        hotspots: [
          { node: '40000775:308909', x: 854, y: 434, w: 70, h: 32, kind: 'pill', to: ID.s06, t: 'swap', region: BOTTOM, label: 'Keep going' },
          { node: '40000775:308911', x: 932, y: 436, w: 48, h: 28, kind: 'primary', radius: 'half', to: ID.input5, t: 'fade', label: 'Stop → 输入框，材料都在' },
          { on: 'key', key: 'Escape', to: ID.s06, t: 'swap', region: BOTTOM }
        ] },
      { id: ID.s06c, alias: '06c', name: '06c 整理中 · 有文件没读成', w: 1512, h: 982, img: 'img/40000772-251730.webp', group: G3,
        hotspots: [
          { on: 'timer', ms: 4000, to: ID.s06d, t: 'swap', region: PANEL, label: '其余读完（4 秒）' },
          { node: '40000772:252738', x: 532, y: 448, w: 43, h: 32, kind: 'button', to: ID.s06b, t: 'fade', label: 'Cancel' },
          { node: 'I40000772:256161;40000236:161498', x: 809, y: 290, w: 64, h: 24, kind: 'pill', press: true, tip: 'Retry', label: 'Retry（D156 乙：只给按下和提示）' }
        ] },
      { id: ID.s06d, alias: '06d', name: '06d 整理中 · 其余读完，1 份没读成', w: 1512, h: 982, img: 'img/40000775-308927.webp', group: G3,
        hotspots: [
          { node: '40000775:309941', x: 867, y: 446, w: 113, h: 36, kind: 'primary-dark', radius: 'half', to: ID.s07q, t: 'custom', fn: gather(466, BLOCKS07Q), label: 'View results' },
          { on: 'key', key: 'Enter', to: ID.s07q, t: 'custom', fn: gather(466, BLOCKS07Q) }
        ] },
      { id: ID.s06pilot, alias: '06-pilot', name: '06 整理中 · 照 Dia 的做法 · 试点 1213 · 乙', w: 1512, h: 982, img: 'img/40000763-146766.webp', group: G3 },

      { id: ID.s07, alias: '07', name: '07 结果页 · Summary · 试点 1213', w: 1512, h: 1898, img: 'img/40000763-136571__c0_0_1512_982.webp', main: 32, group: G4, fn: s07Fn,
        regions: mid(R07, 'img/40000763-136607.webp', 1794),
        hotspots: [].concat(
          [{ node: '40000763:138946', on: 'hover', x: 1437, y: 596, w: 18, h: 23, in: 'mid', kind: 'badge', to: ID.s07b, main: true, label: '悬停来源角标 1 → 07b' }],
          metaPills(829, 196, sidebarHot({ node: '40000763:136626', x: 1136, y: 196, w: 149, h: 28, in: 'mid', kind: 'pill', to: ID.s07d, hbQueue: 1, label: '3 to check → To check 栏' })),
          chipHots(ID.s07),
          badgeHots(),
          inlineRow(1008, { ids: INLINE07,
            mark: sidebarHot({ to: ID.s07h }),
            edit: { to: ID.s07i2, t: 'fade' },
            dismiss: sidebarHot({ to: ID.s07j }) })
        ) },
      { id: ID.s07d, alias: '07d', name: '07d 结果页 · To check 栏展开', w: 1512, h: 2258, img: 'img/40000772-179097__c0_0_1512_982.webp', main: 33, group: G4, fn: s07dFn,
        regions: mid(R07d, 'img/40000772-179133.webp', 2126),
        hotspots: [].concat(
          cardHots({ ids: CARD07D, main: true,
            mark: { to: ID.s07h, t: 'custom', fn: TO07H },
            edit: editInHot({ to: ID.s07i }),
            dismiss: { to: ID.s07j, t: 'custom', fn: TO07J } }),
          [{ node: '40000772:181704', x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', tip: 'Close', to: ID.s07, t: 'sidebar', panel: SIDE, reverse: true, label: '关闭 To check 栏（栏滑出）' }],
          railTips({ chev: [735, 835], next: true }),
          metaPills(444, 284, { x: 751, y: 284, w: 149, h: 28, in: 'mid', kind: 'pill', tip: 'Items to check', label: '3 to check（栏已开，只给提示，〔我拟〕）' }),
          chipHots(ID.s07d),
          inlineRow(1312, { ids: INLINE07D,
            mark: { to: ID.s07h, t: 'custom', fn: TO07H },
            edit: editInHot({ to: ID.s07i }),
            dismiss: { to: ID.s07j, t: 'custom', fn: TO07J } })
        ) },
      { id: ID.s07h, alias: '07h', name: '07h 结果页 · 核完 1 条', w: 1512, h: 2258, img: 'img/40000772-186995__c0_0_1512_982.webp', main: 36, group: G4, fn: s07hFn,
        regions: mid(R07d, 'img/40000772-187031.webp', 2114),
        hotspots: [].concat(
          [{ node: '40000772:192406', x: 1160, y: 521, w: 120, h: 32, kind: 'primary-dark', radius: 'half', to: ID.s07h2, t: 'custom', fn: TO07H2, main: true, label: 'Mark reviewed（Client instruction）' },
            { x: 1286, y: 521, w: 53, h: 32, kind: 'pill', tip: 'Edit this point', label: 'Edit（只给提示：07i 画的是第一条）' },
            { x: 1345, y: 521, w: 78, h: 32, kind: 'pill', tip: 'Dismiss this point', label: 'Dismiss（只给提示）' },
            { x: 1166, y: 457, w: 90, h: 28, kind: 'link', tip: 'Open Photo 2', label: 'Open original（只给提示）' }],
          railTips({ close: true, chev: [584], next: true }),
          metaPills(444, 284, { x: 751, y: 284, w: 149, h: 28, in: 'mid', kind: 'pill', tip: 'Items to check', label: '2 to check（只给提示）' }),
          chipHots(ID.s07h)
        ) },
      { id: ID.s07i, alias: '07i', name: '07i 结果页 · 改这一句', w: 1512, h: 2303, img: 'img/40000772-195233__c0_0_1512_982.webp', group: G4, fn: s07iFn,
        regions: mid(R07d, 'img/40000772-195269.webp', 2168),
        hotspots: [].concat(
          [{ node: 'I40000772:195540;40000247:65198', x: 466, y: 1357, w: 71, h: 26, in: 'mid', kind: 'primary', radius: 'half', hbSave: 1, to: ID.s07h, t: 'custom', fn: SAVE07I, label: 'Save（回车、点框外同）' },
            editHot({ node: 'I40000772:195540;40000247:65203', x: 542, y: 1357, w: 64, h: 26, in: 'mid', kind: 'pill', hbCancel: 1, to: ID.s07d, label: 'Cancel（Esc 同）' }),
            editHot({ on: 'key', key: 'Escape', to: ID.s07d })],
          [{ x: 1160, y: 670, w: 120, h: 32, kind: 'primary-dark', radius: 'half', tip: 'Mark reviewed', label: 'Mark reviewed（编辑中，只给提示）' },
            { x: 1166, y: 446, w: 90, h: 28, kind: 'link', tip: 'Open Photo 2', label: 'Open original（只给提示）' }],
          railTips({ close: true, chev: [735, 835], next: true }),
          chipHots(ID.s07i)
        ) },
      { id: ID.s07j, alias: '07j', name: '07j 结果页 · 不采纳这条', w: 1512, h: 2190, img: 'img/40000772-197948__c0_0_1512_982.webp', group: G4, fn: s07jFn,
        regions: mid(R07d, 'img/40000772-197984.webp', 2058),
        hotspots: [].concat(
          [{ node: '40000772:200644', x: 528, y: 1252, w: 38, h: 22, in: 'mid', kind: 'link', hbUndo: 1, to: ID.s07d, t: 'custom', fn: undoFx, keepScroll: true, label: 'Undo（⌘Z 同）' },
            { x: 1160, y: 521, w: 120, h: 32, kind: 'primary-dark', radius: 'half', tip: 'Mark reviewed', label: 'Mark reviewed（只给提示：07h2 画的是第 1 条核完）' },
            { x: 1286, y: 521, w: 53, h: 32, kind: 'pill', tip: 'Edit this point', label: 'Edit（只给提示）' },
            { x: 1345, y: 521, w: 78, h: 32, kind: 'pill', tip: 'Dismiss this point', label: 'Dismiss（只给提示）' }],
          railTips({ close: true, chev: [584], next: true }),
          chipHots(ID.s07j)
        ) },
      { id: ID.s07k, alias: '07k', name: '07k 结果页 · 全部核完', w: 1512, h: 2246, img: 'img/40000772-189691__c0_0_1512_982.webp', main: 37, group: G4, fn: s07kFn,
        regions: mid(R07d, 'img/40000772-189727.webp', 2158),
        hotspots: [].concat(railTips({ close: true }), chipHots(ID.s07k)) },
      { id: ID.s07l, alias: '07l', name: '07l 结果页 · 来源后来变了', w: 1512, h: 2256, img: 'img/40000772-200670__c0_0_1512_982.webp', group: G4, fn: s07dFn,
        regions: mid(R07d, 'img/40000772-200706.webp', 2124),
        hotspots: [].concat(
          cardHots({ ids: [null, null, null, null, null], mark: { to: ID.s07h, t: 'custom', fn: TO07H } }),
          [{ x: 1350, y: 156, w: 130, h: 32, kind: 'badge', tip: { text: UPDATED_TIP, style: 'dark', at: 'top' }, label: 'Source updated（提示）' },
            { node: 'I40000772:203367', x: 640, y: 1310, w: 178, h: 28, in: 'mid', kind: 'badge', tip: { text: UPDATED_TIP, style: 'dark', at: 'top' }, label: '正文标签 Photo 2 updated · 16:34（提示）' }],
          railTips({ close: true, chev: [735, 835], next: true }),
          chipHots(ID.s07l)
        ) },
      { id: ID.s07q, alias: '07q', name: '07q 结果页 · 有 1 份没读成', w: 1512, h: 1898, img: 'img/40000775-313386__c0_0_1512_982.webp', group: G4, fn: s07dFn,
        regions: mid(R07, 'img/40000775-313422.webp', 1830),
        hotspots: [].concat(
          [{ node: 'I40000778:533762', x: 679, y: 196, w: 64, h: 24, in: 'mid', kind: 'pill', press: true, tip: 'Retry', label: 'Retry（D156 乙：只给按下和提示）' }],
          metaPills(829, 232, { x: 1136, y: 232, w: 149, h: 28, in: 'mid', kind: 'pill', tip: 'Items to check', label: '3 to check（只给提示）' }),
          chipHots(ID.s07q),
          inlineRow(1048, { ids: [null, null, null] })
        ) }
    ]
  });
  (function () {
    var pend = 0, poll = null, down = null, eat = false, synth = false;
    function curScreenEl() {
      var c = window.FLOW && FLOW.current(); if (!c) return null;
      return [].filter.call(document.querySelectorAll('.fl-screen'), function (n) { return n.dataset.id === c.id; }).pop() || null;
    }
    function pillAt(x, y) {
      return [].filter.call(document.querySelectorAll('.fl-hot'), function (d) {
        if (!d._hot || !d._hot.hbQueue || !d.isConnected) return false;
        var r = d.getBoundingClientRect();
        return r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      })[0] || null;
    }
    function flush() {
      if (FLOW.busy()) { if (Date.now() - pend > 1500) { clearInterval(poll); poll = null; pend = 0; } return; }
      clearInterval(poll); poll = null; pend = 0;
      var el = curScreenEl(), d = el && hotsWith(el, 'hbQueue')[0];
      if (d) { synth = true; try { d.click(); } finally { synth = false; } }
    }
    function queue() { pend = Date.now(); if (!poll) poll = setInterval(flush, 16); }
    document.addEventListener('pointerdown', function (ev) {
      if (!window.FLOW || ev.button !== 0) { down = null; return; }
      var d = pillAt(ev.clientX, ev.clientY);
      down = d ? { el: d, busy: FLOW.busy(), scr: FLOW.current(), t: Date.now() } : null;
    }, true);
    document.addEventListener('pointerup', function (ev) {
      var p = down; down = null;
      if (!p || !window.FLOW || ev.button !== 0 || Date.now() - p.t > 1500) return;
      var d = pillAt(ev.clientX, ev.clientY);
      if (!d) return;
      if (!p.busy && !FLOW.busy() && FLOW.current() === p.scr && d === p.el) return;
      eat = true; setTimeout(function () { eat = false; }, 0);
      queue();
    }, true);
    document.addEventListener('click', function (ev) {
      if (synth) return;
      if (eat) { eat = false; ev.stopPropagation(); return; }
      var d = ev.target && ev.target.closest && ev.target.closest('.fl-hot');
      if (!d || !d._hot || !d._hot.hbQueue || !window.FLOW || !FLOW.busy()) return;
      queue();
    }, true);
  })();
  window.HB_SEG = { progress: function () { return { R: PROG.R, I: PROG.I, C: PROG.C }; }, ORIGINAL: ORIGINAL, SENTENCE: SENTENCE, ORG: ORG,
    paintEdited: function (c, id) { return showEdited(edCtx(c, id)); } };
})();
