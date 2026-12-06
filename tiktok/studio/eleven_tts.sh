#!/usr/bin/env bash
# Erzählerstimme direkt bei ElevenLabs erzeugen und ins Video einbauen (Untertitel + Szenen passen sich an).
#   bash tiktok/studio/eleven_tts.sh <video> <lang> [voice_id] [laenge_in_s]
# Beispiel: bash tiktok/studio/eleven_tts.sh trex_opp en
# Voraussetzung: ElevenLabs-API-Schlüssel als Network Secret der Umgebung (Host api.elevenlabs.io, Header xi-api-key).
# Den Schlüssel setzt der Proxy ein; im Skript steht nur ein Platzhalter.
set -euo pipefail
NAME="$1"; LANG_="$2"; VOICE="${3:-zfc8CJQpe8Kqyl0vvCzo}"; TOTAL="${4:-65}"
DIR="$(cd "$(dirname "$0")" && pwd)"; TMP="$(mktemp -d)"
node "$DIR/dump_captions.js" "$NAME" "$LANG_" "$TMP/caps.json"
python3 -I "$DIR/tts_text.py" "$TMP/caps.json" > "$TMP/text.txt"
echo "--- Sprechertext ---"; cat "$TMP/text.txt"; echo "--------------------"
python3 -I -c 'import json,sys; print(json.dumps({"text": open(sys.argv[1], encoding="utf-8").read(), "model_id": "MODEL_ID", "voice_settings": {"stability": 0.4, "similarity_boost": 0.8, "style": 0.35, "use_speaker_boost": True}}))' "$TMP/text.txt" > "$TMP/body.json"
sed -i "s/MODEL_ID/${ELEVEN_MODEL:-eleven_multilingual_v2}/" "$TMP/body.json"
HTTP=$(curl -sS -m 180 -o "$TMP/voice.mp3" -w "%{http_code}" -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VOICE?output_format=mp3_44100_128" \
  -H "Content-Type: application/json" -H "xi-api-key: ${ELEVENLABS_API_KEY:-wird-vom-proxy-ersetzt}" --data-binary @"$TMP/body.json" || true)
if [ "$HTTP" != "200" ]; then
  echo "ElevenLabs-Fehler (HTTP $HTTP):"; head -c 400 "$TMP/voice.mp3" 2>/dev/null; echo
  case "$HTTP" in
    000) echo "-> Keine Verbindung: Network secret für api.elevenlabs.io fehlt (oder neue Sitzung nötig).";;
    401) echo "-> Schlüssel ungültig oder ohne Text-to-Speech-Recht.";;
    402|403) echo "-> Gratis-Tarif? Stimmen aus der Voice Library gehen per API nur mit Bezahl-Tarif. Sonst: MP3 auf der Website erzeugen und mit add_voice.sh einbauen.";;
  esac
  exit 1
fi
echo "Stimme erzeugt: $(du -h "$TMP/voice.mp3" | cut -f1)"
bash "$DIR/add_voice.sh" "$NAME" "$LANG_" "$TMP/voice.mp3" "$TOTAL"
