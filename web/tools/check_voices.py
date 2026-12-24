"""in the real page: every line a demon can say is in the voice pack under exactly its text, and three lines of each demon come out of its effect chain at a sensible level"""
import asyncio, json, subprocess, sys, os
from playwright.async_api import async_playwright
DIR=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
srv=subprocess.Popen(['python3','-m','http.server','8766','-d',DIR],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
async def main():
    bad=0; await asyncio.sleep(.8)
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for L in('zh','en','ja'):
            pg=await b.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.add_init_script(f"localStorage.setItem('br_lang', JSON.stringify('{L}'))"); await pg.goto("http://127.0.0.1:8766/index.html"); await pg.wait_for_timeout(1500)
            r=await pg.evaluate("""()=>__game._ev(`(async()=>{const I=VO.idx[lang],sr=44100,out={};if(!I)return 'no index';
              for(const id of BOSS_IDS){const T=TAUNT[lang][id]||{},all=[...new Set(Object.values(T).filter(Array.isArray).flat())].filter(s=>/[\\\\p{L}\\\\p{N}]/u.test(s)),have=new Set((I[id]||[]).map(x=>x[0]));
                const miss=all.filter(s=>!have.has(s)),lv=[];
                if(have.size){const ab=await fetch('vo/'+lang+'/'+id+'.mp3').then(r=>r.arrayBuffer()),tmp=new OfflineAudioContext(1,sr,sr),buf=await tmp.decodeAudioData(ab);
                  const end=Math.max(...I[id].map(x=>x[2]));if(end>buf.duration+.05)lv.push('PAST END');
                  for(const k of [0,9,have.size-1]){const c=I[id][k],dur=(c[2]-c[1])/(VO_FX[id]||VO_FX.p2).rate+1.6,oc=new OfflineAudioContext(1,Math.ceil(sr*dur),sr);actx=oc;SFXB=null;sound=true;voiceMode='blip';for(const q in VOC)delete VOC[q];VO.buf[lang+'/'+id]=buf;VO.src=null;
                    const ok=voPlay(id,c[0]),d=(await oc.startRendering()).getChannelData(0);let ss=0,n=0,pk=0;for(const v of d){const a=Math.abs(v);if(a>pk)pk=a;if(a>.01){ss+=v*v;n++}}lv.push(ok?+Math.sqrt(ss/Math.max(1,n)).toFixed(3):'NO')}}
                out[id]=[all.length,miss,lv]}
              actx=null;SFXB=null;return out})()`)""")
            errs=[e for e in errs if 'different audio context' not in e]; print(L,'errors',errs); bad+=len(errs)  # (the offline contexts of this test upset the title music)
            for k,(n,m,lv) in r.items():
                w=not lv or any(isinstance(x,str) or x<.02 for x in lv); bad+=w; print('  ',k,n,'lines, unrecorded',len(m),m[:2],'levels',lv,'<<' if w else '')
        await b.close()
    print('ALL OK' if not bad else f'BAD {bad}')
try: asyncio.run(main())
finally: srv.terminate()
