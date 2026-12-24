import json,sys,collections as C
J=json.load(open(sys.argv[1])); D=J['d']; R=J['r']
runs={}
for d in D: runs.setdefault((d['pg'],d['r']),[]).append(d)
full=[v for v in runs.values() if not v[-1]['w'] or v[-1]['st']>=5]
print('runs',len(runs),'finished',len(full),'won',sum(v[-1]['w'] for v in full),f"{100*sum(v[-1]['w'] for v in full)/max(1,len(full)):.0f}%")
for k,name in (('b','demon'),('st','stage'),('t','talent'),('f','fate')):
    g=C.defaultdict(list); [g[d[k]].append(d) for d in D]
    print('--',name)
    for x,v in sorted(g.items(),key=lambda kv:sum(d['w'] for d in kv[1])/len(kv[1])): print(f"{str(x):11} n{len(v):4} win {100*sum(d['w'] for d in v)/len(v):3.0f}%  dHP {sum(d['dh'] for d in v)/len(v):+.1f} (lost share {100*sum(-d['dh']/max(1,d['h0']) for d in v)/len(v):.0f}%) loads {sum(d['ld'] for d in v)/len(v):.1f} stage {sum(d['st'] for d in v)/len(v):.1f}")
for k in ('t','f'):
    g=C.defaultdict(list); [g[v[0][k]].append(v[-1]['w']) for v in full]; print('run win by',k,{str(x):f"{100*sum(v)/len(v):.0f}% ({len(v)})" for x,v in g.items()})
rel=C.defaultdict(list)
for v in full:
    for x in v[-1]['rel']: rel[x].append(v[-1]['w'])
print('relics (final hold) ',sorted(((x,round(100*sum(v)/len(v)),len(v)) for x,v in rel.items() if len(v)>=8),key=lambda z:-z[1]))
