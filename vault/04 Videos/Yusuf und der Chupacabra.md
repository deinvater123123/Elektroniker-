---
tags: [video, yusuf, chupacabra]
status: fertig (nicht gepostet)
updated: 2026-12-13
---
# Yusuf und der Chupacabra (Video 2 der Serie)

**Auftrag des Nutzers (2026-12-12):** „Hier wird Yusuf in Mexiko von einem Chupacabra verfolgt. Und macht das direkt fertig auf 1 Minute. Nutzt auch direkt schon 11 Labs. Es gibt einmal den Erzähler und dann gibt es noch die Stimme von Yusuf.“ Also ohne Zwischenfreigabe: Drehbuch nach [[Story Loop]], dann direkt Vollvideo (60 s, Deutsch, zwei Stimmen). Gleicher Look und gleiche Technik wie [[Yusuf und der Nachtkrapp]].

**Dateien:** Szenen `tiktok/studio/videos/yusuf_chupacabra.js`, Zeichenhelfer `styles/toon_nk4.js`, `toon_nk5.js` und `toon_nk7.js` (Neufassung: Dachlauf, Ringer-Fäuste, helle Sackgasse, Grill, Sandwich, Nacht-Haustür; [[Zeichenhelfer toon_nk]]), Effekte und Musik `sfx_mx.js` ([[Ton und Musik]]), Drehbuch `tiktok/scripts/yusuf_chupacabra_drehbuch.md`, Sprechertext `tiktok/scripts/yusuf_chupacabra_de.txt`, Stimmen `tiktok/voice/yusuf_chupacabra_de*` ([[Stimmen mit ElevenLabs]]), fertiges Video `tiktok/videos/yusuf_chupacabra_de.mp4` (50,1 MB, GitHub warnt ab 50 MB).

## Neue Richtung (Wunsch des Nutzers, 2026-12-13)
Nach dem Bruch **nicht komisch**, die Story bleibt ernst. Yusuf ist auf einmal ein **Macher** und besiegt den Chupacabra. **Kein kompletter Cut:** dieselbe dunkle Mauer mit dem Tor, das Licht nur **minimal heller**, der Chupacabra sieht **unverändert** aus (schwarz, Stacheln, rote Augen) und wird von Yusuf fertig gemacht. **Umgesetzt am 2026-12-13** (Szenen 9 bis 11 neu, Stimme von Yusuf tiefer, die Haribo-Zeile ist raus, „Akh“ und „Gundi“ bleiben). **Grill und Sandwich entfallen**: Sie wechseln die Szene und sind komisch, passen also nicht zur neuen Regel („dieselbe Szene, nicht lächerlich“). Der Suplex bleibt, dazu kommt am Ende von „Gundi“ ein zweiter Wurf (hochheben und zu Boden schmettern). Falls der Nutzer Grill und Sandwich ernst oder doch komisch zurückhaben will: Fassung vom 2026-12-12 im Git-Verlauf (Commit `9541325`, siehe [[Offene Fragen]]).

## Legende (vorsichtig, nichts erfinden)
Der Chupacabra („Ziegensauger“) ist eine **Legende**: Er wurde erstmals 1995 aus Puerto Rico gemeldet und später aus Mexiko und dem Süden der USA, meist nach toten Nutztieren (Ziegen). Beschreibungen schwanken (aufrecht gehendes Reptilienwesen mit Stacheln, oder kahles hundeähnliches Tier). Im Video als Legende kennzeichnen, keine Tatsachen behaupten.

## Neufassung (Wunsch des Nutzers, 2026-12-12)
Die erste Fassung (Fiesta, Piñata, Kojote) ist abgelöst. Die Wünsche des Nutzers: **dasselbe Setting wie davor, nur ein bisschen heller, kein Boxring**; **Yusuf ist Ringer** (er „ringt“ statt zu boxen); nach dem Chupacabra gibt er ihm einen **Suplex**, **grillt** ihn und macht ein **Sandwich** aus ihm; er benutzt wieder **„Akh“ und „Gundi“** und sagt **„Hart auf hart hol ich Haribo, mein Rücken“** (der Nutzer sagte „Tim Gioh seinen Rücken“, gedeutet als dieselbe Zeile, siehe [[Offene Fragen]]); der Chupacabra darf **am Anfang nicht in der Luft schweben**; bei **jeder Nennung von „Chupacabra“** soll **ganz leise, minimale, leicht mexikanische, trotzdem bedrohliche Musik** ertönen. **Stand 2026-12-13:** Grill, Sandwich und die Haribo-Zeile sind wieder gestrichen (siehe „Neue Richtung“); Ringer, Suplex, „Akh“, „Gundi“, kein schwebender Chupacabra am Anfang und die leise mexikanische Musik bleiben.

## Aufbau (fertig, 14 Szenen, 62,6 s, Neufassung 2026-12-13)
Zeiten sind die tatsächlichen nach der Stimme ([[Stimmen mit ElevenLabs]]); Schlüsselzeiten stehen in der Tabelle `T` der Video-Datei (`ring9`, `sp10`, `f11`).

| Nr | Zeit (s) | Schritt | Bild | Text |
|---|---|---|---|---|
| 1 | 0,00–6,77 | Stakes | Dorfgasse, riesiger Mond, Papel picado; der Chupacabra **rennt auf dem Dach rechts** vor dem Mond (Füße auf dem Dach, `MX.roofRun`), Yusuf rennt unten; bei „Chupacabra“ (5,1 s) Nahaufnahme mit Negativ-Blitz | Erzähler: „Mexiko. Mitternacht. Yusuf rannte um sein Leben. Hinter ihm: der Chupacabra.“ |
| 2 | 6,77–11,58 | Big Question | Yusuf von vorn, Tasche mit **roten Ringerstiefeln** (gepflanzt, `NK.item = 'boots'`), Abuelas Haus am Ende der Gasse; ab „Schafft er es?“ der nahende Chupacabra | „Noch zweihundert Meter bis zum Haus von Abuela Rosa. Schafft er es?“ |
| 3 | 11,58–18,37 | Mini-Frage: Wo sind die Ziegen? | Ziegen im Mondlicht, bei „verstummen“ (14,7 s) leerer Pferch mit Glocke, bei „Chupacabra“ rote Augen im Dunkeln; Musik und Effekte brechen ab | „Abuela sagte immer: Wenn nachts die Ziegen verstummen, ist der Chupacabra nah.“ |
| 4 | 18,37–23,51 | Mini-Frage: Was raschelt? | Kakteenfeld, rote Augen, bei „Stacheln“ Stachelsalve auf die Kamera | „Etwas raschelte zwischen den Kakteen. Dann flogen Stacheln.“ |
| 5 | 23,51–30,02 | Mini-Frage: Wohin? | Dorfplatz, Dachkante mit Krallen, Maul auf, Sprung, Landung | „Er rannte über den Dorfplatz. Eine Abkürzung. Doch der Chupacabra wartete schon.“ |
| 6 | 30,02–35,09 | Mini-Frage: Und jetzt? | Lehmmauer, verriegeltes Tor, Tasche fällt (Stiefel), Stachel-Schatten wächst | „Eine Mauer. Kein Ausweg. Heißer Atem im Nacken.“ |
| 7 | 35,09–39,40 | Höhepunkt | riesiges Maul, Yusufs Augen mit roter Spiegelung (Lider zu), Maul rast auf die Kamera | „Das Maul öffnete sich. Yusuf schloss die Augen. Und dann …“ |
| 8 | 39,40–40,00 | Bruch | Schwarz, **0,6 s völlige Stille** (`cfg.mute`) | – |
| 9 | 40,00–45,13 | **Head Fake** (Ego) | **dieselbe dunkle Mauer mit dem Tor (`MX.wall`), nur minimal heller**; der Chupacabra (`MX.chupaFront`, unverändert, rote Augen) stürzt heran; bei „zwei“ stoßen Yusufs Ringer-Fäuste (`NK.fists`, über dem Untertitel) zusammen, er zuckt zurück | Yusuf (tief): „Digga, der kann *mir gar nichts.* Ich ring schon seit *zwei Jahren.*“ |
| 10 | 45,13–48,20 | Auflösung 1 | Hände packen zu, bei „Suplex“ hebt Yusuf ihn nach oben aus dem Bild, er kracht von oben auf den Boden (dunkler Staub, Negativ-Blitz, Schlagstrahlen, kein Text) | Yusuf: „Das gibt einen *Suplex!*“ |
| 11 | 48,20–52,67 | Auflösung 2 | er rappelt sich auf, bei „Akh“ packt Yusuf zu, hebt ihn hoch und schmettert ihn am Ende von „Gundi“ zu Boden, die roten Augen erlöschen (derselbe Ort, ernst) | Yusuf: „Ich bin doch ein *Akh* und das ist ein *Gundi.*“ |
| 12 | 52,67–56,16 | Antwort | Abuelas Haustür **bei Nacht** (`MXB.abuelaNight`), Tür geht auf, warmes Licht, Yusuf lächelt | Yusuf: „Zweihundert Meter. *Geschafft.*“ |
| 13 | 56,16–58,82 | **Re-Hook** | wieder dunkel: Fluss, Nebel, La Llorona am Ufer hebt den Kopf, kalte Augen | Erzähler: „Doch vom Fluss hörte man ein *Weinen.*“ |
| 14 | 58,82–62,60 | Abspann | Schwarz, zwei kalte Augen, Herzschlag, ohne Kanalname | „Folge mir für Folge *drei.*“ |

**Gepflanzt und zurückgeholt:** Ringerstiefel an der Tasche (Szene 2, 6) → Yusufs Ringer-Fäuste (9 bis 11); das Tor der Sackgasse (6) → derselbe Ort, minimal heller (9 bis 11); der Chupacabra als schwarze Silhouette mit roten Augen (1, 7) → derselbe Chupacabra, unverändert, am Ende am Boden.

## Ton
- 0 bis 39,4 s `MUSIC.dread` mit Spannungsbogen, Treffern auf den Schlüsselwörtern und Shepard-Tönen, **Stille bei „verstummen“** (Musik −61 dBFS, Effekte −39 dBFS, nur die Stimme).
- 39,4 bis 40,0 s völlige Stille (gemessen −120 dBFS, `silencedetect`: Stille von 39,403 s bis 39,995 s).
- **Bei jeder Nennung von „Chupacabra“** (5,13 s, 15,66 s, 26,78 s) spielt ca. 5 s lang `MUSIC.mexdark` (Wunsch des Nutzers: ganz leicht im Hintergrund, minimal, leicht mexikanisch, trotzdem bedrohlich): a-Moll, andalusische Kadenz Am–G–F–E in Sechser-Takten (3+3), Nylongitarre im Arpeggio (Karplus-Strong), tiefer Zupfer auf der Eins, ferne gedämpfte Trompete mit Halbtonfall (b–a, dann e), leises Güiro-Schaben, weicher Einsatz, langes Ausklingen; `vol: 0.42` (Spitze etwa 0,13, also deutlich unter `dread`).
- **Ab 40 s:** `dread` läuft leise weiter (Intensität 0,3 bis 0,42, beim Schlussschlag abgeschnitten), dahinter wächst **`MUSIC.epic` als Heldenmusik** (Höhepunkt beim Schlussschlag bei 51,45 s auf einem Taktanfang, danach warme Auflösung in Dur an Abuelas Tür). Effekte ernst: Wuuusch, Schläge, Aufprall (`boom`, `punch`, `thud`, `crash`), Knurren und Zischen des Chupacabra; **kein** Plattenkratzer, Mariachi, Boing, Zischen vom Grill und Gummibärchen-Klirren mehr. Szene 13: `dread` mit Klagegesang (`wail`). `MUSIC.mariachi` und die Grill-/Sandwich-Zeichenhelfer bleiben im Code, werden aber nicht mehr benutzt.
- Mischung `music: 2.0, sfx: 0.95, vox: 0.8`; fertig **−16,0 LUFS**, Spitze **−1,8 dBFS** (zweite Anpassung mit `TP=-2.0`, die erste hatte −1,5), LRA 2,8 LU (gemessen). Musik allein: vor dem Bruch −14,0 LUFS, danach −14,1 bis −16,5 LUFS. Yusufs Stimme liegt in allen Sprechfenstern (RMS 0,11 bis 0,22), die Pause bei 39,45 bis 39,95 s ist still (0,0000). Schwarz 39,4 bis 40,0 s (`blackdetect`), Stille 39,4 bis 39,995 s (`silencedetect`). `mexdark` vor 40 s unverändert (etwa 8 dB unter `dread`, etwa 10 dB unter der Stimme).

## Stimmen und Kosten
Erzähler „Mike“ (`zfc8CJQpe8Kqyl0vvCzo`) in zwei Clips (Szenen 1 bis 7, Szenen 13 und 14, unverändert von der ersten Fassung), Yusuf jetzt mit der tieferen Stimme **„Elias – Deep“** (`NFCTs2PEwMqIpAIvfdnd`, vorher „Timon“ `0i5UT3fATBWphA0jBZug`) in vier Clips (`y1`, `y2`, `y3`, `y5`: Szenen 9 bis 12; `y4`, die Haribo-Zeile, ist entfallen). Gesprochen wurde „Tschupakabra“, „Abwela“, „Ach“ für „Akh“. Erste Fassung **467 Credits (≈ 9,3 ¢)**, Neufassung vom 2026-12-12 **214 Credits (≈ 4,3 ¢)**, neue Elias-Clips vom 2026-12-13 zusammen mit denen des Nachtkrapp etwa **185 Credits (≈ 3,7 ¢)** (darunter ein verworfener Testclip), jeder einmal erzeugt; fal.ai nicht benutzt, also keine Bildkosten.

## Entscheidungen
- Der feste Spruch der Serie: „Digga, der kann mir gar nichts. Ich ring schon seit zwei Jahren.“ (Yusuf ist hier Ringer; im Nachtkrapp-Video boxt er zwei Jahre). „Akh“ und „Gundi“ bleiben.
- Der Chupacabra wird nur als **Legende** erzählt („Abuela sagte immer …“). La Llorona ist nur Teaser.
- „Hart auf hart hol ich Haribo, mein Rücken“ (Gummibärchen, Sandwich) ist seit 2026-12-13 **gestrichen** (Wunsch des Nutzers: „macht das mit Haribo raus“). Der Nutzer hatte „Tim Gioh seinen Rücken“ gesagt, das galt als dieselbe Zeile und fällt ebenfalls weg.
- Der Chupacabra bleibt in allen Szenen **unverändert** (schwarz, Stacheln, rote Augen); die türkis-alberne Fassung (`MXB.sillyChupa`) ist raus.
- Abspann ohne Kanalname, ohne „POV“ in der Beschreibung (Kanal für die Serie noch offen, [[Offene Fragen]]).

## Status
- 2026-12-12: Drehbuch, Stimmen, Zeichenhelfer, Ton und Video fertig, gepusht (Commit `595f515`), dem Nutzer geschickt. **Nicht gepostet**, Posting nur auf Wunsch.
- 2026-12-12 (später): **Neufassung fertig** (Wünsche des Nutzers, siehe oben): 66,0 s, 15 Szenen, −16,0 LUFS, Spitze −1,7 dBFS, Schwarz und Stille 39,403 bis 39,996 s (`silencedetect`), Schwarzbild 39,4 bis 40,0 s (`blackdetect`). Kosten der Neufassung: vier neue Yusuf-Clips (214 Credits ≈ 4,3 ¢), keine Bildkosten. Dem Nutzer geschickt, **nicht gepostet**.
- **2026-12-13: Umbau nach der neuen Regel:** Szenen 9 bis 11 ernst (dieselbe dunkle Mauer minimal heller, Chupacabra unverändert, Suplex und Schmetterwurf), Grill, Sandwich und Haribo-Zeile gestrichen, Stimme von Yusuf tiefer, Heldenmusik (`epic`) hinter dem Grusel. **62,6 s**, 14 Szenen, −16,0 LUFS, Spitze −1,8 dBFS, 47,3 MB. Dem Nutzer geschickt, **nicht gepostet**.
