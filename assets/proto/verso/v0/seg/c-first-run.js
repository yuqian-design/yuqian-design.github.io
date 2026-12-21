(function () {
  var H00 = '40000277:65970';
  var EDIT = '40000277:66259';
  var PICKER = '40000334:72791';
  var H01B = '40000277:66045';
  var UNDONE = '40000334:73475';
  var PHOTO = '40000334:73464';
  var PROC = '40000334:72904';

  var D1 = '40000793:541647', D2 = '40000793:542046', D3 = '40000793:541787', D4 = '40000793:541871',
      DONE_A = '40000793:542189', DONE_B = '40000793:542352';

  var SHEET = { x: 0, y: 62, w: 402, h: 812 };

  var G1 = '第 1 步 · 设备页 · 第一次进来', G2 = '第 2 步 · 名片首页 · 第一次进来', G3 = '第 3 步 · 编辑 · 第一次',
      G4R = '第 4 步 · 识别结果';

  function scr(id, alias, name, group, extra) {
    var s = { id: id, alias: alias, name: name, w: 402, h: 874, img: 'img/' + id.replace(':', '-') + '.jpg', group: group };
    for (var k in (extra || {})) s[k] = extra[k];
    return s;
  }
  function V() { return window.VA_KIT || {}; }

  var CONN = { x: 134, y: 400, w: 134, h: 26 };
  function connected(ctx, animate) {
    var M = ctx.MOTION, ez = { easing: M.replaceEase };
    if (!animate) return ctx.kit.crop(ctx.el, { src: H00, rect: CONN });
    var bg = ctx.kit.patch(ctx.el, CONN, { from: { x: 128, y: 413 } });
    var c = ctx.kit.crop(ctx.el, { src: H00, rect: CONN });
    c.style.opacity = 0;
    ctx.anim(bg, [{ opacity: 0 }, { opacity: 1 }], M.replaceOut, ez).then(function () {
      return ctx.anim(c, [{ opacity: 0 }, { opacity: 1 }], M.replaceIn, ez);
    }).then(function () { c.style.opacity = ''; bg.remove(); });
    return c;
  }
  function connecting(ctx) {
    var k = ctx.kit, e = ctx.el, M = ctx.MOTION;
    if (ctx.reverse) { connected(ctx, false); return; }
    var arc = k.patch(e, { x: 137, y: 404, w: 18, h: 18 }, { from: { x: 132, y: 413 } });
    var sp = k.spinner(e, { x: 138, y: 405, size: 16, color: '#4C4037', type: 'ios' });
    ctx.tl.at(1100, function (fast) {
      if (fast) { sp.remove(); connected(ctx, false); return; }
      ctx.anim(sp, [{ opacity: 1 }, { opacity: 0 }], M.replaceOut, { easing: M.replaceEase }).then(function () { sp.remove(); });
      connected(ctx, true);
    });
  }

  var PAIR_HOTS = { '40000793:541653': 1, '40000793:541687': 1 };
  var ALERT = { x: 3.5, y: 305.5, w: 396, h: 280 }, BTN_CANCEL = { x: 65, y: 467, w: 132, h: 48 }, BTN_PAIR = { x: 205, y: 467, w: 132, h: 48 };
  function pairAsk(ctx) {
    var e = ctx.el, M = ctx.MOTION, host = e.querySelector('.fl-content') || e;
    var open = null, pass = false, lastHot = null;
    function mk(cls, r) { var d = document.createElement('div'); d.className = 'fl-kit ' + (cls || ''); d.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px'; host.appendChild(d); return d; }
    function show(hotEl) {
      if (open) return;
      lastHot = hotEl || mainHot();
      var dim = mk('fl-pair-dim', { x: 0, y: 0, w: 402, h: 874 });
      dim.style.cssText += ';background:rgba(0,0,0,.2);z-index:36;pointer-events:auto;cursor:default';
      var al = mk('fl-pair-alert', ALERT);
      al.style.zIndex = 37; al.style.pointerEvents = 'none'; al.style.transformOrigin = '201px 140px';
      var im = document.createElement('img'); im.src = 'img/40000817-422578.webp'; im.alt = 'Bluetooth Pairing Request'; im.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%';
      al.appendChild(im);
      var bs = [[BTN_CANCEL, 'Cancel', cancel], [BTN_PAIR, 'Pair', pair]].map(function (b) {
        var d = mk('fl-pair-btn', b[0]);
        d.style.cssText += ';z-index:38;pointer-events:auto;cursor:pointer;border-radius:24px;transition:background ' + M.pressMs + 'ms ease';
        d.setAttribute('role', 'button'); d.setAttribute('aria-label', b[1]); d.dataset.label = b[1];
        d.addEventListener('pointerdown', function () { d.style.background = 'rgba(0,0,0,.08)'; });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { d.addEventListener(n, function () { d.style.background = ''; }); });
        d.addEventListener('click', function (ev) { ev.stopPropagation(); b[2](); });
        return d;
      });
      open = { els: [dim, al].concat(bs) };
      var ms = ctx.reduced ? 0 : M.popIn;
      dim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: M.popEase || 'ease-out' });
      al.animate([{ opacity: 0, transform: 'scale(1.05)' }, { opacity: 1, transform: 'none' }], { duration: ms, easing: M.popEase || 'ease-out' });
    }
    function hide() {
      if (!open) return Promise.resolve();
      var o = open; open = null;
      var ms = ctx.reduced ? 0 : M.popOut;
      return Promise.all(o.els.map(function (d) { return d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: 'forwards' }).finished; }))
        .then(function () { o.els.forEach(function (d) { d.remove(); }); }, function () { o.els.forEach(function (d) { d.remove(); }); });
    }
    function cancel() { hide(); }
    function pair() {
      var h = lastHot;
      hide().then(function () { if (!e.isConnected || !h) return; pass = true; h.click(); pass = false; });
    }
    function mainHot() { return (e._hots || []).filter(function (d) { return d._hot && d._hot.main && d._hot.to; })[0]; }
    e.addEventListener('click', function (ev) {
      if (pass) return;
      var d = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null;
      if (!d || !d._hot || !PAIR_HOTS[d._hot.node]) return;
      ev.stopPropagation(); ev.preventDefault(); show(d);
    }, true);
    function cur() { return window.FLOW && FLOW.current() && FLOW.current().id === D1 && e.isConnected; }
    function onKey(ev) {
      if (!e.isConnected) return off();
      if (!cur() || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var k = ev.key, tg = ev.target;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) return;
      if (open) {
        if (k === 'ArrowRight' || k === 'Enter') { ev.preventDefault(); ev.stopImmediatePropagation(); pair(); }
        else if (k === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); cancel(); }
        else if (k === 'Tab' || k === ' ') { ev.preventDefault(); ev.stopImmediatePropagation(); }
        return;
      }
      if (k === 'ArrowRight' && !FLOW.busy()) { ev.preventDefault(); ev.stopImmediatePropagation(); show(null); }
    }
    function onNext(ev) {
      if (!e.isConnected) return off();
      var b = ev.target && ev.target.closest ? ev.target.closest('.fl-nextb') : null;
      if (!b || !cur()) return;
      ev.stopImmediatePropagation(); ev.preventDefault();
      if (open) pair(); else if (!FLOW.busy()) show(null);
    }
    function off() { document.removeEventListener('keydown', onKey, true); document.removeEventListener('click', onNext, true); }
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('click', onNext, true);
  }

  var BLOCKS = [
    { id: 'banner', box: { x: 16, y: 150, w: 370, h: 72 } },
    { id: 'fName', box: { x: 16, y: 246, w: 370, h: 74 }, val: { x: 32, y: 285, w: 112, h: 22 }, cnt: { x: 330, y: 287, w: 40, h: 18 }, n: 14 },
    { id: 'fJob', box: { x: 16, y: 336, w: 370, h: 74 }, val: { x: 32, y: 375, w: 133, h: 22 }, cnt: { x: 330, y: 377, w: 40, h: 18 }, n: 16 },
    { id: 'fCo', box: { x: 16, y: 426, w: 370, h: 74 }, val: { x: 32, y: 465, w: 67, h: 22 }, cnt: { x: 336, y: 467, w: 34, h: 18 }, n: 8 },
    { id: 'fSlo', box: { x: 16, y: 516, w: 370, h: 74 }, val: { x: 32, y: 555, w: 133, h: 22 }, cnt: { x: 330, y: 557, w: 40, h: 18 }, n: 19 },
    { id: 'fBio', box: { x: 16, y: 606, w: 370, h: 76 }, val: { x: 32, y: 646, w: 223, h: 22 }, cnt: { x: 322, y: 650, w: 48, h: 18 }, n: 29 }
  ];
  var UNDO_PILL = { x: 279, y: 170, w: 95, h: 32 };
  function fillIn(ctx) {
    var k = ctx.kit, e = ctx.el, M = ctx.MOTION, T = ctx.tl;
    var host = e.querySelector('.fl-content');
    var made = [];
    function keep(n) { made.push(n); return n; }
    function into(w, n) { w.appendChild(n); return n; }
    var parts = BLOCKS.map(function (b) {
      keep(k.patch(e, { x: b.box.x - 2, y: b.box.y - 2, w: b.box.w + 4, h: b.box.h + 4 }, { from: { x: 8, y: b.box.y + b.box.h / 2 } }));
      var w = keep(document.createElement('div'));
      w.className = 'fl-kit'; w.style.cssText = 'left:0;top:0;width:402px;height:874px;opacity:0';
      host.appendChild(w);
      into(w, k.crop(e, { src: 'self', rect: b.box }));
      var p = { b: b, w: w };
      if (b.val) {
        p.hideVal = into(w, k.patch(e, b.val, { from: { x: 26, y: b.val.y + 11 } }));
        p.val = into(w, k.crop(e, { src: 'self', rect: b.val }));
        p.val.style.clipPath = 'inset(-2px 100% -2px -2px)';
        p.hideCnt = into(w, k.patch(e, b.cnt, { from: { x: b.cnt.x - 3, y: b.cnt.y + 9 } }));
        p.caret = k.caret(e, { x: b.val.x, y: b.val.y + 1, h: 20, color: '#5C54B7' });
        into(w, p.caret.el); p.caret.hide();
      } else {
        p.hideUndo = into(w, k.patch(e, UNDO_PILL, { from: { x: 272, y: 186 } }));
      }
      return p;
    });
    parts.forEach(function (p, i) {
      T.at(i * M.listGap, function (fast) {
        p.w.style.opacity = '';
        if (!fast) ctx.anim(p.w, [{ opacity: 0, transform: 'translateY(' + M.listShift + 'px)' }, { opacity: 1, transform: 'none' }], M.listItem, { easing: M.listEase });
      });
    });
    var start = 2 * M.listGap + 160, last = start;
    parts.forEach(function (p, i) {
      if (!p.b.val) return;
      var n = p.b.n, dur = Math.max(180, Math.min(260, n * 11)), at = start + (i - 1) * 80;
      last = Math.max(last, at + dur);
      function show(f) {
        p.val.style.clipPath = 'inset(-2px ' + (100 - f * 100).toFixed(2) + '% -2px -2px)';
        p.caret.moveTo(p.b.val.x + p.b.val.w * f, p.b.val.y + 1);
      }
      T.at(at, function (fast) {
        p.hideVal.remove();
        if (fast) return;
        p.caret.show();
        for (var j = 1; j < n; j++) (function (j) { T.at(at + dur * j / n, function (f2) { if (!f2) show(j / n); }); })(j);
        show(1 / n);
      });
      T.at(at + dur, function (fast) {
        show(1); p.caret.hide();
        if (fast) { p.hideCnt.remove(); return; }
        p.hideCnt.remove();
      });
    });
    T.at(last + 120, function (fast) {
      var u = parts[0].hideUndo;
      if (fast) { u.remove(); return; }
      ctx.anim(u, [{ opacity: 1 }, { opacity: 0 }], M.replace, { easing: M.replaceEase }).then(function () { u.remove(); });
    });
    T.at(last + 120 + M.replace + 40, function () { made.forEach(function (n) { n.remove(); }); });
    return T.done();
  }

  function doneToEdit(c) {
    var M = c.MOTION;
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.fade);
    c.state.photoCard = true;
    var top = c.snapshot(c.outEl);
    top.style.clipPath = 'inset(126px 0px 0px 0px)';
    c.outEl.style.opacity = 0;
    var g = c.inEl._regions && c.inEl._regions.form;
    var jobs = [c.anim(top, [{ opacity: 1 }, { opacity: 0 }], M.replace, { easing: M.replaceEase })];
    if (g) jobs.push(c.anim(g.view, [{ opacity: 0, transform: 'translateY(' + M.listShift + 'px)' }, { opacity: 1, transform: 'none' }], M.panel, { easing: M.panelEase, delay: M.replace }));
    return Promise.all(jobs).then(function () { top.remove(); });
  }

  var FORM1 = { id: 'form', x: 0, y: 126, w: 402, h: 748, img: 'img/R2V_03first_滚动内容.webp',
                cx: 0, cy: 126, cw: 402, ch: 1084 };
  var FADE1 = { id: 'fadeBottom', x: 0, y: 808, w: 402, h: 66, img: 'img/VA_03first_底部渐隐.png' };
  var FADET1 = { id: 'fadeTop', x: 0, y: 126, w: 402, h: 24, img: 'img/VA_03_顶部渐隐.png', hidden: true };

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'c-first-run',
    screens: [
      scr(D1, '00d-first', '00d 设备页 · 未连接 · 第一次进来', G1, { main: 1, fn: pairAsk, hotspots: [
        { node: '40000793:541653', x: 101, y: 120, w: 200, h: 304, kind: 'card', scale: 0.98, radius: 8, bgAt: { x: 96, y: 300 },
          to: D2, t: 'swap', seq: true, region: { x: 128, y: 400, w: 144, h: 26 }, main: true, label: '点设备那块：连接' },
        { node: '40000793:541665', x: 16, y: 448, w: 370, h: 120, kind: 'row', corners: [20, 20, 0, 0], to: D3, t: 'push', label: 'Contact Card 行 → 名片首页（不用先连设备）' },
        { node: '40000793:541676', x: 16, y: 568, w: 370, h: 120, kind: 'row', radius: 0, press: true, cursor: 'default', label: 'Custom Wallpaper（只给按下）' },
        { node: '40000793:541687', x: 16, y: 688, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], to: D2, t: 'swap', seq: true, region: { x: 128, y: 400, w: 144, h: 26 }, label: 'Device Info · Connect to view：先连设备' },
        { node: 'I40000793:541650;40000046:75728', x: 346, y: 64, w: 44, h: 44, tip: 'Connect your Verso to share', tipPhone: true, label: '分享（还没连上，只给名字提示、不接屏：84 号 Z1）' }
      ] }),
      scr(D2, '00i', '00i 设备页 · 连接中', G1, { main: 2, fn: connecting, hotspots: [
        { on: 'timer', ms: 1550, to: D3, t: 'push', main: true, label: '1.55 秒后连上，进名片首页' },
        { node: '40000793:542064', x: 16, y: 448, w: 370, h: 120, kind: 'row', corners: [20, 20, 0, 0], to: D3, t: 'push', label: 'Contact Card 行 → 名片首页' },
        { node: '40000793:542075', x: 16, y: 568, w: 370, h: 120, kind: 'row', radius: 0, press: true, cursor: 'default', label: 'Custom Wallpaper（只给按下）' },
        { node: '40000793:542086', x: 16, y: 688, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], press: true, cursor: 'default', label: 'Device Info（只给按下）' },
        { node: 'I40000793:542049;40000046:75728', x: 346, y: 64, w: 44, h: 44, tip: 'Connect your Verso to share', tipPhone: true, label: '分享（还没连上，只给名字提示、不接屏：84 号 Z1）' }
      ] }),
      scr(D3, '01-first', '01 名片首页 · 第一次进来 · 还没有名片', G2, { main: 3, hotspots: [
        { node: '40000793:541798', x: 207, y: 589, w: 160, h: 32, kind: 'primary', radius: 'half', to: D4, t: 'push', main: true, label: 'Create card' },
        { node: 'I40000793:541790;40000788:198711', x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', to: D2, t: 'push', pop: true, label: '房子 → 设备页（已连接）' },
        { node: 'I40000793:541800;40000046:75884', x: 16, y: 653, w: 370, h: 52, kind: 'row', radius: 20, cursor: 'default', fn: function () {}, tab: false, tip: { text: 'Choose what your code opens', at: 'top', gap: 6 }, tipPhone: true, label: 'NFC Destination（只按下 + 名字提示，D193 甲）' }
      ] }),
      scr(D4, '03-first', '03 编辑页 · 第一次 · 都还没填', G3, { main: 4, img: 'img/VA_03first_固定底.webp', regions: [FORM1], layers: [FADET1, FADE1],
        fn: function (ctx) {
          var va = V(), g = ctx.el._regions.form, L = ctx.layers.fadeTop;
          if (g && L) { var f = function () { L.style.opacity = Math.min(1, g.view.scrollTop / 24); }; g.view.addEventListener('scroll', f, { passive: true }); f(); }
          if (ctx.kit.gradientText) ctx.kit.gradientText(ctx.el, { x: 250, y: 626, w: 91, h: 20, in: 'form' }, { stops: va.FIND_LOGO_STOPS, mask: va.FIND_LOGO_MASK });
          if (va.fields) va.fields(ctx, FIELDS1);
        },
        hotspots: [
          { node: 'I40000793:541887;40000046:75821', x: 92, y: 546, w: 218, h: 32, in: 'form', kind: 'pill', to: PICKER, t: 'rise', panel: SHEET, main: true, label: 'Create from Photo' },
          { node: 'I40000793:541872;40000046:75718;1042:47798', x: 7, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', to: D3, t: 'push', pop: true, label: '返回（回名片首页）' },
          { on: 'key', key: 'Escape', to: D3, t: 'push', pop: true, label: 'Esc = 返回' },
          { node: '40000793:541890', x: 16, y: 610, w: 370, h: 52, in: 'form', kind: 'row', radius: 20, press: true, cursor: 'default', label: 'Logo 行（只给按下；还没名片时不接 Find my logo）' },
          { node: '40000793:541878', x: 354, y: 175, w: 48, h: 258, in: 'form', kind: 'card', radius: 2, press: true, cursor: 'default', label: '右边露出的模板（只给按下）' },
          { node: '40000793:541899', id: 'name', x: 16, y: 720, w: 370, h: 48, in: 'form', kind: 'field', label: 'Name 输入框（点了聚焦）' },
          { node: '40000793:541900', id: 'job', x: 16, y: 810, w: 370, h: 48, in: 'form', kind: 'field', label: 'Job Title 输入框' },
          { node: '40000793:541901', id: 'co', x: 16, y: 900, w: 370, h: 48, in: 'form', kind: 'field', label: 'Company 输入框' },
          { node: '40000793:541902', id: 'slo', x: 16, y: 990, w: 370, h: 48, in: 'form', kind: 'field', label: 'Slogan 输入框' },
          { node: '40000793:541903', id: 'bio', x: 16, y: 1080, w: 370, h: 50, in: 'form', kind: 'field', label: 'Bio 输入框' }
        ] }),

      scr(DONE_A, '05c-done', '05c 识别结果 · 已回填 · Done', G4R, { main: 44, img: 'img/40000793-542352.jpg',
        layers: [
          { id: 'banner', node: '40000793:542194', x: 16, y: 150, w: 370, h: 72, img: 'img/40000793-542194.png', hidden: true },
          { id: 'fName', node: '40000793:542200', x: 16, y: 246, w: 370, h: 74, img: 'img/40000793-542200.png', hidden: true },
          { id: 'fJob', node: '40000793:542201', x: 16, y: 336, w: 370, h: 74, img: 'img/40000793-542201.png', hidden: true },
          { id: 'fCo', node: '40000793:542202', x: 16, y: 426, w: 370, h: 74, img: 'img/40000793-542202.png', hidden: true },
          { id: 'fSlo', node: '40000793:542203', x: 16, y: 516, w: 370, h: 74, img: 'img/40000793-542203.png', hidden: true },
          { id: 'fBio', node: '40000793:542204', x: 16, y: 606, w: 370, h: 76, img: 'img/40000793-542204.png', hidden: true }
        ],
        stagger: { layers: [], gap: 80, cover: [
          { x: 14, y: 148, w: 374, h: 76, color: '#F2EFEA' }, { x: 14, y: 244, w: 374, h: 78, color: '#F0EDE8' },
          { x: 14, y: 334, w: 374, h: 78, color: '#EFECE7' }, { x: 14, y: 424, w: 374, h: 78, color: '#EEEBE6' },
          { x: 14, y: 514, w: 374, h: 78, color: '#EDE8E2' }, { x: 14, y: 604, w: 374, h: 80, color: '#ECE8DF' } ] },
        intro: fillIn, introFrom: [PROC],
        fn: function (ctx) { var va = V(); if (va.fields) va.fields(ctx, FIELDS05C); },
        hotspots: [
          { node: '40000793:542418', x: 336, y: 64, w: 58, h: 44, kind: 'icon', radius: 'half', to: EDIT, t: 'custom', fn: doneToEdit, main: true, label: 'Done（导航右上）→ 编辑页（已填好）' },
          { on: 'key', key: 'Enter', to: EDIT, t: 'custom', fn: doneToEdit, label: '回车 = Done' },
          { node: '40000793:542383', x: 16, y: 788, w: 370, h: 52, kind: 'primary', radius: 20, to: PHOTO, t: 'push', label: 'View photo card' },
          { node: '40000793:542361', x: 279, y: 170, w: 95, h: 32, kind: 'pill', to: UNDONE, t: 'custom', fn: function (c) { var vb = window.VB_KIT; return vb && vb.undoClear ? vb.undoClear(c, { x: 30, y: 640, w: 342, h: 38 }) : c.anim(c.inEl, [{ opacity: 0 }, { opacity: 1 }], 200); }, label: 'Undo（先清字再换页，V1-30 乙）' },
          { node: 'I40000793:542354;40000046:75718;1042:47798', x: 7, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', to: H01B, t: 'push', reverse: true, label: '返回名片首页' },
          { node: '40000793:542369', x: 16, y: 706, w: 370, h: 52, kind: 'row', radius: 20, press: true, cursor: 'default', label: 'Logo（只按下）' },
          { node: '40000793:542363', id: 'name', x: 16, y: 272, w: 370, h: 48, kind: 'field', label: 'Name' },
          { node: '40000793:542364', id: 'job', x: 16, y: 362, w: 370, h: 48, kind: 'field', label: 'Job Title' },
          { node: '40000793:542365', id: 'co', x: 16, y: 452, w: 370, h: 48, kind: 'field', label: 'Company' },
          { node: '40000793:542366', id: 'slo', x: 16, y: 542, w: 370, h: 48, kind: 'field', label: 'Slogan' },
          { node: '40000793:542367', id: 'bio', x: 16, y: 632, w: 370, h: 50, kind: 'field', label: 'Bio' }
        ] }),
      scr(DONE_B, '05c-done-b', '05c 识别结果 · 已回填 · Done · 原帧', G4R)
    ]
  });

  var FIELDS05C = [
    { id: 'name', filled: true, box: { x: 16, y: 272, w: 370, h: 48 }, text: { x: 32, y: 287 }, demo: { src: 'self', rect: { x: 32, y: 285, w: 112, h: 22 }, text: 'Sarah Mitchell', glyph: [33, 139.5], cnt: 20 } },
    { id: 'job', filled: true, box: { x: 16, y: 362, w: 370, h: 48 }, text: { x: 32, y: 377 }, demo: { src: 'self', rect: { x: 32, y: 375, w: 133, h: 22 }, text: 'Account Director', glyph: [32.5, 161], cnt: 20 } },
    { id: 'co', filled: true, box: { x: 16, y: 452, w: 370, h: 48 }, text: { x: 32, y: 467 }, demo: { src: 'self', rect: { x: 32, y: 465, w: 67, h: 22 }, text: 'Flowtica', glyph: [33.5, 95], cnt: 20 } },
    { id: 'slo', filled: true, box: { x: 16, y: 542, w: 370, h: 48 }, text: { x: 32, y: 557 }, demo: { src: 'self', rect: { x: 32, y: 555, w: 133, h: 22 }, text: 'Ideas into reality.', glyph: [33.5, 161], cnt: 20 } },
    { id: 'bio', filled: true, box: { x: 16, y: 632, w: 370, h: 50 }, text: { x: 32, y: 648 }, demo: { src: 'self', rect: { x: 32, y: 646, w: 223, h: 22 }, text: 'Account director at Flowtica.', glyph: [32.5, 251], cnt: 160 } }
  ];
  FIELDS05C.forEach(function (f) { f.demo.at = { x: f.demo.rect.x, y: f.demo.rect.y }; });

  var FIELDS1 = [
    { id: 'name', box: { x: 16, y: 720, w: 370, h: 48 }, text: { x: 32, y: 735 },
      demo: { src: 'img/40000793-542352.jpg', rect: { x: 32, y: 285, w: 112, h: 22 }, at: { x: 31, y: 733 }, text: 'Sarah Mitchell', glyph: [33, 139.5], cnt: 20 } },
    { id: 'job', box: { x: 16, y: 810, w: 370, h: 48 }, text: { x: 32, y: 825 },
      demo: { src: 'img/40000793-542352.jpg', rect: { x: 32, y: 375, w: 133, h: 22 }, at: { x: 31, y: 823 }, text: 'Account Director', glyph: [32.5, 161], cnt: 20 } },
    { id: 'co', box: { x: 16, y: 900, w: 370, h: 48 }, text: { x: 32, y: 915 },
      demo: { src: 'img/40000793-542352.jpg', rect: { x: 32, y: 465, w: 67, h: 22 }, at: { x: 31, y: 913 }, text: 'Flowtica', glyph: [33.5, 95], cnt: 20 } },
    { id: 'slo', box: { x: 16, y: 990, w: 370, h: 48 }, text: { x: 32, y: 1005 },
      demo: { src: 'img/40000793-542352.jpg', rect: { x: 32, y: 555, w: 133, h: 22 }, at: { x: 31, y: 1003 }, text: 'Ideas into reality.', glyph: [33.5, 161], cnt: 20 } },
    { id: 'bio', box: { x: 16, y: 1080, w: 370, h: 50 }, text: { x: 32, y: 1096 },
      demo: { src: 'img/40000793-542352.jpg', rect: { x: 32, y: 646, w: 223, h: 22 }, at: { x: 31, y: 1094 }, text: 'Account director at Flowtica.', glyph: [32.5, 251], cnt: null } }
  ];
})();
