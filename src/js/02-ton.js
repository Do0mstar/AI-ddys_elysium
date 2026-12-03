/* ---------- Ton ---------- */
let AC=null;
const VIB={crash:[70,40,110],hit:50,flip:25,ok:[20,40,20],up:[30,30,30]};
function snd(n){try{if(VIB[n]&&navigator.vibrate)navigator.vibrate(VIB[n])}catch(e){}if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 const d={coin:['square',[988,1319],.09,.04],hit:['sawtooth',[220,55],.3,.08],crash:['sawtooth',[300,40],.6,.09],up:['square',[523,659,784,1047],.5,.05],click:['square',[660],.05,.03],buy:['square',[440,880],.15,.05],hook:['triangle',[300,520],.12,.08],ok:['square',[784,1047,1319],.3,.05],flip:['square',[523,784,1047],.25,.05],bar:['triangle',[400,800],.15,.07],no:['square',[200,150],.15,.05]}[n];if(!d)return;
 const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type=d[0];o.connect(gn);gn.connect(AC.destination);const f=d[1];
 if(f.length==2){o.frequency.setValueAtTime(f[0],t);o.frequency.exponentialRampToValueAtTime(f[1],t+d[2])}else f.forEach((v,i)=>o.frequency.setValueAtTime(v,t+i*d[2]/f.length));
 gn.gain.setValueAtTime(d[3],t);gn.gain.exponentialRampToValueAtTime(.0001,t+d[2]);o.start(t);o.stop(t+d[2]+.02)}
