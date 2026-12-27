/* ---------- Magic potions: a second way to win a clue. Arrows, numbers or pointer, and no timer. ---------- */
function pot(c){return svg(360,300,E(180,284,130,12,'#1b1440','opacity=".18"')+P('M40 96 Q10 262 110 280 H250 Q350 262 320 96z','#4a3d78')+P('M62 130 Q52 230 110 258 Q84 200 92 132z','#6c5da3')+E(180,96,150,34,'#6c5da3')+E(180,98,130,24,c)+C(120,96,9,'#fff','opacity=".7"')+C(230,102,13,'#fff','opacity=".6"')+C(180,90,7,'#fff','opacity=".7"')+L('M34 130 Q6 150 30 178 M326 130 Q354 150 330 178','#4a3d78',12)+star(180,196,34,'#ffc629'));}
var BREW=['#5fd4a0','#f59ac4','#7cc4f5'],DROP=svg(60,60,P('M30 4 Q54 34 48 44 Q40 58 30 58 Q20 58 12 44 Q6 34 30 4z','#f0569a')+E(22,38,4,8,'#ffc1dc'));
/* What pops out when the potion works. Each has its own spoken line. */
var SILLY={
sprink:function(){var i,h='',c=['#f0569a','#19c3c9','#ffc629','#8b7bd8','#35a24a'];for(i=0;i<26;i++)h+='<g transform="translate('+(14+(i*67)%330)+' '+(10+(i*41)%190)+') rotate('+i*47+')">'+R(-10,-4,20,8,4,c[i%5])+'</g>';return h;},
jelly:function(){return P('M70 200 Q60 40 110 40 Q130 10 180 14 Q230 10 250 40 Q300 40 290 200z','#ff7fae')+P('M96 180 Q88 70 122 62 Q112 120 122 180z','#ffb8d2')+E(150,120,9,12,INK)+E(210,120,9,12,INK)+L('M160 146 Q180 164 200 146',INK,5)+E(180,202,130,10,'#fff');},
frogs:function(){function f(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+E(0,0,44,34,'#5cbf5a')+C(-22,-30,15,'#5cbf5a')+C(22,-30,15,'#5cbf5a')+C(-22,-31,8,'#fff')+C(22,-31,8,'#fff')+C(-21,-30,4,INK)+C(23,-30,4,INK)+L('M-20 4 Q0 20 20 4',INK,4)+E(-34,28,16,8,'#479e46')+E(34,28,16,8,'#479e46')+'</g>';}return f(180,70,1.2)+f(80,150,1)+f(282,150,1);},
rainb:function(){var i,h='',c=['#e8412f','#f59f00','#ffd84a','#35a24a','#4db8e8','#8b7bd8'];for(i=0;i<6;i++)h+=L('M'+(40+i*16)+' 190 A'+(140-i*16)+' '+(140-i*16)+' 0 0 1 '+(320-i*16)+' 190',c[i],16);return h+E(70,190,56,22,'#fff')+E(290,190,56,22,'#fff');},
hiccup:function(){var i,h='';for(i=0;i<9;i++)h+=C(50+(i*83)%270,30+(i*59)%165,16+(i*7)%22,['#bfe9ff','#ffd3e5','#e0d6fb'][i%3],'stroke="#fff" stroke-width="5"')+C(44+(i*83)%270,24+(i*59)%165,5,'#fff');return h;}};
var TWIN={oo:'oo2',oo2:'oo',th:'th2',th2:'th',cc:'kk',kk:'cc',ck:'ke',ke:'ck'};
/* The words for one phonics potion: three that fit and some that do not */
function brew(g,k){var S=WORDS[g],ch=k.replace(/\d/,''),yes=[],no=[],b=[],i,j,w,t=0,tw=(g=='Sp'||lvl>1)&&S[TWIN[k]]?TWIN[k]:0,need=lvl==1?2:3;
 function fits(w){return w.length<=8;}
 for(i=0;i<S[k].length;i++)if(fits(S[k][i][0]))b.push(S[k][i][0]);
 while(yes.length<3&&t++<40){w=deckOf('po'+g+k,b);if(yes.indexOf(w)<0)yes.push(w);}
 function put(g2,j,list){list=mix(list);for(var i=0;i<list.length;i++){w=list[i][0];if(fits(w)&&no.length<need&&!no.some(function(x){return x.w===w;})&&yes.indexOf(w)<0&&(j===tw||g=='Sp'||w.indexOf(ch)<0)){no.push({w:w,g:g2,k:j});return;}}}
 for(t=0;t<30&&no.length<need;t++){if(tw)put(g,tw,S[tw]);else{b=mix(keys(S));for(j=0;j<b.length&&no.length<need;j++)if(b[j]!==k&&(g=='Sp'?b[j]!='fl':!alike(ch,b[j].replace(/\d/,''))))put(g,b[j],S[b[j]]);}}
 return mix(yes.map(function(w){return{w:w,g:g,k:k,ok:1};}).concat(no));}
/* Spelling jars hide the letters that matter, so the rule decides, not the look of the word */
function jarText(x,g,k,open){var w=x.w,a=0,n=0;if(g!='Sp'||k=='fl')return w;if(k=='cc'||k=='kk')n=1;else{n=x.k=='ck'?2:1;a=w.length-n;}
 return w.slice(0,a)+'<u>'+(open?w.substr(a,n):'&nbsp;&nbsp;&nbsp;&nbsp;')+'</u>'+w.slice(a+n);}
var RULE={fl:'Which words double the last letter?',cc:'Which words need <b>c</b>?',kk:'Which words need <b>k</b>?',ck:'Which words need <b>ck</b>?',ke:'Which words end in just <b>k</b>?'};
var PIN={oo:'moon',oo2:'book',th:'thumb',th2:'mother',ow:'window',Dpow:'cow'};
/* The pot bubbles over, something silly pops out, then the clue opens */
function brewed(c,p,won,op,cb,words){var k=deckOf('silly',keys(SILLY)),s,r=[];add(p,'sq');s=mk('silly',svg(360,210,SILLY[k]()),c);dash(c,250,250,'C',7);sfx('win');if(won&&!op.free)gems(1);save();
 r=(words||[]).concat(['z_'+k]);after(500,function(){after(Math.max(1700,say(r)+350),function(){uncard();cb();});});}
/* Why this word does not go in the pot */
function whyJar(x,g,k){var a,b;if(g=='Sp')return k=='fl'?{t:x.w+' does not double its last letter.',s:['e_nodub']}:{t:WHY['Sp'+x.k],s:['e_other','y_Sp'+x.k]};a=likeKey(x.g,x.k);b=likeKey(g,k);
 return{t:x.w+' has '+x.k.replace(/\d/,'')+' like in '+LIKE[a]+'. We need '+k.replace(/\d/,'')+' like in '+LIKE[b]+'.',s:['whas','k_'+a,'weneed','k_'+b]};}
function spell(g,k,cb,op){op=op||{};
 if(!op.on&&!taught('pot'+(g=='Sp'?'S':''))){var ks=keys(WORDS[g]);spell(g,ks[(ks.indexOf(k)+1)%ks.length],function(){taught('pot'+(g=='Sp'?'S':''),1);after(say(['talone'])+100,function(){spell(g,k,cb,{on:1});});},{on:1,lit:1,free:1});return;}
 busy=true;var J=brew(g,k),c=card('ask pn','<h2></h2>'),y=WHY[g+k]?g+k:k,n=J.length,got1=0,miss=0,over=false,bs=[],i,p,cnt,why,M=missed(),col=BREW[rnd(3)],ch=k.replace(/\d/,'');
 head(c.firstChild,op.lit?'do it with me!':'mix the potion!');
 mk('need',g=='Sp'?RULE[k]:'Put in 3 words with <b>'+ch+'</b>'+(PIN[g+k]||PIN[k]?' like in <b>'+(PIN[g+k]||PIN[k])+'</b>':''),c);
 p=mk('pot',pot(col),c);cnt=mk('cnt3','',c);why=mk('pwhy','',c);
 again=function(){say([g=='Sp'?'potrule':'potfind','y_'+y].concat(op.lit?['ttog']:[]));};focusOn(btn('hear',EAR,c,1048,14,'Hear it again',function(){again();}),true);
 function count(){var i,h='';for(i=0;i<3;i++)h+='<i class="'+(i<got1?'f':'')+'">'+DROP+'</i>';cnt.innerHTML=h;}
 function glow(){for(var i=0;i<n;i++)if(J[i].ok&&!has(bs[i],'yes')){add(bs[i],'lit');focusOn(bs[i],true);return;}}
 for(i=0;i<n;i++)(function(x,i){var b=btn('opt jar',jarText(x,g,k),c,476+(i%2)*330,196+Math.floor(i/2)*152,x.w,function(){
   if(over||has(b,'yes')||has(b,'off'))return;
   if(op.lit&&!has(b,'lit')){add(b,'wob');setTimeout(function(){rem(b,'wob');},400);return;}
   b.firstChild.innerHTML=jarText(x,g,k,1);why.innerHTML='';
   if(x.ok){rem(b,'lit');add(b,'yes');got1++;count();pluck(got1*2);dash(c,250,190,'N',2);
    if(got1==3){over=true;if(!miss&&!op.free){if(M[g+':'+k])M[g+':'+k]--;if(!M[g+':'+k])delete M[g+':'+k];}
     var d=say(['p'+g+x.w].concat(['y_'+y]));mk('why','',why).appendChild(document.createTextNode(WHY[y]));after(Math.max(900,d+150),function(){brewed(c,p,!miss,op,cb);});}
    else{say(['p'+g+x.w]);if(op.lit)glow();}return;}
   /* A wrong word: the pot turns gray and says why. After two, the right ones are shown and a new potion starts. */
   miss++;add(b,'off');sfx('bad');p.innerHTML=pot('#8d8478');add(p,'wob');M[g+':'+k]=Math.min(4,(M[g+':'+k]||0)+1);save();var z=whyJar(x,g,k);mk('why','',why).appendChild(document.createTextNode(z.t));over=true;
   var d1=say(z.s.concat(miss>1?['tsee']:[]));if(miss>1)for(var j=0;j<n;j++)if(J[j].ok){add(bs[j],'lit');bs[j].firstChild.innerHTML=jarText(J[j],g,k,1);}
   after(miss>1?Math.max(3000,d1+900):Math.max(1300,d1),function(){if(miss>1){uncard();spell(g,k,cb,{on:1,free:1,lit:op.free?1:0});return;}over=false;rem(p,'wob');p.innerHTML=pot(col);});});
  b.innerHTML='<span>'+b.innerHTML+'</span>';b.style.width='306px';key(b,i+1);bs.push(b);})(J[i],i);
 count();again();if(op.lit)glow();}
/* Number potions: add drops, take drops out or double them, then stir */
function drops(kind,cb,op){op=op||{};if(!op.on&&!taught('drop'+kind)){drops(kind,function(){taught('drop'+kind,1);after(say(['talone'])+100,function(){drops(kind,cb,{on:1});});},{on:1,lit:1,free:1});return;}
 busy=true;var T=easy()?10:[10,12,20][lvl-1],need,s,n,miss=0,over=false,c,p,tray,q,b1,b2,b3,col=BREW[rnd(3)];
 if(kind=='take'){need=3+rnd(T-6);s=need+2+rnd(Math.min(5,T-need-1));}else if(kind=='more'){s=3+rnd(easy()?3:[3,4,6][lvl-1]);need=s*2;}else{need=T==12?9+rnd(4):T;s=need-2-rnd(Math.min(6,need-3));}n=s;
 c=card('ask pn','<h2></h2>');head(c.firstChild,op.lit?'do it with me!':'mix the potion!');
 mk('need',kind=='more'?'Double it! Make <b>'+s+' + '+s+'</b> drops':'Make <b>'+need+'</b> drops',c);p=mk('pot up',pot(col),c);q=mk('cnt2','',c);tray=mk('dr','',c);
 again=function(){say([kind=='take'?'potless':kind=='more'?'potdub':'potmore'].concat(op.lit?['ttog']:[]));};focusOn(btn('hear',EAR,c,1048,14,'Hear it again',function(){again();}),true);
 function show(){var h=(kind=='more'?Math.max(n,s*2):Math.max(need,n,10));tray.innerHTML=frame(n,h);q.innerHTML=over?s+(need<s?' &minus; ':' + ')+Math.abs(need-s)+' = '+need:n==s?String(s):s+(n>s?' + ':' &minus; ')+Math.abs(n-s);}
 function glow(){if(!op.lit&&miss<2)return;var b=n<need?b1:n>need?b2:b3,a=[b1,b2,b3],i;for(i=0;i<3;i++)rem(a[i],'lit');if(!over){add(b,'lit');focusOn(b,true);}}
 function put(d){if(over||n+d<0||n+d>20)return;n+=d;pluck(n%10);show();if(d>0)dash(c,250,190,'N',1);glow();}
 b1=btn('big pk',DROP+'<span>Add one</span>',c,60,548,'Add one drop',function(){put(1);});b1.style.width='320px';key(b1,1);b2=btn('big alt','Take one out',c,410,548,'Take one drop out',function(){put(-1);});b2.style.width='340px';key(b2,2);
 b3=btn('big','Stir!',c,780,548,'Stir',function(){if(over)return;if(n==need){over=true;show();rem(b3,'lit');brewed(c,p,!miss,op,cb,['#'+need]);}else{miss++;over=true;p.innerHTML=pot('#8d8478');add(p,'wob');sfx('bad');after(Math.max(1200,say([n<need?'potlow':'pothigh'])),function(){over=false;rem(p,'wob');p.innerHTML=pot(col);glow();});}});b3.style.width='260px';key(b3,3);
 show();again();if(op.lit)glow();}
/* Ways to win a clue take turns. Half of them are phonics, and no two in a row are the same kind. */
function winClue(cb){var W=['Di','Lb','Sp','Vt','Sb','Dp'].filter(function(k){return !SAVE.off[k];}),N=['ten','take','more'].filter(function(k){return !SAVE.off[k];}),t=SAVE.way=((SAVE.way||0)+1)%6,g,k;
 if(t%4==1&&W.length){g=deckOf('potg',W);k=deckOf('potk'+g,keys(WORDS[g]));spell(g,k,cb);}
 else if(t==2||t==0)learn(cb);
 else if(t==4&&N.length)drops(deckOf('potn',N),cb);
 else ask(topicQ(W.length?W:ROOMQ[room]),cb);}
