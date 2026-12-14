# Ersetzt den Eröffnungssatz der beiden Ahmed-Videos durch „Akh Ahmed und Tim Gioh rannten um ihr Leben.“ (Wunsch des Nutzers 2026-12-14)
#   python3 -I tiktok/studio/head_splice.py   (aus dem Repo-Wurzelordner; Original-Erzählerclips vorher sichern, sie werden überschrieben)
# Neuer Clip: tiktok/voice/yusuf_head_ahmed_tim.mp3 (Mike, 3,28 s, Sprechtext „Ach Ahmed und Tim Gioh rannten um ihr Leben.“)
# Schnitte in Satzpausen, 8 ms Überblendung; die Wortlisten tragen die Untertitel-Schreibweise („Akh“).
import sys, os, json, subprocess
import numpy as np
SR = 44100
V = 'tiktok/voice/'
def decode(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').copy()
def save(x, f):
    tmp = f + '.f32'; x.astype('<f4').tofile(tmp)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '192k', f], check=True)
    os.remove(tmp)
def fade(x, a=0, b=0):
    x = x.copy()
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
S = lambda t: int(round(t * SR)); FADE = S(0.008)
head = decode(V + 'yusuf_head_ahmed_tim.mp3'); HL = len(head) / SR
HW = [['[dramatically]', 0, 0.067], ['Akh', 0.08, 0.32], ['Ahmed', 0.4, 0.8], ['und', 0.88, 0.96], ['Tim', 1.08, 1.2], ['Gioh', 1.24, 1.6],
      ['rannten', 1.68, 2.08], ['um', 2.16, 2.24], ['ihr', 2.32, 2.48], ['Leben.', 2.56, 3.28]]
# Schnitte: (Anfang behalten bis cut1 | None), Ende des ersetzten Satzes cut2, Pause nach dem neuen Satz, Wörter ab first_keep behalten
CFG = {
  'nachtkrapp': dict(cut1=0.0, cut2=2.80, pause=0.16, first_keep=2.9),
  'chupacabra': dict(cut1=2.27, cut2=5.05, pause=0.12, first_keep=5.1),
}
for v, c in CFG.items():
    f = V + f'yusuf_{v}_de_narrA.mp3'; x = decode(f)
    jf = V + f'yusuf_{v}_de_clips.json'; d = json.load(open(jf, encoding='utf-8'))
    w = d['clips'][0]['words']
    keep0 = [list(t) for t in w if t[2] <= c['cut1'] + 0.01] if c['cut1'] > 0 else []
    pre = x[:S(c['cut1'])]; post = x[S(c['cut2']):]
    new = np.concatenate([fade(pre, 0, FADE) if len(pre) else pre, fade(head, FADE if len(pre) else 0, FADE), np.zeros(S(c['pause']), dtype='<f4'), fade(post, FADE, 0)])
    t_head = c['cut1']; shift = t_head + HL + c['pause'] - c['cut2']
    words = keep0 + [[t, round(a + t_head, 3), round(b + t_head, 3)] for t, a, b in HW]
    words += [[t, round(a + shift, 3), round(b + shift, 3)] for t, a, b in w if a >= c['first_keep']]
    d['clips'][0]['words'] = words
    d['_info'] += ' | 2026-12-14: Eröffnungssatz im Erzählerclip narrA durch „Ach Ahmed und Tim Gioh rannten um ihr Leben.“ ersetzt (head_splice.py, neuer Clip yusuf_head_ahmed_tim.mp3, 30 Credits, ein Take für beide Videos).'
    save(new, f); json.dump(d, open(jf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(v, 'narrA neu: %.2f s (vorher %.2f s), Verschiebung der alten Wörter %.2f s, %d Wörter' % (len(new) / SR, len(x) / SR, shift, len(words)))
