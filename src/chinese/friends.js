/* Copied from ../hide-and-seek/art.js, so each game can change on its own. All original. */
/* ---------- Drawing helpers. All art is original and drawn in code. ---------- */
function R(x,y,w,h,r,f,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" '+(e||'')+'/>';}
function C(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||'')+'/>';}
function E(x,y,a,b,f,e){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(e||'')+'/>';}
function P(d,f,e){return '<path d="'+d+'" fill="'+f+'" '+(e||'')+'/>';}
function L(d,c,w,e){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(e||'')+'/>';}
function S(d,c,w){return L(d,c||'#fff',w||2.5,'stroke-dasharray="6 6" opacity=".75"');} /* stitches */
function G(t,s){return '<g transform="'+t+'">'+s+'</g>';}
function svg(w,h,s,e){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" '+(e||'')+' aria-hidden="true" focusable="false">'+s+'</svg>';}
var INK='#2b2350';
function eyes(a,b,y,r){r=r||6.5;var s='',i,x=[a,b];for(i=0;i<2;i++)s+=E(x[i],y,r,r*1.2,INK)+C(x[i]+r*.32,y-r*.45,r*.38,'#fff');return s;}
function smile(x,y,w){return L('M'+(x-w)+' '+y+' q'+w/2+' '+w*.8+' '+w+' 0 q'+w/2+' '+w*.8+' '+w+' 0',INK,3);}
function grin(x,y,w){return P('M'+(x-w)+' '+y+' q'+w+' '+w*2+' '+w*2+' 0z',INK)+E(x,y+w*.72,w*.42,w*.25,'#ff8d9b');}
function blush(a,b,y,c){return E(a,y,6.5,4.5,c,'opacity=".7"')+E(b,y,6.5,4.5,c,'opacity=".7"');}

/* ---------- The eleven Tuckaways: four craft kitties, six little elements and a crayon friend ---------- */
var CAST={
B:{n:'Button',c:'#e8412f',pw:'bubble',line:'Button blows bubbles.',d:function(){return ''+
 P('M22 50 L25 13 Q27 6 34 10 L56 27z','#e8412f')+P('M98 50 L95 13 Q93 6 86 10 L64 27z','#e8412f')+P('M31 32 L33 19 L43 27z','#ffd9c7')+P('M89 32 L87 19 L77 27z','#ffd9c7')+
 C(60,66,46,'#e8412f')+C(60,66,39,'none','stroke="#b62a1d" stroke-width="3"')+
 eyes(43,77,48)+blush(33,87,60,'#ff9c87')+smile(60,59,7)+
 C(60,86,16,'#ffe3b3')+C(60,86,12,'none','stroke="#e0a95a" stroke-width="2"')+C(55,81,2.6,'#a5532a')+C(65,81,2.6,'#a5532a')+C(55,91,2.6,'#a5532a')+C(65,91,2.6,'#a5532a')+E(42,113,11,6,'#b62a1d')+E(78,113,11,6,'#b62a1d');}},
S:{n:'Sock',c:'#ff8a1f',pw:'stretch',line:'Sock stretches up tall.',d:function(){return ''+
 P('M33 38 L31 8 L50 22z','#ff8a1f')+P('M87 38 L89 8 L70 22z','#ff8a1f')+
 P('M31 40 Q31 16 60 16 Q89 16 89 40 L89 84 Q108 86 110 101 Q111 116 94 116 L42 116 Q31 116 31 104z','#ff8a1f')+
 P('M31 70 H89 V81 H31z','#fff3dc')+P('M89 84 Q108 86 110 101 Q111 116 94 116 L88 116 Q96 100 89 84z','#d9480f')+P('M31 92 H89 V99 H31z','#fff3dc')+
 eyes(47,73,40)+blush(39,81,52,'#ffc08a')+E(60,48,4,3,'#d9480f')+smile(60,52,6)+L('M36 48 L22 45 M36 53 L22 55 M84 48 L98 45 M84 53 L98 55','#b85407',2);}},
L:{n:'Lumi',c:'#f7b500',pw:'glow',line:'Lumi glows in the dark.',d:function(){return ''+
 L('M46 20 Q60 -4 74 20','#7a4b12',5)+R(38,16,44,11,5,'#7a4b12')+P('M30 27 H90 Q106 62 90 102 H30 Q14 62 30 27z','#f7b500')+P('M44 27 Q32 62 44 102 M76 27 Q88 62 76 102','none','stroke="#cf8d00" stroke-width="3"')+
 E(60,70,25,29,'#ffe98a')+eyes(48,72,45)+blush(40,80,57,'#ff9f43')+grin(60,55,7)+P('M60 74 q12 13 0 24 q-12 -11 0 -24z','#ff7a1a')+R(34,101,52,10,5,'#7a4b12')+L('M46 111 V117 M74 111 V117','#7a4b12',6);}},
T:{n:'Tuffet',c:'#3fa34d',pw:'flower',line:'Tuffet grows flowers.',d:function(){var i,s=L('M60 30 Q58 16 62 8','#2b7a38',4)+C(62,3,4,'#fff')+C(56,8,4,'#fff')+C(68,8,4,'#fff')+C(58,14,4,'#fff')+C(66,14,4,'#fff')+C(62,9,4,'#ffc629');
 s+=E(40,110,13,9,'#8a5a34')+E(80,110,13,9,'#8a5a34')+P('M10 104 Q8 26 60 26 Q112 26 110 104 Q84 112 60 107 Q36 112 10 104z','#3fa34d')+P('M10 104 Q9 88 14 74 Q24 86 36 80 Q48 92 60 82 Q72 92 84 80 Q96 86 106 74 Q111 88 110 104 Q84 112 60 107 Q36 112 10 104z','#2b7a38');
 return s+eyes(44,76,49)+blush(33,87,61,'#ffb3a0')+smile(60,61,7)+C(28,64,3,'#a7e08e')+C(93,58,3,'#a7e08e')+C(75,34,3,'#a7e08e');}},
M:{n:'Mop',c:'#0fa3a3',pw:'music',line:'Mop makes music.',d:function(){var i,s=P('M28 42 L18 10 L48 24z','#0b7f82')+P('M92 42 L102 10 L72 24z','#0b7f82')+E(60,66,44,42,'#0fa3a3');
 for(i=0;i<9;i++)s+=L('M'+(20+i*10)+' '+(74+(i%2)*4)+' q'+(i<4?-5:5)+' 20 '+(i<4?-2:2)+' 36',i%2?'#5fd4cb':'#0fa3a3',9);
 s+=E(60,52,30,26,'#d6fbf3')+eyes(48,72,51)+blush(40,80,63,'#ff9fb0')+P('M55 58 h10 l-5 6z','#ff7a8a')+smile(60,66,6);
 for(i=0;i<5;i++)s+=L('M60 18 Q'+(30+i*15)+' 20 '+(33+i*13.5)+' '+(35-(i%2)*4),i%2?'#5fd4cb':'#0b7f82',8);return s;}},
F:{n:'Fluff',c:'#8fd0f5',pw:'snow',line:'Fluff makes it snow.',d:function(){return ''+
 L('M46 100 V114 M74 100 V114','#4c93c4',7)+C(30,68,24,'#8fd0f5')+C(90,68,24,'#8fd0f5')+C(44,42,25,'#8fd0f5')+C(78,40,27,'#8fd0f5')+C(60,72,34,'#8fd0f5')+C(40,86,20,'#8fd0f5')+C(82,86,20,'#8fd0f5')+
 C(44,46,18,'#fff')+C(77,44,20,'#fff')+C(60,62,28,'#fff')+C(36,68,14,'#fff')+C(85,67,14,'#fff')+eyes(48,74,48)+blush(38,84,61,'#ffb0c4')+grin(61,59,7)+S('M34 92 Q60 108 88 92','#4c93c4');}},
N:{n:'Nib',c:'#3b46c4',pw:'rainbow',line:'Nib paints rainbows.',d:function(){return ''+
 P('M60 2 L72 28 H48z','#d9dcee')+L('M60 6 V24','#8287ab',2.5)+C(60,24,3,'#8287ab')+P('M60 20 Q104 56 100 82 Q96 116 60 116 Q24 116 20 82 Q16 56 60 20z','#3b46c4')+P('M31 76 Q29 100 50 107','none','stroke="#8b95ff" stroke-width="6" stroke-linecap="round"')+
 E(60,64,29,22,'#e3e6ff')+eyes(48,72,60)+blush(39,81,72,'#ff9fc5')+smile(60,71,6)+C(20,104,6,'#3b46c4')+C(104,100,8,'#3b46c4');}},
Z:{n:'Zippy',c:'#8b3fc9',pw:'zoom',line:'Zippy zooms so fast.',d:function(){var i,s=P('M26 48 L10 16 L48 22z','#8b3fc9')+P('M94 48 L110 16 L72 22z','#8b3fc9')+P('M29 38 L20 23 L38 26z','#f3b8ff')+P('M91 38 L100 23 L82 26z','#f3b8ff')+L('M96 96 Q118 92 110 70','#8b3fc9',10);
 s+=R(20,20,80,96,34,'#8b3fc9')+eyes(42,78,46)+blush(32,88,58,'#e79bff')+P('M56 52 h8 l-4 5z','#f3b8ff')+L('M36 66 Q60 82 84 66','#ffd23f',5)+L('M60 74 V108','#ffd23f',5);
 for(i=0;i<7;i++)s+=R(53,78+i*5,14,2.2,1,'#fff');return s+R(54,72,12,13,4,'#ffd23f')+C(60,79,2.5,'#8b3fc9');}},
P:{n:'Pip',c:'#f0569a',pw:'plane',line:'Pip makes the wind blow.',d:function(){return ''+
 P('M44 26 L40 4 L60 18z','#c42f74')+P('M60 18 L70 2 L74 26z','#f0569a')+P('M60 14 L98 50 L84 108 H36 L22 50z','#f0569a')+P('M60 14 L98 50 L60 62z','#ff86ba')+P('M22 50 L2 78 L30 90z','#c42f74')+P('M98 50 L118 78 L90 90z','#c42f74')+P('M36 108 L60 70 L84 108z','#ffd3e6')+
 C(46,46,11,'#fff')+C(74,46,11,'#fff')+eyes(47,73,47,6)+P('M50 58 H70 L60 72z','#ffb703')+P('M50 58 H70 L60 63z','#ffd35c')+L('M48 108 V116 M72 108 V116','#e08a00',5);}},
C:{n:'Cobble',c:'#8d8478',pw:'star',line:'Cobble pops out stars.',d:function(){return ''+
 E(60,94,47,23,'#6e655a')+E(60,92,43,19,'#8d8478')+E(60,46,36,31,'#b1a798')+E(48,30,14,7,'#cfc6b8')+E(42,18,11,9,'#8d8478')+E(82,20,8,7,'#8d8478')+
 eyes(47,73,45)+blush(37,83,57,'#ef9d86')+smile(60,56,7)+P('M26 68 Q60 84 94 68 L95 79 Q60 95 25 79z','#19a7ce')+P('M80 78 L98 104 L84 108 L72 84z','#1486a6')+P('M60 95 l5 7 -5 7 -5 -7z','#ffe066')+C(28,92,3,'#6e655a')+C(93,90,3,'#6e655a');}},
D:{n:'Dumdum',c:'#b45fd0',pw:'scribble',line:'Dumdum scribbles with crayons.',d:function(){var i,s='';
 /* three crayon bands bent like a rainbow, rough at the edges */
 s+=C(25,27,13,'#f7a8cf')+C(97,23,12,'#f7a8cf')+E(26,28,5,8,'#b0245f')+E(97,24,5,7,'#b0245f')+P('M5 112 L3 84 L9 60 L20 38 L38 24 L60 19 L84 24 L102 39 L112 62 L118 86 L116 111 L104 105 L88 100 L60 97 L30 101 L16 107z','#f28fc0')+P('M17 107 L18 82 L26 60 L40 45 L60 39 L82 45 L96 62 L103 84 L104 105 L88 100 L60 97 L30 101z','#6fce4a')+P('M29 101 L31 82 L39 65 L60 55 L82 65 L90 82 L92 101 L76 98 L60 97 L44 98z','#a558cc');
 for(i=0;i<7;i++)s+=L('M'+(9+i*2)+' '+(98-i*10)+' l7 -9','#fbc6e0',2)+L('M'+(100+i*2)+' '+(44+i*9)+' l5 9','#fbc6e0',2);for(i=0;i<5;i++)s+=L('M'+(22+i*2.5)+' '+(96-i*9)+' l6 -8','#a6ea84',2)+L('M'+(88+i*3)+' '+(58+i*8)+' l4 8','#a6ea84',2);for(i=0;i<8;i++)s+=L('M'+(35+i*6.5)+' 95 l5 -'+(9+i%3*4),'#c58be2',2);
 s+=P('M18 42 L40 36 L54 46 L51 66 L36 73 L20 64z','#fffdf6','stroke="'+INK+'" stroke-width="4" stroke-linejoin="round"')+P('M66 41 L78 33 L101 38 L103 66 L82 68 L67 58z','#fffdf6','stroke="'+INK+'" stroke-width="4" stroke-linejoin="round"')+L('M54 47 L66 46',INK,4)+E(38,55,6,7.5,INK)+C(40,52,2.4,'#fff')+E(83,51,6,7.5,INK)+C(85,48,2.4,'#fff');
 return s+P('M42 74 L79 72 Q77 93 61 93 Q46 93 42 74z','#a51d4d','stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"')+E(61,86,9,6,'#f0569a');}}
};
var ORDER='BSLTMFNZPCD'.split('');
function friend(k,e){return svg(120,120,CAST[k].d(),e);}
