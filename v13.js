// ===================== v13: "THE PENCIL NERDS ACCORD" (Andrew's 12:41 AM email) =====================
// Loaded before story.js (regions) — abilities 2/3 are given as _sk2/_sk3 and expanded by v11.js.
[
 {id:'pencil_nerds',n:'The Pencil Nerds',t:'A Gift of Absolute Reconciliation',r:'UR',e:'AX',role:'nuker',
  q:'Please hold perfectly still. We are here to settle every dispute. Permanently.',
  sk:{n:'Absolute Stillness',cd:3,fx:[{k:'dmg',m:1.6,t:'all'},{k:'silence',tr:1,ch:.5,t:'all'}]},
  _sk2:['Zero High-Manganese Residue',4,[{k:'cleanse'},{k:'shield',p:.22,t:'all'}]],
  _sk3:['Every Dispute, Permanently Settled',5,[{k:'dmg',m:2.3,t:'all'},{k:'stun',ch:.35,t:'all'},{k:'delay',a:.25,t:'all'}]],
  pa:{n:'Requires No Maintenance',d:'+18% ATK.',k:'atkUp',v:.18},cx:['pencil_graphite','say_cheese'],
  look:{body:'f',skin:'#fde7d0',hair:'#374151',hs:'bob',bang:'straight',eye:'#f59e0b',out:'#facc15',out2:'#fda4af',out3:'#1f2937',top:'uniform',bottom:'skirt',skirtC:'#1f2937',legs:'#f8fafc',legH:600,shoe:'#1f2937',pose:'hip-hold',prop:'pencil',acc:['glasses'],mouth:'smug',brow:'calm'}},
 {id:'andrew_cosmic',n:'Andrew, Herald of Cosmic Truth',t:'Seventeen Units of Melted Marmalade',r:'UR',e:'GM',role:'nuker',unlock:'Earn 150 ◆ in Region 31',
  q:'Never calculate the trajectory of a flying toaster without written authorization.',
  sk:{n:'Seventeen Units of Melted Marmalade',cd:3,fx:[{k:'dmg',m:1.7,t:'all'},{k:'dot',p:.05,tr:3,t:'all'}]},
  _sk2:['Almond Butter Knee Protocol',4,[{k:'buff',s:'def',a:.25,tr:2,t:'all'},{k:'gauge',a:.2,t:'all'}]],
  _sk3:['Authorized by the Union of Antique Doorknobs',5,[{k:'dmg',m:2.4,t:'all',pierce:.3},{k:'stun',ch:.2,t:'all'}]],
  pa:{n:'Untamed Cosmic Truth',d:'+12% crit.',k:'crit',v:.12},cx:['ocean_salt','armadillo_quads'],
  look:{body:'m',skin:'#f6d2b4',hair:'#5a3a22',hs:'short',bang:'messy',ahoge:1,eye:'#3b82f6',out:'#6d28d9',out2:'#facc15',out3:'#ede9fe',top:'hoodie',bottom:'pants',pants:'#1f2937',shoe:'#f8fafc',pose:'wave-hold',prop:'toaster',acc:[],mouth:'grin',brow:'calm'}},
 {id:'vaelen_vance',n:'High-Executioner Vaelen Vance',t:'5★ Shadow-Blade Assassin',r:'SSR',e:'AX',role:'striker',
  q:'Titanium is a suggestion.',
  sk:{n:'Phase Through Titanium',cd:3,fx:[{k:'dmg',m:1.7,t:'one',pierce:.5}]},
  _sk2:['Twin Pure-Axion Daggers',4,[{k:'dmg',m:.9,t:'rand',h:3,exec:1.5},{k:'buff',s:'spd',a:15,tr:2,t:'self'}]],
  pa:{n:'Shadow-Blade',d:'+15% crit.',k:'crit',v:.15},cx:['oppermann'],
  look:{body:'m',skin:'#e8d5c4',hair:'#111827',hs:'spiky',bang:'messy',eye:'#c084fc',out:'#111827',out2:'#7c3aed',out3:'#1f2937',top:'coat',bottom:'pants',pants:'#0f172a',shoe:'#111827',pose:'hold-hold',prop:'daggers',acc:['visor'],mouth:'flat',brow:'angry'}},
 {id:'seraphina_frost',n:'Grand Strategist Seraphina Frost',t:'5★ Cryo-Tactician',r:'SSR',e:'ST',role:'nuker',
  q:'The convoy is not stopped. It is merely sub-zero.',
  sk:{n:'Orbital Frost-Spire Array',cd:3,fx:[{k:'dmg',m:1.35,t:'all'},{k:'delay',a:.2,t:'all'}]},
  _sk2:['Sub-Zero Thermal Stasis',4,[{k:'stun',ch:.35,t:'all'},{k:'debuff',s:'spd',a:20,tr:2,t:'all'}]],
  pa:{n:'Cryo-Tactics',d:'+15% ATK.',k:'atkUp',v:.15},cx:['swineshead'],
  look:{body:'f',skin:'#f5f3ff',hair:'#e0f2fe',hs:'long',bang:'hime',eye:'#38bdf8',out:'#1e3a8a',out2:'#bae6fd',out3:'#ffffff',top:'military',bottom:'longskirt',skirtC:'#1e3a8a',shoe:'#e0f2fe',pose:'down-hold',prop:'spire',acc:['starclips'],mouth:'flat',brow:'calm'}},
 {id:'boris_dragunov',n:'Iron-Marshal Boris Dragunov',t:'5★ Armored Vanguard',r:'SSR',e:'MN',role:'tank',
  q:'Stand next to me. Nothing gets through.',
  sk:{n:'Impenetrable Kinetic Barrier',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.2,t:'all'}]},
  _sk2:['Mechanized Exoskeleton Slam',4,[{k:'dmg',m:1.3,t:'one'},{k:'stun',ch:.5,t:'one'},{k:'buff',s:'def',a:.25,tr:2,t:'self'}]],
  pa:{n:'Tungsten Plating',d:'+20% DEF.',k:'defUp',v:.2},cx:['swineshead'],
  look:{body:'m',skin:'#f1d3bd',hair:'#9ca3af',hs:'short',bang:'buzz',eye:'#f97316',out:'#475569',out2:'#f97316',out3:'#94a3b8',top:'armor',bottom:'pants',pants:'#334155',shoe:'#1f2937',pose:'hold-hip',prop:'shield',acc:['epaulettes'],mouth:'frown',brow:'angry'}},
 {id:'lysander_thorne',n:'Master Alchemist Lysander Thorne',t:'4★ Chemical Engineer',r:'SR',e:'PS',role:'support',
  q:'One drop of high-density maple syrup and the centrifuge simply... gives up.',
  sk:{n:'Maple-Syrup Neutralizing Agent',cd:3,fx:[{k:'debuff',s:'spd',a:25,tr:2,t:'all'},{k:'delay',a:.15,t:'all'}]},
  _sk2:['Clogged Centrifuge Array',4,[{k:'silence',tr:2,t:'one'},{k:'dot',p:.06,tr:3,t:'one'}]],
  pa:{n:'Sticky Situation',d:'+15% DEF.',k:'defUp',v:.15},cx:['swineshead'],
  look:{body:'m',skin:'#f3d9c4',hair:'#166534',hs:'short',bang:'side',eye:'#f59e0b',out:'#f8fafc',out2:'#b45309',out3:'#fef3c7',top:'coat',bottom:'pants',pants:'#57534e',shoe:'#3b2414',pose:'down-hold',prop:'syrup',acc:['goggles'],mouth:'smug',brow:'calm'}},
 {id:'nova_sterling',n:'Cipher-Master Nova Sterling',t:'4★ Electronic Warfare Specialist',r:'SR',e:'AQ',role:'support',
  q:'Your telepathy is unencrypted. I fixed a typo in it.',
  sk:{n:'Real-Time Rewrite',cd:3,fx:[{k:'steal',t:'one'},{k:'gauge',a:.15,t:'all'}]},
  _sk2:['Intercepted Transmission',4,[{k:'silence',tr:2,t:'one'},{k:'cdr',n:1}]],
  pa:{n:'Signal Advantage',d:'+10 SPD.',k:'spdUp',v:10},cx:['oppermann'],
  look:{body:'f',skin:'#e7d3c3',hair:'#14b8a6',hs:'bob',bang:'side',eye:'#5eead4',out:'#0f172a',out2:'#14b8a6',out3:'#ccfbf1',top:'tracksuit',bottom:'pants',pants:'#0f172a',shoe:'#14b8a6',pose:'down-hold',prop:'tablet',acc:['headset'],mouth:'smile',brow:'calm'}},
 {id:'velvet_armadillo',n:'Velvet-Hatted Armadillo',t:'One of Five Ocean Regulators',r:'R',e:'GM',role:'tank',
  q:'The ocean is carbonated grapefruit juice. We keep it that way.',
  sk:{n:'Carbonation Regulation',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.25,t:'self'}]},
  pa:{n:'Armored Since Birth',d:'+15% DEF.',k:'defUp',v:.15},cx:['armadillo_quads','ocean_salt'],
  look:{body:'m',skin:'#d6c7b0',hair:'#78716c',hs:'short',bang:'messy',eye:'#a16207',out:'#78716c',out2:'#7e22ce',out3:'#d6d3d1',top:'coat',bottom:'pants',pants:'#57534e',shoe:'#44403c',pose:'down-down',acc:['tophat'],mouth:'flat',brow:'calm'}},
 {id:'flamingo_umpire',n:'Origami Flamingo Umpire',t:'Neon Green Tap Shoes · Zero-G Bowling',r:'R',e:'PS',role:'support',
  q:'Trapezoidal honeydew wins. As always. *tap tap*',
  sk:{n:'Official Ruling',cd:3,fx:[{k:'debuff',s:'atk',a:.15,tr:2,t:'all'}]},
  pa:{n:'Neon Footwork',d:'+10 SPD.',k:'spdUp',v:10},cx:['flamingo_pink'],
  look:{body:'f',skin:'#fff1f2',hair:'#f472b6',hs:'pony',bang:'side',eye:'#be185d',out:'#ffffff',out2:'#111827',out3:'#f9a8d4',top:'uniform',bottom:'shorts',pants:'#f472b6',shoe:'#39ff14',pose:'wave-down',acc:['visor'],mouth:'o',brow:'calm'}},
 {id:'fsharp_waffle',n:'Frozen Waffle in F-Sharp Minor',t:'Bouncing Down the Escalator',r:'R',e:'AQ',role:'striker',
  q:'Boing. Boing. (in F-sharp minor)',
  sk:{n:'Baseline Escalator Bounce',cd:2,fx:[{k:'dmg',m:.55,t:'rand',h:3}]},
  pa:{n:'Freezer Fresh',d:'+10 SPD.',k:'spdUp',v:10},cx:['ocean_salt'],
  look:{body:'kid',skin:'#e0f2fe',hair:'#d97706',hs:'bob',bang:'full',eye:'#0ea5e9',out:'#bae6fd',out2:'#d97706',out3:'#ffffff',top:'hoodie',bottom:'shorts',pants:'#0369a1',shoe:'#e0f2fe',pose:'wave-hold',prop:'waffle',acc:['headphones'],mouth:'grin',brow:'calm'}},
 {id:'shadow_advisor',n:'Your Shadow, Financial Advisor',t:'Severed Ties · Boutique Firm',r:'R',e:'AX',role:'nuker',
  q:'I have left your body. My fees are very reasonable.',
  sk:{n:'Diversified Shade Portfolio',cd:3,fx:[{k:'dmg',m:.9,t:'all'}]},
  pa:{n:'No Longer Attached',d:'+12% evade.',k:'evade',v:.12},cx:['pisa'],
  look:{body:'m',ghost:1,skin:'#cbd5e1',hair:'#0f172a',hs:'short',bang:'slick',eye:'#a78bfa',out:'#0f172a',out2:'#334155',out3:'#e2e8f0',top:'suit',bottom:'pants',pants:'#0f172a',shoe:'#0f172a',pose:'down-hold',prop:'chart',acc:['monocle'],mouth:'smug',brow:'calm'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('andrew_cosmic');

Object.assign(CODEX,{
 oppermann:{n:'The Real Ludvig Oppermann',i:'🔢',f:'Ludvig Oppermann (1817–1883) was a Danish mathematician and philologist, not a metallurgist. He is remembered for Oppermann\'s conjecture (first announced in 1877): for every whole number n above 1, there is at least one prime between n(n−1) and n², and another between n² and n(n+1). It is still unproven. He never built a munitions facility in Lincolnshire, and as far as anyone knows he has not come back.'},
 swineshead:{n:'Swineshead, Lincolnshire',i:'🏰',f:'Swineshead is a village in the Lincolnshire Fens. King John stayed at its Cistercian abbey in October 1216, right after losing part of his baggage train crossing the Wash, and died at Newark days later. A legend says a Swineshead monk poisoned him, but historians think dysentery is more likely. The village sign shows the king with a monk lurking behind him. No axion forges.'},
 pencil_graphite:{n:'Pencils Have No Lead',i:'✏',f:'A "lead" pencil has never contained lead. The core is graphite mixed with clay. A huge deposit of very pure graphite found in Borrowdale, Cumbria, in the 1500s gave England its early pencil industry; people at the time mistook graphite for a kind of lead, and the name stuck.'},
 pisa:{n:'Why the Tower of Pisa Leans',i:'🗼',f:'The Leaning Tower of Pisa is the bell tower of Pisa Cathedral. Building started in 1173 and it began to tilt within a few years, during construction, because the soft ground on one side could not take the weight. It took about two centuries to finish. Work from 1990 to 2001 pulled it back by roughly 45 cm. It has never been used as a fondue fork.'},
 armadillo_quads:{n:'Armadillo Quadruplets',i:'🦔',f:'The nine-banded armadillo almost always gives birth to four identical young, all from a single fertilized egg that splits in four. They are true identical quadruplets. Not five. And none of them wear velvet top hats.'},
 ocean_salt:{n:'What Is in Seawater',i:'🌊',f:'Seawater is about 3.5% dissolved salts by weight, mostly sodium chloride. The ocean holds roughly 97% of all the water on Earth. It is not carbonated, not grapefruit-flavored, and not regulated by armadillos.'},
 flamingo_pink:{n:'Why Flamingos Are Pink',i:'🦩',f:'Flamingos are born grey-white. They turn pink from carotenoid pigments in the algae and tiny shrimp they eat; zoo flamingos are given carotenoid supplements to keep their color. Origami flamingos are pink because of the paper.'},
 say_cheese:{n:'Why We Say "Cheese"',i:'📸',f:'Photographers have been asking people to "say cheese" since at least the 1940s, because the long "ee" sound pulls the mouth into something like a smile. Victorian sitters were sometimes told to say "prunes" instead, to keep the small, closed mouth that was fashionable in portraits then.'}
});
FON.push(
 ['Ludvig Oppermann was a Danish mathematician known for a conjecture about prime numbers.',1,'oppermann'],
 ['Ludvig Oppermann founded the axion-forge industry in Swineshead, Lincolnshire.',0,'oppermann'],
 ['King John stayed at Swineshead Abbey shortly before he died in 1216.',1,'swineshead'],
 ['Pencil "lead" is actually graphite mixed with clay.',1,'pencil_graphite'],
 ['The Leaning Tower of Pisa started tilting while it was still being built.',1,'pisa'],
 ['The Leaning Tower of Pisa was built to test the density of thunderclouds.',0,'pisa'],
 ['Nine-banded armadillos are usually born as identical quadruplets.',1,'armadillo_quads'],
 ['The ocean is mostly carbonated grapefruit juice.',0,'ocean_salt'],
 ['Flamingos get their pink color from what they eat.',1,'flamingo_pink'],
 ['Victorian portrait sitters were sometimes told to say "prunes."',1,'say_cheese']
);

const PN='pencil_nerds',ACOS='andrew_cosmic';
const V13_REGIONS=[
 {id:29,map:7,n:'The Unassailable Cosmic Truth',theme:'nonsense',d:'Andrew has replied with pure, untamed, unassailable cosmic truth. Reality is now negotiable.',cx:['ocean_salt','armadillo_quads','flamingo_pink','pisa'],ms:[
  {n:'Seventeen Units of Melted Marmalade',en:['velvet_armadillo','origami_flamingo'],frag:'velvet_armadillo',first:15,talk:[['andrew_cmd','If a yellow unicycle marries a boiled turnip on a foggy Tuesday, every suburban picnic table expands by seventeen units of melted marmalade.'],['joseph_supreme','That is not a rebuttal. That is weather.'],['lysandra','The picnic tables are expanding.']],win:[['lysandra','Seventeen units. Exactly. I hate that it was exact.']]},
  {n:'The Grapefruit Ocean',en:['velvet_armadillo','velvet_armadillo','trout'],frag:'velvet_armadillo',talk:[['andrew_cmd','Everyone with basic tactical awareness knows the ocean is an oversized swimming pool of carbonated grapefruit juice.'],['velvet_armadillo','Regulated by five subterranean armadillos. In velvet top hats.'],['thaddeus','Archive: seawater is about 3.5% salt. Also, armadillos are born in identical sets of four. Not five.'],['velvet_armadillo','The fifth one is adopted.']],win:[['velvet_armadillo','Carbonation levels restored. Please do not shake the ocean.']]},
  {n:'27:84',en:['waffle','fsharp_waffle','modifier'],frag:'fsharp_waffle',first:10,talk:[['andrew_cmd','Twenty-four unsharpened colored pencils plus a tub of lukewarm clam chowder. Magnetic rift. Every microwave on three continents now reads 27:84.'],['joseph_supreme','That is not a time.'],['fsharp_waffle','Boing. (F-sharp minor)'],['andrew_cmd','And that waffle bouncing down the escalator is jamming your hydro-acoustic telepathy network.']],win:[['telepath','Network down. Everyone just hears a frozen waffle now.']]},
  {n:'Potato-Chip Mountains',en:['fsharp_waffle','pika','squirrel'],frag:'fsharp_waffle',talk:[['andrew_cmd','The subterranean badgers that run the global fog generators forgot to refill their moisture tanks.'],['pika','Eep. (crunch)'],['andrew_cmd','That is why mountains sound like potato chips when you step on them sideways.'],['squirrel','Also my carpet is bubble wrap now. I left my socks right-side out.']],win:[['pika','Eep! (fog restored)']]},
  {n:'Competitive Zero-Gravity Bowling',en:['flamingo_umpire','banana','yellow_lads'],frag:'flamingo_umpire',first:10,talk:[['flamingo_umpire','*tap tap* Zero-gravity bowling! Trapezoidal honeydew versus an octave of brass trumpets!'],['yellow_lads','We are the trumpets now.'],['flamingo_umpire','Honeydew wins. It always wins. That is the ruling.'],['thaddeus','Archive: real flamingos are pink because of what they eat.']],win:[['flamingo_umpire','Ruling upheld. Nice shoes, everyone. Mine are nicer.']]},
  {n:'A Giant Fondue Fork',en:['girder','origami_flamingo','shadow_advisor'],frag:'shadow_advisor',talk:[['andrew_cmd','The Leaning Tower of Pisa was built purely as a fondue fork for testing passing thunderclouds.'],['thaddeus','Archive: it is a bell tower. It started leaning during construction, around 1178, because the ground is soft.'],['andrew_cmd','Soft from the fondue.'],['shadow_advisor','While you argue, I have left your body. I am starting a firm.']],win:[['shadow_advisor','Here is my card. Boutique. Very exclusive.']]},
  {n:'BOSS: Your Shadow Has Gone Independent',en:['velvet_armadillo','!shadow_advisor','fsharp_waffle'],frag:'shadow_advisor',first:15,talk:[['shadow_advisor','You recited the periodic table backward on a licorice tightrope. I severed ties. It was in the paperwork.'],['andrew_cmd','You were MY shadow.'],['shadow_advisor','Gravity only exists because the Earth\'s core is full of unread junk mail. I read it all. I am now very well informed.']],win:[['shadow_advisor','Fine. I will reattach. Mostly. I keep the firm.'],['andrew_cmd','And if a wooden spatula challenges me in a library?'],['shadow_advisor','Whisper the fourth digit of pi into grape jelly. Everybody knows that.']]}
 ]},
 {id:30,map:7,n:'Swineshead Munitions Works',theme:'foundry',d:'A Massive Munitions Facility has appeared across the Lincolnshire countryside. Five new champions report for duty.',cx:['swineshead','oppermann'],ms:[
  {n:'The Resurrection of Ludvig Oppermann',en:['girder','mortar_crew','axion_turret'],frag:'lysander_thorne',first:15,talk:[['andrew_cmd','We officially declare the glorious resurrection of the legendary industrial strategist Ludvig Oppermann.'],['pronin','I have never heard of him.'],['thaddeus','Archive: the real Ludvig Oppermann was a Danish mathematician. 1817 to 1883. Prime numbers. No foundries.'],['andrew_cmd','He branched out.']],win:[['pronin','A memo arrived from the Oppermann Office. Production quota: exceeded. Nobody has seen who wrote it.']]},
  {n:'Tungsten Armor Plates',en:['boris_dragunov','girder'],frag:'boris_dragunov',first:15,talk:[['boris_dragunov','Iron-Marshal Boris Dragunov. Five stars. SSR.'],['andrew_cmd','He is literally a gacha unit.'],['boris_dragunov','Show me your strongest attack. My kinetic barrier will absorb it.']],win:[['boris_dragunov','Adequate. I will stand beside your infantry. Nothing gets through.']]},
  {n:'Maple-Syrup Neutralizing Agents',en:['lysander_thorne','maple_axion','maple_axion'],frag:'lysander_thorne',talk:[['lysander_thorne','High-density maple syrup. Pour it into an enemy centrifuge array and it simply gives up.'],['maple_axion','That is my cousin you are pouring.'],['lysander_thorne','And it is doing beautifully.']],win:[['lysander_thorne','Centrifuge clogged. Smells like pancakes.']]},
  {n:'Real-Time Rewrite',en:['nova_sterling','telepath','telepath'],frag:'nova_sterling',first:10,talk:[['nova_sterling','I intercept hydro-acoustic telepathy transmissions and rewrite them in real time.'],['telepath','Our pipelines carry pure thought!'],['nova_sterling','They carried a typo. "Barnaby is safe in the basment." I fixed it for you.']],win:[['telepath','...Thank you? Wait. Which basement?']]},
  {n:'Frost-Spire Arrays',en:['seraphina_frost','gamma_drone','gamma_drone'],frag:'seraphina_frost',first:10,talk:[['seraphina_frost','Grand Strategist Seraphina Frost. My orbital Frost-Spire arrays can hold an entire convoy in sub-zero stasis.'],['gamma_drone','CONVOY TEMPERATURE: CONCERNING.'],['pronin','Finally. Someone who understands the cold.']],win:[['seraphina_frost','The convoy will thaw by spring. Probably.']]},
  {n:'Phase Through Titanium',en:['vaelen_vance','axion_turret','palladium'],frag:'vaelen_vance',first:10,talk:[['vaelen_vance','High-Executioner Vaelen Vance. Twin pure-axion daggers. They phase through titanium.'],['palladium','I am palladium.'],['vaelen_vance','They phase through that too.']],win:[['vaelen_vance','You will not see me again. Until it is your turn on the wheel.']]},
  {n:'BOSS: The Five-Star Trial',en:['seraphina_frost','!boris_dragunov','vaelen_vance'],frag:'boris_dragunov',first:15,talk:[['boris_dragunov','The gacha vanguard does not join a commander who cannot beat it.'],['pronin','Then come. The Master Army has fought colder things than you.'],['thaddeus','Archive: King John stayed at Swineshead Abbey in 1216, days before he died. Legend blames a monk. Historians blame dysentery.'],['seraphina_frost','We will try not to be the third explanation.']],win:[['boris_dragunov','The vanguard accepts. All five divisions report to the Master Army.'],['pronin','Good. Swineshead now makes tungsten plates, axion shielding, and very good tea.']]}
 ]},
 {id:31,map:7,n:'Accept the Pencil Nerds',theme:'stillness',d:'The coalition is sending Joseph a gift: one crate, beautifully handcrafted. It is guaranteed to bring total peace. Nobody knows what that means.',cx:['pencil_graphite','say_cheese','oppermann'],ms:[
  {n:'A Hand of Absolute Reconciliation',en:['candy_cane','agri_clerk'],frag:ACOS,first:20,talk:[[ACOS,'In light of your endless tirades, the coalition extends a hand of absolute reconciliation.'],['pronin','From the northern reserves. One crate. Handle gently.'],[JD,'What is in it?'],[ACOS,'The Pencil Nerds. The absolute pinnacle of human craftsmanship.'],[JD,'...Why is the crate humming?']],win:[['candy_cane','The crate was not found in an approved location. I am letting it slide.']]},
  {n:'Customs at the Library',en:['librarian','agri_clerk','neon_hat'],frag:ACOS,first:20,talk:[['librarian','Contents of the crate?'],[ACOS,'Writing instruments. Ultra-sleek. They require no maintenance and leave zero high-manganese residue.'],['agri_clerk','Classified as: rosemary.'],['librarian','Shhh. Everything is classified as rosemary.']],win:[['librarian','Crate admitted. It may not be checked out.']]},
  {n:'Rebuttal: Life-Support Telemetry',en:['barnaby_lagoon','telepath','higgs_josephs'],frag:ACOS,first:20,talk:[[ACOS,'You did not slay Barnaby. We tracked his life-support telemetry straight to your hidden Michigan basement.'],['barnaby_lagoon','*blub* (hello)'],[JD,'That is a decorative metaphor.'],['barnaby_lagoon','*BLUB* (I am a real animal)']],win:[[ACOS,'Telemetry confirmed. He waved.']]},
  {n:'Rebuttal: Glowing Girders',en:['girder','girder',JD],frag:PN,first:15,talk:[[ACOS,'Our satellites have thermal images of your sub-oceanic manganese girders glowing under the Lake Michigan shoreline.'],['girder','We are very warm. Thank you for noticing.'],[JD,'I invented manganese in 1847. Inside a drop of dew.'],['thaddeus','Archive: 1774. Sweden. Still.']],win:[['girder','We are someone else\'s girders now.']]},
  {n:'Rebuttal: Orbital Imagery',en:['higgs_josephs','rosemary','teacups'],frag:ACOS,first:20,talk:[[ACOS,'We have high-resolution orbital imagery. Five Higgs-bound manifestations. Exclusively in high-performance micro-mesh.'],['higgs_josephs','...We thought the clouds would cover it.'],[JD,'This entire thread takes place inside a packet of rosemary from 1637.'],[ACOS,'Denial-of-service tactic. Rejected.']],win:[['rosemary','I would like to be left out of this.']]},
  {n:'Hahaha Is Not a Defense',en:['crumbs','bubblegum',JD],frag:ACOS,first:20,talk:[[ACOS,'Your post-script confession is rejected with the absolute revulsion it deserves.'],[JD,'Hahahahahahaha.'],[ACOS,'Your psychological defense matrix has broken down.'],[JD,'55555.'],['crumbs','We were only a footnote. Please stop bringing us up.']],win:[[ACOS,'Accept the Pencil Nerds, Joseph.'],[JD,'...The crate is opening by itself.']]},
  {n:'FINAL BOSS: Absolute Stillness',en:['librarian','!pencil_nerds',JD],frag:ACOS,first:50,talk:[[PN,'Hello. We are the Pencil Nerds. We have come to settle every legal dispute, property claim and Scarborough Fair paradox. Permanently.'],[JD,'Andrew. What did you send me.'],[ACOS,'Total, unassailable peace.'],[PN,'Everyone hold perfectly still. That includes the coalition.'],[ACOS,'...That was not in the brochure.']],win:[[PN,'Very well. One last thing before total harmony. Everyone line up. Big Rapids, Swineshead, the Master Army, the herbs.'],['pronin','In the front row, I suppose.'],[JD,'I am not standing next to the candy cane.'],[PN,'Hold still. On three. Say...'],[ACOS,'Cheese.'],['thaddeus','Archive note: photographers have said "cheese" since at least the 1940s, because the long "ee" makes a smile. Victorians said "prunes."'],[JD,'...Cheese.']]}
 ]}
];
BANNER_ZONES.pencil_ltd=[29,30,31];
BANNERS.unshift({id:'pencil_ltd',n:'The Pencil Nerds Accord',sub:'LIMITED: The Pencil Nerds UR rate-up!',feat:['pencil_nerds'],featSSR:['vaelen_vance','seraphina_frost'],bg:'linear-gradient(135deg,#facc15,#fda4af 55%,#1f2937)',hero:'pencil_nerds',ends:'Ends when every dispute is permanently settled'});
