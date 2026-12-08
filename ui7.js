// ===================== v7 UI: level slider, fragment tags, themed pools, illustrations =====================
function lvCost(from,to){let d=0,g=0;for(let l=from;l<to;l++){d+=expNeed(l);g+=l*350;}return {d,g};}
function lvMaxAfford(o,cid){const cap=starCap(o.star,cid);let d=0,g=0,l=o.lv;while(l<cap){const nd=d+expNeed(l),ng=g+l*350;if(nd>S.drafts||ng>S.gold)break;d=nd;g=ng;l++;}return l;}
function levelBlock(cid){const o=S.roster[cid];const cap=starCap(o.star,cid);const c=CH[cid];
  const lead=`<button class="btn sm purple" onclick="S.leader='${cid}';save();toast('${c.n.replace(/'/g,"\\'")} is now your home screen leader!')">★ Leader</button>`;
  if(o.lv>=cap)return `<div class="sk"><div class="n">Level Up</div><div style="font-size:12px">Lv <b>${o.lv}</b> is the cap for ${o.star}★${c.lvBonus?` (including +${c.lvBonus} from ${c.lvTrait})`:''}. ${o.star<5?'Ascend with ◆ fragments to raise the cap by 10.':'This is the maximum level.'}</div><div class="row" style="margin-top:6px">${lead}</div></div>`;
  const aff=lvMaxAfford(o,cid);const def=Math.max(o.lv+1,aff);
  return `<div class="sk lvbox"><div class="n">Level Up</div>
  <div class="lvhead"><b id="lvT"></b><span>cap ${cap} · you can afford up to Lv ${aff}</span></div>
  <input class="lvs" type="range" id="lvS" min="${o.lv+1}" max="${cap}" step="1" value="${def}" oninput="lvUpd('${cid}')">
  <div class="lvticks"><span>${o.lv+1}</span>${aff>o.lv&&aff<cap?`<span class="aff" style="left:${((aff-o.lv-1)/Math.max(1,cap-o.lv-1)*100).toFixed(1)}%">▲${aff}</span>`:''}<span>${cap}</span></div>
  <div class="lvcost" id="lvC"></div>
  <div class="row" style="margin-top:6px;flex-wrap:wrap"><button class="btn sm gray" onclick="lvSet('${cid}',${o.lv+1})">+1</button><button class="btn sm gray" onclick="lvSet('${cid}',${Math.max(o.lv+1,aff)})">Affordable</button><button class="btn sm gray" onclick="lvSet('${cid}',${cap})">Max</button><button class="btn sm blue" id="lvGo" style="flex:1" onclick="lvGo('${cid}')">Level Up</button></div>
  <div class="row" style="margin-top:6px">${lead}<div style="font-size:10px;color:var(--mute);align-self:center">Level cap rises +10 per ★. Ascend with ◆ fragments.</div></div></div>`;}
function lvSet(cid,v){const s=$('#lvS');if(!s)return;s.value=v;lvUpd(cid);}
function lvUpd(cid){const o=S.roster[cid];const s=$('#lvS');if(!o||!s)return;const t=+s.value;const k=lvCost(o.lv,t);
  const now=baseStats(cid,o.lv,o.star),nx=baseStats(cid,t,o.star);
  const okD=S.drafts>=k.d,okG=S.gold>=k.g;
  $('#lvT').textContent=`Lv ${o.lv} → ${t}`;
  $('#lvC').innerHTML=`<div class="lvc ${okD?'ok':'no'}"><span>📝 Reflection Drafts</span><b>${fmt(k.d)}</b><i>have ${fmt(S.drafts)}${okD?'':' · need '+fmt(k.d-S.drafts)+' more'}</i></div>
   <div class="lvc ${okG?'ok':'no'}"><span>⚙ Manganese</span><b>${fmt(k.g)}</b><i>have ${fmt(S.gold)}${okG?'':' · need '+fmt(k.g-S.gold)+' more'}</i></div>
   <div class="lvgain">HP ${fmt(now.hp)} → <b>${fmt(nx.hp)}</b> · ATK ${now.atk} → <b>${nx.atk}</b> · DEF ${now.def} → <b>${nx.def}</b></div>`;
  const b=$('#lvGo');b.disabled=!(okD&&okG);b.textContent=okD&&okG?`Level Up to ${t}`:'Not enough materials';}
function lvGo(cid){const o=S.roster[cid];const s=$('#lvS');if(!o||!s)return;const t=+s.value;const k=lvCost(o.lv,t);
  if(S.drafts<k.d||S.gold<k.g){toast('Not enough Drafts or Manganese. Clear stages, or claim daily rewards!');return;}
  S.drafts-=k.d;S.gold-=k.g;const n=t-o.lv;o.lv=t;quest('lvl',n);save();beep(1046,.1,'triangle',.05);toast(`${CH[cid].n} reached Lv ${o.lv}!`);reopenDetail(cid);}
// fragment progress toward the next star, on every owned card
function fragTag(cid){const need=fragNeed(cid),have=fragCount(cid);if(need===null)return `<div class="frt max">◆ MAX</div>`;
  return `<div class="frt ${have>=need?'rdy':''}"><i style="width:${Math.min(100,have/need*100).toFixed(0)}%"></i><span>◆${have}/${need}</span></div>`;}
// ---------- themed scouting pools ----------
const POOLC={};
// Banners added after v7.js loaded never got their zones attached, so their themed pools fell back to the whole roster. Attach them now.
BANNERS.forEach(b=>{if(!b.zones&&BANNER_ZONES[b.id])b.zones=BANNER_ZONES[b.id];});
function bannerPool(b){if(POOLC[b.id])return POOLC[b.id];
  const ok=id=>CH[id]&&!UNLOCKS.includes(id)&&(!LIMITED.includes(id)||b.feat.includes(id));let ids;
  if(!b.zones)ids=CHARS.map(c=>c.id).filter(ok);
  else{const set=new Set();REGIONS.filter(r=>b.zones.includes(r.id)).forEach(r=>r.ms.forEach(m=>{set.add(m.frag);m.en.forEach(e=>set.add(e.replace('!','')));(m.talk||[]).concat(m.win||[]).forEach(t=>set.add(t[0]));}));
    b.feat.concat(b.featSSR).forEach(x=>set.add(x));ids=[...set].filter(ok);}
  const by={};['UR','SSR','SR','R'].forEach(r=>{by[r]=ids.filter(id=>CH[id].r===r);by[r+'_borrowed']=false;if(!by[r].length){by[r]=poolOf(r);by[r+'_borrowed']=true;}});
  return POOLC[b.id]=by;}
function rollOne(b,guaranteeSR,guaranteeSSR){
  const P=pity(b.id);P.n++;P.s++;
  if(b.echo){let r=Math.random()*100;
    if(P.n>=40||r<4){P.n=0;return {echo:pick(ECHOES.filter(e=>e.r==='SSR').map(e=>e.id))};}
    if(r<30||guaranteeSR)return {echo:pick(ECHOES.filter(e=>e.r==='SR').map(e=>e.id))};
    return {cid:pick(poolOf('R'))};}
  const pool=bannerPool(b);
  let ur=1+(P.n>=74?(P.n-73)*6:0);let r=Math.random()*100,rar;
  if(P.n>=90||r<ur)rar='UR';else if(guaranteeSSR||r<ur+4)rar='SSR';else if(guaranteeSR||r<ur+4+25)rar='SR';else rar='R';
  const offFeat=list=>{const o=list.filter(x=>!b.feat.includes(x)&&!b.featSSR.includes(x));return o.length?o:list;};
  if(rar==='UR'){P.n=0;
    if(b.feat.length){if(P.g||Math.random()<.5){P.g=false;return {cid:pick(b.feat)};}P.g=true;return {cid:pick(offFeat(pool.UR))};}
    return {cid:pick(pool.UR)};}
  if(rar==='SSR'){if(b.featSSR.length&&Math.random()<.5)return {cid:pick(b.featSSR)};return {cid:pick(pool.SSR)};}
  return {cid:pick(pool[rar])};
}
function ratesModal(bid){const b=BANNERS.find(x=>x.id===bid);
  if(b.echo){modal(`<h2>Rates: Legend Echoes</h2><div class="sk">SSR Echo 4% (pity 40) · SR Echo 26% · R unit 70%</div>${ECHOES.map(e=>`<div class="sk"><span class="${e.r}-t">${e.r}</span> <b>${e.n}</b> (${e.who})</div>`).join('')}`);return;}
  const pool=bannerPool(b);const nm=id=>{const c=CH[id];return `<span class="pchip" onclick="closeModal();unitDetail('${id}',1)">${c.n}</span>`;};
  modal(`<h2>${b.n}</h2><div class="sk">UR 1% (soft pity from 74, hard pity 90) · SSR 4% · SR 25% · R 70%<br>10-pull: at least one SR+. ${b.feat.length?'Limited UR: 50/50, then guaranteed. Featured SSRs take half of all SSR pulls.':''}</div>
  <div class="hint" style="margin:6px 0">${b.zones?`This scout only contains units from <b>${REGIONS.filter(r=>b.zones.includes(r.id)).map(r=>r.n).join(', ')}</b>.`:'The standard scout contains every non-limited, non-story unit.'}</div>
  ${['UR','SSR','SR','R'].map(r=>`<div class="sk">${rarT(r)} ${r==='UR'&&b.feat.length?`<b>Featured:</b> ${b.feat.map(nm).join(' ')} ${pool.UR.filter(x=>!b.feat.includes(x)).length?'· Off-banner: '+pool.UR.filter(x=>!b.feat.includes(x)).map(nm).join(' '):''}`:r==='SSR'&&b.featSSR.length?`<b>Featured:</b> ${b.featSSR.map(nm).join(' ')} · ${pool.SSR.filter(x=>!b.featSSR.includes(x)).map(nm).join(' ')}`:pool[r].map(nm).join(' ')}${pool[r+'_borrowed']?' <i style="color:var(--mute)">(no zone units of this rarity: standard pool)</i>':''}</div>`).join('')}`);}
// ---------- the painted illustrations (from the friend's build) ----------
function artView(cid){const A=typeof ART!=='undefined'&&ART[cid];if(!A)return;const c=CH[cid],E=ELEM[c.e];
  modal(`<div class="artv" style="background:radial-gradient(circle at 50% 30%,${shade(E.c,.62)},${E.c} 52%,${E.d})"><img src="${A.url}" alt=""></div><div style="text-align:center;font-weight:900;margin-top:6px">${c.n}</div><div style="text-align:center;font-size:11px;color:var(--mute)">Illustration</div><button class="btn" style="width:100%;margin-top:8px" onclick="unitDetail('${cid}')">Back</button>`);}
// ---------- 3D battle stage hookup ----------
['shake','lunge','dead'].forEach(k=>{const f=FX[k];FX[k]=function(u){if(!(B3.on&&B3.U[u.uid])||k==='dead')f.call(this,u);b3Anim(u,k==='shake'?'hit':k);};});
{const ci=FX.cutin;FX.cutin=async function(u,name){b3Anim(u,'skill');return ci.call(this,u,name);};}
function startBattle(opt){
  const A=S.team.map((id,i)=>id?mkUnit(id,S.roster[id].lv,S.roster[id].star,'A',i):null).filter(Boolean);
  const E=opt.en.map(([id,lv,b],i)=>mkUnit(id,lv,Math.min(5,1+Math.floor(lv/12)),'E',i,b));
  B={units:[...A,...E],round:0,over:null,target:null,active:null,waiting:null,goldMult:1,opt,raid:!!opt.raid,maxRounds:opt.raid?6:40,echo:S.echo,
     log(t){const l=$('#blog');if(l)l.innerHTML=t;}};
  const syn=synergies(S.team);
  teamApply(A,E,syn,S.echo);teamApply(E,A,[],null);
  if(opt.bonusEl)A.forEach(u=>{if(u.el===opt.bonusEl)u.atk=Math.round(u.atk*1.2);});
  if(syn.some(s=>s.gold))B.goldMult+=.5;
  A.forEach(u=>{if(u.c.pa.k==='goldBonus')B.goldMult+=u.c.pa.v;});
  B.target=E.find(x=>x.boss)||E[0];
  const bg=ELEM[opt.bgEl||'MN'];const d=document.createElement('div');
  const top=`<div class="btop"><div class="rd" id="rd">Ready</div><button id="autob" class="${S.auto?'on':''}" onclick="toggleAuto()">AUTO</button><button id="spdb" onclick="cycleSpeed()">${S.speed}×</button><button onclick="flee()">🏳</button></div>`;
  const log=`<div class="blog" id="blog">${opt.raid?'The Dreadnought spins up to 45,000 RPM...':'Battle start!'}</div>`;
  let go3=R3.ok&&PF().b3;
  if(go3){
    d.className='battle b3d';d.style.setProperty('--sky1',shade(bg.c,.55));d.style.setProperty('--sky2',shade(bg.c,.15));
    const tag=u=>`<div class="unit ${u.side} ${u.boss?'boss':''}" data-u="${u.uid}" onclick="pTarget('${u.uid}')"><div class="hit"></div><div class="tag"><div class="nm">${u.boss?'👑 ':''}${u.name} <span>Lv${u.lv}</span></div><div class="hpb"><i></i><s></s></div><div class="tagrow"><div class="gw" title="Turn wheel"></div><div class="st"></div><div class="cdb"></div></div></div></div>`;
    d.innerHTML=`${top}<div class="bstage"><div class="bov">${B.units.map(tag).join('')}</div><div id="b3load">Deploying units…</div></div>${log}<div class="actp" id="actp"></div>`;
  }else{
    d.className='battle';
    const card=u=>`<div class="unit ${u.side} ${u.boss?'boss':''}" data-u="${u.uid}" onclick="pTarget('${u.uid}')"><div class="pf">${portraitSVG(u.cid)}<div class="st"></div><div class="cdb"></div><div class="gw"></div></div><div class="hpb"><i></i><s></s></div><div class="nm">${u.boss?'👑 ':''}${u.name} <span style="opacity:.6">Lv${u.lv}</span></div></div>`;
    d.innerHTML=`<div class="bg" style="background:radial-gradient(circle at 50% 30%,${bg.c},transparent 60%),repeating-linear-gradient(115deg,#fff1 0 2px,transparent 2px 40px)"></div>${top}<div class="side">${E.map(card).join('')}</div><div class="mid"><div class="vs">VS</div></div>${log}<div class="side">${A.map(card).join('')}</div><div class="actp" id="actp"></div>`;
  }
  $('#app').appendChild(d);
  FX.update();
  B.units.forEach(u=>requestThumb(u.cid+'|half'));
  (async()=>{
    if(go3){try{await b3Init(d.querySelector('.bstage'),opt.bgEl||'MN',B.units);}catch(e){console.warn('3D battle failed',e);}}
    if(!B||!d.isConnected)return;
    await sleep(300);
    if(S.echo&&['echo_levine','echo_pronin','echo_ella','echo_underwood','echo_read'].includes(S.echo))await FX.echoCut(S.echo);
    if(syn.length){B.log('Synergy: '+syn.map(s=>'<b style="color:#e08a00">'+s.n+'</b>').join(', '));await sleep(700);}
    FX.update();
    runBattle();
  })();
}

// re-render the screen underneath (collection, team...) and reopen the unit at the same scroll spot
function reopenDetail(cid){const bx=$('#modal .box');const sy=bx?bx.scrollTop:0;render();unitDetail(cid);const nb=$('#modal .box');if(nb)nb.scrollTop=sy;}
// ---------- shop: bulk buying, no jump back to the top ----------
const EXCH={tix:{n:'Brazil Nut Ticket',ic:'🎫',d:'1 free summon on any banner',cur:'gems',cost:160,give:()=>S.tix++,cls:'purple',bulk:[1,10]},
  draft:{n:'20 Reflection Drafts',ic:'📝',d:'Level-up material. None are 500 words.',cur:'gold',cost:15000,give:()=>S.drafts+=20,cls:'blue',bulk:[1,10,50]},
  gold:{n:'30,000 Manganese',ic:'⚙',d:'At exactly 5.3% purity',cur:'gems',cost:50,give:()=>S.gold+=30000,cls:'purple',bulk:[1,10,50]},
  stam:{n:'Refill Knee Reactor',ic:'☢',d:'Full stamina',cur:'gems',cost:50,give:()=>S.stam=STAM_MAX,cls:'purple',bulk:[1]}};
const curIc=c=>c==='gems'?'🌰':'⚙';
function scrShop(m){
  m.innerHTML=`<div class="head-ribbon">💎 Shop</div><div class="disclaim" style="text-align:left;margin:0 12px 6px">⚠ PARODY SHOP: no real money and no payment info. Every "purchase" is free. Prices are for comedic effect only.</div>
  <div class="card" style="background:linear-gradient(135deg,#43ff8e33,#0b1f1466)"><div class="shopitem"><div class="ic">☢</div><div class="info"><b>${MONTHLY.n}</b><small>${MONTHLY.d}</small>${S.monthly.until>Date.now()?`<br><small style="color:#16a34a">Active · ${Math.ceil((S.monthly.until-Date.now())/864e5)} days left</small>`:''}</div><button class="btn sm" onclick="fakeBuy('monthly')">${MONTHLY.price}</button></div></div>
  ${SHOP.map(p=>`<div class="card"><div class="shopitem"><div class="ic">${p.ic}</div><div class="info"><b>${p.n}</b><small>🌰 ${fmt(p.g)} Selenium ${p.bonus?'· '+p.bonus:''}</small></div><div class="buyc"><button class="btn sm" onclick="fakeBuy('${p.id}')">${p.price}</button><button class="btn sm gray qb" onclick="fakeBuy('${p.id}',10)">×10</button></div></div></div>`).join('')}
  <div class="head-ribbon">⚙ Exchange</div>
  ${Object.keys(EXCH).map(k=>{const e=EXCH[k];const have=S[e.cur];const most=k==='stam'?1:Math.floor(have/e.cost);
    return `<div class="card"><div class="shopitem"><div class="ic">${e.ic}</div><div class="info"><b>${e.n}</b><small>${e.d}</small></div><div class="buyc">
    ${e.bulk.map((n,i)=>`<button class="btn sm ${i?'gray qb':e.cls}" ${have<e.cost*n?'disabled':''} onclick="exch('${k}',${n})">${i?'×'+n:curIc(e.cur)+' '+fmt(e.cost)}</button>`).join('')}
    ${e.bulk.length>1?`<button class="btn sm gray qb" ${most<1?'disabled':''} onclick="exch('${k}',${Math.max(1,most)})">Max${most>1?' ×'+fmt(most):''}</button>`:''}</div></div></div>`;}).join('')}
  <div class="disclaim">Lifetime "spending": ${S.spent?'$'+S.spent.toFixed(2)+' of imaginary money':'$0.00'}. Joseph would be proud.</div>`;
}
function fakeBuy(id,n){n=n||1;
  const p=id==='monthly'?{n:MONTHLY.n,price:MONTHLY.price}:SHOP.find(x=>x.id===id);const pr=parseFloat((p.price.match(/[\d.]+/)||[0])[0])||0;
  window.FBQ=n;const qbtn=q=>`<button class="btn sm ${q===n?'':'gray'}" onclick="FBQ=${q};document.querySelectorAll('.fbq button').forEach(b=>b.className='btn sm gray');this.className='btn sm';document.getElementById('fbt').textContent=(${pr}*${q}).toFixed(2)">×${q}</button>`;
  modal(`<h2 style="margin-top:0">Confirm "Purchase"</h2><div class="sk" style="font-size:13px"><b>${p.n}</b><br>Price: ${p.price} each</div>
  ${id==='monthly'?'':`<div class="fbq row" style="gap:6px;margin:6px 0">${[1,5,10].map(qbtn).join('')}</div><div style="font-size:12px;font-weight:800">Imaginary total: $<span id="fbt">${(pr*n).toFixed(2)}</span></div>`}
  <div class="sk" style="font-size:12px;color:#c47a00">This is a joke store. No payment is collected, no card is needed, and nothing leaves this page. The "transaction" is processed by Mankranso Subterranean Payments™, a fictional company.</div>
  <button class="btn" style="width:100%;margin-top:8px" onclick="doFakeBuy('${id}',FBQ)">✔ Authorize with 5.3% Manganese Signature</button>`);
}
function doFakeBuy(id,n){n=n||1;closeModal();
  if(id==='monthly'){S.gems+=300;S.monthly.until=Math.max(Date.now(),S.monthly.until)+30*864e5;S.spent+=4.99;toast('☢ Monthly pass active! +300 Selenium (+100/day on the Events page)');}
  else{const p=SHOP.find(x=>x.id===id);S.gems+=p.g*n;const pr=parseFloat((p.price.match(/[\d.]+/)||[0])[0]);S.spent+=(pr||0)*n;
    if(id==='p5')S.title='Sovereign of Absolute Evil';if(id==='p6')S.title='Backed by Big Lad Japan';
    toast(`+${fmt(p.g*n)} Selenium${n>1?' (×'+n+')':''}! ${id==='p6'?'The ghost of a stoic cowboy nods.':''}`);}
  confetti(50);chime('SSR');save();render();
}
function exch(k,n){const e=EXCH[k];n=n||1;let done=0;
  for(let i=0;i<n;i++){if(S[e.cur]<e.cost)break;S[e.cur]-=e.cost;e.give();done++;}
  if(!done)return toast(`Need ${curIc(e.cur)} ${fmt(e.cost)}`);
  save();beep(880,.08,'triangle');toast(done>1?`Exchanged ×${done}!`:'Exchanged!');render();
}
// ---------- press-and-hold on a character you own: full info card (battle pauses while it's open) ----------
const LP={t:null,x:0,y:0,el:null,fired:false};
function lpTarget(el){
  const u=el.closest('.battle .unit[data-u]');
  if(u&&B){const unit=B.units.find(x=>x.uid===u.dataset.u);if(unit&&(unit.side==='A'||S.roster[unit.cid]))return {el:u,unit};return null;}
  const m=el.closest('[data-cid]');if(m&&S.roster[m.dataset.cid])return {el:m,cid:m.dataset.cid};return null;}
document.addEventListener('pointerdown',e=>{const hit=lpTarget(e.target);if(!hit)return;LP.fired=false;LP.x=e.clientX;LP.y=e.clientY;LP.el=hit.el;hit.el.classList.add('pressing');
  clearTimeout(LP.t);LP.t=setTimeout(()=>{LP.fired=true;hit.el.classList.remove('pressing');try{navigator.vibrate&&navigator.vibrate(15);}catch(_){}
    if(hit.unit)battleUnitCard(hit.unit);else unitDetail(hit.cid);},430);},true);
const lpCancel=()=>{clearTimeout(LP.t);LP.t=null;if(LP.el)LP.el.classList.remove('pressing');};
document.addEventListener('pointermove',e=>{if(LP.t&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>10)lpCancel();},true);
['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,lpCancel,true));
document.addEventListener('click',e=>{if(LP.fired){LP.fired=false;e.stopPropagation();e.preventDefault();}},true);
document.addEventListener('contextmenu',e=>{if(lpTarget(e.target))e.preventDefault();},true);
function battleUnitCard(u){
  const b=$('.battle');if(!b||!B)return;closeBattleCard();B.paused=true;
  const c=u.c,E=ELEM[c.e],o=S.roster[u.cid];const base=baseStats(u.cid,u.lv,o&&u.side==='A'?o.star:Math.min(5,1+Math.floor(u.lv/12)));
  const stat=(k,lbl,cur,bs)=>{const up=cur>bs+.5,dn=cur<bs-.5;return `<div>${lbl}<b class="${up?'up':dn?'dn':''}">${fmt(Math.round(cur))}</b>${up||dn?`<small>base ${fmt(Math.round(bs))}</small>`:''}</div>`;};
  const sl=u.silence>0;
  const d=document.createElement('div');d.className='bcard';d.onclick=e=>{if(e.target===d)closeBattleCard();};
  d.innerHTML=`<div class="bc-box">
   <div class="bc-hero" style="background:linear-gradient(160deg,${shade(E.c,.55)},${E.c} 60%,${E.d})"><div class="bc-pic">${portraitSVG(u.cid,{crop:'half',nobg:1})}</div>
    <div class="bc-id">${rarT(c.r)} <span class="tag">${E.i} ${E.n}</span><span class="tag">${ROLE[c.role].i} ${ROLE[c.role].n}</span>${factionTag(c.id)}<div class="nm">${u.boss?'👑 ':''}${c.n}</div><div class="tt">${c.t}</div>
    <div class="lvl">Lv ${u.lv}${o&&u.side==='A'?' · '+stars(o.star):''}${u.side==='E'?' · <i>enemy copy</i>':''}</div></div></div>
   <div class="bc-hp"><div class="hpb"><i style="width:${Math.max(0,u.hp/u.maxhp*100)}%"></i><s style="width:${Math.min(100,u.shield/u.maxhp*100)}%"></s></div><span>${u.alive?`HP ${fmt(Math.max(0,Math.round(u.hp)))} / ${fmt(u.maxhp)}${u.shield>0?` · 🛡 ${fmt(Math.round(u.shield))}`:''}`:'Down'}</span></div>
   <div class="stat bc-stat">${stat('atk','ATK',eff(u,'atk'),base.atk)}${stat('def','DEF',eff(u,'def'),base.def)}${stat('spd','SPD',eff(u,'spd'),base.spd)}<div>CRIT<b>${Math.round(eff(u,'crit')*100)}%</b></div></div>
   <div class="bc-row"><div class="gw ${u.g>=ATB_G?'full':''}" style="--p:${(u.g/ATB_G*100).toFixed(1)}"></div><span>Turn wheel ${Math.round(u.g/ATB_G*100)}%</span><span class="bc-st">${statusHTML(u)||'<i>no effects</i>'}</span></div>
   ${skillsOf(c).map((s,i)=>{const cd=u.cds[i];return `<div class="sk"><div class="n">${'✦'.repeat(i+1)} ${s.n} ${i===2?'<span class="tag" style="background:#9b46e8;color:#fff">ULTIMATE</span>':''}<span class="bc-cd ${cd===0&&!sl?'rdy':''}">${sl?'🔇 silenced':cd===0?'READY':cd+' turn'+(cd>1?'s':'')}</span></div>${s.d}<div class="bc-sub">Cooldown ${s.cd}</div></div>`;}).join('')}
   <div class="sk"><div class="n">◈ ${c.pa.n}</div>${c.pa.d}</div>
   <button class="btn" style="width:100%;margin-top:8px" onclick="closeBattleCard()">Resume battle</button>
   <div class="bc-hint">Hold any of your characters to see this card. The battle is paused.</div></div>`;
  b.appendChild(d);
}
function closeBattleCard(){const d=$('.bcard');if(d)d.remove();if(B)B.paused=false;}
