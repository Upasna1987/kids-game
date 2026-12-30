
/* ---------- Stickers: our own friends as soft 3D pictures. Each is drawn once to a small canvas, so moving it is cheap. ---------- */
function castle(a,b,c){return R(8,52,28,64,3,a)+R(84,52,28,64,3,a)+R(30,66,60,50,0,b)+R(42,30,36,50,3,a)+P('M4 54 L22 22 L40 54z M80 54 L98 22 L116 54z',c)+P('M36 34 L60 0 L84 34z',c)+P('M30 66 h10 v-8 h10 v8 h20 v-8 h10 v8 h10 v10 H30z',b)+P('M48 116 V96 Q48 82 60 82 Q72 82 72 96 V116z','#5b3fa8')+C(68,102,2.5,'#ffd21f')+C(60,50,9,'#ffe3b3')+C(57,47,1.8,'#a5532a')+C(63,47,1.8,'#a5532a')+C(57,53,1.8,'#a5532a')+C(63,53,1.8,'#a5532a')+R(17,70,10,16,5,'#fff0b8')+R(93,70,10,16,5,'#fff0b8')+S('M12 108 H32 M88 108 H108 M42 76 H78');}
/* The pictures are our own 3D models, made with models/book.py and models/mkstick.py and kept in stick3d.json. t is how it sounds and feels. */
var STK={
fB:{n:'Button',t:'puffy'},
fS:{n:'Sock',t:'jelly'},
fL:{n:'Lumi',t:'foil'},
fT:{n:'Tuffet',t:'puffy'},
fM:{n:'Mop',t:'jelly'},
fF:{n:'Fluff',t:'puffy'},
fN:{n:'Nib',t:'jelly'},
fZ:{n:'Zippy',t:'glitter'},
fP:{n:'Pip',t:'foil'},
fC:{n:'Cobble',t:'glitter'},
fD:{n:'Dumdum',t:'puffy'},
rB:{n:'Queen Button',t:'puffy'},
rL:{n:'Princess Lumi',t:'glitter'},
rF:{n:'Princess Fluff',t:'puffy'},
rP:{n:'Princess Pip',t:'glitter'},
rZ:{n:'Princess Zippy',t:'jelly'},
rM:{n:'Queen Mop',t:'jelly'},
rN:{n:'King Nib',t:'foil'},
rC:{n:'Sir Cobble',t:'puffy'},
rD:{n:'Princess Dumdum',t:'glitter'},
gC:{n:'Castle',t:'puffy'},
gK:{n:'Crown',t:'foil'},
gW:{n:'Magic wand',t:'glitter'},
gG:{n:'Heart gem',t:'jelly'},
pL:{n:'Sunny Lumi',t:'foil'},
pT:{n:'Bloomy Tuffet',t:'puffy'},
pF:{n:'Snowy Fluff',t:'glitter'},
pN:{n:'Splashy Nib',t:'jelly'},
pP:{n:'Windy Pip',t:'puffy'},
pC:{n:'Rocky Cobble',t:'puffy'},
pD:{n:'Crayon Dumdum',t:'jelly'},
uU:{n:'Rainbow Unicorn',t:'glitter'},
uD:{n:'Baby Dragon',t:'jelly'},
uC:{n:'Cupcake Button',t:'puffy'},
uT:{n:'Teacup Zippy',t:'foil'},
xC:{n:'Rainbow Castle',t:'foil',rare:1},
xB:{n:'Golden Button',t:'glitter',rare:1},
xZ:{n:'Crystal Zippy',t:'jelly',rare:1},
xM:{n:'Moon Queen Mop',t:'foil',rare:1},
aP:{n:'Big Smile',t:'puffy'},
aY:{n:'Purple Face',t:'jelly'},
aS:{n:'Star Hand',t:'puffy'},
aE:{n:'Green Giggle',t:'jelly'},
aB:{n:'Blue Wink',t:'puffy'},
aG:{n:'Princess Bluebell',t:'jelly'},
aF:{n:'Sunshine Fish',t:'puffy'},
aW:{n:'Flutter Bug',t:'jelly'},
lM:{n:'Princess Mermaid',t:'puffy'},
lC:{n:'Stripy Cat',t:'jelly'},
lF:{n:'Flower Row',t:'puffy'},
lH:{n:'Two Hearts',t:'jelly'},
lR:{n:'Smiling Rainbow',t:'puffy'},
lT:{n:'Tall Tower',t:'jelly'},
lG:{n:'Garden Fish',t:'puffy'},
lV:{n:'Candy Heart',t:'jelly'},
jU:{n:'Honey',t:'puffy'},
jS:{n:'Sleepy Sun',t:'jelly'},
jM:{n:'Snowy Mountain',t:'puffy'},
jL:{n:'Diwali Lamp',t:'jelly'},
jH:{n:'Big Red Heart',t:'puffy'},
jF:{n:'Flower Friends',t:'jelly'}
};
/* Which friend a sticker belongs to, if any */
function owner(id){return /^[frp]/.test(id)?id.charAt(1):{xB:'B',xZ:'Z',xM:'M',uC:'B',uT:'Z',lM:'R',aG:'U',jU:'H'}[id]||'';}
/* Drawn one at a time with a short rest between, so a slow TV keeps answering the remote */
var SHOP={},ART=[];function nextArt(){var f=ART.shift();if(f)f();else nextArt.on=0;}
/* A canvas with the sticker on it. The first one drawn is kept and copied. */
function sticker(id,z,par,cls){var c=mk('stk '+(cls||''),'',par,'canvas'),m=SHOP[id];c.width=c.height=z>170?330:200;c.style.width=c.style.height=z+'px';
 function put(){try{c.getContext('2d').drawImage(m.c,0,0,c.width,c.height);}catch(e){}}
 if(m&&m.ok){put();return c;}if(!m){m=SHOP[id]={w:[]};m.c=document.createElement('canvas');m.c.width=m.c.height=330;var i=new Image();
  i.onload=function(){try{m.c.getContext('2d').drawImage(i,0,0,330,330);}catch(e){}m.ok=1;for(var j=0;j<m.w.length;j++)m.w[j]();m.w=[];setTimeout(nextArt,25);};i.onerror=function(){setTimeout(nextArt,25);};ART.push(function(){i.src=STICK3D[id];});if(!nextArt.on){nextArt.on=1;setTimeout(nextArt,0);}}
 m.w.push(put);return c;}
SND.puffy=[[420,160,0,.12,'sine'],[180,520,.12,.2,'sine']];SND.jelly=[[300,170,0,.1,'sine'],[170,340,.1,.1,'sine'],[340,210,.2,.1,'sine'],[210,380,.3,.16,'sine']];SND.fuzzy=[[190,150,0,.16,'sine'],[230,170,.16,.2,'sine']];SND.glitter=[[1568,1568,0,.18,'sine'],[2093,2093,.08,.18,'sine'],[2637,2637,.16,.35,'sine']];SND.foil=[[988,1319,0,.14],[1319,1976,.12,.35,'sine']];
function nameLine(id){return id.charAt(0)=='f'?'me'+id.charAt(1):'s_'+id;}
function squish(e,id){var k='sq';rem(e,k);void e.offsetWidth;add(e,k);tone(STK[id].t);setTimeout(function(){rem(e,k);},720);}

/* ---------- Winning stickers. Every fifth right answer or find, and every solved mystery. Nothing is ever taken away. ---------- */
function cleanBook(b){var r={own:{},pg:[[],[],[]],n:0},k,i,j,p;b=b||{};for(k in b.own||{})if(STK[k]&&b.own[k]>0)r.own[k]=Math.min(99,b.own[k]|0);r.n=(b.n|0)%5;for(i=0;i<3;i++){p=(b.pg||[])[i]||[];for(j=0;j<p.length&&j<PAGE;j++)if(p[j]&&r.own[p[j][0]])r.pg[i].push([p[j][0],p[j][1]|0,p[j][2]|0]);}if(b.old)r.old=cleanBook({own:b.own,pg:b.old}).pg;return r;}
var PAGE=24,won=[],popAt=0;
/* Family photos from earlier versions are cleared from this device. A photo on a player stays. */
['fam','pics','seen','famW','famL','pack'].forEach(function(k){delete SAVE[k];});save();
SAVE.stk=SAVE.stk||[];
function bookFor(i){var k,had=SAVE.stk[i],b=cleanBook(had);if(!had){b.own={fB:1,fF:1,gK:1};for(k in SAVE.got)if(STK['f'+k])b.own['f'+k]=1;}SAVE.stk[i]=b;}
(function(){for(var i=0;i<MAXP;i++)bookFor(i);})();
function me(){return turn;}
function draw1(i,k){var own=SAVE.stk[i].own,a=[],b=[],r=[],x;if(!k&&artOf(i)&&Math.random()<.5)return nextDraw(i);for(x in STK){if(STK[x].rare){r.push(x);continue;}if(isDraw(x)&&!fits(i,x))continue;if(x.charAt(0)=='f'&&!SAVE.got[x.charAt(1)])continue;(own[x]?b:a).push(x);}
 if(Math.random()<.1){x=r.filter(function(y){return !own[y];});return (x.length?x:r)[rnd((x.length?x:r).length)];}
 x=a.filter(function(y){return owner(y)==k;});if(x.length)return x[rnd(x.length)];if(a.length&&Math.random()<.8)return a[rnd(a.length)];return b.length?b[rnd(b.length)]:a[rnd(a.length)];}
/* The sticker pops up, then flies to the winner's corner. Big ones speak, small ones only make a sound. */
function give(i,k,large,fix){var id=fix||draw1(i,k),q=STK[id],b=SAVE.stk[i],t=new Date().getTime(),w=Math.max(0,popAt-t);b.own[id]=(b.own[id]||0)+1;won.push(id);save();popAt=t+w+(large?2700:1900);
 setTimeout(function(){if(cur!='play')return;var e=mk('won'+(large?' lg':'')+(q.rare?' rr':''),'',$('stage')),z=large?300:170,s;sticker(id,z,e);mk('','',e,'b').appendChild(document.createTextNode(q.n));s=e.firstChild;squish(s,id);if(q.rare){sfx('win');dash($('stage'),large?640:110,large?330:260,'C',7);}
  setTimeout(function(){e.style.webkitTransform=e.style.transform='translate('+(88-(large?640:105))+'px,'+(480+i*136-(large?330:215))+'px) scale(.12)';e.style.opacity=0;},large?2000:1300);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},large?2600:1900);},w);
 return w+(large?Math.max(2500,say(fix&&q.rare?['rare']:fix?['sticker']:[q.rare?'rare':'sticker',nameLine(id)])+300):0);}
function point(i){var b=SAVE.stk[i];if(++b.n>=5){b.n=0;give(i,'',false);}}

/* ---------- Sticker pages: three scenes for each child ---------- */
var SCENE=[
function(){var i,s=R(0,0,880,570,0,'#ffd3e6')+C(740,96,50,'#fff0b8')+E(160,110,90,28,'#fff')+E(230,90,60,26,'#fff')+E(560,70,80,24,'#fff')+P('M0 380 Q220 290 440 350 T880 330 V570 H0z','#8fd9a8');
 s+=G('translate(300 96) scale(2.35)',castle('#c9b6ff','#e3d9ff','#f0569a'))+P('M0 440 Q240 370 470 410 T880 400 V570 H0z','#4fb872')+P('M410 570 Q430 470 436 372 H446 Q470 470 520 570z','#ffe3b0');for(i=0;i<16;i++)s+=flower(30+(i*197)%820,440+(i*53)%115,['#fff','#ff8fb8','#ffd45e','#b9a4ff'][i%4],7);return s;},
function(){var i,c=['#ff7a7a','#ffb25e','#ffe26b','#7fd99a','#7db4ff','#b99aff'],s=R(0,0,880,570,0,'#8fdcf5');for(i=0;i<6;i++)s+=L('M'+(110+i*24)+' 470 A'+(330-i*24)+' '+(330-i*24)+' 0 0 1 '+(770-i*24)+' 470',c[i],25);
 for(i=0;i<7;i++)s+=E(60+i*130,470+(i%2)*14,95,42,'#fff');s+=R(0,480,880,90,0,'#fff')+E(180,300,96,26,'#fff')+E(720,250,90,24,'#fff')+E(440,390,110,26,'#fff');for(i=0;i<12;i++)s+=star(30+(i*151)%830,40+(i*67)%190,9,'#fff');return s;},
function(){var i,s=R(0,0,880,570,0,'#241a63')+C(690,120,62,'#ffeaa0')+C(664,104,10,'#efd07a')+C(712,144,14,'#efd07a');for(i=0;i<46;i++)s+=C(12+(i*173)%860,14+(i*97)%360,1.5+(i%3),'#fff','opacity=".85"');for(i=0;i<8;i++)s+=star(60+(i*211)%800,50+(i*83)%260,9,'#ffd21f');
 return s+P('M0 420 Q200 330 420 400 T880 380 V570 H0z','#5b3fa8')+P('M0 480 Q260 420 500 470 T880 450 V570 H0z','#8b6fe0')+P('M120 440 l16 -54 l18 54z M160 446 l12 -36 l14 36z M640 424 l18 -62 l20 62z M690 428 l12 -38 l14 38z','#8fdcf5')+P('M120 440 l16 -54 l2 54z M640 424 l18 -62 l2 62z','#d6fbf3');}];
var hold=null,bk={kid:0,sc:0,at:0};
/* Every child has their own book. With two or more players the book is always chosen first, and an open book only ever shows and moves that child's stickers. */
function album(){var a=kids(),c,f,b,w;if(a.length<2){openBook(0);return;}w=me();c=card('who','<h2>Whose sticker book?</h2>');
 f=cards(c,a.length,150,function(b,i){key(b,i+1);mk('ph','',b).appendChild(face(a[i]));label(b,nameOf(i));b.go=function(){uncard();openBook(i);};});
 b=btn('pill','Back',c,540,604,'Back',back);b.style.width='200px';focusOn(f[w]||f[0],true);again=function(){say(['whosebook']);};again();}
function openBook(i){bk.kid=i;bk.at=0;bk.sc=0;show('album');drawBook();say(['page']);}
function left(b){var u={},i,j,a=[],k;for(i=0;i<3;i++)for(j=0;j<b.pg[i].length;j++)u[b.pg[i][j][0]]=(u[b.pg[i][j][0]]||0)+1;for(k in b.own)if(STK[k]&&b.own[k]>(u[k]||0))a.unshift([k,b.own[k]-(u[k]||0)]);return a;}
function drawBook(want){var h=$('album'),b=SAVE.stk[bk.kid],a=kids(),i,e,t=left(b),n=0,k,f=null,pg=b.pg[bk.sc],pages=Math.max(1,Math.ceil(t.length/6));hold=null;foc=null;if(bk.at>=pages)bk.at=pages-1;h.innerHTML='';
 mk('bg',svg(1280,720,R(0,0,1280,720,0,['#e84f8a','#0f9a94','#7a5bd0','#d98a1f'][bk.kid])+R(946,116,294,570,34,'#fff6e0')),h);e=mk('scene',svg(880,570,SCENE[bk.sc]()),h);
 btn('ico',HOUSE,h,34,20,'Back to the house',back);
 e=mk('mine','',h);if(a[bk.kid])mk('ph','',e).appendChild(face(a[bk.kid]));k=a.length?nameOf(bk.kid):'My stickers';e=mk('','',e,'b');e.style.fontSize=Math.min(34,Math.floor(255/k.length))+'px';e.appendChild(document.createTextNode(k));
 if(a.length>1){e=btn('pill','Other book',h,410,26,'Other book',album);e.style.width='180px';}
 e=btn('pill','Next page',h,604,26,'Next page',function(){bk.sc=(bk.sc+1)%3;drawBook('next');});e.id='next';e.style.width='190px';
 e=btn('pill','Friends',h,810,26,'Friends',shelf);e.style.width='170px';for(k in b.own)n+=b.own[k];mk('cnt',n+' sticker'+(n==1?'':'s'),h);
 for(i=0;i<pg.length;i++)(function(p,i){var q=btn('put','',h,40+p[1]-65,116+p[2]-65,STK[p[0]].n,function(){grab(p[0],i,q);});sticker(p[0],130,q);if(want===i)f=q;})(pg[i],i);
 for(i=0;i<6&&bk.at*6+i<t.length;i++)(function(p,i){var q=btn('tr','',h,960+(i%2)*138,130+Math.floor(i/2)*150,STK[p[0]].n,function(){if(pg.length>=PAGE){say(['full']);squish(q.firstChild,p[0]);return;}grab(p[0],-1,q);});sticker(p[0],124,q);if(p[1]>1)mk('x','x'+p[1],q);key(q,i+1);if(!f&&(want===undefined||want==='tray'))f=q;})(t[bk.at*6+i],i);
 if(!t.length)mk('none','All your stickers are on your pages! You can move them.',h);
 if(pages>1){e=btn('pill','More',h,960,598,'More stickers',function(){bk.at=(bk.at+1)%pages;drawBook('more');});e.id='more';e.style.width='116px';e.style.background='#ffd21f';}
 k=b.pg.some(function(g){return g.length;});if(k||b.old){e=btn('pill',k?'All back':'Undo',h,pages>1?1086:1018,598,k?'Put all stickers back':'Put them back how they were',k?allBack:undoBack);e.id='allb';e.style.width='146px';if(!k)e.style.background='#ffd21f';}
 mk('zone','<div>Put back here</div>',h).id='zone';mk('tip','Arrows move it. OK sticks it.',h).id='tip';
 if(typeof want=='string'&&want!='tray')f=$(want);focusOn(f||navs()[1],true);}
/* Takes every sticker off this child's pages, ready for a fresh start. Undo stays until a new sticker is placed. */
function allBack(){var b=SAVE.stk[bk.kid];b.old=b.pg;b.pg=[[],[],[]];save();bk.at=0;drawBook('allb');sfx('pop');$('tip').innerHTML='Oops? Press Undo.';say(['allback']);}
function undoBack(){var b=SAVE.stk[bk.kid];if(!b.old)return;b.pg=b.old;delete b.old;save();bk.at=0;drawBook('allb');sfx('good');say(['undone']);}
/* A sticker in the hand: arrows or the pointer move it, OK sticks it down. It is saved only when it lands, so leaving loses nothing. */
function grab(id,from,el){var h=$('album'),p=from<0?null:SAVE.stk[bk.kid].pg[bk.sc][from],e=mk('held','',h),o={id:id,from:from,x:p?p[1]:440,y:p?p[2]:300,tray:false};sticker(id,150,e);squish(e.firstChild,id);say([nameLine(id),'t_'+STK[id].t]);
 el.style.visibility=from<0?'':'hidden';if(foc)rem(foc,'foc');foc=null;add(h,'hold');
 function draw(){var x=o.tray?1093:40+o.x,y=o.tray?400:116+o.y,s='translate('+(x-75)+'px,'+(y-75)+'px)';e.style.webkitTransform=e.style.transform=s;if(o.tray)add($('zone'),'hot');else rem($('zone'),'hot');}
 function lim(){o.x=Math.max(65,Math.min(815,o.x));o.y=Math.max(65,Math.min(505,o.y));}
 o.move=function(dx,dy){if(o.tray){if(dx<0){o.tray=false;o.x=815;}}else if(dx>0&&o.x>=815)o.tray=true;else{o.x+=dx*42;o.y+=dy*42;lim();}draw();};
 o.to=function(cx,cy){var r=$('stage').getBoundingClientRect(),s=r.width/1280,x=(cx-r.left)/s,y=(cy-r.top)/s;o.tray=x>932;if(!o.tray){o.x=Math.round(x-40);o.y=Math.round(y-116);lim();}draw();};
 o.drop=function(){var g=SAVE.stk[bk.kid].pg[bk.sc],at;if(from>=0)g.splice(from,1);if(!o.tray){g.push([id,o.x,o.y]);delete SAVE.stk[bk.kid].old;}at=g.length-1;var ok=save(),put=!o.tray,q;rem(h,'hold');drawBook(from<0||!put?'tray':at);if(put){q=h.querySelectorAll('.put')[at];squish(q.firstChild,id);dash(h,40+g[at][1],100+g[at][2],'C',STK[id].rare?6:3);}else sfx('pop');if(!ok)$('album').querySelector('.cnt').innerHTML='Not saved';};
 o.undo=function(){rem(h,'hold');drawBook(from<0?'tray':from);};
 hold=o;draw();}

/* The tile in the house shows the newest stickers */
function homeStickers(b){var a=[],i,k,j=me(),o;for(i=0;i<2&&!a.length;i++){o=SAVE.stk[(j+i)%MAXP].own;for(k in o)if(STK[k])a.unshift(k);}for(i=0;i<3&&i<a.length;i++){var c=sticker(a[i],72,b,'tile');c.style.left=(116+i*58)+'px';c.style.top=(8+(i%2)*8)+'px';}}

/* ---------- Now and then a rare sparkly friend rustles where nobody should be ---------- */
function rareTime(){var w=typeof SAVE.rareW=='number'?SAVE.rareW:1+rnd(2);SAVE.rareW=w>0?w-1:3+rnd(3);save();return w<=0;}
function rareHide(){var a=[],x,i=rnd(8),s=spots[i],id;for(x in STK)if(STK[x].rare&&x!=SAVE.rareL)a.push(x);a=mix(a).sort(function(p,q){var o=SAVE.stk[me()].own;return (o[p]||0)-(o[q]||0);});id=a[0];SAVE.rareD=SAVE.rareD?0:1;if(!SAVE.rareD)id=nextDraw(me());else SAVE.rareL=id;save();busy=true;clue(T('Shh! What was that?'));
 again=function(){say(['shh']);add(s.el,'wig');setTimeout(function(){rem(s.el,'wig');},520);};
 again();after(900,function(){add(s.el,'wig');});after(1500,function(){rem(s.el,'wig');target=i;mode='peek';busy=false;clue(T('Who is hiding there?'));first();});
 MISSION.hit=function(){busy=true;mode='';s.cr.innerHTML='';sticker(id,114,s.cr);add(s.el,'pop');sfx('pop');power('C',$('play'),pos[i][0]+85,pos[i][1]-10);after(1100,function(){rareCard(id,function(){var d=duo();group().forEach(function(j){var o=SAVE.stk[j].own;var n=isDraw(id)?nextDraw(j):id;if(j!=me())o[n]=(o[n]||0)+1;});d=d?say(['surp']):0;after(Math.max(d,give(me(),'',true,id))+200,function(){mission();});});});};}
function rareCard(id,cb){var c=card('ask solo','<h2></h2>'),j;c.firstChild.appendChild(document.createTextNode(STK[id].n+'!'));sticker(id,400,c);focusOn(btn('hear',EAR,c,1048,14,'Hear it again',function(){again();}),true);sfx('win');for(j=0;j<4;j++)dash($('over'),200+j*290,200+(j%2)*130,['C','L','T','B'][j],5);
 var l=isDraw(id)?['dr_look',nameLine(id),drawLine(me(),id)]:['glint',nameLine(id)];again=function(){say(l);};after(Math.max(3200,say(l)+500),function(){uncard();cb();});}

/* ---------- The puppy sniffs its way to the right place ---------- */
function sniff(i,cb){var q=pos[i]||[600,500],x=Math.max(20,q[0]-150),y=q[1]<400?q[1]+42:q[1]+44,e=mk('pup',svg(220,150,puppy()),$('play'));busy=true;
 function at(a,b){e.style.webkitTransform=e.style.transform='translate('+a+'px,'+b+'px)';}
 at(-260,560);say(['puppy']);after(60,function(){at(Math.max(20,x-120),560);});after(1250,function(){at(x,y);});after(2000,function(){tone('woof');add(e,'yap');busy=false;cb();});
 setTimeout(function(){e.style.opacity=0;},4300);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},4700);}
SND.woof=[[320,150,0,.13,'square'],[360,150,.24,.15,'square']];

if(location.hash=='#play'&&window.history.replaceState)try{history.replaceState(null,'','#house');}catch(e){}
fit();title();
