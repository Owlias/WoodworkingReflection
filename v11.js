// ===================== v11: multiple abilities (UR 3 · SSR/SR 2 · R 1), 3-turn taunts =====================
// New effect kinds used here (engine.js): gauge (fill allies' turn wheels), delay (push enemy wheels back),
// silence (no skills for N turns), cdr (cut allies' other cooldowns), dmg.exec (bonus vs targets under 35% HP),
// dot with t:'one' (burn a single target).
function descFx(fx){
  const P=v=>Math.round(v*100)+'%';
  const who=t=>t==='all'?'ALL enemies':t==='rand'?'random enemies':t==='low'?'the weakest enemy':'one enemy';
  const st=s=>({atk:'ATK',def:'DEF',spd:'SPD',crit:'crit rate',evade:'evade',thorns:'thorns'}[s]||s);
  const amt=(s,a)=>s==='spd'?Math.round(a)+' '+st(s):P(a)+' '+st(s);
  const out=fx.map(f=>{switch(f.k){
    case 'dmg':return `hits ${who(f.t)} for ${P(f.m)} ATK${(f.h||1)>1?` ${f.h} times`:''}${f.pierce?`, ignoring ${P(f.pierce)} DEF`:''}${f.drain?`, healing for ${P(f.drain)} of the damage`:''}${f.exec?` (+${P(f.exec-1)} vs targets under 35% HP)`:''}`;
    case 'heal':return `heals ${f.t==='self'?'self':f.t==='low'?'the most injured ally':'ALL allies'} ${P(f.p)} max HP`;
    case 'buff':return `gives ${f.t==='self'?'self':'ALL allies'} +${amt(f.s,f.a)} for ${f.tr} turns`;
    case 'debuff':return `lowers ${f.t==='one'?"the target's":"ALL enemies'"} ${st(f.s)} by ${f.s==='spd'?Math.round(f.a):P(f.a)} for ${f.tr} turns`;
    case 'shield':return `shields ${f.t==='self'?'self':'ALL allies'} for ${P(f.p)} max HP`;
    case 'stun':return `${f.ch>=1?'stuns':P(f.ch)+' chance to stun'} ${f.t==='one'?'the target':'ALL enemies'}`;
    case 'dot':return `burns ${f.t==='one'?'the target':'ALL enemies'} for ${P(f.p)} max HP per turn for ${f.tr} turns`;
    case 'cleanse':return 'cleanses debuffs, burns and stuns from ALL allies';
    case 'taunt':return 'taunts for 3 turns';
    case 'steal':return `steals ${f.t==='one'?"the target's":"ALL enemies'"} buffs and half their shields`;
    case 'unshield':return 'breaks every enemy shield';
    case 'gold':return '+50% gold from this battle';
    case 'gauge':return `fills ${f.t==='self'?'its own':"ALL allies'"} turn wheel${f.t==='self'?'':'s'} by ${P(f.a)}`;
    case 'delay':return `pushes ${f.t==='one'?"the target's turn wheel":"ALL enemies' turn wheels"} back ${P(f.a)}`;
    case 'silence':return `${f.ch&&f.ch<1?P(f.ch)+' chance to silence':'silences'} ${f.t==='one'?'the target':'ALL enemies'} for ${f.tr} turn${f.tr>1?'s':''} (no skills)`;
    case 'cdr':return `cuts every other ally's cooldowns by ${f.n}`;
  }return '';}).filter(Boolean);
  const s=out.length===2?out.join(' and '):out.join(', ').replace(/, ([^,]*)$/,(m,x)=>out.length>1?', and '+x:m);
  return s.charAt(0).toUpperCase()+s.slice(1)+'.';
}
// [name, cooldown, fx]
const SK2={
 // ---- UR (2nd) ----
 joseph_emp:['Ten Punishments',4,[{k:'dmg',m:2.4,t:'one'},{k:'silence',tr:2,t:'one'}]],
 higgs_josephs:['Fifth Joseph: Concept Erasure',4,[{k:'dmg',m:3,t:'one',pierce:.6,exec:1.5}]],
 andrew_cmd:['Everyone. Kazakhstan. Now.',4,[{k:'gauge',a:.4,t:'all'},{k:'buff',s:'spd',a:15,tr:2,t:'all'}]],
 barnaby:['Every Email Was Mine',4,[{k:'dmg',m:1,t:'all'},{k:'silence',tr:1,ch:.6,t:'all'}]],
 gamma_prime:['Planck-Core Overclock',4,[{k:'buff',s:'atk',a:.3,tr:3,t:'self'},{k:'gauge',a:.5,t:'self'}]],
 pronin:["Sapper's Counter-Mine",4,[{k:'dmg',m:1.1,t:'all'},{k:'delay',a:.2,t:'all'},{k:'debuff',s:'atk',a:.15,tr:2,t:'all'}]],
 lysandra:['Reality Decay Forecast',4,[{k:'debuff',s:'def',a:.25,tr:2,t:'all'},{k:'debuff',s:'spd',a:15,tr:2,t:'all'}]],
 vespera:['Recalibrated Hive-Mind',4,[{k:'silence',tr:2,t:'one'},{k:'dmg',m:2.4,t:'one',pierce:.3}]],
 andrew_sov:['The Moon Is Sharp Cheddar',4,[{k:'debuff',s:'atk',a:.25,tr:2,t:'all'},{k:'debuff',s:'def',a:.2,tr:2,t:'all'}]],
 joseph_peace:['An Acre Between Salt Water and Sea Strand',4,[{k:'heal',p:.4,t:'low'},{k:'shield',p:.15,t:'all'}]],
 greensleeves:['Alas, My Love',4,[{k:'dmg',m:2.6,t:'one'},{k:'stun',ch:.5,t:'one'}]],
 joseph_supreme:['Manganese Girder Fortress',4,[{k:'shield',p:.2,t:'all'},{k:'buff',s:'def',a:.25,tr:2,t:'all'}]],
 barnaby_sanct:['Micro-Pressurized Recovery',4,[{k:'heal',p:.2,t:'all'},{k:'cleanse'}]],
 // ---- SSR ----
 andrew_ins:['Gravity Remains Optional',4,[{k:'dmg',m:.9,t:'all'},{k:'buff',s:'evade',a:.2,tr:2,t:'self'}]],
 joseph_op:['Pure Axions Only',4,[{k:'unshield'},{k:'dmg',m:1.2,t:'all',pierce:.3}]],
 sebastian:['Asset Seizure Clause',4,[{k:'steal',t:'one'},{k:'buff',s:'atk',a:.15,tr:2,t:'all'}]],
 laura:['Maple Syrup Intake Payload',4,[{k:'dmg',m:1.8,t:'one'},{k:'delay',a:.5,t:'one'},{k:'debuff',s:'spd',a:20,tr:2,t:'one'}]],
 helena:['Atmospheric Containment Dome',4,[{k:'shield',p:.2,t:'all'},{k:'cleanse'}]],
 bramble:['Martial Law',4,[{k:'debuff',s:'def',a:.2,tr:2,t:'all'},{k:'buff',s:'atk',a:.25,tr:2,t:'self'}]],
 big_lad:['Double-Deck Supply Line',4,[{k:'heal',p:.15,t:'all'},{k:'buff',s:'atk',a:.15,tr:2,t:'all'}]],
 tiberius:['A Senate in Perpetual Paranoia',4,[{k:'silence',tr:1,ch:.4,t:'all'},{k:'debuff',s:'spd',a:15,tr:2,t:'all'}]],
 mtekha:['Protocol Cinder',4,[{k:'dot',p:.08,tr:3,t:'all'},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]],
 aurabert:['Centuries of Aura',4,[{k:'buff',s:'crit',a:.3,tr:2,t:'self'},{k:'dmg',m:2.2,t:'one',drain:.4}]],
 volkov:['Snow-Tracked Advance',4,[{k:'delay',a:.2,t:'all'},{k:'shield',p:.12,t:'all'}]],
 borodin:['Quantum Thermodynamics',4,[{k:'cdr',n:1},{k:'buff',s:'atk',a:.2,tr:2,t:'all'}]],
 silas:['Vector Redirect',4,[{k:'gauge',a:.5,t:'self'},{k:'dmg',m:1.8,t:'one',pierce:.3}]],
 cassian:['Five Anchor Points',4,[{k:'buff',s:'def',a:.3,tr:2,t:'all'},{k:'heal',p:.12,t:'all'}]],
 korath:['Trench Pressure',4,[{k:'dmg',m:.9,t:'all'},{k:'debuff',s:'spd',a:20,tr:2,t:'all'}]],
 gnasher:['Fresh Water, Salt Water',4,[{k:'dmg',m:2.2,t:'low',exec:1.6}]],
 thyme_h:['Annexed by Time',4,[{k:'delay',a:.25,t:'all'},{k:'gauge',a:.15,t:'all'}]],
 cambric:['Never Knowingly Contained an Acre',4,[{k:'cleanse'},{k:'heal',p:.15,t:'all'}]],
 the_article:['A The, Indefinitely',4,[{k:'silence',tr:2,t:'one'},{k:'debuff',s:'def',a:.3,tr:2,t:'one'}]],
 vacancy:['Mathematically Undefined',4,[{k:'buff',s:'evade',a:.3,tr:2,t:'self'},{k:'dmg',m:1,t:'rand',h:2}]],
 laura_jam:['Encrypted Micro-Frequencies',4,[{k:'silence',tr:1,ch:.5,t:'all'},{k:'gauge',a:.15,t:'all'}]],
 palladium:['3.91 Times the LD50',4,[{k:'dmg',m:2.4,t:'one'},{k:'dot',p:.08,tr:3,t:'one'}]],
 // ---- SR ----
 viking:['Knee-Reactor Thrust',4,[{k:'gauge',a:.5,t:'self'},{k:'buff',s:'atk',a:.2,tr:2,t:'self'}]],
 knee:['Do Not Make Me Sit Down',4,[{k:'taunt',tr:3},{k:'buff',s:'thorns',a:.3,tr:3,t:'self'}]],
 daniel:['One Scoop of Pistachio',4,[{k:'heal',p:.25,t:'self'},{k:'buff',s:'spd',a:20,tr:2,t:'self'}]],
 ebalia:['Pebble Camouflage',4,[{k:'buff',s:'evade',a:.2,tr:2,t:'all'}]],
 duck:['140 Decibels',4,[{k:'delay',a:.2,t:'all'},{k:'debuff',s:'atk',a:.1,tr:2,t:'all'}]],
 airguitar:['Glass-Shattering Riff',4,[{k:'dmg',m:1.9,t:'one',pierce:.5}]],
 yellow_lads:['MOON. YOINK.',4,[{k:'steal',t:'one'},{k:'delay',a:.3,t:'one'}]],
 froot_elder:['Terminal Loop Integrity',4,[{k:'cleanse'},{k:'heal',p:.12,t:'all'}]],
 nuuk_cat:['85-Decibel Vocalization',4,[{k:'stun',ch:.5,t:'one'},{k:'debuff',s:'def',a:.2,tr:2,t:'one'}]],
 jefferson:['At Least Twice',4,[{k:'cdr',n:1},{k:'heal',p:.1,t:'all'}]],
 rankin:["The Piper's Son",4,[{k:'gauge',a:.2,t:'all'},{k:'cleanse'}]],
 boba_pilot:['45,000 RPM',4,[{k:'dmg',m:.9,t:'all'},{k:'delay',a:.15,t:'all'}]],
 oat_trader:['Market Panic',4,[{k:'debuff',s:'spd',a:15,tr:2,t:'all'},{k:'gold'}]],
 andrew_baker:['Step 21: Golden Brown',4,[{k:'shield',p:.15,t:'all'},{k:'buff',s:'def',a:.15,tr:2,t:'all'}]],
 joseph_g3:['Sandcastle Moat',4,[{k:'shield',p:.18,t:'all'}]],
 rexalia:['Cretaceous Roar',4,[{k:'debuff',s:'atk',a:.2,tr:2,t:'all'},{k:'buff',s:'atk',a:.2,tr:2,t:'self'}]],
 helios:['Gravity Assist',4,[{k:'gauge',a:.2,t:'all'},{k:'buff',s:'spd',a:10,tr:2,t:'all'}]],
 solovey:['Vacuum Tube Static',4,[{k:'silence',tr:2,t:'one'},{k:'delay',a:.3,t:'one'}]],
 kozlov:['Beneath the Frozen Riverbed',4,[{k:'dmg',m:2,t:'low',exec:1.5}]],
 voronova:['Every Soldier Eats',4,[{k:'heal',p:.35,t:'low'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]],
 thaddeus:['Mass-Shift Ledger',4,[{k:'cdr',n:1},{k:'debuff',s:'spd',a:10,tr:2,t:'all'}]],
 aurelia:['Forty-Nine Centuries of Noise',4,[{k:'silence',tr:2,t:'one'},{k:'dmg',m:1.4,t:'one'}]],
 malakor:['Tapioca in the Water Table',4,[{k:'debuff',s:'spd',a:20,tr:2,t:'all'},{k:'dot',p:.05,tr:2,t:'all'}]],
 silt:['You See a Decoy',4,[{k:'buff',s:'evade',a:.2,tr:2,t:'all'},{k:'delay',a:.25,t:'one'}]],
 duke_parsley:['Diplomatic Relations',4,[{k:'cleanse'},{k:'buff',s:'atk',a:.15,tr:2,t:'all'}]],
 sage:['The Autonomous Summit',4,[{k:'shield',p:.15,t:'all'},{k:'gauge',a:.1,t:'all'}]],
 rosemary:["Photocopied Sage's Parsley",4,[{k:'steal',t:'one'},{k:'buff',s:'atk',a:.2,tr:2,t:'self'}]],
 sickle:['Repossessed Second Hand',4,[{k:'delay',a:.4,t:'one'},{k:'dmg',m:1.4,t:'one'}]],
 girder:['Work Hardening',4,[{k:'taunt',tr:3},{k:'buff',s:'def',a:.35,tr:3,t:'self'},{k:'buff',s:'thorns',a:.25,tr:3,t:'self'}]],
 mortar_crew:['Pressurized Barrage',4,[{k:'dmg',m:.8,t:'rand',h:4}]],
 capital:['Eight-Paragraph Indictment',4,[{k:'silence',tr:2,t:'one'},{k:'debuff',s:'atk',a:.2,tr:2,t:'one'}]],
 telepath:['Allegiance: Complicated',4,[{k:'steal',t:'one'},{k:'heal',p:.1,t:'all'}]],
 dewdrop:['Surface Tension',4,[{k:'cleanse'},{k:'gauge',a:.15,t:'all'}]],
 axion_turret:['Test-Fire, Calibrated',4,[{k:'unshield'},{k:'dmg',m:1,t:'all'}]],
 red_herring:['Look Over There!',4,[{k:'delay',a:.25,t:'all'},{k:'buff',s:'evade',a:.15,tr:2,t:'self'}]],
 sizzle:['Two Chains, One Command',4,[{k:'buff',s:'atk',a:.2,tr:2,t:'all'},{k:'heal',p:.1,t:'all'}]]
};
const SK3={ // UR ultimates
 joseph_emp:['Despair Before the 5.3%',5,[{k:'dmg',m:1.4,t:'all'},{k:'delay',a:.3,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]],
 higgs_josephs:['Vacuum Expectation Surge',5,[{k:'dmg',m:1.5,t:'all'},{k:'gauge',a:.25,t:'all'}]],
 andrew_cmd:['Tungsten-Carbide Redoubt',5,[{k:'shield',p:.3,t:'all'},{k:'buff',s:'def',a:.3,tr:2,t:'all'},{k:'cdr',n:1}]],
 barnaby:['Lunar-Lock Tides',5,[{k:'dmg',m:1.8,t:'all',drain:.2},{k:'delay',a:.25,t:'all'}]],
 gamma_prime:['Total Pacification Protocol',5,[{k:'unshield'},{k:'dmg',m:1.6,t:'all'},{k:'stun',ch:.25,t:'all'}]],
 pronin:['Rear-Guard of the North',5,[{k:'taunt',tr:3},{k:'cleanse'},{k:'heal',p:.2,t:'all'},{k:'buff',s:'def',a:.25,tr:2,t:'all'}]],
 lysandra:['Every Timeline Synchronized',5,[{k:'gauge',a:.35,t:'all'},{k:'cdr',n:1},{k:'heal',p:.15,t:'all'}]],
 vespera:['Synthetic Infantry Wave',5,[{k:'dmg',m:.8,t:'all',h:2},{k:'dot',p:.06,tr:3,t:'all'}]],
 andrew_sov:['Sovereign, Untamed Continent',5,[{k:'cleanse'},{k:'buff',s:'atk',a:.3,tr:2,t:'all'},{k:'gauge',a:.3,t:'all'}]],
 joseph_peace:['The Eightfold Peace',5,[{k:'cleanse'},{k:'heal',p:.25,t:'all'},{k:'cdr',n:1}]],
 greensleeves:['A Counter-Task Is Set',5,[{k:'silence',tr:1,ch:.5,t:'all'},{k:'dmg',m:1.3,t:'all'},{k:'debuff',s:'spd',a:15,tr:2,t:'all'}]],
 joseph_supreme:['High-Selenium Squirrel Swarm',5,[{k:'dmg',m:.7,t:'rand',h:6},{k:'dot',p:.06,tr:3,t:'all'}]],
 barnaby_sanct:['The Ultimate Betrayal',5,[{k:'taunt',tr:3},{k:'dmg',m:1.4,t:'all'},{k:'delay',a:.3,t:'all'}]]
};
(()=>{
  const fixTaunt=d=>d.replace(/[Tt]aunts? (enemies|for \d+ turns?|\d+ turns?)/,m=>(m[0]==='T'?'T':'t')+'aunts for 3 turns');
  const miss=[];
  CHARS.forEach(c=>{
    const sks=[c.sk];
    if(c.sk.fx.some(f=>f.k==='taunt')){c.sk.fx.forEach(f=>{if(f.k==='taunt')f.tr=3;});c.sk.d=fixTaunt(c.sk.d);}
    const want=c.r==='UR'?3:(c.r==='SSR'||c.r==='SR')?2:1;
    if(!c.sk.d)c.sk.d=descFx(c.sk.fx);
    [SK2,SK3].slice(0,want-1).forEach((T,i)=>{const s=T[c.id]||c['_sk'+(i+2)];if(!s){miss.push(c.id+':'+(i+2));return;}sks.push({n:s[0],cd:s[1],fx:s[2],d:descFx(s[2])});});
    c.sks=sks;
  });
  if(miss.length)console.warn('missing abilities',miss);
})();
