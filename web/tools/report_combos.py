"""report_combos.py FILES…  main effects from the by-lot duels: each level's win rate against what demon×stage×difficulty predicts, with its error; ** = |z|>3, and it only counts when every difficulty agrees"""
import json,sys,math,collections as C
D=[];E=[]
for f in sys.argv[1:]:
    j=json.load(open(f));D+=j['d'];E+=j['e']
print(len(D),'duels',len(E),'problems')
p=lambda L:sum(x['w'] for x in L)/len(L) if L else float('nan')
g=C.defaultdict(list)
for x in D:g[x['b'],x['d']].append(x)
gs=C.defaultdict(list)
for x in D:gs[x['st'],x['d']].append(x)
gd=C.defaultdict(list)
for x in D:gd[x['d']].append(x)
lo=lambda q:math.log(q/(1-q)); cl=lambda q:min(.985,max(.015,q))
def base(x):
    if x['st']==6:return cl(p(g['pale',x['d']]))
    v=lo(cl(p(g[x['b'],x['d']])))+lo(cl(p(gs[x['st'],x['d']])))-lo(cl(p([y for y in gd[x['d']]]) ) if 0 else PD[x['d']]);return 1/(1+math.exp(-v))
PD={d:cl(p(L)) for d,L in gd.items()}
GB={k:cl(p(L)) for k,L in g.items()};GS={k:cl(p(L)) for k,L in gs.items()}
for x in D:
    x['e']=GB['pale',x['d']] if x['st']==6 else 1/(1+math.exp(-(lo(GB[x['b'],x['d']])+lo(GS[x['st'],x['d']])-lo(PD[x['d']]))))
def eff(L):
    if not L:return 0,0,0
    n=len(L);o=sum(x['w'] for x in L);e=sum(x['e'] for x in L);v=sum(x['e']*(1-x['e']) for x in L)
    return (o-e)/n*100,(o-e)/math.sqrt(v or 1),n
print('overall',{d:round(100*p(L)) for d,L in gd.items()})
print('\ndemon win% easy/normal/hard by stage')
for b in sorted({x['b'] for x in D},key=lambda b:p(g[b,'normal'])):
    print(f'{b:10}',' '.join(f"{d[0]} {100*p(g[b,d]):3.0f}" for d in('easy','normal','hard')),'| normal st',' '.join(f"{100*p(L):3.0f}({len(L)})" if (L:=[x for x in g[b,'normal'] if x['st']==s]) else '  -' for s in range(1,7)),'| hard',' '.join(f"{100*p(L):3.0f}" if (L:=[x for x in g[b,'hard'] if x['st']==s]) else '  -' for s in range(1,7)),'| loads %.1f'%(sum(x['ld'] for x in g[b,'normal'])/max(1,len(g[b,'normal']))))
def table(nm,key):
    k=C.defaultdict(list)
    for x in D:
        for v in key(x):k[v].append(x)
    print('\n'+nm)
    for v,L in sorted(k.items(),key=lambda t:-eff(t[1])[0]):
        a,z,n=eff(L);per=[eff([x for x in L if x['d']==d]) for d in('easy','normal','hard')] 
        print(f"{str(v):34} {a:+5.1f} z{z:+5.1f} n{n:5} | "+' '.join(f'{q[0]:+5.1f}' for q in per)+(' **' if abs(z)>3 and all(q[0]*a>0 for q in per[1:]) else ''))
table('talent',lambda x:[x['t']]);table('fate',lambda x:[x['f'] or 'none']);table('gun mod',lambda x:[x['g']]);table('elite',lambda x:[x['el'] or 'none'] if 1<x['st']<6 else [])
table('memory',lambda x:[x['le'] or 'none']);table('event',lambda x:[x['ev']]);table('curse',lambda x:x['cu'] or ['none']);table('start damage',lambda x:[x['dm']]);table('relic',lambda x:x['rel'])
def pair(nm,a,b,mn=25):
    k=C.defaultdict(list)
    for x in D:
        for u in a(x):
            for v in b(x):k[u,v].append(x)
    A=C.defaultdict(list);B=C.defaultdict(list)
    for x in D:
        for u in a(x):A[u].append(x)
        for v in b(x):B[v].append(x)
    R=[]
    for (u,v),L in k.items():
        if len(L)<mn:continue
        d,z,n=eff(L);r=d-eff(A[u])[0]-eff(B[v])[0];s=d/z if z else 9;R.append((r/abs(s) if s else 0,r,n,u,v,100*p(L)))
    R.sort();print(f'\npairs {nm}: {len(R)} cells, |z|>3.3:',sum(abs(r[0])>3.3 for r in R))
    for r in R[:4]+R[-4:]:print(f'  z{r[0]:+5.1f} {r[1]:+6.1f} n{r[2]:4} win{r[5]:4.0f}% {r[3]} × {r[4]}')
bo=lambda x:[x['b']]
pair('demon×talent',bo,lambda x:[x['t']]);pair('demon×fate',bo,lambda x:[x['f'] or 'none']);pair('demon×gunmod',bo,lambda x:[x['g']]);pair('demon×elite',bo,lambda x:[x['el']] if x['el'] else []);pair('demon×curse',bo,lambda x:x['cu']);pair('demon×memory',bo,lambda x:[x['le']] if x['le'] else []);pair('demon×event',bo,lambda x:[x['ev']]);pair('demon×relic',bo,lambda x:x['rel']);pair('talent×fate',lambda x:[x['t']],lambda x:[x['f'] or 'none']);pair('talent×gunmod',lambda x:[x['t']],lambda x:[x['g']]);pair('fate×gunmod',lambda x:[x['f'] or 'none'],lambda x:[x['g']]);pair('fate×event',lambda x:[x['f'] or 'none'],lambda x:[x['ev']])
R=[x for x in D if len(x['rel'])>1]
pair('relic×relic',lambda x:x['rel'],lambda x:x['rel'],20)
