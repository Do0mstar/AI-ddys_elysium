/* ---------- Helikopter & Rakete ---------- */
function miniHeli(x,y,t,tilt){x=Math.round(x);y=Math.round(y);const tl=Math.round(tilt*2);
 P(x-20,y-2+tl,12,2,'#5a5f70');P(x-22,y-6+tl,3,6,'#e57a33');const lt=Math.round(Math.abs(Math.cos(t*30))*4);P(x-24,y-3+tl-lt,1,lt*2+1,'#2a2a38');
 P(x-8,y-4,16,8,'#e57a33');P(x+2,y-3,6,5,'#8fe3ff');px(x+3,y-2,'#fff');P(x-8,y+2,16,2,'#b0561f');
 P(x-1,y-7,2,3,'#4a4a58');const l=Math.round(Math.abs(Math.cos(t*25))*16+2);P(x-l,y-8,l*2,1,'#2a2a38');
 P(x-5,y+4,1,2,'#4a4a58');P(x+4,y+4,1,2,'#4a4a58');P(x-8,y+6,16,1,'#4a4a58')}
function rocket(x,y,t,fl){x=Math.round(x);y=Math.round(y);const o='#2a1608',b1='#f0d890',b2='#d8b860',b3='#a8782c',cu='#c8703a',cl='#e89a5a',br='#d8a845';
 // Nase
 [1,3,3,5,5,7,7].forEach((w,i)=>{P(x-(w>>1)-1,y+i,w+2,1,o)});[1,1,3,3,5,5,7].forEach((w,i)=>{P(x-(w>>1),y+i+(i?0:0),w,1,i<2?br:cu);if(w>2)px(x-(w>>1),y+i,cl)});px(x,y-1,o);
 // Koerper mit Rundungsschattierung
 P(x-5,y+7,11,16,o);P(x-4,y+7,9,16,b2);P(x-3,y+7,2,16,b1);P(x+3,y+7,2,16,b3);P(x-4,y+7,9,1,br);P(x-4,y+15,9,1,b3);
 for(let k=0;k<4;k++){px(x-3+k*2,y+8,'#7a5220');px(x-3+k*2,y+16,'#7a5220')}
 // Bullauge
 D(x,y+11,2.6,o);D(x,y+11,2,'#3a8a7a');px(x-1,y+10,'#cff');P(x+1,y+12,1,1,'#2a5a50');
 // Flossen
 P(x-8,y+16,3,1,o);P(x-9,y+17,4,7,o);P(x-8,y+17,3,6,cu);px(x-8,y+17,cl);P(x+6,y+16,3,1,o);P(x+5,y+17,4,7,o);P(x+5,y+17,3,6,cu);px(x+7,y+18,'#8a4a22');
 P(x-1,y+17,3,6,o);P(x,y+17,1,6,cl);
 // Duese
 P(x-3,y+23,7,1,o);P(x-3,y+24,7,2,'#5a4030');P(x-2,y+24,5,1,'#7a6050');
 if(fl){const h=5+hash(Math.floor(t*30))*6;P(x-2,y+26,5,h,'#ff8a2a');P(x-1,y+26,3,h*.6,'#ffd23f');px(x,y+26,'#fff8d0')}}
const FL={heli:{goal:2500,fuel:()=>38+14*uv('ztank'),hearts:()=>3,steer:()=>190,name:'Flug nach Elysium'},
 rocket:{goal:6000,fuel:()=>30+12*uv('rtank'),hearts:()=>3+uv('schild'),steer:()=>170+40*uv('duese'),name:'Flug zum Mond'}};
function startFly(k){const F=FL[k];R={k,F,t:0,over:0,endMsg:'',x:160,y:128,vx:0,alt:0,fuel:F.fuel(),fm:F.fuel(),hearts:F.hearts(),mh:F.hearts(),inv:0,objs:[],parts:[],coins:0,found:0,msg:{s:F.name,t:2},next:60,fnext:4,gust:0,gT:3,tilt:0,shake:0,win:false};mode='fly';setUI(pzBtn());setTouch('fly')}
function flySpawn(){const r=R,p=r.alt/r.F.goal,heli=r.k=='heli';const q=Math.random();
 if(heli){if(q<.35+p*.2){const w=rnd(40,70);r.objs.push({k:'cloud',x:rnd(0,W),y:-30,w,ph:rnd(0,6)})}
  else if(q<.6){const s=Math.random()<.5?-1:1;r.objs.push({k:'bird',x:s<0?W+20:-20,y:rnd(-20,30),vx:-s*rnd(40,70)*(1+p),ph:rnd(0,6)})}
  else{const x=rnd(30,290);for(let i=0;i<5;i++)r.objs.push({k:'coin',x:x+Math.sin(i)*12,y:-10-i*14})}}
 else{if(q<.55+p*.25)r.objs.push({k:'ast',x:rnd(10,310),y:-40,r:rnd(4,9),vy:rnd(10,40)*(1+p),vx:rnd(-15,15)});
  else if(q<.7&&p>.2){const s=Math.random()<.5?-1:1;r.objs.push({k:'sat',x:s<0?W+20:-20,y:rnd(-10,40),vx:-s*rnd(40,60)})}
  else{const x=rnd(30,290);for(let i=0;i<5;i++)r.objs.push({k:'coin',x:x+(i-2)*9,y:-10-Math.abs(i-2)*8})}}
 if(uv('greif')&&Math.random()<.04)r.objs.push({k:'part',x:rnd(30,290),y:-10});
 r.next=rnd(30,60)*(1-p*.35)}
function hurtFly(){const r=R;if(r.inv>0||r.over)return;r.hearts--;r.inv=1.3;r.shake=.3;snd('hit');part(r.x,r.y,'#ffb04a',10,60);if(r.hearts<=0){r.over=1.6;r.endMsg=r.k=='heli'?'Absturz!':'Rakete beschädigt!';r.msg={s:r.endMsg,t:3};snd('crash')}}
function stepFly(dt){const r=R,heli=r.k=='heli';r.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.inv>0)r.inv-=dt;if(r.shake>0)r.shake-=dt;
 const live=!r.over&&r.fuel>0,p=r.alt/r.F.goal,dir=live?(K.right?1:0)-(K.left?1:0):0,boost=live&&heli&&K.up;
 const v=r.over&&!r.win?0:heli?(boost?62:36):70+p*60;
 r.alt=Math.min(r.F.goal,r.alt+v*dt);
 if(heli){r.gT-=dt;if(r.gT<=0){r.gust=Math.random()<.6?rnd(-70,70)*(1-.4*uv('stab'))*(.5+p):0;r.gT=rnd(2.5,5)}}
 r.vx+=(dir*r.F.steer()+(heli?r.gust:0))*dt;r.vx*=1-2.6*dt;r.x=clamp(r.x+r.vx*dt,14,W-14);r.tilt+=(dir-r.tilt)*Math.min(1,dt*8);
 if(!r.over)r.fuel=Math.max(0,r.fuel-dt*(boost?1.5:1));
 if(!r.over&&r.fuel<=0){r.over=1.8;r.endMsg='Tank leer!';r.msg={s:'Tank leer!',t:3};snd('no')}
 r.next-=v*dt;if(r.next<=0&&!r.over)flySpawn();
 r.fnext-=dt;if(r.fnext<=0&&!r.over){r.objs.push({k:'fuel',x:rnd(30,290),y:-10});r.fnext=heli?rnd(5,7):rnd(4,6)}
 const cy=heli?r.y:r.y+12,mr=10+9*uv('magnet');
 for(const o of r.objs){o.y+=(v+(o.vy||0))*dt;o.x+=(o.vx||0)*dt;
  if(o.k=='bird')o.y+=Math.sin(r.t*5+o.ph)*20*dt;
  const dx=o.x-r.x,dy=o.y-cy;
  if(o.k=='coin'&&Math.hypot(dx,dy)<mr){o.dead=1;r.coins++;snd('coin')}
  if(o.k=='fuel'&&Math.hypot(dx,dy)<14){o.dead=1;r.fuel=Math.min(r.fm,r.fuel+9);snd('bar');r.msg={s:'Treibstoff!',t:1}}
  if(o.k=='part'&&Math.hypot(dx,dy)<14){o.dead=1;r.found++;snd('flip');r.msg={s:'Seltenes Teil!',t:1.5}}
  if(o.k=='bird'&&Math.abs(dx)<14&&Math.abs(dy)<7)hurtFly();
  if(o.k=='cloud'){o.on=Math.sin(r.t*2.2+o.ph)>.82;if(o.on&&Math.abs(dx)<10&&dy>0&&dy<48)hurtFly();if(Math.abs(dx)<o.w/2&&Math.abs(dy)<9&&!o.wet){o.wet=1;r.vx+=rnd(-80,80)}}
  if(o.k=='ast'&&Math.hypot(dx,dy)<o.r+5){o.dead=1;hurtFly();part(o.x,o.y,'#8a8f98',8,50)}
  if(o.k=='sat'&&Math.abs(dx)<14&&Math.abs(dy)<8)hurtFly()}
 r.objs=r.objs.filter(o=>!o.dead&&o.y<H+40&&o.x>-60&&o.x<W+60);
 if(!heli&&live)R.parts.push({x:r.x+rnd(-2,2),y:r.y+30,vx:rnd(-10,10),vy:rnd(30,60),l:.5,c:Math.random()<.5?'#c8c8d0':'#8a8f98',gr:0});
 if(!r.over&&r.alt>=r.F.goal){r.win=true;r.over=2.4;r.endMsg=heli?'Elysium erreicht!':'Mondlandung!';r.msg={s:r.endMsg,t:3};snd('ok')}
 stepParts(dt);if(r.over){r.over-=dt;if(r.over<=0)finish()}}
function drawFly(){const r=R,heli=r.k=='heli',p=r.alt/r.F.goal,t=r.t;let ox=0,oy=0;if(r.shake>0){ox=Math.round(rnd(-2,2));oy=Math.round(rnd(-2,2))}g.save();g.translate(ox,oy);
 if(heli){const A_=['#3a2a2a','#6a4a3a','#9a6a4a','#c8946a'],B_=['#2a4a8a','#4a7ac0','#8ab8e0','#d8ecf8'],C_=['#3a4a8a','#8a7ab8','#e8b070','#ffe0a0'];
  if(p<.5){g.drawImage(grad(A_,180),0,0);g.globalAlpha=p*2;g.drawImage(grad(B_,180),0,0)}else{g.drawImage(grad(B_,180),0,0);g.globalAlpha=(p-.5)*2;g.drawImage(grad(C_,180),0,0)}g.globalAlpha=1;
  elysium(160,-50+p*110,t,.6+p*1.2);
  const gy0=170+r.alt*.6;if(gy0<H+40){g.drawImage(hills('#5a3a30','#4a2f28',2,70),0,gy0-70);P(0,gy0,W,60,'#3a2418')}
  g.globalAlpha=.25;for(let i=0;i<8;i++){const y=((i*53+r.alt*.8)%240)-30;for(let k=0;k<4;k++)D((i*97+k*14)%W,y+Math.sin(k)*3,10-k,'#fff')}g.globalAlpha=1;
  if(r.gust&&Math.abs(r.gust)>10){g.globalAlpha=.4;for(let i=0;i<10;i++){const x=((i*37+t*r.gust*2)%W+W)%W,y=(i*29+t*20)%H;P(x,y,8,1,'#fff')}g.globalAlpha=1}}
 else{g.drawImage(grad(['#2a4a8a','#4a7ac0','#8ab8e0','#d8ecf8'],180),0,0);g.globalAlpha=Math.min(1,p*5);P(0,0,W,H,'#05061a');g.globalAlpha=Math.min(1,p*5);
  for(let i=0;i<70;i++){const y=(hash(i+5)*H+r.alt*(.2+hash(i)*.5))%H;px(hash(i)*W,y,hash(i*3)>.8?'#fff':'#8a86a8')}g.globalAlpha=1;
  const pr=140,py=H+pr-30+r.alt*.25;if(py-pr<H){D(160,py,pr,'#6b4630');D(130,py-pr*.6,30,'#5a3a28');D(200,py-pr*.8,20,'#7a5030');g.globalAlpha=.3;O(160,py,pr+2,'#c8946a');g.globalAlpha=1}
  const mr=5+p*p*110,my=26-p*p*80;D(160,my,mr,'#d8d6cc');D(160-mr*.3,my-mr*.2,mr*.15,'#b0aea4');D(160+mr*.35,my+mr*.25,mr*.22,'#b0aea4');D(160+mr*.1,my-mr*.5,mr*.1,'#b0aea4')}
 for(const o of r.objs){
  if(o.k=='coin')coin(o.x,o.y,t);
  if(o.k=='fuel'){P(o.x-3,o.y-4,7,9,'#e04848');P(o.x-1,o.y-6,3,2,'#8a8f98');P(o.x-2,o.y-1,5,2,'#f2c14e')}
  if(o.k=='part')bolt(o.x,o.y,t);
  if(o.k=='cloud'){for(let k=-2;k<=2;k++)D(o.x+k*o.w/5,o.y+Math.abs(k),o.w/5+3-Math.abs(k),k%2?'#4a4a5a':'#5a5a6a');P(o.x-o.w/2,o.y+2,o.w,5,'#3a3a48');
   if(o.on){let x=o.x,y=o.y+6;for(let i=0;i<6;i++){const nx=x+rnd(-5,5),ny=y+8;L(x,y,nx,ny,'#fff3b0');x=nx;y=ny}}else if(Math.sin(r.t*2.2+o.ph)>.6)px(o.x,o.y+7,'#fff3b0')}
  if(o.k=='bird'){const f=(t*8|0)%2,s=o.vx>0?1:-1;P(o.x-4,o.y-1,8,3,'#6a6f7a');P(o.x+s*4-(s<0?2:0),o.y-2,3,2,'#8a8f98');px(o.x+s*5,o.y-2,'#e04848');P(o.x-2,f?o.y-4:o.y+2,5,2,'#4a4a58')}
  if(o.k=='ast'){D(o.x,o.y,o.r,'#6a6470');D(o.x-o.r*.3,o.y-o.r*.3,o.r*.6,'#8a8490');D(o.x+o.r*.3,o.y+o.r*.2,o.r*.25,'#4a4450')}
  if(o.k=='sat'){P(o.x-3,o.y-3,6,6,'#cfd3da');P(o.x-14,o.y-2,10,4,'#3a7bd5');P(o.x+4,o.y-2,10,4,'#3a7bd5');px(o.x,o.y-4,(t*4|0)%2?'#e04848':'#5a2a2a')}}
 if(!heli&&uv('radar'))for(const o of r.objs)if(o.k=='ast'&&o.y<0&&(t*6|0)%2)TX('!',o.x,14,'#e04848','center');
 if(!(r.inv>0&&(t*20|0)%2)){if(heli)miniHeli(r.x,r.y,t,r.tilt);else rocket(r.x,r.y,t,!r.over||r.win)}
 drawParts(0,0);g.restore();
 for(let i=0;i<r.mh;i++)heart(4+i*9,3,i<r.hearts);
 const fx=6+r.mh*9;bar(fx,3,46,r.fuel/r.fm,r.fuel<6&&(t*4|0)%2?'#e04848':'#f2c14e','Tank');
 const label=heli?Math.floor(r.alt)+' m':Math.floor(p*384400).toLocaleString('de-DE')+' km';TX(label,W/2+30,2,'#f3e6d0','center');
 P(W-14,30,4,130,'#000');P(W-13,31+128*(1-p),2,128*p,heli?'#f2c14e':'#a98bff');TX(heli?'E':'M',W-12,19,'#f3e6d0','center');
 hudCoins(r,7,t);
 if(r.t<5)TX(heli?'← → lenken, ↑ schneller steigen':'← → lenken, Treibstoff sammeln',W/2,H-12,'#f3e6d0','center');
 msgDraw()}
