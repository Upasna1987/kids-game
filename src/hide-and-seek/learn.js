/* ---------- Primary 1 maths ideas. Each has a lesson with things that move, then one together, then alone. ---------- */
/* Every child has a size for each idea. Three right first tries in a row make it bigger, two misses make it smaller. */
function stepOf(t){var a=SAVE.step=SAVE.step||[],s=a[me()]=a[me()]||{};return s[t]=s[t]||{l:0,r:0};}
function grew(t,ok,top){var s=stepOf(t),m=easy()?CAP[t]:undefined;if(m!==undefined){if(s.l>m)return;top=Math.min(top,m);}s.r=ok?Math.max(1,s.r+1):Math.min(-1,s.r-1);if(s.r>=3){s.l=Math.min(top,s.l+1);s.r=0;}else if(s.r<=-2){s.l=Math.max(0,s.l-1);s.r=0;}save();}
/* Big numbers are paused unless a grown-up turns them on: sums stay within 10, counting back starts at 20 or less.
   Each child's saved size is left alone, so everything comes back where it was. */
var HARD={skip:1,big:1,tens:1},CAP={bond:3,story:1,down:2};
function easy(){return SAVE.bignum!==1;}
function open1(k){return !SAVE.off[k]&&!(easy()&&HARD[k]);}
function sizeNow(t){var l=stepOf(t).l;return easy()&&CAP[t]!==undefined?Math.min(CAP[t],l):l;}
var TOPS={bond:4,ord:4};
function txt(x,y,s,z,c){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-weight="600" text-anchor="middle" fill="'+(c||INK)+'" font-family="Fredoka,Verdana,sans-serif">'+s+'</text>';}
/* Number bonds: a whole on top, two baskets below. The second basket can be covered. */
function basket(x,n,r,shut){var i,s='',top=n>5?46:74;if(shut)s+=P('M'+(x+6)+' 132 Q'+(x+20)+' 60 '+(x+120)+' 64 Q'+(x+220)+' 60 '+(x+234)+' 132z','#f59ac4')+C(x+70,96,8,'#fff')+C(x+120,86,8,'#fff')+C(x+170,98,8,'#fff');
 else for(i=0;i<n;i++)s+=gemAt(x+20+(i%5)*41,top+Math.floor(i/5)*34,36,r);
 return s+P('M'+x+' 122 H'+(x+240)+' L'+(x+216)+' 206 H'+(x+24)+'z','#b9772f')+R(x-6,116,252,18,9,'#d89a4e')+txt(x+120,188,shut?'?':n,52,'#fff');}
function bondPic(w,a,shut){return svg(900,210,L('M450 50 L190 84 M450 50 L710 84','#8b7bd8',8)+basket(70,a,0,0)+basket(590,w-a,1,shut)+C(450,48,46,'#5b3fa8')+txt(450,66,w,52,'#fff'));}
MATH.bond=function(){var l=sizeNow('bond'),w=[5,6+rnd(2),8+rnd(2),10,11+rnd(9)][l],a=l==4?10:deckOf('bo'+w,(function(){for(var i=1,r=[];i<w;i++)r.push(i);return r;})());if(l==4&&rnd(2))a=w-10;
 return{id:'bond',t:'How many in the other basket?',h:bondPic(w,a,1),o:near4(w-a,0,1),r:w-a,x:{a:a,T:w},s:['bq','#'+w,'bq2'],open:function(){return bondPic(w,a,0);}};};
/* First to tenth */
var NTH=['','1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th'],NTHW=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];
var FLAG=svg(60,60,L('M14 4 V58',INK,6)+P('M16 6 L54 18 L16 32z','#35a24a')),DOORC=['#e8412f','#19a7ce','#f59f00','#8b7bd8','#35a24a','#f0569a'];
function door(c){return svg(92,140,R(2,2,88,136,14,'#6b4a2b')+R(9,9,74,129,10,c)+R(20,22,52,42,8,'#fff','opacity=".35"')+R(20,76,52,42,8,'#fff','opacity=".2"')+C(74,76,6,'#ffd84a'));}
MATH.ord=function(){var l=Math.min(3,stepOf('ord').l),n=[5,6,8,10][l],r=1+rnd(Math.min(n,[3,5,8,10][l])),a=[],i,h='',o=[],x=mix(ORDER);for(i=0;i<n;i++)a.push(x[i%x.length]);
 for(i=0;i<n;i++)h+='<span class="'+(i==r-1?'me':'')+'">'+friend(a[i])+'</span>';o=mix([r].concat(mix([r-2,r-1,r+1,r+2,r-3]).filter(function(v){return v>0&&v<=10;}).slice(0,3)));
 return{id:'ord',t:'What place is this friend in?',h:'<div class="line1"><i>'+FLAG+'</i>'+h+'</div>',o:o,r:r,d:function(v){return NTH[v];},s:['oq'],x:{n:n}};};
PRACTICE.bond='Number bonds';PRACTICE.ord='First to tenth';
/* Lessons. ask() plays one the first time, and again from the Show me button. */
var LESSON={bond:function(cb){busy=true;var w=sizeNow('bond')<2?5:sizeNow('bond')<4?7:10,c=card('ask teach','<h2></h2>'),i,G0=[],n1,n2,top,on=true;head(c.firstChild,'watch this!');again=function(){};teachBtns(c,'bond',function(){if(on){on=false;hush();uncard();cb();}});
 mk('bk',svg(250,96,P('M4 6 H246 L222 92 H28z','#b9772f')+R(0,0,250,18,9,'#d89a4e')),c).style.left='180px';mk('bk',svg(250,96,P('M4 6 H246 L222 92 H28z','#b9772f')+R(0,0,250,18,9,'#d89a4e')),c).style.left='730px';
 top=mk('whole',String(w),c);n1=mk('part','',c);n1.style.left='180px';n2=mk('part','',c);n2.style.left='730px';for(i=0;i<w;i++)G0.push(mk('gmv',svg(60,60,gemAt(5,5,50,i%2?1:0)),c));
 function put(e,x,y){e.style.webkitTransform=e.style.transform='translate('+x+'px,'+y+'px)';}
 function all(){for(var i=0;i<w;i++)put(G0[i],580-w*33+i*66,190);n1.innerHTML=n2.innerHTML='';}
 function split(a){for(var i=0;i<w;i++)(function(i){after(i*170,function(){var L1=i<a,j=L1?i:i-a;put(G0[i],(L1?200:750)+(j%4)*52,(Math.floor(j/4)?280:334));pluck(i);G0[i].firstChild.innerHTML=gemAt(5,5,50,L1?0:1);});})(i);after(w*170+300,function(){n1.innerHTML=a;n2.innerHTML=w-a;});return w*170+400;}
 all();var a1=w==5?3:w==7?5:6,a2=a1-1;
 function show1(a,talk,then){after(split(a),function(){if(!on)return;after(say(['#'+a,'and','#'+(w-a),'make','#'+w].concat(talk))+500,function(){if(on)then();});});}
 after(say(['tsh','#'+w,'bl1'])+200,function(){if(!on)return;show1(a1,[],function(){all();after(700,function(){if(!on)return;show1(a2,['bl2'],function(){all();c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');after(700,function(){if(!on)return;
  after(split(a2+2>=w?1:a2+2),function(){var a=a2+2>=w?1:a2+2;n2.innerHTML='?';again=function(){say(['#'+a,'and','bq2','ttog']);};again();choices(c,w-a,1,function(){n2.innerHTML=w-a;after(say(['#'+a,'and','#'+(w-a),'make','#'+w,'talone'])+300,function(){if(on){on=false;taught('bond',1);uncard();cb();}});},function(){},{lit:1,free:1});});});});});});});},
ord:function(cb){busy=true;var c=card('ask teach','<h2></h2>'),D=[],on=true,i,n=5,want=3,f,fr=pick(1)[0];head(c.firstChild,'watch this!');again=function(){};teachBtns(c,'ord',function(){if(on){on=false;hush();uncard();cb();}});
 for(i=0;i<n;i++){D.push(mk('dor',door(DOORC[i]),c));D[i].style.left=(210+i*160)+'px';D[i].style.top='250px';}f=mk('flg',FLAG+'<b>Start</b>',c);f.style.left='90px';f.style.top='270px';
 function run1(upto,then){var i=0;(function go(){if(!on)return;if(i)rem(D[i-1],'now');if(i==upto){then();return;}add(D[i],'now');mk('nth',NTH[i+1],D[i]);pluck(i);i++;after(say(['or'+i])+200,go);})();}
 after(say(['tsh','ol1'])+200,function(){run1(n,function(){after(300,function(){add(D[want-1],'now');D[want-1].firstChild.outerHTML=friend(fr);tone(fr);after(say(['ol3'])+600,function(){if(!on)return;c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');
  doors(function(){after(say(['talone'])+200,function(){if(on){on=false;taught('ord',1);uncard();cb();}});},{lit:1,free:1,keep:1,go:function(){return on;}});});});});});}};
function teachBtns(c,t,end){btn('hear',EAR,c,1048,14,'Hear it again',function(){again();});var f=c.querySelector('.hear'),b;if(taught(t)){b=btn('pill','Skip',c,40,24,'Skip this',end);b.style.width='140px';b.style.background='#ffd21f';f=b;}focusOn(f,true);}
/* Find the friend behind the fourth door. The doors have no numbers on them, but the number buttons still work, counted from the flag. */
function doors(cb,op){op=op||{};if(!op.on&&!op.free&&!taught('ord')){LESSON.ord(function(){doors(cb,{on:1});});return;}
 busy=true;var l=stepOf('ord').l,n=op.lit?5:[5,6,8,10,10][l],r=op.lit?2:1+rnd(Math.min(n,[3,5,8,10,10][l])),flip=!op.lit&&l==4&&rnd(2),c=card('ask','<h2></h2>'),bs=[],i,w=n>6?108:150,x0=(1160-n*w)/2,on=true,k=pick(1)[0],f,b;
 if(!op.lit&&n>5){while(r==doors.last)r=1+rnd(n);doors.last=r;}c.firstChild.className='nar';head(c.firstChild,op.lit?'do it with me!':'look behind the '+NTH[r]+' door!');
 again=function(){say(['dq'+r].concat(flip?['oflag']:[],op.lit?['ttog']:[]));};focusOn(btn('hear',EAR,c,1048,14,'Hear it again',function(){again();}),true);
 if(taught('ord')&&!op.lit){b=btn('pill','Show me',c,40,24,'Teach me again',function(){hush();LESSON.ord(function(){doors(cb,{on:1,free:op.free});});});b.style.width='160px';}
 function at(p){return flip?n-p:p-1;}
 f=mk('flg',FLAG+'<b>Start</b>',c);f.style.left=(x0+at(1)*w+w/2-50)+'px';f.style.top='140px';
 for(i=0;i<n;i++)(function(p){var b=btn('dor',door(DOORC[(p*5+n)%6]),c,x0+at(p)*w+(w-92)/2,270,'Door',function(){if(!on)return;
   if(p==r){on=false;hush();sfx('good');rem(b,'lit');b.firstChild.outerHTML=friend(k);add(b,'open');mk('nth',NTH[p],b);tone(k);if(!op.free){gems(1);grew('ord',true,TOPS.ord);}after(Math.max(1500,say(['or'+p].concat(op.keep?[]:['good']))+500),function(){if(op.go&&!op.go())return;if(!op.keep)uncard();cb();});}
   else if(op.lit){add(b,'wob');setTimeout(function(){rem(b,'wob');},400);again();}
   else{on=false;sfx('bad');add(b,'shutd');grew('ord',false,TOPS.ord);var end1=p==n+1-r,h=c.firstChild;h.innerHTML='';h.className='yy nar';h.appendChild(document.createTextNode(end1?'You started at the wrong end. Start at the flag.':'That is the '+NTH[p]+' door. We want the '+NTH[r]+'.'));
    after(say(end1?['ow2']:['ow1','or'+p,'ow3'])+200,function(){var i=0;(function go(){if(i)rem(bs[i-1],'now');if(i==r){add(bs[r-1],'now');bs[r-1].firstChild.outerHTML=friend(k);tone(k);after(1500,function(){uncard();doors(cb,{on:1,free:1});});return;}add(bs[i],'now');mk('nth',NTH[i+1],bs[i]);pluck(i);i++;after(say(['or'+i])+120,go);})();});}});
  b.num=p<10?p:0;bs[p-1]=b;})(i+1);
 again();if(op.lit){add(bs[r-1],'lit');focusOn(bs[r-1],true);}}
function learn(cb){var a=['bond','big','shape','tens','ord','story','door'].filter(function(k){return open1(k=='door'?'ord':k);}),k;if(!a.length){ask(topicQ(ROOMQ[room]),cb);return;}k=deckOf('learn',a);if(k=='door')doors(cb);else{k=gen(k);ask(k,cb);}}
