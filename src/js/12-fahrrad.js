/* ---------- Fahrrad ---------- */
const GRAV=280;let WG=9,WB=4.2;
function pMax(){return 26+11*uv('puste')}
function startBike(tr){const T_=TR[tr];
 R={k:'bike',tr,T:T_,t:0,over:0,endMsg:'',coins:0,flips:0,puste:pMax(),pm:pMax(),air:0,rot:0,lastA:0,wa:0,crank:0,stall:0,msg:{s:T_.n,t:2},cs:[],bars:[],oil:[],feat:[],signs:[],gen:200,lastBar:0,parts:[],cam:{x:0,y:0},dist:0,gr:[false,false],goal:false,bonus:0};
 const x0=60,y0=gy(x0)-5;R.pts=[{x:x0-10,y:y0},{x:x0+10,y:y0},{x:x0+2,y:y0-22}];for(const p of R.pts){p.px=p.x;p.py=p.y}
 R.cons=[[0,1],[0,2],[1,2]].map(([a,b])=>[a,b,Math.hypot(R.pts[a].x-R.pts[b].x,R.pts[a].y-R.pts[b].y)]);
 R.cam.x=x0-100;R.cam.y=y0-110;genAhead();mode='bike';setUI(pzBtn());setTouch('bike')}
function gyB(x){const T_=R.T,s=T_.seed,f=clamp((x-140)/300,0,1),d=Math.min(1.9,.4+x/4500)*T_.amp;
 return 130-f*(26*Math.sin(x*.0031+s)+13*d*Math.sin(x*.0093+s*2)+5*d*Math.sin(x*.024+s*3)+x*.012)}
function featOff(x){let o=0;for(const f of R.feat){if(x<f.a||x>=f.b)continue;
 if(f.k=='ramp')o-=(x-f.a)/(f.b-f.a)*f.h;else if(f.k=='gap')o+=400;else if(f.k=='hill')o-=f.h*Math.sin(Math.PI*(x-f.a)/(f.b-f.a));else if(f.k=='bumps'){const q=((x-f.a)%26)/26;o-=f.h*(.5-.5*Math.cos(q*TAU))}}return o}
const inGap=x=>R.feat.some(f=>f.k=='gap'&&x>=f.a&&x<f.b);
function gy(x){return gyB(x)+featOff(x)}
const gs=x=>{const v=(gy(x)-gy(x-.5))*2;return v>4?(gy(x-.5)-gy(x-1))*2:v<-4?(gy(x+.5)-gy(x))*2:v};
const onOil=x=>R.oil.some(o=>x>o.a&&x<o.b);
function genAhead(){R.feat=R.feat.filter(f=>f.b>R.cam.x-200);while(R.gen<R.cam.x+700){let x=R.gen;
 const d=Math.min(1,x/6000)*R.T.amp;
 if(x>700&&Math.random()<.55+d*.2){const q=Math.random();
  if(q<.32){const L=rnd(66,76),hh=rnd(20,25),gw=rnd(24,34)+d*10;R.feat.push({k:'ramp',a:x,b:x+L,h:hh},{k:'gap',a:x+L,b:x+L+gw});R.signs.push(x-70);
   for(let i=0;i<5;i++)R.cs.push({x:x+L+gw*i/4,got:0,dy:-hh-18-Math.sin(i/4*Math.PI)*16});R.gen=x+L+gw+rnd(140,220);continue}
  if(q<.55){const L=rnd(60,78),hh=rnd(16,26);R.feat.push({k:'ramp',a:x,b:x+L,h:hh});for(let i=0;i<4;i++)R.cs.push({x:x+L+20+i*14,got:0,dy:-hh-30});R.gen=x+L+rnd(160,240);continue}
  if(q<.78){const hh=rnd(30,52)+d*20,L=hh*rnd(5.5,7);R.feat.push({k:'hill',a:x,b:x+L,h:hh});R.gen=x+L+rnd(60,120);continue}
  {const L=rnd(70,130);R.feat.push({k:'bumps',a:x,b:x+Math.round(L/26)*26,h:rnd(3,6)});R.gen=x+L+rnd(80,140);continue}}
 if(x-R.lastBar>850+x*.08&&x>500&&!inGap(x)){R.bars.push({x,got:0});R.lastBar=x}
 else if(Math.random()<.6){const n=4+(Math.random()*3|0);for(let i=0;i<n;i++)R.cs.push({x:x+i*12,got:0})}
 if(x>400&&Math.random()<R.T.oil){const a=x+30;R.oil.push({a,b:a+rnd(40,90)})}
 R.gen+=rnd(160,260)}}
let CIMP=0;
function collide(p,r,b){const s=gs(p.x),l=Math.hypot(1,s),nx=s/l,ny=-1/l,d=(gy(p.x)-p.y)/l;if(d>=r)return false;
 {const vn0=(p.x-p.px)*nx+(p.y-p.py)*ny;if(vn0<0)CIMP=Math.max(CIMP,-vn0)}
 const pen=r-d;p.x+=nx*pen;p.y+=ny*pen;let vx=p.x-p.px,vy=p.y-p.py;const tx=1/l,ty=s/l;let vn=vx*nx+vy*ny,vt=vx*tx+vy*ty;
 if(vn<0){vn=-vn*(.26-.115*uv('feder'))}vt*=onOil(p.x)?.9995:.9985;vx=tx*vt+nx*vn;vy=ty*vt+ny*vn;p.px=p.x-vx;p.py=p.y-vy;return true}
function rot(pts,cx,cy,a){const c=Math.cos(a),s=Math.sin(a);for(const p of pts){const dx=p.x-cx,dy=p.y-cy;p.x=cx+dx*c-dy*s;p.y=cy+dx*s+dy*c}}
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d};
// Kleine Klingel am Lenker, dreht sich mit dem Rahmen
function bikeBell(f,it,t,ring){const p=f.pt(4,12),c=it?it.c1:'#9aa0aa',w=ring?Math.sin(t*40)*.35:0;g.save();g.translate(Math.round(p[0]),Math.round(p[1]));g.rotate(Math.atan2(f.uy,f.ux)+w);
 P(-2,-3,4,1,'#1b1208');P(-2,-2,4,2,c);px(-1,-2,'#ffffffa0');P(-3,0,6,1,'#1b1208');px(0,-4,'#5a5f70');g.restore()}
// Aufprall: Federung schluckt Stöße (weniger Tempoverlust, kein Durchrütteln), sichtbar am Einfedern
function bikeImpact(b,imp,dt,live){const fe=uv('feder');b.sq=b.sq||[0,0];
 for(let i=0;i<2;i++){b.sq[i]=Math.max(0,b.sq[i]-dt*3.5);const v=imp[i];if(!v||!live)continue;b.sq[i]=Math.max(b.sq[i],clamp(v/180,0,1));
  const cx=(b.pts[0].x+b.pts[1].x)/2,cy=(b.pts[0].y+b.pts[1].y)/2;
  // kleine Stöße (Holperstrecke): ohne Federung rüttelt es den Rahmen
  if(v>40&&v<=110&&fe<2){rot(b.pts,cx,cy,rnd(-1,1)*v*.00006*(1-fe*.5));for(const p of b.pts){p.px=p.x-(p.x-p.px)*(1-.015*(1-fe*.5))}}
  // harte Landung: Tempo geht verloren, es knallt
  if(v>110){const loss=clamp((v-110)/300,0,.28)*(1-.42*fe);for(const p of b.pts){p.px=p.x-(p.x-p.px)*(1-loss);p.py=p.y-(p.y-p.py)*(1-loss)}
   if(fe<2)rot(b.pts,cx,cy,rnd(-1,1)*Math.min(.012,(v-110)*.00006)*(1-fe*.5));
   if(v>160&&!(b.landT>0)){b.landT=.3;if(fe){snd('click');if(fe>1&&b.air>.5)b.msg=b.msg||{s:'Sanft gelandet',t:.8}}else{snd('hit');b.shk=Math.max(b.shk||0,.14)}}}}
 if(b.landT>0)b.landT-=dt}
function stepBike(dt){const b=R;b.t+=dt;{const bl=uv('klingel')&&(K.bell||K.KeyB||K.KeyE);if(bl&&!b.bellP){const it=wearIt(S.av,'b');bellSnd(it?it.snd:'ring');b.bellT=.7;}b.bellP=bl;if(b.bellT>0)b.bellT-=dt}if(b.msg){b.msg.t-=dt;if(b.msg.t<=0)b.msg=null}
 crankTick(dt);const kg=K.right||K.up,gf=kg?1:CR.thr;const[Rw,Fw,Hd]=b.pts,live=!b.over,wantGas=live&&gf>.05,gas=wantGas&&b.puste>0,kb=K.left||K.down,bf=kb?1:BRK.v,brk=live&&bf>.05;
 for(const p of b.pts){const vx=(p.x-p.px)*.9996,vy=(p.y-p.py)*.9996;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+GRAV*dt*dt}
 const g0=b.gr[0],anyG=b.gr[0]||b.gr[1];
 if(gas&&g0){const s=gs(Rw.x),l=Math.hypot(1,s),tx=1/l,ty=s/l,vt=((Rw.x-Rw.px)*tx+(Rw.y-Rw.py)*ty)/dt;
  let a=480+90*uv('kette');const rf=uv('reifen');if(onOil(Rw.x)){a*=.3+.3*rf;if(Math.random()<.6-.25*rf)part(Rw.x,Rw.y+4,'#15121c',1,40)}else a*=1+Math.min(.6,Math.abs(s))*.6*rf;
  a*=gf;if(vt<(105+18*uv('kette'))*(.35+.65*gf)){Rw.x+=tx*a*dt*dt;Rw.y+=ty*a*dt*dt}}
 if(brk&&anyG)for(let i=0;i<2;i++)if(b.gr[i]){const p=b.pts[i],rf=uv('reifen'),k=2.5*(1+.4*rf)*(onOil(p.x)?.35+.3*rf:1);p.px+=(p.x-p.px)*k*bf*dt;p.py+=(p.y-p.py)*k*bf*dt}
 const ang=Math.atan2(Fw.y-Rw.y,Fw.x-Rw.x),pang=Math.atan2(Fw.py-Rw.py,Fw.px-Rw.px),w=angD(ang,pang)/dt;
 let al=0,pv=null;const ra=6+2*uv('rahmen'),acap=4+.5*uv('rahmen');
 if(!anyG&&live){if(wantGas)al=-ra*gf;else if(brk)al=ra*bf;else al=-w*1.2}
 else if(live&&anyG){if(gas&&b.gr[0]){al=-WG*gf*Math.max(.35,1+Math.min(0,gs(Rw.x))*1.6);pv=Rw}else if(brk&&b.gr[1]&&!b.gr[0]){al=WB*bf;pv=Fw}else if(brk&&b.gr[0]&&b.gr[1]){al=WB*.5*bf;pv=Fw}}
 if(live&&b.gr[0]&&!b.gr[1]){if(!gas)al+=brk?WB*2*bf+3*(1-bf):3;al-=w*3;pv=Rw}
 if(al&&(Math.abs(w+al*dt)<(pv?2.6:acap)||Math.abs(w+al*dt)<Math.abs(w)))rot(b.pts,pv?pv.x:(Rw.x+Fw.x)/2,pv?pv.y:(Rw.y+Fw.y)/2,al*dt*dt);
 for(let it=0;it<5;it++)for(const[a_,c_,len]of b.cons){const p=b.pts[a_],q=b.pts[c_],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,df=(d-len)/d*.5;p.x+=dx*df;p.y+=dy*df;q.x-=dx*df;q.y-=dy*df}
 CIMP=0;const g1=collide(Rw,5),i1=CIMP;CIMP=0;const g2=collide(Fw,5),i2=CIMP;b.gr=[g1,g2];bikeImpact(b,[i1/dt,i2/dt],dt,live);
 for(let it=0;it<2;it++)for(const[a_,c_,len]of b.cons){const p=b.pts[a_],q=b.pts[c_],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,df=(d-len)/d*.5;p.x+=dx*df;p.y+=dy*df;q.x-=dx*df;q.y-=dy*df}
 const hd=(gy(Hd.x)-Hd.y)/Math.hypot(1,gs(Hd.x));
 if(hd<2.5&&live){b.over=1.6;b.endMsg='Sturz!';b.shk=.45;b.msg={s:'Sturz!',t:3};snd('crash');part(Hd.x,Hd.y,'#c8a080',14,70);part(Hd.x,Hd.y,'#f2c14e',6,50)}
 if(hd<2.5)collide(Hd,2.5);
 if(live&&Rw.y>gyB(Rw.x)+40&&Fw.y>gyB(Fw.x)+40){b.over=1.4;b.endMsg='Abgestürzt!';b.msg={s:'Abgestürzt!',t:3};snd('crash')}
 const na=Math.atan2(Fw.y-Rw.y,Fw.x-Rw.x),nowG=b.gr[0]||b.gr[1];
 if(!nowG){b.air+=dt;b.rot+=angD(na,b.lastA)}else{if(b.air>.3&&live){part(Rw.x,Rw.y+4,b.T.gr[0],Math.min(14,4+b.air*8|0),40);if(b.air>.8)b.shk=Math.max(b.shk||0,.15);const f=Math.floor((Math.abs(b.rot)+.9)/TAU);if(f>0){b.flips+=f;const bo=f*(5+5*uv('rahmen'));b.coins+=bo;b.msg={s:(f>1?f+'x ':'')+'Salto! +'+bo,t:1.6};snd('flip')}}b.air=0;b.rot=0}
 b.lastA=na;
 const wh=live&&b.gr[0]&&!b.gr[1],rel=angD(na,Math.atan2(gs(Rw.x),1));b.rel=rel;
 if(wh&&rel<-.15){b.wh=(b.wh||0)+dt}else if(b.wh){if(b.wh>1.5&&live){const bo=Math.min(20,Math.floor(b.wh*1.5*(1+.5*uv('rahmen'))));b.coins+=bo;b.msg={s:'Wheelie '+b.wh.toFixed(1)+' s! +'+bo,t:1.6};snd('flip')}b.wh=0}
 const sp=(Rw.x-Rw.px+Fw.x-Fw.px)/2/dt;b.wa+=sp*dt/5;if(gas)b.crank+=dt*9*gf;
 b.puste=Math.max(0,b.puste-(gas?dt*(.3+.7*gf):dt*.12));
 if(live&&b.puste<=0&&Math.abs(sp)<6&&nowG){b.stall+=dt;if(b.stall>1.4){b.over=1.2;b.endMsg='Puste leer!';b.msg={s:'Puste leer!',t:3};snd('no')}}else b.stall=0;
 const cx=(Rw.x+Fw.x)/2,cy=(Rw.y+Fw.y)/2-8;
 const nd=Math.max(0,Math.floor((cx-60)/10));if(nd>b.dist){b.dist=nd;b.progT=b.t}
 if(live&&b.puste<=0&&b.t-(b.progT||0)>4){b.over=1.2;b.endMsg='Puste leer!';b.msg={s:'Puste leer!',t:3};snd('no')}
 if(!b.goal&&b.dist>=300&&b.tr==0){b.goal=true;if(S.best[0]<300){b.msg={s:'300 m geschafft!',t:2.5};snd('ok')}}
 const mr=11+10*uv('magnet');
 for(const c of b.cs)if(!c.got){const y=(c.dy!=null?gyB(c.x)+c.dy:gy(c.x)-13);if(Math.hypot(c.x-cx,y-cy)<mr){c.got=1;b.coins++;snd('coin');part(c.x,y,'#f2c14e',4,40,.4)}}
 for(const c of b.bars)if(!c.got){const y=gy(c.x)-13;if(Math.hypot(c.x-cx,y-cy)<mr){c.got=1;b.puste=Math.min(b.pm,b.puste+8);snd('bar');b.msg={s:'Energieriegel!',t:1}}}
 b.cam.x+=(cx-110-b.cam.x)*Math.min(1,dt*6);b.cam.y+=(cy-100-b.cam.y)*Math.min(1,dt*4);
 genAhead();stepParts(dt);
 if(b.over){b.over-=dt;if(b.over<=0)finish()}}
function mixC(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+((1<<24)|(m(16)<<16)|(m(8)<<8)|m(0)).toString(16).slice(1)}
const FARCH=[[],[],[]];
function bgFar(T_,ti){const k='far'+ti;if(cache[k])return cache[k];FARCH[ti]=[];const c=mixC(T_.hl[1],T_.sky[1],.45),lt=mixC(c,T_.sky[3],.35);
 return cache[k]=mk(640,100,()=>{const hh=100;let x=4;let i=0;
  while(x<620){const r=hash(i*13+ti*7),s=x;i++;
   if(r<.22){const h=50+hash(i)*30;for(let y=hh-h;y<hh;y++){P(s+((y&4)?0:4),y,1,1,c)}P(s,hh-h,1,h,c);P(s+4,hh-h,1,h,c);for(let y=hh-h;y<hh;y+=4)L(s,y,s+4,y+4,c);
    const jl=30+hash(i+3)*20;P(s-10,hh-h,jl+10,2,c);for(let q=0;q<jl;q+=4)L(s+q,hh-h+2,s+q+2,hh-h,c);P(s-12,hh-h-2,6,6,c);const hx=s+jl-6;P(hx,hh-h+2,1,10+hash(i+5)*14,c);P(hx-2,hh-h+12+hash(i+5)*14,5,3,c);x+=jl+10}
   else if(r<.42){const w=8+hash(i)*6,h=44+hash(i+1)*30;FARCH[ti].push([s+w/2,hh-h]);P(s,hh-h,w,h,c);P(s-1,hh-h,w+2,3,c);for(let y=hh-h+8;y<hh-4;y+=7)P(s+2,y,w-4,1,lt);x+=w+6}
   else if(r<.62){const w=40+hash(i)*30,h=12+hash(i+2)*10;for(let q=0;q<w;q++){const e=Math.sin(q/w*Math.PI);P(s+q,hh-h*e-4,1,h*e+4,c)}P(s+w*.3,hh-h-10,3,10,c);P(s+w*.3-6,hh-h-10,15,2,c);for(let q=6;q<w-6;q+=7)px(s+q,hh-h*.55,lt);x+=w+4}
   else if(r<.82){let bx=s;for(let n=0;n<3+hash(i)*3;n++){const w=10+hash(i+n)*12,h=22+hash(i*3+n)*36;P(bx,hh-h,w,h,c);for(let y=hh-h+4;y<hh-4;y+=5)for(let q=2;q<w-2;q+=4)if(hash(y*q+n+i)>.6)px(bx+q,y,lt);bx+=w+1}x=bx+6}
   else{const h=40+hash(i)*20;P(s,hh-h,1,h,c);L(s,hh-h+4,s-8,hh,c);L(s,hh-h+4,s+8,hh,c);P(s-3,hh-h+8,7,1,c);x+=16}
   x+=4+hash(i+9)*16}
  P(0,hh-6,640,6,c)})}
function bgNear(T_,ti){const k='near'+ti;if(cache[k])return cache[k];const c=mixC(shade(T_.gr[1]),T_.hl[0],.35),d=shade(c),hl=mixC(c,T_.sky[3],.3);
 return cache[k]=mk(640,56,()=>{const hh=56;for(let x=0;x<640;x+=2){const h=10+6*Math.sin(x/640*TAU*3+ti)+hash(Math.floor(x/6)+ti*5)*5;P(x,hh-h,2,h,c)}
  let x=10,i=0;while(x<620){const r=hash(i*17+ti*3+1),s=x;i++;const by=hh-12;
   if(r<.25){P(s,by-10,26,8,c);P(s+5,by-16,13,7,c);P(s+7,by-14,4,4,d);P(s+13,by-14,4,4,d);O(s+5,by-2,3,d);O(s+20,by-2,3,d);px(s+1,by-9,hl);x+=34}
   else if(r<.45){for(let n=0;n<3;n++){O(s+4+n*3,by-3-n*6,4,d);O(s+4+n*3,by-3-n*6,3,c)}x+=18}
   else if(r<.62){for(let n=0;n<2+(hash(i)*2|0);n++){P(s+n*8,by-12,7,13,c);P(s+n*8,by-9,7,1,hl);P(s+n*8,by-4,7,1,hl)}x+=26}
   else if(r<.8){for(let q=0;q<30;q+=6){P(s+q,by-14,2,15,c)}P(s,by-12,30,1,c);P(s,by-7,30,1,c);for(let q=0;q<30;q+=3)px(s+q,by-12+((q/3)&1),d);x+=36}
   else{P(s,by-4,24,4,c);P(s+3,by-8,18,4,c);P(s+8,by-12,8,4,c);P(s+20,by-22,2,18,c);P(s+14,by-22,14,2,c);x+=30}
   x+=6+hash(i+4)*22}})}
// Sprite in Graustufen (src/sprites/schrott-*.png) mit einer Farbrampe einfärben, dunkel nach hell
function tintSpr(k,ramp){const ck='tint'+k+ramp.join();if(cache[ck])return cache[ck];const im=spr(k);if(!im)return null;
 const c=mk(im.width,im.height,()=>g.drawImage(im,0,0)),x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),a=d.data,rgb=ramp.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
 for(let i=0;i<a.length;i+=4)if(a[i+3]){const q=rgb[Math.round(a[i]/255*(rgb.length-1))];a[i]=q[0];a[i+1]=q[1];a[i+2]=q[2]}x.putImageData(d,0,0);return cache[ck]=c}
// Bodenspalte: Erdkante und Gestein, darunter wiederholt sich das Gestein bis zum Bildrand
function bodenTex(T_,ti){const k='boden'+ti;if(cache[k])return cache[k];const b=tintSpr('schrott-boden',[shade(T_.gr[2]),T_.gr[2],T_.gr[1],mixC(T_.gr[1],T_.gr[0],.5),T_.gr[0]]);if(!b)return null;
 return cache[k]=mk(32,64+16*12,()=>{g.drawImage(b,0,0,32,64,0,0,32,64);for(let y=64;y<64+16*12;y+=16)g.drawImage(b,0,64,32,16,0,y,32,16)})}
// Deko, die es nur auf einer Strecke gibt (Sprites deko-*.png, Quellen in CREDITS.md).
// Feste Plätze alle `ab` Pixel, per hash() mal besetzt, mal leer; nie in Lücken und nicht am Start.
function dekoPlatz(cx,ab,fw,fn){for(let c=Math.floor((cx-fw)/ab);c<(cx+W)/ab+1;c++){const wx=c*ab+hash(c*3+.5)*ab*.4;if(wx<260||hash(c*7+.3)>.6||inGap(wx)||inGap(wx+fw))continue;fn(wx,c)}}
function dekoBild(im,n,i,x,y,fl){const fw=im.width/n;if(fl){g.save();g.translate(Math.round(x)+fw,0);g.scale(-1,1);g.drawImage(im,i*fw,0,fw,im.height,0,Math.round(y),fw,im.height);g.restore()}else g.drawImage(im,i*fw,0,fw,im.height,Math.round(x),Math.round(y),fw,im.height)}
// Sprite mit einer Farbe überziehen, damit es ins Licht der Strecke passt
function dekoTon(k,c,a){const ck='ton'+k+c+a;if(cache[ck])return cache[ck];const im=spr(k);if(!im)return null;return cache[ck]=mk(im.width,im.height,()=>{g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;P(0,0,im.width,im.height,c);g.globalAlpha=1;g.globalCompositeOperation='source-over'})}
function lvlDeko(b,ti,cx,cy){const t=b.t,fy=(wx,fw)=>Math.min(gy(wx+fw*.25),gy(wx+fw*.75))-cy;
 if(ti==0){const au=dekoTon('deko-autos','#3b2a3a',.15);if(au)dekoPlatz(cx,320,au.width/4,(wx,c)=>{const fw=au.width/4;dekoBild(au,4,Math.floor(hash(c*5)*4),wx-cx,fy(wx,fw)-au.height+4,hash(c*11)<.4)});
  const gr=spr('deko-greif');if(gr){const a=t*.3,x=W*.62+Math.cos(a)*90,y=30+Math.sin(a*2)*8;dekoBild(gr,5,Math.floor(t*7)%5,x-11,y,Math.sin(a)>0)}}
 else if(ti==1){const pf=dekoTon('deko-pfeiler','#2a2630',.5);if(pf)dekoPlatz(cx,230,32,(wx,c)=>{const x=Math.round(wx-cx),yb=fy(wx,32),top=yb-50-hash(c*13)*40;g.drawImage(pf,0,0,32,16,x,top,32,16);for(let y=top+16;y<yb;y+=16)g.drawImage(pf,0,22,32,Math.min(16,yb-y+2),x,y,32,Math.min(16,yb-y+2))});
  const wk=dekoTon('deko-werk','#2a2630',.3);if(wk)dekoPlatz(cx+110,190,60,(wx,c)=>{wx+=110;const n=1+Math.floor(hash(c*17)*3);for(let i=0;i<n;i++){const k=Math.floor(hash(c*19+i)*6),x=wx+i*22;dekoBild(wk,6,k,x-cx,fy(x,24)-wk.height+3)}})}
 else if(ti==2){const oq=spr('deko-oelquelle');if(oq)dekoPlatz(cx,340,24,(wx,c)=>dekoBild(oq,3,Math.floor(t*6+c)%3,wx-cx,fy(wx,24)-oq.height+3));
  const gf=dekoTon('deko-giftfass','#10141f',.25);if(gf)dekoPlatz(cx+150,210,40,(wx,c)=>{wx+=150;const n=1+Math.floor(hash(c*23)*3);for(let i=0;i<n;i++){const x=wx+i*15;dekoBild(gf,4,Math.floor(t*5+i*1.7+c)%4,x-cx,fy(x,16)-14)}})}}
function cloud(w,c){const k='cl'+w+c;if(cache[k])return cache[k];return cache[k]=mk(w,14,()=>{for(let x=0;x<w;x+=2){const e=Math.sin(x/w*Math.PI),h=Math.round(4+e*8*(.7+.3*hash(x/2|0)));P(x,14-h,2,h,c)}P(0,12,w,2,shade(c))})}
function bgSky(T_,ti,cx,yo,t){g.drawImage(grad(T_.sky,150),0,0);P(0,150,W,30,T_.sky[3]);
 if(ti==2){stars(40,t,90)}
 const sx=ti==2?90:70,sy=(ti==0?96:ti==1?70:40)+yo*.2,sr=ti==0?22:ti==1?16:12,sc=ti==0?'#ffd27a':ti==1?'#e07a5a':'#e8e4d4';
 g.globalAlpha=.18;D(sx,sy,sr+14,sc);g.globalAlpha=.3;D(sx,sy,sr+6,sc);g.globalAlpha=1;D(sx,sy,sr,sc);
 if(ti==0)for(let y=sy-4;y<sy+sr;y+=5)P(sx-sr,y,sr*2,1,T_.sky[2]);if(ti==2){D(sx-4,sy-3,3,'#d0ccbc');D(sx+4,sy+4,2,'#d0ccbc')}
 const cc=mixC(T_.sky[3],'#ffffff',ti==2?.05:.25);
 for(let i=0;i<5;i++){const w=40+hash(i+ti)*50,sp=3+i*1.5,x=((hash(i*5)*(W+w)-cx*.03-t*sp)%(W+w)+(W+w))%(W+w)-w;g.globalAlpha=ti==1?.5:.7;g.drawImage(cloud(Math.round(w/2)*2,i%2?cc:mixC(cc,T_.sky[1],.3)),Math.round(x),Math.round(14+hash(i*3)*44+yo*.2));g.globalAlpha=1}}
function bgAmb(T_,ti,cx,t){for(let i=0;i<18;i++){const sp=ti==1?-14:6+hash(i)*8;let x=((hash(i)*W*1.3-cx*(.4+hash(i+2)*.4)+t*(ti==0?-6:0))%W+W)%W,y;
  if(ti==1){y=((hash(i+5)*H-t*(10+hash(i)*14))%H+H)%H;px(x,y,hash(i*3+Math.floor(t*6))>.5?'#f2a040':'#f2d060')}
  else if(ti==2){y=60+hash(i+5)*70+Math.sin(t*1.3+i)*6;if(Math.sin(t*2+i*1.7)>.2){g.globalAlpha=.35;P(x-1,y-1,3,3,'#c8f08a');g.globalAlpha=1;px(x,y,'#eaffb0')}}
  else{y=((hash(i+5)*H+t*(6+hash(i)*6)+Math.sin(t+i)*4)%H+H)%H;px(x,y,'#f0c890')}}}
function drawBike(){const b_=R;if(b_.shk>0){b_.shk-=1/60;g.save();g.translate(Math.round(rnd(-2,2)),Math.round(rnd(-2,2)));drawBike0();g.restore()}else drawBike0()}
function drawBike0(){const b=R,T_=b.T,cx=b.cam.x,cy=b.cam.y,yo=clamp(-(cy+20)*.15,-10,40);
 const ti=b.tr;bgSky(T_,ti,cx,yo,b.t);elysium(250-(cx*.01%40),46+yo*.3,b.t,.8);
 tile(bgFar(T_,ti),cx*.06,34+yo*.4);
 {const fi=bgFar(T_,ti),o=(((cx*.06)%640)+640)%640;FARCH[ti].forEach(([x,y],i)=>{for(let k=0;k<2;k++){const X=x-o+k*640;if(X>-20&&X<W+20)steam(X,34+yo*.4+y,b.t*.8,.7,4,i)}})}
 tile(hills(T_.hl[0],T_.hl[1],T_.seed,80),cx*.12,72+yo*.5);
 {const zk=tintSpr('schrott-zacken',[shade(shade(T_.hl[1])),shade(T_.hl[1]),T_.hl[1],T_.hl[0],mixC(T_.hl[0],'#c8703a',.3)].map(c=>mixC(c,T_.sky[1],.3)));if(zk)tile(zk,cx*.3,50+yo*.8);else tile(hills(shade(T_.gr[1]),T_.hl[1],T_.seed+3,60),cx*.3,104+yo)}
 {const o=(((cx*.55)%640)+640)%640,gc=mixC(mixC(shade(T_.gr[1]),T_.hl[0],.35),'#c8703a',.25);for(let k=0;k<3;k++){const X=k*213+90-o;for(const X2 of[X,X+640])if(X2>-30&&X2<W+30)gear(X2,92+yo*1.2+30,13+(k%2)*5,10+(k%2)*2,b.t*(k%2?-.4:.5),gc,shade(gc))}}
 tile(bgNear(T_,ti),cx*.55,92+yo*1.2);bgAmb(T_,ti,cx,b.t);lvlDeko(b,ti,cx,cy);
 {const bt=bodenTex(T_,ti);for(let sx=0;sx<W;sx+=2){const wx=cx+sx,y=gy(wx)-cy;if(y>H)continue;if(bt){g.drawImage(bt,((Math.floor(wx)%32)+32)%32&~1,0,2,bt.height,sx,Math.round(y)-1,2,bt.height);if(y+bt.height<H)P(sx,y+bt.height-1,2,H-y,shade(T_.gr[2]));P(sx,y,2,1,T_.gr[0])}else{P(sx,y,2,H-y,T_.gr[2]);P(sx,y,2,3,T_.gr[0]);P(sx,y+3,2,3,T_.gr[1]);const c=Math.floor(wx/8);if(hash(c)>.78)P(sx,y+8+hash(c*3)*18,2,2,T_.gr[1])}if(hash(Math.floor(wx/8)*7)>.95&&(Math.floor(wx/2)%4==0))P(sx-1,y-2,4,3,'#8a8f98')}}
 {const dk=shade(T_.gr[2]),lt=mixC(T_.gr[1],'#c8c0b0',.25),tu=ti==1?'#8a8f98':mixC(T_.gr[0],ti==2?'#9ac050':'#d8b060',.45);
  for(let c=Math.floor(cx/22)-1;c<(cx+W)/22+1;c++){const wx=c*22+hash(c)*12;if(inGap(wx))continue;const x=wx-cx,y=gy(wx)-cy,r=hash(c*5+1);
   if(r<.12){O(x,y+16,4,lt);O(x,y+16,2,dk);for(let k=0;k<6;k++){const a=k/6*TAU;px(x+Math.cos(a)*5,y+16+Math.sin(a)*5,lt)}}
   else if(r<.22){P(x-8,y+20,16,3,lt);P(x-8,y+21,16,1,dk);P(x+8,y+19,2,5,lt)}
   else if(r<.3){P(x-3,y+12,6,9,dk);P(x-3,y+14,6,1,lt);P(x-3,y+18,6,1,lt)}
   else if(r<.36){O(x,y+26,5,dk);O(x,y+26,3,dk)}
   const q=hash(c*9+2);if(q<.55){for(let k=0;k<3;k++)P(x+k*2-2,y-2-((k&1)?2:0)-q*2,1,3+((k&1)?2:0),tu)}else if(q<.62&&ti!=1){P(x,y-5,1,5,tu);px(x-1,y-5,tu);px(x+1,y-6,'#e8d070')}}
  for(let sx=0;sx<W;sx+=2){const y=gy(cx+sx)-cy;if(y<H){const s1=Math.floor((cx+sx)/2);if(hash(s1*3+7)>.7)px(sx,y+30+Math.sin((cx+sx)/30)*3,dk);if(hash(s1)>.85)px(sx,y+1,lt)}}}
 for(const f of b.feat)if(f.k=='gap'){for(let x=f.a;x<f.b;x+=2){const y=gyB(x)-cy;P(x-cx,y+4,2,H,'#0c0806')}const ya=gy(f.a-1)-cy,yb=gy(f.b)-cy;P(f.a-cx-2,ya,2,H,b.T.gr[1]);P(f.b-cx,yb,2,H,b.T.gr[1])}else if(f.k=='ramp'){for(let x=f.a;x<f.b;x+=6){const y=gy(x)-cy;P(x-cx,y,2,gyB(x)-gy(x),'#8a8f98')}const y=gy(f.b-1)-cy;P(f.b-cx-2,y,2,gyB(f.b)-gy(f.b-1),'#5a5f70')}
 for(const sx of b.signs){const x=sx-cx;if(x<-20||x>W+20)continue;const y=gy(sx)-cy;P(x,y-16,2,16,'#5a3a22');for(let i=0;i<7;i++)P(x+1-i,y-28+i*1.6,i*2+1,2,'#f2c14e');TX('!',x+1,y-26,'#1b1208','center',8)}
 for(const o of b.oil){if(o.b<cx||o.a>cx+W)continue;for(let x=o.a;x<o.b;x+=2){const y=gy(x)-cy;P(x-cx,y-1,2,3,'#15121c');if(hash(Math.floor(x)+Math.floor(b.t*4))>.9)px(x-cx,y-1,'#7a6aaa')}}
 for(let m=100;m<b.dist+400;m+=100){const x=60+m*10-cx;if(x<-30||x>W+30)continue;const y=gy(60+m*10)-cy;P(x,y-20,2,20,'#5a3a22');P(x-12,y-30,26,11,'#e8e0c8');TX(String(m),x+1,y-28,'#4a2a1a','center',8)}
 const bm=S.best[b.tr];if(bm>0){const x=60+bm*10-cx,y=gy(60+bm*10)-cy;if(x>-20&&x<W+20){P(x,y-28,1,28,'#f3e6d0');P(x+1,y-28,10,6,'#e04848');TX('Rekord',x,y-40,'#f3e6d0','center',8)}}
 for(const c of b.cs)if(!c.got&&(c.dy!=null||!inGap(c.x)))coin(c.x-cx,(c.dy!=null?gyB(c.x)+c.dy:gy(c.x)-13)-cy,b.t);
 for(const c of b.bars)if(!c.got){const x=c.x-cx,y=gy(c.x)-13-cy+Math.sin(b.t*4)*1.5;P(x-2,y-5,5,10,'#3fbfae');P(x-2,y-2,5,3,'#e8e8ef');px(x-1,y-4,'#9ff')}
 const[Rw,Fw]=b.pts;const rs=(p)=>({x:p.x-cx,y:p.y-cy});const f=bikeFrame(rs(Rw),rs(Fw),b.wa,{fe:uv('feder'),rf:uv('reifen'),sq:b.sq});rider(f,S.av,b.crank,b.t);if(uv('klingel')){const hb=f.Hb,it=wearIt(S.av,'b');bikeBell(f,it,b.t,b.bellT>0);if(b.bellT>0)TX('Kling!',hb[0]+4,hb[1]-18-(.7-b.bellT)*10,'#f2c14e','center')}
 drawParts(cx,cy);
 bar(4,4,60,b.puste/b.pm,b.puste<6&&(b.t*4|0)%2?'#e04848':'#3fbfae','puste');
 TX(b.dist+' m',W/2,4,'#f3e6d0','center');
 hudCoins(b,8,b.t);
 if(b.t<6){const tc=isTouch();if(b.t>=3)keyHint(tc?['@kreis','=','@kipp']:['[>]','[D]','=','@kipp'],W/2,H-14);else if(!tc)keyHint(['[>]','[D]','@vor',' ',' ','[<]','[A]','@bremse'],W/2,H-14)}
 if(b.wh>.4)TX('Wheelie '+b.wh.toFixed(1)+' s',W/2,26,'#3fbfae','center');
 if(b.rel<-1.05&&!b.over&&(b.t*6|0)%2)TX('! Zu steil !',W/2,38,'#e04848','center');
 msgDraw()}
