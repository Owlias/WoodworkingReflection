// ===================== v12: "THE EIGHTFOLD DENIAL" (Joseph's 7:11 PM email) =====================
// Loaded before story.js (regions) — abilities 2/3 are given as _sk2/_sk3 and expanded by v11.js.
[
 {id:'joseph_denier',n:'Joseph, Eightfold Denier',t:'Never Claimed, Never Sought, Never Accepted',r:'UR',e:'MN',role:'nuker',
  q:'I deny it. All of it. With pure-axion certainty and residual bubblegum.',
  sk:{n:'Parsley v. Everything Else',cd:3,fx:[{k:'dmg',m:1.9,t:'all'},{k:'debuff',s:'atk',a:.2,tr:2,t:'all'}]},
  _sk2:['Notarized in Liquid Rosemary',4,[{k:'silence',tr:1,ch:.5,t:'all'},{k:'shield',p:.25,t:'self'}]],
  _sk3:['Fine. I Did It. All of It.',5,[{k:'dmg',m:2.2,t:'all'},{k:'stun',ch:.25,t:'all'},{k:'delay',a:.2,t:'all'}]],
  pa:{n:'Eightfold Certified',d:'+18% ATK.',k:'atkUp',v:.18},cx:['icj','manganese_gahn','thai_555'],
  look:{body:'m',skin:'#f8dccb',hair:'#3a1f5c',hs:'short',bang:'messy',eye:'#ff2a4a',out:'#f8fafc',out2:'#16a34a',out3:'#ffffff',top:'suit',bottom:'pants',pants:'#e7e5e4',shoe:'#3b2414',pose:'hip-hold',prop:'book',acc:['herbcrown'],mouth:'smug',brow:'calm'}},
 {id:'andrew_cane',n:'Andrew, Candy Cane Smuggler',t:'Defier of the Immutable Laws of Misplacement',r:'UR',e:'PS',role:'striker',unlock:'Earn 150 ◆ in Region 28',
  q:'Strategic placement. Every single one.',
  sk:{n:'Forbidden Zone Relocation',cd:3,fx:[{k:'dmg',m:.8,t:'rand',h:4},{k:'steal',t:'one'}]},
  _sk2:['Unauthorized Bubblegum',4,[{k:'debuff',s:'spd',a:20,tr:2,t:'all'},{k:'delay',a:.25,t:'all'}]],
  _sk3:['Peppermint Continuum Collapse',5,[{k:'dmg',m:1.9,t:'all',pierce:.3},{k:'dot',p:.06,tr:3,t:'all'}]],
  pa:{n:'Fourth Approved Location',d:'+12% crit.',k:'crit',v:.12},cx:['candy_cane','bubblegum'],
  look:{body:'m',skin:'#f6d2b4',hair:'#5a3a22',hs:'short',bang:'messy',ahoge:1,eye:'#3b82f6',out:'#b91c1c',out2:'#ffffff',out3:'#fee2e2',top:'hoodie',bottom:'pants',pants:'#1f2937',shoe:'#f8fafc',pose:'wave-hold',prop:'cane',acc:['headband'],mouth:'grin',brow:'calm'}},
 {id:'bubblegum',n:'The Unexpected Bubblegum',t:'Present in Every Proceeding Since 1928',r:'SSR',e:'PS',role:'support',
  q:'*pop* ...Somehow also me.',
  sk:{n:'Somehow Also Contains Bubblegum',cd:3,fx:[{k:'debuff',s:'spd',a:20,tr:2,t:'all'},{k:'delay',a:.2,t:'all'}]},
  _sk2:['Pink Because It Was the Only Dye',4,[{k:'shield',p:.15,t:'all'},{k:'heal',p:.1,t:'all'}]],
  pa:{n:'Less Sticky Than Regular Gum',d:'All allies take 5% less damage.',k:'teamDR',v:.05},cx:['bubblegum'],
  look:{body:'f',skin:'#fff1f5',hair:'#f472b6',hs:'twin',bang:'full',eye:'#db2777',out:'#fbcfe8',out2:'#ec4899',out3:'#ffffff',top:'idol',bottom:'skirt',skirtC:'#f9a8d4',legs:'#fdf2f8',legH:620,shoe:'#ec4899',pose:'wave-hold',prop:'bubble',acc:['clip'],mouth:'o',brow:'calm'}},
 {id:'agri_clerk',n:'Clerk of Agricultural Syntax',t:'Classifier of Everything as Rosemary',r:'SR',e:'MN',role:'support',
  q:'Filed. Classified. Rosemary.',
  sk:{n:'Indefinite Cold Storage',cd:3,fx:[{k:'silence',tr:2,t:'one'},{k:'debuff',s:'atk',a:.15,tr:2,t:'one'}]},
  _sk2:['Reclassified as a Species of Rosemary',4,[{k:'cleanse'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]],
  pa:{n:'Docket Discipline',d:'+15% DEF.',k:'defUp',v:.15},cx:['icj'],
  look:{body:'f',skin:'#f3d9c4',hair:'#4d7c0f',hs:'bun',bang:'side',eye:'#65a30d',out:'#1f2937',out2:'#84cc16',out3:'#f8fafc',top:'suit',bottom:'longskirt',skirtC:'#1f2937',shoe:'#111827',pose:'down-hold',prop:'book',acc:['glasses'],mouth:'flat',brow:'calm'}},
 {id:'librarian',n:'Head Librarian of Dried Wells',t:'Big Rapids Free Lending Library · Shhh',r:'SR',e:'AQ',role:'support',
  q:'Three leather sickles. Due November 12th. Shhh.',
  sk:{n:'Overdue Since November 12th',cd:3,fx:[{k:'steal',t:'one'},{k:'debuff',s:'spd',a:15,tr:2,t:'one'}]},
  _sk2:['Shhh.',4,[{k:'silence',tr:1,ch:.4,t:'all'},{k:'heal',p:.08,t:'all'}]],
  pa:{n:'Open Seven Days a Week',d:'All allies regenerate 2% max HP per turn.',k:'teamRegen',v:.02},cx:['icj'],
  look:{body:'m',skin:'#eef2ff',hair:'#1e1b4b',hs:'short',bang:'slick',eye:'#a78bfa',out:'#312e81',out2:'#f0abfc',out3:'#e0e7ff',top:'coat',bottom:'pants',pants:'#1e1b4b',shoe:'#22d3ee',pose:'down-hold',prop:'book',acc:['neonhat','glasses'],mouth:'smug',brow:'calm'}},
 {id:'candy_cane',n:'Warden of the Candy Cane Order',t:'Keeper of the Three Approved Locations',r:'SR',e:'MN',role:'tank',
  q:'Once set down, a candy cane may be rediscovered in three places. Only three.',
  sk:{n:'Three Approved Locations',cd:3,fx:[{k:'taunt',tr:3},{k:'shield',p:.3,t:'self'},{k:'buff',s:'def',a:.2,tr:2,t:'all'}]},
  _sk2:['Emergency Peppermint Decree',4,[{k:'debuff',s:'atk',a:.2,tr:2,t:'all'},{k:'buff',s:'thorns',a:.2,tr:3,t:'self'}]],
  pa:{n:'Peppermint Continuum',d:'+20% DEF.',k:'defUp',v:.2},cx:['candy_cane'],
  look:{body:'f',skin:'#fff7f7',hair:'#ef4444',hs:'pony',bang:'hime',eye:'#16a34a',out:'#ffffff',out2:'#dc2626',out3:'#fee2e2',top:'uniform',bottom:'skirt',skirtC:'#dc2626',legs:'#ffffff',legH:600,shoe:'#dc2626',pose:'hip-hold',prop:'cane',acc:['cap'],mouth:'flat',brow:'angry'}},
 {id:'avocado_pit',n:'The Self-Aware Avocado Pit',t:'Approved Location #2 · Still Unripe',r:'R',e:'PS',role:'support',
  q:'I have achieved self-awareness. Please do not pick me.',
  sk:{n:'A Revised Critical Edition of Grace',cd:3,fx:[{k:'heal',p:.15,t:'all'},{k:'cleanse'}]},
  pa:{n:'Ripens Only After Picking',d:'+10% DEF.',k:'defUp',v:.1},cx:['avocado'],
  look:{body:'kid',skin:'#f1e0c8',hair:'#7c4a12',hs:'bob',bang:'full',eye:'#4d7c0f',out:'#3f6212',out2:'#a3e635',out3:'#ecfccb',top:'hoodie',bottom:'shorts',pants:'#365314',shoe:'#7c4a12',pose:'down-hold',prop:'book',acc:[],mouth:'o',brow:'calm'}},
 {id:'crumbs',n:'The Three Crumbs',t:'Of a Certain Historic Ham Sandwich',r:'R',e:'PS',role:'striker',
  q:'We destabilized the entire Eastern seaboard. Mildly. Almost charmingly.',
  sk:{n:'A Mild, Almost Charming Footnote',cd:2,fx:[{k:'dmg',m:.6,t:'rand',h:3}]},
  pa:{n:'At Least Three',d:'+10 SPD.',k:'spdUp',v:10},cx:['sandwich'],
  look:{body:'kid',skin:'#fde7c8',hair:'#d4a373',hs:'bob',bang:'full',eye:'#92400e',out:'#fef3c7',out2:'#d4a373',out3:'#fff',top:'sweater',bottom:'shorts',pants:'#b45309',shoe:'#92400e',pose:'wave-hold',acc:['multi'],mouth:'grin',brow:'calm'}},
 {id:'grandfather_clock',n:'The Grandfather Clock That Never Existed',t:'Falling Sideways at Four Meters per Second',r:'R',e:'GM',role:'tank',
  q:'TICK. (sideways) ...I was never here.',
  sk:{n:'Residual Gravitational Echo',cd:3,fx:[{k:'delay',a:.15,t:'all'},{k:'shield',p:.2,t:'self'}]},
  pa:{n:'Never Existed',d:'+12% evade.',k:'evade',v:.12},cx:['sandwich'],
  look:{body:'m',ghost:1,skin:'#f5e9d7',hair:'#78350f',hs:'short',bang:'parted',eye:'#fbbf24',out:'#78350f',out2:'#fbbf24',out3:'#fef3c7',top:'coat',bottom:'pants',pants:'#451a03',shoe:'#1c1917',pose:'down-down',prop:'watch',acc:[],mouth:'flat',brow:'sad'}}
].forEach(c=>{c.sk.d=c.sk.d||'';CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);});
UNLOCKS.push('andrew_cane');

Object.assign(CODEX,{
 manganese_gahn:{n:'Who Discovered Manganese',i:'⚗',f:'Manganese was recognized as an element in 1774 by Swedish chemist Carl Wilhelm Scheele, and isolated as a metal that same year by his colleague Johan Gottlieb Gahn, who heated the mineral pyrolusite with charcoal. Not in 1847. Not inside a drop of dew. Nobody owns it.'},
 bubblegum:{n:'Why Bubble Gum Is Pink',i:'🫧',f:'In 1928, Walter Diemer, a 23-year-old accountant at the Fleer gum company in Philadelphia, mixed the first commercially successful bubble gum (Dubble Bubble). It was less sticky than ordinary gum and could be blown into bubbles. He colored it pink because pink was the only food coloring in the factory, and most bubble gum has been pink ever since.'},
 candy_cane:{n:'Candy Canes',i:'🍬',f:'A popular story says a choirmaster at Cologne Cathedral handed out bent sugar sticks around 1670, but there is no solid evidence for it. Christmas cards from before 1900 show plain white canes; red stripes show up in the early 1900s. In the 1950s Father Gregory Keller, brother-in-law of Georgia candy maker Bob McCormack, invented a machine that bent and cut canes automatically. There are no laws of candy-cane misplacement.'},
 avocado:{n:'Avocados Ripen Off the Tree',i:'🥑',f:'Avocados mature on the tree but do not ripen there. They only soften after being picked, which is why growers can "store" fruit on the tree for months. A paper bag (with a banana) speeds things up, because the trapped ethylene gas triggers ripening. No pit has been confirmed self-aware.'},
 sandwich:{n:'The Word "Sandwich"',i:'🥪',f:'The earliest known written use of "sandwich" for meat between bread is in historian Edward Gibbon\'s journal in 1762, describing a London club. The food is named after John Montagu, 4th Earl of Sandwich, though the famous story that he invented it to keep playing cards comes from later gossip. People obviously ate food between bread long before.'},
 thai_555:{n:'Laughing in Numbers',i:'😂',f:'In Thai, the number five is pronounced "ha" (ห้า), so people type 555 to laugh online, and more fives means a bigger laugh. In Chinese, 555 can mean the opposite: "wu wu wu" sounds like crying.'},
 icj:{n:'The International Court of Justice',i:'⚖',f:'The ICJ is the main court of the United Nations, set up in 1945 and seated in the Peace Palace in The Hague, Netherlands. Its 15 judges settle disputes between countries, not between herbs. There is no case called "Parsley v. Everything Else."'}
});
FON.push(
 ['Manganese was first isolated as a metal in Sweden in 1774.',1,'manganese_gahn'],
 ['The first atom of manganese was synthesized in 1847 inside a single drop of dew.',0,'manganese_gahn'],
 ['Most bubble gum is pink because pink was the only food coloring in the factory in 1928.',1,'bubblegum'],
 ['Red-and-white striped candy canes date back to ancient Rome.',0,'candy_cane'],
 ['A candy cane, once set down, may legally be found in only three approved locations.',0,'candy_cane'],
 ['Avocados do not ripen on the tree; they ripen after being picked.',1,'avocado'],
 ['The word "sandwich" first shows up in writing in 1762.',1,'sandwich'],
 ['In Thai, typing "555" means you are laughing.',1,'thai_555'],
 ['The International Court of Justice sits in The Hague.',1,'icj'],
 ['The International Court of Justice is currently hearing "Parsley v. Everything Else."',0,'icj']
);

const JD='joseph_denier',ACANE='andrew_cane';
const V12_REGIONS=[
 {id:26,map:6,n:'Parsley v. Everything Else',theme:'court',d:'Joseph has written back. He denies it. All of it. The court of agricultural syntax is in session.',cx:['icj','manganese_gahn','bubblegum'],ms:[
  {n:'Never Claimed, Never Sought',en:['agri_clerk','neon_hat'],frag:'agri_clerk',first:15,talk:[[JD,'I write to you not as the Supreme Emperor of Absolute Evil. A title I never claimed, never sought and never accepted.'],['andrew_cmd','You signed it. It was eleven titles long.'],['agri_clerk','That title was revoked by the Permanent Secretariat of the Unnamed Fourth Herb. Before the invention of titles.']],win:[['agri_clerk','Objection noted. Filed under: rosemary.']]},
  {n:'Docket: Parsley v. Everything Else',en:['agri_clerk','sage','rosemary'],frag:'agri_clerk',talk:[['agri_clerk','Barnaby\'s nonexistence: notarized in liquid rosemary, countersigned by seventeen acoustic Lithuanian cucumbers.'],['andrew_cmd','Filed where?'],['agri_clerk','The International Court of Justice. Docket "Parsley v. Everything Else." It also contains bubblegum.'],['bubblegum','*pop*']],win:[['andrew_cmd','Why does everything contain bubblegum?'],['bubblegum','Since 1928.']]},
  {n:'A Decorative Metaphor',en:['brazil_nut','ebalia','barnaby_lagoon'],frag:'bubblegum',first:10,talk:[[JD,'I invented the concept of "stingray" as a decorative metaphor for a particularly stubborn Brazil nut.'],['brazil_nut','Hey.'],['barnaby_lagoon','*blub* (I am a real animal)'],['thaddeus','The archive disagrees. Stingrays are a great deal older than metaphors.']],win:[['bubblegum','He says the species only existed because you misread the nut complaint. While chewing me.']]},
  {n:'A Clock That Never Existed',en:['grandfather_clock','thyme_h','neon_hat'],frag:'grandfather_clock',first:10,talk:[['andrew_cmd','We mapped your coordinates, Joseph.'],[JD,'You mapped the gravitational echo of a single sideways-falling grandfather clock. It never existed.'],['grandfather_clock','TICK. (sideways)']],win:[['grandfather_clock','...I was never here.'],['thyme_h','Then whose unlicensed hours are these?']]},
  {n:'Axions in Leather Shoes',en:['maple_axion','maple_axion','sickle'],frag:'grandfather_clock',talk:[[JD,'Your "energy signatures" are the heat of maple-flavored axions being eaten out of leather shoes.'],['maple_axion','Honestly? Accurate.'],['andrew_cmd','And the hydro-telepathic pipelines?'],[JD,'An accordion that has played itself backwards since Pentecost of 1904.']],win:[['maple_axion','Snack break over. Shoe returned.']]},
  {n:'I Never Hoarded Manganese',en:['girder','girder','agri_clerk'],frag:'bubblegum',talk:[[JD,'I never hoarded manganese. I am its original discoverer and sole legal owner. I synthesized the first atom in 1847, inside a drop of dew.'],['dewdrop','He did listen to jazz inside me. It was not 1847.'],['thaddeus','Archive: manganese was isolated in 1774 by Johan Gottlieb Gahn, in Sweden.'],['girder','So... who owns the girders?']],win:[[JD,'Trademark pending.']]},
  {n:'BOSS: The Eightfold Denial',en:['agri_clerk','!joseph_denier','bubblegum'],frag:JD,first:20,talk:[[JD,'Barnaby is dead. Barnaby remains eightfold dead.'],['andrew_cmd','Then why does the bunker under Big Rapids keep attendance logs?'],[JD,'Because it is a LIBRARY, Andrew.']],win:[[JD,'Any further claims will be referred to the Department of Agricultural Syntax.'],['agri_clerk','Already classified. Rosemary. Indefinite cold storage.']]}
 ]},
 {id:27,map:6,n:'The Free Lending Library of Dried Wells',theme:'library',d:'The Big Rapids Bunker has a new sign out front. Its staff are very insistent that you be quiet.',cx:['manganese_gahn','icj'],ms:[
  {n:'Open Seven Days a Week',en:['librarian','neon_hat'],frag:'librarian',first:15,talk:[['librarian','Welcome to the Big Rapids Free Lending Library of Dried Wells and Discontinued Green.'],['andrew_cmd','This is the bunker.'],['librarian','This is a LIBRARY. Shhh.']],win:[['librarian','Please sign the attendance log on your way in.']]},
  {n:'Overdue Since November 12th',en:['librarian','sickle','sickle'],frag:'librarian',talk:[['librarian','Our records show you checked out three leather sickles and the municipal tax code of Constantinople on November 12th.'],['andrew_cmd','The thread did not start until November 20th.'],['sickle','And yet. He never returned us.']],win:[['andrew_cmd','Fine. Here are your sickles.'],['bubblegum','And me. He left me in the returns slot.']]},
  {n:'Founded in 1187',en:['big_lad','sizzle','oat_trader'],frag:'sizzle',talk:[[JD,'Big Lad Japan and El Taquito Japan were founded by me in 1187, as a joint culinary-military venture.'],['big_lad','WE WERE FOUNDED IN... (checks notes) ...THE TWENTIETH CENTURY.'],['sizzle','Both chains have been returned to their boards. With a complimentary packet of Swedish instant gravy.']],win:[['sizzle','Big enough to contain the cosmos. And one stick of bubblegum.']]},
  {n:'A Stoic Accountant',en:['oat_trader','podcaster','neon_hat'],frag:'librarian',talk:[[JD,'The ghost of the stoic cowboy has been on my payroll since 1952. He files my interdimensional taxes from an apartment in Beloha.'],['oat_trader','Paid in what?'],[JD,'Dried wells.'],['oat_trader','Dried wells are down two percent this morning.']],win:[['oat_trader','Shorting every well on the Nordic exchange.']]},
  {n:'Plain White Cotton',en:['teacups','origami_flamingo','cambric'],frag:'bubblegum',talk:[[JD,'For the historical record: I have never once worn breathable micro-mesh.'],['higgs_josephs','We were literally there. All five of us.'],[JD,'An optical illusion. Sideways gravity plus oat-milk futures. I prefer plain white cotton from the Duchy of Parsley.'],['duke_parsley','Lightly scented with bubblegum. Our best seller.']],win:[['cambric','At least I have no seam to argue about.']]},
  {n:'The Honor Guard Stands Down',en:['silas','cassian','thaddeus'],frag:'librarian',talk:[[JD,'The five Higgs-bound entities were never hiding stockpiles. They were an honor guard.'],['cassian','An honor guard for what?'],[JD,'Barnaby\'s absence, divided by itself.'],['vacancy','...Present. Mathematically.']],win:[['pronin','If the tundra is truly safe, the Supreme Army may stand down. I will keep one eye open.']]},
  {n:'BOSS: The Head Librarian',en:['neon_hat','!librarian','sickle'],frag:'librarian',first:15,talk:[['librarian','Late fees. Three leather sickles, one tax code, and an unlicensed photocopy of the concept of "ongoing threat."'],['andrew_cmd','That one was a photocopy of a photocopy.'],['librarian','Then the fee doubles. Shhh.']],win:[['librarian','Account settled. Library card reinstated. Please stop bringing bubblegum into the stacks.']]}
 ]},
 {id:28,map:6,n:'The Candy Cane Order',theme:'peppermint',d:'Andrew stands accused of the most egregious offense in the entire correspondence. It involves peppermint.',cx:['candy_cane','avocado','sandwich','thai_555'],ms:[
  {n:'The Immutable Laws of Misplacement',en:['candy_cane','agri_clerk'],frag:ACANE,first:20,talk:[['candy_cane','A candy cane, once set down, may be rediscovered in only three approved locations.'],['agri_clerk','One: the exact center of a geographically unlicensed tablespoon.'],['candy_cane','Two: inside an unripe avocado whose pit is self-aware. Three: between the words "machine wash" and "cold."'],[ACANE,'And if it turns up anywhere else?'],['candy_cane','Then it is open rebellion.']],win:[[ACANE,'Then I am a rebel. With a sweet tooth.']]},
  {n:'Approved Location Two',en:['avocado_pit','avocado_pit','candy_cane'],frag:ACANE,first:20,talk:[['avocado_pit','I have achieved self-awareness. I am also still unripe.'],[ACANE,'Avocados only ripen after they are picked.'],['avocado_pit','Then nobody pick me. I am busy writing a revised critical edition of grace.']],win:[['avocado_pit','Chapter one: please do not put candy canes in me.']]},
  {n:'Forbidden Zones',en:['candy_cane','duck','telepath'],frag:ACANE,first:20,talk:[['candy_cane','Candy canes found inside the Scarborough Fair petitions. Inside the Mankranso transducers. Inside the concept of Barnaby\'s eighth death.'],[ACANE,'Those were strategic placements.'],['candy_cane','The peppermint continuum is destabilizing!']],win:[[ACANE,'For the record, the red stripes only date to around 1900. Your "immutable" laws are younger than the kazoo.']]},
  {n:'Mint-Flavored Singularity',en:['maple_axion','candy_cane','bubblegum'],frag:ACANE,first:20,talk:[['agri_clerk','Emergency decree! The sugar crystals are collapsing into a singularity of mint-flavored axions.'],['bubblegum','Mixed with me.'],['lysandra','The vacuum expectation value now smells like peppermint.']],win:[['lysandra','Continuum stabilized. Mostly.']]},
  {n:'Three Crumbs',en:['crumbs','crumbs','crumbs'],frag:'crumbs',first:10,talk:[[JD,'None of this approaches the magnitude of a certain historic ham sandwich that left at least three crumbs.'],['crumbs','We destabilized agricultural syntax across the entire Eastern seaboard.'],['agri_clerk','Six subjective months of emergency session.'],['thaddeus','Archive note: "sandwich" first appears in writing in 1762.']],win:[['crumbs','A mild, almost charming footnote.']]},
  {n:'An Unopened Packet of Rosemary',en:['rosemary','grandfather_clock','podcaster'],frag:ACANE,first:20,talk:[[JD,'This entire correspondence takes place inside a packet of rosemary I sealed in 1637, during the Haarlem tulip auctions.'],['podcaster','Episode 1637. Our most requested.'],[ACANE,'Then who has been reading it?'],[JD,'A translation of a translation of a translation. That was never written.']],win:[['rosemary','It still contains bubblegum.']]},
  {n:'FINAL BOSS: Fine. I Did It.',en:['candy_cane','!joseph_denier','bubblegum'],frag:ACANE,first:50,talk:[[JD,'I am not the guardian of Barnaby. I am the reason there is no Barnaby left to guard.'],[ACANE,'Joseph.'],[JD,'The woodworking reflection is finished. The war is finished. Barnaby is finished.'],[JD,'...P.S. Fine. I did it. All of it.'],[ACANE,'I KNEW it.']],win:[[JD,'Hahahahahahahahahahahahahahahahahahahaha.'],[ACANE,'Is that a confession or a laugh?'],[JD,'Hahahahahahaha. Yes.'],['thaddeus','Archive note: in Thai, the number five is pronounced "ha," so people type 555 to laugh.'],[ACANE,'...555.'],[JD,'5555555555555555555555555.']]}
 ]}
];
BANNER_ZONES.denial_ltd=[26,27,28];
BANNERS.unshift({id:'denial_ltd',n:'Parsley v. Everything Else',sub:'LIMITED: Eightfold Denier Joseph UR rate-up!',feat:['joseph_denier'],featSSR:['bubblegum','the_article'],bg:'linear-gradient(135deg,#14532d,#16a34a 45%,#f9a8d4)',hero:'joseph_denier',ends:'Ends when the litigation never occurs'});
