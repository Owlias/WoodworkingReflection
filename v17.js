// ===================== v17: "THE GREATER BALTIC STATES" + FACTIONS (Andrew's 1826 Vilnius dispatch) =====================
// Factions are tags that sit alongside elements: 3+ (or 5) units of one faction on a team grant a faction bonus.
const FACTIONS={
 baltic:{n:'Greater Baltic States',i:'🦅',c:'#d4a017',b3:{d:'+15% DEF, +10 SPD',def:.15,spd:10},b5:{d:'+25% ATK & DEF, +10 SPD',atk:.25,def:.25,spd:10}},
 seven:{n:'The Malicious Seven',i:'⛓',c:'#b91c1c',b3:{d:'+15% ATK, +10% crit',atk:.15,crit:.1},b5:{d:'+25% ATK, +15% crit',atk:.25,crit:.15}}
};
const FACTION_OF={};
['volkov_chancellor','volkov','kozlov','voronova','solovey','borodin','pronin','laura','laura_jam','laura_strategist','lithuaniator','suture_weaver','counter_miner','andrew_cmd',
 'laura_admiral','pronin_curator','kozlov_courier','voronova_granary','stabilizer','golden_lichen','squirrel_kit','pancake_flipper','turnip_soother'].forEach(id=>FACTION_OF[id]='baltic');
['dark_lecha','foreclosure_legion','interest_mortar','malakor_rev','vespera_merciless','korath_usurer','gnasher_forecloser','silt_auditor','thaddeus_binder','aurelia_seizer'].forEach(id=>FACTION_OF[id]='seven');
function factionTag(cid){const f=FACTIONS[FACTION_OF[cid]];return f?`<span class="tag" style="background:${f.c};color:#fff">${f.i} ${f.n}</span>`:'';}

[
 // ---------------- Greater Baltic States ----------------
 {id:'laura_admiral',n:'Grand Admiral Laura Henriques',t:'Imperial Aerostat Fleet · Greater Baltic States',r:'UR',e:'ST',role:'nuker',
  q:'Hydrogen galleons, above the clouds. Nothing crosses our northern skies without my say.',
  sk:{n:'Broadside from the Clouds',cd:3,fx:[{k:'dmg',m:1.8,t:'all'},{k:'delay',a:.15,t:'all'}]},
  _sk2:['Full Sail, Northern Skies',4,[{k:'buff',s:'atk',a:.25,tr:2,t:'all'},{k:'gauge',a:.25,t:'all'}]],
  _sk3:['Armada of the Imperial Aerostats',5,[{k:'dmg',m:2.5,t:'all',pierce:.3},{k:'stun',ch:.25,t:'all'},{k:'shield',p:.2,t:'all'}]],
  pa:{n:'Admiral\'s Command',d:'+20% ATK.',k:'atkUp',v:.2},cx:['first_airship','baltic_states'],
  look:{body:'f',superglam:1,glam:1,skin:'#f6d6bd',hair:'#7a3b1d',hs:'pony',bang:'side',eye:'#16a34a',out:'#1e3a5f',out2:'#f2c94c',out3:'#f8fafc',top:'military',bottom:'skirt',skirtC:'#1e3a5f',
   legs:'#111827',legH:660,boots:true,shoe:'#3b2414',whiteGloves:1,pose:'hip-hold',prop:'spyglass',acc:['tricorn','greatcape','epaulettes','medals','earrings','choker','glitter','aura'],capeC:'#1e3a5f',capeIn:'#b91c1c',capeTrim:'#f2c94c',chokerC:'#1e3a5f',
   gemC:'#38bdf8',auraC:'#7dd3fc',orbit:{kind:'airship',n:6,r:.5,y:1.3},mouth:'allure',brow:'calm'}},
 {id:'joseph_dreaming',n:'Joseph, the Dreaming Strategist',t:'Asleep Somewhere Behind the Old College Stables',r:'UR',e:'AX',role:'support',unlock:'Earn 150 ◆ in Region 38',
  q:'Five more minutes. The room keys are still floating.',
  sk:{n:'Lucid Counter-Offensive',cd:3,fx:[{k:'buff',s:'atk',a:.2,tr:2,t:'all'},{k:'heal',p:.12,t:'all'}]},
  _sk2:['Velvet Nightcap of Non-Audit',4,[{k:'cleanse'},{k:'silence',tr:2,ch:.5,t:'all'}]],
  _sk3:['The Strategist Awakens (Almost)',5,[{k:'dmg',m:2.2,t:'all'},{k:'gauge',a:.3,t:'all'},{k:'cdr',n:1}]],
  pa:{n:'Tethered to Euclidean Geometry',d:'All allies regenerate 3% max HP per turn.',k:'teamRegen',v:.03},cx:['sgr1900'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'spiky',bang:'spiky',eye:'#ff2a4a',out:'#1e1b4b',out2:'#fde68a',out3:'#312e81',top:'robe',bottom:'longskirt',skirtC:'#1e1b4b',spots:1,spotC:'#fde68a',shoe:'#312e81',
   pose:'down-hold',prop:'stabilizer',acc:['nightcap','greatcape','halo','aura'],capeC:'#0f0d2e',capeIn:'#312e81',capeTrim:'#fde68a',haloC:'#fde68a',haloC2:'#c4b5fd',auraC:'#818cf8',orbit:{kind:'mote',n:12,c:'#fde68a',c2:'#c4b5fd'},mouth:'flat',brow:'sad'}},
 {id:'pronin_curator',n:'Mikhail A. Pronin, Chief Curator',t:'Imperial Cryptography · Greater Baltic States',r:'SSR',e:'ST',role:'support',
  q:'An ancient Baltic scripture, a cipher, and a very strong cup of tea.',
  sk:{n:'Unbreachable Cipher',cd:3,fx:[{k:'buff',s:'def',a:.2,tr:2,t:'all'},{k:'silence',tr:1,ch:.4,t:'all'}]},
  _sk2:['Self-Lubricating Gaiters',4,[{k:'buff',s:'spd',a:15,tr:2,t:'all'},{k:'cleanse'}]],
  pa:{n:'Scholar\'s Patience',d:'+15% DEF.',k:'defUp',v:.15},cx:['baltic_states'],
  look:{body:'old',skin:'#fbe3d6',hair:'#8b3a1f',hs:'bob',bang:'hime',eye:'#7fb2e6',out:'#3e4a2c',out2:'#d4a017',top:'coat',bottom:'pants',pants:'#3e4a2c',shoe:'#1c1c1c',pose:'down-hold',prop:'book',acc:['starcap','glasses','medals','mantle'],mantleC:'#5b4636',mouth:'smile',brow:'calm'}},
 {id:'kozlov_courier',n:'Lev Kozlov, Dream-Courier',t:'Infiltrator of Subconsciousnesses',r:'SR',e:'ST',role:'striker',
  q:'Hydro-acoustic scalpels. Very delicate. I am inside your dream now, Joseph.',
  sk:{n:'Subconscious Incision',cd:3,fx:[{k:'dmg',m:1.5,t:'one',pierce:.4}]},
  _sk2:['Deliver the Missive',4,[{k:'gauge',a:.2,t:'all'},{k:'dmg',m:.8,t:'rand',h:2}]],
  pa:{n:'Silent Tunnels',d:'+12% crit.',k:'crit',v:.12},cx:['sgr1900'],
  look:{body:'m',skin:'#e8c4a4',hair:'#9ca3af',hs:'short',bang:'messy',eye:'#78716c',out:'#57534e',out2:'#f59e0b',top:'coat',bottom:'pants',pants:'#44403c',shoe:'#1c1917',pose:'hold-down',prop:'sonar',acc:['mcap','goggles'],mouth:'smile',brow:'calm'}},
 {id:'voronova_granary',n:'Nadya Voronova, Granary Director',t:'Supreme Director of the Baltic Granaries',r:'SR',e:'ST',role:'support',
  q:'Heat-insulated soup. Delivered automatically. Despite the frost.',
  sk:{n:'Heat-Insulated Soup Rations',cd:3,fx:[{k:'heal',p:.16,t:'all'}]},
  _sk2:['Automated Supply Lines',4,[{k:'shield',p:.15,t:'all'},{k:'cdr',n:1}]],
  pa:{n:'Full Granaries',d:'All allies regenerate 2% max HP per turn.',k:'teamRegen',v:.02},cx:['baltic_states'],
  look:{body:'f',skin:'#fde7da',hair:'#1f2937',hs:'bun',bang:'full',eye:'#16a34a',out:'#4d5a3a',out2:'#d4a017',top:'coat',bottom:'longskirt',skirtC:'#3a4528',shoe:'#1c1917',pose:'down-hold',prop:'bowl',acc:['ushanka','glasses'],mouth:'smile',brow:'calm'}},
 {id:'stabilizer',n:'The Clockwork Reality Stabilizer',t:'Baltic Amber & Brass · Hums in Perfect Rhythm',r:'SR',e:'AX',role:'support',
  q:'*tick* *tick* *hmmmm* Your room keys will now stay where you put them.',
  sk:{n:'Harmonious Hum',cd:3,fx:[{k:'cleanse'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]},
  _sk2:['Return to Euclidean Geometry',4,[{k:'delay',a:.2,t:'all'},{k:'debuff',s:'atk',a:.15,tr:2,t:'all'}]],
  pa:{n:'Tethered',d:'+15% DEF.',k:'defUp',v:.15},cx:['sgr1900'],
  look:{body:'f',skin:'#fdf2d0',hair:'#d97706',hs:'bob',bang:'straight',eye:'#b45309',out:'#b45309',out2:'#fde68a',out3:'#78350f',top:'uniform',bottom:'skirt',skirtC:'#78350f',legs:'#78350f',legH:600,shoe:'#b45309',pose:'down-hold',prop:'stabilizer',acc:['goggles','halo'],haloC:'#d97706',haloC2:'#fde68a',mouth:'smile',brow:'calm'}},
 {id:'golden_lichen',n:'Golden Trench Lichen',t:'Chrysothrix susquehannensis (Allegedly)',r:'R',e:'ST',role:'support',
  q:'I glow. I neutralize interest. I am, scientifically, a lichen.',
  sk:{n:'Luminous Carpet',cd:3,fx:[{k:'buff',s:'evade',a:.15,tr:2,t:'all'}]},
  pa:{n:'Slow Growth',d:'+10% DEF.',k:'defUp',v:.1},cx:['chrysothrix'],
  look:{body:'kid',skin:'#fefce8',hair:'#facc15',hs:'bob',bang:'full',eye:'#a16207',out:'#ca8a04',out2:'#fde047',out3:'#fef9c3',top:'hoodie',bottom:'shorts',pants:'#a16207',shoe:'#713f12',pose:'wave-hold',acc:['aura'],auraC:'#fde047',mouth:'smile',brow:'calm'}},
 {id:'squirrel_kit',n:'Kit of Squirreltopia',t:'Recipient of Forty Hand-Polished Acorns',r:'R',e:'PS',role:'support',
  q:'An acorn! A polished one! Thank you, mister!',
  sk:{n:'Share the Acorns',cd:3,fx:[{k:'heal',p:.12,t:'all'}]},
  pa:{n:'Bushy Tail',d:'+10 SPD.',k:'spdUp',v:10},cx:['squirrels'],
  look:{body:'kid',skin:'#fde7c8',hair:'#b45309',hs:'twin',bang:'full',eye:'#78350f',out:'#c2410c',out2:'#fef3c7',out3:'#fff7ed',top:'sweater',bottom:'shorts',pants:'#7c2d12',shoe:'#451a03',pose:'wave-hold',prop:'acorn',acc:[],ears:'cat',earC:'#b45309',mouth:'grin',brow:'calm'}},
 {id:'pancake_flipper',n:'Mechanical Pocket-Pancake Flipper',t:'Patented · Usable at a Full Gallop',r:'R',e:'PS',role:'striker',
  q:'*SPROING* Breakfast is served. In a snowdrift.',
  sk:{n:'Spring-Loaded Flip',cd:2,fx:[{k:'dmg',m:.55,t:'rand',h:3}]},
  pa:{n:'Clockwork Spring',d:'+10 SPD.',k:'spdUp',v:10},cx:['baltic_states'],
  look:{body:'kid',skin:'#fdf2d0',hair:'#d97706',hs:'short',bang:'messy',eye:'#92400e',out:'#b45309',out2:'#fde68a',out3:'#fffbeb',top:'chef',bottom:'shorts',pants:'#78350f',shoe:'#451a03',pose:'wave-hold',prop:'spatula',acc:['chef'],mouth:'grin',brow:'calm'}},
 {id:'turnip_soother',n:'Acoustic Turnip-Soother',t:'Keeps Root Vegetables Calm at Harvest',r:'R',e:'PS',role:'support',
  q:'*fweeee* There, there. Nobody is screaming now.',
  sk:{n:'Soothing Whistle',cd:3,fx:[{k:'silence',tr:1,ch:.5,t:'all'}]},
  pa:{n:'Tin Resonance',d:'+12% evade.',k:'evade',v:.12},cx:['baltic_states'],
  look:{body:'kid',skin:'#fae8ff',hair:'#a21caf',hs:'bob',bang:'full',eye:'#86198f',out:'#34d399',out2:'#a21caf',out3:'#f5f3ff',top:'sweater',bottom:'shorts',pants:'#6b21a8',shoe:'#4a044e',pose:'down-hold',prop:'kazoo',acc:[],mouth:'o',brow:'calm'}},
 // ---------------- The Malicious Seven ----------------
 {id:'malakor_rev',n:'Lord Malakor the Revenue-Taker',t:'First of the Malicious Seven',r:'SSR',e:'PS',role:'tank',
  q:'Your land-tithe is short by one copper grosz. I will be taking your breath instead.',
  sk:{n:'Land-Tithe Collection',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'},{k:'steal',t:'one'}]},
  _sk2:['Ledger Bound in Shadow',4,[{k:'dmg',m:1.2,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]],
  pa:{n:'Towering',d:'+20% DEF.',k:'defUp',v:.2},cx:['grosz'],
  look:{body:'m',skin:'#d6c8b0',hair:'#4c1d95',hs:'long',bang:'messy',eye:'#a3e635',out:'#1c0b2e',out2:'#a3e635',top:'robe',bottom:'longskirt',skirtC:'#1c0b2e',shoe:'#0b0b0b',pose:'hip-hold',prop:'book',acc:['horns','greatcape','aura'],
   capeC:'#14051f',capeIn:'#3b0764',capeTrim:'#a3e635',pauldrons:'both',spikes:1,plateC:'#1c0b2e',plateTrim:'#a3e635',gemC:'#a3e635',auraC:'#65a30d',mouth:'smug',brow:'angry'}},
 {id:'vespera_merciless',n:'High Collector Vespera the Merciless',t:'Second of the Malicious Seven',r:'SSR',e:'GM',role:'nuker',
  q:'A retroactive audit of every drop of water this village has drunk since 1400.',
  sk:{n:'Retroactive Water Audit',cd:3,fx:[{k:'dmg',m:1.5,t:'all'},{k:'dot',p:.06,tr:3,t:'all'}]},
  _sk2:['Iron Chains of Collection',4,[{k:'stun',ch:.35,t:'all'},{k:'debuff',s:'spd',a:20,tr:2,t:'all'}]],
  pa:{n:'Merciless',d:'+18% ATK.',k:'atkUp',v:.18},cx:['grosz'],
  look:{body:'f',glam:1,skin:'#dfe7ee',hair:'#111827',hs:'long',bang:'hime',eye:'#43ff8e',out:'#0b1f14',out2:'#9ca3af',top:'robe',bottom:'longskirt',skirtC:'#0b1f14',shoe:'#43ff8e',pose:'cross-cross',acc:['visor','chains','greatcape','aura'],capeC:'#0b1f14',capeIn:'#14532d',capeTrim:'#9ca3af',auraC:'#15803d',mouth:'flat',brow:'angry'}},
 {id:'korath_usurer',n:'Admiral Korath the Usurer',t:'Third of the Malicious Seven',r:'SR',e:'AQ',role:'tank',
  q:'A non-refundable lien against your next harvest. And the one after that.',
  sk:{n:'Land-Dreadnought Lien',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'}]},
  _sk2:['Crush the Commune',4,[{k:'dmg',m:1.2,t:'all'},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]],
  pa:{n:'Usurious',d:'+20% DEF.',k:'defUp',v:.2},cx:['grosz'],
  look:{body:'old',skin:'#cfe8ef',hair:'#0f766e',hs:'long',bang:'side',eye:'#5eead4',out:'#0b0b14',out2:'#d4a017',top:'military',bottom:'pants',pants:'#020617',shoe:'#020617',pose:'hip-hold',prop:'trident',acc:['tricorn','greatcape','mustache'],
   capeC:'#020617',capeIn:'#7f1d1d',capeTrim:'#d4a017',pauldrons:'both',plateC:'#0b0b14',plateTrim:'#d4a017',mouth:'smug',brow:'angry'}},
 {id:'gnasher_forecloser',n:'Commander Gnasher the Forecloser',t:'Fourth of the Malicious Seven',r:'SR',e:'AQ',role:'striker',
  q:'Eviction papers. Served through the battlements.',
  sk:{n:'Iron-Jawed Eviction',cd:3,fx:[{k:'dmg',m:1.6,t:'one'},{k:'unshield'}]},
  _sk2:['Tear Down the Battlements',4,[{k:'dmg',m:.7,t:'rand',h:3},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]],
  pa:{n:'Ravenous',d:'+12% crit.',k:'crit',v:.12},cx:['grosz'],
  look:{body:'m',skin:'#cbd5e1',hair:'#475569',hs:'short',bang:'buzz',eye:'#ef4444',out:'#1e293b',out2:'#ef4444',top:'armor',bottom:'pants',pants:'#0f172a',shoe:'#0f172a',pose:'hip-hip',prop:'hammer',acc:['sharkfin','visor'],pauldrons:'both',spikes:1,plateC:'#334155',plateTrim:'#ef4444',mouth:'fang',brow:'angry'}},
 {id:'silt_auditor',n:'Chief Auditor Silt',t:'Fifth of the Malicious Seven',r:'SR',e:'AQ',role:'support',
  q:'All flour is now subject to a seventy-percent emergency tariff. Payable in liquid silver.',
  sk:{n:'Emergency Flour Tariff',cd:3,fx:[{k:'steal',t:'one'},{k:'debuff',s:'atk',a:.15,tr:2,t:'all'}]},
  _sk2:['Silent Seizure',4,[{k:'silence',tr:2,t:'one'},{k:'shield',p:.15,t:'all'}]],
  pa:{n:'Phantom',d:'+12% evade.',k:'evade',v:.12},cx:['grosz'],
  look:{body:'f',skin:'#d5e3e8',hair:'#5b7f95',hs:'bob',bang:'full',eye:'#5eead4',out:'#0f172a',out2:'#94a3b8',top:'coat',bottom:'longskirt',skirtC:'#1e293b',acc0:1,shoe:'#0f172a',pose:'down-hold',prop:'book',acc:['monocle','aura'],auraC:'#475569',mouth:'flat',brow:'calm'}},
 {id:'thaddeus_binder',n:'Sub-Overlord Thaddeus the Debt-Binder',t:'Sixth of the Malicious Seven',r:'SSR',e:'AX',role:'support',
  q:'Sign here. And here. And here, in shadow. Forever.',
  sk:{n:'Inescapable Contract',cd:3,fx:[{k:'silence',tr:2,ch:.5,t:'all'},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]},
  _sk2:['Perpetual Servitude',4,[{k:'steal',t:'one'},{k:'buff',s:'atk',a:.2,tr:2,t:'all'}]],
  pa:{n:'Ancient Sorcery',d:'+15% DEF.',k:'defUp',v:.15},cx:['grosz'],
  look:{body:'m',skin:'#d9d2e9',hair:'#cbd5e1',hs:'long',bang:'side',eye:'#7f1d1d',out:'#0f0a1e',out2:'#7c3aed',top:'robe',bottom:'longskirt',skirtC:'#0f0a1e',shoe:'#0b0b0b',pose:'down-hold',prop:'book',acc:['monocle','greatcape','halo','aura'],
   capeC:'#0b0b14',capeIn:'#2e1065',capeTrim:'#7c3aed',haloC:'#4c1d95',haloC2:'#0b0b14',auraC:'#4c1d95',orbit:{kind:'mote',n:10,c:'#4c1d95',c2:'#0b0b14'},mouth:'smug',brow:'angry'}},
 {id:'aurelia_seizer',n:'Lady Aurelia, Seizer of Wills',t:'Seventh of the Malicious Seven',r:'SSR',e:'AX',role:'nuker',
  q:'Your ancestral estate? Liquidated, darling. By dark parliamentary decree.',
  sk:{n:'Dark Parliamentary Decree',cd:3,fx:[{k:'dmg',m:1.6,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]},
  _sk2:['Seize the Will',4,[{k:'stun',ch:.35,t:'all'},{k:'steal',t:'one'}]],
  pa:{n:'Cold-Hearted',d:'+18% ATK.',k:'atkUp',v:.18},cx:['grosz'],
  look:{body:'f',superglam:1,glam:1,skin:'#f6e7f2',hair:'#be185d',hs:'long',bang:'hime',eye:'#f9a8d4',out:'#1f1235',out2:'#f472b6',out3:'#be185d',top:'gown',bottom:'longskirt',skirtC:'#1f1235',noSash:1,legs:'#1f1235',shoe:'#f472b6',
   operaGloves:'#0b0b0b',gloveTrim:'#f472b6',beltC:'#f472b6',chokerC:'#0b0b0b',gemC:'#f472b6',pose:'hair-hold',prop:'book',acc:['gemtiara','earrings','choker','glitter','aura'],auraC:'#be185d',mouth:'smug',brow:'calm'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('joseph_dreaming');

Object.assign(CODEX,{
 sgr1900:{n:'Magnetar SGR 1900+14',i:'🌟',f:'SGR 1900+14 is a magnetar: a city-sized neutron star with an extreme magnetic field, about 20,000 light-years away. On August 27, 1998, it released a giant flare so powerful that it briefly ionized Earth\'s night-side upper atmosphere to daytime levels. Nobody lives there, and room keys would be the least of your problems.'},
 chrysothrix:{n:'Chrysothrix susquehannensis',i:'🟡',f:'A real lichen: a powdery, lemon-yellow crust that grows on shaded vertical rock faces. It was described in 2010 by James Lendemer and John Elix from cliffs along the lower Susquehanna River in Pennsylvania, and later turned up more widely in eastern North America. It is not known from Poland and has no effect on interest rates.'},
 ezra_orion:{n:'Ezra Orion, Sculptor',i:'🗿',f:'Ezra Orion (1934–2015) was an Israeli sculptor known for huge earthworks and stone structures in the Negev desert, which he called "launching pads" for the mind. In 1992 he even made "intergalactic sculpture" by beaming lasers into space. He did not design a reality anchor in Vilnius.'},
 water_elephants:{n:'Water for Elephants',i:'🐘',f:'Water for Elephants is a 2006 novel by Sara Gruen, adapted into a 2011 film. It follows a young veterinary student who joins a traveling circus during the Great Depression and falls for its star performer. It is not a cavalry training manual.'},
 first_airship:{n:'The First Airship',i:'🎈',f:'In 1826 there were no airships, only balloons that drifted with the wind. The first powered, steerable airship flight was made by Henri Giffard in France in 1852, using a small steam engine. Hydrogen airships later became famous, and infamous after the Hindenburg disaster of 1937.'},
 baltic_states:{n:'The Baltic States',i:'🧭',f:'Estonia, Latvia and Lithuania are usually called the Baltic states. All three became independent in 1918, were occupied by the Soviet Union in 1940, regained independence in 1991, and joined the EU and NATO in 2004. In 1826 Vilnius was part of the Russian Empire. There has never been a "Greater Baltic States."'},
 grosz:{n:'The Grosz',i:'🪙',f:'The grosz is the subunit of the Polish złoty: 100 groszy make one złoty. The name, like the German "Groschen," comes from the medieval Latin "denarius grossus," a "thick penny" that was worth more than the thin pennies of its day.'}
});
FON.push(
 ['SGR 1900+14 is a magnetar whose 1998 flare disturbed Earth\'s upper atmosphere.',1,'sgr1900'],
 ['Chrysothrix susquehannensis is a real, lemon-yellow lichen.',1,'chrysothrix'],
 ['Golden lichen ointment neutralizes compound interest.',0,'chrysothrix'],
 ['Ezra Orion was an Israeli sculptor who beamed lasers into space as art.',1,'ezra_orion'],
 ['Water for Elephants is set in a traveling circus.',1,'water_elephants'],
 ['Hydrogen war-galleons guarded the skies above Vilnius in 1826.',0,'first_airship'],
 ['The first powered airship flight was in 1852.',1,'first_airship'],
 ['Estonia, Latvia and Lithuania regained independence in 1991.',1,'baltic_states'],
 ['100 groszy make one Polish złoty.',1,'grosz']
);

const JDR='joseph_dreaming',LA='laura_admiral';
const V17_REGIONS=[
 {id:38,map:10,n:'Inside the Strategist\'s Dream',theme:'dream',d:'A messenger has been sent somewhere very strange: the inside of someone\'s head.',cx:['sgr1900','squirrels'],ms:[
  {n:'A Missive Through the Subconscious',en:['teacups','duck'],frag:JDR,first:20,talk:[['kozlov_courier','Lev Kozlov, reporting. Experimental hydro-acoustic scalpels. I am now inside your dream, Joseph.'],[JDR,'Oh, hello, Lev. Mind the teacups. They play kazoo.'],['kozlov_courier','I bring a missive from Vilnius, in this Year of Our Lord 1826.'],['teacups','*eighty-six kazoos, mildly concerned*']],win:[['kozlov_courier','The dream is dense. I will keep walking.']]},
  {n:'Not SGR 1900+14',en:['higgs_josephs','origami_flamingo'],frag:JDR,first:20,talk:[['kozlov_courier','Noble Joseph, you are not on the magnetar coordinates of SGR 1900+14.'],[JDR,'I am. It\'s lovely. The room keys keep floating away.'],['thaddeus','Archive: SGR 1900+14 is a real magnetar. Its 1998 flare reached Earth\'s atmosphere. It is a bad place for a nap.'],['higgs_josephs','We are also very real. All five of us.']],win:[['kozlov_courier','The truth, Joseph: you are asleep in a muddy ditch behind the old college stables. A sleeping draught of unrefined botanicals.'],[JDR,'...That sounds less lovely.']]},
  {n:'The 132-Step Sequence',en:['teacups','fsharp_waffle','pi_bell'],frag:JDR,first:20,talk:[['kozlov_courier','The Chancellor has completed the 132-step sequence from your manifestos. Every step. To the letter.'],['volkov_chancellor','Step 61: yodel backward to a confused badger over the Iberian citrus baseline of 1454.'],['volkov_chancellor','Step 97: wash Lisbon lemons in the tears of an accordion player on a unicycle.'],['volkov_chancellor','Step 132: dispatch Lev. Done. Elegantly, I might add.']],win:[['pi_bell','*ding* (she really did all of them)']]},
  {n:'The Vigil',en:['duck','duck','gravy_universe'],frag:JDR,first:20,talk:[['lysandra','He is so cold. I have been bathing his brow for hours.'],['kozlov_courier','The waking world needs his strategic mind back, Oracle.'],['lysandra','Joseph. Wake up. Please.'],[JDR,'...Five more minutes.']],win:[['lysandra','His hand twitched. That counts.']]},
  {n:'The Clockwork Reality Stabilizer',en:['stabilizer','origami_flamingo','telepath'],frag:JDR,first:20,talk:[['kozlov_courier','A gift from the Chancellor: a Reality Stabilizer. Baltic amber. Brass gears.'],['stabilizer','*tick* *tick* *hmmmm* Counteracting localized mass distortions. Your room keys will stay put.'],[JDR,'It hums like the heart of the world.'],['telepath','It is jamming my pipelines.']],win:[['stabilizer','*hmmmm* Euclidean geometry restored in a three-meter radius.']]},
  {n:'Forty Acorns for Squirreltopia',en:['squirrel','squirrel_kit','squirrel_kit'],frag:'squirrel_kit',first:10,talk:[['kozlov_courier','Also enclosed: forty pristine, hand-polished oak acorns, for the children of Squirreltopia.'],['squirrel_kit','Acorns! Polished ones!'],['squirrel','I am a high-selenium squirrel. I was not offered acorns.'],['kozlov_courier','You are a cybernetic war asset.']],win:[['squirrel_kit','Thank you, mister! We\'ll bury most of them and forget where. That\'s how oak trees happen!']]},
  {n:'BOSS: The Dream Defends Itself',en:['higgs_josephs','!joseph_dreaming','teacups'],frag:JDR,first:50,talk:[[JDR,'Why would I leave? There are velvet top hats here. And five of me.'],['kozlov_courier','Because the Greater Baltic States are at war, and they need their strategist.'],[JDR,'The dream disagrees.']],win:[[JDR,'...The stabilizer is humming. The teacups have stopped. Is it... Tuesday?'],['kozlov_courier','He is surfacing!'],[JDR,'Five more minutes.'],['kozlov_courier','...He is not surfacing.']]}
 ]},
 {id:39,map:10,n:'The Greater Baltic States',theme:'aerostat',d:'An ink-stained war room in Vilnius. The year, for some reason, is 1826. Everyone has a new job.',cx:['baltic_states','first_airship','water_elephants','ezra_orion','chrysothrix'],ms:[
  {n:'The Ink-Stained War Room',en:['counter_miner','suture_weaver'],frag:'kozlov_courier',first:10,talk:[['andrew_cmd','I write from the war room of Vilnius, in the Year of Our Lord 1826, on behalf of Supreme Chancellor Vanechka Volkov of the Greater Baltic States.'],['andrew_cmd','A leader whose brilliant mind and captivating presence command my absolute loyalty.'],['volkov_chancellor','Flattery, Commander. Continue.'],['andrew_cmd','A formal declaration of total war has been issued against Dark Lord Sebastian Javier Lecha, Overlord of Shadows and Malice.'],['thaddeus','Archive: in 1826, Vilnius was part of the Russian Empire. There has never been a "Greater Baltic States."']],win:[['volkov_chancellor','There is now.']]},
  {n:'Chief Curator of Imperial Cryptography',en:['modifier','capital','linguist'],frag:'pronin_curator',first:10,talk:[['pronin_curator','I have set down my tactical maps. I now translate ancient Baltic scriptures into ciphers no one can breach.'],['modifier','Grammatically, we object.'],['pronin_curator','Then you will object in cipher.']],win:[['pronin_curator','A cup of tea, and the cipher holds. Splendid.']]},
  {n:'The Baltic Granaries',en:['field_cook','oat_trader','counter_miner'],frag:'voronova_granary',first:10,talk:[['voronova_granary','Supreme Director of the Baltic Granaries. Automated supply lines. Heat-insulated soup rations, delivered to every trench.'],['field_cook','My soup has never been insulated before.'],['oat_trader','Oat futures are up. Soup futures are up more.']],win:[['voronova_granary','Nobody on the front goes hungry. Not even in this frost.']]},
  {n:'Patented Products of the Baltic Markets',en:['pancake_flipper','turnip_soother','mayo_jar'],frag:'pancake_flipper',first:10,talk:[['andrew_cmd','For the soldiers: steam-powered mustache wax, guaranteed symmetrical under artillery.'],['borodin','For the officers: my Magnetic Pocket-Sized Butter-Churner. Sheep milk to salted spread in four seconds.'],['pancake_flipper','*SPROING* And me! Pancakes at a full gallop!'],['pronin_curator','And the self-lubricating gaiters. They emit peppermint steam that repels debt-collectors and wild boar alike.']],win:[['solovey','Don\'t forget my pressurized velvet nightcaps. No dreams of financial audits.']]},
  {n:'A Screening at the Opera House',en:['teacups','podcaster','turnip_soother'],frag:'turnip_soother',first:10,talk:[['volkov_chancellor','To raise morale: a grand screening of Water for Elephants at the Vilnius opera house.'],['podcaster','The troops are drawing tactical parallels between pachyderm training and heavy cavalry charges.'],['thaddeus','Archive: it is a 2011 film of a novel about a Depression-era traveling circus. Not a cavalry manual.'],['andrew_cmd','I may have watched the Chancellor more than the screen.'],['volkov_chancellor','Eyes on the elephants, Commander.']],win:[['turnip_soother','*fweeee* The turnips in the back row were moved to tears.']]},
  {n:'Golden Lichen and the Granite Anchor',en:['girder','girder','counter_miner'],frag:'golden_lichen',first:10,talk:[['volkov_chancellor','On the central plaza: a towering granite sculpture with pure-axion iron rods. It anchors our reality grid. No sideways marmalade.'],['thaddeus','Archive: the email credits sculptor Ezra Orion. He was real, and made giant desert earthworks in Israel, but nothing in Vilnius.'],['golden_lichen','And me! Golden lichen from the trench walls. Distill me into ointment and their interest beams fizzle out.'],['thaddeus','Archive: the lichen is real too. It lives on cliffs in Pennsylvania. It has no opinion on interest.']],win:[['golden_lichen','Pouches of me for every scout. They will slip right past the audit-probes.']]},
  {n:'BOSS: The Grand Admiral',en:['lithuaniator','!laura_admiral','suture_weaver'],frag:LA,first:20,talk:[[LA,'Grand Admiral of the Imperial Aerostat Fleet. My hydrogen war-galleons float above the clouds and guard the northern skies.'],['thaddeus','Archive: the first powered airship flew in 1852. In 1826 you are, respectfully, very early.'],[LA,'Then we are very early. Battle stations.']],win:[[LA,'Good. You can keep up. The fleet sails south at dawn.'],['volkov_chancellor','Toward Kraszowice.']]}
 ]},
 {id:40,map:10,n:'The Siege of Kraszowice',theme:'kraszowice',d:'A fortress of spiked iron and blackened granite. Seven figures wait on its walls.',cx:['grosz','chrysothrix'],ms:[
  {n:'Lord Malakor the Revenue-Taker',en:['foreclosure_legion','malakor_rev'],frag:'malakor_rev',first:10,talk:[['malakor_rev','First of the Malicious Seven. Your land-tithe is short by a single copper grosz.'],['andrew_cmd','By ONE?'],['malakor_rev','Then I will take the breath from your lungs instead. It is in the ledger.'],['thaddeus','Archive: 100 groszy make a złoty. One grosz is not worth a breath.']],win:[['malakor_rev','The ledger... has been overpaid.']]},
  {n:'High Collector Vespera the Merciless',en:['vespera_merciless','interest_mortar'],frag:'vespera_merciless',first:10,talk:[['vespera_merciless','Second of the Seven. A retroactive audit of this village\'s municipal water usage. Since the year 1400.'],['vespera','...That is a version of me I do not care for.'],['vespera_merciless','Chains do not care what you care for.']],win:[['vespera_merciless','The audit... is inconclusive.']]},
  {n:'Admiral Korath the Usurer',en:['korath_usurer','foreclosure_legion'],frag:'korath_usurer',first:10,talk:[['korath_usurer','Third of the Seven. My land-dreadnoughts crush communes and issue non-refundable liens on harvests not yet grown.'],[LA,'My galleons are directly above your dreadnoughts, Admiral.'],['korath_usurer','...Ah.']],win:[['korath_usurer','Lien... withdrawn.']]},
  {n:'Commander Gnasher the Forecloser',en:['gnasher_forecloser','foreclosure_legion','interest_mortar'],frag:'gnasher_forecloser',first:10,talk:[['gnasher_forecloser','Fourth of the Seven. I tear through battlements to serve eviction papers.'],['counter_miner','Not through these. I dug them.']],win:[['gnasher_forecloser','*chomp* ...Papers soggy. Eviction void.']]},
  {n:'Chief Auditor Silt',en:['silt_auditor','interest_mortar','foreclosure_legion'],frag:'silt_auditor',first:10,talk:[['silt_auditor','Fifth of the Seven. All flour is subject to a seventy-percent emergency tariff, payable only in liquid silver.'],['voronova_granary','You will not touch my granaries.'],['golden_lichen','And you cannot see our scouts. They\'re covered in me.']],win:[['silt_auditor','The bakeries... are out of my jurisdiction.']]},
  {n:'Sub-Overlord Thaddeus the Debt-Binder',en:['thaddeus_binder','silt_auditor'],frag:'thaddeus_binder',first:10,talk:[['thaddeus_binder','Sixth of the Seven. I weave contracts from raw shadow. Sign, and serve Kraszowice forever.'],['thaddeus','I am the Archive. And I do not recognize that signature.'],['thaddeus_binder','Brother. You always were the honest one.']],win:[['thaddeus_binder','The contract... has a typo. It is void.'],['nova_sterling','You\'re welcome.']]},
  {n:'FINAL BOSS: The Gates of Kraszowice',en:['aurelia_seizer','!dark_lecha','thaddeus_binder'],frag:'aurelia_seizer',first:15,talk:[['aurelia_seizer','Seventh of the Seven. Your ancestral estates have been liquidated, darling. By dark parliamentary decree.'],['dark_lecha','Welcome to Kraszowice, Andrew. The interest has been compounding since you left Vilnius.'],['volkov_chancellor','Then let us settle the account.'],[LA,'Fleet, open fire.']],win:[['dark_lecha','The gates... are holding. For now. The Seven will regroup.'],['andrew_cmd','We await your awakening, Joseph. With bated breath and sharpened blades.'],['lysandra','His eyes are moving. He hears you.'],['andrew_cmd','Rise, Joseph Baca!'],[JDR,'...'],[JDR,'...Is it Tuesday?']]}
 ]}
];
BANNER_ZONES.baltic_ltd=[38,39,40];
BANNERS.unshift({id:'baltic_ltd',n:'The Greater Baltic States',sub:'LIMITED: Grand Admiral Laura UR rate-up!',feat:['laura_admiral'],featSSR:['pronin_curator','aurelia_seizer'],bg:'linear-gradient(135deg,#1e3a5f,#d4a017 50%,#7f1d1d)',hero:'laura_admiral',ends:'Ends when Joseph wakes up'});
