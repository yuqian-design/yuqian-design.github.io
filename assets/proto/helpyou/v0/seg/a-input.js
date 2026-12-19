(function () {
  var S = {
    s01: '40000772:237418', s01b: '40000772:239649', s02: '40000775:301568',
    s02b: '40000772:235174', s02c: '40000772:228473', s02d: '40000772:232941',
    s03: '40000772:214559', s03hov: '40000772:216788', s03a: '40000772:218977', s03b: '40000772:224006',
    s03c: '40000772:203399', s03d: '40000772:210069', s03e: '40000772:212308', s03f: '40000772:226235', s03g: '40000772:230702',
    s03plus: '40000775:301703', s03h: '40000772:256170', s03paste: '40000775:301837', s04: '40000772:247179', s05e: '40000772:249418',
    p02: '40000770:153717', p03plus: '40000770:155935', p03paste: '40000770:158152',
    ovC: '40000763:146751', ovA: '40000763:146667', ovB: '40000763:146733',
    s06: '40000772:161618'
  };
  function FL() { return window.FLOW; }
  function M() { return (window.FLOW && window.FLOW.MOTION) || {}; }
  var QS = new URLSearchParams(location.search);
  var BASEONLY = QS.get('debugBaseOnly') === '1';
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var BOX = { x: 336, y: 196, w: 840, h: 579 };
  var PLUS_HOVER = 'rgba(28,25,23,.12)', PLUS_PRESS = 'rgba(28,25,23,.18)';
  var PLUS = { x: 1000, y: 701, w: 40, h: 40 }, MIC = { x: 1051, y: 701, w: 40, h: 40 }, SEND = { x: 1112, y: 701, w: 40, h: 40 },
      SORT = { x: 831, y: 705, w: 158, h: 32 },
      RETRY = { x: 764, y: 539, w: 66, h: 24 }, PHOTOS = { x: 878, y: 297, w: 276, h: 174 },
      CLOSE = { x: 1120, y: 247, w: 32, h: 32 }, TAG = { x: 394, y: 206, w: 132, h: 22 };
  var MENU_PLUS = { x: 990, y: 740, w: 216, h: 146 }, MENU_SORT = { x: 817, y: 737, w: 268, h: 206 },
      OVERLAY = { x: 680, y: 750, w: 360, h: 194 }, ALERT = { x: 626, y: 406, w: 260, h: 218 };
  function at(box) { var r = { x: box.x, y: box.y, w: box.w, h: box.h }; for (var i = 1; i < arguments.length; i++) for (var k in arguments[i]) r[k] = arguments[i][k]; return r; }
  function ctr(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  var GOLD = '#8A6A12', INK = '#5A4813';
  var DUR_IN = (window.FLOW && window.FLOW.MOTION && window.FLOW.MOTION.replaceIn) || 160;
  var FAIL_MSG = 'Inspection report.pdf didn’t upload. Retry or remove it first.';
  var IMG = { photoDone: 'img/B4_03_照片_传完_冷10.webp', photoVeil: 'img/B4_03_照片_上传中蒙层_冷10.webp', icon: 'img/HA_上传中_图标.webp',
    repName: 'img/HA_上传中_文件名.webp', insName: 'img/HA_重试中_文件名.webp', plusMenu: 'img/HA_03plus_菜单无高亮.webp',
    sortMenu: 'img/HA_03b_菜单无高亮.webp', thumb: 'img/HB_拖入缩略图_1218.webp', doc01: 'img/HA_01正文长图.webp' };
  window.FLOW.warm(Object.keys(IMG).map(function (k) { return IMG[k]; }));

  function contentOf(e) { return e.querySelector('.fl-content') || e; }
  function grp(e) { var g = document.createElement('div'); g.className = 'fl-kit ha-g'; g.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;'; contentOf(e).appendChild(g); return g; }
  function put(g) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) g.appendChild(arguments[i]); return g; }
  function later(e, ms, fn) { var t = setTimeout(fn, Math.max(0, ms)); (e._cleanup = e._cleanup || []).push(function () { clearTimeout(t); }); }
  function fadeTo(n, o, ms) { if (!n) return Promise.resolve(); var a = n.animate([{ opacity: getComputedStyle(n).opacity }, { opacity: o }], { duration: REDUCED ? 0 : ms, fill: 'forwards', easing: M().replaceEase || 'ease' }); return a.finished.then(function () { n.style.opacity = o; a.cancel(); }, function () {}); }
  function pic(e, src, w, h, x, y) { var d = FL().kit.crop(e, { src: src, rect: { x: 0, y: 0, w: w, h: h }, at: { x: x, y: y } }); var im = d.querySelector('img'); im.style.width = w + 'px'; im.style.height = h + 'px'; return d; }
  function rounded(d, r) { d.style.borderRadius = r + 'px'; return d; }
  function noFinish(e, fn) { var n0 = (e._finishers || []).length; var r = fn(); if (e._finishers) e._finishers.splice(n0); return r; }
  function hotEl(e, flag) { return (e._hots || []).filter(function (d) { return d._hot && d._hot[flag]; })[0]; }
  function fxToTop(e) { var c = contentOf(e); [].forEach.call(c.querySelectorAll(':scope > .fl-fx'), function (f) { c.appendChild(f); }); }

  var REP = [[0, 12], [1100, 38], [1600, 41], [2900, 64], [3500, 66], [4900, 86], [5400, 88], [6600, 100]];
  var PH_DONE = 2600, REP_END = 6600, REP_DONE = REP_END + 250;
  var GRAD = 'linear-gradient(90deg, #FFFFFB 0%, #FBF4E1 30%, #F6EDD0 66%, #F0E4BA 88%, #EFE1BA 100%)';
  var UPL = {};
  [S.s03, S.s03plus, S.s03h, S.s03b].forEach(function (id) { UPL[id] = { dy: 0, cy: 583 }; });
  UPL[S.s03paste] = { dy: 0, cy: 627 }; UPL[S.s05e] = { dy: 0, cy: 627 }; UPL[S.s03d] = { dy: 51, cy: 634 };
  var FAILED = {}; [S.s03, S.s03plus, S.s03h, S.s03b, S.s03paste].forEach(function (id) { FAILED[id] = 1; });
  function up() { var st = FL().state; if (!st.haUp) st.haUp = { t0: Date.now() }; return st.haUp; }
  function upE() { var u = up(); return u.ff ? 1e9 : Date.now() - u.t0; }
  function repAt(t) { for (var i = 1; i < REP.length; i++) if (t <= REP[i][0]) { var a = REP[i - 1], b = REP[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return 100; }
  function repSteps(E) { var o = [[0, repAt(E)]]; REP.forEach(function (k) { if (k[0] > E) o.push([k[0] - E, k[1]]); }); return o; }
  function countStr(E, id) {
    var u = up();
    if (u.retried) return id === S.s03paste || id === S.s03a ? '6 photos · 3 files · 1 chat' : '6 photos · 3 files';
    return E < PH_DONE ? '2 uploading · 1 didn’t upload' : E < REP_DONE ? '1 uploading · 1 didn’t upload' : '1 didn’t upload';
  }

  function upRow(e, y, steps, name, nameY) {
    var K = FL().kit, g = grp(e), R = { x: 386, y: y, w: 473, h: 40 };
    put(g, rounded(K.patch(e, R, { from: { x: 845, y: y + 20 } }), 10));
    var pg = noFinish(e, function () {
      return K.progress(e, { fill: R, color: GRAD, trackColor: 'transparent', radius: 10, steps: steps,
        label: { rect: { x: 803, y: y + 13, w: 44, h: 14 }, style: { size: 12, weight: 500, letterSpacing: -0.2, color: GOLD, lineHeight: 14 } } });
    });
    put(g, pg.bar, pg.label, pic(e, IMG.icon, 24, 28, 394, y + 6), pic(e, name, 124, nameY.h, 428, nameY.y),
      goldSpin(e, { x: 782, y: y + 12, size: 16 }));
    return { g: g, pg: pg };
  }
  function doneRow(e, row, y) { return FL().kit.crop(e, { src: S.s03a, rect: { x: 386, y: row, w: 473, h: 40 }, at: { x: 386, y: y } }); }

  function decorate(e, id) {
    var L = UPL[id]; if (!L || e._ha) return;
    var K = FL().kit, u = up(), E = upE(), dy = L.dy, D = e._ha = { id: id };
    D.photo = put(grp(e), pic(e, IMG.photoDone, 176, 236, 978, 298)); D.photo.classList.add('ha-stackg');
    if (E < PH_DONE) {
      var veil = put(grp(e), pic(e, IMG.photoVeil, 176, 236, 978, 298), goldSpin(e, { x: 1057, y: 403, size: 22, stroke: 2, r: 8.25 })); veil.classList.add('ha-stackg');
      later(e, PH_DONE - E, function () { fadeTo(veil, 0, M().replace || 200); });
    }
    D.rows = [put(grp(e), K.crop(e, { src: 'self', rect: { x: 386, y: 443 + dy, w: 473, h: 40 } }))];
    if (E >= REP_END) D.rows.push(put(grp(e), doneRow(e, 487, 487 + dy)));
    else {
      var r = upRow(e, 487 + dy, repSteps(E), IMG.repName, { y: 498 + dy, h: 18 });
      D.rows.push(r.g); D.rep = r;
      r.pg.done.then(function () { if (!e.isConnected && !e._ha) return; var d = put(grp(e), doneRow(e, 487, 487 + dy)); d.style.opacity = 0; contentOf(e).insertBefore(d, r.g.nextSibling); fadeTo(d, 1, M().replace || 200); });
    }
    D.rows.push(put(grp(e), u.retried ? doneRow(e, 531, 531 + dy) : K.crop(e, { src: 'self', rect: { x: 386, y: 531 + dy, w: 473, h: 40 } })));
    if (id === S.s03paste || id === S.s05e) D.rows.push(put(grp(e), K.crop(e, { src: 'self', rect: { x: 386, y: 575, w: 473, h: 40 } })));
    D.count = K.text(e, { x: 599, y: L.cy, w: 260, h: 14 }, countStr(E, id), { size: 12, weight: 500, letterSpacing: -0.2, color: INK, align: 'right', lineHeight: 14 });
    D.countG = put(grp(e), K.patch(e, { x: 690, y: L.cy - 1, w: 171, h: 16 }, { from: { x: 686, y: L.cy + 7 } }), D.count);
    [[PH_DONE, 0], [REP_DONE, 0]].forEach(function (p) { if (E < p[0]) later(e, p[0] - E, function () { if (!up().retried) D.count.set(countStr(upE(), id), { seq: true }); }); });
    fxToTop(e);
  }

  var lastId = null;
  function onScreen(e) {
    var id = e.dataset.id, from = lastId; lastId = id;
    if (BASEONLY || !FL() || !FL().kit) return;
    try {
      if (UPL[id]) decorate(e, id);
      if (id === S.s03 && (from === S.s02 || from === S.s04) && !REDUCED) prepIntro(e);
      if (id === S.s04) prep04(e, from);
      if (id === S.s03) caret03(e);
      if (id === S.s03 || id === S.s03paste || id === S.s03a || id === S.s02b) spreadFn(e);
      if (RINGFIX[id]) ringFix(e, RINGFIX[id]);
      if (id === S.s03) retryHere(e);
      if (id === S.s03paste) syncPasted(e);
      if (FAILED[id]) syncSend(e);
      if (id === S.s03b) sortMenuFn(e);
      if (id === S.s03plus) plusMenuFn(e);
      if (id === S.s03paste && from === S.s03h && !REDUCED) {
        var np = FL().kit.patch(e, { x: 386, y: 575, w: 473, h: 40 }, { from: { x: 372, y: 595 } });
        later(e, Math.round((M().morph || 320) * 0.8), function () { fadeTo(np, 0, M().replaceIn || 160).then(function () { np.remove(); }); });
      }
    } catch (x) { console.error('[a-input] 铺活图层出错', x); }
  }
  (function watch() {
    var st = document.querySelector('.fl-stage');
    if (!st) return requestAnimationFrame(watch);
    [].forEach.call(st.querySelectorAll(':scope > .fl-screen:not(.fl-clone)'), function (n) { if (!n._haSeen) { n._haSeen = 1; onScreen(n); } });
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) {
        if (n.nodeType === 1 && n.classList.contains('fl-screen') && !n.classList.contains('fl-clone') && !n._haSeen) { n._haSeen = 1; onScreen(n); }
      }); });
    }).observe(st, { childList: true });
  })();

  var LINES = [{ x: 386, y: 327, w: 458, h: 38 }, { x: 386, y: 365, w: 441, h: 38 }];
  var TEXT = ['Pull together what Ms Alvarez told me and what', 'the lease says about repairs'];
  var CARET_BAKED = { x: 825, y: 367, w: 6, h: 34 };
  function prepIntro(e) {
    var K = FL().kit, P = e._haPrep = {};
    P.lines = LINES.map(function (r) { return K.patch(e, r, { from: { x: 383, y: r.y + 19 } }); });
    P.tag = put(grp(e), K.cover(e, { x: 416, y: 204, w: 106, h: 26 }, 'linear-gradient(90deg, rgb(238,236,249), rgb(244,239,245))'),
      K.text(e, { x: 420, y: 207, w: 96, h: 20 }, 'Untitled', { size: 17, weight: 500, color: 'rgba(138,106,18,.6)', lineHeight: 20 }));
    P.list = K.patch(e, { x: 380, y: 440, w: 485, h: 160 }, { from: { x: 372, y: 500 } });
    var D = e._ha || {};
    P.groups = (D.rows || []).concat(D.countG ? [D.countG] : []);
    P.groups.forEach(function (g) { contentOf(e).appendChild(g); g.style.opacity = 0; });
    fxToTop(e);
  }
  function intro03(ctx) {
    var e = ctx.el, P = e._haPrep, K = ctx.kit, MO = ctx.MOTION;
    if (!P) return null;
    var ty = K.type(e, { lines: LINES, text: TEXT, cps: 32, caret: { color: GOLD, h: 28 }, caretAfter: 'hide' });
    P.lines.forEach(function (n) { n.remove(); });
    if (e._haCaret) e._haCaret.hide();
    var T = ctx.tl;
    T.at(1150, function (fast) {
      var t = P.tag.lastChild, p = P.tag.firstChild;
      if (fast) { P.tag.remove(); return; }
      fadeTo(t, 0, MO.replaceOut || 100).then(function () { fadeTo(p, 0, MO.replaceIn || 160).then(function () { P.tag.remove(); }); });
    });
    P.groups.forEach(function (g, i) {
      T.at(120 + i * (MO.listGap || 50), function (fast) {
        if (fast) { g.style.opacity = 1; return; }
        g.animate([{ opacity: 0, transform: 'translateY(' + (MO.listShift || 8) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: MO.listItem || 300, easing: MO.listEase || 'ease-out' })
          .finished.then(function () { g.style.opacity = 1; }, function () {});
        g.style.opacity = 1;
      });
    });
    T.at(120 + P.groups.length * (MO.listGap || 50) + (MO.listItem || 300), function () { P.list.remove(); });
    return Promise.all([ty.done, T.done()]).then(function () { P.list.remove(); if (P.tag.isConnected) P.tag.remove(); if (e._haCaret) e._haCaret.show(); e._haPrep = null; });
  }
  function caret03(e) {
    if (e._haCaret) return;
    var K = FL().kit;
    K.patch(e, CARET_BAKED, { from: { x: 834, y: 384 } });
    e._haCaret = K.caret(e, { x: 827, y: 370, h: 28, color: GOLD });
    if (e._haPrep) e._haCaret.hide();
    fxToTop(e);
  }

  function failTip(e) {
    var old = e.querySelector('.ha-failtip'); if (old) old.remove();
    var b = document.createElement('div');
    b.className = 'fl-kit fl-tip fl-tip-dark ha-failtip'; b.textContent = FAIL_MSG;
    contentOf(e).appendChild(b);
    var w = b.offsetWidth, h = b.offsetHeight;
    b.style.left = Math.round(Math.min(1512 - w - 8, SEND.x + SEND.w / 2 - w / 2)) + 'px'; b.style.top = (SEND.y - h - 8) + 'px';
    b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: REDUCED ? 0 : (M().tipIn || 120), easing: 'ease-out' });
    later(e, 2600, function () { fadeTo(b, 0, M().popOut || 110).then(function () { b.remove(); }); });
  }
  function rejectSend(e) {
    var id = e.dataset.id, L = UPL[id] || { dy: 0 };
    if (!FAILED[id] || up().retried) return false;
    FL().kit.shake(e, { x: 386, y: 531 + L.dy, w: 473, h: 40 });
    failTip(e);
    return true;
  }
  function curEl() { var c = FL() && FL().current(); return c ? document.querySelector('.fl-stage > .fl-screen[data-id="' + c.id + '"]:not(.fl-clone)') : null; }
  document.addEventListener('click', function (ev) {
    var d = ev.target && ev.target.closest && ev.target.closest('.fl-hot');
    if (d && d._hot && d._hot.haSend) { var e = curEl(); if (e && !FL().busy()) rejectSend(e); }
  }, true);
  document.addEventListener('pointerdown', function (ev) {
    var e = curEl(), b = e && e.querySelector('.ha-failtip');
    if (b && !(ev.target.closest && ev.target.closest('.fl-hot') && ev.target.closest('.fl-hot')._hot.haSend)) b.remove();
  }, true);
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' || ev.metaKey || ev.ctrlKey || ev.altKey || !FL()) return;
    var a = document.activeElement;
    if (a && a.classList && a.classList.contains('fl-hot')) return;
    if (FL().debug && FL().debug.introRunning && FL().debug.introRunning()) return;
    var e = curEl(); if (e && !FL().busy() && FAILED[e.dataset.id]) rejectSend(e);
  }, true);

  function playRetry(e, K, MO) {
    var D = e._ha, u = up(), id = e.dataset.id;
    if (upE() < REP_DONE) {
      u.ff = true;
      if (D.rep) { D.rep.pg.finish(); }
      [].forEach.call(e.querySelectorAll('.ha-g'), function (g) { if (g.querySelector('.fl-spin, .hb-spin') && !(D.rep && g === D.rep.g)) fadeTo(g, 0, MO.replace || 200); });
    }
    var y = 531, g = grp(e);
    put(g, rounded(K.patch(e, { x: 386, y: y, w: 473, h: 40 }, { from: { x: 850, y: y + 20 } }), 10));
    g.style.opacity = 0;
    var pg = noFinish(e, function () {
      return K.progress(e, { fill: { x: 386, y: y, w: 473, h: 40 }, color: GRAD, trackColor: 'transparent', radius: 10,
        steps: [[0, 0], [200, 9], [520, 31], [800, 48], [1150, 79], [1450, 100]],
        label: { rect: { x: 803, y: y + 13, w: 44, h: 14 }, style: { size: 12, weight: 500, letterSpacing: -0.2, color: GOLD, lineHeight: 14 } } });
    });
    var name = pic(e, IMG.insName, 126, 17, 428, y + 12);
    put(g, pg.bar, pg.label, pic(e, IMG.icon, 24, 28, 394, y + 6), name, goldSpin(e, { x: 782, y: y + 12, size: 16 }));
    fadeTo(g, 1, MO.replaceOut || 100);
    name.animate([{ transform: 'translateY(-7px)' }, { transform: 'none' }], { duration: MO.replaceIn || 160, easing: MO.panelEase });
    if (D.count) D.count.set('1 uploading', { seq: true });
    return pg.done.then(function () {
      var d = put(grp(e), doneRow(e, 531, 531)); d.style.opacity = 0;
      u.retried = true;
      fxToTop(e);
      return Promise.all([fadeTo(d, 1, MO.replace || 200), D.count.set(countStr(upE(), id), { seq: true })]);
    });
  }
  function retryT(c) {
    var e = c.outEl, D = e._ha, MO = c.MOTION;
    if (c.reverse || !D) return c.anim(c.reverse ? c.outEl : c.inEl, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], MO.fade || 200);
    c.inEl.style.opacity = 0;
    return playRetry(e, c.kit, MO).then(function () { c.inEl.style.opacity = ''; });
  }
  function dropHot(e, d) { if (!d) return; if (d._fx) d._fx.remove(); d.remove(); e._hots = (e._hots || []).filter(function (x) { return x !== d; }); }
  function retryHere(e) {
    var d = hotEl(e, 'haRetry');
    if (!d) return;
    if (up().retried) { dropHot(e, d); return; }
    if (d._haWired) return;
    d._haWired = 1;
    d.addEventListener('click', function () {
      if (d._haBusy || up().retried || !e._ha || (FL().busy && FL().busy())) return;
      d._haBusy = 1;
      playRetry(e, FL().kit, M()).then(function () { dropHot(e, d); sync03(); syncSend(e); });
    });
  }
  var RETRY_PASTE = at(RETRY, { node: '40000775:301965', kind: 'button', radius: 12, tone: 'light', to: S.s03a, t: 'custom', fn: retryT, main: true, tip: 'Retry', label: 'Retry（传完 → 可发送）' });
  var SEND_PASTE = sendFail(0);
  function syncPasted(e) {
    var r = !!up().retried;
    RETRY_PASTE.main = !r; RETRY_PASTE.to = r ? null : S.s03a;
    SEND_PASTE.main = r;
    if (r) { SEND_PASTE.to = S.s03a; SEND_PASTE.t = 'fade'; SEND_PASTE.label = '发送（在 03 上重传过：→ 03a）'; }
    else { delete SEND_PASTE.to; delete SEND_PASTE.t; SEND_PASTE.label = '发送（还有文件没传成：被拦）'; }
    if (r) dropHot(e, (e._hots || []).filter(function (d) { return d._hot === RETRY_PASTE; })[0]);
    (e._hots || []).forEach(function (d) { if (d._hot === SEND_PASTE) d.classList.toggle('main', r); });
  }
  var SEND03 = sendFail(0);
  function sync03() {
    if (up().retried) { SEND03.to = S.s06; SEND03.t = 'custom'; SEND03.fn = sendT; SEND03.label = '发送（在 03 上重传过：→ 06 整理中）'; }
    else { delete SEND03.to; delete SEND03.t; delete SEND03.fn; SEND03.label = '发送（还有文件没传成：被拦）'; }
  }
  function syncSend(e) {
    var r = !!up().retried;
    (e._hots || []).forEach(function (d) {
      var t = d._hot && d._hot.haSend && d._hot.tip;
      if (!t || typeof t !== 'object') return;
      t.text = r ? 'Send' : FAIL_MSG; t.style = r ? null : 'dark';
    });
  }

  function sendT(c) {
    var MO = c.MOTION, A = { x: 336, y: 196, w: 840, h: 579, r: 24 }, B = { x: 496, y: 56, w: 520, h: 448, r: 28 };
    if (c.outEl._hb && c.outEl._hb.isOpen()) { var OR = c.outEl._hb.rect(); A = { x: OR.x, y: OR.y, w: OR.w, h: OR.h, r: 24 }; }
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], MO.fade || 200);
    function ins(r) { return 'inset(' + r.y + 'px ' + (c.VW - r.x - r.w) + 'px ' + (c.VH - r.y - r.h) + 'px ' + r.x + 'px round ' + r.r + 'px)'; }
    var shape = document.createElement('div');
    shape.className = 'fl-clone'; shape.style.cssText = 'position:absolute;left:0;top:0;width:' + c.VW + 'px;height:' + c.VH + 'px;z-index:55;overflow:hidden;background:#EDE9F8';
    c.stage.appendChild(shape);
    var oc = c.snapshot(c.outEl), nc = c.snapshot(c.inEl);
    [oc, nc].forEach(function (n) { shape.appendChild(n); n.style.zIndex = ''; });
    nc.style.opacity = 0;
    c.inEl.style.opacity = 0;
    var veil = document.createElement('div');
    veil.className = 'fl-clone'; veil.style.cssText = 'position:absolute;left:0;top:0;width:' + c.VW + 'px;height:' + c.VH + 'px;z-index:54;background:#F5F4F2;opacity:0;pointer-events:none';
    veil.style.clipPath = "path('" + FRAME_HOLE + "')";
    c.stage.appendChild(veil);
    var ms = MO.panel || 320, ez = { easing: MO.panelEase };
    return Promise.all([
      c.anim(shape, [{ clipPath: ins(A), backgroundColor: '#EDE9F8' }, { clipPath: ins(B), backgroundColor: '#FDFCF8' }], ms, ez),
      c.anim(oc, [{ opacity: 1 }, { opacity: 0 }], MO.replaceOut || 100, { easing: 'ease-in' }),
      c.anim(nc, [{ opacity: 0 }, { opacity: 1 }], MO.replace || 200, { delay: (MO.replaceOut || 100), easing: 'ease-out' }),
      c.anim(veil, [{ opacity: 0 }, { opacity: 1 }], MO.replaceOut || 100, { easing: 'ease-in' }).then(function () {
        veil.style.opacity = 1; c.outEl.style.opacity = 0; c.inEl.style.opacity = 1;
        return c.anim(veil, [{ opacity: 1 }, { opacity: 0 }], MO.replace || 200, { easing: 'ease-out' });
      })
    ]).then(function () { shape.remove(); veil.remove(); c.outEl.style.opacity = ''; });
  }

  function pop(panel, trigger) { return { t: 'popover', panel: panel, origin: ctr(trigger) }; }
  var ESC01 = { on: 'key', key: 'Escape', to: S.s01, t: 'rise', reverse: true, travel: 32, panel: BOX, hbClose: true, label: 'Esc 收起输入框（有内容先问留不留）' };
  function closeHot(o) { return at(CLOSE, Object.assign({ kind: 'icon', radius: 8, to: S.s01, t: 'rise', reverse: true, travel: 32, panel: BOX, tip: 'Close', hbClose: true, label: '关掉输入框（有内容先问留不留）' }, o || {})); }
  function rowHots(dy, opt) {
    opt = opt || {};
    var h = [
      { x: 386, y: 443 + dy, w: 473, h: 40, kind: 'row', radius: 10, press: true, tip: 'Lease agreement – signed.pdf', label: '文件行 · Lease agreement' },
      { x: 386, y: 487 + dy, w: 473, h: 40, kind: 'row', radius: 10, press: true, tip: 'Repair estimates.pdf', label: '文件行 · Repair estimates' }
    ];
    if (!opt.noFail) h.push({ x: 386, y: 531 + dy, w: 370, h: 40, kind: 'row', radius: 10, press: true, tip: 'Inspection report.pdf · Didn’t upload', label: '文件行 · Inspection report（失败）' });
    else h.push({ x: 386, y: 531 + dy, w: 473, h: 40, kind: 'row', radius: 10, press: true, tip: 'Inspection report.pdf', label: '文件行 · Inspection report' });
    return h;
  }
  function photoHot(o) { return at(PHOTOS, Object.assign({ on: 'hover', haSpread: true, label: '照片堆（悬停摊开）' }, o || {})); }
  function paperField(h) { return { x: 386, y: 327, w: 473, h: h || 76, kind: 'field', label: '那句话（输入区）' }; }
  function tagHot() { return at(TAG, { kind: 'chip', radius: 6, press: true, tip: 'Rename', label: '案名签' }); }
  function sendFail(dy) { return at(SEND, { kind: 'primary-dark', radius: 'half', press: true, haSend: true, tip: { text: FAIL_MSG, style: 'dark', at: 'top', gap: 8 }, label: '发送（还有文件没传成：被拦）' }); }
  function idle(box, tip, kind, o) { return at(box, Object.assign({ kind: kind || 'icon', radius: 'half', press: true, tip: tip }, o || {})); }

  var HB = {
    panel: 'img/HB_文件夹背板_1218.webp', shadow: 'img/HB_文件夹投影_1218.webp', tab: 'img/HB_页签_1218.webp', close: 'img/HB_关闭键_1218.webp',
    clip: 'img/HB_回形针_1218.webp',
    ph: ['img/HB_照片1_1218.webp', 'img/HB_照片2_1218.webp', 'img/HB_照片3_1218.webp', 'img/HB_照片4_1218.webp', 'img/HB_照片5_1218.webp', 'img/HB_照片6_1218.webp']
  };
  window.FLOW.warm([HB.panel, HB.shadow, HB.tab, HB.close, HB.clip].concat(HB.ph));
  var FD = { x: 336, w: 840, top: 227, bot: 775, tabTop: 196, pocket: 435, letterX: 358, letterY: 287, letterW: 532 };
  var OPN = { top: 195, pocket: 400, letterY: 421, btnMin: 796 };
  var LETTER_H = {}; LETTER_H[S.s03] = 336; LETTER_H[S.s03paste] = 380; LETTER_H[S.s03a] = 380; LETTER_H[S.s02b] = 312;
  var CW = 146, CH = 186, CPAD = 3, OV = 14, STEP = CW - OV, ROW_X = 358, ROW_Y = 278, ROW_L = 348, ROW_R = 1166;
  var ROT = [-2, 1.5, -1, 2.5, -1.5, 2];
  var STACK = [[968.5, 420.1, -7.99, 243], [989.3, 419.3, -4.47, 235], [1009.1, 419, -1.49, 228], [1030.9, 419, 1.49, 228], [1050.7, 419.3, 4.47, 235], [1067.3, 414.5, 7.99, 232]];
  var DOCK = { scale: 0.25, sigma: 58, push: 22, reach: 132, lift: 10 };
  var OPEN_MS = 350;
  function cubic(str) {
    var m = /cubic-bezier\(([^)]+)\)/.exec(str || ''), p = m ? m[1].split(',').map(Number) : [.32, .72, 0, 1];
    function bx(t) { return 3 * p[0] * t * (1 - t) * (1 - t) + 3 * p[2] * t * t * (1 - t) + t * t * t; }
    function by(t) { return 3 * p[1] * t * (1 - t) * (1 - t) + 3 * p[3] * t * t * (1 - t) + t * t * t; }
    return function (x) { if (x <= 0) return 0; if (x >= 1) return 1; var lo = 0, hi = 1, t = x; for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; } return by(t); };
  }
  function div(parent, css, cls) { var d = document.createElement('div'); if (cls) d.className = cls; d.style.cssText = 'position:absolute;pointer-events:none;' + (css || ''); if (parent) parent.appendChild(d); return d; }
  function stagePt(ev) { var st = document.querySelector('.fl-stage'); if (!st) return null; var r = st.getBoundingClientRect(), k = r.width / 1512; return { x: (ev.clientX - r.left) / k, y: (ev.clientY - r.top) / k }; }
  function inR(p, r, m) { m = m || 0; return p && p.x >= r.x - m && p.x <= r.x + r.w + m && p.y >= r.y - m && p.y <= r.y + r.h + m; }
  function slice3(parent, src, iw, ih, x, y, h, top, bot) {
    var g = div(parent, 'left:' + x + 'px;top:' + y + 'px;width:' + iw + 'px;height:' + h + 'px;');
    var a = div(g, 'left:0;top:0;width:' + iw + 'px;height:' + top + 'px;background:url("' + src + '") 0 0/' + iw + 'px ' + ih + 'px no-repeat;');
    var m = div(g, 'left:0;width:' + iw + 'px;background-image:url("' + src + '");background-repeat:no-repeat;');
    var b = div(g, 'left:0;width:' + iw + 'px;height:' + bot + 'px;background:url("' + src + '") 0 ' + (-(ih - bot)) + 'px/' + iw + 'px ' + ih + 'px no-repeat;');
    g._set = function (ny, nh) {
      var mh = Math.max(0, nh - top - bot), src_m = ih - top - bot, k = mh / src_m;
      g.style.top = ny + 'px'; g.style.height = nh + 'px';
      m.style.top = top + 'px'; m.style.height = mh + 'px';
      m.style.backgroundSize = iw + 'px ' + (ih * k) + 'px'; m.style.backgroundPosition = '0 ' + (-top * k) + 'px';
      b.style.top = (top + mh) + 'px';
    };
    g._set(y, h);
    return g;
  }
  function hbStyle() {
    if (document.getElementById('hb-style')) return;
    var s = document.createElement('style'); s.id = 'hb-style';
    s.textContent = '.hb-spin svg{animation:fl-spin .8s linear infinite;display:block}' +
      '.hb-card{position:absolute;pointer-events:none;box-sizing:border-box;border-radius:12px;background:#FFFDFB;padding:' + CPAD + 'px;' +
      'box-shadow:0 0 0 1px rgba(89,69,48,.10),0 1px 2px rgba(89,69,48,.14),0 10px 20px -10px rgba(89,69,48,.40);will-change:transform}' +
      '.hb-card img{display:block;width:100%;height:100%;border-radius:9px;object-fit:cover}' +
      '.hb-card .hb-deep{position:absolute;inset:0;border-radius:12px;box-shadow:0 22px 34px -12px rgba(89,69,48,.50),0 4px 10px rgba(89,69,48,.12);opacity:0}' +
      '.hb-card .hb-veil{position:absolute;inset:' + CPAD + 'px;border-radius:9px;background:rgba(255,255,255,.4);transition:opacity 200ms cubic-bezier(.25,.46,.45,.94)}' +
      '.hb-dlg button{font:510 12px/16px -apple-system,"SF Pro Text","SF Pro",system-ui,sans-serif;border:0;border-radius:6px;height:28px;padding:0 10px;cursor:pointer;transition:background-color 150ms cubic-bezier(.25,.46,.45,.94),transform 150ms cubic-bezier(.25,.46,.45,.94)}' +
      '.hb-dlg button:active{transform:scale(.98)}' +
      '.hb-dlg .hb-no{background:#F2F2F2;color:#2B2926}.hb-dlg .hb-no:hover{background:#E8E7E6}' +
      '.hb-dlg .hb-yes{background:#1A1A1A;color:#FFFFFF}.hb-dlg .hb-yes:hover{background:#3C3C3C}' +
      '.hb-dlg button:focus-visible{outline:2px solid rgba(92,84,183,.55);outline-offset:2px}' +
      '@media (prefers-reduced-motion: reduce){.hb-spin svg{animation-duration:2s}}';
    document.head.appendChild(s);
  }
  var GOLD_TRACK = 'rgba(212,169,44,.5)', GOLD_ARC = '#8A6A12';
  function goldSpin(e, o) {
    hbStyle();
    var S0 = o.size || 16, w = o.stroke || 1.75, r = o.r || S0 * 6.25 / 16, c = S0 / 2, C = 2 * Math.PI * r;
    var d = div(contentOf(e), 'left:' + o.x + 'px;top:' + o.y + 'px;width:' + S0 + 'px;height:' + S0 + 'px;', 'fl-kit hb-spin');
    d.innerHTML = '<svg width="' + S0 + '" height="' + S0 + '" viewBox="0 0 ' + S0 + ' ' + S0 + '"><circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + GOLD_TRACK + '" stroke-width="' + w + '"/>' +
      '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + GOLD_ARC + '" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="' + (C * 0.3).toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 ' + c + ' ' + c + ')"/></svg>';
    return d;
  }

  function spreadFn(e) {
    var id = e.dataset.id;
    if (e._hb || !LETTER_H[id]) return;
    var hot = hotEl(e, 'haSpread');
    var LH = LETTER_H[id], LET = { x: FD.letterX, y: FD.letterY, w: FD.letterW, h: LH };
    var BTN_TOP = Math.max(OPN.btnMin, OPN.letterY + LH + 28), DB = BTN_TOP - 701, DL = OPN.letterY - FD.letterY, DT = OPN.top - FD.top;
    var H = e._hb = { open: false, P: 0, from: 0, to: 0, t0: 0, raf: 0, built: false, armed: true, px: 0, I: 0, pxT: 0, IT: 0, last: 0, focus: [0, 0, 0, 0, 0, 0] };
    var ez = cubic(M().panelEase), C, parts = {};
    function groupsOf() {
      var top = [], let_ = [], bot = [];
      (e._hots || []).forEach(function (d) {
        var h = d._hot; if (!h || h.x == null || h.common || h.haSpread) return;
        if (h.x >= LET.x - 1 && h.x + h.w <= LET.x + LET.w + 1 && h.y >= LET.y - 15 && h.y + h.h <= LET.y + LET.h + 1) let_.push(d);
        else if (h.y >= 690 && h.y + h.h <= 760 && h.x >= 800) bot.push(d);
        else if (h.y + h.h <= 290 && (h.x >= 1100 || h.x <= 540)) top.push(d);
      });
      return { top: top, let: let_, bot: bot };
    }
    function kitInLetter() {
      var out = [], sr = document.querySelector('.fl-stage').getBoundingClientRect(), k = sr.width / 1512;
      [].forEach.call(contentOf(e).children, function (n) {
        if (n === C || !n.classList || n.classList.contains('fl-hot') || n.classList.contains('fl-base') || n.classList.contains('fl-layer') || n.classList.contains('ha-stackg') || n.classList.contains('hb-dlg') || n.classList.contains('fl-tip')) return;
        if (n.classList.contains('fl-fx')) return;
        var b = n.getBoundingClientRect(); if (!b.width && !b.height && !n.children.length) return;
        var rr = b.width || b.height ? b : null;
        if (!rr) {
          var c0 = n.firstElementChild; if (!c0) return; rr = c0.getBoundingClientRect();
        }
        var x = (rr.left - sr.left) / k, y = (rr.top - sr.top) / k;
        if (x >= LET.x - 2 && x < LET.x + LET.w && y >= LET.y - 2 && y < LET.y + LET.h) out.push(n);
      });
      return out;
    }
    function build() {
      if (H.built) return; H.built = true; hbStyle();
      var K = FL().kit, host = contentOf(e);
      C = H.el = div(null, 'left:0;top:0;width:0;height:0;display:none;z-index:0;', 'fl-kit hb-fold');
      var firstKit = [].filter.call(host.children, function (n) { return n.classList && (n.classList.contains('fl-kit') || n.classList.contains('ha-g')) && !n.classList.contains('fl-fx'); })[0];
      host.insertBefore(C, firstKit || null);
      parts.shadow = slice3(C, HB.shadow, 936, 644, FD.x - 48, FD.top - 20, 644, 90, 150);
      parts.panel = slice3(C, HB.panel, 840, 548, FD.x, FD.top, 548, 60, 60);
      var tab = K.crop(e, { src: 'self', rect: { x: FD.x, y: FD.tabTop, w: 302, h: 32 } });
      C.appendChild(tab); tab.style.webkitMaskImage = tab.style.maskImage = 'url("' + HB.tab + '")';
      tab.style.webkitMaskSize = tab.style.maskSize = '302px 32px'; tab.style.webkitMaskRepeat = tab.style.maskRepeat = 'no-repeat';
      parts.tab = tab;
      parts.cards = HB.ph.map(function (src, i) {
        var c = div(C, 'left:' + (ROW_X + i * STEP) + 'px;top:' + ROW_Y + 'px;width:' + CW + 'px;height:' + CH + 'px;', 'hb-card');
        var im = document.createElement('img'); im.src = src; im.alt = ''; im.draggable = false; c.appendChild(im);
        c._deep = div(c, '', 'hb-deep'); c.insertBefore(c._deep, im);
        c._veil = div(c, 'opacity:0', 'hb-veil');
        if (i === 5) { c._spin = goldSpin(e, { x: CW / 2 - 11, y: CH / 2 - 11, size: 22, stroke: 2, r: 8 }); c.appendChild(c._spin); c._spin.style.opacity = 0; c._spin.style.transition = 'opacity 200ms cubic-bezier(.25,.46,.45,.94)'; }
        return c;
      });
      parts.pocket = div(C, 'left:' + FD.x + 'px;width:' + FD.w + 'px;border-radius:22px 22px 28px 28px;overflow:hidden;' +
        'background:linear-gradient(180deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 5.3%),' +
        'linear-gradient(115deg,rgba(255,252,196,.62) 0%,rgba(255,253,214,.5) 40%,rgba(250,234,245,.46) 72%,rgba(234,228,250,.56) 100%);' +
        'box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.45),inset 0 -20px 40px -20px rgba(214,170,60,.10),0 -10px 24px -14px rgba(89,69,48,.28);' +
        '-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);');
      div(parts.pocket, 'right:0;top:0;bottom:0;width:320px;background:linear-gradient(105deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.35) 46%,rgba(255,255,255,0) 60%);');
      parts.btns = div(C, 'left:0;top:0;width:0;height:0;');
      [{ x: 831, y: 705, w: 158, h: 32, r: 16 }, { x: 1000, y: 701, w: 152, h: 40, r: 20 }].forEach(function (R) {
        parts.btns.appendChild(K.crop(e, { src: 'self', rect: { x: R.x, y: R.y, w: R.w, h: R.h }, clip: R.r }));
      });
      if (id === S.s02b) {
        var dr = K.crop(e, { src: 'self', rect: { x: 381, y: 709, w: 102, h: 23 } }); parts.btns.appendChild(dr);
        dr.style.webkitMaskImage = dr.style.maskImage = 'linear-gradient(90deg,transparent 0,#000 5px,#000 calc(100% - 5px),transparent 100%)';
      }
      parts.close = div(C, 'left:1120px;top:247px;width:32px;height:32px;background:url("' + HB.close + '") 0 0/32px 32px no-repeat;');
      var lg = parts.letter = div(C, 'left:0;top:0;width:0;height:0;');
      div(lg, 'left:' + LET.x + 'px;top:' + LET.y + 'px;width:' + LET.w + 'px;height:' + LET.h + 'px;border-radius:14px;box-shadow:0 1px 2px rgba(89,69,48,.10),0 16px 32px -16px rgba(89,69,48,.34);');
      var lc = K.crop(e, { src: 'self', rect: LET, clip: 14 }); lg.appendChild(lc);
      div(lg, 'left:398px;top:273px;width:20px;height:14px;background:url("' + HB.clip + '") 0 0/20px 44px no-repeat;');
      parts.xf = [K.crop(e, { src: 'self', rect: { x: 890, y: 286, w: 286, h: 274 } })];
      parts.xf.forEach(function (n) { C.appendChild(n); });
      parts.xfLive = [].filter.call(host.children, function (n) { return n.classList && n.classList.contains('ha-stackg'); });
      [[parts.shadow, 1], [parts.panel, 2], [parts.tab, 3], [parts.pocket, 31], [parts.btns, 32], [parts.close, 32], [parts.letter, 33]].concat(parts.xf.map(function (n) { return [n, 40]; }))
        .forEach(function (o) { o[0].style.zIndex = o[1]; });
    }
    function geom(P) {
      return { top: FD.top + DT * P, bot: FD.bot + DB * P, pocket: FD.pocket + (OPN.pocket - FD.pocket) * P, dl: DL * P, dt: DT * P, db: DB * P };
    }
    H.rect = function () { var g = geom(H.P); return { x: FD.x, y: FD.tabTop + g.dt, w: FD.w, h: g.bot - (FD.tabTop + g.dt) }; };
    function poseStack(i) { var s = STACK[i]; return { x: s[0] - (ROW_X + i * STEP + CW / 2), y: s[1] - (ROW_Y + CH / 2), r: s[2], s: s[3] / CH }; }
    function render() {
      var P = H.P, g = geom(P), q;
      parts.shadow._set(FD.top - 20 + g.dt, 644 + g.db - g.dt); parts.shadow.style.opacity = P.toFixed(3);
      parts.panel._set(g.top, (g.bot - g.top));
      parts.tab.style.transform = 'translateY(' + g.dt + 'px)';
      parts.close.style.transform = 'translateY(' + g.dt + 'px)';
      parts.pocket.style.top = g.pocket + 'px'; parts.pocket.style.height = (g.bot - g.pocket) + 'px';
      parts.btns.style.transform = 'translateY(' + g.db + 'px)';
      parts.letter.style.transform = 'translateY(' + g.dl + 'px)';
      var xo = Math.max(0, 1 - P / 0.35);
      parts.xf.forEach(function (n) { n.style.opacity = xo; });
      parts.xfLive.forEach(function (n) { n.style.opacity = xo; });
      var px = H.px, I = H.I * P, fs = [];
      for (var i = 0; i < 6; i++) {
        var cx = ROW_X + i * STEP + CW / 2, dx = cx - px;
        fs.push(I * Math.exp(-(dx / DOCK.sigma) * (dx / DOCK.sigma) / 2));
      }
      parts.cards.forEach(function (c, i) {
        var cx = ROW_X + i * STEP + CW / 2, dx = (cx - px) / DOCK.reach, f = fs[i];
        var sc = 1 + DOCK.scale * f, push = I * DOCK.push * dx * Math.exp(0.5 - 0.5 * dx * dx);
        var l0 = cx + push - CW * sc / 2, r0 = cx + push + CW * sc / 2;
        if (r0 > ROW_R) push -= r0 - ROW_R; if (l0 < ROW_L) push += ROW_L - l0;
        var row = { x: push, y: -(sc - 1) * CH / 2 - DOCK.lift * f, r: ROT[i] * (1 - f), s: sc };
        if (cx + push + CW * sc / 2 > 1112) row.y = Math.max(row.y, 252 - ROW_Y + (sc - 1) * CH / 2);
        var st = poseStack(i), k = Math.min(1, Math.max(0, P <= 0 ? 0 : Math.pow(P, 1 + 0.12 * i)));
        var x = st.x + (row.x - st.x) * k, y = st.y + (row.y - st.y) * k, r = st.r + (row.r - st.r) * k, s = st.s + (row.s - st.s) * k;
        c.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + r.toFixed(3) + 'deg) scale(' + s.toFixed(4) + ')';
        c._deep.style.opacity = f.toFixed(3);
        c._f = f;
        var upl = UPL[id] && upE() < PH_DONE;
        c._veil.style.opacity = upl ? 1 : 0; if (c._spin) c._spin.style.opacity = upl ? 1 : 0;
        if (upl && i === 5 && !H.uplT) H.uplT = setTimeout(function () { H.uplT = 0; if (e.isConnected && H.built) render(); }, PH_DONE - upE() + 20);
      });
      parts.cards.slice().map(function (c, i) { return { c: c, k: (P > 0.5 ? c._f * 100 : 0) + i * 0.01 }; })
        .sort(function (a, b) { return a.k - b.k; }).forEach(function (o, n) { o.c.style.zIndex = 10 + n; });
      var G = H.groups;
      G.top.forEach(function (d) { mv(d, g.dt); }); G.let.forEach(function (d) { mv(d, g.dl); }); G.bot.forEach(function (d) { mv(d, g.db); });
      H.kit.forEach(function (n) { n.style.transform = g.dl ? 'translateY(' + g.dl + 'px)' : ''; });
    }
    function mv(d, dy) { var t = dy ? 'translateY(' + dy + 'px)' : ''; d.style.transform = t; if (d._fx) d._fx.style.transform = t; }
    function tick(now) {
      H.raf = 0;
      var dt = H.last ? Math.min(64, now - H.last) : 16; H.last = now;
      if (H.to !== H.P) {
        var lin = OPEN_MS * Math.abs(H.to - H.from) <= 0 || REDUCED ? 1 : Math.min(1, (now - H.t0) / (OPEN_MS * Math.abs(H.to - H.from)));
        H.P = H.from + (H.to - H.from) * ez(lin);
        if (lin >= 1) H.P = H.to;
      }
      var a = REDUCED ? 1 : 1 - Math.exp(-dt / 70), b = REDUCED ? 1 : 1 - Math.exp(-dt / 110);
      H.px += (H.pxT - H.px) * a; H.I += (H.IT - H.I) * b;
      render();
      var moving = H.to !== H.P || Math.abs(H.pxT - H.px) > 0.3 || Math.abs(H.IT - H.I) > 0.004;
      if (moving) H.raf = requestAnimationFrame(tick);
      else {
        H.px = H.pxT; H.I = H.IT; render(); H.last = 0;
        if (H.P === 0 && H.to === 0) finishClose();
      }
    }
    function kick() { if (!H.raf) { H.last = 0; H.raf = requestAnimationFrame(tick); } }
    function setOpen(v) {
      if (v === H.open) return; H.open = v;
      if (v) {
        build();
        H.groups = groupsOf(); H.kit = kitInLetter();
        H.kit.forEach(function (n) { if (C.nextSibling !== n) {} });
        C.style.display = '';
        if (hot) hot.style.pointerEvents = 'none';
      }
      H.from = H.P; H.to = v ? 1 : 0; H.t0 = performance.now(); kick();
    }
    function finishClose() {
      C.style.display = 'none';
      if (hot) hot.style.pointerEvents = '';
      (H.groups ? H.groups.top.concat(H.groups.let, H.groups.bot) : []).forEach(function (d) { mv(d, 0); });
      (H.kit || []).forEach(function (n) { n.style.transform = ''; });
      parts.xfLive && parts.xfLive.forEach(function (n) { n.style.opacity = ''; });
    }
    H.close = function (instant) {
      if (!H.open && H.P === 0) return Promise.resolve();
      setOpen(false);
      if (instant) { H.P = 0; H.to = 0; render(); finishClose(); return Promise.resolve(); }
      return new Promise(function (res) { (function w() { if (H.P === 0 || !e.isConnected) res(); else requestAnimationFrame(w); })(); });
    };
    H.isOpen = function () { return H.open || H.P > 0; };
    H.pose = function (p, px) {
      build(); H.groups = groupsOf(); H.kit = kitInLetter(); C.style.display = '';
      H.open = p > 0; H.P = H.from = H.to = p; if (px != null) { H.px = H.pxT = px; H.I = H.IT = 1; } else { H.I = H.IT = 0; } render();
    };
    var pend = null;
    function blocked() { return !e.isConnected || (FL().busy && FL().busy()) || e._hbDlg || (FL().debug && FL().debug.introRunning && FL().debug.introRunning()) || curEl() !== e; }
    function onMove(ev) {
      if (!e.isConnected) return done();
      var p = stagePt(ev); if (!p) return;
      if (blocked()) { if (H.open && !e._hbDlg) setOpen(false); return; }
      var STK = { x: 892, y: 297, w: 262, h: 140 };
      if (!H.open) {
        if (inR(p, STK)) { if (H.armed && !pend) pend = setTimeout(function () { pend = null; H.pxT = H.px = Math.max(ROW_X, Math.min(ROW_X + 5 * STEP + CW, p.x)); H.IT = 1; setOpen(true); }, REDUCED ? 0 : 60); }
        else { clearTimeout(pend); pend = null; H.armed = true; }
        return;
      }
      var R = H.rect(); R = { x: R.x, y: R.y, w: R.w, h: (FD.bot + DB) - R.y };
      if (!inR(p, R, 6)) { H.armed = !inR(p, STK); setOpen(false); return; }
      var band = p.y <= OPN.pocket + 8 && p.y >= OPN.top - 30;
      H.pxT = Math.max(ROW_X + CW / 2 - 40, Math.min(ROW_X + 5 * STEP + CW / 2 + 40, p.x));
      H.IT = band ? 1 : 0;
      kick();
    }
    function onLeaveDoc(ev) { if (!ev.relatedTarget && H.open) { setOpen(false); } }
    function done() { document.removeEventListener('pointermove', onMove, true); document.removeEventListener('pointerout', onLeaveDoc, true); clearTimeout(pend); if (H.raf) cancelAnimationFrame(H.raf); }
    document.addEventListener('pointermove', onMove, true);
    document.addEventListener('pointerout', onLeaveDoc, true);
    (e._cleanup = e._cleanup || []).push(done);
  }

  var FRAME_SCREENS = ['40000775:301568', '40000772:235174', '40000772:228473', '40000772:232941', '40000772:214559', '40000772:216788', '40000775:301703',
    '40000775:301837', '40000772:256170', '40000772:218977', '40000772:224006', '40000772:203399', '40000772:210069', '40000772:212308', '40000772:226235',
    '40000772:230702', '40000772:247179', '40000772:249418', '40000770:153717', '40000770:155935', '40000770:158152', '40000772:278848',
    '40000772:237418'];
  var FRAME_LAYER = { id: 'hb-frame', x: 0, y: 0, w: 1512, h: 982, img: 'img/HB_窗口外框_1218.webp' };
  var FRAME_HOLE = 'M0 40H64V982H0Z M76 40H1488A12 12 0 0 1 1500 52V958A12 12 0 0 1 1488 970H76A12 12 0 0 1 64 958V52A12 12 0 0 1 76 40Z';

  var RING_STACK = { cx: 1068, cy: 414.25, r: 8.25, w: 2, bg: 'rgb(216,215,202)', size: 22 };
  var RING_ROW = { cx: 790, cy: 545, r: 6.25, w: 1.75, bg: 'rgb(242,240,234)', size: 16 };
  var RINGFIX = {}; RINGFIX[S.s03hov] = [RING_STACK, RING_ROW]; RINGFIX[S.p03plus] = [RING_STACK]; RINGFIX[S.p03paste] = [RING_STACK];
  function ringFix(e, list) {
    if (e._hbRing) return; e._hbRing = 1;
    list.forEach(function (R) {
      var S0 = R.size, c = S0 / 2, x = R.cx - c, y = R.cy - c;
      var er = div(contentOf(e), 'left:' + x + 'px;top:' + y + 'px;width:' + S0 + 'px;height:' + S0 + 'px;', 'fl-kit');
      er.innerHTML = '<svg width="' + S0 + '" height="' + S0 + '"><circle cx="' + c + '" cy="' + c + '" r="' + R.r + '" fill="none" stroke="' + R.bg + '" stroke-width="' + (R.w + 2.5) + '"/></svg>';
      goldSpin(e, { x: x, y: y, size: S0, stroke: R.w, r: R.r });
    });
  }

  var DRAFTY = {};
  [S.s02b, S.s02c, S.s02d, S.s03, S.s03hov, S.s03a, S.s03b, S.s03c, S.s03d, S.s03g, S.s03plus, S.s03h, S.s03paste, S.s05e].forEach(function (id) { DRAFTY[id] = 1; });
  var DLG = { w: 248, h: 90 };
  function closeGo(keep) {
    var st = FL().state;
    if (keep) { st.haDraft = S.s02b; }
    else { st.haDraft = null; st.heDraft = false; delete st.haUp; }
    FL().go(S.s01, { t: 'rise', reverse: true, travel: 32, panel: BOX, label: keep ? 'Keep' : 'Don’t keep' });
  }
  function askKeep(e) {
    if (e._hbDlg) return;
    hbStyle();
    var host = contentOf(e), MO = M();
    var D = e._hbDlg = div(host, 'left:0;top:0;width:1512px;height:982px;pointer-events:auto;cursor:default;z-index:60;', 'fl-kit hb-dlg');
    D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true'); D.setAttribute('aria-label', 'Keep this draft?');
    if (e._hb && e._hb.isOpen()) e._hb.close();
    var dim = div(D, 'left:0;top:0;width:0;height:0;opacity:0;');
    div(dim, 'left:336px;top:227px;width:840px;height:548px;border-radius:0 28px 28px 28px;background:rgb(43,41,38);');
    var dt = div(dim, 'left:336px;top:196px;width:302px;height:32px;background:rgb(43,41,38);');
    dt.style.webkitMaskImage = dt.style.maskImage = 'url("' + HB.tab + '")'; dt.style.webkitMaskSize = dt.style.maskSize = '302px 32px';
    var cx = 756, cy = 501;
    var card = div(D, 'left:' + (cx - DLG.w / 2) + 'px;top:' + Math.round(cy - DLG.h / 2) + 'px;width:' + DLG.w + 'px;height:' + DLG.h + 'px;box-sizing:border-box;' +
      'background:#FFFFFF;border-radius:12px;box-shadow:0 0 0 1px rgba(38,36,33,.13),0 4px 14px rgba(0,0,0,.12);padding:14px 14px 14px;pointer-events:auto;opacity:0;');
    var t = div(card, 'position:static;font:590 14px/20px -apple-system,"SF Pro Text","SF Pro",system-ui,sans-serif;color:#2B2926;text-align:center;letter-spacing:0;');
    t.textContent = 'Keep this draft?';
    var row = div(card, 'position:static;display:flex;gap:8px;margin-top:14px;pointer-events:auto;');
    function btn(cls, txt, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = txt; b.style.flex = '1 1 0'; b.addEventListener('click', function (ev) { ev.stopPropagation(); fn(); }); row.appendChild(b); return b; }
    var no = btn('hb-no', 'Don’t keep', function () { shut(true); closeGo(false); });
    var yes = btn('hb-yes', 'Keep', function () { shut(true); closeGo(true); });
    ['pointerdown', 'click', 'mousedown'].forEach(function (k) { D.addEventListener(k, function (ev) { ev.stopPropagation(); }); });
    var pin = REDUCED ? 0 : (MO.popIn || 200), shift = MO.popShift || 8;
    card.animate([{ opacity: 0, transform: 'translateY(' + shift + 'px)' }, { opacity: 1, transform: 'none' }], { duration: pin, easing: MO.popEase || 'cubic-bezier(0,0,.58,1)', fill: 'forwards' });
    dim.animate([{ opacity: 0 }, { opacity: .08 }], { duration: pin, easing: MO.popEase || 'ease-out', fill: 'forwards' });
    try { yes.focus({ preventScroll: true }); } catch (x) {}
    D._keys = function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); shut(false); return; }
      if (ev.key === 'Tab') { ev.preventDefault(); (document.activeElement === yes ? no : yes).focus({ preventScroll: true }); return; }
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); (document.activeElement === no ? no : yes).click(); return; }
      ev.preventDefault();
    };
    function shut(instant) {
      if (e._hbDlg !== D) return;
      e._hbDlg = null;
      if (instant) { D.remove(); return; }
      var out = REDUCED ? 0 : (MO.popOut || 110);
      Promise.all([card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: out, easing: 'ease-in', fill: 'forwards' }).finished,
        dim.animate([{ opacity: .08 }, { opacity: 0 }], { duration: out, easing: 'ease-in', fill: 'forwards' }).finished]).then(function () { D.remove(); }, function () { D.remove(); });
    }
  }
  function hasEscClose(id) { var s = FL().screens.filter(function (x) { return x.id === id; })[0]; return !!s && (s.hotspots || []).some(function (h) { return h.on === 'key' && h.key === 'Escape' && h.hbClose; }); }
  function introOn() { return !!(FL().debug && FL().debug.introRunning && FL().debug.introRunning()); }
  document.addEventListener('click', function (ev) {
    var d = ev.target && ev.target.closest && ev.target.closest('.fl-hot'); if (!d || !d._hot || !FL()) return;
    var e = curEl(); if (!e || !e.contains(d)) return;
    if (d._hbReplay) { d._hbReplay = false; return; }
    if (FL().busy() || introOn()) return;
    var h = d._hot;
    if ((h.hbClose || h.heLib) && DRAFTY[e.dataset.id]) { ev.stopImmediatePropagation(); ev.preventDefault(); askKeep(e); return; }
    if (e._hb && e._hb.isOpen() && h.to != null) { ev.stopImmediatePropagation(); ev.preventDefault(); e._hb.close().then(function () { if (d.isConnected) { d._hbReplay = true; d.click(); } }); }
  }, true);
  document.addEventListener('keydown', function (ev) {
    if (!FL() || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var e = curEl(); if (!e) return;
    if (e._hbDlg) { ev.stopImmediatePropagation(); e._hbDlg._keys(ev); return; }
    var tg = ev.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    if (FL().busy() || introOn()) return;
    var a = document.activeElement, onHot = a && a.classList && a.classList.contains('fl-hot') && e.contains(a);
    if (ev.key === 'Escape' && DRAFTY[e.dataset.id] && hasEscClose(e.dataset.id)) { ev.stopImmediatePropagation(); ev.preventDefault(); askKeep(e); return; }
    if (e._hb && e._hb.isOpen() && !ev._hbReplay && (ev.key === 'Enter' || ev.key === 'ArrowRight' || ev.key === 'ArrowLeft' || (ev.key === ' ' && onHot))) {
      ev.stopImmediatePropagation(); ev.preventDefault();
      var k = ev.key;
      e._hb.close().then(function () { var n = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }); n._hbReplay = true; (onHot ? a : document).dispatchEvent(n); });
    }
  }, true);

  function sortMenuFn(e) {
    if (e._haMenu) return; e._haMenu = 1;
    var K = FL().kit;
    var hl = K.crop(e, { src: IMG.sortMenu, rect: { x: 0, y: 0, w: 232, h: 54 }, at: { x: 835, y: 871 } }); hl.querySelector('img').style.width = '232px';
    var sub = pic(e, 'img/HA_03b_无第二级.webp', 226, 148, 1078, 834);
    var subHots = (e._hots || []).filter(function (d) { return d._hot && d._hot.haSub; });
    var memo = hotEl(e, 'haMemo'), on = false, t = null;
    function show(v) {
      if (v === on) return; on = v;
      fadeTo(sub, v ? 0 : 1, v ? (M().popIn || 200) : (M().popOut || 110));
      if (!v) fadeTo(hl, 1, 0);
    }
    function enter(ms) { return function () { clearTimeout(t); t = setTimeout(function () { show(true); }, REDUCED ? 0 : ms); }; }
    function leave() { clearTimeout(t); t = setTimeout(function () { show(false); }, 140); }
    [memo].concat(subHots).forEach(function (d, i) { if (d) { d.addEventListener('mouseenter', enter(i ? 0 : 160)); d.addEventListener('mouseleave', leave); } });
    subHots.forEach(function (d) { d.addEventListener('mouseenter', function () { fadeTo(hl, 0, 0); }); });
    if (memo) memo.addEventListener('mouseenter', function () { fadeTo(hl, 1, 0); });
    (e._cleanup = e._cleanup || []).push(function () { clearTimeout(t); });
    fxToTop(e);
  }
  function plusMenuFn(e) {
    if (e._haMenu) return; e._haMenu = 1;
    var c = FL().kit.crop(e, { src: IMG.plusMenu, rect: { x: 0, y: 0, w: 180, h: 34 }, at: { x: 1008, y: 834 } }); c.querySelector('img').style.width = '180px';
    fxToTop(e);
  }
  var MENU_HOVER = { hover: 'rgb(245,248,251)', radius: 10 };

  var PAPER = {}; PAPER[S.s02] = { x: 358, y: 287, w: 796, h: 379 }; PAPER[S.s03] = { x: 358, y: 287, w: 532, h: 336 };
  function prep04(e, from) {
    var st = FL().state, o = st.haDragFrom || from || S.s03;
    if (!PAPER[o]) o = S.s03;
    st.haDragFrom = o;
    var K = FL().kit;
    e._haFrom = o;
    K.crop(e, { src: o, rect: { x: 76, y: 0, w: 1436, h: 982 } });
    put(grp(e), pic(e, FRAME_LAYER.img, 1512, 982, 0, 0));
    if (o === S.s03) {
      put(grp(e), pic(e, IMG.photoDone, 176, 236, 978, 298));
      if (upE() < PH_DONE) put(grp(e), pic(e, IMG.photoVeil, 176, 236, 978, 298), goldSpin(e, { x: 1057, y: 403, size: 22, stroke: 2, r: 8.25 }));
    }
    var p = PAPER[o];
    var lift = grp(e);
    put(lift, K.patch(e, { x: 336, y: 760, w: 840, h: 22 }, { from: { x: 756, y: 792 } }));
    var pocket = K.crop(e, { src: o, rect: { x: 330, y: 433, w: 852, h: 349 } });
    var paper = K.crop(e, { src: o, rect: p, clip: 14 });
    put(lift, pocket, paper);
    e._haLift = pocket;
    fxToTop(e);
  }
  function fn04(ctx) {
    var e = ctx.el, K = ctx.kit, o = e._haFrom || S.s03, st = ctx.state;
    if (ctx.reverse) { later(e, 0, function () { FL().back(); }); return; }
    var p = PAPER[o];
    if (e._haLift && !REDUCED) e._haLift.animate([{ transform: 'none' }, { transform: 'translateY(-12px)' }], { duration: M().panel || 320, easing: M().panelEase, fill: 'forwards' });
    var dz = K.dropzone(e, { outline: { x: p.x - 4, y: p.y - 4, w: p.w + 8, h: p.h + 8 }, radius: 18, color: '#5C54B7',
      thumb: { src: IMG.thumb, rect: { w: 85, h: 116, ax: 18, ay: 14 } },
      onDrop: function () { st.haDragFrom = null; if (o === S.s02) FL().go(S.s03, { t: 'fade', dur: M().replaceIn || 160 }); else { st.haDropFlash = true; FL().back(); } },
      onLeave: function () { st.haDragFrom = null; FL().back(); } });
    window.HA_debug = { dropDemo: function (d) { return dz.demo(d); } };
  }
  function isFiles(ev) { var t = ev.dataTransfer && ev.dataTransfer.types; return !!t && [].indexOf.call(t, 'Files') >= 0; }
  if (!window.__haDrag) {
    window.__haDrag = true;
    document.addEventListener('dragenter', function (ev) {
      var c = FL() && FL().current(); if (!c || !isFiles(ev) || FL().busy()) return;
      if (c.id === S.s02 || c.id === S.s03) { ev.preventDefault(); FL().state.haDragFrom = c.id; FL().go(S.s04, { t: 'fade', dur: M().replaceIn || 160 }); }
    });
    document.addEventListener('dragover', function (ev) { var c = FL() && FL().current(); if (c && (c.id === S.s02 || c.id === S.s03 || c.id === S.s04) && isFiles(ev)) ev.preventDefault(); });
    document.addEventListener('drop', function (ev) { var c = FL() && FL().current(); if (c && (c.id === S.s02 || c.id === S.s03)) ev.preventDefault(); });
  }

  function fn03(ctx) {
    var e = ctx.el, st = ctx.state;
    caret03(e); spreadFn(e); sync03(); syncSend(e);
    up().seen = true; st.haDraft = S.s03;
    if (st.haDropFlash) { st.haDropFlash = false; ctx.kit.flashRow(e, { x: 386, y: 443, w: 473, h: 128 }, { radius: 10 }); }
  }
  function fnDraft(id) { return function (ctx) { ctx.state.haDraft = id; spreadFn(ctx.el); }; }
  function fn01(ctx) {
    var d = hotEl(ctx.el, 'haDigest');
    if (d) d._hot.to = ctx.state.haDraft || S.s02;
  }

  var G1 = '场景一 · 1 进来', G2 = '场景一 · 2 放材料', G2o = '场景一 · 2 输入的其他状态', GP = '场景一 · 2 试点帧和浮层（对照）';
  var DOC = 'doc';
  function inDoc(o) { o.in = DOC; return o; }

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'a-input',
    screens: [
      { id: S.s01, alias: '01', name: '01 首页 · 点 Digest 打开统一输入框', w: 1512, h: 982, img: 'img/40000772-237418.webp', main: 1, group: G1,
        regions: [{ id: DOC, x: 416, y: 92, w: 1084, h: 890, img: IMG.doc01, cx: 416, cy: 92, cw: 1084, ch: 1282 }],
        fn: fn01,
        hotspots: [
          { node: 'I40000780:538686;4165:94082', x: 4, y: 551, w: 56, h: 66, kind: 'nav', to: S.s02, t: 'rise', panel: BOX, travel: 32, scale: 0.98, main: true, haDigest: true, tip: { text: 'Digest', at: 'right', gap: 8 }, label: 'Digest（带加号那一项）' },
          { node: '40000780:537796', x: 485, y: 48, w: 115, h: 40, to: '40000776:530285', t: 'fade', kind: 'tab', radius: 10, label: 'Original Note（同 09，进场景二）' },
          { x: 600, y: 52, w: 114, h: 32, kind: 'tab', radius: 10, press: true, tip: 'AI summary', label: 'AI summary（当前）' },
          idle({ x: 428, y: 52, w: 32, h: 32 }, 'Contents', 'icon', { radius: 14 }),
          idle({ x: 945, y: 52, w: 108, h: 32 }, 'Organize as', 'button', { radius: 14 }),
          idle({ x: 1069, y: 52, w: 119, h: 32 }, 'View sources', 'button', { radius: 14 }),
          idle({ x: 1204, y: 52, w: 62, h: 32 }, 'Edit', 'button', { radius: 14 }),
          idle({ x: 1291, y: 52, w: 32, h: 32 }, 'Access', 'icon', { radius: 14 }),
          idle({ x: 1331, y: 52, w: 32, h: 32 }, 'Share', 'icon', { radius: 14 }),
          idle({ x: 1371, y: 52, w: 32, h: 32 }, 'Find in note', 'icon', { radius: 14 }),
          idle({ x: 1411, y: 52, w: 32, h: 32 }, 'More', 'icon', { radius: 14 }),
          idle({ x: 1460, y: 52, w: 32, h: 32 }, 'Enter Full Screen', 'icon', { radius: 8 }),
          inDoc({ x: 1396, y: 136, w: 24, h: 24, kind: 'icon', tip: 'Only one version so far' }),
          inDoc({ x: 1448, y: 136, w: 24, h: 24, kind: 'icon', tip: 'Only one version so far' })
        ] },
      { id: S.s02, alias: '02', name: '02 统一输入框 · 空态', w: 1512, h: 982, img: 'img/40000775-301568.webp', main: 2, group: G2,
        fn: function (ctx) { ctx.state.haDraft = null; },
        hotspots: [
          { node: '40000775:301635', x: 358, y: 287, w: 796, h: 379, kind: 'field', to: S.s03, t: 'fade', dur: DUR_IN, main: true, tip: 'Try with Ms. Alvarez’s files', label: '放进材料（也可把真文件拖进窗口松手）' },
          at(PLUS, { hover: PLUS_HOVER, pressFx: PLUS_PRESS, node: '40000775:301619', kind: 'icon', radius: 'half', to: S.s03, t: 'fade', dur: DUR_IN, tip: 'Add', label: '加号（同点纸页）' }),
          at(MIC, { kind: 'icon', radius: 'half', to: S.s03e, t: 'alert', panel: ALERT, radius: 10, tip: 'Dictate', label: '话筒 → 系统问麦克风（D140 甲）' }),
          idle(SORT, 'Organize as', 'pill'),
          idle(SEND, 'Type or add something first', 'primary', { tone: 'light' }),
          tagHot(), closeHot(), ESC01
        ] },
      { id: S.s03, alias: '03', name: '03 统一输入框 · 放了照片、文件和一句话', w: 1512, h: 982, img: 'img/40000772-214559.webp', main: 3, group: G2,
        intro: intro03, introFrom: [S.s02, S.s04], fn: fn03,
        hotspots: [
          at(PLUS, { hover: PLUS_HOVER, pressFx: PLUS_PRESS, node: '40000772:214609', kind: 'icon', radius: 'half', to: S.s03plus, main: true, tip: 'Add', label: '加号' }, pop(MENU_PLUS, PLUS)),
          photoHot({ node: '40000772:214568' }),
          at(SORT, { node: '40000772:214596', kind: 'pill', radius: 'half', to: S.s03b, label: 'Organize as Auto ⌄' }, pop(MENU_SORT, SORT)),
          idle(MIC, 'Dictate'),
          SEND03, at(RETRY, { kind: 'button', radius: 12, tone: 'light', press: true, haRetry: true, tip: 'Retry', label: 'Retry（D166 乙：原地重传，不换屏）' }),
          paperField(), tagHot(), closeHot(), ESC01
        ].concat(rowHots(0)) },
      { id: S.s03plus, alias: '03-plus', name: '03 统一输入框 · 点加号', w: 1512, h: 982, img: 'img/40000775-301703.webp', main: 4, group: G2,
        fn: function (ctx) { plusMenuFn(ctx.el); },
        hotspots: [
          { node: 'I40000775:301835;8944:527812', x: 1008, y: 834, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, to: S.s03h, t: 'popover', panel: OVERLAY, origin: { x: 1098, y: 851 }, radius: 12, main: true, label: 'Paste from another app' },
          { x: 1008, y: 758, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, press: true, tip: 'Choose photos…', label: 'Photos' },
          { x: 1008, y: 796, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, press: true, tip: 'Choose files…', label: 'Files' },
          at(PLUS, { hover: PLUS_HOVER, pressFx: PLUS_PRESS, node: '40000775:301754', kind: 'icon', radius: 'half', active: true, to: 'back', label: '收起' }),
          idle(SORT, 'Organize as', 'pill'), idle(MIC, 'Dictate'), sendFail(0),
          { on: 'key', key: 'Escape', to: 'back', label: 'Esc 只关菜单' }
        ] },
      { id: S.s03h, alias: '03h', name: '03h 粘贴别的 AI 的对话 · 先看清带进来的是什么', w: 1512, h: 982, img: 'img/40000772-256170.webp', main: 5, group: G2,
        hotspots: [
          { node: '40000772:258406', x: 695, y: 903, w: 129, h: 28, kind: 'primary', radius: 8, to: S.s03paste, t: 'morph', morph: { fromRect: { x: 695, y: 815, w: 330, h: 40 }, toRect: { x: 386, y: 575, w: 473, h: 40 } }, main: true, label: 'Add to Ms. Alvarez' },
          { node: '40000772:258404', x: 1006, y: 757, w: 28, h: 32, kind: 'icon', radius: 6, to: 'back', tip: 'Close', label: '关闭浮层' },
          { x: 695, y: 815, w: 330, h: 40, kind: 'card', radius: 10, press: true, tip: '8 messages from Claude', label: '对话预览' },
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(SORT, 'Organize as', 'pill'), idle(MIC, 'Dictate'), sendFail(0),
          { on: 'key', key: 'Escape', to: 'back', label: 'Esc 只关浮层' }
        ] },
      { id: S.s03paste, alias: '03-pasted', name: '03 统一输入框 · 粘贴了一段 Claude 对话', w: 1512, h: 982, img: 'img/40000775-301837.webp', main: 6, group: G2,
        fn: function (ctx) {
          fnDraft(S.s03paste)(ctx);
        },
        hotspots: [
          RETRY_PASTE,
          photoHot({ node: '40000775:301846' }),
          at(PLUS, { hover: PLUS_HOVER, pressFx: PLUS_PRESS, kind: 'icon', radius: 'half', to: S.s03plus, label: '加号' }, pop(MENU_PLUS, PLUS)),
          at(SORT, { kind: 'pill', radius: 'half', to: S.s03b, label: 'Organize as Auto ⌄' }, pop(MENU_SORT, SORT)),
          idle(MIC, 'Dictate'), SEND_PASTE, paperField(), tagHot(), closeHot(), ESC01,
          { x: 386, y: 575, w: 473, h: 40, kind: 'row', radius: 10, press: true, tip: 'Claude · Withholding rent over a roof leak', label: '文件行 · Claude 对话' }
        ].concat(rowHots(0)) },
      { id: S.s03a, alias: '03a', name: '03a 统一输入框 · 全部就绪，可发送', w: 1512, h: 982, img: 'img/40000772-218977.webp', main: 7, group: G2,
        fn: function (ctx) { up().retried = true; fnDraft(S.s03a)(ctx); },
        hotspots: [
          at(SEND, { node: '40000772:219036', kind: 'primary-dark', radius: 'half', to: S.s06, t: 'custom', fn: sendT, main: true, tip: 'Send', label: '发送 → 06 整理中' }),
          { on: 'key', key: 'Enter', to: S.s06, t: 'custom', fn: sendT, label: '回车发送' },
          photoHot({ node: '40000772:218986' }),
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(SORT, 'Organize as', 'pill'), idle(MIC, 'Dictate'),
          paperField(), tagHot(), closeHot(), ESC01,
          { x: 386, y: 575, w: 473, h: 40, kind: 'row', radius: 10, press: true, tip: 'Claude · Withholding rent over a roof leak', label: '文件行 · Claude 对话' }
        ].concat(rowHots(0, { noFail: true })) },

      { id: S.s03b, alias: '03b', name: '03b 统一输入框 · Organize as 展开', w: 1512, h: 982, img: 'img/40000772-224006.webp', group: G2o,
        fn: function (ctx) { sortMenuFn(ctx.el); },
        hotspots: [
          { x: 835, y: 755, w: 232, h: 54, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 12, to: 'back', label: 'Auto（当前，选了收起）' },
          { x: 835, y: 813, w: 232, h: 54, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 12, to: 'back', label: 'To-do（选了收起）' },
          { x: 835, y: 871, w: 232, h: 54, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 12, haMemo: true, press: true, label: 'Memo（悬停出第二级）' },
          { x: 1087, y: 856, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, to: 'back', haSub: true, tab: false, label: 'Internal memo' },
          { x: 1087, y: 894, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, to: 'back', haSub: true, tab: false, label: 'Meeting notes' },
          { x: 1087, y: 932, w: 180, h: 34, kind: 'menuitem', hover: MENU_HOVER.hover, radius: 10, to: 'back', haSub: true, tab: false, label: 'Medical record' },
          at(SORT, { node: '40000772:224043', kind: 'pill', radius: 'half', active: true, to: 'back', label: '收起' }),
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(MIC, 'Dictate'), sendFail(0),
          { on: 'key', key: 'Escape', to: 'back', label: 'Esc 只关菜单' }
        ] },
      { id: S.s03e, alias: '03e', name: '03e 说需求 · 系统问能不能用麦克风', w: 1512, h: 982, img: 'img/40000772-212308.webp', group: G2o,
        hotspots: [
          { node: 'I40000772:214545;493:2936', x: 760, y: 576, w: 110, h: 32, kind: 'primary', radius: 6, to: S.s03f, t: 'fade', label: 'Allow' },
          { node: 'I40000772:214545;493:2935', x: 642, y: 576, w: 110, h: 32, kind: 'button', radius: 6, to: 'back', label: 'Don’t Allow' },
          { on: 'key', key: 'Escape', to: 'back' }
        ] },
      { id: S.s03f, alias: '03f', name: '03f 说需求 · 聆听中', w: 1512, h: 982, img: 'img/40000772-226235.webp', group: G2o,
        hotspots: [
          at(MIC, { node: '40000772:226289', kind: 'icon', radius: 'half', active: true, to: S.s03g, t: 'fade', tip: 'Stop dictation', label: '再点话筒，说完' }),
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(SORT, 'Organize as', 'pill'), idle(SEND, 'Send', 'primary-dark'),
          { on: 'key', key: 'Escape', to: S.s02, pop: true, t: 'fade', label: 'Esc 停下，回进来的那一屏' }
        ] },
      { id: S.s03g, alias: '03g', name: '03g 说需求 · 改写前后都看得见', w: 1512, h: 982, img: 'img/40000772-230702.webp', group: G2o,
        hotspots: [
          { x: 561, y: 411, w: 31, h: 14, kind: 'link', press: true, tip: 'Undo', label: 'Undo（按下）' },
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(SORT, 'Organize as', 'pill'), idle(MIC, 'Dictate'), idle(SEND, 'Send', 'primary-dark'),
          { x: 386, y: 327, w: 473, h: 76, kind: 'field', label: '那句话（输入区）' }, tagHot(),
          { on: 'key', key: 'Escape', to: S.s03, t: 'fade', label: '回输入框（看稿用）' }
        ] },
      { id: S.s04, alias: '04', name: '04 整窗拖入', w: 1512, h: 982, img: 'img/40000772-247179.webp', group: G2o, fn: fn04,
        hotspots: [
          { on: 'key', key: 'Escape', to: 'back' }
        ] },
      { id: S.s01b, alias: '01b', name: '01b 第一次用 · 数据去向说明', w: 1512, h: 982, img: 'img/40000772-239649.webp', group: G1,
        hotspots: [
          { node: '40000772:241960', x: 669, y: 569, w: 120, h: 40, kind: 'primary', radius: 8, to: S.s02, t: 'fade', label: 'Continue' },
          { node: '40000774:300966', x: 574, y: 569, w: 87, h: 40, kind: 'button', radius: 8, to: 'back', label: 'Not now' }
        ] },

      { id: S.s03hov, alias: '03-hover', name: '03 统一输入框 · 鼠标移到照片上', w: 1512, h: 982, img: 'img/40000772-216788.webp', group: G2o },
      { id: S.s02b, alias: '02b', name: '02b 统一输入框 · 关掉再打开，草稿还在', w: 1512, h: 982, img: 'img/40000772-235174.webp', group: G2o,
        fn: fnDraft(S.s02b),
        hotspots: [
          at(SEND, { kind: 'primary-dark', radius: 'half', to: S.s06, t: 'custom', fn: sendT, tip: 'Send', label: '发送 → 06 整理中' }),
          photoHot(),
          idle(PLUS, 'Add', 'icon', { hover: PLUS_HOVER, pressFx: PLUS_PRESS }), idle(SORT, 'Organize as', 'pill'), idle(MIC, 'Dictate'),
          tagHot(), closeHot(), ESC01
        ] },
      { id: S.s02c, alias: '02c', name: '02c 统一输入框 · 只有一句话', w: 1512, h: 982, img: 'img/40000772-228473.webp', group: G2o },
      { id: S.s02d, alias: '02d', name: '02d 统一输入框 · 只有照片', w: 1512, h: 982, img: 'img/40000772-232941.webp', group: G2o },
      { id: S.s03c, alias: '03c', name: '03c 统一输入框 · 读不了的文件、超出大小', w: 1512, h: 982, img: 'img/40000772-203399.webp', group: G2o },
      { id: S.s03d, alias: '03d', name: '03d 统一输入框 · 文字太长', w: 1512, h: 982, img: 'img/40000772-210069.webp', group: G2o },
      { id: S.s05e, alias: '05e', name: '05e 录音和别的文件一起放时分流去转写', w: 1512, h: 982, img: 'img/40000772-249418.webp', group: G2o },
      { id: S.p02, alias: '02-pilot', name: '02 统一输入框 · 空态 · 试点 1213', w: 1512, h: 982, img: 'img/40000770-153717.webp', group: GP },
      { id: S.p03plus, alias: '03-plus-pilot', name: '03 统一输入框 · 点加号 · 试点 1213', w: 1512, h: 982, img: 'img/40000770-155935.webp', group: GP },
      { id: S.p03paste, alias: '03-pasted-pilot', name: '03 统一输入框 · 粘贴了一段 Claude 对话 · 试点 1213', w: 1512, h: 982, img: 'img/40000770-158152.webp', group: GP },
      { id: S.ovC, name: 'Overlay · Bring in context · 试点 1213 · 丙', w: 286, h: 122, img: 'img/40000763-146751.webp', group: GP },
      { id: S.ovA, name: 'Overlay · Bring in context · 试点 1213 · 甲 · 没选中', w: 360, h: 250, img: 'img/40000763-146667.webp', group: GP },
      { id: S.ovB, name: 'Overlay · Bring in context · 试点 1213 · 乙 · 没选中', w: 310, h: 150, img: 'img/40000763-146733.webp', group: GP }
    ],
    common: [{ screens: FRAME_SCREENS, layers: [FRAME_LAYER] }]
  });
})();
