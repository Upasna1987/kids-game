/* Written in plain ES5 on purpose: many TV browsers are years old. */
function $(i){return document.getElementById(i);}
function mk(cls,html,par,tag){var e=document.createElement(tag||'div');if(cls)e.className=cls;if(html)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function has(e,c){return(' '+e.className+' ').indexOf(' '+c+' ')>=0;}
function add(e,c){if(!has(e,c))e.className+=' '+c;}
function rem(e,c){e.className=(' '+e.className+' ').replace(' '+c+' ',' ').replace(/^\s+|\s+$/g,'');}
function rnd(n){return Math.floor(Math.random()*n);}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function keys(o){var a=[],k;for(k in o)a.push(k);return a;}
function btn(cls,html,par,x,y,name,fn){var b=mk('nav '+cls,html,par,'button');b.type='button';b.style.left=x+'px';b.style.top=y+'px';if(name)b.setAttribute('aria-label',name);b.go=fn;return b;}

/* ---------- Saved on this device only ---------- */
var KEY='tuckaway1',SAVE={stars:[0,0,0,0,0],got:{},snd:0,kids:[]};
try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.stars)SAVE=o;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(SAVE));return true;}catch(e){return false;}}
function goodPhoto(p){return typeof p=='string'&&p.length<200000&&/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(p);}
function cleanKids(a){var r=[],i,k;for(i=0;a&&i<a.length&&i<2;i++){k=a[i]||{};r.push({name:String(k.name||'').slice(0,12),av:(k.av|0)%6,photo:goodPhoto(k.photo)?k.photo:''});}return r;}
SAVE.kids=cleanKids(SAVE.kids);SAVE.got=SAVE.got||{};

/* ---------- Sound: voice clips and music made in code ---------- */
var AC=null,vBus,mBus,vBuf=null,now=null,tune=null,room=-1;
function b64(s){var b=atob(s),n=b.length,u=new Uint8Array(n);while(n--)u[n]=b.charCodeAt(n);return u.buffer;}
function audioOn(){
 if(AC){if(AC.state=='suspended'&&AC.resume)AC.resume();return;}
 var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 try{try{AC=new A({sampleRate:24000});}catch(x){AC=new A();}vBus=AC.createGain();vBus.connect(AC.destination);mBus=AC.createGain();mBus.connect(AC.destination);setSnd();if(AC.resume)AC.resume();
 AC.decodeAudioData(b64(VOICE.b),function(b){vBuf=b;if(wait){var w=wait;wait=null;say(w);}},function(){});music();}catch(e){}
}
function setSnd(){if(!AC)return;mBus.gain.value=SAVE.snd==0?.5:0;vBus.gain.value=SAVE.snd<2?1:0;if(SAVE.snd==2)hush();}
var wait=null,srcs=[];
function hush(){var i;for(i=0;i<srcs.length;i++)try{srcs[i].stop(0);}catch(e){}srcs=[];}
function say(list){
 var i,t,s,c,len=0;for(i=0;i<list.length;i++)len+=(VOICE.i[list[i]]||[0,0])[1]+.06;
 if(!AC||SAVE.snd==2)return len*1000;hush();
 if(!vBuf){wait=list;return len*1000;}t=AC.currentTime+.05;for(i=0;i<list.length;i++){c=VOICE.i[list[i]];if(!c)continue;s=AC.createBufferSource();s.buffer=vBuf;s.connect(vBus);s.start(t,Math.max(0,c[0]-.03),c[1]+.1);srcs.push(s);t+=c[1]+.06;}
 if(SAVE.snd==0){try{mBus.gain.cancelScheduledValues(AC.currentTime);mBus.gain.setTargetAtTime(.12,AC.currentTime,.08);mBus.gain.setTargetAtTime(.5,AC.currentTime+len,.5);}catch(e){}}
 return len*1000;
}
function hz(n){return 220*Math.pow(2,n/12);}
function note(f,t,d,g,type,bus){var o=AC.createOscillator(),a=AC.createGain();o.type=type||'triangle';o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(bus||mBus);o.start(t);o.stop(t+d+.05);}
function sfx(k){if(!AC||SAVE.snd==2)return;var t=AC.currentTime+.01,i,a={move:[[24,.05]],good:[[12,.16],[16,.16],[19,.16],[24,.18]],bad:[[7,.12],[4,.12]],win:[[12,.16],[16,.16],[19,.16],[24,.16],[19,.16],[24,.16],[28,.2]],pop:[[19,.1],[31,.1]]}[k];for(i=0;i<a.length;i++)note(hz(a[i][0]),t+i*.11,k=='move'?.08:.45,a[i][1]*(k=='move'?.6:1),k=='bad'?'sine':'triangle',vBus);}
/* A slow music box. Each room has its own key; the melody is a fixed pattern, A A B A. */
var PENTA=[0,2,4,7,9,12,14,16],CH=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],MA=[4,-1,2,3,-1,4,5,-1,3,-1,2,1,-1,2,0,-1],MB=[5,-1,6,5,-1,4,3,-1,4,-1,5,3,-1,1,2,-1];
function music(){var step=0,next=AC.currentTime+.2;clearInterval(tune);tune=setInterval(function(){
 if(AC.state!='running')return;if(next<AC.currentTime)next=AC.currentTime+.05;
 while(next<AC.currentTime+.4){var r=room<0?3:ROOMS[room].root,bar=Math.floor(step/8)%4,ph=Math.floor(step/16)%4,m=(ph==2?MB:MA)[step%16],c=CH[bar],beat=room==4||room==3?.4:.34;
  if(SAVE.snd==0){if(m>=0)note(hz(PENTA[m]+r+12),next,1.3,.1);if(step%8==0){note(hz(c[0]+r-12),next,beat*8,.11,'sine');note(hz(c[1]+r),next,beat*8,.035,'sine');note(hz(c[2]+r),next,beat*8,.035,'sine');}if(step%8==4)note(hz(c[2]+r),next,1,.045);}
  next+=beat;step++;}},120);}
document.addEventListener('visibilitychange',function(){if(!AC)return;if(document.hidden){hush();if(AC.suspend)AC.suspend();}else if(AC.resume)AC.resume();});

/* ---------- Remote, keyboard, mouse and touch ---------- */
var cur='title',foc=null;
function focusOn(b,quiet){if(foc==b)return;if(foc)rem(foc,'foc');foc=b;if(b){add(b,'foc');try{b.focus();}catch(e){}if(!quiet)sfx('move');}}
function navs(){var p=$('over').style.display=='block'?$('over'):$(cur),a=p.querySelectorAll('.nav'),r=[],i;for(i=0;i<a.length;i++)if(!has(a[i],'off')&&a[i].offsetWidth)r.push(a[i]);return r;}
function move(dx,dy){var a=navs(),i,r,b=null,best=1e9,f,x,y,al,ac,d;if(!foc||a.indexOf(foc)<0){if(a[0])focusOn(a[0]);return;}
 f=foc.getBoundingClientRect();x=f.left+f.width/2;y=f.top+f.height/2;
 for(i=0;i<a.length;i++){if(a[i]==foc)continue;r=a[i].getBoundingClientRect();var ex=r.left+r.width/2-x,ey=r.top+r.height/2-y;al=ex*dx+ey*dy;ac=Math.abs(ex*dy)+Math.abs(ey*dx);
  if(dy){ac=Math.max(0,Math.max(r.left-f.right,f.left-r.right))+ac*.35;}
  if(al<f.height*.25)continue;d=al+ac*(dx?2.6:1.6);if(d<best){best=d;b=a[i];}}
 if(b)focusOn(b);}
/* Shows which remote button arrived, on the Grown-ups screen */
function remote(e){var n=$('note');if(cur=='setup'&&n)n.innerHTML='Remote check: this TV sent button '+(e.keyCode>=48&&e.keyCode<=57?'<b>'+(e.keyCode-48)+'</b>, ':'')+'code '+(e.keyCode|0);}
document.addEventListener('keydown',function(e){var k=e.keyCode,n=e.key,inp=false;
 remote(e);
 if(typing){if(k==8){typing.del();e.preventDefault();return;}if((k>=48&&k<=57)||(k>=96&&k<=105)){typing.put(String((k-48)%48));e.preventDefault();return;}if(k>=65&&k<=90&&!e.ctrlKey&&!e.metaKey){typing.put(String.fromCharCode(k));e.preventDefault();return;}if(k==461||k==10009||k==27||n=='GoBack'||n=='BrowserBack'){typing.end();e.preventDefault();return;}}
 if(k==37||n=='ArrowLeft'){if(inp)return;move(-1,0);}else if(k==39||n=='ArrowRight'){if(inp)return;move(1,0);}else if(k==38||n=='ArrowUp')move(0,-1);else if(k==40||n=='ArrowDown')move(0,1);
 else if(k==13||(k==32&&!inp)||n=='Enter'||k==23||k==195){if(e.repeat){e.preventDefault();return;}if(inp){if(k==32)return;move(0,1);}else if(foc&&navs().indexOf(foc)>=0)foc.go(foc);else move(0,1);}
 else if(k==461||k==10009||k==27||n=='GoBack'||n=='BrowserBack'||(k==8&&!inp)){if(cur=='title'||cur=='home')return;back();}
 else return;e.preventDefault();});
document.addEventListener('keyup',function(e){if(e.keyCode==32)e.preventDefault();});
/* Pointer remotes: the nearest button lights up, wherever the pointer is, and OK presses it. */
var px=-99,py=-99,fresh=0;
function near(x,y){var a=navs(),i,r,dx,dy,d,b=null,best=1e9;for(i=0;i<a.length;i++){r=a[i].getBoundingClientRect();dx=Math.max(r.left-x,0,x-r.right);dy=Math.max(r.top-y,0,y-r.bottom);d=Math.sqrt(dx*dx+dy*dy)*1000+Math.abs(x-r.left-r.width/2)+Math.abs(y-r.top-r.height/2);if(a[i]==foc)d-=14000;if(d<best){best=d;b=a[i];}}return b;}
document.addEventListener('mousemove',function(e){if(Math.abs(e.clientX-px)+Math.abs(e.clientY-py)<5)return;px=e.clientX;py=e.clientY;var b=near(px,py);if(b&&b!=foc)focusOn(b,true);});
/* Every click goes to the lit button, so a small slip while pressing OK does not matter. */
document.addEventListener('click',function(e){if(e.target&&e.target.type=='file')return;e.stopPropagation();e.preventDefault();if(!e.isTrusted&&e.target.go){e.target.go(e.target);return;}
 var t=new Date().getTime();if(t-fresh<250)return;fresh=t;var b;if(e.detail===0&&foc)b=foc;else{b=near(e.clientX,e.clientY);}if(b){focusOn(b,true);b.go(b);}},true);
/* The TV Back button usually goes back one page, so each inner screen adds one. */
function back(){if(location.hash=='#play')history.back();else home();}
window.addEventListener('hashchange',function(){if(location.hash!='#play'&&cur!='home'&&cur!='title')home();});
function show(id){hush();run++;typing=null;$('card').className='';$('over').style.display='none';$(cur).className='scr';cur=id;$(id).className='scr on';if(foc)rem(foc,'foc');foc=null;if(id!='title'&&id!='home'&&location.hash!='#play')location.hash='play';}
var run=0;function after(ms,fn){var r=run;setTimeout(function(){if(r==run)fn();},ms);}
function fit(){var w=window.innerWidth||1280,h=window.innerHeight||720,s=Math.min(w/1280,h/720),t='translate('+Math.round((w-1280*s)/2)+'px,'+Math.round((h-720*s)/2)+'px) scale('+s+')',e=$('stage').style;e.webkitTransform=t;e.transform=t;}
window.addEventListener('resize',fit);

/* ---------- Children in the corner ---------- */
function face(k){if(k.photo){var i=document.createElement('img');i.alt='';i.src=k.photo;return i;}var d=mk('',kidPic(k.av));d.style.height='100%';return d;}
function kids(){var a=[],i;for(i=0;i<SAVE.kids.length;i++)if(SAVE.kids[i].name||SAVE.kids[i].photo)a.push(SAVE.kids[i]);return a;}
var turn=0;
function corner(par,x,y,dy,dx){var a=kids(),i,old=par.querySelectorAll('.kid');for(i=0;i<old.length;i++)par.removeChild(old[i]);
 for(i=0;i<a.length;i++){var d=mk('kid','',par),p=mk('ph','',d);d.style.left=(x+i*(dx||0))+'px';d.style.top=(y+i*dy)+'px';p.appendChild(face(a[i]));if(a[i].name)mk('','',d,'b').appendChild(document.createTextNode(a[i].name));}}
function showTurn(){var a=$('play').querySelectorAll('.kid'),i;for(i=0;i<a.length;i++)a[i].className='kid'+(i==turn%a.length?' turn':'');}

/* ---------- Title and home ---------- */
var STAR=star(17,18,16,'#ffc629'),NOSTAR=star(17,18,16,'#d8d0ee');
function title(){var t=$('title'),i,s=R(0,0,1280,720,0,'#5b3fa8'),x;
 for(i=0;i<30;i++)s+=star(30+(i*211)%1240,30+(i*89)%430,8,'#7b5fd0');
 s+=P('M0 560 Q320 470 640 540 T1280 520 V720 H0z','#19a78b')+S('M0 580 Q320 490 640 560 T1280 540','#fff',5);
 mk('bg',svg(1280,720,s),t);mk('','Tuckaway House',t,'h1');mk('','Ten little friends love to hide. Can you find them?',t,'p');
 for(i=0;i<10;i++){x=mk('cast',friend(ORDER[i]),t);x.style.width=x.style.height='132px';x.style.left=(i<5?40+i*122:62+i*122-20)+'px';x.style.top=(i%2?372:345)+'px';}
 mk('bg',svg(1280,720,P('M0 610 Q320 530 640 590 T1280 575 V720 H0z','#0f7f6a')),t);
 focusOn(btn('big','Play',t,500,236,'Play',function(){audioOn();home(1);}),true);foc.style.width='280px';
}
function home(first){var h=$('home'),i,s;show('home');room=-1;h.innerHTML='';
 s=R(0,0,1280,720,0,'#ff7a59')+E(200,150,150,40,'#ff9a7f')+E(1130,110,130,34,'#ff9a7f')+P('M0 610 Q640 560 1280 610 V720 H0z','#19a78b');
 s+=P('M640 8 L978 236 H302z','#5b3fa8')+P('M640 8 L1000 250 L978 264 L640 40 L302 264 L280 250z','#3a2478')+R(322,236,636,450,0,'#7b5fd0')+R(850,40,46,110,4,'#3a2478')+S('M322 676 H958');
 mk('bg',svg(1280,720,s),h);mk('','Pick a room',h,'h1').style.fontSize='60px';mk('say','Who is hiding inside?',h,'p');
 var pos=[[470,98,340,134],[336,250,300,204],[644,250,300,204],[336,470,300,204],[985,250,262,424]],f=null;
 for(i=0;i<5;i++)(function(i){var r=ROOMS[i],q=pos[i],b=btn('room','',h,q[0],q[1],r.n,function(){enter(i);}),j,st='';b.style.width=q[2]+'px';b.style.height=q[3]+'px';
  mk('in',svg(1280,720,r.bg(),'preserveAspectRatio="xMidYMid slice"'),b);
  var a=mk('pal',friend(ORDER[i*2]),b),c=mk('pal',friend(ORDER[i*2+1]),b);a.style.left='14px';c.style.left='88px';if(i==0){a.style.width=a.style.height=c.style.width=c.style.height='70px';a.style.bottom=c.style.bottom='6px';c.style.left='76px';a.style.left='20px';}else a.style.bottom=c.style.bottom=i==4?'58px':'14px';
  mk('lab',r.n,b);for(j=0;j<3;j++)st+='<i>'+svg(34,34,j<SAVE.stars[i]?STAR:NOSTAR)+'</i>';mk('sts',st,b);if(!f||SAVE.stars[i]<SAVE.stars[f.i]){f=b;f.i=i;}})(i);
 var n=keys(SAVE.got).length,b=btn('room','',h,644,470,'My friends',shelf);b.style.width='300px';b.style.height='204px';mk('in','',b).style.background='#ffd45e';mk('lab','My friends',b);
 b.appendChild(num(n));
 b=btn('pill',sndName(),h,44,470,'Sound',function(b){audioOn();SAVE.snd=(SAVE.snd+1)%3;save();setSnd();b.innerHTML=sndName();});b.style.width='230px';
 b=btn('pill','Grown-ups',h,44,556,'Grown-ups',gate);b.style.width='230px';
 corner(h,44,268,0,112);focusOn(f,true);if(first)say(['hello']);}
function num(n){var d=mk('','<span style="position:absolute;left:0;width:300px;top:62px;font-size:92px;line-height:1.1;text-align:center;color:#a3271a">'+n+'<span style="font-size:40px"> of 10</span></span>');return d;}
function sndName(){return['Music on','Voice only','Quiet'][SAVE.snd];}

/* ---------- Friends shelf ---------- */
function shelf(){var h=$('shelf'),i;show('shelf');h.innerHTML='';mk('bg',svg(1280,720,R(0,0,1280,720,0,'#19a78b')+R(0,352,1280,18,0,'#0f7f6a')+R(0,612,1280,18,0,'#0f7f6a')),h);mk('head','My friends',h,'h1');
 for(i=0;i<10;i++)(function(k,i){var g=SAVE.got[k],b=btn('pet','<div class="a'+(g?'':' no')+'">'+friend(k)+'</div><b>'+(g?'<i>'+k+'</i>'+CAST[k].n.slice(1):'?')+'</b>',h,70+(i%5)*236,124+Math.floor(i/5)*260,g?CAST[k].n:'Still hiding',function(){if(!g){say(['notyet']);return;}say(['L'+k,'isfor','F'+k,'W'+k]);power(k,h,b.offsetLeft+100,b.offsetTop+90,b.firstChild);});if(!i)focusOn(b,true);})(ORDER[i],i);
 btn('ico',HOUSE,h,40,20,'Back to the house',back);say(['shelf']);}
var HOUSE=svg(60,60,P('M30 6 L58 32 H50 V54 H36 V38 H24 V54 H10 V32 H2z','#5b3fa8')),HELP=svg(60,60,P('M30 4 A18 18 0 0 1 40 37 V44 H20 V37 A18 18 0 0 1 30 4z','#ffc629')+R(21,47,18,4,2,'#2b2350')+R(24,53,12,4,2,'#2b2350'));

/* ---------- Powers: a short burst of little shapes ---------- */
var FX={bubble:function(i){return C(22,22,18,'#c9f1ff','opacity=".8" stroke="#fff" stroke-width="3"')+C(16,15,4,'#fff');},stretch:function(i){return star(22,22,18,'#ff8a1f');},glow:function(){return C(22,22,20,'#ffe98a','opacity=".6"')+C(22,22,10,'#fff6c4');},flower:function(i){return flower(22,22,['#ff8fb8','#fff','#b9a4ff'][i%3],11);},music:function(){return E(14,34,8,6,INK)+R(19,8,4,27,0,INK)+P('M19 8 L36 14 V22 L19 16z',INK);},snow:function(){return L('M22 4 V40 M6 13 L38 31 M38 13 L6 31','#fff',5);},rainbow:function(i){return L('M4 36 A18 18 0 0 1 40 36','#e0302b',5)+L('M10 36 A12 12 0 0 1 34 36','#ffd21f',5)+L('M16 36 A6 6 0 0 1 28 36','#2c6bed',5);},zoom:function(){return P('M26 2 L8 26 H20 L16 42 L36 17 H24z','#ffd21f','stroke="#8b3fc9" stroke-width="2"');},plane:function(){return P('M2 22 L42 4 L30 40 L20 26z','#fff')+P('M20 26 L42 4 L24 34z','#f7a8cb');},star:function(){return star(22,22,20,'#ffc629');}};
function power(k,par,x,y,body){var p=CAST[k].pw,i,d;for(i=0;i<8;i++){d=mk('fx',svg(44,44,FX[p](i)),par);d.style.left=(x-22+(i-3.5)*26)+'px';d.style.top=(y-40-(i%3)*26)+'px';d.style.webkitAnimationDelay=d.style.animationDelay=(i%4)*.15+'s';(function(d){setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2300);})(d);}
 if(body){add(body,p=='stretch'?'tall':'hop');setTimeout(function(){rem(body,'tall');rem(body,'hop');},2000);}}

/* ---------- One room: peek, clue, remember ---------- */
var spots=[],lvl=1,quest=0,left=0,total=0,target=-1,miss=0,busy=true,repeat=[],met=[],last=null;
function pick(n){var a=[],b=[],i;for(i=0;i<10;i++)(SAVE.got[ORDER[i]]?b:a).push(ORDER[i]);return mix(mix(a).concat(mix(b)).slice(0,n));}
function enter(i){var p=$('play'),r=ROOMS[i],j;show('play');room=i;lvl=Math.min(3,SAVE.stars[i]+1);quest=0;met=[];last=null;p.innerHTML='';spots=[];mk('bg',svg(1280,720,r.bg()),p);
 btn('ico',HOUSE+'<span>House</span>',p,34,20,'Back to the house',back);
 btn('','',p,0,0,'Say it again',function(){say(repeat);}).id='clue';
 btn('ico',HELP+'<span>Help</span>',p,1064,20,'Help',help);
 var s=btn('ico','',p,1168,20,'Sound',function(){SAVE.snd=(SAVE.snd+1)%3;save();setSnd();ic();});function ic(){var c=['#0fa3a3','#ff8a1f','#b5adc9'][SAVE.snd];s.innerHTML=svg(60,60,P('M6 22 H18 L34 8 V52 L18 38 H6z',c)+(SAVE.snd==0?E(46,42,7,5,c)+R(50,14,4,28,0,c):SAVE.snd==1?L('M42 20 Q50 30 42 40',c,5):L('M42 22 L56 38 M56 22 L42 38',c,5)))+'<span>'+sndName()+'</span>';}ic();
 for(j=0;j<8;j++)(function(j){var q=r.sp[j],b=btn('spot','<div class="cr"></div><div class="ob">'+svg(150,150,sh()+OBJ[q[0]][1]())+'</div>',p,q[1],q[2],OBJ[q[0]][0],function(){tap(j);});b.style.zIndex=j<4?2:4;spots.push({el:b,cr:b.firstChild,who:null,x:q[1],y:q[2]});})(j);
 corner(p,40,j?452:0,122);showTurn();begin();}
function clue(h){$('clue').innerHTML=h;}
function T(t){return '<span class="t">'+t+'</span>';}
function V(s,z){return '<span class="p">'+pic(s,z||72)+'</span>';}
function FR(k,dim){return '<span class="p" style="width:66px;height:72px;'+(dim?'opacity:.35':'')+'">'+friend(k)+'</span>';}
function clear(){var i,s,t;for(i=0;i<8;i++){s=spots[i];s.el.className='nav spot'+(s.el==foc?' foc':'');s.who=null;s.val=null;s.done=0;s.cr.innerHTML='';t=s.el.querySelector('.tag');if(t)s.el.removeChild(t);}}
function put(i,k){spots[i].who=k;spots[i].cr.innerHTML=friend(k);}
/* Never start on the answer, so pressing OK without looking does not win. */
function first(){var i;for(i=0;i<8;i++)if(!has(spots[i].el,'off')&&!spots[i].who){focusOn(spots[i].el,true);return;}}
/* "Who is hiding?" card before every round */
function intro(who,sub,go,keysay){var o=$('over'),i,h='';busy=true;for(i=0;i<who.length;i++)h+='<div class="f">'+friend(who[i])+CAST[who[i]].n+'</div>';
 $('card').innerHTML='<h2>Who is hiding?</h2><p>'+sub+'</p><div class="row">'+h+'</div>';o.style.display='block';
 var b=btn('big','Go!',$('card'),340,386,'Go',function(){o.style.display='none';sfx('pop');go();});b.style.width='260px';if(foc)rem(foc,'foc');foc=null;focusOn(b,true);say(keysay);}
function begin(){clear();miss=0;target=-1;var i,a,n,at;
 if(quest==0){n=lvl+2;a=pick(n);intro(a,'Look for peeking eyes.',function(){at=mix([0,1,2,3,4,5,6,7]);for(i=0;i<n;i++){put(at[i],a[i]);add(spots[at[i]].el,'pk'+lvl);if(lvl==3)spots[at[i]].cr.style.webkitAnimationDelay=spots[at[i]].cr.style.animationDelay=-(i*1.1)+'s';}left=total=n;met=a.slice();peekClue();repeat=['peek'];busy=false;first();},['who','peek']);}
 else if(quest==1){a=pick(3);left=total=3;met=met.concat(a);intro(a,'Follow the clue.',function(){ask(a,0);},['who']);}
 else{n=lvl+1;a=pick(n);left=total=n;met=met.concat(a);intro(a,'Watch where they go. Remember!',function(){watch(a);},['who','look']);}}
function peekClue(){var i,h=T('Find '+total),f=total-left;for(i=1;i<=total;i++)h+=V(C(30,30,27,i<=f?'#ffc629':'#e6dff6')+glyph(i),58);clue(h);}

/* clue makers: each gives {opts:{value:svg}, right:value, html, say} */
var UP='BLZMTFPSCNADEGHKR'.split('');
function options(all,right,n){var a=mix(all),r=[right],i;for(i=0;i<a.length&&r.length<n;i++)if(a[i]!=right)r.push(a[i]);return r;}
var MAKE={
shape:function(n,k){var a=keys(SHP),r=a[rnd(8)],b;if(lvl<3)return{o:options(a,r,n),d:function(v){return SHP[v];},r:r,h:T('Look behind the')+V(SHP[r]),s:['behind',r]};
 do{b=a[rnd(8)];}while(b==r);return{o:options(a,r,n),d:function(v){return SHP[v];},r:r,h:T('What is next?')+V(SHP[b],56)+V(SHP[r],56)+V(SHP[b],56)+V(SHP[r],56)+V(SHP[b],56)+V(glyph('?'),56),s:['next']};},
number:function(n,k){var m=[4,6,8][lvl-1],r=1+rnd(m),i,h='',all=[];for(i=1;i<=8;i++)all.push(i);if(lvl==1){r=1+rnd(5);for(i=0;i<r;i++)h+=V(cookie(),46);return{o:options([1,2,3,4,5],r,n),d:glyph,r:r,h:T('Find')+V(glyph(r))+h,s:['number','n'+r]};}
 if(lvl==2){r=2+rnd(6);for(i=0;i<r;i++)h+=V(cookie(),50);return{o:options(all,r,n),d:glyph,r:r,h:T('Count')+h,s:['count']};}
 r=3+rnd(5);for(i=1;i<r;i++)h+=V(cookie(),44);return{o:options(all,r,n),d:glyph,r:r,h:h+T('+')+V(cookie(),44)+T('= ?'),s:['more']};},
letter:function(n,k){var r=UP[rnd(UP.length)],low=function(v){return glyph(v.toLowerCase());};if(lvl==1)return{o:options(UP,r,n),d:glyph,r:r,h:T('Find the letter')+V(glyph(r)),s:['letter','L'+r]};
 if(lvl==2)return{o:options(UP,r,n),d:low,r:r,h:T('Find the small letter for')+V(glyph(r)),s:['small','L'+r]};
 return{o:options(UP,k,n),d:glyph,r:k,h:T('First letter of')+FR(k)+T(CAST[k].n.replace(/^./,'_')),s:['starts','F'+k]};},
color:function(n,k){var a=keys(COL),r=a[rnd(8)],m=[['red','yellow','orange'],['yellow','blue','green'],['red','blue','purple']][rnd(3)];if(lvl==1||(lvl==2&&Math.random()<.4))return{o:options(a,r,n),d:blob,r:r,h:T('Look behind')+V(blob(r)),s:['color',r]};
 return{o:options(a,m[2],n),d:blob,r:m[2],h:T('Mix')+V(blob(m[0]))+T('+')+V(blob(m[1]))+T('= ?'),s:['mix',m[0],'and',m[1],'make']};},
mix:function(n,k){var q=['shape','number','letter','color'];last=last===null?rnd(4):(last+1+rnd(2))%4;return MAKE[q[last]](n,k);}};
var prev=null;
function ask(a,n){clear();miss=0;var c,at,i,g,t,cnt=[4,6,8][lvl-1],tries=0;do{c=MAKE[ROOMS[room].q](cnt,a[n]);}while(c.r===prev&&++tries<20);prev=c.r;
 c.o=mix(c.o);at=mix([0,1,2,3,4,5,6,7]);for(i=0;i<8;i++){g=spots[at[i]];if(i<c.o.length){g.val=c.o[i];t=mk('tag',svg(60,60,c.d(c.o[i])),g.el);if(c.d==glyph||c.o.length&&ROOMS[room].q=='letter')add(t,'big1');if(c.o[i]===c.r){target=at[i];put(at[i],a[n]);}}else add(g.el,'off');}
 left=3-n;ask.next=function(){ask(a,n+1);};clue(c.h);repeat=c.s;busy=false;first();say(repeat);}
function watch(a){var i,at=mix([0,1,2,3,4,5,6,7]),order=mix(a);clue(T('Remember where they hide!'));repeat=['look'];
 for(i=0;i<a.length;i++){put(at[i],a[i]);add(spots[at[i]].el,'pop');}sfx('pop');busy=true;first();
 after(2600+a.length*900,function(){for(i=0;i<8;i++){rem(spots[i].el,'pop');if(spots[i].who)add(spots[i].el,'hid');}sfx('bad');after(700,function(){for(i=0;i<8;i++)rem(spots[i].el,'hid');where(order,0);});});}
function where(a,n){var i;miss=0;for(i=0;i<8;i++)if(spots[i].who==a[n]&&!spots[i].done)target=i;left=a.length-n;where.next=function(){where(a,n+1);};clue(T('Where is '+CAST[a[n]].n+'?')+FR(a[n]));repeat=['where','F'+a[n]];busy=false;say(repeat);}

function tap(i){var s=spots[i],w,d;if(busy||has(s.el,'off'))return;
 if(s.done){add(s.el,'wig');setTimeout(function(){rem(s.el,'wig');},500);return;}
 if(quest==0?s.who:i==target)return found(i);
 miss++;busy=true;add(s.el,'wig');sfx('bad');
 if(quest==2&&s.who){add(s.el,'pop');d=say(['other','F'+s.who]);after(Math.max(1500,d),function(){rem(s.el,'pop');add(s.el,'hid');after(500,function(){rem(s.el,'hid');});});}
 else{w=mk('bug',svg(60,60,E(30,34,22,20,'#e0302b')+C(30,14,10,INK)+L('M30 16 V54',INK,3)+C(20,30,4,INK)+C(40,30,4,INK)+C(22,43,4,INK)+C(38,43,4,INK)),s.el);w.style.zIndex=9;setTimeout(function(){if(w.parentNode)w.parentNode.removeChild(w);},1300);d=say([['nobody'],['oops'],['close']][miss%3]);}
 after(Math.max(1000,d*.8),function(){rem(s.el,'wig');busy=false;if(miss>=2){help(1);}});}
function help(auto){if(busy)return;var i,t=target;if(quest==0){t=-1;for(i=0;i<8;i++)if(spots[i].who&&!spots[i].done){t=i;break;}}if(t<0)return;miss=0;var s=spots[t],g=keys(SAVE.got),k=g.length?g[rnd(g.length)]:'L';
 say(['hint']);power(k,$('play'),s.x+85,s.y+70);add(s.el,'hint');setTimeout(function(){rem(s.el,'hint');},2400);}
function found(i){var s=spots[i],k=s.who,nu=!SAVE.got[k],f,d,had=keys(SAVE.got).length;busy=true;s.done=1;rem(s.el,'pk1');rem(s.el,'pk2');rem(s.el,'pk3');rem(s.el,'hint');add(s.el,'pop');sfx('good');SAVE.got[k]=1;save();left--;
 power(k,$('play'),s.x+85,s.y-10);
 if(quest==0){peekClue();f=total-left;d=say(nu?['n'+f,'W'+k]:['n'+f,'F'+k]);}else d=say(nu?['found','F'+k,'W'+k]:['found','F'+k]);
 after(Math.max(1500,d+250),function(){turn++;showTurn();
  if(nu&&had==9){say(['ten']);tenth=1;}
  if(left>0){if(quest==0)busy=false;else if(quest==1)ask.next();else where.next();}
  else{quest++;if(quest<3)after(tenth?2600:quest==1?(say(['all'])||0)+300:300,function(){tenth=0;begin();});else win3();}});}
var tenth=0;
function win3(){var o=$('over'),i,h='',seen={},n=0,b;if(SAVE.stars[room]<3)SAVE.stars[room]=lvl;save();sfx('win');
 for(i=0;i<met.length&&n<5;i++)if(!seen[met[i]]){seen[met[i]]=1;n++;h+='<div class="f hop" style="-webkit-animation-delay:'+i*.12+'s;animation-delay:'+i*.12+'s">'+friend(met[i])+'</div>';}
 var st='';for(i=0;i<3;i++)st+=V(i<SAVE.stars[room]?star(30,32,28,'#ffc629'):star(30,32,28,'#d8d0ee'),96);
 $('card').innerHTML='<h2 style="margin-top:26px">You won a star!</h2><div>'+st+'</div><div class="row" style="margin-top:4px;height:160px">'+h+'</div>';o.style.display='block';if(foc)rem(foc,'foc');foc=null;
 var r=room;b=btn('big',lvl<3?'Harder!':'Again!',$('card'),180,390,'Play again',function(){enter(r);});b.style.width='280px';focusOn(b,true);b=btn('big alt','House',$('card'),490,390,'Back to the house',back);b.style.width='270px';
 for(i=0;i<3;i++)power('C',$('over'),250+i*390,170+i%2*60);after(700,function(){say(['starw']);});}

/* ---------- Grown-ups: names and photos. Nothing here leaves the device. ---------- */
function gate(){var o=$('over'),a=3+rnd(5),b=6+rnd(4),r=mix([a+b,a+b+2,a+b-3]),i;$('card').innerHTML='<h2 style="margin-top:80px">Grown-ups only</h2><p style="font-size:44px;margin-top:20px">'+a+' + '+b+' = ?</p>';o.style.display='block';rem(foc,'foc');foc=null;
 for(i=0;i<3;i++)(function(v,i){var x=btn('big alt',v,$('card'),130+i*240,330,String(v),function(){if(v==a+b)setup();else home();});x.style.width='200px';if(!i)focusOn(x,true);})(r[i],i);}
var draft;
/* Our own letters, so the TV keyboard never opens. A real keyboard works here too. */
var typing=null;
function letters(k,i){var o=$('over'),c=$('card'),s=k.name,low='ABCDEFGHIJKLMNOPQRSTUVWXYZ',j,t,f;
 function draw(){t.innerHTML='';t.appendChild(document.createTextNode(s+(s.length<12?'_':'')));}
 function put(ch){if(s.length<12&&!/\d/.test(ch)){s+=s&&s.slice(-1)!=' '?ch.toLowerCase():ch;draw();}}
 function del(){s=s.slice(0,-1);draw();}
 function end(){typing=null;o.style.display='none';c.className='';k.name=s.replace(/^\s+|\s+$/g,'');foc=null;setup('',i);}
 c.className='keys';c.innerHTML='<h2>Type a name</h2>';t=mk('typed','',c);draw();o.style.display='block';if(foc)rem(foc,'foc');foc=null;
 for(j=0;j<26;j++)(function(ch,j){var b=btn('key',ch,c,44+(j%9)*96,206+Math.floor(j/9)*92,ch,function(){put(ch);});if(!j)f=b;})(low.charAt(j),j);
 j=btn('key','&larr;',c,44+8*96,390,'Delete',del);
 j=btn('big alt','Clear',c,200,492,'Clear',function(){s='';draw();});j.style.width='220px';j=btn('big','Done',c,460,492,'Done',end);j.style.width='280px';
 typing={put:put,del:del,end:end};focusOn(f,true);}
function setup(msg,at){at=at||0;var h=$('setup'),i;if(cur!='setup'){show('setup');draft=cleanKids(SAVE.kids);while(draft.length<2)draft.push({name:'',av:draft.length,photo:''});}h.innerHTML='';foc=null;
 mk('bg',svg(1280,720,R(0,0,1280,720,0,'#5b3fa8')),h);mk('head','Who is playing?',h,'h1');
 for(i=0;i<2;i++)(function(i){var k=draft[i],b=mk('box','',h),m,t,j,f;b.style.left=(60+i*600)+'px';m=mk('me','',b);m.appendChild(face(k));
  mk('lb','Name',b);t=btn('nm','',b,186,60,'Name. Press to change',function(){letters(k,i);});t.appendChild(document.createTextNode(k.name||'Press to add'));if(i==at)setTimeout(function(){if(cur=='setup')focusOn(t,true);},20);
  for(j=0;j<6;j++)(function(j){btn('av',kidPic(j),b,26+j*87,190,'Drawn face '+(j+1),function(){k.av=j;k.photo='';setup();});})(j);
  f=document.createElement('input');f.type='file';f.accept='image/*';f.className='file';f.tabIndex=-1;b.appendChild(f);f.onchange=function(){if(f.files[0])shrink(f.files[0],function(p){if(p){k.photo=p;setup();}else setup('That photo did not open. Try a JPG.');});};
  var x=btn('pill',k.photo?'Change photo':'Add photo',b,26,300,'Add photo',function(){f.click();});x.style.width='240px';x=btn('pill','Clear',b,290,300,'Clear this child',function(){draft[i]={name:'',av:i,photo:''};setup();});x.style.width='160px';})(i);
 var pf=document.createElement('input');pf.type='file';pf.className='file';pf.tabIndex=-1;h.appendChild(pf);pf.onchange=function(){var r=new FileReader();r.onload=function(){try{var a=JSON.parse(r.result);if(!a.tuckaway)throw 0;draft=cleanKids(a.kids);while(draft.length<2)draft.push({name:'',av:1,photo:''});setup('Loaded. Press Save.');}catch(e){setup('That is not a badge file.');}};r.readAsText(pf.files[0]);};
 var b=btn('pill','Load badge file',h,60,546,'Load badge file',function(){pf.click();});b.style.width='270px';
 b=btn('pill','Unlock photos',h,350,546,'Unlock photos',codepad);b.style.width='240px';
 b=btn('pill','Reset stars',h,610,546,'Reset stars and friends',function(){if(!b2.sure){b2.sure=1;b2.innerHTML='Press again';return;}SAVE.stars=[0,0,0,0,0];SAVE.got={};save();b2.innerHTML='Done';});b.style.width='220px';var b2=b;
 b=btn('pill','Cancel',h,850,546,'Cancel',back);b.style.width='150px';b=btn('pill','Save',h,1020,546,'Save',function(){SAVE.kids=cleanKids(draft);if(save())back();else setup('This browser will not save. The names will stay until you close the page.');});b.style.width='200px';b.style.background='#ffd21f';
 var n=mk('','',h,'p');n.id='note';n.appendChild(document.createTextNode(msg||'Names and photos stay on this device. On a TV, press Unlock photos. To test your remote, press its number buttons here.'));if(msg)focusOn(b,true);}
/* The photo pack is locked with AES-256-GCM. The key comes from a 20 digit code (PBKDF2, 600,000 rounds). */
function bytes(s){return new Uint8Array(b64(s));}
function unlock(code,cb){var c=window.crypto&&(crypto.subtle||crypto.webkitSubtle),u=new Uint8Array(20),i;for(i=0;i<20;i++)u[i]=code.charCodeAt(i);
 if(!c){cb(null,'This browser is too old to unlock photos. Pick a drawn face.');return;}
 try{c.importKey('raw',u,{name:'PBKDF2'},false,['deriveKey']).then(function(k){return c.deriveKey({name:'PBKDF2',salt:bytes(LOCKED.s),iterations:LOCKED.n,hash:{name:'SHA-256'}},k,{name:'AES-GCM',length:256},false,['decrypt']);}).then(function(k){return c.decrypt({name:'AES-GCM',iv:bytes(LOCKED.iv)},k,bytes(LOCKED.d));}).then(function(p){var a=new Uint8Array(p),t='',i;for(i=0;i<a.length;i++)t+=String.fromCharCode(a[i]);cb(JSON.parse(decodeURIComponent(escape(t))));},function(){cb(null,'That code did not work. Check it and try again.');});}
 catch(e){cb(null,'This browser cannot unlock photos. Pick a drawn face.');}}
function codepad(){var o=$('over'),c=$('card'),s='',t,j,f,wait=false;
 function draw(){var h='',i;for(i=0;i<20;i++)h+=(i&&i%4==0?' &nbsp;':'')+(s.charAt(i)||'_');t.innerHTML=h;}
 function put(ch){if(wait||!/\d/.test(ch)||s.length>19)return;s+=ch;draw();if(s.length==20){wait=true;t.innerHTML='Unlocking...';var r=run;setTimeout(function(){unlock(s,function(p,m){if(r!=run)return;typing=null;o.style.display='none';c.className='';foc=null;if(p){SAVE.kids=cleanKids(p.kids);draft=cleanKids(p.kids);setup(save()?'Unlocked and saved on this device.':'Unlocked, but this browser will not remember it.');}else setup(m);});},60);}}
 function del(){if(!wait){s=s.slice(0,-1);draw();}}
 function end(){if(wait)return;typing=null;o.style.display='none';c.className='';foc=null;setup();}
 c.className='keys';c.innerHTML='<h2>Type the photo code</h2>';t=mk('typed code','',c);draw();o.style.display='block';if(foc)rem(foc,'foc');foc=null;
 for(j=0;j<10;j++)(function(n,j){var b=btn('key wide',n,c,130+(j%5)*140,206+Math.floor(j/5)*110,n,function(){put(n);});if(!j)f=b;})(String((j+1)%10),j);
 j=btn('big alt','Back',c,200,470,'Back',end);j.style.width='220px';j=btn('big alt','&larr; Delete',c,460,470,'Delete',del);j.style.width='280px';
 typing={put:put,del:del,end:end};focusOn(f,true);}
function shrink(file,cb){var u=(window.URL||window.webkitURL).createObjectURL(file),i=new Image();i.onerror=function(){cb('');};i.onload=function(){var c=document.createElement('canvas'),w=i.width,h=i.height,z=Math.min(w,h);c.width=c.height=200;c.getContext('2d').drawImage(i,(w-z)/2,(h-z)*.3,z,z,0,0,200,200);cb(c.toDataURL('image/jpeg',.8));};i.src=u;}

if(location.hash=='#play'&&window.history.replaceState)try{history.replaceState(null,'','#house');}catch(e){}
fit();title();
