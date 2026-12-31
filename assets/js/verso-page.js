(function () {
  'use strict';
  var D = document, W = window, V = D.querySelector('.v2[data-app="verso"]'), VD = W.VersoDevice;
  if (!V || !VD) return;
  D.documentElement.classList.add('js-v');
  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function seg(p, a, b) { return cl((p - a) / (b - a), 0, 1); }
  function io(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out(t) { return 1 - Math.pow(1 - t, 3); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function CALM() { return VD.calm(); }
  var IMG = VD.img, ROOT = IMG.replace('assets/img/work/verso/v3/', ''), KP = ROOT + 'assets/img/work/verso/kp/';
  function seen(elm, fn, opt) {
    if (!elm || !W.IntersectionObserver) { if (elm) fn(true); return; }
    if (opt && opt.fit) {
      var th = opt.threshold, was = null, steps = [th]; for (var s = 0; s <= 20; s++) steps.push(s / 20);
      new IntersectionObserver(function (es) { es.forEach(function (e) {
        var h = e.boundingClientRect.height, vh = W.innerHeight, on = e.isIntersecting && (th * h > vh * .9 ? e.intersectionRect.height >= vh * .6 : e.intersectionRatio >= th);
        if (on !== was) { was = on; fn(on, e); }
      }); }, { threshold: steps }).observe(elm);
      return;
    }
    new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.isIntersecting, e); }); }, opt || { threshold: .35 }).observe(elm);
  }
  function smooth(y) { W.scrollTo({ top: Math.max(0, Math.round(y)), behavior: CALM() ? 'instant' : 'smooth' }); }

  var content = $('.case-content', V);
  function bleed() {
    var r = content.getBoundingClientRect(), w = D.documentElement.clientWidth;
    content.style.setProperty('--vl', -r.left + 'px'); content.style.setProperty('--vw', w + 'px');
  }
  bleed();

  var frameBox = $('#pframe'), frame = $('iframe', frameBox), cover = $('.pslot--cover > .pslot__screen', V);
  var heroEl = $('#vHero'), hero = VD.make(heroEl, { state: 'pair', face: 'portrait', fields: VD.defaults });
  var stageEl = $('.vstage', V), rigOn = false;
  function hfit() {
    var w = cover.clientWidth, h = cover.clientHeight; if (!w || !h) return;
    var tab = w < 1024, hs = Math.min(h * .88 / 1360, w * (tab ? .57 : .545) / 1480);
    var cx = w * (tab ? .31 : w < 1200 ? .47 : .475), hx = cx - .4305 * 1480 * hs;
    stageEl.style.setProperty('--hs', hs.toFixed(4)); stageEl.style.setProperty('--hx', hx.toFixed(1) + 'px');
    var tx = $('.vstage__txt', stageEl); if (tx && !tab) stageEl.style.setProperty('--tx', Math.max(w * .058, Math.min($('.v2body', V).getBoundingClientRect().left + parseFloat(getComputedStyle($('.v2body', V)).paddingLeft || 0), hx + 150 * hs - 40 - $('.vstage__h', tx).offsetWidth)).toFixed(0) + 'px');
    rig();
  }
  function rig() {
    var win = frame.contentWindow; if (!win) return;
    var on = W.innerWidth >= 768 && !frameBox.classList.contains('is-fixed') && cover.clientHeight > 420;
    if (!on) { rigOn = false; win.postMessage({ type: 'proto-rig', off: true }, '*'); return; }
    var c = cover.getBoundingClientRect(), s = hero.scr.getBoundingClientRect(), w = c.width, h = c.height, tab = w < 1024;
    var ph = Math.min(h * .9, w * (tab ? .42 : .3) * 898 / 426);
    rigOn = true;
    win.postMessage({ type: 'proto-rig', phone: { cx: w * (tab ? .74 : .8), cy: h * .5, h: ph }, dev: { x: s.left - c.left, y: s.top - c.top, w: s.width, h: s.height },
      stand: { V1: '01d', V2: '01d', V3: '01d', V4: '01c', V4b: '01e' } }, '*');
  }
  hfit();
  (function (ph) {
    function on() { hfit(); stageEl.classList.add('is-fit'); }
    if (ph.complete) on(); else { ph.addEventListener('load', on, { once: true }); ph.addEventListener('error', on, { once: true }); }
  })($('.vstage__photo', stageEl));
  if (W.ResizeObserver) new ResizeObserver(hfit).observe(cover); else W.addEventListener('resize', hfit);
  new MutationObserver(rig).observe(frameBox, { attributes: true, attributeFilter: ['class'] });
  W.addEventListener('load', hfit);
  var last = '', pub = false;
  var PAIR = /^00(d|i)/, NOCONN = ['40000287:69599', '40000291:73085'], FIRST = ['00d-first', '01-first', '03-first'];
  function heroTo(a, id) {
    if (a === last) return; var was = last; last = a;
    if (FIRST.indexOf(a) >= 0) pub = false; else if (a === 'V1' || a === '01d') pub = true;
    if (PAIR.test(a) || NOCONN.indexOf(id) >= 0) { if (hero.state !== 'pair') hero.go('pair', 'full'); return; }
    if (/^00/.test(a)) { var dev = unsent ? 'home' : 'card'; if (hero.state !== dev) hero.go(dev, 'full'); return; }
    if (a === 'V4') { hero.go('upd', 'full'); return; }
    if (a === 'V1') { hero.go('card', hero.state === 'qr' ? 'checker' : hero.state === 'upd' ? 'print' : 'full'); return; }
    if (a === 'V2') { hero.go('qr', 'checker'); return; }
    if (a === 'V3' || (a === 'L1' && was === 'V3')) { if (hero.state !== 'nfc') hero.go('nfc', 'ripple'); return; }
    if (a === '08' || a === 'L1' || a === '08b') return;
    var done = ['01d', '01j', '02', '02b', '02c', '02d'].indexOf(a) >= 0, want = (done || pub) && !unsent ? 'card' : 'home';
    if (a === '01e' || a === '01f' || a === '01k' || a === '01i') want = hero.state === 'pair' || hero.state === 'upd' ? want : hero.state;
    if (hero.state !== want) hero.go(want, 'full');
  }
  var FACE = { port: 'portrait', bc1: 'bc1', photo: 'photo' }, heroKey = '', unsent = false;
  function heroCard(c) {
    unsent = !(c && c.d); if (unsent) { pub = false; return; }
    var f = {}, k; for (k in VD.defaults) f[k] = VD.defaults[k];
    f.name = c.d.name; f.title = c.d.job; f.company = c.d.co; f.slogan = c.d.slo; f.nophoto = !c.photo;
    k = JSON.stringify([f, c.face]); if (k === heroKey) return; var first = !heroKey && c.face === 'port' && c.photo && f.name === VD.defaults.name && f.company === VD.defaults.company; heroKey = k;
    hero.ff = f; hero.face = FACE[c.face] || 'portrait';
    if (!first && (hero.state === 'card' || hero.state === 'qr')) hero.go(hero.state, 'full');
  }
  W.addEventListener('message', function (e) {
    if (!frame.contentWindow || e.source !== frame.contentWindow || !e.data || e.data.app !== 'verso') return;
    if (e.data.type === 'proto-rig-ready') rig();
    else if (e.data.type === 'proto-step' && e.data.alias) { heroTo(e.data.alias, e.data.id); if (!rigOn) rig(); }
    else if (e.data.type === 'proto-card') heroCard(e.data.sent);
  });

  var backY = null, backEl = null, left = false, ret2 = el('div', 'ret on-night', '<button type="button" class="ret__go"></button><button type="button" class="ret__x" aria-label="关闭">✕</button>');
  ret2.hidden = true; V.appendChild(ret2);
  var ret1 = V.querySelector('.ret'); if (ret1 === ret2) ret1 = null;
  if (ret1 && W.MutationObserver) new MutationObserver(function () { if (!ret1.hidden) ret2.hidden = true; }).observe(ret1, { attributes: true, attributeFilter: ['hidden'] });
  var area2 = 0;
  function hit2(r, dy) {
    function on(q, m) { return q.width > 0 && q.left < r.right + m && q.right > r.left - m && q.top + dy < r.bottom + m && q.bottom + dy > r.top - m; }
    var els = V.querySelectorAll('button, a[href]'), i, n, pe, pr, rs, q, hit = false; area2 = 0;
    for (i = 0; i < els.length; i++) {
      if (ret2.contains(els[i]) || els[i].closest('[hidden]')) continue;
      q = els[i].getBoundingClientRect(); if (!on(q, 4)) continue;
      hit = true; area2 += Math.max(0, Math.min(q.right, r.right) - Math.max(q.left, r.left)) * Math.max(0, Math.min(q.bottom + dy, r.bottom) - Math.max(q.top + dy, r.top));
    }
    if (hit) return 2;
    var tw = D.createTreeWalker(V, NodeFilter.SHOW_TEXT), rg = D.createRange();
    while ((n = tw.nextNode())) {
      pe = n.parentElement; if (!/\S/.test(n.textContent) || !pe || ret2.contains(n) || pe.closest('[hidden], #pvw')) continue;
      pr = pe.getBoundingClientRect(); if (pr.bottom + dy < r.top - 4 || pr.top + dy > r.bottom + 4) continue;
      rg.selectNodeContents(n); rs = rg.getClientRects();
      for (i = 0; i < rs.length; i++) if (on(rs[i], 4)) return 1;
    }
    return 0;
  }
  function place2() {
    var offs = [24, 12, 0], best = 24, bs = 9, ba = 0, dy = W.scrollY, i, s;
    for (i = 0; i < offs.length; i++) {
      ret2.style.bottom = offs[i] + 'px'; s = hit2(ret2.getBoundingClientRect(), dy);
      if (s === 0) return;
      if (s < bs || (s === 2 && bs === 2 && area2 < ba)) { bs = s; ba = area2; best = offs[i]; }
      if (i === 2 && bs > 0) offs.push(60, 72, 84, 96, 108, 120, 132);
    }
    ret2.style.bottom = best + 'px';
  }
  function openProto(alias, from, name) {
    var win = frame.contentWindow; if (!win) return;
    var full = $('[data-act="full"]', V);
    backY = W.scrollY; backEl = from; left = false;
    win.postMessage({ type: 'proto-go', to: alias }, '*');
    if (W.innerWidth < 768 && full && !full.hidden) { full.click(); return; }
    $('.ret__go', ret2).textContent = '↩ 回到刚才读的地方';
    if (ret1 && !ret1.hidden) { var x1 = ret1.querySelector('.ret__x'); if (x1) x1.click(); }
    ret2.hidden = false; place2(); smooth(0);
  }
  $('.ret__go', ret2).addEventListener('click', function () { ret2.hidden = true; if (backY != null) { W.scrollTo({ top: backY, behavior: 'instant' }); if (backEl) backEl.focus({ preventScroll: true }); } });
  $('.ret__x', ret2).addEventListener('click', function () { ret2.hidden = true; });
  var rz2 = 0;
  W.addEventListener('resize', function () { if (ret2.hidden) return; clearTimeout(rz2); rz2 = setTimeout(function () { if (!ret2.hidden) place2(); }, 120); });
  W.addEventListener('scroll', function () { if (ret2.hidden || backY == null) return; if (W.scrollY <= Math.max(W.innerHeight, backY - 200)) left = true; else if (left) ret2.hidden = true; }, { passive: true });
  V.addEventListener('click', function (e) { var b = e.target.closest('[data-proto]'); if (b) openProto(b.getAttribute('data-proto'), b, (b.querySelector('b') || {}).textContent); });

  W.CUE_PAGE = [
    ['#vAskDev .vd__scr', function () { var a = $('#vAsk'); return a && a.getAttribute('data-q') === '0' ? '左右移，比一比' : ''; }],
    ['.vwall__card', '换成这一款'], ['#vWallRow', '左右拖，换一款'],
    ['.vflip__play', '再放一遍'], ['.vflip__ctl input', '拖着慢慢看'],
    ['#vTapPh .vtap__save', '存进通讯录'], ['#vTapPh', function (n) { return n.classList.contains('is-page') ? '再碰一次' : '拖到 Verso 上碰一下'; }], ['#vTapDev .vd__key', '按侧键，换成二维码'],
    ['.vstrip [data-proto], .vfour [data-proto], .vways [data-proto], .vkw[data-proto]', '点开这一屏']
  ];

  $$('.rv', V).forEach(function (r) { var box = r; seen(box, function (inn) { if (inn) r.classList.add('is-in'); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }); });

  (function () {
    var sec = $('#vAsk'); if (!sec) return;
    var dev = VD.make($('#vAskDev'), { state: 'card', face: 'portrait', fields: VD.defaults }), btns = $$('.vq__b', sec), right = $('.vq__r', sec), path = $('.vq__line path', sec), dot = $('.vq__line circle', sec);
    var color = el('div', 'vq__color'), cf = VD.face('portrait', true, VD.defaults), bar = el('i', 'vq__bar'), tA = el('span', 'vq__tag', '手机上'), tB = el('span', 'vq__tag', '墨水屏上');
    $('.vp', cf).src = IMG + 'persona-color.webp'; color.appendChild(cf); dev.scr.appendChild(color); dev.scr.appendChild(bar); dev.host.appendChild(tA); dev.host.appendChild(tB);
    tA.style.left = '10.33%'; tB.style.right = '16.7%';
    function fitc() { color.style.transform = 'scale(' + dev.scr.clientWidth / 528 + ',' + dev.scr.clientHeight / 792 + ')'; }
    fitc(); if (W.ResizeObserver) new ResizeObserver(function () { fitc(); line(); }).observe(dev.scr);
    var q = 0, vis = false, auto = !CALM(), tmr = 0, loop = 0, hold = false, cut = 50, t0 = 0, raf = 0;
    function setCut(v) { cut = v; dev.scr.style.setProperty('--cut', v + '%'); }
    function sweep(now) {
      raf = 0; if (!vis || q !== 0) return;
      if (!hold) { if (!t0) t0 = now; setCut(50 + 34 * Math.sin((now - t0) / 1500)); }
      raf = W.requestAnimationFrame(sweep);
    }
    dev.scr.addEventListener('pointermove', function (e) { if (q !== 0) return; hold = true; var r = dev.scr.getBoundingClientRect(); setCut(cl((e.clientX - r.left) / r.width * 100, 0, 100)); });
    dev.scr.addEventListener('pointerleave', function () { hold = false; });
    dev.scr.style.touchAction = 'pan-y';
    function line() {
      if (W.innerWidth < 900) { path.setAttribute('d', ''); dot.setAttribute('cx', -9); return; }
      var r = right.getBoundingClientRect(), b = btns[q].querySelector('b').getBoundingClientRect(), s = dev.host.getBoundingClientRect(), sc = dev.scr.getBoundingClientRect();
      var rng = D.createRange(); rng.selectNodeContents(btns[q].querySelector('b')); var tr = rng.getBoundingClientRect();
      var x0 = tr.right - r.left + 16, y0 = b.top + b.height / 2 - r.top, x1, y1;
      if (q === 0) { x1 = sc.left - r.left + 8; y1 = sc.top - r.top + sc.height * .3; }
      else if (q === 1) { x1 = sc.left - r.left + 8; y1 = y0; }
      else { x1 = sc.left - r.left + 8; y1 = sc.top - r.top + sc.height * .78; }
      var mx = s.left - r.left - 28;
      path.setAttribute('d', 'M' + x0 + ' ' + y0 + 'H' + mx + 'V' + y1 + 'H' + x1); dot.setAttribute('cx', x1); dot.setAttribute('cy', y1);
    }
    var ring = ['logo-mark', 'badge', 'portrait'], ri = 0;
    function flip() { if (!vis || q !== 1) return; dev.go('card', 'print', { face: ring[ri++ % ring.length] }); loop = setTimeout(flip, 2900); }
    function show(n) {
      q = n; sec.setAttribute('data-q', n); clearTimeout(loop); t0 = 0;
      btns.forEach(function (b, i) { b.classList.toggle('is-on', i === n); b.setAttribute('aria-pressed', i === n ? 'true' : 'false'); });
      [color, bar, tA, tB].forEach(function (x) { x.style.display = n === 0 ? '' : 'none'; });
      if (n !== 1 && dev.face !== 'portrait') dev.go('card', 'cut', { face: 'portrait' });
      if (n === 0) { if (CALM()) setCut(50); else if (!raf) raf = W.requestAnimationFrame(sweep); }
      if (n === 1) { if (CALM()) dev.set('card', 'logo-mark'); else loop = setTimeout(flip, 350); }
      line(); setTimeout(line, 620);
    }
    function next() { clearTimeout(tmr); if (!auto || !vis) return; tmr = setTimeout(function () { show((q + 1) % 3); next(); }, 5600); }
    btns.forEach(function (b, i) { ['click', 'pointerenter', 'focus'].forEach(function (t) { b.addEventListener(t, function (e) { if (t === 'pointerenter' && e.pointerType !== 'mouse') return; auto = false; clearTimeout(tmr); if (q !== i || t === 'click') show(i); }); }); });
    setCut(50);
    seen(sec, function (inn) { vis = inn; if (inn) { show(q); next(); } else { clearTimeout(tmr); clearTimeout(loop); } }, { threshold: .4, fit: true });
    W.addEventListener('resize', line);
  })();

  var filmTo = null;
  (function () {
    var sec = $('#vFilm'); if (!sec) return;
    var pin = $('.vfilm__pin', sec), obj = $('.vfilm__obj', sec), paper = $('.vfilm__paper', sec), fr = $('.vfilm__frame', sec), beam = $('.vfilm__beam', sec), back = $('.vfilm__back', sec), phone = $('.vfilm__phone', sec);
    var scr = $('.vph__s', phone), imgs = $$('img', scr), covs = $$('.vfilm__cov', scr), chips = $('.vfilm__chips', sec), caps = $$('.vfilm__c', sec), dots = $$('.vfilm__dots button', sec);
    var dev = VD.make($('#vFilmDev'), { state: 'home', face: 'portrait', fields: VD.defaults });
    var last = el('img'); last.alt = '成功：Updated on Verso'; last.src = KP + '01d__40000277-66083__800.webp'; last.loading = 'lazy'; last.setAttribute('data-k', 'done'); scr.insertBefore(last, covs[0]); imgs.push(last);
    var face = VD.face('bc1', true, VD.defaults); paper.appendChild(face);
    var KEYS = ['name', 'title', 'company', 'slogan'], TY = [.339, .442, .545, .648];
    var hl = KEYS.map(function (k) { var h = el('i', 'vfilm__hl'); paper.appendChild(h); return h; });
    var chip = KEYS.map(function (k) { var c = el('span', '', VD.defaults[k]); chips.appendChild(c); return c; });
    var svg = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'vfilm__lead'); svg.setAttribute('aria-hidden', 'true');
    var leads = KEYS.map(function () { var p = D.createElementNS('http://www.w3.org/2000/svg', 'path'); svg.appendChild(p); return p; }); chips.parentNode.insertBefore(svg, chips);
    var G = {}, shown = -1, devCard = false;
    function measure() {
      var w = pin.clientWidth, h = pin.clientHeight, m = w < 768;
      G.w = w; G.h = h; G.ks = m ? Math.min(w * .84 / 792, h * .3 / 528) : Math.min(w * .43 / 792, h * .47 / 528);
      G.kd = m ? Math.min(h * .33 / 540, .72) : Math.min(h * .63 / 540, w * .3 / 400);
      G.ox = obj.offsetLeft; G.oy = obj.offsetTop;
      if (!m) { var cb = caps[4].parentNode; G.kd = Math.min(G.kd, (cb.offsetTop + caps[4].offsetTop - 12 - G.oy) / 270); }
      var ps = scr.getBoundingClientRect(), pr = pin.getBoundingClientRect();
      G.px = ps.left - pr.left; G.py = ps.top - pr.top; G.pw = ps.width; G.ph = ps.height; G.f = G.pw / 402;
      G.src = KEYS.map(function (k, i) {
        var n = face.querySelector('[data-f="' + k + '"]'), fs = parseFloat(getComputedStyle(n).fontSize), rg = D.createRange(); rg.selectNodeContents(n);
        var x = n.offsetLeft, y = n.offsetTop, ww = n.scrollWidth, hh = n.offsetHeight;
        hl[i].style.cssText = 'left:' + (x - 6) + 'px;top:' + (y - 2) + 'px;width:' + (ww + 12) + 'px;height:' + (hh + 4) + 'px;opacity:0';
        return { x: x, y: y, w: ww, h: hh, fs: fs };
      });
      chip.forEach(function (c) { c.style.font = '400 ' + (16 * G.f) + 'px/' + (22 * G.f) + 'px var(--vf-ui)'; });
    }
    function pos(i) {
      var s = G.src[i]; return { x: G.ox + (s.x - 396) * G.ks, y: G.oy + (s.y - 264) * G.ks, k: s.fs * G.ks / (16 * G.f), h: s.h * G.ks };
    }
    function step(p) { return p < .19 ? 0 : p < .37 ? 1 : p < .55 ? 2 : p < .81 ? 3 : 4; }
    function paint(p) {
      var tilt = 1 - io(seg(p, .18, .31)), fl = io(seg(p, .82, .93)), st = step(p), i;
      var fy = Math.sin(p * 20) * 4 * tilt;
      obj.style.transform = 'translateY(' + fy + 'px) rotateX(' + (16 * tilt) + 'deg) rotateY(' + (-24 * tilt + 180 * fl) + 'deg) rotateZ(' + (-9 * tilt) + 'deg)';
      paper.style.transform = 'scale(' + G.ks + ')'; back.style.transform = 'rotateY(180deg) scale(' + mix(G.ks * 1.1, G.kd, fl) + ')';
      var lock = out(seg(p, .09, .18));
      fr.style.opacity = seg(p, .08, .12) * (1 - seg(p, .33, .37)); fr.style.transform = 'translateZ(1px) scale(' + G.ks * mix(1.16, 1.014, lock) + ')';
      var b = seg(p, .38, .52); beam.style.opacity = b > 0 && b < 1 ? 1 : 0; beam.style.transform = 'translateZ(1px) scale(' + G.ks + ')'; beam.style.setProperty('--by', b * 128 + '%');
      for (i = 0; i < 4; i++) {
        var s = G.src[i], u = seg(p, .565 + i * .048, .565 + i * .048 + .10), e = io(u), on = b * 528 * 1.28 > s.y + s.h * .6, A = pos(i), tx = G.px + 33 * G.f, ty = G.py + TY[i] * G.ph - 11 * G.f;
        hl[i].style.opacity = on ? (u > 0 ? 1 - seg(u, .5, 1) * .75 : 1) * (1 - seg(p, .80, .84)) : 0;
        var c = chip[i]; c.style.opacity = u > 0 && u < 1 ? Math.min(1, u * 8) : 0; c.style.setProperty('--pill', 1 - seg(u, .86, 1));
        var ay = A.y + (A.h - 22 * G.f * A.k) / 2;
        c.style.transform = 'translate(' + mix(A.x, tx, e) + 'px,' + (mix(ay, ty, e) - Math.sin(Math.PI * e) * 34) + 'px) scale(' + mix(A.k, 1, e) + ')';
        covs[i].style.opacity = st === 3 && u < 1 ? 1 : 0;
        var lo = u > 0 && p < .815 ? 1 : 0, x0 = A.x + s.w * G.ks + 8, y0 = A.y + A.h / 2, y1 = G.py + TY[i] * G.ph, x1 = G.px + 18 * G.f, mx = mix(x0, x1, .5);
        leads[i].style.opacity = lo * .75; leads[i].setAttribute('d', 'M' + x0 + ' ' + y0 + 'C' + mx + ' ' + y0 + ' ' + mx + ' ' + y1 + ' ' + x1 + ' ' + y1);
      }
      var k = st === 4 ? (p > .935 ? 4 : 3) : st;
      imgs.forEach(function (im, n) { im.classList.toggle('is-on', n === k); });
      if (st !== shown) { shown = st; caps.forEach(function (c, n) { c.classList.toggle('is-on', n === st); }); dots.forEach(function (d, n) { d.classList.toggle('is-on', n === st); }); }
      if (p > .935 && !devCard) { devCard = true; dev.go('card', 'print'); } else if (p < .9 && devCard) { devCard = false; dev.set('home'); }
    }
    function prog() { var r = sec.getBoundingClientRect(), t = r.height - W.innerHeight; return t > 0 ? cl(-r.top / t, 0, 1) : 0; }
    var cur = -1, want = 0, raf = 0;
    function tick() {
      raf = 0; want = prog();
      cur = cur < 0 || CALM() ? want : cur + (want - cur) * .22; if (Math.abs(want - cur) < .0006) cur = want;
      paint(cur); if (cur !== want) raf = W.requestAnimationFrame(tick);
    }
    function kick() { var r = sec.getBoundingClientRect(); if (r.bottom < -200 || r.top > W.innerHeight + 200) return; if (!raf) raf = W.requestAnimationFrame(tick); }
    filmTo = function (p) { var r = sec.getBoundingClientRect(); smooth(W.scrollY + r.top + p * (r.height - W.innerHeight)); };
    dots.forEach(function (d, n) { d.addEventListener('click', function () { filmTo([.04, .31, .46, .78, .985][n]); }); });
    measure(); paint(0);
    W.addEventListener('scroll', kick, { passive: true }); W.addEventListener('resize', function () { measure(); cur = -1; kick(); });
    W.addEventListener('load', function () { measure(); cur = -1; tick(); }); if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { measure(); cur = -1; tick(); });
  })();

  var names = [], onName = [];
  function setName(v, from) {
    VD.fields.name = v || VD.defaults.name;
    names.forEach(function (i) { if (i !== from && i.value !== v) i.value = v; var o = i.parentNode.querySelector('output'); if (o) o.textContent = (v || VD.defaults.name).length + '/20'; });
    onName.forEach(function (f) { f(v, from); });
  }
  function bindName(inp) { if (!inp) return; names.push(inp); inp.addEventListener('input', function () { setName(inp.value, inp); }); }

  (function () {
    var sec = $('#vWall'); if (!sec) return;
    var row = $('#vWallRow'), dev = VD.make($('#vWallDev'), { state: 'card', face: 'portrait' }), lab = $('.vwall__ft p', sec), N = VD.faces.length, cur = 0, t = 0;
    var cards = VD.faces.map(function (f, i) {
      var c = el('div', 'vwall__card' + (f.o === 'l' ? ' is-l' : '')); c.appendChild(VD.face(f.id, true)); c.setAttribute('aria-hidden', 'true');
      c.addEventListener('click', function () { if (!moved) to(i); }); row.appendChild(c); return c;
    });
    function lay() {
      var cw = dev.host.offsetWidth || 340, ck = cw * .73 / 528, gap = cw * .09; row.style.setProperty('--ck', ck);
      var order = cards.map(function (c, i) { var d = ((i - cur) % N + N) % N; return d > N / 2 ? d - N : d; });
      [1, -1].forEach(function (sg) {
        var x = cw * .5 + gap * 1.2;
        for (var n = 1; n <= Math.floor(N / 2); n++) {
          var i = order.indexOf(sg * n); if (i < 0) continue;
          var sc = 1 - n * .06, w = (VD.faces[i].o === 'l' ? 792 : 528) * ck * sc;
          cards[i].style.transform = 'translate(-50%,-50%) translateX(' + sg * (x + w / 2) + 'px) scale(' + sc + ')'; cards[i].style.opacity = n > 4 ? 0 : 1 - (n - 1) * .22; cards[i].style.zIndex = 10 - n; cards[i].style.pointerEvents = n > 4 ? 'none' : '';
          x += w + gap;
        }
      });
      cards[cur].style.transform = 'translate(-50%,-50%) translateX(0) scale(.94)'; cards[cur].style.opacity = 0; cards[cur].style.pointerEvents = 'none';
    }
    function to(i, quiet) {
      cur = (i % N + N) % N; lay(); lab.innerHTML = '<b>' + VD.faces[cur].n + '</b> · ' + (cur + 1) + ' / ' + N;
      if (!quiet) dev.go('card', 'print', { face: VD.faces[cur].id, speed: 1.5 });
    }
    $$('.varr', sec).forEach(function (b) { b.addEventListener('click', function () { stop(); to(cur + +b.getAttribute('data-d')); }); });
    var x0 = 0, down = false, moved = false;
    row.addEventListener('pointerdown', function (e) { down = true; moved = false; x0 = e.clientX; stop(); });
    W.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - x0; if (Math.abs(dx) > 8) { moved = true; row.classList.add('is-drag'); } if (Math.abs(dx) > 90) { to(cur + (dx < 0 ? 1 : -1)); x0 = e.clientX; } });
    ['pointerup', 'pointercancel'].forEach(function (t) { W.addEventListener(t, function () { if (!down) return; down = false; row.classList.remove('is-drag'); setTimeout(function () { moved = false; }, 0); }); });
    var wx = 0, wt = 0;
    row.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); stop(); wx += e.deltaX; clearTimeout(wt); wt = setTimeout(function () { wx = 0; }, 160); if (Math.abs(wx) > 70) { to(cur + (wx > 0 ? 1 : -1)); wx = 0; } }, { passive: false });
    var auto = !CALM(), tm = 0, vis = false;
    function stop() { auto = false; clearTimeout(tm); }
    function run() { clearTimeout(tm); if (auto && vis) tm = setTimeout(function () { to(cur + 1); run(); }, 3200); }
    seen(row, function (inn) { vis = inn; if (inn) run(); else clearTimeout(tm); }, { threshold: .5 });
    bindName($('#vName'));
    $('#vName').addEventListener('focus', function () { stop(); });
    onName.push(function () { VD.refresh(row, dev.host); clearTimeout(t); t = setTimeout(function () { if (dev.state === 'card') dev.go('card', 'print', { speed: 1.3 }); }, 620); });
    lay(); to(0, true); W.addEventListener('resize', lay); W.addEventListener('load', lay);
  })();

  var SHOTS = {"in": [{"s": "05-files", "f": "05-files__40000334-73251", "t": "从文件导入", "c": "从文件选图：不是图片的文件直接灰掉，标 Not supported。"}, {"s": "05h", "f": "05h__40000772-261838", "t": "选了不支持的文件", "c": "选了非图片文件：弹窗写明只收 JPG、PNG、HEIC，可换一个。"}, {"s": "05r", "f": "05r__40000772-277817", "t": "扫 LinkedIn 二维码填链接", "c": "扫 LinkedIn 二维码：认出主页链接，Add link 一键填上。"}, {"s": "05m", "f": "05m__40000772-277361", "t": "Auto-Cut 没找到边", "c": "Auto-Cut 找不到名片边缘：可以 Retake，也能照原样读。"}, {"s": "05e", "f": "05e__40000334-73008", "t": "没读出来：重拍或换一张", "c": "没读出来：提示拍正、光线亮些，可 Try Again 或换一张。"}, {"s": "05k", "f": "05k__40000772-273856", "t": "只认出一部分", "c": "只认出一部分：没找到的字段下写 Not found in the photo。"}, {"s": "03j", "f": "03j__40000770-160383", "t": "说出来填 · 聆听中", "c": "不想打字就说：Bio 边说边出字，Tap to finish 收尾。"}, {"s": "03k", "f": "03k__40000772-174461", "t": "说出来填 · 已填，可撤销", "c": "说完自动去掉 um、理顺句子，标 Added by voice，能 Undo。"}, {"s": "04b", "f": "04b__40000334-72718", "t": "✦ Find my logo", "c": "没有 Logo：AI 按公司名找出三版，并给出灰阶后的样子。"}, {"s": "03f", "f": "03f__40000277-66397", "t": "Slogan 超字数 · ✦ Fit to 20", "c": "Slogan 超字数：标红显示 37/20，✦ Fit to 20 一键压短。"}], "pub": [{"s": "03", "f": "03__40000277-66259", "t": "编辑页：模板和信息同页", "c": "模板和信息在同一页：上面左右滑着选卡面，下面直接改字。"}, {"s": "03e", "f": "03e__40000277-66370", "t": "Name 为空", "c": "Name 没填：输入框变红，提示 Enter a name to continue。"}, {"s": "01i", "f": "01i__40000277-67281", "t": "模板缺 Logo，Update 不能按", "c": "模板要 Logo 但还没加：卡面下标红提示，Update 先按不了。"}, {"s": "01f", "f": "01f__40000277-66122", "t": "设备没连上", "c": "Verso 没连上：卡面变暗，按钮换成 Connect Verso。"}, {"s": "V4b", "f": "V4b__40000772-192413", "t": "设备上没更新成功", "c": "设备没更新成功：屏上卡面右下角标出 Not updated。"}], "share": [{"s": "V3", "f": "V3__40000277-66830", "t": "碰一碰 Verso：对方手机打开", "c": "对方手机碰一下 Verso：屏上写 Opened on their phone。"}, {"s": "V2", "f": "V2__40000277-66826", "t": "设备上亮出二维码", "c": "设备亮出二维码：对方扫码或碰一下，就能存下名片。"}, {"s": "02d", "f": "02d__40000277-67078", "t": "Apple Wallet：只放二维码", "c": "没带 Verso：用 Apple Wallet 里的二维码，链接变了它也变。"}, {"s": "02b", "f": "02b__40000277-66172", "t": "Opens：存联系人", "c": "让对方直接存联系人：Opens 选 Contact，碰或扫都行。"}, {"s": "02c", "f": "02c__40000277-66201", "t": "Opens：自定义链接", "c": "让对方直接去官网：Opens 选 Custom Link，碰或扫都打开它。"}, {"s": "08b", "f": "08b__40000277-67352", "t": "旧链接失效", "c": "对方点开旧链接：页面说链接已失效，提示去要最新的名片。"}]};
  $$('[data-strip]', V).forEach(function (box) {
    var L = SHOTS[box.getAttribute('data-strip')] || []; if (!L.length) { box.remove(); return; }
    box.innerHTML = '<div class="vstrip__h"><p>其他情况（' + L.length + '）</p><span>点一张，在上方原型里打开</span></div><ul class="vstrip__row" tabindex="0" role="region" aria-label="其他情况，可左右滑">' + L.map(function (s) {
      return '<li data-s="' + s.s + '"><button type="button" data-proto="' + s.s + '"><span class="vstrip__i"><img src="' + KP + s.f + '__400.webp" srcset="' + KP + s.f + '__400.webp 402w, ' + KP + s.f + '__800.webp 804w" sizes="196px" width="402" height="874" loading="lazy" decoding="async" alt=""></span><b>' + s.t + '</b><small>' + s.c + '</small></button></li>';
    }).join('') + '</ul>';
  });

  V.addEventListener('click', function (e) {
    var a = e.target.closest('.vkw'); if (!a) return; e.preventDefault();
    var f = a.getAttribute('data-film'), sh = a.getAttribute('data-shot');
    if (f && filmTo) { filmTo(+f); return; }
    var box = $(a.getAttribute('href')); if (!box) return;
    smooth(W.scrollY + box.getBoundingClientRect().top - Math.max(40, (W.innerHeight - box.offsetHeight) / 2));
    if (sh) { var li = $('[data-s="' + sh + '"]', box), r = $('.vstrip__row', box); if (li && r) { r.scrollTo({ left: li.offsetLeft - r.offsetLeft - 24, behavior: CALM() ? 'auto' : 'smooth' }); li.classList.add('is-call'); setTimeout(function () { li.classList.remove('is-call'); }, 2600); } }
  });

  (function () {
    var sec = $('#vSync'); if (!sec) return;
    var a = VD.make($('#vSyncA'), { state: 'card', face: 'text' }), b = VD.make($('#vSyncB'), { state: 'card', face: 'text' }), inp = $('#vSyncIn'), nA = $$('.vsync__n i', sec)[0], nB = $$('.vsync__n i', sec)[1], up = $('.vupd', sec), msg = $('.vsync__m', sec);
    var ca = 0, cb = 0, dirty = false, demo = 0, used = false, mid = false, pre = '', full = '';
    function mark(d) { dirty = d; up.setAttribute('aria-disabled', d ? 'false' : 'true'); if (d) { msg.className = 'vsync__m'; msg.textContent = 'Changes not yet on Verso'; } }
    function typed() { ca++; nA.textContent = ca; a.go('card', CALM() ? 'cut' : 'full'); mark(true); }
    var nth = 0;
    function update() { if (!dirty) return; mark(false); cb++; nB.textContent = cb; up.textContent = 'Updating…'; var k = ++nth; b.go('card', 'print').then(function (done) { if (k !== nth) return; up.textContent = 'Update on Verso'; if (!done || dirty) return; msg.className = 'vsync__m is-ok'; msg.textContent = 'Updated on Verso'; }); }
    up.addEventListener('click', function () { stop(true); update(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); update(); } });
    onName.push(function (v, from) { if (from === inp || from === 'demo') { typed(); return; } if (used) return; if (mid) { mid = false; clearTimeout(demo); } a.set('card', 'text'); b.set('card', 'text'); ca = cb = 0; nA.textContent = nB.textContent = '0'; mark(false); msg.textContent = ''; });
    function stop(fin) {
      used = true; clearTimeout(demo); if (!mid) return; mid = false;
      if (fin === true) { if (VD.fields.name !== full) { inp.value = full; setName(full, 'demo'); ca = full.length; nA.textContent = ca; } return; }
      setName(pre, 'back'); a.set('card', 'text'); b.set('card', 'text'); ca = cb = 0; nA.textContent = nB.textContent = '0'; mark(false); msg.textContent = '';
    }
    inp.addEventListener('pointerdown', stop); inp.addEventListener('focus', function () { if (!used) { stop(); } });
    D.addEventListener('focusin', function (e) { if (mid && e.target !== inp && names.indexOf(e.target) >= 0) { mid = false; clearTimeout(demo); setName(pre, 'back'); } });
    bindName(inp);
    function play() {
      var txt = VD.fields.name, i = 0; pre = inp.value; full = txt; mid = true; ca = cb = 0; nA.textContent = nB.textContent = '0';
      (function ch() {
        if (used) return;
        if (i < txt.length) { i++; inp.value = txt.slice(0, i); VD.fields.name = inp.value; setName(inp.value, 'demo'); demo = setTimeout(ch, 440); }
        else demo = setTimeout(function () { if (!used) { mid = false; update(); demo = setTimeout(function () { if (!used) used = true; }, 100); } }, 700);
      })();
    }
    var once = false;
    seen($('.vsync__g', sec), function (inn) { if (inn && !once && !used) { once = true; if (CALM()) { nA.textContent = '14'; nB.textContent = '1'; } else demo = setTimeout(play, 600); } }, { threshold: .6, fit: true });
  })();

  (function () {
    var sec = $('#vFlip'); if (!sec) return;
    var dev = VD.make($('#vFlipDev'), { state: 'card', face: 'logo-mark', fields: VD.defaults }), rg = $('input', sec), ou = $('output', sec), li = $$('.vflip__l li', sec), pb = $('.vflip__play', sec), raf = 0, u = 0, on = false;
    dev.hold(VD.face('logo-mark', false, VD.defaults), VD.face('portrait', false, VD.defaults), 'print');
    function set(v) {
      u = cl(v, 0, 1); var t = u * 1.4; dev.seek(u); rg.value = Math.round(u * 1000); rg.style.setProperty('--u', u * 100 + '%'); ou.textContent = t.toFixed(2) + ' s'; rg.setAttribute('aria-valuetext', t.toFixed(2) + ' 秒');
      var k = 0; li.forEach(function (l, i) { if (t + .001 >= +l.getAttribute('data-t')) k = i; }); li.forEach(function (l, i) { l.classList.toggle('is-on', i === k); });
    }
    function play() { W.cancelAnimationFrame(raf); var t0 = 0; on = true; (function f(now) { if (!on) return; if (now) { if (!t0) t0 = now; set((now - t0) / 5600); } if (u < 1 || !now) raf = W.requestAnimationFrame(f); else on = false; })(0); }
    function stop() { on = false; W.cancelAnimationFrame(raf); }
    rg.addEventListener('input', function () { stop(); set(rg.value / 1000); }); pb.addEventListener('click', play);
    li.forEach(function (l) { l.addEventListener('click', function () { stop(); set(+l.getAttribute('data-t') / 1.4 + .03); }); });
    set(CALM() ? .42 : 0); var once = false; seen(sec, function (inn) { if (inn && !once && !CALM()) { once = true; setTimeout(play, 500); } if (!inn) stop(); }, { threshold: .55, fit: true });
  })();

  (function () {
    var sec = $('#vTap'); if (!sec) return;
    var dev = VD.make($('#vTapDev'), { state: 'card', face: 'portrait', key: true, fields: VD.defaults }), ph = $('#vTapPh'), save = $('.vtap__save', sec), st = $('.vtap__st', sec), arc = $('.vtap__arc', sec), map = $$('.vtap__map button', sec);
    var base = 'card', idle = 0, back = 0, busy = false;
    function light(s) { var end = s === 'end'; map.forEach(function (m) { m.classList.toggle('is-on', end ? m.hasAttribute('data-end') : !m.hasAttribute('data-end') && m.getAttribute('data-s') === s); }); }
    function state(s, how) { dev.go(s, how); light(s); clearTimeout(idle); if (s === 'qr') idle = setTimeout(function () { base = 'card'; state('card', 'full'); }, 30000); }
    function key() { dev.host.classList.remove('is-hint'); if (dev.state === 'nfc') { busy = false; clearTimeout(back); } base = base === 'qr' ? 'card' : 'qr'; state(base, base === 'qr' ? 'checker' : 'full'); }
    dev.key.addEventListener('click', key);
    function touch() {
      if (busy) return; busy = true; arc.style.opacity = 0; sec.classList.remove('is-saved');
      sec.classList.remove('is-touch'); void sec.offsetWidth; sec.classList.add('is-touch');
      state('nfc', 'ripple'); clearTimeout(back);
      ph.classList.remove('is-open'); setTimeout(function () { ph.classList.add('is-page'); }, 460); setTimeout(function () { ph.classList.add('is-open'); }, CALM() ? 460 : 1250);
      back = setTimeout(function () { busy = false; dev.go(base, 'full'); light(base === 'card' ? 'end' : base); }, 5200);
    }
    function home() { ph.style.setProperty('--dx', '0px'); ph.style.setProperty('--dy', '0px'); ph.style.setProperty('--rot', ph.classList.contains('is-page') || busy ? '0deg' : '7deg'); }
    function near() { var p = ph.getBoundingClientRect(), d = dev.host.getBoundingClientRect(); return p.left < d.right - d.width * .16 && p.bottom > d.top && p.top < d.bottom; }
    var sx = 0, sy = 0, drag = false, mv = false, hit = false;
    ph.addEventListener('pointerdown', function (e) { if (e.target === save) return; drag = true; mv = hit = false; if (!busy) { ph.classList.remove('is-page', 'is-open'); sec.classList.remove('is-saved'); } sx = e.clientX; sy = e.clientY; ph.classList.add('is-drag'); try { ph.setPointerCapture(e.pointerId); } catch (x) {} });
    ph.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) mv = true; ph.style.setProperty('--dx', dx + 'px'); ph.style.setProperty('--dy', dy + 'px'); ph.style.setProperty('--rot', cl(7 + dx / 40, -6, 9) + 'deg'); if (!hit && near()) { hit = true; touch(); } });
    function upp() { if (!drag) return; drag = false; ph.classList.remove('is-drag'); if (!mv) auto(); else setTimeout(home, hit ? 420 : 0); }
    ph.addEventListener('pointerup', upp); ph.addEventListener('pointercancel', upp);
    function auto() { if (busy) return; var p = ph.getBoundingClientRect(), d = dev.host.getBoundingClientRect(); ph.style.setProperty('--dx', (d.right - d.width * .22 - p.left) + 'px'); ph.style.setProperty('--dy', '-12px'); ph.style.setProperty('--rot', '-3deg'); setTimeout(touch, CALM() ? 0 : 420); setTimeout(home, CALM() ? 200 : 1250); }
    ph.addEventListener('keydown', function (e) { if (e.target !== ph) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auto(); } });
    save.addEventListener('click', function (e) { e.stopPropagation(); sec.classList.add('is-saved'); save.blur(); });
    map.forEach(function (m) { m.addEventListener('click', function () { var s = m.getAttribute('data-s'); if (s === 'nfc') { auto(); return; } base = s; busy = false; clearTimeout(back); state(s, s === 'qr' ? 'checker' : 'full'); }); });
    seen(st, function (inn) { if (inn) setTimeout(function () { if (dev.state === 'card' && !busy) dev.host.classList.add('is-hint'); }, 2600); }, { threshold: .5 });
  })();

  (function () {
    var sec = $('#vEnd'); if (!sec) return; var im = $('img', sec);
    function f() { if (CALM()) return; var r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > W.innerHeight) return; var u = (r.top + r.height / 2 - W.innerHeight / 2) / W.innerHeight; im.style.setProperty('--py', (u * -5.5).toFixed(2) + '%'); }
    W.addEventListener('scroll', f, { passive: true }); f();
  })();

  W.addEventListener('resize', bleed); W.addEventListener('load', bleed);
  if (W.ResizeObserver) new ResizeObserver(bleed).observe(V);
})();
