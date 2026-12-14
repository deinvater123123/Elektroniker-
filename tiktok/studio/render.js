// Volti Studio – Renderer
//   node tiktok/studio/render.js <video>                      -> tiktok/videos/<video>.mp4
//   node tiktok/studio/render.js <video> --lang en,de         -> tiktok/videos/<video>_en.mp4 + _de.mp4 (+ Sprechertexte)
//   node tiktok/studio/render.js <video> --frames 1,5.5 [--lang de]  -> Testbilder in tiktok/studio/out/
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { renderAudio, wavBuffer } = require('./sfx');

const FPS = 30;
const name = process.argv[2];
if (!name) { console.error('Usage: node render.js <video> [--lang en,de] [--frames t1,t2,...]'); process.exit(1); }
const arg = k => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null; };
const frameTimes = arg('--frames') ? arg('--frames').split(',').map(Number) : null;
const langs = arg('--lang') ? arg('--lang').split(',') : [null];
const ROOT = __dirname;
const OUT_DIR = path.join(ROOT, 'out');
const VIDEO_DIR = path.join(ROOT, '..', 'videos');
const SCRIPT_DIR = path.join(ROOT, '..', 'scripts');
const VOICE_DIR = path.join(ROOT, '..', 'voice');
// Erzählerstimme: tiktok/voice/<name>_<lang>.json (Wortzeiten + Segmente) und die Audiodatei aus "source"
function loadNarration(lang) {
  const f = path.join(VOICE_DIR, `${name}${lang ? '_' + lang : ''}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}
function narrationTrack(N, total, SR = 44100) {
  const pcm = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path.join(VOICE_DIR, N.source), '-af', 'dynaudnorm=f=200:g=11:p=0.92:m=8', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const src = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4), out = new Float32Array(Math.ceil(total * SR)), fade = Math.round(0.006 * SR);
  for (const sg of N.segments) {
    const a = Math.round(sg.src * SR), b = Math.min(src.length, Math.round(sg.end * SR)), d = Math.round(sg.dst * SR);
    for (let i = a; i < b; i++) {
      const k = d + i - a; if (k < 0 || k >= out.length) continue;
      out[k] += src[i] * Math.min(1, (i - a) / fade, (b - i) / fade);
    }
  }
  return out;
}

async function openPage(browser, lang) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('Page error:', e.message); process.exitCode = 1; });
  await page.goto('file://' + path.join(ROOT, 'page.html'));
  await page.evaluate(([l, n, ns]) => { window.LANG = l || 'en'; window.NARRATION = n; window.NO_SERIES = ns; }, [lang, loadNarration(lang), !!process.env.NO_SERIES]);   // NO_SERIES=1: ohne Reihen-Plakette rendern (Cover-Bilder)
  const font = w => fs.readFileSync(path.join(ROOT, 'fonts', `fredoka-latin-${w}-normal.woff2`)).toString('base64');
  await page.addStyleTag({ content: [600, 700].map(w => `@font-face{font-family:Fredoka;font-weight:${w};src:url(data:font/woff2;base64,${font(w)}) format('woff2');}`).join('\n') });
  const pix = path.join(ROOT, 'fonts', 'press-start-2p-latin-400-normal.woff2');
  if (fs.existsSync(pix)) await page.addStyleTag({ content: `@font-face{font-family:Pixel;font-weight:400;src:url(data:font/woff2;base64,${fs.readFileSync(pix).toString('base64')}) format('woff2');}` });
  for (const [fam, w, file] of [['LibreBaskerville', 400, 'libre-baskerville-latin-400-normal.woff2'], ['LibreBaskerville', 700, 'libre-baskerville-latin-700-normal.woff2'], ['Montserrat', 500, 'montserrat-latin-500-normal.woff2'], ['Montserrat', 600, 'montserrat-latin-600-normal.woff2'], ['Montserrat', 800, 'montserrat-latin-800-normal.woff2'], ['Montserrat', 900, 'montserrat-latin-900-normal.woff2']]) {
    const fp = path.join(ROOT, 'fonts', file);
    if (fs.existsSync(fp)) await page.addStyleTag({ content: `@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(fp).toString('base64')}) format('woff2');}` });
  }
  await page.addScriptTag({ path: path.join(ROOT, 'lib.js') });
  const three = path.join(ROOT, 'vendor', 'three.min.js');   // 3D-Schach (styles/chess3d.js) braucht three.js; andere Videos merken nichts davon
  if (fs.existsSync(three)) await page.addScriptTag({ path: three });
  for (const f of fs.readdirSync(path.join(ROOT, 'styles')).filter(f => f.endsWith('.js')).sort()) {
    await page.addScriptTag({ path: path.join(ROOT, 'styles', f) });
  }
  await page.evaluate(async () => { await document.fonts.load('700 80px Fredoka'); await document.fonts.load('600 80px Fredoka'); try { await document.fonts.load('400 40px Pixel'); await document.fonts.load('400 40px LibreBaskerville'); await document.fonts.load('700 40px LibreBaskerville'); await document.fonts.load('500 40px Montserrat'); await document.fonts.load('600 40px Montserrat'); await document.fonts.load('800 40px Montserrat'); await document.fonts.load('900 40px Montserrat'); } catch (e) {} await document.fonts.ready; });
  await page.addScriptTag({ path: path.join(ROOT, 'videos', name + '.js') });
  await page.evaluate(() => (window.PRELOAD ? window.PRELOAD() : null));   // Standbilder vorladen (histVideo)
  return page;
}

async function renderLang(browser, lang) {
  const suffix = lang ? `_${lang}` : '';
  const page = await openPage(browser, lang);
  const info = await page.evaluate(() => ({ total: SPEC.total, sfx: SPEC.sfxEvents, mix: SPEC.mix || null, script: narrationScript() }));
  fs.mkdirSync(OUT_DIR, { recursive: true });

  if (frameTimes) {
    for (const t of frameTimes) {
      await page.evaluate(async t => { renderFrame(t); if (window.FRAME_WAIT) await window.FRAME_WAIT(); }, t);
      const file = path.join(OUT_DIR, `${name}${suffix}_${t.toFixed(2)}.png`);
      await page.screenshot({ path: file });
      console.log(file);
    }
    await page.close();
    return;
  }

  fs.mkdirSync(VIDEO_DIR, { recursive: true });
  if (lang) {
    fs.mkdirSync(SCRIPT_DIR, { recursive: true });
    fs.writeFileSync(path.join(SCRIPT_DIR, `${name}${suffix}.txt`), info.script + '\n');
  }
  const wav = path.join(OUT_DIR, `${name}${suffix}.wav`);
  const N = loadNarration(lang);
  if (N) console.log('Erzählerstimme:', N.source, `${N.captions.length} Untertitel`);
  const mixUsed = process.env.MIX_JSON ? { ...(info.mix || {}), ...JSON.parse(process.env.MIX_JSON) } : info.mix;   // Test: Mischung von außen überschreiben
  fs.writeFileSync(wav, wavBuffer(renderAudio(info.sfx, info.total, mixUsed, N ? narrationTrack(N, info.total) : null)));
  if (process.argv.includes('--wav-only')) { await page.close(); console.log('WAV:', wav); return; }   // nur Tonspur als WAV (zum Abmischen)
  const outFile = path.join(VIDEO_DIR, `${name}${suffix}.mp4`);
  if (process.argv.includes('--audio-only')) {   // nur Tonspur neu erzeugen, Bild bleibt
    const tmp = outFile.replace(/\.mp4$/, '.tmp.mp4');
    await new Promise(r => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', outFile, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', tmp], { stdio: 'inherit' }).on('close', r));
    fs.renameSync(tmp, outFile);
    await page.close();
    console.log('Ton erneuert:', outFile);
    return;
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(info.total * FPS), t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(async t => { renderFrame(t); if (window.FRAME_WAIT) await window.FRAME_WAIT(); }, i / FPS);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`${lang || ''} frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await page.close();
  console.log('fertig:', outFile, `${info.total} s`);
}

(async () => {
  const browser = await chromium.launch();
  for (const lang of langs) await renderLang(browser, lang);
  await browser.close();
})();
