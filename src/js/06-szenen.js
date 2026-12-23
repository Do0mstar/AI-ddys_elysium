/* ---------- Szenen ---------- */
const SCN=[
 {name:'Der Schrottplanet',silent:1,dur:[3.4,3,3,3,3,3],lines:['','','','','','']},
 {name:'Die Werkstatt',silent:1,dur:[2.6,3.4,4.6],lines:['','','']},
 {name:'Die erste Drohne',silent:1,dur:[3.6,5.2],lines:['','']},
 {name:'Der Gleiter',silent:1,dur:[3,3.2,4],lines:['','','']},
 {name:'Elysium',silent:1,dur:[4.2,3.4,3.4],lines:['','','']},
 {name:'Der Mond',silent:1,dur:[3.6,3.6,4.6,22],lines:['','','','']},
];
// Titelbild: Nacht über dem Schrottplaneten, Elysium leuchtet, unten brennt ein Lagerfeuer
function tSky(){return cache.tSky||(cache.tSky=mk(W,H,()=>{g.drawImage(grad(['#07061a','#120f2c','#241a3c','#3e2440','#6a3440'],180),0,0);
 // Milchstraße: schräges Band aus Staub
 for(let i=0;i<900;i++){const f=hash(i*1.3),x=f*W,y=150-f*150+(hash(i*2.7)-.5)*40*(1+hash(i*5.1)),a=hash(i*9.9);if(y<0||y>120)continue;g.globalAlpha=.08+a*.25;px(x,y,a>.8?'#e8d8ff':a>.5?'#a898d8':'#6a5aa0')}
 g.globalAlpha=.06;for(let i=0;i<40;i++){const f=i/40;D(f*W,150-f*150+Math.sin(i)*6,10+hash(i)*8,'#8a7ac8')}g.globalAlpha=1}))}
function tCity(){return cache.tCity||(cache.tCity=mk(W,60,()=>{let x=0,n=0;while(x<W){const w=8+hash(n*3.1)*16,h=6+hash(n*1.7)*22*(Math.abs(x-150)<70?.5:1);P(x,60-h,w,h,'#1c1426');if(hash(n*5)>.6){P(x+w/2,60-h-6,1,6,'#1c1426')}
  for(let yy=60-h+3;yy<58;yy+=4)for(let xx=x+2;xx<x+w-2;xx+=3)if(hash(xx*1.3+yy*7.1)>.8)px(xx,yy,hash(xx+yy)>.5?'#ffb85a':'#d8904a');x+=w+1+hash(n*7)*4;n++}}))}
// Zeichnet in eine eigene Ebene und färbt sie nächtlich dunkel ein
function nightTint(fn,a){const c=cache.tintC||(cache.tintC=document.createElement('canvas'));c.width=W;c.height=H;const p=g;g=c.getContext('2d');fn();g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle='#140c24';g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';g=p;g.drawImage(c,0,0)}
function sceneNight(t){const fx=40,fy=146,fl=1+Math.sin(t*11)*.06+Math.sin(t*17)*.04;
 g.drawImage(tSky(),0,0);
 for(let i=0;i<90;i++){const x=hash(i)*W,y=hash(i+99)*115,tw=Math.sin(t*(1+hash(i*3)*3)+i*7);px(x,y,tw>.7?'#fff':tw>-.2?'#b0aad0':'#5a5680');if(tw>.95&&hash(i*11)>.6){px(x-1,y,'#8a86b8');px(x+1,y,'#8a86b8');px(x,y-1,'#8a86b8');px(x,y+1,'#8a86b8')}}
 // Sternschnuppe alle paar Sekunden
 {const c=t%7,k=Math.floor(t/7);if(c<.7){const sx=40+hash(k)*200,sy=10+hash(k*3)*30,q=c/.7;for(let i=0;i<14;i++){g.globalAlpha=(1-i/14)*(1-q);px(sx+q*90-i*2,sy+q*36-i*.8,'#fff')}g.globalAlpha=1}}
 // Suchscheinwerfer aus Elysium
 g.globalCompositeOperation='lighter';for(const[ph,sp]of[[0,.35],[2.2,.27]]){const a=-Math.PI/2+Math.sin(t*sp+ph)*.75;g.save();g.translate(236,74);g.rotate(a+Math.PI/2);g.globalAlpha=.2;const gr=g.createLinearGradient(0,0,0,-170);gr.addColorStop(0,'rgba(255,235,180,1)');gr.addColorStop(1,'rgba(255,235,180,0)');g.fillStyle=gr;g.beginPath();g.moveTo(-2,0);g.lineTo(2,0);g.lineTo(16,-170);g.lineTo(-16,-170);g.fill();g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 elysium(232,52,t);
 // Wolken, von unten angeleuchtet
 for(let i=0;i<4;i++){const x=((t*(3+i*1.5)+i*120)%460)-90,y=70+i*12;g.globalAlpha=.22;for(let k=0;k<6;k++)D(x+k*13,y+Math.sin(k+i)*2,8-Math.abs(k-2.5)*1.6,'#3a2a48');g.globalAlpha=.18;for(let k=0;k<6;k++)P(x+k*13-5,y+5-Math.abs(k-2.5),10,1,'#e8a070');g.globalAlpha=1}
 // Ferne Schrottstadt, Kran mit Warnlicht, Windrad
 g.drawImage(hills('#2a1a2c','#20141e',1,80),0,88);
 g.drawImage(tCity(),0,78);
 {const kx=286,ky=78;L(kx,ky,kx,130,'#1c1426');L(kx-2,ky,kx-2,130,'#1c1426');L(kx-30,ky+2,kx+14,ky+2,'#1c1426');L(kx-24,ky+2,kx-24,ky+18,'#1c1426');if((t*1.2|0)%2)glow(kx,ky-2,4,'rgba(255,60,40,.9)')}
 {const wx=24,wy=96;L(wx,wy,wx,128,'#20141e');const a=t*1.3;for(let k=0;k<3;k++){const q=a+k*TAU/3;L(wx,wy,wx+Math.cos(q)*10,wy+Math.sin(q)*10,'#2a1a2c')}}
 // Nebel zwischen den Ebenen
 g.globalAlpha=.16;for(let i=0;i<7;i++){const x=((t*4+i*70)%440)-60;D(x,116+Math.sin(i*2)*3,18,'#7a5a7a')}g.globalAlpha=1;
 g.drawImage(hills('#3a2228','#2a1a20',4,60),0,118);
 // Schrotthaufen-Treppe, Figur, Katze am Feuer
 for(let i=0;i<9;i++){const w=50-i*5;P(110-w/2+i,150-i*3,w,3,i%2?'#4a2f2a':'#5a3a30')}P(80,147,4,4,'#8a8f98');O(140,146,4,'#2a2a38');
 nightTint(()=>avDraw(112,123,S.av,t,{back:(t%14)>9}),.45);
 P(0,150,W,30,'#1a1014');
 for(let x=0;x<W;x+=2){const h=hash(x*.37);if(h>.45)P(x,150-(h*6|0),1,h*6|0,'#120a10')}
 // Laterne am alten Pfosten
 P(36,124,6,26,'#2a1c22');P(34,122,10,3,'#3a2a30');L(41,124,48,120,'#2a1c22');P(46,120,5,4,'#3a2a30');P(47,123,3,2,'#ffe39a');
 // Lagerfeuer
 P(fx-7,fy+2,14,2,'#3a2418');L(fx-6,fy+3,fx+6,fy,'#5a3a22');L(fx-6,fy,fx+6,fy+3,'#4a2a18');
 for(let i=0;i<10;i++){const q=(t*2.2+i/10)%1;g.globalAlpha=1-q;D(fx+Math.sin(t*9+i*2)*2*(1-q)+(i%3-1)*2,fy-q*12,(1-q)*3+.5,q<.25?'#ffe070':q<.55?'#ff8a2a':'#c8301a')}g.globalAlpha=1;
 for(let i=0;i<8;i++){const p=(t*.6+i/8)%1;px(fx+Math.sin(i*3+t)*4+p*6,fy-6-p*70,p<.5?'#ffb04a':'#7a3a2a')}
 nightTint(()=>sleepCat(72,151,t),.4);
 if(uv('drohne'))drone(150,108+Math.sin(t*2)*3,Math.sin(t*.7)*.3,t);
 // Licht: Feuer, Laterne, Glühwürmchen, Vignette
 g.globalCompositeOperation='lighter';
 glow(fx,fy-2,70*fl,'rgba(255,100,30,.4)',.8);glow(fx,fy-4,16*fl,'rgba(255,160,60,.5)',.6);
 glow(48,124,22,'rgba(255,220,150,.6)',.7);
 for(let i=0;i<7;i++){const q=t*.5+i*1.9;if(Math.sin(q*1.3)>-.2)glow(70+hash(i)*200+Math.sin(q)*14,128+Math.cos(q*1.7)*10,4,'rgba(200,255,120,.9)',.4+.4*Math.sin(q*4))}
 g.globalCompositeOperation='source-over';g.drawImage(vignette(),0,0)}
function chalkSegs(){return[
 // Strichmaennchen
 ['c',48,58,4],['l',48,62,48,74],['l',48,66,43,70],['l',48,66,53,70],['l',48,74,44,81],['l',48,74,52,81],
 // Pfeil
 ['l',58,66,88,44],['l',88,44,82,45],['l',88,44,86,50],
 // Elysium-Skizze
 ['l',94,40,122,40],['l',96,40,108,52],['l',120,40,108,52],['l',100,40,100,32],['l',104,40,104,26],['l',104,26,107,24],['l',107,24,107,40],['l',112,40,112,30],['l',116,40,116,34],
 // Fragezeichen
 ['q',120,20]]}
function chalkDraw(n,t){const S_=chalkSegs(),c='#e8eee0';g.globalAlpha=.92;
 for(let i=0;i<Math.min(n,S_.length);i++){const s=S_[i],f=Math.min(1,n-i);
  if(s[0]=='l'){L(s[1],s[2],s[1]+(s[3]-s[1])*f,s[2]+(s[4]-s[2])*f,c)}
  else if(s[0]=='c'){const k=Math.ceil(f*14);for(let j=0;j<k;j++){const a=j/14*TAU;px(s[1]+Math.cos(a)*s[3],s[2]+Math.sin(a)*s[3],c)}}
  else if(s[0]=='q'&&f>.2){const x=s[1],y=s[2],b=Math.sin(t*6)>0?0:-1;P(x+1,y+b,4,1,c);px(x,y+1+b,c);px(x+5,y+1+b,c);px(x+5,y+2+b,c);px(x+4,y+3+b,c);px(x+3,y+4+b,c);px(x+3,y+5+b,c);if(f>.8)px(x+3,y+7+b,c)}}
 g.globalAlpha=1}
function glider(x,y,c){const seg=(a,b,cc,d)=>L(a,b,cc,d,c);
 seg(x-11,y,x+9,y);seg(x+9,y,x+11,y);px(x+10,y-1,c);px(x+10,y+1,c);
 seg(x+1,y,x-1,y-8);seg(x+1,y,x-1,y+8);seg(x+3,y-1,x+1,y-8);seg(x+3,y+1,x+1,y+8);seg(x-1,y-8,x+1,y-8);seg(x-1,y+8,x+1,y+8);
 seg(x-10,y,x-11,y-3);seg(x-10,y,x-11,y+3)}
function coinSketch(x,y,c){for(let j=0;j<12;j++){const a=j/12*TAU;px(x+Math.cos(a)*3,y+Math.sin(a)*3,c)}px(x,y-1,c);px(x,y,c);px(x,y+1,c)}
function wsBG(t){P(0,0,W,H,'#3a2a22');for(let x=0;x<W;x+=40){P(x,0,39,166,x%80?'#4a352a':'#432f25');for(let y=8;y<166;y+=30)px(x+4,y,'#7a5a4a'),px(x+34,y,'#7a5a4a')}
 P(0,166,W,14,'#21180f');P(0,166,W,2,'#5a4030');
 const on=hash(Math.floor(t*12))>.1;L(262,0,262,10,'#1b1208');D(262,14,4,on?'#fff3b0':'#6a6040');if(on){g.globalAlpha=.07;for(let i=0;i<150;i++)P(262-i*.5,18+i,i,1,'#fff3b0');g.globalAlpha=1}
 P(264,150,50,5,'#7a5030');P(268,155,4,11,'#5a3a22');P(306,155,4,11,'#5a3a22');sleepCat(290,150,t)}
const BX=(x)=>14+(x-30)*1.75,BY=(y)=>6+(y-16)*1.75;
function wsBoard(n,t,extra){g.save();g.translate(14-30*1.75,6-16*1.75);g.scale(1.75,1.75);
 P(30,16,102,82,'#6a4a2a');P(32,18,98,78,'#24332a');for(let i=0;i<10;i++){g.globalAlpha=.07;L(36+hash(i)*80,24+hash(i+5)*60,46+hash(i+2)*80,26+hash(i+7)*60,'#e8eee0')}g.globalAlpha=1;P(40,96,30,3,'#6a4a2a');P(46,94,6,2,'#f0f0e8');
 chalkDraw(n,t);if(extra)extra();g.restore()}
function bigAv(x,y,a,t,pose){g.save();g.translate(x,y);g.scale(2,2);avDraw(0,0,a,t,pose);g.restore()}
// Zeichnet die Figur, auch von hinten (pose.back)
function avDraw(x,y,a,t,pose){if(pose&&pose.back)avatarBack(Math.round(x),Math.round(y),a,t);else avatar(x,y,a,t,pose)}
// Umdrehen: p 0..1, von Blickrichtung fromFlip nach toFlip, in der Mitte kurz von hinten
const turnPose=(p,fromFlip,toFlip,extra)=>Object.assign({},extra,p<.4?{flip:fromFlip}:p<.75?{back:true}:{flip:toFlip});
let wsAx=null,wsT=0;
function sceneWorkshopIntro(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av,sk=SKIN[a.skin]||SKIN[0],segs=chalkSegs().length;wsBG(t);
 if(l==0){wsBoard(0,t);wsAx=null;const tp=clamp((lt-.5)/.5,0,1);bigAv(232,172,a,t,turnPose(tp,false,true,lt>1.1?{arm:'scratch'}:{}));
  if(lt>.7)TX('?',214,96-Math.min(6,(lt-.7)*8),'#f3e6d0','left',16);return}
 if(l==1){const n=Math.min(segs,lt/2.6*segs);wsBoard(n,t);
  const s=chalkSegs()[Math.min(segs-1,Math.floor(n))],f=n%1,hx=BX(s[0]=='l'?s[1]+(s[3]-s[1])*f:s[1]),hy=BY(s[0]=='l'?s[2]+(s[4]-s[2])*f:s[2]);
  const tx=clamp(hx+46,120,250),dt_=Math.min(.1,Math.max(0,t-wsT));wsT=t;if(wsAx==null)wsAx=232;const mv=Math.abs(tx-wsAx)>1.5;wsAx+=(tx-wsAx)*Math.min(1,dt_*5);const ax=Math.round(wsAx);bigAv(ax,172,a,t,{flip:true,arm:n<segs?'none':undefined,walk:mv?ax/7:undefined});if(n<segs){const sx=ax-9,sy=141;L(sx,sy,hx+2,hy+2,sk);L(sx,sy+1,hx+2,hy+3,sk);P(hx,hy,3,3,'#ffffff');if(hash(Math.floor(t*20))>.5)P(hx+rnd(-3,3),hy+rnd(3,9),2,2,'#e8eee0')}
  return}
 wsBoard(segs,t,()=>{if(lt>.2)coinSketch(50,86,'#f2c14e');if(lt>.45)coinSketch(44,88,'#f2c14e');if(lt>.8){L(58,85,63,85,'#e8eee0');L(58,88,63,88,'#e8eee0')}if(lt>1.1)glider(80,87,'#e8eee0')});
 const ax=236,ay=172;bigAv(ax,ay,a,t,lt<.6?turnPose(lt/.6,true,false):undefined);
 if(lt>1.7){const sh=lt<2.5?Math.round(Math.sin(t*30)):0;P(ax-16+sh,ay-30,6,8,'#f0e8d8');P(ax+8-sh,ay-30,6,8,'#f0e8d8');P(ax-16+sh,ay-30,6,1,'#c8c0b0');P(ax+8-sh,ay-30,6,1,'#c8c0b0');
  const f=Math.max(0,lt-2.2);if(f>0){const bx=ax-14-f*14,by=Math.min(ay-3,ay-22+f*f*160),bb=by>=ay-3?Math.abs(Math.sin(f*9))*Math.max(0,3-f*4):0;D(bx,by-bb,3,'#c8703a');px(bx-1,by-bb,'#5a2a10');px(bx+1,by-bb,'#5a2a10');
   const lx=ax+11+Math.sin(f*4)*6+f*10,ly=Math.min(ay-2,ay-22+f*26);g.globalAlpha=.85;P(lx,ly,4,2,'#b8b0a8');P(lx+1,ly-1,2,1,'#d8d0c8');g.globalAlpha=1}
  if(lt>3.2)TX('...',ax,ay-74,'#f3e6d0','center',12)}}
function sceneWorkshop(t,noAv){P(0,0,W,H,'#3a2a22');for(let x=0;x<W;x+=32){P(x,0,31,150,x%64?'#4a352a':'#432f25');for(let y=6;y<150;y+=24)px(x+3,y,'#7a5a4a'),px(x+27,y,'#7a5a4a')}
 P(0,150,W,30,'#21180f');P(0,150,W,2,'#5a4030');
 P(30,16,102,82,'#6a4a2a');P(32,18,98,78,'#24332a');P(32,18,98,1,'#1a2620');for(let i=0;i<10;i++){g.globalAlpha=.08;L(36+hash(i)*80,24+hash(i+5)*60,46+hash(i+2)*80,26+hash(i+7)*60,'#e8eee0')}g.globalAlpha=1;P(40,96,30,3,'#6a4a2a');P(46,94,6,2,'#f0f0e8');P(56,94,4,2,'#e8c878');
 
 P(190,118,112,6,'#7a5030');P(194,124,4,26,'#5a3a22');P(294,124,4,26,'#5a3a22');P(210,108,14,10,'#8a8f98');P(240,112,22,6,'#e57a33');P(270,104,6,14,'#4a4a58');
 for(let i=0;i<5;i++)P(200+i*18,60,3,14+i%2*6,'#8a8f98');P(196,58,96,3,'#5a3a22');
 L(160,0,160,14,'#1b1208');const on=hash(Math.floor(t*12))>.12;D(160,18,4,on?'#fff3b0':'#6a6040');
 if(on){g.globalAlpha=.1;for(let i=0;i<130;i++)P(160-i*.6,22+i,i*1.2,1,'#fff3b0');g.globalAlpha=1}
 const fa=t*5;P(276,26,4,4,'#4a4a58');for(let k=0;k<3;k++){const q=fa+k*TAU/3;L(278,28,278+Math.cos(q)*10,28+Math.sin(q)*10,'#8a8f98')}O(278,28,11,'#5a5f70');
 bikeFrame({x:232,y:145},{x:252,y:145},0);
 if(!noAv)avatar(140,150,S.av,t);
}
function sceneDusk(t,parts){g.drawImage(grad(['#2a1a30','#5a2f3a','#a0503a','#e08a4a','#f0b070'],150),0,0);elysium(240,50,t);
 g.drawImage(hills('#5a3a30','#4a2f28',2,70),0,82);g.drawImage(hills('#6b4630','#5a3a28',5,50),0,112);junkGround(150,0,'#7a5030','#4a3020');}
function sceneDrone(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av,sk=SKIN[a.skin]||SKIN[0];wsBG(t);
 P(60,140,120,5,'#7a5030');P(60,140,120,1,'#9a6a40');P(66,145,4,21,'#5a3a22');P(170,145,4,21,'#5a3a22');P(76,134,10,6,'#6a6a78');P(150,136,14,4,'#a8582a');
 const big=(x,y,tl)=>{g.save();g.translate(Math.round(x),Math.round(y));g.scale(2,2);drone(0,0,tl,t);g.restore()};
 const tape=(x,y,n)=>{for(let k=0;k<n;k++)P(x+k*4,y-6,2,5,'#c8c8b8')};
 if(l==0){big(118,130,0);const n=Math.min(4,Math.floor(lt*1.4));tape(124,130,n);tape(98,130,Math.min(3,Math.floor(lt*.9)));
  const q=t*9,rx=128+n*4+Math.cos(q)*5,ry=125+Math.sin(q)*4;O(rx,ry,3,'#9a9a90');D(rx,ry,1.5,'#d8d8c8');
  g.save();g.translate(190,172);g.scale(-2,2);avatar(0,0,a,t);g.restore();L(178,136,rx+3,ry,sk);L(178,137,rx+3,ry+1,sk);P(rx+1,ry-1,4,4,sk);
  if(hash(Math.floor(t*16))>.4)for(let i=0;i<4;i++){const s=hash(Math.floor(t*16)+i*7);P(110+s*6+(i-2)*4,122-hash(i+Math.floor(t*16))*10,1,1,i%2?'#ffe39a':'#f2a040')}
  if(lt>2.7)TX("!",186,94,'#f3e6d0','left',12);return}
 // l==1: Testflug, Katze wird rasiert
 const f=clamp((lt-.4)/1.8,0,1),p=lt-2.2;let x,y;
 if(p<0){x=118+f*167+Math.sin(lt*7)*8*f;y=130-Math.sin(f*Math.PI)*50+f*4+Math.sin(lt*11)*5*f}else{x=285-p*70+Math.sin(lt*7)*10;y=134-p*38+Math.sin(lt*11)*6}
 big(x,y,Math.sin(lt*9)*(lt>.4?.8:.1));tape(x+6,y,4);tape(x-20,y,3);
 if(lt>.4){g.globalAlpha=.5;P(x-20+Math.sin(t*40)*2,y-7,40,1,'#e8e0d8');g.globalAlpha=1}
 if(p>0){P(286,140,6,2,'#f0b8a0');P(287,139,4,1,'#f0b8a0');
  for(let i=0;i<7;i++){const fx=289+(hash(i)-.5)*24*Math.min(p,1.4)+Math.sin(p*3+i)*3,fy=137-16*Math.min(p,1)+Math.max(0,p-1)*9+hash(i+2)*4;if(fy<150)P(fx,fy,2,1,i%2?'#e08a3a':'#b0602a')}
  if(p>.1&&p<1.6)TX('!',214,94,'#f3e6d0','left',12)}
 bigAv(206,172,a,t);if(p>1.8)TX('...',206,96,'#f3e6d0','center',12)}
function paperPlane(x,y,a){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.scale(2,2);P(-5,0,10,1,'#f4f0e8');P(-5,1,7,1,'#d8d0c0');px(5,0,'#fff');P(-5,-1,4,1,'#f4f0e8');g.restore()}
function deckScene(t){g.drawImage(grad(['#2a1a30','#5a2f3a','#a0503a','#e08a4a','#f0b070'],150),0,0);elysium(262,44,t,.7);
 g.drawImage(hills('#5a3a30','#4a2f28',1.3,80),0,90);P(0,150,W,30,'#4a3020');P(0,150,W,3,'#b0703a');
 P(96,118,224,4,'#7a5030');P(96,118,224,1,'#9a6a40');for(let i=0;i<8;i++){P(100+i*30,122,3,28,'#5a3a22');L(100+i*30,122,114+i*30,150,'#5a3a22')}}
function bigGlider(x,y,a,t,cat){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.imageSmoothingEnabled=false;g.drawImage(gliderSprite([1,0,0,0,0],false,t),-61,-35);g.restore();
 if(cat){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);sleepCat(-22,-6,t);g.restore()}}
function sceneGliderStory(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av,sk=SKIN[a.skin]||SKIN[0];
 if(l==0){g.drawImage(grad(['#1a1430','#3a2a4a','#7a4a4a','#c8784a','#e8a060'],180),0,0);stars(30,t,60);elysium(160,78,t,1.5);
  g.drawImage(hills('#3a2228','#2a1a20',4,60),0,130);
  const th=clamp((lt-.3)/.3,0,1);P(20,180-th*26,10,26,sk);P(18,180-th*26-6,14,8,sk);P(19,180-th*26-7,12,2,'#1b1208');
  if(lt>.6){const f=clamp((lt-.6)/2,0,1.2),x=34+f*300,y=150-f*130-Math.sin(f*Math.PI)*30;paperPlane(x,y,-.5+f*.2)}return}
 deckScene(t);
 if(l==1){const f=clamp(lt/2.2,0,1),e=1-(1-f)*(1-f),gx=-70+e*230;bigGlider(gx,111,0,t,true);
  if(lt<2.4)avatar(gx-62,118,a,t,{walk:gx/7});else avatar(98,118,a,t);
  const pf=clamp((lt+.2)/1.4,0,1);if(pf<1)paperPlane(80+pf*260,70-pf*90,-.4);
  if(lt>2.4)TX('!',104,92,'#f3e6d0','left',8);return}
 // l==2: Windstoss
 const gust=lt>1;for(let i=0;i<10;i++){if(!gust&&i>2)continue;const s=gust?1:.3,x=((t*240*s+i*61)%(W+80))-40,y=40+hash(i)*100;g.globalAlpha=gust?.5:.2;P(x,y,18+hash(i+3)*20,1,'#fff8e8');g.globalAlpha=1}
 const f=clamp((lt-1.2)/1.6,0,1.3),gx=160+f*f*240,gy=111-f*110-Math.sin(f*7)*6,ga=-f*.9+Math.sin(f*9)*.3;bigGlider(gx,gy,ga,t,true);
 const ax=Math.min(132,110+lt*16);avatar(ax,118,a,t,ax<132?{walk:ax/7}:undefined);
 if(lt>1.1&&lt<2.6){L(ax+4,102,ax+12+Math.sin(t*20)*2,90,sk);L(ax+5,102,ax+13+Math.sin(t*20)*2,90,sk)}
 if(gust)for(let i=0;i<3;i++){const p=((lt*1.3+i*.3)%1);P(ax-6+p*80,108-p*40+Math.sin(p*9)*4,2,2,'#c8a060')}
 if(lt>2.8)TX('...',ax+2,90,'#f3e6d0','center',8)}
function sceneHeli(t){g.drawImage(grad(['#3a4a7a','#7a6a8a','#c88a6a','#f0b070'],150),0,0);elysium(236,72,t,1.4);g.drawImage(hills('#6b4630','#5a3a28',3,60),0,100);
 for(let i=0;i<10;i++){const w=260-i*18;P(160-w/2,150-i*2,w,2,i%2?'#7a5030':'#6b4630')}P(0,150,W,30,'#4a3020');
 const sp=Math.min(1,(sceneT)/4);{g.save();g.imageSmoothingEnabled=false;g.drawImage(gliderSprite([1,0,0,0,0],false,t),142,97);g.restore()}avatar(100,150,S.av,t);
 g.globalAlpha=.4*sp;for(let i=0;i<14;i++){const a=i/14*TAU+t;P(170+Math.cos(a)*(30+(t*20%20)),140+Math.sin(a)*3,2,1,'#e8c8a0')}g.globalAlpha=1}
function shiba(x,y,s=1){g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);const o='#3a2010',f='#e0a050',d='#c07830',w='#f8ecd8';
 // Koerper sitzend
 D(0,16,11,o);D(0,16,10,f);D(0,19,6,w);P(-9,22,6,5,f);P(4,22,6,5,f);P(-9,26,6,1,o);P(4,26,6,1,o);D(11,20,3,f);D(12,17,2.5,w);
 // Kopf
 D(0,0,11,o);D(0,0,10,f);
 // Ohren
 for(let i=0;i<7;i++){P(-10+i*.5,-14+i*1.4,Math.max(1,7-i),1,o);P(4+i*.5,-14+i*1.4,Math.max(1,7-i),1,o)}
 for(let i=1;i<6;i++){P(-9+i*.5,-13+i*1.4,Math.max(1,5-i),1,f);P(5+i*.5,-13+i*1.4,Math.max(1,5-i),1,f)}P(-7,-10,2,3,w);P(6,-10,2,3,w);
 // Wangen und Schnauze
 D(-5,4,4,w);D(5,4,4,w);D(0,5,4.5,w);P(-2,2,4,3,o);px(-1,2,'#6a5040');P(-3,7,6,1,o);px(-4,6,o);px(3,6,o);
 // Seitenblick
 P(-6,-3,4,3,'#fff');P(2,-3,4,3,'#fff');P(-3,-3,1,3,o);P(5,-3,1,3,o);P(-6,-4,3,1,d);P(2,-5,3,1,d);
 g.restore()}
function moonFlyer(x,y,t){g.save();g.translate(Math.round(x),Math.round(y));const w=150,h=96;
 P(-w/2+3,-h/2+3,w,h,'rgba(0,0,0,.35)');P(-w/2,-h/2,w,h,'#f4ecd8');P(-w/2,-h/2,w,2,'#fffaf0');P(-w/2,h/2-3,w,3,'#d8ccb0');px(-w/2+6,-h/2+5,'#c8703a');px(w/2-7,-h/2+5,'#c8703a');
 P(-w/2+8,-h/2+20,w-16,h-30,'#1a1a3a');for(let i=0;i<20;i++)px(-w/2+10+hash(i)*(w-20),-h/2+22+hash(i+40)*(h-34),hash(i+Math.floor(t*3))>.8?'#fff':'#8a86a8');
 D(w/2-30,-h/2+38,12,'#e8e4d4');D(w/2-34,-h/2+35,3,'#d0ccbc');D(w/2-25,-h/2+42,2,'#d0ccbc');
 const ry=Math.sin(t*3)*1.5;g.save();g.translate(w/2-56,-h/2+52+ry);g.rotate(-.5);rocket(0,-12,t,true);g.restore();
 shiba(-w/2+34,h/2-34,1);
 TX('TO THE MOON',0,-h/2+6,'#c8703a','center',8);
 TX('wow',-w/2+52,-h/2+28,'#ff6ab0','left',8);
 g.restore()}
function ruinTower(x,base,w,h,i,t){const tw=['#e8dcc0','#c8b898','#a89878','#6a5a48'];P(x,base-h,w,h,tw[i%2]);P(x+w-2,base-h,2,h,tw[2]);
 for(let y=base-h+5;y<base-4;y+=6)for(let k=2;k<w-3;k+=5)P(x+k,y,3,4,hash(i*31+y+k)>.75?'#3a3048':'#5a4a40');
 if(i%3==0){P(x+1,base-h-4,w-2,4,'#c8703a');P(x+w/2-1,base-h-10,2,6,'#d8a845')}else if(i%3==1){for(let k=0;k<w;k+=3)P(x+k,base-h-hash(i+k)*5,3,hash(i+k)*5+1,tw[1])}
 for(let k=0;k<4;k++){const vx=x+hash(i*5+k)*w,vl=10+hash(i+k*3)*h*.6;for(let y=0;y<vl;y+=2)px(vx+Math.sin((y+t*8+k)*.3)*1.2,base-h+y,k%2?'#4f8a3c':'#3f7a3a');D(vx,base-h+vl,2,'#4f8a3c')}
 for(let k=0;k<3;k++)D(x+hash(i*7+k)*w,base-h-2,3+hash(k+i)*3,k%2?'#4f8a3c':'#3f7a3a')}
function sceneElysiumStory(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av;
 if(l==0){g.drawImage(grad(['#2a3a6a','#6a7ab0','#c8b0c0','#f0d0a0'],180),0,0);D(270,40,10,'#f4f0e0');g.globalAlpha=.2;D(270,40,15,'#f4f0e0');g.globalAlpha=1;
  const px_=-lt*4;g.save();g.translate(Math.round(px_),0);
  for(let i=0;i<8;i++){const x=-6+i*44+hash(i)*12,h=26+hash(i+2)*44+(i==4?26:0),w=20+hash(i+5)*12;ruinTower(x,148,w,h,i,t)}
  // eingestuerzte Kuppel
  for(let y=-14;y<=0;y++){const w=Math.round(Math.sqrt(196-y*y));for(let x=-w;x<=w;x++)if(!(x>2&&x<9&&y<-4))px(200+x,148+y,Math.abs(x)==w||y==-14||x%5==0?'#d8a845':'#5a7a70')}
  g.restore();
  P(0,148,W,32,'#7a7260');for(let x=0;x<W;x+=6)P(x+(hash(x)*4|0),148,4,2+hash(x+1)*3,'#4f8a3c');for(let x=0;x<W;x+=26)P(x+hash(x)*10,156+hash(x+3)*16,8,2,'#6a6250');
  avatar(160,152,a,t);
  for(let i=0;i<5;i++){const p=(t*.12+i/5)%1,bx=W-p*W*1.3,by=30+i*12+Math.sin(t*3+i)*3,f=(t*6+i|0)%2;L(bx-3,by-(f?2:0),bx,by,'#2a2a3a');L(bx,by,bx+3,by-(f?2:0),'#2a2a3a')}
  for(let i=0;i<6;i++){const p=(t*.2+i/6)%1;P(W-p*W*1.2,60+i*14+Math.sin(t*2+i)*6,2,1,i%2?'#4f8a3c':'#c8a050')}
  if(lt>2.2){const f=clamp((lt-2.2)/1.6,0,1);const fx=W-f*(W-168),fy=150-Math.abs(Math.sin(f*9))*8*(1-f);P(fx,fy-3,6,4,'#f4ecd8');px(fx+1,fy-2,'#c8703a')}
  return}
 if(l==1){g.drawImage(grad(['#6a7ab0','#c8b0c0','#f0d0a0'],180),0,0);
  P(0,120,W,60,'#8a8270');for(let y=120;y<180;y+=10)for(let x=(y/10%2)*12;x<W;x+=24)P(x,y,22,9,'#9a9280');for(let x=0;x<W;x+=8)P(x+(hash(x)*5|0),118,3,4+hash(x+2)*6,'#4f8a3c');
  const f=clamp((lt-.5)/1.6,0,1),e=1-(1-f)*(1-f),fy=150-e*62,sc=.35+e*.65;
  g.save();g.translate(160,fy);g.scale(sc,sc*(.3+.7*e));moonFlyer(0,0,t);g.restore();
  const sk=SKIN[a.skin]||SKIN[0],hx=160+74*sc,hy=fy+10*sc;L(W,hy+60,hx+14,hy+4,CLOTH[a.tc]);for(let k=0;k<14;k++)L(W,hy+60+k,hx+14+k*.4,hy+4+k,CLOTH[a.tc]);P(hx-6,hy-8,20,16,sk);P(hx-6,hy-8,4,16,shade(sk));P(hx-10,hy-10,6,4,sk);
  return}
 // l==2: Figur hält den Flyer hoch, Mond im Hintergrund
 g.drawImage(grad(['#0a0b2a','#2a2a5a','#6a5a8a'],180),0,0);stars(60,t,120);const mr=Math.min(1,lt/1.2);D(240,60,26+mr*4,'#e8e4d4');D(232,52,5,'#d0ccbc');D(250,70,4,'#d0ccbc');g.globalAlpha=.15;D(240,60,40,'#f4f0e0');g.globalAlpha=1;
 for(let i=0;i<5;i++){const x=10+i*70,h=40+hash(i)*40;P(x,150-h,26,h,'#2a2438');for(let k=0;k<3;k++)D(x+hash(i*7+k)*26,150-h,3,'#1a2a22')}
 P(0,150,W,30,'#1a1622');
 g.save();g.translate(110,182);g.scale(2,2);avatarBack(0,0,a,t);g.restore();
 const sk=SKIN[a.skin]||SKIN[0],up=Math.min(1,lt/.8),fcy=112-up*22;for(let k=0;k<4;k++)L(122+k,150,134+k,fcy+16,sk);g.save();g.translate(150,fcy);g.scale(.42,.42);moonFlyer(0,0,t);g.restore();
 if(lt>1.6){g.globalAlpha=.5;for(let i=0;i<6;i++){const q=i/6*TAU+t;L(240+Math.cos(q)*38,60+Math.sin(q)*38,240+Math.cos(q)*46,60+Math.sin(q)*46,'#fff3b0')}g.globalAlpha=1}}
function sceneElysium(t){g.drawImage(grad(['#2a3a6a','#6a7ab0','#c8b0c0','#f0d0a0'],180),0,0);
 for(let i=0;i<6;i++){const x=20+i*52,h=60+hash(i)*60;P(x,150-h,30,h,'#b8b0c8');P(x,150-h,30,3,'#d8d0e8');for(let y=150-h+6;y<146;y+=8)for(let k=4;k<28;k+=8)P(x+k,y,4,4,hash(i*31+y+k)>.85?'#ffe9a8':'#5a5470');
  for(let k=0;k<6;k++)D(x+hash(i*7+k)*30,150-h+hash(i*3+k)*h,3+hash(k+i)*3,k%2?'#4f8a3c':'#3f7a3a')}
 P(0,150,W,30,'#8a8270');for(let x=0;x<W;x+=12)P(x+(hash(x)*6|0),150,6,2,'#4f8a3c');
 const on=hash(Math.floor(t*8))>.3;P(118,60,84,14,'#2a2438');TX('ELYSIUM',160,63,on?'#ff6ab0':'#5a2a40','center');
 P(220,108,90,42,'#4a4458');P(226,114,78,36,'#1a1624');g.globalAlpha=.18+.06*Math.sin(t*2);for(let i=0;i<36;i++)P(265-i*.6,114+i,i*1.2,1,'#fff3b0');g.globalAlpha=1;rocket(265,118,t,false);TX('Hangar 7',265,98,'#f3e6d0','center');
 for(let i=0;i<6;i++){const p=(t*.15+i/6)%1;P(W-p*W*1.2,40+i*18+Math.sin(t*2+i)*6,2,1,i%2?'#4f8a3c':'#c8a050')}
 P(70,138,14,10,'#e8e0c8');P(71,139,12,1,'#7a3a2a');avatar(100,150,S.av,t)}
function statue(x,y,s,a,t){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.scale(s,s);const c='#5fa890',d='#3f7a68',l='#8fd0b8',o='#24483e';
 // Arm mit Fackel
 P(9,-34,6,30,o);P(10,-34,4,30,c);P(10,-34,1,30,l);P(7,-40,10,7,o);P(8,-39,8,5,c);P(9,-46,6,7,o);P(10,-45,4,5,c);
 const fl=Math.sin(t*9)>0;P(10,-52+(fl?0:1),4,6,'#e8b84a');P(11,-55,2,3,'#ffe39a');
 // Kopf
 D(0,0,10,o);D(0,0,9,c);P(-6,-2,3,1,d);P(3,-2,3,1,d);P(-1,-1,2,5,d);P(-3,5,6,1,d);D(-3,2,1.5,l);
 // Krone mit Zacken
 P(-10,-10,20,4,o);P(-9,-9,18,2,c);for(let i=0;i<7;i++){const q=Math.PI*(1.1+i*.13);L(Math.cos(q)*9,-8+Math.sin(q)*3,Math.cos(q)*19,-8+Math.sin(q)*12,o);L(Math.cos(q)*9+1,-8+Math.sin(q)*3,Math.cos(q)*18+1,-8+Math.sin(q)*11,c)}
 // Schultern / Gewand
 P(-16,10,32,14,o);P(-15,11,30,13,c);for(let k=-12;k<14;k+=4)P(k,12,1,12,d);P(-16,10,32,1,l);
 g.restore()}
function moonGround(y,off){P(0,y,W,H-y,'#a8a8b4');for(let i=0;i<14;i++){const x=((hash(i)*W*1.5-off)%(W*1.5)+W*1.5)%(W*1.5)-40,w=10+hash(i+3)*24;P(x,y+6+hash(i*2)*(H-y-10),w,3,'#8a8a96');P(x+2,y+5+hash(i*2)*(H-y-10),w-4,1,'#c8c8d0')}P(0,y,W,2,'#c8c8d4')}
function banana(x,y,t){const b=Math.floor(t*6)%4,sw=[0,1,0,-1][b],hop=b%2?-2:0,o='#3a2a08',c='#f2d24a',d='#c8a020',l='#fff3a0';
 g.save();g.translate(x,y+hop);
 // Beine
 const lg=b%2;P(-4,10,2,6+lg,o);P(2,10,2,7-lg,o);P(-5,15+lg,3,2,o);P(2,16-lg,3,2,o);
 // Arme winken
 const ar=b<2?-1:1;L(-5,0,-10,-5*ar-2,o);L(5,0,10,5*ar-2,o);P(-11,-5*ar-3,2,2,o);P(9,5*ar-3,2,2,o);
 // Koerper (gebogen)
 for(let i=-11;i<=11;i++){const cx=Math.round(Math.cos(i/14)*3-2-sw*i/5),w=Math.round(4*Math.sqrt(1-(i/12)*(i/12)))+1;P(cx-w-1,i,w*2+2,1,o);P(cx-w,i,w*2,1,c);P(cx-w,i,1,1,d);if(i<4)P(cx+w-2,i,1,1,l)}
 P(-1+sw*2,-14,2,3,'#6a4a10');P(-2,13,3,1,'#5a3a10');
 // Gesicht
 P(-3,-4,1,2,o);P(1,-4,1,2,o);P(-3,0,5,1,o);P(-3,-1,1,1,o);P(1,-1,1,1,o);
 g.restore();
 {const ny=y-16-(t*8%8),nx=x+14+(b<2?0:2);P(nx,ny,1,6,'#f3e6d0');P(nx-2,ny+5,3,2,'#f3e6d0');P(nx+1,ny,2,1,'#f3e6d0');P(nx+2,ny+1,1,1,'#f3e6d0')}}
function sceneMoonEnd(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av,sk=SKIN[a.skin]||SKIN[0];
 if(l<3){P(0,0,W,H,'#05061a');stars(90,t,140);D(268,40,14,'#6b4630');D(263,36,4,'#5a3a28');g.globalAlpha=.3;O(268,40,16,'#c8946a');g.globalAlpha=1}
 if(l==0){moonGround(140,0);const f=clamp(lt/2.2,0,1),ry=20+f*94;rocket(120,ry,t,f<1);
  if(f>.8){g.globalAlpha=.6*(1-clamp((lt-2.2)/1,0,1));for(let i=0;i<10;i++){const q=hash(i)-.5;D(124+q*60*(1+lt-1.7),138-hash(i+3)*6,3+hash(i)*3,'#d8d8e0')}g.globalAlpha=1}
  if(lt>2.6){const w=clamp((lt-2.6)*20,0,24);avatar(128+w,140,a,t,w<24?{walk:w/7}:undefined)}return}
 if(l==1){const pan=lt*22;moonGround(140,pan);rocket(110-pan,114,t,false);
  avatar(150+Math.min(lt,2.2)*10-Math.min(pan,40)*.2,140,a,t,lt<2.2?{walk:lt*1.6}:undefined);
  statue(340-pan,150,1,-.35,t);moonGround(146,pan);P(0,146,W,1,'#c8c8d4');
  if(lt>2.4)TX('!',170,104,'#f3e6d0','left',8);return}
 if(l==2){moonGround(128,0);statue(92,170,2.2,-.3,t);P(0,150,W,30,'#a8a8b4');P(0,150,W,2,'#c8c8d4');for(let i=0;i<6;i++)P(hash(i)*W,156+hash(i+1)*18,14,2,'#8a8a96');
  const kn=clamp((lt-.4)/.4,0,1),bx=228,by=150+kn*14;g.save();g.translate(bx,by);g.scale(2,2);avatar(0,0,a,t);g.restore();P(bx-30,150,60,30,'#a8a8b4');P(bx-30,150,60,2,'#c8c8d4');
  if(kn>=1){const hit=Math.abs(Math.sin(lt*5)),fy=150-hit*14;for(const s_ of[-1,1]){L(bx+s_*8,by-34,bx+s_*12,fy-3,CLOTH[a.tc]);L(bx+s_*9,by-34,bx+s_*13,fy-3,CLOTH[a.tc]);P(bx+s_*12-2,fy-4,5,5,sk)}if(hit<.15){g.globalAlpha=.6;D(bx-12,151,4,'#d8d8e0');D(bx+12,151,4,'#d8d8e0');g.globalAlpha=1}}
  if(lt>1.2){for(let i=0;i<3;i++){const p=((lt*.8+i/3)%1);TX('!',bx+(i-1)*14,by-80-p*10,'#f3e6d0','center',8)}}return}
 // Abspann
 P(0,0,W,H,'#05061a');stars(60,t,180);
 const C=['AI-ddys elysium','','Hauptrolle',a.name||'Funke','','Idee & Story','AI-ddy','','Pixel & Code','Claude','','Ruinen-Grafiken','CraftPix.net (OGA-BY 3.0)','','Schrott-Grafiken','ansimuz (CC0)','','Schrottautos','PixelShack (CC-BY 4.0)','','Mehr Pixel','Spring Spring, Reactorcore,','keith karnage, GrumpyDiamond','','Schlafende Katze','die Katze','','Shiba','sehr Hund, much wow','','Freiheitsstatue','war schon da','','Danke fürs Spielen!'];
 // So schnell scrollen, dass die letzte Zeile vor Szenenende in der Bildmitte ankommt
 const sc=lt*Math.max(16,(C.length*14+100)/21.5);for(let i=0;i<C.length;i++){const y=H+10+i*14-sc;if(y<-10||y>H+10)continue;const head=i==0||C[i+1]===undefined||['Hauptrolle','Idee & Story','Pixel & Code','Schlafende Katze','Shiba','Freiheitsstatue'].includes(C[i]);TX(C[i],W/2,y,i==0||i==C.length-1?'#f2c14e':head?'#c8a050':'#f3e6d0','center',i==0?16:8)}
 sleepCat(40,170,t);g.save();g.translate(286,152);g.scale(.8,.8);shiba(0,0,1);g.restore();banana(26,44,t)}
function sceneMoon(t){P(0,0,W,H,'#05061a');stars(90,t,140);D(250,66,16,'#6b4630');D(245,62,5,'#5a3a28');g.globalAlpha=.3;O(250,66,18,'#c8946a');g.globalAlpha=1;
 P(0,140,W,40,'#a8a8b4');for(let i=0;i<9;i++){const x=hash(i)*W,w=10+hash(i+3)*20;P(x,146+hash(i*2)*24,w,3,'#8a8a96');P(x+2,145+hash(i*2)*24,w-4,1,'#c8c8d0')}
 rocket(110,114,t,false);P(104,138,3,3,'#5a5f70');P(114,138,3,3,'#5a5f70');
 const a=Object.assign({},S.av,{hair:6});avatar(150,140,a,t);
 L(178,140,178,112,'#cfd3da');const w=Math.round(Math.sin(t*2));P(179,112+w,22,12,'#e57a33');P(183,115+w,6,6,'#f2c14e');
 if((t*1.5|0)%3==0)px(40,120,'#ff6ab0');}
function canS(x,y){x=Math.round(x);y=Math.round(y);P(x-2,y-3,5,7,'#c8ccd4');P(x-2,y-1,5,3,'#e04848');P(x-2,y-3,5,1,'#8a8f98');px(x-1,y,'#fff')}
function avatarBack(x,y,a,t){const sk=SKIN[a.skin]||SKIN[0],hc=HAIRC[a.hc]||HAIRC[0],tc=CLOTH[a.tc],lc=CLOTH[a.lc];
 P(x-3,y-8,3,8,lc);P(x+1,y-8,3,8,lc);P(x-3,y-1,3,1,'#1b1208');P(x+1,y-1,3,1,'#1b1208');
 P(x-4,y-17,8,9,a.top==1?tc:tc);if(a.top==1){P(x-4,y-17,8,3,'#e8e8ef');P(x-3,y-17,1,3,tc);P(x+2,y-17,1,3,tc)}
 P(x-5,y-16,1,6,a.top==2?sk:tc);P(x+4,y-16,1,6,a.top==4?'#c87a3a':a.top==2?sk:tc);
 if(a.acc==2)P(x-3,y-16,6,7,CLOTH[a.ac]);
 P(x-3,y-24,7,7,sk);P(x-4,y-22,1,3,sk);P(x+4,y-22,1,3,sk);
 if(a.hair==6)P(x-4,y-26,9,9,'#5a5f70');else if(a.hair==3)px(x,y-23,'#fff');else if(a.hair==4){P(x-1,y-28,3,4,hc);P(x-3,y-24,7,2,hc)}else{P(x-3,y-25,7,6,hc);if(a.hair==1||a.hair==5)P(x-3,y-19,7,3,hc)}
 if(a.acc==1)P(x-4,y-18,8,2,CLOTH[a.ac]);if(a.acc==3){L(x,y-25,x+1,y-30,'#8a8f98');px(x+1,y-31,'#ff5a5a')}}
function fist(a,t,lt){const sk=SKIN[a.skin]||SKIN[0],tc=CLOTH[a.tc],sd=shade(sk),ol='#1b1208';
 P(-7,0,14,14,ol);P(-6,0,12,14,a.top==2?sk:tc);P(-6,0,12,2,shade(tc));
 P(-5,-4,10,5,ol);P(-4,-4,8,5,sk);
 P(-7,-16,14,13,ol);P(-6,-15,12,11,sk);P(-6,-15,12,2,'#ffe0c8');
 for(const x of[-3,0,3])P(x,-15,1,6,sd);P(-6,-9,12,1,sd);
 P(-9,-11,4,7,ol);P(-8,-10,3,5,sk);P(-8,-10,3,1,'#ffe0c8');
 if(a.top==4){P(-6,0,12,14,'#c87a3a');px(-3,5,'#ffd27a');px(3,9,'#7a4a22')}}
function sceneIntro(t){const l=ST?ST.l:0,lt=ST?ST.lt:0,a=S.av;
 if(l<=1){sceneDusk(t);
  let sx=0,sy=0;const hit=1.9;if(l==0&&lt>hit&&lt<hit+.25){sx=rnd(-2,2);sy=rnd(-2,2)}g.save();g.translate(Math.round(sx),Math.round(sy));
  for(let i=0;i<6;i++)P(170+i*6,147-(i%3)*2,5,3,'#8a8f98');O(196,145,4,'#2a2a38');
  avatar(150,150,a,t);
  if(l==0&&lt>.6&&lt<hit){const f=(lt-.6)/(hit-.6),x=200-f*49,y=-20+f*f*(150-26+20);canS(x,y);if(f>.5)px(x+3,y-5,'#fff')}
  if(l==0&&lt>=hit||l==1){const k=l==0?lt-hit:9;if(k<.7)TX('BONK!',150,96-k*10,'#f2c14e','center',k<.2?16:12);
   const cx=l==0?150+Math.min(k,.8)*40:182,cy=l==0?124+Math.sin(Math.min(k,.8)*4)*-18*(1-Math.min(k,.8))+Math.min(k,.8)*22:146;canS(cx,cy);
   for(let i=0;i<3;i++){const q=t*5+i*TAU/3;px(151+Math.cos(q)*6,123+Math.sin(q)*2,'#f2c14e')}}
  if(l==1){P(146,124,3,2,SKIN[a.skin]||SKIN[0]);TX('?!',160,104,'#f3e6d0','left',8)}
  g.restore();return}
 if(l<=3){g.drawImage(grad(['#1a1430','#3a2a4a','#7a4a4a','#c8784a','#e8a060'],180),0,0);stars(30,t,60);
  const rise=l==3?1:Math.min(1,lt/1.5),ey=84-rise*12;elysium(160,ey,t,1.4);
  if(l==3)for(let i=0;i<6;i++){const p=(t*.4+i/6)%1;P(130+hash(i)*60+Math.sin(p*6+i)*4,ey+22+p*120,2,2,i%2?'#8a8f98':'#c87a3a')}
  g.drawImage(hills('#3a2228','#2a1a20',4,60),0,124);P(0,170,W,10,'#1a1014');
  g.save();g.translate(160,180);g.scale(2,2);avatarBack(0,0,a,t);g.restore();return}
 P(0,0,W,H,'#0a0b1c');stars(80,t,180);D(214,74,66,'#e8e4d4');D(190,52,12,'#d0ccbc');D(240,96,16,'#d0ccbc');D(226,38,7,'#d0ccbc');D(180,104,8,'#d0ccbc');
 g.globalAlpha=.9;elysium(214,96,t,1.6);g.globalAlpha=1;
 const q4=l==4?lt:lt+3,up=Math.max(0,1-q4/.8),sh=q4>.8?Math.round(Math.sin(t*40)):0;
 g.save();g.translate(96+sh,150+up*90);g.scale(5,5);fist(a,t,q4);g.restore();
 if(q4>.9){g.globalAlpha=.5;for(let i=0;i<5;i++){const q=i/5*Math.PI+.2;L(96+Math.cos(q)*48,80-Math.sin(q)*44,96+Math.cos(q)*58,80-Math.sin(q)*54,'#fff3b0')}g.globalAlpha=1}}
const SCENEDRAW=[sceneIntro,sceneWorkshopIntro,sceneDrone,sceneGliderStory,sceneElysiumStory,sceneMoonEnd];
let catWob=-9,catTaps=[];
function sleepCat(x,y,t){const wt=T-catWob,aw=wt<1.2,am=aw?.22*Math.exp(-wt*3):0,ws=Math.sin(wt*22)*am;
 g.save();g.translate(x,y);g.scale(1+ws,1-ws);g.translate(-x,-y);
 const br=Math.sin(t*2.2)>0?1:0,o='#2a1608',c='#e08a3a',d='#b0602a',l='#f4c080';
 P(x-15,y,30,1,'rgba(0,0,0,.35)');
 for(let i=-13;i<=13;i++){const h=Math.round((9+br)*Math.sqrt(1-(i/14)*(i/14)));P(x+i,y-h,1,h,o)}
 for(let i=-12;i<=12;i++){const h=Math.round((8+br)*Math.sqrt(1-(i/13.2)*(i/13.2)));P(x+i,y-h,1,h,c);if(i%3==0&&i<8)P(x+i,y-h,1,3,d);if(Math.abs(i)<9)P(x+i,y-2,1,1,l)}
 P(x-14,y-3,5,3,o);P(x-13,y-3,14,1,d);P(x-14,y-2,17,2,c);
 const hy=y-6-br;P(x+7,hy-1,9,7,o);P(x+8,hy,7,6,c);P(x+7,hy-3,3,2,o);P(x+13,hy-3,3,2,o);px(x+8,hy-2,d);px(x+14,hy-2,d);P(x+8,hy+4,7,2,l);
 if(aw){P(x+9,hy+1,1,2,o);P(x+12,hy+1,1,2,o);px(x+9,hy+1,'#9fe0a0');px(x+12,hy+1,'#9fe0a0')}else{P(x+8,hy+2,2,1,o);P(x+12,hy+2,2,1,o)}
 px(x+11,hy+3,'#e07a8a');
 g.restore();
 if(aw){TX('?',x+18,hy-12,'#f3e6d0','left',8)}else for(let i=0;i<3;i++){const p=((t*.45+i/3)%1);g.globalAlpha=p<.15?p/.15:1-(p-.15)/.85;{const zx=Math.round(x+15+p*6+Math.sin(p*6)*2),zy=Math.round(hy-8-p*16),k=p>.5?5:4;P(zx,zy,k,1,'#f3e6d0');for(let j=1;j<k-1;j++)px(zx+k-1-j,zy+j,'#f3e6d0');P(zx,zy+k-1,k,1,'#f3e6d0')}}g.globalAlpha=1}
function farPad(t){const m='#5f4038',md='#523530',st='#24161a',rim='#f0a868',rx=134,top=94;
 // Muellberg
 for(let i=-30;i<=30;i++){const h=Math.round(22*(1-Math.pow(Math.abs(i)/30,1.6))+hash(i*3.1)*3);P(rx+i,top+22-h+6,1,h+20,m)}
 for(let i=0;i<9;i++){const x=rx-24+hash(i+40)*48,y=top+10+hash(i+50)*14;P(x,y,2+hash(i)*4|0,1,md)}P(rx-8,top+4,16,2,md);
 // Silhouette: Startturm (2px Streben)
 P(rx-14,top-24,2,28,st);P(rx-8,top-24,2,28,st);for(let y=top-21;y<top+2;y+=6)L(rx-13,y,rx-8,y+5,st);P(rx-15,top-26,9,2,st);P(rx-8,top-14,6,2,st);P(rx-8,top-6,6,2,st);P(rx-16,top+2,26,3,st);
 // Rakete als Silhouette
 const ry=top-25;P(rx-1,ry,2,3,st);P(rx-2,ry+3,4,3,st);P(rx-3,ry+6,6,15,st);P(rx-4,ry+16,8,4,st);P(rx-5,ry+18,10,3,st);px(rx-1,ry-1,st);
 // seitliche Startschraege
 for(let d=0;d<3;d++)L(rx+10,top+4-d,rx+32,top-18-d,st);for(let k=0;k<4;k++){const x=rx+13+k*6;P(x,top+1-k*6,2,6+k*6,st)}P(rx+30,top-21,5,3,st);
 // Streiflicht von rechts (Sonne)
 P(rx-7,top-23,1,26,rim);P(rx+3,ry+7,1,11,rim);px(rx+2,ry+4,rim);px(rx+1,ry+2,rim);for(let d=0;d<22;d+=2)px(rx+11+d,top+2-d-1,rim);
 // Bullauge glimmt, Blinklicht, Dampf
 px(rx,ry+10,'#ffd27a');px(rx-1,ry+10,'#c89a50');if((t*1.5|0)%2){px(rx,top-27,'#ff5a3a');g.globalAlpha=.35;D(rx,top-27,2.5,'#ff5a3a');g.globalAlpha=1}
 if((t*2|0)%3==0){g.globalAlpha=.3;D(rx-4+(t*6%5),top+1,2,'#d8c8c0');g.globalAlpha=1}
 // leichter Dunst (nur vor dem Berg)
 for(let i=0;i<3;i++){g.globalAlpha=.1+i*.03;const ox=(t*3+i*40)%60;P(rx-60+ox-i*10,top+10+i*4,90,3,'#d8a890');g.globalAlpha=1}}
function sceneHub(t){g.drawImage(grad(['#4a3046','#8a4a40','#c8703f','#eaa25a'],150),0,0);elysium(94,40,t);
 g.drawImage(hills('#6b4a3a','#5a3a30',2,70),0,82);if(uv('ely'))farPad(t);g.drawImage(hills('#7a5236','#694430',6,46),0,114);g.drawImage(hubStatic(),0,0);if(!((t*1.2|0)%5))P(8,113,14,11,'#c8a05a');P(14,113,1,11,'#5a4030');P(8,118,14,1,'#5a4030');g.globalAlpha=.15;D(15,130,10,'#ffd27a');g.globalAlpha=1;hubRadio(t);
 P(60,76,6,10,'#4a3a34');P(59,75,8,2,'#2a1f19');for(let i=0;i<5;i++){const q=(t*.35+i/5)%1;g.globalAlpha=.45*(1-q);D(63+q*14+Math.sin(q*6+i)*3,72-q*36,2+q*5,'#c8b8a8')}g.globalAlpha=1;
 bikeFrame({x:50,y:147},{x:70,y:147},0);
 if(uv('drohne'))drone(40,74+Math.sin(t*3)*2,0,t);
 else{// Kaputte Drohne liegt in der Ecke, raucht und funkt
  const dx=108,dy=150;g.save();g.translate(dx,dy);g.rotate(.35);drone(0,-3,0,0);g.restore();L(dx+4,dy-6,dx+10,dy-12,'#2a2a38');P(dx+9,dy-13,4,1,'#b8862e');
  for(let i=0;i<6;i++){const q=(t*.5+i/6)%1;g.globalAlpha=.5*(1-q);D(dx+2+q*8+Math.sin(q*7+i)*3,dy-6-q*34,1.5+q*4,'#5a5050');}g.globalAlpha=1;
  if(Math.sin(t*7)+Math.sin(t*13.3)>1.1)for(let i=0;i<5;i++){const a=hash(i+Math.floor(t*12))*TAU,r_=2+hash(i*3+Math.floor(t*12))*7;px(dx-3+Math.cos(a)*r_,dy-4+Math.sin(a)*r_*.6,i%2?'#fff3b0':'#9ff')}}
 const hp=['h1','h2','h3','h4','h5'].map(uv);const done=hp.every(Boolean);
 if(hp.some(Boolean)){const gx=93,gy=120;for(const sx of[154,172]){P(sx-4,gy+17,9,2,'#5a3a22');L(sx-3,gy+19,sx-6,152,'#5a3a22');L(sx+3,gy+19,sx+6,152,'#5a3a22')}g.drawImage(gliderSprite(hp.map(Boolean),false,t),84,gy-34)}else{P(140,146,56,6,'#3a2a22');P(148,140,10,6,'#8a8f98');P(162,142,16,4,'#5a5f70')}

 sleepCat(17,152,t);
 hubAv(t);
}
// Hub: kleine Idle-Schleife (schauen, zu Elysium umdrehen, strecken, winken)
function hubAv(t){const c=t%16,a=S.av;let pose;
 if(c<6)pose=undefined;
 else if(c<6.5)pose=turnPose((c-6)/.5*.75,false,false);
 else if(c<9)pose={back:true};
 else if(c<9.4)pose=turnPose(.4+(c-9)/.4*.6,false,false);
 else if(c<10.6)pose={arm:'up'};
 else if(c<12.5)pose=undefined;
 else if(c<13.8)pose={arm:'wave'};
 avDraw(88,152,a,t,pose)}
