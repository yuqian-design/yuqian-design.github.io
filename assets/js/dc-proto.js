(function () {
  'use strict';
  var BW = 1440, BH = 900, D = document;
  var blocks = [].slice.call(D.querySelectorAll('.dcp[data-src]'));
  if (!blocks.length) return;
  var small = window.matchMedia ? window.matchMedia('(max-width: 720px)') : { matches: false };
  var live = null, timer = 0;

  function fit(d) { if (d._f) d._f.style.transform = 'scale(' + (d._s.clientWidth / BW) + ')'; }
  function later() { if (!timer) timer = setTimeout(sleep, 1500); }
  function stay() { clearTimeout(timer); timer = 0; }
  function sleep() {
    stay(); if (!live) return;
    live.classList.remove('is-live'); if (live._f) live._f.setAttribute('tabindex', '-1'); live = null;
  }
  function keepPage(w) {
    var EP = w.Element.prototype, HP = w.HTMLElement.prototype, focus0 = HP.focus;
    EP.scrollIntoView = function (o) {
      var el = this, doc = el.ownerDocument, box = null, block = (o && typeof o === 'object' && o.block) || (o === false ? 'end' : 'start');
      for (var n = el.parentElement; n && n !== doc.documentElement; n = n.parentElement) {
        var s = w.getComputedStyle(n); if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) { box = n; break; }
      }
      box = box || doc.scrollingElement || doc.documentElement;
      var r = el.getBoundingClientRect(), top = box === doc.scrollingElement ? 0 : box.getBoundingClientRect().top, ch = box === doc.scrollingElement ? w.innerHeight : box.clientHeight;
      var y = r.top - top + box.scrollTop;
      if (block === 'center') y -= (ch - r.height) / 2; else if (block === 'end') y -= ch - r.height;
      else if (block === 'nearest') { if (r.top >= top && r.bottom <= top + ch) return; if (r.bottom > top + ch) y -= ch - r.height; }
      box.scrollTo({ top: Math.max(0, y), behavior: (o && o.behavior) || 'auto' });
    };
    HP.focus = function (o) { var a = { preventScroll: true }; if (o) for (var k in o) a[k] = o[k]; return focus0.call(this, a); };
  }
  function hook(d) {
    try {
      keepPage(d._f.contentWindow);
      var doc = d._f.contentDocument;
      doc.addEventListener('pointermove', function () { if (live === d) stay(); }, true);
      doc.documentElement.addEventListener('mouseleave', function () { if (live === d) later(); });
    } catch (e) {}
  }
  function load(d) {
    if (d._f || small.matches) return;
    var f = D.createElement('iframe');
    f.className = 'dcp__live'; f.title = d.getAttribute('data-title') || ''; f.setAttribute('scrolling', 'no'); f.setAttribute('tabindex', '-1');
    f.addEventListener('load', function () { d.classList.add('is-ready'); hook(d); });
    d._s.insertBefore(f, d._v); d._f = f; fit(d);
    f.src = d.getAttribute('data-src');
  }
  function wake(d) {
    if (small.matches) return;
    if (live !== d) sleep();
    load(d); live = d; d.classList.add('is-live'); d._f.removeAttribute('tabindex');
    try { d._f.focus({ preventScroll: true }); } catch (e) {}
  }

  blocks.forEach(function (d) {
    d._s = d.querySelector('.dcp__stage'); d._v = d.querySelector('.dcp__veil');
    if (d._v) d._v.addEventListener('click', function () { wake(d); });
    var reset = d.querySelector('[data-dcp-reset]');
    if (reset) reset.addEventListener('click', function () {
      if (!d._f) { load(d); return; }
      d.classList.remove('is-ready'); d._f.src = d.getAttribute('data-src');
    });
    if (window.ResizeObserver) new ResizeObserver(function () { fit(d); }).observe(d._s);
    else window.addEventListener('resize', function () { fit(d); });
  });

  D.addEventListener('pointermove', function (e) { if (live && !live._s.contains(e.target)) later(); }, true);

  if ('IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { load(e.target); near.unobserve(e.target); } });
    }, { rootMargin: '600px 0px' });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (live && e.target === live._s && e.intersectionRatio < .5) sleep(); });
    }, { threshold: [0, .5] });
    blocks.forEach(function (d) { if (!d.hasAttribute('data-eager')) near.observe(d); seen.observe(d._s); });
  } else blocks.forEach(load);
  blocks.forEach(function (d) { if (d.hasAttribute('data-eager')) load(d); });
  [].forEach.call(D.querySelectorAll('[data-dct]'), function (box) {
    var tabs = [].slice.call(box.querySelectorAll('.dct__tab')), panes = [].slice.call(box.querySelectorAll('.dct__pane'));
    function pick(i, focus) {
      tabs.forEach(function (t, k) { var on = k === i; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); if (on) t.removeAttribute('tabindex'); else t.setAttribute('tabindex', '-1'); });
      panes.forEach(function (p, k) { if (k === i) p.removeAttribute('hidden'); else { if (live && p.contains(live)) sleep(); p.setAttribute('hidden', ''); } });
      var d = panes[i] && panes[i].querySelector('.dcp'); if (d) { load(d); fit(d); }
      if (focus) tabs[i].focus({ preventScroll: true });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length, j = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i + n - 1) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
        if (j >= 0) { e.preventDefault(); pick(j, true); }
      });
    });
    function fromHash() { var id = location.hash.slice(1); tabs.forEach(function (t, i) { if (id && t.id === id) pick(i); }); }
    window.addEventListener('hashchange', fromHash); fromHash();
  });
  if (small.addEventListener) small.addEventListener('change', function () { if (small.matches) sleep(); else blocks.forEach(function (d) { if (d.hasAttribute('data-eager')) load(d); }); });
})();
