import sys;sys.path.insert(0,'/root/w/r3')
from lib import *
pi=math.pi;cos=math.cos;sin=math.sin
def gl(c,rough=.32,sss=.0):
    m=mat(c,rough);p=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Coat Weight'].default_value=.35;p.inputs['Coat Roughness'].default_value=.15;p.inputs['Subsurface Weight'].default_value=.18;p.inputs['Subsurface Radius'].default_value=(.12,.06,.05);return m
def blob(parts,c,vox=.035,sm=14,rough=.32): # soft shapes melted into one
    os=[]
    for p in parts:
        l,s=p[0],p[1];r=p[2] if len(p)>2 else (0,0,0);bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,location=l,rotation=r);o=bpy.context.object;o.scale=(s,s,s) if isinstance(s,(int,float)) else s;os.append(o)
    for o in os:o.select_set(True)
    bpy.context.view_layer.objects.active=os[0];bpy.ops.object.join();o=bpy.context.object;bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox;r.use_smooth_shade=True;q=o.modifiers.new('q','SMOOTH');q.iterations=sm;q.factor=.6;o.data.materials.append(gl(c,rough));return o
class Face:
    def __init__(s,c,r):s.c=c;s.r=r
    def y(s,x,z):
        k=1-(x/s.r[0])**2-(z/s.r[2])**2;return s.c[1]-s.r[1]*math.sqrt(max(.02,k))
    def at(s,x,z,d=0):return (s.c[0]+x,s.y(x,z)-d,s.c[2]+z)
    def draw(s,w=.36,z=-.05,e=.17,mouth='smile',lash=False,bl='#ff8fa8'):
        ink=mat('#241a3a',.12)
        for q in(-1,1):
            x,y,h=s.at(q*w,z);n=math.atan2(q*w*(s.r[1]/s.r[0])**2,max(.1,s.c[1]-y));R=(0,0,n)
            ball((x,y+.02,h),(e*.86,.07,e*1.12),ink,R);ball((x-.045,y-.055,h+e*.42),(e*.36,.022,e*.4),mat('#ffffff',.3,0,60,1.2));ball((x+.055,y-.058,h-e*.42),(e*.17,.018,e*.17),mat('#ffffff',.3,0,60,1.0))
            if lash:
                for k in(0,1):tube([(x+q*e*.62,y-.02,h+e*(.55+.3*k)),(x+q*e*(1.05-.1*k),y-.04,h+e*(.78+.42*k))],.02,ink)
            x,y,h=s.at(q*(w+e*1.25),z-e*1.15);n=math.atan2(q*(w+e*1.2)*(s.r[1]/s.r[0])**2,max(.1,s.c[1]-y));ball((x,y+.0,h),(e*.72,.03,e*.44),mat(bl,.6),(0,0,n))
        def P(x,zz,d=.025):return s.at(x,z-e*.75+zz,d)
        if mouth=='none':return
        if mouth=='smile':
            tube([P(-.12,.02),P(-.09,-.045),P(-.03,-.045),P(0,.01)],.02,ink);tube([P(0,.01),P(.03,-.045),P(.09,-.045),P(.12,.02)],.02,ink)
        else:
            x,y,h=P(0,-.05,0);ball((x,y,h),(.12,.04,.1),mat('#7d1f3d',.4));ball((x,y-.025,h-.045),(.07,.03,.045),mat('#ff7a95',.4))
def bow(l,s,c,rot=0):
    for q in(-1,1):blob([((l[0]+q*s*.55*cos(rot),l[1],l[2]+q*s*.55*sin(rot)),(s*.55,s*.26,s*.42),(0,-rot,0))],c,.02,4)
    ball((l[0],l[1]-s*.12,l[2]),(s*.22,s*.2,s*.24),gl(c))
def star(l,R,d,c,rot=0):
    p=[(cos(i*pi/5+pi/2+rot)*(R if i%2==0 else R*.52),sin(i*pi/5+pi/2+rot)*(R if i%2==0 else R*.52)) for i in range(10)];o=poly(p,l,d,gl(c),R*.18);return o
def heart(l,s,c):return blob([((l[0]-s*.42,l[1],l[2]+s*.3),(s*.52,s*.36,s*.5),(0,.5,0)),((l[0]+s*.42,l[1],l[2]+s*.3),(s*.52,s*.36,s*.5),(0,-.5,0)),((l[0]-s*.22,l[1],l[2]-s*.12),(s*.34,s*.32,s*.66),(0,-.62,0)),((l[0]+s*.22,l[1],l[2]-s*.12),(s*.34,s*.32,s*.66),(0,.62,0))],c,.02,6)
def feet(c,w=.32,z=.1,y=-.35):
    for q in(-1,1):blob([((q*w,y,z),(.2,.26,.15))],c,.03,4)
def fluff():
    blob([((0,0,.85),(.85,.6,.68)),((-.62,0,.75),.46),((.62,0,.75),.46),((-.42,0,1.3),.44),((.38,0,1.36),.5),((0,0,.45),(.6,.5,.35))],'#bfe3fa',.04,8);f=Face((0,0,.9),(1.0,.64,.8));f.draw(.35,-.02,.17,'open')
    feet('#8cc3e6',.32,.08,-.2);bow((.42,-.42,1.68),.42,'#ff86b0',-.25)
    for x,z in((-1.15,1.5),(1.2,.45)):heart((x,-.1,z),.17,'#ff9dbd')
def cupcake():
    n=22;R=lambda z:.56+.26*(z/.72)
    cyl((0,0,.36),.56,.72,gl('#ffd9a0'),.03,r2=.82)
    for i in range(n):
        a=i*2*pi/n;tube([(cos(a)*.57,sin(a)*.57,.03),(cos(a)*.83,sin(a)*.83,.72)],.075,gl('#ff9dbd' if i%2 else '#fff1dc'))
    fr='#fff0f4'
    for i in range(14):
        a=i*2*pi/14;ball((cos(a)*.7,sin(a)*.7,.82),(.27,.27,.2),gl(fr))
    ball((0,0,.85),(.8,.8,.25),gl(fr))
    c='#f0604d';blob([((0,0,1.32),(.7,.56,.58)),((-.44,.02,1.78),(.17,.13,.3),(0,-.35,0)),((.44,.02,1.78),(.17,.13,.3),(0,.35,0))],c,.03,6)
    for q in(-1,1):ball((q*.45,-.1,1.78),(.08,.05,.16),gl('#ffc6cf'),(0,q*.35,0));blob([((q*.42,-.55,.98),(.15,.15,.12))],c,.025,4)
    Face((0,0,1.32),(.7,.56,.58)).draw(.29,-.02,.155,'smile')
    ball((0,-.02,2.0),.15,gl('#e2304f'));tube([(0,-.02,2.1),(.04,-.02,2.24),(.12,-.02,2.3)],.02,gl('#5d8a4a'))
    random.seed(5)
    for i in range(20):
        a=pi+random.random()*pi;tube([(cos(a)*.9,sin(a)*.9,.84),(cos(a+.07)*.92,sin(a+.07)*.92,.9)],.022,gl(['#6cc5d8','#ffd45e','#a98be0','#7fce8a'][i%4]))
def unicorn():
    w='#fff4fb';blob([((0,.1,.45),(.52,.45,.45)),((0,-.02,1.2),(.72,.6,.62)),((0,-.35,.98),(.44,.3,.32)),((-.5,.05,1.75),(.14,.1,.27),(0,-.4,0)),((.5,.05,1.75),(.14,.1,.27),(0,.4,0))],w,.03,8)
    for q in(-1,1):ball((q*.5,-.06,1.76),(.075,.05,.16),gl('#ffc1dc'),(0,q*.4,0));blob([((q*.26,-.35,.13),(.18,.22,.17))],w,.03,4);ball((q*.26,-.5,.1),(.16,.1,.1),gl('#c9b1ff'));ball((q*.13,-.655,.98),(.03,.02,.04),mat('#d98aa8'))
    for i in range(7):t=i/7;tor((0,-.18-.0*t,1.78+t*.5),.13*(1-t)+.015,.05*(1-t*.6),gl('#ffd45e' if i%2 else '#ffe9a8'))
    cs=['#ff9dbd','#ffd98a','#a5e3c0','#9fd0ff','#c9b1ff']
    for i,c in enumerate(cs):blob([((.32+i*.13,.12-.04*i,1.78-.2*i),(.24,.24,.24)),((.42+i*.12,.1,1.62-.22*i),(.2,.2,.2))],c,.03,4)
    for i,c in enumerate(cs[:3]):blob([((-.16+i*.15,-.32,1.72-.03*i),(.12,.16,.2),(0,.5,0))],c,.025,4)
    for i,c in enumerate(cs):blob([((-.55-.1*i,.35,.35+.13*i),(.2,.18,.2))],c,.03,4)
    Face((0,-.02,1.2),(.72,.6,.62)).draw(.38,.06,.15,'none' and 'smile',True);
    star((.98,-.3,.3),.18,.1,'#ffd45e',.2)
def dragon():
    g='#7fd1b0';blob([((0,.08,.5),(.56,.48,.52)),((0,0,1.25),(.74,.6,.6)),((.55,.3,.25),(.34,.24,.2),(0,-.3,0)),((.88,.3,.42),(.2,.16,.18))],g,.03,8)
    ball((0,-.32,.5),(.36,.14,.38),gl('#fff0c4'))
    for q in(-1,1):
        blob([((q*.36,.0,1.85),(.1,.1,.2),(0,q*.35,0))],'#ffd98a',.02,3);blob([((q*.3,-.32,.1),(.2,.26,.14))],g,.03,4)
        blob([((q*.8,.25,.95),(.32,.08,.2),(0,-q*.6,0)),((q*.95,.25,.8),(.2,.07,.13),(0,-q*.3,0))],'#ffb3cf',.025,3)
        blob([((q*.3,-.52,.62),(.13,.2,.12),(0,0,q*.5))],g,.025,3)
    for z,y in((1.86,.05),(1.7,.35)):blob([((0,y,z),(.09,.14,.16))],'#ff9dbd',.02,3)
    Face((0,0,1.25),(.74,.6,.6)).draw(.31,-.0,.17,'open');heart((0,-.72,.55),.27,'#f0604d')
def teacup():
    c='#a878e0';cyl((0,0,.05),.95,.08,gl('#fff1dc'),.035,r2=1.05)
    o=cyl((0,0,.45),.5,.74,gl('#8fd0f5'),.06,r2=.86);tor((0,0,.82),.84,.06,gl('#fff1dc'));tor((.93,0,.5),.23,.075,gl('#8fd0f5'),(pi/2,0,0))
    for i in range(7):
        a=pi+.35+i*.41;x,y=cos(a)*.74,sin(a)*.74;ball((x,y-.02,.46),(.09,.05,.09),gl('#fff'+'fff' if 0 else '#ffffff'));ball((x*1.03,y*1.03-.03,.46),(.04,.04,.04),gl('#ffd45e'))
    blob([((0,0,1.32),(.7,.56,.58)),((-.44,.02,1.78),(.18,.13,.3),(0,-.35,0)),((.44,.02,1.78),(.18,.13,.3),(0,.35,0))],c,.03,6)
    for q in(-1,1):ball((q*.45,-.1,1.78),(.085,.05,.16),gl('#ffc6e6'),(0,q*.35,0));blob([((q*.42,-.72,.9),(.15,.13,.13))],c,.025,4)
    Face((0,0,1.32),(.7,.56,.58)).draw(.29,-.02,.155,'smile',True);bow((-.42,-.36,1.86),.32,'#ffd45e',.3)
def tuffet():
    g='#7cc47f';blob([((0,0,.72),(.88,.66,.66)),((-.5,0,.4),(.42,.5,.32)),((.5,0,.4),(.42,.5,.32)),((0,0,1.15),(.55,.5,.4))],g,.035,8);feet('#b98a63',.32,.07,-.3)
    Face((0,0,.8),(.9,.68,.72)).draw(.33,-.05,.17,'open')
    cs=['#ff9dbd','#fff4d6','#ffd45e','#c9b1ff','#ff9dbd','#fff4d6','#ffc09a']
    for i in range(7):
        a=pi+.12+i*(pi-.24)/6;x,y=cos(a)*.62,sin(a)*.52;z=1.32-.0*abs(i-3)
        for k in range(5):b=k*2*pi/5;ball((x+cos(b)*.1,y-.04,z+sin(b)*.1),(.085,.06,.085),gl(cs[i]))
        ball((x,y-.09,z),.055,gl('#e89a3c' if cs[i]!='#ffd45e' else '#fff4d6'))
    # a strawberry to share
    blob([((.92,-.35,.34),(.27,.24,.26)),((.92,-.35,.16),(.15,.15,.18))],'#f0506a',.025,5)
    for k in range(5):b=k*2*pi/5;ball((.92+cos(b)*.12,-.37+sin(b)*.1,.6),(.11,.06,.035),gl('#5fae62'),(0,0,b))
    for x,z in((.82,.38),(.98,.44),(.92,.24),(1.06,.3),(.86,.14)):ball((x,-.6+abs(x-.92)*.35,z),(.018,.014,.028),gl('#ffe9a8'))
A=dict(fluff=fluff,cupcake=cupcake,unicorn=unicorn,dragon=dragon,teacup=teacup,tuffet=tuffet)
if __name__=='__main__':
    hi='hi' in sys.argv
    for n in ([a for a in sys.argv[1:] if a in A] or A):
        s=reset(520 if hi else 300,520 if hi else 300,96 if hi else 32,True);M.clear();A[n]();bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.75
        e=math.radians(9);t=Vector((0,0,1.08));cam(t+Vector((0,-cos(e),sin(e)))*12,t,50,2.9)
        area((-3.2,-4.5,5),(0,0,1),2.6,330,'#fff6ea');area((4,-3,2),(0,0,1),3,70,'#ffe3f2');area((0,3,4),(0,0,1.2),2,160);shot('/root/w/r3/s_%s.png'%n)
