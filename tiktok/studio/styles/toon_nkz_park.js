// Teil 3 „La Llorona“ (2026-12-15): Calisthenics-Park am Fluss bei Nacht, Klimmzugstange, Bank mit den Latina Binnits, Glizzy (schwarzes Spielzeug mit orangefarbener Düse),
// Wasserstrahlen, Pfütze, Handy mit Anzeige (ohne Logo), Alpen-Teaser. Reine SVG-Vektoren, kein fal.ai, gleiche Palette wie die anderen Horror-Stories.
//   NK.pk.park(lt, t, o)        Hintergrund (o: lamps 0..1, flick 0..1, fog 0..1, mx/my/mr, front, bar, bench)
//   NK.pk.ahmedBar(lt, t, o)    Akh Ahmed von hinten an der Stange (o: x, y (Stangenhöhe), k, up 0..1)
//   NK.pk.girls(lt, t, o)       drei Mädchen von hinten auf der Bank (o: turn 0..1, clap 0..1, hop 0..1)
//   NK.pk.girlRun(lt, t, o)     ein Mädchen läuft von der Kamera weg
//   NK.pk.glizzy(x, y, k, rot, o)  das Spielzeug (Seitenansicht, zeigt nach rechts)
//   NK.pk.jets(lt, t0, dur, n, from, to, o)  n Wasserstrahlen in dur Sekunden
//   NK.pk.puddle(lt, t, o)      Pfütze mit Ringen    NK.pk.phone(lt, t, o)   Handy mit Anzeige    NK.pk.count(n, total, o)   gelber Zähler
//   NK.pk.alps(lt, t, o)        Schnee, Berge, Ketten (Teaser)    NK.pk.walkers(lt, t, o)   beide gehen weg
(() => {
  const NK = TOON.nk, MX = NK.mx, f = TOON.f, C = NK.C, ink = C.ink, TC = NK.TC;
  const c01 = x => Math.max(0, Math.min(1, x)), lp = (a, b, k) => a + (b - a) * k, sm = x => x * x * (3 - 2 * x);
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const pt = p => f(p[0]) + ' ' + f(p[1]);
  const FONT = "Montserrat, 'Arial Black', sans-serif";
  const PK = NK.pk = {};

  PK.defs = () => `<defs>
<radialGradient id="pkLamp"><stop offset="0" stop-color="#ffd58a" stop-opacity="0.85"/><stop offset="0.3" stop-color="#ffb24a" stop-opacity="0.32"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>
<linearGradient id="pkSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8da0d8"/><stop offset="0.35" stop-color="#4b5a8f"/><stop offset="1" stop-color="#1d2547"/></linearGradient>
<linearGradient id="pkGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16264a"/><stop offset="1" stop-color="#070b1c"/></linearGradient>
</defs>`;

  // ---------- Hintergrund: Park am Fluss ----------
  PK.park = (lt, t, o = {}) => {
    const hz = 1010, lampA = o.lamps === undefined ? 1 : o.lamps, fl = o.flick || 0, fog = o.fog || 0;
    let s = NK.defs() + MX.defs() + PK.defs() + NK.sky(t, { mx: o.mx === undefined ? 800 : o.mx, my: o.my === undefined ? 400 : o.my, mr: o.mr || 240 });
    // ferne Hügel mit Baumreihe
    s += `<path d="M -300 ${hz + 24} L -300 ${hz - 60} C -100 ${hz - 100} 60 ${hz - 50} 220 ${hz - 88} C 380 ${hz - 122} 520 ${hz - 60} 700 ${hz - 94} C 880 ${hz - 126} 1040 ${hz - 60} 1400 ${hz - 92} L 1400 ${hz + 24} Z" fill="#070a24" ${S(6)}/>`;
    [[60, 130], [170, 100], [290, 150], [430, 110], [600, 140], [760, 100], [900, 150], [1030, 120]].forEach(([x, h], i) => {
      s += `<ellipse cx="${x}" cy="${hz - 56 - h * 0.4}" rx="${f(h * 0.5)}" ry="${f(h * 0.42)}" fill="#050719" ${S(5)}/><path d="M ${x - 6} ${hz - 30} L ${x - 5} ${hz - 56} L ${x + 5} ${hz - 56} L ${x + 6} ${hz - 30} Z" fill="#050719"/>`;
    });
    // Fluss mit Mondsäule
    s += `<rect x="-300" y="${hz + 10}" width="1700" height="200" fill="url(#mxWater)"/>`;
    const mxr = o.mx === undefined ? 800 : o.mx;
    for (let i = 0; i < 11; i++) { const y = hz + 22 + i * 17 + 3 * Math.sin(t * 1.6 + i), w = 20 + 120 * (1 - i / 14) * (0.55 + 0.45 * Math.sin(t * 2 + i * 1.7)), x = mxr + 16 * Math.sin(t * 1.1 + i * 0.9); s += `<rect x="${f(x - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(3 + i * 0.3)}" rx="3" fill="#dce8ff" opacity="${(0.5 - i * 0.03).toFixed(2)}"/>`; }
    // Ufer-Wiese und Boden
    s += `<path d="M -300 ${hz + 196} C 200 ${hz + 176} 600 ${hz + 210} 1400 ${hz + 184} L 1400 2300 L -300 2300 Z" fill="url(#pkGround)" ${S(6)}/>`;
    for (let i = 0; i < 46; i++) { const x = -60 + i * 28 + 12 * rnd(i, 1), y = hz + 232 + rnd(i, 2) * 560, h = 14 + 22 * rnd(i, 3); s += `<path d="M ${f(x)} ${f(y)} l ${f(-4 + 8 * rnd(i, 4))} ${f(-h)}" stroke="#1b2c52" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`; }
    // Weg (blasser Streifen) und Gummimatte unter der Stange
    s += `<path d="M 500 2000 L 590 ${hz + 230} L 700 ${hz + 230} L 1000 2000 Z" fill="#26325f" opacity="0.5"/><ellipse cx="620" cy="1292" rx="360" ry="58" fill="#0d1432" ${S(5)}/><ellipse cx="620" cy="1288" rx="340" ry="46" fill="#1a2552" opacity="0.8"/>`;
    // Lampen
    const lamp = (x, i) => {
      const on = lampA * (1 - fl * (Math.sin(t * 41 + i * 7) > 0.1 ? 0.9 : 0.15) * (0.6 + 0.4 * Math.sin(t * 13 + i)));
      let g = `<ellipse cx="${x + 40}" cy="1296" rx="${f(300 * on)}" ry="${f(70 * on)}" fill="#ffb24a" opacity="${(0.16 * on).toFixed(3)}"/>`;
      g += `<path d="M ${x} 1296 L ${x} 660 Q ${x} 600 ${x + 44} 598" stroke="${ink}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M ${x} 1296 L ${x} 660 Q ${x} 600 ${x + 44} 598" stroke="#2a3563" stroke-width="14" fill="none" stroke-linecap="round"/>`;
      g += `<path d="M ${x + 14} 1296 L ${x + 14} 670" stroke="${C.rim}" stroke-width="4" opacity="0.5"/>`;
      g += `<circle cx="${x + 44}" cy="${606}" r="${f(360 * on)}" fill="url(#pkLamp)"/><path d="M ${x + 8} 590 L ${x + 80} 590 L ${x + 68} 624 L ${x + 20} 624 Z" fill="#1a2040" ${S(5)}/><ellipse cx="${x + 44}" cy="626" rx="22" ry="7" fill="${on > 0.25 ? '#ffe4a8' : '#4a3a28'}"/>`;
      return g;
    };
    s += lamp(80, 0) + lamp(1010, 1);
    // Klimmzugstange (zwei Pfosten, Querstange, Streben)
    if (o.bar !== false) {
      [420, 820].forEach(x => { s += `<rect x="${x - 17}" y="758" width="34" height="540" rx="6" fill="url(#pkSteel)" ${S(6)}/><rect x="${x - 38}" y="1278" width="76" height="22" rx="6" fill="#2a3563" ${S(5)}/>`; });
      s += `<rect x="398" y="744" width="444" height="34" rx="17" fill="url(#pkSteel)" ${S(7)}/><path d="M 410 756 L 830 756" stroke="#dce8ff" stroke-width="4" opacity="0.5" stroke-linecap="round"/>`;
      s += `<rect x="437" y="1010" width="366" height="24" rx="12" fill="url(#pkSteel)" ${S(6)}/>`;   // niedrigere Stange (Dips/Rows)
    }
    // Bank (Rückenlehne), die Mädchen sitzen dahinter
    if (o.bench !== false) {
      s += `<path d="M 10 1262 L 10 1290 M 350 1262 L 350 1290" stroke="${ink}" stroke-width="16" stroke-linecap="round"/>`;
    }
    s += (o.mid || '');
    if (fog > 0) s += `<rect x="-300" y="${hz - 140}" width="1700" height="420" fill="url(#nkFog)" opacity="${(0.85 * fog).toFixed(2)}"/><rect x="-300" y="${hz + 200}" width="1700" height="380" fill="url(#nkFog)" opacity="${(0.6 * fog).toFixed(2)}"/>`;
    return s + (o.front || '');
  };

  // ---------- Akh Ahmed von hinten an der Stange (Ursprung: Mitte der Stange auf Handhöhe; ≈ 212 Einheiten pro Meter) ----------
  PK.ahmedBar = (lt, t, o = {}) => {
    const k = o.k || 1, up = c01(o.up === undefined ? 0 : o.up), x = o.x === undefined ? 620 : o.x, y = o.y === undefined ? 760 : o.y;
    const ys = lp(116, 22, up), sx = 4 * Math.sin(lt * 2.1) * (1 - 0.7 * up);
    const P = (dx, dy) => [x + (dx + sx * dy / 260) * k, y + dy * k];
    const pt2 = (dx, dy) => pt(P(dx, dy));
    const hip = ys + 112, foot = hip + 196 - 30 * up;
    let g = '';
    // Beine
    [-1, 1].forEach(sd => {
      g += TOON.limb([P(sd * 22, hip - 6), P(sd * (24 + 6 * up), hip + 100), P(sd * (22 - 6 * up), foot)], 46 * k, 34 * k, C.pants, ink, 6);
      g += `<path d="M ${pt2(sd * 22 - 20, foot - 6)} L ${pt2(sd * 22 + 24, foot - 6)} L ${pt2(sd * 22 + 30, foot + 22)} L ${pt2(sd * 22 - 26, foot + 22)} Z" fill="#e8ecf8" ${S(5 * k)}/>`;
    });
    // Arme (Kapuzenpulli) und Fäuste an der Stange
    [-1, 1].forEach(sd => {
      g += TOON.limb([P(sd * 56, ys + 6), P(sd * (66 + 38 * up), lp(ys * 0.55, ys * 0.6, up)), P(sd * 50, 4)], 40 * k, 30 * k, C.hood, ink, 6);
    });
    // Oberkörper
    g += `<path d="M ${pt2(-62, ys)} C ${pt2(-64, ys + 40)} ${pt2(-54, ys + 84)} ${pt2(-48, hip)} L ${pt2(48, hip)} C ${pt2(54, ys + 84)} ${pt2(64, ys + 40)} ${pt2(62, ys)} C ${pt2(40, ys - 14)} ${pt2(-40, ys - 14)} ${pt2(-62, ys)} Z" fill="${C.hood}" ${S(6 * k)}/>`;
    g += `<path d="M ${pt2(-62, ys)} C ${pt2(-64, ys + 40)} ${pt2(-54, ys + 84)} ${pt2(-48, hip)} L ${pt2(0, hip)} L ${pt2(0, ys - 10)} Z" fill="url(#nkH1)" opacity="0.4"/><path d="M ${pt2(0, ys)} L ${pt2(0, hip)}" stroke="${ink}" stroke-width="${f(4 * k)}"/>`;
    g += `<path d="M ${pt2(-62, ys)} C ${pt2(-64, ys + 40)} ${pt2(-54, ys + 84)} ${pt2(-48, hip)}" stroke="${C.rim}" stroke-width="${f(4 * k)}" fill="none" opacity="0.6"/><path d="M ${pt2(62, ys)} C ${pt2(64, ys + 40)} ${pt2(54, ys + 84)} ${pt2(48, hip)}" stroke="${C.warm}" stroke-width="${f(4 * k)}" fill="none" opacity="0.6"/>`;
    // Kapuzenwulst, Hals, Kopf
    g += `<path d="M ${pt2(-44, ys - 8)} C ${pt2(-30, ys - 26)} ${pt2(30, ys - 26)} ${pt2(44, ys - 8)} C ${pt2(40, ys + 18)} ${pt2(-40, ys + 18)} ${pt2(-44, ys - 8)} Z" fill="${C.hoodSh}" ${S(5 * k)}/>`;
    const hy = ys - 44 - 6 * up;
    g += `<ellipse cx="${f(P(-38, hy)[0])}" cy="${f(P(-38, hy)[1] + 4 * k)}" rx="${f(6 * k)}" ry="${f(11 * k)}" fill="${C.skin}" ${S(3 * k)}/><ellipse cx="${f(P(38, hy)[0])}" cy="${f(P(38, hy)[1] + 4 * k)}" rx="${f(6 * k)}" ry="${f(11 * k)}" fill="${C.skin}" ${S(3 * k)}/>`;
    g += `<ellipse cx="${f(P(0, hy)[0])}" cy="${f(P(0, hy)[1])}" rx="${f(40 * k)}" ry="${f(43 * k)}" fill="${C.hair}" ${S(6 * k)}/><path d="M ${pt2(-34, hy + 18)} C ${pt2(-20, hy + 40)} ${pt2(20, hy + 40)} ${pt2(34, hy + 18)} C ${pt2(18, hy + 26)} ${pt2(-18, hy + 26)} ${pt2(-34, hy + 18)} Z" fill="#2a1c14" opacity="0.8"/>`;
    g += `<path d="M ${pt2(-40, hy + 4)} C ${pt2(-40, hy - 30)} ${pt2(-18, hy - 42)} ${pt2(0, hy - 43)}" stroke="${C.rim}" stroke-width="${f(4 * k)}" fill="none" opacity="0.8" stroke-linecap="round"/>`;
    // Fäuste über der Stange
    [-1, 1].forEach(sd => { g += `<ellipse cx="${f(P(sd * 50, -2)[0])}" cy="${f(P(sd * 50, -2)[1])}" rx="${f(22 * k)}" ry="${f(17 * k)}" fill="${C.skin}" ${S(5 * k)}/><path d="M ${pt2(sd * 50 - 14, -8)} L ${pt2(sd * 50 + 14, -8)}" stroke="${ink}" stroke-width="${f(3 * k)}" opacity="0.7"/>`; });
    return g;
  };

  // ---------- die drei Mädchen auf der Bank (von hinten; die Rückenlehne verdeckt den Rest) ----------
  const GIRLS = [
    { x: 128, hair: '#120f1c', jacket: '#c8507e', hoop: '#ffcf4a' },
    { x: 224, hair: '#3a2216', jacket: '#3aa59f', hoop: '#ffe08a' },
    { x: 320, hair: '#2a1a34', jacket: '#d9902e', hoop: '#ffcf4a' },
  ];
  PK.girlHead = (g, x, y, k, o = {}) => {
    const turn = c01(o.turn || 0), ph = o.ph || 0, sway = 2 * Math.sin(ph);
    let s = `<g transform="translate(${f(x)} ${f(y)}) scale(${k})">`;
    // Schultern und Jacke
    s += `<path d="M -62 120 C -66 70 -48 40 -22 28 L 22 28 C 48 40 66 70 62 120 Z" fill="${g.jacket}" ${S(6)}/><path d="M -62 120 C -66 70 -48 40 -22 28 L 0 28 L 0 120 Z" fill="url(#nkH1)" opacity="0.35"/>`;
    s += `<path d="M -62 120 C -66 70 -48 40 -22 28" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.6"/><path d="M 62 120 C 66 70 48 40 22 28" stroke="${C.warm}" stroke-width="4" fill="none" opacity="0.7"/>`;
    // Hals, Haare (lang), Kopf
    s += `<path d="M -14 12 L -12 36 L 12 36 L 14 12 Z" fill="${C.skinSh}" ${S(4)}/>`;
    s += `<g transform="translate(${f(turn * 10)} 0) rotate(${f(sway - turn * 6)} 0 20)"><ellipse cx="0" cy="-18" rx="40" ry="46" fill="${g.hair}" ${S(6)}/>`;
    s += `<path d="M -40 -10 C -50 40 -46 90 -34 118 L 34 118 C 46 90 50 40 40 -10 C 24 20 -24 20 -40 -10 Z" fill="${g.hair}" ${S(6)}/><path d="M -22 -40 C -8 -50 14 -50 26 -34" stroke="#7a8fd8" stroke-width="4" fill="none" opacity="0.6" stroke-linecap="round"/>`;
    s += `<circle cx="-42" cy="4" r="12" fill="none" stroke="${g.hoop}" stroke-width="5"/><circle cx="42" cy="4" r="12" fill="none" stroke="${g.hoop}" stroke-width="5"/>`;
    if (turn > 0.5) s += `<path d="M ${f(8 + turn * 22)} -20 q 8 10 4 24" stroke="${C.skin}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/>`;   // Wange, wenn sie sich umdreht
    return s + `</g></g>`;
  };
  PK.girls = (lt, t, o = {}) => {
    const hop = c01(o.hop || 0), clap = c01(o.clap || 0), turn = c01(o.turn === undefined ? 0.5 : o.turn);
    let s = '';
    GIRLS.forEach((g, i) => {
      const jump = hop * Math.max(0, Math.sin(lt * 14 + i * 1.7)) * 40, y = 1118 - jump - 4 * Math.sin(lt * 1.3 + i);
      s += PK.girlHead(g, g.x, y, 1.1, { turn, ph: lt * 1.3 + i * 2 });
      if (clap > 0) {   // klatschende Hände über den Schultern
        const c = Math.sin(lt * 17 + i * 2) * 0.5 + 0.5;
        s += `<g transform="translate(${g.x} ${f(y - 84 - 6 * c)})"><ellipse cx="${f(-14 + 12 * c)}" cy="0" rx="10" ry="15" fill="${C.skin}" ${S(4)}/><ellipse cx="${f(14 - 12 * c)}" cy="0" rx="10" ry="15" fill="${C.skin}" ${S(4)}/></g>`;
      }
    });
    // Rückenlehne der Bank (zwei Latten), Seitenteile
    s += `<rect x="44" y="1200" width="360" height="30" rx="8" fill="#3a2a22" ${S(6)}/><rect x="44" y="1238" width="360" height="30" rx="8" fill="#2c1f1a" ${S(6)}/><path d="M 52 1200 L 52 1296 M 396 1200 L 396 1296" stroke="${ink}" stroke-width="14" stroke-linecap="round"/><path d="M 58 1204 L 390 1204" stroke="#b08060" stroke-width="3" opacity="0.5"/>`;
    return s;
  };
  // ein Mädchen läuft von der Kamera weg (Ursprung: Fußmitte)
  PK.girlRun = (lt, t, o = {}) => {
    const k = o.k || 1, ph = lt * 13 + (o.ph || 0), bob = -9 * Math.abs(Math.sin(ph)), g = GIRLS[(o.i || 0) % 3];
    let s = `<g transform="translate(${f(o.x || 0)} ${f(o.y || 1300)}) scale(${k})">`;
    s += `<ellipse cx="0" cy="4" rx="50" ry="10" fill="#02020a" opacity="0.5"/>`;
    [-1, 1].forEach(sd => { const sw = Math.sin(ph + (sd > 0 ? Math.PI : 0)); s += TOON.limb([[sd * 14, -118 + bob], [sd * 18, -64 + bob * 0.5], [sd * 16 + sw * 30, -2]], 30, 22, '#1a1c2e', ink, 5) + `<ellipse cx="${f(sd * 16 + sw * 30)}" cy="2" rx="22" ry="9" fill="#e8ecf8" ${S(4)}/>`; });
    s += `<g transform="translate(0 ${f(bob)})"><path d="M -42 -120 C -48 -170 -34 -204 -16 -214 L 16 -214 C 34 -204 48 -170 42 -120 Z" fill="${g.jacket}" ${S(5)}/>`;
    s += `<path d="M -24 -216 L -22 -232 L 22 -232 L 24 -216 Z" fill="${C.skinSh}" ${S(4)}/><ellipse cx="0" cy="-258" rx="30" ry="34" fill="${g.hair}" ${S(5)}/><path d="M -30 -256 C -40 -214 -36 -176 -24 -150 L 24 -150 C 36 -176 40 -214 30 -256 Z" fill="${g.hair}" ${S(5)}/><circle cx="-31" cy="-254" r="9" fill="none" stroke="${g.hoop}" stroke-width="4"/><circle cx="31" cy="-254" r="9" fill="none" stroke="${g.hoop}" stroke-width="4"/></g>`;
    return s + `</g>`;
  };

  // ---------- die Glizzy: schwarzes Spielzeug mit Wassertank und orangefarbener Düse (Seitenansicht, zeigt nach rechts) ----------
  PK.glizzy = (x, y, k, rot = 0, o = {}) => {
    const fl = c01(o.flash || 0), level = o.water === undefined ? 0.8 : o.water, flip = o.flip ? -1 : 1;
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(k * flip)} ${f(k)})">`;
    // Wassertank oben (durchsichtig blau)
    g += `<path d="M -70 -62 C -76 -112 -40 -126 10 -126 C 60 -126 90 -112 86 -62 Z" fill="#7fb4ff" opacity="0.4" ${S(6)}/><path d="M -72 ${f(-62 - 56 * level)} Q 0 ${f(-72 - 56 * level)} 86 ${f(-62 - 56 * level)} L 86 -62 L -70 -62 Z" fill="#2e7fd6" opacity="0.8"/><path d="M -48 -108 Q -20 -118 8 -116" stroke="#e6f6ff" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    // Körper
    g += `<path d="M -140 -62 L 150 -62 C 176 -62 196 -44 198 -26 L 198 8 L 50 8 L 50 16 L -10 16 L -10 8 L -140 8 Q -156 8 -156 -8 L -156 -46 Q -156 -62 -140 -62 Z" fill="#15161d" ${S(7)}/>`;
    g += `<path d="M -140 -50 L 160 -50" stroke="#3a3f5c" stroke-width="7" stroke-linecap="round" opacity="0.85"/><path d="M -120 -8 L 30 -8" stroke="#2a2e46" stroke-width="5" stroke-linecap="round"/>`;
    // Düse (orange), Griff, Abzug
    g += `<rect x="196" y="-44" width="48" height="40" rx="10" fill="#ff7a1a" ${S(6)}/><rect x="204" y="-38" width="12" height="28" fill="#ffb066" opacity="0.7"/><ellipse cx="244" cy="-24" rx="7" ry="14" fill="#05040b"/>`;
    g += `<path d="M -96 8 L -64 8 L -40 132 L -92 132 Z" fill="#15161d" ${S(7)}/><path d="M -88 36 L -60 36 M -84 62 L -57 62 M -80 88 L -53 88" stroke="#3a3f5c" stroke-width="4" stroke-linecap="round"/>`;
    g += `<path d="M -4 14 Q 22 20 28 52 L 14 54 Q 8 34 -8 28 Z" fill="#d01a2c" ${S(5)}/>`;
    if (fl > 0) g += `<g opacity="${fl.toFixed(2)}"><circle cx="248" cy="-24" r="${f(40 + 30 * fl)}" fill="#bfe8ff" opacity="0.7"/><path d="M 244 -24 l 70 -22 M 244 -24 l 84 6 M 244 -24 l 64 30" stroke="#e6f6ff" stroke-width="7" stroke-linecap="round"/></g>`;
    return g + `</g>`;
  };

  // ---------- Wasserstrahlen: n Strahlen in dur Sekunden von „from“ nach „to“ ----------
  PK.jets = (lt, t0, dur, n, from, to, o = {}) => {
    const life = o.life || 0.3, spread = o.spread === undefined ? 130 : o.spread, arcH = o.arc === undefined ? 60 : o.arc;
    let g = '';
    for (let i = 0; i < n; i++) {
      const ti = t0 + dur * i / n, q = (lt - ti) / life; if (q < 0 || q > 1.25) continue;
      const tx = to[0] + (rnd(i, 1) - 0.5) * spread * 2, ty = to[1] + (rnd(i, 2) - 0.5) * spread * 1.5;
      const at = u => [lp(from[0], tx, u), lp(from[1], ty, u) - arcH * Math.sin(Math.PI * u) * (0.3 + 0.7 * rnd(i, 3))];
      const h = at(Math.min(1, q)), tl = at(Math.max(0, q - 0.45));
      g += `<path d="M ${pt(tl)} L ${pt(h)}" stroke="#2e7fd6" stroke-width="${f((o.w || 16) * (1 - 0.3 * q))}" stroke-linecap="round" opacity="0.75"/><path d="M ${pt(tl)} L ${pt(h)}" stroke="#eaf8ff" stroke-width="${f((o.w || 16) * 0.5)}" stroke-linecap="round"/>`;
      if (q > 0.8) { const a = c01((q - 0.8) / 0.45); for (let j = 0; j < 4; j++) g += `<circle cx="${f(tx + (rnd(i, 5 + j) - 0.5) * 90 * a)}" cy="${f(ty + (rnd(i, 9 + j) - 0.6) * 70 * a)}" r="${f(6 * (1 - a * 0.6))}" fill="#cfeaff" opacity="${(0.8 * (1 - a)).toFixed(2)}"/>`; }
    }
    return g;
  };

  // ---------- Pfütze mit Ringen (o: x, y, a 0..1 wie groß, k) ----------
  PK.puddle = (lt, t, o = {}) => {
    const a = sm(c01(o.a === undefined ? 1 : o.a)), x = o.x === undefined ? 540 : o.x, y = o.y === undefined ? 1230 : o.y, k = o.k || 1;
    let g = `<ellipse cx="${x}" cy="${y}" rx="${f(300 * a * k)}" ry="${f(44 * a * k)}" fill="#0a1a44" ${S(5)}/><ellipse cx="${x}" cy="${y - 4}" rx="${f(270 * a * k)}" ry="${f(32 * a * k)}" fill="#25427f" opacity="0.8"/><path d="M ${f(x - 160 * a * k)} ${y - 8} q ${f(100 * a * k)} -16 ${f(220 * a * k)} -2" stroke="#dce8ff" stroke-width="5" fill="none" opacity="0.55" stroke-linecap="round"/>`;
    for (let i = 0; i < 3; i++) { const q = ((lt * 0.6 + i / 3) % 1), r = 30 + 200 * q * a * k; g += `<ellipse cx="${x}" cy="${y - 4}" rx="${f(r)}" ry="${f(r * 0.15)}" fill="none" stroke="#bcd2ff" stroke-width="3" opacity="${(0.5 * (1 - q) * a).toFixed(2)}"/>`; }
    return g;
  };

  // ---------- Handy mit Anzeige (ohne Logo) ----------
  // Ursprung = Mitte des Handys, Größe 330 × 640 × k. o: sold (0..1), typing (0..1), item ('llorona' = La Llorona im Foto statt der Glizzy)
  PK.phone = (lt, t, o = {}) => {
    const k = o.k || 1, sold = c01(o.sold || 0);
    let g = `<g transform="translate(${f(o.x === undefined ? 700 : o.x)} ${f(o.y === undefined ? 1000 : o.y)}) rotate(${f(o.rot || 0)}) scale(${k})">`;
    g += `<rect x="-175" y="-330" width="350" height="660" rx="48" fill="#0b0d18" ${S(8)}/><rect x="-156" y="-306" width="312" height="612" rx="30" fill="#f4f6fb"/>`;
    g += `<rect x="-156" y="-306" width="312" height="62" rx="30" fill="#17b3a5"/><rect x="-156" y="-270" width="312" height="26" fill="#17b3a5"/><text x="-130" y="-264" font-family="${FONT}" font-weight="900" font-size="26" fill="#fff">Anzeige</text>`;
    const ll = o.item === 'llorona';   // 2026-12-15: Tim verkauft La Llorona statt der Glizzy
    g += `<clipPath id="pkPhoneClip"><rect x="-156" y="-244" width="312" height="230"/></clipPath><rect x="-156" y="-244" width="312" height="230" fill="#242a4a"/>`;
    g += ll ? `<g clip-path="url(#pkPhoneClip)">${MX.llorona(0, -26, 0.6, t, 0.3)}</g>` : PK.glizzy(-8, -128, 0.62, -6, { water: 0.8 });
    g += `<path d="M -156 -244 L 156 -244" stroke="#0b0d18" stroke-width="2"/>`;
    g += `<text x="-136" y="30" font-family="${FONT}" font-weight="900" font-size="${ll ? 20 : 23}" fill="#1a1c2e">${ll ? 'La Llorona, kaum benutzt' : 'Glizzy, kaum benutzt'}</text><text x="-136" y="64" font-family="${FONT}" font-weight="700" font-size="24" fill="#6b7396">${ll ? 'Weint nicht mehr' : '30 Schuss, wie neu'}</text>`;
    g += `<text x="-136" y="132" font-family="${FONT}" font-weight="900" font-size="58" fill="#17b3a5">25 €</text><rect x="-136" y="170" width="272" height="64" rx="18" fill="${sold > 0.5 ? '#8a90ad' : '#17b3a5'}" ${S(5)}/><text x="0" y="214" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="30" fill="#fff">${sold > 0.5 ? 'Verkauft' : 'Kaufen'}</text>`;
    g += `<text x="-136" y="272" font-family="${FONT}" font-weight="700" font-size="22" fill="#6b7396">Versand möglich</text>`;
    if (sold > 0) { const s2 = 1.6 - 0.6 * sm(c01(sold * 1.6)); g += `<g transform="translate(0 20) rotate(-14) scale(${s2.toFixed(3)})" opacity="${c01(sold * 2.4).toFixed(2)}"><rect x="-190" y="-48" width="380" height="96" rx="14" fill="none" stroke="#e0182d" stroke-width="12"/><text x="0" y="22" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="#e0182d" letter-spacing="3">VERKAUFT</text></g>`; }
    return g + `</g>`;
  };

  // ---------- gelber Zähler (Klimmzüge) ----------
  PK.count = (n, total, o = {}) => {
    const pop = c01(o.pop || 0), x = o.x === undefined ? 540 : o.x, y = o.y === undefined ? 470 : o.y;
    return `<g transform="translate(${x} ${y}) scale(${(1 + 0.14 * pop).toFixed(3)})"><rect x="-260" y="-72" width="520" height="144" rx="36" fill="#ffd23d" ${S(8)}/><rect x="-248" y="-60" width="496" height="40" rx="20" fill="#fff0a6" opacity="0.6"/>` +
      `<text x="0" y="-24" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="30" fill="${ink}" letter-spacing="4">${o.label || 'KLIMMZÜGE'}</text>` +
      `<text x="0" y="46" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="${ink}">${n} VON ${total}</text></g>`;
  };

  // ---------- Alpen-Teaser: Schnee, Berge, Ketten, am Ende zwei rote Augen im Wald (kein Name des Monsters) ----------
  PK.alps = (lt, t, o = {}) => {
    const hz = 1180;
    let s = NK.defs() + NK.sky(t, { mx: 300, my: 460, mr: 230 });
    const ridge = (y0, amp, col, seed, snow) => {
      let d = `M -300 ${hz + 300} L -300 ${y0}`; const pts = [];
      for (let i = 0; i <= 12; i++) { const x = -300 + i * 140, y = y0 - amp * (0.4 + 0.9 * rnd(seed + i, 2)) * (i % 2 ? 1 : 0.55); pts.push([x, y]); d += ` L ${x} ${f(y)}`; }
      d += ` L 1400 ${hz + 300} Z`;
      let r = `<path d="${d}" fill="${col}" ${S(6)}/>`;
      if (snow) pts.forEach(([x, y], i) => { if (i % 2) r += `<path d="M ${x - 70} ${f(y + 74)} L ${x} ${f(y)} L ${x + 70} ${f(y + 70)} L ${x + 40} ${f(y + 58)} L ${x + 18} ${f(y + 80)} L ${x - 10} ${f(y + 56)} L ${x - 34} ${f(y + 80)} Z" fill="#e6efff" opacity="0.9"/>`; });
      return r;
    };
    s += ridge(hz - 330, 230, '#27356a', 3, true) + ridge(hz - 190, 170, '#17234d', 11, true) + ridge(hz - 70, 90, '#0b1230', 21, false);
    // Hütte mit warmem Fenster
    s += `<g transform="translate(760 ${hz - 40})"><path d="M -70 0 L -70 -70 L 0 -120 L 70 -70 L 70 0 Z" fill="#0a0f2a" ${S(6)}/><rect x="-18" y="-58" width="36" height="34" fill="#ffb347"/><rect x="-18" y="-58" width="36" height="34" fill="url(#pkLamp)" opacity="0.7"/></g>`;
    // Tannen
    for (let i = 0; i < 16; i++) { const x = -80 + i * 82 + 20 * rnd(i, 5), h = 150 + 120 * rnd(i, 6), y = hz + 150 + 40 * rnd(i, 7); s += `<path d="M ${x} ${y - h} L ${f(x - h * 0.28)} ${y - h * 0.4} L ${f(x - h * 0.16)} ${y - h * 0.42} L ${f(x - h * 0.36)} ${y} L ${f(x + h * 0.36)} ${y} L ${f(x + h * 0.16)} ${y - h * 0.42} L ${f(x + h * 0.28)} ${y - h * 0.4} Z" fill="#050718" ${S(5)}/>`; }
    s += `<rect x="-300" y="${hz + 60}" width="1700" height="900" fill="#070b22"/>`;
    // rote Augen im Wald (nur im Teaser-Ende)
    if (o.eyes > 0) { const a = c01(o.eyes); s += `<g opacity="${a.toFixed(2)}"><circle cx="500" cy="${hz + 150}" r="26" fill="url(#nkEye)"/><circle cx="560" cy="${hz + 150}" r="26" fill="url(#nkEye)"/><ellipse cx="500" cy="${hz + 150}" rx="9" ry="5" fill="#ff2b2b"/><ellipse cx="560" cy="${hz + 150}" rx="9" ry="5" fill="#ff2b2b"/></g>`; }
    // Schneefall
    for (let i = 0; i < 90; i++) { const sp = 80 + 120 * rnd(i, 8), x = ((rnd(i, 9) * 1500 - 200 + 40 * Math.sin(t * 0.7 + i)) % 1500), y = ((rnd(i, 10) * 2300 + t * sp) % 2300) - 200; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.5 + 4 * rnd(i, 11))}" fill="#eaf2ff" opacity="${(0.4 + 0.5 * rnd(i, 12)).toFixed(2)}"/>`; }
    // Ketten im Vordergrund, pendeln
    const chain = (x0, y0, len, ph) => {
      let c = ''; const n = 12;
      for (let i = 0; i < n; i++) { const u = i / n, sw = (14 + 40 * u) * Math.sin(t * 2.1 + ph + u * 1.8) * (o.rattle === undefined ? 1 : o.rattle), x = x0 + sw, y = y0 + u * len; c += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${i % 2 ? 9 : 15}" ry="${i % 2 ? 22 : 11}" fill="none" stroke="${ink}" stroke-width="12"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${i % 2 ? 9 : 15}" ry="${i % 2 ? 22 : 11}" fill="none" stroke="#8da0d8" stroke-width="5"/>`; }
      return c;
    };
    s += chain(120, -60, 1100, 0) + chain(980, -60, 900, 2.2);
    return s;
  };

  // ---------- beide gehen weg (kleine Silhouetten von hinten) ----------
  PK.walkers = (lt, t, o = {}) => {
    const u = c01(o.u === undefined ? 0 : o.u), k = lp(1.0, 0.5, u), y = lp(1560, 1230, u), ph = lt * 6;
    const fig = (x, col, tim) => {
      const bob = -5 * Math.abs(Math.sin(ph + (tim ? 1 : 0)));
      let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})"><ellipse cx="0" cy="4" rx="60" ry="10" fill="#02020a" opacity="0.5"/>`;
      [-1, 1].forEach(sd => { const sw = Math.sin(ph + (tim ? 1 : 0) + (sd > 0 ? Math.PI : 0)); g += TOON.limb([[sd * 18, -150 + bob], [sd * 22, -80 + bob * 0.5], [sd * 18 + sw * 26, -2]], 40, 30, C.pants, ink, 6); });
      g += `<g transform="translate(0 ${f(bob)})"><path d="M -62 -150 C -70 -230 -48 -290 -22 -304 L 22 -304 C 48 -290 70 -230 62 -150 Z" fill="${col}" ${S(6)}/><path d="M -62 -150 C -70 -230 -48 -290 -22 -304" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.6"/>`;
      if (tim) g += `<path d="M -50 -270 L 50 -270 L 54 -170 L -54 -170 Z" fill="#242a4a" ${S(6)}/>`;
      g += `<ellipse cx="0" cy="-340" rx="44" ry="48" fill="${tim ? TC.hair : C.hair}" ${S(6)}/>${tim ? `<path d="M -44 -318 Q 0 -296 44 -318" stroke="#ff8a1f" stroke-width="10" fill="none" stroke-linecap="round"/>` : ''}</g></g>`;
      return g;
    };
    return fig(lp(430, 470, u), C.hood, false) + fig(lp(680, 600, u), TC.hood, true);
  };
})();
