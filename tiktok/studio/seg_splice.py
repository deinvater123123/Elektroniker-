# Volti Studio – Sätze in einem Erzählerclip durch neu erzeugte Sätze ersetzen (2026-12-14, Wunsch des Nutzers: „Hinter ihnen“, „Schaffen sie es?“, immer Plural)
#
#   python3 -I tiktok/studio/seg_splice.py            (aus dem Projektordner)
#
# Der Erzählerclip `narrA` ist ein langer Take mit Wortzeiten (in `<video>_de_clips.json`). Einzelne Sätze werden durch kurze neue Clips ersetzt:
#   1. Pausen im neuen Satz auf höchstens 0,12 s kürzen, Satzende nach der Energie beschneiden, leicht beschleunigen (atempo), damit das Tempo zum langen Take passt
#   2. so setzen, dass das Schlüsselwort (z. B. „Nachtkrapp.“) auf derselben Zeit liegt wie vorher (Toleranz 0,08 s), mit mindestens 0,10 s Abstand zu den Nachbarwörtern
#   3. Pegel an den ersetzten Satz angleichen; die Gesamtlänge und alle Zeiten der übrigen Wörter bleiben unverändert
# Ergebnis: neue narrA-Datei (überschreibt die alte, Sicherung vorher anlegen!) und neue Wortzeiten in der clips.json.
import json, os, subprocess, sys
import numpy as np

SR = 44100
V = 'tiktok/voice/'
GAPMAX = 0.12      # längste Pause innerhalb des neuen Satzes
MINGAP = 0.10      # Mindestabstand zu den Nachbarwörtern
PREFGAP = 0.18     # gewünschter Abstand zum vorigen Wort
KEYTOL = 0.08      # erlaubte Abweichung des Schlüsselworts

CFG = {
    'nachtkrapp': [
        dict(old=['Hinter', 'ihm:', 'der', 'Nachtkrapp.'], clip='yusuf_nachtkrapp_de_pl1.mp3', words=[['Hinter', 0.144, 0.48], ['ihnen:', 0.56, 1.12], ['der', 1.36, 1.52], ['Nachtkrapp.', 1.68, 2.8]], key='last'),
        dict(old=['Schafft', 'er', 'es?'], clip='yusuf_pl_schaffen.mp3', words=[['Schaffen', 0.4, 0.72], ['sie', 0.8, 0.88], ['es?', 0.96, 1.44]], key='first'),
        dict(old=['Er', 'bog', 'in', 'eine', 'Gasse', 'ab.'], clip='yusuf_nachtkrapp_de_pl3.mp3', words=[['Sie', 0.24, 0.4], ['bogen', 0.44, 0.72], ['in', 0.8, 0.88], ['eine', 0.92, 1.12], ['Gasse', 1.2, 1.44], ['ab.', 1.52, 2.0]], key='first'),
    ],
    'chupacabra': [
        dict(old=['Hinter', 'ihm:', 'der', 'Chupacabra.'], clip='yusuf_chupacabra_de_pl1.mp3', words=[['Hinter', 0.144, 0.48], ['ihnen:', 0.56, 1.12], ['der', 1.36, 1.6], ['Chupacabra.', 1.64, 2.96]], key='last'),
        dict(old=['Schafft', 'er', 'es?'], clip='yusuf_pl_schaffen.mp3', words=[['Schaffen', 0.4, 0.72], ['sie', 0.8, 0.88], ['es?', 0.96, 1.44]], key='first'),
        dict(old=['Er', 'rannte', 'über', 'den', 'Dorfplatz.'], clip='yusuf_chupacabra_de_pl3.mp3', words=[['Sie', 0.24, 0.4], ['rannten', 0.48, 0.8], ['über', 0.88, 1.04], ['den', 1.12, 1.2], ['Dorfplatz.', 1.24, 2.08]], key='first'),
    ],
}


def decode(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').copy()


def encode(x, path):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', path], input=x.astype('<f4').tobytes(), check=True)


def tempo(x, f):
    if abs(f - 1) < 1e-6: return x
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-filter:a', f'atempo={f:.5f}', '-f', 'f32le', '-'],
                         input=x.astype('<f4').tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').copy()


def is_tag_run(words):
    # Markiert Stimmungs-Tags ([dramatically], [trembling voice]) – sie haben keine Sprache
    tag = [False] * len(words); inside = False
    for i, (t, a, b) in enumerate(words):
        if t.startswith('[') and not t.endswith(']'): inside = True; tag[i] = True; continue
        if inside:
            tag[i] = True
            if t.endswith(']'): inside = False
            continue
        tag[i] = t.startswith('[') and t.endswith(']')
    return tag


def rms(x): return float(np.sqrt(np.mean(x ** 2) + 1e-12))


def build_snippet(x, words):
    """Pausen kürzen, Ende nach Energie beschneiden. Rückgabe: Audio, neue Wortzeiten relativ zum Start."""
    peak = float(np.max(np.abs(x)))
    # Satzende nach Energie: letzter 10-ms-Rahmen über −42 dB zur Spitze
    fr = int(0.01 * SR); n = len(x) // fr
    env = np.array([rms(x[i * fr:(i + 1) * fr]) for i in range(n)])
    thr = peak * 10 ** (-42 / 20)
    idx = np.where(env > thr)[0]
    e_end = (idx[-1] + 1) * fr / SR if len(idx) else len(x) / SR
    last_end = min(words[-1][2] + 0.05, e_end + 0.04)
    segs, out_words, cur = [], [], 0.0
    for i, (t, s, e) in enumerate(words):
        a = max(0.0, s - (0.03 if i == 0 else GAPMAX / 2))
        if i + 1 < len(words):
            gap = words[i + 1][1] - e
            b = e + GAPMAX / 2 if gap > GAPMAX else (e + words[i + 1][1]) / 2
            if gap > GAPMAX: pass
        else:
            b = last_end
        # Anschluss an das vorige Wort: bei kleiner Lücke beginnt dieses Segment dort, wo das vorige endete
        if i > 0 and (s - words[i - 1][2]) <= GAPMAX: a = segs_end
        seg = x[int(a * SR):int(b * SR)].copy()
        segs.append(seg); out_words.append([t, cur + (s - a), cur + (e - a)])
        cur += (b - a); segs_end = b
    y = np.concatenate(segs)
    fi = int(0.008 * SR)
    y[:fi] *= np.linspace(0, 1, fi); y[-fi:] *= np.linspace(1, 0, fi)
    return y, out_words


def main():
    for video, reps in CFG.items():
        cp = V + f'yusuf_{video}_de_clips.json'
        spec = json.load(open(cp, encoding='utf-8'))
        c0 = spec['clips'][0]
        assert c0['file'].endswith('_narrA.mp3'), c0['file']
        x = decode(V + c0['file']); words = [list(w) for w in c0['words']]
        tags = is_tag_run(words)
        out = x.copy()
        new_words = {}
        removed = set()
        for r in reps:
            # Satz im alten Clip suchen
            sp = [i for i in range(len(words)) if not tags[i]]
            texts = [words[i][0] for i in sp]
            pos = [k for k in range(len(texts) - len(r['old']) + 1) if texts[k:k + len(r['old'])] == r['old']]
            assert len(pos) == 1, (video, r['old'], pos)
            k0 = pos[0]; first, last = sp[k0], sp[k0 + len(r['old']) - 1]
            prev_end = words[sp[k0 - 1]][2] if k0 > 0 else 0.0
            next_start = words[sp[k0 + len(r['old'])]][1] if k0 + len(r['old']) < len(sp) else len(x) / SR
            os_, oe = words[first][1], words[last][2]
            ks = words[last][1] if r['key'] == 'last' else words[first][1]
            snd = decode(V + r['clip'])
            snip, nw = build_snippet(snd, r['words'])
            kn = nw[-1][1] if r['key'] == 'last' else nw[0][1]       # Schlüsselwort im Snippet (vor dem Tempo)
            # Tempo so wählen, dass das Schlüsselwort passt (Startwert 1,10 = Tempo des langen Takes); erst mit angenehmer Pause davor (0,18 s) und enger Toleranz, dann gröber
            best = None
            for pref, tol in ((PREFGAP, KEYTOL), (MINGAP, KEYTOL), (MINGAP, 9.0)):
                for f in [1.10 + 0.02 * j for j in range(0, 11)]:
                    total = len(snip) / SR / f; key = kn / f
                    lo, hi = prev_end + pref, next_start - MINGAP
                    if total > hi - lo: continue
                    S = min(max(ks - key, lo), hi - total)
                    dev = abs(S + key - ks)
                    if dev <= tol: best = (dev, f, S, total, key); break
                if best: break
            dev, f, S, total, key = best
            print(f'{video}: {r["old"]} -> {[w[0] for w in nw]}  Tempo {f:.2f}, Länge {total:.2f} s (vorher {oe - os_:.2f} s), Schlüsselwort {S + key:.2f} s (vorher {ks:.2f} s, Abweichung {dev:.2f} s), Lücke davor {S - prev_end:.2f} s, danach {next_start - S - total:.2f} s')
            if dev > KEYTOL: print('   WARNUNG: Schlüsselwort verschoben')
            y = tempo(snip, f)
            # Pegel angleichen (Sprache des alten Satzes gegen Sprache des neuen)
            g = float(np.clip(rms(out[int(os_ * SR):int(oe * SR)]) / rms(y), 0.5, 2.0)); y = y * g
            # altes Wortmaterial entfernen und neuen Satz einsetzen
            z0 = int(max(prev_end + 0.05, os_ - 0.03) * SR); z1 = int(min(next_start - 0.05, oe + 0.06) * SR)
            out[z0:z1] = 0
            a0 = int(S * SR); out[a0:a0 + len(y)] += y[:len(out) - a0]
            for j in range(first, last + 1): removed.add(j)
            new_words[first] = [[w[0], round(S + w[1] / f, 3), round(S + w[2] / f, 3)] for w in nw]
        # neue Wortliste
        res = []
        for i, w in enumerate(words):
            if i in new_words: res.extend(new_words[i])
            elif i in removed: continue
            else: res.append(w)
        c0['words'] = res
        encode(np.clip(out, -1, 1), V + c0['file'])
        json.dump(spec, open(cp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'{video}: {c0["file"]} neu geschrieben ({len(out) / SR:.2f} s, vorher {len(x) / SR:.2f} s)')


if __name__ == '__main__':
    main()
