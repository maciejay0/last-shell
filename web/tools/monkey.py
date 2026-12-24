"""a hand that taps at random on the real interface: any button on top, any card, any mini-game; now and then it reloads the page and goes on.
After every tap the state has to be a legal one, nothing may hang, and no raw text key, placeholder, undefined or NaN may be on screen.
monkey.py URL SECS [zh,en,ja] [speed]"""
import asyncio, sys, json, time, random, collections
from playwright.async_api import async_playwright
URL,SECS=sys.argv[1],int(sys.argv[2]); LANGS=(sys.argv[3] if len(sys.argv)>3 else 'zh,en,ja').split(','); SPEED=sys.argv[4] if len(sys.argv)>4 else '0'; START=__import__('os').environ.get('START','')
STEP=r"""()=>{const ev=c=>__game._ev(c);const vis=e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<0||r.top>innerHeight||e.disabled||e.inert)return null;const x=Math.min(innerWidth-2,Math.max(2,r.left+r.width*(.3+.4*Math.random()))),y=Math.min(innerHeight-2,Math.max(2,r.top+r.height*(.3+.4*Math.random())));const t=document.elementFromPoint(x,y);return t&&(e===t||e.contains(t))?[x,y,e.id||e.className||e.tagName,(e.textContent||'').trim().slice(0,30)]:null};
const B=[...document.querySelectorAll('button,[data-i],[data-k],.card,.it,canvas#qcv,.qcv,#qte canvas,#cine.show,#prologue,.ovf button')].map(vis).filter(Boolean);
const bad=ev(`(()=>{const b=[];if(!S)return b;const n=x=>typeof x==='number'&&isFinite(x);for(const p of [1,2]){if(!n(S.hp[p])||S.hp[p]>S.maxHp[p])b.push('hp'+p+' '+S.hp[p]+'/'+S.maxHp[p]);if(!n(S.armor[p])||S.armor[p]<0||S.armor[p]>4)b.push('armor'+p+' '+S.armor[p]);for(const k of ITEMS)if(!n(S.items[p][k])||S.items[p][k]<0)b.push('item '+k+S.items[p][k]);if(S.phase==='play'&&count(p)>capOf(p)+2)b.push('cap'+p+' '+count(p)+'>'+capOf(p))}
if(S.phase==='play'&&!S.over&&!S.busy&&(S.mag.length!==S.know[1].length||S.mag.length!==S.know[2].length||S.mag.length!==S.mods.length||S.mag.length!==S.gold.length))b.push('len '+[S.mag,S.know[1],S.know[2],S.mods,S.gold].map(x=>x.length));if(S.mag.some(v=>v!==0&&v!==1))b.push('mag '+S.mag);if(!n(S.chips)||S.chips<0)b.push('chips '+S.chips);if(S.stage<1||S.stage>6)b.push('stage '+S.stage);return b})()`);
const txt=[...document.querySelectorAll('body *')].filter(e=>e.childElementCount===0&&e.offsetParent&&!['SCRIPT','STYLE'].includes(e.tagName)).map(e=>e.textContent).join(' ¦ ');
const raw=(txt.match(/\b(?:tx|log|rl|rld|fd|gmd|cud|eld|memd|mx|nt|nn|tw|wg|gl|cr|wr|ps|qx|pv|sub|res|enc|st|dd)_[a-z0-9_]+\b|\{[a-z0-9]{1,4}\}|undefined|NaN|\[object|null/g)||[]).slice(0,3);
const ov=[...document.querySelectorAll('.ov.show,#ovf')].pop(),vb=ov?[...ov.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled):[],off=ov&&vb.length&&!vb.some(vis)?(ov.id+' '+innerWidth+'x'+innerHeight):'';if(off&&Math.random()<.5)ov.scrollTop=Math.random()*ov.scrollHeight;
return {off,B,bad,raw,s:ev("S?[S.boss&&S.boss.id,S.stage,S.phase,S.hp[1],S.hp[2],S.turn,S.busy,S.mag.length,S.loadNo,S.over]:null"),top:ev("OVS.filter(i=>$(i).classList.contains('show')).slice(-1)[0]||''"),q:!!document.querySelector('#qte')}}"""
SNAP="__game._ev(\"S&&!S.over?JSON.stringify([S.stage,S.boss.id,S.hp,S.maxHp,S.items,S.mag,S.know,S.rel,S.chips,S.curses,S.fate,S.gunmod,S.phase,S.armor,S.tw&&S.tw.hp,S.wg&&S.wg.me.length,S.gl&&S.gl.sto.length]):null\")"
found=collections.Counter(); samples={}; st=collections.Counter()
def note(k,x):
    found[k]+=1
    if k not in samples: samples[k]=x; print('!!',k,str(x)[:1800],flush=True)
async def one(b,i,end):
    rnd=random.Random(time.time()+i)
    while time.time()<end:
        L=rnd.choice(LANGS); vp=rnd.choice([(390,844),(360,640),(844,390),(1180,820),(320,568)]); ctx=await b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=True); pg=await ctx.new_page(); last=collections.deque(maxlen=14)
        pg.on('pageerror',lambda e:note('error '+str(e)[:90],[L,vp,(e.stack or '')[:300],list(last)[-6:]])); pg.on('dialog',lambda d:asyncio.ensure_future(d.dismiss()))
        diff=rnd.choice(['easy','normal','hard']); init=f"if(!localStorage.br_lang){{localStorage.br_lang='\"{L}\"';localStorage.br_pro='true';localStorage.br_diff='\"{diff}\"'}}window.__SPEED={SPEED};"+("window.__QWAIT=false;")
        await pg.add_init_script(init); await pg.goto(URL); await pg.wait_for_timeout(300); idle=0; t0=time.time(); prev=''
        # half of the time jump straight into a duel nobody reaches by luck
        if START: await pg.evaluate('c=>__game._ev(c)',START.replace('RND',str(rnd.randint(0,99999)))); st['start']+=1
        elif rnd.random()<.6:
            bs=rnd.choice(['butcher','gambler','doctor','tactician','digger','collector','priest','crawler','twins','glutton','weigher','writer','dealer','mimic','pale'])
            await pg.evaluate("([b,st,k])=>__game._ev(`(()=>{hideAll();runCfg={kind:'camp'};const R=shuffle(Object.keys(REL)).slice(0,${k});newRun('pve',pick(TALENTS).id,Math.random()<.2?null:pick(Object.keys(FATES)),pick(Object.keys(GUN_MODS)));S.stage=${st};S.order=Array.from({length:6},(_,i)=>S.order[i]||'dealer');S.order[${st-1}]='${b}';R.forEach(r=>applyRelic(r));if(Math.random()<.4)addCurse(pick(Object.keys(CURSES)));gen++;abortCine();hideAll();startDuel()})()`)",[bs,6 if bs=='pale' else rnd.randint(1,5),rnd.randint(0,9)]); st['b '+bs]+=1
        while time.time()<end and time.time()-t0<75:
            try: r=await pg.evaluate(STEP)
            except Exception as e: note('step '+str(e)[:80],[L,list(last)]); break
            st['steps']+=1
            for x in r['bad']: note('state '+x.split(' ')[0],[x,L,r['s'],list(last)[-8:]])
            if r['off'] and r['off']==prev and not r['q']: note('offscreen '+r['off'],[L,r['s'],list(last)[-3:]])
            prev=r['off']
            for x in r['raw']: note('text '+x,[L,r['top'],r['s'],list(last)[-3:]])
            c=r['B']; c=[x for x in c if not any(k in str(x[2]) for k in ('m-set','m-lang','snd','lang','mute'))]
            if r['q']: # a mini-game: taps and keys
                st['qte steps']+=1
                if c and rnd.random()<.75: x=rnd.choice(c); await pg.mouse.click(x[0],x[1])
                else: await pg.keyboard.press(rnd.choice(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Digit1','Digit2','Digit3','KeyN']))
                await pg.wait_for_timeout(rnd.choice([20,60,140])); idle=0; last.append('qte'); continue
            if not c:
                idle+=1; await pg.wait_for_timeout(100)
                if idle==40: await pg.mouse.click(vp[0]/2,vp[1]/2)
                if idle>110: note('stuck '+str(r['s'] and r['s'][0]),[L,vp,r['s'],r['top'],list(last)]); await pg.screenshot(path=f"/tmp/stuck_{len(samples)}.png"); break
                continue
            shoot=[x for x in c if x[2] in('b-self','b-enemy')]; x=rnd.choice(shoot) if shoot and rnd.random()<.35 else rnd.choices(c,weights=[1/(1+2*sum(1 for l in last if l!='qte' and l[1]==y[3][:14]))**2*(.15 if any(k in str(y[2]) for k in ('build','codex','rules','collect','ach','stats')) else 1) for y in c])[0]
            if any(k in str(x[2]) for k in ('exit','uback','back')) and rnd.random()<.85: x=rnd.choice(c)
            sig=(str(r['s']),len(c)); idle=0; last.append([x[2] if isinstance(x[2],str) else '',x[3][:14]]); await pg.mouse.click(x[0],x[1]); st['taps']+=1; await pg.wait_for_timeout(rnd.choice([5,15,40]))
            if rnd.random()<.012: # the page is closed and opened again in the middle of things
                for _ in range(60):
                    if await pg.evaluate("__game._ev(\"!S||S.over||(!S.busy&&(S.phase!=='play'||(S.turn===1&&S.mag.length>0&&!document.querySelector('#qte,#cine.show,#ovf'))))\")"): break
                    await pg.wait_for_timeout(50)
                else: continue
                a,lg=await pg.evaluate('['+SNAP+",__game._ev('S&&[S.turn,S.resume,S.busy,S.phase,S.over,S.log.slice(0,4).map(l=>l.k)]')]"); ph=await pg.evaluate("__game._ev('S&&S.phase')"); sv=await pg.evaluate("Object.keys(localStorage).some(k=>/save/.test(k))"); await pg.reload(); await pg.wait_for_timeout(250); st['reloads']+=1
                if await pg.evaluate("!!document.querySelector('#m-cont')"):
                    z0=await pg.evaluate("(()=>{const s=JSON.parse(localStorage[Object.keys(localStorage).find(k=>/save/.test(k))]||'null');return s&&[s.turn,s.resume,s.busy,s.mag.length,s.hp[1],s.hp[2],s.log.slice(0,4).map(l=>l.k)]})()"); await pg.evaluate("document.querySelector('#m-cont').click()"); z=await pg.evaluate(SNAP)
                    if a and z and ph=='play':
                        A,Z=json.loads(a),json.loads(z)
                        if A!=Z and A[0:2]==Z[0:2]: d=[i for i in range(len(A)) if A[i]!=Z[i]]; note('reload differs '+str(d),[L,[ (A[i],Z[i]) for i in d],'saved',z0,'before',lg,list(last)[-3:]])
                        st['resumed']+=1
        await ctx.close()
async def main():
    end=time.time()+SECS
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); await asyncio.gather(*[one(b,i,end) for i in range(2)]); await b.close()
    print(dict(st)); print('FOUND',dict(found) if found else 'nothing')
asyncio.run(main())
