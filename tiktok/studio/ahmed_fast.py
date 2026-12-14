# Volti Studio – Akh Ahmeds Sprechtempo erhöhen (2026-12-14, Wunsch des Nutzers: „Ahmed deutlich schneller reden lassen, aber wie er redet“)
#
#   python3 -I tiktok/studio/ahmed_fast.py <video> <faktor>        z. B. yusuf_nachtkrapp 1.4
#
# Nimmt in tiktok/voice/<video>_de_clips.json jeden Clip mit "voice": "yusuf" (Akh Ahmed, Marek), streckt ihn mit ffmpeg-rubberband um den Faktor
# (Tonhöhe und Klangfarbe bleiben, nur das Tempo steigt) und trägt die neue Datei `<name>_fast.mp3` samt skalierten Wortzeiten ein. Die Originalclips bleiben unverändert im Ordner.
# Läuft das Skript noch einmal, wird nichts doppelt beschleunigt (Clips mit "tempo" bleiben unberührt).
# Danach: voice_clips.py, dump_captions.js, align_voice.py (siehe vault/05 Technik/Stimmen mit ElevenLabs).
import sys, os, json, subprocess

video, factor = sys.argv[1], float(sys.argv[2])
base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voice')
path = os.path.join(base, f'{video}_de_clips.json')
spec = json.load(open(path, encoding='utf-8'))

def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', f], capture_output=True, text=True, check=True).stdout)

import re
def lufs(f):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', err)[-1])

for c in spec['clips']:
    if c.get('voice') != 'yusuf' or c.get('tempo'): continue
    src = os.path.join(base, c['file'])
    out_name = c['file'].replace('.mp3', '_fast.mp3')
    out = os.path.join(base, out_name)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-af', f'rubberband=tempo={factor}:formant=preserved:transients=mixed:detector=compound',
                    '-c:a', 'libmp3lame', '-b:a', '192k', out], check=True)
    d0, d1 = dur(src), dur(out)
    k = d1 / d0                                                    # tatsächliches Verhältnis (rubberband rundet etwas)
    c['words'] = [[t, round(a * k, 3), round(b * k, 3)] for t, a, b in c['words']]
    c['file'], c['tempo'] = out_name, factor
    print(f'{c["file"]}: {d0:.2f} s -> {d1:.2f} s (Faktor {d0 / d1:.3f})')

# Pegel angleichen: rubberband macht die Clips etwa 3,5 dB leiser (Spitzen werden weicher). Ein Clip mit "tempo" und ohne "gain" bekommt die Differenz zum Original zurück (Begrenzer gegen Übersteuern)
for c in spec['clips']:
    if c.get('voice') == 'yusuf' and c.get('tempo') and 'gain' not in c:
        fast = os.path.join(base, c['file']); orig = fast.replace('_fast.mp3', '.mp3')
        g = round(lufs(orig) - lufs(fast), 2)
        tmp = fast.replace('.mp3', '_g.mp3')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', fast, '-af', f'volume={g}dB,alimiter=limit=0.97:level=0', '-c:a', 'libmp3lame', '-b:a', '192k', tmp], check=True)
        os.replace(tmp, fast); c['gain'] = g
        print(f'{c["file"]}: Pegel +{g} dB angeglichen, jetzt {lufs(fast):.1f} LUFS (Original {lufs(orig):.1f})')

MARK = 'mit ahmed_fast.py um den Faktor'
if MARK not in spec.get('_info', ''):
    spec['_info'] = spec.get('_info', '') + f' | 2026-12-14 (Wunsch des Nutzers: Akh Ahmed deutlich schneller): alle Clips von Akh Ahmed (Marek) {MARK} {factor} beschleunigt (ffmpeg rubberband, Tonhöhe und Klangfarbe bleiben, Wortzeiten skaliert, Pegel an die Originale angeglichen); Dateien *_fast.mp3, die Originale bleiben im Ordner. Neuer Erzählerclip n2e „Der Nachtkrapp/Chupacabra wehrte sich nicht.“ statt n2b (Mike, ein Take, 24 und 25 Credits).'
json.dump(spec, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
