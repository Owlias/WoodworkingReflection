// ===================== v18: "THE TWELVE MISSED TRAINS" + HOUSE VANCE (Joseph's 1:50 PM email) =====================
FACTIONS.vance={n:'House Vance',i:'☯',c:'#7c3aed',b3:{d:'+12% ATK & DEF',atk:.12,def:.12},b5:{d:'+20% ATK & DEF, +15 SPD',atk:.2,def:.2,spd:15}};
['lysandra','thaddeus','silas','vaelen_vance','reginald_vance','silas_constable','princess_trigrams','gaius_aeneas'].forEach(id=>FACTION_OF[id]='vance');

[
 {id:'princess_trigrams',n:'Princess Vance-of-the-Trigrams',t:'Daughter of Fu Xi and Dido · Founder of House Vance',r:'UR',e:'AX',role:'nuker',
  q:'Eight trigrams for the geometry. One ox hide, cut very thin, for the property line.',
  sk:{n:'The Eight Trigrams',cd:3,fx:[{k:'dmg',m:1.8,t:'all'},{k:'debuff',s:'def',a:.2,tr:2,t:'all'}]},
  _sk2:['One Ox Hide, Very Thin Strips',4,[{k:'shield',p:.22,t:'all'},{k:'delay',a:.2,t:'all'}]],
  _sk3:['Founding of the Bloodline',5,[{k:'dmg',m:2.5,t:'all',pierce:.3},{k:'buff',s:'atk',a:.25,tr:2,t:'all'},{k:'gauge',a:.2,t:'all'}]],
  pa:{n:'Ancestral Authority',d:'+20% ATK.',k:'atkUp',v:.2},cx:['fu_xi','dido_byrsa'],
  look:{body:'f',superglam:1,glam:1,skin:'#f7e3d2',hair:'#111827',hs:'long',bang:'hime',eye:'#d4a017',out:'#7f1d1d',out2:'#f2c94c',out3:'#1e3a8a',top:'gown',bottom:'longskirt',skirtC:'#7f1d1d',noSash:1,spots:1,spotC:'#f2c94c',
   legs:'#3f0d12',shoe:'#f2c94c',operaGloves:'#f8fafc',gloveTrim:'#f2c94c',beltC:'#f2c94c',chokerC:'#7f1d1d',gemC:'#16a34a',pose:'hip-hold',prop:'scepter',
   acc:['gemtiara','earrings','choker','halo','train','glitter','aura'],haloC:'#f2c94c',haloC2:'#7f1d1d',trainC:'#f2c94c',auraC:'#f59e0b',orbit:{kind:'trigram',n:8,r:.48,y:1.15,c:'#f2c94c'},mouth:'allure',brow:'calm'}},
 {id:'joseph_awake',n:'Joseph, the Strategist Returned',t:'Awake · Back in the Realm of Facts',r:'UR',e:'MN',role:'support',unlock:'Earn 150 ◆ in Region 43',
  q:'I am awake, Andrew. We inspect the Lithuaniator at dawn.',
  sk:{n:'Return of the Strategist',cd:3,fx:[{k:'buff',s:'atk',a:.25,tr:2,t:'all'},{k:'gauge',a:.2,t:'all'}]},
  _sk2:['Vault the Iron Gate',4,[{k:'cleanse'},{k:'shield',p:.22,t:'all'},{k:'cdr',n:1}]],
  _sk3:['The Twelfth Train',5,[{k:'dmg',m:2.3,t:'all'},{k:'stun',ch:.25,t:'all'},{k:'heal',p:.15,t:'all'}]],
  pa:{n:'Standard Euclidean Time',d:'+15% ATK, +10 SPD (in spirit).',k:'atkUp',v:.15},cx:['council_chalcedon'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'spiky',bang:'spiky',eye:'#ff2a4a',out:'#1f2937',out2:'#d4a017',out3:'#e5e7eb',top:'military',pants:'#111827',bottom:'pants',shoe:'#111',whiteGloves:1,sash:'#1e3a5f',pose:'hip-hold',prop:'stabilizer',
   acc:['mantle','greatcape','medals','aura'],mantleC:'#cbb994',capeC:'#1e3a5f',capeIn:'#7f1d1d',capeTrim:'#d4a017',auraC:'#fde68a',orbit:{kind:'mote',n:8,c:'#fde68a',c2:'#f59e0b'},mouth:'smile',brow:'calm'}},
 {id:'arch_prelate',n:'Arch-Prelate Ignatius Thorne',t:'Chief Inquisitor of Theological Geometry',r:'SSR',e:'AQ',role:'support',
  q:'A high-seas exorcism requires only salt. And confidence. Mostly confidence.',
  sk:{n:'Salt-Shaker Exorcism',cd:3,fx:[{k:'cleanse'},{k:'heal',p:.15,t:'all'}]},
  _sk2:['Inquisition of Theological Geometry',4,[{k:'silence',tr:2,ch:.5,t:'all'},{k:'debuff',s:'atk',a:.15,tr:2,t:'all'}]],
  pa:{n:'Solemn Vigil',d:'All allies regenerate 2% max HP per turn.',k:'teamRegen',v:.02},cx:['council_chalcedon'],
  look:{body:'old',skin:'#f1d9c4',hair:'#e5e7eb',hs:'short',bang:'swept',eye:'#0e7490',out:'#f8fafc',out2:'#d4a017',out3:'#7f1d1d',top:'robe',bottom:'longskirt',skirtC:'#f8fafc',shoe:'#7f1d1d',pose:'down-hold',prop:'salt',acc:['mitre','mustache','greatcape'],capeC:'#7f1d1d',capeIn:'#f8fafc',capeTrim:'#d4a017',mouth:'flat',brow:'calm'}},
 {id:'reginald_vance',n:'Master-at-Arms Reginald Vance',t:'Shouts Improper Betting Odds into the Mist',r:'SSR',e:'MN',role:'striker',
  q:'Twenty shillings says the train is late. Forty says you miss it anyway.',
  sk:{n:'Improper Odds',cd:3,fx:[{k:'dmg',m:.8,t:'rand',h:3},{k:'buff',s:'crit',a:.2,tr:2,t:'self'}]},
  _sk2:['Fourth-Round Arrangement',4,[{k:'dmg',m:1.7,t:'one',exec:1.5},{k:'steal',t:'one'}]],
  pa:{n:'House Always Wins',d:'+15% crit.',k:'crit',v:.15},cx:['kentucky_colonel'],
  look:{body:'m',skin:'#f3d9c4',hair:'#7c2d12',hs:'short',bang:'slick',eye:'#16a34a',out:'#14532d',out2:'#d4a017',out3:'#fef3c7',top:'suit',bottom:'pants',pants:'#1f2937',shoe:'#3b2414',pose:'hip-hold',prop:'walkingcane',acc:['tophat','monocle'],mouth:'grin',brow:'calm'}},
 {id:'silas_constable',n:'Constable Silas Vance',t:'Seventy-Two Pages of Procedural Rules',r:'SR',e:'ST',role:'tank',
  q:'Triplicated receipt, please. And a notarized certificate to wake up.',
  sk:{n:'Emergency Boarding Delay',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'},{k:'delay',a:.1,t:'all'}]},
  _sk2:['Cease-and-Desist Scroll',4,[{k:'silence',tr:2,t:'one'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]],
  pa:{n:'Iron Lantern',d:'+20% DEF.',k:'defUp',v:.2},cx:['dido_byrsa'],
  look:{body:'m',skin:'#efd6c2',hair:'#1f2937',hs:'short',bang:'side',eye:'#38bdf8',out:'#1e293b',out2:'#cbd5e1',top:'military',bottom:'pants',pants:'#0f172a',shoe:'#0b0b0b',pose:'down-hold',prop:'lantern',acc:['cap'],mouth:'flat',brow:'angry'}},
 {id:'gold_glove_automaton',n:'The Gold-Gloved Manganese Automaton',t:'Underground Subconscious Boxing Champion',r:'SR',e:'MN',role:'striker',
  q:'*CLANK* ROUND FOUR. AS ARRANGED.',
  sk:{n:'Sweeping Left Hook',cd:3,fx:[{k:'dmg',m:1.6,t:'one'},{k:'stun',ch:.4,t:'one'}]},
  _sk2:['Six-Round Flurry',4,[{k:'dmg',m:.55,t:'rand',h:4}]],
  pa:{n:'5.3% Manganese Chassis',d:'+15% DEF.',k:'defUp',v:.15},cx:['kentucky_colonel'],
  look:{body:'m',skin:'#9ca3af',hair:'#4b5563',hs:'short',bang:'buzz',eye:'#f59e0b',out:'#4b5563',out2:'#f2c94c',top:'armor',bottom:'shorts',pants:'#7f1d1d',legs:'#4b5563',shoe:'#7f1d1d',gloves:'#f2c94c',pose:'hold-hold',acc:['visor'],pauldrons:'both',plateC:'#4b5563',plateTrim:'#f2c94c',mouth:'flat',brow:'angry'}},
 {id:'twin_nephews',n:'Cuthbert & Barnaby Jr.',t:'Moderately-Evil Twin Nephews of a Fried-Chicken Colonel',r:'SR',e:'PS',role:'nuker',
  q:'Eleven secret herbs and spices. And a twelfth one. The evil one.',
  sk:{n:'Weaponized Culinary Alkahest',cd:3,fx:[{k:'dmg',m:1.1,t:'all'},{k:'dot',p:.05,tr:3,t:'all'}]},
  _sk2:['Predatory Commercial Lease',4,[{k:'steal',t:'one'},{k:'debuff',s:'def',a:.15,tr:2,t:'all'}]],
  pa:{n:'Only Moderately Evil',d:'+12% ATK.',k:'atkUp',v:.12},cx:['kentucky_colonel'],
  look:{body:'m',skin:'#f1d3bd',hair:'#a16207',hs:'short',bang:'side',eye:'#7c2d12',out:'#292524',out2:'#f97316',out3:'#fef3c7',top:'chef',bottom:'pants',pants:'#1c1917',shoe:'#0b0b0b',pose:'hip-hold',prop:'drumstick',acc:['multi','chef'],mouth:'smug',brow:'angry'}},
 {id:'gaius_aeneas',n:'Gaius Vance Aeneas',t:'Youngest, Unrecorded Son of Aeneas',r:'SR',e:'AX',role:'striker',
  q:'My father carried a city out of Troy. I mostly carry the paperwork.',
  sk:{n:'Flight from Troy',cd:3,fx:[{k:'dmg',m:1.5,t:'one',pierce:.3},{k:'buff',s:'spd',a:12,tr:2,t:'self'}]},
  _sk2:['Solar Bloodline',4,[{k:'dmg',m:.9,t:'all'},{k:'buff',s:'def',a:.15,tr:2,t:'all'}]],
  pa:{n:'Pious Resolve',d:'+12% crit.',k:'crit',v:.12},cx:['aeneas','jimmu'],
  look:{body:'m',skin:'#e7c4a5',hair:'#3b2414',hs:'short',bang:'messy',eye:'#b45309',out:'#b91c1c',out2:'#f2c94c',top:'armor',bottom:'shorts',pants:'#7f1d1d',legs:'#e7c4a5',boots:true,shoe:'#7c4a12',pose:'hip-hold',prop:'shield',acc:['laurel','greatcape'],capeC:'#b91c1c',capeIn:'#7f1d1d',capeTrim:'#f2c94c',pauldrons:'both',plateC:'#d4a017',plateTrim:'#b91c1c',mouth:'flat',brow:'calm'}},
 {id:'railway_conductor',n:'The Ethereal Railway Conductor',t:'Payment in Liquid Silver Only',r:'R',e:'AQ',role:'support',
  q:'Tickets, please. And a triplicated receipt for three missing leather sickles.',
  sk:{n:'Ticket Inspection',cd:3,fx:[{k:'debuff',s:'spd',a:15,tr:2,t:'all'}]},
  pa:{n:'Spectral',d:'+12% evade.',k:'evade',v:.12},cx:['council_chalcedon'],
  look:{body:'f',skin:'#dde8ee',hair:'#5b7f95',hs:'bob',bang:'full',eye:'#5eead4',out:'#1e3a5f',out2:'#d4a017',top:'military',bottom:'pants',pants:'#0f172a',shoe:'#0f172a',pose:'down-hold',prop:'book',acc:['cap'],mouth:'flat',brow:'calm'}},
 {id:'station_clock',n:'The Station Clock Tower',t:'Stuck Between 27:84 and Pentecost of 1904',r:'R',e:'GM',role:'tank',
  q:'TICK. TOCK. TWENTY-SEVEN EIGHTY-FOUR.',
  sk:{n:'Micro-Vortex Escapement',cd:3,fx:[{k:'taunt',tr:3},{k:'delay',a:.12,t:'all'}]},
  pa:{n:'Never Wound',d:'+15% DEF.',k:'defUp',v:.15},cx:['council_chalcedon'],
  look:{body:'m',skin:'#f5e9d7',hair:'#78350f',hs:'short',bang:'parted',eye:'#fbbf24',out:'#57534e',out2:'#fbbf24',out3:'#fef3c7',top:'coat',bottom:'pants',pants:'#292524',shoe:'#1c1917',pose:'down-down',prop:'watch',acc:['hexhalo'],mouth:'o',brow:'calm'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('joseph_awake');

Object.assign(CODEX,{
 council_chalcedon:{n:'The Council of Chalcedon',i:'⛪',f:'The real Council of Chalcedon met in AD 451 in Chalcedon, today the Kadıköy district of Istanbul. It was the fourth of the early church\'s ecumenical councils and is best known for its statement on the two natures of Christ. There was only one, and it did not rule on boxer briefs, peppermint or trains.'},
 fu_xi:{n:'Fu Xi and the Eight Trigrams',i:'☰',f:'Fu Xi is a legendary culture hero of ancient Chinese tradition, credited with inventing the eight trigrams (bagua): sets of three solid or broken lines that are the building blocks of the I Ching\'s 64 hexagrams. He is mythological, and had no known dealings with Carthage.'},
 dido_byrsa:{n:'Dido and the Ox Hide',i:'🐂',f:'In legend, Queen Dido founded Carthage after being offered only as much land as an ox hide could cover. She cut the hide into very thin strips and encircled a whole hill, the Byrsa. Mathematicians still call the problem of enclosing the most area with a fixed length of boundary "Dido\'s problem."'},
 aeneas:{n:'Aeneas',i:'🏛',f:'Aeneas is the Trojan hero who escapes the fall of Troy in Virgil\'s epic poem the Aeneid (written about 29–19 BC). Roman legend made him an ancestor of Romulus and Remus, and so of Rome itself. In the poem he has one son, Ascanius. No Gaius on record.'},
 jimmu:{n:'Emperor Jimmu',i:'☀',f:'Jimmu is the legendary first emperor of Japan. Tradition dates his accession to 660 BC, which Japan marks every February 11 as National Foundation Day. Historians regard him as a figure of myth rather than recorded history.'},
 kentucky_colonel:{n:'The Fried-Chicken Colonel',i:'🍗',f:'Harland Sanders began selling fried chicken at a roadside service station in Corbin, Kentucky, in the 1930s, and the first Kentucky Fried Chicken franchise opened in 1952. His "Colonel" title was honorary, given by the governor of Kentucky in 1935. The moderately-evil twin nephews are entirely made up.'},
 henry_castile:{n:'Henry IV of Castile',i:'👑',f:'Henry IV (1425–1474) was King of Castile in what is now Spain. His half-sister, Isabella I, succeeded him and went on to unite the crowns of Castile and Aragon with Ferdinand. He did not, as far as records show, ride a horse-drawn railbus with a bucket of goat milk.'}
});
FON.push(
 ['The real Council of Chalcedon met in AD 451.',1,'council_chalcedon'],
 ['There were three Councils of Chalcedon, the third held in a railway baggage claim.',0,'council_chalcedon'],
 ['Fu Xi is traditionally credited with the eight trigrams of the I Ching.',1,'fu_xi'],
 ['"Dido\'s problem" in mathematics is about enclosing the most area with a fixed boundary.',1,'dido_byrsa'],
 ['Virgil\'s Aeneid tells of Aeneas escaping the fall of Troy.',1,'aeneas'],
 ['Japan celebrates National Foundation Day on February 11.',1,'jimmu'],
 ['The first Kentucky Fried Chicken franchise opened in 1952.',1,'kentucky_colonel'],
 ['Harland Sanders earned the rank of colonel in the U.S. Army.',0,'kentucky_colonel'],
 ['Isabella I of Castile succeeded her half-brother, Henry IV.',1,'henry_castile']
);

const JA='joseph_awake',IG='arch_prelate',RV='reginald_vance',SC='silas_constable',JDZ='joseph_dreaming';
const V18_REGIONS=[
 {id:41,map:11,n:'The Subconscious Railway',theme:'station',d:'A fog-shrouded platform somewhere inside a sleeping mind. The trains run on a very strict schedule. They do not wait.',cx:['schleswig','sgr1900'],ms:[
  {n:'Train One: The Obsidian Locomotive',en:['railway_conductor','duck'],frag:'railway_conductor',first:10,talk:[[JDZ,'The stabilizer\'s chime became a train. An obsidian steam locomotive, belching peppermint smoke.'],[RV,'Twenty shillings says it leaves without you!'],['railway_conductor','Tickets, please. Payment in liquid silver. And a triplicated receipt for three missing leather sickles.'],[SC,'*holds an enormous iron lantern* Procedure is procedure.'],[JDZ,'I only have dried wells.']],win:[['railway_conductor','*whistle* The train has departed. Without you.'],[RV,'Pay up, everyone.']]},
  {n:'Train Two: The Manganese Express',en:['girder','agri_clerk','silas_constable'],frag:SC,first:10,talk:[['agri_clerk','Attention passengers: anyone attempting to wake up without a notarized certificate from the Provisional Rosemary Authority will be delayed.'],[SC,'Co-signed. In heavy black wax.'],[IG,'I supervised the girders personally. 5.3%. As is proper.'],[JDZ,'The doors... are closing in my face.']],win:[[RV,'Delays! I had money on delays!']]},
  {n:'Train Three: The Big Lad Phantom',en:['duck','duck','vaelen_vance'],frag:RV,first:10,talk:[['thaddeus','A phantom locomotive in Big Lad Japan livery, arriving at precisely 25:61.'],['duck','*five thousand rubber ducks singing 17th-century tulip litigation in G-flat minor*'],['vaelen_vance','Luggage check. You are carrying an illegal quantity of unsharpened colored pencils.'],[SC,'Ejected. Onto the wooden bleachers.']],win:[['vaelen_vance','Phased through your suitcase. It was very full of pencils.']]},
  {n:'Train Four: The Aerostat Train',en:['foreclosure_legion','foreclosure_legion','interest_mortar'],frag:RV,talk:[['laura_admiral','A pure-axion aerostat train, direct to the Vilnius opera house. Climb the ladder, Joseph!'],['lysandra','Take my hands. From the waking world.'],['foreclosure_legion','Compound-interest blockade, deployed across the rails.'],[SC,'Cease and desist!'],[RV,'Catch the towing cable!']],win:[['laura_admiral','Tariffs spiked. The train ascended. I am so sorry, Joseph.']]},
  {n:'Train Five: Forty Cattle Cars of Acorns',en:['squirrel_kit','mayo_jar','pi_bell'],frag:'station_clock',first:10,talk:[['station_clock','TICK. 27:84. TOCK. PENTECOST OF 1904.'],[IG,'Who forgot to wind the escapement?'],['railway_conductor','Passenger gates open once you recite the fifth digit of pi into this empty mayonnaise jar.'],['pi_bell','*ding*'],[RV,'Allow me to offer the engineer a promissory note. Entirely legitimate.']],win:[['mayo_jar','...ding... (echo)'],['squirrel_kit','The acorn train left without him!']]},
  {n:'Train Six: The Photocopied Question',en:['modifier','capital','agri_clerk'],frag:IG,first:10,talk:[[IG,'This train is made entirely of improperly photocopied pages of the Schleswig-Holstein question. I certify it illegible.'],[SC,'Structural integrity is compromised. Do not touch the paper door handle.'],['thaddeus','A single flat bed sheet from SGR 1900+14 has just landed on the roof.']],win:[[JDZ,'The engine has dissolved into a puddle of carbonated grapefruit juice.'],[RV,'*fishing with his walking cane* I can see the funnel.']]},
  {n:'BOSS: Train Seven, the Ghost Train of 1952',en:['teacups','!silas_constable','railway_conductor'],frag:SC,first:15,talk:[['thaddeus','A spectral train, driven by the ghost of the stoic cowboy, idles at the platform in perfect silence.'],[IG,'*conducting silent vespers in the corner*'],[SC,'EMERGENCY ORDER: your micro-mesh constitutes a non-Euclidean optical illusion. Boarding denied.'],[JDZ,'I can see the caboose!']],win:[['thaddeus','From the cab, one word: "Yup." The train pulls away into 1952. Its red lantern fades.'],[JDZ,'Seven trains. Seven.']]}
 ]},
 {id:42,map:11,n:'The Councils of Chalcedon',theme:'council',d:'Granite benches, procedural rules, and a mind on trial for missing too many trains.',cx:['council_chalcedon','henry_castile','chrysothrix'],ms:[
  {n:'Train Eight: The Medical Transport',en:['malakor_rev','foreclosure_legion'],frag:IG,talk:[['thaddeus','A medical train, loaded with magnetic butter-churners and self-lubricating gaiters.'],['malakor_rev','By dark parliamentary decree, your intention to wake up is a taxable offense.'],[SC,'Jurisdictional challenge!'],[IG,'*opens a pouch of glowing golden lichen* Ledger neutralized.']],win:[[JDZ,'And the caboose has already cleared the switchboard. Of course.']]},
  {n:'Train Nine: The Mortar Freight',en:['mortar_crew','mortar_crew','squirrel'],frag:RV,talk:[['mortar_crew','HIGH-DENSITY BRAZIL NUT MORTARS. COMING THROUGH. VERY FAST.'],[RV,'My hat! My favorite hat!'],[JDZ,'The draft pulled us sideways. Into a marmalade basin.']],win:[['thaddeus','The freight\'s tail-lights vanish into the tunnels under the Big Rapids library.']]},
  {n:'Train Ten: The Royal Railbus',en:['origami_flamingo','origami_flamingo','oat_trader'],frag:'railway_conductor',talk:[['thaddeus','A horse-drawn railbus, carrying a fifteenth-century King of Castile and a bucket of unpasteurized goat milk.'],[RV,'The 132-step Iberian citrus protocol? I can do it in three.'],['origami_flamingo','*ten thousand of us, in synchronized formation*'],[IG,'My ceremonial mule!']],win:[['thaddeus','The railbus detoured into a non-Euclidean turnip patch. Archive: Henry IV of Castile was a real king; his half-sister Isabella I succeeded him.']]},
  {n:'Train Eleven: The Baltic Express',en:['counter_miner','lithuaniator','candy_cane'],frag:'station_clock',talk:[['stabilizer','*the harmonious hum grows louder, drowning out the switchyards*'],[SC,'*kneels in reverence*'],[IG,'*also kneels*'],['volkov_chancellor','The Baltic Express. Pure-axion rods. Our banners. Get on, Joseph.'],[JDZ,'Leaping for the brass railing—'],['candy_cane','WILD BERRY CANDY CANE. NOT AN APPROVED LOCATION.']],win:[[JDZ,'*slips, tumbles onto cold linoleum* ...Eleven.']]},
  {n:'The Council of Chalcedon I',en:['arch_prelate','agri_clerk','librarian'],frag:IG,first:10,talk:[[IG,'As Chief Inquisitor of Theological Geometry, this council will now debate whether your condition is a dual nature of mind and mud.'],[SC,'*reads seventy-two pages of procedural rules at the door*'],[RV,'Raffle tickets! Get your commemorative raffle tickets!'],['thaddeus','Archive: the real Council of Chalcedon met once, in AD 451. It was about rather weightier matters.']],win:[[JDZ,'I surrender all rights to the continuous green of Lady Greensleeves.'],['greensleeves','Accepted.']]},
  {n:'The Council of Chalcedon II',en:['silas_constable','cucumber_notary','interest_mortar'],frag:SC,talk:[[SC,'This tribunal will determine whether missing twelve subconscious trains violates transit tariffs in seventeen dimensions.'],[IG,'I submit a formal indictment regarding non-Euclidean boxer briefs.'],[RV,'Objection! Also, salted butter? Fresh from the churner.']],win:[[SC,'Ruling: delays caused by unauthorized peppermint. Fine: three leather sickles.'],['sickle','Again?']]},
  {n:'BOSS: The Council of Chalcedon III',en:['silas_constable','!arch_prelate','reginald_vance'],frag:IG,first:15,talk:[['thaddeus','Convened hastily in the station\'s baggage claim by the Provisional Rosemary Authority.'],[IG,'The question before us: is the fourth herb, whose name is withheld pending litigation, of divine or purely temporal nature?'],[RV,'Three to one on "temporal"!'],[IG,'And missing eleven trains is extreme liturgical disobedience.']],win:[[JDZ,'I promise to deliver forty hand-polished acorns to Squirreltopia before the frost.'],[IG,'...Session dissolved.']]}
 ]},
 {id:43,map:11,n:'House Vance',theme:'vance',d:'One last bout, one last train, and the extremely long family tree that explains who has been running all of this.',cx:['fu_xi','dido_byrsa','aeneas','jimmu','kentucky_colonel'],ms:[
  {n:'The Underground Bout',en:['gold_glove_automaton','reginald_vance'],frag:JA,first:20,talk:[[RV,'Six rounds, under the bleachers. You versus the Gold-Gloved Manganese Automaton.'],['gold_glove_automaton','*CLANK* ROUND FOUR. AS ARRANGED.'],[RV,'I have bet our entire supply of dried wells on a fourth-round knockout. Against you.'],[SC,'*timekeeping*'],[IG,'*offering last rites from the corner before the bell*']],win:[[JDZ,'*takes a theatrical dive into carbonated grapefruit juice*'],[RV,'Perfect dive. The bookmakers are satisfied. Your dream debts are cleared!']]},
  {n:'The Twelfth Train: The Reality Express',en:['railway_conductor','station_clock','gravy_universe'],frag:JA,first:20,talk:[['thaddeus','The Reality Express. Running strictly on standard Euclidean time.'],[IG,'Guard of honor, assemble.'],['lysandra','Joseph. The water is cold. Come back.'],[JDZ,'I ignore every petition. Every audit. I vault the iron gate.']],win:[['thaddeus','The dreamscape shatters into graphite ash.'],[JA,'...Gray skies. Wet grass. Lysandra. And three Vances.'],[RV,'Collecting my winnings!']]},
  {n:'Princess Vance-of-the-Trigrams',en:['gaius_aeneas','!princess_trigrams','vaelen_vance'],frag:'princess_trigrams',first:20,talk:[[JA,'To understand why the Vances govern these trials, you must know the family tree.'],['princess_trigrams','My father, Fu Xi, drafted the eight trigrams. My mother, Queen Dido, founded a city with one ox hide, cut into very thin strips.'],['thaddeus','Archive: both are legends. Mathematicians still call the ox-hide puzzle "Dido\'s problem."'],['princess_trigrams','From them I inherited non-Euclidean geometry and a ruthless eye for property lines.']],win:[['princess_trigrams','The bloodline is founded. Every transit schedule descends from me.']]},
  {n:'Gaius Vance Aeneas',en:['gaius_aeneas','vaelen_vance','silas'],frag:JA,first:20,talk:[['gaius_aeneas','Youngest, unrecorded son of Aeneas, survivor of Troy.'],['thaddeus','Archive: in the Aeneid, Aeneas has one son, Ascanius. You are very unrecorded.'],['gaius_aeneas','I married into the line of Emperor Jimmu. Solar sovereignty. Imperial ironworks. Euclidean baselines.']],win:[['gaius_aeneas','Roman piety, Trojan resilience, Japanese solar sovereignty. Hence: railcars.']]},
  {n:'The Moderately-Evil Twin Nephews',en:['twin_nephews','foreclosure_legion'],frag:JA,first:20,talk:[['thaddeus','In the early twentieth century, the Vance matriarch married into a family of fried-chicken tycoons.'],['twin_nephews','Cuthbert. And Barnaby Jr. The moderately-evil twin nephews.'],['twin_nephews','Uncle perfected eleven secret herbs and spices. We perfected weaponized culinary alkahests.'],['thaddeus','Archive: the real fried-chicken colonel\'s title was honorary, from the governor of Kentucky. These nephews are invented.']],win:[['twin_nephews','Our peppermint-and-grease chemistry fuels Lecha\'s foreclosure engines. Allegedly. Moderately.']]},
  {n:'The Modern Vances',en:['reginald_vance','silas_constable','vaelen_vance'],frag:JA,first:20,talk:[[RV,'From Cuthbert: my gambling instinct and dark commercial vigor.'],[SC,'From Dido\'s ox hide and Jimmu\'s protocols: my love of triplicated receipts.'],['vaelen_vance','From Aeneas: precision. From Barnaby Jr.: warhead cuisine. Hence the pencil inspection.'],['lysandra','From Fu Xi: insight into the vacuum. I used it to hold Joseph\'s coordinates to this world.']],win:[['thaddeus','And so every missed train was governed by the millennia-spanning authority of House Vance.'],['thaddeus','...I am also a Vance. Nobody asked me to run a council.']]},
  {n:'FINAL BOSS: I Am Awake, Andrew',en:['reginald_vance','!joseph_awake','silas_constable'],frag:JA,first:50,talk:[[JA,'I am awake, Andrew. The sleeping draught is spent.'],[JA,'Show me the coalition is ready. Then we inspect the Lithuaniator.'],['andrew_cmd','Gladly.']],win:[[JA,'The true strategist of our age has returned to the realm of facts.'],[JA,'Tell Chancellor Volkov, Quartermaster Voronova and Grand Admiral Laura: we fortify the Baltic frontier and crush Lecha\'s ledgers. Once and for all.'],['volkov_chancellor','Welcome back, Strategist.'],['squirrel_kit','And the acorns?'],[JA,'Secured. All forty.']]}
 ]}
];
BANNER_ZONES.vance_ltd=[41,42,43];
BANNERS.unshift({id:'vance_ltd',n:'House Vance',sub:'LIMITED: Princess Vance-of-the-Trigrams UR rate-up!',feat:['princess_trigrams'],featSSR:['arch_prelate','reginald_vance'],bg:'linear-gradient(135deg,#7f1d1d,#f2c94c 50%,#4c1d95)',hero:'princess_trigrams',ends:'Ends when the twelfth train departs'});
