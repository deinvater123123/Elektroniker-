// =====================================================================
//  "Hypnic Jerk" im Story-Format (65 s, EN + DE) – Säule 1: BODY & MIND
//  Erzähler in Du-Perspektive: der Zuschauer IST Gusto. Erstes Wort "You" / "Du".
//  Quelle: Sleep Foundation – bis zu 70 %; häufiger bei Koffein, Stress, Schlafmangel;
//  Ursache nicht sicher geklärt (deshalb "One theory" / "Eine Theorie").
// =====================================================================
const P = PILLARS.mind;
const LIE = { x: 420, y: 848, s: 0.55, rot: -84 };   // liegt im Bett
const SIT = { x: 620, y: 640, s: 0.55, rot: 0 };     // sitzt aufrecht im Bett
const EDGE = { x: 700, y: 811, s: 0.55, rot: 0 };    // sitzt auf der Bettkante
const AMPM = () => tr('PM', '');
const pose = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), s: A.s, rot: lerp(A.rot, B.rot, k) });

function room(t, o, actors) {
  const L = { clock: o.clock || tr('11:47', '23:47'), sub: AMPM() };
  return room2Back(t, { ...L, lamp: o.lamp ?? 0, cord: o.cord || 0 }) + actors + room2Front(t, { pull: o.pull ?? 1, breath: o.breath || 0 }) +
    (o.mid || '') + room2Light(t, { ...L, dark: o.dark ?? 1, lamp: o.lamp ?? 0 }) + (o.top || '');
}
function zzz(t, x0 = 455, y0 = 740) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i / 3) % 1;
    s += txt(x0 - ph * 60 + Math.sin(ph * 7 + i) * 12, y0 - ph * 250, 'Z', { size: 40 + ph * 46, fill: '#fff', stroke: LN, sw: 7, op: Math.sin(ph * Math.PI), rot: -14 });
  }
  return s;
}
function brainCap(rot = 0, lift = 0) {
  return `<g transform="translate(540 965) rotate(${rot}) translate(0 ${-60 - lift}) scale(0.6) rotate(-10)">${nightcapFlat(0, 0)}</g>`;
}

// ---------- Hochschrecken ----------
function joltPose(lt) {
  let x, y, rot, sx = 1, sy = 1;
  if (lt < 0.36) {
    const j = lt / 0.36, e = ease.out(j), st = Math.sin(Math.PI * j) * 0.12;
    x = lerp(LIE.x, SIT.x, e); y = lerp(LIE.y, 500, e); rot = lerp(LIE.rot, 8, ease.back(j)); sx = 1 - st; sy = 1 + st;
  } else if (lt < 0.66) {
    const l = (lt - 0.36) / 0.3;
    x = SIT.x; y = lerp(500, SIT.y, ease.in(l)); rot = lerp(8, 0, l);
  } else {
    const q = 0.12 * Math.exp(-(lt - 0.66) * 7) * Math.cos((lt - 0.66) * 24);
    x = SIT.x; y = SIT.y; rot = 0; sx = 1 + q; sy = 1 - q;
  }
  return { x, y, rot, sx, sy, s: 0.55 };
}
function joltGusto(lt, t, extra = {}) {
  const p = joltPose(lt), shocked = lt < 1.5, jit = shocked ? Math.sin(t * 40) * 8 : 0, hk = clamp(lt / 0.9);
  return gusto({ ...p, mood: shocked ? 'shock' : 'worried', t, armL: shocked ? 150 + jit : 20, armR: shocked ? 150 - jit : 20,
    legL: shocked ? 35 : 5, legR: shocked ? 35 : 5, hat: 'nightcap',
    hatLift: 80 * Math.sin(Math.PI * hk), hatRot: -18 * Math.sin(Math.PI * hk) - (lt > 0.9 ? 8 : 0), ...extra });
}
const BEATS = [0.62, 1.08, 1.54, 2.0, 2.46, 2.92, 3.38];
function beatPulse(lt) {
  let p = 0;
  for (const b of BEATS) {
    if (lt >= b) p = Math.max(p, Math.exp(-(lt - b) * 9));
    if (lt >= b + 0.19) p = Math.max(p, 0.7 * Math.exp(-(lt - b - 0.19) * 9));
  }
  return p;
}

// ---------- Bildschirme im Kontrollraum ----------
function gaugeScreen(v, t, lt) {
  const cx = 540, cy = 700, r = 190, pt = a => `${cx + r * Math.cos(a)},${cy - r * Math.sin(a)}`;
  let s = txt(540, 432, tr('MUSCLE TENSION', 'MUSKELSPANNUNG'), { size: 44, fill: '#9FFFF0', sw: 0, ls: 4 });
  s += `<path d="M ${pt(Math.PI)} A ${r} ${r} 0 0 1 ${pt(0)}" fill="none" stroke="${LN}" stroke-width="46"/>`;
  [[Math.PI, 2 * Math.PI / 3, '#4CC9F0'], [2 * Math.PI / 3, Math.PI / 3, '#80ED99'], [Math.PI / 3, 0, '#FFB703']].forEach(([a0, a1, c]) => {
    s += `<path d="M ${pt(a0)} A ${r} ${r} 0 0 1 ${pt(a1)}" fill="none" stroke="${c}" stroke-width="34"/>`;
  });
  const th = Math.PI - v * Math.PI, tip = `${cx + r * 0.8 * Math.cos(th)} ${cy - r * 0.8 * Math.sin(th)}`;
  s += lineP(`M ${cx} ${cy} L ${tip}`, 18) + lineP(`M ${cx} ${cy} L ${tip}`, 9, '#fff') + `<circle cx="${cx}" cy="${cy}" r="21" fill="#fff" stroke="${LN}" stroke-width="5"/>`;
  s += txt(285, 740, tr('LOW', 'NIEDRIG'), { size: 30, fill: '#4CC9F0', sw: 0, ls: 2 }) + txt(795, 740, tr('HIGH', 'HOCH'), { size: 30, fill: '#FFB703', sw: 0, ls: 2 });
  if (lt > 1.9) s += txt(540, 754, tr('RELAXING...', 'ENTSPANNT...'), { size: 30, fill: '#9FFFF0', sw: 0, ls: 3, op: 0.55 + 0.45 * Math.sin(t * 6) });
  return s;
}
function alarmScreen(t) {
  let s = `<rect x="162" y="372" width="756" height="406" fill="#5A0A1C"/>`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.6 + i / 3) % 1, y = 610 + ph * 150;
    s += `<path d="M 480 ${y} L 540 ${y + 46} L 600 ${y}" fill="none" stroke="${YELLOW}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="${Math.sin(ph * Math.PI)}"/>`;
  }
  s += txt(540, 515, tr('FALLING?!', 'STURZ?!'), { size: 120, fill: '#fff', stroke: '#B0102A', sw: 14 });
  const on = Math.sin(t * 14) > 0 ? 1 : 0.35;
  for (const wx of [270, 810]) s += `<path d="M ${wx} 640 L ${wx + 52} 730 H ${wx - 52} Z" fill="${YELLOW}" stroke="${LN}" stroke-width="6" stroke-linejoin="round" opacity="${on}"/>` + txt(wx, 696, '!', { size: 54, fill: LN, sw: 0, op: on });
  return s;
}
function readyScreen(t) {
  return txt(540, 470, tr('EMERGENCY', 'NOTFALL'), { size: 40, fill: '#FF8A9A', sw: 0, ls: 8 }) +
    txt(540, 575, tr('JOLT READY', 'RUCK BEREIT'), { size: 100, fill: YELLOW, sw: 12 }) +
    txt(540, 690, tr('PRESS THE BUTTON!', 'KNOPF DRÜCKEN!'), { size: 40, fill: '#fff', sw: 0, ls: 3, op: 0.55 + 0.45 * Math.sin(t * 10) });
}
function camFeed(t, ft) {
  return `<g transform="translate(162 372) scale(0.8) translate(-148 -480)">${room(t, { lamp: 0, dark: 1, pull: 1 }, joltGusto(ft, t))}</g>` +
    `<circle cx="200" cy="410" r="11" fill="#FF3B4E" opacity="${Math.sin(t * 8) > 0 ? 1 : 0.3}"/>` +
    txt(222, 411, tr('CAM 1 · BEDROOM', 'KAMERA 1 · SCHLAFZIMMER'), { size: 26, fill: '#fff', sw: 6, anchor: 'start', ls: 2 });
}

// ---------- Rückblende: Comic-Panels ----------
function panelCoffee(lt, t) {
  let s = `<rect x="620" y="370" width="150" height="120" rx="8" fill="#BDE6FF" stroke="${LN}" stroke-width="5"/>` + lineP('M 695 370 V 490 M 620 430 H 770', 5);
  s += `<circle cx="740" cy="400" r="18" fill="#FFE16B" stroke="${LN}" stroke-width="4"/>`;
  const sip = lt > 1.6 && lt < 2.7, go = { x: 250, y: 470, s: 0.42, rot: 0 }, hand = sip ? [72, 66] : [118, 232];
  s += gusto({ ...go, mood: sip ? 'content' : 'gusta', t, handR: hand, armL: 10 });
  s += `<rect x="60" y="560" width="960" height="80" fill="#C68B59"/>` + lineP('M 60 560 H 1020', 5);
  s += mug(470, 532, 0.8, t) + mug(570, 532, 0.8, t);
  s += mug(go.x + hand[0] * go.s + 16, go.y + hand[1] * go.s - 4, 0.6, t, true);
  s += scaleAt(830, 470, popIn(lt, 2.25, 0.4), txt(830, 470, '×3', { size: 110, fill: '#E0303F', sw: 12 }), -8);
  return s;
}
function panelStress(lt, t) {
  let s = calendarProp(610, 690, tr('TOMORROW', 'MORGEN'), tr('EXAM!', 'PRÜFUNG!'));
  const w = Math.sin(t * 9) * 10;
  s += gusto({ x: 300, y: 820, s: 0.42, mood: 'worried', t, armL: 150 + w, armR: 150 - w, look: [0.7, -0.3] });
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.3 + i / 3) % 1, side = i % 2 ? 1 : -1;
    s += `<path transform="translate(${300 + side * (75 + ph * 40)} ${770 + ph * ph * 90}) scale(${0.8 - ph * 0.3})" d="M 0 -20 C 11 -5 15 6 0 15 C -15 6 -11 -5 0 -20 Z" fill="#8FD8FF" stroke="${LN}" stroke-width="4" opacity="${1 - ph}"/>`;
  }
  s += `<rect x="60" y="900" width="960" height="70" fill="#8C6A4F"/>` + lineP('M 60 900 H 1020', 5) + bookStack(480, 900, t);
  return s;
}
function panelSleep(lt, t) {
  let s = '';
  for (let i = 0; i < 18; i++) s += `<circle cx="${80 + rnd(i + 200) * 920}" cy="${1000 + rnd(i + 260) * 120}" r="${1.5 + rnd(i) * 2.5}" fill="#FFF2B0" opacity="${0.5 + 0.5 * Math.sin(t * 3 + i)}"/>`;
  s += `<rect x="640" y="1040" width="250" height="90" rx="14" fill="#2B2B3B" stroke="${LN}" stroke-width="5"/>` + txt(765, 1086, tr('3:12 AM', '03:12'), { size: 52, fill: '#FF4A4A', sw: 0 });
  const go = { x: 300, y: 1150, s: 0.42, rot: 0 }, hand = [52, 96], yawn = lt > 4.9 && lt < 5.9;
  s += `<circle cx="${go.x}" cy="${go.y}" r="120" fill="#8FD8FF" opacity="0.14"/>`;
  s += gusto({ ...go, mood: yawn ? 'yawn' : 'tired', t, handR: hand, armL: 10, hat: 'nightcap' });
  s += phoneProp(go.x + hand[0] * go.s + 8, go.y + hand[1] * go.s - 20, 0.55, 1);
  s += fillP('M 40 1222 C 300 1196 640 1206 1040 1226 V 1310 H 40 Z', '#EF6F6C', 5);
  s += `<rect x="470" y="1150" width="110" height="56" rx="10" fill="#fff" stroke="${LN}" stroke-width="5"/><rect x="580" y="1166" width="10" height="24" rx="3" fill="${LN}"/>` +
    `<rect x="480" y="1160" width="22" height="36" rx="5" fill="#FF3B4E" opacity="${Math.sin(t * 8) > 0 ? 1 : 0.35}"/>` + txt(538, 1179, '4h', { size: 30, fill: LN, sw: 0 });
  return s;
}

// ---------- Musik (synthetisch) ----------
function groove(M, t0, t1, vol = 1) {
  const e8 = 60 / 112 / 2;
  const CH = [[261.63, 329.63, 392.0, 523.25], [220.0, 261.63, 329.63, 440.0], [174.61, 220.0, 261.63, 349.23], [196.0, 246.94, 293.66, 392.0]];
  const BS = [130.81, 110.0, 87.31, 98.0], PAT = [0, 2, 1, 3, 2, 1, 3, 2];
  let b = 0;
  for (let x = t0; x < t1 - 0.05; x += e8, b++) {
    const bar = Math.floor(b / 8) % 4, st = b % 8;
    M.push(['pluck', x, CH[bar][PAT[st]], 0.055 * vol]);
    if (st === 0 || st === 4) M.push(['bass', x, BS[bar], 0.45, 0.06 * vol]);
    if (st % 2 === 1) M.push(['shaker', x, 0.02 * vol]);
  }
}
const MUSIC_EVENTS = (() => {
  const M = [];
  M.push(['pad', 0, 5.5, [220, 261.63, 329.63, 392], 0.045], ['pad', 5.2, 5.4, [174.61, 220, 261.63, 329.63], 0.045]);
  M.push(['bass', 0, 110, 5.2, 0.035], ['bass', 5.2, 87.31, 5.0, 0.035], ['crickets', 0, 10.5, 0.02]);
  M.push(['drone', 10.5, 6.5, 73.42, 0.06], ['drone', 12.7, 4.3, 77.78, 0.035]);
  [329.63, 392, 493.88, 587.33].forEach((f, i) => M.push(['pluck', 21.4 + i * 0.28, f, 0.07]));
  M.push(['pluck', 22.7, 783.99, 0.07]);
  groove(M, 25.8, 31.0, 0.7);
  for (let x = 31.0; x < 36.85; x += 0.268) M.push(['bass', x, 82.41, 0.2, 0.05]);
  groove(M, 37.4, 46.4, 1);
  groove(M, 47.8, 55.3, 1);
  M.push(['pad', 55.5, 5.1, [261.63, 329.63, 392, 493.88], 0.04], ['pad', 60.4, 4.6, [174.61, 220, 261.63, 329.63], 0.04]);
  [659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25]
    .forEach((f, i) => M.push(['bell', 55.9 + i * 0.5, f, 0.055]));
  return M;
})();

VIDEO({
  pillar: 'mind',
  handle: '@explanationbyme',
  voice: { pause: [0.2, 0.3, 0.2, 0.9, 0.9, 1.2, 0.6, 0.6, 0.9, 0.6, 0.8, 0.6, 1.0], firstWord: { 0: 0.30, 4: 0.05 } },   // Szene 5 = BAM!
  globalSfx: MUSIC_EVENTS,
  scenes: [
    { // 1 – You crawl into bed ... 11:47 PM
      dur: 6.0, capT: [0.15, 1.9, 4.3],
      cap: tr(["You crawl into bed...", "...after the longest day of your life.", "It's *11:47 PM.*"],
              ["Du kriechst ins Bett...", "...nach dem längsten Tag deines Lebens.", "Es ist *23:47 Uhr.*"]),
      sfx: [['boom', 0, 0.3], ['whoosh', 0, 0.25, 0.3], ['pop', 0.28, 0.3], ['vox', 1.0, 'sigh', 0.55], ['thud', 1.62, 0.3], ['whoosh', 1.8, 0.18, 0.5],
        ['whoosh', 2.7, 0.2, 0.35], ['ticktock', 2.9, 3.1, 0.07, 1.0], ['blip', 4.4, 0.05]],
      fx(lt) { return headline(lt, tr('HYPNIC JERK', 'EINSCHLAFZUCKUNG'), tr('EXPLAINED', 'ERKLÄRT'), P.color); },
      camera(lt) {
        if (lt < 2.4) { const k = ease.inOut(prog(lt, 0.9, 1.3)); return { x: lerp(680, 520, k), y: lerp(860, 880, k), z: lerp(1.55, 1.35, k) }; }
        const k = ease.inOut(prog(lt, 2.5, 1.3));
        return { x: lerp(520, 176, k), y: lerp(880, 905, k), z: lerp(1.35, 3.2, k) + 0.15 * prog(lt, 3.8, 2.2) };
      },
      draw(lt, t) {
        const fk = ease.inOut(prog(lt, 0.95, 0.75)), p = fk <= 0 ? EDGE : pose(EDGE, LIE, fk);
        const mood = lt < 0.9 ? 'tired' : lt < 2.2 ? 'sigh' : 'tired';
        const g = gusto({ ...p, y: p.y - Math.sin(Math.PI * fk) * 70 + (lt < 0.9 ? Math.sin(t * 2) * 3 : 0), mood, t,
          legL: 30 * Math.sin(Math.PI * fk), legR: 30 * Math.sin(Math.PI * fk), armL: 8, armR: 8, hat: 'nightcap' });
        return room(t, { lamp: 1, dark: 0.22, pull: ease.inOut(prog(lt, 1.8, 0.6)), clock: lt < 4.4 ? tr('11:46', '23:46') : tr('11:47', '23:47') }, g);
      },
    },
    { // 2 – Morgen Prüfung, Licht aus, Augen zu
      dur: 4.5, capT: [0.1, 1.55, 3.0],
      cap: tr(["Tomorrow is your *big exam.*", "You need this sleep...", "Your eyes finally close..."],
              ["Morgen ist deine *große Prüfung.*", "Du brauchst diesen Schlaf...", "Endlich fallen dir die Augen zu..."]),
      sfx: [['pop', 0.28], ['vox', 0.45, 'whimper', 0.45], ['whoosh', 1.5, 0.15, 0.4], ['click', 2.0, 0.35], ['vox', 2.5, 'yawn', 0.55], ['vox', 3.75, 'snore', 0.4]],
      camera(lt) { const k = ease.inOut(prog(lt, 0, 0.9)); return { x: lerp(176, 560, k), y: lerp(905, 880, k), z: lerp(3.35, 1.1, k) + 0.04 * lt / 4.5 }; },
      draw(lt, t) {
        const reach = ease.inOut(prog(lt, 1.5, 0.45)) - ease.inOut(prog(lt, 2.1, 0.4)), cord = lt > 1.92 && lt < 2.1 ? 16 : 0;
        const rest = [62, 306], target = gustoLocal(134, 884 + cord, LIE);
        const hand = reach > 0.01 ? [lerp(rest[0], target[0], reach), lerp(rest[1], target[1], reach)] : null;
        const mood = lt < 0.3 ? 'tired' : lt < 1.45 ? 'worried' : lt < 2.45 ? 'think' : lt < 3.5 ? 'yawn' : 'sleep';
        const g = gusto({ ...LIE, mood, t, handR: hand, armL: 0, armR: 0, legL: 0, legR: 0, hat: 'nightcap', look: mood === 'worried' ? [0.6, -0.6] : [0, 0] });
        const lampOn = lt < 2.0 ? 1 : 0, dark = lt < 2.0 ? 0.22 : lerp(0.22, 1, prog(lt, 2.0, 0.15));
        const bk = lt < 1.5 ? popIn(lt, 0.25, 0.45) : 1 - prog(lt, 1.5, 0.25);
        const bubble = thoughtCloud(790, 520, bk, examNote(790, 520, tr('FINAL EXAM', 'PRÜFUNG'), tr('8:00 AM', '8:00 UHR')) + txt(885, 425, '!', { size: 90, fill: '#E0303F', sw: 9, rot: 12 }),
          [[470, 745, 12], [530, 690, 18], [600, 640, 26]]);
        return room(t, { lamp: lampOn, dark, pull: 1, cord, top: bubble + (lt > 3.6 ? zzz(t) : '') }, g);
      },
    },
    { // 3a – Der Boden reißt auf
      dur: 2.2, capT: [0.1],
      cap: tr(["...and then the *floor disappears.*"], ["...und plötzlich ist der *Boden weg.*"]),
      shake: [[0.3, 1.9, 9]],
      sfx: [['crack', 0.3, 0.55], ['crack', 0.75, 0.4], ['crumble', 1.05, 1.1, 0.5], ['riser', 0.9, 1.3, 0.18]],
      camera(lt) { const k = ease.inOut(prog(lt, 0, 1.2)); return { x: 540, y: lerp(900, 1180, k), z: lerp(1.12, 1.05, k) }; },
      draw(lt, t) {
        const g = gusto({ ...LIE, mood: lt < 1.2 ? 'sleep' : 'shock', t, armL: 0, armR: 0, legL: 0, legR: 0, hat: 'nightcap' });
        return room(t, { lamp: 0, dark: 1, pull: 1, mid: floorCrack(lt) }, g);
      },
      fx(lt) { return letterbox(ease.inOut(prog(lt, 1.0, 1.0))); },
    },
    { // 3b – Freier Fall zwischen Hochhäusern
      dur: 4.3, trans: 'flash', transColor: '#05061A', capT: [0.1, 1.7, 2.8],
      cap: tr(["You're *falling.*", "Faster.", "And *FASTER!*"], ["Du *fällst.*", "Schneller.", "Und *SCHNELLER!*"]),
      sfx: [['wind', 0, 4.3, 0.25], ['vox', 0.3, 'scream', 0.6], ['riser', 2.9, 1.4, 0.22]],
      camera(lt) { return { x: 540, y: 900, z: 1 + 0.08 * lt / 4.3, r: 4 * Math.sin(lt * 2.4) }; },
      draw(lt, t) {
        const scroll = 700 * lt + 450 * lt * lt, ground = ease.in(prog(lt, 3.2, 1.1));
        return cityFall(t, scroll, ground) + gusto({ x: 540, y: 760 + Math.sin(lt * 6) * 12, s: 0.9, rot: 14 * Math.sin(lt * 4.2), mood: lt < 0.35 ? 'shock' : 'scream', t,
          armL: 150 + 25 * Math.sin(t * 15), armR: 150 + 25 * Math.sin(t * 15 + 1.7), legL: 32 * Math.sin(t * 11), legR: -32 * Math.sin(t * 11),
          hat: 'nightcap', hatLift: 30 + 14 * Math.sin(t * 9), hatRot: -16 + 8 * Math.sin(t * 7) });
      },
      fx(lt, t) { return windStreaks(t, 0.6 + 0.4 * lt / 4.3) + letterbox(1); },
    },
    { // 4 – BAM! Hochschrecken, Herzrasen
      dur: 4.0, trans: 'flash', transColor: '#fff', capT: [0, 0.9, 2.2],
      cap: tr(["*BAM!*", "You jolt awake.", "Your heart is *racing.*"], ["*BAM!*", "Du schreckst hoch.", "Dein Herz *rast.*"]),
      shake: [[0, 0.6, 26]],
      sfx: [['boom', 0, 0.5], ['vox', 0.05, 'gasp', 0.6], ...BEATS.map(b => ['heart', b, 0.6])],
      camera(lt) { return { x: 560, y: 830, z: 1.12 - 0.04 * lt / 4 }; },
      draw(lt, t) {
        let s = room(t, { lamp: 0, dark: 1, pull: 1 }, joltGusto(lt, t, { heart: lt > 0.55 ? 1 + 0.55 * beatPulse(lt) : 0 }));
        if (lt < 0.6) { const p = joltPose(lt); s += motionLines(p.x, p.y, 110, lt / 0.6); }
        return s;
      },
      fx(lt) {
        const kb = lt < 1.2 ? popIn(lt, 0, 0.3) : 1 - prog(lt, 1.2, 0.25);
        return redPulse(lt > 0.55 ? 0.5 * beatPulse(lt) : 0) + comicBurst(290, 520, 200, kb, 'BAM!') + letterbox(1 - ease.inOut(prog(lt, 0.5, 0.6)));
      },
    },
    { // 5 – Was war das? Name + Zoom in den Kopf
      dur: 4.5, capT: [0.15, 1.6],
      cap: tr(["What *was* that?!", "It has a name: the *hypnic jerk.*"], ["Was *war* das?!", "Das hat einen Namen: die *Einschlafzuckung.*"]),
      sfx: [['click', 0.25, 0.3], ['vox', 0.35, 'huh', 0.55], ['vox', 1.3, 'hm', 0.45], ['ding', 1.65], ['whoosh', 3.3, 0.35, 1.2], ['riser', 3.4, 1.1, 0.15]],
      camera(lt) {
        if (lt < 3.3) return { x: 560, y: 800, z: 1.08 + 0.03 * lt / 3.3 };
        const k = ease.in(prog(lt, 3.3, 1.2));
        return { x: lerp(560, SIT.x + 8, k), y: lerp(800, SIT.y - 60, k), z: lerp(1.11, 9, k) };
      },
      draw(lt, t) {
        const on = lt > 0.25, mood = lt < 0.3 ? 'worried' : lt < 1.25 ? 'huh' : 'think';
        const g = gusto({ ...SIT, mood, t, look: mood === 'huh' ? [Math.sin(lt * 6) * 0.9, -0.1] : [0.5, -0.5], armL: 20, armR: mood === 'think' ? 150 : 20, hat: 'nightcap', hatRot: -8 });
        return room(t, { lamp: on ? 1 : 0, dark: on ? 0.22 : 1, pull: 1 }, g);
      },
      fx(lt) {
        const k = lt < 3.1 ? popIn(lt, 1.6, 0.5) : 1 - prog(lt, 3.1, 0.25);
        return nameTag(540, 420, tr('IT HAS A NAME:', 'DAS NENNT MAN:'), tr('HYPNIC JERK', 'EINSCHLAFZUCKUNG'), k, P.color);
      },
    },
    { // 6 – Im Kopf: Muskeln entspannen sich
      dur: 5.5, trans: 'flash', transColor: '#fff', capT: [0.1, 1.9, 4.2],
      cap: tr(["Here's what happened *inside your head.*", "As you drift off, your *muscles relax*...", "...really fast."],
              ["Das passiert *in deinem Kopf:*", "Beim Einschlafen *entspannen sich deine Muskeln*...", "...und zwar blitzschnell."]),
      sfx: [['blip', 0.9], ['down', 1.9, 2.7], ['vox', 2.35, 'byawn', 0.4], ['blip', 4.8]],
      camera(lt) { const k = ease.out(prog(lt, 0, 1.0)); return { x: 540, y: lerp(900, 960, k), z: lerp(1.6, 1.0, k) + 0.03 * prog(lt, 1, 4.5) }; },
      draw(lt, t) {
        const v = lerp(0.92, 0.1, ease.inOut(prog(lt, 1.9, 2.7))) + 0.015 * Math.sin(t * 9), rot = 2.5 * Math.sin(t * 1.4);
        const cr = controlRoomFlat(t, { screen: gaugeScreen(v, t, lt), btnLabel: tr('JOLT', 'RUCK') }), yawn = lt > 2.3 && lt < 3.3;
        return cr.back + brainFlat({ x: 540, y: 965, mood: yawn ? 'yawn' : 'calm', t, look: [0, -0.75], rot, armL: yawn ? 150 : 24, armR: 24 }) + brainCap(rot) + cr.front + cr.button;
      },
    },
    { // 7 – Alarm: Gehirn verwechselt das mit einem Sturz
      dur: 5.0, capT: [0.1, 2.7],
      cap: tr(["One theory: your brain *misreads* that...", "...as *FALLING!*"], ["Eine Theorie: Dein Gehirn *verwechselt* das...", "...mit einem *STURZ!*"]),
      shake: [[0, 5.0, 5]],
      sfx: [['alarm', 0, 4.9], ['vox', 0.25, 'eek', 0.45]],
      draw(lt, t) {
        const cr = controlRoomFlat(t, { alarm: 1, screen: alarmScreen(t), btnLabel: tr('JOLT', 'RUCK') }), jit = Math.sin(t * 38) * 10;
        let s = cr.back + brainFlat({ x: 540, y: 965, mood: 'alarm', t, look: [0, -0.8], armL: 150 + jit, armR: 150 - jit, sweat: lt }) + brainCap(0, 40 + 10 * Math.sin(t * 20)) + cr.front + cr.button + cr.overlay;
        if (lt < 0.2) s += `<rect x="-100" y="-100" width="1280" height="2120" fill="#FF1E3C" opacity="${0.55 * (1 - lt / 0.2)}"/>`;
        return s;
      },
    },
    { // 8 – Notfallknopf: Ruck durch alle Muskeln
      dur: 5.5, capT: [0.1, 2.4],
      cap: tr(["So it slams the *emergency button*...", "...and jolts every muscle *awake!*"], ["Also haut es auf den *Notfallknopf*...", "...und reißt jeden Muskel *wach!*"]),
      shake: [[0.85, 0.6, 26]],
      sfx: [['whoosh', 0.5, 0.25, 0.3], ['clunk', 0.84], ['zap', 0.86], ['thud', 0.88, 0.45], ['vox', 1.0, 'gasp', 0.3], ['boing', 1.1, 0.2]],
      draw(lt, t) {
        const up = ease.out(prog(lt, 0.05, 0.6)), down = ease.in(prog(lt, 0.68, 0.17)), press = lt > 0.85 ? 1 - prog(lt, 2.6, 0.4) : 0;
        const hand = [lerp(lerp(205, 290, up), 320, down), lerp(lerp(60, -150, up), 20, down) + press * 13];
        const mood = lt < 0.85 ? 'determined' : lt < 1.9 ? 'alarm' : 'relieved';
        const cr = controlRoomFlat(t, { screen: lt < 0.85 ? readyScreen(t) : camFeed(t, lt - 0.85), press, alarm: lt < 0.85 ? 0.7 : 0, btnLabel: tr('JOLT', 'RUCK') });
        const bOpt = { x: 540, y: 965, mood, t, look: lt < 0.85 ? [0.7, 0.3] : [0, -0.7], armL: 25, handR: hand };
        let s = cr.back + brainFlat(bOpt) + brainCap(0) + cr.front + cr.button + brainFlat({ ...bOpt, only: 'armR' }) + cr.overlay;
        if (lt > 0.85 && lt < 1.45) s += bolt(860, 975, 640, 60, Math.floor(t * 20), 1 - prog(lt, 1.25, 0.2));
        if (lt > 0.85 && lt < 1.3) s += `<rect x="-100" y="-100" width="1280" height="2120" fill="#FFFDE8" opacity="${0.85 * (1 - prog(lt, 0.85, 0.45))}"/>`;
        return s;
      },
    },
    { // 9 – Du bist nicht allein: bis zu 70 %
      dur: 5.0, trans: 'iris', capT: [0.1, 1.6],
      cap: tr(["And you're *not alone:*", "up to *70%* of people get these jolts."], ["Und du bist *nicht allein:*", "Bis zu *70 %* aller Menschen kennen das."]),
      sfx: [['ticks', 0.3, 1.5], ['ding', 1.85], ...[0, 1, 2, 3, 4, 5, 6].map(i => ['pop', 1.9 + i * 0.13, 0.18]), ['vox', 2.55, 'ooh', 0.5]],
      draw(lt, t) {
        let s = `<rect x="-100" y="-100" width="1280" height="2120" fill="#4B3FA6"/><rect width="1080" height="1920" fill="url(#dots)" opacity="0.06"/>`;
        const cx = 540, cy = 640, r = 205, C = 2 * Math.PI * r, pct = 0.7 * ease.out(prog(lt, 0.3, 1.5));
        let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LN}" stroke-width="62"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#6A5FC4" stroke-width="50"/>`;
        if (pct > 0.005) g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${P.color}" stroke-width="50" stroke-linecap="round" stroke-dasharray="${C * pct} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="${r - 31}" fill="#3A2F8F" stroke="${LN}" stroke-width="6"/>`;
        g += txt(cx, cy - 82, tr('UP TO', 'BIS ZU'), { size: 40, fill: '#C9C2F2', sw: 0, ls: 4 });
        g += txt(cx, cy + 6, `${Math.round(pct * 100)}${tr('%', ' %')}`, { size: 140, fill: YELLOW, sw: 14 });
        g += txt(cx, cy + 98, tr('OF PEOPLE', 'ALLER MENSCHEN'), { size: 34, fill: '#C9C2F2', sw: 0, ls: 3 });
        s += scaleAt(cx, cy, popIn(lt, 0, 0.45), g);
        for (let i = 0; i < 10; i++) {
          const x = 300 + (i % 5) * 120, y = 1010 + Math.floor(i / 5) * 130, lit = i < 7 && lt > 1.9 + i * 0.13;
          const k = popIn(lt, 0.2 + i * 0.04, 0.35) * (lit ? 0.9 + 0.1 * popIn(lt, 1.9 + i * 0.13, 0.3) : 1), col = lit ? YELLOW : '#6A5FC4';
          if (i === 0) {
            s += scaleAt(x, y, k, `<circle cx="${x}" cy="${y - 4}" r="50" fill="${lit ? YELLOW : '#6A5FC4'}" stroke="${LN}" stroke-width="5"/>` + gusto({ x, y: y - 4, s: 0.27, body: false, mood: 'gusta', t }) + labelTag(x - 44, y - 118, tr('YOU', 'DU'), P.color, '#fff'));
          } else {
            s += scaleAt(x, y, k, `<circle cx="${x}" cy="${y - 36}" r="25" fill="${col}" stroke="${LN}" stroke-width="5"/>${fillP(`M ${x - 40} ${y + 44} Q ${x - 40} ${y} ${x} ${y} Q ${x + 40} ${y} ${x + 40} ${y + 44} Z`, col, 5)}`);
          }
        }
        s += txt(540, 1262, tr('Source: Sleep Foundation', 'Quelle: Sleep Foundation'), { size: 28, fill: '#C9C2F2', sw: 0, op: prog(lt, 0.6, 0.4) * 0.9 });
        s += gusto({ x: 135, y: 1105, s: 0.3, mood: lt > 2.5 && lt < 3.4 ? 'ooh' : 'gusta', t, armR: 160 + 10 * Math.sin(t * 8), armL: 20 });
        return s;
      },
    },
    { // 10 – Rückblende: dein Tag
      dur: 9.0, trans: 'iris', capT: [0.1, 1.5, 3.0, 4.5, 6.5],
      cap: tr(["Now think about *your day:*", "*Three coffees.*", "*Exam stress.*", "*Four hours* of sleep last night.", "All of that makes them *more likely.*"],
              ["Denk mal an *deinen Tag:*", "*Drei Kaffee.*", "*Prüfungsstress.*", "Letzte Nacht nur *vier Stunden* Schlaf.", "All das macht die Zuckungen *wahrscheinlicher.*"]),
      sfx: [['rewind', 0, 1.3, 0.28], ['whoosh', 1.45, 0.3, 0.4], ['slurp', 1.65, 0.35], ['vox', 1.95, 'mmm', 0.5], ['pop', 2.25],
        ['whoosh', 2.95, 0.3, 0.4], ['vox', 3.3, 'ugh', 0.5], ['ticks', 3.0, 1.4, 0.07, 0.12], ['whoosh', 4.45, 0.3, 0.4], ['vox', 4.9, 'yawn', 0.5],
        ['stamp', 6.6, 0.55], ['stamp', 6.9, 0.55], ['stamp', 7.2, 0.55]],
      draw(lt, t) {
        let s = `<rect x="-100" y="-100" width="1280" height="2120" fill="#E9D8B4"/><rect width="1080" height="1920" fill="url(#dots)" opacity="0.06"/>`;
        if (lt < 1.6) { const a = -lt * 14; s += `<g opacity="${1 - prog(lt, 1.2, 0.4)}">${analogClock(540, 780, 230, a / 12, a)}</g>`; }
        s += comicPanel('pc1', 60, 330, 960, 300, '#FFE8B0', popIn(lt, 1.45, 0.45), panelCoffee(lt, t), tr('CAFFEINE', 'KOFFEIN'));
        s += comicPanel('pc2', 60, 660, 960, 300, '#CDE7F0', popIn(lt, 2.95, 0.45), panelStress(lt, t), tr('STRESS', 'STRESS'));
        s += comicPanel('pc3', 60, 990, 960, 300, '#1E2152', popIn(lt, 4.45, 0.45), panelSleep(lt, t), tr('LITTLE SLEEP', 'WENIG SCHLAF'));
        return s + stampCheck(960, 480, prog(lt, 6.6, 0.15)) + stampCheck(960, 810, prog(lt, 6.9, 0.15)) + stampCheck(960, 1140, prog(lt, 7.2, 0.15));
      },
      fx(lt, t) { return vhsOverlay(t, 1 - prog(lt, 1.25, 0.3), tr('EARLIER TODAY', 'HEUTE FRÜHER')); },
    },
    { // 11 – Entwarnung: harmlos, Licht aus, schlafen
      dur: 6.0, trans: 'iris', capT: [0.1, 1.8, 3.8],
      cap: tr(["Good news: it's *harmless.*", "You take a deep breath...", "...and this time, you *sleep.*"],
              ["Die gute Nachricht: Es ist *harmlos.*", "Du atmest tief durch...", "...und diesmal *schläfst* du."]),
      sfx: [['vox', 1.8, 'phew', 0.5], ['whoosh', 2.45, 0.12, 0.4], ['click', 2.9, 0.3], ['thud', 3.6, 0.25], ['vox', 3.75, 'mmm', 0.5], ['vox', 5.0, 'snore', 0.35]],
      camera(lt) { return { x: 560, y: 860, z: 1.08 + 0.08 * lt / 6 }; },
      draw(lt, t) {
        const reach = ease.inOut(prog(lt, 2.45, 0.4)) - ease.inOut(prog(lt, 2.95, 0.35)), cord = lt > 2.85 && lt < 3.0 ? 16 : 0, lampOn = lt < 2.9;
        const lie = ease.inOut(prog(lt, 3.1, 0.6)), p = lie > 0 ? pose(SIT, LIE, lie) : SIT;
        const target = gustoLocal(134, 884 + cord, SIT), rest = limbEnd(-1, 20, 122, -62, 184);
        const hand = reach > 0.01 ? [lerp(rest[0], target[0], reach), lerp(rest[1], target[1], reach)] : null;
        const mood = lt < 1.75 ? 'worried' : lt < 2.4 ? 'sigh' : lt < 3.7 ? 'think' : lt < 4.6 ? 'content' : 'sleep';
        const g = gusto({ ...p, y: p.y - Math.sin(Math.PI * lie) * 40, mood, t, handL: hand, armL: 20, armR: 20, legL: 5, legR: 5, hat: 'nightcap' });
        return room(t, { lamp: lampOn ? 1 : 0, dark: lampOn ? 0.22 : lerp(0.22, 1, prog(lt, 2.9, 0.15)), pull: 1, cord, top: lt > 4.8 ? zzz(t) : '' }, g);
      },
    },
    { // 12 – Ganz kurzer Abo-Aufruf
      dur: 3.5, capT: [0.2],
      cap: tr(["*Follow* for more."], ["*Folgen* für mehr."]),
      sfx: [['pop', 0.2], ['pop', 0.55], ['vox', 0.6, 'snore', 0.3], ['click', 1.8], ['ding', 1.85], ['sparkle', 2.0]],
      camera(lt) { return { x: 560, y: 860, z: 1.16 + 0.03 * lt / 3.5 }; },
      draw(lt, t) { return room(t, { lamp: 0, dark: 1, pull: 1, top: zzz(t) }, gusto({ ...LIE, mood: 'sleep', t, armL: 0, armR: 0, legL: 0, legR: 0, hat: 'nightcap' })); },
      fx(lt) { return followCTA(lt, P.color, SPEC.handle, tr('FOLLOW', 'FOLGEN'), tr('FOLLOWING', 'GEFOLGT'), 1.8); },
    },
  ],
});
