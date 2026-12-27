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
function goodPhoto(p){return typeof p=='string'&&p.length<200000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(p);}
var MAXP=4;
/* A player has a name and a photo, a drawn face (av) or one of our friends (pal). Empty places are dropped. */
function cleanKids(a){var r=[],i,k;for(i=0;a&&i<a.length&&r.length<MAXP;i++){k=a[i]||{};k={name:String(k.name||'').slice(0,12),av:(k.av|0)%6,pal:/^[BSLTMFNZPCD]$/.test(k.pal)?k.pal:'',photo:goodPhoto(k.photo)?k.photo:''};if(k.name||k.photo||k.pal)r.push(k);}return r;}
SAVE.kids=cleanKids(SAVE.kids);SAVE.got=SAVE.got||{};SAVE.know=SAVE.know||{};while(SAVE.stars.length<7)SAVE.stars.push(0);

/* ---------- Sound: voice clips and music made in code ---------- */
var AC=null,vBus,mBus,vBuf=[],now=null,tune=null,room=-1;
function b64(s){var b=atob(s),n=b.length,u=new Uint8Array(n);while(n--)u[n]=b.charCodeAt(n);return u.buffer;}
function audioOn(){
 if(AC){if(AC.state=='suspended'&&AC.resume)AC.resume();return;}
 var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 try{try{AC=new A({sampleRate:24000});}catch(x){AC=new A();}vBus=AC.createGain();vBus.connect(AC.destination);mBus=AC.createGain();mBus.connect(AC.destination);setSnd();if(AC.resume)AC.resume();
 music();(function part(i){if(i>=VOICE.b.length)return;AC.decodeAudioData(b64(VOICE.b[i]),function(b){vBuf[i]=b;VOICE.b[i]='';if(wait){var w=wait;wait=null;say(w);}part(i+1);},function(){});})(0);}catch(e){}
}
function loud(){return SAVE.calm===0?.5:.28;}
function setSnd(){if(!AC)return;mBus.gain.value=SAVE.snd==0?loud():0;vBus.gain.value=SAVE.snd<2?1:0;if(SAVE.snd==2)hush();}
var wait=null,srcs=[];
function hush(){var i;wait=null;for(i=0;i<srcs.length;i++)try{srcs[i].stop(0);}catch(e){}srcs=[];}
/* Words and reasons are decoded when first needed. Only the last 30 are kept, to spare the TV's memory. */
var vOne={},vOrd=[];
function clip(k){AC.decodeAudioData(b64(VOICE.w[k][1]),function(b){if(!vOne[k])vOrd.push(k);vOne[k]=b;while(vOrd.length>30)delete vOne[vOrd.shift()];if(wait&&wait.indexOf(k)>=0){var w=wait;wait=null;say(w);}},function(){VOICE.w[k]=[0,''];delete VOICE.w[k];});}
function say(list){
 var i,t,s,c,len=0;for(i=0;i<list.length;i++)len+=(VOICE.w[list[i]]?VOICE.w[list[i]][0]:(VOICE.i[list[i]]||[0,0])[1])+.06;
 if(!AC||SAVE.snd==2)return len*1000;hush();
 for(i=0;i<list.length;i++)if(VOICE.w[list[i]]&&!vOne[list[i]]){wait=list;clip(list[i]);return len*1000;}
 for(i=0;i<list.length;i++)if(VOICE.i[list[i]]&&!vBuf[VOICE.i[list[i]][2]]){wait=list;return len*1000;}wait=null;t=AC.currentTime+.05;for(i=0;i<list.length;i++){s=vOne[list[i]];if(s){c=AC.createBufferSource();c.buffer=s;c.connect(vBus);c.start(t);srcs.push(c);t+=s.duration;continue;}c=VOICE.i[list[i]];if(!c)continue;s=AC.createBufferSource();s.buffer=vBuf[c[2]];s.connect(vBus);s.start(t,Math.max(0,c[0]-.03),c[1]+.1);srcs.push(s);t+=c[1]+.06;}
 if(SAVE.snd==0){try{mBus.gain.cancelScheduledValues(AC.currentTime);mBus.gain.setTargetAtTime(.1,AC.currentTime,.08);mBus.gain.setTargetAtTime(loud(),AC.currentTime+len,.5);}catch(e){}}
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
 var dg=k>=48&&k<=57?k-48:k>=96&&k<=105?k-96:-1;
 if(hold&&cur=='album'){if(k==37||n=='ArrowLeft')hold.move(-1,0);else if(k==39||n=='ArrowRight')hold.move(1,0);else if(k==38||n=='ArrowUp')hold.move(0,-1);else if(k==40||n=='ArrowDown')hold.move(0,1);else if(k==13||k==32||k==23||k==195||n=='Enter'){if(!e.repeat)hold.drop();}else if(k==461||k==10009||k==27||k==8||n=='GoBack'||n=='BrowserBack')hold.undo();e.preventDefault();return;}
 if(typing){if(k==8){typing.del();e.preventDefault();return;}if((k>=48&&k<=57)||(k>=96&&k<=105)){typing.put(String((k-48)%48));e.preventDefault();return;}if(k>=65&&k<=90&&!e.ctrlKey&&!e.metaKey){typing.put(String.fromCharCode(k));e.preventDefault();return;}if(k==461||k==10009||k==27||n=='GoBack'||n=='BrowserBack'){typing.end();e.preventDefault();return;}}
 if(dg>0&&!e.repeat){var a=navs(),q;for(q=0;q<a.length;q++)if(a[q].num===dg){focusOn(a[q],true);a[q].go(a[q]);break;}e.preventDefault();return;}
 if(k==37||n=='ArrowLeft'){if(inp)return;move(-1,0);}else if(k==39||n=='ArrowRight'){if(inp)return;move(1,0);}else if(k==38||n=='ArrowUp')move(0,-1);else if(k==40||n=='ArrowDown')move(0,1);
 else if(k==13||(k==32&&!inp)||n=='Enter'||k==23||k==195){if(e.repeat){e.preventDefault();return;}if(inp){if(k==32)return;move(0,1);}else if(foc&&navs().indexOf(foc)>=0)foc.go(foc);else move(0,1);}
 else if(k==461||k==10009||k==27||n=='GoBack'||n=='BrowserBack'||(k==8&&!inp)){if(cur=='title'||cur=='home'&&$('over').style.display!='block')return;back();}
 else return;e.preventDefault();});
document.addEventListener('keyup',function(e){if(e.keyCode==32)e.preventDefault();});
/* Pointer remotes: the nearest button lights up, wherever the pointer is, and OK presses it. */
var px=-99,py=-99,fresh=0;
function near(x,y){var a=navs(),i,r,dx,dy,d,b=null,best=1e9;for(i=0;i<a.length;i++){r=a[i].getBoundingClientRect();dx=Math.max(r.left-x,0,x-r.right);dy=Math.max(r.top-y,0,y-r.bottom);d=Math.sqrt(dx*dx+dy*dy)*1000+Math.abs(x-r.left-r.width/2)+Math.abs(y-r.top-r.height/2);if(a[i]==foc)d-=14000;if(d<best){best=d;b=a[i];}}return b;}
document.addEventListener('mousemove',function(e){if(Math.abs(e.clientX-px)+Math.abs(e.clientY-py)<5)return;px=e.clientX;py=e.clientY;if(hold){hold.to(px,py);return;}var b=near(px,py);if(b&&b!=foc)focusOn(b,true);});
/* Every click goes to the lit button, so a small slip while pressing OK does not matter. */
document.addEventListener('click',function(e){if(e.target&&e.target.type=='file')return;e.stopPropagation();e.preventDefault();if(!e.isTrusted&&e.target.go){e.target.go(e.target);return;}
 var t=new Date().getTime();if(t-fresh<250)return;fresh=t;var b;if(hold){if(e.detail)hold.to(e.clientX,e.clientY);hold.drop();return;}if(e.detail===0&&foc)b=foc;else{b=near(e.clientX,e.clientY);}if(b){focusOn(b,true);b.go(b);}},true);
/* The TV Back button usually goes back one page, so each inner screen adds one. */
function back(){if(location.hash=='#play')history.back();else home();}
window.addEventListener('hashchange',function(){if(location.hash!='#play'&&cur!='home'&&cur!='title')home();});
function show(id){hush();run++;typing=null;hold=null;var w=$('stage').querySelectorAll('.won'),q;for(q=0;q<w.length;q++)w[q].parentNode.removeChild(w[q]);$('album').className='scr';mode='';$('card').className='';$('over').style.display='none';$(cur).className='scr';cur=id;$(id).className='scr on';if(foc)rem(foc,'foc');foc=null;if(id!='title'&&id!='home'&&location.hash!='#play')location.hash='play';}
var run=0;function after(ms,fn){var r=run;setTimeout(function(){if(r==run)fn();},ms);}
function fit(){var w=window.innerWidth||1280,h=window.innerHeight||720,s=Math.min(w/1280,h/720),t='translate('+Math.round((w-1280*s)/2)+'px,'+Math.round((h-720*s)/2)+'px) scale('+s+')',e=$('stage').style;e.webkitTransform=t;e.transform=t;}
window.addEventListener('resize',fit);

/* ---------- Children in the corner ---------- */
function face(k){if(k.photo){var i=document.createElement('img');i.alt='';i.src=k.photo;return i;}var d=mk('',k.pal?friend(k.pal):kidPic(k.av));if(k.pal)d.style.background='#d6ecff';d.style.height='100%';return d;}
function kids(){return SAVE.kids;}
var turn=0;
/* Shows everyone who is playing. In a room with three or four players, only this child and the next one. */
function corner(par,x,y,dy,dx,only){var a=kids(),i,g=only||group(),old=par.querySelectorAll('.kid');for(i=0;i<old.length;i++)par.removeChild(old[i]);if(!a.length)g=[-1];
 for(i=0;i<g.length;i++){var d=mk('kid','',par),p,k=a[g[i]];d.who=g[i];d.style.left=(x+i*(dx||0))+'px';d.style.top=(y+i*dy)+'px';mk('hb','',d);if(k){p=mk('ph','',d);p.appendChild(face(k));if(k.name&&!(dx&&g.length>2))mk('','',d,'b').appendChild(document.createTextNode(k.name));}mk('ge','',d);}}
/* The headband of the last friend each child named sits above the frame; the photo is not changed */
function playCorner(){var g=group();if(g.length>2)g=[nextOf(turn),turn];corner($('play'),40,g.length>1?440:576,136,0,g);}
function showTurn(){if(cur!='play')return;playCorner();var a=$('play').querySelectorAll('.kid'),i,w;for(i=0;i<a.length;i++){w=Math.max(0,a[i].who);if(kids().length&&w==turn)add(a[i],'turn');a[i].querySelector('.ge').innerHTML=gemPic()+'<span>'+(score[w]||0)+'</span>';a[i].querySelector('.hb').innerHTML=bandOn[w]?bandPic(bandOn[w]):'';}}

/* ---------- Title and home ---------- */
var STAR=star(17,18,16,'#ffc629'),NOSTAR=star(17,18,16,'#d8d0ee');
function title(){var t=$('title'),i,s=R(0,0,1280,720,0,'#5b3fa8'),x;
 for(i=0;i<30;i++)s+=star(30+(i*211)%1240,30+(i*89)%430,8,'#7b5fd0');
 s+=P('M0 560 Q320 470 640 540 T1280 520 V720 H0z','#19a78b')+S('M0 580 Q320 490 640 560 T1280 540','#fff',5);
 mk('bg',svg(1280,720,s),t);mk('','Tuckaway House',t,'h1');mk('','Eleven friends love to hide. Can you crack the clues?',t,'p');
 for(i=0;i<11;i++){x=mk('cast',friend(ORDER[i]),t);x.style.width=x.style.height='132px';x.style.left=(14+i*112)+'px';x.style.top=(i%2?372:345)+'px';}
 mk('bg',svg(1280,720,P('M0 610 Q320 530 640 590 T1280 575 V720 H0z','#0f7f6a')),t);
 focusOn(btn('big','Play',t,500,236,'Play',function(){audioOn();home(1);players(function(){home(1);},1);}),true);foc.style.width='280px';foc.num=1;var b=btn('pill','Refresh',t,1100,28,'Refresh the game',function(){location.reload();});b.style.width='150px';
}
function home(first){var h=$('home'),i,s;show('home');room=-1;h.innerHTML='';
 s=R(0,0,1280,720,0,'#ff7a59')+E(200,150,150,40,'#ff9a7f')+E(1130,110,130,34,'#ff9a7f')+P('M0 610 Q640 560 1280 610 V720 H0z','#19a78b');
 s+=P('M640 8 L978 236 H302z','#5b3fa8')+P('M640 8 L1000 250 L978 264 L640 40 L302 264 L280 250z','#3a2478')+R(322,236,636,450,0,'#7b5fd0')+R(850,40,46,110,4,'#3a2478')+S('M322 676 H958');
 mk('bg',svg(1280,720,s),h);mk('','Pick a room',h,'h1');treasure(h);
 var pos=[[470,98,340,134],[336,250,300,204],[644,250,300,204],[336,470,300,204],[985,276,262,194],[1000,64,236,150],[985,484,262,194]],f=null;
 for(i=0;i<7;i++)(function(i){var lock=i==5&&total()<OPEN,r=ROOMS[i],q=pos[i],b=btn('room','',h,q[0],q[1],r.n,function(){if(lock)say(['locked']);else enter(i);}),j,st='';b.style.width=q[2]+'px';b.style.height=q[3]+'px';
  mk('in',svg(1280,720,mute(r.bg()),'preserveAspectRatio="xMidYMid slice"'),b);if(lock){mk('lkd','<div>'+LOCK+'</div>'+(OPEN-total())+' more star'+(OPEN-total()==1?'':'s'),b);return;}
  var a=mk('pal',i==5?'':friend(i<5?ORDER[i*2]:'P'),b),c=mk('pal',i==5?'':friend(i<5?ORDER[i*2+1]:'T'),b);a.style.left='14px';c.style.left='88px';if(i==0){a.style.width=a.style.height=c.style.width=c.style.height='70px';a.style.bottom=c.style.bottom='6px';c.style.left='76px';a.style.left='20px';}else a.style.bottom=c.style.bottom=i==4||i==6?'46px':'14px';
  mk('lab',r.n+(i?'<br><small>'+TOPIC[i]+'</small>':''),b);for(j=0;j<3;j++)st+='<i>'+svg(34,34,j<SAVE.stars[i]?STAR:NOSTAR)+'</i>';mk('sts',st,b);if(!f||SAVE.stars[i]<SAVE.stars[f.i]){f=b;f.i=i;}})(i);
 var b=btn('room','',h,644,470,'Sticker book',album);b.style.width='300px';b.style.height='204px';mk('in','',b).style.background='#ffd45e';mk('lab','Sticker book',b);
 homeStickers(b);
 b=btn('pill sml','Start page',h,44,634,'Start page',function(){show('title');focusOn($('title').querySelector('.nav'),true);});b.style.width='112px';b=btn('pill sml','Refresh',h,162,634,'Refresh the game',function(){location.reload();});b.style.width='112px';
 b=btn('pill',sndName(),h,44,470,'Sound',function(b){audioOn();SAVE.snd=(SAVE.snd+1)%3;save();setSnd();b.innerHTML=sndName();});b.style.width='230px';
 b=btn('pill','Grown-ups',h,44,556,'Grown-ups',gate);b.style.width='230px';
 corner(h,44,262,0,group().length>2?48:118);if(kids().length){b=btn('chg','Change',h,36,256,'Change who is playing',function(){players(function(){home();});});}(function(){var a=h.querySelectorAll('.ge'),i;for(i=0;i<a.length;i++)a[i].style.display='none';})();focusOn(f,true);if(first)say(['hello']);}
/* The treasure tray: ten gems to a row, each row its own color, so tens and ones can be seen. A full hundred becomes one big gem. */
var GC=[['#19c3c9','#6fe6e4'],['#f0569a','#ffa6cd'],['#ffb52e','#ffe08a'],['#8b5fe0','#c9b1ff'],['#35a24a','#9be3a6'],['#e8412f','#ffa294'],['#3f7ff5','#a9c9ff'],['#ff8a1f','#ffc78f'],['#c43fc0','#f0a5ee'],['#0f8a8f','#7fd3d0']];
function gemAt(x,y,z,r,o){var c=GC[r%10];return G('translate('+x+' '+y+') scale('+z/48+')',P('M14 4 H34 L45 17 L24 44 L3 17z',c[0])+P('M14 4 L24 17 L34 4z M14 17 H34 L24 44z',c[1]));}
function gemRows(n,from,z,w){var i,s='';for(i=from;i<n;i++)s+=gemAt((i%10)*w+(i%10>4?w*.35:0),Math.floor(i/10)*z,z,Math.floor(i/10));return s;}
function treasure(h){var n=SAVE.gems||0,m=n%100,was=Math.min(n,SAVE.gemSeen||0),k=Math.max(0,m-(n-was)),z=Math.min(24,Math.floor(116/Math.max(1,Math.ceil(m/10)))),b=btn('tray','<b>'+n+'</b><span>gem'+(n==1?'':'s')+'</span>',h,28,88,n+' gems. Count them',count10),j,H='';
 for(j=0;j<Math.min(5,Math.floor(n/100));j++)H+='<i>'+svg(48,48,gemAt(0,0,48,0))+'</i>';if(H)mk('hun',H,b);
 mk('gr',svg(250,120,gemRows(k,0,z,24)),b);if(!n)mk('nog','Win gems in the rooms!',b);if(m>k)mk('gr drop',svg(250,120,gemRows(m,k,z,24)),b);if(SAVE.gemSeen!==n){SAVE.gemSeen=n;save();if(m>k)after(450,function(){sfx('pop');});}}
/* A closer look: count the rows in tens, then the ones */
function count10(){var n=SAVE.gems||0,m=n%100,t=Math.floor(m/10),o=m%10,hu=n-m,z=Math.min(66,Math.floor(400/Math.max(1,Math.ceil(m/10)))),c=card('ask','<h2></h2>'),i,rows=[],b,w=mk('tot','',c),x=(1160-10.35*70)/2-60,at=0;
 c.firstChild.innerHTML=(hu?hu/100+' hundred'+(hu>100?'s':'')+', ':'')+t+' ten'+(t==1?'':'s')+' and '+o+' one'+(o==1?'':'s');
 for(i=0;i*10<m;i++){b=mk('grow',svg(740,z,G('translate(0 '+(-i*z)+')',gemRows(Math.min(m,i*10+10),i*10,z,70))),c);b.style.left=x+'px';b.style.top=(116+i*z)+'px';b.style.height=z+'px';rows.push(b);}
 b=btn('big','Back',c,440,548,'Back to the house',function(){home();});b.style.width='280px';focusOn(b,true);w.innerHTML=String(hu);
 function next(){if(at>=rows.length)return;var v=Math.min(m,at*10+10);add(rows[at],'lit');pluck(at);w.innerHTML=String(hu+v);at++;var d=VOICE.i['#'+(hu+v)]?say(['#'+(hu+v)]):0;after(Math.max(800,d+150),next);}
 after(500,next);}
function sndName(){return['Music on','Voice only','Quiet'][SAVE.snd];}

/* ---------- Friends shelf ---------- */
function shelf(){var h=$('shelf'),i;show('shelf');h.innerHTML='';mk('bg',svg(1280,720,R(0,0,1280,720,0,'#19a78b')+R(0,352,1280,18,0,'#0f7f6a')+R(0,612,1280,18,0,'#0f7f6a')),h);mk('head','Sticker book',h,'h1');h.lastChild.innerHTML='Friends';
 for(i=0;i<11;i++)(function(k,i){var g=SAVE.got[k],b=btn('pet','<div class="a'+(g?'':' no')+'">'+(g?dressed(k):shadow(k))+'</div>'+(SAVE.gold[k]?'<div class="gs">'+svg(60,60,star(30,32,28,'#ffc629'))+'</div>':'')+'<b>'+(g?'<i>'+k+'</i>'+CAST[k].n.slice(1):'?')+'</b>',h,20+(i%6)*208,124+Math.floor(i/6)*260,g?CAST[k].n:'Still hiding',function(){if(!g){say(['notyet']);return;}say(['me'+k]);power(k,h,b.offsetLeft+100,b.offsetTop+90,b.firstChild);});if(!i)focusOn(b,true);})(ORDER[i],i);
 btn('ico',HOUSE,h,40,20,'Back to the house',back);i=btn('pill','Stickers',h,1050,28,'Sticker pages',album);i.style.width='180px';}
var HOUSE=svg(60,60,P('M30 6 L58 32 H50 V54 H36 V38 H24 V54 H10 V32 H2z','#5b3fa8')),HELP=svg(60,60,P('M30 4 A18 18 0 0 1 40 37 V44 H20 V37 A18 18 0 0 1 30 4z','#ffc629')+R(21,47,18,4,2,'#2b2350')+R(24,53,12,4,2,'#2b2350'));

/* ---------- Powers and each friend's own sound ---------- */
function power(k,par,x,y,body){var i,d,n;for(i=0;i<(SAVE.calm===0?9:5);i++){d=mk('fx',trailPic(k,i),par);d.style.left=(x-22+(i-4)*28)+'px';d.style.top=(y-40-(i%3)*28)+'px';d.style.webkitAnimationDelay=d.style.animationDelay=(i%4)*.15+'s';(function(d){setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2300);})(d);}
 tone(k);if(body){n=['hop','tall','spin'][rnd(3)];add(body,n);setTimeout(function(){rem(body,n);},1900);}}
/* [start Hz, end Hz, delay, length, wave] */
var SND={B:[[300,900,0,.12],[400,1200,.14,.12],[500,1500,.28,.12]],S:[[200,700,0,.25],[700,250,.25,.3]],L:[[880,880,0,.7],[1109,1109,.1,.7],[1319,1319,.2,.9]],T:[[523,587,0,.2],[659,698,.18,.2],[784,880,.36,.3]],M:[[523,523,0,.2],[659,659,.2,.2],[784,784,.4,.2],[1047,1047,.6,.5]],F:[[1568,1568,0,.5],[1319,1319,.16,.5],[1760,1760,.32,.7]],N:[[1200,500,0,.09],[1500,600,.16,.09],[1000,420,.32,.12]],Z:[[180,1400,0,.35,'sawtooth']],P:[[500,900,0,.4,'sine'],[900,420,.38,.5,'sine']],C:[[130,90,0,.16,'square'],[150,100,.18,.16,'square'],[110,70,.36,.25,'square']],D:[[500,700,0,.1],[560,790,.14,.1],[620,860,.28,.1],[700,980,.42,.18]]};
function tone(k){if(!AC||SAVE.snd==2)return;var a=SND[k],i,o,g,t,s;for(i=0;i<a.length;i++){s=a[i];t=AC.currentTime+.02+s[2];o=AC.createOscillator();g=AC.createGain();o.type=s[4]||'triangle';o.frequency.setValueAtTime(s[0],t);o.frequency.exponentialRampToValueAtTime(s[1],t+s[3]);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(s[4]=='sawtooth'||s[4]=='square'?.05:.14,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+s[3]+.1);o.connect(g);g.connect(vBus);o.start(t);o.stop(t+s[3]+.15);}}

/* ---------- Card helpers ---------- */
function card(cls,h){var o=$('over'),c=$('card');c.className=cls;c.innerHTML=h;o.style.display='block';if(foc)rem(foc,'foc');foc=null;whose(o,cls);return c;}
/* Whose round it is stays in view on every card */
function whose(o,cls){var e=o.querySelector('.whose'),a=kids();if(e)o.removeChild(e);if(cur!='play'||!inRound||a.length<2)return;e=mk('whose','',o);mk('ph','',e).appendChild(face(a[turn]));if(a[turn].name)mk('','',e,'b').appendChild(document.createTextNode(a[turn].name));}
function uncard(){$('over').style.display='none';$('card').className='';if(foc)rem(foc,'foc');foc=null;}
/* The little dark key shows which number button on the remote picks this answer */
function key(b,n){b.num=n;mk('rk',String(n),b);return b;}
function who(){var a=kids();return a[turn]?a[turn].name:'';}
function head(el,t){var n=who();el.appendChild(document.createTextNode(n?n+': '+t:t.charAt(0).toUpperCase()+t.slice(1)));}

/* ---------- Questions. Each: {id,t title,h picture,o options,d draw,r right,s spoken,help picture} ---------- */
var MISS=SAVE.miss=SAVE.miss||{};SAVE.off=SAVE.off||{};
function near4(r,lo,step){var a=[r],c=mix([r-2*step,r-step,r+step,r+2*step,r+3*step]),i;for(i=0;i<c.length&&a.length<4;i++)if(c[i]>=lo&&a.indexOf(c[i])<0)a.push(c[i]);return mix(a);}
function big(s){return '<div class="bigq">'+s+'</div>';}
function cookies(n,x,cls){var i,h='';for(i=0;i<n;i++)h+='<span class="ck'+(i>=n-(x||0)?' gone':'')+(cls||'')+'">'+svg(60,60,cookie())+'</span>'+(i%10==9?'<br>':'');return '<div class="cks">'+h+'</div>';}
function row(a,hole){var i,h='';for(i=0;i<a.length;i++)h+='<span class="step'+(i==hole?' q':'')+'">'+(i==hole?'?':a[i])+'</span>';return h;}
function seq(id,start,step,s){var a=[],i,h=1+rnd(4);for(i=0;i<5;i++)a.push(start+i*step);return{id:id,t:step<0?'Count back':'Count in '+step+'s',h:row(a,h),o:near4(a[h],0,Math.abs(step)==1?1:Math.abs(step)>3?Math.abs(step):1),r:a[h],s:s};}
function frame(n,tot){var i,h='';for(i=0;i<tot;i++)h+='<i class="'+(i<n?'f':'')+'"></i>'+(i%5==4&&i%10!=9?'<br>':i%10==9&&i<tot-1?'<br><br>':'');return '<div class="fr">'+h+'</div>';}
var MATH={
back:function(){var top=[10,20,50][lvl-1];return seq('back',top-rnd(top-(lvl==3?20:5)),-1,['back']);},
skip:function(){var st=[[2,10],[2,5],[2,3,5]][lvl-1],k=st[rnd(st.length)],z=lvl==1?rnd(3):rnd(lvl==2?6:8);return seq('skip',k*(z+1),k,['skip'+k]);},
ten:function(){var T=lvl==3?20:10,a=1+rnd(T-1);return{id:'ten',t:'Make '+T,h:big(a+' + ? = '+T),o:near4(T-a,0,1),r:T-a,s:[T==10?'ten':'twenty'],help:frame(a,T)};},
add:function(){var m=[10,15,20][lvl-1],a=2+rnd(Math.min(9,m-4)),b=1+rnd(Math.min(9,m-a));return{id:'add',t:'How many altogether?',h:big(a+' + '+b+' = ?')+(lvl==1?cookies(a)+cookies(b):''),o:near4(a+b,0,1),r:a+b,s:['plus'],help:lvl>1?cookies(a)+cookies(b):''};},
take:function(){var m=[10,15,20][lvl-1],a=Math.max(4,m-rnd(6)),b=1+rnd(Math.min(9,a-1));if(lvl==3&&Math.random()<.5){b=1+rnd(8);return{id:'take',t:'How many still hiding?',h:'<p class="story">10 friends hid. '+b+' are found.</p>'+big('10 &minus; '+b+' = ?'),o:near4(10-b,0,1),r:10-b,s:['hid'],help:cookies(10,b)};}
 return{id:'take',t:'How many are left?',h:big(a+' &minus; '+b+' = ?')+(lvl==1?cookies(a,b):''),o:near4(a-b,0,1),r:a-b,s:['minus'],help:lvl>1?cookies(a,b):''};},
more:function(){var q=rnd(3),a,b,o,i;if(q==0){a=2+rnd(lvl==3?9:5);return{id:'more',t:'Double it!',h:big(a+' + '+a+' = ?'),o:near4(a*2,1,1),r:a*2,s:['dub'],help:cookies(a)+cookies(a)};}
 if(q==1){a=5+rnd(12);return{id:'more',t:'Which number fits?',h:'<p class="story">Bigger than '+a+'. Smaller than '+(a+2)+'.</p>'+big(a+' &lt; ? &lt; '+(a+2)),o:mix([a+1,a-1,a+3,a+5]),r:a+1,s:['btw'],help:row([a-1,a,'?',a+2,a+3],2)};}
 a=rnd(2);b=4+rnd(14);if(b%2!=a)b++;o=[b,b+1,b+3,b-1];return{id:'more',t:a?'Which number is odd?':'Which number is even?',h:'<p class="story">'+(a?'Odd numbers have one left over.':'Even numbers make pairs.')+'</p>',o:mix(o),r:b,s:[a?'odd':'even'],help:cookies(b)};},
pat:function(){var a=mix(keys(SHP)),p=[[0,1],[0,0,1],[0,1,2]][lvl-1],i,h='',n=6;if(lvl==3&&rnd(2))p=[0,1,1,2];for(i=0;i<n;i++)h+=V(SHP[a[p[i%p.length]]],78);var r=a[p[n%p.length]],o=[r];for(i=0;i<4&&o.length<4;i++)if(a[i]!=r)o.push(a[i]);return{id:'pat',t:'What comes next?',h:h+V(glyph('?'),78),o:mix(o),r:r,d:function(v){return pic(SHP[v],96);},s:['pat']};}};
var SOUNDS={Lb:['bl','cl','fl','gl','pl','sl'],Sb:['sc','sm','sn','sp','st','sw'],Di:['ch','sh','ph','th','wh','ck','qu'],Vt:['ai','oa','ea','ee','ay','ie','ue','ui','ew','oo','ow'],Dp:['au','aw','oi','oy','ou','ow']};
/* Spellings that sound the same are never offered together */
var SAME=[['ai','ay'],['ea','ee','ie'],['oa','ow'],['ue','ui','ew','oo'],['au','aw','ow'],['oi','oy'],['ou','ow'],['ck','ch','qu'],['qu','wh'],['wh','sh']];
function alike(a,b){for(var i=0;i<SAME.length;i++)if(SAME[i].indexOf(a)>=0&&SAME[i].indexOf(b)>=0)return true;return false;}
/* A shuffled deck, saved on the device: nothing comes back until everything else has been used, even after a refresh */
if(!SAVE.dk)SAVE.dk={};
function deckOf(id,all){var d=SAVE.dk[id],last=SAVE.dk[id+'!'],x;d=(d||[]).filter(function(v){return all.indexOf(v)>=0;});if(!d.length){d=mix(all);if(d.length>1&&d[0]===last)d.push(d.shift());}x=d.shift();SAVE.dk[id]=d;SAVE.dk[id+'!']=x;return x;}
/* Sounds take turns. A sound this child missed comes back sooner, always with a new word. */
function wordQ(g,want){var S=WORDS[g],M=missed(),m=[],a=[],b=[],i,k,w,o,x,ch,n=[3,4,4][lvl-1];for(k in S){a.push(k);if(M[g+':'+k]&&k!==wordQ.snd)m.push(k);}
 k=want&&S[want]?want:m.length&&Math.random()<.4?m[rnd(m.length)]:deckOf(g,a);wordQ.snd=k;for(i=0;i<S[k].length;i++)b.push(S[k][i][0]);w=deckOf(g+':'+k,b);w=S[k][b.indexOf(w)];ch=k.replace(/\d/,'');
 var q={id:g+w[0],mk:g+':'+k,snd:k,why:WHY[g+k]?g+k:k,s:['p'+g+w[0]],word:w[0],txt:1};
 if(g=='Sp'){q.t='Which one is right?';q.h='<p class="story sp">'+w[1]+'</p>';q.o=mix([w[0]].concat(lvl==1?[w[2][rnd(2)]]:w[2]));q.r=w[0];return q;}
 o=[ch];x=mix(SOUNDS[g]);for(i=0;i<x.length&&o.length<n;i++)if(o.indexOf(x[i])<0&&!alike(ch,x[i]))o.push(x[i]);
 q.t='Finish the word';q.h=big(w[0].replace(ch,'<u>'+ch.replace(/./g,'&nbsp;&nbsp;')+'</u>'))+'<p class="story">'+w[1]+'</p>';q.o=mix(o);q.r=ch;return q;}
var ROOMQ=[['Lb','Sb'],['ten','add','take','more'],['Di'],['Vt','Dp'],['back','skip','pat','more'],['Sp','Dp','Vt','ten','take','skip'],['Di','Lb','Vt','add','back','pat']];
var PRACTICE={Lb:'bl cl fl gl pl sl',Sb:'sc sm sn sp st sw',Di:'ch sh ph th wh ck qu',Vt:'ai oa ea ee ay...',Dp:'au aw oi oy ou ow',Sp:'Spelling rules',back:'Count backwards',skip:'Skip counting',ten:'Make 10 and 20',add:'Adding',take:'Taking away',more:'Doubles, odd, even'};
function topicQ(set){var a=[],i,k;for(i=0;i<set.length;i++)if(!SAVE.off[set[i]]&&!(set[i]=='more'&&lvl==1))a.push(set[i]);if(!a.length)for(k in PRACTICE)if(!SAVE.off[k]&&(lvl>1||k!='more'))a.push(k);if(!a.length)a=['add'];topicQ.last=deckOf('t'+a.join(''),a);k=gen(topicQ.last);k.k=topicQ.last;return k;}
/* Shows one question and calls back with true when the first try was right */
function ask(q,cb,op){op=op||{};
 /* First time for this child: one is shown, one is done together, then alone */
 if(q.k&&!op.on&&!taught(kindOf(q.k))){ask(gen(q.k),function(){ask(gen(q.k),function(){taught(kindOf(q.k),1);after(say(['talone'])+100,function(){ask(q,cb,{on:1});});},{on:1,lit:1,free:1});},{on:1,demo:1});return;}
 busy=true;var c=card('ask','<h2></h2><div class="qh">'+q.h+'</div><div class="hp"></div>'),n=q.o.length,w=q.id.slice(0,2)=='Sp'?250:200,x0=(1160-n*(w+26)+26)/2,j,on=!op.demo,b,right,M=missed();
 if(op.demo||op.lit)c.firstChild.innerHTML=op.demo?'Watch me first!':'';if(!op.demo)head(c.firstChild,op.lit?'do it with me!':q.t);
 again=function(){if(on)say(q.s.concat(op.lit?['ttog']:[]));};b=btn('hear',EAR,c,1048,14,'Hear it again',function(){again();});focusOn(b,true);
 function fill(){var u=c.querySelector('u'),p;if(u)u.innerHTML=q.r;if(q.why){p=c.querySelector('.hp');p.innerHTML='';mk('why','',p).appendChild(document.createTextNode(WHY[q.why]));}}
 /* OK skips the rest of the reason */
 function onward(ms,min,fn){var done=0;function go(){if(done)return;done=1;hush();fn();}after(ms,go);if(q.why)after(min,function(){if(done||c.className!='ask')return;var x=btn('pill nxt','Next',c,900,36,'Next',go);x.style.width='130px';focusOn(x,true);});}
 for(j=0;j<n;j++)(function(v,j){var b=btn('opt'+(q.txt?' tx':''),q.d?q.d(v):String(v),c,x0+j*(w+26),438,String(v),function(){if(!on)return;
   if(v===q.r){on=false;hush();rem(b,'lit');add(b,'yes');sfx('good');fill();var mk1=q.mk||q.id;if(!op.free){if(M[mk1])M[mk1]--;if(!M[mk1])delete M[mk1];gems(1);}save();onward(Math.max(1100,say([op.free?'good':['good','great','wow'][rnd(3)]].concat(q.why?['y_'+q.why]:[]))+300),700,function(){uncard();cb(!op.free);});}
   else if(op.lit){add(b,'wob');setTimeout(function(){rem(b,'wob');},400);again();}
   /* A wrong pick stops the clicking: the answer is shown, then a fresh question comes */
   else{on=false;add(b,'off');sfx('bad');var mk2=q.mk||q.id;M[mk2]=Math.min(4,(M[mk2]||0)+1);save();if(q.help)c.querySelector('.hp').innerHTML=q.help;fill();add(right,'lit');var d=say(['tno'].concat(q.why?['y_'+q.why]:[]));onward(Math.max(2600,d+900),2200,function(){var m=(op.n||0)+1;uncard();if(q.k)ask(gen(q.k,q.snd),cb,{on:1,free:1,lit:m>1,n:m});else cb(false);});}});b.style.width=w+'px';if(q.txt&&String(v).length>6)b.style.fontSize=String(v).length>7?'50px':'58px';key(b,j+1);if(v===q.r){right=b;if(op.lit){add(b,'lit');focusOn(b,true);}}})(q.o[j],j);
 if(op.demo)after(say(['tsh'].concat(q.s))+300,function(){add(right,'lit');fill();if(q.help)c.querySelector('.hp').innerHTML=q.help;after(say(['tsee'].concat(q.why?['y_'+q.why]:[]))+900,function(){uncard();cb(false);});});else again();}
/* ---------- Counting games: hop over the stones, launch the rocket ---------- */
var SCALE=[0,2,4,5,7,9,11,12,14,16];
function pluck(i){if(!AC||SAVE.snd==2)return;var t=AC.currentTime+.01;note(hz(12+SCALE[i%10]),t,.7,.2,'triangle',vBus);note(hz(24+SCALE[i%10]),t,.4,.06,'sine',vBus);}
function choices(c,r,step,yes,no,op){op=op||{};var o=near4(r,0,step),x0=(1160-4*226+26)/2,j,old=c.querySelectorAll('.opt'),on=true;for(j=0;j<old.length;j++)c.removeChild(old[j]);foc=null;focusOn(c.querySelector('.hear'),true);
 for(j=0;j<4;j++)(function(v,j){var b=key(btn('opt low'+(op.lit&&v===r?' lit':''),String(v),c,x0+j*226,486,String(v),function(b){if(!on)return;if(v===r){on=false;rem(b,'lit');add(b,'yes');if(!op.free)gems(1);yes();}else if(op.lit){add(b,'wob');setTimeout(function(){rem(b,'wob');},400);again();}else{on=false;add(b,'off');sfx('bad');no();}}),j+1);b.style.width='200px';if(op.lit&&v===r)focusOn(b,true);})(o[j],j);}
function dash(par,x,y,k,n){var i,d;for(i=0;i<n;i++){d=mk('fx',trailPic(k,i),par);d.style.left=(x-22+(i-n/2)*24)+'px';d.style.top=(y-30-(i%2)*20)+'px';(function(d){setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},1700);})(d);}}
function stones(cb){var st=[[2,10,2],[5,2,10],[3,5,-2,-5,-10]][lvl-1],k=st[rnd(st.length)];if(taught('hop'+k))hopOver(k,cb);else lesson(k,function(){hopOver(k,cb);});}
function hopOver(k,cb){busy=true;var bad=0,ab=Math.abs(k),a=[],i,x,at=1,fr=pick(1)[0],z=from(),bg=R(0,0,1160,672,44,'#bfe9ff')+E(180,70,90,24,'#fff')+E(900,60,70,20,'#fff')+P('M0 190 Q300 150 580 180 T1160 165 V470 H0z','#4db8e8'),s=[];
 function from(){return k<0?ab*(7+rnd(ab==10?4:5)):ab*(lvl==1&&!bad?1:1+rnd(ab==10?4:6));}
 for(i=0;i<6;i++)a.push(z+k*i);for(i=0;i<9;i++)bg+=L('M'+(60+i*125)+' '+(225+(i*67)%200)+' q14 -9 28 0 t28 0','#a9e0f7',5);bg+=P('M0 455 Q580 430 1160 455 V628 Q1160 672 1116 672 H44 Q0 672 0 628z','#fff6e0')+P('M1010 320 Q1080 262 1160 285 V452 Q1050 440 1010 320z','#3fa866')+flower(1096,330,'#fff',10)+flower(1128,392,'#ff8fb8',9);
 var c=card('ask ride','<div class="rb">'+svg(1160,672,bg)+'</div><h2></h2>');head(c.querySelector('h2'),k<0?'back in '+ab+'s':'hop in '+ab+'s');
 again=function(){};btn('hear',EAR,c,1048,14,'Hear it again',function(){again();});
 for(i=0;i<6;i++){x=mk('stone',i<2?String(a[i]):'?',c);x.style.left=(36+i*160)+'px';x.style.top=(330+(i%2)*46)+'px';s.push(x);if(i>1)add(x,'q');}
 var f=mk('hopper',friend(fr),c);function sit(i){f.style.left=(i>5?1032:54+i*160)+'px';f.style.top=(i>5?212:238+(i%2)*46)+'px';}sit(0);
 var gap=mk('gap',(k<0?'&minus;':'+')+ab,c);gap.style.display='none';
 function next(first){var h=c.querySelector('h2');h.innerHTML='';head(h,bad>1?'do it with me!':'you are on '+a[at-1]+'. hop '+(k<0?'back ':'')+ab+'!');add(s[at],'here');gap.style.display='block';gap.style.left=(130+(at-1)*160)+'px';
  again=function(){say((first?['hopby'+k]:[]).concat(['youon','#'+a[at-1],bad>1?'ttog':'wnext']));};again();
  choices(c,a[at],ab==3?1:ab,function(){hush();rem(s[at],'here');rem(s[at],'q');s[at].innerHTML=String(a[at]);sit(at);pluck(at);gap.style.display='none';say(['#'+a[at]]);at++;bad=0;after(900,at<6?next:tune6);},function(){bad++;add(s[at],'wob');after(500,function(){rem(s[at],'wob');});after(say(['tcount'])+150,count);},{free:bad,lit:bad>1});}
 /* After a wrong pick: count the jump out loud, then ask about new numbers */
 function count(){var i,o=c.querySelectorAll('.opt'),p=mk('mini','',c),q=a[at-1];for(i=0;i<o.length;i++)c.removeChild(o[i]);foc=null;focusOn(c.querySelector('.hear'),true);again=function(){};
  q=numline(p,Math.min(q,a[at]),Math.max(q,a[at]),86,fr,1);q.start(a[at-1]);q.jump(a[at-1],a[at],function(){after(700,function(){c.removeChild(p);z=from();if(z==a[0])z+=ab;for(i=0;i<6;i++){a[i]=z+k*i;if(i<at)s[i].innerHTML=String(a[i]);}next();});},ab==2?['tj2']:null);}
 function tune6(){var j;for(j=0;j<6;j++)(function(j){after(j*330,function(){pluck(j+1);add(s[j],'lit');});})(j);after(2100,function(){sit(6);tone(fr);after(Math.max(1200,say(['across'])),function(){uncard();cb();});});}
 focusOn(c.querySelector('.hear'),true);after(say(['hop'+k])+150,function(){pluck(0);say(['#'+a[0]]);after(850,function(){sit(1);pluck(1);say(['#'+a[1]]);after(900,function(){at=2;next(1);});});});}
function rocket(cb){if(!taught('hop-1')){lesson(-1,function(){rocket(cb);});return;}busy=true;var top=[10,12+rnd(6),20][lvl-1],n=top,hole={},i,fr=pick(1)[0],m=mix((function(){var a=[];for(var j=1;j<=top-2;j++)a.push(j);return a;})()).slice(0,[3,4,5][lvl-1]),bg=R(0,0,1160,672,44,'#2b2f7a');for(i=0;i<m.length;i++)hole[m[i]]=1;
 for(i=0;i<34;i++)bg+=C(30+(i*197)%1110,30+(i*83)%400,2+(i%3),'#fff','opacity=".8"');bg+=C(1000,250,62,'#fff0b8')+C(980,232,12,'#efd98a')+C(1022,268,16,'#efd98a')+P('M0 440 Q580 400 1160 440 V628 Q1160 672 1116 672 H44 Q0 672 0 628z','#8b7bd8');
 var c=card('ask ride','<div class="rb">'+svg(1160,672,bg)+'</div><h2 class="lt"></h2>');btn('hear',EAR,c,1048,14,'Hear it again',function(){again();});again=function(){say(['rocket']);};focusOn(c.querySelector('.hear'),true);head(c.querySelector('h2'),'count down!');
 var r=mk('rkt',svg(200,300,P('M70 240 L100 300 L130 240z','#ffb52e','class="flame"')+P('M40 170 L10 236 L52 226z M160 170 L190 236 L148 226z','#d0321f')+P('M100 4 Q160 70 152 240 H48 Q40 70 100 4z','#fff6e0')+P('M100 4 Q130 36 143 78 H57 Q70 36 100 4z','#e8412f')+C(100,134,42,'#8fdcf5','stroke="#8f97a8" stroke-width="8"')+R(48,212,104,16,0,'#19a7ce')),c);mk('pilot',friend(fr),r);
 var b=mk('count',String(top),c),log=mk('log','',c);
 function tick(){if(n<0)return;var v=n;b.innerHTML=hole[v]?'?':String(v);b.className='count'+(hole[v]?' q':'');
  if(hole[v]){c.querySelector('h2').innerHTML='';head(c.querySelector('h2'),'one less than '+(v+1)+'?');again=function(){say(['#'+(v+1),'oneless']);};again();choices(c,v,1,function(){hush();done(v,1);},function(){add(r,'wob');after(600,function(){rem(r,'wob');});after(say(['tback2'])+150,function(){var i,o=c.querySelectorAll('.opt'),p=mk('mini dk','',c),hi=Math.min(top,v+3),q;for(i=0;i<o.length;i++)c.removeChild(o[i]);foc=null;focusOn(c.querySelector('.hear'),true);again=function(){};if(v>2)hole[v-2]=1;
    q=numline(p,v,hi,86,fr,1);q.start(hi);say(['#'+hi]);after(700,function(){(function b1(w){if(w==v){after(600,function(){c.removeChild(p);done(v,0);});return;}q.jump(w,w-1,function(){b1(w-1);},['#'+(w-1)]);})(hi);});});});}
  else done(v,0);}
 function done(v,got){var o=c.querySelectorAll('.opt'),j;b.innerHTML=String(v);b.className='count';mk(got?'win':'',String(v),log,'span');pluck((top-v)%8);say(['#'+v]);n--;after(got?950:760,function(){for(j=0;j<o.length;j++)if(o[j].parentNode)c.removeChild(o[j]);if(foc&&has(foc,'opt')){foc=null;focusOn(c.querySelector('.hear'),true);}if(v==0){b.innerHTML='';say(['blast']);add(r,'fly');tone('Z');dash(c,290,420,'L',9);after(2000,function(){uncard();cb();});}else tick();});}
 after(say(['rocket'])+200,tick);}
var EAR=svg(60,60,P('M6 22 H18 L34 8 V52 L18 38 H6z','#0fa3a3')+L('M42 20 Q50 30 42 40 M48 13 Q61 30 48 47','#0fa3a3',5));

/* ---------- Calm look: soft, pale rooms, with a dark edge around everything that matters ---------- */
function mute(s){if(SAVE.calm===0)return s;return s.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi,function(m,h){if(h.length==3)h=h.replace(/(.)/g,'$1$1');var r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4),16)/255,y=.3*r+.59*g+.11*b,z=.5+.34*y;
 function f(v){v=Math.round(Math.max(0,Math.min(1,z+(v-y)*.34))*255);return(v<16?'0':'')+v.toString(16);}return'#'+f(r)+f(g)+f(b);});}
function edge(s,w){return '<g stroke="#2b2350" stroke-width="'+w*2+'" stroke-linejoin="round">'+s+'</g>'+s;}

/* ---------- A visit to a room: four missions ---------- */
var spots=[],lvl=1,mis=[],mi=0,target=-1,wrongs=0,busy=true,mode='',again=function(){},met=[],pos=[],got=0,start=0,sus=[];
function enter(i){var p=$('play'),r=ROOMS[i],j;show('play');room=i;lvl=Math.min(3,(SAVE.stars[i]||0)+1);met=[];got=0;won=[];mode='';p.innerHTML='';spots=[];mk('bg',svg(1280,720,mute(r.bg())),p);if(i==5)famFrame(p);
 btn('ico',HOUSE+'<span>House</span>',p,34,20,'Back to the house',back);
 btn('','',p,0,0,'Say it again',function(){if(!busy)again();}).id='clue';
 btn('ico',HELP+'<span>Help</span>',p,1064,20,'Help',function(){help();});
 var s=btn('ico','',p,1168,20,'Sound',function(){SAVE.snd=(SAVE.snd+1)%3;save();setSnd();ic();});function ic(){var c=['#0fa3a3','#ff8a1f','#b5adc9'][SAVE.snd];s.innerHTML=svg(60,60,P('M6 22 H18 L34 8 V52 L18 38 H6z',c)+(SAVE.snd==0?E(46,42,7,5,c)+R(50,14,4,28,0,c):SAVE.snd==1?L('M42 20 Q50 30 42 40',c,5):L('M42 22 L56 38 M56 22 L42 38',c,5)))+'<span>'+sndName()+'</span>';}ic();
 for(j=0;j<8;j++)(function(j){var q=r.sp[j],b=btn('spot','<div class="cr"></div><div class="ob">'+svg(150,150,sh()+edge(OBJ[q[0]][1](),5))+'</div>',p,q[1],q[2],OBJ[q[0]][0],function(){tap(j);});b.style.zIndex=j<4?2:4;key(b,j+1);spots.push({el:b,cr:b.firstChild,who:null});})(j);
 showTurn();
 inRound=false;syncTurn();deal();showTurn();clue(T(r.n));after(Math.max(900,say(['room'+i])),mission);}
function mission(){endRound();if(mi>=mis.length){win3();return;}clear();if(famTime()){famHide();return;}handover(function(){inRound=true;MISSION[mis[mi++]]();});}
function clue(h){$('clue').innerHTML='<span class="p ear">'+EAR+'</span>'+h;}
function T(t){return '<span class="t">'+t+'</span>';}
function V(s,z){return '<span class="p">'+pic(s,z||72)+'</span>';}
function FR(k){return '<span class="p" style="width:66px;height:72px">'+friend(k)+'</span>';}
function clear(){var i,s,q;mode='';target=-1;wrongs=0;pos=[];for(i=0;i<8;i++){s=spots[i];q=ROOMS[room].sp[i];s.el.className='nav spot'+(s.el==foc?' foc':'');s.el.style.left=q[1]+'px';s.el.style.top=q[2]+'px';s.who=null;s.done=0;s.cr.innerHTML='';pos.push([q[1],q[2]]);}}
function put(i,k){spots[i].who=k;spots[i].cr.innerHTML=friend(k).replace(/^(<svg[^>]*>)([\s\S]*)<\/svg>$/,function(m,a,b){return a+edge(b,5)+'</svg>';});}
function first(){var a=[],i;for(i=0;i<8;i++)if(i!=target&&!spots[i].who)a.push(i);focusOn(spots[a.length?a[rnd(a.length)]:0].el,true);}
function pick(n){var a=[],b=[],i;for(i=0;i<ORDER.length;i++)(SAVE.got[ORDER[i]]?b:a).push(ORDER[i]);return mix(mix(a).concat(mix(b)).slice(0,n));}
function gems(n){var a=kids();SAVE.gems=(SAVE.gems||0)+n;got+=n;score[turn]=(score[turn]||0)+n;showTurn();if(cur=='play')point(me());}
/* One child owns a whole round: every clue, the guess, the reveal and the sticker. The turn moves on only when a round is finished, and is remembered. */
var inRound=false;
function endRound(){if(!inRound)return;inRound=false;if(duo()){turn=nextOf(turn);SAVE.turn=turn;save();}showTurn();}
function handover(go){var a=kids(),k,c,b,p;if(a.length<2){go();return;}k=a[turn];busy=true;showTurn();c=card('ask round','<h2></h2>');p=mk('bigph','',c);p.appendChild(face(k));c.firstChild.appendChild(document.createTextNode(k.name?k.name+"'s round!":'Your round!'));mk('story','',c);c.lastChild.appendChild(document.createTextNode('All the clues and the big guess are yours.'));
 b=btn('big','Go!',c,440,540,'Go',function(){if(b.gone)return;b.gone=1;uncard();sfx('pop');go();});b.style.width='280px';key(b,1);focusOn(b,true);b=btn('pill','Change players',c,860,570,'Change who is playing',function(){players(function(){redeal();handover(go);});});b.style.width='250px';b.style.background='#ffe08a';again=function(){say([duo()?'turn':'ready']);};again();}
function lineUp(n){var a=[0,1,2,3,4,5,6,7];return mix(a).slice(0,n);}

/* --- Mystery: count, follow the trail, read the clues, name the friend --- */
var KITTY={B:1,S:1,M:1,Z:1},RH={P:'ship',S:'clock',N:'bib',M:'top',D:'drum'},ST={B:'bee',S:'sun',L:'lemon',T:'tree',M:'moon',F:'fish',N:'nose',Z:'zigzag',P:'pie',C:'car',D:'duck'},DBL={B:1,T:1,F:1,Z:1,C:1};
function clueOf(t,k){var n=CAST[k].n.length;
 if(t=='kit')return{v:KITTY[k]?'kit':'nokit',h:'<div class="ct">'+(KITTY[k]?'It <b>is</b> a kitty.':'It is <b>not</b> a kitty.')+'</div>',ok:function(x){return !!KITTY[x]==!!KITTY[k];}};
 if(t=='len')return{v:'len'+n,h:'<div class="ct">Its name has <b>'+n+'</b> letters.</div>',ok:function(x){return CAST[x].n.length==n;}};
 if(t=='dbl')return{v:DBL[k]?'dbl':'nodbl',h:'<div class="ct">Its name has '+(DBL[k]?'<b>double</b> letters.':'<b>no</b> double letters.')+'</div>',ok:function(x){return !!DBL[x]==!!DBL[k];}};
 var one=function(x){return x==k;};
 if(t=='tr')return{v:'tr'+k,h:'<div class="cp">'+trailPic(k)+trailPic(k,1)+trailPic(k)+'</div><small>It left this trail</small>',ok:one};
 if(t=='hb')return{v:'hb',h:'<div class="cb">'+bandPic(k)+'</div><small>It dropped this</small>',ok:one};
 if(t=='sh')return{v:'sh',h:'<div class="cs">'+shadow(k)+'</div><small>Its shadow</small>',ok:one};
 if(t=='cu')return{v:'cu',h:'<div class="cs">'+closeup(k)+'</div><small>Very close up</small>',ok:one};
 if(t=='rh')return{v:'rh'+k,h:'<div class="ct">Its name rhymes with <b>'+RH[k]+'</b>.</div>',ok:one};
 return{v:'st'+k,h:'<div class="ct">Its name starts like <b>'+ST[k]+'</b>.</div>',ok:one};}
function plan(k,n){var tries,t1,a,b,c,s,i,x,left,last;
 for(tries=0;tries<60;tries++){x=mix(ORDER);s=[k];for(i=0;i<ORDER.length&&s.length<n;i++)if(x[i]!=k)s.push(x[i]);
  t1=mix(lvl==1?['kit','dbl']:['kit','len','dbl']);a=clueOf(t1[0],k);left=s.filter(a.ok);if(left.length<2||left.length==n)continue;
  if(lvl==1){b=clueOf('tr',k);c=clueOf('hb',k);}
  else{b=null;for(i=1;i<t1.length;i++){x=clueOf(t1[i],k);if(left.filter(x.ok).length<left.length){b=x;break;}}if(!b)continue;last=lvl==2?['hb','tr','sh']:['cu','st'];if(RH[k])last.push('rh');c=clueOf(last[rnd(last.length)],k);}
  break;}
 if(!b||!c){a=clueOf('kit',k);b=clueOf('tr',k);c=clueOf('hb',k);}
 return{k:k,sus:mix(s),cl:[a,b,c],open:0,out:{}};}
var MISSION={
mystery:function(){var k=pick(1)[0],st=plan(k,lvl+3),i=rnd(8),un=[],j;if(met.indexOf(k)<0)met.push(k);for(j=0;j<st.sus.length;j++)if(!SAVE.know[st.sus[j]])un.push(st.sus[j]);
 clue(T('A new mystery!'));function go(){(MISSION.n%2?rocket:stones)(function(){busy=true;clue(T('Watch the trail!'));var d=say(['ready','trail']);after(d*.6,function(){walk(i);});});}
 function walk(i){busy=true;trail(i,[2,3,4][lvl-1],function(){target=i;mode='spot';busy=false;clue(T('Where did the trail stop?'));again=function(){mode='';walk(i);};say(['stop']);first();});}
 mystery=st;st.n=(MISSION.n=(MISSION.n||0));MISSION.n+=1;st.i=i;if(un.length)meet(st.sus,go);else go();},
swap:function(){var n=lvl+1,a=pick(n),at=lineUp(n),i,o,busyN=[1,3,4][lvl-1];met=met.concat(a);clue(T('Watch where they hide!'));say(['watch']);for(i=0;i<n;i++){put(at[i],a[i]);add(spots[at[i]].el,'pop');}busy=true;first();
 after(2600+n*600,function(){for(i=0;i<n;i++){rem(spots[at[i]].el,'pop');add(spots[at[i]].el,'hid');}sfx('bad');after(700,function(){for(i=0;i<8;i++)rem(spots[i].el,'hid');clue(T('Uh oh! They are swapping!'));after(say(['swap'])*.7,function(){swaps(busyN);});});});
 function swaps(m){if(!m){o=mix(a);where(0);return;}var x=at[rnd(n)],y;do{y=rnd(8);}while(y==x);var p=pos[x];pos[x]=pos[y];pos[y]=p;add(spots[x].el,'mv');add(spots[y].el,'mv');place(x);place(y);sfx('pop');after([1300,1100,900][lvl-1],function(){rem(spots[x].el,'mv');rem(spots[y].el,'mv');swaps(m-1);});}
 function place(j){spots[j].el.style.left=pos[j][0]+'px';spots[j].el.style.top=pos[j][1]+'px';}
 function where(q){if(q>=n){mission();return;}wrongs=0;var i;for(i=0;i<8;i++)if(spots[i].who==o[q]&&!spots[i].done)target=i;clue(T('Where is '+CAST[o[q]].n+'?')+FR(o[q]));again=function(){say(['wh'+o[q]]);};again();mode='where';busy=false;first();MISSION.hit=function(j){reveal(j,wrongs?1:2,function(){where(q+1);});};}},
snap:function(){var R0=[['kit','nokit'],['nokit','len3','dbl'],['len3','len6','dbl']][lvl-1],r=R0[rnd(R0.length)],txt={kit:'Catch only kitties!',nokit:'Catch who is not a kitty!',len3:'Catch 3 letter names!',len6:'Catch 6 letter names!',dbl:'Catch double letter names!'}[r],need=5,have=0,
  ok=function(k){return r=='kit'?!!KITTY[k]:r=='nokit'?!KITTY[k]:r=='dbl'?!!DBL[k]:CAST[k].n.length==+r.charAt(3);};
 function bar(){var i,h=T(txt);for(i=0;i<need;i++)h+='<span class="p" style="width:34px;height:34px">'+gemPic(i<have?1:0)+'</span>';clue(h);}bar();again=function(){say(['c_'+r]);};busy=true;first();after(say(['c_'+r])+200,wave);
 var live=0;function wave(){if(have>=need){mode='';after(500,mission);return;}var y=mix(ORDER.filter(ok)),z=mix(ORDER.filter(function(k){return !ok(k);})),g=mix([y[0],y[1],z[0],z[1]]),at=lineUp(4),i;live=2;clear();mode='snap';busy=false;for(i=0;i<4;i++){put(at[i],g[i]);mk('nt',CAST[g[i]].n,spots[at[i]].cr);add(spots[at[i]].el,'pop');if(met.length<5)met.push(g[i]);}sfx('pop');var my=++MISSION.w;
  after([7000,6200,5400][lvl-1],function(){if(my==MISSION.w)down();});}
 function down(){MISSION.w++;busy=true;mode='';for(var i=0;i<8;i++)rem(spots[i].el,'pop');after(700,wave);}
 MISSION.w=MISSION.w||0;
 MISSION.tapS=function(j){var s=spots[j],k=s.who;if(!k||s.done)return;if(ok(k)){s.done=1;have++;live--;SAVE.got[k]=1;gems(1);sfx('good');power(k,$('play'),pos[j][0]+85,pos[j][1]-20,s.cr.firstChild);bar();after(700,function(){rem(s.el,'pop');});if(have>=need||!live){MISSION.w++;busy=true;after(1200,down);}}
  else{sfx('bad');s.done=1;say(['notthat']);add(s.el,'wig');after(500,function(){rem(s.el,'wig');rem(s.el,'pop');});}};}
};
var mystery={n:0};
function trail(to,hops,done){var path=lineUp(8).filter(function(x){return x!=to;}).slice(0,hops),k,i,n=0,t=0,sp=[150,125,105][lvl-1];path.push(to);busy=true;
 function step(x,y,a){after(t,function(){var d=mk('foot',svg(44,44,print('#fff')+G('translate(4.4 4.4) scale(.8)',print('#5b3fa8'))),$('play'));d.style.left=(x-24)+'px';d.style.top=(y-24)+'px';d.style.webkitTransform=d.style.transform='rotate('+a+'deg)';if(n++%2==0)sfx('move');setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},1500);});t+=sp;}
 for(k=0;k<path.length-1;k++){var a=pos[path[k]],b=pos[path[k+1]],dx=b[0]-a[0],dy=b[1]-a[1],L0=Math.sqrt(dx*dx+dy*dy),m=Math.max(3,Math.round(L0/75)),g=Math.atan2(dy,dx)*57.3+90;for(i=k?1:0;i<=m;i++)step(a[0]+85+dx*i/m-(i%2?1:-1)*dy/L0*13,a[1]+100+dy*i/m+(i%2?1:-1)*dx/L0*13,g);after(t-sp,(function(j){return function(){add(spots[j].el,'wig');setTimeout(function(){rem(spots[j].el,'wig');},500);};})(path[k+1]));t+=260;}
 after(t+900,done);}
/* The clue board: clues open with a question; fewer clues win more gems */
function board(st,talk){busy=true;var c=card('ask board','<h2></h2>'),i,n=st.sus.length,w=1160/n>200?180:166,x0=(1160-n*(w+16)+16)/2,b,h='',f;head(c.firstChild,'who is hiding?');if(!who())c.firstChild.innerHTML='Who is hiding?';
 for(i=0;i<3;i++)h+='<span class="gm">'+gemPic(i<3-Math.max(0,st.open-1)-(st.bad||0)?1:0)+'</span>';mk('gms',h,c);
 var speak=function(){say(st.open?[st.cl[st.open-1].v]:['who']);};again=speak;b=btn('hear',EAR,c,1048,14,'Hear it again',function(){speak();});
 for(i=0;i<3;i++)(function(i){var q=btn('slot'+(i<st.open?' op':i==st.open?' nx':' lk'),i<st.open?st.cl[i].h:i==st.open?LOCK+'<b>Open clue '+(i+1)+'</b>':LOCK,c,70+i*346,112,'Clue '+(i+1),function(){if(i<st.open){say([st.cl[i].v]);return;}ask(topicQ(ROOMQ[room]),function(){st.open++;board(st);});});if(i>st.open)add(q,'off');if(i==st.open){f=q;key(q,9);}})(i);
 for(i=0;i<n;i++)(function(k,i){var q=btn('pickc',(lvl==1?dressed(k):friend(k))+'<b>'+CAST[k].n+'</b>',c,x0+i*(w+16),386,CAST[k].n,function(){if(st.over)return;
   if(k==st.k){st.over=1;hush();sfx('good');add(q,'yes');var g=Math.max(1,3-Math.max(0,st.open-1)-(st.bad||0));after(600,function(){uncard();if(g==3)SAVE.gold[k]=1;bandOn[turn]=k;reveal(st.i,g,function(){mission();},['yes'+k]);});}
   else{st.bad=(st.bad||0)+1;st.out[k]=1;sfx('bad');var d=say(['not'+k]);add(q,'off');rem(q,'foc');foc=null;focusOn(b,true);after(d,function(){if(!st.over&&$('over').style.display=='block'&&has($('card'),'board'))board(st,1);});}});q.style.width=w+'px';if(st.out[k])add(q,'off');key(q,i+1);})(st.sus[i],i);
 focusOn(st.open?b:f,true);if(!talk)speak();}
var LOCK=svg(60,60,L('M19 28 V18 Q19 7 30 7 Q41 7 41 18 V28','#8f97a8',6)+R(11,26,38,29,7,'#ffc629')+C(30,38,5,INK)+R(28,40,4,9,2,INK));
var bandOn=[],score=[0,0];SAVE.gold=SAVE.gold||{};
/* A friend pops out: its own voice, sound and power */
function reveal(i,g,then,pre){var s=spots[i],k=s.who||mystery.k,had=keys(SAVE.got).length,d;busy=true;mode='';if(!s.who)put(i,k);s.done=1;SAVE.got[k]=1;after(60,function(){add(s.el,'pop');});gems(g);save();
 clue(FR(k)+T(CAST[k].n+'!')+(function(){var h='',j;for(j=0;j<g;j++)h+='<span class="p" style="width:48px;height:48px">'+gemPic()+'</span>';return h;})());d=pre?say(pre):0;
 after(d,function(){power(k,$('play'),pos[i][0]+85,pos[i][1]-10,s.cr.firstChild);after(Math.max(1500,say(['fd'+k])+200),function(){after(pre?give(me(),k,true):0,function(){if(had==10&&keys(SAVE.got).length==11)after(say(['allten'])+200,then);else then();});});});}
function tap(i){var s=spots[i],w,d;if(busy)return;if(mode=='snap'){MISSION.tapS(i);return;}if(!mode)return;
 if(s.done){add(s.el,'wig');setTimeout(function(){rem(s.el,'wig');},500);return;}
 if(i==target){if(mode=='spot'){mode='';sfx('good');add(s.el,'wig');busy=true;after(500,function(){rem(s.el,'wig');board(mystery);});}else MISSION.hit(i);return;}
 wrongs++;busy=true;add(s.el,'wig');sfx('bad');
 if(s.who){add(s.el,'pop');d=say(['fd'+s.who]);after(Math.max(1500,d),function(){rem(s.el,'pop');add(s.el,'hid');after(500,function(){rem(s.el,'hid');});});}
 else{w=mk('bug',svg(60,60,E(30,34,22,20,'#e0302b')+C(30,14,10,INK)+L('M30 16 V54',INK,3)+C(20,30,4,INK)+C(40,30,4,INK)+C(22,43,4,INK)+C(38,43,4,INK)),s.el);w.style.zIndex=9;setTimeout(function(){if(w.parentNode)w.parentNode.removeChild(w);},1300);d=say([['nobody'],['bug'],['close'],['dust']][rnd(4)]);}
 after(Math.max(1000,d*.8),function(){rem(s.el,'wig');busy=false;if(wrongs>=2)help();});}
function help(){if(busy)return;if(mode=='snap'||target<0){again();return;}var s=spots[target];wrongs=0;sniff(target,function(){add(s.el,'hint');setTimeout(function(){rem(s.el,'hint');},2400);});}
/* Meet the friends: only when somebody new is around. Go! skips it. */
function meet(p,go){var c=card('ask','<h2>Meet the friends!</h2><p class="story">Look at their headbands. Then find out who is hiding.</p><div class="row"></div>'),i,h='',w=p.length>5?170:190,f,on=true;busy=true;
 for(i=0;i<p.length;i++)h+='<div class="f" style="width:'+w+'px">'+dressed(p[i])+CAST[p[i]].n+'</div>';c.querySelector('.row').innerHTML=h;f=c.querySelectorAll('.f');
 var b=btn('big','Go!',c,450,500,'Go',function(){if(!on)return;on=false;hush();for(i=0;i<p.length;i++)SAVE.know[p[i]]=1;save();uncard();sfx('pop');go();});b.style.width='260px';focusOn(b,true);
 function next(n){if(!on)return;if(n)rem(f[n-1],'now');if(n>=p.length)return;add(f[n],'now');after(say(['me'+p[n]])+300,function(){next(n+1);});}
 after(say(['meet'])+200,function(){next(0);});}

function total(){for(var i=0,n=0;i<7;i++)n+=SAVE.stars[i]||0;return n;}
var OPEN=5;
function win3(){var i,h='',seen={},n=0,b,was=total(),r=room,st='',a=kids(),c;if((SAVE.stars[r]||0)<3)SAVE.stars[r]=lvl;save();sfx('win');
 for(i=0;i<met.length&&n<5;i++)if(!seen[met[i]]){seen[met[i]]=1;n++;h+='<div class="f hop" style="-webkit-animation-delay:'+i*.12+'s;animation-delay:'+i*.12+'s">'+dressed(met[i])+'</div>';}
 for(i=0;i<3;i++)st+=V(i<SAVE.stars[r]?star(30,32,28,'#ffc629'):star(30,32,28,'#d8d0ee'),84);
 c=card('ask','<h2>You won a star!</h2><div>'+st+'</div><p class="story">Together you found <b>'+got+'</b> gems'+(won.length?' and <b>'+won.length+'</b> sticker'+(won.length>1?'s':''):'')+'!</p><div class="row sm">'+(won.length?'':h)+'</div>');for(i=0;i<won.length&&i<8;i++)sticker(won[i],won.length>6?130:160,c.querySelector('.row'),STK[won[i]].photo?'':'in');
 b=btn('big',lvl<3?'Harder!':'Again!',c,150,510,'Play again',function(){enter(r);});b.style.width='260px';focusOn(b,true);b=btn('big alt','House',c,750,510,'Back to the house',back);b.style.width='260px';b=btn('big alt','Stickers',c,450,510,'Sticker book',function(){bk.kid=me();album();});b.style.width='260px';
 for(i=0;i<3;i++)power('L',$('over'),250+i*390,170+i%2*60);after(600,function(){var d=say(['star','gems']);if(was<OPEN&&total()>=OPEN)after(d+200,function(){say(['secret']);});});}

/* ---------- Grown-ups: names and photos. Nothing here leaves the device. ---------- */
function gate(){var o=$('over'),a=3+rnd(5),b=6+rnd(4),r=mix([a+b,a+b+2,a+b-3]),i;$('card').innerHTML='<h2 style="margin-top:80px">Grown-ups only</h2><p style="font-size:44px;margin-top:20px">'+a+' + '+b+' = ?</p>';o.style.display='block';rem(foc,'foc');foc=null;
 for(i=0;i<3;i++)(function(v,i){var x=btn('big alt',v,$('card'),130+i*240,330,String(v),function(){if(v==a+b)grown();else home();});x.style.width='200px';if(!i)focusOn(x,true);})(r[i],i);}
var draft;
/* The shared page has no names, photos or photo pack. Those are on the family page, which saves them on the device. */
function grown(msg){if(FAMILY){setup(msg);return;}var c,b,y=kids().length?116:150,own=SAVE.kids.length||SAVE.fam.length;if(cur!='home')home();c=card('ask','<h2>Grown-ups</h2>');
 function add1(t,fn){var b=btn('big alt',t,c,380,y,t,fn);b.style.width='400px';y+=104;return b;}
 b=add1('Practice list',practice);if(kids().length)add1('Remove a player',function(){dropPlayer();});if(own&&(SAVE.fam.length||kids().some(function(k){return k.photo;})))add1('Names and photos',function(){location.href='family/';});
 add1('Reset stars',function(b){if(!b.sure){b.sure=1;b.innerHTML='Press again';return;}reset();b.innerHTML='Done';});add1('Back',function(){home();});focusOn(b,true);}
function reset(){SAVE.stars=[0,0,0,0,0,0,0];SAVE.got={};SAVE.know={};SAVE.gold={};SAVE.gems=0;SAVE.gemSeen=0;SAVE.missed=[];SAVE.taught=[];places();save();}
/* Grown-ups choose what to practice. Missed ones come back by themselves. */
function practice(){var c=card('ask','<h2>What shall we practice?</h2>'),a=keys(PRACTICE),i,f;for(i=0;i<a.length;i++)(function(k,i){function t(){return (SAVE.off[k]?'Off: ':'On: ')+PRACTICE[k];}var b=btn('pr'+(SAVE.off[k]?' no':''),t(),c,40+(i%3)*364,116+Math.floor(i/3)*96,PRACTICE[k],function(){if(SAVE.off[k])delete SAVE.off[k];else SAVE.off[k]=1;save();b.innerHTML=t();if(SAVE.off[k])add(b,'no');else rem(b,'no');});if(!i)f=b;})(a[i],i);
 i=btn('big','Done',c,860,530,'Done',function(){uncard();grown();});i.style.width='240px';
 function look(){return 'Look: '+(SAVE.calm===0?'Bright':'Calm');}i=btn('pill',look(),c,600,550,'Calm or bright colors',function(b){SAVE.calm=SAVE.calm===0?1:0;save();setSnd();b.innerHTML=look();});i.style.width='220px';
 mk('trk','',c).appendChild(document.createTextNode(tricky()));focusOn(f,true);}
/* Which sounds each child still misses. Kept on this device only. */
function tricky(){var a=kids(),i,k,m,r=[];for(i=0;i<Math.max(1,a.length);i++){m=[];for(k in SAVE.missed[i])if(k.indexOf(':')>0)m.push([SAVE.missed[i][k],k]);m.sort(function(x,y){return y[0]-x[0];});r.push((a[i]&&a[i].name?a[i].name:'Player '+(i+1))+' needs more of: '+(m.length?m.slice(0,6).map(function(v){var p=v[1].split(':');return p[0]=='Sp'?{fl:'double ends',cc:'c words',kk:'k words',ck:'ck ends',ke:'k ends'}[p[1]]:p[1].replace('oo2','oo (short)').replace('th2','th (buzzing)');}).join(', '):'nothing yet'));}return r.join('\n');}
/* Our own letters, so the TV keyboard never opens. A real keyboard works here too. */
var typing=null;
function letters(k,i,cb){var o=$('over'),c=$('card'),s=k.name,low='ABCDEFGHIJKLMNOPQRSTUVWXYZ',j,t,f;
 function draw(){t.innerHTML='';t.appendChild(document.createTextNode(s+(s.length<12?'_':'')));}
 function put(ch){if(s.length<12&&!/\d/.test(ch)){s+=s&&s.slice(-1)!=' '?ch.toLowerCase():ch;draw();}}
 function del(){s=s.slice(0,-1);draw();}
 function end(){typing=null;o.style.display='none';c.className='';k.name=s.replace(/^\s+|\s+$/g,'');foc=null;if(cb)cb();else setup('',i);}
 c.className='keys';c.innerHTML='<h2>Type a name</h2>';t=mk('typed','',c);draw();o.style.display='block';if(foc)rem(foc,'foc');foc=null;
 for(j=0;j<26;j++)(function(ch,j){var b=btn('key',ch,c,44+(j%9)*96,206+Math.floor(j/9)*92,ch,function(){put(ch);});if(!j)f=b;})(low.charAt(j),j);
 j=btn('key','&larr;',c,44+8*96,390,'Delete',del);
 j=btn('big alt','Clear',c,200,492,'Clear',function(){s='';draw();});j.style.width='220px';j=btn('big','Done',c,460,492,'Done',end);j.style.width='280px';
 typing={put:put,del:del,end:end};focusOn(f,true);}
function leave(){location.href='../';}
function setup(msg,at){at=at||0;var h=$('setup'),i;if(cur!='setup'){show('setup');draft=cleanKids(SAVE.kids);while(draft.length<2)draft.push({name:'',av:draft.length,photo:''});}h.innerHTML='';foc=null;
 mk('bg',svg(1280,720,R(0,0,1280,720,0,'#5b3fa8')),h);mk('head','Who is playing?',h,'h1');
 for(i=0;i<2;i++)(function(i){var k=draft[i],b=mk('box','',h),m,t,j,f;b.style.left=(60+i*600)+'px';m=mk('me','',b);m.appendChild(face(k));
  mk('lb','Name',b);t=btn('nm','',b,186,60,'Name. Press to change',function(){letters(k,i);});t.appendChild(document.createTextNode(k.name||'Press to add'));if(i==at)setTimeout(function(){if(cur=='setup')focusOn(t,true);},20);
  for(j=0;j<6;j++)(function(j){btn('av',kidPic(j),b,26+j*87,190,'Drawn face '+(j+1),function(){k.av=j;k.photo='';k.pal='';setup();});})(j);
  f=document.createElement('input');f.type='file';f.accept='image/*';f.className='file';f.tabIndex=-1;b.appendChild(f);f.onchange=function(){if(f.files[0])shrink(f.files[0],function(p){if(p){k.photo=p;setup();}else setup('That photo did not open. Try a JPG.');});};
  var x=btn('pill',k.photo?'Change photo':'Add photo',b,26,300,'Add photo',function(){f.click();});x.style.width='240px';x=btn('pill','Clear',b,290,300,'Clear this child',function(){draft[i]={name:'',av:i,photo:''};setup();});x.style.width='160px';})(i);
 var pf=document.createElement('input');pf.type='file';pf.className='file';pf.tabIndex=-1;h.appendChild(pf);pf.onchange=function(){var r=new FileReader();r.onload=function(){try{var a=JSON.parse(r.result);if(!a.tuckaway)throw 0;draft=cleanKids(a.kids);while(draft.length<2)draft.push({name:'',av:1,photo:''});setup('Loaded. Press Save.');}catch(e){setup('That is not a badge file.');}};r.readAsText(pf.files[0]);};
 var b=btn('pill','Badge file',h,60,546,'Load badge file',function(){pf.click();});b.style.width='165px';
 b=btn('pill','Practice list',h,240,546,'Practice list',practice);b.style.width='190px';
 b=btn('pill','Family photos',h,445,546,'Family photos',photos);b.style.width='205px';
 b=btn('pill','Reset stars',h,665,546,'Reset stars and friends',function(){if(!b2.sure){b2.sure=1;b2.innerHTML='Press again';return;}reset();b2.innerHTML='Done';});b.style.width='175px';var b2=b;
 b=btn('pill','Cancel',h,850,546,'Cancel',leave);b.style.width='150px';b=btn('pill','Save',h,1020,546,'Save',function(){SAVE.kids=cleanKids(draft);SAVE.on=null;places();syncTurn();if(save())leave();else setup('This browser will not save. The names will stay until you close the page.');});b.style.width='200px';b.style.background='#ffd21f';
 var n=mk('','',h,'p');n.id='note';n.appendChild(document.createTextNode(msg||'Names and photos stay on this device. On a TV, press Family photos. To test your remote, press its number buttons here.'));if(msg)focusOn(b,true);}
/* The photo pack is locked with AES-256-GCM. The key comes from a 20 digit code (PBKDF2, 600,000 rounds). */
function bytes(s){return new Uint8Array(b64(s));}
function unlock(code,cb){var c=window.crypto&&(crypto.subtle||crypto.webkitSubtle),u=new Uint8Array(20),i;for(i=0;i<20;i++)u[i]=code.charCodeAt(i);
 if(!c){cb(null,'This browser is too old to unlock photos. Pick a drawn face.');return;}
 try{c.importKey('raw',u,{name:'PBKDF2'},false,['deriveKey']).then(function(k){return c.deriveKey({name:'PBKDF2',salt:bytes(LOCKED.s),iterations:LOCKED.n,hash:{name:'SHA-256'}},k,{name:'AES-GCM',length:256},false,['decrypt']);}).then(function(k){return c.decrypt({name:'AES-GCM',iv:bytes(LOCKED.iv)},k,bytes(LOCKED.d));}).then(function(p){var a=new Uint8Array(p),t='',i;for(i=0;i<a.length;i++)t+=String.fromCharCode(a[i]);cb(JSON.parse(decodeURIComponent(escape(t))));},function(){cb(null,'That code did not work. Check it and try again.');});}
 catch(e){cb(null,'This browser cannot unlock photos. Pick a drawn face.');}}
function codepad(){var keep;var o=$('over'),c=$('card'),s='',t,j,f,wait=false;
 function draw(){var h='',i;for(i=0;i<20;i++)h+=(i&&i%4==0?' &nbsp;':'')+(s.charAt(i)||'_');t.innerHTML=h;}
 function put(ch){if(wait||!/\d/.test(ch)||s.length>19)return;s+=ch;draw();if(s.length==20){wait=true;t.innerHTML='Unlocking...';var r=run;setTimeout(function(){unlock(s,function(p,m){if(r!=run)return;typing=null;o.style.display='none';c.className='';foc=null;if(p){SAVE.fam=cleanFam(p.fam);SAVE.pics=cleanPics(p.stk);if(SAVE.pack!=LOCKED.s.slice(0,10))SAVE.seen={};SAVE.pack=LOCKED.s.slice(0,10);delete SAVE.famW;keep=SAVE.kids.filter(function(k){return k.pal;});SAVE.kids=cleanKids(p.kids.concat(keep));places();babySwap();famReady();firstPics();draft=cleanKids(SAVE.kids);setup(save()?'Unlocked and saved on this device.':'Unlocked, but this browser will not remember it.');}else setup(m);});},60);}}
 function del(){if(!wait){s=s.slice(0,-1);draw();}}
 function end(){if(wait)return;typing=null;o.style.display='none';c.className='';foc=null;setup();}
 c.className='keys';c.innerHTML='<h2>Type the photo code</h2>';t=mk('typed code','',c);draw();o.style.display='block';if(foc)rem(foc,'foc');foc=null;
 for(j=0;j<10;j++)(function(n,j){var b=btn('key wide',n,c,130+(j%5)*140,206+Math.floor(j/5)*110,n,function(){put(n);});if(!j)f=b;})(String((j+1)%10),j);
 j=btn('big alt','Back',c,200,470,'Back',end);j.style.width='220px';j=btn('big alt','&larr; Delete',c,460,470,'Delete',del);j.style.width='280px';
 typing={put:put,del:del,end:end};focusOn(f,true);}
function shrink(file,cb){var u=(window.URL||window.webkitURL).createObjectURL(file),i=new Image();i.onerror=function(){cb('');};i.onload=function(){var c=document.createElement('canvas'),w=i.width,h=i.height,z=Math.min(w,h);c.width=c.height=200;c.getContext('2d').drawImage(i,(w-z)/2,(h-z)*.3,z,z,0,0,200,200);cb(c.toDataURL('image/jpeg',.8));};i.src=u;}

