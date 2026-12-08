// ===================== UI =====================
let SCREEN='home', BANNER_SEL=BANNERS[0].id, TEAM_SLOT=null, TEAM_TAB='team', COL_FILTER='ALL';
const $=s=>document.querySelector(s);
function fmt(n){n=Math.floor(n);if(n>=1e6)return (n/1e6).toFixed(1)+'M';if(n>=1e4)return (n/1e3).toFixed(0)+'k';return n.toLocaleString();}
function stars(n){return '<span class="stars">'+'★'.repeat(n)+'</span>';}
function rarT(r){return `<span class="${r}-t" style="font-weight:900">${r}</span>`;}

// ---------- audio ----------
let AC=null;
function beep(f,d,type,vol){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.value=f;g.gain.value=vol||.04;g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function chime(r){const seq={R:[523],SR:[523,659],SSR:[523,659,784,1046],UR:[523,659,784,1046,1318,1568]}[r]||[440];seq.forEach((f,i)=>setTimeout(()=>beep(f,.25,'triangle',.06),i*90));}

// ---------- chrome ----------
function rankOf(p){const T=[[0,'F'],[2500,'E'],[5000,'D'],[8000,'C'],[12000,'B'],[17000,'A'],[23000,'S'],[32000,'SS'],[45000,'UG']];let i=0;while(i<T.length-1&&p>=T[i+1][0])i++;const lo=T[i][0],hi=(T[i+1]||[lo*1.4])[0];const sub=Math.min(4,1+Math.floor((p-lo)/((hi-lo)/4)));return T[i][1]+(T[i][1]==='UG'?'':sub);}
function render(){
  tickStam();dailyCheck();
  const _om=$('#main');const _sy=_om?_om.scrollTop:0;
  const app=$('#app');app.className=SCREEN==='home'?'home':'';
  const tp=teamPower();
  app.innerHTML=`
  <div class="topbar">
    <div class="rank" onclick="TEAM_TAB='team';go('team')"><div class="lau">TEAM RANK</div><div class="lt">${rankOf(tp)}</div><div class="pw">${fmt(tp)}</div></div>
    <div class="hud">
      <div class="r"><div class="pill" style="flex:1.6"><span class="tp">KP</span><span style="font-size:10px">☢</span><div class="bar"><i style="width:${S.stam/STAM_MAX*100}%"></i></div><b style="margin-left:4px;font-size:12px">${S.stam}/${STAM_MAX}</b><button class="plus" onclick="refillStam()">+</button></div></div>
      <div class="r"><div class="pill"><span class="ic">⚙</span><b>${fmt(S.gold)}</b></div><div class="pill"><span class="ic">🌰</span><b>${fmt(S.gems)}</b><button class="plus" onclick="go('shop')">+</button></div></div>
    </div>
    <button class="menu" onclick="openSettings()">Menu${eventsDot()?'<i class="dot" style="top:-8px;right:-6px">!</i>':''}</button>
  </div>
  <div id="main"></div>
  <div class="nav">
    ${[['team','⚔','Team'],['story','📜','Story'],['home','🏫','Home'],['shop','💎','Shop'],['summon','🌰','Scout']].map(([k,i,n])=>`<button class="${SCREEN===k?'on':''}" onclick="go('${k}')">${k==='summon'?'<span class="badge">Limited Time</span>':k==='story'&&nextMission()?'<span class="badge">NEW</span>':''}<span class="ic">${i}</span>${n}${k==='summon'&&S.gems>=1600?'<i class="dot">!</i>':''}</button>`).join('')}
  </div>`;
  const m=$('#main');
  ({home:scrHome,story:scrStory,summon:scrSummon,team:scrTeam,shop:scrShop,events:scrEvents,archive:scrArchive})[SCREEN](m);
  m.scrollTop=_sy;
}
function lobbyBG(){
  const h=new Date().getHours();const day=h>=6&&h<18;
  const sky=day?['#8fd0ff','#d9f1ff']:['#14224f','#2f4f8f'];
  let s=`<svg class="bgsvg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="lbFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3ea"/><stop offset="1" stop-color="#f6f7fa"/></linearGradient><linearGradient id="lbWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9cfda"/><stop offset="1" stop-color="#eef0f4"/></linearGradient></defs>`;
  s+=`<rect width="400" height="800" fill="url(#lbSky)"/>`;
  if(!day)for(let i=0;i<40;i++)s+=`<circle cx="${(i*97)%400}" cy="${(i*53)%300}" r="${(i%3)*.6+.5}" fill="#fff" opacity=".7"/>`;
  else s+=`<ellipse cx="90" cy="120" rx="60" ry="18" fill="#fff" opacity=".8"/><ellipse cx="300" cy="80" rx="70" ry="20" fill="#fff" opacity=".7"/>`;
  // campus behind glass
  s+=`<rect x="0" y="330" width="400" height="140" fill="${day?'#b7c4d6':'#2a3558'}"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${i*46+6}" y="${350+(i%2)*10}" width="30" height="${110-(i%2)*10}" fill="${day?'#d6dde8':'#384572'}"/>`+[0,1,2].map(r=>`<rect x="${i*46+12}" y="${362+r*24+(i%2)*10}" width="7" height="10" fill="${day?'#9fb3cf':'#c47a00'}" opacity="${day?.8:.9}"/><rect x="${i*46+23}" y="${362+r*24+(i%2)*10}" width="7" height="10" fill="${day?'#9fb3cf':'#c47a00'}" opacity="${day?.6:.6}"/>`).join('');
  for(let i=0;i<7;i++)s+=`<circle cx="${i*66+10}" cy="${430}" r="${40+(i%3)*8}" fill="${day?'#5aa64a':'#2f6a3a'}"/><circle cx="${i*66+34}" cy="${410}" r="${30}" fill="${day?'#6fbf5a':'#3a7a46'}"/>`;
  // dome frame
  s+=`<path d="M40,470 L40,170 Q200,-40 360,170 L360,470" fill="none" stroke="#e9edf3" stroke-width="14"/>`;
  for(let i=1;i<8;i++){const x=40+i*40;s+=`<path d="M${x},470 L${x},${170-Math.sin(i/8*Math.PI)*120+30}" stroke="#e9edf3" stroke-width="5"/>`;}
  for(let j=0;j<7;j++){const y=200+j*45;s+=`<path d="M40,${y} L360,${y}" stroke="#e9edf3" stroke-width="4"/>`;}
  for(let k=1;k<4;k++)s+=`<path d="M${40+k*15},${170} Q200,${-40+k*45} ${360-k*15},170" fill="none" stroke="#e9edf3" stroke-width="4"/>`;
  // walls
  s+=`<path d="M0,120 L40,170 L40,520 L0,560Z" fill="url(#lbWall)"/><path d="M400,120 L360,170 L360,520 L400,560Z" fill="url(#lbWall)"/>`;
  s+=`<rect x="0" y="470" width="400" height="22" fill="#d7dbe3"/>`;
  // notice board
  s+=`<rect x="300" y="420" width="88" height="60" fill="#3f6a3a" stroke="#6b4a2a" stroke-width="4"/><rect x="306" y="428" width="22" height="30" fill="#fff"/><rect x="334" y="428" width="22" height="30" fill="#bde0ff"/><rect x="362" y="428" width="20" height="30" fill="#ffd6e0"/>`;
  // floor
  s+=`<rect x="0" y="490" width="400" height="310" fill="url(#lbFloor)"/>`;
  for(let i=0;i<5;i++)s+=`<ellipse cx="200" cy="640" rx="${60+i*55}" ry="${24+i*22}" fill="none" stroke="#c7ccd6" stroke-width="2" opacity="${.7-i*.1}"/>`;
  s+=`<path d="M0,560 L400,560 M0,640 L400,640" stroke="#d0d4dd" stroke-width="1"/>`;
  return s+`</svg>`;
}

function go(s){SCREEN=s;beep(660,.05,'square',.03);render();$('#main').scrollTop=0;}
function toast(t){const d=document.createElement('div');d.className='toast';d.innerHTML=t;$('#app').appendChild(d);setTimeout(()=>d.remove(),2500);}
function modal(html,cls){closeModal();const d=document.createElement('div');d.className='modal';d.id='modal';d.innerHTML=`<div class="box ${cls||''}"><button class="x" onclick="closeModal()">✕</button>${html}</div>`;d.onclick=e=>{if(e.target===d)closeModal();};$('#app').appendChild(d);}
function closeModal(){const m=$('#modal');if(m)m.remove();}
function confetti(n){for(let i=0;i<(n||40);i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'%';c.style.background=['#ffcc33','#ff4d6d','#43ff8e','#3bb4ff','#c07bff'][i%5];c.style.animationDelay=Math.random()*.6+'s';$('#app').appendChild(c);setTimeout(()=>c.remove(),2400);}}
function mini(cid,o){o=o||{};const c=CH[cid];const own=S.roster[cid];
  return `<div class="mini ${c.r} ${o.locked?'locked':''}" data-cid="${cid}" onclick="${o.click||`unitDetail('${cid}')`}">${portraitSVG(cid,{})}<span class="rb ${c.r}-t">${c.r}</span><span class="el">${ELEM[c.e].i}</span>${S.newIds[cid]&&!o.locked?'<span class="new">NEW</span>':''}${own&&o.frag?fragTag(cid):''}${own&&!o.nolv?`<div class="lv">Lv${own.lv} ${stars(own.star)}</div>`:(o.label?`<div class="lv">${o.label}</div>`:'')}</div>`;}
function codexUnlocked(){
  const u={};
  Object.keys(S.roster).forEach(id=>CH[id].cx.forEach(k=>u[k]=1));
  Object.keys(S.echoes).forEach(id=>u[EC[id].cx]=1);
  REGIONS.forEach(r=>{if(r.ms.some(m=>S.mc[m.id]))r.cx.forEach(k=>u[k]=1);});
  return u;
}
function eventsDot(){dailyCheck();if(S.login.last!==today())return true;return QUESTS.some(q=>(S.day.q[q.k]||0)>=q.need&&!S.day.qc[q.id]);}

// ---------- HOME ----------
const TICKER=['NEW EMAIL RECEIVED. Contents classified. ✦ New chapters spotted on the map.','✦ A new limited scout is LIVE. ✦ New Fact or Nonsense questions.','Swedish oat milk futures down 2%. Expect windstorms.','Reminder: the woodworking reflection is STILL due.','Wooden spatula shortage continues in three oblasts.','Big Lad Japan authorizes unlimited corporate credit.','Thomas Jefferson confirmed to have worn shoes at least twice.','"Optional" remains banned in all galactic protocols.','The 1988 Griz went 8–4. They did NOT beat Idaho. Check the Archive.','Shake a can of mixed nuts. The Brazil nuts rise to the top. Physics.'];
function scrHome(m){
  const lead=S.roster[S.leader]?S.leader:S.team.find(Boolean);
  const c=CH[lead];const b=BANNERS[0];
  m.innerHTML=`<div class="lobby">${lobbyBG()}
    <div class="ticker"><div>${TICKER.join('  ✦  ')}</div></div>
    <div class="chr" onclick="homeTap()">${portraitSVG(lead,{crop:'lobby',nobg:1,anim:1})}</div>
    <div class="say" id="bub"><b>${c.n}:</b> ${c.q}</div>
    <div class="lside">
      <div class="ico" onclick="TEAM_TAB='team';go('team')" title="Leader">👤<span>Leader</span></div>
      <div class="ico sq" style="background:linear-gradient(#fff,#ffe9c7)" onclick="go('events')">🎁<span>Events</span><span class="tagx">Event!</span>${eventsDot()?'<i class="dot">!</i>':''}</div>
    </div>
    <div class="rside">
      <div class="ico" onclick="openPass()">🎫<span>Pass</span></div>
      <div class="ico" onclick="go('archive')">📚<span>Archive</span></div>
      <div class="ico sq" onclick="openRaid()" style="background:linear-gradient(#fff,#ffe0ec)">🧋<span>Raid</span></div>
    </div>
    <div class="minibtns">
      <div class="ico" onclick="TEAM_TAB='col';go('team')">🗂<span>Units</span></div>
      <div class="ico" onclick="go('shop')">🛒<span>Shop</span></div>
      <div class="ico" onclick="TEAM_TAB='echo';go('team')">✨<span>Echoes</span></div>
    </div>
    <div class="lbot">
      <div class="lban" style="background:${b.bg}" onclick="BANNER_SEL='${b.id}';go('summon')"><div class="h">${portraitSVG(b.hero,{nobg:1})}</div><div class="t">${b.n}</div><div class="s">LIMITED SCOUT</div></div>
      <div class="career" onclick="continueStory()"><div class="ch" style="left:-4px">${portraitSVG('andrew_cmd',{crop:'face',nobg:1})}</div><div class="ch" style="right:-4px">${portraitSVG('joseph_emp',{crop:'face',nobg:1})}</div><div class="lbl">STORY</div><div class="ev">${nextMission()?"Mission "+nextMission().id:"All Clear!"}</div></div>
    </div>
  </div>`;
}

const EXTRA_LINES=['The reflection doesn\'t need to be a masterpiece.','Have you considered: pure axions?','I hear the sun rises in Timor-Leste at a very specific time.','Tap me again. I dare you. It is entirely ~~optional~~.','Did you know Brazil nuts are basically selenium?','Big Lad Japan has my back. Signature double-deck burgers.'];
function homeTap(){const lead=S.roster[S.leader]?S.leader:S.team.find(Boolean);const c=CH[lead];const l=Math.random()<.5?c.q:pick(EXTRA_LINES);$('#bub').innerHTML=`<b>${c.n}:</b> ${l}`;beep(880,.06,'triangle');}

// ---------- STORY ----------
// ---------- STORY MAP ----------
const THEMES={wood:['#e8c999','#b98a55'],city:['#d6e2f2','#8fa6c4'],desert:['#f6dfa8','#d9a85a'],cave:['#8d8aa0','#4c4a5c'],jungle:['#b9e39a','#5aa64a'],candy:['#ffe0f0','#c9b8ff'],kitchen:['#fff3dc','#f3c98a'],tech:['#b2ecd0','#3f8f6a'],snow:['#f7fbff','#c9dcf2'],beach:['#ffecb8','#7fd1ff'],lagoon:['#aeeeff','#2ec4f0'],steppe:['#efe9d0','#b9b08a'],plains:['#dff0bd','#9cc46a'],cosmic:['#4b3a7a','#120c2a'],tundra:['#eef4fb','#9fb4cc'],scalar:['#2a1b5e','#7c3aed'],abyss:['#0e5a78','#031a2b'],refinery:['#d9c9a3','#6b5b3e'],dream:['#ffd6f5','#b8a6ff'],aftermath:['#ffd9a8','#8a5a8a'],fair:['#fff7d6','#f4b860'],garden:['#e3f7d4','#3f8f4a'],corkboard:['#e9c48f','#b8864e'],relay:['#d7e3ea','#4b6a7d'],bunker:['#c9c2b4','#4b4237'],court:['#e8f5e1','#3f6b3a'],library:['#e7dcc8','#5b3b6e'],peppermint:['#fff5f5','#e11d48'],nonsense:['#fde68a','#a855f7'],foundry:['#f3c98a','#3f3f46'],stillness:['#f8fafc','#cbd5e1'],reactor:['#164e63','#0f172a'],pencilvania:['#e0f2fe','#facc15'],cheese:['#fef3c7','#f59e0b'],vilnius:['#c7d2fe','#15803d'],classroom:['#fef3c7','#d6b370'],foreclosure:['#1f1f2e','#3f0d12'],aerostat:['#e0f2fe','#7dd3fc'],kraszowice:['#44403c','#1c1917'],station:['#cbd5e1','#64748b'],council:['#e7e5e4','#78716c'],vance:['#fde68a','#7f1d1d'],commune:['#e0f2fe','#5b7a52'],solstice:['#f1f5f9','#334155'],estate:['#dcfce7','#14532d'],whitman:['#ecfccb','#4d7c0f'],megaton:['#fef9c3','#3f6212'],eternal:['#fef3c7','#14532d'],grove:['#dcfce7','#14532d'],rock:['#e2e8f0','#334155'],core:['#7c2d12','#1c0a05'],door:['#e0f2fe','#475569'],address:['#44403c','#1c1917'],corps:['#fed7aa','#7c2d12']};
function regionArt(theme,seed){
  const R=srand(theme+seed);const [a,b]=THEMES[theme]||THEMES.plains;let s=`<svg class="tart" viewBox="0 0 360 250" preserveAspectRatio="none"><defs><linearGradient id="rg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="250" fill="url(#rg${seed})"/>`;
  const tree=(x,y,c)=>`<rect x="${x-2}" y="${y}" width="4" height="12" fill="#7a5230"/><circle cx="${x}" cy="${y-2}" r="10" fill="${c||'#4d9a3a'}"/><circle cx="${x-4}" cy="${y-6}" r="4" fill="#fff" opacity=".25"/>`;
  switch(theme){
    case 'wood':for(let i=0;i<9;i++)s+=`<path d="M0,${i*30+8} Q180,${i*30+(R()*14)} 360,${i*30+6}" stroke="#a87a45" stroke-width="2" fill="none" opacity=".45"/>`;s+=`<rect x="220" y="150" width="110" height="18" fill="#8a5a2a"/><rect x="230" y="168" width="8" height="40" fill="#6b4420"/><rect x="312" y="168" width="8" height="40" fill="#6b4420"/><path d="M250,150 l30,-30 l10,10 l-30,30z" fill="#ccc"/>`;break;
    case 'city':for(let i=0;i<8;i++){const h=60+R()*90;s+=`<rect x="${i*46}" y="${250-h}" width="38" height="${h}" fill="#7f93b0" opacity=".55"/>`;for(let j=0;j<4;j++)s+=`<rect x="${i*46+6+(j%2)*16}" y="${260-h+Math.floor(j/2)*20}" width="8" height="10" fill="#fff" opacity=".6"/>`;}s+=`<rect x="160" y="40" width="26" height="120" fill="#a8b6cc"/><circle cx="173" cy="60" r="10" fill="#fff"/>`;break;
    case 'desert':s+=`<circle cx="300" cy="50" r="26" fill="#fff3b0"/>`;for(let i=0;i<4;i++)s+=`<path d="M${-40+i*110},250 Q${20+i*110},${150+R()*30} ${80+i*110},250Z" fill="#e0b56a" opacity=".7"/>`;for(let i=0;i<5;i++)s+=`<rect x="${30+i*28}" y="${70+i*6}" width="22" height="10" fill="#1e3a8a" transform="skewX(-20)"/>`;break;
    case 'cave':for(let i=0;i<12;i++)s+=`<path d="M${i*32},0 l12,${30+R()*40} l12,-${30+R()*40}z" fill="#3c3a4c"/>`;s+=`<path d="M0,200 Q180,170 360,200" stroke="#43ff8e" stroke-width="5" fill="none" opacity=".6"/><circle cx="80" cy="150" r="22" fill="#ffd25a" opacity=".35"/>`;break;
    case 'jungle':for(let i=0;i<14;i++)s+=tree(R()*360,30+R()*200,R()<.5?'#3f8f34':'#5fb84a');s+=`<path d="M250,190 q20,-40 40,-30 l20,-10 l4,8 l-16,10 q6,20 -10,28z" fill="#6b5a3a" opacity=".8"/>`;break;
    case 'candy':for(let i=0;i<10;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="${10+R()*20}" fill="${['#fff','#ffd84a','#a7f3d0','#f9a8d4'][i%4]}" opacity=".55"/>`;s+=`<path d="M60,80 q20,40 50,30" stroke="#ffd84a" stroke-width="10" fill="none" stroke-linecap="round"/><text x="250" y="120" font-size="30" fill="#a855f7" opacity=".5" font-style="italic">x²</text>`;break;
    case 'kitchen':for(let i=0;i<9;i++)for(let j=0;j<6;j++)if((i+j)%2)s+=`<rect x="${i*40}" y="${j*42}" width="40" height="42" fill="#fff" opacity=".4"/>`;s+=`<rect x="240" y="130" width="90" height="80" rx="6" fill="#d4d4d4"/><rect x="252" y="150" width="66" height="44" rx="4" fill="#333"/><circle cx="60" cy="70" r="26" fill="#c98f44"/>`;break;
    case 'tech':for(let i=0;i<10;i++)s+=`<path d="M0,${20+i*24} H${100+R()*200} V${40+i*24}" stroke="#1f6a4a" stroke-width="3" fill="none" opacity=".5"/>`;for(let i=0;i<4;i++)s+=`<rect x="${230+i*28}" y="90" width="22" height="120" fill="#1f2937"/>`+[0,1,2,3,4].map(j=>`<circle cx="${236+i*28}" cy="${100+j*22}" r="2.5" fill="#43ff8e"/>`).join('');break;
    case 'snow':for(let i=0;i<4;i++)s+=`<path d="M${-60+i*120},250 Q${i*120},${120+R()*40} ${60+i*120},250Z" fill="#fff"/>`;for(let i=0;i<8;i++)s+=tree(R()*360,80+R()*140,'#2f6a4a');for(let i=0;i<30;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="1.6" fill="#fff"/>`;break;
    case 'beach':s+=`<path d="M0,150 Q180,130 360,160 L360,250 L0,250Z" fill="#f6dc9a"/><path d="M0,150 Q90,140 180,150 T360,150" stroke="#fff" stroke-width="4" fill="none"/><rect x="280" y="40" width="10" height="110" fill="#64748b"/><path d="M285,40 L340,0" stroke="#ef4444" stroke-width="3"/><circle cx="330" cy="30" r="14" fill="#f8fafc" opacity=".9"/>`;break;
    case 'lagoon':for(let i=0;i<6;i++)s+=`<path d="M0,${40+i*36} Q90,${30+i*36} 180,${40+i*36} T360,${40+i*36}" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`;s+=`<path d="M150,150 Q180,120 210,150 Q180,165 150,150Z" fill="#335a70" opacity=".6"/><path d="M40,60 l50,0 l-10,14 l-30,0z" fill="#fff"/><path d="M290,200 q10,-60 30,-70" stroke="#7a5230" stroke-width="5" fill="none"/><circle cx="320" cy="130" r="16" fill="#3f8f34"/>`;break;
    case 'steppe':s+=`<path d="M0,170 Q180,150 360,175" stroke="#5aa6d8" stroke-width="10" fill="none" opacity=".7"/>`;for(let i=0;i<40;i++)s+=`<path d="M${R()*360},${R()*250} l2,-8 l2,8" stroke="#8a7a40" stroke-width="1.5" fill="none" opacity=".6"/>`;s+=`<circle cx="70" cy="90" r="22" fill="#fff"/><path d="M48,90 Q70,60 92,90Z" fill="#c9302c"/><rect x="230" y="100" width="70" height="40" fill="#5a6a7a"/>`;break;
    case 'plains':for(let i=0;i<5;i++)s+=`<ellipse cx="${R()*360}" cy="${80+R()*150}" rx="${40+R()*30}" ry="18" fill="#8ab35a" opacity=".6"/>`;for(let i=0;i<6;i++)s+=`<ellipse cx="${R()*360}" cy="${R()*250}" rx="10" ry="6" fill="#5a4026"/>`;break;
    case 'tundra':for(let i=0;i<5;i++)s+=`<path d="M${-60+i*90},250 Q${i*90},${140+R()*40} ${60+i*90},250Z" fill="#fff" opacity=".9"/>`;s+=`<path d="M0,190 Q180,175 360,195" stroke="#7fb3d8" stroke-width="8" fill="none" opacity=".7"/>`;for(let i=0;i<3;i++){const x=60+i*100,y=120+R()*30;s+=`<rect x="${x}" y="${y}" width="46" height="18" rx="4" fill="#4b5563"/><rect x="${x+12}" y="${y-12}" width="20" height="12" fill="#6b7280"/><rect x="${x+30}" y="${y-8}" width="26" height="4" fill="#374151"/><rect x="${x-2}" y="${y+16}" width="50" height="8" rx="4" fill="#1f2937"/>`;}for(let i=0;i<40;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="1.5" fill="#fff"/>`;break;
    case 'scalar':for(let i=0;i<12;i++)s+=`<path d="M0,${i*22} Q90,${i*22-14} 180,${i*22} T360,${i*22}" stroke="#c084fc" stroke-width="1.2" fill="none" opacity=".45"/>`;for(let i=0;i<5;i++){const x=40+i*70,y=60+R()*120;s+=`<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#fff36b" stroke-width="2" opacity=".8"/><circle cx="${x}" cy="${y}" r="4" fill="#fff36b"/>`;}break;
    case 'abyss':for(let i=0;i<30;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="${1+R()*3}" fill="#7dd3fc" opacity="${.2+R()*.4}"/>`;s+=`<path d="M0,250 L40,190 L90,230 L140,170 L200,220 L260,180 L310,230 L360,200 L360,250Z" fill="#021018"/><path d="M220,90 q30,-26 60,0 q-30,14 -60,0z" fill="#0e7490" opacity=".7"/><path d="M280,90 l24,-8 l-6,8 l6,8z" fill="#0e7490" opacity=".7"/>`;break;
    case 'refinery':for(let i=0;i<5;i++){const x=30+i*68,h=70+R()*60;s+=`<rect x="${x}" y="${250-h}" width="34" height="${h}" fill="#4b3f2a"/><rect x="${x+12}" y="${210-h}" width="10" height="40" fill="#3a301f"/><circle cx="${x+17}" cy="${200-h}" r="${10+R()*8}" fill="#a3e635" opacity=".35"/>`;}s+=`<path d="M0,230 H360" stroke="#a3e635" stroke-width="6" opacity=".5"/>`;break;
    case 'dream':for(let i=0;i<12;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="${8+R()*18}" fill="${['#fff','#fde68a','#a7f3d0','#f0abfc'][i%4]}" opacity=".5"/>`;s+=`<circle cx="70" cy="60" r="28" fill="#fde68a"/><circle cx="62" cy="52" r="4" fill="#eab308"/><circle cx="80" cy="66" r="5" fill="#eab308"/><ellipse cx="290" cy="80" rx="16" ry="22" fill="#facc15"/><path d="M282,58 l8,-18 l8,18" fill="#16a34a"/><path d="M160,200 h60 v-14 h-60z" fill="#a855f7"/><circle cx="170" cy="204" r="7" fill="#1f2937"/><circle cx="212" cy="204" r="7" fill="#1f2937"/><text x="232" y="190" font-size="18">♪</text>`;break;
    case 'aftermath':s+=`<circle cx="290" cy="60" r="30" fill="#fff7e0" opacity=".9"/>`;for(let i=0;i<6;i++){const x=20+i*58,h=50+R()*70;s+=`<path d="M${x},250 V${250-h} q14,-${10+R()*20} 30,0 V250Z" fill="#6b4f6b" opacity=".6"/><path d="M${x+6},${250-h+8} q4,${18+R()*20} 0,${30+R()*20}" stroke="#e8a83a" stroke-width="5" fill="none" stroke-linecap="round"/>`;}for(let i=0;i<10;i++){const x=R()*340,y=R()*150;s+=`<path d="M${x},${y} h16 v8 q0,6 -8,6 q-8,0 -8,-6z" fill="#fdf2f8" opacity=".85"/><path d="M${x+16},${y+2} q5,0 5,4 q0,4 -5,4" stroke="#fdf2f8" stroke-width="2" fill="none"/>`;}break;
    case 'fair':for(let i=0;i<6;i++){const x=20+i*60;s+=`<path d="M${x},170 l25,-40 l25,40z" fill="${['#ef4444','#f8fafc','#16a34a'][i%3]}"/><rect x="${x+4}" y="170" width="42" height="30" fill="${['#fecaca','#e2e8f0','#bbf7d0'][i%3]}"/>`;}s+=`<path d="M0,120 Q90,100 180,120 T360,115" stroke="#7c4a12" stroke-width="1.5" fill="none"/>`;for(let i=0;i<14;i++)s+=`<path d="M${i*26+6},${112+Math.sin(i)*4} l6,10 l6,-10z" fill="${['#facc15','#ef4444','#3b82f6','#16a34a'][i%4]}"/>`;s+=`<path d="M0,215 Q180,195 360,220 L360,250 L0,250Z" fill="#2ec4f0" opacity=".6"/>`;break;
    case 'garden':for(let i=0;i<18;i++)s+=`<ellipse cx="${R()*360}" cy="${60+R()*190}" rx="${10+R()*16}" ry="${6+R()*8}" fill="${['#16a34a','#65a30d','#9caf88','#4d7c0f'][i%4]}" opacity=".7"/>`;s+=`<path d="M150,250 q-10,-60 30,-90 q40,30 30,90z" fill="#166534" opacity=".8"/><circle cx="180" cy="140" r="14" fill="#facc15" opacity=".8"/>`;for(let i=0;i<12;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="3" fill="#f9a8d4"/>`;break;
    case 'corkboard':for(let i=0;i<40;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="1.6" fill="#8a5a2a" opacity=".5"/>`;{const pts=[];for(let i=0;i<7;i++){const x=30+R()*300,y=30+R()*190;pts.push([x,y]);s+=`<rect x="${x-18}" y="${y-14}" width="36" height="28" fill="${['#fff','#fef3c7','#e0f2fe'][i%3]}" transform="rotate(${R()*16-8} ${x} ${y})"/>`;}for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j+=2)s+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#dc2626" stroke-width="1.5"/>`;pts.forEach(p=>s+=`<circle cx="${p[0]}" cy="${p[1]-12}" r="3.5" fill="#dc2626"/>`);}break;
    case 'relay':for(let i=0;i<5;i++){const x=40+i*70;s+=`<path d="M${x},250 L${x+10},90 L${x+20},250" stroke="#334155" stroke-width="3" fill="none"/><path d="M${x+3},190 H${x+17} M${x+6},140 H${x+14}" stroke="#334155" stroke-width="2"/><circle cx="${x+10}" cy="86" r="4" fill="#f43f5e"/>`;}for(let i=0;i<6;i++)s+=`<path d="M0,${210+i*6} Q180,${190+i*6} 360,${215+i*6}" stroke="${['#22d3ee','#43ff8e','#f59e0b'][i%3]}" stroke-width="1.5" fill="none" opacity=".7"/>`;break;
    case 'court':s+=`<rect x="70" y="60" width="220" height="16" fill="#3f6b3a"/><path d="M60,60 L180,22 L300,60Z" fill="#4d7c0f"/>`;for(let i=0;i<6;i++)s+=`<rect x="${84+i*36}" y="78" width="14" height="110" fill="#f1f5f9" stroke="#94a3b8"/>`;s+=`<rect x="60" y="188" width="240" height="14" fill="#3f6b3a"/><circle cx="180" cy="46" r="9" fill="#f9a8d4"/>`;for(let i=0;i<14;i++)s+=`<ellipse cx="${R()*360}" cy="${205+R()*45}" rx="7" ry="3" fill="#16a34a" opacity=".6"/>`;break;
    case 'library':for(let r=0;r<4;r++){s+=`<rect x="10" y="${30+r*55}" width="340" height="6" fill="#5b3b23"/>`;for(let i=0;i<22;i++){const h=24+R()*20,w=8+R()*7;s+=`<rect x="${14+i*15.5}" y="${30+r*55-h}" width="${w}" height="${h}" fill="${['#7c3aed','#16a34a','#b45309','#0e7490','#be123c','#f0abfc'][Math.floor(R()*6)]}" opacity=".85"/>`;}}s+=`<ellipse cx="290" cy="40" rx="16" ry="5" fill="#22d3ee" opacity=".7"/><rect x="280" y="14" width="20" height="26" fill="#0f172a"/>`;break;
    case 'station':s+=`<rect x="0" y="0" width="360" height="255" fill="#94a3b8" opacity=".35"/>`;for(let i=0;i<5;i++)s+=`<ellipse cx="${R()*360}" cy="${R()*120+20}" rx="70" ry="18" fill="#f1f5f9" opacity=".55"/>`;s+=`<rect x="0" y="200" width="360" height="55" fill="#57534e"/><rect x="0" y="196" width="360" height="6" fill="#a8a29e"/>`;for(let i=0;i<12;i++)s+=`<rect x="${i*32}" y="232" width="20" height="5" fill="#292524"/>`;s+=`<rect x="0" y="228" width="360" height="3" fill="#78716c"/><rect x="0" y="240" width="360" height="3" fill="#78716c"/><rect x="40" y="150" width="120" height="50" rx="8" fill="#111827"/><rect x="150" y="120" width="40" height="80" fill="#111827"/><rect x="160" y="100" width="16" height="24" fill="#1f2937"/><circle cx="70" cy="205" r="14" fill="#374151"/><circle cx="125" cy="205" r="14" fill="#374151"/><circle cx="168" cy="90" r="14" fill="#f1f5f9" opacity=".7"/><rect x="292" y="40" width="34" height="140" fill="#78350f"/><circle cx="309" cy="40" r="22" fill="#fef3c7" stroke="#78350f" stroke-width="4"/><text x="309" y="45" font-size="11" text-anchor="middle" font-family="monospace" font-weight="900" fill="#111">27:84</text>`;break;
    case 'council':s+=`<rect x="0" y="0" width="360" height="255" fill="#44403c" opacity=".35"/>`;for(let i=0;i<4;i++){const x=40+i*80;s+=`<path d="M${x},140 v-70 q30,-40 60,0 v70Z" fill="${['#1d4ed8','#b91c1c','#ca8a04','#15803d'][i]}" opacity=".75" stroke="#292524" stroke-width="4"/><line x1="${x+30}" y1="40" x2="${x+30}" y2="140" stroke="#292524" stroke-width="3"/>`;}for(let r=0;r<3;r++)s+=`<rect x="${20+r*10}" y="${170+r*25}" width="${320-r*20}" height="16" fill="#78716c" stroke="#57534e"/>`;break;
    case 'commune':s+=`<rect x="0" y="0" width="360" height="255" fill="#0f172a" opacity=".18"/><path d="M0,205 Q180,175 360,205 L360,255 L0,255Z" fill="#5b4636"/><path d="M0,222 Q180,200 360,222" stroke="#7dd3fc" stroke-width="6" fill="none" opacity=".7"/>`;for(let i=0;i<9;i++){const x=18+i*38,y=168+R()*14;s+=`<path d="M${x},${y+22} L${x+14},${y} L${x+28},${y+22}Z" fill="${['#f97316','#facc15','#a3e635','#38bdf8','#f472b6'][i%5]}" stroke="#44403c"/>`;}s+=`<path d="M10,40 Q180,80 350,40" stroke="#334155" stroke-width="1.5" fill="none"/>`;for(let i=0;i<14;i++)s+=`<circle cx="${18+i*24}" cy="${40+Math.sin(i/13*Math.PI)*28}" r="4" fill="${['#fde047','#f472b6','#86efac','#7dd3fc'][i%4]}"/>`;s+=`<g transform="translate(270 95)"><path d="M0,40 l55,-16 l0,30 l-55,16Z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><circle cx="20" cy="45" r="5" fill="#d97706"/><circle cx="38" cy="35" r="4" fill="#d97706"/><circle cx="28" cy="18" r="22" fill="none" stroke="#fde68a" stroke-width="3" opacity=".8"/></g>`;for(let i=0;i<5;i++){const x=40+i*45;s+=`<circle cx="${x}" cy="120" r="9" fill="none" stroke="#a855f7" stroke-width="2.5"/><path d="M${x},111 v18 M${x},120 l-6,6 M${x},120 l6,6" stroke="#a855f7" stroke-width="2.5"/>`;}break;
    case 'solstice':s+=`<rect x="0" y="0" width="360" height="255" fill="#1e293b" opacity=".35"/><circle cx="300" cy="45" r="22" fill="#f8fafc"/><circle cx="292" cy="40" r="22" fill="#cbd5e1" opacity=".5"/><rect x="0" y="180" width="360" height="75" fill="#27272a"/>`;for(let i=0;i<8;i++)s+=`<rect x="${10+i*46}" y="214" width="26" height="5" fill="#f8fafc" opacity=".8"/>`;for(let i=0;i<40;i++)s+=`<circle cx="${R()*360}" cy="${R()*175}" r="${R()*2+1}" fill="#fff" opacity="${.5+R()*.5}"/>`;for(let i=0;i<2;i++){const x=40+i*170;s+=`<rect x="${x}" y="140" width="80" height="34" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="2"/><rect x="${x+50}" y="120" width="26" height="22" fill="#a16207"/><circle cx="${x+18}" cy="176" r="15" fill="#52525b" stroke="#18181b" stroke-width="3"/><circle cx="${x+66}" cy="176" r="15" fill="#52525b" stroke="#18181b" stroke-width="3"/><path d="M${x},140 q40,-12 80,0" stroke="#e5e7eb" stroke-width="3" fill="none" stroke-dasharray="3 3"/><text x="${x+30}" y="162" font-size="10" font-weight="900" font-family="sans-serif" fill="#713f12" text-anchor="middle">5.3%</text>`;}for(let i=0;i<5;i++){const x=30+i*72;s+=`<g transform="translate(${x} 240)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#94a3b8"/><path d="M-5,-6 l5,-9 l5,9Z" fill="#dc2626"/><circle cx="0" cy="-15" r="2.4" fill="#fff"/></g>`;}break;
    case 'estate':s+=`<rect x="0" y="150" width="360" height="105" fill="#4ade80" opacity=".55"/><rect x="120" y="40" width="120" height="70" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2"/><path d="M110,40 L180,12 L250,40Z" fill="#78716c"/>`;for(let i=0;i<5;i++)s+=`<rect x="${130+i*22}" y="55" width="12" height="20" fill="#0ea5e9" opacity=".7"/>`;s+=`<rect x="125" y="88" width="110" height="8" fill="#d6d3d1"/><text x="180" y="105" font-size="9" text-anchor="middle" fill="#44403c" font-family="sans-serif">;_;</text>`;for(let i=0;i<6;i++){const x=20+i*60;s+=`<rect x="${x}" y="125" width="30" height="28" rx="3" fill="#166534"/><rect x="${x+10}" y="110" width="10" height="15" rx="5" fill="#15803d"/>`;}s+=`<ellipse cx="180" cy="190" rx="44" ry="13" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/>`;for(let i=0;i<70;i++)s+=`<path d="M${R()*360},${150+R()*100} l${R()*10-5},${R()*4-2}" stroke="#e2e8f0" stroke-width="1.6"/>`;for(let i=0;i<14;i++)s+=`<ellipse cx="${250+(i%5)*20+R()*6}" cy="${242-Math.floor(i/5)*14}" rx="8" ry="10" fill="#fdf6e3" stroke="#d6c7a1"/>`;break;
    case 'whitman':s+=`<rect x="0" y="150" width="360" height="105" fill="#65a30d" opacity=".6"/>`;for(let i=0;i<90;i++){const x=R()*360,h=20+R()*40;s+=`<path d="M${x},255 q${R()*10-5},${-h/2} ${R()*16-8},${-h}" stroke="${['#4d7c0f','#65a30d','#84cc16'][i%3]}" stroke-width="2" fill="none"/>`;}s+=`<g transform="translate(110 70)"><path d="M0,40 Q35,25 70,40 L70,100 Q35,85 0,100Z" fill="#fefce8" stroke="#a16207" stroke-width="2"/><path d="M70,40 Q105,25 140,40 L140,100 Q105,85 70,100Z" fill="#fefce8" stroke="#a16207" stroke-width="2"/>`;for(let k=0;k<5;k++)s+=`<path d="M10,${52+k*9} h50 M80,${52+k*9} h50" stroke="#a8a29e" stroke-width="1.5"/>`;s+=`</g><g transform="translate(270 14)"><path d="M10,0 h30 v18 l22,26 h-74 l22,-26Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="-12" y="44" width="74" height="5" fill="#94a3b8"/></g><g transform="translate(30 30)"><circle r="20" fill="none" stroke="#94a3b8" stroke-width="3"/><path d="M0,0 L0,-16 M0,0 L14,8 M0,0 L-14,8" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/><rect x="-3" y="20" width="6" height="30" fill="#64748b"/></g>`;[[40,205],[70,212]].forEach(([x,y])=>s+=`<path d="M${x},${y} q14,-10 26,0 q-4,10 -26,6Z" fill="#fda4af" stroke="#e11d48" stroke-width="1"/>`);break;
    case 'megaton':s+=`<rect x="0" y="0" width="360" height="255" fill="#fef08a" opacity=".45"/>`;for(let k=5;k>0;k--)s+=`<circle cx="180" cy="125" r="${k*34}" fill="none" stroke="${k%2?'#a3e635':'#facc15'}" stroke-width="${10-k}" opacity="${.25+.1*(5-k)}"/>`;s+=`<circle cx="180" cy="125" r="30" fill="#fff" opacity=".95"/><g transform="translate(180 125)">`;for(let i=0;i<3;i++)s+=`<path d="M0,0 L${22*Math.cos(i*2.094-1.57)},${22*Math.sin(i*2.094-1.57)} A22,22 0 0 1 ${22*Math.cos(i*2.094-.52)},${22*Math.sin(i*2.094-.52)}Z" fill="#111827"/>`;s+=`<circle r="5" fill="#fff"/><circle r="3.5" fill="#111827"/></g><rect x="0" y="225" width="360" height="30" fill="#52525b" opacity=".6"/>`;for(let i=0;i<14;i++)s+=`<rect x="${R()*350}" y="${215+R()*30}" width="${6+R()*14}" height="${4+R()*6}" fill="#3f3f46" transform="rotate(${R()*60-30} 180 230)"/>`;break;
    case 'eternal':s+=`<rect x="0" y="175" width="360" height="80" fill="#d6d3d1"/><rect x="0" y="175" width="360" height="6" fill="#a8a29e"/>`;for(let i=0;i<7;i++){const x=20+i*52;s+=`<rect x="${x}" y="60" width="3" height="120" fill="#57534e"/><rect x="${x+3}" y="62" width="30" height="12" fill="#facc15"/><rect x="${x+3}" y="74" width="30" height="12" fill="#16a34a"/><rect x="${x+3}" y="86" width="30" height="12" fill="#dc2626"/>`;}s+=`<g transform="translate(300 34)"><circle r="22" fill="none" stroke="#e2e8f0" stroke-width="2"/>`;for(let i=0;i<3;i++)s+=`<path d="M0,0 L${20*Math.cos(i*2.094)},${20*Math.sin(i*2.094)}" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>`;s+=`<circle r="4" fill="#d4a017"/></g><g transform="translate(70 30)"><rect x="-30" y="-6" width="60" height="12" rx="6" fill="#94a3b8"/><rect x="26" y="-3" width="20" height="6" fill="#facc15"/></g>`;for(let i=0;i<30;i++){const cx=R()*360,cy=R()*150;s+=`<rect x="${cx}" y="${cy}" width="4" height="7" fill="${['#facc15','#16a34a','#dc2626'][i%3]}" transform="rotate(${R()*90} ${cx} ${cy})"/>`;}break;
    case 'grove':s+=`<rect x="0" y="0" width="360" height="255" fill="#052e16" opacity=".35"/>`;for(let i=0;i<11;i++){const x=10+i*33+R()*8,h=110+R()*60;s+=`<rect x="${x+9}" y="${250-h*.35}" width="8" height="${h*.35}" fill="#5b3a1a"/><path d="M${x},${250-h*.3} L${x+13},${250-h} L${x+26},${250-h*.3}Z" fill="${['#166534','#15803d','#14532d'][i%3]}"/>`;}for(let i=0;i<40;i++)s+=`<circle cx="${R()*360}" cy="${R()*230}" r="${1+R()*2.4}" fill="#bbf7d0" opacity="${.4+R()*.5}"/>`;s+=`<rect x="140" y="150" width="80" height="70" fill="#334155" stroke="#94a3b8" stroke-width="3"/>`;for(let k=0;k<5;k++)s+=`<rect x="${148+k*15}" y="150" width="4" height="70" fill="#94a3b8"/>`;s+=`<rect x="176" y="120" width="8" height="34" fill="#8b5a2b"/><rect x="174" y="95" width="12" height="27" fill="#86efac" opacity=".9"/>`;break;
    case 'rock':s+=`<rect x="0" y="150" width="360" height="105" fill="#fb923c" opacity=".55"/>`;for(let i=0;i<20;i++)s+=`<circle cx="${R()*360}" cy="${160+R()*90}" r="${1+R()*2}" fill="#fff" opacity=".7"/>`;s+=`<path d="M60,160 Q120,90 210,100 Q290,105 320,160Z" fill="#57534e"/><rect x="130" y="80" width="110" height="40" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/>`;for(let k=0;k<9;k++)s+=`<rect x="${136+k*12}" y="88" width="6" height="10" fill="#334155"/>`;s+=`<rect x="250" y="40" width="10" height="70" fill="#a8a29e"/><path d="M255,44 L340,10 L340,40Z" fill="#fef9c3" opacity=".5"/><g transform="translate(70 205)"><ellipse rx="34" ry="8" fill="#facc15" stroke="#a16207" stroke-width="2"/><rect x="-2" y="-24" width="3" height="24" fill="#8b5a2b"/></g>`;for(let i=0;i<4;i++)s+=`<ellipse cx="${R()*360}" cy="${R()*80+10}" rx="70" ry="14" fill="#f1f5f9" opacity=".55"/>`;break;
    case 'core':s+=`<rect x="0" y="0" width="360" height="255" fill="#1c0a05" opacity=".55"/><rect x="0" y="0" width="360" height="40" fill="#e879f9" opacity=".45"/>`;for(let i=0;i<6;i++){const x=R()*340;s+=`<path d="M${x},255 Q${x+20},170 ${x+5},90 Q${x-10},40 ${x+15},0" stroke="#f97316" stroke-width="${4+R()*5}" fill="none" opacity=".75"/>`;}for(let i=0;i<5;i++){const x=20+i*72;s+=`<path d="M${x},255 L${x+12},180 L${x+28},200 L${x+40},150 L${x+56},255Z" fill="#292524" stroke="#ea580c" stroke-width="1.5"/>`;}s+=`<ellipse cx="180" cy="230" rx="120" ry="18" fill="#f97316" opacity=".8"/><ellipse cx="180" cy="230" rx="70" ry="9" fill="#fde047" opacity=".8"/><g transform="translate(290 70)"><circle r="16" fill="#e5e7eb" stroke="#94a3b8"/>`;for(let k=0;k<6;k++)s+=`<rect x="${-14+k*5}" y="-14" width="3" height="28" fill="#cbd5e1" opacity=".7"/>`;s+=`</g><g transform="translate(70 60)"><path d="M-18,0 q18,-18 36,0 q-18,10 -36,0Z" fill="#f43f5e"/><path d="M-22,-2 l-8,-8 M22,-2 l8,-8" stroke="#f43f5e" stroke-width="3"/></g>`;break;
    case 'door':s+=`<rect x="0" y="0" width="360" height="255" fill="#94a3b8" opacity=".35"/><rect x="0" y="150" width="360" height="105" fill="#64748b" opacity=".7"/>`;for(let i=0;i<12;i++)s+=`<path d="M${i*32},${170+(i%3)*22} q16,-8 32,0" stroke="#e2e8f0" stroke-width="2" fill="none" opacity=".7"/>`;s+=`<path d="M0,150 L50,120 L70,150Z M290,150 L330,115 L360,150Z" fill="#334155"/><rect x="160" y="85" width="44" height="95" fill="#5b3a1a" stroke="#3b2414" stroke-width="3"/><path d="M204,88 L226,96 L226,176 L204,178Z" fill="#8b5a2b" stroke="#3b2414" stroke-width="2"/><rect x="204" y="88" width="3" height="90" fill="#fef9c3" opacity=".9"/><circle cx="220" cy="136" r="2.5" fill="#d4a017"/>`;for(let i=0;i<25;i++)s+=`<circle cx="${R()*360}" cy="${R()*140}" r="${1+R()*1.5}" fill="#fff" opacity=".7"/>`;break;
    case 'address':s+=`<rect x="0" y="0" width="360" height="255" fill="#0c0a09" opacity=".45"/>`;for(let i=0;i<6;i++){const x=20+i*64;s+=`<rect x="${x}" y="30" width="22" height="190" fill="#292524" stroke="#ea580c" stroke-width="1.5"/>`;}s+=`<rect x="0" y="215" width="360" height="40" fill="#44403c"/><path d="M150,215 L160,165 L200,165 L210,215Z" fill="#1e3a5f" stroke="#d4a017" stroke-width="2"/><circle cx="180" cy="190" r="10" fill="#d4a017"/><rect x="120" y="40" width="120" height="30" rx="5" fill="#7f1d1d" stroke="#fde68a" stroke-width="2"/><text x="180" y="61" font-size="15" font-weight="900" text-anchor="middle" fill="#fde68a" font-family="sans-serif">APPLAUSE</text>`;for(let i=0;i<30;i++)s+=`<rect x="${R()*360}" y="${R()*150+40}" width="3" height="6" fill="${['#facc15','#16a34a','#dc2626'][i%3]}" opacity=".8"/>`;break;
    case 'corps':s+=`<rect x="0" y="0" width="360" height="255" fill="#431407" opacity=".35"/><rect x="0" y="200" width="360" height="55" fill="#7c2d12" opacity=".6"/><rect x="40" y="30" width="280" height="34" rx="4" fill="#1e3a5f"/><text x="180" y="54" font-size="17" font-weight="900" text-anchor="middle" fill="#fde68a" font-family="sans-serif">4,000 HOURS</text>`;for(let i=0;i<5;i++){const x=30+i*68;s+=`<ellipse cx="${x+15}" cy="${150}" rx="20" ry="13" fill="#d4a76a" stroke="#92400e" stroke-width="2"/><path d="M${x+2},146 l26,0" stroke="#92400e" stroke-width="2"/>`;}for(let i=0;i<3;i++){const x=40+i*110;s+=`<rect x="${x}" y="190" width="50" height="22" rx="4" fill="#166534"/><circle cx="${x+10}" cy="214" r="7" fill="#1c1917"/><circle cx="${x+40}" cy="214" r="7" fill="#1c1917"/><rect x="${x+40}" y="172" width="4" height="20" fill="#78716c"/>`;}for(let i=0;i<6;i++){const x=20+i*60;s+=`<path d="M${x},100 l6,-14 l6,14Z" fill="#fb923c" opacity=".9"/><rect x="${x+4}" y="100" width="4" height="14" fill="#57534e"/>`;}break;
    case 'vance':s+=`<rect x="0" y="0" width="360" height="255" fill="#4c1d95" opacity=".25"/>`;[[0,0,0],[1,0,1],[0,1,1],[1,1,0],[0,0,1],[1,1,1],[0,1,0],[1,0,0]].forEach((t,i)=>{const q=i/8*Math.PI*2,cx=180+Math.cos(q)*120,cy=120+Math.sin(q)*85;t.forEach((b,k)=>{s+=b?`<rect x="${cx-16}" y="${cy-12+k*9}" width="32" height="5" fill="#f2c94c"/>`:`<rect x="${cx-16}" y="${cy-12+k*9}" width="13" height="5" fill="#f2c94c"/><rect x="${cx+3}" y="${cy-12+k*9}" width="13" height="5" fill="#f2c94c"/>`;});});s+=`<circle cx="180" cy="120" r="34" fill="#7f1d1d" stroke="#f2c94c" stroke-width="4"/><path d="M180,86 a17,17 0 0 1 0,34 a17,17 0 0 0 0,34 a34,34 0 0 1 0,-68Z" fill="#f2c94c"/>`;for(let i=0;i<6;i++)s+=`<line x1="${30+i*60}" y1="230" x2="${60+i*60}" y2="250" stroke="#d6b370" stroke-width="3"/>`;break;
    case 'aerostat':s+=`<rect x="0" y="0" width="360" height="255" fill="#bae6fd" opacity=".35"/>`;for(let i=0;i<6;i++)s+=`<ellipse cx="${R()*360}" cy="${150+R()*60}" rx="${40+R()*30}" ry="12" fill="#fff" opacity=".8"/>`;for(let i=0;i<3;i++){const x=40+i*110,y=40+R()*50;s+=`<ellipse cx="${x+30}" cy="${y}" rx="38" ry="13" fill="#e5e7eb" stroke="#94a3b8"/><path d="M${x+10},${y+18} h40 l-6,10 h-28Z" fill="#7c4a12"/><line x1="${x+18}" y1="${y+12}" x2="${x+20}" y2="${y+18}" stroke="#475569"/><line x1="${x+42}" y1="${y+12}" x2="${x+40}" y2="${y+18}" stroke="#475569"/><rect x="${x+26}" y="${y-13}" width="8" height="26" fill="#d4a017" opacity=".6"/>`;}s+=`<rect x="0" y="225" width="360" height="30" fill="#4d5a3a"/>`;for(let i=0;i<5;i++)s+=`<path d="M${20+i*75},225 v-40 l8,-14 l8,14 v40Z" fill="#78716c"/>`;break;
    case 'kraszowice':s+=`<rect x="0" y="0" width="360" height="255" fill="#1c1917" opacity=".55"/><rect x="90" y="60" width="180" height="150" fill="#292524"/>`;for(let i=0;i<9;i++)s+=`<path d="M${92+i*20},60 l8,-22 l8,22Z" fill="#44403c"/>`;for(let i=0;i<3;i++)s+=`<rect x="${110+i*60}" y="90" width="14" height="28" fill="#7f1d1d" opacity=".8"/>`;s+=`<path d="M150,210 v-50 q30,-25 60,0 v50Z" fill="#0c0a09"/><rect x="0" y="210" width="360" height="45" fill="#3f3a35"/>`;for(let i=0;i<30;i++)s+=`<circle cx="${R()*360}" cy="${214+R()*36}" r="${2+R()*4}" fill="#facc15" opacity=".75"/>`;for(let i=0;i<7;i++)s+=`<circle cx="${110+i*24}" cy="52" r="5" fill="#dc2626"/>`;break;
    case 'vilnius':s+=`<rect x="0" y="0" width="360" height="255" fill="#1e1b4b" opacity=".25"/>`;for(let i=0;i<6;i++){const x=R()*340+10;s+=`<path d="M${x},0 l${R()*30-15},40 l${R()*30-15},40" stroke="#f2c94c" stroke-width="2" fill="none"/>`;for(let k=0;k<4;k++)s+=`<line x1="${x-6+R()*4}" y1="${10+k*18}" x2="${x+6+R()*4}" y2="${14+k*18}" stroke="#fde68a" stroke-width="2"/>`;}s+=`<rect x="0" y="200" width="360" height="55" fill="#15803d"/><rect x="150" y="120" width="44" height="90" fill="#b45309"/><path d="M146,120 L172,98 L198,120Z" fill="#7f1d1d"/><rect x="164" y="104" width="16" height="14" fill="#fde047"/>`;[[0,'#fdb913'],[1,'#006a44'],[2,'#c1272d']].forEach(([k,c])=>s+=`<rect x="290" y="${30+k*12}" width="50" height="12" fill="${c}"/>`);s+=`<line x1="290" y1="30" x2="290" y2="100" stroke="#57534e" stroke-width="3"/>`;break;
    case 'classroom':s+=`<rect x="40" y="25" width="280" height="110" fill="#14532d" stroke="#92400e" stroke-width="8"/><text x="180" y="70" font-size="16" text-anchor="middle" fill="#f1f5f9" font-family="cursive">Room 5B · Autumn 2004</text><text x="180" y="100" font-size="12" text-anchor="middle" fill="#cbd5e1" font-family="cursive">NO pencils under 4 in.</text>`;for(let i=0;i<4;i++){s+=`<rect x="${20+i*88}" y="190" width="64" height="12" fill="#b45309"/><rect x="${26+i*88}" y="202" width="6" height="30" fill="#78350f"/><rect x="${72+i*88}" y="202" width="6" height="30" fill="#78350f"/>`;}s+=`<rect x="325" y="140" width="22" height="26" rx="3" fill="#9ca3af"/><circle cx="347" cy="150" r="6" fill="#6b7280"/>`;for(let i=0;i<20;i++)s+=`<ellipse cx="${300+R()*55}" cy="${236+R()*16}" rx="4" ry="2" fill="#d6b370"/>`;break;
    case 'foreclosure':s+=`<rect x="0" y="0" width="360" height="255" fill="#0b0b14" opacity=".55"/>`;for(let i=0;i<40;i++)s+=`<circle cx="${R()*360}" cy="${R()*255}" r="${R()*1.4+.3}" fill="#fff"/>`;for(let i=0;i<5;i++){const x=30+i*68,y=150+R()*60;s+=`<path d="M${x},${y} l40,-8 l10,8 l-10,8Z" fill="#1f1f2e" stroke="#dc2626"/>`;}s+=`<path d="M20,120 L80,100 L140,110 L200,70 L260,80 L330,30" stroke="#dc2626" stroke-width="4" fill="none"/><text x="300" y="58" font-size="22" fill="#dc2626" font-family="sans-serif" font-weight="900">%</text><rect x="150" y="10" width="60" height="14" fill="#64748b"/><rect x="176" y="24" width="8" height="18" fill="#fde047"/>`;break;
    case 'reactor':s+=`<ellipse cx="180" cy="170" rx="150" ry="55" fill="#0e7490"/><ellipse cx="180" cy="170" rx="120" ry="40" fill="#22d3ee" opacity=".55"/><circle cx="180" cy="168" r="18" fill="#a3e635"/><circle cx="180" cy="168" r="30" fill="none" stroke="#a3e635" stroke-width="3" opacity=".6"/><path d="M110,165 q35,-30 70,-4 q35,-26 70,4 q-35,22 -70,8 q-35,14 -70,-8Z" fill="#164e63" opacity=".85"/><path d="M250,168 q30,6 50,26" stroke="#164e63" stroke-width="4" fill="none"/>`;for(let i=0;i<5;i++)s+=`<rect x="${30+i*72}" y="20" width="10" height="70" fill="#64748b"/><rect x="${18+i*72}" y="20" width="34" height="8" fill="#475569"/>`;s+=`<text x="180" y="245" font-size="14" font-weight="900" text-anchor="middle" fill="#ecfeff" font-family="sans-serif">BARNABY PILE No. 1</text>`;break;
    case 'pencilvania':s+=`<rect x="0" y="170" width="360" height="90" fill="#38bdf8" opacity=".7"/>`;for(let i=0;i<7;i++){const x=25+i*50,y=150+R()*20;s+=`<path d="M${x-18},${y+12} q18,-30 36,0Z" fill="#a8a29e" stroke="#78716c"/><rect x="${x-4}" y="${y-48}" width="8" height="44" fill="#facc15"/><rect x="${x-4}" y="${y-54}" width="8" height="6" fill="#fda4af"/>`;}for(let i=0;i<4;i++)s+=`<path d="M${40+i*85},215 l18,-3 l-2,6Z" fill="#475569"/>`;s+=`<rect x="290" y="20" width="44" height="28" fill="#facc15"/><rect x="290" y="34" width="44" height="14" fill="#1f2937"/><text x="312" y="45" font-size="9" text-anchor="middle" fill="#facc15" font-family="sans-serif" font-weight="900">2B</text>`;break;
    case 'cheese':for(let i=0;i<17;i++){const x=R()*330+15,y=R()*190+20,r=8+R()*14;s+=`<path d="M${x},${y} l${r*1.6},${-r*.5} l0,${r} l${-r*1.6},${r*.5}Z" fill="#fbbf24" stroke="#d97706"/><circle cx="${x+r*.7}" cy="${y+r*.1}" r="${r*.15}" fill="#d97706"/>`;}s+=`<rect x="150" y="190" width="60" height="44" rx="4" fill="#78350f"/><text x="180" y="217" font-size="10" text-anchor="middle" fill="#fde68a" font-family="sans-serif" font-weight="900">GRAVY</text><rect x="135" y="234" width="90" height="10" fill="#7e22ce"/>`;break;
    case 'nonsense':for(let i=0;i<7;i++){const x=R()*330+10,y=R()*120+20;s+=`<g transform="rotate(${R()*40-20} ${x} ${y})"><rect x="${x}" y="${y}" width="34" height="24" rx="5" fill="#cbd5e1" stroke="#64748b"/><rect x="${x+6}" y="${y-6}" width="9" height="8" fill="#d97706"/><rect x="${x+19}" y="${y-6}" width="9" height="8" fill="#d97706"/><path d="M${x},${y+6} l-12,-8 l4,12Z M${x+34},${y+6} l12,-8 l-4,12Z" fill="#fff"/></g>`;}for(let i=0;i<3;i++)s+=`<rect x="${30+i*115}" y="175" width="78" height="40" rx="4" fill="#111827"/><text x="${69+i*115}" y="203" font-size="20" font-family="monospace" font-weight="900" text-anchor="middle" fill="#4ade80">27:84</text>`;s+=`<circle cx="320" cy="40" r="16" fill="none" stroke="#facc15" stroke-width="5"/><line x1="320" y1="24" x2="320" y2="0" stroke="#facc15" stroke-width="4"/>`;break;
    case 'foundry':for(let i=0;i<5;i++){const x=20+i*72,h=90+R()*60;s+=`<rect x="${x}" y="${250-h}" width="26" height="${h}" fill="#3f3f46"/><rect x="${x-3}" y="${250-h}" width="32" height="8" fill="#52525b"/>`;for(let k=0;k<3;k++)s+=`<circle cx="${x+13+k*9}" cy="${236-h-k*22}" r="${10+k*5}" fill="#a1a1aa" opacity="${.45-k*.12}"/>`;}s+=`<rect x="0" y="215" width="360" height="40" fill="#27272a"/>`;for(let i=0;i<8;i++)s+=`<rect x="${10+i*45}" y="222" width="30" height="10" fill="#f97316" opacity="${.5+R()*.5}"/>`;s+=`<circle cx="300" cy="150" r="22" fill="none" stroke="#71717a" stroke-width="8" stroke-dasharray="7 5"/>`;break;
    case 'stillness':for(let i=0;i<9;i++){const x=20+i*38,h=110+R()*70;s+=`<rect x="${x}" y="${245-h}" width="16" height="${h-18}" fill="#facc15" stroke="#ca8a04"/><rect x="${x}" y="${245-h-10}" width="16" height="10" fill="#fda4af"/><path d="M${x},${227} L${x+8},${245} L${x+16},${227}Z" fill="#e7c9a0"/><path d="M${x+5},${239} L${x+8},${245} L${x+11},${239}Z" fill="#1f2937"/>`;}s+=`<rect x="140" y="190" width="80" height="50" fill="#c08a4a" stroke="#7c4a12" stroke-width="3"/><path d="M140,190 L220,240 M220,190 L140,240" stroke="#7c4a12" stroke-width="3"/>`;break;
    case 'peppermint':for(let i=0;i<9;i++){const x=R()*340+10,y=R()*200+20,r=12+R()*16;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#e11d48" stroke-width="2"/>`;for(let k=0;k<4;k++)s+=`<path d="M${x},${y} L${x+r*Math.cos(k*1.57)},${y+r*Math.sin(k*1.57)} A${r},${r} 0 0 1 ${x+r*Math.cos(k*1.57+.78)},${y+r*Math.sin(k*1.57+.78)}Z" fill="#e11d48"/>`;}for(let i=0;i<5;i++){const x=30+i*70;s+=`<path d="M${x},240 V170 q0,-22 18,-22 q18,0 18,18" stroke="#e11d48" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x},240 V170 q0,-22 18,-22 q18,0 18,18" stroke="#fff" stroke-width="9" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/>`;}break;
    case 'bunker':s+=`<path d="M0,110 Q180,80 360,110 L360,0 L0,0Z" fill="#8fb36a" opacity=".6"/><path d="M60,250 V150 Q180,95 300,150 V250Z" fill="#57534e"/><path d="M120,250 V175 Q180,145 240,175 V250Z" fill="#292524"/>`;for(let i=0;i<9;i++)s+=`<rect x="${70+i*26}" y="${150-Math.sin(i/8*Math.PI)*40}" width="20" height="5" fill="#64748b"/>`;s+=`<circle cx="180" cy="210" r="16" fill="#22d3ee" opacity=".4"/>`;break;
    case 'cosmic':for(let i=0;i<60;i++)s+=`<circle cx="${R()*360}" cy="${R()*250}" r="${R()*1.8+.4}" fill="#fff" opacity="${.4+R()*.6}"/>`;s+=`<ellipse cx="260" cy="90" rx="60" ry="14" fill="none" stroke="#c07bff" stroke-width="3"/><circle cx="260" cy="90" r="24" fill="#8b5cf6"/><circle cx="80" cy="180" r="40" fill="#0a3f5e" opacity=".8"/>`;break;
  }
  return s+`</svg>`;
}
const NODEPOS=[[14,74],[36,52],[60,70],[83,50],[70,22],[44,26],[18,32]];
function regionOpen(r){return missionUnlocked(r.ms[0]);}
function scrStory(m){
  const page=S.mapPage||1;const regs=REGIONS.filter(r=>r.map===page);const cur=nextMission();
  m.innerHTML=`<div class="maphead"><div class="mh-t">Select a Mission!</div><div class="mh-s">Map ${page}: ${['','The Reflection Saga','The Barnaby Wars','The Resurgence','The Eightfold Peace','The Great Betrayal','The Eightfold Denial','The Pencil Nerds Accord','The Seventeen Realms of the Triple Cheese','The Great Mending','The Greater Baltic States','The Twelve Missed Trains','The Solstice of Separate Paths','The Eternal Hour','The Weeping Core','The State of the Coalition'][page]}</div></div>
  <div class="mapwrap">${regs.map(r=>{const op=regionOpen(r);const done=r.ms.filter(x=>S.mc[x.id]).length;
    const pts=r.ms.map((x,i)=>NODEPOS[i]);
    return `<div class="tile ${op?'':'lock'}">${regionArt(r.theme,r.id)}
      <svg class="tpath" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2.5 2.5" vector-effect="non-scaling-stroke" opacity=".9"/></svg>
      <div class="tban"><span class="tn">${r.id}</span><div><b>${op?r.n:'??? (Classified)'}</b><small>${done}/${r.ms.length} cleared</small></div></div>
      ${r.ms.map((x,i)=>{const un=missionUnlocked(x);const cl=S.mc[x.id]||0;const p=NODEPOS[i];
        return `<button class="mnode ${x.boss?'boss':''} ${un?'':'lock'} ${cur===x?'cur':''}" style="left:${p[0]}%;top:${p[1]}%" ${un?`onclick="missionPanel('${x.id}')"`:''}><div class="mface">${un?portraitSVG(x.frag,{crop:'face',nobg:1}):'🔒'}</div>${cl?`<div class="troph">🏆</div><div class="mst">${'★'.repeat(cl)}</div>`:''}${cur===x?'<div class="pin">!</div>':''}<span class="mlab">${x.id}</span></button>`;}).join('')}
      ${op?'':`<div class="tlock">🔒 Clear the previous region</div>`}
    </div>`;}).join('')}</div>
  <div class="maptabs">${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(p=>regionPageOpen(p)?`<button class="${p===page?'on':''}" onclick="S.mapPage=${p};save();render()">${p}</button>`:`<button class="lk" onclick="toast('Clear Map ${p-1} to unlock Map ${p}')">🔒</button>`).join('')}</div>`;
  setTimeout(()=>{const c=$('.mnode.cur');if(c)c.scrollIntoView({block:'center'});},30);
}
function beatsEl(e){for(const k in ESIDE)if(ESIDE[k]===e&&e!=='AQ'&&e!=='ST')return k;return ECYCLE[(ECYCLE.indexOf(e)+5)%6];}
function missionMainEl(m){const b=m.enemies.find(x=>x[2])||m.enemies[0];return CH[b[0]].e;}
function missionPanel(id){
  const m=MS[id],r=REGIONS.find(x=>x.id===m.rid),c=CH[m.frag];const cl=S.mc[id]||0,left=playsLeft(m),first=!cl;
  const bonus=beatsEl(missionMainEl(m));const fN=first?(m.first||FRAG_FIRST[c.r]):FRAG_DROP[c.r];
  const own=S.roster[m.frag];const need=fragNeed(m.frag);
  const chip=e=>`<span class="chip" style="background:${ELEM[e].c}">${ELEM[e].i} ${ELEM[e].n}</span>`;
  modal(`<div class="mp-head" style="background:linear-gradient(90deg,${THEMES[r.theme][1]},${THEMES[r.theme][0]})"><div class="mp-tier">Tier ${r.id}: <b>${m.n}</b></div><div class="mp-reg">${r.n}</div></div>
  <div class="mp-desc">“${m.talk[0][1]}”<span> (${CH[m.talk[0][0]].n})</span></div>
  <div class="mp-row"><div><div class="mp-l">● REQUIRED</div>${m.req?chip(m.req):'<span class="chip" style="background:#ccc">None</span>'}</div><div><div class="mp-l">◎ ELIGIBLE</div>${chip(bonus)}<small> +20% ATK</small></div></div>
  <div class="mp-row"><div class="mp-l">RECOMMENDED: LEVEL <b>${m.lv}</b> · ☢ ${m.cost}</div><div class="mp-l">Team Power <b>${fmt(teamPower())}</b></div></div>
  <div class="mp-l" style="margin-top:6px">ENEMIES</div><div class="grid" style="padding:0;grid-template-columns:repeat(5,1fr)">${m.enemies.map(([eid,lv,b])=>mini(eid,{nolv:1,label:(b?'👑 ':'')+'Lv'+lv,click:`unitDetail('${eid}',1)`})).join('')}</div>
  <div class="mp-l" style="margin-top:8px">POSSIBLE REWARDS</div>
  <div class="rw-row"><div class="rw"><div class="rwf">${portraitSVG(m.frag,{crop:'face'})}</div><b>${fN}◆</b><small>${c.n.split(' ')[0]}</small></div>${first?`<div class="rw"><div class="rwi">🌰</div><b>${m.boss?60:30}</b><small>first</small></div>`:''}<div class="rw"><div class="rwi">⚙</div><b>${fmt(missionGold(m))}</b></div><div class="rw"><div class="rwi">📝</div><b>${missionDrafts(m)}</b></div></div>
  <div class="fragbar"><span>${c.n}: ${own?'Ascend':'Unlock'} ◆ ${fragCount(m.frag)}/${need===null?'MAX':need}</span><i style="width:${need?Math.min(100,fragCount(m.frag)/need*100):100}%"></i></div>
  <div class="row" style="margin-top:10px"><button class="btn gray" style="flex:1" ${cl===3?`onclick="playMission('${id}',1)"`:'disabled'}>LOOT${cl===3?'':' (3★)'}</button><button class="btn gray" style="flex:1.2" ${cl===3?`onclick="playMission('${id}',2)"`:'disabled'}>LOOT ALL${cl===3?` ×${Math.floor(S.stam/m.cost)}`:''}</button><button class="btn" style="flex:1.6" ${left>0?`onclick="playMission('${id}')"`:'disabled'}>BATTLE</button></div>
  <div class="mp-left">×${left} BATTLES LEFT TODAY · LOOT ${cl===3?'UNLIMITED (☢ '+m.cost+' each)':'UNLOCKS AT 3★'} ${cl?`· <a href="#" onclick="vn(MS['${id}'].talk.concat(MS['${id}'].win),null);return false">📜 Replay dialogue</a>`:''}</div>`,'sheet');
}
function missionGold(m){return 900+m.k*140;}
function missionDrafts(m){return 2+Math.floor(m.k/8);}
function continueStory(){const nm=nextMission();if(nm){S.mapPage=REGIONS.find(r=>r.id===nm.rid).map;go('story');setTimeout(()=>missionPanel(nm.id),60);}else{toast('All missions cleared! Farm fragments or hit the Raid.');go('story');}}
function playMission(id,sweep){
  if(sweep)return lootMission(id,sweep===2?Infinity:1);
  const m=MS[id];tickStam();
  if(S.stam<m.cost){closeModal();refillStam();return;}
  if(playsLeft(m)<=0){toast('No attempts left today for this mission.');return;}
  if(!S.team.some(Boolean)){toast('Your team is empty!');return;}
  if(m.req&&!S.team.some(x=>x&&CH[x].e===m.req)){toast(`Requires a ${ELEM[m.req].i} ${ELEM[m.req].n} unit in your team!`);return;}
  S.stam-=m.cost;save();closeModal();
  const go2=()=>startBattle({en:m.enemies,mission:id,bgEl:missionMainEl(m),bonusEl:beatsEl(missionMainEl(m))});
  if(!missionCleared(id))vn(m.talk,go2);else go2();
}
// Loot: unlimited runs (stamina only). times=Infinity spends all stamina ("Loot All").
function lootMission(id,times){
  const m=MS[id];tickStam();
  if((S.mc[id]||0)<3){toast('Loot unlocks at 3★.');return;}
  const n=Math.min(times,Math.floor(S.stam/m.cost));
  if(n<1){closeModal();refillStam();return;}
  S.stam-=n*m.cost;closeModal();
  const tot={first:false,gold:0,dr:0,gems:0,fN:0,unlocked:false};
  for(let i=0;i<n;i++){const rw=grantMission(m,3,1,true);tot.gold+=rw.gold;tot.dr+=rw.dr;tot.gems+=rw.gems;tot.fN+=rw.fN;tot.unlocked=tot.unlocked||rw.unlocked;quest('win');}
  save();render();showRewards(m,tot,3,n);
}
function grantMission(m,st,goldMult,loot){
  const first=!S.mc[m.id];S.mc[m.id]=Math.max(S.mc[m.id]||0,st);dailyCheck();if(!loot)S.day.mp[m.id]=(S.day.mp[m.id]||0)+1;
  const c=CH[m.frag];const gold=Math.round(missionGold(m)*(goldMult||1));const dr=missionDrafts(m);const gems=first?(m.boss?60:30):0;
  const fN=first?(m.first||FRAG_FIRST[c.r]):FRAG_DROP[c.r];const unlocked=addFrags(m.frag,fN);
  S.gold+=gold;S.drafts+=dr;S.gems+=gems;S.pass.xp+=20;
  return {first,gold,dr,gems,fN,unlocked};
}
function rewardsHTML(m,rw){const c=CH[m.frag];const need=fragNeed(m.frag);
  return `<div class="rw-row" style="justify-content:center"><div class="rw"><div class="rwf">${portraitSVG(m.frag,{crop:'face'})}</div><b>+${rw.fN}◆</b></div><div class="rw"><div class="rwi">⚙</div><b>+${fmt(rw.gold)}</b></div><div class="rw"><div class="rwi">📝</div><b>+${rw.dr}</b></div>${rw.gems?`<div class="rw"><div class="rwi">🌰</div><b>+${rw.gems}</b></div>`:''}</div>
  <div class="fragbar"><span>${c.n} ◆ ${fragCount(m.frag)}/${need===null?'MAX':need}${rw.unlocked?' · UNLOCKED!':''}</span><i style="width:${need?Math.min(100,fragCount(m.frag)/need*100):100}%"></i></div>`;}
function showRewards(m,rw,st,sweep){
  const can=Math.floor(S.stam/m.cost);
  const lootBtns=sweep?`<div class="row" style="margin-top:10px;gap:8px"><button class="btn gray" style="flex:1" onclick="playMission('${m.id}',1)">LOOT AGAIN<br><small>☢ ${m.cost}</small></button>${can?`<button class="btn purple" style="flex:1" onclick="playMission('${m.id}',2)">LOOT ALL ×${can}<br><small>☢ ${can*m.cost} of ${S.stam}</small></button>`:`<button class="btn purple" style="flex:1" onclick="closeModal();refillStam()">OUT OF ☢<br><small>refill to keep looting</small></button>`}</div>`:'';
  modal(`<div class="res-screen"><div class="big win" style="font-size:34px">${sweep?'LOOTED!'+(sweep>1?' ×'+sweep:''):'VICTORY!'}</div><div style="font-size:26px">${stars(st)}</div>${rewardsHTML(m,rw)}${lootBtns}<button class="btn" style="width:100%;margin-top:10px" onclick="closeModal()">OK</button></div>`);
  if(rw.unlocked)setTimeout(()=>{closeModal();splash(m.frag,true,'UNLOCKED!').then(render);},400);
}

function vn(lines,cb){
  let i=0;const d=document.createElement('div');d.className='vn';$('#app').appendChild(d);
  const show=()=>{if(i>=lines.length){d.remove();cb&&cb();return;}const [who,txt]=lines[i];const c=CH[who];
    d.innerHTML=`<div class="vp">${portraitSVG(who,{nobg:1,anim:1})}</div><div class="vb"><div class="vname">${c.n}</div>${txt}<div class="tap">▼ tap</div></div><button class="btn sm gray" style="position:absolute;top:10px;right:10px" onclick="event.stopPropagation();this.parentNode.remove();${cb?'VNCB()':''}">Skip ⏭</button>`;beep(500+Math.random()*200,.04,'triangle');};
  window.VNCB=()=>{cb&&cb();};
  d.onclick=()=>{i++;show();};show();
}

// ---------- SUMMON ----------
function scrSummon(m){
  const b=BANNERS.find(x=>x.id===BANNER_SEL);const P=pity(b.id);
  const canTix=S.tix>0;
  m.innerHTML=`<div class="btabs">${BANNERS.map(x=>`<button class="${x.id===BANNER_SEL?'on':''}" style="background:${x.bg}" onclick="BANNER_SEL='${x.id}';render()">${x.n}</button>`).join('')}</div>
  <div class="banner" style="background:${b.bg}">
    <div class="bh">${b.hero?portraitSVG(b.hero,{nobg:1}):echoSVG('echo_besson')}</div>
    <div class="bt"><div class="t1">${b.n}</div><div class="t2">${b.sub}</div><div class="t3">⏳ ${b.ends}</div>
    ${b.feat&&b.feat.length?`<div class="t3" style="margin-top:8px">UR rate-up: <b>${b.feat.map(id=>CH[id].n+' ('+CH[id].t+')').join(', ')}</b><br>SSR rate-up: ${b.featSSR.map(id=>CH[id].n).join(', ')}</div>`:''}
    ${b.echo?`<div class="t3" style="margin-top:8px">Equip 1 Echo per team. Each one's power comes from what that real person actually did.</div>`:''}
    </div>
  </div>
  <div class="pitybar">${b.echo?`SSR Echo pity: ${P.n}/40`:`UR pity: ${P.n}/90 ${P.g?'· <b style="color:#e08a00">Next UR is FEATURED (guaranteed)</b>':b.feat.length?'· 50/50 on next UR':''}`}<div class="bar"><i style="width:${P.n/(b.echo?40:90)*100}%"></i></div></div>
  <div class="pullrow">
    <button class="btn blue" onclick="pullFlow('${b.id}',1)">Summon ×1<small>${canTix?'🎫 1 ticket':'🌰 '+PULL_COST}</small></button>
    <button class="btn" onclick="pullFlow('${b.id}',10)">Summon ×10<small>🌰 ${PULL_COST*10}${S.firstTen&&!b.echo?' · SSR+ GUARANTEED':' · SR+ guaranteed'}</small></button>
  </div>
  <div class="hint" style="text-align:center">🎫 Brazil Nut Tickets: ${S.tix} · <a style="color:var(--sub)" href="#" onclick="ratesModal('${b.id}');return false">Rates & pool</a></div>`;
}
function ratesModal(bid){const b=BANNERS.find(x=>x.id===bid);
  modal(b.echo?`<h2>Rates: Legend Echoes</h2><div class="sk">SSR Echo 4% (pity 40) · SR Echo 26% · R unit 70%</div>${ECHOES.map(e=>`<div class="sk"><span class="${e.r}-t">${e.r}</span> <b>${e.n}</b> (${e.who})</div>`).join('')}`:
  `<h2>Rates</h2><div class="sk">UR 1% (soft pity from 74, hard pity 90) · SSR 4% · SR 25% · R 70%<br>10-pull: at least one SR+. Limited UR: 50/50, then guaranteed.</div>${['UR','SSR','SR','R'].map(r=>`<div class="sk">${rarT(r)} ${CHARS.filter(c=>c.r===r&&!UNLOCKS.includes(c.id)&&(!LIMITED.includes(c.id)||b.feat.includes(c.id))).map(c=>c.n+(c.n==='Andrew'||c.n==='Joseph'||c.n==='Barnaby'?' ('+c.t+')':'')).join(', ')}</div>`).join('')}`);}
async function pullFlow(bid,n){
  const tixUse=Math.min(S.tix,n);if(S.gems<(n-tixUse)*PULL_COST){modal(`<h2>Not enough Selenium 🌰</h2><p style="font-size:13px">You need ${(n-tixUse)*PULL_COST}. The Brazil nut bowl is empty.</p><button class="btn" style="width:100%" onclick="closeModal();go('shop')">Visit Shop (parody, free)</button>`);return;}
  const res=doPull(bid,n);if(!res)return;
  const rank={R:0,SR:1,SSR:2,UR:3};const rr=x=>x.echo?EC[x.echo].r:CH[x.cid].r;
  const best=res.reduce((a,x)=>rank[rr(x)]>rank[a]?rr(x):a,'R');
  const gl={R:'#8fc3ff',SR:'#d58cff',SSR:'#ffc21a',UR:'#ff6bd6'}[best];
  const d=document.createElement('div');d.className='pullfx';d.style.setProperty('--gl',gl);
  d.innerHTML=`<div class="rays"></div><div class="gate">🌰</div><div class="pulltxt">${pick(['CRACKING THE MONOLITH','CONSULTING MANKRANSO','CALCULATING SELENIUM','ASKING THE BOAT GUIDE'])}...</div><button class="btn sm gray" style="position:absolute;bottom:20px;right:16px;z-index:9" id="pskip">Skip ⏭</button>`;
  $('#app').appendChild(d);
  let skip=false;$('#pskip').onclick=()=>{skip=true;};
  for(let i=0;i<7&&!skip;i++){beep(220+i*90,.08,'triangle',.04);await new Promise(r=>setTimeout(r,170));}
  const fl=document.createElement('div');fl.className='flash';d.appendChild(fl);chime(best);
  await new Promise(r=>setTimeout(r,skip?60:450));
  d.querySelector('.gate').remove();d.querySelector('.pulltxt').remove();d.querySelector('#pskip').remove();
  d.classList.add('dark');
  // character splash for SSR/UR units
  if(!skip){for(const x of res){if(x.cid&&(rank[rr(x)]>=2)){await splash(x.cid,x.isNew);}}}
  const grid=document.createElement('div');grid.className='results'+(n===1?' one':'');
  grid.innerHTML=res.map(x=>{
    if(x.echo){const e=EC[x.echo];return `<div class="rcard"><div class="mini ${e.r}" onclick="echoDetail('${x.echo}')">${echoSVG(x.echo)}<span class="rb ${e.r}-t">${e.r}</span>${x.isNew?'<span class="new">NEW</span>':''}</div><div class="conv">${x.conv||e.n}</div></div>`;}
    const c=CH[x.cid];return `<div class="rcard"><div class="mini ${c.r}" onclick="unitDetail('${x.cid}')">${portraitSVG(x.cid)}<span class="rb ${c.r}-t">${c.r}</span><span class="el">${ELEM[c.e].i}</span>${x.isNew?'<span class="new">NEW</span>':''}</div><div class="conv">${x.conv||c.n}</div></div>`;}).join('');
  d.appendChild(grid);
  const cards=[...grid.children];
  for(let i=0;i<cards.length;i++){await new Promise(r=>setTimeout(r,skip?10:120));cards[i].classList.add('show');const r=rr(res[i]);if(r!=='R')beep(r==='UR'?1568:r==='SSR'?1046:784,.12,'triangle',.05);}
  const rw=document.createElement('div');rw.className='row';rw.style.cssText='gap:10px;margin-top:10px;z-index:3';
  rw.innerHTML=`<button class="btn gray" onclick="this.closest('.pullfx').remove();render()">OK</button><button class="btn" onclick="this.closest('.pullfx').remove();pullFlow('${bid}',${n})">Scout again ×${n}</button>`;
  d.appendChild(rw);
}
function splash(cid,isNew,label){
  return new Promise(res=>{
    const c=CH[cid],E=ELEM[c.e];
    const d=document.createElement('div');d.className='splash';
    d.innerHTML=`<div class="sp-bg" style="background:radial-gradient(circle at 60% 35%,#fff,${shade(E.c,.3)} 30%,${E.c} 60%,${E.d})"></div><div class="rays" style="--gl:#fff;opacity:.35"></div>
    <div class="sp-ch">${portraitSVG(cid,{crop:'full',nobg:1,anim:1})}</div>
    ${c.r==='UR'?'<div class="urbanner" style="top:6%">★ ULTRA RARE ★</div>':''}
    ${isNew?`<div class="sp-new">${label||'NEW!'}</div>`:''}
    <div class="sp-name"><div class="r ${c.r}-t">${c.r} ${'★'.repeat(c.r==='UR'?3:c.r==='SSR'?3:2)}</div><div class="n">${c.n}</div><div class="t">${E.i} ${c.t}</div></div>
    <div class="sp-q">“${c.q}”</div>`;
    $('#app').appendChild(d);chime(c.r);if(c.r==='UR')confetti(60);
    setTimeout(()=>{d.onclick=()=>{d.remove();res();};},500);
  });
}

// ---------- TEAM / COLLECTION ----------
function scrTeam(m){
  const syn=synergies(S.team);
  const owned=CHARS.filter(c=>S.roster[c.id]);
  let list=CHARS.slice();if(COL_FILTER!=='ALL')list=list.filter(c=>c.e===COL_FILTER||c.r===COL_FILTER);
  list.sort((a,b)=>(!!S.roster[b.id]-!!S.roster[a.id])||(['UR','SSR','SR','R'].indexOf(a.r)-['UR','SSR','SR','R'].indexOf(b.r)));
  m.innerHTML=`<div class="tabs"><button class="${TEAM_TAB==='team'?'on':''}" onclick="TEAM_TAB='team';render()">⚔ Team</button><button class="${TEAM_TAB==='col'?'on':''}" onclick="TEAM_TAB='col';render()">🗂 Collection (${owned.length}/${CHARS.length})</button><button class="${TEAM_TAB==='echo'?'on':''}" onclick="TEAM_TAB='echo';render()">✨ Echoes</button></div>`+
  (TEAM_TAB==='team'?`
  <div class="hint" style="margin-top:6px">Tap a slot, then tap a unit below to place it. Power: <b style="color:#e08a00">${fmt(teamPower())}</b></div>
  <div class="slots">${S.team.map((id,i)=>`<div class="slot ${TEAM_SLOT===i?'sel':''} ${id?'mini '+CH[id].r:''}" ${id?`data-cid="${id}"`:''} onclick="selSlot(${i})">${id?portraitSVG(id)+`<span class="rb ${CH[id].r}-t">${CH[id].r}</span><span class="el">${ELEM[CH[id].e].i}</span><div class="lv">Lv${S.roster[id].lv}</div>`:'+'}</div>`).join('')}</div>
  <div class="card"><div style="font-size:12px;font-weight:900;margin-bottom:4px">✨ Echo Slot</div>${S.echo?`<div class="echo-card"><div class="m mini ${EC[S.echo].r}" onclick="echoDetail('${S.echo}')">${echoSVG(S.echo)}</div><div style="font-size:12px"><b>${EC[S.echo].n}</b><br><span style="color:var(--sub)">${EC[S.echo].fx}</span></div></div>`:`<div class="hint" style="margin:0">No Echo equipped. Summon them on the Legend Echoes banner.</div>`}
  ${Object.keys(S.echoes).length?`<button class="btn sm purple" style="margin-top:6px" onclick="TEAM_TAB='echo';render()">Change Echo</button>`:''}</div>
  <div class="card"><div style="font-size:12px;font-weight:900">🔗 Active Synergies</div>${syn.length?syn.map(s=>`<div style="font-size:12px;margin-top:3px">▸ <b style="color:#e08a00">${s.n}</b>: ${s.d}</div>`).join(''):'<div class="hint" style="margin:4px 0 0">None. Try 3 of one element, or Andrew + Joseph.</div>'}
  <div style="font-size:10px;color:var(--mute);margin-top:6px">Element wheel: ✦Axion › 🌊Aquatic › ❄Steppe › ☢Gamma › 🥐Pastry › ⚙Manganese › ✦Axion (×1.5 dmg)<br>Side triangle: 🌊Aquatic › 🌋Core › 🦀Crustacean › 🌊Aquatic</div></div>
  <div class="hint">Your units (tap to ${TEAM_SLOT!==null?'place in slot '+(TEAM_SLOT+1):'view'})</div>
  <div class="grid">${owned.map(c=>mini(c.id,{frag:1,click:TEAM_SLOT!==null?`placeUnit('${c.id}')`:`unitDetail('${c.id}')`})).join('')}</div>`
  :TEAM_TAB==='col'?`
  <div class="tabs" style="flex-wrap:wrap">${['ALL','UR','SSR','SR','R',...Object.keys(ELEM)].map(f=>`<button style="flex:0 0 auto;padding:5px 8px" class="${COL_FILTER===f?'on':''}" onclick="COL_FILTER='${f}';render()">${ELEM[f]?ELEM[f].i:f}</button>`).join('')}</div>
  <div class="grid" style="margin-top:6px">${list.map(c=>charHidden(c.id)?`<div class="mini ${c.r} hidc" onclick="toast('Keep playing the story to reveal this character.')"><div class="hq">?</div><div class="hl">???</div></div>`:mini(c.id,{frag:1,locked:!S.roster[c.id],label:S.roster[c.id]?null:('◆'+fragCount(c.id)+'/'+UNLOCK_COST[c.r]),click:`unitDetail('${c.id}',${S.roster[c.id]?0:1})`})).join('')}</div>`
  :`<div class="hint" style="margin-top:6px">Legend Echoes are real people. Their power in battle comes from what they actually did, and the Archive tells the true story.</div>
  ${ECHOES.map(e=>{const own=S.echoes[e.id];return `<div class="card echo-card" style="${own?'':'opacity:.5'}"><div class="m mini ${e.r}" onclick="echoDetail('${e.id}')">${echoSVG(e.id)}</div><div style="flex:1;font-size:12px"><b>${e.n}</b> ${rarT(e.r)} ${own?'×'+own:''}<br><span style="color:var(--mute)">${e.who}</span><br><span style="color:var(--sub)">${e.fx}</span>${own?`<br><button class="btn sm ${S.echo===e.id?'gray':''}" style="margin-top:5px" onclick="S.echo='${S.echo===e.id?'':e.id}'||null;save();render()">${S.echo===e.id?'Unequip':'Equip'}</button>`:'<br><i style="color:var(--mute)">Not yet summoned</i>'}</div></div>`;}).join('')}`);
}
function selSlot(i){if(TEAM_SLOT===i&&S.team[i]){S.team[i]=null;TEAM_SLOT=null;save();}else TEAM_SLOT=i;render();}
function placeUnit(cid){const ex=S.team.indexOf(cid);if(ex>=0)S.team[ex]=S.team[TEAM_SLOT];S.team[TEAM_SLOT]=cid;TEAM_SLOT=null;save();beep(880,.06,'triangle');render();}
function unitDetail(cid,preview){
  const c=CH[cid];const o=S.roster[cid];delete S.newIds[cid];save();
  const lv=o?o.lv:1,st=o?o.star:1;const s=baseStats(cid,lv,st);
  const cap=starCap(st,cid);const need=o?expNeed(lv):0;
  const E=ELEM[c.e];
  modal(`<div class="detail-hero" style="background:linear-gradient(160deg,${shade(E.c,.55)},${E.c} 60%,${E.d})"><div class="dc">${portraitSVG(cid,{crop:'half',nobg:1,anim:1})}</div>${typeof ART!=='undefined'&&ART[cid]?`<button class="artbtn" onclick="artView('${cid}')">🖼 Illustration</button>`:''}
  <div class="di"><div>${rarT(c.r)} <span class="tag">${E.i} ${E.n}</span><span class="tag">${ROLE[c.role].i} ${ROLE[c.role].n}</span>${factionTag(cid)}</div>
  <div class="nm">${c.n}</div><div class="tt">${c.t}</div>
  ${o?`<div style="margin-top:6px;background:#fffd;display:inline-block;padding:1px 6px;border-radius:6px;font-size:12px;font-weight:800">${stars(st)}<span style="opacity:.25" class="stars">${'★'.repeat(5-st)}</span> Lv <b>${lv}</b>/${cap}</div>`:`<div style="margin-top:6px;background:#fffd;display:inline-block;padding:2px 6px;border-radius:6px;font-size:11px;font-weight:800">${c.unlock?'🔓 '+c.unlock:(preview?'Not owned. Scout to recruit!':'')}</div>`}
  <div class="qq">"${c.q}"</div></div></div>${cid==='pronin'?'<div class="sk" style="font-size:11.5px">🎖 <b>Historical figure</b> (1892–1978), portrayed as an anime hero of the fictional stingray war. His real biography is in the Archive.</div>':''}
  ${c.lvBonus?`<div class="sk lvtrait"><div class="n">⬆ ${c.lvTrait} <span class="tag" style="background:#facc15;color:#422006">+${c.lvBonus} Lv cap</span></div><div style="font-size:12px">${c.lvTraitD}</div></div>`:''}
  <div class="stat" style="margin-top:10px"><div>HP<b>${fmt(s.hp)}</b></div><div>ATK<b>${s.atk}</b></div><div>DEF<b>${s.def}</b></div><div>SPD<b>${s.spd}</b></div></div>
  ${skillsOf(c).map((s,i)=>`<div class="sk"><div class="n">${'✦'.repeat(i+1)} ${s.n} <span style="color:var(--mute);font-weight:400">(CD ${s.cd})</span>${i===2?' <span class="tag" style="background:#9b46e8;color:#fff">ULTIMATE</span>':''}</div>${s.d}</div>`).join('')}
  <div class="sk"><div class="n">◈ ${c.pa.n}</div>${c.pa.d}</div>
  ${o?levelBlock(cid):''}
  ${fragBlock(cid)}
  <div class="sk"><div class="n">📚 Declassified Archive</div>${c.cx.map(k=>CODEX[k]?`<a href="#" style="color:#1f86e8;margin-right:8px" onclick="codexOpen('${k}');return false">${CODEX[k].i} ${CODEX[k].n}</a>`:'').join(' ')}</div>`);
  if(o&&o.lv<starCap(o.star,cid))lvUpd(cid);
}
function fragBlock(cid){const c=CH[cid];const own=S.roster[cid];const need=fragNeed(cid);const have=fragCount(cid);const src=fragSources(cid);
  return `<div class="sk"><div class="n">◆ Fragments</div><div class="fragbar"><span>${own?(need===null?'MAX ★':'Ascend to '+(own.star+1)+'★'):'Unlock'} · ◆ ${have}/${need===null?'—':need}</span><i style="width:${need?Math.min(100,have/need*100):100}%"></i></div>
  ${own&&need!==null?`<button class="btn sm purple" style="margin-top:6px" ${have>=need?`onclick="if(ascend('${cid}')){chime('SSR');toast('${c.n.replace(/'/g,"\\'")} ascended!');reopenDetail('${cid}')}"`:'disabled'}>★ Ascend</button>`:''}
  <div style="font-size:11px;color:var(--sub);margin-top:6px">${src.length?'Drops from missions: '+src.map(id=>`<a href="#" style="color:#1f86e8;font-weight:800" onclick="closeModal();S.mapPage=REGIONS.find(r=>r.id===MS['${id}'].rid).map;go('story');setTimeout(()=>missionPanel('${id}'),80);return false">${id}</a>`).join(', '):'Only from Scouting (or duplicate pulls).'} Unlock costs: R 10 · SR 30 · SSR 80 · UR 150.</div></div>`;}
function expNeed(lv){return Math.ceil((2+lv*0.6));}
function levelUp(cid,n){const o=S.roster[cid];let done=0;
  while(n-->0&&o.lv<starCap(o.star,cid)){const d=expNeed(o.lv),g=o.lv*350;if(S.drafts<d||S.gold<g)break;S.drafts-=d;S.gold-=g;o.lv++;done++;}
  if(!done){toast('Not enough Drafts or Manganese. Clear stages, or claim daily rewards!');return;}
  quest('lvl');save();beep(1046,.1,'triangle',.05);toast(`${CH[cid].n} reached Lv ${o.lv}!`);render();unitDetail(cid);}
function echoDetail(eid){const e=EC[eid];
  modal(`<div style="display:flex;gap:10px"><div class="mini ${e.r}" style="width:40%;flex:none">${echoSVG(eid)}</div><div><div>${rarT(e.r)} <span class="tag">LEGEND ECHO</span></div><div style="font-size:18px;font-weight:900;margin-top:4px">${e.n}</div><div style="font-size:12px;color:var(--sub)">${e.who}</div></div></div>
  <div class="sk"><div class="n">📜 The Real Deed</div>${e.deed}</div><div class="sk"><div class="n">⚡ In Battle</div>${e.fx}</div>
  <div class="sk"><a href="#" style="color:#1f86e8" onclick="codexOpen('${e.cx}');return false">📚 Read the Archive entry</a></div>
  <div class="disclaim">Echoes honor real people's real public achievements.${eid==='echo_pronin'?' General Pronin also joins the story as a playable UR: clear Chapter 6.':''}</div>`);}

// ---------- SHOP ----------
function scrShop(m){
  m.innerHTML=`<div class="head-ribbon">💎 Shop</div><div class="disclaim" style="text-align:left;margin:0 12px 6px">⚠ PARODY SHOP: no real money and no payment info. Every "purchase" is free. Prices are for comedic effect only.</div>
  <div class="card" style="background:linear-gradient(135deg,#43ff8e33,#0b1f1466)"><div class="shopitem"><div class="ic">☢</div><div class="info"><b>${MONTHLY.n}</b><small>${MONTHLY.d}</small>${S.monthly.until>Date.now()?`<br><small style="color:#16a34a">Active · ${Math.ceil((S.monthly.until-Date.now())/864e5)} days left</small>`:''}</div><button class="btn sm" onclick="fakeBuy('monthly')">${MONTHLY.price}</button></div></div>
  ${SHOP.map(p=>`<div class="card"><div class="shopitem"><div class="ic">${p.ic}</div><div class="info"><b>${p.n}</b><small>🌰 ${fmt(p.g)} Selenium ${p.bonus?'· '+p.bonus:''}</small></div><button class="btn sm" onclick="fakeBuy('${p.id}')">${p.price}</button></div></div>`).join('')}
  <div class="head-ribbon">⚙ Exchange</div>
  <div class="card"><div class="shopitem"><div class="ic">🎫</div><div class="info"><b>Brazil Nut Ticket</b><small>1 free summon on any banner</small></div><button class="btn sm purple" onclick="exch('tix')">🌰 160</button></div></div>
  <div class="card"><div class="shopitem"><div class="ic">📝</div><div class="info"><b>20 Reflection Drafts</b><small>Level-up material. None are 500 words.</small></div><button class="btn sm blue" onclick="exch('draft')">⚙ 15k</button></div></div>
  <div class="card"><div class="shopitem"><div class="ic">⚙</div><div class="info"><b>30,000 Manganese</b><small>At exactly 5.3% purity</small></div><button class="btn sm purple" onclick="exch('gold')">🌰 50</button></div></div>
  <div class="card"><div class="shopitem"><div class="ic">☢</div><div class="info"><b>Refill Knee Reactor</b><small>Full stamina</small></div><button class="btn sm purple" onclick="exch('stam')">🌰 50</button></div></div>
  <div class="disclaim">Lifetime "spending": ${S.spent?'$'+S.spent.toFixed(2)+' of imaginary money':'$0.00'}. Joseph would be proud.</div>`;
}
function fakeBuy(id){
  const p=id==='monthly'?{n:MONTHLY.n,price:MONTHLY.price}:SHOP.find(x=>x.id===id);
  modal(`<h2 style="margin-top:0">Confirm "Purchase"</h2><div class="sk" style="font-size:13px"><b>${p.n}</b><br>Price: ${p.price}</div>
  <div class="sk" style="font-size:12px;color:#c47a00">This is a joke store. No payment is collected, no card is needed, and nothing leaves this page. The "transaction" is processed by Mankranso Subterranean Payments™, a fictional company.</div>
  <button class="btn" style="width:100%;margin-top:8px" onclick="doFakeBuy('${id}')">✔ Authorize with 5.3% Manganese Signature</button>`);
}
function doFakeBuy(id){
  closeModal();
  if(id==='monthly'){S.gems+=300;S.monthly.until=Math.max(Date.now(),S.monthly.until)+30*864e5;S.spent+=4.99;toast('☢ Monthly pass active! +300 Selenium (+100/day on the Events page)');}
  else{const p=SHOP.find(x=>x.id===id);S.gems+=p.g;const pr=parseFloat((p.price.match(/[\d.]+/)||[0])[0]);S.spent+=pr||0;
    if(id==='p5')S.title='Sovereign of Absolute Evil';if(id==='p6')S.title='Backed by Big Lad Japan';
    toast(`+${fmt(p.g)} Selenium! ${id==='p6'?'The ghost of a stoic cowboy nods.':''}`);}
  confetti(50);chime('SSR');save();render();
}
function exch(k){
  if(k==='tix'){if(S.gems<160)return toast('Need 160 🌰');S.gems-=160;S.tix++;}
  if(k==='draft'){if(S.gold<15000)return toast('Need 15k ⚙');S.gold-=15000;S.drafts+=20;}
  if(k==='gold'){if(S.gems<50)return toast('Need 50 🌰');S.gems-=50;S.gold+=30000;}
  if(k==='stam'){if(S.gems<50)return toast('Need 50 🌰');S.gems-=50;S.stam=STAM_MAX;}
  save();beep(880,.08,'triangle');toast('Exchanged!');render();
}
function refillStam(){modal(`<h2 style="margin-top:0">☢ Knee Reactor Low</h2><p style="font-size:13px">Stamina: ${S.stam}/${STAM_MAX}. It regenerates 1 every ${STAM_MIN} minutes, or you can vent the coolant early.</p><button class="btn" style="width:100%" onclick="closeModal();exch('stam')">Refill for 🌰 50</button>`);}

// ---------- EVENTS ----------
function scrEvents(m){
  dailyCheck();
  const li=S.login.n%7;const claimedToday=S.login.last===today();
  const mon=S.monthly.until>Date.now();
  m.innerHTML=`<div class="head-ribbon">🎁 Events & Daily</div>
  <div class="card"><div style="font-weight:900;margin-bottom:6px">📅 7-Day Login Bonus</div><div class="cal">${LOGIN.map((r,i)=>{const got=i<li||(claimedToday&&i===((S.login.n-1)%7));return `<div class="${got?'got':''} ${!claimedToday&&i===li?'now':''}"><b>D${i+1}</b><br>${r.g?'🌰'+r.g:r.gold?'⚙'+fmt(r.gold):r.draft?'📝'+r.draft:'🎫'+r.tix}${got?'<br>✔':''}</div>`;}).join('')}</div>
  <button class="btn" style="width:100%;margin-top:8px" ${claimedToday?'disabled':''} onclick="claimLogin()">${claimedToday?'Come back tomorrow':'Claim Day '+(li+1)}</button></div>
  ${mon?`<div class="card row"><div style="flex:1;font-size:12px"><b>☢ Monthly Pass</b><br>+100 Selenium daily</div><button class="btn sm" ${S.monthly.last===today()?'disabled':''} onclick="S.monthly.last=today();S.gems+=100;save();toast('+100 Selenium');render()">${S.monthly.last===today()?'Claimed':'Claim'}</button></div>`:''}
  <div class="card"><div style="font-weight:900">📋 Daily Quests</div>${QUESTS.map(q=>{const p=Math.min(q.need,S.day.q[q.k]||0);const done=p>=q.need,cl=S.day.qc[q.id];return `<div class="qrow"><div class="p">${q.n} <span style="color:var(--mute)">${p}/${q.need}</span><div class="bar"><i style="width:${p/q.need*100}%"></i></div></div><button class="btn sm ${cl?'gray':''}" ${!done||cl?'disabled':''} onclick="claimQuest('${q.id}')">${cl?'✔':'🌰'+q.g}</button></div>`;}).join('')}</div>
  <div class="card" style="background:linear-gradient(135deg,#7c3aed33,#facc1544)"><div class="row"><div style="width:70px" class="mini UR">${portraitSVG('andrew_sov')}</div><div style="flex:1;font-size:12px"><b>🍍 FACT or NONSENSE?</b><br>Sovereign Andrew mixes real facts with pure nonsense. Sort them out! +15 Selenium per correct answer.<br>Rounds today: ${Math.max(0,FON_DAILY-(S.day.fon||0))}/${FON_DAILY}</div></div><button class="btn purple" style="width:100%;margin-top:8px" ${(S.day.fon||0)>=FON_DAILY?'disabled':''} onclick="fonStart()">${(S.day.fon||0)>=FON_DAILY?'Come back tomorrow':'Play (5 questions)'}</button></div>
  <div class="card" style="background:linear-gradient(135deg,#ec489933,#0e749033)"><div class="row"><div style="width:70px" class="mini SR">${portraitSVG('boba_pilot')}</div><div style="flex:1;font-size:12px"><b>🧋 RAID: ${RAID.n}</b><br>Spinning at 45,000 RPM. Deal as much damage as you can in 6 rounds.<br>Tries today: ${RAID.tries-S.day.raid}/${RAID.tries}</div></div><button class="btn red" style="width:100%;margin-top:8px" onclick="openRaid()">Enter Raid</button></div>
  <div class="card"><div class="row"><div style="font-size:30px">🎫</div><div style="flex:1;font-size:12px"><b>Pure Axion Pass: Season 1</b><br>Tier ${Math.min(PASS_TIERS,Math.floor(S.pass.xp/100))}/${PASS_TIERS}. Earn XP from battles.</div><button class="btn sm purple" onclick="openPass()">Open</button></div></div>`;
}
function claimLogin(){const r=LOGIN[S.login.n%7];S.login.n++;S.login.last=today();if(r.g)S.gems+=r.g;if(r.gold)S.gold+=r.gold;if(r.draft)S.drafts+=r.draft;if(r.tix)S.tix+=r.tix;save();chime('SR');toast('Claimed: '+r.t);render();}
function claimQuest(id){const q=QUESTS.find(x=>x.id===id);S.day.qc[id]=1;S.gems+=q.g;save();chime('SR');toast('+'+q.g+' Selenium');render();}
function openPass(){
  const tier=Math.floor(S.pass.xp/100);
  const fr=i=>i%5===4?{t:'🎫 1 Ticket',a:()=>S.tix++}:i%2?{t:'📝 8 Drafts',a:()=>S.drafts+=8}:{t:'⚙ 15k',a:()=>S.gold+=15000};
  const pr=i=>i%10===9?{t:'🌰 400',a:()=>S.gems+=400}:{t:'🌰 80',a:()=>S.gems+=80};
  window.PASSCLAIM=(i,p)=>{const r=(p?pr:fr)(i);r.a();(p?S.pass.cp:S.pass.cf)[i]=1;save();beep(1046,.08,'triangle');openPass();render();};
  modal(`<h2 style="margin-top:0">🎫 Pure Axion Pass · S1</h2><div class="hint" style="margin:0 0 6px">XP: ${S.pass.xp} (100 per tier). Wins +40, other actions +10.</div>
  ${S.pass.prem?'<div class="sk" style="color:#16a34a">✔ Premium track unlocked</div>':`<button class="btn purple" style="width:100%" onclick="S.pass.prem=true;S.spent+=9.99;save();confetti();openPass()">Unlock Premium ($9.99, parody, free)</button>`}
  <div class="passrow" style="font-weight:900;color:var(--mute)"><span>Tier</span><span>Free</span><span>Premium</span></div>
  ${[...Array(PASS_TIERS)].map((_,i)=>{const ok=tier>i;const f=fr(i),p=pr(i);return `<div class="passrow"><b>${i+1}</b><button class="${S.pass.cf[i]?'done':ok?'ok':''}" ${ok&&!S.pass.cf[i]?`onclick="PASSCLAIM(${i},0)"`:'disabled'}>${f.t}</button><button class="${S.pass.cp[i]?'done':ok&&S.pass.prem?'ok':''}" ${ok&&S.pass.prem&&!S.pass.cp[i]?`onclick="PASSCLAIM(${i},1)"`:'disabled'}>${S.pass.prem?'':'🔒'}${p.t}</button></div>`;}).join('')}`);
}
function openRaid(){
  dailyCheck();const left=RAID.tries-S.day.raid;
  const board=[...RAID.rivals,['You',S.raidBest]].sort((a,b)=>b[1]-a[1]);
  modal(`<h2 style="margin-top:0">🧋 ${RAID.n}</h2><div class="row"><div class="mini SR" style="width:90px;flex:none">${portraitSVG('boba_pilot')}</div><div style="font-size:12px">Boss Lv ${RAID.lvl}, absurdly tanky. You get 6 rounds; damage dealt is your score.<br><b>Hint:</b> Laura suggests maple syrup. Also, 🌊 Aquatic is weak to ✦ Axion.<br>Rewards: 🌰 40 + ⚙ per damage.</div></div>
  <div class="sk"><div class="n">🏆 Damage Leaderboard</div>${board.map((r,i)=>`<div style="display:flex;justify-content:space-between;${r[0]==='You'?'color:#e08a00;font-weight:900':''}"><span>${i+1}. ${r[0]}</span><span>${fmt(r[1])}</span></div>`).join('')}</div>
  <button class="btn red" style="width:100%" ${left<=0?'disabled':''} onclick="closeModal();startRaid()">${left>0?`⚔ Attack (${left} left)`:'No tries left today'}</button>`);
}
function startRaid(){if(!S.team.some(Boolean))return toast('Team is empty!');S.day.raid++;quest('raid');save();startBattle({en:[[RAID.boss,RAID.lvl,2]],raid:true,bgEl:'AQ'});}

// ---------- ARCHIVE ----------
function scrArchive(m){
  const u=codexUnlocked();const keys=Object.keys(CODEX);
  m.innerHTML=`<div class="head-ribbon">📚 Declassified Archive</div><div class="hint">The REAL facts behind the thread. Unlock entries by recruiting units, summoning Echoes and clearing chapters. ${Object.keys(u).length}/${keys.length} unlocked.</div>
  <div class="card">${keys.sort((a,b)=>(!!u[b]-!!u[a])).map(k=>{const c=CODEX[k];return u[k]?`<div class="cx" onclick="codexOpen('${k}')"><div class="i">${c.i}</div><div><div class="t">${c.n} ${S.codexRead[k]?'':'<span class="tag" style="background:#ff3b5c">NEW</span>'}</div><div class="f">${c.f.slice(0,90)}...</div></div></div>`:`<div class="cx lock"><div class="i">🔒</div><div><div class="t">??? Classified</div><div class="f">Unlock by recruiting the right unit, or by clearing a chapter.</div></div></div>`;}).join('')}</div>`;
}
function codexOpen(k){const c=CODEX[k];if(!codexUnlocked()[k]){toast('🔒 Still classified!');return;}if(!S.codexRead[k]){S.codexRead[k]=1;quest('codex');save();}
  modal(`<div style="font-size:44px;text-align:center">${c.i}</div><h2 style="text-align:center;margin:4px 0">${c.n}</h2><div class="sk" style="font-size:14px;line-height:1.45">${c.f}</div><div class="disclaim">Declassified Archive · real-world facts</div>`);}

// ---------- SETTINGS ----------
const PERF_NAMES={auto:'Auto',high:'High',phone:'Phone',lite:'Lite'};
function perfLabel(){const p=PF();return p.pick==='auto'?`Auto (${PERF_NAMES[p.mode]})`:PERF_NAMES[p.pick];}
function cyclePerf(){const o=['auto','high','phone','lite'];S.perf=o[(o.indexOf(S.perf||'auto')+1)%o.length];save();perfInit();flush3D();openSettings();}
function openSettings(){modal(`<h2 style="margin-top:0">⚙ Settings</h2>
  <div class="sk row" style="justify-content:space-between">Sound <button class="btn sm ${S.sound?'':'gray'}" onclick="S.sound=!S.sound;save();openSettings()">${S.sound?'ON':'OFF'}</button></div>
  <div class="sk row" style="justify-content:space-between">Battle speed <button class="btn sm blue" onclick="S.speed=S.speed>=3?1:S.speed+1;save();openSettings()">${S.speed}×</button></div>
  ${typeof PF==='function'?`<div class="sk"><div class="row" style="justify-content:space-between">Graphics <button class="btn sm blue" onclick="cyclePerf()">${perfLabel()}</button></div><div style="font-size:11px;color:var(--sub);margin-top:4px">${{high:'Full-size textures, more models kept ready. Best on computers.',phone:'Half-size textures and small caches so phones do not run out of memory.',lite:'Still pictures and 2D battles. Use this if the game still crashes.'}[PF().mode]}</div></div>`:''}
  <div class="sk" style="font-size:12px"><b>About</b><br>A parody gacha built from a very long email thread between Andrew and Joseph. All shop purchases are fake and free. Legend Echoes honor real people's real achievements; everyone else is fiction, history or friends.</div>
  <div class="sk" style="font-size:11px;color:var(--sub)"><b>3D models</b>: every character is built on the VRM 1.0 sample avatar <i>VRM1_Constraint_Twist_Sample</i> © 2022 pixiv Inc. (VRM Public License 1.0), restyled in code. Illustrations by a friend of the thread.</div>
  <button class="btn red" style="width:100%;margin-top:8px" onclick="askConfirm('Erase all progress? Barnaby wins.',()=>{try{localStorage.removeItem(SAVE_KEY)}catch(e){};S=freshState();save();closeModal();go('home');})">Reset Save</button>`);}

// ===================== BATTLE UI =====================
const FX={
  el(u){return document.querySelector(`.unit[data-u="${u.uid}"]`);},
  float(u,t,cls){const e=this.el(u);if(!e)return;const d=document.createElement('div');d.className='flt '+(cls||'');d.textContent=t;d.style.marginLeft=(Math.random()*30-15)+'px';e.appendChild(d);setTimeout(()=>d.remove(),1000);},
  shake(u){const e=this.el(u);if(!e)return;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');beep(120+Math.random()*60,.06,'sawtooth',.03);},
  lunge(u){const e=this.el(u);if(!e)return;e.classList.add('lunge');setTimeout(()=>e.classList.remove('lunge'),220);},
  dead(u){const e=this.el(u);if(e)e.classList.add('dead');beep(90,.3,'square',.04);},
  round(){const b=$('.battle');if(!b)return;$('#rd').textContent=(B.raid?'RAID · ':'')+'Round '+B.round+(B.maxRounds?'/'+B.maxRounds:'')+(B.round>10?' · 🔥 ENRAGE +'+((B.round-10)*12)+'%':'');const d=document.createElement('div');d.className='roundbig';d.textContent='ROUND '+B.round;b.appendChild(d);setTimeout(()=>d.remove(),900);},
  async cutin(u,name){
    const b=$('.battle');if(!b)return;const E=ELEM[u.el];
    const d=document.createElement('div');d.className='cutin';d.style.setProperty('--c1',E.c);d.style.setProperty('--c2',E.d);
    d.innerHTML=`<div class="strip"></div><div class="cp">${portraitSVG(u.cid,{nobg:1})}</div><div class="cn">${name}</div>`;
    if(u.side==='E'){d.querySelector('.cp').style.cssText+='left:auto;right:0;transform:scaleX(-1)';d.querySelector('.cn').style.cssText+='right:auto;left:12px;text-align:left';}
    b.appendChild(d);chime(u.c.r==='R'?'SR':'SSR');await sleep(850);d.remove();
  },
  async echoCut(eid){const b=$('.battle');if(!b)return;const e=EC[eid];const d=document.createElement('div');d.className='cutin';d.style.setProperty('--c1','#ffcc33');d.style.setProperty('--c2','#3a2a08');
    d.innerHTML=`<div class="strip"></div><div class="cp">${echoSVG(eid)}</div><div class="cn">LEGEND ECHO<br>${e.n}<div style="font-size:11px;font-style:normal;margin-top:4px;font-weight:700">${e.deed}</div></div>`;b.appendChild(d);chime('UR');await sleep(1600);d.remove();},
  wheels(){if(!B)return;B.units.forEach(u=>{const e=this.el(u);if(!e)return;const w=e.querySelector('.gw');if(!w)return;const p=u.alive?Math.min(100,u.g/ATB_G*100):0;w.style.setProperty('--p',p.toFixed(1));w.classList.toggle('full',p>=99.9||B.active===u);});},
  update(){
    if(!B)return;
    B.units.forEach(u=>{const e=this.el(u);if(!e)return;
      e.querySelector('.hpb i').style.width=Math.max(0,u.hp/u.maxhp*100)+'%';
      e.querySelector('.hpb s').style.width=Math.min(100,u.shield/u.maxhp*100)+'%';
      e.classList.toggle('active',B.active===u);
      e.classList.toggle('tgt',B.target===u&&u.alive);
      e.querySelector('.st').innerHTML=statusHTML(u);
      const cd=e.querySelector('.cdb');const rdy=!(u.silence>0)&&u.cds.some(c=>c===0);cd.className='cdb'+(rdy?' rdy':'');cd.innerHTML=u.cds.map(c=>c===0&&!(u.silence>0)?'✦':c===0?'✕':c).join('·');
    });
    this.wheels();
    const ap=$('#actp');if(!ap)return;
    if(B.waiting){const u=B.waiting.u;const sl=u.silence>0;
      ap.innerHTML=`<div style="width:100%"><div class="who">${u.name}'s turn${sl?' · 🔇 silenced':''} · tap an enemy to target</div><div class="row skrow" style="margin-top:6px"><button class="btn blue" style="flex:.8" onclick="pAct('atk')">⚔ Attack</button>${skillsOf(u.c).map((s,i)=>{const ok=u.cds[i]===0&&!sl;return `<button class="btn ${ok?(i===2?'purple':''):'gray'} skb" ${ok?'':'disabled'} onclick="pAct('sk',${i})"><b>${'✦'.repeat(i+1)}</b> ${s.n}${u.cds[i]?` <i>(${u.cds[i]})</i>`:''}</button>`;}).join('')}</div></div>`;
    }else ap.innerHTML=`<div class="who" style="opacity:.6">${B.over?'':S.auto?'AUTO battle...':'...'}</div>`;
  }
};
function pAct(a,i){if(!B||!B.waiting)return;const w=B.waiting;B.waiting=null;w.res({act:a,i:i||0,target:B.target});FX.update();}
const ST_LBL={atk:'ATK',def:'DEF',spd:'SPD',crit:'CRIT',evade:'EVA',thorns:'THORN'};
// status chips with a subscript = turns left
function statusHTML(u){const st=[];const sub=n=>`<sub>${n}</sub>`;
  if(u.stun)st.push(`<span class="sx bad">💫${sub(u.stun)}</span>`);
  if(u.silence>0)st.push(`<span class="sx bad">🔇${sub(u.silence)}</span>`);
  if(u.taunt)st.push(`<span class="sx good">🛡${sub(u.taunt)}</span>`);
  if(u.dots.length)st.push(`<span class="sx bad">🔥${sub(Math.max(...u.dots.map(d=>d.tr)))}</span>`);
  const agg={};u.buffs.forEach(b=>{const a=agg[b.s]||(agg[b.s]={v:0,tr:0});a.v+=b.a;a.tr=Math.max(a.tr,b.tr);});
  for(const k in agg){const a=agg[k];if(a.v>0)st.push(`<span class="sx up">▲${ST_LBL[k]||k}${sub(a.tr)}</span>`);else if(a.v<0)st.push(`<span class="sx dn">▼${ST_LBL[k]||k}${sub(a.tr)}</span>`);}
  return st.join('');}
function pTarget(uid){if(!B)return;const u=B.units.find(x=>x.uid===uid);if(u&&u.side==='E'&&u.alive){B.target=u;FX.update();beep(700,.04,'square',.03);}else if(u&&u.side==='A')unitDetailBattle(u);}
function unitDetailBattle(u){toast(`<b>${u.name}</b> · HP ${Math.round(u.hp)}/${u.maxhp} · ATK ${Math.round(eff(u,'atk'))} · DEF ${Math.round(eff(u,'def'))} · SPD ${Math.round(eff(u,'spd'))}<br>${skillsOf(u.c).map((s,i)=>`${'✦'.repeat(i+1)} <b>${s.n}</b>${u.cds[i]?` (CD ${u.cds[i]})`:''}`).join('<br>')}`);}
function toggleAuto(){S.auto=!S.auto;save();$('#autob').classList.toggle('on',S.auto);if(S.auto&&B&&B.waiting){const i=aiSkill(B.waiting.u);pAct(i>=0?'sk':'atk',i);}}
function cycleSpeed(){S.speed=S.speed>=3?1:S.speed+1;save();$('#spdb').textContent=S.speed+'×';}
function flee(){if(!B)return;askConfirm('Retreat? Stamina will not be refunded.',()=>{if(!B)return;B.over='flee';if(B.waiting){const w=B.waiting;B.waiting=null;w.res({act:'atk'});}});}
function askConfirm(t,yes){const d=document.createElement('div');d.className='modal';d.style.zIndex=80;d.innerHTML=`<div class="box" style="text-align:center"><div style="font-size:15px;font-weight:800;margin:8px 0 14px">${t}</div><div class="row"><button class="btn gray" style="flex:1">Cancel</button><button class="btn red" style="flex:1">Confirm</button></div></div>`;const [n,y]=d.querySelectorAll('button');n.onclick=()=>d.remove();y.onclick=()=>{d.remove();yes();};$('#app').appendChild(d);}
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
  const bg=ELEM[opt.bgEl||'MN'];
  const d=document.createElement('div');d.className='battle';
  const card=u=>`<div class="unit ${u.side} ${u.boss?'boss':''}" data-u="${u.uid}" onclick="pTarget('${u.uid}')"><div class="pf">${portraitSVG(u.cid)}<div class="st"></div><div class="cdb"></div></div><div class="hpb"><i></i><s></s></div><div class="nm">${u.boss?'👑 ':''}${u.name} <span style="opacity:.6">Lv${u.lv}</span></div></div>`;
  d.innerHTML=`<div class="bg" style="background:radial-gradient(circle at 50% 30%,${bg.c},transparent 60%),repeating-linear-gradient(115deg,#fff1 0 2px,transparent 2px 40px)"></div>
  <div class="btop"><div class="rd" id="rd">Ready</div><button id="autob" class="${S.auto?'on':''}" onclick="toggleAuto()">AUTO</button><button id="spdb" onclick="cycleSpeed()">${S.speed}×</button><button onclick="flee()">🏳</button></div>
  <div class="side">${E.map(card).join('')}</div>
  <div class="mid"><div class="vs">VS</div></div>
  <div class="blog" id="blog">${opt.raid?'The Dreadnought spins up to 45,000 RPM...':'Battle start!'}</div>
  <div class="side">${A.map(card).join('')}</div>
  <div class="actp" id="actp"></div>`;
  $('#app').appendChild(d);
  FX.update();
  (async()=>{
    await sleep(300);
    if(S.echo&&['echo_levine','echo_pronin','echo_ella','echo_underwood','echo_read'].includes(S.echo))await FX.echoCut(S.echo);
    if(syn.length){B.log('Synergy: '+syn.map(s=>'<b style="color:#e08a00">'+s.n+'</b>').join(', '));await sleep(700);}
    FX.update();
    runBattle();
  })();
}
function finishBattle(){
  const o=B.opt;const res=B.over;const A=B.units.filter(x=>x.side==='A');
  let html='';
  if(o.raid){
    const dmg=B.units.filter(x=>x.side==='A').reduce((a,u)=>a+u.dealt,0);
    const best=dmg>S.raidBest;if(best)S.raidBest=dmg;
    const gold=Math.round(5000+dmg/20);S.gold+=gold;S.gems+=40;S.pass.xp+=30;save();
    html=`<div class="big win">RAID OVER</div><div style="font-size:15px;margin:8px">Total damage: <b style="color:#e08a00;font-size:22px">${fmt(dmg)}</b>${best?'<br><b style="color:#16a34a">NEW PERSONAL BEST!</b>':''}</div><div class="sk">🌰 +40 · ⚙ +${fmt(gold)}</div>`;
  }else if(res==='win'){
    const m=MS[o.mission];const deaths=A.filter(x=>!x.alive).length;const st=deaths===0?3:deaths<=1?2:1;
    const rw=grantMission(m,st,B.goldMult);quest('win');save();
    const r=REGIONS.find(x=>x.id===m.rid);const newCx=rw.first&&m.idx===0?r.cx.filter(x=>CODEX[x]).map(x=>CODEX[x].n):[];
    html=`<div class="big win">VICTORY!</div><div style="font-size:30px">${stars(st)}<span class="stars" style="opacity:.25">${'★'.repeat(3-st)}</span></div>${rewardsHTML(m,rw)}
    ${newCx.length?`<div class="sk">📚 Archive unlocked: ${newCx.join(', ')}</div>`:''}
    <div class="sk" style="font-size:11px;color:var(--sub)">MVP: <b>${A.slice().sort((a,b)=>b.dealt-a.dealt)[0].name}</b> (${fmt(A.slice().sort((a,b)=>b.dealt-a.dealt)[0].dealt)} dmg)</div>`;
    if(rw.first&&m.boss){chime('UR');confetti(70);}else chime('SSR');
    window._post={win:rw.first?m.win:null,unlock:rw.unlocked?m.frag:null,final:rw.first&&m.k===MISSIONS.length-1};
  }else{
    html=`<div class="big lose">${res==='flee'?'RETREATED':'DEFEAT'}</div><div class="sk" style="font-size:12px">${pick(['Barnaby chuckles through water-filtered acoustic transducers.','The reflection remains unwritten.','Try leveling up with Reflection Drafts, or exploit the element wheel.','A sluggish barnacle such as you... (Joseph, probably)'])}</div>`;
  }
  const bt=$('.battle');const d=document.createElement('div');d.className='modal';
  const nm=!o.raid&&res==='win'?MISSIONS[MS[o.mission].k+1]:null;
  d.innerHTML=`<div class="box res-screen">${html}<div class="row" style="margin-top:12px"><button class="btn gray" style="flex:1" onclick="endBattle()">OK</button>${!o.raid?`<button class="btn" style="flex:1" onclick="endBattle(()=>playMission('${o.mission}'))">Retry</button>`:''}${nm&&missionUnlocked(nm)?`<button class="btn blue" style="flex:1" onclick="endBattle(()=>missionPanel('${nm.id}'))">Next ▶</button>`:''}</div></div>`;
  bt.appendChild(d);
}
function endBattle(cb){const b=$('.battle');if(b)b.remove();B=null;render();
  const p=window._post;window._post=null;if(!p){cb&&cb();return;}
  const fin=()=>{if(p.final&&!S.seenStory.epi){S.seenStory.epi=1;S.title='Barnaby Slayer';save();toast('🏆 Season complete! Title unlocked: "Barnaby Slayer"');}cb&&cb();};
  const after=()=>{if(p.unlock)splash(p.unlock,true,'UNLOCKED!').then(()=>{toast('🎉 '+CH[p.unlock].n+' joined your roster!');render();fin();});else fin();};
  if(p.win)vn(p.win,after);else after();
}

// ===================== BOOT =====================
load();dailyCheck();tickStam();watchLive();
render();
setInterval(()=>{if(!B&&!$('#modal')&&!$('.pullfx')&&!$('.vn')){const before=S.stam;tickStam();if(S.stam!==before){save();render();}}},20000);
if(!S.seenStory.intro){S.seenStory.intro=1;save();setTimeout(()=>vn([['joseph_emp','Andrew. Could you please finish up the woodworking reflection today?'],['andrew_ins','nah'],['joseph_emp','...Then you leave me no choice. Welcome to <b>WOODWORKING REFLECTION: THE BARNABY WARS</b>. Here are 3,200 Selenium. Your first 10-pull guarantees an SSR.'],['joseph_emp','Characters unlock with ◆ fragments. Story missions drop them: R needs 10, SR 30, SSR 80, UR 150. Duplicates from Scouting give fragments to ascend.'],['barnaby_lagoon','*blub* (totally just a friendly stingray)']],()=>{BANNER_SEL='barnaby_ltd';go('summon');}),300);}

// ---------- Fact or Nonsense mini-game ----------
const FON_DAILY=2;
function fonStart(){dailyCheck();if((S.day.fon||0)>=FON_DAILY)return;
  const pool=FON.map((x,i)=>i).sort(()=>Math.random()-.5);const qs=[];const f=pool.filter(i=>FON[i][1]),n=pool.filter(i=>!FON[i][1]);
  qs.push(...f.slice(0,3),...n.slice(0,2));qs.sort(()=>Math.random()-.5);
  window.FONR={qs,i:0,ok:0};fonShow();}
function fonShow(){const R=window.FONR;if(R.i>=R.qs.length)return fonEnd();const q=FON[R.qs[R.i]];
  modal(`<div class="fon"><div class="fon-h">🍍 Question ${R.i+1}/5 · Score ${R.ok}</div><div class="fon-p">${portraitSVG('andrew_sov',{crop:'half'})}</div>
  <div class="fon-q">“${q[0]}”</div>
  <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1;background:#16a34a" onclick="fonAns(1)">✔ FACT</button><button class="btn" style="flex:1;background:#7c3aed" onclick="fonAns(0)">🌀 NONSENSE</button></div></div>`);}
function fonAns(a){const R=window.FONR;const q=FON[R.qs[R.i]];const right=a===q[1];if(right){R.ok++;chime('SR');}else beep(180,.15,'sawtooth');
  const ex=q[2]&&CODEX[q[2]]?CODEX[q[2]].f:'Pure, uncut nonsense from the Sovereign Continent. Nothing to learn here except that Andrew wrote it.';
  if(q[2])S.codexRead[q[2]]=S.codexRead[q[2]]||0;
  modal(`<div class="fon"><div class="fon-h">${right?'✅ Correct!':'❌ Not quite!'} It was <b>${q[1]?'FACT':'NONSENSE'}</b>.</div><div class="fon-q" style="font-size:13px">“${q[0]}”</div>
  <div class="sk" style="font-size:12px;text-align:left">${q[2]&&CODEX[q[2]]?`<div class="n">📚 ${CODEX[q[2]].i} ${CODEX[q[2]].n}</div>`:''}${ex}</div>
  <button class="btn" style="width:100%;margin-top:8px" onclick="FONR.i++;fonShow()">${R.i+1>=R.qs.length?'Results':'Next'}</button></div>`);}
function fonEnd(){const R=window.FONR;const g=R.ok*15+(R.ok===5?50:0);S.gems+=g;S.day.fon=(S.day.fon||0)+1;S.fonBest=Math.max(S.fonBest||0,R.ok);quest&&quest('fon');save();if(R.ok>=4)confetti();
  modal(`<div class="fon"><div class="fon-h">🍍 ${R.ok}/5 correct</div><div class="fon-p">${portraitSVG('andrew_sov',{crop:'half'})}</div><div class="fon-q">${R.ok===5?'“Impossible. Your mind is ALSO a sovereign continent.” Perfect-score bonus +50!':R.ok>=3?'“The golden pineapple approves.”':'“Correct. Everything is cheddar.”'}</div><div style="font-weight:900;font-size:18px;margin:8px 0">+${g} 🌰 Selenium</div><button class="btn" style="width:100%" onclick="closeModal();render()">OK</button></div>`);}
// ---------- new-email announcement (one time per update, spoiler-free) ----------
function charHidden(cid){if(S.roster[cid])return false;if(!UNLOCKS.includes(cid))return false;return !MISSIONS.some(m=>m.frag===cid&&missionUnlocked(m));}
if(!S.seenStory.v23){
  setTimeout(()=>{if(document.querySelector('.vn'))return;S.seenStory.v4=S.seenStory.v5=S.seenStory.v6=S.seenStory.v12=S.seenStory.v13=S.seenStory.v14=S.seenStory.v15=S.seenStory.v17=S.seenStory.v18=S.seenStory.v20=S.seenStory.v21=S.seenStory.v22=S.seenStory.v23=1;save();vn([['andrew_cmd','A new email just arrived.'],['joseph_emp','Do not read it.'],['andrew_cmd','I am definitely reading it.'],['joseph_emp','...New chapters have appeared on the map. That is ALL anyone needs to know.']],()=>render());},1200);}
