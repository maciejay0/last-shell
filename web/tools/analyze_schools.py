# usage: analyze_schools.py RESULT.json ...  — win rate, own-school relic count and curses per job/style
import json,sys,collections
TAG={}
import re
import os
D=os.path.join(os.path.dirname(__file__),'..','src')
s=open(os.path.join(D,'a_head.js')).read()+open(os.path.join(D,'game50.js')).read()
for m in re.finditer(r"(\w+): ?\{icon: ?'[^']*', ?(?:tag: ?'(\w+)'|tags: ?\[([^\]]*)\]), ?r: ?(\d)",s):
    TAG[m[1]]=[m[2]] if m[2] else [x.strip(" '") for x in m[3].split(',')]
d=[]
for f in sys.argv[1:]: d+=json.load(open(f))
by=collections.defaultdict(list)
for r in d: by[(r.get('job'),r['style'])].append(r)
own={'blast':'blast','sac':'sac','fire':'fire','luck':'luck','ctrl':'ctrl'}
for k,rs in sorted(by.items()):
    n=len(rs); w=sum(r['win'] for r in rs)
    st=collections.Counter(min(r['stage'],6) if not r['win'] else 'W' for r in rs)
    tg=own.get(k[1]); cnt=[sum(1 for x in r['rels'] if tg in TAG.get(x,[])) for r in rs]
    cur=sum(len(r.get('curses',[])) for r in rs)/n
    print(k,n,'win %.0f%%'%(100*w/n),'own relics avg %.2f'%(sum(cnt)/n),'>=1 %.0f%% >=3(+talent=4) %.0f%%'%(100*sum(c>=1 for c in cnt)/n,100*sum(c>=3 for c in cnt)/n),'curses %.1f'%cur, dict(st))
    bs=collections.Counter(r['boss'] for r in rs if not r['win']); print('   lost to',dict(bs.most_common(6)))
