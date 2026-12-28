(function () {
  'use strict';
  var D = document, W = window;
  var CALM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = W.matchMedia ? W.matchMedia('(max-width: 720px)') : { matches: false };
  try { var tm = /[?&]t=(serif|sys|dm)\b/.exec(W.location.search), dvp = tm && D.querySelector('.dv'); if (dvp) { if (tm[1] === 'dm') dvp.removeAttribute('data-type'); else dvp.setAttribute('data-type', tm[1]); } } catch (e) {}

  function style(doc, css) {
    try { if (doc.querySelector('style[data-dv]')) return; var s = doc.createElement('style'); s.setAttribute('data-dv', ''); s.textContent = css; doc.head.appendChild(s); } catch (e) {}
  }

  var marked = [].slice.call(D.querySelectorAll('.pl--mark'));
  function count(fig) {
    var b = fig.querySelector('[data-count]'); if (b) b.textContent = +b.getAttribute('data-count') || 0;
  }
  if (marked.length) {
    if ('IntersectionObserver' in W) {
      var mio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          mio.unobserve(e.target);
          setTimeout(function () { e.target.classList.add('is-in'); setTimeout(function () { count(e.target); }, 240); }, 180);
        });
      }, { threshold: .4 });
      marked.forEach(function (m) { mio.observe(m); });
    } else marked.forEach(function (m) { m.classList.add('is-in'); });
  }

  var LVCSS =
    'html,body{overflow:hidden!important}' +
    '.c1-main .scroll{overflow:hidden!important}' +
    '.c1-content>.c1-cards~*{visibility:hidden!important}' +
    '.screen[data-screen="C1"]{min-height:0!important}' +
    '@media (max-width:1041px){.top .iconbtn{display:none}}@media (max-width:953px){.top .betbar__sep,.top .betbar__pend,.top .betbar>svg{display:none}}' +
    '.c-toaster{top:80px!important;bottom:auto!important;right:16px!important;transform:translateY(-12px)}.c-toaster.on{transform:none}' +
    '@keyframes dvxp{0%{box-shadow:0 0 0 0 rgba(0,128,167,.7)}70%{box-shadow:0 0 0 12px rgba(0,128,167,0)}100%{box-shadow:0 0 0 0 rgba(0,128,167,0)}}' +
    '.dvx-next{animation:dvxp 1.9s ease-out infinite}' +
    'summary.dvx-next{animation:dvxp 1.9s ease-out infinite;border-radius:8px;outline:2px solid rgba(0,128,167,.95);outline-offset:4px}' +
    '#cfScope.dvx-next{border-radius:10px;outline:2px solid rgba(0,128,167,.95);outline-offset:2px}' +
    '@keyframes dvxf{0%{background:rgba(0,128,167,.26)}100%{background:rgba(0,128,167,0)}}' +
    '#cfExpected.dvx-flash{animation:dvxf 1.6s ease-out;border-radius:4px;box-shadow:0 0 0 4px rgba(0,128,167,0)}' +
    '@media (prefers-reduced-motion: reduce){.dvx-next,summary.dvx-next{animation:none;box-shadow:0 0 0 3px rgba(0,128,167,.9)}summary.dvx-next{box-shadow:none}#cfExpected.dvx-flash{animation:none}}';

  [].forEach.call(D.querySelectorAll('[data-lv]'), function (box) {
    var stage = box.querySelector('.lv__stage'), steps = [].slice.call(box.querySelectorAll('.lv__steps > li')), again = box.querySelector('[data-lv-again]');
    var src = box.getAttribute('data-src'), f = null, doc = null, ever = { open: false, review: false, scope: false }, wasDone = false, wasReview = false, raf = 0, obs = [];
    if (!stage || !src) return;

    function fit() {
      if (!doc) return;
      var m = doc.querySelector('.c1-main'); if (!m) return;
      var r = m.getBoundingClientRect(), fw = f.getBoundingClientRect().width;
      var w = Math.round(stage.clientWidth + r.left + (fw - r.right));
      if (Math.abs(w - fw) > 1) { f.style.width = w + 'px'; r = m.getBoundingClientRect(); }
      f.style.left = (-Math.round(r.left)) + 'px'; f.style.top = (-Math.round(r.top)) + 'px';
    }
    function aim(smooth) {
      var s = doc.querySelector('.c1-main .scroll'), c = doc.querySelector('article.dcard--crit'); if (!s || !c) return;
      var sr = s.getBoundingClientRect(), cr = c.getBoundingClientRect(), top = s.scrollTop + cr.top - sr.top - 16;
      var cta = c.querySelector('.dcard__cta-wrap');
      if (cta) { var over = (cta.getBoundingClientRect().bottom - cr.top) + 16 + 20 - s.clientHeight; if (over > 0) top += over; }
      top = Math.max(0, Math.round(top));
      if (Math.abs(s.scrollTop - top) < 2) return;
      try { s.scrollTo({ top: top, behavior: smooth && !CALM ? 'smooth' : 'auto' }); } catch (e) { s.scrollTop = top; }
    }
    function room(bd) {
      var sc = doc.getElementById('cfScope'); if (!sc) return 0;
      var lab = sc.previousElementSibling;
      return (lab ? lab.getBoundingClientRect().top : sc.getBoundingClientRect().top) - 10 - bd.getBoundingClientRect().top;
    }
    function aimScope() {
      var ov = doc.getElementById('confirmOverlay'), bd = ov && ov.querySelector('.drawer__body'), sc = doc.getElementById('cfScope');
      if (!bd || !sc || !ov.classList.contains('on')) return;
      var br = bd.getBoundingClientRect(), need = sc.getBoundingClientRect().bottom + 12 - br.bottom, max = room(bd);
      var ex = doc.getElementById('cfExpected'), want = ex ? ex.getBoundingClientRect().bottom + 8 - br.bottom : 0;
      var kids = [].slice.call(bd.children);
      kids.slice().forEach(function (n) { if (n.classList.contains('field')) kids = kids.concat([].slice.call(n.children)); });
      var rs = kids.map(function (n) { return n.getBoundingClientRect(); }).filter(function (r) { return r.height > 0 && r.height <= 48; });
      function cut(y) { return rs.some(function (r) { return r.top < y - 1 && r.bottom > y + 1; }); }
      var by = Math.max(need, want, 0), ok = false;
      for (; by <= max; by += 2) { if (!cut(br.top + by) && !cut(br.bottom + by)) { ok = true; break; } }
      if (!ok) {
        by = need; if (by <= 0) return;
        for (var k = 0; k < 2; k++) rs.forEach(function (r) { var edge = br.top + by; if (r.top < edge - 1 && r.bottom > edge + 1) by = r.bottom - br.top + 4; });
        by = Math.min(by, max);
      }
      if (by <= 0) return;
      try { bd.scrollTo({ top: bd.scrollTop + by, behavior: CALM ? 'auto' : 'smooth' }); } catch (e) { bd.scrollTop += by; }
    }
    function read() {
      var d = doc.querySelector('article.dcard--crit details.dcard__more'), ov = doc.getElementById('confirmOverlay'), c = doc.querySelector('article.dcard--crit');
      var open = !!(d && d.open), review = !!(ov && ov.classList.contains('on')), done = !!(c && c.classList.contains('done'));
      if (wasDone && !done) { ever.review = false; ever.scope = false; }
      wasDone = done;
      if (open) ever.open = true; if (review) ever.review = true;
      if (review && !wasReview) setTimeout(function () { if (doc) aimScope(); }, 380);
      wasReview = review;
      var ok = [ever.open, ever.review || done, done];
      var now = review ? 3 : done ? 0 : !ok[0] ? 1 : 2;
      steps.forEach(function (li, i) { li.classList.toggle('is-done', !!ok[i]); li.classList.toggle('is-now', now === i + 1); });
      box.classList.toggle('is-over', done);
      var t = now === 1 ? (d && d.querySelector('summary')) : now === 2 ? doc.querySelector('article.dcard--crit .c1-cta') : now === 3 ? (ever.scope ? doc.getElementById('cfApprove') : (doc.getElementById('cfScope') || doc.getElementById('cfApprove'))) : null;
      [].forEach.call(doc.querySelectorAll('.dvx-next'), function (n) { if (n !== t) n.classList.remove('dvx-next'); });
      if (t) t.classList.add('dvx-next');
    }
    function change() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; if (!doc) return; read(); aim(true); }); }
    function hook() {
      try {
        doc = f.contentDocument; var w = f.contentWindow;
        style(doc, LVCSS);
        w.Element.prototype.scrollIntoView = function () {};
        var f0 = w.HTMLElement.prototype.focus; w.HTMLElement.prototype.focus = function () { return f0.call(this, { preventScroll: true }); };
        ever = { open: false, review: false, scope: false }; wasDone = false; wasReview = false;
        fit(); aim(false);
        var d = doc.querySelector('article.dcard--crit details.dcard__more'), ov = doc.getElementById('confirmOverlay'), c = doc.querySelector('article.dcard--crit');
        if (d) d.addEventListener('toggle', change);
        if (ov) ov.addEventListener('click', function (e) {
          if (!(e.target && e.target.closest && e.target.closest('.cf-opt'))) return;
          ever.scope = true; change();
          setTimeout(function () {
            var ex = doc && doc.getElementById('cfExpected'), bd = ov.querySelector('.drawer__body');
            if (!ex || !bd) return;
            var eb = ex.getBoundingClientRect().bottom, bb = bd.getBoundingClientRect().bottom, over = eb + 64 - bb;
            over = Math.max(Math.min(over, room(bd)), eb + 8 - bb);
            if (eb + 8 <= bb) over = 0;
            if (over > 0) { try { bd.scrollTo({ top: bd.scrollTop + over, behavior: CALM ? 'auto' : 'smooth' }); } catch (err) { bd.scrollTop += over; } }
            ex.classList.remove('dvx-flash'); void ex.offsetWidth; ex.classList.add('dvx-flash');
          }, 40);
        });
        obs.forEach(function (o) { o.disconnect(); }); obs = [];
        if (w.MutationObserver) [ov, c].forEach(function (n) { if (!n) return; var o = new w.MutationObserver(change); o.observe(n, { attributes: true, attributeFilter: ['class'] }); obs.push(o); });
        read();
        box.classList.add('is-ready');
        setTimeout(function () { if (doc) { fit(); aim(false); } }, 400);
      } catch (e) { doc = null; }
    }
    function load() {
      if (f || small.matches) return;
      f = D.createElement('iframe');
      f.className = 'lv__frame'; f.setAttribute('data-lv-frame', ''); f.setAttribute('scrolling', 'no');
      f.title = box.getAttribute('data-title') || '';
      f.addEventListener('load', hook);
      stage.appendChild(f); f.src = src;
    }
    if (again) again.addEventListener('click', function () {
      if (!f) { load(); return; }
      box.classList.remove('is-ready', 'is-over'); doc = null; steps.forEach(function (li) { li.classList.remove('is-done', 'is-now'); });
      f.src = src;
      try { W.scrollTo({ top: box.getBoundingClientRect().top + W.pageYOffset - 104, behavior: CALM ? 'auto' : 'smooth' }); } catch (e) {}
    });
    if (W.ResizeObserver) new ResizeObserver(function () { if (doc) { fit(); aim(false); } }).observe(stage);
    else W.addEventListener('resize', function () { if (doc) { fit(); aim(false); } });
    if ('IntersectionObserver' in W) {
      var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(); near.disconnect(); } }); }, { rootMargin: '900px 0px' });
      near.observe(stage);
    } else load();
    if (small.addEventListener) small.addEventListener('change', function () { if (!small.matches) load(); });
  });

  var toc = D.querySelector('.case-layout > nav.toc');
  if (toc) toc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !D.getElementById(a.hash.slice(1))) return;
    e.preventDefault(); W.location.replace(a.hash);
  });
})();
