# Volti Studio – mehrere Sprach-Clips (je mit Wortzeiten, z. B. von ElevenLabs) zu EINER Quelldatei zusammensetzen
#
#   python3 -I tiktok/studio/voice_clips.py <clips.json> <ausgabe.mp3> <wortliste.json> <ausgabe.raw16>
#
# clips.json: { "gap": 1.0, "clips": [ { "file": "clip.mp3", "words": [[text, start, end], ...] }, ... ] }   (Dateien relativ zur clips.json)
# Die Clips stehen in der Reihenfolge der Szenen; zwischen ihnen liegt `gap` Sekunden Stille. Ein Clip kann mit "gap": 0.25 eine eigene Stille danach bekommen (zwei Clips in einer Szene). Ausgabe:
#   - <ausgabe.mp3>     alle Clips hintereinander (44,1 kHz, mono)
#   - <wortliste.json>  Wörter [text, start, end] in der Reihenfolge des Untertitel-Textes (WORDS_JSON für align_voice.py);
#                       [Stimmungs-Tags] wie [dramatically] und Zeichen ohne Buchstaben (…) werden entfernt
#   - <ausgabe.raw16>   dieselbe Aufnahme 16 kHz mono s16le (die Länge braucht align_voice.py)
import sys, os, re, json, subprocess
import numpy as np

clips_path, out_mp3, out_words, out_raw = sys.argv[1:5]
base = os.path.dirname(os.path.abspath(clips_path))
spec = json.load(open(clips_path, encoding='utf-8'))
SR, GAP = 44100, float(spec.get('gap', 1.0))

def decode(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4')

parts, words, off = [], [], 0.0
for k, c in enumerate(spec['clips']):
    x = decode(os.path.join(base, c['file']))
    in_tag = False
    for text, a, b in c['words']:
        if text.startswith('[') and not text.endswith(']'): in_tag = True; continue    # mehrteiliger Tag: [trembling voice]
        if in_tag:
            if text.endswith(']'): in_tag = False
            continue
        if text.startswith('[') and text.endswith(']'): continue                        # Tag
        if not re.search(r'\w', text): continue                                          # nur Satzzeichen (…)
        words.append([text, round(a + off, 3), round(b + off, 3)])
    print(f'Clip {k + 1}: {c["file"]}  Start {off:6.2f} s  Länge {len(x) / SR:5.2f} s  Wörter bisher {len(words)}')
    parts.append(x)
    gap = np.zeros(int((float(c.get('gap', GAP)) if k + 1 < len(spec['clips']) else 0.5) * SR), dtype='<f4')   # optional je Clip: "gap" = Stille danach (zwei Clips in einer Szene eng setzen)
    parts.append(gap)
    off += (len(x) + len(gap)) / SR

audio = np.concatenate(parts)
pcm = os.path.join(os.path.dirname(os.path.abspath(out_mp3)), '_tmp_voice.f32')
audio.astype('<f4').tofile(pcm)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', pcm, '-c:a', 'libmp3lame', '-b:a', '192k', out_mp3], check=True)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', pcm, '-ar', '16000', '-f', 's16le', out_raw], check=True)
os.remove(pcm)
json.dump(words, open(out_words, 'w', encoding='utf-8'), ensure_ascii=False)
print(f'{len(words)} Wörter, Gesamtlänge {len(audio) / SR:.2f} s -> {out_mp3}')
