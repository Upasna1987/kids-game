"""Makes voice.json from lines.json with the open Kokoro-82M voice model (Apache 2.0).
Needs: pip install kokoro-onnx soundfile, ffmpeg, and KOKORO=<folder with k.onnx and v.bin>.
Each line is [text, voice, speed, pitch]."""
import json,os,subprocess,base64,numpy as np
from kokoro_onnx import Kokoro
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D=os.environ['KOKORO'];K=Kokoro(D+'/k.onnx',D+'/v.bin');SR=24000;L=json.load(open('lines.json'))
out=[];idx={};n=0;gap=np.zeros(int(SR*.12),dtype='f4')
for k,(t,v,sp,p) in L.items():
    x,_=K.create(t,voice=v,speed=sp/p,lang='en-gb' if v[0]=='b' else 'en-us')
    if p!=1: x=np.interp(np.arange(0,len(x),p),np.arange(len(x)),x).astype('f4')
    e=np.where(np.abs(x)>.012)[0];x=x[max(0,e[0]-700):e[-1]+1800];x=x*min(.92/np.abs(x).max(),.115/np.sqrt((x**2).mean()))
    idx[k]=[round((n+len(gap))/SR,3),round(len(x)/SR,3)];out+=[gap,x,gap];n+=len(x)+2*len(gap)
a=(np.concatenate(out)*32767).astype('<i2').tobytes()
m=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','32k','-f','mp3','-'],input=a,capture_output=True,check=True).stdout
open(os.environ.get('WAV','/tmp/voice.raw'),'wb').write(a)
json.dump({'i':idx,'b':base64.b64encode(m).decode()},open('voice.json','w'));print(len(L),'lines',round(n/SR),'s',len(m)//1024,'KB')
