// Balance-Bots: spielen alle Minispiele ohne Grafik durch und prüfen grobe Grenzen.
// Langsamer als der Smoke-Test, deshalb ein eigener Befehl: npm run test:bots
//
// Zwei Sorten Bots:
// - Profi-Bots reagieren sofort und exakt. Sie zeigen nur, dass etwas schaffbar ist.
// - Menschliche Bots reagieren mit Verzögerung (MENSCH Frames = 0,25 s), zittern und
//   korrigieren schwächer. Dazu kommen Gegenproben: Wer nichts Sinnvolles tut, darf
//   nicht gewinnen. So fällt auf, wenn ein Spiel zu schwer oder zu leicht wird.
// Viele Spiele würfeln (Math.random), deshalb zählen die Menschen-Proben Quoten.
// Der Zufall hat einen festen Startwert: Fällt ein Bot durch, liegt es an einer Änderung,
// nicht am Würfelglück. SEED=<Zahl> npm run test:bots probiert einen anderen Verlauf aus.
import {open} from './harness.mjs';
const {browser,errors,X}=await open({noLoop:true,seed:1});
const fails=[];const expect=(ok,msg)=>{if(!ok)fails.push(msg);console.log((ok?'  ok   ':'  FAIL ')+msg)};
await X('S.started=true');
const MENSCH=30;
// Fahrrad: einfacher Bot hält das Rad parallel zum Boden
const bike=JSON.parse(await X(`(()=>{const out=[];for(let k=0;k<6;k++){startBike(0);R.puste=999;
 for(let fr=0;fr<120*120;fr++){const[Rw,Fw]=R.pts;const a=Math.atan2(Fw.y-Rw.y,Fw.x-Rw.x),s=Math.atan2(gs(Rw.x),1),ag=R.gr[0]||R.gr[1];
  if(!ag){K.right=false;K.left=false}else{K.right=(a-s)>-0.5;K.left=(a-s)<-0.8}
  if(R.endMsg)break;R.cam.x=R.pts[0].x-100;genAhead();stepBike(DT)}out.push(R.dist)}K.right=K.left=false;return JSON.stringify(out)})()`));
console.log('Fahrrad (m):',bike.join(', '));
expect(Math.max(...bike)>=150,'Fahrrad-Bot schafft mindestens einmal 150 m');
// Gleiter: Bot mit verschiedenen Ausbaustufen
const glide=async u=>JSON.parse(await X(`(()=>{S.u=${JSON.stringify(u)};startGlide();let n=0;
 while(mode==='glide'&&n<120*150){const r=R;if(!r.launched){K.left=r.ph=='charge'&&r.q<1;K.up=r.ph=='roll'&&(r.x-r.xs)/(-r.xs)>.88}if(r.launched&&!r.over){K.left=false;const tgt=r.steam>0?.55:(r.v>95?.3:r.v<70?-.25:0),d=tgt-r.a;K.up=d>.05;K.down=d<-.05;K.right=true}stepGlide(1/120);n++}
 K.up=K.down=K.right=false;return JSON.stringify({x:Math.round(R.x/10),h:Math.round(R.maxY/10)})})()`));
const g0=await glide({h1:1}),gMax=await glide({h1:1,rampe:3,h2:1,h3:1,h4:1,h5:1,ztank:2});
console.log('Gleiter Basis:',g0,' Gleiter voll:',gMax);
expect(g0.x>=15,'Gleiter mit Gestell fliegt mindestens 15 m weit');
expect(gMax.h>=65,'Voll ausgebauter Gleiter erreicht die Höhe von Elysium (65 m)');
// Drohne: Autopilot liefert die ersten Aufträge mit dem Basis-Akku
const dr=JSON.parse(await X(`(()=>{S.u={drohne:1};S.dmd=[];S.dsec=[];startDrone();const r=R;let n=0,wp=null;
 const ap=(tx,ty)=>{const d=r.D,vx=(d.x-d.px)/DT,vy=(d.y-d.py)/DT;DS.roll=clamp((tx-d.x)*.02-vx*.025,-1,1);DS.thr=clamp((d.y-ty)*.04-vy*.01,-1,1);return Math.abs(tx-d.x)<6&&Math.abs(ty-d.y)<8};
 let ph=0;while(mode==='drone'&&n<120*90&&r.jobs<2){let pk=r.carry,tx,ty;
  if(!pk){const o=r.pks.find(p=>!p.done&&!p.broken);if(!o)break;tx=o.x;ty=ph?o.y-20:Math.min(o.y,DLOC.pad.y)-80;if(ph==0&&ap(tx,ty))ph=1;else if(ph)ap(tx,ty)}
  else{const L_=DLOC[pk.m.to];ph=0;const near=Math.abs(r.D.x-L_.x)<8;ap(L_.x,near?L_.y-ropeL()-2:Math.min(L_.y,250)-80)}
  stepDrone(DT);n++}
 DS.thr=DS.roll=0;return JSON.stringify({jobs:r.jobs,pay:r.pay,bat:Math.round(r.bat),h:r.hearts,s:Math.round(n/120)})})()`));
console.log('Drohne:',dr);
expect(dr.jobs>=2,'Drohnen-Bot liefert mit Basis-Akku zwei Aufträge');
// Rakete: Bot wirft Stufen perfekt ab und landet auf der x3-Zone
const rk=JSON.parse(await X(`(()=>{S.u={};startFly('rocket');const r=R;let n=0;
 while(mode==='fly'&&n<120*90&&!(r.L&&r.L.done)){K.up=false;DS.thr=0;DS.roll=0;DS.py=0;
  if(r.ph=='launch'){const b=r.b,q=r.h>LQ[0]&&r.h<LQ[1];DS.thr=q?.55:.85;DS.roll=clamp(-(b.x*2.5+b.vx*.8),-1,1);DS.py=clamp(-(b.y*2.5+b.vy*.8),-1,1)}
  if(r.ph=='land'){const L_=r.L,p=MPADS[2],dx=p.x+p.w/2-L_.x,ty=p.y-14-(Math.abs(dx)>6?70:0);
   const wantVx=clamp(dx*.4,-75,75),wantA=Math.abs(dx)>6||Math.abs(L_.vx)>3?clamp((wantVx-L_.vx)*.03,-.6,.6):0;DS.roll=clamp((wantA-L_.a)*4,-1,1);
   const wantVy=clamp((ty-L_.y)*.4,-30,Math.abs(dx)>6?20:10);DS.thr=clamp((L_.vy-wantVy)*.2+.41/Math.max(.5,Math.cos(L_.a)),0,1)}
  stepFly(DT);n++}
 DS.thr=DS.roll=0;K.up=false;return JSON.stringify({win:r.win,pad:r.pad,fuel:Math.round(r.fuel),msg:r.endMsg,hull:+r.hull.toFixed(2),bonus:r.bonus,s:Math.round(n/120)})})()`));
console.log('Rakete:',rk);
expect(rk.win&&rk.pad==2,'Raketen-Bot startet stabil und landet ohne Upgrades auf der x3-Zone');

// ---------- Menschliche Bots und Gegenproben ----------
// Fahrrad: Mensch mit Verzögerung kommt ein Stück weit, Dauergas überschlägt sich sofort
const bikeH=async(gas,del)=>JSON.parse(await X(`(()=>{const out=[];for(let k=0;k<6;k++){startBike(0);R.puste=999;const q=[];
 for(let fr=0;fr<120*120;fr++){const[Rw,Fw]=R.pts;const a=Math.atan2(Fw.y-Rw.y,Fw.x-Rw.x),s=Math.atan2(gs(Rw.x),1),ag=R.gr[0]||R.gr[1];
  const w=${gas}?[true,false]:!ag?[false,false]:[(a-s)>-0.5,(a-s)<-0.8];
  q.push(w);const u=q.length>${del}?q.shift():[false,false];K.right=u[0];K.left=u[1];
  if(R.endMsg)break;R.cam.x=R.pts[0].x-100;genAhead();stepBike(DT)}out.push(Math.round(R.dist))}K.right=K.left=false;return JSON.stringify(out)})()`));
const bikeM=await bikeH(false,MENSCH),bikeG=await bikeH(true,0);
console.log('Fahrrad Mensch (m):',bikeM.join(', '),' Dauergas (m):',bikeG.join(', '));
expect(Math.max(...bikeM)>=100,'Fahrrad: menschlicher Bot schafft mindestens einmal 100 m');
expect(Math.max(...bikeG)<=30,'Fahrrad: Dauergas ohne Ausbalancieren endet nach höchstens 30 m');
// Gleiter: Mensch mit vollem Ausbau erreicht Elysiums Höhe, mit Basis-Gestell nicht
const glideH=async u=>JSON.parse(await X(`(()=>{S.u=${JSON.stringify(u)};startGlide();let n=0;const q=[];
 while(mode==='glide'&&n<120*150){const r=R;let w=[false,false,false];if(!r.launched){K.left=r.ph=='charge'&&r.q<.9;w=[r.ph=='roll'&&(r.x-r.xs)/(-r.xs)>.7,false,false]}if(r.launched&&!r.over){K.left=false;const tgt=r.steam>0?.55:(r.v>95?.3:r.v<70?-.25:0),d=tgt-r.a;w=[d>.05,d<-.05,true]}
  q.push(w);const x=q.length>MENSCH_?q.shift():[false,false,false];K.up=x[0];K.down=x[1];K.right=x[2];stepGlide(1/120);n++}
 K.up=K.down=K.right=false;return JSON.stringify({x:Math.round(R.x/10),h:Math.round(R.maxY/10)})})()`.replace('MENSCH_',MENSCH)));
const gM0=await glideH({h1:1}),gMm=await glideH({h1:1,rampe:3,h2:1,h3:1,h4:1,h5:1,ztank:2});
console.log('Gleiter Mensch Basis:',gM0,' voll:',gMm);
expect(gMm.h>=65,'Gleiter: menschlicher Bot erreicht voll ausgebaut die Höhe von Elysium');
expect(gM0.h<65,'Gleiter: mit Basis-Gestell ist Elysium noch nicht erreichbar');
// Drohne: Mensch mit Verzögerung, Zittern und schwächerer Korrektur liefert zwei Aufträge
const drM=JSON.parse(await X(`(()=>{S.u={drohne:1};S.dmd=[];S.dsec=[];startDrone();const r=R;let n=0;const q=[];
 const ap=(tx,ty)=>{const d=r.D,vx=(d.x-d.px)/DT,vy=(d.y-d.py)/DT;q.push([clamp((tx-d.x)*.016-vx*.025,-1,1)+rnd(-.15,.15),clamp((d.y-ty)*.032-vy*.01,-1,1)+rnd(-.15,.15)]);
  const u=q.length>${MENSCH}?q.shift():[0,0];DS.roll=clamp(u[0],-1,1);DS.thr=clamp(u[1],-1,1);return Math.abs(tx-d.x)<6&&Math.abs(ty-d.y)<8};
 let ph=0;while(mode==='drone'&&n<120*120&&r.jobs<2){let pk=r.carry,tx,ty;
  if(!pk){const o=r.pks.find(p=>!p.done&&!p.broken);if(!o)break;tx=o.x;ty=ph?o.y-20:Math.min(o.y,DLOC.pad.y)-80;if(ph==0&&ap(tx,ty))ph=1;else if(ph)ap(tx,ty)}
  else{const L_=DLOC[pk.m.to];ph=0;const near=Math.abs(r.D.x-L_.x)<8;ap(L_.x,near?L_.y-ropeL()-2:Math.min(L_.y,250)-80)}
  stepDrone(DT);n++}
 DS.thr=DS.roll=0;return JSON.stringify({jobs:r.jobs,h:r.hearts,s:Math.round(n/120)})})()`));
console.log('Drohne Mensch:',drM);
expect(drM.jobs>=2,'Drohne: menschlicher Bot liefert mit Basis-Akku zwei Aufträge');
// Rakete, Start: Mensch hält den Ball meist stabil, ohne Gegensteuern zerlegt es die Rakete meist
const launchH=async(kind,n)=>JSON.parse(await X(`(()=>{let ok=0;for(let k=0;k<${n};k++){S.u={};startFly('rocket');const r=R;let f=0;const q=[];
 while(mode==='fly'&&f<120*90&&r.ph=='launch'&&!r.over){const b=r.b,Q=r.h>LQ[0]&&r.h<LQ[1];
  let w={t:Q?.55:.85,x:-(b.x*2.5+b.vx*.8)*.6+rnd(-.3,.3),y:-(b.y*2.5+b.vy*.8)*.6+rnd(-.3,.3)};if('${kind}'=='idle')w={t:.85,x:0,y:0};
  q.push(w);const u=q.length>${MENSCH}?q.shift():{t:.85,x:0,y:0};DS.thr=u.t;DS.roll=clamp(u.x,-1,1);DS.py=clamp(u.y,-1,1);stepFly(DT);f++}
 if(r.ph!='launch')ok++}DS.thr=DS.roll=DS.py=0;return ok})()`));
const lM=await launchH('mensch',30),lI=await launchH('idle',30);
console.log(`Raketenstart Mensch: ${lM}/30 im All, ohne Gegensteuern: ${lI}/30`);
expect(lM>=24,'Raketenstart: menschlicher Bot kommt in mindestens 24 von 30 Starts ins All');
// Stand 12/2026: ohne Gegensteuern schaffen es etwa 45 %. Die Grenze fängt ab, dass es noch leichter wird.
expect(lI<=21,'Raketenstart: ohne Gegensteuern kommen höchstens 21 von 30 Starts ins All');
// Rakete, Landung: Mensch mit Verzögerung und weicherer Lageregelung. Stand 12/2026: etwa jede dritte Landung klappt.
const landM=JSON.parse(await X(`(()=>{let ok=0;for(let k=0;k<30;k++){S.u={};startFly('rocket');const r=R;let f=0;const q=[];
 while(mode==='fly'&&f<120*90&&!(r.L&&r.L.done)&&!r.over){DS.thr=0;DS.roll=0;DS.py=0;
  if(r.ph=='launch'){const b=r.b,Q=r.h>LQ[0]&&r.h<LQ[1];DS.thr=Q?.55:.85;DS.roll=clamp(-(b.x*2.5+b.vx*.8),-1,1);DS.py=clamp(-(b.y*2.5+b.vy*.8),-1,1)}
  if(r.ph=='land'){const L_=r.L,p=MPADS[2],dx=p.x+p.w/2-L_.x,ty=p.y-14-(Math.abs(dx)>6?70:0);
   const wantVx=clamp(dx*.4,-75,75),wantA=Math.abs(dx)>6||Math.abs(L_.vx)>3?clamp((wantVx-L_.vx)*.03,-.6,.6):0,wantVy=clamp((ty-L_.y)*.4,-30,Math.abs(dx)>6?20:10);
   q.push([clamp((wantA-L_.a)*1.5,-1,1)+rnd(-.2,.2),clamp((L_.vy-wantVy)*.2+.41/Math.max(.5,Math.cos(L_.a)),0,1)+rnd(-.1,.1)]);
   const u=q.length>25?q.shift():[0,.4];DS.roll=clamp(u[0],-1,1);DS.thr=clamp(u[1],0,1)}
  stepFly(DT);f++}
 if(r.win)ok++}DS.thr=DS.roll=0;return ok})()`));
console.log(`Mondlandung Mensch: ${landM}/30`);
expect(landM>=5,'Mondlandung: menschlicher Bot landet in mindestens 5 von 30 Versuchen');
await browser.close();
if(errors.length){console.error('JS-Fehler:\n  '+errors.join('\n  '));process.exit(1)}
if(fails.length){console.error(fails.length+' Prüfung(en) fehlgeschlagen');process.exit(1)}
console.log('Bots ok.');
