// =====================================================================
//  "Chicken vs Burj Khalifa" – Story-Format (~66 s, EN + DE), Säule 2: SCIENCE & SPACE
//  Ego-Perspektive: Du BIST das Huhn, das vom Burj Khalifa geworfen wird. Gen-Z-Slang.
//  Reiner Cartoon (Abspann: "No real chickens were harmed").
//  Fakten:
//   - Aussichtsdeck Ebene 148: 555 m = 1.821 ft; Gesamthöhe 828 m (burjkhalifa.ae, Guinness World Records)
//   - Freiheitsstatue mit Sockel: 93 m (305 ft) -> 555 / 93 ≈ 6 (National Park Service)
//   - Augen seitlich am Kopf, Gesichtsfeld ~300°; Hühner sehen auch UV-Licht (Osorio, Vorobyev & Jones 1999)
//   - Kopfstabilisierung: Kopf bleibt ruhig, wenn sich der Körper bewegt ("Gimbal")
//   - Luftwiderstand wächst mit dem Tempo; Fallschirmspringer in Bauchlage ~120 mph / ~200 km/h
//   - Hühner können kurz fliegen; Brustmuskeln = helles Fleisch mit schnell zuckenden Fasern, ermüden schnell
//   - Dubai Fountain im Burj Lake (Fontänen bis ~150 m); Vögel sind Dinosaurier
// =====================================================================
const P = PILLARS.science;
const DUR = [6.0, 6.0, 5.0, 6.0, 6.0, 7.0, 6.0, 6.0, 6.0, 6.0, 6.0];
const ALT = [555, 520, 448, 392, 330, 268, 196, 160, 132, 100, 0];      // Höhe über Grund (m) an den Szenengrenzen
const altAt = (i, lt) => lerp(ALT[i], ALT[i + 1], clamp(lt / DUR[i]));
const nadir = a => { const k = Math.pow(clamp(1 - a / 555), 1.5); return [70 + 80 * k, 70 + 230 * k]; };
const altBox = (a, k = 1, warn = 0) => altHUD(tr(a * 3.281, a), k, warn, tr('FT', 'M'));
const spdBox = (mph, k = 1, col = '#fff') => speedHUD(tr(mph, mph * 1.609), k, 440, tr('MPH', 'KM/H'), col);
const source = (text, op = 1) => txt(540, 1262, text, { size: 26, fill: '#fff', stroke: LN, sw: 6, op });

// ---------- Ansichten ----------
function downView(t, a, o = {}) {
  const [px, py] = nadir(a);
  return dubaiDown(t, { H: Math.max(6, a), px, py, jets: o.jets || 0 }) + `<rect x="-700" y="-700" width="2480" height="3320" fill="#FF8A4C" opacity="0.10"/>`;
}
const fwdView = (t, a, o = {}) => dubaiForward(t, { ...o, hz: o.hz ?? 760, h: clamp((a - 25) / 530, 0.03, 1.1), sunX: o.sunX ?? 760 });
const MID = { hz: 700, clear: 450, lake: true }, LOW = { hz: 640, clear: 650, lake: true };   // Blick nach vorn in mittlerer / niedriger Höhe
// Kopf neigen: k = 0 -> Blick nach vorn, k = 1 -> Blick senkrecht nach unten (beide Bilder übereinander, wie ein Schwenk)
function pitchView(t, a, k, o = {}) {
  if (k <= 0) return fwdView(t, a, o);
  if (k >= 1) return downView(t, a, o);
  const off = k * 1920;
  return `<g transform="translate(0 ${-off})">${fwdView(t, a, o)}</g>` + downBelow(t, a, 1920 - off, o);
}
// Draufsicht unterhalb des Vorwärtsbilds (beschnitten, sonst überdeckt die große Karte den Himmel)
const downBelow = (t, a, y, o = {}) => `<defs><clipPath id="dvClip"><rect x="-1400" y="0" width="3880" height="3400"/></clipPath></defs>` +
  `<g transform="translate(0 ${y})"><g clip-path="url(#dvClip)">${downView(t, a, o)}</g></g>`;
function blurBand(k) {   // Bewegungsunschärfe beim Schwenk
  if (k <= 0.02 || k >= 0.98) return '';
  const a = Math.sin(Math.PI * k);
  let s = '';
  for (let i = 0; i < 16; i++) { const x = rnd(i + 40) * 1080; s += `<rect x="${x}" y="-50" width="${6 + rnd(i) * 10}" height="2020" fill="#fff" opacity="${0.25 * a}"/>`; }
  return s;
}

// ---------- Szene 1: Aussichtsdeck mit Glasgeländer und Spiegelbild ----------
function deckRail(t, mood, lift) {
  const y = 1010 + lift;
  let s = `<defs><clipPath id="glassClip"><rect x="-300" y="${y}" width="1680" height="1400"/></clipPath></defs>`;
  s += `<rect x="-300" y="${y}" width="1680" height="1400" fill="#BFE3F7" opacity="0.32"/>`;
  s += `<g clip-path="url(#glassClip)" opacity="0.45">${chickenToon({ x: 500, y: y + 250, s: 1.25, mood, t, look: [-0.3, 0], legs: false })}</g>`;
  s += `<path d="M -100 ${y + 380} L 200 ${y + 40} L 290 ${y + 40} L -10 ${y + 380} Z M 760 ${y + 420} L 1010 ${y + 60} L 1050 ${y + 60} L 800 ${y + 420} Z" fill="#fff" opacity="0.28"/>`;
  for (const x of [-30, 360, 720, 1110]) s += `<rect x="${x - 6}" y="${y}" width="12" height="1400" fill="${DBC.steel}" stroke="${LN}" stroke-width="4"/>`;
  return s + `<rect x="-300" y="${y - 26}" width="1680" height="30" rx="10" fill="${DBC.steel}" stroke="${LN}" stroke-width="6"/>`;
}

// ---------- Szene 2: Fallhöhe vs. Freiheitsstatuen, "cooked" ----------
function dropCard(lt, t, k) {
  const u = 520 / 555, base = 1150, deckY = base - 555 * u, sh = 93 * u;
  let in_ = `<rect x="150" y="560" width="780" height="640" fill="#CFE9FA"/><rect x="150" y="${base}" width="780" height="60" fill="${DBC.sand}"/>`;
  in_ += burjSide(330, base, 828 * u);
  const n = lt < 2.3 ? 0 : Math.min(6, 1 + Math.floor((lt - 2.3) / 0.3));
  for (let i = 0; i < n; i++) in_ += libertyStatue(700, base - i * sh, sh, 2.4);
  in_ += `<path d="M 170 ${deckY} H 910" stroke="#E0303F" stroke-width="6" stroke-dasharray="22 14"/>`;
  in_ += chickenToon({ x: 400, y: deckY - 40, s: 0.2, mood: 'shock', t, legs: true });
  in_ += pixelText(560, deckY - 40, tr('1,821 FT', '555 M'), { size: 34, fill: '#FFE16B', sw: 9, anchor: 'start' });
  if (n > 0) in_ += pixelText(850, base - n * sh + 30, `×${n}`, { size: 44, fill: '#fff', sw: 10 });
  return comicPanel('dropClip', 150, 560, 780, 640, '#CFE9FA', k, in_, tr('THE DROP', 'FALLHÖHE'));
}
function drumstick(x, y, s = 1, rot = -30) {
  const g = fillP('M -16 30 L 16 30 L 13 150 L -13 150 Z', '#FFF3DC', 6) + blob([[-20, 162, 20], [20, 162, 20]], '#FFF3DC', 6) +
    blob([[0, -40, 92], [-42, 12, 62], [42, 12, 62]], '#C8742B', 7) + `<ellipse cx="-34" cy="-66" rx="28" ry="15" fill="#E9A45C" opacity="0.85"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}
function cookedBanner(l, t) {
  let s = drumstick(540, 930, popIn(l, 0.1, 0.4) * 1.1, -25 + 6 * Math.sin(t * 3));
  for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; s += lineP(`M ${470 + i * 70} ${820 - ph * 120} q 20 -30 0 -60 q -20 -30 0 -60`, 9, '#fff').replace('<path', `<path opacity="${Math.sin(ph * Math.PI) * 0.8}"`); }
  return s + pixelBanner('COOKED', popIn(l, 0, 0.35), '#FF6B4A', 680, 92);
}

// ---------- Szene 3: Status – Magen schwebt, Herz rast ----------
const HB = (() => { const b = []; for (let x = 2.45, d = 0.32; x < 5.0; x += d, d = Math.max(0.1, d * 0.86)) b.push(x); return b; })();
function stomach(x, y, s = 1) {
  const g = lineP('M -38 -66 Q -46 -110 -26 -140', 30) + lineP('M -38 -66 Q -46 -110 -26 -140', 18, '#FF9DB5') +
    fillP('M -70 -10 C -82 -84 24 -104 62 -58 C 102 -18 70 44 20 34 C -8 28 -4 72 -40 72 C -76 72 -66 30 -70 -10 Z', '#FF9DB5', 7) +
    `<ellipse cx="-30" cy="-36" rx="22" ry="12" fill="#fff" opacity="0.6"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function statusPanel(lt, t, k) {
  if (k <= 0.001) return '';
  let s = `<rect x="150" y="590" width="780" height="560" rx="24" fill="#14163A" opacity="0.88"/><rect x="150" y="590" width="780" height="560" rx="24" fill="none" stroke="#fff" stroke-width="7"/>`;
  s += pixelText(540, 640, 'STATUS', { size: 30, fill: '#9FE6FF', sw: 8 });
  const bob = Math.sin(t * 3.2) * 16, k1 = popIn(lt, 0.3, 0.4);
  let row1 = stomach(310, 780 + bob, 0.95);
  for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; row1 += fillP(`M ${190 + i * 22} ${860 - ph * 140 - i * 30} l -16 22 h 32 Z`, '#9FE6FF', 4).replace('<path', `<path opacity="${Math.sin(ph * Math.PI)}"`); }
  row1 += pixelText(660, 760, '0 G', { size: 84, fill: '#FFE16B', sw: 12 }) + pixelText(660, 835, tr('FREE FALL', 'FREIER FALL'), { size: 26, sw: 7, fill: '#9FE6FF' });
  s += scaleAt(480, 790, k1, row1);
  if (lt > 2.4) {
    const k2 = popIn(lt, 2.4, 0.4);
    let pulse = 0; for (const b of HB) if (lt >= b) pulse = Math.max(pulse, Math.exp(-(lt - b) * 14));
    const heart = scaleAt(310, 1010, 1 + 0.2 * pulse, fillP(heartPath(310, 1010, 88), '#FF3B4E', 7) + `<ellipse cx="270" cy="975" rx="22" ry="13" fill="#fff" opacity="0.7"/>`);
    const tm = 9.8 + lt, str = `00:${tm.toFixed(2).padStart(5, '0')}`;
    s += scaleAt(480, 1010, k2, heart + pixelText(660, 965, 'SPEEDRUN', { size: 28, fill: '#9FE6FF', sw: 7 }) + pixelText(660, 1035, str, { size: 52, fill: '#2EE6A6', sw: 10 }) +
      pixelText(660, 1095, 'WR PACE', { size: 24, fill: '#2EE6A6', sw: 6, op: 0.55 + 0.45 * Math.sin(t * 9) }));
  }
  return scaleAt(540, 870, k, s);
}

// ---------- Szene 4: Sichtfeld + UV ----------
function fovPanel(lt, t, k) {
  if (k <= 0.001) return '';
  const deg = lerp(90, 300, ease.inOut(prog(lt, 1.9, 1.5))), cx = 540, cy = 930, R = 205;
  let s = `<rect x="150" y="590" width="780" height="580" rx="24" fill="#14163A" opacity="0.88"/><rect x="150" y="590" width="780" height="580" rx="24" fill="none" stroke="#fff" stroke-width="7"/>`;
  // Spiel-Einstellung "FOV"
  const kx = 250 + 580 * deg / 360;
  s += pixelText(540, 645, `FOV: ${Math.round(deg)}°`, { size: 36, fill: '#FFE16B', sw: 9 });
  s += `<rect x="250" y="680" width="580" height="16" rx="8" fill="#3A3A5E"/><rect x="250" y="680" width="${kx - 250}" height="16" rx="8" fill="#FFE16B"/><circle cx="${kx}" cy="688" r="18" fill="#fff" stroke="${LN}" stroke-width="5"/>`;
  // Kopf von oben mit Sichtkegel
  const pt = a => [cx + Math.cos(a * Math.PI / 180) * R, cy + 40 + Math.sin(a * Math.PI / 180) * R];
  const [x0, y0] = pt(-90 - deg / 2), [x1, y1] = pt(-90 + deg / 2);
  s += `<path d="M ${cx} ${cy + 40} L ${x0} ${y0} A ${R} ${R} 0 ${deg > 180 ? 1 : 0} 1 ${x1} ${y1} Z" fill="#FFE16B" opacity="0.5" stroke="#FFE16B" stroke-width="5"/>`;
  if (deg > 250) s += pixelText(cx, cy + 40 + R - 26, tr('BLIND SPOT', 'TOTER WINKEL'), { size: 20, fill: '#9FE6FF', sw: 6, op: prog(deg, 250, 40) });
  s += `<g transform="translate(${cx} ${cy + 40})">` + blob([[-18, -60, 16], [0, -66, 18], [18, -60, 16]], DBC.comb, 5) + `<circle r="66" fill="${DBC.feather}" stroke="${LN}" stroke-width="7"/>` +
    fillP('M -24 -54 L 0 -112 L 24 -54 Z', DBC.beak, 6) + `<circle cx="-60" cy="-4" r="15" fill="#fff" stroke="${LN}" stroke-width="5"/><circle cx="60" cy="-4" r="15" fill="#fff" stroke="${LN}" stroke-width="5"/>` +
    `<circle cx="-66" cy="-4" r="7" fill="${LN}"/><circle cx="66" cy="-4" r="7" fill="${LN}"/></g>`;
  return scaleAt(540, 880, k, s);
}
function uvWings(spread, k) {
  if (k <= 0.001) return '';
  const base = lerp(-42, 6, spread);
  let pat = `<g transform="rotate(${base}) scale(1.05)" opacity="${k}"><path d="${WING_LINES}" fill="none" stroke="#FF4FF0" stroke-width="14" stroke-linecap="round"/>`;
  [[110, -880], [150, -740], [180, -610], [200, -480], [120, -360], [70, -560], [60, -760]].forEach(([x, y], i) => { pat += `<circle cx="${x}" cy="${y}" r="${16 + (i % 3) * 5}" fill="#5CFFF0"/>`; });
  pat += '</g>';
  return `<g transform="translate(-70 1720)">${pat}</g><g transform="translate(1150 1720) scale(-1 1)">${pat}</g>`;
}

// ---------- Szene 5: Gimbal ----------
function gimbalPanel(lt, t, k) {
  if (k <= 0.001) return '';
  const spin = lt * 260, sc = 1.1, pv = [540, 880];
  let in_ = `<rect x="190" y="580" width="700" height="600" fill="#1B1F4A"/><rect x="190" y="580" width="700" height="600" fill="url(#grid)" opacity="0.6"/>`;
  in_ += chickenToon({ x: pv[0] - 44 * sc, y: pv[1] + 6 * sc, s: sc, bodyRot: spin, mood: lt > 3.8 ? 'cool' : 'calm', t, look: [1, 0] });
  const hy = pv[1] - 64 * sc;
  in_ += `<path d="M 210 ${hy} H 870" stroke="#2EE6A6" stroke-width="5" stroke-dasharray="18 12"/>`;
  in_ += labelTag(640, hy - 120, tr('LOCKED', 'FIXIERT'), '#2EE6A6', LN);
  if (lt > 3.8) in_ += `<circle cx="640" cy="1140" r="14" fill="#FF2E4D" opacity="${Math.sin(t * 6) > 0 ? 1 : 0.25}"/>` + pixelText(665, 1142, 'REC', { size: 24, anchor: 'start', sw: 6 }) +
    pixelText(220, 1142, tr('STABILIZED', 'STABILISIERT'), { size: 22, anchor: 'start', sw: 6, fill: '#2EE6A6' });
  return comicPanel('gimbalClip', 190, 580, 700, 600, '#1B1F4A', k, in_, 'HEAD CAM');
}
// ---------- Szene 6: Kräfte ----------
function forcePanel(lt, t, k) {
  if (k <= 0.001) return '';
  const drag = lerp(25, 150, ease.out(prog(lt, 0.2, 1.6))), sc = 0.7, cx = 546, cy = 895;
  let in_ = `<rect x="190" y="580" width="700" height="600" fill="#CFE9FA"/>`;
  for (let i = 0; i < 7; i++) in_ += lineP(`M ${240 + i * 95} ${wrap(620 + rnd(i) * 500 - t * 900, 600, -580)} v 110`, 6, '#fff');
  in_ += chickenToon({ x: cx + 10, y: cy - 49, s: sc, mood: 'scream', t, wing: 0.2, flap: 0.4 });
  in_ += forceArrows(cx, cy, 150, drag, 1);
  in_ += pixelText(cx + 60, cy + 175, tr('GRAVITY', 'SCHWERKRAFT'), { size: 24, anchor: 'start', sw: 7, fill: '#FFD23F' });
  in_ += pixelText(cx + 60, cy - 160, tr('AIR', 'LUFT'), { size: 24, anchor: 'start', sw: 7, fill: '#79B9EA' });
  return comicPanel('forceClip', 190, 580, 700, 600, '#CFE9FA', k, in_, tr('PHYSICS', 'PHYSIK'));
}

// ---------- Szene 7: Fallschirm-Flügel, Federn ----------
function feathers(t, k = 1) {
  let s = '';
  for (let i = 0; i < 7; i++) {
    const x = 160 + rnd(i + 70) * 760 + 40 * Math.sin(t * 1.5 + i), y = wrap(1900 - rnd(i + 80) * 1900 - t * (180 + rnd(i) * 120), 2100, 100), r = -40 + 80 * Math.sin(t * 2 + i);
    s += `<g transform="translate(${x} ${y}) rotate(${r})" opacity="${k}">` + fillP('M 0 -46 C 26 -30 22 30 0 46 C -22 30 -26 -30 0 -46 Z', DBC.feather, 5) + lineP('M 0 -40 V 56', 4, '#BFB29C') + '</g>';
  }
  return s;
}
function parachuteIcon(x, y, k) {
  if (k <= 0.001) return '';
  const g = fillP('M -150 0 Q -150 -150 0 -150 Q 150 -150 150 0 Q 112 -26 75 0 Q 38 -26 0 0 Q -38 -26 -75 0 Q -112 -26 -150 0 Z', '#FF6B4A', 7) +
    lineP('M -75 0 Q -75 -100 0 -150 M 75 0 Q 75 -100 0 -150', 5, '#C84A2C') + lineP('M -150 0 L -20 140 M -75 0 L -10 140 M 75 0 L 10 140 M 150 0 L 20 140', 4) +
    chickenToon({ x: 0, y: 160, s: 0.32, mood: 'cool', wing: 1 });
  return scaleAt(x, y, k, `<g transform="translate(${x} ${y})">${g}</g>`);
}

// ---------- Szene 9: Röntgenbild Flugmuskel ----------
function xrayPanel(lt, t, k) {
  if (k <= 0.001) return '';
  const sc = 1.25, ox = 520, oy = 840, tired = prog(lt, 3.7, 0.6);
  let in_ = `<rect x="190" y="580" width="700" height="600" fill="#0E2A3D"/><rect x="190" y="580" width="700" height="600" fill="url(#grid)" opacity="0.35"/>`;
  in_ += `<g opacity="0.35">${chickenToon({ x: ox, y: oy, s: sc, mood: 'calm', t, wing: 0.5, flap: 0.6 * (1 - tired) })}</g>`;
  // Skelett (vereinfacht)
  const S = (x, y) => [ox + x * sc, oy + y * sc];
  const [ax, ay] = S(-110, 40), [bx, by] = S(60, 40), [kx, ky] = S(40, 120);
  in_ += lineP(`M ${ax} ${ay} Q ${S(-20, 0).join(' ')} ${bx} ${by}`, 8, '#9FE6FF') + lineP(`M ${S(-40, 150).join(' ')} L ${S(-34, 210).join(' ')} M ${S(20, 150).join(' ')} L ${S(26, 210).join(' ')}`, 7, '#9FE6FF');
  in_ += lineP(`M ${S(-20, 40).join(' ')} Q ${S(30, 130).join(' ')} ${kx} ${ky}`, 7, '#9FE6FF');
  // Brustmuskel (helles Fleisch)
  const glow = (1 - tired) * (0.75 + 0.25 * Math.sin(t * 10));
  in_ += `<ellipse cx="${S(48, 82)[0]}" cy="${S(48, 82)[1]}" rx="${78 * sc}" ry="${58 * sc}" fill="${tired > 0.5 ? '#8A8F9E' : '#FFE3EA'}" stroke="${LN}" stroke-width="6" opacity="${0.55 + 0.45 * glow}" transform="rotate(-18 ${S(48, 82).join(' ')})"/>`;
  in_ += labelTag(560, 1080, tr('WHITE MEAT', 'HELLES FLEISCH'), '#FFE3EA', LN);
  if (lt > 2.1 && tired < 0.5) {
    const kb = popIn(lt, 2.1, 0.3) * (1 - tired * 2);
    in_ += bolt(690, 700, 800, 860, Math.floor(t * 12), kb * 0.9) + bolt(300, 760, 380, 900, Math.floor(t * 12) + 5, kb * 0.9);
    in_ += pixelText(720, 650, 'FAST-TWITCH', { size: 24, sw: 7, fill: '#FFE34D', op: kb });
  }
  if (tired > 0) in_ += pixelText(540, 640, tr('0% ENERGY', '0% ENERGIE'), { size: 30, sw: 8, fill: '#FF6B6B', op: tired });
  return comicPanel('xrayClip', 190, 580, 700, 600, '#0E2A3D', k, in_, tr('X-RAY', 'RÖNTGEN'));
}

// ---------- Szene 10/11: Brunnen, See, Abspann ----------
function duskSky(t, y1 = 1200, night = 0) {
  const C = night ? ['#141640', '#1D1F55', '#2B2668', '#3D2D78', '#56347F', '#6E3B82'] : ['#3A3482', '#5A4295', '#86509C', '#B95C96', '#E46E86', '#FF8F7C'];
  let s = '', bh = (y1 + 400) / C.length;
  C.forEach((c, i) => { s += `<rect x="-700" y="${-400 + i * bh}" width="2480" height="${bh + 2}" fill="${c}"/>`; });
  for (let i = 0; i < 40; i++) s += `<circle cx="${-300 + rnd(i + 7) * 1680}" cy="${-300 + rnd(i + 70) * (y1 * 0.55)}" r="${1.5 + rnd(i) * 2.5}" fill="#FFF6D0" opacity="${(0.3 + 0.4 * night) * (0.6 + 0.4 * Math.sin(t * 2 + i))}"/>`;
  // Skyline-Silhouette hinter dem See
  for (let i = 0; i < 22; i++) { const x = -200 + i * 70, h = 60 + rnd(i + 200) * 220; s += `<rect x="${x}" y="${y1 - h}" width="62" height="${h + 10}" fill="${night ? '#24264F' : '#5B3F7E'}"/>`; }
  return s;
}
const JETS_X = [120, 205, 290, 375, 460, 620, 705, 790, 875, 960];
function wideFountain(lt, t) {
  const k = ease.inOut(prog(lt, 1.4, 2.0));
  let s = duskSky(t, 1150) + burjSide(800, 1150, 1330, { lit: 0.7 }) + lakeLevel(t, 1150);
  s += fountainJets(t, JETS_X, 1160, 420, 0.4 + 0.6 * prog(lt, 1.4, 1.2));
  const cx = lerp(170, 540, k), cy = lerp(420, 1110, ease.in(k) * 0.4 + k * 0.6);
  for (let i = 1; i < 8; i++) { const kk = clamp(k - i * 0.05); if (kk > 0) s += `<circle cx="${lerp(170, 540, kk)}" cy="${lerp(420, 1110, ease.in(kk) * 0.4 + kk * 0.6)}" r="6" fill="#fff" opacity="${0.8 - i * 0.09}"/>`; }
  if (lt < 3.4) s += chickenToon({ x: cx, y: cy, s: 0.3, mood: 'shock', t, wing: 1, flap: 0.3, rot: 18, legs: false });
  if (lt >= 3.4) {   // Platsch
    const sk = prog(lt, 3.4, 0.5);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + 0.8 * i / 8); s += `<circle cx="${540 + Math.cos(a) * 140 * sk}" cy="${1140 - Math.sin(a) * 260 * sk + 120 * sk * sk}" r="${26 * (1 - sk * 0.6)}" fill="#fff" stroke="${DBC.lakeLight}" stroke-width="4"/>`; }
    s += `<ellipse cx="540" cy="1160" rx="${60 + 200 * sk}" ry="${16 + 40 * sk}" fill="none" stroke="#fff" stroke-width="${10 * (1 - sk) + 2}"/>`;
  }
  return s;
}
function lakePOV(lt, t) {
  let s = duskSky(t, 1060, 0.4) + burjSide(800, 1060, 1500, { lit: 1 }) + lakeLevel(t, 1060, 1.3);
  s += fountainJets(t, [60, 230, 860, 1020], 1070, 760, 1) + fountainJets(t, [380, 700], 1066, 420, 0.8);
  for (let i = 0; i < 18; i++) s += `<circle cx="${rnd(i + 600) * 1080}" cy="${wrap(rnd(i + 620) * 900 + t * 120, 900, -300)}" r="${4 + rnd(i) * 6}" fill="#fff" opacity="0.6"/>`;
  return s;
}
function waterLine(t) {
  let s = `<rect x="-20" y="1770" width="1120" height="170" fill="${DBC.lake}" opacity="0.8"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${wrap(i * 160 + t * 50, 1280, 100)}" y="${1790 + (i % 3) * 36}" width="110" height="7" rx="3" fill="${DBC.lakeLight}"/>`;
  return s;
}
// Silhouetten-Filter für das Dino-Spiegelbild
const WL = 900;   // Wasserlinie im Abspann
const SIL = `<defs><filter id="silF"><feColorMatrix type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.12  0 0 0 0 0.30  0 0 0 0.7 0"/></filter>` +
  `<clipPath id="lakeClip"><rect x="-100" y="${WL + 4}" width="1280" height="1000"/></clipPath></defs>`;
function finale(lt, t) {
  let s = SIL + duskSky(t, WL, 1) + burjSide(830, WL, 1180, { lit: 1 }) + lakeLevel(t, WL, 1.1);
  s += fountainJets(t, [90, 200, 880, 990], WL + 6, 280, 0.7);
  // Spiegelbild im Wasser: erst Huhn, dann T-Rex
  const morph = ease.inOut(prog(lt, 1.8, 0.6)), bob = 8 * Math.sin(t * 2.2), cy = WL - 80 + bob;
  let refl = '';
  if (morph < 1) refl += `<g opacity="${0.6 * (1 - morph)}" filter="url(#silF)" transform="translate(0 ${2 * WL + 8}) scale(1 -1)">${chickenToon({ x: 525, y: cy, s: 0.85, t, legs: false })}</g>`;
  if (morph > 0) { const m = 0.95 * (0.85 + 0.15 * morph); refl += `<g opacity="${0.92 * morph}" filter="url(#silF)" transform="translate(470 ${WL + 8}) scale(${m} ${-m})">${trex({ x: 0, y: -150, s: 0.55, flip: true, t, eye: 'happy', jaw: 10, armWave: 15 * Math.sin(t * 6) })}</g>`; }
  s += `<g clip-path="url(#lakeClip)">${refl}</g>`;
  // Huhn schwimmt im See, nass, mit Sonnenbrille
  s += chickenToon({ x: 525, y: cy, s: 0.85, mood: lt > 0.6 ? 'cool' : 'happy', t, wet: 1, legs: false, wing: 0.15 * Math.sin(t * 3) + 0.1 });
  s += `<rect x="300" y="${WL + 4}" width="460" height="100" fill="${DBC.lake}" opacity="0.6"/>`;
  s += `<ellipse cx="510" cy="${WL + 8}" rx="${190 + 10 * Math.sin(t * 3)}" ry="20" fill="none" stroke="#fff" stroke-width="5" opacity="0.7"/>`;
  // Gusto filmt vom Ufer
  s += `<path d="M -100 ${WL + 70} H 300 L 250 1960 H -100 Z" fill="#CDBFA8" stroke="${LN}" stroke-width="6"/><path d="M -100 ${WL + 40} H 318 L 300 ${WL + 70} H -100 Z" fill="#EFE6D8" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) s += lineP(`M -100 ${WL + 130 + i * 90} H ${300 - (i + 1) * 9}`, 4, '#B3A48B');
  s += gusto({ x: 140, y: WL - 50, s: 0.42, mood: lt < 1.9 ? 'gusta' : lt < 2.9 ? 'shock' : 'gusta', t, armR: 150, handR: [130, 30], armL: 20, look: [1, 0],
    prop: `<g transform="rotate(-10 140 -10)">${phoneProp(140, -10, 1.0, 1)}</g>` });
  if (lt > 1.0 && lt < 1.12) s += `<circle cx="${140 + 140 * 0.42}" cy="${WL - 54}" r="120" fill="#fff" opacity="0.8"/>`;
  return s;
}

// ---------- Musik: D-Hijaz, Darbuka (Maqsum), Oud ----------
const NT = { D2: 73.42, Eb2: 77.78, D3: 146.83, Eb3: 155.56, Fs3: 185, G3: 196, A3: 220, Bb3: 233.08, D4: 293.66, Eb4: 311.13, Fs4: 369.99, G4: 392, A4: 440, Bb4: 466.16, C5: 523.25, D5: 587.33, Eb5: 622.25, Fs5: 739.99 };
const RIFF_A = ['D4', 'Eb4', 'Fs4', 'G4', 'A4', 0, 'G4', 'Fs4', 'Eb4', 0, 'D4', 0, 'Fs4', 'Eb4', 'D4', 0];
const RIFF_B = ['A4', 'Bb4', 'A4', 'G4', 'Fs4', 0, 'G4', 'A4', 'G4', 'Fs4', 'Eb4', 0, 'D4', 0, 0, 0];
function darbuka(M, t0, t1, vol = 1, busy = 0) {
  const e = 0.25;
  for (let x = t0, i = 0; x < t1 - 0.05; x += e, i++) {
    const st = i % 8;
    if (st === 0 || st === 4) M.push(['doum', x, 0.12 * vol]);
    if (st === 1 || st === 3 || st === 6) M.push(['tek', x, 0.05 * vol]);
    if (busy && (st === 2 || st === 5 || st === 7)) M.push(['tek', x, 0.026 * vol]);
    if (busy > 1 && st % 2 === 1) M.push(['tek', x + e / 2, 0.018 * vol]);
  }
}
function hijazBass(M, t0, t1, vol = 1) {
  for (let x = t0, b = 0; x < t1 - 0.1; x += 1.0, b++) {
    const f = [NT.D2, NT.D2, NT.Eb2, NT.D2][b % 4];
    M.push(['bass', x, f, 0.45, 0.06 * vol], ['bass', x + 0.75, f, 0.2, 0.035 * vol]);
  }
}
function oudRiff(M, t0, t1, vol = 1) {
  for (let x = t0, i = 0; x < t1 - 0.1; x += 0.25, i++) { const R = Math.floor(i / 16) % 2 ? RIFF_B : RIFF_A, n = R[i % 16]; if (n) M.push(['oud', x, NT[n], 0.055 * vol]); }
}
function groove(M, t0, t1, vol = 1, busy = 1, riff = true) {
  if (t1 - t0 < 0.3) return;
  darbuka(M, t0, t1, vol, busy); hijazBass(M, t0, t1, vol);
  if (riff) oudRiff(M, t0, t1, vol * 0.8);
  M.push(['drone', t0, t1 - t0, NT.D2, 0.025 * vol]);
}
function calm(M, t0, t1, vol = 1) {
  const half = (t1 - t0) / 2;
  M.push(['pad', t0, half + 0.6, [NT.D3, NT.Fs3, NT.A3, NT.D4], 0.04 * vol], ['pad', t0 + half, half, [NT.Eb3, NT.G3, NT.Bb3, NT.D4], 0.04 * vol]);
  [NT.A4, NT.D5, NT.Fs5, NT.Eb5, NT.D5, NT.A4].forEach((f, i) => { const x = t0 + 0.3 + i * (t1 - t0 - 0.6) / 6; M.push(['bell', x, f, 0.04 * vol]); });
  darbuka(M, t0, t1, 0.45 * vol, 0);
}
// at(szene, sekunde) = Zeitpunkt im fertigen Video (Szenenlängen passen sich der Erzählerstimme an, das Tempo bleibt)
function musicEvents(at) {
  const M = [['drone', 0, at(0, 2.3), NT.D2, 0.05], ['drone', 0, at(0, 2.3), NT.A3 / 2, 0.025], ['riser', at(0, 0.9), at(0, 2.2) - at(0, 0.9), 0.14]];
  ['D4', 'Eb4', 'Fs4', 'G4', 'A4', 'Bb4', 'A4'].forEach((n, i) => M.push(['oud', at(0, 0.15 + i * 0.27), NT[n], 0.06]));
  groove(M, at(0, 2.45), at(3), 1, 1);
  calm(M, at(3), at(4));
  groove(M, at(4), at(5), 1, 1);
  groove(M, at(5), at(6), 1, 2);
  calm(M, at(6), at(7), 0.9);
  groove(M, at(7), at(8), 1.05, 2);
  M.push(['drone', at(8), at(9) - at(8), NT.D2, 0.04], ['pad', at(8), at(9) - at(8), [NT.D3, NT.A3, NT.Eb4], 0.03]);
  for (let x = at(8), i = 0; x < at(9) - 0.2; x += 1.0, i++) M.push(['doum', x, 0.1 * (1 - i / 8)]);
  groove(M, at(9), at(9, 3.3), 0.8, 1, false);
  M.push(['riser', at(9, 1.6), at(9, 3.4) - at(9, 1.6), 0.15]);
  M.push(['pad', at(9, 4.15), at(10) - at(9, 4.15) + 1.5, [NT.D3, NT.Fs3, NT.A3, NT.D4], 0.045]);
  [NT.D5, NT.Fs5, NT.A4 * 2, NT.Fs5, NT.D5].forEach((f, i) => M.push(['bell', at(9, 4.2) + i * 0.22, f, 0.05]));
  groove(M, at(10), at(10, 5.9), 0.85, 1);
  return M;
}

VIDEO({
  pillar: 'science',
  handle: '@explanationbyme',
  mix: { sfx: 0.75, vox: 0.8, music: 1.2, master: 0.95 },
  music: musicEvents,
  // Erzählerstimme (align_voice.py): Zusatzpause nach jeder Szene (Gewicht) und Abstand Szenenstart -> erstes Wort
  voice: { pause: [0.5, 0.4, 0.5, 0.5, 0.6, 0.5, 0.5, 0.5, 0.6, 0.7, 0.6], firstWord: { 0: 0.3 } },
  scenes: [
    { // 1 – HOOK: Du bist ein Huhn ... und wirst vom höchsten Gebäude geyeetet
      dur: DUR[0], capT: [0.15, 1.7, 3.6],
      cap: tr(["You're a *chicken.*", "And somebody just *yeeted* you...", "...off the *tallest building* on Earth."],
              ["Du bist ein *Huhn.*", "Und jemand hat dich gerade *geyeetet*...", "...vom *höchsten Gebäude* der Welt."]),
      shake: [[2.2, 0.45, 20], [2.95, 0.4, 10]],
      sfx: [['wind', 0, 2.3, 0.06], ['vox', 0.55, 'cluck', 0.5], ['vox', 0.82, 'cluck', 0.45], ['vox', 1.85, 'bok', 0.5], ['whoosh', 1.85, 0.3, 0.4],
        ['boom', 2.2, 0.55], ['vox', 2.22, 'bawk', 0.65], ['whoosh', 2.25, 0.45, 0.7], ['gust', 2.4, 3.6, 0.3], ['vox', 3.1, 'squawk', 0.45], ['pop', 3.62, 0.25]],
      camera(lt) {
        const sp = ease.inOut(prog(lt, 2.2, 0.8));
        return { x: 540, y: 960, z: lt < 2.2 ? 1.02 + 0.01 * lt : 1.14 - 0.06 * prog(lt, 3.0, 3), r: -360 * sp };
      },
      draw(lt, t) {
        const a = lt < 2.2 ? 555 : lerp(555, ALT[1], ease.in(prog(lt, 2.2, 3.8))), pitch = ease.inOut(prog(lt, 2.25, 0.7));
        if (pitch >= 1) return downView(t, a);
        const lift = ease.out(prog(lt, 1.85, 0.35)), off = pitch * 1920, sway = lt < 1.85 ? Math.sin(t * 1.6) * 6 : 0;
        let s = `<g transform="translate(0 ${sway - off - lift * 90})">${fwdView(t, 555)}${deckRail(t, lt < 1.7 ? 'calm' : 'shock', lift * 520)}</g>`;
        if (pitch > 0) s += downBelow(t, a, 1920 - off);
        return s + blurBand(pitch);
      },
      fx(lt, t) {
        const a = lt < 2.2 ? 555 : lerp(555, ALT[1], ease.in(prog(lt, 2.2, 3.8)));
        let s = (lt > 2.9 ? windStreaks(t, 1) : '') + chickenPOV(t, { flail: prog(lt, 2.2, 0.2), open: lt > 2.2 && lt < 4.4 ? 1 : 0, spread: lt > 2.2 ? 0.12 : 0 });
        s += comicBurst(720, 900, 175, popIn(lt, 2.22, 0.3) * (1 - prog(lt, 2.85, 0.2)), 'YEET!', -10);
        if (lt > 3.05) s += altBox(a, popIn(lt, 3.05, 0.3));
        if (lt > 3.6) s += scaleAt(250, 466, popIn(lt, 3.6, 0.35), labelTag(70, 440, tr('BURJ KHALIFA · 2,717 FT', 'BURJ KHALIFA · 828 M'), LN, '#FFE16B'));
        return s + headline(lt, tr('CHICKEN VS BURJ KHALIFA', 'HUHN VS BURJ KHALIFA'), tr('EXPLAINED', 'ERKLÄRT'), P.color);
      },
    },
    { // 2 – Fallhöhe: 555 m = 6 Freiheitsstatuen. Du bist cooked.
      dur: DUR[1], capT: [0.1, 2.3, 4.6],
      cap: tr(["The drop? *1,800 feet.*", "That's *six Statues of Liberty,* stacked.", "You're *cooked.*"],
              ["Die Fallhöhe? *555 Meter.*", "Das sind *sechs Freiheitsstatuen* übereinander.", "Du bist *cooked.*"]),
      sfx: [['wind', 0, 6, 0.12], ['whoosh', 0.12, 0.3, 0.4], ['ding', 0.9, 0.12], ...[0, 1, 2, 3, 4, 5].map(i => ['pop', 2.32 + i * 0.3, 0.2 + i * 0.02]),
        ['ding', 4.15, 0.14, 1567.98], ['whoosh', 4.45, 0.3, 0.35], ['stamp', 4.65, 0.45], ['vox', 4.75, 'squawk', 0.4], ['sizzle', 4.9, 1.1, 0.08]],
      camera(lt) { return { x: 540, y: 960, z: 1.08, r: 3 * Math.sin(lt * 1.3) }; },
      draw(lt, t) { return downView(t, altAt(1, lt)); },
      fx(lt, t) {
        let s = windStreaks(t, 0.8) + chickenPOV(t, { flail: 0.8, open: lt > 4.6 ? 1 : 0, spread: 0.12 }) + altBox(altAt(1, lt));
        s += dropCard(lt, t, popIn(lt, 0.12, 0.4) * (1 - ease.in(prog(lt, 4.4, 0.3))));
        if (lt > 4.6) s += cookedBanner(lt - 4.6, t);
        return s;
      },
    },
    { // 3 – Freier Fall: Magen schwebt, Herz im Speedrun
      dur: DUR[2], capT: [0.2, 2.4],
      cap: tr(["Your *stomach floats:* free fall.", "And your heart? *Speedrunning.*"],
              ["Dein *Magen schwebt:* freier Fall.", "Und dein Herz? *Speedrun.*"]),
      shake: [[2.4, 2.6, 5]],
      sfx: [['wind', 0, 5, 0.12], ['whoosh', 0.25, 0.3, 0.4], ['sparkle', 0.35, 0.15], ['boing', 0.9, 0.15], ['vox', 1.4, 'bok', 0.4],
        ...HB.map(b => ['heart', b, 0.5]), ['ticks', 2.6, 2.3, 0.05], ['vox', 3.4, 'squawk', 0.3]],
      camera(lt) { return { x: 540 + 10 * Math.sin(lt * 3), y: 960, z: 1.08, r: 4 * Math.sin(lt * 1.7) }; },
      draw(lt, t) { return downView(t, altAt(2, lt)); },
      fx(lt, t) {
        return windStreaks(t, 0.8) + chickenPOV(t, { flail: 0.7, open: lt > 2.4 ? 1 : 0, spread: 0.12 }) + redPulse(lt > 2.4 ? 0.25 + 0.25 * Math.sin(t * 14) : 0) +
          altBox(altAt(2, lt)) + statusPanel(lt, t, popIn(lt, 0.15, 0.4) * (1 - ease.in(prog(lt, 4.75, 0.25))));
      },
    },
    { // 4 – Aussicht: Augen an der Seite (fast 300°) + UV
      dur: DUR[3], capT: [0.1, 1.6, 4.4],
      cap: tr(["Lowkey, the *view* is insane.", "Eyes on the sides of your head: almost *300 degrees.*", "Plus *ultraviolet.*"],
              ["Lowkey, die *Aussicht* ist krass.", "Augen an der Seite: fast *300 Grad* Sicht.", "Plus *UV-Licht.*"]),
      sfx: [['whoosh', 0, 0.45, 0.6], ['wind', 0, 6, 0.06], ['sparkle', 0.55, 0.2], ['vox', 0.95, 'bok', 0.45], ['pop', 1.65, 0.3], ['ticks', 1.9, 1.5, 0.06], ['ding', 3.45, 0.14],
        ['zap', 4.45, 0.25], ['sparkle', 4.6, 0.2], ['vox', 5.0, 'cluck', 0.4]],
      camera(lt, t) { return { x: 540, y: 960 + 6 * Math.sin(t * 1.4), z: 1.03 }; },
      draw(lt, t) { return pitchView(t, altAt(3, lt), 1 - ease.out(prog(lt, 0, 0.55)), MID); },
      fx(lt, t) {
        const uv = prog(lt, 4.4, 0.2), sp = 0.35;
        let s = blurBand(1 - ease.out(prog(lt, 0, 0.55)));
        if (uv > 0) s += `<rect width="1080" height="1920" fill="#6A1BFF" opacity="${0.34 * uv}"/>`;
        s += chickenPOV(t, { spread: sp }) + uvWings(sp, uv) + altBox(altAt(3, lt));
        if (lt < 1.6) s += sparkle(300, 640, 30 * popIn(lt, 0.5, 0.4), '#FFE16B') + sparkle(820, 720, 24 * popIn(lt, 0.7, 0.4), '#FFE16B');
        s += fovPanel(lt, t, popIn(lt, 1.6, 0.4) * (1 - ease.in(prog(lt, 4.2, 0.25))));
        if (lt > 4.4) s += pixelBanner(tr('UV MODE: ON', 'UV-MODUS: AN'), popIn(lt, 4.45, 0.35), '#F08CFF', 700, 54) + source('Osorio et al., 1999', 0.9);
        return s;
      },
    },
    { // 5 – Gimbal: Körper dreht sich, Kopf bleibt stabil
      dur: DUR[4], capT: [0.1, 1.5, 3.8],
      cap: tr(["Your body is *spinning*...", "...but your head stays *locked in place.*", "Built-in *gimbal.* No cap."],
              ["Dein Körper *dreht sich*...", "...aber dein Kopf bleibt *komplett ruhig.*", "Eingebauter *Gimbal.* No cap."]),
      sfx: [['wind', 0, 6, 0.1], ['whoosh', 0.1, 0.4, 0.5], ['whoosh', 0.7, 0.4, 0.5], ['whoosh', 1.3, 0.4, 0.5], ['vox', 0.4, 'squawk', 0.35], ['pop', 1.55, 0.3],
        ['beep', 2.2, 0.08, 1760], ['click', 3.85, 0.3], ['power8', 3.9, 0.1], ['vox', 4.5, 'cluck', 0.45], ['vox', 4.75, 'cluck', 0.4]],
      draw(lt, t) { return fwdView(t, altAt(4, lt), MID); },
      fx(lt, t) {
        const spin = lt * 300 * (1 - 0.5 * prog(lt, 4.5, 1.5));
        let s = chickenPOV(t, { spread: 0.3, rot: spin, flail: 0.3 }) + altBox(altAt(4, lt));
        s += gimbalPanel(lt, t, popIn(lt, 1.5, 0.4) * (1 - ease.in(prog(lt, 5.6, 0.25))));
        if (lt > 3.8) s += pixelBanner('GIMBAL MODE', popIn(lt, 3.85, 0.35), '#2EE6A6', 1228, 50);
        return s;
      },
    },
    { // 6 – Physik: Luftwiderstand. Fallschirmspringer ~120 mph
      dur: DUR[5], capT: [0.1, 1.9, 3.9],
      cap: tr(["Now physics: the faster you fall...", "...the harder the *air pushes back.*", "Skydivers top out around *120 miles an hour.*"],
              ["Jetzt Physik: Je schneller du fällst...", "...desto stärker *drückt die Luft zurück.*", "Fallschirmspringer schaffen etwa *200 km/h.*"]),
      sfx: [['whoosh', 0, 0.45, 0.6], ['gust', 0.1, 3.6, 0.26], ['pop', 1.95, 0.3], ['whoosh', 2.3, 0.2, 0.7], ['wind', 3.7, 3.3, 0.12],
        ['whoosh', 4.05, 0.55, 0.9], ['vox', 4.2, 'bawk', 0.4], ['ding', 5.0, 0.14], ['down', 5.2, 1.4, 0.04]],
      camera(lt) { return { x: 540, y: 960, z: 1.06, r: 2 * Math.sin(lt * 2) }; },
      draw(lt, t) {
        const a = altAt(5, lt);
        let s = pitchView(t, a, ease.inOut(prog(lt, 0, 0.55)), MID);
        if (lt > 3.95) {   // Fallschirmspringer überholt dich und wird kleiner
          const k = ease.out(prog(lt, 3.95, 2.6)), x = lerp(980, 640, k), y = lerp(560, 1050, k), sc = lerp(1.7, 0.22, k);
          s += skydiver(x, y, sc, t, 160) + scaleAt(x, y - 260 * sc - 40, 1, labelTag(x - 120, y - 260 * sc - 70, tr('~120 MPH', '~200 KM/H'), '#E84855', '#fff'));
        }
        return s;
      },
      fx(lt, t) {
        const mph = lerp(38, 58, ease.out(prog(lt, 0, 3.8)));
        let s = blurBand(ease.inOut(prog(lt, 0, 0.55))) + windStreaks(t, 1.2) + chickenPOV(t, { flail: 0.6, open: lt > 4.0 && lt < 5.0 ? 1 : 0, spread: 0.05 });
        s += altBox(altAt(5, lt)) + spdBox(mph, popIn(lt, 0.3, 0.3));
        s += forcePanel(lt - 1.9, t, lt > 1.9 ? popIn(lt, 1.9, 0.4) * (1 - ease.in(prog(lt, 3.75, 0.25))) : 0);
        return s;
      },
    },
    { // 7 – Leicht, fluffig, Flügel als Fallschirm: viel langsamer
      dur: DUR[6], capT: [0.1, 1.8, 3.9],
      cap: tr(["But you're *light,* you're *fluffy*...", "...and your wings are a *parachute.*", "Way slower. *Built different.*"],
              ["Aber du bist *leicht* und *fluffig*...", "...und deine Flügel sind ein *Fallschirm.*", "Viel langsamer. *Built different.*"]),
      sfx: [['wind', 0, 6, 0.1], ['sparkle', 0.4, 0.15], ['pop', 0.9, 0.2], ['flap', 1.85, 0.65], ['whoosh', 1.85, 0.5, 0.6], ['down', 2.2, 1.6, 0.05], ['vox', 2.5, 'bok', 0.45],
        ['stamp', 3.95, 0.5], ['power8', 4.05, 0.08], ['vox', 4.6, 'cluck', 0.4]],
      camera(lt) { return { x: 540, y: 960, z: 1.06, r: lt < 1.8 ? 2 * Math.sin(lt * 2) : 0 }; },
      draw(lt, t) { return downView(t, altAt(6, lt)); },
      fx(lt, t) {
        const sp = clamp(ease.back(prog(lt, 1.8, 0.5)), 0, 1.08), mph = lt < 1.8 ? 58 : lerp(58, 24, ease.out(prog(lt, 1.8, 2.0)));
        let s = windStreaks(t, lerp(1, 0.3, prog(lt, 1.8, 1.2))) + feathers(t, 1 - prog(lt, 5.4, 0.5)) + chickenPOV(t, { spread: sp, flail: lt < 1.8 ? 0.5 : 0 });
        s += altBox(altAt(6, lt)) + spdBox(mph, 1, lt > 1.9 ? '#2EE6A6' : '#fff');
        if (lt < 1.8) s += scaleAt(780, 700, popIn(lt, 0.3, 0.35), labelTag(600, 674, tr('LIGHT + FLUFFY', 'LEICHT + FLUFFIG'), '#fff', LN));
        s += parachuteIcon(780, 760, lt > 1.8 ? popIn(lt, 1.9, 0.4) * (1 - ease.in(prog(lt, 3.7, 0.25))) : 0);
        if (lt > 3.9) s += pixelBanner('BUILT DIFFERENT', popIn(lt, 3.95, 0.35), '#2EE6A6', 700, 52) + stampCheck(820, 860, prog(lt, 4.2, 0.25));
        return s;
      },
    },
    { // 8 – Flattern: Hühner können fliegen. Nur nicht lange.
      dur: DUR[7], capT: [0.1, 2.6, 4.0],
      cap: tr(["So you *flap*... and it actually *works.*", "Chickens *can* fly.", "Just *not for long.*"],
              ["Also *flatterst* du... und es *klappt.*", "Hühner *können* fliegen.", "Nur *nicht lange.*"]),
      sfx: [['whoosh', 0, 0.4, 0.6], ['flaps', 0.25, 5.7, 0.3, 4.5], ['vox', 0.5, 'bawk', 0.5], ['power8', 1.4, 0.1], ['coin8', 2.65, 0.1], ['vox', 2.95, 'cluck', 0.4],
        ['lowbat', 4.1, 0.1], ['lowbat', 4.8, 0.1], ['vox', 4.4, 'pant', 0.45]],
      camera(lt, t) { return { x: 540, y: 960 + 16 * Math.sin(t * 4.5 * Math.PI * 2 + 1.2), z: 1.05 }; },
      draw(lt, t) { return pitchView(t, altAt(7, lt), 1 - ease.out(prog(lt, 0, 0.55)), LOW); },
      fx(lt, t) {
        const st = lerp(1, 0.32, ease.inOut(prog(lt, 0.4, 5.4)));
        let s = blurBand(1 - ease.out(prog(lt, 0, 0.55))) + chickenPOV(t, { spread: 0.6, flap: lt > 0.25 ? 1 : 0, rate: 4.5 });
        s += altBox(altAt(7, lt)) + hpBar(170, 500, 740, tr('STAMINA', 'AUSDAUER'), st, st < 0.5 ? '#FF6B6B' : '#2EC27E', lt > 4.0 && Math.sin(t * 16) > 0 ? 1 : 0);
        if (lt > 0.6 && lt < 2.5) s += pixelBanner(tr('FLIGHT MODE: ON', 'FLUGMODUS: AN'), popIn(lt, 0.6, 0.35) * (1 - prog(lt, 2.3, 0.2)), '#FFE16B', 760, 52);
        if (lt > 2.6 && lt < 3.95) s += scaleAt(540, 820, popIn(lt, 2.6, 0.35) * (1 - prog(lt, 3.75, 0.2)), labelTag(430, 760, tr('FACT', 'FAKT'), '#2EE6A6', LN) + stampCheck(540, 880, 1));
        return s;
      },
    },
    { // 9 – Flugmuskeln = helles Fleisch: kurze Sprints, dann leer
      dur: DUR[8], capT: [0.1, 2.1, 3.7],
      cap: tr(["Your flight muscles are *white meat:*", "made for *short bursts.*", "They *tap out* in seconds."],
              ["Deine Flugmuskeln sind *helles Fleisch:*", "gebaut für *kurze Sprints.*", "Nach Sekunden ist *Schluss.*"]),
      sfx: [['flaps', 0, 3.7, 0.24, 4.5], ['pop', 0.15, 0.3], ['blip', 0.5, 0.1], ['zap', 2.15, 0.3], ['zap', 2.55, 0.25], ['lowbat', 3.75, 0.12], ['lowbat', 4.3, 0.12],
        ['down', 3.8, 1.5, 0.06], ['vox', 4.0, 'pant', 0.5], ['vox', 5.3, 'cluck', 0.3]],
      camera(lt, t) { const f = 1 - prog(lt, 3.6, 0.6); return { x: 540, y: 960 + 16 * f * Math.sin(t * 4.5 * Math.PI * 2 + 1.2), z: 1.05 }; },
      draw(lt, t) { return fwdView(t, altAt(8, lt), LOW) + `<rect x="-700" y="-700" width="2480" height="3320" fill="#1B1F4A" opacity="${0.25 * prog(lt, 3.7, 0.8)}"/>`; },
      fx(lt, t) {
        const fl = 1 - prog(lt, 3.6, 0.6), st = lt < 3.7 ? lerp(0.32, 0.12, prog(lt, 0, 3.7)) : lerp(0.12, 0, prog(lt, 3.7, 0.5));
        let s = chickenPOV(t, { spread: lerp(0.6, 1, prog(lt, 3.8, 0.8)), flap: fl, rate: 4.5 }) + altBox(altAt(8, lt));
        s += hpBar(170, 500, 740, tr('STAMINA', 'AUSDAUER'), st, '#FF6B6B', Math.sin(t * 16) > 0 ? 1 : 0);
        s += xrayPanel(lt, t, popIn(lt, 0.15, 0.4) * (1 - ease.in(prog(lt, 5.6, 0.25))));
        return s + source(tr('White meat = fast-twitch fibers', 'Helles Fleisch = schnelle Muskelfasern'), 0.9 * prog(lt, 0.6, 0.4));
      },
    },
    { // 10 – Gleiten, Landung mitten in der Dubai Fountain
      dur: DUR[9], capT: [0.1, 1.4, 4.2],
      cap: tr(["So you *glide*...", "...and splash down right into the *Dubai Fountain.*", "*Main character* landing."],
              ["Also *gleitest* du...", "...und landest mitten in der *Dubai Fountain.*", "*Main-Character*-Landung."]),
      shake: [[3.4, 0.6, 26]],
      sfx: [['whoosh', 0, 0.45, 0.6], ['wind', 0, 3.4, 0.09], ['vox', 0.35, 'bok', 0.4], ['jet', 0.8, 0.25], ['jet', 1.5, 0.3], ['fountain', 1.4, 2.1, 0.16], ['jet', 2.1, 0.3],
        ['whoosh', 2.7, 0.35, 0.8], ['vox', 2.85, 'squawk', 0.4], ['splash', 3.4, 0.75], ['boom', 3.4, 0.3], ['whoosh', 4.15, 0.3, 0.4], ['fountain', 4.2, 1.8, 0.14],
        ['sparkle', 4.3, 0.2], ['vox', 4.55, 'bawk', 0.5], ['coin8', 5.0, 0.1]],
      draw(lt, t) {
        if (lt < 1.4) return pitchView(t, lerp(100, 55, lt / 1.4), ease.inOut(prog(lt, 0, 0.5)), { ...LOW, jets: 1 });
        if (lt < 4.2) return wideFountain(lt, t);
        return lakePOV(lt, t);
      },
      fx(lt, t) {
        let s = '';
        if (lt < 1.4) s += blurBand(ease.inOut(prog(lt, 0, 0.5))) + chickenPOV(t, { spread: 1 }) + altBox(lerp(100, 55, lt / 1.4));
        else if (lt < 3.4) {
          const k = ease.inOut(prog(lt, 1.4, 2.0)), cx = lerp(170, 540, k), cy = lerp(420, 1110, ease.in(k) * 0.4 + k * 0.6);
          s += labelTag(cx - 40, cy - 120, tr('YOU', 'DU'), P.color, '#fff') + source('Dubai Fountain · Burj Lake', 0.9);
        }
        if (lt > 3.45 && lt < 4.5) s += splashOverlay(t, Math.sin(Math.PI * prog(lt, 3.45, 1.0)));
        if (lt >= 4.2) {
          s += chickenPOV(t, { spread: 0.25, wet: 1 - prog(lt, 4.2, 1.8) * 0.5, vign: 0.4 }) + waterLine(t);
          s += pixelBanner('MAIN CHARACTER', popIn(lt, 4.25, 0.35), '#FFE16B', 700, 54) + (lt > 4.9 ? pixelText(540, 800, '+1000 AURA', { size: 44, fill: '#2EE6A6', sw: 10, op: popIn(lt, 4.9, 0.3) }) : '');
          s += sparkle(260, 560, 28 * popIn(lt, 4.4, 0.4), '#fff') + sparkle(830, 620, 22 * popIn(lt, 4.6, 0.4), '#fff');
        }
        return s;
      },
    },
    { // 11 – Überlebt. Nicht schlecht für einen Dinosaurier. W oder L + Folgen
      dur: DUR[10], capT: [0.1, 1.7, 3.4],
      cap: tr(["Survived the *Burj Khalifa.*", "Not bad for a *dinosaur.*", "*W or L?* Follow for more."],
              ["Den *Burj Khalifa* überlebt.", "Nicht schlecht für einen *Dinosaurier.*", "*W oder L?* Folgen für mehr."]),
      sfx: [['fountain', 0, 6, 0.07], ['vox', 0.3, 'cluck', 0.45], ['vox', 0.75, 'woo', 0.4], ['click', 1.0, 0.3], ['roar', 1.95, 1.1, 0.3], ['vox', 2.6, 'bok', 0.45],
        ['pop', 3.45, 0.3], ['pop', 3.7, 0.3], ['click', 5.1, 0.3], ['ding', 5.15, 0.2]],
      camera(lt) { const k = ease.inOut(prog(lt, 0, 6)); return { x: 540, y: lerp(930, 960, k), z: lerp(1.12, 1.0, k) }; },
      draw(lt, t) { return finale(lt, t); },
      fx(lt, t) {
        let s = '';
        if (lt > 1.8 && lt < 3.4) s += scaleAt(540, 620, popIn(lt, 1.9, 0.35) * (1 - prog(lt, 3.2, 0.2)), labelTag(330, 594, tr('BIRDS = DINOSAURS', 'VÖGEL = DINOSAURIER'), LN, '#FFE16B'));
        if (lt > 3.4) {
          const k = popIn(lt, 3.4, 0.4);
          const btn = (x, label, col) => `<rect x="${x - 120}" y="430" width="240" height="190" rx="16" fill="${col}" stroke="${LN}" stroke-width="8"/>` + pixelText(x, 530, label, { size: 104, sw: 12 });
          s += scaleAt(540, 525, k, btn(360, 'W', '#2EC27E') + btn(720, 'L', '#E84855') + pixelText(540, 530, tr('OR', 'ODER'), { size: tr(40, 22), sw: tr(8, 6) }));
          s += followCTA(lt - 3.4, P.color, SPEC.handle, tr('FOLLOW', 'FOLGEN'), tr('FOLLOWING', 'GEFOLGT'), 1.7);
        }
        return s + txt(540, 330, tr('Cartoon. No real chickens were harmed.', 'Cartoon. Kein echtes Huhn kam zu Schaden.'), { size: 28, fill: '#fff', stroke: LN, sw: 6, op: 0.9 });
      },
    },
  ],
});
