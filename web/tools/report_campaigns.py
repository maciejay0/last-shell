"""report_campaigns.py FILES… — campaigns won by school, with the error; and which stage stops it"""
import json,sys,math,collections as C
for f in sys.argv[1:]:
    J=json.load(open(f)); runs=C.OrderedDict()
    for d in J['d']: runs.setdefault((d['pg'],d['r']),[]).append(d)
    full=[v for v in runs.values() if not v[-1]['w'] or v[-1]['st']>=5]
    # a cursed winner goes on to stage 6; beating stage 5 is the win here
    won=lambda v:any(x['st']==5 and x['w'] for x in v)
    full=[v for v in full if v[0]['st']==1]
    print('==',f,len(full),'runs',f"{100*sum(map(won,full))/max(1,len(full)):.1f}%")
    g=C.defaultdict(list); [g[v[0]['sy']].append(v) for v in full]
    for s,L in sorted(g.items(),key=lambda t:-sum(map(won,t[1]))/len(t[1])):
        p=sum(map(won,L))/len(L); e=[v for v in L if len(v)>=5]; q=lambda k:100*sum(k in v[4]['sets'] for v in e)/max(1,len(e))
        print(f"{s:6} {100*p:5.1f}% ±{100*math.sqrt(p*(1-p)/len(L)):.1f} n{len(L):5} | by stage "+' '.join(f"{100*sum(d['w'] for v in L for d in v if d['st']==k)/max(1,sum(1 for v in L for d in v if d['st']==k)):3.0f}" for k in range(1,6))+(f" | at stage 5: set2 {q(s+'2'):.0f}% set4 {q(s+'4'):.0f}%" if s!='none' else '')+f" relics {sum(v[-1]['nr'] for v in e)/max(1,len(e)):.1f}")
    t=C.defaultdict(list); [t[v[0]['t']].append(won(v)) for v in full if v[0]['sy']=='none']; print('random kits by talent',{k:f"{100*sum(v)/len(v):.0f}% ({len(v)})" for k,v in t.items()})
