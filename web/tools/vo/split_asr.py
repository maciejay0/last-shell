"""Cut a whole-demon recording into single lines by what is actually said, not only by the pauses, and grade every line.
Speech recognition (sherpa-onnx SenseVoice: zh/en/ja) gives timed tokens; the recording is cut at every pause ≥ 0.1 s, and dynamic programming
gives each line the run of pieces whose sound (pinyin / romaji / letters) is closest to its text; anything read twice or added may be left out.
Usage: python3 split_asr.py MODEL_DIR lines_ev.json zh whole.wav boss out_dir/  → out_dir/<boss>/NNN.wav + out_dir/manifest.json ('err' = share of the line that did not match)
Needs: pip install sherpa-onnx pypinyin pykakasi rapidfuzz"""
import json, sys, wave, pathlib, re, subprocess, numpy as np
from rapidfuzz.distance import Levenshtein as Lev
_rec = {}; _kk = None
def rec(model, L):
    if L not in _rec:
        import sherpa_onnx
        m = next(iter(pathlib.Path(model).glob('model*.onnx')))
        _rec[L] = sherpa_onnx.OfflineRecognizer.from_sense_voice(model=str(m), tokens=str(pathlib.Path(model) / 'tokens.txt'), language=L, use_itn=False, num_threads=2)
    return _rec[L]
def phon(t, L):
    global _kk
    t = re.sub(r'(笑|哭|活着的那个|泣|残った方|Laugh|Weep|The one still standing)\s*[：:]\s*', ' ', t); t = re.sub(r'<\|[^|]*\|>', '', t)
    if L == 'zh':
        from pypinyin import lazy_pinyin
        s = ''.join(lazy_pinyin(re.sub(r'[\W_]', '', t))); return s.lower().replace('zh', 'z').replace('ch', 'c').replace('sh', 's').replace('ng', 'n')
    if L == 'ja':
        import pykakasi
        _kk = _kk or pykakasi.kakasi(); s = ''.join(x['hepburn'] for x in _kk.convert(re.sub(r'[^\w]', '', t))); return re.sub(r'(.)\1', r'\1', re.sub('[^a-z]', '', s.lower()).replace('ou', 'o'))
    return re.sub(r'[^a-z]', '', t.lower())
def load(p, sr=16000):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def tokens(model, L, x, runs, m):   # recognise in stretches of 8–20 s cut at the longest pauses; → [(time, text)]
    cuts = [0]; ends = [(k, g) for k, g in runs]
    while m - cuts[-1] > 2000:
        c = [(g, k) for k, g in ends if cuts[-1] + 600 < k < cuts[-1] + 2000]
        cuts.append(max(c)[1] if c else cuts[-1] + 2000)
    cuts.append(m); out = []
    for a, b in zip(cuts, cuts[1:]):
        r = rec(model, L); s = r.create_stream(); s.accept_waveform(16000, x[a * 160:b * 160]); r.decode_stream(s)
        out += [(a + t * 100, w) for t, w in zip(s.result.timestamps, s.result.tokens)]
    return out
def run(model, lines_path, L, wav_path, boss, out_dir):
    items = [it for it in json.load(open(lines_path))[L][boss]]; n = len(items)
    x = load(wav_path); hi = load(wav_path, 24000); m = len(x) // 160
    db = 20 * np.log10(np.sqrt((x[:m * 160].reshape(m, 160) ** 2).mean(1)) + 1e-9)
    th = max(db.max() - 42, np.percentile(db, 12) + 7); sil = db < th; runs, k = [], 0
    while k < m:
        if sil[k]:
            j = k
            while j < m and sil[j]: j += 1
            if k > 0 and j < m and j - k >= 10: runs.append(((k + j) // 2, j - k))
            k = j
        else: k += 1
    tk = tokens(model, L, x, runs, m); pos = [0] + [r[0] for r in runs] + [m]; gap = [0] + [r[1] for r in runs] + [200]; K = len(pos)
    raw = [''.join(w for t, w in tk if pos[a] <= t + 6 < pos[a + 1]) for a in range(K - 1)]
    want = [phon(t, L) for t, *_ in items]; INF = 1e9; memo = {}
    def said(a, b):
        if (a, b) not in memo: memo[a, b] = phon(''.join(raw[a:b]), L)
        return memo[a, b]
    D = np.full((n + 1, K), INF); P = {}; D[0][0] = 0
    for i in range(n + 1):
        for b in range(1, K):   # leave a piece out: costs what was said in it
            c = D[i][b - 1] + 0.35 + 0.06 * len(said(b - 1, b))
            if c < D[i][b]: D[i][b] = c; P[i, b] = (i, b - 1)
        if i == n: break
        for b in range(K):      # the line was not read at all
            if D[i][b] + 1.7 < D[i + 1][b]: D[i + 1][b] = D[i][b] + 1.7; P[i + 1, b] = (i, b)
        w = want[i]; lw = max(3, len(w))
        for a in range(K - 1):
            if D[i][a] >= INF: continue
            for b in range(a + 1, min(K, a + 14)):
                s = said(a, b)
                if len(s) > 2.2 * lw + 8: break
                c = D[i][a] + 2 * Lev.distance(w, s) / lw - min(gap[b], 120) / 400 - min(gap[a] if a else 100, 120) / 400
                if c < D[i + 1][b]: D[i + 1][b] = c; P[i + 1, b] = (i, a)
    i, b = n, K - 1; span = {}
    while (i, b) != (0, 0):
        j, a = P[i, b]
        if j < i and a < b: span[j] = (a, b)
        i, b = j, a
    out = pathlib.Path(out_dir); (out / boss).mkdir(parents=True, exist_ok=True); mp = out / 'manifest.json'; man = json.load(open(mp)) if mp.exists() else {}; rep = []
    for i, (t, ev, *_) in enumerate(items):
        if i not in span: rep.append((i, 1.0, 0, t, '')); continue
        a, b = span[i]; s, e = pos[a], pos[b]; idx = np.where(~sil[s:e])[0]
        if not len(idx): rep.append((i, 1.0, 0, t, '')); continue
        s2, e2 = s + max(0, idx[0] - 6), s + min(e - s, idx[-1] + 12); seg = (hi[s2 * 240:e2 * 240] * 32767).astype(np.int16)
        with wave.open(str(out / boss / f'{i:03d}.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(seg.tobytes())
        err = round(Lev.distance(want[i], said(a, b)) / max(3, len(want[i])), 2); sec = round(len(seg) / 24000, 2); heard = re.sub(r'<\|[^|]*\|>', '', ''.join(raw[a:b]))
        man[f'{boss}/{i:03d}'] = {'boss': boss, 'i': i, 'text': t, 'ev': ev, 'sec': sec, 'split': 'asr', 'err': err, 'heard': heard, 'at': [s2 / 100, e2 / 100]}; rep.append((i, err, sec, t, heard))
    json.dump(man, open(mp, 'w'), ensure_ascii=False, indent=1); left = [raw[a] for a in range(K - 1) if raw[a] and not any(p <= a < q for p, q in span.values())]
    return rep, left
if __name__ == '__main__':
    rep, left = run(*sys.argv[1:7]); bad = [r for r in rep if r[1] > 0.34]
    print(sys.argv[3], sys.argv[5], len(rep), 'lines, mean err %.2f' % np.mean([r[1] for r in rep]), 'bad', len(bad), 'left out', left)
    for r in bad: print('  ', *r)
