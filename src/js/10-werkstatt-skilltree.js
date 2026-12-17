/* ---------- Werkstatt / Skilltree ---------- */
const BR=['Fahrrad','Drohne','Gleiter','Allgemein','Rakete'];
const U=[
 {id:'kette',br:0,n:'Kettenblatt',d:'Mehr Kraft beim Treten, steilere Hügel.',c:[20,50,100]},
 {id:'puste',br:0,n:'Ausdauer',d:'Mehr Puste. Energieriegel füllen unterwegs auf.',c:[25,60,120]},
 {id:'feder',br:0,n:'Federung',d:'Schluckt Stöße: weniger Hüpfen, kaum Tempoverlust bei harten Landungen, ruhiger über Holperstrecken.',c:[40,90]},
 {id:'reifen',br:0,n:'Stollenreifen',d:'Stollenprofil: deutlich mehr Grip auf Öl und an Hängen, bessere Bremsen.',c:[40,90]},
 {id:'rahmen',br:0,n:'Leichtbaurahmen',d:'Schneller drehen in der Luft. Saltos bringen mehr Münzen.',c:[120],req:()=>[[uv('feder')>=1,'Federung I']]},
 {id:'korb',br:0,n:'Lieferkorb',d:'+20 % Münzen pro Fahrt.',c:[70,150]},
 {id:'strecke',br:0,n:'Neue Strecken',d:'I: Schrottwerk (x1.5 Münzen). II: Ölsee (x2).',c:[100,250],lv:[2,4]},
 {id:'drohne',br:1,n:'Drohnen-Bausatz',d:'Schaltet den Lieferdienst frei.',c:[150],lv:[3],req:()=>[[Math.max(...S.best)>=300,'300 m mit dem Fahrrad']]},
 {id:'akku',br:1,n:'Akku',d:'Längere Schicht, mehr Aufträge.',c:[80,160,300],nd:1},
 {id:'motor',br:1,n:'Motoren',d:'Mehr Schub, schwere Pakete werden leichter.',c:[100,220],nd:1},
 {id:'winde',br:1,n:'Seilwinde',d:'Kürzeres Seil, das Paket pendelt weniger.',c:[90,200],nd:1},
 {id:'polster',br:1,n:'Polsterkiste',d:'Zerbrechliche Pakete halten mehr aus.',c:[150],nd:1},
 {id:'greif',br:1,n:'Greifarm',d:'Seltene Teile tauchen auf. Für Gleiter und Figur.',c:[250],nd:1},
 {id:'navi',br:1,n:'Navi-Pfeil',d:'+6 s für Eilaufträge, mehr Bonus-Münzen.',c:[200],nd:1},
 {id:'doppel',br:1,n:'Doppelhaken',d:'Zwei Pakete pro Flug: doppelter Lohn, aber schwerer.',c:[400],req:()=>[[uv('motor')>=2,'Motoren II']]},
 {id:'h1',br:2,n:'1 · Gleiter-Gestell',d:'Rahmen mit Segeltuch. Schaltet den Gleitflug frei.',c:[250],req:()=>[[uv('drohne'),'Drohnen-Bausatz']]},
 {id:'rampe',br:2,n:'Startrampe',d:'Höher und schneller abheben.',c:[120,260,450],req:()=>[[uv('h1'),'Gleiter-Gestell']]},
 {id:'h2',br:2,n:'2 · Lange Flügel',d:'Der Gleiter sinkt viel langsamer.',c:[450],req:()=>[[uv('h1'),'Gleiter-Gestell'],[uv('rampe')>=1,'Startrampe I']]},
 {id:'h3',br:2,n:'3 · Cockpit',d:'Stromlinie: weniger Luftwiderstand. Zeigt deine Rekordhöhe.',c:[600],req:()=>[[uv('h2'),'Lange Flügel'],[uv('greif'),'Greifarm'],[S.found>=5,`Seltene Teile ${Math.min(S.found,5)}/5`]]},
 {id:'h4',br:2,n:'4 · Dampf-Booster',d:'Kurzer Schub per Dampf. Halten zum Zünden.',c:[800],req:()=>[[uv('h3'),'Cockpit'],[uv('motor')>=2,'Motoren II']]},
 {id:'h5',br:2,n:'5 · Großer Kessel',d:'Das große Sparziel: genug Dampf für Elysium.',c:[1500],lv:[8],req:()=>[[uv('h4'),'Dampf-Booster']]},
 {id:'stab',br:2,n:'Böen-Dämpfer',d:'Vögel und Smog bremsen dich weniger.',c:[300],req:()=>[[uv('h2'),'Lange Flügel']]},
 {id:'ztank',br:2,n:'Dampftank',d:'+1 s Dampf pro Stufe.',c:[300,550],req:()=>[[uv('h4'),'Dampf-Booster']]},
 {id:'rtank',br:4,n:'Treibstofftank',d:'Mehr Treibstoff für Start und Landung.',c:[400,700,1100],req:()=>[[uv('ely'),'Elysium erreicht']]},
 {id:'duese',br:4,n:'Lenkdüsen',d:'Dreht schneller, mehr Schub.',c:[500,900],req:()=>[[uv('ely'),'Elysium erreicht']]},
 {id:'schild',br:4,n:'Hitzeschild',d:'Fängt eine harte Landung einmal ab.',c:[800],req:()=>[[uv('ely'),'Elysium erreicht']]},
 {id:'radar',br:4,n:'Landeradar',d:'Zeigt die Flugbahn beim Landen.',c:[1000],req:()=>[[uv('ely'),'Elysium erreicht']]},
 {id:'beine',br:4,n:'Landebeine',d:'Verzeihen härtere Landungen. +200 Münzen bei jeder Landung.',c:[1200],req:()=>[[uv('rtank')>=2,'Treibstofftank II']]},
 {id:'kreisel',br:4,n:'Kreiselstabilisator',d:'Die Rakete wackelt beim Start weniger.',c:[350,700,1200],req:()=>[[uv('ely'),'Elysium erreicht']]},
 {id:'daempfer',br:4,n:'Schwingungsdämpfer',d:'Der Balance-Ball beruhigt sich schneller.',c:[600],req:()=>[[uv('kreisel'),'Kreiselstabilisator I']]},
 {id:'rumpf',br:4,n:'Verstärkter Rumpf',d:'Hält mehr Gewackel aus.',c:[800],req:()=>[[uv('kreisel')>=2,'Kreiselstabilisator II']]},
 {id:'klingel',br:0,n:'Fahrradklingel',d:'Ein Knopf zum Klingeln. Klingeln aus Kisten klingen anders.',c:[60]},
 {id:'magnet',br:3,n:'Münzmagnet',d:'Sammelt Münzen aus größerer Entfernung.',c:[60,150,300]},
 {id:'klee',br:3,n:'Glücksklee',d:'+15 % Münzen pro Lauf.',c:[200,450]},
 {id:'rabatt',br:3,n:'Werkstatt-Rabatt',d:'Alles 10 % billiger.',c:[500],lv:[6]}
];
const price=(u,st)=>Math.round(u.c[st]*(uv('rabatt')?.9:1));
function reqs(u,st){const r=[];if(u.lv&&u.lv[st])r.push([S.lvl>=u.lv[st],'Level '+u.lv[st]]);if(u.nd)r.push([uv('drohne')>0,'Drohnen-Bausatz']);if(u.req)r.push(...u.req());return r}
let shopTab=0;
// Nächstes fehlendes Gleiter-Teil und was dafür noch fehlt (für Hub-Ziel und Ergebnis)
const GLP=['h1','h2','h3','h4','h5'];
function glNext(){const i=GLP.findIndex(id=>!uv(id));if(i<0)return null;const u=U.find(x=>x.id==GLP[i]);
 const miss=reqs(u,0).filter(r=>!r[0]).map(r=>{const o=U.find(x=>r[1].startsWith(x.n));return r[1]+(o&&o.br!=2?` (${BR[o.br]}-Tab)`:'')});
 return {u,k:i+1,n:u.n.replace(/^\d · /,''),miss,parts:S.found<5&&u.id=='h3',cost:price(u,0)}}
const BC=['#e57a33','#3fbfae','#f2c14e','#e9e1d3','#a98bff'];
const TIER={klingel:1,kette:1,puste:1,feder:2,reifen:2,rahmen:3,korb:3,strecke:4,drohne:0,akku:1,motor:1,winde:2,polster:2,greif:3,navi:3,doppel:4,h1:1,rampe:2,h2:3,stab:4,h3:4,h4:5,ztank:6,h5:6,rtank:1,duese:1,kreisel:1,daempfer:2,rumpf:3,schild:2,radar:2,beine:3,magnet:1,klee:1,rabatt:1};
const ICO={
 kette:()=>{O(8,8,5,'#cfd3da');O(8,8,4,'#8a8f98');for(let i=0;i<8;i++){const a=i/8*TAU;P(8+Math.cos(a)*6-1,8+Math.sin(a)*6-1,2,2,'#cfd3da')}D(8,8,1.5,'#4a4a58')},
 puste:()=>{P(5,2,6,12,'#3fbfae');P(5,6,6,3,'#e8e8ef');P(6,3,1,2,'#9ff');P(5,13,6,1,'#1f6f66')},
 feder:()=>{for(let i=0;i<5;i++)L(4,3+i*2.5,12,4.2+i*2.5,'#cfd3da');P(3,2,10,1,'#8a8f98');P(3,14,10,1,'#8a8f98')},
 reifen:()=>{D(8,8,6.5,'#1b1208');D(8,8,4,'#5a5f70');D(8,8,2,'#cfd3da');for(let i=0;i<8;i++){const a=i/8*TAU;px(8+Math.cos(a)*6,8+Math.sin(a)*6,'#4a4a58')}},
 rahmen:()=>{L(3,12,8,6,'#e57a33');L(8,6,13,6,'#e57a33');L(3,12,9,12,'#e57a33');L(9,12,13,6,'#e57a33');L(8,6,9,12,'#e57a33');O(3,12,2,'#cfd3da');O(13,12,2,'#cfd3da')},
 korb:()=>{P(3,6,10,7,'#b0703a');for(let x=4;x<13;x+=2)P(x,6,1,7,'#7a4a22');P(2,5,12,2,'#c8884a');L(4,5,8,1,'#7a4a22');L(12,5,8,1,'#7a4a22')},
 strecke:()=>{P(4,2,1,13,'#cfd3da');for(let y=0;y<3;y++)for(let x=0;x<4;x++)P(5+x*2,2+y*2,2,2,(x+y)%2?'#1b1208':'#f3e6d0')},
 drohne:()=>drone(8,9,0,0),
 akku:()=>{P(3,4,10,8,'#2a2a38');P(13,6,2,4,'#2a2a38');P(4,5,8,6,'#5aff8a');P(4,5,3,6,'#2a9a4a')},
 motor:()=>{P(4,6,8,6,'#8a8f98');P(4,6,8,1,'#cfd3da');P(7,2,2,4,'#4a4a58');P(2,2,12,1,'#e8e8ef');P(5,12,6,2,'#4a4a58')},
 winde:()=>{D(8,4,3,'#7a5030');D(8,4,1,'#3a2618');L(8,7,8,11,'#cfc6b0');O(8,12,2,'#cfd3da');px(10,13,'#000')},
 polster:()=>{P(3,5,10,9,'#b0703a');P(4,6,8,7,'#f3e6d0');P(5,7,6,5,'#e8c0d0');P(7,5,2,9,'#e8d090')},
 greif:()=>{P(7,2,2,6,'#8a8f98');L(8,8,4,12,'#cfd3da');L(8,8,12,12,'#cfd3da');L(4,12,6,14,'#cfd3da');L(12,12,10,14,'#cfd3da');bolt(8,13,0)},
 navi:()=>{for(let i=0;i<6;i++)P(8-i,3+i,i*2+1,1,'#3fbfae');P(6,9,4,5,'#3fbfae')},
 doppel:()=>{P(2,7,6,6,'#b0703a');P(4,7,2,6,'#e8d090');P(9,7,6,6,'#b0703a');P(11,7,2,6,'#e8d090');L(5,7,8,2,'#1b1208');L(12,7,8,2,'#1b1208')},
 h1:()=>{P(1,8,14,2,'#c8703a');P(3,5,10,2,'#e8dcc0');for(let x=4;x<13;x+=3)P(x,5,1,2,'#d8a845');P(0,6,2,4,'#c8703a')},
 rampe:()=>{L(1,13,14,4,'#7a5030');L(1,14,14,5,'#5a3a22');P(13,4,2,10,'#5a3a22');P(4,11,1,3,'#5a3a22');P(8,9,1,5,'#5a3a22')},
 h2:()=>{P(0,6,16,3,'#e8dcc0');P(0,6,16,1,'#fff8e8');for(let x=1;x<16;x+=3)P(x,6,1,3,'#d8a845');P(7,9,2,3,'#c8703a')},
 h3:()=>{P(2,4,12,9,'#e57a33');P(8,5,5,5,'#8fe3ff');P(9,6,1,2,'#fff');P(2,11,12,2,'#b0561f')},
 h4:()=>{P(3,5,9,6,'#c8703a');P(3,5,9,1,'#d8a845');P(1,6,2,4,'#5a3a12');P(12,7,3,2,'#ffd27a');D(6,2,1.5,'#e8e0d8');D(9,1,1,'#e8e0d8')},
 h5:()=>{D(8,8,6,'#c8703a');D(8,8,4,'#a8582a');P(2,8,12,1,'#d8a845');P(7,1,2,3,'#5a3a12');D(7,0,1.5,'#e8e0d8');px(6,6,'#ffe39a');px(10,10,'#ffe39a')},
 magnet:()=>{P(3,3,4,9,'#e04848');P(9,3,4,9,'#e04848');P(3,10,10,3,'#e04848');P(3,3,4,2,'#cfd3da');P(9,3,4,2,'#cfd3da');P(7,10,2,1,'#a02838')},
 klee:()=>{D(5,6,2.5,'#5fa04a');D(11,6,2.5,'#5fa04a');D(8,3,2.5,'#5fa04a');D(8,9,2.5,'#5fa04a');D(8,6,1.5,'#3f7a3a');L(8,10,10,15,'#3f7a3a')},
 stab:()=>{O(8,8,6,'#cfd3da');O(8,8,4,'#8a8f98');L(2,8,14,8,'#f2c14e');L(8,2,8,14,'#f2c14e');D(8,8,1.5,'#e04848')},
 ztank:()=>{P(4,3,8,11,'#e04848');P(6,1,4,2,'#8a8f98');P(5,6,6,2,'#f2c14e');P(10,4,1,9,'#a02838')},
 rtank:()=>{P(5,2,6,12,'#cfd3da');P(5,2,6,2,'#e04848');P(5,12,6,2,'#5a5f70');P(6,5,4,5,'#a98bff')},
 duese:()=>{P(2,6,4,4,'#8a8f98');P(10,6,4,4,'#8a8f98');P(0,7,2,2,'#ffb04a');P(14,7,2,2,'#ffb04a');P(6,4,4,8,'#e8e8ef')},
 schild:()=>{P(3,2,10,8,'#ff8a2a');P(4,10,8,2,'#ff8a2a');P(6,12,4,2,'#ff8a2a');P(5,4,6,4,'#ffd23f')},
 radar:()=>{O(8,9,6,'#3fbfae');O(8,9,3,'#3fbfae');L(8,9,13,4,'#9ff');px(11,7,'#e04848')},
 beine:()=>{P(6,2,4,8,'#e8e8ef');L(6,9,2,14,'#8a8f98');L(10,9,14,14,'#8a8f98');P(1,14,3,1,'#cfd3da');P(12,14,3,1,'#cfd3da')},
 kreisel:()=>{O(8,8,6,'#cfd3da');L(2,8,14,8,'#a98bff');L(8,2,8,14,'#a98bff');D(8,8,2.5,'#f2c14e');px(8,8,'#fff')},
 daempfer:()=>{P(6,1,4,4,'#8a8f98');for(let i=0;i<4;i++)L(4,6+i*2,12,7+i*2,'#cfd3da');P(6,13,4,3,'#8a8f98')},
 rumpf:()=>{P(4,2,8,12,'#8a8f98');P(4,2,8,1,'#cfd3da');for(let i=0;i<3;i++)P(5,4+i*4,6,1,'#5a5f70');px(5,3,'#fff');px(10,3,'#fff')},
 klingel:()=>bellDraw(8,12,null,0,0,2),
 rabatt:()=>{P(3,4,10,8,'#f2c14e');px(4,5,'#1b1208');L(6,11,10,5,'#7a3a2a');P(6,6,2,2,'#7a3a2a');P(9,9,2,2,'#7a3a2a')}
};
/* Symbole für die Oberfläche (16×16): ersetzen Wörter in Menüs und Knöpfen */
const IK='#1b1208',IW='#f3e6d0';
Object.assign(ICO,{
 weiter:()=>{for(let i=0;i<6;i++)P(5+i,2+i,1,12-i*2,IK);px(6,4,'#5a3a12')},
 ende:()=>{P(3,1,2,14,'#cfd3da');P(3,14,4,1,'#8a8f98');for(let y=0;y<3;y++)for(let x=0;x<4;x++)P(5+x*2,2+y*2,2,2,(x+y)%2?IK:IW);P(5,8,8,1,'#8a8f98')},
 tonan:()=>{P(1,6,3,4,IW);P(4,5,1,6,IW);P(5,4,1,8,IW);P(6,3,1,10,IW);P(7,2,1,12,IW);P(9,7,1,2,'#3fbfae');P(11,5,1,6,'#3fbfae');px(10,6,'#3fbfae');px(10,9,'#3fbfae');P(13,3,1,10,'#3fbfae');px(12,3,'#3fbfae');px(12,12,'#3fbfae');px(11,2,'#3fbfae');px(11,13,'#3fbfae')},
 tonaus:()=>{P(1,6,3,4,'#bba98f');P(4,5,1,6,'#bba98f');P(5,4,1,8,'#bba98f');P(6,3,1,10,'#bba98f');P(7,2,1,12,'#bba98f');for(let i=0;i<5;i++){P(9+i,5+i,2,1,'#ff7a6a');P(13-i,5+i,2,1,'#ff7a6a')}},
 nochmal:()=>{for(let i=0;i<22;i++){const a=-.6+i/22*TAU*.82;P(8+Math.cos(a)*5.2-.5,8+Math.sin(a)*5.2-.5,2,2,IK)}P(11,1,4,2,IK);P(13,1,2,5,IK)},
 werk:()=>{L(3,13,10,6,'#8a8f98');L(4,13,11,6,'#8a8f98');L(3,12,10,5,'#cfd3da');P(9,2,5,5,'#cfd3da');P(10,1,3,1,'#cfd3da');P(11,3,2,2,IK);P(12,2,2,1,IK);L(13,13,6,6,'#b0703a');L(12,13,5,6,'#8a5a30');P(2,2,6,3,'#8a8f98');P(2,2,6,1,'#cfd3da');P(4,5,2,2,'#8a8f98')},
 heim:()=>{for(let i=0;i<7;i++)P(8-i,1+i,2*i+1,1,'#e57a33');P(3,8,11,6,'#8a6a5a');P(7,10,3,4,IK);P(4,9,2,2,'#ffd27a');P(11,2,2,4,'#5a4a42');P(2,14,13,1,'#4a3020')},
 kiste:()=>{P(1,5,14,10,'#2a1608');P(2,6,12,8,'#8a5a30');P(2,9,12,1,'#6a4220');P(2,12,12,1,'#6a4220');P(2,6,2,8,'#9aa0aa');P(12,6,2,8,'#9aa0aa');P(0,2,16,4,'#2a1608');P(1,3,14,2,'#9aa0aa');P(7,7,2,3,'#d8a845');px(8,9,IK)},
 pokal:()=>{P(4,1,8,7,'#f2c14e');P(2,2,2,1,'#c8901c');P(1,3,1,3,'#c8901c');P(2,6,2,1,'#c8901c');P(12,2,2,1,'#c8901c');P(14,3,1,3,'#c8901c');P(12,6,2,1,'#c8901c');P(5,2,1,4,'#fff3b0');P(5,8,6,1,'#c8901c');P(7,9,2,3,'#c8901c');P(4,12,8,3,'#8a5a30');P(4,12,8,1,'#b0703a')},
 teil:()=>{for(let i=0;i<8;i++){const a=i/8*TAU+.2;P(8+Math.cos(a)*6-1,8+Math.sin(a)*6-1,3,3,'#3fbfae')}D(8,8,5,'#3fbfae');D(8,8,4,'#2a9a8a');D(8,8,2,IK);px(5,5,'#9ff');px(6,4,'#9ff')},
 stern:()=>{g.fillStyle='#f2c14e';g.beginPath();[[8,0],[10,5],[16,6],[11,10],[13,16],[8,12],[3,16],[5,10],[0,6],[6,5]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();P(7,4,2,3,'#fff3b0')},
 xp:()=>{P(1,3,14,10,'#4a2f88');P(1,3,14,1,'#a98bff');P(1,12,14,1,'#2a1a58');L(3,5,6,10,'#fff');L(6,5,3,10,'#fff');P(8,5,1,6,'#fff');P(9,5,3,1,'#fff');P(9,8,3,1,'#fff');P(12,6,1,2,'#fff')},
 rad:()=>{O(4,11,3.2,'#cfd3da');O(12,11,3.2,'#cfd3da');px(4,11,'#8a8f98');px(12,11,'#8a8f98');L(4,11,7,6,'#e57a33');L(7,6,12,6,'#e57a33');L(4,11,9,11,'#e57a33');L(9,11,12,6,'#e57a33');L(9,11,7,6,'#e57a33');L(12,11,11,3,'#cfd3da');P(10,3,3,1,'#cfd3da');P(5,5,4,1,'#5a3a28')},
 paket:()=>{P(2,4,12,10,'#c8884a');P(2,4,12,2,'#e0a868');P(7,4,2,10,'#7a4a22');P(2,8,12,1,'#a86a32');P(9,1,1,3,'#7a4a22');P(6,1,1,3,'#7a4a22');P(6,1,4,1,'#7a4a22')},
 paketk:()=>{P(2,6,12,8,'#a8784a');P(2,6,5,2,'#c8986a');L(2,6,7,3,'#c8986a');L(14,6,10,2,'#c8986a');P(7,6,2,8,'#6a3a12');L(6,9,10,13,'#e04848');L(10,9,6,13,'#e04848')},
 weite:()=>{P(1,7,11,2,IW);for(let i=0;i<4;i++)P(11+i,4+i,1,8-i*2,IW);P(1,5,1,6,'#bba98f')},
 hoehe:()=>{P(7,5,2,10,IW);for(let i=0;i<4;i++)P(7-i,1+i,2+2*i,1,IW);P(4,14,8,1,'#bba98f')},
 salto:()=>{for(let i=0;i<20;i++){const a=.4+i/20*TAU*.8;P(8+Math.cos(a)*5-.5,8+Math.sin(a)*5-.5,2,2,'#a98bff')}P(11,11,4,2,'#a98bff');P(13,9,2,4,'#a98bff');P(7,7,2,2,'#e57a33')},
 spiegel:()=>{P(4,1,8,13,'#b0703a');P(3,2,10,11,'#b0703a');P(5,2,6,11,'#9ad8e8');P(4,3,8,9,'#9ad8e8');P(6,3,1,4,'#fff');P(7,3,1,2,'#fff');P(9,9,1,2,'#d8f4ff');P(6,14,4,1,'#8a5a30');P(4,15,8,1,'#5a3a28')},
 story:()=>{P(1,6,14,9,'#2a2630');P(2,7,12,7,IW);P(4,9,3,3,'#e57a33');P(9,9,3,3,'#3fbfae');P(1,2,14,3,IW);for(let i=0;i<4;i++)P(2+i*4,2,2,3,'#2a2630');P(1,5,14,1,'#2a2630')},
 voll:()=>{const c=IW;P(1,1,5,2,c);P(1,1,2,5,c);P(10,1,5,2,c);P(13,1,2,5,c);P(1,13,5,2,c);P(1,10,2,5,c);P(10,13,5,2,c);P(13,10,2,5,c);P(6,6,4,4,'#bba98f')},
 muell:()=>{P(2,3,12,2,'#cfd3da');P(6,1,4,2,'#cfd3da');P(3,5,10,10,'#8a8f98');for(let x=5;x<12;x+=3)P(x,7,1,6,'#4a4a58');P(3,14,10,1,'#5a5f70')},
 mond:()=>{D(8,8,6.5,'#e8e0c8');g.globalCompositeOperation='destination-out';D(11,5,5,'#000');g.globalCompositeOperation='source-over';px(4,9,'#bba98f');px(6,12,'#bba98f')},
 ely:()=>{P(2,9,12,3,'#6a4a3a');P(4,12,8,2,'#4a3a3a');P(6,14,4,1,'#4a3a3a');P(4,5,2,4,IW);P(7,2,2,7,IW);P(10,4,2,5,IW);px(7,1,'#f2c14e');P(1,8,14,1,'#d8a845')},
 anziehen:()=>{P(4,3,8,11,'#3fbfae');P(1,4,3,6,'#3fbfae');P(12,4,3,6,'#3fbfae');P(6,3,4,2,IK);P(4,13,8,1,'#2a9a8a');P(5,5,1,7,'#9ff')},
 zurueck:()=>{P(5,7,10,3,IW);for(let i=0;i<5;i++)P(1+i,8-i,1,1+i*2,IW)},
 haken:()=>{for(let i=0;i<4;i++)P(2+i,7+i,2,2,IK);for(let i=0;i<8;i++)P(6+i,10-i,2,2,IK)},
 wuerfel:()=>{P(2,2,12,12,IK);P(3,3,10,10,IW);P(3,12,10,1,'#bba98f');for(const[x,y]of[[4,4],[10,4],[7,7],[4,10],[10,10]])P(x,y,2,2,IK)},
 buegel:()=>{P(7,1,2,1,'#cfd3da');P(9,2,1,2,'#cfd3da');P(7,4,2,1,'#cfd3da');for(let i=0;i<7;i++){P(7-i,5+i,1,1,'#cfd3da');P(8+i,5+i,1,1,'#cfd3da')}P(1,12,14,1,'#cfd3da');P(3,13,10,2,'#3fbfae')},
 haare:()=>{P(3,5,10,9,'#f0c8a0');P(2,2,12,5,'#8a4a22');P(2,6,2,5,'#8a4a22');P(12,6,2,5,'#8a4a22');P(4,1,8,1,'#8a4a22');P(5,2,3,1,'#b06a32');P(6,9,1,1,IK);P(9,9,1,1,IK)},
 gesicht:()=>{P(3,2,10,12,'#f0c8a0');P(3,13,10,1,'#c8986a');P(5,6,2,2,IK);P(9,6,2,2,IK);P(6,10,4,1,'#a04030');P(5,9,1,1,'#a04030');P(10,9,1,1,'#a04030')},
 hose:()=>{P(3,2,10,4,'#4a6ab0');P(3,6,4,9,'#4a6ab0');P(9,6,4,9,'#4a6ab0');P(3,2,10,1,'#2a3a70');P(7,6,2,1,'#2a3a70');P(4,7,1,6,'#6a8ad0')},
 extra:()=>{P(2,3,12,4,'#e04848');P(2,3,12,1,'#ff7a6a');P(9,7,3,8,'#e04848');P(10,7,1,8,'#a02838');P(9,14,3,1,'#ff7a6a')},
 haut:()=>{for(const[i,c]of[[0,'#f0c8a0'],[1,'#c8946a'],[2,'#8a5a3a'],[3,'#4a2f20']])P(1+(i%2)*7,1+(i>>1)*7,7,7,c)},
 kopf:()=>{P(2,9,12,3,'#8a5a30');P(4,3,8,7,'#a8703a');P(4,3,8,1,'#c8904a');P(4,8,8,1,'#e04848');P(2,11,12,1,'#5a3a22')},
 hals:()=>{P(3,4,10,4,'#3fbfae');P(3,4,10,1,'#9ff');P(9,8,3,7,'#3fbfae');P(10,8,1,7,'#2a9a8a');P(6,4,4,2,'#2a9a8a')},
 ruecken:()=>{P(3,3,10,12,'#8a6a3a');P(3,3,10,2,'#a8884a');P(5,8,6,5,'#6a4a22');P(7,9,2,1,'#d8a845');P(5,1,6,2,'#5a3a22');P(6,2,4,1,'#8a6a3a')},
 ablegen:()=>{P(4,3,8,10,'#bba98f');P(1,4,3,5,'#bba98f');P(12,4,3,5,'#bba98f');P(6,3,4,2,IK);P(8,10,8,4,IK);P(9,11,6,2,'#ff7a6a')},
 haken2:()=>{for(let i=0;i<4;i++)P(2+i,7+i,2,2,'#3fbfae');for(let i=0;i<8;i++)P(6+i,10-i,2,2,'#3fbfae')},
 stift:()=>{for(let i=0;i<9;i++)P(3+i,12-i,3,2,'#f2c14e');P(2,13,2,2,'#f0c8a0');px(1,14,IK);P(12,2,2,2,'#e04848')},
 schloss:()=>{O(8,5,3.5,'#cfd3da');O(8,5,2.6,'#cfd3da');P(3,7,10,8,'#d8a845');P(3,7,10,1,'#f2c14e');P(7,9,2,4,IK)},
 hand:()=>{P(5,2,2,8,IW);P(7,5,2,5,IW);P(9,6,2,4,IW);P(11,7,2,4,IW);P(3,8,2,3,IW);P(4,10,9,4,IW);P(5,14,7,1,'#bba98f')},
});
const icoC={};
const icoImg=(k,cls='ii')=>`<img class="${cls}" src="${icon(k)}" alt="">`;
const icon=id=>icoC[id]||(icoC[id]=mk(16,16,ICO[id]||(()=>{})).toDataURL());
const coinIco=()=>icoC.coin||(icoC.coin=mk(8,8,()=>coin(4,4,0)).toDataURL());
const lockIco=()=>icoC.lock||(icoC.lock=mk(8,8,()=>{O(4,3,2,'#bba98f');P(1,4,7,4,'#bba98f');px(4,5,'#1b1208')}).toDataURL());
function showShop(tab){const op=ui.querySelector('.shop .list'),sy=mode==='shop'&&op&&(tab==null||+tab===shopTab)?op.scrollTop:0;if(tab!=null)shopTab=+tab;mode='shop';setTouch('');
 const items=U.filter(u=>u.br==shopTab),tiers=[...new Set(items.map(u=>TIER[u.id]))].sort((a,b)=>a-b);
 const card=u=>{const st=uv(u.id),max=u.c.length,done=st>=max,rq=done?[]:reqs(u,st),ok=rq.every(r=>r[0]),cost=done?0:price(u,st),can=!done&&ok&&S.coins>=cost,cls=done?'done':!ok?'lock':can?'buy':'poor';
  return `<article class="up ${cls}"><img class="ic" src="${icon(u.id)}" alt=""><div class="tx"><b>${esc(u.n)}</b><p>${esc(u.d)}</p>${rq.filter(r=>!r[0]).map(r=>`<span class="chip no"><img src="${lockIco()}" alt="">${esc(r[1])}</span>`).join('')}</div>
  <div class="ft">${max>1?`<span class="pips" aria-label="Stufe ${st} von ${max}">${u.c.map((_,i)=>`<i class="${i<st?'on':''}"></i>`).join('')}</span>`:'<span></span>'}${done?`<span class="ok" title="Eingebaut">${icoImg('haken2')}</span>`:`<button class="b buyb" data-a="buy" data-v="${u.id}" ${can?'':'disabled'} aria-label="${esc(u.n)} kaufen für ${cost} Münzen"><img src="${coinIco()}" alt="">${cost}</button>`}</div>
  ${!done&&ok&&!can?`<div class="miss rl" title="Es fehlen ${cost-S.coins} Münzen"><img class="ii" src="${coinIco()}" alt="">−${cost-S.coins}</div>`:''}</article>`};
 const body=tiers.map(t=>`<div class="tier">${items.filter(u=>TIER[u.id]==t).map(card).join('')}</div>`).join('<div class="link"></div>');
 const hp=['h1','h2','h3','h4','h5'].filter(uv).length;
 setUI(`<div class="panel shop" style="--bc:${BC[shopTab]}"><header class="sh"><h2>Werkstatt</h2><span class="purse"><img src="${coinIco()}" alt=""> ${S.coins}<span class="teal"> · <img src="${icon('teil')}" alt="" title="Seltene Teile"> ${S.found}</span></span>${ib('hub','zurueck','Zurück','g zur')}</header>
 <nav class="tabs">${BR.map((b,i)=>`<button class="b tab" style="--bc:${BC[i]}" data-a="shop" data-v="${i}" aria-pressed="${i==shopTab}" title="${b}" aria-label="${b}"><img src="${icon(['rad','drohne','h3','magnet','rtank'][i])}" alt=""></button>`).join('')}</nav>
 <div class="list">${shopTab==4&&!uv('ely')?`<p class="hint">Die Rakete wartet in Elysium. Flieg erst mit dem Gleiter hoch.</p>`:''}${shopTab==2?`<p class="hint">Bauplan: ${hp}/5 Teile eingebaut. Kauf sie der Reihe nach. Schon das Gestell reicht für erste Flüge.</p>`:''}${body}</div></div>`);
 const np=ui.querySelector('.shop .list');if(np)np.scrollTop=sy;const f=ui.querySelector(`.tab[aria-pressed=true]`);if(f)f.focus({preventScroll:true})}
A('shop',showShop);
A('buy',id=>{const u=U.find(x=>x.id==id),st=uv(id);if(st>=u.c.length)return;const c=price(u,st);if(S.coins<c||!reqs(u,st).every(r=>r[0]))return snd('no');S.coins-=c;S.u[id]=st+1;save();snd('buy');
 if(id==='drohne')return playStories([2],()=>showShop(1));if(id==='h1')return playStories([3],showHub);showShop()});
