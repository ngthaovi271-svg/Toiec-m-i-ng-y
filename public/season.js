// Giao diện theo mùa và dịp lễ: màu, lời chào, icon trang trí, phụ kiện cho cáo Bơ, hiệu ứng rơi.
// Tự chọn theo ngày; người dùng có thể đổi hoặc tắt trong nút ở thanh trên cùng.
// Thử nhanh một mùa: thêm ?season=xmas (tet, valentine, spring, summer, midautumn, halloween, autumn, winter, newyear) vào URL.
(function () {
  'use strict';
  const LS = 'moingay-season';

  /* ---------- tiện ích vẽ SVG ---------- */
  const svg = (inner, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
  const starPts = (cx, cy, R, r, n = 5) => {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / n, d = i % 2 ? r : R;
      p.push((cx + Math.cos(a) * d).toFixed(1) + ',' + (cy + Math.sin(a) * d).toFixed(1));
    }
    return p.join(' ');
  };
  const flower = (cx, cy, r, c, mid = '#ffb300') => {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      s += `<circle cx="${(cx + Math.cos(a) * r * 0.62).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.62).toFixed(1)}" r="${(r * 0.48).toFixed(1)}" fill="${c}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${(r * 0.32).toFixed(1)}" fill="${mid}"/>`;
  };
  const heart = (cx, cy, s, c) =>
    `<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 9C-1-2-14-4-14 5c0 7 14 15 14 15S14 12 14 5C14-4 1-2 0 9z" fill="${c}"/>`;

  /* ---------- icon trang trí (64x64) ---------- */
  const IC = {
    tree: svg(`<rect x="28" y="54" width="8" height="8" rx="2" fill="#8d5a2b"/><path d="M32 10 16 30h8L12 43h11L8 56h48L41 43h11L40 30h8z" fill="#2e9b4f"/><polygon points="${starPts(32, 9, 8, 3.5)}" fill="#ffd54f"/><circle cx="26" cy="36" r="2.6" fill="#e23d3d"/><circle cx="38" cy="32" r="2.6" fill="#ffd54f"/><circle cx="22" cy="49" r="2.6" fill="#4fc3f7"/><circle cx="42" cy="47" r="2.6" fill="#e23d3d"/><circle cx="32" cy="43" r="2.6" fill="#fff"/>`),
    gift: svg(`<rect x="10" y="28" width="44" height="30" rx="4" fill="#e23d3d"/><rect x="6" y="20" width="52" height="12" rx="3" fill="#ff5a5a"/><rect x="28" y="20" width="8" height="38" fill="#ffd54f"/><path d="M32 20c-6-12-20-10-14-2 3 3 10 2 14 2zm0 0c6-12 20-10 14-2-3 3-10 2-14 2z" fill="#ffd54f"/>`),
    cane: svg(`<path d="M40 58V22a9 9 0 0 0-18 0" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M40 58V22a9 9 0 0 0-18 0" stroke="#e23d3d" stroke-width="9" fill="none" stroke-dasharray="5 6"/>`),
    snowflake: svg(`<g stroke="#8fc9ff" stroke-width="4" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<g transform="rotate(${a} 32 32)"><path d="M32 6v52M32 14l-6-6M32 14l6-6M32 50l-6 6M32 50l6 6"/></g>`).join('')}</g>`),
    mug: svg(`<path d="M24 18q-4-6 0-12M34 18q-4-6 0-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/><rect x="12" y="22" width="34" height="34" rx="8" fill="#e23d3d"/><path d="M46 30h3a8 8 0 0 1 0 16h-3" stroke="#e23d3d" stroke-width="5" fill="none"/><rect x="16" y="22" width="26" height="6" rx="3" fill="#fff4e8"/><circle cx="23" cy="42" r="2" fill="#1d1f24"/><circle cx="35" cy="42" r="2" fill="#1d1f24"/><path d="M26 47q3 3 6 0" stroke="#1d1f24" stroke-width="2" fill="none" stroke-linecap="round"/>`),
    fireworks: svg(`<g stroke-width="3.5" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = ['#ffd54f', '#ff5c8a', '#4fc3f7', '#a5d6a7'][i % 4]; return `<path d="M${(32 + Math.cos(a) * 9).toFixed(1)} ${(32 + Math.sin(a) * 9).toFixed(1)}L${(32 + Math.cos(a) * 26).toFixed(1)} ${(32 + Math.sin(a) * 26).toFixed(1)}" stroke="${c}"/>`; }).join('')}</g><circle cx="32" cy="32" r="5" fill="#fff"/>`),
    party: svg(`<path d="M10 56 26 14l24 30z" fill="#ab47bc"/><path d="M17 38l18 12M21 27l20 13" stroke="#ffd54f" stroke-width="4"/><circle cx="44" cy="12" r="3" fill="#4fc3f7"/><circle cx="54" cy="22" r="3" fill="#ff5c8a"/><circle cx="52" cy="6" r="2.5" fill="#ffd54f"/><path d="M34 10q4-8 10-6" stroke="#a5d6a7" stroke-width="3" fill="none" stroke-linecap="round"/>`),
    lantern: svg(`<path d="M32 2v8" stroke="#ffd54f" stroke-width="3"/><ellipse cx="32" cy="32" rx="18" ry="20" fill="#e23d3d"/><path d="M32 13v38M24 15q-7 17 0 34M40 15q7 17 0 34" stroke="#b3121b" stroke-width="1.6" fill="none"/><rect x="22" y="9" width="20" height="6" rx="2" fill="#ffd54f"/><rect x="22" y="49" width="20" height="6" rx="2" fill="#ffd54f"/><path d="M26 55v7M32 55v8M38 55v7" stroke="#ffd54f" stroke-width="2"/>`),
    mai: svg(`<path d="M6 58C20 46 30 36 40 18" stroke="#6d4c41" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 40q8-2 12 4" stroke="#6d4c41" stroke-width="2.5" fill="none"/>${flower(40, 16, 11, '#ffd54f', '#f57f17')}${flower(20, 38, 9, '#ffe082', '#f57f17')}${flower(40, 44, 8, '#ffd54f', '#f57f17')}<circle cx="52" cy="30" r="3" fill="#ffe082"/>`),
    lixi: svg(`<rect x="14" y="6" width="36" height="52" rx="5" fill="#e23d3d"/><path d="M14 11l18 14 18-14" fill="#c8102e"/><circle cx="32" cy="38" r="11" fill="#ffd54f"/><text x="32" y="42" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="10" fill="#c8102e">Lộc</text>`),
    heart: svg(`<path d="M32 56S6 40 6 22a13 13 0 0 1 26-6 13 13 0 0 1 26 6c0 18-26 34-26 34z" fill="#ff4d7e"/><ellipse cx="18" cy="20" rx="5" ry="3" fill="#fff" opacity=".55" transform="rotate(-35 18 20)"/>`),
    letter: svg(`<rect x="6" y="16" width="52" height="36" rx="5" fill="#fff"/><path d="M6 20l26 18 26-18" stroke="#ff9ab8" stroke-width="3" fill="none"/>${heart(32, 30, 0.6, '#ff4d7e')}`),
    blossom: svg(`${flower(22, 24, 15, '#ffb7d0', '#ffd54f')}${flower(44, 42, 12, '#fff', '#ffd54f')}<path d="M30 58q4-10 12-12" stroke="#66bb6a" stroke-width="3" fill="none"/><ellipse cx="34" cy="54" rx="6" ry="3" fill="#81c784" transform="rotate(-30 34 54)"/>`),
    butterfly: svg(`<ellipse cx="20" cy="24" rx="13" ry="15" fill="#ce93d8"/><ellipse cx="44" cy="24" rx="13" ry="15" fill="#ce93d8"/><ellipse cx="22" cy="44" rx="9" ry="10" fill="#f8bbd0"/><ellipse cx="42" cy="44" rx="9" ry="10" fill="#f8bbd0"/><rect x="29" y="16" width="6" height="36" rx="3" fill="#5d4037"/><path d="M30 16q-4-8-8-10M34 16q4-8 8-10" stroke="#5d4037" stroke-width="2" fill="none" stroke-linecap="round"/>`),
    sun: svg(`<g stroke="#ffb300" stroke-width="4" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(32 + Math.cos(a) * 20).toFixed(1)} ${(32 + Math.sin(a) * 20).toFixed(1)}L${(32 + Math.cos(a) * 28).toFixed(1)} ${(32 + Math.sin(a) * 28).toFixed(1)}"/>`; }).join('')}</g><circle cx="32" cy="32" r="15" fill="#ffca28"/><circle cx="27" cy="30" r="2" fill="#5d4037"/><circle cx="37" cy="30" r="2" fill="#5d4037"/><path d="M27 36q5 4 10 0" stroke="#5d4037" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="23" cy="35" r="2.5" fill="#ff8a65" opacity=".6"/><circle cx="41" cy="35" r="2.5" fill="#ff8a65" opacity=".6"/>`),
    icecream: svg(`<path d="M21 30l11 30 11-30z" fill="#e0a96d"/><path d="M24 34l14 12M28 46l10-8" stroke="#c98c4f" stroke-width="2"/><circle cx="25" cy="27" r="9" fill="#ff8fb1"/><circle cx="39" cy="27" r="9" fill="#8fd3ff"/><circle cx="32" cy="17" r="9" fill="#fff3b0"/><circle cx="33" cy="8" r="3" fill="#e23d3d"/>`),
    moon: svg(`<circle cx="32" cy="32" r="25" fill="#ffe082"/><circle cx="23" cy="24" r="5" fill="#ffd54f"/><circle cx="40" cy="40" r="7" fill="#ffd54f"/><circle cx="42" cy="20" r="3" fill="#ffd54f"/><ellipse cx="30" cy="46" rx="4" ry="2" fill="#ffd54f"/>`),
    starlantern: svg(`<path d="M30 62l4-26" stroke="#8d5a2b" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="26" r="22" fill="#ffe082" opacity=".35"/><polygon points="${starPts(34, 26, 20, 8.5)}" fill="#ffcc33" stroke="#e65100" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 46l-2 8M40 46l2 8" stroke="#e23d3d" stroke-width="2"/>`),
    mooncake: svg(`<circle cx="32" cy="34" r="22" fill="#c9792c"/><circle cx="32" cy="34" r="16" fill="#e39a4c"/>${flower(32, 34, 10, '#c9792c', '#e39a4c')}`),
    pumpkin: svg(`<path d="M32 18q0-8 7-12" stroke="#3a7d2c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="38" rx="13" ry="18" fill="#ff8a1a"/><ellipse cx="44" cy="38" rx="13" ry="18" fill="#ff8a1a"/><ellipse cx="32" cy="38" rx="13" ry="19" fill="#ffa040"/><path d="M22 32l5-6 4 6zM33 32l4-6 5 6z" fill="#5a2a00"/><path d="M22 44q10 8 20 0l-4 3-3-3-3 3-3-3-3 3z" fill="#5a2a00"/>`),
    ghost: svg(`<path d="M14 58V28a18 18 0 0 1 36 0v30l-6-5-6 5-6-5-6 5-6-5z" fill="#fff"/><ellipse cx="25" cy="30" rx="3" ry="4.5" fill="#1d1f24"/><ellipse cx="39" cy="30" rx="3" ry="4.5" fill="#1d1f24"/><ellipse cx="32" cy="40" rx="3" ry="4" fill="#1d1f24"/><circle cx="20" cy="37" r="3" fill="#ffb3c6"/><circle cx="44" cy="37" r="3" fill="#ffb3c6"/>`),
    bat: svg(`<path d="M32 26c-4 0-6 4-6 8 0-4-8-8-14-6 4 2 6 6 4 10 4-2 8-2 10 2 0-4 4-6 6-6s6 2 6 6c2-4 6-4 10-2-2-4 0-8 4-10-6-2-14 2-14 6 0-4-2-8-6-8z" fill="#3b2a50"/><circle cx="29.5" cy="31" r="1.3" fill="#fff"/><circle cx="34.5" cy="31" r="1.3" fill="#fff"/>`, '6 14 52 30'),
    leaf: svg(`<path d="M32 4l5 12 9-5-2 12h12l-8 9 9 6-14 2 2 12-13-9-13 9 2-12-14-2 9-6-8-9h12l-2-12 9 5z" fill="#ff8a1a"/><path d="M32 18v42" stroke="#b5501a" stroke-width="2.5" stroke-linecap="round"/>`),
    leaf2: svg(`<path d="M10 54C8 30 24 10 54 8c2 28-16 46-44 46z" fill="#e5533d"/><path d="M12 52C24 38 34 28 50 12" stroke="#a83322" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
  };

  /* ---------- phụ kiện cho cáo Bơ (hệ tọa độ 200x200) ---------- */
  const scarf = (c, c2) => `<path d="M46 150Q100 176 154 150L156 164Q100 192 44 164Z" fill="${c}"/><path d="M45 157Q100 184 155 157" stroke="${c2}" stroke-width="3" fill="none"/><path d="M58 164l-10 28h17l5-25z" fill="${c}"/><path d="M50 186h14" stroke="${c2}" stroke-width="3"/>`;
  const ACC = {
    santa: `<path d="M60 44C64 10 100-4 130 6c16 5 26 12 32 22-12-4-20-2-22 16z" fill="#ff4747" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><rect x="54" y="34" width="92" height="17" rx="8.5" fill="#fff"/><circle class="acc-pom" cx="163" cy="30" r="10" fill="#fff"/>${scarf('#2e9b4f', '#e23d3d')}`,
    party: `<path d="M84 40 108-14l20 52z" fill="#ab47bc"/><path d="M90 26l28-6M98 8l18-4" stroke="#ffd54f" stroke-width="5"/><circle class="acc-pom" cx="108" cy="-14" r="8" fill="#ffd54f"/>`,
    tet: `<g class="acc-sway">${flower(58, 40, 11, '#ffd54f', '#f57f17')}${flower(74, 30, 7, '#ffe082', '#f57f17')}</g><g transform="rotate(14 158 156)"><rect x="146" y="138" width="26" height="34" rx="4" fill="#e23d3d" stroke="#ffd54f" stroke-width="2"/><circle cx="159" cy="156" r="7" fill="#ffd54f"/></g>`,
    valentine: `<path d="M58 52Q100 6 142 52" stroke="#ff4d7e" stroke-width="5" fill="none" stroke-linecap="round"/><g class="acc-sway">${heart(74, 18, 0.9, '#ff4d7e')}${heart(126, 18, 0.9, '#ff4d7e')}</g>${heart(160, 142, 1.1, '#ff4d7e')}`,
    spring: `<path d="M60 48Q100 18 140 48" stroke="#66bb6a" stroke-width="4" fill="none"/>${flower(64, 46, 10, '#ffb7d0')}${flower(82, 33, 10, '#fff')}${flower(100, 29, 11, '#ce93d8')}${flower(118, 33, 10, '#fff')}${flower(136, 46, 10, '#ffb7d0')}`,
    summer: `<rect x="56" y="86" width="34" height="24" rx="10" fill="#1d1f24"/><rect x="110" y="86" width="34" height="24" rx="10" fill="#1d1f24"/><path d="M90 94q10-6 20 0M56 94l-20-4M144 94l20-4" stroke="#1d1f24" stroke-width="4" fill="none"/><path d="M62 93l9-3M116 93l9-3" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`,
    midautumn: `<path d="M150 172l16-52" stroke="#8d5a2b" stroke-width="4" stroke-linecap="round"/><circle class="acc-glow" cx="168" cy="110" r="28" fill="#ffe082" opacity=".35"/><polygon points="${starPts(168, 110, 20, 8.5)}" fill="#ffcc33" stroke="#e65100" stroke-width="2.5" stroke-linejoin="round"/>`,
    halloween: `<ellipse cx="100" cy="42" rx="58" ry="10" fill="#4a2a6b" stroke="#ffb066" stroke-width="2.5"/><path d="M68 42C80 20 92 0 126-14c-8 18-2 38 6 56z" fill="#6a44a0" stroke="#ffb066" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 36q30-6 61 0l1 6q-31-6-63 0z" fill="#ff8a1a"/>`,
    autumn: `<g class="acc-sway" transform="translate(112 14) scale(.55)"><path d="M32 4l5 12 9-5-2 12h12l-8 9 9 6-14 2 2 12-13-9-13 9 2-12-14-2 9-6-8-9h12l-2-12 9 5z" fill="#e5533d"/></g>${scarf('#ff8a1a', '#ffd54f')}`,
    winter: `<path d="M58 50C58 6 142 6 142 50z" fill="#4f8ef7"/><path d="M78 22v26M100 14v34M122 22v26" stroke="#7fb0ff" stroke-width="5"/><rect x="54" y="42" width="92" height="14" rx="7" fill="#e3efff"/><circle class="acc-pom" cx="100" cy="10" r="11" fill="#fff"/>${scarf('#4f8ef7', '#e3efff')}`,
  };

  /* ---------- danh sách giao diện ---------- */
  const T = {
    xmas: { name: 'Giáng sinh', icon: 'tree', deco: ['gift', 'cane'], acc: 'santa', fx: 'snow', bulbs: ['#e23d3d', '#ffd54f', '#2e9b4f', '#4fc3f7'], bg: 'linear-gradient(160deg,#d7263d 0%,#a3132c 60%,#7d0f24 100%)', ink: '#fff', hi: '#ffd54f', greet: 'Giáng sinh an lành! Học một bài nhỏ làm quà cho chính mình nhé.', colors: ['#e23d3d', '#2e9b4f', '#ffd54f', '#fff', '#4fc3f7'] },
    newyear: { name: 'Năm mới', icon: 'fireworks', deco: ['party', 'fireworks'], acc: 'party', fx: 'confetti', bulbs: ['#ffd54f', '#fff', '#ff5c8a', '#4fc3f7'], bg: 'linear-gradient(160deg,#27306b 0%,#3b2a7a 55%,#5a2a7a 100%)', ink: '#fff', hi: '#ffd54f', greet: 'Chúc mừng năm mới! Năm nay mình cùng chinh phục 600 từ nhé.', colors: ['#ffd54f', '#ff5c8a', '#4fc3f7', '#a5d6a7', '#fff'] },
    tet: { name: 'Tết', icon: 'lantern', deco: ['lixi', 'mai'], acc: 'tet', fx: 'mai', bulbs: 'lantern', bg: 'linear-gradient(160deg,#e53935 0%,#c62828 55%,#9e1b1b 100%)', ink: '#fff8e1', hi: '#ffd54f', greet: 'Chúc mừng năm mới! Xuân này học thêm từ mới lấy may nào.', colors: ['#ffd54f', '#e23d3d', '#ffecb3', '#ff8a1a'] },
    valentine: { name: 'Valentine', icon: 'heart', deco: ['letter', 'heart'], acc: 'valentine', fx: 'hearts', bg: 'linear-gradient(160deg,#ff8fb1 0%,#ff5c8a 60%,#e93d73 100%)', ink: '#fff', hi: '#fff3b0', greet: 'Valentine vui vẻ! Yêu tiếng Anh thêm một chút mỗi ngày.', colors: ['#ff4d7e', '#ff8fb1', '#fff', '#ffd1dc'] },
    spring: { name: 'Mùa xuân', icon: 'blossom', deco: ['butterfly', 'blossom'], acc: 'spring', fx: 'petals', bg: 'linear-gradient(160deg,#fde2ec 0%,#e9f7df 100%)', ink: '#1d1f24', hi: '#d63f78', greet: 'Mùa xuân tươi mới, cùng học từ mới nào!', colors: ['#ffb7d0', '#ce93d8', '#a5d6a7', '#fff59d'] },
    summer: { name: 'Mùa hè', icon: 'sun', deco: ['icecream', 'sun'], acc: 'summer', fx: 'bubbles', bg: 'linear-gradient(160deg,#7fd3ff 0%,#b5ecff 45%,#ffe58a 100%)', ink: '#10304a', hi: '#e65100', greet: 'Hè rồi! Mỗi ngày 10 phút, nhẹ nhàng mà chắc.', colors: ['#4fc3f7', '#ffca28', '#ff8fb1', '#a5d6a7'] },
    midautumn: { name: 'Trung thu', icon: 'starlantern', deco: ['moon', 'mooncake'], acc: 'midautumn', fx: 'glow', bulbs: 'lantern', bg: 'linear-gradient(160deg,#1f2a5a 0%,#2f2f6e 55%,#4a2f6b 100%)', ink: '#fff', hi: '#ffd54f', greet: 'Trung thu vui vẻ! Rước đèn cùng cáo Bơ học bài nào.', colors: ['#ffcc33', '#ff8a1a', '#e23d3d', '#fff3b0'] },
    halloween: { name: 'Halloween', icon: 'pumpkin', deco: ['ghost', 'pumpkin'], acc: 'halloween', fx: 'bats', bulbs: ['#ff8a1a', '#ab47bc', '#a5d6a7'], bg: 'linear-gradient(160deg,#2b1a3d 0%,#4a2558 60%,#7a2e4a 100%)', ink: '#fff', hi: '#ff9d33', greet: 'Halloween vui vẻ! Đừng để từ vựng “biến mất” nhé.', colors: ['#ff8a1a', '#ab47bc', '#a5d6a7', '#fff'] },
    autumn: { name: 'Mùa thu', icon: 'leaf', deco: ['leaf2', 'leaf'], acc: 'autumn', fx: 'leaves', bg: 'linear-gradient(160deg,#ffe0a3 0%,#ffc27a 55%,#ff9f5a 100%)', ink: '#3a1f0b', hi: '#b5501a', greet: 'Thu sang rồi, cùng ôn lại những từ đã học nhé.', colors: ['#ff8a1a', '#e5533d', '#ffca28', '#8d5a2b'] },
    winter: { name: 'Mùa đông', icon: 'snowflake', deco: ['mug', 'snowflake'], acc: 'winter', fx: 'snow', bg: 'linear-gradient(160deg,#e3f2ff 0%,#c7e4ff 60%,#a9d4ff 100%)', ink: '#10304a', hi: '#2f7bf6', greet: 'Trời lạnh rồi, học một bài cho ấm người nào!', colors: ['#4f8ef7', '#8fc9ff', '#fff', '#e23d3d'] },
  };

  /* ---------- chọn mùa theo ngày (có lịch âm cho Tết, Trung thu) ---------- */
  const TET = { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03', 2031: '01-23', 2032: '02-11' };
  const TRUNGTHU = { 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12', 2031: '10-01', 2032: '09-19' };
  const near = (d, tbl, before, after) => {
    for (const y of [d.getFullYear(), d.getFullYear() + 1]) {
      if (!tbl[y]) continue;
      const [m, dd] = tbl[y].split('-').map(Number), t = new Date(y, m - 1, dd);
      const diff = Math.round((d - t) / 864e5);
      if (diff >= -before && diff <= after) return true;
    }
    return false;
  };
  function autoSeason(d = new Date()) {
    const m = d.getMonth() + 1, day = d.getDate(), md = m * 100 + day;
    if (near(d, TET, 14, 7)) return 'tet';
    if (md >= 1231 || md <= 102) return 'newyear';
    if (m === 12) return 'xmas';
    if (md >= 210 && md <= 214) return 'valentine';
    if (near(d, TRUNGTHU, 10, 2)) return 'midautumn';
    if (md >= 1020 && md <= 1031) return 'halloween';
    if (m >= 3 && m <= 5) return 'spring';
    if (m >= 6 && m <= 8) return 'summer';
    if (m >= 9 && m <= 11) return 'autumn';
    return 'winter';
  }

  /* ---------- cài đặt ---------- */
  let cfg = { mode: 'auto', fx: true };
  try { cfg = Object.assign(cfg, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) {}
  const q = new URLSearchParams(location.search).get('season');
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) {} };
  const current = () => {
    if (q && T[q]) return q;
    if (cfg.mode === 'off') return null;
    return T[cfg.mode] ? cfg.mode : autoSeason();
  };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let key = current();

  /* ---------- áp dụng lên trang ---------- */
  function applyRoot() {
    const r = document.documentElement, t = key && T[key];
    if (t) {
      r.dataset.season = key;
      r.style.setProperty('--hero-bg', t.bg);
      r.style.setProperty('--hero-ink', t.ink);
      r.style.setProperty('--hero-hi', t.hi);
    } else {
      delete r.dataset.season;
    }
    // logo
    const b = document.querySelector('.tb b');
    if (b) {
      b.querySelector('.slogo')?.remove();
      if (t) b.insertAdjacentHTML('afterbegin', `<span class="slogo">${IC[t.icon]}</span>`);
    }
    // dây đèn dưới thanh trên cùng
    const top = document.getElementById('top');
    top.querySelector('.garland')?.remove();
    if (t && t.bulbs) {
      const lan = t.bulbs === 'lantern', cols = lan ? ['#e23d3d', '#ffb300', '#e23d3d', '#ff7043'] : t.bulbs;
      let h = '';
      for (let i = 0; i < 64; i++) h += `<i style="--c:${cols[i % cols.length]};--d:${((i * 0.37) % 2).toFixed(2)}s"></i>`;
      top.insertAdjacentHTML('beforeend', `<div class="garland${lan ? ' lan' : ''}" aria-hidden="true">${h}</div>`);
    }
    // nút chọn mùa
    const btn = document.getElementById('seasonBtn');
    if (btn) btn.innerHTML = t ? IC[t.icon] : IC.blossom.replace('<svg', '<svg style="filter:grayscale(1);opacity:.6"');
    startFx();
  }

  function decorate() {
    const t = key && T[key];
    document.querySelectorAll('svg.fox').forEach(f => {
      f.querySelector('.acc')?.remove();
      if (t) f.querySelector('.fx-body')?.insertAdjacentHTML('beforeend', `<g class="acc">${ACC[t.acc]}</g>`);
      f.classList.toggle('has-scarf', !!t && /scarf|santa|autumn|winter/.test(t.acc));
    });
    document.querySelectorAll('.hero').forEach(h => {
      h.querySelector('.sgreet')?.remove();
      h.querySelector('.sdeco')?.remove();
      if (!t) return;
      h.querySelector('h1')?.insertAdjacentHTML('beforebegin', `<span class="sgreet">${IC[t.icon]}<span>${t.greet}</span></span>`);
      h.insertAdjacentHTML('beforeend', `<div class="sdeco" aria-hidden="true"><span class="d1">${IC[t.deco[0]]}</span><span class="d2">${IC[t.deco[1]]}</span></div>`);
    });
  }

  /* ---------- hiệu ứng rơi (canvas) ---------- */
  let cv = null, ctx = null, P = [], raf = 0, Wd = 0, Ht = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function resize() {
    if (!cv) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    Wd = innerWidth; Ht = innerHeight;
    cv.width = Wd * dpr; cv.height = Ht * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn(p, top) {
    const t = T[key], type = t.fx, c = t.colors;
    p.x = rnd(0, Wd); p.ph = rnd(0, 6.28); p.rot = rnd(0, 6.28); p.vr = rnd(-0.03, 0.03);
    p.c = c[Math.floor(Math.random() * c.length)];
    const up = type === 'bubbles' || type === 'glow' || type === 'hearts';
    if (type === 'bats') { p.x = top ? rnd(-Wd * 0.5, -20) : rnd(0, Wd); p.y = rnd(40, Ht * 0.6); p.vx = rnd(0.8, 1.8); p.s = rnd(14, 24); return; }
    p.y = top ? (up ? Ht + rnd(10, 60) : rnd(-60, -10)) : rnd(0, Ht);
    p.vy = up ? -rnd(0.3, 0.9) : rnd(0.5, 1.4);
    p.s = type === 'snow' ? rnd(2, 5) : type === 'confetti' ? rnd(5, 9) : type === 'glow' ? rnd(2, 4) : rnd(7, 13);
    if (type === 'snow') p.c = '#fff';
  }
  function draw(p, time) {
    const type = T[key].fx;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    if (type === 'snow') {
      ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(120,160,210,.45)'; ctx.lineWidth = 1; ctx.stroke();
    } else if (type === 'confetti') {
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, (p.s / 2) * Math.abs(Math.cos(time / 300 + p.ph)) + 1);
    } else if (type === 'petals') {
      ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(0, 0, p.s * 0.55, p.s * 0.32, 0, 0, 6.283); ctx.fill();
    } else if (type === 'mai') {
      ctx.fillStyle = '#ffd54f';
      for (let i = 0; i < 5; i++) { const a = i * 1.2566; ctx.beginPath(); ctx.arc(Math.cos(a) * p.s * 0.35, Math.sin(a) * p.s * 0.35, p.s * 0.3, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = '#f57f17'; ctx.beginPath(); ctx.arc(0, 0, p.s * 0.18, 0, 6.283); ctx.fill();
    } else if (type === 'hearts') {
      const s = p.s / 14; ctx.rotate(-p.rot + Math.sin(time / 600 + p.ph) * 0.3); ctx.scale(s, s); ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(0, 9); ctx.bezierCurveTo(-1, -2, -14, -4, -14, 5); ctx.bezierCurveTo(-14, 12, 0, 20, 0, 20); ctx.bezierCurveTo(0, 20, 14, 12, 14, 5); ctx.bezierCurveTo(14, -4, 1, -2, 0, 9); ctx.fill();
    } else if (type === 'leaves') {
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.quadraticCurveTo(p.s * 0.9, 0, 0, p.s); ctx.quadraticCurveTo(-p.s * 0.9, 0, 0, -p.s); ctx.fill();
      ctx.strokeStyle = 'rgba(90,40,10,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(0, p.s); ctx.stroke();
    } else if (type === 'bubbles') {
      ctx.globalAlpha = 0.7; ctx.strokeStyle = p.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, p.s * 0.6, 0, 6.283); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-p.s * 0.2, -p.s * 0.2, p.s * 0.15, 0, 6.283); ctx.fill();
    } else if (type === 'glow') {
      const a = 0.5 + 0.5 * Math.sin(time / 500 + p.ph);
      ctx.globalAlpha = 0.25 + 0.6 * a; ctx.shadowColor = p.c; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.283); ctx.fill();
    } else if (type === 'bats') {
      ctx.rotate(-p.rot); const f = Math.sin(time / 90 + p.ph) * 0.6, s = p.s;
      ctx.fillStyle = '#2b1a3d'; ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.18, s * 0.28, 0, 0, 6.283); ctx.fill();
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(k * s * 0.6, -s * 0.5 * f - 4, k * s, -s * 0.2 * f); ctx.quadraticCurveTo(k * s * 0.6, s * 0.1, 0, 3); ctx.fill(); }
    }
    ctx.restore();
  }
  function tick(time) {
    raf = requestAnimationFrame(tick);
    if (document.hidden) return;
    ctx.clearRect(0, 0, Wd, Ht);
    const les = document.getElementById('les');
    if (les && !les.hidden) return; // đang làm bài: không vẽ cho đỡ rối mắt
    const type = T[key].fx;
    for (const p of P) {
      if (type === 'bats') {
        p.x += p.vx; p.y += Math.sin(time / 700 + p.ph) * 0.6;
        if (p.x > Wd + 40) spawn(p, true);
      } else {
        p.y += p.vy; p.x += Math.sin(time / 1400 + p.ph) * 0.45; p.rot += p.vr;
        if (p.vy > 0 ? p.y > Ht + 30 : p.y < -30) spawn(p, true);
      }
      draw(p, time);
    }
  }
  function stopFx() {
    cancelAnimationFrame(raf); raf = 0;
    if (cv) { cv.remove(); cv = null; }
    P = [];
  }
  function startFx() {
    stopFx();
    if (!key || !cfg.fx || calm()) return;
    cv = document.createElement('canvas');
    cv.id = 'seasonfx'; cv.setAttribute('aria-hidden', 'true');
    // đặt kiểu ngay trên phần tử để lớp hiệu ứng luôn phủ toàn màn hình, kể cả khi trình duyệt còn giữ CSS cũ
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:15;pointer-events:none;display:block';
    document.body.appendChild(cv);
    ctx = cv.getContext('2d');
    resize();
    const type = T[key].fx;
    const n = type === 'bats' ? 5 : type === 'glow' ? 34 : Math.round(Math.min(42, Math.max(16, innerWidth / 32)));
    P = Array.from({ length: n }, () => { const p = {}; spawn(p, false); return p; });
    raf = requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);


  /* ---------- nền sáng / tối ---------- */
  const TK = 'moingay-theme';
  const TI = {
    auto: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.6" fill="#ffb300"/><g stroke="#ff8f00" stroke-width="2.2" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g></svg>',
    dark: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="#ffd54f"/><circle cx="17" cy="5" r="1.2" fill="#ffd54f"/><circle cx="20.5" cy="9" r=".8" fill="#ffd54f"/></svg>',
  };
  const TN = { auto: 'Theo máy', light: 'Sáng', dark: 'Tối' };
  let theme = 'auto';
  try { theme = localStorage.getItem(TK) || 'auto'; } catch (e) {}
  const qt = new URLSearchParams(location.search).get('theme'); // xem thử: ?theme=dark
  if (TI[qt]) theme = qt;
  function applyTheme() {
    const r = document.documentElement;
    if (theme === 'auto') delete r.dataset.theme; else r.dataset.theme = theme;
    const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#1a2130' : '#ffc93c');
    const b = document.getElementById('themeBtn');
    if (b) { b.innerHTML = TI[theme]; b.title = b.ariaLabel = 'Nền: ' + TN[theme] + ' (bấm để đổi)'; }
    document.querySelectorAll('#seasonDlg [data-t]').forEach(x => x.classList.toggle('on', x.dataset.t === theme));
  }
  function setTheme(t) { theme = t; try { localStorage.setItem(TK, t); } catch (e) {} applyTheme(); }
  function buildThemeBtn() {
    const b = document.createElement('button');
    b.id = 'themeBtn'; b.className = 'sbtn tbtn'; b.type = 'button';
    b.onclick = () => { setTheme({ auto: 'light', light: 'dark', dark: 'auto' }[theme]); b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin'); };
    document.querySelector('.tb').insertBefore(b, document.getElementById('acct'));
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  }

  /* ---------- hộp chọn giao diện ---------- */
  function buildPicker() {
    const tb = document.querySelector('.tb');
    const btn = document.createElement('button');
    btn.id = 'seasonBtn'; btn.className = 'sbtn'; btn.type = 'button';
    btn.title = 'Giao diện theo mùa'; btn.setAttribute('aria-label', 'Giao diện theo mùa');
    tb.insertBefore(btn, document.getElementById('acct'));
    const dlg = document.createElement('dialog');
    dlg.className = 'dlg sdlg'; dlg.id = 'seasonDlg';
    document.body.appendChild(dlg);
    const render = () => {
      const auto = autoSeason();
      dlg.innerHTML = `<h2>Giao diện</h2>
        <p class="mut">Tự đổi theo ngày lễ và mùa trong năm. Bạn cũng có thể chọn một giao diện yêu thích.</p>
        <div class="sgrid">
          <button data-m="auto" class="${cfg.mode === 'auto' ? 'on' : ''}">${IC[T[auto].icon]}<span>Tự động<small>${T[auto].name}</small></span></button>
          ${Object.keys(T).map(k => `<button data-m="${k}" class="${cfg.mode === k ? 'on' : ''}">${IC[T[k].icon]}<span>${T[k].name}</span></button>`).join('')}
          <button data-m="off" class="${cfg.mode === 'off' ? 'on' : ''}">${IC.blossom.replace('<svg', '<svg style="filter:grayscale(1);opacity:.5"')}<span>Mặc định</span></button>
        </div>
        <h3 class="sh3">Màu nền</h3>
        <div class="seg tseg">${['auto', 'light', 'dark'].map(t => `<button data-t="${t}" class="${theme === t ? 'on' : ''}">${TI[t]}${TN[t]}</button>`).join('')}</div>
        <label class="sfx"><input type="checkbox" id="sfxOn" ${cfg.fx ? 'checked' : ''}> Hiệu ứng rơi (tuyết, hoa, lá…)</label>
        <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-close>Xong</button></div>`;
      dlg.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { cfg.mode = b.dataset.m; save(); key = current(); applyRoot(); decorate(); render(); });
      dlg.querySelectorAll('[data-t]').forEach(b => b.onclick = () => setTheme(b.dataset.t));
      dlg.querySelector('#sfxOn').onchange = e => { cfg.fx = e.target.checked; save(); startFx(); };
      dlg.querySelector('[data-close]').onclick = () => dlg.close();
    };
    btn.onclick = () => { render(); dlg.showModal(); };
  }

  /* ---------- khởi động ---------- */
  buildPicker();
  buildThemeBtn();
  applyTheme();
  applyRoot();
  window.SEASON = {
    decorate,
    colors: () => (key && T[key] ? T[key].colors : null),
    get key() { return key; },
  };
})();
