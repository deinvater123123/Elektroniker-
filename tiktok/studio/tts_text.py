# Baut den Sprechertext für ElevenLabs aus den Untertiteln eines Videos (gleiche Zahlwörter wie align_voice.py)
#   python3 -I tiktok/studio/tts_text.py <captions.json>   -> Text auf stdout
import sys, json, re
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num_words(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (num_words(n % 100) if n % 100 else [])
    if 2000 <= n < 2010: return ['two', 'thousand'] + ([ONES[n % 10]] if n % 10 else [])
    if 1900 <= n < 2100: return num_words(n // 100) + (num_words(n % 100) if n % 100 else ['hundred'])
    return num_words(n // 1000) + ['thousand'] + (num_words(n % 1000) if n % 1000 else [])
def say(word):
    w = word.replace('*', '')
    if re.search(r'\d', w):
        if w.startswith('11:47'): return 'eleven forty-seven' + w[5:]
        return re.sub(r'(\d[\d,]*)(%?)', lambda m: ' '.join(num_words(int(m.group(1).replace(',', '')))) + (' percent' if m.group(2) else ''), w)
    return w
caps = json.load(open(sys.argv[1], encoding='utf-8'))
paras = []
for sc in caps['scenes']:
    text = ' '.join(' '.join(say(w) for w in re.split(r'\s+', ch.strip())) for ch in sc['chunks'])
    text = re.sub(r'\.\.\.\s*\.\.\.\s*', '... ', text)
    text = re.sub(r'\bT-REX\b', 'T-Rex', text)
    text = re.sub(r'\s+', ' ', text).strip()
    if text: paras.append(text)
print('\n\n'.join(paras))
