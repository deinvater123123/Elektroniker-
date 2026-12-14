// Cover-Bild für die Horror-Stories (Ahmed-Reihe): Standbild + große Nummer „TEIL n“ + Monstername.
// Aufruf: node tiktok/studio/cover_ahmed.js <standbild.png> <teil> "<MONSTERNAME>" <ausgabe.png>
// Standbild ohne kleine Plakette: NO_SERIES=1 node tiktok/studio/render.js <video> --lang de --frames <sekunde>
// Layout: Alles Wichtige liegt in der Mitte (3:4-Ausschnitt im TikTok-Raster schneidet oben und unten je 240 px ab).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [frame, part, name, out] = process.argv.slice(2);
if (!frame || !part || !name || !out) { console.error('Aufruf: node cover_ahmed.js <standbild.png> <teil> "<NAME>" <ausgabe.png>'); process.exit(1); }
const FONTS = path.join(__dirname, 'fonts') + '/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const img = 'data:image/png;base64,' + fs.readFileSync(frame).toString('base64');
  const ff = w => `@font-face{font-family:M;font-weight:${w};src:url(file://${FONTS}montserrat-latin-${w}-normal.woff2)}`;
  await p.setContent(`<style>${ff(800)}${ff(900)}
    html,body{margin:0;background:#000}
    #c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:M,sans-serif}
    #c img{position:absolute;left:0;top:0;width:1080px;height:1920px}
    #g{position:absolute;left:0;top:980px;width:1080px;height:940px;background:linear-gradient(to bottom,rgba(6,4,10,0) 0%,rgba(6,4,10,1) 18%,rgba(6,4,10,1) 100%)}
    .t{position:absolute;left:0;width:1080px;text-align:center;color:#fff}
    #l{top:1330px;font-weight:800;font-size:40px;letter-spacing:14px;color:#e9e2d4}
    #n{top:1390px;font-weight:900;font-size:230px;line-height:230px;color:#fff;-webkit-text-stroke:14px #7a0008;paint-order:stroke fill;text-shadow:0 10px 0 rgba(0,0,0,.45)}
    #m{top:1640px;font-weight:800;font-size:60px;letter-spacing:8px;color:#ff3b3b}
    #b{position:absolute;left:40px;top:1320px;width:1000px;height:4px;background:#b3121c}
  </style><div id="c"><img src="${img}"><div id="g"></div><div id="b"></div>
    <div class="t" id="l">HORROR-STORIES</div><div class="t" id="n">TEIL ${part}</div><div class="t" id="m">${name}</div></div>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out });
  await b.close();
  console.log('Cover:', out);
})();
