/* ---------- Gleitflug ---------- */
const GXE=5200,GYE=650;
// Gleiter-Grafik: Holz-Segler (Standard) und Fledermaus (Skin). Zwei Ebenen, damit die Figur im Cockpit dazwischen sitzt.
function glPoly(pts,c){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(([x,y])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)});
 for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){let ins=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>y+.5)!=(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)ins=!ins}if(ins)px(x,y,c)}}
function glEdge(pts,c){for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];L(a[0],a[1],b[0],b[1],c)}}
const GLK=[{n:'Holz-Segler',d:'Lackiertes Holz mit Messingbeschlägen'},{n:'Fledermaus',d:'Lederflügel, du hängst darunter',req:'Lande einmal auf Elysium'}];
const glSkin=()=>(S.gsk==1&&S.u.ely)?1:0;
// Kessel (Upgrade Dampf-Booster) mit Düse nach hinten
function glBoiler(x,y,big,boost,f,idle){const o='#2a1608',cu='#c8703a',cl='#e89a5a',br='#d8a845',w=big?11:8,h=big?5:4;P(x-1,y-1,w+2,h+2,o);P(x,y,w,h,cu);P(x,y,w,1,cl);P(x,y+h-1,w,1,'#8a4a22');px(x+2,y+1,br);px(x+w-3,y+1,br);
 if(big){D(x+w-3,y+2,1.5,'#f0e2c0');px(x+w-3,y+2,'#c83a2a')}P(x-4,y+1,4,2,o);P(x-3,y+1,3,1,br);
 if(boost){P(x-9,y+1,5,2,'#ffd27a');P(x-11-f,y+1,2,2,'#fff3b0');g.globalAlpha=.6;D(x-13-f*2,y+2,2,'#e8e0d8');g.globalAlpha=1}else if(idle){g.globalAlpha=.5;D(x-6,y,1.5,'#e8e0d8');g.globalAlpha=1}}
function glSpr(sk,p,boost,t,layer){const f=(t*12|0)%2,idle=(t*3|0)%2,k='gl'+sk+layer+p.map(Number).join('')+(boost?1:0)+f+idle;if(cache[k])return cache[k];
 return cache[k]=mk(64,40,()=>{g.translate(0,8);const o='#2a1608',br='#d8a845',w1='#8a4a22',w2='#b06a3a',w3='#d89a5a',w4='#f0c890';
  if(sk==0){if(layer==0){// Leitwerk
    glPoly([[4,5],[10,5],[14,14],[7,14]],o);glPoly([[5,6],[9,6],[12,13],[8,13]],w2);P(5,6,4,1,br);P(6,9,4,1,'#c83a2a');P(2,14,11,2,o);P(3,14,9,1,w3);
    // Rumpf
    const rows=[[10,50],[8,55],[8,58],[12,55],[20,48]];rows.forEach(([a,b],i)=>P(a-1,14+i,b-a+2,1,o));rows.forEach(([a,b],i)=>P(a,14+i,b-a,1,i==0?w3:i<3?w2:w1));
    for(let x=12;x<54;x+=6)px(x,16,w1);[20,32].forEach(x=>P(x,14,1,5,br));P(55,15,4,3,br);px(58,16,'#fff3b0');
    // Cockpit-Öffnung
    P(41,13,11,2,o);P(42,13,9,2,'#2a1a10');
    // Doppeldecker: unterer Flügel am Rumpf, Streben zum oberen
    const x0=p[1]?28:32;glPoly([[x0,19],[54,18],[55,19],[52,20],[x0,20]],w2);glEdge([[x0,19],[54,18],[55,19],[52,20],[x0,20]],o);P(x0,19,2,1,br);
    L(37,-2,36,14,o);L(38,-2,37,14,br);
    // oberer Flügel über der Figur, ferne Spitze nach hinten oben
    const wt=[[x0-6,-10],[x0+2,-5],[x0+2,-4],[x0-5,-8]];glPoly(wt,w2);glEdge(wt,o);
    const af=[[x0,-4],[x0+5,-6],[50,-7],[55,-6],[57,-4],[54,-3],[x0,-3]];glPoly(af,w3);P(x0+5,-6,46-x0,1,w4);glEdge(af,o);for(let x=x0+4;x<54;x+=4)px(x,-5,w1);P(x0,-4,2,1,br);
    // Kufe
    P(34,19,14,1,o);P(35,20,12,1,br);L(38,18,37,19,o);L(45,18,46,19,o);
    if(p[3])glBoiler(20,19,p[4],boost,f,idle)}
   else{// vorn: Cockpitrand, vordere Strebe und Windschutz bzw. Glaskanzel
    L(54,-3,54,14,o);L(55,-3,55,14,br);
    P(40,14,13,1,'#f0c890');P(40,14,1,1,o);P(52,14,1,1,o);
    if(p[2]){g.globalAlpha=.35;glPoly([[41,13],[42,5],[46,0],[51,2],[53,13]],'#8fd8c8');g.globalAlpha=1;glEdge([[41,13],[42,5],[46,0],[51,2],[53,13]],'#5a8a84');px(49,2,'#e8fff8');px(50,3,'#e8fff8')}
    else{P(51,9,2,5,o);P(51,9,1,4,'#8fd8c8')}}}
  else{const l1='#4a2222',l2='#6a3030',l3='#8a4038';
   if(layer==0){const big=p[1],tx=big?2:8,pts=big?[[54,9],[40,6],[24,3],[tx,2],[7,8],[12,11],[17,10],[21,13],[27,12],[31,14],[36,13],[41,14],[45,12]]:[[54,9],[42,6],[28,4],[tx,3],[12,8],[16,11],[20,10],[24,13],[29,12],[33,14],[38,13],[42,14],[46,12]];
    glPoly(pts,l2);for(let x=tx+4;x<48;x+=3)L(x,5,x+1,6,l3);[[pts[4]],[pts[6]],[pts[8]],[pts[10]]].forEach(([q])=>L(52,9,q[0],q[1],'#8a6224'));L(54,9,pts[2][0],pts[2][1],br);L(pts[2][0],pts[2][1],tx,pts[3][1],br);glEdge(pts,o);
    // Gurte zur Figur
    L(42,11,38,17,o);L(42,11,46,17,o);D(42,11,1.5,br);
    if(p[3])glBoiler(24,15,p[4],boost,f,idle)}
   else{// Steuerbügel vor der Figur
    L(42,11,46,25,o);L(42,11,53,24,o);P(45,24,9,1,'#8a8f98');if(p[2]){g.globalAlpha=.4;P(52,17,2,7,'#8fd8c8');g.globalAlpha=1}}}})}
// Großer, detaillierter Holz-Doppeldecker für den Flug (Pixelgröße 1). Ebene 0 hinter, Ebene 1 vor der Figur.
function glBig(p,boost,t,layer){const f=(t*12|0)%2,idle=(t*3|0)%2,k='glB'+layer+p.map(Number).join('')+(boost?1:0)+f+idle;if(cache[k])return cache[k];
 return cache[k]=mk(120,60,()=>{const o='#2a1608',w1='#6a3418',w2='#8a4a22',w3='#b06a3a',w4='#d89a5a',w5='#f0c890',br='#d8a845',brd='#8a6224',brl='#fff3b0',fa='#efe4c8',fs='#c8b898',rd='#c83a2a',x0=p[1]?48:54,x1=p[1]?102:100;
  const sm=(a,b,x)=>{const q=clamp((x-a)/(b-a),0,1);return q*q*(3-2*q)};
  const top=x=>Math.round(33-2*sm(10,40,x)+4*sm(92,105,x)),bot=x=>Math.round(36+7*sm(10,50,x)-4*sm(85,105,x));
  if(layer==0){
   // Höhenleitwerk und Seitenflosse (Stoff auf Holzrahmen)
   const hs=[[2,33],[26,31],[28,34],[4,36]];glPoly(hs,w3);P(4,33,22,1,w4);glEdge(hs,o);
   const fin=[[10,33],[12,19],[16,15],[23,16],[27,31]];glPoly(fin,fa);for(let x=14;x<26;x+=3)L(x,18,x+1,31,fs);P(12,21,13,2,rd);P(12,26,14,2,rd);glEdge(fin,o);L(11,32,15,16,br);L(19,16,27,31,'#a89878');
   // hintere Strebe (hinter der Figur)
   P(59,12,3,20,o);P(60,12,1,20,w3);P(58,11,5,2,br);P(58,30,5,2,br);
   // Rumpf aus Holzplanken
   for(let x=10;x<=104;x++){const a=top(x),b=bot(x);P(x,a,1,b-a+1,o);for(let y=a+1;y<b;y++){const r=(y-a)/(b-a);px(x,y,r<.18?w5:r<.4?w4:r<.75?w3:w2)}}
   for(let x=12;x<102;x++){const a=top(x),b=bot(x),m=Math.round(a+(b-a)*.45),n=Math.round(a+(b-a)*.75);px(x,m,w2);px(x,n,w1);if((x+(x>50?7:0))%14==0)for(let y=a+2;y<b-1;y++)if(y!=m&&y!=n&&hash(x+y)>.3)px(x,y,w2)}
   [30,52,90].forEach(x=>{const a=top(x),b=bot(x);P(x,a,2,b-a+1,br);P(x+1,a,1,b-a+1,brd);for(let y=a+2;y<b;y+=3)px(x,y,brl)});
   // Cockpit-Öffnung
   P(64,29,23,4,o);P(65,30,21,3,'#1a100a');P(65,30,21,1,'#3a2418');
   // Nase aus Messing mit Spitze
   const ns=[[99,31],[106,33],[109,35],[106,38],[99,40]];glPoly(ns,br);P(100,33,6,1,brl);P(100,38,6,1,brd);glEdge(ns,o);D(109,35,1.5,brd);px(110,35,brl);
   // unterer Flügel unter dem Rumpf
   const lw=[[x0,42],[x1-6,41],[x1-2,42],[x1-4,44],[x0,45]];glPoly(lw,fa);P(x0+1,42,x1-x0-8,1,'#fff8e8');P(x0+1,44,x1-x0-6,1,fs);for(let x=x0+5;x<x1-4;x+=6)P(x,42,1,3,fs);glEdge(lw,o);P(x1-5,42,3,2,w3);
   // Kufe mit Federbeinen
   L(70,44,68,49,o);L(71,44,69,49,brd);L(84,44,86,49,o);L(85,44,87,49,brd);P(62,49,30,3,o);P(63,50,28,1,w3);P(91,47,3,3,o);px(92,48,w3);D(69,49,1.5,br);D(86,49,1.5,br);
   // Dampfkessel unter dem Heck
   if(p[3]){const big=p[4],bx=big?22:26,bw=big?24:18,by=big?41:42,bh=big?9:6;P(bx-1,by-1,bw+2,bh+2,o);P(bx,by,bw,bh,'#c8703a');P(bx,by,bw,1,'#e89a5a');P(bx,by+bh-1,bw,1,'#8a4a22');
    for(let x=bx+3;x<bx+bw;x+=5){P(x,by,1,bh,'#a85a2a');px(x,by+1,br);px(x,by+bh-2,br)}
    if(big){O(bx+bw-5,by+4,3,o);D(bx+bw-5,by+4,2.2,'#f0e2c0');L(bx+bw-5,by+4,bx+bw-4,by+2,rd);P(bx+6,by-3,2,3,brd);P(bx+5,by-4,4,1,br)}
    P(bx-7,by+2,7,3,o);P(bx-6,by+3,6,1,br);P(bx-9,by+1,3,5,o);P(bx-8,by+2,1,3,brd);
    if(boost){P(bx-17,by+2,8,3,'#ffd27a');P(bx-20-f*2,by+2,4,3,'#fff3b0');P(bx-14,by+3,5,1,'#fff');g.globalAlpha=.6;D(bx-23-f*3,by+3,3,'#e8e0d8');g.globalAlpha=1}
    else if(idle){g.globalAlpha=.5;D(bx-12,by+1,2,'#e8e0d8');g.globalAlpha=1}}}
  else{
   // gepolsterter Cockpitrand vor der Figur
   P(63,31,25,3,o);P(64,32,23,1,'#7a4a2a');for(let x=66;x<86;x+=4)px(x,32,'#a86a3a');
   // vordere Strebe, Spanndrähte und Windschutz
   P(93,12,3,20,o);P(94,12,1,20,w3);P(92,11,5,2,br);P(92,30,5,2,br);L(95,13,99,41,'#8a8f98');L(62,31,x0+2,42,'#8a8f98');
   if(p[2]){const cp=[[63,31],[64,21],[69,16],[81,14],[88,19],[90,31]];g.globalAlpha=.32;glPoly(cp,'#8fd8c8');g.globalAlpha=1;glEdge(cp,'#4a7a74');L(70,18,74,16,'#e8fff8');L(68,21,69,19,'#e8fff8');P(76,14,1,17,'#4a7a74')}
   else{P(87,24,4,8,o);P(88,25,2,6,'#8fd8c8');px(88,25,'#e8fff8');P(87,31,4,1,br)}
   // oberer Flügel über der Figur: Stoffbespannung, Rippen, Holz-Vorderkante
   const af=[[x0,11],[x0+8,8],[x1-12,7],[x1-3,8],[x1,10],[x1-4,12],[x0,12]];glPoly(af,fa);P(x0+8,8,x1-x0-20,1,'#fff8e8');P(x0+1,11,x1-x0-5,1,fs);for(let x=x0+5;x<x1-5;x+=6)P(x,9,1,3,fs);
   P(x1-6,8,4,4,w3);P(x1-6,8,4,1,w5);glEdge(af,o);P(x0,11,3,1,br);P(x0+1,12,x1-x0-6,1,brd)}})}
// Ganzer Gleiter ohne Figur (Hub, Story)
function gliderSprite(p,boost,t){const sk=glSkin(),k='glc'+sk+p.map(Number).join('')+(boost?1:0)+((t*12|0)%2)+((t*3|0)%2);if(cache[k])return cache[k];
 const a=glSpr(sk,p,boost,t,0),b=glSpr(sk,p,boost,t,1);return cache[k]=mk(64,40,()=>{g.drawImage(a,0,0);g.drawImage(b,0,0)})}
// Gleiter mit Figur, im schon verschobenen und gedrehten Koordinatensystem; s = Pixelgröße des Gleiters
function gliderDraw(p,boost,t,s){const sk=glSkin();
 if(sk==0){// großer Holz-Doppeldecker, Figur sitzt im Cockpit unter dem oberen Flügel
  g.imageSmoothingEnabled=false;g.drawImage(glBig(p,boost,t,0),-60,-34);g.save();g.beginPath();g.rect(-80,-60,160,57);g.clip();avatar(14,9,S.av,t);g.restore();g.drawImage(glBig(p,boost,t,1),-60,-34);return}
 g.save();g.scale(s,s);g.imageSmoothingEnabled=false;g.drawImage(glSpr(sk,p,boost,t,0),-32,-25);g.restore();
 g.save();g.translate(Math.round(.5*s),Math.round(3*s));g.rotate(Math.PI/2);avatar(0,0,S.av,t);g.restore();
 g.save();g.scale(s,s);g.imageSmoothingEnabled=false;g.drawImage(glSpr(sk,p,boost,t,1),-32,-25);g.restore()}
function startGlide(){const p=['h1','h2','h3','h4','h5'].map(uv),ramp=uv('rampe');
 R={k:'glide',t:0,over:0,endMsg:'',p,x:-140,y:48+22*ramp,v:0,a:0,launched:false,ph:'charge',q:0,idle:0,wob:0,upP:false,h0:48+22*ramp,v0:108+16*ramp,steam:(p[3]?2:0)+(p[4]?2.5:0)+uv('ztank'),sm:0,maxY:0,stall:0,coins:0,found:0,parts:[],msg:{s:'Kurbeln zum Spannen!',t:2.5},objs:[],shake:0,landed:0,win:false,boosting:false};
 R.sm=R.steam;const r=R;
 // Welt erzeugen
 r.th=[];for(let x=420;x<GXE-200;x+=rnd(480,800))r.th.push({x,s:rnd(36,58)});
 for(let x=260;x<GXE+300;x+=rnd(120,240)){const y=rnd(30,Math.min(620,80+x*.12)),n=3+(Math.random()*4|0);for(let i=0;i<n;i++)r.objs.push({k:'coin',x:x+i*14,y:y+Math.sin(i/(n-1||1)*Math.PI)*10})}
 for(let x=700;x<GXE;x+=rnd(400,700))r.objs.push({k:'bird',x,y:rnd(40,520),ph:rnd(0,6),bx:x});
 for(let x=900;x<GXE;x+=rnd(500,900))r.objs.push({k:'smog',x,y:rnd(150,300),w:rnd(80,140),h:rnd(30,50)});
 if(uv('greif')||Math.random()<.5)for(let x=1500;x<GXE;x+=rnd(1200,1800))r.objs.push({k:'part',x,y:rnd(150,450)});
 gBoostGen(r);mode='glide';setUI(pzBtn());setTouch('glide')}
const GL={u:0,id:null,y0:0,b:false};
function bindGlide(){const el=document.getElementById('gpad'),bb=document.getElementById('gboost');GL.u=0;GL.id=null;GL.b=false;
 if(el){const kn=el.querySelector('b');el.addEventListener('pointerdown',e=>{GL.id=e.pointerId;el.setPointerCapture(e.pointerId);GL.y0=e.clientY;e.preventDefault()});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==GL.id)return;const r=el.getBoundingClientRect();GL.u=clamp(-(e.clientY-GL.y0)/(r.height*.32),-1,1);kn.style.transform=`translateY(${-GL.u*32}%)`;e.preventDefault()});
  const up=e=>{if(e.pointerId===GL.id){GL.id=null;GL.u=0;kn.style.transform=''}};['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,up))}
 if(bb){const on=v=>e=>{GL.b=v;bb.classList.toggle('on',v);e.preventDefault()};bb.addEventListener('pointerdown',on(true));['pointerup','pointercancel','pointerleave'].forEach(n=>bb.addEventListener(n,on(false)))}}
function gpart(x,y,c,n,sp){for(let i=0;i<n;i++)R.parts.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp*.3,sp*1.4),l:.6*rnd(.6,1),c,gr:200})}
function gTherm(x,y){for(const t of R.th)if(Math.abs(x-t.x)<28&&y<220)return t.s*(1-y/260);return 0}
function gRock(x,y){const xc=GXE+100,hw=96;if(Math.abs(x-xc)>hw||y>GYE)return false;return y>GYE-90*(1-Math.abs(x-xc)/hw)-6}
// Booster auf der Strecke: Sprungmarkise, Dampfventil, Heißluftballon, Ventilator-Turm, Wäscheleine, Taubenschwarm
function gBoostGen(r){r.bz=[];const ks=['awn','vent','bal','fan','line','pig'];let x=560,i=0;
 while(x<GXE-450){if(i%6==0)for(let j=5;j>0;j--){const k=Math.random()*(j+1)|0;[ks[j],ks[k]]=[ks[k],ks[j]]}
  const k=ks[i%6];if(k!='bal'&&k!='pig'&&r.th.some(t=>Math.abs(t.x-x)<(k=='line'?130:70))){x+=60;continue}
  const o={k,x,ph:rnd(0,6),cd:0,sq:0};
  if(k=='awn')o.h=rnd(18,30);else if(k=='vent')o.per=rnd(2.6,3.4);else if(k=='fan')o.h=rnd(36,58);
  else if(k=='line'){o.h=rnd(28,42);o.w=rnd(60,78)}else if(k=='bal'){o.y0=rnd(120,Math.min(360,110+x*.05));o.y=o.y0}
  else o.y=rnd(50,Math.min(280,70+x*.05));
  r.bz.push(o);x+=rnd(300,500);i++}}
const lineY=(o,x)=>{const f=clamp((x-o.x)/o.w,0,1);return o.h-8*Math.sin(f*Math.PI)-(o.dip||0)*Math.sin(f*Math.PI)};
function gSling(r,dt){const o=r.sling;o.st+=dt;const k=o.st/.35;o.dip=18*Math.sin(Math.min(1,k)*Math.PI*.5);r.x+=r.v*.25*dt;r.y=lineY(o,r.x)+2;r.a=-.25;
 if(k>=1){r.sling=null;o.dip=0;o.cd=1.5;r.v=Math.max(r.v,90)+45;r.a=.5;r.msg={s:'Wäscheleinen-Schleuder!',t:1.2};snd('flip');gpart(r.x,r.y,'#efe4c8',8,40)}}
function gBoost(r,dt,oy){if(r.lift>0){r.lift-=dt;r.y+=r.liftV*dt}
 for(const o of r.bz){if(o.cd>0)o.cd-=dt;if(o.sq>0)o.sq-=dt;const dx=r.x-o.x;
  if(o.k=='awn'){if(o.cd<=0&&Math.abs(dx)<16&&oy>=o.h+1&&r.y<o.h+1){r.y=o.h+1;r.a=Math.max(r.a,.5);r.v=Math.max(r.v*1.15,115);o.cd=1;o.sq=.4;r.msg={s:'Boing!',t:1};snd('flip');gpart(r.x,r.y,'#c83a2a',6,30)}}
  else if(o.k=='vent'){const p=(r.t+o.ph)%o.per;o.on=p<.7?1-p/.7:0;
   if(Math.abs(dx)<22&&r.y<175){r.y+=(o.on?240*o.on:12)*dt;if(o.on){r.v+=40*o.on*dt;if(o.cd<=0){o.cd=o.per-.8;r.msg={s:o.on>.6?'Dampfstoß! Perfekt erwischt':'Dampfstoß',t:1};snd('up')}}}}
  else if(o.k=='bal'){if(!o.used){o.y=o.y0+Math.sin(r.t*.8+o.ph)*6;if(Math.hypot(dx,r.y-(o.y-6))<18){o.used=1;o.carry=1.4;r.lift=1.4;r.liftV=75;r.msg={s:'Ballon-Lift!',t:1.2};snd('hook')}}
   else if(o.carry>0){o.carry-=dt;o.x=r.x-4;o.y=r.y+30}else{o.y+=18*dt;o.x+=8*dt}}
  else if(o.k=='fan'){if(dx>4&&dx<150&&r.y>o.h-6&&r.y<o.h+44){r.v+=150*(1-dx/150)*dt;if(o.cd<=0){o.cd=2;r.msg={s:'Rückenwind!',t:1}}}}
  else if(o.k=='line'){if(!r.sling&&o.cd<=0&&dx>4&&dx<o.w-4){const ly=lineY(o,r.x);if(oy>=ly&&r.y<ly){r.sling=o;o.st=0;snd('hook')}}}
  else if(o.k=='pig'&&!o.used&&Math.abs(dx)<24&&Math.abs(r.y-o.y)<18){o.used=1;o.sc=r.t;r.lift=1;r.liftV=38;r.v+=10;r.msg={s:'Gurr! Tauben-Auftrieb',t:1.2};snd('coin');gpart(r.x,r.y,'#d8d8e0',10,40)}}}
function gBoostDraw(r,SX,SY,t){const gy=SY(0);
 for(const o of r.bz){const x=SX(o.x);if(x<-180||x>W+180)continue;
  if(o.k=='awn'){const top=SY(o.h+14),ay=SY(o.h),s=o.sq>0?Math.sin(o.sq*24)*o.sq*6:0;
   P(x-14,top,28,gy-top,'#5a3a2a');P(x-15,top-2,30,3,'#3a2618');P(x-9,ay+6,7,gy-ay-6,'#2a1a14');P(x+2,ay+6,8,8,'#f2c14e');P(x+3,ay+7,6,6,'#c87a3a');
   for(let i=0;i<8;i++)P(x-17+i*4,ay-2+s*.5,4,4+s,i%2?'#efe4c8':'#c83a2a');P(x-17,ay+2+s,32,1,'#8a2a1a');L(x-17,ay-2,x-14,top+4,'#3a2618');L(x+15,ay-2,x+12,top+4,'#3a2618')}
  else if(o.k=='vent'){const vt=SY(26);P(x-4,vt,8,gy-vt,'#8a6224');P(x-5,vt,10,2,'#d8a845');P(x-6,gy-4,12,4,'#5a3a22');O(x+8,SY(12),3,'#c8703a');L(x+5,SY(12),x+11,SY(12),'#c8703a');
   const pre=((t+o.ph)%o.per)>o.per-.6;D(x-8,SY(18),2.5,'#efe4c8');px(x-8,SY(18),pre||o.on?'#e04848':'#2a1608');
   if(pre&&(t*20|0)%2)steam(x,vt-2,t*3,.6,3,o.x);
   if(o.on){g.globalAlpha=.5*o.on+.1;for(let i=0;i<9;i++){const yy=vt-4-i*16*(1.2-o.on*.4),w=6+i*1.8;D(x+Math.sin(t*9+i)*2,yy,w,i%2?'#f3efe6':'#d8d0c8')}g.globalAlpha=1}}
  else if(o.k=='fan'){const top=SY(o.h);for(let yy=top;yy<gy;yy+=8){L(x-6,yy,x+6,yy+8,'#3a2a22');L(x+6,yy,x-6,yy+8,'#3a2a22')}P(x-7,top,1,gy-top,'#2a1a14');P(x+6,top,1,gy-top,'#2a1a14');
   const fy=SY(o.h+14);P(x-4,fy-2,6,6,'#8a6224');O(x+4,fy,10,'#5a3a22');for(let i=0;i<4;i++){const a=t*14+i*Math.PI/2;L(x+4,fy,x+4+Math.cos(a)*2,fy+Math.sin(a)*9,'#d8a845')}D(x+4,fy,2,'#c8703a');
   g.globalAlpha=.35;for(let i=0;i<5;i++){const p=(t*1.6+i/5)%1,yy=SY(o.h+4+hash(i+o.x)*36);P(x+12+p*120,yy,8-p*6,1,'#fff3d0')}g.globalAlpha=1}
  else if(o.k=='line'){const x2=SX(o.x+o.w),hy=SY(o.h+10);[x,x2].forEach((hx,j)=>{P(hx-(j?0:12),hy,12,gy-hy,j?'#4a3a40':'#5a4030');P(hx-(j?0:12),hy-2,12,2,'#2a1a14');P(hx-(j?-4:8),hy+5,4,4,'#f2c14e')});
   let px0=x,py0=SY(lineY(o,o.x));for(let i=1;i<=12;i++){const wx=o.x+o.w*i/12,nx=SX(wx),ny=SY(lineY(o,wx));L(px0,py0,nx,ny,'#efe4c8');px0=nx;py0=ny}
   [.25,.5,.72].forEach((f,i)=>{const wx=o.x+o.w*f,cx=SX(wx),cy=SY(lineY(o,wx)),sw=Math.sin(t*3+i)*1;P(cx-3+sw,cy+1,6,i==1?7:5,['#3fbfae','#c83a2a','#f2c14e'][i]);if(i!=1)P(cx-4+sw,cy+1,8,2,['#3fbfae','#c83a2a','#f2c14e'][i])})}
  else if(o.k=='bal'){const y=SY(o.y),c=hash(o.x)>.5?['#c83a2a','#f2c14e']:['#3fbfae','#efe4c8'];
   for(let i=-2;i<=2;i++)P(x+i*4-2,y-22+Math.abs(i)*2,4,22-Math.abs(i)*3,c[(i+2)%2]);D(x,y-14,7,c[0]);P(x-1,y-21,2,13,c[1]);
   L(x-7,y-6,x-3,y+6,'#5a3a22');L(x+7,y-6,x+3,y+6,'#5a3a22');P(x-4,y+6,8,5,'#8a6224');P(x-4,y+6,8,1,'#d8a845');if(!o.used){g.globalAlpha=.3+.2*Math.sin(t*6);D(x,y+2,4,'#ffb050');g.globalAlpha=1}
   if(o.carry>0)L(x,y+11,SX(r.x),SY(r.y)+4,'#5a3a22')}
  else if(o.k=='pig'){const y=SY(o.y),sc=o.sc!=null?(r.t-o.sc):0;for(let i=0;i<9;i++){const a=t*1.4+i*.7+o.ph,rr=10+hash(i+o.x)*8+sc*60,bx=x+Math.cos(a)*rr+sc*sc*20,by=y+Math.sin(a*1.3)*rr*.5-sc*30*hash(i),f=(t*10+i|0)%2;
    if(sc>3)continue;P(bx-2,by-1,5,3,'#6a6a7a');P(bx+2,by-2,2,2,'#4a4a58');px(bx+4,by-1,'#f2c14e');px(bx+1,by,'#3fbfae');L(bx-2,by-1,bx-5,by-(f?4:-1),'#e8e8f0');L(bx+1,by-1,bx+3,by-(f?4:-1),'#e8e8f0')}}}}
function stepGlide(dt){const r=R;r.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.shake>0)r.shake-=dt;
 for(const p of r.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=(p.gr||0)*dt;p.l-=dt}r.parts=r.parts.filter(p=>p.l>0);
 if(!r.launched){// Katapult: kurbeln spannt das Seil, loslassen startet, rechtzeitig ausklinken gibt Extra-Schwung
  crankTick(dt);const up=!!(K.up||K.right||K.klink),tap=up&&!r.upP;r.upP=up;r.y=r.h0;
  if(r.ph=='charge'){const inp=Math.max(CR.thr,K.left?1:0);
   if(inp>.1){r.q=Math.min(1,r.q+inp*.6*dt);r.idle=0;const qs=Math.floor(r.q*12);if(qs!=r.qs){r.qs=qs;snd('click')}}
   else if(r.q>.12){r.idle+=dt;if(r.idle>.3){r.ph='roll';r.xs=r.x;r.pull=true;r.v=0;r.msg=null;snd('hook')}}
   r.x=-140-r.q*50;r.a=.1-r.q*.06;return}
  r.v+=(r.pull?150+260*r.q:40)*dt;r.x+=r.v*dt;r.a=.12;const p=(r.x-r.xs)/(-r.xs);
  const rate=(m,s,w)=>{r.mult=m;r.wob=w;r.pull=false;r.msg={s,t:1.6};snd(m>=1.2?'ok':m>1?'flip':'no');if(m>=1.2){r.shake=.15;gpart(r.x,r.y,'#f2c14e',12,50)}};
  if(tap&&r.pull){if(p<.6)rate(.7+.2*p/.6,'Zu früh! Der Gleiter wackelt',1.2);else if(p<.82)rate(1.1,'Gut!',0);else rate(1.25,'Perfekt! Extra-Schwung',0)}
  if(r.x>=0||r.mult){if(r.pull){rate(.8,'Zu spät! Das Seil reißt dich herum',1.6);r.shake=.3}r.launched=true;r.v=r.v0*(.75+.5*r.q)*r.mult;r.a=.3;K.klink=K.left=false;GL.u=0;setTouch('glide')}return}
 if(r.wob>0){r.wob-=dt;r.a+=Math.sin(r.t*16)*r.wob*1.6*dt;r.v-=r.wob*10*dt}
 if(r.over){r.over-=dt;if(!r.landed){r.v*=1-dt*2.5;r.x+=r.v*dt}if(r.over<=0)finish();return}
 if(r.sling){gSling(r,dt);return}
 const kb=(K.up?1:0)-(K.down?1:0),u=kb||GL.u,boost=(K.right||GL.b)&&r.steam>0&&r.p[3];r.boosting=boost;
 r.a=clamp(r.a+u*1.6*dt,-1.25,1.05);
 let th=0;if(boost){th=r.p[4]?175:125;r.steam-=dt;if(Math.random()<.5)r.parts.push({x:r.x-12*Math.cos(r.a),y:r.y-12*Math.sin(r.a),vx:-20,vy:rnd(-5,10),l:.6,c:'#e8e0d8',gr:-10})}
 const sinkB=7.8*(1-.4*(r.p[1]?1:0)),drag=.00075*(r.p[2]?.85:1);
 let dragM=1;for(const o of r.objs)if(o.k=='smog'&&Math.abs(r.x-o.x)<o.w/2&&Math.abs(r.y-o.y)<o.h/2)dragM=3*(1-.4*uv('stab'));
 r.v+=(-120*Math.sin(r.a)-drag*dragM*r.v*r.v+th)*dt;r.v=Math.max(8,r.v);
 let sink=sinkB;if(r.v<48){if(!r.stall){r.msg={s:'Strömungsabriss!',t:1}}r.stall=1;r.a-=(48-r.v)*.6*dt;sink+=(48-r.v)*1.4}else r.stall=0;
 const oy=r.y;r.x+=r.v*Math.cos(r.a)*dt;r.y+=r.v*Math.sin(r.a)*dt-sink*dt+gTherm(r.x,r.y)*dt;gBoost(r,dt,oy);r.maxY=Math.max(r.maxY,r.y);
 const mr=10+6*uv('magnet');
 for(const o of r.objs){if(o.got)continue;
  if(o.k=='bird'){o.x=o.bx+Math.sin(r.t*.7+o.ph)*40;o.y+=Math.sin(r.t*3+o.ph)*.3;if(Math.hypot(o.x-r.x,o.y-r.y)<12){o.got=1;r.v*=.7-(-.15*uv('stab'));r.shake=.25;snd('hit');gpart(o.x,o.y,'#e8e0d8',8,40);r.msg={s:'Vogel!',t:1}}}
  else if(o.k=='coin'&&Math.hypot(o.x-r.x,o.y-r.y)<mr){o.got=1;r.coins++;snd('coin')}
  else if(o.k=='part'&&Math.hypot(o.x-r.x,o.y-r.y)<14){o.got=1;r.found++;r.msg={s:'Seltenes Teil!',t:1.6};snd('ok')}}
 // Elysium
 // Fanghaken: Wer knapp über die Stadt hinausschießt, wird von Elysium sanft eingefangen
 if(!r.catch&&r.x>GXE+5&&r.x<GXE+240&&r.y>GYE-10&&r.y<GYE+220){r.catch=1;r.msg={s:'Elysium fängt dich ein!',t:2};snd('hook')}
 if(r.catch){r.y-=(r.y-GYE)*Math.min(1,dt*2.2)+6*dt;r.a+=(-.05-r.a)*Math.min(1,dt*4);r.v+=(60-r.v)*Math.min(1,dt*1.5);if(r.x>GXE+170)r.x-=(r.x-(GXE+170))*Math.min(1,dt*3)}
 const onPlat=r.x>GXE&&r.x<GXE+(r.catch?320:200)&&r.y<=GYE+2&&r.y>GYE-10;
 if(onPlat){r.y=GYE;r.win=true;r.landed=1;r.over=2.6;r.endMsg='Gelandet auf Elysium!';r.msg={s:r.endMsg,t:3};snd('ok');return}
 if(gRock(r.x,r.y)){r.over=2;r.endMsg='Gegen Elysium geprallt!';r.msg={s:'Autsch!',t:2};r.shake=.4;snd('crash');r.v=-30;return}
 if(r.y<=0){r.y=0;const hard=r.a<-.45||r.v*Math.sin(-r.a)>70;r.landed=0;r.over=1.8;r.endMsg=hard?'Bruchlandung!':'Gelandet!';r.msg={s:r.endMsg,t:2};gpart(r.x,2,'#b0703a',12,50);if(hard){r.shake=.4;snd('crash')}else snd('flip');r.a=0}
 if(r.x>GXE+700){r.over=1.4;r.endMsg='Am Horizont verschwunden';r.msg={s:r.endMsg,t:2}}}
// Mini-Zeppeline schweben im Hintergrund vorbei (reine Deko)
function zepPoly(pts,c){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(([x,y])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)});
 for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){let ins=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>y+.5)!=(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)ins=!ins}if(ins)px(x,y,c)}}
function zepSprite(f,v){const k='zep'+f+v;if(cache[k])return cache[k];return cache[k]=mk(64,32,()=>{const o='#2a1608',br='#d8a845',cs=[['#c8b898','#efe4c8','#9a8a70','#c83a2a'],['#9ab8b0','#d8ece4','#6a8a84','#c8703a'],['#c8a0a8','#f0d8d8','#9a7078','#3a6a9a']][v];
 const ell=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));P(cx-w,cy+y,w*2,1,c)}};
 ell(34,10,23,7,o);ell(34,10,22,6,cs[0]);ell(34,8,19,3,cs[1]);for(let x=16;x<54;x+=6)P(x,5,1,11,cs[2]);P(14,10,42,1,cs[3]);P(46,4,2,13,br);
 zepPoly([[8,4],[16,8],[16,12],[8,16],[10,10]],o);zepPoly([[9,6],[15,9],[15,11],[9,14],[11,10]],cs[3]);
 P(5,9,3,3,o);px(6,10,br);if(f){P(3,5,2,4,'#8a8f98');P(3,12,2,4,'#8a8f98')}else P(2,9,2,3,'#8a8f98');
 L(26,16,28,19,o);L(42,16,40,19,o);zepPoly([[18,21],[48,21],[44,24],[22,24]],o);P(23,22,20,1,'#c8945a');
 P(27,18,16,6,o);P(28,19,14,4,'#8a4a22');P(28,19,14,1,'#b06a3a');D(39,21,1.5,'#f2c14e');P(31,16,3,3,o);P(32,17,1,1,'#e0a878')})}
function drawZeps(r,camX,camY,t){if(!r.zp)r.zp=[0,1].map(i=>({x:i*360+rnd(0,120),y:rnd(30,95),v:rnd(5,10),c:(Math.random()*3|0)}));
 g.globalAlpha=.82;for(const z of r.zp){const wl=W+400,x=Math.round(((z.x+t*z.v-camX*.22)%wl+wl)%wl-80),y=Math.round(z.y+camY*.18+Math.sin(t*.6+z.x)*2);if(x<-70||x>W+10||y>H)continue;
  g.drawImage(zepSprite((t*10|0)%2,z.c),x,y);if((t*2+z.x|0)%3==0){g.globalAlpha=.3;D(x+2,y+6-(t*4%1)*4,2,'#e8e0d8');g.globalAlpha=.82}}g.globalAlpha=1}
function drawGlide(){const r=R,t=r.t;let ox=0,oy=0;if(r.shake>0){ox=Math.round(rnd(-2,2));oy=Math.round(rnd(-2,2))}g.save();g.translate(ox,oy);
 const camX=r.x-110,camY=Math.max(0,r.y-70),SX=x=>x-camX,SY=y=>150-(y-camY),hp=clamp(camY/700,0,1);
 g.drawImage(grad(hp<.5?['#3b2a3a','#7a4a3a','#c87a4a','#e8a060']:['#1a1a3a','#3a2f5a','#7a4a6a','#c87a6a'],180),0,0);
 if(hp>.3)stars(30,t,100);
 // Elysium in der Ferne/Nähe
 drawZeps(r,camX,camY,t);
 const ex=SX(GXE+100),ey=SY(GYE);if(ex>-200&&ex<W+200)elysium(ex,ey-6*3,t,3);else{const dx=GXE+100-r.x;if(dx>0){const q=clamp(1-dx/GXE,0,1),k=.3+.7*q;elysium(Math.min(W-50,110+dx*.03+40),clamp(150-(GYE-camY)*k-6,40,125),t,.7+q*1.3)}}
 // Ferne Skyline und Hügel am Boden
 const gy=SY(0);if(gy<H+60){tile(bgFar(TR[0],0),camX*.06,gy-96);tile(hills('#5a3a30','#4a2f28',1.3,80),camX*.12,gy-62);tile(hills(shade('#6b4630'),'#4a2f28',4.3,60),camX*.3,gy-40);
  P(0,gy,W,H,'#4a3020');P(0,gy,W,3,'#b0703a');for(let sx=0;sx<W;sx+=2){const c=Math.floor((camX+sx)/8);if(hash(c)>.8)P(sx,gy+4+hash(c*3)*14,2,2,'#6b4630')}
  for(const th of r.th){const x=SX(th.x);if(x<-30||x>W+30)continue;P(x-6,gy-34,12,34,'#3a2a22');P(x-8,gy-36,16,3,'#5a4030');P(x-6,gy-28,12,1,'#c8703a');steam(x,gy-38,t*1.2,1.2,6,th.x);
   g.globalAlpha=.07;P(x-26,SY(220),52,gy-SY(220)-36,'#fff3d0');g.globalAlpha=1}
  if(SX(-140)>-120){const rx=SX(-140),ry=SY(r.h0)+17;P(rx-70,ry,210,3,'#7a5030');for(let i=0;i<8;i++){P(rx-68+i*28,ry+3,2,gy-ry-3,'#5a3a22');L(rx-68+i*28,ry+3,rx-54+i*28,gy,'#5a3a22')}P(SX(0)-2,ry-10,4,10,'#3a2618');D(SX(0),ry-10,2,'#8a8f98')}}
 gBoostDraw(r,SX,SY,t);
 // Objekte
 for(const o of r.objs){if(o.got)continue;const x=SX(o.x),y=SY(o.y);if(x<-80||x>W+80||y<-60||y>H+60)continue;
  if(o.k=='coin')coin(x,y,t);else if(o.k=='bird'){const f=(t*8+o.ph|0)%2;P(x-3,y,6,2,'#2a1a14');L(x-3,y,x-7,y-(f?3:-1),'#2a1a14');L(x+2,y,x+6,y-(f?3:-1),'#2a1a14');px(x+3,y-1,'#f2c14e')}
  else if(o.k=='part')bolt(x,y,t);
  else if(o.k=='smog'){g.globalAlpha=.55;for(let i=0;i<6;i++)D(x-o.w/2+o.w*hash(i+o.x)+Math.sin(t+i)*3,y-o.h/4+o.h/2*hash(i*3+o.x),o.h*.45,i%2?'#6a5a4a':'#7a6a58');g.globalAlpha=1}}
 if(r.catch&&!r.landed){const hx=SX(GXE+120),hy=SY(GYE)-4,gx=SX(r.x),gy=SY(r.y);g.globalAlpha=.6+.3*Math.sin(t*12);L(hx,hy,gx,gy,'#9ff');L(hx+1,hy,gx+1,gy,'#e8fff8');g.globalAlpha=1;D(hx,hy,2,'#3fbfae')}
 for(const p of r.parts)P(SX(p.x),SY(p.y),p.l>.2?2:1,p.l>.2?2:1,p.c);
 // Katapult-Seil und Anzeigen vor dem Start
 if(!r.launched){const ex=SX(0),ey=SY(r.h0)+7,gx=SX(r.x)+(glSkin()?14:46),gy2=SY(r.y)+(glSkin()?0:2);if(r.ph=='charge'||r.pull){L(ex,ey,gx,gy2,'#2a1a10');L(ex,ey+1,gx,gy2+1,'#5a3a22')}
  const bx=SX(-200),by=SY(r.h0)+26;
  if(r.ph=='charge'){P(bx,by,70,6,'#1a1014');P(bx+1,by+1,68*r.q,4,r.q>.9?'#5aff8a':'#f2c14e');TX('Spannung',bx+35,by+8,'#f3e6d0','center')}
  else{const w=Math.abs(r.xs);P(bx,by,70,6,'#1a1014');P(bx+1,by+1,41,4,'#8a3020');P(bx+42,by+1,14,4,'#c8a020');P(bx+56,by+1,13,4,'#3a9a4a');if(r.pull){const p=clamp((r.x-r.xs)/w,0,1);P(bx+p*68,by-2,2,10,'#fff')}TX('Ausklinken',bx+35,by+8,'#f3e6d0','center')}}
 // Gleiter
 g.save();g.translate(Math.round(SX(r.x)),Math.round(SY(r.y)));g.rotate(-r.a);gliderDraw(r.p,r.boosting,t,1.5);g.restore();
 g.restore();
 // HUD
 const hm=Math.max(0,Math.floor(r.y/10)),dm=Math.max(0,Math.floor(r.x/10));TX(dm+' m',W/2-30,4,'#f3e6d0','center');TX('Höhe '+hm+' m',W/2+40,4,'#f3e6d0','center');
 hudCoins(r,8,t);
 if(r.p[3])bar(4,4,50,r.steam/Math.max(.1,r.sm),'#e8e0d8','Dampf');
 bar(4,r.p[3]?26:4,50,clamp(r.v/200,0,1),r.stall?'#e04848':'#3fbfae','Tempo');
 // Höhenleiste mit Elysium-Marke
 P(W-12,26,4,130,'#000');const ty=26+130*(1-GYE/800);P(W-16,ty,12,1,'#f2c14e');TX('E',W-22,ty-4,'#f2c14e','right',8);const my=26+130*(1-clamp(r.y/800,0,1));P(W-13,my-1,6,3,'#fff');
 if(r.p[2]){const bm=S.bestG||0,by=26+130*(1-clamp(bm*10/800,0,1));P(W-14,by,8,1,'#e04848')}
 if(r.msg)TX(r.msg.s,W/2,40,'#f2c14e','center',12);
 const tch=touch.className=='on'&&matchMedia('(pointer:coarse)').matches;if(!r.launched)TX(r.ph=='charge'?(tch?'Links kurbeln zum Spannen, dann loslassen':'← / A halten zum Spannen, dann loslassen'):(tch?'Ausklinken, wenn der Strich im Grünen ist':'↑ ausklinken, wenn der Strich im Grünen ist'),W/2,H-12,'#f3e6d0','center');
 if(r.t<5&&r.launched&&r.t-(r.lt0||(r.lt0=r.t))<4)TX(touch.className=='on'&&matchMedia('(pointer:coarse)').matches?'Rechts hoch/runter ziehen = Nase':'↑ ↓ Nase heben/senken'+(r.p[3]?'  → Dampf':''),W/2,H-12,'#f3e6d0','center')}
