/* ---------- Rakete: Start und Mondlandung ---------- */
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
const FL={rocket:{goal:100,name:'Flug zum Mond'}};
// Mondoberfläche: Höhen alle 4 px, Landezonen platt gemacht
const MW=960,MGY=380;
const MPADS=[{x:118,w:36,m:1},{x:410,w:42,m:2},{x:742,w:60,m:3}];
function moonT(){if(cache.moonT)return cache.moonT;const h=[];
 for(let i=0;i<=MW/4;i++){const x=i*4;let y=MGY-34-24*Math.sin(x/110)-12*Math.sin(x/41+1)-7*hash(i*.7);
  for(const[cx,cr]of[[262,34],[575,44],[890,28]]){const d=Math.abs(x-cx)/cr;if(d<1)y+=(1-d*d)*16;else if(d<1.35)y-=(1.35-d)*10}h.push(y)}
 for(const p of MPADS){const c=Math.round((p.x+p.w/2)/4);p.y=Math.round(h[c]);for(let i=0;i<=MW/4;i++){const x=i*4,d=x<p.x?p.x-x:x>p.x+p.w?x-p.x-p.w:0;if(d==0)h[i]=p.y;else if(d<24){const f=d/24;h[i]=p.y*(1-f*f)+h[i]*f*f}}}
 return cache.moonT=h}
function moonH(x){const h=moonT(),f=clamp(x,0,MW)/4,i=Math.min(h.length-2,Math.floor(f));return h[i]+(h[i+1]-h[i])*(f-i)}
function startFly(k){const F=FL.rocket;moonT();
 R={k:'rocket',F,t:0,over:0,endMsg:'',ph:'launch',alt:0,coins:0,found:0,parts:[],msg:{s:'Countdown!',t:1.6},shake:0,win:false,
  h:0,v:0,stage:0,sf:1,bonus:0,deb:[],upPrev:false,rate:[],cnt:1.6,b:{x:0,y:0,vx:0,vy:0},hull:1,green:0,tL:0,nT:0,nx:0,ny:0,rx:0,tilt:0,lf:STG[0].fuel*(1+.15*uv('rtank')),thr:0,sh:0,
  L:null,fuel:0,fm:1,cam:{x:0,y:0},shUsed:0,pad:-1,mcs:[]};
 mode='fly';setUI(pzBtn());setTouch('fly')}
const STG=[{n:'Stufe 1',fuel:6,burn:3.4,w:16,h:16,c:'#8a8f98',s:'#e04848'},{n:'Stufe 2',fuel:6,burn:3,w:12,h:11,c:'#e8e8ef',s:'#2a2a38'}];
function rkInput(){return{thr:clamp(DS.thr+(K.up?1:0),0,1),rot:clamp(DS.roll+(K.right?1:0)-(K.left?1:0),-1,1)}}
// Start: Schub geben und den Wackel-Ball in der Mitte halten
const LH=1200,LQ=[350,650];
function sepStage(r){const st=STG[r.stage];r.deb.push({x:160+r.rx,y:124,vx:rnd(-14,14),vy:20,a:r.tilt,va:rnd(-2,2),st});r.stage++;r.lf=STG[Math.min(r.stage,1)].fuel*(1+.15*uv('rtank'));
 const a=rnd(0,TAU);r.b.vx+=Math.cos(a)*1.6;r.b.vy+=Math.sin(a)*1.6;r.shake=.35;snd('hit');r.msg={s:r.stage<STG.length?'Stufentrennung!':'Ausgebrannt!',t:1.2}}
function rkLaunchIn(r,dt){const kt=(K.KeyW?1:0)-(K.KeyS?1:0);r.thK=clamp((r.thK||0)+kt*dt*1.4,0,1);
 return{thr:Math.max(clamp(DS.thr,0,1),r.thK),bx:clamp(DS.roll+(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),-1,1),by:clamp(DS.py+(K.ArrowDown?1:0)-(K.ArrowUp?1:0),-1,1)}}
function stepFly(dt){const r=R;r.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.shake>0)r.shake-=dt;
 if(r.ph=='launch'){
  if(r.cnt>0){r.cnt-=dt;if(r.cnt<=0){snd('up');r.msg={s:'Schub geben!',t:1.4}}}
  else if(!r.over){const inp=rkLaunchIn(r,dt),b=r.b,kr=uv('kreisel'),q=r.h>LQ[0]&&r.h<LQ[1];let thr=r.lf>0?inp.thr:0;r.thr=thr;r.tL+=dt;
   if(q&&!r.qMsg){r.qMsg=1;r.msg={s:'Max Q! Schub drosseln!',t:2}}
   // Gewackel wächst progressiv mit dem Abstand zur Mitte: innen ruhig, außen wild
   let d=Math.hypot(b.x,b.y);const prog=.3+3.5*d*d,sh=(.4+.9*thr*thr)*(q?1.6:1)*(1-.2*kr)*prog;r.sh=sh;
   r.nT-=dt;if(r.nT<=0){r.nx=rnd(-1,1);r.ny=rnd(-1,1);r.nT=rnd(.2,.5)}
   const out=(2.2+1.4*thr)*d*(1-.15*kr);
   b.vx+=(r.nx*sh*2.6+b.x*out+inp.bx*6.5)*dt;b.vy+=(r.ny*sh*2.6+b.y*out+inp.by*6.5)*dt;const dm=1-dt*(2.4+.9*uv('daempfer'));b.vx*=dm;b.vy*=dm;b.x+=b.vx*dt;b.y+=b.vy*dt;
   d=Math.hypot(b.x,b.y);if(d>1){b.x/=d;b.y/=d;b.vx*=-.4;b.vy*=-.4;d=1}
   if(d<.35)r.green+=dt;else if(d>.75){r.hull-=dt*(d-.7)*1.1/(1+.6*uv('rumpf'));if(Math.random()<dt*12)r.parts.push({x:160+r.rx+rnd(-6,6),y:96+rnd(0,26),vx:rnd(-40,40),vy:rnd(-20,30),l:.4,c:'#ffb04a',gr:60})}
   const eff=1-.6*Math.max(0,d-.35);r.v+=(thr*115*eff-38-r.v*.22)*dt;if(r.h<=0&&r.v<0){r.v=0;r.h=0}r.h=Math.max(0,r.h+r.v*dt);
   r.lf-=thr*dt;if(r.lf<=0&&r.stage<STG.length){r.lf=0;r.sepT=(r.sepT||0)+dt;if(r.sepT>.3){r.sepT=0;sepStage(r)}}
   r.tilt+=(b.x*.7-r.tilt)*Math.min(1,dt*6);r.rx=clamp(r.rx+b.x*40*dt-r.rx*.5*dt,-50,50);
   r.alt=Math.min(40,r.h/LH*40);
   if(thr>.05)for(let i=0;i<2;i++)r.parts.push({x:160+r.rx+rnd(-3,3),y:150+rnd(0,4),vx:rnd(-20,20),vy:rnd(40,90)*thr+20,l:.6,c:Math.random()<.5?'#c8c8d0':'#8a8f98',gr:0});
   if(r.hull<=0){r.over=2.2;r.endMsg='Rakete zerlegt!';r.msg={s:'Rakete zerlegt!',t:3};snd('crash');r.shake=.6;for(let i=0;i<30;i++)r.parts.push({x:160+r.rx,y:110,vx:rnd(-90,90),vy:rnd(-90,60),l:1,c:['#ff8a2a','#ffd23f','#8a8f98','#c8703a'][i%4],gr:60})}
   else if(r.stage>=STG.length&&r.h<LH&&r.v<-5){r.over=2;r.endMsg='Zu wenig Schub!';r.msg={s:'Zu wenig Schub!',t:3};snd('no')}
   else if(r.h>=LH){const st=r.green/Math.max(1,r.tL);r.bonus=Math.round(6*st);r.ph='cruise';r.ct=0;r.msg={s:'Im All! Ruhe-Bonus: +'+r.bonus+' s Treibstoff',t:2.4};snd('ok');setTouch('fly')}}}
 else if(r.ph=='cruise'){r.ct+=dt;r.h+=200*dt;r.alt=40+r.ct*3;if(r.ct>3.6){r.ph='land';const L_={x:90,y:40,vx:34,vy:4,a:.9,px:0};r.L=L_;r.fm=r.fuel=22+5*uv('rtank')+r.bonus;r.msg={s:'Weich landen!',t:2.4};
   for(const p of MPADS)for(let i=0;i<3;i++)r.mcs.push({x:p.x+p.w/2+(i-1)*12,y:p.y-34-Math.abs(i-1)*-6,got:0});for(const[x,y]of[[300,200],[330,190],[600,220],[630,240],[880,250]])r.mcs.push({x,y,got:0});setTouch('fly')}}
 else if(r.ph=='land'){const L_=r.L;
  if(!r.over&&!L_.done){const inp=rkInput(),thr=r.fuel>0?inp.thr:0,du=uv('duese');
   L_.a+=inp.rot*2.3*(1+.15*du)*dt;L_.a=clamp(L_.a,-1.6,1.6);const TH=58*(1+.08*du);
   L_.vx+=Math.sin(L_.a)*TH*thr*dt;L_.vy+=(-Math.cos(L_.a)*TH*thr+24)*dt;r.fuel=Math.max(0,r.fuel-thr*dt);L_.thr=thr;
   L_.x+=L_.vx*dt;L_.y+=L_.vy*dt;if(L_.x<10){L_.x=10;L_.vx=Math.abs(L_.vx)*.3}if(L_.x>MW-10){L_.x=MW-10;L_.vx=-Math.abs(L_.vx)*.3}if(L_.y<-140){L_.y=-140;L_.vy=Math.max(0,L_.vy)}
   if(thr>0)for(let i=0;i<2;i++){const ex=L_.x-Math.sin(L_.a)*15,ey=L_.y+Math.cos(L_.a)*15;r.parts.push({x:ex,y:ey,vx:-Math.sin(L_.a)*60+rnd(-15,15),vy:Math.cos(L_.a)*60+rnd(-15,15),l:.4,c:Math.random()<.5?'#ffd23f':'#ff8a2a',gr:0})}
   // Bodenkontakt: zwei Landebeine und die Nase
   const ca=Math.cos(L_.a),sa=Math.sin(L_.a),pt=(lx,ly)=>({x:L_.x+lx*ca-ly*sa,y:L_.y+lx*sa+ly*ca}),bl=pt(-8,14),br=pt(8,14),no=pt(0,-14);
   const gl=moonH(bl.x),gr_=moonH(br.x),hit=bl.y>=gl||br.y>=gr_||no.y>=moonH(no.x);
   r.agl=Math.max(0,Math.min(gl-bl.y,gr_-br.y));
   if(hit){const bn=uv('beine'),ok=Math.abs(L_.a)<.3+.05*bn&&L_.vy<22+8*bn&&Math.abs(L_.vx)<14+5*bn&&Math.abs(gl-gr_)<5&&no.y<moonH(no.x);
    if(ok){L_.done=1;L_.y-=Math.max(bl.y-gl,br.y-gr_);L_.vx=L_.vy=0;r.win=true;r.alt=100;const pi=MPADS.findIndex(p=>L_.x>p.x-4&&L_.x<p.x+p.w+4);r.pad=pi;const m=pi>=0?MPADS[pi].m:0;r.coins+=[0,10,20,40][m];
     r.endMsg=m==3?'Mondlandung! Volltreffer':m?'Mondlandung!':'Mondlandung! Etwas holprig';r.msg={s:r.endMsg,t:3};r.over=3;snd('ok');for(let i=0;i<14;i++)r.parts.push({x:L_.x+rnd(-12,12),y:L_.y+14,vx:rnd(-40,40),vy:rnd(-20,-5),l:.8,c:'#c8c8d0',gr:30})}
    else if(uv('schild')&&!r.shUsed&&Math.hypot(L_.vx,L_.vy)<60){r.shUsed=1;L_.vy=-Math.abs(L_.vy)*.6-10;L_.vx*=.5;L_.y-=3;r.shake=.3;snd('hit');r.msg={s:'Hitzeschild fängt den Stoß ab!',t:1.8}}
    else{L_.done=1;r.over=2;r.endMsg='Bruchlandung!';r.msg={s:'Bruchlandung!',t:3};r.shake=.5;snd('crash');for(let i=0;i<24;i++)r.parts.push({x:L_.x,y:L_.y,vx:rnd(-80,80),vy:rnd(-90,10),l:1,c:['#ff8a2a','#ffd23f','#8a8f98','#c8703a'][i%4],gr:60})}}
   if(!r.over)r.alt=Math.max(r.alt,50+40*clamp(1-r.agl/300,0,1));
   const mr=10+7*uv('magnet');for(const q of r.mcs)if(!q.got&&Math.hypot(q.x-L_.x,q.y-L_.y)<mr){q.got=1;r.coins++;snd('coin')}
   for(const[fx_,txt]of[[300,'Ein UFO? Parkt hier schon länger.'],[650,'Brrrrmmmm ... der Monolith summt.'],[470,'Rover 5 meldet: nichts.'],[168,'Hier war schon mal wer.']])if(Math.abs(L_.x-fx_)<30&&r.agl<60&&!(r.seen||(r.seen={}))[fx_]){r.seen[fx_]=1;r.msg={s:txt,t:2.2}}}
  r.cam.x+=(clamp(L_.x-W/2+L_.vx*.6,0,MW-W)-r.cam.x)*Math.min(1,dt*3);r.cam.y+=(clamp(L_.y-H*.45,-150,MGY+30-H)-r.cam.y)*Math.min(1,dt*3)}
 for(const d of r.deb){d.vy+=60*dt;d.x+=d.vx*dt;d.y+=(d.vy+r.v*.6)*dt;d.a+=d.va*dt}r.deb=r.deb.filter(d=>d.y<H+60);
 if(r.ph=='launch'&&r.stage==0&&r.h<1&&!r.over){}
 stepParts(dt);if(r.over){r.over-=dt;if(r.over<=0)finish()}}
// ---------- Zeichnen ----------
function rkStack(x,y,stage,t,fl){for(let i=STG.length-1;i>=stage;i--){const st=STG[i],yy=y+26+(i==STG.length-1?0:STG[STG.length-1].h)*(i<STG.length-1?1:0);const sy=i==1?y+26:y+26+STG[1].h;
  if(i<stage)continue;P(x-st.w/2,sy,st.w,st.h,st.c);P(x-st.w/2,sy+2,st.w,2,st.s);P(x-st.w/2,sy,1,st.h,'#ffffff40');P(x+st.w/2-2,sy,2,st.h,'#00000040');if(i==0){P(x-10,sy+8,3,8,'#5a5f70');P(x+7,sy+8,3,8,'#5a5f70')}}
 const by=stage==0?y+26+STG[1].h+STG[0].h:stage==1?y+26+STG[1].h:y+26;if(fl){const h=8+hash(Math.floor(t*30))*10;P(x-3,by,7,h,'#ff8a2a');P(x-2,by,5,h*.65,'#ffd23f');P(x-1,by,3,h*.3,'#fff8d0')}}
function moonFoot(){return cache.moonFoot||(cache.moonFoot=mk(MW,MGY+60,()=>{const h=moonT();
 for(let i=0;i<h.length-1;i++){const x=i*4;P(x,h[i],4,MGY+60-h[i],'#8a8a96');P(x,h[i],4,2,'#c8c8d4');if(hash(i*3.3)>.7)P(x+1,h[i]+6+hash(i)*30,2,2,'#7a7a86')}
 for(const[cx,cr]of[[262,34],[575,44],[890,28]]){for(let k=-cr;k<cr;k+=4){const y=moonH(cx+k);P(cx+k,y,4,2,'#6a6a76')}}
 for(let i=0;i<60;i++){const x=hash(i*7)*MW,y=moonH(x)+6+hash(i*5)*40;D(x,y,1+hash(i)*3,'#7a7a86');px(x-1,y-1,'#9a9aa6')}
 // Sci-Fi-Fundstücke: gestrandetes UFO, schwarzer Monolith, verlassener Rover, alte Fußspuren
 {const x=300,y=moonH(300);g.save();g.translate(x,y+3);g.rotate(-.28);g.fillStyle='#4a4f5a';g.beginPath();g.ellipse(0,0,22,6,0,0,TAU);g.fill();g.fillStyle='#8a8f98';g.beginPath();g.ellipse(0,-1,21,4,0,0,TAU);g.fill();g.fillStyle='#9ff';g.globalAlpha=.7;g.beginPath();g.ellipse(0,-5,9,6,0,Math.PI,TAU);g.fill();g.globalAlpha=1;for(let k=-3;k<=3;k++)px(k*6,1,'#ffd23f');g.restore();for(let k=0;k<8;k++)P(x-26+k*7,y+3-(k%2),7,4,'#8a8a96')}
 {const x=650,y=moonH(650);P(x-4,y-30,9,30,'#0a0a10');P(x-4,y-30,1,30,'#2a2a3a');P(x+4,y-30,1,30,'#000')}
 {const x=470,y=moonH(470);P(x-8,y-7,16,5,'#cfd3da');P(x-8,y-7,16,1,'#fff');P(x-6,y-14,12,7,'#3a5ad0');for(let k=0;k<12;k+=3)P(x-6+k,y-14,1,7,'#2a3a8a');L(x+6,y-7,x+10,y-16,'#8a8f98');px(x+10,y-17,'#e04848');D(x-5,y-1,2,'#2a2a38');D(x+5,y-1,2,'#2a2a38')}
 for(let k=0;k<14;k++){const x=150+k*9,y=moonH(150+k*9);px(x,y+1+(k%2),'#6a6a76');px(x+2,y+1+(k%2),'#6a6a76')}
 {const x=168,y=moonH(168);P(x,y-14,1,14,'#cfd3da');P(x+1,y-14,8,5,'#e8e8ef');P(x+1,y-12,8,1,'#e04848');P(x+3,y-14,2,2,'#3a5ad0')}
 for(const p of MPADS){P(p.x,p.y,p.w,2,'#d8d8e0');for(let i=0;i<p.w;i+=6)P(p.x+i,p.y+2,3,1,'#b0b0bc')}}))}
function drawFly(){const r=R,t=r.t;let ox=0,oy=0;if(r.shake>0){ox=Math.round(rnd(-2,2));oy=Math.round(rnd(-2,2))}g.save();g.translate(ox,oy);
 if(r.ph!='land'){const h=r.h,sp=clamp(h/1100,0,1);
  g.drawImage(grad(['#4a3046','#8a4a40','#c8703f','#eaa25a'],180),0,0);g.globalAlpha=sp;P(0,0,W,H,'#05061a');
  for(let i=0;i<80;i++){const y=(hash(i+5)*H+h*(.05+hash(i)*.1))%H;px(hash(i)*W,y,hash(i*3)>.8?'#fff':'#8a86a8')}g.globalAlpha=1;
  // Elysium zieht vorbei, die Leute winken
  {const ey=150+h*.5-520;if(ey>-80&&ey<H+80){elysium(70,ey,t,1.1);if(ey>20&&ey<170)for(let i=0;i<3;i++){const x=58+i*10,yy=ey+8;P(x,yy-4+(Math.floor(t*6+i)%2),1,3,'#f3e6d0')}}}
  // Wolken
  g.globalAlpha=.5;for(let i=0;i<6;i++){const cy=150+h*.8-180-i*90;if(cy<-30||cy>H+30)continue;const cx=(i*97)%W;for(let k=0;k<5;k++)D(cx+k*14,cy+Math.sin(k)*3,10-Math.abs(k-2)*2,'#f0d8c8')}g.globalAlpha=1;
  // Boden, Startrampe
  const gy=150+h;if(gy<H+60){g.drawImage(hills('#6b4a3a','#5a3a30',2,70),0,gy-60);P(0,gy,W,60,'#3a2418');P(150,gy-4,20,4,'#5a5f70');for(let yy=gy-70;yy<gy;yy+=8){L(176,yy,186,yy+8,'#2a2a38');L(186,yy,176,yy+8,'#2a2a38')}P(176,gy-74,2,74,'#2a2a38');P(185,gy-74,2,74,'#2a2a38');L(176,gy-50,170,gy-50,'#2a2a38')}
  if(r.ph=='cruise'){const q=r.ct/3.6;g.globalAlpha=.6;for(let i=0;i<30;i++){const x=hash(i*3)*W,y=((hash(i)*H+t*400*(1+hash(i*2)))%H);L(x,y,x,y+6+q*10,'#c8c8ff')}g.globalAlpha=1;D(160,-60+q*q*120,10+q*q*90,'#d8d6cc');D(160-20*q,-60+q*q*120,4+q*q*20,'#b0aea4')}
  for(const d of r.deb){g.save();g.translate(d.x,d.y);g.rotate(d.a);P(-d.st.w/2,-d.st.h/2,d.st.w,d.st.h,d.st.c);P(-d.st.w/2,-d.st.h/2+2,d.st.w,2,d.st.s);g.restore()}
  const sk=r.ph=='launch'&&r.cnt<=0?r.sh*.6:0,rx=160+r.rx+rnd(-sk,sk),ry=96+rnd(-sk,sk)-(r.ph=='cruise'?r.ct*8:0);
  g.save();g.translate(rx,ry+13);g.rotate(r.tilt||0);rocket(0,-13,t,r.ph=='cruise');rkStack(0,-13,r.stage,t,r.cnt<=0&&r.ph=='launch'&&r.thr>.05);g.restore();
  drawParts(0,0);
  if(r.ph=='launch'){
   // Wackel-Ball: in der Mitte halten
   const bx=236,by=62,br=22,b=r.b,d=Math.hypot(b.x,b.y);D(bx,by,br+2,'#1a1014');D(bx,by,br,'#5a2020');D(bx,by,br*.7,'#6a5a20');D(bx,by,br*.35,'#205a30');O(bx,by,br,'#8a8f98');L(bx-br,by,bx+br,by,'#00000060');L(bx,by-br,bx,by+br,'#00000060');
   const cx=bx+b.x*br*.92,cy=by+b.y*br*.92;D(cx,cy,3.5,d<.35?'#5aff8a':d<.7?'#f2c14e':'#ff5a3a');px(cx-1,cy-1,'#fff');TX('Balance',bx,by+br+4,'#f3e6d0','center');
   // Schub, Treibstoff der Stufe, Rumpf, Höhe
   const tx=84,ty=46,th=34;P(tx,ty,8,th,'#1a1014');P(tx+1,ty+th-th*r.thr,6,th*r.thr,r.thr>.75?'#ff8a2a':'#f2c14e');TX('Schub',tx+4,ty+th+4,'#f3e6d0','center');
   if(r.h>LQ[0]-80&&r.h<LQ[1]&&(t*4|0)%2)TX('MAX Q',tx+4,ty-12,'#ff7a6a','center');
   bar(4,3,46,clamp(r.lf/(STG[Math.min(r.stage,1)].fuel*(1+.15*uv('rtank'))),0,1),'#f2c14e',STG[Math.min(r.stage,1)].n);bar(60,3,40,Math.max(0,r.hull),r.hull<.35&&(t*4|0)%2?'#e04848':'#cfd3da','Rumpf');
   P(W-12,30,4,120,'#000');P(W-11,31+118*(1-Math.min(1,r.h/LH)),2,118*Math.min(1,r.h/LH),'#a98bff');P(W-14,31+118*(1-LQ[1]/LH),8,118*(LQ[1]-LQ[0])/LH,'#ff5a3a40');TX('All',W-10,19,'#f3e6d0','center');
   if(r.cnt>0)TX(String(Math.ceil(r.cnt)),160,40,'#f2c14e','center',16)}}
 else{const L_=r.L,cx=Math.round(r.cam.x),cy=Math.round(r.cam.y);
  P(0,0,W,H,'#05061a');for(let i=0;i<80;i++)px((hash(i)*W*1.4-cx*.1)%W,(hash(i+5)*H*1.2-cy*.1)%H,hash(i*3)>.8?'#fff':'#8a86a8');
  // Heimatplanet am Himmel, mit winzigem Elysium
  {const px_=60-cx*.05,py=40-cy*.05;D(px_,py,16,'#6b4630');D(px_-5,py-4,5,'#7a5030');D(px_+6,py+5,4,'#5a3a28');g.globalAlpha=.3;O(px_,py,17,'#c8946a');g.globalAlpha=1;px(px_+18,py-12,'#f2c14e');px(px_+19,py-12,'#d8a845')}
  // Monolith summt, UFO blinkt
  {const x=650-cx,y=moonH(650)-cy-15;if(x>-30&&x<W+30){g.globalCompositeOperation='lighter';glow(x,y,20,'rgba(120,120,255,.25)',.4+.2*Math.sin(t*3));g.globalCompositeOperation='source-over'}}
  g.drawImage(moonFoot(),-cx,-cy);
  for(const p of MPADS){const bx=p.x+p.w/2-cx,by=p.y-cy;for(const s of[-1,1]){P(bx+s*p.w/2-1,by-8,2,8,'#5a5f70');px(bx+s*p.w/2,by-9,(t*2+s|0)%2?'#5aff8a':'#1b4a2a')}TX('x'+p.m,bx,by+6,'#c8c8d4','center')}
  for(const q of r.mcs)if(!q.got)coin(q.x-cx,q.y-cy,t);
  // Radar: Flugbahn ohne Schub
  if(uv('radar')&&!L_.done){let x=L_.x,y=L_.y,vx=L_.vx,vy=L_.vy;for(let i=0;i<40;i++){vy+=24*.08;x+=vx*.08;y+=vy*.08;if(y>moonH(x))break;if(i%2==0)px(x-cx,y-cy,'#3fbfae')}}
  if(!(L_.done&&!r.win&&r.over>0)){g.save();g.translate(L_.x-cx,L_.y-cy);g.rotate(L_.a);rocket(0,-13,t,(L_.thr||0)>.05&&!L_.done);const bn=uv('beine');L(-5,8,-9-bn,14,'#8a8f98');L(5,8,9+bn,14,'#8a8f98');P(-11-bn,14,4,1,'#cfd3da');P(8+bn,14,4,1,'#cfd3da');g.restore()}
  if(r.win&&r.over>0&&r.over<2.4){const k=2.4-r.over,x=L_.x-cx+12,y=L_.y-cy+14;P(x,y-14-Math.min(8,k*12),1,14,'#cfd3da');P(x+1,y-14-Math.min(8,k*12),7,4,'#e04848')}
  drawParts(cx,cy);
  // Landehilfe: Höhe, Geschwindigkeit, Pfeil zur x3-Zone
  const bn=uv('beine'),okV=L_.vy<22+8*bn,okH=Math.abs(L_.vx)<14+5*bn,okA=Math.abs(L_.a)<.3+.05*bn;
  TX('↓'+Math.round(L_.vy),W-70,H-22,okV?'#5aff8a':'#ff7a6a');TX('→'+Math.round(L_.vx),W-70,H-12,okH?'#5aff8a':'#ff7a6a');TX(okA?'gerade':'schief',W-36,H-12,okA?'#5aff8a':'#ff7a6a');
  TX(Math.round((r.agl||0)/4)+' m',W-36,H-22,'#f3e6d0');
  const mp=MPADS[2],tx=mp.x+mp.w/2-cx;if(tx>W-6||tx<6){const d=tx>W?1:-1;const ax=d>0?W-8:8,ay=H/2;g.fillStyle='#5aff8a';g.beginPath();g.moveTo(ax+d*5,ay);g.lineTo(ax-d*3,ay-5);g.lineTo(ax-d*3,ay+5);g.fill();TX('x3',ax-d*8,ay+7,'#5aff8a','center')}}
 g.restore();
 if(r.ph=='land'){bar(4,3,60,r.fuel/r.fm,r.fuel<3&&(t*4|0)%2?'#e04848':'#f2c14e','Tank');if(uv('schild'))TX(r.shUsed?'Schild weg':'Schild',72,2,r.shUsed?'#8a6a5a':'#9ff')}
 TX(r.ph=='land'?'Mond':Math.floor(r.h*2).toLocaleString('de-DE')+' m',W/2+40,2,'#f3e6d0','center');
 hudCoins(r,7,t);
 if(r.ph=='launch'&&r.t<5)TX(touch.className=='on'?'Links: Schub · Rechts: Ball in die Mitte':'W S: Schub · Pfeile: Ball in die Mitte',W/2,H-12,'#f3e6d0','center');
 if(r.ph=='land'&&r.L&&r.t-(r.landT0||(r.landT0=r.t))<5)TX(touch.className=='on'?'Links: Schub · Rechts: drehen':'W: Schub · A D: drehen',W/2,H-12,'#f3e6d0','center');
 msgDraw()}
