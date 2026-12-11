// Baut index.html aus src/ zusammen. Keine Abhängigkeiten.
// node tools/build.mjs          -> schreibt index.html
// node tools/build.mjs --check  -> Fehler, wenn index.html nicht zum Quellcode passt
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const rd=p=>readFileSync(join(root,p),'utf8');
export function build(){
 let js=readdirSync(join(root,'src/js')).filter(f=>f.endsWith('.js')).sort().map(f=>rd('src/js/'+f)).join('\n');
 // Tiled-Karten aus src/welten/ einbetten (eine Zeile, damit die Zeilennummern der Module stimmen)
 const welt={drohne:JSON.parse(rd('src/welten/drohne.tmj')),objekte:JSON.parse(rd('src/welten/objekte.tsj'))};
 js=js.replace('/*@WELT@*/null',()=>JSON.stringify(welt));
 // Sprites aus src/sprites/ als data-URLs einbetten (Name ohne .png)
 const spr={};for(const f of readdirSync(join(root,'src/sprites')).filter(f=>f.endsWith('.png')).sort())spr[f.slice(0,-4)]='data:image/png;base64,'+readFileSync(join(root,'src/sprites',f)).toString('base64');
 js=js.replace('/*@SPR@*/null',()=>JSON.stringify(spr));
 return rd('src/shell.html').replace('/*@CSS@*/',()=>rd('src/style.css')).replace('/*@JS@*/',()=>js);
}
export function gameScript(html=build()){return html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'))}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const out=build();
 if(process.argv.includes('--check')){
  if(rd('index.html')!==out){console.error('index.html ist veraltet: node tools/build.mjs ausführen.');process.exit(1)}
  console.log('index.html ist aktuell.');
 }else{writeFileSync(join(root,'index.html'),out);console.log('index.html gebaut ('+out.length+' Zeichen).')}
}
