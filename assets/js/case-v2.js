(function () {
  'use strict';
  var D = document, W = window, root = D.documentElement, V = D.querySelector('.v2');
  if (!V) return;
  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); }
  (function () {
    var cv = $('.pcover', V), body = $('.v2body', V);
    if (!cv || !body) return;
    if (!body.id) body.id = 'v2body';
    var a = D.createElement('a'); a.className = 'v2skip'; a.href = '#' + body.id; a.textContent = '跳过原型，到正文';
    cv.parentNode.insertBefore(a, cv);
  })();
  function mq(q) { return W.matchMedia ? W.matchMedia(q) : { matches: false }; }
  var calmQ = mq('(prefers-reduced-motion: reduce)'), touchQ = mq('(hover: none)'), mobQ = mq('(max-width: 767px)');
  function CALM() { return !!calmQ.matches; }
  function TOUCH() { return !!touchQ.matches; }
  function MOBILE() { return !!mobQ.matches; }
  function FULLONLY() { return MOBILE() || (TOUCH() && W.innerHeight < 500); }
  function MPFIT() { return MOBILE() && W.innerHeight >= W.innerWidth; }
  function now() { return Date.now(); }
  var BAR1 = { cover: 860, coverFull: 950, dock: 970, tight: 600 };

  var Q = new URLSearchParams(location.search);
  var P = { review: Q.get('review') === '1', debug: Q.get('debug') === '1', state: Q.get('state') || '', fail: Q.get('fail') === '1',
            start: Q.get('start') || '', cover: Q.get('cover') || '', hl: Q.get('hl') || '', body: Q.get('body') || '', cta: Q.get('cta') === '1',
            gold: Q.get('gold') || '' };
  if (P.hl === 'a') {
    var oldCover = P.cover === 'a' || P.cover === 'fit';
    BAR1.cover = oldCover ? 770 : 800; BAR1.coverFull = oldCover ? 860 : 890; BAR1.dock = 910;
  }
  var SHOW_ALIAS = P.review || P.debug;

  var SEQ_H1 = ['01','02','03','03-plus','03h','03-pasted','03a','06','06-done','07','07b','07d','07g','07h','07h2','07k'];
  var SEQ_H2 = ['09','09b','09c','09d','09e','10a','10','10d','10-again','10e','10f','10-end'];
  var SEQ_V  = ['00d-first','00i','01-first','03-first','05','05-camera','05-confirm','05b','05c-done','03','01b','01c','V4','V1','01d','02','L1','08','01j'];
  var APPS = {
    helpyou: {
      ratio: 1512 / 982, device: 'mac', start: '01',
      seq: { '1': SEQ_H1, '2': SEQ_H2 },
      name: {
        '01': '01 首页 · 点 Digest 打开统一输入框', '02': '02 统一输入框 · 还没放材料', '03': '03 统一输入框 · 放了照片、文件和一句话',
        '03-plus': '03 统一输入框 · 点加号', '03h': '03h 粘贴别的 AI 的对话 · 先看清带进来的是什么', '03-pasted': '03 统一输入框 · 粘贴了一段 Claude 对话',
        '03a': '03a 统一输入框 · 全部就绪，可发送', '06': '06 整理中 · 每份材料的进度', '06-done': '06 整理中 · 全部读完',
        '07': '07 结果页 · Summary · 试点 1213', '07b': '07b 结果页 · 鼠标停在来源上，就地看引证', '07d': '07d 结果页 · To check 栏展开',
        '07g': '07g 结果页 · 看原件时待核清单不收起', '07h': '07h 结果页 · 核完 1 条', '07h2': '07h2 结果页 · 核完 2 条', '07k': '07k 结果页 · 全部核完',
        '09': '09 会议详情 · AI summary · 补材料之前', '09b': '09b 会议详情 · Original Note · 录音转写', '09c': '09c 把会后拿到的材料放进来',
        '09d': '09d 这些属于哪一场', '09e': '09e 整理中 · 把材料对回谈话里的位置', '10a': '10a 还原现场文档 · 新补的 4 条', '10': '10 还原现场文档 · 版本二',
        '10d': '10d 还原现场文档 · 翻回版本一', '10-again': '10 还原现场文档 · 回到版本二', '10e': '10e 还原现场文档 · 速读证据',
        '10f': '10f 还原现场文档 · 录音里说过、纪要没写', '10-end': '10 还原现场文档 · 处理完，回到版本二',
        '03e': '03e 说需求 · 系统问能不能用麦克风', '03b': '03b 统一输入框 · Organize as：先选类型，再选模板', '04': '04 整窗拖入', '03c': '03c 统一输入框 · 读不了的文件、超出大小',
        '03d': '03d 统一输入框 · 文字太长', '02c': '02c 统一输入框 · 只有一句话', '02b': '02b 统一输入框 · 关掉再打开，草稿还在', '05e': '05e 录音和别的文件一起放时分流去转写',
        '01b': '01b 第一次用 · 数据去向说明', '02d': '02d 统一输入框 · 只有照片', '03f': '03f 说需求 · 聆听中', '03g': '03g 说需求 · 改写前后都看得见',
        '07n': '07n 结果页 · 全部来源', '07o': '07o 结果页 · 换一种写法', '07r': '07r 结果页 · 编辑模式 · 全文可改', '07i2': '07i2 结果页 · 改这一句 · 在正文里原地改',
        '07f': '07f 结果页 · 从来源打开原件，待核清单不收起', '07f2': '07f2 结果页 · 点 Review 打开原件，只看这一条的证据',
        '10b': '10b 还原现场文档 · 对上了、AI 推测、没对上', '10c': '10c 还原现场文档 · 材料对错了位置，挪到另一段', '10g': '10g 还原现场文档 · 编辑 · 打字', '10h': '10h 还原现场文档 · 编辑 · 说出来改'
      },
      chapters: [ { scene: '1', from: '01', to: '06-done', start: '01', key: '03a' },
                  { scene: '1', from: '07', to: '07k', start: '07', key: '07d' },
                  { scene: '2', from: '09', to: '10-end', start: '09', key: '10' } ],
      auto: ['06', '09e', '10a'],
      hover: ['07b', '10e'],
      fresh: { '03': 1, '03-pasted': 1 },
      anchor: { '01b': '01', '02b': '02', '02c': '02', '02d': '02',
                '03b': '03', '03c': '03', '03d': '03', '03e': '03', '03f': '03', '03g': '03', '04': '03', '05e': '03',
                '07i2': '07', '07r': '07d', '07n': '07d', '07o': '07d', '07f': '07d', '07f2': '07g',
                '10b': '10', '10c': '10', '10g': '10-end', '10h': '10-end' },
      sceneName: { '1': '场景一', '2': '场景二' },
      sceneCard: { '1': ['场景一 · 生成新纪要', '回到第一场会议'], '2': ['场景二 · 修改旧纪要', '换一场会议'] },
      cross: { '1': { pre: '换一场会议 · ', t: '修改旧纪要' } },
      veilText: { '03': '正在打开原型 · 从上传开始演示', '03-pasted': '正在打开原型 · 从上传开始演示' },
      extra: {
               
               },
      thumbDir: 'assets/img/work/helpyou/kp/',
      thumb: {
        '02': '02__40000775-301568', '03': '03__40000772-214559', '03-plus': '03__40000775-301703', '03h': '03h__40000772-256170', '03-pasted': '03__40000775-301837',
        '03a': '03a__40000772-218977', '06': '06__40000772-161618', '06-done': '06__40000772-182560', '07': '07__40000763-136571', '07b': '07b__40000772-241965',
        '07d': '07d__40000772-179097', '07g': '07g__40000793-555394', '07h': '07h__40000772-186995', '07h2': '07h2__40000793-558798', '07k': '07k__40000772-189691',
        '09': '09__40000772-265065', '09b': '09b__40000776-530285', '09c': '09c__40000772-278848', '09d': '09d__40000772-268186', '09e': '09e__40000772-261992',
        '10a': '10a__40000772-192443', '10': '10__40000772-168555', '10d': '10d__40000772-221220', '10-again': '10__40000772-168555', '10e': '10e__40000773-289612',
        '10f': '10f__40000773-292438', '10-end': '10__40000772-168555',
        '01b': '01b__40000772-239649', '02b': '02b__40000772-235174', '02c': '02c__40000772-228473', '02d': '02d__40000772-232941', '03b': '03b__40000772-224006',
        '03c': '03c__40000772-203399', '03d': '03d__40000772-210069', '03e': '03e__40000772-212308', '03f': '03f__40000772-226235', '03g': '03g__40000772-230702',
        '04': '04__40000772-247179', '05e': '05e__40000772-249418',
        '07f': '07f__40000793-548137', '07f2': '07f2__40000793-551991', '07i2': '07i2__40000793-542534', '07n': '07n__40000772-258417', '07o': '07o__40000772-271033',
        '07r': '07r__40000793-545429', '10b': '10b__40000773-283966', '10c': '10c__40000773-286756', '10g': '10g__40000773-295235', '10h': '10h__40000773-298068'
      }
    },
    verso: {
      ratio: 1512 / 982, device: 'phone', start: '00d-first', portrait: true,
      seq: { 'null': SEQ_V },
      name: {
        '00d-first': '00d 设备页 · 未连接 · 第一次进来', '00i': '00i 设备页 · 连接中', '01-first': '01 名片首页 · 第一次进来 · 还没有名片', '03-first': '03 编辑页 · 第一次 · 都还没填',
        '05': '05 从照片创建 · 选图 · 未选', '05-camera': '05 Camera · 取景', '05-confirm': '05 确认页 · 拍照', '05b': '05b 从照片创建 · Processing',
        '05c-done': '05c 识别结果 · 已回填 · Done', '03': '03 编辑页 · 默认', '01b': '01b 名片首页 · 有待同步修改', '01c': '01c 名片首页 · Updating…',
        'V4': 'V4 设备 · 更新中（刷新）', 'V1': 'V1 设备 · 佩戴态 · 名片', '01d': '01d 名片首页 · Updated', '02': '02 Share card · Opens = Bio Page',
        'L1': 'L1 加载 · 墨迹扩散', '08': '08 Bio Page · 对方视角 · 手机网页', '01j': '01j 名片首页 · 对方已打开', '05-files': '05 Files · 浏览与页内选择',
        '05h': '05h Files · 选了不支持的文件', '05r': '05r LinkedIn QR · 认出链接', '05m': '05m Auto-Cut · 没找到边', '05e': '05e 从照片创建 · 处理失败',
        '05k': '05k 识别结果 · 只认出一部分', '03j': '03j 编辑页 · 说出来填 · 聆听中 · 试点 1213', '03k': '03k 编辑页 · 说出来填 · 已填，可撤销', '04b': '04b ✦ Find my logo 结果',
        '03f': '03f 编辑页 · Slogan 超 20 字 + ✦ Fit to 20', '03e': '03e 编辑页 · Name 为空', '01i': '01i 名片首页 · Logo 模板缺 Logo · Update 置灰', '01k': '01k 名片首页 · 手机没网',
        '01f': '01f 名片首页 · 已绑定未连接', 'V4b': 'V4b 设备 · 更新失败', '01e': '01e 名片首页 · 更新失败', '02d': '02d Wallet 通行证 · 添加面板',
        '02b': '02b Share card · Opens = Contact', '02c': '02c Share card · Opens = Custom Link', 'V3': 'V3 设备 · NFC 碰触反馈', 'V2': 'V2 设备 · 扫码态',
        '08b': '08b Bio Page · 旧链接失效'
      },
      ownName: ['05-confirm', '03f'],
      chapters: [ { scene: 'null', from: '00d-first', to: '03', start: '00d-first', key: '05' },
                  { scene: 'null', from: '01b', to: '01d', start: '01b', key: '01b' },
                  { scene: 'null', from: '02', to: '01j', start: '02', key: '02' } ],
      auto: ['00i', '05b', '01c', 'V4', 'V1', 'L1'],
      hover: [],
      fresh: {},
      anchor: { '05-files': '05', '05h': '05', '05r': '05-camera', '05m': '05-confirm', '05e': '05-confirm', '05k': '05c-done', '03j': '03', '03k': '03', '04b': '03', '03f': '03', '03e': '03', '01i': '01b', '01k': '01b', '01f': '01b', 'V4b': '01b', '01e': '01b', '02d': '02', '02b': '02', '02c': '02', 'V3': '02', 'V2': '02', '08b': '08' },
      sceneName: {}, sceneCard: {}, cross: {}, veilText: {}, extra: {},
      thumbDir: 'assets/img/work/verso/cover/',
      thumb: {
        '00d-first': '00d-first__40000793-541647', '00i': '00i__40000793-542046', '01-first': '01-first__40000793-541787', '01b': '01b__40000277-66045', '01c': '01c__40000277-66064',
        '01d': '01d__40000277-66083', '01j': '01j__40000772-168381', '02': '02__40000277-66145', '03-first': '03-first__40000793-541871', '03': '03__40000277-66259',
        '05-camera': '05-camera__40000334-73172', '05-confirm': '05-confirm__40000770-160578', '05': '05__40000334-72791', '05b': '05b__40000334-72904', '05c-done': '05c-done__40000793-542189',
        '08': '08__40000277-67058', 'L1': 'L1__40000277-67252', 'V1': 'V1__40000277-66822', 'V4': 'V4__40000277-66834'
      }
    }
  };
  var APP = V.getAttribute('data-app'), CFG = APPS[APP];
  if (!CFG) return;

  var SCENES = Object.keys(CFG.seq), MAIN = [], MIDX = {};
  SCENES.forEach(function (sc) { CFG.seq[sc].forEach(function (a, i) { MIDX[a] = MAIN.length; MAIN.push({ a: a, scene: sc, i: i }); }); });
  var NAMES = {}; Object.keys(CFG.name).forEach(function (k) { NAMES[k] = CFG.name[k]; });
  function isMain(a) { return a != null && MIDX[a] != null; }
  function sceneOf(a) { return isMain(a) ? MAIN[MIDX[a]].scene : null; }
  function nextOf(a) { var k = MIDX[a]; return k == null || k + 1 >= MAIN.length ? null : MAIN[k + 1].a; }
  function prevRaw(a) { var k = MIDX[a]; return k == null || k === 0 ? null : MAIN[k - 1].a; }
  function isAuto(a) { return CFG.auto.indexOf(a) >= 0; }
  function prevOf(a) {
    var p = prevRaw(a);
    if (!isAuto(a)) return p;
    while (p && isAuto(p)) p = prevRaw(p);
    return p;
  }
  function chOf(a) {
    var k = MIDX[a]; if (k == null) return -1;
    for (var c = 0; c < CFG.chapters.length; c++) { var ch = CFG.chapters[c]; if (k >= MIDX[ch.from] && k <= MIDX[ch.to]) return c; }
    return -1;
  }
  function chProgress(c, a) { var ch = CFG.chapters[c], k = MIDX[a]; return (k - MIDX[ch.from] + 1) / (MIDX[ch.to] - MIDX[ch.from] + 1); }
  function strip(n) { return String(n || '').replace(/^(\d{2}[a-z0-9-]*|V\d+|L\d+)\s+/i, '').replace(/\s*·\s*试点\s*\d+\s*$/, ''); }
  function nm(a) { return a ? strip(NAMES[a] || a) : ''; }
  var ROOTP = (function () { var s = $('#pframe iframe').getAttribute('data-src') || ''; var i = s.indexOf('assets/'); return i > 0 ? s.slice(0, i) : ''; })();
  function thumb(a, size) { return a && CFG.thumb[a] ? ROOTP + CFG.thumbDir + CFG.thumb[a] + '__' + (size || 1200) + '.webp' : ''; }

  var navEl = D.getElementById('nav');
  var frameBox = $('#pframe'), frame = $('iframe', frameBox), poster = $('.pframe__poster', frameBox), sceneCardEl = $('.pscene', frameBox);
  var bar = $('#pbar'), tabs = $$('.ptab', bar), stat = $('.pstat', bar), prevB = $('#pPrev'), nextB = $('#pNext'), endA = $('#pEnd');
  var fullB = $('[data-act="full"]', bar), reloadB = $('[data-act="reload"]', bar), barDiv = $('.pbar__div', bar), undockB = $('[data-act="undock"]', bar), staleEl = $('.pbar__stale', bar);
  var SLOTS = {}; $$('.pslot[data-slot]', V).forEach(function (s) { SLOTS[s.getAttribute('data-slot')] = s; });
  var away = $('.pslot__away', V), awayImg = $('.pslot__awayimg', V), awayWhere = $('[data-away-where]', V), homeB = $('[data-act="home"]', V);
  var pvw = $('#pvw'), ret = $('.ret', V), retGo = $('.ret__go', V), retX = $('.ret__x', V);
  var full = $('.pfull', V), closeB = $('[data-act="close"]', V), article = $('.v2body', V), content = $('.case-content', V);
  var hlBtns = $$('[data-go="key"]', V), dockBtns = $$('[data-dock]', V), pvLinks = $$('a[data-pv-img], a[data-pv-t]', V);
  if (!frame || !bar) return;

  if (P.cover === 'a') V.removeAttribute('data-cover');
  else if (P.cover === 'fit' || P.cover === 'full') V.setAttribute('data-cover', P.cover);
  if (P.body === 'night' && article) { article.classList.remove('on-paper'); article.classList.add('on-night'); V.setAttribute('data-body', 'night'); }
  var hlAttr = P.hl === 'a' ? 'data-hla' : P.hl === 'b' ? 'data-hlb' : '';
  if (hlAttr) $$('[' + hlAttr + ']', V).forEach(function (el) { el.textContent = el.getAttribute(hlAttr); if (P.hl === 'a') el.removeAttribute('data-short'); });
  if (P.hl === 'a') $$('[data-where-a]', V).forEach(function (el) { el.setAttribute('data-where', el.getAttribute('data-where-a')); });
  $$('.hl .act[data-where]', V).forEach(function (b) { var s = D.createElement('span'); s.className = 'gsr'; s.textContent = '：' + b.getAttribute('data-where'); b.appendChild(s); });
  if (P.gold === 'a') V.setAttribute('data-gold', 'a');
  if (P.cta && hlBtns[0]) hlBtns[0].classList.add('act--solid');
  ;

  var quietUntil = 0, navWhy = '';
  function navOn(why) { navWhy = why; root.classList.add('v2-nav-on'); }
  function navOff() { navWhy = ''; root.classList.remove('v2-nav-on'); }
  function navH() { return navEl ? navEl.offsetHeight : 0; }
  function coverBottom() { var r = SLOTS.cover.getBoundingClientRect(); return r.bottom + W.scrollY; }
  function galHold() {
    if (W.matchMedia && W.matchMedia('(max-width:767px)').matches) return !!(W.__navHold && W.__navHold());
    var t = D.querySelectorAll('.gal.is-pin [data-sc]');
    for (var i = 0; i < t.length; i++) { var r = t[i].getBoundingClientRect(); if (r.top < 0 && r.bottom > W.innerHeight / 2) return true; }
    return false;
  }
  if (navEl) {
    root.classList.add('v2-hide');
    var peek = D.createElement('div');
    peek.className = 'v2-peek'; peek.setAttribute('aria-hidden', 'true');
    D.body.appendChild(peek);
    var navHoverOff = function () { if (navWhy === 'hover' && !navEl.contains(D.activeElement)) navOff(); };
    peek.addEventListener('mouseenter', function () { if (!navWhy) navOn('hover'); });
    navEl.addEventListener('mouseleave', navHoverOff);
    peek.addEventListener('mouseleave', function (e) { if (!(e.relatedTarget && navEl.contains(e.relatedTarget))) navHoverOff(); });
    D.addEventListener('mousemove', function (e) { if (e.clientY > navEl.offsetHeight + 8) navHoverOff(); }, { passive: true });
    var lastY = W.scrollY;
    W.addEventListener('scroll', function () {
      var y = W.scrollY;
      if (now() > quietUntil) {
        if (y < lastY - 2 && y > coverBottom()) { if (!galHold()) navOn('scroll'); else if (navWhy === 'scroll') navOff(); }
        else if (y > lastY + 2 && !navEl.matches(':hover')) navOff();
        else if (y <= coverBottom() && navWhy === 'scroll') navOff();
      }
      lastY = y;
    }, { passive: true });
    var setNavH = function () { root.style.setProperty('--v2-navh', navH() + 'px'); };
    setNavH(); W.addEventListener('resize', setNavH);
  }
  function scrollToY(y, smooth) {
    quietUntil = now() + 1600;
    W.scrollTo({ top: Math.max(0, Math.round(y)), behavior: smooth && !CALM() ? 'smooth' : 'instant' });
  }
  function hush(ms) { quietUntil = Math.max(quietUntil, now() + (ms || 600)); }
  function topInset() { if (!TOUCH()) { navOff(); return 0; } return navH(); }
  $$('a[href^="#"]', V).forEach(function (a) { a.addEventListener('click', function () { hush(600); topInset(); }); });
  V.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var el = D.getElementById(decodeURIComponent(a.hash.slice(1))), n;
    if (!el) return;
    for (n = el; n; n = n.parentElement) if (n.tagName === 'DETAILS' && !n.open) n.open = true;
    e.preventDefault(); location.replace(a.hash);
  });

  var S = { ready: false, failed: false, cur: null, lastMain: null, branch: null, pending: null, queued: null,
            slot: 'cover', dock: null, moved: null, stale: false, peek: '', flash: '', full: null, ignorePop: 0, veil: null };
  var LOG = [];
  var startA = P.start || CFG.start;

  function post(m) { var w = frame.contentWindow; if (w) { w.postMessage(m, '*'); LOG.push({ t: Math.round(performance.now()), to: m.to, type: m.type }); } }
  W.addEventListener('message', function (e) {
    if (!frame.contentWindow || e.source !== frame.contentWindow) return;
    var d = e.data;
    if (!d || d.app !== APP) return;
    if (d.type === 'proto-step') onStep(d);
    else if (d.type === 'proto-shown') { S.shown = true; posterOff(); }
    else if (d.type === 'proto-error') onErr(d);
  });
  function posterOff() { clearTimeout(S.posterT); if (S.ready && !S.failed) poster.hidden = true; }
  var renderT = 0;
  function onStep(d) {
    if (P.state) return;
    if (d.alias && d.name && !(CFG.ownName && CFG.ownName.indexOf(d.alias) >= 0)) NAMES[d.alias] = d.name;
    var first = !S.ready;
    if (first) {
      S.ready = true; S.failed = false; clearTimeout(S.loadT);
      V.classList.add('is-ready'); V.classList.remove('is-failed');
      if (S.shown) posterOff(); else S.posterT = setTimeout(posterOff, 9000);
      if (d.alias !== startA && String(d.id).replace(':', '-') !== String(startA).replace(':', '-')) console.warn('[v4] 起始帧没找到', startA, d.alias);
    }
    var pend = S.pending, hit = !!(pend && (d.alias === pend.to || d.id === pend.to));
    var wasHover = S.cur && CFG.hover.indexOf(S.cur.alias) >= 0;
    if (d.mainIndex != null) {
      var seq = CFG.seq[d.scene];
      if (!seq || seq[d.mainIndex - 1] !== d.alias || seq.length !== d.mainTotal) {
        S.stale = true; console.error('[v4] 主线表和原型对不上', d.scene, d.mainIndex, d.mainTotal, d.alias);
      }
      var lastScene = S.lastMain ? S.lastMain.scene : null;
      S.lastMain = d; S.branch = null;
      if (lastScene && lastScene !== d.scene) showSceneCard(d.scene);
    } else if (!S.branch) {
      var parent = (hit && pend.by === 'page' && CFG.anchor[d.alias]) ? CFG.anchor[d.alias] : (S.lastMain ? S.lastMain.alias : null);
      S.branch = { parent: parent };
    }
    S.cur = d;
    if (hit) {
      clearTimeout(S.pendT);
      var then = pend.then; S.pending = null;
      if (then) go(then, pend.src, 'page');
    }
    if (S.veil && !S.pending && (d.alias === S.veil.to || d.id === S.veil.to)) { clearTimeout(S.veilT); S.veilT = setTimeout(unveil, 350); }
    if (first && S.queued) { var q = S.queued; S.queued = null; render(); q(); }
    clearTimeout(renderT);
    if (wasHover || CFG.hover.indexOf(d.alias) >= 0) renderT = setTimeout(render, 120); else render();
  }
  function onErr(d) {
    var pend = S.pending;
    console.warn('[v4] proto-error', d.to, d.reason);
    if (pend && pend.then && d.to === pend.to) { clearTimeout(S.pendT); var t = pend.then; S.pending = null; go(t, pend.src, 'page'); return; }
    if (pend && pend.src && (d.to === pend.to)) { pend.src.setAttribute('data-dead', '1'); }
    if (pend && d.to === pend.to) { clearTimeout(S.pendT); S.pending = null; }
    render();
    if (pvwFor && pvwFor.getAttribute('data-dead')) showPvw(pvwFor);
  }

  function go(to, src, by, then) {
    if (!to) return;
    if (S.veil && to !== S.veil.to && then !== S.veil.to) unveil();
    post({ type: 'proto-go', to: to });
    var p = S.pending = { to: to, then: then || null, by: by || 'page', src: src || null, at: now() };
    clearTimeout(S.pendT);
    S.pendT = setTimeout(function () {
      if (S.pending !== p) return;
      if (p.then) { console.warn('[v4] 挂靠帧没命中，直接去', p.then); S.pending = null; go(p.then, p.src, p.by); }
      else { console.warn('[v4] proto-go 没命中', p.to); S.pending = null; render(); }
    }, 3500);
  }
  function goFresh(to, src) {
    var sc = sceneOf(to), first = sc ? CFG.seq[sc][0] : null;
    if (!first) { go(to, src, 'page'); return; }
    veil(to);
    post({ type: 'proto-restart', scene: sc });
    var p = S.pending = { to: first, then: to, by: 'page', src: src || null, at: now() };
    clearTimeout(S.pendT);
    S.pendT = setTimeout(function () { if (S.pending !== p) return; console.warn('[v4] 重置后没收到第一屏，直接去', to); S.pending = null; go(to, src, 'page'); }, 3500);
    render();
  }
  function goTo(to, src) { if (CFG.fresh && CFG.fresh[to]) goFresh(to, src); else go(to, src, 'page'); }
  function veil(to) {
    S.veil = { to: to };
    frameBox.setAttribute('data-veil', (CFG.veilText && CFG.veilText[to]) || '正在打开原型');
    frameBox.classList.add('is-veiled');
    clearTimeout(S.veilT); S.veilT = setTimeout(unveil, 5000);
  }
  function unveil() {
    clearTimeout(S.veilT); if (!S.veil) return;
    S.veil = null; frameBox.classList.remove('is-veiled');
    if (S.ready && !S.failed) { poster.hidden = true; poster.src = posterSrc; }
    render();
  }
  function base() { return S.veil ? S.veil.to : S.pending ? S.pending.to : (S.cur ? S.cur.alias : null); }
  function enterBranch(a, src) {
    var anc = CFG.anchor[a], cur = base();
    if (anc && cur !== anc) go(anc, src, 'page', a); else go(a, src, 'page');
  }
  function whenReady(fn) { if (S.ready) fn(); else if (!S.failed) S.queued = fn; }
  function hintSync() {
    if (typeof hint === 'undefined' || !hint) return;
    hint.hidden = tried || !(S.ready && !S.failed && !P.state) || S.slot !== 'cover' || !!S.veil || MOBILE();
  }

  function targets() {
    var b = base();
    if (!isMain(b)) {
      var par = (S.branch && S.branch.parent) || CFG.anchor[b] || (S.lastMain && S.lastMain.alias) || null;
      return { branch: true, prev: par, next: par ? nextOf(par) : null, parent: par };
    }
    return { branch: false, prev: prevOf(b), next: nextOf(b), cur: b };
  }
  function docked() { return S.slot !== 'cover' && S.slot !== 'full'; }
  function atEnd(a) { return isMain(a) && !nextOf(a); }

  function setStep(btn, text, label, disabled, pre) {
    var t = $('.t', btn); t.textContent = '';
    if (text && pre) { var sp = D.createElement('span'); sp.className = 't__pre'; sp.textContent = pre; t.appendChild(sp); }
    if (text) t.appendChild(D.createTextNode(text));
    btn.classList.toggle('pstep--txt', !!text);
    btn.__lab = { full: label, pre: (text && pre) || '' };
    btn.setAttribute('aria-label', labelOf(btn));
    btn.setAttribute('aria-disabled', disabled ? 'true' : 'false');
  }
  function labelOf(btn) {
    var L = btn.__lab; if (!L) return btn.getAttribute('aria-label') || '';
    return (L.pre && bar.classList.contains('is-tight') && L.full.indexOf(L.pre) === 0) ? L.full.slice(L.pre.length) : L.full;
  }
  function relabel() { [prevB, nextB].forEach(function (b) { if (b.__lab) b.setAttribute('aria-label', labelOf(b)); }); }
  function statusText() {
    if (S.mp) return nm(startA);
    if (P.state === 'loading' || (!S.ready && !S.failed)) return '原型载入中';
    if (S.failed) return '原型没载入出来';
    if (S.peek) return S.peek;
    if (S.flash) return S.flash;
    if (S.veil) return nm(S.veil.to);
    var d = S.cur, a = d.alias, t;
    if (d.mainIndex == null && !isMain(a)) t = nm(a);
    else if (isAuto(a)) t = '会自己往下走 · ' + nm(a);
    else if (atEnd(a) && S.slot !== 'cover') t = '演示到这里结束 · ' + nm(a);
    else t = nm(a);
    if (SHOW_ALIAS && a) t += ' · ' + a;
    return t;
  }
  function render() {
    var ok = S.ready && !S.failed && !P.state;
    tabs.forEach(function (t) { t.setAttribute('aria-disabled', (ok || S.mp) ? 'false' : 'true'); });
    stat.textContent = statusText();
    hintSync();
    reloadB.hidden = !S.failed;
    var dk = docked();
    undockB.hidden = !dk; barDiv.hidden = !dk;
    fullB.hidden = !(FULLONLY() && S.slot === 'cover');
    staleEl.hidden = !(S.stale && P.debug);
    hlBtns.concat(dockBtns).forEach(function (b) {
      var dead = b.getAttribute('data-dead') === '1';
      b.setAttribute('aria-disabled', (S.failed || P.state === 'error' || dead) ? 'true' : 'false');
    });
    if (!ok) {
      setStep(prevB, '', '上一屏', !S.mp); setStep(nextB, '', '下一屏', !S.mp);
      nextB.hidden = false; endA.hidden = true;
      tabs.forEach(function (t) { t.removeAttribute('aria-current'); t.style.setProperty('--p', '0%'); });
      return;
    }
    var d = S.veil ? { alias: S.veil.to, scene: sceneOf(S.veil.to), mainIndex: isMain(S.veil.to) ? 1 : null } : S.cur;
    var a = d.alias, inBranch = d.mainIndex == null && !isMain(a);
    var par = inBranch ? ((S.branch && S.branch.parent) || (S.lastMain && S.lastMain.alias)) : a;
    var c = chOf(par);
    tabs.forEach(function (t, i) {
      var p = i < c ? 1 : (i === c ? chProgress(c, par) : 0);
      t.style.setProperty('--p', Math.round(p * 1000) / 10 + '%');
      if (i === c) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      t.classList.toggle('is-past', i < c);
    });
    var showEnd = false;
    if (inBranch) {
      setStep(prevB, '回主流程', '回主流程：' + nm(par), !par);
      var nx = par ? nextOf(par) : null;
      setStep(nextB, '继续', nx ? '继续：' + nm(nx) : '继续（演示到这里结束）', !nx);
    } else {
      var pv = prevOf(a), nx2 = nextOf(a), au = isAuto(a);
      setStep(prevB, au ? '回到上一屏' : '', (au ? '回到上一屏' : '上一屏') + (pv ? '：' + nm(pv) : ''), !pv);
      if (!nx2) {
        if (S.slot === 'cover') { showEnd = true; setStep(nextB, '', '下一屏', true); }
        else setStep(nextB, '', '下一屏（演示到这里结束）', true);
      } else if (sceneOf(nx2) !== d.scene && CFG.cross[d.scene]) { var cr = CFG.cross[d.scene]; setStep(nextB, cr.t, cr.pre + cr.t + '：' + nm(nx2), false, cr.pre); }
      else setStep(nextB, au ? '跳过这段' : '', (au ? '跳过这段' : '下一屏') + '：' + nm(nx2), false);
    }
    var hadFocus = D.activeElement === nextB;
    nextB.hidden = showEnd; endA.hidden = !showEnd;
    if (showEnd && hadFocus) endA.focus({ preventScroll: true });
  }
  function peekFor(el) {
    if (!S.ready || S.failed) return '';
    var tg = targets();
    if (el.classList.contains('ptab')) { var ch = CFG.chapters[+el.getAttribute('data-ch')]; return '从这一段第一屏看起：' + nm(ch.start); }
    if (el === prevB) {
      if (tg.branch) return '回到：' + nm(tg.prev);
      if (!tg.prev) return '上一屏：已经是第一屏';
      var suf = (isAuto(tg.prev) && nextOf(tg.prev) === tg.cur) ? '' : '';
      return '上一屏：' + nm(tg.prev) + suf;
    }
    if (el === nextB) {
      if (tg.branch) return tg.next ? '下一屏：' + nm(tg.next) : '演示到这里结束';
      return tg.next ? '下一屏：' + nm(tg.next) : '演示到这里结束';
    }
    if (el === undockB) return '收起：原型回到封面，页面回到打开前的位置';
    if (el === endA) return '';
    if (el === fullB) return '单独看：原型单独铺在黑底上，关掉回到这里';
    return '';
  }
  function peekOff() { if (S.peek) { S.peek = ''; stat.textContent = statusText(); } }
  var lastIn = '';
  W.addEventListener('keydown', function (e) { if (/^(Shift|Meta|Control|Alt|AltGraph|CapsLock|Fn|OS)$/.test(e.key) || e.metaKey || e.ctrlKey) return; lastIn = 'key'; }, true);
  ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { W.addEventListener(t, function () { lastIn = 'ptr'; }, { capture: true, passive: true }); });
  function keyFocus(el) {
    if (lastIn === 'ptr') return false;
    try { return el.matches(':focus-visible'); } catch (e) { return true; }
  }
  var tabAt = 0, FIT_M = 8;
  W.addEventListener('keydown', function (e) { if (e.key === 'Tab') tabAt = now(); }, true);
  function fitOff() { frameBox.classList.remove('is-fit'); frameBox.style.removeProperty('--fit-y'); frameBox.style.removeProperty('--fit-s'); }
  function fitKbd() {
    fitOff();
    if (S.full || S.slot === 'full' || !frameBox.classList.contains('is-kbd')) return;
    var T = topInset(), vh = W.innerHeight, r = frameBox.getBoundingClientRect(), h = r.height;
    if (!(h > 0)) return;
    var fits = h <= vh - T - 2 * FIT_M;
    if (!fits || r.top < T || r.bottom > vh) { scrollToY(W.scrollY + r.top - T - FIT_M, false); r = frameBox.getBoundingClientRect(); }
    if (fits && r.top >= T && r.bottom <= vh) return;
    var ty = Math.max(0, T + FIT_M - r.top), s = Math.max(0.2, Math.min(1, (vh - FIT_M - r.top - ty) / h));
    frameBox.style.setProperty('--fit-y', ty.toFixed(1) + 'px'); frameBox.style.setProperty('--fit-s', s.toFixed(4));
    frameBox.classList.add('is-fit');
  }
  function kbdIn() { if (D.activeElement === frame && lastIn === 'key' && now() - tabAt < 600) { frameBox.classList.add('is-kbd'); fitKbd(); } }
  function kbdOut() { frameBox.classList.remove('is-kbd'); fitOff(); }
  W.addEventListener('blur', kbdIn); frame.addEventListener('focus', kbdIn);
  W.addEventListener('focus', kbdOut); frame.addEventListener('blur', kbdOut);
  [].concat(tabs, [prevB, nextB, undockB, endA, fullB]).forEach(function (el) {
    var on = function () { var t = peekFor(el); if (t) { S.peek = t; stat.textContent = statusText(); } };
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !TOUCH()) on(); });
    el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') peekOff(); });
    el.addEventListener('focus', function () { if (keyFocus(el)) on(); }); el.addEventListener('blur', peekOff);
  });
  function flash(text) {
    S.flash = text; stat.textContent = statusText();
    clearTimeout(S.flashT);
    S.flashT = setTimeout(function () { S.flash = ''; stat.textContent = statusText(); }, 1600);
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      if (t.getAttribute('aria-disabled') === 'true') return;
      var ch = CFG.chapters[+t.getAttribute('data-ch')];
      go(ch.start, t, 'page');
      S.peek = ''; render();
    });
  });
  prevB.addEventListener('click', function () {
    if (prevB.getAttribute('aria-disabled') === 'true') return;
    var tg = targets(); if (tg.prev) go(tg.prev, prevB, 'page');
    S.peek = '';
  });
  nextB.addEventListener('click', function () {
    if (nextB.getAttribute('aria-disabled') === 'true') return;
    var tg = targets(); if (tg.next) go(tg.next, nextB, 'page');
    S.peek = '';
  });
  endA.addEventListener('click', function () { hidePvw(); peekOff(); });

  function showSceneCard(sc) {
    var c = CFG.sceneCard[sc]; if (!c) return;
    $('b', sceneCardEl).textContent = c[0]; $('span', sceneCardEl).textContent = c[1];
    sceneCardEl.hidden = false; sceneCardEl.classList.remove('is-out');
    clearTimeout(S.sceneT);
    S.sceneT = setTimeout(function () { sceneCardEl.hidden = true; }, 1600);
  }

  function screenOf(id) { return SLOTS[id] ? $('.pslot__screen', SLOTS[id]) : null; }
  function place() {
    var scr = screenOf(S.slot); if (!scr) return;
    var r = scr.getBoundingClientRect(), st = frameBox.style;
    if (S.slot === 'full') {
      frameBox.classList.add('is-fixed');
      st.left = r.left + 'px'; st.top = r.top + 'px';
    } else {
      frameBox.classList.remove('is-fixed');
      var vr = V.getBoundingClientRect();
      st.left = (r.left - vr.left) + 'px'; st.top = (r.top - vr.top) + 'px';
    }
    st.width = r.width + 'px'; st.height = r.height + 'px';
    var land = S.slot === 'full' && W.innerWidth > W.innerHeight;
    var bw = bar.getBoundingClientRect().width;
    bar.classList.toggle('is-land', land);
    var thr = docked() ? BAR1.dock : (FULLONLY() && S.slot === 'cover') ? BAR1.coverFull : BAR1.cover;
    var two = !land && bw > 0 && bw < thr;
    bar.classList.toggle('is-2row', two);
    bar.classList.toggle('is-tight', (two || land) && bw > 0 && bw < BAR1.tight);
    bar.classList.toggle('is-dock', docked());
    relabel();
  }
  function dockSize() {
    var col = content ? content.getBoundingClientRect().width : W.innerWidth;
    var T = TOUCH() ? navH() : 0, vh = W.innerHeight;
    var w = Math.min(col, (vh - T - 32 - 48) * CFG.ratio);
    if (w < BAR1.dock) w = Math.min(col, (vh - T - 32 - 88) * CFG.ratio);
    return Math.max(240, Math.floor(w));
  }
  function slotLabel(btn) {
    var fig = btn.closest('.pfig'); if (fig) return fig.getAttribute('data-label') || ('图 ' + fig.getAttribute('data-n'));
    var card = btn.closest('.brc'); if (card) return '「' + $('.brc__t', card).textContent + '」';
    return '';
  }
  function targetOf(btn) {
    var fig = btn.closest('.pfig'); if (fig) return fig.getAttribute('data-to');
    var card = btn.closest('.brc'); if (card) return card.getAttribute('data-to');
    return null;
  }
  function setDockBtn(btn, on) {
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    var d = $('.d', btn); if (d) d.textContent = on ? '− 收起原型' : '＋ 在这里打开原型';
  }
  function placeBranchSlot(slotEl, card) {
    var grid = card.parentNode, top = card.offsetTop, last = card;
    $$('.brc', grid).forEach(function (c) { if (!c.hidden && c.offsetTop === top) last = c; });
    grid.insertBefore(slotEl, last.nextSibling);
  }
  function coverVis() {
    var r = screenOf('cover').getBoundingClientRect(), T = TOUCH() ? navH() : 0;
    var vis = Math.min(r.bottom, W.innerHeight) - Math.max(r.top, T);
    return r.height > 0 ? Math.max(0, vis) / r.height : 0;
  }
  function willMove(btn) {
    var T = TOUCH() ? navH() : 0, vh = W.innerHeight, w = dockSize(), h = w / CFG.ratio + (w < BAR1.dock ? 88 : 48), top;
    var fig = btn.closest('.pfig');
    if (fig) top = screenOf(fig.id).getBoundingClientRect().top;
    else { var card = btn.closest('.brc'); top = card.getBoundingClientRect().bottom + 16; }
    return top < T + 16 || top + h > vh - 16;
  }
  function dockScroll() {
    var T = topInset(), vh = W.innerHeight;
    var top = screenOf(S.slot).getBoundingClientRect().top, bottom = bar.getBoundingClientRect().bottom, dy = 0;
    if (top < T + 16) dy = top - (T + 16);
    else if (bottom > vh - 16) dy = bottom - (vh - 16);
    var max = root.scrollHeight - vh;
    var y = Math.min(max, Math.max(0, W.scrollY + dy));
    if (Math.abs(y - W.scrollY) >= 1) scrollToY(y, true);
    return Math.round(y);
  }
  function collapse(mode) {
    if (!docked()) return;
    S.peek = '';
    hush(600);
    var d = S.dock, id = S.slot, slotEl = SLOTS[id];
    var fig = slotEl.closest('.pfig'), ref = fig || slotEl;
    var r0 = slotEl.getBoundingClientRect(), refTop = ref.getBoundingClientRect().top;
    var restore = mode === 'restore' && d && Math.abs(W.scrollY - d.y1) <= 100;
    slotEl.classList.remove('is-docked'); slotEl.style.removeProperty('--dockW');
    if (!fig) slotEl.hidden = true;
    SLOTS.cover.appendChild(bar);
    S.slot = 'cover'; away.hidden = true;
    if (d && d.btn) setDockBtn(d.btn, false);
    S.dock = null;
    place();
    if (mode === 'restore') {
      if (restore) scrollToY(d.y0, false);
      else if (fig) { var nt = ref.getBoundingClientRect().top; if (Math.abs(nt - refTop) >= 1) { quietUntil = now() + 600; W.scrollBy({ top: nt - refTop, behavior: 'instant' }); } }
    } else if (r0.bottom < 0) {
      var h1 = fig ? slotEl.getBoundingClientRect().height : 0;
      quietUntil = now() + 600; W.scrollBy({ top: h1 - r0.height, behavior: 'instant' });
    }
    render();
    return d;
  }
  function dock(btn) {
    var id = btn.getAttribute('data-dock'), slotEl = SLOTS[id], to = targetOf(btn), card = btn.closest('.brc');
    if (!slotEl || !to) return;
    hidePvw();
    S.peek = '';
    if (S.dock && S.dock.btn === btn) { var d0 = collapse('restore'); if (d0) d0.btn.focus({ preventScroll: true }); return; }
    dropRet();
    hush(600);
    if (docked()) collapse('stay');
    var y0 = W.scrollY;
    if (card) { placeBranchSlot(slotEl, card); slotEl.hidden = false; }
    var w = dockSize();
    slotEl.style.setProperty('--dockW', w + 'px');
    slotEl.classList.add('is-docked');
    slotEl.appendChild(bar);
    S.slot = id; S.dock = { y0: y0, y1: y0, btn: btn };
    setDockBtn(btn, true);
    var cur = S.cur && S.cur.alias;
    awayImg.src = thumb(cur, 2400) || awayImg.src;
    awayWhere.textContent = slotLabel(btn);
    away.hidden = false;
    place();
    render();
    S.dock.y1 = dockScroll();
    undockB.focus({ preventScroll: true });
    whenReady(function () { if (card) enterBranch(to, btn); else goTo(to, btn); });
  }
  undockB.addEventListener('click', function () {
    var d = collapse('restore');
    if (d && d.btn) d.btn.focus({ preventScroll: true });
  });
  function homeY(T) {
    var top = screenOf('cover').getBoundingClientRect().top;
    if (top >= T + 8) return null;
    var y = Math.max(0, Math.round(W.scrollY + top - (T + 16)));
    return W.scrollY - y >= 1 ? y : null;
  }
  homeB.addEventListener('click', function () {
    hidePvw();
    dropRet();
    collapse('stay');
    var y = homeY(topInset());
    if (y !== null) scrollToY(y, true);
    var cur = $('.ptab[aria-current="true"]', bar) || tabs[0];
    cur.focus({ preventScroll: true });
  });

  dockBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-disabled') === 'true') return;
      if (FULLONLY()) {
        var to = targetOf(btn), isBr = !!btn.closest('.brc');
        openFull(btn, function () { whenReady(function () { if (isBr) enterBranch(to, btn); else goTo(to, btn); }); });
        return;
      }
      dock(btn);
    });
  });
  function keyOf(btn) { return CFG.chapters[+btn.getAttribute('data-ch')].key; }
  hlBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-disabled') === 'true') return;
      hidePvw();
      peekOff();
      var key = keyOf(btn);
      var run = function () { if (base() === key) flash('已经在这一屏'); else go(key, btn, 'page'); };
      if (FULLONLY()) { openFull(btn, function () { whenReady(function () { if (base() !== key) go(key, btn, 'page'); }); }); return; }
      if (docked()) collapse('stay');
      if (coverVis() >= 0.6) { whenReady(run); return; }
      whenReady(run);
      forced(btn);
    });
  });
  $$('[data-more]', V).forEach(function (mb) {
    mb.addEventListener('click', function () {
      var grid = $('.brs__grid', mb.parentNode), extra = $$('.brc', grid).slice(4);
      var open = mb.getAttribute('aria-expanded') !== 'true';
      if (!open && S.dock && S.dock.btn && extra.indexOf(S.dock.btn.closest('.brc')) >= 0) collapse('stay');
      extra.forEach(function (c) { c.hidden = !open; });
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      $('span', mb).textContent = open ? '− 收起' : '＋ 展开其余 ' + extra.length + ' 个';
      if (S.dock && S.dock.btn && S.dock.btn.closest('.brc')) placeBranchSlot(SLOTS[S.slot], S.dock.btn.closest('.brc'));
      place();
    });
  });

  var pvwT = 0, pvwFor = null;
  function cardText(btn) {
    var c = { lite: false, img: '', s: [] };
    if (btn.hasAttribute('data-pv-img') || btn.hasAttribute('data-pv-t')) { c.img = btn.getAttribute('data-pv-img') || ''; c.s = [btn.getAttribute('data-pv-t'), btn.getAttribute('data-pv-s')].filter(Boolean); return c; }
    var ready = S.ready && !S.failed && !P.state;
    if (S.failed || P.state === 'error') { c.s = ['原型还没载入', '先看别的。']; c.lite = btn.hasAttribute('data-go'); return c; }
    if (btn.getAttribute('data-dead') === '1') { c.s = ['这一屏暂时打不开', '先看别的。']; c.lite = btn.hasAttribute('data-go'); return c; }
    if (btn.hasAttribute('data-go')) {
      var key = keyOf(btn), same = ready && base() === key, vis = coverVis() >= 0.6 || FULLONLY();
      c.lite = true;
      c.s.push('封面原型切到：' + nm(key) + (same ? '（已经在这一屏）' : ''));
      if (vis) {
        var tail = '';
        if (docked() && S.dock) tail = S.dock.btn.closest('.pfig') ? slotLabel(S.dock.btn) + ' 变回图。' : slotLabel(S.dock.btn) + '收起。';
        c.s.push('页面不动。' + tail);
      } else {
        c.s.push('页面会滚到上方的原型。');
        void 0;
      }
      return c;
    }
    if (btn === homeB) {
      var up = homeY(TOUCH() ? navH() : 0) !== null;
      c.s = ['原型回到封面，停在现在这一屏', (up ? '页面往上滚到封面；' : '页面不动；') + (S.dock ? (S.dock.btn.closest('.pfig') ? slotLabel(S.dock.btn) + ' 变回图。' : slotLabel(S.dock.btn) + '收起。') : '')];
      return c;
    }
    if (btn.hasAttribute('data-dock')) {
      if (btn.getAttribute('aria-expanded') === 'true') { c.s = ['原型回到封面，停在现在这一屏', '这里变回原样，页面回到打开前的位置。']; return c; }
      var to = targetOf(btn), isBr = !!btn.closest('.brc');
      c.img = isBr ? '' : thumb(to, 1200);
      c.s.push('原型停在：' + nm(to) + (CFG.extra[to] ? ' ' + CFG.extra[to] : ''));
      c.s.push(willMove(btn) ? '页面会挪一点，让原型整个露出来。' : (isBr ? '在这一行下面展开原型，页面不跳走。' : '这张图换成可以点的原型，页面不跳走。'));
      void 0;
      return c;
    }
    return null;
  }
  function inter(a, b, m) { return a.left < b.right + m && a.right > b.left - m && a.top < b.bottom + m && a.bottom > b.top - m; }
  function showPvw(btn) {
    if (TOUCH() && !keyFocus(btn)) return;
    var c = cardText(btn); if (!c) return;
    pvwFor = btn;
    pvw.innerHTML = '';
    pvw.classList.toggle('pvw--lite', c.lite);
    if (c.img && !c.lite) { var im = D.createElement('img'); im.src = c.img; im.alt = ''; im.width = 256; im.height = 166; pvw.appendChild(im); }
    c.s.forEach(function (s, i) { var p = D.createElement('p'); p.className = i ? 'pvw__s' : 'pvw__t'; p.textContent = s; pvw.appendChild(p); });
    pvw.hidden = false;
    btn.setAttribute('aria-describedby', 'pvw');
    var b = btn.getBoundingClientRect(), w = pvw.offsetWidth, h = pvw.offsetHeight, vw = D.documentElement.clientWidth, vh = W.innerHeight;
    var avoid = [screenOf(S.slot).getBoundingClientRect(), bar.getBoundingClientRect()];
    var cands = c.lite
      ? [ { x: b.right - w, y: b.top - 8 - h }, { x: b.right - w, y: b.bottom + 8 }, { x: b.left - 8 - w, y: b.top } ]
      : [ { x: b.left, y: b.bottom + 8 }, { x: b.left, y: b.top - 8 - h }, { x: b.right + 8, y: b.top } ];
    var pick = null;
    for (var i = 0; i < cands.length; i++) {
      var cd = cands[i];
      cd.x = Math.min(Math.max(8, cd.x), vw - 8 - w);
      var rr = { left: cd.x, top: cd.y, right: cd.x + w, bottom: cd.y + h };
      if (rr.top < 8 || rr.bottom > vh - 8) continue;
      if (avoid.some(function (a) { return a.width > 0 && inter(rr, a, 8); })) continue;
      pick = cd; break;
    }
    if (!pick) {
      pick = cands[0];
      if (pick.y + h <= b.top) {
        var lo = pick.y;
        avoid.forEach(function (a) { if (a.width > 0 && a.bottom <= b.top) lo = Math.max(lo, a.bottom + 8); });
        if (lo + h <= b.top) pick.y = lo;
      }
    }
    var vr = V.getBoundingClientRect();
    pvw.style.left = (pick.x - vr.left) + 'px'; pvw.style.top = (pick.y - vr.top) + 'px';
  }
  function hidePvw() {
    clearTimeout(pvwT);
    if (pvwFor) pvwFor.removeAttribute('aria-describedby');
    pvwFor = null; pvw.hidden = true;
  }
  hlBtns.concat(dockBtns, [homeB], pvLinks).forEach(function (btn) {
    btn.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || TOUCH()) return;
      clearTimeout(pvwT); pvwT = setTimeout(function () { showPvw(btn); }, 300);
    });
    btn.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(pvwT); pvwT = setTimeout(hidePvw, 300);
    });
    btn.addEventListener('focus', function () { if (keyFocus(btn)) { clearTimeout(pvwT); showPvw(btn); } });
    btn.addEventListener('blur', function () { if (pvwFor === btn) hidePvw(); });
  });
  pvw.addEventListener('pointerenter', function () { clearTimeout(pvwT); });
  pvw.addEventListener('pointerleave', function () { clearTimeout(pvwT); pvwT = setTimeout(hidePvw, 300); });

  function layTop(el) {
    var t = el.getBoundingClientRect().top, tf = getComputedStyle(el).transform;
    if (tf && tf !== 'none' && W.DOMMatrix) t -= new DOMMatrix(tf).m42;
    return t;
  }
  function forced(btn) {
    S.moved = { el: btn, top: layTop(btn), where: btn.getAttribute('data-where') || '', away: false };
    if (history.state && history.state.v4 === 'moved') history.replaceState({ v4: 'moved' }, '');
    else history.pushState({ v4: 'moved' }, '');
    retGo.textContent = '↩ 回到刚才读的地方 · ' + S.moved.where;
    ret.hidden = false;
    var ch = btn.getAttribute('data-ch'), cur = (ch !== null && ch !== '' && tabs[+ch]) || $('.ptab[aria-current="true"]', bar) || tabs[0];
    var y0 = 0;
    if (keyFocus(btn)) { var yb = (cur.closest('.pbar') || cur).getBoundingClientRect().bottom + W.scrollY + 8 + ret.offsetHeight + 24 - W.innerHeight; if (yb > 0) y0 = Math.ceil(yb); }
    placeRet(W.scrollY - y0);
    topInset();
    scrollToY(y0, true);
    cur.focus({ preventScroll: true });
  }
  function placeRet(dy) {
    var offs = [24, 12, 0], best = 24, bestScore = 9;
    for (var i = 0; i < offs.length; i++) {
      ret.style.bottom = offs[i] + 'px';
      var sc = hitsContent(ret.getBoundingClientRect(), dy);
      if (sc === 0) return;
      if (sc < bestScore) { bestScore = sc; best = offs[i]; }
      if (i === 2 && bestScore === 2) offs.push(60, 72, 84, 96, 108, 120, 132);
    }
    ret.style.bottom = best + 'px';
  }
  function hitsContent(r, dy) {
    function sh(q) { return { left: q.left, right: q.right, top: q.top + dy, bottom: q.bottom + dy }; }
    var ctl = $$('button, a[href]', V).some(function (el) {
      if (ret.contains(el) || el.closest('[hidden]')) return false;
      var q = el.getBoundingClientRect(); return q.width > 0 && inter(sh(q), r, 4);
    });
    if (ctl) return 2;
    var tw = D.createTreeWalker(V, NodeFilter.SHOW_TEXT), n, rg = D.createRange();
    while ((n = tw.nextNode())) {
      if (!/\S/.test(n.textContent) || ret.contains(n) || pvw.contains(n)) continue;
      var pe = n.parentElement; if (!pe || pe.closest('[hidden]')) continue;
      var pr = pe.getBoundingClientRect(); if (pr.bottom + dy < r.top - 4 || pr.top + dy > r.bottom + 4) continue;
      rg.selectNodeContents(n);
      var rs = rg.getClientRects();
      for (var k = 0; k < rs.length; k++) if (rs[k].width > 0 && inter(sh(rs[k]), r, 4)) return 1;
    }
    return 0;
  }
  function backToMoved(fromPop) {
    var m = S.moved; if (!m) return;
    var docTop = layTop(m.el) + W.scrollY;
    var T = topInset(), top = m.top < T + 8 ? T + 16 : m.top, y = Math.round(docTop - top);
    scrollToY(y, false);
    m.el.focus({ preventScroll: true });
    ret.hidden = true; S.moved = null;
    keepY(y, m.el);
    if (!fromPop) { S.ignorePop++; history.back(); }
  }
  var KEEP_STOP = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  function keepY(y, el) {
    var done = false, until = now() + 400;
    var refocus = function () { if (el && (!D.activeElement || D.activeElement === D.body)) el.focus({ preventScroll: true }); };
    var stop = function (byUser) {
      if (done) return;
      done = true; W.removeEventListener('scroll', fix);
      KEEP_STOP.forEach(function (t) { W.removeEventListener(t, quit, true); });
      if (byUser !== true) refocus();
    };
    var quit = function () { stop(true); };
    var fix = function () {
      if (done) return;
      if (now() > until) { stop(); return; }
      if (Math.abs(W.scrollY - y) >= 1) { hush(600); W.scrollTo({ top: y, behavior: 'instant' }); refocus(); }
    };
    W.addEventListener('scroll', fix, { passive: true });
    KEEP_STOP.forEach(function (t) { W.addEventListener(t, quit, { capture: true, passive: true }); });
    setTimeout(stop, 450);
  }
  function dropRet() { ret.hidden = true; S.moved = null; }
  retGo.addEventListener('click', function () { backToMoved(false); });
  retX.addEventListener('click', dropRet);
  W.addEventListener('scroll', function () {
    var m = S.moved; if (!m || now() < quietUntil) return;
    var y0 = layTop(m.el) + W.scrollY - m.top;
    if (W.scrollY >= y0 - 100) dropRet();
  }, { passive: true });
  W.addEventListener('popstate', function () {
    if (S.ignorePop) { S.ignorePop--; return; }
    if (S.full) { closeFull(true); return; }
    if (S.moved) backToMoved(true);
  });

  function openFull(btn, run) {
    hidePvw();
    S.peek = '';
    S.full = { from: btn, y: W.scrollY };
    history.pushState({ v4: 'full' }, '');
    var bs = D.body.style; bs.position = 'fixed'; bs.top = -S.full.y + 'px'; bs.left = '0'; bs.right = '0'; bs.width = '100%';
    full.hidden = false; root.classList.add('v2-full');
    $('.pslot', full).appendChild(bar);
    S.slot = 'full';
    place(); render(); fullHint();
    closeB.focus({ preventScroll: true });
    if (run) run();
  }
  function fullHint() {
    var el = $('.pfull__hint', full), sc = W.screen || {}; if (!el) return;
    if (CFG.portrait) { el.textContent = '双指可以放大'; return; }
    var lng = Math.max(sc.width || 0, sc.height || 0), sht = Math.min(sc.width || 0, sc.height || 0);
    var cur = screenOf('full').getBoundingClientRect().width, land = Math.min(lng, (sht - 40 - 48) * CFG.ratio);
    el.textContent = (cur > 0 && land >= cur * 1.15) ? '横过来看更大，或双指放大' : '双指可以放大';
  }
  function closeFull(fromPop) {
    var f = S.full; if (!f) return;
    S.full = null;
    S.peek = '';
    full.hidden = true; root.classList.remove('v2-full');
    var bs = D.body.style; bs.position = ''; bs.top = ''; bs.left = ''; bs.right = ''; bs.width = '';
    W.scrollTo({ top: f.y, behavior: 'instant' });
    SLOTS.cover.appendChild(bar);
    S.slot = 'cover';
    place(); render();
    if (f.from) f.from.focus({ preventScroll: true });
    keepY(f.y, f.from);
    if (!fromPop) { S.ignorePop++; history.back(); }
  }
  closeB.addEventListener('click', function () { closeFull(false); });
  fullB.addEventListener('click', function () { openFull(fullB, null); });
  D.addEventListener('focusin', function (e) {
    var t = e.target;
    if (!S.full || t === frame || full.contains(t)) return;
    var f = $$('button, a[href]', full).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    if (!f.length) return;
    (frame.compareDocumentPosition(t) & 4 ? (f[1] || f[0]) : f[0]).focus({ preventScroll: true });
  }, true);
  full.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, a[href]', full).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    if (!f.length) return;
    var i = f.indexOf(D.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!pvw.hidden) { hidePvw(); return; }
    if (S.full) closeFull(false);
  });

  function protoUrl() {
    var src = frame.getAttribute('data-src');
    if (P.fail) src = src.replace(/index\.html/, 'not-here-404.html');
    var sc = sceneOf(startA) || SCENES[0];
    return src + '&scene=' + encodeURIComponent(sc) + '&s=' + encodeURIComponent(startA);
  }
  function fail() {
    S.failed = true; S.ready = false; V.classList.add('is-failed'); V.classList.remove('is-ready');
    poster.hidden = false; render();
  }
  function armLoad() { clearTimeout(S.loadT); S.loadT = setTimeout(function () { if (!S.ready) fail(); }, 12000); }
  var posterSrc = (startA === CFG.start && V.getAttribute('data-poster')) || thumb(startA, 2400) || thumb(CFG.start, 2400);
  poster.src = posterSrc; awayImg.src = posterSrc;
  var mpSrc = V.getAttribute('data-mposter'), mpEl = null;
  S.mp = !!(mpSrc && MPFIT() && !P.state && startA === CFG.start);
  if (S.mp) {
    mpEl = D.createElement('div'); mpEl.className = 'pmp';
    mpEl.innerHTML = '<img class="pmp__img" alt="" decoding="async"><button type="button" class="pmp__btn">加载可点原型</button>';
    var mpImg = $('img', mpEl); mpImg.alt = V.getAttribute('data-mposter-alt') || ''; mpImg.src = mpSrc;
    frameBox.appendChild(mpEl); V.classList.add('is-mp');
    D.addEventListener('click', function (e) {
      if (!S.mp) return;
      var t = e.target && e.target.closest ? e.target.closest('#pframe, #pbar button, #pbar a, .act, [data-go]') : null;
      if (!t || !V.contains(t)) return;
      var later = t === prevB || t === nextB || tabs.indexOf(t) >= 0;
      mpLoad();
      if (later) { e.preventDefault(); e.stopImmediatePropagation(); whenReady(function () { t.click(); }); }
    }, true);
  }
  function mpLoad() {
    if (!S.mp) return;
    var ref = content || bar, t0 = ref.getBoundingClientRect().top;
    S.mp = false; V.classList.remove('is-mp'); if (mpEl) mpEl.hidden = true;
    frame.src = protoUrl(); armLoad(); place(); render();
    var dt = ref.getBoundingClientRect().top - t0; if (Math.abs(dt) >= 1) W.scrollBy({ top: dt, behavior: 'instant' });
  }
  if (P.state === 'error') { S.failed = true; V.classList.add('is-failed'); }
  else if (P.state !== 'loading' && !S.mp) { frame.src = protoUrl(); armLoad(); }

  var hint = D.createElement('p'), tried = false;
  hint.className = 'pframe__hint'; hint.setAttribute('aria-hidden', 'true'); hint.hidden = true;
  hint.textContent = V.getAttribute('data-hint') || '可点击原型 · 点界面或 ‹ › 试';
  frameBox.appendChild(hint);
  function tryOn() { if (!tried) { tried = true; hintSync(); } }
  W.addEventListener('blur', function () { if (D.activeElement === frame) tryOn(); });
  bar.addEventListener('click', tryOn);
  D.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('.act, [data-go], [data-dock]')) tryOn(); });
  frame.addEventListener('error', fail);
  reloadB.addEventListener('click', function () {
    P.state = ''; S.failed = false; S.ready = false; S.shown = false; V.classList.remove('is-failed');
    poster.hidden = false; render();
    var url = protoUrl();
    if (frame.getAttribute('src')) frame.contentWindow.location.replace(url); else frame.src = url;
    armLoad();
  });

  function relayout() {
    if (S.mp && !MPFIT()) mpLoad();
    if (docked()) {
      if (FULLONLY()) { collapse('stay'); }
      else SLOTS[S.slot].style.setProperty('--dockW', dockSize() + 'px');
    }
    place(); render();
    if (S.full) fullHint();
    if (frameBox.classList.contains('is-kbd')) fitKbd();
  }
  W.addEventListener('resize', relayout);
  W.addEventListener('load', place);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(place);
  if ('ResizeObserver' in W) {
    var ro = new ResizeObserver(function () { place(); });
    ro.observe(V); if (article) ro.observe(article);
    Object.keys(SLOTS).forEach(function (k) { ro.observe(screenOf(k)); });
  }
  place(); render();

  if (SHOW_ALIAS) W.V4 = {
    S: S, log: LOG, cfg: CFG,
    go: function (to) { go(to, null, 'page'); },
    test: {
      asUser: function (to) { post({ type: 'proto-go', to: to }); },
      go: function (to, sel) { var el = sel ? $(sel) : hlBtns[0]; go(to, el, 'page'); }
    }
  };
  if (P.debug) V.setAttribute('data-debug', '1');
})();

(function () {
  'use strict';
  var V = document.querySelector('.v2');
  if (!V) return;
  var SECS = [].slice.call(V.querySelectorAll('section.gal[data-gal]'));
  if (!SECS.length) return;
  var LW = 1512;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var NARROW = window.matchMedia('(max-width: 767px)');
  var ELBOW = V.getAttribute('data-lead') === 'elbow';
  var TOC = V.querySelector('.toc');
  var APIS = window.__gal = [];
  var globalFlat = false;

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function mk(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function nums(s) { return String(s || '').split(',').map(Number); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function txt(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function jump(y, smooth) {
    y = Math.max(0, Math.round(y));
    if (smooth) { window.scrollTo({ top: y, behavior: 'smooth' }); return; }
    var de = document.documentElement, sb = de.style.scrollBehavior;
    de.style.scrollBehavior = 'auto'; window.scrollTo(0, y); de.style.scrollBehavior = sb;
  }
  window.__navHold = function () {
    if (!NARROW.matches) return false;
    var t = document.querySelectorAll('.gal.is-pin [data-sc]'), vh = window.innerHeight;
    for (var i = 0; i < t.length; i++) { var r = t[i].getBoundingClientRect(); if (r.top < vh * 0.25 && r.bottom > vh * 0.5) return true; }
    return false;
  };
  function topInset() {
    var m = 0;
    if (!NARROW.matches) return 0;
    if (window.__navAuto) return 0;
    [window.innerWidth / 2, 24, window.innerWidth - 24].forEach(function (x) {
      var e = document.elementFromPoint(x, 2);
      while (e && e !== document.body && e !== document.documentElement) {
        var cs = getComputedStyle(e);
        if (cs.position === 'fixed' || cs.position === 'sticky') {
          if (!e.classList.contains('gpin')) { var r = e.getBoundingClientRect(); if (r.top <= 1 && r.height < 200) m = Math.max(m, r.bottom); }
          break;
        }
        e = e.parentElement;
      }
    });
    return m;
  }

  var HOLD_MS = 400, holdT = 0, holdOn = false, holdDown = false;
  function holdSet(on) {
    holdOn = on;
    qa('#pframe iframe, #pbar').forEach(function (e) { e.style.pointerEvents = on ? 'none' : ''; });
  }
  function holdTaps() {
    holdSet(true); clearTimeout(holdT);
    holdT = setTimeout(function () { if (!holdDown) holdSet(false); }, HOLD_MS);
  }
  window.addEventListener('pointerdown', function () { if (holdOn) holdDown = true; }, { capture: true, passive: true });
  ['pointerup', 'pointercancel'].forEach(function (t) {
    window.addEventListener(t, function () { if (holdDown) { holdDown = false; holdTaps(); } }, { capture: true, passive: true });
  });

  function setup(sec) {
    var sc = q('[data-sc]', sec);
    var arts = qa('article.st', sc), N = arts.length;
    if (!N) return;
    var holder = q('.ixdock', sec), hBtn = holder && q('[data-dock]', holder);
    var LW = +sec.getAttribute('data-lw') || 1512, PH = sec.classList.contains('gal--phone'),
      SZ = (sec.getAttribute('data-sz') || '1200,2400').split(',');
    var steps = arts.map(function (a, i) {
      var im = q('img', a), ss = im.getAttribute('srcset') || '';
      var s = { k: i + 1, a: a, id: a.id, r: nums(a.getAttribute('data-r')), mk: nums(a.getAttribute('data-mk')),
        fh: +a.getAttribute('data-h') || 982, src: im.getAttribute('src'), srcset: ss,
        thumb: (ss.split(',')[0] || '').trim().split(/\s+/)[0] || im.getAttribute('src'),
        dp: q('.st__dp', a).innerHTML, say: q('.st__say', a).innerHTML, btn: q('[data-dock]', a), alt: im.getAttribute('alt') || '' };
      s.full = s.r[0] <= 0 && s.r[1] <= 0 && s.r[2] >= LW - 1;
      return s;
    });
    var byId = {};
    var others = qa('.idx__it', sec).map(function (it) {
      var th = q('img', it).getAttribute('src'), big = th.replace('__' + SZ[0] + '.webp', '__' + SZ[1] + '.webp');
      var sEl = q('.idx__s', it);
      var o = { id: it.getAttribute('data-id'), to: it.getAttribute('data-to'), fh: +it.getAttribute('data-h') || 982,
        r: it.hasAttribute('data-r') ? nums(it.getAttribute('data-r')) : null, br: it.hasAttribute('data-br'),
        k: clamp(+it.getAttribute('data-step') || 1, 1, N), t: q('.idx__t', it).innerHTML, s: sEl ? sEl.innerHTML : '',
        thumb: th, big: big, srcset: th + ' ' + SZ[0] + 'w, ' + big + ' ' + SZ[1] + 'w',
        alt: q('img', it).getAttribute('alt') || (q('.idx__t', it).textContent.trim() + (sEl ? '：' + sEl.textContent.trim() : '')) };
      byId[o.id] = o;
      return o;
    });

    var pin = mk('div', 'gpin');
    pin.innerHTML =
      '<div class="gpin__top"><p class="gpin__h"></p>' +
      '<button type="button" class="act gpin__dock"><span class="d">＋ 在这里打开原型</span><span class="m">单独看</span><span class="g m" aria-hidden="true">⤢</span></button></div>' +
      '<p class="gsay"></p>' +
      '<div class="gstage"><div class="gcam"><img alt="" decoding="async"></div><i class="gveil" hidden></i><i class="gdot" hidden></i></div>' +
      (ELBOW ? '<i class="glead glead--elbow" hidden><svg aria-hidden="true" focusable="false"><path d=""/></svg></i>' : '<i class="glead" hidden></i>') +
      '<div class="gplate"><p class="gplate__hint">点一张，大图就换成它</p><div class="gplate__row">' +
      '<div class="gplate__g gplate__g--main"><p class="gplate__k">主流程</p><div class="gplate__th"></div></div>' +
      '<div class="gplate__g gplate__g--oth"><p class="gplate__k">其他情况（<span class="gn">0</span>）</p><div class="gplate__th"></div></div>' +
      '<p class="gcount"><b>1</b><span> / ' + N + '</span></p></div></div>' +
      '<p class="gsr" role="status" aria-atomic="true"></p>';
    var old = q('.sc__stage', sc);
    if (old) sc.replaceChild(pin, old); else sc.insertBefore(pin, sc.firstChild);
    var head = q('.gpin__h', pin), dockP = q('.gpin__dock', pin), say = q('.gsay', pin), stage = q('.gstage', pin),
      cam = q('.gcam', pin), camImg = q('img', cam), veil = q('.gveil', pin), dot = q('.gdot', pin), lead = q('.glead', pin),
      row = q('.gplate__row', pin), thMain = q('.gplate__g--main .gplate__th', pin), othG = q('.gplate__g--oth', pin),
      thOth = q('.gplate__th', othG), gn = q('.gn', pin), cnt = q('.gcount b', pin),
      sayLive = q('.gsr', pin), sayLast = null;
    var live = false, forced = false, tok = 0, G = null, M = null, LD = null;
    var L = { T: 14, W: 0, H: 0, stepH: 860 };
    var state = { step: 1, ix: null, seen: {} };
    var api = { id: sec.id, steps: N, state: state };

    function dist() { return L.T - sc.getBoundingClientRect().top; }
    function stuck() { var d = dist(); return d >= -2 && d <= N * L.stepH + 2; }

    steps.forEach(function (s) {
      var b = mk('button', 'gth', '<span class="gth__i"><img src="' + s.thumb + '" alt="" loading="lazy" decoding="async"></span><span class="gth__t"><b>' + s.k + '</b> ' + s.dp + '</span>');
      b.type = 'button';
      b.setAttribute('aria-label', s.k + ' ' + txt(s.dp) + '（主流程）');
      b.addEventListener('click', function () {
        if (s.k === state.step && api.pinned() && stuck()) { state.ix = null; render(); } else api.goStep(s.k);
      });
      thMain.appendChild(b); s.th = b;
    });
    others.forEach(function (o) {
      var b = mk('button', 'gth gth--o', '<span class="gth__i"><img src="' + o.thumb + '" alt="" loading="lazy" decoding="async"></span><span class="gth__t">' + o.t + '</span>');
      b.type = 'button'; b.hidden = true;
      b.setAttribute('aria-label', txt(o.t) + '（其他情况）');
      b.addEventListener('click', function () { api.openIx(o.id); });
      thOth.appendChild(b); o.th = b;
    });

    var rail = null, tl = TOC && TOC.querySelector('a[href="#' + sec.id + '"]');
    if (tl) {
      rail = mk('div', 'tocs');
      rail.innerHTML = '<ol class="tocs__l">' + steps.map(function (s) { return '<li><a href="#' + s.id + '" data-gk="' + s.k + '">' + s.dp + '</a></li>'; }).join('') + '</ol>' +
        '<p class="tocs__m">已看 <b class="tocs__n">0</b> / ' + N + ' 张图</p>' +
        (others.length ? '<p class="tocs__m">另有 ' + others.length + ' 张可点开看</p>' : '');
      tl.parentNode.insertBefore(rail, tl.nextSibling);
    }
    var railLis = rail ? qa('li', rail) : [], railN = rail && q('.tocs__n', rail);
    function onGk(e) { var a = e.target.closest('[data-gk]'); if (!a) return; e.preventDefault(); api.goStep(+a.getAttribute('data-gk')); }
    sec.addEventListener('click', onGk);
    if (rail) rail.addEventListener('click', onGk);

    function markSeen(k) {
      if (state.seen[k]) return;
      state.seen[k] = 1;
      if (railN) railN.textContent = Object.keys(state.seen).length;
      steps[k - 1].th.classList.add('is-seen');
    }

    function layout() {
      var vh = window.innerHeight, can = !forced && !globalFlat && vh >= 440 && sc.clientWidth >= 280;
      sec.classList.toggle('is-pin', can);
      sec.classList.toggle('is-flat', !can);
      if (!can) return;
      var nar = NARROW.matches;
      L.T = Math.round(topInset() + (nar ? 8 : 14));
      L.stepH = Math.max(300, vh - 40);
      sec.style.setProperty('--gT', L.T + 'px');
      sec.style.setProperty('--stepH', L.stepH + 'px');
      var keep = say.innerHTML, mh = 0;
      say.style.minHeight = ''; say.style.transform = '';
      steps.forEach(function (s) { say.innerHTML = '<span class="gsay__t">' + s.say + '</span>'; mh = Math.max(mh, say.offsetHeight); });
      others.forEach(function (o) { if (!o.s) return; say.innerHTML = '<span class="gsay__t">' + o.s + '</span>'; mh = Math.max(mh, say.offsetHeight); });
      say.innerHTML = keep; say.style.minHeight = mh + 'px';
      stage.style.height = '0px';
      L.W = stage.clientWidth;
      var H = window.innerHeight - L.T - pin.offsetHeight - (nar ? 10 : 18);
      L.H = Math.round(clamp(H, 150, L.W * (PH ? (nar ? 1.9 : 1.5) : (nar ? 0.82 : 0.68))));
      stage.style.height = L.H + 'px';
      if (live) render(true);
    }

    function marks(g) {
      var m = g.mk, has = !!(m && m.length === 2 && !isNaN(m[0]) && !isNaN(m[1]));
      var dx = 0, dy = 0;
      if (g.veil) {
        var r = g.r, p = Math.min(6, 4.5 * g.z);
        veil.hidden = false;
        veil.style.left = (g.tx + r[0] * g.z - p).toFixed(1) + 'px'; veil.style.top = (g.ty + r[1] * g.z - p).toFixed(1) + 'px';
        veil.style.width = (r[2] * g.z + 2 * p).toFixed(1) + 'px'; veil.style.height = (r[3] * g.z + 2 * p).toFixed(1) + 'px';
      } else veil.hidden = true;
      dot.hidden = !has;
      if (has) { dx = g.tx + m[0] * g.z; dy = g.ty + m[1] * g.z; dot.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)'; }
      say.style.transform = '';
      lead.hidden = true; LD = null;
      if (ELBOW) { if (has) elbow(dx, dy); }
      else if (has && g.full) {
        var sw = say.offsetWidth, x = clamp(dx - 14, 0, Math.max(0, L.W - sw));
        say.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
        var top = say.offsetTop + say.offsetHeight + 3, bot = stage.offsetTop + dy - 8;
        if (bot - top > 8) {
          lead.hidden = false;
          lead.style.left = (stage.offsetLeft + dx - 0.75).toFixed(1) + 'px';
          lead.style.top = top + 'px'; lead.style.height = (bot - top) + 'px';
        }
      }
      M = has ? { dx: dx, dy: dy } : null;
    }

    function lastLine() {
      var t = q('.gsay__t', say); if (!t) return null;
      var rg = document.createRange(); rg.selectNodeContents(t);
      var rs = [].slice.call(rg.getClientRects());
      qa('*', t).forEach(function (el) { if (getComputedStyle(el).display === 'inline') rs = rs.concat([].slice.call(el.getClientRects())); });
      rs = rs.filter(function (r) { return r.width > 0.5 && r.height > 0.5; });
      if (!rs.length) return null;
      var b = Math.max.apply(null, rs.map(function (r) { return r.bottom; }));
      var ln = rs.filter(function (r) { return r.bottom > b - 4; });
      return { right: Math.max.apply(null, ln.map(function (r) { return r.right; })), top: Math.min.apply(null, ln.map(function (r) { return r.top; })), bottom: b };
    }
    function elbow(dx, dy) {
      var e = lastLine(); if (!e) return;
      var pr = pin.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      var px = sr.left - pr.left + dx, py = sr.top - pr.top + dy - 8, stT = sr.top - pr.top;
      var ex = e.right - pr.left, x1, y1;
      if (px >= ex + 14) { x1 = ex + 6; y1 = (e.top + e.bottom) / 2 - pr.top + 1; }
      else { x1 = ex + 2; y1 = Math.min(e.bottom - pr.top + 5, stT - 3); }
      if (py - y1 < 10) { LD = { skip: true }; return; }
      var d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'H' + px.toFixed(1) + 'V' + py.toFixed(1);
      qa('path', lead).forEach(function (p) { p.setAttribute('d', d); });
      lead.hidden = false;
      LD = { x1: x1, y1: y1, x2: px, y2: py, right: px >= ex + 14 };
    }

    function thumbs(k, o) {
      steps.forEach(function (x) {
        var cur = x.k === k;
        x.th.classList.toggle('is-cur', cur && !o);
        x.th.classList.toggle('is-here', cur && !!o);
        if (cur && !o) x.th.setAttribute('aria-current', 'step'); else x.th.removeAttribute('aria-current');
      });
      var n = 0;
      others.forEach(function (x) { var on = x.k === k; x.th.hidden = !on; if (on) n++; x.th.classList.toggle('is-cur', x === o); });
      gn.textContent = n; othG.hidden = !n;
      railLis.forEach(function (li, i) { li.classList.toggle('on', i + 1 === k); });
      var t = o ? o.th : steps[k - 1].th;
      if (row.scrollWidth > row.clientWidth + 2) row.scrollLeft = Math.max(0, t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2);
    }

    function render(instant) {
      if (!L.W || !api.pinned()) return;
      var k = state.step, s = steps[k - 1], o = state.ix ? byId[state.ix] : null;
      var fh = o ? o.fh : s.fh, r = o ? (o.r || [0, 0, LW, PH ? fh : 982]) : s.r, full = !o && s.full, fr = r;
      if (!o && !full && s.mk.length === 2 && !isNaN(s.mk[0])) {
        var x0 = Math.min(r[0], s.mk[0] - 14), y0 = Math.min(r[1], s.mk[1] - 14);
        fr = [x0, y0, Math.max(r[0] + r[2], s.mk[0] + 14) - x0, Math.max(r[1] + r[3], s.mk[1] + 14) - y0];
      }
      var z = Math.min(L.W / fr[2], L.H / fr[3], full ? 99 : 1.5);
      var iw = LW * z, ih = fh * z;
      var tx = L.W / 2 - (fr[0] + fr[2] / 2) * z, ty = L.H / 2 - (fr[1] + fr[3] / 2) * z;
      tx = iw <= L.W ? (L.W - iw) / 2 : clamp(tx, L.W - iw, 0);
      ty = ih <= L.H ? (L.H - ih) / 2 : clamp(ty, L.H - ih, 0);
      var cov = Math.min(L.W, r[2] * z) * Math.min(L.H, r[3] * z) / (L.W * L.H);
      var g = { z: z, tx: tx, ty: ty, r: r, full: full, veil: !full && (!o || !!o.r) && cov < .8, cov: cov, mk: o ? null : s.mk };
      var src = o ? o.big : s.src, srcset = o ? o.srcset : s.srcset, sizes = Math.max(240, Math.round(iw)) + 'px';
      var me = ++tok;
      function texts() {
        head.innerHTML = o ? '其他情况 · <b>' + o.t + '</b>' : '图 ' + k + ' · <b>' + s.dp + '</b>';
        say.innerHTML = o ? (o.s ? '<span class="gsay__t">' + o.s + '</span>' : '') : '<span class="gsay__t">' + s.say + '</span>';
        say.style.transform = ''; cnt.textContent = k; thumbs(k, o);
        var m = o ? head.textContent + (say.textContent ? '。' + say.textContent : '') : '图 ' + k + ' / ' + N + ' · ' + (q('b', head) || head).textContent + (say.textContent ? '。' + say.textContent : '');
        if (sayLast !== null && m !== sayLast) sayLive.textContent = m;
        sayLast = m;
      }
      function go() {
        if (me !== tok) return;
        var swap = camImg.getAttribute('data-src') !== src;
        texts();
        if (swap) { camImg.sizes = sizes; camImg.srcset = srcset; camImg.src = src; camImg.setAttribute('data-src', src); }
        camImg.alt = (o ? o.alt : s.alt) || '';
        cam.style.height = fh + 'px';
        cam.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + z.toFixed(4) + ')';
        G = g; marks(g); syncProxy();
        if (swap && !instant && !RM.matches && cam.animate) cam.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
      }
      if (camImg.getAttribute('data-src') === src) go();
      else {
        if (!camImg.getAttribute('data-src')) texts();
        var pre = new Image(); pre.sizes = sizes; pre.srcset = srcset; pre.src = src;
        if (pre.decode) pre.decode().then(go, go); else { pre.onload = pre.onerror = go; }
      }
    }

    function tick() {
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      if (rail) rail.classList.toggle('is-open', r.top < vh * 0.5 && r.bottom > vh * 0.5);
      if (!api.pinned() || r.bottom < -vh || r.top > vh * 2) return;
      if (!live) { live = true; render(true); }
      var d = dist(), k = clamp(Math.floor(d / L.stepH) + 1, 1, N);
      if (d >= -2 && d <= N * L.stepH + 2) markSeen(k);
      if (k !== state.step) { state.step = k; state.ix = null; render(); }
    }

    var reals = steps.map(function (s) { return s.btn; }).concat(hBtn ? [hBtn] : []).filter(Boolean);
    function curReal() { return state.ix ? hBtn : steps[state.step - 1].btn; }
    function syncProxy() {
      var r = curReal(), v = r && r.getAttribute('aria-disabled') === 'true' ? 'true' : 'false';
      if (dockP.getAttribute('aria-disabled') !== v) dockP.setAttribute('aria-disabled', v);
    }
    function anyOpen() { return reals.some(function (b) { return b.getAttribute('aria-expanded') === 'true'; }); }
    function unflat(back) {
      if (!forced) return;
      forced = false;
      if (holder) holder.hidden = true;
      var r0 = sec.getBoundingClientRect(), vis = r0.bottom > 0 && r0.top < window.innerHeight;
      layout();
      if (vis && back) setTimeout(function () { api.goStep(api._back || state.step, true); }, 30);
      else if (r0.bottom <= 0) window.scrollBy(0, sec.getBoundingClientRect().bottom - r0.bottom);
    }
    var mo = new MutationObserver(function () {
      syncProxy();
      if (forced && !anyOpen()) setTimeout(function () { if (forced && !anyOpen()) unflat(true); }, 80);
    });
    reals.forEach(function (b) { mo.observe(b, { attributes: true, attributeFilter: ['aria-expanded', 'aria-disabled'] }); });
    dockP.addEventListener('click', function () {
      var o = state.ix ? byId[state.ix] : null, real = o ? hBtn : steps[state.step - 1].btn;
      if (!real || real.getAttribute('aria-disabled') === 'true') return;
      if (o) {
        holder.hidden = false;
        holder.classList.toggle('pfig', !o.br); holder.classList.toggle('brc', o.br);
        holder.setAttribute('data-to', o.to); holder.setAttribute('data-label', txt(o.t));
        var bt = q('.brc__t', holder); if (bt) bt.textContent = txt(o.t);
      }
      if (NARROW.matches || (window.matchMedia('(hover: none)').matches && window.innerHeight < 500)) { if (holder) holder.hidden = true; real.click(); return; }
      api._back = state.step;
      forced = true; layout();
      var tgt = o ? holder : steps[state.step - 1].a;
      jump(tgt.getBoundingClientRect().top + window.pageYOffset - L.T - 8);
      real.click();
      setTimeout(function () { if (forced && !anyOpen()) unflat(true); }, 700);
    });

    var hov = !!(window.matchMedia && window.matchMedia('(hover: hover)').matches), tapOn = V.getAttribute('data-app') !== 'verso';
    var TAP_PX = 10, TAP_MS = 400, STILL_MS = 120, tap = null, scrT = -1e4;
    if (hov) stage.classList.add('is-click');
    if (tapOn) {
      stage.style.webkitTapHighlightColor = 'transparent';
      window.addEventListener('scroll', function () { scrT = performance.now(); }, { passive: true });
      window.addEventListener('pointerdown', function (e) { if (tap && !e.isPrimary) tap.bad = true; }, { capture: true, passive: true });
      stage.addEventListener('pointerdown', function (e) {
        if (!e.isPrimary) return;
        var t = performance.now();
        tap = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY, t: t, bad: t - scrT < STILL_MS, ok: false };
      }, { passive: true });
      stage.addEventListener('pointermove', function (e) {
        if (tap && e.isPrimary && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > TAP_PX) tap.bad = true;
      }, { passive: true });
      stage.addEventListener('pointercancel', function () { if (tap) tap.bad = true; }, { passive: true });
      stage.addEventListener('pointerup', function (e) {
        if (tap && e.isPrimary) tap.ok = !tap.bad && performance.now() - tap.t <= TAP_MS && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) <= TAP_PX;
      }, { passive: true });
    }
    if (hov || tapOn) stage.addEventListener('click', function () {
      var g = tap; tap = null;
      if (g && (NARROW.matches || (!hov && window.innerHeight < 500))) { if (!g.ok) return; holdTaps(); }
      else if (!hov) return;
      dockP.click();
    });

    api.pinned = function () { return sec.classList.contains('is-pin'); };
    api.flat = function () { return sec.classList.contains('is-flat'); };
    api.layout = layout; api.tick = tick; api.render = render;
    api.goStep = function (k, instant) {
      k = clamp(Math.round(k) || 1, 1, N);
      var smooth = !instant && !RM.matches && Math.abs(k - state.step) <= 1;
      if (!api.pinned()) { jump(steps[k - 1].a.getBoundingClientRect().top + window.pageYOffset - 16, smooth); return; }
      jump(sc.getBoundingClientRect().top + window.pageYOffset - L.T + (k - 1) * L.stepH + L.stepH * 0.3, smooth);
      if (!smooth) { tick(); if (state.ix) { state.ix = null; render(true); } }
    };
    api.openIx = function (id) { if (!byId[id]) return; state.ix = id; live = true; render(); };
    api.aligned = function () {
      if (!G) return null;
      if (ELBOW) {
        if (!M) return lead.hidden;
        if (LD && LD.skip) return lead.hidden;
        if (lead.hidden || !LD) return false;
        var pr = pin.getBoundingClientRect(), dd = dot.getBoundingClientRect(), e = lastLine();
        if (!e) return false;
        var sx = LD.x1 + pr.left, sy = LD.y1 + pr.top;
        return Math.abs(LD.x2 + pr.left - (dd.left + dd.width / 2)) < 1.5 && LD.y2 + pr.top <= dd.top + 1 &&
          sx >= e.right - 1 && sx <= e.right + 8 && sy >= e.top - 1 && sy <= e.bottom + 8;
      }
      if (!G.full || !M) return lead.hidden;
      if (lead.hidden) return false;
      var l = lead.getBoundingClientRect(), d = dot.getBoundingClientRect(), s = say.getBoundingClientRect();
      return Math.abs(l.left + l.width / 2 - (d.left + d.width / 2)) < 1.5 && l.top >= s.bottom - 1 && l.bottom <= d.top + 1 && l.left >= s.left - 1 && l.left <= s.right + 1;
    };
    api.dotOk = function () {
      if (dot.hidden) return true;
      var d = dot.getBoundingClientRect(), s = stage.getBoundingClientRect(), cx = d.left + d.width / 2, cy = d.top + d.height / 2;
      return cx > s.left && cx < s.right && cy > s.top && cy < s.bottom;
    };
    api.info = function () {
      return { step: state.step, ix: state.ix, seen: Object.keys(state.seen).length, src: (camImg.getAttribute('data-src') || '').split('/').pop(),
        z: G && +G.z.toFixed(3), full: G && G.full, lead: !lead.hidden, dot: !dot.hidden, veil: !veil.hidden, cov: G && +G.cov.toFixed(2), W: L.W, H: L.H, stepH: L.stepH, T: L.T,
        pinH: pin.offsetHeight, others: others.filter(function (o) { return !o.th.hidden; }).length };
    };

    var nx = sec.nextElementSibling; while (nx && !nx.id) nx = nx.nextElementSibling;
    var gt = q('.gal__text', sec);
    if (nx && gt && !q('.gskip', sec)) { var sk = mk('a', 'gskip', '跳过这组图 ↓'); sk.href = '#' + nx.id; gt.appendChild(sk); }
    sec.classList.add('is-js');
    layout();
    APIS.push(api);
    var h = location.hash.slice(1);
    steps.forEach(function (s) { if (s.id === h) setTimeout(function () { api.goStep(s.k, true); }, 150); });
  }

  SECS.forEach(setup);
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; APIS.forEach(function (a) { a.tick(); }); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  var rz = 0, rzW = window.innerWidth;
  window.addEventListener('resize', function () { if (NARROW.matches && window.innerWidth === rzW) return; rzW = window.innerWidth; clearTimeout(rz); rz = setTimeout(function () { APIS.forEach(function (a) { a.layout(); }); onScroll(); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { APIS.forEach(function (a) { a.layout(); }); onScroll(); });
  window.__galFlat = function (on) { globalFlat = !!on; APIS.forEach(function (a) { a.layout(); }); onScroll(); };
  onScroll();
})();
