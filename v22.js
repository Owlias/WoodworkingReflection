// ===================== v22: "THE WEEPING CORE" + new elements Core 🌋 & Crustacean 🦀 =====================
// (Andrew 6:17 PM, Joseph 6:44 PM, Joseph Dec 4 1:11 PM, Andrew 2:00 PM, Joseph 7:29 PM, Andrew Dec 6 6:54 PM)
ELEMENT_OF.CO=ELEMENT_OF.CO||[];ELEMENT_OF.CR=ELEMENT_OF.CR||[];
// Ebalia the spy crab finally goes home to the Crustacean element.
(function(){const i=ELEMENT_OF.AQ.indexOf('ebalia');if(i>=0)ELEMENT_OF.AQ.splice(i,1);if(CH.ebalia){CH.ebalia.e='CR';ELEMENT_OF.CR.push('ebalia');}})();
['volkov_obsidian','pronin_core','andrew_core','laura_core','borodin_core','voronova_core','obsidian_anchor','steam_lawnmower'].forEach(id=>FACTION_OF[id]='baltic');
FACTION_OF.valerius_clone='supreme7';FACTION_OF.joseph_knight='supreme7';

[
 // ---------- 🌋 CORE ----------
 {id:'volkov_obsidian',n:'Vanechka Volkov, Obsidian Chancellor',t:'Alone on the Ruined Parapets · Sovereign of the Molten Core',r:'UR',e:'CO',role:'nuker',
  q:'The granaries are cold. The sky is gray. The core is warm. We go down.',
  sk:{n:'Protocol Absolute Zero',cd:3,fx:[{k:'dmg',m:1.6,t:'all'},{k:'delay',a:.15,t:'all'}]},
  _sk2:['Obsidian-Tungsten Anchor',4,[{k:'shield',p:.25,t:'all'},{k:'buff',s:'def',a:.25,tr:2,t:'all'}]],
  _sk3:['Ride the Mantle Currents',5,[{k:'dmg',m:2.8,t:'all',pierce:.35},{k:'dot',p:.06,tr:3,t:'all'},{k:'buff',s:'atk',a:.25,tr:2,t:'all'}]],
  pa:{n:'Alone on the Parapet',d:'+22% ATK.',k:'atkUp',v:.22},cx:['earth_core'],
  look:{body:'f',superglam:1,glam:1,bust:.04,skin:'#f7ddcd',hair:'#1c1917',hs:'long',bang:'side',eye:'#f97316',out:'#1c1917',out2:'#f97316',out3:'#b91c1c',top:'gown',bottom:'longskirt',skirtC:'#1c1917',legs:'#1c1720',shoe:'#f97316',
   operaGloves:'#0c0a09',gloveTrim:'#f97316',gemC:'#f97316',chokerC:'#0c0a09',spots:1,spotC:'#fb923c',pose:'hair-hold',prop:'scepter',
   acc:['gemtiara','earrings','choker','stole','train','cape','glitter','aura'],stoleC:'#44403c',trainC:'#f97316',capeC:'#450a0a',capeIn:'#f97316',auraC:'#fb923c',orbit:{kind:'shard',n:10,c:'#fb923c'},mouth:'allure',brow:'sad'}},
 {id:'pronin_core',n:'Pronin, Keeper of the Molten Archives',t:'Rear-Guard of the Deepest Line · Chief Curator Below the Crust',r:'SSR',e:'CO',role:'tank',
  q:'The archives have moved down. So has the line. It will hold.',
  sk:{n:'Hold the Mantle Line',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]},
  _sk2:['Fifteen-Layer Molten Cipher',4,[{k:'dmg',m:1.2,t:'all'},{k:'silence',tr:2,ch:.35,t:'all'},{k:'shield',p:.12,t:'all'}]],
  pa:{n:'Lead-Lined Ledgers',d:'All allies take 8% less damage.',k:'teamDR',v:.08},cx:['echo_pronin','earth_core'],
  look:{body:'old',skin:'#fbe3d6',hair:'#8b3a1f',hs:'bob',bang:'hime',eye:'#f97316',out:'#292524',out2:'#f97316',out3:'#fde68a',top:'coat',bottom:'pants',pants:'#1c1917',shoe:'#0c0a09',gloves:'#3b2b1f',pose:'hip-hip',
   acc:['starcap','medals','epaulettes','mantle','greatcape','aura'],mantleC:'#44403c',capeC:'#0c0a09',capeIn:'#c2410c',capeTrim:'#d4a017',auraC:'#fb923c',orbit:{kind:'shard',n:7,c:'#fb923c'},mouth:'grin',brow:'calm'}},
 {id:'andrew_core',n:'Andrew, Weeping Sovereign of the Core',t:'Writes From the Iron Chambers at the Center of the Earth',r:'UR',e:'CO',role:'support',
  q:'We have conquered every dimension. It tastes of cold salt. *sniff*',
  sk:{n:'Pact With the Primordial Evils',cd:3,fx:[{k:'buff',s:'atk',a:.25,tr:2,t:'all'},{k:'gauge',a:.2,t:'all'}]},
  _sk2:['A Requiem for Lost Loyalty',4,[{k:'dmg',m:1.4,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]],
  _sk3:['The Final, Tragic Awakening',5,[{k:'dmg',m:2.5,t:'all',pierce:.3},{k:'dot',p:.06,tr:3,t:'all'},{k:'buff',s:'atk',a:.3,tr:2,t:'all'},{k:'heal',p:.15,t:'all'}]],
  pa:{n:'Ten Thousand Millennia of Soup',d:'All allies +10% ATK.',k:'teamAtk',v:.1},cx:['earth_core','kola'],
  look:{body:'m',skin:'#f6d2b4',hair:'#5a3a22',hs:'short',bang:'messy',ahoge:1,eye:'#f97316',out:'#1c1917',out2:'#f97316',out3:'#44403c',top:'military',bottom:'pants',pants:'#0c0a09',shoe:'#0c0a09',whiteGloves:1,sash:'#b91c1c',pose:'hip-hold',prop:'flag',
   acc:['darkcrown','mantle','greatcape','medals','aura'],mantleC:'#44403c',capeC:'#0c0a09',capeIn:'#c2410c',capeTrim:'#f97316',tatter:1,auraC:'#f97316',orbit:{kind:'shard',n:9,c:'#fb923c'},mouth:'o',brow:'sad'}},
 {id:'primordial_titan',n:'Primordial Evil',t:'Ancient Monster of Molten Magmatic Fury · Sworn to the Master Army',r:'SSR',e:'CO',role:'tank',
  q:'GRRRAAAH. The crust remembers. The crust obeys.',
  sk:{n:'Molten Fury',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'},{k:'dot',p:.04,tr:3,t:'all'}]},
  _sk2:['Mantle Upwelling',4,[{k:'dmg',m:1.1,t:'all'},{k:'stun',ch:.25,t:'all'}]],
  pa:{n:'Molten Hide',d:'+20% DEF.',k:'defUp',v:.2},cx:['earth_core'],
  look:{body:'m',skin:'#57534e',hair:'#f97316',hs:'spiky',bang:'spiky',eye:'#fde047',out:'#292524',out2:'#f97316',out3:'#fde047',top:'armor',bottom:'pants',pants:'#1c1917',boots:true,shoe:'#0c0a09',pose:'hold-hold',acc:['horns','greatcape','aura'],capeC:'#1c1917',capeIn:'#ea580c',capeTrim:'#fde047',tatter:1,pauldrons:'both',spikes:1,plateC:'#292524',plateTrim:'#f97316',auraC:'#ea580c',orbit:{kind:'shard',n:8,c:'#f97316'},mouth:'grin',brow:'angry'}},
 {id:'laura_core',n:'Grand Admiral Laura, Magma Fleet',t:'Aerostats Re-Floated on Mantle Currents',r:'SSR',e:'CO',role:'nuker',
  q:'The fleet sails on lava now. Do not ask about the hull warranty.',
  sk:{n:'Mantle-Current Broadside',cd:3,fx:[{k:'dmg',m:1.1,t:'all'},{k:'dot',p:.05,tr:2,t:'all'}]},
  _sk2:['Reflect It Into the Core',4,[{k:'dmg',m:1.7,t:'one',pierce:.3}]],
  pa:{n:'Molten Air Supremacy',d:'+18% ATK.',k:'atkUp',v:.18},cx:['earth_core'],
  look:{body:'f',glam:1,skin:'#f6d6bd',hair:'#7a3b1d',hs:'pony',bang:'side',eye:'#f97316',out:'#292524',out2:'#f97316',out3:'#fde68a',top:'military',bottom:'skirt',skirtC:'#292524',legs:'#111827',boots:true,shoe:'#3b2414',whiteGloves:1,pose:'hip-hold',prop:'spyglass',acc:['tricorn','greatcape','epaulettes','earrings'],capeC:'#292524',capeIn:'#c2410c',capeTrim:'#f97316',orbit:{kind:'airship',n:5,r:.5,y:1.3},mouth:'flat',brow:'calm'}},
 {id:'borodin_core',n:'Dr. Borodin, Harmonic Dampener',t:'Butter-Churners Re-Engineered for Geothermal Duty',r:'SSR',e:'CO',role:'support',
  q:'The butter-churners now cancel F-sharp minor. And polka. Mostly polka.',
  sk:{n:'High-Frequency Harmonic Dampener',cd:3,fx:[{k:'cleanse'},{k:'shield',p:.15,t:'all'}]},
  _sk2:['Gravitational Pogo-Stick Launch',4,[{k:'gauge',a:.25,t:'all'},{k:'buff',s:'spd',a:10,tr:2,t:'all'}]],
  pa:{n:'Geothermal Thermostat',d:'All allies +10 SPD.',k:'teamSpd',v:10},cx:['kola'],
  look:{body:'m',skin:'#f3d8c2',hair:'#e5e7eb',hs:'spiky',bang:'messy',ahoge:1,eye:'#f97316',out:'#44403c',out2:'#fb923c',out3:'#fde68a',top:'coat',bottom:'pants',pants:'#1c1917',shoe:'#111',pose:'down-hold',prop:'stabilizer',acc:['glasses','goggles'],mouth:'o',brow:'calm'}},
 {id:'voronova_core',n:'Voronova, Quartermaster of the Deep',t:'Heat-Insulated Soup for Ten Thousand Millennia',r:'SR',e:'CO',role:'support',
  q:'Soup. Lead-lined linen. More soup. We will not run out.',
  sk:{n:'Ten Thousand Millennia of Rations',cd:3,fx:[{k:'heal',p:.18,t:'all'}]},
  _sk2:['Lead-Lined Linen Stockpile',4,[{k:'shield',p:.18,t:'all'},{k:'cleanse'}]],
  pa:{n:'Stockpiled',d:'All allies regenerate 2% max HP per turn.',k:'teamRegen',v:.02},cx:['earth_core'],
  look:{body:'f',skin:'#fde7da',hair:'#1f2937',hs:'bun',bang:'full',eye:'#f97316',out:'#57534e',out2:'#f97316',top:'coat',bottom:'longskirt',skirtC:'#44403c',shoe:'#1c1917',pose:'down-hold',prop:'bowl',acc:['ushanka','glasses'],mouth:'flat',brow:'sad'}},
 {id:'steam_lawnmower',n:'Hyper-Sentient Steam Lawnmowers',t:'Forty Thousand of Them · Marzipan Missiles',r:'R',e:'CO',role:'nuker',
  q:'*chug chug* TARGET: SPACE-WALRUS. PAYLOAD: MARZIPAN.',
  sk:{n:'High-Velocity Marzipan Missile',cd:3,fx:[{k:'dmg',m:.55,t:'rand',h:3}]},
  pa:{n:'Steam-Powered',d:'+10% ATK.',k:'atkUp',v:.1},cx:['marzipan'],
  look:{body:'m',skin:'#d6d3d1',hair:'#15803d',hs:'short',bang:'buzz',eye:'#fde047',out:'#166534',out2:'#d4a017',out3:'#fef3c7',top:'armor',bottom:'pants',pants:'#14532d',shoe:'#1c1917',pose:'hold-hold',acc:['multi','goggles'],mouth:'grin',brow:'angry'}},
 {id:'obsidian_anchor',n:'The Obsidian-Tungsten Reality Anchor',t:'Mirrors the Granite Anchor, Miles Below',r:'R',e:'CO',role:'tank',
  q:'...*weeps a single drop of cooling basalt*',
  sk:{n:'Geostationary Harmony',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.25,t:'self'}]},
  pa:{n:'Basalt',d:'+15% DEF.',k:'defUp',v:.15},cx:['earth_core'],
  look:{body:'m',skin:'#44403c',hair:'#1c1917',hs:'short',bang:'full',eye:'#f97316',out:'#292524',out2:'#78716c',out3:'#a8a29e',top:'robe',bottom:'longskirt',skirtC:'#1c1917',shoe:'#0c0a09',pose:'down-down',acc:['hexhalo'],mouth:'flat',brow:'sad'}},
 // ---------- 🦀 CRUSTACEAN ----------
 {id:'bartholomew_xi',n:'Arch-Emperor Barnacle-Lord Bartholomew XI',t:'Immortal Sovereign of the Intergalactic Crustacean Empire · Sector 999',r:'UR',e:'CR',role:'nuker',unlock:'Earn 150 ◆ in Region 52',
  q:'Eleven generations of barnacle. Zero generations of micro-mesh.',
  sk:{n:'Electric Magenta Sky',cd:3,fx:[{k:'dmg',m:1.6,t:'all'},{k:'debuff',s:'def',a:.2,tr:2,t:'all'}]},
  _sk2:['Pressurized Gouda Bombardment',4,[{k:'dmg',m:.6,t:'rand',h:4},{k:'dot',p:.05,tr:3,t:'all'}]],
  _sk3:['Polka-Accordion Shockwave',5,[{k:'dmg',m:2.6,t:'all',pierce:.3},{k:'stun',ch:.25,t:'all'},{k:'shield',p:.2,t:'all'}]],
  pa:{n:'Exoskeleton Doctrine',d:'All allies take 10% less damage.',k:'teamDR',v:.1},cx:['barnacles'],
  look:{body:'m',skin:'#fbd5d5',hair:'#f43f5e',hs:'spiky',bang:'spiky',eye:'#22d3ee',out:'#be123c',out2:'#fbbf24',out3:'#fde68a',top:'armor',bottom:'pants',pants:'#881337',boots:true,shoe:'#4c0519',pose:'hip-hold',prop:'trident',
   acc:['imperialcrown','crabclip','greatcape','aura'],capeC:'#86198f',capeIn:'#f43f5e',capeTrim:'#fbbf24',ermine:0,pauldrons:'both',spikes:1,plateC:'#e11d48',plateTrim:'#fbbf24',auraC:'#e879f9',orbit:{kind:'coin',n:10,r:.5,y:1.1,c:'#e5e7eb'},mouth:'grin',brow:'angry'}},
 {id:'space_walrus',n:'Cybernetic Space-Walrus Cavalry',t:'Tactical Disco Balls · Laser-Guided Bagpipes',r:'SR',e:'CR',role:'striker',
  q:'*HONK* *disco ball rotates* *bagpipe locks on*',
  sk:{n:'Laser-Guided Bagpipe Volley',cd:3,fx:[{k:'dmg',m:.6,t:'rand',h:4}]},
  _sk2:['Tactical Disco Ball',4,[{k:'debuff',s:'spd',a:12,tr:2,t:'all'},{k:'buff',s:'atk',a:.15,tr:2,t:'all'}]],
  pa:{n:'Blubber Plating',d:'+12% DEF.',k:'defUp',v:.12},cx:['walrus'],
  look:{body:'m',skin:'#a8a29e',hair:'#78716c',hs:'short',bang:'buzz',eye:'#e879f9',out:'#57534e',out2:'#e879f9',out3:'#e5e7eb',top:'armor',bottom:'pants',pants:'#44403c',boots:true,shoe:'#1c1917',pose:'hold-hold',prop:'bagpipe',acc:['multi','mustache','visor'],orbit:{kind:'coin',n:6,r:.45,y:1.3,c:'#e5e7eb'},mouth:'flat',brow:'angry'}},
 {id:'lobster_legion',n:'The Sector 999 Lobster Legion',t:'Shock Infantry of the Crustacean Empire',r:'SR',e:'CR',role:'tank',
  q:'CLACK. CLACK. (Translation: surrender your boxer briefs.)',
  sk:{n:'Pincer Phalanx',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.25,t:'self'},{k:'buff',s:'def',a:.15,tr:2,t:'all'}]},
  _sk2:['Molting Counter-Charge',4,[{k:'dmg',m:1,t:'all'},{k:'cleanse'}]],
  pa:{n:'Hardened Carapace',d:'+18% DEF.',k:'defUp',v:.18},cx:['barnacles'],
  look:{body:'m',skin:'#fecaca',hair:'#dc2626',hs:'short',bang:'side',eye:'#111827',out:'#dc2626',out2:'#7f1d1d',out3:'#fecaca',top:'armor',bottom:'pants',pants:'#991b1b',boots:true,shoe:'#450a0a',pose:'hip-hold',prop:'trident',acc:['multi','crabclip'],pauldrons:'both',spikes:1,plateC:'#b91c1c',plateTrim:'#fca5a5',mouth:'flat',brow:'angry'}},
 {id:'gouda_mortar',n:'Pressurized Gouda Mortar Shell',t:'Fired From the Magenta Sky',r:'R',e:'CR',role:'nuker',
  q:'INCOMING. (It smells wonderful.)',
  sk:{n:'Gouda Impact',cd:3,fx:[{k:'dmg',m:.8,t:'all'}]},
  pa:{n:'Aged Eighteen Months',d:'+10% ATK.',k:'atkUp',v:.1},cx:['gouda'],
  look:{body:'m',skin:'#fef3c7',hair:'#f59e0b',hs:'short',bang:'full',eye:'#b45309',out:'#fbbf24',out2:'#dc2626',out3:'#fef3c7',top:'armor',bottom:'pants',pants:'#d97706',shoe:'#7c2d12',pose:'hold-hold',prop:'cheese',acc:['hardhat'],mouth:'o',brow:'calm'}},
 // ---------- Joseph's side ----------
 {id:'joseph_knight',n:'Joseph, Knight of the Luminous Field',t:'Humble Farm Boy · Wields a Glowing Chisel · Speaks Only in Tree Puns',r:'SSR',e:'AX',role:'striker',
  q:'Wood you believe it? I am knot done yet. Yew have been warned.',
  sk:{n:'The Thermal Exhaust Port',cd:3,fx:[{k:'dmg',m:2.1,t:'one',pierce:.5,exec:1.6}]},
  _sk2:['Targeting Computer: Off',4,[{k:'buff',s:'crit',a:.3,tr:2,t:'self'},{k:'cleanse'},{k:'gauge',a:.2,t:'all'}]],
  pa:{n:'Un-Yew-Lding',d:'+15% crit.',k:'crit',v:.15},cx:['yew'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'spiky',bang:'spiky',eye:'#ff2a4a',out:'#e7d8b8',out2:'#7c4a12',out3:'#fef9c3',top:'robe',bottom:'longskirt',skirtC:'#c8b48a',shoe:'#5b3a1a',pose:'hold-hip',prop:'chisel',acc:['greatcape','aura'],capeC:'#5b3a1a',capeIn:'#3f6212',capeTrim:'#d4a017',auraC:'#86efac',orbit:{kind:'mote',n:9,c:'#bbf7d0',c2:'#4d7c0f'},mouth:'smirk',brow:'calm'}},
 {id:'valerius_clone',n:'Supreme Autocrat Valerius (Clone)',t:'Grown in a Vat · Almost Went Back in Time',r:'SSR',e:'MN',role:'striker',
  q:'We traveled back in time to erase your clearance as an infant. Then we didn\'t. He is completely arbitrary.',
  sk:{n:'Paradox Averted (Arbitrarily)',cd:3,fx:[{k:'dmg',m:1.2,t:'all'},{k:'delay',a:.15,t:'all'}]},
  _sk2:['Vat-Grown Discipline',4,[{k:'dmg',m:1.8,t:'one',exec:1.5},{k:'buff',s:'def',a:.2,tr:2,t:'self'}]],
  pa:{n:'Cloned Authority',d:'+15% ATK.',k:'atkUp',v:.15},cx:['basque'],
  look:{body:'m',skin:'#e9dfd5',hair:'#d4a017',hs:'short',bang:'slick',eye:'#a3e635',out:'#0b0b14',out2:'#d4a017',out3:'#7f1d1d',top:'military',bottom:'pants',pants:'#0b0b14',boots:true,shoe:'#0b0b0b',whiteGloves:1,pose:'hip-hold',prop:'scepter',acc:['darkcrown','greatcape','epaulettes'],capeC:'#0b0b14',capeIn:'#7f1d1d',capeTrim:'#d4a017',orbit:{kind:'mote',n:6,c:'#a3e635',c2:'#65a30d'},mouth:'smug',brow:'angry'}},
 {id:'skin_in_game',n:'"Why You Can\'t Have Skin in the Game"',t:'A Lecture on Quantum Dynamics · by J. Baca (Mandatory Reading)',r:'R',e:'MN',role:'support',
  q:'Chapter One: Why You Can\'t. Chapter Two: Still Can\'t. Chapter Three: Quantum.',
  sk:{n:'Mandatory Reading',cd:3,fx:[{k:'debuff',s:'spd',a:10,tr:2,t:'all'},{k:'silence',tr:1,ch:.3,t:'all'}]},
  pa:{n:'Fraudulent Footnotes',d:'+12% evade.',k:'evade',v:.12},cx:['quantum_book'],
  look:{body:'f',skin:'#f5f0e6',hair:'#1e3a8a',hs:'bob',bang:'full',eye:'#1d4ed8',out:'#1e3a8a',out2:'#facc15',out3:'#f8fafc',top:'robe',bottom:'longskirt',skirtC:'#1e40af',shoe:'#0f172a',pose:'hold-down',prop:'book',acc:['glasses'],mouth:'smug',brow:'calm'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('bartholomew_xi');
Object.assign(CH.volkov_obsidian,{lvBonus:20,lvTrait:'Sovereign of the Molten Core',
 lvTraitD:'She went all the way down, so she can go all the way up. Natural level cap +20 at every ★ (Lv 90 at 5★).'});
Object.assign(CH.pronin_core,{lvBonus:20,lvTrait:'Rear-Guard Veteran (Deep Edition)',
 lvTraitD:'He held the northern line, and now he holds the deepest one. Natural level cap +20 at every ★ (Lv 90 at 5★).'});

Object.assign(CODEX,{
 earth_core:{n:'The Center of the Earth',i:'🌋',f:'Earth\'s inner core is a solid ball of iron and nickel about 1,220 km in radius, surrounded by a liquid outer core. It is roughly 5,000–6,000 °C, about as hot as the surface of the Sun. It is solid despite the heat because the pressure there is more than three million times that at the surface. No chancellors live there.'},
 kola:{n:'The Deepest Hole',i:'🕳',f:'The deepest hole humans have ever drilled is the Kola Superdeep Borehole in Russia, which reached 12,262 m in 1989. That is about 0.2% of the way to the center of the Earth. The rock at the bottom was around 180 °C, much hotter than expected, and drilling stopped.'},
 yew:{n:'Very Old Yews',i:'🌲',f:'Yews are among the longest-lived trees in Europe. The Fortingall Yew in Scotland is often estimated to be at least 2,000 years old. Almost every part of a yew is poisonous, except the red flesh of the berry, which still has a poisonous seed. Joseph\'s puns, by contrast, are merely painful.'},
 alcatraz_1962:{n:'The 1962 Alcatraz Escape',i:'🏝',f:'In June 1962, Frank Morris and brothers John and Clarence Anglin escaped from Alcatraz. They dug through vent openings with sharpened spoons, left papier-mâché dummy heads with real hair in their beds, and paddled off on a raft made from more than 50 stolen raincoats. They were never found. The FBI closed its case in 1979, and the prison closed in 1963.'},
 basque:{n:'"Eskerrik Asko"',i:'🗣',f:'"Eskerrik asko" means "thank you very much" in Basque (Euskara). Basque is a language isolate: it has no proven relationship to any other living language, and it was spoken in the western Pyrenees before Indo-European languages arrived in Europe.'},
 dissolution_1892:{n:'The Dissolution of 28 June 1892',i:'👑',f:'Queen Victoria dissolved the UK Parliament on 28 June 1892, ahead of a general election. That election returned William Gladstone for his fourth and final term as prime minister, at 82. There was no Queen Eleanor Gertrude Brown, and no Kazakh-Lithuanian Coalition.'},
 forgive_them:{n:'"Father, Forgive Them"',i:'📜',f:'"Father, forgive them; for they know not what they do" is from the Gospel of Luke (23:34, King James Version), spoken by Jesus at the crucifixion. It is one of the "Seven Last Words" traditionally collected from the four Gospels.'},
 barnacles:{n:'Barnacles',i:'🐚',f:'Barnacles are crustaceans, not mollusks. A barnacle cements itself to a surface head-first and feeds by kicking its feathery legs through the water. Charles Darwin spent about eight years (1846–1854) studying them and published four volumes on barnacles before On the Origin of Species.'},
 walrus:{n:'Walruses',i:'🦭',f:'Both male and female walruses have tusks, which can grow up to about a metre long. Walruses use them to haul themselves out onto ice (their scientific genus name, Odobenus, means "tooth-walker"), and for fights and display. Their whiskers are sensitive enough to find clams on the dark sea floor.'},
 gouda:{n:'Gouda',i:'🧀',f:'Gouda cheese is named after the city of Gouda in South Holland, where farmers brought it to be weighed and traded at the market. It is one of the oldest recorded cheeses still made, mentioned as early as 1184. It is not normally fired from the sky.'},
 marzipan:{n:'Marzipan',i:'🍬',f:'Marzipan is a paste made mostly of ground almonds and sugar. Lübeck, in northern Germany, is famous for it, and "Lübecker Marzipan" is a protected geographical indication in the EU. It is a poor missile.'},
 polka:{n:'The Polka',i:'🪗',f:'The polka is a lively couple dance in 2/4 time that began in Bohemia (now part of the Czech Republic) in the 1830s, then swept through the ballrooms of Paris and London in the 1840s. Accordions came to define its sound later, in central European and American folk bands.'},
 quantum_book:{n:'"Skin in the Game"',i:'📕',f:'"Skin in the Game" is a real 2018 book by Nassim Nicholas Taleb, about how people who take risks should share in the downsides. It is not about quantum dynamics. Joseph\'s "Why You Can\'t Have Skin in the Game: A Lecture on Quantum Dynamics" does not exist.'}
});
FON.push(
 ['The center of the Earth is roughly as hot as the surface of the Sun.',1,'earth_core'],
 ['The Earth\'s inner core is liquid magma full of Primordial Evils.',0,'earth_core'],
 ['The deepest hole ever drilled reached about 12 km.',1,'kola'],
 ['In 1962, three men escaped Alcatraz on a raft made of raincoats.',1,'alcatraz_1962'],
 ['"Eskerrik asko" is Basque for "thank you very much".',1,'basque'],
 ['Basque is closely related to Spanish.',0,'basque'],
 ['Queen Victoria dissolved Parliament on 28 June 1892.',1,'dissolution_1892'],
 ['Barnacles are crustaceans.',1,'barnacles'],
 ['Only male walruses have tusks.',0,'walrus'],
 ['Gouda cheese is named after a Dutch city.',1,'gouda'],
 ['The polka began in Bohemia in the 1830s.',1,'polka'],
 ['Some yew trees are estimated to be over 2,000 years old.',1,'yew']
);

const V22_REGIONS=(()=>{const JK='joseph_knight',AC='andrew_conqueror',ACO='andrew_core',VO='volkov_obsidian',BX='bartholomew_xi',VC='valerius_clone',EQ='eleanor_queen';return [
 {id:50,map:14,n:'Wood You Believe It',theme:'grove',d:'A detention block on the Lithuaniator, overgrown by a luminous forest that is definitely not supposed to be there. Every tree is a pun.',cx:['yew','forgive_them'],ms:[
  {n:'yah',en:['range_hood','rotary_fan'],frag:JK,first:10,talk:[[AC,'yah'],['thaddeus','That is the entire email. The Archive has filed it.'],[AC,'...'],['thaddeus','Also filed.']],win:[[AC,'yah']]},
  {n:'My Heart Is Knot Okay',en:['silas_constable','!joseph_knight'],frag:JK,first:10,talk:[[JK,'My heart is knot okay, wood you believe it? I stand a-pine amid the ruins!'],['silas_constable','He is in a cell. It is a very nice cell.'],[JK,'Your single-word reply is the absolute limit of your tyrannical overreach!'],['thaddeus','Archive: the reply was "yah".']],win:[[JK,'You are bark-ing up the wrong tree. I have a trump card tucked inside my coat.'],['silas_constable','We searched the coat. It is a pinecone.']]},
  {n:'The Luminous Field',en:['golden_lichen','stabilizer','squirrel_kit'],frag:JK,first:10,talk:[[JK,'True strength firs out from an unseen, luminous field. It resin-ates through every part of existence.'],['stabilizer','*hum, slightly embarrassed*'],[JK,'I was once just a humble farm boy, staring at two suns over the old college stables, trying to grain a little perspective.'],['squirrel_kit','There is only one sun.']],win:[[JK,'That is a plane fact.'],['thaddeus','It is not a plane fact. Archive: yews can live over 2,000 years. This speech felt longer.']]},
  {n:'A Glowing Chisel From a More Woodworking Age',en:['vaelen_grimms','reginald_vance'],frag:JK,first:10,talk:[[JK,'Behold: a glowing chisel of pure, concentrated energy. It cuts through your lies like butter.'],['reginald_vance','Five to one it is a regular chisel with a flashlight taped to it.'],[JK,'...It is a regular chisel with a flashlight taped to it.'],['thaddeus','Fittingly, the first woodworking tool in this entire saga.']],win:[[JK,'Saw that coming? I wood-n\'t think so.']]},
  {n:'Watch the Edges of Your Borders',en:['joe_smiths','glubbo_blubbo','leaves_of_grass'],frag:JK,first:10,talk:[[JK,'Look to the margins. The steppes and the quietest communes are whispering of a hidden, luminous hope.'],['joe_smiths','Are we the communes?'],['glubbo_blubbo','BLUB. (Translation: we are absolutely the communes.)'],[JK,'I am knot a hippie.']],win:[['leaves_of_grass','*flutters supportively*']]},
  {n:'Trench Run',en:['lithuaniator','counter_miner','interest_mortar'],frag:JK,first:10,talk:[[JK,'You built a moon-sized weapon. Its very size hides a small, unarmored thermal exhaust port.'],['lithuaniator','*nervous charging noise*'],[JK,'Our strike fighter is already threading the trench. Targeting computer: off.'],[VO,'Who designed the exhaust port?'],['borodin','...It needed to vent somewhere.']],win:[['lithuaniator','*alarm*'],[JK,'Timber!']]},
  {n:'BOSS: The Thermal Exhaust Port',en:['counter_miner','!lithuaniator','silas_constable'],frag:JK,first:20,talk:[[JK,'Release your prisoners, turn off your defense grids, and surrender your orbital weapons, or we will log your defeat.'],[AC,'The Lithuaniator has impenetrable shields.'],[JK,'One single, perfect shot is already in flight. Fir goodness\' sake.'],['thaddeus','Archive: "Father, forgive them, for they know not what they do" is Luke 23:34. Andrew uses it later. Nobody uses it correctly.']],win:[['lithuaniator','*a very large, very orange, very peppermint-scented explosion*'],[JK,'That\'s knot a joke.'],[VO,'Grand Admiral. The platform.'],['laura_admiral','Launched into the sun. Our own, this time. I hate it.']]}
 ]},
 {id:51,map:14,n:'Escape From the Rock',theme:'rock',d:'A maximum-security island in a bay of freezing carbonated grapefruit juice. Searchlights. Fog. Fifty raincoats unaccounted for.',cx:['alcatraz_1962','basque','dissolution_1892','quantum_book'],ms:[
  {n:'Eskerrik Asko',en:['skin_in_game','agri_clerk'],frag:'skin_in_game',first:10,talk:[['joseph_emp','If there are any other moral cowards who haven\'t yet left this thread, please do so now. Eskerrik asko.'],['thaddeus','Archive: that is Basque for "thank you very much". Basque is related to no other living language.'],['joseph_emp','Also, everyone should read my new book: "Why You Can\'t Have Skin in the Game: A Lecture on Quantum Dynamics".'],['skin_in_game','Chapter One: Why You Can\'t.']],win:[['thaddeus','Archive: "Skin in the Game" is a real 2018 book by Nassim Nicholas Taleb. It has no quantum dynamics in it.']]},
  {n:'Supreme Autocrat Valerius',en:['!valerius_clone','vaelen_grimms'],frag:VC,first:10,talk:[['joseph_emp','And now, Andrew, I have cloned Supreme Autocrat Valerius.'],[VC,'We traveled back in time to erase your administrative clearance as an infant.'],[AC,'And?'],[VC,'And then we didn\'t. He is completely arbitrary.'],['joseph_emp','I am completely arbitrary.']],win:[[VC,'Paradox averted. For no reason.']]},
  {n:'Spoons and Papier-Mâché',en:['silas_constable','station_clock','duck'],frag:'pronin_core',first:20,talk:[['joseph_emp','Andrew thought the Rock would be my tomb. Over weeks, with smuggled spoons, I chipped away at the concrete around the vent.'],['joseph_emp','I timed the scraping to the hum of the magnetic dampening field. I made decoy heads of soap, toilet paper and barbershop hair.'],['silas_constable','*shines lantern at the bed* ...He is asleep. Very asleep. Suspiciously asleep.'],['thaddeus','Archive: this is, almost step for step, the real Alcatraz escape of June 1962.']],win:[['duck','QUACK. (Translation: the head is papier-mâché.)'],['pronin_core','Noted. One papier-mâché head, catalogued. The real one, missing.']]},
  {n:'Fifty Raincoats',en:['duck','duck','silas_ironclad'],frag:'pronin_core',first:20,talk:[['joseph_emp','For the crossing, a raft of fifty stolen raincoats, the seams vulcanized on the boiler-room steam pipes. Paddles from bed slats.'],['silas_ironclad','My fleet guards this bay!'],['thaddeus','Your fleet is a Baltic cargo service now.'],['silas_ironclad','...Right.']],win:[['joseph_emp','On a night of heavy fog, I slid into the grapefruit currents. And I freed them all.'],['dark_lecha','Thank you. These chains were not even load-bearing.'],['lysandra','I saw this coming. I am still an oracle.'],['pronin_core','Fifty raincoats, unaccounted for. I have filed a requisition for fifty more. And moved the archives somewhere much harder to row to.']]},
  {n:'Negative Three Acres',en:['foreclosure_legion','modifier','!pronin_core'],frag:'pronin_core',first:20,talk:[[AC,'His empire is now negative three acres of land, between the salt water and the sea strand.'],['greensleeves','...That is from my song.'],['thaddeus','Scarborough Fair, technically. The Archive is delighted.'],['pronin_core','I have archived his empire. All negative three acres. It fit in one folder.'],[AC,'Adults can read whatever fraudulent quantum textbooks they please. Father, forgive him, for he knows not what he does.']],win:[[AC,'I hereby establish a fund for veterans of 48-hour tulip-litigation podcasts.'],['pi_bell','*ding*']]},
  {n:'Her Majesty Prorogues',en:['!eleanor_queen','silt_auditor','agri_clerk'],frag:'pronin_core',first:20,talk:[[EQ,'My lords and gentlemen. By Our proclamation of 28 June 1892, the late parliament of the Coalition is dissolved.'],['thaddeus','Archive: Queen Victoria really did dissolve Parliament on 28 June 1892. Gladstone won the election that followed, at 82.'],[EQ,'When you meet again at the customary season, kindly attend to wooden spatulas, lichen ointment, and porridge for the squirrels.'],['squirrel_kit','Porridge!']],win:[[EQ,'Session closed. Mind the crown jewels on your way out.'],['pronin_core','The parliament is dissolved. The archives are not. I am taking them down with me.']]},
  {n:'BOSS: The Rock Is Empty',en:['valerius_clone','!joseph_emp','dark_lecha'],frag:VC,first:15,talk:[['joseph_emp','Every prisoner is free. Sebastian. Lysandra. All of them.'],[AC,'Then the Master Army will—'],['thaddeus','The Master Army is not answering. Its command tent is empty. There is a note.'],['thaddeus','The note says: "Gone to the center of the Earth. Very sad. Do not follow."']],win:[['joseph_emp','...The center of the what?'],['lysandra','Down. Very far down.']]}
 ]},
 {id:52,map:14,n:'The Weeping Core',theme:'core',d:'Burning, desolate iron chambers at the very center of the Earth, lit by magma and sorrow. Above, the sky has turned electric magenta.',cx:['earth_core','kola','barnacles','walrus','gouda','marzipan','polka'],ms:[
  {n:'Protocol Absolute Zero',en:['obsidian_anchor','voronova_core'],frag:BX,first:20,talk:[[ACO,'Joseph. I write from the burning, desolate iron chambers at the absolute, weeping Center of the Earth.'],[VO,'We retreated past the manganese girders and the range hoods. Into the molten core.'],['pronin_core','I held the rear. As always. The archives came with us, in lead-lined linen.'],['thaddeus','Archive: the deepest hole humans have ever drilled is about 12 km. The core is about 2,900 km further.'],[ACO,'*sniff*']],win:[['obsidian_anchor','*weeps a single drop of cooling basalt*']]},
  {n:'A Pact With the Primordial Evils',en:['!primordial_titan','primordial_titan'],frag:BX,first:20,talk:[[ACO,'Here we forged pacts with the ancient, forgotten Primordial Evils of the crust.'],['primordial_titan','GRRRAAAH.'],[ACO,'They acknowledge neither the Candy Cane Code nor the Provisional Rosemary Authority.'],['primordial_titan','*the magma churns approvingly*'],['thaddeus','They are bound only by molten fury. Also, they are very warm.']],win:[['primordial_titan','*hugs Andrew, slightly melting his cape*']]},
  {n:'The Squirrels Eat in Silence',en:['squirrel_kit','voronova_core','borodin_core'],frag:BX,first:20,talk:[['voronova_core','Forty acorns, heat-shielded. Porridge for ten thousand millennia.'],['squirrel_kit','We are eating our bitter meals in silence. Mourning the sky.'],['borodin_core','They have a dome light. I installed a dome light.'],['squirrel_kit','...It is a very nice dome light.']],win:[['squirrel_kit','*cheers up immediately*'],['thaddeus','Archive: the inner core is about as hot as the surface of the Sun. The squirrels are fine.']]},
  {n:'Alone on the Parapets',en:['laura_core','obsidian_anchor','!volkov_obsidian'],frag:VO,first:20,talk:[[VO,'I stand alone on the ruined parapets of Vilnius. My Patent Steam-Powered Mustache Wax: unused.'],['laura_core','The fleet sails on mantle currents now. Your orders, Chancellor?'],[VO,'Rust the girders. Let the peppermint ash fall. And then we go up.'],[ACO,'The reflection is finished. It brought us no peace. Only exhaustion.']],win:[[VO,'Grief is a currency. We will spend it upward.']]},
  {n:'Sector 999 Breaches the Gates',en:['lobster_legion','gouda_mortar','!space_walrus'],frag:BX,first:20,talk:[['thaddeus','From the hyper-dimensional neon depths of Sector 999: the Intergalactic Crustacean Empire.'],['space_walrus','*HONK* *disco ball rotates* *bagpipe locks on*'],['lobster_legion','CLACK. CLACK.'],['ebalia','...Finally. My people.'],['thaddeus','Archive: barnacles are crustaceans. So, it turns out, is the Ebalia Spy Crab, who has switched elements.']],win:[['gouda_mortar','*lands. Smells wonderful.*'],['thaddeus','The sky over the surface is now electric magenta.']]},
  {n:'Total War on Micro-Mesh',en:['steam_lawnmower','borodin_core','!laura_core'],frag:BX,first:20,talk:[[ACO,'The Supreme Command declares Total War against all micro-mesh long-leg boxer briefs!'],['thaddeus','They are replaced by lead-lined tungsten loincloths. With small nuclear engines. The Archive declines to elaborate.'],[VO,'Deploy the forty thousand hyper-sentient steam lawnmowers.'],['steam_lawnmower','PAYLOAD: MARZIPAN.'],['borodin_core','And the gravitational pogo-sticks. Kazoo polka at full volume.'],['thaddeus','Archive: the polka began in Bohemia in the 1830s. Kazoos joined later, unfortunately.']],win:[['steam_lawnmower','*chug* MARZIPAN DELIVERED.']]},
  {n:'FINAL BOSS: Arch-Emperor Bartholomew XI',en:['lobster_legion','!bartholomew_xi','space_walrus'],frag:BX,first:50,talk:[[BX,'I am Arch-Emperor Barnacle-Lord Bartholomew XI. Immortal. Eleven generations of barnacle.'],[BX,'Surrender your Gouda reserves. Your polka. And above all, your micro-mesh.'],[ACO,'We have already declared war on the micro-mesh. You are late.'],[BX,'...You did WHAT?'],['joseph_knight','Wood you look at that. Something we both hate.']],win:[[BX,'The Crustacean Empire... will molt... and return.'],['thaddeus','Archive: Darwin spent eight years on barnacles. He did not see this coming either.'],[VO,'Upward, then. To the surface.'],[ACO,'*sniff* ...Yah.']]}
 ]}
];})();
BANNER_ZONES.obsidian_ltd=[50,51,52];
BANNERS.unshift({id:'obsidian_ltd',n:'The Weeping Core',sub:'LIMITED: Vanechka Volkov, Obsidian Chancellor UR rate-up!',feat:['volkov_obsidian'],featSSR:['primordial_titan','joseph_knight'],bg:'linear-gradient(135deg,#1c1917,#f97316 50%,#e879f9)',hero:'volkov_obsidian',ends:'Ends when the mantle currents reach the surface'});
