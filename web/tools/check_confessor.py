"""v66 rules check: the Confessor's statements, naming the truth, loot relics. python3 check_confessor.py [URL]"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
bad=0
def ck(n,ok,x=''):
    global bad
    if not ok: bad+=1
    print(('ok  ' if ok else 'FAIL'),n,'' if ok else x)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.add_init_script("localStorage.br_pro='true';localStorage.br_lang='\"zh\"';window.__SPEED=0")
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ev=lambda s: pg.evaluate("s=>__game._ev(s)",s)
        async def start():
            await ev("void (S&&(S.over=true),newRun('pve','eye',null,'none'),__game.forceBoss('priest'))")
            for _ in range(60):
                await pg.wait_for_timeout(80)
                if await ev("!!(S&&S.psm&&canAct()&&!document.querySelector('#ovf,#qte'))"): return True
                await ev("(document.querySelector('#qte,#ovf')||{remove(){}}).remove()")
            return False
        # generator: exactly one true, every size, 2 and 3 statements, all difficulties
        r=json.loads(await ev("""(()=>{const out={bad:0,none:0,n:0,flat:0,easyKinds:{}};const S0=S;S={diff:'normal'};for(const d of ['easy','normal','hard'])for(const k of [2,3])for(let N=2;N<=8;N++)for(let L=1;L<N;L++)for(let z=0;z<4;z++){S.diff=d;const o=shuffle([...Array(L).fill(1),...Array(N-L).fill(0)]);if(k===3&&N<3)continue;const r=psMake(o,k);out.n++;if(!r){out.none++;continue}const tr=r.s.map(s=>psTrue(s,o));if(tr.filter(Boolean).length!==1||!tr[r.t])out.bad++;const all=psAll(N,L);const c=r.s.map((_,i)=>all.filter(w=>r.s.every((s,j)=>psTrue(s,w)===(i===j))).length);if(N>=4&&c.filter(x=>x>0).length<2)out.flat++;if(r.s.some(s=>/undefined|\\{/.test(psText(s))||psText(s).startsWith('ps_')))out.bad++;}S=S0;return JSON.stringify(out)})()"""))
        ck('statements: exactly one true every time',r['bad']==0,r); ck('statements: always found',r['none']<r['n']*0.02,r); ck('statements: not solved by logic alone',r['flat']<r['n']*0.03,r); print('    ',r)
        # right
        ck('duel starts',await start())
        h=await ev("[S.hp[1],S.hp[2]]"); await ev("void (S.boss.phase2=true,psAccuse(S.psm.t))"); await pg.wait_for_timeout(200)
        a=json.loads(await ev("JSON.stringify([S.hp[1],S.hp[2],S.turn,S.busy,!!S.psGag,S.psm&&S.psm.ans&&S.psm.ans.ok,canAct()])"))
        ck('right: he loses 1, you keep the turn',a[0]==h[0] and a[1]==h[1]-1 and a[2]==1 and a[6] and a[4],(h,a))
        await ev("void psAccuse(0)"); await pg.wait_for_timeout(100); ck('only once per load',(await ev("S.hp[2]"))==a[1])
        k=json.loads(await ev("(()=>{const t=S.turn;S.busy=true;gen++;S.items[2]=Object.assign({},S.items[2]);beginTurn(2);const n=S.noItems;return JSON.stringify([n,!!S.psGag])})()")); ck('gag: no items on his next turn',k==[2,False],k)
        # wrong
        await start(); h=await ev("[S.hp[1],S.hp[2]]"); a=json.loads(await ev("(psAccuse(S.psm.t?0:1),JSON.stringify([S.hp[1],S.psWrong,S.turn,S.psm&&S.psm.ans&&S.psm.ans.ok]))")); ck('wrong: −1 HP',a[0]==h[0]-1 and a[1]==1,(h,a))
        # recant at half HP, by naming
        await start(); await ev("void (S.hp[2]=Math.floor(S.maxHp[2]*0.5)+1,window.__id0=S.psm.id,psAccuse(S.psm.t))"); await pg.wait_for_timeout(500)
        a=json.loads(await ev("JSON.stringify([S.boss.phase2,S.psm&&S.psm.id>window.__id0,S.psm&&S.psm.s.length,S.mag.length,S.turn,canAct()])")); ck('enrage after naming: new statements, still your turn',a[0] and a[4]==1 and (a[1] or a[3]<2 or a[2] is None),a); print('    ',a)
        # silent load
        await start(); await ev("void (S.hp[2]=1,S.maxHp[2]=5,S.boss.phase2=true,S.mag=[],S.know={1:[],2:[]},S.tgDone=true,startLoad())"); await pg.wait_for_timeout(500); x=await ev("[S.hp[2],S.loadNo]"); ck('not named: he heals 1',x[0]>=2,x)
        await start(); r=json.loads(await ev("(()=>{S.hp[2]=2;S.maxHp[2]=5;S.mag=[0,1,0,1,1];S.know={1:[0,0,0,0,0],2:[0,0,0,0,0]};psSpeak();S.turn=2;S.mag.pop();S.mag.pop();S.mag.pop();psShut();const a=[S.psm.shut||false,S.hp[2]];S.turn=1;psShut();a.push(psOn(),S.psm.shut||false);S.mag.pop();psShut();a.push(psOn(),S.psm.shut,S.hp[2]);return JSON.stringify(a)})()")); ck('he fires first past the door: you still get one chance',r==[False,2,True,False,False,True,3],r)
        await start(); r=json.loads(await ev("(()=>{S.hp[2]=2;S.maxHp[2]=5;S.boss.phase2=true;const N=S.psm.o.length,d=psDoor(S.psm),out=[];while(S.mag.length>1){S.mag.pop();out.push(psOn()?1:0)}psShut();psShut();return JSON.stringify([N,d,out,S.hp[2],S.psm.shut])})()")); ck('the booth shuts one shell before half is gone, one heal',r[1]==max(1,r[0]//2-1) and r[2]==[1 if i+1<r[1] else 0 for i in range(r[0]-1)] and r[3]==3 and r[4],r)
        # loot
        r=json.loads(await ev("(()=>{const f=S.rel;S.rel={};const e=eligible().filter(i=>REL[i].loot).length;const L=lootOf('priest').length;const w=withLoot(['a','b','c']);S.fate='blind';const bl=lootOf('priest');S.fate=null;S.rel=f;return JSON.stringify([e,L,w.length,REL[w[0]].loot,bl])})()")); ck('loot: only from him, one slot, blind fate drops intel ones',r[0]==0 and r[1]==4 and r[2]==3 and r[3]=='priest' and r[4]==['nerve'],r)
        await start(); r=json.loads(await ev("(()=>{S.rel={vanguard:1};S.armor[1]=0;S.opl={};S.mag=[1,0,1];S.know[1]=[0,0,0];knowCur(1);psGuard();const a=S.armor[1];psGuard();return JSON.stringify([a,S.armor[1]])})()")); ck('first line: +1 armor once a load',r==[1,1],r)
        r=json.loads(await ev("(()=>{S.rel={assess:1};S.armor[1]=0;S.hp[1]=3;S.assess=true;S.items[1].smoke=1;S.maxHp[1]=10;S.noItems=0;const h=S.hp[1];const u=useItem('smoke',1);return JSON.stringify([S.hp[1]-h,S.assess,u&&u.st])})()")); ck('assessment: cigarette heals double',r[0]>=2 and r[0]%2==0 and r[1] is False,r)
        r=json.loads(await ev("(()=>{S.rel={nerve:1};S.hp[1]=3;const n=ITEMS.reduce((a,k)=>a+S.items[1][k],0);addLog('log_mini_win',{who:'@1',n:1});return JSON.stringify([S.hp[1],ITEMS.reduce((a,k)=>a+S.items[1][k],0)-n])})()")); ck('medal: +1 HP and item',r[0]==4 and r[1]>=1,r)
        r=json.loads(await ev("(()=>{S.rel={lamp:1};S.mag=[1,0,1,0];S.know[1]=[0,0,0,0];S.jam={1:0,2:0};applyQte({side:'boss',id:'sermon',boss:'priest'},'perfect');return JSON.stringify([S.know[1],S.jam[2]])})()")); ck('lamp: 2 shells and a jam',sum(1 for z in r[0] if z)>=2 and r[1]==1,r)
        ck('no errors',not errs,errs[:3]); await b.close(); print('FAILED' if bad else 'ALL OK',bad); sys.exit(1 if bad else 0)
asyncio.run(main())
