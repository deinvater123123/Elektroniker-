#!/bin/bash
# Zweistufige, lineare Lautheitsanpassung auf -16 LUFS: ln2.sh <eingang.mp4> <ausgang.mp4> [TP]
IN=$1; OUT=$2; TP=${3:--1.7}
J=$(ffmpeg -hide_banner -i "$IN" -af loudnorm=I=-16:TP=$TP:LRA=9:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$IN" -c:v copy -af "loudnorm=I=-16:TP=$TP:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 44100 -c:a aac -b:a 192k "$OUT"
