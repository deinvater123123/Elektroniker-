---
tags: [technik, render, qualität]
updated: 2026-12-12
---
# Rendern und Prüfen

## Befehle (aus dem Repo-Wurzelordner)
| Zweck | Befehl |
|---|---|
| Video rendern | `node tiktok/studio/render.js <video> --lang de` → `tiktok/videos/<video>_de.mp4` und `tiktok/scripts/<video>_de.txt` |
| Testbilder | `node tiktok/studio/render.js <video> --lang de --frames 1.5,6,12` → PNGs in `tiktok/studio/out/` (mit dem Read-Tool ansehen) |
| Nur Ton als WAV | `MIX_JSON='{"music":2}' node tiktok/studio/render.js <video> --lang de --wav-only` |
| Nur Tonspur ersetzen | `node tiktok/studio/render.js <video> --lang de --audio-only` |
| Lautheit −16 LUFS | `bash tiktok/studio/loudnorm.sh in.mp4 out.mp4 [TP]` |
| Untertitel-Blöcke ausgeben | `node tiktok/studio/dump_captions.js <video> de <out.json>` |

Langes Rendern im Hintergrund starten (Ausgabe in eine Logdatei im Scratchpad) und auf `fertig:` oder `exit` im Log warten. 60 s Video ≈ 9 Minuten; 10 s ≈ 90 s.

## Prüfliste vor der Abgabe
1. **Länge** (`ffprobe`), Auflösung 1080×1920, h264 + aac.
2. **Lautheit** −16 LUFS (±0,3), **Spitze ≤ −1,5 dBFS** (`ffmpeg -i x.mp4 -filter_complex ebur128=peak=true -f null -`).
3. **Standbilder aus dem fertigen Video** (nicht nur aus `--frames`) an den Schlüsselstellen: erstes Bild nicht schwarz, Szenenwechsel, Bruch bei 40 s, Re-Hook, Abspann; Kontaktbogen mit PIL (mehrere Momente nebeneinander).
4. **Untertitel:** Text, rote Schlüsselwörter, Lage bei 70 %, kein Überlappen mit Gesichtern oder Lampen.
5. **Szenenzeiten** gegen die Stimme: Bruch exakt bei 40,0 s, Stille davor.
6. **Pegelprofil** je 0,5 s (RMS) prüfen: laute Stellen (Schreckmomente), leise Stellen (Stille vor dem Bruch).
7. **Git:** nur fertige mp4-Dateien committen; Arbeitsbaum sauber.

## Ehrlicher Bericht
Claude kann Ton nicht hören und Bewegung nicht sehen, nur Standbilder ansehen und messen. Das gehört in jeden Bericht an den Nutzer, ebenso Kosten und Grenzen ([[Arbeitsablauf]]).
