/* ---------- Szenen-Bausteine ---------- */
const ELW=[];
function elySprite(){if(cache.ely)return cache.ely;ELW.length=0;return cache.ely=mk(72,84,()=>{const O0=36,Y=46,
 rk=['#7a6a62','#5e5050','#4a3e40','#352c30'],tw=['#f4e6c4','#dcc69c','#b89a6a','#7a5a34'],ol='#2a2540',cu='#c8703a',br='#d8a845';
 // Unterseite: unregelmaessiger Felsbrocken
 for(let x=-30;x<=31;x++){const e=1-Math.pow(Math.abs(x+3)/34,1.6),d=Math.max(1,Math.round(e*26+Math.sin(x*.9)*2.2+hash(x+40)*4-(x>18?4:0)));
  for(let y=0;y<d;y++){const q=y/d,c=q<.08?rk[0]:q<.45?(hash(x*7+y)>.85?rk[0]:rk[1]):q<.8?rk[2]:rk[3];px(O0+x,Y+2+y,c)}}
 [[-14,8],[-6,12],[5,7],[11,10],[-21,5]].forEach(([x,l])=>{for(let y=0;y<l;y++)px(O0+x+(y>l/2?1:0),Y+20+y+hash(x)*4,y<l-2?rk[2]:rk[3])});
 for(let y=4;y<18;y+=5)P(O0-24+y,Y+2+y,30-y,1,rk[2]);
 P(O0+20,Y+3,1,14,cu);P(O0+19,Y+10,3,1,br);P(O0+23,Y+3,1,9,cu);P(O0-26,Y+3,1,10,cu);P(O0-27,Y+8,3,1,br);P(O0-24,Y+4,16,1,'#8a5024');
 P(O0+8,Y+16,6,3,'#5a5f70');P(O0-12,Y+18,5,3,'#5a5f70');
 // Plattform, schief und gestuft
 P(O0-31,Y,40,3,br);P(O0+9,Y-3,24,3,br);P(O0-31,Y+2,40,1,'#8a6224');P(O0+9,Y,24,1,'#8a6224');P(O0+8,Y-3,1,5,'#8a6224');for(let x=-30;x<9;x+=4)px(O0+x,Y+1,'#5a3a12');for(let x=10;x<33;x+=4)px(O0+x,Y-2,'#5a3a12');
 // Garten links
 for(let i=0;i<6;i++){const x=O0-29+i*3+hash(i)*2,h=3+hash(i+9)*4;D(x,Y-h,2+hash(i+3)*1.5,i%2?'#4a8a5a':'#6aa86a');P(x,Y-h+1,1,h-1,'#5a3a22')}
 // Kuppel
 const dx=O0-15,dy=Y;for(let y=-9;y<=0;y++){const w=Math.round(Math.sqrt(81-y*y));for(let x=-w;x<=w;x++)px(dx+x,dy+y,Math.abs(x)==w||y==-9||x==0||y==-5?br:(x+y)%5==0?'#bfe8d8':'#7fc0b0')}
 px(dx-3,dy-6,'#fff');px(dx-4,dy-5,'#fff');P(dx,dy-11,1,2,br);P(dx-1,dy-12,3,1,cu);
 // Tuerme (unterschiedlich)
 const T=[[-5,14,4,0],[-1,22,5,1],[5,17,4,2],[10,34,6,3],[17,26,5,1],[23,19,5,0],[28,11,4,2]];
 T.forEach(([x,h,w,k],i)=>{const base=x>=8?Y-3:Y,X=O0+x,top=base-h;P(X,top,w,h,tw[k%2]);P(X+w-1,top,1,h,tw[2]);P(X,top,1,h,tw[0]);
  if(k==1){for(let r=0;r<3;r++)P(X+r,top-3+r,w-2*r,1,r?cu:'#e89a5a')}else if(k==2){P(X-1,top,w+2,1,br);P(X+1,top-2,w-2,2,cu);P(X+w/2|0,top-5,1,3,'#3a2a20')}else if(k==3){for(let r=0;r<4;r++)P(X+1+(r>1?1:0),top-4+r,w-2-(r>1?2:0)+(r==0?0:0),1,r<2?cu:'#a85a2a');P(X+2,top-12,2,8,br);P(X-1,top+8,w+2,1,'#8a6224');P(X-2,top+9,w+4,1,br)}else{P(X,top,w,1,br);P(X+1,top-3,2,3,'#3a2a20')}
  for(let y=top+3;y<base-2;y+=3)for(let q=1;q<w-1;q+=2)ELW.push([X+q-O0,y-Y]);
  P(X,base-1,w,1,tw[3])});
 // Skywalk und Antennen
 P(O0+3,Y-12,7,1,tw[3]);P(O0+15,Y-18,2,1,tw[3]);P(O0+27,Y-14,1,1,tw[3]);
 P(O0+25,Y-27,1,8,br);P(O0+24,Y-26,3,1,br);
 // Ring um den Hauptturm
 for(let x=-6;x<=11;x++)px(O0+10+x,Y-27+Math.round(Math.abs(x-2.5)*.15),x%3?br:'#8a6224');
 // Haengende Kraene/Kabel unten rechts
 L(O0+29,Y+1,O0+33,Y+10,'#3a3a48');P(O0+32,Y+10,3,2,'#5a5f70');
})}
function gear(x,y,r,n,a,c,hc){const tr=r+Math.max(1,r*.28);for(let i=0;i<n;i++){const q=a+i/n*TAU;const ex=x+Math.cos(q)*tr,ey=y+Math.sin(q)*tr;const sz=Math.max(1,Math.round(r*.3));P(ex-sz/2,ey-sz/2,sz,sz,c)}D(x,y,r,c);if(r>2.5){D(x,y,r*.55,hc||shade(c));for(let i=0;i<4;i++){const q=a+i*Math.PI/2;L(x,y,x+Math.cos(q)*r*.8,y+Math.sin(q)*r*.8,c)}}D(x,y,Math.max(.6,r*.2),c)}
function steam(x,y,t,s=1,n=5,seed=0){for(let i=0;i<n;i++){const p=((t*.5+i/n+seed*.37)%1);g.globalAlpha=(1-p)*.55;D(x+Math.sin(p*5+i+seed)*3*s+p*6*s,y-p*22*s,(1.5+p*4)*s,'#e8e0d8')}g.globalAlpha=1}
// Wasserrad links an Elysium: der Wasserfall trifft die linken Schaufeln und dreht es
function waterWheel(x,y,r,a,s,ps){x=Math.round(x);y=Math.round(y);const n=8;
 for(let i=0;i<4;i++){const q=a+i/4*Math.PI;L(x-Math.cos(q)*r,y-Math.sin(q)*r,x+Math.cos(q)*r,y+Math.sin(q)*r,'#6a4a18')}
 O(x,y,r,'#8a5a22');O(x,y,r-ps,'#6a4a18');
 for(let i=0;i<n;i++){const q=a+i/n*TAU,ex=x+Math.cos(q)*(r+ps*.5),ey=y+Math.sin(q)*(r+ps*.5);P(ex-ps,ey-ps,ps*2,ps*2,'#b8862e')}
 P(x-ps*.5,y-ps*.5,ps,ps,'#d8a845')}
function elysium(cx,cy,t,s=1){cy+=6*s;
 g.globalAlpha=.12;D(cx+9*s,cy-18*s,38*s,'#ffd27a');g.globalAlpha=1;
 const im=elySprite(),sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
 g.drawImage(im,Math.round(cx-36*s),Math.round(cy-46*s),Math.round(72*s),Math.round(84*s));g.imageSmoothingEnabled=sm;
 const ps=Math.max(1,Math.round(s));
 for(let i=0;i<ELW.length;i++){if(hash(i*13+Math.floor(t*1.1+i*.37))>.55){const[x,y]=ELW[i];P(cx+x*s,cy+y*s,ps,ps,'#ffe9a8')}}
 if((t*2|0)%2)P(cx+12*s,cy-53*s,ps,ps,'#ff6a6a');if(((t*1.5+.5)|0)%2)P(cx+25*s,cy-28*s,ps,ps,'#7aff9a');
 // Wasserfall links
 for(let y=0;y<14;y++){if(hash(y+Math.floor(t*10))>.35){g.globalAlpha=.7-y*.04;P(cx-31*s,cy+(1+y*1.4)*s,ps,ps*1.5,'#9fe0ff')}}g.globalAlpha=1;
 for(let i=0;i<3;i++){const q=(t*3+i/3)%1;g.globalAlpha=.7*(1-q);P(cx-(31+q*3)*s,cy+(9-Math.sin(q*Math.PI)*3)*s,ps,ps,'#dff4ff')}g.globalAlpha=1;
 // Zahnraeder, Propeller, Dampf
 gear(cx+31*s,cy+4*s,5*s,8,t*.8,'#b8862e','#6a4a18');gear(cx+24*s,cy+11*s,3*s,6,-t*1.35,'#c8703a','#7a3a14');waterWheel(cx-28*s,cy+9*s,4*s,-t*1.6,s,ps);
 for(const[px_,py_,w_]of[[-6,24,9],[8,21,7]]){const X=cx+px_*s,Y_=cy+py_*s;P(X-.5*s,Y_-3*s,s,3*s,'#5a3a12');const ph=Math.abs(Math.cos(t*14+px_))*w_*s;P(X-ph,Y_,ph*2,Math.max(1,s*.8),'#d8c49a')}
 steam(cx+20*s,cy-29*s,t,s,4,1);steam(cx+31*s,cy-19*s,t,s*.8,3,2);steam(cx-6*s,cy-24*s,t,s*.7,3,3);
 // kleines Shuttle kreist
 const a=t*.6,sx=cx+Math.cos(a)*44*s,sy=cy-14*s+Math.sin(a)*8*s;if(Math.sin(a)>-.2||true){P(sx-ps,sy,3*ps,ps,'#e8e0c8');px(sx-2*ps,sy,'#ffb060')}
}
function stars(n,t,maxY=120){for(let i=0;i<n;i++){const tw=hash(i*7+Math.floor(t*2+i))>.85;px(hash(i)*W,hash(i+99)*maxY,tw?'#fff':'#8a86a8')}}
function junkGround(y,off,c1,c2){P(0,y,W,H-y,c2);for(let x=0;x<W;x+=4){const wx=Math.floor((x+off)/4);const h=hash(wx)*3;P(x,y-h,4,h+2,c1);if(hash(wx*3)>.9)P(x,y-5,6,3,'#8a8f98');if(hash(wx*5)>.94){O(x+3,y-3,3,'#2a2a38')}}}
function wheel(cx,cy,a,rf){if(rf>1)O(cx,cy,5.6,'#1b1208');O(cx,cy,5,'#1b1208');O(cx,cy,4.4,'#2a2a38');O(cx,cy,3.4,'#b89a5a');for(let k=0;k<2;k++){const q=a+k*Math.PI/2;L(cx-Math.cos(q)*3,cy-Math.sin(q)*3,cx+Math.cos(q)*3,cy+Math.sin(q)*3,'#8a6a3a')}px(cx,cy,'#ffe39a');
 // Stollenprofil: Stufe 1 grobe Stollen, Stufe 2 dicht und breiter
 if(rf){const n=rf>1?12:8,r=rf>1?6.1:5.6;for(let i=0;i<n;i++){const q=a*1.4+i*TAU/n;px(cx+Math.cos(q)*r,cy+Math.sin(q)*r,rf>1?'#3a3a48':'#1b1208')}}}
// Spiralfeder als Zickzack zwischen zwei Punkten
function coil(x1,y1,x2,y2,c,n=4){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;let px0=x1,py0=y1;for(let i=1;i<=n*2;i++){const f=i/(n*2),s=i==n*2?0:(i%2?1.4:-1.4),x=x1+dx*f+nx*s,y=y1+dy*f+ny*s;L(px0,py0,x,y,c);px0=x;py0=y}}
function bikeFrame(R,F,wa,o){o=o||{};const fe=o.fe||0,sq=o.sq||[0,0],d=Math.hypot(F.x-R.x,F.y-R.y)||1,ux=(F.x-R.x)/d,uy=(F.y-R.y)/d,vx=uy,vy=-ux,lift=fe?1.6*(1-(sq[0]+sq[1])/2)+.4*fe:0,cx=(R.x+F.x)/2+vx*lift,cy=(R.y+F.y)/2+vy*lift;
 const pt=(a,b)=>[cx+ux*a+vx*b,cy+uy*a+vy*b];
 wheel(R.x,R.y,wa,o.rf);wheel(F.x,F.y,wa,o.rf);
 const B=pt(-1,0),Sd=pt(-4,8),Hd=pt(6,8),Hb=pt(5,11),fr='#d8a845';
 L(R.x,R.y,B[0],B[1],fr);L(B[0],B[1],Sd[0],Sd[1],fr);L(R.x,R.y,Sd[0],Sd[1],fr);L(B[0],B[1],Hd[0],Hd[1],fr);L(Hd[0],Hd[1],F.x,F.y,'#c8703a');{const tk=pt(-7,4);P(tk[0]-2,tk[1]-2,4,4,'#c8703a');px(tk[0]-1,tk[1]-2,'#f0c080');px(tk[0]+1,tk[1]+1,'#7a3a14');px(tk[0],tk[1]-3,'#3a2a20')}L(Hd[0],Hd[1],Hb[0],Hb[1],'#2a2a38');
 // Federung sichtbar: Federgabel vorn, ab Stufe 2 roter Hinterbau-Dämpfer
 if(fe){const a=.25,b=.7;coil(F.x+(Hd[0]-F.x)*a,F.y+(Hd[1]-F.y)*a,F.x+(Hd[0]-F.x)*b,F.y+(Hd[1]-F.y)*b,'#cfd3da',3+(sq[1]>.3?0:1))}
 if(fe>1){coil(R.x+(Sd[0]-R.x)*.3,R.y+(Sd[1]-R.y)*.3,R.x+(Sd[0]-R.x)*.75,R.y+(Sd[1]-R.y)*.75,'#e04848',3)}
 const s2=pt(-6,9);L(s2[0],s2[1],Sd[0]+ux*2,Sd[1]+uy*2,'#1b1208');
 return {pt,B,Sd,Hb,ux,uy,vx,vy};
}
function rider(f,a,crank,t){const sk=SKIN[a.skin]||SKIN[0],tc=CLOTH[a.tc],lc=CLOTH[a.lc],hc=HAIRC[a.hc]||HAIRC[0],pt=f.pt;
 const hip=pt(-4,10),sh=pt(0,18),hd=pt(2,21);
 const leg=(c,col)=>{const p=[f.B[0]+Math.cos(c)*3,f.B[1]+Math.sin(c)*3];const k=[(hip[0]+p[0])/2+f.ux*3+f.vx*2,(hip[1]+p[1])/2+f.uy*3+f.vy*2];L(hip[0],hip[1],k[0],k[1],col);L(k[0],k[1],p[0],p[1],col);P(p[0]-1,p[1],3,1,'#1b1208')};
 leg(crank+Math.PI,shade(lc));
 L(hip[0],hip[1],sh[0],sh[1],a.top==1?'#e8e8ef':tc);L(hip[0]+f.ux,hip[1]+f.uy,sh[0]+f.ux,sh[1]+f.uy,tc);L(hip[0]-f.ux,hip[1]-f.uy,sh[0]-f.ux,sh[1]-f.uy,tc);
 leg(crank,lc);
 L(sh[0],sh[1],f.Hb[0],f.Hb[1],a.top==4?'#c87a3a':a.top==2?sk:tc);
 if(a.acc==1){for(let i=1;i<5;i++)P(sh[0]-f.ux*i*2-1,sh[1]-f.uy*i*2+Math.sin(t*14+i)*1.2,2,1,CLOTH[a.ac])}
 if(a.acc==2)P(sh[0]-f.ux*4-2,sh[1]-f.uy*4,3,5,CLOTH[a.ac]);
 const x=Math.round(hd[0]),y=Math.round(hd[1]);P(x-2,y-2,5,5,sk);px(x+1,y-1,'#1b1208');
 if(a.hair==6){P(x-3,y-4,6,6,'#5a5f70');P(x,y-1,3,1,'#3fbfae')}else if(a.hair==3){px(x-1,y-2,'#fff')}else if(a.hair==4){P(x-1,y-5,2,3,hc)}else{P(x-2,y-3,5,2,hc);if(a.hair==1)P(x-3,y-2,2,4,hc)}
 if(a.face==1)P(x,y-1,3,1,'#3a2618');
}
function shade(c){const n=parseInt(c.slice(1),16);const r=(n>>16)*.7|0,gg=(n>>8&255)*.7|0,b=(n&255)*.7|0;return'#'+((1<<24)|(r<<16)|(gg<<8)|b).toString(16).slice(1)}
function drone(x,y,tilt,t){x=Math.round(x);y=Math.round(y);const tl=Math.round(tilt*2);
 L(x-9,y-2+tl,x+9,y-2-tl,'#2a2a38');
 P(x-5,y-2,10,4,'#a8582a');P(x-4,y-3,8,1,'#d8a845');px(x-4,y-1,'#ffe39a');px(x+1,y-1,'#ffe39a');P(x-3,y-5,2,2,'#3a2a20');if((t*3|0)%3==0){g.globalAlpha=.4;D(x-2+(t*10%3),y-7-(t*12%4),1.5,'#e8e0d8');g.globalAlpha=1}P(x-2,y+2,4,1,'#2a2a38');px(x+3,y-1,(t*4|0)%2?'#5aff8a':'#1b4a2a');
 const f=(t*30|0)%2;for(const s of[-1,1]){const ex=x+s*9,ey=y-3-s*tl;P(ex,ey,1,2,'#2a2a38');if(f)P(ex-4,ey-1,9,1,'#f0d890');else P(ex-2,ey-1,5,1,'#b8862e')}
}
function heli(x,y,p,ra,t){x=Math.round(x);y=Math.round(y);
 if(p[0]){P(x-24,y-2,42,2,'#5a4030');P(x-16,y-7,2,5,'#5a4030');P(x+8,y-7,2,5,'#5a4030');P(x-48,y-17,32,2,'#b8862e');}
 if(p[1]){P(x-51,y-24,4,9,'#c8703a');const l=Math.abs(Math.cos(ra*1.7))*6;P(x-53,y-17-l,1,l*2+1,'#2a2a38')}
 if(p[2]){P(x-18,y-23,32,16,'#c8703a');P(x-18,y-10,32,3,'#8a4a1f');P(x+3,y-22,12,12,'#d8a845');P(x+4,y-21,10,10,'#8fd8c8');for(const[a_,b_]of[[-16,-21],[-16,-12],[-8,-21],[-8,-12],[0,-12]])px(x+a_,y+b_,'#ffe39a');P(x+5,y-20,2,4,'#e8ffff');P(x-6,y-21,1,12,'#8a4a1f');P(x+14,y-17,2,8,'#c8703a')}
 else if(p[0]){L(x-18,y-23,x+14,y-23,'#d8a845');L(x-18,y-7,x+14,y-7,'#d8a845');L(x-18,y-23,x-18,y-7,'#d8a845');L(x+14,y-23,x+14,y-7,'#d8a845');L(x-18,y-23,x+14,y-7,'#6a6f7a')}
 if(p[4]){P(x-15,y-28,13,5,'#d8a845');P(x-15,y-28,13,1,'#ffe39a');P(x-18,y-27,3,2,'#5a4030');if(p[3]&&(t*6|0)%2){g.globalAlpha=.5;D(x-21,y-29-(t*8%6),2,'#bbb');g.globalAlpha=1}}
 if(p[3]){P(x-3,y-29,3,6,'#5a4030');const l=Math.abs(Math.cos(ra))*36+2;P(x-1-l,y-30,l*2+1,2,'#2a2a38');P(x-3,y-31,3,2,'#c8703a')}
}
function coin(x,y,t){const w=[3,2,1,2][Math.floor(t*8+x*.07)&3];P(x-w,y-2,w*2,5,'#f2c14e');P(x-w+(w>1?1:0),y-3,Math.max(1,w*2-2),7,'#f2c14e');if(w>1)P(x-w+1,y-1,1,3,'#fff3b0');P(x+w-1,y-2,1,5,'#c8901c')}
function heart(x,y,on){const c=on?'#e04848':'#3a2a2a';P(x+1,y,2,1,c);P(x+4,y,2,1,c);P(x,y+1,7,2,c);P(x+1,y+3,5,1,c);P(x+2,y+4,3,1,c);px(x+3,y+5,c);if(on)px(x+1,y+1,'#ff9a9a')}
function bolt(x,y,t){const c=(t*6|0)%2?'#9ff':'#3fbfae';P(x-2,y-2,5,5,'#cfd3da');P(x-1,y-1,3,3,'#8a8f98');px(x,y,c);g.globalAlpha=.3;O(x,y,5+Math.sin(t*6),'#9ff');g.globalAlpha=1}
// Dramatischer Titel: Buchstaben fallen ein, Messing-Relief mit Tiefe, Glanz, Funken
let titleT0=-9;
function titleLogo(t){const lt=t-titleT0,ease=q=>{q=clamp(q,0,1);const n=7.5625,d=2.75;if(q<1/d)return n*q*q;if(q<2/d)return n*(q-=1.5/d)*q+.75;if(q<2.5/d)return n*(q-=2.25/d)*q+.9375;return n*(q-=2.625/d)*q+.984375};
 const L1='AI-DDYS',L2='ELYSIUM',x0=12,all=L1.length+L2.length,land=.35+all*.07+.5,sh=lt>land&&lt<land+.35?Math.round(Math.sin(lt*70)*2*(1-(lt-land)/.35)):0;
 const glyph=(c,x,y,sz,k)=>{g.font=sz+'px "Press Start 2P",monospace';g.textAlign='left';g.textBaseline='top';
  const dep=sz>16?4:3;for(let d=dep;d>0;d--){g.fillStyle=d==dep?'#1b0c06':'#5a2a10';g.fillText(c,x+d,y+d)}
  g.fillStyle='#000';for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])g.fillText(c,x+dx,y+dy);
  const gr=g.createLinearGradient(0,y,0,y+sz);gr.addColorStop(0,'#fff3b0');gr.addColorStop(.45,'#f2c14e');gr.addColorStop(.55,'#d8902a');gr.addColorStop(1,'#a0501a');g.fillStyle=gr;g.fillText(c,x,y);
  const sw=((t*.45)%2.4)*14-4;if(Math.abs(k-sw)<1.2){g.globalAlpha=.7;g.fillStyle='#fffbe8';g.fillText(c,x,y);g.globalAlpha=1}};
 [[L1,12,10,13,0],[L2,24,27,24,L1.length]].forEach(([w,sz,y,step,k0])=>[...w].forEach((c,i)=>{const k=k0+i,d=.35+k*.07,f=ease((lt-d)/.45);if(lt<d)return;
  const yy=Math.round(y-(1-f)*70+sh+(lt>land+.4?Math.sin(t*1.6-k*.5):0)),xx=x0+i*(sz>16?step+1:step)+sh;glyph(c,xx,yy,sz,k);
  if(lt-d>.38&&lt-d<.6){g.globalAlpha=.6*(1-(lt-d-.38)/.22);D(xx+sz/2,y+sz+2,3+(lt-d-.38)*20,'#c8a080');g.globalAlpha=1}}));
 if(lt>land){for(let i=0;i<6;i++){const q=(t*.35+hash(i))%1;g.globalAlpha=(1-q)*.8;px(x0+hash(i*5)*190,56-q*50,i%2?'#ffd27a':'#ff8a3a');g.globalAlpha=1}}}

/* Hub-Texturen: Wellblech-Hütte, Schrottboden, Plakat, Spiegel, Radio (statisch gezeichnet und zwischengespeichert) */
const dith=(x,y,w,h,c,k=2)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i+j)%k==0)px(x+i,y+j,c)};
function hubHutTex(){// Wellblech-Hütte
 const x0=4,y0=106,w=64,h=46;
 for(let i=0;i<w;i++){const c=i%4<2?'#6a5a50':'#4e4038';P(x0+i,y0,1,h,c)}
 for(let i=0;i<w;i+=4)P(x0+i,y0,1,h,'#7a6a5e');
 // Rost-Flecken und Laufspuren
 for(let k=0;k<9;k++){const rx=x0+hash(k*3.3)*w|0,ry=y0+4+hash(k*7.1)*30|0,rw=3+hash(k)*6|0;dith(rx,ry,rw,3+hash(k*2)*4|0,'#9a5a30');for(let j=0;j<6+hash(k*5)*8;j++)if(j%2==0)px(rx+1,ry+4+j,'#8a4a28')}
 // Nietenreihen
 for(const ry of[y0+2,y0+22,y0+h-3])for(let i=2;i<w;i+=6){px(x0+i,ry,'#a89888');px(x0+i,ry+1,'#2a1f19')}
 P(x0,y0+21,w,1,'#3a2e28');
 // Fenster mit Rahmen und Licht
 P(7,112,16,13,'#2a1f19');P(8,113,14,11,'#ffd27a');P(14,113,1,11,'#5a4030');P(8,118,14,1,'#5a4030');px(9,114,'#fff3b0');px(10,114,'#fff3b0');
 // Bretter-Tür
 P(27,125,18,27,'#2a1f19');for(let i=0;i<4;i++){P(28+i*4,126,3,26,i%2?'#6a4228':'#7a5030');px(29+i*4,130+i*5,'#4a2a18')}P(28,132,16,2,'#4a2a18');P(28,144,16,2,'#4a2a18');P(41,138,2,2,'#d8a845');
 // Dach: überstehendes Blech mit Schatten
 P(0,100,72,7,'#7a3a2a');for(let i=0;i<72;i+=3)P(i,100,1,7,'#8a4a34');P(0,100,72,1,'#b05a40');P(0,107,72,2,'rgba(0,0,0,.35)');dith(10,101,14,4,'#5a2a1a');
 // Schild neu
 P(0,86,76,12,'#e8e0c8');P(0,86,76,1,'#fff8e0');P(0,97,76,1,'#a89878');dith(56,88,14,8,'#c8b898',3);px(2,88,'#8a8f98');px(73,88,'#8a8f98');TX('WERKSTATT',38,88,'#7a3a2a','center',8);
};
function hubGroundTex(){const y=152;P(0,y,W,H-y,'#4a3020');
 for(let x=0;x<W;x++){const h=Math.round(2+Math.sin(x*.21)*1.2+hash(x>>2)*2);P(x,y-h,1,h+1,'#7a5030');if(hash(x*1.7)>.8)px(x,y-h,'#9a6a40')}
 dith(0,y+3,W,3,'#5a3a26');dith(1,y+9,W,2,'#3a2418',3);
 for(let i=0;i<26;i++){const x=hash(i*9.1)*W|0,yy=y+4+hash(i*4.3)*20|0,k=i%4;
  if(k==0){P(x,yy,6,2,'#8a8f98');P(x,yy,6,1,'#b8bcc4')}else if(k==1){O(x,yy,2,'#2a2a38');px(x,yy,'#8a8f98')}else if(k==2){P(x,yy,4,1,'#b0703a');px(x+4,yy,'#e57a33')}else{P(x,yy,2,2,'#c8b898')}}};
function hubPosterTex(){const x=246,y=100;P(x+6,y+30,2,22,'#3a2a22');P(x+46,y+30,2,22,'#3a2a22');P(x,y,56,32,'#2a1f19');P(x+1,y+1,54,30,'#8a5a30');
 g.drawImage(grad(['#2a2040','#6a3a50','#c8703f'],26),x+3,y+3,50,26);for(let i=0;i<6;i++)px(x+8+hash(i)*40,y+5+hash(i*3)*8,'#fff3b0');
 P(x+18,y+16,20,4,'#4a3a3a');P(x+22,y+8,3,8,'#e8e0c8');P(x+27,y+5,3,11,'#e8e0c8');P(x+32,y+9,3,7,'#e8e0c8');P(x+17,y+15,22,1,'#d8a845');
 P(x+3,y+3,50,5,'#1b1208');for(let i=0;i<6;i++)P(x+5+i*8,y+3,4,5,'#e8e0c8');
 dith(x+40,y+20,10,8,'#5a3a22',3);for(const[a,b]of[[2,2],[52,2],[2,28],[52,28]])px(x+a,y+b,'#cfd3da')};
function hubMirror(){const x=204,y=124;P(x-1,y-1,14,28,'#2a1f19');P(x,y,12,26,'#a8703a');P(x+2,y+2,8,22,'#9ad8e8');P(x+3,y+3,1,8,'#fff');P(x+4,y+3,1,4,'#fff');P(x+8,y+18,1,3,'#d8f4ff');P(x-3,y+27,18,2,'#5a3a22');
 // kleines Spiegelbild der Figur
 g.globalAlpha=.35;P(x+5,y+10,3,3,'#f0c8a0');P(x+4,y+13,5,6,'#e57a33');g.globalAlpha=1};
function hubRadio(t){const x=226,y=134;P(x,y+8,20,10,'#6a4220');P(x+1,y+9,18,8,'#8a5a30');P(x,y+12,20,1,'#5a3a22');
 P(x+2,y,16,9,'#2a1f19');P(x+3,y+1,14,7,'#b0703a');P(x+4,y+2,6,5,'#4a3020');for(let i=0;i<3;i++)P(x+4,y+3+i*2,6,1,'#7a5030');D(x+14,y+4,2,'#d8a845');px(x+14,y+4,'#1b1208');L(x+15,y,x+20,y-8,'#8a8f98');px(x+20,y-8,'#e04848');
 if(!S.mute)for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;g.globalAlpha=1-q;{const nx=Math.round(x+12+Math.sin(q*6+i)*4),ny=Math.round(y-6-q*18);P(nx,ny,1,4,'#f2c14e');P(nx-2,ny+3,2,2,'#f2c14e');P(nx,ny,2,1,'#f2c14e')};g.globalAlpha=1}};

const hubStatic=()=>cache.hubStatic||(cache.hubStatic=mk(W,H,()=>{hubHutTex();hubGroundTex();hubPosterTex();hubMirror()}));
