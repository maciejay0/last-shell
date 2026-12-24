"""Some TTS answers read the stage directions aloud before the lines. Finds the end of the directions (不要读出这段说明) by ear and cuts everything before it.
Usage: python3 trim_directions.py MODEL_DIR in.wav …  → trimmed_in.wav beside each"""
import sys,os,re,subprocess,numpy as np
import split_asr as S
from rapidfuzz.distance import Levenshtein as Lev
M=sys.argv[1]
KEY=S.phon('不要读出这段说明','zh')
for f in sys.argv[2:]:
    x=S.load(f);n=int(75*16000);y=x[:n];tk=[]
    for a in range(0,75,12):   # overlapping looks, so that a cut in the middle of the phrase cannot hide it
        seg=y[a*16000:(a+20)*16000]
        if len(seg)<16000:break
        r=S.rec(M,'zh');s=r.create_stream();s.accept_waveform(16000,seg);r.decode_stream(s);T=[(a+t,re.sub(r'<\|[^|]*\|>','',w)) for t,w in zip(s.result.timestamps,s.result.tokens)]
        T=[z for z in T if z[1].strip()]
        for i in range(len(T)):
            for j in range(i+6,min(len(T),i+10)):
                d=Lev.distance(KEY,S.phon(''.join(w for _,w in T[i:j]),'zh'))/len(KEY)
                tk.append((d,T[j-1][0],''.join(w for _,w in T[i:j])))
    d,t,w=min(tk,key=lambda z:(round(z[0],2),-z[1]));f0=np.sqrt((x[:len(x)//160*160].reshape(-1,160)**2).mean(1));k=int((t+.08)*100)
    # to the next pause
    e=k
    while e<k+60 and f0[e:e+8].max()>.012:e+=1
    print(f,'says',w,'at',t,'dist',round(d,2),'cut',e/100,'ctx',(f0[e:e+8].max()).round(3))
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(e/100),'-i',f,os.path.join(os.path.dirname(f),'trimmed_'+os.path.basename(f).rsplit('.',1)[0]+'.wav')],check=True)
