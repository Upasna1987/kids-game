import json,subprocess,os,base64,wave
L=json.load(open('lines.json'));os.makedirs('/tmp/vo',exist_ok=True)
out=bytearray();idx={};SR=16000
for k,t in L.items():
    open('/tmp/vo/t.txt','w').write(t)
    r=subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','flite=textfile=/tmp/vo/t.txt:voice=slt','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,asetrate=16000*1.07,aresample=16000,atempo=0.9,loudnorm=I=-17','-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True)
    if len(r.stdout)<2000: print('BAD',k,r.stderr[-200:])
    out+=bytes(int(SR*.12)*2);idx[k]=[round(len(out)/2/SR,3),round(len(r.stdout)/2/SR,3)];out+=r.stdout+bytes(int(SR*.12)*2)
w=wave.open('/tmp/vo/a.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes(bytes(out));w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/vo/a.wav','-b:a','24k','/tmp/vo/a.mp3'],check=True)
json.dump({'i':idx,'t':L,'b':base64.b64encode(open('/tmp/vo/a.mp3','rb').read()).decode()},open('voice.json','w'))
print(len(out)/2/SR,os.path.getsize('/tmp/vo/a.mp3'))
