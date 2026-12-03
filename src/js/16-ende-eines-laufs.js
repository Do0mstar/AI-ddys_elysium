/* ---------- Ende eines Laufs ---------- */
function finish(){const r=R,klee=1+.15*uv('klee');let coins,xp,lines=[],rec=false;
 if(r.k=='bike'){const m=r.dist;coins=Math.round((r.coins+Math.floor(m/25))*r.T.mult*(1+.2*uv('korb'))*klee);xp=Math.floor(m/6)+r.flips*5+r.coins;
  if(m>S.best[r.tr]){S.best[r.tr]=m;rec=true}lines.push(`Strecke: ${m} m${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.flips)lines.push(`Saltos: ${r.flips}`)}
 else if(r.k=='glide'){const dm=Math.floor(Math.max(0,r.x)/10),hm=Math.floor(r.maxY/10);coins=Math.round((r.coins+Math.floor(dm/12)+Math.floor(hm/3))*klee);xp=Math.floor(dm/5)+hm+r.coins;S.found+=r.found;
  if(dm>(S.bestGd||0)){S.bestGd=dm;rec=true}if(hm>(S.bestG||0)){S.bestG=hm;rec=true}lines.push(`Weite: ${dm} m · Höhe: ${hm} m${rec?' <span class="gold rec">Neuer Rekord!</span>':''}`);if(r.found)lines.push(`<span class="teal">Seltene Teile: +${r.found}</span>`);
  r.after=[];if(r.win&&!S.u.ely){S.u.ely=1;coins+=150;lines.push('<span class="gold">Elysium erreicht! +150 Münzen</span>');r.after.push(4)}}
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
 setUI(`<div class="panel col" style="max-width:80%"><h2>${esc(r.endMsg)}</h2>${lines.map(l=>`<p>${l}</p>`).join('')}<div class="row" style="margin-top:.6em">${r.after&&r.after.length?`<button class="b" data-a="cont" data-f>Weiter</button>`:`<button class="b ${r.k=='bike'?'r':'t'}" data-a="again" data-f>Nochmal</button>`}${r.crate&&!(r.after&&r.after.length)?`<button class="b t" data-a="crOpen">Kiste öffnen</button>`:''}<button class="b g" data-a="shop" data-v="${{bike:0,drone:1,heli:2,glide:2,rocket:4}[r.k]}">Werkstatt</button><button class="b g" data-a="hub">Zurück</button></div></div>`);countUp()}
function countUp(){const els=[...ui.querySelectorAll('[data-cnt]')],t0=performance.now();let lastTick=0;
 const st=n=>{const f=Math.min(1,(n-t0)/900),e=1-Math.pow(1-f,3);for(const el of els)el.textContent=Math.round(+el.dataset.cnt*e);if(f<1&&n-lastTick>90&&+els[0].dataset.cnt>0){lastTick=n;snd('coin')}if(f<1&&els[0].isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}
A('again',()=>{if(!R)return;if(R.k=='bike')startBike(R.tr);else if(R.k=='drone')startDrone();else if(R.k=='glide')startGlide();else startFly(R.k)});A('skipStory',skipStory);A('cont',()=>{const l=R&&R.after||[];playStories(l,l.includes(4)?()=>showShop(4):showHub)});A('heli',()=>startGlide());A('rocket',()=>startFly('rocket'));
