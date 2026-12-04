// Balance-Bots: spielen Fahrrad und Gleitflug ohne Grafik durch und prüfen grobe Grenzen.
// Langsamer als der Smoke-Test, deshalb ein eigener Befehl: npm run test:bots
import {open} from './harness.mjs';
const {browser,errors,X}=await open({noLoop:true});
const fails=[];const expect=(ok,msg)=>{if(!ok)fails.push(msg);console.log((ok?'  ok   ':'  FAIL ')+msg)};
await X('S.started=true');
// Fahrrad: einfacher Bot hält das Rad parallel zum Boden
const bike=JSON.parse(await X(`(()=>{const out=[];for(let k=0;k<6;k++){startBike(0);R.puste=999;
 for(let fr=0;fr<120*120;fr++){const[Rw,Fw]=R.pts;const a=Math.atan2(Fw.y-Rw.y,Fw.x-Rw.x),s=Math.atan2(gs(Rw.x),1),ag=R.gr[0]||R.gr[1];
  if(!ag){K.right=false;K.left=false}else{K.right=(a-s)>-0.5;K.left=(a-s)<-0.8}
  if(R.endMsg)break;R.cam.x=R.pts[0].x-100;genAhead();stepBike(DT)}out.push(R.dist)}K.right=K.left=false;return JSON.stringify(out)})()`));
console.log('Fahrrad (m):',bike.join(', '));
expect(Math.max(...bike)>=150,'Fahrrad-Bot schafft mindestens einmal 150 m');
// Gleiter: Bot mit verschiedenen Ausbaustufen
const glide=async u=>JSON.parse(await X(`(()=>{S.u=${JSON.stringify(u)};startGlide();let n=0;
 while(mode==='glide'&&n<120*150){const r=R;if(r.launched&&!r.over){const tgt=r.steam>0?.55:(r.v>95?.3:r.v<70?-.25:0),d=tgt-r.a;K.up=d>.05;K.down=d<-.05;K.right=true}stepGlide(1/120);n++}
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
await browser.close();
if(errors.length){console.error('JS-Fehler:\n  '+errors.join('\n  '));process.exit(1)}
if(fails.length){console.error(fails.length+' Prüfung(en) fehlgeschlagen');process.exit(1)}
console.log('Bots ok.');
