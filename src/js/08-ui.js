/* ---------- UI ---------- */
let uiAct={};
// Zurück/Abbrechen-Buttons aus dem Scrollbereich in eine feste Fußleiste des Panels holen
function pinBack(){const pn=ui.querySelector('.panel');if(!pn||pn.classList.contains('shop'))return;
 const pin=pn.querySelector('.pin'),bs=pin?[...pin.children]:[...pn.querySelectorAll('button')].filter(b=>/^(Zurück|Abbrechen)$/.test(b.textContent.trim()));if(!bs.length)return;
 const ft=document.createElement('div');ft.className='pfoot';if(pin)ft.style.flexWrap='wrap';for(const b of bs){const par=b.parentElement;ft.appendChild(b);if(par!==pn&&!par.children.length&&!par.textContent.trim())par.remove()}pn.appendChild(ft)}
let uiKey='';function setUI(html,cls=''){const m=html.match(/<h2>(.*?)<\/h2>/),k=cls+'|'+(m?m[1]:html.slice(0,40));ui.className=cls+(k!==uiKey?' an':'');uiKey=k;ui.innerHTML=html;pinBack();const f=ui.querySelector('[data-f]')||ui.querySelector('button:not(:disabled)');if(f&&mode!=='bike'&&mode!=='drone'&&mode!=='fly'&&mode!=='glide')f.focus({preventScroll:true})}
ui.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;snd('click');const f=uiAct[b.dataset.a];if(f)f(b.dataset.v)});
const A=(name,fn)=>uiAct[name]=fn;

function showTitle(){if(mode!=='title')titleT0=T;mode='title';setTouch('');
 setUI(`<div class="panel col" style="align-self:flex-end;margin-bottom:4%;text-align:center"><button class="b" data-a="start" data-f>${S.started?'Weiterspielen':'Neues Spiel'}</button>${S.started?'':'<span class="dim">Baue dir zuerst deine Figur.</span>'}</div>`)}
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
 const cyc=(k,label)=>{const p=PARTS[k][a[k]];return `<span>${label}</span><div class="cyc"><button class="b g" data-a="cyc" data-v="${k}:-1" aria-label="${label} zurück">&lt;</button><span>${esc(p[0])}</span><button class="b g" data-a="cyc" data-v="${k}:1" aria-label="${label} weiter">&gt;</button></div>`};
 const sw=(k,list)=>`<div class="sw">${list.map((c,i)=>`<button style="background:${c}" data-a="col" data-v="${k}:${i}" aria-pressed="${a[k]==i}" aria-label="Farbe ${i+1}"></button>`).join('')}</div>`;
 const locked=Object.values(PARTS).flat().filter(p=>!partOk(p)).map(p=>`${p[0]} (${partReq(p)})`);
 setUI(`<div class="panel side"><h2>Der Spiegel</h2><div class="ed">
 <span>Name</span><input id="nm" maxlength="12" value="${esc(a.name)}" aria-label="Name">
 ${cyc('hair','Haare')}${sw('hc',HAIRC)}${cyc('face','Gesicht')}${cyc('top','Oberteil')}${sw('tc',CLOTH)}${cyc('legs','Hose')}${sw('lc',CLOTH)}${cyc('acc','Extra')}${sw('ac',CLOTH)}<span>Haut</span>${sw('skin',SKIN).replace('class="sw"','class="sw" style="grid-column:2"')}
 </div>${locked.length?`<p class="dim" style="margin-top:.8em">Noch gesperrt: ${esc(locked.join(', '))}</p>`:''}
 <div class="row pin" style="margin-top:.8em"><button class="b" data-a="edok">Fertig</button><button class="b g" data-a="edrnd">Zufall</button><button class="b t" data-a="ward">Garderobe${S.crates?` (${S.crates} Kiste${S.crates>1?'n':''})`:''}</button></div></div>`,'right');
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
 <div class="row">${S.crates?`<button class="b" data-a="crOpen" data-f>Kiste öffnen (${S.crates})</button>`:`<span class="dim">Rostige Kisten findest du in den Minispielen.</span>`}</div>
 <nav class="tabs">${['k','h','r','b'].map(k=>`<button class="b tab" style="--bc:var(--teal)" data-a="ward" data-v="${k}" aria-pressed="${k==wardSl}">${SLOTN[k]} (${S.inv.filter(q=>itemGen(q).sl==k).length})</button>`).join('')}<button class="b tab" style="--bc:var(--teal)" data-a="ward" data-v="g" aria-pressed="${wardSl=='g'}">Gleiter</button></nav>
 ${wardSl=='g'?`<div class="wg">${GLK.map((k,i)=>{const ok=!k.req||S.u.ely;return `<button class="wi" data-a="gsk" data-v="${i}" aria-pressed="${glSkin()==i}" ${ok?'':'disabled'} style="--rc:var(--teal)" title="${esc(k.d)}"><img src="${glIcon(i)}" alt="" style="object-fit:contain"><span>${esc(k.n)}<br><small class="dim">${ok?esc(k.d):'Gesperrt: '+esc(k.req)}</small></span></button>`}).join('')}</div>`:items.length?`<div class="wg">${items.map(it=>`<button class="wi" data-a="wear" data-v="${it.seed}" aria-pressed="${it.seed===worn}" style="--rc:${RAR[it.rar][1]}" title="${esc(itemDesc(it))}"><img src="${itemIcon(it.seed)}" alt=""><span>${esc(it.name)}<br><small class="dim">${RAR[it.rar][0]}</small></span></button>`).join('')}</div>`:`<p class="dim">Noch nichts für ${SLOTN[wardSl]}.</p>`}
 <div class="row">${wi&&wardSl!='g'?`<button class="b g" data-a="unwear">Ablegen</button><button class="b r" data-a="scrap" data-v="${wi.seed}">Verschrotten (+${[5,15,40,150][wi.rar]} Münzen)</button>`:''}<button class="b g" data-a="mirror">Zurück</button></div></div>`,'right');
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
  setUI(`<div class="panel col" style="text-align:center;max-width:70%"><h2 style="color:${rc};margin-bottom:.3em">${esc(it.name)}</h2><p class="dim">${esc(SLOTN[it.sl])} · ${esc(itemDesc(it))}</p><div class="row" style="justify-content:center;margin-top:.5em"><button class="b t" data-a="crWear" data-f>Anziehen</button>${S.crates?`<button class="b" data-a="crNext">Nächste Kiste (${S.crates})</button>`:''}<button class="b g" data-a="crWard">Garderobe</button></div></div>`,'bottom')}}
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
function hubGoal(){const b=Math.max(...S.best);let t='';
 if(!uv('drohne'))t=b<300?`Nächstes Ziel: ${300-b} m weiter fahren (Rekord ${b} / 300 m), dann die Drohne bauen.`:'Nächstes Ziel: Die Drohne in der Werkstatt bauen.';
 else if(!uv('h1'))t='Nächstes Ziel: Das Gleiter-Gestell in der Werkstatt bauen.';
 else if(!uv('ely')){const q=glNext();
  if(!q)t=`Nächstes Ziel: Mit dem Gleiter bis Elysium fliegen (${GYE/10} m hoch).`;
  else{t=`Nächstes Ziel: Gleiter-Teil ${q.k}/5, ${esc(q.n)} (Elysium braucht alle 5). `+(q.miss.length?`Fehlt noch: ${esc(q.miss.join(', '))}.`:S.coins>=q.cost?'Jetzt in der Werkstatt bauen!':`Noch ${q.cost-S.coins} Münzen sparen.`);
   if(q.parts)t+=' Seltene Teile: im Lieferdienst versteckt und bei weiten Gleitflügen.'}}
 else if(!S.u.mond)t='Nächstes Ziel: Mit der Rakete zum Mond.';
 return t?`<div class="goal">${t}</div>`:''}
function showHub(){mode='hub';setTouch('');R=null;const n=need(S.lvl),hp=['h1','h2','h3','h4','h5'].filter(uv).length;
 setUI(`<div class="panel side hubp"><div class="stats">
 <div class="row"><span>${esc(S.av.name)} · Level ${S.lvl}</span></div>
 <div class="row"><span class="bar" role="img" aria-label="${S.xp} von ${n} XP"><i style="width:${S.xp/n*100}%"></i></span><span class="dim">${S.xp}/${n} XP</span></div>
 <div class="row"><span class="gold">${S.coins} Münzen</span><span class="teal">${S.found} Teile</span>${uv('drohne')?`<span>Gleiter <span class="pips">${[0,1,2,3,4].map(i=>`<i class="${i<hp?'on':''}"></i>`).join('')}</span></span>`:''}</div></div>
 <div class="col">${hubGoal()}<button class="b r hb" data-a="tracks" data-f><img src="${icon('kette')}" alt=""><span>Fahrrad fahren<small>Rekord ${Math.max(...S.best)} m</small></span></button>
 ${uv('drohne')?`<button class="b t hb" data-a="drone"><img src="${icon('drohne')}" alt=""><span>Lieferdienst<small>Rekord ${S.bestD||0} Aufträge</small></span></button>`:`<button class="b t hb" disabled><img src="${icon('drohne')}" alt="" style="opacity:.4"><span>Lieferdienst<small>Drohne kaputt: in der Werkstatt reparieren</small></span></button>`}
 ${uv('h1')?`<button class="b hb" data-a="heli"><img src="${icon('h3')}" alt=""><span>Gleitflug<small>${uv('ely')?'Rekord '+(S.bestGd||0)+' m':'Richtung Elysium'}</small></span></button>`:`<button class="b hb" disabled><img src="${icon('h3')}" alt="" style="opacity:.4"><span>Gleitflug<small>Noch kein Gleiter gebaut</small></span></button>`}${uv('ely')?`<button class="b r hb" data-a="rocket"><img src="${icon('rtank')}" alt=""><span>Rakete zum Mond<small>${S.u.mond?'Gelandet!':'Rekord '+(S.bestR||0)+' %'}</small></span></button>`:''}
 <button class="b hb" data-a="shop" data-v="0"><img src="${icon('magnet')}" alt=""><span>Werkstatt${affordable()?`<small>${affordable()} Upgrade${affordable()>1?'s':''} bezahlbar</small>`:''}</span></button>
 <div class="row sm"><button class="b g" data-a="mirror">Spiegel</button><button class="b g" data-a="slist">Story</button><button class="b g" data-a="mute">Ton: ${S.mute?'aus':'an'}</button><button class="b g" data-a="fs">Vollbild</button><button class="b g" data-a="reset" aria-label="Spielstand löschen">Neu</button></div></div></div>`,'right')}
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
A('tracks',()=>{mode='hub';setUI(`<div class="panel side"><h2>Strecke wählen</h2>${TR.map((t,i)=>`<div class="card ${trOk(i)?'':'lock'}"><b>${esc(t.n)}</b><p class="dim">Münzen x${t.mult} · Rekord ${S.best[i]} m</p>${trOk(i)?`<button class="b r" data-a="ride" data-v="${i}" ${i==0?'data-f':''}>Losfahren</button>`:`<p class="red">Freischalten: Neue Strecken ${'I'.repeat(i)} in der Werkstatt</p>`}</div>`).join('')}<button class="b g" data-a="hub">Zurück</button></div>`,'right')});

cv.closest('.scr').addEventListener('pointerdown',e=>{if(mode!=='hub')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(x>0&&x<38&&y>134&&y<156){catWob=T;snd('hook');const n=performance.now();catTaps=catTaps.filter(q=>n-q<2500);catTaps.push(n);if(catTaps.length>=5){catTaps=[];showCheats()}}});
A('ride',v=>startBike(+v));