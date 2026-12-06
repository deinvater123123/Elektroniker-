// =====================================================================
//  "Why do you jolt awake when falling asleep?"  – Säule 1: BODY & MIND
//  Quelle: Sleep Foundation (sleepfoundation.org/sleep-disorders/hypnic-jerks)
//   - bis zu 70 % der Menschen haben Hypnic Jerks
//   - häufiger bei Koffein, Stress, Schlafmangel
//   - Ursache nicht sicher geklärt -> im Video als "One theory" formuliert
// =====================================================================
const P = PILLARS.mind;

function sleepingVolti(t) {
  return volti({ x: 314, y: 850, s: 0.7, rot: -78, mood: 'sleep', t, bright: 0.38, glow: 0.3, armL: 0, armR: -48,
    legL: 0, legR: 0, hat: 'nightcap', mouthOpen: 0.5 + 0.5 * Math.sin(t * 2.4) });
}

// Volti schreckt hoch (wird in Szene 2 und im Kamerabild von Szene 6 benutzt)
function joltVolti(lt, t) {
  let x, y, rot, sx = 1, sy = 1;
  if (lt < 0.36) {
    const j = lt / 0.36, e = ease.out(j), st = Math.sin(Math.PI * j) * 0.14;
    x = lerp(314, 470, e); y = lerp(850, 630, e); rot = lerp(-78, 8, ease.back(j)); sx = 1 - st; sy = 1 + st;
  } else if (lt < 0.66) {
    const l = (lt - 0.36) / 0.3;
    x = 470; y = lerp(630, 770, ease.in(l)); rot = lerp(8, 0, l);
  } else {
    const q = 0.14 * Math.exp(-(lt - 0.66) * 7) * Math.cos((lt - 0.66) * 24);
    x = 470; y = 770; rot = 0; sx = 1 + q; sy = 1 - q;
  }
  const shocked = lt < 1.55, jit = shocked ? Math.sin(t * 40) * 8 : 0, hk = clamp(lt / 0.9);
  const svg = volti({ x, y, s: 0.7, rot, sx, sy, mood: shocked ? 'shock' : 'think', t,
    bright: lt < 0.04 ? 0.4 : 1, glow: 1 + 1.6 * Math.exp(-lt * 3.5),
    armL: shocked ? 150 + jit : 18, armR: shocked ? 150 - jit : 128 + Math.sin(t * 6) * 6,
    legL: shocked ? 30 : 6, legR: shocked ? 30 : 6,
    look: shocked ? [0, 0] : [Math.sin((lt - 1.55) * 2.6) * 0.9, -0.3],
    hat: 'nightcap', hatLift: 80 * Math.sin(Math.PI * hk), hatRot: -18 * Math.sin(Math.PI * hk) - (lt > 0.9 ? 8 : 0) });
  return { svg, x, y };
}

function zzz(t) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i / 3) % 1, x = 255 - ph * 50 + Math.sin(ph * 7 + i) * 12, y = 720 - ph * 250;
    s += txt(x, y, 'Z', { size: 40 + ph * 46, fill: '#E8E3FF', sw: 8, op: Math.sin(ph * Math.PI) * 0.95, rot: -14 });
  }
  return s;
}

function dreamBubble(t, k) {
  if (k <= 0) return '';
  const cx = 790, cy = 520;
  let s = '';
  [[425, 735, 12, 0], [478, 680, 18, 0.15], [548, 628, 26, 0.3]].forEach(([x, y, r, d]) => {
    const kk = clamp(k * 1.25 - d);
    if (kk > 0) s += `<circle cx="${x}" cy="${y}" r="${r * kk}" fill="#EDE8FF" stroke="${INK}" stroke-width="7"/>`;
  });
  const circles = [[cx, cy, 122]];
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; circles.push([cx + Math.cos(a) * 152, cy + Math.sin(a) * 104, 60 + (i % 3) * 9]); }
  let g = blob(circles, '#EDE8FF', 8);
  for (let i = 0; i < 6; i++) {
    const x = cx - 150 + i * 60, y = cy - 90 + wrap(i * 53 - t * 420, 170);
    g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 44}" stroke="#B8AEF5" stroke-width="7" stroke-linecap="round"/>`;
  }
  g += volti({ x: cx, y: cy - 24 + Math.sin(t * 7) * 10, s: 0.22, rot: 14 * Math.sin(t * 5), mood: 'scared', t,
    armL: 155 + 18 * Math.sin(t * 16), armR: 155 + 18 * Math.sin(t * 16 + 1.6), legL: 25 * Math.sin(t * 12), legR: -25 * Math.sin(t * 12),
    hat: 'nightcap', glow: 0.5 });
  return s + scaleAt(cx, cy, k, g);
}

function gaugeScreen(v, t, lt) {
  const cx = 540, cy = 700, r = 190, pt = a => `${cx + r * Math.cos(a)},${cy - r * Math.sin(a)}`;
  let s = txt(540, 432, 'MUSCLE TENSION', { size: 44, fill: '#9FFFF0', sw: 0, ls: 4 });
  s += `<path d="M ${pt(Math.PI)} A ${r} ${r} 0 0 1 ${pt(0)}" fill="none" stroke="${INK}" stroke-width="48"/>`;
  [[Math.PI, 2 * Math.PI / 3, '#4CC9F0'], [2 * Math.PI / 3, Math.PI / 3, '#80ED99'], [Math.PI / 3, 0, '#FFB703']].forEach(([a0, a1, c]) => {
    s += `<path d="M ${pt(a0)} A ${r} ${r} 0 0 1 ${pt(a1)}" fill="none" stroke="${c}" stroke-width="34"/>`;
  });
  const th = Math.PI - v * Math.PI, tip = [cx + r * 0.8 * Math.cos(th), cy - r * 0.8 * Math.sin(th)];
  s += `<line x1="${cx}" y1="${cy}" x2="${tip[0]}" y2="${tip[1]}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${tip[0]}" y2="${tip[1]}" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="22" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  s += txt(300, 735, 'LOW', { size: 30, fill: '#4CC9F0', sw: 0, ls: 2 }) + txt(780, 735, 'HIGH', { size: 30, fill: '#FFB703', sw: 0, ls: 2 });
  if (lt > 0.6) s += txt(540, 752, 'RELAXING...', { size: 30, fill: '#9FFFF0', sw: 0, ls: 3, op: 0.55 + 0.45 * Math.sin(t * 6) });
  return s;
}

function alarmScreen(t) {
  let s = `<rect x="162" y="372" width="756" height="406" fill="#4A0715" opacity="${0.8 + 0.2 * Math.sin(t * 14)}"/>`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.6 + i / 3) % 1, y = 610 + ph * 150;
    s += `<path d="M 480 ${y} L 540 ${y + 46} L 600 ${y}" fill="none" stroke="${YELLOW}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="${Math.sin(ph * Math.PI)}"/>`;
  }
  s += txt(540, 515, 'FALLING?!', { size: 120, fill: '#fff', stroke: '#B0102A', sw: 14 });
  const on = Math.sin(t * 14) > 0 ? 1 : 0.35;
  for (const wx of [270, 810]) {
    s += `<path d="M ${wx} 640 L ${wx + 52} 730 H ${wx - 52} Z" fill="${YELLOW}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" opacity="${on}"/>` + txt(wx, 696, '!', { size: 54, fill: INK, sw: 0, op: on });
  }
  return s;
}

function readyScreen(t) {
  return txt(540, 470, 'EMERGENCY', { size: 40, fill: '#FF8A9A', sw: 0, ls: 8 }) +
    txt(540, 575, 'JOLT READY', { size: 104, fill: YELLOW, sw: 12 }) +
    txt(540, 690, 'PRESS THE BUTTON!', { size: 40, fill: '#fff', sw: 0, ls: 3, op: 0.55 + 0.45 * Math.sin(t * 10) });
}

function camFeed(t, ft) {
  const jv = joltVolti(ft, t);
  const inner = bedroomBack(t) + jv.svg + bedroomFront(t, 0);
  return `<g transform="translate(162 372) scale(0.8) translate(-70 -600)">${inner}</g>` +
    `<rect x="162" y="372" width="756" height="406" fill="#9FFFF0" opacity="0.06"/>` +
    `<circle cx="200" cy="410" r="11" fill="#FF3B4E" opacity="${Math.sin(t * 8) > 0 ? 1 : 0.3}"/>` +
    txt(222, 411, 'CAM 1 · BEDROOM', { size: 26, fill: '#fff', sw: 6, anchor: 'start', ls: 2 });
}

function coffeeIcon(cx, cy, t) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const x = cx - 40 + i * 32, ph = (t * 1.2 + i * 0.3) % 1;
    s += `<path d="M ${x} ${cy - 66 - ph * 30} q 12 -14 0 -28 q -12 -14 0 -28" fill="none" stroke="#B9B2DD" stroke-width="7" stroke-linecap="round" opacity="${Math.sin(ph * Math.PI)}"/>`;
  }
  s += `<ellipse cx="${cx - 6}" cy="${cy + 72}" rx="96" ry="18" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  s += `<circle cx="${cx + 58}" cy="${cy + 6}" r="30" fill="none" stroke="${INK}" stroke-width="24"/><circle cx="${cx + 58}" cy="${cy + 6}" r="30" fill="none" stroke="#FF8A5B" stroke-width="10"/>`;
  s += `<path d="M ${cx - 72} ${cy - 44} H ${cx + 60} L ${cx + 50} ${cy + 50} Q ${cx + 47} ${cy + 70} ${cx + 28} ${cy + 70} H ${cx - 40} Q ${cx - 59} ${cy + 70} ${cx - 62} ${cy + 50} Z" fill="#FF8A5B" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<ellipse cx="${cx - 6}" cy="${cy - 44}" rx="66" ry="14" fill="#6B3F2A" stroke="${INK}" stroke-width="7"/>`;
  return s;
}
function stressIcon(cx, cy, t) {
  const jx = Math.sin(t * 30) * 3;
  let s = `<path d="M ${cx - 8} ${cy + 22} L ${cx + 26} ${cy + 22} L ${cx + 4} ${cy + 58} L ${cx + 30} ${cy + 58} L ${cx - 20} ${cy + 116} L ${cx - 4} ${cy + 72} L ${cx - 28} ${cy + 72} Z" fill="${YELLOW}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" opacity="${Math.sin(t * 9) > -0.4 ? 1 : 0.2}"/>`;
  s += puff(cx + jx, cy - 30, 0.66, '#A3A9CC', 1, 11);
  s += `<path d="M ${cx - 46 + jx} ${cy - 50} L ${cx - 14 + jx} ${cy - 38} M ${cx + 46 + jx} ${cy - 50} L ${cx + 14 + jx} ${cy - 38}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<circle cx="${cx - 28 + jx}" cy="${cy - 26}" r="7" fill="${INK}"/><circle cx="${cx + 28 + jx}" cy="${cy - 26}" r="7" fill="${INK}"/>`;
  s += `<path d="M ${cx - 20 + jx} ${cy - 2} Q ${cx + jx} ${cy - 14} ${cx + 20 + jx} ${cy - 2}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  return s;
}
function batteryIcon(cx, cy, t) {
  return `<rect x="${cx - 86}" y="${cy - 50}" width="156" height="100" rx="18" fill="#fff" stroke="${INK}" stroke-width="9"/>` +
    `<rect x="${cx + 72}" y="${cy - 20}" width="20" height="40" rx="6" fill="${INK}"/>` +
    `<rect x="${cx - 72}" y="${cy - 36}" width="34" height="72" rx="8" fill="#FF3B4E" opacity="${Math.sin(t * 8) > 0 ? 1 : 0.35}"/>` +
    txt(cx + 22, cy + 2, 'LOW', { size: 34, fill: '#C9C4E4', sw: 0, ls: 2 });
}

VIDEO({
  pillar: 'mind',
  handle: '@explanationbyme',
  scenes: [
    { // 1 – Hook: Volti schläft und träumt vom Fallen
      dur: 3.6, cap: ["Ever felt like you're *falling*...", "...right as you drift off to sleep?"],
      sfx: [['crickets', 0, 3.6], ['pop', 0.5]],
      draw(lt, t) {
        return bedroomBack(t) + sleepingVolti(t) + bedroomFront(t, Math.sin(t * 2.4) * 5) + zzz(t) + dreamBubble(t, popIn(lt, 0.45, 0.5));
      },
    },
    { // 2 – BAM: hochschrecken + Begriff
      dur: 3.8, cap: ["*BAM!* You jolt awake.", "That's called a *hypnic jerk*."], capT: [0, 1.6],
      shake: [[0, 0.55, 22]],
      sfx: [['thud', 0], ['boing', 0.03], ['pop', 0.16], ['pop', 1.62], ['ding', 1.75]],
      draw(lt, t) {
        const jv = joltVolti(lt, t);
        let s = bedroomBack(t) + jv.svg + bedroomFront(t, 0);
        if (lt < 0.6) s += `<circle cx="${jv.x}" cy="${jv.y - 15}" r="${90 + lt * 1000}" fill="none" stroke="#FFE680" stroke-width="${20 * (1 - lt / 0.6)}" opacity="${0.9 * (1 - lt / 0.6)}"/>`;
        if (lt < 0.7) s += motionLines(jv.x, jv.y - 15, 140, lt / 0.7);
        const kb = lt < 1.45 ? popIn(lt, 0.14, 0.35) : 1 - prog(lt, 1.45, 0.15);
        s += speechBubble(650, 560, 70, 540, 660, kb, txt(650, 562, '!', { size: 120, fill: '#FF5A5F', sw: 10 }));
        if (lt > 1.6) s += speechBubble(668, 612, 54, 560, 690, popIn(lt, 1.6, 0.35), txt(668, 615, '?', { size: 80, fill: P.color, sw: 8 }));
        if (lt > 1.7) s += nameTag(540, 455, "IT'S CALLED A", 'HYPNIC JERK', popIn(lt, 1.7, 0.5), P.color);
        return s;
      },
    },
    { // 3 – Im Kopf: Muskeln entspannen sich
      dur: 4.4, trans: 'iris', cap: ["As you fall asleep, your *muscles relax*...", "...while your brain keeps watching."],
      sfx: [['blip', 0.5], ['down', 0.6, 2.8], ['blip', 3.4]],
      draw(lt, t) {
        const v = lerp(0.92, 0.1, ease.inOut(prog(lt, 0.5, 2.8))) + 0.015 * Math.sin(t * 9);
        const cr = controlRoom(t, { screen: gaugeScreen(v, t, lt) });
        return cr.back + brain({ x: 540, y: 965, mood: 'calm', t, look: [0, -0.75], rot: 2.5 * Math.sin(t * 1.4), armL: 24, armR: 24 }) + cr.front + cr.button;
      },
    },
    { // 4 – Alarm: Gehirn hält das für Fallen
      dur: 3.4, cap: ["One theory: your brain *misreads* this...", "...as *FALLING!*"],
      shake: [[0, 3.4, 5]],
      sfx: [['alarm', 0, 3.3]],
      draw(lt, t) {
        const cr = controlRoom(t, { alarm: 1, screen: alarmScreen(t) }), jit = Math.sin(t * 38) * 10;
        let s = cr.back + brain({ x: 540, y: 965, mood: 'alarm', t, look: [0, -0.8], armL: 150 + jit, armR: 150 - jit, sweat: lt }) + cr.front + cr.button + cr.overlay;
        if (lt < 0.2) s += `<rect width="1080" height="1920" fill="#FF1E3C" opacity="${0.55 * (1 - lt / 0.2)}"/>`;
        return s;
      },
    },
    { // 5 – Gefühl: freier Fall
      dur: 3.2, trans: 'iris', cap: ["To your brain, it feels like you're *dropping*...", "...straight down!"],
      sfx: [['whistle', 0.1, 3.0]],
      draw(lt, t) {
        let s = skyFall(t);
        s += puff(200, wrap(1500 - lt * 700, 2600, 300), 0.8, '#D9D2FF', 0.5) + puff(880, wrap(500 - lt * 600, 2600, 300), 0.6, '#D9D2FF', 0.45);
        s += volti({ x: 560, y: 860, s: 0.95, rot: 12 * Math.sin(t * 5), mood: 'scared', t, look: [0, 0.6],
          armL: 150 + 22 * Math.sin(t * 15), armR: 150 + 22 * Math.sin(t * 15 + 1.7), legL: 30 * Math.sin(t * 11), legR: -30 * Math.sin(t * 11),
          hat: 'nightcap', hatLift: 22 + 10 * Math.sin(t * 9), hatRot: -14 });
        s += puff(800, wrap(2300 - lt * 1500, 2800, 400), 1.3, '#fff', 0.95) + puff(260, wrap(2900 - lt * 1700, 2800, 400), 1.1, '#fff', 0.92);
        return s + `<rect width="1080" height="1920" fill="url(#vignette)"/>`;
      },
    },
    { // 6 – Notfallknopf: Ruck wird ausgelöst
      dur: 3.4, trans: 'iris', cap: ["So it fires a *JOLT*...", "...to “catch” you!"], capT: [0, 1.5],
      shake: [[0.85, 0.6, 26]],
      sfx: [['whoosh', 0.5, 0.25, 0.3], ['clunk', 0.84], ['zap', 0.86], ['thud', 0.88, 0.45], ['boing', 0.95, 0.2]],
      draw(lt, t) {
        const up = ease.out(prog(lt, 0.05, 0.6)), down = ease.in(prog(lt, 0.68, 0.17));
        const press = lt > 0.85 ? 1 - prog(lt, 2.4, 0.4) : 0;
        const hand = [lerp(lerp(205, 290, up), 320, down), lerp(lerp(60, -150, up), 20, down) + press * 13];
        const mood = lt < 0.85 ? 'determined' : lt < 1.8 ? 'alarm' : 'relieved';
        const screen = lt < 0.85 ? readyScreen(t) : camFeed(t, lt - 0.85);
        const cr = controlRoom(t, { screen, press, alarm: lt < 0.85 ? 0.7 : 0 });
        const bOpt = { x: 540, y: 965, mood, t, look: lt < 0.85 ? [0.7, 0.3] : [0, -0.7], armL: 25, handR: hand };
        let s = cr.back + brain(bOpt) + cr.front + cr.button + brain({ ...bOpt, only: 'armR' }) + cr.overlay;
        if (lt > 0.85 && lt < 1.45) s += bolt(860, 975, 640, 60, Math.floor(t * 20), 1 - prog(lt, 1.25, 0.2));
        if (lt > 0.85 && lt < 1.3) s += `<rect width="1080" height="1920" fill="#FFFDE8" opacity="${0.85 * (1 - prog(lt, 0.85, 0.45))}"/>`;
        return s;
      },
    },
    { // 7 – Zahl: bis zu 70 %
      dur: 4.4, trans: 'iris', cap: ["Up to *70%* of people...", "...get these jolts."],
      sfx: [['ticks', 0.3, 1.5], ['ding', 1.85], ...[0, 1, 2, 3, 4, 5, 6].map(i => ['pop', 1.9 + i * 0.13, 0.18])],
      draw(lt, t) {
        let s = `<rect width="1080" height="1920" fill="url(#statBg)"/><rect width="1080" height="1920" fill="url(#dots)" opacity="0.04"/>`;
        const cx = 540, cy = 640, r = 205, C = 2 * Math.PI * r, pct = 0.7 * ease.out(prog(lt, 0.3, 1.5));
        let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="66"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#3A3170" stroke-width="50"/>`;
        if (pct > 0.005) g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${P.color}" stroke-width="50" stroke-linecap="round" stroke-dasharray="${C * pct} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="${r - 33}" fill="#1E1850" stroke="${INK}" stroke-width="8"/>`;
        g += txt(cx, cy - 82, 'UP TO', { size: 40, fill: '#BDB6F0', sw: 0, ls: 4 });
        g += txt(cx, cy + 6, `${Math.round(pct * 100)}%`, { size: 150, fill: YELLOW, sw: 14 });
        g += txt(cx, cy + 98, 'OF PEOPLE', { size: 38, fill: '#BDB6F0', sw: 0, ls: 4 });
        s += scaleAt(cx, cy, popIn(lt, 0, 0.45), g);
        for (let i = 0; i < 10; i++) {
          const x = 300 + (i % 5) * 120, y = 1010 + Math.floor(i / 5) * 130, lit = i < 7 && lt > 1.9 + i * 0.13;
          const k = popIn(lt, 0.2 + i * 0.04, 0.35) * (lit ? 0.9 + 0.1 * popIn(lt, 1.9 + i * 0.13, 0.3) : 1), col = lit ? YELLOW : '#4A4578';
          s += scaleAt(x, y, k, `<circle cx="${x}" cy="${y - 36}" r="25" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M ${x - 40} ${y + 44} Q ${x - 40} ${y} ${x} ${y} Q ${x + 40} ${y} ${x + 40} ${y + 44} Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`);
        }
        s += txt(540, 1262, 'Source: Sleep Foundation', { size: 28, fill: '#BDB6F0', sw: 0, op: prog(lt, 0.6, 0.4) * 0.85 });
        s += volti({ x: 140, y: 1145, s: 0.36, mood: 'joy', t, armR: 160 + 10 * Math.sin(t * 8), armL: 30, glow: 0.8 });
        return s;
      },
    },
    { // 8 – Auslöser
      dur: 4.2, trans: 'iris', cap: ["*Caffeine*, *stress* and *too little sleep*...", "...make them more likely."],
      sfx: [['pop', 0.25], ['pop', 0.55], ['pop', 0.85]],
      draw(lt, t) {
        let s = `<rect width="1080" height="1920" fill="url(#statBg)"/><rect width="1080" height="1920" fill="url(#dots)" opacity="0.04"/>`;
        s += txt(540, 445, 'MORE LIKELY WITH:', { size: 52, fill: '#fff', sw: 10, ls: 2, op: prog(lt, 0, 0.3) });
        [['Caffeine', coffeeIcon], ['Stress', stressIcon], ['Little sleep', batteryIcon]].forEach(([label, icon], i) => {
          const x = 60 + i * 330, y = 520, w = 300, h = 380, cx = x + w / 2;
          let c = card(x, y, w, h, '#fff', { rx: 34, shadow: 12, sw: 9 }) + icon(cx, y + 155, t) + txt(cx, y + 322, label, { size: 44, fill: INK, sw: 0 });
          const bx = x + w - 16, by = y + 16;
          c += `<circle cx="${bx}" cy="${by}" r="36" fill="#FF5A5F" stroke="${INK}" stroke-width="7"/><path d="M ${bx} ${by - 21} L ${bx + 19} ${by + 2} H ${bx + 7} V ${by + 19} H ${bx - 7} V ${by + 2} H ${bx - 19} Z" fill="#fff"/>`;
          s += scaleAt(cx, y + h / 2, popIn(lt, 0.25 + i * 0.3, 0.45), c);
        });
        s += volti({ x: 540, y: 1100, s: 0.42, mood: 'think', t, armR: 135, look: [0, -0.8], glow: 0.8 });
        return s;
      },
    },
    { // 9 – Entwarnung + Follow
      dur: 4.4, trans: 'iris', cap: ["Good news: they're *harmless!*", "Follow for a new *WHY* every day!"], capT: [0, 1.9],
      sfx: [['sparkle', 0.15], ['pop', 0.4], ['pop', 2.05], ['click', 3.0], ['ding', 3.05]],
      draw(lt, t) {
        let s = `<rect width="1080" height="1920" fill="url(#outroBg)"/>`;
        let rays = '';
        for (let i = 0; i < 18; i++) {
          const a0 = (i * 20 + t * 10) * Math.PI / 180, a1 = a0 + 10 * Math.PI / 180;
          rays += `<path d="M 540 700 L ${540 + 1600 * Math.cos(a0)} ${700 + 1600 * Math.sin(a0)} L ${540 + 1600 * Math.cos(a1)} ${700 + 1600 * Math.sin(a1)} Z"/>`;
        }
        s += `<g fill="#fff" opacity="0.06">${rays}</g><circle cx="540" cy="700" r="430" fill="url(#vGlow)" opacity="0.3"/>`;
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * Math.PI * 2 + 0.3, rr = 340 + 30 * Math.sin(t * 2 + i), kx = Math.max(0, Math.sin(t * 3 + i * 1.3));
          s += sparkle(540 + Math.cos(a) * rr, 690 + Math.sin(a) * rr * 0.85, 26 * kx * popIn(lt, 0.1, 0.4), i % 2 ? YELLOW : '#fff');
        }
        s += volti({ x: 540, y: 690 + Math.sin(t * 3) * 10, s: 0.95 * popIn(lt, 0, 0.5), mood: 'joy', t, armR: 150 + 25 * Math.sin(t * 10), armL: 30, glow: 1.2 });
        s += scaleAt(540, 1065, popIn(lt, 0.35, 0.4), card(270, 1021, 540, 88, '#fff', { rx: 44, shadow: 8, sw: 8 }) + txt(540, 1067, SPEC.handle, { size: 50, fill: INK, sw: 0 }));
        const tapped = lt > 3.0, pressK = lt > 2.92 && lt < 3.1 ? 0.92 : 1;
        let f = card(350, 1140, 380, 100, tapped ? '#2B2E45' : P.color, { rx: 50, shadow: 8, sw: 8 });
        if (tapped) f += `<path d="M 386 1190 L 404 1208 L 436 1174" fill="none" stroke="#2EE6A6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` + txt(592, 1192, 'FOLLOWING', { size: 42, fill: '#fff', sw: 0, ls: 2 });
        else f += `<path d="M 430 1190 H 470 M 450 1170 V 1210" stroke="#fff" stroke-width="12" stroke-linecap="round"/>` + txt(575, 1192, 'FOLLOW', { size: 52, fill: '#fff', sw: 8, ls: 2 });
        s += scaleAt(540, 1190, popIn(lt, 2.0, 0.4) * pressK, f);
        if (lt > 2.95 && lt < 3.6) { const k = prog(lt, 2.95, 0.65); s += `<circle cx="640" cy="1190" r="${20 + k * 110}" fill="none" stroke="#fff" stroke-width="${10 * (1 - k)}" opacity="${1 - k}"/>`; }
        return s;
      },
    },
  ],
});
