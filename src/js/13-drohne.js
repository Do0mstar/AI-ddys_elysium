/* ---------- Drohne ---------- */
// Lieferdienst: nah gezoomte Schrottstadt. Häuser sind Hintergrund, Hindernisse sind Vorsprünge.
// Zwei-Daumen-Steuerung mit Höhe halten. Weiches Zeug (Wäsche, Ketten, Fahnen) flattert weg.
// Die Stadt selbst steht in src/welten/drohne.tmj (Tiled-Karte) und wird über weltDrohne() eingelesen.
const GD=165,WHD=640,GYD=620;
function bMax(){return 75+25*uv('akku')}
const ropeL=()=>18-3*uv('winde');
// Aufträge (Spielablauf, nicht Teil der Karte). f/to sind Namen von Orten aus der Karte.
const DMIS=[
 {f:'pad',to:'lager',typ:'norm',pay:20},{f:'lager',to:'robo',typ:'schwer',pay:30},{f:'robo',to:'halle',typ:'norm',pay:35},
 {f:'halle',to:'kran',typ:'schwer',pay:45},{f:'turmA',to:'balkon',typ:'frag',pay:40},{f:'pad',to:'shiba',typ:'eil',pay:45,rc:'shiba'},
 {f:'kamin',to:'katze',typ:'norm',pay:40,rc:'katze'},{f:'balkon',to:'turmC',typ:'frag',pay:55},{f:'hafen',to:'haus',typ:'schwer',pay:70},{f:'pad',to:'mast',typ:'norm',pay:90,rc:'mast'}];
// Weltdaten, aus der Karte abgeleitet (weltDrohne). Fassaden: [Schlüssel, x, Breite, Oberkante, Stil]; Orte: {Name:[x,y,w,h]}
let WD,WWD,DBG,DLOCR,DSEC,DTREE,DLAMP,DGRAF,DKAM;const DLOC={};
function dWorld(w){WD=w;WWD=w.breite;DBG=w.fassaden.map(f=>[f.id,f.x,f.w,f.top,f.stil]);DSEC=w.geheimnisse;DTREE=w.baeume.map(b=>[b.x,b.h]);DLAMP=w.lampen;DGRAF=w.graffiti;
 DLOCR={};for(const k in w.orte)DLOCR[k]=w.orte[k];
 // Orte, die zu einem Bauwerk gehören: Kran-Kabine, Kamin (mit Eigenschaft ort), Mast-Plattform
 for(const k of w.kran)if(k.ort)DLOCR[k.ort]=[k.x+38,k.y+46,30,18];
 for(const k of w.kamine)if(k.ort)DLOCR[k.ort]=[k.x,k.top,k.w,GYD-k.top];
 for(const m of w.mast)if(m.ort)DLOCR[m.ort]=[m.x,m.y,28,4];
 DKAM=w.kamine.map(k=>({x:k.x+k.w/2,top:k.top}));
 for(const k in DLOC)delete DLOC[k];for(const k in DLOCR){const[x,y,w_]=DLOCR[k];DLOC[k]={x:x+w_/2,y}}}
// Tiled-Karte (src/welten/drohne.tmj) in die Weltdaten übersetzen. Die Art steckt im Klassen-Feld des Objekts
// bzw. beim Bild-Objekt im Kachelsatz (src/welten/objekte.tsj); ax/ay dort verschieben vom Bild-Fuß zum Ankerpunkt im Spiel.
const WELT_TILED=/*@WELT@*/null;
function weltDrohne(map,ts){const w={breite:map.width*map.tilewidth,fassaden:[],orte:{},geheimnisse:[]};
 for(const k of['halle','kran','rohbau','kamine','mast','kabel','funken','wind','feuer','baeume','lampen','graffiti','deko','waesche','ketten','ranken','fahnen','muenzen','leute','tauben'])w[k]=[];
 const tiles={};for(const t of ts.tiles)tiles[t.id]=t;const fg=((map.tilesets||[])[0]||{}).firstgid||1,rd=Math.round;
 const col=c=>!c?'#ffffff':c.length==9?'#'+c.slice(3):c;
 const one=o=>{const t=o.gid?tiles[(o.gid&0x1fffffff)-fg]:null;if(o.gid&&!t)return;
  const pr=(k,d)=>{for(const q of[o,t])if(q)for(const p of q.properties||[])if(p.name==k)return p.value;return d};
  const k=o.type||o.class||(t&&(t.type||t.class))||'',sx=t?o.width/t.imagewidth:1,sy=t?o.height/t.imageheight:1;
  const x=rd(o.x+pr('ax',0)*sx),y=rd(o.y+pr('ay',0)*sy),ow=rd(o.width),oh=rd(o.height),ort=pr('ort','');
  if(o.text){w.graffiti.push({x,y,s:o.text.text,c:col(o.text.color),sz:o.text.pixelsize||16,vorn:pr('vorn',false)?1:0});return}
  if(k=='fassade')w.fassaden.push({id:o.name||'f'+o.id,x,w:ow,top:y,stil:pr('stil','brick')});
  else if(k=='ort')w.orte[o.name]=[x,y,ow,oh];
  else if(k=='halle')w.halle.push({x,y,w:320});
  else if(k=='kran')w.kran.push({x,y,ort});
  else if(k=='rohbau'||k=='funken'||k=='wind')w[k].push({x,y});
  else if(k=='kamin')w.kamine.push({x,w:ow,top:y,ort});
  else if(k=='mast')w.mast.push({x,y,ort});
  else if(k=='kabel')w.kabel.push({x,y,w:ow});
  else if(k=='feuer'||k=='taube')w[k=='feuer'?'feuer':'tauben'].push({x});
  else if(k=='baum')w.baeume.push({x,h:rd(pr('h',50)*sy)});
  else if(k=='lampe')w.lampen.push(pr('flacker',false)?{x,y,flacker:1}:{x,y});
  else if(k=='sonne'||k=='rakete'||k=='schwein')w.deko.push({k,x,y});
  else if(k=='teil'||k=='kiste')w.geheimnisse.push({id:o.name||'g'+o.id,x,y,k:k=='kiste'?'crate':'part'});
  else if(k=='waesche')w.waesche.push({x,w:ow,y,sag:pr('durchhang',10)});
  else if(k=='kette'||k=='ranke')w[k=='kette'?'ketten':'ranken'].push({x,y,h:oh});
  else if(k=='fahne')w.fahnen.push({x,y,w:ow,h:oh,c:col(pr('farbe','#e04848'))});
  else if(k=='leute')w.leute.push({x,w:ow,art:pr('art','kid')});
  else if(k=='muenzen'&&o.polyline){const a=o.polyline[0],b=o.polyline[o.polyline.length-1];w.muenzen.push({x:rd(o.x+a.x),y:rd(o.y+a.y),x1:rd(o.x+b.x),y1:rd(o.y+b.y),n:pr('anzahl',4),arc:pr('bogen',10)})}};
 const walk=ls=>{for(const l of ls){if(l.visible===false)continue;if(l.layers)walk(l.layers);if(l.objects)l.objects.forEach(one)}};walk(map.layers);
 return w}
// Vorsprünge an den Fassaden (fest verteilt): Balkon, Markise, Klimakasten, Schild
function dProtrude(){const out=[];let n=0;
 for(const[k,bx,bw,top]of DBG){for(let y=top+44;y<GYD-40;y+=46)for(let x=bx+8;x<bx+bw-22;x+=40){n++;const h=hash(n*7.3+bx);
  if(k=='werk'&&y<440)continue;
  let free=true;for(const l in DLOCR){const[lx,ly,lw]=DLOCR[l];if(x+30>lx-34&&x<lx+lw+34&&y<ly+40&&y>ly-260)free=false}if(!free)continue;
  if(h<.2)out.push({x,y,w:26,h:3,t:'balk'});else if(h<.36)out.push({x,y:y-6,w:24,h:6,t:'mark',c:hash(n)>.5?'#c84a3a':'#3f8f7e'});
  else if(h<.46)out.push({x:x+6,y:y+4,w:12,h:9,t:'ac'});else if(h<.53)out.push({x:x+4,y:y+8,w:16,h:10,t:'sign',c:hash(n*3)})}}
 return out}
// Rohbau: Zickzack-Decken [dy, dx0, dx1] relativ zur linken oberen Ecke
const RBF=[[240,0,120],[160,30,150],[80,0,120],[0,0,150]];
// Lagerhalle: Das Dach ist eine Fläche, die von der Traufe (vorn) zum First (hinten, HDACH.h höher) in die Tiefe läuft.
// Die Drohne fliegt in halber Tiefe, deshalb liegt die Landefläche HDACH.mitte über der Traufe. HLOCH: rundes Loch, x relativ zur Halle.
const HDACH={h:52,ein:26,mitte:24},HLOCH=[268,308];
function dRects(){const rs=[{x:-40,y:GYD,w:WWD+80,h:40},{x:-40,y:-300,w:40,h:1000},{x:WWD,y:-300,w:40,h:1000},{x:-40,y:-80,w:WWD+80,h:44}];
 for(const k in DLOCR){const[x,y,w,h]=DLOCR[k];rs.push({x,y,w,h,k})}
 // Schrotthalle zum Durchfliegen: Tor links unten, Luke rechts oben, rundes Loch im Dach (glatt: ohne Kantenlinie, das Dach zeichnet seine Ränder selbst)
 for(const H_ of WD.halle)for(const[a,b]of[[0,HLOCH[0]],[HLOCH[1],H_.w]])rs.push({x:H_.x+a,y:H_.y-HDACH.mitte,w:b-a,h:HDACH.mitte+10,t:'fg',glatt:1});
 for(const H_ of WD.halle)rs.push({x:H_.x,y:H_.y,w:8,h:110,t:'fg'},{x:H_.x+H_.w-8,y:H_.y,w:8,h:40,t:'fg'},{x:H_.x+H_.w-8,y:H_.y+110,w:8,h:GYD-H_.y-110,t:'fg'},{x:H_.x+60,y:H_.y+20,w:200,h:4,t:'fg'});
 // Kran: Turm, Ausleger
 for(const k of WD.kran)rs.push({x:k.x+47,y:k.y,w:12,h:46,t:'fg'},{x:k.x+47,y:k.y+64,w:12,h:GYD-k.y-64,t:'fg'},{x:k.x,y:k.y+4,w:222,h:6,t:'fg'});
 for(const b of WD.rohbau)for(const[y,x0,x1]of RBF)rs.push({x:b.x+x0,y:b.y+y,w:x1-x0,h:6,t:'fg'});
 for(const k of WD.kamine)if(!k.ort)rs.push({x:k.x,y:k.top,w:k.w,h:GYD-k.top,t:'fg'});
 for(const m of WD.mast)rs.push({x:m.x+3,y:m.y+4,w:4,h:GYD-m.y-4,t:'fg'},{x:m.x+21,y:m.y+4,w:4,h:GYD-m.y-4,t:'fg'});// Funkmast-Beine
 for(const p of dProtrude())rs.push(p);
 return rs}
// Weiches Zeug: Wäsche, Ketten, Fahnen. Schwingt, wenn die Drohne durchfliegt.
function dSoft(){const s=[];const line=(x0,x1,y,sag,cols)=>{for(let x=x0+6;x<x1-6;x+=11){const f=(x-x0)/(x1-x0),yy=y+Math.sin(f*Math.PI)*sag;s.push({x,y:yy,w:7,h:9,k:'w',c:cols[(x/11|0)%cols.length],o:0,v:0})}};
 const C=['#e04848','#3fbfae','#f2c14e','#8a5ad0','#e8e0d0'];
 for(const l of WD.waesche)line(l.x,l.x+l.w,l.y,l.sag,C);
 for(const k of WD.ketten)s.push({x:k.x,y:k.y,w:3,h:k.h,k:'k',o:0,v:0});
 for(const v of WD.ranken)s.push({x:v.x,y:v.y,w:3,h:v.h,k:'v',o:0,v:0});
 for(const f of WD.fahnen)s.push({x:f.x,y:f.y,w:f.w,h:f.h,k:'f',c:f.c,o:0,v:0});
 return s}
function newMission(r){S.dmd=S.dmd||[];const open=[];for(let i=0;i<DMIS.length&&open.length<2;i++)if(!S.dmd.includes(i))open.push(i);
 if(!open.length){const ks=Object.keys(DLOC);let f,to;do{f=ks[Math.random()*ks.length|0];to=ks[Math.random()*ks.length|0]}while(f==to||Math.abs(DLOC[f].x-DLOC[to].x)<250);
  const q=Math.random();return[{id:-1,f,to,typ:q<.25?'frag':q<.5?'eil':q<.7?'schwer':'norm',pay:30+Math.round(Math.abs(DLOC[f].x-DLOC[to].x)/30)}]}
 return open.map(i=>Object.assign({id:i},DMIS[i]))}
function spawnPk(r,m){const L_=DLOC[m.f],x=L_.x+(m.f=='pad'?30:m.f=='hafen'?-30:-6);return{x,y:L_.y-3,px:x,py:L_.y-3,att:false,m}}
const eilLim=m=>18+Math.hypot(DLOC[m.f].x-DLOC[m.to].x,DLOC[m.f].y-DLOC[m.to].y)/40+6*uv('navi');
function startDrone(){dWorld(WD);const pad=DLOC.pad;
 R={k:'drone',t:0,over:0,endMsg:'',coins:0,pay:0,jobs:0,found:0,hearts:3,inv:0,bat:bMax(),bm:bMax(),msg:{s:'Lieferdienst',t:2},parts:[],tilt:0,shake:0,fails:0,
  lamp:0,D:{x:pad.x-20,y:pad.y-4,px:pad.x-20,py:pad.y-4},cam:{x:pad.x-W/2,y:pad.y-H/2},rects:dRects(),soft:dSoft(),hook:{x:(WD.kran[0]||{x:-999}).x+140,y:(WD.kran[0]||{y:-999}).y+70,w:8,h:8},
  cs:[],secs:DSEC.filter(s=>!(S.dsec||[]).includes(s.id)),react:null,beam:(S.dmd||[]).includes(9)?1:0,charging:false};
 const r=R;r.offers=newMission(r);r.pks=r.offers.map(m=>spawnPk(r,m));r.carry=null;dLifeInit(r);
 const trail=(x0,y0,x1,y1,n,arc=10)=>{for(let i=0;i<n;i++){const f=i/(n-1);r.cs.push({x:x0+(x1-x0)*f,y:y0+(y1-y0)*f-Math.sin(f*Math.PI)*arc,got:0})}};
 for(const m of WD.muenzen)trail(m.x,m.y,m.x1,m.y1,m.n,m.arc);
 mode='drone';setUI(pzBtn());setTouch('drone')}
function boxHit(p,hw,hh,rs){let imp=0;for(const q of rs){if(p.x+hw>q.x&&p.x-hw<q.x+q.w&&p.y+hh>q.y&&p.y-hh<q.y+q.h){
 const ol=p.x+hw-q.x,or=q.x+q.w-(p.x-hw),ot=p.y+hh-q.y,ob=q.y+q.h-(p.y-hh),m=Math.min(ol,or,ot,ob);let vx=p.x-p.px,vy=p.y-p.py;
 if(m===ot){p.y-=ot;imp=Math.max(imp,vy/DT);vy=-Math.max(0,vy)*.2;vx*=.8;p.onTop=q}else if(m===ob){p.y+=ob;imp=Math.max(imp,-vy/DT);vy=-Math.min(0,vy)*.2}else if(m===ol){p.x-=ol;imp=Math.max(imp,vx/DT);vx=-Math.max(0,vx)*.3}else{p.x+=or;imp=Math.max(imp,-vx/DT);vx=-Math.min(0,vx)*.3}
 p.px=p.x-vx;p.py=p.y-vy}}return imp}
const nearR=(rs,x)=>rs.filter(q=>q.x<x+60&&q.x+q.w>x-60);
const pkMass=m=>{let k=m&&m.typ=='schwer'?1-.2*uv('motor'):.5;if(uv('doppel'))k+=.3;return k};
function hurtDrone(){const r=R;if(r.inv>0||r.over)return;r.hearts--;r.inv=1.3;r.shake=.3;snd('hit');part(r.D.x,r.D.y,'#ffb04a',10,60);if(r.hearts<=0){r.over=1.6;r.endMsg='Absturz!';r.msg={s:'Absturz!',t:3};snd('crash')}}
// Eingabe: Daumen-Hebel (DS) oder Tasten
const DS={thr:0,roll:0,py:0};
function dInput(){const kt=(K.up?1:0)-(K.down?1:0),kr=(K.right?1:0)-(K.left?1:0);return{thr:clamp(DS.thr+kt,-1,1),roll:clamp(DS.roll+kr,-1,1)}}
function stepDrone(dt){const r=R,D_=r.D;r.t+=dt;if(r.msg){r.msg.t-=dt;if(r.msg.t<=0)r.msg=null}if(r.inv>0)r.inv-=dt;if(r.shake>0)r.shake-=dt;
 const live=!r.over&&r.bat>0,inp=dInput(),thr=live?inp.thr:0,roll=live?inp.roll:0;
 r.tilt+=(roll-r.tilt)*Math.min(1,dt*7);
 // Wind am Ventilator, Dampf über den Kaminen
 let wx=0,wy=0;for(const w of WD.wind)if(D_.x>w.x&&D_.x<w.x+60&&D_.y>w.y-20&&D_.y<w.y+20)wx=90;
 for(const{x:kx,top}of DKAM){const on=Math.sin(r.t*1.4+kx)>-.2;if(on&&Math.abs(D_.x-kx)<12&&D_.y<top&&D_.y>top-90)wy=-150*(1-(top-D_.y)/90)}
 let vx=(D_.x-D_.px)/dt,vy=(D_.y-D_.py)/dt;D_.px=D_.x;D_.py=D_.y;
 const mot=1+.12*uv('motor'),vyT=-thr*62*mot;
 let ay=live?clamp((vyT-vy)*5,-380*mot,380*mot):GD;ay+=wy;
 const ax=r.tilt*150*mot-vx*1.35+wx;
 vx+=ax*dt;vy+=ay*dt;
 // Weiches Zeug: schwingt weg, bremst nur ein wenig
 for(const s of r.soft){s.v+=(-s.o*30-s.v*3)*dt;s.o=clamp(s.o+s.v*dt,-8,8);
  const hit=(x,y,hw,hh)=>x+hw>s.x+s.o&&x-hw<s.x+s.o+s.w&&y+hh>s.y&&y-hh<s.y+s.h;
  if(hit(D_.x,D_.y,6,2)){s.v+=vx*dt*6;vx*=1-dt*2;if(Math.abs(vx)>40&&Math.random()<dt*8)part(D_.x,D_.y,s.c||'#8a8f98',1,30,.4)}
  if(r.carry&&hit(r.carry.x,r.carry.y,3,3))s.v+=(r.carry.x-r.carry.px)*3}
 D_.x+=vx*dt;D_.y+=vy*dt;
 // Kranhaken fährt am Ausleger hin und her
 const hk=r.hook,kr=WD.kran[0]||{x:-999,y:-999};hk.x=kr.x+144+Math.sin(r.t*.6)*64;hk.y=kr.y+70+Math.sin(r.t*1.1)*18;
 // Pakete
 for(const pk of r.pks){let pvx=pk.x-pk.px,pvy=pk.y-pk.py;const dmp=pk.att?(.35+.9*uv('winde'))*dt:.1*dt;pvx*=1-dmp;pvy*=1-dmp;pk.px=pk.x;pk.py=pk.y;pk.x+=pvx+(pk.att?wx*.5*dt*dt:0);pk.y+=pvy+GD*dt*dt;
  if(pk.att){const dx=pk.x-D_.x,dy=pk.y-D_.y,d=Math.hypot(dx,dy)||1,Lr=ropeL();if(d>Lr){const m=pkMass(pk.m),df=(d-Lr)/d,wd=m/(1+m),wp=1/(1+m);D_.x+=dx*df*wd;D_.y+=dy*df*wd;pk.x-=dx*df*wp;pk.y-=dy*df*wp}}}
 const rsD=nearR(r.rects,D_.x).concat([hk]);D_.onTop=null;
 const iD=boxHit(D_,6,2,rsD);if(iD>80)hurtDrone();
 for(const pk of r.pks){pk.onTop=null;const iP=boxHit(pk,3,3,nearR(r.rects,pk.x).concat([hk]));const m=pk.m;
  if(pk.att&&iP>40){const lim=m.typ=='frag'?70+45*uv('polster'):125;if(iP>lim){if(m.typ=='frag'){pk.broken=1;pk.att=false;r.carry=null;r.fails++;r.msg={s:'Kaputt!',t:1.6};snd('no');part(pk.x,pk.y,'#b0703a',12,60)}else{pk.cond=Math.max(30,(pk.cond||100)-20);r.msg={s:'Autsch! '+pk.cond+' %',t:1.3};snd('hit')}}}}
 // Funkenregen in der Halle, Stromkabel zwischen Turm B und C
 r.sparkOn=Math.sin(r.t*2.2)>.3;if(r.sparkOn)for(const f of WD.funken)if(D_.x>f.x+4&&D_.x<f.x+20&&D_.y>f.y+2&&D_.y<GYD)hurtDrone();
 for(const k of WD.kabel)if(D_.x>k.x&&D_.x<k.x+k.w&&Math.abs(D_.y-(k.y+Math.sin((D_.x-k.x)/k.w*Math.PI)*8))<3)hurtDrone();
 // Akku: auf dem Startfeld laden
 const onPad=D_.onTop&&D_.onTop.k=='pad'&&Math.abs(vx)<20;r.charging=onPad&&r.bat<r.bm;
 if(onPad)r.bat=Math.min(r.bm,r.bat+dt*18);else r.bat=Math.max(0,r.bat-dt*(1+(thr>0?.25:0)));
 if(!r.over&&r.bat<=0){r.batT=(r.batT||0)+dt;if(r.batT>2.2||iD>0){r.over=1.4;r.endMsg='Akku leer!';r.msg={s:'Akku leer!',t:3};snd('no')}}else r.batT=0;
 // Einhaken
 if(!r.carry)for(const pk of r.pks){if(pk.broken||pk.att||pk.done)continue;if(Math.abs(D_.x-pk.x)<9&&pk.y-D_.y>2&&pk.y-D_.y<ropeL()+8){pk.att=true;r.carry=pk;pk.t0=r.t;pk.cond=100;snd('hook');r.msg={s:'Eingehakt!',t:1};break}}
 // Abliefern: Paket ruht auf dem Zielort
 const c=r.carry;if(c){c.rest=c.onTop&&c.onTop.k==c.m.to?(c.rest||0)+dt:0;
  if(c.rest>.3){const m=c.m;let pay=m.pay;if(m.typ=='eil'){const lft=eilLim(m)-(r.t-c.t0);if(lft>0)pay+=Math.round(lft*1.5)}pay=Math.round(pay*(c.cond||100)/100*(uv('doppel')?2:1));
   r.pay+=pay;r.jobs++;c.att=false;r.carry=null;c.done=1;snd('ok');r.msg={s:'Geliefert! +'+pay,t:1.6};part(c.x,c.y-4,'#f2c14e',12,50);
   r.react={t:0,rc:m.rc||'bot',k:m.to};
   if(m.id>=0){S.dmd=S.dmd||[];if(!S.dmd.includes(m.id))S.dmd.push(m.id);if(m.id==9){r.beam=.01;S.crates=(S.crates||0)+1;r.msg={s:'Der Mast funkt nach Elysium!',t:3};snd('up')}save()}}}
 if(!r.carry&&r.pks.every(p=>p.done||p.broken)){r.offers=newMission(r);r.pks=r.offers.map(m=>spawnPk(r,m))}
 r.pks=r.pks.map(p=>p.broken&&p.y>GYD-5?spawnPk(r,p.m):p);
 if(r.react){r.react.t+=dt;if(r.react.t>3)r.react=null}if(r.beam>0&&r.beam<1)r.beam=Math.min(1,r.beam+dt*.5);
 const mr=8+7*uv('magnet');for(const q of r.cs)if(!q.got&&Math.hypot(q.x-D_.x,q.y-D_.y)<mr){q.got=1;r.coins++;snd('coin');part(q.x,q.y,'#f2c14e',4,40,.4)}
 for(const s of r.secs)if(!s.got&&Math.hypot(s.x-D_.x,s.y-D_.y)<10){s.got=1;S.dsec=S.dsec||[];S.dsec.push(s.id);if(s.k=='crate'){S.crates=(S.crates||0)+1;r.msg={s:'Rostige Kiste gefunden!',t:2}}else{r.found++;r.msg={s:'Seltenes Teil!',t:1.5}}save();snd('flip');part(D_.x,D_.y,'#9ff',10,50)}
 // Kamera
 const cx=clamp(D_.x-W/2+r.tilt*24,0,WWD-W),cy=clamp(D_.y-H*.5,-40,WHD-H);r.cam.x+=(cx-r.cam.x)*Math.min(1,dt*4);r.cam.y+=(cy-r.cam.y)*Math.min(1,dt*4);
 r.lamp+=(dLampAim(r)-r.lamp)*Math.min(1,dt*5);
 dLife(dt);stepParts(dt);if(r.over){r.over-=dt;if(r.over<=0)finish()}}
// Straßenleben: Passanten, Tauben, Glühwürmchen
function dLifeInit(r){r.folk=WD.leute.map(({x:a,w,art},i)=>{const b=a+w;return{x:a+hash(i*5.1)*(b-a),a,b,dir:hash(i)>.5?1:-1,sp:10+hash(i*3)*12,kind:art,c:['#c84a3a','#3f8f7e','#8a5ad0','#f2c14e','#e07a2a'][i%5],ph:hash(i*9)*9,wait:0}});
 const homes=r.rects.filter(q=>q.t&&q.t!='fg'&&hash(q.x*.13+q.y)>.55).slice(0,18).map(q=>[q.x+4+hash(q.y)*(q.w-8),q.y]);for(const{x}of WD.tauben)homes.push([x,GYD]);
 r.birds=homes.map(([x,y])=>({hx:x,hy:y,x,y,st:0,vx:0,vy:0,tt:0}))}
function dLife(dt){const r=R,D_=r.D;
 for(const f of r.folk){f.ph+=dt;const near=Math.abs(D_.x-f.x)<70&&D_.y>GYD-90;
  if(near&&f.kind=='kid'){const d=D_.x-f.x;f.dir=d>0?1:-1;if(Math.abs(d)>6)f.x+=f.dir*34*dt;f.wave=1}
  else{f.wave=near?1:0;if(f.wait>0)f.wait-=dt;else{f.x+=f.dir*f.sp*dt;if(hash(Math.floor(f.ph*.5)+f.a)>.985)f.wait=1.5}}
  if(f.x<f.a){f.x=f.a;f.dir=1}if(f.x>f.b){f.x=f.b;f.dir=-1}}
 for(const b of r.birds){if(b.st==0){if(Math.hypot(D_.x-b.x,D_.y-b.y)<26){b.st=1;b.vx=(b.x>D_.x?1:-1)*rnd(50,80);b.vy=-rnd(50,80);b.tt=0;if(Math.random()<.4)part(b.x,b.y,'#d8d0c0',2,20,.5,40)}}
  else if(b.st==1){b.tt+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=10*dt;if(b.tt>3)b.st=2}
  else{const dx=b.hx-b.x,dy=b.hy-b.y,d=Math.hypot(dx,dy);if(d<2){b.x=b.hx;b.y=b.hy;b.st=0}else{b.x+=dx/d*55*dt;b.y+=dy/d*55*dt;b.vx=dx}}}}
function dTree(x,y,h,t){P(x-1,y-h,3,h,'#4a3020');L(x,y-h*.6,x-8,y-h*.8,'#4a3020');L(x,y-h*.5,x+7,y-h*.75,'#4a3020');
 for(let i=0;i<7;i++){const a=i/7*TAU,rr=h*.28;D(x+Math.cos(a)*rr*.9+Math.sin(t+i)*.4,y-h*.85+Math.sin(a)*rr*.6,rr*.55,DGR[1+i%3])}D(x,y-h*.9,h*.22,DGR[3]);
 for(let i=0;i<3;i++){const q=t*.7+i*2.1+x;if(Math.sin(q*1.7)>0){g.globalAlpha=.5+.5*Math.sin(q*5);px(x+Math.sin(q)*h*.4,y-h*.6+Math.cos(q*1.3)*h*.3,'#e8ff9a');g.globalAlpha=1}}}
function dFolk(f,ox,oy,t){const x=Math.round(f.x-ox),y=GYD-oy;if(x<-10||x>W+10||y>H+10)return;const st=f.wait>0||(f.wave&&f.kind!='kid')?0:Math.floor(f.ph*8)%2,fl=f.dir;
 if(f.kind=='dog'){P(x-3,y-4,6,3,'#a86a3a');P(x+fl*3-(fl<0?1:0),y-6,2,3,'#a86a3a');px(x-fl*4,y-5+(Math.floor(t*10)%2),'#a86a3a');P(x-3,y-1,1,1+st,'#6a3a20');P(x+2,y-1,1,2-st,'#6a3a20');return}
 if(f.kind=='bot'){P(x-2,y-8,5,5,'#8a8f98');px(x+fl,y-7,'#9ff');P(x-2,y-3,1,3-st,'#5a5f70');P(x+2,y-3,1,2+st,'#5a5f70');if(f.wave)P(x+(fl>0?3:-3),y-10+Math.floor(t*6)%2,1,3,'#8a8f98');return}
 P(x-1,y-9,3,3,'#e0b088');P(x-2,y-10,4,2,f.c);P(x-2,y-6,4,4,f.c);P(x-1,y-2,1,2,st?'#2a2a38':'#3a3a48');P(x+1,y-2,1,2,st?'#3a3a48':'#2a2a38');
 if(f.wave)P(x+(fl>0?2:-2),y-11+Math.floor(t*6)%2,1,4,'#e0b088');if(f.kind=='cart'){P(x+fl*4-3,y-5,6,4,'#6a6f7a');px(x+fl*4-2,y-1,'#2a2a38');px(x+fl*4+2,y-1,'#2a2a38');P(x+fl*4-2,y-7,4,2,DGR[2])}}
function dBird(b,ox,oy,t){const x=Math.round(b.x-ox),y=Math.round(b.y-oy);if(x<-5||x>W+5||y<-5||y>H+5)return;
 if(b.st==0){P(x-2,y-3,4,3,'#8a8a98');px(x+1,y-4,'#8a8a98');px(x+2,y-4,'#e0a050');px(x-2,y-1,'#5a5a68')}else{const f=Math.floor(t*14+b.hx)%2,d=b.vx>0?1:-1;P(x-1,y-1,3,2,'#8a8a98');px(x+d*2,y-1,'#8a8a98');if(f){px(x-2,y-3,'#8a8a98');px(x+2,y-3,'#8a8a98');px(x-1,y-2,'#8a8a98');px(x+1,y-2,'#8a8a98')}else{px(x-2,y+1,'#8a8a98');px(x+2,y+1,'#8a8a98')}}}
// Graffitis: Text mit dunklem Rand und Laufnasen, dazu Banane, Rakete, Katze
function dGraffiti(ox,oy,t,vorn){for(const{x:gx,y:gy,s,c,sz,vorn:v}of DGRAF){if(!v!=!vorn)continue;const x=gx-ox,y=gy-oy;if(x>W||x+s.length*sz<0||y>H||y<-20)continue;g.font=sz+'px "Press Start 2P",monospace';g.textAlign='left';g.textBaseline='top';
  g.fillStyle='#14101a';for(const[dx,dy]of[[2,2],[-1,0],[1,0],[0,-1],[0,1],[1,1],[2,1]])g.fillText(s,x+dx,y+dy);g.fillStyle=c;g.fillText(s,x,y);
  for(let i=0;i<s.length;i++)if(hash(i+gx)>.6)P(x+i*sz+((hash(i*3+gx)*sz)|0),y+sz,1,2+((hash(i+gy)*5)|0),c)}
 if(!vorn)for(const d of WD.deko)dDeko(d,ox,oy,t)}
// Kritzeleien an der Wand: Banane (sonne), Rakete, Schwein
function dDeko(d,ox,oy,t){const x=d.x-ox,y=d.y-oy;if(x<-30||x>W)return;
 if(d.k=='sonne'){for(let i=0;i<14;i++){const a=Math.PI*(.15+i/14*.7);P(x+Math.cos(a)*-10+10,y-Math.sin(a)*8+8,3,3,'#f2c14e')}px(x+2,y+5,'#5a4020');px(x+18,y+5,'#5a4020');P(x+4,y+14,2,3,'#f2c14e');P(x+14,y+14,2,3,'#f2c14e')}
 else if(d.k=='rakete'){P(x,y,6,16,'#e8e0d0');P(x+1,y-3,4,3,'#e04848');px(x+2,y-4,'#e04848');P(x-2,y+12,2,4,'#e04848');P(x+6,y+12,2,4,'#e04848');P(x+2,y+4,2,2,'#3fbfae');for(let i=0;i<3;i++)P(x+1+i,y+16+((t*8+i)%3|0),1,2,'#ffb04a')}
 else if(d.k=='schwein'){P(x,y,14,10,'#14101a');P(x+1,y+1,12,8,'#ff9ac8');P(x+1,y-2,3,3,'#ff9ac8');P(x+10,y-2,3,3,'#ff9ac8');px(x+4,y+4,'#14101a');px(x+9,y+4,'#14101a');px(x+6,y+6,'#14101a');px(x+7,y+6,'#14101a')}}
function dGround(ox,oy,t,boden){const gy=GYD-oy;
 for(const l of DLAMP){const x=l.x-ox,y=l.y-oy;if(x<-20||x>W+20||y-40>H)continue;P(x,y-36,2,36,'#2a2a30');P(x-1,y-3,4,3,'#2a2a30');L(x+1,y-36,x+6,y-38,'#2a2a30');P(x+4,y-37,5,2,'#3a3a40');P(x+5,y-35,3,1,dLampOn(l,t)?'#fff3b0':'#6a5a3a')}
 if(boden&&gy>H+2)return;
 if(boden){
 for(let i=-((ox%3)+3)%3;i<W;i+=3){const wx=i+ox,q=hash(Math.floor(wx/3)*1.7);if(wx<200)continue;const h=1+((q*5)|0);P(i,gy-h,1,h,DGR[(q*4)|0]);if(q>.9)px(i,gy-h-1,q>.95?'#ff6a8a':'#f2e07a')}
 for(let wx=Math.floor(ox/23)*23;wx<ox+W+23;wx+=23){const q=hash(wx*.31);if(wx<200||q<.72)continue;const x=wx-ox,r_=4+q*6;D(x,gy-r_*.4,r_,DGR[1]);D(x-2,gy-r_*.6,r_*.6,DGR[2]);if(q>.9){px(x+2,gy-r_,'#ff6a8a');px(x-3,gy-r_*.5,'#f2e07a')}}
 }
 for(const{x:bx}of WD.feuer){const x=bx-ox,y=gy;if(x<-20||x>W+20)continue;P(x-4,y-10,8,10,'#5a3a28');P(x-4,y-8,8,1,'#3a2618');P(x-4,y-4,8,1,'#3a2618');for(let i=0;i<4;i++){const q=(t*3+i/4)%1;g.globalAlpha=1-q;D(x-2+i+Math.sin(t*9+i)*1.5,y-11-q*7,2-q*1.5,q<.4?'#ffe39a':'#ff7a2a')}g.globalAlpha=1}}
// ---------- Licht ----------
function glowSpr(r,c){const k='gl'+r+c;return cache[k]||(cache[k]=mk(r*2,r*2,()=>{const gr=g.createRadialGradient(r,r,0,r,r,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,r*2,r*2)}))}
const glow=(x,y,r,c,a=1)=>{g.globalAlpha=a;g.drawImage(glowSpr(r,c),Math.round(x-r),Math.round(y-r));g.globalAlpha=1};
const dLampOn=(l,t)=>!l.flacker||Math.sin(t*23)+Math.sin(t*7.3)>-.6;
function cone(x,y,w0,w1,h,c,a){const k='cone'+w1+h+c;const img=cache[k]||(cache[k]=mk(w1,h,()=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.moveTo(w1/2-w0/2,0);g.lineTo(w1/2+w0/2,0);g.lineTo(w1,h);g.lineTo(0,h);g.fill()}));g.globalAlpha=a;g.drawImage(img,Math.round(x-w1/2),Math.round(y));g.globalAlpha=1}
function sunRays(){return cache.dRays||(cache.dRays=mk(W,H,()=>{for(let i=0;i<7;i++){const x0=-60+i*58+hash(i)*30,w=10+hash(i*3)*22;g.fillStyle='rgba(255,200,140,'+(.025+hash(i*7)*.03)+')';g.beginPath();g.moveTo(x0,-10);g.lineTo(x0+w,-10);g.lineTo(x0+w+110,H+10);g.lineTo(x0+110,H+10);g.fill()}}))}
function vignette(){return cache.dVig||(cache.dVig=mk(W,H,()=>{const gr=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.62);gr.addColorStop(0,'rgba(20,8,30,0)');gr.addColorStop(1,'rgba(20,8,30,.55)');g.fillStyle=gr;g.fillRect(0,0,W,H);const g2=g.createLinearGradient(0,0,0,H);g2.addColorStop(0,'rgba(40,20,70,.18)');g2.addColorStop(.6,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(255,120,40,.12)');g.fillStyle=g2;g.fillRect(0,0,W,H)}))}
function dLights(ox,oy,t){const r=R,D_=r.D;g.globalCompositeOperation='lighter';
 for(const b of DBG){const x=b[1]-20-ox,y=b[3]-44-oy;if(x>W||x+b[2]+40<0)continue;g.drawImage(facadeG(b),x,y)}
 for(const l of DLAMP){const x=l.x-ox+6,y=l.y-oy-35;if(x<-50||x>W+50||y>H)continue;if(!dLampOn(l,t))continue;cone(x,y,4,46,36,'rgba(255,210,120,.55)',.5);glow(x,y,10,'rgba(255,230,160,.9)',.8);glow(x,y+36,24,'rgba(255,190,100,.5)',.45)}
 for(const H_ of WD.halle)for(const hx of[60,160,260]){const x=H_.x+hx-ox,y=H_.y+40-oy;if(x<-60||x>W+60)continue;cone(x,y,4,70,150,'rgba(255,220,150,.45)',.45);glow(x,y,8,'rgba(255,240,200,.9)',.9)}
 for(const H_ of WD.halle){const x=H_.x+(HLOCH[0]+HLOCH[1])/2-ox,y=H_.y+22-oy;if(x>-60&&x<W+60)cone(x,y,26,64,130,'rgba(255,170,130,.4)',.4)}// Abendlicht fällt durchs Dachloch
 for(const H_ of WD.halle){const x=H_.x+(HLOCH[0]+HLOCH[1])/2-ox,y=H_.y-HDACH.mitte-oy;if(x>-40&&x<W+40&&y>-30&&y<H+30)glow(x,y+3,24,'rgba(255,160,80,.55)',.4+.06*Math.sin(t*2.3))}// und die Halle leuchtet heraus
 for(const q of r.rects)if(q.t=='sign'){const x=q.x-ox+q.w/2,y=q.y-oy+q.h/2;if(x<-30||x>W+30||y<-30||y>H+30)continue;if((t*2+q.x)%4>.4)glow(x,y,16,q.c>.5?'rgba(90,255,200,.5)':'rgba(255,120,90,.5)',.6)}
 for(const{x:bx}of WD.feuer){const x=bx-ox,y=GYD-oy-12;if(x<-60||x>W+60||y>H+60)continue;glow(x,y,30+Math.sin(t*9)*3,'rgba(255,140,50,.6)',.7)}
 for(const[tx_,th]of DTREE){const x=tx_-ox;if(x<-40||x>W+40)continue;for(let i=0;i<3;i++){const q=t*.7+i*2.1+tx_;if(Math.sin(q*1.7)>0)glow(x+Math.sin(q)*th*.4,GYD-oy-th*.6+Math.cos(q*1.3)*th*.3,5,'rgba(220,255,140,.8)',.5+.5*Math.sin(q*5))}}
 if(r.charging)glow(DLOCR.pad[0]+50-ox,DLOCR.pad[1]-oy,30,'rgba(120,255,240,.5)',.5+.3*Math.sin(t*8));
 if(r.sparkOn)for(const f of WD.funken)glow(f.x+12-ox,f.y+66-oy,40,'rgba(255,170,80,.6)',.6);
 if(r.beam>0)for(const m of WD.mast)glow(m.x+13-ox,m.y-2-oy,20,'rgba(150,255,255,.8)',.7);
 if(r.blk&&!r.over){const b=r.blk,x=D_.x-ox,y=D_.y-oy,c=b.c=='#3fbfae'?'rgba(80,255,230,.8)':'rgba(255,200,80,.8)';if(Math.abs(b.dx)>10)glow(x+Math.sign(b.dx)*8,y-1,13,c,1);if(Math.abs(b.dy)>24&&Math.abs(b.dy)>Math.abs(b.dx)*.4)glow(x,y+(b.dy<0?-5:2),6,c,.7)}
 // Scheinwerfer der Drohne
 if(!r.over){const x=D_.x-ox,y=D_.y-oy+1;g.save();g.translate(x,y);g.rotate(r.lamp-r.tilt*.2);cone(0,0,3,38,84,'rgba(255,240,180,.75)',.7);g.restore();glow(x+2,y-1,4,(t*4|0)%2?'rgba(90,255,140,.9)':'rgba(0,0,0,0)',1)}
 g.drawImage(sunRays(),Math.round(Math.sin(t*.2)*8),0);
 g.globalCompositeOperation='source-over';g.drawImage(vignette(),0,0)}
// ---------- Zeichnen ----------
// Alles, wogegen die Drohne knallt, bekommt einen dunklen Rand (pass 0, vor dem Objekt) und eine helle Oberkante (pass 1, danach).
// Kulisse (Häuser, Bäume, Laternen, Rohbau-Stützen) bleibt ohne Rand. Weltgrenzen und Bodennahes ohne passende Form fallen raus.
const DNOEDGE=['hafen','shiba'];
function dSolidEdge(r,ox,oy,pass){if(!r.cam)return;for(const q of r.rects.filter(q=>q.x<ox+W+10&&q.x+q.w>ox-10).concat([r.hook])){
 if(!q.t&&!q.k&&q!==r.hook||q.glatt||DNOEDGE.includes(q.k))continue;const x=Math.round(q.x-ox),y=Math.round(q.y-oy);if(x>W||x+q.w<0||y>H||y+q.h<0)continue;
 if(pass==0){P(x-1,y-1,q.w+2,1,'#0c0810');P(x-1,y+q.h,q.w+2,1,'#0c0810');P(x-1,y,1,q.h,'#0c0810');P(x+q.w,y,1,q.h,'#0c0810')}
 else{g.globalAlpha=.75;P(x,y,q.w,1,'#fff3d0');g.globalAlpha=1}}}
const DGR=['#24401e','#356226','#4a8a34','#62a844'];
const DPAL={brick:['#5a3028','#4e2a23','#6a3a30'],lager:['#4a3a2e','#40322a','#5a483a'],werk:['#4a403c','#403834','#5a504a'],turm:['#3a4050','#343a48','#4a5262'],turm2:['#44404e','#3c3846','#56506a']};
// Ruinen-Hochhaus aus src/sprites/ruine-hochhaus.png (CraftPix, umgefärbt), in Stücke geschnitten und auf jede Größe gekachelt:
// oben das kaputte Dach, darunter Etagen (22 px hoch), links/rechts Kanten, dazwischen Fensterspalten (13 px breit).
const RUI={dach:[40,132],etage:22,links:36,spalte:13,rechts:24,fenster:[39,12,9,10]};
function rWins(bw,hh,f){const n=Math.floor((hh+24-(RUI.dach[1]-RUI.dach[0]))/RUI.etage)+1,out=[];for(let e=0;e<n;e++){const y=RUI.dach[1]-RUI.dach[0]+e*RUI.etage+RUI.fenster[1];if(y+RUI.fenster[3]>hh+24)break;for(let x=RUI.fenster[0];x+RUI.fenster[2]<bw-RUI.rechts+3;x+=RUI.spalte)f(x,y,e)}}
function facade(b){const[k,bx,bw,top,st]=b,hh=GYD-top,img=spr('ruine-hochhaus');if(!img)return mk(1,1,()=>0);
 return cache['fas'+b.join()]||(cache['fas'+b.join()]=mk(bw,hh+24,()=>{const p=DPAL[st],sw=img.width,[d0,d1]=RUI.dach,dh=d1-d0;
 // ein Streifen der Quelle (Zeilen y0..y0+h) auf volle Breite bw gekachelt
 const row=(y0,h,dy)=>{g.drawImage(img,0,y0,RUI.links,h,0,dy,RUI.links,h);for(let x=RUI.links;x<bw-RUI.rechts;x+=RUI.spalte){const w=Math.min(RUI.spalte,bw-RUI.rechts-x);g.drawImage(img,RUI.links,y0,w,h,x,dy,w,h)}g.drawImage(img,sw-RUI.rechts,y0,RUI.rechts,h,bw-RUI.rechts,dy,RUI.rechts,h)};
 g.imageSmoothingEnabled=false;for(let y=dh;y<hh+24;y+=RUI.etage)row(d1,RUI.etage,y);
 // Dach nicht kacheln: linkes Stück der Quelle plus rechte Kante; ist das Haus breiter, ist der Rest ein flacher Stumpf
 const dr=Math.min(bw-RUI.rechts,sw-RUI.rechts);g.drawImage(img,0,d0,dr,dh,0,0,dr,dh);g.drawImage(img,sw-RUI.rechts,d0,RUI.rechts,dh,bw-RUI.rechts,0,RUI.rechts,dh);
 if(dr<bw-RUI.rechts)for(let y=dh-RUI.etage*3;y<dh;y+=RUI.etage)for(let x=dr;x<bw-RUI.rechts;x+=RUI.spalte){const w=Math.min(RUI.spalte,bw-RUI.rechts-x);g.drawImage(img,RUI.links,d1,w,RUI.etage,x,y,w,RUI.etage)}
 // erleuchtete Fenster (wenige, die Stadt ist verlassen)
 rWins(bw,hh,(x,y)=>{if(hash(x*1.7+y*.37+bx)>.82){P(x,y,RUI.fenster[2],RUI.fenster[3],'#c89a52');P(x,y,RUI.fenster[2],2,'#e8c070');if(hash(x+y+bx)>.6){P(x+3,y+4,3,6,'#3a2a20');P(x+3,y+2,3,2,'#3a2a20')}}});
 // jede Fassade bekommt ihren Farbstich
 g.globalCompositeOperation='source-atop';g.globalAlpha=.22;P(0,0,bw,hh+24,p[2]);g.globalAlpha=.3;P(0,0,bw,hh+24,'#1a1020');g.globalAlpha=1;g.globalCompositeOperation='source-over'}))}
// Ranken als eigene Ebene, damit Graffitis dahinter liegen
function facadeV(b){const[k,bx,bw,top]=b,hh=GYD-top;return cache['fasV'+b.join()]||(cache['fasV'+b.join()]=mk(bw,hh+24,()=>{
 // Wildwuchs: Moos am Sims, Efeu von oben und von unten
 for(let x=0;x<bw;x+=3)if(hash(x*.7+bx)>.65)P(x,22+(hash(x+bx)*3|0),3,3+(hash(x*3+bx)*4|0),DGR[(hash(x*5+bx)*3)|0]);
 for(let v=2;v<bw;v+=13){const hv=hash(v*1.3+bx*.11);if(hv<.72)continue;const len=(hv-.5)*hh*.9;let xx=v;for(let y=26;y<26+len;y+=2){xx+=Math.round(Math.sin(y*.15+v)*.6);P(xx,y,1,2,DGR[0]);if(hash(y*.9+v+bx)>.45)P(xx-1+((hash(y+v)*3)|0)-1,y,2,2,DGR[1+((hash(y*2+v)*3)|0)%3])}}
 for(let v=4;v<bw;v+=17){const hv=hash(v*2.1+bx*.7);if(hv<.6)continue;const len=hv*hh*.4;for(let y=hh+24;y>hh+24-len;y-=2){const w_=Math.max(1,Math.round((1-(hh+24-y)/len)*7));for(let i=0;i<w_;i++)if(hash(y*1.1+i+v+bx)>.3)P(v+i-w_/2+Math.round(Math.sin(y*.2+v)*2),y,2,2,DGR[(hash(y+i*7+v)*4)|0])}}
 g.globalCompositeOperation='source-atop';g.globalAlpha=.36;P(0,0,bw,hh+24,'#1a1020');g.globalAlpha=1;g.globalCompositeOperation='source-over'}))}
// Lichtschein der Fenster (wird mit 'lighter' darübergelegt)
function facadeG(b){const[k,bx,bw,top]=b,hh=GYD-top;return cache['fasG'+b.join()]||(cache['fasG'+b.join()]=mk(bw+40,hh+64,()=>{
 rWins(bw,hh,(x,y)=>{if(hash(x*1.7+y*.37+bx)>.82){const cx=x+20+RUI.fenster[2]/2,cy=y+20+RUI.fenster[3]/2,gr=g.createRadialGradient(cx,cy,1,cx,cy,16);gr.addColorStop(0,'rgba(255,190,90,.32)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(cx-20,cy-20,40,40)}})}))}
function dFig(rc,x,y,t,happy){if(rc=='shiba'){shiba(x,y,.5);if(happy)for(let i=0;i<3;i++){const q=(t*1.2+i/3)%1;P(x-6+i*6,y-26-q*12,2,2,'#ff6a8a')}return}
 if(rc=='katze'){if(happy||(S.dmd||[]).includes(6)){P(x-12,y-9,24,9,'#b0703a');P(x-12,y-9,24,2,'#d8a060');sleepCat(x,y-7,t)}else sleepCat(x,y,t);return}
 if(rc=='mast')return;
 const hop=happy?Math.abs(Math.sin(t*8))*4:0;P(x-3,y-8-hop,6,6,'#8a8f98');px(x-2,y-7-hop,'#9ff');px(x+1,y-7-hop,'#9ff');P(x-2,y-2-hop,1,2,'#5a5f70');P(x+1,y-2-hop,1,2,'#5a5f70');px(x,y-9-hop,(t*3|0)%2?'#ff5a3a':'#f2c14e');
 if(happy)for(let i=0;i<2;i++){const q=(t+i/2)%1;P(x-6+i*12,y-18-q*10,2,2,'#ff6a8a')}}
// Blinker: Die Drohne blinkt zur Seite des Ziels, je näher, desto schneller
function dGoal(r){const D_=r.D;if(r.carry){const L_=DLOC[r.carry.m.to];return{x:L_.x,y:L_.y-8,c:'#3fbfae'}}let best=null;for(const pk of r.pks)if(!pk.done&&!pk.broken&&!pk.att){const d=Math.hypot(pk.x-D_.x,pk.y-D_.y);if(!best||d<best.d)best={d,pk}}return best?{x:best.pk.x,y:best.pk.y-8,c:'#f2c14e'}:null}
// Scheinwerfer: Winkel zum Ziel (0 = senkrecht nach unten, + = links). Liegt das Ziel höher, neigt er sich nur zur Seite und leuchtet nie nach oben.
function dLampAim(r){const G=dGoal(r);if(!G)return 0;return clamp(Math.atan2(r.D.x-G.x,Math.max(G.y-r.D.y,40)),-1.1,1.1)}
function dBlink(r,x,y,t){const G=dGoal(r);if(!G)return;const dx=G.x-r.D.x,dy=G.y-r.D.y,d=Math.hypot(dx,dy);if(d<14)return;
 const per=clamp(d/500,.14,.7),on=(t%per)<per*.5;r.blk=on?{dx,dy,c:G.c}:null;if(!on)return;x=Math.round(x);y=Math.round(y);
 if(Math.abs(dx)>10){const s=Math.sign(dx),bx=x+s*8-(s<0?2:0);P(bx-1,y-3,4,3,'#1b1208');P(bx,y-2,2,2,G.c);px(bx+(s>0?2:-1),y-2,G.c)}
 if(Math.abs(dy)>24&&Math.abs(dy)>Math.abs(dx)*.4){if(dy<0)P(x-1,y-5,2,1,G.c);else P(x-1,y+2,2,1,G.c)}}
function dMini(x,y,tilt,t){x=Math.round(x);y=Math.round(y);const tl=Math.round(tilt*1.5);
 L(x-6,y-2+tl,x+6,y-2-tl,'#2a2a38');P(x-3,y-2,6,3,'#a8582a');P(x-2,y-3,4,1,'#d8a845');px(x+2,y-1,(t*4|0)%2?'#5aff8a':'#1b4a2a');px(x-2,y-1,'#ffe39a');P(x-1,y+1,2,1,'#2a2a38');
 const f=(t*30|0)%2;for(const s of[-1,1]){const ex=x+s*6,ey=y-3-s*tl;px(ex,ey+1,'#2a2a38');if(f)P(ex-3,ey,7,1,'#f0d890');else P(ex-1,ey,3,1,'#b8862e')}}
function dPk(pk){const x=Math.round(pk.x-3-R.cam.x),y=Math.round(pk.y-3-R.cam.y),m=pk.m;
 if(m.typ=='schwer'){P(x,y,6,6,'#6a6f80');P(x,y,6,1,'#9aa0aa');P(x+2,y,2,6,'#3a3f50')}else{P(x,y,6,6,'#b0703a');P(x+2,y,2,6,'#e8d090');P(x,y+5,6,1,'#7a4a22')}
 if(m.typ=='frag')px(x+1,y+2,'#e04848');if(m.typ=='eil')px(x+4,y+1,'#f2c14e')}
function dProtrudeDraw(q,ox,oy,t){const x=q.x-ox,y=q.y-oy;if(x>W||x+q.w<0||y>H+10||y<-20)return;
 if(q.t=='balk'){P(x,y,q.w,3,'#6a6f7a');P(x,y,q.w,1,'#a8aeb8');for(let i=0;i<q.w;i+=3)P(x+i,y-7,1,7,'#3a3a48');P(x,y-8,q.w,1,'#5a5f70');P(x+2,y+3,2,4,'#3a3a48');P(x+q.w-4,y+3,2,4,'#3a3a48')}
 else if(q.t=='mark'){for(let i=0;i<q.w;i+=4)P(x+i,y,2,q.h,(i/4)%2?'#e8dcc0':q.c);P(x,y,q.w,1,'#2a1f19');for(let i=0;i<q.w;i+=4)px(x+i+1,y+q.h,q.c)}
 else if(q.t=='ac'){P(x,y,q.w,q.h,'#8a8f98');P(x,y,q.w,1,'#b8bcc4');D(x+6,y+5,3,'#4a4f5a');const a=t*25;px(x+6+Math.round(Math.cos(a)*2),y+5+Math.round(Math.sin(a)*2),'#b8bcc4');if(hash(q.x)>.5&&(t*2+q.x)%3<.3)px(x+3,y+q.h+((t*20)%10|0),'#9ab8d8')}
 else if(q.t=='sign'){L(x-4,y-6,x+q.w,y-6,'#3a3a48');L(x+2,y-6,x+2,y,'#3a3a48');L(x+q.w-3,y-6,x+q.w-3,y,'#3a3a48');P(x,y,q.w,q.h,'#2a1f19');P(x+1,y+1,q.w-2,q.h-2,q.c>.5?'#3a6a5a':'#7a3a2a');const on=(t*2+q.x)%4>.4;P(x+3,y+4,q.w-6,2,on?'#ffd27a':'#6a5a3a');if(on){g.globalAlpha=.15;P(x-2,y-2,q.w+4,q.h+4,'#ffd27a');g.globalAlpha=1}}}
function dLedge(k,ox,oy,t){const[x0,y0,w]=DLOCR[k],x=x0-ox,y=y0-oy;if(x>W||x+w<0)return;
 if(['robo','lager','katze','turmA','balkon','turmC','haus'].includes(k)){P(x,y,w,4,'#8a6a3a');P(x,y,w,1,'#d8a845');L(x+2,y+4,x+8,y+10,'#5a4030');L(x+w-3,y+4,x+w-9,y+10,'#5a4030');P(x+w/2-6,y-18,12,14,'#1e1814');P(x+w/2-5,y-17,10,12,'#3a2e28');P(x+w/2-5,y-17,10,2,'#6a5040');
  if(k!='katze')dFig('bot',x+w-5,y,t,R.react&&R.react.rc=='bot'&&R.react.k==k);else dFig('katze',x+w-11,y,t,R.react&&R.react.rc=='katze')}}
// Rostflecken: verstreute dunkle Pixel, deterministisch über hash()
function rostFl(x,y,w,h,sd){for(let i=0;i<w*h/10;i++){const q=hash(sd+i*7.3);if(q>.55)px(x+Math.floor(hash(sd+i)*w),y+Math.floor(hash(sd+i*3.1)*h),q>.85?'#4a2614':'#7a3a1e')}}
// Turmdrehkran. Die Kollision (dRects) bleibt: Turm kx+47..59, Ausleger ky+4..10 über 222 px, Kabine kx+38/ky+46 (30x18).
function kranZeichnen(kx,ky,gy_,hx,hy,t){const Y='#d8a845',Yd='#a8782a',Yk='#6a4a1c',Gr='#5a5f70',Gl='#8a8f98',Rs='#7a3a1e';
 const rost=rostFl;
 // Turmspitze mit Abspannseilen zu Ausleger und Gegenausleger
 const ax=kx+53,ay=ky-20;L(kx+47,ky+4,ax-1,ay,Yd);L(kx+58,ky+4,ax+1,ay,Yd);L(kx+49,ky-4,kx+57,ky-4,Yd);L(kx+50,ky-11,kx+56,ky-11,Yd);
 L(ax,ay+1,kx+150,ky+4,'#2a2a38');L(ax,ay+1,kx+216,ky+4,'#2a2a38');L(ax,ay+1,kx+3,ky+2,'#2a2a38');
 P(ax-1,ay-2,3,2,Gr);if((t*2|0)%2){g.globalAlpha=.35;D(ax,ay-3,4,'#ff5040');g.globalAlpha=1;px(ax,ay-3,'#ffd0c0')}else px(ax,ay-3,'#8a2020');
 // Gegenausleger mit Laufsteg-Geländer und Betongewichten
 for(let i=2;i<46;i+=6){P(kx+i,ky,1,4,Gl)}P(kx,ky,47,1,Gl);
 for(let i=0;i<4;i++){const bx=kx+3+i*8;P(bx,ky+10,7,15,'#7a7a80');P(bx,ky+10,7,1,'#9a9aa0');P(bx,ky+24,7,1,'#4a4a52');P(bx+6,ky+11,1,13,'#5a5a62');rost(bx,ky+12,6,12,i*13+kx)}
 P(kx+3,ky+17,31,2,'#4a4a52');
 // Ausleger als Fachwerk: Ober- und Untergurt, Diagonalen
 P(kx,ky+4,222,2,Y);P(kx,ky+4,222,1,'#f2d070');P(kx,ky+9,222,1,Yd);P(kx,ky+10,222,1,Yk);
 for(let i=0;i<222;i+=6){L(kx+i,ky+9,kx+i+3,ky+6,Yd);L(kx+i+3,ky+6,kx+i+6,ky+9,Yd)}
 P(kx+218,ky+3,4,8,Yd);if((t*2+.5|0)%2)px(kx+221,ky+2,'#ff5040');rost(kx+60,ky+4,160,6,kx*.3);
 
 // Turm als Gitter: zwei Eckstiele, Querstreben, Kreuzverbände; man sieht hindurch
 const tb=gy_,c1=kx+47,c2=kx+57;
 for(let y=ky+10;y<tb;y+=10){if(y>ky+40&&y<ky+66)continue;P(c1,y,12,1,Yd);L(c1+1,y+1,c2,y+9,Yd);L(c2,y+1,c1+1,y+9,Yk)}
 P(c1,ky,2,tb-ky,Y);P(c2,ky,2,tb-ky,Y);P(c1+1,ky,1,tb-ky,Yk);P(c2+1,ky,1,tb-ky,Yk);rost(c1,ky+10,12,tb-ky-10,kx*.7);
 // Leiter innen am Turm
 for(let y=ky+66;y<tb-8;y+=4)P(c1+4,y,4,1,'#4a3a2a');P(c1+4,ky+64,1,tb-ky-72,'#4a3a2a');P(c1+7,ky+64,1,tb-ky-72,'#4a3a2a');
 // Fundament mit Warnstreifen
 P(kx+37,tb-8,32,8,'#6a6a72');P(kx+37,tb-8,32,1,'#9a9aa0');for(let i=0;i<32;i+=6){P(kx+37+i,tb-5,3,3,'#d8a845');P(kx+40+i,tb-5,3,3,'#1b1208')}
 // Kabine: Rahmen, große Scheibe mit Spiegelung, Kranführer, Tür, Dachlampe
 const cx=kx+38,cy=ky+46;P(cx-1,cy-2,32,2,'#3a3f50');P(cx,cy,30,18,Gr);P(cx,cy,30,1,'#a8aeb8');P(cx,cy+17,30,1,'#3a3f50');
 P(cx+2,cy+3,17,10,'#2a3a48');P(cx+2,cy+3,17,10,'#9ff');g.globalAlpha=.55;P(cx+2,cy+3,17,10,'#2a4a5a');g.globalAlpha=1;L(cx+5,cy+12,cx+12,cy+4,'#d8ffff');L(cx+8,cy+12,cx+15,cy+4,'#bff');
 P(cx+8,cy+8,4,5,'#3a2a20');D(cx+10,cy+7,2,'#e0b090');P(cx+8,cy+5,5,2,'#c8a040');
 P(cx+21,cy+3,7,13,'#4a4f60');px(cx+26,cy+10,Y);P(cx+21,cy+3,7,1,'#6a6f80');P(cx+2,cy+14,17,1,'#3a3f50');
 rost(cx,cy,30,18,kx+5);if((t*1.3|0)%2==0)px(cx+29,cy-3,'#ffd27a');
 // Laufkatze und Haken
 const tx_=hx;P(tx_-2,ky+10,12,4,'#4a4f60');P(tx_-2,ky+10,12,1,Gl);D(tx_,ky+10,1.5,'#2a2a38');D(tx_+8,ky+10,1.5,'#2a2a38');
 L(tx_+2,ky+14,hx+2,hy,'#2a2a38');L(tx_+6,ky+14,hx+6,hy,'#2a2a38');
 P(hx-1,hy-3,10,4,'#4a4f60');D(hx+4,hy-2,2,Gl);P(hx,hy,8,8,'#d8a845');for(let i=0;i<8;i+=4){P(hx+i,hy+2,2,4,'#1b1208')}P(hx,hy,8,1,'#f2d070');P(hx,hy+7,8,1,Yk);
 P(hx+3,hy+8,2,4,'#3a3a48');P(hx+1,hy+11,2,3,'#3a3a48');P(hx+5,hy+11,2,2,'#3a3a48');px(hx+1,hy+10,'#3a3a48')}
// Lagerhalle (Schrotthalle). Kollision (dRects) bleibt: Dach y..y+10, linke Wand bis y+110 (Tor darunter),
// rechte Wand mit Luke y+40..110, Laufschiene x+60..260 auf y+20.
function halleHinten(H_,x,y,hb,t){const w=H_.w,k='halleH'+w+hb,mx=(HLOCH[0]+HLOCH[1])/2;
 if(!cache[k])cache[k]=mk(w,hb,()=>{halleInnen(w,hb);
  // Rundes Loch in der Decke: ausgestanzt, man sieht den echten Himmel. Unten im Bild liegt die hintere Schnittkante im Abendlicht.
  const cy=20,rx=20,ry=9;for(let j=-14;j<=14;j++)for(let i=-28;i<=28;i++){const d=halleRiss(i,j,rx,ry),X=mx+i,Y=cy+j;
   if(d<1){if(halleRiss(i,j+4,rx,ry)<1)g.clearRect(X,Y,1,1);else{const v=halleRiss(i,j+2,rx,ry)<1;px(X,Y,v?((i+40)%6?'#c8804a':'#7a4428'):'#f0b070')}}
   else if(d<1.13)px(X,Y,j>1?'#8a5230':'#1a1210');else if(d<1.32&&hash(i*3.1+j*7.7)>.45)px(X,Y,'#241812')}
  // abgebrochene Sparren und ein hängendes Blech
  for(let k2=0;k2<8;k2++){P(mx-15+k2,14+(k2>>1),1,3,k2>6?'#a8784a':'#4a3022');if(k2<6)P(mx+14-k2,25-(k2>>1),1,3,k2>4?'#a8784a':'#4a3022')}
  for(let k2=0;k2<9;k2++)P(mx+15+(k2>>2),27+k2,4-(k2>>2),1,k2%3?'#6a4630':'#8a5a36');
  // Efeu wächst über den Rand herein
  for(const[a,n]of[[-17,17],[-13,10],[-9,5],[11,7]])for(let k2=0;k2<n;k2++){const X=mx+a+Math.round(Math.sin(k2*.7+a)*1.2),Y=cy+Math.round(ry*.75)+k2;px(X,Y,'#24401e');if(k2%2)P(X+(k2%4>1?1:-1),Y,2,1,k2%3?'#4a8a34':'#356226')}});
 g.drawImage(cache[k],x,y);
 // Staub tanzt im Lichtschacht, darunter ein heller Fleck auf dem Boden
 for(let i=0;i<14;i++){const q=(hash(i*2.3)+t*(.02+hash(i)*.03))%1,X=mx+(hash(i*5.1)-.5)*(26+q*26)+Math.sin(t*.7+i)*3;g.globalAlpha=.75*Math.sin(q*Math.PI);px(x+X,y+34+q*110,'#ffd8a8')}
 g.globalAlpha=.14;P(x+mx-26,y+hb-3,52,3,'#ffb880');P(x+mx-18,y+hb-4,36,1,'#ffb880');g.globalAlpha=1}
// Abstand zum ausgerissenen Rand eines runden Lochs: <1 innen, >1 außen; der Rand schwingt sanft statt gerade zu laufen
function halleRiss(i,j,rx,ry){const a=Math.atan2(j/ry,i/rx);return Math.hypot(i/rx,j/ry)/(1+.05*Math.sin(3*a+1)+.045*Math.sin(5*a+2.2)+.03*Math.sin(9*a+.5))}
function halleInnen(w,hb){const x=0,y=0;P(x,y,w,hb,'#2a201c');
 // Wellblech-Rückwand mit Paneelfugen
 for(let i=0;i<w;i+=3)P(x+i,y+10,1,hb-10,i%6?'#30241f':'#261c18');for(let yy=y+50;yy<y+hb;yy+=44){P(x,yy,w,1,'#1e1612');for(let i=4;i<w;i+=10)px(x+i,yy+2,'#4a3a2e')}
 // Stahlstützen mit Kreuzverband
 for(let i=40;i<w-20;i+=80){P(x+i,y+10,6,hb-10,'#3a2e2a');P(x+i,y+10,1,hb-10,'#4e3e34');P(x+i+5,y+10,1,hb-10,'#1e1612');for(let yy=y+44;yy<y+hb-10;yy+=4)px(x+i+3,yy,'#2a201c')}
 for(let i=40;i<w-100;i+=80){L(x+i+6,y+44,x+i+80,y+hb-4,'#2e2420');L(x+i+80,y+44,x+i+6,y+hb-4,'#2e2420')}
 // Große Fabrikfenster zwischen den Stützen: Stahlsprossen, Abendhimmel mit Ruinen dahinter, manche Scheiben blind, gesprungen oder vernagelt
 for(const[a,n]of[[11,3],[54,7],[134,7],[214,7],[289,3]]){const fw=n*8+1,fy=39,fh=28;P(a-3,fy-3,fw+6,fh+6,'#140e0e');P(a-2,fy-2,fw+4,fh+4,'#5a4638');P(a-2,fy-2,fw+4,1,'#8a6a4e');P(a-1,fy-1,fw+2,fh+2,'#1a1216');
  for(let c=0;c<n;c++)for(let r=0;r<3;r++){const X=a+1+c*8,Y=fy+1+r*9,q=hash(a*1.7+c*4.3+r*9.1);
   for(let j=0;j<8;j++)for(let i=0;i<7;i++){const f=(r*9+j)/27,rv=23-4*hash(Math.floor((X+i)/5)*2.7)-(hash(Math.floor((X+i)/9))>.7?5:0);// Ruinen am Horizont
     const f2=f*4+(((X+i+Y+j)&1)?.25:-.25);const gl=X+i-a+(Y+j-fy)*.8,hell=n>3?(gl>26&&gl<32)||(gl>35&&gl<37):gl>16&&gl<20;px(X+i,Y+j,hell?['#7a5a80','#a07890','#d08a80','#f0b080','#ffd090'][clamp(Math.round(f2),0,4)]:r*9+j>rv?'#3a2634':['#4a3458','#6e4260','#9a5458','#c87850','#e09a5a'][clamp(Math.round(f2),0,4)])}
   if(q>.95){P(X,Y,7,8,'#241a18');L(X,Y+2,X+6,Y+5,'#5a4030');L(X,Y+5,X+6,Y+1,'#6e5038')}// vernagelt
   else if(q>.82){g.globalAlpha=.55;P(X,Y,7,8,'#5a5048');g.globalAlpha=1;P(X,Y+6,7,2,'#4a4038')}// blind vor Dreck
   else if(q>.76){L(X+3,Y+3,X,Y,'#c89a98');L(X+3,Y+3,X+6,Y+1,'#c89a98');L(X+3,Y+3,X+4,Y+7,'#c89a98');P(X+3,Y+3,2,2,'#1a1216')}}// gesprungen
  P(a-4,fy+fh+2,fw+8,2,'#8a6a4e');P(a-4,fy+fh+4,fw+8,1,'#140e0e');for(let k=0;k<n;k++)if(hash(a+k*3.3)>.5)P(a+k*8+2,fy+fh+5,1,3+hash(k+a)*7,'#1c1412')}
 // Decke von unten: Bleche und Sparren laufen nach hinten zusammen
 for(let j=10;j<31;j++){const f=(j-10)/20;for(let i=0;i<w;i++){const u=w/2+(i-w/2)*(1+f*.2);px(i,j,Math.floor(u/5)%2?'#3e2c22':'#35261e')}}
 for(let i=-40;i<w+40;i+=26){const u=w/2+(i-w/2)/1.2;for(const d of[0,1,2])L(i+d,10,Math.round(u)+d,30,d==2?'#1a1210':'#5a3e2c')}
 P(0,17,w,1,'#241914');P(0,24,w,1,'#241914');P(0,30,w,2,'#5a3e2c');P(0,32,w,2,'#1a1210');
 // Hochregal mit Kisten, Fässern und Säcken
 const rx=x+110,rw=150,rb=y+hb;g.globalAlpha=.8;for(const ux of[0,50,100,150])P(rx+ux,rb-90,3,90,'#5a3020');
 for(let lv=0;lv<3;lv++){const ly=rb-30-lv*30;P(rx,ly,rw+3,3,'#7a4428');P(rx,ly,rw+3,1,'#9a5a32');
  for(let f=0;f<3;f++){const fx=rx+4+f*50,k=hash(lv*7+f*3+1);
   if(k<.4){for(let n=0;n<3;n++){const bw=12+((n+f)%2)*2,bh=10+(n%2)*6;P(fx+n*15,ly-bh,bw,bh,'#6a4a30');P(fx+n*15,ly-bh,bw,1,'#8a6a42');L(fx+n*15,ly-bh,fx+n*15+bw-1,ly-1,'#4a3020')}}
   else if(k<.7){for(let n=0;n<4;n++){P(fx+n*11,ly-14,9,14,n%2?'#4a5a6a':'#5a3a30');P(fx+n*11,ly-11,9,1,'#00000050');P(fx+n*11,ly-5,9,1,'#00000050');px(fx+n*11+2,ly-13,'#a8aeb8')}}
   else if(k<.85){for(let n=0;n<3;n++){D(fx+7+n*13,ly-5,6,'#8a7a5a');D(fx+7+n*13,ly-7,4,'#a8946a')}}}}
 g.globalAlpha=1;
 // Gabelstapler, abgestellt
 const fx=x+28,fy=y+hb;P(fx,fy-14,22,9,'#d8a845');P(fx,fy-14,22,1,'#f2d070');P(fx+4,fy-28,1,14,'#3a3a48');P(fx+14,fy-28,1,14,'#3a3a48');P(fx+4,fy-28,11,1,'#3a3a48');
 P(fx+22,fy-30,3,26,'#3a3a48');P(fx+25,fy-8,9,2,'#5a5f70');D(fx+5,fy-4,4,'#1b1208');D(fx+18,fy-4,3,'#1b1208');px(fx+5,fy-4,'#5a5f70');px(fx+18,fy-4,'#5a5f70');rostFl(fx,fy-14,22,9,fx*.1);
 // Ölflecken und Schablonenschrift
 g.globalAlpha=.6;P(x+70,y+hb-2,26,2,'#0c0806');P(x+200,y+hb-2,14,2,'#0c0806');g.globalAlpha=1;
 TX('LAGER 7',x+w-98,y+76,'#8a7a5e','center')}
// Dachfläche in die Tiefe: u läuft an der Traufe entlang (0..w+16), v von vorn (0) nach hinten (1). Der First ist kürzer, die Rippen
// laufen deshalb zusammen; Blechreihen werden nach hinten schmaler. Wird einmal gezeichnet (Bildecke: x-16, y-HDACH.h-8).
function halleDach(w){const key='halleD'+w;if(cache[key])return cache[key];const dh=HDACH.h,fw=w+16,x0=8,y0=dh+8,reihen=[0,.34,.62,.84,1.01];
 const BL=[['#7e5236','#6a432e','#4e3022'],['#8a5434','#734328','#542e1e'],['#6e4c3a','#5c3e30','#432c22'],['#686870','#565660','#3e3e48'],['#96603a','#7c4c2e','#5a3420']];
 const pt=(u,v)=>[x0+HDACH.ein*v+u*(1-2*HDACH.ein*v/fw),y0-v*dh];
 return cache[key]=mk(fw+16,dh+10,()=>{
  for(let j=0;j<dh;j++){const v=j/dh,l=x0+HDACH.ein*v,ww=fw-2*HDACH.ein*v;let r=0;while(v>=reihen[r+1])r++;const rv=(v-reihen[r])/(reihen[r+1]-reihen[r]);
   for(let X=Math.ceil(l);X<l+ww;X++){const u=(X-l)/ww*fw,pan=Math.floor((u+r*11)/28),q=hash(pan*3.7+r*17.3),c=BL[q>.9?3:q>.74?4:q>.5?2:q>.25?1:0],rip=((u%7)+7)%7;
    let col=c[rip<2?0:rip<5?1:2];
    if(rv<.07)col='#2a1a14';else if(rv<.16)col=c[0];// Überlappung der Blechreihen
    const lauf=hash(Math.floor(u/3)*1.9+r*7);if(1-rv<lauf*lauf*.6&&(X+j)%2)col='#33211a';// Schmutz läuft unter der Fuge herunter
    const ro=hash(Math.floor(u/5)*2.3+Math.floor(j/3)*9.1);if(ro>.965)col=(X+j)%3?'#9a4a22':'#5e2a16';
    px(X,y0-1-j,col)}}
  const poly=(u0,u1,v0,v1,c)=>{for(let Y=Math.round(y0-v1*dh);Y<Math.round(y0-v0*dh);Y++){const v=(y0-Y)/dh,a=Math.round(pt(u0,v)[0]);P(a,Y,Math.round(pt(u1,v)[0])-a,1,c)}};
  // Dachfenster: erhöhter Blechrahmen mit Schatten, Sprossen, unten scheint die Halle warm durch, oben spiegelt sich der Himmel
  for(const[u0,n]of[[32,1],[126,2],[204,3]]){const U=38,va=.3,vb=.74;poly(u0-1,u0+U+5,va-.07,vb-.05,'#23150f');poly(u0-3,u0+U+3,va-.04,vb+.05,'#4a4e5a');poly(u0-3,u0+U+3,vb+.02,vb+.05,'#a8aeb8');poly(u0-3,u0-1,va-.04,vb+.05,'#8a8f98');poly(u0-3,u0+U+3,va-.04,va-.01,'#6a707c');
   for(let c=0;c<3;c++)for(let r=0;r<2;r++){const a0=u0+c*13+.5,a1=a0+11.5,v0=va+.02+r*.21,v1=v0+.18,blind=n==3&&c==2&&r==0;
    for(let Y=Math.round(y0-v1*dh);Y<Math.round(y0-v0*dh);Y++){const v=(y0-Y)/dh,q=(v-va)/(vb-va),A=Math.round(pt(a0,v)[0]),B=Math.round(pt(a1,v)[0]);
     for(let X=A;X<B;X++){const d=q*4.2+((X+Y)&1?.3:-.3);let c2=['#ffd888','#f0a850','#b86a48','#6e4660','#54486e'][clamp(Math.round(d),0,4)];
      const gl=X+Y*1.4-(u0+18);if(((gl%26)+26)%26<4&&!blind)c2=q>.5?'#9a90b0':'#ffeab8';if(blind)c2=(X+Y)%2?'#6a5a48':'#5a4c40';px(X,Y,c2)}}}
   if(n==2){const[a,b]=pt(u0+19,.5);// eingeworfene Scheibe: Loch mit Zacken, darüber ein Brett genagelt
    D(a,b+2,3,'#1a1012');for(const[i,j]of[[-6,-3],[6,-2],[-5,5],[5,6],[0,-5]])L(a+i*.5,b+2+j*.5,a+i,b+2+j,'#fff0d0');for(let k=0;k<30;k++){P(a-15+k,b-5+Math.round(k*.2),1,4,k%9?'#8a6238':'#6a4828');px(a-15+k,b-5+Math.round(k*.2),'#b88a54')}px(a-13,b-3,'#d8d0c0');px(a+12,b+2,'#d8d0c0')}
   if(n==3)for(let k=0;k<12;k++){const[a,b]=pt(u0+k*1.6,va+.02+hash(k*3.1)*.05);P(a,b-1,3,2,k%2?'#4a6a28':'#35491f')}}
  // Aufgeschraubtes Flickblech
  poly(84,112,.08,.3,'#2a1a14');poly(85,111,.1,.29,'#6a7a78');poly(85,111,.26,.29,'#9aaaa4');for(const u of[87,97,108])for(const v of[.13,.24]){const[a,b]=pt(u,v);px(a,b,'#2a3a3a')}
  // Moospolster in den unteren Fugen und an der Traufe, Laub, Vogelkleckse unter dem Nest
  for(let i=0;i<70;i++){const u=hash(i*1.3)*fw,v=i%3?hash(i*2.9)*.07:.35+hash(i*2.9)*.04,[a,b]=pt(u,v),n=2+(hash(i*4.1)*5|0);if(hash(Math.floor(u/40)*5.7)<.45)continue;P(a,b-2,n,2,'#35491f');P(a+1,b-3,Math.max(1,n-2),1,'#5e7a30')}
  for(let i=0;i<14;i++){const[a,b]=pt(176+hash(i*3.3)*36,.7+hash(i*1.7)*.26);P(a,b,1,1+(hash(i)*3|0),'#e0d8c8')}
  for(let i=0;i<16;i++){const[a,b]=pt(hash(i*7.7)*fw,hash(i*5.1)*.9);px(a,b,i%2?'#b0702e':'#8a8a3a')}
  // Seitenkanten (Ortgang) und First, leicht durchhängend
  for(const sgn of[0,1])for(let j=0;j<dh;j++){const a=Math.round(pt(sgn*fw,j/dh)[0]);P(a-(sgn?1:2),y0-1-j,3,1,'#3a2418');px(a-(sgn?-1:2),y0-1-j,'#a8784a')}
  {const a=Math.round(pt(0,1)[0]),n=fw-2*HDACH.ein;for(let i=-3;i<n+3;i++){const Y=y0-dh-2+Math.round(1.6*Math.sin(i/n*Math.PI));P(a+i,Y,1,4,'#6a4630');px(a+i,Y,'#d09a62');px(a+i,Y+4,'#2a1a14');if(i%22==0)P(a+i,Y,1,4,'#3a2418')}}
  // Rundes Loch: Ruß und Rost drumherum, aufgebogene Blechzungen, Schnittkante aus Blech und Holz, drinnen die beleuchtete Halle
  const mx=(HLOCH[0]+HLOCH[1])/2+16,my=y0-HDACH.mitte,rx=21,ry=13;
  for(let j=-20;j<=20;j++)for(let i=-30;i<=26;i++){const d=halleRiss(i,j,rx,ry);if(d>=1&&d<1.45&&hash(i*3.7+j*5.9)>(d-1)*2.1){g.globalAlpha=.5;px(mx+i,my+j,d<1.2?'#1c100c':'#5e2a16');g.globalAlpha=1}}
  const zunge=(a,n,br)=>{const X=mx+Math.cos(a)*rx,Y=my+Math.sin(a)*ry,tx=X+Math.cos(a)*n,ty=Y+Math.sin(a)*n*.7-3;for(let k=-br;k<=br;k+=.5){const bx=mx+Math.cos(a+k*.05)*rx,by=my+Math.sin(a+k*.05)*ry;L(bx,by,tx,ty,k<-br*.3?'#d09a62':k<br*.4?'#96603a':'#5a3626')}px(tx,ty,'#f0c890')};
  for(let j=-ry-2;j<=ry+2;j++)for(let i=-rx-3;i<=rx+3;i++){const d=halleRiss(i,j,rx,ry);if(d>=1)continue;const X=mx+i,Y=my+j;let c;
   if(halleRiss(i,j-1,rx,ry)>=1)c='#e0b078';else if(halleRiss(i,j-3,rx,ry)>=1)c=(i+60)%7?'#a06a3e':'#5a3626';else if(halleRiss(i,j-6,rx,ry)>=1)c=(i+60)%7?'#6e4630':'#3a2418';
   else{const q=(j+ry)/(2*ry)*4-Math.abs(i)/rx*1.6+((i+j)&1?.25:-.25);c=['#120b0e','#1e1214','#38201a','#5e3620','#8a5228'][clamp(Math.round(q),0,4)]}px(X,Y,c)}
  // Blick nach unten: Kistenstapel im Lampenlicht
  for(const[a,b,n]of[[-9,5,7],[-1,3,8],[8,6,6]]){P(mx+a,my+b,n,n-2,'#7a5230');P(mx+a,my+b,n,1,'#d8984e');L(mx+a,my+b+1,mx+a+n-1,my+b+n-3,'#4a2e1c')}
  // Gebrochene Sparren ragen herein: Lichtkante, Schatten, gesplittertes Ende
  for(const[a,n]of[[-11,11],[9,8]]){P(mx+a,my-10,4,n,'#7a5034');P(mx+a,my-10,1,n,'#c08a58');P(mx+a+3,my-10,1,n,'#3a2418');P(mx+a,my-10+n,1,3,'#c08a58');P(mx+a+2,my-10+n,1,2,'#7a5034')}
  // Vorderkante des Blechs, liegt vor dem Loch und fängt Licht
  for(let j=0;j<=ry+3;j++)for(let i=-rx-4;i<=rx+4;i++){const d=halleRiss(i,j,rx,ry);if(d>=1&&halleRiss(i,j-1,rx,ry)<1){px(mx+i,my+j,'#f0c088');px(mx+i,my+j+1,'#7a4a2e')}}
  for(const[a,n,br]of[[-2.75,7,4],[-2.1,8,4],[-1.45,6,3],[-.8,6,3],[.75,4,3],[1.5,6,4],[2.3,7,4],[2.95,6,3]])zunge(a,n,br);
  // Moos und Efeu am Rand
  for(let k=0;k<9;k++){const a=1.75+k*.13,X=mx+Math.cos(a)*(rx+1),Y=my+Math.sin(a)*(ry+1);P(X-1,Y-1,3,2,k%2?'#5e7a30':'#35491f')}
  for(const[a,n]of[[-15,7],[-12,4]])for(let k=0;k<n;k++){px(mx+a+(k%3==1?1:0),my+9-k,'#356226');if(k%2)px(mx+a+(k%4>1?-1:2),my+9-k,'#62a844')}
  L(mx-23,my+4,mx-30,my+8,'#241610');L(mx-30,my+8,mx-35,my+6,'#241610')})}
// Vor der Drohne-Ebene: Schatten auf dem Dach und das runde Guckloch, solange die Drohne durch das Dachloch taucht
function halleDurchblick(D_,ox,oy){for(const H_ of WD.halle){const a=H_.x+HLOCH[0],b=H_.x+HLOCH[1],yd=H_.y-HDACH.mitte,im=D_.x>a&&D_.x<b;
  if(!im&&D_.x>H_.x-4&&D_.x<H_.x+H_.w+4&&D_.y<yd&&D_.y>yd-70){const f=1-(yd-D_.y)/70,n=Math.round(5+6*f);g.globalAlpha=.15+.35*f;P(D_.x-n-ox,yd+1-oy,n*2,2,'#0c0810');P(D_.x-n+2-ox,yd-oy,n*2-4,4,'#0c0810');g.globalAlpha=1}
  if(!im)continue;const nah=clamp(Math.min(D_.y-(yd-8),H_.y+30-D_.y)/12,0,1),R_=Math.round(17*nah),cx=Math.round(D_.x),cy=Math.round(D_.y);if(R_<3)continue;
  for(let j=-R_;j<=R_;j++){const Y=cy+j;if(Y<yd+8||Y>H_.y+9)continue;const q=Math.round(Math.sqrt(R_*R_-j*j)),l=Math.max(a-3,cx-q),r_=Math.min(b+3,cx+q);if(r_<=l)continue;
   for(let X=l;X<r_;X++){const u=X-a,rand=Math.min(u,b-a-u),fl=Math.floor(u/6);let c=u%6==0?'#140c0c':rand<4?'#1c1210':(Y+fl*5)%13==0?'#1e1210':fl%2?'#38241a':'#2f1d16';// Bretter des Schachts, zum Rand dunkler
    px(X-ox,Y-oy,c)}
   P(l-ox,Y-oy,1,1,'#b88654');P(r_-1-ox,Y-oy,1,1,'#b88654');if(Math.abs(j)==R_)P(l-ox,Y-oy,r_-l,1,'#b88654')}}}
function halleVorn(H_,x,y,hb,t,ox,oy){const w=H_.w,R1='#6b4630',R2='#8a5a36',R3='#4a3020';
 g.drawImage(halleDach(w),x-16,y-HDACH.h-8);
 // Lüftungsrohr steht hinten auf der Fläche und dampft
 {const X=x+96,Y=y-38;g.globalAlpha=.3;P(X+6,Y-1,16,3,'#120c0a');g.globalAlpha=1;P(X,Y-24,7,25,'#5a5f70');P(X,Y-24,2,25,'#8a8f98');P(X+6,Y-24,1,25,'#3a3f50');P(X-1,Y,9,2,'#3a2a20');P(X-2,Y-27,11,3,'#3a3f50');P(X-2,Y-27,11,1,'#8a8f98');P(X,Y-14,7,1,'#7a3a1e');steam(X+3,Y-29,t*.8,.8,4,2)}
 // Vogelnest auf dem First mit brütendem Vogel
 {const X=x+186,Y=y-HDACH.h-1;for(let k=0;k<16;k++)L(X-9+k,Y+((k*5)%3),X-6+k,Y-3+((k*3)%3),k%2?'#6a4a28':'#a8844a');P(X-8,Y,17,2,'#4a3018');
  const bob=Math.sin(t*3)>.6?1:0;P(X-4,Y-8,9,5,'#5a5868');P(X-4,Y-8,9,1,'#8a8898');P(X-7,Y-7,4,2,'#3a3848');P(X+3,Y-11+bob,5,4,'#6a6878');px(X+6,Y-10+bob,'#fff3d0');P(X+8,Y-9+bob,2,1,'#d8a845')}
 // Fachwerkträger unter dem Dach
 P(x,y,w,10,'#7a5236');P(x,y,w,1,'#a8784a');P(x,y+9,w,1,R3);for(let i=0;i<w;i+=10){L(x+i,y+9,x+i+5,y+1,R2);L(x+i+5,y+1,x+i+10,y+9,R2)}rostFl(x,y,w,10,x*.02);
 P(x-9,y-1,w+18,3,'#4a4e5a');P(x-9,y-1,w+18,1,'#8a8f98');P(x-9,y+2,w+18,1,'#1b1208');for(let i=-4;i<w+8;i+=28)P(x+i,y-1,1,3,'#2a2a38');// Regenrinne
 // Schmutzfahnen an den Wänden unter der Rinne
 g.globalAlpha=.3;for(const i of[2,w-6])for(let k=0;k<3;k++)P(x+i+k*2,y+10,1,20+hash(i+k)*30,'#1e1410');g.globalAlpha=1;
 // Schild mit Schrauben, leicht schief
 const sx=x+w/2-40,sy=y+11;L(sx+8,y+9,sx+8,sy+1,'#2a2a38');L(sx+72,y+9,sx+72,sy+3,'#2a2a38');
 g.save();g.translate(sx+40,sy+6);g.rotate(.025);P(-40,-5,80,11,'#2a1a14');P(-39,-4,78,9,'#5a3a28');P(-39,-4,78,1,'#8a5a36');px(-37,-3,'#a8aeb8');px(36,-3,'#a8aeb8');TX('SCHROTTHALLE',0,-4,'#d8a845','center');g.restore();
 // Wände: genietete Stahlstützen
 const wand=(wx,wy,wh)=>{P(wx,wy,8,wh,R1);P(wx,wy,1,wh,R2);P(wx+7,wy,1,wh,R3);for(let yy=wy+4;yy<wy+wh;yy+=6){px(wx+2,yy,'#a8784a');px(wx+5,yy,'#a8784a')}rostFl(wx,wy,8,wh,wx*.1+wy)};
 wand(x,y,110);wand(x+w-8,y,40);wand(x+w-8,y+110,hb-110);
 // Tor links unten: hochgerolltes Rolltor mit Warnstreifen
 P(x-2,y+104,12,8,'#5a5f70');P(x-2,y+104,12,1,'#8a8f98');for(let i=0;i<12;i+=4)P(x-2+i,y+110,2,2,'#d8a845');
 // Luke rechts: Rahmen mit Warnstreifen
 for(let yy=y+40;yy<y+110;yy+=6){P(x+w-8,yy,2,3,'#d8a845');P(x+w-8,yy+3,2,3,'#1b1208')}P(x+w-10,y+38,12,2,'#d8a845');P(x+w-10,y+110,12,2,'#d8a845');
 // Laufschiene mit kleiner Laufkatze
 P(x+60,y+20,200,4,'#8a6a3a');P(x+60,y+20,200,1,'#b88a4a');P(x+60,y+23,200,1,'#4a3020');for(let i=4;i<200;i+=12)px(x+60+i,y+21,'#5a3a20');
 const lk=x+150+Math.sin(t*.3)*80;P(lk-5,y+24,10,4,'#4a4f60');L(lk,y+28,lk,y+38,'#2a2a38');P(lk-2,y+38,5,3,'#d8a845');
 // Kistenstapel als Abgabeort
 if(DLOCR.halle){const bx=DLOCR.halle[0]-ox,by=DLOCR.halle[1]-oy,bw=DLOCR.halle[2],bh=DLOCR.halle[3];
  for(let yy=0;yy<bh;yy+=16)for(let xx=0;xx<bw;xx+=20){const cw=Math.min(20,bw-xx),ch=Math.min(16,bh-yy);P(bx+xx,by+yy,cw,ch,'#6a4a30');P(bx+xx,by+yy,cw,1,'#a8784a');P(bx+xx,by+yy+ch-1,cw,1,R3);P(bx+xx,by+yy,1,ch,'#8a6a42');P(bx+xx+cw-1,by+yy,1,ch,R3);L(bx+xx+1,by+yy+1,bx+xx+cw-2,by+yy+ch-2,'#5a3a24');if(ch>8)for(let q=4;q<cw-3;q+=5)px(bx+xx+q,by+yy+ch/2,'#3a2414')}}
 P(x+w-12,y+40,4,70,'#00000030')}
function drawDroneRun(){const r=R,t=r.t,D_=r.D;let sx=0,sy=0;if(r.shake>0){sx=Math.round(rnd(-2,2));sy=Math.round(rnd(-2,2))}
 const ox=Math.round(r.cam.x)-sx,oy=Math.round(r.cam.y)-sy;
 g.drawImage(grad(['#2a1f3a','#5a3346','#9a5040','#d8844a'],180),0,0);
 const ey0=56+(460-oy)*.05,ex0=96-ox*.03;elysium(ex0,ey0,t,.7);
 if(r.beam>0)for(const m of WD.mast){const mx=m.x+13-ox,my=m.y-2-oy,f=r.beam;g.globalAlpha=.35+.15*Math.sin(t*6);L(mx,my,mx+(ex0-mx)*f,my+(ey0+10-my)*f,'#9ff');L(mx+1,my,mx+1+(ex0-mx)*f,my+(ey0+10-my)*f,'#e8fff8');g.globalAlpha=1}
 // Kulisse: zwei Schichten Ruinen-Silhouetten (CraftPix, flach eingefärbt), weiter hinten langsamer
 {const hy=150+(460-oy)*.22,hy2=190+(460-oy)*.4,kf=spr('kulisse-fern'),kn=spr('kulisse-nah');
  if(kf){tile(kf,ox*.2,hy-110);if(hy+109<H)P(0,hy+109,W,H,'#3e2a34')}else{tile(hills('#4a3036','#3a262c',8,90),-ox*.2,hy-60);P(0,hy+30,W,H,'#3a262c')}
  if(kn){tile(kn,ox*.4,hy2-80);if(hy2+93<H)P(0,hy2+93,W,H,'#4a2f30')}else{tile(hills('#5a3a3a','#4a2f30',3,70),-ox*.4,hy2-50);if(hy2+20<H)P(0,hy2+20,W,H,'#4a2f30')}}
 dScene(r,ox,oy,t,1);
 halleDurchblick(D_,ox,oy);
 for(const pk of r.pks){if(pk.att)L(D_.x-ox,D_.y+1-oy,pk.x-ox,pk.y-3-oy,'#1b1208');if(!pk.done)dPk(pk)}
 for(const pk of r.pks)if(!pk.att&&!pk.done&&!pk.broken)TX('!',pk.x-ox,pk.y-oy-18+Math.sin(t*5)*2,'#f2c14e','center');
 if(!(r.inv>0&&(t*20|0)%2)){dMini(D_.x-ox,D_.y-oy,r.tilt,t);dBlink(r,D_.x-ox,D_.y-oy,t)}
 dSceneVorn(r,ox,oy,t);
 drawParts(ox,oy);dLights(ox,oy,t);
 dHud(r,ox,oy,t)}
// Die Stadt ohne Himmel, Drohne und Anzeigen. boden=0 lässt Erde und Wasser weg (für die Tiled-Bilder).
function dScene(r,ox,oy,t,boden){
 // Fassaden
 for(const b of DBG){const x=b[1]-ox,y=b[3]-24-oy;if(x>W||x+b[2]<0)continue;g.drawImage(facade(b),x,y)}
 dGraffiti(ox,oy,t);for(const b of DBG){const x=b[1]-ox,y=b[3]-24-oy;if(x>W||x+b[2]<0)continue;g.drawImage(facadeV(b),x,y)}
 // Halle innen, Rohbau-Stützen
 for(const H_ of WD.halle){const x=H_.x-ox,y=H_.y-oy;if(x<W&&x+H_.w>0)halleHinten(H_,x,y,GYD-H_.y,t)}
 for(const b of WD.rohbau)for(const xx of[2,74,146])P(b.x+xx-ox,b.y-oy,3,GYD-b.y,'#38302e');
 dGraffiti(ox,oy,t,1);
 for(const[tx_,th]of DTREE)if(tx_-ox>-40&&tx_-ox<W+40)dTree(tx_-ox,GYD-oy,th,t);
 // Feste Teile: dunkler Rand, damit sie sich von der Kulisse abheben
 dSolidEdge(r,ox,oy,0);
 // Paketklappen und Bewohner
 for(const k in DLOCR)dLedge(k,ox,oy,t);
 for(const q of r.rects)if(q.t&&q.t!='fg')dProtrudeDraw(q,ox,oy,t);
 // Stromkabel
 for(const k of WD.kabel){for(let i=0;i<k.w;i+=2){const x=k.x+i,y=k.y+Math.sin(i/k.w*Math.PI)*8;px(x-ox,y-oy,'#1b1208')}if((t*7|0)%3==0){const i=hash(t|0)*k.w;px(k.x+i-ox,k.y+1+Math.sin(i/k.w*Math.PI)*8-oy,'#9ff')}}
 // Weiches Zeug
 for(const s of r.soft){const x=s.x+s.o-ox,y=s.y-oy;if(x>W+20||x<-20||y>H+60||y<-60)continue;
  if(s.k=='w'){px(x+3-s.o,y-1,'#d8d0c0');P(x,y,s.w,s.h-2,s.c);P(x+1,y+s.h-2,2,2,s.c);P(x+s.w-3,y+s.h-2,2,2,s.c);P(x,y,s.w,1,'#00000040')}
  else if(s.k=='v'){for(let j=0;j<s.h;j+=2){const f=j/s.h,xx=x+1-s.o+s.o*f+Math.round(Math.sin(j*.3+s.x)*1);P(xx,y+j,1,2,DGR[0]);if(hash(j+s.x)>.4)P(xx+(j%4?1:-2),y+j,2,2,DGR[1+((hash(j*3+s.x)*3)|0)])}}
  else if(s.k=='k'){for(let j=0;j<s.h;j+=3){const f=j/s.h;P(x+1-s.o+s.o*f,y+j,2,2,j%6?'#5a5f70':'#8a8f98')}P(x-s.o+s.o-1,y+s.h,4,4,'#3a3a48')}
  else{P(s.x-1-ox,y-2,1,s.h+16,'#2a2a30');const wv=Math.sin(t*6+s.x)*1.5+s.o*.5;for(let i=0;i<s.w;i+=2)P(s.x-ox+i,y+Math.round(wv*i/s.w),2,s.h,s.c)}}
 // Halle, Kran, Rohbau, Kamine, Mast, Startfeld, Hütte, Steg (vorn)
 for(const H_ of WD.halle){const x=H_.x-ox,y=H_.y-oy;if(x<W+12&&x+H_.w>-12)halleVorn(H_,x,y,GYD-H_.y,t,ox,oy)}
 for(const k of WD.kran)kranZeichnen(k.x-ox,k.y-oy,GYD-oy,r.hook.x-ox,r.hook.y-oy,t);
 for(const b of WD.rohbau){const bx=b.x-ox,by=b.y-oy;for(const[yy,x0,x1]of RBF){P(bx+x0,by+yy,x1-x0,6,'#8a8480');P(bx+x0,by+yy,x1-x0,1,'#b8b0a8');for(let i=0;i<x1-x0;i+=10)px(bx+x0+i,by+yy+3,'#6a6460')}
  TX('ROHBAU',bx+75,by-20,'#b8b0a8','center')}
 for(const w of WD.wind){const vx=w.x-ox,vy=w.y-oy;P(vx-6,vy-10,6,20,'#3a3a48');for(let k=0;k<3;k++){const q=t*20+k*2.1;L(vx,vy,vx+Math.cos(q)*2,vy+Math.sin(q)*8,'#9aa0aa')}g.globalAlpha=.3;for(let i=0;i<6;i++){const q=(t*1.5+i/6)%1;P(vx+4+q*56,vy-8+(i*7)%16,5,1,'#e8d8c8')}g.globalAlpha=1}
 for(const{x:kx,w:kw,top}of WD.kamine){P(kx-ox,top-oy,kw,GYD-top,'#6b4630');for(let yy=top+4;yy<GYD;yy+=6)P(kx-ox,yy-oy,kw,1,'#5a3a28');P(kx-2-ox,top-oy,kw+4,4,'#3a2618')}
 for(const m of WD.mast){const mx=m.x-ox,my=m.y-oy;P(mx,my,28,4,'#5a5f70');for(let yy=m.y+4;yy<GYD;yy+=10){L(mx+3,yy-oy,mx+24,yy+10-oy,'#3a3a48');L(mx+24,yy-oy,mx+3,yy+10-oy,'#3a3a48')}P(mx+3,my+4,4,GYD-m.y-4,'#2a2a38');P(mx+21,my+4,4,GYD-m.y-4,'#2a2a38');if((t*1.5|0)%2)P(mx+12,my-6,2,2,'#ff5a3a')}
 if(DLOCR.pad){const x=DLOCR.pad[0]-ox,y=DLOCR.pad[1]-oy;P(x,y,100,6,'#5a5f70');P(x,y,100,1,'#9aa0aa');for(let i=0;i<100;i+=10)P(x+i,y+1,5,2,(i/10)%2?'#f2c14e':'#2a2a38');P(x+40,y+2,20,2,r.charging&&(t*6|0)%2?'#9ff':'#3fbfae');P(x+6,y+6,3,10,'#3a3a48');P(x+91,y+6,3,10,'#3a3a48');TX('WERKSTATT',x+50,y+12,'#f3e6d0','center')}
 if(DLOCR.shiba){const x=DLOCR.shiba[0]-ox,y=DLOCR.shiba[1]-oy;P(x,y+4,36,20,'#8a5a30');for(let i=0;i<18;i++)P(x+i,y+4-i/2,36-2*i,1,'#6a3a20');P(x+12,y+12,12,12,'#1b1208');dFig('shiba',x+50,GYD-oy,t,r.react&&r.react.rc=='shiba')}
 // Boden, Hafen, Steg
 {const gy=GYD-oy;if(boden&&gy<H){P(0,gy,W,H-gy,'#3a2a22');P(0,gy,W,1,'#6a4a36');for(let i=0;i<W+7;i+=7){const q=hash(Math.floor((i+ox)/7));if(q>.6)P(i-((ox%7)+7)%7,gy+2+(q*6|0),3,2,'#5a4030')}
  if(ox<200){P(-ox,gy,200,H-gy,'#2a4a5a');for(let i=0;i<8;i++)P(((t*8+i*25)%200)-ox,gy+2+(i%3)*3,5,1,'#6a9aaa')}}
  if(DLOCR.hafen){const[hx,hy,hw]=DLOCR.hafen,x=hx-ox,y=hy-oy;P(x,y,hw,4,'#7a5236');P(x,y,hw,1,'#a8784a');for(let i=0;i<hw;i+=20)P(x+4+i,y+4,3,16,'#4a3020');P(x+6,y-12,12,12,'#6a5f50');P(x+8,y-20,8,8,'#7a6a58')}}
 dSolidEdge(r,ox,oy,1);
 dGround(ox,oy,t,boden);for(const f of r.folk)dFolk(f,ox,oy,t);for(const b of r.birds)dBird(b,ox,oy,t);
 // Münzen, Geheimnisse, Pakete, Drohne
 for(const q of r.cs)if(!q.got)coin(q.x-ox,q.y-oy,t);
 for(const s of r.secs)if(!s.got){if(s.k=='crate'){const x=s.x-ox,y=s.y-oy;P(x-5,y-4,10,8,'#8a5a30');P(x-5,y-4,10,2,'#9aa0aa');px(x,y,'#d8a845')}else bolt(s.x-ox,s.y-oy,t)}
}
// Dampf und Funken vor der Drohne
function dSceneVorn(r,ox,oy,t){
 for(const{x:kx,top}of DKAM){const on=Math.sin(t*1.4+kx)>-.2;for(let i=0;i<6;i++){const q=(t*1.1+i/6)%1;g.globalAlpha=(on?.5:.15)*(1-q);D(kx-ox+Math.sin(q*5+i)*3,top-oy-4-q*80,2+q*6,'#e8e0d8')}g.globalAlpha=1}
 for(const f of WD.funken){const fx=f.x-ox,fy=f.y-oy;P(fx,fy,24,4,'#4a4a58');if(r.sparkOn)for(let i=0;i<16;i++)px(fx+4+hash(i+Math.floor(t*20))*16,fy+4+hash(i*3+Math.floor(t*20))*(GYD-f.y-4),i%2?'#fff3b0':'#ffb04a');else if((t*8|0)%2)px(fx+12,fy+6,'#ffb04a')}}
function dHud(r,ox,oy,t){const D_=r.D;
 // Ziel-Marker und Randpfeil
 let tx,ty,col;if(r.carry){const L_=DLOC[r.carry.m.to];tx=L_.x;ty=L_.y-8;col='#3fbfae'}else{let best=null;for(const pk of r.pks)if(!pk.done&&!pk.broken&&!pk.att){const d=Math.hypot(pk.x-D_.x,pk.y-D_.y);if(!best||d<best.d)best={d,pk}}if(best){tx=best.pk.x;ty=best.pk.y-8;col='#f2c14e'}}
 if(tx!=null){const sx_=tx-ox,sy_=ty-oy;if(sx_>8&&sx_<W-8&&sy_>20&&sy_<H-8){if(r.carry){const ay=sy_-8+Math.sin(t*5)*2;for(let i=0;i<4;i++)P(sx_-i,ay+i,i*2+1,1,col)}}
  else TX(Math.round(Math.hypot(tx-D_.x,ty-D_.y)/10)+' m',W/2+10,12,col,'center')}
 // HUD
 for(let i=0;i<3;i++)heart(4+i*9,3,i<r.hearts);
 bar(34,3,50,r.bat/r.bm,r.bat<10&&(t*4|0)%2?'#e04848':r.charging?'#9ff':'#5aff8a',r.charging?'laden':'akku');
 TX('Lohn '+r.pay,W/2+10,2,'#f2c14e','center');hudCoins(r,7,t);
 if(r.carry){const m=r.carry.m;let info={frag:'Zerbrechlich',eil:'Eilig',schwer:'Schwer',norm:'Paket'}[m.typ];if(m.typ=='eil'){const l=Math.max(0,Math.ceil(eilLim(m)-(r.t-r.carry.t0)));info+=': '+l+' s'}if((r.carry.cond||100)<100)info+=' · '+r.carry.cond+' %';TX(info,4,H-11,'#f3e6d0')}
 else if(r.t<6&&r.jobs==0&&!isTouch())keyHint(['[W]','[S]','@hochrunter',' ',' ','[A]','[D]','@neigen'],W/2,H-14);
 if(r.bat<r.bm*.25&&!r.charging&&(t*2|0)%2)keyHint(['@akku','!',' ','@heim'],W/2,24);
 msgDraw()}
dWorld(weltDrohne(WELT_TILED.drohne,WELT_TILED.objekte));
// Welt-Test: index.html?welt öffnen und eine in Tiled gespeicherte drohne.tmj ins Fenster ziehen
if(/[?&]welt\b/.test(location.search)){const hint=document.createElement('div');hint.textContent='Welt-Test: drohne.tmj aus Tiled hier hineinziehen';
 hint.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9;padding:6px 10px;background:#1d1511;color:#f2c14e;border:2px dashed #f2c14e;font:12px monospace';document.body.appendChild(hint);
 const use=(tx,go)=>{try{dWorld(weltDrohne(JSON.parse(tx),WELT_TILED.objekte));sessionStorage.setItem('welt-test',tx);hint.textContent='Welt-Test: eigene Karte geladen ('+DBG.length+' Fassaden, '+Object.keys(DLOCR).length+' Orte)';if(go)startDrone()}catch(e){hint.textContent='Karte nicht lesbar: '+e.message}};
 addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f)f.text().then(tx=>use(tx,1))});
 const tx=sessionStorage.getItem('welt-test');if(tx)use(tx,0)}
