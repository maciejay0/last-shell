"""Add recordings to a voice pack that already exists: new demons get a sprite of their own, extra lines go onto the end of a sprite that is there. _gain is kept.
Loudness: every new sprite is brought to the same voiced level (RMS 0.125 after _gain); extra lines are matched to the sprite they join.
Usage: python3 add_pack.py zh PACK_DIR CLIPS_DIR (split_asr.py output)   — lines whose 'err' is above 0.45 are left out and listed"""
import json, sys, subprocess, pathlib, wave, numpy as np
from split_asr import load
L, D, C = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3]); SR = 24000; GAP = .25
I = json.load(open(D / 'index.json')); M = json.load(open(C / 'manifest.json')); G = I.pop('_gain', {}); by = {}
def voiced(x):
    f = np.sqrt((x[:len(x) // 240 * 240].reshape(-1, 240) ** 2).mean(1)); return float(np.sqrt((f[f > f.max() * .1] ** 2).mean()))
for k, v in sorted(M.items()): by.setdefault(v['boss'], []).append((k, v))
have0 = set(I)
for b, a in by.items():
    old = load(D / f'{b}.mp3', SR) if b in I else np.zeros(0, np.float32); idx = I.get(b, []); have = {x[0] for x in idx}; out = []; clips = []
    for k, v in a:
        if v['text'] in have: continue
        if v['err'] > .45 and '--all' not in sys.argv: out.append(v['text'] + ' ← ' + v['heard']); continue
        clips.append((v['text'], load(C / f'{k}.wav', SR)))
    if not clips: print(L, b, 'nothing to add', out); continue
    want = voiced(np.concatenate([old[int(x[1] * SR):int(x[2] * SR)] for x in idx])) if idx else .1
    g = want / voiced(np.concatenate([c for _, c in clips])); pk = max(np.abs(c).max() for _, c in clips) * g
    if pk > .97 and not idx: g *= .97 / pk
    buf = [old] if len(old) else [np.zeros(int(SR * GAP), np.float32)]; pos = sum(len(x) for x in buf) / SR
    for t, c in clips:
        c = np.clip(c * g, -.98, .98); n = min(len(c) // 4, 120); c = c.copy(); c[:n] *= np.linspace(0, 1, n); c[-n:] *= np.linspace(1, 0, n)
        idx.append([t, round(pos, 3), round(pos + len(c) / SR, 3)]); buf += [c, np.zeros(int(SR * GAP), np.float32)]; pos += len(c) / SR + GAP
    pcm = (np.concatenate(buf) * 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k' if b not in have0 else '56k', str(D / f'{b}.mp3')], input=pcm, check=True)
    if b not in I: G[b] = round(min(1.6, .125 / voiced(np.concatenate([c for _, c in clips]) * g)), 2)
    I[b] = idx; print(L, b, 'added', len(clips), 'total', len(idx), f'{pos:.0f}s', (D / f'{b}.mp3').stat().st_size // 1024, 'KB', 'left out', out)
I['_gain'] = G; json.dump(I, open(D / 'index.json', 'w'), ensure_ascii=False)
