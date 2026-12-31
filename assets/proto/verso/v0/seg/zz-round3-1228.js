(function () {
  var ALL = {}; (window.FLOW_SEGMENTS || []).forEach(function (g) { (g.screens || []).forEach(function (s) { ALL[s.id] = s; }); });
  var VA = window.VA_KIT, VB = window.VB_KIT || {}, W = 402;
  var H00 = '40000277:65970', INFO = '40000287:69500', ASK = '40000772:161302', H0D = '40000277:66006', INFO0 = '40000287:69599', FW = '40000772:161413', FW0 = '40000772:161514', FW1 = '40000775:319726',
    H01 = '40000277:66027', H1B = '40000277:66045', H1C = '40000277:66064', H1D = '40000277:66083', H1E = '40000277:66102', H1F = '40000277:66122', H1H = '40000299:74362', H1I = '40000277:67281', H1J = '40000772:168381', H1K = '40000772:168468',
    E03 = '40000277:66259', E3B = '40000277:66286', E3E = '40000277:66370', E3F = '40000277:66397', E3S = '40000776:325660', E3J = '40000770:160383', E3K = '40000772:174461',
    P05 = '40000334:72791', CAM = '40000334:73172', FILES = '40000334:73251', JPG = '40000772:264775', PNG = '40000772:264920', TXT = '40000772:261838', PROC = '40000334:72904', K05 = '40000772:273856', DONE = '40000793:542189', OLD05C = '40000334:72939', UNDONE = '40000334:73475', PHOTO = '40000334:73464', FAIL = '40000334:73008', NOEDGE = '40000772:277361', LINKED = '40000772:277884',
    D1 = '40000793:541647', D2 = '40000793:542046', D3 = '40000793:541787', D4 = '40000793:541871',
    V4 = '40000277:66834', V1 = '40000277:66822', V2 = '40000277:66826', V4B = '40000772:192413',
    S2 = '40000277:66145', S2B = '40000277:66172', S2C = '40000277:66201', WALLET = '40000277:67078', L1 = '40000277:67252', BIO = '40000277:67058';

  var R3 = String(window.VERSO_R3 || 'ABC'), QB = R3.indexOf('B') >= 0, QC = QB && R3.indexOf('C') >= 0;

  if (QC) ['Y4_40000277-66027', 'Y4_40000793-541787', 'Y4_40000277-66083', 'Y4_40000772-168381', 'Y4_40000277-67281', 'Y4_40000772-168468', 'Y4_40000287-69500', 'Y4_40000287-69599', 'Y4_40000291-73085', 'Y4_40000277-66286', 'Y4_40000334-73251', 'Y4_40000772-264775', 'Y4_40000772-264920', 'Y4_40000772-261838'].forEach(function (n) { var s = ALL[n.slice(3).replace('-', ':')]; if (s) s.img = 'img/' + n + '.jpg'; });
  if (QC) (ALL[D4].regions || []).forEach(function (r) { r.img = 'img/Y4_03first_滚动内容.webp'; });

  var KEYS = ['name', 'job', 'co', 'slo', 'bio'], D0 = { name: 'Sarah Mitchell', job: 'Account Director', co: 'Flowtica', slo: 'Ideas into reality.', bio: 'Account director at Flowtica.' };
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  var FIRST = [D1, D3, D4];
  function anew(id) {
    var S = window.FLOW.state, o = st(); if (!(o.has || (id === D1 && jumped))) return;
    delete S.card; S.photoCard = false; var s = st(); if (id !== D1) { s.conn = o.conn; s.fw = o.fw; }
  }
  function unfill() {
    var s = st(), p = s.prev || { d: { name: '', job: '', co: '', slo: '', bio: '' }, has: false, photo: false, face: 'port' };
    s.d = cp(p.d); s.has = p.has; s.photo = p.photo; s.face = p.face; window.FLOW.state.photoCard = !!p.pc;
  }
  function st() { var S = window.FLOW.state; return S.card || (S.card = { d: { name: '', job: '', co: '', slo: '', bio: '' }, has: false, photo: false, face: 'port', sent: null, conn: null, fw: false, prev: null, reading: false, png: false }); }
  function face() { var s = st(); return cp({ d: s.d, photo: s.photo, face: s.face }); }
  function dirty() { var s = st(); return !!s.old || JSON.stringify(s.sent) !== JSON.stringify(face()); }
  function ensure() { var s = st(); if (!s.has) { s.d = cp(D0); s.has = s.photo = true; s.face = 'port'; s.sent = null; } }
  var CARRY = QB && !!window.VERSO_CARRY || QB && /[?&]carry=1(&|$)/.test(location.search);
  function editing(id) { return /^第 3 步/.test(ALL[id].group || '') || id === D4; }
  function settle() { var s = st(); if (s.has) { s.d = cp(D0); s.photo = true; } else s.d = { name: '', job: '', co: '', slo: '', bio: '' }; s.face = 'port'; }
  function publish() { ensure(); st().sent = face(); st().old = false; }
  VA.store = {
    get: function (k, base) { var s = st(); return s.has || s.d[k] ? s.d[k] : base; },
    begin: function (k) { if (k === 'name') st().name0 = st().d.name; },
    set: function (k, v) { var s = st(); if (k === 'name' && !v.trim() && s.has) { s.noName = true; if (s.name0) s.d.name = s.name0; aim(); return live(); }
      if (k === 'name') s.noName = false; s.d[k] = v; aim(); live(); }
  };
  function live() {
    var id = cur(); if ([E03, E3S, E3E, D4].indexOf(id) < 0) return;
    var e = document.querySelector('.fl-screen[data-id="' + id + '"]:not(.fl-clone)'); if (!e) return;
    [].forEach.call(e.querySelectorAll('.vz-root'), function (n) { n.remove(); }); paint(e, id);
  }
  function home() { var s = st(); return !s.has ? D3 : s.conn === false ? H1F : dirty() ? H1B : H01; }
  var toHome = [];
  function hs(id) { return ALL[id].hotspots || (ALL[id].hotspots = []); }
  function hot(id, re) { return hs(id).filter(function (h) { return re.test(h.label || ''); })[0]; }
  function aim() {
    if (!QB) return; var s = st(), to = home();
    [S2, S2B, S2C].forEach(function (id) { var h = hot(id, /^返回/); if (!h) return; h.to = from2 || to; h.t = 'push'; h.reverse = true; });
    if (CARRY && cur() === D4 && s.d.name.trim()) to = s.conn === false ? H1F : H1B;
    toHome.forEach(function (h) { h.to = to; if (h._back) { h.pop = to === D3; h.reverse = !h.pop; } });
    var h3 = hot(D3, /^房子/); h3.to = s.conn === false ? D1 : D2; h3.pop = true;
    var g = window.GUIDE;
    if (g) {
      g['01-first'][1] = s.conn === false ? '先建名片，发布前再连' : '连上了，还没有名片';
    }
  }
  function cur() { var c = window.FLOW.current && window.FLOW.current(); return c && c.id; }

  function add(id, list) { [].push.apply(hs(id), list); return ALL[id]; }
  function clone(h, o) { var n = {}, k; for (k in h) n[k] = h[k]; for (k in (o || {})) n[k] = o[k]; return n; }
  function like(from, re, o) { return clone(hot(from, re), o); }
  function wired(h) { delete h.press; delete h.cursor; delete h.fn; delete h.tab; return h; }
  var BK = { x: 7, y: 64, w: 44, h: 44, kind: 'icon', radius: 22, t: 'push', reverse: true, label: '返回' };
  if (QC) add(H1E, [like(H1B, /^Update/, { main: false, label: 'Update on Verso（再试一次）' }), like(H1B, /^Share/), like(H1B, /^Edit/), like(H1B, /^NFC/), like(H1B, /^点卡面/), like(H1B, /^房子/)]);
  if (QB) add(H1F, [like(H1B, /^Update/, { to: D2, t: 'push', seq: false, region: null, label: 'Connect Verso' }), like(H01, /^Share/), like(H01, /^Edit/), like(H01, /^NFC/), like(H01, /^房子/, { to: H0D })]);
  if (QC) add(H1I, [like(H1B, /^Share/), like(H1B, /^Edit/), like(H1B, /^NFC/), like(H1B, /^房子/)]);
  if (QC) add(H1K, [like(H1B, /^Share/), like(H1B, /^Edit/), like(H1B, /^NFC/), like(H1B, /^点卡面/), clone(BK, { to: H00 })]);
  if (QC) add(FAIL, [
    { x: 16, y: 722, w: 370, h: 52, kind: 'primary', radius: 20, tone: 'light', to: CAM, t: 'fade', label: 'Try Again' },
    { x: 16, y: 786, w: 370, h: 52, kind: 'primary', radius: 20, tone: 'dark', to: P05, t: 'fade', label: 'Choose Another Photo' },
    clone(BK, { tone: 'dark', to: 'back', fallback: P05, t: 'fade', reverse: false })]);
  if (QC) add(NOEDGE, [
    { x: 16, y: 778, w: 370, h: 52, kind: 'primary', radius: 20, tone: 'light', to: PROC, t: 'fade', label: 'Read card' },
    { x: 210, y: 674, w: 176, h: 32, kind: 'pill', tone: 'dark', to: CAM, t: 'fade', label: 'Retake' },
    { x: 16, y: 674, w: 176, h: 32, kind: 'pill', tone: 'dark', press: true, label: 'Auto-Cut off' },
    { x: 16, y: 64, w: 44, h: 44, kind: 'icon', radius: 'half', tone: 'dark', to: 'back', fallback: CAM, t: 'fade', label: '✕' }]);
  if (QC) add(E3F, [
    { x: 16, y: 634, w: 104, h: 40, radius: 16, to: E3S, t: 'swap', region: { x: 0, y: 126, w: 402, h: 748 }, fit: true, label: 'Fit to 20' },
    clone(BK, { to: H1B, label: '返回名片首页' })]);
  add(E3E, [{ id: 'name', x: 16, y: 720, w: 370, h: 48, kind: 'field', label: 'Name' }, clone(BK, { to: H1B, label: '返回名片首页' }),
    { x: 92, y: 546, w: 218, h: 32, kind: 'pill', to: P05, t: 'rise', panel: { x: 0, y: 62, w: 402, h: 812 }, label: 'Create from Photo' }]);
  if (QC) add(V4B, [clone(hot(V1, /^回到手机/), { to: H1E, main: false }), { on: 'timer', ms: 4000, to: H1E, t: 'duo', duo: { step: 'back' }, dir: 'left', label: '回到手机' }]);
  if (QC) [S2B, S2C].forEach(function (id) {
    add(id, [like(S2, /^Copy link/), like(S2, /^Share…/), like(S2, /^返回/, { fallback: H01 })]);
    ALL[id].fn = ALL[S2].fn;
  });
  if (QC) add(S2B, [{ x: 16, y: 631, w: 370, h: 52, kind: 'row', radius: 20, tap: 'Choose what your code opens', cursor: 'default', fn: function () {}, label: 'Save Contact' }]);
  if (QC) hot(S2, /^返回/).fallback = H01;
  var pv = hot(LINKED, /^Preview/); if (QC) { pv.to = BIO; pv.t = 'custom'; pv.fn = hot(S2, /^对方扫/).fn; pv.dir = 'right'; }
  function unbound() { var s = st(); s.conn = false; s.sent = null; aim(); }
  if (QC) { var ub = wired(hot(ASK, /^Unbind/)); ub.to = H0D; ub.t = 'fade'; ub.unbind = true; hot(H00, /^Unbind/).ask = true; hot(H00, /^Custom/).tap = 'Choose a photo'; }
  if (QC) [D1, D2].forEach(function (id) { hot(id, /^Custom/).tap = 'Choose a photo'; });
  if (QB) add(H0D, [
    { x: 101, y: 120, w: 200, h: 304, kind: 'card', scale: .98, radius: 8, bgAt: { x: 96, y: 300 }, to: D2, t: 'fade', label: '点设备那块：连接' },
    { x: 121, y: 456, w: 160, h: 32, kind: 'pill', to: S2, t: 'push', label: 'Share card' },
    { x: 16, y: 512, w: 370, h: 126, kind: 'row', corners: [20, 20, 0, 0], to: H1F, t: 'push', label: 'Contact Card' },
    { x: 16, y: 638, w: 370, h: 124, kind: 'row', radius: 0, press: true, cursor: 'default', tap: 'Choose a photo', label: 'Custom Wallpaper' },
    { x: 16, y: 762, w: 370, h: 52, kind: 'row', corners: [0, 0, 20, 20], to: INFO0, t: 'push', label: 'Device Info' }]);
  if (QB) add(INFO0, [clone(BK, { to: H0D })]);
  if (QC) [FILES, JPG, PNG].forEach(function (id) { add(id, [{ x: 16, y: 491, w: 370, h: 88, kind: 'row', radius: 16, to: TXT, t: 'alert', panel: { x: 32, y: 286, w: 338, h: 288 }, radius2: 34, label: 'Meeting notes.txt' }]); });

  [E03, E3S, E3B, E3E, E3F, E3J, E3K, DONE, OLD05C, UNDONE, K05].forEach(function (id) { hs(id).forEach(function (h) { if (h.to === H1B) toHome.push(h); }); });
  if (QB) hs(D4).forEach(function (h) { if (h.to === D3) { h._back = true; h.t = 'push'; h.reverse = false; toHome.push(h); } });
  if (QB) [[H00, /^Contact/], [H0D, /^Contact/], [D1, /^Contact/], [D2, /^Contact/], [D2, /^1\.55/]].forEach(function (p) { toHome.push(hot(p[0], p[1])); });
  if (QC && window.GUIDE) window.GUIDE['03'][1] = '';
  if (QB && window.GUIDE) window.GUIDE['01f'] = ['点 Connect Verso', '发布前再连'];

  var css = document.createElement('style');
  css.textContent = '@font-face{font-family:"VzInter";font-weight:300 600;src:url(../../../fonts/verso/inter-latin-var.woff2) format("woff2")}@font-face{font-family:"VzAtk";font-weight:400;src:url(../../../fonts/verso/atkinson-latin-400.woff2) format("woff2")}@font-face{font-family:"VzAtk";font-weight:700;src:url(../../../fonts/verso/atkinson-latin-700.woff2) format("woff2")}@font-face{font-family:"VzMar";src:url(../../../fonts/marcellus-latin.woff2) format("woff2")}' +
    '.vz{position:absolute;overflow:hidden;pointer-events:none;user-select:none;z-index:2}.vz-f{position:absolute;left:0;top:0;width:528px;height:792px;transform-origin:0 0;color:#1a1a1a;font-family:VzAtk,"PingFang SC",sans-serif;background-size:100% 100%}.vz-f div,.vz-f i,.vz-f svg{position:absolute;display:block}.vz-f .s div{position:static}.vz-f .l{left:0;top:0;width:792px;height:528px;transform-origin:0 0;transform:translateX(528px) rotate(90deg)}' +
    '.vz-photo .vz-peek{display:none}.vz-t{position:absolute;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:VzInter,"PingFang SC",sans-serif;z-index:3}' +
    'html.fl-embed .fl-screen[data-dev]{background:transparent!important}.fl-shell.fl-noshell,.fl-shell.fl-noshell::before,.fl-shell.fl-noshell::after{box-shadow:none!important}';
  css.textContent += '.fl-hot.vz-hit{overflow:visible}.fl-hot.vz-hit::after{content:"";position:absolute;left:var(--pl);right:var(--pr);top:var(--pt);bottom:var(--pb)}.fl-pair-btn[role=button]::after{content:"";position:absolute;left:0;right:0;top:50%;height:max(100%,var(--vz-need,49px));transform:translateY(-50%)}';
  document.head.appendChild(css);
  ['600 16px VzInter', '700 58px VzAtk', '400 26px VzAtk', '30px VzMar'].forEach(function (f) { try { document.fonts.load(f); } catch (x) {} });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var QR = 'M0 0h7v1h-7zM9 0h1v1h-1zM11 0h3v1h-3zM18 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM13 1h5v1h-5zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM19 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM13 3h2v1h-2zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h4v1h-4zM14 4h1v1h-1zM16 4h4v1h-4zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h4v1h-4zM13 5h3v1h-3zM18 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h2v1h-2zM11 7h2v1h-2zM19 7h2v1h-2zM0 8h1v1h-1zM2 8h5v1h-5zM11 8h7v1h-7zM19 8h1v1h-1zM22 8h5v1h-5zM0 9h2v1h-2zM3 9h3v1h-3zM7 9h2v1h-2zM16 9h1v1h-1zM19 9h6v1h-6zM28 9h1v1h-1zM0 10h1v1h-1zM2 10h2v1h-2zM6 10h2v1h-2zM9 10h3v1h-3zM14 10h3v1h-3zM20 10h2v1h-2zM23 10h2v1h-2zM0 11h1v1h-1zM2 11h2v1h-2zM5 11h1v1h-1zM8 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM18 11h3v1h-3zM25 11h1v1h-1zM27 11h1v1h-1zM0 12h2v1h-2zM6 12h1v1h-1zM8 12h2v1h-2zM13 12h2v1h-2zM17 12h1v1h-1zM25 12h2v1h-2zM0 13h3v1h-3zM5 13h1v1h-1zM8 13h2v1h-2zM11 13h1v1h-1zM14 13h1v1h-1zM16 13h9v1h-9zM28 13h1v1h-1zM3 14h4v1h-4zM8 14h1v1h-1zM10 14h4v1h-4zM15 14h2v1h-2zM18 14h1v1h-1zM20 14h1v1h-1zM22 14h5v1h-5zM0 15h2v1h-2zM3 15h2v1h-2zM8 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM21 15h2v1h-2zM24 15h1v1h-1zM27 15h1v1h-1zM0 16h2v1h-2zM3 16h2v1h-2zM6 16h2v1h-2zM9 16h2v1h-2zM12 16h6v1h-6zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM25 16h2v1h-2zM0 17h1v1h-1zM5 17h1v1h-1zM8 17h5v1h-5zM14 17h1v1h-1zM16 17h1v1h-1zM19 17h6v1h-6zM26 17h1v1h-1zM28 17h1v1h-1zM0 18h1v1h-1zM3 18h1v1h-1zM5 18h3v1h-3zM9 18h1v1h-1zM11 18h3v1h-3zM15 18h2v1h-2zM20 18h1v1h-1zM22 18h3v1h-3zM26 18h1v1h-1zM0 19h1v1h-1zM3 19h3v1h-3zM8 19h3v1h-3zM12 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM19 19h1v1h-1zM23 19h2v1h-2zM27 19h1v1h-1zM0 20h3v1h-3zM5 20h2v1h-2zM13 20h2v1h-2zM17 20h1v1h-1zM20 20h5v1h-5zM26 20h3v1h-3zM8 21h1v1h-1zM10 21h1v1h-1zM13 21h1v1h-1zM18 21h3v1h-3zM24 21h5v1h-5zM0 22h7v1h-7zM12 22h9v1h-9zM22 22h1v1h-1zM24 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h3v1h-3zM24 23h1v1h-1zM27 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM17 24h2v1h-2zM20 24h5v1h-5zM26 24h3v1h-3zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM16 25h4v1h-4zM23 25h1v1h-1zM25 25h4v1h-4zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h3v1h-3zM15 26h3v1h-3zM19 26h1v1h-1zM21 26h7v1h-7zM0 27h1v1h-1zM6 27h1v1h-1zM13 27h1v1h-1zM15 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM23 27h3v1h-3zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM11 28h1v1h-1zM13 28h2v1h-2zM17 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM25 28h2v1h-2z';
  function T(x, y, w, font, s, more) { return '<div style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;font:' + font.replace(/"/g, "'") + ';' + (more || '') + '">' + esc(s) + '</div>'; }
  function draw(host, r, f, o) {
    o = o || {};
    var b = document.createElement('div'); b.className = 'vz vz-card'; b.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + (r.h || r.w * 1.5) + 'px;border-radius:' + Math.max(1, r.w / 90) + 'px';
    var n = document.createElement('div'); n.className = 'vz-f'; n.style.transform = 'scale(' + r.w / 528 + ',' + (r.h || r.w * 1.5) / 792 + ')';
    if (o.tone) n.style.filter = 'brightness(' + o.tone + ')';
    var d = f.d, img = f.face === 'photo' ? 'Y4_卡面_照片卡' : f.face === 'bc1' ? 'Y4_卡面_横版底' : 'Y4_卡面_人像底', h = '';
    n.style.backgroundImage = 'url(img/' + img + '.jpg)';
    if (f.face === 'bc1') h = '<div class="l">' + T(40, 42, 420, '400 14px/17px VzInter', 'TURNING CONVERSATIONS INTO DECISIONS', 'letter-spacing:1.68px;color:#5a5a5a') + T(40, 116, 440, '600 24px/29px VzInter,"PingFang SC"', d.co) + T(40, 166, 440, '400 18px/22px VzInter,"PingFang SC"', d.slo) + T(36, 254, 500, '52px/65px VzMar,"PingFang SC"', d.name, 'white-space:nowrap') + (d.job ? '<i style="left:40px;top:370px;width:300px;height:34px;background:#121212"></i>' + T(50, 376, 286, '400 18px/22px VzInter,"PingFang SC"', d.job, 'color:#fff;letter-spacing:.72px;text-transform:uppercase;white-space:nowrap;overflow:hidden') : '') + '</div>';
    else if (f.face !== 'photo') h = (f.photo ? '' : '<i style="left:48px;top:48px;width:432px;height:432px;background:#C1B9B6"></i>') +
      '<div class="s" style="left:48px;top:496px;width:290px"><div class="nm" style="font:700 58px/70px VzAtk,\'PingFang SC\';overflow-wrap:anywhere">' + esc(d.name) + '</div><div style="font:700 30px/30px VzAtk,\'PingFang SC\';letter-spacing:-.6px;margin-top:4px;white-space:nowrap">' + esc(d.job) + '</div></div>' +
      '<svg style="left:363.5px;top:530.5px;width:105px;height:105px" viewBox="0 0 29 29" shape-rendering="crispEdges"><path d="' + QR + '" fill="#1a1a1a"/></svg>' +
      T(48, 686, 432, '400 26px/31px VzAtk,"PingFang SC"', d.co) + T(48, d.co ? 725 : 686, 432, '400 26px/31px VzAtk,"PingFang SC"', d.slo);
    n.innerHTML = h; b.appendChild(n); host.appendChild(b);
    var nm = n.querySelector('.nm');
    if (nm) { nm.style.overflowWrap = 'normal'; for (var z = 58; z > (nm.scrollWidth > 290 ? 24 : 30) && (nm.offsetHeight > z * 2.5 || nm.scrollWidth > 290); z -= 2) nm.style.font = '700 ' + (z - 2) + 'px/' + Math.round((z - 2) * 1.2) + 'px VzAtk,"PingFang SC"'; if (nm.scrollWidth > 290) nm.style.maxWidth = Math.ceil(nm.scrollWidth * .55) + 'px'; nm.style.overflowWrap = 'anywhere'; }
    if (o.cut) b.style.clipPath = 'inset(0 0 ' + o.cut + 'px 0)';
    if (o.label) { var q = r.w / 207, t = text(host, { x: r.x, y: r.y + 145 * q, w: r.w, h: 20 * q }, 'Not connected', { size: 14.5 * q, weight: 500, color: '#fff', align: 'center' }); t.innerHTML = '<i style="display:inline-block;box-sizing:border-box;width:' + 9 * q + 'px;height:' + 9 * q + 'px;border:1px solid #fff;border-radius:50%;margin-right:' + 8 * q + 'px;vertical-align:-1px"></i>Not connected'; }
    return b;
  }
  function text(host, r, s, o) {
    var t = document.createElement('div'); t.className = 'vz-t'; t.textContent = s;
    t.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;font:' + (o.weight || 400) + ' ' + o.size + 'px/' + r.h + 'px ' + (o.font || 'VzInter') + ',"PingFang SC",sans-serif;color:' + o.color + ';text-align:' + (o.align || 'left') + ';letter-spacing:' + (o.ls || 0) + 'px;' + (o.bg ? 'background:' + o.bg : '');
    host.appendChild(t); if (o.fit) for (var z = o.size; z > 14 && t.scrollWidth > t.clientWidth; z -= 1) t.style.fontSize = z + 'px';
    return t;
  }
  function strip(host, src, r, fx) {
    var b = document.createElement('div'); b.className = 'vz'; b.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px';
    var i = document.createElement('div'); i.style.cssText = 'position:absolute;left:0;top:0;width:4px;height:' + r.h + 'px;transform-origin:0 0;transform:scaleX(' + r.w / 4 + ');background:url(' + src + ') ' + -(fx || 8) + 'px ' + -r.y + 'px/402px auto'; b.appendChild(i); host.appendChild(b); return b;
  }
  var HOME = { x: 88, y: 178.6, w: 207, h: 310.5 }, HERO = { x: 122, y: 138.7, w: 146, h: 219 }, EDIT = { x: 107, y: 175, w: 172, h: 258 };
  function dv(x, y, w, h) { var k = W / 600, t = (874 - 810 * k) / 2; return { x: x * k, y: y * k + t, w: w * k, h: h * k }; }
  var DEVF = dv(62, 58, 438, 657);
  var CARD = {}; [H01, H1B, H1C, H1D, H1J, H1E, H1K].forEach(function (id) { CARD[id] = [[HOME]]; });
  CARD[H1F] = [[HOME, { tone: .6, label: 1 }]]; CARD[H1H] = [[{ x: 16, y: 159.5, w: 370, h: 555 }, { tone: 1.02 }]];
  CARD[E03] = [[EDIT, { tone: 1.02, reg: 1 }]]; CARD[E3S] = CARD[E03]; CARD[E3B] = CARD[E3E] = [[EDIT, { tone: 1.02 }]];
  var TH = { x: 49.5, y: 509.3, w: 60, h: 90 }, TH0 = { x: 49.5, y: 527.8, w: 60, h: 90 };
  CARD[H00] = [[HERO, { dev: 1 }], [TH]]; CARD[H0D] = [[HERO, { tone: .6, label: 1, dev: 1 }], [TH0]];
  [INFO, FW, FW0, FW1].forEach(function (id) { CARD[id] = [[HERO, { dev: 1 }]]; }); CARD[INFO0] = CARD[INFO]; CARD[ASK] = [[HERO, { dev: 1, tone: .565, cut: 24 }]];
  CARD[V1] = [[DEVF, { dev: 1 }]]; CARD[V4B] = [[DEVF, { dev: 1 }]];
  CARD[D4] = CARD[E03]; CARD['40000772:278324'] = CARD['40000334:72718'] = [[EDIT, { tone: .612, cut: 85 }]];
  var BASE = JSON.stringify({ d: D0, photo: true, face: 'port' });

  function lift(host, id, r, to) {
    var b = document.createElement('div'); b.className = 'vz'; b.style.cssText = 'left:' + to.x + 'px;top:' + to.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;background:url(' + ALL[id].img + ') ' + -r.x + 'px ' + -r.y + 'px/402px auto'; host.appendChild(b);
  }
  var MIC = '40000772:174284', LOGO1 = '40000772:278324', LOGO2 = '40000334:72718';
  var ROWY = { name: 720, job: 810, co: 900, slo: 990, bio: 1080 }, FORMS = {};
  FORMS[E3B] = [0, ['name', 'job']]; FORMS[E3E] = [24, ['job']]; FORMS[E3F] = [-426, ['name', 'job', 'co']]; FORMS[E3J] = FORMS[E3K] = [-426, ['name', 'job', 'co', 'slo']]; FORMS[MIC] = [-426, ['name', 'job', 'co', 'slo', 'bio']];
  function rows(root, id, d) {
    var g = document.createElement('div'); g.style.cssText = 'position:absolute;left:0;top:0;width:402px;height:874px'; root.appendChild(g);
    if (id === MIC) { g.style.filter = 'brightness(.6)'; g.style.clipPath = "path(evenodd,'M0 0H402V874H0ZM85 323H317A34 34 0 0 1 351 357V517A34 34 0 0 1 317 551H85A34 34 0 0 1 51 517V357A34 34 0 0 1 85 323Z')"; }
    FORMS[id][1].forEach(function (k) {
      if (d[k] === D0[k]) return; var y = ROWY[k] + FORMS[id][0], v = d[k], b = document.createElement('div');
      b.className = 'vz'; b.style.cssText = 'left:24px;top:' + (y + 6) + 'px;width:354px;height:36px;background:#fff'; g.appendChild(b);
      text(g, { x: 32, y: y + 13, w: k === 'bio' ? 338 : 300, h: 22 }, v || VA.PH[k], { size: 16, weight: 500, color: v ? '#49434A' : '#8E8279' });
      if (k !== 'bio') text(g, { x: 328, y: y + 15, w: 42, h: 18 }, v.length + '/20', { size: 13, color: 'rgba(123,112,84,.7)', align: 'right' });
      if (y + 42 > 808 && id !== MIC) { b = document.createElement('div'); b.className = 'vz'; b.style.cssText = 'left:24px;top:' + (y + 6) + 'px;width:354px;height:36px;background:url(img/VA_03_底部渐隐.png) -24px ' + (802 - y) + 'px/402px auto no-repeat;z-index:4'; g.appendChild(b); }
      if (y + 42 > 861 && id === E3E) { b = document.createElement('div'); b.className = 'vz'; b.style.cssText = 'left:129px;top:861px;width:144px;height:5px;border-radius:3px;background:#000;z-index:5'; g.appendChild(b); }
    });
  }
  function caption(e, root, id, fc) {
    var rc = e.querySelector('.fl-region[data-region="form"] .fl-rcontent'), im = rc && rc.querySelector('img.fl-base'), on = QC && fc !== 'port', y = rc ? -126 : 0, h = root;
    e.classList.toggle('vz-photo', QC && fc === 'photo');
    if (im) im.style.clipPath = on ? "path(evenodd,'M0 0H402V1174H0ZM80 370H322V390H80Z')" : '';
    if (!on || (id === E3B && fc === 'bc1')) return;
    if (rc) { h = document.createElement('div'); h.className = 'vz-root'; h.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;pointer-events:none'; rc.appendChild(h); } else strip(h, ALL[id].img, { x: 80, y: 496, w: 242, h: 20 });
    text(h, { x: 80, y: 498 + y, w: 242, h: 16 }, fc === 'photo' ? 'Photo card 1 · Added just now' : 'Horizontal · Template 12 of 13', { size: 12, color: '#7B7054', align: 'center' });
    if (id !== E3B) [[228, '#928781'], [244, '#7E7055']].forEach(function (p) { var i = document.createElement('i'); i.className = 'vz'; i.style.cssText = 'left:' + p[0] + 'px;top:' + (482 + y) + 'px;width:8px;height:8px;border-radius:50%;background:' + p[1]; h.appendChild(i); });
  }
  var ROW = { x: 43, y: 520, w: 87, h: 111 }, ROWD = { x: -3, y: -67 }, ROWT = { x: 132.5, y: 520, w: 196, h: 111 }, FWR = { x: 326, y: 522, w: 44, h: 16 }, FWD = { x: -29, y: 104 };

  function paint(e, id) {
    if (e.querySelector('.vz-root')) return;
    var c = e.querySelector('.fl-content') || e, s = st(), f = face(), F0 = s.sent || f;
    var root = document.createElement('div'); root.className = 'vz-root'; root.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2;pointer-events:none';
    var hot0 = [].filter.call(c.children, function (n) { return n.classList.contains('fl-hot'); })[0]; c.insertBefore(root, hot0 || null);
    (CARD[id] || []).forEach(function (q) {
      var o = q[1] || {}, v = o.dev ? F0 : f, base = id === E3B ? null : BASE;
      if (id === E3B) v = f; if (JSON.stringify(v) === base) return;
      if (id === E3B && f.face === 'bc1' && JSON.stringify(f.d) === JSON.stringify(D0)) return;
      if (id === D4 && !s.d.name) return;
      if (o.reg) { var rc = e.querySelector('.fl-region[data-region="form"] .fl-rcontent'); if (!rc) return; draw(rc, { x: q[0].x, y: q[0].y - 126, w: q[0].w, h: q[0].h }, v, o).classList.add('vz-root'); return; }
      draw(root, q[0], v, o);
      if (id === V4B) { var b = document.createElement('div'), r = dv(308, 662, 152, 40); b.className = 'vz'; b.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;border-radius:' + r.h / 2 + 'px;background:url(' + ALL[V4B].img + ') ' + -r.x + 'px ' + (dv(0, 0, 0, 0).y - r.y) + 'px/402px auto'; root.appendChild(b); }
    });
    var d = f.d, same = JSON.stringify(d) === JSON.stringify(D0), sub = [d.job, d.co].filter(Boolean).join(' · '), src = ALL[id].img;
    if ([E03, E3S, E3B, E3E].indexOf(id) >= 0) caption(e, root, id, f.face);
    if (id === INFO && s.fw && QC) lift(root, FW, FWR, { x: FWR.x + FWD.x, y: FWR.y + FWD.y });
    if (id === D2 && s.has) { lift(root, H0D, ROW, { x: ROW.x + ROWD.x, y: ROW.y + ROWD.y }); lift(root, H0D, ROWT, { x: ROWT.x - 6.5, y: ROWT.y + ROWD.y }); if (JSON.stringify(f) !== BASE) draw(root, { x: TH0.x + ROWD.x, y: TH0.y + ROWD.y, w: 60, h: 90 }, f); }
    if (same && s.photo) return;
    if (id === S2 || id === S2B || id === S2C) { text(root, { x: 34, y: 366, w: 334, h: 42 }, d.name, { size: 34, font: 'VzMar', color: '#49434A', align: 'center', bg: '#fff', fit: 1 }); text(root, { x: 34, y: 411, w: 334, h: 22 }, sub, { size: 15, color: '#483D37', align: 'center', bg: '#fff' }); }
    if (id === WALLET) { text(root, { x: 32, y: 252, w: 334, h: 42 }, d.name, { size: 34, font: 'VzMar', color: '#fdfdfd', bg: '#010102', fit: 1 }); text(root, { x: 32, y: 297, w: 334, h: 24 }, sub, { size: 15, color: '#A9A8A6', bg: '#010102' }); }
    if (id === BIO || id === L1) {
      var g = document.createElement('div'); g.className = 'vz-ink'; g.style.cssText = 'position:absolute;left:0;top:0;width:402px;height:874px'; root.appendChild(g); src = ALL[BIO].img;
      strip(g, src, { x: 30, y: 212, w: 342, h: 90 });
      text(g, { x: 30, y: 213, w: 342, h: 42 }, d.name, { size: 34, font: 'VzMar', color: '#49434A', align: 'center', fit: 1 }); text(g, { x: 30, y: 257, w: 342, h: 22 }, sub, { size: 15, color: '#483D37', align: 'center' }); text(g, { x: 30, y: 281, w: 342, h: 20 }, d.slo, { size: 12, color: '#7B7054', align: 'center' });
      if (!s.photo) { var a = document.createElement('div'); a.className = 'vz'; a.style.cssText = 'left:140px;top:77px;width:121.5px;height:121.5px;border-radius:50%;background:#C1B9B6'; g.appendChild(a); }
      if (id === L1) g.style.clipPath = 'circle(0px at 201px 420px)';
    }
    if (id === V2) { var r2 = dv(120, 96, 322, 34); text(root, r2, (s.sent || f).d.name, { size: 20 * .67, weight: 500, color: '#1a1a1a', align: 'center', bg: '#D7D6D1' }); }
    if (FORMS[id]) rows(root, id, d);
    if (id === H1I) {
      lift(root, H1I, { x: 100, y: 290, w: 176, h: 28 }, { x: 100, y: 375 }); lift(root, H1I, { x: 100, y: 320, w: 176, h: 12 }, { x: 100, y: 403 });
      text(root, { x: 104.5, y: 374.6, w: 178, h: 27.4 }, d.name, { size: 22, font: 'VzMar', color: '#1a1a1a', fit: 1 }); text(root, { x: 106, y: 404, w: 178, h: 10 }, d.job, { size: 7.85, color: '#1a1a1a', ls: .94 });
    }
  }
  var last = '', jumped = false, from2 = null;
  var HAD = [MIC, E3J, E3K, LOGO1, LOGO2, V4B, FW, FW0, FW1];
  window.addEventListener('message', function (e) { if (e.data && e.data.type === 'proto-go') { jumped = true; setTimeout(function () { jumped = false; }, 400); } }, true);
  function enter(id) {
    if (FIRST.indexOf(id) >= 0) anew(id);
    if ([P05, CAM, '40000770:160578', PROC].indexOf(id) >= 0 && [DONE, K05, OLD05C].indexOf(last) >= 0) unfill();
    var s = st(), fam = [S2, S2B, S2C];
    if (!CARRY && !editing(id)) settle();
    if ((jumped || !last) && !s.has && HAD.indexOf(id) >= 0) { if (last === D4 && s.d.name.trim()) s.has = true; else ensure(); }
    if (jumped && id !== D1) s.conn = true;
    if (fam.indexOf(id) >= 0 && fam.indexOf(last) < 0 && last !== WALLET && last !== L1 && last !== BIO) from2 = jumped || !last || last === D1 ? null : last;
    if (id === D1) s.conn = false;
    else if (id === D2) s.conn = true;
    else if (id === H00 || id === INFO || id === ASK) { if (!s.has) publish(); s.conn = true; }
    else if (id === H0D || id === H1F || id === INFO0) { ensure(); s.conn = false; }
    else if ([H1B, H1C, H1E, H1I, H1K].indexOf(id) >= 0) { ensure(); s.conn = true; if (!dirty()) s.old = true; }
    else if (id === H1D || id === V1) { publish(); s.conn = true; }
    else if (id === H01 || id === H1J || id === V2) { ensure(); if (jumped && (!s.sent || s.old)) publish(); s.conn = true; }
    else if (id === E03 || id === E3S || id === E3E || id === E3F) { if (CARRY && last === D4 && s.d.name) s.has = true; ensure(); if (last === E3B || last === DONE) s.face = 'port'; if (last === E3F) s.d.slo = D0.slo; if (id === E3S && last === E3K) s.d.bio = s.bio0 != null ? s.bio0 : s.d.bio; }
    else if (id === E3B) { ensure(); s.face = QC && window.FLOW.state.photoCard ? 'photo' : 'bc1'; }
    else if (id === E3K) { var said = 'Account director at Flowtica. Helping teams turn conversations into decisions.'; if (s.d.bio !== said) s.bio0 = s.d.bio; s.d.bio = said; }
    else if (id === PROC) { if (!s.reading) { s.prev = cp({ d: s.d, has: s.has, photo: s.photo, face: s.face, pc: window.FLOW.state.photoCard }); s.reading = true; } s.png = last === PNG; }
    else if (id === DONE || id === K05 || id === OLD05C) { if (s.reading || !s.has) { s.reading = false; s.d = id === K05 ? { name: D0.name, job: D0.job, co: '', slo: '', bio: '' } : cp(D0); s.has = s.photo = true; s.face = 'port'; } }
    else if (id === UNDONE) { unfill(); s.reading = true; if (QB) hot(UNDONE, /^Fill again/).to = s.png ? K05 : DONE; }
    else if (id === V4) { if (dirty()) publish(); s.conn = true; }
    else if (id === FW) s.fw = true;
    else if ([S2, S2B, S2C, BIO, L1, WALLET].indexOf(id) >= 0) { ensure(); if (jumped && (!s.sent || s.old)) publish(); }
    s.noName = false;
    if (QC) hot(INFO, /^Firmware/).to = s.fw ? FW : FW0;
    var g = window.GUIDE; if (g && id === H1C) g['01c'] = document.body.classList.contains('fl-rig') || innerWidth / innerHeight >= 1.2 ? ['正在发过去', '看旁边那块墨水屏'] : ['正在发到 Verso', ''];
    last = id; aim(); setTimeout(aim, 60);
    if (window.parent !== window) try { window.parent.postMessage({ type: 'proto-card', app: 'verso', name: s.d.name, title: s.d.job, company: s.d.co, slogan: s.d.slo, photo: s.photo, face: s.face, sent: s.sent }, '*'); } catch (x) {}
  }
  function seen(n) {
    if (!n.classList || !n.classList.contains('fl-screen')) return;
    var id = n.dataset.id, real = !!n._hots && !n.classList.contains('fl-clone');
    if (!ALL[id] || !window.FLOW) return;
    if (/^(40000277:668(34|22|26|30)|40000772:192413)$/.test(id)) { n.setAttribute('data-dev', ''); var im = n.querySelector('img.fl-base'); if (im && document.documentElement.classList.contains('fl-embed')) im.style.clipPath = 'inset(0 round 40px)'; }
    if (real && !n._vz) { n._vz = 1; enter(id); wire(n, id); }
    paint(n, id);
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType !== 1) return; seen(n); if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('.fl-screen'), seen); }); }); }).observe(document.documentElement, { childList: true, subtree: true });

  function tip(e, h, s) {
    var c = e.querySelector('.fl-content') || e, F = window.FLOW.MOTION; [].forEach.call(document.querySelectorAll('.fl-only-tip'), function (n) { n.remove(); });
    var t = document.createElement('div'); t.className = 'fl-tip fl-tip-dark fl-only-tip'; t.textContent = s; t.style.cssText += ';position:absolute;z-index:90;pointer-events:none;white-space:nowrap'; c.appendChild(t);
    t.style.left = Math.max(12, Math.min(W - 12 - t.offsetWidth, h.x + h.w / 2 - t.offsetWidth / 2)) + 'px'; t.style.top = (h.y - t.offsetHeight - 6 < 60 ? h.y + h.h + 6 : h.y - t.offsetHeight - 6) + 'px';
    t.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: F.popIn || 200, easing: 'ease-out' });
    setTimeout(function () { if (t.isConnected) t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: F.popOut || 110, fill: 'forwards' }).finished.then(function () { t.remove(); }, function () {}); }, 1600);
  }
  function ask(e) {
    var c = e.querySelector('.fl-content') || e, els = [], M = window.FLOW.MOTION;
    function mk(r, s) { var d = document.createElement('div'); d.className = 'fl-kit fl-pair-btn'; d.style.cssText = 'left:' + r[0] + 'px;top:' + r[1] + 'px;width:' + r[2] + 'px;height:' + r[3] + 'px;z-index:37;pointer-events:auto;' + s; c.appendChild(d); els.push(d); return d; }
    var dim = mk([0, 0, 402, 874], 'background:rgba(0,0,0,.4);cursor:default');
    var al = mk([51, 334, 300, 206], 'border-radius:34px;cursor:default;background:url(' + ALL[ASK].img + ') -51px -334px/402px auto');
    dim.animate([{ opacity: 0 }, { opacity: 1 }], M.popIn); al.animate([{ opacity: 0, transform: 'scale(1.05)' }, { opacity: 1, transform: 'none' }], M.popIn);
    function off() { document.removeEventListener('keydown', key, true); els.forEach(function (d) { d.remove(); }); }
    function key(ev) { if (!e.isConnected) return off(); if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); off(); } }
    document.addEventListener('keydown', key, true);
    [[[65, 478, 132, 48], 'Cancel', off], [[205, 478, 132, 48], 'Unbind', function () { off(); unbound(); window.FLOW.go(H0D, { t: 'fade', label: 'Unbind' }); }]].forEach(function (b) {
      var d = mk(b[0], 'border-radius:24px;cursor:pointer;'); d.setAttribute('role', 'button'); d.setAttribute('aria-label', b[1]);
      d.addEventListener('pointerdown', function () { d.style.background = 'rgba(0,0,0,.1)'; }); d.addEventListener('click', function (ev) { ev.stopPropagation(); b[2](); });
    });
    [dim, al].forEach(function (d) { d.addEventListener('click', function (ev) { ev.stopPropagation(); }); });
  }
  function fat(e) {
    var sg = document.querySelector('.fl-stage'), k = sg ? sg.getBoundingClientRect().width / W : 1, fe = null; try { fe = window.frameElement; } catch (x) {}
    if (fe && fe.offsetWidth) k *= fe.getBoundingClientRect().width / fe.offsetWidth || 1;
    if (!k) return;
    var need = Math.max(49, 41 / k), L = (e._hots || []).filter(function (d) { return d._hot && d._hot.x != null; });
    document.documentElement.style.setProperty('--vz-need', need + 'px');
    function grow(lack, a, b) { if (lack <= 0) return [0, 0]; var p = Math.min(lack / 2, a), q = Math.min(lack - p, b); return [Math.min(lack - q, a), q]; }
    var R = L.map(function (d) { var h = d._hot; return { d: d, i: h.in || '', x: h.x, y: h.y, r: h.x + h.w, b: h.y + h.h, y1: h.h >= need ? 1 : .5, x1: h.w >= need ? 1 : .5 }; });
    function room(o, ax, bx, ay, by, lo, hi) {
      var u = o[ay] - lo, v = hi - o[by];
      R.forEach(function (n) { if (n === o || n.i !== o.i || n[bx] <= o[ax] + 1 || n[ax] >= o[bx] - 1) return; if (n[by] <= o[ay] + 1) u = Math.min(u, Math.max(0, (o[ay] - n[by]) * n[ay + 1])); else if (n[ay] >= o[by] - 1) v = Math.min(v, Math.max(0, (n[ay] - o[by]) * n[ay + 1])); });
      return [Math.max(0, u), Math.max(0, v)];
    }
    R.forEach(function (o) { var m = room(o, 'x', 'r', 'y', 'b', 0, o.i ? 9999 : 874); o.v = grow(need - (o.b - o.y), m[0], m[1]); });
    R.forEach(function (o) { o.y -= o.v[0]; o.b += o.v[1]; });
    R.forEach(function (o) {
      var m = room(o, 'y', 'b', 'x', 'r', 0, W), g = grow(need - (o.r - o.x), m[0], m[1]), c = o.d; if (!(o.v[0] || o.v[1] || g[0] || g[1])) return c.classList.remove('vz-hit');
      c.classList.add('vz-hit'); [['--pt', o.v[0]], ['--pb', o.v[1]], ['--pl', g[0]], ['--pr', g[1]]].forEach(function (q) { c.style.setProperty(q[0], -q[1] + 'px'); });
    });
  }
  function refat() { [].forEach.call(document.querySelectorAll('.fl-stage .fl-screen:not(.fl-clone)'), function (e) { if (e._hots) fat(e); }); }
  window.addEventListener('resize', function () { setTimeout(refat, 60); });
  window.addEventListener('message', function (e) { if (e.data && e.data.type === 'proto-rig') setTimeout(refat, 60); });
  function wire(e, id) {
    fat(e);
    e.addEventListener('click', function (ev) {
      var d = ev.target && ev.target.closest ? ev.target.closest('.fl-hot') : null; if (!d || !d._hot) return; var h = d._hot;
      if (!QC && h.ask) return; if (h.unbind) unbound();
      if (h.ask) return ask(e);
      if ((id === E03 || id === E3S) && st().noName && toHome.indexOf(h) >= 0) { ev.stopPropagation(); ev.preventDefault(); window.FLOW.go(E3E, { t: 'swap', region: { x: 0, y: 126, w: 402, h: 748 } }); return; }
      if (CARRY && id === D4 && toHome.indexOf(h) >= 0 && st().d.name.trim()) { st().has = true; aim(); }
      if (!QC) return; var tp = h.tap || (h.to == null && h.tip && h.tipPhone ? (h.tip.text || h.tip) : ''); if (tp) tip(e, h, tp);
    }, true);
    if (QC && (id === E03 || id === E3B)) {
      var x0 = null, y0 = 0, pk = (e._hots || []).filter(function (d) { return /滑轮播|滑回去/.test(d._hot.label || ''); })[0], rg = e._regions && e._regions.form;
      if (rg) rg.view.style.touchAction = 'pan-y'; else e.style.touchAction = 'pan-y';
      e.addEventListener('pointerdown', function (ev) { var s = document.querySelector('.fl-stage').getBoundingClientRect(), y = (ev.clientY - s.top) / s.width * W + (rg ? rg.view.scrollTop : 0); x0 = y > 140 && y < 500 ? ev.clientX : null; y0 = ev.clientY; });
      e.addEventListener('pointerup', function (ev) {
        if (x0 == null || !pk) return; var dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null;
        if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        if (id === E03 ? dx < 0 : dx > 0) setTimeout(function () { if (!window.FLOW.busy()) pk.click(); }, 0);
      });
    }
  }
  ALL[E3E].fn = function (ctx) {
    VA.fields(ctx, [{ id: 'name', box: { x: 16, y: 720, w: 370, h: 48 }, text: { x: 32, y: 735 }, fresh: true, demo: { text: 'Sarah Mitchell', cnt: 20, rect: { y: 733, h: 22 } },
      onInput: function (v) { var m = ctx.el.querySelector('.vz-msg'); if (!m) { m = ctx.kit.patch(ctx.el, { x: 14, y: 774, w: 220, h: 20 }, { from: { x: 6, y: 784 } }); m.classList.add('vz-msg'); } m.style.opacity = v ? 1 : 0; }, onBlur: function (v, left) { if (v && !left) window.FLOW.go(E03, { t: 'swap', region: { x: 0, y: 126, w: 402, h: 748 } }); } }]);
  };
  var l1 = ALL[L1].fn; ALL[L1].fn = function (ctx) {
    l1(ctx); var g = ctx.el.querySelector('.vz-ink'); if (!g) return;
    if (ctx.reverse || ctx.reduced) { g.style.clipPath = ''; return; }
    g.animate([{ clipPath: 'circle(0px at 201px 420px)' }, { clipPath: 'circle(520px at 201px 420px)' }], { duration: 800, delay: 280, easing: ctx.MOTION.listEase || 'ease-out', fill: 'forwards' }).finished.then(function () { g.style.clipPath = ''; }, function () {});
  };
  hs(V4).forEach(function (h) {
    if (h.on !== 'timer') return;
    h.fn = function (c) {
      var top = c.reverse ? c.outEl : c.inEl; if (c.reverse) return c.anim(top, [{ opacity: 1 }, { opacity: 0 }], 240);
      var r = dv(62, 58, 438, 656), b = r.h / 8, L = r.x, R = W - r.x - r.w;
      function clip(n) { return 'inset(' + r.y + 'px ' + R + 'px ' + (874 - r.y - n * b) + 'px ' + L + 'px)'; }
      var bar = document.createElement('div'); bar.className = 'fl-clone'; bar.style.cssText = 'position:absolute;z-index:60;mix-blend-mode:difference;background:#fff;left:' + L + 'px;width:' + r.w + 'px;height:' + b + 'px;top:' + r.y + 'px;opacity:0'; c.stage.appendChild(bar);
      top.style.clipPath = clip(0);
      return new Promise(function (done) {
        var t0 = performance.now();
        (function f(now) {
          var t = now - t0, k = Math.min(7, Math.floor((t - 200) / 87.5)), half = (t - 200) / 87.5 - k < .55;
          if (t < 200) { bar.style.opacity = 0; }
          else if (t < 900) { top.style.clipPath = clip(k + 1); bar.style.opacity = half ? 1 : 0; bar.style.top = r.y + k * b + 'px'; }
          else if (t < 1020) { top.style.clipPath = clip(8); bar.style.top = r.y + 'px'; bar.style.height = r.h + 'px'; bar.style.opacity = 1; }
          else if (t < 1140) { bar.style.mixBlendMode = 'normal'; bar.style.background = '#E6E5E1'; }
          else { bar.remove(); return done(); }
          requestAnimationFrame(f);
        })(t0);
      });
    };
  });

  if (window.matchMedia && matchMedia('(hover: none)').matches) {
    if (window.GUIDE) window.GUIDE['00d-first'][0] = '点这里开始';
    var g = document.createElement('style');
    g.textContent = '.cue .cue__p path{display:none}.cue .cue__p{border-radius:50%;box-sizing:border-box;width:26px;height:26px;left:-13px;top:-13px;background:rgba(23,23,23,.16);border:2px solid rgba(23,23,23,.5);filter:none;transform-origin:50% 50%}.cue.is-there:not(.is-free):not(.is-follow) .cue__p{animation:vz-tap 1.6s ease-out infinite}@keyframes vz-tap{0%{transform:scale(.6);opacity:0}25%{opacity:1}100%{transform:scale(1.7);opacity:0}}@media (prefers-reduced-motion:reduce){.cue.is-there:not(.is-free) .cue__p{animation:none}}';
    document.head.appendChild(g);
  }
})();
