(function () {
  function keepScroll(c) {
    if (c.restored) return;
    var a = c.outEl && c.outEl.querySelectorAll('.fl-region'), b = c.inEl && c.inEl.querySelectorAll('.fl-region');
    if (!a || !b || a.length !== b.length) return;
    for (var i = 0; i < a.length; i++) { b[i].scrollTop = a[i].scrollTop; }
  }
  function pop(layer) {
    return function (c) {
      keepScroll(c);
      var M = c.MOTION;
      var src = c.reverse ? c.outEl : c.inEl;
      var L = src._layers && src._layers[layer];
      if (c.reverse) {
        return c.anim(src, [{ opacity: 1 }, { opacity: 0 }], M.popOut, { easing: 'ease-out' });
      }
      var jobs = [c.anim(src, [{ opacity: 0 }, { opacity: 1 }], M.replaceOut)];
      if (L) jobs.push(c.anim(L, [{ opacity: 0, transform: 'translateY(' + (-M.popShift) + 'px)' }, { opacity: 1, transform: 'none' }], M.popIn, { easing: M.popEase }));
      return Promise.all(jobs);
    };
  }

  var S1 = '场景一 · 4 来源和原件';
  var ID07 = '40000763:136571', ID07B = '40000772:241965';
  var ID07N = '40000772:258417', ID07F = '40000793:548137';
  var SIDEBAR = { x: 1128, y: 92, w: 372, h: 878 };
  function closeBar(extra) {
    var h = { to: 'back', fallback: ID07, t: 'sidebar', reverse: true, panel: SIDEBAR };
    for (var k in (extra || {})) h[k] = extra[k];
    return h;
  }
  var SRC = ['Handwritten notes', 'Lease agreement – signed.pdf', 'Repair estimates.pdf', 'Inspection report.pdf', 'Claude · Withholding rent over a roof leak'];
  function sourceCards(ys, first) {
    return ys.map(function (y, i) {
      var h = { x: 1144, y: y[0], w: 340, h: y[1], kind: 'card', label: (i + 1) + ' · ' + SRC[i] };
      if (i === 0 && first) { h.to = first; h.t = 'fade'; h.label += '（到原件）'; }
      else { h.tip = SRC[i]; h.label += '（不接）'; }
      return h;
    });
  }

  var SEG = {
    name: 'c-sources',
    screens: [
      {
        id: ID07B, alias: '07b', name: '07b 结果页 · 悬停来源角标', w: 1512, h: 1898, main: 32.5, group: S1,
        img: 'img/40000772-241965__c0_0_1512_982.webp',
        regions: [{ id: 'mid', x: 416, y: 92, w: 1084, h: 890, img: 'img/40000772-242001.webp', cx: 416, cy: 92, cw: 1084, ch: 1794 }],
        layers: [{ id: 'tip', node: '40000772:244237', in: 'mid', x: 1215, y: 580, w: 227, h: 76, img: 'img/40000772-244237.webp' }],
        hotspots: [
          { node: '40000772:242130', in: 'mid', x: 1433, y: 597, w: 26, h: 26, kind: 'badge', to: '40000772:244570', t: 'custom', fn: pop('pop'), label: '点角标 1 → 证据卡' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID07 }
        ]
      },
      {
        id: '40000772:244570', alias: '07c', name: '07c 结果页 · 点来源角标出证据卡', w: 1512, h: 1898, group: S1,
        img: 'img/40000772-244570__c0_0_1512_982.webp',
        regions: [{ id: 'doc', x: 416, y: 92, w: 1084, h: 890, img: 'img/40000772-244606.webp', cx: 416, cy: 92, cw: 1084, ch: 1794 }],
        layers: [{ id: 'pop', node: '40000772:246842', in: 'doc', x: 1081, y: 617, w: 388, h: 182, img: 'img/40000772-246842.webp' }],
        hotspots: [
          { node: '40000772:246847', in: 'doc', x: 1110, y: 740, w: 53, h: 28, kind: 'pill', radius: 6,     scale: 1, to: 'back', fallback: ID07B, t: 'custom', fn: pop('pop'), reverse: true, label: 'Close' },
          { node: '40000772:242130', in: 'doc', x: 1433, y: 597, w: 26, h: 26, kind: 'badge', to: 'back', fallback: ID07B, t: 'custom', fn: pop('pop'), reverse: true, label: '再点角标 1 = 收起' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID07B, t: 'custom', fn: pop('pop'), reverse: true }
        ]
      },
      {
        id: ID07N, alias: '07n', name: '07n 结果页 · 全部来源', w: 1512, h: 2280, group: S1,
        img: 'img/40000772-258417__c0_0_1512_982.webp',
        regions: [{ id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000772-258454.webp', cx: 416, cy: 92, cw: 762, ch: 2126 }],
        hotspots: sourceCards([[147, 91], [247, 91], [347, 91], [447, 91], [547, 91]], ID07F).concat([
          closeBar({ node: '40000772:258849', x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', label: '关闭来源栏' }),
          closeBar({ on: 'key', key: 'Escape' })
        ])
      },
      {
        id: '40000772:271033', alias: '07o', name: '07o 结果页 · 换一种写法', w: 1512, h: 1898, group: S1,
        img: 'img/40000772-271033__c0_0_1512_982.webp',
        regions: [{ id: 'mid', x: 416, y: 92, w: 1084, h: 890, img: 'img/40000772-271069.webp', cx: 416, cy: 92, cw: 1084, ch: 1794 }],
        layers: [
          { id: 'm1', node: '40000780:537697', x: 888, y: 52, w: 344, h: 282, img: 'img/40000780-537697.webp' },
          { id: 'm2', node: '40000780:537677', x: 1140, y: 168, w: 292, h: 222, img: 'img/40000780-537677.webp' }
        ],
        fn: submenu,
        hotspots: [
          { node: '40000772:271033', x: 0, y: 0, w: 1512, h: 982, to: 'back', fallback: ID07, pop: true, label: '点别处 → 收起（回进来的那一屏）' },
          { x: 944, y: 100, w: 232, h: 54, kind: 'menuitem', to: 'back', fallback: ID07, pop: true, memoFlash: true, tip: 'Auto', label: 'Auto（收起 + 亮 Internal memo 胶囊）' },
          { x: 944, y: 158, w: 232, h: 54, kind: 'menuitem', to: 'back', fallback: ID07, pop: true, memoFlash: true, tip: 'To-do', label: 'To-do（收起 + 亮 Internal memo 胶囊）' },
          { x: 944, y: 216, w: 232, h: 54, kind: 'menuitem', hover: false, subMemo: true, press: true, label: 'Memo（悬停或点：只展开二级）' },
          { x: 1196, y: 216, w: 180, h: 34, kind: 'menuitem', sub2: true, to: 'back', fallback: ID07, pop: true, label: 'Internal memo（当前）' },
          { x: 1196, y: 254, w: 180, h: 34, kind: 'menuitem', sub2: true, to: 'back', fallback: ID07, pop: true, label: 'Meeting notes' },
          { x: 1196, y: 292, w: 180, h: 34, kind: 'menuitem', sub2: true, to: 'back', fallback: ID07, pop: true, label: 'Medical record' },
          { on: 'key', key: 'Escape', to: 'back', fallback: ID07, pop: true }
        ]
      },
      {
        id: '40000772:274014', alias: '08d', name: '08d 结果页 · 删除一份来源', w: 1512, h: 2280, group: S1,
        img: 'img/40000772-274014__c0_0_1512_982.webp',
        regions: [{ id: 'doc', x: 416, y: 92, w: 712, h: 890, img: 'img/40000772-274051.webp', cx: 416, cy: 92, cw: 762, ch: 2126 }],
        hotspots: [
          { x: 1351, y: 570, w: 43, h: 32, kind: 'button', to: 'back', fallback: ID07N, label: 'Cancel → 回进来的那一屏' },
          { x: 1402, y: 572, w: 66, h: 28, kind: 'button', radius: 6, fn: function () {}, tip: 'Remove from this note', label: 'Remove（不换屏）' }
        ].concat(sourceCards([[147, 91], [247, 91], [347, 91]], ID07F), [
          { x: 1144, y: 627, w: 340, h: 91, kind: 'card', tip: SRC[4], label: '5 · ' + SRC[4] + '（不接）' },
          closeBar({ x: 1456, y: 104, w: 32, h: 32, kind: 'icon', radius: 'half', label: '关闭来源栏' }),
          { on: 'key', key: 'Escape', to: 'back', fallback: ID07N }
        ])
      },
    ]
  };

  function submenu(ctx) {
    var el = ctx.el, kit = ctx.kit, M = ctx.MOTION, m2 = ctx.layers && ctx.layers.m2;
    if (!m2) return;
    var MEMO = { x: 944, y: 216, w: 232, h: 54 }, SUB = { x: 1188, y: 208, w: 196, h: 126 };
    var bg = kit.patch(el, MEMO, { src: 'img/40000780-537697.webp', from: { x: 1180 - 888, y: 185 - 52 } });
    bg.firstChild.firstChild.style.width = '344px';
    var row = kit.crop(el, { src: 'img/40000780-537697.webp', rect: { x: MEMO.x - 888, y: MEMO.y - 52, w: MEMO.w, h: MEMO.h }, at: MEMO });
    row.style.filter = 'brightness(1.044)'; row.style.mixBlendMode = 'multiply';
    var plain = [bg, row];
    var open = false, hideT = null;
    m2.style.opacity = 0; m2.style.pointerEvents = 'none';
    var subHots = [].filter.call(el.querySelectorAll('.fl-hot'), function (d) { return d._hot && d._hot.sub2; });
    subHots.forEach(function (d) { d.style.display = 'none'; });
    function show(on) {
      if (on === open) return;
      open = on;
      subHots.forEach(function (d) { d.classList.remove('fl-flash'); d.style.display = on ? '' : 'none'; });
      plain.forEach(function (p) { p.style.transition = 'opacity ' + (on ? M.hoverFast : M.popOut) + 'ms'; p.style.opacity = on ? 0 : 1; });
      if (ctx.reduced) { m2.style.opacity = on ? 1 : 0; return; }
      if (on) m2.animate([{ opacity: 0, transform: 'translateX(' + (-M.popShift) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: M.popIn, easing: M.popEase, fill: 'both' });
      else m2.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.popOut, easing: 'ease-out', fill: 'both' });
      m2.style.opacity = on ? 1 : 0;
    }
    function inside(R, x, y, pad) { return x >= R.x - pad && x <= R.x + R.w + pad && y >= R.y - pad && y <= R.y + R.h + pad; }
    function mv(e) {
      if (FLOW.current() !== ctx.screen) { document.removeEventListener('mousemove', mv); return; }
      var st = el.getBoundingClientRect(), k = st.width / 1512;
      var x = (e.clientX - st.left) / k, y = (e.clientY - st.top) / k;
      var on = inside(MEMO, x, y, 0) || (open && (inside(SUB, x, y, 4) || (x >= MEMO.x + MEMO.w - 40 && x <= SUB.x && y >= MEMO.y - 8 && y <= SUB.y + SUB.h)));
      clearTimeout(hideT);
      if (on) show(true); else if (open) hideT = setTimeout(function () { show(false); }, 250);
    }
    document.addEventListener('mousemove', mv);
    [].forEach.call(el.querySelectorAll('.fl-hot'), function (d) {
      if (!d._hot) return;
      if (d._hot.subMemo) d.addEventListener('click', function () { clearTimeout(hideT); show(true); });
      if (d._hot.memoFlash) d.addEventListener('click', function () { ctx.state.memoFlash = true; });
    });
  }
  (window.FLOW_SEGMENTS || []).forEach(function (seg) {
    (seg.screens || []).forEach(function (sc) {
      var pill = (sc.hotspots || []).filter(function (h) { return typeof h.label === 'string' && h.label.indexOf('Internal memo（只给提示') === 0; })[0];
      if (!pill) return;
      var prev = sc.fn;
      sc.fn = function (ctx) {
        if (prev) prev(ctx);
        if (!ctx.state.memoFlash) return;
        delete ctx.state.memoFlash;
        ctx.kit.flashRow(ctx.el, { x: pill.x, y: pill.y, w: pill.w, h: pill.h, in: pill.in }, { radius: 14 });
      };
    });
  });

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push(SEG);
})();
