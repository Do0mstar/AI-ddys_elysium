/* ---------- Drohne ---------- */
// Lieferdienst: frei erkundbare Schrottstadt, Zwei-Daumen-Steuerung mit Höhe halten.
const GD=165,WWD=1920,WHD=400,GYD=388;
function bMax(){return 75+25*uv('akku')}
const ropeL=()=>26-5*uv('winde');
// Gebäude: [Schlüssel, x, Breite, Dachhöhe y, Stil]
const DBLD=[
 ['hafen',20,90,360,'dock'],['kran',200,26,170,'kran'],['halle',360,140,300,'halle'],['robo',560,100,320,'brick'],['kamin1',690,18,200,'kamin'],['lager',740,70,260,'halle'],
 ['pad',900,120,250,'werk'],['katze',1060,60,330,'brick'],
 ['turmA',1130,50,150,'turm'],['turmB',1240,60,200,'turm'],['turmC',1370,55,120,'turm'],['shiba',1470,70,300,'brick'],
 ['kamin2',1600,20,220,'kamin'],['kamin',1680,20,180,'kamin'],['haus',1720,80,280,'brick'],['mast',1842,10,60,'mast']];
const DLOC={};for(const b of DBLD)DLOC[b[0]]={x:b[1]+b[2]/2,y:b[3],b};
// Missionen: von, nach, Typ, Lohn, Empfänger
const DMIS=[
 {f:'pad',to:'halle',typ:'norm',pay:20},{f:'halle',to:'kran',typ:'schwer',pay:35},{f:'turmA',to:'balkon',typ:'frag',pay:40},
 {f:'pad',to:'shiba',typ:'eil',pay:40,rc:'shiba'},{f:'kamin',to:'katze',typ:'norm',pay:35,rc:'katze'},{f:'robo',to:'turmC',typ:'frag',pay:50},
 {f:'hafen',to:'kamin',typ:'schwer',pay:55},{f:'balkon',to:'lager',typ:'eil',pay:55},{f:'lager',to:'haus',typ:'schwer',pay:60},{f:'pad',to:'mast',typ:'norm',pay:90,rc:'mast'}];
DLOC.balkon={x:1312,y:280,b:['balkon',1296,32,280,'balkon']};
// Geheimnisse: seltene Teile und eine Kiste an schwer erreichbaren Stellen (einmal pro Spielstand)
const DSEC=[{id:'s1',x:300,y:372,k:'part'},{id:'s2',x:536,y:372,k:'part'},{id:'s3',x:1397,y:40,k:'part'},{id:'s4',x:1345,y:374,k:'crate'},{id:'s5',x:1640,y:372,k:'part'}];
function dRects(){const rs=[{x:-40,y:GYD,w:WWD+80,h:40},{x:-40,y:-200,w:40,h:700},{x:WWD,y:-200,w:40,h:700},{x:-40,y:-40,w:WWD+80,h:44}];
 for(const[k,x,w,y]of DBLD){rs.push({x,y,w,h:GYD-y,k});if(k=='mast')rs.push({x:x-10,y:y,w:30,h:3,k:'mastp'})}
 rs.push({x:1296,y:280,w:32,h:4,k:'balkon'});
 // Wäscheleine zwischen Turm A und B (durchhängend, aus kleinen Stücken)
 for(let i=0;i<8;i++){const f=i/7,x=1180+f*60,y=215+Math.sin(f*Math.PI)*12;rs.push({x,y,w:8,h:2,k:'leine'})}
 return rs}
function newMission(r){S.dmd=S.dmd||[];const open=[];for(let i=0;i<DMIS.length&&open.length<2;i++)if(!S.dmd.includes(i))open.push(i);
 if(!open.length){const ks=Object.keys(DLOC);let f,to;do{f=ks[Math.random()*ks.length|0];to=ks[Math.random()*ks.length|0]}while(f==to||Math.abs(DLOC[f].x-DLOC[to].x)<200);
  const q=Math.random();return[{id:-1,f,to,typ:q<.25?'frag':q<.5?'eil':q<.7?'schwer':'norm',pay:30+Math.round(Math.abs(DLOC[f].x-DLOC[to].x)/30)}]}
 return open.map(i=>Object.assign({id:i},DMIS[i]))}
function spawnPk(r,m){const L_=DLOC[m.f];return{x:L_.x+(m.f=='pad'?30:0),y:L_.y-4,px:L_.x+(m.f=='pad'?30:0),py:L_.y-4,att:false,m}}
function startDrone(){const pad=DLOC.pad;
 R={k:'drone',t:0,over:0,endMsg:'',coins:0,pay:0,jobs:0,found:0,hearts:3,inv:0,bat:bMax(),bm:bMax(),msg:{s:'Lieferdienst',t:2},parts:[],tilt:0,shake:0,fails:0,
  D:{x:pad.x,y:pad.y-6,px:pad.x,py:pad.y-6},cam:{x:pad.x-W/2,y:pad.y-110},rects:dRects(),crane:{x:226,w:60,h:5,y0:215,a:28,s:1.1,y:215},
  cs:[],secs:DSEC.filter(s=>!(S.dsec||[]).includes(s.id)),react:null,beam:(S.dmd||[]).includes(9)?1:0,charging:false};
 const r=R;r.offers=newMission(r);r.pks=r.offers.map(m=>spawnPk(r,m));r.carry=null;
 // Münzspuren
 const trail=(x0,y0,x1,y1,n)=>{for(let i=0;i<n;i++){const f=i/(n-1);r.cs.push({x:x0+(x1-x0)*f,y:y0+(y1-y0)*f-Math.sin(f*Math.PI)*16,got:0})}};
 trail(980,200,1120,130,6);trail(820,230,700,170,5);trail(380,260,480,260,5);trail(1430,90,1560,140,5);trail(1700,140,1830,40,6);trail(140,320,260,300,5);trail(1180,250,1240,250,4);trail(560,360,660,360,4);
 mode='drone';setUI(pzBtn());setTouch('drone')}
function boxHit(p,hw,hh,rs){let imp=0;for(const q of rs){if(p.x+hw>q.x&&p.x-hw<q.x+q.w&&p.y+hh>q.y&&p.y-hh<q.y+q.h){
 const ol=p.x+hw-q.x,or=q.x+q.w-(p.x-hw),ot=p.y+hh-q.y,ob=q.y+q.h-(p.y-hh),m=Math.min(ol,or,ot,ob);let vx=p.x-p.px,vy=p.y-p.py;
 if(m===ot){p.y-=ot;imp=Math.max(imp,vy/DT);vy=-Math.max(0,vy)*.2;vx*=.8;p.onTop=q}else if(m===ob){p.y+=ob;imp=Math.max(imp,-vy/DT);vy=-Math.min(0,vy)*.2}else if(m===ol){p.x-=ol;imp=Math.max(imp,vx/DT);vx=-Math.max(0,vx)*.3}else{p.x+=or;imp=Math.max(imp,-vx/DT);vx=-Math.min(0,vx)*.3}
 p.px=p.x-vx;p.py=p.y-vy}}return imp}
const pkMass=m=>{let k=m&&m.typ=='schwer'?1-.2*uv('motor'):.5;if(uv('doppel'))k+=.3;return k};
function hurtDrone(){const r=R;if(r.inv>0||r.over)return;r.hearts--;r.inv=1.3;r.shake=.3;snd('hit');part(r.D.x,r.D.y,'#ffb04a',10,60);if(r.hearts<=0){r.over=1.6;r.endMsg='Absturz!';r.msg={s:'Absturz!',t:3};snd('crash')}}
// Eingabe: Daumen-Hebel (DS) oder Tasten
const DS={thr:0,roll:0};
function dInput(dt){const kt=(K.up?1:0)-(K.down?1:0),kr=(K.right?1:0)-(K.left?1:0);
 return{thr:clamp(DS.thr+kt,-1,1),roll:clamp(DS.roll+kr,-1,1)}}
function stepDrone(dt){const r=R,D_=r.D;r.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.inv>0)r.inv-=dt;if(r.shake>0)r.shake-=dt;
 const live=!r.over&&r.bat>0,inp=dInput(dt),thr=live?inp.thr:0,roll=live?inp.roll:0;
 r.tilt+=(roll-r.tilt)*Math.min(1,dt*7);
 // Wind am Ventilator, Dampf über den Kaminen
 let wx=0,wy=0;if(D_.x>1425&&D_.x<1580&&D_.y>270&&D_.y<330)wx=70*(1-(D_.x-1425)/155);
 for(const k of['kamin1','kamin2','kamin']){const b=DLOC[k],on=Math.sin(r.t*1.7+b.x)>.2;if(on&&Math.abs(D_.x-b.x)<14&&D_.y<b.y&&D_.y>b.y-70)wy=-160*(1-(b.y-D_.y)/70)}
 let vx=(D_.x-D_.px)/dt,vy=(D_.y-D_.py)/dt;D_.px=D_.x;D_.py=D_.y;
 const mot=1+.12*uv('motor'),vyT=-thr*75*mot;
 let ay=live?clamp((vyT-vy)*5,-420*mot,420*mot):GD;ay+=wy;
 const ax=r.tilt*200*mot-vx*1.3+wx;
 vx+=ax*dt;vy+=ay*dt;D_.x+=vx*dt;D_.y+=vy*dt;
 // Pakete: das gehakte hängt am Seil, die anderen liegen auf den Dächern
 for(const pk of r.pks){let pvx=pk.x-pk.px,pvy=pk.y-pk.py;const dmp=pk.att?(.35+.9*uv('winde'))*dt:.1*dt;pvx*=1-dmp;pvy*=1-dmp;pk.px=pk.x;pk.py=pk.y;pk.x+=pvx+(pk.att?wx*.5*dt*dt:0);pk.y+=pvy+GD*dt*dt;
  if(pk.att){const dx=pk.x-D_.x,dy=pk.y-D_.y,d=Math.hypot(dx,dy)||1,Lr=ropeL();if(d>Lr){const m=pkMass(pk.m),df=(d-Lr)/d,wd=m/(1+m),wp=1/(1+m);D_.x+=dx*df*wd;D_.y+=dy*df*wd;pk.x-=dx*df*wp;pk.y-=dy*df*wp}}}
 r.crane.y=r.crane.y0+Math.sin(r.t*r.crane.s)*r.crane.a;
 const rs=r.rects.concat([r.crane]);D_.onTop=null;
 const iD=boxHit(D_,8,3,rs);if(iD>85)hurtDrone();
 for(const pk of r.pks){pk.onTop=null;const iP=boxHit(pk,4,4,rs);const m=pk.m;
  if(pk.att&&iP>40){const lim=m.typ=='frag'?70+45*uv('polster'):125;if(iP>lim){if(m.typ=='frag'){pk.broken=1;pk.att=false;r.carry=null;r.fails++;r.msg={s:'Kaputt!',t:1.6};snd('no');part(pk.x,pk.y,'#b0703a',12,60)}else{pk.cond=Math.max(30,(pk.cond||100)-20);r.msg={s:'Autsch! '+pk.cond+' %',t:1.3};snd('hit')}}}}
 // Funkenvorhang zwischen Halle und Robo-Werkstatt
 r.sparkOn=Math.sin(r.t*2.2)>.3;if(r.sparkOn&&D_.x>514&&D_.x<534&&D_.y>230&&D_.y<GYD)hurtDrone();
 // Akku: auf dem Startfeld laden
 const onPad=D_.onTop&&D_.onTop.k=='pad'&&Math.abs(vx)<20;r.charging=onPad&&r.bat<r.bm;
 if(onPad)r.bat=Math.min(r.bm,r.bat+dt*18);else r.bat=Math.max(0,r.bat-dt*(1+(thr>0?.25:0)));
 if(!r.over&&r.bat<=0){r.batT=(r.batT||0)+dt;if(r.batT>2.2||iD>0){r.over=1.4;r.endMsg='Akku leer!';r.msg={s:'Akku leer!',t:3};snd('no')}}else r.batT=0;
 // Einhaken
 if(!r.carry)for(const pk of r.pks){if(pk.broken||pk.att)continue;if(Math.abs(D_.x-pk.x)<11&&pk.y-D_.y>3&&pk.y-D_.y<ropeL()+10){pk.att=true;r.carry=pk;pk.t0=r.t;pk.cond=100;snd('hook');r.msg={s:'Eingehakt!',t:1};break}}
 // Abliefern: Paket ruht auf dem Zieldach
 const c=r.carry;if(c){const tb=c.m.to,on=c.onTop&&(c.onTop.k==tb||(tb=='mast'&&c.onTop.k=='mastp'));c.rest=on?(c.rest||0)+dt:0;
  if(c.rest>.3){const m=c.m;let pay=m.pay;if(m.typ=='eil'){const lim=25+6*uv('navi'),lft=lim-(r.t-c.t0);if(lft>0)pay+=Math.round(lft*1.5)}pay=Math.round(pay*(c.cond||100)/100*(uv('doppel')?2:1));
   r.pay+=pay;r.jobs++;c.att=false;r.carry=null;c.done=1;snd('ok');r.msg={s:'Geliefert! +'+pay,t:1.6};part(c.x,c.y-4,'#f2c14e',12,50);
   r.react={t:0,rc:m.rc||'bot',x:DLOC[m.to].x,y:DLOC[m.to].y};
   if(m.id>=0){S.dmd=S.dmd||[];if(!S.dmd.includes(m.id))S.dmd.push(m.id);if(m.id==9){r.beam=.01;S.crates=(S.crates||0)+1;r.msg={s:'Der Mast funkt nach Elysium!',t:3};snd('up')}save()}}}
 // Neue Aufträge, wenn alle angebotenen erledigt oder kaputt sind
 if(!r.carry&&r.pks.every(p=>p.done||p.broken)){r.offers=newMission(r);r.pks=r.offers.map(m=>spawnPk(r,m))}
 r.pks=r.pks.map(p=>p.broken&&p.y>GYD-6?spawnPk(r,p.m):p);
 if(r.react){r.react.t+=dt;if(r.react.t>3)r.react=null}if(r.beam>0&&r.beam<1)r.beam=Math.min(1,r.beam+dt*.5);
 const mr=10+9*uv('magnet');for(const q of r.cs)if(!q.got&&Math.hypot(q.x-D_.x,q.y-D_.y)<mr){q.got=1;r.coins++;snd('coin');part(q.x,q.y,'#f2c14e',4,40,.4)}
 for(const s of r.secs)if(!s.got&&Math.hypot(s.x-D_.x,s.y-D_.y)<12){s.got=1;S.dsec=S.dsec||[];S.dsec.push(s.id);if(s.k=='crate'){S.crates=(S.crates||0)+1;r.msg={s:'Rostige Kiste gefunden!',t:2}}else{r.found++;r.msg={s:'Seltenes Teil!',t:1.5}}save();snd('flip');part(D_.x,D_.y,'#9ff',10,50)}
 // Kamera
 const cx=clamp(D_.x-W/2+r.tilt*30,0,WWD-W),cy=clamp(D_.y-H*.55,-20,WHD-H);r.cam.x+=(cx-r.cam.x)*Math.min(1,dt*4);r.cam.y+=(cy-r.cam.y)*Math.min(1,dt*4);
 stepParts(dt);if(r.over){r.over-=dt;if(r.over<=0)finish()}}
// ---------- Zeichnen ----------
function dBuilding(b,t,ox,oy){const[k,x0,w,y0,st]=b,x=x0-ox,y=y0-oy,h=GYD-y0;if(x>W||x+w<0)return;
 if(st=='kamin'){P(x,y,w,h,'#6b4630');for(let yy=y+4;yy<y+h;yy+=6)P(x,yy,w,1,'#5a3a28');P(x-2,y,w+4,4,'#3a2618');return}
 if(st=='mast'){for(let yy=y;yy<y+h;yy+=8){L(x,yy,x+w,yy+8,'#3a3a48');L(x+w,yy,x,yy+8,'#3a3a48')}P(x,y,2,h,'#2a2a38');P(x+w-2,y,2,h,'#2a2a38');P(x-10,y,30,3,'#5a5f70');if((t*1.5|0)%2)P(x+4,y-4,2,2,'#ff5a3a');return}
 if(st=='kran'){P(x,y,3,h,'#8a6a2a');P(x+w-3,y,3,h,'#8a6a2a');for(let yy=y;yy<y+h;yy+=10){L(x,yy,x+w,yy+10,'#6a5020');L(x+w,yy,x,yy+10,'#6a5020')}P(x-4,y,w+8,4,'#a8822e');P(x+6,y+6,w-12,10,'#3a3a48');P(x+8,y+8,5,5,'#ffd27a');return}
 const pal={dock:['#4a4a58','#5a5f70'],halle:['#6b4630','#7a5236'],brick:['#7a3a2a','#8a4a3a'],werk:['#5a4a42','#6a5a50'],turm:['#4a5060','#5a6274']}[st]||['#555','#666'];
 P(x,y,w,h,pal[0]);P(x,y,w,2,'#9aa0aa');P(x,y,2,h,'#2a1f19');
 if(st=='halle')for(let i=0;i<w;i+=14){L(x+i,y,x+i+7,y-6,'#3a2618');L(x+i+7,y-6,x+i+7,y,'#3a2618')}
 for(let yy=y+8;yy<y+h-8;yy+=12)for(let xx=x+6;xx<x+w-6;xx+=10){const lit=hash(xx*.31+yy*.7+x0)>.55;P(xx,yy,5,6,lit?((t*.2+hash(xx+yy))%1>.97?'#fff3b0':'#ffd27a'):'#2a2030')}
 if(st=='werk'){P(x+20,y-2,w-40,2,'#3fbfae');for(let i=0;i<w-40;i+=8)P(x+20+i,y-2,4,2,'#f2c14e');TX('WERKSTATT',x+w/2,y+6,'#f3e6d0','center')}}
function dFig(rc,x,y,t,happy){if(rc=='shiba'){shiba(x,y,.6);if(happy)for(let i=0;i<3;i++){const q=(t*1.2+i/3)%1;P(x-6+i*6,y-30-q*14,3,3,'#ff6a8a')}return}
 if(rc=='katze'){if(happy||(S.dmd||[]).includes(4)){P(x-14,y-10,28,10,'#b0703a');P(x-14,y-10,28,2,'#d8a060');sleepCat(x,y-8,t)}else sleepCat(x,y,t);return}
 if(rc=='mast')return;
 const hop=happy?Math.abs(Math.sin(t*8))*4:0;P(x-4,y-11-hop,8,8,'#8a8f98');P(x-3,y-10-hop,2,2,'#9ff');P(x+1,y-10-hop,2,2,'#9ff');P(x-3,y-3-hop,2,3,'#5a5f70');P(x+1,y-3-hop,2,3,'#5a5f70');L(x,y-11-hop,x,y-15-hop,'#5a5f70');px(x,y-16-hop,(t*3|0)%2?'#ff5a3a':'#f2c14e');
 if(happy)for(let i=0;i<2;i++){const q=(t+i/2)%1;P(x-8+i*14,y-22-q*12,3,3,'#ff6a8a')}}
function dPk(pk){const x=Math.round(pk.x-4-R.cam.x),y=Math.round(pk.y-4-R.cam.y),m=pk.m;
 if(m.typ=='schwer'){P(x,y,8,8,'#5a5f70');P(x,y,8,1,'#9aa0aa');P(x+3,y,2,8,'#3a3f50')}else{P(x,y,8,8,'#b0703a');P(x+3,y,2,8,'#e8d090');P(x,y+7,8,1,'#7a4a22')}
 if(m.typ=='frag')P(x+1,y+2,2,3,'#e04848');if(m.typ=='eil')P(x+5,y+1,2,2,'#f2c14e')}
function drawDroneRun(){const r=R,t=r.t,D_=r.D;let sx=0,sy=0;if(r.shake>0){sx=Math.round(rnd(-2,2));sy=Math.round(rnd(-2,2))}
 const ox=Math.round(r.cam.x)-sx,oy=Math.round(r.cam.y)-sy;
 g.drawImage(grad(['#2a1f3a','#5a3346','#9a5040','#d8844a'],180),0,0);
 const ey0=66-(oy-150)*.12;elysium(84-ox*.05,ey0,t,.7);
 if(r.beam>0){const mx=DLOC.mast.x-ox,my=DLOC.mast.y-oy,ex=84-ox*.05,ey=ey0+10,f=r.beam;g.globalAlpha=.35+.15*Math.sin(t*6);L(mx,my-4,mx+(ex-mx)*f,my-4+(ey-my+4)*f,'#9ff');L(mx+1,my-4,mx+1+(ex-mx)*f,my-4+(ey-my+4)*f,'#e8fff8');g.globalAlpha=1}
 tile(hills('#4a3036','#3a262c',8,90),-ox*.3,150-(oy-150)*.3);tile(hills('#5a3a3a','#4a2f30',3,70),-ox*.5,190-(oy-150)*.5);{const hy=Math.min(H,240-(oy-150)*.5);if(hy<H)P(0,hy,W,H-hy,'#4a2f30');const gy=GYD-oy;if(gy<H){P(0,gy,W,H-gy,'#3a2a22');P(0,gy,W,1,'#6a4a36');for(let i=0;i<W;i+=7){const q=hash(Math.floor((i+ox)/7));if(q>.6)P(i-((ox%7)+7)%7,gy+2+(q*6|0),3,2,'#5a4030')}}}
 // Hafenwasser
 P(-ox,GYD-oy-6,20,6,'#2a4a5a');P(110-ox,GYD-oy-6,90,6,'#2a4a5a');for(let i=0;i<6;i++)P(112-ox+((t*8+i*15)%86),GYD-oy-6,4,1,'#6a9aaa');
 for(const b of DBLD)dBuilding(b,t,ox,oy);
 // Balkon, Wäscheleine
 P(1296-ox,280-oy,32,4,'#5a5f70');P(1296-ox,284-oy,2,6,'#3a3a48');
 for(let i=0;i<8;i++){const f=i/7,x=1180+f*60-ox,y=215+Math.sin(f*Math.PI)*12-oy;P(x,y,8,1,'#d8d0c0');if(i%2)P(x+2,y+1,4,6,['#e04848','#3fbfae','#f2c14e','#8a5ad0'][i>>1])}
 // Ventilator an Turm C
 {const vx=1425-ox,vy=300-oy;P(vx,vy-10,6,20,'#3a3a48');const a=t*20;for(let k=0;k<3;k++){const q=a+k*2.1;L(vx+6,vy,vx+6+Math.cos(q)*2,vy+Math.sin(q)*9,'#9aa0aa')}
  g.globalAlpha=.3;for(let i=0;i<8;i++){const q=(t*1.5+i/8)%1;P(vx+10+q*140,vy-8+(i*7)%18,6,1,'#e8d8c8')}g.globalAlpha=1}
 // Dampf über Kaminen
 for(const k of['kamin1','kamin2','kamin']){const b=DLOC[k],on=Math.sin(r.t*1.7+b.x)>.2;for(let i=0;i<5;i++){const q=(t*1.2+i/5)%1;g.globalAlpha=(on?.55:.18)*(1-q);D(b.x-ox+Math.sin(q*5+i)*3,b.y-oy-4-q*60,2+q*5,'#e8e0d8')}g.globalAlpha=1}
 // Kran
 {const c=r.crane,x=c.x-ox,y=c.y-oy;L(x+c.w/2,170-oy,x+c.w/2,y,'#2a2a38');P(x,y,c.w,c.h,'#f2c14e');for(let i=0;i<c.w;i+=6)P(x+i,y,3,c.h,'#2a2a38')}
 // Funkenvorhang
 {P(512-ox,224-oy,24,6,'#4a4a58');if(r.sparkOn)for(let i=0;i<14;i++)px(514-ox+hash(i+Math.floor(t*20))*20,230-oy+hash(i*3+Math.floor(t*20))*(GYD-230),i%2?'#fff3b0':'#ffb04a');else if((t*8|0)%2)px(524-ox,232-oy,'#ffb04a')}
 // Bewohner
 for(const k of['halle','robo','turmA','turmC','haus','lager','kran','kamin','hafen','balkon']){const L_=DLOC[k];if(k=='kran'||k=='kamin')continue;dFig('bot',L_.x-ox+(k=='balkon'?-10:-14),L_.y-oy,t,r.react&&r.react.rc=='bot'&&Math.abs(r.react.x-L_.x)<2)}
 dFig('shiba',DLOC.shiba.x-ox+10,DLOC.shiba.y-oy,t,r.react&&r.react.rc=='shiba');dFig('katze',DLOC.katze.x-ox,DLOC.katze.y-oy,t,r.react&&r.react.rc=='katze');
 // Münzen, Geheimnisse, Pakete
 for(const q of r.cs)if(!q.got)coin(q.x-ox,q.y-oy,t);
 for(const s of r.secs)if(!s.got){if(s.k=='crate'){const x=s.x-ox,y=s.y-oy;P(x-6,y-5,12,10,'#8a5a30');P(x-6,y-5,12,2,'#9aa0aa');px(x,y-1,'#d8a845')}else bolt(s.x-ox,s.y-oy,t)}
 for(const pk of r.pks)if(!pk.done||pk.y<GYD){if(pk.att)L(D_.x-ox,D_.y+2-oy,pk.x-ox,pk.y-4-oy,'#1b1208');if(!pk.done)dPk(pk)}
 for(const pk of r.pks)if(!pk.att&&!pk.done&&!pk.broken){const x=pk.x-ox,y=pk.y-oy-14+Math.sin(t*5)*2;TX('!',x,y-6,'#f2c14e','center')}
 if(!(r.inv>0&&(t*20|0)%2))drone(D_.x-ox,D_.y-oy,r.tilt,t);
 drawParts(ox,oy);
 // Ziel-Marker und Randpfeil
 let tx,ty,col;if(r.carry){const L_=DLOC[r.carry.m.to];tx=L_.x;ty=L_.y-10;col='#3fbfae'}else{let best=null;for(const pk of r.pks)if(!pk.done&&!pk.broken&&!pk.att){const d=Math.hypot(pk.x-D_.x,pk.y-D_.y);if(!best||d<best.d)best={d,pk}}if(best){tx=best.pk.x;ty=best.pk.y-10;col='#f2c14e'}}
 if(tx!=null){const sx_=tx-ox,sy_=ty-oy;if(sx_>8&&sx_<W-8&&sy_>20&&sy_<H-8){if(r.carry){const ay=sy_-8+Math.sin(t*5)*2;for(let i=0;i<4;i++)P(sx_-i,ay+i,i*2+1,1,col)}}
  else{const cx=W/2,cy=H/2,a=Math.atan2(sy_-cy,sx_-cx),ex=clamp(cx+Math.cos(a)*200,10,W-10),ey=clamp(cy+Math.sin(a)*200,22,H-12);g.save();g.translate(ex,ey);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(6,0);g.lineTo(-4,-5);g.lineTo(-4,5);g.fill();g.restore();TX(Math.round(Math.hypot(tx-D_.x,ty-D_.y)/10)+'m',ex,ey+(ey>H/2?-14:7),col,'center')}}
 // HUD
 for(let i=0;i<3;i++)heart(4+i*9,3,i<r.hearts);
 bar(34,3,50,r.bat/r.bm,r.bat<10&&(t*4|0)%2?'#e04848':r.charging?'#9ff':'#5aff8a',r.charging?'Lädt':'Akku');
 TX('Lohn '+r.pay,W/2+10,2,'#f2c14e','center');hudCoins(r,7,t);
 if(r.carry){const m=r.carry.m;let info={frag:'Zerbrechlich',eil:'Eilig',schwer:'Schwer',norm:'Paket'}[m.typ];if(m.typ=='eil'){const l=Math.max(0,Math.ceil(25+6*uv('navi')-(r.t-r.carry.t0)));info+=': '+l+' s'}if((r.carry.cond||100)<100)info+=' · '+r.carry.cond+' %';TX(info,4,H-11,'#f3e6d0')}
 else if(r.t<6&&r.jobs==0)TX(touch.className=='on'?'Links: hoch/runter · Rechts: neigen':'Hoch/Runter: W S · Neigen: A D',W/2,H-12,'#f3e6d0','center');
 if(r.bat<r.bm*.25&&!r.charging&&(t*2|0)%2)TX('Akku schwach: zurück zur Werkstatt!',W/2,24,'#ff7a6a','center');
 msgDraw()}
