(function () {
  var D = document, root = D.documentElement;
  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); }
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function scrollToEl(el, off) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - (off == null ? 80 : off);
    window.scrollTo({ top: Math.max(0, y), behavior: calm ? 'auto' : 'smooth' });
  }

  var pills = $$('.pills button');
  if (pills.length) {
    var setFilter = function (k) {
      pills.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === k)); });
      $$('[data-cat]').forEach(function (el) { el.hidden = !(k === 'all' || el.getAttribute('data-cat') === k); });
    };
    pills.forEach(function (b) { b.addEventListener('click', function () { setFilter(b.getAttribute('data-f')); }); });
  }

  var pv = $('.pv[data-app]');
  var api = { go: function () {}, restart: function () {} };
  if (pv && window.TOUR) {
    var app = pv.getAttribute('data-app'), T = window.TOUR[app] || { scenes: {}, steps: {} };
    var frame = $('iframe', pv), box = $('.pv__frame', pv), ratio = parseFloat(pv.getAttribute('data-ratio')) || 1.54;
    var bub = $('.bub', pv), bar = $('.bub__bar i', pv), kind = $('.bub__kind span', pv), count = $('.bub__count', pv);
    var tEl = $('.bub__title', pv), bEl = $('.bub__body', pv), hEl = $('.bub__hint', pv);
    var prevB = $('.bub__nav .prev', pv), nextB = $('.bub__nav .next', pv);
    var chapBox = $('[data-chapters]', pv), altBox = $('[data-alts]', pv), altWrap = $('.alts', pv);
    var segs = $$('[data-scene]', pv);
    var cur = null, lastMain = null, sceneKey = pv.getAttribute('data-scene-default') || '', pendingGo = null, seen = {};
    function win() { return frame && frame.contentWindow; }
    function post(msg) { var w = win(); if (w) w.postMessage(msg, '*'); }
    function flow() { try { return win().FLOW; } catch (e) { return null; } }
    function mainIds(key) { var F = flow(); if (!F || !F.mainList) return null; try { return F.mainList(key || undefined).map(function (s) { return s.id; }); } catch (e) { return null; } }
    function norm(id) { id = String(id || ''); return /^[0-9]+-[0-9]+$/.test(id) ? id.replace('-', ':') : id; }
    function scene() { return (T.scenes && (T.scenes[sceneKey] || T.scenes[''])) || { chapters: [] }; }
    function stepCopy(d) { return T.steps[norm(d.id)] || T.steps[d.alias] || null; }
    function cleanName(n, a) { n = String(n || ''); if (a && n.indexOf(a) === 0) n = n.slice(a.length); return n.replace(/^[\s·]+/, '').replace(/\s*·\s*试点 1213/, ''); }
    function chapterOf(d) {
      var ch = scene().chapters || [];
      for (var i = 0; i < ch.length; i++) if (ch[i].m && ch[i].m.indexOf(d.alias) > -1) return i;
      return -1;
    }

    function trackW() {
      var stage = box.parentElement, cs = getComputedStyle(stage);
      var cols = cs.gridTemplateColumns.split(' ').map(parseFloat).filter(function (n) { return !isNaN(n); });
      var kids = Array.prototype.filter.call(stage.children, function (k) { return getComputedStyle(k).display !== 'none'; });
      var i = kids.indexOf(box);
      return cols.length && i > -1 ? cols[i % cols.length] : stage.clientWidth;
    }
    function fit() {
      if (!box) return;
      var w = trackW(), top = box.getBoundingClientRect().top + window.scrollY;
      var h = Math.max(380, window.innerHeight - Math.min(top, 260) - 28);
      var fw = Math.min(w, h * ratio); box.style.width = Math.round(fw) + 'px'; box.style.height = Math.round(fw / ratio) + 'px';
    }
    window.addEventListener('resize', fit); fit();

    function renderChapters(d) {
      if (!chapBox) return;
      var ch = scene().chapters || [], ci = d ? chapterOf(d) : -1;
      chapBox.innerHTML = '';
      ch.forEach(function (c, i) {
        var li = D.createElement('li'), b = D.createElement('button');
        b.type = 'button'; b.innerHTML = '<span class="n">' + (i + 1) + '</span><span></span>'; b.lastChild.textContent = c.l;
        b.addEventListener('click', function () { api.go(c.to); });
        if (i === ci) li.className = 'is-cur'; else if (seen[sceneKey + ':' + i]) li.className = 'is-done';
        li.appendChild(b); chapBox.appendChild(li);
      });
      if (ci > -1) seen[sceneKey + ':' + ci] = 1;
      if (altBox) {
        altBox.innerHTML = '';
        var alts = ci > -1 && ch[ci].alts ? ch[ci].alts : [];
        alts.forEach(function (a) {
          var b = D.createElement('button'); b.type = 'button'; b.className = 'go'; b.textContent = a.l; b.setAttribute('data-to', a.to);
          if (d && (a.to === d.alias || norm(a.to) === norm(d.id))) b.classList.add('is-cur');
          b.addEventListener('click', function () { api.go(a.to); });
          altBox.appendChild(b);
        });
        if (altWrap) altWrap.hidden = !alts.length;
      }
    }

    function render(d) {
      var c = stepCopy(d) || {}, isMain = d.mainIndex != null;
      bub.classList.toggle('is-branch', !isMain);
      tEl.textContent = c.t || cleanName(d.name, d.alias) || '…';
      bEl.innerHTML = c.b || '';
      hEl.textContent = c.h || (isMain ? '' : '看完点「回到主线」');
      var sName = d.sceneName ? (scene().name || d.sceneName) : (scene().name || '');
      kind.textContent = (isMain ? '主线' : '支线') + (sName ? ' · ' + sName : '');
      count.textContent = isMain ? d.mainIndex + ' / ' + d.mainTotal : '—';
      bar.style.width = isMain ? Math.round(100 * d.mainIndex / d.mainTotal) + '%' : bar.style.width;
      prevB.disabled = isMain ? d.mainIndex <= 1 : !lastMain;
      prevB.textContent = isMain ? '‹ 上一步' : '‹ 回到主线';
      if (isMain && d.mainEnd) {
        var hasNextScene = app === 'helpyou' && String(d.scene) === '1';
        nextB.textContent = hasNextScene ? '去场景二 ›' : '查看详情 ↓';
        nextB.setAttribute('data-act', hasNextScene ? 'scene2' : 'detail');
      } else if (!isMain) { nextB.textContent = '回到主线 ›'; nextB.setAttribute('data-act', 'back'); }
      else { nextB.textContent = '下一步 ›'; nextB.setAttribute('data-act', 'next'); }
      segs.forEach(function (s) { s.setAttribute('aria-pressed', String(s.getAttribute('data-scene') === String(d.scene))); });
      renderChapters(d);
      $$('.go[data-to]').forEach(function (g) { var t = g.getAttribute('data-to'); g.classList.toggle('is-cur', t === d.alias || norm(t) === norm(d.id)); });
    }

    window.addEventListener('message', function (e) {
      var d = e.data; if (!d || e.source !== win()) return;
      if (d.type === 'proto-step') {
        pv.classList.add('is-ready');
        if (d.scene != null) sceneKey = String(d.scene);
        cur = d; if (d.mainIndex != null) lastMain = d.id;
        render(d);
      } else if (d.type === 'proto-error') {
        hEl.hidden = false; hEl.textContent = '这一屏在原型里还没接上（原型今晚还在更新），先看别的。';
        $$('.go[data-to="' + d.to + '"]').forEach(function (g) { g.hidden = true; });
      }
    });

    api.go = function (to, sc) {
      if (sc && String(sc) !== sceneKey && app === 'helpyou') { post({ type: 'proto-restart', scene: String(sc) }); setTimeout(function () { post({ type: 'proto-go', to: to }); }, 700); return; }
      post({ type: 'proto-go', to: to });
    };
    api.restart = function (sc) { post(sc ? { type: 'proto-restart', scene: String(sc) } : { type: 'proto-restart' }); };

    prevB.addEventListener('click', function () {
      if (!cur) return;
      if (cur.mainIndex == null) { if (lastMain) api.go(lastMain); return; }
      var ids = mainIds(cur.scene); if (ids && cur.mainIndex > 1) api.go(ids[cur.mainIndex - 2]);
    });
    nextB.addEventListener('click', function () {
      if (!cur) return;
      var act = nextB.getAttribute('data-act');
      if (act === 'detail') { openDetail(true); return; }
      if (act === 'scene2') { api.restart('2'); return; }
      if (act === 'back') { if (lastMain) api.go(lastMain); return; }
      var ids = mainIds(cur.scene);
      if (ids && cur.mainIndex < ids.length) api.go(ids[cur.mainIndex]);
    });
    segs.forEach(function (s) { s.addEventListener('click', function () { api.restart(s.getAttribute('data-scene')); }); });
    var rs = $('.pv__restart', pv); if (rs) rs.addEventListener('click', function () { api.restart(cur && cur.scene ? cur.scene : null); });
    renderChapters(null);
  }

  $$('[data-to], [data-goscene]').forEach(function (b) {
    if (b.closest('.pv')) return;
    b.addEventListener('click', function (e) {
      e.preventDefault();
      if (!pv) return;
      scrollToEl(pv, 64);
      var sc = b.getAttribute('data-goscene'), to = b.getAttribute('data-to');
      setTimeout(function () { if (to) api.go(to, sc); else if (sc) api.restart(sc); }, calm ? 0 : 380);
    });
  });

  var dt = $('.dt');
  function openDetail(scroll) {
    if (!dt) return;
    dt.classList.add('is-open');
    $$('[data-detail]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); var l = b.querySelector('.lbl'); if (l) l.textContent = b.getAttribute('data-open-label') || '收起详情'; });
    if (scroll) scrollToEl(dt, 64);
    if (window.__tocInit) window.__tocInit();
  }
  function closeDetail() {
    if (!dt) return;
    dt.classList.remove('is-open');
    $$('[data-detail]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); var l = b.querySelector('.lbl'); if (l) l.textContent = b.getAttribute('data-closed-label') || '查看详情'; });
    if (pv) scrollToEl(pv, 64);
  }
  $$('[data-detail]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); if (dt && dt.classList.contains('is-open') && b.getAttribute('data-detail') !== 'open') closeDetail(); else openDetail(true); });
  });
  function openForHash() {
    var id = location.hash.slice(1); if (!id || !dt) return;
    var el = D.getElementById(decodeURIComponent(id));
    if (el && dt.contains(el)) { openDetail(false); setTimeout(function () { scrollToEl(el, 80); }, 30); }
  }
  window.addEventListener('hashchange', openForHash); openForHash();

  var toc = $('.toc2');
  if (toc && dt) {
    var KEY = 'cs-toc-off';
    try { if (localStorage.getItem(KEY) === '1') dt.classList.add('toc-off'); } catch (e) {}
    $$('[data-toc-toggle]', toc).forEach(function (b) {
      b.addEventListener('click', function () {
        var off = !dt.classList.contains('toc-off'); dt.classList.toggle('toc-off', off);
        try { localStorage.setItem(KEY, off ? '1' : '0'); } catch (e) {}
      });
    });
    var links = $$('nav a[href^="#"]', toc), map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var started = false;
    window.__tocInit = function () {
      if (started || !('IntersectionObserver' in window)) return; started = true;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('is-active'); }); var a = map[e.target.id]; if (a) a.classList.add('is-active'); } });
      }, { rootMargin: '-15% 0px -70% 0px' });
      Object.keys(map).forEach(function (id) { var s = D.getElementById(id); if (s) io.observe(s); });
    };
    if (dt.classList.contains('is-open')) window.__tocInit();
    links.forEach(function (a) { a.addEventListener('click', function (e) { var el = D.getElementById(a.getAttribute('href').slice(1)); if (el) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); scrollToEl(el, 80); } }); });
    var toTop = $('[data-to-proto]', toc); if (toTop) toTop.addEventListener('click', function (e) { e.preventDefault(); scrollToEl(pv || D.body, 64); });
  }
  $$('a[href="#detail"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); openDetail(true); }); });

  D.addEventListener('keydown', function (e) { if (e.key === 'Tab') root.classList.add('kbd'); });
  D.addEventListener('mousedown', function () { root.classList.remove('kbd'); });
  window.addEventListener('blur', function () { setTimeout(function () { var f = D.activeElement; $$('.pv__frame').forEach(function (fr) { fr.classList.toggle('is-focus', !!f && fr.contains(f)); }); }, 0); });
  window.addEventListener('focus', function () { $$('.pv__frame').forEach(function (fr) { fr.classList.toggle('is-focus', false); }); });

  $$('.pvw').forEach(function (w) {
    var card = $('.pvw__card', w); if (!card) return;
    function place() { var r = w.getBoundingClientRect(), h = card.offsetHeight + 24; w.classList.toggle('is-up', r.bottom + h > window.innerHeight && r.top > h); }
    w.addEventListener('mouseenter', place); w.addEventListener('focusin', place);
  });

  ;
})();
