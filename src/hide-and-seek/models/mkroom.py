# turns the renders into small pictures inside the page: one jpg background, eight see-through hiding places
import base64,io,json,sys
import numpy as np
from PIL import Image
b=lambda x,f,**k:(lambda o:(x.save(o,f,**k),base64.b64encode(o.getvalue()).decode())[1])(io.BytesIO())
o={}
def bg(key,f,sat,fade):
    r=Image.open('/root/w/r3/'+f).convert('RGB');a=np.asarray(r).astype('f4');g=a@np.array([.3,.59,.11],'f4');a=g[...,None]+(a-g[...,None])*sat;a=a*(1-fade)+np.array([238,228,214],'f4')*(fade+.01);o[key]='data:image/jpeg;base64,'+b(Image.fromarray(a.clip(0,238).astype('u1')).resize((1600,900)),'JPEG',quality=80,optimize=True)
bg('bg','room.png',.82,.16);bg('garden','garden.png',.85,.13);bg('lamps','lamps.png',.72,.2)
yy,xx=np.mgrid[0:432,0:432]/431.;fade=np.clip(np.minimum(np.minimum(xx,1-xx),np.minimum(yy,1-yy))/.09,0,1)
for n in 'rolls petal pillows books tent chair basket chest durian tiffin kacang orchid parasol lotus tram leaves diya matka dhol elephant garland laddoo kite mango'.split():
    p=np.asarray(Image.open(f'/root/w/r3/o_{n}.png')).astype('f4');al=p[...,3];sh=(p[...,:3].max(-1)<30)&(al<200)
    al=np.where(sh,np.clip((al-14)*1.05,0,255)*fade,al);p=p.copy();p[...,3]=al;im=Image.fromarray(p.clip(0,255).astype('u1'),'RGBA').quantize(200,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.FLOYDSTEINBERG);o[n]='data:image/png;base64,'+b(im,'PNG',optimize=True)
json.dump(o,open('/home/claude/kids-game/src/hide-and-seek/rooms3d.json','w'),separators=(',',':'));print({k:len(v)//1024 for k,v in o.items()})
