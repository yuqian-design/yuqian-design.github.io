(function () {
  var F = window.FLOW || {}, M = F.MOTION || {};
  function noop() {}
  function setOf(a) { var o = {}; a.forEach(function (k) { o[k] = 1; }); return o; }

  var S01 = '40000772:237418', S09B = '40000776:530285', S09C = '40000772:278848', S09D_IMG = 'img/40000772-268186__c0_0_1512_982.webp';
  var INPUT1 = ['40000775:301568', '40000772:235174', '40000772:228473', '40000772:232941', '40000772:214559', '40000772:216788', '40000775:301703',
    '40000775:301837', '40000772:256170', '40000772:218977', '40000772:224006', '40000772:203399', '40000772:210069', '40000772:212308', '40000772:226235',
    '40000772:230702', '40000772:247179', '40000772:249418', '40000770:153717', '40000770:155935', '40000770:158152'];
  var INPUT = INPUT1.concat([S09C]);
  var L06 = ['40000772:161618', '40000772:174639', '40000772:182560', '40000772:205636', '40000772:251730', '40000775:308927', '40000772:179097',
    '40000772:195233', '40000772:197948', '40000772:189691', '40000772:200670', '40000775:313386', '40000772:241965', '40000772:244570', '40000772:258417',
    '40000772:271033', '40000772:274014', '40000793:548137', '40000793:551991', '40000793:555394', '40000793:558798', '40000793:542534', '40000793:545429'];
  var L09 = ['40000772:265065', '40000772:192443', '40000772:168555', '40000773:289612', '40000773:292438', '40000772:221220', 'h10-second', 'h10-end', 'h10-dismissed',
   
    '40000773:283966', '40000773:286756', '40000773:295235', '40000773:298068', '40000776:527985'];
  var LISTS = [
    { screens: [S01], rows: [[186, 77, 1], [263, 77], [340, 93], [433, 77], [510, 77], [587, 65], [652, 65], [717, 101], [818, 101], [919, 63]] },
    { screens: L06.concat(['40000763:136571', '40000772:186995']),
      rows: [[186, 77], [263, 77], [340, 93], [433, 77], [510, 77, 1], [587, 77], [664, 65], [729, 65], [794, 101], [895, 87]] },
    { screens: ['40000763:146766'], rows: [[186, 77], [263, 77], [356, 77], [433, 77, 1], [510, 77], [587, 65], [652, 65], [717, 101], [818, 101], [919, 63]] },
    { screens: L09, rows: [[186, 77, 1], [263, 77], [340, 93], [433, 77], [510, 65], [575, 77], [652, 65], [717, 65], [782, 101], [883, 99]] }
  ];
  var LISTED = []; LISTS.forEach(function (g) { LISTED = LISTED.concat(g.screens); });
  var NOLIST = [S09B, '40000763:139202', '40000772:268186', '40000772:261992'];
  var DIGEST_ON = setOf(INPUT.concat(['40000772:268186', '40000772:261992']));
  var CLEAR = LISTED.concat(NOLIST, INPUT);
  var isInput = setOf(INPUT);

  var NAV = [
    { n: 'Home', x: 4, y: 271, w: 56, h: 66 },
    { n: 'Library', x: 4, y: 341, w: 56, h: 66 },
    { n: 'Calendar', x: 3, y: 411, w: 58, h: 66 },
    { n: 'Record', x: 4, y: 481, w: 56, h: 66 },
    { n: 'Digest', x: 4, y: 551, w: 56, h: 66 },
    { n: 'History', x: 4, y: 621, w: 56, h: 66 },
    { n: 'Credits', x: 8, y: 862, w: 48, h: 48, r: 12 },
    { n: 'Account', x: 12, y: 926, w: 40, h: 40, r: 12 }
  ];
  function navHots(sel, lib) {
    return NAV.map(function (n) {
      var h = { x: n.x, y: n.y, w: n.w, h: n.h, kind: 'nav', tip: { text: n.n, at: 'right', gap: 8 }, label: n.n };
      if (n.r) h.radius = n.r;
      if (n.n === sel) { h.fn = noop; h.label = n.n + '（当前）'; }
      else if (n.n === 'Library' && lib) {
        h.to = lib; h.t = 'rise'; h.reverse = true; h.travel = M.panelTravel || 32; h.panel = BOX; h.heLib = true;
        h.label = 'Library（收起输入框、回首页）';
      }
      return h;
    });
  }
  var BOX = { x: 336, y: 196, w: 840, h: 579 };

  function rowHots(rows) {
    return rows.map(function (r) {
      var h = { x: 76, y: r[0], w: 328, h: r[1], kind: 'row', radius: 16, cursor: 'default', tab: false, label: '会议列表一行' };
      if (r[2]) { h.hover = false; h.pressFx = false; h.label = '会议列表 · 当前打开的这一场'; }
      else h.fn = noop;
      return h;
    });
  }
  var LIST_BAR = [
    { x: 76, y: 52, w: 32, h: 32, kind: 'icon', fn: noop, tip: 'Hide sidebar', label: '收起列表' },
    { x: 372, y: 52, w: 32, h: 32, kind: 'icon', fn: noop, tip: 'Search', label: '搜索' },
    { x: 76, y: 100, w: 44, h: 36, kind: 'tab', tone: 'dark', fn: noop, tip: 'Meetings', label: '页签 Meetings（当前）' },
    { x: 130, y: 100, w: 38, h: 36, kind: 'tab', fn: noop, tip: 'To-dos', label: '页签 To-dos' },
    { x: 168, y: 100, w: 38, h: 36, kind: 'tab', fn: noop, tip: 'Memos', label: '页签 Memos' },
    { x: 206, y: 100, w: 38, h: 36, kind: 'tab', fn: noop, tip: 'Filter by tag', label: '标签 红' },
    { x: 244, y: 100, w: 38, h: 36, kind: 'tab', fn: noop, tip: 'Filter by tag', label: '标签 绿' },
    { x: 282, y: 100, w: 44, h: 36, kind: 'tab', fn: noop, tip: 'Filter by tag', label: '标签 紫' }
  ];
  var EDITOR = { x: 1411, y: 8, w: 90, h: 24, kind: 'icon', fn: noop, tip: 'Switch mode', label: 'Editor ⌄' };

  var TL_SVG = {
    close: '<path d="M3.6 3.6l4.8 4.8M8.4 3.6l-4.8 4.8"/>',
    min: '<path d="M3 6h6"/>',
    zoom: '<path d="M6 3v6M3 6h6"/>'
  };
  function tlFn(o) {
    var root = o.el; if (!root) return;
    var c = root.querySelector('.fl-content'); if (!c) return;
    var w = root._heTL;
    if (!w) {
      w = root._heTL = document.createElement('div');
      w.className = 'he-tl';
      w.style.cssText = 'position:absolute;left:14px;top:14px;width:52px;height:12px;pointer-events:none;opacity:0;z-index:29;transition:opacity ' + (M.hoverFast || 100) + 'ms ' + (M.hoverEase || 'ease');
      ['close', 'min', 'zoom'].forEach(function (k, i) {
        var s = document.createElement('div');
        s.style.cssText = 'position:absolute;top:0;left:' + (i * 20) + 'px;width:12px;height:12px';
        s.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="1.2" stroke-linecap="round">' + TL_SVG[k] + '</svg>';
        w.appendChild(s);
      });
      c.appendChild(w);
    }
    w.style.opacity = o.on ? 1 : 0;
  }
  var TL = { on: 'hover', x: 10, y: 10, w: 60, h: 20, fn: tlFn, cursor: 'default', label: '窗口三键（悬停出符号）' };

  var MEET = {
    dep: ['Today 14:00', '2 h 08 m'],
    lease: ['Today 11:50', '1 m 30 s'],
    repair: ['Today 11:05', '3 m 10 s'],
    audio: ['Today 10:40'],
    alv: ['Today 10:15', '6 photos · 3 files · 1 chat'],
    housing: ['Yesterday 17:20', '4 m 24 s'],
    intake: ['Yesterday 15:10', '45 m 12 s'],
    renewal: ['03/20/2026 14:00', '3 m 22 s'],
    strategy: ['03/17/2026 10:00', '23 m 41 s'],
    commercial: ['03/15/2026 11:00', '1 h 54 m'],
    demand: ['03/13/2026 15:30', '1 h 03 m']
  };
  window.HY_MEET = MEET;
  var PEOPLE = { strategy: 'Nina and 3 others', commercial: 'Nina, Paul and 3 others' };
  var META = [
    { screens: LISTS[0].screens, rows: [[186, 1, 'dep', 233, 0, 184.5, 250], [263, 0, 'lease', 310, 0, 184.5, 248], [340, 0, 'repair', 387, 0, 180.5, 244], [433, 0, 'audio', 480, 0, 0, 172.5],
      [510, 0, 'housing', 557, 0, 206.5, 272], [587, 0, 'intake', 630, 0, 206.5, 277], [652, 0, 'renewal', 695, 0, 218.5, 283.5], [717, 0, 'strategy', 760, 0, 215.5, 286],
      [818, 0, 'commercial', 861, 0, 214.5, 278.5], [919, 0, 'demand', 962, 0, 216.5, 280.5]] },
    { screens: LISTS[1].screens, rows: [[186, 0, 'dep', 233, 0, 184.5, 250.5], [263, 0, 'lease', 310, 0, 184.5, 248], [340, 0, 'repair', 387, 0, 180.5, 244], [433, 0, 'audio', 480, 0, 0, 172.5],
      [510, 1, 'alv', 557, 0, 0, 321.5], [587, 0, 'housing', 634, 0, 206.5, 272], [664, 0, 'intake', 707, 0, 206.5, 277], [729, 0, 'renewal', 772, 0, 218.5, 283.5],
      [794, 0, 'strategy', 837, 0, 215.5, 286], [895, 0, 'commercial', 938, 0, 214.5, 291]] },
    { screens: LISTS[2].screens, bottom: 970, rows: [[186, 0, 'lease', 233, 0, 187.5, 251], [263, 0, 'repair', 310, 0, 180.5, 244], [356, 0, 'audio', 403, 0, 0, 172], [433, 1, 'alv', 480, 0, 0, 321.5],
      [510, 0, 'housing', 557, 0, 206.5, 272], [587, 0, 'intake', 630, -2, 204.5, 275], [652, 0, 'renewal', 695, -2, 215.5, 280.5], [717, 0, 'strategy', 760, -2, 214.5, 285],
      [818, 0, 'commercial', 861, -2, 213.5, 290], [919, 0, 'demand', 962, -2, 214.5, 285.5]] },
    { screens: LISTS[3].screens, rows: [[186, 1, 'dep', 233, 0, 184.5, 250], [263, 0, 'lease', 310, 0, 184.5, 248], [340, 0, 'repair', 387, 0, 180.5, 244], [433, 0, 'audio', 480, 0, 0, 172.5],
      [510, 0, 'alv', 553, 0, 0, 321.5], [575, 0, 'housing', 622, 0, 206.5, 272], [652, 0, 'intake', 695, 0, 206.5, 277], [717, 0, 'renewal', 760, 0, 218.5, 283.5],
      [782, 0, 'strategy', 825, 0, 215.5, 286], [883, 0, 'commercial', 926, 0, 214.5, 291]] }
  ];
  var META_OF = {}; META.forEach(function (g) { g.screens.forEach(function (id) { META_OF[id] = g; }); });
  var META_ST = { size: 12, weight: 400, color: '#737373', lineHeight: 16, numeric: false };

  function rectOf(n) { return { x: parseFloat(n.style.left) || 0, y: parseFloat(n.style.top) || 0, w: parseFloat(n.style.width) || 0, h: parseFloat(n.style.height) || 0 }; }
  function adopt(root, nodes) {
    nodes.forEach(function (n) {
      if (!n || !n.parentNode) return;
      var r = rectOf(n), best = null, ba = 1e9;
      [].forEach.call(n.parentNode.children, function (f) {
        if (!f.classList || !f.classList.contains('fl-fx')) return;
        var q = rectOf(f);
        if (r.x >= q.x - 0.5 && r.y >= q.y - 0.5 && r.x + r.w <= q.x + q.w + 0.5 && r.y + r.h <= q.y + q.h + 0.5 && q.w * q.h < ba) { best = f; ba = q.w * q.h; }
      });
      if (!best) return;
      var q = rectOf(best), inner = best.querySelector('.fl-fx-in'), tint = best.querySelector('.fl-fx-t');
      if (!inner) return;
      n.style.left = (r.x - q.x) + 'px'; n.style.top = (r.y - q.y) + 'px';
      inner.insertBefore(n, tint && tint.parentNode === inner ? tint : null);
    });
  }
  window.HY_ADOPT = adopt;

  function drawMeta(root) {
    var g = META_OF[root.dataset.id], K = window.FLOW && FLOW.kit;
    if (!g || !K || root._hyMeta) return;
    root._hyMeta = 1;
    g.rows.forEach(function (r) {
      var y = r[0], key = r[2], cap = r[3], dx = r[4], iconX = r[5], oldEnd = r[6], m = MEET[key];
      if (!m) return;
      var top = cap - 4, h = 17;
      if (g.bottom && top + h > g.bottom) h = g.bottom - top;
      var t = K.text(root, { x: 104 + dx, y: cap - 3.5, w: 240, h: Math.min(16, h) }, '', META_ST);
      t.style.webkitFontSmoothing = 'antialiased';
      t.dataset.hyMeta = key;
      var sp = t.firstChild; sp.style.display = 'inline-block'; sp.textContent = m[0];
      var cEl = root.querySelector('.fl-content'), kk = (cEl.getBoundingClientRect().width / cEl.offsetWidth) || 1;
      var tw = sp.getBoundingClientRect().width / kk;
      var nodes = [], end = 104 + dx + tw, icon = null;
      if (m[1]) {
        var s2 = document.createElement('span'); s2.textContent = m[1]; s2.style.cssText = 'position:absolute;top:0;display:inline-block';
        if (iconX) {
          var ix = Math.round((104 + dx + tw + (/^\d/.test(m[0]) ? 12 : 11)) * 2) / 2;
          icon = K.crop(root, { src: 'self', rect: { x: iconX - 0.5, y: cap - 1, w: 12, h: 13 }, at: { x: ix - 0.5, y: cap - 1 } });
          s2.style.left = (ix + 16.5 - (104 + dx)) + 'px';
        } else s2.style.left = (tw + 11.5) + 'px';
        t.appendChild(s2);
        end = 104 + dx + parseFloat(s2.style.left) + s2.getBoundingClientRect().width / kk;
      }
      var w = Math.ceil(Math.max(oldEnd, end) + 2) - (102 + dx);
      var p = K.patch(root, { x: 102 + dx, y: top, w: w, h: h }, { from: { x: 101 + dx, y: cap + 4 } });
      t.parentNode.insertBefore(p, t);
      nodes.push(p, t); if (icon) nodes.push(icon);
      adopt(root, nodes);
      if (PEOPLE[key]) {
        var py = cap + 29, ph = Math.min(18, (g.bottom || 982) - py);
        var who = K.text(root, { x: 86 + dx, y: py + 0.5, w: 220, h: Math.min(16, ph) }, PEOPLE[key], { size: 12, weight: 400, color: '#000000', lineHeight: 16, numeric: false });
        who.style.webkitFontSmoothing = 'antialiased'; who.dataset.hyPeople = key;
        var pb = K.patch(root, { x: 84 + dx, y: py - 1, w: 156, h: ph + 1 }, { from: { x: 83 + dx, y: py + 8 } });
        who.parentNode.insertBefore(pb, who);
        adopt(root, [pb, who]);
      }
    });
  }
  function ampm(t) { var m = /(\d+):(\d+)/.exec(t), h = +m[1]; return (h % 12 || 12) + ':' + m[2] + (h < 12 ? ' AM' : ' PM'); }
  var HEADS = [
    { key: 'dep', x: 561, y: 172, ids: ['40000772:168555', '40000772:192443', '40000772:221220', '40000773:283966', '40000773:286756', '40000773:289612', '40000773:292438',
      '40000773:295235', '40000773:298068', '40000776:527985', 'h10-second', 'h10-end', 'h10-dismissed'] },
    { key: 'dep', x: 561, y: 186, ids: ['40000772:237418', '40000772:265065'] },
    { key: 'dep', x: 899, y: 186, ids: ['40000776:530285', '40000763:139202', '40000772:268186', '40000772:261992'] },
    { key: 'alv', x: 462, y: 199, ids: ['40000763:136571', '40000772:241965', '40000772:244570', '40000772:271033', '40000793:542534', '40000793:545429'] },
    { key: 'alv', x: 462, y: 235, ids: ['40000775:313386'] },
    { key: 'alv', x: 462, y: 254, ids: ['40000772:179097', '40000772:186995', '40000772:189691', '40000772:195233', '40000772:197948', '40000772:200670',
      '40000772:258417', '40000772:274014', '40000793:558798'] }
  ];
  var HEAD_OF = {}; HEADS.forEach(function (h) { h.ids.forEach(function (id) { HEAD_OF[id] = h; }); });
  var HEAD_ST = { size: 14, weight: 400, color: '#7A7875', lineHeight: 20, numeric: false, letterSpacing: 0.15 };
  function headText(key) { return key === 'dep' ? MEET.dep[0] : 'Nov 6, 2026 · ' + ampm(MEET.alv[0]); }
  function headOld(key) { return key === 'dep' ? 'Today 13:30' : 'Nov 6, 2026 · 10:30 AM'; }
  window.HY_HEAD_TEXT = headText;
  function drawHead(root) {
    var h = HEAD_OF[root.dataset.id], K = window.FLOW && FLOW.kit;
    if (!h || !K || root._hyHead) return;
    root._hyHead = 1;
    var reg = null, rs = root._regions || {};
    Object.keys(rs).forEach(function (k) { var r = rs[k].r; if (h.x >= r.x && h.x < r.x + r.w && !reg) reg = k; });
    var sp = window.HY_HEAD_CAL || { dx: 0, dy: h.key === 'dep' ? 1 : 0.5 };
    var t = K.text(root, { x: h.x + sp.dx, y: h.y + sp.dy, w: 200, h: 20, in: reg }, window.HY_HEAD_OLD ? headOld(h.key) : headText(h.key), HEAD_ST);
    t.style.webkitFontSmoothing = 'antialiased';
    t.dataset.hyHead = h.key;
    var tw = t.firstChild.getBoundingClientRect ? (t.firstChild.style.display = 'inline-block', t.firstChild.offsetWidth) : 90;
    var oldW = h.key === 'dep' ? 82 : 157;
    var p = K.patch(root, { x: h.x - 1, y: h.y + 3, w: Math.max(oldW, tw + 3) + 1, h: 17, in: reg }, { in: reg, from: { x: h.x - 3, y: h.y + 10 } });
    t.parentNode.insertBefore(p, t);
  }
  var TAB06 = { '40000772:161618': 1, '40000772:182560': 1, '40000772:205636': 1, '40000772:251730': 1, '40000775:308927': 1, '40000763:146766': 1 };
  var TAB06_DX = 24;
  window.HY_TAB06 = { size: 15, weight: 510, color: '#8C8A87', x: 498, y: 56.5, ls: 0 };
  function fixTab06(root) {
    var K = window.FLOW && FLOW.kit, S = window.HY_TAB06;
    if (!TAB06[root.dataset.id] || !K || root._hyTab) return;
    root._hyTab = 1;
    K.patch(root, { x: 494, y: 44, w: 112, h: 36 }, { from: { x: 540, y: 52 } });
    var t = K.text(root, { x: S.x, y: S.y, w: 120, h: 20 }, 'Original Note', { size: S.size, weight: S.weight, color: S.color, lineHeight: 20, letterSpacing: S.ls });
    if (S.aa !== false) t.style.webkitFontSmoothing = 'antialiased';
    K.crop(root, { rect: { x: 532, y: 80, w: TAB06_DX, h: 22 }, at: { x: 556, y: 80 } });
    K.crop(root, { rect: { x: 556, y: 80, w: 250, h: 22 }, at: { x: 556 + TAB06_DX, y: 80 } });
    K.crop(root, { rect: { x: 580, y: 44, w: 226, h: 36 }, at: { x: 580 + TAB06_DX, y: 44 } });
    K.crop(root, { rect: { x: 583, y: 65, w: 2, h: 15 }, at: { x: 580 + TAB06_DX, y: 65 } });
  }
  var PILL_Y = 222;
  function fixTocPill(root) {
    if (root._hyPill) return;
    var tid = root.dataset.id, t = null;
    TOCS.forEach(function (x) { if (x[0] === tid) t = x; });
    if (!t || t[2] !== 971) return;
    var box = root.querySelector('.fl-toc'); if (!box) return;
    root._hyPill = 1;
    var G = 20, top0 = TOC_Y - G / 2;
    [].forEach.call(box.querySelectorAll('.fl-toc-row'), function (row, i) {
      var p = row.querySelector('.fl-toc-pill'); if (!p) return;
      var h = parseFloat(p.style.height) || 24;
      p.style.top = (PILL_Y - top0 - i * G - h / 2) + 'px';
    });
  }
  try {
    var kh19 = document.createElement('style');
    kh19.textContent = '.fl-fx .fl-fx-p { border-radius: var(--r, 0px); } .fl-hot.fl-press { border-radius: var(--fr, 14px); }';
    (document.head || document.documentElement).appendChild(kh19);
  } catch (x) { console.error('[_chrome] KH2-19 出错', x); }
  function onScreenMeta(n) {
    if (n.classList.contains('fl-clone')) return;
    try { fixTocPill(n); } catch (x) { console.error('[_chrome] KH2-13 出错', x); }
    try { fixTab06(n); } catch (x) { console.error('[_chrome] KH2-08 出错', x); }
    try { drawMeta(n); } catch (x) { console.error('[_chrome] D225 会议时间出错', x); }
    try { drawHead(n); } catch (x) { console.error('[_chrome] D225 页头时间出错', x); }
  }

  var common = [];
  var LAYER = [{ id: 'he-nav', x: 0, y: 0, w: 76, h: 982, img: 'img/HE_清晰导航_09d.webp' }];
  common.push({ screens: INPUT1, hotspots: navHots('Digest', S01), layers: LAYER });
  common.push({ screens: [S09C], hotspots: navHots('Digest', S09B), layers: LAYER });
  common.push({ screens: CLEAR.filter(function (id) { return !isInput[id] && DIGEST_ON[id]; }), hotspots: navHots('Digest') });
  common.push({ screens: CLEAR.filter(function (id) { return !isInput[id] && !DIGEST_ON[id]; }), hotspots: navHots('Library') });
  LISTS.forEach(function (g) { common.push({ screens: g.screens, hotspots: rowHots(g.rows).concat(LIST_BAR) }); });
  common.push({ screens: LISTED.concat(NOLIST), hotspots: [EDITOR] });
  common.push({ screens: CLEAR, hotspots: [TL] });


  var TOC_Y = 142;
  var TOCS = [
    ['40000763:136571', 'mid', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1118], ['Previous Insights (Context)', 1440]]],
    ['40000772:241965', 'mid', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1118], ['Previous Insights (Context)', 1440]]],
    ['40000772:244570', 'doc', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1118], ['Previous Insights (Context)', 1440]]],
    ['40000772:179097', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1450], ['Previous Insights (Context)', 1772]]],
    ['40000772:186995', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1438], ['Previous Insights (Context)', 1760]]],
    ['40000793:558798', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1140], ['Follow-up actions', 1460], ['Previous Insights (Context)', 1782]]],
    ['40000772:195233', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1492], ['Previous Insights (Context)', 1814]]],
    ['40000772:197948', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1382], ['Previous Insights (Context)', 1704]]],
    ['40000772:189691', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1162], ['Follow-up actions', 1482], ['Previous Insights (Context)', 1804]]],
    ['40000772:200670', 'mid', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1448], ['Previous Insights (Context)', 1770]]],
    ['40000772:258417', 'doc', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1450], ['Previous Insights (Context)', 1772]]],
    ['40000772:271033', 'mid', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1118], ['Previous Insights (Context)', 1440]]],
    ['40000775:313386', 'mid', 1343, 308, [['Key sections', 308], ['Executive summary (Key points)', 524], ['From your files', 906], ['Follow-up actions', 1154], ['Previous Insights (Context)', 1476]]],
    ['40000793:542534', 'mid', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1160], ['Previous Insights (Context)', 1482]]],
    ['40000793:545429', 'mid', 1343, 272, [['Key sections', 272], ['Executive summary (Key points)', 488], ['From your files', 870], ['Follow-up actions', 1084], ['Previous Insights (Context)', 1406]]],
    ['40000772:274014', 'doc', 971, 360, [['Key sections', 360], ['Executive summary (Key points)', 576], ['From your files', 1118], ['Follow-up actions', 1450], ['Previous Insights (Context)', 1772]]],
  ];
  TOCS.forEach(function (t) {
    var nx = t[2], ny = t[3];
    common.push({ screens: [t[0]], toc: {
      region: t[1],
      y: TOC_Y,
      items: t[4].map(function (i) { return { label: i[0], y: i[1] }; }),
      coverBaked: { x: nx + 100, y: ny + 12, w: 34, h: 96, from: { x: nx + 96, y: ny + 60 } } } });
  });

  function fixNavFx(root) {
    [].forEach.call(root.querySelectorAll('.fl-hot.fl-k-nav'), function (d) {
      var im = d._fx && d._fx.querySelector('.fl-fx-f img');
      if (im && im.getAttribute('src') !== S09D_IMG) im.src = S09D_IMG;
    });
  }
  try {
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1 || !n.classList || !n.classList.contains('fl-screen')) return;
          if (isInput[n.dataset.id]) fixNavFx(n);
          onScreenMeta(n);
        });
      });
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (x) { console.error('[_chrome] 监听屏出错', x); }
  document.addEventListener('click', function (ev) {
    var d = ev.target && ev.target.closest && ev.target.closest('.fl-hot');
    if (d && d._hot && d._hot.heLib && window.FLOW && FLOW.state) { FLOW.state.heDraft = true; FLOW.state.heDraftFrom = FLOW.current() && FLOW.current().id; }
  }, true);

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({ name: '_chrome', screens: [], common: common });
})();
