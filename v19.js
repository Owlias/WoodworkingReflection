// ===================== v19: the Ghost of the Stoic Cowboy (R, secretly broken support with a nasty drawback) =====================
// Loaded after story.js: adds the unit and retro-fits him into the missions where the emails mention him.
(function(){
 const c={id:'cowboy_ghost',n:'The Ghost of the Stoic Cowboy',t:'Chief Auditor of All Resurrections · Four-Bedroom in Beloha',r:'R',e:'MN',role:'support',
  q:'Yup.',
  sk:{n:'Yup.',cd:2,d:'Fills ALL allies\' turn wheels by 50%, cleanses them, shields ALL allies for 25% max HP, gives ALL allies +30% ATK for 2 turns, and cuts every other ally\'s cooldowns by 1. BUT: 35% of the time he says "Nope." instead, wiping every ally\'s buffs and shields and pushing their turn wheels back 30%.',
   fx:[{k:'gauge',a:.5,t:'all'},{k:'cleanse'},{k:'shield',p:.25,t:'all'},{k:'buff',s:'atk',a:.3,tr:2,t:'all'},{k:'cdr',n:1}]},
  pa:{n:'Already There When You Arrive',d:'Starts every battle with "Yup." ready and his turn wheel 60% full. (Very low HP. He is a ghost.)',k:'firstStrike',v:0},cx:['echo_cooper'],
  look:{body:'m',ghost:1,skin:'#e7dccb',hair:'#6b4f3a',hs:'short',bang:'side',eye:'#94a3b8',out:'#a8a29e',out2:'#78350f',out3:'#f5f5f4',top:'coat',bottom:'pants',pants:'#57534e',shoe:'#3b2414',
   pose:'down-hold',prop:'book',acc:['stetson','collar'],mouth:'flat',brow:'calm'}};
 c.sks=[c.sk];CHARS.push(c);CH[c.id]=c;LOOKS[c.id]=c.look;(ELEMENT_OF[c.e]||[]).push(c.id);
 const GH='cowboy_ghost',byName=n=>MISSIONS.find(m=>m.n===n);
 const swapEnemy=(m,from,to)=>{const i=m.en.indexOf(from);if(i<0)return;m.en[i]=to;m.enemies[i]=[to,m.lv];};
 const ins=(arr,after,lines)=>{const i=arr.findIndex(l=>l[1].includes(after));arr.splice(i<0?arr.length:i+1,0,...lines);};
 // Map 5: Andrew claims he was a hologram
 let m=byName('A Hologram in Spurs');if(m){ins(m.talk,'hologram, broadcast from Mankranso',[[GH,'Nope.']]);}
 // Map 6: the stoic accountant (his fragments drop here)
 m=byName('A Stoic Accountant');if(m){swapEnemy(m,'neon_hat',GH);m.frag=GH;m.first=10;ins(m.talk,'from an apartment in Beloha',[[GH,'Yup.']]);m.win.push([GH,'*files the paperwork* ...Yup.']);}
 // Map 8: "Yup." / "Nope." in person, plus the high-noon notice
 m=byName('Yup.');if(m){swapEnemy(m,'neon_hat',GH);const i=m.talk.findIndex(l=>l[1].includes('In full'));if(i>=0)m.talk.splice(i,1,[GH,'Yup.'],[GH,'...Nope.']);
  m.win.push([GH,'High noon. Swineshead.'],['thaddeus','Under a municipal ordinance of 1216, high noon in Swineshead falls at 25:61.']);}
 m=byName('Fell Right Out of His Chair');if(m)m.win.push([GH,'*closes the ledger with a deafening thud*']);
 // Map 11: he drives the ghost train
 m=byName('BOSS: Train Seven, the Ghost Train of 1952');if(m){swapEnemy(m,'teacups',GH);ins(m.talk,'idles at the platform',[[GH,'*tips hat*']]);
  const w=m.win.findIndex(l=>l[1].includes('From the cab'));if(w>=0)m.win.splice(w,1,[GH,'Yup.'],['thaddeus','The train pulls away into 1952. Its red lantern fades.']);}
})();
