/* ---------- Why was that pick wrong? The answer is about the thing the child picked, said out loud and shown. ---------- */
/* One easy word for each sound. The k_ clips say the letters and this word. */
var LIKE={bl:'black',cl:'clock',fl:'flag',gl:'glue',pl:'plate',sl:'sleep',sc:'scarf',sm:'smile',sn:'snake',sp:'spoon',st:'star',sw:'swim',ch:'chair',sh:'ship',ph:'phone',th:'thumb',th2:'mother',wh:'whale',ck:'duck',qu:'queen',ai:'rain',oa:'boat',ea:'leaf',ee:'tree',ay:'play',ie:'pie',ue:'blue',ui:'fruit',ew:'chew',oo:'moon',oo2:'book',ow:'window',au:'sauce',aw:'paw',oi:'coin',oy:'toy',ou:'house',Dpow:'cow'};
function likeKey(g,k){return LIKE[g+k]?g+k:k;}
/* Too big, too small, one short or one too many */
function gapOf(v,r){return v==r-1?['one short','o_short']:v==r+1?['one too many','o_over']:v<r?['too small','o_low']:['too big','o_high'];}
/* A misspelled word: which rule did it break? */
function misspelt(k,w,v){if(k=='fl')return v.length<w.length?['One letter is not enough at the end.','e_one']:['Double letters go at the end, not the start.','e_start'];
 if(/^ck/.test(v))return['We never start a word with ck.','e_ckst'];if(k=='cc')return['k goes before e or i. This one needs c.','e_k'];if(k=='kk')return['Before e or i, c can say sss. This one needs k.','e_c'];
 if(/c$/.test(v))return['This word does not end with just c.','e_cend'];return k=='ck'?['Short vowel here, so k needs c too.','e_kshort']:['ck only comes right after a short vowel.','e_ckend'];}
/* Text, voice, and either a picture or a walk along the number line, for a question from ask() */
function whyNot(q,v){var x=q.x||{},g,G1,k,t;
 if(q.snd){g=q.mk.slice(0,2);if(g=='Sp')return misspeltOut(q,v);k=likeKey(g,q.snd);
  /* The letters picked may have more than one sound: use the one from this group */
  t=likeKey(g,String(v));return{t:v+' is for '+LIKE[t]+'. This word needs '+q.r+'.',s:['upick','k_'+t,'uneed','k_'+k]};}
 G1=gapOf(v,q.r);
 if(q.id=='add')return{t:v+' is '+G1[0]+'. Keep '+Math.max(x.a,x.b)+', count on '+Math.min(x.a,x.b)+'.',s:[G1[1],'keep','cnton'],walk:[Math.max(x.a,x.b),q.r,1]};
 if(q.id=='take')return{t:v+' is '+G1[0]+'. Keep '+x.a+', count back '+x.b+'.',s:[G1[1],'keep','cntback'],walk:[x.a,q.r,-1]};
 if(q.id=='ten')return{t:x.a+' + '+v+' = '+(x.a+v)+'. We need '+x.T+'.',s:['#'+x.a,'and','#'+v,'make','#'+(x.a+v),'need'+x.T],h:q.help};
 if(q.id=='shape')return whyShape(q,v);if(q.id=='story')return whyStory(q,v);if(q.id=='tens')return whyTens(q,v);
 if(q.id=='big')return whyBig(q,v);
 if(q.id=='bond')return{t:x.a+' and '+v+' make '+(x.a+v)+'. We need '+x.T+'.',s:['#'+x.a,'and','#'+v,'make','#'+(x.a+v),'need','#'+x.T]};
 if(q.id=='ord')return{t:'Count from the flag: this friend is '+NTH[q.r]+', not '+NTH[v]+'.',s:['ow4','or'+q.r],h:'<div class="line2">'+NTH.slice(1,x.n+1).map(function(s,i){return'<span class="'+(i==q.r-1?'me':'')+'">'+s+'</span>';}).join('')+'</div>'};
 if(q.id=='back'||q.id=='skip')return{t:v+' is '+G1[0]+'. '+(x.p===undefined?'Look at the jump.':'Jump '+Math.abs(x.d)+(x.d<0?' back':'')+' from '+x.p+'.'),s:[G1[1],x.d<0?(x.d==-1?'tback':'tbacks'):'tcjump'],walk:[x.p,q.r,x.d]};
 if(q.id=='dub')return{t:v+' is '+G1[0]+'. '+x.a+' and '+x.a+' make '+q.r+'.',s:[G1[1],'#'+x.a,'and','#'+x.a,'make','#'+q.r],h:q.help};
 if(q.id=='btw')return v<=x.a?{t:v+' is not bigger than '+x.a+'.',s:['#'+v,'nobig','#'+x.a],h:q.help}:{t:v+' is not smaller than '+(x.a+2)+'.',s:['#'+v,'nosmall','#'+(x.a+2)],h:q.help};
 if(q.id=='parity')return x.odd?{t:'Everybody in '+v+' has a partner, so it is even.',s:['#'+v,'iseven'],h:pairs(v)}:{t:v+' has one left over, so it is odd.',s:['#'+v,'isodd'],h:pairs(v)};
 if(q.id=='pat')return{t:'The pattern starts again after '+x.n+'.',s:['patwhy'],h:q.help};
 return{t:'Not that one. Look here.',s:['tno'],h:q.help};}
function misspeltOut(q,v){var m=misspelt(q.snd,q.r,String(v));return{t:m[0],s:[m[1]]};}
/* Counters standing in twos, so a left over one is easy to see */
function pairs(n){var i,s='';for(i=0;i<n;i++)s+=C(24+Math.floor(i/2)*46,i%2?74:26,17,i==n-1&&n%2?'#e8412f':'#19a7ce');return '<div class="prs" style="width:'+(Math.ceil(n/2)*46+4)+'px">'+svg(Math.ceil(n/2)*46+4,100,s)+'</div>';}
/* A friend walks the number line from one number to another. Every landing is said out loud. Returns how long it takes. */
function walkLine(p,w,fr){var a=w[0],b=w[1],k=Math.abs(w[2]),s=a<b?1:-1,o=numline(p,Math.max(0,Math.min(a,b)-1),Math.max(a,b)+1,58,fr,1),i,n=Math.abs(b-a),t=k>1?260:760;o.start(a);
 for(i=1;i<=n;i++)(function(i){after(i*t,function(){var v=a+s*i;pluck(i);o.go(v,i%k==0);if(i%k==0)say(['#'+v]);});})(i);return n*t+800;}
/* Why this friend can not be the one hiding: the first open clue it does not fit */
function whyFriend(st,k){var i,c,n=CAST[k].n,t;for(i=0;i<st.open;i++){c=st.cl[i];if(c.ok(k))continue;t=c.v;
  if(t=='kit')return{i:i,t:n+' is not a kitty.',s:['not'+k,'x_nokit']};if(t=='nokit')return{i:i,t:n+' is a kitty.',s:['not'+k,'x_kit']};
  if(/^len/.test(t))return{i:i,t:n+' has '+n.length+' letters, not '+t.charAt(3)+'.',s:['not'+k,'x_len'+n.length]};
  if(t=='dbl')return{i:i,t:n+' has no double letters.',s:['not'+k,'x_nodbl']};if(t=='nodbl')return{i:i,t:n+' has double letters.',s:['not'+k,'x_dbl']};
  if(/^tr/.test(t))return{i:i,t:'Not '+n+'. That trail is different.',s:['not'+k,'x_tr']};if(/^st/.test(t))return{i:i,t:n+' starts with a different sound.',s:['not'+k,'x_st']};if(/^rh/.test(t))return{i:i,t:n+' does not rhyme with '+RH[st.k]+'.',s:['not'+k,'x_rh']};
  return{i:i,t:'Not '+n+'. Look at the picture again.',s:['not'+k,'x_pic']};}
 return{i:-1,t:st.open<3?'Not '+n+'. Open another clue to be sure.':'Not '+n+'. Look at the clues again.',s:['not'+k,st.open<3?'x_more':'x_pic']};}
/* Why this friend does not belong in the catching game */
function whyCatch(r,k){var n=CAST[k].n;return r=='kit'?{t:n+' is not a kitty!',s:['x_nokit']}:r=='nokit'?{t:n+' is a kitty!',s:['x_kit']}:r=='dbl'?{t:n+' has no double letters!',s:['x_nodbl']}:{t:n+' has '+n.length+' letters!',s:['x_len'+n.length]};}
