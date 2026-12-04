/* ---------- Figur ---------- */
const SKIN=['#f2c29b','#e0a878','#b9824f','#8a5a35','#5e3b22','#f6dccb'];
const HAIRC=['#3a2618','#7a4a22','#d8b04a','#c8c8d0','#e04848','#3fbfae','#1b1b2f'];
const CLOTH=['#e57a33','#3fbfae','#3a7bd5','#e04848','#f2c14e','#6b8f3a','#8a5ad0','#4a4a58','#e8e8ef','#7a5030'];
// [Name, Level nötig, seltene Teile nötig]
const PARTS={
 hair:[['Kurz',1],['Lang',1],['Mütze',1],['Glatze',1],['Irokese',2],['Zopf',3],['Schweißerhelm',1,3]],
 face:[['Normal',1],['Schutzbrille',1],['Pflaster',1],['Bart',2],['Sonnenbrille',4]],
 top:[['Shirt',1],['Latzhose',1],['Tanktop',2],['Jacke',3],['Kupferarm',1,6]],
 legs:[['Hose',1],['Shorts',1],['Stiefel',2]],
 acc:[['Nichts',1],['Schal',1],['Rucksack',2],['Antenne',5]]
};
const partOk=p=>S.lvl>=p[1]&&S.found>=(p[2]||0);
const partReq=p=>p[2]?p[2]+' seltene Teile':'Level '+p[1];

// Posen: pose={walk:Phase (Beine laufen), flip:true (schaut nach links), arm:'point'|'up'|'scratch'|'wave', bob:true (atmen)}
function avatar(x,y,a,t=0,pose){if(pose&&pose.flip){g.save();g.translate(Math.round(x),0);g.scale(-1,1);avatar(0,y,a,t,Object.assign({},pose,{flip:false}));g.restore();return}
 pose=pose||{};x=Math.round(x);y=Math.round(y);const sk=SKIN[a.skin]||SKIN[0],hc=HAIRC[a.hc]||HAIRC[0],tc=CLOTH[a.tc],lc=CLOTH[a.lc],ac=CLOTH[a.ac],dk='#1b1208';
 const wk=wearIt(a,'k'),wh=wearIt(a,'h'),wr=wearIt(a,'r');if(wr)drawItem(wr,x,y,t,'r');
 if(a.acc==2&&!wr)P(x-7,y-17,3,8,ac),P(x-7,y-17,3,1,'#000');
 // Beine (beim Laufen versetzt)
 const wp=pose.walk!=null?Math.floor(((pose.walk%1)+1)%1*4):-1,la=[0,1,0,-1][wp]||0;
 for(const[lx,o]of[[x-3,la],[x+1,-la]]){const X=lx+o,up=o>0?1:0;P(X,y-8,3,8-up,lc);if(a.legs==1)P(X,y-4,3,3-up,sk);if(a.legs==2)P(X,y-4,3,4-up,'#3a2618');P(X,y-1-up,4,1,dk)}
 // Oberkörper (wippt beim Laufen und Atmen)
 y-=(wp==1||wp==3)?1:0;const pa=pose.arm,noB=pa=='up',noF=!!pa;
 const arm=a.top==2?sk:tc;
 if(!noB){P(x-5,y-16,1,6,arm);P(x-5,y-10,1,1,sk)}
 if(a.top==1){P(x-4,y-17,8,9,'#e8e8ef');P(x-3,y-14,6,6,tc);P(x-3,y-17,1,3,tc);P(x+2,y-17,1,3,tc);if(!noB)P(x-5,y-16,1,6,'#e8e8ef')}
 else if(a.top==2){P(x-3,y-17,6,9,tc)}
 else P(x-4,y-17,8,9,tc);
 if(a.top==3){P(x,y-17,1,9,dk);P(x-4,y-17,2,2,dk)}
 if(a.top==4&&!noF){P(x+4,y-16,2,6,'#c87a3a');px(x+4,y-14,'#ffd27a');px(x+5,y-12,'#7a4a22');P(x+4,y-10,2,2,'#c87a3a')}
 else if(!noF){P(x+4,y-16,1,6,arm);P(x+4,y-10,1,1,sk)}
 // Kopf
 P(x-2,y-24,6,1,sk);P(x-3,y-23,8,5,sk);P(x-2,y-18,6,1,sk);
 if((t+x*.013)%3.7<.13)P(x+2,y-21,3,1,sk);else{px(x+2,y-21,dk);px(x+4,y-21,dk)}px(x+3,y-19,'#8a4a3a');
 // Haare
 const hs=a.hair;
 if(hs==0||hs==1||hs==5){P(x-3,y-25,8,2,hc);P(x-3,y-23,2,2,hc)}
 if(hs==1)P(x-4,y-23,2,8,hc);
 if(hs==5){P(x-5,y-22,2,2,hc);P(x-6,y-20,2,3,hc)}
 if(hs==2){P(x-4,y-26,10,3,hc);P(x-4,y-24,10,1,'#000');px(x,y-27,'#fff')}
 if(hs==3)px(x-1,y-24,'#fff');
 if(hs==4){P(x-1,y-28,3,4,hc);P(x-3,y-24,2,1,hc)}
 // Gesicht
 const f=a.face;
 if(f==1){P(x+1,y-22,5,2,'#3a2618');px(x+2,y-22,'#8fe3ff');px(x+4,y-22,'#8fe3ff');P(x-3,y-22,4,1,'#3a2618')}
 if(f==2)P(x-1,y-20,1,1,'#f2e0b0'),P(x-2,y-20,3,1,'#f2e0b0');
 if(f==3){P(x,y-19,6,2,hc);px(x+3,y-19,'#8a4a3a')}
 if(f==4){P(x+1,y-21,5,1,dk);P(x+1,y-21,2,2,dk);P(x+4,y-21,2,2,dk)}
 if(hs==6){P(x-4,y-26,9,9,'#5a5f70');P(x+1,y-22,5,2,'#3fbfae');P(x-4,y-26,9,1,'#8a8f98')}
 // Extras
 if(a.acc==1&&!wh){P(x-4,y-17,8,2,ac);const w=Math.round(Math.sin(t*6));P(x-6,y-16+w,2,2,ac);P(x-8,y-15,2,1,ac)}
 if(a.acc==3){L(x+1,y-25,x-1,y-30,'#8a8f98');px(x-1,y-31,(t*2|0)%2?'#ff5a5a':'#5a2a2a')}
 if(pa){const fc=a.top==4?'#c87a3a':arm,bc=a.top==1?'#e8e8ef':arm;
  if(pa=='point'){P(x+4,y-16,6,1,fc);P(x+4,y-15,2,1,fc);px(x+10,y-16,sk)}
  else if(pa=='up'){const w=Math.round(Math.sin(t*12));P(x-5,y-23,1,7,bc);P(x-6+w,y-24,2,2,sk);P(x+4,y-23,1,7,fc);P(x+4-w,y-24,2,2,sk)}
  else if(pa=='scratch'){const w=Math.round(Math.sin(t*16));L(x+4,y-16,x+7,y-19,fc);L(x+7,y-19,x+5,y-23,fc);P(x+4,y-25+w,2,2,sk)}
  else if(pa=='wave'){const w=Math.round(Math.sin(t*10)*2);P(x+4,y-16,1,2,fc);L(x+5,y-15,x+6+w,y-23,fc);P(x+5+w,y-25,2,2,sk)}}
 if(wh)drawItem(wh,x,y,t,'h');if(wk)drawItem(wk,x,y,t,'k');
}
