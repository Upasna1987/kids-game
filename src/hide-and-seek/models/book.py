# The whole sticker book: our own friends, squishy. Run: bv/bin/python book.py [hi] id id ...
import sys;sys.argv,AV=[sys.argv[0]],sys.argv[1:]
from stick import *
def shiny(c,rough=.22,met=.55):
    m=mat(c,rough,0,61);p=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Metallic'].default_value=met;p.inputs['Coat Weight'].default_value=.5;return m
GO='#ffc93c'
def paint(o,ctr,sc,stops,rough=.32): # rings or stripes of colour, measured on the front of the shape
    m=bpy.data.materials.new('r');m.use_nodes=True;n=m.node_tree.nodes;K=m.node_tree.links;p=[x for x in n if x.type=='BSDF_PRINCIPLED'][0]
    p.inputs['Roughness'].default_value=rough;p.inputs['Coat Weight'].default_value=.35;p.inputs['Coat Roughness'].default_value=.15;p.inputs['Subsurface Weight'].default_value=.18;p.inputs['Subsurface Radius'].default_value=(.12,.06,.05)
    t=n.new('ShaderNodeTexCoord');a=n.new('ShaderNodeVectorMath');a.operation='SUBTRACT';a.inputs[1].default_value=(ctr[0],0,ctr[1]);b=n.new('ShaderNodeVectorMath');b.operation='MULTIPLY';b.inputs[1].default_value=(1/sc[0] if sc[0] else 0,0,1/sc[1]);l=n.new('ShaderNodeVectorMath');l.operation='LENGTH';r=n.new('ShaderNodeValToRGB');r.color_ramp.interpolation='LINEAR'
    e=r.color_ramp.elements;pos=[]
    for i,(q,c) in enumerate(stops):
        if i:pos.append((q-.012,stops[i-1][1]))
        pos.append((q,c))
    while len(e)<len(pos):e.new(.5)
    for x,(q,c) in zip(sorted(e,key=lambda x:x.position),pos):x.position=max(0,min(1,q));x.color=lin(c)
    K.new(t.outputs['Object'],a.inputs[0]);K.new(a.outputs[0],b.inputs[0]);K.new(b.outputs[0],l.inputs[0]);K.new(l.outputs['Value'],r.inputs[0]);K.new(r.outputs[0],p.inputs['Base Color']);o.data.materials.clear();o.data.materials.append(m);return o
def group(f,s=1,d=(0,0,0),tilt=0):
    old=set(bpy.data.objects);r=f();new=[o for o in bpy.data.objects if o not in old];e=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(e)
    for o in new:
        if not o.parent:o.parent=e
    e.scale=(s,s,s);e.location=d;e.rotation_euler=(0,tilt,0);return r
def ears(c,inn,x=.5,z=1.62,h=.32,w=.19,t=.35,y=.02):
    return [((q*x,y,z),(w,.14,h),(0,q*t,0)) for q in(-1,1)]
def inner(c,x=.5,z=1.62,h=.32,w=.19,t=.35,y=.02):
    for q in(-1,1):ball((q*x,y-.11,z),(w*.5,.05,h*.56),gl(c),(0,q*t,0))
def disc(l,r,c='#ffe3b3',h='#a5532a',d=.1): # a sewing button
    cyl(l,r,d,gl(c),.03,(pi/2,0,0));tor((l[0],l[1]-d*.5,l[2]),r*.76,r*.09,gl('#eec07c'),(pi/2,0,0))
    for a in(-1,1):
        for b in(-1,1):ball((l[0]+a*r*.27,l[1]-d*.5,l[2]+b*r*.27),(r*.12,.02,r*.12),mat(h))
def flower(l,s,c,m='#ffc93c',n=5):
    for k in range(n):b=k*2*pi/n+pi/2;ball((l[0]+cos(b)*s*.62,l[1],l[2]+sin(b)*s*.62),(s*.46,s*.3,s*.46),gl(c))
    ball((l[0],l[1]-s*.22,l[2]),(s*.34,s*.26,s*.34),gl(m))
# ---- friends. Each gives back: top of the head, half width there, height of the neck, half width of the body
def B(top=1,c='#f0503f',d='#b8322a',lash=False,g=0):
    o=blob([((0,0,.88),(.86,.68,.8))]+ears(0,0,.5,1.62),c,.035,7)
    if g:o.data.materials.clear();o.data.materials.append(shiny(c,.25,.35))
    inner('#ffc6cf' if not g else '#fff0c4');Face((0,0,.88),(.86,.68,.8)).draw(.34,.16,.165,'smile',lash);disc((0,-.66,.42),.23)
    for q in(-1,1):blob([((q*.34,-.3,.08),(.22,.28,.15))],d,.03,4)
    if top:disc((0,-.22,1.74),.2)
    return (0,-.05,1.64),.42,.55,.86
def S(top=1,lash=False):
    o=blob([((0,0,.45),(.6,.52,.45)),((0,0,.9),(.58,.5,.5)),((0,0,1.35),(.68,.56,.52))]+ears(0,0,.42,1.84,.27,.18,.25),'#ff9130',.035,7);paint(o,(0,-.45),(0,2),[(0,'#ff9130'),(.15,'#fff1dc'),(.235,'#ff9130'),(.32,'#fff1dc'),(.405,'#ff9130')]);inner('#ffd9c0',.42,1.84,.27,.18,.25)
    blob([((.62,.15,.25),(.28,.22,.22)),((.88,.12,.4),(.22,.2,.24)),((.95,.12,.66),(.17,.17,.2))],'#e8651f',.03,6);f=Face((0,0,1.35),(.68,.56,.52));f.draw(.29,.03,.155,'smile',lash)
    for q in(-1,1):
        blob([((q*.27,-.36,.08),(.2,.24,.14))],'#e8651f',.03,4)
        for k in(0,1):tube([(q*.6,-.3,1.22-.1*k),(q*.86,-.36,1.25-.17*k)],.016,mat('#a5532a'))
    if top:
        for x,z,c in((-.27,1.83,'#fff1dc'),(.27,1.83,'#fff1dc'),(0,1.93,'#ff7a1a')):ball((x,-.2,z),.17,gl(c))
    return (0,0,1.83),.34,.88,.62
def M(top=1,lash=False):
    a,b='#17a3a3','#7ce0d3';o=blob([((0,0,1.12),(.78,.62,.68)),((0,.05,.55),(.62,.5,.5))]+ears(0,0,.55,1.7,.3,.2,.45),a,.035,7);paint(o,(0,-.09),(.74,.62),[(0,'#dcfbf4'),(.8,a)]);inner('#ffc1dc',.55,1.7,.3,.2,.45)
    for i in range(11):
        t=i/10*pi;x=-cos(t);y=.32-.5*sin(t)
        if 3<i<7:e=.12+.08*(i%2);k=gl(b if i%2 else a);tube([(x*.5,y,.75),(x*.55,y-.12,.45),(x*.62,y-.12,e)],.13,k);ball((x*.62,y-.12,e),(.145,.145,.13),k);continue
        e=.1+.13*(i%2);k=gl(b if i%2 else a);tube([(x*.38,-.1+.1*abs(x),1.72),(x*.86,y*.7,1.4),(x*.98,y,.8),(x*1.0,y-.04,e)],.135,k);ball((x*1.0,y-.04,e),(.15,.15,.13),k)
    for q in(-1,1):tube([(0,-.2,1.78),(q*.3,-.42,1.68),(q*.52,-.42,1.5)],.1,gl(b))
    Face((0,0,1.12),(.78,.62,.68)).draw(.29,.0,.155,'smile',lash)
    if top:ball((0,-.12,1.82),(.34,.3,.1),gl('#0f7f86'));ball((0,-.14,1.93),(.13,.13,.11),gl('#ff86ba'))
    return (0,0,1.75),.42,.6,.95
def Z(top=1,c='#a06be0',lash=True,cr=0):
    o=blob([((0,0,1.15),(.8,.62,.66)),((0,.02,.5),(.62,.52,.48))]+ears(0,0,.52,1.74,.33,.2,.4),c,.035,7);inner('#ffc6e6',.52,1.74,.33,.2,.4)
    if cr:
        m=gl(c,.08);m=m.copy();p=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Transmission Weight'].default_value=.35;p.inputs['Thin Film Thickness'].default_value=420;p.inputs['Metallic'].default_value=.25;o.data.materials.clear();o.data.materials.append(m)
    Face((0,0,1.15),(.8,.62,.66)).draw(.33,.02,.165,'smile',lash);tube([(.5,.2,.3),(.95,.2,.25),(1.08,.18,.6),(.98,.18,.8)],.11,gl(c));y=-.52
    tube([(0,y-.03,.68),(0,y-.05,.4),(0,y+.02,.12)],.035,gl(GO))
    for i in range(6):z=.62-.09*i;ball((0,y-.035+.02*max(0,i-3),z),(.12,.03,.024),gl('#ffffff'))
    tor((0,y-.07,.74),.06,.025,gl(GO),(pi/2,0,0))
    for q in(-1,1):blob([((q*.32,-.32,.08),(.21,.25,.14))],c,.03,4)
    if top:bow((-.4,-.32,1.72),.34,'#ffd45e',.35)
    return (0,0,1.75),.4,.6,.8
def L(top=1,lash=False):
    o=blob([((0,0,.9),(.76,.62,.72)),((0,0,1.25),(.6,.5,.42)),((0,0,.5),(.7,.56,.36))],'#ffc62e',.035,8);paint(o,(0,-.02),(.78,.95),[(0,'#fff0ae'),(.62,'#ffc62e')])
    p=[x for x in o.data.materials[0].node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Emission Color'].default_value=lin('#ffb400');p.inputs['Emission Strength'].default_value=.12
    cyl((0,0,.16),.6,.16,gl('#96602f'),.06);cyl((0,0,1.64),.44,.13,gl('#96602f'),.05,r2=.36);Face((0,0,1.0),(.78,.62,.76)).draw(.3,.08,.165,'open',lash)
    for q in(-1,1):blob([((q*.28,-.15,.04),(.18,.24,.12))],'#7c4c24',.03,4)
    blob([((0,-.6,.48),(.12,.07,.12)),((0,-.61,.6),(.07,.06,.12)),((0,-.61,.7),(.035,.04,.08))],'#ff8a2a',.015,3)
    for q in(-1,1):blob([((q*.76,-.12,.72),(.13,.13,.17),(0,-q*.5,0))],'#ffc62e',.03,4)
    if top:sunny((0,0,1.95),.2)
    else:pass
    return (0,0,1.7),.38,.5,.76
def sunny(l,r):
    ball(l,r,gl('#ffdd4a'))
    for i in range(10):a=i*pi/5;tube([(l[0]+cos(a)*r*1.25,l[1],l[2]+sin(a)*r*1.25),(l[0]+cos(a)*r*1.65,l[1],l[2]+sin(a)*r*1.65)],r*.18,gl('#ff9f1c'))
def T(top=1,lash=False):
    g='#6fbf73';o=blob([((0,0,.72),(.88,.66,.66)),((-.5,0,.4),(.42,.5,.32)),((.5,0,.4),(.42,.5,.32)),((0,0,1.15),(.55,.5,.4))],g,.035,8);feet('#b98a63',.32,.07,-.3)
    for i in range(7):a=pi+i*pi/6;blob([((cos(a)*.78,sin(a)*.5+.02,.3+.02*(i%2)),(.2,.17,.2))],'#4a9c56',.03,4)
    Face((0,0,.86),(.9,.68,.72)).draw(.33,.0,.17,'open',lash)
    if top:
        flower((0,-.32,1.55),.24,'#ffffff')
        for q in(-1,1):ball((q*.4,-.26,1.5),(.2,.08,.09),gl('#3f8f4c'),(0,q*.3,0))
    return (0,0,1.5),.4,.45,.9
def F(top=1,lash=False):
    blob([((0,0,.85),(.85,.6,.68)),((-.62,0,.75),.46),((.62,0,.75),.46),((-.42,0,1.3),.44),((.38,0,1.36),.5),((0,0,.45),(.6,.5,.35))],'#bfe3fa',.04,8);Face((0,0,.9),(1.0,.64,.8)).draw(.35,-.02,.17,'open',lash);feet('#8cc3e6',.32,.08,-.2)
    if top:bow((.42,-.42,1.68),.42,'#ff86b0',-.25)
    return (0,-.05,1.62),.46,.42,1.0
def N(top=1,lash=False):
    c='#4a63dd';o=blob([((0,0,.78),(.84,.66,.72)),((0,0,1.3),(.5,.42,.42)),((0,0,1.62),(.26,.24,.32)),((.05,0,1.95),(.11,.11,.22),(0,.25,0))],c,.03,8,.14);paint(o,(0,.1),(.66,.52),[(0,'#e6eaff'),(.8,c)],.16)
    Face((0,0,.88),(.84,.66,.76)).draw(.3,.0,.165,'smile',lash)
    for q in(-1,1):blob([((q*.32,-.3,.08),(.22,.26,.14))],'#3346b8',.03,4);blob([((q*.86,-.05,.62),(.15,.14,.2),(0,-q*.6,0))],c,.03,4)
    if top:
        for x,z,r in((-1.05,1.3,.13),(1.0,1.45,.17),(1.18,1.05,.09)):blob([((x,-.1,z),r),((x,-.1,z+r*.9),r*.5),((x,-.1,z+r*1.5),r*.2)],'#7fa0ff',.02,3,.12)
    return (0,0,1.55),.34,.46,.86
def P(top=1,lash=True):
    c='#ff74ae';o=blob([((0,0,.85),(.76,.62,.78))],c,.035,6);paint(o,(0,-.62),(.62,.62),[(0,'#ffe0ec'),(.8,c)])
    for q in(-1,1):blob([((q*.8,.05,.8),(.34,.12,.24),(0,q*.75,0)),((q*.98,.05,.6),(.2,.09,.13),(0,q*.8,0))],'#d94a88',.03,5);tube([(q*.22,-.12,.12),(q*.22,-.2,-.08),(q*.24,-.42,-.1)],.06,gl('#ffb02e'));tube([(q*.22,-.2,-.09),(q*.36,-.38,-.1)],.05,gl('#ffb02e'))
    f=Face((0,0,.95),(.76,.62,.74));f.draw(.33,.12,.17,'none',lash)
    x,y,h=f.at(0,-.08);blob([((0,y-.06,h),(.15,.16,.09)),((0,y-.02,h-.07),(.09,.1,.06))],'#ffb02e',.02,3)
    if top:
        for r,h in((-.5,.2),(0,.28),(.5,.2)):blob([((r*.3,0,1.68+h*.4),(.09,.08,h),(0,r,0))],'#d94a88',.025,3)
    return (0,0,1.58),.38,.5,.78
def C(top=1,lash=False):
    g='#b9afa3';blob([((0,.02,.42),(.8,.6,.4)),((0,0,1.12),(.74,.6,.64)),((.52,.05,1.55),(.2,.2,.18)),((-.5,.05,1.58),(.24,.22,.2))],g,.035,7,.5)
    tor((0,-.02,.64),.55,.13,gl('#1fa9d0'));blob([((.3,-.62,.42),(.14,.08,.28),(0,-.25,0))],'#1789ab',.025,4);Face((0,0,1.12),(.74,.6,.64)).draw(.31,.03,.165,'smile',lash)
    for x,z,r in((-.55,.35,.07),(.62,.28,.06),(-.28,.22,.05)):ball((x,-.5+.25*abs(x),z),(r,.03,r*.8),mat('#8f857a'))
    for q in(-1,1):blob([((q*.36,-.32,.07),(.22,.26,.13))],'#8f857a',.03,4)
    if top:gem((0,-.18,1.82),.2,'#35b8e0')
    return (0,0,1.7),.42,.66,.8
def gem(l,s,c):
    cyl((l[0],l[1],l[2]-s*.45),0.01,s*1.0,gl(c,.1),.0,r2=s*.72,v=8);cyl((l[0],l[1],l[2]+s*.24),s*.72,s*.38,gl(c,.1),.0,r2=s*.4,v=8)
def D(top=1,lash=False):
    pk,gr,pu='#ff9ac6','#86d65c','#a26ae0';o=blob([((0,0,.72),(.96,.62,.72)),((0,0,1.15),(.66,.52,.45)),((-.62,0,.3),(.36,.45,.28)),((.62,0,.3),(.36,.45,.28))],pk,.035,8);paint(o,(0,-.72),(1.8,2.6),[(0,pu),(.36,gr),(.47,pk)])
    for q in(-1,1):ball((q*.68,.05,1.5),(.27,.17,.27),gl('#ff9ac6'));ball((q*.68,-.09,1.5),(.15,.08,.15),gl('#d8447c'))
    f=Face((0,0,.95),(.92,.62,.8))
    for q in(-1,1):
        x,y,h=f.at(q*.38,.1);ball((x,y+.05,h),(.29,.07,.28),mat('#fffaf0',.3,0,60,.35),(0,0,q*.35))
    f=Face((0,-.05,.95),(.92,.62,.8));f.draw(.36,.1,.17,'none');f=Face((0,0,.95),(.92,.62,.8));ink=gl('#3a2a5c',.2)
    for q in(-1,1):
        x,y,h=f.at(q*.38,.1);n=[(x+cos(a*pi/3+.5*q)*.31,y-.1+.1*abs(cos(a*pi/3+.5*q))*(1 if q*cos(a*pi/3+.5*q)>0 else 0),h+sin(a*pi/3+.5*q)*.3) for a in range(7)]
        for a in range(6):tube([n[a],n[a+1]],.05,ink);ball(n[a],.052,ink)
        tube([(q*.66,y-.05,h+.03),(q*.86,-.1,h+.08)],.045,ink)
    x,y,h=f.at(0,.12);tube([(-.12,y-.1,h),(0,y-.13,h+.05),(.12,y-.1,h)],.05,ink)
    x,y,h=f.at(0,-.34);ball((0,y-.0,h),(.26,.09,.19),mat('#7d1f3d',.4));ball((0,y-.065,h-.08),(.15,.035,.08),mat('#ff7a95',.4))
    for q in(-1,1):blob([((q*.4,-.3,.05),(.22,.26,.13))],'#d8447c',.03,4)
    if top:
        for x,c,r in((-.24,'#ff9ac6',-.3),(0,'#86d65c',0),(.24,'#a26ae0',.3)):crayon((x,-.15,1.66),.09,.34,c,r)
    return (0,0,1.58),.42,.45,.95
def crayon(l,r,h,c,rot=0):
    def at(d):return (l[0]+sin(rot)*d,l[1],l[2]+cos(rot)*d)
    cyl(at(0),r,h,gl(c),.015,(0,rot,0));cyl(at(h*.5+r*.55),r*.95,r*1.1,gl('#ffe3b3'),.01,(0,rot,0),r2=r*.4);cyl(at(h*.5+r*1.45),r*.42,r*.8,gl(c),.01,(0,rot,0),r2=.01)
    tor(at(-h*.28),r*1.0,r*.12,gl('#ffffff'),(0,rot,0));tor(at(h*.28),r*1.0,r*.12,gl('#ffffff'),(0,rot,0))
FR=dict(B=B,S=S,M=M,Z=Z,L=L,T=T,F=F,N=N,P=P,C=C,D=D)
# ---- royal things
def crown(l,w,c=GO,j='#ff5c9d',h=1.0,tilt=0):
    m=shiny(c);x,y,z=l;tor((x,y,z),w,w*.15,m)
    for i in range(16):a=i*pi/8;ball((x+cos(a)*w,y+sin(a)*w,z+w*.16),w*.1,mat('#ffffff',.2))
    n=7
    for i in range(n):
        a=-pi/2+i*2*pi/n;px,py=x+cos(a)*w,y+sin(a)*w
        cyl((px,py,z+w*.55*h),w*.36,w*.95*h,m,0,(sin(a)*-.12,cos(a)*.12,0),r2=w*.05,v=24);ball((px+cos(a)*w*.06,py+sin(a)*w*.06,z+w*1.1*h),w*.15,mat('#ffffff' if i%2 else j,.15))
    ball((x,y-w*1.05,z+w*.36),(w*.17,w*.1,w*.2),gl(j,.1))
def tiara(l,w,c=GO,j='#ff5c9d'):
    x,y,z=l;m=shiny(c);tube([(x+cos(a)*w,y-sin(a)*w*.7,z-.05) for a in [i*pi/10 for i in range(11)]],w*.1,m)
    for i,a in enumerate([pi/2,pi/2-.55,pi/2+.55,pi/2-1.05,pi/2+1.05]):
        s=(.55,.38,.38,.24,.24)[i]*w;px,py=x+cos(a)*w,y-sin(a)*w*.7;tube([(px-s*.5,py,z),(px-s*.35,py,z+s),(px,py,z+s*1.75),(px+s*.35,py,z+s),(px+s*.5,py,z)],w*.07,m);ball((px,py-.02,z+s*.75),(s*.34,s*.22,s*.42),gl(j if i==0 else '#ffffff',.1));ball((px,py,z+s*1.8),w*.09,mat('#ffffff',.2))
def cape(bw,neck,c,trim='#ffffff',gemc=GO):
    w=bw*1.06;blob([((0,.42,neck+.1),(w*.8,.14,.3)),((0,.45,neck-.12),(w*1.12,.15,.36)),((0,.42,.55),(w*1.25,.15,.42)),((-w*.62,.42,.22),(w*.66,.15,.3)),((w*.62,.42,.22),(w*.66,.15,.3)),((0,.42,.2),(w*.7,.15,.3))],c,.035,6)
    for i in range(13):
        t=i/12*2-1;ball((t*w*1.28,.34,.0+.05*(1-t*t)+.12*t*t*abs(t)),(.12,.12,.11),gl(trim))
def clasp(bw,neck,yb,c):
    pts=[(q*bw*.86,-yb*.42,neck+.22) for q in(-1,1)];tube([pts[0],(-bw*.45,-yb*.98,neck+.0),(0,-yb*1.1,neck-.06),(bw*.45,-yb*.98,neck+.0),pts[1]],.045,shiny(GO));ball((0,-yb*1.08-.05,neck-.06),(.11,.06,.13),gl(c,.1))
def skirt(a,b,r=1.0,h=.78,sash=True):
    for i in range(3): # soft tiers
        z=h*(.18+.3*i);R=r*(1-.2*i);cyl((0,0,z),R,h*.42,gl(a if i%2==0 else b),.05,r2=R*.72)
        n=18-2*i
        for k in range(n):q=k*2*pi/n;ball((cos(q)*R*.99,sin(q)*R*.99,z-h*.19),(r*.17*(1-.12*i),r*.17*(1-.12*i),r*.1),gl('#ffffff' if i==0 else (b if i%2==0 else a)))
    if sash:tor((0,0,h*1.0),r*.66,.08,gl(b));bow((0,-r*.78,h*1.0),.27,b)
def wand(l,c,h=.95,rot=.18,stick='#ffffff'):
    x,y,z=l;tx,tz=x+sin(rot)*h,z+cos(rot)*h;tube([l,(tx,y,tz)],.04,gl(stick));o=star((tx,y-.02,tz+.08),.27,.14,c,-rot);ball((tx,y-.12,tz+.08),(.07,.04,.07),mat('#ffffff',.2))
def shield(l,s):
    def out(k):return [(-k,k*.9),(0,k*1.05),(k,k*.9),(k*.96,0),(k*.62,-k*.7),(0,-k*1.2),(-k*.62,-k*.7),(-k*.96,0)]
    poly(out(s),l,.14,shiny(GO),.05);poly(out(s*.82),(l[0],l[1]-.06,l[2]),.12,gl('#35b8e0'),.04);star((l[0],l[1]-.15,l[2]),s*.5,.08,'#ffd45e')
def princess(k,a,b,tc=GO,j='#ff5c9d',w=None,cr=0,**kw):
    skirt(a,b,.92,.62);s=1.0;r=group(lambda:FR[k](top=0,lash=True,**kw),s,(0,.1,.36));t,tw=r[0],r[1]
    (crown if cr else tiara)((t[0],t[1]*s+.1-(0 if cr else .06),t[2]*s+.36+(.02 if cr else -.03)),tw*(.72 if cr else .95),tc,j)
    if w:blob([((.96,-.45,.8),(.15,.15,.15))],b,.03,3);wand((.98,-.55,.62),w,.85)
def royal(k,cp,j='#ff5c9d',cc=GO,after=None,**kw):
    t,tw,nk,bw=FR[k](top=0,**kw);cape(bw,nk,cp);crown((t[0],t[1],t[2]+.03),tw*.78,cc,j)
    if after:after()
    else:pass
    return t,tw,nk,bw
# ---- things
def castle(a='#ffb3d1',b='#ffe0ec',c='#a878e0',d='#8a5fd0'):
    for q in(-1,1):
        cyl((q*.86,0,.62),.3,1.25,gl(a),.05);cyl((q*.86,0,1.62),.42,.75,gl(c),.05,r2=.03);tor((q*.86,0,1.24),.32,.06,gl('#ffffff'));ball((q*.86,0,2.03),.075,shiny(GO));blob([((q*.86,-.3,.78),(.09,.05,.12)),((q*.86,-.3,.86),(.09,.05,.09))],'#fff0a8',.02,2)
    box((0,0,.45),(1.35,.6,.9),gl(b),.08)
    for i in range(5):ball((-.48+i*.24,-.25,.94),(.11,.11,.1),gl('#ffffff'))
    cyl((0,.1,1.2),.36,1.2,gl(a),.05);tor((0,.1,1.78),.38,.065,gl('#ffffff'));cyl((0,.1,2.2),.5,.88,gl(c),.05,r2=.03);tube([(0,.1,2.6),(0,.1,2.95)],.025,gl('#ffffff'));poly([(0,.12),(.3,0),(0,-.12)],(.02,.1,2.82),.04,gl('#ff5c9d'),.02)
    blob([((0,-.31,.3),(.24,.06,.3)),((0,-.31,.12),(.24,.06,.16))],d,.02,2);ball((.12,-.38,.28),.035,shiny(GO));disc((0,-.28,1.46),.18)
    f=Face((0,0,.7),(1.2,.34,.6))
    for q in(-1,1):
        ball((q*.43,-.31,.6),(.1,.04,.12),mat('#241a3a',.12));ball((q*.43-.03,-.355,.65),(.04,.012,.045),mat('#ffffff',.3,0,60,1.2));ball((q*.58,-.31,.44),(.08,.02,.05),mat('#ff8fa8',.6))
    for x in(-.95,-.62,.62,.95):flower((x,-.42,.08),.13,'#ffffff' if abs(x)>.7 else '#ffd45e','#ff86ba')
def bigcrown():
    crown((0,0,.82),.88,GO,'#ff5c9d',.8);cyl((0,0,.48),.9,.8,shiny(GO,.3,.3),.1);tor((0,0,.12),.88,.09,mat('#ffffff',.3))
    f=Face((0,0,.5),(.95,.95,1.4));f.draw(.32,.0,.17,'smile',True)
def bigwand():
    group(lambda:(tube([(0,0,-.35),(0,0,1.0)],.09,gl('#a878e0')),[tor((0,0,z),.1,.035,gl('#ffffff'),(0,.5,0)) for z in(-.15,.1,.35,.6)],ball((0,0,-.38),.13,shiny(GO)),star((0,0,1.55),.8,.42,'#ffd45e'),bow((0,-.16,.86),.42,'#ff86ba')),1,(-.1,0,.1),.25)
    group(lambda:Face((0,-.0,1.5),(1.4,.3,1.4)).draw(.2,.02,.12,'smile'),1,(-.1,.02,.1),.25)
    for x,z,c in((-1.1,1.0,'#ff9dbd'),(1.15,.9,'#9fd0ff')):star((x,-.1,z),.16,.1,c)
def heartgem():
    heart((0,0,1.0),1.0,'#ff5c9d')
    Face((0,0,1.05),(1.0,.44,.9)).draw(.32,.05,.16,'smile',True);bow((-.5,-.3,1.75),.36,'#ffffff',.3)
    for x,z,s,c in((1.15,.45,.17,'#ffb3cf'),(-1.1,.4,.13,'#c9b1ff')):heart((x,-.1,z),s,c)
def ringof(n,r,f,z=.95):
    for i in range(n):a=i*2*pi/n+pi/2;f(i,cos(a)*r,z+sin(a)*r,a)
def pw(k,back,s=1.0,z=.0,**kw):back();group(lambda:FR[k](**kw),s,(0,-.35,z))
def sunB():
    cyl((0,.45,.95),1.0,.2,gl('#ffe58a'),.09,(pi/2,0,0));ringof(12,1.18,lambda i,x,zz,a:cyl((x,.45,zz),.2,.42,gl('#ffb02e' if i%2 else '#ffd45e'),.03,(0,pi/2-a,0),r2=.03))
def petB():
    ringof(8,.85,lambda i,x,zz,a:ball((x,.45,zz),(.52,.17,.38),gl('#ff9dc4' if i%2 else '#ffd0e2'),(0,-a,0)));ball((0,.42,.95),(.85,.2,.85),gl('#ffe58a'))
def snowB():
    m=gl('#6fb4e6')
    for i in range(6):
        a=i*pi/3+pi/2;f=lambda r,o=0:(cos(a+o)*r,.45,.95+sin(a+o)*r);tube([f(0),f(1.3)],.1,m);ball(f(1.32),.14,m)
        for o in(-1,1):tube([f(.95),f(1.25,o*.28)],.07,m);ball(f(1.25,o*.28),.09,m)
    ball((0,.5,.95),(.9,.12,.9),gl('#e4f5ff'))
def snowF():
    for x,z,r in((-1.2,.12,.18),(1.2,.14,.2),(.95,.02,.14)):ball((x,-.5,z),r,mat('#ffffff',.6))
def splB():
    c='#7fd0f5';blob([((0,.3,.2),(1.1,.45,.3))]+[((x,.42,z*.5+.1),(.17,.16,z*.62),(0,x*.35,0)) for x,z in((-1.05,1.1),(-.62,1.7),(.62,1.75),(1.05,1.05),(0,1.9))],c,.035,8,.1)
    for x,z,r in((-1.25,1.3,.12),(-.75,2.05,.13),(.75,2.1,.11),(1.25,1.25,.13),(0,2.3,.12)):ball((x,.3,z),r,gl('#c4ecff',.1))
    blob([((x,-.75+.1*abs(x),.05),(.3,.2,.16)) for x in(-.8,-.4,0,.4,.8)],c,.03,6,.1)
def winB():
    m=gl('#8fe0cc')
    for l,sg in(((0,.4,1.25),1),((0,.45,.5),-1)):
        p=[];
        for i in range(26):t=i/25;a=t*4.2*pi*.55+.2;r=1.35-t*.35;p.append((sg*cos(a)*r,l[1],l[2]-.25*sg+sin(a)*r*.62))
        tube(p,.09,m);ball(p[0],.1,m);ball(p[-1],.1,m)
    for x,z,s in((-1.15,.1,.22),(1.12,1.75,.2)):blob([((x,.2,z),s),((x+s,.2,z-.03),s*.75),((x-s,.2,z-.03),s*.7)],'#ffffff',.025,4)
def cryB():
    for x,h,r,c in((0,2.35,-.0,'#8fdcf5'),(-.5,2.0,-.2,'#c9b1ff'),(.5,2.05,.2,'#ff9dc4'),(-.92,1.5,-.42,'#ffd45e'),(.92,1.5,.42,'#7fd9b0')):
        m=gl(c,.1);b=(x*.7,.5,0);d=lambda q:(b[0]+sin(r)*q,.5+.05*abs(x),cos(r)*q);cyl(d(h*.4),.24,h*.8,m,.0,(0,r,0),v=6,r2=.29);cyl(d(h*.8+.16),.29,.32,m,.0,(0,r,0),v=6,r2=.02)
def craB():
    for i,c in enumerate(['#f0604d','#ff9f3c','#ffd45e','#7fce6a','#4fa8ea','#a26ae0','#ff86ba']):r=(i-3)*.36;crayon((sin(r)*1.05,.5,.75+cos(r)*.8),.16,.95,c,r)
def rainbow(z=.35):
    for i,c in enumerate(['#f0604d','#ff9f3c','#ffd45e','#7fce6a','#4fa8ea','#a26ae0']):r=1.42-i*.13;tube([(cos(a)*r,.5,z+sin(a)*r) for a in [k*pi/16 for k in range(17)]],.075,gl(c))
    for q in(-1,1):blob([((q*1.1,.3,z-.12),(.3,.25,.22)),((q*1.36,.3,z-.16),(.22,.2,.17)),((q*.84,.3,z-.16),(.22,.2,.17))],'#ffffff',.03,4)
def moonq():
    pts=[];o=[];n=40
    for i in range(n+1):a=pi*.32+i*(2*pi-pi*.64)/n;pts.append((cos(a)*1.4,sin(a)*1.4))
    for i in range(n+1):a=2*pi-pi*.42-i*(2*pi-pi*.84)/n;pts.append((.62+cos(a)*1.12,sin(a)*1.12+.0))
    poly(pts,(-.2,.5,1.05),.3,gl('#ffe58a'),.09);star((1.05,.3,2.1),.24,.12,'#ffd45e',.2);star((1.3,.3,1.55),.15,.1,'#ffffff')
    group(lambda:princess('M','#7a5ccc','#ffd45e',GO,'#9fd0ff',None,1),.92,(.1,-.3,-.05))
S3={}
for k in FR:S3['f'+k]=FR[k]
S3.update(rB=lambda:royal('B','#a878e0'),rM=lambda:royal('M','#ff74ae',cc='#ffb3cf',j='#a878e0'),rN=lambda:royal('N','#f0503f'),
 rC=lambda:(royal('C','#5a86ea',cc='#cfd8e6',j='#35b8e0'),shield((.86,-.62,.48),.38)),
 rL=lambda:princess('L','#ff9dc4','#ff6fa8','#ff9dc4','#ffffff','#ffd45e'),rF=lambda:princess('F','#c9b1ff','#9a74e6',GO,'#9a74e6','#ff9dc4'),rP=lambda:princess('P','#ffe08a','#ffb347',GO,'#4fc3e0'),
 rZ=lambda:princess('Z','#8fe5d6','#34b8b0','#cfe9ff','#34b8b0','#ffd45e',1),rD=lambda:princess('D','#ffe08a','#ff74ae',GO,'#ff5c9d','#86d65c'),
 gC=castle,gK=bigcrown,gW=bigwand,gG=heartgem,pL=lambda:pw('L',sunB),pT=lambda:pw('T',petB),pF=lambda:(pw('F',snowB),snowF()),pN=lambda:pw('N',splB,top=0),pP=lambda:pw('P',winB),pC=lambda:pw('C',cryB),pD=lambda:pw('D',craB,top=0),
 xC=lambda:(rainbow(),group(lambda:castle('#8fdcf5','#dff6ff','#ff86ba','#e05a94'),.78,(0,-.2,0))),
 xB=lambda:royal('B','#ffffff',j='#ff5c9d',c='#ffc83a',d='#d99a1c',g=1),
 xZ=lambda:princess('Z','#ffffff','#a9e0fa','#dff3ff','#7fc8f5','#ffffff',1,c='#bfe6ff',cr_=0) if 0 else princess('Z','#ffffff','#a9e0fa','#dff3ff','#7fc8f5','#c4ecff',1,c='#a8dcff'),xM=moonq)
S3.update(uU=unicorn,uD=dragon,uC=cupcake,uT=teacup)
if __name__=='__main__':
    hi='hi' in AV
    for n in ([a for a in AV if a in S3] or S3):
        R=560 if hi else 260;s=reset(R,R,48 if hi else 20,True);import lib;lib.M.clear();S3[n]();bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.75
        e=math.radians(9);t=Vector((0,0,1.15));cam(t+Vector((0,-cos(e),sin(e)))*12,t,50,3.7)
        area((-3.2,-4.5,5),(0,0,1),2.6,330,'#fff6ea');area((4,-3,2),(0,0,1),3,70,'#ffe3f2');area((0,3,4),(0,0,1.2),2,160);shot('/root/w/r3/s_%s.png'%n)
