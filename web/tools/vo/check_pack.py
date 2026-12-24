"""Listen to a finished voice pack: every line in index.json is cut out of its mp3 as the game would and recognised; prints the lines that do not say their text.
Usage: python3 check_pack.py MODEL_DIR zh PACK_DIR"""
import json, sys, pathlib, re, numpy as np
from rapidfuzz.distance import Levenshtein as Lev
from split_asr import rec, phon, load
M, L, D = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3]); I = json.load(open(D / 'index.json')); n = 0; odd = []; r = rec(M, L); lv = {}
for b, a in I.items():
    if b[0] == '_': continue
    x = load(D / f'{b}.mp3'); g = I.get('_gain', {}).get(b, 1); fr = []
    for t, s, e, *_ in a:
        y = x[int(s * 16000):int(e * 16000)]; q = r.create_stream(); q.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), y, np.zeros(6000, np.float32)])); r.decode_stream(q)
        h = re.sub(r'<\|[^|]*\|>', '', q.result.text); w = phon(t, L); d = Lev.distance(w, phon(h, L)) / max(3, len(w)); n += 1; fr.append(y)
        if d > .45: odd.append(f'{b}: {t} ← {h or "(nothing)"} {e - s:.1f}s')
    z = np.concatenate(fr); f = np.sqrt((z[:len(z) // 160 * 160].reshape(-1, 160) ** 2).mean(1)); lv[b] = round(float(np.sqrt((f[f > f.max() * .1] ** 2).mean())) * g, 3)
print(L, n, 'lines,', len(odd), 'to look at; loudness', lv); [print('  ', o) for o in odd]
