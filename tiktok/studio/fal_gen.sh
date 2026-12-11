#!/usr/bin/env bash
# Bild über die fal.ai-API erzeugen (Schlüssel liegt als Network secret für queue.fal.run, nie im Chat)
#   bash tiktok/studio/fal_gen.sh <ausgabe.jpg> "<prompt>" [breite] [höhe] [modell]
# Das Bild kommt mit sync_mode als Data-URI in der Antwort (der Download-Host fal.media ist in der Umgebung gesperrt).
set -euo pipefail
OUT="$1"; PROMPT="$2"; WIDTH="${3:-720}"; HEIGHT="${4:-1280}"; MODEL="${5:-fal-ai/flux/schnell}"
BODY=$(python3 -I -c "import json,sys;print(json.dumps({'prompt':sys.argv[1],'image_size':{'width':int(sys.argv[2]),'height':int(sys.argv[3])},'num_images':1,'sync_mode':True}))" "$PROMPT" "$WIDTH" "$HEIGHT")
R=$(curl -s -X POST "https://queue.fal.run/$MODEL" -H "Content-Type: application/json" -d "$BODY")
SU=$(echo "$R" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['status_url'])")
RU=$(echo "$R" | python3 -I -c "import sys,json;print(json.load(sys.stdin)['response_url'])")
for i in $(seq 1 90); do
  S=$(curl -s "$SU" | python3 -I -c "import sys,json;print(json.load(sys.stdin).get('status'))")
  [ "$S" = "COMPLETED" ] && break; sleep 2
done
mkdir -p "$(dirname "$OUT")"
curl -s "$RU" | python3 -I -c "
import sys,json,base64
d=json.load(sys.stdin); u=d['images'][0]['url']
assert u.startswith('data:'), str(d)[:200]
open(sys.argv[1],'wb').write(base64.b64decode(u.split(',',1)[1]))" "$OUT"
echo "ok $OUT"
