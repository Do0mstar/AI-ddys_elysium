/* ---------- Hauptschleife ---------- */
const DT=1/120;let last=0,T=0,acc=0;
function frame(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;T+=dt;sceneT+=dt;g=ctx;
 if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide'){acc+=dt;let n=0;while(acc>=DT&&n++<8){(mode==='bike'?stepBike:mode==='drone'?stepDrone:mode==='glide'?stepGlide:stepFly)(DT);acc-=DT;if(mode!=='bike'&&mode!=='drone'&&mode!=='fly'&&mode!=='glide')break}}else acc=0;
 if(mode==='story'&&ST&&(SCN[ST.i].dur?ST.lt>SCN[ST.i].dur[ST.l]:ST.lt>storyLine().length/40+3))storyNext();
 if(mode==='story'&&ST){ST.n+=dt*40;ST.lt+=dt;const el=document.getElementById('stx');if(el)el.textContent=storyLine().slice(0,Math.floor(ST.n))}
 if(R&&(mode==='bike'||mode==='pause'||mode==='result'||mode==='drone'||mode==='fly'||mode==='glide'))(R.k=='bike'?drawBike:R.k=='drone'?drawDroneRun:R.k=='glide'?drawGlide:drawFly)();
 else if(mode==='story'&&ST){P(0,0,W,H,'#1a1410');g.save();g.translate(0,SCN[ST.i].silent?0:-30);SCENEDRAW[ST.i](T);g.restore()}
 else if(mode==='title'){sceneNight(T);{const ln=['AI-DDYS','ELYSIUM'],sh=(T*.5%3)*10-4;ln.forEach((w,j)=>[...w].forEach((c,i)=>{const k=i+j*7,yy=18+j*20+Math.round(Math.sin(T*2.4-k*.45)*1.5);TX(c,14+i*16,yy,Math.abs(k-sh)<1?'#fff3b0':'#f2c14e','left',16)}))}}
 else if(mode==='crate')sceneCrate(T);
 else if(mode==='editor'){sceneWorkshop(T,1);P(0,0,W,H,'rgba(0,0,0,.35)');g.save();g.translate(70,160);g.scale(4,4);avatar(0,0,S.av,T);g.restore();TX(S.av.name,70,166,'#f3e6d0','center')}
 else sceneHub(T);
 if(mode!==lastMode){const pr=lastMode+'>'+mode,gm=/bike|drone|fly|glide/;if(!(lastMode==='pause'||mode==='pause'||mode==='result'&&gm.test(lastMode)||/^(hub|shop)>(hub|shop)$/.test(pr)))wipeT=0;lastMode=mode}
 if(mode==='story'&&ST&&ST.l!==lastShot){if(SCN[ST.i].silent&&ST.l>0)cutT=0;lastShot=ST.l}if(mode!=='story')lastShot=-1;
 wipeT+=dt;cutT+=dt;if(wipeT<.45){const p=wipeT/.45;for(let by=0;by<H;by+=10)for(let bx=0;bx<W;bx+=10){const h=hash(bx*.37+by*1.91);if(h>p*1.15-.05)P(bx,by,10,10,'#120c09')}}
 if(cutT<.25){g.globalAlpha=1-cutT/.25;P(0,0,W,H,'#000');g.globalAlpha=1}
 requestAnimationFrame(frame)}
let lastMode='title',wipeT=9,cutT=9,lastShot=-1;
showTitle();requestAnimationFrame(frame);
try{if('serviceWorker'in navigator&&window.top===window&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}