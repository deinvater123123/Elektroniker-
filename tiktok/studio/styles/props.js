// =====================================================================
//  Requisiten, Kulissen & Film-Effekte für Story-Videos (Flat-Stil)
// =====================================================================
const ROOM = { wx: 400, wy: 380, ww: 320, wh: 360 };

// ---------- Fenster, Vorhänge, Poster ----------
function windowSky(t, wx, wy, ww, wh) {
  let s = `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#232659"/>`;
  for (let i = 0; i < 12; i++) {
    const x = wx + 24 + rnd(i) * (ww - 48), y = wy + 24 + rnd(i + 50) * (wh - 48), on = Math.sin(t * 3 + i * 1.7) > -0.2;
    s += `<circle cx="${x}" cy="${y}" r="${on ? 3.5 : 2}" fill="#FFF2B0"/>`;
  }
  return s + `<circle cx="${wx + 210}" cy="${wy + 110}" r="56" fill="#FFF2B0" stroke="${LN}" stroke-width="4"/><circle cx="${wx + 238}" cy="${wy + 92}" r="52" fill="#232659"/>`;
}
function windowFrame(wx, wy, ww, wh) {
  const bars = `M ${wx + ww / 2} ${wy} V ${wy + wh} M ${wx} ${wy + wh / 2} H ${wx + ww}`;
  return `<g fill="none"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="${LN}" stroke-width="26"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="#EDEDF5" stroke-width="15"/>
    <path d="${bars}" stroke="${LN}" stroke-width="20"/><path d="${bars}" stroke="#EDEDF5" stroke-width="9"/></g>` +
    `<rect x="${wx - 30}" y="${wy + wh + 8}" width="${ww + 60}" height="22" rx="6" fill="#EDEDF5" stroke="${LN}" stroke-width="5"/>`;
}
function curtains(t, wx, wy, ww, wh) {
  const sw = Math.sin(t * 1.3) * 6;
  return fillP(`M ${wx - 60} ${wy - 34} H ${wx + 40} C ${wx + 20 + sw} ${wy + 120} ${wx + 62 + sw} ${wy + 250} ${wx + 12 + sw} ${wy + wh + 70} H ${wx - 60} Z`, '#E86A7A', 5) +
    fillP(`M ${wx + ww + 60} ${wy - 34} H ${wx + ww - 40} C ${wx + ww - 20 - sw} ${wy + 120} ${wx + ww - 62 - sw} ${wy + 250} ${wx + ww - 12 - sw} ${wy + wh + 70} H ${wx + ww + 60} Z`, '#E86A7A', 5) +
    lineP(`M ${wx - 30} ${wy - 20} C ${wx - 20} ${wy + 140} ${wx - 30} ${wy + 280} ${wx - 30} ${wy + wh + 50} M ${wx + ww + 30} ${wy - 20} C ${wx + ww + 20} ${wy + 140} ${wx + ww + 30} ${wy + 280} ${wx + ww + 30} ${wy + wh + 50}`, 5, '#C9505F') +
    lineP(`M ${wx - 90} ${wy - 34} H ${wx + ww + 90}`, 12) +
    `<circle cx="${wx - 92}" cy="${wy - 34}" r="13" fill="#C68B59" stroke="${LN}" stroke-width="5"/><circle cx="${wx + ww + 92}" cy="${wy - 34}" r="13" fill="#C68B59" stroke="${LN}" stroke-width="5"/>`;
}
function rocketPoster(x, y) {
  return `<g transform="rotate(-4 ${x + 75} ${y + 95})">${fillP(`M ${x} ${y} H ${x + 150} V ${y + 190} H ${x} Z`, '#F6E7C8', 5)}
    ${fillP(`M ${x + 75} ${y + 30} C ${x + 101} ${y + 60} ${x + 103} ${y + 120} ${x + 93} ${y + 150} H ${x + 57} C ${x + 47} ${y + 120} ${x + 49} ${y + 60} ${x + 75} ${y + 30} Z`, '#E86A7A', 4)}
    <circle cx="${x + 75}" cy="${y + 90}" r="12" fill="#8FD8FF" stroke="${LN}" stroke-width="4"/>
    ${fillP(`M ${x + 57} ${y + 132} L ${x + 37} ${y + 164} L ${x + 59} ${y + 158} Z M ${x + 93} ${y + 132} L ${x + 113} ${y + 164} L ${x + 91} ${y + 158} Z`, '#6C7BF2', 4)}
    ${lineP(`M ${x + 67} ${y + 160} L ${x + 63} ${y + 180} M ${x + 83} ${y + 160} L ${x + 87} ${y + 180}`, 5, '#FFB347')}</g>`;
}
function planetPoster(x, y) {
  return `<g transform="rotate(3 ${x + 95} ${y + 75})">${fillP(`M ${x} ${y} H ${x + 190} V ${y + 150} H ${x} Z`, '#2C2F6B', 5)}
    <circle cx="${x + 70}" cy="${y + 75}" r="38" fill="#FFB347" stroke="${LN}" stroke-width="4"/>${lineP(`M ${x + 16} ${y + 90} Q ${x + 70} ${y + 40} ${x + 126} ${y + 62}`, 5, '#fff')}
    <circle cx="${x + 145}" cy="${y + 25}" r="6" fill="#fff"/><circle cx="${x + 160}" cy="${y + 115}" r="5" fill="#fff"/><circle cx="${x + 25}" cy="${y + 25}" r="4" fill="#fff"/></g>`;
}

// ---------- Nachttisch, Lampe, Wecker ----------
function nightstand() {
  return fillP('M 32 962 H 228 V 1176 H 32 Z', '#B07A4C', 5) +
    `<rect x="20" y="942" width="220" height="22" rx="6" fill="#C68B59" stroke="${LN}" stroke-width="5"/>` +
    `<rect x="52" y="992" width="156" height="66" rx="8" fill="#C68B59" stroke="${LN}" stroke-width="4"/><circle cx="130" cy="1025" r="8" fill="#8A5A33" stroke="${LN}" stroke-width="3"/>` +
    `<rect x="52" y="1076" width="156" height="66" rx="8" fill="#C68B59" stroke="${LN}" stroke-width="4"/><circle cx="130" cy="1109" r="8" fill="#8A5A33" stroke="${LN}" stroke-width="3"/>`;
}
function lampProp(on, cordPull = 0) {
  return `<ellipse cx="90" cy="941" rx="36" ry="9" fill="#8C93B8" stroke="${LN}" stroke-width="5"/>` +
    lineP('M 90 936 V 832', 10) + lineP('M 90 936 V 832', 4, '#B8BEDA') +
    fillP('M 60 760 H 120 L 146 832 H 34 Z', on ? '#F6D776' : '#B8A45E', 5) +
    lineP(`M 134 832 V ${878 + cordPull}`, 3) + `<circle cx="134" cy="${882 + cordPull}" r="6" fill="#F6D776" stroke="${LN}" stroke-width="3"/>`;
}
function clockDigits(time, sub, glow = 0) {
  let s = glow ? `<ellipse cx="176" cy="908" rx="74" ry="46" fill="#FF3B3B" opacity="${0.2 * glow}"/>` : '';
  s += txt(sub ? 170 : 176, 909, time, { size: 30, fill: '#FF4A4A', sw: 0, ls: 1 });
  if (sub) s += txt(208, 923, sub, { size: 12, fill: '#FF4A4A', sw: 0 });
  return s;
}
function clockProp(time, sub) {
  return `<rect x="126" y="876" width="100" height="68" rx="12" fill="#2B2B3B" stroke="${LN}" stroke-width="5"/>` +
    `<rect x="134" y="886" width="84" height="44" rx="6" fill="#160A0C"/>` + clockDigits(time, sub, 0);
}

// ---------- Schlafzimmer (Bett rechts, Nachttisch links) ----------
function room2Back(t, o = {}) {
  const { clock = '11:47', sub = 'PM', lamp = 1, cord = 0 } = o, { wx, wy, ww, wh } = ROOM;
  let s = `<rect x="-200" y="-200" width="1480" height="1400" fill="#4E519C"/>`;
  for (let x = 30; x < 1080; x += 90) s += `<rect x="${x}" y="-200" width="30" height="1350" fill="#5357A6"/>`;
  s += rocketPoster(40, 420) + planetPoster(820, 440);
  s += windowSky(t, wx, wy, ww, wh) + windowFrame(wx, wy, ww, wh) + curtains(t, wx, wy, ww, wh);
  s += `<rect x="-200" y="1150" width="1480" height="26" fill="#E3E3EE" stroke="${LN}" stroke-width="5"/><rect x="-200" y="1176" width="1480" height="900" fill="#9C7454"/>`;
  s += `<g stroke="#7E5B40" stroke-width="5">${[1270, 1380, 1510, 1660].map(y => `<line x1="-200" y1="${y}" x2="1280" y2="${y}"/>`).join('')}${[[300, 1176, 1270], [760, 1270, 1380], [180, 1380, 1510], [620, 1510, 1660]].map(([x, a, b]) => `<line x1="${x}" y1="${a}" x2="${x}" y2="${b}"/>`).join('')}</g>`;
  s += `<ellipse cx="600" cy="1250" rx="430" ry="60" fill="#6FC2B4" stroke="${LN}" stroke-width="5"/><ellipse cx="600" cy="1250" rx="380" ry="44" fill="none" stroke="#5AA89B" stroke-width="7"/>`;
  s += nightstand() + lampProp(lamp > 0.5, cord) + clockProp(clock, sub);
  s += `<rect x="250" y="740" width="76" height="440" rx="30" fill="#C68B59" stroke="${LN}" stroke-width="6"/><rect x="270" y="772" width="36" height="360" rx="16" fill="#A8703F"/>`;
  s += `<rect x="330" y="1100" width="36" height="76" rx="8" fill="#8A5A33" stroke="${LN}" stroke-width="5"/><rect x="950" y="1100" width="36" height="76" rx="8" fill="#8A5A33" stroke="${LN}" stroke-width="5"/>`;
  s += `<rect x="300" y="1040" width="740" height="72" rx="14" fill="#B07A4C" stroke="${LN}" stroke-width="6"/>`;
  s += `<rect x="300" y="982" width="740" height="74" rx="22" fill="#F4F4F8" stroke="${LN}" stroke-width="5"/>`;
  s += fillP('M 310 955 C 300 905 340 890 410 892 C 490 894 522 905 522 950 C 522 995 490 1002 412 1000 C 340 998 318 995 310 955 Z', '#fff', 5);
  s += lineP('M 350 920 Q 400 910 450 918', 5, '#D5D5E5');
  s += `<rect x="1000" y="910" width="66" height="270" rx="26" fill="#C68B59" stroke="${LN}" stroke-width="6"/>`;
  return s;
}
function room2Front(t, o = {}) {
  const { pull = 1, breath: b = 0 } = o, k = lerp(0.22, 1, pull), ve = 'vector-effect="non-scaling-stroke"';
  let s = `<path ${ve} d="M 506 1000 C 498 900 518 822 576 ${808 - b} C 656 ${796 - b} 736 ${818 - b} 816 860 C 900 902 960 928 1002 936 L 1002 1078 C 880 1092 700 1094 512 1080 Z" fill="#EF6F6C" stroke="${LN}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<g fill="#fff" opacity="0.55">${[[630, 880], [710, 850], [750, 940], [840, 925], [910, 975], [680, 1010], [830, 1040], [950, 1030]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g>`;
  s += `<path ${ve} d="M 518 1062 C 700 1076 880 1074 996 1060" fill="none" stroke="#D65A57" stroke-width="6"/>`;
  s += `<path ${ve} d="M 512 1080 L 506 1000 C 498 900 518 822 576 ${808 - b} C 588 ${806 - b} 602 ${806 - b} 612 ${809 - b} C 560 ${826 - b} 540 900 548 1000 L 552 1081 Z" fill="#fff" stroke="${LN}" stroke-width="5" stroke-linejoin="round"/>`;
  return `<g transform="translate(1002 0) scale(${k} 1) translate(-1002 0)">${s}</g>`;
}
function room2Light(t, o = {}) {
  const { dark = 0, lamp = 0, clock = '11:47', sub = 'PM' } = o, { wx, wy, ww, wh } = ROOM;
  let s = '';
  if (dark > 0.001) {
    s += `<path fill-rule="evenodd" fill="#080B26" opacity="${0.55 * dark}" d="M -300 -300 H 1400 V 2300 H -300 Z M ${wx + 8} ${wy + 8} H ${wx + ww - 8} V ${wy + wh - 8} H ${wx + 8} Z"/>`;
    s += `<polygon points="${wx + 10},${wy + wh} ${wx + ww - 10},${wy + wh} ${wx + ww + 200},1176 ${wx - 80},1176" fill="#FFF2B0" opacity="${0.07 * dark}"/>`;
    s += `<g opacity="${dark}">${clockDigits(clock, sub, 1)}</g>`;
  }
  if (lamp > 0.001) {
    s += `<rect x="-300" y="-300" width="1700" height="2600" fill="#FFB347" opacity="${0.05 * lamp}"/>`;
    s += `<polygon points="36,832 144,832 330,1176 -150,1176" fill="#FFE7A6" opacity="${0.16 * lamp}"/>`;
    s += `<circle cx="90" cy="828" r="80" fill="#FFE7A6" opacity="${0.3 * lamp}"/>`;
  }
  return s;
}

// ---------- Boden reißt auf ----------
function floorCrack(lt) {
  const grow = ease.out(prog(lt, 0.3, 0.7)), split = ease.in(prog(lt, 1.1, 0.9));
  const pts = [[600, 1176], [580, 1240], [622, 1300], [560, 1380], [610, 1450], [530, 1560], [590, 1660], [520, 1780], [580, 1940]];
  let s = '';
  if (split > 0) {
    s += `<rect x="-200" y="1176" width="1480" height="900" fill="#0A0820"/>`;
    for (let i = 0; i < 70; i++) s += `<circle cx="${rnd(i + 9) * 1080}" cy="${1200 + rnd(i + 77) * 720}" r="${1.5 + rnd(i) * 3}" fill="#FFD86B" opacity="${0.4 + 0.6 * rnd(i + 5)}"/>`;
    const left = [[-200, 1176], ...pts, [-200, 1940]], right = [[1280, 1176], ...pts, [1280, 1940]];
    s += `<g transform="translate(${-split * 520} ${split * 380}) rotate(${-split * 16} 0 1176)"><polygon points="${left}" fill="#9C7454" stroke="${LN}" stroke-width="6"/>${lineP('M -200 1270 H 560 M -200 1380 H 540', 5, '#7E5B40')}</g>`;
    s += `<g transform="translate(${split * 520} ${split * 380}) rotate(${split * 16} 1080 1176)"><polygon points="${right}" fill="#9C7454" stroke="${LN}" stroke-width="6"/>${lineP('M 600 1270 H 1280 M 620 1380 H 1280', 5, '#7E5B40')}</g>`;
  }
  if (grow > 0 && split < 0.02) s += `<path d="M ${pts.map(p => p.join(' ')).join(' L ')}" fill="none" stroke="${LN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${grow * 900} 3000"/>`;
  return s;
}

// ---------- Sturz zwischen Hochhäusern ----------
function facade(x0, x1, sc, wall, off, on, rowH, seed, lw = 1) {
  let s = `<rect x="${x0}" y="-400" width="${x1 - x0}" height="2800" fill="${wall}" stroke="${LN}" stroke-width="${5 * lw}"/>`;
  const o = ((sc % rowH) + rowH) % rowH, base = Math.floor(sc / rowH), cols = Math.max(1, Math.floor((x1 - x0 - 30) / 70));
  for (let r = -4; r < 2000 / rowH + 4; r++) {
    const y = r * rowH - o, row = base + r;
    for (let c = 0; c < cols; c++) {
      const lit = rnd(row * 13.1 + c * 7.7 + seed) > 0.55;
      s += `<rect x="${x0 + 22 + c * 70}" y="${y + rowH * 0.2}" width="${rowH * 0.37}" height="${rowH * 0.5}" rx="4" fill="${lit ? on : off}" stroke="${LN}" stroke-width="${2.5 * lw}"/>`;
    }
    if (((row % 4) + 4) % 4 === 0) s += `<rect x="${x0 - 6}" y="${y - 6}" width="${x1 - x0 + 12}" height="14" fill="${wall}" stroke="${LN}" stroke-width="${4 * lw}"/>`;
  }
  return s;
}
function cityFall(t, scroll, ground = 0) {
  let s = `<rect x="-300" y="-300" width="1680" height="2600" fill="#2A2068"/><rect x="-300" y="700" width="1680" height="1700" fill="#221A58"/><rect x="-300" y="1300" width="1680" height="1100" fill="#1A1448"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i) * 1080}" cy="${wrap(rnd(i + 50) * 2000 - scroll * 0.06, 2000, 40)}" r="${1.5 + rnd(i + 3) * 2.5}" fill="#FFF2B0" opacity="0.7"/>`;
  s += facade(-40, 210, scroll * 0.4, '#231C5E', '#2E2774', '#B39A52', 80, 3, 0.7) + facade(870, 1120, scroll * 0.4 + 37, '#231C5E', '#2E2774', '#B39A52', 80, 5, 0.7);
  s += facade(-90, 250, scroll, '#3C3394', '#2C2570', '#FFD86B', 120, 11) + facade(830, 1170, scroll + 51, '#3C3394', '#2C2570', '#FFD86B', 120, 17);
  if (ground > 0) {
    const gy = lerp(2400, 1160, ground);
    s += `<rect x="-300" y="${gy}" width="1680" height="1400" fill="#3A3A4E"/><rect x="-300" y="${gy - 44}" width="1680" height="48" fill="#8C93B8" stroke="${LN}" stroke-width="5"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${-160 + i * 180}" y="${gy + 150}" width="100" height="16" rx="6" fill="#FFD86B"/>`;
    s += fillP(`M 640 ${gy + 40} H 900 Q 930 ${gy + 40} 930 ${gy + 70} V ${gy + 110} H 610 V ${gy + 70} Q 610 ${gy + 40} 640 ${gy + 40} Z`, '#E86A7A', 5);
    s += `<rect x="680" y="${gy + 50}" width="80" height="26" rx="6" fill="#8FD8FF" stroke="${LN}" stroke-width="4"/><rect x="780" y="${gy + 50}" width="80" height="26" rx="6" fill="#8FD8FF" stroke="${LN}" stroke-width="4"/>`;
  }
  return s;
}
function windStreaks(t, k = 1) {
  let s = '';
  for (let i = 0; i < 12; i++) {
    const x = 120 + rnd(i + 900) * 840, y = wrap(rnd(i + 950) * 2400 - t * 3200, 2400, 300), len = 120 + rnd(i) * 180;
    s += lineP(`M ${x} ${y} V ${y + len}`, 4, '#fff').replace('<path', `<path opacity="${0.35 * k}"`);
  }
  return s;
}

// ---------- Film-Effekte ----------
function letterbox(a) {
  if (a <= 0.001) return '';
  const h = 170 * a;
  return `<rect x="-10" y="-10" width="1100" height="${h + 10}" fill="#000"/><rect x="-10" y="${1920 - h}" width="1100" height="${h + 10}" fill="#000"/>`;
}
function redPulse(k) { return k > 0.01 ? `<rect width="1080" height="1920" fill="url(#redVignette)" opacity="${clamp(k)}"/>` : ''; }
function comicBurst(cx, cy, r, k, word, rot = -8) {
  if (k <= 0.001) return '';
  const pts = [];
  for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI, rr = i % 2 ? r * 0.62 : r * (0.95 + 0.12 * rnd(i)); pts.push(`${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`); }
  const d = `M ${pts.join(' L ')} Z`;
  const g = `<path d="${d}" fill="#FF4F5A" stroke="${LN}" stroke-width="8" stroke-linejoin="round" transform="translate(12 14)"/>` +
    `<path d="${d}" fill="#FFE16B" stroke="${LN}" stroke-width="8" stroke-linejoin="round"/>` +
    txt(cx, cy + 6, word, { size: r * 0.6, fill: '#FF4F5A', stroke: LN, sw: 14, ls: 2 });
  return scaleAt(cx, cy, k, g, rot);
}
function analogClock(cx, cy, r, hA, mA) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r + 20}" fill="#C68B59" stroke="${LN}" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFF8E7" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * 2 * Math.PI, r0 = r * (i % 3 ? 0.86 : 0.76);
    s += lineP(`M ${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L ${cx + Math.cos(a) * r * 0.94} ${cy + Math.sin(a) * r * 0.94}`, i % 3 ? 5 : 10);
  }
  const hand = (a, len, w) => lineP(`M ${cx} ${cy} L ${cx + Math.sin(a) * len} ${cy - Math.cos(a) * len}`, w);
  return s + hand(hA, r * 0.5, 16) + hand(mA, r * 0.8, 10) + `<circle cx="${cx}" cy="${cy}" r="15" fill="#E0303F" stroke="${LN}" stroke-width="5"/>`;
}
function vhsOverlay(t, k, label) {
  if (k <= 0.001) return '';
  let s = `<rect x="-20" y="-20" width="1120" height="1960" fill="#C9A46B" opacity="${0.22 * k}"/><rect width="1080" height="1920" fill="url(#scan)" opacity="${0.3 * k}"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="0" y="${wrap(rnd(i) * 1920 + t * 900 * (1 + i * 0.3), 1920)}" width="1080" height="${10 + rnd(i + 3) * 26}" fill="#fff" opacity="${0.16 * k}"/>`;
  if (Math.sin(t * 10) > -0.3) {
    s += `<g opacity="${k}"><path d="M 150 330 L 108 356 L 150 382 Z M 192 330 L 150 356 L 192 382 Z" fill="#fff" stroke="${LN}" stroke-width="4" stroke-linejoin="round"/>` +
      txt(214, 357, label, { size: 46, fill: '#fff', sw: 8, anchor: 'start', ls: 3 }) + '</g>';
  }
  return s;
}

// ---------- Schlagzeile am Videoanfang: "<THEMA> EXPLAINED" ----------
function headline(lt, l1, l2, color, out = 2.7) {
  if (lt > out + 0.4) return '';
  MC.font = '700 100px Fredoka';
  const w100 = MC.measureText(l1).width + l1.length * 2, size = Math.min(124, 100 * 940 / w100);
  const kIn = ease.out(prog(lt, 0, 0.28));
  const sc1 = lt < 0.28 ? lerp(2.2, 1, kIn) : 1 + 0.05 * Math.exp(-(lt - 0.28) * 6) * Math.sin((lt - 0.28) * 30);
  const kOut = ease.in(prog(lt, out, 0.35)), y1 = 430, y2 = 548;
  const g1 = txt(540, y1 + 9, l1, { size, fill: LN, stroke: LN, sw: 18, ls: 2 }) + txt(540, y1, l1, { size, fill: YELLOW, stroke: LN, sw: 16, ls: 2 });
  MC.font = '700 60px Fredoka';
  const w2 = MC.measureText(l2).width + l2.length * 6 + 80;
  const tag = card(540 - w2 / 2, y2 - 46, w2, 92, color, { rx: 46, shadow: 8, sw: 7 }) + txt(540, y2 + 2, l2, { size: 60, fill: '#fff', stroke: LN, sw: 9, ls: 6 });
  return `<g opacity="${clamp(lt / 0.1) * (1 - kOut)}" transform="translate(0 ${-280 * kOut})">${scaleAt(540, y1, sc1, g1, -3)}${scaleAt(540, y2, popIn(lt, 0.28, 0.4), tag, 3)}</g>`;
}

// ---------- Comic-Panels & Stempel ----------
function labelTag(x, y, text, bg = LN, fg = '#FFE16B') {
  MC.font = '700 34px Fredoka';
  const w = MC.measureText(text).width + text.length * 2 + 36;
  return `<rect x="${x}" y="${y}" width="${w}" height="52" rx="12" fill="${bg}"/>` + txt(x + w / 2, y + 27, text, { size: 34, fill: fg, sw: 0, ls: 2 });
}
function comicPanel(id, x, y, w, h, bg, k, inner, label) {
  if (k <= 0.001) return '';
  const g = `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/></clipPath></defs>` +
    `<rect x="${x + 8}" y="${y + 10}" width="${w}" height="${h}" rx="18" fill="${LN}" opacity="0.35"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}"/><g clip-path="url(#${id})">${inner}</g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="${LN}" stroke-width="7"/>` + (label ? labelTag(x + 18, y + 16, label) : '');
  return `<g transform="translate(${(1 - k) * 900} 0)">${g}</g>`;
}
function stampCheck(cx, cy, k) {
  if (k <= 0) return '';
  const g = `<circle cx="${cx}" cy="${cy}" r="58" fill="#fff" fill-opacity="0.6" stroke="#E0303F" stroke-width="10"/>` + lineP(`M ${cx - 28} ${cy + 2} L ${cx - 6} ${cy + 26} L ${cx + 32} ${cy - 24}`, 16, '#E0303F');
  return `<g opacity="${clamp(k * 2)}">${scaleAt(cx, cy, k < 1 ? 1 + (1 - k) * 1.6 : 1, g, -12)}</g>`;
}

// ---------- Kleine Requisiten ----------
function mug(cx, cy, s = 1, t = 0, steam = false) {
  let g = '';
  if (steam) for (let i = 0; i < 2; i++) {
    const ph = (t * 1.2 + i * 0.5) % 1, x = cx - 10 * s + i * 20 * s;
    g += `<path d="M ${x} ${cy - 40 * s - ph * 20 * s} q ${8 * s} ${-10 * s} 0 ${-20 * s} q ${-8 * s} ${-10 * s} 0 ${-20 * s}" fill="none" stroke="#fff" stroke-width="${5 * s}" stroke-linecap="round" opacity="${Math.sin(ph * Math.PI) * 0.8}"/>`;
  }
  g += `<circle cx="${cx + 34 * s}" cy="${cy}" r="${16 * s}" fill="none" stroke="${LN}" stroke-width="${15 * s}"/><circle cx="${cx + 34 * s}" cy="${cy}" r="${16 * s}" fill="none" stroke="#FF8A5B" stroke-width="${6 * s}"/>`;
  g += fillP(`M ${cx - 32 * s} ${cy - 30 * s} H ${cx + 32 * s} L ${cx + 26 * s} ${cy + 30 * s} H ${cx - 26 * s} Z`, '#FF8A5B', 4);
  return g + `<ellipse cx="${cx}" cy="${cy - 30 * s}" rx="${32 * s}" ry="${7 * s}" fill="#6B3F2A" stroke="${LN}" stroke-width="4"/>`;
}
function bookStack(x, y, t) {
  const cols = ['#E86A7A', '#6C7BF2', '#F6D776', '#7BC950', '#FF8A5B', '#8FD8FF', '#C9A0FF'];
  let s = '';
  for (let i = 0; i < 7; i++) {
    const w = 170 + rnd(i + 30) * 50, h = 30, dx = (rnd(i + 40) - 0.5) * 30 + Math.sin(t * 6 + i) * (i > 4 ? 3 : 0);
    s += `<rect x="${x - w / 2 + dx}" y="${y - (i + 1) * h}" width="${w}" height="${h}" rx="5" fill="${cols[i]}" stroke="${LN}" stroke-width="4"/>` + lineP(`M ${x - w / 2 + dx + 14} ${y - (i + 0.5) * h} H ${x - w / 2 + dx + 60}`, 3, '#fff');
  }
  return s;
}
function calendarProp(x, y, top, big) {
  return `<rect x="${x}" y="${y}" width="220" height="170" rx="12" fill="#fff" stroke="${LN}" stroke-width="5"/>` +
    `<path d="M ${x} ${y + 12} Q ${x} ${y} ${x + 12} ${y} H ${x + 208} Q ${x + 220} ${y} ${x + 220} ${y + 12} V ${y + 50} H ${x} Z" fill="#E0303F" stroke="${LN}" stroke-width="5"/>` +
    txt(x + 110, y + 27, top, { size: 26, fill: '#fff', sw: 0, ls: 2 }) + txt(x + 110, y + 108, big, { size: 42, fill: LN, sw: 0 }) +
    `<ellipse cx="${x + 110}" cy="${y + 108}" rx="100" ry="40" fill="none" stroke="#E0303F" stroke-width="6" transform="rotate(-6 ${x + 110} ${y + 108})"/>`;
}
function phoneProp(x, y, s, glow) {
  return `<circle cx="${x}" cy="${y}" r="${150 * s}" fill="#8FD8FF" opacity="${0.18 * glow}"/>` +
    `<rect x="${x - 34 * s}" y="${y - 60 * s}" width="${68 * s}" height="${120 * s}" rx="${12 * s}" fill="#2B2B3B" stroke="${LN}" stroke-width="5"/>` +
    `<rect x="${x - 26 * s}" y="${y - 50 * s}" width="${52 * s}" height="${96 * s}" rx="${6 * s}" fill="#8FD8FF"/>` +
    `<rect x="${x - 18 * s}" y="${y - 40 * s}" width="${36 * s}" height="${8 * s}" rx="3" fill="#fff"/><rect x="${x - 18 * s}" y="${y - 26 * s}" width="${26 * s}" height="${8 * s}" rx="3" fill="#fff"/>`;
}
function examNote(cx, cy, l1, l2) {
  let s = `<g transform="rotate(-5 ${cx} ${cy})"><rect x="${cx - 120}" y="${cy - 90}" width="240" height="180" rx="8" fill="#FFF8E7" stroke="${LN}" stroke-width="5"/>`;
  for (let i = 0; i < 3; i++) s += lineP(`M ${cx - 90} ${cy + 20 + i * 24} H ${cx + 90}`, 3, '#C9C2F2');
  return s + txt(cx, cy - 46, l1, { size: 36, fill: '#E0303F', sw: 0, ls: 1 }) + txt(cx, cy - 4, l2, { size: 30, fill: LN, sw: 0 }) + '</g>';
}
function thoughtCloud(cx, cy, k, inner, trail = []) {
  if (k <= 0.001) return '';
  let s = '';
  trail.forEach(([x, y, r], i) => { const kk = clamp(k * 1.3 - i * 0.15); if (kk > 0) s += `<circle cx="${x}" cy="${y}" r="${r * kk}" fill="#fff" stroke="${LN}" stroke-width="5"/>`; });
  const circles = [[cx, cy, 122]];
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; circles.push([cx + Math.cos(a) * 152, cy + Math.sin(a) * 104, 60 + (i % 3) * 9]); }
  return s + scaleAt(cx, cy, k, blob(circles, '#fff', 5) + inner);
}
function followCTA(lt, color, handle, label, doneLabel, tapAt = 1.8) {
  let s = scaleAt(540, 1065, popIn(lt, 0.15, 0.4), card(270, 1021, 540, 88, '#fff', { rx: 44, shadow: 0, sw: 6, stroke: LN }) + txt(540, 1067, handle, { size: 50, fill: LN, sw: 0 }));
  const tapped = lt > tapAt, pressK = lt > tapAt - 0.08 && lt < tapAt + 0.1 ? 0.92 : 1;
  let f = card(330, 1140, 420, 100, tapped ? '#2B2E45' : color, { rx: 50, shadow: 0, sw: 6, stroke: LN });
  if (tapped) f += lineP('M 372 1190 L 390 1208 L 422 1174', 12, '#2EE6A6') + txt(585, 1192, doneLabel, { size: 42, fill: '#fff', sw: 0, ls: 2 });
  else f += lineP('M 400 1190 H 440 M 420 1170 V 1210', 12, '#fff') + txt(565, 1192, label, { size: 50, fill: '#fff', stroke: LN, sw: 8, ls: 2 });
  s += scaleAt(540, 1190, popIn(lt, 0.5, 0.4) * pressK, f);
  if (lt > tapAt - 0.05 && lt < tapAt + 0.6) { const k = prog(lt, tapAt - 0.05, 0.65); s += `<circle cx="640" cy="1190" r="${20 + k * 110}" fill="none" stroke="#fff" stroke-width="${10 * (1 - k)}" opacity="${1 - k}"/>`; }
  return s;
}
