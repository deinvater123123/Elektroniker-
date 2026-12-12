// =====================================================================
//  Zeichenhelfer Teil 6 für „Yusuf und der Nachtkrapp“ (Neufassung, Wunsch des Nutzers 2026-12-12):
//  Nach dem Bruch bei 40 s bleibt das Setting dasselbe (die Sackgasse, die Haustür), nur etwas heller und mit Humor.
//  Kein Boxring, keine Sonnenstrahlen, kein Publikum. Reine SVG-Vektoren, kein fal.ai.
//  deadendB (die Sackgasse, heller, optional mit Eisenbalken für den Sack) · doorNight (Haustür bei Nacht, mit Mond)
//  gummies (Regen aus Gummibärchen, ohne Markenlogo) · tag (kleiner Schriftzug)
// =====================================================================
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const repl = (s, pairs) => { pairs.forEach(([a, b]) => { s = s.split(a).join(b); }); return s; };

  // ---------- Die Sackgasse, heller ----------
  // o: wie NK.deadend (flicker, lamp, front) plus beam (Eisenbalken mit Seilhaken für den Sack, true/false), lift (0..1 wie viel heller, Standard 1)
  // Mehr Licht aus zwei Quellen: kaltes Mondlicht von links oben, warmes Laternenlicht von rechts. Gleiche Ziegel, gleiches Schild, gleiche Lampe.
  NK.deadendB = (lt, t, o = {}) => {
    const lift = o.lift === undefined ? 1 : o.lift;
    const defs = `<defs>
<linearGradient id="nkRoad" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1950"><stop offset="0" stop-color="#4b5eb2"/><stop offset="0.45" stop-color="#2c3b88"/><stop offset="1" stop-color="#1a235c"/></linearGradient>
<linearGradient id="nkFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6bcff" stop-opacity="0"/><stop offset="0.55" stop-color="#b4c6ff" stop-opacity="0.34"/><stop offset="1" stop-color="#a6bcff" stop-opacity="0"/></linearGradient>
</defs>`;
    let s = NK.deadend(lt, t, { flicker: o.flicker, lamp: o.lamp === undefined ? 1.25 : o.lamp, front: '' });
    s = repl(s, [['#1a2250', '#3b4d9a'], ['#0a0e2b', '#1b2874'], ['#2a3677', '#5a6fc2'], ['#2c3d86', '#6c82d6']]);
    // Mondlicht von links oben, Laternenlicht von rechts
    s += `<path d="M -500 -400 L 1250 -400 L -500 1250 Z" fill="#d5e2ff" opacity="${(0.13 * lift).toFixed(3)}"/>`;
    s += `<path d="M -500 -400 L 700 -400 L -500 640 Z" fill="#ffffff" opacity="${(0.07 * lift).toFixed(3)}"/>`;
    s += `<circle cx="900" cy="470" r="900" fill="url(#nkLamp)" opacity="${(0.3 * lift).toFixed(3)}"/>`;
    if (o.beam) {
      // Eisenbalken, der aus der Wand ragt, mit Strebe (hier hängt später der Sack mit dem Nachtkrapp)
      s += `<path d="M 1300 230 H 520" stroke="${ink}" stroke-width="34" stroke-linecap="round"/><path d="M 1300 230 H 520" stroke="#7d86b4" stroke-width="18" stroke-linecap="round"/>` +
        `<path d="M 1300 226 H 540" stroke="${C.rim}" stroke-width="5" opacity="0.7"/>` +
        `<path d="M 1080 232 L 1220 420" stroke="${ink}" stroke-width="26" stroke-linecap="round"/><path d="M 1080 232 L 1220 420" stroke="#7d86b4" stroke-width="12" stroke-linecap="round"/>`;
    }
    return defs + s + (o.front || '');
  };

  // ---------- Haustür bei Nacht (dieselbe Tür wie NK.doorScene, nur Nachtfarben, Mond und Sterne) ----------
  // o: open, keys, front wie NK.doorScene
  NK.doorNight = (lt, t, o = {}) => {
    const defs = `<defs><linearGradient id="nkBSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090e33"/><stop offset="0.6" stop-color="#1c2a6c"/><stop offset="1" stop-color="#3a4e9c"/></linearGradient></defs>`;
    let s = NK.doorScene(lt, t, { open: o.open, keys: o.keys, front: '' });
    s = repl(s, [['#ffcf6b', '#4a5ca6'], ['#d4472f', '#1b2358'], ['#ff9a7a', '#6f86d8'], ['#8fe0ff', '#ffc766'], ['#2d6bd8', '#6b4a35'], ['#1d4fb0', '#4e3524'],
      ['#9a8466', '#27306a'], ['#ffb347', '#222f78'], ['#ffcf70', '#2b3a8c'], ['#d86a3a', '#8a3f26']]);
    let sky = `<circle cx="150" cy="70" r="140" fill="url(#nkHalo)"/><circle cx="150" cy="70" r="66" fill="${C.moon}" ${S(7)}/><circle cx="130" cy="50" r="14" fill="#cdd9f5"/><circle cx="172" cy="92" r="9" fill="#cdd9f5"/>`;
    for (let i = 0; i < 22; i++) sky += `<circle cx="${f(300 + rnd(i, 1) * 900)}" cy="${f(-20 + rnd(i, 2) * 300)}" r="${f(3 + rnd(i, 3) * 4)}" fill="#e8efff" opacity="${(0.4 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))).toFixed(2)}"/>`;
    s = s.replace('fill="url(#nkBSky)"/>', 'fill="url(#nkBSky)"/>' + sky);
    // Der Nachthimmel braucht die Halo-Definition aus NK.defs()
    return NK.defs() + defs + s + (o.front || '');
  };

  // ---------- Gummibärchen ----------
  const bear = (x, y, rot, k, col) => {
    const hi = '#ffffff';
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${k.toFixed(3)})">` +
      `<ellipse cx="-18" cy="52" rx="13" ry="18" fill="${col}" ${S(4)}/><ellipse cx="18" cy="52" rx="13" ry="18" fill="${col}" ${S(4)}/>` +
      `<ellipse cx="-34" cy="2" rx="11" ry="19" transform="rotate(28 -34 2)" fill="${col}" ${S(4)}/><ellipse cx="34" cy="2" rx="11" ry="19" transform="rotate(-28 34 2)" fill="${col}" ${S(4)}/>` +
      `<ellipse cx="0" cy="14" rx="28" ry="38" fill="${col}" ${S(5)}/>` +
      `<circle cx="-17" cy="-46" r="10" fill="${col}" ${S(4)}/><circle cx="17" cy="-46" r="10" fill="${col}" ${S(4)}/>` +
      `<circle cx="0" cy="-28" r="24" fill="${col}" ${S(5)}/><ellipse cx="0" cy="-20" rx="11" ry="8" fill="${hi}" opacity="0.5"/>` +
      `<circle cx="-8" cy="-34" r="3.4" fill="${ink}"/><circle cx="8" cy="-34" r="3.4" fill="${ink}"/><path d="M -5 -22 Q 0 -17 5 -22" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<path d="M -16 -2 C -22 14 -20 30 -14 42" stroke="${hi}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5"/></g>`;
  };
  NK.bear = bear;
  // Gummibärchen platzen bei t0 (Bildzeit) aus (x, y) und fallen. o: n (Anzahl), x, y, v (Startgeschwindigkeit), g (Fall), spread, k (Größe), seed
  NK.gummies = (lt, t0, o = {}) => {
    const q = lt - t0; if (q < 0) return '';
    const n = o.n || 28, x0 = o.x === undefined ? 540 : o.x, y0 = o.y === undefined ? 1000 : o.y, g = o.g || 2300, seed = o.seed || 3;
    const cols = ['#ff2d3d', '#ffd23f', '#3fd35e', '#ff8f2b', '#f6f6f2', '#ff5db1'];
    let s = '';
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (rnd(i, seed) - 0.5) * (o.spread || 3.1), v = (o.v || 1150) * (0.4 + 0.8 * rnd(i, seed + 1));
      const x = x0 + Math.cos(ang) * v * q, y = y0 + Math.sin(ang) * v * q + 0.5 * g * q * q;
      if (y > 2250 || x < -150 || x > 1230) continue;
      s += bear(x, y, (rnd(i, seed + 2) - 0.5) * 900 * q, (0.55 + 0.7 * rnd(i, seed + 3)) * (o.k || 1), cols[i % cols.length]);
    }
    return s;
  };
})();
