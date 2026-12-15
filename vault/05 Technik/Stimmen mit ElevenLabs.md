---
tags: [technik, stimme, elevenlabs]
updated: 2026-12-13
---
# Stimmen mit ElevenLabs

Der **ElevenLabs-Connector** funktioniert ohne API-Schlüssel (der Nutzer hat kein Schlüsselformular ausgefüllt, **nicht erneut anfragen**; der direkte API-Weg über `api.elevenlabs.io` ist gesperrt). Tarif Starter, 40.000 Credits im Monat (`account_get_usage` zeigt den Rest).

## Regeln
- Die Tools sind „deferred“: erst `ToolSearch` mit `select:mcp__Elevenlabs_MCP__creative_generate_speech,mcp__Elevenlabs_MCP__creative_get_flow_run_status,mcp__Elevenlabs_MCP__creative_list_voices,mcp__Elevenlabs_MCP__creative_transcribe_audio,…`.
- **Immer erst `estimate_only`**, dann den Preis nennen. **Einen Erzeugungsaufruf nie wiederholen** (ein zweiter Aufruf berechnet ein zweites Mal). `generations_count` auf dem Standard lassen.
- Eine `voice_id` nur aus `creative_list_voices` oder vom Nutzer, nie aus dem Gedächtnis; die gewählte Stimme beim Namen nennen.
- Danach `creative_get_flow_run_status` mit `flow_id` und `session_ids` abfragen (Wartezeit `poll_after_seconds`) bis `all_completed`, die MP3 von `elevenlabsusercontent.com` laden (Host ist freigegeben) nach `tiktok/voice/`.

## Stimmen
- **Erzähler:** Voice-ID `zfc8CJQpe8Kqyl0vvCzo` (die Stimme des Nutzers), Modell `eleven_v4`.
- **Yusuf (seit 2026-12-13):** „Elias – Deep“, Voice-ID `NFCTs2PEwMqIpAIvfdnd` (tiefere deutsche Männerstimme, Wunsch des Nutzers: „Yusuf soll eine tiefere Stimme bekommen“), Modell `eleven_v4`. Vorher „Timon – Energetic & Clear“ (`0i5UT3fATBWphA0jBZug`, jung und energisch). Im Sprechtext steht „Ach“, im Untertitel „Akh“, damit die Stimme das Wort sicher ausspricht (nicht gehört, Claude kann nur messen).
- **Kosten:** Erstfassungen: Nachtkrapp 439 Credits (≈ 8,8 ¢), Chupacabra 467 Credits (≈ 9,3 ¢, Flow `QgrRlaGk8iuU1DIGLqyF`). Neufassung 2026-12-13: nur Yusufs Zeilen neu, zusammen etwa 185 Credits (≈ 3,7 ¢) für beide Videos, einschließlich eines verworfenen Testclips; der Erzähler blieb gleich. Jede Zeile einmal erzeugt, nichts wiederholt.

## Gefühl über Tags
`[mysteriously] [softly] [sad] [nervous] [breathless] [trembling voice] [cautiously] [dramatically] [warmly] [exhales]`, „…“ für Pausen. Die Tags werden nicht gesprochen (≈ 0,05 bis 0,1 s pro Tag in den Wortzeiten), `[exhales]` wird als Atemgeräusch gespielt. Vor dem Ausrichten Tags aus den Wortzeiten entfernen. Zahlen im Sprechtext **ausschreiben** („zweihundert“, „zwei Jahre“), damit Wortzahl und Untertitel zusammenpassen.
Tempo ≈ 2,6 Wörter pro Sekunde (≈ 155 Wörter pro Minute); ist der Text zu lang, wird das Video länger als geplant.

## Wortzeiten und Einbau
1. Sprechtext je Szene aus den Untertiteln (`node tiktok/studio/dump_captions.js <video> de <out.json>`), Szenen in Blöcken.
2. Wortzeiten: **`creative_transcribe_audio`** mit `connect_from` = Node der Sprachausgabe (0 Credits), liefert `words` mit `start`/`end`. PocketSphinx (`add_voice.sh`) geht nur für Englisch.
3. `WORDS_JSON=<datei> python3 -I tiktok/studio/align_voice.py <voice16.raw> <caps.json> <voice.json> <quelle.mp3> <gesamtlänge>` erzeugt `tiktok/voice/<video>_de.json` (Szenenlängen, Segmente, Untertitelzeiten). Die Zahl der Wortzeiten muss der Zahl der Wörter in den Untertiteln entsprechen.
4. Rendern: `node tiktok/studio/render.js <video> --lang de` (liest die JSON automatisch). Pausen steuert `voice.pause` (Gewichte pro Szene), Abstand Szenenstart → erstes Wort `voice.firstWord`.

## Zwei Stimmen in einem Video (Nachtkrapp, Chupacabra)
**Ablauf, der für beide Videos funktioniert hat (Befehle):**
1. Clips erzeugen (`creative_generate_speech`, je ein Aufruf pro Clip, vorher `estimate_only`), die Wortzeiten kommen aus `creative_get_flow_run_status` (Feld mit Wörtern und Zeiten) in `tiktok/voice/<video>_de_clips.json`, die MP3s heißen `<video>_de_<clip>.mp3`.
2. `python3 -I tiktok/studio/voice_clips.py <clips.json> <out.mp3> <words.json> <out.raw16>` fügt die Clips zur Quelldatei zusammen. **Stolperstein (2026-12-12 beim Nachtkrapp passiert): Die fertige Stimme muss als `tiktok/voice/<video>_de.mp3` liegen** (am besten `<out.mp3>` direkt dorthin schreiben oder danach hineinkopieren), `align_voice.py` schreibt sie nicht. Sonst rendert das Video mit der **alten** Stimme und die Wortzeiten passen nicht. Prüfen: Länge der Datei und eine Sprechfenster-Messung der Stimmenspur (`--wav-only` mit `MIX_JSON='{"music":0,"sfx":0}'`). Schreibt außerdem schreibt die Wortzeiten (`[text, start, end]`, Tags entfernt) und eine 16-kHz-Rohdatei für den Aligner.
3. `node tiktok/studio/dump_captions.js <video> de <caps.json>` (Trockenlauf ohne Stimme: Szenenlängen und Satzstücke).
4. Aus `tiktok/voice/`: `WORDS_JSON=<words.json> WORDS_STRICT=1 python3 -I ../studio/align_voice.py <voice.raw16> <caps.json> <video>_de.json <video>_de.mp3 [gesamt]`. Das letzte Argument ist nur der Name der Quelldatei in der JSON; die Quelle wird dabei **nicht überschrieben**. Ausgabe: Szenenlängen, Segmente, Untertitel mit Wortzeiten.
5. In die Video-Datei die ausgerichteten Werte als Tabellen einsetzen (`D` = Szenenlängen, `C` = Satzanfänge je Szene, `T` = Schlüsselwörter, Szenenzeit = Wortzeit − Szenenstart), danach Probebilder, `--wav-only`, Vollrender.
Der **gesprochene Text** nutzt Aussprache-Schreibweisen (Tschupakabra, Abwela, Pinjata), damit die deutsche Stimme es richtig sagt. In der `<video>_de_clips.json` stehen die Wörter dagegen in der **Untertitel-Schreibweise** (Chupacabra, Abuela, Piñata) mit den Zeiten aus ElevenLabs, so passt die Wortzahl für `WORDS_STRICT=1`.
- Erzähler und Yusuf werden als **getrennte Clips** erzeugt (Yusufs Zeilen je Szene einzeln, damit nur ein Clip neu entsteht, falls ein Wort ausgetauscht wird, z. B. „Akh“/„Gundi“).
- Die Clips werden mit kurzer Stille zu **einer Quelldatei** `tiktok/voice/<video>_de.mp3` zusammengefügt, die Wortzeiten bekommen den jeweiligen Versatz. So bleibt die Pipeline (`narrationTrack`, `align_voice.py`) unverändert.
- **Szenen ohne Sprechtext** (Schwarz bei 39,4 s) behalten ihre feste Länge, **Anker** (`voice.anchors`) legen Szenenstarts auf feste Zeiten (Bruch genau bei 40,0 s). Die Pausen davor und danach werden getrennt aufgefüllt, die Gesamtlänge bleibt.
- Helfer-Skripte und Aufrufe: siehe Commit-Verlauf und Kommentare in `tiktok/studio/align_voice.py`.

## Nachtkrapp, zweite Absprache (2026-12-13)
- **Neue Clips:** Erzähler Mike: `narrA` (neu zusammengesetzt, 29,4 s), `n1` „Doch Ach Ahmed öffnete die Augen.“, `n2` „Er ballte die Fäuste.“, `n3` „Ein Schlag. Dann war es still.“; Yusuf (Elias – Deep): `y1` „Dieser dumme Gundi. Der weiß nicht, dass ich Remo bin.“, `y2` „Ich komm von zehn Runden Sparring mit Tim Gioh.“, `y3` „Ich hau den weg wie ne Eins!“. `y4` („Zweihundert Meter. Geschafft.“) und `narrB` (Re-Hook, Abspann) blieben unverändert.
- **`narrA` ohne neuen Erzeugungsaufruf für den ganzen Text:** Nur der neue Anfang („Ach Ahmed rannte um sein Leben.“) und der neue Schluss („… Ach Ahmed schloss die Augen. Und dann …“) wurden neu erzeugt (headA, tailA) und per `tiktok/studio/nk_voice_build.py` an den alten, wortgenau getimten Mittelteil (Schnittpunkte 2,28 s und 23,74 s, 8-ms-Fades) gespleißt. Dadurch blieben die Untertitel-Zeiten der Szenen 2 bis 6 unverändert.
- **Kosten:** 211 Credits (≈ 4,2 ¢): headA 23, tailA 40, n1 24, n2 18, n3 22, y1 34, y2 30, y3 20, jeder Clip genau einmal.
- **`voice_clips.py`:** pro Clip optional `"gap"` (Stille danach in Sekunden, Standard 1,0); der letzte Clip hat 0,5 s Nachlauf.
- **Ablauf wie gehabt** (Stolperstein: kombinierte MP3 muss als `tiktok/voice/<video>_de.mp3` liegen). Ergebnis der Ausrichtung: 15 Szenen, 69,9 s, die `dur`-Werte der Video-Datei stimmen mit `sceneDur` überein (per Skript geprüft).

## Chupacabra, zweite Absprache (2026-12-13)
- **Neue Clips (100 Credits ≈ 2 ¢, Flow `ZHpLCYLO72JAOWD8TojZ`, je einmal):** Yusuf (Elias – Deep) `y1` „Dieser Hund, dieser Gundi. Was will der mir?“ (29), `y2` „Ich geb dem Suplex.“ (16,5), `y3` „Ich mach Hundebraten aus dem.“ (20); Erzähler (Mike) `n2` „Er packte zu.“ (14), `n3` „Ein Wurf. Dann war es still.“ (21,5).
- **Zusammengesetzt statt neu erzeugt:** `tiktok/studio/cc_voice_build.py` baut aus dem alten Chupacabra-Erzählerclip und den Nachtkrapp-Clips (gleiche Stimme, gleicher Text) den neuen `narrA` (Kopf und Schluss mit „Ach Ahmed“, Wortzeiten verschoben) und die `clips.json`; `n1` ist eine Kopie des Nachtkrapp-Clips. Aufruf `python3 -I tiktok/studio/cc_voice_build.py <Quellordner> tiktok/voice`.
- **Ablauf wie gehabt**, das letzte Argument von `align_voice.py` ist nur die vorläufige Gesamtlänge (hier 71,0; der Rest ergibt sich aus den Pausen). Ergebnis: 15 Szenen, 68,2 s, Bruch genau bei 40,0 s.

## Hörproben tiefere Stimme für Akh Ahmed (2026-12-14, Wunsch des Nutzers: tiefer, passt mehr zu einem Südländer)
Gleiche Zeile („Dieser Hund, dieser Gundi. Was will der mir? Ich geb dem Suplex.“), `eleven_v4`, je 32 Credits (≈ 0,64 ¢), je ein Take:
- **A: Riffi – Warm Deep Voice** `teXiq4zmFirgEL9fODu9` (tiefer Bariton, marokkanisch-arabische Muttersprache, spricht laut Beschreibung auch Deutsch)
- **B: Furkan – Deep Turkish Male Narrator** `WxzalgG0j2cVO7dNY5bf` (tiefe türkische Radiostimme)
Weitere Funde: Firat `5T74vp31m9h8MBsFw71u` (deutsch-türkisch, warm, eher hell), Kiez King Kaan `aTaj6nXgCGGQxP6HgAWP` (frecher Großstadtcharakter, nicht besonders tief). Die bisherige Stimme bleibt „Elias – Deep“ `NFCTs2PEwMqIpAIvfdnd`. **Entscheidung des Nutzers steht aus.** Claude kann die Hörproben nicht hören.

## Rauere Stimmen für Akh Ahmed und den Erzähler (2026-12-14)
- **Akh Ahmed (entschieden): Marek – Rough, Dry & Direct** `VatflTWtrbEh3nBzvwpy`. Verglichen mit Leonard Berger – Rough & Resonant `Lpl4mdZ3QP3R1V6iShDZ` und Angelo `dDzCk5ZEzlahxTDijb7r` (je 53,5 Credits für eine Probezeile). Preise der Marek-Clips: 34, 30,5, 19,5, 20, 29, 25,5 und 40 Credits (ein Take je Clip, Tags `[confidently]`, `[shouting]`, `[relieved]`).
- **Erzähler-Proben (Wahl offen):** Spooky Spencer – True Crime `w8zzplIG5KnYGXA7aAGK` (tief, rau, Horror-Erzähler), Leonard Berger `Lpl4mdZ3QP3R1V6iShDZ`, Lazarus – Jaded, Sophisticated & Ominous `M9PBBTZ5jyknwzAesEA3` (je 48,5 Credits). Weitere Funde: Nils Parler `uhAMuGA4NQtQQxKrLO3p`, Firat `5T74vp31m9h8MBsFw71u`, Kiez King Kaan `aTaj6nXgCGGQxP6HgAWP`.
- **Kosten bei Wechsel des Erzählers:** Alle Erzählerclips neu (je Video etwa 330 Credits, zusammen etwa 13 ¢).
- Gesprochene Schreibweisen: „Ach Ahmed“ (Untertitel „Akh Ahmed“), „Tschupakabra“.

## Tim Gioh dazu (2026-12-14)
- **Clip-Wiederverwendung:** Ein Clip kann in mehreren Videos stehen: Datei kopieren (`yusuf_nachtkrapp_de_t1.mp3` → `yusuf_chupacabra_de_t1.mp3`) und den Eintrag samt `words` in die `_clips.json` des anderen Videos übernehmen, kostet nichts.
- **`gap` in der `_clips.json` ist die Stille NACH dem Clip** (nicht davor). Ohne Angabe gilt der Standard `gap` der Datei (1,0 s). Zwei Clips hintereinander in derselben Szene deshalb am ersten Clip mit `gap` 0,25 verbinden, sonst entsteht eine Lücke von etwa 0,8 s.
- **Schreibweise:** In den `words` steht die Untertitel-Schreibweise („Chupacabra“, „Akh“), im Sprechtext die Aussprache („Tschupakabra“, „Ach“). Fehlt im Untertitel ein gesprochenes Wort (zum Beispiel „den“ in „Ich putz mit dem den Boden“), bricht `align_voice.py` mit `WORDS_STRICT=1` ab („Wortzeiten passen nicht zum Text“): `diff` der Wortlisten zeigt die Stelle.
- **Nachtkrapp:** neue Clips n2b (34), t1 (21,5), n2 (19), t2 (15,5), n3 (23), narrB (64,5) = 177,5 Credits. **Chupacabra:** n1b (20), n2b (36) = 56 Credits.
- **Eröffnungssatz mit beiden Namen (2026-12-14):** `tiktok/studio/head_splice.py` ersetzt in beiden Erzählerclips `narrA` den ersten Satz durch den Clip `tiktok/voice/yusuf_head_ahmed_tim.mp3` („Ach Ahmed und Tim Gioh rannten um ihr Leben.“, Mike, 3,28 s, 30 Credits), Schnitte in den Satzpausen, 8 ms Überblendung, die Wortlisten in den `_clips.json` werden dabei mitgeschrieben. Das Skript überschreibt die `narrA`-Dateien: **Originale vorher sichern**. Folge: Szene 1 wird etwa 0,6 s länger, die Pausen danach werden entsprechend kürzer (Anker bei 39,4 s), Zeiten in Szene 1 (Schlag, Sprung auf „Nachtkrapp“ oder „Chupacabra“) verschieben sich um 0,64 und 0,62 s. Untertitel müssen genau dem gesprochenen Text entsprechen („Hinter ihm“ bleibt, solange der Clip „ihm“ sagt).
- **Stolperstein (2026-12-14):** `voice_clips.py <clips.json> <ausgabe.mp3> <words.json> <ausgabe.raw16>` muss als Ausgabe direkt **`tiktok/voice/<video>_de.mp3`** bekommen. Ich hatte sie im Scratchpad abgelegt, dann rendert das Video mit der **alten** Stimmen-Datei, und Länge, Lautheit und Pegel sehen trotzdem plausibel aus. Kontrolle: Stimmen-Stem rendern (`MIX_JSON='{"music":0,"sfx":0}' node tiktok/studio/render.js <video> --lang de --wav-only`) und prüfen, ob an **jedem Wortanfang** der Untertitel Stimme liegt (RMS im Fenster 0,25 s nach dem Wortanfang über 0,004); im Bruch bei 39,45 bis 39,95 s muss Stille sein.

## Eine Szene streichen und einen Clip ersetzen (2026-12-14)
- Clip aus `_clips.json` löschen, bei Bedarf einen Clip durch einen neuen mit anderer Datei oder gleichem Namen ersetzen (Wortzeiten aus `creative_get_flow_run_status`).
- `voice_clips.py` laufen lassen, die Stimme **direkt** nach `tiktok/voice/<video>_de.mp3` schreiben, `dump_captions.js`, `align_voice.py` mit `WORDS_STRICT=1`.
- In der Video-Datei die Szene aus `SCENES` löschen und alle Indizes ab der gestrichenen Szene um eins senken: `a(n)` in `music()`, `D[n]`, `C[n]`, `at(n)`, in `voice` die Felder `pause` (Element entfernen), `firstWord` und `tail` (Schlüssel verschieben); `anchors` und `mute` nur, wenn sie hinter der Streichung liegen. Danach Szenenlängen und Untertitelzeiten aus der Ausrichtung gegen die Datei vergleichen (müssen für unveränderte Szenen übereinstimmen).
- Den **ersten Teil eines Clips** nicht durch Abschneiden retten, wenn der Satz mit Doppelpunkt endet („…Teil zwei: der Chupacabra“): die Betonung hängt nach dem Doppelpunkt in der Luft, lieber den Satz neu erzeugen (Teaser-Clip 55,5 Credits).

## Sätze im Erzählerclip ersetzen mit seg_splice.py (2026-12-14)
Siehe [[Ahmed-Reihe]], Abschnitt „Änderung 2026-12-14 (später)“. Kurz: neue Sätze einzeln erzeugen (ein Take), Skript passt Tempo, Pausen und Pegel an und setzt das Schlüsselwort auf die alte Zeit; die Gesamtlänge von `narrA` bleibt gleich. Einzeln erzeugte Sätze klingen langsamer als derselbe Satz im langen Take (hier 1,10 bis 1,24-faches Tempo nötig).

## Akh Ahmed schneller (ahmed_fast.py, 2026-12-14)
- `python3 -I tiktok/studio/ahmed_fast.py yusuf_<video> 1.4` streckt alle Clips mit `"voice":"yusuf"` in `tiktok/voice/<video>_de_clips.json` mit rubberband (`formant=preserved`, Tonhöhe bleibt), schreibt `<clip>_fast.mp3`, skaliert die Wortzeiten (`words`) mit dem echten Längenverhältnis und trägt `tempo` ein. Läuft zweimal gefahrlos (Clips mit `tempo` werden übersprungen).
- **Pegel:** Gestreckte Clips sind etwa 3,3 bis 3,8 dB leiser. Das Skript gleicht danach über die LUFS-Differenz an (`gain`, `alimiter=limit=0.97`). Ohne diesen Schritt klingt Akh Ahmed gegen Erzähler und Musik zu leise. Ändert sich nur der Pegel, genügt `render.js … --audio-only`, das Bild bleibt.
- **Danach:** `voice_clips.py <clips.json> tiktok/voice/<video>_de.mp3 …`, `dump_captions.js`, `align_voice.py` mit `WORDS_STRICT=1`; in der Video-Datei `T`, `D`, `C`/`capT` neu aus der Ausrichtung setzen (neu = neue Wortzeit + (alter T − alte Wortzeit)). Dann rendern und `bash tiktok/studio/loudnorm.sh in out -3.0`.
- Messung: Tonhöhe der ruhigen Zeile 133 → 134 Hz (unverändert); bei den geschrienen Zeilen war die Messung zu ungenau, um etwas zu belegen.

## Neue Zeile von Akh Ahmed einfügen (Beispiel „Lak Tim …“, 2026-12-14)
Clip erzeugen (Marek, `[confidently] …`, ein Take), MP3 nach `tiktok/voice/`, in beiden `_clips.json` an der richtigen Stelle einfügen (`{"file": …, "voice": "yusuf", "words": […]}`, Wortzeiten aus `creative_get_flow_run_status`, der vorherige Clip bekommt `gap: 0.2`, wenn die Zeile in derselben Szene bleibt), `ahmed_fast.py <video> 1.4`, `voice_clips.py`, in der Video-Datei die neue Zeile in `cap` und `capT` eintragen, `dump_captions.js`, `align_voice.py` mit `WORDS_STRICT=1`, danach `dur`, `capT` und alle Zeitschlüssel der Szene aus dem `sceneDur` der Ausrichtung setzen, rendern, `loudnorm.sh … -3.0`. Auch die Länge der **letzten** Szene (und im Nachtkrapp `MD` in `music()`) prüfen: sie kann sich bei neuer Ausrichtung um 0,06 s ändern.

## Tempo von Akh Ahmed zurücknehmen, Clips aus dem Kampf nehmen (2026-12-14 später)
- **Tempo ändern:** In `_clips.json` die Clips mit `"voice":"yusuf"` auf die Originale zurücksetzen (Dateiname ohne `_fast`, Wortzeiten aus der Git-Fassung vor dem Strecken, hier Commit `21271e3`, `tempo` und `gain` löschen) und `ahmed_fast.py <video> <faktor>` neu laufen lassen (aktuell **1,2**, vorher 1,4, klang robotisch). Danach `voice_clips.py`, `dump_captions.js`, `align_voice.py`, alle `T`-, `D`-, `C`- bzw. `dur`-, `capT`-Werte neu setzen.
- **Zeitschlüssel neu setzen:** pro Schlüssel das nächstgelegene Wort der alten Ausrichtung als Anker nehmen (Abstand zum Wort bleibt), neu = neue Wortzeit + (alter Wert − alte Wortzeit); Schlüssel ohne Wort (zum Beispiel Bildbeats) von Hand. Fällt ein Erzählersatz weg, die Anker auf die verbleibenden Wörter legen und bei Bedarf `firstWord` der Szene erhöhen, damit die Bildbewegung vor dem ersten Wort Platz hat (Szene 11: 0,6 und 0,7 s).
- **Erzählerclips entfernen oder verschieben:** Clip aus `_clips.json` nehmen bzw. an anderer Stelle einsetzen (der vorherige Clip bekommt `gap 0.25`, wenn beide in einer Szene bleiben), Untertitel in `cap` und `capT` der Szene entsprechend ändern, sonst bricht `align_voice.py` mit `WORDS_STRICT=1` ab. Die Länge der **letzten** Szene und im Nachtkrapp `MD` in `music()` nach jeder neuen Ausrichtung prüfen.

## Teil 3 La Llorona (2026-12-15)
18 Clips in einem Rutsch erzeugt (je ein Take): Mike (n1, n3, n5, n6, n7, n10, n11, n12, n14a, n14b), Marek (a2, a4, a8, a13, danach `ahmed_fast.py yusuf_llorona 1.2`), Timon (t2, t4, t9, t12). Es entstanden keine Probleme mit Wortzeiten. Beim Download die kurze `media[].url` (ohne `response-content-disposition`) benutzen. `voice_clips.py` schrieb direkt nach `tiktok/voice/yusuf_llorona_de.mp3`; `align_voice.py` mit `WORDS_STRICT=1` lief auf Anhieb durch (Szene 8 muss in der Gerüstdatei schon 0,6 s lang sein, sonst verschieben sich alle Szenen danach).

## Tim als Kinderstimme (Teil 3, 2026-12-15)
- **Wunsch des Nutzers:** „Tim Geo soll eine richtige Kinderstimme haben“, Akh Ahmed unverändert. In der Bibliothek gibt es nach mehreren Suchen (`creative_list_voices`, `languages ["de"]`, `search` „child“/„boy“/„Kind“/„kid“) **keine echten Kinderstimmen**; genommen wurde **Manni – Youthful Know-It-All** (`KP4GbmyDmwaoy5dUlvZY`, „altkluger Junge“, deutsch, jung). Weitere Kandidaten: Tibble Tink (`kWMPlWxejKeWQl1yXPc7`, kleiner Comic-Kobold), Knurps, Skylo.
- **Ablauf wie gehabt**, 6 neue Clips in einem Rutsch (je `generations_count` 1): Tim t2, t4, t9, t12 (mit `[calmly]`), Erzähler n7 und n12. Kurze `media[].url` laden, Dateien mit gleichem Namen überschreiben (die alten liegen im Git-Verlauf), **Pegel der Tim-Clips angleichen** (ffmpeg `volume=…dB`, Ziel −22,5 LUFS, Spitze höchstens −3 dBFS, sonst schwanken sie zwischen −29 und −20 LUFS), in `_clips.json` die Wortzeiten ersetzen (Untertitel-Schreibweise „Akh“, „La Llorona“; ein Wort aus Satzzeichen wie „…“ entfernt `voice_clips.py`, ein Untertitel mit „dann…“ gilt als „dann“), danach `voice_clips.py`, `dump_captions.js`, `align_voice.py` mit `WORDS_STRICT=1`, `D`, `C`, `T` neu aus `captions` ablesen (Szenenstart = Summe der `sceneDur`; Wortzeiten in der Szene = Wortzeit − Szenenstart).
- **Kosten:** t2 29, t4 18,5, t9 14,5, t12 11, n7 44,5, n12 22 Credits (zusammen 139,5, etwa 2,8 ¢).
