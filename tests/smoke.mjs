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
 ['drohne-halle','K.up=false;Object.assign(R.D,{x:400,y:500,px:400,py:500});Object.assign(R.cam,{x:400-W/2,y:500-H/2})'],
 ['drohne-rohbau','Object.assign(R.D,{x:2035,y:330,px:2035,py:330});Object.assign(R.cam,{x:2035-W/2,y:330-H/2})'],
 ['gleiter-spannen','K.up=false;startGlide();K.left=true',1200],
 ['gleiter-ausklinken','K.left=false',700],
 ['gleiter','R.x=0;R.launched=true;R.v=R.v0;K.right=true'],
 ['gleiter-booster','K.right=false;for(const k of ["line","bal","fan"]){const o=R.bz.find(o=>o.k==k);if(!o)throw new Error("Booster fehlt: "+k)}const o=R.bz.find(o=>o.k=="line");R.x=o.x-60;R.y=o.h+20;R.a=0'],
 ['rakete','K.right=false;startFly("rocket")',1800],
 ['rakete-max-q','DS.thr=.6;R.h=500'],
 ['rakete-stufentrennung','sepStage(R)',300],
 ['rakete-landung','DS.thr=.45;R.h=LH;R.ph="cruise";R.ct=3.55',900],
 ['rakete-ende','DS.thr=0;R.over=.01;R.endMsg="Test"',1500],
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
console.log(`Smoke-Test ok: ${steps.length} Stationen ohne Fehler. Screenshots in tests/out/`);
