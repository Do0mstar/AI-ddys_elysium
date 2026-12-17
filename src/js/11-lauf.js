/* ---------- Lauf: gemeinsames ---------- */
let R=null;
function pause(){if(!R||(mode!=='bike'&&mode!=='drone'&&mode!=='fly'&&mode!=='glide'))return;R.prevMode=mode;mode='pause';for(const k in K)K[k]=false;setTouch('');
 setUI(`<div class="panel col pzI"><h2 class="sr">Pause</h2><div class="row">${ib('resume','weiter','Weiter','big','data-f')}${ib('quit','ende','Lauf beenden','g big')}${ib('pmute',S.mute?'tonaus':'tonan',S.mute?'Ton an':'Ton aus','g big')}</div></div>`)}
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
/* HUD-Symbole (11×11) statt Wörtern unter den Leisten */
const HICO={
 puste:()=>{D(3,6,2.6,'#ff8a8a');D(7,6,2.6,'#ff8a8a');P(2,5,2,3,'#ffb0b0');P(4,1,3,5,'#e8e8ef');P(5,1,1,6,'#bba98f');px(3,9,'#c05050');px(7,9,'#c05050')},
 akku:()=>{P(0,2,10,7,'#2a2a38');P(10,4,1,3,'#2a2a38');P(1,3,8,5,'#5aff8a');P(1,3,3,5,'#2a9a4a')},
 laden:()=>{P(0,2,10,7,'#2a2a38');P(10,4,1,3,'#2a2a38');P(1,3,8,5,'#1a3a4a');L(6,2,3,6,'#9ff');L(3,6,7,5,'#9ff');L(7,5,4,9,'#9ff')},
 stufe1:()=>{P(3,0,5,9,'#8a8f98');P(4,0,3,1,'#e04848');P(3,9,5,2,'#ff8a2a');P(5,3,1,4,'#fff')},
 stufe2:()=>{P(3,0,5,9,'#e8e8ef');P(4,0,3,1,'#2a2a38');P(3,9,5,2,'#ff8a2a');P(4,3,3,1,'#2a2a38');P(6,4,1,1,'#2a2a38');P(4,5,3,1,'#2a2a38');P(4,6,1,1,'#2a2a38');P(4,7,3,1,'#2a2a38')},
 rumpf:()=>{P(1,1,9,9,'#8a8f98');P(1,1,9,1,'#cfd3da');for(const[x,y]of[[2,2],[8,2],[2,8],[8,8]])px(x,y,'#e8e0d8');L(3,4,7,7,'#5a5f70')},
 tank:()=>{P(1,2,8,9,'#f2c14e');P(2,3,6,7,'#c8901c');P(6,0,3,2,'#cfd3da');P(3,5,4,1,'#fff3b0')},
 dampf:()=>{D(3,7,2.5,'#e8e0d8');D(6,5,3,'#e8e0d8');D(8,7,2.2,'#e8e0d8');P(2,9,8,1,'#bba98f')},
 tempo:()=>{for(const o of[0,4])for(let i=0;i<4;i++){P(1+o+i,1+i,2,1,'#3fbfae');P(1+o+i,9-i,2,1,'#3fbfae')}P(9,5,1,1,'#9ff')},
 all:()=>{P(5,0,1,11,'#f3e6d0');P(0,5,11,1,'#f3e6d0');P(4,4,3,3,'#f3e6d0');P(5,5,1,1,'#fff');px(1,1,'#a98bff');px(9,9,'#a98bff');px(9,1,'#a98bff');px(1,9,'#a98bff')},
 vor:()=>{O(2,8,2,'#cfd3da');O(8,8,2,'#cfd3da');L(2,8,4,5,'#e57a33');L(4,5,8,5,'#e57a33');L(2,8,6,8,'#e57a33');L(6,8,8,5,'#e57a33');P(7,3,2,1,'#cfd3da');P(0,2,3,1,'#5aff8a');P(1,4,2,1,'#5aff8a')},
 bremse:()=>{D(5,5,5,'#e04848');D(5,5,4,'#c02828');P(2,4,7,3,'#fff')},
 kreis:()=>{for(let i=0;i<14;i++){const a=-.5+i/14*TAU*.8;P(5+Math.cos(a)*4-.5,5+Math.sin(a)*4-.5,1.5,1.5,'#f2c14e')}P(7,0,3,1,'#f2c14e');P(9,0,1,3,'#f2c14e')},
 hochrunter:()=>{const c='#f3e6d0';P(5,2,1,7,c);P(5,0,1,1,c);P(4,1,3,1,c);P(3,2,5,1,c);P(3,8,5,1,c);P(4,9,3,1,c);P(5,10,1,1,c)},
 neigen:()=>{L(1,7,9,3,'#f3e6d0');L(1,8,9,4,'#f3e6d0');P(0,9,3,1,'#3fbfae');P(0,7,1,3,'#3fbfae');P(8,1,3,1,'#3fbfae');P(10,1,1,3,'#3fbfae')},
 ball:()=>{O(5,5,4.5,'#f3e6d0');P(4,0,3,1,'#5aff8a');P(4,10,3,1,'#5aff8a');P(0,4,1,3,'#5aff8a');P(10,4,1,3,'#5aff8a');D(5,5,1.6,'#f2c14e')},
 drehen:()=>{for(let i=0;i<12;i++){const a=Math.PI*1.1+i/12*Math.PI*1.2;P(5+Math.cos(a)*4-.5,7+Math.sin(a)*4-.5,1.5,1.5,'#f3e6d0')}P(7,3,3,1,'#f3e6d0');P(9,3,1,3,'#f3e6d0');P(4,6,3,4,'#cfd3da')},
 klink:()=>{P(2,0,1,5,'#cfd3da');O(4,6,2,'#cfd3da');P(5,4,1,1,'#1b1208');P(7,7,4,1,'#5aff8a');P(9,5,1,5,'#5aff8a')},
 nase:()=>{P(3,5,6,2,'#e57a33');P(8,4,2,3,'#8fe3ff');P(1,4,2,2,'#e57a33');P(10,0,1,3,'#f3e6d0');P(9,1,3,1,'#f3e6d0');P(10,8,1,3,'#f3e6d0');P(9,9,3,1,'#f3e6d0')},
 kipp:()=>{O(2,8,2,'#cfd3da');O(7,3,2,'#cfd3da');L(2,8,5,4,'#e57a33');L(5,4,7,3,'#e57a33');L(2,8,6,7,'#e57a33');L(6,7,7,3,'#e57a33');P(9,7,1,3,'#5aff8a');P(8,9,3,1,'#5aff8a')},
 hoch:()=>{P(4,3,3,8,'#f3e6d0');for(let i=0;i<4;i++)P(5-i,i,1+2*i,1,'#f3e6d0')},
 heim:()=>{for(let i=0;i<5;i++)P(5-i,i,2*i+1,1,'#e57a33');P(1,5,9,5,'#8a6a5a');P(4,7,3,3,'#1b1208')},
 schild:()=>{P(1,1,9,5,'#9ff');P(2,6,7,2,'#9ff');P(3,8,5,1,'#9ff');P(4,9,3,1,'#9ff');P(3,2,3,4,'#e8ffff')},
 schub:()=>{D(5,7,3,'#ff8a2a');D(5,5,2,'#f2c14e');P(5,1,1,3,'#f2c14e');px(5,8,'#fff3b0')},
};
const hudIco=k=>cache['hi'+k]||(cache['hi'+k]=mk(11,11,HICO[k]));
// Echter Touchscreen (am Desktop ist #touch zwar 'on', aber per CSS versteckt)
const isTouch=()=>touch.className=='on'&&matchMedia('(pointer:coarse)').matches;
const hudIcoUrl=k=>hudIco(k).toDataURL();
const hudImg=(k,cls='hi')=>`<img class="${cls}" src="${hudIcoUrl(k)}" alt="">`;
// Tastenhilfe als Bild: '[W]' ist eine Taste, '[<]' '[>]' '[^]' '[v]' Pfeiltasten, '@name' ein HUD-Symbol, ' ' eine Lücke
function keyCap(x,y,ch){const w=ch.length>1?ch.length*6+4:11;P(x,y,w,11,'#000');P(x+1,y,w-2,10,'#f3e6d0');P(x+1,y+8,w-2,2,'#bba98f');const c='#1b1208',m=x+w/2|0;
 if(ch=='>')for(let i=0;i<4;i++)P(m-2+i,y+1+i,1,7-2*i,c);
 else if(ch=='<')for(let i=0;i<4;i++)P(m+1-i,y+1+i,1,7-2*i,c);
 else if(ch=='^')for(let i=0;i<4;i++)P(m-3+i,y+6-i,7-2*i,1,c);
 else if(ch=='v')for(let i=0;i<4;i++)P(m-3+i,y+2+i,7-2*i,1,c);
 else{g.font='8px "Press Start 2P",monospace';g.textAlign='center';g.textBaseline='top';g.fillStyle=c;g.fillText(ch,m+(ch.length>1?0:1),y+1)}return w}
function keyHint(toks,cx,y){const wd=t=>t==' '?7:t[0]=='['?(t.length>3?(t.length-2)*6+4:11)+1:t[0]=='@'?12:t.length*8;
 let x=Math.round(cx-toks.reduce((a,t)=>a+wd(t),0)/2);
 for(const t of toks){if(t[0]=='['){keyCap(x,y,t.slice(1,-1));x+=wd(t)}else if(t[0]=='@'){g.drawImage(hudIco(t.slice(1)),x,y);x+=12}else if(t!=' '){TX(t,x,y+1,'#f3e6d0');x+=wd(t)}else x+=7}}
function bar(x,y,w,f,c,label){f=clamp(f,0,1);const gx=x+6,gy_=y+5;
 if(HICO[label]){P(gx+4,y+1,w+4,8,'#5a3a12');P(gx+5,y+2,w+2,6,'#d8a845');P(gx+6,y+3,w,4,'#120c08');P(gx+6,y+3,w*f,4,c);P(gx+6,y+3,w*f,1,'rgba(255,255,255,.35)');for(let k=gx+14;k<gx+6+w;k+=10)P(k,y+3,1,2,'#8a6224');
  P(x-1,y-1,14,14,'#5a3a12');P(x,y,12,12,'#d8a845');P(x+1,y+1,10,10,f<.25?'#5a1a10':'#2a1a10');g.drawImage(hudIco(label),x+1,y+1);return}
 P(gx+4,y+1,w+4,8,'#5a3a12');P(gx+5,y+2,w+2,6,'#d8a845');P(gx+6,y+3,w,4,'#120c08');P(gx+6,y+3,w*f,4,c);P(gx+6,y+3,w*f,1,'rgba(255,255,255,.35)');for(let k=gx+14;k<gx+6+w;k+=10)P(k,y+3,1,2,'#8a6224');
 D(gx,gy_,6.5,'#5a3a12');D(gx,gy_,5.5,'#d8a845');D(gx,gy_,4.5,'#f0e2c0');for(let k=0;k<5;k++){const q=Math.PI*.8+k/4*Math.PI*1.4;px(gx+Math.cos(q)*3.6,gy_+Math.sin(q)*3.6,'#5a3a12')}
 const q=Math.PI*.8+f*Math.PI*1.4;L(gx,gy_,gx+Math.cos(q)*3.6,gy_+Math.sin(q)*3.6,f<.25?'#c83a2a':'#2a1a08');px(gx,gy_,'#8a6224');
 if(label)TX(label,x,y+13,'#f3e6d0','left',8)}
