"""report_relics.py FILES… [--json out] — every factor of the by-lot duels at once: logistic (win) and linear (HP left, 0 when lost) regression, so a relic is not credited for the draw around it.
win = points of single-duel win rate, hp = HP left; se in brackets. TIER = common/rare/legend/bridge(4)"""
import os,json,sys,numpy as np
META=os.path.join(os.environ.get('TMPDIR','/tmp'),'meta.json')  # written by sim_relics: tier and schools of every relic
A=[a for a in sys.argv[1:] if not a.startswith('--')]; J=None
if '--json' in sys.argv: J=sys.argv[sys.argv.index('--json')+1]; A.remove(J)
D=[]
for f in A: D+=json.load(open(f))['d']
def feats(x):
    f=[f"B {x['b']}/{x['d']}",f"S {x['st']}/{x['d']}",f"t {x['t']}",f"f {x['f'] or 'none'}",f"g {x['g']}",f"dm {x['dm']}",f"e {x.get('ev')}"]
    if x['el']: f.append(f"el {x['el']}")
    if x['le']: f.append(f"le {x['le']}")
    if x.get('kit'): f.append(f"k {x['kit']}")
    return f+[f"cu {c}" for c in x['cu']]+[f"r {r}" for r in x['rel']]+[f"s {s}" for s in x.get('sets',[])]
F=[feats(x) for x in D]; names=sorted({y for f in F for y in f}); 
from collections import Counter
n=Counter(y for f in F for y in f); ref={}
for g in ('t','f','g','dm','e'):
    ref[g]={'t':'t pack','f':'f none','g':'g none','dm':'dm 0','e':'e normal'}[g]
names=[y for y in names if y not in ref.values()]; ix={y:i for i,y in enumerate(names)}
N,M=len(D),len(names); y=np.array([x['w'] for x in D],float); hp=np.array([x['hp'] if x['w'] else 0 for x in D],float)
X=np.zeros((N,M+1),np.float32); X[:,M]=1
for i,f in enumerate(F):
    for k in f:
        j=ix.get(k)
        if j is not None: X[i,j]=1
def lam(): return np.eye(M+1)*1e-1
b=np.zeros(M+1)
for _ in range(9):
    p=1/(1+np.exp(-np.clip(X@b,-12,12))); w=p*(1-p)+1e-6; H=(X*w[:,None]).T@X+lam(); b=b+np.linalg.solve(H,X.T@(y-p)-lam()@b)
C=np.sqrt(np.diag(np.linalg.inv(H))); k=13.0  # points per unit of log-odds at the v85 average, so that versions with other win rates can be compared
G=X.T@X+lam(); h=np.linalg.solve(G,X.T@hp); s2=((hp-X@h)**2).mean(); Ch=np.sqrt(np.diag(np.linalg.inv(G))*s2)
print(N,'duels, win %.1f%%'%(100*y.mean()),{d:round(100*np.mean([x['w'] for x in D if x['d']==d]),1) for d in ('easy','normal','hard')},'HP left %.2f'%hp.mean())
R=dict((a,(r,'/'.join(z))) for a,(r,z) in (json.load(open(META)) if os.path.exists(META) else {}).items())
out={}
for g,nm in (('t','talent (vs pack)'),('f','fate (vs none)'),('g','gun mod (vs none)'),('cu','curse'),('s','sets'),('k','kit'),('r','relic')):
    L=[(b[i]*k,C[i]*k,h[i],Ch[i],y_,n[y_]) for y_,i in ix.items() if y_.startswith(g+' ')]
    if not L: continue
    print('\n'+nm)
    for a,se,c,sc,q,m in sorted(L,key=lambda z:-(z[0]+6*z[2])):
        i=q.split(' ',1)[1]; out[q]=[round(a,2),round(se,2),round(c,3),round(sc,3),m]; print(f"{i:12} win {a:+5.1f} ({se:.1f})  hp {c:+.2f} ({sc:.2f})  n{m:6} {R.get(i,('',''))[0] if g=='r' else ''} {R.get(i,('',''))[1] if g=='r' else ''}")
if J: json.dump(out,open(J,'w'))
