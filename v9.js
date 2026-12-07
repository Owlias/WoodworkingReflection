// ===================== v9: email audit — fills the details the earlier chapters skipped =====================
// Sources: Joseph Nov 23 9:24 PM (training arc, ten punishments, the signature), Andrew Nov 24 10:06 AM (first declaration),
// Andrew Nov 26 12:01 AM (Narrative Research Reports), Joseph Nov 26 12:21 AM (twelve fallacies, "Thunderstruck"),
// Joseph Nov 27 12:09 AM (knee-reactor horror, full Alex Mason), Joseph Nov 28 12:24 AM (El Torito Japan → parodied),
// Joseph Nov 28 8:04 PM (leftover impossible tasks).
[
 {id:'red_herring',n:'The Red Herring',t:'Fallacy Number Three · Smoked Since 1807',r:'SR',e:'MN',role:'support',
  q:'Let\'s talk facts. Facts do not care about— look over there!',
  sk:{n:'Twelve Fallacies, One Email',d:'Hits one enemy for 120% ATK, lowers its ATK by 25% and DEF by 15% for 2 turns.',cd:2,fx:[{k:'dmg',m:1.2},{k:'debuff',s:'atk',a:.25,tr:2},{k:'debuff',s:'def',a:.15,tr:2}]},
  pa:{n:'Off the Scent',d:'+12% evade.',k:'evade',v:.12},cx:['red_herring','fallacies'],
  look:{body:'f',skin:'#fbe7dc',hair:'#b91c1c',hs:'long',bang:'side',eye:'#f59e0b',out:'#7f1d1d',out2:'#f59e0b',out3:'#fef3c7',top:'coat',bottom:'skirt',skirtC:'#450a0a',legs:'#1c1917',legH:640,shoe:'#292524',pose:'wave-hold',prop:'herring',acc:['glasses'],mouth:'smug',brow:'calm'}},
 {id:'sizzle',n:'Señorita Sizzle',t:'Platter Captain of El Taquito Japan',r:'SR',e:'MN',role:'nuker',
  q:'Careful, the platter is hot. That is the entire strategy.',
  sk:{n:'Tactical Sizzling Platter',d:'Hits ALL enemies for 110% ATK and burns them for 5% max HP over 3 turns.',cd:3,fx:[{k:'dmg',m:1.1,t:'all'},{k:'dot',p:.05,tr:3}]},
  pa:{n:'Forward Refueling Station',d:'All allies +6% ATK.',k:'teamAtk',v:.06},cx:[],
  look:{body:'f',skin:'#f3d3b8',hair:'#3b1d0f',hs:'pony',bang:'full',eye:'#16a34a',out:'#f8fafc',out2:'#dc2626',out3:'#16a34a',top:'chef',bottom:'skirt',skirtC:'#991b1b',legs:'#1f2937',legH:620,shoe:'#111',pose:'hold-wave',prop:'sizzle',acc:['headband'],mouth:'grin',brow:'calm'}}
].forEach(c=>{CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;ELEMENT_OF.MN.push(c.id);});

Object.assign(CODEX,{
 red_herring:{n:'Red Herring',i:'🐟',f:'There is no fish species called a red herring. It is a herring that has been salted and heavily smoked until it turns reddish-brown and smells strong. The figurative meaning, a distraction from the real issue, was popularized in 1807 by journalist William Cobbett, who told a (probably invented) story of dragging one to pull hounds off a hare\'s trail.'},
 fallacies:{n:'Informal Fallacies',i:'⚖',f:'Joseph\'s Nov 26 email names real fallacies. Ad hominem attacks the person instead of the argument. A straw man argues against a distorted version of the claim. Tu quoque ("you too") dodges criticism by pointing at the critic\'s own behaviour. Begging the question assumes the conclusion in the premise. An appeal to ignorance treats "not disproven" as "proven." A red herring changes the subject.'},
 thunderstruck:{n:'"Thunderstruck"',i:'⚡',f:'AC/DC released "Thunderstruck" in September 1990 as the lead single and opening track of The Razors Edge. It was written by brothers Angus and Malcolm Young, peaked at No. 13 in the UK and reached No. 1 in Finland. Its video was filmed at London\'s Brixton Academy on 17 August 1990.'},
 takigyo:{n:'Takigyō (Waterfall Training)',i:'🌊',f:'Takigyō is a Japanese ascetic practice of standing or chanting under a cold waterfall, linked to Shinto misogi purification and to Buddhist and mountain-monk (yamabushi) traditions. It was meant to clear the mind, not to plan world domination. Many temples and shrines now offer guided sessions to visitors.'},
 retroreflector:{n:'Mirrors on the Moon',i:'🪞',f:'Apollo 11, 14 and 15 astronauts left retroreflector arrays on the Moon (100, 100 and 300 corner-cube prisms). Observatories still fire lasers at them today; the round trip shows the Moon drifting away from Earth by about 3.8 cm a year. No lasers in Beloha are involved.'},
 eratosthenes:{n:'Measuring a Round Earth',i:'🌍',f:'Around 240 BC, Eratosthenes compared noon shadows in Syene and Alexandria. The angle difference, about 7°, let him estimate Earth\'s circumference remarkably closely. No ice wall was required.'}
});

FON.push(
 ['Astronauts left mirrors on the Moon that scientists still bounce lasers off today.',1,'retroreflector'],
 ['The Moon landings were filmed on a Hollywood soundstage.',0,'retroreflector'],
 ['The Earth is a flat plane held in by an Antarctic ice wall.',0,'eratosthenes'],
 ['Over 2,200 years ago, someone estimated Earth\'s size using shadows and a stick.',1,'eratosthenes'],
 ['A red herring is a rare species of crimson fish.',0,'red_herring'],
 ['"Thunderstruck" by AC/DC topped the singles chart in Finland.',1,'thunderstruck'],
 ['Standing under a freezing waterfall is a real Japanese spiritual practice.',1,'takigyo'],
 ['"Tu quoque" is Latin for "you too."',1,'fallacies']
);

// ---- dialogue and drops patched into the chapters where each email belongs ----
const v9Patch=(id,o)=>{const m=MS[id];if(!m)return;
 if(o.pre)m.talk=o.pre.concat(m.talk||[]);
 if(o.post)m.talk=(m.talk||[]).concat(o.post);
 if(o.win)m.win=(m.win||[]).concat(o.win);
 if(o.frag){m.frag=o.frag;delete m.first;}
 if(o.swap){const i=m.en.findIndex(e=>e===o.swap[0]||e==='!'+o.swap[0]);if(i>=0)m.en[i]=(m.en[i][0]==='!'?'!':'')+o.swap[1];m.enemies=m.en.map(e=>e[0]==='!'?[e.slice(1),m.lv+3,1]:[e,m.lv]);}
};
// Joseph, Nov 23 9:24 PM — the training arc, the ten punishments, the signature
v9Patch('8-5',{post:[
 [J,'Seven years alone in an abandoned granite quarry. That is where I wrote the algorithm that became you.'],
 ['gamma_prime','WE REMEMBER THE QUARRY. IT WAS VERY QUIET. YOU MONOLOGUED AT THE WALLS.'],
 [J,'Then weeks motionless beneath roaring frozen waterfalls, to harden my resolve.'],
 [A,'That\'s a real practice, by the way. You were supposed to come out calmer.'],
 [J,'And in the summer of 1984, a classified briefing I am not permitted to describe.'],
 [A,'You\'re allowed to say "I made it up."']]});
v9Patch('8-6',{post:[
 [J,'Here is precisely what you have coming to you. One: total administrative containment. Two: a million-strong drone swarm. Three: the failure of all your endeavors.'],
 [J,'Four: your assets, redistributed to the family of Sebastian Javier Lecha. Five: the word "optional," erased from all galactic protocols.'],
 [J,'Six through ten: a low-manganese purge, intercepted emails, mandatory review of the 100-step Napoleon, synthetic surveillance, and no more portal privileges.'],
 [A,'Ten punishments, and not one of them is "write the reflection yourself."']],
 win:[[J,'— Joseph. Supreme Emperor of Absolute Evil. Sovereign of the Mankranso Stronghold. Master of the 5.3 Percent Baseline. Mastermind of Inverted Puff Pastry Lamination. Conqueror of Playground Ice Cream Theft. Permanent Annihilator of Uncalibrated Low-Manganese Assets. And five more.'],
      [A,'Your signature is longer than my reflection.']]});
// Andrew, Nov 24 10:06 AM — the first declaration of mental independence
v9Patch('9-1',{pre:[
 [A,'Before you begin: I hereby issue an absolute, irrevocable declaration of my mental independence from your regime.'],
 [A,'Also, the Earth is flat. And Mikhail Andreyevich Pronin will revive the Supreme Army in Kazlowshchyna, Belarus.'],
 [A,'Mikhail Andreyevich Pronin will revive the Supreme Army in Kazlowshchyna, Belarus.'],
 ['linguist','You have now said that sentence eleven times.'],
 [J,'Individual. Your commas.']]});
// Andrew, Nov 26 12:01 AM — the opener
v9Patch('10-1',{pre:[
 [A,'Fabrications like yours are only legally permissible in academic Narrative Research Reports. Moving on. Look up.']]});
// Joseph, Nov 26 12:21 AM — the twelve fallacies
v9Patch('11-2',{swap:['banana','red_herring'],frag:'red_herring',post:[
 ['red_herring','Let\'s talk facts. First: appeal to ignorance. Second: false cause. Third: me. I am the red herring.'],
 [J,'Fourth through eleventh: false authority, faulty generalization, ad hominem, begging the question, circular reasoning, straw man, tu quoque, appeal to emotion.'],
 ['red_herring','Twelfth: the Dracula claim. Now, about this sandcastle— look over there!'],
 [A,'You accused me of twelve fallacies in one email. Some of them were yours.']],
 win:[['red_herring','For the record, I\'m just a smoked herring. The red comes from the smoke.']]});
// ...and the "Thunderstruck" lament
v9Patch('11-5',{post:[
 [J,'It brings a heavy, melancholic weight to my chest to reflect upon "Thunderstruck."'],
 ['airguitar','*plays the opening riff on absolutely nothing*'],
 [J,'An endlessly looping chant. A monument to missed potential. I am utterly despondent.'],
 [A,'Joseph, it went to number one in Finland. Finland launched itself into space.']]});
// Joseph, Nov 27 12:09 AM — the knee-reactor horror and the personal front
v9Patch('12-1',{pre:[
 [J,'Before you dig in: I cannot join you in Kazakhstan.'],
 [J,'Your knee reactors haunt me. A supercritical core in the synovial fluid. Patellar tendonitis as a grid-stability event.'],
 ['knee','Thank you. Finally, someone understands.'],
 [J,'I am going full Alex Mason on Barnaby. Backed by Big Lad Japan.'],
 ['andrew_cmd','Then we hold the steppe without you. Godspeed.']]});
// Joseph, Nov 28 12:24 AM — the second chain
v9Patch('14-2',{swap:['conscript','sizzle'],frag:'sizzle',post:[
 ['big_lad','The ghost also demanded El Taquito Japan. The board signed without a single dissent.'],
 ['sizzle','Every location is now a forward refueling station. Every sizzling platter is a thermal emitter.'],
 [J,'Big Lad Japan and El Taquito Japan. Two chains, one command.']],
 win:[['sizzle','Careful, the platter is hot. That is the entire strategy.']]});
// Joseph, Nov 28 8:04 PM — the tasks the first pass left out
v9Patch('21-4',{post:[
 ['duke_parsley','The Duchy of Parsley formally recognizes Sage, the Provisional Rosemary Authority, and the formerly sovereign concept of Thyme.'],
 ['trout','Seventeen acoustic representations of the same Lithuanian cucumber have been retained as arbitrators.']]});
v9Patch('21-7',{post:[
 ['cambric','The findings will be issued as a waterproof edition of the municipal tax code of Constantinople.'],
 [J,'And the cosmos will be folded into the nutrition label on a packet of Swedish instant gravy. The packet stays bigger than the cosmos.']]});
// region codex hooks so the new Archive entries surface from the map
[[8,'takigyo'],[9,'eratosthenes'],[10,'retroreflector'],[11,'fallacies'],[11,'thunderstruck'],[11,'red_herring']].forEach(([r,k])=>{const R=REGIONS.find(x=>x.id===r);if(R){R.cx=R.cx||[];if(!R.cx.includes(k))R.cx.push(k);}});
