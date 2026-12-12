---
tags: [technik, stimme, elevenlabs]
updated: 2026-12-12
---
# Stimmen mit ElevenLabs

Der **ElevenLabs-Connector** funktioniert ohne API-Schlüssel (der Nutzer hat kein Schlüsselformular ausgefüllt, **nicht erneut anfragen**; der direkte API-Weg über `api.elevenlabs.io` ist gesperrt). Tarif Starter, 40.000 Credits im Monat (`account_get_usage` zeigt den Rest).

## Regeln
- Die Tools sind „deferred“: erst `ToolSearch` mit `select:mcp__Elevenlabs_MCP__creative_generate_speech,mcp__Elevenlabs_MCP__creative_get_flow_run_status,mcp__Elevenlabs_MCP__creative_list_voices,mcp__Elevenlabs_MCP__creative_transcribe_audio,…`.
- **Immer erst `estimate_only`**, dann den Preis nennen. **Einen Erzeugungsaufruf nie wiederholen** (ein zweiter Aufruf berechnet ein zweites Mal). `generations_count` auf dem Standard lassen.
- Eine `voice_id` nur aus `creative_list_voices` oder vom Nutzer, nie aus dem Gedächtnis; die gewählte Stimme beim Namen nennen.
- Danach `creative_get_flow_run_status` mit `flow_id` und `session_ids` abfragen (Wartezeit `poll_after_seconds`) bis `all_completed`, die MP3 von `elevenlabsusercontent.com` laden (Host ist freigegeben) nach `tiktok/voice/`.
- Kosten bisher: Wolf 612 bis 724 Credits pro Sprache (≈ 12 ¢), Katze 465 und 502.

## Stimmen
- **Erzähler:** Voice-ID `zfc8CJQpe8Kqyl0vvCzo` (die Stimme des Nutzers), Modell `eleven_v4`.
- **Yusuf:** zweite, junge, lockere deutsche Männerstimme aus `creative_list_voices` (Auswahl und Name stehen in [[Yusuf und der Nachtkrapp]], sobald gewählt).

## Gefühl über Tags
`[mysteriously] [softly] [sad] [nervous] [breathless] [trembling voice] [cautiously] [dramatically] [warmly] [exhales]`, „…“ für Pausen. Die Tags werden nicht gesprochen (≈ 0,05 bis 0,1 s pro Tag in den Wortzeiten), `[exhales]` wird als Atemgeräusch gespielt. Vor dem Ausrichten Tags aus den Wortzeiten entfernen. Zahlen im Sprechtext **ausschreiben** („zweihundert“, „zwei Jahre“), damit Wortzahl und Untertitel zusammenpassen.
Tempo ≈ 2,6 Wörter pro Sekunde (≈ 155 Wörter pro Minute); ist der Text zu lang, wird das Video länger als geplant.

## Wortzeiten und Einbau
1. Sprechtext je Szene aus den Untertiteln (`node tiktok/studio/dump_captions.js <video> de <out.json>`), Szenen in Blöcken.
2. Wortzeiten: **`creative_transcribe_audio`** mit `connect_from` = Node der Sprachausgabe (0 Credits), liefert `words` mit `start`/`end`. PocketSphinx (`add_voice.sh`) geht nur für Englisch.
3. `WORDS_JSON=<datei> python3 -I tiktok/studio/align_voice.py <voice16.raw> <caps.json> <voice.json> <quelle.mp3> <gesamtlänge>` erzeugt `tiktok/voice/<video>_de.json` (Szenenlängen, Segmente, Untertitelzeiten). Die Zahl der Wortzeiten muss der Zahl der Wörter in den Untertiteln entsprechen.
4. Rendern: `node tiktok/studio/render.js <video> --lang de` (liest die JSON automatisch). Pausen steuert `voice.pause` (Gewichte pro Szene), Abstand Szenenstart → erstes Wort `voice.firstWord`.

## Zwei Stimmen in einem Video (Nachtkrapp, Chupacabra)
- Erzähler und Yusuf werden als **getrennte Clips** erzeugt (Yusufs Zeilen je Szene einzeln, damit nur ein Clip neu entsteht, falls ein Wort ausgetauscht wird, z. B. „Anch“/„Gundi“).
- Die Clips werden mit kurzer Stille zu **einer Quelldatei** `tiktok/voice/<video>_de.mp3` zusammengefügt, die Wortzeiten bekommen den jeweiligen Versatz. So bleibt die Pipeline (`narrationTrack`, `align_voice.py`) unverändert.
- **Szenen ohne Sprechtext** (Schwarz bei 39,4 s) behalten ihre feste Länge, **Anker** (`voice.anchors`) legen Szenenstarts auf feste Zeiten (Bruch genau bei 40,0 s). Die Pausen davor und danach werden getrennt aufgefüllt, die Gesamtlänge bleibt.
- Helfer-Skripte und Aufrufe: siehe Commit-Verlauf und Kommentare in `tiktok/studio/align_voice.py`.
