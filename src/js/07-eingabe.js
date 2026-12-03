/* ---------- Eingabe ---------- */
const K={};
const KM={ArrowUp:'up',KeyW:'up',Space:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
let mode='title';
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=KM[e.code];
 if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide'){if(k){K[k]=true;e.preventDefault()}if(e.code==='Escape'||e.code==='KeyP'){pause();e.preventDefault()}}
 else if(mode==='pause'&&(e.code==='Escape'||e.code==='KeyP'))resume();
 else if(mode==='story'&&(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight')){storyNext();e.preventDefault()}
 if(e.code==='KeyM'){S.mute=!S.mute;save()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)K[k]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide'))pause()});
scr.addEventListener('pointerdown',e=>{if(mode==='story'&&!e.target.closest('button')){storyNext();e.preventDefault()}});
function setTouch(m){touch.className=m?'on':'';const btn=(k,t)=>`<button data-k="${k}">${t}</button>`;
 touch.innerHTML=m==='bike'?`<div class="brake" id="brake"><span>Bremse</span><b></b></div><div class="crank" id="crank"><i></i><span>kreisen = treten</span></div>`:m==='drone'?`<div>${btn('left','&lt;')}${btn('right','&gt;')}</div><div>${btn('up','Schub')}</div>`:m==='glide'?`<div>${uv('h4')?'<button id="gboost" data-k="none">Dampf</button>':''}</div><div class="brake" id="gpad" style="height:30cqw"><span>Nase</span><b style="top:35%"></b></div>`:m==='fly'?`<div>${btn('left','&lt;')}${btn('right','&gt;')}</div><div>${R&&R.k=='heli'?btn('up','Steigen'):''}</div>`:'';
 touch.querySelectorAll('button').forEach(b=>{const on=v=>e=>{K[b.dataset.k]=v;b.classList.toggle('on',v);e.preventDefault()};b.addEventListener('pointerdown',on(true));['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,on(false)))});if(m==='bike'){bindCrank();bindBrake()}if(m==='glide')bindGlide()}
const CR={w:0,thr:0,id:null,a:0,t:0,used:false};
function bindCrank(){const el=document.getElementById('crank');if(!el)return;CR.w=0;CR.thr=0;CR.id=null;const knob=el.querySelector('i');let rot=0;
 const ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};
 el.addEventListener('pointerdown',e=>{CR.id=e.pointerId;el.setPointerCapture(e.pointerId);CR.a=ang(e);CR.t=performance.now();CR.used=true;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==CR.id)return;const a=ang(e),n=performance.now();let d=a-CR.a;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;const dt=Math.max(8,n-CR.t)/1000;CR.a=a;CR.t=n;
  if(d>0){CR.w=Math.min(30,CR.w*.6+(d/dt)*.4);rot+=d}else CR.w*=.8;knob.style.transform=`rotate(${rot}rad)`;e.preventDefault()});
 const up=e=>{if(e.pointerId===CR.id)CR.id=null};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
const BRK={v:0,id:null};
function bindBrake(){const el=document.getElementById('brake');if(!el)return;const kn=el.querySelector('b');BRK.v=0;BRK.id=null;
 const set=e=>{const r=el.getBoundingClientRect(),k=kn.getBoundingClientRect().height;BRK.v=clamp((e.clientY-r.top-k/2)/(r.height-k),0,1);kn.style.top=`calc(${BRK.v} * (100% - ${k}px))`};
 el.addEventListener('pointerdown',e=>{BRK.id=e.pointerId;el.setPointerCapture(e.pointerId);BRK.y0=e.clientY;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(e.pointerId===BRK.id){set(e);e.preventDefault()}});
 const up=e=>{if(e.pointerId===BRK.id){BRK.id=null;BRK.v=0;kn.style.top='0'}};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
function crankTick(dt){const el=document.getElementById('crank');CR.w*=Math.exp(-dt*(CR.id==null?6:2.2));CR.thr=clamp(CR.w/11,0,1);if(el)el.classList.toggle('on',CR.thr>.15)}
