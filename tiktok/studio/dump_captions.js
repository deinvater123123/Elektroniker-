// Schreibt die Untertitel-Abschnitte (pro Szene) eines Videos als JSON (für align_voice.py)
//   node tiktok/studio/dump_captions.js <video> <lang> <ausgabe.json>
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const ROOT = __dirname, [name, lang, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(ROOT, 'page.html'));
  await p.evaluate(l => { window.LANG = l; }, lang);
  await p.addScriptTag({ path: path.join(ROOT, 'lib.js') });
  for (const f of fs.readdirSync(path.join(ROOT, 'styles')).sort()) await p.addScriptTag({ path: path.join(ROOT, 'styles', f) });
  await p.addScriptTag({ path: path.join(ROOT, 'videos', name + '.js') });
  const caps = await p.evaluate(() => ({ total: SPEC.total, voice: SPEC.voice || null, scenes: SPEC.scenes.map(s => ({ start: s.start, dur: s.dur, chunks: s.cap || [] })) }));
  await b.close();
  fs.writeFileSync(out, JSON.stringify(caps, null, 1));
  console.log('Szenen:', caps.scenes.length, 'Gesamt:', caps.total);
})();
