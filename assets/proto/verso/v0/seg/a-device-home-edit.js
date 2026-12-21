(function () {
  var W = 402;

  function sheetDown(p, before) {
    return function (c) {
      if (before) before(c);
      if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], c.MOTION.fade);
      c.stage.appendChild(c.outEl);
      var src = c.outEl;
      var back = src.cloneNode(true), panel = src.cloneNode(true);
      back.classList.add('fl-clone'); panel.classList.add('fl-clone');
      back.style.clipPath = "path(evenodd, 'M0 0H" + W + "V99999H0Z M" + p.x + ' ' + p.y + 'h' + p.w + 'v' + p.h + 'h' + (-p.w) + "Z')";
      panel.style.clipPath = 'inset(' + p.y + 'px 0px 0px 0px)';
      c.stage.appendChild(back); c.stage.appendChild(panel);
      src.style.opacity = 0;
      var ez = { easing: c.MOTION.panelEase };
      return Promise.all([
        c.anim(back, [{ opacity: 1 }, { opacity: 0 }], c.MOTION.panel, ez),
        c.anim(panel, [{ transform: 'none' }, { transform: 'translateY(' + (874 - p.y) + 'px)' }], c.MOTION.panel, ez)
      ]).then(function () { back.remove(); panel.remove(); });
    };
  }
  function zoom(c) {
    var top = c.reverse ? c.outEl : c.inEl;
    top.style.transformOrigin = '201px 343px';
    return c.anim(top, [{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], c.MOTION.panel, { direction: c.reverse ? 'reverse' : 'normal', easing: c.MOTION.panelEase });
  }
  var BAND = { x: 0, y: 140, w: 402, h: 380 };
  function carousel(c) {
    var M = c.MOTION, sgn = c.reverse ? -1 : 1, k = c.kit;
    var vo = c.viewRect(c.outEl, { x: BAND.x, y: BAND.y, w: BAND.w, h: BAND.h, in: c.outEl._regions && c.outEl._regions.form ? 'form' : null });
    var vi = c.viewRect(c.inEl, { x: BAND.x, y: BAND.y, w: BAND.w, h: BAND.h, in: c.inEl._regions && c.inEl._regions.form ? 'form' : null });
    function ins(r) { return 'inset(' + r.y + 'px ' + (W - r.x - r.w) + 'px ' + Math.max(0, 874 - r.y - r.h) + 'px ' + r.x + 'px)'; }
    var snap = c.snapshot(c.outEl);
    snap.style.clipPath = ins(vo);
    var inSnap = c.snapshot(c.inEl);
    inSnap.style.clipPath = ins(vi);
    var hole = k.patch(c.outEl, vo, { from: { x: 2, y: vo.y + vo.h / 2 } });
    var hole2 = k.patch(c.inEl, vi, { from: { x: 2, y: vi.y + vi.h / 2 } });
    var ez = { easing: M.panelEase };
    return Promise.all([
      c.anim(snap, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(' + (-56 * sgn) + 'px)', opacity: 0 }], M.push, ez),
      c.anim(inSnap, [{ transform: 'translateX(' + (56 * sgn) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], M.push, ez)
    ]).then(function () { snap.remove(); inSnap.remove(); hole.remove(); hole2.remove(); });
  }

  var ACCENT = '#5C54B7', RING = '#5F57A0';
  var VA = window.VA_KIT = {};
  function host(e, inId) {
    var reg = inId && e._regions ? e._regions[inId] : null;
    return reg ? { el: reg.el, ox: reg.ox, oy: reg.oy } : { el: e.querySelector('.fl-content') || e, ox: 0, oy: 0 };
  }
  function box(e, r, inId, cls) {
    var H = host(e, inId), d = document.createElement('div');
    d.className = 'fl-kit' + (cls ? ' ' + cls : '');
    d.style.left = (r.x - H.ox) + 'px'; d.style.top = (r.y - H.oy) + 'px'; d.style.width = r.w + 'px'; d.style.height = r.h + 'px';
    H.el.appendChild(d);
    return d;
  }
  VA.box = box;
  VA.findLogoShine = function (ctx, r) {
    if (ctx.reduced) return null;
    var wrap = box(ctx.el, r, r.in);
    wrap.style.overflow = 'hidden';
    var band = document.createElement('div');
    band.style.cssText = 'position:absolute;top:0;bottom:0;left:0;width:44px;mix-blend-mode:lighten;' +
      'background:linear-gradient(90deg,rgba(196,190,238,0) 0%,rgb(196,190,238) 50%,rgba(196,190,238,0) 100%)';
    wrap.appendChild(band);
    band.animate([{ transform: 'translateX(-44px)', offset: 0 }, { transform: 'translateX(' + (r.w) + 'px)', offset: 0.46 }, { transform: 'translateX(' + (r.w) + 'px)', offset: 1 }],
      { duration: 2400, iterations: Infinity, easing: 'linear', delay: 600 });
    return wrap;
  };
  VA.fields = function (ctx, list) {
    var e = ctx.el, k = ctx.kit, cur = null, M = ctx.MOTION;
    var RID = e._regions && e._regions.form ? 'form' : null, OY = host(e, RID).oy;
    var ring = box(e, { x: 0, y: 0, w: 10, h: 10 }, RID);
    ring.style.cssText += ';box-sizing:border-box;border:1px solid ' + RING + ';border-radius:14px;box-shadow:0 0 0 1px rgba(92,84,183,.12);opacity:0;transition:opacity ' + M.focus + 'ms ' + M.hoverEase;
    var caret = k.caret(e, { x: 0, y: 0, h: 20, color: ACCENT, in: RID });
    caret.hide();
    var inp = document.createElement('input');
    inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.tabIndex = -1;
    inp.setAttribute('aria-label', 'Card field');
    inp.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0;margin:0;outline:none';
    ring.parentNode.appendChild(inp);
    var map = {};
    list.forEach(function (f0) { var f = {}; for (var q in f0) f[q] = f0[q]; f.n = f.filled && f.demo ? f.demo.text.length : 0; f.ui = null; map[f.id] = f; });
    var cv = document.createElement('canvas').getContext('2d');
    cv.font = '500 16px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif';
    function edgeOf(d, n) {
      if (n <= 0) return d.glyph[0];
      var full = cv.measureText(d.text).width || 1;
      return d.glyph[0] + (d.glyph[1] - d.glyph[0]) * Math.min(1, cv.measureText(d.text.slice(0, n)).width / full);
    }
    function ui(f) {
      if (f.ui) return f.ui;
      var d = f.demo, u = f.ui = {};
      u.ph = k.cover(e, { x: f.box.x + 8, y: f.box.y + 8, w: (d.cnt ? 316 : Math.min(354, f.box.w - 16)), h: f.box.h - 16, in: RID }, '#FFFFFF');
      u.val = k.crop(e, { src: d.src, rect: d.rect, at: d.at, in: RID });
      if (d.cnt) {
        var cw = d.cnt >= 100 ? 58 : 44;
        u.cntBg = k.cover(e, { x: 374 - cw, y: f.box.y + 13, w: cw, h: 22, in: RID }, '#FFFFFF');
        u.cnt = k.text(e, { x: 300, y: f.box.y + 15, w: 70, h: 18, in: RID }, '0/' + d.cnt, { size: 13, color: 'rgba(123,112,84,.7)', align: 'right', lineHeight: 18, numeric: false,
          font: '"Avenir Next", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif' });
      }
      ring.parentNode.appendChild(caret.el);
      return u;
    }
    function drawLive(f) {
      var d = f.demo, u = ui(f);
      if (!u.live) {
        u.live = k.text(e, { x: f.text.x, y: d.rect.y, w: 330, h: d.rect.h, in: RID }, '', { size: 16, weight: 500, color: '#49434A', lineHeight: d.rect.h, numeric: false });
        ring.parentNode.appendChild(caret.el);
      }
      u.ph.style.opacity = 1; u.val.style.opacity = 0;
      u.live.set(f.live, { fade: 0 });
      if (u.cnt) { u.cntBg.style.opacity = 1; u.cnt.style.opacity = 1; u.cnt.set(f.live.length + '/' + d.cnt, { fade: 0 }); }
      if (cur === f) caret.moveTo(f.text.x + (f.live ? cv.measureText(f.live).width + 1 : 0), f.text.y);
    }
    function typeLive(ch) {
      if (!cur || !cur.demo) return;
      if (cur.live == null) cur.live = cur.demo.text.slice(0, cur.n);
      if (cur.live.length >= (cur.demo.cnt || 60)) return;
      cur.live += ch; drawLive(cur);
    }
    function draw(f) {
      var d = f.demo; if (!d) return;
      if (f.live != null) return drawLive(f);
      var u = ui(f), n = f.n, on = (n || f.filled) ? 1 : 0;
      u.ph.style.opacity = on;
      var x = edgeOf(d, n), cut = Math.max(0, d.rect.w - (x - d.at.x) - 0.5);
      u.val.style.clipPath = 'inset(-2px ' + cut.toFixed(1) + 'px -2px -2px)';
      u.val.style.opacity = n ? 1 : 0;
      if (u.cnt) { u.cntBg.style.opacity = on; u.cnt.style.opacity = on; u.cnt.set(n + '/' + d.cnt, { fade: 0 }); }
      if (cur === f) caret.moveTo(n ? x + 1 : f.text.x, f.text.y);
    }
    function focus(f) {
      cur = f;
      if (f.live != null) { ring.style.left = f.box.x + 'px'; ring.style.top = (f.box.y - OY) + 'px'; ring.style.width = f.box.w + 'px'; ring.style.height = f.box.h + 'px'; ring.style.opacity = 1; caret.show(); drawLive(f); try { inp.focus({ preventScroll: true }); } catch (x) {} return; }
      ring.style.left = f.box.x + 'px'; ring.style.top = (f.box.y - OY) + 'px'; ring.style.width = f.box.w + 'px'; ring.style.height = f.box.h + 'px';
      ring.style.opacity = 1;
      caret.show(); caret.moveTo(f.text.x, f.text.y);
      draw(f);
      try { inp.focus({ preventScroll: true }); } catch (x) {}
    }
    function blur() { cur = null; ring.style.opacity = 0; caret.hide(); if (document.activeElement === inp) inp.blur(); }
    function step(dn) {
      if (!cur || !cur.demo) return;
      var n = Math.max(0, Math.min(cur.demo.text.length, cur.n + dn));
      if (n === cur.n) return;
      cur.n = n; draw(cur);
    }
    inp.addEventListener('keydown', function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var key = ev.key;
      if (key === 'Escape' || key === 'Enter') { ev.preventDefault(); blur(); return; }
      if (key === 'ArrowRight' || key === 'ArrowLeft') { ev.preventDefault(); blur(); if (window.FLOW) (key === 'ArrowRight' ? FLOW.forward : FLOW.back)(); return; }
      if (key === 'Tab') { ev.preventDefault(); blur(); return; }
      if (key === 'Backspace' || key === 'Delete') { ev.preventDefault(); if (cur && cur.live != null) { cur.live = cur.live.slice(0, -1); drawLive(cur); } else step(-1); return; }
      if (key && key.length === 1 && cur && cur.filled) { ev.preventDefault(); typeLive(key); return; }
      if (key && (key.length === 1 || key === 'Process' || key === 'Unidentified')) { ev.preventDefault(); step(1); }
    });
    inp.addEventListener('input', function () {
      if (!inp.value) return;
      var v = inp.value; inp.value = '';
      if (cur && cur.filled) { for (var i = 0; i < v.length; i++) typeLive(v[i]); } else step(1);
    });
    e._hots.forEach(function (d) {
      var h = d._hot;
      if (h && h.id && map[h.id]) d.addEventListener('click', function (ev) { ev.stopPropagation(); focus(map[h.id]); });
    });
    e.addEventListener('pointerdown', function (ev) {
      var d = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null;
      if (!d || !d._hot || !map[d._hot.id]) blur();
    });
    return { focus: focus, blur: blur };
  };
  VA.toast = function (ctx, r, keep) {
    var e = ctx.el, M = ctx.MOTION, L = ctx.layers && ctx.layers.noToast;
    if (ctx.reverse) { if (L && keep) L.style.opacity = 0; return; }
    var blank = ctx.kit.patch(e, { x: 36, y: 56, w: 320, h: 58 }, { from: { x: 24, y: 84 } });
    var t = ctx.kit.crop(e, { src: 'self', rect: r });
    if (ctx.reduced) { t.remove(); blank.remove(); if (L && keep) L.style.opacity = 0; return; }
    var out = M.replaceOut || 100;
    blank.style.opacity = 0; t.style.opacity = 0;
    ctx.anim(blank, [{ opacity: 0 }, { opacity: 1 }], out, { easing: M.replaceEase }).then(function () { blank.style.opacity = 1; });
    ctx.anim(t, [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], M.popIn, { easing: M.panelEase, delay: out }).then(function () { t.style.opacity = 1; });
    if (keep) { ctx.tl.at(out + M.popIn + 20, function () { if (L) L.style.opacity = 0; t.remove(); blank.remove(); }); return; }
    ctx.tl.at(out + M.popIn + 2400, function (fast) {
      if (fast) { t.remove(); blank.remove(); return; }
      ctx.anim(t, [{ opacity: 1 }, { opacity: 0 }], M.popIn, { easing: M.replaceEase }).then(function () {
        t.remove();
        return ctx.anim(blank, [{ opacity: 1 }, { opacity: 0 }], out, { easing: M.replaceEase });
      }).then(function () { blank.remove(); });
    });
  };
  VA.idleHint = function (ctx, r) {
    if (ctx.reduced) return;
    var e = ctx.el, t = null, done = false;
    function arm() { clearTimeout(t); if (!done) t = setTimeout(fire, 4000); }
    function fire() {
      if (done || !e.isConnected) return;
      done = true;
      var g = box(e, r);
      g.style.borderRadius = (r.w / 2) + 'px'; g.style.background = 'rgba(28,25,23,.08)'; g.style.opacity = 0;
      ctx.anim(g, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], ctx.MOTION.flashRow * 1.5, { easing: 'ease-in-out' }).then(function () { g.remove(); });
    }
    ['pointermove', 'pointerdown', 'wheel', 'keydown'].forEach(function (n) { e.addEventListener(n, arm, { passive: true }); });
    document.addEventListener('keydown', arm);
    var obs = setInterval(function () { if (!e.isConnected) { clearTimeout(t); clearInterval(obs); document.removeEventListener('keydown', arm); } }, 1000);
    arm();
  };
  var PEEK = { x: 354, y: 175, w: 48, h: 258 };
  VA.photoPeek = function (ctx, animate) {
    var e = ctx.el, k = ctx.kit, M = ctx.MOTION;
    var c = k.crop(e, { src: 'img/R2V_03_照片卡邻卡.webp', rect: { x: 0, y: 0, w: 48, h: 258 }, at: { x: PEEK.x, y: PEEK.y }, in: 'form' });
    var t = k.text(e, { x: 186, y: 518, w: 200, h: 16, in: 'form' }, 'New: Photo card 1 →', { size: 12, color: '#7B7054', align: 'right', lineHeight: 16 });
    if (animate && !ctx.reduced) {
      ctx.anim(c, [{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], M.panel, { easing: M.panelEase, delay: M.panel });
      ctx.anim(t, [{ opacity: 0 }, { opacity: 1 }], M.replace, { easing: M.replaceEase, delay: M.panel + 120 });
    }
    return [c, t];
  };

  var S_DEVICE = '第 1 步 · 设备页', S_HOME = '第 2 步 · 名片首页', S_EDIT = '第 3 步 · 编辑',
      S_VOICE = '第 3 步 · 编辑 · 说出来填', S_LOGO = '第 3 步 · 编辑 · Find my logo';
  var H00 = '40000277:65970', H01 = '40000277:66027', H01B = '40000277:66045';
  var EDIT = '40000277:66259', SCROLLED = '40000776:325660', DEVINFO = '40000287:69500';
  var SHARE_CARD = '40000277:66145';
  var PICKER = '40000334:72791';
  var V4 = '40000277:66834';
  var DONE_A = '40000793:542189', LOGO_RESULT = '40000334:72718', LOGO_UP = '40000277:66342';
  var HOUSE = { x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 22 };
  var BACK = { x: 7, y: 64, w: 44, h: 44, kind: 'icon', radius: 22 };
  var NFC_TIP = { text: 'Choose what your code opens', at: 'top', gap: 6 };
  function hot(base, o) { var h = {}, k; for (k in base) h[k] = base[k]; for (k in o) h[k] = o[k]; return h; }
  function house(node) { return hot(HOUSE, { node: node, to: H00, t: 'push', reverse: true, label: '房子 → 设备页' }); }
  function back(node, to, o) { return hot(BACK, hot({ node: node, to: to, t: 'push', reverse: true, label: '返回' }, o || {})); }

  function scr(id, alias, name, group, extra) {
    var s = { id: id, alias: alias, name: name, w: 402, h: 874, img: 'img/' + id.replace(':', '-') + '.jpg', group: group };
    for (var k in (extra || {})) s[k] = extra[k];
    return s;
  }

  var FORM = { id: 'form', x: 0, y: 126, w: 402, h: 748, img: 'img/R2V_03_滚动内容.webp', cx: 0, cy: 126, cw: 402, ch: 1174 };
  var FIND_LOGO_STOPS = [[0, '#5C54B7'], [.418, '#3F3890'], [.793, '#6760C2'], [1, '#5C54B7']];
  VA.FIND_LOGO_STOPS = FIND_LOGO_STOPS;
  var FIND_LOGO_MASK = 'img/R3V_FindMyLogo_字形.webp';
  VA.FIND_LOGO_MASK = FIND_LOGO_MASK;
  var FIELDS03 = [
    { id: 'name', filled: true, box: { x: 16, y: 720, w: 370, h: 48 }, text: { x: 32, y: 735 },
      demo: { src: 'self', rect: { x: 31, y: 733, w: 112, h: 22 }, at: { x: 31, y: 733 }, text: 'Sarah Mitchell', glyph: [33, 139.5], cnt: 20 } },
    { id: 'job', filled: true, box: { x: 16, y: 810, w: 370, h: 48 }, text: { x: 32, y: 825 },
      demo: { src: 'self', rect: { x: 31, y: 823, w: 133, h: 22 }, at: { x: 31, y: 823 }, text: 'Account Director', glyph: [32.5, 161], cnt: 20 } },
    { id: 'co', filled: true, box: { x: 16, y: 900, w: 370, h: 48 }, text: { x: 32, y: 915 },
      demo: { src: 'self', rect: { x: 31, y: 913, w: 67, h: 22 }, at: { x: 31, y: 913 }, text: 'Flowtica', glyph: [33.5, 95], cnt: 20 } },
    { id: 'slo', filled: true, box: { x: 16, y: 990, w: 370, h: 48 }, text: { x: 32, y: 1005 },
      demo: { src: 'self', rect: { x: 31, y: 1003, w: 133, h: 22 }, at: { x: 31, y: 1003 }, text: 'Ideas into reality.', glyph: [33.5, 161], cnt: 20 } },
    { id: 'bio', filled: true, box: { x: 16, y: 1080, w: 370, h: 50 }, text: { x: 32, y: 1096 },
      demo: { src: 'self', rect: { x: 31, y: 1094, w: 223, h: 22 }, at: { x: 31, y: 1094 }, text: 'Account director at Flowtica.', glyph: [32.5, 251], cnt: null } }
  ];
  var FADE_B = { id: 'fadeBottom', x: 0, y: 808, w: 402, h: 66, img: 'img/VA_03_底部渐隐.png' };
  var FADE_T = { id: 'fadeTop', x: 0, y: 126, w: 402, h: 24, img: 'img/VA_03_顶部渐隐.png', hidden: true };
  var SY = 426;
  function topFade(ctx) {
    var g = ctx.el._regions && ctx.el._regions.form, L = ctx.layers && ctx.layers.fadeTop;
    if (!g || !L) return;
    function f() { L.style.opacity = Math.min(1, g.view.scrollTop / 24); }
    g.view.addEventListener('scroll', f, { passive: true }); f();
  }
  function editFn(ctx) {
    topFade(ctx);
    var e = ctx.el, st = ctx.state, k = ctx.kit, M = ctx.MOTION;
    var from = ctx.from && ctx.from.id;
    var fresh = from === DONE_A && !ctx.reverse;
    if (fresh) st.photoCard = true;
    if (st.photoCard) VA.photoPeek(ctx, fresh);
    if (st.photoCard && window.FLOW) {
      var sl = (e._hots || []).filter(function (d) { return d._hot && /滑轮播/.test(d._hot.label || ''); })[0];
      if (sl) {
        sl.setAttribute('aria-label', 'Photo card 1');
        e.addEventListener('click', function (ev) {
          var t = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null;
          if (t !== sl) return;
          ev.stopPropagation(); ev.preventDefault();
          FLOW.go('40000334:73464', { t: 'push' });
        }, true);
      }
    }
    if (from === LOGO_RESULT && ctx.hot && ctx.hot.useLogo) st.logoUsed = true;
    if (st.logoUsed) {
      var row = k.crop(e, { src: LOGO_UP, rect: { x: 16, y: 610, w: 370, h: 52 }, in: 'form' });
      if (from === LOGO_RESULT && !ctx.reverse) ctx.anim(row, [{ opacity: 0 }, { opacity: 1 }], 140, { easing: M.replaceEase });
    } else if (k.gradientText) {
      k.gradientText(e, { x: 250, y: 626, w: 91, h: 20, in: 'form' }, { stops: FIND_LOGO_STOPS, mask: FIND_LOGO_MASK });
    }
    VA.fields(ctx, FIELDS03);
    if (from === DONE_A && !ctx.reverse && !ctx.reduced) {
      [{ x: 16, y: 720, w: 370, h: 48 }, { x: 16, y: 810, w: 370, h: 48 }].forEach(function (r) {
        var g = box(e, { x: r.x, y: r.y, w: r.w, h: r.h }, 'form');
        g.style.cssText += ';box-sizing:border-box;border:1px solid ' + RING + ';border-radius:14px;box-shadow:0 0 0 1px rgba(92,84,183,.12)';
        ctx.anim(g, [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], 900, { easing: 'ease-out' }).then(function () { g.remove(); });
      });
    }
    if (ctx.screen && ctx.screen.id === EDIT) VA.idleHint(ctx, { x: 7, y: 64, w: 44, h: 44 });
  }
  function micAsk(c) {
    var sp = c.outEl._regions && c.outEl._regions.form;
    c.inEl.style.opacity = 0;
    var go = sp && sp.view.scrollTop < SY - 4 ? c.kit.scrollTo(c.outEl, 'form', SY, { ms: c.MOTION.scroll }) : Promise.resolve();
    return go.then(function () {
      var top = c.inEl, p = { x: 51, y: 323, w: 300, h: 228 };
      var back = c.snapshot(top), panel = c.snapshot(top);
      back.style.clipPath = "path(evenodd, 'M0 0H" + W + "V99999H0Z M" + p.x + ' ' + p.y + 'h' + p.w + 'v' + p.h + 'h' + (-p.w) + "Z')";
      panel.style.clipPath = 'inset(' + p.y + 'px ' + (W - p.x - p.w) + 'px ' + (874 - p.y - p.h) + 'px ' + p.x + 'px round 34px)';
      panel.style.transformOrigin = (p.x + p.w / 2) + 'px ' + (p.y + p.h / 2) + 'px';
      top.style.opacity = 0;
      return Promise.all([
        c.anim(back, [{ opacity: 0 }, { opacity: 1 }], c.MOTION.alert),
        c.anim(panel, [{ opacity: 0, transform: 'scale(' + (c.MOTION.alertScale || 1.08) + ')' }, { opacity: 1, transform: 'none' }], c.MOTION.alert)
      ]).then(function () { back.remove(); panel.remove(); top.style.opacity = ''; });
    });
  }
  function formHots(dy, extra) {
    return [
      { node: '40000277:66275', x: 92, y: 546, w: 218, h: 32, in: 'form', kind: 'pill', scale: 1, to: PICKER, t: 'rise', panel: { x: 0, y: 62, w: 402, h: 812 }, label: 'Create from Photo' },
      { node: '40000400:76072', x: 16, y: 610, w: 370, h: 52, in: 'form', kind: 'row', radius: 20, to: '40000772:278324', t: 'rise', panel: { x: 0, y: 349, w: 402, h: 525 }, label: '✦ Find my logo' },
      { node: '40000277:66266', x: 354, y: 175, w: 48, h: 258, in: 'form', kind: 'card', radius: 2, to: '40000277:66286', t: 'custom', fn: carousel, label: '滑轮播（换模板）' },
      { node: '40000277:66279', id: 'name', x: 16, y: 720, w: 370, h: 48, in: 'form', kind: 'field', label: 'Name（点了聚焦，B5-18）' },
      { node: '40000277:66280', id: 'job', x: 16, y: 810, w: 370, h: 48, in: 'form', kind: 'field', label: 'Job Title' },
      { node: '40000277:66281', id: 'co', x: 16, y: 900, w: 370, h: 48, in: 'form', kind: 'field', label: 'Company' },
      { node: '40000277:66282', id: 'slo', x: 16, y: 990, w: 340, h: 48, in: 'form', kind: 'field', label: 'Slogan' },
      { node: '40000776:325825', x: 350, y: 954, w: 48, h: 36, in: 'form', kind: 'icon', radius: 18, press: true, label: 'Slogan 的话筒（只给按下）' },
      { node: '40000776:325826', x: 350, y: 1044, w: 48, h: 36, in: 'form', kind: 'icon', radius: 18, to: '40000772:174284', t: 'custom', fn: micAsk, label: 'Bio 的话筒' },
      { node: '40000277:66283', id: 'bio', x: 16, y: 1080, w: 370, h: 50, in: 'form', kind: 'field', label: 'Bio' }
    ].concat(extra || []);
  }

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'a-device-home-edit',
    screens: [
      scr(H00, '00', '00 设备页 · 已连接', S_DEVICE, { hotspots: [
        { node: '40000291:73424', x: 16, y: 492, w: 370, h: 126, kind: 'row', corners: [20, 20, 0, 0], to: H01, t: 'push', label: 'Contact Card' },
        { node: '40000277:65983', x: 121, y: 436, w: 160, h: 32, kind: 'pill', to: SHARE_CARD, t: 'push', label: 'Share card（D13 甲）' },
        { node: '40000291:73442', x: 16, y: 744, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], to: DEVINFO, t: 'push', label: 'Device Info' },
        { x: 16, y: 618, w: 370, h: 126, kind: 'row', radius: 0, press: true, cursor: 'default', label: 'Custom Wallpaper（只给按下）' },
        { node: 'I40000277:71996;40000046:75728', x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 22, press: true, cursor: 'default', label: '分享（只给按下）' },
        { node: '40000277:65988', x: 141, y: 820, w: 120, h: 44, kind: 'link', press: true, label: 'Unbind Device（只给按下）' }
      ] }),
      scr(DEVINFO, '00 第二层', '00 设备信息 · 已连接', S_DEVICE, { hotspots: [
        back('I40000287:69503;40000046:75725;1042:47798', H00),
        { node: 'I40000287:69515;40000046:75911', x: 16, y: 608, w: 370, h: 52, kind: 'row', radius: 0, to: '40000772:161514', t: 'push', label: 'Firmware Version' },
        { node: 'I40000287:69515;40000046:75901', x: 16, y: 504, w: 370, h: 52, kind: 'row', radius: 0, press: true, cursor: 'default', label: 'Device Name（只给按下）' },
        { node: 'I40000287:69515;40000046:75906', x: 16, y: 556, w: 370, h: 52, kind: 'row', radius: 0, press: true, cursor: 'default', label: 'Serial Number（只给按下）' },
        { node: '40000287:69518', x: 121, y: 824, w: 160, h: 36, kind: 'link', to: '40000772:161302', t: 'alert', panel: { x: 51, y: 334, w: 300, h: 206 }, radius: 34, label: 'Unbind Device' },
        { node: 'I40000287:69503;40000046:75728', x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 22, press: true, cursor: 'default', label: '分享（只给按下）' }
      ] }),
      scr('40000772:161302', '00e', '00e 设备信息 · Unbind 确认', S_DEVICE, { hotspots: [
        { node: 'I40000775:308743;40000764:149591', x: 65, y: 478, w: 132, h: 48, kind: 'button', radius: 24, to: 'back', fallback: DEVINFO, label: 'Cancel' },
        { node: 'I40000775:308743;40000764:149592', x: 205, y: 478, w: 132, h: 48, kind: 'button', radius: 24, press: true, label: 'Unbind（只给按下）' },
        { on: 'key', key: 'Escape', to: 'back', fallback: DEVINFO, label: 'Esc = Cancel' }
      ] }),
      scr('40000772:161514', '00g', '00g 设备信息 · 固件 · 有新版本', S_DEVICE, { hotspots: [
        back('I40000772:161517;40000046:75725;1042:47798', DEVINFO),
        { node: '40000772:161614', x: 16, y: 778, w: 370, h: 52, kind: 'primary', radius: 20, to: '40000775:319726', t: 'swap', seq: true, region: [{ x: 30, y: 612, w: 350, h: 38 }, { x: 130, y: 792, w: 142, h: 26 }], label: 'Update Firmware' }
      ] }),
      scr('40000775:319726', '00h', '00h 设备信息 · 固件 · 更新中', S_DEVICE, { hotspots: [
        back('I40000775:319729;40000046:75725;1042:47798', DEVINFO),
        { on: 'timer', ms: 2500, to: '40000772:161413', t: 'swap', region: { x: 0, y: 510, w: 402, h: 330 }, label: '2.5 秒后更新完' }
      ] }),
      scr('40000772:161413', '00f', '00f 设备信息 · 固件 · 已是最新', S_DEVICE, { hotspots: [
        back('I40000772:161416;40000046:75725;1042:47798', DEVINFO)
      ] }),
      scr('40000277:66006', '00d', '00d 设备页 · 未连接', S_DEVICE),
      scr('40000287:69599', '00 第二层', '00 设备信息 · 未连接', S_DEVICE),
      scr('40000291:73085', '00 第二层', '00 设备信息 · 未连接 · 设备上显示配对码', S_DEVICE),

      scr(H01, '01', '01 名片首页 · 已连接 · 无待同步修改 · 实例版', S_HOME, { hotspots: [
        { node: '40000277:66038', x: 207, y: 589, w: 160, h: 32, kind: 'pill', to: EDIT, t: 'push', label: 'Edit card' },
        { node: '40000277:66037', x: 35, y: 589, w: 160, h: 32, kind: 'pill', to: SHARE_CARD, t: 'push', label: 'Share card' },
        { node: '40000277:66034', x: 59, y: 152, w: 284, h: 383, kind: 'card', radius: 12, to: '40000299:74362', t: 'custom', fn: zoom, label: '点卡面' },
        { node: 'I40000277:66040;40000046:75884', x: 16, y: 653, w: 370, h: 52, kind: 'row', radius: 20, cursor: 'default', fn: function () {}, tab: false, tip: NFC_TIP, tipPhone: true, label: 'NFC Destination（只按下 + 名字提示，D193 甲）' },
        house('I40000792:198731;40000788:198711')
      ] }),
      scr('40000299:74362', '01h', '01h 名片首页 · 点卡面 · 黑底全屏预览', S_HOME, { hotspots: [
        { node: '40000299:74364', x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 22, tone: 'dark', to: 'back', fallback: H01, label: '关闭' },
        { on: 'key', key: 'Escape', to: 'back', fallback: H01, label: 'Esc = 关闭' }
      ] }),
      scr('40000772:168381', '01j', '01j 名片首页 · 对方已打开', S_HOME, { main: 99,
        layers: [{ id: 'noToast', x: 36, y: 56, w: 320, h: 58, img: 'img/VA_01_顶栏无提示.webp' }],
        fn: function (ctx) { VA.toast(ctx, { x: 46, y: 60, w: 310, h: 50 }, false); },
        hotspots: [
          { node: '40000772:168391', x: 35, y: 589, w: 160, h: 32, kind: 'pill', to: SHARE_CARD, t: 'push', label: 'Share card' },
          { node: '40000772:168392', x: 207, y: 589, w: 160, h: 32, kind: 'pill', to: EDIT, t: 'push', label: 'Edit card' },
          { node: 'I40000772:168394;40000046:75884', x: 16, y: 653, w: 370, h: 52, kind: 'row', radius: 20, cursor: 'default', fn: function () {}, tab: false, tip: NFC_TIP, tipPhone: true, label: 'NFC Destination（只按下 + 名字提示，D193 甲）' },
          house('I40000799:421801;40000788:198711')
        ] }),
      scr(H01B, '01b', '01b 名片首页 · 有待同步修改', S_HOME, { main: 45, hotspots: [
        { node: '40000277:66063', x: 16, y: 778, w: 370, h: 52, kind: 'primary', radius: 20, to: '40000277:66064', t: 'swap', seq: true, region: { x: 130, y: 792, w: 142, h: 26 }, main: true, label: 'Update on Verso' },
        { node: '40000277:66056', x: 35, y: 613, w: 160, h: 32, kind: 'pill', to: SHARE_CARD, t: 'push', label: 'Share card' },
        { node: '40000277:66057', x: 207, y: 613, w: 160, h: 32, kind: 'pill', to: EDIT, t: 'push', label: 'Edit card' },
        { node: 'I40000277:66059;40000046:75884', x: 16, y: 677, w: 370, h: 52, kind: 'row', radius: 20, cursor: 'default', fn: function () {}, tab: false, tip: NFC_TIP, tipPhone: true, label: 'NFC Destination（只按下 + 名字提示，D193 甲）' },
        { node: '40000277:66052', x: 59, y: 152, w: 284, h: 383, kind: 'card', radius: 12, to: '40000299:74362', t: 'custom', fn: zoom, label: '点卡面' },
        house('I40000792:198756;40000788:198711')
      ] }),
      scr('40000277:66064', '01c', '01c 名片首页 · Updating…', S_HOME, { main: 46, fn: function (ctx) {
          if (ctx.reverse) return;
          ctx.kit.patch(ctx.el, { x: 146, y: 795, w: 18, h: 18 }, { from: { x: 140, y: 804 } });
          ctx.kit.spinner(ctx.el, { x: 148, y: 797, size: 14, color: '#FCFAF8', type: 'ios' });
        }, hotspots: [
        { on: 'timer', ms: 1400, to: V4, t: 'duo', duo: { step: 'in', screens: ['01c', 'V4', 'V1', '01d'] }, main: true, label: '设备开始刷新（去 V4）' },
        house('I40000792:198781;40000788:198711')
      ] }),
      scr('40000277:66083', '01d', '01d 名片首页 · Updated', S_HOME, { main: 52,
        layers: [{ id: 'noToast', x: 36, y: 56, w: 320, h: 58, img: 'img/VA_01_顶栏无提示.webp' }],
        fn: function (ctx) { VA.toast(ctx, { x: 100, y: 60, w: 202, h: 50 }, false); },
        hotspots: [
          { node: '40000277:66093', x: 35, y: 589, w: 160, h: 32, kind: 'pill', to: SHARE_CARD, t: 'push', main: true, label: 'Share card' },
          { node: '40000277:66094', x: 207, y: 589, w: 160, h: 32, kind: 'pill', to: EDIT, t: 'push', label: 'Edit card' },
          { node: 'I40000277:66096;40000046:75884', x: 16, y: 653, w: 370, h: 52, kind: 'row', radius: 20, cursor: 'default', fn: function () {}, tab: false, tip: NFC_TIP, tipPhone: true, label: 'NFC Destination（只按下 + 名字提示，D193 甲）' },
          house('I40000792:198806;40000788:198711')
        ] }),
      scr('40000277:66102', '01e', '01e 名片首页 · 更新失败', S_HOME),
      scr('40000277:66122', '01f', '01f 名片首页 · 已绑定未连接', S_HOME),
      scr('40000299:74400', '01g', '01g 名片首页 · 首次使用提示', S_HOME),
      scr('40000277:67281', '01i', '01i 名片首页 · Logo 模板缺 Logo · Update 置灰', S_HOME),
      scr('40000772:168468', '01k', '01k 名片首页 · 手机没网', S_HOME),

      scr(EDIT, '03', '03 编辑页 · 默认', S_EDIT, { main: 44.5, img: 'img/VA_03_固定底.webp', regions: [FORM], layers: [FADE_T, FADE_B], fn: editFn,
        hotspots: formHots(0, [
          back('I40000277:66260;40000046:75718;1042:47798', H01B, { main: true, label: '返回 → 01b 有待同步修改' }),
          { on: 'key', key: 'Escape', to: H01B, t: 'push', reverse: true, label: 'Esc = 返回' }
        ]) }),
      scr('40000277:66286', '03b', '03b 编辑页 · 滑到横版模板', S_EDIT, { hotspots: [
        { node: '40000277:66291', x: 0, y: 175, w: 48, h: 258, kind: 'card', radius: 2, to: 'back', fallback: EDIT, t: 'custom', fn: carousel, label: '滑回去' },
        { node: 'I40000277:66302;40000046:75821', x: 92, y: 546, w: 218, h: 32, kind: 'pill', to: PICKER, t: 'rise', panel: { x: 0, y: 62, w: 402, h: 812 }, label: 'Create from Photo' },
        back('I40000277:66287;40000046:75718;1042:47798', H01B, { label: '返回 → 01b（改过了）' })
      ] }),
      scr('40000277:66313', '03c', '03c 编辑页 · Logo 空态 + ✦ Find my logo', S_EDIT),
      scr(LOGO_UP, '03d', '03d 编辑页 · Logo 已上传', S_EDIT),
      scr('40000277:66370', '03e', '03e 编辑页 · Name 为空', S_EDIT),
      scr('40000277:66397', '03f', '03f 编辑页 · Slogan 超 20 字 + ✦ Fit to 21', S_EDIT),
      scr('40000277:66428', '03g', '03g 编辑页 · 字段聚焦（键盘）', S_EDIT),
      scr('40000277:67300', '03h', '03h 编辑页 · Logo 上传失败', S_EDIT),

      scr(SCROLLED, '03-scrolled', '03 编辑页 · 滚到 Slogan 和 Bio · 带话筒入口', S_VOICE, { img: 'img/VA_03scr_固定底.webp',
        regions: [hot(FORM, { scroll: SY })], layers: [hot(FADE_T, { hidden: false }), FADE_B], fn: editFn, autoScroll: false,
        hotspots: formHots(0, [
          back('I40000776:325661;40000046:75718;1042:47798', H01B, { label: '返回 → 01b（改过了）' })
        ]) }),
      scr('40000772:174284', '03i', '03i 编辑页 · 说出来填 · 系统问能不能用麦克风', S_VOICE, { hotspots: [
        { node: 'I40000772:181790;40000764:149592', x: 205, y: 489, w: 132, h: 48, kind: 'button', radius: 24, to: '40000770:160383', t: 'fade', label: 'Allow' },
        { node: 'I40000772:181790;40000764:149591', x: 65, y: 489, w: 132, h: 48, kind: 'button', radius: 24, to: 'back', fallback: SCROLLED, label: 'Don’t Allow' },
        { on: 'key', key: 'Escape', to: 'back', fallback: SCROLLED, label: 'Esc = Don’t Allow' }
      ] }),
      scr('40000770:160383', '03j', '03j 编辑页 · 说出来填 · 聆听中 · 试点 1213', S_VOICE, { fn: listening, hotspots: [
        { node: '40000770:160556', x: 16, y: 758, w: 188, h: 28, kind: 'chip', to: '40000772:174461', t: 'custom', fn: voiceDone, label: 'Listening · Tap to finish' },
        { node: '40000770:160568', x: 350, y: 618, w: 48, h: 36, kind: 'icon', radius: 18, to: '40000772:174461', t: 'custom', fn: voiceDone, label: '再点话筒结束' },
        back('I40000770:160412;40000046:75718;1042:47798', H01B, { label: '返回 → 01b（改过了）' })
      ] }),
      scr('40000772:174461', '03k', '03k 编辑页 · 说出来填 · 已填，可撤销', S_VOICE, { hotspots: [
        { node: '40000772:174634', x: 291, y: 734, w: 95, h: 32, kind: 'pill', to: SCROLLED, t: 'swap', region: { x: 14, y: 648, w: 376, h: 122 }, label: 'Undo' },
        { node: '40000772:174491', x: 350, y: 618, w: 48, h: 36, kind: 'icon', radius: 18, to: '40000772:174284', t: 'alert', panel: { x: 51, y: 323, w: 300, h: 228 }, radius: 34, label: 'Bio 的话筒（再说一次）' },
        back('I40000772:174495;40000046:75718;1042:47798', H01B, { label: '返回 → 01b（改过了）' })
      ] }),

      scr('40000772:278324', '04c', '04c ✦ Find my logo · 加载中', S_LOGO, { hotspots: [
        { node: '40000772:278358', x: 342, y: 369, w: 44, h: 44, kind: 'icon', radius: 22, to: 'back', fallback: EDIT, label: '关闭' },
        { on: 'key', key: 'Escape', to: 'back', fallback: EDIT, label: 'Esc = 关闭' },
        { on: 'timer', ms: 1800, to: LOGO_RESULT, t: 'swap', region: { x: 0, y: 170, w: 402, h: 670 }, label: '1.8 秒后出结果' }
      ] }),
      scr(LOGO_RESULT, '04b', '04b ✦ Find my logo 结果', S_LOGO, { hotspots: [
        { node: '40000334:72752', x: 342, y: 368, w: 44, h: 44, kind: 'icon', radius: 22, to: EDIT, t: 'custom', fn: sheetDown({ x: 0, y: 348, w: 402, h: 526 }), label: '关闭' },
        { on: 'key', key: 'Escape', to: EDIT, t: 'custom', fn: sheetDown({ x: 0, y: 348, w: 402, h: 526 }), label: 'Esc = 关闭' },
        { node: '40000334:72790', x: 16, y: 778, w: 370, h: 52, kind: 'primary', radius: 20, to: EDIT, t: 'custom', useLogo: true, fn: sheetDown({ x: 0, y: 348, w: 402, h: 526 }), label: 'Use this logo' },
        { node: '40000334:72770', x: 16, y: 546, w: 370, h: 80, kind: 'row', radius: 18, press: true, label: 'Wordmark（只给按下）' },
        { node: '40000334:72780', x: 16, y: 634, w: 370, h: 80, kind: 'row', radius: 18, press: true, label: 'Favicon（只给按下）' },
        { node: '40000334:72789', x: 118, y: 730, w: 167, h: 32, kind: 'pill', press: true, label: 'Upload my own（只给按下）' }
      ] }),
      scr('40000772:278587', '04d', '04d ✦ Find my logo · 没找到', S_LOGO),
      scr('40000336:84199', '04', '04 Logo 预览 · 黑底 · ⋯ 菜单收起', S_LOGO),
      scr('40000336:84307', '04', '04 Logo 预览 · 黑底 · ⋯ 菜单展开', S_LOGO)
    ]
  });

  var SAID = [
    { x: 255, y: 669, w: 80, h: 22, t: ' And, um, I', from: { x: 254, y: 680 } },
    { x: 32, y: 691, w: 307, h: 22, t: 'help teams turn their conversations' },
    { x: 32, y: 713, w: 75, h: 22, t: 'into decision' }
  ];
  function listening(ctx) {
    var e = ctx.el, k = ctx.kit;
    if (!ctx.reduced) {
      var g = VA.box(e, { x: 362, y: 624, w: 24, h: 24 });
      g.style.borderRadius = '12px'; g.style.background = 'rgba(92,84,183,.22)';
      g.animate([{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 1600, iterations: Infinity, easing: 'cubic-bezier(.23,1,.32,1)' });
    }
    if (ctx.reverse) return;
    k.type(e, { lines: SAID.map(function (l) { return { x: l.x, y: l.y, w: l.w, h: l.h, from: l.from }; }), text: SAID.map(function (l) { return l.t; }),
      cps: 14, jitter: 0.35, delay: 280, caret: { color: ACCENT, h: 20 } });
  }
  function voiceDone(c) {
    var M = c.MOTION, k = c.kit;
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M.replace);
    var reg = { x: 0, y: 610, w: 402, h: 190 };
    var chips = [{ x: 14, y: 734, w: 148, h: 32 }, { x: 289, y: 732, w: 99, h: 36 }];
    var hide = chips.map(function (r) { return k.patch(c.inEl, r, { from: { x: 8, y: r.y + r.h / 2 } }); });
    var top = c.snapshot(c.outEl);
    top.style.clipPath = 'inset(' + reg.y + 'px 0px ' + (874 - reg.y - reg.h) + 'px 0px)';
    c.outEl.style.opacity = 0;
    return c.anim(top, [{ opacity: 1 }, { opacity: 0 }], M.replace, { easing: M.replaceEase }).then(function () {
      top.remove();
      var ups = chips.map(function (r) { return k.crop(c.inEl, { src: 'self', rect: r }); });
      return Promise.all(ups.map(function (u, i) {
        return c.anim(u, [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 180, { easing: M.listEase, delay: i * M.listGap });
      })).then(function () { ups.forEach(function (u) { u.remove(); }); hide.forEach(function (h) { h.remove(); }); });
    });
  }
})();
