# s_<id>.png renders -> stick3d.json (WebP pictures with a sticker edge). Glitter gets sparkles, foil a soft shine, rares a gold edge.
import re,io,json,base64,random,sys
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage as nd
Z=330;SRC='/home/claude/kids-game/src/hide-and-seek/'
js=open(SRC+'stickers.js').read();T=dict(re.findall(r"^(?:.*?)\b([frgpxu][A-Z]):\{n:'[^']*',t:'(\w+)'",js,re.M));T.update(re.findall(r"\b([frgpxu][A-Z]):\{n:'[^']*',t:'(\w+)'",js))
def spark(d,x,y,r):d.polygon([(x,y-r),(x+r*.22,y-r*.22),(x+r,y),(x+r*.22,y+r*.22),(x,y+r),(x-r*.22,y+r*.22),(x-r,y),(x-r*.22,y-r*.22)],fill=(255,255,255,245))
def fin(c,i):
    t=T[i];c=c.crop(c.getbbox());s=(Z-36)/max(c.size);c=c.resize((int(c.width*s),int(c.height*s)),Image.LANCZOS);o=Image.new('RGBA',(Z,Z));o.paste(c,((Z-c.width)//2,(Z-c.height)//2-1),c)
    m=np.asarray(o)[...,3]>120;random.seed(i)
    if t in('glitter','foil'):
        k=3;L=Image.new('RGBA',(Z*k,Z*k));d=ImageDraw.Draw(L)
        if t=='foil':
            for j in range(3):x=(-60+j*150)*k;d.polygon([(x,Z*k),(x+150*k,0),(x+(168+j*8)*k,0),(x+(18+j*8)*k,Z*k)],fill=(255,255,255,46))
        else:
            for _ in range(130):x,y=random.randrange(Z*k),random.randrange(Z*k);r=random.uniform(.7,1.7)*k;d.ellipse((x-r,y-r,x+r,y+r),fill=random.choice([(255,255,255,225),(255,240,170,225),(255,214,235,225)]))
        for _ in range(5 if t=='foil' else 7):
            for _ in range(60):
                x,y=random.randrange(20,Z-20),random.randrange(20,Z-20)
                if m[y,x] and not (Z*.3<y<Z*.72 and Z*.2<x<Z*.8):break
            else:continue
            spark(d,x*k,y*k,random.uniform(7,12)*k)
        L=np.asarray(L.resize((Z,Z),Image.LANCZOS)).copy();L[...,3]=(L[...,3]*m).astype('u1');o.alpha_composite(Image.fromarray(L))
    a=nd.binary_closing(np.pad(m,20),iterations=8)[20:-20,20:-20];a=nd.binary_fill_holes(a);D=nd.distance_transform_edt(~a);w=np.clip(11-D,0,1);sh=np.clip(1-(nd.shift(D,(3,0),order=1,mode='nearest')-10.5)/5,0,1)*.32
    al=w+sh*(1-w);B=np.zeros((Z,Z,4),'f4');B[...,3]=al*255;e=np.array([255,205,40] if i[0]=='x' else [255,255,255])
    B[...,:3]=(w/np.maximum(al,1e-4))[...,None]*e
    if i[0]=='x':q=np.clip(4.5-D,0,1)[...,None];B[...,:3]=B[...,:3]*(1-q)+255*q
    r=Image.fromarray(B.clip(0,255).astype('u1'),'RGBA');r.alpha_composite(o);return r
O={};ids=list(T);S=Image.new('RGB',(8*170+10,(len(ids)+7)//8*170+10),'#f3d9e4')
for n,i in enumerate(ids):
    r=fin(Image.open('/root/w/r3/s_%s.png'%i).convert('RGBA'),i);b=io.BytesIO();r.save(b,'WEBP',quality=80,alpha_quality=80,method=6);O[i]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    q=Image.open(b).convert('RGBA').resize((165,165),Image.LANCZOS);S.paste(q,(8+n%8*170,8+n//8*170),q)
json.dump(O,open(SRC+'stick3d.json','w'),separators=(',',':'),indent=None);S.save('/tmp/all.jpg',quality=92);print(len(ids),sum(map(len,O.values())))
