# Hiding places for the garden room and the lamp festival room
import sys;sys.path.insert(0,'/root/w/r3');AV=sys.argv[1:];sys.argv=['x']
from lib import *
pi=math.pi;cos=math.cos;sin=math.sin
def gl(c,r=.4):
    m=mat(c,r,0,62);p=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Coat Weight'].default_value=.25;return m
def metal(c,r=.28):
    m=mat(c,r,0,63);p=[x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Metallic'].default_value=.6;return m
wood=lambda c:mat(c,.55,.06,18);fab=lambda c:mat(c,1,.3,90)
def lathe(p,m,l=(0,0,0),v=64,sq=1): # turn an outline (radius,height) round
    me=bpy.data.meshes.new('l');n=len(p);me.from_pydata([(r*cos(a),r*sq*sin(a),z) for r,z in p for a in[i*2*pi/v for i in range(v)]],[],[(j*v+i,j*v+(i+1)%v,(j+1)*v+(i+1)%v,(j+1)*v+i) for j in range(n-1) for i in range(v)]);o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o);o.location=l;return fin(o,m)
def smooth(p,k=6): # round the corners of an outline
    q=[p[0]]
    for i in range(1,len(p)-1):
        a,b,c=p[i-1],p[i],p[i+1];s=[(a[j]+b[j])/2 for j in(0,1)];e=[(c[j]+b[j])/2 for j in(0,1)]
        for t in range(k+1):t/=k;q.append(tuple((1-t)**2*s[j]+2*t*(1-t)*b[j]+t*t*e[j] for j in(0,1)))
    return q+[p[-1]]
def petal(l,s,m,rot):return ball(l,s,m,rot)
def flower(l,s,c,d,n=5):
    for k in range(n):b=k*2*pi/n+pi/2;ball((l[0]+cos(b)*s*.6,l[1],l[2]+sin(b)*s*.6),(s*.45,s*.22,s*.36),gl(c),(0,-b,0))
    ball((l[0],l[1]-s*.16,l[2]),(s*.27,s*.2,s*.27),gl(d))
def marigold(l,s,c):
    d={'#e8912f':'#c96f1f','#e6b53a':'#cc922a','#d9647a':'#b5485f'}[c]
    for ring,(n,r,z,k) in enumerate(((11,.8,0,.32),(9,.55,-.3,.3),(6,.28,-.5,.26))):
        for i in range(n):a=i*2*pi/n+ring*.4;ball((l[0]+cos(a)*s*r,l[1]+z*s,l[2]+sin(a)*s*r),(s*k,s*k*.8,s*k*.8),mat(c if (i+ring)%2 else d,.9))
    ball(l,(s*.8,s*.55,s*.8),mat(d,.9))
# ---- garden
def durian():
    c=(0,0,.78);R=(.78,.62,.74);ball(c,(.74,.58,.7),mat('#8a9a4c',.8));n=300
    for i in range(n):
        z=1-2*(i+.5)/n;r=math.sqrt(1-z*z);a=i*2.39996;d=Vector((cos(a)*r,sin(a)*r,z))
        if d.y>.45:continue
        nrm=Vector((d.x/R[0],d.y/R[1],d.z/R[2])).normalized();p=Vector((c[0]+d.x*R[0],d.y*R[1],c[2]+d.z*R[2]))+nrm*.02;cyl(p,.075,.17,mat(['#94a552','#a3b35e','#87984a'][i%3],.7),0,nrm.to_track_quat('Z','Y').to_euler(),r2=.006,v=6)
    tube([(0,0,1.45),(.02,0,1.62),(.1,0,1.74)],.07,wood('#8b6f4c'));ball((.3,-.02,1.62),(.24,.05,.1),gl('#6f9f5f'),(0,-.35,0))
def tiffin():
    for i,c in enumerate(('#4f9aa8','#e0b25a','#c9667f')):
        z=.05+i*.44;cyl((0,0,z+.2),.68,.42,gl(c),.05);tor((0,0,z+.41),.685,.035,metal('#d8dbe0'))
        for k in range(7):a=pi+.25+k*(pi-.5)/6;x,y=cos(a)*.69,sin(a)*.69;b=len('')
        for x in(-.36,0,.36):flower((x,-math.sqrt(.69**2-x*x)-.01,z+.2),.1,'#f3e7d2',['#c9667f','#8a5a8e','#4f9aa8'][i])
    lathe(smooth([(.68,1.36),(.62,1.46),(.2,1.5),(0,1.5)]),gl('#c9667f'));m=metal('#cfd3da')
    for q in(-1,1):box((q*.75,0,.78),(.06,.2,1.5),m,.02)
    tube([(-.75,0,1.5),(-.72,0,1.66),(0,0,1.72),(.72,0,1.66),(.75,0,1.5)],.05,m)
def kacang():
    lathe(smooth([(0,.02),(.42,.02),(.42,.1),(.16,.16),(.2,.26),(.62,.4),(.86,.78),(.88,.82),(.8,.8),(.5,.5),(0,.45)]),gl('#6aa7c4',.15))
    random.seed(2)
    for i in range(230):
        z=random.random()**.8;a=random.random()*2*pi;r=.74*(1-z)**.6;x,y=cos(a)*r,sin(a)*r*.9;t=(a+pi*2)%(2*pi)/(2*pi);c=['#e58a9a','#8fc79a','#e8d9a0'][int(((x+.8)/1.6)*2.99)] if z>.12 else '#f1ece6';ball((x,y,.8+z*.8),.1+.05*random.random(),mat(c,.7,.5,40))
    ball((0,0,1.0),(.62,.56,.55),mat('#f1ece6',.7))
    for i in range(16):a=pi+i*pi/15;ball((cos(a)*.72,sin(a)*.72,.86),(.09,.08,.08),gl(['#a5433f','#e6b53a','#5f9f6f'][i%3],.15))
    ball((0,-.04,1.68),.13,gl('#c9384a',.12));tube([(.35,.1,1.1),(.62,.12,1.62),(.7,.12,1.8)],.035,metal('#d8dbe0'))
def orchid():
    lathe(smooth([(0,.02),(.4,.02),(.52,.3),(.6,.62),(.66,.64),(.64,.74),(.54,.72),(0,.66)]),gl('#5a7fb0'))
    for i in range(12):a=pi+i*pi/11;ball((cos(a)*.55,sin(a)*.55,.36),(.05,.03,.07),gl('#e8dcc6'))
    for i in range(9):a=i*2*pi/9;r=.5;ball((cos(a)*r,sin(a)*r*.6,.86),(.5,.16,.07),gl('#5f9464'),(0,-.55,a))
    for x,y,z,s,c in((-.5,-.25,1.12,.27,'#c678b8'),(.46,-.28,1.05,.27,'#c678b8'),(0,-.42,.98,.3,'#e0a6d2'),(-.24,-.12,1.45,.27,'#e0a6d2'),(.27,-.12,1.42,.28,'#c678b8'),(.0,.0,1.72,.22,'#c678b8')):
        flower((x,y,z),s,c,'#8a3f82');ball((x,y-s*.3,z-s*.12),(s*.2,s*.15,s*.14),gl('#f0d060'))
def parasol():
    n=16;R=.92;c=(0,0,.93);cs=['#c4574f','#d98a6a']
    for i in range(n):
        a,b=i*2*pi/n,(i+1)*2*pi/n;vs=[(0,-.36,0)];
        for r in(.33,.66,1):vs+=[(cos(a)*R*r,-.36+.36*r**1.3,sin(a)*R*r),(cos((a+b)/2)*R*r*.975,-.35+.36*r**1.3+.02,sin((a+b)/2)*R*r*.975),(cos(b)*R*r,-.36+.36*r**1.3,sin(b)*R*r)]
        me=bpy.data.meshes.new('p');me.from_pydata(vs,[],[(0,1,2),(0,2,3),(1,4,5,2),(2,5,6,3),(4,7,8,5),(5,8,9,6)]);o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o);o.location=c;fin(o,mat(cs[i%2],.55),smooth=False);tube([(c[0]+x*1.0,y-.012,c[2]+z) for x,y,z in(vs[0],vs[1],vs[4],vs[7])],.014,wood('#8b5a3c'))
    tube([(cos(i*pi/24)*.6,-.36+.36*.655**1.3-.02,.93+sin(i*pi/24)*.6) for i in range(49)],.03,mat('#f0dfc0',.6));ball((0,-.4,.93),(.1,.1,.1),wood('#8b5a3c'))
    for i in range(8):a=i*pi/4+pi/8;flower((cos(a)*.42,-.265,.93+sin(a)*.42),.1,'#f0dfc0','#e6b53a')
    tube([(0,0,.93),(.3,.9,.2)],.04,wood('#8b5a3c'))
def raised(f,h):
    old=set(bpy.data.objects);f();g=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(g)
    for o in bpy.data.objects:
        if o not in old and o!=g:o.parent=g
    g.location=(0,0,h)
def lotus():
    raised(lotus0,.38);lathe(smooth([(0,.02),(.5,.02),(.62,.1),(.82,.4),(.9,.58),(.8,.6),(0,.56)]),gl('#5a7fb0'))
    for i in range(11):a=pi+.15+i*(pi-.3)/10;ball((cos(a)*.77,sin(a)*.77,.33),(.07,.04,.09),gl('#e8dcc6'))
def lotus0():
    for ring,(n,r,l,t,c) in enumerate(((11,.62,.52,.35,'#cf7f9d'),(10,.45,.55,.8,'#dc98b2'),(8,.27,.55,1.15,'#e9b7c8'))):
        for i in range(n):a=i*2*pi/n+ring*.3-pi/2;e=t;ball((cos(a)*(r),sin(a)*r*.85,.2+.42*sin(t)+ring*.08),(l,.24,.1),gl(c,.5),(0,-t,a))
    ball((0,0,.68),(.3,.28,.3),gl("#e6c25a"));cyl((0,0,.07),1.0,.06,gl('#6f9f7c'),.02);tor((0,0,.1),.98,.05,gl('#83b38f'))
def tram():
    b=gl('#4f9d8c');w=gl('#f0e4cc');box((0,0,.62),(1.7,1.0,.72),b,.14);box((0,-.0,.42),(1.72,1.02,.12),w,.03);box((0,0,1.5),(1.8,1.1,.16),gl('#e0a64a'),.07);box((0,.1,1.2),(1.5,.7,.56),mat('#3f4a66',.9),.02)
    for x in(-.78,-.26,.26,.78):cyl((x,-.44,1.2),.045,.6,w,0)
    for x in(-.5,.5):cyl((x,-.5,.2),.21,.12,mat('#4a4456',.7),.04,(pi/2,0,0));cyl((x,-.57,.2),.1,.05,w,.02,(pi/2,0,0))
    flower((0,-.53,.74),.17,'#f0e4cc','#e0a64a')
    for x in(-.68,.68):ball((x,-.5,.72),(.09,.05,.09),mat('#ffe9a8',.3,0,60,.6))
    for i in range(12):ball((-.8+i*.145,-.55,1.42),(.075,.03,.07),gl('#c9667f' if i%2 else '#f0e4cc'))
def leaves():
    lathe(smooth([(0,.02),(.52,.02),(.66,.3),(.7,.6),(.62,.62),(0,.56)]),wood('#b98654'))
    for z in(.12,.24,.36,.48):tor((0,0,z),.58+z*.2,.035,wood('#a87647'))
    def leaf(x,y,z,s,ro,tl,c):
        old=set(bpy.data.objects);p=[]
        for i in range(61):
            a=-pi/2+i*2*pi/60;r=(1-.12*cos(a+pi/2))*(1 if (int((a+pi/2)/(2*pi)*18)%2==0 or abs(cos(a))<.35) else .72);p.append((cos(a)*r*s*.8,(sin(a)*r+.1)*s))
        poly(p[:-1],(0,0,0),.05,gl(c),.02);tube([(0,-.04,-s*.9),(0,-.045,s*.95)],.022,gl('#a7c79a'))
        for sg in(-1,1):
            for k in(-.3,.1,.5):tube([(0,-.04,k*s),(sg*s*.5,-.04,(k+.3)*s)],.012,gl('#a7c79a'))
        g=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(g)
        for o in bpy.data.objects:
            if o not in old and o!=g:o.parent=g
        g.location=(x,y,z);g.rotation_euler=(tl,ro,0)
    leaf(-.45,-.0,1.12,.55,-.55,.15,'#5a9268');leaf(.47,.0,1.1,.55,.55,.15,'#4f8560');leaf(0,-.3,.98,.52,.05,-.1,'#6aa376');leaf(0,.2,1.3,.5,.0,.1,'#4f8560')
# ---- lamp festival
def diya():
    raised(diya0,.55);lathe(smooth([(0,.02),(.86,.02),(.86,.14),(.7,.2),(.68,.4),(.8,.52),(.8,.6),(0,.6)]),gl('#6f918f'))
    for i in range(9):a=pi+.1+i*(pi-.2)/8;flower((cos(a)*.71,sin(a)*.71,.32),.1,'#f0dfc0','#e6b53a')
def diya0():
    c=gl('#c0673f');lathe(smooth([(0,.03),(.4,.03),(.55,.08),(.92,.42),(1.0,.62),(.94,.64),(.7,.5),(0,.42)]),c,sq=.8);ball((0,-.76,.56),(.22,.26,.08),c,(-.25,0,0))
    for i in range(15):a=pi+.12+i*(pi-.24)/14;ball((cos(a)*.9,sin(a)*.72-.0,.42),(.055,.04,.055),gl('#f0dfc0'));ball((cos(a)*.98,sin(a)*.785,.58),(.045,.03,.04),gl('#e6b53a' if i%2 else '#5fa89f'))
    cyl((0,0,.55),.72,.03,gl('#8a4f2c',.15),0).scale=(1,.78,1);f=mat('#ffc04a',.5,0,60,1.4);lathe(smooth([(0,.6),(.2,.7),(.27,.88),(.12,1.12),(0,1.3)]),f,(0,-.2,0));lathe(smooth([(0,.66),(.11,.74),(.14,.84),(.05,.98),(0,1.05)]),mat('#fff3c0',.5,0,60,1.8),(0,-.42,0),sq=.4)
def matka():
    lathe(smooth([(0,.02),(.3,.02),(.8,.3),(.8,.72),(.42,.92),(.44,.98),(.38,1.0),(0,.98)]),gl('#3f8a92'))
    for z,r,c in((.48,.735,'#f0dfc0'),(.6,.72,'#e6b53a')):tor((0,0,z),r,.022,gl(c))
    for i in range(9):a=pi+.15+i*(pi-.3)/8;flower((cos(a)*.735,sin(a)*.735,.36),.09,'#f0dfc0','#c9667f');ball((cos(a)*.63,sin(a)*.63,.75),(.05,.035,.05),gl('#c9667f'))
    for i in range(9):a=i*2*pi/9;ball((cos(a)*.42,sin(a)*.42,1.16),(.3,.11,.05),gl('#5f9464'),(0,-.9,a))
    ball((0,0,1.32),(.36,.34,.38),wood('#9a6a48'));tube([(0,0,1.65),(.02,0,1.82)],.05,wood('#7d5432'))
    for i in range(11):a=pi+i*pi/10;marigold((cos(a)*.47,sin(a)*.47,1.0),.075,'#e8912f' if i%2 else '#e6b53a')
def dhol():
    lathe(smooth([(0,-.55),(.62,-.55),(.66,-.5),(.8,0),(.66,.5),(.62,.55),(0,.55)]),wood('#a8543f'),(0,0,.82)).rotation_euler=(pi/2,0,0)
    tor((0,-.52,.82),.66,.07,wood('#d9a441'),(pi/2,0,0));cyl((0,-.53,.82),.63,.04,mat('#f0e2c8',.8),0,(pi/2,0,0));cyl((0,-.56,.82),.27,.02,mat('#5e4a56',.8),0,(pi/2,0,0));tor((0,-.56,.82),.45,.018,mat('#c9667f'),(pi/2,0,0))
    for i in range(12):a=i*2*pi/12;b=a+pi/12;tube([(cos(a)*.68,-.5,.82+sin(a)*.68),(cos(b)*.82,0,.82+sin(b)*.82),(cos(a)*.68,.5,.82+sin(a)*.68)],.018,mat('#f0dfc0'));ball((cos(a)*.7,-.54,.82+sin(a)*.7),.05,gl('#5fa89f' if i%2 else '#c9667f'))
    for q in(-1,1):box((q*.5,-.1,.09),(.24,.8,.2),wood('#7d5432'),.06);marigold((q*.78,-.5,.62),.13,'#e8912f');tube([(q*.78,-.5,.55),(q*.78,-.5,.32)],.05,mat('#d9647a'));ball((q*.78,-.5,.3),(.075,.075,.1),mat('#d9647a'))
def elephant():
    g=gl('#8a93b8',.6);ball((0,.1,.82),(.78,.6,.58),g)
    for x in(-.46,.46):
        for y in(-.2,.35):cyl((x,y,.26),.2,.52,g,.06)
        for k in(-1,0,1):ball((x+k*.1,-.38,.06),(.05,.03,.045),gl('#f0dfc0'))
    ball((0,-.42,1.05),(.5,.4,.48),g)
    for q in(-1,1):ball((q*.6,-.25,1.08),(.34,.08,.38),g,(0,q*.15,q*.3));ball((q*.61,-.33,1.07),(.22,.04,.26),gl('#d69aae'),(0,q*.15,q*.3));ball((q*.2,-.79,1.1),(.055,.03,.07),mat('#241a3a',.2));ball((q*.2-.015,-.818,1.125),.018,mat('#ffffff',.3,0,60,1));tube([(q*.17,-.76,.86),(q*.2,-.9,.78),(q*.2,-1.0,.8)],.04,gl('#f3ead6'))
    tube([(0,-.76,.98),(0,-.92,.74),(0,-.92,.45),(.12,-1.0,.33),(.26,-1.02,.42)],.105,g)
    ball((0,-.52,1.43),(.34,.24,.1),gl('#c9496a'));ball((0,-.78,1.3),(.09,.05,.09),gl('#e6b53a'));c=ball((0,.14,1.0),(.62,.52,.45),fab('#c9496a'))
    for i in range(13):a=pi+i*pi/12;ball((cos(a)*.79,.1+sin(a)*.6,.72),(.055,.045,.055),gl('#e6b53a'))
    lathe(smooth([(0,1.45),(.36,1.45),(.34,1.55),(.2,1.7),(.05,1.78),(0,1.86)]),metal('#e6b53a'),(0,.15,0))
def garland():
    lathe(smooth([(0,.02),(.55,.02),(.74,.34),(.84,.6),(.86,.64),(.76,.64),(0,.56)]),metal('#c99a4a'));tor((0,0,.64),.84,.05,metal('#d8ac5c'))
    random.seed(4);cs=['#e8912f','#e6b53a','#d9647a']
    for x,y,z,k in((-.55,-.2,.78,0),(-.2,-.5,.78,1),(.22,-.5,.78,2),(.56,-.2,.78,1),(-.36,-.28,1.05,1),(.04,-.4,1.08,0),(.4,-.22,1.05,0),(-.16,-.1,1.35,2),(.2,-.1,1.34,1),(.02,0,1.6,0)):marigold((x,y,z),.27,cs[k])
    for i in range(9):a=pi+.2+i*(pi-.4)/8;marigold((cos(a)*.8,sin(a)*.8,.42+.1*abs(cos(i*pi/2))),.085,cs[i%2])
def laddoo():
    lathe(smooth([(0,.02),(.3,.02),(.34,.08),(.12,.16),(.12,.3),(.8,.36),(.94,.46),(.88,.47),(.7,.42),(0,.42)]),metal('#d8b05c'))
    random.seed(6)
    def one(x,y,z):
        ball((x,y,z),.225,mat('#dca043',.8,.6,45))
        for i in range(26):
            u=random.random()*2-1;a=random.random()*6.28;r=math.sqrt(1-u*u);ball((x+cos(a)*r*.215,y+sin(a)*r*.215,z+u*.215),.035,mat(['#e8b455','#cf8f35','#e3a94a'][i%3],.7))
        ball((x,y-.09,z+.2),(.05,.035,.03),mat('#8fae6a',.7),(.3,0,random.random()*3))
    for i in range(7):a=i*2*pi/7+pi/2;one(cos(a)*.55,sin(a)*.5,.62)
    one(0,0,.64)
    for i in range(5):a=i*2*pi/5-pi/2;one(cos(a)*.36,sin(a)*.34,.96)
    for i in range(3):a=i*2*pi/3-pi/2;one(cos(a)*.21,sin(a)*.2,1.28)
    one(0,0,1.58)
def kite():
    def dia(k,y,c):poly([(0,-.85*k),(.8*k,0),(0,.85*k),(-.8*k,0)],(0,y,.95),.035,mat(c,.6),.01)
    dia(1,0,'#4a7fb0');dia(.72,-.03,'#e6b53a');dia(.44,-.06,'#c9496a');flower((0,-.09,.95),.15,'#f0dfc0','#e6b53a',8)
    tube([(0,-.05,1.8),(0,-.05,.1)],.018,wood('#8b5a3c'));tube([(-.8,-.045,.95),(-.45,-.05,1.18),(0,-.05,1.28),(.45,-.05,1.18),(.8,-.045,.95)],.018,wood('#8b5a3c'))
    poly([(-.26,-.12),(0,.14),(.26,-.12)],(0,-.05,.1),.03,mat('#c9496a',.6),.01)
    lathe(smooth([(0,-.26),(.26,-.26),(.26,-.2),(.13,-.16),(.13,.16),(.26,.2),(.26,.26),(0,.26)]),wood('#b98654'),(.62,-.25,.27));lathe([(.14,-.15),(.21,-.1),(.21,.1),(.14,.15)],mat('#d9647a',.8,.5,120),(.62,-.25,.27))
    pts=[(.62,-.47,.27),(.1,-.7,.05),(-.35,-.55,.05),(-.75,-.4,.12)];tube(pts,.013,mat('#d9647a'))
    for x,y,z in((-.72,-.38,.14),(-.42,-.52,.1)):
        for q in(-1,1):ball((x+q*.08,y,z),(.08,.04,.055),mat('#5fa89f' if x<-.5 else '#e8912f'),(0,q*.4,0))
def mango():
    w=wood('#b48a5e');v=wood('#a27a50')
    for z in(.14,.42,.7):box((0,-.5,z),(1.6,.08,.23),w if z!=.42 else v,.02);box((0,.5,z),(1.6,.08,.23),v,.02);[box((q*.79,0,z),(.08,1.0,.23),v,.02) for q in(-1,1)]
    for q in(-1,1):box((q*.68,-.55,.42),(.13,.06,.84),wood('#8b6540'),.02)
    box((0,0,.45),(1.5,.95,.7),mat('#5a4030',1),0);random.seed(8)
    for x,y,z,r in((-.55,-.2,.9,.3),(-.14,-.28,.93,-.4),(.28,-.24,.92,.5),(.6,-.1,.9,-.2),(-.36,.05,1.2,.2),(.08,-.02,1.24,-.3),(.44,.08,1.2,.4),(-.1,.1,1.48,.1),(.22,.12,1.46,-.5)):
        ball((x,y,z),(.27,.2,.2),gl(random.choice(['#e8a63c','#e0b84a','#dd8f45'])),(0,r,0));ball((x+cos(r)*.25,y,z-sin(r)*.25+.02),(.035,.035,.05),wood('#6f5338'))
    for x,z,r in((-.3,1.42,.5),(.42,1.42,-.5),(.05,1.66,-.2)):ball((x,-.05,z),(.24,.03,.075),gl('#5f9464'),(0,r,0))
    marigold((0,-.6,.42),.17,'#d9647a')
A=dict(durian=durian,tiffin=tiffin,kacang=kacang,orchid=orchid,parasol=parasol,lotus=lotus,tram=tram,leaves=leaves,diya=diya,matka=matka,dhol=dhol,elephant=elephant,garland=garland,laddoo=laddoo,kite=kite,mango=mango)
hi='hi' in AV
for n in ([a for a in AV if a in A] or A):
    R=432 if hi else 230;s=reset(R,R,100 if hi else 20,True);M.clear();A[n]()
    bpy.ops.mesh.primitive_plane_add(size=30);bpy.context.object.is_shadow_catcher=True
    e=math.radians(13);d=14;t=Vector((0,0,1.0));cam(t+Vector((0,-math.cos(e),math.sin(e)))*d,t,50,2.9)
    sun((.62,.5,-1),3.0,.35);area((-3,-4,4.5),(0,0,.7),3,190,'#fff3e2');shot('/root/w/r3/o_%s.png'%n)
