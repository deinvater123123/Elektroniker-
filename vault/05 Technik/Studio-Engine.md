---
tags: [technik, studio]
updated: 2026-12-13
---
# Studio-Engine (`tiktok/studio/`)

SVG-Szenen → Chromium (Playwright) → Einzelbilder → ffmpeg. 1080×1920, 30 fps. Ablauf zum Bauen: [[Arbeitsablauf]]; Prüfen: [[Rendern und Prüfen]].

## Dateien
| Pfad | Inhalt |
|---|---|
| `lib.js` | Engine: Untertitel (`captionToonSVG` u. a.), Zeitachse `VIDEO()` mit Stimmen-Anpassung, `renderFrame(t)`, Szenenwechsel |
| `styles/hist.js` | `histVideo(cfg)`: SVG-Szenen (und Standbild-Szenen), Kamera, Vibration |
| `styles/toon_nk.js` | Zeichenhelfer des Yusuf-Stils ([[Zeichenhelfer toon_nk]]) |
| `styles/toon.js` | ältere SVG-Helfer (`TOON.street`, `TOON.boy`, `TOON.monster`, `TOON.limb` …) |
| `videos/<name>.js` | Szenen-Konfiguration eines Videos |
| `render.js` | Renderer (Chromium + ffmpeg), lädt `lib.js`, alle `styles/*.js` alphabetisch, dann `videos/<name>.js` |
| `sfx.js`, `score.js` | Effekte und Filmmusik ([[Ton und Musik]]) |
| `align_voice.py`, `add_voice.sh`, `dump_captions.js` | Stimmen einbauen ([[Stimmen mit ElevenLabs]]) |
| `loudnorm.sh` | zweistufige Lautheitsanpassung auf −16 LUFS |
| `fonts/` | Fredoka, Montserrat (500, 800, 900), Libre Baskerville, Press Start 2P |
| `out/` | Testbilder und WAVs (git-ignoriert) |

## `histVideo(cfg)`
```js
histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  vibrate: 0.325,                     // Standard, 0 = aus, 1 ≈ 7 px Spitze
  handheld: 1,                        // langsames Wackeln
  mix: { sfx, vox, music, master, duckMusic, voice, narrReverb },
  voice: { pause: [..], firstWord: {szene: s}, anchors: {szene: s} },   // Stimme: siehe Stimmen-Notiz
  music(at) { return [['dread', 0, at(SCENES.length), {…}]]; },        // at(i, lt) = Zeit der Szene i
  scenes: SCENES,
});
```
Szene: `{ dur, cap: ['Text mit *rotem* Wort'], capT: [Sekunden], sfx: [[name, t, …args]], shake: [[t, dauer, amp]], trans, fx: (lt, t) => svg, hud?, shots: [...] }`.
Shot: `{ at, z: [von, bis], pan: [dx0, dy0, dx1, dy1], img | svg: (lt, t) => svg-string, over?: (lt, t) => svg }`.
- `lt` = Zeit in der Szene, `t` = Videozeit. `svg` zeichnet in Bildkoordinaten **1080×1920 großzügig über den Rand** (Zoom, Schwenk, Vibration dürfen keine Leere zeigen). Verlauf-IDs eindeutig halten.
- `over` legt ein SVG in Bildkoordinaten über das Standbild (z. B. blinkende rote Augen).
- `fx` liegt im Bildschirmraum über allem (Vignette, Schlagbild, Blitz), nicht von der Kamera bewegt.
- **Übergang:** Standard `flash` = Schwarz-Dip (≈ 0,35 s, beginnt 0,05 s vor dem Schnitt); `'iris'` = Irisblende; **jeder andere String, z. B. `'cut'`, schneidet hart**.
- **Untertitel** `captionStyle: 'toon'`: Montserrat 900, 84 px, schwarzer Rand, `*wort*` rot, bei 70 % der Bildhöhe (y ≈ 1344 bis 1440), etwa 19 Zeichen pro Zeile, Umbruch automatisch.

## Zeit und Stimme
- Ohne Stimme gelten die `dur`/`capT` der Szenen. **Mit Stimme** (`tiktok/voice/<video>_<sprache>.json`) setzt `VIDEO()` die Szenenlängen nach dem Sprechtext: Die Zeit jeder Szene wird **stückweise linear** gedehnt, so dass jeder Untertitel-Start (`capT`) genau auf dem gesprochenen Satzanfang landet. Effekte, Shots (`at`), Kamera und Musik (`at(i, lt)`) laufen mit dieser Zeitachse. Effekte, deren erstes Argument eine Dauer ist (`wind`, `riser`, `crickets`, …), werden mitskaliert.
- Die Szenenzahl in der JSON (`sceneDur`) muss gleich der Szenenzahl im Video sein.

## Bildvibration
`cfg.vibrate` (Standard 0,325 ≈ Spitze 2,2 px bei 8 bis 12 Hz). Untertitel und Anzeige bleiben ruhig, ein Zoom-Puffer verhindert schwarze Ränder.

## 3D (three.js, seit 2026-12-13)
- `tiktok/studio/styles/chess2d.js` (`CH2D.svg(spec)`): flaches 2D-Schach von oben als SVG im chess.com-Stil, `spec = { t, fen, moves:[{from,to,t0,t1,lift,fall}], marks:[hl|tint|arrow|x], cam:{fx,fy,z}, bg:'savanna' }`; der Hintergrund kommt aus `ECO.draw` als JPEG-dataURL; Beispiel `videos/chess_tip1_2d.js`; Renderzeit etwa 3 Minuten für 1071 Bilder.
- `tiktok/studio/vendor/three.min.js` (r149, MIT, Lizenz daneben) wird von `render.js` vor den Styles geladen; `styles/chess3d.js` ist das erste 3D-Modul (`CH3D.svg(spec)` in `shots[].svg`, Brett-Schach). Details und Fallstricke: [[Schach-Versuch Légal-Falle]]. Seit 2026-12-13: Theme `bright`, Hintergründe aus `styles/eco.js` (`ECO.draw`, Canvas 2D, Ökosystem-Szenen, `CH3D.setBackground(name)`), Kasten-Untertitel `captionStyle: 'box'` in `lib.js`, Marken `hl`, `arrow`, `tint`, Zugsounds in `sfx_chess.js`; Renderzeit etwa 1,3 s pro Bild (35,7 s ≈ 1071 Bilder ≈ 25 bis 35 min je Sprache, zwei Sprachen parallel möglich). Regeln und Look: [[Schach-Reihe]].
- `render.js` wartet nach jedem `renderFrame(t)` auf `window.FRAME_WAIT`, damit das 3D-Bild vor dem Screenshot gezeichnet ist (andere Videos merken nichts davon).
- WebGL läuft per SwiftShader (Software): **≈ 1,3 s pro Bild** bei 1080×1920 mit Schatten.

## Hinweise
- Renderdauer: 10 s ≈ 90 s, 60 s ≈ 9 min (4 CPUs). Verschiedene Videos lassen sich parallel rendern, dasselbe Video nicht (gleiche `out/`-Dateien).
- Testbilder: `node tiktok/studio/render.js <video> --lang de --frames 1.5,6,12` → `tiktok/studio/out/<video>_de_<t>.png`.
