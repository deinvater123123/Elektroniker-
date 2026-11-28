// Volti Studio – Renderer
//   node tiktok/studio/render.js <video>                  -> tiktok/videos/<video>.mp4
//   node tiktok/studio/render.js <video> --frames 1,5.5   -> Testbilder in tiktok/studio/out/
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { renderAudio, wavBuffer } = require('./sfx');

const FPS = 30;
const name = process.argv[2];
if (!name) { console.error('Usage: node render.js <video> [--frames t1,t2,...]'); process.exit(1); }
const fi = process.argv.indexOf('--frames');
const frameTimes = fi > -1 ? process.argv[fi + 1].split(',').map(Number) : null;
const ROOT = __dirname;
const OUT_DIR = path.join(ROOT, 'out');
const VIDEO_DIR = path.join(ROOT, '..', 'videos');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('Page error:', e.message); process.exitCode = 1; });
  await page.goto('file://' + path.join(ROOT, 'page.html'));
  const font = w => fs.readFileSync(path.join(ROOT, 'fonts', `fredoka-latin-${w}-normal.woff2`)).toString('base64');
  await page.addStyleTag({ content: [600, 700].map(w => `@font-face{font-family:Fredoka;font-weight:${w};src:url(data:font/woff2;base64,${font(w)}) format('woff2');}`).join('\n') });
  await page.addScriptTag({ path: path.join(ROOT, 'lib.js') });
  for (const f of fs.readdirSync(path.join(ROOT, 'styles')).filter(f => f.endsWith('.js')).sort()) {
    await page.addScriptTag({ path: path.join(ROOT, 'styles', f) });
  }
  await page.evaluate(async () => { await document.fonts.load('700 80px Fredoka'); await document.fonts.load('600 80px Fredoka'); await document.fonts.ready; });
  await page.addScriptTag({ path: path.join(ROOT, 'videos', name + '.js') });
  const info = await page.evaluate(() => ({ total: SPEC.total, sfx: SPEC.sfxEvents }));

  if (frameTimes) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    for (const t of frameTimes) {
      await page.evaluate(t => renderFrame(t), t);
      const file = path.join(OUT_DIR, `${name}_${t.toFixed(2)}.png`);
      await page.screenshot({ path: file });
      console.log(file);
    }
    await browser.close();
    return;
  }

  fs.mkdirSync(VIDEO_DIR, { recursive: true });
  const wav = path.join(OUT_DIR, `${name}.wav`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(wav, wavBuffer(renderAudio(info.sfx, info.total)));
  const outFile = path.join(VIDEO_DIR, `${name}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(info.total * FPS), t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => renderFrame(t), i / FPS);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('fertig:', outFile, `${info.total} s`);
})();
