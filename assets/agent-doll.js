// agent-doll.js —— 小星球向导的玩偶形象：Q 版雯菁小人（纯 SVG）
// 黑色齐刘海短发、毛领黑羽绒服、灰裙子、卡其靴，双手拎米白托特包（挂粉色小挂件）
// uid：区分同页多个玩偶的 id；head：只画上半身（用作聊天窗口头像）
export function dollSVG(uid = 'd', { head = false } = {}) {
  const box = head ? '14 9 52 52' : '4 8 72 90';
  return `
<svg class="ca-doll-svg" viewBox="${box}" aria-hidden="true">
  <defs>
    <linearGradient id="${uid}-jk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#34383f"/><stop offset="1" stop-color="#1f2227"/>
    </linearGradient>
  </defs>

  <!-- 后面的头发 -->
  <path d="M22 30 C 21 16, 31 11, 40 11 C 49 11, 59 16, 58 30 L 59 43 C 54 45, 26 45, 21 43 Z" fill="#2b201b"/>

  <!-- 脖子 -->
  <rect x="37.5" y="42" width="5" height="4" fill="#efcdb8"/>

  <!-- 腿和靴子 -->
  <rect x="33" y="78" width="5.5" height="8" rx="2" fill="#2a2a2f"/>
  <rect x="41.5" y="78" width="5.5" height="8" rx="2" fill="#2a2a2f"/>
  <path d="M32 85 h7.5 v8.5 q0 2.5 -2.5 2.5 h-5.5 q-2 0 -2 -2 Z" fill="#b39a80"/>
  <path d="M40.5 85 h7.5 v9 q0 2 -2 2 h-5.5 q-2.5 0 -2.5 -2.5 Z" fill="#b39a80"/>
  <path d="M32 87.5 h7.5 M40.5 87.5 h7.5" stroke="#9c8268" stroke-width=".8"/>

  <!-- 灰裙子 -->
  <path d="M29 69 h22 l3 10 q-14 3 -28 0 Z" fill="#6e6d70"/>

  <!-- 羽绒服 -->
  <path d="M27 47 q13 -5 26 0 l3 22 q-16 4 -32 0 Z" fill="url(#${uid}-jk)"/>
  <path d="M27.6 53.5 q12.4 3 24.8 0 M26.8 60 q13.2 3 26.4 0 M26 66 q14 3 28 0" fill="none" stroke="#4a4f57" stroke-width="1"/>
  <line x1="40" y1="46" x2="40" y2="71" stroke="#6b717a" stroke-width=".9"/>
  <!-- 袖子（手臂弯到胸前拎包） -->
  <path d="M29.5 49 Q24.5 58 35 60.5" fill="none" stroke="#2a2d33" stroke-width="5.2" stroke-linecap="round"/>
  <path d="M50.5 49 Q55.5 58 45 60.5" fill="none" stroke="#2a2d33" stroke-width="5.2" stroke-linecap="round"/>

  <!-- 毛领 -->
  <path d="M25 46 q2 -4 5 -3 q2 -3 5 -1.5 q2.5 -2 5 -.5 q2.5 -1.5 5 .5 q3 -1.5 5 1.5 q3 -1 5 3 q-1 3 -4 3 q-2 2 -5 1 q-3 1.5 -6 .5 q-3 1 -6 -.5 q-3 1 -5 -1 q-3 0 -4 -2.5 Z" fill="#c8a17c"/>
  <path d="M28 46.5 q2 -1.5 4 0 M35 45.5 q2 -1.5 4 0 M42 45.5 q2 -1.5 4 0 M49 46.5 q2 -1.5 4 0" fill="none" stroke="#a9825f" stroke-width=".7"/>

  <!-- 托特包 -->
  <g class="ca-bag">
    <path d="M33.5 67 q0 -9 3.5 -9 q3.5 0 3.5 9 M39.5 67 q0 -9 3.5 -9 q3.5 0 3.5 9" fill="none" stroke="#2f3644" stroke-width="1.3"/>
    <rect x="29" y="66" width="22" height="15" rx="2" fill="#efe8da"/>
    <rect x="29" y="66" width="22" height="15" rx="2" fill="none" stroke="#d6cdbc" stroke-width=".6"/>
    <path d="M30.5 71.5 h19" stroke="#46526a" stroke-width="1.2"/>
    <rect x="45.5" y="69.5" width="3.5" height="3" rx=".6" fill="#6e7790"/>
    <path d="M51 68.5 v4" stroke="#b8c0c8" stroke-width=".7"/>
    <g class="ca-charm">
      <circle cx="51.5" cy="74" r="2" fill="#f08bb0"/>
      <ellipse cx="51.5" cy="77.3" rx="1.6" ry="2" fill="#f08bb0"/>
      <circle cx="51" cy="73.6" r=".35" fill="#7a2c47"/><circle cx="52.1" cy="73.6" r=".35" fill="#7a2c47"/>
    </g>
  </g>
  <!-- 拎包的手 -->
  <circle cx="37" cy="60" r="2.4" fill="#f6d9c6"/>
  <circle cx="43" cy="60" r="2.4" fill="#f6d9c6"/>

  <!-- 脸 -->
  <ellipse cx="40" cy="31" rx="14" ry="14.5" fill="#f8dfcd"/>
  <g class="ca-eyes">
    <ellipse cx="34.5" cy="33" rx="2.2" ry="2.8" fill="#2a1d18"/>
    <ellipse cx="45.5" cy="33" rx="2.2" ry="2.8" fill="#2a1d18"/>
    <circle cx="35.3" cy="32" r=".9" fill="#fff"/>
    <circle cx="46.3" cy="32" r=".9" fill="#fff"/>
  </g>
  <path d="M31.5 29.3 q2.8 -1.3 5.4 -.2 M43.1 29.1 q2.6 -1.1 5.4 .2" fill="none" stroke="#3a2a22" stroke-width=".8" stroke-linecap="round"/>
  <ellipse cx="31" cy="37.5" rx="2.6" ry="1.5" fill="#f2a3a8" opacity=".6"/>
  <ellipse cx="49" cy="37.5" rx="2.6" ry="1.5" fill="#f2a3a8" opacity=".6"/>
  <path d="M38 38.6 q2 1.8 4 0" fill="none" stroke="#b5605a" stroke-width="1" stroke-linecap="round"/>

  <!-- 前面的头发：齐刘海 + 两侧盖住耳朵的短发 -->
  <path d="M40 13 C 33 13, 27 17, 26 26 C 25.5 32, 25 38, 23.5 42.5 C 22 40, 21.5 34, 22 28 C 23 17, 31 12, 40 12 Z" fill="#2b201b"/>
  <path d="M40 13 C 47 13, 53 17, 54 26 C 54.5 32, 55 38, 56.5 42.5 C 58 40, 58.5 34, 58 28 C 57 17, 49 12, 40 12 Z" fill="#2b201b"/>
  <path d="M26.2 25 C 26.2 16.5, 32.5 12.4, 40 12.4 C 47.5 12.4, 53.8 16.5, 53.8 25 L 53.8 28.2 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 q-1.25 .55 -2.51 0 Z" fill="#2b201b"/>
  <path d="M31 16.5 q4.5 -2.6 9 -2.8 M44 14.2 q3.2 .6 5.6 2.4" fill="none" stroke="#5a443a" stroke-width=".8" stroke-linecap="round" opacity=".7"/>
  <path d="M24.5 41 q1.5 2 3.5 2.2 M55.5 41 q-1.5 2 -3.5 2.2" fill="none" stroke="#2b201b" stroke-width="2" stroke-linecap="round"/>
</svg>`;
}
