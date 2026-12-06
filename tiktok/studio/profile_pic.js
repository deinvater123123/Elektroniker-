// Profilbilder für die Kanäle (1080 × 1080, Motiv für runden Zuschnitt)
//   node tiktok/studio/profile_pic.js  -> tiktok/branding/profilbild_<variante>.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = __dirname, OUT = path.join(ROOT, '..', 'branding');

const VARIANTS = {
  sonne: () => {
    let s = `<rect width="1080" height="1080" fill="#F7B731"/>`, rays = '';
    for (let i = 0; i < 20; i++) {
      const a0 = i * 18 * Math.PI / 180, a1 = a0 + 9 * Math.PI / 180;
      rays += `<path d="M 540 540 L ${540 + 1300 * Math.cos(a0)} ${540 + 1300 * Math.sin(a0)} L ${540 + 1300 * Math.cos(a1)} ${540 + 1300 * Math.sin(a1)} Z"/>`;
    }
    s += `<g fill="#F9C74F">${rays}</g><circle cx="540" cy="450" r="430" fill="#FFE08A" opacity="0.55"/>`;
    s += gusto({ x: 540, y: 455, s: 2.4, mood: 'gusta', t: 0.5, armL: 8, armR: 8, blink: false });
    return s + sparkle(175, 250, 46, '#fff') + sparkle(905, 300, 34, '#fff') + sparkle(905, 720, 26, '#fff');
  },
  pink: () => {
    let s = `<rect width="1080" height="1080" fill="#FF5C8A"/>`;
    for (let y = 0; y < 1080; y += 54) for (let x = (y / 54) % 2 ? 27 : 0; x < 1080; x += 54) s += `<circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity="0.18"/>`;
    s += `<circle cx="540" cy="455" r="420" fill="#fff" opacity="0.22"/>`;
    s += gusto({ x: 540, y: 455, s: 2.4, mood: 'gusta', t: 0.5, armL: 8, armR: 8, blink: false });
    return s + sparkle(180, 260, 40, '#FFE16B') + sparkle(900, 290, 30, '#FFE16B');
  },
  nacht: () => {
    let s = `<rect width="1080" height="1080" fill="#2E2A6E"/>`;
    for (let i = 0; i < 46; i++) s += `<circle cx="${rnd(i) * 1080}" cy="${rnd(i + 70) * 1080}" r="${2 + rnd(i + 3) * 4}" fill="#FFF2B0" opacity="${0.4 + 0.6 * rnd(i + 9)}"/>`;
    s += `<circle cx="870" cy="210" r="95" fill="#FFF2B0" stroke="${LN}" stroke-width="8"/><circle cx="912" cy="182" r="88" fill="#2E2A6E"/>`;
    s += `<circle cx="540" cy="480" r="420" fill="#4B3FA6" opacity="0.6"/>`;
    s += gusto({ x: 515, y: 545, s: 2.05, mood: 'gusta', t: 0.5, armL: 8, armR: 8, blink: false, hat: 'nightcap', hatRot: -10 });
    return s + sparkle(160, 300, 36, '#FFE16B') + sparkle(250, 170, 22, '#fff');
  },
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(ROOT, 'page.html'));
  await page.addScriptTag({ path: path.join(ROOT, 'lib.js') });
  for (const f of fs.readdirSync(path.join(ROOT, 'styles')).filter(f => f.endsWith('.js')).sort()) await page.addScriptTag({ path: path.join(ROOT, 'styles', f) });
  for (const [name, fn] of Object.entries(VARIANTS)) {
    await page.evaluate(src => {
      const st = document.getElementById('stage');
      st.setAttribute('width', 1080); st.setAttribute('height', 1080); st.setAttribute('viewBox', '0 0 1080 1080');
      st.innerHTML = DEFS + (0, eval)('(' + src + ')')();
    }, fn.toString());
    const file = path.join(OUT, `profilbild_${name}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: 1080, height: 1080 } });
    console.log(file);
  }
  await browser.close();
})();
