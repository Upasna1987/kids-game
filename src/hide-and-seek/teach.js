
/* ---------- Who is playing: up to four players. Whole rounds go in turn. ---------- */
function group(){var n=kids().length,g=(SAVE.on||[]).filter(function(i,k,a){return i<n&&a.indexOf(i)==k;}),i;if(!g.length)for(i=0;i<n;i++)g.push(i);return g.sort();}
function duo(){return group().length>1;}
function nextOf(t){var g=group();return g.length?g[(g.indexOf(t)+1)%g.length]:0;}
function syncTurn(){var g=group();turn=g.indexOf(SAVE.turn)>=0?SAVE.turn:g[0]||0;}
if(!SAVE.on&&(SAVE.play===0||SAVE.play===1))SAVE.on=[SAVE.play];delete SAVE.play;
/* What each place in the list was taught, and which sounds it misses */
function places(){var i;SAVE.taught=SAVE.taught||[];SAVE.missed=SAVE.missed||[];for(i=0;i<MAXP;i++){SAVE.taught[i]=SAVE.taught[i]||{};SAVE.missed[i]=SAVE.missed[i]||{};}}
places();syncTurn();
/* Everybody gets the same kinds and number of rounds. One player gets four rounds. */
function each(t){return group().map(function(){return t;});}
function deal(){var n=group().length;SAVE.pair=SAVE.pair=='swap'?'snap':'swap';mi=0;mis=n>2?each('mystery'):n>1?each('mystery').concat(each(SAVE.pair)):lvl==1?['mystery','swap','mystery','snap']:['mystery'].concat(mix(['mystery','swap','snap']));}
function redeal(){var m=mis.length-mi;if(duo()&&m>0)mis=mis.slice(0,mi).concat(each('mystery')).concat(m>2&&group().length==2?each(SAVE.pair):[]);}
function players(cb,first){var a=kids(),n=a.length,c,i,f=[],w=n>2?230:260,x,sel=group(),b,used=false;
 function done(g,t){if(used)return;used=true;SAVE.on=g;if(t!==undefined)SAVE.turn=t;syncTurn();save();hush();sfx('good');uncard();if(cur=='play')showTurn();cb();}
 function tile(x,y,ks,name,k,fn){var b=btn('whop'+(ks.length>1?' both':''),'',c,x,y,name,fn),j;b.style.width=w+'px';for(j=0;j<ks.length;j++)mk('ph','',b).appendChild(ks[j]<0?mk('',svg(100,100,L('M50 22 V78 M22 50 H78','#5b3fa8',12))):face(a[ks[j]]));mk('','',b,'b').appendChild(document.createTextNode(name));key(b,k);return b;}
 function nm(i){return a[i].name||'Player '+(i+1);}
 function order(g){if(g.length<2){done(g);return;}c=card('ask who','<h2>Who goes first?</h2>');var h=[],x0=(1160-g.length*(w+20)+20)/2;for(var j=0;j<g.length;j++)(function(i,j){h.push(tile(x0+j*(w+20),150,[i],nm(i),j+1,function(){done(g,i);}));})(g[j],j);focusOn(h[Math.max(0,g.indexOf(SAVE.turn))],true);again=function(){say(['whofirst']);};again();}
 c=card('ask who'+(n>2?' who3':''),'<h2>Who is playing?</h2>');var cnt=n+(n<MAXP?1:0)+(n==2||!n?1:0),x0=(1160-cnt*(w+20)+20)/2;
 for(i=0;i<n;i++)(function(i){var q=tile(x0+i*(w+20),n>2?116:150,[i],nm(i),i+1,function(){if(n<3){done([i]);return;}var p=sel.indexOf(i);if(p<0)sel.push(i);else if(sel.length>1)sel.splice(p,1);mark();});f.push(q);if(n>2)mk('tick',svg(50,50,C(25,25,23,'#35a24a')+L('M13 26 L22 35 L38 16','#fff',6)),q);})(i);
 function mark(){for(var i=0;i<n;i++)if(sel.indexOf(i)>=0)add(f[i],'in');else rem(f[i],'in');}
 i=n;if(n==2)f.push(tile(x0+2*(w+20),150,[0,1],'Both',++i,function(){order([0,1]);}));
 if(!n){b=tile(x0,150,[],'Just play',++i,function(){done([]);});mk('ph','',b).appendChild(mk('',friend('B')));f.push(b);}
 if(n<MAXP)tile(x0+(cnt-1)*(w+20),n>2?116:150,[-1],'Add a player',i+1,function(){addPlayer(function(){players(cb);},function(){players(cb);});});
 if(n>2){mark();b=btn('big','Play!',c,440,560,'Play',function(){order(sel.sort());});b.style.width='280px';mk('story whoh','Press a face to put it in or out.',c);focusOn(b,true);}
 else focusOn(f[n==2&&sel.length>1?2:n?sel[0]:0],true);
 again=function(){say(['whoplay']);};again();}
/* A new player: pick one of our friends, then type a name. Saved on this device only, never a photo. */
function addPlayer(ok,no){var c=card('ask pals','<h2>Pick a friend to be</h2>'),i,used={},f;for(i=0;i<kids().length;i++)used[kids()[i].pal]=1;again=function(){say(['pickpal']);};
 for(i=0;i<11;i++)(function(k,i){var b=btn('pickc',friend(k)+'<b>'+CAST[k].n+'</b>',c,42+(i%6)*181,120+Math.floor(i/6)*212,CAST[k].n,function(){var p={name:'',av:0,pal:k,photo:''};letters(p,0,function(){if(!p.name)p.name=CAST[k].n;SAVE.kids=cleanKids(SAVE.kids.concat([p]));if(SAVE.on)SAVE.on.push(SAVE.kids.length-1);bookFor(SAVE.kids.length-1);save();ok();});});b.style.width='172px';b.style.height='196px';if(used[k])add(b,'off');else if(!f)f=b;})(ORDER[i],i);
 i=btn('pill','Back',c,480,566,'Back',no);i.style.width='200px';focusOn(f,true);again();}
function dropPlayer(){var c=card('ask','<h2>Remove which player?</h2>'),a=kids(),i,b,x0=(1160-a.length*250+20)/2;
 mk('story','Their stickers go too. Press the same face twice.',c);
 for(i=0;i<a.length;i++)(function(i){var q=btn('whop','',c,x0+i*250,166,'Remove '+(a[i].name||'player'),function(){if(!q.sure){q.sure=1;q.lastChild.innerHTML='Press again';return;}SAVE.kids.splice(i,1);SAVE.stk.splice(i,1);SAVE.taught.splice(i,1);SAVE.missed.splice(i,1);score.splice(i,1);bandOn.splice(i,1);SAVE.on=null;SAVE.turn=0;places();for(var j=0;j<MAXP;j++)bookFor(j);syncTurn();save();home();grown();});q.style.width='230px';mk('ph','',q).appendChild(face(a[i]));mk('','',q,'b').appendChild(document.createTextNode(a[i].name||'Player '+(i+1)));if(!i)focusOn(q,true);})(i);
 b=btn('pill','Back',c,480,600,'Back',function(){grown();});b.style.width='200px';}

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
 mk('story',!n?'No family photos on this TV yet. Press Type the code.':old?'Newer photos are ready. Press Type the code again.':n+' surprises are ready. One hides in the game every few rounds.'+(SAVE.pics.length?'<br>'+SAVE.pics.length+' photo stickers are ready to win.':''),c);
 b=btn('big','Type the code',c,60,520,'Type the code',codepad);b.style.width='360px';if(!n||old)focusOn(b,true);
 if(n){i=btn('big alt','Show me one next',c,450,520,'Show me one next',function(){SAVE.famW=0;save();leave();});i.style.width='400px';if(!old)focusOn(i,true);}
 b=btn('big alt','Back',c,880,520,'Back',function(){uncard();setup();});b.style.width='220px';}
