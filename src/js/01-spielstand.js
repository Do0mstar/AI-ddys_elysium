/* ---------- Spielstand ---------- */
const KEY='vom-schrott-zum-mond-v1';
const AVD={name:'Funke',skin:0,hair:0,hc:0,face:0,top:1,tc:0,legs:0,lc:7,acc:1,ac:3};
const fresh=()=>({lvl:1,xp:0,coins:0,found:0,u:{},best:[0,0,0],bestD:0,seen:[],inv:[],crates:0,dmd:[],dsec:[],av:Object.assign({},AVD),mute:false,started:false,gsk:0});
let S=fresh();
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&typeof d==='object'){S=Object.assign(fresh(),d);S.av=Object.assign({},AVD,d.av||{});S.u=Object.assign({},d.u||{})}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const uv=id=>S.u[id]||0;
const need=l=>40+30*l;
