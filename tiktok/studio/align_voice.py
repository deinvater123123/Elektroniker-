# Volti Studio – Erzählerstimme an ein Video anpassen (Englisch, offline mit PocketSphinx)
#
#   python3 -I tiktok/studio/align_voice.py <stimme.raw (16 kHz mono s16le, lautheitsnormalisiert)> <captions.json> <ausgabe.json> <quelle.mp3> [laenge_in_s]
#
# 1. Forced Alignment: findet für jedes Wort des bekannten Textes die Zeit in der Aufnahme
# 2. Neue Zeitachse: jede Szene dauert so lange wie ihr Sprechtext + Pause (Gesamtlänge bleibt gleich)
# 3. Ausgabe: Szenenlängen, Stimm-Segmente (Quelle -> Video) und Untertitel mit Wortzeiten
#
# Zusätzliche Einstellungen in VIDEO({ voice: { ... } }) (Stand 2026-12-12, Yusuf und der Nachtkrapp):
#   pause:   [..]       Gewicht der Zusatzpause nach jeder Szene (Index = Szene % Länge)
#   firstWord: {s: sek} Abstand Szenenstart -> erstes Wort (Standard 0,30 s)
#   tail:    {s: sek}   FESTE Pause nach dem letzten Wort der Szene (wird nicht gedehnt)
#   anchors: {s: sek}   Szene s beginnt genau bei dieser Videozeit; die Pausen davor werden so gedehnt, dass es passt
# Szenen ohne Untertitel (stumm, z. B. ein schwarzes Bild) behalten ihre Länge `dur` aus der Video-Datei.
# WORDS_JSON=<datei> (Wortzeiten [text, start, end] statt PocketSphinx, auch für Deutsch); WORDS_STRICT=1 bricht ab, wenn ein Wort vom Untertitel abweicht.
import sys, os, json, re, math, array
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
         'rex': 'R EH K S', 'aura': 'AO R AH', 'lowkey': 'L OW K IY', 'highkey': 'HH AY K IY', 'rizz': 'R IH Z', 'mid': 'M IH D',
         'yeeted': 'Y IY T IH D', 'burj': 'B ER JH', 'gimbal': ['G IH M B AH L', 'JH IH M B AH L'], 'skydivers': 'S K AY D AY V ER Z',
         'speedrunning': 'S P IY D R AH N IH NG',
         'capybara': ['K AE P IH B EH R AH', 'K AE P IH B AA R AH'], 'capybaras': ['K AE P IH B EH R AH Z', 'K AE P IH B AA R AH Z'],
         'moisturized': ['M OY S CH ER AY Z D', 'M OY S CH AH R AY Z D'],
         'thermopylae': ['TH ER M AA P AH L IY', 'TH ER M AA P IH L IY'], 'leonidas': 'L IY AA N AH D AH S',
         'kilometres': ['K IH L AA M AH T ER Z', 'K AH L AA M AH T ER Z']}   # Liste = mehrere Aussprachen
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
    if lw == 'a.m': return ['a', 'm']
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

WJ = os.environ.get('WORDS_JSON')   # optional: fertige Wortzeiten [[text, start, end], ...] (z. B. von ElevenLabs) statt PocketSphinx, geht auch für Deutsch
if WJ:
    wj = json.load(open(WJ, encoding='utf-8'))
    if len(wj) != len(tokens): sys.exit(f'Wortzeiten passen nicht zum Text ({len(wj)} von {len(tokens)} Wörtern)')
    norm = lambda x: re.sub(r"[^\w']+", '', x.lower())
    bad = [(i, t, w[0]) for i, (t, w) in enumerate(zip(tokens, wj)) if norm(w[0]) != norm(t)]
    if bad:
        print('Achtung: Wörter weichen vom Untertitel ab (Nr., Untertitel, Aufnahme):', bad[:8])
        if os.environ.get('WORDS_STRICT'): sys.exit('Abbruch (WORDS_STRICT)')
    words = [(t, float(w[1]), float(w[2])) for t, w in zip(tokens, wj)]
else:
    d = Decoder(samprate=16000, bestpath=False, beam=1e-80, wbeam=1e-60, pbeam=1e-80)   # breite Suche: robuster bei schnellen/ausdrucksstarken Stimmen
    for t in sorted(set(tokens)):
        if d.lookup_word(t) is None:
            if t in EXTRA:
                prons = EXTRA[t] if isinstance(EXTRA[t], list) else [EXTRA[t]]
                for k, pr in enumerate(prons): d.add_word(t if k == 0 else f'{t}({k + 1})', pr, k == len(prons) - 1)
            else: sys.exit(f'Wort fehlt im Wörterbuch: {t} (in EXTRA ergänzen)')
    d.set_align_text(' '.join(tokens))
    d.start_utt(); d.process_raw(audio, full_utt=True); d.end_utt()
    if d.hyp() is None:
        sys.exit('Alignment fehlgeschlagen: Die Aufnahme passt nicht zum Text. Wurde genau der Sprechertext eingesprochen (tts_text.py)?')
    words = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg()]
    words = [w for w in words if w[0] not in ('<sil>', '<s>', '</s>', '[NOISE]')]
    if len(words) != len(tokens) or any(w[0] != t for w, t in zip(words, tokens)):
        sys.exit(f'Alignment passt nicht zum Text ({len(words)} von {len(tokens)} Wörtern) – stimmt der eingesprochene Text?')

    # Wortanfänge an Pausen schärfen: PocketSphinx setzt den Anfang nach einer Pause manchmal zu spät oder mitten in die Stille.
    # Liegt vor dem erkannten Anfang eine Pause (>= 0,15 s still) und danach durchgehend Stimme, beginnt das Wort am Ende der Pause.
    pcm = array.array('h'); pcm.frombytes(audio)
    env = [math.sqrt(sum(v * v for v in pcm[i:i + 160]) / 160) for i in range(0, len(pcm) - 160, 160)]   # Pegel je 10 ms
    p95 = sorted(env)[int(len(env) * 0.95)]
    voiced = [e > 0.08 * p95 for e in env]           # deutlich hörbare Stimme
    quiet = [e < 0.03 * p95 for e in env]            # echte Stille (leise Laute wie f, s, h liegen darüber)
    def snap_start(k):
        t, a, b = words[k]
        f, fe = min(int(a * 100), len(voiced) - 1), min(int(b * 100), len(voiced) - 1)
        lo = int((words[k - 1][1] + 0.05) * 100) if k else 0
        if quiet[f]:                                        # Anfang liegt in echter Stille -> zum Einsatz der Stimme
            g = f
            while g < min(fe, f + 50) and quiet[g]: g += 1
            return (g / 100, None) if not quiet[g] and g < fe else (a, None)
        w0 = max(lo, f - 80)
        g = f
        while g > w0 and voiced[g - 1]: g -= 1              # zurück bis zur Stille
        if g <= w0 or voiced[g - 1]: return a, None
        s_ = g
        while s_ > lo and not voiced[s_ - 1]: s_ -= 1        # Länge der Pause
        if g - s_ < 15: return a, None
        while g > s_ and not quiet[g - 1]: g -= 1           # leiser Anlaut (f, s, h) gehört schon zum Wort
        return g / 100, s_ / 100
    for k in range(len(words)):
        a2, sil = snap_start(k)
        if abs(a2 - words[k][1]) > 0.04:
            print(f'Wortanfang korrigiert: {words[k][0]!r} {words[k][1]:.2f} -> {a2:.2f} s')
            words[k] = (words[k][0], a2, max(words[k][2], a2 + 0.05))
            if k and sil is not None and words[k - 1][2] > sil:
                words[k - 1] = (words[k - 1][0], words[k - 1][1], max(words[k - 1][1] + 0.05, sil))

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

# Einstellungen aus dem Video (VIDEO({ voice: { pause: [...], firstWord: {szene: s}, tail: {szene: s}, anchors: {szene: s} } }))
V = caps.get('voice') or {}
n = len(scenes)
W_FIRST = {int(k): float(v) for k, v in (V.get('firstWord') or {}).items()}   # Abstand Szenenstart -> erstes Wort (Standard 0,30 s)
EXTRA_PAUSE = V.get('pause') or [0.6]                                          # Gewicht der Zusatzpause nach jeder Szene
ANCHORS = {int(k): float(v) for k, v in (V.get('anchors') or {}).items()}      # Szene beginnt genau bei dieser Videozeit
TAILS = {int(k): float(v) for k, v in (V.get('tail') or {}).items()}           # feste Pause nach dem letzten Wort
SILENT = {si: float(scenes[si]['dur']) for si in range(n) if si not in first}  # Szenen ohne Text behalten ihre Länge
BASE_PAUSE, TAIL = 0.35, 1.0

def sim(x, a, b, t0, tprev):
    """Szenen a..b-1 ab der Zeit t0 mit Pausenfaktor x: (Szenenstarts, Stimm-Einsätze, Ende, letztes Stimmende)"""
    S, dst, cur, t = {}, {}, t0, tprev
    for si in range(a, b):
        S[si] = cur
        if si in SILENT: cur += SILENT[si]; continue
        dst[si] = max(cur + W_FIRST.get(si, 0.30) - (first[si] - cut[si]), t)
        t = dst[si] + (end[si] - cut[si])
        speech_end = dst[si] + (last[si] - cut[si])
        if si == n - 1: cur = speech_end + TAIL
        else: cur = speech_end + (TAILS[si] if si in TAILS else BASE_PAUSE + EXTRA_PAUSE[si % len(EXTRA_PAUSE)] * x)
    return S, dst, cur, t

bounds = sorted({0, n} | {a for a in ANCHORS if 0 < a < n})
S_all, dst, t_cur, t_prev = {}, {}, 0.0, 0.0
for j in range(len(bounds) - 1):
    a, b = bounds[j], bounds[j + 1]
    last_seg = b == n
    target = TOTAL if last_seg else ANCHORS[b]
    free = any(si in first and si not in TAILS and si != n - 1 for si in range(a, b))
    S, d, e, tp = sim(0.0, a, b, t_cur, t_prev)
    if e > target + 0.02 and not (last_seg and not free):
        print(f'Hinweis: Szenen {a + 1}–{b} brauchen {e - t_cur:.1f} s, vorgesehen sind {target - t_cur:.1f} s (Ziel {target:.1f} s).')
        if last_seg: TOTAL = target = math.ceil(e * 10) / 10
    elif free:
        lo, hi = 0.0, 40.0
        for _ in range(60):
            mid = (lo + hi) / 2
            if sim(mid, a, b, t_cur, t_prev)[2] < target: lo = mid
            else: hi = mid
        S, d, e, tp = sim(lo, a, b, t_cur, t_prev)
        print(f'Szenen {a + 1}–{b}: Pausenfaktor {lo:.2f}')
    elif last_seg:
        TOTAL = math.ceil(e * 10) / 10    # alles fest: Länge ergibt sich aus den Pausen
    elif abs(e - target) > 0.03:
        print(f'Hinweis: Szenen {a + 1}–{b} enden bei {e:.2f} s statt {target:.2f} s (alles fest).')
    S_all.update(S); dst.update(d); t_prev = tp
    t_cur = e if (e > target + 0.02 or not free and not last_seg and abs(e - target) > 0.03) else target
S_all[n] = TOTAL
scene_dur = [round(S_all[i + 1] - S_all[i], 3) for i in range(n)]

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
print(f'Wörter: {len(tokens)} / Video: {TOTAL:.1f} s')
for si in range(n):
    if si in first: print(f'Szene {si + 1:2d}: {S_all[si]:6.2f}–{S_all[si + 1]:6.2f} s (vorher {scenes[si]["dur"]:.1f} s, jetzt {scene_dur[si]:.2f} s)  erstes Wort bei {to_video(si, first[si]):6.2f} s, letztes Wort bei {to_video(si, last[si]):6.2f} s')
    else: print(f'Szene {si + 1:2d}: {S_all[si]:6.2f}–{S_all[si + 1]:6.2f} s (stumm, {scene_dur[si]:.2f} s)')
