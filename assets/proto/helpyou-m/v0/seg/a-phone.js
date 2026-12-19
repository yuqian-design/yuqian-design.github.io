(function () {
  var M20 = '40000776:456644', M21 = '40000779:533825', M23 = '40000776:452535', M23I = '40000776:451464',
    M25 = '40000779:535495', M26 = '40000774:301072', M27 = '40000779:537209';
  var G = '帮你理 · 手机';
  var K = 402 / 375;
  function z(r) { return { x: Math.round(r.x * K), y: Math.round(r.y * K), w: Math.round(r.w * K), h: Math.round(r.h * K) }; }
  function M(k, d) { var m = window.FLOW && FLOW.MOTION; return m && m[k] != null ? m[k] : d; }
  function ext(o, e) { for (var k in (e || {})) o[k] = e[k]; return o; }
  function reducedNow() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

  var SHEET21 = { x: 0, y: 502, w: 402, h: 372 };
  var SHEET27 = { x: 8, y: 514, w: 386, h: 336 };
  var CLOSE = { x: 10, y: 54, w: 44, h: 44 };

  var NOTE = '#FDFBF9';
  var T_LINES = [0, 1, 2, 3, 4, 5].map(function (i) { return { x: 32, y: 162 + i * 28, w: 338, h: 28 }; });
  var T_COUNT = { x: 32, y: 352, w: 124, h: 26 };
  var T_ROWS = [386, 434, 482].map(function (y) { return { x: 34, y: y - 1, w: 334, h: 46 }; });
  var T_STACK = { x: 38, y: 528, w: 330, h: 170 };
  function preCover(e) {
    var k = FLOW.kit;
    return [].concat(T_LINES, [T_COUNT], T_ROWS, [T_STACK]).map(function (r) { return k.cover(e, r, NOTE); });
  }
  function m23Intro(ctx) {
    var e = ctx.el, k = ctx.kit, T = ctx.tl;
    var pre = e._preCover || [];
    e._preCover = null;
    var typing = k.type(e, { lines: T_LINES, cps: 260, from: { x: 30, y: 200 } });
    var cCount = k.cover(e, T_COUNT, NOTE);
    var cRows = T_ROWS.map(function (r) { return k.cover(e, r, NOTE); });
    var cStack = k.cover(e, T_STACK, NOTE);
    pre.forEach(function (d) { d.remove(); });
    function reveal(d, fast) {
      if (fast || ctx.reduced) { d.remove(); return; }
      d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M('listItem', 300), easing: 'ease-out', fill: 'forwards' }).onfinish = function () { d.remove(); };
    }
    T.at(1150, function (fast) { reveal(cCount, fast); });
    cRows.forEach(function (d, i) { T.at(1250 + i * 140, function (fast) { reveal(d, fast); }); });
    T.at(1700, function (fast) {
      if (fast || ctx.reduced) { cStack.remove(); return; }
      var host = e.querySelector('.fl-content') || e;
      var clipBox = document.createElement('div');
      clipBox.className = 'fl-kit';
      clipBox.style.cssText = 'position:absolute;left:0;top:0;width:402px;height:708px;overflow:hidden;pointer-events:none';
      host.appendChild(clipBox);
      var piece = k.crop(e, { src: 'self', rect: T_STACK });
      clipBox.appendChild(piece);
      var a = piece.animate([{ transform: 'translateY(96px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .55 }, { transform: 'none', opacity: 1 }],
        { duration: 520, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' });
      cStack.remove();
      a.onfinish = function () { clipBox.remove(); };
      e._stackAnim = { a: a, box: clipBox };
    });
    T.at(2250, function () { if (e._stackAnim) { e._stackAnim.box.remove(); e._stackAnim = null; } });
    return Promise.all([typing.done, T.done()]);
  }
  function sheetDownToNote(c) {
    if (c.reverse) return c.anim(c.reverse ? c.outEl : c.inEl, [{ opacity: 1 }, { opacity: 0 }], M('fade', 240));
    var inn = c.inEl, st = c.stage;
    inn._preCover = preCover(inn);
    var fly = document.createElement('div');
    fly.className = 'fl-flyer fl-clone';
    fly.style.cssText = 'position:absolute;left:0;top:' + SHEET21.y + 'px;width:402px;height:' + SHEET21.h + 'px;overflow:hidden;border-radius:25px 25px 0 0;z-index:50;pointer-events:none';
    var im = document.createElement('img');
    im.src = 'img/m21.webp'; im.alt = '';
    im.style.cssText = 'position:absolute;left:0;top:' + (-SHEET21.y) + 'px;width:402px;height:874px;max-width:none';
    fly.appendChild(im); st.appendChild(fly);
    var out = c.outEl;
    out.style.zIndex = 5;
    out.style.clipPath = 'inset(0 0 ' + SHEET21.h + 'px 0)';
    return Promise.all([
      c.anim(out, [{ opacity: 1 }, { opacity: 0 }], M('fade', 240), { easing: 'ease-out' }),
      c.anim(fly, [{ transform: 'none' }, { transform: 'translateY(' + SHEET21.h + 'px)' }], 320, { easing: 'cubic-bezier(.32,.72,0,1)' })
    ]).then(function () { fly.remove(); });
  }

  var RETRY = { x: 284, y: 488, w: 76, h: 32 };
  function retryFn(ctx) {
    var e = ctx.el, d = (e._hots || []).filter(function (h) { return h._hot && h._hot.hy === 'retry'; })[0];
    if (!d) return;
    d.addEventListener('click', function () {
      if (e._retrying) return;
      e._retrying = true;
      var p = ctx.kit.patch(e, RETRY, { from: { x: 280, y: 504 } });
      var s = ctx.kit.spinner(e, { x: 313, y: 496, size: 16, type: 'ring', color: '#A08436' });
      setTimeout(function () { p.remove(); s.remove(); e._retrying = false; }, 800);
    });
  }

  function spin(el) {
    if (reducedNow()) return null;
    return el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 900, iterations: Infinity });
  }
  function m25Fn(ctx) {
    if (ctx.reverse) return;
    var e = ctx.el, k = ctx.kit, T = ctx.tl;
    var SP = { x: 336, y: 350, w: 20, h: 20 };
    var p1 = k.patch(e, SP, { from: { x: 330, y: 360 } });
    var s1 = k.crop(e, { src: 'self', rect: SP });
    var a1 = spin(s1);
    T.at(1000, function () {
      if (a1) a1.cancel();
      s1.remove();
      var chk = k.crop(e, { src: 'self', rect: { x: 57, y: 315, w: 14, h: 14 }, at: { x: 57, y: 363 } });
      chk.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.32,.72,0,1)' });
    });
    T.at(1150, function () {
      var s2 = k.crop(e, { src: 'self', rect: SP, at: { x: 336, y: 398 } });
      s2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
      spin(s2);
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'ArrowRight' || ev.metaKey || ev.ctrlKey || ev.altKey || !window.FLOW || !FLOW.current) return;
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    var c = FLOW.current();
    if (!c || c.id !== M27 || FLOW.busy()) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    FLOW.restart();
  }, true);

  function press(r, kind, e) { var o = ext({ x: r.x, y: r.y, w: r.w, h: r.h, kind: kind || 'button', press: true }, e); if (r.in) o.in = r.in; return o; }
  var RISE21 = { t: 'rise', panel: SHEET21 };
  var DOWN21 = { t: 'rise', panel: SHEET21, reverse: true };
  var RISE27 = { t: 'rise', panel: SHEET27 };
  var DOWN27 = { t: 'rise', panel: SHEET27, reverse: true };
  var SWAP_BOTTOM = { t: 'swap', region: { x: 0, y: 520, w: 402, h: 354 } };

  function noteCommon(selfPlus) {
    var autoY = selfPlus ? 632 : 722;
    return [
      ext({ node: '40000776:452610', x: CLOSE.x, y: CLOSE.y, w: CLOSE.w, h: CLOSE.h, kind: 'icon', radius: 'half', to: M20, t: 'fade', label: '✕ 关掉（回首页）' }),
      press({ x: 279, y: 776, w: 44, h: 44 }, 'icon', { radius: 'half', label: '话筒（只按下）' }),
      press({ x: 310, y: autoY, w: 76, h: 44 }, 'pill', { radius: 16, label: 'Organize as Auto（只按下）' }),
      { node: '40000776:452726', x: 288, y: 482, w: 66, h: 44, kind: 'pill', radius: 14, hy: 'retry', fn: function () {}, label: 'Retry（这一行转 0.8 秒再回原样）' }
    ];
  }

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'a-phone',
    screens: [
      { id: M20, alias: 'm20', name: '按钮-英文（首页列表）', w: 402, h: 874, img: 'img/m20.webp', main: 1, group: G,
        hotspots: [
          ext(z({ x: 15, y: 707, w: 56, h: 56 }), { node: '40000776:456650', kind: 'icon', radius: 'half', to: M21, main: true, label: '⊕ 放材料 → 数据去向说明' }, RISE21),
          ext(press(z({ x: 81, y: 707, w: 213, h: 56 }), 'pill', { radius: 'half', label: 'Hold or tap to ask（只按下）' }), {}),
          press(z({ x: 304, y: 707, w: 56, h: 56 }), 'icon', { radius: 'half', label: '录音（只按下）' }),
          press({ x: 0, y: 53, w: 50, h: 50 }, 'icon', { radius: 12, label: '左上 Flowtica（只按下）' }),
          press({ x: 261, y: 55, w: 44, h: 44 }, 'icon', { radius: 'half', label: '复制（只按下）' }),
          press({ x: 312, y: 55, w: 44, h: 44 }, 'icon', { radius: 'half', label: '分享（只按下）' }),
          press({ x: 360, y: 55, w: 42, h: 44 }, 'icon', { radius: 'half', label: '更多（只按下）' }),
          press(z({ x: 0, y: 104, w: 372, h: 128 }), 'card', { radius: 21, label: '列表第 1 条（只按下）' }),
          press(z({ x: 0, y: 242, w: 372, h: 82 }), 'card', { radius: 21, label: '列表第 2 条（只按下）' }),
          press(z({ x: 0, y: 334, w: 372, h: 82 }), 'card', { radius: 21, label: '列表第 3 条（只按下）' }),
          press(z({ x: 0, y: 426, w: 372, h: 136 }), 'card', { radius: 21, label: '列表第 4 条（只按下）' }),
          press(z({ x: 0, y: 572, w: 372, h: 128 }), 'card', { radius: 21, label: '列表第 5 条（只按下）' })
        ] },

      { id: M21, alias: 'm21', name: '21 手机 · 第一次用 · 数据去向说明', w: 402, h: 874, img: 'img/m21.webp', main: 2, group: G,
        hotspots: [
          { node: '40000779:535493', x: 20, y: 742, w: 362, h: 48, kind: 'primary-dark', radius: 'half', to: M23, t: 'custom', fn: sheetDownToNote, main: true, label: 'Continue → 放了材料' },
          ext({ node: '40000779:535486', x: 166, y: 790, w: 69, h: 44, kind: 'pill', radius: 14, to: M20, label: 'Not now → 回首页' }, DOWN21),
          ext({ node: '40000779:533900', x: CLOSE.x, y: CLOSE.y, w: CLOSE.w, h: CLOSE.h, kind: 'icon', radius: 'half', to: M20, label: '✕ → 回首页' }, DOWN21),
          { node: '40000779:535484', x: 106, y: 690, w: 100, h: 44, kind: 'link', press: true, label: 'Privacy Policy（只按下）' },
          ext({ on: 'key', key: 'Escape', to: M20, label: 'Esc = Not now' }, DOWN21)
        ] },

      { id: M23, alias: 'm23', name: '全局ask（放了材料）', w: 402, h: 874, img: 'img/m23.webp', main: 3, group: G,
        intro: m23Intro, introFrom: [M21], fn: retryFn,
        hotspots: [
          { node: '40000776:455549', x: 344, y: 776, w: 44, h: 44, kind: 'primary-dark', radius: 'half', to: M25, t: 'fade', main: true, label: '↑ 发送 → 整理中' },
          ext({ node: '40000776:455535', x: 232, y: 776, w: 44, h: 44, kind: 'icon', radius: 'half', to: M23I, label: '＋ 展开采集键' }, SWAP_BOTTOM)
        ].concat(noteCommon(false)) },

      { id: M23I, alias: 'm23i', name: '全局ask（点了 ＋，多一排采集键）', w: 402, h: 874, img: 'img/m23i.webp', group: G, fn: retryFn,
        hotspots: [
          { node: '40000776:456607', x: 344, y: 776, w: 44, h: 44, kind: 'primary-dark', radius: 'half', to: M25, t: 'fade', main: true, label: '↑ 发送 → 整理中' },
          ext({ node: '40000776:456608', x: 232, y: 776, w: 44, h: 44, kind: 'icon', radius: 'half', to: M23, label: '＋ 收回采集键' }, SWAP_BOTTOM),
          press({ x: 16, y: 688, w: 88, h: 72 }, 'card', { radius: 14, label: 'Scan（只按下）' }),
          press({ x: 110, y: 688, w: 88, h: 72 }, 'card', { radius: 14, label: 'Photo（只按下）' }),
          press({ x: 204, y: 688, w: 88, h: 72 }, 'card', { radius: 14, label: 'Files（只按下）' }),
          press({ x: 298, y: 688, w: 88, h: 72 }, 'card', { radius: 14, label: 'Paste（只按下）' })
        ].concat(noteCommon(true)) },

      { id: M25, alias: 'm25', name: '25 手机 · 整理中 · 每个文件的进度', w: 402, h: 874, img: 'img/m25.webp', main: 4, group: G, fn: m25Fn,
        hotspots: [
          { on: 'timer', ms: 2600, to: M26, t: 'fade', dur: M('replace', 200), main: true, label: '读完 → 结果页（2.6 秒）' },
          { node: '40000779:537202', x: 325, y: 772, w: 61, h: 44, kind: 'pill', radius: 14, to: M23, t: 'fade', label: 'Cancel → 回放了材料' },
          { node: '40000779:535570', x: CLOSE.x, y: CLOSE.y, w: CLOSE.w, h: CLOSE.h, kind: 'icon', radius: 'half', to: M20, t: 'fade', label: '✕ → 回首页' },
          { x: 16, y: 126, w: 370, h: 560, to: M26, t: 'fade', tab: false, label: '点便签直接看结果' }
        ] },

      { id: M26, alias: 'm26', name: '26 手机 · 结果页 · 乙 先读摘要', w: 402, h: 874, img: 'img/m26_base.webp', main: 5, group: G,
        regions: [{ id: 'doc', x: 16, y: 100, w: 370, h: 774, img: 'img/m26_body.webp', cx: 16, cy: 100, cw: 370, ch: 828 }],
        layers: [{ id: 'over', x: 0, y: 760, w: 402, h: 114, img: 'img/m26_over.webp' }],
        autoScroll: false,
        hotspots: [
          ext({ node: '40000774:301140', x: 348, y: 430, w: 24, h: 44, in: 'doc', kind: 'badge', radius: 8, to: M27, main: true, label: '第二条的来源小标 1 → 底部出来源' }, RISE27),
          ext({ node: '40000774:301221', x: 307, y: 794, w: 73, h: 44, kind: 'primary-dark', radius: 18, to: M27, label: 'Review → 底部出来源' }, RISE27),
          { node: '40000774:301073', x: 0, y: 54, w: 48, h: 44, kind: 'icon', radius: 12, to: M20, t: 'push', reverse: true, label: '‹ 返回首页' },
          press({ x: 258, y: 54, w: 128, h: 44 }, 'pill', { radius: 14, label: 'View 5 sources（只按下）' }),
          press({ x: 348, y: 352, w: 24, h: 44, in: 'doc' }, 'badge', { radius: 8, label: '第 1 条来源小标（只按下）' }),
          press({ x: 348, y: 532, w: 24, h: 44, in: 'doc' }, 'badge', { radius: 8, label: '第 3 条来源小标（只按下）' }),
          press({ x: 348, y: 610, w: 24, h: 44, in: 'doc' }, 'badge', { radius: 8, label: '第 4 条来源小标（只按下）' }),
          press({ x: 327, y: 664, w: 24, h: 44, in: 'doc' }, 'badge', { radius: 8, label: '第 5 条来源小标 3（只按下）' }),
          press({ x: 348, y: 664, w: 24, h: 44, in: 'doc' }, 'badge', { radius: 8, label: '第 5 条来源小标 4（只按下）' }),
          press({ x: 373, y: 430, w: 22, h: 44, in: 'doc' }, 'icon', { radius: 8, label: '第 2 条展开（只按下）' }),
          press({ x: 373, y: 532, w: 22, h: 44, in: 'doc' }, 'icon', { radius: 8, label: '第 3 条展开（只按下）' }),
          press({ x: 373, y: 610, w: 22, h: 44, in: 'doc' }, 'icon', { radius: 8, label: '第 4 条展开（只按下）' }),
          press({ x: 373, y: 664, w: 22, h: 44, in: 'doc' }, 'icon', { radius: 8, label: '第 5 条展开（只按下）' })
        ] },

      { id: M27, alias: 'm27', name: '27 手机 · 点引用小标，底部出来源', w: 402, h: 874, img: 'img/m27.webp', main: 6, group: G,
        hotspots: [
          ext({ x: 0, y: 0, w: 402, h: 514, to: M26, tab: false, label: '点遮罩收起' }, DOWN27),
          ext({ on: 'wheel', dir: 'up', x: 8, y: 514, w: 386, h: 336, to: M26, label: '往下拖抽屉收起' }, DOWN27),
          ext({ node: '40000779:537487', x: 141, y: 514, w: 120, h: 30, kind: 'icon', radius: 12, cursor: 'grab', to: M26, label: '把手（点或往下拖收起）' }, DOWN27),
          ext({ on: 'key', key: 'Escape', to: M26, label: 'Esc = 收起' }, DOWN27),
          press({ x: 28, y: 678, w: 346, h: 70 }, 'card', { radius: 10, label: '照片摘录（只按下）' }),
          { node: '40000793:541438', x: 24, y: 748, w: 112, h: 44, kind: 'link', press: true, label: 'Open original（只按下）' }
        ] }
    ]
  });
})();
