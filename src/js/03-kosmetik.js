/* ---------- Kosmetik: prozedurale Items ---------- */
const RAR=[['Gewöhnlich','#c8c0b0'],['Selten','#3fbfae'],['Episch','#b07ae8'],['Legendär','#f2c14e']];
const IPAL=['#e57a33','#3fbfae','#3a7bd5','#e04848','#f2c14e','#6b8f3a','#8a5ad0','#4a4a58','#e8e8ef','#7a5030','#f08ab0','#2a2a48','#c8703a','#d8a845'];
const SLOTN={k:'Kopf',h:'Hals',r:'Rücken',b:'Klingel'};
// Klingeln: [Name, Klang, ab Seltenheit]. Klingel-Seeds sind negativ, damit alte Items gleich bleiben.
const BELLF=[['Rostige Klingel','ring',0],['Doppelklingel','dding',0],['Tröte','honk',1],['Kuhglocke','cow',1],['Dampfpfeife','whistle',2],['Laser-Klingel','laser',2],['Miau-Klingel','meow',3],['Spieluhr','melody',3]];
const BELLK={ring:'Kling',dding:'Ding-Ding',honk:'Tröt',cow:'Klonk',whistle:'Tuuut',laser:'Piu',meow:'Miau',melody:'Melodie'};
// [Name, Genus, ab Seltenheit]
const IFORM={k:[['Mütze','f',0],['Schirmmütze','f',0],['Zylinder','m',1],['Fliegerkappe','f',1],['Helm','m',2],['Krone','f',3]],
 h:[['Schal','m',0],['Halstuch','n',0],['Fliege','f',1]],
 r:[['Umhang','m',0],['Rucksack','m',0],['Flügelpaar','n',2]]};
const IPAT=[['schlicht','uni'],['gestreift','Streifen'],['kariert','Karo'],['gepunktet','Punkte'],['gezackt','Zickzack']];
const IEXT=['','Flicken','Nieten','Feder','Bommel'];
const IFX=['Glitzern','Regenbogen','Dampf','Glühen'];
const ISUF=['',''," des Kapitäns"," von Elysium"];
function irng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ICACHE={};
function itemGen(seed){if(ICACHE[seed])return ICACHE[seed];const r=irng(seed),q=r();
 if(seed<0){const rar=q<.01?3:q<.08?2:q<.30?1:0,fs=BELLF.map((f,i)=>[f,i]).filter(([f])=>f[2]<=rar&&f[2]>=rar-1),fo=fs[Math.floor(r()*fs.length)][1],c1=IPAL[Math.floor(r()*IPAL.length)];
  return ICACHE[seed]={seed,rar,sl:'b',fo,c1,c2:'#d8a845',pat:0,ext:0,fx:-1,name:BELLF[fo][0]+ISUF[rar],snd:BELLF[fo][1]}}
 const rar=q<.01?3:q<.08?2:q<.30?1:0,sl=['k','h','r'][Math.floor(r()*3)];
 const forms=IFORM[sl].map((f,i)=>[f,i]).filter(([f])=>f[2]<=rar),fo=forms[Math.floor(r()*forms.length)][1];
 const c1=Math.floor(r()*IPAL.length);let c2=Math.floor(r()*IPAL.length);if(c2==c1)c2=(c2+5)%IPAL.length;
 const pat=rar==0?(r()<.6?0:1):Math.floor(r()*IPAT.length);
 let ext=rar>=1&&r()<.7?1+Math.floor(r()*4):0;if(ext>=3&&sl!='k')ext=1+Math.floor(r()*2);if(ext==4&&fo!=0)ext=3;
 const fx=rar==3?Math.floor(r()*IFX.length):-1;
 const F=IFORM[sl][fo],end={f:'e',m:'er',n:'es'}[F[1]],adj=IPAT[pat][0];
 const name=(rar==3?'':adj[0].toUpperCase()+adj.slice(1)+end+' ')+F[0]+ISUF[rar];
 return ICACHE[seed]={seed,rar,sl,fo,c1:IPAL[c1],c2:IPAL[c2],pat,ext,fx,name}}
function itemDesc(it){if(it.sl=='b')return RAR[it.rar][0]+' · Klang: '+BELLK[it.snd];return [RAR[it.rar][0],IPAT[it.pat][1],IEXT[it.ext],it.fx>=0?IFX[it.fx]:''].filter(Boolean).join(' · ')}
function patC(it,i,j){const a=it._c1||it.c1,b=it.c2;switch(it.pat){case 1:return j%2?b:a;case 2:return((i>>1)+(j>>1))%2?b:a;case 3:return(i%3==1&&j%2==1)?b:a;case 4:return(i+j*2)%5<2?b:a;default:return a}}
function pf(it,x0,y0,w,h,sk){for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(sk&&sk(i,j))continue;px(x0+i,y0+j,patC(it,i,j))}}
const IO='#1b1208';
function drawItem(it,x,y,t,layer){if(!it||it.sl!=layer)return;
 if(it.fx==1)it._c1=`hsl(${(t*120)%360},80%,60%)`;else it._c1=null;
 if(it.fx==3){g.globalAlpha=.18+.08*Math.sin(t*4);D(x,y+(layer=='k'?-28:layer=='h'?-16:-12),layer=='r'?11:7,it.c2);g.globalAlpha=1}
 const b=it.c2,br='#d8a845';
 if(layer=='r'){
  if(it.fo==0){const w0=Math.sin(t*5)*1.2;for(let j=0;j<13;j++){const w=2+Math.floor(j/3),xo=Math.round(w0*j/12);P(x-5-w+xo-1,y-17+j,1,1,IO);for(let i=0;i<w;i++)px(x-5-w+xo+i,y-17+j,patC(it,i,j))}P(x-8+Math.round(w0),y-4,5,1,IO)}
  else if(it.fo==1){P(x-9,y-18,6,10,IO);pf(it,x-8,y-17,4,8);P(x-8,y-14,4,1,b);if(it.ext==2){px(x-8,y-16,br);px(x-5,y-16,br);px(x-8,y-10,br);px(x-5,y-10,br)}P(x-4,y-16,1,5,'#3a2618')}
  else{const fl=Math.sin(t*6)*2;for(let k=0;k<4;k++){const yy=y-19+k*2+Math.round(fl*(1-k/4)*.5),ln=7-k;P(x-5-ln,yy,ln,2,IO);pf(it,x-5-ln+1,yy,ln-1,1);px(x-5-ln+1,yy+1,b)}}
  if(it.ext==1&&it.fo!=1)px(x-7,y-12,b)}
 if(layer=='h'){
  if(it.fo==0){P(x-5,y-18,11,1,IO);pf(it,x-4,y-17,9,2);const w=Math.round(Math.sin(t*6));P(x-7,y-17+w,3,1,IO);pf(it,x-7,y-16+w,3,2);pf(it,x-9,y-15,2,1)}
  else if(it.fo==1){pf(it,x-4,y-17,9,1);pf(it,x,y-16,5,1);pf(it,x+1,y-15,3,1);px(x+2,y-14,it._c1||it.c1);px(x+2,y-13,IO)}
  else{P(x+1,y-17,5,3,IO);px(x+3,y-16,b);pf(it,x+1,y-17,2,3,(i,j)=>i==1&&j!=1);pf(it,x+4,y-17,2,3,(i,j)=>i==0&&j!=1)}
  if(it.ext==2&&it.fo==0){px(x-2,y-17,br);px(x+2,y-17,br)}if(it.ext==1&&it.fo!=2)px(x+1,y-16,b)}
 if(layer=='k'){
  if(it.fo==0){P(x-3,y-29,8,1,IO);P(x-4,y-28,1,4,IO);P(x+5,y-28,1,4,IO);pf(it,x-3,y-28,8,3);P(x-4,y-25,10,1,b);if(it.ext==4){D(x+1,y-30,1.6,b);px(x+1,y-31,'#fff8e8')}}
  else if(it.fo==1){P(x-3,y-29,8,1,IO);pf(it,x-3,y-28,8,3);P(x-4,y-25,9,1,IO);P(x+4,y-25,5,1,b);P(x+4,y-24,5,1,IO);px(x+1,y-28,b)}
  else if(it.fo==2){P(x-4,y-34,10,1,IO);P(x-4,y-33,1,8,IO);P(x+5,y-33,1,8,IO);pf(it,x-3,y-33,8,8);P(x-3,y-28,8,2,b);P(x-6,y-25,13,1,IO);P(x-5,y-26,11,1,it._c1||it.c1);if(it.ext==3){L(x-3,y-29,x-6,y-36,b);L(x-4,y-29,x-7,y-35,b)}}
  else if(it.fo==3){P(x-4,y-28,9,1,IO);pf(it,x-4,y-27,9,3);pf(it,x-4,y-24,2,4);P(x,y-27,6,2,'#8a6224');px(x+2,y-27,'#8fe3ff');px(x+4,y-27,'#8fe3ff')}
  else if(it.fo==4){P(x-3,y-30,8,1,IO);pf(it,x-4,y-29,10,4,(i,j)=>j==0&&(i==0||i==9));P(x-4,y-25,10,1,IO);P(x,y-33,1,3,br);px(x,y-34,'#fff3b0');for(let i=-3;i<6;i+=3)px(x+i,y-27,br)}
  else{P(x-3,y-27,8,1,IO);pf(it,x-3,y-26,8,2);for(const i of[-3,0,3])P(x+i,y-29,2,3,it._c1||it.c1);for(const i of[-3,0,3])px(x+i,y-30,IO);px(x,y-26,b);px(x+3,y-26,b);px(x-3,y-26,b)}
  if(it.ext==1&&it.fo<2)px(x-2,y-27,b);if(it.ext==3&&it.fo!=2){L(x-3,y-27,x-6,y-33,b)}if(it.ext==2&&it.fo!=4){px(x-2,y-25,br);px(x+2,y-25,br)}}
 if(it.fx==0&&hash(Math.floor(t*8)+it.seed%97)>.45){const cy=layer=='k'?-28:layer=='h'?-16:-13;const s=hash(Math.floor(t*8)*3+it.seed%13);px(x-6+s*14,y+cy-4+hash(s*9)*8,'#ffffff')}
 if(it.fx==2){for(let i=0;i<3;i++){const q=(t*.8+i/3)%1,cy=layer=='k'?-32:layer=='h'?-18:-18;g.globalAlpha=.5*(1-q);D(x+(layer=='r'?-7:0)+Math.sin(q*6+i)*2,y+cy-q*10,1+q*2,'#e8e0d8');g.globalAlpha=1}}}
// Klingel zeichnen (s = Größe), wob lässt sie beim Klingeln wackeln
function bellDraw(x,y,it,t,wob,s=1){const c=it?it.c1:'#9aa0aa',w=Math.sin(t*40)*wob;g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);g.rotate(w*.3);
 if(it&&it.snd=='honk'){P(-1,-3,3,3,'#1b1208');D(-2,-2,2,'#e04848');P(0,-2,4,1,c);P(3,-3,2,3,c);g.restore();return}
 if(it&&it.snd=='whistle'){P(-1,-5,3,5,'#1b1208');P(0,-5,1,5,c);P(-2,-6,5,1,'#d8a845');if(wob)P(-1,-8,3,2,'#e8e0d8');g.restore();return}
 P(-3,-4,7,1,'#1b1208');P(-3,-3,7,3,c);P(-2,-4,5,1,c);P(-4,0,9,1,'#1b1208');px(-2,-3,'#ffffffa0');P(0,-6,1,2,'#5a5f70');if(it&&it.snd=='cow')P(-3,1,7,1,c);if(it&&it.rar==3){px(3,-5,'#fff');px(-4,-2,'#fff')}g.restore()}
const wearIt=(a,s)=>a.wear&&a.wear[s]!=null?itemGen(a.wear[s]):null;
const ICON={};
function itemIcon(seed){if(ICON[seed])return ICON[seed];const it=itemGen(seed);if(it.sl=='b')return ICON[seed]=mk(16,16,()=>bellDraw(8,12,it,0,0,2)).toDataURL();const man={skin:0,hair:3,hc:0,face:0,top:0,tc:7,legs:0,lc:7,acc:0,ac:0,wear:{[it.sl]:seed}};
 const c=mk(16,16,()=>{const off={k:[7,36],h:[7,25],r:[11,20]}[it.sl];avatar(off[0],off[1],man,.3)});return ICON[seed]=c.toDataURL()}
