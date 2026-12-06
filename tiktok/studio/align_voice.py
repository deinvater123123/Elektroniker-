# Volti Studio – Erzählerstimme an ein Video anpassen (Englisch, offline mit PocketSphinx)
#
#   python3 -I tiktok/studio/align_voice.py <stimme.raw (16 kHz mono s16le, lautheitsnormalisiert)> <captions.json> <ausgabe.json> <quelle.mp3> [laenge_in_s]
#
# 1. Forced Alignment: findet für jedes Wort des bekannten Textes die Zeit in der Aufnahme
# 2. Neue Zeitachse: jede Szene dauert so lange wie ihr Sprechtext + Pause (Gesamtlänge bleibt gleich)
# 3. Ausgabe: Szenenlängen, Stimm-Segmente (Quelle -> Video) und Untertitel mit Wortzeiten
import sys, json, re, math
from pocketsphinx import Decoder

raw16, caps_path, out_path, src_name = sys.argv[1:5]
audio = open(raw16, 'rb').read()
dur_src = len(audio) / 2 / 16000
caps = json.load(open(caps_path, encoding='utf-8'))
scenes = caps['scenes']
TOTAL = float(sys.argv[5]) if len(sys.argv) > 5 else caps['total']

NUM = {'11:47': ['eleven', 'forty', 'seven']}
EXTRA = {'hypnic': 'HH IH P N IH K', 'misreads': 'M IH S R IY D Z', 'coffees': 'K AO F IY Z', 'bam': 'B AE M', 'jolts': 'JH OW L T S',
         'opp': 'AA P', 'homies': 'HH OW M IY Z', "y'all": 'Y AO L', 'bro': 'B R OW', 'zigzags': 'Z IH G Z AE G Z', 'loadout': 'L OW D AW T',
         'rex': 'R EH K S', 'aura': 'AO R AH', 'lowkey': 'L OW K IY', 'highkey': 'HH AY K IY', 'rizz': 'R IH Z', 'mid': 'M IH D'}
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num_words(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (num_words(n % 100) if n % 100 else [])
    if 2000 <= n < 2010: return ['two', 'thousand'] + ([ONES[n % 10]] if n % 10 else [])
    if 1900 <= n < 2100: return num_words(n // 100) + (num_words(n % 100) if n % 100 else ['hundred'])
    return num_words(n // 1000) + ['thousand'] + (num_words(n % 1000) if n % 1000 else [])

def spoken(word):
    core = re.sub(r"^[^\w']+", '', word.replace('*', ''))
    core = re.sub(r"[^\w'%]+$", '', core)
    lw = core.lower()
    if lw in NUM: return NUM[lw]
    if lw == 'pm': return ['p', 'm']
    m = re.fullmatch(r'(\d[\d,]*)(%?)', lw)
    if m: return num_words(int(m.group(1).replace(',', ''))) + (['percent'] if m.group(2) else [])
    if '-' in lw: return [x for part in lw.split('-') for x in spoken(part)]
    return [lw] if lw else []

tokens, owner = [], []
for si, sc in enumerate(scenes):
    for ci, ch in enumerate(sc['chunks']):
        for wi, w in enumerate(re.split(r'\s+', ch.strip())):
            for t in spoken(w):
                tokens.append(t); owner.append((si, ci, wi))

d = Decoder(samprate=16000, bestpath=False)
for t in sorted(set(tokens)):
    if d.lookup_word(t) is None:
        if t in EXTRA: d.add_word(t, EXTRA[t], True)
        else: sys.exit(f'Wort fehlt im Wörterbuch: {t} (in EXTRA ergänzen)')
d.set_align_text(' '.join(tokens))
d.start_utt(); d.process_raw(audio, full_utt=True); d.end_utt()
words = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg()]
words = [w for w in words if w[0] not in ('<sil>', '<s>', '</s>', '[NOISE]')]
if len(words) != len(tokens) or any(w[0] != t for w, t in zip(words, tokens)):
    sys.exit(f'Alignment passt nicht zum Text ({len(words)} von {len(tokens)} Wörtern) – stimmt der eingesprochene Text?')

wt = {}
for (t, a, b), own in zip(words, owner):
    if own not in wt: wt[own] = [a, b]
    else: wt[own][1] = b
first, last = {}, {}
for (si, ci, wi), (a, b) in wt.items():
    first[si] = min(first.get(si, 1e9), a); last[si] = max(last.get(si, 0.0), b)
order = [si for si in range(len(scenes)) if si in first]

# Segmente der Aufnahme: kurz vor dem ersten Wort bis kurz nach dem letzten Wort jeder Szene
cut, end = {}, {}
for k, si in enumerate(order):
    gap = first[si] - (last[order[k - 1]] if k else 0.0)
    cut[si] = first[si] - min(0.2, max(0.02, gap * 0.45))
    end[si] = min(dur_src, last[si] + 0.15, first[order[k + 1]] - 0.05 if k + 1 < len(order) else dur_src)

# Einstellungen aus dem Video (VIDEO({ voice: { pause: [...], firstWord: {szene: s} } }))
V = caps.get('voice') or {}
W_FIRST = {int(k): float(v) for k, v in (V.get('firstWord') or {}).items()}   # Abstand Szenenstart -> erstes Wort (Standard 0,30 s)
EXTRA_PAUSE = V.get('pause') or [0.6]                                          # Gewicht der Zusatzpause nach jeder Szene
BASE_PAUSE, TAIL = 0.35, 1.0

def build(x):
    S, dst, t = [0.0], {}, 0.0
    for k, si in enumerate(order):
        start = S[-1]
        dst[si] = max(start + W_FIRST.get(si, 0.30) - (first[si] - cut[si]), t)
        t = dst[si] + (end[si] - cut[si])
        speech_end = dst[si] + (last[si] - cut[si])
        pause = BASE_PAUSE + EXTRA_PAUSE[si % len(EXTRA_PAUSE)] * x
        S.append(speech_end + (TAIL + pause * 0 if k + 1 == len(order) else pause))
    return S, dst

need = build(0.0)[0][-1]
if need > TOTAL:
    print(f'Hinweis: Die Stimme braucht {need:.1f} s, das Video wird von {TOTAL:.1f} s verlängert.')
    TOTAL = math.ceil(need * 10) / 10
lo, hi = 0.0, 20.0
for _ in range(60):
    mid = (lo + hi) / 2
    if build(mid)[0][-1] < TOTAL: lo = mid
    else: hi = mid
S, dst = build(lo)
S[-1] = TOTAL
scene_dur = [round(S[i + 1] - S[i], 3) for i in range(len(order))]

def to_video(si, t): return dst[si] + (t - cut[si])
captions = []
for si, sc in enumerate(scenes):
    for ci, ch in enumerate(sc['chunks']):
        ws = re.split(r'\s+', ch.strip())
        times = [round(to_video(si, wt[(si, ci, wi)][0]), 3) for wi in range(len(ws))]
        captions.append({'text': ch, 'start': times[0], 'words': times, 'lastEnd': to_video(si, wt[(si, ci, len(ws) - 1)][1])})
for i, c in enumerate(captions):
    nxt = captions[i + 1]['start'] if i + 1 < len(captions) else TOTAL
    c['end'] = round(min(nxt - 0.02, c.pop('lastEnd') + (0.7 if i + 1 < len(captions) else 2.5)), 3)

out = {'source': src_name, 'total': TOTAL, 'sceneDur': scene_dur,
       'segments': [{'scene': si, 'src': round(cut[si], 3), 'end': round(end[si], 3), 'dst': round(dst[si], 3)} for si in order],
       'captions': captions}
json.dump(out, open(out_path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(f'Wörter: {len(tokens)} / Video: {TOTAL:.1f} s / Pausenfaktor {lo:.2f}')
for si in order:
    print(f'Szene {si + 1:2d}: {S[si]:6.2f}–{S[si + 1]:6.2f} s (vorher {scenes[si]["dur"]:.1f} s, jetzt {scene_dur[si]:.2f} s)  erstes Wort bei {to_video(si, first[si]):6.2f} s')
