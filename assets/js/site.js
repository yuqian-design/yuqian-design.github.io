(function () {
  var nav = document.getElementById('nav'), touched = false;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (t) { window.addEventListener(t, function () { touched = true; }, { passive: true, once: true, capture: true }); });
  function onScroll() { if (!nav) return; nav.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (nav && window.matchMedia) (function () {
    var mq = window.matchMedia('(max-width: 767px)'), last = window.scrollY;
    var st = document.createElement('style');
    st.textContent = '@media (max-width:767px){.nav{transition:transform 220ms ease,background-color 150ms ease}html:not(.v2-nav-on) .nav.is-hid:not(:focus-within){transform:translateY(-100%)}}';
    document.head.appendChild(st);
    window.__navAuto = true;
    function hideOnScroll() {
      var y = window.scrollY;
      if (!mq.matches || y <= nav.offsetHeight) nav.classList.remove('is-hid');
      else if (window.__navHold && window.__navHold()) nav.classList.add('is-hid');
      else if (y > last + 4) nav.classList.add('is-hid');
      else if (y < last - 4) nav.classList.remove('is-hid');
      if (Math.abs(y - last) > 4 || y <= nav.offsetHeight) last = y;
    }
    window.addEventListener('scroll', hideOnScroll, { passive: true });
  })();
  (function () {
    var K = 'aiwf-from', B = 'aiwf-back', SS, here = location.pathname + location.search;
    try { SS = window.sessionStorage; SS.getItem(K); } catch (e) { return; }
    function get(k) { try { return JSON.parse(SS.getItem(k) || 'null'); } catch (e) { return null; } }
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[data-aiwf]'); if (!a) return;
      var o = []; [].forEach.call(document.querySelectorAll('details'), function (d, i) { if (d.open) o.push(i); });
      try { SS.setItem(K, JSON.stringify({ u: here, y: Math.round(window.scrollY), t: a.getAttribute('data-aiwf') || '', o: o })); } catch (x) {}
    }, true);
    var btn = document.querySelector('[data-aiwf-back]');
    if (btn) {
      var f = get(K), sec = document.getElementById('ai-workflow'), H = document.documentElement;
      if (sec && location.hash === '#ai-workflow') {
        H.style.scrollBehavior = 'auto'; sec.scrollIntoView();
        window.addEventListener('load', function () { if (!touched) sec.scrollIntoView(); setTimeout(function () { H.style.scrollBehavior = ''; }, 60); });
      }
      if (location.hash !== '#ai-workflow') { try { SS.removeItem(K); } catch (x) {} }
      else if (f && f.u) {
        btn.querySelector('span').textContent = btn.getAttribute('data-tpl').replace('{t}', f.t); btn.hidden = false;
        btn.addEventListener('click', function () { try { SS.setItem(B, JSON.stringify(f)); SS.removeItem(K); } catch (x) {} location.href = f.u; });
      }
    }
    var b = get(B);
    if (b && b.u === here) {
      try { SS.removeItem(B); } catch (x) {}
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      var ds = document.querySelectorAll('details'); (b.o || []).forEach(function (i) { if (ds[i]) ds[i].open = true; });
      var go = function () { try { window.scrollTo({ top: b.y, left: 0, behavior: 'instant' }); } catch (x) { window.scrollTo(0, b.y); } }; go();
      window.addEventListener('load', function () { if (touched) return; go(); setTimeout(function () { if (!touched) go(); }, 350); });
    }
  })();
  var q = new URLSearchParams(location.search).get('pos') || (location.hash === '#b' ? 'b' : '');
  if (q === 'b') document.querySelectorAll('[data-pos]').forEach(function (el) { el.hidden = el.getAttribute('data-pos') !== 'b'; });
  var wake = document.querySelector('[data-wake]');
  if (wake && window.fetch) { try { fetch(wake.getAttribute('data-wake'), { mode: 'no-cors', cache: 'no-store' }).catch(function () {}); } catch (e) {} }
  var tryit = document.querySelector('.tryit'), liveFrame = tryit && tryit.querySelector('.tryit__live');
  if (tryit && liveFrame) {
    var tryScreen = tryit.querySelector('.tryit__screen'), tryBtn = tryit.querySelector('[data-try]');
    var liveSrc = liveFrame.getAttribute('data-src'), liveOrigin = liveSrc.split('/').slice(0, 3).join('/'), liveReady = false;
    var fitLive = function () { liveFrame.style.transform = window.innerWidth < 768 ? '' : 'scale(' + (tryScreen.clientWidth / 1440) + ')'; };
    var showLive = function () { liveReady = true; tryit.classList.remove('is-waking'); };
    var goLive = function () { if (tryit.classList.contains('is-live')) return; tryit.classList.add('is-live'); if (!liveReady) tryit.classList.add('is-waking'); fitLive(); };
    window.addEventListener('message', function (e) { if (e.origin === liveOrigin && e.data && e.data.type === 'ff-embed-ready') showLive(); });
    liveFrame.addEventListener('load', function () { setTimeout(showLive, 8000); });
    liveFrame.src = liveSrc;
    window.addEventListener('resize', fitLive); fitLive();
    if (tryBtn) tryBtn.addEventListener('click', goLive);
    tryScreen.addEventListener('click', goLive);
  }
  var links = document.querySelectorAll('.toc a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('is-active'); }); var a = map[e.target.id]; if (a) a.classList.add('is-active'); } });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
  var inPage = '.toc a[href^="#"], .details a[href^="#"]';
  if (document.querySelector(inPage)) document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest(inPage);
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !document.getElementById(a.hash.slice(1))) return;
    e.preventDefault(); location.replace(a.hash);
  });
  var verso = document.querySelector('.theme-verso');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (verso && !calm && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = Math.min(k++, 6) * 75 + 'ms';
        e.target.classList.add('is-in'); ro.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
    var reveal = function (el) {
      var d = el.getAttribute('data-reveal');
      el.classList.add('rv'); if (d === 'left') el.classList.add('rv--l'); if (d === 'right') el.classList.add('rv--r');
      ro.observe(el);
    };
    verso.querySelectorAll('.csec').forEach(function (sec) {
      var units = sec.classList.contains('csec--first') ? sec.querySelectorAll('.overview > *') : sec.children;
      Array.prototype.forEach.call(units, function (el) {
        if (el.classList.contains('phones')) Array.prototype.forEach.call(el.children, reveal);
        else reveal(el);
      });
    });
  }
})();
