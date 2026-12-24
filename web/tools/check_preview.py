"""what the button promises is what happens: before a live shot at the demon (or yourself) the previewed damage is noted, afterwards compared with what came off, in random builds. check_preview.py URL SECS"""
import asyncio,sys,json,collections
from playwright.async_api import async_playwright
URL,SECS=sys.argv[1],int(sys.argv[2])
T=open('turbo.js').read()
HOOK="""__game._ev(`(()=>{${window.__TURBO};const D=window.__P=[];const pk=a=>a[Math.floor(Math.random()*a.length)],R=Object.keys(REL);
const EX=['twobarrel','acid','thorns','deton2','allinx'];
const _f=fire;fire=function(target){try{if(S&&S.turn===1&&S.mag.length&&S.mag[S.mag.length-1]===1&&!noDuel()&&!(ev('misfire')&&S.jamFirst)&&!S.over){const v=target==='enemy'?2:1;if(v===2&&twOn()){S.tw.aim=twBotAim();if(!twAlive(S.tw.aim))S.tw.aim=twOther(S.tw.aim)}
 const e=dmgCalc(1,target),cap=v===2&&twOn()?S.tw.hp[S.tw.aim]:S.hp[v];window.__pp={t:target,n:Math.min(e.net,cap),h:S.hp[v],a:S.armor[v],steps:e.steps,b:S.boss.id,rel:Object.keys(S.rel).filter(k=>S.rel[k]),ta:S.talent,f:S.fate,g:S.gunmod,cu:S.curses.slice(),ev:S.event,mod:(S.mods||[])[S.mag.length-1]||0,sg:[S.luckyUsed,S.loadNo,S.luckSave,S.coinUsed,S.cat9]}}else window.__pp=null}catch(e){window.__pp={err:String(e)}}return _f.apply(this,arguments)};
const _h=hurt;hurt=function(pid){const b=S&&S.hp[pid],r=_h.apply(this,arguments);const p=window.__pp;if(p&&!p.done&&S&&pid===(p.t==='enemy'?2:1)){p.done=1;p.got=b-S.hp[pid];D.push(p)}return r};
})()`)"""
async def one(b):
    pg=await b.new_page(); await pg.add_init_script("window.__SPEED=0;window.__BOT=true;window.__LOOP=true;window.__KIND='camp';window.__QTE=0.6"); await pg.goto(URL); await pg.evaluate("t=>{window.__TURBO=t}",T); await pg.evaluate(HOOK)
    await pg.evaluate("__game._ev(`(()=>{const f=startDuel;startDuel=function(){if(S&&S.stage<=1)shuffle(Object.keys(REL)).slice(0,7).forEach(r=>{S.rel[r]=1});return f.apply(this,arguments)};runCfg={kind:'camp'};newRun('pve','eye',null,'none')})()`)")
    await pg.wait_for_timeout(SECS*1000); r=await pg.evaluate("window.__P"); await pg.close(); return r
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); r=sum(await asyncio.gather(one(b)),[]); await b.close()
    ok2=lambda x:x['t']=='self' and x['n']-x['got']<=(x['ta']=='luck')+('spray' in x['rel']) and x['got']<=x['n']
    bad=[x for x in r if not ok2(x) and ( x.get('err') or (x['got']!=x['n'] and not (x['t']=='enemy' and x['got']-x['n'] in (1,) and 'acid' in x['rel']) and x['mod']!='burst' and not (x['t']=='self' and x['g']=='lucky' and x['got']==0) and not (x['t']=='self' and x['got']==0 and ('coin' in x['rel'] or 'cat9' in x['rel']))))]; print(len(r),'live shots,',len(bad),'differ'); g=collections.Counter()
    for x in bad: g[(x.get('t'),x['got']-x['n'])]+=1
    print(g.most_common(12)); rc=collections.Counter(); al=collections.Counter()
    for x in r:
        for k in x['rel']+[x['ta'],x['f'],x['g'],x['b'],'mod_'+str(x['mod']),x['ev']]+x['cu']: al[k]+=1
    for x in bad:
        for k in x['rel']+[x['ta'],x['f'],x['g'],x['b'],'mod_'+str(x['mod']),x['ev']]+x['cu']: rc[k]+=1
    print(sorted(((round(rc[k]/al[k],3),k,rc[k]) for k in rc),reverse=True,key=lambda z:z[0])[:14]); [print(json.dumps(x,ensure_ascii=False)[:600]) for x in bad[:6]]
asyncio.run(main())
