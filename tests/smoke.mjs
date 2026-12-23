// Smoke-Test: Jede Szene, jedes Menü und jedes Minispiel wird einmal angezeigt.
// Schlägt fehl, sobald im Browser ein JavaScript-Fehler auftritt.
// Screenshots landen in tests/out/ (zum Anschauen, nicht eingecheckt).
import {open,OUT} from './harness.mjs';
const {browser,page,errors,X}=await open();
const shot=async(name,ms=400)=>{await page.waitForTimeout(ms);await page.screenshot({path:OUT+name+'.png'})};
const click=a=>X(`document.querySelector('[data-a=${a}]').click()`);
const steps=[
 ['titel',''],
 ['editor','showEditor()'],
 ['hub','S.started=true;S.coins=500;S.best=[320,0,0];showHub()'],
 ['hub-tipp-fahrrad',async()=>{const b=await page.locator('#cv').boundingBox();await page.mouse.click(b.x+60/320*b.width,b.y+143/180*b.height);if(!(await X('!!document.querySelector("[data-a=ride]")')))throw new Error('Tipp aufs Fahrrad im Hub öffnet die Strecken nicht')}],
 ['hub',()=>click('hub')],
 ['strecken',()=>click('tracks')],
 ['werkstatt','showShop(0)'],
 ['werkstatt-gleiter','showShop(2)'],
 ['cheats','showHub();showCheats()'],
 ['alles-frei',()=>click('ch_all')],
 ['hub-voll','showHub()'],
 ['story-liste',()=>click('slist')],
 ...[0,1,2,3,4,5].flatMap(i=>SCN_SHOTS(i)),
 ['fahrrad','startBike(0);K.right=true'],
 ['fahrrad-pause','K.right=false;pause()'],
 ['fahrrad-ende','resume();R.over=.01;R.endMsg="Lauf beendet"',1500],
 ['strecke-2','startBike(2);K.right=true'],
 ['drohne','K.right=false;startDrone();K.up=true'],
 ['drohne-karte','for(const m of DMIS)for(const o of[m.f,m.to])if(!DLOC[o])throw new Error("Auftrag braucht Ort "+o+", die Tiled-Karte hat ihn nicht")'],
 ['drohne-scheinwerfer','K.up=false;{const L=(x,y)=>dLampAim({D:{x:0,y:0},carry:null,pks:[{x,y}]});if(!(L(300,0)<-.5&&L(-300,0)>.5&&Math.abs(L(0,200))<.01&&Math.abs(L(0,-200))<.01))throw new Error("Scheinwerfer zeigt nicht zum Ziel")}'],
 ['drohne-halle','K.up=false;Object.assign(R.D,{x:400,y:500,px:400,py:500});Object.assign(R.cam,{x:400-W/2,y:500-H/2})'],
 ['drohne-rohbau','Object.assign(R.D,{x:2035,y:330,px:2035,py:330});Object.assign(R.cam,{x:2035-W/2,y:330-H/2})'],
 ['gleiter-spannen','K.up=false;startGlide();K.left=true',1200],
 ['gleiter-ausklinken','K.left=false',700],
 ['gleiter','R.x=0;R.launched=true;R.v=R.v0;K.right=true'],
 ['gleiter-siedlung','K.right=false;const o=R.bz.find(o=>o.town);if(!o)throw new Error("Wäscheleine in der Siedlung fehlt");R.x=o.x-20;R.y=o.h-48;R.a=0;R.v=110',150],
 ['gleiter-booster','K.right=false;for(const k of ["line","bal","fan"]){const o=R.bz.find(o=>o.k==k);if(!o)throw new Error("Booster fehlt: "+k)}const o=R.bz.find(o=>o.k=="line");R.x=o.x-60;R.y=o.h+20;R.a=0'],
 ['rakete','K.right=false;startFly("rocket")',1800],
 ['rakete-max-q','DS.thr=.6;R.h=500'],
 ['rakete-stufentrennung','sepStage(R)',300],
 ['rakete-landung','DS.thr=.45;R.h=LH;R.ph="cruise";R.ct=3.55',900],
 ['rakete-ende','DS.thr=0;S.crates=2;R.over=.01;R.endMsg="Test"',1500],
 ['ergebnis-kiste',()=>click('rcOpen'),600],
 ['ergebnis-kiste-offen','',1600],
 ['ergebnis-kiste-angezogen',()=>click('rcWear'),300],
 ['ergebnis-naechste-kiste',()=>click('rcOpen'),2200],
 ['kiste','S.crates=2;openCrate()',600],
 ['kiste-offen','',1600],
 ['garderobe','showWardrobe("k")'],
 ['garderobe-anziehen',()=>X(`document.querySelector('.wi')&&document.querySelector('.wi').click()`)],
 ['titel-zurueck','showTitle()'],
];
function SCN_SHOTS(i){return [[`story-${i}`,`showStory(${i},showHub)`,500],[`story-${i}-ende`,`ST&&(ST.l=SCN[${i}].lines.length-1,ST.lt=0)`,700]]}
let n=0;
for(const [name,act,ms] of steps){
 try{if(typeof act==='function')await act();else if(act)await X(act)}catch(e){errors.push(name+': '+e.message)}
 await shot(String(n++).padStart(2,'0')+'-'+name,ms);
 if(errors.length){console.error('Fehler bei "'+name+'":\n  '+errors.join('\n  '));await browser.close();process.exit(1)}
}
await browser.close();

// Touch-Probe: echte Finger auf den Touch-Knöpfen eines Handys.
// Fängt Eingaben, die hängen bleiben, wenn ein Knopf unter dem Finger verschwindet.
{const T=await open({touch:true});const cdp=await T.page.context().newCDPSession(T.page);
 const at=async sel=>{const b=await T.page.locator(sel).boundingBox();if(!b)throw new Error('Touch-Element fehlt: '+sel);return {x:b.x+b.width/2,y:b.y+b.height/2}};
 const finger=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[{x:p.x,y:p.y,id:1}]:[]});
 const want=(ok,msg)=>{if(!ok)T.errors.push(msg)};
 try{
  await T.X('S.started=true;S.u={h1:1,h4:1};startGlide()');await T.page.waitForTimeout(200);
  await finger('touchStart',await at('#touch [data-k=klink]'));await T.page.waitForTimeout(100);
  want(await T.X('!!K.klink'),'Ausklinken-Knopf reagiert nicht auf Touch');
  // Der Knopf verschwindet, der Finger liegt noch auf dem Glas: Ob das Loslassen später ankommt,
  // hängt vom Gerät ab. Deshalb muss die Eingabe schon beim Wechsel frei sein.
  await T.X('setTouch("glide")');await T.page.waitForTimeout(50);
  want(!(await T.X('Object.values(K).some(Boolean)')),'Eingabe bleibt nach Knopf-Wechsel gedrückt');
  await finger('touchEnd');await T.page.waitForTimeout(50);
  await T.X('R.x=0;R.launched=true;R.v=R.v0;setTouch("glide")');
  const p=await at('#gpad');await finger('touchStart',p);await finger('touchMove',{x:p.x,y:p.y-60});await T.page.waitForTimeout(100);
  want(await T.X('GL.u>.3'),'Nase reagiert nach dem Ausklinken nicht auf Touch');
  await T.page.screenshot({path:OUT+String(n++).padStart(2,'0')+'-touch-gleiter.png'});
  await finger('touchEnd');await T.page.waitForTimeout(50);
  want(await T.X('GL.u==0'),'Nase federt nach dem Loslassen nicht zurück');
  // Klingel-Knopf: zeigt die angezogene Klingel und klingelt per Finger
  await T.X('S.u={klingel:1};S.av.wear={b:-7};startBike(0)');await T.page.waitForTimeout(200);
  want(await T.X('document.querySelector("#touch .bellb img").src===itemIcon(-7)'),'Klingel-Knopf zeigt nicht die angezogene Klingel');
  await finger('touchStart',await at('#touch [data-k=bell]'));await T.page.waitForTimeout(100);
  want(await T.X('!!K.bell&&R.bellT>0'),'Klingel-Knopf reagiert nicht auf Touch');
  await T.page.screenshot({path:OUT+String(n++).padStart(2,'0')+'-touch-fahrrad.png'});
  await finger('touchEnd');await T.page.waitForTimeout(50);
  want(!(await T.X('!!K.bell')),'Klingel bleibt nach dem Loslassen gedrückt');
 }catch(e){T.errors.push('Touch-Probe: '+e.message)}
 await T.browser.close();
 if(T.errors.length){console.error('Fehler bei der Touch-Probe:\n  '+T.errors.join('\n  '));process.exit(1)}}
console.log(`Smoke-Test ok: ${steps.length} Stationen und Touch-Probe ohne Fehler. Screenshots in tests/out/`);
