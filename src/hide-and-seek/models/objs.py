import sys;sys.path.insert(0,'/root/w/r3')
from lib import *
pi=math.pi;fab=lambda c:mat(c,1,.3,90);wood=lambda c:mat(c,.5,.05,18)
def spiral(x,y,z,R,c,d):
    cyl((x,0,z),R,1.15,fab(c),.09,(pi/2,0,0));tube([(x+math.cos(t*.45)*(R*.86)*(1-t/34),-.585,z+math.sin(t*.45)*(R*.86)*(1-t/34)) for t in range(33)],.026,mat(d,1))
def rolls():
    spiral(-.45,0,.44,.44,'#4f9aa8','#2f6a78');spiral(.45,0,.44,.44,'#c98a5a','#8f5730');spiral(0,0,1.2,.44,'#b0607a','#7d3a52')
def petal():
    n=8
    for i in range(n):
        a=i*2*pi/n+.2;ball((math.cos(a)*.5,.0,.83+math.sin(a)*.5),(.38,.2,.27),fab('#c76f4e' if i%2 else '#d38560'),(0,-a,0))
    ball((0,-.12,.83),(.34,.2,.34),mat('#e0b25a',1,.4,60))
    for i in range(9):ball((math.cos(i*.7)*.2*(i>0),-.32,.83+math.sin(i*.7)*.2*(i>0)),.03,mat('#8a5a30'))
def pillows():
    for z,c,r in((.26,'#5f83a8',.05),(.72,'#bf6f8c',-.09),(1.16,'#d5a951',.06)):cushion((0,0,z),(1.72-z*.18,1.25,.66),fab(c),(0,0,r))
    ball((0,-.05,1.5),(.07,.07,.04),mat('#8a5a30'))
def books():
    z=0
    for h,w,c,r,x in((.36,1.62,'#6a5596',.04,0),(.32,1.5,'#c98f3f',-.06,.03),(.34,1.56,'#3f8577',.05,-.03),(.34,1.34,'#b6574a',-.08,.04)):
        g=lambda dx,dy,dz,sx,sy,sz,m,b:box((x+dx*math.cos(r)-dy*math.sin(r),dx*math.sin(r)+dy*math.cos(r),z+dz),(sx,sy,sz),m,b,(0,0,r))
        g(0,0,.03,w,1.1,.06,mat(c,.7),.02);g(0,0,h-.03,w,1.1,.06,mat(c,.7),.02);g(-w/2+.03,0,h/2,.07,1.1,h,mat(c,.7),.03);g(.02,.0,h/2,w-.12,1.02,h-.1,mat('#ecdfc6',1,.3,8),.01)
        g(-.05,-.553,h/2,w*.86,.012,h-.14,mat('#ecdfc6',1),.0);g(-w*.28,-.0,h/2,.1,1.108,h+.004,mat('#e5c98a',.6),.0);z+=h
def tent():
    n=48;me=bpy.data.meshes.new('t');vs=[];fs=[];rows=[(1.72,.03),(1.35,.36),(1.0,.66),(.6,.8),(.25,.86),(.0,.88)]
    for z,r in rows:
        for i in range(n):
            a=i*2*pi/n;k=1+.045*math.cos(a*9)*(r>.3);vs.append((r*k*math.cos(a),r*k*.8*math.sin(a),z))
    for j in range(len(rows)-1):
        for i in range(n):
            a=(i+.5)*2*pi/n;f=(a-1.5*pi);
            if j>=2 and abs(f)<.36-.02*(5-j)*0:continue
            fs.append((j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n))
    me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o);fin(o,fab('#b96a86'),0,2);m=o.modifiers.new('k','SOLIDIFY');m.thickness=.04
    ball((0,.1,.45),(.62,.42,.5),mat('#4a2c44',1))
    for i in range(26):
        a=i*2*pi/26;ball((.72*math.cos(a),.585*math.sin(a),.98),(.075,.05,.09),mat('#ead9bd',1))
    ball((0,0,1.76),.07,mat('#d5a951',.4))
    cushion((0,-.75,.09),(.62,.42,.24),fab('#d5a951'))
def chair():
    c=fab('#5e8c72');d=fab('#6f9c80')
    box((0,.36,.86),(1.36,.42,1.3),c,.2);box((0,-.05,.36),(1.2,.95,.44),c,.12);box((0,-.12,.62),(1.0,.86,.26),d,.12)
    for x in(-.7,.7):box((x,-.03,.52),(.34,1.05,.74),c,.16)
    for x in(-.68,.68):
        for y in(-.4,.4):cyl((x,y,.07),.055,.16,wood('#6f4e36'),.01)
    cushion((0,-.02,.98),(.72,.72,.34),fab('#d08a5e'),(pi/2-.25,0,0))
def basket():
    for i in range(8):
        z=.09+i*.125;r=.62+.024*i
        for k in range(30):
            a=k*2*pi/30+(i%2)*pi/30;ball((r*math.cos(a),r*.82*math.sin(a),z),(.085,.05,.066),wood('#a87647' if k%2 else '#b98654'),(0,0,a+pi/2))
    cyl((0,0,.5),.58,.98,wood('#7d5432'),0,r2=.74).scale=(1,.82,1);t=tor((0,0,1.08),.83,.075,wood('#99683c'));t.scale=(1,.82,1)
    for x,y,z,r,c,e in((-.36,-.05,1.2,.34,'#b9607c','#93405c'),(.34,-.08,1.18,.32,'#4a8f86','#2f6d66'),(.0,.2,1.36,.34,'#d5a951','#b0832f')):
        ball((x,y,z),r,fab(c))
        for k in range(5):tor((x,y,z),r*.985,.022,mat(e if k%2 else c,1),(k*.62+.3,k*.5,k*.9))
def chest():
    w=wood('#7d5a8e');g=mat('#d5a951',.4)
    box((0,0,.46),(1.62,1.0,.84),w,.05)
    for x in(-.55,.55):box((x,0,.46),(.12,1.03,.87),g,.02)
    c=cyl((0,.09,.93),.5,1.62,w,.04,(0,pi/2,0));c.scale=(.86,1,1);
    for x in(-.55,.55):
        c=cyl((x,.09,.93),.525,.12,g,.02,(0,pi/2,0));c.scale=(.86,1,1)
    box((0,-.02,.9),(1.68,1.06,.08),g,.03)
    p=[(math.cos(i*pi/5+pi/2)*(.24 if i%2==0 else .11),math.sin(i*pi/5+pi/2)*(.24 if i%2==0 else .11)) for i in range(10)];poly(p,(0,-.54,.47),.07,mat('#ecdfc6',.7),.02)
    for x in(-.7,.7):cyl((x,-.38,.04),.09,.1,w,.02)
A=dict(rolls=rolls,petal=petal,pillows=pillows,books=books,tent=tent,chair=chair,basket=basket,chest=chest)
hi='hi' in sys.argv
for n in ([a for a in sys.argv[1:] if a in A] or A):
    s=reset(432 if hi else 260,432 if hi else 260,120 if hi else 40,True);M.clear();A[n]()
    bpy.ops.mesh.primitive_plane_add(size=30);bpy.context.object.is_shadow_catcher=True
    # frame: 2.9 units wide, the floor line of the front edge sits 12% above the bottom
    e=math.radians(13);d=14;t=Vector((0,0,1.0));cam(t+Vector((0,-math.cos(e),math.sin(e)))*d,t,50,2.9)
    sun((.62,.5,-1),3.0,.35);area((-3,-4,4.5),(0,0,.7),3,190,'#fff3e2');shot('/root/w/r3/o_%s.png'%n)
