/* ---------- The number playroom: nine small games about numbers up to 20 and the clock. ----------
   One child plays at a time. Every game is shown first, then done together, then alone. Nothing is lost for a miss:
   the game shows why, gives a picture to help, and asks the same thing again. */
var NP={},npi=-1,npT=null;
function npImg(k,w,cls){return '<img alt="" class="'+(cls||'')+'" style="width:'+w+'px" src="'+PIC[k]+'">';}
var NPG=[
 ['bond','Snap blocks','Number bonds',150,214],['count','Snack time','Count to 20',358,214],['cmp','Fair share','More, fewer, same',726,214],['line','Number train','Before, after, between',934,214],
 ['word','Word cards','Read number words',24,440],['pat','Bead shop','Make patterns',280,440],['size','Line them up','Small to big',536,440],['shape','Shape box','Shapes and places',790,440],['clock','Clock shop','Tell the time',1042,440]];
var NPN={};(function(){for(var i=0;i<NPG.length;i++)NPN[NPG[i][0]]=NPG[i][1];})();
/* What each child has done, on this device only: level, rounds played, and the last 20 tries of each kind */
function npOf(k,p){var a=SAVE.np=SAVE.np||[],s;p=p===undefined?me():p;s=a[p]=a[p]||{};return s[k]=s[k]||{l:0,g:0,n:0,h:[]};}
function npNote(k,sub,ok){var s=npOf(k);s.h.push([sub,ok?1:0]);while(s.h.length>40)s.h.shift();}

/* The room */
function playroom(ask1){npi=-1;npT=null;var c,f=null,i;
 if(ask1&&kids().length>1){npWho();return;}
 if(cur!='play'){show('play');}room=-1;inRound=false;var p=$('play');p.innerHTML='';spots=[];mk('bg','<img class="full" alt="" src="'+PIC.playroom+'">',p);
 btn('ico',HOUSE+'<span>House</span>',p,34,20,'Back to the house',function(){home();});
 mk('nptitle','Number playroom',p);
 if(kids().length){var w=btn('npwho','',p,1120,14,'Change player',npWho);mk('ph','',w).appendChild(face(kids()[me()]));label(w,nameOf(me()));}
 for(i=0;i<NPG.length;i++)(function(i){var g=NPG[i],s=npOf(g[0]),b=btn('nptoy'+(i>3?' nr':''),npImg('n_'+g[0],i>3?206:176),p,g[3],g[4],g[1]+'. '+g[2],function(){npPlay(i);});mk('npl','<b>'+g[1]+'</b><span>'+g[2]+'</span>',b);if(s.g)mk('npst',svg(34,34,STAR)+s.g,b);key(b,i+1);if(!f||npOf(g[0]).g<npOf(NPG[f.i][0]).g){f=b;f.i=i;}})(i);
 $('over').style.display='none';focusOn(f,true);again=function(){say(['n_room']);};again();}
function npWho(){var a=kids(),c=card('who','<h2>Who is playing?</h2>'),f=cards(c,a.length,150,function(b,i){key(b,i+1);mk('ph','',b).appendChild(face(a[i]));label(b,nameOf(i));b.go=function(){turn=i;SAVE.on=[i];SAVE.turn=i;save();uncard();playroom();};}),b=btn('pill','Back',c,540,604,'Back',function(){home();});
 b.style.width='200px';focusOn(f[me()]||f[0],true);again=function(){say(['whoplay']);};again();}

/* One game: five short turns. The first time ever, one is shown and one is done together before them. */
function npPlay(i){var g=NPG[i],k=g[0],s=npOf(k),T;show('play');room=-1;npi=i;$('play').innerHTML='';mk('npback',npImg('playroom',1280),$('play'));
 T=npT={k:k,l:s.l,n:0,good:0,all:0,plan:NP[k].plan(s.l),slips:0};if(!s.n)T.plan=NP[k].intro.concat(T.plan.slice(-3));else if(NP[k].later&&s.l>=NP[k].later[0]&&!s.x){s.x=1;T.plan=NP[k].later[1].concat(T.plan.slice(-3));}s.n++;save();
 npTurn();}
function npCard(){var T=npT,c=card('npg g_'+T.k,'<div class="npq"></div><div class="npf"></div>'),i,h='',b;
 b=btn('ico',svg(60,60,P('M34 12 L16 30 L34 48','none','stroke="#5b3fa8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"')+L('M18 30 H48','#5b3fa8',9))+'<span>Playroom</span>',c,20,12,'Back to the playroom',function(){playroom();});b.style.width='96px';
 btn('hear',EAR,c,1160,14,'Hear it again',function(){again();});
 if(npOf(T.k).n>1&&T.mode!='show'){b=btn('pill sml','Show me',c,1000,34,'Show me how',function(){hush();run++;T.plan.splice(T.n,0,'show:'+({feed:'many',order:'pick',own:'next',fill:'hide',set:'read'}[T.kind]||T.kind));npTurn();});b.style.width='140px';}
 for(i=0;i<T.plan.length;i++)h+='<i class="'+(i<T.n?'dn':i==T.n?'nw':'')+'"></i>';mk('npdots',h,c);
 if(!T.host)T.host=pick(1)[0];mk('nphost',friend(T.host),c);focusOn(c.querySelector('.hear'),true);return c;}
function npTitle(c,t){var q=c.querySelector('.npq');q.innerHTML='';q.appendChild(document.createTextNode(t));}
function npTurn(){var T=npT,st;if(!T)return;if(T.n>=T.plan.length){npEnd();return;}st=T.plan[T.n];T.mode=st.indexOf(':')>0?st.split(':')[0]:'';T.miss=0;
 run++;busy=true;again=function(){};var kind=T.mode?st.split(':')[1]:st,c;T.kind=kind;
 c=npCard();if(T.mode=='show'){npTitle(c,'Watch me first!');after(say(['n_i_'+T.k])+250,function(){NP[T.k].go(c,kind,T);});}else NP[T.k].go(c,kind,T);}
/* A turn ends. sub names the kind of question, for the grown-ups page. No sub means there was no wrong answer to make. */
function npDone(sub,wait1){var T=npT,ho=$('card').querySelector('.nphost');if(ho)add(ho,'joy');if(sub&&!T.mode){T.all++;if(!T.miss)T.good++;npNote(T.k,sub,!T.miss);save();}
 after(wait1||0,function(){var d=say(T.mode=='show'?['n_you']:T.mode=='lit'?['talone']:[T.miss?'n_e_try':['good','great','n_e_care','n_e_work'][rnd(4)]]);after(d+350,function(){function nx(){T.n++;npTurn();}if(T.mode||T.n+1>=T.plan.length)nx();else visit(nx);});});}
function npEnd(){var T=npT,s=npOf(T.k),c,b,i,h='';s.g++;
 if(T.all){var q=T.good/T.all;s.r=q>=.8?(s.r>0?s.r:0)+1:q<=.4?(s.r<0?s.r:0)-1:0;if(s.r>=2){s.l=Math.min(NP[T.k].top,s.l+1);s.r=0;}else if(s.r<=-2){s.l=Math.max(0,s.l-1);s.r=0;}}
 SAVE.purse[me()]=(SAVE.purse[me()]||0)+3;save();sfx('win');c=card('npg npend','<h2>You worked hard!</h2><div class="npfr">'+pick(3).map(function(k){return '<i>'+friend(k)+'</i>';}).join('')+'</div>');
 for(i=0;i<3;i++)h+=svg(80,80,gemAt(4,4,72,i));mk('npgem',h+'<b>+3 gems</b>',c);
 b=btn('big','Again',c,300,560,'Play again',function(){npPlay(npi);});b.style.width='300px';key(b,1);var d=btn('big alt','Playroom',c,680,560,'Back to the playroom',function(){playroom();});d.style.width='300px';key(d,2);focusOn(d,true);
 for(i=0;i<3;i++)power('L',$('over'),250+i*390,170+i%2*60);again=function(){say(['n_fin']);};after(500,again);}

/* ---------- Shared parts ---------- */
/* Two to five big answers. A miss calls hint(v, back): it says why and shows a picture, then the same question comes back. */
function npPick(c,q){var T=npT,n=q.o.length,w=q.w||200,h=q.hh||160,gap=q.gap||34,x0=(1280-n*w-(n-1)*gap)/2,bs=[],on=false,done=false,j,y=q.y||512;
 function go(first){on=T.mode!='show';if(!first){var e=bs.filter(function(b){return !has(b,'off');})[0];focusOn(e,true);}again=function(){if(on)say((q.s||[]).concat(T.mode=='lit'||T.miss>1?['ttog']:[]));};
  var d=say((q.s||[]).concat(first&&T.mode=='lit'||T.miss>1?['ttog']:[]));
  if(T.mode=='lit'||T.miss>1){add(bs[q.r],'lit');focusOn(bs[q.r],true);}
  if(T.mode=='show')after(d+400,function(){add(bs[q.r],'lit');after(700,function(){win1(bs[q.r]);});});}
 function win1(b){on=false;done=true;hush();rem(b,'lit');add(b,'yes');sfx('good');q.yes(b);}
 for(j=0;j<n;j++)(function(j){var b=btn('opt npo '+(q.cls||''),q.d(q.o[j],j),c,x0+j*(w+gap),y,q.name?q.name(q.o[j]):String(q.o[j]),function(){if(!on||done||has(b,'off'))return;
   if(j===q.r){win1(b);return;}
   on=false;T.miss++;T.slips++;add(b,'wob');sfx('move');setTimeout(function(){rem(b,'wob');add(b,'off');},420);hush();
   if(T.mode=='lit'){after(500,function(){go();});return;}
   q.hint(q.o[j],function(){go();});});
  b.style.width=w+'px';b.style.height=h+'px';key(b,j+1);bs.push(b);})(j);
 go(true);return bs;}
function npOpts(r,lo,hi,n){var a=[r],x=mix([r-1,r+1]).concat(mix([r-2,r+2,r+3,r-3])),i;for(i=0;i<x.length&&a.length<(n||3);i++)if(x[i]>=lo&&x[i]<=hi)a.push(x[i]);return mix(a);}
function npShow(par,e,x,y){e.style.left=x+'px';e.style.top=y+'px';return e;}
/* A frame of ten boxes, or two of them, with things inside */
function npTen(n,img,z,tot){var i,h='',T=tot||(n>10?20:10);z=z||56;for(i=0;i<T;i++)h+='<i style="width:'+z+'px;height:'+z+'px">'+(i<n?npImg(img,z-6):'')+'</i>'+(i==4||i==14?'<br>':'')+(i==9&&T>10?'</span><span>':'');return '<div class="ten"><span>'+h+'</span></div>';}
var DICE={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
function die(n,z){var s=R(3,3,94,94,20,'#fff','stroke="#d8cdf2" stroke-width="4"'),i;for(i=0;i<DICE[n].length;i++)s+=C(25+DICE[n][i][0]*25,25+DICE[n][i][1]*25,9.5,'#5b3fa8');return svg(z||100,z||100,G('scale('+(z||100)/100+')',s));}
/* Counts things one by one: each one hops as its number is said */
function npCount(els,cb,from){var i=0;(function go(){if(i>=els.length){after(250,cb);return;}var e=els[i],n=(from||0)+i+1;add(e,'npc');mk('cn',String(n),e);pluck(i%8);i++;after(Math.max(520,say(['#'+n])+30),function(){rem(e,'npc');go();});})();}
function npUncount(els){for(var i=0;i<els.length;i++){var x=els[i].querySelector('.cn');if(x)els[i].removeChild(x);}}
function kidsOf(e,q){return Array.prototype.slice.call(e.querySelectorAll(q));}

/* ---------- 1. Snap blocks: break a number into two parts, and find the part that hides ---------- */
var CUBES=['cb','co','cg','cp','cy'];
NP.bond={top:4,intro:['show:split','lit:split','show:hide','lit:hide'],plan:function(l){return['split','split','hide','fill','hide'].concat(l>1?['hide']:[]);},
 go:function(c,kind,T){var w=T.whole=T.n&&T.whole&&kind=='split'?T.whole:[5,6+rnd(2),8+rnd(2),10,6+rnd(5)][T.l];T.found=T.found&&T.found.w==w?T.found:{w:w};NP.bond[kind](c,w,T);},
 row:function(f,w,box){var z=Math.min(96,Math.floor(box?600/(w-1):900/w)),x0=box?210:(1280-w*z)/2,a=[],i,e;for(i=0;i<w;i++){e=mk('cub',npImg('t_cb',z*1.17),f);npShow(f,e,x0+i*z,236);a.push(e);}a.z=z;a.x0=x0;return a;},
 paint:function(a,k){for(var i=0;i<a.length;i++)a[i].firstChild.src=PIC[i<k?'t_cb':'t_co'];},
 split:function(c,w,T){var f=c.querySelector('.npf'),a=NP.bond.row(f,w),z=a.z,on=false,i,bs=[],k;npTitle(c,T.mode=='show'?'Watch me first!':'Break the blocks!');mk('npnum',String(w),f);
  mk('nplist','',f);function list(){var h='',i;for(i=1;i<w;i++)if(T.found[i])h+='<span>'+i+' and '+(w-i)+'</span>';f.querySelector('.nplist').innerHTML=h;}list();
  for(i=1;i<w;i++)(function(i){var b=btn('cut',svg(60,60,P('M30 6 L48 30 H36 V54 H24 V30 H12z','#fff','transform="rotate(180 30 30)"')),f,a.x0+i*z-30,154,'Break after '+i,function(){if(!on)return;if(T.found[i]&&!T.mode){sfx('move');say(['n_b_old']);return;}cut(i);});if(T.found[i]&&!T.mode)add(b,'used');b.num=i;bs.push(b);})(i);
  function cut(k){on=false;hush();sfx('pop');for(var i=0;i<bs.length;i++)bs[i].style.visibility='hidden';focusOn(c.querySelector('.hear'),true);
   for(i=0;i<w;i++)a[i].style.left=(a.x0+i*z+(i<k?-60:60))+'px';NP.bond.paint(a,k);T.found[k]=1;
   var n1=mk('npart',String(k),f),n2=mk('npart b',String(w-k),f);n1.style.left=(a.x0-60+k*z/2-50)+'px';n2.style.left=(a.x0+60+k*z+(w-k)*z/2-50)+'px';list();
   after(500,function(){after(say(['#'+k,'and','#'+(w-k),'make','#'+w])+500,function(){npDone('',0);});});}
  again=function(){say(['n_b_split'].concat(T.mode=='lit'?['ttog']:[]));};
  if(T.mode=='show'){k=w>5?3:2;after(say(['#'+w,'n_b_all'])+300,function(){add(bs[k-1],'lit');after(700,function(){cut(k);});});}
  else{var first=true;for(i=1;i<w;i++)if(T.found[i])first=false;again=function(){say([first?'n_b_split':'n_b_new'].concat(T.mode=='lit'?['ttog']:[]));};on=true;
   k=T.mode=='lit'?Math.floor(w/2)+1:0;if(k==w)k=w-1;if(k){add(bs[k-1],'lit');focusOn(bs[k-1],true);}again();}},
 /* Some of the blocks go into a box */
 hide:function(c,w,T){var f=c.querySelector('.npf'),k=deckOf('nb'+w,(function(){for(var r=[],i=1;i<w;i++)r.push(i);return r;})()),r=w-k,a=NP.bond.row(f,w,1),z=a.z,i,o=npOpts(r,0,10,3),box1;npTitle(c,'How many are in the box?');mk('npnum',String(w),f);
  box1=mk('nbox','<div class="lidb">?</div>',f);npShow(f,box1,820,176);
  after(say(['#'+w,'n_b_all'])+150,function(){for(i=0;i<w;i++){a[i].style.left=(i<k?210+i*z:930)+'px';if(i>=k)a[i].style.opacity=0;}
   after(700,function(){for(i=k;i<w;i++)f.removeChild(a[i]);npPick(c,{o:o,r:o.indexOf(r),d:function(v){return '<b>'+v+'</b>'+dots(v);},s:['#'+w,'n_b_all','#'+k,'n_b_here','n_b_box'],y:488,hh:180,
    hint:function(v,back1){var old=f.querySelector('.slots'),s=old||mk('slots','',f),i,h='',e,m;if(!old){for(i=0;i<w;i++)h+='<i class="'+(i<k?'on':'')+'">'+(i<k?npImg('t_cb',62):'')+'</i>';s.innerHTML=h;}e=kidsOf(s,'i');npUncount(e);
      m=['#'+k,'and','#'+v,'make','#'+(k+v)];after(say(k+v<=20?m.concat(['need','#'+w]):['n_try'])+200,function(){after(say(['n_b_empty'])+100,function(){npCount(e.slice(k),function(){after(300,back1);});});});},
    yes:function(){box1.innerHTML='<div class="inb">'+new Array(r+1).join(npImg('t_co',r>5?40:52))+'</div>';add(box1,'open');after(say(['#'+k,'and','#'+r,'make','#'+w])+400,function(){npDone('missing part');});}});});});},
 /* Add blocks until the tower has the right number */
 fill:function(c,w,T){var f=c.querySelector('.npf'),k=1+rnd(w-2),n=k,on=true,b,ok1,m;npTitle(c,'Make '+w);mk('npnum',String(w),f);var s=mk('slots big1','',f);
  function draw(){var i,h='',N=Math.max(n,T.miss?w:n);for(i=0;i<N;i++)h+='<i class="'+(i<n?'on':'')+(i>=w?' ov':'')+'">'+(i<n?npImg(i<k?'t_cb':'t_co',70):'')+'</i>';s.innerHTML=h;}draw();
  b=btn('big npb','+ 1',c,300,520,'Add a block',function(){if(!on||n>=12)return;n++;pluck(n);draw();});key(b,1);m=btn('big npb alt','&minus; 1',c,540,520,'Take one off',function(){if(!on||n<=k)return;n--;sfx('move');draw();});key(m,2);
  ok1=btn('big npb okb','Done',c,780,520,'Done',function(){if(!on)return;on=false;hush();if(n==w){sfx('good');after(say(['#'+k,'and','#'+(w-k),'make','#'+w])+400,function(){npDone('make the number');});return;}
   T.miss++;T.slips++;sfx('move');draw();var e=kidsOf(s,'i.on');npUncount(e);after(say(['n_try'])+100,function(){npCount(e,function(){after(say([n>w?'n_c_less':'n_c_more'])+200,function(){on=true;focusOn(n>w?m:b,true);});});});});key(ok1,3);focusOn(b,true);
  again=function(){say(['#'+k,'n_b_here','n_b_make','#'+w,'n_done']);};again();}};
function dots(n){var h='',i;for(i=0;i<n;i++)h+='<i></i>'+(i==4?'<br>':'');return '<span class="dts">'+h+'</span>';}

/* ---------- 2. Snack time: give a friend so many, and count how many there are ---------- */
var SNACK=['cookie','straw','apple','orange'];
NP.count={top:3,intro:['show:many','lit:feed'],plan:function(l){return['many','feed','many','feed','many'];},
 num:function(l){return l==0?2+rnd(4):l==1?5+rnd(6):l==2?9+rnd(7):11+rnd(10);},
 go:function(c,kind,T){var n,i=0;do n=NP.count.num(T.l);while(n==T.last&&i++<9);T.last=n;NP.count[kind](c,n,T,'t_'+SNACK[rnd(4)]);},
 many:function(c,n,T,im){var f=c.querySelector('.npf'),o=npOpts(n,1,20,3),z=n>12?84:n>6?98:120,cols=n>12?7:n>6?5:4,rows=Math.ceil(n/cols),cells=[],i,e=[],h;npTitle(c,'How many?');
  /* Small groups sit apart, bigger ones in loose rows, so a finger can follow */
  if(T.l>1){mk('tenw',npTen(n,im,70),f);e=kidsOf(f,'.ten i').slice(0,n);}
  else{for(i=0;i<cols*rows;i++)cells.push(i);if(n>6)cells=cells.slice(0,n);else cells=mix(cells).slice(0,n).sort(function(a,b){return a-b;});h=rows*(z+12);for(i=0;i<n;i++){var p=cells[i],t=mk('snk',npImg(im,z-14),f);t.style.left=(640-cols*(z+34)/2+(p%cols)*(z+34)+rnd(18))+'px';t.style.top=(300-h/2+Math.floor(p/cols)*(z+12)+rnd(8))+'px';e.push(t);}}
  function ask2(){npPick(c,{o:o,r:o.indexOf(n),d:function(v){return '<b>'+v+'</b>';},s:['n_c_many'],y:520,hh:150,hint:function(v,back1){npUncount(e);after(say(['n_count'])+100,function(){npCount(e,function(){after(say(['n_c_last'])+250,back1);});});},yes:function(){after(say(['#'+n])+300,function(){npDone(n>10?'count to 20':'count to 10');});}});}
  if(T.mode=='show')after(say(['n_c_touch'])+100,function(){npCount(e,function(){after(say(['n_c_last'])+200,ask2);});});else ask2();},
 feed:function(c,n,T,im){var f=c.querySelector('.npf'),fr=pick(1)[0],k=0,on=true,b,m,ok1,pl;if(T.mode=='lit')n=T.last=3;npTitle(c,'Give '+CAST[fr].n+' '+n);
  mk('npfr1',friend(fr),f);mk('bub','<b>'+n+'</b>'+(T.l<2?dots(n):''),f);pl=mk('plate','',f);
  function draw(){pl.innerHTML=npTen(k,im,n>10||k>10?64:104,n>10||k>10?20:10);}draw();
  b=btn('big npb','+ 1',c,440,540,'Give one more',function(){if(!on||k>=20)return;k++;draw();pluck(k%8);if(T.l<1||T.miss)say(['#'+k]);if(T.mode=='lit'&&k==n){rem(b,'lit');add(ok1,'lit');focusOn(ok1,true);}});key(b,1);
  m=btn('big npb alt','&minus; 1',c,680,540,'Take one back',function(){if(!on||!k)return;k--;draw();sfx('move');});key(m,2);
  ok1=btn('big npb okb','Done',c,920,540,'Done',function(){if(!on)return;on=false;hush();if(k==n){sfx('good');tone(fr);after(say(['#'+n,'n_c_yum'])+300,function(){npDone(n>10?'count to 20':'count to 10');});return;}
   T.miss++;T.slips++;sfx('move');var e=kidsOf(pl,'i').slice(0,k);after(say(['n_count'])+100,function(){npCount(e,function(){after(say([k>n?'n_c_less':'n_c_more'])+200,function(){on=true;draw();focusOn(k>n?m:b,true);});});});});key(ok1,3);
  if(T.mode=='lit')add(b,'lit');focusOn(b,true);again=function(){say(['n_c_feed','#'+n,'n_done']);};again();}};

/* ---------- 3. Fair share: more, fewer, less, the same ---------- */
NP.cmp={top:3,intro:['show:more','lit:fewer'],plan:function(l){return mix(['more','fewer','more','fewer']).slice(0,3).concat(['less','same']);},
 go:function(c,kind,T){if(kind=='less'){NP.cmp.juice(c,T);return;}if(kind=='same'){NP.cmp.same(c,T);return;}
  var f=c.querySelector('.npf'),l=T.l,hi=[5,8,10,10][l],d=l==0?2+rnd(2):l==1?1+rnd(2):1,b1=1+rnd(hi-d),a=b1+d,L1=rnd(2),eq=l>0&&rnd(4)==0,N=eq?[a,a]:L1?[a,b1]:[b1,a],im=mix(SNACK),fr=pick(2),i,o=[0,1].concat(l>0?[2]:[]),r=eq?2:(kind=='more')==(N[0]>N[1])?0:1,big1=l>1&&!eq?(N[0]<N[1]?0:1):-1,W=520;
  npTitle(c,kind=='more'?'Who has more?':'Who has fewer?');
  function pile(v){if(v==2)return '<b class="wd">same</b>';var h='',j,M=Math.max(N[0],N[1]),z=M<5?104:M<7?90:M<9&&l<1?78:66;if(big1>=0)z=v==big1?72:46;for(j=0;j<N[v];j++)h+='<i style="width:'+(z+4)+'px;height:'+(z+4)+'px">'+npImg('t_'+im[0],z)+'</i>';return '<div class="prs">'+friend(fr[v])+'</div><div class="pil"><p>'+h+'</p></div>';}
  npPick(c,{o:o,r:r,d:pile,name:function(v){return v==2?'the same':CAST[fr[v]].n;},w:l>0?390:520,hh:350,y:170,gap:l>0?26:60,cls:'pile',s:['n_m_'+kind].concat(l>0?['n_m_orsame']:[]),
   hint:function(v,back1){NP.cmp.match(f,N,im[0],fr,function(left){after(say([left<0?'n_m_eq':'n_m_left'])+150,function(){after(left<0?0:say(kind=='more'?['n_m_som']:['n_m_sof'])+100,back1);});});},
   yes:function(){NP.cmp.match(f,N,im[0],fr,function(){after(say(eq?['#'+N[0],'and','#'+N[1],'n_m_eq']:['#'+Math.max(N[0],N[1]),'n_m_ism','#'+Math.min(N[0],N[1])])+400,function(){npDone(kind=='more'?'more':'fewer');});},1);}});},
 /* Two rows, matched one to one. The ones with no partner glow. */
 match:function(f,N,im,fr,cb,quick){var old=f.querySelector('.mtch'),m,i,j,h='',n=Math.max(N[0],N[1]),lo=Math.min(N[0],N[1]);if(old)f.removeChild(old);for(j=0;j<2;j++){h+='<div><u>'+friend(fr[j])+'</u>';for(i=0;i<n;i++)h+='<i class="'+(i<N[j]?'':'no')+'">'+(i<N[j]?npImg('t_'+im,40):'')+'</i>';h+='</div>';}m=mk('mtch',h,f);
  if(quick){after(300,cb);return;}
  after(say(['n_m_pair'])+100,function(){var A=kidsOf(m.childNodes[0],'i'),B=kidsOf(m.childNodes[1],'i'),i=0;(function go(){if(i>=lo){for(;i<n;i++)add(N[0]>N[1]?A[i]:B[i],'lone');after(300,function(){cb(N[0]==N[1]?-1:N[0]>N[1]?0:1);});return;}add(A[i],'pr2');add(B[i],'pr2');pluck(i%8);i++;after(330,go);})();});},
 cup:function(v,c){var h=v*1.6;return svg(170,230,P('M20 20 L34 214 Q36 222 46 222 H124 Q134 222 136 214 L150 20z','#ffffff','opacity=".95"')+P('M'+(34-h*.072)+' '+(214-h)+' L34 214 Q36 220 46 220 H124 Q134 220 136 214 L'+(136+h*.072)+' '+(214-h)+'z',c)+P('M20 20 L34 214 Q36 222 46 222 H124 Q134 222 136 214 L150 20','none','stroke="#9fb7d9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"'));},
 juice:function(c,T){var f=c.querySelector('.npf'),l=T.l,more=l>0&&rnd(2),d=[60,40,28,20][l],a=20+rnd(100-d-15),v=mix([a,a+d]),col=['#f0913a','#e2574c','#8f6fc9'][rnd(3)],r=(v[0]>v[1])==!!more?0:1;npTitle(c,more?'Which cup has more juice?':'Which cup has less juice?');
  npPick(c,{o:v,r:r,d:function(x){return NP.cmp.cup(x,col);},name:function(){return 'cup';},w:300,hh:320,y:190,gap:100,s:[more?'n_m_jm':'n_m_jl'],hint:function(x,back1){if(!f.querySelector('.lvl1')){v.forEach(function(q,i){var e=mk('lvl1','',f);npShow(f,e,290+i*400,190+45+(214-q*1.6));});}after(say(['n_m_look'])+300,back1);},yes:function(){after(500,function(){npDone(more?'more':'less');});}});},
 same:function(c,T){var f=c.querySelector('.npf'),l=T.l,n=[2+rnd(3),4+rnd(4),5+rnd(5),6+rnd(5)][l],o=npOpts(n,1,10,3),im=mix(SNACK),i,e;npTitle(c,'Find the same number');var m=mk('tgt','',f);for(i=0;i<n;i++)mk('snk2',npImg('t_'+im[0],n<6?96:78),m);
  npPick(c,{o:o,r:o.indexOf(n),d:function(v){var h='',j;for(j=0;j<v;j++)h+='<i>'+npImg('t_'+im[1],v<5?66:52)+'</i>';return '<div class="pil sm1"><p>'+h+'</p></div>';},w:300,hh:210,y:430,gap:46,s:['n_m_same'],
   hint:function(v,back1){e=kidsOf(m,'.snk2');npUncount(e);after(say(['n_count'])+80,function(){npCount(e,function(){after(say(['n_m_find','#'+n])+200,back1);});});},yes:function(){after(say(['#'+n,'and','#'+n,'n_m_eq'])+300,function(){npDone('same');});}});}};

/* ---------- 4. Number train: before, after, between, and riding both ways ---------- */
NP.line={top:3,intro:['show:after','lit:before','show:between'],plan:function(l){return mix(['after','before','between']).concat(mix(['fwd','bwd']));},
 cars:function(c,lo,hi,hide){var f=c.querySelector('.npf'),n=hi-lo+1,w=Math.min(108,1200/(n+1)),x0=(1280-w*n-w*.9)/2,o={},i,e,y=n>10?300:280;mk('rail','',f).style.top=(y+w*.98)+'px';
  for(i=lo;i<=hi;i++){e=mk('car'+(hide[i]?' q':''),'<b>'+(hide[i]?'?':i)+'</b><s></s><s></s>',f);e.style.width=(w-6)+'px';e.style.height=(w*.8)+'px';e.style.fontSize=(w*.52)+'px';e.style.background=['#e2574c','#f0913a','#4a90d9','#5fae62','#8f6fc9'][(i-1)%5];npShow(f,e,x0+(i-lo)*w,y);o[i]=e;}
  e=mk('loco',svg(120,120,R(10,20,52,70,10,'#4a90d9')+R(4,12,64,14,6,'#e2574c')+R(22,34,28,26,5,'#dff3ff')+R(58,48,50,42,14,'#3fb0a8')+P('M78 48 L74 22 H100 L96 48z','#e2574c')+C(28,98,15,'#4b4460')+C(28,98,6,'#f2c23e')+C(86,98,15,'#4b4460')+C(86,98,6,'#f2c23e')),f);e.style.width=e.style.height=w*1.12+'px';npShow(f,e,x0+n*w-6,y-w*.26);
  o.ride=mk('hopper ridr',friend(pick(1)[0]),f);o.sit=function(v){var z=Math.max(64,w*.9);o.ride.style.width=o.ride.style.height=z+'px';npShow(f,o.ride,x0+(v-lo)*w+(w-6-z)/2,y-z*.92);};o.open=function(v){rem(o[v],'q');o[v].firstChild.innerHTML=v;};return o;},
 go:function(c,kind,T){var l=T.l,top=l<2?10:20,lo=1,hi=top,r,a,hide={},i,O,s,o;
  if(kind=='fwd'||kind=='bwd'){NP.line.ride(c,kind,T,top);return;}
  do r=2+rnd(top-2);while(r==T.last);T.last=r;hide[r]=1;if(l==1||l==3){for(i=1;i<=top;i++)if(kind=='between'?Math.abs(i-r)>1:i!=(kind=='after'?r-1:r+1))hide[i]=Math.abs(i-r)<4?1:hide[i];}
  lo=top>10?Math.max(1,Math.min(9,r-6)):1;O=NP.line.cars(c,lo,top>10?lo+11:top,hide);a=kind=='after'?r-1:kind=='before'?r+1:r-1;add(O[a],'on');if(kind=='between')add(O[r+1],'on');add(O[r],'ask1');O.sit(a);
  npTitle(c,kind=='between'?'Between '+(r-1)+' and '+(r+1)+'?':'What comes '+kind+' '+a+'?');s=kind=='between'?['n_l_btw','#'+(r-1),'and','#'+(r+1)]:['n_l_'+kind,'#'+a];
  o=[r,kind=='after'?r-2:kind=='before'?r+2:r+2];if(o[1]<1||o[1]>20)o[1]=r+(kind=='before'?-1:1);for(i=0;o.length<3;i++){var x=[r+1,r-1,r+3,r-3][i];if(x>0&&x<=20&&o.indexOf(x)<0&&x!=a&&!(kind=='between'&&Math.abs(x-r)==1))o.push(x);}o=mix(o);
  npPick(c,{o:o,r:o.indexOf(r),d:function(v){return '<b>'+v+'</b>';},s:s,y:510,hh:150,
   hint:function(v,back1){for(i in hide)if(+i!=r&&O[i]&&Math.abs(i-r)<3)O.open(+i);O.sit(a);after(say(['n_l_h'+kind])+100,function(){add(O[a],'glow');say(['#'+a]);after(700,function(){O.sit(r);pluck(kind=='before'?2:6);after(900,function(){O.sit(a);rem(O[a],'glow');after(500,back1);});});});},
   yes:function(){O.open(r);O.sit(r);after(say(kind=='between'?['#'+(r-1),'#'+r,'#'+(r+1)]:kind=='after'?['#'+a,'#'+r]:['#'+r,'n_l_isb','#'+a])+300,function(){npDone(kind);});}});},
 /* Ride along the train, choosing the next number each time */
 ride:function(c,kind,T,top){var up=kind=='fwd',n=T.l?4:3,z=up?1+rnd(top-n):n+1+rnd(top-n),hide={},i,O,at=z,step=0,f=c.querySelector('.npf');for(i=1;i<=n;i++)hide[z+(up?i:-i)]=1;i=top>10?Math.max(1,Math.min(9,z-(up?4:7))):1;O=NP.line.cars(c,i,top>10?i+11:top,hide);O.sit(z);add(O[z],'on');npTitle(c,up?'Ride forward from '+z:'Ride back from '+z);
  function next(){var r=at+(up?1:-1),o=mix([r,at+(up?-1:1)].concat([up?r+1:r-1]).filter(function(v){return v>=0&&v<=21;})),q;add(O[r],'ask1');var olds=c.querySelectorAll('.npo');for(q=0;q<olds.length;q++)c.removeChild(olds[q]);foc=null;focusOn(c.querySelector('.hear'),true);
   npPick(c,{o:o,r:o.indexOf(r),d:function(v){return '<b>'+v+'</b>';},s:step?['#'+at]:[up?'n_l_fwd':'n_l_bwd','#'+at],y:510,hh:150,
    hint:function(v,back1){after(say([up?'n_l_hafter':'n_l_hbefore'])+100,function(){O.sit(r);pluck(up?6:2);after(900,function(){O.sit(at);after(450,back1);});});},
    yes:function(){O.open(r);rem(O[r],'ask1');O.sit(r);at=r;step++;after(say(['#'+r])+200,function(){if(step<n)next();else{for(var i=0;i<=n;i++)(function(i){after(i*160,function(){add(O[z+(up?i:-i)],'glow');pluck(up?i:n-i);});})(i);after(n*160+600,function(){npDone(up?'counting on':'counting back');});}});}});}
  next();}};

/* ---------- 5. Word cards: read one to twenty ---------- */
var NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
NP.word={top:3,intro:['show:w2n','lit:n2w'],plan:function(l){return['w2n','n2w','w2n','n2w','w2n'];},
 go:function(c,kind,T){var l=T.l,lo=[1,4,11,1][l],hi=[5,10,15,20][l],n=deckOf('nw'+l,(function(){for(var r=[],i=lo;i<=hi;i++)r.push(i);return r;})()),o=npOpts(n,l==2?11:1,l==0?6:l==1?10:20,3),f=c.querySelector('.npf'),im='t_'+SNACK[rnd(4)],e;
  if(l==0)o=o.filter(function(v){return v<7;});
  function pic1(v,z){return v<7&&l==0?die(v,150):npTen(v,im,z||(v>10?30:44));}
  if(kind=='w2n'){npTitle(c,'Which one matches?');var w=mk('wcard','',f);w.appendChild(document.createTextNode(NW[n]));
   npPick(c,{o:o,r:o.indexOf(n),d:function(v){return pic1(v)+(l>0?'<em>'+v+'</em>':'');},w:300,hh:230,y:410,gap:46,cls:'wp',s:T.mode?['n_w_read','n_w_says','#'+n]:['n_w_read'],
    hint:function(v,back1){after(say(['n_w_no','#'+v,'n_w_says','#'+n])+200,back1);},yes:function(){after(say(['n_w_says','#'+n])+300,function(){npDone(n>10?'eleven to twenty':'one to ten');});}});}
  else{npTitle(c,'Which word is it?');mk('wpic','<div>'+pic1(n,58)+'</div>',f);e=kidsOf(f,'.ten i').slice(0,n);
   npPick(c,{o:o,r:o.indexOf(n),d:function(v){return '<b class="wd">'+NW[v]+'</b>';},w:320,hh:150,y:500,gap:36,s:['n_w_which'],
    hint:function(v,back1){var g=function(){after(say(['n_w_word','#'+v,'n_w_need','#'+n])+200,back1);};if(e.length){npUncount(e);npCount(e,g);}else g();},yes:function(){after(say(['n_w_says','#'+n])+300,function(){npDone(n>10?'eleven to twenty':'one to ten');});}});}}};

/* ---------- 6. Bead shop: AB and ABC patterns, to finish and to make ---------- */
var BEAD={r:'br',b:'bb',y:'by',g:'bg',p:'bp'};
NP.pat={top:2,intro:['show:next','lit:next'],plan:function(l){return['next','next','own','next','own'];},
 go:function(c,kind,T){NP.pat[kind](c,T);},
 str:function(f,n){var a=[],z=Math.min(104,1130/n),x0=(1280-z*n)/2,i,e;mk('cord','',f);for(i=0;i<n;i++){e=mk('bead','',f);e.style.width=e.style.height=(z-4)+'px';npShow(f,e,x0+i*z,300-z/2);a.push(e);}a.z=z;a.set=function(i,k){a[i].innerHTML=npImg('t_'+BEAD[k],a.z-6);rem(a[i],'q');};return a;},
 say1:function(u){return u.map(function(k){return 'n_k_'+k;});},
 song:function(a,seq,cb){var i=0,t={r:0,b:4,y:7,g:2,p:9};(function go(){if(i){rem(a[i-1],'npc');}if(i>=seq.length){after(250,cb);return;}add(a[i],'npc');if(AC&&SAVE.snd<2)note(hz(12+t[seq[i]]),AC.currentTime+.01,.5,.2,'triangle',vBus);i++;after(300,go);})();},
 next:function(c,T){var f=c.querySelector('.npf'),m=T.l==0?2:T.l==1?3:2+rnd(2),u=mix(['r','b','y','g','p']).slice(0,m),n=m==2?8:9,shown=T.l>1?m*2-(m==3?0:0):m*2,a=NP.pat.str(f,n),i,at=shown,seq=[];for(i=0;i<n;i++)seq.push(u[i%m]);for(i=0;i<shown;i++)a.set(i,seq[i]);for(;i<n;i++){a[i].innerHTML='?';add(a[i],'q');}
  if(T.mode)n=shown+1;npTitle(c,'What comes next?');
  function step(){var o=mix(u.concat(m==2?[mix(['r','b','y','g','p'].filter(function(k){return u.indexOf(k)<0;}))[0]]:[])),q,olds=c.querySelectorAll('.npo');for(q=0;q<olds.length;q++)c.removeChild(olds[q]);foc=null;focusOn(c.querySelector('.hear'),true);add(a[at],'here');
   npPick(c,{o:o,r:o.indexOf(seq[at]),d:function(k){return npImg('t_'+BEAD[k],110);},name:function(k){return{r:'red',b:'blue',y:'yellow',g:'green',p:'pink'}[k];},s:at==shown?['n_p_next']:[],y:500,hh:160,
    hint:function(v,back1){var b=c.querySelectorAll('.brk'),i;if(!b.length)for(i=0;i*m<at;i++){var e=mk('brk','',f);e.style.width=(Math.min(m,at-i*m)*a.z-10)+'px';npShow(f,e,parseFloat(a[i*m].style.left)+3,300+a.z/2+6);}after(say(['n_p_look'].concat(NP.pat.say1(u),NP.pat.say1(u)))+300,back1);},
    yes:function(){a.set(at,seq[at]);rem(a[at],'here');at++;after(Math.max(500,say(['n_k_'+seq[at-1]])),function(){if(at<n)step();else NP.pat.song(a,seq.slice(0,n),function(){npDone(m==2?'two-part patterns':'three-part patterns');});});}});}
  step();},
 own:function(c,T){var f=c.querySelector('.npf'),m=T.l==0?2:3,n=m*3,a=NP.pat.str(f,n),u=[],bs=[],i,on=true,K=['r','b','y','g','p'];for(i=0;i<n;i++){a[i].innerHTML='';add(a[i],'q');}npTitle(c,'Make your own pattern');add(a[0],'here');
  K.forEach(function(k,j){var b=btn('opt npo',npImg('t_'+BEAD[k],104),c,150+j*200,500,{r:'red',b:'blue',y:'yellow',g:'green',p:'pink'}[k],function(){if(!on)return;if(u.length<m){if(u.indexOf(k)>=0)return;add(b,'mine');put1(k);u.push(k);if(u.length==m){on=false;after(700,function(){for(j=0;j<bs.length;j++)if(!has(bs[j],'mine'))add(bs[j],'off');after(say(['n_p_keep'].concat(NP.pat.say1(u)))+100,function(){on=true;});again=function(){say(['n_p_keep'].concat(NP.pat.say1(u)));};});}return;}
     if(k!=u[at%m]){if(u.indexOf(k)<0)return;T.miss++;T.slips++;add(b,'wob');setTimeout(function(){rem(b,'wob');},420);say(['n_p_look'].concat(NP.pat.say1(u)));return;}put1(k);if(at==n){on=false;after(500,function(){after(say(['n_p_song'])+100,function(){NP.pat.song(a,kSeq,function(){npDone('own patterns');});});});}});b.style.width=b.style.height='160px';key(b,j+1);bs.push(b);});
  var at=0,kSeq=[];function put1(k){a.set(at,k);rem(a[at],'here');kSeq.push(k);at++;pluck(at%8);if(at<n)add(a[at],'here');}
  focusOn(bs[0],true);again=function(){say([m==2?'n_p_own2':'n_p_own3']);};again();}};

/* ---------- 7. Line them up: big and small, tall and short, long and short ---------- */
var SZ={size:['bigger','smaller','biggest','smallest'],tall:['taller','shorter','tallest','shortest'],long:['longer','shorter','longest','shortest']};
NP.size={top:3,intro:['show:pick','lit:order'],plan:function(l){return['pick','order','pick','order','order'];},
 art:function(k,v,s){ /* v runs from .3 to 1 */
  if(k=='size')return '<span class="szp" style="width:'+Math.round(200*v)+'px">'+friend(s)+'</span>';
  if(k=='tall'){var h=Math.round(270*v),c=['#e2574c','#8f6fc9','#f2c23e','#ea7fae'][s],a,x='';for(a=0;a<6;a++)x+=C(45+Math.cos(a*Math.PI/3)*21,42+Math.sin(a*Math.PI/3)*21,14,c);return '<span class="wid" style="width:90px">'+svg(90,h+20,L('M45 '+(h+18)+' V50','#4f9a55',9)+P('M45 '+(h-6)+' q-34 -4 -36 -34 q34 2 36 34z','#6cb86f')+x+C(45,42,15,'#fff3dc'))+'</span>';}
  var w=Math.round(380*v),d=['#e2574c','#4a90d9','#5fae62','#8f6fc9'][s];return '<span class="wid" style="width:'+w+'px">'+svg(w,46,R(28,6,w-52,34,3,d)+R(28,17,w-52,11,0,'#fff','opacity=".28"')+P('M30 6 L2 23 L30 40z','#f3d3a4')+P('M12 17 L2 23 L12 29z','#4b4460')+R(w-26,6,8,34,0,'#c9ccd6')+R(w-19,6,18,34,7,'#ea7fae'))+'</span>';},
 vals:function(n,l){var st=[.24,.17,.14,.11][l],top=1,a=[],i;for(i=0;i<n;i++)a.push(top-i*st);return a;},
 go:function(c,kind,T){var f=c.querySelector('.npf'),l=T.l,k=deckOf('nsz',['size','tall','long']),n=kind=='pick'?3:[3,4,4,5][l],V1=NP.size.vals(n,l),o=mix(V1),st=k=='size'?pick(1)[0]:rnd(4),up=l<2||rnd(2),W=k=='long'?390:k=='tall'?170:n>4?212:230,big1;if(k=='long'&&n>3)W=390;
  while(n>2&&o.join()==V1.join())o=mix(V1);
  if(kind=='pick'){big1=rnd(2);var r=o.indexOf(big1?1:V1[n-1]);npTitle(c,'Which is the '+SZ[k][big1?2:3]+'?');
   npPick(c,{o:o,r:r,d:function(v){return NP.size.art(k,v,st);},name:function(){return k;},w:W,hh:k=='long'?130:330,y:k=='long'?280:210,gap:k=='long'?20:60,cls:'szo '+k,s:['n_s_'+SZ[k][big1?2:3]],hint:function(v,back1){add(c,'base');after(say([k=='long'?'n_s_start':'n_s_floor'])+250,back1);},
    yes:function(){after(500,function(){npDone({size:'big and small',tall:'tall and short',long:'long and short'}[k]);});}});return;}
  /* Put them in order: each right pick moves to the shelf */
  var want=V1.slice(),bs=[],at=0,on=true,sh=mk('shelf1','',f),word=SZ[k][up?3:2];if(up)want.reverse();npTitle(c,'Start with the '+word);var lng=k=='long',cw=lng?Math.min(400,1200/3):Math.min(230,1160/n);if(lng&&n>3)cw=300;
  var sc=lng?(n>3?.72:.9):k=='tall'?.52:.6;
  o.forEach(function(v,j){var x=lng?(1280-n*cw)/2+j*cw+4:(1280-n*cw)/2+j*cw+6,b=btn('opt npo szo mv '+k,NP.size.art(k,v*sc,st),c,x,lng?500:468,k,function(){if(!on||has(b,'gone1'))return;
    if(v===want[at]){pluck(at*2);add(b,'gone1 off');var e=mk('onsh '+k,NP.size.art(k,v*(lng?.9:.85),st),sh);if(lng){e.style.left='330px';e.style.top=(at*(n>4?50:60))+'px';}else{e.style.left=((1140-n*200)/2+at*200)+'px';}at++;if(at==n){on=false;sfx('good');after(800,function(){npDone('putting in order');});}else{var m=navs().filter(function(q){return has(q,'mv')&&!has(q,'off');})[0];focusOn(m,true);if(T.mode=='lit')hintOn();again=function(){say(['n_s_next']);};}return;}
    T.miss++;T.slips++;add(b,'wob');sfx('move');setTimeout(function(){rem(b,'wob');},420);var cmp1=SZ[k][up?1:0];say(['n_s_no_'+cmp1]);if(T.miss>1)hintOn();});b.style.width=(cw-10)+'px';b.style.height=lng?'110px':'206px';key(b,j+1);bs.push(b);});
  function hintOn(){for(var i=0;i<o.length;i++)if(o[i]===want[at]){add(bs[i],'lit');focusOn(bs[i],true);}else rem(bs[i],'lit');}
  focusOn(bs[0],true);if(T.mode=='lit')hintOn();again=function(){say(['n_s_o_'+(up?'up':'dn')+'_'+k].concat(T.mode=='lit'?['ttog']:[]));};again();}};

/* ---------- 8. Shape box: find all the shapes, and put a friend in the right place ---------- */
var SHN=['circle','square','triangle','rectangle'],SHI={circle:'i_ci',square:'i_sq',triangle:'i_tr',rectangle:'i_re'};
function npShape(k,s,c){var m={circle:C(70,70,56*s,c),square:R(70-50*s,70-50*s,100*s,100*s,6,c),triangle:P('M70 '+(70-56*s)+' L'+(70+60*s)+' '+(70+48*s)+' H'+(70-60*s)+'z',c),rectangle:R(70-64*s,70-34*s,128*s,68*s,6,c)};return m[k];}
/* The same shapes in real things */
var REAL={circle:[C(70,70,58,'#5b3fa8')+C(70,70,48,'#fff')+L('M70 70 V36 M70 70 L94 82','#2b2350',7),C(70,70,58,'#d29a55')+C(52,54,8,'#5d3315')+C(88,60,8,'#5d3315')+C(66,90,8,'#5d3315')+C(94,92,6,'#5d3315')],
 square:[R(18,18,104,104,6,'#c08a55')+R(28,28,84,84,2,'#a9d8e6')+L('M70 28 V112 M28 70 H112','#c08a55',7),R(18,18,104,104,8,'#e2574c')+R(60,18,20,104,0,'#f2c23e')+R(18,60,104,20,0,'#f2c23e')],
 triangle:[P('M70 14 L128 118 H12z','#f2c23e')+C(70,64,9,'#e2574c')+C(52,94,9,'#e2574c')+C(88,96,9,'#e2574c')+P('M12 118 H128 L122 106 H18z','#d29a55'),P('M70 16 L128 118 H12z','#5fae62')+P('M70 118 L56 118 L70 66 L84 118z','#3a2478')],
 rectangle:[R(38,6,64,128,5,'#8f6fc9')+R(48,18,44,44,4,'#b9a3e3')+R(48,76,44,44,4,'#b9a3e3')+C(94,72,5,'#f2c23e'),R(6,38,128,64,6,'#5fae62')+C(70,70,20,'#cfeccf')+R(16,48,16,10,2,'#cfeccf')+R(108,82,16,10,2,'#cfeccf')]};
NP.shape={top:3,intro:['show:find','lit:place'],plan:function(l){return['find','place','find','place','place'];},
 go:function(c,kind,T){NP.shape[kind](c,T);},
 find:function(c,T){var f=c.querySelector('.npf'),l=T.l,k=deckOf('nsh',SHN),n=T.mode?6:l?10:8,m=T.mode?2:3+rnd(2),left=m,a=[],i,on=false,bs=[],col=mix(['#e2574c','#f0913a','#4a90d9','#5fae62','#8f6fc9','#ea7fae','#3fb0a8']),oth=SHN.filter(function(x){return x!=k&&!(k=='rectangle'&&x=='square');}),got1=mk('npgot','',f);
  for(i=0;i<n;i++)a.push(i<m?k:oth[i%oth.length]);a=mix(a);npTitle(c,'Find all the '+k+'s');function tally(){var h='',i;for(i=0;i<m;i++)h+='<i class="'+(i<m-left?'f':'')+'"></i>';got1.innerHTML=h;}tally();
  a.forEach(function(s,i){var per=n/2,rl=l>0&&rnd(2),z=l?.75+rnd(3)*.12:1,rot=l>1&&s!='circle'&&!rl?[0,15,-20,30][rnd(4)]:0,b=btn('opt npo shp',svg(140,140,rl?REAL[s][rnd(2)]:G('rotate('+rot+' 70 70)',npShape(s,z,col[i%7]))),c,(1280-per*200)/2+(i%per)*200+12,200+Math.floor(i/per)*206,s,function(){if(!on||has(b,'yes')||has(b,'off'))return;hit(b,s);});b.style.width=b.style.height='176px';if(i<9)key(b,i+1);b.sh=s;bs.push(b);});
  function hit(b,s){if(s==k){add(b,'yes');left--;pluck((m-left)*2);tally();if(!left){on=false;sfx('good');after(say([SHI[k]])+300,function(){npDone(k+'s');});}else light();}else{T.miss++;T.slips++;on=false;add(b,'wob');sfx('move');setTimeout(function(){rem(b,'wob');add(b,'off');},420);after(say([SHI[s]])+200,function(){on=true;again();light();});}}
  function light(){if(T.mode!='lit'&&T.miss<2)return;for(var i=0;i<bs.length;i++)if(bs[i].sh==k&&!has(bs[i],'yes')){add(bs[i],'lit');focusOn(bs[i],true);return;}}
  again=function(){say(['n_h_f_'+k]);};focusOn(bs[0],true);
  if(T.mode=='show')after(say([SHI[k],'n_h_f_'+k])+200,function(){var q=bs.filter(function(b){return b.sh==k;}),i=0;(function go(){if(i>=q.length)return;hit(q[i++],k);after(700,go);})();});else{on=true;again();light();}},
 /* Scenes with places for a friend: [word, x, y, size, behind?] */
 scenes:[
  {l:0,bg:function(){return R(330,150,620,420,20,'#c08a55')+R(350,170,580,118,6,'#8a5a35')+R(350,304,580,118,6,'#8a5a35')+R(350,438,580,118,6,'#8a5a35')+R(380,226,40,62,4,'#e2574c')+R(424,214,34,74,4,'#4a90d9')+R(846,500,56,56,6,'#f2c23e')+R(842,366,60,56,6,'#5fae62');},p:[['top',586,174,112],['middle',586,308,112],['bottom',586,442,112]]},
  {l:0,bg:function(){return E(640,600,560,70,'#8cc596')+R(596,330,70,250,16,'#a06d45')+C(630,240,130,'#5fae62')+C(530,280,84,'#6cb86f')+C(740,276,90,'#6cb86f')+C(900,560,18,'#ea7fae')+C(340,570,18,'#f2c23e');},p:[['up',566,176,130],['down',800,470,130]]},
  {l:1,box:1,bg:function(){return E(640,590,430,46,'#e6cfa4');},p:[['front',572,440,140],['behind',565,262,150,1]]},
  {l:1,bg:function(){return P('M560 260 H720 L1010 600 H270z','#d9c7a3')+P('M632 260 H648 L676 600 H604z','#fff3dc')+E(300,300,220,60,'#8cc596')+E(980,300,220,60,'#8cc596')+R(0,258,1280,6,3,'#7fb98a');},p:[['far',612,206,56],['near',545,410,190]]},
  {l:2,box:1,bg:function(){return E(640,590,520,46,'#e6cfa4');},p:[['left',300,400,150],['right',830,400,150]]},
  {l:2,box:1,bg:function(){return E(640,590,520,46,'#e6cfa4');},p:[['left',300,400,150],['right',830,400,150],['front',572,440,140],['behind',565,262,150,1]]}],
 place:function(c,T){var f=c.querySelector('.npf'),pool=[],i,q,si,S1,pw,fr=pick(1)[0],on=false,bs=[],ok1,sayq;for(i=0;i<NP.shape.scenes.length;i++)if(NP.shape.scenes[i].l<=(T.mode?0:T.l))for(q=0;q<NP.shape.scenes[i].p.length;q++)if(NP.shape.scenes[i].p[q][0]!='middle')pool.push(i+':'+q);
  si=deckOf('npl'+(T.mode?0:T.l),pool).split(':');S1=NP.shape.scenes[+si[0]];pw=S1.p[+si[1]][0];
  mk('scn',svg(1280,600,G('translate(0 -40)',S1.bg())),f);if(S1.box)mk('scb',npImg('toybox',300),f);npTitle(c,{top:'On the top shelf',bottom:'On the bottom shelf',up:'Up in the tree',down:'Down on the grass',front:'In front of the box',behind:'Behind the box',far:'Far away',near:'Near us',left:'Left of the box',right:'Right of the box'}[pw]);
  var held=mk('held',friend(fr),f);sayq=['n_h_put','n_h_'+pw];
  S1.p.forEach(function(p,j){var b=btn('plc'+(p[4]?' bk':''),'<span>?</span>',c,p[1],p[2]+58,p[0],function(){if(!on)return;hush();on=false;drop(j);});b.style.width=b.style.height=p[3]+'px';key(b,j+1);bs.push(b);});
  function sit(j){for(var i=0;i<bs.length;i++)if(bs[i].fr1){bs[i].removeChild(bs[i].fr1);bs[i].fr1=null;rem(bs[i],'full1');}if(j<0){held.style.display='block';return;}held.style.display='none';bs[j].fr1=mk('frh',friend(fr),bs[j]);add(bs[j],'full1');}
  function drop(j){var w=S1.p[j][0];sit(j);if(w==pw){sfx('good');tone(fr);after(500,function(){after(say(['n_h_now','n_h_'+w])+300,function(){npDone({top:'top and bottom',bottom:'top and bottom',up:'up and down',down:'up and down',front:'in front and behind',behind:'in front and behind',far:'far and near',near:'far and near',left:'left and right',right:'left and right'}[pw]);});});return;}
   T.miss++;T.slips++;sfx('move');after(400,function(){after(say(['n_h_now','n_h_'+w,'n_h_want','n_h_'+pw])+250,function(){sit(-1);on=true;ready();});});}
  function ready(){if(T.mode=='lit'||T.miss>1){add(bs[+si[1]],'lit');focusOn(bs[+si[1]],true);}else focusOn(bs[0],true);}
  if(T.mode=='show'){after(say(sayq)+400,function(){drop(+si[1]);});return;}again=function(){say(sayq.concat(T.mode=='lit'?['ttog']:[]));};on=true;ready();again();}};

/* ---------- 9. Clock shop: o'clock first, half past when o'clock is easy ---------- */
/* A time is an hour from 1 to 12, with .5 added for half past. The short red hand is the hour, the long blue hand the minutes. */
function clockPic(t,z,glow){var i,a,s=C(150,150,144,'#3fb0a8')+C(150,150,128,'#fffdf6'),h=Math.floor(t),m=t%1?180:0;
 if(glow){a=(h%12)*Math.PI/6;s+=C(150+Math.sin(a)*103,150-Math.cos(a)*103,24,'#ffd21f');}
 for(i=0;i<60;i++)if(i%5)s+=R(149,24,2,6,0,'#b7aed0','transform="rotate('+i*6+' 150 150)"');
 for(i=1;i<=12;i++){a=i*Math.PI/6;s+=txt(150+Math.sin(a)*103,161-Math.cos(a)*103,i,32,'#3a2478');}
 s+=G('rotate('+m+' 150 150)',R(144,64,12,92,6,'#3f7fe0'))+G('rotate('+t*30+' 150 150)',R(141,108,18,52,9,'#e2453f')+P('M150 88 L171 118 H129z','#e2453f'))+C(150,150,13,'#3a2478');
 return '<span class="wid" style="width:'+z+'px">'+svg(300,300,s)+'</span>';}
function timeOf(t){var h=Math.floor(t);return t%1?'half past '+h:h+" o'clock";}
function timeLine(t){return 'n_t_'+Math.floor(t)+(t%1?'h':'');}
function hourOn(t,d){t+=d;return t>=13?t-12:t<1?t+12:t;}
NP.clock={top:3,intro:['show:read','lit:set','lit:find'],later:[2,['show:half','lit:half']],plan:function(l){return['read','find','set','read','find'];},
 time:function(T,kind){var l=T.l,half=kind=='half'||!T.mode&&l>1&&rnd(5)>1,all=[],i;for(i=1;i<=12;i++)if(half?i!=6:l||i!=12)all.push(i);return deckOf('nc'+(half?'h':l?'b':'a'),all)+(half?.5:0);},
 sub:function(t){return t%1?'half past':"o'clock";},
 go:function(c,kind,T){NP.clock[kind=='half'?'read':kind](c,NP.clock.time(T,kind),T);},
 read:function(c,t,T){var f=c.querySelector('.npf'),h=Math.floor(t),x,o,m;npTitle(c,'What time is it?');m=mk('ckbig',clockPic(t,350),f);
  /* The other answers are the likely mix-ups: the next hour, or reading the long hand */
  x=t%1?[hourOn(t,1),h,hourOn(h,1),6]:[12,hourOn(t,1),hourOn(t,-1)];x=(t%1?[mix(x.slice(0,2))[0]].concat(mix(x)):rnd(2)?x:x.slice(1)).filter(function(v,i,a){return v!=t&&a.indexOf(v)==i;}).slice(0,2);o=mix([t].concat(x));
  function ask1(){npPick(c,{o:o,r:o.indexOf(t),d:function(v){return '<b class="wd tm">'+timeOf(v)+'</b>';},name:timeOf,w:300,hh:120,y:532,gap:28,s:['n_t_q'],
   hint:function(v,back1){m.innerHTML=clockPic(t,350,1);var hr=Math.floor(v),l1=t%1?hr==hourOn(h,1)?['n_t_past','#'+h,'n_t_notyet','#'+hr]:hr==6&&h!=6?['n_t_long']:['n_t_half']:v==12?['n_t_long']:['n_t_short'];after(say(l1)+250,back1);},
   yes:function(){after(say([timeLine(t)])+350,function(){npDone(NP.clock.sub(t));});}});}
  if(T.mode=='show')after(say([t%1?'n_t_half':'n_t_oclock'])+250,function(){m.innerHTML=clockPic(t,350,1);after(say(t%1?['n_t_past','#'+h]:['n_t_short'])+350,ask1);});else ask1();},
 find:function(c,t,T){var h=Math.floor(t),f=t%1?[h,hourOn(t,mix([1,-1])[0])]:mix([hourOn(t,1),hourOn(t,-1),hourOn(t,3)]).slice(0,2),o=mix([t].concat(f));npTitle(c,'Find '+timeOf(t));
  npPick(c,{o:o,r:o.indexOf(t),d:function(v){return clockPic(v,270);},name:function(){return 'clock';},w:300,hh:300,y:210,gap:60,cls:'ckopt',s:['n_t_find',timeLine(t)],
   hint:function(v,back1){after(say(['n_t_that',timeLine(v),'n_t_want',timeLine(t)])+250,back1);},yes:function(){after(500,function(){npDone(NP.clock.sub(t));});}});},
 /* Turn the hands with two buttons. Going round is half the fun, so any number of turns is fine. */
 set:function(c,t,T){var f=c.querySelector('.npf'),st=T.mode||T.l<2?1:.5,k=st==1?2+rnd(3):1+rnd(3)/2,v,on=true,m,b,b2,ok1,lit=T.mode=='lit';if(lit)k=2;v=hourOn(t,(rnd(2)||lit?-1:1)*k);
  npTitle(c,'Make '+timeOf(t));m=mk('ckbig',clockPic(v,390),f);
  function glow(){if(!lit&&T.miss<2)return;var e=v==t?ok1:(t-v+12)%12<=6?b:b2;[b,b2,ok1].forEach(function(q){rem(q,'lit');});add(e,'lit');focusOn(e,true);}
  function turn1(d){if(!on)return;v=hourOn(v,d);m.innerHTML=clockPic(v,390);pluck(d>0?4:2);if(T.l<1||T.miss)say([timeLine(v)]);glow();}
  b=btn('big npb','Later',c,300,566,'Move the hands forward',function(){turn1(st);});key(b,1);b2=btn('big npb alt','Earlier',c,540,566,'Move the hands back',function(){turn1(-st);});key(b2,2);
  ok1=btn('big npb okb','Done',c,780,566,'Done',function(){if(!on)return;on=false;hush();if(v==t){sfx('good');after(say([timeLine(t)])+350,function(){npDone(NP.clock.sub(t));});return;}
   T.miss++;T.slips++;sfx('move');m.innerHTML=clockPic(v,390,1);after(say(['n_t_now',timeLine(v),'n_t_want',timeLine(t)])+200,function(){on=true;focusOn(b,true);glow();});});key(ok1,3);focusOn(b,true);
  again=function(){say(['n_t_make',timeLine(t),'n_done']);};again();glow();}};

/* ---------- For grown-ups: how each game is going for each child. It stays on this device. ---------- */
function npSum(k,p){var s=SAVE.np&&SAVE.np[p]&&SAVE.np[p][k],h,i,ok=0,m={},w='',b=1,x;if(!s||!s.h.length)return null;h=s.h.slice(-10);for(i=0;i<h.length;i++)ok+=h[i][1];
 for(i=0;i<s.h.length;i++){x=m[s.h[i][0]]=m[s.h[i][0]]||[0,0];x[1]++;x[0]+=s.h[i][1];}for(i in m)if(m[i][1]>1&&m[i][0]/m[i][1]<b&&m[i][0]/m[i][1]<.7){b=m[i][0]/m[i][1];w=i;}
 return{ok:ok,n:h.length,g:s.g,l:s.l,w:w,s:h.length<5?0:ok/h.length>=.8?3:ok/h.length>=.5?2:1};}
function npReport(p){p=p||0;var a=kids(),c=card('ask','<h2></h2>'),i,h='',b,x,B=['Just started','Needs more play','Getting there','Going well'],C1=['#8f97a8','#d0321f','#c97a00','#23803a'];c.firstChild.appendChild(document.createTextNode('Playroom: '+(a.length?nameOf(p):'Player 1')));
 for(i=0;i<NPG.length;i++){x=npSum(NPG[i][0],p);h+='<tr><td><b>'+NPG[i][2]+'</b></td><td style="color:'+(x?C1[x.s]:'#8f97a8')+'">'+(x?B[x.s]:'Not played yet')+'</td><td>'+(x?x.ok+' of last '+x.n+' right first time':'')+'</td><td>'+(x&&x.w?'Practice: '+x.w:'')+'</td></tr>';}
 mk('nprep','<table>'+h+'</table>',c);mk('','This stays on this device.',c,'p').id='note';
 if(a.length>1){b=btn('big alt','Next child',c,330,512,'Next child',function(){npReport((p+1)%a.length);});b.style.width='270px';}
 i=btn('big','Back',c,a.length>1?640:470,512,'Back',function(){uncard();grown();});i.style.width='220px';focusOn(b||i,true);again=function(){};}
