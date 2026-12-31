(function () {
  'use strict';
  var W = window, D = document, CALM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IO = 'IntersectionObserver' in W;
  var FINE = W.matchMedia && W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function each(sel, fn, root) { [].forEach.call((root || D).querySelectorAll(sel), fn); }
  function noop() {}

  each('[data-car]', function (car) {
    var tr = car.querySelector('.car__track'); if (!tr) return;
    var S = [].slice.call(tr.children), n = S.length, i = 0, seen = !IO, hold = false, timer = 0, to = -1, far = 0, mv = 0, zt = 0;
    if (n < 2) { car.classList.add('is-one'); return; }
    var zh = (D.documentElement.lang || 'zh').slice(0, 2), T = zh === 'en' ? ['Previous', 'Next', 'Slide '] : zh === 'de' ? ['Zurück', 'Weiter', 'Bild '] : ['上一张', '下一张', '第 '], U = zh === 'zh' ? ' 张' : '';
    var nav = D.createElement('div'); nav.className = 'car__nav';
    var dots = S.map(function (s, k) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'car__dot'; b.setAttribute('aria-label', T[2] + (k + 1) + U);
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(k); rest(); }); nav.appendChild(b); return b;
    });
    function arrow(dir) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'car__ar car__ar--' + (dir < 0 ? 'prev' : 'next'); b.setAttribute('aria-label', T[dir < 0 ? 0 : 1]);
      b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' + (dir < 0 ? 'M12 4l-6 6 6 6' : 'M8 4l6 6-6 6') + '"/></svg>';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (dir < 0 && cover && i === 0) { nx.focus({ preventScroll: true }); return; } if (e.detail && (!e.pointerType || e.pointerType === 'mouse')) zt = Date.now(); go(i + dir); rest(); }); car.appendChild(b); return b;
    }
    var cover = !car.hasAttribute('data-car-zones'), pv = arrow(-1), nx = arrow(1); car.appendChild(nav);
    if (FINE && car.hasAttribute('data-car-zones')) {
      car.classList.add('car--zones'); var zNow = '';
      var zone = function (e) {
        var t = e.target; if (!t || !t.closest || t.closest('button, .car__nav, [data-nozone], .fts__b')) return '';
        var r = car.getBoundingClientRect(), f = (e.clientX - r.left) / (r.width || 1);
        return f < 1 / 3 ? 'l' : f > 2 / 3 ? 'r' : 'c';
      };
      var setZ = function (z) { if (z === zNow) return; zNow = z; if (z) car.setAttribute('data-zone', z); else car.removeAttribute('data-zone'); };
      var onBtn = function (e) {
        if (Math.abs(tr.scrollLeft - (S[i].offsetLeft - S[0].offsetLeft)) > 2) return false;
        return [].some.call(S[i].querySelectorAll('.fts__b, .prs__logo'), function (b) { var r = b.getBoundingClientRect(); return r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      };
      car.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var o = onBtn(e); car.classList.toggle('is-onbtn', o); setZ(o ? '' : zone(e)); });
      car.addEventListener('pointerleave', function () { car.classList.remove('is-onbtn'); setZ(''); });
      car.addEventListener('click', function (e) {
        if (!e.detail || (e.pointerType && e.pointerType !== 'mouse')) return;
        var z = zone(e); if (z === 'l' || z === 'r') { e.preventDefault(); zt = Date.now(); go(i + (z === 'l' ? -1 : 1)); rest(); }
      });
      car.addEventListener('click', function (e) {
        if (!e.detail || (e.pointerType && e.pointerType !== 'mouse')) return;
        var t = e.target, dt = Date.now() - zt; if (dt > 1500 || !t || !t.closest || !t.closest('.fts__b, .prs__logo')) return;
        if (dt > 500 && Math.abs(tr.scrollLeft - (S[i].offsetLeft - S[0].offsetLeft)) <= 2 && Date.now() - mv > 250) return;
        var r = car.getBoundingClientRect(), f = (e.clientX - r.left) / (r.width || 1); if (f >= 1 / 3 && f <= 2 / 3) return;
        e.preventDefault(); e.stopPropagation(); zt = Date.now(); go(i + (f < 1 / 3 ? -1 : 1)); rest();
      }, true);
    }
    function paint() {
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      S.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      car.setAttribute('data-at', i);
      car.classList.toggle('is-first', to < 0 ? i === 0 : to === 0);
      if (cover) pv.tabIndex = i === 0 ? -1 : 0;
      if (cover && i === 0 && D.activeElement === pv) nx.focus({ preventScroll: true });
    }
    var fx = 0;
    function settle(ms) { clearTimeout(fx); fx = setTimeout(function () { to = -1; car.classList.toggle('is-first', i === 0); }, ms); }
    function go(k) {
      k = (k % n + n) % n; to = k; far = 1e9;
      car.classList.toggle('is-first', !k);
      settle(400);
      tr.scrollTo({ left: S[k].offsetLeft - S[0].offsetLeft, behavior: CALM ? 'auto' : 'smooth' });
    }
    function at() { var x = tr.scrollLeft + tr.clientWidth / 2, b = 0, d = 1e9; S.forEach(function (s, k) { var c = s.offsetLeft - S[0].offsetLeft + s.offsetWidth / 2, v = Math.abs(c - x); if (v < d) { d = v; b = k; } }); return b; }
    tr.addEventListener('scroll', function () {
      var k = at(); mv = Date.now(); settle(160);
      if (to >= 0) { var d = Math.abs(tr.scrollLeft - (S[to].offsetLeft - S[0].offsetLeft)); if (d < far) far = d; else if (d > far + 24) { to = -1; car.classList.toggle('is-first', i === 0); } }
      if (k !== i) { i = k; paint(); if (k === to) to = -1; rest(); }
    }, { passive: true });
    function rest() {
      clearTimeout(timer); if (CALM || car.hasAttribute('data-car-still')) return;
      timer = setTimeout(function () { if (seen && !hold && !D.hidden) go(i + 1); rest(); }, +(S[i].getAttribute('data-ms') || car.getAttribute('data-ms') || 5200));
    }
    car.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold = true; });
    car.addEventListener('pointerleave', function () { hold = false; rest(); });
    car.addEventListener('focusin', function () { hold = true; }); car.addEventListener('focusout', function () { hold = false; rest(); });
    car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { go(i + 1); rest(); } else if (e.key === 'ArrowLeft') { go(i - 1); rest(); } });
    if (IO) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) rest(); }, { threshold: .5 }).observe(car);
    paint(); rest();
  });

  each('[data-prs]', function (p) {
    var B = [].slice.call(p.querySelectorAll('.prs__logo')), Q = [].slice.call(p.querySelectorAll('.prs__q')); if (B.length < 2) return;
    var k = 0, t = 0, hv = 0, own = false, was = null, slide = p.closest ? p.closest('.car__s') : null;
    function pick(n, user) {
      k = (n % B.length + B.length) % B.length;
      B.forEach(function (b, j) { b.classList.toggle('is-on', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
      Q.forEach(function (q, j) { q.classList.toggle('is-on', j === k); });
      if (user) { own = true; clearTimeout(t); }
    }
    function tick() {
      clearTimeout(t); if (CALM || own) return;
      t = setTimeout(function () { var hov = false; try { hov = p.matches(':hover'); } catch (x) {} if ((!slide || slide.classList.contains('is-on')) && !hov && !D.hidden) pick(k + 1); tick(); }, 3500);
    }
    B.forEach(function (b, j) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); pick(j, true); });
      b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(hv); hv = setTimeout(function () { pick(j, true); }, 110); });
      b.addEventListener('pointerleave', function () { clearTimeout(hv); });
      b.addEventListener('focus', function () { try { if (b.matches(':focus-visible')) pick(j, true); } catch (x) {} });
    });
    if (slide && 'MutationObserver' in W) new MutationObserver(function () {
      var on = slide.classList.contains('is-on'); if (on === was) return; was = on;
      if (on) { if (!own) pick(0); tick(); } else { clearTimeout(t); own = false; }
    }).observe(slide, { attributes: true, attributeFilter: ['class'] });
    tick();
  });

  var ab = D.getElementById('about');
  if (ab && FINE && IO) {
    var io2 = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return; io2.disconnect();
      each('[data-cue-img]', function (n) { var u = n.getAttribute('data-cue-img-vs') || n.getAttribute('data-cue-img'); if (u) { var im = new Image(); im.src = u; } }, ab);
    }, { rootMargin: '400px' });
    io2.observe(ab);
  }

  each('[data-vhero]', function (h) {
    var a = h.querySelector('video[data-intro]'), b = h.querySelector('video[data-loop]'); if (!a || !b || CALM) return;
    var began = false, looped = false, on = false, cut = +(h.getAttribute('data-cut') || 2.85);
    function playLoop() { var p = b.play(); if (p && p.catch) p.catch(function (e) { if (!e || e.name !== 'AbortError') h.classList.add('is-still'); }); }
    function toLoop() { if (looped) return; looped = true; h.classList.add('is-loop'); if (!IO || (on && !D.hidden)) playLoop(); }
    function start() {
      if (!began) { began = true; a.src = a.getAttribute('data-src'); b.src = b.getAttribute('data-src'); b.load(); h.classList.add('is-live'); setTimeout(toLoop, 4500); }
      if (looped) { playLoop(); return; }
      var p = a.play(); if (p && p.catch) p.catch(function (e) { if (!e || e.name !== 'AbortError') toLoop(); });
    }
    function stop() { a.pause(); b.pause(); }
    a.addEventListener('timeupdate', function () { if (a.currentTime >= cut) toLoop(); });
    a.addEventListener('ended', toLoop); a.addEventListener('error', toLoop);
    b.addEventListener('playing', function () { h.classList.remove('is-still'); });
    if (!IO) { start(); return; }
    new IntersectionObserver(function (es) { var e = es[es.length - 1]; on = e.isIntersecting && e.intersectionRatio >= .4; if (on) start(); else stop(); }, { threshold: [0, .4, .75] }).observe(h);
    D.addEventListener('visibilitychange', function () { if (D.hidden) stop(); else if (on) start(); });
  });
})();
