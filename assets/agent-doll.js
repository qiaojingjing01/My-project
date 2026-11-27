// agent-doll.js —— 小星球向导的玩偶形象（纯 SVG，颜色取自网站星球）
// uid 用来区分同一页面上多个玩偶的渐变 id
export function dollSVG(uid = 'd') {
  return `
<svg class="ca-doll-svg" viewBox="0 0 80 80" aria-hidden="true">
  <defs>
    <radialGradient id="${uid}-body" cx="38%" cy="32%" r="70%">
      <stop offset="0" stop-color="#b6e3a1"/>
      <stop offset=".6" stop-color="#86c77a"/>
      <stop offset="1" stop-color="#5fa866"/>
    </radialGradient>
    <clipPath id="${uid}-clip"><circle cx="40" cy="45" r="22"/></clipPath>
  </defs>

  <!-- 星环（后半圈） -->
  <path d="M9 54 C 5 46, 75 38, 71 46" fill="none" stroke="#e2894f" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>

  <!-- 小松树 -->
  <g class="ca-tree">
    <rect x="38.6" y="17" width="2.8" height="7" rx="1" fill="#8a5a3b"/>
    <path d="M40 5 L47 15 H43.5 L48.5 21 H31.5 L36.5 15 H33 Z" fill="#2f7d4f"/>
    <circle cx="44" cy="12" r="1.6" fill="#f4a9bd"/>
  </g>

  <!-- 星球身体 -->
  <circle cx="40" cy="45" r="22" fill="url(#${uid}-body)"/>
  <g clip-path="url(#${uid}-clip)">
    <path d="M15 52 C 22 47, 27 56, 34 54 S 44 60, 40 70 L 14 70 Z" fill="#5fb3c9" opacity=".9"/>
    <path d="M52 30 C 57 29, 62 33, 63 38 C 58 39, 55 35, 52 30 Z" fill="#5fb3c9" opacity=".85"/>
    <path d="M45 62 C 50 58, 56 59, 60 55 L 64 70 L 44 70 Z" fill="#4a9a5c" opacity=".55"/>
  </g>
  <circle cx="40" cy="45" r="22" fill="none" stroke="#3f7f55" stroke-width="1.2" opacity=".35"/>
  <ellipse cx="31" cy="33" rx="5" ry="3" fill="#fff" opacity=".45" transform="rotate(-25 31 33)"/>

  <!-- 脸 -->
  <g class="ca-eyes">
    <ellipse cx="33" cy="40.5" rx="2.6" ry="3.3" fill="#1d3a31"/>
    <ellipse cx="47" cy="40.5" rx="2.6" ry="3.3" fill="#1d3a31"/>
    <circle cx="34" cy="39.3" r="1" fill="#fff"/>
    <circle cx="48" cy="39.3" r="1" fill="#fff"/>
  </g>
  <ellipse cx="28.5" cy="46" rx="3.4" ry="2" fill="#f49ab0" opacity=".75"/>
  <ellipse cx="51.5" cy="46" rx="3.4" ry="2" fill="#f49ab0" opacity=".75"/>
  <path d="M37 46 Q40 49.5 43 46" fill="none" stroke="#1d3a31" stroke-width="1.8" stroke-linecap="round"/>

  <!-- 挥手的小手 -->
  <g class="ca-hand">
    <path d="M61 40 Q67 36 68 29" fill="none" stroke="#5fa866" stroke-width="4" stroke-linecap="round"/>
    <circle cx="68" cy="28" r="3" fill="#86c77a"/>
  </g>
  <path d="M19 42 Q13 45 12 50" fill="none" stroke="#5fa866" stroke-width="4" stroke-linecap="round"/>
  <circle cx="12" cy="51" r="3" fill="#86c77a"/>

  <!-- 星环（前半圈，压在身体上） -->
  <path d="M9 54 C 7 62, 73 54, 71 46" fill="none" stroke="#e2894f" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="21" cy="59.4" r="1.3" fill="#fff" opacity=".8"/>
</svg>`;
}
