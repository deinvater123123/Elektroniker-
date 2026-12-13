# Yusuf und der Nachtkrapp, Stimmen der Fassung 2026-12-13 (Held heißt jetzt „Akh Ahmed“, ab 40 s Erzähler in der dritten Person)
#
#   python3 -I tiktok/studio/nk_voice_build.py <ordner mit den heruntergeladenen Clips> <ordner tiktok/voice>
#
# Der alte Erzählerclip (narrA_orig.mp3 + clips_orig.json) wird an zwei Stellen ersetzt (Satzgrenzen in kurzen Pausen, 8 ms Überblendung):
#   1. Satz „Yusuf rannte um sein Leben.“ -> headA.mp3 „Ach Ahmed rannte um sein Leben.“
#   2. alles ab „Der Schnabel öffnete sich.“ -> tailA.mp3 „Der Schnabel öffnete sich. Ach Ahmed schloss die Augen. Und dann …“
# Sprechtext „Ach“, Untertitel „Akh“ (die Wortlisten tragen die Untertitel-Schreibweise). Danach schreibt das Skript clips.json
# (Reihenfolge: narrA, n1, y1, n2, y2, y3, n3, y4, narrB) für voice_clips.py.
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

orig = json.load(open(os.path.join(src, 'clips_orig.json'), encoding='utf-8'))
narrA = decode(os.path.join(src, 'narrA_orig.mp3'))
wordsA = [w for w in orig['clips'][0]['words']]
head, tail = decode(os.path.join(src, 'headA.mp3')), decode(os.path.join(src, 'tailA.mp3'))
W = {   # Wortzeiten der neuen Clips (ElevenLabs), „Ach“ -> „Akh“
 'headA': [['[dramatically]', 0, 0.067], ['Akh', 0.08, 0.32], ['Ahmed', 0.4, 0.88], ['rannte', 0.96, 1.36], ['um', 1.44, 1.52], ['sein', 1.64, 1.76], ['Leben.', 1.84, 2.64]],
 'tailA': [['[dramatically]', 0, 0.067], ['Der', 0.08, 0.24], ['Schnabel', 0.32, 0.8], ['öffnete', 0.88, 1.28], ['sich.', 1.36, 1.88], ['Akh', 2.16, 2.4], ['Ahmed', 2.48, 2.8],
           ['schloss', 2.88, 3.12], ['die', 3.2, 3.28], ['Augen.', 3.36, 3.92], ['Und', 4.16, 4.32], ['dann', 4.36, 4.64], ['…', 4.72, 5.04]],
 'n1': [['[dramatically]', 0, 0.067], ['Doch', 0.08, 0.32], ['Akh', 0.4, 0.64], ['Ahmed', 0.72, 1.12], ['öffnete', 1.28, 1.68], ['die', 1.76, 1.84], ['Augen.', 1.92, 2.56]],
 'n2': [['[dramatically]', 0, 0.067], ['Er', 0.08, 0.24], ['ballte', 0.4, 0.8], ['die', 0.88, 0.96], ['Fäuste.', 1.04, 2.0]],
 'n3': [['[dramatically]', 0, 0.133], ['Ein', 0.16, 0.4], ['Schlag.', 0.48, 1.04], ['Dann', 1.6, 1.84], ['war', 1.92, 2.0], ['es', 2.08, 2.24], ['still.', 2.44, 2.88]],
 'y1': [['[confidently]', 0, 0.069], ['Dieser', 0.08, 0.56], ['dumme', 0.64, 0.96], ['Gundi.', 1.04, 1.64], ['Der', 1.84, 2.0], ['weiß', 2.08, 2.24], ['nicht,', 2.32, 2.44],
        ['dass', 2.48, 2.72], ['ich', 2.8, 2.96], ['Remo', 3.04, 3.36], ['bin.', 3.44, 3.92]],
 'y2': [['[confidently]', 0, 0.069], ['Ich', 0.08, 0.24], ['komm', 0.293, 0.4], ['von', 0.52, 0.64], ['zehn', 0.72, 0.96], ['Runden', 1.04, 1.28], ['Sparring', 1.36, 1.76],
        ['mit', 1.84, 2.0], ['Tim', 2.12, 2.24], ['Gioh.', 2.32, 3.12]],
 'y3': [['[shouting]', 0, 0.067], ['Ich', 0.08, 0.16], ['hau', 0.2, 0.32], ['den', 0.4, 0.56], ['weg', 0.64, 0.8], ['wie', 0.88, 0.96], ['ne', 1.08, 1.2], ['Eins!', 1.28, 2.08]],
}
# Schnittpunkte im alten Clip (jeweils in einer Pause): 2.28 s (vor „Hinter“, 2.32), 23.74 s (vor „Der Schnabel“, 23.817)
CUT1, CUT2, PAUSE1 = 2.28, 23.74, 0.31
mid = narrA[S(CUT1):S(CUT2)]
new = np.concatenate([fade(head, 0, FADE), np.zeros(S(PAUSE1), dtype='<f4'), fade(mid, FADE, FADE), fade(tail, FADE, 0)])
d1 = len(head) / SR + PAUSE1 - CUT1                 # Verschiebung der alten Wörter hinter dem ersten Schnitt
t_tail = len(head) / SR + PAUSE1 + (CUT2 - CUT1)    # Beginn des neuen Endstücks
words = [list(w) for w in W['headA']]
words += [[t, round(a + d1, 3), round(b + d1, 3)] for t, a, b in wordsA if a >= 2.3 and b <= CUT2 + 0.01 and not (t.startswith('[dramatically]') and a > 23.0)]
words += [[t, round(a + t_tail, 3), round(b + t_tail, 3)] for t, a, b in W['tailA']]
os.makedirs(out, exist_ok=True)
save(new, os.path.join(out, 'yusuf_nachtkrapp_de_narrA.mp3'))
names = {'n1': 'n1', 'n2': 'n2', 'n3': 'n3', 'y1': 'y1', 'y2': 'y2', 'y3': 'y3'}
for k in names: shutil.copy(os.path.join(src, k + '.mp3'), os.path.join(out, f'yusuf_nachtkrapp_de_{k}.mp3'))
old = {c['file']: c for c in orig['clips']}
y4, narrB = old['yusuf_nachtkrapp_de_y4.mp3'], old['yusuf_nachtkrapp_de_narrB.mp3']
clips = [
  {'file': 'yusuf_nachtkrapp_de_narrA.mp3', 'voice': 'narrator', 'words': words},
  {'file': 'yusuf_nachtkrapp_de_n1.mp3', 'voice': 'narrator', 'words': W['n1']},
  {'file': 'yusuf_nachtkrapp_de_y1.mp3', 'voice': 'yusuf', 'words': W['y1']},
  {'file': 'yusuf_nachtkrapp_de_n2.mp3', 'voice': 'narrator', 'words': W['n2'], 'gap': 0.25},
  {'file': 'yusuf_nachtkrapp_de_y2.mp3', 'voice': 'yusuf', 'words': W['y2']},
  {'file': 'yusuf_nachtkrapp_de_y3.mp3', 'voice': 'yusuf', 'words': W['y3'], 'gap': 0.25},
  {'file': 'yusuf_nachtkrapp_de_n3.mp3', 'voice': 'narrator', 'words': W['n3']},
  y4, narrB]
info = orig['_info'] + ' | 2026-12-13 (zweite Neufassung): Held heißt „Akh Ahmed“ (Sprechtext „Ach Ahmed“), ab 40 s Erzähler in der dritten Person und neue Yusuf-Zeilen (Gundi/Remo, Sparring mit Tim Gioh, wie ne Eins). narrA = alter Clip mit zwei ersetzten Stellen (nk_voice_build.py: headA, tailA), neu erzeugt: headA, tailA, n1, n2, n3 (Mike) und y1, y2, y3 (Elias), zusammen 211 Credits, je Zeile einmal.'
json.dump({'_info': info, 'gap': orig['gap'], 'clips': clips}, open(os.path.join(out, 'yusuf_nachtkrapp_de_clips.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('neuer Clip A:', round(len(new) / SR, 2), 's;', len(words), 'Wörter; d1 =', round(d1, 3), 'Endstück ab', round(t_tail, 2), 's')
print([w for w in words if w[0] in ('Akh', 'Ahmed', 'Hinter', 'Der', 'Schnabel', 'Nachtkrapp.', 'Nacken.', 'Leben.')])
