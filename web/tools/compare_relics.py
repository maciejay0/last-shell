"""compare_relics.py OLD.json NEW.json [ids.json|all] — score = win + 5·HP, before → after"""
import os,json,sys
META=os.path.join(os.environ.get('TMPDIR','/tmp'),'meta.json')  # written by sim_relics: tier and schools of every relic
a,b=json.load(open(sys.argv[1])),json.load(open(sys.argv[2])); m=(json.load(open(META)) if os.path.exists(META) else {}); ids=None if len(sys.argv)<4 or sys.argv[3]=='all' else json.load(open(sys.argv[3]))
sc=lambda x:x[0]+5*x[2]
rows=[(k,a.get(k),b[k]) for k in b if (k[0]=='r' and (ids is None or k[2:] in ids)) or k[0] in 's' or k[:2]=='t ']
for k,x,y in sorted(rows,key=lambda t:-sc(t[2])):
    r=m.get(k[2:],['',''])
    print(f"{k:13} {sc(x) if x else 0:5.1f} → {sc(y):5.1f}  (win {y[0]:+.1f}±{y[1]:.1f} hp {y[2]:+.2f})  n{y[4]:6} r{r[0]} {'/'.join(r[1])}")
