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
const icoC={};
const icon=id=>icoC[id]||(icoC[id]=mk(16,16,ICO[id]||(()=>{})).toDataURL());
const coinIco=()=>icoC.coin||(icoC.coin=mk(8,8,()=>coin(4,4,0)).toDataURL());
const lockIco=()=>icoC.lock||(icoC.lock=mk(8,8,()=>{O(4,3,2,'#bba98f');P(1,4,7,4,'#bba98f');px(4,5,'#1b1208')}).toDataURL());
function showShop(tab){const op=ui.querySelector('.shop .list'),sy=mode==='shop'&&op&&(tab==null||+tab===shopTab)?op.scrollTop:0;if(tab!=null)shopTab=+tab;mode='shop';setTouch('');
 const items=U.filter(u=>u.br==shopTab),tiers=[...new Set(items.map(u=>TIER[u.id]))].sort((a,b)=>a-b);
 const card=u=>{const st=uv(u.id),max=u.c.length,done=st>=max,rq=done?[]:reqs(u,st),ok=rq.every(r=>r[0]),cost=done?0:price(u,st),can=!done&&ok&&S.coins>=cost,cls=done?'done':!ok?'lock':can?'buy':'poor';
  return `<article class="up ${cls}"><img class="ic" src="${icon(u.id)}" alt=""><div class="tx"><b>${esc(u.n)}</b><p>${esc(u.d)}</p>${rq.filter(r=>!r[0]).map(r=>`<span class="chip no"><img src="${lockIco()}" alt="">${esc(r[1])}</span>`).join('')}</div>
  <div class="ft">${max>1?`<span class="pips" aria-label="Stufe ${st} von ${max}">${u.c.map((_,i)=>`<i class="${i<st?'on':''}"></i>`).join('')}</span>`:'<span></span>'}${done?'<span class="ok">Eingebaut</span>':`<button class="b buyb" data-a="buy" data-v="${u.id}" ${can?'':'disabled'} aria-label="${esc(u.n)} kaufen für ${cost} Münzen"><img src="${coinIco()}" alt="">${cost}</button>`}</div>
  ${!done&&ok&&!can?`<div class="miss">Es fehlen ${cost-S.coins} Münzen</div>`:''}</article>`};
 const body=tiers.map(t=>`<div class="tier">${items.filter(u=>TIER[u.id]==t).map(card).join('')}</div>`).join('<div class="link"></div>');
 const hp=['h1','h2','h3','h4','h5'].filter(uv).length;
 setUI(`<div class="panel shop" style="--bc:${BC[shopTab]}"><header class="sh"><h2>Werkstatt</h2><span class="purse"><img src="${coinIco()}" alt=""> ${S.coins}<span class="teal"> · ${S.found} Teile</span></span><button class="b g" data-a="hub">Zurück</button></header>
 <nav class="tabs">${BR.map((b,i)=>`<button class="b tab" style="--bc:${BC[i]}" data-a="shop" data-v="${i}" aria-pressed="${i==shopTab}"><img src="${icon(['kette','drohne','h3','magnet','rtank'][i])}" alt="">${b}</button>`).join('')}</nav>
 <div class="list">${shopTab==4&&!uv('ely')?`<p class="hint">Die Rakete wartet in Elysium. Flieg erst mit dem Gleiter hoch.</p>`:''}${shopTab==2?`<p class="hint">Bauplan: ${hp}/5 Teile eingebaut. Kauf sie der Reihe nach. Schon das Gestell reicht für erste Flüge.</p>`:''}${body}</div></div>`);
 const np=ui.querySelector('.shop .list');if(np)np.scrollTop=sy;const f=ui.querySelector(`.tab[aria-pressed=true]`);if(f)f.focus({preventScroll:true})}
A('shop',showShop);
A('buy',id=>{const u=U.find(x=>x.id==id),st=uv(id);if(st>=u.c.length)return;const c=price(u,st);if(S.coins<c||!reqs(u,st).every(r=>r[0]))return snd('no');S.coins-=c;S.u[id]=st+1;save();snd('buy');
 if(id==='drohne')return playStories([2],()=>showShop(1));if(id==='h1')return playStories([3],showHub);showShop()});
