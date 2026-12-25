"""report_start_relic.py FILES… — campaigns that start with one relic (sim_campaigns.py with ST=all STY=none): how many points of campaign win rate that relic is worth, against the same talent without one"""
import os,json,sys,math,collections as C
META=os.path.join(os.environ.get('TMPDIR','/tmp'),'meta.json')  # written by sim_relics: tier and schools of every relic
m=(json.load(open(META)) if os.path.exists(META) else {}); g=C.defaultdict(list)
for f in sys.argv[1:]:
    J=json.load(open(f)); runs=C.OrderedDict()
    for d in J['d']: runs.setdefault((d['pg'],d['r']),[]).append(d)
    for v in runs.values():
        if v[0]['st']!=1 or (v[-1]['w'] and v[-1]['st']<5): continue
        if not v[0]['s0']: continue
        g[v[0]['s0'],v[0]['t'],f].append(any(x['st']==5 and x['w'] for x in v))
fs=sys.argv[1:]; base={}
for f in fs:
    for t in {k[1] for k in g}:
        L=[w for (s,tt,ff),W in g.items() if ff==f and tt==t for w in W]; base[t,f]=sum(L)/max(1,len(L))
R=C.defaultdict(lambda:[0,0,0])
for (s,t,f),W in g.items():
    b=base[t,f]; R[s][0]+=sum(W)-b*len(W); R[s][1]+=len(W); R[s][2]+=len(W)*b*(1-b)
z=R['none']; z0=z[0]/max(1,z[1])
print(sum(x[1] for x in R.values()),'runs, no relic is',f'{100*z0:+.1f} against the mean of all')
for s,(o,n,v) in sorted(R.items(),key=lambda t:-t[1][0]/t[1][1]): print(f"{s:12} {100*(o/n-z0):+5.1f} ±{100*math.sqrt(v)/n:.1f}  n{n:5} r{(m.get(s) or [''])[0]} {'/'.join((m.get(s) or ['',[]])[1])}")
