// Bilder für den Tiled-Kachelsatz aus dem echten Spielcode zeichnen.
// node tools/welten-tiled.mjs
//  -> src/welten/bilder/*.png   (ein Bild pro Objektart, so wie es im Spiel aussieht)
//  -> src/welten/objekte.tsj    (Kachelsatz: Bild, Art und Ankerpunkt ax/ay pro Objektart)
//  -> src/welten/drohne.tmj     (Bild-Objekte werden an neue Bildgrößen angepasst, ihr Platz im Spiel bleibt gleich)
// Nach Änderungen am Aussehen eines Objekts laufen lassen. Neue Arten nur hinten an ARTEN anhängen (die Nummer ist die Kachel-ID).
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {open} from '../tests/harness.mjs';
import {fileURLToPath} from 'node:url';
const DIR=fileURLToPath(new URL('../src/welten/',import.meta.url));
// Bildname, Beispielobjekt in Spielkoordinaten (Boden liegt bei y=620), Liste in den Weltdaten, Art (falls anders als der Bildname)
// Fassaden: ein Bild pro Stil. In Tiled breiter/höher ziehen ändert die Größe, das Spiel zeichnet Fenster dann neu.
const fas=(stil,x,w,top)=>['fassade-'+stil,{id:'f',x,y:top,w,top,stil},'fassaden','fassade',{stil}];
export const ARTEN=[
 ['halle',{x:240,y:430,w:320},'halle'],['kran',{x:560,y:130},'kran'],['rohbau',{x:1960,y:300},'rohbau'],['funken',{x:462,y:454},'funken'],
 ['wind',{x:1900,y:520},'wind'],['feuer',{x:1180},'feuer'],['baum',{x:575,h:50},'baeume'],['lampe',{x:640,y:620},'lampen'],
 ['sonne',{k:'sonne',x:1110,y:590},'deko'],['rakete',{k:'rakete',x:1820,y:550},'deko'],['schwein',{k:'schwein',x:1352,y:590},'deko'],
 ['teil',{x:262,y:470},'teil'],['kiste',{x:2096,y:528},'kiste'],['taube',{x:700},'taube'],
 fas('brick',660,170,380),fas('lager',880,150,300),fas('werk',1080,240,340),fas('turm',1440,120,150),fas('turm2',1610,130,250)];
const GYD=620;
// Zeichnet eine Art im Spiel auf eine leere Fläche und schneidet sie auf den sichtbaren Teil zu
const RENDER=`(([k,o,list])=>{const w=weltDrohne({width:244,tilewidth:10,layers:[]},{tiles:[]});
 const top=o.y!=null?o.y:${GYD}-80,ox=o.x-100,oy=top-60,t=1;
 if(w[list])w[list].push(o);dWorld(w);
 const r={rects:[],soft:dSoft(),folk:[],birds:[],cs:[],secs:[],pks:[],hook:{x:o.x+144,y:o.y+70},react:null,sparkOn:true,charging:false,beam:0,D:{x:-999,y:-999}};R=r;
 const c=mk(480,720,()=>{if(list=='teil')bolt(o.x-ox,o.y-oy,t);else if(list=='kiste'){const x=o.x-ox,y=o.y-oy;P(x-5,y-4,10,8,'#8a5a30');P(x-5,y-4,10,2,'#9aa0aa');px(x,y,'#d8a845')}
  else if(list=='taube')dBird({x:o.x,y:${GYD},st:0,hx:0,vx:0},ox,oy,t);else{dScene(r,ox,oy,t,0);dSceneVorn(r,ox,oy,t)}});
 const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>0){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const cw=x1-x0+1,ch=y1-y0+1,out=mk(cw,ch,()=>g.drawImage(c,-x0,-y0));
 // Anker im Spiel relativ zur linken unteren Bildecke (so legt Tiled Bild-Objekte ab)
 const gy=o.y!=null?o.y:${GYD};return{url:out.toDataURL(),w:cw,h:ch,ax:o.x-(ox+x0),ay:gy-(oy+y1+1)}})`;
const prop=(name,type,value)=>({name,type,value});
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {browser,errors,X}=await open({noLoop:true});
 mkdirSync(DIR+'bilder',{recursive:true});
 const oldTs=JSON.parse(readFileSync(DIR+'objekte.tsj','utf8')),old={};for(const t of oldTs.tiles)old[t.id]=t;
 const tiles=[];
 for(const [i,[k,o,list,typ,extra]] of ARTEN.entries()){
  const s=await X(RENDER+'('+JSON.stringify([k,o,list])+')');
  writeFileSync(DIR+'bilder/'+k+'.png',Buffer.from(s.url.split(',')[1],'base64'));
  const props=[prop('ax','int',s.ax),prop('ay','int',s.ay)];if(k=='baum')props.push(prop('h','int',o.h));for(const n in extra||{})props.push(prop(n,'string',extra[n]));
  tiles.push({id:i,image:'bilder/'+k+'.png',imagewidth:s.w,imageheight:s.h,type:typ||k,properties:props});
 }
 if(errors.length)throw new Error(errors.join('\n'));
 await browser.close();
 const ts={type:'tileset',version:'1.10',tiledversion:'1.11.0',name:'objekte',tilewidth:Math.max(...tiles.map(t=>t.imagewidth)),tileheight:Math.max(...tiles.map(t=>t.imageheight)),
  tilecount:tiles.length,columns:0,margin:0,spacing:0,objectalignment:'bottomleft',grid:{orientation:'orthogonal',width:1,height:1},tiles};
 writeFileSync(DIR+'objekte.tsj',JSON.stringify(ts,null,1)+'\n');
 // Bild-Objekte der Karte auf die neuen Bilder umrechnen, ohne dass sie im Spiel wandern
 const map=JSON.parse(readFileSync(DIR+'drohne.tmj','utf8')),fg=map.tilesets[0].firstgid,nu={};for(const t of tiles)nu[t.id]=t;
 const pv=(t,n)=>(t.properties.find(p=>p.name==n)||{}).value||0;
 const walk=ls=>{for(const l of ls){if(l.layers)walk(l.layers);for(const o of l.objects||[]){if(!o.gid)continue;const id=(o.gid&0x1fffffff)-fg,a=old[id],b=nu[id];if(!a||!b)continue;
  let sx=o.width/a.imagewidth,sy=o.height/a.imageheight;const gx=o.x+pv(a,'ax')*sx,gy=o.y+pv(a,'ay')*sy;
  // Bäume: Höhe im Spiel = h des Kachelsatzes mal Streckung; bei neuem h die Streckung anpassen
  if(pv(a,'h')&&pv(b,'h')){const f=pv(a,'h')/pv(b,'h');sx*=f;sy*=f}
  o.width=b.imagewidth*sx;o.height=b.imageheight*sy;o.x=gx-pv(b,'ax')*sx;o.y=gy-pv(b,'ay')*sy}}};
 walk(map.layers);writeFileSync(DIR+'drohne.tmj',JSON.stringify(map,null,1)+'\n');
 console.log(tiles.length+' Bilder geschrieben, Karte angepasst.');
}
