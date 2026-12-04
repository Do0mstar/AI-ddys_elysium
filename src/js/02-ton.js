/* ---------- Ton ---------- */
let AC=null;
const VIB={crash:[70,40,110],hit:50,flip:25,ok:[20,40,20],up:[30,30,30]};
// Klingel-Klänge, je nach Klingel aus der Kiste
function bellSnd(k){if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 const t0=AC.currentTime,tone=(type,f0,f1,st,du,v)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.connect(gn);gn.connect(AC.destination);o.frequency.setValueAtTime(f0,t0+st);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t0+st+du);gn.gain.setValueAtTime(.0001,t0+st);gn.gain.exponentialRampToValueAtTime(v,t0+st+.01);gn.gain.exponentialRampToValueAtTime(.0001,t0+st+du);o.start(t0+st);o.stop(t0+st+du+.02)};
 if(k=='dding'){for(const s of[0,.16]){tone('sine',2300,0,s,.35,.09);tone('sine',3450,0,s,.2,.03)}}
 else if(k=='honk'){for(const s of[0,.22]){tone('sawtooth',330,290,s,.16,.07);tone('square',165,150,s,.16,.03)}}
 else if(k=='cow'){tone('square',560,0,0,.25,.05);tone('square',845,0,0,.18,.04)}
 else if(k=='whistle'){tone('sine',1150,1500,0,.7,.07);tone('triangle',2300,3000,0,.6,.02)}
 else if(k=='laser'){for(const s of[0,.12,.24])tone('square',1600,180,s,.11,.04)}
 else if(k=='meow'){tone('sawtooth',520,880,0,.18,.05);tone('sawtooth',880,420,.18,.3,.05)}
 else if(k=='melody'){[1047,1319,1568,2093,1568].forEach((f,i)=>tone('sine',f,0,i*.12,.3,.07))}
 else{tone('sine',2100,0,0,.5,.09);tone('sine',3150,0,0,.25,.03);tone('sine',2100,0,.05,.4,.05)}}
function snd(n){try{if(VIB[n]&&navigator.vibrate)navigator.vibrate(VIB[n])}catch(e){}if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 const d={coin:['square',[988,1319],.09,.04],hit:['sawtooth',[220,55],.3,.08],crash:['sawtooth',[300,40],.6,.09],up:['square',[523,659,784,1047],.5,.05],click:['square',[660],.05,.03],buy:['square',[440,880],.15,.05],hook:['triangle',[300,520],.12,.08],ok:['square',[784,1047,1319],.3,.05],flip:['square',[523,784,1047],.25,.05],bar:['triangle',[400,800],.15,.07],no:['square',[200,150],.15,.05]}[n];if(!d)return;
 const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type=d[0];o.connect(gn);gn.connect(AC.destination);const f=d[1];
 if(f.length==2){o.frequency.setValueAtTime(f[0],t);o.frequency.exponentialRampToValueAtTime(f[1],t+d[2])}else f.forEach((v,i)=>o.frequency.setValueAtTime(v,t+i*d[2]/f.length));
 gn.gain.setValueAtTime(d[3],t);gn.gain.exponentialRampToValueAtTime(.0001,t+d[2]);o.start(t);o.stop(t+d[2]+.02)}
