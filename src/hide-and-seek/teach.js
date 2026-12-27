
/* ---------- Who is playing: one child, or both with whole rounds in turn ---------- */
function duo(){return kids().length>1&&SAVE.play!==0&&SAVE.play!==1;}
function syncTurn(){turn=kids().length<2?0:duo()?(SAVE.turn==1?1:0):SAVE.play;}
syncTurn();
/* Two players get each kind of round twice, once each. One player gets as many rounds. */
function deal(){SAVE.pair=SAVE.pair=='swap'?'snap':'swap';mi=0;mis=duo()?['mystery','mystery',SAVE.pair,SAVE.pair]:lvl==1?['mystery','swap','mystery','snap']:['mystery'].concat(mix(['mystery','swap','snap']));}
function redeal(){if(duo()&&mis.length>mi){var m=mis.length-mi;mis=mis.slice(0,mi).concat(m>2?['mystery','mystery',SAVE.pair,SAVE.pair]:['mystery','mystery']);}}
function players(cb){var a=kids(),c,i,f;if(a.length<2){cb();return;}
 function done(p,t){if(cb.used)return;cb.used=1;SAVE.play=p;if(t!==undefined)SAVE.turn=t;syncTurn();save();hush();sfx('good');uncard();showTurn();cb();}
 function tile(x,y,ks,name,n,fn){var b=btn('whop','',c,x,y,name,fn),j;for(j=0;j<ks.length;j++)mk('ph'+(ks.length>1?' two t'+j:''),'',b).appendChild(face(a[ks[j]]));mk('','',b,'b').appendChild(document.createTextNode(name));key(b,n);return b;}
 function nm(i){return a[i].name||'Player '+(i+1);}
 c=card('ask who','<h2>Who is playing?</h2>');
 f=[tile(50,150,[0],nm(0),1,function(){done(0);}),tile(420,150,[1],nm(1),2,function(){done(1);}),tile(790,150,[0,1],'Both',3,function(){
  c=card('ask who','<h2>Who goes first?</h2>');var g=[tile(210,150,[0],nm(0),1,function(){done(2,0);}),tile(630,150,[1],nm(1),2,function(){done(2,1);})];focusOn(g[SAVE.turn==1?1:0],true);again=function(){say(['whofirst']);};again();})];
 focusOn(f[duo()?2:SAVE.play],true);again=function(){say(['whoplay']);};again();}

/* ---------- Show, then together, then alone. What each child was taught is remembered. ---------- */
if(!SAVE.taught)SAVE.taught=[{},{}];
if(!SAVE.missed)SAVE.missed=[JSON.parse(JSON.stringify(MISS)),JSON.parse(JSON.stringify(MISS))];
function taught(k,set){var t=SAVE.taught[me()];if(set){t[k]=1;save();}return !!t[k];}
function missed(){return SAVE.missed[me()];}

/* A number line from lo to hi. jump() moves the friend and shows the numbers it jumps over. */
function numline(c,lo,hi,y,fr,small){var n=hi-lo+1,w=Math.min(120,1100/n),x0=(1160-w*n)/2,o={cells:{}},i,d,f;
 for(i=lo;i<=hi;i++){d=mk('nl',n>22?'':String(i),c);d.style.left=(x0+(i-lo)*w+2)+'px';d.style.top=y+'px';d.style.width=(w-4)+'px';d.style.fontSize=Math.min(small?34:44,w*(w<50?.52:.6))+'px';o.cells[i]=d;}
 f=mk('hopper nlh'+(small?' sm':''),friend(fr),c);function X(v){return x0+(v-lo+.5)*w;}
 function sit(v){f.style.left=(X(v)-(small?38:48))+'px';f.style.top=(y-(small?80:102))+'px';}
 function land(v){var e=o.cells[v];e.innerHTML=String(v);add(e,'land');if(w<60){e.style.width='58px';e.style.left=(X(v)-29)+'px';e.style.fontSize='34px';}}
 o.start=function(v){sit(v);land(v);};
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

/* ---------- Family photos in Grown-ups: what is loaded, and a way to try one ---------- */
function photos(){var c=card('ask fams','<h2>Family photos</h2>'),n=0,i,f,b,old=SAVE.fam.length&&SAVE.pack&&SAVE.pack!=LOCKED.s.slice(0,10),r=mk('row','',c);
 for(i=0;i<SAVE.fam.length;i++){f=mk('fm','',r);img(SAVE.fam[i].p,'',f);mk('','',f,'b').appendChild(document.createTextNode(SAVE.fam[i].n));if(SAVE.fam[i].k!='f')n++;}
 mk('story',!n?'No family photos on this TV yet. Press Type the code.':old?'Newer photos are ready. Press Type the code again.':n+' surprises are ready. One hides in the game every few rounds.',c);
 b=btn('big','Type the code',c,60,520,'Type the code',codepad);b.style.width='360px';if(!n||old)focusOn(b,true);
 if(n){i=btn('big alt','Show me one next',c,450,520,'Show me one next',function(){SAVE.famW=0;save();leave();});i.style.width='400px';if(!old)focusOn(i,true);}
 b=btn('big alt','Back',c,880,520,'Back',function(){uncard();setup();});b.style.width='220px';}
