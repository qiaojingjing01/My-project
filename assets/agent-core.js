// agent-core.js —— 小星球向导的"大脑"（纯逻辑，不碰 DOM，方便测试）
// 知识全部来自 content.js：你改作品数据，向导的回答自动跟着变。

/* ========== 1. 手写的固定知识（content.js 里没有的） ========== */
export const PROFILE = {
  name: '王雯菁',
  en: 'Claire',
  school: '北京林业大学',
  major: '软件工程（硕士）',
  grad: '2027 届',
  period: '2024.09 – 2027.06',
};

export const CONTROLS = [
  '🖱️ 拖动：转动星球，转到哪一面就看到哪一面的卡片',
  '🔍 滚轮 / 双指：缩放星球',
  '🏕️ 点营地：星球自动转到那一面；← → 方向键切换营地',
  '🃏 点卡片：看详情，卡片上的按钮能直接打开 Demo；Esc 关闭详情',
  '🚗 W A S D：分别朝屏幕的上、左、下、右开小车，开到营地会弹出它的卡片；开进海里会变成小船',
  '🌸 四个营地对应四季：工作=春、作品=夏、研究=秋、校园=冬',
  '☀️ 右上角可以切换白天 / 黄昏，"?" 是帮助',
];

// 给每个作品补几个"别名"，访客用口语问也能找到（key = 链接里的标识）
const ALIASES = {
  flick: ['flick', '知识分发', '知识推送'],
  colead: ['colead', '会议agent', '会议助手', '开会'],
  dash: ['看板', '售后', '特斯拉', 'tesla', 'dashboard', '数据看板'],
  report: ['ubras', '报表', '用户分群', '对话式'],
  donghang: ['懂行', '行话', '黑话', '词典'],
  qiuzhao: ['秋招步步惊心', '小游戏', '游戏', 'build'],
  kg: ['知识图谱', '林下经济', '林药', '林菌', '林蜂', '图谱'],
  ip: ['软著', '专利', '著作权', '科研成果'],
  huawei: ['华为', '公开课'],
  badminton: ['羽毛球', '芯林杯', '半导体所'],
  show: ['才艺', '晚会', '才艺大赛'],
  honors: ['奖学金', '荣誉', '团支书', '优秀研究生', '获奖情况'],
  planet: ['小星球', '这个网站', '这个作品集', 'three', '3d'],
};

/* ========== 2. 工具函数 ========== */
const txt = (x) => {
  if (x == null) return '';
  if (Array.isArray(x)) return x.map(txt).filter(Boolean).join('；');
  if (typeof x === 'object') return Object.values(x).map(txt).filter(Boolean).join(' ');
  return String(x).replace(/<[^>]+>/g, '').trim();
};
const list = (x) => (Array.isArray(x) ? x.map(txt).filter(Boolean) : txt(x) ? [txt(x)] : []);
const norm = (s) => s.toLowerCase().replace(/\s+/g, '');
const has = (q, words) => words.some((w) => q.includes(w));

function slugOf(link = '') {
  const m = link.match(/[?&]p=([\w-]+)/) || link.match(/([\w-]+)(?:\.html)?\/?$/);
  return m ? m[1].toLowerCase() : '';
}

/* ========== 3. 把 content.js 变成知识库 ========== */
export function buildKB(CAMPS = [], CONTACT = null) {
  const items = [];
  for (const camp of CAMPS) {
    for (const it of camp.items || []) {
      const url = Array.isArray(it.link) ? it.link[0] || '' : it.link || '';
      let slug = slugOf(url);
      if (!slug && /星球|3d/i.test(txt(it.tag) + txt(it.title) + txt(it.org))) slug = 'planet';
      const kws = new Set(ALIASES[slug] || []);
      // 自动关键词：组织名第一段、标签
      const org = txt(it.org);
      const orgHead = org.split(/[\s·・|,，]/)[0];
      if (orgHead && orgHead.length >= 2 && !/大学|学院/.test(orgHead)) kws.add(norm(orgHead));
      items.push({
        camp: camp.name || camp.key,
        campKey: camp.key,
        tag: txt(it.tag),
        title: txt(it.title),
        org,
        time: txt(it.time),
        points: list(it.points),
        mets: list(it.mets),
        link: url,
        slug,
        kws: [...kws].map(norm),
      });
    }
  }
  return { camps: CAMPS, items, contact: CONTACT };
}

/* ========== 4. 本地回答引擎（不需要任何 API，国内外都能用） ========== */
const INTENTS = [
  { id: 'controls', words: ['wasd', '键盘', '怎么玩', '玩法', '操作', '小车', '开车', '控制', '移动', '小船', '拖', '旋转', '缩放', '方向键', 'esc', '怎么用', '怎么看', '教程', '帮助'] },
  { id: 'school', words: ['学校', '大学', '院校', '母校', '北林', '哪里读', '在哪读'] },
  { id: 'grad', words: ['届', '毕业', '哪年', '应届', '入职时间', '什么时候能'] },
  { id: 'major', words: ['专业', '学什么', '学的什么', '学历', '硕士', '研究生', '读研', '学位'] },
  { id: 'about', words: ['你是谁', '介绍一下', '自我介绍', '她是谁', 'claire是', '雯菁是', '了解一下她', '简介'] },
  { id: 'contact', words: ['邮箱', '联系', 'email', '邮件', '简历', '怎么找到', '加微信', '电话'] },
  { id: 'job', words: ['求职', '找工作', '岗位', '意向', '求职方向', '职业方向', '岗位方向', '想做什么', '工作方向'] },
  { id: 'intern', words: ['实习', '工作经历', '工作经验', '公司'] },
  { id: 'maker', words: ['作品', 'vibe', 'coding', '做过什么', '项目', 'demo'] },
  { id: 'research', words: ['科研', '研究营地', '研究方向', '论文', '课题', '导师'] },
  { id: 'campus', words: ['校园', '学生会', '学生工作', '社团', '活动', '干部'] },
  { id: 'hello', words: ['你好', 'hello', 'hi', '嗨', '在吗', 'hey'] },
  { id: 'thanks', words: ['谢谢', '感谢', 'thank'] },
];

function itemCard(it) {
  const head = `**${it.title}**${it.org || it.time ? `\n${[it.org, it.time].filter(Boolean).join(' · ')}` : ''}`;
  const pts = it.points.slice(0, 3).map((p) => `• ${p}`).join('\n');
  const mets = it.mets.length ? `📈 ${it.mets.join(' / ')}` : '';
  const link = it.link ? `[查看详情 →](${it.link})` : '';
  return [head, pts, mets, link].filter(Boolean).join('\n');
}

function campByKey(kb, key) {
  return kb.camps.find((c) => c.key === key);
}

function campList(kb, key, intro) {
  const camp = campByKey(kb, key);
  const its = kb.items.filter((i) => i.campKey === key);
  if (!its.length) return '';
  const lines = its.map((i) => `• **${i.title}**${i.org ? `（${i.org}${i.time ? '，' + i.time : ''}）` : ''}`);
  const sum = camp && camp.summary ? txt(camp.summary) + '\n' : '';
  return `${intro}\n${sum}${lines.join('\n')}\n想了解哪一个，直接报名字问我就行～`;
}

function matchItems(kb, q) {
  let best = 0;
  const scored = kb.items.map((it) => {
    let s = 0;
    for (const k of it.kws) if (k.length >= 2 && q.includes(k)) s += k.length;
    if (it.title && q.includes(norm(it.title))) s += 10;
    best = Math.max(best, s);
    return { it, s };
  });
  if (best < 2) return [];
  return scored.filter((x) => x.s === best).map((x) => x.it).slice(0, 3);
}

/**
 * 返回 { text, suggestions }
 * text 支持 **粗体**、[文字](链接) 和换行
 */
export function answerLocal(kb, question) {
  const q = norm(question || '');
  const P = PROFILE;
  const email = kb.contact ? JSON.stringify(kb.contact).match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i)?.[0] : null;
  const mail = email || '15619080835@163.com';
  const hit = new Set(INTENTS.filter((i) => has(q, i.words)).map((i) => i.id));
  const items = matchItems(kb, q);
  const out = [];

  // 问到某个具体作品，优先回答作品
  if (items.length) {
    out.push(items.map(itemCard).join('\n\n'));
    ['intern', 'maker', 'research', 'campus', 'about'].forEach((k) => hit.delete(k));
  }

  if (hit.has('about')) {
    out.push(
      `她是 **${P.name}（${P.en}）**，${P.school} ${P.major}，${P.grad}毕业生，正在找 **AI 产品经理 / 数据产品经理** 的工作。\n` +
        `实习过小红书（AI 产品）、特斯拉（数据产品）、Ubras（AI 应用），也喜欢用 Vibe Coding 把想法直接做出来——你现在逛的这颗小星球就是她自己写的。`
    );
    ['school', 'grad', 'major', 'job'].forEach((k) => hit.delete(k));
  }

  // 学校 / 届 / 专业：可以一句话同时回答
  const edu = [];
  if (hit.has('school')) edu.push(`就读于 **${P.school}**`);
  if (hit.has('major')) edu.push(`读的是 **软件工程专业**，硕士研究生`);
  if (hit.has('grad')) edu.push(`是 **${P.grad}** 毕业生（${P.period}）`);
  if (edu.length) out.push(`雯菁${edu.join('，')}。`);

  if (hit.has('controls'))
    out.push(`小星球的玩法是这样的：\n${CONTROLS.join('\n')}\n\n💡 想最快看完作品：直接点营地，或者开着小车去"撞"营地～`);
  if (hit.has('job'))
    out.push(`她是 ${P.grad}，目标岗位是 **AI 产品经理 / 数据产品经理**。感兴趣可以发邮件：${mail}`);
  if (hit.has('intern')) out.push(campList(kb, 'work', '她有这几段实习：'));
  if (hit.has('maker')) out.push(campList(kb, 'maker', '她用 Vibe Coding 做的作品：'));
  if (hit.has('research')) out.push(campList(kb, 'research', '研究生阶段的科研：'));
  if (hit.has('campus')) out.push(campList(kb, 'campus', '校园经历：'));
  if (hit.has('contact')) out.push(`📮 邮箱：**${mail}**\n欢迎聊岗位、聊产品，她看到会尽快回复～`);

  if (!out.length && hit.has('thanks')) out.push('不客气！逛得开心，有问题随时问我 🌱');
  if (!out.length && hit.has('hello'))
    out.push(`你好呀！我是这颗小星球的向导 🪐\n可以问我星球怎么玩，也可以问关于雯菁的事：学校、专业、实习、作品……`);

  if (!out.length)
    out.push(
      `这个问题我暂时答不上来 😅\n我比较懂：小星球的玩法、雯菁的教育背景、实习和作品。\n更具体的问题可以直接发邮件问她本人：${mail}`
    );

  return {
    text: out.filter(Boolean).join('\n\n'),
    suggestions: pickSuggestions(hit, items),
  };
}

const ALL_SUGGEST = ['怎么用 WASD 开小车？', '她是哪个学校、哪一届的？', '她有哪些实习？', '介绍一下 Flick', '她做过哪些 Vibe Coding 作品？', '怎么联系她？'];
export function pickSuggestions(hit = new Set(), items = []) {
  const skip = (s) =>
    (hit.has('controls') && /WASD/.test(s)) ||
    ((hit.has('school') || hit.has('grad') || hit.has('about')) && /学校/.test(s)) ||
    (hit.has('intern') && /实习/.test(s)) ||
    (hit.has('maker') && /作品/.test(s)) ||
    (hit.has('contact') && /联系/.test(s)) ||
    (items.some((i) => i.slug === 'flick') && /Flick/.test(s));
  return ALL_SUGGEST.filter((s) => !skip(s)).slice(0, 3);
}
