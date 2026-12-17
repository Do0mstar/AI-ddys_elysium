/* ---------- Eingabe ---------- */
const K={};
const KM={ArrowUp:'up',KeyW:'up',Space:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
let mode='title';
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=KM[e.code];
 if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide'){K[e.code]=true;if(k){K[k]=true;e.preventDefault()}if(e.code==='Escape'||e.code==='KeyP'){pause();e.preventDefault()}}
 else if(mode==='pause'&&(e.code==='Escape'||e.code==='KeyP'))resume();
 else if(mode==='story'&&(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight')){storyNext();e.preventDefault()}
 if(e.code==='KeyM'){S.mute=!S.mute;save()}});
addEventListener('keyup',e=>{const k=KM[e.code];K[e.code]=false;if(k)K[k]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide'))pause()});
scr.addEventListener('pointerdown',e=>{if(mode==='story'&&!e.target.closest('button')){storyNext();e.preventDefault()}});
// Touch-Bedienelemente je Minispiel
// Klingel-Knopf zeigt die angezogene Klingel (ohne Klingel aus der Kiste: die einfache aus der Werkstatt)
let BELLDEF=null;
function bellIcon(){const sd=S.av&&S.av.wear?S.av.wear.b:null;if(sd!=null)return itemIcon(sd);return BELLDEF=BELLDEF||mk(16,16,()=>bellDraw(8,12,null,0,0,2)).toDataURL()}
function touchHTML(m){const btn=(k,t,l)=>`<button data-k="${k}" aria-label="${l}">${t}</button>`;
 return m==='bike'?`<div class="lgrp"><div class="brake" id="brake"><span aria-label="Bremse">${hudImg('bremse')}</span><b></b></div>${uv('klingel')?`<button class="bellb" data-k="bell" aria-label="Klingeln"><img src="${bellIcon()}" alt=""></button>`:''}</div><div class="crank" id="crank"><i></i><span aria-label="Kreisen = treten">${hudImg('kreis')}${hudImg('vor')}</span></div>`
  :m==='drone'?`<div class="stick" id="stL" data-ax="y"><b></b><span aria-label="Hoch / runter">${hudImg('hochrunter')}</span></div><div class="stick" id="stR" data-ax="x"><b></b><span aria-label="Neigen">${hudImg('neigen')}</span></div>`
  :m==='glide'?(R&&R.k=='glide'&&!R.launched?`<div class="crank" id="crank"><i></i><span aria-label="Kurbeln = spannen">${hudImg('kreis')}</span></div><div>${btn('klink',hudImg('klink'),'Ausklinken')}</div>`:`<div>${uv('h4')?'<button id="gboost" data-k="none" aria-label="Dampf">'+hudImg('dampf')+'</button>':''}</div><div class="brake" id="gpad" style="height:30cqw"><span aria-label="Nase">${hudImg('nase')}</span><b style="top:35%"></b></div>`)
  :m==='fly'?(R&&R.ph=='land'?`<div class="stick" id="stL" data-ax="y"><b></b><span aria-label="Schub">${hudImg('schub')}</span></div><div class="stick" id="stR" data-ax="x"><b></b><span aria-label="Drehen">${hudImg('drehen')}</span></div>`:`<div class="stick" id="stL" data-ax="y"><b></b><span aria-label="Schub">${hudImg('schub')}</span></div><div class="stick" id="stR" data-ax="xy"><b></b><span aria-label="Ball in die Mitte">${hudImg('ball')}</span></div>`):''}
// Beim Wechsel der Bedienelemente alles loslassen: Ein Knopf, der unter dem Finger verschwindet,
// bekommt sein pointerup nie mehr, sonst bliebe die Eingabe für immer gedrückt.
function releaseHeld(){touch.querySelectorAll('[data-k]').forEach(b=>{K[b.dataset.k]=false});CR.id=null;CR.w=0;BRK.v=0;BRK.id=null;DS.thr=0;DS.roll=0;DS.py=0;GL.u=0;GL.id=null;GL.b=false}
function setTouch(m){releaseHeld();touch.className=m?'on':'';touch.innerHTML=touchHTML(m);
 touch.querySelectorAll('button').forEach(b=>{const on=v=>e=>{K[b.dataset.k]=v;b.classList.toggle('on',v);e.preventDefault()};b.addEventListener('pointerdown',on(true));['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,on(false)))});if(m==='bike'){bindCrank();bindBrake()}if(m==='glide'){if(R&&R.k=='glide'&&!R.launched)bindCrank(-1);else bindGlide()}if(m==='drone'||m==='fly'){DS.thr=0;DS.roll=0;DS.py=0;bindStick('stL');bindStick('stR')}}
const CR={w:0,thr:0,id:null,a:0,t:0,used:false};
function bindCrank(sg=1){const el=document.getElementById('crank');if(!el)return;CR.w=0;CR.thr=0;CR.id=null;const knob=el.querySelector('i');let rot=0;
 const ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};
 el.addEventListener('pointerdown',e=>{CR.id=e.pointerId;el.setPointerCapture(e.pointerId);CR.a=ang(e);CR.t=performance.now();CR.used=true;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==CR.id)return;const a=ang(e),n=performance.now();let d=a-CR.a;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;d*=sg;const dt=Math.max(8,n-CR.t)/1000;CR.a=a;CR.t=n;
  if(d>0){CR.w=Math.min(30,CR.w*.6+(d/dt)*.4);rot+=d*sg}else CR.w*=.8;knob.style.transform=`rotate(${rot}rad)`;e.preventDefault()});
 const up=e=>{if(e.pointerId===CR.id)CR.id=null};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
const BRK={v:0,id:null};
// Daumen-Hebel: federt zurück, eine Achse pro Hebel
function bindStick(id){const el=document.getElementById(id);if(!el)return;const kn=el.querySelector('b'),ax=el.dataset.ax;let pid=null,x0=0,y0=0;
 const set=(v,w=0)=>{if(ax=='xy'){const m=Math.hypot(v,w);if(m>1){v/=m;w/=m}DS.roll=v;DS.py=w;kn.style.transform=`translate(calc(-50% + ${v*3.5}em),calc(-50% + ${w*3.5}em))`;el.classList.toggle('on',m>.15);return}v=clamp(v,-1,1);if(ax=='y'){DS.thr=-v;kn.style.transform=`translate(-50%,calc(-50% + ${v*3.5}em))`}else{DS.roll=v;kn.style.transform=`translate(calc(-50% + ${v*3.5}em),-50%)`}el.classList.toggle('on',Math.abs(v)>.15)};
 el.addEventListener('pointerdown',e=>{pid=e.pointerId;el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect();x0=r.left+r.width/2;y0=r.top+r.height/2;const R_=r.width*.36;if(ax=='xy')set((e.clientX-x0)/R_,(e.clientY-y0)/R_);else set(ax=='y'?(e.clientY-y0)/R_:(e.clientX-x0)/R_);e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const R_=el.getBoundingClientRect().width*.36;if(ax=='xy')set((e.clientX-x0)/R_,(e.clientY-y0)/R_);else set(ax=='y'?(e.clientY-y0)/R_:(e.clientX-x0)/R_);e.preventDefault()});
 const up=e=>{if(e.pointerId===pid){pid=null;set(0)}};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
function bindBrake(){const el=document.getElementById('brake');if(!el)return;const kn=el.querySelector('b');BRK.v=0;BRK.id=null;
 const set=e=>{const r=el.getBoundingClientRect(),k=kn.getBoundingClientRect().height;BRK.v=clamp((e.clientY-r.top-k/2)/(r.height-k),0,1);kn.style.top=`calc(${BRK.v} * (100% - ${k}px))`};
 el.addEventListener('pointerdown',e=>{BRK.id=e.pointerId;el.setPointerCapture(e.pointerId);BRK.y0=e.clientY;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(e.pointerId===BRK.id){set(e);e.preventDefault()}});
 const up=e=>{if(e.pointerId===BRK.id){BRK.id=null;BRK.v=0;kn.style.top='0'}};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
function crankTick(dt){const el=document.getElementById('crank');CR.w*=Math.exp(-dt*(CR.id==null?6:2.2));CR.thr=clamp(CR.w/11,0,1);if(el)el.classList.toggle('on',CR.thr>.15)}
