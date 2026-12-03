/* ---------- Drohne ---------- */
const GD=165;
function bMax(){return 45+15*uv('akku')}
const ropeL=()=>26-5*uv('winde');
function startDrone(){R={k:'drone',t:0,over:0,endMsg:'',coins:0,pay:0,jobs:0,found:0,hearts:3,inv:0,bat:bMax(),bm:bMax(),msg:null,parts:[],tilt:0,shake:0,fails:0};newJob();mode='drone';setUI(pzBtn());setTouch('drone')}
function inRects(x,y,rs,m=6){return rs.some(q=>x>q.x-m&&x<q.x+q.w+m&&y>q.y-m&&y<q.y+q.h+m)}
function newJob(){const r=R,n=r.jobs,k=Math.min(1,n/7),left=Math.random()<.5;
 const p1={x:left?12:268,y:rnd(110,140),w:40,h:6},p2={x:left?268-rnd(0,8):12+rnd(0,8),y:rnd(64,140),w:40,h:6};
 const rects=[{x:0,y:168,w:W,h:12},p1,p2,{x:p1.x+14,y:p1.y+6,w:12,h:162-p1.y},{x:p2.x+14,y:p2.y+6,w:12,h:162-p2.y}];
 const cnt=1+Math.floor(k*2+Math.random()*1.3);for(let i=0;i<cnt;i++){const x=78+(150/cnt)*i+rnd(0,140/cnt-14),w=rnd(12,20);if(Math.random()<.55){const y=rnd(92,132);rects.push({x,y,w,h:168-y,pil:1})}else{rects.push({x,y:12,w,h:rnd(30,60),pil:1})}}
 const crane=k>.2&&Math.random()<.55?{x:rnd(110,170),y0:rnd(55,105),w:44,h:5,a:rnd(14,26),s:rnd(1,1.8),y:0}:null;
 let spark=null;if(Math.random()<.15+k*.45){const sx=rnd(100,210);spark={x:sx,y:12,w:10,h:rnd(70,110),ph:rnd(0,6)}}
 const wind=k>.45&&Math.random()<.45?rnd(-28,28):0;
 const q=Math.random(),typ=q<.25?'frag':q<.5?'eil':q<.66?'schwer':'norm';
 const cs=[],nC=3+(Math.random()*3|0)+uv('navi')*2;for(let i=0;i<nC;i++){const f=(i+1)/(nC+1),x=p1.x+20+(p2.x-p1.x)*f,y=Math.min(p1.y,p2.y)-26-Math.sin(f*Math.PI)*34;if(!inRects(x,y,rects))cs.push({x,y,got:0})}
 let pt=null;if(uv('greif')&&Math.random()<.4){for(let i=0;i<10;i++){const x=rnd(90,230),y=rnd(28,110);if(!inRects(x,y,rects,10)){pt={x,y};break}}}
 r.job={p1,p2,rects,crane,spark,wind,typ,cond:100,t:0,st:'pick',lim:typ=='eil'?17+6*uv('navi'):0,cs,pt,dT:0,rest:0};
 const dx=p1.x+20,dy=p1.y-50;r.D={x:dx,y:dy,px:dx,py:dy};r.pk={x:p1.x+20,y:p1.y-4,px:p1.x+20,py:p1.y-4,att:false};
 r.msg={s:'Auftrag '+(n+1)+': '+{frag:'Zerbrechlich!',eil:'Eilig!',schwer:'Schweres Paket',norm:'Paket'}[typ],t:2}}
function boxHit(p,hw,hh,rs){let imp=0;for(const q of rs){if(p.x+hw>q.x&&p.x-hw<q.x+q.w&&p.y+hh>q.y&&p.y-hh<q.y+q.h){
 const ol=p.x+hw-q.x,or=q.x+q.w-(p.x-hw),ot=p.y+hh-q.y,ob=q.y+q.h-(p.y-hh),m=Math.min(ol,or,ot,ob);let vx=p.x-p.px,vy=p.y-p.py;
 if(m===ot){p.y-=ot;imp=Math.max(imp,vy/DT);vy=-Math.max(0,vy)*.2;vx*=.8}else if(m===ob){p.y+=ob;imp=Math.max(imp,-vy/DT);vy=-Math.min(0,vy)*.2}else if(m===ol){p.x-=ol;imp=Math.max(imp,vx/DT);vx=-Math.max(0,vx)*.3}else{p.x+=or;imp=Math.max(imp,-vx/DT);vx=-Math.min(0,vx)*.3}
 p.px=p.x-vx;p.py=p.y-vy}}return imp}
const pkMass=()=>{const j=R.job;let m=j.typ=='schwer'?1-.2*uv('motor'):.5;if(uv('doppel'))m+=.3;return m};
function hurtDrone(){const r=R;if(r.inv>0||r.over)return;r.hearts--;r.inv=1.3;r.shake=.3;snd('hit');part(r.D.x,r.D.y,'#ffb04a',10,60);if(r.hearts<=0){r.over=1.6;r.endMsg='Absturz!';r.msg={s:'Absturz!',t:3};snd('crash')}}
function stepDrone(dt){const r=R,j=r.job,D_=r.D,pk=r.pk;r.t+=dt;j.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.inv>0)r.inv-=dt;if(r.shake>0)r.shake-=dt;
 const live=!r.over&&r.bat>0,up=live&&K.up,lr=live?(K.right?1:0)-(K.left?1:0):0;
 r.tilt+=(lr-r.tilt)*Math.min(1,dt*8);
 const ax=lr*(175+25*uv('motor'))+j.wind,ay=GD-(up?380+45*uv('motor'):0);
 let vx=(D_.x-D_.px)*(1-1.1*dt),vy=(D_.y-D_.py)*(1-1.1*dt);D_.px=D_.x;D_.py=D_.y;D_.x+=vx+ax*dt*dt;D_.y+=vy+ay*dt*dt;
 const dmp=pk.att?(.35+.9*uv('winde'))*dt:.1*dt;vx=(pk.x-pk.px)*(1-dmp);vy=(pk.y-pk.py)*(1-dmp);pk.px=pk.x;pk.py=pk.y;pk.x+=vx+(pk.att?j.wind*.5*dt*dt:0);pk.y+=vy+GD*dt*dt;
 if(pk.att){const dx=pk.x-D_.x,dy=pk.y-D_.y,d=Math.hypot(dx,dy)||1,Lr=ropeL();if(d>Lr){const m=pkMass(),df=(d-Lr)/d,wd=m/(1+m),wp=1/(1+m);D_.x+=dx*df*wd;D_.y+=dy*df*wd;pk.x-=dx*df*wp;pk.y-=dy*df*wp}}
 if(j.crane){j.crane.y=j.crane.y0+Math.sin(r.t*j.crane.s)*j.crane.a}
 const rs=j.crane?[...j.rects,j.crane]:j.rects,walls=[{x:-30,y:-60,w:30,h:300},{x:W,y:-60,w:30,h:300},{x:0,y:-30,w:W,h:42}],all=rs.concat(walls);
 const iD=boxHit(D_,8,3,all),iP=boxHit(pk,4,4,all);
 if(iD>85)hurtDrone();
 if(pk.att&&j.st=='carry'&&iP>40){const lim=j.typ=='frag'?70+45*uv('polster'):125;if(iP>lim){if(j.typ=='frag'){j.st='fail';j.dT=1.6;pk.att=false;r.fails++;r.msg={s:'Kaputt!',t:1.6};snd('no');part(pk.x,pk.y,'#b0703a',12,60)}else{j.cond=Math.max(30,j.cond-20);r.msg={s:'Autsch! Zustand '+j.cond+' %',t:1.3};snd('hit')}}}
 if(j.spark){const s=j.spark,on=Math.sin(r.t*2.2+s.ph)>.35;s.on=on;if(on&&D_.x+7>s.x&&D_.x-7<s.x+s.w&&D_.y-3<s.y+s.h&&D_.y+3>s.y)hurtDrone()}
 r.bat=Math.max(0,r.bat-dt*(1+(up?.5:0)));
 if(!r.over&&r.bat<=0){r.batT=(r.batT||0)+dt;if(r.batT>2.2||iD>0){r.over=1.4;r.endMsg='Akku leer!';r.msg={s:'Akku leer!',t:3};snd('no')}}
 if(j.st=='pick'&&!pk.att&&Math.abs(D_.x-pk.x)<11&&pk.y-D_.y>3&&pk.y-D_.y<ropeL()+10){pk.att=true;j.st='carry';snd('hook');r.msg={s:'Eingehakt!',t:1}}
 if(j.st=='carry'){const p2=j.p2,on=pk.x>p2.x+2&&pk.x<p2.x+p2.w-2&&Math.abs(pk.y+4-p2.y)<1.5;j.rest=on?j.rest+dt:0;
  if(j.rest>.3){let pay=12+Math.min(14,r.jobs*1.5);if(j.typ=='frag')pay*=1.6;if(j.typ=='schwer')pay*=1.5;if(j.typ=='eil'){const lft=j.lim-j.t;if(lft>0)pay+=lft*1.5}pay*=j.cond/100;if(uv('doppel'))pay*=2;pay=Math.round(pay);
   r.pay+=pay;r.jobs++;r.bat=Math.min(r.bm,r.bat+8);pk.att=false;j.st='done';j.dT=1.3;snd('ok');r.msg={s:'Geliefert! +'+pay,t:1.5};part(pk.x,pk.y-4,'#f2c14e',10,50)}}
 if((j.st=='done'||j.st=='fail')&&!r.over){j.dT-=dt;if(j.dT<=0)newJob()}
 const mr=10+9*uv('magnet');for(const c of j.cs)if(!c.got&&Math.hypot(c.x-D_.x,c.y-D_.y)<mr){c.got=1;r.coins++;snd('coin');part(c.x,c.y,'#f2c14e',4,40,.4)}
 if(j.pt&&Math.hypot(j.pt.x-D_.x,j.pt.y-D_.y)<12){r.found++;j.pt=null;snd('flip');r.msg={s:'Seltenes Teil!',t:1.5};part(D_.x,D_.y,'#9ff',10,50)}
 stepParts(dt);if(r.over){r.over-=dt;if(r.over<=0)finish()}}
function drawDroneRun(){const r=R,j=r.job,t=r.t;let ox=0,oy=0;if(r.shake>0){ox=Math.round(rnd(-2,2));oy=Math.round(rnd(-2,2))}g.save();g.translate(ox,oy);
 g.drawImage(grad(['#2a1f3a','#5a3346','#9a5040','#d8844a'],180),0,0);elysium(160,30,t,.7);
 g.drawImage(hills('#4a3036','#3a262c',8,90),0,80);
 for(let i=0;i<3;i++){const x=40+i*110;P(x,60,3,110,'#3a262c');P(x-20,60,50,3,'#3a262c');L(x+28,63,x+28,80+Math.sin(t+i)*6,'#3a262c')}
 if(j.wind){g.globalAlpha=.35;for(let i=0;i<16;i++){const x=((i*41+t*j.wind*3)%W+W)%W,y=20+(i*37)%140;P(x,y,6,1,'#e8d8c8')}g.globalAlpha=1}
 for(const q of j.rects){if(q.y>=168){P(0,168,W,12,'#4a3020');for(let x=0;x<W;x+=6)P(x,168,4,2,'#7a5030');continue}
  if(q===j.p1||q===j.p2){P(q.x,q.y,q.w,q.h,'#5a5f70');P(q.x,q.y,q.w,2,'#9aa0aa');for(let x=q.x;x<q.x+q.w;x+=8)P(x,q.y+3,4,2,q===j.p2?'#3fbfae':'#f2c14e');continue}
  P(q.x,q.y,q.w,q.h,q.pil?'#6b4630':'#4a4a58');for(let y=q.y+3;y<q.y+q.h;y+=7)P(q.x+1,y,q.w-2,2,q.pil?'#7a5236':'#5a5f70');P(q.x,q.y,2,q.h,'#3a2618');if(q.pil)P(q.x,q.y>12?q.y:q.y+q.h-2,q.w,2,'#b0703a')}
 if(j.crane){const c=j.crane;L(c.x+c.w/2,12,c.x+c.w/2,c.y,'#2a2a38');P(c.x,c.y,c.w,c.h,'#f2c14e');for(let x=c.x;x<c.x+c.w;x+=6)P(x,c.y,3,c.h,'#2a2a38')}
 if(j.spark){const s=j.spark;P(s.x+2,s.y,6,4,'#4a4a58');if(s.on)for(let i=0;i<10;i++){px(s.x+hash(i+Math.floor(t*20))*s.w,s.y+4+hash(i*3+Math.floor(t*20))*s.h,i%2?'#fff3b0':'#ffb04a')}else if((t*8|0)%2)px(s.x+5,s.y+5,'#ffb04a')}
 const p2=j.p2,ay=p2.y-16+Math.sin(t*5)*2;if(j.st!='done'){for(let i=0;i<4;i++)P(p2.x+20-i,ay+i,i*2+1,1,'#3fbfae');TX('Ziel',p2.x+20,ay-12,'#3fbfae','center')}
 if(j.st=='pick'){TX('Abholen',j.p1.x+20,j.p1.y-24,'#f2c14e','center')}
 for(const c of j.cs)if(!c.got)coin(c.x,c.y,t);if(j.pt)bolt(j.pt.x,j.pt.y,t);
 const D_=r.D,pk=r.pk;
 if(pk.att)L(D_.x,D_.y+2,pk.x,pk.y-4,'#1b1208');
 if(j.st!='fail'||pk.y<170){const x=Math.round(pk.x-4),y=Math.round(pk.y-4);if(j.typ=='schwer'){P(x,y,8,8,'#5a5f70');P(x,y,8,1,'#9aa0aa');P(x+3,y,2,8,'#3a3f50')}else{P(x,y,8,8,'#b0703a');P(x+3,y,2,8,'#e8d090');P(x,y+7,8,1,'#7a4a22')}
  if(j.typ=='frag'){P(x+1,y+2,2,3,'#e04848')}if(j.typ=='eil')P(x+5,y+1,2,2,'#f2c14e');if(uv('doppel')&&pk.att){P(x-1,y+8,10,6,'#b0703a');P(x+3,y+8,2,6,'#e8d090')}}
 if(!(r.inv>0&&(t*20|0)%2))drone(D_.x,D_.y,r.tilt,t);
 drawParts(0,0);g.restore();
 for(let i=0;i<3;i++)heart(4+i*9,3,i<r.hearts);
 bar(34,3,50,r.bat/r.bm,r.bat<8&&(t*4|0)%2?'#e04848':'#5aff8a','Akku');
 TX('Lohn '+r.pay,W/2+10,2,'#f2c14e','center');
 hudCoins(r,7,t);
 let info='';if(j.typ=='eil'&&j.st!='done'){const l=Math.max(0,Math.ceil(j.lim-j.t));info='Eilig: '+l+' s'}else if(j.typ=='frag')info='Zerbrechlich';else if(j.typ=='schwer')info='Schwer';if(j.cond<100)info+=' · '+j.cond+' %';
 if(info)TX(info,4,H-11,'#f3e6d0');
 if(r.t<5&&r.jobs==0)TX('Über das Paket schweben',W/2,H-24,'#f3e6d0','center');
 msgDraw()}
