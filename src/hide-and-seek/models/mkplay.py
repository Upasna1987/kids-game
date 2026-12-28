# adds the playroom pictures to rooms3d.json
import base64,io,json
import numpy as np
from PIL import Image
F='/home/claude/kids-game/src/hide-and-seek/rooms3d.json';o=json.load(open(F));R='/root/w/r3/'
def w(im,**k):b=io.BytesIO();im.save(b,'WEBP',method=6,**k);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
o['playroom']=w(Image.open(R+'playroom.png').convert('RGB').resize((1440,810)),quality=78)
yy,xx=np.mgrid[0:432,0:432]/431.;fade=np.clip(np.minimum(np.minimum(xx,1-xx),np.minimum(yy,1-yy))/.09,0,1)
for n in 'bond count cmp line word pat size shape clock toybox'.split():
    p=np.asarray(Image.open(R+f'n_{n}.png').resize((432,432))).astype('f4');al=p[...,3];sh=(p[...,:3].max(-1)<30)&(al<200);p=p.copy();p[...,3]=np.where(sh,np.clip((al-14)*1.05,0,255)*fade,al)
    o['toybox' if n=='toybox' else 'n_'+n]=w(Image.fromarray(p.clip(0,255).astype('u1'),'RGBA').resize((340,340)),quality=82,alpha_quality=80)
for n in 'cb co cg cp cy cookie straw apple orange br bb by bg bp'.split():
    im=Image.open(R+f't_{n}.png');x0,y0,x1,y1=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
    if n in('cb','co','cg','cp','cy'):im=im.crop((x0,y0,x1,y1))
    else:d=max(x1-x0,y1-y0);cx=(x0+x1)//2;cy=(y0+y1)//2;im=im.crop((cx-d//2-1,cy-d//2-1,cx+d//2+1,cy+d//2+1))
    print(n,im.size,end=' ');o['t_'+n]=w(im,quality=82,alpha_quality=85)
json.dump(o,open(F,'w'),separators=(',',':'));print({k:len(v)//1024 for k,v in o.items() if k[:2] in('pl','n_','t_','to')})
