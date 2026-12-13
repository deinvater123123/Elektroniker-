# Yusuf und der Chupacabra, Stimmen der Fassung 2026-12-13 (zweite Absprache: Held heißt „Akh Ahmed“, ab 40 s dritte Person mit Erzähler)
#
#   python3 -I tiktok/studio/cc_voice_build.py <Ordner mit den Quelldateien> <Ordner tiktok/voice>
#
# Quelldateien im Ordner: narrA_orig.mp3 + clips_orig.json (alter Erzählerclip des Chupacabra mit „Yusuf“),
#   nk_narrA.mp3 + nk_clips.json + nk_n1.mp3 (fertige Clips des Nachtkrapp, gleiche Stimme Mike, gleicher Text „Ach Ahmed …“),
#   und die neu erzeugten Clips y1, y2, y3 (Yusuf, Elias – Deep) sowie n2, n3 (Erzähler) als <name>.mp3.
#
# Der alte Erzählerclip wird an zwei Stellen ersetzt (Schnitte in kurzen Pausen, 8 ms Überblendung), damit kein neuer Erzählertext erzeugt werden muss:
#   1. „Yusuf rannte um sein Leben.“ -> „Ach Ahmed rannte um sein Leben.“ (aus dem Nachtkrapp-Clip)
#   2. „Yusuf schloss die Augen. Und dann …“ -> „Ach Ahmed schloss die Augen. Und dann …“ (aus dem Nachtkrapp-Clip)
# Sprechtext „Ach“, Untertitel „Akh“ (die Wortlisten tragen die Untertitel-Schreibweise).
# Danach schreibt das Skript clips.json (Reihenfolge: narrA, n1, y1, n2, y2, y3, n3, y5, narrB) für voice_clips.py.
import sys, os, json, subprocess, shutil
import numpy as np

src, out = sys.argv[1:3]
SR = 44100
def decode(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').copy()
def save(x, f):
    tmp = f + '.f32'; x.astype('<f4').tofile(tmp)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '192k', f], check=True)
    os.remove(tmp)
def fade(x, n_in=0, n_out=0):
    x = x.copy()
    if n_in: x[:n_in] *= np.linspace(0, 1, n_in)
    if n_out: x[-n_out:] *= np.linspace(1, 0, n_out)
    return x
S = lambda t: int(round(t * SR))
FADE = S(0.008)
Z = lambda s: np.zeros(S(s), dtype='<f4')

orig = json.load(open(os.path.join(src, 'clips_orig.json'), encoding='utf-8'))
nk = json.load(open(os.path.join(src, 'nk_clips.json'), encoding='utf-8'))
narrA = decode(os.path.join(src, 'narrA_orig.mp3'))
nkA = decode(os.path.join(src, 'nk_narrA.mp3'))
wordsA = orig['clips'][0]['words']
nkW = [c for c in nk['clips'] if c['file'].endswith('narrA.mp3')][0]['words']
n1W = [c for c in nk['clips'] if c['file'].endswith('n1.mp3')][0]['words']

# Wortzeiten der neuen Clips (ElevenLabs, creative_get_flow_run_status)
W = {
 'y1': [['[confidently]', 0, 0.069], ['Dieser', 0.08, 0.48], ['Hund,', 0.64, 1.16], ['dieser', 1.28, 1.6], ['Gundi.', 1.84, 2.52], ['Was', 2.72, 2.96], ['will', 3.04, 3.28], ['der', 3.36, 3.44], ['mir?', 3.52, 4.08]],
 'y2': [['[confidently]', 0, 0.069], ['Ich', 0.08, 0.16], ['geb', 0.24, 0.4], ['dem', 0.48, 0.56], ['Suplex.', 0.72, 1.68]],
 'y3': [['[shouting]', 0, 0.067], ['Ich', 0.08, 0.16], ['mach', 0.24, 0.4], ['Hundebraten', 0.48, 1.28], ['aus', 1.4, 1.52], ['dem.', 1.68, 2.0]],
 'n2': [['[dramatically]', 0, 0.067], ['Er', 0.08, 0.24], ['packte', 0.4, 0.88], ['zu.', 0.96, 1.68]],
 'n3': [['[dramatically]', 0, 0.133], ['Ein', 0.16, 0.4], ['Wurf.', 0.48, 1.28], ['Dann', 1.6, 1.84], ['war', 2, 2.16], ['es', 2.24, 2.32], ['still.', 2.52, 2.96]],
}

# --- Teil 1: Kopf aus dem Nachtkrapp-Clip („Ach Ahmed rannte um sein Leben.“, 0,04 bis 2,68 s)
leben = [w for w in nkW if w[0] == 'Leben.'][0]
HEAD0, HEAD1 = 0.04, round(leben[2] + 0.04, 2)
head = nkA[S(HEAD0):S(HEAD1)]
head_words = [w for w in nkW if w[1] >= HEAD0 and w[2] <= HEAD1 + 0.001 and not w[0].startswith('[')]
# --- Teil 2: Ende aus dem Nachtkrapp-Clip („Ach Ahmed schloss die Augen. Und dann …“), 0,14 s vor „Akh“ bis zum Ende
i_sich = [i for i, w in enumerate(nkW) if w[0] == 'sich.'][0]
akh = nkW[i_sich + 1]
assert akh[0] == 'Akh'
TAIL0 = round(akh[1] - 0.14, 2)
tail = nkA[S(TAIL0):]
tail_words = [w for w in nkW[i_sich + 1:]]

# Schnittpunkte im alten Chupacabra-Clip (jeweils in einer Pause)
CUT1, CUT2, CUT3 = 2.28, 3.96, 29.06     # hinter „Mitternacht.“ (2,16), vor „Hinter“ (4,08), hinter „sich.“ (29,04)
P0, P1, P2 = 0.06, 0.06, 0.10
a = narrA[:S(CUT1)]
mid = narrA[S(CUT2):S(CUT3)]
new = np.concatenate([fade(a, 0, FADE), Z(P0), fade(head, FADE, FADE), Z(P1), fade(mid, FADE, FADE), Z(P2), fade(tail, FADE, 0)])
t_head = CUT1 + P0 - HEAD0                    # Verschiebung der Kopf-Wörter
t_mid = CUT1 + P0 + (HEAD1 - HEAD0) + P1      # Beginn des alten Mittelteils im neuen Clip
d_mid = t_mid - CUT2                          # Verschiebung der alten Mittelwörter
t_tail = t_mid + (CUT3 - CUT2) + P2           # Beginn des Endstücks im neuen Clip
d_tail = t_tail - TAIL0

words = [[t, a_, b_] for t, a_, b_ in wordsA if b_ <= CUT1 + 0.001]
words += [[t, round(a_ + t_head, 3), round(b_ + t_head, 3)] for t, a_, b_ in head_words]
words += [[t, round(a_ + d_mid, 3), round(b_ + d_mid, 3)] for t, a_, b_ in wordsA if a_ >= CUT2 - 0.001 and b_ <= CUT3 + 0.001]
words += [[t, round(a_ + d_tail, 3), round(b_ + d_tail, 3)] for t, a_, b_ in tail_words]

os.makedirs(out, exist_ok=True)
save(new, os.path.join(out, 'yusuf_chupacabra_de_narrA.mp3'))
shutil.copy(os.path.join(src, 'nk_n1.mp3'), os.path.join(out, 'yusuf_chupacabra_de_n1.mp3'))
for k in ('n2', 'n3', 'y1', 'y2', 'y3'):
    shutil.copy(os.path.join(src, k + '.mp3'), os.path.join(out, f'yusuf_chupacabra_de_{k}.mp3'))
old = {c['file']: c for c in orig['clips']}
y5, narrB = old['yusuf_chupacabra_de_y5.mp3'], old['yusuf_chupacabra_de_narrB.mp3']
clips = [
  {'file': 'yusuf_chupacabra_de_narrA.mp3', 'voice': 'narrator', 'words': words},
  {'file': 'yusuf_chupacabra_de_n1.mp3', 'voice': 'narrator', 'words': n1W},
  {'file': 'yusuf_chupacabra_de_y1.mp3', 'voice': 'yusuf', 'words': W['y1']},
  {'file': 'yusuf_chupacabra_de_n2.mp3', 'voice': 'narrator', 'words': W['n2'], 'gap': 0.25},
  {'file': 'yusuf_chupacabra_de_y2.mp3', 'voice': 'yusuf', 'words': W['y2']},
  {'file': 'yusuf_chupacabra_de_y3.mp3', 'voice': 'yusuf', 'words': W['y3'], 'gap': 0.25},
  {'file': 'yusuf_chupacabra_de_n3.mp3', 'voice': 'narrator', 'words': W['n3']},
  y5, narrB]
info = orig['_info'] + ' | 2026-12-13 (zweite Neufassung): Held heißt „Akh Ahmed“ (Sprechtext „Ach Ahmed“), ab 40 s Erzähler in der dritten Person und neue Yusuf-Zeilen (Hund/Gundi, Suplex, Hundebraten); Kopf und Ende des Erzählerclips aus dem Nachtkrapp-Clip gespleißt (cc_voice_build.py), n1 vom Nachtkrapp übernommen; neu erzeugt: y1, y2, y3, n2, n3 (Flow ZHpLCYLO72JAOWD8TojZ, 100 Credits, je einmal).'
json.dump({'_info': info, 'gap': orig['gap'], 'clips': clips}, open(os.path.join(out, 'yusuf_chupacabra_de_clips.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('neuer Clip A:', round(len(new) / SR, 2), 's;', len(words), 'Wörter; Kopf', HEAD0, '-', HEAD1, '; Endstück ab', TAIL0, 'Verschiebungen', round(t_head, 3), round(d_mid, 3), round(d_tail, 3))
print([w for w in words if w[0] in ('Mitternacht.', 'Akh', 'Ahmed', 'Leben.', 'Hinter', 'Chupacabra.', 'sich.', 'Augen.', 'Und', '…', 'Das')])
