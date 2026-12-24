"""Re-time an existing voice pack by what is actually said (see split_asr.py): keeps the mp3 files, rewrites the start/end of each line in index.json.
Usage: python3 reindex.py MODEL_DIR lines_ev.json zh PACK_DIR (web/vo/zh) [boss,boss]"""
import json, sys, pathlib, split_asr
M, LP, L, D = sys.argv[1:5]; D = pathlib.Path(D); I = json.load(open(D / 'index.json')); only = sys.argv[5].split(',') if len(sys.argv) > 5 else None
for b in I:
    if b[0] == '_' or (only and b not in only): continue
    tmp = pathlib.Path('/tmp/_reindex.json'); order = [x[0] for x in I[b]]; json.dump({L: {b: [[t, ''] for t in order]}}, open(tmp, 'w'))
    rep, left = split_asr.run(M, tmp, L, D / f'{b}.mp3', b, f'/tmp/_re_{L}'); man = json.load(open(f'/tmp/_re_{L}/manifest.json')); new = []; moved = 0; drop = []
    for i, (t, s, e, *r) in enumerate(I[b]):
        v = man.get(f'{b}/{i:03d}') if any(q[0] == i and q[2] for q in rep) else None
        if not v: drop.append(t); continue
        if abs(v['at'][0] - s) > .5 or abs(v['at'][1] - e) > .6: moved += 1; s, e = v['at']
        if v['err'] > .5 and len(t) > 4: drop.append(t + ' ← ' + v['heard']);
        new.append([t, round(s, 3), round(e, 3), *r])
    I[b] = new; print(L, b, 'moved', moved, 'check', drop)
json.dump(I, open(D / 'index.json', 'w'), ensure_ascii=False)
