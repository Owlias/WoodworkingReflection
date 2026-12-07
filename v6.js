// ===================== v6: "THE GREAT BETRAYAL" (Andrew's exposé) =====================
[
 {id:'joseph_supreme',n:'Joseph, Supreme Emperor',t:'Supreme Emperor of Absolute Evil · Keeper of the Girders',r:'UR',e:'MN',role:'nuker',q:'That is not Brazil nut dust. I have been woodworking. Obviously.',
  sk:{n:'Kinetic Brazil Nut Warheads',d:'Hits ALL enemies for 200% ATK, -20% DEF for 2 turns, 15% stun chance.',cd:3,fx:[{k:'dmg',m:2,t:'all'},{k:'debuff',s:'def',a:.2,tr:2},{k:'stun',ch:.15,t:'all'}]},
  pa:{n:'5.3% Manganese Baseline',d:'+20% ATK.',k:'atkUp',v:.2},cx:['brazil_effect','brazil_selenium','hadfield'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'spiky',bang:'spiky',eye:'#ff2a4a',out:'#3a4458',out2:'#d4a017',top:'military',bottom:'pants',pants:'#1f2633',shoe:'#111',pose:'hip-hold',acc:['cape','crown','epaulettes'],capeC:'#7a4a24',prop:'nut',mouth:'smug',brow:'angry'}},
 {id:'barnaby_sanct',n:'Barnaby (Sanctuary)',t:'Resident of a Micro-Pressurized Marine Cradle',r:'UR',e:'AQ',role:'tank',q:'...Hello, Andrew. *blub*',
  unlock:'Earn 150 ◆ in Region 25',
  sk:{n:'Micro-Pressurized Cradle',d:'Taunts for 2 turns, shields ALL allies for 25% max HP and heals them 12% max HP.',cd:3,fx:[{k:'taunt',tr:2},{k:'shield',p:.25,t:'all'},{k:'heal',p:.12,t:'all'}]},
  pa:{n:'Electroreception',d:'All allies regenerate 3% max HP per turn.',k:'teamRegen',v:.03},cx:['electroreception','brazil_selenium'],
  look:{body:'m',skin:'#e3f6fa',hair:'#18a9c9',hs:'long',bang:'side',eye:'#00ffd5',out:'#0a3f5e',out2:'#d4a017',out3:'#bdf3ff',top:'suit',bottom:'pants',pants:'#072a40',shoe:'#051a28',pose:'down-hold',acc:['rayhood','aura'],prop:'nut',mouth:'smile',brow:'sad'}},
 {id:'laura_jam',n:'Laura, Signal Jammer',t:'Pure-Axion Acoustic Dampener Specialist',r:'SSR',e:'MN',role:'support',q:'Every relay from Lira to Beloha: mapped. Every hydro-telepathic signal: jammed.',
  sk:{n:'Acoustic Dampener Array',d:'Cleanses ALL allies, -15 SPD to ALL enemies and +20% ATK to ALL allies for 2 turns.',cd:2,fx:[{k:'cleanse'},{k:'debuff',s:'spd',a:15,tr:2},{k:'buff',s:'atk',a:.2,tr:2,t:'all'}]},
  pa:{n:'Every Node Mapped',d:'Allies +6 SPD.',k:'teamSpd',v:6},cx:['undersea_cables','electroreception'],
  look:{body:'f',skin:'#f6d6bd',hair:'#7a3b1d',hs:'pony',bang:'side',eye:'#16a34a',out:'#1f2937',out2:'#43ff8e',top:'armor',bottom:'skirt',legs:'#111827',shoe:'#111827',pose:'down-hold',acc:['glasses','headphones'],prop:'radio',mouth:'smile',brow:'angry'}},
 {id:'girder',n:'Foreman Girder',t:'Hoarder of Manganese Structural Girders',r:'SR',e:'MN',role:'tank',q:'Hit me again. I dare you. I get harder every time.',
  sk:{n:'Work-Hardened Wall',d:'Taunts for 2 turns, shields self for 35% max HP and gives ALL allies +15% DEF for 2 turns.',cd:3,fx:[{k:'taunt',tr:2},{k:'shield',p:.35,t:'self'},{k:'buff',s:'def',a:.15,tr:2,t:'all'}]},
  pa:{n:'Hadfield Steel',d:'+20% DEF.',k:'defUp',v:.2},cx:['hadfield'],
  look:{body:'m',skin:'#e9c3a3',hair:'#57534e',hs:'short',bang:'buzz',eye:'#64748b',out:'#64748b',out2:'#f59e0b',top:'coat',bottom:'pants',pants:'#334155',shoe:'#1c1917',pose:'down-hold',prop:'girder',acc:['hardhat'],mouth:'grin',brow:'angry'}},
 {id:'squirrel',n:'High-Selenium Squirrel',t:'Cybernetic Task Force · Manganese Spatula Division',r:'R',e:'PS',role:'striker',q:'*chitter* (WE HAVE THE SPATULAS NOW)',
  sk:{n:'Pressurized Nut Volley',d:'Hits random enemies 3 times for 65% ATK each.',cd:2,fx:[{k:'dmg',m:.65,h:3,t:'rand'}]},
  pa:{n:'Scatter-Hoarding',d:'+10 SPD.',k:'spdUp',v:10},cx:['squirrels'],
  look:{body:'kid',skin:'#fbe6d6',hair:'#a16207',hs:'bob',bang:'full',ears:'cat',earC:'#a16207',eye:'#3b2414',out:'#78716c',out2:'#43ff8e',top:'armor',bottom:'shorts',pants:'#57534e',shoe:'#292524',pose:'hip-hold',prop:'spatula',acc:['visor'],mouth:'fang',brow:'angry'}},
 {id:'mortar_crew',n:'Brazil Nut Mortar Crew',t:'Pressurized Artillery of the Nut Bowl',r:'SR',e:'PS',role:'nuker',q:'Brazil nut mortars: pressurized, loaded, extremely dense.',
  sk:{n:'Brazil Nut Mortar',d:'Hits ALL enemies for 130% ATK, 15% stun chance.',cd:2,fx:[{k:'dmg',m:1.3,t:'all'},{k:'stun',ch:.15,t:'all'}]},
  pa:{n:'Granular Convection',d:'+6% crit.',k:'crit',v:.06},cx:['brazil_effect'],
  look:{body:'m',skin:'#f2d0b5',hair:'#7c4a12',hs:'short',bang:'messy',eye:'#92400e',out:'#7a4a24',out2:'#c48a52',top:'military',bottom:'pants',pants:'#57351a',shoe:'#1c1917',pose:'down-hold',prop:'mortar',acc:['cap'],mouth:'grin',brow:'angry'}},
 {id:'modifier',n:'The Dangling Modifier',t:'Agent of the Grammar Psyops',r:'R',e:'MN',role:'support',q:'Walking to school, the rain started. *smiles innocently*',
  sk:{n:'Misplaced Clause',d:'-15% ATK to ALL enemies for 2 turns, 25% chance to stun one enemy.',cd:2,fx:[{k:'debuff',s:'atk',a:.15,tr:2},{k:'stun',ch:.25,t:'one'}]},
  pa:{n:'Who Was Walking?',d:'+10% evade.',k:'evade',v:.1},cx:['dangling'],
  look:{body:'f',skin:'#fde7da',hair:'#f59e0b',hs:'twin',bang:'side',eye:'#7c3aed',out:'#f8fafc',out2:'#7c3aed',top:'uniform',bowC:'#7c3aed',bottom:'skirt',skirtC:'#4c1d95',legs:'#1f2937',shoe:'#111',pose:'wave-hold',prop:'book',acc:['glasses'],mouth:'smug',brow:'calm'}},
 {id:'capital',n:'Capital Letter Enforcer',t:'Eight-Paragraph Indictment Officer',r:'SR',e:'ST',role:'nuker',q:'THE RAIN CANNOT WALK. FIX YOUR MODIFIERS.',
  sk:{n:'ALL CAPS DECREE',d:'Hits one enemy for 240% ATK.',cd:2,fx:[{k:'dmg',m:2.4,t:'one'}]},
  pa:{n:'Proper Noun',d:'+12% ATK.',k:'atkUp',v:.12},cx:['capitals'],
  look:{body:'m',skin:'#f3d8c2',hair:'#111827',hs:'short',bang:'slick',eye:'#dc2626',out:'#1e3a8a',out2:'#fef3c7',top:'uniform',bowC:'#dc2626',bottom:'pants',pants:'#1e293b',shoe:'#111',pose:'hip-hold',prop:'formula',acc:['cap','glasses'],mouth:'frown',brow:'angry'}},
 {id:'telepath',n:'Hydro-Telepath',t:'Pipeline Operator · Allegiance: Complicated',r:'SR',e:'AQ',role:'support',q:'I work for the stingray. Or Joseph. Or both. It is complicated.',
  sk:{n:'Electro-Sense Relay',d:'+15% ATK to ALL allies and -15% DEF to ALL enemies for 2 turns.',cd:2,fx:[{k:'buff',s:'atk',a:.15,tr:2,t:'all'},{k:'debuff',s:'def',a:.15,tr:2}]},
  pa:{n:'Ampullae of Lorenzini',d:'Allies +6% evade.',k:'teamEvade',v:.06},cx:['electroreception'],
  look:{body:'f',skin:'#e6f4f8',hair:'#0e7490',hs:'long',bang:'side',eye:'#22d3ee',out:'#164e63',out2:'#22d3ee',top:'suit',bottom:'skirt',legs:'#0c4a6e',shoe:'#0c4a6e',pose:'down-hold',prop:'sonar',acc:['headset'],mouth:'flat',brow:'calm'}}
].forEach(c=>{CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;});
UNLOCKS.push('barnaby_sanct');

BANNERS.unshift({id:'emperor_ltd',n:'Supreme Emperor of Absolute Evil',sub:'LIMITED: Supreme Joseph UR rate-up!',feat:['joseph_supreme'],featSSR:['laura_jam','the_article'],bg:'linear-gradient(135deg,#1f2633,#7a4a24 45%,#d4a017)',hero:'joseph_supreme',ends:'Ends when the girders are melted down'});

Object.assign(CODEX,{
 brazil_effect:{n:'The Brazil Nut Effect',i:'🥜',f:'Shake a can of mixed nuts and the big Brazil nuts end up on top. Physicists call this "granular convection," or literally the Brazil nut effect. Smaller pieces fall into the gaps beneath bigger ones, and the shaking sets up flows that carry large pieces upward. The same thing happens in cereal boxes, gravel and asteroid rubble.'},
 brazil_selenium:{n:'Brazil Nuts & Selenium',i:'🌰',f:'Brazil nuts are among the richest food sources of selenium. A single nut can contain more than an adult\'s whole recommended daily amount (55 micrograms). Eating lots of them every day can cause selenosis, or selenium poisoning, so one or two a day is plenty. Please do not feed them to stingrays by the ton.'},
 hadfield:{n:'Manganese Steel',i:'🏗',f:'In 1882, Robert Hadfield invented a steel with about 12–14% manganese. It has a strange property: the more it is pounded, the harder its surface gets (work hardening). It is used in rock crushers, railway track crossings and safes. It is hard to machine, so welders and manufacturers treat it with caution.'},
 dangling:{n:'Dangling Modifiers',i:'✏',f:'A dangling modifier describes something that isn\'t actually named in the sentence. In "Walking to school, the rain started," the sentence accidentally says the rain was walking. The fix is to name who is doing it: "While I was walking to school, the rain started."'},
 capitals:{n:'Capital Letters',i:'🔠',f:'Rules for capital letters differ a lot between languages. German capitalizes every noun ("der Hund", the dog, becomes "Der Hund bellt"). English capitalizes "I" but French doesn\'t capitalize "je". Ancient Greek and Latin were first written entirely in capitals, and lowercase letters developed later from handwriting.'},
 squirrels:{n:'Squirrels',i:'🐿',f:'Tree squirrels bury nuts in many separate hiding spots and don\'t recover all of them. The forgotten nuts often sprout, so squirrels help plant forests. They also chew on power equipment so often that they are a surprisingly common cause of local power outages. None have been confirmed cybernetic.'},
 electroreception:{n:'How Stingrays "Sense" Things',i:'⚡',f:'Stingrays and sharks have no telepathy, but they do have electroreception. Jelly-filled pores called the ampullae of Lorenzini pick up the tiny electric fields made by other animals\' muscles. That lets a ray find prey hidden under the sand.'},
 undersea_cables:{n:'Undersea Cables & Uganda',i:'🌐',f:'Most intercontinental internet traffic travels through fiber-optic cables on the seabed, not satellites. Uganda, home of Lira, is landlocked. Its international internet links run overland to cables that come ashore on the coasts of Kenya and Tanzania. No deep-sea relays are known to start in Lira.'}
});

FON.push(
 ['When you shake a can of mixed nuts, the big Brazil nuts rise to the top.',1,'brazil_effect'],
 ['A single Brazil nut can contain more than a whole day\'s recommended selenium.',1,'brazil_selenium'],
 ['There is a kind of manganese steel that gets harder the more you hit it.',1,'hadfield'],
 ['German capitalizes every noun.',1,'capitals'],
 ['Uganda, home of the city of Lira, has a coastline full of deep-sea fiber relays.',0,'undersea_cables'],
 ['Stingrays can sense the tiny electric fields made by other animals\' muscles.',1,'electroreception'],
 ['Stingrays communicate by hydro-acoustic telepathy powered by manganese resonance.',0,'electroreception'],
 ['Nuts that squirrels bury and forget often grow into new trees.',1,'squirrels'],
 ['"Walking to school, the rain started" is grammatically about a walking raincloud.',1,'dangling'],
 ['Global time can be frozen at 25:61 using enough Brazil nut paste.',0,null],
 ['High-selenium squirrels have been armed with pressurized manganese spatulas.',0,'squirrels']
);

const V6_REGIONS=[
 {id:23,map:5,n:'The Veil Ripped Away',theme:'corkboard',d:'Andrew has a theory. It involves a corkboard, a lot of red string, and every email Joseph has ever sent.',cx:['dangling','capitals','hadfield','brazil_effect'],ms:[
  {n:'An Unholy Veil',en:['modifier','paperclip'],frag:'modifier',first:15,talk:[['andrew_cmd','Everyone. Gather round the corkboard. I have string.'],['joseph_peace','Andrew, I am enjoying a well-earned retirement. I have an acre.'],['andrew_cmd','Do you, Joseph? Do you REALLY have an acre?']],win:[['andrew_cmd','Exhibit A: the grammar.']]},
  {n:'The Grammar Psyops',en:['modifier','modifier','capital'],frag:'capital',first:15,talk:[['andrew_cmd','Eight-paragraph grammatical indictments. Dangling modifiers. Capital letters.'],['modifier','Walking to school, the rain started.'],['capital','THAT IS A DANGLING MODIFIER. THE RAIN CANNOT WALK.'],['andrew_cmd','Psychological operations. Designed to drain our cognitive reserves.']],win:[['capital','...Fine. "While I was walking to school, the rain started."'],['andrew_cmd','Exhibit B: the manganese.']]},
  {n:'The Manganese Charade',en:['girder','gamma_drone','waffle'],frag:'girder',first:15,talk:[['andrew_cmd','He claimed a heartbreaking crisis of faith over 5.3% manganese. A charade.'],['girder','Foreman Girder. Thousands of tons of manganese structural girders. For a totally normal project.'],['borodin','These are Hadfield-grade. They get harder every time you hit them.']],win:[['girder','Hit me again. I dare you.'],['borodin','We will not be doing that.']]},
  {n:'The Nut Bowl Blueprint',en:['brazil_nut','squirrel','squirrel'],frag:'squirrel',first:15,talk:[['andrew_cmd','The mixed nut bowl was never about the woodworking reflection. It was a blueprint.'],['brazil_nut','Shake the bowl, and the biggest nut always rises to the top.'],['thaddeus','That is real physics. It is called the Brazil nut effect.']],win:[['andrew_cmd','And who is the biggest, densest nut in this thread?'],['thaddeus','...I am not putting that in the archive.']]},
  {n:'Selenium Profiles',en:['squirrel','squirrel','mortar_crew'],frag:'mortar_crew',first:15,talk:[['voronova','Brazil nuts in the supply chain. Tons of them. One nut has more than a day of selenium!'],['squirrel','*chitter* (cybernetic chitter)'],['mortar_crew','Load the Brazil nut mortars.']],win:[['voronova','New ration rule: one Brazil nut per soldier. Maximum.']]},
  {n:'A Hologram in Spurs',en:['telepath','gamma_prime','silent_hare'],frag:'telepath',first:15,talk:[['solovey','Andrew says the ghost of the stoic cowboy was a hologram, broadcast from Mankranso.'],['telepath','Hydro-Telepath, at your service. Or Joseph\'s. It is complicated.'],['andrew_cmd','Everything is complicated when you are hiding something.']],win:[['telepath','...The signal goes to Michigan. I did not tell you that.']]},
  {n:'BOSS: The Emperor Returns',en:['modifier','!joseph_supreme','capital'],frag:'joseph_supreme',first:20,talk:[['andrew_cmd','Joseph Baca. Brazil nut dust. Manganese residue. On your hands.'],['joseph_supreme','That is from the woodworking reflection. I have been woodworking.'],['andrew_cmd','You have NEVER been woodworking.']],win:[['joseph_supreme','You will never find what you are looking for.'],['laura_jam','We are already tracing the relays. Starting in Lira.']]}
 ]},
 {id:24,map:5,n:'The Manganese Pipeline',theme:'relay',d:'Fiber relays, laser conduits and a suspicious amount of basketball trivia. Laura starts jamming.',cx:['undersea_cables','electroreception','bulls91','beloha','akaitcho'],ms:[
  {n:'Relays From Lira',en:['telepath','gamma_drone','duck'],frag:'laura_jam',first:15,talk:[['laura_jam','Deep-sea fiber relays. Running from Lira, Uganda.'],['thaddeus','Uganda is landlocked.'],['laura_jam','Which makes them VERY suspicious relays.']],win:[['laura_jam','Relay one: jammed.']]},
  {n:'Acoustic Dampeners',en:['telepath','telepath','duck'],frag:'laura_jam',talk:[['laura_jam','Integrating the pure-axion artillery with acoustic dampeners.'],['telepath','You are severing the hydro-telepathic signal!'],['laura_jam','Stingrays sense electric fields. They do not read minds. Mostly.']],win:[['telepath','...I cannot hear him anymore.'],['andrew_cmd','Hear WHO?'],['telepath','No one. Nothing.']]},
  {n:'The 1991 Diversion',en:['capital','modifier','airguitar'],frag:'capital',talk:[['andrew_cmd','A fake crisis over a 1991 basketball roster, to divert eyes from extraction operations in Belarus.'],['capital','THE ROSTER WAS FINE. THE ROSTER IS ALWAYS FINE.']],win:[['andrew_cmd','The roster is fine. The extraction is not.']]},
  {n:'F-Sharp Minor, Weaponized',en:['airguitar','airguitar','neon_hat'],frag:'mortar_crew',talk:[['conscript','The trucks are humming in F-sharp minor again!'],['airguitar','The riff... is back.'],['pronin','C major. Everyone. Now.']],win:[['pronin','Trucks rolling. In tune.']]},
  {n:'The Tungsten-Carbide Line',en:['squirrel','squirrel','squirrel'],frag:'girder',talk:[['pronin','The Supreme Army of Kazlowshchyna holds the north. With the Akaitcho rangers beside us, there is no retreat into the tundra.'],['volkov','Tungsten carbide. Harder than manganese.'],['kozlov','No need to be harder. We dig around.']],win:[['kozlov','Tunnel complete. Around.']]},
  {n:'Laser Conduits of Beloha',en:['yellow_lads','gamma_prime','telepath'],frag:'telepath',talk:[['aurelia','Laser conduits in Beloha. Pointed at the moon. Again.'],['yellow_lads','PEW? (apologetic)'],['ebalia','*suspicious pebble noises*']],win:[['aurelia','Conduits rerouted. The moon remains un-stolen.']]},
  {n:'BOSS: Node Zero',en:['squirrel','!mortar_crew','girder'],frag:'mortar_crew',first:30,talk:[['laura_jam','Every node mapped, from Lira to Beloha. One left: the battery guarding the coordinates.'],['mortar_crew','Brazil nut mortars: pressurized, loaded, extremely dense!']],win:[['laura_jam','Coordinates confirmed. Big Rapids, Michigan.'],['andrew_cmd','We are coming, Joseph.']]}
 ]},
 {id:25,map:5,n:'Siege of the Big Rapids Bunker',theme:'bunker',d:'Something is hidden beneath Big Rapids, Michigan. The whole resistance is coming to find out what.',cx:['squirrels','brazil_selenium','hadfield','electroreception'],ms:[
  {n:'Cybernetic Squirrel Task Force',en:['squirrel','squirrel','squirrel','squirrel'],frag:'squirrel',talk:[['squirrel','*chitter* (WE HAVE MANGANESE SPATULAS)'],['field_cook','...Those are MY spatulas!']],win:[['field_cook','The great spatula shortage is finally over.']]},
  {n:'The Girder Gate',en:['girder','girder','capital'],frag:'barnaby_sanct',first:20,talk:[['volkov','Girders. Thousands of them. A whole gate of them.'],['borodin','Manganese steel work-hardens. Do not hit it. Heat it.'],['girder','...Wait. Not like that.']],win:[['borodin','Annealed. Soft as butter.']]},
  {n:'Drain the Sanctuary',en:['telepath','barnaby_lagoon','duck'],frag:'barnaby_sanct',first:20,talk:[['andrew_cmd','There is a pressurized tank down here. Drain it!'],['barnaby_lagoon','*blub* (please don\'t)'],['pronin','Gently. No one is left on the ice. Or in the tank.']],win:[['andrew_cmd','The water is falling. There is something big at the bottom.']]},
  {n:'Brazil Nut Paste',en:['mortar_crew','squirrel','brazil_nut'],frag:'barnaby_sanct',first:20,talk:[['voronova','Barrels of Brazil nut paste. Someone has been feeding something. A lot.'],['thaddeus','That much selenium would be dangerous for a human. It is called selenosis.'],['brazil_nut','I regret nothing.']],win:[['voronova','Paste confiscated. Rations improved.']]},
  {n:'Time Freeze at 25:61',en:['thyme_h','neon_hat','telepath'],frag:'barnaby_sanct',first:20,talk:[['thyme_h','Someone is trying to freeze global time at 25:61!'],['lysandra','That is not a time.'],['thyme_h','It is if you have enough unlicensed hours.']],win:[['thyme_h','Clocks restored. It is now a perfectly normal 7:45.']]},
  {n:'The Throne of Girders',en:['joseph_supreme','girder','girder'],frag:'barnaby_sanct',first:20,talk:[['joseph_supreme','You found the bunker. Impressive. You will not get past my throne.'],['andrew_cmd','Joseph, you are eating raw Brazil nuts.'],['joseph_supreme','They are high in selenium.']],win:[['joseph_supreme','...Fine. Go and see for yourself.']]},
  {n:'FINAL BOSS: The Sanctuary',en:['squirrel','!barnaby_sanct','squirrel'],frag:'barnaby_sanct',first:50,req:'AX',talk:[['joseph_supreme','Stand aside, everyone. Let them see.'],['andrew_cmd','I knew it. Barnaby the Stingray.'],['barnaby_sanct','...Hello, Andrew. Joseph saved me.'],['joseph_supreme','Everyone deserves a second chance. Even a stingray.'],['andrew_cmd','He tried to steal the MOON.']],win:[['barnaby_sanct','...blub.'],['joseph_supreme','Fine. You got me. Supreme Emperor of Absolute Evil. Again.'],['andrew_cmd','Cognitive independence: restored.'],['joseph_supreme','So. About that woodworking reflection.'],['andrew_ins','nah']]}
 ]}
];
