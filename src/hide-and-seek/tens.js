/* ---------- Tens and ones: pack cupcakes into boxes of ten, build numbers, compare them ---------- */
function cake(x,y,z){return G('translate('+x+' '+y+') scale('+z+')',P('M6 22 H34 L30 40 H10z','#d9742a')+P('M3 23 Q4 10 14 10 Q20 -2 27 9 Q38 10 37 23z','#f59ac4')+C(20,5,4,'#e8412f'));}
/* A closed box shows its ten cupcakes in two rows of five */
function box10(x,y){var i,s=R(x,y,112,62,8,'#b9e3f5','stroke="#2b2350" stroke-width="3"');for(i=0;i<10;i++)s+=cake(x+6+(i%5)*20,y+6+Math.floor(i/5)*27,.5);return s;}
function packed(n,w){var t=Math.floor(n/10),o=n%10,i,s='';for(i=0;i<t;i++)s+=box10(4+(i%3)*120,4+Math.floor(i/3)*68);for(i=0;i<o;i++)s+=cake(Math.min(3,t)*120+20+(i%5)*42,10+Math.floor(i/5)*52,1);return svg(Math.min(3,t)*120+20+Math.min(5,o)*42,Math.max(120,Math.ceil(t/3)*68+8),s);}
/* Swapped digits are the slip to catch: 34 and 43 */
function flip2(n){return n%10*10+Math.floor(n/10);}
TOPS.tens=4;PRACTICE.tens='Tens and ones';
MATH.tens=function(){var l=Math.min(4,stepOf('tens').l),t,o,n,m,kind=l==0?'pack':l==1?deckOf('tk1',['pack','build']):l==2?deckOf('tk2',['more','build','pack']):deckOf('tk3',['more','less','build','digit']),q,op,big1;
 do{t=1+rnd([2,4,6,9,9][l]);o=1+rnd(9);}while(t==o);n=t*10+o;
 if(kind=='pack'||kind=='build'){op=[flip2(n),n+10,n>10?n-10:n+20,n+1,n-1,t+o].filter(function(v,i,a){return v>0&&v<100&&v!==n&&a.indexOf(v)==i;});op=mix([n,op[0]].concat(mix(op.slice(1)).slice(0,2)));
  q={id:'tens',t:kind=='pack'?'How many cupcakes?':'Which number is it?',h:kind=='pack'?'<div class="pk10">'+packed(n)+'</div>':big(t+' tens and '+o+(o==1?' one':' ones')),o:op,r:n,s:kind=='pack'?['tn_pack']:['#'+t,'tn_tens','#'+o,'tn_ones','tn_which'],x:{kind:kind,n:n}};return q;}
 if(kind=='digit'){big1=rnd(2);op=mix([big1?t:o,big1?o:t].concat(mix([1,2,3,4,5,6,7,8,9].filter(function(v){return v!==t&&v!==o;})).slice(0,2)));return{id:'tens',t:big1?'How many tens?':'How many ones?',h:big(n),o:op,r:big1?t:o,s:['#'+n,big1?'tn_howt':'tn_howo'],x:{kind:kind,n:n,tens:big1}};}
 m=flip2(n);if(l>3&&rnd(2)){m=t*10+(o%9)+1;}op=kind=='more'?Math.max(n,m):Math.min(n,m);return{id:'tens',t:kind=='more'?'Which is more?':'Which is less?',h:'<p class="story sp">'+n+' or '+m+'?</p>',o:mix([n,m]),r:op,s:['#'+n,'or','#'+m,kind=='more'?'tn_more':'tn_less'],x:{kind:kind,n:n,m:m}};};
function two(n,cap){return '<span class="tw">'+blocks(n,-1,1)+'<b>'+(cap||n)+'</b></span>';}
function whyTens(q,v){var x=q.x,n=x.n,t=Math.floor(n/10),o=n%10,vt=Math.floor(v/10),vo=v%10,r=q.r,a,b;
 if(x.kind=='more'||x.kind=='less'){a=Math.floor(v/10);b=Math.floor(r/10);if(a==b)return{t:'The tens are the same, so look at the ones.',s:['tn_same'],h:'<div class="tws">'+two(v)+two(r)+'</div>'};
  return{t:v+' has '+a+(a==1?' ten, ':' tens, ')+r+' has '+b+'. Look at the tens first.',s:['#'+v,'tn_has','#'+a,a==1?'tn_ten':'tn_tens','#'+r,'tn_has','#'+b,b==1?'tn_ten':'tn_tens'],h:'<div class="tws">'+two(v)+two(r)+'</div>'};}
 if(x.kind=='digit'){if(v==(x.tens?o:t))return{t:x.tens?'That is the ones. Tens come first.':'That is the tens. Ones come last.',s:[x.tens?'tn_firstt':'tn_lasto'],h:'<div class="tws">'+two(n)+'</div>'};return{t:n+' is '+t+(t==1?' ten':' tens')+' and '+o+(o==1?' one.':' ones.'),s:['#'+t,t==1?'tn_ten':'tn_tens','#'+o,o==1?'tn_one':'tn_ones','make','#'+n],h:'<div class="tws">'+two(n)+'</div>'};}
 if(v==flip2(n))return{t:'In '+v+' the tens and ones swapped.',s:['tn_swap','#'+t,t==1?'tn_ten':'tn_tens','#'+o,o==1?'tn_one':'tn_ones'],h:'<div class="tws">'+two(v)+two(n)+'</div>'};
 if(v==t+o)return{t:'Each box holds ten, not one.',s:['tn_boxten'],h:'<div class="tws">'+two(n)+'</div>'};
 return{t:v+' is '+vt+(vt==1?' ten':' tens')+' and '+vo+'. We need '+t+' and '+o+'.',s:['#'+v,'tn_has','#'+vt,vt==1?'tn_ten':'tn_tens','#'+vo,vo==1?'tn_one':'tn_ones','tn_count'],h:'<div class="tws">'+two(v)+two(n)+'</div>'};}
/* Twenty three loose cupcakes: ten jump in a box, ten more jump in a box, three stay out */
LESSON.tens=function(cb){busy=true;var c=card('ask teach','<h2></h2>'),on=true,E1=[],i,n=23,cap=mk('shpt','',c),bx=[],sum;cap.style.top='470px';
 function end(){on=false;hush();taught('tens',1);uncard();cb();}
 head(c.firstChild,'watch this!');again=function(){};teachBtns(c,'tens',function(){if(on)end();});
 for(i=0;i<2;i++){bx[i]=mk('bx10','',c);bx[i].style.left=(110+i*350)+'px';}
 for(i=0;i<n;i++)E1.push(mk('gmv',svg(60,60,cake(5,8,1.2)),c));
 function put(e,x,y){e.style.webkitTransform=e.style.transform='translate('+x+'px,'+y+'px)';}
 for(i=0;i<n;i++)put(E1[i],70+(i%12)*84,110+Math.floor(i/12)*74);
 function pack(b,then){var j;for(j=0;j<10;j++)(function(j){after(j*190,function(){put(E1[b*10+j],122+b*350+(j%5)*60,286+Math.floor(j/5)*70);pluck(j);});})(j);after(2100,function(){add(bx[b],'full');after(say(b?['tn_two']:['tn_one10'])+250,then);});}
 after(say(['tsh','tn_many'])+200,function(){if(!on)return;pack(0,function(){if(!on)return;pack(1,function(){if(!on)return;for(i=20;i<n;i++)put(E1[i],830+(i-20)*70,330);cap.innerHTML='2 tens and 3 ones';after(say(['#2','tn_tens','and','#3','tn_ones','make','#23'])+300,function(){cap.innerHTML='2 tens and 3 ones = 23';after(say(['tn_place'])+500,function(){if(!on)return;
  for(i=0;i<n;i++)E1[i].style.display='none';bx[0].style.display=bx[1].style.display='none';cap.innerHTML='';sum=mk('blk',packed(14),c);sum.style.top='130px';c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');again=function(){say(['#1','tn_ten','and','#4','tn_ones','ttog']);};again();
  choices(c,14,10,function(){hush();cap.style.top='420px';cap.innerHTML='1 ten and 4 ones = 14';after(say(['#14','good','talone'])+300,function(){if(on)end();});},function(){},{lit:1,free:1});});});});});});};
