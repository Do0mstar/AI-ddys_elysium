/* ---------- Ende eines Laufs ---------- */
function finish(){const r=R,klee=1+.15*uv('klee');let coins,xp,lines=[],rec=false;
 if(r.k=='bike'){const m=r.dist;coins=Math.round((r.coins+Math.floor(m/25))*r.T.mult*(1+.2*uv('korb'))*klee);xp=Math.floor(m/6)+r.flips*5+r.coins;
  if(m>S.best[r.tr]){S.best[r.tr]=m;rec=true}lines.push(`Strecke: ${m} m${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.flips)lines.push(`Saltos: ${r.flips}`)}
 else if(r.k=='glide'){const dm=Math.floor(Math.max(0,r.x)/10),hm=Math.floor(r.maxY/10);coins=Math.round((r.coins+Math.floor(dm/12)+Math.floor(hm/3))*klee);xp=Math.floor(dm/5)+hm+r.coins;S.found+=r.found;
  if(dm>(S.bestGd||0)){S.bestGd=dm;rec=true}if(hm>(S.bestG||0)){S.bestG=hm;rec=true}lines.push(`Weite: ${dm} m · Höhe: ${hm} m${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.found)lines.push(`<span class="teal">Seltene Teile: +${r.found}</span>`);
  r.after=[];if(r.win&&!S.u.ely){S.u.ely=1;coins+=150;lines.push('<span class="gold">Elysium erreicht! +150 Münzen</span>');r.after.push(4)}
  if(!r.win&&!S.u.ely){const eh=GYE/10,q=glNext();lines.push(`<span class="dim">Elysium liegt auf ${eh} m Höhe, du warst auf ${hm} m.</span>`);
   if(hm>=eh)lines.push('<span class="gold">Hoch genug! Jetzt nur noch auf Elysium landen.</span>');
   else if(q)lines.push(`<span class="gold">Mehr Höhe bringt Gleiter-Teil ${q.k}/5: ${esc(q.n)} (Werkstatt).</span>`)}}
 else if(r.k=='heli'||r.k=='rocket'){const pc=Math.floor(r.alt/r.F.goal*100),key=r.k=='heli'?'bestH':'bestR';coins=Math.round((r.coins+pc*(r.k=='heli'?2:3))*klee);xp=pc*(r.k=='heli'?3:4)+r.coins;S.found+=r.found;
  if(pc>(S[key]||0)){S[key]=pc;rec=true}lines.push(`Geschafft: ${pc} %${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.found)lines.push(`<span class="teal">Seltene Teile: +${r.found}</span>`);
  r.after=[];if(r.win&&r.k=='heli'&&!S.u.ely){S.u.ely=1;coins+=150;lines.push('<span class="gold">Elysium erreicht! +150 Münzen</span>');r.after.push(4)}
  if(r.win&&r.k=='rocket'){if(uv('beine')){coins+=200;lines.push('<span class="gold">Sanfte Landung: +200 Münzen</span>')}if(!S.u.mond){S.u.mond=1;coins+=300;lines.push('<span class="gold">Auf dem Mond! +300 Münzen</span>');r.after.push(5)}}}
 else{coins=Math.round((r.pay+r.coins)*klee);xp=r.jobs*12+Math.floor(r.coins/2);if(r.jobs>S.bestD){S.bestD=r.jobs;rec=true}S.found+=r.found;
  lines.push(`Aufträge: ${r.jobs}${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.fails)lines.push(`Kaputte Pakete: ${r.fails}`);if(r.found)lines.push(`<span class="teal">Seltene Teile: +${r.found}</span>`)}
 {const cc={bike:Math.min(.5,(r.dist||0)/800),drone:Math.min(.6,(r.jobs||0)*.12),glide:Math.min(.5,.1+Math.max(0,r.x||0)/4000),heli:.3,rocket:r.win?1:.35}[r.k]||0;if(Math.random()<cc){S.crates=(S.crates||0)+1;r.crate=1;lines.push('<span class="gold rec">Rostige Kiste gefunden!</span>');snd('ok')}}
 S.coins+=coins;const before=S.lvl,okBefore=Object.values(PARTS).flat().filter(partOk).map(p=>p[0]);S.xp+=xp;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;S.coins+=15}
 const ups=S.lvl-before;lines.push(`<span class="big">+<b data-cnt="${coins}">0</b> Münzen</span> · +<b data-cnt="${xp}">0</b> XP`);
 if(ups){lines.push(`<span class="gold">Level up! Jetzt Level ${S.lvl}</span> (+${15*ups} Bonus-Münzen)`);snd('up')}
 const newP=Object.values(PARTS).flat().filter(partOk).map(p=>p[0]).filter(n=>!okBefore.includes(n));if(newP.length)lines.push(`<span class="teal">Neu im Spiegel: ${esc(newP.join(', '))}</span>`);
 const avail=U.filter(u=>{const st=uv(u.id);return st<u.c.length&&reqs(u,st).every(q=>q[0])&&S.coins>=price(u,st)});if(avail.length)lines.push(`In der Werkstatt kannst du dir jetzt leisten: ${esc(avail.slice(0,3).map(u=>u.n).join(', '))}`);
 save();mode='result';setTouch('');
 const crOk=!(r.after&&r.after.length);
 setUI(`<div class="panel col" style="max-width:80%"><h2>${esc(r.endMsg)}</h2><div class="rbox"><div class="col rlines">${lines.map(l=>`<p>${l}</p>`).join('')}</div><div class="rcx" id="rcx" hidden><canvas id="rcv" width="110" height="100"></canvas><p id="rcn"></p><div class="row sm" id="rcb"></div></div></div><div class="row" style="margin-top:.6em">${r.after&&r.after.length?`<button class="b" data-a="cont" data-f>Weiter</button>`:`<button class="b ${r.k=='bike'?'r':'t'}" data-a="again" data-f>Nochmal</button>`}${crOk&&S.crates?`<button class="b t" data-a="rcOpen" id="rcbtn">Kiste öffnen (${S.crates})</button>`:''}<button class="b g" data-a="shop" data-v="${{bike:0,drone:1,heli:2,glide:2,rocket:4}[r.k]}">Werkstatt</button><button class="b g" data-a="hub">Zurück</button></div></div>`);countUp()}
function countUp(){const els=[...ui.querySelectorAll('[data-cnt]')],t0=performance.now();let lastTick=0;
 const st=n=>{const f=Math.min(1,(n-t0)/900),e=1-Math.pow(1-f,3);for(const el of els)el.textContent=Math.round(+el.dataset.cnt*e);if(f<1&&n-lastTick>90&&+els[0].dataset.cnt>0){lastTick=n;snd('coin')}if(f<1&&els[0].isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}
A('again',()=>{if(!R)return;if(R.k=='bike')startBike(R.tr);else if(R.k=='drone')startDrone();else if(R.k=='glide')startGlide();else startFly(R.k)});A('skipStory',skipStory);A('cont',()=>{const l=R&&R.after||[];playStories(l,l.includes(4)?()=>showShop(4):showHub)});A('heli',()=>startGlide());A('rocket',()=>startFly('rocket'));
/* Kiste direkt im Ergebnisbildschirm öffnen: kein Szenenwechsel, Nochmal bleibt sichtbar */
let RCX=null;
function rcOpen(){const box=document.getElementById('rcx'),cv_=document.getElementById('rcv');if(!box||!cv_||!S.crates||RCX&&!RCX.shown)return;
 S.crates--;S.inv=S.inv||[];const seed=((Math.random()*2147483647)|0)*(Math.random()<.25?-1:1)||1;S.inv.push(seed);save();
 RCX={t0:T,seed,it:itemGen(seed),shown:false,cv:cv_,cx:cv_.getContext('2d')};RCX.cx.imageSmoothingEnabled=false;cv_.onpointerdown=()=>{if(RCX&&!RCX.shown&&T-RCX.t0<1.4)RCX.t0=T-1.4};
 box.hidden=false;ui.querySelector('.panel').style.maxWidth='94%';document.getElementById('rcn').innerHTML='<span class="dim">…</span>';document.getElementById('rcb').innerHTML='';rcBtn();snd('click')}
function rcBtn(){const b=document.getElementById('rcbtn');if(!b)return;b.disabled=!!(RCX&&!RCX.shown);if(!S.crates)b.remove();else b.textContent=(RCX?'Nächste Kiste':'Kiste öffnen')+` (${S.crates})`}
function drawResCrate(t){const c=RCX;if(!c)return;if(!c.cv.isConnected){RCX=null;return}
 const og=g;g=c.cx;const w=c.cv.width,h=c.cv.height,lt=t-c.t0,it=c.it,rc=RAR[it.rar][1],cx=w/2,cy=h-3;
 g.clearRect(0,0,w,h);P(0,0,w,h,'#1f150e');
 if(lt<1.4){const k=lt/1.4,sh=Math.round(Math.sin(lt*(20+k*30))*k*3);
  if(it.rar>0&&k>.5){g.globalAlpha=(k-.5)*.8;P(cx-22+sh,cy-24,44,1,rc);P(cx-22+sh,cy-14,44,1,rc);g.globalAlpha=1}
  crateBox(cx+sh,cy,0)}
 else{const f=Math.min(1,(lt-1.4)/.3);
  g.save();g.translate(cx,cy-46);g.rotate(t*.6);g.globalAlpha=.25+.1*it.rar;for(let i=0;i<10;i++){g.rotate(TAU/10);g.fillStyle=rc;g.beginPath();g.moveTo(0,0);g.lineTo(-5,-110);g.lineTo(5,-110);g.fill()}g.restore();g.globalAlpha=1;
  if(lt<1.6){g.globalAlpha=1-(lt-1.4)/.2;P(0,0,w,h,'#fff8e8');g.globalAlpha=1}
  crateBox(cx,cy,1,lt-1.4);
  if(it.sl=='b'){bellDraw(cx,cy-40-f*6,it,t,lt<2.6?1:0,3);if(!c.rang&&lt>1.5){c.rang=1;bellSnd(it.snd)}}
  else{const a=Object.assign({},S.av,{wear:Object.assign({},S.av.wear||{},{[it.sl]:c.seed})});g.save();g.translate(cx,cy-18-f*5);g.scale(2,2);avatar(0,0,a,t);g.restore()}
  if(it.rar==3)for(let i=0;i<14;i++){const q=(lt*.5+hash(i))%1;P(hash(i*7)*w,q*h,2,2,IPAL[i%IPAL.length])}
  TX(RAR[it.rar][0].toUpperCase(),cx,3,rc,'center',8);
  if(!c.shown&&lt>1.8){c.shown=true;snd(it.rar>=2?'up':'buy');
   document.getElementById('rcn').innerHTML=`<b style="color:${rc}">${esc(it.name)}</b><br><span class="dim">${esc(SLOTN[it.sl])} · ${esc(itemDesc(it))}</span>`;
   document.getElementById('rcb').innerHTML=`<button class="b t" data-a="rcWear">Anziehen</button>`;rcBtn()}}
 g=og}
A('rcOpen',rcOpen);
A('rcWear',()=>{const c=RCX;if(!c||!c.shown)return;S.av.wear=S.av.wear||{};S.av.wear[c.it.sl]=c.seed;save();snd('ok');const b=ui.querySelector('[data-a=rcWear]');if(b){b.disabled=true;b.textContent='Angezogen ✓'}});
