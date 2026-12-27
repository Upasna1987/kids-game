/* ---------- Shapes: name them, find them turned round, build with them, put two together ---------- */
var FORM={sq:{n:'square',c:'#19a7ce',t:'4 sides, all the same'},re:{n:'rectangle',c:'#35a24a',t:'2 long sides and 2 short sides'},tr:{n:'triangle',c:'#f59f00',t:'3 sides and 3 corners'},ci:{n:'circle',c:'#e8412f',t:'round, with no corners'},hc:{n:'half circle',c:'#8b5fe0',t:'1 straight side and 1 curve'},qc:{n:'quarter circle',c:'#f0569a',t:'2 straight sides and 1 curve'}};
/* The outline of a shape inside a box of 100 */
function form(k){return{sq:'M12 12 H88 V88 H12z',re:'M4 28 H96 V72 H4z',tr:'M50 10 L94 88 H6z',ci:'M50 8 A42 42 0 1 1 49.9 8z',hc:'M6 72 A44 44 0 0 1 94 72z',qc:'M14 86 V14 A72 72 0 0 1 86 86z'}[k];}
function shape(k,turn,z,c){return svg(110,110,'<g transform="translate(5 5) rotate('+(turn||0)+' 50 50) translate(50 50) scale('+(z||1)+') translate(-50 -50)">'+P(form(k),c||FORM[k].c,'stroke="#2b2350" stroke-width="4" stroke-linejoin="round"')+'</g>');}
/* Things to build. One piece is missing; hole is where it goes: x, y, size and turn. */
var BUILD=[
{r:'tr',s:'The hiding house needs a roof.',hole:[60,-4,1.4,0],d:R(70,128,130,80,4,'#7cc4f5')+R(120,158,34,50,4,'#6b4a2b')},
{r:'sq',s:'The hiding house needs a wall.',hole:[78,98,1.14,0],d:P('M50 106 L135 20 L220 106z','#e8412f')},
{r:'re',s:'The bus needs its long side.',hole:[58,20,1.6,0],d:R(40,150,200,20,8,'#5b3fa8')+C(90,178,24,'#2b2350')+C(190,178,24,'#2b2350')},
{r:'ci',s:'The bike needs a wheel.',hole:[152,100,1.05,0],d:C(80,152,46,'none','stroke="#2b2350" stroke-width="10"')+L('M80 152 L120 80 H180 L204 152 M120 80 L150 152 H80 M180 80 L176 60 H200','#e8412f',9)},
{r:'hc',s:'The umbrella needs a top.',hole:[45,-18,1.85,0],d:L('M137 114 V186 Q137 204 154 204 Q170 204 170 188','#6b4a2b',9)},
{r:'qc',s:'One slice of pizza is missing.',hole:[136,11,.98,0],d:P('M137 108 L215 108 A78 78 0 1 1 137 30z','#ffc629','stroke="#d9742a" stroke-width="8"')+C(100,80,10,'#d0321f')+C(104,140,10,'#d0321f')+C(166,142,10,'#d0321f')+C(74,112,9,'#d0321f')}];
function buildPic(b,fill){var h=b.hole;return svg(280,210,b.d+'<g transform="translate('+h[0]+' '+h[1]+') scale('+h[2]+') rotate('+h[3]+' 50 50)">'+P(form(b.r),fill?FORM[b.r].c:'#fff','stroke="#2b2350" stroke-width="3" stroke-dasharray="'+(fill?'0':'7 6')+'"')+'</g>');}
/* Two pieces that make a new one */
var JOIN=[{a:'hc',r:'ci',s:'jhc',t:'2 half circles make a',d:function(o){return P('M50 72 A44 44 0 0 1 138 72z','#8b5fe0','transform="translate(0 '+-o+')"')+P('M50 76 A44 44 0 0 0 138 76z','#c9b1ff','transform="translate(0 '+o+')"');}},
{a:'qc',r:'hc',s:'jqc',t:'2 quarter circles make a',d:function(o){return P('M92 116 V40 A76 76 0 0 0 16 116z','#f0569a','transform="translate('+-o+' 0)"')+P('M96 116 V40 A76 76 0 0 1 172 116z','#ffa6cd','transform="translate('+o+' 0)"');}},
{a:'tr',r:'sq',s:'jtr',t:'2 triangles make a',d:function(o){return P('M50 26 V118 H142z','#f59f00','transform="translate('+-o+' '+o/2+')"')+P('M54 22 H146 V114z','#ffd45e','transform="translate('+o+' '+-o/2+')"');}},
{a:'sq',r:'re',s:'jsq',t:'2 squares make a',d:function(o){return R(14,36,76,76,2,'#19a7ce','transform="translate('+-o+' 0)"')+R(94,36,76,76,2,'#8fdcf5','transform="translate('+o+' 0)"');}}];
function joinPic(j,o){return svg(190,140,j.d(o));}
TOPS.shape=4;TOPS.story=3;PRACTICE.shape='Shapes';PRACTICE.story='Number stories';
MATH.shape=function(){var l=Math.min(4,stepOf('shape').l),set=l?['sq','re','tr','ci','hc','qc']:['sq','re','tr','ci'],kind=['name','name','build','join','sides'][l],r,o,x,turn={},q;if(l>2)kind=deckOf('shk'+l,l==3?['join','build','name']:['join','build','sides','name']);
 if(kind=='join'){x=JOIN[+deckOf('join',['0','1','2','3'])];r=x.r;}else if(kind=='build'){x=BUILD[+deckOf('build',['0','1','2','3','4','5'])];r=x.r;}else if(kind=='sides')r=deckOf('sides',['tr','sq','ci']);else r=deckOf('shp'+l,set);
 o=mix([r].concat(mix((kind=='sides'?['tr','sq','ci','hc']:['sq','re','tr','ci','hc','qc']).filter(function(k){return k!==r&&(l||set.indexOf(k)>=0);})).slice(0,3)));o.forEach(function(k){turn[k]=l&&kind!='build'?[0,90,180,20,-25][rnd(5)]:0;});
 q={id:'shape',o:o,r:r,x:{kind:kind},d:function(k){return shape(k,turn[k],l&&kind=='name'?[.8,1,.9][rnd(3)]:1);}};
 if(kind=='join'){q.t='What do they make?';q.h='<div class="bld">'+joinPic(x,16)+'<b>'+x.t+' ... ?</b></div>';q.s=[x.s];q.open=function(){return '<div class="bld">'+joinPic(x,0)+'<b>'+x.t+' '+FORM[r].n+'!</b></div>';};}
 else if(kind=='build'){q.t='Which piece fits?';q.h='<div class="bld">'+buildPic(x)+'<b>'+x.s+'</b></div>';q.s=['b_'+r];q.open=function(){return '<div class="bld">'+buildPic(x,1)+'<b>It is a '+FORM[r].n+'!</b></div>';};}
 else if(kind=='sides'){q.t='Find the shape!';q.h='<p class="story sp">I have '+{tr:'3 corners',sq:'4 sides, all the same',ci:'no corners and no straight sides'}[r]+'.</p>';q.s=['w_'+r];}
 else{q.t='Find the '+FORM[r].n+'!';q.h='<p class="story">It may be turned round.</p>';if(!l)q.h='';q.s=['f_'+r];}
 return q;};
function whyShape(q,v){return{t:'That is a '+FORM[v].n+'. We need a '+FORM[q.r].n+'.',s:['i_'+v,'f_'+q.r],h:'<div class="why">A '+FORM[v].n+' has '+FORM[v].t.replace('round, with no corners','no corners')+'.</div>'};}
/* The lesson: each shape is drawn, its sides are counted, a circle is cut, then one together */
LESSON.shape=function(cb){busy=true;var c=card('ask teach','<h2></h2>'),on=true,l=stepOf('shape').l,p,t,list=l?['hc','qc','tr']:['tr','sq','re','ci'],dots={tr:[[50,10],[94,88],[6,88]],sq:[[12,12],[88,12],[88,88],[12,88]],re:[[4,28],[96,28],[96,72],[4,72]]};
 function end(){on=false;hush();taught('shape',1);uncard();cb();}
 head(c.firstChild,'watch this!');again=function(){};teachBtns(c,'shape',function(){if(on)end();});p=mk('shp','',c);t=mk('shpt','',c);
 function draw(k,n){var i,s=P(form(k),FORM[k].c,'stroke="#2b2350" stroke-width="3" stroke-linejoin="round"');if(dots[k])for(i=0;i<n;i++)s+=C(dots[k][i][0],dots[k][i][1],6,'#fff','stroke="#2b2350" stroke-width="2"');p.innerHTML=svg(110,110,'<g transform="translate(5 5)">'+s+'</g>');}
 function show1(i){if(!on)return;if(i==list.length){together();return;}var k=list[i];t.innerHTML=FORM[k].n;
  if(k=='hc'||k=='qc'){p.innerHTML=shape('ci',0,1,FORM[k].c);after(700,function(){if(!on)return;sfx('pop');p.innerHTML=svg(110,110,G('translate(5 5)',k=='hc'?P('M6 46 A44 44 0 0 1 94 46z',FORM[k].c)+P('M6 58 A44 44 0 0 0 94 58z','#ddd5ef'):P('M54 46 V2 A44 44 0 0 1 98 46z',FORM[k].c)+P('M46 46 V2 A44 44 0 0 0 2 46z M46 54 V98 A44 44 0 0 1 2 54z M54 54 V98 A44 44 0 0 0 98 54z','#ddd5ef')));after(say(['i_'+k])+900,function(){show1(i+1);});});return;}
  draw(k,0);after(say(['i_'+k])+300,function(){var n=0;(function go(){if(!on)return;if(!dots[k]||n==dots[k].length){after(500,function(){show1(i+1);});return;}n++;draw(k,n);pluck(n);after(say(['#'+n])+80,go);})();});}
 function together(){var r=l?'hc':'tr',o=mix(l?['hc','qc','ci']:['tr','sq','ci']),i;p.innerHTML='';t.style.top='230px';t.innerHTML=FORM[r].n;c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');again=function(){say(['f_'+r,'ttog']);};again();
  for(i=0;i<3;i++)(function(k,i){var b=key(btn('opt low'+(k==r?' lit':''),shape(k),c,254+i*226,300,FORM[k].n,function(){if(!on)return;if(k!==r){again();return;}hush();rem(b,'lit');add(b,'yes');sfx('good');on=false;after(say(['good','talone'])+300,end);}),i+1);b.style.width='200px';if(k==r)focusOn(b,true);})(o[i],i);}
 after(say(['tsh'])+200,function(){show1(0);});};

/* ---------- Number stories: friends come to play, or some of them hide ---------- */
function crowd(k,a,b,up,done){var i,s='',n=up?a+b:a;if(n>10)return '<div class="hold1">'+holds(k,a)+'<div class="more1">'+(up?'+ '+b+' come':b+' hide')+'</div></div>';
 for(i=0;i<n;i++)s+='<span class="'+(up&&i>=a?'new1':!up&&i>=a-b?(done?'gone1':'hid1'):'')+'">'+friend(k)+(!up&&i>=a-b&&!done?'<i></i>':'')+'</span>';return '<div class="crowd">'+s+'</div>';}
MATH.story=function(){var l=Math.min(3,stepOf('story').l),up=deckOf('stway',['+','-'])=='+',k=deckOf('holder',ORDER),a=[4+rnd(4),7+rnd(3),12+rnd(8),23+rnd(70)][l],b=1+rnd([3,4,4,4][l]),r,o,n=CAST[k].n;if(up&&l<2&&a+b>10)a=10-b;r=up?a+b:a-b;
 o=mix([r].concat([r+(up?-1:1),up?a-b:a+b,r+(up?1:-1)].filter(function(v,i,q){return v>=0&&v!==r&&q.indexOf(v)==i;})));
 return{id:'story',t:up?'How many are there now?':'How many can you still see?',h:crowd(k,a,b,up)+'<p class="story">'+a+' friends are playing. '+(up?b+' more '+(b>1?'come':'comes')+'.':b+' of them '+(b>1?'hide':'hides')+'.')+'</p>',o:o,r:r,x:{a:a,b:b,up:up},s:['#'+a,'st_play','#'+b,up?'st_come':'st_hide']};};
function whyStory(q,v){var x=q.x,y;if(v==(x.up?x.a-x.b:x.a+x.b)&&v!==q.r)return{t:x.up?'More came, so there are more, not fewer.':'Some hid, so there are fewer, not more.',s:[x.up?'st_add':'st_sub',x.up?'cnton':'cntback'],walk:{path:pathOf(x.a,x.b,x.up)}};y=whyBig(q,v);return y;}
LESSON.story=function(cb){busy=true;var c=card('ask teach','<h2></h2>'),on=true,k=pick(1)[0],box=mk('stb','',c),sum=mk('sum','',c);sum.style.top='330px';
 function end(){on=false;hush();taught('story',1);uncard();cb();}
 head(c.firstChild,'watch this!');again=function(){};teachBtns(c,'story',function(){if(on)end();});
 function tale(a,b,up,then){var i,E1=[],p=pathOf(a,b,up);box.innerHTML='';sum.innerHTML=a;for(i=0;i<a+(up?b:0);i++){var e=mk('actor'+(up&&i>=a?' away':''),friend(k),box);e.style.left=(110+i*125)+'px';E1.push(e);}
  after(say(['#'+a,'st_play'])+200,function(){if(!on)return;sum.innerHTML=a+(up?' + ':' &minus; ')+b;var d=say(['#'+b,up?'st_come':'st_hide']);after(d*.4,function(){for(i=0;i<b;i++)if(up)rem(E1[a+i],'away');else add(E1[a-1-i],'away');});
   after(d+300,function(){after(say([up?'st_add':'st_sub'])+200,function(){var i=0;(function go(){if(!on)return;i++;if(i==p.length){sum.innerHTML+=' = '+p[i-1];after(900,then);return;}pluck(i);after(say(['#'+p[i]])+250,go);})();});});});}
 after(say(['tsh'])+200,function(){tale(5,2,true,function(){tale(6,2,false,function(){if(!on)return;box.innerHTML=crowd(k,4,1,false);sum.innerHTML='';c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');again=function(){say(['#4','st_play','#1','st_hide','ttog']);};again();
  choices(c,3,1,function(){hush();box.innerHTML=crowd(k,4,1,false,1);after(say(['#3','good','talone'])+300,function(){if(on)end();});},function(){},{lit:1,free:1});});});});};
