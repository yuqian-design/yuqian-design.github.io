(function () {
  var VW = 402, VH = 874;
  var DEV = {
    '40000277:66834': [600, 810], '40000277:66822': [600, 810], '40000277:66826': [600, 810], '40000277:66830': [600, 810],
    '40000772:192413': [600, 810], '40000277:66838': [1366, 874], '40000277:66862': [1366, 874], '40000277:67127': [1200, 700]
  };
  function fit(id) { var d = DEV[id], k = VW / d[0]; return { k: k, top: (VH - d[1] * k) / 2 }; }
  function dev(id, f) { var m = fit(id); return { x: +(f.x * m.k).toFixed(1), y: +(f.y * m.k + m.top).toFixed(1), w: +(f.w * m.k).toFixed(1), h: +(f.h * m.k).toFixed(1) }; }
  function hs(id, o) { var r = dev(id, o.f); for (var k in r) o[k] = r[k]; return o; }

  function applyFit(node) {
    if (!node || !node.classList || !node.classList.contains('fl-screen')) return;
    var id = node.dataset.id; if (!DEV[id] || node._devFit) return;
    var base = node.querySelector('img.fl-base'); if (!base) return;
    node._devFit = 1;
    node.style.background = '#EDEAE6';
    base.style.transform = 'translateY(' + fit(id).top + 'px)';
  }
  if (window.MutationObserver) {
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { applyFit(n); if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('.fl-screen'), applyFit); }); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  function M(k, d) { var m = window.FLOW && FLOW.MOTION; return m && m[k] != null ? m[k] : d; }
  function reducedNow() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function content(e) { return e.querySelector('.fl-content') || e; }
  function hotEl(e, name) { return (e._hots || []).filter(function (d) { return d._hot && d._hot.vb === name; })[0] || null; }
  function onTap(e, name, fn) {
    var d = hotEl(e, name); if (!d) return;
    d.addEventListener('click', fn);
  }
  function px(n, r) { n.style.left = r.x + 'px'; n.style.top = r.y + 'px'; n.style.width = r.w + 'px'; n.style.height = r.h + 'px'; }
  function div(parent, cls, r) { var d = document.createElement('div'); d.className = 'fl-kit ' + (cls || ''); if (r) px(d, r); parent.appendChild(d); return d; }

  var VF_CAM = { x: 16, y: 170, w: 370, h: 460 };
  var VF_FLASH = { x: 16, y: 178, w: 370, h: 448 };
  var CARD_CONFIRM = { x: 41, y: 340, w: 320, h: 213 };
  function shutter(c) {
    if (c.reverse || c.ms) return c.anim(c.reverse ? c.outEl : c.inEl, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], c.ms || M('fade', 240));
    var out = c.outEl, inn = c.inEl, st = c.stage;
    var isFlash = out.dataset.id === '40000334:73446';
    var vf = isFlash ? VF_FLASH : VF_CAM;
    var card0 = isFlash ? { x: 46, y: 294, w: 318, h: 216 } : { x: 46, y: 293, w: 318, h: 216 };
    inn.style.opacity = 0;
    var blk = div(content(out), '', vf); blk.style.background = '#000'; blk.style.borderRadius = '24px'; blk.style.opacity = 0; blk.style.zIndex = 20;
    var live = out._vbCard;
    var sr = st.getBoundingClientRect(), k = sr.width / VW, A = card0;
    if (live) { var r = live.card.getBoundingClientRect(); A = { x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, w: r.width / k, h: r.height / k }; live.stop(); }
    return c.anim(blk, [{ opacity: 0 }, { opacity: .7, offset: .5 }, { opacity: 0 }], 120, { easing: 'linear' }).then(function () {
      var fly = document.createElement('div'); fly.className = 'fl-flyer fl-clone'; px(fly, A); fly.style.overflow = 'hidden'; fly.style.borderRadius = '8px'; fly.style.zIndex = 50;
      var im = document.createElement('img'); im.src = 'img/40000770-160587.webp'; im.alt = ''; im.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%';
      fly.appendChild(im); st.appendChild(fly);
      var hide = c.kit.cover(inn, { x: 39, y: 338, w: 324, h: 217 }, '#EDEAE6', { radius: 6 });
      var B = CARD_CONFIRM;
      var tr = 'translate(' + (B.x - A.x) + 'px,' + (B.y - A.y) + 'px) scale(' + (B.w / A.w) + ',' + (B.h / A.h) + ')';
      fly.style.transformOrigin = '0 0';
      var blk2 = div(st, 'fl-clone', { x: 0, y: 54, w: VW, h: VH - 54 }); blk2.style.background = '#000'; blk2.style.zIndex = 49; blk2.style.opacity = 0;
      var ez2 = { easing: M('replaceEase', 'ease') };
      return Promise.all([
        c.anim(blk2, [{ opacity: 0 }, { opacity: 1 }], M('replaceOut', 100), ez2).then(function () {
          blk2.style.opacity = 1; out.style.opacity = 0; inn.style.opacity = 1;
          return c.anim(blk2, [{ opacity: 1 }, { opacity: 0 }], M('replaceIn', 160), ez2);
        }).then(function () { blk2.remove(); }),
        c.anim(fly, [{ transform: 'rotate(-1.9deg)' }, { transform: tr + ' rotate(0deg)' }], M('morph', 320), { easing: M('panelEase', 'ease') })
      ]).then(function () {
        hide.remove();
        return c.anim(fly, [{ opacity: 1 }, { opacity: 0 }], M('replaceOut', 100));
      }).then(function () { fly.remove(); blk.remove(); });
    });
  }
  function viaBlack(c) {
    var k = div(c.stage, 'fl-clone', { x: 0, y: 0, w: VW, h: VH }); k.style.background = '#000'; k.style.zIndex = 60; k.style.opacity = 0;
    var ez = { easing: M('replaceEase', 'ease') };
    c.inEl.style.opacity = 0;
    return c.anim(k, [{ opacity: 0 }, { opacity: 1 }], M('swapOut', 100), ez).then(function () {
      k.style.opacity = 1; c.outEl.style.opacity = 0; c.inEl.style.opacity = '';
      return c.anim(k, [{ opacity: 1 }, { opacity: 0 }], M('swapIn', 160), ez);
    }).then(function () { k.remove(); });
  }
  var VIA_BLACK = { t: 'custom', fn: viaBlack };
  function darkThenIn(c) {
    if (c.reverse) return c.anim(c.outEl, [{ opacity: 1 }, { opacity: 0 }], M('fade', 240));
    var host = c.inEl.firstChild;
    var cs = [].concat((c.to.stagger && c.to.stagger.cover) || []).map(function (r) {
      var d = document.createElement('div'); d.className = 'fl-cover'; px(d, r); d.style.background = r.color || '#fff'; host.appendChild(d); return d;
    });
    var k = div(c.stage, 'fl-clone', { x: 0, y: 0, w: VW, h: VH }); k.style.background = '#010101'; k.style.zIndex = 60; k.style.opacity = 0;
    var ez = { easing: M('replaceEase', 'ease') };
    c.inEl.style.opacity = 0;
    return c.anim(k, [{ opacity: 0 }, { opacity: 1 }], 120, ez).then(function () {
      k.style.opacity = 1; c.outEl.style.opacity = 0; c.inEl.style.opacity = '';
      return c.anim(k, [{ opacity: 1 }, { opacity: 0 }], M('replace', 200), ez);
    }).then(function () { k.remove(); cs.forEach(function (d) { d.remove(); }); });
  }
  function shellHold(c) { return c.shellHold ? c.shellHold() : function () {}; }
  function handoffRun(c, release) {
    var MO = c.MOTION, out = c.outEl, inn = c.inEl;
    var shell = c.stage.closest ? c.stage.closest('.fl-shell') : null;
    var back = c.reverse || c.hot.dir === 'left';
    if (!shell) {
      inn.style.opacity = 0;
      return c.anim(out, [{ opacity: 1 }, { opacity: 0 }], MO.handoffOut, { easing: MO.replaceEase }).then(function () {
        out.style.opacity = 0; release(); inn.style.opacity = '';
        return c.anim(inn, [{ opacity: 0 }, { opacity: 1 }], MO.handoffIn, { easing: MO.panelEase });
      });
    }
    inn.style.opacity = 0;
    var ghost = shell.cloneNode(true);
    ghost.classList.add('fl-clone'); ghost.style.pointerEvents = 'none';
    shell.parentNode.insertBefore(ghost, shell.nextSibling);
    var cs = getComputedStyle(shell);
    if (cs.position === 'static') ghost.style.position = 'relative';
    ghost.style.marginTop = (-shell.offsetHeight) + 'px';
    var dx = shell.offsetWidth + 40, sOut = back ? dx : -dx, sIn = back ? -dx : dx;
    out.style.opacity = 0; release(); inn.style.opacity = '';
    var dur = MO.handoffOut + MO.handoffIn, ez = MO.panelEase;
    return Promise.all([
      c.anim(ghost, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(' + sOut + 'px)', opacity: 0 }], dur, { easing: ez }),
      c.anim(shell, [{ transform: 'translateX(' + sIn + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], dur, { easing: ez })
    ]).then(function () { ghost.remove(); shell.style.transform = ''; shell.style.opacity = ''; });
  }
  function phoneHandoff(c) { return handoffRun(c, shellHold(c)); }
  var SAVE_BTN = { x: 16, y: 322, w: 370, h: 52 };
  function savedThenHandoff(c) {
    if (c.reverse) return phoneHandoff(c);
    var release = shellHold(c), K = c.kit, out = c.outEl;
    c.inEl.style.opacity = 0;
    var bg = K.patch(out, { x: 120, y: 334, w: 162, h: 28 }, { from: { x: 110, y: 348 } });
    var tx = K.text(out, { x: SAVE_BTN.x, y: 337, w: SAVE_BTN.w, h: 22 }, '✓ Saved', { size: 16, weight: 600, color: '#FCFAF8', align: 'center' });
    var ms = M('replace', 200), ez = { easing: M('replaceEase', 'ease') };
    return Promise.all([c.anim(bg, [{ opacity: 0 }, { opacity: 1 }], ms, ez), c.anim(tx, [{ opacity: 0 }, { opacity: 1 }], ms, ez)]).then(function () {
      bg.style.opacity = 1; tx.style.opacity = 1;
      return new Promise(function (r) { setTimeout(r, 600); });
    }).then(function () { return handoffRun(c, release); });
  }
  function inkFlip(c) {
    var top = c.reverse ? c.outEl : c.inEl;
    var s = dev(top.dataset.id, { x: 62, y: 58, w: 438, h: 656 });
    top.style.clipPath = 'inset(' + s.y + 'px ' + (VW - s.x - s.w) + 'px ' + (VH - s.y - s.h) + 'px ' + s.x + 'px)';
    return c.anim(top, [
      { opacity: 1, filter: 'invert(1)' }, { opacity: 1, filter: 'invert(1)', offset: 0.33 },
      { opacity: 1, filter: 'brightness(4)', offset: 0.34 }, { opacity: 1, filter: 'brightness(4)', offset: 0.66 },
      { opacity: 1, filter: 'none', offset: 0.67 }, { opacity: 1, filter: 'none' }
    ], 360, { direction: c.reverse ? 'reverse' : 'normal' });
  }
  var FIELDS_05C = [246, 336, 426, 516];
  function undoClear(c, bioR) {
    if (c.reverse || c.ms) return c.anim(c.reverse ? c.outEl : c.inEl, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], c.ms || M('fade', 240));
    var out = c.outEl, inn = c.inEl, K = c.kit, jobs = [];
    inn.style.opacity = 0;
    var gap = M('listGap', 50);
    FIELDS_05C.forEach(function (L, i) {
      var v = K.cover(out, { x: 30, y: L + 37, w: 300, h: 26 }, '#FFFFFF'), n = K.cover(out, { x: 326, y: L + 38, w: 46, h: 22 }, '#FFFFFF');
      var z = K.text(out, { x: 300, y: L + 41, w: 69, h: 18 }, '0/20', { size: 13, color: 'rgba(123,112,84,.7)', align: 'right' });
      [v, n, z].forEach(function (x) { x.style.opacity = 0; });
      jobs.push(c.anim(v, [{ opacity: 0 }, { opacity: 1 }], 120, { delay: i * gap }));
      jobs.push(c.anim(n, [{ opacity: 0 }, { opacity: 1 }], 1, { delay: i * gap + 60 }));
      jobs.push(c.anim(z, [{ opacity: 0 }, { opacity: 1 }], 1, { delay: i * gap + 60 }));
    });
    var bio = K.cover(out, bioR || { x: 30, y: 644, w: 342, h: 48 }, '#FFFFFF'); bio.style.opacity = 0;
    jobs.push(c.anim(bio, [{ opacity: 0 }, { opacity: 1 }], 120, { delay: 4 * gap }));
    return Promise.all(jobs).then(function () {
      return c.anim(inn, [{ opacity: 0 }, { opacity: 1 }], M('fade', 240));
    });
  }

  window.VB_KIT = { undoClear: undoClear };

  var HEAD = { y0: 54, y1: 230 };
  function readCard(c) {
    var out = c.outEl, inn = c.inEl, st = c.stage, MO = c.MOTION;
    if (c.reverse || c.ms) return c.anim(c.reverse ? out : inn, [{ opacity: c.reverse ? 1 : 0 }, { opacity: c.reverse ? 0 : 1 }], c.ms || MO.fade);
    var ez = { easing: MO.replaceEase };
    inn.style.clipPath = 'polygon(0 0, 402px 0, 402px ' + HEAD.y0 + 'px, 0 ' + HEAD.y0 + 'px, 0 ' + HEAD.y1 + 'px, 402px ' + HEAD.y1 + 'px, 402px 874px, 0 874px)';
    var veil = div(st, 'fl-clone', { x: 0, y: HEAD.y0, w: VW, h: HEAD.y1 - HEAD.y0 }); veil.style.zIndex = 45; veil.style.opacity = 0;
    veil.style.background = '#010101';
    var head = c.snapshot(inn); head.style.clipPath = 'inset(' + HEAD.y0 + 'px 0px ' + (874 - HEAD.y1) + 'px 0px)'; head.style.zIndex = 46; head.style.opacity = 0;
    var jobs = [
      c.anim(inn, [{ opacity: 0 }, { opacity: 1 }], MO.morph, ez),
      c.anim(veil, [{ opacity: 0 }, { opacity: 1 }], MO.replaceOut, ez).then(function () {
        veil.style.opacity = 1;
        return c.anim(head, [{ opacity: 0 }, { opacity: 1 }], MO.replaceIn, ez);
      }).then(function () { head.style.opacity = 1; })
    ];
    var a = out._layers && out._layers.card, b = inn._layers && inn._layers.card;
    var fa = null, fb = null, covA = null, covB = null;
    if (a && b) {
      var sr = st.getBoundingClientRect(), k = sr.width / VW;
      var box = function (r) { return { x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, w: r.width / k, h: r.height / k }; };
      var A = box(a.getBoundingClientRect()), B = box(b.getBoundingClientRect());
      fa = a.cloneNode(true); fb = b.cloneNode(true);
      [fa, fb].forEach(function (f) { f.className = 'fl-flyer fl-clone'; px(f, A); f.style.opacity = 1; f.style.visibility = 'visible'; f.style.display = 'block'; st.appendChild(f); });
      var tr = 'translate(' + (B.x - A.x) + 'px,' + (B.y - A.y) + 'px) scale(' + (B.w / A.w) + ',' + (B.h / A.h) + ')';
      var pad = 6;
      covA = div(content(out), 'fl-cover fl-clone', { x: A.x - pad, y: A.y - pad, w: A.w + 2 * pad, h: A.h + 2 * pad }); covA.style.background = '#EDEAE5'; covA.style.zIndex = 40;
      covB = div(content(inn), 'fl-cover fl-clone', { x: B.x - 2, y: B.y - 2, w: B.w + 4, h: B.h + 4 }); covB.style.background = '#010101'; covB.style.zIndex = 40;
      var covH = div(content(head), 'fl-cover fl-clone', { x: B.x - 2, y: B.y - 2, w: B.w + 4, h: B.h + 4 }); covH.style.background = '#010101'; covH.style.zIndex = 40;
      fa.style.opacity = 0;
      jobs.push(c.anim(fb, [{ transform: 'none', opacity: 1 }, { transform: tr, opacity: 1 }], MO.morph));
    }
    return Promise.all(jobs).then(function () {
      inn.style.clipPath = ''; veil.remove(); head.remove();
      if (fa) fa.remove(); if (fb) fb.remove();
      if (covA) covA.remove(); if (covB) covB.remove();
    });
  }

  var ONLY_TIP = 'That’s not your card. Pick the one with your name.';
  var TIP_Y = 459;
  var SARAH_CHECK = { x: 352, y: 322, w: 32, h: 32 };
  function v195() { try { return new URLSearchParams(location.search).get('v195') === 'b' ? 'b' : 'c'; } catch (x) { return 'c'; } }
  function onlyTip(e, d, ms) {
    var h = d._hot, host = content(e);
    [].forEach.call(host.querySelectorAll('.fl-only-tip'), function (n) { n.remove(); });
    var t = document.createElement('div');
    t.className = 'fl-tip fl-tip-dark fl-only-tip'; t.textContent = ONLY_TIP;
    t.style.cssText += ';position:absolute;z-index:90;pointer-events:none;white-space:nowrap;opacity:0';
    host.appendChild(t);
    var w = t.offsetWidth;
    t.style.left = Math.round((402 - w) / 2) + 'px'; t.style.top = TIP_Y + 'px';
    t.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: M('popIn', 200), easing: 'ease-out', fill: 'forwards' });
    if (ms) setTimeout(function () { if (t.isConnected) t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M('popOut', 110), fill: 'forwards' }).finished.then(function () { t.remove(); }, function () {}); }, ms);
    return t;
  }
  function pickerOnly(picked) {
    return function (ctx) {
      var e = ctx.el, K = ctx.kit, mode = v195();
      var others = (e._hots || []).filter(function (d) { return d._hot && d._hot.vb === 'other'; });
      function flash() {
        var ck = K.crop(e, { src: picked ? 'self' : '40000334:72846', rect: SARAH_CHECK, clip: 16 });
        ck.style.zIndex = 31; ck.style.transformOrigin = '50% 50%';
        ck.animate(picked ? [{ transform: 'none' }, { transform: 'scale(1.25)', offset: .4 }, { transform: 'none' }]
          : [{ opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: ctx.reduced ? 1 : 600, easing: 'ease-in-out' })
          .finished.then(function () { ck.remove(); }, function () { ck.remove(); });
      }
      if (mode === 'c') {
        others.forEach(function (d) {
          var h = d._hot;
          var tip = null;
          d.addEventListener('pointerenter', function () { tip = onlyTip(e, d, 0); });
          d.addEventListener('pointerleave', function () { if (tip && tip.isConnected) tip.remove(); tip = null; });
          d.addEventListener('click', function () { if (!tip || !tip.isConnected) tip = onlyTip(e, d, 1600); });
        });
      } else {
        var vl = e.querySelector('[data-layer="veil"]'); if (vl) vl.style.display = 'none';
        others.forEach(function (d) { d.addEventListener('click', function () { onlyTip(e, d, 1600); flash(); }); });
      }
    };
  }

  var WALLET_BTN = { x: 16, y: 778, w: 370, h: 52 };
  function shareCard(ctx) {
    copyLink(ctx);
    var e = ctx.el, st = ctx.state;
    if (!st.walletAdded) return;
    var b = ctx.kit.crop(e, { src: 'img/40000817-422239.webp', rect: WALLET_BTN });
    var from = ctx.from && ctx.from.id;
    if (from === '40000277:67078' && !ctx.reverse && !ctx.reduced) {
      b.style.opacity = 0;
      ctx.anim(b, [{ opacity: 0 }, { opacity: 1 }], M('replace', 200), { easing: M('replaceEase', 'ease'), delay: M('panel', 320) }).then(function () { b.style.opacity = ''; });
    }
    var d = (e._hots || []).filter(function (x) { return x._hot && x._hot.vb === 'wallet'; })[0];
    if (!d) return;
    d.setAttribute('aria-label', 'View in Wallet'); d.dataset.label = 'View in Wallet（只按下 + 名字提示）';
    e.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null;
      if (t !== d) return;
      ev.stopPropagation(); ev.preventDefault();
      var tip = document.createElement('div'); tip.className = 'fl-tip fl-tip-dark fl-only-tip'; tip.textContent = 'Opens Apple Wallet';
      tip.style.cssText += ';position:absolute;z-index:90;pointer-events:none;white-space:nowrap';
      content(e).appendChild(tip);
      tip.style.left = (201 - tip.offsetWidth / 2) + 'px'; tip.style.top = (WALLET_BTN.y - tip.offsetHeight - 8) + 'px';
      tip.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: M('popIn', 200), easing: 'ease-out' });
      setTimeout(function () { if (tip.isConnected) tip.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M('popOut', 110), fill: 'forwards' }).finished.then(function () { tip.remove(); }, function () {}); }, 1600);
    }, true);
  }

  function camLive(card, vf, quad) {
    return function (ctx) {
      var e = ctx.el;
      var box = div(content(e), '', vf); box.style.overflow = 'hidden'; box.style.borderRadius = '24px';
      var hint = e.querySelector('[data-layer="hint"]');
      if (hint) content(e).insertBefore(hint, box.nextSibling);
      var layer = div(box, '', { x: 0, y: 0, w: vf.w, h: vf.h }); layer.style.transformOrigin = '50% 50%';
      var im = document.createElement('img'); im.alt = ''; im.src = e.dataset && ctx.screen && ctx.screen.img ? ctx.screen.img : '';
      im.style.cssText = 'position:absolute;left:' + (-vf.x) + 'px;top:' + (-vf.y) + 'px;width:402px;height:874px;max-width:none';
      layer.appendChild(im);
      var cd = div(layer, '', { x: card.x - vf.x, y: card.y - vf.y, w: card.w, h: card.h });
      var ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg');
      sv.setAttribute('width', vf.w); sv.setAttribute('height', vf.h); sv.style.cssText = 'position:absolute;left:0;top:0;opacity:0;overflow:visible';
      var pg = document.createElementNS(ns, 'polygon');
      pg.setAttribute('points', quad.map(function (p) { return (p[0] - vf.x) + ',' + (p[1] - vf.y); }).join(' '));
      pg.setAttribute('fill', 'none'); pg.setAttribute('stroke', '#5C54B7'); pg.setAttribute('stroke-width', '2'); pg.setAttribute('stroke-linejoin', 'round');
      sv.appendChild(pg); layer.appendChild(sv);
      var a = null;
      if (!ctx.reduced && !reducedNow()) {
        a = layer.animate([
          { transform: 'none' },
          { transform: 'scale(1.02)', offset: .08 },
          { transform: 'translate(1px,-0.7px) rotate(.12deg) scale(1.02)', offset: .25 },
          { transform: 'translate(-0.5px,1.2px) rotate(-.15deg) scale(1.02)', offset: .45 },
          { transform: 'translate(-1.2px,-0.3px) rotate(.06deg) scale(1.02)', offset: .65 },
          { transform: 'translate(0.7px,0.9px) rotate(-.12deg) scale(1.02)', offset: .85 },
          { transform: 'scale(1.02)' }
        ], { duration: 5200, iterations: 1, easing: 'ease-in-out', delay: 500, fill: 'forwards' });
        a.finished.then(function () {
          if (!e.isConnected) return;
          a = layer.animate([
            { transform: 'scale(1.02)' },
            { transform: 'translate(1px,-0.7px) rotate(.12deg) scale(1.02)', offset: .2 },
            { transform: 'translate(-0.5px,1.2px) rotate(-.15deg) scale(1.02)', offset: .42 },
            { transform: 'translate(-1.2px,-0.3px) rotate(.06deg) scale(1.02)', offset: .63 },
            { transform: 'translate(0.7px,0.9px) rotate(-.12deg) scale(1.02)', offset: .84 },
            { transform: 'scale(1.02)' }
          ], { duration: 5200, iterations: Infinity, easing: 'ease-in-out' });
        }, function () {});
      }
      var t = setTimeout(function () { sv.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }); }, ctx.reduced ? 0 : 900);
      e._vbCard = { card: cd, stop: function () { clearTimeout(t); if (a) a.pause(); } };
    };
  }
  var QUAD_CAM = [[46, 300], [347, 290], [366, 502], [43, 514]];
  var QUAD_FLASH = [[46, 301], [347, 291], [366, 503], [43, 515]];
  function flashToggle(ctx, at, vf) {
    var e = ctx.el, K = ctx.kit;
    var d = hotEl(e, 'flash'); if (!d) return;
    var on = K.crop(e, { src: '40000334:73446', rect: { x: 16, y: 650, w: 112, h: 32 }, at: at, clip: 16 });
    content(e).insertBefore(on, d);
    on.style.opacity = 0;
    var lit = K.cover(e, vf, '#FFFFFF', { radius: 24 }); lit.style.opacity = 0; lit.style.mixBlendMode = 'soft-light';
    content(e).insertBefore(lit, d);
    var st = false;
    d.addEventListener('click', function () {
      st = !st;
      var ms = ctx.reduced ? 0 : M('replace', 200);
      on.animate([{ opacity: st ? 0 : 1 }, { opacity: st ? 1 : 0 }], { duration: ms, easing: M('replaceEase', 'ease'), fill: 'forwards' });
      lit.animate([{ opacity: st ? 0 : .35 }, { opacity: st ? .35 : 0 }], { duration: ms, fill: 'forwards' });
      if (d._hot) d.setAttribute('aria-label', st ? 'Flash on' : 'Flash off');
    });
  }
  function autoCut(ctx) {
    var e = ctx.el, K = ctx.kit;
    var d = hotEl(e, 'autocut'); if (!d) return;
    var pv = K.crop(e, { src: '40000772:277361', rect: { x: 16, y: 241, w: 370, h: 411 }, clip: 24 });
    var pill = K.crop(e, { src: '40000772:277361', rect: { x: 16, y: 674, w: 176, h: 32 }, clip: 16 });
    content(e).insertBefore(pv, d); content(e).insertBefore(pill, d);
    pv.style.opacity = 0; pill.style.opacity = 0;
    var off = false;
    d.addEventListener('click', function () {
      off = !off;
      var ms = ctx.reduced ? 0 : M('replace', 200);
      [pv, pill].forEach(function (x) { x.animate([{ opacity: off ? 0 : 1 }, { opacity: off ? 1 : 0 }], { duration: ms, easing: M('replaceEase', 'ease'), fill: 'forwards' }); });
      d.setAttribute('aria-label', off ? 'Auto-Cut off' : 'Auto-Cut on');
    });
  }
  var GLOW = 'linear-gradient(to bottom, rgba(205,105,205,0) 0px, rgba(205,110,205,.08) 18px, rgba(185,115,205,.16) 40px, rgba(160,120,207,.24) 58px, ' +
    '#5C54B7 59px, #5C54B7 61px, rgba(160,118,205,.23) 62px, rgba(130,135,218,.15) 84px, rgba(105,148,240,.06) 106px, rgba(110,150,250,0) 120px)';
  function scanLive(ctx) {
    var e = ctx.el, K = ctx.kit, L = ctx.layers || e._layers || {};
    if (L.clean) L.clean.style.opacity = 1;
    if (ctx.reduced || reducedNow()) return;
    var box = div(content(e), '', { x: 16, y: 200, w: 370, h: 213 }); box.style.overflow = 'hidden';
    var g = div(box, '', { x: 0, y: 47, w: 370, h: 120 }); g.style.background = GLOW;
    g.animate([
      { transform: 'translateY(-106px)', opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .88 }, { transform: 'translateY(107px)', opacity: 0 }
    ], { duration: 1600, iterations: Infinity, easing: 'ease-in-out', delay: -800 });
    var sp = { x: 128, y: 452, w: 15, h: 16 };
    K.cover(e, sp, '#1F1F1F');
    var s = K.crop(e, { src: 'self', rect: sp });
    s.animate([{ opacity: 1 }, { opacity: .55 }, { opacity: 1 }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' });
  }
  function v4Dots(ctx) {
    var e = ctx.el, K = ctx.kit;
    if (ctx.reduced || reducedNow()) return;
    K.cover(e, dev(V4, { x: 254, y: 404, w: 54, h: 14 }), '#1A1A1A');
    var C = ['#DCDAD4', '#B9B7B1', '#8A8A86'];
    [256, 276, 296].forEach(function (x, i) {
      var r = dev(V4, { x: x, y: 406, w: 10, h: 10 });
      var d = div(content(e), '', r); d.style.borderRadius = '50%'; d.style.background = C[i];
      var seq = [0, 1, 2].map(function (j) { return { background: C[(i + 3 - j) % 3] }; });
      d.animate(seq.concat([seq[0]]), { duration: 900, iterations: Infinity, easing: 'steps(1, end)' });
    });
  }
  function v3Ripple(ctx) {
    var e = ctx.el, L = ctx.layers || e._layers || {};
    if (ctx.reduced || reducedNow() || !L.flat) return;
    L.flat.style.opacity = 1;
    var ring = dev(V3, { x: 132, y: 174, w: 299, h: 299 });
    var host = content(e);
    for (var i = 0; i < 3; i++) {
      var d = div(host, '', ring);
      d.style.cssText += ';box-sizing:border-box;border:1px solid #3B3A36;border-radius:50%;opacity:0';
      d.animate([{ transform: 'scale(.6)', opacity: .5 }, { transform: 'scale(1.4)', opacity: 0 }], { duration: 2600, delay: i * 400, iterations: Infinity, easing: 'ease-out' });
    }
  }
  function l1Ink(ctx) {
    var e = ctx.el, K = ctx.kit, L = ctx.layers || e._layers || {};
    var ink = L.ink; if (!ink) return;
    if (ctx.reverse || ctx.reduced || reducedNow()) { ink.style.opacity = 1; return; }
    var sp = K.spinner(e, { x: 191, y: 412, size: 20, color: '#7B7054', type: 'ios' });
    var T = K.tl(e);
    T.at(280, function (fast) {
      sp.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fast ? 0 : 140, fill: 'forwards' });
      ink.style.opacity = 1;
      if (fast) { ink.style.clipPath = ''; return; }
      ink.style.clipPath = 'circle(0px at 201px 420px)';
      ink.animate([{ clipPath: 'circle(0px at 201px 420px)' }, { clipPath: 'circle(520px at 201px 420px)' }], { duration: 800, easing: M('listEase', 'ease-out'), fill: 'forwards' })
        .finished.then(function () { ink.style.clipPath = ''; }, function () {});
    });
  }
  function copyLink(ctx) {
    var e = ctx.el, K = ctx.kit;
    var bg = K.cover(e, { x: 64, y: 581, w: 102, h: 24 }, '#DFD6CD');
    var tx = K.text(e, { x: 35, y: 583, w: 160, h: 20 }, '✓ Copied', { size: 15, weight: 500, color: '#7B7054', align: 'center' });
    bg.style.opacity = 0; tx.style.opacity = 0;
    var t = null;
    function show(v) {
      var ms = ctx.reduced ? 0 : M('replace', 200);
      [bg, tx].forEach(function (x) { x.animate([{ opacity: v ? 0 : 1 }, { opacity: v ? 1 : 0 }], { duration: ms, easing: M('replaceEase', 'ease'), fill: 'forwards' }); });
    }
    onTap(e, 'copy', function () { clearTimeout(t); show(true); t = setTimeout(function () { show(false); }, 1500); });
  }

  var C03C = '40000277:66259';
  var H01B = '40000277:66045';
  var H01D = '40000277:66083';
  var H01J = '40000772:168381';
  var DONE_A = '40000793:542189';
  var TABS = { x: 0, y: 182, w: 402, h: 692 };
  var ROWS = { x: 0, y: 291, w: 402, h: 583 };
  var CAMB = { x: 0, y: 118, w: 402, h: 722 };
  var OTHER_PHONE = { finish: 'black' };
  var ESC_BACK = { on: 'key', key: 'Escape', to: 'back', label: 'Esc 关掉' };
  var PNG_PICK = '40000772:264920', K05 = '40000772:273856';
  var T05B = { on: 'timer', ms: 2600, to: DONE_A, t: 'custom', fn: darkThenIn, main: true, label: '读完（12-14 晚 H1：去 c 段的 05c-done 甲版；从 PNG 进来去 05k）' };
  function scanRoute(ctx) {
    var st = ctx.state, from = ctx.from && ctx.from.id;
    if (!ctx.reverse) st.readPng = from === PNG_PICK;
    T05B.to = st.readPng ? K05 : DONE_A;
    return scanLive(ctx);
  }
  var EDITORS = ['40000793:541871', '40000277:66259', '40000277:66286', '40000776:325660'];
  var CANCELS = [];
  function cancelHot(h) { h.pop = true; CANCELS.push(h); return h; }
  function withPick(f) {
    return function (ctx) {
      var st = ctx.state, from = ctx.from && ctx.from.id;
      if (from && EDITORS.indexOf(from) >= 0 && !ctx.reverse) st.pickFrom = from;
      var to = st.pickFrom || C03C;
      CANCELS.forEach(function (h) { h.to = to; });
      if (f) return f(ctx);
    };
  }

  var G4P = '第 4 步 · 从照片创建 · 相册和相机', G4F = '第 4 步 · 从照片创建 · 文件', G4Q = '第 4 步 · LinkedIn QR',
      G4R = '第 4 步 · 识别结果', G4S = '第 4 步 · 只进目录的状态帧', G4O = '第 4 步 · 确认页统一前的旧写法（只进目录）',
      G4L = '第 4 步 · 文件页列表版式（D25 甲没选，只进目录）', G5 = '第 5 步 · 发布到设备', G6 = '第 6 步 · 分享，和对方看到的';

  var V4 = '40000277:66834', V1 = '40000277:66822', V2 = '40000277:66826', V3 = '40000277:66830';

  function closeX(node, to, o) { var h = { node: node, x: 16, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', tone: 'dark', to: to, t: 'fade', label: '✕' }; for (var k in (o || {})) h[k] = o[k]; return h; }
  function backChev(node, to, t) { return { node: node, x: 0, y: 64, w: 56, h: 44, kind: 'icon', radius: 12, to: to, t: t || 'fade', label: '返回' }; }
  function pillDark(node, x, y, w, extra) { var o = { node: node, x: x, y: y, w: w, h: 32, kind: 'pill', tone: 'dark' }; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function pill(node, x, y, w, extra) { var o = { node: node, x: x, y: y, w: w, h: 32, kind: 'pill' }; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function primary(node, y, extra, light) { var o = { node: node, x: 16, y: y, w: 370, h: 52, kind: 'primary', radius: 20 }; if (light) o.tone = 'light'; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function tab(node, x, extra) { var o = { node: node, x: x, y: 138, w: 122, h: 44, kind: 'tab', radius: 'half' }; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function photo(node, x, y, extra) { var o = { node: node, x: x, y: y, w: 124, h: 124, kind: 'card', radius: 0, scale: .96 }; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function pickerCommon(p) {
    return [
      photo(p + '72808', 15, 195, { kind: 'card', scale: 1, cursor: 'default', label: 'Upload Photo（这一轮不接；第二轮 B5-16 光标箭头）' }),
      photo(p + '72812', 139, 195, { vb: 'other', tone: 'dark', label: '照片 1（只按下）' }),
      photo(p + '72816', 263, 195, { vb: 'other', label: '照片 2（只按下）' }),
      photo(p + '72821', 15, 319, { vb: 'other', scale: 1, tone: 'dark', label: '照片 4（只按下；底下是人像，盖板盖着）' }),
      photo(p + '72825', 139, 319, { vb: 'other', tone: 'dark', label: '照片 5（只按下）' }),
      { node: p + '72841', x: 16, y: 794, w: 73, h: 36, kind: 'pill', cursor: 'default', label: 'Preview（这一轮不接；第二轮 B5-16 光标箭头）' }
    ];
  }

  (window.FLOW_SEGMENTS = window.FLOW_SEGMENTS || []).push({
    name: 'b-create-publish-share',
    screens: [
      { id: '40000334:72791', alias: '05', name: '05 从照片创建 · 选图 · 未选', w: 402, h: 874, img: 'img/40000334-72791.jpg', main: 40, group: G4P, fn: withPick(pickerOnly(false)),
        layers: [ { id: 'privacy', x: 15, y: 319, w: 124, h: 124, img: 'img/VB_05_选图第4格盖板.webp' }, { id: 'veil', x: 15, y: 195, w: 372, h: 248, img: 'img/R3V_05_别的照片蒙白.webp' }, { id: 'cancel', x: 13, y: 71, w: 104, h: 50, img: 'img/R3V_05_Cancel_Files.webp' } ],
        hotspots: [
          tab('40000776:507666', 16, { to: '40000334:73172', t: 'custom', fn: viaBlack, main: true, label: 'Camera' }),
          tab('40000776:507670', 264, { to: '40000334:73251', t: 'swap', region: TABS, label: 'Files' }),
          photo('I40000334:72844;40000061:93539;40000334:72829', 263, 319, { to: '40000334:72846', t: 'swap', region: TABS, label: '选这张' }),
          cancelHot({ node: '40000776:507663', x: 16, y: 74, w: 85, h: 44, kind: 'pill', radius: 'half', to: C03C, t: 'fade', label: 'Cancel（回打开面板的那一页）' }),
          cancelHot({ on: 'key', key: 'Escape', to: C03C, t: 'fade', label: 'Esc = Cancel（B5-17）' })
        ].concat(pickerCommon('I40000334:72844;40000061:93539;40000334:')) },
      { id: '40000334:72846', alias: '05-picked', name: '05 从照片创建 · 选图 · 已选一张', w: 402, h: 874, img: 'img/40000334-72846.webp', group: G4P, fn: withPick(pickerOnly(true)),
        layers: [ { id: 'privacy', x: 15, y: 319, w: 124, h: 124, img: 'img/VB_05已选_选图第4格盖板.webp' }, { id: 'veil', x: 15, y: 195, w: 372, h: 248, img: 'img/R3V_05_别的照片蒙白.webp' }, { id: 'cancel', x: 13, y: 71, w: 104, h: 50, img: 'img/R3V_05_Cancel_Files.webp' } ],
        hotspots: [
          { node: 'I40000334:72900;40000061:93539;40000334:72899', x: 321, y: 794, w: 65, h: 36, kind: 'pill', tone: 'dark', to: '40000772:261780', t: 'fade', label: 'Done' },
          photo('I40000334:72900;40000061:93539;40000334:72874', 263, 319, { to: '40000334:72791', t: 'swap', region: TABS, label: '取消选择' }),
          tab('40000776:507675', 16, { to: '40000334:73172', t: 'custom', fn: viaBlack, label: 'Camera' }),
          tab('40000776:507679', 264, { to: '40000334:73251', t: 'swap', region: TABS, label: 'Files' }),
          cancelHot({ node: '40000776:507672', x: 16, y: 74, w: 85, h: 44, kind: 'pill', radius: 'half', to: C03C, t: 'fade', label: 'Cancel（回打开面板的那一页）' }),
          cancelHot({ on: 'key', key: 'Escape', to: C03C, t: 'fade', label: 'Esc = Cancel（B5-17）' })
        ].concat(pickerCommon('I40000334:72900;40000061:93539;40000334:').map(function (h) { h.node = h.node.replace(/:(72808|72812|72816|72821|72825|72841)$/, function (m, n) { return ':' + ({ 72808: 72863, 72812: 72867, 72816: 72871, 72821: 72876, 72825: 72880, 72841: 72897 })[n]; }); return h; })) },
      { id: '40000334:73172', alias: '05-camera', name: '05 Camera · 取景', w: 402, h: 874, img: 'img/R3V_05camera_底图.webp', layers: [ { id: 'hint', x: 16, y: 170, w: 370, h: 460, img: 'img/R3V_05camera_提示.webp' } ],     main: 41, group: G4P, dark: true,
        fn: function (ctx) { camLive({ x: 46, y: 293, w: 318, h: 216 }, VF_CAM, QUAD_CAM)(ctx); flashToggle(ctx, { x: 145, y: 652 }, VF_CAM); },
        hotspots: [
          { node: '40000334:73192', x: 163, y: 748, w: 76, h: 76, kind: 'shutter', scale: .88, tone: 'light', to: '40000770:160578', t: 'custom', fn: shutter, main: true, label: '快门' },
          pillDark('40000334:73186', 145, 652, 112, { vb: 'flash', fn: function () {}, scale: 1, label: 'Flash off' }),
          { node: '40000776:325828', x: 241, y: 711, w: 94, h: 32, kind: 'tab', radius: 'half', tone: 'dark', to: '40000772:277754', t: 'swap', region: CAMB, label: 'LINKEDIN QR' },
          pillDark('40000334:73191', 16, 770, 106, { to: '40000334:72791', t: 'custom', fn: viaBlack, label: 'Library' }),
          closeX('40000334:73176', '40000334:72791', VIA_BLACK),
          { on: 'key', key: 'Escape', to: '40000334:72791', t: 'custom', fn: viaBlack, label: 'Esc = ✕（B5-17）' }
        ] },
      { id: '40000334:73446', alias: '05-camera-flash', name: '05 Camera · 闪光灯已开启', w: 402, h: 874, img: 'img/R3V_05flash_底图.webp', layers: [ { id: 'hint', x: 16, y: 178, w: 370, h: 448, img: 'img/R3V_05flash_提示.webp' } ],     group: G4P, dark: true,
        fn: camLive({ x: 46, y: 294, w: 318, h: 216 }, VF_FLASH, QUAD_FLASH),
        hotspots: [
          pillDark('40000334:73457', 16, 650, 112, { to: '40000334:73172', t: 'fade', label: 'Flash on' }),
          { node: '40000334:73459', x: 163, y: 730, w: 76, h: 76, kind: 'shutter', scale: .88, tone: 'light', to: '40000770:160578', t: 'custom', fn: shutter, label: '快门' },
          pillDark('40000334:73461', 16, 752, 106, { to: '40000334:72791', t: 'custom', fn: viaBlack, label: 'Library' }),
          closeX('40000334:73450', '40000334:72791', VIA_BLACK)
        ] },
      { id: '40000770:160578', alias: '05-confirm', name: '05 确认页 · 统一写法 · 拍照 · 试点 1213', w: 402, h: 874, img: 'img/40000770-160578.webp', main: 42, group: G4P, dark: true,
        fn: autoCut,
        layers: [ { id: 'card', node: '40000770:160587', x: 41, y: 340, w: 320, h: 213, img: 'img/40000770-160587.webp', hidden: true } ],
        hotspots: [
          primary('40000770:160597', 778, { to: '40000334:72904', t: 'custom', fn: readCard, morph: { from: 'card', to: 'card' }, main: true, label: 'Read card' }, true),
          pillDark('40000770:160592', 16, 674, 176, { vb: 'autocut', fn: function () {}, scale: 1, label: 'Auto-Cut on' }),
          pillDark('40000770:160594', 210, 674, 176, { to: '40000334:73172', t: 'fade', label: 'Retake' }),
          closeX('40000770:160582', 'back', { fallback: '40000334:73172' }),
          { on: 'key', key: 'Escape', to: 'back', fallback: '40000334:73172', label: 'Esc = ✕（B5-17）' }
        ] },
      { id: '40000772:261780', alias: '05-confirm-album', name: '05 确认页 · 相册来源', w: 402, h: 874, img: 'img/40000772-261780.webp', group: G4P, dark: true,
        fn: autoCut,
        layers: [ { id: 'card', node: '40000772:261789', x: 41, y: 340, w: 320, h: 213, img: 'img/40000772-261789.webp', hidden: true } ],
        hotspots: [
          primary('40000772:261799', 778, { to: '40000334:72904', t: 'custom', fn: readCard, morph: { from: 'card', to: 'card' }, label: 'Read card' }, true),
          pillDark('40000772:261794', 16, 674, 176, { vb: 'autocut', fn: function () {}, scale: 1, label: 'Auto-Cut on' }),
          pillDark('40000772:261796', 210, 674, 176, { to: '40000334:72791', t: 'fade', label: 'Change photo' }),
          closeX('40000772:261784', 'back', { fallback: '40000334:72791' }),
          { on: 'key', key: 'Escape', to: 'back', fallback: '40000334:72791', label: 'Esc = ✕（B5-17）' }
        ] },

      { id: '40000334:73251', alias: '05-files', name: '05 Files · 浏览与页内选择', w: 402, h: 874, img: 'img/40000334-73251.webp', group: G4F, fn: withPick(),
        hotspots: [
          { node: '40000334:73269', x: 16, y: 291, w: 370, h: 88, kind: 'row', radius: 16, to: '40000772:264775', t: 'swap', region: ROWS, label: 'Sarah Mitchell.jpg' },
          { node: '40000334:73277', x: 16, y: 391, w: 370, h: 88, kind: 'row', radius: 16, to: '40000772:264920', t: 'swap', region: ROWS, label: 'Flowtica card.png' },
          tab('40000334:73259', 16, { to: '40000334:73172', t: 'custom', fn: viaBlack, label: 'Camera' }),
          tab('40000334:73261', 140, { to: '40000334:72791', t: 'swap', region: TABS, label: 'Photo Library' }),
          cancelHot({ node: '40000785:540689', x: 16, y: 74, w: 85, h: 44, kind: 'pill', to: C03C, t: 'fade', label: 'Cancel（回打开面板的那一页）' }),
          cancelHot({ on: 'key', key: 'Escape', to: C03C, t: 'fade', label: 'Esc = Cancel（B5-17）' })
        ] },
      { id: '40000772:264775', alias: '05-files-picked-thumb', name: '05 Files · 已选择 · 缩略图', w: 402, h: 874, img: 'img/40000772-264775.webp', group: G4F, fn: withPick(),
        layers: [ { id: 'cancel', x: 13, y: 71, w: 104, h: 50, img: 'img/R3V_05_Cancel_Files.webp' } ],
        hotspots: [
          primary('40000772:264816', 778, { to: '40000772:264717', t: 'fade', label: 'Read card' }),
          { node: '40000772:264793', x: 16, y: 291, w: 370, h: 88, kind: 'row', radius: 16, to: '40000334:73251', t: 'swap', region: ROWS, label: '取消选择' },
          { node: '40000772:264801', x: 16, y: 391, w: 370, h: 88, kind: 'row', radius: 16, to: '40000772:264920', t: 'swap', region: ROWS, label: 'Flowtica card.png' },
          tab('40000772:264783', 16, { to: '40000334:73172', t: 'custom', fn: viaBlack, label: 'Camera' }),
          tab('40000772:264785', 140, { to: '40000334:72791', t: 'swap', region: TABS, label: 'Photo Library' }),
          cancelHot({ node: '40000772:264780', x: 16, y: 74, w: 85, h: 44, kind: 'pill', to: C03C, t: 'fade', label: 'Cancel（回打开面板的那一页）' })
        ] },
      { id: '40000772:264920', alias: '05-png-picked-thumb', name: '05 Files · PNG 已选择 · 缩略图', w: 402, h: 874, img: 'img/40000772-264920.webp', group: G4F, fn: withPick(),
        layers: [ { id: 'cancel', x: 13, y: 71, w: 104, h: 50, img: 'img/R3V_05_Cancel_Files.webp' } ],
        hotspots: [
          primary('40000772:264956', 778, { to: '40000334:72904', t: 'fade', label: 'Read card → 05b 读卡 → 05k 只认出一部分（FV，V1-22 乙）' }),
          { node: '40000772:264938', x: 16, y: 291, w: 370, h: 88, kind: 'row', radius: 16, to: '40000772:264775', t: 'swap', region: ROWS, label: 'Sarah Mitchell.jpg' },
          { node: '40000772:264946', x: 16, y: 391, w: 370, h: 88, kind: 'row', radius: 16, to: '40000334:73251', t: 'swap', region: ROWS, label: '取消选择' },
          tab('40000772:264928', 16, { to: '40000334:73172', t: 'custom', fn: viaBlack, label: 'Camera' }),
          tab('40000772:264930', 140, { to: '40000334:72791', t: 'swap', region: TABS, label: 'Photo Library' }),
          cancelHot({ node: '40000772:264925', x: 16, y: 74, w: 85, h: 44, kind: 'pill', to: C03C, t: 'fade', label: 'Cancel（回打开面板的那一页）' })
        ] },
      { id: '40000772:261838', alias: '05h', name: '05h Files · 选了不支持的文件', w: 402, h: 874, img: 'img/40000772-261838.webp', group: G4F,
        layers: [ { id: 'cancel', x: 13, y: 71, w: 104, h: 50, img: 'img/R3V_05h_Cancel_Files暗.webp' } ],
        hotspots: [
          { node: '40000772:261987', x: 48, y: 498, w: 306, h: 52, kind: 'primary', radius: 20, to: '40000334:73251', t: 'alert', panel: { x: 32, y: 286, w: 338, h: 288 }, reverse: true, label: 'Choose another file' },
          { on: 'key', key: 'Escape', to: '40000334:73251', t: 'alert', panel: { x: 32, y: 286, w: 338, h: 288 }, reverse: true, label: 'Esc = Choose another file' }
        ] },
      { id: '40000772:264717', alias: '05-confirm-file', name: '05 确认页 · 文件来源', w: 402, h: 874, img: 'img/40000772-264717.webp', group: G4F, dark: true,
        layers: [ { id: 'card', node: '40000772:264726', x: 41, y: 340, w: 320, h: 213, img: 'img/40000772-264726.webp', hidden: true } ],
        hotspots: [
          primary('40000772:264736', 778, { to: '40000334:72904', t: 'custom', fn: readCard, morph: { from: 'card', to: 'card' }, label: 'Read card' }, true),
          pillDark('40000772:264733', 16, 674, 370, { to: '40000334:73251', t: 'fade', label: 'Choose another file' }),
          closeX('40000772:264721', 'back', { fallback: '40000334:73251' }),
          { on: 'key', key: 'Escape', to: 'back', fallback: '40000334:73251', label: 'Esc = ✕（B5-17）' }
        ] },

      { id: '40000772:277754', alias: '05q', name: '05q Camera · LinkedIn QR · 取景', w: 402, h: 874, img: 'img/R3V_05q_底图.webp', layers: [ { id: 'hint', x: 16, y: 170, w: 370, h: 460, img: 'img/R3V_05q_提示.webp' } ],     group: G4Q, dark: true,
        fn: function (ctx) { flashToggle(ctx, { x: 145, y: 652 }, { x: 16, y: 170, w: 370, h: 460 }); },
        hotspots: [
          { on: 'timer', ms: 2200, to: '40000772:277817', t: 'fade', label: 'Auto-scan 认出' },
          { node: '40000772:277815', x: 74, y: 711, w: 80, h: 32, kind: 'tab', radius: 'half', tone: 'dark', to: '40000334:73172', t: 'swap', region: CAMB, label: 'CARD' },
          pillDark('40000772:277768', 145, 652, 112, { vb: 'flash', fn: function () {}, scale: 1, label: 'Flash off' }),
          pillDark('40000772:277773', 16, 770, 106, { to: '40000334:72791', t: 'custom', fn: viaBlack, label: 'Library' }),
          closeX('40000772:277758', '40000334:72791', VIA_BLACK)
        ] },
      { id: '40000772:277817', alias: '05r', name: '05r LinkedIn QR · 认出链接', w: 402, h: 874, img: 'img/R3V_05r_底图.webp',     group: G4Q, dark: true,
        hotspots: [
          primary('40000772:277880', 778, { to: '40000772:277884', t: 'fade', label: 'Add link' }, true),
          pillDark('40000772:277833', 145, 652, 112, { label: 'Flash off（只按下）' }),
          closeX('40000772:277821', '40000334:72791', VIA_BLACK)
        ] },
      { id: '40000772:277884', alias: '05s', name: '05s LinkedIn QR · 已填进 LinkedIn 一栏', w: 402, h: 874, img: 'img/40000772-277884.webp', group: G4Q,
        hotspots: [
          { node: 'I40000772:277885;40000046:75718;1042:47798', x: 0, y: 64, w: 56, h: 44, kind: 'icon', radius: 12, to: C03C, fallback: C03C, t: 'push', reverse: true, label: '返回 → 03 编辑页' },
          pill('40000772:277986', 279, 148, 95, { label: 'Undo（没有结果帧，只按下）' }),
          { node: 'I40000772:277890;40000046:75901', x: 16, y: 254, w: 370, h: 52, kind: 'row', corners: [20, 20, 0, 0], label: 'Email（只按下）' },
          { node: 'I40000772:277890;40000046:75906', x: 16, y: 306, w: 370, h: 52, kind: 'row', radius: 0, label: 'Phone（只按下）' },
          { node: 'I40000772:277890;40000046:75911', x: 16, y: 358, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], label: 'LinkedIn（只按下）' },
          { node: '40000772:277895', x: 16, y: 464, w: 370, h: 52, kind: 'row', corners: [20, 20, 0, 0], label: 'SMS（只按下）' },
          { node: '40000772:277899', x: 16, y: 516, w: 370, h: 52, kind: 'row', radius: 0, label: 'WhatsApp（只按下）' },
          { node: '40000772:277903', x: 16, y: 568, w: 370, h: 52, kind: 'row', radius: 0, label: 'Website（只按下）' },
          { node: '40000772:277907', x: 16, y: 620, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], label: 'Calendly（只按下）' },
          primary('40000772:277912', 778, { label: 'Preview Bio Page（帧清单没写去向，只按下）' })
        ] },

      { id: '40000334:72904', alias: '05b', name: '05b 从照片创建 · Processing', w: 402, h: 874, img: 'img/40000334-72904.jpg', main: 43, group: G4R, dark: true,
        fn: scanRoute,
        layers: [
          { id: 'card', node: '40000334:72910', x: 41, y: 200, w: 320, h: 213, img: 'img/40000334-72910.webp', hidden: true },
          { id: 'clean', x: 16, y: 244, w: 370, h: 126, img: 'img/VB_05b_卡片无扫描光.webp', hidden: true }
        ],
        hotspots: [
          T05B,
          pillDark('40000334:72919', 160, 532, 82, { to: 'back', label: 'Cancel' }),
          backChev('40000334:72905', 'back')
        ] },
      { id: '40000334:72939', alias: '05c', name: '05c 识别结果 · 已回填 + Undo', w: 402, h: 874, img: 'img/40000334-72939.webp', group: G4R,
        layers: [
          { id: 'banner', node: '40000334:72944', x: 16, y: 150, w: 370, h: 72, img: 'img/40000334-72944.webp' },
          { id: 'fName', node: '40000334:72950', x: 16, y: 246, w: 370, h: 74, img: 'img/40000334-72950.webp' },
          { id: 'fJob', node: '40000334:72951', x: 16, y: 336, w: 370, h: 74, img: 'img/40000334-72951.webp' },
          { id: 'fCo', node: '40000334:72952', x: 16, y: 426, w: 370, h: 74, img: 'img/40000334-72952.webp' },
          { id: 'fSlo', node: '40000334:72953', x: 16, y: 516, w: 370, h: 74, img: 'img/40000334-72953.webp' },
          { id: 'fBio', node: '40000334:72954', x: 16, y: 606, w: 370, h: 98, img: 'img/40000334-72954.webp' }
        ],
        stagger: { layers: ['banner', 'fName', 'fJob', 'fCo', 'fSlo', 'fBio'], gap: 80, cover: [
          { x: 14, y: 148, w: 374, h: 76, color: '#F1EEE9' }, { x: 14, y: 244, w: 374, h: 78, color: '#EFECE7' },
          { x: 14, y: 334, w: 374, h: 78, color: '#EEEBE6' }, { x: 14, y: 424, w: 374, h: 78, color: '#EDEAE5' },
          { x: 14, y: 514, w: 374, h: 78, color: '#ECE8E1' }, { x: 14, y: 604, w: 374, h: 102, color: '#EBE6DD' } ] },
        hotspots: [
          backChev('40000334:72940', H01B, 'fade'),
          pill('40000334:72948', 279, 170, 95, { to: '40000334:73475', t: 'custom', fn: undoClear, label: 'Undo（先清字再换页，V1-30 乙）' }),
          { node: 'I40000334:72956;40000046:75884', x: 16, y: 728, w: 370, h: 52, kind: 'row', radius: 20, label: 'Logo（只按下）' },
          primary('40000334:72970', 788, { to: '40000334:73464', t: 'fade', label: 'View photo card' })
        ] },
      { id: '40000334:73475', alias: '05c', name: '05c 识别结果 · 已撤销自动回填', w: 402, h: 874, img: 'img/40000334-73475.jpg', group: G4R,
        hotspots: [
          pill('40000334:73498', 254, 706, 120, { to: DONE_A, t: 'fade', label: 'Fill again（12-14 晚：回主线上的 05c-done 甲版）' }),
          pill('40000334:73490', 92, 546, 218, { label: 'Create from Photo（只按下）' }),
          { node: '40000336:84299', x: 213, y: 625, w: 144, h: 22, kind: 'chip', label: 'Find my logo（只按下）' },
          primary('40000334:73505', 778, { to: '40000334:73464', t: 'fade', label: 'View photo card' }),
          backChev('40000334:73507', H01B, 'fade')
        ] },
      { id: '40000334:73464', alias: '05d', name: '05d 照片卡预览 · 默认', w: 402, h: 874, img: 'img/40000334-73464.jpg', group: G4R, dark: true,
        hotspots: [
          { node: '40000334:73465', x: 0, y: 64, w: 56, h: 44, kind: 'icon', radius: 12, tone: 'dark', to: 'back', label: '返回' },
          { node: 'I40000334:73467;40000046:75737', x: 346, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', tone: 'dark', label: '⋯（只按下）' }
        ] },

      { id: K05, alias: '05k', name: '05k 识别结果 · 只认出一部分', w: 402, h: 874, img: 'img/40000772-273856.webp', group: G4R,
        hotspots: [
          backChev('I40000772:273858;40000046:75718;1042:47798', H01B, 'fade'),
          pill('40000772:273865', 279, 170, 95, { to: '40000334:73475', t: 'fade', label: 'Undo' }),
          primary('40000772:273887', 788, { to: '40000334:73464', t: 'fade', label: 'View photo card' })
        ] },
      { id: '40000772:277361', alias: '05m', name: '05m Auto-Cut · 没找到边', w: 402, h: 874, img: 'img/40000772-277361.webp', group: G4S },
      { id: '40000334:73008', alias: '05e', name: '05e 从照片创建 · 处理失败', w: 402, h: 874, img: 'img/40000334-73008.webp', group: G4S },
      { id: '40000334:73025', alias: '05f', name: '05f 已有 4 张 · Toast', w: 402, h: 874, img: 'img/40000334-73025.webp', group: G4S },
      { id: '40000334:72972', alias: '05d-black', name: '05d 照片卡预览 · 黑底 · ⋯', w: 402, h: 874, img: 'img/40000334-72972.webp', group: G4S },
      { id: '40000334:73146', name: 'Card image · Saved successfully', w: 402, h: 874, img: 'img/40000334-73146.webp', group: G4S },
      { id: '40000389:75842', name: 'Card image · Delete confirmation', w: 402, h: 874, img: 'img/40000389-75842.webp', group: G4S },
      { id: '40000334:73054', alias: '05g', name: '05g 照片卡 · 删除失败 · Toast', w: 402, h: 874, img: 'img/40000334-73054.webp', group: G4S },
      { id: '40000334:73197', alias: '05-camera-check', name: '05 Camera · 拍摄后检查（可选裁切）', w: 402, h: 874, img: 'img/40000334-73197.webp', group: G4O },
      { id: '40000334:73218', alias: '05-camera-autocut', name: '05 Camera · Auto-Cut 已开启', w: 402, h: 874, img: 'img/40000334-73218.webp', group: G4O },
      { id: '40000334:73235', alias: '05-library', name: '05 Photo Library · 预览', w: 402, h: 874, img: 'img/40000334-73235.webp', group: G4O },
      { id: '40000334:73380', alias: '05-library-autocut', name: '05 Photo Library · Auto-Cut 已开启', w: 402, h: 874, img: 'img/40000334-73380.webp', group: G4O },
      { id: '40000334:73294', alias: '05-files-picked', name: '05 Files · 已选择', w: 402, h: 874, img: 'img/40000334-73294.webp', group: G4L },
      { id: '40000334:73323', alias: '05-files-preview', name: '05 Files · 文件预览', w: 402, h: 874, img: 'img/40000334-73323.webp', group: G4L },
      { id: '40000334:73343', alias: '05-files-unsupported', name: '05 Files · 不支持的文件', w: 402, h: 874, img: 'img/40000334-73343.webp', group: G4L },
      { id: '40000334:73397', alias: '05-png-picked', name: '05 Files · PNG 已选择', w: 402, h: 874, img: 'img/40000334-73397.webp', group: G4L },
      { id: '40000334:73426', alias: '05-png-preview', name: '05 Files · PNG 文件预览', w: 402, h: 874, img: 'img/40000334-73426.webp', group: G4L },

      { id: V4, alias: 'V4', shell: 'none', name: 'V4 设备 · 更新中（刷新）', w: 402, h: 874, img: 'img/40000277-66834.jpg', main: 50, group: G5,
        fn: v4Dots,
        hotspots: [ { on: 'timer', ms: 1800, to: V1, t: 'custom', fn: inkFlip, main: true, label: '刷完（Ink flip）' } ] },
      { id: V1, alias: 'V1', shell: 'none', name: 'V1 设备 · 佩戴态 · 名片', w: 402, h: 874, img: 'img/40000277-66822.webp', main: 51, group: G5,
        hotspots: [
          { on: 'timer', ms: 2500, to: H01D, t: 'duo', duo: { step: 'back' }, dir: 'left', main: true, label: '停 2.5 秒回到手机（修补五 P3）' },
          hs(V1, { node: '40000277:66823', f: { x: 62, y: 58, w: 438, h: 656 }, kind: 'card', radius: 4, to: H01D, t: 'duo', duo: { step: 'back' }, dir: 'left', label: '回到手机（点墨水屏）' }),
          hs(V1, { node: '40000277:66825', f: { x: 550, y: 66, w: 50, h: 122 }, kind: 'icon', radius: 8, to: V2, t: 'fade', label: '短按侧键' })
        ] },
      { id: '40000772:192413', alias: 'V4b', shell: 'none', name: 'V4b 设备 · 更新失败', w: 402, h: 874, img: 'img/40000772-192413.webp', group: G5 },
      { id: '40000277:66838', alias: 'V5', shell: 'none', name: 'V5 联动分镜 · App 更新 → 设备刷新', w: 402, h: 874, img: 'img/40000277-66838.webp', group: G5 },
      { id: '40000277:66862', alias: 'V5b', shell: 'none', name: 'V5b 联动分镜 · 更新成功 → 设备新卡面', w: 402, h: 874, img: 'img/40000277-66862.webp', group: G5 },
      { id: '40000277:67127', alias: 'V8', shell: 'none', name: 'V8 设备链路图 · 侧键闭环 + 与 App 的联动节点', w: 402, h: 874, img: 'img/40000277-67127.webp', group: G5 },

      { id: '40000277:66145', alias: '02', name: '02 Share card · Opens = Bio Page', w: 402, h: 874, img: 'img/40000277-66145.jpg', main: 60, group: G6,
        fn: shareCard,
        hotspots: [
          { node: '40000277:66153', x: 101, y: 152, w: 200, h: 200, kind: 'card', radius: 4, to: '40000277:67252', t: 'custom', fn: phoneHandoff, dir: 'right', main: true, label: '对方扫这个码' },
          primary('40000277:66171', 778, { vb: 'wallet', to: '40000277:67078', t: 'rise', panel: { x: 0, y: 62, w: 402, h: 812 }, label: 'Add to Apple Wallet' }),
          pill('40000277:66166', 35, 577, 160, { vb: 'copy', fn: function () {}, label: 'Copy link' }),
          pill('40000277:66167', 207, 577, 160, { cursor: 'default', fn: function () {}, tab: false, tip: 'Opens the share sheet', tipPhone: true, label: 'Share…（系统分享面板有人脸照片，不放；只按下 + 名字提示）' }),
          backChev('I40000277:66148;40000046:75718;1042:47798', 'back')
        ] },
      { id: '40000277:67078', alias: '02d', name: '02d Wallet 通行证 · 添加面板', w: 402, h: 874, img: 'img/40000277-67078.webp', group: G6,
        fn: function (ctx) {
          var e = ctx.el;
          e.addEventListener('click', function (ev) {
            var t = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null;
            if (t && t._hot && t._hot.vb === 'add') ctx.state.walletAdded = true;
          }, true);
        },
        hotspots: [
          { node: 'I40000277:67123;40000061:93539;40000277:67109;5553:35134;40000277:67108', x: 16, y: 78, w: 85, h: 44, kind: 'pill', to: 'back', label: 'Cancel' },
          { node: 'I40000277:67123;40000061:93539;40000277:67109;5553:33054;40000277:67106', x: 325, y: 78, w: 61, h: 44, kind: 'pill', tone: 'dark', vb: 'add', to: 'back', fallback: '40000277:66145', label: 'Add（收回到 02，按钮变 View in Wallet）' },
          ESC_BACK
        ] },
      { id: V2, alias: 'V2', shell: 'none', name: 'V2 设备 · 扫码态', w: 402, h: 874, img: 'img/40000277-66826.webp', group: G6,
        hotspots: [
          hs(V2, { node: '40000277:66827', f: { x: 62, y: 58, w: 438, h: 656 }, kind: 'card', radius: 4, to: V3, t: 'fade', label: '对方碰一下' }),
          hs(V2, { node: '40000277:66826', f: { x: 550, y: 66, w: 50, h: 122 }, kind: 'icon', radius: 8, to: V1, t: 'fade', label: '短按侧键' })
        ] },
      { id: V3, alias: 'V3', shell: 'none', name: 'V3 设备 · NFC 碰触反馈', w: 402, h: 874, img: 'img/40000277-66830.webp', group: G6,
        fn: v3Ripple,
        layers: [ (function () { var r = dev(V3, { x: 80, y: 122, w: 402, h: 402 }); return { id: 'flat', x: r.x, y: r.y, w: r.w, h: r.h, img: 'img/VB_V3_波纹区无静止环.webp', hidden: true }; })() ],
        hotspots: [
          hs(V3, { node: '40000277:66831', f: { x: 62, y: 58, w: 438, h: 656 }, kind: 'card', radius: 4, to: '40000277:67252', t: 'push', label: '对方手机打开' })
        ] },
      { id: '40000277:67252', alias: 'L1', name: 'L1 加载 · 墨迹扩散', w: 402, h: 874, img: 'img/40000277-67252.webp', main: 61, group: G6,
        shellStyle: OTHER_PHONE, fn: l1Ink,
        layers: [
          { id: 'blank', x: 0, y: 0, w: 402, h: 874, img: 'img/VB_L1_网页还没画出来.webp' },
          { id: 'ink', x: 0, y: 0, w: 402, h: 874, img: 'img/40000277-67058.webp', hidden: true }
        ],
        hotspots: [ { on: 'timer', ms: 1600, to: '40000277:67058', t: 'fade', dur: M('replace', 200), main: true, label: '加载完' } ] },
      { id: '40000277:67058', alias: '08', name: '08 Bio Page · 对方视角 · 手机网页', w: 402, h: 874, img: 'img/40000277-67058.webp', main: 62, group: G6,
        shellStyle: OTHER_PHONE,
        hotspots: [
          primary('40000277:67069', 322, { to: H01J, t: 'custom', fn: savedThenHandoff, dir: 'left', main: true, label: 'Save Contact：回到自己的手机 01j 对方已打开' }),
          { node: 'I40000277:67071;40000091:15289', x: 24, y: 402, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Opens Mail', tipPhone: true, label: 'Email（只按下 + 名字提示）' },
          { node: 'I40000277:67071;40000091:15290', x: 24, y: 466, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Calls +1 (415) 555-0132', tipPhone: true, label: 'Phone（只按下 + 名字提示）' },
          { node: 'I40000277:67071;40000091:15291', x: 24, y: 530, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Opens LinkedIn', tipPhone: true, label: 'LinkedIn（只按下 + 名字提示）' },
          { node: 'I40000277:67071;40000091:15292', x: 24, y: 594, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Opens flowtica.ai', tipPhone: true, label: 'Website（只按下 + 名字提示）' },
          { node: 'I40000277:67071;40000091:15293', x: 24, y: 658, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Opens WhatsApp', tipPhone: true, label: 'WhatsApp（只按下 + 名字提示）' },
          { node: 'I40000277:67071;40000091:15314', x: 24, y: 722, w: 354, h: 56, kind: 'row', radius: 12, cursor: 'default', fn: function () {}, tab: false, tip: 'Opens Calendly', tipPhone: true, label: 'Calendly（只按下 + 名字提示）' }
        ] },
      { id: '40000277:66172', alias: '02b', name: '02b Share card · Opens = Contact', w: 402, h: 874, img: 'img/40000277-66172.webp', group: G6 },
      { id: '40000277:66201', alias: '02c', name: '02c Share card · Opens = Custom Link', w: 402, h: 874, img: 'img/40000277-66201.webp', group: G6 },
      { id: '40000277:67352', alias: '08b', name: '08b Bio Page · 旧链接失效', w: 402, h: 874, img: 'img/40000277-67352.webp', group: G6 }
    ]
  });
  (function () {
    var add = {
      '40000277:66045': { main: 45, hotspots: [ { node: '40000277:66063', x: 16, y: 778, w: 370, h: 52, to: '40000277:66064', t: 'swap', region: { x: 0, y: 762, w: 402, h: 78 }, main: true, label: 'Update on Verso（b 段补）' } ] },
      '40000277:66064': { main: 46, hotspots: [ { on: 'timer', ms: 1400, to: V4, t: 'fade', main: true, label: '设备开始刷新（b 段补）' } ] },
      '40000277:66083': { main: 52, hotspots: [ { node: '40000277:66093', x: 35, y: 589, w: 160, h: 32, to: '40000277:66145', t: 'fade', main: true, label: 'Share card（b 段补）' } ] }
    };
    (window.FLOW_SEGMENTS || []).forEach(function (seg) {
      if (seg.name === 'b-create-publish-share') return;
      (seg.screens || []).forEach(function (s) {
        var a = add[s.id];
        if (!a || (s.hotspots && s.hotspots.length)) return;
        s.hotspots = a.hotspots;
        if (s.main == null) s.main = a.main;
        s.patchedBy = 'b-create-publish-share';
      });
    });
  })();
})();
