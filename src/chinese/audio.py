"""Makes audio.json: the Chinese words (people, not a computer voice) and Lumi's English lines.
Chinese: Audio-CMN, CC BY-SA 4.0, speaker Yue Tan. Set CMN=<clone of github.com/hugolpz/audio-cmn>.
"Hello" has no ready recording, so it is joined from two by the same speaker: ni (rising, as it is said in
"ni hao") from the word for mud, shortened, and hao (good). The join sits before the breathy h.
English: Kokoro-82M, Apache 2.0. Set KOKORO=<folder with k.onnx and v.npz>.
Needs ffmpeg, and pip install kokoro-onnx praat-parselmouth numpy."""
import json,os,re,subprocess,base64,numpy as np,parselmouth as pm
from parselmouth.praat import call
os.chdir(os.path.dirname(os.path.abspath(__file__)))
CMN=os.environ['CMN']+'/96k/hsk/cmn-%s.mp3';SR=24000
def load(w):
    b=subprocess.run(['ffmpeg','-v','error','-i',CMN%w,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,'<f4').astype('f8')
def trim(x,a=700,b=1800):
    e=np.where(np.abs(x)>.012*np.abs(x).max()/.6)[0];return x[max(0,e[0]-a):e[-1]+b]
def level(x):return x*min(.92/np.abs(x).max(),.12/np.sqrt((x**2).mean()))
def stretch(x,f):  # slower, same pitch
    return call(pm.Sound(x,SR),'Lengthen (overlap-add)',75,600,f).values[0]
def fade(x,a=120,b=700):
    x=x.copy();x[:a]*=np.linspace(0,1,a);x[-b:]*=np.linspace(1,0,b);return x
def hello():
    cut=lambda w,a,b:load(w)[int(a*SR):int(b*SR)]  # seconds, read off the spectrogram
    ni=fade(stretch(cut('泥',.27,.71),.66),120,500);hao=fade(cut('好',.20,.82),300,900)
    return np.concatenate([ni/np.abs(ni).max()*.8,hao/np.abs(hao).max()*.8])
def mp3(x,rate):
    a=(np.clip(x,-1,1)*32767).astype('<i2').tobytes()
    return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a',rate,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=a,capture_output=True,check=True).stdout).decode()
pad=np.zeros(1200);out={}
W=re.findall(r"^ \['(\w+)','([^']+)','[^']+','\d+','([^']+)'",open('words.js',encoding='utf8').read(),re.M)
if os.environ.get('WAV'): os.makedirs(os.environ['WAV'],exist_ok=True)
def put(k,x,rate):
    x=np.concatenate([pad,x,pad]);out[k]=[round(len(x)/SR,3),mp3(x,rate)]
    if os.environ.get('WAV'): pm.Sound(x,SR).save(os.environ['WAV']+'/'+k+'.wav','WAV')
for i,h,e in W:
    x=level(hello() if i=='nihao' else trim(load(h)));put('z_'+i,x,'48k');put('s_'+i,level(stretch(x,1.6)),'48k')
from kokoro_onnx import Kokoro
K=Kokoro(os.environ['KOKORO']+'/k.onnx',os.environ['KOKORO']+'/v.npz')
L=json.load(open('lines.json'));L.update({'e_'+i:e+'.' for i,h,e in W});L.update({'t_'+m[0]:m[1] for m in re.findall(r"^ \['(\w+)'.*,'([^']+[.!])'\]",open('words.js',encoding='utf8').read(),re.M) if m[0] in [w[0] for w in W[-10:]]})
for k,t in L.items():
    x,_=K.create(t,voice='af_heart',speed=.92,lang='en-us');put(k,level(trim(x)),'32k')
json.dump(out,open('audio.json','w'));print(len(W),'words',len(out),'clips',os.path.getsize('audio.json')//1024,'KB')
