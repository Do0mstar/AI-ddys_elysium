// Gemeinsamer Test-Rahmen: baut das Spiel, macht es testbar und startet Chromium.
import {chromium} from 'playwright';
import {writeFileSync,mkdirSync} from 'node:fs';
import {build} from '../tools/build.mjs';
export const OUT=new URL('./out/',import.meta.url).pathname;
export async function open({viewport={width:844,height:390},noLoop=false}={}){
 mkdirSync(OUT,{recursive:true});
 let h=build().replace(/<link[^>]*fonts\.googleapis[^>]*>/g,'');
 const hook=(noLoop?'window.requestAnimationFrame=()=>0;':'')+'window.X=c=>eval(c);';
 if(!h.includes('showTitle();requestAnimationFrame(frame);'))throw new Error('Einstiegspunkt nicht gefunden');
 h=h.replace('showTitle();requestAnimationFrame(frame);',hook+'showTitle();requestAnimationFrame(frame);');
 writeFileSync(OUT+'game.html',h);
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
 const page=await browser.newPage({viewport});const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))errors.push(m.text())});
 await page.goto('file://'+OUT+'game.html');await page.waitForTimeout(300);
 const X=c=>page.evaluate(c=>window.X(c),c);
 return {browser,page,errors,X};
}
