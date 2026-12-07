// ===================== STATE =====================
const SAVE_KEY='woodworking_gacha_v1';
const STAM_MAX=120, STAM_MIN=3; // minutes per stamina
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function freshState(){
  return {v:1,gems:3200,gold:60000,drafts:30,tix:2,stam:STAM_MAX,stamTs:Date.now(),
    roster:{andrew_baker:{lv:5,star:1},joseph_g3:{lv:5,star:1},barnaby_lagoon:{lv:5,star:1},brazil_nut:{lv:5,star:1},pika:{lv:5,star:1}},
    echoes:{},team:['brazil_nut','andrew_baker','barnaby_lagoon','joseph_g3','pika'],echo:null,leader:'joseph_g3',
    pity:{},firstTen:true,cleared:{},codexRead:{},seenStory:{},frags:{},mc:{},mapPage:1,
    day:{date:today(),q:{},qc:{},raid:0},login:{last:null,n:0},pass:{xp:0,prem:false,cf:{},cp:{}},monthly:{until:0,last:null},
    raidBest:0,spent:0,sound:true,speed:1,auto:false,pulls:0,title:'Project Partner',newIds:{}};
}
let S;
function load(){try{const t=localStorage.getItem(SAVE_KEY);if(t){S=Object.assign(freshState(),JSON.parse(t));return;}}catch(e){} S=freshState();}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(e){}}
function dailyCheck(){if(S.day.date!==today()){S.day={date:today(),q:{},qc:{},raid:0,mp:{}};}if(!S.day.mp)S.day.mp={};if(!S.frags)S.frags={};if(!S.mc)S.mc={};}
function tickStam(){const now=Date.now();const per=STAM_MIN*60000;if(S.stam>=STAM_MAX){S.stamTs=now;return;}const n=Math.floor((now-S.stamTs)/per);if(n>0){S.stam=Math.min(STAM_MAX,S.stam+n);S.stamTs+=n*per;}}
function quest(k,n){dailyCheck();S.day.q[k]=(S.day.q[k]||0)+(n||1);S.pass.xp+=k==='win'?40:10;}

// ===================== STATS =====================
function starCap(star,cid){return 20+10*star+((cid&&CH[cid]&&CH[cid].lvBonus)||0);}
function baseStats(cid,lv,star){
  const c=CH[cid],R=RAR[c.r].base,ro=ROLE[c.role];
  const g=1+0.075*(lv-1),st=1+0.12*(star-1);
  let hp=R[0]*ro.hp*g*st,atk=R[1]*ro.atk*g*st,def=R[2]*ro.def*g*st;
  let spd=ro.spd+({UR:6,SSR:4,SR:2,R:0})[c.r]+lv*0.25+(cid.length%5);
  const p=c.pa;
  if(p.k==='atkUp')atk*=1+p.v; if(p.k==='hpUp')hp*=1+p.v; if(p.k==='defUp')def*=1+p.v;
  if(p.k==='allUp'){atk*=1+p.v;def*=1+p.v*1.5;} if(p.k==='spdUp')spd+=p.v;
  return {hp:Math.round(hp),atk:Math.round(atk),def:Math.round(def),spd:Math.round(spd)};
}
function power(cid,lv,star){const s=baseStats(cid,lv,star);return Math.round(s.hp/8+s.atk*2.2+s.def*1.6+s.spd*2);}
function teamPower(){return S.team.filter(Boolean).reduce((a,id)=>a+power(id,S.roster[id].lv,S.roster[id].star),0);}
function synergies(ids){
  ids=ids.filter(Boolean);const out=[];const cnt={};
  ids.forEach(id=>cnt[CH[id].e]=(cnt[CH[id].e]||0)+1);
  for(const e in cnt){if(cnt[e]>=5)out.push({n:`Pure ${ELEM[e].n} (5)`,d:'+30% ATK',atk:.3});else if(cnt[e]>=3)out.push({n:`${ELEM[e].n} Resonance (3)`,d:'+15% ATK',atk:.15});}
  const fcnt={};ids.forEach(id=>{const f=FACTION_OF[id];if(f)fcnt[f]=(fcnt[f]||0)+1;});
  for(const f in fcnt){const F=FACTIONS[f];if(fcnt[f]>=5)out.push(Object.assign({n:`${F.i} ${F.n} (5)`},F.b5));else if(fcnt[f]>=3)out.push(Object.assign({n:`${F.i} ${F.n} (3)`},F.b3));}
  const has=p=>ids.some(id=>id.startsWith(p));
  if(has('andrew')&&has('joseph'))out.push({n:'Project Partners',d:'+10% ATK & DEF (the reflection is still due)',atk:.1,def:.1});
  if(ids.includes('barnaby')&&ids.includes('joseph_g3'))out.push({n:'The Boat Guide Was Wrong',d:'+15 SPD',spd:15});
  if(ids.includes('sebastian')&&has('joseph'))out.push({n:'Asset Seizure Clause',d:'+50% gold',gold:.5});
  if(ids.includes('laura')&&ids.includes('andrew_cmd'))out.push({n:'Coalition Command',d:'+10 SPD, +10% DEF',spd:10,def:.1});
  if(ids.includes('higgs_josephs')&&ids.includes('big_lad'))out.push({n:'Backed by Big Lad Japan',d:'+20% ATK',atk:.2});
  if(ids.includes('bramble')&&ids.includes('jefferson'))out.push({n:'Shoes Make Him Brighter',d:'Jefferson outranks Bramble: +10% crit',crit:.1});
  const cnt2=l=>l.filter(x=>ids.includes(x)).length;
  if(cnt2(['pronin','volkov','solovey','kozlov','voronova','borodin','andrew_cmd'])>=3)out.push({n:'Northern Coalition',d:'+15% DEF, +10% ATK',def:.15,atk:.1});
  if(cnt2(['higgs_josephs','thaddeus','silas','aurelia','cassian','lysandra'])>=3)out.push({n:'Scalar Vanguard',d:'+10 SPD, +10% ATK',spd:10,atk:.1});
  if(cnt2(['barnaby','korath','vespera','gnasher','malakor','silt'])>=3)out.push({n:'Abyssal High Command',d:'+20% ATK',atk:.2});
  if(cnt2(['laura','borodin','voronova'])>=3)out.push({n:'The Syrup Prophecy',d:'+25% ATK (high-pressure maple syrup)',atk:.25});
  if(cnt2(['thaddeus','silas','lysandra'])>=3)out.push({n:'Vance Family Reunion',d:'+12% crit',crit:.12});
  const herbs=cnt2(['duke_parsley','sage','rosemary','thyme_h']);
  if(herbs>=4)out.push({n:'Parsley, Sage, Rosemary & Thyme',d:'+25% ATK & DEF (all four herbs, litigation settled)',atk:.25,def:.25});else if(herbs>=3)out.push({n:'Three Herbs (Fourth Pending Litigation)',d:'+10% ATK',atk:.1});
  if(ids.includes('joseph_peace')&&ids.includes('greensleeves'))out.push({n:'Scarborough Fair',d:'+15 SPD, +15% ATK',spd:15,atk:.15});
  if(cnt2(['joseph_peace','cambric','sickle'])>=3)out.push({n:'The Impossible Tasks',d:'+20% DEF',def:.2});
  if(ids.includes('the_article')&&ids.includes('thyme_h'))out.push({n:'Ye Olde Thorn',d:'+10% crit',crit:.1});
  if(ids.includes('vacancy')&&ids.includes('barnaby'))out.push({n:'Barnaby ÷ Barnaby',d:'+15% ATK (mathematically undefined)',atk:.15});
  if(cnt2(['laura_jam','andrew_cmd','pronin'])>=3)out.push({n:'Every Node Mapped',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('joseph_supreme')&&ids.includes('barnaby_sanct'))out.push({n:'Emperor & Stingray',d:'+25% ATK (the ultimate betrayal)',atk:.25});
  if(cnt2(['joseph_supreme','girder','mortar_crew','squirrel'])>=3)out.push({n:'Manganese Empire',d:'+15% DEF, +10% ATK',def:.15,atk:.1});
  if(ids.includes('modifier')&&ids.includes('capital'))out.push({n:'Grammar Psyops',d:'+10% crit',crit:.1});
  if(cnt2(['palladium','axion_turret','borodin'])>=2)out.push({n:'Pure Axions Only',d:'+15% DEF, +10% ATK',def:.15,atk:.1});
  if(ids.includes('dewdrop')&&ids.includes('higgs_josephs'))out.push({n:'Forty-Nine Centuries',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('andrew_sov')&&ids.includes('higgs_josephs'))out.push({n:'Hold Fast to Your Micro-Mesh',d:'+15% ATK & DEF',atk:.15,def:.15});
  if(ids.includes('joseph_denier')&&ids.includes('agri_clerk'))out.push({n:'Parsley v. Everything Else',d:'+15% ATK, +10% DEF',atk:.15,def:.1});
  if(ids.includes('bubblegum')&&ids.includes('andrew_cane'))out.push({n:'Somehow Also Contains Bubblegum',d:'+12 SPD, +10% ATK',spd:12,atk:.1});
  if(cnt2(['candy_cane','avocado_pit','andrew_cane'])>=3)out.push({n:'Three Approved Locations',d:'+15% crit',crit:.15});
  if(ids.includes('librarian')&&ids.includes('sickle'))out.push({n:'Overdue Since November 12th',d:'+15% DEF',def:.15});
  if(ids.includes('joseph_denier')&&ids.includes('andrew_cane'))out.push({n:'Fine. I Did It.',d:'+20% ATK (the reflection is finished)',atk:.2});
  if(cnt2(['vaelen_vance','seraphina_frost','boris_dragunov'])>=3)out.push({n:'The Gacha Vanguard',d:'+15% ATK, +15% DEF',atk:.15,def:.15});
  if(ids.includes('lysander_thorne')&&ids.includes('nova_sterling'))out.push({n:'Swineshead Production Line',d:'+12 SPD',spd:12});
  if(ids.includes('pronin')&&ids.includes('boris_dragunov'))out.push({n:'The Master Army',d:'+20% DEF',def:.2});
  if(ids.includes('andrew_cosmic')&&ids.includes('velvet_armadillo'))out.push({n:'Seventeen Units of Melted Marmalade',d:'+12% crit',crit:.12});
  if(ids.includes('pencil_nerds')&&ids.includes('joseph_denier'))out.push({n:'Accept the Pencil Nerds',d:'+20% ATK (say cheese)',atk:.2});
  if(ids.includes('barnaby_sanct')&&ids.includes('admiral_duck'))out.push({n:'Load-Bearing Stingray',d:'+20% DEF',def:.2});
  if(cnt2(['shop_steward','eraser_minister','pencil_nerds'])>=2)out.push({n:'Local No. 2B',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('pencil_nukes')&&ids.includes('pencil_nerds'))out.push({n:'Pencil Nerds All Along',d:'+20% ATK',atk:.2});
  if(ids.includes('khjgasdoia')&&ids.includes('cheddar_wheel'))out.push({n:'Triple Cheese Supremacy',d:'+15% ATK & DEF',atk:.15,def:.15});
  if(ids.includes('joseph_offclock')&&ids.includes('gravy_universe'))out.push({n:'Officially Off the Clock',d:'+15 SPD',spd:15});
  if(ids.includes('volkov_chancellor')&&ids.includes('pronin'))out.push({n:'Kazakh-Lithuanian Axis',d:'+20% ATK & DEF',atk:.2,def:.2});
  if(ids.includes('volkov_chancellor')&&ids.includes('suture_weaver'))out.push({n:'The Great Mending',d:'+15% DEF, +10 SPD',def:.15,spd:10});
  if(cnt2(['volkov_chancellor','laura_strategist','lithuaniator'])>=2)out.push({n:'Lithuaniator Online',d:'+20% ATK',atk:.2});
  if(ids.includes('volkov_chancellor')&&ids.includes('volkov'))out.push({n:'Previous Iteration',d:'+15% ATK & DEF',atk:.15,def:.15});
  if(ids.includes('dark_lecha')&&(ids.includes('foreclosure_legion')||ids.includes('interest_mortar')))out.push({n:'Hyper-Dimensional Usury',d:'+15% ATK, +12% crit',atk:.15,crit:.12});
  if(ids.includes('timothy')&&ids.includes('anchor_sharpener'))out.push({n:'Can I Just Be in the Line?',d:'+12 SPD',spd:12});
  if(ids.includes('dark_lecha')&&ids.includes('joseph_offclock'))out.push({n:'The Honeymoon Invoice',d:'+50% gold',gold:.5});
  if(cnt2(['pronin_curator','laura_admiral','voronova_granary'])>=2)out.push({n:'Imperial Defense Command',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('kozlov_courier')&&ids.includes('joseph_dreaming'))out.push({n:'Dream-Courier',d:'+15 SPD',spd:15});
  if(ids.includes('stabilizer')&&ids.includes('joseph_dreaming'))out.push({n:'Reality Stabilized',d:'+20% DEF',def:.2});
  if(ids.includes('lysandra')&&ids.includes('joseph_dreaming'))out.push({n:'The Vigil',d:'+15% DEF, +10 SPD',def:.15,spd:10});
  if(ids.includes('squirrel_kit')&&ids.includes('squirrel'))out.push({n:'Forty Acorns',d:'+50% gold',gold:.5});
  if(ids.includes('laura_admiral')&&ids.includes('volkov_chancellor'))out.push({n:'Admiral & Chancellor',d:'+20% ATK',atk:.2});
  if(ids.includes('reginald_vance')&&ids.includes('gold_glove_automaton'))out.push({n:'Reginald Lays Odds',d:'+15% crit',crit:.15});
  if(cnt2(['arch_prelate','reginald_vance','silas_constable'])>=3)out.push({n:'Guard of Honor',d:'+20% DEF, +10% ATK',def:.2,atk:.1});
  if(ids.includes('sebastian_estate')&&has('joseph'))out.push({n:'Two and a Half Hours',d:'+15% DEF, +10 SPD',def:.15,spd:10});
  if(ids.includes('duke_tukem')&&has('andrew'))out.push({n:'Reasonable Purchases',d:'+15% DEF',def:.15});
  if(ids.includes('gatsby_second')&&ids.includes('ostrich_eggs'))out.push({n:'3.2 Million Eggs on the Driveway',d:'+20% DEF',def:.2});
  if(ids.includes('glubbo_blubbo')&&ids.includes('joe_smiths'))out.push({n:'All Fifty Followers',d:'+15% ATK',atk:.15});
  if(ids.includes('acoustic_band')&&ids.includes('volkov_chancellor'))out.push({n:'Baltic Hymn in G-flat Minor',d:'+12 SPD',spd:12});
  if(ids.includes('eleanor_queen')&&ids.includes('silt_auditor'))out.push({n:'Notarized in Liquid Rosemary',d:'+10% ATK & DEF',atk:.1,def:.1});
  if(ids.includes('nuke_nukem')&&ids.includes('pencil_nukes'))out.push({n:'Not Who We Claimed',d:'+20% ATK',atk:.2});
  if(ids.includes('andrew_conqueror')&&ids.includes('volkov_chancellor'))out.push({n:'The Eternal Hour',d:'+20% ATK & DEF',atk:.2,def:.2});
  if(ids.includes('rotary_fan')&&ids.includes('volkov_chancellor'))out.push({n:'The Fan Becomes a Turbine',d:'+12 SPD',spd:12});
  if(ids.includes('range_hood')&&ids.includes('khjgasdoia'))out.push({n:'Overwhelmed by Triple Cheese',d:'+15% DEF',def:.15});
  if(ids.includes('leaves_of_grass')&&has('andrew'))out.push({n:'Song of Myself',d:'+10% ATK, +10 SPD',atk:.1,spd:10});
  if(ids.includes('volkov_obsidian')&&ids.includes('pronin_core'))out.push({n:'Kazakh-Lithuanian Axis (Deep)',d:'+20% ATK & DEF',atk:.2,def:.2});
  if(ids.includes('volkov_obsidian')&&ids.includes('andrew_core'))out.push({n:'Protocol Absolute Zero',d:'+20% ATK & DEF',atk:.2,def:.2});
  if(ids.includes('primordial_titan')&&ids.includes('andrew_core'))out.push({n:'Pact With the Primordial Evils',d:'+15% ATK',atk:.15});
  if(ids.includes('bartholomew_xi')&&ids.includes('space_walrus'))out.push({n:'Disco Cavalry',d:'+15 SPD',spd:15});
  if(ids.includes('steam_lawnmower')&&ids.includes('borodin_core'))out.push({n:'Marzipan Counter-Battery',d:'+15% ATK',atk:.15});
  if(ids.includes('joseph_knight')&&(ids.includes('lysandra')||ids.includes('dark_lecha')))out.push({n:'Fifty Raincoats',d:'+15 SPD, +10% DEF',spd:15,def:.1});
  if(ids.includes('valerius_clone')&&has('joseph'))out.push({n:'Completely Arbitrary',d:'+15% ATK',atk:.15});
  if(ids.includes('ebalia')&&ids.includes('lobster_legion'))out.push({n:'Finally, My People',d:'+15% DEF',def:.15});
  if(ids.includes('joseph_poet')&&has('andrew'))out.push({n:'We Must Meet Apart',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('standing_ovation')&&ids.includes('andrew_state'))out.push({n:'Hold for Applause',d:'+20% ATK',atk:.2});
  if(ids.includes('freedom_corps')&&ids.includes('squirrel_kit'))out.push({n:'4,000 Hours',d:'+15% DEF',def:.15});
  if(ids.includes('mass_desiccation')&&ids.includes('range_hood'))out.push({n:'Weapons of Mass Desiccation',d:'+15% ATK',atk:.15});
  if(ids.includes('door_ajar')&&ids.includes('joseph_poet'))out.push({n:'That Oceans Are',d:'+15% DEF, +5 SPD',def:.15,spd:5});
  if(ids.includes('princess_trigrams')&&ids.includes('gaius_aeneas'))out.push({n:'Fu Xi & Dido',d:'+15% ATK, +10 SPD',atk:.15,spd:10});
  if(ids.includes('joseph_awake')&&ids.includes('volkov_chancellor'))out.push({n:'Back to the Realm of Facts',d:'+20% ATK',atk:.2});
  if(ids.includes('joseph_awake')&&ids.includes('stabilizer'))out.push({n:'The Twelfth Train',d:'+15 SPD',spd:15});
  if(ids.includes('joseph_offclock')&&ids.includes('sebastian'))out.push({n:'Funded by Sebastian Javier Lecha',d:'+50% gold',gold:.5});
  return out;
}

// ===================== GACHA =====================
const LIMITED=['barnaby','higgs_josephs','andrew_sov','joseph_peace','joseph_supreme','joseph_denier','pencil_nerds','khjgasdoia','volkov_chancellor','laura_admiral','princess_trigrams','eleanor_queen','nuke_nukem','volkov_obsidian','joseph_poet'];
function poolOf(r,excludeLimited=true){return CHARS.filter(c=>c.r===r&&!UNLOCKS.includes(c.id)&&(!excludeLimited||!LIMITED.includes(c.id))).map(c=>c.id);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function pity(bid){if(!S.pity[bid])S.pity[bid]={n:0,g:false,s:0};return S.pity[bid];}
function rollOne(b,guaranteeSR,guaranteeSSR){
  const P=pity(b.id);P.n++;P.s++;
  if(b.echo){
    let r=Math.random()*100;
    if(P.n>=40||r<4){P.n=0;return {echo:pick(ECHOES.filter(e=>e.r==='SSR').map(e=>e.id))};}
    if(r<30||guaranteeSR)return {echo:pick(ECHOES.filter(e=>e.r==='SR').map(e=>e.id))};
    return {cid:pick(poolOf('R'))};
  }
  let ur=1+(P.n>=74?(P.n-73)*6:0);
  let r=Math.random()*100,rar;
  if(P.n>=90||r<ur)rar='UR';else if(guaranteeSSR||r<ur+4)rar='SSR';else if(guaranteeSR||r<ur+4+25)rar='SR';else rar='R';
  if(rar==='UR'){P.n=0;
    if(b.feat.length){ if(P.g||Math.random()<.5){P.g=false;return {cid:pick(b.feat)};} P.g=true; return {cid:pick(poolOf('UR'))};}
    return {cid:pick(poolOf('UR'))};
  }
  if(rar==='SSR'){if(b.featSSR.length&&Math.random()<.5)return {cid:pick(b.featSSR)};return {cid:pick(poolOf('SSR'))};}
  return {cid:pick(poolOf(rar))};
}
function doPull(bid,n){
  const b=BANNERS.find(x=>x.id===bid);const cost=PULL_COST*n;
  let useT=Math.min(S.tix,n);const gemCost=(n-useT)*PULL_COST;
  if(S.gems<gemCost)return null;
  S.tix-=useT;S.gems-=gemCost;
  const res=[];
  const firstSSR=n===10&&S.firstTen&&!b.echo;
  for(let i=0;i<n;i++){
    const last=i===n-1;
    const hasSR=res.some(x=>x.echo||CH[x.cid]&&CH[x.cid].r!=='R');
    const hasSSR=res.some(x=>x.cid&&['SSR','UR'].includes(CH[x.cid].r));
    res.push(rollOne(b,n===10&&last&&!hasSR,firstSSR&&last&&!hasSSR));
  }
  if(firstSSR)S.firstTen=false;
  res.forEach(x=>{
    if(x.echo){x.isNew=!S.echoes[x.echo];S.echoes[x.echo]=(S.echoes[x.echo]||0)+1;if(!x.isNew){S.gems+=30;x.conv='+30 Selenium';}}
    else{const o=S.roster[x.cid];x.isNew=!o;
      if(!o){S.roster[x.cid]={lv:1,star:1};S.newIds[x.cid]=1;}
      else{const f=DUPE_FRAGS[CH[x.cid].r];S.frags[x.cid]=(S.frags[x.cid]||0)+f;x.conv='+'+f+' ◆ fragments';}
    }
  });
  S.pulls+=n;quest('pull',n);save();
  return res;
}

// ===================== BATTLE ENGINE =====================
let B=null;
const ATB_G=1000; // turn-wheel size: a unit acts when its wheel fills
function skillsOf(c){return c.sks||[c.sk];}
function aiSkill(u){if(u.silence>0)return -1;for(let i=u.cds.length-1;i>=0;i--)if(u.cds[i]===0)return i;return -1;}
const sleep=async ms=>{await new Promise(r=>setTimeout(r,ms/(S.speed||1)));while(B&&B.paused&&!B.over)await new Promise(r=>setTimeout(r,120));};
function mkUnit(cid,lv,star,side,idx,boss){
  const c=CH[cid];const s=baseStats(cid,lv,star);
  const u={uid:side+idx,side,idx,cid,c,lv,name:c.n,el:c.e,maxhp:s.hp,hp:s.hp,atk:s.atk,def:s.def,spd:s.spd,crit:.08,critD:1.5,
    cds:(c.sks||[c.sk]).map((s,i)=>Math.max(0,s.cd-1+i)),g:Math.random()*150,silence:0,buffs:[],shield:0,stun:0,taunt:0,dots:[],alive:true,evade:0,ls:0,thorns:0,regen:0,dr:0,boss:!!boss,dealt:0,bmax:s.hp};
  if(boss){u.maxhp=u.hp=Math.round(s.hp*(boss===2?40:3.0));u.atk=Math.round(s.atk*1.3);u.def=Math.round(s.def*1.15);}
  const p=c.pa;
  if(p.k==='crit'){u.crit+=p.v;u.critD+=.15;} if(p.k==='firstStrike'){u.cds[0]=0;u.g=ATB_G*.6;u.crit+=p.v;}
  if(p.k==='evade')u.evade+=p.v; if(p.k==='lifesteal')u.ls+=p.v; if(p.k==='thorns')u.thorns+=p.v; if(p.k==='regen')u.regen+=p.v;
  return u;
}
function teamApply(units,opp,syn,echo){
  units.forEach(u=>{const k=u.c.pa.k,v=u.c.pa.v;
    if(k==='teamAtk')units.forEach(x=>x.atk*=1+v); if(k==='teamDef')units.forEach(x=>x.def*=1+v);
    if(k==='teamSpd')units.forEach(x=>x.spd+=v); if(k==='teamEvade')units.forEach(x=>x.evade+=v);
    if(k==='teamRegen')units.forEach(x=>x.regen+=v); if(k==='teamDR')units.forEach(x=>x.dr+=v);
    if(k==='enemySlow')opp.forEach(x=>x.spd-=v);
    if(u.cid==='joseph_emp')units.filter(x=>x.el==='MN').forEach(x=>x.def*=1.1);
  });
  (syn||[]).forEach(s=>units.forEach(x=>{if(s.atk)x.atk*=1+s.atk;if(s.def)x.def*=1+s.def;if(s.spd)x.spd+=s.spd;if(s.crit)x.crit+=s.crit;}));
  if(echo){const k=EC[echo].k;
    if(k==='noMiss')units.forEach(x=>{x.spd+=15;x.noMiss=1;});
    if(k==='wall')units.forEach(x=>{x.shield+=x.maxhp*.2;x.def*=1.15;});
    if(k==='song')units.forEach(x=>x.regen+=.05);
    if(k==='qb')units.forEach(x=>x.crit+=.12);
    if(k==='griz')units.forEach(x=>x.atk*=1.12);
  }
  units.forEach(x=>{x.atk=Math.round(x.atk);x.def=Math.round(x.def);});
}
function eff(u,s){
  let base=u[s],add=0;
  u.buffs.forEach(b=>{if(b.s===s)add+=b.a;});
  if(s==='atk'||s==='def'){
    if(u.c.pa.k==='rage'&&u.hp<u.maxhp*.5)add+=u.c.pa.v;
    if(s==='atk'&&u.c.pa.k==='vengeance'){const fallen=B.units.filter(x=>x.side===u.side&&!x.alive).length;add+=fallen*u.c.pa.v;}
    return Math.max(base*.2,base*(1+add));
  }
  if(s==='crit')return base+add;
  return Math.max(10,base+add);
}
function foes(u){return B.units.filter(x=>x.alive&&x.side!==u.side);}
function friends(u){return B.units.filter(x=>x.alive&&x.side===u.side);}
function forcedTarget(u,pref){const f=foes(u);const t=f.find(x=>x.taunt>0);if(t)return t;if(pref&&pref.alive&&pref.side!==u.side)return pref;return f.slice().sort((a,b)=>a.hp-b.hp)[0];}

async function hit(att,tgt,mult,o){
  o=o||{};
  if(!tgt.alive)return 0;
  if(!att.noMiss&&!o.sure&&Math.random()<Math.min(.6,tgt.evade+(tgt.buffs.filter(b=>b.s==='evade').reduce((a,b)=>a+b.a,0)))){FX.float(tgt,'MISS','miss');return 0;}
  let def=eff(tgt,'def')*(1-(o.pierce||0));
  if(o.exec&&tgt.hp<tgt.maxhp*.35)mult*=o.exec;
  let dmg=eff(att,'atk')*mult*(1-def/(def+320));
  dmg*=elemMult(att.el,tgt.el);
  const em=elemMult(att.el,tgt.el);
  let crit=Math.random()<eff(att,'crit');
  if(crit)dmg*=att.critD;
  dmg*=0.92+Math.random()*.16;
  dmg*=1-tgt.dr;
  if(B.round>10)dmg*=1+(B.round-10)*.12+Math.max(0,B.round-20)*.2;
  dmg=Math.max(1,Math.round(dmg));
  let left=dmg;
  if(tgt.shield>0&&!o.pierce){const a=Math.min(tgt.shield,left);tgt.shield-=a;left-=a;}
  else if(tgt.shield>0){const a=Math.min(tgt.shield,left*.5);tgt.shield-=a;left-=a;}
  tgt.hp-=left;att.dealt+=dmg;
  FX.float(tgt,(crit?'CRIT ':'')+dmg,crit?'crit':(em>1?'adv':(em<1?'dis':'')));
  FX.shake(tgt);
  if(att.ls+(o.drain||0)>0){const h=Math.round(dmg*(att.ls+(o.drain||0)));heal(att,h,true);}
  if(tgt.thorns+thornBuff(tgt)>0&&att.alive){const t=Math.round(dmg*(tgt.thorns+thornBuff(tgt)));att.hp-=t;FX.float(att,t,'thorn');if(att.hp<=0)kill(att);}
  if(att.c.pa.k==='shred'){addBuff(tgt,{s:'def',a:-att.c.pa.v,tr:2,key:'shred'});}
  if(tgt.hp<=0)kill(tgt);
  return dmg;
}
function thornBuff(u){return u.buffs.filter(b=>b.s==='thorns').reduce((a,b)=>a+b.a,0);}
function heal(u,amt,silent){if(!u.alive)return;const a=Math.min(Math.round(amt),u.maxhp-u.hp);u.hp+=a;if(a>0&&!silent)FX.float(u,'+'+a,'heal');else if(a>0)FX.float(u,'+'+a,'heal');}
function kill(u){u.hp=0;u.alive=false;u.buffs=[];u.shield=0;u.dots=[];u.stun=0;u.silence=0;u.taunt=0;u.g=0;FX.dead(u);B.log(`${u.name} is down!`);}
function addBuff(u,b){if(!u.alive)return;if(b.key){u.buffs=u.buffs.filter(x=>x.key!==b.key);}u.buffs.push(Object.assign({},b));}

async function useSkill(u,target,idx){
  idx=idx||0;const sk=skillsOf(u.c)[idx];u.cds[idx]=sk.cd;
  if(u.c.id==='cowboy_ghost'&&idx===0&&Math.random()<.35){await FX.cutin(u,'Nope.');B.log(`${u.name}: <b>"Nope."</b>`);
    friends(u).filter(x=>x!==u).forEach(x=>{x.buffs=[];x.shield=0;x.g=Math.max(0,x.g-.3*ATB_G);FX.float(x,'NOPE.','debuff');});return;}
  await FX.cutin(u,sk.n);
  B.log(`${u.name} used <b>${sk.n}</b>!`);
  for(const f of sk.fx){
    const tgtAll=foes(u);
    if(f.k==='dmg'){
      const hits=f.h||1;
      for(let i=0;i<hits;i++){
        let list;
        if(f.t==='all')list=foes(u);
        else if(f.t==='rand'){const fl=foes(u);list=fl.length?[pick(fl)]:[];}
        else if(f.t==='low'){const fl=foes(u).sort((a,b)=>a.hp-b.hp);list=fl.slice(0,1);}
        else list=[forcedTarget(u,target)].filter(Boolean);
        for(const t of list){await hit(u,t,f.m,{pierce:f.pierce,drain:f.drain,exec:f.exec});}
        if(hits>1)await sleep(160);
        if(checkEnd())return;
      }
      FX.lunge(u);await sleep(250);
    }else if(f.k==='heal'){
      const pct=f.p*(1+(u.c.pa.k==='healUp'?u.c.pa.v:0));
      let list=f.t==='self'?[u]:(f.t==='low'?friends(u).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp).slice(0,1):friends(u));
      list.forEach(x=>heal(x,(x.bmax||x.maxhp)*pct));
    }else if(f.k==='buff'){
      (f.t==='self'?[u]:friends(u)).forEach(x=>{addBuff(x,{s:f.s,a:f.a,tr:f.tr+(x===u?1:0)});FX.float(x,'▲'+f.s.toUpperCase(),'buff');});
    }else if(f.k==='debuff'){
      (f.t==='one'?[forcedTarget(u,target)]:foes(u)).filter(Boolean).forEach(x=>{addBuff(x,{s:f.s,a:-f.a,tr:f.tr});FX.float(x,'▼'+f.s.toUpperCase(),'debuff');});
    }else if(f.k==='shield'){
      (f.t==='self'?[u]:friends(u)).forEach(x=>{x.shield+=Math.round((x.bmax||x.maxhp)*f.p);FX.float(x,'SHIELD','buff');});
    }else if(f.k==='stun'){
      (f.t==='one'?[forcedTarget(u,target)]:foes(u)).filter(Boolean).forEach(x=>{if(x.alive&&Math.random()<f.ch&&x.c.pa.k!=='stunImm'&&!(x.boss&&Math.random()<.5)){x.stun=1;FX.float(x,'STUNNED','debuff');}});
    }else if(f.k==='dot'){
      (f.t==='one'?[forcedTarget(u,target)].filter(Boolean):foes(u)).forEach(x=>{x.dots.push({p:f.p,tr:f.tr,cap:u.atk*1.2});FX.float(x,'BURN','debuff');});
    }else if(f.k==='cleanse'){
      friends(u).forEach(x=>{x.buffs=x.buffs.filter(b=>b.a>0);x.dots=[];x.stun=0;});FX.float(u,'CLEANSE','buff');
    }else if(f.k==='taunt'){u.taunt=3;u.tauntNew=1;FX.float(u,'TAUNT','buff');}
    else if(f.k==='gauge'){(f.t==='self'?[u]:friends(u)).forEach(x=>{x.g=Math.min(ATB_G,x.g+f.a*ATB_G);FX.float(x,'⏩ TURN +'+Math.round(f.a*100)+'%','buff');});}
    else if(f.k==='delay'){(f.t==='one'?[forcedTarget(u,target)]:foes(u)).filter(Boolean).forEach(x=>{x.g=Math.max(0,x.g-f.a*ATB_G);FX.float(x,'⏪ DELAY','debuff');});}
    else if(f.k==='silence'){(f.t==='one'?[forcedTarget(u,target)]:foes(u)).filter(Boolean).forEach(x=>{if(x.alive&&Math.random()<(f.ch||1)&&!(x.boss&&Math.random()<.5)){x.silence=Math.max(x.silence,f.tr);FX.float(x,'SILENCED','debuff');}});}
    else if(f.k==='cdr'){friends(u).filter(x=>x!==u).forEach(x=>{x.cds=x.cds.map(c=>Math.max(0,c-f.n));FX.float(x,'CD −'+f.n,'buff');});}
    else if(f.k==='steal'){
      const from=f.t==='one'?[forcedTarget(u,target)].filter(Boolean):foes(u);
      from.forEach(x=>{const pos=x.buffs.filter(b=>b.a>0);x.buffs=x.buffs.filter(b=>b.a<=0);pos.forEach(b=>addBuff(u,b));if(x.shield>0){u.shield+=Math.round(x.shield*.5);x.shield=0;}});
      FX.float(u,'STOLEN!','buff');
    }else if(f.k==='unshield'){foes(u).forEach(x=>{if(x.shield>0){x.shield=0;FX.float(x,'SHIELD BROKEN','debuff');}});}
    else if(f.k==='gold'){B.goldMult+=.5;FX.float(u,'+50% GOLD','buff');}
    FX.update();await sleep(220);
  }
}
async function basicAttack(u,target){
  const t=forcedTarget(u,target);if(!t)return;
  FX.lunge(u);await sleep(180);
  await hit(u,t,1);
  B.log(`${u.name} attacks ${t.name}.`);
}
function checkEnd(){
  const a=B.units.some(x=>x.side==='A'&&x.alive),e=B.units.some(x=>x.side==='E'&&x.alive);
  if(!a){B.over='lose';}else if(!e){B.over='win';}
  return !!B.over;
}
async function unitTurn(u){
  if(!u.alive||B.over)return;
  B.active=u;FX.update();
  // start of turn
  if(u.dots.length){let d=0;u.dots.forEach(x=>{d+=Math.min(x.cap,u.maxhp*x.p);x.tr--;});u.dots=u.dots.filter(x=>x.tr>0);d=Math.round(d);if(d>0){u.hp-=d;FX.float(u,d,'burn');if(u.hp<=0){kill(u);checkEnd();FX.update();return;}}}
  if(u.regen>0&&u.hp<u.maxhp)heal(u,u.bmax*u.regen);
  u.cds=u.cds.map(c=>c>0?c-1:0);
  if(u.stun>0){u.stun--;FX.float(u,'Zzz','debuff');B.log(`${u.name} is stunned!`);await sleep(350);endTurn(u);return;}
  FX.update();
  let act;
  if(u.side==='A'&&!S.auto&&!B.raidAuto){act=await waitPlayer(u);}
  else{await sleep(260);const fl=foes(u);const i=aiSkill(u);act={act:i>=0?'sk':'atk',i,target:B.target&&B.target.alive&&u.side==='A'?B.target:fl.slice().sort((a,b)=>a.hp-b.hp)[0]};}
  if(B.over)return;
  const si=act.i||0;
  if(act.act==='sk'&&u.cds[si]===0&&!(u.silence>0))await useSkill(u,act.target,si);else await basicAttack(u,act.target);
  endTurn(u);FX.update();checkEnd();await sleep(240);
}
function endTurn(u){u.buffs.forEach(b=>b.tr--);u.buffs=u.buffs.filter(b=>b.tr>0);if(u.tauntNew)u.tauntNew=0;else if(u.taunt>0)u.taunt--;if(u.silence>0)u.silence--;}
function waitPlayer(u){return new Promise(res=>{B.waiting={u,res};FX.update();});}
async function runBattle(){
  // Turn wheels (ATB): every unit's wheel fills at its SPD; whoever fills first acts.
  // A "round" is the time an average-speed unit needs to fill its wheel once (keeps enrage/echo timings).
  const al0=B.units.filter(x=>x.alive);B.rlen=ATB_G/(al0.reduce((a,x)=>a+eff(x,'spd'),0)/al0.length);B.time=0;B.round=0;
  const newRound=async()=>{
    B.round++;
    if(B.maxRounds&&B.round>B.maxRounds){B.over='timeout';return;}
    FX.round();
    if(B.echo==='echo_cooper'&&B.round===3){await FX.echoCut(B.echo);B.units.filter(x=>x.side==='A'&&x.alive).forEach(x=>addBuff(x,{s:'crit',a:1,tr:2}));}
    if(B.echo==='echo_besson'&&B.round===4){await FX.echoCut(B.echo);B.units.filter(x=>x.side==='A'&&x.alive).forEach(x=>x.g=ATB_G);}
  };
  await newRound();
  while(!B.over){
    const al=B.units.filter(x=>x.alive);if(!al.length)break;
    let dt=Infinity;al.forEach(x=>{const t=Math.max(0,ATB_G-x.g)/eff(x,'spd');if(t<dt)dt=t;});
    if(dt>0){const N=4;for(let k=0;k<N;k++){al.forEach(x=>{if(x.alive)x.g=Math.min(ATB_G,x.g+eff(x,'spd')*dt/N);});FX.wheels&&FX.wheels();await sleep(40);}}
    B.time+=dt;
    while(!B.over&&B.time>=B.round*B.rlen)await newRound();
    if(B.over)break;
    const u=al.filter(x=>x.alive&&x.g>=ATB_G-1e-6).sort((a,b)=>eff(b,'spd')-eff(a,'spd'))[0];
    if(!u)continue;
    u.g=0;
    await unitTurn(u);
    if(checkEnd())break;
  }
  B.active=null;FX.update();
  await sleep(500);
  finishBattle();
}

// ===================== FRAGMENTS =====================
function fragCount(cid){return (S.frags&&S.frags[cid])||0;}
function addFrags(cid,n){S.frags[cid]=fragCount(cid)+n;if(!S.roster[cid]&&S.frags[cid]>=UNLOCK_COST[CH[cid].r]){S.frags[cid]-=UNLOCK_COST[CH[cid].r];S.roster[cid]={lv:1,star:1};S.newIds[cid]=1;return 'unlocked';}return null;}
function starCost(cid){const o=S.roster[cid];if(!o||o.star>=5)return null;return STAR_COST[CH[cid].r][o.star-1];}
function ascend(cid){const c=starCost(cid);if(c===null||fragCount(cid)<c)return false;S.frags[cid]-=c;S.roster[cid].star++;save();return true;}
function fragNeed(cid){return S.roster[cid]?starCost(cid):UNLOCK_COST[CH[cid].r];}
function fragSources(cid){return MISSIONS.filter(m=>m.frag===cid).map(m=>m.id);}
// mission state
function missionCleared(id){return !!S.mc[id];}
function missionUnlocked(m){if(m.k===0)return true;const prev=MISSIONS[m.k-1];return missionCleared(prev.id)&&regionPageOpen(REGIONS.find(r=>r.id===m.rid).map);}
function regionPageOpen(p){if(p===1)return true;const last=MISSIONS.filter(m=>REGIONS.find(r=>r.id===m.rid).map===p-1).pop();return !!last&&missionCleared(last.id);}
function playsLeft(m){dailyCheck();return m.daily-(S.day.mp[m.id]||0);}
function nextMission(){return MISSIONS.find(m=>!missionCleared(m.id)&&missionUnlocked(m))||null;}
