"""Makes voice.json from lines.json with the open Kokoro-82M voice model (Apache 2.0).
Needs: pip install kokoro-onnx soundfile, ffmpeg, and KOKORO=<folder with k.onnx and v.bin>.
Each line is [text, voice, speed, pitch]. Set CACHE=<folder> to keep recorded lines, so only new ones are made."""
import json,os,re,hashlib,subprocess,base64,numpy as np
from kokoro_onnx import Kokoro
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D=os.environ['KOKORO'];K=Kokoro(D+'/k.onnx',D+'/v.bin');SR=24000;L=json.load(open('lines.json'))
# Split into parts of about 90 seconds, so a TV can start playing before all of it is decoded.
# Words (p...), reasons (y_...) and the playroom (n_...) are single clips, decoded only when needed, to save TV memory.
parts=[];one={};out=[];idx={};n=0;raw=[];gap=np.zeros(int(SR*.12),dtype='f4')
def close():
    global out,n
    a=(np.concatenate(out)*32767).astype('<i2').tobytes();raw.append(a)
    m=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','32k','-f','mp3','-'],input=a,capture_output=True,check=True).stdout
    parts.append(base64.b64encode(m).decode());out=[];n=0
for k,(t,v,sp,p) in L.items():
    f=os.path.join(os.environ.get('CACHE') or '',hashlib.md5(json.dumps([t,v,sp,p]).encode()).hexdigest()+'.npy')
    if os.environ.get('CACHE') and os.path.exists(f): x=np.load(f)
    else:
        x,_=K.create(t,voice=v,speed=sp/p,lang='en-gb' if v[0]=='b' else 'en-us')
        if os.environ.get('CACHE'): np.save(f,x)
    if p!=1: x=np.interp(np.arange(0,len(x),p),np.arange(len(x)),x).astype('f4')
    e=np.where(np.abs(x)>.012)[0];x=x[max(0,e[0]-700):e[-1]+1800];x=x*min(.92/np.abs(x).max(),.115/np.sqrt((x**2).mean()))
    if re.match(r'p(Lb|Sb|Di|Vt|Dp|Sp)|y_|k_|n_',k):
        a=(np.concatenate([gap[:1200],x,gap[:1200]])*32767).astype('<i2').tobytes()
        m=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','24k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=a,capture_output=True,check=True).stdout
        one[k]=[round(len(a)/2/SR,3),base64.b64encode(m).decode()]
        if os.environ.get('WAV'): os.makedirs(os.environ['WAV']+'.d',exist_ok=True);open(os.environ['WAV']+'.d/'+k,'wb').write(a)
        continue
    idx[k]=[round((n+len(gap))/SR,3),round(len(x)/SR,3),len(parts)];out+=[gap,x,gap];n+=len(x)+2*len(gap)
    if n>90*SR: close()
if out: close()
if os.environ.get('WAV'): open(os.environ['WAV'],'wb').write(b''.join(raw))
json.dump({'i':idx,'b':parts,'w':one},open('voice.json','w'));print(len(L),'lines',len(parts),'parts',sum(map(len,parts))//1024,'KB',len(one),'clips',sum(len(v[1]) for v in one.values())//1024,'KB',[len(r) for r in raw])
