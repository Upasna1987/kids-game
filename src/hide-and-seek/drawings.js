
/* ---------- Children's own drawings, cut out with their real lines and coloring (drawings.json). ----------
   Three groups: a and l belong to one artist each and stay the same size, j was made together. A player picks a group in their profile (k.art). It stays on this device. */
var ARTS=['a','l'],LEAD={a:'aG',l:'lM'};
(function(){for(var k in DRAWN)STICK3D[k]=DRAWN[k];})();
function isDraw(id){return /^[alj]/.test(id);}
function artOf(i){return kids()[i]&&kids()[i].art||'';}
/* A player with their own group sees that group and the shared one, never the other artist's */
function fits(i,id){var g=artOf(i),c=id.charAt(0);return !g||c==g||c=='j';}
function drawings(i,own){var r=[],k;for(k in STK)if(isDraw(k)&&fits(i,k)&&(!own||k.charAt(0)==artOf(i)))r.push(k);return r;}
/* The drawing this player has least of. Their own come before the shared ones, the lead drawing first. */
function nextDraw(i){var g=artOf(i),o=SAVE.stk[i].own;return mix(drawings(i)).sort(function(p,q){function s(x){return (o[x]||0)*10+(g&&x.charAt(0)!=g?1:0)-(x==LEAD[g]?.5:0);}return s(p)-s(q);})[0];}
/* What to say about a drawing: yours, made together, or just a real drawing */
function drawLine(i,id){var g=artOf(i);return !g?'dr_any':id.charAt(0)==g?'dr_yours':'dr_both';}

/* A drawing taped to the wall. It changes every round, and shows the art of whoever's round it is. */
var wallN=0;
function hang(){var p=$('play'),o=p.querySelector('.wall'),l,e;if(o)p.removeChild(o);l=drawings(me(),!!artOf(me())&&wallN%3<2);l.sort();e=mk('wall','',p);p.insertBefore(e,p.children[1]);sticker(room==8&&wallN%3==2?'jL':l[(wallN*5+room)%l.length],150,e);wallN++;}

/* Whose drawings are these? Picked once in the profile, and easy to change. */
function pickArt(i,back1){var c=card('who','<h2>Which drawings are yours?</h2>'),f=null,b,p=kids()[i];
 function set(g){var was=p.art||'',o;p.art=g;if(g){o=SAVE.stk[i].own;if(was!=g){SAVE.rareW=0;SAVE.rareD=1;}if(!o[LEAD[g]])o[LEAD[g]]=1;}save();hush();if(!g){back1();return;}
  c=card('who','<h2>Your drawings are in the game!</h2>');sticker(LEAD[g],380,c,'yay');sfx('win');for(var j=0;j<4;j++)dash($('over'),200+j*290,240+(j%2)*130,['C','L','T','B'][j],5);b=btn('big','Yay!',c,500,580,'Done',back1);b.style.width='280px';focusOn(b,true);again=function(){say(['dr_in']);};again();}
 ARTS.forEach(function(g,n){var l=[],k,x;for(k in STK)if(k.charAt(0)==g&&isDraw(k))l.push(k);b=btn('artc','',c,60+n*600,120,'Drawings '+(n+1),function(){set(g);});for(x=0;x<l.length;x++)sticker(l[x],128,b);key(b,n+1);if(p.art==g){add(b,'in');f=b;}else if(!f)f=b;});
 b=btn('pill','None of these',c,500,612,'None of these',function(){set('');});b.style.width='280px';key(b,3);focusOn(f,true);again=function(){say(['dr_which']);};again();}

/* A small drawing in the corner of the question pages. It never takes a press and never covers an answer. */
function corner1(o,cls){var e=o.querySelector('.peek'),l;if(e)o.removeChild(e);if(!/^(ask|npg)/.test(cls)||/round|solo/.test(cls)||cur!='play')return;l=drawings(me());e=mk('peek','',o);sticker(deckOf('pk'+me()+artOf(me()),l),112,e);}

/* Now and then, between questions, Dumdum brings in a drawing. Every drawing gets a turn before one comes back. */
var visitIn=2;
function visit(cb){if(--visitIn>0){cb();return;}visitIn=3+rnd(3);var id=deckOf('vis'+me()+artOf(me()),drawings(me())),how=rnd(3),e=mk('visit v'+how,'',$('stage')),d;mk('vd',friend('D'),e);sticker(id,260,e);mk('vn','',e).appendChild(document.createTextNode(STK[id].n));busy=true;sfx('pop');
 setTimeout(function(){add(e,'in');},40);setTimeout(function(){tone(STK[id].t);},700);d=Math.max(3000,say([['dr_dum','dr_dum2','dr_dum3'][rnd(3)],nameLine(id)])+400);
 setTimeout(function(){rem(e,'in');},d-450);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},d+300);after(d,cb);}
