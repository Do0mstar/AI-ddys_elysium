/* ---------- UI ---------- */
let uiAct={};
// Zurück/Abbrechen-Buttons aus dem Scrollbereich in eine feste Fußleiste des Panels holen
function pinBack(){const pn=ui.querySelector('.panel');if(!pn||pn.classList.contains('shop'))return;
 const pin=pn.querySelector('.pin'),bs=pin?[...pin.children]:[...pn.querySelectorAll('button')].filter(b=>b.classList.contains('zur')||/^(Zurück|Abbrechen)$/.test(b.textContent.trim()));if(!bs.length)return;
 const ft=document.createElement('div');ft.className='pfoot';if(pin)ft.style.flexWrap='wrap';for(const b of bs){const par=b.parentElement;ft.appendChild(b);if(par!==pn&&!par.children.length&&!par.textContent.trim())par.remove()}pn.appendChild(ft)}
let uiKey='';function setUI(html,cls=''){const m=html.match(/<h2>(.*?)<\/h2>/),k=cls+'|'+(m?m[1]:html.slice(0,40));ui.className=cls+(k!==uiKey?' an':'');uiKey=k;ui.innerHTML=html;pinBack();const f=ui.querySelector('[data-f]')||ui.querySelector('button:not(:disabled)');if(f&&mode!=='bike'&&mode!=='drone'&&mode!=='fly'&&mode!=='glide')f.focus({preventScroll:true})}
ui.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;snd('click');const f=uiAct[b.dataset.a];if(f)f(b.dataset.v)});
const A=(name,fn)=>uiAct[name]=fn;
// Knopf nur mit Symbol: Name steht in aria-label und als Tooltip (title)
const ib=(a,ico,label,cls='g',x='')=>`<button class="b ib ${cls}" data-a="${a}" aria-label="${esc(label)}" title="${esc(label)}" ${x}>${icoImg(ico)}</button>`;

function showTitle(){if(mode!=='title')titleT0=T;mode='title';setTouch('');
 setUI(`<div class="panel col" style="align-self:flex-end;margin-bottom:4%;text-align:center">${ib('start',S.started?'weiter':'spiegel',S.started?'Weiterspielen':'Neues Spiel: Baue zuerst deine Figur','big','data-f')}</div>`)}
A('start',()=>{if(touchy)goFS();if(S.started)showHub();else showEditor()});
let pseudoFS=false,fsTried=false;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const setFsCls=()=>document.documentElement.classList.toggle('fs',!!fsEl()||pseudoFS);
const goFS=()=>{fsTried=true;pseudoFS=true;setFsCls();window.scrollTo(0,1);try{const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen;if(fsEl()||!rq)return;const r=rq.call(d,{navigationUI:'hide'});const lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}};if(r&&r.then)r.then(lock).catch(()=>{});else lock()}catch(e){}};
const touchy=matchMedia('(pointer:coarse)').matches;
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,setFsCls));
document.getElementById('rot').addEventListener('click',goFS);
scr.addEventListener('pointerup',()=>{if(touchy&&!fsTried&&!fsEl())goFS()});
A('fs',()=>{if(fsEl()||pseudoFS){pseudoFS=false;try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}setFsCls()}else goFS()});


/* Figuren-Editor */
let edSel=null;
function showEditor(){const op=ui.querySelector('.panel'),sy=mode==='editor'&&op?op.scrollTop:0;mode='editor';setTouch('');const a=S.av;
 const cyc=(k,label,ic)=>{const p=PARTS[k][a[k]];return `<span title="${label}">${icoImg(ic)}<span class="sr">${label}</span></span><div class="cyc"><button class="b g" data-a="cyc" data-v="${k}:-1" aria-label="${label} zurück">&lt;</button><span>${esc(p[0])}</span><button class="b g" data-a="cyc" data-v="${k}:1" aria-label="${label} weiter">&gt;</button></div>`};
 const sw=(k,list)=>`<div class="sw">${list.map((c,i)=>`<button style="background:${c}" data-a="col" data-v="${k}:${i}" aria-pressed="${a[k]==i}" aria-label="Farbe ${i+1}"></button>`).join('')}</div>`;
 const locked=Object.values(PARTS).flat().filter(p=>!partOk(p)).map(p=>`${p[0]} (${partReq(p)})`);
 setUI(`<div class="panel side"><h2>Der Spiegel</h2><div class="ed">
 <span title="Name">${icoImg('stift')}<span class="sr">Name</span></span><input id="nm" maxlength="12" value="${esc(a.name)}" aria-label="Name">
 ${cyc('hair','Haare','haare')}${sw('hc',HAIRC)}${cyc('face','Gesicht','gesicht')}${cyc('top','Oberteil','anziehen')}${sw('tc',CLOTH)}${cyc('legs','Hose','hose')}${sw('lc',CLOTH)}${cyc('acc','Extra','extra')}${sw('ac',CLOTH)}<span title="Haut">${icoImg('haut')}<span class="sr">Haut</span></span>${sw('skin',SKIN).replace('class="sw"','class="sw" style="grid-column:2"')}
 </div>${locked.length?`<p class="dim rl" style="margin-top:.8em" title="Noch gesperrt: ${esc(locked.join(', '))}">${icoImg('schloss')}<span>${locked.length}</span><span class="sr">Noch gesperrt: ${esc(locked.join(', '))}</span></p>`:''}
 <div class="row pin" style="margin-top:.8em">${ib('edok','haken','Fertig','')}${ib('edrnd','wuerfel','Zufall')}<button class="b t ib" data-a="ward" aria-label="Garderobe" title="Garderobe">${icoImg('buegel')}${S.crates?`<span class="dot" title="Kisten">${S.crates}</span>`:''}</button></div></div>`,'right');
 const nm=document.getElementById('nm');nm.addEventListener('input',()=>{S.av.name=nm.value.trim().slice(0,12)||'Funke';save()});
 const np=ui.querySelector('.panel');if(np)np.scrollTop=sy;
 if(edSel){const b=ui.querySelector(`[data-v="${edSel}"]`);if(b)b.focus({preventScroll:true})}}
A('cyc',v=>{const[k,d]=v.split(':');const L_=PARTS[k];let i=S.av[k];for(let n=0;n<L_.length;n++){i=(i+ +d+L_.length)%L_.length;if(partOk(L_[i]))break}S.av[k]=i;save();edSel=v;showEditor()});
A('col',v=>{const[k,i]=v.split(':');S.av[k]=+i;save();edSel=v;showEditor()});
A('edrnd',()=>{const a=S.av;for(const k in PARTS){const ok=PARTS[k].map((p,i)=>partOk(p)?i:-1).filter(i=>i>=0);a[k]=ok[Math.random()*ok.length|0]}a.hc=Math.random()*HAIRC.length|0;a.tc=Math.random()*CLOTH.length|0;a.lc=Math.random()*CLOTH.length|0;a.ac=Math.random()*CLOTH.length|0;a.skin=Math.random()*SKIN.length|0;save();edSel='edrnd';showEditor()});
A('edok',()=>{edSel=null;if(!S.started){S.started=true;save();playStories([0,1],showHub)}else showHub()});

/* Garderobe + Kisten */
let wardSl='k',CRT=null;
function showWardrobe(sl){if(sl)wardSl=sl;const op=ui.querySelector('.wg'),sy=mode==='editor'&&op?op.parentElement.scrollTop:0;mode='editor';setTouch('');S.inv=S.inv||[];S.av.wear=S.av.wear||{};
 const items=S.inv.map(itemGen).filter(it=>it.sl==wardSl).sort((a,b)=>b.rar-a.rar||a.name.localeCompare(b.name)),worn=S.av.wear[wardSl],wi=worn!=null?itemGen(worn):null;
 setUI(`<div class="panel side"><h2>Garderobe</h2>
 <div class="row">${S.crates?`<button class="b ib" data-a="crOpen" data-f aria-label="Kiste öffnen" title="Kiste öffnen">${icoImg('kiste')}<span>${S.crates}</span></button>`:`<span class="dim rl" title="Rostige Kisten findest du in den Minispielen.">${icoImg('kiste')}<span>←</span>${icoImg('rad')}${icoImg('drohne')}${icoImg('h3')}${icoImg('rtank')}</span>`}</div>
 <nav class="tabs">${['k','h','r','b'].map(k=>`<button class="b tab" style="--bc:var(--teal)" data-a="ward" data-v="${k}" aria-pressed="${k==wardSl}" title="${SLOTN[k]}" aria-label="${SLOTN[k]}">${icoImg({k:'kopf',h:'hals',r:'ruecken',b:'klingel'}[k])}${S.inv.filter(q=>itemGen(q).sl==k).length}</button>`).join('')}<button class="b tab" style="--bc:var(--teal)" data-a="ward" data-v="g" aria-pressed="${wardSl=='g'}" title="Gleiter" aria-label="Gleiter">${icoImg('h3')}</button></nav>
 ${wardSl=='g'?`<div class="wg">${GLK.map((k,i)=>{const ok=!k.req||S.u.ely;return `<button class="wi" data-a="gsk" data-v="${i}" aria-pressed="${glSkin()==i}" ${ok?'':'disabled'} style="--rc:var(--teal)" title="${esc(k.d)}"><img src="${glIcon(i)}" alt="" style="object-fit:contain"><span>${esc(k.n)}<br><small class="dim">${ok?esc(k.d):'Gesperrt: '+esc(k.req)}</small></span></button>`}).join('')}</div>`:items.length?`<div class="wg">${items.map(it=>`<button class="wi" data-a="wear" data-v="${it.seed}" aria-pressed="${it.seed===worn}" style="--rc:${RAR[it.rar][1]}" title="${esc(itemDesc(it))}"><img src="${itemIcon(it.seed)}" alt=""><span>${esc(it.name)}<br><small class="dim">${RAR[it.rar][0]}</small></span></button>`).join('')}</div>`:`<p class="dim rl" title="Noch nichts für ${SLOTN[wardSl]}">${icoImg({k:'kopf',h:'hals',r:'ruecken',b:'klingel'}[wardSl])}<span>0</span></p>`}
 <div class="row">${wi&&wardSl!='g'?`${ib('unwear','ablegen','Ablegen')}<button class="b r ib" data-a="scrap" data-v="${wi.seed}" aria-label="Verschrotten für ${[5,15,40,150][wi.rar]} Münzen" title="Verschrotten">${icoImg('muell')}<img class="ii" src="${coinIco()}" alt="">+${[5,15,40,150][wi.rar]}</button>`:''}${ib('mirror','zurueck','Zurück','g zur')}</div></div>`,'right');
 const np=ui.querySelector('.panel');if(np)np.scrollTop=sy}
A('ward',v=>showWardrobe(v));
A('wear',v=>{const sd=+v,it=itemGen(sd);S.av.wear=S.av.wear||{};if(it.sl=='b')bellSnd(it.snd);if(S.av.wear[it.sl]===sd)delete S.av.wear[it.sl];else S.av.wear[it.sl]=sd;save();showWardrobe(it.sl)});
A('gsk',v=>{S.gsk=+v;save();snd('click');showWardrobe('g')});
const glIcon=i=>mk(120,60,()=>{const q=[1,0,0,0,0],fn=i?glBat:glBig;g.drawImage(fn(q,false,0,0),0,0);g.drawImage(fn(q,false,0,1),0,0)}).toDataURL();
A('unwear',()=>{delete S.av.wear[wardSl];save();showWardrobe()});
A('scrap',v=>{const sd=+v,it=itemGen(sd);S.inv=S.inv.filter(q=>q!==sd);if(S.av.wear[it.sl]===sd)delete S.av.wear[it.sl];S.coins+=[5,15,40,150][it.rar];save();snd('buy');showWardrobe()});
function openCrate(){if(!S.crates)return showWardrobe();S.crates--;S.inv=S.inv||[];const seed=((Math.random()*2147483647)|0)*(Math.random()<.25?-1:1)||1;S.inv.push(seed);save();CRT={t0:T,seed,it:itemGen(seed),shown:false};mode='crate';setTouch('');setUI('');snd('click')}
A('crOpen',openCrate);A('crNext',openCrate);
A('crWear',()=>{if(!CRT)return;S.av.wear=S.av.wear||{};S.av.wear[CRT.it.sl]=CRT.seed;save();snd('ok');showWardrobe(CRT.it.sl)});
A('crWard',()=>showWardrobe(CRT?CRT.it.sl:null));
cv.closest('.scr').addEventListener('pointerdown',()=>{if(mode==='crate'&&CRT&&!CRT.shown&&T-CRT.t0<1.4)CRT.t0=T-1.4});
function sceneCrate(t){const c=CRT;if(!c)return;const lt=t-c.t0,it=c.it,rc=RAR[it.rar][1];wsBG(t);P(0,0,W,H,'rgba(10,6,4,.55)');
 const cx=160,cy=150;
 if(lt<1.4){const k=lt/1.4,sh=Math.round(Math.sin(lt*(20+k*30))*k*3);
  if(it.rar>0&&k>.5){g.globalAlpha=(k-.5)*.8;P(cx-22+sh,cy-24,44,1,rc);P(cx-22+sh,cy-14,44,1,rc);g.globalAlpha=1}
  crateBox(cx+sh,cy,0);return}
 const f=Math.min(1,(lt-1.4)/.3);
 // Strahlen
 g.save();g.translate(cx,cy-46);g.rotate(t*.6);g.globalAlpha=.25+.1*it.rar;for(let i=0;i<10;i++){g.rotate(TAU/10);g.fillStyle=rc;g.beginPath();g.moveTo(0,0);g.lineTo(-6,-140);g.lineTo(6,-140);g.fill()}g.restore();g.globalAlpha=1;
 if(lt<1.6){g.globalAlpha=1-(lt-1.4)/.2;P(0,0,W,H,'#fff8e8');g.globalAlpha=1}
 crateBox(cx,cy,1,lt-1.4);
 if(it.sl=='b'){bellDraw(cx,cy-40-f*6,it,t,lt<2.6?1:0,4);if(!c.rang&&lt>1.5){c.rang=1;bellSnd(it.snd)}}else{const a=Object.assign({},S.av,{wear:Object.assign({},S.av.wear||{},{[it.sl]:c.seed})});g.save();g.translate(cx,cy-20-f*6);g.scale(3,3);avatar(0,0,a,t);g.restore()}
 if(it.rar==3)for(let i=0;i<24;i++){const q=(lt*.5+hash(i))%1;P(cx-120+hash(i*7)*240,q*H,2,2,IPAL[i%IPAL.length])}
 TX(RAR[it.rar][0].toUpperCase(),cx,10,rc,'center',8);
 if(!c.shown&&lt>1.8){c.shown=true;snd(it.rar>=2?'up':'buy');
  setUI(`<div class="panel col" style="text-align:center;max-width:70%"><h2 style="color:${rc};margin-bottom:.3em">${esc(it.name)}</h2><p class="dim">${esc(SLOTN[it.sl])} · ${esc(itemDesc(it))}</p><div class="row" style="justify-content:center;margin-top:.5em">${ib('crWear','anziehen','Anziehen','t','data-f')}${S.crates?`<button class="b ib" data-a="crNext" aria-label="Nächste Kiste" title="Nächste Kiste">${icoImg('kiste')}<span>${S.crates}</span></button>`:''}${ib('crWard','buegel','Garderobe')}</div></div>`,'bottom')}}
function crateBox(x,y,open,ot=0){const o='#2a1608',w='#8a5a30',d='#6a4220',m='#9aa0aa',r='#b0602a';
 P(x-23,y-27,46,28,o);P(x-22,y-26,44,26,w);for(let k=0;k<4;k++)P(x-22,y-20+k*6,44,1,d);P(x-22,y-26,4,26,m);P(x+18,y-26,4,26,m);P(x-22,y-26,44,2,m);
 for(const yy of[y-23,y-5])for(const xx of[x-21,x+19])px(xx,yy,'#e8e0d8');P(x-3,y-20,6,6,o);P(x-2,y-19,4,4,'#d8a845');px(x,y-17,o);
 for(let i=0;i<6;i++)P(x-20+hash(i)*38,y-24+hash(i+3)*20,2+hash(i+5)*3,1,r);
 if(!open){P(x-25,y-31,50,5,o);P(x-24,y-30,48,3,w);P(x-24,y-30,48,1,m)}
 else{const ly=y-31-Math.min(60,ot*260),la=ot*8;g.save();g.translate(x-30-ot*80,ly);g.rotate(-la);P(-25,-2,50,5,o);P(-24,-1,48,3,w);P(-24,-1,48,1,m);g.restore()}}

/* Story */
let ST=null,sceneT=0;
function playStories(list,done){if(!list.length)return done();showStory(list[0],()=>playStories(list.slice(1),done))}
function showStory(i,after){mode='story';setTouch('');sceneT=0;ST={i,l:0,n:0,lt:0,after};if(SCN[i].silent){setUI(`<button class="pz" data-a="skipStory">überspringen &gt;&gt;</button>`,'top');return}setUI(`<div class="panel story" role="button" aria-label="Weiter"><span class="gold">${esc(SCN[i].name)}</span><p id="stx"></p><span class="more">weiter &gt;</span></div>`,'bottom')}
function storyLine(){return SCN[ST.i].lines[ST.l].replace('{n}',S.av.name)}
function skipStory(){if(!ST)return;ST.l=SCN[ST.i].lines.length-1;ST.n=0;storyNext()}
function storyNext(){if(!ST)return;const s=storyLine();if(ST.n<s.length){ST.n=s.length;return}ST.l++;ST.n=0;ST.lt=0;snd('click');if(ST.l>=SCN[ST.i].lines.length){if(!S.seen.includes(ST.i))S.seen.push(ST.i);save();const f=ST.after;ST=null;f()}}

/* Hub */
function affordable(){return U.filter(u=>{const st=uv(u.id);return st<u.c.length&&reqs(u,st).every(q=>q[0])&&S.coins>=price(u,st)}).length}
// Nächstes Ziel als Symbolkette; der ausgeschriebene Satz steht im Tooltip
function hubGoal(){const b=Math.max(...S.best),I=icoImg,C=`<img class="ii" src="${coinIco()}" alt="">`,ar='<span class="ar">→</span>';let t='',h='';
 if(!uv('drohne')){if(b<300){t=`Nächstes Ziel: ${300-b} m weiter fahren (Rekord ${b} / 300 m), dann die Drohne bauen.`;h=`${I('rad')}<span>${b}/300 m</span>${ar}${I('werk')}${I('drohne')}`}
  else{t='Nächstes Ziel: Die Drohne in der Werkstatt bauen.';h=`${I('werk')}${I('drohne')}`}}
 else if(!uv('h1')){t='Nächstes Ziel: Das Gleiter-Gestell in der Werkstatt bauen.';h=`${I('werk')}${I('h1')}`}
 else if(!uv('ely')){const q=glNext();
  if(!q){t=`Nächstes Ziel: Mit dem Gleiter bis Elysium fliegen (${GYE/10} m hoch).`;h=`${I('h3')}${I('hoehe')}<span>${GYE/10} m</span>${ar}${I('ely')}`}
  else{t=`Nächstes Ziel: Gleiter-Teil ${q.k}/5, ${q.n} (Elysium braucht alle 5). `+(q.miss.length?`Fehlt noch: ${q.miss.join(', ')}.`:S.coins>=q.cost?'Jetzt in der Werkstatt bauen!':`Noch ${q.cost-S.coins} Münzen sparen.`);
   h=`${I(q.u.id)}<span>${q.k}/5</span>${ar}`+(q.miss.length?`${I('schloss')}<span>${q.miss.length}</span>`:S.coins>=q.cost?I('werk'):`${C}<span class="gold">${q.cost-S.coins}</span>${ar}${I('werk')}`);
   if(q.parts){t+=' Seltene Teile: im Lieferdienst versteckt und bei weiten Gleitflügen.';h+=` ${I('teil')}${I('drohne')}${I('h3')}`}}}
 else if(!S.u.mond){t='Nächstes Ziel: Mit der Rakete zum Mond.';h=`${I('rtank')}${ar}${I('mond')}`}
 return t?`<div class="goalI" title="${esc(t)}">${I('ende')}${h}<span class="sr">${esc(t)}</span></div>`:''}
// Hub: Symbol-Fähnchen stehen direkt an den Dingen in der Szene (Koordinaten im 320×180-Bild)
const HUBAT=(x,y)=>`left:${x/W*100}%;top:${y/H*100}%`;
const hubBadge=(a,ico,label,x,y,cls='',extra='')=>`<button class="b bdg ${cls}" data-a="${a}" style="${HUBAT(x,y)}" aria-label="${esc(label)}" title="${esc(label)}">${ico}${extra}</button>`;
const hubLock=(ico,label,x,y,v)=>`<button class="b bdg lk" data-a="shop" data-v="${v}" style="${HUBAT(x,y)}" aria-label="${esc(label)}" title="${esc(label)}">${ico}<img class="lock" src="${icon('schloss')}" alt=""></button>`;
function showHub(){mode='hub';setTouch('');R=null;const n=need(S.lvl),hp=['h1','h2','h3','h4','h5'].filter(uv).length,af=affordable(),I=icoImg;
 setUI(`<div class="inw"><h2 class="sr">Hub</h2>
 ${hubBadge('shop',I('werk'),'Werkstatt'+(af?`: ${af} Upgrade${af>1?'s':''} bezahlbar`:''),14,84,'',af?`<span class="dot">${af}</span>`:'').replace('data-a="shop"','data-a="shop" data-v="0"')}
 ${hubBadge('tracks',I('rad'),`Fahrrad fahren (Rekord ${Math.max(...S.best)} m)`,60,133,'r')}
 ${uv('drohne')?hubBadge('drone',I('drohne'),`Lieferdienst (Rekord ${S.bestD||0} Aufträge)`,40,64,'t'):hubLock(I('drohne'),'Drohne kaputt: in der Werkstatt reparieren',108,138,1)}
 ${uv('h1')?hubBadge('heli',I('h3'),uv('ely')?`Gleitflug (Rekord ${S.bestGd||0} m)`:'Gleitflug Richtung Elysium',112,88):hubLock(I('h1'),'Noch kein Gleiter gebaut: Gestell in der Werkstatt bauen',168,138,2)}
 ${uv('ely')?hubBadge('rocket',I('rtank'),S.u.mond?'Rakete zum Mond: gelandet!':`Rakete zum Mond (Rekord ${S.bestR||0} %)`,152,62,'r'):''}
 <div class="hudtop">
  <div class="st"><span class="lv" title="Level ${S.lvl}">${I('stern')}${S.lvl}</span><span>${esc(S.av.name)}</span></div>
  <div class="xpb" title="${S.xp} von ${n} XP">${I('xp')}<span class="bar" role="img" aria-label="${S.xp} von ${n} XP"><i style="width:${S.xp/n*100}%"></i></span></div>
  <div class="st"><span class="gold" title="Münzen"><img class="ii" src="${coinIco()}" alt="">${S.coins}</span><span class="teal" title="Seltene Teile">${I('teil')}${S.found}</span>${uv('drohne')?`<span title="Gleiter: ${hp} von 5 Teilen">${I('h3')}<span class="pips">${[0,1,2,3,4].map(i=>`<i class="${i<hp?'on':''}"></i>`).join('')}</span></span>`:''}</div>
  ${hubGoal()}
 </div>
 ${hubBadge('mirror',I('spiegel'),'Spiegel',210,120,'g')}${hubBadge('mute',I(S.mute?'tonaus':'tonan'),S.mute?'Ton an':'Ton aus',236,128,'g')}${hubBadge('slist',I('story'),'Story',274,98,'g')}
 <div class="dock">${ib('fs','voll','Vollbild')}${ib('reset','muell','Spielstand löschen')}</div></div>`,'')}
A('mirror',showEditor);A('mute',()=>{S.mute=!S.mute;save();showHub()});
A('reset',()=>{setUI(`<div class="panel col" style="text-align:center"><h2>Spielstand löschen?</h2><p>Level, Münzen, Upgrades und Figur sind dann weg.</p><div class="row" style="justify-content:center"><button class="b r" data-a="reset2">Ja, löschen</button><button class="b g" data-a="hub" data-f>Abbrechen</button></div></div>`)});
A('reset2',()=>{S=fresh();save();showTitle()});A('hub',showHub);
A('slist',()=>{setUI(`<div class="panel col"><h2>Story</h2><div class="sl">${SCN.map((s,i)=>S.seen.includes(i)?`<button class="b g" data-a="sone" data-v="${i}"><span>${i+1}</span>${esc(s.name)}</button>`:`<button class="b g" disabled><span>${i+1}</span>???</button>`).join('')}</div><button class="b" data-a="hub" data-f>Zurück</button></div>`)});
A('sone',v=>showStory(+v,showHub));

/* Strecken */
const TR=[
 {n:'Schrotthügel',mult:1,amp:1,oil:.06,seed:1.3,sky:['#3b2a3a','#7a4a3a','#c87a4a','#e8a060'],gr:['#b0703a','#6b4630','#4a3020'],hl:['#5a3a30','#4a2f28']},
 {n:'Schrottwerk',mult:1.5,amp:1.3,oil:.1,seed:4.1,sky:['#1f1a2a','#4a3a4a','#8a5a4a','#c8784a'],gr:['#9aa0aa','#5a5f70','#2f3140'],hl:['#3a3440','#2a2630']},
 {n:'Ölsee',mult:2,amp:1.6,oil:.3,seed:7.7,sky:['#10141f','#2a2f4a','#4a5a6a','#8a9a8a'],gr:['#6a7a3a','#3a3a2a','#1f1f18'],hl:['#2a3038','#1f242a']}
];
const trOk=i=>i==0||uv('strecke')>=i;
A('tracks',()=>{mode='hub';setUI(`<div class="panel side"><h2>Strecke wählen</h2>${TR.map((t,i)=>`<div class="card ${trOk(i)?'':'lock'}"><b>${esc(t.n)}</b><div class="row"><span class="rl gold" title="Münzen x${t.mult}"><img class="ii" src="${coinIco()}" alt="">×${t.mult}</span><span class="rl" title="Rekord">${icoImg('pokal')}${S.best[i]} m</span>${trOk(i)?ib('ride','weiter','Losfahren','r',`data-v="${i}" ${i==0?'data-f':''}`):`<span class="rl red" title="Freischalten: Neue Strecken ${'I'.repeat(i)} in der Werkstatt">${icoImg('schloss')}${icoImg('werk')}${'I'.repeat(i)}</span>`}</div></div>`).join('')}${ib('hub','zurueck','Zurück','g zur')}</div>`,'right')});

cv.addEventListener('pointermove',e=>{if(mode!=='hub'){cv.style.cursor='';return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;cv.style.cursor=HUBHIT.some(h=>h.ok()&&x>=h.r[0]&&x<h.r[0]+h.r[2]&&y>=h.r[1]&&y<h.r[1]+h.r[3])?'pointer':''});
// Tippflächen im Bild: Hütte, Fahrrad, Drohne, Gleiter, Startrampe
const HUBHIT=[{a:'shop',v:0,r:[0,86,72,40],ok:()=>1},{a:'tracks',r:[44,134,32,18],ok:()=>1},{a:'drone',r:[28,64,26,18],ok:()=>uv('drohne')},{a:'shop',v:1,r:[96,136,26,18],ok:()=>!uv('drohne')},{a:'shop',v:2,r:[138,124,60,30],ok:()=>!uv('h1')},{a:'heli',r:[86,86,96,40],ok:()=>uv('h1')},{a:'rocket',r:[112,60,44,40],ok:()=>uv('ely')},{a:'mirror',r:[200,122,18,32],ok:()=>1},{a:'mute',r:[224,124,24,30],ok:()=>1},{a:'slist',r:[246,100,56,52],ok:()=>1}];
cv.closest('.scr').addEventListener('pointerdown',e=>{if(mode!=='hub')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;const hit=HUBHIT.find(h=>h.ok()&&x>=h.r[0]&&x<h.r[0]+h.r[2]&&y>=h.r[1]&&y<h.r[1]+h.r[3]);if(hit&&!(x<38&&y>134)){snd('click');return uiAct[hit.a](hit.v)}if(x>0&&x<38&&y>134&&y<156){catWob=T;snd('hook');const n=performance.now();catTaps=catTaps.filter(q=>n-q<2500);catTaps.push(n);if(catTaps.length>=5){catTaps=[];showCheats()}}});
A('ride',v=>startBike(+v));