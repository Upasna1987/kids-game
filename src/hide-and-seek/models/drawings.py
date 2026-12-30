# polygon cut-outs of drawings: paper is evened to white, paper outside the lines is dropped, real lines and coloring stay as they are
import sys,io,json,base64,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from cr import CR,crop
# id: crop, polygon in z coordinates, mode ('flood' drops outside paper, 'poly' keeps the paper inside the polygon), rotate
I={
'lM':('mer',[(365,5),(530,30),(700,90),(700,150),(770,430),(745,445),(790,560),(800,620),(700,690),(655,670),(670,800),(530,880),(330,985),(200,935),(60,940),(35,905),(60,830),(200,760),(290,745),(310,800),(300,890),(400,800),(450,640),(300,560),(290,500),(210,530),(195,490),(280,440),(170,320),(175,150),(260,60)],'flood',0),
'aG':('girl',[(245,130),(300,88),(500,92),(640,38),(760,55),(840,130),(840,190),(720,400),(790,520),(885,600),(870,760),(560,640),(500,650),(490,690),(385,680),(380,655),(300,650),(5,585),(10,470),(180,470),(270,290)],'flood',0),
'aP':('blob',[(345,640),(400,590),(405,480),(440,400),(560,345),(655,350),(680,325),(710,345),(735,395),(775,410),(770,470),(745,510),(770,580),(680,690),(640,770),(520,840),(400,790),(345,700)],'poly',180),
'aY':('blob',[(765,495),(820,475),(870,495),(900,512),(925,520),(935,580),(938,685),(985,697),(1025,715),(1020,765),(985,775),(1010,850),(1000,915),(960,955),(870,975),(790,970),(715,948),(700,890),(708,700),(765,620)],'poly',180),
'aS':('blob',[(40,655),(70,642),(98,690),(105,740),(122,745),(128,650),(155,632),(182,655),(178,735),(240,730),(252,765),(215,790),(215,800),(290,860),(280,882),(255,880),(190,810),(172,868),(145,872),(128,860),(130,800),(85,800),(62,775),(98,745),(50,700)],'poly',180),
'aE':('blob',[(350,810),(400,785),(480,785),(530,820),(555,880),(530,930),(470,940),(385,905),(352,860)],'poly',180),
'aO':('blob',[(555,850),(572,815),(605,800),(645,808),(665,850),(665,885),(640,912),(600,918),(567,895)],'poly',180),
'aB':('blob',[(1085,850),(1110,810),(1180,797),(1260,805),(1290,850),(1280,910),(1220,970),(1150,980),(1090,940)],'poly',180),
'lC':('pink',[(170,890),(215,870),(240,835),(330,830),(385,840),(380,815),(435,805),(450,870),(448,935),(425,960),(430,990),(265,990),(270,960),(205,925),(170,925)],'poly',0),
'lF':('hf',[(262,470),(285,450),(310,470),(312,540),(335,545),(328,500),(345,455),(400,445),(455,490),(500,475),(530,500),(525,545),(545,560),(555,672),(530,660),(525,590),(480,612),(445,565),(385,618),(342,562),(305,630),(245,560),(245,540),(280,540)],'poly',0),
'lH':('hf',[(35,390),(45,340),(80,328),(110,305),(175,300),(200,325),(203,342),(235,338),(280,360),(276,400),(258,445),(240,445),(210,400),(195,380),(170,430),(115,468),(80,455),(50,420)],'poly',0),
'lR':('rain',[(415,350),(500,210),(620,165),(738,165),(748,300),(752,560),(700,640),(705,710),(675,800),(615,910),(565,990),(545,985),(480,770),(425,560)],'poly',0),
'lT':('pink',[(2,195),(105,15),(130,25),(135,85),(190,125),(215,180),(218,500),(165,700),(50,890),(38,870),(50,195)],'poly',0),
'jU':('uni',[(0,725),(100,745),(130,620),(190,505),(280,505),(440,515),(505,450),(690,270),(780,275),(870,205),(890,330),(960,430),(945,505),(830,500),(720,690),(715,900),(660,900),(655,770),(612,760),(612,965),(565,965),(570,765),(395,755),(390,905),(350,905),(340,760),(325,930),(268,935),(270,730),(250,690),(100,805)],'uni',0),
'jS':('land',[(575,45),(600,28),(650,18),(680,20),(735,55),(748,100),(745,180),(700,185),(650,192),(610,175),(575,140),(570,90)],'poly',0),
'jM':('land',[(85,555),(215,365),(150,355),(150,335),(245,300),(300,130),(440,125),(500,265),(640,295),(640,325),(530,330),(670,572),(750,580),(750,690),(715,775),(600,752),(420,748),(230,800),(130,725),(0,695),(0,530),(60,530)],'flood',0),
'jL':('lamp',[(42,335),(60,308),(110,302),(175,320),(172,220),(215,100),(262,210),(245,315),(345,300),(372,345),(366,392),(330,455),(210,492),(110,465),(40,390)],'flood',0),
'jH':('lamp',[(855,120),(872,68),(905,42),(935,38),(964,62),(956,112),(975,125),(980,155),(955,198),(885,222),(873,242),(860,215)],'poly',0),
'jF':('land',[(510,820),(545,800),(600,830),(640,840),(660,785),(705,785),(735,840),(690,890),(695,930),(640,955),(610,925),(600,972),(560,975),(530,935),(565,925),(560,900),(510,870)],'poly',0),
}
def flat(im):
    a=np.asarray(im).astype('f4');s=a[::8,::8];p=np.stack([nd.gaussian_filter(nd.percentile_filter(s[...,c],82,size=25),6) for c in range(3)],-1)
    g=p.mean(-1,keepdims=True);t=np.median(a.reshape(-1,3)[a.reshape(-1,3).sum(1)>np.percentile(a.sum(-1),60)],0)
    return a,t
def cut(k,Z=330):
    c,poly,mode,rot=I[k];im=crop(c);W=1300 if c=='blob' else 1000;f=max(im.size)/W;q=[(x*f,y*f) for x,y in poly]
    x0,y0=max(0,int(min(p[0] for p in q))-6),max(0,int(min(p[1] for p in q))-6);x1,y1=min(im.width,int(max(p[0] for p in q))+6),min(im.height,int(max(p[1] for p in q))+6)
    im=im.crop((x0,y0,x1,y1));q=[(x-x0,y-y0) for x,y in q];a=np.asarray(im).astype('f4')
    m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(q,fill=255);m=np.asarray(m)>0
    # paper tone: smooth surface through the bright, colorless pixels
    sat=a.max(-1)-a.min(-1);v=a.max(-1);pap=m&(sat<34)&(v>np.percentile(v[m],55 if mode=='poly' else 70)-14)
    if pap.sum()<200:pap=m&(v>=np.percentile(v[m],90))
    yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]];X=xx/a.shape[1]-.5;Y=yy/a.shape[0]-.5;B=np.stack([np.ones_like(X),X,Y],-1);idx=np.flatnonzero(pap)[::max(1,pap.sum()//20000)]
    o=np.zeros_like(a)
    for ch in range(3):
        w=np.linalg.lstsq(B.reshape(-1,3)[idx],a[...,ch].reshape(-1)[idx],rcond=None)[0];o[...,ch]=a[...,ch]/np.maximum(B@w,70)*250
    if c=='girl':o=(a/255)**.8*255*1.4
    o=o.clip(0,255)
    if c in('blob',):o=(a*1.22).clip(0,255)
    g=o.mean(-1,keepdims=True);o=(g+(o-g)*1.12).clip(0,255);o=255*(o/255)**(1.9 if k in('lF','lH','lT','lC') else 1.08)
    if mode in('flood','uni'):
        s2=o.max(-1)-o.min(-1);ink=(o.min(-1)<200)|(s2>30)
        if mode=='uni':
            # green hill and its strokes between the legs are not part of the unicorn
            pass
        ink=nd.binary_closing(np.pad(ink&m,12),iterations=int(5*f/2.2)+1)[12:-12,12:-12]|0
        out=nd.binary_fill_holes(ink.astype(bool));lab,n=nd.label(out);sz=nd.sum(out,lab,range(1,n+1));out=lab==1+int(np.argmax(sz));out=nd.binary_opening(out,iterations=2);m=out&m
    r=np.dstack([o,nd.gaussian_filter(m.astype('f4'),1.2)*255]).clip(0,255).astype('u1');r=Image.fromarray(r,'RGBA')
    if rot:r=r.rotate(rot,expand=True)
    r=r.crop(r.getchannel('A').point(lambda v:255*(v>100)).getbbox());return r
def fin(c,Z=330):
    s=(Z-34)/max(c.size);c=c.resize((max(1,round(c.width*s)),max(1,round(c.height*s))),Image.LANCZOS);o=Image.new('RGBA',(Z,Z));o.paste(c,((Z-c.width)//2,(Z-c.height)//2-1),c)
    a=np.pad(np.asarray(o)[...,3]>120,20);a=nd.binary_fill_holes(nd.binary_closing(a,iterations=6))[20:-20,20:-20];D=nd.distance_transform_edt(~a)
    w=np.clip(10-D,0,1);sh=np.clip(1-(nd.shift(D,(3,0),order=1,mode='nearest')-9.5)/5,0,1)*.32;al=w+sh*(1-w);B=np.zeros((Z,Z,4),'f4');B[...,3]=al*255;B[...,:3]=(w/np.maximum(al,1e-4))[...,None]*255
    r=Image.fromarray(B.clip(0,255).astype('u1'),'RGBA');r.alpha_composite(o);return r
if __name__=='__main__':
    ids=sys.argv[1:] or [k for k in I if k!='aO'];S=Image.new('RGB',(6*300,(len(ids)+5)//6*300),'#c9a6d8');O={}
    for n,k in enumerate(ids):
        r=fin(cut(k));b=io.BytesIO();r.save(b,'WEBP',quality=82,alpha_quality=80,method=6);O[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();q=r.resize((290,290),Image.LANCZOS);S.paste(q,(n%6*300+5,n//6*300+5),q)
    S.save('/tmp/cuts.jpg',quality=90);print(sum(map(len,O.values())))
    if not sys.argv[1:]:json.dump(O,open('drawings.json','w'),separators=(',',':'))
