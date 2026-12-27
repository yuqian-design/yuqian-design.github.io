(function () {
  'use strict';

  var VERSION = '2026-12-26.1';
  var QS = new URLSearchParams(location.search);
  var LANG = QS.get('lang') === 'en' ? 'en' : 'zh';
  var STUDY_KEY = QS.get('study') === 'verso' ? 'verso' : 'helpyou';

  var STUDIES = {
    helpyou: {
      code: 'HY1',
      proto: '../../../assets/proto/helpyou/v0/index.html?embed=1',
      fw: 1512, fh: 982, minW: 1000, minH: 560, desktop: true,
      tasks: [
        { start: '01',
          success: ['40000772:161618', '40000772:182560'],
          need: ['40000775:301837'],
          firstOk: ['40000775:301568'],
          watch: { paste: ['40000772:256170'], sent: ['40000772:161618', '40000772:182560'] },
          answer: 0 },
        { start: '07',
          success: ['40000772:186995'],
          firstOk: ['40000772:179097', '40000772:186995'],
          watch: { orig: ['40000793:555394', '40000793:548137'], panel: ['40000772:179097'], dismiss: ['40000772:197948'] },
          answer: 0,
          quiet: true },
        { start: '09b',
          success: ['40000772:192443', '40000772:168555'],
          firstOk: ['40000772:278848'],
          watch: { v1: ['40000772:221220'] },
          answer: 1 }
      ]
    },
    verso: {
      code: 'VS1',
      proto: '../../../assets/proto/verso/v0/index.html?embed=1',
      fw: 418, fh: 890, minW: 0, minH: 480, desktop: false,
      tasks: [
        { start: '00d-first',
          success: ['40000334:72904'],
          firstOk: ['40000793:542046', '40000793:541787'],
          watch: { camera: ['40000334:73172'] },
          answer: 0 },
        { start: '03',
          success: ['40000277:66064'],
          firstOk: ['40000277:66045'],
          watch: { device: ['40000277:65970'] },
          answer: 1 },
        { start: '01',
          success: ['40000277:66145'],
          firstOk: ['40000277:66145'],
          watch: { bio: ['40000277:67058'] },
          answer: 0 }
      ]
    }
  };
  var STUDY = STUDIES[STUDY_KEY];
  var NT = STUDY.tasks.length;

  var STR = {
    zh: {
      title: '原型试用',
      next: '下一步', start: '开始', cont: '继续', back: '上一步',
      required: '还有题没选',
      w_meta: '约 10 分钟 · 匿名 · 不用注册',
      w_lead: '谢谢你帮忙。请你试用一个还在设计中的产品原型，按提示完成几个小任务，再回答几道题。',
      w_test: '这次测的是设计好不好用，不是测你。卡住、做不下去都很正常，那正是我想知道的地方。',
      w_rec_h: '会记录', w_rec: ['你在这个页面里点了哪里', '每一步用了多久', '你填的答案', '窗口大小、浏览器类型'],
      w_norec_h: '不会记录', w_norec: ['不录屏、不录音', '不要姓名、手机号、微信号', '不收集 IP，数据不上传任何服务器'],
      w_en: '原型界面是英文的（产品面向海外）。看不懂就点右上角的「中文对照」，随时可以打开。',
      w_fake: '原型是图片做的，不是真软件：有些按钮点了没反应，那是还没做，换个地方试就好。',
      w_go: '开始',
      bg_h: '先了解一下你', bg_meta: '3 道单选',
      bg: [
        { q: '你的工作大类', o: ['法律、合规', '行政、助理、秘书', '产品、项目、运营', '设计', '研发、技术', '学生', '其他'] },
        { q: '最近一个月，你亲手把录音、文件或聊天记录整理成纪要、报告，大概有几次？', o: ['0 次', '1–2 次', '3–5 次', '6 次以上'] },
        { q: '做这件事，你最常用哪一类 AI 工具', o: ['没用过', '会议软件自带的（飞书妙记、腾讯会议、Zoom 等）', '专门的录音纪要工具（通义听悟、Plaud、Otter 等）', '通用 AI 聊天，自己粘贴整理（ChatGPT、Kimi、豆包等）'] }
      ],
      dev_h: '检查一下屏幕',
      dev_ok: '屏幕够大，可以开始。',
      dev_narrow: '这个原型是电脑软件的画面（1512 × 982），你现在的窗口偏小，字会很小、不好点。建议换电脑打开同一个链接；用平板请横过来。也可以先继续。',
      dev_narrow_v: '窗口偏矮，手机画面会被缩小。可以把手机竖过来，或者先继续。',
      dev_size: '你的窗口', dev_touch: '触屏',
      dev_tip: '做任务时，原型会占满下方区域。顶栏有「我做完了」「做不下去了」两个按钮。',
      t_of: function (i) { return '任务 ' + (i + 1) + ' / ' + NT; },
      t_goal: '你的目标',
      t_loading: '原型加载中，第一次可能要几秒……',
      t_start_note: '点「开始」后才计时。做完点「我做完了」；实在做不下去，点「做不下去了」，一样有用。',
      b_brief: '任务说明', b_gloss: '中文对照', b_restart: '重来这一步', b_giveup: '做不下去了', b_done: '我做完了',
      giveup_confirm: '确定？再点一次',
      restart_confirm: '回到开头？再点一次',
      reached: '看起来已经做到了。可以再看看，然后点「我做完了」。',
      gloss_h: '这一步画面上的英文是什么意思',
      p_h: '刚才这一步',
      seq_q: '整体来说，这一步做起来有多容易？', seq_lo: '非常难', seq_hi: '非常容易',
      hes_q: '哪里让你犹豫或者卡了一下？', hes_ph: '一句话就行，比如「不知道该点哪个」。没有就空着。', optional: '选填',
      e_h: '最后几个问题',
      e_hard_q: '哪一步最卡？', e_none: '都还好，没有特别卡的',
      e_hard_ph: '卡在哪里？（选填）',
      e_keep_q: '如果这个产品只能留下一个设计，你最想留哪一个？为什么？',
      e_keep_ph: '比如某个按钮、某种提示、某个做法。',
      e_last_q: '上一次你整理这类材料，是怎么做的？大概花了多久？', e_last_ph: '比如：自己听录音边听边打字，花了一个下午。',
      e_use_q: '如果它做出来了，你自己会用吗？', e_use_lo: '肯定不会', e_use_hi: '肯定会',
      e_why_q: '为什么？', e_why_ph: '一句话就行。',
      e_quote_q: '你写的话，可以匿名放进我的作品集吗？', e_quote_o: ['可以，不写名字就行', '不要引用，只给你自己看'],
      e_submit: '生成结果',
      r_h: '做完了，谢谢你',
      r_lead: '最后一步：把下面这串结果码发回给邀请你的人。',
      r_copy: '复制结果码', r_copied: '已复制，去微信粘贴发给对方就好。', r_copy_fail: '自动复制没成功。请长按下面的框，全选后复制。',
      r_box: '结果码（长按可全选）',
      r_note: '结果码里只有你的选择、用时和点击位置，没有姓名和联系方式。它也存在这个浏览器里，关掉再打开还在。',
      r_again: '清空，重新做一遍',
      again_confirm: '会清掉结果，再点一次确认',
      resume_h: '接着上次做',
      resume_p: function (s) { return '你上次做到「' + s + '」。可以接着做，已经做完的部分不用重来。'; },
      resume_go: '接着做', resume_new: '从头开始',
      s_names: { welcome: '开始', bg: '背景问题', device: '屏幕检查', end: '最后几个问题', result: '结果码' },
      noframe: '原型和这个页面不在同一个网站下，点击位置记录不到（其他照常）。',
      studies: {
        helpyou: {
          name: '帮你理（Mac 应用里的 AI 整理功能）',
          intro: '这是一个 Mac 应用里的功能：你把录音、照片、文件交给它，AI 帮你整理成一份纪要。',
          tasks: [
            { scene: '你是一家律所的助理。房客 Alvarez 女士说屋顶漏水，想和房东谈退租。你手上有她拍的几张照片、几份文件（租约、维修报价、检查报告）。另外，你之前在另一个 AI 聊天工具里和它聊过这件事。',
              goal: '把照片、文件，连同你在另一个 AI 里聊过的那段对话，一起交给这个应用去整理。',
              short: '把照片、文件和另一个 AI 里的聊天一起交给它整理',
              gloss: [['Home', '首页'], ['Library', '资料库'], ['Calendar', '日历'], ['Record', '录音'], ['Digest', '整理'], ['History', '历史记录'], ['What should I pull together?', '要我整理什么？'], ['Add photos and files, or paste from Claude, ChatGPT, Grok Bot or Notion.', '添加照片和文件，或者从 Claude、ChatGPT、Grok Bot、Notion 粘贴'], ['Try with Ms. Alvarez’s files', '用 Alvarez 女士的文件试试'], ['Add', '添加'], ['Photos / Files', '照片 / 文件'], ['Paste from another app', '从别的应用粘贴'], ['Bring in context', '带入上下文'], ['Found a Claude chat on your clipboard', '在剪贴板里发现一段 Claude 对话'], ['Add to Ms. Alvarez', '加到 Alvarez 女士'], ['didn’t upload / Retry', '没传上 / 重试'], ['Organize as Auto', '整理方式：自动'], ['Send', '发送'], ['View results', '查看结果']],
              cq: '刚才那段「在别的 AI 里的聊天」，是怎么进到这个应用里的？',
              co: ['应用在剪贴板里认出了它，我确认后加了进去', '要先把聊天导出成文件，再上传', '应用直接登录了我的 AI 聊天账号去读取', '没注意到 / 说不上来'] },
            { scene: '整理结果出来了，是 Alvarez 女士这件事的纪要。今天就要交给负责这个案子的律师，他会直接拿去用。',
              goal: '交出去之前，像平时交一份重要文件那样检查一遍。觉得可以交了，就点「我做完了」。',
              short: '交给律师之前，检查这份纪要',
              gloss: [['Home', '首页'], ['Library', '资料库'], ['Calendar', '日历'], ['Record', '录音'], ['Digest', '整理'], ['History', '历史记录'], ['Original Note', '原始记录'], ['AI summary', 'AI 纪要'], ['Organize as', '整理方式'], ['View 5 sources', '查看 5 份来源'], ['Edit', '修改'],
                ['Attorney–Client Meeting', '律师和客户的会面'], ['Internal memo', '内部备忘'], ['Jurisdiction not set', '还没设管辖地'], ['3 to check', '有 3 处待核对'], ['AI draft', 'AI 草稿'],
                ['Key sections', '关键部分'], ['Executive summary (Key points)', '摘要（要点）'], ['From your files', '来自你的文件'], ['Follow-up actions', '后续要做的事'],
                ['To check', '待核对'], ['AI legal analysis', 'AI 法律分析'], ['Unviewed', '还没看'],
                ['The Apr 2 phone call may not satisfy §12.3’s written-notice requirement…', '4 月 2 日那通电话，可能不算 §12.3 要求的「书面通知」。没确认有书面通知之前，30 天的维修期限没法算'],
                ['4/02 called property manager', '4 月 2 日给物业经理打了电话'],
                ['12.3 Landlord shall repair… after written notice from Tenant', '12.3 房东应在收到租客书面通知后 30 天内维修屋顶和主体结构'], ['written notice', '书面通知'], ['Open original', '打开原件'], ['evidence groups viewed', '组证据已看过'], ['Mark reviewed', '标为已核对'], ['Dismiss', '忽略'], ['Client instruction', '客户的指示'], ['Deadline or next step', '期限或下一步']],
              cq: 'AI 标出来的那几处，是想让你做什么？',
              co: ['这几处 AI 拿不准，请我对照原始材料确认', '这几处是重点，提醒我记住', 'AI 发现了错误，已经自动改好了，告诉我一声', '没注意到 / 说不上来'] },
            { scene: '换一件事。今天下午有一场两小时的问话（Martin Larkin 的证词），录音已经由 AI 写成了纪要。会后，你又拿到了 1 张照片和 5 份文件。',
              goal: '把会后拿到的这些材料补进这场问话的纪要里，补完看看纪要变了什么。',
              short: '把会后拿到的材料补进这场问话的纪要',
              gloss: [['Home', '首页'], ['Library', '资料库'], ['Calendar', '日历'], ['Record', '录音'], ['Digest', '整理'], ['History', '历史记录'], ['Original Note', '原始记录'], ['AI summary', 'AI 纪要'], ['Transcript', '转写'], ['Send', '发送'], ['Add these exhibits and show me what changes.', '把这些证物加进去，告诉我改了什么'], ['This photo and 5 files mention Larkin…', '这张照片和 5 份文件里提到了 Larkin 和 18 Dover Ln'], ['Add here', '加到这里'],
                ['Section 9 puts a full system replacement on the landlord… New', '第 9 条规定整套系统更换由房东承担，不论费用多少。新'], ['Cancel', '取消'], ['Added 1 photo · 5 files · 4 new points', '加了 1 张照片、5 份文件，新增 4 条'], ['New', '新'], ['Your files / Placed by AI · check', '你的文件 / 由 AI 放置 · 核对'], ['Not in the summary', '纪要里没写']],
              cq: '补完材料以后，补之前的那一版纪要怎么样了？',
              co: ['被新版覆盖了，找不回来', '还留着，可以翻回去看', '另存成了一个单独的文件', '没注意到 / 说不上来'] }
          ]
        },
        verso: {
          name: 'Verso（吸在手机背面的墨水屏名片）',
          intro: 'Verso 是一块吸在手机背面、也能挂在身上的墨水屏。你在手机 App 里做好名片，它就显示在这块屏上；见面时别人扫一下就能拿到你的名片。',
          tasks: [
            { scene: '你刚买了 Verso，第一次打开它的手机 App。你钱包里有一张纸质名片。',
              goal: '用这张纸质名片拍张照，让 App 帮你做出电子名片。',
              short: '用纸质名片的照片做出电子名片',
              gloss: [['Not Connected', '未连接'], ['Scan to connect', '扫码连接'], ['Pair', '配对'], ['Contact Card', '名片'], ['Custom Wallpaper', '自定义壁纸'], ['Device Info / Connect to view', '设备信息 / 连接后查看'], ['Create card', '创建名片'], ['Create from Photo', '从照片创建'], ['Camera / Files / Library', '相机 / 文件 / 相册'], ['Read card', '读取名片'], ['Retake', '重拍'], ['Processing', '处理中'], ['Cancel', '取消']],
              cq: '拍完名片以后，名片上的信息是怎么填进去的？',
              co: ['App 读了照片自动填好，我还可以再改', '要我自己一项一项输入', '发给客服，由人工录入', '没注意到 / 说不上来'] },
            { scene: '你刚在编辑页里把名片上的头衔改好了（假设已经改完，现在就停在编辑页）。',
              goal: '让吸在手机背面的 Verso 屏幕上，也显示改好的新名片。',
              short: '让 Verso 屏幕上也显示改好的名片',
              gloss: [['Edit card', '编辑名片'], ['Share card', '分享名片'], ['Update on Verso', '更新到 Verso 上'], ['Updating…', '更新中……'], ['Updated', '已更新'], ['Create from Photo', '从照片创建']],
              cq: '做完以后，Verso 屏幕上现在显示的是哪一版？',
              co: ['改之前的旧版', '刚改好的新版', '两版轮流显示', '不确定 / 没注意到'] },
            { scene: 'Verso 落在家里了。你在咖啡馆碰到一个潜在客户，想把名片给他。',
              goal: '只用手机，把你的名片发给这位客户。',
              short: '只用手机把名片发给客户',
              gloss: [['Share card', '分享名片'], ['Edit card', '编辑名片'], ['Opens', '对方打开后看到'], ['Bio Page', '个人主页（网页）'], ['Add to Apple Wallet', '加到苹果钱包'], ['Save Contact', '存为联系人']],
              cq: '对方要怎样才能拿到你的名片？',
              co: ['扫二维码就能打开，不用装 App', '对方也必须装这个 App', '必须两块 Verso 碰一下', '没注意到 / 说不上来'] }
          ]
        }
      }
    },
    en: {
      title: 'Prototype test',
      next: 'Next', start: 'Start', cont: 'Continue', back: 'Back',
      required: 'Please answer every question',
      w_meta: 'About 10 minutes · anonymous · no sign-up',
      w_lead: 'Thanks for helping. You will try a product prototype that is still being designed, do a few short tasks, and answer a few questions.',
      w_test: 'We are testing the design, not you. Getting stuck is normal and is exactly what I want to learn about.',
      w_rec_h: 'Recorded', w_rec: ['Where you click on this page', 'How long each step takes', 'Your answers', 'Window size and browser type'],
      w_norec_h: 'Not recorded', w_norec: ['No screen or audio recording', 'No name, phone number or contact details', 'No IP address; nothing is uploaded to a server'],
      w_en: 'Each task has a small glossary you can open at any time.',
      w_fake: 'The prototype is made of images, not real software. Some buttons do nothing yet; just try somewhere else.',
      w_go: 'Start',
      bg_h: 'About you', bg_meta: '3 questions',
      bg: [
        { q: 'Your field of work', o: ['Legal or compliance', 'Admin, assistant or secretary', 'Product, project or operations', 'Design', 'Engineering or technical', 'Student', 'Other'] },
        { q: 'In the past month, about how many times did you turn recordings, files or chats into notes or a report yourself?', o: ['0 times', '1–2 times', '3–5 times', '6 times or more'] },
        { q: 'Which AI tool do you use most for that?', o: ['None', 'Built into the meeting app (Zoom, Teams, Feishu…)', 'A dedicated note-taker (Otter, Plaud, Fireflies…)', 'A general AI chat, pasting in myself (ChatGPT, Claude…)'] }
      ],
      dev_h: 'Screen check',
      dev_ok: 'Your screen is large enough.',
      dev_narrow: 'This prototype is a desktop app screen (1512 × 982). Your window is small, so text will be tiny. A computer is better; turn a tablet sideways. You can still continue.',
      dev_narrow_v: 'Your window is short, so the phone screen will be scaled down. You can still continue.',
      dev_size: 'Your window', dev_touch: 'touch screen',
      dev_tip: 'During each task the prototype fills the area below the top bar, which has “I’m done” and “I’m stuck” buttons.',
      t_of: function (i) { return 'Task ' + (i + 1) + ' of ' + NT; },
      t_goal: 'Your goal',
      t_loading: 'Loading the prototype…',
      t_start_note: 'The timer starts when you press Start. Press “I’m done” when finished, or “I’m stuck” if you can’t go on. Both are useful.',
      b_brief: 'Task', b_gloss: 'Glossary', b_restart: 'Restart task', b_giveup: 'I’m stuck', b_done: 'I’m done',
      giveup_confirm: 'Sure? Tap again',
      restart_confirm: 'Restart? Tap again',
      reached: 'Looks like you made it. Look around if you like, then press “I’m done”.',
      gloss_h: 'Words you will see in this step',
      p_h: 'About that task',
      seq_q: 'Overall, how easy or difficult was this task?', seq_lo: 'Very difficult', seq_hi: 'Very easy',
      hes_q: 'Where did you hesitate?', hes_ph: 'One line is fine. Leave blank if nothing.', optional: 'optional',
      e_h: 'A few last questions',
      e_hard_q: 'Which task was hardest?', e_none: 'None in particular',
      e_hard_ph: 'What was hard? (optional)',
      e_keep_q: 'If only one part of this design could stay, which would you keep, and why?',
      e_keep_ph: 'A button, a hint, a way of doing something…',
      e_last_q: 'The last time you put together material like this, how did you do it, and about how long did it take?', e_last_ph: 'For example: I listened to the recording and typed as I went. It took an afternoon.',
      e_use_q: 'If this were a real product, would you use it yourself?', e_use_lo: 'Definitely not', e_use_hi: 'Definitely',
      e_why_q: 'Why?', e_why_ph: 'One line is fine.',
      e_quote_q: 'May I quote what you wrote, without your name, in my portfolio?', e_quote_o: ['Yes, without my name', 'No, for your eyes only'],
      e_submit: 'Get my result',
      r_h: 'All done, thank you',
      r_lead: 'Last step: send the result code below back to the person who invited you.',
      r_copy: 'Copy result code', r_copied: 'Copied. Paste it into your chat with them.', r_copy_fail: 'Copy did not work. Press and hold the box, select all, and copy.',
      r_box: 'Result code (press and hold to select)',
      r_note: 'The code holds only your choices, times and click positions. It is also saved in this browser.',
      r_again: 'Clear and start over',
      again_confirm: 'Clears the result. Tap again',
      resume_h: 'Pick up where you left off',
      resume_p: function (s) { return 'You stopped at “' + s + '”. Finished parts are kept.'; },
      resume_go: 'Continue', resume_new: 'Start over',
      s_names: { welcome: 'Start', bg: 'About you', device: 'Screen check', end: 'Last questions', result: 'Result code' },
      noframe: 'The prototype is on a different site, so clicks cannot be recorded (everything else still works).',
      studies: {
        helpyou: {
          name: 'An AI notes feature in a Mac app',
          intro: 'A feature in a Mac app: you give it recordings, photos and files, and AI turns them into a set of notes.',
          tasks: [
            { scene: 'You are an assistant at a law firm. A tenant, Ms. Alvarez, says her roof leaks and wants to negotiate leaving her lease. You have her photos and some files (the lease, repair estimates, an inspection report). You also discussed the case earlier in another AI chat tool.',
              goal: 'Give the photos, the files and that chat from the other AI to this app so it can organize them.',
              short: 'Give the photos, files and the other AI chat to the app',
              gloss: [['Digest', 'organize'], ['Retry', 'try again'], ['Organize as Auto', 'layout: automatic']],
              cq: 'How did the chat from the other AI get into the app?',
              co: ['The app found it on my clipboard and I confirmed', 'I had to export it as a file and upload it', 'The app signed into my AI chat account', 'Didn’t notice / not sure'] },
            { scene: 'The notes on Ms. Alvarez’s case are ready. They go to the lawyer handling the case today, and the lawyer will use them as they are.',
              goal: 'Before you hand them over, check them the way you would check any important document. When you think they are ready to go, press “I’m done”.',
              short: 'Check these notes before they go to the lawyer',
              gloss: [['Dismiss', 'ignore'], ['Mark reviewed', 'mark as checked']],
              cq: 'What do the flagged places ask you to do?',
              co: ['The AI is unsure; confirm against the originals', 'They are highlights to remember', 'The AI found errors and already fixed them', 'Didn’t notice / not sure'] },
            { scene: 'Something else. This afternoon there was a two-hour deposition of Martin Larkin; AI has already written notes from the recording. Afterwards you received 1 photo and 5 files.',
              goal: 'Add the new material to the notes of that deposition, then see what changed.',
              short: 'Add the new material to the deposition notes',
              gloss: [['Original Note', 'original record']],
              cq: 'After adding the material, what happened to the earlier version of the notes?',
              co: ['Overwritten and gone', 'Still there; I can go back to it', 'Saved as a separate file', 'Didn’t notice / not sure'] }
          ]
        },
        verso: {
          name: 'Verso (an e-ink card on the back of your phone)',
          intro: 'Verso is an e-ink screen that sits on the back of your phone or hangs from a lanyard. You make a contact card in the phone app and it shows on the screen; others scan it to get your card.',
          tasks: [
            { scene: 'You just bought Verso and opened its phone app for the first time. You have a paper business card.',
              goal: 'Take a photo of the paper card and let the app make your digital card from it.',
              short: 'Make a digital card from a photo of a paper card',
              gloss: [['Read card', 'read the details from the photo']],
              cq: 'After the photo, how were the card details filled in?',
              co: ['The app read the photo and filled them in; I can edit', 'I typed each field myself', 'Sent to a person to type in', 'Didn’t notice / not sure'] },
            { scene: 'You just changed your job title on the edit page (assume it is done; you are on the edit page now).',
              goal: 'Make the Verso screen on the back of your phone show the updated card.',
              short: 'Make the Verso screen show the updated card',
              gloss: [['Update on Verso', 'send the change to the device']],
              cq: 'Which version does the Verso screen show now?',
              co: ['The old one', 'The new one', 'Both, alternating', 'Not sure / didn’t notice'] },
            { scene: 'You left Verso at home. At a café you meet a potential client and want to give them your card.',
              goal: 'Using only your phone, send your card to this client.',
              short: 'Send your card using only your phone',
              gloss: [['Opens', 'what the other person sees'], ['Bio Page', 'your web profile page']],
              cq: 'How does the other person get your card?',
              co: ['Scan a QR code; no app needed', 'They must install the app too', 'Two Verso devices must touch', 'Didn’t notice / not sure'] }
          ]
        }
      }
    }
  };
  var T = STR[LANG];
  var TS = T.studies[STUDY_KEY];

  var KEY = 'proto-study:' + STUDY_KEY;
  var S = load();
  function blank() {
    return { v: VERSION, study: STUDY_KEY, lang: LANG, id: rid(), st: now(), step: 'welcome', ti: 0, bg: [], dev: null, k: [], end: null, en: null, rsm: 0 };
  }
  function load() {
    if (QS.get('reset') === '1') { try { localStorage.removeItem(KEY); } catch (e) {} }
    try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.study === STUDY_KEY && s.v === VERSION) return s; } catch (e) {}
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function now() { return Date.now(); }
  function rid() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; var r = new Uint8Array(5); (window.crypto || window.msCrypto).getRandomValues(r); for (var i = 0; i < 5; i++) s += a[r[i] % a.length]; return s; }

  function env() {
    var ua = navigator.userAgent || '';
    var b = /MicroMessenger/i.test(ua) ? 'wechat' : /Edg\//.test(ua) ? 'edge' : /Firefox|FxiOS/.test(ua) ? 'firefox' : /Chrome|CriOS|Chromium/.test(ua) ? 'chrome' : /Safari/.test(ua) ? 'safari' : 'other';
    var os = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : /Mac OS X/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : 'other';
    var touch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
    var w = window.innerWidth, h = window.innerHeight;
    var narrow = STUDY.desktop ? (w < STUDY.minW || h < STUDY.minH) : h < STUDY.minH;
    return { w: w, h: h, t: touch ? 1 : 0, b: b, os: os, n: narrow ? 1 : 0 };
  }

  var app = document.getElementById('app');
  var run = document.getElementById('run');
  var frame = document.getElementById('proto');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function show(html) { run.hidden = true; run.style.visibility = ''; app.classList.remove('is-off'); app.innerHTML = html; window.scrollTo(0, 0); var h = app.querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  function progress() {
    var order = ['welcome', 'bg', 'device'], total = 3 + NT * 2 + 2, pos;
    if (S.step === 'task' || S.step === 'post') pos = 3 + S.ti * 2 + (S.step === 'post' ? 1 : 0);
    else if (S.step === 'end') pos = total - 2; else if (S.step === 'result') pos = total; else pos = order.indexOf(S.step);
    return '<div class="progress" aria-hidden="true"><i style="width:' + Math.round(100 * Math.max(0, pos) / total) + '%"></i></div>';
  }
  function radios(name, opts, sel) {
    return '<div class="opts">' + opts.map(function (o, i) {
      return '<label class="opt"><input type="radio" name="' + name + '" value="' + i + '"' + (sel === i ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
    }).join('') + '</div>';
  }
  function scale(name, n, lo, hi, sel) {
    var s = '<div class="scale" style="--n:' + n + '">';
    for (var i = 1; i <= n; i++) s += '<label><input type="radio" name="' + name + '" value="' + i + '"' + (sel === i ? ' checked' : '') + '><span>' + i + '</span></label>';
    return s + '</div><div class="scale__ends"><span>1 ' + esc(lo) + '</span><span>' + n + ' ' + esc(hi) + '</span></div>';
  }
  function val(name) { var e = app.querySelector('input[name="' + name + '"]:checked'); return e ? +e.value : null; }
  function txt(id) { var e = document.getElementById(id); return e ? e.value.trim().slice(0, 300) : ''; }
  function twice(btn, label, fn) {
    if (btn._arm) { clearTimeout(btn._arm); btn._arm = null; btn.textContent = btn._label; return fn(); }
    btn._label = btn.textContent; btn.textContent = label;
    btn._arm = setTimeout(function () { btn._arm = null; btn.textContent = btn._label; }, 3000);
  }
  function needAll(names, btn) {
    function chk() { btn.disabled = names.some(function (n) { return val(n) == null; }); }
    app.addEventListener('change', chk); chk();
  }

  function render() {
    save();
    document.title = T.title;
    if (S.step === 'welcome') return pWelcome();
    if (S.step === 'bg') return pBg();
    if (S.step === 'device') return pDevice();
    if (S.step === 'task' || S.step === 'run') return pTask(S.ti);
    if (S.step === 'post') return pPost(S.ti);
    if (S.step === 'end') return pEnd();
    if (S.step === 'result') return pResult();
  }
  function go(step) { S.step = step; render(); }

  function pWelcome() {
    show(progress() +
      '<p class="meta">' + esc(T.w_meta) + '</p>' +
      '<h1>' + esc(TS.name) + '</h1>' +
      '<p class="lead">' + esc(TS.intro) + '</p>' +
      '<p>' + esc(T.w_lead) + '</p>' +
      '<p><b>' + esc(T.w_test) + '</b></p>' +
      '<div class="cols">' +
        '<div class="card"><h3>' + esc(T.w_rec_h) + '</h3><ul class="tight">' + T.w_rec.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="card"><h3>' + esc(T.w_norec_h) + '</h3><ul class="tight">' + T.w_norec.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<p class="small">' + esc(T.w_en) + '</p>' +
      '<p class="small">' + esc(T.w_fake) + '</p>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.w_go) + '</button></div>');
    $('#go').onclick = function () { go('bg'); };
  }

  function pBg() {
    show(progress() + '<p class="meta">' + esc(T.bg_meta) + '</p><h1>' + esc(T.bg_h) + '</h1>' +
      T.bg.map(function (q, i) { return '<fieldset><legend>' + esc(q.q) + '</legend>' + radios('bg' + i, q.o, S.bg[i]) + '</fieldset>'; }).join('') +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.next) + '</button></div>');
    var b = $('#go'); needAll(T.bg.map(function (_, i) { return 'bg' + i; }), b);
    b.onclick = function () { S.bg = T.bg.map(function (_, i) { return val('bg' + i); }); go('device'); };
  }

  function pDevice() {
    var e = env(); S.dev = e;
    var msg = e.n ? '<div class="notice notice--warn">' + esc(STUDY.desktop ? T.dev_narrow : T.dev_narrow_v) + '</div>' : '<div class="notice notice--ok">' + esc(T.dev_ok) + '</div>';
    show(progress() + '<h1>' + esc(T.dev_h) + '</h1>' + msg +
      '<p class="facts"><span>' + esc(T.dev_size) + ' <b>' + e.w + ' × ' + e.h + '</b></span>' + (e.t ? '<span>' + esc(T.dev_touch) + '</span>' : '') + '</p>' +
      '<p class="small">' + esc(T.dev_tip) + '</p>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.next) + '</button></div>');
    $('#go').onclick = function () { S.dev = env(); S.ti = 0; go('task'); };
    window.onresize = function () { if (S.step === 'device') { var n = env(); if (n.w !== e.w || n.h !== e.h) pDevice(); } };
  }

  var R = null;
  var shown = false;
  function protoURL(start) {
    var base = QS.get('proto') || STUDY.proto;
    var u = base + (base.indexOf('?') < 0 ? '?' : '&') + 'cue=0&restart=0&s=' + encodeURIComponent(start);
    if (!/[?&]embed=1/.test(u)) u += '&embed=1';
    return u;
  }
  function loadFrame(start) {
    shown = false;
    frame.src = protoURL(start);
    clearTimeout(loadFrame.t);
    loadFrame.t = setTimeout(function () { onShown(); }, 9000);
  }
  function onShown() {
    if (shown) return; shown = true; clearTimeout(loadFrame.t);
    if (R && R.waiting) beginClock();
  }
  function fit() {
    var st = document.getElementById('stage'); if (!st) return;
    var aw = st.clientWidth, ah = st.clientHeight;
    var s = Math.min(aw / STUDY.fw, ah / STUDY.fh);
    frame.style.width = Math.floor(STUDY.fw * s) + 'px';
    frame.style.height = Math.floor(STUDY.fh * s) + 'px';
  }
  window.addEventListener('resize', fit);

  function pTask(i) {
    var t = TS.tasks[i];
    if (S.step === 'run') { S.rsm = (S.rsm || 0) + 1; S.step = 'task'; save(); }
    show(progress() + '<p class="meta">' + esc(T.t_of(i)) + '</p>' +
      '<h1>' + esc(t.short) + '</h1>' +
      '<p class="scene">' + esc(t.scene) + '</p>' +
      '<div class="goal"><span class="small">' + esc(T.t_goal) + '</span><br>' + esc(t.goal) + '</div>' +
      '<p class="small">' + esc(T.t_start_note) + '</p>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.start) + '</button><span class="loading" id="ld"></span></div>');
    run.hidden = false; run.style.visibility = 'hidden';
    setupBar(i); fit();
    loadFrame(STUDY.tasks[i].start);
    $('#go').onclick = function () { startTask(i); };
  }

  function setupBar(i) {
    var t = TS.tasks[i];
    $('#runStep').textContent = T.t_of(i);
    $('#runGoal').textContent = t.short; $('#runGoal').title = t.goal;
    $('#btnBrief').textContent = T.b_brief;
    $('#btnGloss').textContent = T.b_gloss;
    $('#btnRestart').textContent = T.b_restart;
    $('#btnGiveup').textContent = T.b_giveup;
    $('#btnDone').textContent = T.b_done;
    $('#popBrief').innerHTML = '<h3>' + esc(T.t_of(i)) + '</h3><p>' + esc(t.scene) + '</p><div class="goal">' + esc(t.goal) + '</div>';
    $('#popGloss').innerHTML = '<h3>' + esc(T.gloss_h) + '</h3><dl>' + t.gloss.map(function (g) { return '<dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd>'; }).join('') + '</dl>';
    $('#popBrief').hidden = true; $('#popGloss').hidden = true; $('#runNote').hidden = true;
    $('#btnGloss').setAttribute('aria-expanded', 'false');
    $('#stageCover').textContent = T.t_loading; $('#stageCover').hidden = false;
  }

  function startTask(i) {
    var cfg = STUDY.tasks[i];
    R = { i: i, cfg: cfg, s: 0, r: null, ms: 0, ts: null, c: 0, f: null, fm: null, mi: 0, dd: 0, fr: [cfg.start], rs: 0, gl: 0, ky: 0, hn: 0, w: {}, x: 0,
          vw: window.innerWidth, vh: window.innerHeight, t0: 0, waiting: true, miss: [] };
    S.step = 'run'; save();
    app.classList.add('is-off');
    run.style.visibility = ''; run.hidden = false; fit();
    if (shown) beginClock();
  }
  function beginClock() {
    if (!R || !R.waiting) return;
    R.waiting = false; R.t0 = now();
    $('#stageCover').hidden = true;
    try { frame.focus(); } catch (e) {}
  }

  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow) return;
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (d.type === 'proto-shown') onShown();
    if (d.type === 'proto-step' && !polling) onStep(d);
  });
  var polling = false, pollT = null;
  function startPoll(w) {
    clearInterval(pollT); polling = false;
    if (!w || !w.FLOW || !w.FLOW.current) { pollT = setInterval(function () { if (w.FLOW && w.FLOW.current) startPoll(w); }, 300); return; }
    polling = true;
    var last = null;
    pollT = setInterval(function () {
      var c; try { c = w.FLOW.current(); } catch (e) { clearInterval(pollT); polling = false; return; }
      if (!c) return;
      var key = c.id;
      if (key !== last) { last = key; onStep({ id: String(c.id).replace(/-/g, ':'), alias: c.alias || null }); }
    }, 200);
  }
  function onStep(d) {
    if (!R) return;
    var tag = d.alias || d.id;
    if (R.fr[R.fr.length - 1] !== tag && R.fr.length < 80) R.fr.push(tag);
    var hit = function (list) { return list.indexOf(d.id) >= 0 || (d.alias && list.indexOf(d.alias) >= 0); };
    var w = R.cfg.watch || {};
    Object.keys(w).forEach(function (k) { if (hit(w[k])) R.w[k] = 1; });
    if (R.cfg.need && hit(R.cfg.need)) R.nd = 1;
    if (!R.s && !R.waiting && hit(R.cfg.success) && (!R.cfg.need || R.nd)) {
      R.s = 1; R.ts = now() - R.t0;
      if (!R.cfg.quiet) { var n = $('#runNote'); n.textContent = T.reached; n.hidden = false; }
    }
  }

  frame.addEventListener('load', function () {
    var w;
    try { w = frame.contentWindow; void w.document.body; } catch (e) { clearInterval(pollT); polling = false; if (R) R.x = 1; return; }
    if (w.location.href === 'about:blank') { clearInterval(pollT); polling = false; return; }
    startPoll(w);
    w.addEventListener('pointerdown', function (ev) {
      if (!R || R.waiting || ev.button > 0) return;
      R.c++;
      var el = ev.target && ev.target.closest ? ev.target : null;
      var hot = el && el.closest('.fl-hot'), cat;
      if (hot) {
        var h = hot._hot || {};
        if (hot.classList.contains('fl-inert')) cat = 'd';
        else if (h.to != null && R.cfg.firstOk.indexOf(String(h.to)) >= 0) cat = 'p';
        else cat = 'h';
      } else if (el && el.closest('.fl-field, input, textarea, [contenteditable]')) cat = 'h';
      else cat = 'm';
      if (cat === 'm' || cat === 'd') {
        if (cat === 'm') R.mi++; else R.dd++;
        var t = now(); R.miss = R.miss.filter(function (x) { return t - x < 4000; }); R.miss.push(t);
        if (cat === 'm' && R.miss.length >= 2) { R.hn++; R.miss = []; }
      }
      if (!R.f) {
        var iw = w.innerWidth, ih = w.innerHeight, s = Math.min(iw / STUDY.fw, ih / STUDY.fh);
        var ox = (iw - STUDY.fw * s) / 2, oy = (ih - STUDY.fh * s) / 2;
        R.f = [Math.round((ev.clientX - ox) / s), Math.round((ev.clientY - oy) / s), cat];
        R.fm = now() - R.t0;
      }
    }, true);
    w.addEventListener('keydown', function (ev) {
      if (!R) return;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); ev.stopImmediatePropagation(); R.ky++; }
    }, true);
  });

  function toggle(pop, btn) {
    var open = pop.hidden; $('#popBrief').hidden = true; $('#popGloss').hidden = true;
    pop.hidden = !open; if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    return open;
  }
  $('#btnBrief').onclick = function () { toggle($('#popBrief')); $('#btnGloss').setAttribute('aria-expanded', 'false'); };
  $('#btnGloss').onclick = function () { if (toggle($('#popGloss'), this) && R) R.gl++; };
  $('#btnRestart').onclick = function () { if (R) twice(this, T.restart_confirm, doRestart); };
  function doRestart() {
    if (!R) return;
    R.rs++; R.nd = 0; if (R.fr[R.fr.length - 1] !== '|') R.fr.push('|');
    $('#stageCover').textContent = T.t_loading; $('#stageCover').hidden = false;
    shown = false; frame.src = protoURL(R.cfg.start);
    clearTimeout(loadFrame.t); loadFrame.t = setTimeout(function () { shown = true; $('#stageCover').hidden = true; }, 9000);
    var once = function (e) { if (e.source === frame.contentWindow && e.data && e.data.type === 'proto-shown') { $('#stageCover').hidden = true; window.removeEventListener('message', once); } };
    window.addEventListener('message', once);
  }
  $('#btnGiveup').onclick = function () { if (R) twice(this, T.giveup_confirm, function () { endTask('g'); }); };
  $('#btnDone').onclick = function () { if (R) endTask('d'); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $('#popBrief').hidden = true; $('#popGloss').hidden = true; } });

  function endTask(how) {
    if (R.waiting) { R.t0 = now(); }
    var r = R;
    var rec = { s: r.s, r: how, ms: now() - r.t0, ts: r.ts, c: r.c, f: r.f, fm: r.fm, mi: r.mi, dd: r.dd, fr: r.fr, rs: r.rs, gl: r.gl, ky: r.ky, hn: r.hn, w: r.w, x: r.x, vw: r.vw, vh: r.vh, q: null };
    S.k[r.i] = rec; R = null;
    frame.src = 'about:blank';
    go('post');
  }

  function pPost(i) {
    var t = TS.tasks[i], k = S.k[i] || {}, q = k.q || [];
    show(progress() + '<p class="meta">' + esc(T.t_of(i)) + '</p><h1>' + esc(T.p_h) + '</h1>' +
      '<fieldset><legend>' + esc(T.seq_q) + '</legend>' + scale('seq', 7, T.seq_lo, T.seq_hi, q[0]) + '</fieldset>' +
      '<fieldset><legend>' + esc(t.cq) + '</legend>' + radios('cq', t.co, q[1]) + '</fieldset>' +
      '<fieldset><legend>' + esc(T.hes_q) + '<span class="hint">' + esc(T.optional) + '</span></legend><textarea id="hes" maxlength="300" placeholder="' + esc(T.hes_ph) + '">' + esc(q[3] || '') + '</textarea></fieldset>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.next) + '</button></div>');
    var b = $('#go'); needAll(['seq', 'cq'], b);
    b.onclick = function () {
      var c = val('cq');
      S.k[i].q = [val('seq'), c, c === STUDY.tasks[i].answer ? 1 : 0, txt('hes')];
      if (i + 1 < NT) { S.ti = i + 1; go('task'); } else go('end');
    };
  }

  function pEnd() {
    var e = S.end || {};
    var hardOpts = TS.tasks.map(function (t, i) { return T.t_of(i).replace(/\s*\/.*$/, '').replace(/ of .*$/, '') + (LANG === 'en' ? ': ' : '：') + t.short; }).concat([T.e_none]);
    show(progress() + '<h1>' + esc(T.e_h) + '</h1>' +
      '<fieldset><legend>' + esc(T.e_hard_q) + '</legend>' + radios('hard', hardOpts, e.hd) +
        '<div style="margin-top:8px"><input type="text" id="hardT" maxlength="300" placeholder="' + esc(T.e_hard_ph) + '" value="' + esc(e.ht || '') + '"></div></fieldset>' +
      '<fieldset><legend>' + esc(T.e_keep_q) + '<span class="hint">' + esc(T.optional) + '</span></legend><textarea id="keep" maxlength="300" placeholder="' + esc(T.e_keep_ph) + '">' + esc(e.kp || '') + '</textarea></fieldset>' +
      (STUDY_KEY === 'helpyou' ? '<fieldset><legend>' + esc(T.e_last_q) + '<span class="hint">' + esc(T.optional) + '</span></legend><textarea id="last" maxlength="300" placeholder="' + esc(T.e_last_ph) + '">' + esc(e.lt || '') + '</textarea></fieldset>' : '') +
      '<fieldset><legend>' + esc(T.e_use_q) + '</legend>' + scale('use', 5, T.e_use_lo, T.e_use_hi, e.u) + '</fieldset>' +
      '<fieldset><legend>' + esc(T.e_why_q) + '<span class="hint">' + esc(T.optional) + '</span></legend><textarea id="why" maxlength="300" placeholder="' + esc(T.e_why_ph) + '">' + esc(e.wy || '') + '</textarea></fieldset>' +
      '<fieldset><legend>' + esc(T.e_quote_q) + '</legend>' + radios('quote', T.e_quote_o, e.qt) + '</fieldset>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.e_submit) + '</button></div>');
    var b = $('#go'); needAll(['hard', 'use', 'quote'], b);
    b.onclick = function () {
      S.end = { hd: val('hard'), ht: txt('hardT'), kp: txt('keep'), u: val('use'), wy: txt('why'), qt: val('quote'), lt: txt('last') };
      S.en = now(); go('result');
    };
  }

  function payload() {
    return { v: S.v, sd: STUDY_KEY, lg: S.lang, id: S.id, st: Math.round(S.st / 1000), en: Math.round((S.en || now()) / 1000), rsm: S.rsm || 0,
      dv: S.dev, bg: S.bg, k: S.k, e: S.end };
  }
  function b64url(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function makeCode() {
    var json = JSON.stringify(payload());
    var raw = new TextEncoder().encode(json);
    var plain = STUDY.code + '.' + b64url(raw);
    if (!window.CompressionStream) return Promise.resolve(plain);
    try {
      var cs = new CompressionStream('deflate-raw');
      var out = new Blob([raw]).stream().pipeThrough(cs);
      return new Response(out).arrayBuffer().then(function (buf) { return STUDY.code + 'z.' + b64url(new Uint8Array(buf)); }, function () { return plain; });
    } catch (e) { return Promise.resolve(plain); }
  }

  function pResult() {
    show(progress() + '<h1>' + esc(T.r_h) + '</h1><p class="lead">' + esc(T.r_lead) + '</p>' +
      '<div class="actions" style="margin-top:8px"><button type="button" class="btn btn--primary" id="copy">' + esc(T.r_copy) + '</button><span class="copied" id="cp" role="status"></span></div>' +
      '<p class="small" style="margin-top:20px">' + esc(T.r_box) + '</p><textarea id="code" readonly></textarea>' +
      '<p class="small">' + esc(T.r_note) + '</p>' +
      '<div class="actions"><button type="button" class="btn btn--link" id="again">' + esc(T.r_again) + '</button></div>');
    var box = $('#code');
    makeCode().then(function (c) { box.value = c; S.code = c; save(); });
    box.addEventListener('focus', function () { box.select(); });
    box.addEventListener('click', function () { box.select(); try { box.setSelectionRange(0, box.value.length); } catch (e) {} });
    $('#copy').onclick = function () {
      var c = box.value, cp = $('#cp');
      function fallback() {
        box.focus(); box.select(); try { box.setSelectionRange(0, c.length); } catch (e) {}
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        cp.textContent = ok ? T.r_copied : T.r_copy_fail; cp.style.color = ok ? '' : 'var(--warn)';
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(c).then(function () { cp.textContent = T.r_copied; cp.style.color = ''; }, fallback);
      else fallback();
    };
    $('#again').onclick = function () { twice(this, T.again_confirm, function () { try { localStorage.removeItem(KEY); } catch (e) {} S = blank(); render(); }); };
  }

  function pResume() {
    var name = (S.step === 'task' || S.step === 'run' || S.step === 'post') ? T.t_of(S.ti) : (T.s_names[S.step] || S.step);
    show('<h1>' + esc(T.resume_h) + '</h1><p>' + esc(T.resume_p(name)) + '</p>' +
      '<div class="actions"><button type="button" class="btn btn--primary" id="go">' + esc(T.resume_go) + '</button><button type="button" class="btn btn--link" id="new">' + esc(T.resume_new) + '</button></div>');
    $('#go').onclick = function () { render(); };
    $('#new').onclick = function () { try { localStorage.removeItem(KEY); } catch (e) {} S = blank(); render(); };
  }

  window.__study = { state: function () { return S; }, run: function () { return R; }, code: function () { return S.code; }, version: VERSION };

  if (!S) { S = blank(); render(); }
  else if (S.step === 'welcome' || S.step === 'result') render();
  else pResume();
})();
