---
tags: [video, erklärkanal, fitness, entwurf]
status: Video EN und DE gebaut (2026-12-13), nicht gepostet, Erklär-Kanal verworfen (kein Posten geplant)
---
# 100 Liegestütze, 100 Tage (Erklär-Kanal, 30 s)

**Wunsch des Nutzers (2026-12-13):** Erklärvideo, 30 s, Story-Loop, Musik und Soundeffekte. Mischung aus dem Fitonomy-Look (weißer Anatomie-Mensch, grün leuchtende Muskeln) und der Schach-Reihe (schwarze Kasten-Untertitel, Ortswechsel pro Szene). Ort wechselt: Gym, Calisthenics-Park in NYC, zuhause. Körperliche und gesellschaftliche Vorteile bildhaft, sachlich, motivierend. fal.ai erlaubt. Look-Probe vom Nutzer freigegeben ("ist gut").

**Story-Loop:** Stakes = 10.000 Wiederholungen, wird es dich stärken oder kaputtmachen? Big Question = Was passiert wirklich? Gepflanzt: die Zahl 40. Head Fake = Erwartung "riesige Brust", Wirklichkeit "die größte Änderung ist die Gewohnheit". Re-Hook = Was passiert an Tag 101, wenn du aufhörst?

| Nr | Zeit | Ort | Text EN | Text DE |
|---|---|---|---|---|
| 1 | 0–3,5 | Gym | 100 push-ups a day. *100 days.* | 100 Liegestütze am Tag. *100 Tage.* |
| 2 | 3,5–7 | Gym | 10,000 reps. Strong or *broken?* Remember one number: *40.* | 10.000 Wiederholungen. Stark oder *kaputt?* Merk dir eine Zahl: *40.* |
| 3 | 7–11 | Gym | Week one: sore chest and triceps. Your body isn't used to it. | Woche eins: Muskelkater in Brust und Trizeps. Dein Körper kennt das nicht. |
| 4 | 11–15 | Park NYC | Light reps still build muscle, if you train close to *failure.* | Auch leichte Wiederholungen bauen Muskeln, wenn du nah ans *Limit* gehst. |
| 5 | 15–19 | Park NYC | But the same 100 every day? Growth slows down. | Aber immer dieselben 100? Das Wachstum wird langsamer. |
| 6 | 19–23 | Zuhause | Around day 66, the biggest change isn't your chest. It's your *habit.* | Um Tag 66 ist die größte Änderung nicht deine Brust, sondern deine *Gewohnheit.* |
| 7 | 23–27 | Zuhause | And that 40? Men who managed 40+ had a far lower heart risk. Not proof, but a *signal.* | Und die 40? Männer mit über 40 hatten ein viel geringeres Herzrisiko. Kein Beweis, aber ein *Hinweis.* |
| 8 | 27–30 | Zuhause | Day 100: you showed up 100 times. And on day 101? *Follow.* | Tag 100: du bist 100-mal erschienen. Und Tag 101? *Folgen.* |

## Quellen und Grenzen
- **66 Tage:** Lally et al., UCL 2009/2010. Mittel 66 Tage, Spanne 18 bis 254 Tage, etwa die Hälfte nach 84 Tagen noch nicht an der Schwelle. Im Video "Um Tag 66" nur als Durchschnitt nennen.
- **40 Liegestütze:** Yang et al. 2019, JAMA Network Open, 1.104 aktive Männer, 10 Jahre, nur Beobachtung, nicht auf Frauen oder andere Gruppen übertragbar. Im Video "Hinweis", nicht "Beweis".
- **Leichte Last:** Netzwerk-Metaanalyse 2021 (PubMed 33433148), Muskelwachstum lastunabhängig, wenn bis zum Versagen trainiert; Kraft besser mit schwerer Last.
- **Nicht belegt, im Video vorsichtig:** Szene 3 (Muskelkater, Allgemeinwissen), Szene 5 (Wachstum verlangsamt sich ohne Steigerung, Allgemeinwissen), Szene 8 (gesellschaftlicher Nutzen: "du erscheinst 100-mal" ist eine Behauptung ohne Studie).

## Umsetzung (Plan)
- Bilder: fal.ai, Anatomie-Figur wie in der Probe, je Ort 2 bis 3 Bilder (etwa 8 Bilder, geschätzt 30 Cent), Ken-Burns und Leuchteffekte per Studio.
- Tag-Zähler (DAY 1 → 100) als Anzeige, Muskelleuchten per `fx`, Herz-Pulsieren in Szene 7.
- Ton: Erzähler (EN Mike Mills, DE Timon wie Schach), Groove-Musik schneller (etwa 112 bpm), Herzschlag, Wiederholungs-Ticks, Ding beim Leuchten. Kosten Stimme etwa 4 Cent pro Sprache.
- Keine Bildvibration (Erklärvideo-Regel).

## Look-Entscheidung (2026-12-13, später)
Der Nutzer schickte ein zweites Referenzvideo (Konto cal.ixfit: flacher Cartoon, schwarz/gelb, große Überschriften, Anzeige-Balken, Diagramm mit Quellenzeile) und wünschte eine **Mischung aus beiden Referenzen**. Neue Richtung statt der fal.ai-Anatomie-Bilder: **gezeichneter Cartoon-Mensch als SVG** (gleiche Figur in jeder Szene, echte Liegestütz-Bewegung möglich, keine Bildkosten), Palette schwarz/gelb, große Überschrift oben, schwarzer Kasten-Untertitel, **Muskelleuchten** rot/orange (aus dem Anatomie-Video), Anzeigen (Tag-Zähler, Gewohnheits-Balken, Herz) und Quellenzeile klein im Bild. Orte: Gym, NYC-Park (Skyline mit Fenstern), zuhause. Look-Probe mit drei Bildern gezeigt; die Figur ist noch grob (Arm, Körperform) und wird im Vollbau verfeinert. Keine Fremdbilder im Repo.

## Look-Entscheidung 3 (2026-12-13, ersetzt die SVG-Cartoon-Richtung)
Der Nutzer schickte ein drittes Referenzvideo (Plank-Video: Anime-Look, glänzende rote Muskelgruppen auf weißer gesichtsloser Figur im schwarzen Shirt, cremefarbener Hintergrund, große Zahl "TAG 1", Stoppuhr, Nervensystem in Blau, Zitter-Diagramm, Skelett-Röntgenblick) und wünschte: **"mehr wie das hier und Anime"**. Neue Richtung: **fal.ai-Bilder** (`bash tiktok/studio/fal_ref.sh <out.jpg> "<prompt>" fal-ai/nano-banana/edit <ref1> <ref2>`, zwei aus dem Referenzvideo zugeschnittene Einzelbilder ohne TikTok-Oberfläche nur als Stil-Vorbild, nur im Scratchpad, nie ins Repo, neue Figur und neue Orte, keine Kopie), Anime-Cel-Shading, rote Muskelgruppen, Orte Gym / NYC-Park / Wohnzimmer, schwarzer Kasten-Untertitel. Zusätzlich als SVG-Einblendungen: Tag-Zähler, Stoppuhr, Balken, Herz, Quellenzeile. Probe mit drei Bildern (etwa 12 Cent): Gym und Wohnzimmer gelungen, die Park-Figur zeigte keine saubere Liegestütz-Haltung (Prompt im Vollbau schärfen). Grenze: Standbilder mit Kamera und Effekten, keine echte Bewegung. Die SVG-Figur-Probe (schwarz/gelb) bleibt verworfen.

## Endstand (2026-12-13)
`videos/pushups100.js` → `tiktok/videos/pushups100_en.mp4` (33,1 s) und `pushups100_de.mp4` (32,7 s), je etwa 11 MB, 7 Szenen, −16,2 / −15,9 LUFS, Spitze −2,2 / −1,7 dBFS, keine schwarzen Bilder. Bilder `tiktok/studio/assets/pushups/` (6 Stück, fal-ai/nano-banana/edit mit zwei Referenz-Ausschnitten als Stil, erstes Bild als Figur-Vorlage). **Szene „Wachstum wird langsamer“ gestrichen** (nicht belegt, Länge), Szenen: Gym Tag 1, Gym Gesicht + gepflanzte 40, Gym Tag 7 mit Funken, Park (Wachstumskurve), Wohnzimmer Tag 66 (Gewohnheits-Ring), stehende Figur mit Herz und Quellenzeile, Tag 100 + Aufforderung. Stimmen: EN „Mike Mills – Engaging Social Media“ (227 Credits), DE „Timon – Energetic & Clear“ (262 Credits), je ein Take, danach ffmpeg `atempo` 1,2 (EN) und 1,1 (DE) gegen die Länge; Wortzeiten aus `creative_get_flow_run_status`, Zahlen im Wortzeiten-JSON wie `align_voice.py` in Zahlwörter zerlegt (100 = one hundred). Musik `groove` mit 112 bpm, Herzschlag, Zähl-Ticks. Länge liegt über den gewünschten 30 s, weil die Stimme etwa 3 s Pausen braucht; weiter kürzen ginge nur über Text streichen (z. B. Szene Woche eins).
**Posten:** Beschreibung auf Englisch/Deutsch mit Quellen (Yang 2019, Lally 2009/2010, Metaanalyse 2021) und Hinweis „KI-generiert“. Offen: Kanalnamen des Erklär-Kanals, Posten.

## Stand nach dem Stopp (2026-12-13, später)
Der Nutzer wollte eine zweite Fassung (Hardstyle-Musik, kräftigere Stimme, dynamischer, leichte Vibration, besserer Schluss-Loop mit Bezug zum Gelernten, ohne fal.ai) und sagte dann „lass es, ich konzentriere mich auf die anderen Videos“. **Die zweite Fassung wurde nicht gerendert, die Fassung vom Endstand oben bleibt die gültige.** Übrig und nutzbar: `MUSIC.hardstyle` in `tiktok/studio/sfx_hard.js` (150 bpm, verzerrter Kick, rollender Bass, Stabs, Lead; getestet ohne NaN, Spitze 0,52), die Option `cfg.pulse = { bpm, amt, start }` in `styles/hist.js` (Kamera pocht im Takt). Für eine zweite Fassung gedacht: Stimmen EN „John – Deep & Confident“ `SSTrRN1FMEUzdUkVoE1T`, DE „Bob Stone – Deep Trailer & Commercial“ `7117nLVxWojWGtjKLEHz` (je ein Take, 203 und 234 Credits, dazu zwei Schluss-Clips je etwa 28 Credits, nicht eingebaut). Neuer Schluss-Loop (Entwurf): „So how many can you do right now? Your day 1 starts now.“ / „Wie viele schaffst du gerade? Dein Tag 1 beginnt jetzt.“ und das letzte Bild ist wieder das Anfangsbild (Tag 1). „Ohne fal.ai“ hätte bedeutet, die Figur als SVG selbst zu zeichnen, das wurde nicht umgesetzt.
