import sys;sys.path.insert(0,'/root/w/r3')
from lib import *
q=sys.argv[1:];hi='hi' in q
s=reset(1600 if hi else 800,900 if hi else 450,110 if hi else 40,False)
cam((0,-8.6,3.0),(0,0,1.5),30)
W,D,H=5.1,2.6,4.6;pi=math.pi
wall=mat('#d9cbb8',.95,.05,40);side=mat('#c5b7a8',.95,.05,40);trim=mat('#e6dccd',.6)
# shell
box((0,D+.1,H/2),(2*W+.4,.2,H),wall,.0);box((W+.1,-3,H/2),(.2,12,H),side,0);box((0,-3,H+.1),(2*W+.4,12,.2),mat('#dcd2c4'),0)
# left wall has a real window hole, so the light falls into the room
wy,ww,wz,wh=.3,2.3,2.35,1.9
box((-W-.1,-9+(wy-ww/2+9)/2-.0,H/2),(.2,(wy-ww/2+9),H),side,0);box((-W-.1,(wy+ww/2+D)/2,H/2),(.2,D-wy-ww/2,H),side,0)
box((-W-.1,wy,(wz-wh/2)/2),(.2,ww,wz-wh/2),side,0);box((-W-.1,wy,(wz+wh/2+H)/2),(.2,ww,H-wz-wh/2),side,0)
for dy in(-ww/2,0,ww/2):box((-W,wy+dy,wz),(.16,.1,wh+.1),trim,.02)
for dz in(-wh/2,0,wh/2):box((-W,wy,wz+dz),(.16,ww+.1,.1),trim,.02)
box((-W+.12,wy,wz-wh/2-.08),(.4,ww+.4,.1),trim,.03)
sky=box((-W-1.6,wy,wz),(.05,9,7),mat('#cfe0ea',1,0,60,1.0),0);sky.visible_shadow=False
curt=mat('#b9707c',.95,.15,80)
for y0 in(wy-ww/2-.28,wy+ww/2+.28):
    for i in range(6):cyl((-W+.14+.03*(i%2),y0-.25+i*.1,wz-.15),.075,wh+1.0,curt,.02,v=20)
cyl((-W+.16,wy,wz+wh/2+.38),.035,ww+1.5,mat('#8a6a4c',.5),.01,(pi/2,0,0))
# floor boards
for i in range(17):
    c=['#a98a6c','#b09174','#a3846a'][i*7%3];box((-W+.3+i*.62,-3.2,-.06),(.605,12,.12),mat(c,.55,.04,25),.012)
box((0,D-.04,.13),(2*W,.08,.26),trim,.02);box((W-.04,-3,.13),(.08,12,.26),trim,.02);box((-W+.04,-3,.13),(.08,12,.26),trim,.02)
# rug
rug=lambda c:mat(c,1,.5,140)
def disc(r,c,z):
    o=cyl((.0,-1.75,z),1,.05,rug(c),.02,v=128);o.scale=(r*1.0,r*.44,1)
disc(3.75,'#8d9a80',.03);disc(3.3,'#d8c9b0',.045);disc(2.75,'#b98376',.06);disc(2.2,'#d8c9b0',.075)
# rainbow alcove in the middle of the back wall, one ring in front of the other
def arch(R,r,y,d,c):
    p=[(-R,0)]+[(-R*math.cos(a),1.55+R*math.sin(a)) for a in[i*pi/40 for i in range(41)]]+[(R,0)]
    n=[(r,0)]+[(r*math.cos(a),1.55+r*math.sin(a)) for a in[i*pi/40 for i in range(41)]]+[(-r,0)]
    if r:poly(p+n,(0,y,0),d,mat(c,.9,.05,60),.03)
    else:poly(p,(0,y,0),d,mat(c,.9,.05,60),0)
arch(1.72,1.4,D-.14,.42,'#a8645a');arch(1.4,1.08,D-.08,.32,'#cba06a');arch(1.08,.76,D-.04,.22,'#76876b');arch(.76,0,D-.01,.05,'#6f7f8e')
# toys sitting in the alcove
cyl((0,D-.35,.32),.62,.64,mat('#cbb79c',.9),.06)
cyl((0,D-.4,.8),.17,.34,mat('#b98376',.6),.03,r2=.23)
random.seed(3)
for i in range(16):
    t=i*2.4;k=.3+.35*(i%4)/3;ball((math.cos(t)*.2*k*1.6,D-.4+math.sin(t)*.12,1.0+.38*k+.1*(i%3)),(.05,.025,.24),mat(['#76876b','#8d9a80','#66785c'][i%3],.8),(math.sin(t)*.5,math.cos(t)*.7,0))
# paper flowers, thick petals, on the back wall
def bloom(x,z,r,c,d,n=9):
    for i in range(n):
        a=i*2*pi/n;ball((x+math.cos(a)*r*.62,D-.07,z+math.sin(a)*r*.62),(r*.42,.05,r*.24),mat(c,.95,.1,50),(0,-a,0))
    ball((x,D-.1,z),(r*.3,.09,r*.3),mat(d,.95,.2,60))
P=['#cfa39a','#c9b27e','#a9a9bf','#b9a1ad','#9fb0a4']
for i,(x,z,r) in enumerate([(-4.3,3.3,.5),(-3.3,2.75,.36),(-2.35,3.45,.44),(-4.45,2.25,.3),(-2.5,2.35,.27),(2.45,3.4,.46),(3.4,2.8,.38),(4.35,3.35,.5),(2.4,2.35,.28),(4.4,2.2,.32),(-1.75,3.75,.26),(1.75,3.75,.28),(3.3,3.8,.24),(-3.4,3.85,.24)]):bloom(x,z,r,P[i%5],['#8f6a52','#a27a4a','#77708f'][i%3],8+i%3)
# two daybeds along the back wall
def bed(x0,x1,c,t):
    cx=(x0+x1)/2;w=x1-x0;wood=mat('#8b6a50',.55,.05,20)
    box((cx,D-1.0,.27),(w,1.75,.2),wood,.04)
    for x in(x0+.12,x1-.12):
        for y in(D-1.8,D-.2):cyl((x,y,.1),.08,.22,wood,.02)
    box((cx,D-1.0,.6),(w-.06,1.72,.5),mat(t,.95,.12,90),.14)
    # blanket falls over the front edge
    box((cx,D-1.03,.72),(w-.5,1.82,.34),mat(c,1,.35,110),.12);box((cx,D-1.89,.5),(w-.5,.12,.62),mat(c,1,.35,110),.055)
    for i in range(int((w-.5)/.16)):ball((x0+.33+i*.16,D-1.9,.17),.045,mat('#e3d6c2',1))
    for x in(x0+.02,x1-.02):
        poly([(-.88,0),(-.88,.95),(-.7,1.15),(.7,1.15),(.88,.95),(.88,0)],(x,D-1.0,.12),.1,wood,.03,(pi/2,0,pi/2))
box((0,-3,-.2),(12,14,.1),mat('#5e4a3a'),0)
bed(-4.8,-1.8,'#a56f7d','#d9cfc3');bed(1.8,4.8,'#6f8296','#d9cfc3')
# right wall: picture frames and a hanging shelf, seen from the side
for y,z,c in((.9,2.7,'#cba06a'),(-.6,2.9,'#76876b')):
    box((W-.04,y,z),(.08,1.0,1.2),mat('#8b6a50',.5),.03);box((W-.09,y,z),(.03,.8,1.0),mat('#e0d5c4'),.01);ball((W-.11,y,z),(.03,.28,.28),mat(c))
# ceiling bunting
fl=['#a8645a','#cba06a','#76876b','#7a7396','#b98376']
for i in range(17):
    t=i/16;x=-4.6+9.2*t;z=4.25-1.1*(1-(2*t-1)**2)*.35
    poly([(-.17,0),(.17,0),(0,-.38)],(x,1.4,z),.02,mat(fl[i%5],.95),0)
tube([(-4.9,1.4,4.3),(-2.5,1.4,4.0),(0,1.4,3.82),(2.5,1.4,4.0),(4.9,1.4,4.3)],.012,mat('#6a5648'))
# light: warm sun through the left window, soft cool fill
sun((1,-.42,-.62),4.6,.05);area((0,-5.5,4.3),(0,1,1),4.5,330,'#fff3e2');area((-4.6,wy,wz),(2,0,.6),1.8,60,'#e9f1ff')
if 'proj' in q:
    from bpy_extras.object_utils import world_to_camera_view as wv
    bpy.context.view_layer.update()
    for n,v in dict(bedtop_back=(-3.3,D-.3,.89),bedtop_front=(-3.3,D-1.7,.89),floor_front=(0,-3,0),rug=(0,-1.75,.08),rugL=(-3.7,-1.75,0),corner=(-W,D,0)).items():
        u=wv(s,s.camera,Vector(v));print('PROJ',n,round(u.x*1280),round(720-u.y*720))
shot('/root/w/r3/room.png')
