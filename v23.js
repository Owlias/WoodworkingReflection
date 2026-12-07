// ===================== v23: "THE STATE OF THE COALITION" (Joseph Dec 6 10:02 PM, Andrew Dec 7 1:47 PM) =====================
['andrew_state','freedom_corps','quality_strategist'].forEach(id=>FACTION_OF[id]='baltic');
FACTION_OF.joseph_poet='supreme7';FACTION_OF.mass_desiccation='supreme7';

[
 {id:'joseph_poet',n:'Joseph, Poet of the Door Ajar',t:'I Cannot Live With You – It Would Be War –',r:'UR',e:'AQ',role:'support',
  q:'So We must meet apart – You there – I – here –',
  sk:{n:'It Would Be War –',cd:3,fx:[{k:'dmg',m:1.4,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]},
  _sk2:['A Newer Axion Pleases –',4,[{k:'heal',p:.2,t:'all'},{k:'cleanse'},{k:'gauge',a:.2,t:'all'}]],
  _sk3:['With Just the Door Ajar –',5,[{k:'dmg',m:2.5,t:'all',pierce:.3},{k:'silence',tr:2,ch:.4,t:'all'},{k:'shield',p:.25,t:'all'}]],
  pa:{n:'That White Sustenance –',d:'All allies regenerate 3% max HP per turn.',k:'teamRegen',v:.03},cx:['dickinson'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'spiky',bang:'spiky',eye:'#ff2a4a',out:'#f8fafc',out2:'#94a3b8',out3:'#e0f2fe',top:'robe',bottom:'longskirt',skirtC:'#f8fafc',shoe:'#1e293b',pose:'hold-down',prop:'quill',
   acc:['greatcape','mantle','aura'],mantleC:'#e2e8f0',capeC:'#1e3a5f',capeIn:'#f8fafc',capeTrim:'#94a3b8',auraC:'#bae6fd',orbit:{kind:'bubble',n:9,c:'#bae6fd'},mouth:'flat',brow:'sad'}},
 {id:'andrew_state',n:'Andrew, State of the Coalition',t:'Addresses the High Council From the Molten Core · (Applause.)',r:'UR',e:'CO',role:'support',unlock:'Earn 150 ◆ in Region 55',
  q:'The state of our Master Army has never been stronger. (Applause.)',
  sk:{n:'(Applause.)',cd:3,fx:[{k:'buff',s:'atk',a:.25,tr:2,t:'all'},{k:'gauge',a:.25,t:'all'}]},
  _sk2:['The Largest Increase in Two Decades',4,[{k:'shield',p:.25,t:'all'},{k:'buff',s:'def',a:.25,tr:2,t:'all'}]],
  _sk3:['May the Master Army Prevail',5,[{k:'dmg',m:2.6,t:'all',pierce:.3},{k:'stun',ch:.25,t:'all'},{k:'heal',p:.15,t:'all'},{k:'cdr',n:1}]],
  pa:{n:'Hold for Applause',d:'All allies +10% ATK.',k:'teamAtk',v:.1},cx:['state_union'],
  look:{body:'m',skin:'#f6d2b4',hair:'#5a3a22',hs:'short',bang:'messy',ahoge:1,eye:'#3b82f6',out:'#1e293b',out2:'#f97316',out3:'#f8fafc',top:'suit',bottom:'pants',pants:'#0f172a',shoe:'#0c0a09',pose:'hip-hold',prop:'mic',
   acc:['greatcape','medals','aura'],capeC:'#14532d',capeIn:'#c2410c',capeTrim:'#d4a017',auraC:'#fde68a',orbit:{kind:'coin',n:8,r:.5,y:1.1,c:'#f2c94c'},mouth:'smile',brow:'calm'}},
 {id:'standing_ovation',n:'The Standing Ovation',t:'Interrupts Every Third Sentence',r:'SSR',e:'PS',role:'support',
  q:'(Applause.) (Applause.) (Laughter and applause.)',
  sk:{n:'(Applause.)',cd:3,fx:[{k:'gauge',a:.2,t:'all'},{k:'buff',s:'atk',a:.2,tr:2,t:'all'}]},
  _sk2:['(Laughter and Applause.)',4,[{k:'heal',p:.15,t:'all'},{k:'buff',s:'spd',a:10,tr:2,t:'all'}]],
  pa:{n:'On Their Feet',d:'All allies +6 SPD.',k:'teamSpd',v:6},cx:['state_union'],
  look:{body:'f',skin:'#fde7da',hair:'#fbbf24',hs:'twin',bang:'full',eye:'#d97706',out:'#fde68a',out2:'#d97706',out3:'#ffffff',top:'idol',bottom:'skirt',skirtC:'#f59e0b',legs:'#fef3c7',shoe:'#d97706',pose:'wave-wave',acc:['glitter','aura'],auraC:'#fde68a',orbit:{kind:'coin',n:10,r:.5,y:1.2,c:'#fde047'},mouth:'grin',brow:'calm'}},
 {id:'freedom_corps',n:'Master Army Freedom Corps Volunteers',t:'4,000 Hours Each, Over the Rest of Their Lives',r:'SR',e:'ST',role:'support',
  q:'We are here to help. We brought spatulas. Non-conductive ones.',
  sk:{n:'Rebuild the Subterranean Communities',cd:3,fx:[{k:'heal',p:.15,t:'all'},{k:'shield',p:.12,t:'all'}]},
  _sk2:['Extend Baltic Compassion',4,[{k:'cleanse'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]],
  pa:{n:'200,000 New Volunteers',d:'+15% DEF.',k:'defUp',v:.15},cx:['work_hours'],
  look:{body:'m',skin:'#f1d3bd',hair:'#7c2d12',hs:'short',bang:'messy',eye:'#16a34a',out:'#f97316',out2:'#1e3a5f',out3:'#fef3c7',top:'hoodie',bottom:'pants',pants:'#334155',shoe:'#3f3f46',pose:'down-hold',prop:'spatula',acc:['multi','cap'],mouth:'smile',brow:'calm'}},
 {id:'mass_desiccation',n:'Weapons of Mass Desiccation',t:'Salt Shakers (Alleged) · Pursued for "Over a Week"',r:'SR',e:'MN',role:'nuker',
  q:'We are salt shakers. We have been salt shakers the whole time.',
  sk:{n:'Desiccating Salvo',cd:3,fx:[{k:'dmg',m:1,t:'all'},{k:'dot',p:.05,tr:3,t:'all'}]},
  _sk2:['Uncapped',4,[{k:'dmg',m:.6,t:'rand',h:4},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]],
  pa:{n:'Mostly Sodium',d:'+12% ATK.',k:'atkUp',v:.12},cx:['salted_earth'],
  look:{body:'m',skin:'#f1f5f9',hair:'#cbd5e1',hs:'short',bang:'buzz',eye:'#64748b',out:'#cbd5e1',out2:'#1e3a5f',out3:'#ffffff',top:'armor',bottom:'pants',pants:'#475569',shoe:'#1e293b',pose:'hold-hold',prop:'salt',acc:['multi','visor'],mouth:'flat',brow:'angry'}},
 {id:'door_ajar',n:'The Door Ajar',t:'That Oceans Are – and Reflection –',r:'R',e:'AQ',role:'tank',
  q:'*creaks, very slightly, in an oceanic breeze*',
  sk:{n:'Meet Apart',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.25,t:'self'}]},
  pa:{n:'Oak Frame',d:'+15% DEF.',k:'defUp',v:.15},cx:['dickinson'],
  look:{body:'m',skin:'#e7d3b5',hair:'#7c4a12',hs:'short',bang:'full',eye:'#0e7490',out:'#8b5a2b',out2:'#d4a017',out3:'#fef3c7',top:'robe',bottom:'longskirt',skirtC:'#7c4a12',shoe:'#3b2414',pose:'down-down',acc:['hexhalo'],mouth:'flat',brow:'sad'}},
 {id:'prescription_sourdough',n:'Prescription Sourdough',t:'Now Covered for Seniors',r:'R',e:'PS',role:'support',
  q:'Take two slices with water. Squirrels may share.',
  sk:{n:'Dispensed Daily',cd:3,fx:[{k:'heal',p:.18,t:'all'}]},
  pa:{n:'Wild Yeast',d:'+12% evade.',k:'evade',v:.12},cx:['sourdough'],
  look:{body:'f',skin:'#fdf1dc',hair:'#d4a76a',hs:'bun',bang:'full',eye:'#92400e',out:'#f5deb3',out2:'#b45309',out3:'#ffffff',top:'chef',bottom:'longskirt',skirtC:'#e7c08a',shoe:'#78350f',pose:'hold-down',prop:'pie',acc:['chef'],mouth:'smile',brow:'calm'}},
 {id:'quality_strategist',n:'A Quality Strategist in Every Command Tent',t:'Recruited in the Great Drive',r:'R',e:'ST',role:'support',
  q:'I have a clipboard, a map, and a very sharp pencil. Not a nuke. Just a pencil.',
  sk:{n:'Early Tactical Development',cd:3,fx:[{k:'buff',s:'crit',a:.15,tr:2,t:'all'}]},
  pa:{n:'Officer Training',d:'+10% ATK.',k:'atkUp',v:.1},cx:['state_union'],
  look:{body:'f',skin:'#f3d9c4',hair:'#1f2937',hs:'pony',bang:'side',eye:'#2563eb',out:'#4a5a35',out2:'#c9a44c',out3:'#f8fafc',top:'military',bottom:'pants',pants:'#3a4528',shoe:'#2b1d12',pose:'down-hold',prop:'book',acc:['glasses','cap'],mouth:'smile',brow:'calm'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('andrew_state');

Object.assign(CODEX,{
 dickinson:{n:'Emily Dickinson',i:'🕊',f:'Emily Dickinson (1830–1886) wrote nearly 1,800 poems in Amherst, Massachusetts, but fewer than a dozen were published in her lifetime, mostly without her name. The first collection appeared in 1890, four years after her death. "I cannot live with You" dates from the early 1860s. Her trademark dashes were tidied away by early editors and only restored in later editions.'},
 state_union:{n:'The State of the Union',i:'🏛',f:'The U.S. Constitution (Article II, Section 3) says the president "shall from time to time give to the Congress Information of the State of the Union." Thomas Jefferson switched to sending it in writing in 1801, and Woodrow Wilson revived delivering it in person in 1913. The applause is not in the Constitution.'},
 sourdough:{n:'Sourdough',i:'🍞',f:'Sourdough is leavened by a "starter" of wild yeasts and lactic acid bacteria rather than packaged yeast; the bacteria make the tang. The species behind San Francisco sourdough was named Lactobacillus sanfranciscensis in 1971, after the city. It is not, so far, a prescription.'},
 absolute_zero:{n:'Absolute Zero',i:'🧊',f:'Absolute zero, 0 kelvin, is −273.15 °C: the point where a system has the least possible energy. The third law of thermodynamics says it can be approached but never actually reached. Labs have cooled atoms to within a billionth of a degree of it.'},
 work_hours:{n:'Two Years of Hours',i:'⏱',f:'A full-time work year is usually counted as about 2,080 hours (40 hours × 52 weeks), so 4,000 hours is roughly two years of full-time work, spread here over the rest of a lifetime.'}
});
FON.push(
 ['Fewer than a dozen of Emily Dickinson\'s poems were published in her lifetime.',1,'dickinson'],
 ['Emily Dickinson\'s first collection was published in 1850, when she was twenty.',0,'dickinson'],
 ['The U.S. Constitution requires the president to give Congress information on the State of the Union.',1,'state_union'],
 ['The Constitution requires at least one standing ovation per State of the Union.',0,'state_union'],
 ['San Francisco sourdough\'s bacterium was named after the city.',1,'sourdough'],
 ['Absolute zero is −273.15 °C.',1,'absolute_zero'],
 ['Absolute zero was reached in a lab in 1995.',0,'absolute_zero'],
 ['A full-time work year is roughly 2,080 hours.',1,'work_hours']
);

const V23_REGIONS=(()=>{const JP='joseph_poet',AS='andrew_state',SO='standing_ovation',VO='volkov_obsidian',PC='pronin_core';return [
 {id:53,map:15,n:'I Cannot Live With You',theme:'door',d:'Two shores and a grey sea, and in the middle of the water a single wooden door, standing slightly open.',cx:['dickinson','absolute_zero'],ms:[
  {n:'It Would Be War –',en:['door_ajar','duck'],frag:'door_ajar',first:10,talk:[[JP,'Dear Andrew, I cannot live with You – It would be War – And War is over there – Behind the Steppe'],['thaddeus','Archive: Joseph has written this in the shape of Emily Dickinson\'s "I cannot live with You", from the early 1860s. The dashes are hers. The Steppe is his.'],['door_ajar','*creaks*']],win:[[JP,'Behind the Steppe.'],['thaddeus','He is standing at the window. It is a dramatic window.']]},
  {n:'The Master Keeps the Key',en:['teacups','girder','mass_desiccation'],frag:'mass_desiccation',first:10,talk:[[JP,'The Master keeps the Key to – Putting up Our War – His Manganese – Like a Cup –'],['teacups','*eighty-six cups, each with a little manganese in it*'],['mass_desiccation','We are salt shakers. We are not in this poem.'],[JP,'Everyone is in this poem.']],win:[['teacups','*clink*']]},
  {n:'A Newer Axion Pleases –',en:['gamma_drone','origami_flamingo','!joseph_poet'],frag:JP,first:20,talk:[[JP,'Discarded of the Coalition – Quaint – or Broke – A newer Axion pleases – Old Ones crack –'],['borodin_core','Old axions do not crack. I would know. I have a drawer of them.'],[JP,'It is a metaphor, Doctor.']],win:[['borodin_core','A cracked axion is still an axion.'],[JP,'...Fine.']]},
  {n:'To Shut the Vance\'s Gaze Down',en:['vaelen_vance','reginald_vance','silas_constable'],frag:'door_ajar',talk:[[JP,'I could not die – with You – For One must wait – To shut the Vance\'s Gaze down –'],['lysandra','I would prefer my gaze stay open, thank you.'],['reginald_vance','Two to one he rhymes "Gaze" with something next.'],['thaddeus','He did not. Dickinson often didn\'t either. Slant rhyme.']],win:[['lysandra','Gaze: still open.']]},
  {n:'Your Face Would Put Out Volkov\'s',en:['laura_core','!volkov_obsidian'],frag:JP,first:15,talk:[[JP,'Nor could I rise – with You – Because Your Face Would put out Volkov\'s – That New Grace'],[VO,'Excuse me?'],[JP,'Glow plain – and foreign – On my homesick Eye –'],[VO,'Nobody puts out my face. I am lit by magma.']],win:[[VO,'Still glowing. Noted for the record.'],['laura_core','Logged. Not launched anywhere. Yet.']]},
  {n:'As Squirreltopia',en:['squirrel_kit','squirrel','pancake_flipper'],frag:'door_ajar',talk:[[JP,'Because You saturated Sight – And I had no more Eyes For sordid excellence As Squirreltopia'],['squirrel_kit','SORDID?!'],[JP,'In the poetic sense.'],['squirrel_kit','We have a dome light and a seat on the council! There is nothing sordid about us!']],win:[['squirrel_kit','*throws a hand-polished acorn, gently*'],[JP,'...Fair.']]},
  {n:'BOSS: With Just the Door Ajar',en:['door_ajar','!joseph_poet','lysandra'],frag:JP,first:15,talk:[[JP,'So We must meet apart – You there – I – here – With just the Door ajar That Oceans are – and Reflection –'],['thaddeus','"And Reflection." The woodworking reflection, presumably. Turned in, but somehow still between them.'],[JP,'And that White Sustenance – Despair –'],[AS,'...Was that a breakup poem?'],[JP,'It was a WAR poem.']],win:[[AS,'You were the one who left, you know.'],[JP,'You there. I, here.'],['door_ajar','*stays exactly this far open*']]}
 ]},
 {id:54,map:15,n:'The State of the Coalition',theme:'address',d:'A great obsidian hall carved into the mantle, with a podium, a teleprompter, and a very enthusiastic applause sign.',cx:['state_union','absolute_zero'],ms:[
  {n:'Thank You Very Much',en:['standing_ovation','standing_ovation'],frag:SO,first:10,talk:[[AS,'Thank you very much. Grand Admiral, Quartermaster, members of the High Council, distinguished guests: the state of our Master Army has never been stronger.'],[SO,'(Applause.)'],['thaddeus','Archive: the U.S. Constitution requires a "State of the Union". It does not require the applause.'],[SO,'(Applause.)']],win:[[AS,'I have not finished the first sentence.'],[SO,'(Applause.)']]},
  {n:'The Interim Leader of a Liberated Steppe',en:['pronin_core','obsidian_anchor','foreclosure_legion'],frag:SO,talk:[[AS,'This afternoon we welcome the distinguished interim leader of a liberated Steppe: Chief Curator Mikhail Andreyevich Pronin.'],[SO,'(Applause.)'],[PC,'Thank you. I would like it noted that I was already in charge of the archives. Now I am also in charge of the Steppe. The archives remain my favorite.']],win:[[PC,'The line holds. The Steppe, too.']]},
  {n:'Squirreltopia Joins the Council',en:['squirrel_kit','borodin_core','golden_lichen'],frag:'freedom_corps',first:10,talk:[[AS,'The little creatures are free, and part of the Steppe\'s new administrative council. And we welcome the new Auditor of Botanical Affairs: Dr. Anatoly Borodin.'],['borodin_core','I audit lichen now. It is extremely slow-growing and never lies.'],['squirrel_kit','I have a vote! I voted for more acorns!'],[SO,'(Applause.)']],win:[['squirrel_kit','Motion carried.']]},
  {n:'Tens of Thousands Still at Large',en:['malakor_rev','silt_auditor','!foreclosure_legion'],frag:SO,talk:[[AS,'Hundreds of predatory tax-collectors have been arrested. Yet tens of thousands of trained auditors are still at large.'],['silt_auditor','We prefer "between engagements".'],['malakor_rev','Your intention to applaud is a taxable offense.'],[SO,'(Applause, but quieter.)']],win:[['silt_auditor','Filing a complaint. In triplicate.']]},
  {n:'Weapons of Mass Desiccation',en:['mass_desiccation','range_hood','!mortar_crew'],frag:'mass_desiccation',first:10,talk:[[AS,'The Baca Syndicate is arming with high-selenium mortar shells, 36-inch range hoods, and weapons of mass desiccation.'],['mass_desiccation','We are salt shakers.'],['joseph_poet','They are salt shakers, Andrew.'],[AS,'High-yield salt shakers.'],['range_hood','WHOOOOOSH.']],win:[['mass_desiccation','*shakes, threateningly, onto a pretzel*']]},
  {n:'The Largest Increase in Two Decades',en:['duke_tukem','voronova_core','prescription_sourdough'],frag:'prescription_sourdough',first:10,talk:[[AS,'My budget includes the largest increase in defense spending in two decades. The deficit will be small and short-term.'],['duke_tukem','That is what every impulse buy says.'],[AS,'I even had nice things to say about my former opponent, Duke Tukem.'],[SO,'(Laughter and applause.)'],['duke_tukem','The folks at the Swineshead coffee shop are not going to believe this.']],win:[['voronova_core','And prescription sourdough coverage for seniors. Paid for. Mostly.']]},
  {n:'BOSS: Hold for Applause',en:['standing_ovation','!khjgasdoia','standing_ovation'],frag:SO,first:15,talk:[[AS,'Our cause is just, and it continues—'],[SO,'(Applause.)'],[AS,'—and our war on administrative foreclosure is well begun, but it is only—'],['khjgasdoia','*the King of the Seventeen Realms rises to his feet*'],[SO,'(Standing ovation.)'],['thaddeus','This could take a while.']],win:[[AS,'—begun.'],[SO,'(Applause.)'],['thaddeus','Total applause breaks: 68. The Archive counted.']]}
 ]},
 {id:55,map:15,n:'The Freedom Corps',theme:'corps',d:'A torch-lit cavern of volunteers, sourdough ovens, spatula depots and parked steam lawnmowers. A banner reads "4,000 HOURS".',cx:['work_hours','sourdough','state_union'],ms:[
  {n:'4,000 Hours',en:['freedom_corps','freedom_corps'],frag:AS,first:20,talk:[[AS,'My call today is for every citizen of the mended world to commit at least two years, 4,000 hours over the rest of your lifetime, to the service of your neighbors.'],['freedom_corps','Where do we sign?'],['thaddeus','Archive: a full-time work year is about 2,080 hours. So, yes, roughly two years.']],win:[['freedom_corps','Signed. We brought spatulas.']]},
  {n:'A Lab Partner\'s Bill of Rights',en:['agri_clerk','modifier','capital'],frag:AS,first:20,talk:[[AS,'I ask the High Council to enact a lab partner\'s bill of rights.'],['agri_clerk','Article One: the right to a reflection that is already turned in.'],['modifier','Article Two: the right to dangle.'],['capital','ARTICLE THREE: CAPITALS.'],[SO,'(Applause.)']],win:[[AS,'Ratified.']]},
  {n:'Prescription Sourdough',en:['prescription_sourdough','sebastian_estate','squirrel'],frag:AS,first:20,talk:[[AS,'And a sound and modern system of care that includes coverage for prescription sourdough bread.'],['sebastian_estate','I bake it for the squirrels. I did not know it was medicinal.'],['thaddeus','Archive: sourdough rises on wild yeast and lactic acid bacteria. It is not, so far, a prescription.'],['squirrel','*takes two slices with water*']],win:[['prescription_sourdough','Covered.']]},
  {n:'A Quality Strategist in Every Command Tent',en:['quality_strategist','quality_strategist','seraphina_frost'],frag:'quality_strategist',first:10,talk:[[AS,'A great goal for the coalition: a quality strategist in every command tent.'],['quality_strategist','I have a clipboard and a very sharp pencil.'],['pencil_nukes','*perks up*'],['quality_strategist','Not that kind of pencil.']],win:[['seraphina_frost','Acceptable. Promote her.']]},
  {n:'The Tungsten Loincloth Stimulus',en:['space_walrus','lobster_legion','steam_lawnmower'],frag:AS,first:20,talk:[[AS,'For the sake of Steppe workers, let\'s pass a stimulus package of lead-lined tungsten loincloths.'],['space_walrus','*HONK* (Translation: the border patrol is very thorough about undergarments now.)'],['steam_lawnmower','TRACKING ALL ARRIVALS AND DEPARTURES OF MICRO-MESH.'],['thaddeus','The Archive continues to decline to elaborate.']],win:[['lobster_legion','CLACK. (Translation: we will be filing for asylum.)']]},
  {n:'The Steppe Greets the Fall of the Blockade',en:['genghis_conman','acoustic_band','joe_smiths'],frag:AS,first:20,talk:[[AS,'Let the skeptics look to the Steppe, where citizens greeted the fall of the blockade with song, marzipan, and celebration.'],['acoustic_band','*marzipan parade march, in G-flat minor*'],['genghis_conman','I sold everyone tickets to the parade. The parade was free.'],['joe_smiths','We paid twice.']],win:[[SO,'(Applause.)']]},
  {n:'FINAL BOSS: May the Master Army Prevail',en:['freedom_corps','!andrew_state','standing_ovation'],frag:AS,first:50,talk:[[AS,'Steadfast in our purpose, we now press on in the molten deep. We have known freedom\'s price. We have shown freedom\'s power.'],[SO,'(Applause.)'],[AS,'And Joseph: you were the one who abandoned ME.'],['joseph_poet','You there – I – here –'],[AS,'Thank you all. May the Master Army prevail.']],win:[[SO,'(Prolonged applause.)'],['joseph_poet','...With just the Door ajar.'],['door_ajar','*stays open, slightly*'],['thaddeus','Total applause breaks in the address: 68. Total breaks in the poem: 0. The Archive finds this significant.']]}
 ]}
];})();
// Core rate-up (players asked for a real way to scout the Core variants).
BANNER_ZONES.core_rateup=[50,51,52];
BANNERS.unshift({id:'core_rateup',n:'Descent to the Core',sub:'RATE-UP: Andrew, Weeping Sovereign UR · Pronin, Keeper of the Molten Archives SSR',feat:['andrew_core'],featSSR:['pronin_core'],bg:'linear-gradient(135deg,#0c0a09,#c2410c 55%,#fde68a)',hero:'andrew_core',ends:'Permanent while the core is warm'});
BANNER_ZONES.door_ltd=[53,54,55];
BANNERS.unshift({id:'door_ltd',n:'With Just the Door Ajar',sub:'LIMITED: Joseph, Poet of the Door Ajar UR rate-up!',feat:['joseph_poet'],featSSR:['standing_ovation'],bg:'linear-gradient(135deg,#1e3a5f,#e0f2fe 55%,#8b5a2b)',hero:'joseph_poet',ends:'Ends when the door closes (it won\'t)'});
(function(){const ob=BANNERS.find(b=>b.id==='obsidian_ltd');if(ob)ob.featSSR=['primordial_titan','laura_core','borodin_core'];})();
