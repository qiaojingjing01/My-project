// agent.js —— 小星球向导（界面部分）
// 用法：在 index.html 里加一行
//   <script type="module" src="assets/agent.js"></script>
// 可选：接大模型时，在它前面加
//   <script>window.CLAIRE_AGENT = { endpoint: 'https://你的代理地址/chat' };</script>

import { CAMPS, CONTACT } from './content.js';
import { buildKB, answerLocal, pickSuggestions } from './agent-core.js';
const IMG = (f) => new URL('./' + f, import.meta.url).href;

const CFG = Object.assign({ endpoint: '', title: '小星球向导', timeout: 15000 }, window.CLAIRE_AGENT || {});
const kb = buildKB(CAMPS, CONTACT);
const history = []; // 发给大模型的多轮上下文

/* ---------- 样式 ---------- */
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./agent.css' + new URL(import.meta.url).search, import.meta.url).href;
document.head.appendChild(css);

/* ---------- DOM ---------- */
const root = document.createElement('div');
root.className = 'ca-root';
root.innerHTML = `
  <button class="ca-fab" type="button" aria-label="打开小星球向导：不懂的可以问问我">
    <span class="ca-bubble">不懂的可以问问我</span>
    <span class="ca-doll"><img src="${IMG('agent-me.webp')}" alt="" width="123" height="450" draggable="false"><img class="ca-swing" src="${IMG('agent-me-bag.webp')}" alt="" width="123" height="450" draggable="false"></span>
  </button>
  <section class="ca-panel" role="dialog" aria-label="${CFG.title}" hidden>
    <header class="ca-head">
      <div class="ca-avatar"><img src="${IMG('agent-me-head.webp')}" alt=""></div>
      <div class="ca-head-txt"><b>${CFG.title}</b><small>玩法、雯菁的经历都可以问我</small></div>
      <button class="ca-close" type="button" aria-label="关闭">×</button>
    </header>
    <div class="ca-log" aria-live="polite"></div>
    <div class="ca-chips"></div>
    <form class="ca-form">
      <textarea class="ca-input" rows="1" maxlength="300" placeholder="比如：她是哪个学校的？"></textarea>
      <button class="ca-send" type="submit" aria-label="发送">➤</button>
    </form>
  </section>`;
document.body.appendChild(root);
setTimeout(() => root.classList.add('ca-quiet'), 6000);

const $ = (s) => root.querySelector(s);
const fab = $('.ca-fab'), panel = $('.ca-panel'), log = $('.ca-log');
const chips = $('.ca-chips'), form = $('.ca-form'), input = $('.ca-input');

// 关键：在面板里打字时，别让 WASD / 方向键 / Esc 传到星球上
['keydown', 'keyup', 'keypress'].forEach((t) =>
  panel.addEventListener(t, (e) => {
    if (t === 'keydown' && e.key === 'Escape') close();
    e.stopPropagation();
  })
);
// 拖拽 / 滚轮也别穿透到星球
['pointerdown', 'wheel', 'touchstart'].forEach((t) => panel.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));

/* ---------- 渲染 ---------- */
function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function render(md) {
  let h = esc(md);
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => {
    const safe = /^(https?:\/\/|\.?\.?\/|[\w-]+\/|[\w-]+\.html|\?|#|mailto:)/i.test(u) && !/^javascript:/i.test(u);
    return safe ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t;
  });
  // 邮箱自动变链接（跳过已经是 <a> 的部分）
  h = h
    .split(/(<a [^>]*>.*?<\/a>)/)
    .map((part, i) => (i % 2 ? part : part.replace(/([\w.+-]+@[\w-]+\.[a-z]{2,})/gi, '<a href="mailto:$1">$1</a>')))
    .join('');
  return h.replace(/\n/g, '<br>');
}
function bubble(role, md) {
  const el = document.createElement('div');
  el.className = `ca-msg ca-${role}`;
  el.innerHTML = role === 'user' ? esc(md) : render(md);
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}
function setChips(list) {
  chips.innerHTML = '';
  list.forEach((q) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ca-chip';
    b.textContent = q;
    b.onclick = () => { input.focus(); ask(q); };
    chips.appendChild(b);
  });
}

/* ---------- 问答 ---------- */
async function askLLM(q) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CFG.timeout);
  try {
    const r = await fetch(CFG.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [...history, { role: 'user', content: q }].slice(-10) }),
      signal: ctrl.signal,
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const data = await r.json();
    if (!data.reply) throw new Error('empty');
    return data.reply;
  } finally {
    clearTimeout(timer);
  }
}

let busy = false;
async function ask(raw) {
  const q = (raw || '').trim();
  if (!q || busy) return;
  busy = true;
  input.value = '';
  autoGrow();
  bubble('user', q);
  const local = answerLocal(kb, q);
  let reply = local.text;

  if (CFG.endpoint) {
    const typing = bubble('bot', '');
    typing.classList.add('ca-typing');
    typing.innerHTML = '<i></i><i></i><i></i>';
    try {
      reply = await askLLM(q);
    } catch (e) {
      console.warn('[agent] 大模型不可用，改用本地回答：', e.message);
    }
    typing.remove();
  } else {
    await new Promise((r) => setTimeout(r, 280)); // 一点点"思考"的节奏感
  }

  bubble('bot', reply);
  history.push({ role: 'user', content: q }, { role: 'assistant', content: reply });
  setChips(local.suggestions);
  busy = false;
}

/* ---------- 开关 ---------- */
let greeted = false;
function open() {
  panel.hidden = false;
  root.classList.add('ca-open');
  if (!greeted) {
    greeted = true;
    bubble('bot', '你好呀，欢迎登陆小星球 🌱\n我是这里的向导，可以问我**星球怎么玩**，也可以问**关于雯菁的事**：学校、专业、实习、作品……');
    setChips(pickSuggestions());
  }
  setTimeout(() => input.focus(), 50);
}
function close() {
  panel.hidden = true;
  root.classList.remove('ca-open');
  input.blur();
}
fab.onclick = () => (panel.hidden ? open() : close());
$('.ca-close').onclick = close;

form.onsubmit = (e) => {
  e.preventDefault();
  ask(input.value);
};
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    ask(input.value);
  }
});
function autoGrow() {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 96) + 'px';
}
input.addEventListener('input', autoGrow);

// 给别的脚本用：window.claireAgent.open() / .ask('问题')
window.claireAgent = { open, close, ask: (q) => (open(), ask(q)) };
