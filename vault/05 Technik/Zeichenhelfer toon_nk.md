---
tags: [technik, svg, toon_nk]
updated: 2026-12-12
---
# Zeichenhelfer `TOON.nk` (`tiktok/studio/styles/toon_nk.js`)

Alles liefert **SVG-Text** zurück und wird in `shots[].svg` oder `front`/`behind` der Straße zusammengesetzt. Look: [[Yusuf-Stil Nachtkrapp]]. Palette `NK.C = { ink, moon, rim, warm, red, plaster, plasterFar, roof, win, skin, skinSh, hair, hood, hoodSh, pants, glove, gloveHi, … }`.

| Funktion | Zweck und wichtige Parameter |
|---|---|
| `NK.defs()` | Verläufe, Schraffur-Muster, Punkte-Raster (`nkH1`, `nkH2`, `nkDot`, `nkEye`, `nkHalo`, `nkLamp`, `nkSky`, `nkFog`, `nkRoad`, `nkMoonRef`). **Pro Shot einmal einbinden** (steckt in `NK.street`). |
| `NK.sky(t, {mx, my, mr})` | Himmel mit riesigem Strahlen-Mond (Position, Radius) |
| `NK.street(lt, t, {vy, F, h, mx, my, mr, behind, front, endZ, endLit, litRate, flicker})` | Fachwerk-Gasse in echter Perspektive mit 5 Laternen; `behind`/`front` = SVG hinter/vor der Straße (Figuren), `endZ` = Tiefe des Straßenendes, `endLit` = Haus am Ende beleuchtet |
| `NK.raven(lt, t, {x, y, k, flap, ph, wing, eyes, mouth, sack, rot, rim})` | Nachtkrapp: `k` = Größe (1 ≈ 1300 px Spannweite), `flap` = Flügelschlagfrequenz, `wing` = feste Flügelhaltung −1..1, `eyes` = Augenleuchten 0..1, `mouth` = Schnabelöffnung 0..1, `sack` = Sack in den Krallen |
| `NK.yusuf(lt, t, {x, y, k, rot, fear, pant, red, look, run, bag})` | Halbfigur: `fear` 0..1 (Angstgesicht), `pant` = Atmen/Schweiß, `red` = rote Spiegelung in den Augen, `look` = Pupillenversatz, `bag` = Tasche mit Handschuhen |
| `NK.runner(lt, t, {x, y, k})` | kleiner Läufer (Ganzfigur) |
| `NK.tower(lt, t, {tick, bell, behind, crows})` | Kirchturm mit Uhr, springt zur Zeit `tick` auf 00:01, Glocke schwingt ab `bell`, Krähen fliegen auf |
| `NK.vignette(a)` | Tusche-Schraffur in den Ecken, in der Szenen-`fx` zu verwenden |
| `NK.eyes` | Augenpaar mit Schein (Hilfsfunktion) |

## Hilfsfunktionen in den Video-Dateien
- `rays(lt, n, farbe, alpha, r0)`: Konzentrationslinien zum Bildmittelpunkt, flackern alle 0,07 s.
- `wash(farbe, a)`: Farbfläche (Blitz, Rotschimmer).
- Schlag-Bild: `<rect fill="#fff" style="mix-blend-mode:difference"/>` für zwei Frames in der Szenen-`fx`.
- `clamp`, `prog`, `ease` kommen aus `lib.js`.

## Regeln beim Zeichnen
- Untertitelzone bei 70 % der Höhe frei halten (Lampen, Gesichter).
- Figuren in `front` (volle Spannweite sichtbar), Zeichenfläche über den Rand, Namen mit `TOON` beginnen, IDs eindeutig.
- Frisur nach der Stirn zeichnen, Brauen nach den Haaren, Hoodie nach Tasche und Händen, damit nichts verdeckt wird. Tasche und Handschuhe werden **nach** dem Hoodie gezeichnet.

## Neu für die Serie (siehe Videodateien)
Hecke mit Augenpaaren, Gasse, Sackgasse, Augen-Nahaufnahme, heller Boxring, Ego-Handschuhe, alberner Nachtkrapp, Haustür; für Mexiko Lehmhaus-Dorf, Kakteen, Chupacabra, Piñata ([[Yusuf und der Chupacabra]]).
