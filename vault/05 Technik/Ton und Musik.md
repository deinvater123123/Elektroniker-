---
tags: [technik, ton, musik]
updated: 2026-12-13
---
# Ton und Musik

Alles wird **im Code synthetisiert** (`tiktok/studio/sfx.js`, `score.js`), keine Samples, **keine ElevenLabs-Musik** (Wunsch des Nutzers: „das schaffst du auch so“). Claude kann den Ton **nicht hören**, nur messen (Pegel, Spektrogramm).

## Ereignisse
Effekt: `['name', t, …args]` in `scene.sfx` (Zeit relativ zur Szene). Musik: `['dread', t0, dauer, {…}]` in `music(at)` der Video-Datei (`at(i, lt)` liefert die Videozeit der Szene `i`).

## Effekte (Auswahl, Signaturen `name(buf, t, …)`)
- Atmosphäre: `wind(dur, vol)`, `crickets(dur, vol)` (Grillen), `rain`, `drone`, `pad`, `buzz`.
- Körper: `heart(vol)`, `step(vol)`, `steps`, `pant(dur, vol, rate)`, `howl`.
- Schreck: `boom(vol)`, `stinger(dur, vol)` (Schreck-Akkord), `thud(vol)`, `roar(dur, vol)`, `riser(dur, vol)`, `whoosh(vol, dur)`, `crack`, `stomp`.
- Vögel: `caw(vol, size)`, `caws(n, vol, size)`, `crows(dur, vol)`, `flap`, `flaps(dur, vol, rate)`.
- Glocke und Uhr: `churchbell(vol, f, dur)`, `clocktick(vol)`, `bell`, `tick`.
- Sonstiges: `rustle`, `scratch(vol, count)` (Krallen), `hiss`, `drip`, `chitter`, `boing`, `sparkle`, `clunk`, `click`, `fanfare`.
- **Neu für den Bruch** (`sfx_comic.js`, von `sfx.js` eingebunden): `vinyl` (Plattenkratzer), `bellbox` (Boxglocke), `punch(dur, vol)`, `smack`, `whack`, `keys`, `door`, `cheer(dur, vol)` (Jubel), `gasp`, `tin`, `down`, `crash`, `rattle`; Musik `MUSIC.funk(bpm, vol, hits, stop)` (Funk-Beat).
- **Mexiko** (`sfx_mx.js`, nach `sfx_comic.js` eingebunden): `goat(vol, pitch, len)` (Ziegenmeckern), `wail(dur, vol)` (Klagegesang der Weinenden), `thwip(vol)`, `needles(n, vol)` (Stachelsalve), `claws(dur, vol, rate)` (Krallen auf Dachziegeln), `trumpet(vol, notes, len)`, `maracas(dur, vol, bpm)`; Musik **`MUSIC.mariachi(bpm 116, vol, hits, stop)`** (D-Dur-Polka D–G–A7–D: Guitarrón, Vihuela, Shaker, zwei Trompeten in Terzen, alle 8 Takte ein Lauf; `stop` = Sekunde, ab der Stille ist).

## Musik
- **`MUSIC.dread`** (Horror, `score.js`): a-Moll mit Halbton und Tritonus, rastlose Spiccato-Sechzehntel (3+3+2), dissonante Streicher-Cluster, tiefes Blech mit Tritonus, Taiko, Sub-Drohne, Shepard-Ton, Hall per FFT-Faltung. Optionen: `bpm` (96), `arc: [[s, stufe 0..1], …]` (welche Schichten spielen), `hits: [[s, stärke], …]` (große Schläge), `sync: [s, …]` (Takt neu starten, Schläge auf einen Taktanfang legen), `shepard: [von, bis]` (auch Liste), `gaps: [[von, bis]]` (harte Stille mit 12-ms-Fades), `mix: { drone, cluster, air, brass, ostinato, taiko, hits, shepard }`, `rt`, `hall`, `vol`, `gain`. Die Musik wird vor der Mischung auf p99,7 = 0,3 normiert und dann mit `mix.music` gewichtet.
- **`MUSIC.epic`** (heroisch, Am–F–C–G, Auflösung A-Dur): für Heldenstellen.
- **`MUSIC.mexdark`** (`sfx_mx.js`, 2026-12-12, Wunsch des Nutzers: bei jeder Nennung von „Chupacabra“ ganz leise, minimal, leicht mexikanisch, trotzdem bedrohlich): a-Moll, andalusische Kadenz Am–G–F–E, sechs Achtel je Takt (3+3, `bpm` 84), Nylongitarre im Arpeggio (Karplus-Strong), tiefer Guitarrón-Zupfer auf der Eins, ferne gedämpfte Trompete mit Halbtonfall (b→a, dann e), Güiro-Schaben; Ereignis `['mexdark', t, dauer, { vol: 0.42 }]` (`vol 1` = Spitze 0,3 wie die anderen Stücke, deshalb klein wählen; Einsatz 0,35 s, Ausklingen 1,6 s). Die Musik ist so leise, dass sie die Stimme nicht stört: Spitze etwa 0,13 gegen 0,33 bei `mariachi`.
- **`MUSIC.mariachi`** (`sfx_mx.js`, Polka-Takt in D-Dur): nach dem Bruch im Chupacabra-Video der **alten** Fassung (2026-12-12), `hits` = Trompetenstöße, `stop` = letzter Schlag. Seit 2026-12-13 nicht mehr benutzt; stattdessen `epic` (siehe unten).
- **Heldenmusik hinter dem Grusel (2026-12-13, beide Videos):** `dread` läuft nach der Stille leise weiter (`arc` 0,3 bis 0,42, am Schlussschlag mit `arc` auf 0,1 abgeschnitten, die Dauer reicht bis kurz hinter den Schlag) und `MUSIC.epic` startet mit der ersten Szene nach dem Bruch (`vol: 0.85`, `arc` 0,08 bis 1,0, `hits` auf Klatschen, Schlägen und Schlussschlag, `sync: [Schlussschlag]` legt den Höhepunkt auf einen Taktanfang, `ending: 'major'` mit `endLen` = Rest bis zum Ende der Haustür-Szene als warme Auflösung). Zeiten in der Video-Datei relativ zum Start (`r(x)`). Gemessen: Musik allein vor dem Bruch −14,0 bis −14,2 LUFS, danach −13,5 bis −16,5 LUFS.
- Weitere Generatoren im Studio: `drone`, `pad`, `bell`, `chip` u. a. (ältere Folgen).

## Mischung (`mix` in `histVideo`)
Standard `{ sfx: 0.55, vox: 0.7, music: 0.9, master: 0.85, duckMusic: 0.6, voice: 1, narrReverb: 0 }`. Die Gesamtmischung wird aus der **ungewichteten Summe** normiert, danach werden die Gewichte angewendet, dann Weichbegrenzer (tanh). Mit Erzählerstimme (`narr`) duckt die Stimme Musik und Effekte per Hüllkurve. Musik bekommt Hall 0,3.
- Nachtkrapp-Preview: `music: 2.4, sfx: 0.8, duckMusic: 0.45, master: 0.95` (Musik etwa 1 LU über den Effekten; erste Mischung hatte die Effekte 7 LU zu laut).
- **Nachtkrapp (Vollvideo)** `music: 2.4, sfx: 0.8, vox: 0.8`: Stems (je einzeln gemischt) Effekte −21,1, Musik −18,1, Stimme −14,7 LUFS, gesamt −13,7 vor der Lautheitsanpassung.
- **Chupacabra** `music: 2.0, sfx: 0.95, vox: 0.8`: gleiche Verhältnisse (Effekte −21,2, Musik −18,1, Stimme −14,6). Erste Fassung mit `music: 2.4, sfx: 0.8` hatte die Musik 1,5 dB zu laut und die Effekte 1,5 dB zu leise.
- **Stems messen:** `MIX_JSON='{"music":0,"voice":0}'` (nur Effekte), `'{"sfx":0,"vox":0,"voice":0}'` (nur Musik), `'{"sfx":0,"vox":0,"music":0}'` (nur Stimme), jeweils mit `--wav-only`; Abschnittspegel per Python (`wave`, Effektive Leistung je Fenster). Stille-Fenster (`cfg.mute`) muss −120 dBFS zeigen.

## Lautheit
- Ziel **−16 LUFS**, Spitze ≤ −1,5 dBFS (`bash tiktok/studio/loudnorm.sh in.mp4 out.mp4 [TP]`, zweistufig und linear; bei Spitze über −1,5 dBFS mit `TP=-2.5` wiederholen; Feinstellen mit `ffmpeg -i in.mp4 -c:v copy -af volume=0.4dB …`).
- Schnelltest ohne Video-Render: `MIX_JSON='{"music":2}' node tiktok/studio/render.js <video> --lang de --wav-only` (WAV in `tiktok/studio/out/`), messen mit `ffmpeg -i x.wav -filter_complex ebur128=peak=true -f null -`. `--audio-only` ersetzt nur die Tonspur im vorhandenen Video.
- Pegel je Schicht: `node tiktok/studio/music_stems.js`; 70-s-Hörprobe: `node tiktok/studio/music_demo.js <out.wav>`; Spektrogramm per `ffmpeg … showspectrumpic`.

## Dramaturgie des Tons ([[Story Loop]])
Vor dem Bruch **Ton wegnehmen** (0,5 bis 0,9 s Stille), dann der Schlag. Nach dem Bruch (seit 2026-12-13, ernst): `dread` leiser weiter, dahinter wächst die Heldenmusik `epic` bis zum Schlussschlag, dann warme Auflösung an der Haustür; Effekte nur ernst (Wuuusch, `punch`, `smack`, `thud`, `crash`, `boom`, Flügelschläge, Knurren). Plattenkratzer, Funk, Boing, Jubel, Sternchen-Klirren und Gummibärchen-Ploppen sind für Yusuf-Videos nicht mehr vorgesehen. Re-Hook: tiefer `stinger`, dann Abspann.

## Nachtkrapp-Fassung vom 2026-12-13 (zweite Absprache)
- **69,9 s, −16,0 LUFS, Spitze −1,8 dBFS** (TP=−2,0 nötig, bei −1,7 kam −1,4 heraus), Stille und Schwarz 39,4 bis 40,0 s. Musik-Anker im Code: Schlag bei „Nachtkrapp“ (`R1 = 4,05 s`), Höhepunkt `B7 = Szene 7 + 4,4 s` („Und dann“), `CLAP` bei „bin“, Schläge bei „Sparring“, „Tim“, „Gioh“, `KO` bei „Eins!“ (Schlussschlag auf einem Taktanfang, `sync`), danach warme Auflösung in Dur bis zum Re-Hook.
- **Stimme je Fenster (voice-only-Render):** alle 34 Untertitelfenster mit RMS 0,08 bis 0,26, kein leises Fenster.


## Groove-Musik für die Schach-Videos (2026-12-13)
`MUSIC.groove` in `tiktok/studio/sfx_groove.js` (von `sfx.js` geladen): leichte Musik mit E-Piano, weichem Bass, Fingerschnipsen, Hi-Hat, Marimba und Glöckchen, 100 bpm, C – Am – F – G. Optionen: `bpm`, `vol`, `swing`, `intro` (Takte nur E-Piano und Hi-Hat), `bass`, `melody`, `drums` (0 schaltet aus), `hits` (`[s, 'ding'|'sparkle', stärke]`), `end`, `fade`. Auf 99,7-%-Perzentil = 0,3 normiert. Messwerte der Demo: Anteil unter 120 Hz −7,7 dB, 120 bis 500 Hz −4,1 dB, 500 bis 2000 Hz −4,0 dB, 2 bis 6 kHz −16,7 dB (zu viel Bass hatte die erste Fassung: −4,7 dB unter 120 Hz).

## MUSIC.anthem (2026-12-14, `tiktok/studio/sfx_anthem.js`)
Kampfmusik für den Bruch der Horror-Stories. Ereignis `['anthem', t, dauer, { bpm: 140, vol: 1, hookBar: 2, ko: <Sekunde des Schlussschlags relativ zum Ereignis>, lock: <Sekunde, die auf einen Taktanfang fallen soll>, hits: [[s, stärke], …] }]`. Tempo wird so angepasst, dass `lock` auf einen Taktanfang fällt. Schichten: Kick, Clap auf 2 und 4, Hi-Hats, 808-Bass (vom Kick geduckt), Pad, Darbuka ab Takt 3, Lead mit Echo und Oktave ab Takt 5, Riser und Snare-Wirbel im letzten Takt, Einschlag mit A-Dur-Akkord und Glocken beim Schlussschlag. Ohrwurm: zweitaktiges Frage-Antwort-Motiv (A A B♭ A E F E C♯ / A A B♭ C♯ D C♯ B♭ A). Normiert wie die anderen Filmmusiken (p99,7 = 0,3 · vol). Test 24 s: Rechenzeit 6 s, Spitze 0,49, −21,4 LUFS allein. Die Wirkung kann Claude nicht hören, nur messen.

## Themen je Monster (2026-12-14, Wunsch des Nutzers)
- **`MUSIC.nkTheme`** (`sfx_nk.js`): Kirchenorgel (Am–Dm–E–Am, Tremulant), dazu `SFX.churchbell` bei jedem Eintrag in `hits` (starker Schlag ≥ 0,6: tiefe Glocke 98 Hz, sonst höhere). Ereignis `['nkTheme', t, dauer, { vol, arc, hits, bell }]`. Im Nachtkrapp-Video läutet sie bei jeder Nennung und Sichtung des Nachtkrapp.
- **`MUSIC.mexdark` erweitert:** `intense` (0 bis 1: Gitarre im Tremolo/Rasgueado, laute Trompete, Pauke auf der Eins, wiederkehrendes Horn-Motiv), `arc` (Lautstärke-Kurve in Sekunden ab Ereignisbeginn), `hits` (Trompetenstöße). Im **Chupacabra-Video** läuft sie **durchgehend** bis zum Bruch (`vol 0,6`, `intense 0,85`), die `dread`-Kurve wird dazu mit 0,8 skaliert; im **Nachtkrapp-Video** nur als Teaser am Ende.
- **Stems der beiden Videos (separat gemessen, vor der Lautheitsanpassung):** Musik −13,5 (Nachtkrapp) und −14,4 LUFS (Chupacabra), Stimme −15,0 und −15,1, Effekte −15,4 und −15,3. Die Mischung vor `loudnorm.sh` liegt bei etwa −14 LUFS mit Spitzen bis +1 dBFS, danach −16,0 LUFS.

## Ende des Nachtkrapp-Videos (2026-12-14, Wunsch des Nutzers)
Im Teaser und im Abspann spielen **drei Schichten zusammen**: `nkTheme` (Orgel und Glocken, große Glocke beim Aufgehen der roten Augen bei `T.mx0`, leiser Schlag im Abspann), dahinter leise `dread` (Jagdmusik, Pegel 0,3 bis 1 wie bei den Re-Hooks) und `mexdark` (mexikanisches Lied, `intense: 0.8`). Stems Fenster 68,4 bis 73,4 s: Musik allein −18,9 LUFS, Stimme −15,3, Effekte −25,2; Abspann Musik −16,1 LUFS.

## MUSIC.tuba (2026-12-14, `tiktok/studio/sfx_tuba.js`)
Leichtes, tiefes, eindringliches Tuba-Gebläse als eigene Musikschicht, rein synthetisch (obertonreiche Säge, die mit der Lautstärke heller wird, Formant um 280 Hz, Rutscher beim Ansatz, spätes Vibrato, Atemrauschen). Ereignis `['tuba', t, dauer, { mode, bpm, vol, arc, gaps, sync, until, lock, ko, fade }]`, Pegel p99,7 = 0,3 * vol wie die anderen Filmmusiken.
- **`mode: 'dread'` (Standard):** folgt den Grundtönen der Jagdmusik Takt für Takt (A, A, B, Es). Dafür **dieselben `bpm` und dieselbe `sync`-Liste wie das `dread`-Ereignis** nehmen, dann fallen die Tonwechsel auf dieselben Takte. Gleiche Grundtöne in aufeinanderfolgenden Takten werden zu einem langen Ton verbunden (langsam an- und abschwellend). `until` stoppt neue Töne (beim Bruch), `gaps` lässt Pausen (wie bei `dread`).
- **`mode: 'fight'`:** folgt der Kampfmusik `anthem` (ein Ton pro Takt, im vierten Takt B, beim Schlussschlag ein langer Ton auf A). Dafür **dieselben `bpm`, `lock` und `ko` wie das `anthem`-Ereignis** nehmen.
- **Pegel:** Standard `vol: 0.45`, in den Ahmed-Videos seit 2026-12-14 (später) **1,32 (Jagd und Teaser) und 1,1 (Kampf)**, vorher 0,6 und 0,5 (Wunsch des Nutzers „mach die Tuba lauter“, Faktor 2,2). A/B an der Musikspur allein (Nachtkrapp): unter 250 Hz ohne Tuba −19,0 LUFS, mit alter Tuba −17,8, mit neuer **−15,5**; 250 bis 1000 Hz −22,0 / −21,5 / −20,4; über 1000 Hz −23,2 / −23,4 / −24,0. Die ältere Messung unten (0,4 LU) gilt für den alten Pegel unter anderen Bedingungen. Gemessen (Videoton auf −16 LUFS): unter 250 Hz etwa 0,4 LU lauter als ohne Tuba, im Bereich 250 bis 1000 Hz etwa 0,2 LU leiser, also hörbar, aber leicht. Auf Handylautsprechern fehlt der tiefste Teil, die Obertöne tragen den Klang.
- **Nur die Tonspur erneuern:** `node tiktok/studio/render.js <video> --lang de --audio-only` ersetzt nur den Ton im vorhandenen Video (Bild bleibt), danach `bash tiktok/studio/loudnorm.sh in out -3.2` (Chupacabra brauchte TP −3,2, mit −2,3 lag die Spitze bei −1,6 dBFS).

## MUSIC.violins (2026-12-14, `tiktok/studio/sfx_violins.js`)
Geigengruppe zur Tuba (Wunsch des Nutzers: „in derselben Lautstärke ungefähr“), rein synthetisch: je Ton vier um ±10 Cent verstimmte Geigen mit eigenem Vibrato, obertonreicher gestrichener Ton (Helligkeit folgt der Stufe), Körper-Resonanzen um 300, 500 und 2800 Hz, Streichergeräusch beim Ansatz. Ereignis `['violins', t, dauer, { mode, bpm, vol, arc, gaps, sync, until, lock, ko, fade }]` mit **denselben Optionen wie `MUSIC.tuba`**; man kopiert das Tuba-Ereignis und ändert nur Name und `vol`.
- `mode 'dread'` (Standard): lange Töne in hoher Lage (Grundton ab A4, Quinte, Oktave) auf den Grundtönen von `dread` (A, A, B, Es), bei Stufe über 0,75 zusätzlich Tremolo. `mode 'fight'`: pro Takt ein Akkord (A, A, A, B), beim Schlussschlag ein langer A-Dur-Akkord.
- **Pegel angleichen:** Beide Schichten einzeln als Musikspur rendern (temporäre Kopie der Video-Datei, deren `music()` mit `.filter(e => e[0] === 'tuba')` bzw. `'violins'` endet, Stimme und Sprachdatei als Kopie unter neuem Namen, `MIX_JSON='{"voice":0,"sfx":0}' … --wav-only`), mit `ebur128` je Abschnitt messen und `vol` der Geigen nach dem Unterschied setzen (Faktor 10^(Differenz/20)). Aktuell in den Ahmed-Videos: Jagd 1,05, Kampf 0,84, Teaser 0,94 (gegen Tuba 1,32 / 1,1 / 1,32). Die Temporärdateien danach löschen.
- Rechenzeit: die Geigen brauchen etwa eine Minute für die Musikspur (additive Synthese), die Tuba 13 s.

## Effekte des Airfryer-Endes (2026-12-15, `tiktok/studio/sfx_fry.js`)
- `['airhum', t, dauer, vol, from, to]` Heißluft-Gebläse (tiefer Motorton, Luftrauschen, Tonhöhe steigt), `['basket', t, vol, closing]` Korb gleitet auf oder zu mit Klack, `['btn', t, vol]` Startknopf (Klick, Piepton), `['gdong', t, vol]` warmer Glöckchen-Akkord nach dem „Ding“.
- Musik im Chupacabra-Video: `anthem` mit Schlussschlag (`ko`) auf dem Druck auf den Startknopf, danach 2,6 s Nachklang, beim „Ding“ ein langer A-Akkord aus `tuba` und `violins` im Modus 'fight' mit `ko: 0`, zum Verteilen leise `mariachi`. Vor dem Rendern die Stems messen: nach dem Schlussschlag soll die Musik still sein, sonst klingt das Garen nicht „leise“.

## MUSIC.vibe (2026-12-15, Alltags-Folgen)
`sfx_vibe.js`, Ereignis `['vibe', t, dauer, { bpm: 105, vol, swing, intro, drums, sub, pad, keys, pump, hits: [[s, stärke]], swells: [s], end }]`. Am–F–C–G, Pad mit Sidechain-Pumpen auf dem Kick (`pump` 0,45), 808-Sub mit Gleiten und Sättigung, Klatschen, rollende Hi-Hats, Glocken-Plucks. Takt = 2,286 s bei 105 bpm; Schnitte auf Taktanfänge legen, dort `hits` und davor `swells`. Normiert wie die anderen Stücke auf p99,7 = 0,3 · vol. Vorschau Alltag 1: Musik allein −13,6 LUFS, Effekte allein −16,0 LUFS (vor der Endnormierung).

## MUSIC.salsa (2026-12-15, Horror-Stories Teil 3)
`sfx_salsa.js`, Ereignis `['salsa', t, dauer, { bpm: 176, vol, arc: [[s, stufe]], fade, clave, conga, bass, piano, guiro }]`. Am–Dm–E7–Am (je ein Takt), Clave 3–2, Conga-Tumbao, Bass-Tumbao (Vorwegnahme auf der 4), E-Piano-Montuno, Güiro. Wunsch des Nutzers: leichte Salsa-Tanzmusik die ganze Zeit unter dem Video. In Teil 3 mit 192 bpm vor dem Bruch (doppelt so schnell wie `dread`, damit die Raster passen) und 140 bpm danach (wie `anthem`), `arc` dämpft sie beim Weinen und im Kampf.

## Das Heulen von La Llorona und die Mischung (2026-12-15)
- `SFX.wail(buf, t, dur, vol, inten = 1)` in `sfx_mx.js` (neu geschrieben, Wunsch des Nutzers: viel lauter und eindringlicher): drei Stimmen, Schrei-Spitze über `inten` (1,5 = Schrei), Vibrato, Sättigung, drei Echos. Bei gleichem `vol` etwa +6,7 dB gegenüber dem alten Heulen. Ereignis: `['wail', t, dur, vol, inten]`.
- **Stolperstein der Normierung:** `renderAudioInner` berechnet `g` aus dem 99,7-%-Perzentil der **ungewichteten** Summe aus Effekten, Stimme und Musik. Wird ein Effekt lauter, sinkt `g` und damit der **ganze Rest** (Musik, andere Effekte). Nach jeder Änderung der Effektlautstärke die Stems messen (`MIX_JSON='{"voice":0,"sfx":0}' … --wav-only` für die Musik, `{"music":0,"sfx":0}` für die Stimme, `{"voice":0,"music":0}` für die Effekte) und `mix.music` und `mix.sfx` um denselben Betrag anheben (die Wichtung ändert `g` nicht, der Stem steigt exakt linear). Beispiel Teil 3: −3,2 dB, also `music` 1,12 → 1,62 und `sfx` 0,95 → 1,37.
- **Neu: `mix.duckSfx`** (Standard 0,45): wie stark die Effekte unter der Erzählerstimme absinken (1 − duckSfx · Sprachanteil). Teil 3 nutzt 0,64, damit ein sehr lautes Heulen in den Pausen wirkt und die Sprecher trotzdem zu verstehen sind. Gilt nur, wenn eine Stimme (`narr`) vorhanden ist.
- Pegelkontrolle je Szene (Stimme, Effekte, Musik in LUFS) mit `ffmpeg -ss <Start> -t <Dauer> -i <stem.wav> -filter_complex ebur128`.
