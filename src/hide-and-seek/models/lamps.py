import sys;sys.path.insert(0,'/root/w/r3')
from lib import *
q=sys.argv[1:];hi='hi' in q;pi=math.pi;cos=math.cos;sin=math.sin
s=reset(1600 if hi else 800,900 if hi else 450,100 if hi else 20,False);cam((0,-8.6,3.0),(0,0,1.5),30);random.seed(5);D=2.6;W=5.1
B=s.world.node_tree.nodes['Background'];B.inputs[0].default_value=lin('#5a608f');B.inputs[1].default_value=.75
def glow(c,e=1.6):return mat(c,.5,0,60,e)
wall=mat('#c79a86',.95,.12,30);wall2=mat('#b98a7c',.95,.12,30);cream=mat('#dcc9ad',.85,.06,40);dark=mat('#584a6c',1);teal=mat('#6f918f',.8);wood=mat('#83604a',.55,.05,20)
# a scalloped arch outline: width w, straight sides to h0, five soft bites to the top
def outline(w,h0,h1,n=5,k=.12):
    r=w/2;P=[(-r,0),(-r,h0)]
    for i in range(1,n*8):
        a=pi-i*pi/(n*8);b=1-k*abs(sin(a*n/1.0))**.7*.0-k*(1-abs(sin(a*n)));P.append((cos(a)*r*(.98 if i else 1)*b,h0+sin(a)*(h1-h0)*b+(.12*(1-abs(cos(a)))**6)))
    return P+[(r,h0),(r,0)]
def frame(x,y,z,w,h0,h1,t,d,m): # raised border round an arch
    a=outline(w+2*t,h0,h1+t);b=outline(w,h0,h1);p=a+b[::-1];poly([(u,v) for u,v in p],(x,y,z),d,m,.02)
def niche(x,z,w,h0,h1,lamp=1,y=D):
    poly(outline(w,h0,h1),(x,y-.02,z),.05,dark,0);frame(x,y-.05,z,w,h0,h1,.09,.14,cream)
    if lamp:diya(x,y-.14,z+.03,.11)
def diya(x,y,z,r):
    ball((x,y,z+r*.2),(r,r*.9,r*.42),mat('#a8623f',.7));ball((x,y,z+r*.42),(r*.8,r*.7,r*.12),mat('#6d4028',.4));ball((x,y-r*.2,z+r*.95),(r*.2,r*.2,r*.52),glow('#ffcf6a',4))
# back wall, with a tall doorway in the middle and a gallery on top
for sg in(-1,1):box((sg*(W+1.15)/2+sg*.0,D+.15,1.75),(W-1.1,.3,3.5),wall,.0)
box((0,D+.13,3.22),(2*W,.3,.6),wall,0)
box((0,D+2.6,1.6),(3.6,.1,3.4),mat('#7a6a92',1),0)
frame(0,D-.04,0,2.2,1.55,2.75,.22,.3,cream);frame(0,D-.12,0,2.66,1.55,2.99,.1,.2,teal)
for sg in(-1,1):box((sg*1.36,D+.12,1.6),(.5,.24,3.2),wall,0)
# fill between the arch and the square opening
o=outline(2.2,1.55,2.75);poly([(-1.25,0)]+o[:1]+o[1:len(o)//2]+[(0,3.05),(-1.25,3.05)],(0,D+.1,0),.2,wall,0);poly([(1.25,3.05),(0,3.05)]+o[len(o)//2:-1]+[(1.1,0),(1.25,0)],(0,D+.1,0),.2,wall,0)
# courtyard seen through the door: a small shrine-free garden pot and lamps on steps
for i in range(4):box((0,D+.6+i*.42,.09+.16*i),(2.6,.44,.18+.32*i),cream,.03)
for i in range(3):
    for sg in(-1,1):diya(sg*(.75-.0*i),D+.55+i*.42,.2+.32*i*1.0,.1)
cyl((0,D+2.1,1.15),.34,.55,mat('#6f918f',.6),.05,r2=.44)
for i in range(22):a=i*2.4;k=.2+.1*(i%3);ball((cos(a)*.42*((i%5)/4+.2),D+2.0+sin(a)*.2,1.6+.45*random.random()),(k,k*.6,k),mat(['#6f8f74','#7d9b78','#5f8069'][i%3],1,.4,25))
# bands, roof edge and little domes
box((0,D-.02,3.5),(2*W,.5,.14),cream,.03)
for i in range(26):poly([(-.17,0),(-.1,-.13),(0,-.22),(.1,-.13),(.17,0)],(-W+.2+i*.392,D-.25,3.43),.05,teal if i%2 else cream,.01)
for i in range(18):box((-W+.3+i*.565,D-.02,3.78),(.3,.16,.44),wall2,.05);ball((-W+.3+i*.565,D-.02,4.02),(.15,.1,.12),cream)
box((0,-3,-.06),(24,14,.1),mat('#b59c8a',.85,.08,30),0)
# side walls
for sg in(-1,1):
    box((sg*(W+.1),-3,1.75),(.2,12,3.5),wall2,0);box((sg*(W-.02),-3,3.5),(.4,12,.14),cream,.03)
    for y in(1.0,-.7):
        g=[(u,v) for u,v in outline(.95,.75,1.35)];poly(g,(sg*(W-.01),y,1.15),.04,dark,0,(pi/2,0,pi/2));a=outline(1.13,.75,1.44);poly(a+g[::-1],(sg*(W-.05),y,1.15),.12,cream,.02,(pi/2,0,pi/2));ball((sg*(W-.12),y,1.25),(.1,.1,.05),mat('#a8623f'));ball((sg*(W-.12),y,1.36),(.03,.03,.07),glow('#ffcf6a',4))
# niches with lamps and painted flowers
for sg in(-1,1):
    for x,w in((2.35,.62),(3.35,.72),(4.35,.62)):niche(sg*x,1.95,w,.45,.95)
def rose(x,z,r,c,d,y=D-.04):
    for i in range(8):a=i*pi/4;ball((x+cos(a)*r*.6,y,z+sin(a)*r*.6),(r*.38,.04,r*.2),mat(c,.95),(0,-a,0))
    ball((x,y-.02,z),(r*.26,.05,r*.26),mat(d,.95))
for sg in(-1,1):
    for x in(1.88,2.85,3.85,4.82):rose(sg*x,3.08,.17,'#d6b9a4','#6f918f')
# raised platforms: hiding places stand on top
for sg in(-1,1):
    cx=sg*3.35;box((cx,D-.95,.42),(3.0,1.8,.84),wall2,.04);box((cx,D-.95,.85),(3.12,1.95,.1),cream,.04)
    for i in range(5):
        x=cx-1.2+i*.6;poly(outline(.42,.26,.5),(x,D-1.86,.12),.04,mat('#8a6470',1),0)
        if i%2==0:diya(x,D-1.93,.13,.085)
    for i in range(15):ball((cx-1.45+i*.207,D-1.93,.76),(.05,.03,.05),mat('#6f918f' if i%2 else '#d9b56e',.8))
# marigold strings
C=['#cf9147','#d8b160','#b9737c']
def string(a,b,sag,n,r=.065):
    for i in range(n+1):t=i/n;ball((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t-sag*4*t*(1-t)),(r,r,r),mat(C[(i//3)%3],1,.6,60))
for i in range(6):x=-4.95+i*1.65;string((x,D-.3,3.38),(x+1.65,D-.3,3.38),.36,24)
for i in range(7):
    x=-4.95+i*1.65
    if abs(x)>1.7:string((x,D-.3,3.38),(x,D-.3,2.62),0,12)
for sg in(-1,1):string((sg*1.25,D-.32,2.9),(sg*1.25,D-.32,1.1),0,26)
# hanging lanterns
for x,y,z,c in((-3.0,.6,3.25,'#e0a07a'),(3.0,.6,3.25,'#d9b56e'),(-1.55,1.4,3.05,'#8fb0ac'),(1.55,1.4,3.05,'#c48a98'),(-4.4,-.4,3.35,'#d9b56e'),(4.4,-.4,3.35,'#e0a07a')):
    tube([(x,y,z+.2),(x,y,5)],.012,mat('#5a4a5a'));cyl((x,y,z-.1),.03,.34,glow(c,.85),0,r2=.2,v=8);cyl((x,y,z+.17),.2,.2,glow(c,.85),0,r2=.05,v=8);tor((x,y,z+.07),.2,.018,cream)
    for k in(-1,0,1):tube([(x+k*.03,y,z-.27),(x+k*.05,y,z-.52)],.012,mat(c))
# big rangoli on the floor
PW=lambda c:mat(c,1,.6,160);cy=-1.75;f=.44
def ring(r,w,c,z):o=cyl((0,cy,z),1,.012,PW(c),0,v=128);o.scale=(r,r*f,1)
R=['#bd8b8d','#e6d8c2','#86a09c','#d6bc86','#9d92ac']
ring(4.3,0,'#e6d8c2',.0);ring(4.2,0,'#b39aa0',.008)
def petals(n,r,l,w,c,z,off=0):
    for i in range(n):
        a=(i+off)*2*pi/n;p=[(cos(a)*(r+l*t)-sin(a)*w*u,(sin(a)*(r+l*t)+cos(a)*w*u)*f) for t,u in((0,0),(.2,.8),(.45,1),(.7,.75),(.9,.3),(1,0),(.9,-.3),(.7,-.75),(.45,-1),(.2,-.8))];poly(p,(0,cy,z),.012,PW(c),0,(0,0,0))
petals(20,3.3,.8,.44,'#e6d8c2',.02);petals(20,3.35,.66,.32,'#86a09c',.03);ring(3.42,0,'#e6d8c2',.034);ring(3.34,0,'#9d92ac',.042)
petals(16,2.3,.98,.48,'#e6d8c2',.05);petals(16,2.35,.82,.36,'#d6bc86',.06);petals(16,2.4,.5,.18,'#bd8b8d',.07);ring(2.5,0,'#e6d8c2',.074);ring(2.42,0,'#bd8b8d',.082)
petals(12,1.2,1.1,.42,'#e6d8c2',.09);petals(12,1.25,.95,.31,'#86a09c',.1);ring(1.5,0,'#e6d8c2',.114);ring(1.43,0,'#d6bc86',.122);petals(10,.5,.86,.2,'#e6d8c2',.13);petals(10,.56,.7,.13,'#bd8b8d',.14);ring(.56,0,'#e6d8c2',.154);ring(.48,0,'#9d8fb0',.162);petals(6,.02,.4,.12,'#e6d8c2',.17)
for i in range(20):a=(i+.5)*2*pi/20;diya(cos(a)*4.25,cy+sin(a)*4.25*f,.03,.1)
# evening sky and stars
sky=box((0,30,10),(90,.1,50),glow('#5b6094',.55),0);sky.visible_shadow=False
for i in range(70):ball((-20+random.random()*40,28,8+random.random()*9),.05,glow('#fff3d0',2.5))
sun((.6,.6,-.85),1.7,.3,'#ffdcb8');area((0,-6,5),(0,1,.8),5,420,'#ffe6cc')
for sg in(-1,1):area((sg*3.3,.2,3.0),(sg*3.3,2.6,1.5),1.2,38,'#ffc98a')
area((0,D+1.5,3.0),(0,D+1.2,.5),1.2,70,'#ffc98a')
shot('/root/w/r3/lamps.png')
