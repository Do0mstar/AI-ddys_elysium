/* ---------- Cheats: 5x schnell aufs Logo tippen ---------- */
{let taps=[];document.getElementById('logo').addEventListener('pointerdown',()=>{const n=performance.now();taps=taps.filter(x=>n-x<2000);taps.push(n);if(taps.length>=5){taps=[];showCheats()}})}
function showCheats(){if(mode==='bike'||mode==='drone'||mode==='fly'||mode==='glide')return;mode='hub';setTouch('');
 setUI(`<div class="panel side"><h2>Cheats</h2><div class="col">
 <button class="b" data-a="ch_coins">+1000 Münzen</button>
 <button class="b" data-a="ch_lvl">+5 Level</button>
 <button class="b" data-a="ch_crate">+3 Kisten</button>
 <button class="b t" data-a="ch_all">Alles freischalten (inkl. Storys)</button>
 <button class="b t" data-a="ch_ely">Elysium erreicht (Rakete frei)</button>
 <button class="b r" data-a="ch_reset">Upgrades zurücksetzen</button>
 <button class="b g" data-a="hub" data-f>Zurück</button></div><p class="dim" id="chm"></p></div>`,'right')}
const chMsg=m=>{save();const e=document.getElementById('chm');if(e)e.textContent=m;snd('ok')};
A('cheats',showCheats);A('ch_coins',()=>{S.coins+=1000;chMsg('+1000 Münzen. Jetzt: '+S.coins)});
A('ch_crate',()=>{S.crates=(S.crates||0)+3;chMsg('Kisten: '+S.crates)});A('ch_lvl',()=>{S.lvl+=5;S.xp=0;chMsg('Level '+S.lvl)});
A('ch_all',()=>{for(const u of U)S.u[u.id]=u.c.length;S.u.ely=1;S.found+=20;SCN.forEach((_,i)=>{if(!S.seen.includes(i))S.seen.push(i)});chMsg('Alles frei: Upgrades auf Maximum, alle Storys unter „Story“ ansehbar.')});
A('ch_ely',()=>{for(const id of['h1','h2','h3','h4','h5'])S.u[id]=Math.max(1,S.u[id]||0);S.u.ely=1;for(const i of[0,1,2,3,4])if(!S.seen.includes(i))S.seen.push(i);chMsg('Gleiter fertig, Elysium erreicht, Rakete im Menü.')});
A('ch_reset',()=>{for(const u of U)delete S.u[u.id];delete S.u.ely;delete S.u.mond;chMsg('Upgrades zurückgesetzt.')});
A('drone',()=>startDrone());
