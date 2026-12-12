#!/usr/bin/env bash
# Bild mit Referenzbildern als Stil-Vorbild über die fal.ai-API erzeugen (Schlüssel liegt als Network secret für queue.fal.run, nie im Chat)
#   bash tiktok/studio/fal_ref.sh <ausgabe.jpg> "<prompt>" <modell> <ref1> [ref2 ...]
# Modelle: fal-ai/nano-banana/edit (mehrere Referenzen), fal-ai/flux-pro/kontext (nur die erste Referenz). Ausgabe 9:16.
# Die Referenzen werden auf höchstens 1024 px verkleinert und als Data-URI mitgeschickt; das Ergebnis kommt mit sync_mode als Data-URI zurück.
set -euo pipefail
OUT="$1"; PROMPT="$2"; MODEL="$3"; shift 3
TMP=$(mktemp); trap 'rm -f "$TMP"' EXIT
python3 -I - "$PROMPT" "$MODEL" "$@" > "$TMP" <<'PY'
import sys, json, base64, io
from PIL import Image
prompt, model = sys.argv[1], sys.argv[2]
uris = []
for f in sys.argv[3:]:
    im = Image.open(f).convert('RGB'); im.thumbnail((1024, 1024))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=88)
    uris.append('data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode())
body = {'prompt': prompt, 'num_images': 1, 'sync_mode': True, 'output_format': 'jpeg', 'aspect_ratio': '9:16'}
if 'kontext' in model: body['image_url'] = uris[0]
else: body['image_urls'] = uris
print(json.dumps(body))
PY
R=$(curl -s -X POST "https://queue.fal.run/$MODEL" -H "Content-Type: application/json" --data-binary @"$TMP")
SU=$(echo "$R" | python3 -I -c "import sys,json;d=json.load(sys.stdin);print(d['status_url'])" 2>/dev/null) || { echo "Fehler: $R" | cut -c1-600; exit 1; }
RU=$(echo "$R" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['response_url'])")
for i in $(seq 1 120); do
  S=$(curl -s "$SU" | python3 -I -c "import sys,json;print(json.load(sys.stdin).get('status'))")
  [ "$S" = "COMPLETED" ] && break; sleep 2
done
mkdir -p "$(dirname "$OUT")"
curl -s "$RU" | python3 -I -c "
import sys,json,base64
d=json.load(sys.stdin); u=d['images'][0]['url']
assert u.startswith('data:'), str(d)[:300]
open(sys.argv[1],'wb').write(base64.b64decode(u.split(',',1)[1]))" "$OUT"
echo "ok $OUT"
