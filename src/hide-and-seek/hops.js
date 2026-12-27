/* ---------- Bigger numbers: hopping and counting back up to 100, then adding and taking away from a big number ---------- */
/* Each child climbs these one at a time. Each entry: hop size, then how to pick a start. */
function tens(a,b){return function(){return 10*(a+rnd(b-a+1));};}
function off(f){return function(){return f()+1+rnd(9);};}
var HOPS=[[[2],[10]],[[5],[10],[-10]],[[10,off(tens(1,4)),1],[-2],[-5]],[[5,function(){return 5*(7+rnd(9));},1],[2,function(){return 2*(20+rnd(24));},1],[-10,off(tens(5,9)),1],[3]],
 [[-5,function(){return 5*(9+rnd(12));},1],[-2,function(){return 2*(20+rnd(31));},1],[2,function(){return 41+2*rnd(24);},1],[10,off(tens(1,4)),1],[-10,off(tens(5,9)),1]]];
/* The first time, the size follows the room. After that it follows the child. */
function sizeOf(t){var s=stepOf(t);if(!s.on){s.on=1;s.l=lvl-1;save();}return sizeNow(t);}
function stones(cb){var l=sizeOf('hop'),h=HOPS[l][+deckOf('hop'+l,HOPS[l].map(function(x,i){return String(i);}))],k=h[0];
 function go(){hopOver(k,cb,h[1]);}
 if(h[2]&&!taught('hopbig'+k))bigHop(k,h[1](),go);else if(h[2]||taught('hop'+k))go();else lesson(k,go);}
function hopped(slips){if(!slips){grew('hop',true,4);grew('hop',true,4);}else if(slips>1)grew('hop',false,4);}
/* Where the rocket starts and where it blasts off */
function flight(){var l=sizeOf('down'),t=[10,12+rnd(6),20,10*(3+rnd(2))+2+rnd(5),10*(5+rnd(5))+2+rnd(6)][l];return[t,l<3?0:Math.floor(t/10)*10-10+(t%10>4?4:0)];}
/* Tens as tall sticks, ones as small cubes */
function blocks(n,hot,tight){var i,s='',t=Math.floor(n/10),o=n%10,j;for(i=0;i<t;i++){s+=R(10+i*34,10,26,170,6,i==hot?'#e8412f':'#19a7ce');for(j=1;j<10;j++)s+=L('M'+(10+i*34)+' '+(10+j*17)+' h26','#fff',2);}
 for(i=0;i<o;i++)s+=R(30+t*34+Math.floor(i/5)*34,154-(i%5)*34,26,26,6,'#f59f00');return svg(tight?40+t*34+Math.ceil(o/5)*34:440,190,s);}
/* The same hop with bigger numbers: two shown, one together */
function bigHop(k,z,cb){busy=true;var ab=Math.abs(k),s=k<0?-1:1,fr=pick(1)[0],at=z,on=true,c=card('ask teach','<h2></h2>'),o,b,num,hops=3;
 if(ab==1)at=z=42;head(c.firstChild,'the same hop, bigger numbers!');again=function(){};teachBtns(c,'hopbig'+k,end);
 function end(){if(!on)return;on=false;hush();taught('hopbig'+k,1);cb();}
 if(ab==10){b=mk('blk',blocks(at),c);num=mk('blkn',String(at),c);}else{o=numline(c,Math.min(z,z+k*hops)-1,Math.max(z,z+k*hops)+1,250,fr);o.start(z);}
 function hop(then){var from=at;at+=k;
  if(ab==10){var t=Math.floor(Math.max(at,from)/10)-1;if(k<0)b.innerHTML=blocks(from,t);after(k<0?700:0,function(){b.innerHTML=blocks(at,k>0?t:-1);num.innerHTML=String(at);pluck(k>0?6:2);after(say([k>0?'tenmore':'tenless','#'+at])+500,function(){if(on)then();});});}
  else o.jump(from,at,function(){if(on)then();},ab==1?['#'+at]:null);}
 after(say(['tsh',ab==1?'downbig':'samehop','#'+z])+300,function(){if(!on)return;hop(function(){hop(function(){after(ab==10?say(['onesame'])+200:0,function(){if(!on)return;c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');again=function(){say(['youon','#'+at,'ttog']);};again();
  choices(c,at+k,ab,function(){hush();after(200,function(){hop(function(){after(say(['talone'])+200,end);});});},function(){},{lit:1,free:1});});});});});}

/* Keep the big number in your head, then count on or count back. Bigger amounts hop a ten first. */
function holds(k,n){return svg(170,200,R(28,4,114,66,16,'#ffd21f','stroke="#2b2350" stroke-width="5"')+L('M50 70 L62 96 M120 70 L108 96','#2b2350',6)+txt(85,56,n,54)+G('translate(20 78)',CAST[k].d()));}
function bigNum(l){return[5+rnd(5),11+rnd(8),21+rnd(27),51+rnd(45),21+rnd(65)][l];}
function pathOf(a,b,up){var p=[a],t=Math.floor(b/10),i,s=up?1:-1;for(i=0;i<t;i++)p.push(a+=10*s);for(i=0;i<b%10;i++)p.push(a+=s);return p;}
MATH.big=function(){var l=Math.min(4,stepOf('big').l),up=deckOf('bigway',['+','-'])=='+',a=bigNum(l),b=l==4?10+1+rnd(3):1+rnd(l?4:3),r,flip,g,o,x;if(up&&a+b>100)a=100-b;r=up?a+b:a-b;flip=up&&l>0&&rnd(2);
 x=l==4?[r+10,r-10,r+(up?-1:1)]:[r+(up?-1:1),r+(up?1:-1),r+2];o=mix([r].concat(x.filter(function(v){return v>=0&&v!==r;})));
 return{id:'big',lk:l==4?'big10':'big',t:'Keep the big number!',h:'<div class="hold1">'+holds(deckOf('holder',ORDER),a)+big((flip?b+' + '+a:a+(up?' + ':' &minus; ')+b)+' = ?')+'</div>',o:o,r:r,x:{a:a,b:b,up:up},s:['#'+a,'keep2',up?'cnton':'cntback']};};
TOPS.big=4;PRACTICE.big='Count on and back';
function walkMs(w){if(w.path)return w.path.length*850+800;return Math.abs(w[1]-w[0])*(Math.abs(w[2])>1?260:760)+800;}
function walkPath(p,w,fr){var a=w.path,lo=Math.min.apply(null,a),hi=Math.max.apply(null,a),o=numline(p,Math.max(0,lo-1),hi+1,58,fr,1),i;o.start(a[0]);for(i=1;i<a.length;i++)(function(i){after(i*850,function(){pluck(i);o.go(a[i],true);say(['#'+a[i]]);});})(i);}
function whyBig(q,v){var x=q.x,s=x.up?-1:1,G1=gapOf(v,q.r),w={path:pathOf(x.a,x.b,x.up)};
 if(v==q.r+s)return{t:'Do not count '+x.a+'. The first count is '+(x.a-s)+'.',s:['notstart'],walk:w};
 if(x.b>10&&Math.abs(v-q.r)==10)return{t:v+' is one ten away. Hop ten just once.',s:['oneten'],walk:w};
 return{t:v+' is '+G1[0]+'. Keep '+x.a+', count '+(x.up?'on ':'back ')+x.b+'.',s:[G1[1],'keep',x.up?'cnton':'cntback'],walk:w};}
LESSON.big=function(cb){busy=true;var l=Math.min(4,stepOf('big').l),ten=l==4,id=ten?'big10':'big',a=[6,14,27,47,27][l],b=ten?12:3,fr=pick(1)[0],on=true,c=card('ask teach','<h2></h2>'),o,sum,again1=function(){};
 head(c.firstChild,'watch this!');again=again1;teachBtns(c,id,function(){if(on)end();});function end(){on=false;hush();taught(id,1);uncard();cb();}
 mk('sign',holds(fr,a),c);sum=mk('sum','',c);var box=mk('lbox','',c);
 function run1(b,up,then){var p=pathOf(a,b,up),i=0;sum.innerHTML=a+(up?' + ':' &minus; ')+b;box.innerHTML='';o=numline(box,Math.min(a,p[p.length-1])-1,Math.max(a,p[p.length-1])+1,110,fr,1);o.start(a);
  after(say(['#'+a,'keep2'].concat(ten?['tenfirst']:[up?'cnton':'cntback']))+200,function go(){if(!on)return;i++;if(i>=p.length){sum.innerHTML+=' = '+p[i-1];after(700,then);return;}o.go(p[i],true);pluck(i);after(Math.max(700,say(['#'+p[i]]))+150,go);});}
 after(say(['tsh'])+200,function(){run1(b,true,function(){run1(ten?11:3,false,function(){if(!on)return;var b2=ten?11:2;c.firstChild.innerHTML='';head(c.firstChild,'do it with me!');sum.innerHTML=a+' + '+b2;box.innerHTML='';
  again=function(){say(['#'+a,'keep2',ten?'tenfirst':'cnton','ttog']);};again();choices(c,a+b2,1,function(){hush();run1(b2,true,function(){after(say(['talone'])+200,function(){if(on)end();});});},function(){},{lit:1,free:1});});});});};
