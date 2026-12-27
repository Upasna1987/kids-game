import sys;sys.path.insert(0,'/root/w/r3')
from lib import *
q=sys.argv[1:];hi='hi' in q;pi=math.pi;cos=math.cos;sin=math.sin
s=reset(1600 if hi else 800,900 if hi else 450,100 if hi else 32,False);cam((0,-8.6,3.0),(0,0,1.5),30);random.seed(11);D=2.6
s.world.node_tree.nodes['Background'].inputs[0].default_value=lin('#aab4d8');s.world.node_tree.nodes['Background'].inputs[1].default_value=.55
def glow(c,e=1.6):return mat(c,.5,0,60,e)
# evening sky
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,40,9),rotation=(pi/2,0,0));o=bpy.context.object;o.scale=(90,44,1);m=bpy.data.materials.new('sky');m.use_nodes=True;n=m.node_tree.nodes;K=m.node_tree.links;t=n.new('ShaderNodeTexCoord');x=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');e=n.new('ShaderNodeEmission')
el=r.color_ramp.elements;el[0].position=.33;el[0].color=lin('#e3bda6');el[1].position=.62;el[1].color=lin('#6c78a6');z=el.new(.45);z.color=lin('#b3a0b8')
K.new(t.outputs['Generated'],x.inputs[0]);K.new(x.outputs['Y'],r.inputs[0]);K.new(r.outputs[0],e.inputs[0]);K.new(e.outputs[0],[a for a in n if a.type=='OUTPUT_MATERIAL'][0].inputs[0]);o.data.materials.append(m);o.visible_shadow=False
# ground, far trees and two glass houses
box((0,10,-.06),(80,60,.1),mat('#71866c',1,.3,30),0)
for i in range(46):
    x=-24+i*1.07;r=1.0+random.random()*.9;ball((x,19+random.random()*3,r*.5),(r*1.2,r,r*1.15),mat(['#5f7a72','#6b857a','#587069'][i%3],1,.4,8))
def dome(x,y,w,h):
    ball((x,y,0),(w,w*.6,h),mat('#a9c6cf',.25,0,60,.15))
    for i in range(9):
        a=(i-4)*.36;tube([(x+sin(a)*w*1.01*cos(b),y-w*.6*1.01*cos(a)*cos(b),h*1.01*sin(b)) for b in[k*pi/2/10 for k in range(11)]],.05,mat('#e6eef0',.5))
    for b in(.3,.65,1.0):tube([(x+sin(a)*w*1.01*cos(b),y-w*.6*1.01*cos(a)*cos(b),h*1.01*sin(b)) for a in[-1.6+k*.2 for k in range(17)]],.035,mat('#e6eef0',.5))
dome(-7.6,14,4.2,3.0);dome(7.8,15,3.6,3.7)
# our giant glowing trees: a trunk wrapped in plants, thin ribs that open like a flower, lamps at the tips
def tree(x,y,h,r0,R,rib,lamp,n=18,plants=1):
    cyl((x,y,h*.4),r0*.62,h*.8,mat('#6d6076',.9),.02,r2=r0*.42)
    def rad(t):return r0*(1-.42*min(1,t*1.5)) if t<.62 else r0*.58+(R-r0*.58)*((t-.62)/.38)**1.55
    for i in range(n):
        a=i*2*pi/n
        for sg in(1,-1):
            p=[]
            for k in range(15):t=k/14;b=a+sg*t*.62*(1 if t<.62 else 1);p.append((x+cos(b)*rad(t),y+sin(b)*rad(t),h*(t if t<.62 else .62+.38*(1-(1-(t-.62)/.38)**1.8))))
            tube(p,.028*R,mat(rib,.6))
            if sg>0:ball(p[-1],.07*R,glow(lamp,2.2))
            for k in(11,12,13):
                if (i+k)%2:ball(p[k],.03*R,glow(lamp,2.0))
    for t in(.9,.97):
        zz=h*(.62+.38*(1-(1-(t-.62)/.38)**1.8));o=tor((x,y,zz),rad(t),.022*R,mat(rib,.6))
    G=['#6f8f74','#5f8069','#86a07c','#a8768a','#b58f6a']
    for i in range(int(130*plants)):
        t=random.random()*.66;a=random.random()*2*pi;rr=rad(t)*1.0;k=.09+.1*random.random();ball((x+cos(a)*rr,y+sin(a)*rr,h*t),(k,k,k*1.2),mat(random.choice(G[:3]+G),1,.4,25))
tree(0,6.2,4.15,.85,2.05,'#9a86b8','#ffe0a0',20,1.3)
tree(-3.9,8.6,4.35,.75,1.75,'#b07f98','#ffd2b0',16);tree(3.9,8.8,4.2,.75,1.7,'#7f93b8','#ffeac0',16)
tree(-8.0,9.4,3.8,.6,1.4,'#8f8abf','#ffe0a0',14,.7);tree(8.0,9.0,3.9,.6,1.45,'#a98aa8','#ffe0a0',14,.7)
# strings of paper lanterns between the trees
for p,q in(((-3.9,7.8,3.0),(-.6,5.6,3.0)),((.6,5.6,3.0),(3.9,7.8,3.0))):
    P=[tuple(p[j]+(q[j]-p[j])*t-(.55*4*t*(1-t) if j==2 else 0) for j in range(3)) for t in[i/12 for i in range(13)]];tube(P,.015,mat('#6a5a68'))
    for i in range(1,12,2):x,y,z=P[i];ball((x,y,z-.16),(.15,.15,.17),glow(['#e9a98f','#f0cf96','#d99fb4'][i//2%3],.75));cyl((x,y,z-.0),.06,.04,mat('#6a5a68'),0)
# paved plaza with rings, a lily pond behind it
stone=['#b7a792','#ab9b87','#c2b39d']
o=cyl((0,-2.2,.0),1,.06,mat('#a99a86',.9,.08,40),0,v=128);o.scale=(9.5,4.2,1)
for r,c in((4.5,'#8f9f98'),(4.1,'#c6b8a2'),(3.0,'#a58f9c'),(2.6,'#c6b8a2')):
    o=cyl((0,-1.75,.035+.012*(4.5-r)),1,.03,mat(c,.9,.08,60),0,v=128);o.scale=(r,r*.44,1)
for i in range(28):a=i*2*pi/28;b=(i+.0)*2*pi/28;tube([(cos(a)*3.05,-1.75+sin(a)*3.05*.44,.08),(cos(a)*4.05,-1.75+sin(a)*4.05*.44,.06)],.014,mat('#9b8c79'))
o=cyl((0,2.5,.02),1,.05,mat('#587f8c',.08),0,v=96);o.scale=(1.75,1.75,1);t=tor((0,2.5,.05),1.78,.13,mat('#b7a792',.9,.1,30))
for x,y,r in((-.9,1.7,.33),(-.3,2.6,.28),(.75,1.75,.36),(1.0,2.8,.3),(.1,1.25,.24),(-1.1,2.7,.25)):
    cyl((x,y,.07),r,.03,mat('#7d9b78',.7),.01);tor((x,y,.09),r*.97,.03,mat('#8fae88',.7))
for x,y in((-.75,1.75),(.85,1.7)):
    for ring,(n,l,u) in enumerate(((8,.17,.10),(6,.12,.2))):
        for i in range(n):a=i*2*pi/n+ring*.3;ball((x+cos(a)*l,y+sin(a)*l,.13+u*.7),(.11,.05,.05),mat('#c79aac',.7),(0,-.6-.4*ring,a))
    ball((x,y,.24),.05,mat('#e0c080'))
# raised garden beds on each side: hiding places stand on top
def bed(x0,x1):
    cx=(x0+x1)/2;w=x1-x0;box((cx,D-.95,.42),(w,1.8,.84),mat('#9c8f86',.95,.25,14),.1)
    for j in range(2):
        for i in range(6):box((x0+(i+.5+(j%2)*.0)*w/6,D-1.86,.2+j*.36),(w/6-.04,.1,.32),mat(stone[(i+j*2)%3],.95,.2,20),.05)
    box((cx,D-.95,.85),(w+.12,1.95,.1),mat('#8d6f58',.6,.08,20),.04)
    for i in range(int(w/.2)):
        x=x0+.1+i*.2;k=.1+.05*random.random();ball((x,D-1.98,.06+k*.6),(k,k*.8,k*1.1),mat(random.choice(['#6f8f74','#5f8069','#86a07c']),1,.4,25))
        if i%2:ball((x,D-2.05,.2),(.05,.04,.05),mat(random.choice(['#c79aac','#d8c08c','#b7a9cf']),.9))
bed(-4.85,-1.85);bed(1.85,4.85)
# big leaves and palms at the edges
def palm(x,y,z,n,l,c,up=.8):
    for i in range(n):
        a=i*2*pi/n+.3;p=[(x+cos(a)*l*t,y+sin(a)*l*t,z+l*(up*t*1.6-1.35*t*t)) for t in(0,.25,.5,.75,1)]
        tube(p,.02,mat(c))
        for k in range(1,9):
            t=k/8.5;b=(x+cos(a)*l*t,y+sin(a)*l*t,z+l*(up*t*1.6-1.35*t*t));w=.34*l*sin(pi*min(1,t+.12))
            for sg in(-1,1):tube([b,(b[0]-sin(a)*w*sg+cos(a)*.12,b[1]+cos(a)*w*sg+sin(a)*.12,b[2]-w*.35)],.024,mat(c,.8))
for x in(-5.9,5.9):
    cyl((x,3.4,.9),.1,1.9,mat('#8d7560',1,.4,20),0,r2=.07);palm(x,3.4,1.85,9,1.5,'#6f8f74')
for x in(-6.6,6.6):palm(x,.9,.1,9,1.5,'#5f8069',1.3)
for i in range(18):
    x=(-1 if i%2 else 1)*(5.4+random.random()*3.4);y=3.6+random.random()*3;k=.4+.35*random.random();ball((x,y,k*.6),(k,k,k),mat(['#5f8069','#6f8f74','#7d9b78'][i%3],1,.5,12))
# small lamps on posts and fireflies
for x,y in((-1.45,.4),(1.45,.4),(-5.3,-.6),(5.3,-.6)):cyl((x,y,.4),.03,.8,mat('#5e4f58',.6),0);ball((x,y,.88),.12,glow('#ffe2a8',2.6))
for i in range(34):ball((-6+random.random()*12,3+random.random()*5,.8+random.random()*2.6),.022,glow('#fff0b8',5))
sun((.6,.55,-.8),2.1,.25,'#ffe2c4');area((0,-6,5),(0,1,.8),5,430,'#ffeedd');area((0,3.5,4),(0,2.5,0),2.5,120,'#ffd9b0')
shot('/root/w/r3/garden.png')
