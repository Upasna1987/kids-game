
/* ---------- Who is playing: up to four players. Whole rounds go in turn. ---------- */
function group(){var n=kids().length,g=(SAVE.on||[]).filter(function(i,k,a){return i<n&&a.indexOf(i)==k;}),i;if(!g.length)for(i=0;i<n;i++)g.push(i);return g.sort();}
function duo(){return group().length>1;}
function nextOf(t){var g=group();return g.length?g[(g.indexOf(t)+1)%g.length]:0;}
function syncTurn(){var g=group();turn=g.indexOf(SAVE.turn)>=0?SAVE.turn:g[0]||0;}
if(!SAVE.on&&(SAVE.play===0||SAVE.play===1))SAVE.on=[SAVE.play];delete SAVE.play;
/* What each player was taught, which sounds they miss, and their gems. An old shared pile goes to every player already here, so nobody loses gems. */
function places(){var i;SAVE.taught=SAVE.taught||[];SAVE.missed=SAVE.missed||[];if(!SAVE.purse){SAVE.purse=[];for(i=0;i<MAXP;i++)SAVE.purse[i]=i<Math.max(1,SAVE.kids.length)?SAVE.gems||0:0;SAVE.gemSeen=SAVE.purse.slice();delete SAVE.gems;}for(i=0;i<MAXP;i++){SAVE.purse[i]=SAVE.purse[i]||0;SAVE.gemSeen[i]=SAVE.gemSeen[i]||0;SAVE.taught[i]=SAVE.taught[i]||{};SAVE.missed[i]=SAVE.missed[i]||{};}}
places();syncTurn();
/* Everybody gets the same kinds and number of rounds. One player gets four rounds. */
function each(t){return group().map(function(){return t;});}
function deal(){var n=group().length;SAVE.pair=SAVE.pair=='swap'?'snap':'swap';mi=0;mis=n>2?each('mystery'):n>1?each('mystery').concat(each(SAVE.pair)):lvl==1?['mystery','swap','mystery','snap']:['mystery'].concat(mix(['mystery','swap','snap']));}
function redeal(){var m=mis.length-mi;if(duo()&&m>0)mis=mis.slice(0,mi).concat(each('mystery')).concat(m>2&&group().length==2?each(SAVE.pair):[]);}
/* The profile screen. Press your face to play. Two or more can also take turns on one screen. */
function nameOf(i){var k=kids()[i];return k&&k.name||'Player '+(i+1);}
function done1(g,t,cb){SAVE.on=g;SAVE.turn=t;syncTurn();save();hush();sfx('good');uncard();if(cur=='play')showTurn();cb();}
/* Evenly spaced cards in the middle of the screen, always with big faces */
function cards(c,n,at,put){var w=n>3?272:300,g=n>3?28:40,x0=(1280-n*w-(n-1)*g)/2,i,r=[];for(i=0;i<n;i++){var b=btn('whop','',c,x0+i*(w+g),at,'',null);b.style.width=w+'px';put(b,i);r.push(b);}return r;}
function label(b,t){mk('','',b,'b').appendChild(document.createTextNode(t));b.setAttribute('aria-label',t);}
function players(cb){var a=kids(),n=a.length,c=card('who','<h2>Who is playing?</h2>'),room1=n<MAXP,cnt=n?n+(room1?1:0):2,f,b,me1=group()[0]||0,x;
 function redo(){players(cb);}
 f=cards(c,cnt,132,function(b,i){key(b,i+1);
  if(i<n){mk('ph','',b).appendChild(face(a[i]));label(b,nameOf(i));b.go=function(){done1([i],i,cb);};}
  else if(!n&&!i){mk('ph','',b).appendChild(mk('',friend('B')));label(b,'Just play');b.go=function(){done1([],0,cb);};}
  else{mk('ph new',svg(100,100,L('M50 24 V76 M24 50 H76','#fff',13)),b);label(b,'New player');b.go=function(){newPlayer(redo);};}});
 for(x=0;x<n;x++)(function(i){var q=btn('pill sml','Change',c,f[i].offsetLeft+f[i].offsetWidth/2-70,534,'Change '+nameOf(i),function(){profile(i,redo);});q.style.width='140px';})(x);
 if(n>1){b=btn('pill','Take turns',c,500,622,'Take turns on this screen',function(){turns(cb,redo);});b.style.width='280px';b.style.background='#ffd21f';key(b,cnt+1);}
 focusOn(f[n?me1:1],true);again=function(){say(['whoplay']);};again();}
/* Taking turns: press the faces in the order they play. The first face goes first. */
function turns(cb,no){var a=kids(),c=card('who','<h2>Press the faces. First one goes first.</h2>'),o=[],f,go1;
 function mark(){for(var i=0;i<f.length;i++){var p=o.indexOf(i);f[i].lastChild.innerHTML=p<0?'':String(p+1);if(p<0)rem(f[i],'in');else add(f[i],'in');}if(o.length>1)rem(go1,'off');else add(go1,'off');}
 f=cards(c,a.length,132,function(b,i){key(b,i+1);mk('ph','',b).appendChild(face(a[i]));label(b,nameOf(i));mk('ord','',b);b.go=function(){var p=o.indexOf(i);if(p<0)o.push(i);else o.splice(p,1);sfx('pop');mark();if(o.length==a.length)focusOn(go1,true);};});
 go1=btn('big','Play!',c,660,590,'Play',function(){done1(o.slice(),o[0],cb);});go1.style.width='280px';var b=btn('pill','Back',c,390,604,'Back',no);b.style.width='200px';mark();focusOn(f[0],true);again=function(){say(['whofirst']);};again();}

/* A profile has a name and a picture: one of our friends, or a photo cut round. It is saved on this device only and never sent anywhere. */
function keep(p,i){if(i<0){SAVE.kids=cleanKids(SAVE.kids.concat([p]));i=SAVE.kids.length-1;SAVE.on=[i];SAVE.turn=i;places();bookFor(i);SAVE.purse[i]=i?0:SAVE.purse[0]||0;}else SAVE.kids[i]=cleanKids([p])[0];syncTurn();return save();}
function newPlayer(ok){var p={name:'',av:0,pal:'',photo:''};picture(p,function(){letters(p,0,function(){if(!p.name)p.name=p.pal?CAST[p.pal].n:'Player '+(kids().length+1);keep(p,-1);ok();});},ok);}
/* Most TV browsers cannot open a photo, so there we show only the friends */
function canPhoto(){var f=document.createElement('input');f.type='file';return f.type=='file'&&!f.disabled&&!!window.HTMLCanvasElement&&!!(window.URL||window.webkitURL)&&!/web0s|webos|netcast|smart-?tv|tizen|hbbtv|crkey|aft[a-z]|bravia/i.test(navigator.userAgent);}
function picture(p,ok,no,msg){var c=card('who','<h2>'+(msg||'Pick your picture')+'</h2>'),i,f,used={},ph=canPhoto();for(i=0;i<kids().length;i++)used[kids()[i].pal]=1;
 for(i=0;i<ORDER.length;i++)(function(k,i){var b=btn('pickc',friend(k)+'<b>'+CAST[k].n+'</b>',c,38+(i%8)*151,124+Math.floor(i/8)*232,CAST[k].n,function(){p.pal=k;p.photo='';ok();});if(used[k]&&p.pal!=k)add(b,'off');else if(!f||p.pal==k)f=b;})(ORDER[i],i);
 if(ph){var u=document.createElement('input');u.type='file';u.accept='image/*';u.className='file';u.tabIndex=-1;c.appendChild(u);u.onchange=function(){if(u.files[0])cropper(u.files[0],function(d){p.photo=d;p.pal='';ok();},function(m){picture(p,ok,no,m);});};
  i=btn('pickc cam',svg(120,120,R(12,36,96,66,14,'#5b3fa8')+R(42,24,36,20,6,'#5b3fa8')+C(60,69,24,'#fff')+C(60,69,16,'#19a7ce')+C(54,63,5,'#fff')+C(94,50,5,'#ffd21f'))+'<b>My photo</b>',c,38+6*151,356,'My photo',function(){u.click();});}
 i=btn('pill','Back',c,540,626,'Back',no);i.style.width='200px';focusOn(f,true);again=function(){say(['pickpal']);};if(!msg)again();
 if(ph)mk('hush','A photo stays on this device. It is never sent anywhere.',c);}
/* Move and zoom the photo until the face fills the circle */
function cropper(file,ok,no){var u=(window.URL||window.webkitURL).createObjectURL(file),im=new Image();
 im.onerror=function(){no('That photo did not open. Try a JPG.');};
 im.onload=function(){var q=Math.min(1,1200/Math.max(im.width,im.height)),s=document.createElement('canvas'),w=s.width=Math.max(1,Math.round(im.width*q)),h=s.height=Math.max(1,Math.round(im.height*q)),Z=420,base=Z/Math.min(w,h),z=1,x=w/2,y=h>w?Math.max(w/2,h*.4):h/2,c,v,g,b,d=null;s.getContext('2d').drawImage(im,0,0,w,h);(window.URL||window.webkitURL).revokeObjectURL(u);
  c=card('who','<h2>Put the face in the circle</h2>');v=mk('crop','',c,'canvas');v.width=v.height=Z;g=v.getContext('2d');
  function draw(){var r=Z/2/(base*z);x=Math.max(r,Math.min(w-r,x));y=Math.max(r,Math.min(h-r,y));g.fillStyle='#fff';g.fillRect(0,0,Z,Z);g.drawImage(s,x-r,y-r,2*r,2*r,0,0,Z,Z);}
  function step(dx,dy){var r=Z/2/(base*z);x+=dx*r*.18;y+=dy*r*.18;draw();}
  function zoom(k){z=Math.max(1,Math.min(6,z*k));draw();}
  function pt(e){var t=e.touches?e.touches[0]:e;return[t.clientX,t.clientY];}
  function down(e){d=pt(e);e.preventDefault();}
  function drag(e){if(!d)return;var t=pt(e),k=v.getBoundingClientRect().width/Z*base*z;x-=(t[0]-d[0])/k;y-=(t[1]-d[1])/k;d=t;draw();e.preventDefault();}
  function up(){if(d){d=null;fresh=new Date().getTime();}}
  v.addEventListener('mousedown',down);v.addEventListener('mousemove',drag);v.addEventListener('mouseup',up);v.addEventListener('mouseleave',up);v.addEventListener('touchstart',down);v.addEventListener('touchmove',drag);v.addEventListener('touchend',function(e){up();e.preventDefault();});v.addEventListener('wheel',function(e){zoom(e.deltaY<0?1.1:.91);e.preventDefault();});
  function bt(t,l,X,Y,fn,W){var o=btn('pill arw',t,c,X,Y,l,fn);o.style.width=(W||92)+'px';return o;}
  function ar(r){return svg(60,60,P('M30 12 L52 44 H8z','#5b3fa8','transform="rotate('+r+' 30 30)"'));}
  bt(ar(0),'Up',854,150,function(){step(0,-1);});bt(ar(-90),'Left',744,254,function(){step(-1,0);});bt(ar(90),'Right',964,254,function(){step(1,0);});bt(ar(180),'Down',854,358,function(){step(0,1);});
  bt('+','Bigger',744,470,function(){zoom(1.18);},146).style.fontSize='54px';bt('&minus;','Smaller',910,470,function(){zoom(.85);},146).style.fontSize='54px';
  b=btn('pill','Back',c,690,604,'Back',function(){no();});b.style.width='180px';b=btn('big','Done',c,900,590,'Done',function(){var o=document.createElement('canvas'),r=Z/2/(base*z);o.width=o.height=240;o.getContext('2d').drawImage(s,x-r,y-r,2*r,2*r,0,0,240,240);ok(o.toDataURL('image/jpeg',.86));});b.style.width='260px';
  zoom(h>w?1.25:1);focusOn(b,true);again=function(){};};
 im.src=u;}
/* Change or remove one profile */
function profile(i,back1){var k=kids()[i],c=card('who','<h2></h2>'),b,p=mk('ph lone','',c);c.firstChild.appendChild(document.createTextNode(nameOf(i)));p.appendChild(face(k));
 function redo(){profile(i,back1);}
 function add1(t,y,fn){var o=btn('big alt',t,c,660,y,t,fn);o.style.width='420px';return o;}
 b=add1('New name',116,function(){letters(k,0,function(){keep(k,i);redo();});});
 add1('New picture',226,function(){picture(k,function(){keep(k,i);redo();},redo);});
 add1('My drawings',336,function(){pickArt(i,redo);});
 add1('Remove',446,function(o){if(!o.sure){o.sure=1;o.innerHTML='Press again';sfx('bad');return;}SAVE.kids.splice(i,1);SAVE.stk.splice(i,1);SAVE.taught.splice(i,1);if(SAVE.step)SAVE.step.splice(i,1);if(SAVE.np)SAVE.np.splice(i,1);SAVE.missed.splice(i,1);SAVE.purse.splice(i,1);SAVE.gemSeen.splice(i,1);score.splice(i,1);bandOn.splice(i,1);SAVE.on=[0];SAVE.turn=0;places();for(var j=0;j<MAXP;j++)bookFor(j);syncTurn();save();back1();});
 mk('hush lh','Remove also takes away this player\'s stickers and gems.',c);
 o=btn('big','Done',c,740,560,'Done',back1);o.style.width='260px';var o;focusOn(o,true);again=function(){};}

/* ---------- Show, then together, then alone. What each child was taught is remembered. ---------- */
function taught(k,set){var t=SAVE.taught[me()];if(set){t[k]=1;save();}return !!t[k];}
function missed(){return SAVE.missed[me()];}

/* A number line from lo to hi. jump() moves the friend and shows the numbers it jumps over. */
function numline(c,lo,hi,y,fr,small){var n=hi-lo+1,w=Math.min(120,1100/n),x0=(1160-w*n)/2,o={cells:{}},i,d,f;
 for(i=lo;i<=hi;i++){d=mk('nl',n>22?'':String(i),c);d.style.left=(x0+(i-lo)*w+2)+'px';d.style.top=y+'px';d.style.width=(w-4)+'px';d.style.fontSize=Math.min(small?34:44,w*(w<50?.52:.6))+'px';o.cells[i]=d;}
 f=mk('hopper nlh'+(small?' sm':''),friend(fr),c);function X(v){return x0+(v-lo+.5)*w;}
 function sit(v){f.style.left=(X(v)-(small?38:48))+'px';f.style.top=(y-(small?80:102))+'px';}
 function land(v){var e=o.cells[v];e.innerHTML=String(v);add(e,'land');if(w<60){e.style.width='58px';e.style.left=(X(v)-29)+'px';e.style.fontSize='34px';}}
 o.start=function(v){sit(v);land(v);};
 o.go=function(v,stop){sit(v);if(stop)land(v);else add(o.cells[v],'skip');};
 o.jump=function(a,b,cb,talk){var s=b>a?1:-1,k=Math.abs(b-a),i,dur,x1=X(a),x2=X(b),lft=Math.min(x1,x2),wd=Math.abs(x2-x1),h=small?34:46,t;
  dur=say(talk||(k==1?['tj1']:k==2?['tover','#'+(a+s),'tland','#'+b]:['tj'+k]));if(k==1)dur=700;
  for(i=1;i<=k;i++)(function(i){after(dur*(k==2?[.15,.72][i-1]:(.22+.72*i/k)),function(){pluck(i);sit(a+s*i);if(i<k)add(o.cells[a+s*i],'skip');else{land(b);t=mk('arc',svg(wd,h,L('M4 4 Q'+wd/2+' '+(h*1.7)+' '+(wd-4)+' 4','#e8412f',6)),c);t.style.left=lft+'px';t.style.top=(y+(small?62:78))+'px';t.style.width=wd+'px';t.style.height=h+'px';t=mk('arcn',(s<0?'&minus;':'+')+k,c);t.style.left=(lft+wd/2-50)+'px';t.style.top=(y+(small?82:112))+'px';}});})(i);
  after(dur+(k==1?100:300),function(){if(k==2||k==1&&talk)cb();else after(say(['#'+b])+250,cb);});};
 return o;}
/* The lesson: two jumps shown, one jump together */
function lesson(k,cb){var id='hop'+k,ab=Math.abs(k),s=k<0?-1:1,hi=ab==1?10:ab==2?(k>0?8:10):ab==3?12:ab==5?20:30,at=k>0?0:hi,fr=pick(1)[0],on=true,c,o,b;busy=true;
 function end(){if(!on)return;on=false;hush();taught(id,1);cb();}
 c=card('ask teach','<h2></h2>');head(c.firstChild,ab==1?'watch how to count back':'watch how to '+(k<0?'hop back in ':'hop in ')+ab+'s');again=function(){};btn('hear',EAR,c,1048,14,'Hear it again',function(){again();});focusOn(c.querySelector('.hear'),true);
 if(taught(id)){b=btn('pill','Skip',c,470,590,'Skip this',function(){end();});b.style.width='220px';b.style.background='#ffd21f';focusOn(b,true);}
 o=numline(c,0,hi,240,fr);o.start(at);
 function hop(n,then){if(!on)return;o.jump(at,at+k,function(){at+=k;if(on)then();});}
 after(say(ab==1?['tsh','tback']:k<0?['tsh','tbacks','tsame']:['tsh','tskip','tsame'])+200,function(){hop(1,function(){hop(2,function(){if(!on)return;
  c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');again=function(){say(['youon','#'+at,'ttog']);};again();
  choices(c,at+k,ab==3?1:ab,function(){hush();after(300,function(){hop(3,function(){after(say(['talone'])+200,end);});});},function(){},{lit:1,free:1});});});});}

/* Asks a fresh question of the same kind, with the answers in new places */
function gen(k,want){var q=WORDS[k]?wordQ(k,want):MATH[k]();q.k=k;return q;}
function kindOf(k){return k=='Sp'?'spell':WORDS[k]?'sound':k;}
