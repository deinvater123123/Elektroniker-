#!/usr/bin/env bash
# Erzählerstimme (z. B. von ElevenLabs) in ein Video einbauen – Untertitel und Szenen richten sich nach der Stimme.
#   bash tiktok/studio/add_voice.sh <video> <lang> <stimme.mp3> [laenge_in_s]
# Beispiel: bash tiktok/studio/add_voice.sh hypnic_jerk_story en ~/Downloads/ElevenLabs.mp3 65
# Hinweis: Wort-genaue Synchronisierung nur für Englisch (PocketSphinx, offline): pip install pocketsphinx
set -euo pipefail
NAME="$1"; LANG_="$2"; MP3="$3"; TOTAL="${4:-}"
DIR="$(cd "$(dirname "$0")" && pwd)"; VOICE="$DIR/../voice"; TMP="$(mktemp -d)"
mkdir -p "$VOICE"
cp "$MP3" "$VOICE/${NAME}_${LANG_}.mp3"
rm -f "$VOICE/${NAME}_${LANG_}.json"
ffmpeg -loglevel error -y -i "$VOICE/${NAME}_${LANG_}.mp3" -af "dynaudnorm=f=75:g=7:p=0.9:m=20" -ac 1 -ar 16000 -f s16le "$TMP/voice16.raw"
node "$DIR/dump_captions.js" "$NAME" "$LANG_" "$TMP/caps.json"
python3 -I "$DIR/align_voice.py" "$TMP/voice16.raw" "$TMP/caps.json" "$VOICE/${NAME}_${LANG_}.json" "${NAME}_${LANG_}.mp3" ${TOTAL}
node "$DIR/render.js" "$NAME" --lang "$LANG_"
rm -rf "$TMP"
