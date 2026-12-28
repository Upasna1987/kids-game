# The number playroom: the room itself, eight toys (one for each game) and the small things to count
import sys;AV0=sys.argv[1:];sys.argv=['x','none'];sys.path.insert(0,'/root/w/r3')
from lib import *
import importlib.util as iu
src=open('/root/w/r3/objs2.py').read().split('\nA=dict(')[0];exec(src);AV=AV0
hi='hi' in AV;FONT=None
def text(t,l,size,m,d=.03,rot=(math.pi/2,0,0)):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=size;c.extrude=d;c.bevel_depth=.008;c.align_x='CENTER';c.align_y='CENTER';c.font=bpy.data.fonts.load('/tmp/fredoka.ttf')
    o=bpy.data.objects.new('t',c);o.location=l;o.rotation_euler=rot;bpy.context.collection.objects.link(o);c.materials.append(m);return o
RED,ORG,YEL,GRN,BLU,PUR,PNK,TEA='#e2574c','#f0913a','#f2c23e','#5fae62','#4a90d9','#8f6fc9','#ea7fae','#3fb0a8'
def cube(x,y,z,s,c): # a snapping block with a round stud on top
    box((x,y,z),(s,s,s),gl(c),s*.13);cyl((x,y,z+s*.56),s*.24,s*.2,gl(c),s*.05)
def p_bond():
    for i in range(3):cube(-.38,0,.31+i*.6,.6,BLU)
    for i in range(2):cube(.38,-.1,.31+i*.6,.6,ORG)
def snack(kind,x,y,z,k=1):
    if kind=='cookie':
        cyl((x,y,z),.27*k,.11*k,mat('#d29a55',.9,.25,30),.05*k)
        for a in(.4,1.9,3.2,4.6):ball((x+cos(a)*.14*k,y+sin(a)*.14*k,z+.06*k),(.04*k,.04*k,.03*k),mat('#5d3315',.5))
def p_count():
    lathe(smooth([(0,.03),(.5,.03),(.95,.16),(1.0,.2),(.93,.2),(.5,.09),(0,.09)]),gl('#fdf6ea',.25));tor((0,0,.2),.97,.03,gl(TEA))
    for a in range(5):q=a*2*pi/5+.3;snack('cookie',cos(q)*.48,sin(q)*.42,.2)
    for a in range(3):q=a*2*pi/3+.5;snack('cookie',cos(q)*.24,sin(q)*.22,.33)
    snack('cookie',0,-.04,.46)
    for x,c in((-.62,RED),(.66,RED)):pass
    o=cyl((0,.3,.95),.3,.12,mat('#d29a55',.9,.25,30),.05,(pi/2-.15,0,0))
    for a in(.4,1.9,3.2,4.6):ball((cos(a)*.15,.23,.95+sin(a)*.15),(.045,.03,.045),mat('#5d3315',.5))
def apple(x,y,z,k=1,c=RED):
    ball((x,y,z),(.25*k,.25*k,.23*k),gl(c));cyl((x,y,z+.26*k),.018*k,.12*k,wood('#6d4a30'),.004);ball((x+.08*k,y,z+.29*k),(.09*k,.04*k,.03*k),gl(GRN),(0,-.4,0))
def p_cmp(): # a balance: more apples pull it down
    cyl((0,0,.07),.5,.14,gl(PUR),.05);cyl((0,0,.75),.07,1.3,gl(PUR),.02);ball((0,0,1.42),.12,gl(YEL))
    tilt=.2;o=box((0,0,1.36),(1.9,.12,.1),gl(YEL),.04,(0,-tilt,0))
    for sg,n in((-1,4),(1,1)):
        x=sg*.88;z=1.36+sg*.175;pz=z-.62
        for a in(-1,1):tube([(x,0,z),(x+a*.38,0,pz+.04)],.014,gl(PUR))
        lathe(smooth([(0,pz-.12),(.3,pz-.1),(.46,pz+.04),(.43,pz+.04),(0,pz-.03)]),gl(TEA),(x,0,0))
        for i in range(n):apple(x+[-.2,.2,0,0][i] if n>1 else x,[-.05,-.05,.12,-.02][i],pz+.16+(.3 if i==3 else 0),.78)
def p_line(): # a number train
    cols=(RED,YEL,BLU)
    for i,x in enumerate((-.86,0,.86)):
        box((x,0,.33),(.74,.6,.2),gl(cols[i]),.05)
        for w in(-.22,.22):cyl((x+w,-.32,.2),.16,.1,gl('#4b4460'),.03,(pi/2,0,0));cyl((x+w,-.38,.2),.06,.06,gl(YEL if i!=1 else RED),.02,(pi/2,0,0))
        if i<2:cyl((x+.43,0,.33),.04,.2,gl('#4b4460'),.01,(0,pi/2,0))
        if i<2:box((x,0,.72),(.62,.52,.6),gl('#fff3dc'),.07);text(str(i+1),(x,-.27,.72),.52,gl(cols[i]),.02)
    box((.7,0,.86),(.36,.54,.88),gl(BLU),.06);box((.7,0,1.34),(.5,.66,.1),gl(RED),.04);cyl((1.05,0,.62),.23,.42,gl(TEA),.05,(0,pi/2,0));cyl((1.08,0,.98),.07,.36,gl(RED),.02,r2=.12);text('3',(.7,-.28,.86),.46,gl('#fff3dc'),.02)
def p_word(): # a card on an easel: the word and the dots
    w=wood('#c08a55')
    for x in(-.62,.62):cyl((x*1.05,-.02,.75),.05,1.55,w,.01,(.12,-x*.16,0))
    cyl((0,.35,.72),.045,1.5,w,.01,(-.25,0,0));box((0,-.14,.36),(1.6,.18,.09),w,.03)
    box((0,-.08,1.04),(1.55,.07,1.26),gl('#fff8ea'),.03,(.1,0,0))
    text('three',(0,-.2,.74),.44,gl(PUR),.02,(pi/2+.1,0,0))
    for i in range(3):ball(((i-1)*.44,-.12,1.32),(.16,.06,.16),gl([RED,YEL,TEA][i]))
def p_pat(): # beads on a string
    for x in(-1.0,1.0):cyl((x,0,.55),.06,1.1,wood('#c08a55'),.02);cyl((x,0,.05),.26,.1,wood('#c08a55'),.03);ball((x,0,1.14),.1,gl(YEL))
    for k,(z,cs) in enumerate(((.92,(RED,BLU)),(.44,(PNK,YEL,GRN)))):
        cyl((0,0,z),.025,2.0,gl('#8a7a6a'),0,(0,pi/2,0))
        for i in range(6):
            x=-.72+i*.288;c=cs[i%len(cs)]
            if k==0 and i%2:box((x,0,z),(.26,.3,.3),gl(c),.05)
            else:ball((x,0,z),(.15,.18,.18),gl(c))
def p_size(): # three nesting dolls, our own round family
    for x,k,c,d in((-.72,1.16,PUR,YEL),(.18,.84,TEA,PNK),(.84,.56,ORG,BLU)):
        def L(p):return [(r*k,z*k) for r,z in p]
        lathe(smooth(L([(0,.0),(.4,0),(.52,.35),(.44,.75),(.3,.92),(.36,1.1),(.3,1.38),(0,1.46)])),gl(c),(x,0,0))
        ball((x,-.22*k,1.14*k),(.23*k,.16*k,.2*k),gl('#ffe3c8'))
        for q in(-1,1):ball((x+q*.08*k,-.37*k,1.16*k),(.024*k,.02*k,.032*k),gl('#2b2350'));ball((x+q*.13*k,-.35*k,1.08*k),(.035*k,.015*k,.022*k),gl(PNK))
        for i in range(5):a=i*2*pi/5;ball((x+cos(a)*.1*k,-.49*k,.42*k+sin(a)*.1*k),(.06*k,.03*k,.06*k),gl(d))
        ball((x,-.51*k,.42*k),(.05*k,.03*k,.05*k),gl('#fff3dc'))
def p_shape(): # a sorting box with its pieces
    box((-.1,.1,.62),(1.3,1.0,1.2),wood('#e0b47c'),.08);dk=mat('#5a3f2c',.9)
    cyl((-.42,-.4,.88),.2,.04,dk,0,(pi/2,0,0));box((.24,-.4,.88),(.36,.04,.36),dk,.01);poly([(-.22,-.18),(.22,-.18),(0,.2)],(-.42,-.4,.36),.04,dk,0);box((.24,-.4,.36),(.44,.04,.24),dk,.01)
    cyl((-.35,.05,1.32),.19,.2,gl(RED),.03);box((.2,.05,1.34),(.36,.36,.26),gl(BLU),.04)
    poly([(-.26,-.2),(.26,-.2),(0,.26)],(.86,-.45,.22),.2,gl(GRN),.03);box((-.95,-.6,.13),(.5,.3,.24),gl(YEL),.04)
def p_box(): # a painted toy box with its lid leaning at the back
    box((0,.1,.6),(1.9,1.1,1.1),gl('#e2574c'),.08)
    for z in(.12,1.1):box((0,.1,z),(2.0,1.2,.16),gl(YEL),.05)
    poly([(cos(a)*r,sin(a)*r) for a,r in[(pi/2+i*pi/5,.34 if i%2==0 else .16) for i in range(10)]],(0,-.47,.62),.06,gl('#fff3dc'),.02)
def p_clock(): # a round alarm clock with two bells, showing three o'clock
    for q in(-1,1):cyl((q*.52,-.02,.16),.09,.42,gl(PUR),.04,(0,-q*.35,0));ball((q*.5,0,1.78),(.32,.26,.24),gl(YEL),(0,q*.6,0));cyl((q*.36,0,1.62),.05,.2,gl(PUR),.02,(0,q*.6,0))
    tube([(-.3,0,1.8),(-.2,0,2.02),(.2,0,2.02),(.3,0,1.8)],.05,gl(PUR));z=.95
    cyl((0,.02,z),.86,.42,gl(TEA),.1,(pi/2,0,0));cyl((0,-.2,z),.72,.06,gl('#fffaf0'),.02,(pi/2,0,0))
    for i in range(12):
        a=pi/2-i*pi/6
        if i%3==0:text(str(i or 12),(cos(a)*.54,-.25,z+sin(a)*.54),.26,gl('#3a2478'),.01)
        else:ball((cos(a)*.56,-.24,z+sin(a)*.56),(.035,.02,.035),gl('#3a2478'))
    box((0,-.28,z+.2),(.07,.03,.46),gl(BLU),.02);box((.14,-.3,z),(.34,.04,.1),gl(RED),.02);cyl((0,-.31,z),.08,.06,gl('#3a2478'),.02,(pi/2,0,0))
TOYS=dict(clock=p_clock,toybox=p_box,bond=p_bond,count=p_count,cmp=p_cmp,line=p_line,word=p_word,pat=p_pat,size=p_size,shape=p_shape)
# small things, seen from the front
def t_cube(c):
    def f():box((0,0,1),(1.5,1.5,1.5),gl(c),.2);cyl((.86,0,1),.36,.3,gl(c),.07,(0,pi/2,0))
    return f
def t_cookie():
    cyl((0,0,1),.85,.3,mat('#d29a55',.9,.25,14),.13,(pi/2,0,0))
    for a,r in((.4,.5),(1.7,.45),(2.9,.52),(4.1,.45),(5.3,.52),(0,.05)):ball((cos(a)*r,-.16,1+sin(a)*r),(.12,.07,.12),gl('#5d3315'))
def t_straw():
    lathe(smooth([(0,.12),(.2,.16),(.62,.95),(.6,1.32),(.3,1.52),(0,1.5)]),gl('#e2453f'))
    random.seed(2)
    for z,r,n in((.5,.34,7),(.78,.52,9),(1.06,.63,11),(1.3,.6,11)):
        for i in range(n):a=i*2*pi/n+z*3;ball((cos(a)*r,sin(a)*r,z),(.035,.035,.055),gl('#ffd98a'))
    for i in range(7):a=i*2*pi/7;ball((cos(a)*.3,sin(a)*.3,1.56),(.3,.1,.05),gl('#58a353'),(0,.35,a))
    cyl((0,0,1.68),.05,.22,gl('#58a353'),.01)
def t_apple():apple(0,0,.95,3.1)
def t_orange():ball((0,0,.95),(.82,.82,.78),mat('#f0913a',.55,.25,40));ball((.22,-.1,1.74),(.3,.13,.06),gl('#58a353'),(0,-.3,0));cyl((0,0,1.76),.05,.12,wood('#6d4a30'),.01)
def bead(c,sq):
    def f():
        if sq==1:box((0,0,1),(1.4,1.4,1.4),gl(c),.24)
        elif sq==2:poly([(cos(a)*r,sin(a)*r) for a,r in[(pi/2+i*pi/5,.95 if i%2==0 else .5) for i in range(10)]],(0,0,.96),.7,gl(c),.12)
        else:ball((0,0,1),.8,gl(c))
    return f
TINY=dict(cb=t_cube(BLU),co=t_cube(ORG),cg=t_cube(GRN),cp=t_cube(PNK),cy=t_cube(YEL),cookie=t_cookie,straw=t_straw,apple=t_apple,orange=t_orange,br=bead('#e2453f',0),bb=bead('#3f7fe0',1),by=bead('#f5c431',2),bg=bead('#4fa853',0),bp=bead('#ea7fae',1))
def room():
    W=5.1;D=2.6;H=4.6;s=reset(1600 if hi else 800,900 if hi else 450,100 if hi else 24,False);cam((0,-8.6,3.0),(0,0,1.5),30);random.seed(4);cream=mat('#fff4de',.7);wd=wood('#d9a86c')
    wall=mat('#a9d8e6',.95,.04,40);side=mat('#9ccddd',.95,.04,40);low=mat('#f7e3b8',.9,.04,40)
    box((0,D+.1,H/2),(2*W+.4,.2,H),wall,0)
    for sg in(-1,1):
        o=box((sg*(W+.1),-3,H/2),(.2,12,H),side,0);o.visible_shadow=False;box((sg*(W-.02),-3,.75),(.06,12,1.5),low,0);box((sg*(W-.04),-3,1.52),(.12,12,.1),cream,.03)
    box((0,D-.01,.75),(2*W,.06,1.5),low,0);box((0,D-.03,1.52),(2*W,.12,.1),cream,.03);box((0,-3,H+.1),(2*W+.4,12,.2),cream,0).visible_shadow=False
    # soft hills and clouds painted on the wall
    def hill(x,r,c,y):poly([(cos(a)*r,sin(a)*r*.62) for a in[i*pi/40 for i in range(41)]],(x,D-y,1.55),.03,mat(c,.95),0)
    hill(-3.6,2.0,'#9ccf9a',.02);hill(3.5,2.2,'#9ccf9a',.02);hill(-1.7,1.6,'#b6dba0',.05);hill(1.9,1.5,'#b6dba0',.05);hill(0,1.2,'#8cc596',.08)
    def cloud(x,z,k):
        for a,b,r in((0,0,.34),(-.36,-.05,.24),(.36,-.05,.26),(.12,.14,.24)):ball((x+a*k,D-.02,z+b*k),(r*k,.07,r*k),mat('#ffffff',.95,.05,20))
    cloud(-3.9,3.35,1.1);cloud(3.9,3.5,1.1);cloud(-2.5,3.3,.6);cloud(2.55,3.2,.6)
    # rainbow
    for i,c in enumerate((RED,ORG,YEL,GRN,BLU,PUR)):
        R=2.0-i*.17;pts=[(cos(a)*R,sin(a)*R*.95) for a in[j*pi/48 for j in range(49)]];r=R-.165;pts+=[(cos(a)*r,sin(a)*r*.95) for a in[j*pi/48 for j in range(48,-1,-1)]];poly(pts,(0,D-.1-.004*i,1.57),.05,mat(c,.9),0)
    # dots from one to ten along the wall: each step has one more
    for n in range(1,11):
        x=-4.5+(n-1)*1.0;c=(RED,ORG,YEL,GRN,BLU,PUR,PNK,TEA,RED,ORG)[n-1]
    # low shelves with cubby holes
    for sg in(-1,1):
        cx=sg*3.35;box((cx,D-.8,.42),(3.0,1.5,.84),mat('#fff1d6',.7),.04);box((cx,D-.85,.86),(3.14,1.68,.1),wd,.04)
        for i in range(4):
            x=cx-1.08+i*.72;box((x,D-1.55,.42),(.6,.05,.6),mat('#c9905a',.9),.02);c=(RED,YEL,GRN,BLU)[i]
            for j in range(i+1 if sg<0 else i+5):
                n=i+1 if sg<0 else i+5;col=j%3 if n>4 else j%2;row=j//(3 if n>4 else 2);w=.17 if n>4 else .22;box((x+(col-(1 if n>4 else .5))*w,D-1.63,.23+row*w),(w*.9,.14,w*.9),gl((RED,ORG,YEL,GRN,BLU,PUR,PNK,TEA)[n-1]),.03)
    # floor and rug
    for i in range(17):box((-W+.3+i*.62,-3.2,-.06),(.605,12,.12),mat(['#dcb383','#e3bc8e','#d6ab7a'][i*7%3],.6,.04,25),.012)
    def ring(r,c,z):o=cyl((0,-1.75,z),1,.05,mat(c,1,.4,140),.02,v=128);o.scale=(r,r*.44,1)
    for i,c in enumerate((TEA,'#fff1d6',YEL,'#fff1d6','#f3a08a','#fff1d6','#9ccf9a')):ring(4.0-i*.5,c,.02+i*.014)
    # paper garland
    for i in range(23):
        t=i/22;x=-4.9+9.8*t;z=4.3-.5*(1-abs((t*2)%1*2-1))*.9;poly([(-.18,0),(.18,0),(0,-.36)],(x,1.5,z),.02,mat((RED,YEL,BLU,PNK,GRN)[i%5],.9),0)
    sun((.35,.75,-.8),1.9,.3,'#fff3df');area((0,-5.8,4.3),(0,1,1),4.5,270,'#fff6ea');area((0,-.5,4.4),(0,2.6,2.2),5,95,'#ffffff');shot('/root/w/r3/playroom.png')
if 'room' in AV:room()
for n in [a for a in AV if a in TOYS] or (list(TOYS) if 'toys' in AV else []):
    R=432 if hi else 230;reset(R,R,100 if hi else 20,True);M.clear();TOYS[n]();bpy.ops.mesh.primitive_plane_add(size=30);bpy.context.object.is_shadow_catcher=True
    e=math.radians(13);t=Vector((0,0,.95));cam(t+Vector((0,-math.cos(e),math.sin(e)))*14,t,50,2.75);sun((.62,.5,-1),3.0,.35);area((-3,-4,4.5),(0,0,.7),3,190,'#fff3e2');shot('/root/w/r3/n_%s.png'%n)
for n in [a for a in AV if a in TINY] or (list(TINY) if 'tiny' in AV else []):
    reset(160,160,64,True);M.clear();TINY[n]();t=Vector((.1 if n in('cb','co','cg','cp','cy') else 0,0,.97));cam(t+Vector((0,-14,.0 if n[0]=='c' and len(n)==2 else 1.6)),t,50,2.2 if n in('cb','co','cg','cp','cy') else 2.05)
    sun((.5,.7,-.9),2.6,.4);area((-3,-5,4),(0,0,1),4,260,'#fff6ea');shot('/root/w/r3/t_%s.png'%n)
