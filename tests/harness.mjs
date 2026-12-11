// Gemeinsamer Test-Rahmen: baut das Spiel, macht es testbar und startet Chromium.
import {chromium} from 'playwright';
import {writeFileSync,mkdirSync} from 'node:fs';
import {build} from '../tools/build.mjs';
import {fileURLToPath} from 'node:url';
export const OUT=fileURLToPath(new URL('./out/',import.meta.url));
// seed: fester Startwert für Math.random, damit Bots bei gleichem Code immer gleich spielen.
//       Mit SEED=<Zahl> lässt sich ein anderer Würfelverlauf ausprobieren.
// touch: Handy mit Touchscreen nachstellen (pointer:coarse, Touch-Knöpfe sichtbar).
export async function open({viewport={width:844,height:390},noLoop=false,seed=null,touch=false}={}){
 mkdirSync(OUT,{recursive:true});
 let h=build().replace(/<link[^>]*fonts\.googleapis[^>]*>/g,'');
 if(seed!=null&&process.env.SEED)seed=+process.env.SEED;
 const rng=seed==null?'':`{let a=${seed>>>0};Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}`;
 const hook=rng+(noLoop?'window.requestAnimationFrame=()=>0;':'')+'window.X=c=>eval(c);';
 if(!h.includes('showTitle();requestAnimationFrame(frame);'))throw new Error('Einstiegspunkt nicht gefunden');
 h=h.replace('showTitle();requestAnimationFrame(frame);',hook+'showTitle();requestAnimationFrame(frame);');
 writeFileSync(OUT+'game.html',h);
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
 const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch});const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))errors.push(m.text())});
 await page.goto('file://'+OUT+'game.html');await page.waitForTimeout(300);
 const X=c=>page.evaluate(c=>window.X(c),c);
 return {browser,page,errors,X};
}
