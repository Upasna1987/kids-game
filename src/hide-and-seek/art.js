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

/* ---------- Hiding places: 150 x 150, front is solid ---------- */
function sh(){return E(75,145,66,6,'#1b1440','opacity=".22"');}
function flower(x,y,c,r){r=r||6;var s='',i;for(i=0;i<5;i++)s+=C((x+Math.cos(i*1.257)*r).toFixed(1),(y+Math.sin(i*1.257)*r).toFixed(1),r*.75,c);return s+C(x,y,r*.6,'#ffc629');}
var OBJ={
basket:['yarn basket',function(){var i,s=C(45,42,22,'#ff7eb3')+L('M28 36 Q45 48 62 36 M30 48 Q45 30 60 50','#d94f8b',3)+C(80,34,24,'#36b5a2')+L('M60 28 Q80 42 100 28 M62 42 Q80 24 98 44','#1f8576',3)+C(110,46,18,'#ffc53d')+P('M12 50 H138 L126 144 H24z','#c98744');for(i=0;i<5;i++)s+=L('M'+(17+i*2.5)+' '+(66+i*17)+' H'+(133-i*2.5),'#9c5f27',4,'stroke-dasharray="12 7"');return s+R(8,44,134,14,7,'#e0a562');}],
bucket:['paint bucket',function(){return L('M22 48 Q75 -20 128 48','#8f97a8',5)+P('M18 44 H132 L122 144 H28z','#4f7cff')+E(75,44,57,12,'#ffcf33')+P('M36 48 V92 q7 10 14 0 V60 q6 -8 12 0 V80 q6 9 12 0 V52z','#ffcf33')+S('M27 130 H123');}],
books:['book stack',function(){return R(22,28,100,26,5,'#ff6b57')+R(112,32,10,18,0,'#fff6de')+R(12,54,120,30,5,'#2f9e8f')+R(120,58,12,22,0,'#fff6de')+R(24,84,104,28,5,'#ffb52e')+R(118,88,10,20,0,'#fff6de')+R(8,112,132,33,6,'#7950d1')+R(128,117,12,23,0,'#fff6de')+S('M30 41 H104 M22 69 H112 M34 98 H110 M20 128 H118');}],
box:['cardboard box',function(){return P('M14 52 L2 26 L62 34 L75 52z','#c99257')+P('M136 52 L148 26 L88 34 L75 52z','#c99257')+R(14,50,122,95,4,'#deaa6b')+R(66,50,18,95,0,'#f3cf9b')+P('M30 118 l10 -13 10 13z','#a8713a')+R(36,118,8,14,0,'#a8713a')+S('M22 60 H60 M90 60 H128','#a8713a');}],
machine:['sewing machine',function(){return P('M20 40 Q20 24 38 24 H118 Q136 24 136 42 V124 H98 V74 H52 V92 H20z','#ff5d73')+R(50,72,50,54,0,'#c93a51')+R(6,120,138,25,8,'#ffe0b0')+C(117,48,13,'#fff')+C(117,48,6,'#ffc53d')+L('M36 92 V112','#8f97a8',5)+R(30,108,14,6,2,'#8f97a8')+flower(74,46,'#fff',6)+S('M58 118 H92');}],
cushion:['patchwork cushion',function(){return P('M20 34 Q75 46 130 34 Q142 30 138 44 Q128 90 138 136 Q142 148 128 144 Q75 134 22 144 Q8 148 12 136 Q22 90 12 44 Q8 30 20 34z','#ff9ec4')+P('M75 40 V139 Q40 137 22 144 Q8 148 12 136 Q18 112 18 90 H75z','#7bd3c4')+P('M75 90 H132 Q132 112 138 136 Q142 148 128 144 Q100 139 75 139z','#ffd45e')+S('M75 42 V138 M20 90 H130','#5a3d7a')+C(75,90,9,'#e8412f');}],
fabric:['fabric rolls',function(){var i,c=['#f0569a','#3fa3ff','#ffb52e','#52b765'],s='';for(i=0;i<4;i++)s+=R(10+i*33,30+(i%2)*10,34,115-(i%2)*10,8,c[i])+E(27+i*33,34+(i%2)*10,17,8,'#fff3dc')+C(27+i*33,34+(i%2)*10,4,c[i]);return s+S('M27 56 V136 M93 56 V136')+C(60,70,4,'#fff')+C(60,95,4,'#fff')+C(60,120,4,'#fff')+C(126,70,4,'#fff')+C(126,95,4,'#fff')+C(126,120,4,'#fff');}],
easel:['easel',function(){return L('M75 10 L30 146 M75 10 L120 146','#a8713a',8)+R(12,28,126,98,5,'#fffaf0')+R(12,28,126,98,5,'none','stroke="#c98744" stroke-width="7"')+C(108,54,12,'#ffc629')+P('M20 119 V95 Q45 68 72 95 Q98 76 130 98 V119z','#52b765')+P('M46 92 V72 L60 58 L74 72 V92z','#ff6b57');}],
teapot:['teapot',function(){return L('M124 66 Q154 66 146 96 Q140 116 118 114','#e8412f',10)+P('M28 82 L4 54 L16 48 L40 72z','#e8412f')+E(75,96,56,48,'#e8412f')+P('M34 62 Q75 26 116 62z','#ff7a5c')+C(75,38,9,'#ffcf5c')+flower(75,100,'#fff',13)+S('M26 74 Q75 90 124 74');}],
jar:['cookie jar',function(){return R(38,20,74,20,8,'#8a5a34')+C(75,17,8,'#8a5a34')+R(18,38,114,107,24,'#ffd98f')+R(30,66,90,52,10,'#fff8e8')+C(75,92,20,'#d08b45')+C(68,86,3.5,'#5d3315')+C(82,89,3.5,'#5d3315')+C(74,101,3.5,'#5d3315');}],
pot:['soup pot',function(){return R(2,72,26,14,7,'#2b2350')+R(122,72,26,14,7,'#2b2350')+R(16,54,118,91,18,'#3f8efc')+E(75,54,62,13,'#a7ceff')+P('M22 50 Q75 14 128 50z','#7db4ff')+C(75,27,8,'#2b2350')+S('M28 126 H122')+C(50,92,6,'#fff')+C(75,92,6,'#fff')+C(100,92,6,'#fff');}],
fridge:['fridge',function(){return R(14,14,122,131,14,'#9fe3d2')+R(14,14,122,48,14,'#b9f0e2')+R(14,58,122,5,0,'#5bb5a0')+R(24,28,8,24,4,'#fff')+R(24,74,8,34,4,'#fff')+P('M88 84 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1z','#ffc629')+R(56,26,20,20,3,'#ff7eb3')+C(108,38,9,'#ff8a1f');}],
bread:['bread basket',function(){var i,s=E(48,44,28,22,'#e2a04e')+E(100,44,28,22,'#d08b45')+E(75,34,28,22,'#f0b866')+L('M64 28 l8 8 M78 24 l8 8','#b87432',4)+P('M10 56 H140 L128 145 H22z','#b87432');for(i=0;i<4;i++)s+=L('M'+(18+i*3)+' '+(76+i*18)+' H'+(132-i*3),'#8a5224',4,'stroke-dasharray="14 8"');return s+P('M10 54 H140 L112 82 L94 58 L75 86 L56 58 L38 82z','#fff')+S('M20 60 H130','#e8412f');}],
fruit:['fruit bowl',function(){return C(46,48,22,'#ff5d57')+C(104,48,22,'#ff9f1c')+C(75,36,23,'#8ac926')+L('M75 16 V8','#7a4b12',4)+E(84,9,9,5,'#3fa34d')+P('M6 58 H144 Q142 118 100 134 V145 H50 V134 Q8 118 6 58z','#8b3fc9')+S('M18 76 H132')+C(48,100,7,'#ffcf5c')+C(75,106,7,'#ffcf5c')+C(102,100,7,'#ffcf5c');}],
flour:['flour sack',function(){return P('M30 32 Q20 14 38 16 Q75 28 112 16 Q130 14 120 32 Q144 90 134 138 Q132 146 122 146 H28 Q18 146 16 138 Q6 90 30 32z','#f7ead2')+L('M32 34 Q75 46 118 34','#d98c4a',6)+L('M75 128 V72 M75 84 q-16 -2 -16 -15 q15 1 16 15 q1 -14 16 -15 q0 13 -16 15 M75 104 q-16 -2 -16 -15 q15 1 16 15 q1 -14 16 -15 q0 13 -16 15','#d98c4a',4);}],
cupboard:['cupboard',function(){return R(10,16,130,122,8,'#ff9f45')+R(4,10,142,14,5,'#d9742a')+R(20,32,50,96,6,'#ffc078')+R(80,32,50,96,6,'#ffc078')+C(63,82,5,'#8a3f10')+C(87,82,5,'#8a3f10')+R(18,136,12,10,0,'#d9742a')+R(120,136,12,10,0,'#d9742a')+P('M45 62 q-9 -13 -15 -3 q-2 9 15 20 q17 -11 15 -20 q-6 -10 -15 3z','#e8412f')+P('M105 62 q-9 -13 -15 -3 q-2 9 15 20 q17 -11 15 -20 q-6 -10 -15 3z','#e8412f');}],
tub:['bath tub',function(){var i,s='',b=[[28,46,15],[50,36,17],[76,32,19],[102,38,17],[124,48,14]];for(i=0;i<5;i++)s+=C(b[i][0],b[i][1],b[i][2],'#e8fbff')+C(b[i][0]-4,b[i][1]-5,3,'#fff');return s+R(2,48,146,16,8,'#ff9ec4')+P('M8 62 H142 Q140 136 104 136 H46 Q10 136 8 62z','#ff7eb3')+C(34,140,8,'#ffc629')+C(116,140,8,'#ffc629')+S('M22 78 H128');}],
towels:['towel stack',function(){return R(16,30,118,30,13,'#ffc53d')+R(10,58,130,30,13,'#ff7e67')+R(14,86,122,30,13,'#7bd3c4')+R(8,114,134,31,13,'#7a6ff0')+S('M30 45 H118 M24 73 H126 M28 101 H120 M22 130 H126');}],
laundry:['laundry basket',function(){var i,j,s=P('M28 48 Q40 14 66 34 Q90 8 122 48z','#ff9ec4')+P('M60 48 Q80 22 104 48z','#5fb0ff')+P('M10 46 H140 L128 145 H22z','#fff');for(i=0;i<3;i++)for(j=0;j<5;j++)s+=R(30+j*20,68+i*24,10,16,5,'#8bd0e8');return s+R(4,40,142,14,7,'#36a5c9');}],
curtain:['shower curtain',function(){var i,s=L('M4 12 H146','#8f97a8',6)+P('M12 14 H138 V138 q-10 10 -21 0 q-10 10 -21 0 q-10 10 -21 0 q-10 10 -21 0 q-10 10 -21 0 q-10 10 -21 0z','#8b7bff');for(i=0;i<6;i++)s+=C(22+i*21,14,4,'#fff')+L('M'+(33+i*21)+' 24 V134',i<5?'#6a59e0':'none',3);return s+E(44,62,9,6,'#ffc629')+C(52,55,5,'#ffc629')+E(102,96,9,6,'#ffc629')+C(110,89,5,'#ffc629');}],
sink:['sink',function(){return L('M75 48 V20 Q75 8 90 10 Q100 12 98 26','#8f97a8',8)+R(4,42,142,24,11,'#fff')+R(16,64,118,81,6,'#ffb52e')+R(24,74,48,62,5,'#ffd27a')+R(78,74,48,62,5,'#ffd27a')+C(66,104,4,'#a85b0a')+C(84,104,4,'#a85b0a');}],
ring:['swim ring',function(){var i,s=C(75,84,60,'#fff'),a;for(i=0;i<4;i++){a=i*1.571;s+=P('M75 84 L'+(75+60*Math.cos(a)).toFixed(1)+' '+(84+60*Math.sin(a)).toFixed(1)+' A60 60 0 0 1 '+(75+60*Math.cos(a+.785)).toFixed(1)+' '+(84+60*Math.sin(a+.785)).toFixed(1)+'z','#ff5d57');}return s+C(75,84,25,'#36a5c9')+P('M54 84 q10 -9 21 0 q10 9 21 0 v14 q-21 18 -42 0z','#8bd8ee');}],
plant:['leafy plant',function(){return E(38,38,17,34,'#3fa34d','transform="rotate(-35 38 38)"')+E(112,38,17,34,'#3fa34d','transform="rotate(35 112 38)"')+E(75,34,19,34,'#5cc46a')+E(54,56,15,28,'#2f8a3e','transform="rotate(-15 54 56)"')+E(98,56,15,28,'#2f8a3e','transform="rotate(15 98 56)"')+P('M20 66 H130 L118 145 H32z','#ff7e52')+R(12,58,126,18,6,'#e0592c')+S('M34 110 H116');}],
soap:['bubble bottle',function(){return R(60,8,30,14,5,'#2b2350')+R(66,18,18,20,0,'#8f97a8')+P('M30 52 Q30 34 50 34 H100 Q120 34 120 52 V134 Q120 146 108 146 H42 Q30 146 30 134z','#36c2a4')+R(20,66,110,58,10,'#fff')+C(56,96,13,'#a4e6ff')+C(84,88,9,'#ffc1dc')+C(98,106,10,'#d6ccff')+C(76,110,6,'#ffe28a');}],
pillows:['pillow pile',function(){return R(26,24,98,46,22,'#ffd45e')+R(10,62,130,46,22,'#ff8fb8')+R(4,100,142,45,22,'#6fc3ff')+S('M44 47 H106 M30 85 H120 M24 122 H126')+C(75,47,5,'#e08a00');}],
tent:['blanket tent',function(){return P('M75 10 L146 145 H4z','#ff7e67')+P('M75 10 L98 145 H52z','#ffd9a0')+P('M75 40 L88 145 H62z','#ffb877')+L('M75 10 V2','#8a5a34',5)+P('M75 1 l18 6 -18 7z','#ffc629')+C(34,118,5,'#fff')+C(48,90,5,'#fff')+C(116,118,5,'#fff')+C(103,90,5,'#fff');}],
drawers:['drawers',function(){var i,s=R(10,18,130,124,8,'#36a5a0')+R(4,12,142,14,5,'#23807c');for(i=0;i<3;i++)s+=R(20,32+i*36,110,30,6,'#7fd8cf')+C(56,47+i*36,5,'#fff')+C(94,47+i*36,5,'#fff');return s;}],
toybox:['toy chest',function(){return P('M10 58 Q12 18 75 18 Q138 18 140 58z','#ffb52e')+R(10,56,130,89,6,'#e8412f')+R(10,56,130,12,0,'#ffcf5c')+R(62,54,26,26,5,'#ffcf5c')+C(75,67,5,'#8a3f10')+P('M38 92 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1z','#ffcf5c')+P('M112 92 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1z','#ffcf5c');}],
lamp:['big lamp',function(){return P('M44 12 H106 L142 100 H8z','#ffd45e')+S('M22 86 H128','#c46a00')+R(66,100,18,32,0,'#b87432')+R(34,130,82,15,7,'#b87432')+C(56,52,6,'#ff8fb8')+C(92,48,6,'#6fc3ff')+C(76,72,6,'#8ac926');}],
wardrobe:['wardrobe',function(){return R(12,6,126,136,8,'#a869e0')+P('M12 14 Q75 -14 138 14 V24 H12z','#7d3fb8')+R(20,30,52,104,6,'#cfa1f5')+R(78,30,52,104,6,'#cfa1f5')+C(66,84,4.5,'#ffcf5c')+C(84,84,4.5,'#ffcf5c')+flower(46,60,'#fff',7)+flower(104,60,'#fff',7);}],
rug:['rolled rug',function(){return R(8,44,122,100,22,'#ff9f45')+R(40,44,14,100,0,'#fff3dc')+R(66,44,14,100,0,'#e8412f')+E(122,94,24,50,'#ffd9a0')+L('M122 60 Q138 94 122 124 Q108 96 121 76 Q130 96 121 108','#d9742a',4);}],
drum:['toy drum',function(){return L('M30 26 L64 52 M120 26 L88 52','#a8713a',6)+C(30,26,7,'#ff7e67')+C(120,26,7,'#ff7e67')+R(12,52,126,92,8,'#3f8efc')+E(75,52,63,15,'#fff6de')+L('M14 72 L36 130 L56 72 L76 130 L96 72 L116 130 L136 72','#ffcf5c',5)+R(12,130,126,14,6,'#e8412f');}],
mushroom:['mushroom',function(){return P('M34 78 H116 Q112 110 124 140 Q125 146 118 146 H32 Q25 146 26 140 Q38 110 34 78z','#fff1dc')+P('M2 86 Q6 14 75 14 Q144 14 148 86 Q75 102 2 86z','#d92f5b')+C(44,50,11,'#fff')+C(84,34,9,'#fff')+C(110,62,12,'#fff')+C(72,68,8,'#fff');}],
bush:['berry bush',function(){var i,s=C(36,94,34,'#2f8a3e')+C(114,94,34,'#2f8a3e')+C(75,62,42,'#3fa34d')+R(6,96,138,49,24,'#3fa34d'),b=[[48,58],[90,48],[74,86],[34,104],[112,98],[92,122],[54,126]];for(i=0;i<7;i++)s+=C(b[i][0],b[i][1],6,'#ff5d88')+C(b[i][0]-2,b[i][1]-2,1.8,'#fff');return s;}],
log:['hollow log',function(){return R(6,38,124,104,34,'#9a6234')+L('M22 62 H78 M16 88 H72 M24 114 H80','#744521',5)+E(112,90,34,52,'#e9bd84')+E(112,90,23,37,'#c98c4e')+E(112,90,11,19,'#744521')+E(40,38,16,9,'#6cc04a')+E(64,36,12,7,'#6cc04a');}],
can:['watering can',function(){return P('M112 74 L146 38 L136 30 L104 60z','#2a9d8f')+E(141,34,12,6,'#1c766b','transform="rotate(45 141 34)"')+L('M30 60 Q34 4 92 44','#1c766b',9)+R(14,46,104,99,14,'#2a9d8f')+R(14,62,104,10,0,'#1c766b')+flower(66,106,'#ffd3e6',14);}],
flowerpot:['flower pot',function(){return L('M44 60 V32 M75 60 V22 M106 60 V32','#2f8a3e',5)+flower(44,30,'#ff8fb8',10)+flower(75,20,'#fff',11)+flower(106,30,'#8fa7ff',10)+P('M18 64 H132 L120 145 H30z','#d9682f')+R(10,54,130,20,6,'#f08448')+S('M32 112 H118');}],
pumpkin:['pumpkin',function(){return L('M75 34 Q74 16 90 12','#3f7a2c',10)+E(38,92,34,50,'#f0761a')+E(112,92,34,50,'#f0761a')+E(56,90,32,55,'#ff8f2e')+E(94,90,32,55,'#ff8f2e')+E(75,90,24,56,'#ffa74f');}],
barrow:['wheelbarrow',function(){return E(48,46,24,16,'#6cc04a')+E(86,40,30,20,'#52a838')+E(114,48,18,14,'#6cc04a')+L('M104 100 L146 74','#744521',8)+P('M4 50 H140 L112 118 H34z','#e8412f')+S('M20 64 H124')+C(48,122,23,'#2b2350')+C(48,122,11,'#ffcf5c')+L('M98 116 L108 143','#744521',8);}],
birdhouse:['bird house',function(){return R(20,54,110,91,4,'#ffd45e')+P('M75 4 L148 62 H2z','#3b7dd8')+C(75,90,20,'#5a3a12')+R(70,116,10,14,3,'#b87432')+S('M28 136 H122','#b87432');}]
};

/* ---------- Rooms: 1280 x 720 ---------- */
function win(x,y,w,h,sky,fr){return R(x-12,y-12,w+24,h+24,10,fr)+R(x,y,w,h,4,sky)+R(x+w/2-4,y,8,h,0,fr)+R(x,y+h/2-4,w,8,0,fr);}
function star(x,y,r,f){var d='',i,a,q;for(i=0;i<10;i++){a=-1.571+i*.6283;q=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1);}return P(d+'z',f);}
function bunting(y,cs){var i,x,s=L('M0 '+y+' Q320 '+(y+60)+' 640 '+y+' T1280 '+y,'#fff',4);for(i=0;i<16;i++){x=30+i*81;s+=P('M'+x+' '+(y+(i<8?1:-1)*0+(i<8?28*Math.sin((i+.5)/8*3.14):-28*Math.sin((i-7.5)/8*3.14)))+' l22 38 l22 -38z',cs[i%cs.length]);}return s;}
var ROOMS=[
{id:'attic',n:'Craft attic',c:'#f5a623',q:'shape',root:0,bg:function(){var i,s=R(0,0,1280,720,0,'#f5a623');
  for(i=0;i<14;i++)s+=R(i*96,0,48,500,0,'#f8b544');
  s+=P('M0 0 H330 L0 230z','#c4561b')+P('M1280 0 H950 L1280 230z','#c4561b')+S('M0 214 L312 0 M1280 214 L968 0','#ffd9a0',4);
  s+=C(640,215,86,'#8a3f10')+C(640,215,72,'#8fdcf5')+E(610,232,34,15,'#fff')+E(668,204,28,12,'#fff')+R(636,143,8,144,0,'#8a3f10')+R(568,211,144,8,0,'#8a3f10');
  s+=R(0,490,1280,230,0,'#b5532a');for(i=0;i<5;i++)s+=R(0,490+i*50,1280,4,0,'#97401c');
  s+=E(690,640,480,70,'#2f9e8f')+E(690,640,440,58,'none','stroke="#fff3dc" stroke-width="5" stroke-dasharray="18 14"');
  s+=R(70,372,520,20,6,'#7a3512')+P('M120 392 h26 l-26 40z M510 392 h26 v40z','#7a3512')+R(690,372,540,22,6,'#7a3512')+R(720,394,22,150,0,'#7a3512')+R(1176,394,22,150,0,'#7a3512');
  return s;},sp:[['basket',100,204],['books',370,204],['machine',740,204],['fabric',1010,204],['easel',215,500],['box',475,520],['bucket',745,520],['cushion',1010,505]]},
{id:'kitchen',n:'Cookie kitchen',c:'#19a78b',q:'number',root:5,bg:function(){var i,j,s=R(0,0,1280,720,0,'#19a78b');
  for(i=0;i<14;i++)for(j=0;j<4;j++)s+=C(50+i*96+(j%2)*48,130+j*66,9,'#3fc4a6');
  s+=win(560,120,170,150,'#bfeaff','#fff')+C(690,155,18,'#ffc629')+P('M545 104 H745 V140 q-17 16 -33 0 q-17 16 -33 0 q-17 16 -34 0 q-17 16 -33 0 q-17 16 -33 0 q-17 16 -34 0z','#ff6b57');
  s+=R(0,372,1280,24,0,'#fff3dc')+R(0,396,1280,120,0,'#ff7e67');for(i=0;i<8;i++)s+=R(18+i*160,412,140,92,8,'#ff9c84')+R(68+i*160,424,40,8,4,'#fff3dc');
  s+=R(0,516,1280,204,0,'#ffe3b0');for(i=0;i<9;i++)for(j=0;j<2;j++)s+=R(i*160+(j%2)*80-20,516+j*102,80,102,0,'#ffc97a');
  return s;},sp:[['teapot',110,206],['jar',375,206],['bread',760,206],['fruit',1020,206],['fridge',215,496],['pot',475,520],['flour',745,505],['cupboard',1010,505]]},
{id:'bubble',n:'Bubble bathroom',c:'#3aa7e0',q:'color',root:7,bg:function(){var i,s=R(0,0,1280,720,0,'#3aa7e0');
  for(i=0;i<14;i++)s+=R(i*96,0,3,500,0,'#7cc9f0');for(i=1;i<6;i++)s+=R(0,i*92,1280,3,0,'#7cc9f0');
  s+=E(645,205,86,92,'#fff')+E(645,205,72,78,'#c9f1ff')+L('M610 190 L650 150 M620 220 L680 160','#fff',9);
  for(i=0;i<9;i++)s+=C(90+i*140,135+(i*53)%90,10+(i*7)%14,'#bfeaff','opacity=".8"');
  s+=R(60,372,500,18,8,'#ffe07a')+R(720,372,510,18,8,'#ffe07a')+P('M110 390 h20 v30z M500 390 h20 l-20 30z M770 390 h20 v30z M1160 390 h20 l-20 30z','#e0ac2b');
  s+=R(0,500,1280,220,0,'#ff9ec4')+R(0,500,1280,12,0,'#fff');for(i=0;i<20;i++)s+=C(40+(i*131)%1240,550+(i*47)%150,13,'#ffbdd7');
  s+=E(700,655,430,54,'#fff','opacity=".65"');
  return s;},sp:[['towels',105,206],['soap',370,206],['plant',765,206],['laundry',1025,206],['sink',215,505],['tub',475,522],['ring',745,515],['curtain',1010,500]]},
{id:'bedroom',n:'Bedtime room',c:'#5b3fa8',q:'letter',root:2,bg:function(){var i,s=R(0,0,1280,720,0,'#5b3fa8');
  for(i=0;i<34;i++)s+=star(30+(i*197)%1240,120+(i*83)%330,7,'#7b5fd0');
  s+=win(545,125,200,170,'#1b1f5e','#ffc98a')+C(695,175,26,'#ffeaa0')+C(706,167,22,'#1b1f5e')+star(585,165,9,'#fff')+star(610,245,7,'#fff')+star(680,255,6,'#fff');
  s+=P('M500 104 H560 Q560 250 505 330 H490z M790 104 H730 Q730 250 785 330 H800z','#ff7eb3');
  s+=R(70,372,410,18,6,'#ffc98a')+P('M110 390 h24 v34z M420 390 h24 l-24 34z','#e09a50');
  s+=R(712,300,540,24,12,'#ffb04d')+R(712,300,24,240,8,'#ffb04d')+R(1228,300,24,240,8,'#ffb04d')+R(736,372,492,120,18,'#ff8fb8')+R(736,372,492,30,12,'#fff')+S('M750 440 H1214 M750 470 H1214');
  s+=R(0,510,1280,210,0,'#3a2478');for(i=0;i<8;i++)s+=R(i*170,510,5,210,0,'#4a3190');
  s+=E(680,645,470,64,'#36a5a0')+E(680,645,430,52,'none','stroke="#bff3ea" stroke-width="5" stroke-dasharray="14 14"');
  return s;},sp:[['lamp',85,206],['toybox',300,206],['pillows',775,206],['drum',1025,206],['drawers',215,500],['tent',475,512],['rug',745,520],['wardrobe',1010,495]]},
{id:'garden',n:'Moonlight garden',c:'#1c3f7a',q:'mix',root:4,bg:function(){var i,s=R(0,0,1280,720,0,'#14285c');
  for(i=0;i<40;i++)s+=C(20+(i*173)%1250,20+(i*97)%300,1.5+(i%3),'#fff','opacity=".8"');
  s+=C(640,205,62,'#fff0b8')+C(618,190,11,'#efd98a')+C(662,222,15,'#efd98a')+C(650,176,7,'#efd98a');
  s+=P('M0 330 Q200 230 420 330 T860 320 T1280 310 V720 H0z','#1d5a5c');
  for(i=0;i<16;i++)s+=P('M'+(i*84-10)+' 440 V300 l25 -24 l25 24 V440z','#e9d8c0');s+=R(0,330,1280,16,0,'#cdb798')+R(0,394,1280,16,0,'#cdb798');
  s+=P('M0 368 Q320 350 640 376 T1280 366 V720 H0z','#2c8a57')+P('M0 520 Q400 480 760 520 T1280 505 V720 H0z','#3fa866');
  s+=P('M560 720 Q620 610 660 540 Q680 480 640 420 L690 420 Q760 500 750 560 Q760 640 860 720z','#e8cf95');
  for(i=0;i<14;i++)s+=flower(60+(i*227)%1200,420+(i*61)%280,['#ff8fb8','#fff','#ffd45e','#b9a4ff'][i%4],5);
  for(i=0;i<10;i++)s+=C(90+i*125,120+(i*67)%230,5,'#ffec80')+C(90+i*125,120+(i*67)%230,12,'#ffec80','opacity=".25"');
  return s;},sp:[['birdhouse',100,214],['bush',360,216],['can',760,216],['flowerpot',1025,212],['log',215,515],['mushroom',475,505],['pumpkin',745,520],['barrow',1010,512]]}
];

/* ---------- Clue pictures (60 x 60) ---------- */
var SHP={circle:C(30,30,24,'#e0302b'),square:R(8,8,44,44,3,'#2c6bed'),triangle:P('M30 5 L56 52 H4z','#35a24a'),star:star(30,32,28,'#f59f00'),heart:P('M30 53 Q2 34 6 19 Q12 4 30 18 Q48 4 54 19 Q58 34 30 53z','#e64980'),diamond:P('M30 3 L52 30 L30 57 L8 30z','#0fa3a3'),moon:P('M40 5 A26 26 0 1 0 54 42 A22 22 0 0 1 40 5z','#8b3fc9'),oval:E(30,30,27,17,'#8a5230')};
function glyph(t){return '<text x="30" y="46" font-size="46" font-weight="600" text-anchor="middle" fill="'+INK+'" font-family="Fredoka,Arial Rounded MT Bold,Verdana,sans-serif">'+t+'</text>';}
function cookie(){return C(30,30,25,'#d08b45')+C(21,23,4,'#5d3315')+C(39,26,4,'#5d3315')+C(30,41,4,'#5d3315');}
function pic(s,z){return svg(60,60,s,'style="width:'+(z||60)+'px;height:'+(z||60)+'px"');}

/* ---------- Drawn child badges for the corner ---------- */
function kidPic(i){var sk=['#b9774a','#a9683e','#f0c39c','#8a5230','#e0a878','#c98a5a'][i],h=['#2a1a18','#2a1a18','#c97a2b','#1f1512','#5a3420','#2a1a18'][i],b=['#8ecbf5','#ffb3cf','#b8e6a0','#ffd97a','#cdbbff','#ffc2a0'][i],s=R(0,0,100,100,0,b);
 if(i==0)s+=E(16,60,13,30,h)+E(84,60,13,30,h)+C(20,34,5,'#8b3fc9')+C(80,34,5,'#3fa34d');
 if(i==1)s+=L('M22 40 V96 M78 40 V96 M32 40 V92 M68 40 V92',h,8,'stroke-dasharray="1 10"')+L('M22 40 V96 M78 40 V96',h,5);
 if(i==2)s+=C(50,16,13,h);if(i==3)s+=C(28,34,17,h)+C(50,24,19,h)+C(72,34,17,h)+C(24,52,13,h)+C(76,52,13,h);
 if(i==5)s+=E(50,58,37,42,h);
 s+=E(50,102,32,20,['#4f7cff','#36a5a0','#ff7e67','#8b3fc9','#e8412f','#2c6bed'][i])+E(50,54,29,31,sk)+P('M20 50 Q22 20 50 20 Q78 20 80 50 Q66 34 50 34 Q34 34 20 50z',h)+eyes(39,61,54,4.6)+grin(50,66,8);
 if(i==0)s+=C(39,54,11,'none','stroke="#2c6bed" stroke-width="3.5"')+C(61,54,11,'none','stroke="#2c6bed" stroke-width="3.5"');
 if(i==4)s+=P('M18 40 Q22 14 50 14 Q78 14 82 40z','#e8412f')+R(16,37,74,7,3,'#b62a1d');
 return svg(100,100,s);}

/* ---------- Headbands: one for each friend, in its color, with its own topper ---------- */
var HB={
B:function(){return C(60,24,19,'#ffe3b3')+C(60,24,14,'none','stroke="#e0a95a" stroke-width="2.5"')+C(54,18,3,'#a5532a')+C(66,18,3,'#a5532a')+C(54,30,3,'#a5532a')+C(66,30,3,'#a5532a');},
S:function(){return C(36,24,12,'#fff3dc')+C(60,16,14,'#ff8a1f')+C(84,24,12,'#fff3dc')+S('M50 16 H70 M28 24 H44 M76 24 H92','#d9480f',3);},
L:function(){var i,s='',a;for(i=0;i<9;i++){a=i*.698;s+=L('M'+(60+17*Math.cos(a)).toFixed(1)+' '+(22+17*Math.sin(a)).toFixed(1)+' L'+(60+25*Math.cos(a)).toFixed(1)+' '+(22+25*Math.sin(a)).toFixed(1),'#ff9f1c',5);}return s+C(60,22,15,'#ffd21f');},
T:function(){return E(40,26,14,7,'#2b7a38','transform="rotate(25 40 26)"')+E(80,26,14,7,'#2b7a38','transform="rotate(-25 80 26)"')+flower(60,20,'#fff',12);},
M:function(){return L('M42 22 l-5 26 M50 22 l-3 28 M70 22 l3 28 M78 22 l5 26','#5fd4cb',6)+E(60,22,24,9,'#0b7f82')+C(60,22,7,'#ff7eb3');},
F:function(){return C(44,26,13,'#fff')+C(76,26,13,'#fff')+C(60,18,17,'#fff')+L('M60 8 V30 M50 13 L70 25 M70 13 L50 25','#4c93c4',3);},
N:function(){return P('M60 -2 Q80 22 74 32 Q60 46 46 32 Q40 22 60 -2z','#4f7cff')+E(54,26,3.5,7,'#cfd8ff')+P('M34 18 q9 12 5 16 q-6 5 -10 0 q-3 -5 5 -16z','#8fa7ff')+P('M86 18 q9 12 5 16 q-6 5 -10 0 q-3 -5 5 -16z','#8fa7ff');},
Z:function(){return L('M34 30 H86','#ffd23f',7)+L('M40 22 V38 M50 22 V38 M60 22 V38 M70 22 V38 M80 22 V38','#fff',4)+R(78,10,15,24,6,'#ffd23f')+C(85,26,3.5,'#8b3fc9');},
P:function(){return P('M28 26 L92 2 L70 40 L58 30z','#ffd3e6')+P('M58 30 L92 2 L62 42z','#c42f74');},
C:function(){return E(38,30,15,11,'#8d8478')+E(82,30,15,11,'#6e655a')+E(60,20,18,15,'#b1a798')+P('M60 10 l7 10 -7 10 -7 -10z','#19a7ce');},
D:function(){var i,c=['#f28fc0','#6fce4a','#a558cc'],s='';for(i=0;i<3;i++)s+=G('translate('+(42+i*18)+' '+(i%2?8:14)+') rotate('+(i*18-18)+')',P('M-6 6 L0 -10 L6 6z','#ffe3b3')+P('M-2.4 -3 L0 -10 L2.4 -3z',c[i])+R(-6,6,12,24,2,c[i])+R(-6,12,12,3,0,INK));return s;}
};
function band(k){return L('M8 66 Q60 -6 112 66',CAST[k].c,12)+S('M12 62 Q60 0 108 62','#fff',2.5)+HB[k]();}
function bandPic(k){return svg(120,76,G('translate(0 6)',band(k)));}
/* where the band sits on each head: x y scale */
var WEAR={B:[26,4,.57],S:[26,8,.57],L:[28,2,.53],T:[20,10,.66],M:[27,6,.55],F:[20,4,.66],N:[32,17,.47],Z:[21,8,.65],P:[33,5,.45],C:[25,4,.58],D:[27,14,.55]};
function dressed(k){var w=WEAR[k];return svg(120,140,G('translate(0 20)',CAST[k].d()+G('translate('+(w[0]-13*w[2])+' '+(w[1]-6-10*w[2])+') scale('+w[2]*1.22+')',band(k))));}

/* ---------- Power trails: what each friend leaves behind (44 x 44) ---------- */
var TR={B:function(i){return C(22,22,17,'#c9f1ff','opacity=".85" stroke="#4fb3dd" stroke-width="3"')+C(16,15,4,'#fff');},
S:function(){return L('M4 30 Q12 6 22 22 T40 14','#ff8a1f',7)+L('M4 30 Q12 6 22 22 T40 14','#fff3dc',3,'stroke-dasharray="5 7"');},
L:function(){var i,s='',a;for(i=0;i<8;i++){a=i*.785;s+=L('M'+(22+13*Math.cos(a)).toFixed(1)+' '+(22+13*Math.sin(a)).toFixed(1)+' L'+(22+19*Math.cos(a)).toFixed(1)+' '+(22+19*Math.sin(a)).toFixed(1),'#ff9f1c',4);}return s+C(22,22,11,'#ffd21f');},
T:function(i){return i%2?flower(22,22,'#ff8fb8',11):P('M6 38 Q4 8 38 6 Q40 38 6 38z','#3fa34d')+L('M8 36 L30 14','#2b7a38',3);},
M:function(){return C(22,22,21,'#fff')+E(16,31,7,5,INK)+R(20,9,4,23,0,INK)+P('M20 9 L34 14 V21 L20 16z',INK);},
F:function(){return C(22,22,21,'#4c93c4')+L('M22 6 V38 M8 14 L36 30 M36 14 L8 30','#fff',4.5);},
N:function(){return P('M22 2 Q40 24 34 34 Q22 46 10 34 Q4 24 22 2z','#4f7cff','stroke="#fff" stroke-width="2"')+E(16,28,3,6,'#cfd8ff');},
Z:function(){return L('M4 12 H34 M10 22 H40 M4 32 H28','#fff',9)+L('M4 12 H34 M10 22 H40 M4 32 H28','#8b3fc9',5);},
P:function(){return C(22,22,21,'#fff')+L('M6 18 H26 Q36 18 33 11 Q28 6 24 12 M6 27 H32 Q40 29 35 36 Q30 38 28 33','#f0569a',4);},
C:function(){return E(14,30,11,8,'#8d8478')+E(31,31,10,7,'#6e655a')+E(23,17,10,8,'#b1a798');},
D:function(i){var c=['#e0569f','#4fae2c','#a558cc'][i%3];return L('M5 32 L13 12 L17 33 L25 10 L28 32 L37 9 L40 28','#fff',8)+L('M5 32 L13 12 L17 33 L25 10 L28 32 L37 9 L40 28',c,4.5);}};
function trailPic(k,i){return svg(44,44,TR[k](i||0));}
function print(c){return E(22,28,10,9,c)+C(10,16,4.5,c)+C(18,10,4.5,c)+C(27,10,4.5,c)+C(35,16,4.5,c);}
/* Close-up of one telling part */
var PART={B:'36 62 48 48',S:'28 60 60 60',L:'38 64 44 44',T:'42 -6 40 40',M:'10 72 50 50',F:'2 50 46 46',N:'40 -2 40 40',Z:'38 62 44 44',P:'-2 44 44 48',C:'24 58 54 54',D:'14 30 46 46'};
function closeup(k){return svg(120,120,CAST[k].d()).replace('viewBox="0 0 120 120"','viewBox="'+PART[k]+'"');}
function shadow(k){var s=CAST[k].d(),w=s.replace(/stroke-width="([\d.]+)"/g,function(m,n){return 'stroke-width="'+(+n+7)+'"';}).replace(/stroke="#\w+"/g,'stroke="#fff"').replace(/fill="#\w+"/g,'fill="#fff" stroke="#fff" stroke-width="7"'),d=s.replace(/stroke="#\w+"/g,'stroke="#1b1440"').replace(/fill="#\w+"/g,'fill="#1b1440"');return svg(120,120,w+d);}
var GEM=P('M14 4 H34 L45 17 L24 44 L3 17z','#19c3c9')+P('M14 4 L24 17 L34 4z M3 17 H45 L24 44z','#0e98ad')+P('M14 17 H34 L24 44z','#6fe6e4');
function gemPic(on){return svg(48,48,on===0?GEM.replace(/fill="#\w+"/g,'fill="#ddd5ef"'):GEM);}
ROOMS.push({id:'secret',n:'Secret cloud loft',c:'#e84f8a',q:'secret',root:9,bg:function(){var i,s=R(0,0,1280,720,0,'#ff8fb8')+R(0,0,1280,250,0,'#e84f8a');
  var c=['#e0302b','#ff8a1f','#ffd21f','#35a24a','#2c6bed','#8b3fc9'];for(i=0;i<6;i++)s+=L('M'+(210+i*26)+' 460 A'+(430-i*26)+' '+(370-i*26)+' 0 0 1 '+(1070-i*26)+' 460',c[i],27);
  for(i=0;i<18;i++)s+=star(40+(i*211)%1220,125+(i*71)%220,8,'#fff');
  for(i=0;i<8;i++)s+=E(60+i*175,398,120,40,'#fff');s+=R(0,398,1280,330,0,'#fff');for(i=0;i<8;i++)s+=E(130+i*170,560,130,36,'#ffe3ee');s+=R(0,570,1280,150,0,'#ffe3ee');for(i=0;i<9;i++)s+=E(40+i*150,690,110,34,'#ffc6db');
  return s;},sp:[['birdhouse',100,206],['cushion',360,206],['drum',755,206],['basket',1025,206],['toybox',215,505],['mushroom',475,512],['ring',745,515],['barrow',1010,508]]});
var TOPIC=['Blends: st, cl','Add and take away','Letter teams: ch, sh','Long sounds: ai, oa','Skip count, patterns','Spelling mix'];

/* ---------- The puppy helper: slim, striped coat, long white face. 220 x 150, facing right ---------- */
function puppy(){var i,s=L('M34 62 Q8 74 12 104 Q14 112 22 110','#a08468',6)+L('M52 78 L42 108 L48 140 h8 M136 84 L142 112 L138 140 h8','#8b7158',10);
 s+=P('M30 66 Q40 44 74 42 Q108 42 136 40 Q158 40 156 62 Q152 92 126 90 Q98 74 76 82 Q50 92 36 86 Q24 80 30 66z','#b99d80');
 for(i=0;i<34;i++)s+=L('M'+(40+(i*37)%104)+' '+(51+(i*13)%23-((i*37)%104>50?4:0))+' q'+(i%2?3:-2)+' 4 '+(i%2?1:2)+' '+(6+i%4*2),'#55453a',2.2+i%3);
 s+=P('M126 88 Q154 86 156 58 Q148 64 140 62 Q136 80 126 88z','#fff6ea')+L('M62 80 L66 110 L60 140 h9 M124 84 L124 112 L126 140 h9','#b99d80',10)+L('M60 128 L60 140 h9 M125 122 L126 140 h9','#fff6ea',10);
 s+=P('M134 48 Q144 20 164 14 L176 34 Q168 54 156 66z','#b99d80')+L('M146 32 l12 10 M141 42 l13 10','#4a3a30',4.5)+P('M156 20 Q172 6 186 18 L213 36 Q218 44 208 47 Q186 50 172 46 Q152 42 156 20z','#fffaf2')+P('M158 18 Q168 8 180 13 Q174 24 160 28z','#b99d80')+L('M163 15 l4 9 M171 12 l2 8','#4a3a30',3.5)+
 E(210,38,7,6,INK)+E(182,25,4.6,5.6,INK)+C(183.6,23,1.7,'#fff')+L('M206 46 Q196 49 188 45',INK,2.5)+P('M162 17 Q146 8 137 18 L124 40 Q136 47 148 38 Q158 30 162 17z','#6f5a48')+L('M154 19 Q142 18 136 34','#8b7158',4);
 return s+L('M139 50 Q148 62 162 58','#e8412f',7)+C(152,64,5,'#ffc629');}

/* ---------- The flower bedroom ---------- */
function bloom(x,y,r,a,b,n){var i,t,s='';n=n||8;for(i=0;i<n;i++){t=i*360/n;s+=E(x,y-r*.6,r*.3,r*.46,a,'transform="rotate('+t+' '+x+' '+y+')"')+L('M'+x+' '+(y-r*.35)+' V'+(y-r*.8),b,Math.max(1.5,r*.05),'transform="rotate('+t+' '+x+' '+y+')"');}s+=C(x,y,r*.27,b);for(i=0;i<5;i++)s+=C((x+r*.14*Math.cos(i*1.257)).toFixed(1),(y+r*.14*Math.sin(i*1.257)).toFixed(1),r*.045,'#fff');return s;}
function sprig(x,y,a,c){var i,s=L('M0 0 V-46',c,4);for(i=0;i<3;i++)s+=E(-9,-12-i*13,9,4.5,c,'transform="rotate(35 -9 '+(-12-i*13)+')"')+E(9,-12-i*13,9,4.5,c,'transform="rotate(-35 9 '+(-12-i*13)+')"');return G('translate('+x+' '+y+') rotate('+a+')',s);}
function arcs(x,y,r,c){var i,s='';for(i=0;i<4;i++)s+=L('M'+(x-r+i*r*.22)+' '+y+' v'+(-r*.5)+' a'+(r-i*r*.22)+' '+(r-i*r*.22)+' 0 0 1 '+(2*(r-i*r*.22))+' 0 v'+r*.5,c,r*.09);return s;}
OBJ.blanket=['rolled blanket',function(){return P('M22 62 Q22 40 44 40 H116 V144 H34 Q10 144 12 104z','#5fc3d8')+L('M34 64 H82 M26 88 H78 M28 112 H80','#bfeff5',6)+E(112,92,32,52,'#8fdcea')+L('M112 58 Q136 74 130 104 Q120 128 100 116 Q90 96 104 82 Q118 80 116 98','#2f93ab',6);}];
OBJ.petal=['flower cushion',function(){return bloom(75,82,66,'#ff9f7a','#d9542f',9)+L('M58 86 q6 7 12 0 M80 86 q6 7 12 0','#fff',3);}];
OBJ.blocks=['arch blocks',function(){return P('M4 145 V84 A71 71 0 0 1 146 84 V145 H116 V86 A41 41 0 0 0 34 86 V145z','#d9402f')+P('M36 145 V88 A39 39 0 0 1 114 88 V145z','#5d7a52')+P('M56 145 V96 A19 19 0 0 1 94 96 V145z','#f3d9b8')+S('M20 138 V86 A55 55 0 0 1 130 86 V138');}];
OBJ.canopy=['play tent',function(){return P('M75 6 Q92 48 142 62 L132 146 H18 L8 62 Q58 48 75 6z','#ffb3cf')+P('M75 60 Q100 92 98 146 H52 Q50 92 75 60z','#a83e72')+L('M10 62 Q24 78 42 62 Q58 78 75 62 Q92 78 108 62 Q126 78 140 62','#fff',7)+C(75,7,6,'#ffc629')+flower(30,108,'#fff',7)+flower(120,108,'#fff',7);}];
ROOMS.push({id:'flower',n:'Flower bedroom',c:'#e2603f',q:'mix',root:3,bg:function(){var i,s=R(0,0,1280,720,0,'#fff1dd');
 s+=P('M430 470 V300 A210 190 0 0 1 850 300 V470z','#d9402f')+P('M505 470 V270 A135 130 0 0 1 775 270 V470z','#5d7a52')+P('M545 470 V330 A85 85 0 0 1 715 330 V470z','#e9d3bd');
 s+=bloom(120,160,64,'#ffd45e','#a5532a',8)+bloom(250,130,44,'#ff9f7a','#d9542f',10)+bloom(395,185,52,'#ffb3cf','#c42f74',9)+bloom(330,265,34,'#8fa7ff','#3b46c4',7)+bloom(60,290,40,'#ff7e67','#a3271a',9)+bloom(895,170,50,'#ffd45e','#d9742a',9)+bloom(1020,150,60,'#ff9f7a','#a5532a',11)+bloom(1160,175,66,'#ffb3cf','#d94f8b',8)+bloom(1235,300,38,'#ffd45e','#a5532a',8)+bloom(960,285,34,'#8fdcf5','#19789a',7)+bloom(470,120,28,'#ff7e67','#a3271a',7)+bloom(800,120,30,'#fff','#d9742a',8);
 s+=sprig(190,250,-20,'#5d7a52')+sprig(320,200,25,'#d9402f')+sprig(960,215,-15,'#d9402f')+sprig(1090,280,18,'#5d7a52')+sprig(1235,140,12,'#5d7a52');
 s+=R(0,470,1280,250,0,'#c9b49c')+R(0,462,1280,12,0,'#fff')+R(130,520,1020,190,30,'#f7e9d2')+R(144,534,992,162,22,'none','stroke="#8a7a68" stroke-width="4"');
 for(i=0;i<7;i++)s+=arcs(230+i*137,676,30,i%2?'#5d7a52':'#b56a5a');
 s+=R(40,366,500,122,34,'#f48fb4')+R(62,356,456,46,22,'#ffe3ee')+S('M70 440 H510','#fff',4)+R(740,366,500,122,34,'#fff')+R(762,356,456,46,22,'#eef3fb')+S('M770 440 H1210','#b9aee0',4);
 return s+G('translate(255 280) scale(.72)',royal('P','',gown('#ffd45e','#ff9f1c'))())+G('translate(945 280) scale(.72)',royal('N',cape('#e8412f'),clasp('#e8412f'))());},
 sp:[['blanket',72,206],['petal',352,206],['pillows',760,206],['books',1042,206],['canopy',190,498],['blocks',465,512],['basket',720,512],['lamp',985,505]]});
TOPIC.push('Sounds and sums');
