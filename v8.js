// ===================== v8: more Axion units (the Higgs field gets a bigger crew) =====================
[
 {id:'palladium',n:'Palladium Black',t:'9999.298% Pure · Catalyst of Forty-Nine Centuries',r:'SSR',e:'AX',role:'nuker',q:'Forty-nine centuries of catalysis. Do not eat me. I am a powder.',
  sk:{n:'Palladium Black Catalysis',d:'Hits ALL enemies for 150% ATK, -15% DEF for 2 turns, and burns them for 6% max HP over 3 turns.',cd:3,fx:[{k:'dmg',m:1.5,t:'all'},{k:'debuff',s:'def',a:.15,tr:2},{k:'dot',p:.06,tr:3}]},
  pa:{n:'9999.298% Pure',d:'+15% ATK.',k:'atkUp',v:.15},cx:['palladium','axion'],
  look:{body:'f',skin:'#f4e9e4',hair:'#24252b',hs:'long',bang:'hime',eye:'#c0c7d1',out:'#2a2d34',out2:'#c0c7d1',out3:'#e5e7eb',top:'suit',bottom:'skirt',skirtC:'#1f2228',legs:'#16171c',legH:660,shoe:'#111',pose:'hip-hold',prop:'flask',acc:['aura','hexhalo'],mouth:'smug',brow:'calm'}},
 {id:'dewdrop',n:'The Suspended Dewdrop',t:'Keeper of a Jazz Standard on Loop',r:'SR',e:'AX',role:'support',q:'I held one of you for forty-nine centuries and two days. You were very polite.',
  sk:{n:'Forty-Nine Centuries in a Drop',d:'Heals ALL allies 15% max HP and shields them for 12% max HP.',cd:2,fx:[{k:'heal',p:.15,t:'all'},{k:'shield',p:.12,t:'all'}]},
  pa:{n:'Surface Tension',d:'All allies regenerate 3% max HP per turn.',k:'teamRegen',v:.03},cx:['dew','zero_g_cup'],
  look:{body:'f',skin:'#f3fbff',hair:'#bfe9ff',hs:'long',bang:'hime',eye:'#38bdf8',out:'#e0f2fe',out2:'#38bdf8',out3:'#ffffff',top:'dress',bottom:'longskirt',skirtC:'#d4efff',shoe:'#7dd3fc',pose:'down-hold',prop:'orb',acc:['aura','tiara'],mouth:'smile',brow:'calm'}},
 {id:'maple_axion',n:'Maple-Flavored Axion',t:'Snack of the Kinetic Lawnmower Riders',r:'R',e:'AX',role:'striker',q:'Eat me straight out of a leather shoe! …Actually, please don\'t.',
  sk:{n:'Straight Out of a Leather Shoe',d:'Hits random enemies 3 times for 70% ATK each.',cd:2,fx:[{k:'dmg',m:.7,h:3,t:'rand'}]},
  pa:{n:'Sticky Sweet',d:'+10 SPD.',k:'spdUp',v:10},cx:['maple','axion'],
  look:{body:'f',skin:'#fbe6d6',hair:'#c2410c',hs:'twin',bang:'full',eye:'#f59e0b',out:'#b45309',out2:'#fde68a',out3:'#fff7ed',top:'hoodie',bottom:'shorts',pants:'#7c2d12',legs:'#7c2d12',legH:600,shoe:'#5a3418',pose:'wave-hold',prop:'shoe',acc:['headband'],mouth:'grin',brow:'calm'}},
 {id:'axion_turret',n:'Pure-Axion Turret Unit 5',t:'Frontline Shielding, Integrated by Borodin',r:'SR',e:'AX',role:'tank',q:'Shielded five times. Once for each Joseph.',
  sk:{n:'Pure-Axion Shield Wall',d:'Taunts for 2 turns, shields ALL allies for 18% max HP and gives them +20% DEF for 2 turns.',cd:3,fx:[{k:'taunt',tr:2},{k:'shield',p:.18,t:'all'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]},
  pa:{n:'Five Schematics, One Turret',d:'All allies take 6% less damage.',k:'teamDR',v:.06},cx:['axion','dreadnought'],
  look:{body:'f',skin:'#f1e7ef',hair:'#94a3b8',hs:'bob',bang:'full',eye:'#c07bff',out:'#475569',out2:'#c07bff',top:'armor',bottom:'shorts',pants:'#334155',legs:'#1e293b',shoe:'#1f2937',pose:'down-hold',prop:'shield',acc:['visor'],mouth:'flat',brow:'calm'}}
].forEach(c=>{CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;ELEMENT_OF.AX.push(c.id);});
Object.assign(CODEX,{
 dew:{n:'Dew',i:'💧',f:'Dew forms when a surface cools below the air\'s dew point, the temperature at which water vapour starts to condense. Surface tension pulls each drop into a near-sphere, so a single dewdrop works as a tiny lens and can show an upside-down image of the scene behind it.'},
 maple:{n:'Maple Syrup',i:'🍁',f:'It takes roughly 40 litres of sugar-maple sap to boil down one litre of maple syrup. Québec produces about 70% of the world\'s supply and keeps a strategic reserve of it. It is not flavored with axions.'}
});
// where they turn up in the story (each drops her fragments)
[['14-3','palladium','helios',[['palladium','Ninety-nine point nine-nine-something percent pure. Forty-nine centuries well spent.']]],
 ['15-6','axion_turret','helios',[['axion_turret','Turret Unit 5, test-fired and shielded. Calibration complete.']]],
 ['16-6','dewdrop','gamma_drone',[['dewdrop','And I am the drop of dew he listened from. It was a very good song.']]],
 ['20-2','maple_axion','duck',[['maple_axion','Maple-flavored axion, reporting for snack duty!']]]].forEach(([id,cid,swap,lines])=>{const m=MS[id];if(!m)return;
  m.frag=cid;delete m.first;const i=m.en.indexOf(swap);if(i>=0)m.en[i]=cid;m.enemies=m.en.map(e=>e[0]==='!'?[e.slice(1),m.lv+3,1]:[e,m.lv]);m.win=(m.win||[]).concat(lines);});
{const h=BANNERS.find(b=>b.id==='higgs_ltd');if(h&&!h.featSSR.includes('palladium'))h.featSSR.push('palladium');}
