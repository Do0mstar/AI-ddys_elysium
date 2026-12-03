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
await browser.close();
if(errors.length){console.error('JS-Fehler:\n  '+errors.join('\n  '));process.exit(1)}
if(fails.length){console.error(fails.length+' Prüfung(en) fehlgeschlagen');process.exit(1)}
console.log('Bots ok.');
