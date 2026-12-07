// ===================== v16: special models for each arc's main characters =====================
// Real friends (Joseph, Andrew, Sebastian) and historical Pronin get EPIC hero/villain regalia (never glam).
// Fictional heroines (Barnaby, Lysandra, Chancellor Volkov) get the glam/superglam treatment.
const SPECIAL_MODELS=['joseph_emp','andrew_ins','barnaby','andrew_cmd','higgs_josephs','pronin','joseph_supreme','volkov_chancellor','lysandra','dark_lecha'];

// --- Intro ---
Object.assign(LOOKS.joseph_emp,{top:'military',whiteGloves:1,sash:'#b91c1c',acc:['greatcape','imperialcrown','medals','aura'],
  capeC:'#5b0f1f',capeIn:'#2a0a12',capeTrim:'#d4a017',ermine:1,pauldrons:'both',plateC:'#2a2140',plateTrim:'#d4a017',gemC:'#ff2a4a',auraC:'#a21caf'});
Object.assign(LOOKS.andrew_ins,{top:'coat',out:'#1f2937',out2:'#43ff8e',out3:'#111827',pants:'#111827',gloves:'#111827',pose:'hip-hold',
  acc:['headband','greatcape','aura'],capeC:'#14532d',capeIn:'#052e16',capeTrim:'#43ff8e',tatter:1,pauldrons:'L',plateC:'#334155',plateTrim:'#43ff8e',gemC:'#43ff8e',auraC:'#43ff8e'});

// --- Barnaby Wars Pt 1 ---
Object.assign(LOOKS.barnaby,{body:'f',superglam:1,glam:1,top:'gown',bottom:'longskirt',skirtC:'#0a3f5e',noSash:1,spots:1,spotC:'#00ffd5',legs:'#072a40',shoe:'#4fe0ff',
  operaGloves:'#072a40',gloveTrim:'#4fe0ff',acc:['rayhood','raywings','raytail','earrings','choker','glitter','aura'],wingC:'#0a3f5e',wingEdge:'#4fe0ff',gemC:'#00ffd5',chokerC:'#072a40',beltC:'#4fe0ff',
  auraC:'#22d3ee',orbit:{kind:'bubble',n:12,c:'#bdf3ff',y:1.05},prop:'trident',pose:'hip-hold',mouth:'smug',brow:'calm'});
Object.assign(LOOKS.andrew_cmd,{acc:['ushanka','epaulettes','medals','mantle','greatcape','aura'],mantleC:'#cbb994',capeC:'#3f5233',capeIn:'#7f1d1d',capeTrim:'#c9a44c',
  sash:'#b91c1c',gloves:'#2b1d12',auraC:'#fde68a'});
Object.assign(LOOKS.higgs_josephs,{acc:['multi','aura','halo','greatcape','cuirass'],pauldrons:'both',plateC:'#4c1d95',plateTrim:'#f0abfc',gemC:'#fff36b',haloC:'#f0abfc',haloC2:'#fff36b',
  capeC:'#2e1065',capeIn:'#7c3aed',capeTrim:'#fff36b',auraC:'#a855f7',orbit:{kind:'mote',n:14,c:'#f0abfc',c2:'#fff36b'}});

// --- Barnaby Wars Pt 2 (The Great Betrayal) --- (Pronin's look is finalised in v10.js; this adds regalia on top)
Object.assign(LOOKS.pronin,{acc:['starcap','medals','epaulettes','mantle','greatcape','aura'],mantleC:'#5b4636',capeC:'#3e4a2c',capeIn:'#b91c1c',capeTrim:'#d4a017',auraC:'#fde68a',gloves:'#3b2b1f'});
Object.assign(LOOKS.joseph_supreme,{top:'armor',out:'#1f1f2e',out2:'#b91c1c',pants:'#111118',gloves:'#111111',acc:['darkcrown','greatcape','cuirass','aura'],
  pauldrons:'both',spikes:1,plateC:'#1f1f2e',plateTrim:'#b91c1c',gemC:'#ff2a4a',capeC:'#0b0b14',capeIn:'#7f1d1d',capeTrim:'#b91c1c',auraC:'#dc2626',orbit:{kind:'shard',n:10,c:'#64748b',y:1.1}});

// --- The Sebastian Era ---
Object.assign(LOOKS.volkov_chancellor,{bust:.04,acc:['gemtiara','earrings','choker','stole','train','cape','glitter','aura'],trainC:'#f2c94c',stoleC:'#f8fafc',pose:'hair-hold'});
Object.assign(LOOKS.lysandra,{superglam:1,glam:1,top:'gown',bottom:'longskirt',out:'#c4b5fd',out2:'#7c3aed',out3:'#a855f7',skirtC:'#ddd6fe',noSash:1,spots:1,spotC:'#faf5ff',beltC:'#7c3aed',
  legs:'#4c1d95',shoe:'#7c3aed',operaGloves:'#faf5ff',gloveTrim:'#7c3aed',acc:['tiara','veil','halo','earrings','choker','glitter','aura','train'],haloC:'#c084fc',haloC2:'#ffffff',
  veilC:'#f5f3ff',gemC:'#a855f7',chokerC:'#a855f7',trainC:'#e9d5ff',auraC:'#c084fc',orbit:{kind:'mote',n:10,c:'#e9d5ff',c2:'#c084fc',y:1.15},pose:'hip-hold',prop:'orb',mouth:'allure',brow:'calm'});
Object.assign(LOOKS.dark_lecha,{acc:['tophat','monocle','greatcape','aura'],pauldrons:'both',plateC:'#0b0b14',plateTrim:'#d4a017',gemC:'#dc2626',
  capeC:'#0b0b14',capeIn:'#7f1d1d',capeTrim:'#d4a017',auraC:'#7f1d1d',orbit:{kind:'coin',n:14,c:'#f2c94c'},gloves:'#0b0b0b'});
SPECIAL_MODELS.forEach(id=>{if(CH[id])CH[id].look=LOOKS[id];});
