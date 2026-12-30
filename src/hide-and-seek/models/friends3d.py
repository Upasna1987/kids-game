# R, U and H are cut from hand-made drawings (drawings.py), so only their headbands are made here.
# The eleven modeled hiding friends without headbands (h_<k>.png) and the headbands alone (b_<k>.png)
import sys;AV2=sys.argv[1:];sys.argv=[sys.argv[0]]
import book
from book import *
def whisk(rx,z,y=-.42):
    for q in(-1,1):
        for k in(0,1):tube([(q*rx*.86,y,z-.02*k),(q*(rx+.19),y-.02,z+.07-.17*k)],.017,mat('#4a3552'))
def stone():
    g='#b9afa3';blob([((0,.02,.42),(.8,.6,.4)),((0,0,1.12),(.74,.6,.64)),((.3,.05,1.62),(.34,.3,.24)),((-.42,.05,1.5),(.3,.26,.2)),((-.66,.0,1.12),(.18,.2,.2))],g,.035,7,.5)
    tor((0,-.02,.64),.55,.13,gl('#1fa9d0'));blob([((.3,-.62,.42),(.14,.08,.28),(0,-.25,0))],'#1789ab',.025,4);Face((0,0,1.08),(.74,.6,.64)).draw(.31,.03,.165,'smile')
    for x,z,r in((-.55,.35,.07),(.62,.28,.06),(-.28,.22,.05)):ball((x,-.5+.25*abs(x),z),(r,.03,r*.8),mat('#8f857a'))
    for q in(-1,1):blob([((q*.36,-.32,.07),(.22,.26,.13))],'#8f857a',.03,4)
def body(k):
    if k=='C':return stone()
    FR[k](top=0)
    if k=='B':whisk(.8,.86)
    if k=='Z':whisk(.76,1.08)
    if k=='M':whisk(.5,1.02,-.62)
COL=dict(B='#e8412f',S='#ff8a1f',L='#f7b500',T='#3fa34d',M='#0fa3a3',F='#8fd0f5',N='#3b46c4',Z='#8b3fc9',P='#f0569a',C='#8d8478',D='#b45fd0',R='#19a9b8',U='#5a3fb0',H='#f2b807')
def band(k):
    tube([(-1.28+2.56*i/20,0,-.62+1.0*(1-(i/10-1)**2)) for i in range(21)],.14,gl(COL[k]))
    for i in range(1,20):
        if abs(i-10)>2:ball((-1.28+2.56*i/20,-.13,-.62+1.0*(1-(i/10-1)**2)),(.045,.02,.022),mat('#ffffff'),(0,(i-10)*.07,0))
    y=-.12
    if k=='B':disc((0,y,.62),.42,d=.16)
    if k=='S':
        for x,z,c in((-.5,.5,'#fff1dc'),(.5,.5,'#fff1dc'),(0,.68,'#ff7a1a')):ball((x,y,z),.3,gl(c))
    if k=='L':sunny((0,y,.72),.32)
    if k=='T':
        flower((0,y-.1,.66),.4,'#ffffff')
        for q in(-1,1):ball((q*.55,y,.5),(.32,.1,.15),gl('#3f8f4c'),(0,q*.35,0))
    if k=='M':
        for x in(-.36,-.18,.18,.36):tube([(x*.8,y-.1,.62),(x*1.3,y-.18,.3),(x*1.5,y-.18,-.02)],.085,gl('#7ce0d3'))
        ball((0,y,.66),(.55,.4,.16),gl('#0f7f86'));ball((0,y,.85),(.18,.18,.15),gl('#ff86ba'))
    if k=='F':
        blob([((-.36,y,.52),.29),((.36,y,.52),.29),((0,y,.72),.4)],'#ffffff',.03,5)
        for a in range(3):t=a*pi/3+pi/2;tube([(cos(t)*.24,y-.4,.72+sin(t)*.24),(-cos(t)*.24,y-.4,.72-sin(t)*.24)],.04,gl('#4c93c4'))
    if k=='N':
        for x,z,r in((0,.55,.32),(-.62,.4,.15),(.62,.4,.15)):blob([((x,y,z),r),((x,y,z+r*.85),r*.55),((x,y,z+r*1.45),r*.22)],'#4f7cff' if r>.2 else '#8fa7ff',.022,4,.12)
    if k=='Z':
        tube([(-.66,y-.1,.44),(.5,y-.1,.44)],.075,shiny(GO))
        for i in range(6):box((-.55+i*.19,y-.14,.44),(.07,.1,.38),gl('#ffffff'),.025)
        box((.62,y-.1,.52),(.3,.14,.52),shiny(GO),.09);ball((.62,y-.18,.4),(.07,.04,.07),mat('#8b3fc9'))
    if k=='P':
        poly([(-.78,.42),(.72,1.0),(-.1,.52)],(0,y-.1,0),.05,gl('#ffc4dc'),.015);poly([(-.1,.52),(.72,1.0),(.28,.18)],(0,y-.12,0),.05,gl('#ff9dc4'),.015);poly([(-.1,.52),(.72,1.0),(.0,.2)],(0,y-.2,0),.04,gl('#d94a88'),.01)
    if k=='C':
        ball((-.44,y,.46),(.32,.26,.24),gl('#9d9488',.6));ball((.44,y,.46),(.32,.26,.24),gl('#80776c',.6));ball((0,y-.06,.66),(.38,.3,.32),gl('#c2b8ab',.6));poly([(0,.24),(.16,0),(0,-.24),(-.16,0)],(0,y-.38,.66),.08,gl('#35b8e0',.1),.03)
    if k=='D':
        for x,c,r in((-.4,'#ff9ac6',-.35),(0,'#86d65c',0),(.4,'#a26ae0',.35)):crayon((x,y-.1,.6),.14,.48,c,r)
    if k=='R': # a shell with pearls
        for i in range(7):t=(i-3)*.3;tube([(0,y-.12,.3),(sin(t)*.36,y-.16,.36+cos(t)*.36),(sin(t)*.5,y-.1,.38+cos(t)*.52)],.085,gl('#ff9ec2'))
        ball((0,y-.24,.34),(.15,.12,.12),gl('#ffd3e2'))
        for x,z in((-.72,.36),(.72,.36),(-.98,.08),(.98,.08)):ball((x,y-.08,z),.13,gl('#fff6ea',.1))
    if k=='U': # a big blue flower with two small ones
        flower((0,y-.1,.66),.44,'#3f6fe8')
        for q in(-1,1):flower((q*.74,y-.06,.42),.24,'#5fc4e8')
    if k=='H': # hearts
        for x,z,c,z1 in((0,.66,'#ea3f5c',1),(-.68,.42,'#ff9ab0',.55),(.68,.42,'#ff9ab0',.55)):
            p=[(16*sin(t)**3/16*.42*z1,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16*.42*z1) for t in [i*pi/18 for i in range(36)]];poly(p,(x,y-.12,z),.16*z1,gl(c),.05*z1)
import lib
hi='hi' in AV2
for w in 'hb':
    for k in ([a for a in AV2 if a in COL] or COL):
        if w=='h' and k in 'RUH':continue
        R=(520 if hi else 240) if w=='h' else (400 if hi else 240);s=reset(R,R if w=='h' else int(R*76/120),56 if hi else 20,True);lib.M.clear();(body if w=='h' else band)(k)
        s.world.node_tree.nodes['Background'].inputs[1].default_value=.75
        if w=='h':e=math.radians(9);t=Vector((0,0,1.0));cam(t+Vector((0,-cos(e),sin(e)))*12,t,50,2.9)
        else:t=Vector((0,0,.27));cam(t+Vector((0,-12,.9)),t,50,3.0)
        area((-3.2,-4.5,5),(0,0,1),2.6,330 if w=='h' else 400,'#fff6ea');area((4,-3,2),(0,0,1),3,70,'#ffe3f2');area((0,3,4),(0,0,1.2),2,160);shot('/root/w/r3/%s_%s.png'%(w,k))
