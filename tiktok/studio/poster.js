// Plakate / Vorschaubilder (1080 × 1920) für den Fight-Club-Account
//   node tiktok/studio/poster.js  -> tiktok/fightclub/<name>.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = __dirname, OUT = path.join(ROOT, '..', 'fightclub');

const POSTERS = {
  ep1_wrestler_vs_titan: () => {
    const t = 1.2;
    let s = DEFS + fightClubSet(t);
    s += wrestlerFighter({ x: 290, y: 700, s: 0.92, rot: 4, look: [1, 0] });
    s += titanFighter({ x: 795, y: 692, s: 0.94, rot: -4, look: [-1, 0], shout: 1 });
    s += crowd(t, 1480);
    s += txt(540, 210, 'AI FIGHT CLUB', { size: 118, fill: '#FFE16B', stroke: LN, sw: 18, ls: 2 }) + txt(540, 222, '', {});
    s += `<rect x="370" y="290" width="340" height="62" rx="12" fill="#E84855" stroke="${LN}" stroke-width="6"/>` + txt(540, 322, 'EPISODE 1', { size: 40, fill: '#fff', sw: 0, ls: 4 });
    s += comicBurst(540, 560, 150, 1, 'VS', -6);
    const plate = (x, a, b, col) => `<g transform="rotate(${x < 540 ? -3 : 3} ${x} 1485)"><rect x="${x - 200}" y="1430" width="400" height="110" rx="14" fill="${col}" stroke="${LN}" stroke-width="7"/>` +
      txt(x, 1470, a, { size: 40, fill: '#fff', sw: 8 }) + txt(x, 1517, b, { size: 30, fill: '#FFE16B', sw: 6 }) + '</g>';
    s += plate(290, 'AFGHAN', 'WRESTLER', '#8B1E3F') + plate(790, 'TESTO', 'TITAN', '#151515');
    const rows = [['96 KG', 'WEIGHT', '124 KG'], ['GRAPPLING', 'STYLE', 'BRUTE FORCE'], ['█████', 'CARDIO', '██'], ['██████', 'GRIP', '████']];
    s += `<rect x="90" y="1570" width="900" height="210" rx="16" fill="#0B080D" opacity="0.85" stroke="#fff" stroke-width="4"/>`;
    rows.forEach(([a, m, b], i) => { const y = 1610 + i * 46; s += txt(330, y, a, { size: 30, fill: '#fff', sw: 0 }) + txt(540, y, m, { size: 26, fill: '#FFE16B', sw: 0, ls: 3 }) + txt(750, y, b, { size: 30, fill: '#fff', sw: 0 }); });
    s += txt(540, 1855, 'WHO WINS?', { size: 92, fill: '#fff', stroke: LN, sw: 16 });
    return s;
  },
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(ROOT, 'page.html'));
  const font = f => fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');
  await page.addStyleTag({ content: `@font-face{font-family:Fredoka;font-weight:700;src:url(data:font/woff2;base64,${font('fredoka-latin-700-normal.woff2')})}@font-face{font-family:Pixel;src:url(data:font/woff2;base64,${font('press-start-2p-latin-400-normal.woff2')})}` });
  await page.addScriptTag({ path: path.join(ROOT, 'lib.js') });
  for (const f of fs.readdirSync(path.join(ROOT, 'styles')).filter(f => f.endsWith('.js')).sort()) await page.addScriptTag({ path: path.join(ROOT, 'styles', f) });
  await page.evaluate(async () => { await document.fonts.load('700 40px Fredoka'); await document.fonts.load('400 40px Pixel'); });
  for (const [name, fn] of Object.entries(POSTERS)) {
    await page.evaluate(src => { document.getElementById('stage').innerHTML = (0, eval)('(' + src + ')')(); }, fn.toString());
    const file = path.join(OUT, `${name}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  }
  await browser.close();
})();
