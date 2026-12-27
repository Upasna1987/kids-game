/* Written in plain ES5 on purpose: many TV browsers are years old. */
function $(i){return document.getElementById(i);}
function mk(cls,html,par,tag){var e=document.createElement(tag||'div');if(cls)e.className=cls;if(html)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function has(e,c){return(' '+e.className+' ').indexOf(' '+c+' ')>=0;}
function add(e,c){if(!has(e,c))e.className+=' '+c;}
function rem(e,c){e.className=(' '+e.className+' ').replace(' '+c+' ',' ').replace(/^\s+|\s+$/g,'');}
function rnd(n){return Math.floor(Math.random()*n);}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
/* A button. num is the remote's number key for it. */
function btn(cls,html,par,x,y,w,h,name,fn,num){var b=mk('nav '+cls,(num?'<i class="num">'+num+'</i>':'')+html,par,'button');b.type='button';b.style.left=x+'px';b.style.top=y+'px';b.style.width=w+'px';b.style.height=h+'px';b.setAttribute('aria-label',name);b.go=fn;b.num=num;return b;}

/* ---------- Words ---------- */
var WORD={},ALL=[];
(function(){var i,j,l,w;for(i=0;i<LESSONS.length;i++){l=LESSONS[i];l.ids=[];for(j=0;j<l.w.length;j++){w=l.w[j];WORD[w[0]]={id:w[0],h:w[1],p:w[2],t:w[3],e:w[4],s:w[5],note:w[6]||'',story:w[7]||'',l:l};l.ids.push(w[0]);ALL.push(w[0]);}}})();
/* Characters are drawn from their strokes, so no Chinese font is needed on the TV. */
function han(h,c){var s='',i,j,a;for(i=0;i<h.length;i++){a=STROKES[h.charAt(i)][0];s+='<g transform="translate('+i*1024+' 900) scale(1 -1)">';for(j=0;j<a.length;j++)s+='<path d="'+a[j]+'"/>';s+='</g>';}
 return '<svg class="han" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+h.length*1024+' 1024" fill="'+(c||INK)+'" style="width:'+h.length+'em;height:1em" focusable="false" aria-label="'+h+'" role="img">'+s+'</svg>';}
function zh(t){return esc(t).replace(/[\u4e00-\u9fff]+/g,function(m){return han(m);});}
/* The tune of a word: flat, up, dip, down, or a light dot */
var TUNE={1:'M8 16 H72',2:'M8 56 Q48 50 72 12',3:'M8 34 Q24 66 42 62 Q58 58 72 26',4:'M8 10 Q44 22 72 62',5:'M34 46 H46'},TUNEN={1:'high and flat',2:'going up',3:'dipping',4:'falling',5:'light'};
function tune(t){var s='',i;for(i=0;i<t.length;i++)s+='<g transform="translate('+i*84+' 0)">'+L(TUNE[t.charAt(i)],t.charAt(i)=='5'?'#c9a24a':'#c8553d',9)+'</g>';return '<svg class="tune" viewBox="0 0 '+(t.length*84-4)+' 72" style="width:'+(t.length*84-4)/72+'em;height:1em" focusable="false" aria-hidden="true">'+s+'<circle r="10" cx="-40" cy="0" fill="'+INK+'"/></svg>';}
function runTune(ms){var v=$(cur).querySelector('.tune'),p,d,n,t0;if(!v)return;p=v.querySelectorAll('path');d=v.querySelector('circle');n=p.length;t0=+new Date();clearInterval(runTune.t);
 runTune.t=setInterval(function(){var f=(+new Date()-t0)/ms,i,q;if(f>=1||!d.parentNode){clearInterval(runTune.t);d.setAttribute('cx',-40);return;}i=Math.min(n-1,Math.floor(f*n));try{q=p[i].getPointAtLength(p[i].getTotalLength()*(f*n-i));d.setAttribute('cx',q.x+i*84);d.setAttribute('cy',q.y);}catch(e){}},30);}

/* ---------- Saved on this device only ---------- */
var KEY='lumichinese1',SAVE={kids:[],cur:0,snd:1};
try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.kids)SAVE=o;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(SAVE));}catch(e){}}
(function(){var i,k,r=[];for(i=0;i<SAVE.kids.length&&i<4;i++){k=SAVE.kids[i]||{};r.push({name:String(k.name||'').slice(0,10),pal:CAST[k.pal]?k.pal:'L',d:k.d||{},w:k.w||{},dk:k.dk||{}});}SAVE.kids=r;SAVE.cur=Math.max(0,Math.min(r.length-1,SAVE.cur|0));})();
function kid(){return SAVE.kids[SAVE.cur];}
function done(l,k){var d=kid().d[l.id];if(k)return !!(d&&d[k]);var n=0,a=acts(l),i;for(i=0;i<a.length;i++)if(d&&d[a[i]])n++;return n;}
function acts(l){return l.wr?['learn','listen','say','read','write']:['learn','listen','say','read'];}
function seen(){var r=[],i;for(i=0;i<ALL.length;i++)if(kid().w[ALL[i]])r.push(ALL[i]);return r;}
function mark(id,k){var w=kid().w[id]=kid().w[id]||{h:0,r:0};if(k)w[k]=(w[k]||0)+1;save();}
/* A shuffled deck per child, so words do not repeat until all have had a turn */
function deal(key,ids,n){var d=kid().dk[key],r=[],i,q;d=(d||[]).filter(function(x){return ids.indexOf(x)>=0;});while(r.length<n&&r.length<ids.length){if(!d.length)d=mix(ids).filter(function(x){return r.indexOf(x)<0;});q=d.shift();if(r.indexOf(q)<0)r.push(q);}kid().dk[key]=d;save();return r;}

/* ---------- Sound ---------- */
var AC=null,bus,srcs=[],timers=[],buf={},order=[],turn=0;
function b64(s){var b=atob(s),n=b.length,u=new Uint8Array(n);while(n--)u[n]=b.charCodeAt(n);return u.buffer;}
function audioOn(){if(AC){if(AC.state=='suspended'&&AC.resume)AC.resume();return;}var A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{AC=new A();bus=AC.createGain();bus.connect(AC.destination);bus.gain.value=SAVE.snd?1:0;if(AC.resume)AC.resume();}catch(e){AC=null;}}
function hush(){turn++;var i;for(i=0;i<srcs.length;i++)try{srcs[i].stop(0);}catch(e){}srcs=[];for(i=0;i<timers.length;i++)clearTimeout(timers[i]);timers=[];}
function later(f,ms){timers.push(setTimeout(f,ms));}
/* Plays clips in order. A number is a pause in seconds. fin runs at the end, also with the sound off. */
function say(list,fin){hush();var my=turn,need=[],i,left;for(i=0;i<list.length;i++)if(AUDIO[list[i]]&&!buf[list[i]]&&need.indexOf(list[i])<0)need.push(list[i]);
 function go(){if(my!=turn)return;var t=.06,i,k,c,s,d;for(i=0;i<list.length;i++){k=list[i];if(typeof k=='number'){t+=k;continue;}c=AUDIO[k];if(!c)continue;d=c[0];if(AC&&buf[k]){d=buf[k].duration;s=AC.createBufferSource();s.buffer=buf[k];s.connect(bus);s.start(AC.currentTime+t);srcs.push(s);}
   if(/^[zs]_/.test(k))(function(d,t){later(function(){runTune(d*1000);},t*1000);})(d,t);t+=d+.08;}
  if(fin)later(fin,t*1000);}
 left=need.length;if(!AC||!left){go();return;}
 for(i=0;i<need.length;i++)(function(k){var ok=false;function one(b){if(ok)return;ok=true;if(b){buf[k]=b;order.push(k);while(order.length>40)delete buf[order.shift()];}if(--left==0)go();}try{AC.decodeAudioData(b64(AUDIO[k][1]),one,function(){one(null);});}catch(e){one(null);}})(need[i]);}
function sfx(k){if(!AC||!SAVE.snd)return;var a={move:[[24,.05]],good:[[12,.1],[16,.1],[19,.12]],bad:[[7,.08],[5,.08]],win:[[12,.1],[16,.1],[19,.1],[24,.14]]}[k],i,t=AC.currentTime+.01,o,g,d;for(i=0;i<a.length;i++){d=k=='move'?.08:.4;o=AC.createOscillator();g=AC.createGain();o.type='sine';o.frequency.value=220*Math.pow(2,a[i][0]/12);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(a[i][1],t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.05);t+=.11;}}
document.addEventListener('visibilitychange',function(){if(!AC)return;if(document.hidden){if(AC.suspend)AC.suspend();}else if(AC.resume)AC.resume();});

/* ---------- Remote, keyboard, mouse and touch ---------- */
var cur='title',foc=null,backTo=null,typing=null;
function focusOn(b,quiet){if(foc==b)return;if(foc)rem(foc,'foc');foc=b;if(b){add(b,'foc');try{b.focus();}catch(e){}if(!quiet)sfx('move');}}
function navs(){var a=$(cur).querySelectorAll('.nav'),r=[],i;for(i=0;i<a.length;i++)if(!has(a[i],'off')&&a[i].offsetWidth)r.push(a[i]);return r;}
function move(dx,dy){var a=navs(),i,r,b=null,best=1e9,f,al,ac,d;if(!foc||a.indexOf(foc)<0){if(a[0])focusOn(a[0]);return;}
 f=foc.getBoundingClientRect();for(i=0;i<a.length;i++){if(a[i]==foc)continue;r=a[i].getBoundingClientRect();
  al=dx>0?r.left-f.right:dx<0?f.left-r.right:dy>0?r.top-f.bottom:f.top-r.bottom;if(al<-6)continue;
  ac=dx?Math.max(0,Math.max(r.top-f.bottom,f.top-r.bottom))*3+Math.abs(r.top+r.height/2-f.top-f.height/2)*.4:Math.max(0,Math.max(r.left-f.right,f.left-r.right))*2+Math.abs(r.left+r.width/2-f.left-f.width/2)*.4;
  d=Math.max(0,al)+ac;if(d<best){best=d;b=a[i];}}
 if(b)focusOn(b);}
function press(b){if(b&&!has(b,'off')){audioOn();b.go(b);}}
function back(){if(backTo){var f=backTo;hush();f();}}
document.addEventListener('keydown',function(e){var k=e.keyCode,n=e.key,dg=k>=48&&k<=57?k-48:k>=96&&k<=105?k-96:-1,a,i;
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(typing){if(k==8){typing('<');e.preventDefault();return;}if(k>=65&&k<=90){typing(String.fromCharCode(k));e.preventDefault();return;}}
 if(dg>=0){if(!e.repeat){a=navs();for(i=0;i<a.length;i++)if(a[i].num===(dg||10)){focusOn(a[i],true);press(a[i]);break;}}e.preventDefault();return;}
 if(k==37||n=='ArrowLeft')move(-1,0);else if(k==39||n=='ArrowRight')move(1,0);else if(k==38||n=='ArrowUp')move(0,-1);else if(k==40||n=='ArrowDown')move(0,1);
 else if(k==13||k==32||k==23||k==195||n=='Enter'){if(!e.repeat){if(foc&&navs().indexOf(foc)>=0)press(foc);else move(0,1);}}
 else if(k==461||k==10009||k==27||k==8||n=='GoBack'||n=='BrowserBack'){if(!backTo)return;back();}
 else return;e.preventDefault();});
document.addEventListener('keyup',function(e){if(e.keyCode==32)e.preventDefault();});
function near(t){while(t&&t!=document){if(t.className&&t.className.baseVal===undefined&&has(t,'nav'))return t;t=t.parentNode;}return null;}
document.addEventListener('click',function(e){if(e.detail===0&&e.isTrusted)return;var b=near(e.target);if(b){focusOn(b,true);press(b);}});
document.addEventListener('mouseover',function(e){var b=near(e.target);if(b&&!has(b,'off'))focusOn(b,true);});
function fit(){var w=window.innerWidth,h=window.innerHeight,s=Math.min(w/1280,h/720),t='translate('+Math.round((w-1280*s)/2)+'px,'+Math.round((h-720*s)/2)+'px) scale('+s+')';$('stage').style.webkitTransform=t;$('stage').style.transform=t;$('turn').style.display=h>w*1.15&&w<700?'block':'none';}
window.addEventListener('resize',fit);

/* ---------- Screens ---------- */
function show(id,bk){hush();typing=null;var a=document.querySelectorAll('.scr'),i;for(i=0;i<a.length;i++){rem(a[i],'on');if(a[i].id!='title')a[i].innerHTML='';}foc=null;cur=id;backTo=bk||null;var s=$(id);s.innerHTML='<div class="bg">'+lane(id)+'</div>';add(s,'on');return s;}
function first(b){focusOn(b||navs()[0],true);}
/* An evening lane. Plain and quiet behind the games. */
function lane(id){var s=R(0,0,1280,720,0,'#3d4c66'),i,x,big=id=='title'||id=='home';s+=R(0,300,1280,420,0,'#46566f')+P('M0 520 Q320 440 640 510 T1280 480 V720 H0z','#55697a')+P('M0 610 Q360 550 700 600 T1280 580 V720 H0z','#5f7a78');
 if(big){if(id=='title')s+=C(1120,96,44,'#f3e6bd','opacity=".9"');for(i=0;i<12;i++)s+=C((i*211+60)%1240,(i*67+24)%230,2.2,'#fff','opacity=".5"');for(i=0;i<7;i++){x=i*196-30;s+=G('translate('+x+' '+(400+(i%3)*22)+')',P('M-14 60 Q80 38 88 0 Q96 38 190 60 L176 74 H0z','#33415a')+R(14,74,148,250,0,'#4b5b75')+R(36,104,38,48,5,'#e9c878','opacity=".55"')+R(102,104,38,48,5,'#e9c878','opacity=".4"'));}s+=P('M0 640 Q640 590 1280 640 V720 H0z','#5f7a78');}
 return svg(1280,720,s);}
/* A paper lantern that glows more with each game done. f is 0 to 1 */
function lantern(f,c,ch){return svg(200,240,C(100,122,92,'#ffd977','opacity="'+f*.45+'"')+L('M100 8 V34','#d8b26a',5)+E(100,122,80,72,f?c:'#77818f')+(f?E(100,122,80,72,'#ffcf5a','opacity="'+(f*.38)+'"'):'')+L('M70 55 Q44 122 70 189 M130 55 Q156 122 130 189',f?'rgba(80,20,20,.28)':'rgba(30,30,50,.22)',4)+R(66,38,68,17,6,'#e2b45c')+R(66,189,68,17,6,'#e2b45c')+L('M100 206 V234 M90 206 V226 M110 206 V226','#e2b45c',4));}
function badge(par,x,y){var k=kid();var b=btn('who1','<span class="f">'+friend(k.pal)+'</span><b>'+esc(k.name||CAST[k.pal].n)+'</b>',par,x,y,190,72,'Change player',whoScr);return b;}
function sndBtn(par,x,y){btn('round',SPK(SAVE.snd),par,x,y,72,72,'Sound on or off',function(b){SAVE.snd=SAVE.snd?0:1;save();if(bus)bus.gain.value=SAVE.snd?1:0;b.innerHTML=SPK(SAVE.snd);});}
function SPK(on){return svg(60,60,P('M12 24 H22 L34 13 V47 L22 36 H12z',INK)+(on?L('M40 22 q7 8 0 16 M46 15 q13 15 0 30',INK,4):L('M42 23 L54 37 M54 23 L42 37','#c8553d',5)));}
function backBtn(s,f){btn('round',svg(60,60,L('M36 14 L20 30 L36 46',INK,7)),s,28,26,72,72,'Back',function(){hush();f();});}

function titleScr(){var s=show('title');mk('ttl','Lumi\'s Chinese',s,'h1');mk('sub',han('你好','#f3e6bd'),s);mk('host',friend('L'),s);first(btn('big','Play',s,490,590,300,92,'Play',function(){if(SAVE.kids.length)whoScr();else edit(-1);}));}
function whoScr(){var s=show('who',titleScr),i,n=SAVE.kids.length,w=n+(n<4?1:0),x=640-(w*250-20)/2,f;mk('h','Who is playing?',s,'h2');
 for(i=0;i<n;i++)(function(i){var k=SAVE.kids[i],b=btn('card',friend(k.pal)+'<b>'+esc(k.name||CAST[k.pal].n)+'</b>',s,x+i*250,200,230,280,k.name||CAST[k.pal].n,function(){SAVE.cur=i;save();homeScr(true);},i+1);if(i==SAVE.cur)f=b;btn('pill sm','Change',s,x+i*250+40,510,150,56,'Change '+(k.name||CAST[k.pal].n),function(){edit(i);});})(i);
 if(n<4)btn('card plus','<span>+</span><b>New player</b>',s,x+n*250,200,230,280,'New player',function(){edit(-1);},n+1);backBtn(s,titleScr);first(f);say(['who']);}
function edit(i){var old=SAVE.kids[i],nm=old?old.name:'',pal=old?old.pal:'L',s=show('edit',SAVE.kids.length?whoScr:titleScr),j,box,cells=[],A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 mk('h',old?'Change your player':'Make your player',s,'h2');box=mk('name','',s);
 function draw(){box.innerHTML=(nm?esc(nm):'<i>your name</i>');for(var q=0;q<cells.length;q++)(cells[q].pal==pal?add:rem)(cells[q],'pick');}
 for(j=0;j<ORDER.length;j++){cells.push(btn('pal',friend(ORDER[j]),s,88+j*101,226,92,92,CAST[ORDER[j]].n,function(b){pal=b.pal;draw();}));cells[j].pal=ORDER[j];}
 typing=function(c){if(c=='<')nm=nm.slice(0,-1);else if(nm.length<10)nm=nm?nm+c.toLowerCase():c;draw();};
 for(j=0;j<27;j++)(function(c,j){btn('key',c=='<'?'&#9003;':c,s,144+(j%9)*111,344+Math.floor(j/9)*78,100,68,c=='<'?'Rub out':c,function(){typing(c);});})(A.charAt(j)||'<',j);
 btn('big',old?'Save':'Start',s,old?350:510,600,260,84,'Done',function(){if(old){old.name=nm;old.pal=pal;}else{SAVE.kids.push({name:nm,pal:pal,d:{},w:{},dk:{}});SAVE.cur=SAVE.kids.length-1;}save();old?whoScr():homeScr(true);});
 if(old){var sure=0;btn('pill',"Remove player",s,680,608,270,68,'Remove player',function(b){if(!sure){sure=1;b.innerHTML='Sure? Press again';return;}SAVE.kids.splice(i,1);SAVE.cur=0;save();SAVE.kids.length?whoScr():edit(-1);});}
 backBtn(s,SAVE.kids.length?whoScr:titleScr);draw();first(cells[ORDER.indexOf(pal)]);}

function homeScr(hi){var s=show('home',whoScr),i,l,x,y,f,n=seen().length;backBtn(s,whoScr);mk('h','Pick a lantern',s,'h2');
 for(i=0;i<6;i++){l=LESSONS[i];x=52+(i%6)*198;y=150+(i%2)*46;(function(l){var d=done(l),b=btn('lamp',lantern(d/acts(l).length,l.c)+'<span class="lh">'+han(WORD[l.ids[0]].h.charAt(0),d?'#fff':'#dfe4ea')+'</span><b>'+l.n+'</b>',s,x,y,186,276,l.n+', '+d+' of '+acts(l).length+' games done',function(){menuScr(l);},i+1);if(!f&&d<acts(l).length)f=b;})(l);}
 btn('wide','<b>Mix it up</b><small>'+(mixIds().length?'All your words together':'Learn two lanterns first')+'</small>',s,130,560,320,110,'Mix it up',function(b){if(mixIds().length)quiz(null,'mix');else{b.querySelector('small').innerHTML='First learn two lanterns';sfx('bad');}},7);
 btn('wide','<b>My words</b><small>'+n+' of '+ALL.length+' met</small>',s,480,560,320,110,'My words',function(){bookScr(0);},8);
 btn('wide alt','<b>For grown-ups</b><small>How to help at home</small>',s,830,560,320,110,'For grown-ups',function(){upScr(0);},9);
 badge(s,952,26);sndBtn(s,1172,26);first(f);say(hi&&!n?['hello',.2,'pick']:['pick']);}
function mixIds(){var n=0,i;for(i=0;i<6;i++)if(done(LESSONS[i],'learn'))n++;return n>1?seen():[];}
var ACT={learn:['Meet the words','Hear it and say it'],listen:['Listen','Find what you hear'],say:['Say it','Say it, then check'],read:['Read','Know the characters'],write:['Write','Trace the lines']};
var ICON={learn:function(){return friend('L');},listen:function(){return svg(60,60,P('M8 24 H19 L32 12 V48 L19 36 H8z',INK)+L('M39 22 q7 8 0 16 M45 14 q14 16 0 32','#c8553d',4.5));},say:function(){return svg(60,60,P('M6 28 Q18 12 30 20 Q42 12 54 28 Q44 50 30 50 Q16 50 6 28z','#c8484a')+P('M12 28 Q30 22 48 28 Q40 42 30 42 Q20 42 12 28z','#4a1a22')+P('M16 27 Q30 23 44 27 L42 31 Q30 28 18 31z','#fff'));},read:function(){return '<span class="ih">'+han('大')+'</span>';},write:function(){return svg(60,60,G('rotate(40 30 30)',R(25,2,10,34,4,'#b7791f')+R(24,34,12,7,2,'#e2b45c')+P('M24 41 H36 Q36 52 30 60 Q24 52 24 41z',INK)));}};
function menuScr(l){var s=show('menu',homeScr),a=acts(l),i,w=a.length==5?216:260,x=640-(a.length*(w+18)-18)/2,f;backBtn(s,homeScr);mk('h',l.n,s,'h2');
 for(i=0;i<a.length;i++)(function(k,i){var ok=done(l,k),b=btn('act',"<span class='ic'>"+ICON[k]()+"</span><b>"+ACT[k][0]+"</b><small>"+ACT[k][1]+"</small>"+(ok?'<i class="tick">'+svg(40,40,C(20,20,19,'#4d8a5a')+L('M11 21 L18 28 L30 14','#fff',5))+'</i>':''),s,x+i*(w+18),210,w,300,ACT[k][0]+(ok?', done':''),function(){start(l,k);},i+1);if(!f&&!ok)f=b;})(a[i],i);
 badge(s,1062,26);first(f);say(['menu']);}
function start(l,k){if(k!='learn'&&!done(l,'learn')){learn(l,true);return;}if(k=='learn')learn(l);else if(k=='write')write(l);else if(k=='say')speak(l);else quiz(l,k);}
function bar(s,n,i){var h='',j;for(j=0;j<n;j++)h+='<i class="'+(j<i?'a':j==i?'b':'')+'"></i>';var e=mk('bar',h,s);return e;}

/* ---------- Meet the words: hear, see the tune, say it back ---------- */
function learn(l,told){var i=0;function bk(){menuScr(l);}
 function card(){var w=WORD[l.ids[i]],s=show('play',bk),nx,fresh=!kid().w[w.id],intro;backBtn(s,bk);bar(s,l.ids.length,i);
  mk('pic',wpic(w.id),s);var r=mk('info','<div class="hz hz'+w.h.length+'">'+han(w.h)+'</div><div class="py">'+w.p+'</div><div class="tn">'+tune(w.t)+'</div><div class="en">'+w.e+'</div>'+(w.story?'<div class="st">'+w.story+'</div>':''),s);
  var you=mk('you','<span>'+ICON.say()+'</span>Now you say it!',s);
  var b1=btn('big b2','Hear it',s,120,606,290,84,'Hear it',function(){rem(you,'go');say(['z_'+w.id,.35],function(){add(you,'go');});},1);
  btn('big b2','Slowly',s,440,606,290,84,'Slowly',function(){rem(you,'go');say(['s_'+w.id,.35],function(){add(you,'go');});},2);
  nx=btn('big','Next',s,870,606,290,84,'Next',function(){i++;if(i<l.ids.length)card();else finish(l,'learn',learn);},3);
  if(fresh)add(nx,'off');first(b1);intro=told?['first',.2]:[];told=false;intro=intro.concat(['e_'+w.id,.15,'z_'+w.id,.5,'s_'+w.id,.5]);if(w.story)intro=intro.concat(['t_'+w.id,.2,'z_'+w.id,.3]);
  say(intro.concat(['you']),function(){add(you,'go');mark(w.id);later(function(){if(has(nx,'off')){rem(nx,'off');}focusOn(nx,true);},1300);});}
 card();}

/* ---------- Listen, Read and Mix: four to pick from ---------- */
function others(id,pool){var a=mix(pool.filter(function(x){return x!=id&&WORD[x].e!=WORD[id].e;}));/* same lesson first, so the pick needs real knowing */a.sort(function(p,q){return(WORD[q].l==WORD[id].l)-(WORD[p].l==WORD[id].l);});return a.slice(0,3);}
function quiz(l,kind){var pool=l?l.ids:mixIds(),q=deal(kind+(l?l.id:''),pool,l?Math.min(6,pool.length):8),n=q.length,i=0,redo={};function bk(){l?menuScr(l):homeScr();}
 function ask(){var id=q[i],w=WORD[id],mode=kind=='listen'?0:kind=='read'?1+i%2:rnd(3),s=show('play',bk),o=mix([id].concat(others(id,pool))),j,cards=[],miss=0,over=false,msg,cue,text,num=w.l.id=='num';backBtn(s,bk);bar(s,q.length,i);
  /* 0: sound, pick the picture. 1: characters, pick the picture. 2: meaning, pick the characters. */
  text=['Which one did you hear?','What does this say?','Find the word for <b>'+w.e+'</b>'][mode];
  msg=mk('msg',(redo[id]==2?'Let\'s try this one again. ':'')+text,s);
  cue=mode==0?['listen',.2,'z_'+id,.6,'z_'+id]:mode==1?['read1']:['read2','e_'+id];
  function again(){say(mode==0?['z_'+id,.5,'s_'+id]:cue);}
  var top=btn('ask m'+mode,mode==1?han(w.h):mode==0?SPK(1)+'<b>Hear it again</b>':wpic(id),s,mode==1?640-Math.max(2,w.h.length)*85:mode==0?460:530,mode==0?190:150,mode==1?Math.max(2,w.h.length)*170:mode==0?360:220,mode==0?130:180,'Hear it again',again,num?0:5);
  for(j=0;j<o.length;j++)(function(x,j){var v=WORD[x],b=btn('opt',(mode==2?'<div class="oh oh'+v.h.length+'">'+han(v.h)+'</div>':'<div class="op">'+wpic(x)+'</div>')+'<div class="tag"></div>',s,54+j*297,370,280,262,mode==2?v.h:v.e,function(){if(over)return;pick(b,x);},num?mode==2?0:+x.slice(1):j+1);b.x=x;cards.push(b);})(o[j],j);
  function tag(b,yes){var v=WORD[b.x];b.querySelector('.tag').innerHTML='<span>'+(mode==2&&!yes?'':han(v.h))+' <em>'+v.p+'</em></span><b>'+v.e+'</b>';add(b,'told');}
  function pick(b,x){tag(b,x==id);if(x==id){over=true;add(b,'yes');for(j=0;j<cards.length;j++)if(cards[j]!=b)add(cards[j],'off');if(!miss)mark(id,mode==0?'h':'r');msg.innerHTML='Yes! '+han(w.h)+' is '+w.e+'.';sfx('good');
    say([.35,'yes'+(1+rnd(3)),.1,'z_'+id,.6],function(){i++;if(i<q.length)ask();else finish(l,kind,l?start:null);});return;}
   miss++;add(b,'off');sfx('bad');if(!redo[id]){redo[id]=2;q.push(id);}
   var v=WORD[x];msg.innerHTML=mode==0?'That one is '+v.e+'. It sounds like <em>'+v.p+'</em>. Listen again.':mode==1?'That one is '+v.e+'. It is written '+han(v.h)+'. Look again.':'That one says '+v.e+'. Now find '+w.e+'.';
   first(top);say([.3,'thatis','e_'+x,.1,'z_'+x,.4].concat(mode==0?['lookfor','z_'+id]:mode==1?['lookagain']:['find2','e_'+id]));}
  first(top);say((redo[id]==2&&i>=n?['back',.2]:i==0&&!l?['mix',.2]:[]).concat(i==0&&mode==0?cue.concat([.3,'which']):cue));}
 ask();}

/* ---------- Say it: speak first, then hear the real thing ---------- */
function speak(l){var q=deal('say'+l.id,l.ids,Math.min(6,l.ids.length)),i=0;function bk(){menuScr(l);}
 function ask(){var id=q[i],w=WORD[id],s=show('play',bk),r,b;backBtn(s,bk);bar(s,q.length,i);mk('pic',wpic(id),s);r=mk('info','<div class="en top">'+w.e+'</div><div class="big3">'+ICON.say()+'</div><div class="st">Say it in Chinese, out loud.</div>',s);
  b=btn('big','I said it! Check',s,440,606,400,84,'Check',check,1);first(b);say(['say1','e_'+id]);
  function check(){b.parentNode.removeChild(b);r.innerHTML='<div class="hz hz'+w.h.length+'">'+han(w.h)+'</div><div class="py">'+w.p+'</div><div class="tn">'+tune(w.t)+'</div><div class="st">Did you sound like this?</div>';
   var y=btn('big','Yes! Next',s,250,606,360,84,'Yes, next',function(){sfx('good');mark(id,'s');i++;i<q.length?ask():finish(l,'say',start);},1);
   btn('big b2','Try it again',s,670,606,360,84,'Try it again',function(){say(['s_'+id,.8,'z_'+id,.2,'you']);},2);first(y);say(['z_'+id,.6,'z_'+id,.2,'say2']);}}
 ask();}

/* ---------- Write: watch the strokes, then trace with a finger, or copy on paper ---------- */
function flip(m){return m.map(function(p){return[p[0],900-p[1]];});}
function lineOf(m){var s='',i;for(i=0;i<m.length;i++)s+=(i?'L':'M')+m[i][0]+' '+m[i][1];return s;}
function plen(m){var s=0,i;for(i=1;i<m.length;i++)s+=dist(m[i],m[i-1]);return s;}
function dist(a,b){return Math.sqrt((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1]));}
function even(m,n){var L0=plen(m)||1,r=[m[0]],i=1,d=0,want,a=m[0],k,s;for(k=1;k<n;k++){want=L0*k/(n-1);while(i<m.length&&d+dist(a,m[i])<want-1e-6){d+=dist(a,m[i]);a=m[i];i++;}if(i>=m.length){r.push(m[m.length-1]);continue;}s=(want-d)/(dist(a,m[i])||1);r.push([a[0]+(m[i][0]-a[0])*s,a[1]+(m[i][1]-a[1])*s]);}return r;}
function gapOf(a,b){var s=0,i;for(i=0;i<a.length;i++)s+=dist(a[i],b[i]);return s/a.length;}
/* '' when the drawn line is good, or the name of the reason why not */
function judge(line,med,kind){var k=1+Math.min(kind,3)*.2,a=even(line,16),b=even(med,16),ln=plen(line)/plen(med);
 if(gapOf(a.slice().reverse(),b)<gapOf(a,b)*.7&&gapOf(a.slice().reverse(),b)<200*k)return 'sway';
 if(dist(a[0],b[0])>220*k)return 'sstart';if(gapOf(a,b)>135*k||ln<.5||ln>1.9||dist(a[15],b[15])>240*k)return 'sline';return '';}
var WHY={sway:'Go the other way. Follow the arrow.',sstart:'Start at the green dot.',sline:'Stay close to the line, all the way.'};
function write(l){var q=deal('write'+l.id,l.ids,5),i=0;if(l.id=='num')q.sort(function(a,b){return l.ids.indexOf(a)-l.ids.indexOf(b);});function bk(){menuScr(l);}
 function one(){var id=q[i],w=WORD[id],D=STROKES[w.h],M=D[1].map(flip),s=show('play',bk),pad,g,ink,k=0,miss=0,live=false,pts=null,msg,nx,b1,uid=0;backBtn(s,bk);bar(s,q.length,i);
  pad=mk('pad','',s);mk('wpic',wpic(id),s);mk('winfo','<span class="py">'+w.p+'</span><span class="en">'+w.e+'</span>',s);msg=mk('wmsg','Watch how it is written.',s);
  b1=btn('big b2','Watch again',s,740,506,400,76,'Watch again',demo,1);nx=btn('big','I copied it on paper',s,740,604,400,76,'Next',function(){mark(id,'c');i++;i<q.length?one():finish(l,'write',start);},2);
  function shape(j,c){return '<path d="'+D[0][j]+'" transform="translate(0 900) scale(1 -1)" fill="'+c+'"/>';}
  function base(){var h='<rect x="8" y="8" width="1008" height="1008" rx="60" fill="#fdf8ec" stroke="#d9c9a5" stroke-width="10"/><path d="M512 30 V994 M30 512 H994" stroke="#e8c9b8" stroke-width="6" stroke-dasharray="26 22"/>',j;for(j=0;j<M.length;j++)h+=shape(j,'#e3dccb');return h;}
  function draw(h){pad.innerHTML='<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">'+base()+h+'</svg>';}
  function made(n){var h='',j;for(j=0;j<n;j++)h+=shape(j,INK);return h;}
  function numAt(j){var p=M[j][0];return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="44" fill="#4d8a5a"/><text x="'+p[0]+'" y="'+(p[1]+21)+'" text-anchor="middle" font-size="60" font-weight="600" fill="#fff" font-family="Fredoka">'+(j+1)+'</text>';}
  function stroke(j,ms,fin){var c='c'+(++uid),len=plen(M[j])+200;draw(made(j)+'<clipPath id="'+c+'"><path d="'+D[0][j]+'" transform="translate(0 900) scale(1 -1)"/></clipPath><path class="mv" clip-path="url(#'+c+')" d="'+lineOf(M[j])+'" fill="none" stroke="#c8553d" stroke-width="190" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+len+' '+(len+400)+'" stroke-dashoffset="'+len+'"/>'+numAt(j));
   var e=pad.querySelector('.mv'),t0=+new Date();(function step(){if(!e.parentNode)return;var f=Math.min(1,(+new Date()-t0)/ms);e.setAttribute('stroke-dashoffset',len*(1-f));if(f<1)later(step,30);else later(fin,220);})();}
  function demo(){live=false;msg.innerHTML='Watch how it is written.';var j=0;say(['z_'+id,.2,'write1'],function(){(function nxt(){if(j<M.length){stroke(j,420+plen(M[j])*.7,function(){j++;nxt();});}else{draw(made(M.length));later(trace,700);}})();});}
  function trace(){k=0;miss=0;live=true;msg.innerHTML='Trace it with your finger. On a TV, copy it on paper.';guide();focusOn(nx,true);say(['write2']);}
  function guide(){var m=M[k],a=m[m.length-1],b=even(m,16)[13],an=Math.atan2(a[1]-b[1],a[0]-b[0])*180/Math.PI;draw(made(k)+shape(k,'#f0cfa8')+'<path d="'+lineOf(m)+'" fill="none" stroke="#c8553d" stroke-width="12" stroke-dasharray="2 34" stroke-linecap="round"/><path d="M-34 -30 L10 0 L-34 30" transform="translate('+a[0]+' '+a[1]+') rotate('+an+')" fill="none" stroke="#c8553d" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>'+numAt(k)+'<path class="ink" fill="none" stroke="'+INK+'" stroke-width="54" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>');}
  function at(e){var r=pad.getBoundingClientRect(),t=e.touches&&e.touches[0]||e;return[(t.clientX-r.left)/r.width*1024,(t.clientY-r.top)/r.height*1024];}
  function dn(e){if(!live)return;pts=[at(e)];e.preventDefault();}
  function mv(e){if(!pts)return;var p=at(e);if(dist(p,pts[pts.length-1])>8){pts.push(p);ink=pad.querySelector('.ink');if(ink)ink.setAttribute('d',lineOf(pts));}e.preventDefault();}
  function up(){if(!pts)return;var a=pts,r;pts=null;if(!live)return;if(a.length<3||plen(a)<40){guide();return;}r=judge(a,M[k],miss);
   if(r){miss++;msg.innerHTML=WHY[r];sfx('bad');say([.2,r]);guide();return;}
   miss=0;k++;sfx('good');if(k<M.length){msg.innerHTML='Good! Now line '+(k+1)+'.';guide();return;}
   live=false;draw(made(M.length));add(pad,'glow');msg.innerHTML='You wrote '+han(w.h)+'!';nx.innerHTML='<i class="num">2</i>Next';sfx('win');say([.5,'yes'+(1+rnd(3)),'z_'+id]);focusOn(nx,true);}
  if(window.PointerEvent){pad.addEventListener('pointerdown',function(e){try{pad.setPointerCapture(e.pointerId);}catch(x){}dn(e);});pad.addEventListener('pointermove',mv);pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);}
  else{pad.addEventListener('touchstart',dn);pad.addEventListener('touchmove',mv);pad.addEventListener('touchend',up);pad.addEventListener('mousedown',dn);pad.addEventListener('mousemove',mv);pad.addEventListener('mouseup',up);}
  draw('');first(b1);demo();}
 one();}

/* ---------- End of a round. One child has the whole round, then they swap. ---------- */
function finish(l,k,again){var was=0,now=0,s,n,f;if(l){was=done(l);(kid().d[l.id]=kid().d[l.id]||{})[k]=1;now=done(l);save();}
 s=show('end',l?function(){menuScr(l);}:homeScr);mk('glowl',l?lantern(now/acts(l).length,l.c):friend('L'),s);
 mk('h',l&&now==acts(l).length?'The whole lantern is lit!':now>was?'Your lantern is brighter!':'Well done, '+esc(kid().name||CAST[kid().pal].n)+'!',s,'h2');
 n=SAVE.kids.length>1?SAVE.kids[(SAVE.cur+1)%SAVE.kids.length]:null;
 if(l&&k=='learn'&&again==learn)f=btn('big','Play Listen',s,n?170:350,560,280,92,'Play Listen',function(){quiz(l,'listen');},1);else f=btn('big',l?'More games':'Home',s,n?170:350,560,280,92,'More',function(){l?menuScr(l):homeScr();},1);
 btn('big b2','Again',s,n?490:670,560,260,92,'Again',function(){l?start(l,k):quiz(null,'mix');},2);
 if(n)btn('big b2','<span class="f">'+friend(n.pal)+'</span>'+esc(n.name||CAST[n.pal].n)+'\'s turn',s,790,560,340,92,'Next player',function(){SAVE.cur=(SAVE.cur+1)%SAVE.kids.length;save();homeScr();},3);
 first(f);sfx('win');say([.5,l&&now==acts(l).length?'full':now>was?'end':'yes3'].concat(n?[.3,'swap']:[]));}

/* ---------- My words ---------- */
function tabs(s,names,on,f){var i,w=Math.floor(1100/names.length);for(i=0;i<names.length;i++)(function(i){btn('tab'+(i==on?' pick':''),names[i],s,150+i*w,30,w-10,62,names[i],function(){f(i);});})(i);}
function bookScr(t){var s=show('book',homeScr),l=LESSONS[t],i,n=l.ids.length,f;backBtn(s,homeScr);tabs(s,LESSONS.map(function(l){return l.n;}),t,bookScr);
 for(i=0;i<n;i++)(function(id,i){var w=WORD[id],k=kid().w[id],gold=k&&k.h>1&&k.r>1,b=btn('bw'+(k?gold?' gold':'':' no off'),'<div class="bp">'+wpic(id)+'</div>'+(k?'<div class="bh">'+han(w.h)+'</div><em>'+w.p+'</em>':'<div class="bh">?</div>'),s,60+(i%5)*236,130+Math.floor(i/5)*262,220,246,k?w.e:'Not met yet',function(){say(['z_'+id,.3,'e_'+id]);});if(k&&!f)f=b;})(l.ids[i],i);
 mk('foot','Gold words: heard right twice and read right twice.',s);first(f);say(['book']);}

/* ---------- For grown-ups ---------- */
function upScr(t){var s=show('up',homeScr),p,i,l;backBtn(s,homeScr);tabs(s,['Start here'].concat(LESSONS.map(function(l){return l.n.replace(' words','s');}),['Credits']),t,upScr);p=mk('page','',s);
 if(t==0){p.innerHTML='<h3>You do not need to know Chinese. You need ten minutes and a loud voice.</h3><ol><li><b>Learn it with them.</b> Press Hear it, then all of you copy the voice. Do not teach from the spelling, let the recording be the teacher.</li><li><b>One lantern a week.</b> Meet the words on day one. Listen and Say it on the next days. Read and Write come last.</li><li><b>Use it off the screen.</b> Each lantern has one game for home. That is where the words stick.</li></ol><h3>The four tunes</h3><p>In Chinese the tune changes the word. The red line on each card shows it. Press to hear one of each.</p>';
  var T=[['mao','1'],['yu','2'],['ma','3'],['da','4']];for(i=0;i<4;i++)(function(x,i){var w=WORD[x[0]];btn('tn1',tune(x[1])+'<em>'+w.p+'</em><small>'+TUNEN[x[1]]+'</small>',s,96+i*276,548,260,110,w.p,function(){say(['z_'+x[0],.4,'s_'+x[0]]);});})(T[i],i);}
 else if(t==7){p.innerHTML='<h3>What is checked, and what is not</h3><p>Every pinyin spelling and tone was compared with the CC-CEDICT dictionary, the stroke order of the writing words with two separate data sets, and the pitch of the recordings with the tones. No Chinese teacher has reviewed this game. The say-it-like hints are rough English guesses; trust the voice over the hint.</p><h3>Whose work is in it</h3><p>Chinese voice: Audio-CMN (CC BY-SA 4.0, 2015), Yue Tan, Nicolas Vion, Hugo Pierre Lopez, github.com/hugolpz/audio-cmn. Clips were trimmed, made even in volume and given a slow version. "Hello" is joined from two clips. Our edited clips are shared under the same licence.</p><p>Character shapes: Make Me a Hanzi and Hanzi Writer data, from Arphic fonts (Arphic Public License). Letters: Fredoka and a cut-down Andika (SIL Open Font License). English voice: Kokoro-82M (Apache 2.0). Characters, pictures and game are our own.</p><p>Names and progress stay on this device. Nothing is sent anywhere.</p>';}
 else{l=LESSONS[t-1];p.innerHTML='<p class="tip"><b>'+l.g[0]+':</b> '+zh(l.g[1])+'</p><p class="tip"><b>Listen for:</b> '+zh(l.t)+'</p>';var nt=mk('note','Press a word to hear it. "Say it like" is a rough hint only.',s);
  for(i=0;i<l.ids.length;i++)(function(w,i){btn('row','<span class="rh">'+han(w.h)+'</span><span class="rt"><em>'+w.p+'</em> '+w.e+'<small>'+w.s+'</small></span>',s,72+(i%2)*568,292+Math.floor(i/2)*70,556,62,w.p+', '+w.e,function(){nt.innerHTML=w.note?zh(w.note):w.p+' means '+w.e+'.';say(['z_'+w.id,.4,'s_'+w.id]);});})(WORD[l.ids[i]],i);}
 var a=navs();first(a[t+1]);}
fit();titleScr();
