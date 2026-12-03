/* ---------- Lauf: gemeinsames ---------- */
let R=null;
function pause(){if(!R||(mode!=='bike'&&mode!=='drone'&&mode!=='fly'&&mode!=='glide'))return;R.prevMode=mode;mode='pause';for(const k in K)K[k]=false;setTouch('');
 setUI(`<div class="panel col" style="text-align:center"><h2>Pause</h2><button class="b" data-a="resume" data-f>Weiter</button><button class="b g" data-a="quit">Lauf beenden</button><button class="b g" data-a="pmute">Ton: ${S.mute?'aus':'an'}</button></div>`)}
function resume(){if(!R)return;mode=R.prevMode;setUI(pzBtn());setTouch(mode)}
A('resume',resume);A('quit',()=>{if(!R)return;mode=R.prevMode;R.over=.01;R.endMsg='Lauf beendet';setUI('');setTouch('')});A('pmute',()=>{S.mute=!S.mute;save();pause()});
A('pause',()=>pause());
const pzBtn=()=>'<button class="b g pz" data-a="pause" aria-label="Pause">II</button>';
function part(x,y,c,n,sp=60,life=.6,gr=200){for(let i=0;i<n;i++)R.parts.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp*1.4,sp*.3),l:life*rnd(.6,1),c,gr})}
function stepParts(dt){for(const p of R.parts){p.vy+=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}R.parts=R.parts.filter(p=>p.l>0)}
function drawParts(ox,oy){for(const p of R.parts)P(p.x-ox,p.y-oy,p.l>.2?2:1,p.l>.2?2:1,p.c)}
function msgDraw(){if(!R.msg)return;const s=R.msg.s,sz=s.length>16?8:12;const y=58+Math.sin(R.t*6)*2;TX(s,W/2,y,'#f2c14e','center',sz)}
function hudCoins(r,y,t){if(r._hc!==r.coins){if(r._hc!=null&&r.coins>r._hc)r._hp=1;r._hc=r.coins}r._hp=Math.max(0,(r._hp||0)-1/30);const k=r._hp,sc=1+k*.6;
 coin(W-58,y-k*3,t);g.save();g.translate(W-50,y-4);g.scale(sc,sc);TX(String(r.coins),0,0,k>.3?'#fff3b0':'#f2c14e');g.restore()}
function bar(x,y,w,f,c,label){f=clamp(f,0,1);const gx=x+6,gy_=y+5;
 P(gx+4,y+1,w+4,8,'#5a3a12');P(gx+5,y+2,w+2,6,'#d8a845');P(gx+6,y+3,w,4,'#120c08');P(gx+6,y+3,w*f,4,c);P(gx+6,y+3,w*f,1,'rgba(255,255,255,.35)');for(let k=gx+14;k<gx+6+w;k+=10)P(k,y+3,1,2,'#8a6224');
 D(gx,gy_,6.5,'#5a3a12');D(gx,gy_,5.5,'#d8a845');D(gx,gy_,4.5,'#f0e2c0');for(let k=0;k<5;k++){const q=Math.PI*.8+k/4*Math.PI*1.4;px(gx+Math.cos(q)*3.6,gy_+Math.sin(q)*3.6,'#5a3a12')}
 const q=Math.PI*.8+f*Math.PI*1.4;L(gx,gy_,gx+Math.cos(q)*3.6,gy_+Math.sin(q)*3.6,f<.25?'#c83a2a':'#2a1a08');px(gx,gy_,'#8a6224');
 if(label)TX(label,x,y+13,'#f3e6d0','left',8)}
