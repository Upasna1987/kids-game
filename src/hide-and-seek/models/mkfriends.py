# h_/b_ renders -> friends3d.json: <k> body, <k>s dark shape with a white edge, <k>b headband. All bodies stand on the same line in a 120 box.
import io,json,base64
from PIL import Image
import numpy as np
from scipy import ndimage as nd
O={};SRC='/home/claude/kids-game/src/hide-and-seek/friends3d.json';Z=320
def put(k,im,q):b=io.BytesIO();im.save(b,'WEBP',quality=q,alpha_quality=80,method=6);O[k]=base64.b64encode(b.getvalue()).decode()
for k in 'BSLTMFNZPCDRUH':
    c=Image.open('/root/w/r3/h_%s.png'%k).convert('RGBA');c=c.crop(c.getbbox());s=Z*110/120/max(c.size);c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS);o=Image.new('RGBA',(Z,Z));o.paste(c,((Z-c.width)//2,Z-round(Z*5/120)-c.height));put(k,o,80)
    m=np.asarray(o.resize((180,180),Image.LANCZOS))[...,3]>110;d=nd.distance_transform_edt(~m);w=np.clip(6.5-d,0,1);n=np.clip(.5-d+nd.distance_transform_edt(m),0,1)[...,None]
    a=np.zeros((180,180,4),'f4');a[...,:3]=255*(1-n)+np.array([27,20,64],'f4')*n;a[...,3]=w*255;put(k+'s',Image.fromarray(a.clip(0,255).astype('u1'),'RGBA'),60)
    b=Image.open('/root/w/r3/b_%s.png'%k).convert('RGBA').resize((260,165),Image.LANCZOS);put(k+'b',b,80)
json.dump(O,open(SRC,'w'),separators=(',',':'));print({k:len(v)//102/10 for k,v in O.items()},sum(map(len,O.values())))
