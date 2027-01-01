(function () {
  'use strict';
  var W = window, D = document, QS = new URLSearchParams(location.search);
  if (QS.get('cue') === '0') return;
  var CALM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = !W.matchMedia || W.matchMedia('(hover: hover)').matches;
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var el = D.createElement('div'); el.className = 'cue'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg class="cue__p" viewBox="0 0 28 28"><path d="M5 3.2v19.1l5-4.7 3.3 7.4 3.6-1.6-3.3-7.3 6.9-.5z"/></svg>' +
    '<span class="cue__b"><i class="cue__a"><svg viewBox="0 0 20 20"><path d="M10 16.4V4M4.6 9.2L10 3.8l5.4 5.4"/></svg><u></u></i><span class="cue__t"><b></b><small></small></span></span>';
  var ring = D.createElement('div'); ring.className = 'cuering'; ring.setAttribute('aria-hidden', 'true');
  var box = el.querySelector('.cue__b'), tb = el.querySelector('b'), ts = el.querySelector('small'), arrow = el.querySelector('.cue__a svg');
  var nextBtn = D.createElement('button'); nextBtn.type = 'button'; nextBtn.className = 'cuenext'; nextBtn.innerHTML = '<span></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11.4M10.6 5l5 5-5 5"/></svg>';
  function mount() { D.body.appendChild(nextBtn); D.body.appendChild(ring); D.body.appendChild(el); }
  if (D.body) mount(); else D.addEventListener('DOMContentLoaded', mount);

  var S = { on: false, mode: 'rest', x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2, r: 0, fx: 1, fy: 1, ox: 16, oy: 18, mx: 0, my: 0, inside: false, t: null, say: '', raf: 0, glide: null };
  function cls(n, v) { el.classList.toggle(n, !!v); }
  function say(a, b) {
    var k = a + '|' + (b || ''); if (k === S.say) return; S.say = k;
    tb.textContent = a; ts.textContent = b || ''; ts.style.display = b ? '' : 'none'; el.classList.remove('is-new'); void el.offsetWidth; el.classList.add('is-new');
    S.bw = 0;
  }
  function size() { if (!S.bw) { S.bw = box.offsetWidth; S.bh = box.offsetHeight; } }
  function hits(a, b) { return a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t; }
  function side() {
    size(); var X = S.tx, Y = S.ty, t = S.t, pad = 10, best = null, bs = 1e9, gx = S.mode === 'rest' ? 20 : 18, gy = S.mode === 'rest' ? 22 : 20, small = t && t.w * t.h < 90000;
    var tips = [].map.call(D.querySelectorAll('.fl-tip'), function (n) { var r = n.getBoundingClientRect(); return { l: r.left - 4, t: r.top - 4, r: r.right + 4, b: r.bottom + 4 }; });
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (q, i) {
      var l = q[0] > 0 ? X + gx : X - gx - S.bw + 6, tp = q[1] > 0 ? Y + gy : Y - gy - S.bh + 4, r = { l: l, t: tp, r: l + S.bw, b: tp + S.bh }, push = 0;
      if (small && hits(r, { l: t.x - 8, t: t.y - 8, r: t.x + t.w + 8, b: t.y + t.h + 8 })) {
        var n = q[1] > 0 ? t.y + t.h + 12 : t.y - 12 - S.bh; push = Math.abs(n - tp); r.t = n; r.b = n + S.bh;
      }
      var out = Math.max(0, pad - r.l) + Math.max(0, r.r - innerWidth + pad) + Math.max(0, pad - r.t) + Math.max(0, r.b - innerHeight + pad);
      var s = out * 20 + push * .3 + i * .5 - (q[0] === S.fx && q[1] === S.fy ? (S.mode === 'rest' ? 0 : 60) : 0) + (S.ph ? Math.max(0, Math.min(r.r, S.ph.r) - Math.max(r.l, S.ph.l)) * .6 : 0);
      tips.forEach(function (n) { if (n.r > n.l + 9 && hits(r, n)) s += 200; });
      if (s < bs) { bs = s; best = [q[0], q[1], r.l - X, r.t - Y]; }
    });
    S.fx = best[0]; S.fy = best[1]; S.oxT = best[2]; S.oyT = best[3];
    S.oxT = cl(X + S.oxT, 8, Math.max(8, innerWidth - S.bw - 8)) - X; S.oyT = cl(Y + S.oyT, 8, Math.max(8, innerHeight - S.bh - 8)) - Y;
  }
  function aim() {
    if (!S.t) return; var a = Math.atan2(S.t.y + S.t.h / 2 - S.ty, S.t.x + S.t.w / 2 - S.tx) * 180 / Math.PI + 90, d = ((a - S.r) % 360 + 540) % 360 - 180; S.rT = S.r + d;
  }
  function kick() { if (!S.raf) S.raf = requestAnimationFrame(tick); }
  function tick(now) {
    S.raf = 0; if (!S.on) return;
    var live = false;
    if (S.glide) {
      var g = S.glide, u = cl((now - g.t0) / g.ms, 0, 1), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, b = Math.sin(Math.PI * e) * g.bow;
      S.x = g.x0 + (S.tx - g.x0) * e + b * g.nx; S.y = g.y0 + (S.ty - g.y0) * e + b * g.ny; if (u >= 1) { S.glide = null; cls('is-there', true); } live = true;
    } else {
      var k = CALM ? 1 : S.mode === 'rest' ? .3 : .34; S.x += (S.tx - S.x) * k; S.y += (S.ty - S.y) * k;
      if (Math.abs(S.tx - S.x) + Math.abs(S.ty - S.y) > .3) live = true; else { S.x = S.tx; S.y = S.ty; }
    }
    side(); aim();
    var q = CALM ? 1 : .24; S.ox += (S.oxT - S.ox) * q; S.oy += (S.oyT - S.oy) * q; if (Math.abs(S.oxT - S.ox) + Math.abs(S.oyT - S.oy) > .3) live = true;
    if (S.rT != null) { S.r += (S.rT - S.r) * (CALM ? 1 : .2); if (Math.abs(S.rT - S.r) > .3) live = true; }
    el.style.transform = 'translate(' + S.x.toFixed(1) + 'px,' + S.y.toFixed(1) + 'px)'; box.style.transform = 'translate(' + S.ox.toFixed(1) + 'px,' + S.oy.toFixed(1) + 'px)'; arrow.style.transform = 'rotate(' + S.r.toFixed(1) + 'deg)';
    if (live) kick();
  }
  function show(v) { if (S.on === v) return; S.on = v; cls('is-on', v); if (v) kick(); else ring.classList.remove('is-on'); }
  function mode(m) { if (S.mode === m) return; S.mode = m; cls('is-follow', m === 'follow'); S.bw = 0; S.glide = null; kick(); }
  function restAt(t, first) {
    var big = t.w > 260 && t.h > 120; S.tx = t.x + (big ? t.w * .5 : Math.min(t.w - 4, t.w * .72)); S.ty = t.y + (big ? t.h * .56 : Math.min(t.h - 3, t.h * .66));
    var dx = S.tx - S.x, dy = S.ty - S.y, L = Math.hypot(dx, dy); cls('is-there', false);
    if (CALM || L < 6) { S.x = S.tx; S.y = S.ty; S.glide = null; cls('is-there', true); }
    else S.glide = { t0: performance.now(), ms: first ? 1150 : cl(L * 1.1, 420, 900), x0: S.x, y0: S.y, bow: cl(L * .12, 0, 70), nx: -dy / L, ny: dx / L };
    kick();
  }
  function ringAt(t, r) {
    if (!t) { ring.classList.remove('is-on'); return; }
    var p = 4; ring.style.cssText = 'left:' + (t.x - p) + 'px;top:' + (t.y - p) + 'px;width:' + (t.w + p * 2) + 'px;height:' + (t.h + p * 2) + 'px;border-radius:' + ((r || 10) + p) + 'px'; ring.classList.add('is-on');
  }
  var quiet = 0;
  function stir() { clearTimeout(quiet); if (el.classList.contains('is-mini')) { cls('is-mini', false); S.bw = 0; kick(); } quiet = setTimeout(function () { if (S.mode === 'follow' && !S.keep) { cls('is-mini', true); S.bw = 0; setTimeout(function () { S.bw = 0; kick(); }, 260); kick(); } }, 4200); }

  W.CUE = { target: function () { return S.t; }, off: function () { show(false); } };
  if (W.FLOW_CONFIG) {
    var start = function () {
      var F = W.FLOW, G = W.GUIDE || {}; if (!F || !F.nextMain) return;
      if (!F.embed && QS.get('cue') !== '1') return;
      var curId = null, curT = null, shownAt = 0, off = false, begun = false, lastRect = '', lastRect0 = '', head = null, outside = false, told = '';
      function tell(a, b, t, f) { if (W.parent === W) return; var k = a + '|' + (b || '') + '|' + (t ? [t.x, t.y, t.w, t.h].map(Math.round).join() : '') + '|' + (f || ''); if (k === told) return; told = k;
        try { W.parent.postMessage({ type: 'proto-cue-say', app: W.FLOW_CONFIG.app, a: a, b: b || '', t: t || null, vw: innerWidth, vh: innerHeight, flag: f || '' }, '*'); } catch (x) {} }
      W.addEventListener('message', function (e) { if (e.data && e.data.type === 'proto-cue') { off = !e.data.on; if (off) { show(false); ringAt(null); tell('', '', null); } else { S.say = ''; curId = null; } }
        if (e.data && e.data.type === 'proto-cue-out') { outside = !!e.data.on && !S.inside; lastRect = ''; if (outside) show(false); } });
      var nextTo = null; nextBtn.addEventListener('click', function () { if (nextTo) { var n = nextTo; nextTo = null; nextBtn.classList.remove('is-on'); F.go(n); } });
      function rectOf(d) { var r = d.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }
      function seen(d, t) {
        var x = t.x + t.w / 2, y = t.y + t.h / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return 'out';
        var a = D.elementsFromPoint(x, y).filter(function (n) { return !nextBtn.contains(n); }); if (!a.length || a[0] === d || d.contains(a[0])) return ''; return a.indexOf(d) >= 0 ? 'under' : 'out';
      }
      function phoneRect() { if (W.FLOW_CONFIG.device !== 'phone') return null; var e = D.querySelector('.fl-shell') || D.querySelector('.fl-screen'); if (!e) return null; var r = e.getBoundingClientRect(); return r.width ? { l: r.left, t: r.top, r: r.right, b: r.bottom } : null; }
      function step() {
        if (off || D.hidden) return;
        var c = F.current(); if (!c) return;
        var key = c.alias || c.id, g = G[key], moved = key !== curId, d = F.busy() ? null : F.nextMain(), h = d && d._hot, wait = !h && F.nextAuto && F.nextAuto();
        if (F.busy()) { nextBtn.classList.remove('is-on'); ringAt(null); cls('is-turn', true); curT = null; S.t = null; tell('', '', null); return; }
        cls('is-turn', false); cls('is-small', innerWidth < 720 && innerWidth > innerHeight); cls('is-phone', W.FLOW_CONFIG.device === 'phone' && innerWidth < 420);
        if (head === null) head = key; else if (head !== key) head = '';
        if (head === key && G._start && G._start[key]) g = G._start[key];
        var t = null, hid = false, ov = null;
        (G._over || []).some(function (o) { var q = D.querySelector(o[0]); if (q && q.getBoundingClientRect().width) { ov = [q, o[1]]; return true; } });
        if (ov) { d = ov[0]; h = { radius: 'half' }; g = ov[1]; t = rectOf(d); wait = false; }
        else if (d) { t = rectOf(d); hid = seen(d, t); if (hid === 'under') { ringAt(null); show(false); S.t = null; curT = null; lastRect = ''; tell('', '', null); return; } }
        S.ph = phoneRect();
        var intro = F.introOn && F.introOn();
        var nx = !d && !wait && G._next && G._next[key]; nextTo = nx ? nx[0] : null; nextBtn.classList.toggle('is-on', !!nx);
        if (nx) { if (nextBtn.firstChild.textContent !== nx[1]) nextBtn.firstChild.textContent = nx[1]; t = rectOf(nextBtn); }
        if (moved) { curId = key; shownAt = Date.now(); lastRect = ''; }
        if (!g) g = c.main == null ? (G._side || ['这是旁边的一条支线', '按 › 回到主线']) : d ? ['点这里，下一步'] : null;
        if (g) say(hid ? (t.y + t.h / 2 > innerHeight / 2 ? '往下滚一点' : '往上滚一点') : g[0], g[1]); else { show(false); ringAt(null); tell('', '', null); return; }
        tell(S.say.split('|')[0], S.say.split('|')[1], t && !hid && !intro ? t : null, !d && wait ? 'wait' : !d && !nx ? 'end' : '');
        cls('is-first', !!d && /^(?:Click here|点这里开始)/.test(g[0]));
        cls('is-wait', !d && !!wait); cls('is-end', !d && !wait && !nx); S.keep = !d;
        S.t = t; curT = t;
        if (moved) { stir(); }
        if (t && !hid && !intro && !(S.inside && S.mode === 'follow' && over(t))) ringAt(t, !h ? Math.min(t.w, t.h) / 2 : h.radius === 'half' ? Math.min(t.w, t.h) / 2 : typeof h.radius === 'number' ? h.radius * t.w / (h.w || t.w) : 10); else ringAt(null);
        cls('is-hit', t && S.inside && over(t));
        if (S.mode === 'rest' && outside) { show(false); lastRect = ''; }
        else if (S.mode === 'rest') {
          var k = t && !hid && !intro ? [t.x, t.y, t.w, t.h].map(Math.round).join() : 'none';
          if (k !== lastRect || !S.on) {
            lastRect = k;
            if (k !== 'none') { if (!begun) { begun = true; S.x = innerWidth / 2; S.y = innerHeight * .52; show(true); restAt(t, true); } else { show(true); restAt(t, false); } }
            else if (moved || !S.on || lastRect0 !== 'none') {
              if (G._low && G._low.indexOf(key) >= 0) { S.tx = innerWidth / 2 - 110; S.ty = innerHeight - 84; S.glide = null; if (!S.on) { S.x = S.tx; S.y = S.ty; } }
              else if (S.ph && innerWidth - S.ph.r > 250) { S.tx = S.ph.r + 14; S.ty = (S.ph.t + S.ph.b) / 2 - 40; S.glide = null; if (!S.on) { S.x = S.tx; S.y = S.ty; } }
              show(true); kick();
            }
            lastRect0 = k;
          }
          cls('is-free', k === 'none');
        } else { cls('is-free', false); show(true); kick(); }
      }
      function over(t) { return S.mx >= t.x && S.mx <= t.x + t.w && S.my >= t.y && S.my <= t.y + t.h; }
      setInterval(step, 110);
      D.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || off) return; S.mx = e.clientX; S.my = e.clientY; S.inside = true; outside = false; S.tx = e.clientX; S.ty = e.clientY; mode('follow'); if (Math.abs(e.movementX) + Math.abs(e.movementY) > 2) stir();
        if (curT) { var o = over(curT); cls('is-hit', o); if (o) ringAt(null); } kick();
      }, true);
      D.documentElement.addEventListener('pointerleave', function () { S.inside = false; clearTimeout(quiet); cls('is-mini', false); mode('rest'); lastRect = ''; cls('is-hit', false); });
      D.addEventListener('scroll', function () { lastRect = S.mode === 'rest' ? lastRect : ''; }, true);
      W.addEventListener('resize', function () { lastRect = ''; S.bw = 0; });
    };
    if (W.FLOW && W.FLOW.current && W.FLOW.current()) start(); else { var n = 0, iv = setInterval(function () { if ((W.FLOW && W.FLOW.current && W.FLOW.current()) || ++n > 100) { clearInterval(iv); start(); } }, 100); }
    return;
  }

  if (HOVER) {
    var PAGE = W.CUE_PAGE || [], now = null;
    var find = function (n) {
      for (; n && n.nodeType === 1 && n !== D.body; n = n.parentElement) {
        if (n.hasAttribute('data-cue')) return { n: n, s: n.hasAttribute('data-cue2') ? [n.getAttribute('data-cue'), n.getAttribute('data-cue2')] : n.getAttribute('data-cue'), img: n.getAttribute('data-cue-img-vs') || n.getAttribute('data-cue-img') || '' };
        if (n.hasAttribute('data-cue-zone')) return { n: n, zone: true };
        for (var i = 0; i < PAGE.length; i++) if (n.matches(PAGE[i][0])) return { n: n, s: typeof PAGE[i][1] === 'function' ? PAGE[i][1](n) : PAGE[i][1] };
      }
      return null;
    };
    cls('is-page', true); mode('follow');
    var imEl = null, imNow = '';
    var pic = function (u) {
      u = u || ''; if (u === imNow) return; imNow = u;
      if (u) { if (!imEl) { imEl = D.createElement('img'); imEl.className = 'cue__im'; imEl.alt = ''; imEl.onload = function () { S.bw = 0; kick(); }; box.insertBefore(imEl, box.firstChild); } imEl.src = u; }
      cls('has-img', !!u); S.bw = 0;
    };
    var ZEL = [].slice.call(D.querySelectorAll('[data-cue-zone]'));
    var zoneAt = function (y) { for (var i = 0; i < ZEL.length; i++) { var r = ZEL[i].getBoundingClientRect(); if (r.height && y >= r.top - 24 && y <= r.bottom + 24) return ZEL[i]; } return null; };
    var ZS = [], zNow = null;
    var zGet = function (w) { for (var i = 0; i < ZS.length; i++) if (ZS[i].w === w) return ZS[i]; return null; };
    var zPaint = function (fr) {
      var z = zGet(fr.contentWindow), d = z && z.d; if (!d || !d.a) { if (S.on) show(false); return; }
      var r = fr.getBoundingClientRect(), k = d.vw ? r.width / d.vw : 1;
      S.t = d.t ? { x: r.left + d.t.x * k, y: r.top + d.t.y * k, w: d.t.w * k, h: d.t.h * k } : null;
      S.ph = { l: r.left, t: r.top, r: r.right, b: r.bottom };
      cls('is-zone', true); cls('is-aimless', !S.t);
      if (!S.on) { S.x = S.tx; S.y = S.ty; S.ox = 16; S.oy = 18; }
      say(d.a, d.b); show(true); kick();
    };
    var zoneMove = function (n, e) {
      var fr = n.querySelector('iframe'); now = null;
      if (!fr || e.target === fr) { zoneOff(); if (S.on) show(false); return; }
      if (zNow !== fr) { zoneOff(); zNow = fr; try { fr.contentWindow.postMessage({ type: 'proto-cue-out', on: true }, '*'); } catch (x) {} }
      zPaint(fr);
    };
    var zoneOff = function () {
      if (!zNow) return; try { zNow.contentWindow.postMessage({ type: 'proto-cue-out', on: false }, '*'); } catch (x) {}
      zNow = null; S.t = null; S.ph = null; cls('is-zone', false); cls('is-aimless', false); S.bw = 0;
    };
    W.addEventListener('message', function (e) {
      if (!e.data || e.data.type !== 'proto-cue-say') return;
      var z = zGet(e.source); if (!z) { z = { w: e.source }; ZS.push(z); } z.d = e.data;
      if (zNow && zNow.contentWindow === e.source) zPaint(zNow);
    });
    var onMove = function (e) {
      if (e.pointerType !== 'mouse') return;
      if (e.buttons) { if (S.on) show(false); return; }
      var hit = find(e.target); S.tx = e.clientX; S.ty = e.clientY; S.t = null;
      if (hit && hit.s && hit.n.hasAttribute('data-cue-x')) {
        var cr = hit.n.getBoundingClientRect(), cp = hit.n.getAttribute('data-cue-x').split(','), cf = (e.clientX - cr.left) / (cr.width || 1);
        if ((cf < +cp[0] || cf > +cp[1]) && !(e.target.closest && e.target.closest('.fts__b'))) hit = null;
      }
      var zn = !hit || hit.zone ? (hit && hit.n) || zoneAt(e.clientY) : null;
      if (zn) { pic(''); zoneMove(zn, e); return; }
      zoneOff();
      if (!hit || !hit.s) { if (S.on) show(false); now = null; return; }
      pic(hit.img);
      if (!S.on) { S.x = S.tx; S.y = S.ty; S.ox = 16; S.oy = 18; }
      var sl = hit.n.matches('.car__s') ? hit.n : hit.n.querySelector('.car__s.is-on'), bt = sl && sl.querySelector('.fts__b, .vhero__b');
      if (bt) { var br = bt.getBoundingClientRect(); S.t = { x: br.left, y: br.top, w: br.width, h: br.height }; }
      var w = Array.isArray(hit.s) ? hit.s : [hit.s, ''];
      say(w[0], w[1] || ''); show(true); kick(); now = hit.n;
    };
    D.addEventListener('pointermove', onMove, true); D.addEventListener('pointerover', onMove, true);
    D.addEventListener('pointerdown', function () { if (S.on) show(false); }, true);
    D.documentElement.addEventListener('pointerleave', function () { zoneOff(); show(false); });
    W.addEventListener('scroll', function () { if (S.on) show(false); }, { passive: true });
  }
})();
