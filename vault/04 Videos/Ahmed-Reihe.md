---
tags: [video, ahmed, reihe]
status: Regeln der Reihe (2026-12-13), Folge 3 steht fest (La Llorona)
---
# Ahmed-Reihe

Tägliche Reihe über **Akh Ahmed** und ein Monster pro Folge. Allgemeine Regeln und Look: [[Regeln des Nutzers]], erste Folge: [[Yusuf und der Nachtkrapp]], Übersicht: [[Videos Übersicht]], Arbeitsablauf: [[Arbeitsablauf]].

## Regeln (2026-12-13, Wunsch des Nutzers)
- **Jede Folge hat ein Monster, das auf einer echten Legende beruht** (Herkunft mit Quelle, nichts erfinden, Unsicheres als nicht belegt markieren).
- **Teaser:** Das Monster der nächsten Folge wird am Ende der Folge davor kurz angeteasert, so wie La Llorona am Ende der Chupacabra-Folge. In der nächsten Folge kommt genau dieses Monster vor.
- **Qualität wie bisher:** Akh Ahmed, Bruch bei etwa Sekunde 40 (ernst, kein Cut, dritte Person ab 40 s, Erzähler er/sie ab 40 s), eigene SVG-Zeichnung ohne fal.ai, Länge 60 bis 70 s, Deutsch, zwei Stimmen (Erzähler und Akh Ahmed), Story-Loop nach `.claude/skills/story-loop/SKILL.md`.
- **Ablauf pro Folge:** Der Nutzer wählt aus den Morgen-Vorschlägen, Drehbuch kommt zur Freigabe, erst danach wird gebaut.

- **Wortschatz:** Jugendsprache und Slang für Akh Ahmed in [[Slang für Akh Ahmed]].

## Reihe „Horror-Stories“ mit Nummern (2026-12-14, Wunsch des Nutzers)
- Die Ahmed-Videos sind eine Reihe namens **Horror-Stories**. **Jedes Video wird nummeriert: Teil 1, 2, 3 …**, **im Bild und auf dem Cover (Thumbnail)**, damit man es sieht.
- **Im Bild:** Plakette „HORROR-STORIES · TEIL n“ oben mittig, durchgehend sichtbar (`series: { label: 'HORROR-STORIES', part: n }` in `histVideo`, `styles/hist.js`). Mit `NO_SERIES=1` beim Rendern wird sie weggelassen (für Cover-Standbilder).
- **Cover:** `node tiktok/studio/cover_ahmed.js <standbild.png> <teil> "<MONSTERNAME>" <ausgabe.png>`, fertige Cover in `tiktok/thumbs/` (`ahmed_teil1_nachtkrapp.png`, `ahmed_teil2_chupacabra.png`). Wichtiges liegt in der Mitte, weil das TikTok-Profilraster 3:4 oben und unten je 240 px abschneidet.
- **Neue Folgen immer mit Nummer anlegen** (nächste: Teil 3 = La Llorona). Vorschlag für die Beschreibung: beginnt mit „Horror-Stories Teil n“ (nicht abgesprochen).

## Folgen
| Nr | Monster | Herkunft der Legende | Stand |
|---|---|---|---|
| Teil 1 | Nachtkrapp | Sage aus Süddeutschland und Österreich | gebaut, nicht gepostet |
| Teil 2 | Chupacabra | Berichte seit den 1990er Jahren (Puerto Rico), nach meinem Wissen, nicht neu geprüft | gebaut, nicht gepostet |
| Teil 3 | La Llorona | mexikanische Legende, die weinende Frau am Ufer (am Ende von Folge 2 angeteasert) | Monster steht fest, Drehbuch offen |
| Teil 4 | offen | Der Nutzer wählt aus den Morgen-Vorschlägen, Teaser kommt ans Ende von Folge 3 | offen |

## Offene Punkte
- Bei jeder Folge muss das nächste Monster schon gewählt sein, damit der Teaser am Ende stehen kann. Die Morgen-Vorschläge gelten deshalb immer für die **übernächste** Folge.
- Kanalname und Buffer-Verbindung des Ahmed-Kanals, POV in der Beschreibung (siehe [[Offene Fragen]]).

## Morgen-Vorschläge 2026-12-14 (für Folge 4, Teaser am Ende von Folge 3 La Llorona)
Noch nicht gewählt. Nicht erneut vorschlagen, solange sie offen oder gewählt sind.
- **Krampus** (Alpenbrauch rund um den 5. Dezember, Krampusnacht und Krampuslauf in Österreich, Bayern und Nachbarländern; bezeugt ab dem 16. Jahrhundert, ein vorchristlicher Ursprung ist umstritten). Zeichenaufwand: neues Monster (Hörner, Zottelfell, Ketten, Rute), Straße wiederverwendbar, Schnee neu.
- **Bestie von Gévaudan** (historisch: Frankreich, 1764 bis 1767, Margeride-Gebirge; Opferzahl je nach Quelle etwa 60 bis über 100, Jäger Jean Chastel erlegte am 19.06.1767 ein großes Tier, Historiker halten mehrere große Wölfe für wahrscheinlich). Aufwand: vierbeiniges Monster, evtl. teilweise vom Chupacabra übernehmbar (noch zu prüfen).
- **Wendigo** (Überlieferung algonkinsprachiger Völker wie Ojibwe und Cree: Winter, Hunger, Gier; das moderne Hirschschädel-Bild stammt aus der Popkultur). Respekt: ernstes Wesen dieser Völker, Herkunft im Video nennen, kein Witz. Aufwand: Abwandlung mit Geweih.
Quellen: history.com (Krampus), Wikipedia (Krampus, Beast of Gévaudan), Smithsonian Magazine (Gévaudan), Canadian Encyclopedia (Windigo).

## Stand 2026-12-14: Stimmen, Chupacabra-Zeilen und Kampfmusik (Umbau läuft)
- **Akh Ahmed spricht mit Marek** (ElevenLabs „Marek – Rough, Dry & Direct“, `VatflTWtrbEh3nBzvwpy`, rau; Wunsch des Nutzers „die Stimmen sollen rauer sein“, Entscheidung „marek ist gut“). Die Clips liegen fertig in `tiktok/voice/` (Nachtkrapp y1 bis y4, Chupacabra y1, y2, y3, y5), die Wortzeiten stehen in den `_clips.json`.
- **Chupacabra, neue Zeilen** (Wunsch des Nutzers, die Suplex-Zeile wird nicht mehr gesprochen, das Suplex-Bild bleibt): „Dieser Hund, dieser Gundi. Was will der mir?“, „Ich war zwei, drei Jahre in Dagestan.“ (Suplex-Bild bei „Dagestan“), „Ich putz mit dem den Boden. Dieser Scheißhund, dann frittier ich den.“ (Wurf bei „den“), „Zweihundert Meter. Geschafft.“ Die Zeilen mit „Suplex“ und „Hundebraten“ sind raus.
- **Kampfmusik ab dem Bruch** (Wunsch des Nutzers: eindringlich, cool, Ohrwurmpotenzial, dauerhaft bis zum Schlussschlag): neues `MUSIC.anthem` in `tiktok/studio/sfx_anthem.js` (140 bpm, vier Schläge auf dem Boden, 808-Bass, Darbuka, Ohrwurm-Motiv in A-phrygisch-dominant, Riser und Snare-Wirbel vor dem Schlussschlag, Einschlag mit A-Dur). Sie ersetzt `epic` in beiden Videos, die Grusel-Schicht `dread` läuft danach nur noch leise (0,12 bis 0,15).
- **Erzähler:** soll ebenfalls anders und rauer klingen als Mike. Drei Proben (Spooky Spencer, Leonard Berger, Lazarus) sind beim Nutzer, die Wahl ist offen. Erst danach werden alle Erzählerclips neu erzeugt, die Szenenzeiten (`T`, `C`, `D`) neu abgestimmt und beide Videos gerendert. Bis dahin sind die ausgelieferten mp4 die alten.
- **Plakette und Cover:** „HORROR-STORIES, Teil n“ im Bild (`cfg.series`, bei Render mit `NO_SERIES=1` aus) und Cover-Dateien in `tiktok/thumbs/` (`node tiktok/studio/cover_ahmed.js <Standbild> <Teil> "<NAME>" <Ausgabe>`, Verlauf von unten deckt die Untertitel ab).

## Umbau mit Tim Gioh (Wunsch des Nutzers 2026-12-14, Stand: **beide Videos umgesetzt und gerendert, nicht gepostet**)
- **Tim Gioh ist Akh Ahmeds Partner („wie Batman und Robin“)** und kommt in **beiden Videos von Anfang an** mit vor. Er wird **einmal beim Namen genannt** (Schreibweise **Tim Gioh**). Akh Ahmed bleibt der Held der Reihe, Tim Gioh hält ihm den Rücken frei.
- **Bruch ab 40 s ändern:** kein kompletter Umschwung mehr. Es bleibt ernst und spannend, die Spannung geht **nicht ganz raus**. Es wird ein echter **Kampf**, das Monster wehrt sich, am Ende **besiegen beide es gemeinsam**.
- **Nachtkrapp-Video (Teil 1):** am Ende ein **Teaser auf den Chupacabra** (Teil 2) mit der mexikanischen Musik. Sonst bleibt das Video, wie es ist.
- **Cover:** auf beiden Covern **Akh Ahmed und Tim Gioh zusammen**.
- **Eigene Musik je Monster:** **Chupacabra** bekommt ein eindringliches **mexikanisches** Thema (auch beim Teaser am Ende des Nachtkrapp-Videos). Der **Nachtkrapp** bekommt ein eindringliches, **deutscher klingendes** Thema (Orgel, Glocken, Moll), das **jedes Mal läutet, wenn der Nachtkrapp genannt oder gesehen wird**, zusätzlich zur Kampfmusik.
- **Figur:** `NK.tim` (Nahbild) und `NK.timRunner` (Läufer) in `tiktok/studio/styles/toon_nk9.js`, Probe `videos/tim_look.js`. Erkennungsmerkmale: kurzes braunes Haar mit Fade, schwarze Kopfhörer mit **orangefarbenem Band**, graue Kapuzenjacke. Cartoon, kein Foto nachgezeichnet, keine Marken oder Sponsor-Logos. Die Fotos des Nutzers liegen nicht im Repo.
- **Echte Person (Streamer):** TikTok erlaubt „Humor or art, such as a spoof“, verbietet Herabwürdigung, Straftat-Bezug und erfundene Äußerungen oder Werbung (siehe `Kanäle und Posting`). Deshalb: nur positiv und heldenhaft darstellen, keine Nachahmung seiner Stimme (Tim bekommt eine andere, generische Stimme), kein Produkt-Bezug. Vor dem Posten die Erlaubnis von Tim Gioh einholen ist ratsam (Recht am eigenen Bild und Name als Klickköder), das entscheidet der Nutzer.
- **Offen:** Erzählerwahl (3 Proben beim Nutzer, vorläufig bleibt **Mike**).
- **Grenze bei Tim Gioh (2026-12-14):** Der Wunsch, die Figur „dicker, mit Doppelkinn und wie ein kleines Mädchen“ zu zeichnen, wurde nicht umgesetzt. Tim Gioh ist eine echte Person, und eine Darstellung, die sich über Körper oder Geschlechtsausdruck lustig macht, wäre Herabwürdigung (TikTok: „A public figure being degraded, harassed …“ ist nicht erlaubt). Er bleibt heldenhaft, wie in der Look-Probe. Für beliebige Körperformen und Gesichter eignet sich eine **erfundene Figur** ohne echtes Vorbild.
- **Look von Tim Gioh nach dem Foto des Nutzers (2026-12-14, „so soll er aussehen, genauso“):** rundes, breites Gesicht mit hoher Stirn und runden Wangen, kurzes dunkelbraunes Haar mit ausrasierten Seiten, oben nach hinten gekämmt, freundliches Schmunzeln mit geschlossenem Mund, kräftige Brauen, schmale freundliche Augen, helle Haut. Die **Kopfhörer hängen jetzt um den Hals** (oranges Band sichtbar), damit die Frisur zu sehen ist (`phones: 'head'` setzt sie wieder auf). Es ist eine gezeichnete Annäherung im Toon-Stil, kein Foto-Nachbau, und **ohne Übertreibung** (kein Spott). Das Foto liegt nicht im Repo.
- **Tim Gioh: Look nach dem Vorbild (2026-12-14):** Erste fal.ai-Fassung („schmales kantiges Gesicht“) vom Nutzer verworfen („So sieht er nicht aus“). Zweite Runde mit strengerem Prompt (breites rundes volles Gesicht, weicher Kiefer, kleine schmale Augen, kräftige Brauen, Haare oben nach vorn und hoch gekämmt, Seiten kurz, dunkelgrauer Hoodie, Kopfhörer mit orangem Band um den Hals, keine Schraffur im Gesicht, freundlich und nicht übertrieben); der Nutzer wählte **Fassung B** („Das in der Mitte ist gut“). Danach `NK.tim` in `styles/toon_nk9.js` danach neu gezeichnet: breiterer Kopf mit Ohren, Haarschwung mit hohem Ansatz, tiefere kräftige Brauen, kleinere Augen, dunkler Hoodie (`TC.hood`), kürzerer Hals, Kopfhörer weiter oben. fal.ai-Bilder und das Foto liegen nur im Arbeitsordner, nicht im Repo. Offen: Freigabe des Looks, dann Umbau beider Videos.

### Umsetzung (2026-12-14, nach „Setzt ihn so in beide Geschichten ein, Rest machst du alles ohne fal.ai“)
- **Look-Freigabe:** Tim nach der zweiten fal.ai-Probe (Fassung B), dann in `NK.tim` als SVG neu gezeichnet. Die Videos selbst entstehen **ohne fal.ai** (nur das Gesicht der Look-Probe kam von dort, etwa 16 ¢ für drei Proben).
- **Tims Stimme:** Timon – Energetic & Clear (`0i5UT3fATBWphA0jBZug`), zwei kurze Zeilen: „Ich hab deinen Rücken, Ahmed.“ und „Zusammen, Bruder.“ Die Clips `t1`, `t2` und der Erzählerclip „Sie ballten die Fäuste.“ gelten für **beide** Videos (aus dem Nachtkrapp-Video in das Chupacabra-Video kopiert, kostenlos).
- **Name (Stand 2026-12-14, spätere Änderung „Sag am Anfang Akh Ahmed und Tim Gioh“):** Der Erzähler nennt **beide Namen gleich am Anfang beider Videos**: „Akh Ahmed und Tim Gioh rannten um ihr Leben.“ (neuer Clip `yusuf_head_ahmed_tim.mp3`, Mike, 30 Credits, ein Take für beide Videos, eingesetzt mit `tiktok/studio/head_splice.py`). Im Nachtkrapp-Video nennt ihn zusätzlich Akh Ahmed in seiner diktierten Zeile („Sparring mit Tim Gioh“). Die zweite Nennung im Chupacabra-Video („Neben ihm stand Tim Gioh.“, Clip `n1b`) ist **wieder gestrichen**. Der folgende Satz „Hinter ihm: der …“ ist unverändert (gesprochen „ihm“, also Akh Ahmed), „Hinter ihnen“ bräuchte einen neuen Clip.
- **Ablauf ab 40 s (beide Videos):** Akh Ahmed öffnet die Augen, das Monster wehrt sich (Nachtkrapp mit der Vogelkralle, Chupacabra mit einem Fellarm mit Krallen, `NK.talon` mit Option `arm`), Tim schlägt sie bei „Rücken“ los, beide ballen die Fäuste, schlagen zu und besiegen das Monster. Kein Humor, die Spannung bleibt.
- **Nachtkrapp-Video (Teil 1):** **81,4 s**, 16 Szenen, −16,0 LUFS, Spitze −2,7 dBFS, 75,9 MB. Eigene Musik `MUSIC.nkTheme` (Orgel, Glocken: läutet bei jeder Nennung und Sichtung des Nachtkrapp, `sfx_nk.js`). Ende: Teaser auf den Chupacabra mit der mexikanischen Musik (`mexdark`).
- **Chupacabra-Video (Teil 2):** **79,7 s**, 16 Szenen (neue Szene 10b: der Chupacabra schlägt zurück), −16,0 LUFS, Spitze −2,1 dBFS, 63,7 MB. Eigene mexikanische Musik **durchgehend** bis zum Bruch (`mexdark` mit `intense`, `arc`, `hits`), danach `anthem`. Teaser auf Teil 3 (La Llorona) bleibt.
- **Cover:** Standbilder aus `videos/cover_ahmed_tim.js` (Akh Ahmed und Tim vorn, Monster dahinter), dann `cover_ahmed.js`: `tiktok/thumbs/ahmed_teil1_nachtkrapp.png`, `ahmed_teil2_chupacabra.png`.
- **Länge:** Beide Videos sind durch Tim und den Kampf zu zweit etwa 11 bis 12 s länger als vorher (vorher 69,9 s und 68,2 s). Bei Bedarf lässt sich Szene 10b oder die Schwebe-Phase in Szene 12 kürzen.
- **Offen:** Erlaubnis von Tim Gioh vor dem Posten (Entscheidung des Nutzers), Kanal und Kanalname, „POV“ in der Beschreibung.
