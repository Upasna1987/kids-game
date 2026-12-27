
/* ---------- Stickers: our own friends in five textures. Each is drawn once to a small canvas, so moving it is cheap. ---------- */
function crown(c,g){return P('M28 40 L22 8 L42 24 L60 0 L78 24 L98 8 L92 40z',c)+R(28,34,64,12,5,g)+C(22,8,5,g)+C(60,1,6,g)+C(98,8,5,g)+C(44,40,3.5,'#fff')+C(60,40,4.5,'#19c3c9')+C(76,40,3.5,'#fff');}
function tiara(c){return L('M24 44 Q60 10 96 44',c,8)+flower(60,18,c,8)+C(38,31,5,'#fff')+C(82,31,5,'#fff');}
function onHead(k,s){var w=WEAR[k];return G('translate('+(w[0]-13*w[2])+' '+(w[1]-6-14*w[2])+') scale('+w[2]*1.22+')',s);}
function cape(c){return P('M28 44 Q60 30 92 44 L118 112 Q104 122 92 114 Q76 124 60 115 Q44 124 28 114 Q16 122 2 112z',c)+L('M3 111 Q16 121 28 113 Q44 123 60 114 Q76 123 92 113 Q104 121 117 111','#fff',6);}
function clasp(c){return L('M36 74 Q60 90 84 74','#ffd21f',4)+C(60,82,7,c)+C(60,82,3,'#fff');}
function gown(a,b){var i,s=P('M30 84 Q60 72 90 84 L116 114 Q106 124 95 116 Q84 126 72 118 Q60 126 48 118 Q36 126 25 116 Q14 124 4 114z',a);for(i=0;i<3;i++)s+=L('M'+(40+i*20)+' 86 L'+(26+i*34)+' 112',b,4);return s+P('M60 84 L44 76 V92z M60 84 L76 76 V92z',b)+C(60,84,5,'#fff')+C(20,106,3,'#fff')+C(44,108,3,'#fff')+C(76,108,3,'#fff')+C(100,106,3,'#fff');}
function wand(c){return L('M112 96 L104 60','#8a5a34',5)+star(102,48,17,c)+C(102,49,4,'#fff');}
function shield(){return P('M84 72 H116 V94 Q114 110 100 118 Q86 110 84 94z','#19a7ce')+P('M88 76 H100 V113 Q89 106 88 94z','#8fdcf5')+star(100,93,9,'#ffd21f');}
function castle(a,b,c){return R(8,52,28,64,3,a)+R(84,52,28,64,3,a)+R(30,66,60,50,0,b)+R(42,30,36,50,3,a)+P('M4 54 L22 22 L40 54z M80 54 L98 22 L116 54z',c)+P('M36 34 L60 0 L84 34z',c)+P('M30 66 h10 v-8 h10 v8 h20 v-8 h10 v8 h10 v10 H30z',b)+P('M48 116 V96 Q48 82 60 82 Q72 82 72 96 V116z','#5b3fa8')+C(68,102,2.5,'#ffd21f')+C(60,50,9,'#ffe3b3')+C(57,47,1.8,'#a5532a')+C(63,47,1.8,'#a5532a')+C(57,53,1.8,'#a5532a')+C(63,53,1.8,'#a5532a')+R(17,70,10,16,5,'#fff0b8')+R(93,70,10,16,5,'#fff0b8')+S('M12 108 H32 M88 108 H108 M42 76 H78');}
function royal(k,back,front){return function(){return back+CAST[k].d()+front+(royal.top[k]?onHead(k,royal.top[k]):'');};}
royal.top={B:crown('#ffc629','#ff9f1c'),M:crown('#ff86ba','#f0569a'),N:crown('#ffc629','#ff9f1c'),L:tiara('#f0569a'),F:tiara('#8b3fc9'),P:tiara('#ffc629'),D:tiara('#ffc629'),Z:crown('#8fdcf5','#19a7ce')};
/* A power picture: the friend in front of its own element */
function burst(k,back,m){return function(){var i,s=back,p=[[-8,-8],[90,-10],[-12,72],[92,74]];s+=G('translate(12 12) scale(.8)',CAST[k].d());for(i=0;i<4;i++)s+=G('translate('+p[i][0]+' '+p[i][1]+') scale('+(m||.9)+')',TR[k](i));return s;};}
function ring(n,r,f){var i,a,s='';for(i=0;i<n;i++){a=i*6.2832/n;s+=G('translate('+(60+r*Math.cos(a)).toFixed(1)+' '+(60+r*Math.sin(a)).toFixed(1)+') rotate('+(a*57.296+90).toFixed(0)+')',f(i));}return s;}
var STK={
fB:{n:'Button',t:'puffy'},fS:{n:'Sock',t:'jelly'},fL:{n:'Lumi',t:'foil'},fT:{n:'Tuffet',t:'fuzzy'},fM:{n:'Mop',t:'fuzzy'},fF:{n:'Fluff',t:'puffy'},fN:{n:'Nib',t:'jelly'},fZ:{n:'Zippy',t:'glitter'},fP:{n:'Pip',t:'foil'},fC:{n:'Cobble',t:'glitter'},fD:{n:'Dumdum',t:'fuzzy'},
rB:{n:'Queen Button',t:'puffy',a:royal('B',cape('#8b3fc9'),clasp('#8b3fc9'))},
rL:{n:'Princess Lumi',t:'glitter',a:royal('L','',gown('#ff86ba','#e84f8a')+wand('#ffd21f'))},
rF:{n:'Princess Fluff',t:'puffy',a:royal('F','',gown('#b9a4ff','#8b3fc9')+wand('#ff86ba'))},
rP:{n:'Princess Pip',t:'glitter',a:royal('P','',gown('#ffd45e','#ff9f1c'))},
rZ:{n:'Princess Zippy',t:'jelly',a:royal('Z','',gown('#7be0d2','#0fa3a3')+wand('#ffd21f'))},
rM:{n:'Queen Mop',t:'fuzzy',a:royal('M',cape('#e84f8a'),clasp('#e84f8a'))},
rN:{n:'King Nib',t:'foil',a:royal('N',cape('#e8412f'),clasp('#e8412f'))},
rC:{n:'Sir Cobble',t:'puffy',a:royal('C',cape('#2c6bed'),shield())},
rD:{n:'Princess Dumdum',t:'glitter',a:royal('D','',gown('#ffd45e','#f0569a')+wand('#6fce4a'))},
gC:{n:'Castle',t:'puffy',a:function(){return castle('#ff9ec4','#ffd3e6','#8b3fc9');}},
gK:{n:'Crown',t:'foil',a:function(){return G('translate(0 26) scale(1 1.7)',crown('#ffc629','#ff9f1c'));}},
gW:{n:'Magic wand',t:'glitter',a:function(){return L('M44 112 L64 62','#8b3fc9',10)+P('M58 78 q-26 -8 -30 14 q18 4 30 -14z M58 78 q18 16 34 2 q-12 -16 -34 -2z','#f0569a')+star(70,40,38,'#ffd21f')+C(70,42,9,'#fff');}},
gG:{n:'Heart gem',t:'jelly',a:function(){return P('M60 112 Q4 72 8 38 Q18 2 60 30 Q102 2 112 38 Q116 72 60 112z','#f0569a')+P('M60 112 L34 46 L60 30 L86 46z','#ff86ba')+P('M34 46 L8 40 Q16 12 38 18 L60 30z','#ffb3d3')+L('M34 46 H86 L60 112z','#fff',2.5);}},
pL:{n:'Sunny Lumi',t:'foil',a:burst('L',ring(12,46,function(i){return P('M-11 8 L0 -20 L11 8z',i%2?'#ffd21f':'#ff9f1c');})+C(60,60,48,'#ffe98a'))},
pT:{n:'Bloomy Tuffet',t:'fuzzy',a:burst('T',ring(8,42,function(i){return E(0,0,19,24,i%2?'#ff8fb8':'#ffd3e6');})+C(60,60,44,'#fff0b8'))},
pF:{n:'Snowy Fluff',t:'glitter',a:burst('F',ring(6,30,function(){return L('M0 30 V-32 M-11 -26 L0 -14 L11 -26','#4c93c4',8);})+C(60,60,42,'#cdeeff'))},
pN:{n:'Splashy Nib',t:'jelly',a:burst('N',P('M60 -12 Q118 52 114 78 Q106 124 60 124 Q14 124 6 78 Q2 52 60 -12z','#8fdcf5'))},
pP:{n:'Windy Pip',t:'puffy',a:burst('P',C(60,60,56,'#d6fbf3')+L('M14 40 Q60 0 100 34 M8 66 Q20 110 70 112 M112 56 Q116 92 88 106','#36c2a4',7))},
pC:{n:'Rocky Cobble',t:'puffy',a:burst('C',P('M4 70 L18 24 L52 2 L94 14 L118 58 L106 104 L60 122 L18 108z','#e9bd84')+P('M4 70 L18 24 L46 46 L34 90z M94 14 L118 58 L90 60z','#d9a05a'))},
pD:{n:'Crayon Dumdum',t:'fuzzy',a:burst('D',P('M2 24 L30 8 L34 20 L70 0 L72 14 L112 4 L98 34 L120 50 L104 66 L122 92 L96 96 L98 120 L66 108 L44 124 L36 106 L4 112 L16 84 L-4 66 L14 48z','#ffe98a'))},
xC:{n:'Rainbow Castle',t:'foil',rare:1,a:function(){var i,c=['#e0302b','#ff8a1f','#ffd21f','#35a24a','#2c6bed'],s='';for(i=0;i<5;i++)s+=L('M'+(-4+i*7)+' 74 A'+(64-i*7)+' '+(64-i*7)+' 0 0 1 '+(124-i*7)+' 74',c[i],8);return s+G('translate(18 32) scale(.7)',castle('#8fdcf5','#d6fbf3','#f0569a'));}},
xB:{n:'Golden Button',t:'glitter',rare:1,tint:'.55 .55 .2 0 .22  .42 .42 .15 0 .1  .1 .1 .05 0 0',a:royal('B',cape('#c98744'),clasp('#fff'))},
xZ:{n:'Crystal Zippy',t:'jelly',rare:1,tint:'.62 .3 .1 0 -.05  .2 .8 .2 0 -.02  .1 .3 .75 0 .14',a:royal('Z','',gown('#ffffff','#8fdcf5')+wand('#ffffff'))},
xM:{n:'Moon Queen Mop',t:'foil',rare:1,a:function(){return P('M78 -8 A66 66 0 1 0 122 96 A56 56 0 0 1 78 -8z','#ffe98a')+star(108,18,13,'#ffd21f')+star(116,52,8,'#fff')+G('translate(8 14) scale(.86)',CAST.M.d()+gown('#5b3fa8','#ffd21f')+onHead('M',crown('#ffc629','#ff9f1c')));}}
};
(function(){for(var k in STK)if(k.charAt(0)=='f')STK[k].a=(function(c){return function(){return CAST[c].d();};})(k.charAt(1));})();
/* Which friend a sticker belongs to, if any */
function owner(id){return /^[frp]/.test(id)?id.charAt(1):{xB:'B',xZ:'Z',xM:'M'}[id]||'';}
function stickerSvg(id){var q=STK[id],t=q.t,a=q.a(),i,s,d='',n=7,sd=id.charCodeAt(0)*31+id.charCodeAt(1)*17;function r(m){sd=(sd*1103+12345)%65521;return sd%m;}
 var tint=q.tint?'<feColorMatrix in="SourceGraphic" values="'+q.tint+'  0 0 0 1 0" result="g"/>':'<feOffset in="SourceGraphic" result="g"/>',
  fz=t=='fuzzy'?'<feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="4" result="z"/><feDisplacementMap in="g" in2="z" scale="6" xChannelSelector="R" yChannelSelector="G" result="g"/>':'',
  up={puffy:[6,7,1.05,18],jelly:[8,9,1.5,34],fuzzy:[5,2,.25,6],glitter:[3,3,.6,16],foil:[2,3,.9,14]}[t],
  f='<filter id="b" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">'+tint+fz+'<feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="al"/><feGaussianBlur in="al" stdDeviation="'+up[0]*.55+'" result="bl"/><feDiffuseLighting in="bl" surfaceScale="'+up[1]*.7+'" diffuseConstant="1.25" lighting-color="#fff" result="df"><feDistantLight azimuth="235" elevation="56"/></feDiffuseLighting><feComposite in="g" in2="df" operator="arithmetic" k1=".75" k2=".3" result="m"/><feSpecularLighting in="bl" surfaceScale="'+up[1]+'" specularConstant="'+up[2]+'" specularExponent="'+up[3]+'" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting><feComposite in="sp" in2="al" operator="in" result="sp"/><feComposite in="m" in2="sp" operator="arithmetic" k2="1" k3="'+(t=='fuzzy'?.4:.85)+'" result="l"/><feComposite in="l" in2="al" operator="in"/></filter>',
  edge=q.rare?'#ffd21f':t=='jelly'?'#e6fbff':'#fff',
  o='<filter id="o" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4.2"/><feComponentTransfer result="w"><feFuncA type="linear" slope="18" intercept="-1.6"/></feComponentTransfer><feGaussianBlur in="w" stdDeviation="2.5"/><feOffset dy="3"/><feComponentTransfer result="s"><feFuncA type="linear" slope=".38"/></feComponentTransfer><feFlood flood-color="'+edge+'"/><feComposite in2="w" operator="in" result="e"/><feMerge><feMergeNode in="s"/><feMergeNode in="e"/></feMerge></filter>',
  w='<filter id="w"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter><mask id="m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160"><g filter="url(#w)">'+a+'</g></mask>';
 if(t=='glitter'||q.rare)for(i=0;i<(q.rare&&t!='glitter'?70:190);i++){s=.7+r(16)/10;d+=C(r(150)-15,r(150)-15,s,['#fff','#fff','#fff3b0','#ffc1dc','#c9f1ff'][r(5)],'opacity=".'+(5+r(5))+'"');}
 if(t=='glitter')for(i=0;i<7;i++){var x=r(120),y=r(120),z=4+r(4);d+=P('M'+x+' '+(y-z)+' L'+(x+z*.25)+' '+(y-z*.25)+' L'+(x+z)+' '+y+' L'+(x+z*.25)+' '+(y+z*.25)+' L'+x+' '+(y+z)+' L'+(x-z*.25)+' '+(y+z*.25)+' L'+(x-z)+' '+y+' L'+(x-z*.25)+' '+(y-z*.25)+'z','#fff');}
 if(t=='foil'){d+=R(-20,-20,160,160,0,'url(#rb)','opacity=".2"');for(i=0;i<5;i++)d+=P('M'+(-30+i*36)+' 140 L'+(30+i*36)+' -20 h'+(6+i%2*8)+' L'+(-24+i*36+i%2*8)+' 140z','#fff','opacity=".26"');}
 if(t=='jelly')for(i=0;i<9;i++)d+=C(15+r(90),25+r(85),1.5+r(3),'#fff','opacity=".55"');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="-20 -20 160 160"><defs>'+f+o+w+'<linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5da2"/><stop offset=".25" stop-color="#ffe14d"/><stop offset=".5" stop-color="#4de3c1"/><stop offset=".75" stop-color="#5aa9ff"/><stop offset="1" stop-color="#c46bff"/></linearGradient></defs><g transform="translate(8 9) scale(.87)"><g filter="url(#o)">'+a+'</g><g filter="url(#b)"'+(t=='jelly'?' opacity=".93"':'')+'>'+a+'</g><g mask="url(#m)">'+d+'</g></g></svg>';}
/* Drawn one at a time with a short rest between, so a slow TV keeps answering the remote */
var SHOP={},ART=[];function nextArt(){var f=ART.shift();if(f)f();else nextArt.on=0;}
/* A canvas with the sticker on it. The first one drawn is kept and copied. */
/* Family stickers: the photo as it is, in a round gold frame. Only on a device with unlocked photos. */
function famPic(m,src){var i=new Image();i.onload=function(){var x=m.c.getContext('2d'),j,g=x.createLinearGradient(20,10,240,250);g.addColorStop(0,'#fff3b0');g.addColorStop(.35,'#ffc629');g.addColorStop(.6,'#fff0a0');g.addColorStop(1,'#d98c00');x.fillStyle=g;for(j=0;j<18;j++){x.beginPath();x.arc(130+106*Math.cos(j*.3491),130+106*Math.sin(j*.3491),20,0,7);x.fill();}x.beginPath();x.arc(130,130,112,0,7);x.fill();x.save();x.beginPath();x.arc(130,130,94,0,7);x.clip();x.drawImage(i,36,36,188,188);x.restore();m.ok=1;for(j=0;j<m.w.length;j++)m.w[j]();m.w=[];};i.src=src;}
function cutPic(m,src){var i=new Image();i.onload=function(){m.c.getContext('2d').drawImage(i,0,0,260,260);m.ok=1;for(var j=0;j<m.w.length;j++)m.w[j]();m.w=[];};i.src=src;}
function sticker(id,z,par,cls){var c=mk('stk '+(cls||''),'',par,'canvas'),m=SHOP[id];c.width=c.height=z>170?260:200;c.style.width=c.style.height=z+'px';
 function put(){try{c.getContext('2d').drawImage(m.c,0,0,c.width,c.height);}catch(e){}}
 if(m&&m.ok){put();return c;}if(!m){m=SHOP[id]={w:[]};m.c=document.createElement('canvas');m.c.width=m.c.height=260;var i=new Image();if(STK[id].photo){(STK[id].cut?cutPic:famPic)(m,STK[id].photo);m.w.push(put);return c;}
  i.onload=function(){try{m.c.getContext('2d').drawImage(i,0,0,260,260);}catch(e){}m.ok=1;for(var j=0;j<m.w.length;j++)m.w[j]();m.w=[];setTimeout(nextArt,25);};i.onerror=function(){setTimeout(nextArt,25);};ART.push(function(){i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(stickerSvg(id));});if(!nextArt.on){nextArt.on=1;setTimeout(nextArt,0);}}
 m.w.push(put);return c;}
SND.puffy=[[420,160,0,.12,'sine'],[180,520,.12,.2,'sine']];SND.jelly=[[300,170,0,.1,'sine'],[170,340,.1,.1,'sine'],[340,210,.2,.1,'sine'],[210,380,.3,.16,'sine']];SND.fuzzy=[[190,150,0,.16,'sine'],[230,170,.16,.2,'sine']];SND.glitter=[[1568,1568,0,.18,'sine'],[2093,2093,.08,.18,'sine'],[2637,2637,.16,.35,'sine']];SND.foil=[[988,1319,0,.14],[1319,1976,.12,.35,'sine']];
/* Photos only grow and shrink a little, so faces keep their shape */
function nameLine(id){return id.charAt(0)=='f'?'me'+id.charAt(1):'s_'+id;}
function squish(e,id){var k=STK[id].photo?'soft':'sq';rem(e,k);void e.offsetWidth;add(e,k);tone(STK[id].t);setTimeout(function(){rem(e,k);},720);}

/* ---------- Winning stickers. Every fifth right answer or find, and every solved mystery. Nothing is ever taken away. ---------- */
function cleanBook(b){var r={own:{},pg:[[],[],[]],n:0},k,i,j,p;b=b||{};for(k in b.own||{})if(STK[k]&&b.own[k]>0)r.own[k]=Math.min(99,b.own[k]|0);r.n=(b.n|0)%5;for(i=0;i<3;i++){p=(b.pg||[])[i]||[];for(j=0;j<p.length&&j<PAGE;j++)if(p[j]&&r.own[p[j][0]])r.pg[i].push([p[j][0],p[j][1]|0,p[j][2]|0]);}return r;}
var PAGE=24,won=[],popAt=0;
SAVE.fam=cleanFam(SAVE.fam);SAVE.pics=cleanPics(SAVE.pics);SAVE.seen=SAVE.seen||{};babySwap();famReady();save();
SAVE.stk=SAVE.stk||[];
function bookFor(i){var k,had=SAVE.stk[i],b=cleanBook(had);if(!had){b.own={fB:1,fF:1,gK:1};for(k in SAVE.got)if(STK['f'+k])b.own['f'+k]=1;}SAVE.stk[i]=b;}
(function(){for(var i=0;i<MAXP;i++)bookFor(i);})();
function me(){return turn;}
function draw1(i,k){var own=SAVE.stk[i].own,a=[],b=[],r=[],x;x=picsLeft(i);if(x.length&&Math.random()<.4)return x[rnd(x.length)];for(x in STK){if(STK[x].photo)continue;if(STK[x].rare){r.push(x);continue;}if(x.charAt(0)=='f'&&!SAVE.got[x.charAt(1)])continue;(own[x]?b:a).push(x);}
 if(Math.random()<.1){x=r.filter(function(y){return !own[y];});return (x.length?x:r)[rnd((x.length?x:r).length)];}
 x=a.filter(function(y){return owner(y)==k;});if(x.length)return x[rnd(x.length)];if(a.length&&Math.random()<.8)return a[rnd(a.length)];return b.length?b[rnd(b.length)]:a[rnd(a.length)];}
/* The sticker pops up, then flies to the winner's corner. Big ones speak, small ones only make a sound. */
function give(i,k,large,fix){var id=fix||draw1(i,k),q=STK[id],b=SAVE.stk[i],t=new Date().getTime(),w=Math.max(0,popAt-t);b.own[id]=(b.own[id]||0)+1;won.push(id);save();popAt=t+w+(large?2700:1900);
 setTimeout(function(){if(cur!='play')return;var e=mk('won'+(large?' lg':'')+(q.rare?' rr':''),'',$('stage')),z=large?300:170,s;sticker(id,z,e);mk('','',e,'b').appendChild(document.createTextNode(q.n));s=e.firstChild;squish(s,id);if(q.rare){sfx('win');dash($('stage'),large?640:110,large?330:260,'C',7);}
  setTimeout(function(){e.style.webkitTransform=e.style.transform='translate('+(88-(large?640:105))+'px,'+(480+i*136-(large?330:215))+'px) scale(.12)';e.style.opacity=0;},large?2000:1300);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},large?2600:1900);},w);
 return w+(large?Math.max(2500,say(fix?['rare']:q.photo?['sticker']:[q.rare?'rare':'sticker',nameLine(id)])+300):0);}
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
function album(){var n=kids().length;if(bk.kid>=Math.max(1,n))bk.kid=0;show('album');bk.at=0;drawBook();say(['page']);}
function left(b){var u={},i,j,a=[],k;for(i=0;i<3;i++)for(j=0;j<b.pg[i].length;j++)u[b.pg[i][j][0]]=(u[b.pg[i][j][0]]||0)+1;for(k in b.own)if(STK[k]&&b.own[k]>(u[k]||0))a.unshift([k,b.own[k]-(u[k]||0)]);return a;}
function drawBook(want){var h=$('album'),b=SAVE.stk[bk.kid],a=kids(),i,e,t=left(b),n=0,k,f=null,pg=b.pg[bk.sc],pages=Math.max(1,Math.ceil(t.length/6));hold=null;foc=null;if(bk.at>=pages)bk.at=pages-1;h.innerHTML='';
 mk('bg',svg(1280,720,R(0,0,1280,720,0,['#e84f8a','#0f9a94','#7a5bd0','#d98a1f'][bk.kid])+R(946,116,294,570,34,'#fff6e0')),h);e=mk('scene',svg(880,570,SCENE[bk.sc]()),h);
 btn('ico',HOUSE,h,34,20,'Back to the house',back);
 for(i=0;i<Math.max(1,a.length);i++)(function(i){var q=btn('pill tab'+(i==bk.kid?' cur':''),'',h,136+i*(a.length>2?452/a.length:226),26,'Sticker page',function(){bk.kid=i;bk.at=0;drawBook('tab'+i);});q.id='tab'+i;q.style.width=(a.length>2?452/a.length-12:212)+'px';if(a.length>2)q.style.fontSize='18px';q.appendChild(document.createTextNode(a[i]&&a[i].name?a[i].name:'My stickers'));})(i);
 e=btn('pill','Next page',h,604,26,'Next page',function(){bk.sc=(bk.sc+1)%3;drawBook('next');});e.id='next';e.style.width='190px';
 e=btn('pill','Friends',h,810,26,'Friends',shelf);e.style.width='170px';for(k in b.own)n+=b.own[k];mk('cnt',n+' sticker'+(n==1?'':'s'),h);
 for(i=0;i<pg.length;i++)(function(p,i){var q=btn('put','',h,40+p[1]-65,116+p[2]-65,STK[p[0]].n,function(){grab(p[0],i,q);});sticker(p[0],130,q);if(want===i)f=q;})(pg[i],i);
 for(i=0;i<6&&bk.at*6+i<t.length;i++)(function(p,i){var q=btn('tr','',h,960+(i%2)*138,130+Math.floor(i/2)*150,STK[p[0]].n,function(){if(pg.length>=PAGE){say(['full']);squish(q.firstChild,p[0]);return;}grab(p[0],-1,q);});sticker(p[0],124,q);if(p[1]>1)mk('x','x'+p[1],q);key(q,i+1);if(!f&&(want===undefined||want==='tray'))f=q;})(t[bk.at*6+i],i);
 if(!t.length)mk('none','All your stickers are on your pages! You can move them.',h);
 if(pages>1){e=btn('pill','More',h,1000,598,'More stickers',function(){bk.at=(bk.at+1)%pages;drawBook('more');});e.id='more';e.style.width='186px';e.style.background='#ffd21f';}
 mk('zone','<div>Put back here</div>',h).id='zone';mk('tip','Arrows move it. OK sticks it.',h).id='tip';
 if(typeof want=='string'&&want!='tray')f=$(want);focusOn(f||navs()[1],true);}
/* A sticker in the hand: arrows or the pointer move it, OK sticks it down. It is saved only when it lands, so leaving loses nothing. */
function grab(id,from,el){var h=$('album'),p=from<0?null:SAVE.stk[bk.kid].pg[bk.sc][from],e=mk('held','',h),o={id:id,from:from,x:p?p[1]:440,y:p?p[2]:300,tray:false};sticker(id,150,e);squish(e.firstChild,id);say([nameLine(id),'t_'+STK[id].t]);
 el.style.visibility=from<0?'':'hidden';if(foc)rem(foc,'foc');foc=null;add(h,'hold');
 function draw(){var x=o.tray?1093:40+o.x,y=o.tray?400:116+o.y,s='translate('+(x-75)+'px,'+(y-75)+'px)';e.style.webkitTransform=e.style.transform=s;if(o.tray)add($('zone'),'hot');else rem($('zone'),'hot');}
 function lim(){o.x=Math.max(65,Math.min(815,o.x));o.y=Math.max(65,Math.min(505,o.y));}
 o.move=function(dx,dy){if(o.tray){if(dx<0){o.tray=false;o.x=815;}}else if(dx>0&&o.x>=815)o.tray=true;else{o.x+=dx*42;o.y+=dy*42;lim();}draw();};
 o.to=function(cx,cy){var r=$('stage').getBoundingClientRect(),s=r.width/1280,x=(cx-r.left)/s,y=(cy-r.top)/s;o.tray=x>932;if(!o.tray){o.x=Math.round(x-40);o.y=Math.round(y-116);lim();}draw();};
 o.drop=function(){var g=SAVE.stk[bk.kid].pg[bk.sc],at;if(from>=0)g.splice(from,1);if(!o.tray)g.push([id,o.x,o.y]);at=g.length-1;var ok=save(),put=!o.tray,q;rem(h,'hold');drawBook(from<0||!put?'tray':at);if(put){q=h.querySelectorAll('.put')[at];squish(q.firstChild,id);dash(h,40+g[at][1],100+g[at][2],'C',STK[id].rare?6:3);}else sfx('pop');if(!ok)$('album').querySelector('.cnt').innerHTML='Not saved';};
 o.undo=function(){rem(h,'hold');drawBook(from<0?'tray':from);};
 hold=o;draw();}

/* The tile in the house shows the newest stickers */
function homeStickers(b){var a=[],i,k,j=me(),o;for(i=0;i<2&&!a.length;i++){o=SAVE.stk[(j+i)%MAXP].own;for(k in o)if(STK[k])a.unshift(k);}for(i=0;i<3&&i<a.length;i++){var c=sticker(a[i],112,b,'tile');c.style.left=(4+i*90)+'px';c.style.top=(62+(i%2)*18)+'px';}}

/* ---------- Family surprises. The photos and labels come only from the locked pack on this device. ---------- */
function cleanFam(a){var r=[],i,f;for(i=0;a&&i<a.length&&i<8;i++){f=a[i]||{};if(/^[mdbgfn]$/.test(f.k)&&goodPhoto(f.p))r.push({k:f.k,n:String(f.n||'').slice(0,20),p:f.p});}return r;}
/* A child's baby photo becomes the player photo. The photo it replaces takes the baby's place as a surprise. Matched by name, so nothing is mixed up. */
function babySwap(){var i,j,f,k,p;for(i=0;i<SAVE.kids.length;i++){k=SAVE.kids[i];for(j=0;j<SAVE.fam.length;j++){f=SAVE.fam[j];if(k.name&&k.photo&&f.k=='b'&&f.n.toLowerCase().slice(-k.name.length-1)==' '+k.name.toLowerCase()){p=k.photo;k.photo=f.p;f.p=p;f.k='n';f.n=k.name;SAVE.seen[j]=0;}}}}
function famReady(){var i,f,id;for(i=0;i<SAVE.fam.length;i++){f=SAVE.fam[i];id='y'+i;delete SHOP[id];if(f.k!='f')STK[id]={n:f.n,t:'glitter',rare:1,photo:f.p};}for(i=0;i<40;i++){delete STK['z'+i];delete SHOP['z'+i];}for(i=0;i<SAVE.pics.length;i++)STK['z'+i]={n:SAVE.pics[i].n,t:'puffy',photo:SAVE.pics[i].p,cut:1};}
/* Photo stickers: cut out with a white edge, faces as they are. They are won like any other sticker, but only on a device with unlocked photos. */
function cleanPics(a){var r=[],i,f;for(i=0;a&&i<a.length&&i<40;i++){f=a[i]||{};if(goodPhoto(f.p))r.push({n:String(f.n||'').slice(0,24),p:f.p});}return r;}
function picsLeft(i){var a=[],x;for(x in STK)if(STK[x].cut&&!SAVE.stk[i].own[x])a.push(x);return a;}
/* Each child has one to play with as soon as the photos are unlocked */
function firstPics(){var i,a=mix(picsLeft(0));for(i=0;i<SAVE.kids.length;i++){bookFor(i);if(a[i]&&!SAVE.stk[i].own[a[i]]&&picsLeft(i).length==SAVE.pics.length)SAVE.stk[i].own[a[i]]=1;}}
/* The first surprise comes before the second or third round after unlocking, then about one round in four */
function famTime(){var i,n=0,w;for(i=0;i<SAVE.fam.length;i++)if(SAVE.fam[i].k!='f')n++;if(!n)return false;w=typeof SAVE.famW=='number'?SAVE.famW:1+rnd(2);if(w>0){SAVE.famW=w-1;save();return false;}SAVE.famW=3+rnd(3);save();return true;}
function famOf(k){for(var i=0;i<SAVE.fam.length;i++)if(SAVE.fam[i].k==k)return i;return -1;}
function parents(){var m=famOf('m'),d=famOf('d');return m>=0&&d>=0&&SAVE.seen[m]&&SAVE.seen[d];}
function img(src,cls,par){var i=document.createElement('img');i.alt='';i.className=cls;i.src=src;par.appendChild(i);return i;}
function famFrame(p){var f=famOf('f');if(f<0||!parents())return;var d=mk('fram','',p);img(SAVE.fam[f].p,'',d);}
/* Something rustles where nobody should be */
function famHide(){var a=[],i,w,s,rank='mdgbn';for(i=0;i<SAVE.fam.length;i++)if(SAVE.fam[i].k!='f')a.push(i);if(a.length>1)a=a.filter(function(i){return i!==SAVE.famL;});a=mix(a).sort(function(x,y){function v(i){return SAVE.seen[i]?9:rank.indexOf(SAVE.fam[i].k);}return v(x)-v(y);});if(SAVE.seen[a[0]])a=mix(a);w=a[0];SAVE.famL=w;i=rnd(8);s=spots[i];busy=true;clue(T('Shh! What was that?'));
 again=function(){say(['shh']);add(s.el,'wig');setTimeout(function(){rem(s.el,'wig');},520);};
 again();after(900,function(){add(s.el,'wig');});after(1500,function(){rem(s.el,'wig');target=i;mode='peek';busy=false;clue(T('Who is hiding there?'));first();});
 MISSION.hit=function(j){busy=true;mode='';var f=SAVE.fam[w],had=parents();s.cr.innerHTML='';img(f.p,'peek',s.cr);add(s.el,'pop');sfx('pop');after(900,function(){famCard(f,w,function(){SAVE.seen[w]=1;save();var both=!had&&parents()&&famOf('f')>=0;function end(){var d=duo();group().forEach(function(i){var o=SAVE.stk[i].own;if(i!=me())o['y'+w]=(o['y'+w]||0)+1;});d=d?say(['surp']):0;after(Math.max(d,give(me(),'',true,'y'+w))+200,function(){mission();});}if(both)famCard(SAVE.fam[famOf('f')],-1,end);else end();});});};}
function famCard(f,w,cb){var c=card('ask fam','<h2></h2>'),o=mk(f.k=='f'?'gold gsq':'gold','',c),t=c.firstChild,baby=f.k=='b',j;img(f.p,'',o);t.innerHTML=baby?'Who is this baby?':'Surprise!';focusOn(btn('hear',EAR,c,1048,14,'Hear it again',function(){again();}),true);
 function show2(){t.innerHTML='';t.appendChild(document.createTextNode(f.n+'!'));sfx('win');for(j=0;j<4;j++)dash($('over'),200+j*290,200+(j%2)*130,['C','L','T','B'][j],5);}
 again=function(){say([baby?'fam_b':'fam_'+f.k]);};var d=say([baby?'fam_b':'fam_'+f.k]);after(baby?d+1500:900,function(){show2();after(3200,function(){uncard();cb();});});}

/* ---------- The puppy sniffs its way to the right place ---------- */
function sniff(i,cb){var q=pos[i]||[600,500],x=Math.max(20,q[0]-150),y=q[1]<400?q[1]+42:q[1]+44,e=mk('pup',svg(220,150,puppy()),$('play')),g=famOf('g');if(g>=0)mk('','',e,'b').appendChild(document.createTextNode(SAVE.fam[g].n));busy=true;
 function at(a,b){e.style.webkitTransform=e.style.transform='translate('+a+'px,'+b+'px)';}
 at(-260,560);say(['puppy']);after(60,function(){at(Math.max(20,x-120),560);});after(1250,function(){at(x,y);});after(2000,function(){tone('woof');add(e,'yap');busy=false;cb();});
 setTimeout(function(){e.style.opacity=0;},4300);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},4700);}
SND.woof=[[320,150,0,.13,'square'],[360,150,.24,.15,'square']];

if(location.hash=='#play'&&window.history.replaceState)try{history.replaceState(null,'','#house');}catch(e){}
fit();title();if(FAMILY)setup();
