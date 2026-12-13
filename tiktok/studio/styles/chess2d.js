// Flaches 2D-Schachbrett von oben im Stil der chess.com-Kurzvideos (Wunsch des Nutzers 2026-12-13: „Benutz das offizielle genau wie es hier aussieht“, mit Screenshot):
// grün-cremefarbenes Brett, kleine Koordinaten in den Randfeldern, gelbe Zugfelder, rotes Kreuz im Ring am Fehler, rot leuchtender König bei Schach,
// gezeichnete Figuren mit dunkler Kontur. Die echten Figurengrafiken von chess.com sind urheberrechtlich geschützt und nicht abrufbar, deshalb sind
// alle Figuren hier selbst gezeichnete SVG-Formen im ähnlichen Stil (kein Kopieren fremder Grafiken).
// Benutzung: CH2D.svg(spec) liefert den SVG-Text (Hintergrund + Brett + Figuren + Marken) für shots[].svg von histVideo.
//   spec = { t, fen, moves: [{ from, to, t0, t1, lift, fall }], marks: [...], cam: { fx, fy, z }, bg?: 'savanna' }
//   marks: { type: 'hl', sq, color, a } · { type: 'tint', sq, color, k } (leuchtende Feldfarbe, z. B. König bei Schach) · { type: 'arrow', from, to, knight, color, w, grow, a }
//          { type: 'x', sq, a } (rotes Kreuz im Ring mit Eckklammern, „Fehler“)
(() => {
  const SQ = 126, BX = 36, BYT = 580, BW = SQ * 8;                         // Feldgröße, linke Kante, obere Kante, Brettbreite (1008 von 1080 Pixeln)
  const LIGHT = '#eeeed2', DARK = '#769656';
  const FILES = 'abcdefgh';
  const fx = sq => FILES.indexOf(sq[0]), rk = sq => +sq[1] - 1;
  const cx = sq => BX + fx(sq) * SQ + SQ / 2, cy = sq => BYT + (7 - rk(sq)) * SQ + SQ / 2;
  const easeIO = u => u * u * (3 - 2 * u);
  const clamp01 = x => Math.max(0, Math.min(1, x));

  // ---------- Figuren (Fußpunkt bei (0,0), nach oben negativ, Höhe etwa 80 bis 110 Einheiten) ----------
  const OUT = { w: '#34343a', b: '#17171b' }, OW = 3.4;
  const GRAD = `<defs>
    <linearGradient id="c2w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffffa"/><stop offset="0.55" stop-color="#f2f0e6"/><stop offset="1" stop-color="#d4d1c4"/></linearGradient>
    <linearGradient id="c2b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a6a70"/><stop offset="0.5" stop-color="#46464b"/><stop offset="1" stop-color="#2b2b2f"/></linearGradient>
    <radialGradient id="c2r" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="#ff4a3a" stop-opacity="0.95"/><stop offset="0.7" stop-color="#e02a22" stop-opacity="0.55"/><stop offset="1" stop-color="#e02a22" stop-opacity="0"/></radialGradient>
  </defs>`;
  const P = (d, col, extra = '') => `<path d="${d}" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const E = (x, y, rx, ry, col) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW}"/>`;
  const base = col => P('M-31 0 Q-31 -11 -23 -13 L23 -13 Q31 -11 31 0 Z', col) + P('M-26 -13 Q-26 -19 -19 -20 L19 -20 Q26 -19 26 -13 Z', col);
  const SPR = {
    P: col => base(col) + P('M-19 -20 Q-14 -30 -10 -50 L10 -50 Q14 -30 19 -20 Z', col) + E(0, -52, 17, 6, col) + `<circle cx="0" cy="-67" r="15.5" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW}"/>`,
    R: col => base(col) + P('M-21 -20 L-16 -62 L16 -62 L21 -20 Z', col) + P('M-24 -62 L-24 -70 L24 -70 L24 -62 Z', col)
      + P('M-24 -70 L-24 -92 L-12 -92 L-12 -82 L-4.5 -82 L-4.5 -92 L4.5 -92 L4.5 -82 L12 -82 L12 -92 L24 -92 L24 -70 Z', col),
    B: col => base(col) + P('M-20 -20 Q-13 -32 -9 -52 L9 -52 Q13 -32 20 -20 Z', col) + E(0, -54, 17, 6, col)
      + P('M0 -112 C16 -98 20 -84 14 -68 Q9 -58 0 -58 Q-9 -58 -14 -68 C-20 -84 -16 -98 0 -112 Z', col) + `<circle cx="0" cy="-114" r="5.4" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW - 0.6}"/>`
      + `<path d="M-9 -84 L9 -96" stroke="${OUT[col]}" stroke-width="3.6" stroke-linecap="round"/>`,
    N: col => base(col) + P('M-24 -20 C-26 -38 -12 -50 -12 -62 C-22 -64 -36 -68 -39 -76 C-40 -82 -34 -86 -27 -88 L-20 -102 L-14 -96 L-8 -106 C8 -102 26 -84 27 -56 C27 -44 25 -30 25 -20 Z', col)
      + `<path d="M-22 -78 Q-30 -78 -33 -73" fill="none" stroke="${OUT[col]}" stroke-width="2.6" stroke-linecap="round"/><circle cx="-14" cy="-87" r="3.6" fill="${OUT[col]}"/>`
      + `<path d="M-2 -98 Q8 -86 10 -66 M6 -98 Q16 -84 17 -64" fill="none" stroke="${OUT[col]}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`,
    Q: col => base(col) + P('M-22 -20 Q-14 -32 -12 -58 L12 -58 Q14 -32 22 -20 Z', col) + E(0, -60, 18, 6, col)
      + P('M-24 -64 L-31 -102 L-15 -84 L-9 -110 L0 -88 L9 -110 L15 -84 L31 -102 L24 -64 Z', col)
      + [-31, -9, 9, 31].map(x => `<circle cx="${x}" cy="${x < 0 ? (x < -20 ? -104 : -112) : (x > 20 ? -104 : -112)}" r="5" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW - 0.8}"/>`).join('')
      + `<circle cx="0" cy="-92" r="5" fill="url(#c2${col})" stroke="${OUT[col]}" stroke-width="${OW - 0.8}"/>`,
    K: col => base(col) + P('M-22 -20 Q-14 -32 -12 -58 L12 -58 Q14 -32 22 -20 Z', col) + E(0, -60, 18, 6, col)
      + P('M-25 -64 Q-30 -90 -12 -94 L12 -94 Q30 -90 25 -64 Z', col)
      + P('M-5 -94 L-5 -102 L-13 -102 L-13 -110 L-5 -110 L-5 -118 L5 -118 L5 -110 L13 -110 L13 -102 L5 -102 L5 -94 Z', col),
  };
  const SC = { P: 1.26, R: 1.2, B: 1.12, N: 1.15, Q: 1.08, K: 1.04 };
  const piece = (type, col, x, y, s = 1, flip = false, a = 1, rot = 0) =>
    `<g transform="translate(${x.toFixed(1)} ${(y + SQ * 0.38).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(SC[type] * s * (type === 'N' && flip ? -1 : 1)).toFixed(3)} ${(SC[type] * s).toFixed(3)})" opacity="${a.toFixed(3)}">${SPR[type](col)}</g>`;

  // ---------- Hintergrund (Ökosystem, gemalt per Canvas) ----------
  let bgC = null, bgX = null;
  function bgImage(t, name) {
    if (!window.ECO || !name) return '';
    if (!bgC) { bgC = document.createElement('canvas'); bgC.width = ECO.W; bgC.height = ECO.H; bgX = bgC.getContext('2d'); }
    ECO.draw(bgX, t, name);
    return `<image href="${bgC.toDataURL('image/jpeg', 0.85)}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none"/>`;
  }

  function parseFen(fen) {
    const m = new Map();
    fen.split('/').forEach((row, j) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { m.set(FILES[f] + (8 - j), { col: ch === ch.toUpperCase() ? 'w' : 'b', type: ch.toUpperCase() }); f++; } } });
    return m;
  }

  function arrowSvg(mk, a0) {
    const x0 = cx(mk.from), y0 = cy(mk.from), x1 = cx(mk.to), y1 = cy(mk.to), g = mk.grow === undefined ? 1 : mk.grow, w = (mk.w || 0.15) * SQ * 0.62, col = mk.color || '#f2b633', al = (mk.a === undefined ? 0.9 : mk.a) * a0;
    if (g <= 0 || al <= 0) return '';
    let pts;
    if (mk.knight) { const dx = fx(mk.to) - fx(mk.from), dy = -(rk(mk.to) - rk(mk.from)); const long = Math.abs(dx) > Math.abs(dy); const mid = long ? [x1, y0] : [x0, y1]; pts = [[x0, y0], mid, [x1, y1]]; }
    else pts = [[x0, y0], [x1, y1]];
    // Gesamtlänge und Teilstück entsprechend grow
    const segs = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push(l); tot += l; }
    let want = tot * g, out = [pts[0]], last = pts[0];
    for (let i = 0; i < segs.length; i++) { const p = pts[i + 1], l = segs[i]; if (want >= l) { out.push(p); want -= l; last = p; } else { const k = want / l; out.push([pts[i][0] + (p[0] - pts[i][0]) * k, pts[i][1] + (p[1] - pts[i][1]) * k]); break; } }
    const e = out[out.length - 1], pr = out[out.length - 2] || out[0], ang = Math.atan2(e[1] - pr[1], e[0] - pr[0]), hl = w * 2.6, hw = w * 1.9;
    const bx = e[0] - Math.cos(ang) * hl * 0.9, by = e[1] - Math.sin(ang) * hl * 0.9;
    const line = out.slice(0, -1).map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).concat([`${bx.toFixed(1)},${by.toFixed(1)}`]).join(' ');
    const head = `${e[0].toFixed(1)},${e[1].toFixed(1)} ${(bx + Math.cos(ang + Math.PI / 2) * hw).toFixed(1)},${(by + Math.sin(ang + Math.PI / 2) * hw).toFixed(1)} ${(bx + Math.cos(ang - Math.PI / 2) * hw).toFixed(1)},${(by + Math.sin(ang - Math.PI / 2) * hw).toFixed(1)}`;
    return `<g opacity="${al.toFixed(3)}"><polyline points="${line}" fill="none" stroke="${col}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${head}" fill="${col}"/></g>`;
  }

  function frame(spec) {
    const t = spec.t || 0, st = parseFen(spec.fen), moving = [], falls = [];
    for (const m of (spec.moves || [])) {
      const pc = st.get(m.from); if (!pc) continue;
      if (t >= m.t1) { const cap = st.get(m.to); if (cap && m.fall) falls.push({ pc: cap, sq: m.to, q: t - m.t1 }); st.delete(m.from); st.set(m.to, pc); }
      else if (t >= m.t0) { st.delete(m.from); moving.push({ pc, m, u: easeIO((t - m.t0) / (m.t1 - m.t0)) }); }
    }
    // Brett
    let b = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const light = (f + r) % 2 === 1;                                                  // a1 ist dunkel
      b += `<rect x="${BX + f * SQ}" y="${BYT + (7 - r) * SQ}" width="${SQ}" height="${SQ}" fill="${light ? LIGHT : DARK}"/>`;
    }
    for (let r = 0; r < 8; r++) b += `<text x="${BX + 8}" y="${BYT + (7 - r) * SQ + 28}" font-family="Montserrat" font-weight="800" font-size="25" fill="${r % 2 === 0 ? LIGHT : DARK}">${r + 1}</text>`;
    for (let f = 0; f < 8; f++) b += `<text x="${BX + f * SQ + SQ - 8}" y="${BYT + 7 * SQ + SQ - 10}" text-anchor="end" font-family="Montserrat" font-weight="800" font-size="25" fill="${f % 2 === 0 ? LIGHT : DARK}">${FILES[f]}</text>`;
    // Marken unter den Figuren: gelbe Felder und leuchtende Felder
    for (const mk of (spec.marks || [])) {
      if (mk.type === 'hl') b += `<rect x="${cx(mk.sq) - SQ / 2}" y="${cy(mk.sq) - SQ / 2}" width="${SQ}" height="${SQ}" fill="${mk.color || '#f5c518'}" opacity="${((mk.a === undefined ? 0.8 : mk.a) * 0.95).toFixed(3)}"/>`;
      else if (mk.type === 'tint' && mk.k > 0.01) b += `<rect x="${cx(mk.sq) - SQ / 2}" y="${cy(mk.sq) - SQ / 2}" width="${SQ}" height="${SQ}" fill="url(#c2r)" opacity="${Math.min(1, mk.k).toFixed(3)}"/>`;
    }
    // Pfeile (über Feldern, unter Figuren)
    for (const mk of (spec.marks || [])) if (mk.type === 'arrow') b += arrowSvg(mk, 1);
    // Figuren
    st.forEach((pc, sq) => { b += piece(pc.type, pc.col, cx(sq), cy(sq), 1, pc.col === 'b'); });
    falls.forEach(({ pc, sq, q }) => { if (q < 0.45) { const k = q / 0.45; b += piece(pc.type, pc.col, cx(sq), cy(sq) - 30 * k, 1 - 0.35 * k, pc.col === 'b', 1 - k, 25 * k); } });
    moving.forEach(({ pc, m, u }) => {
      const x = cx(m.from) + (cx(m.to) - cx(m.from)) * u, y = cy(m.from) + (cy(m.to) - cy(m.from)) * u, lift = 1 + 0.16 * Math.sin(Math.PI * u) * (m.lift === undefined ? 0.45 : m.lift) / 0.45;
      b += piece(pc.type, pc.col, x, y, lift, pc.col === 'b');
    });
    // Fehler-Marke: rotes Kreuz im Ring mit Eckklammern (über der Figur)
    for (const mk of (spec.marks || [])) if (mk.type === 'x' && (mk.a === undefined ? 1 : mk.a) > 0.01) {
      const x = cx(mk.sq), y = cy(mk.sq), a = mk.a === undefined ? 1 : mk.a, h = SQ / 2 - 4, c = 20;
      b += `<g opacity="${a.toFixed(3)}"><circle cx="${x}" cy="${y}" r="${SQ * 0.46}" fill="rgba(200,40,30,0.18)" stroke="#d63a2c" stroke-width="5"/>` +
        `<path d="M${x - 30} ${y - 30} L${x + 30} ${y + 30} M${x + 30} ${y - 30} L${x - 30} ${y + 30}" stroke="#e8362b" stroke-width="11" stroke-linecap="round"/>` +
        `<path d="M${x - h} ${y - h + c} V${y - h} H${x - h + c} M${x + h - c} ${y - h} H${x + h} V${y - h + c} M${x + h} ${y + h - c} V${y + h} H${x + h - c} M${x - h + c} ${y + h} H${x - h} V${y + h - c}" fill="none" stroke="#e8362b" stroke-width="5" stroke-linecap="round"/></g>`;
    }
    // Rahmen
    const frameSvg = `<rect x="${BX - 6}" y="${BYT - 6}" width="${BW + 12}" height="${BW + 12}" rx="6" fill="none" stroke="#10201a" stroke-width="12"/><rect x="${BX - 1}" y="${BYT - 1}" width="${BW + 2}" height="${BW + 2}" fill="none" stroke="#2bd1a2" stroke-width="3" opacity="0.65"/>`;
    const cam = spec.cam || { fx: 540, fy: BYT + BW / 2, z: 1 }, bcx = 540, bcy = BYT + BW / 2;
    const tf = `translate(${bcx} ${bcy}) scale(${cam.z.toFixed(4)}) translate(${(-cam.fx).toFixed(1)} ${(-cam.fy).toFixed(1)})`;
    return `${GRAD}${bgImage(t, spec.bg)}<g transform="${tf}"><rect x="${BX - 14}" y="${BYT + BW + 6}" width="${BW + 28}" height="22" rx="10" fill="rgba(0,0,0,0.28)"/>${b}${frameSvg}</g>`;
  }
  window.CH2D = { svg: frame, SQ, BX, BYT, BW, cx, cy, FEN: (window.CH3D && CH3D.FEN) || {}, piece, GRAD };
})();
