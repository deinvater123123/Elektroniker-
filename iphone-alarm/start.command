#!/bin/bash
# Starter für den Mac. caffeinate hält den Mac wach, solange der Alarm läuft.
cd "$(dirname "$0")" || exit 1
if ! python3 --version >/dev/null 2>&1; then
  echo "Python fehlt. Bitte von https://www.python.org/downloads/ installieren."
  exit 1
fi
if [ ! -f geheim.json ]; then
  exec python3 ebay_alarm.py einrichten
fi
if command -v caffeinate >/dev/null; then
  exec caffeinate -i python3 ebay_alarm.py
fi
exec python3 ebay_alarm.py
