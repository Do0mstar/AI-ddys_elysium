{
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),W=320,H=180;
const ui=document.getElementById('ui'),scr=document.getElementById('scr'),touch=document.getElementById('touch');
let g=ctx;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.round(w),Math.round(h))};
const px=(x,y,c)=>P(x,y,1,1,c);
function L(x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);g.fillStyle=c;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy,n=0;for(;;){g.fillRect(x0,y0,1,1);if((x0==x1&&y0==y1)||n++>400)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
function D(cx,cy,r,c){g.fillStyle=c;cx=Math.round(cx);cy=Math.round(cy);const R=Math.ceil(r);for(let dy=-R;dy<=R;dy++){const q=r*r-dy*dy;if(q<0)continue;const w=Math.floor(Math.sqrt(q));g.fillRect(cx-w,cy+dy,2*w+1,1)}}
function O(cx,cy,r,c){g.fillStyle=c;const n=Math.ceil(r*7);for(let i=0;i<n;i++){const a=i/n*TAU;g.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),1,1)}}
function TX(s,x,y,c='#f3e6d0',al='left',sz=8){g.font=sz+'px "Press Start 2P",monospace';g.textAlign=al;g.textBaseline='top';const rx=Math.round(x),ry=Math.round(y);g.fillStyle='#000';for(const[dx,dy]of[[1,1],[-1,0],[1,0],[0,-1],[0,1]])g.fillText(s,rx+dx,ry+dy);g.fillStyle=c;g.fillText(s,Math.round(x),Math.round(y))}
function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const p=g;g=c.getContext('2d');fn();g=p;return c}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const cache={};
// Sprites aus src/sprites/ (von tools/build.mjs eingebettet). spr(name) gibt das Bild erst zurück, wenn es geladen ist.
const SPRITES=(()=>{const d=/*@SPR@*/null,o={};for(const k in d||{}){const i=new Image();i.src=d[k];o[k]=i}return o})();
function spr(k){const i=SPRITES[k];return i&&i.complete&&i.naturalWidth?i:null}
function grad(cols,h){const k=cols.join()+h;if(cache[k])return cache[k];return cache[k]=mk(W,h,()=>{const n=cols.length-1;for(let y=0;y<h;y++){const t=y/(h-1)*n,i=Math.min(n-1,Math.floor(t)),f=t-i;for(let x=0;x<W;x++)px(x,y,f*16>BAY[(x&3)+(y&3)*4]?cols[i+1]:cols[i])}})}
function hills(c1,c2,seed,hgt){const k='h'+c1+c2+seed+hgt;if(cache[k])return cache[k];return cache[k]=mk(W,hgt,()=>{for(let x=0;x<W;x+=2){const h=hgt*.45+hgt*.18*Math.sin(TAU*x/W*2+seed)+hgt*.1*Math.sin(TAU*x/W*5+seed*2)+hash(Math.floor(x/8)+seed)*hgt*.12;P(x,hgt-h,2,h,c1);if(hash(x+seed)>.93)P(x-3,hgt-h-4,6,4,c1)}
 for(let i=0;i<7;i++){const x=hash(i+seed*9)*W,h=hgt*.5+hash(i*3+seed)*hgt*.2;P(x,hgt-h-hgt*.25,2,hgt*.25,c2);P(x-6,hgt-h-hgt*.25,14,2,c2)}})}
function tile(img,off,y){const w=img.width;let x=-(((off%w)+w)%w);for(;x<W;x+=w)g.drawImage(img,Math.round(x),Math.round(y))}
