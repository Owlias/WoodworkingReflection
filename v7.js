// ===================== v7: themed scouting zones =====================
// Each limited banner only offers units from its own stretch of the thread.
const BANNER_ZONES={emperor_ltd:[23,24,25],scarborough_ltd:[20,21,22],pineapple_ltd:[15,16,17,18,19],higgs_ltd:[12,13,14],barnaby_ltd:[8,9,10,11]};
BANNERS.forEach(b=>{if(BANNER_ZONES[b.id])b.zones=BANNER_ZONES[b.id];});
// a few of the grown-up, fictional heroines get a more glamorous styling pass
['vespera','aurabert','silver_coin','aurelia','the_article','telepath','oat_trader','gamma_prime','rosemary','helena','cambric','lysandra'].forEach(id=>{const c=CH[id];if(!c||!c.look)return;const L=c.look;L.glam=1;
  if(['skirt','shorts'].includes(L.bottom)){L.legs=L.legs&&L.legs!=='#fff'&&L.legs!=='#f8fafc'?L.legs:'#22202b';L.legH=Math.max(L.legH||0,660);}
  if(L.pose==='down-down')L.pose='hip-down';});
// ---------- element factions (one rule per element) ----------
// ❄ Steppe    — Pronin's era: the Kazakh Redoubt, the northern coalition, the resistance and the steppe itself
// 🌊 Aquatic  — Barnaby the Stingray, his generals, spies, broadcasts and the sea
// ⚙ Manganese — Joseph's empire: every Joseph, his court and backers, the grammar psyops, the Scarborough tasks
// ☢ Gamma     — the Gamma Ray Guys and the far future they run (2078, the Vaults, the Preserve, the Beloha lasers)
// ✦ Axion     — the Higgs field: the five Higgs-bound Josephs' scalar realm and its vanguard
// 🥐 Pastry   — Andrew's side of the thread: the nut bowl, the bake-off, his nonsense, food and kitchen herbs
const ELEMENT_OF={
 ST:['andrew_cmd','pronin','laura','laura_jam','volkov','solovey','kozlov','voronova','borodin','conscript','field_cook','oat_trader','bramble','pika','pallas','silent_hare'],
 AQ:['barnaby','barnaby_lagoon','barnaby_sanct','vacancy','korath','gnasher','silt','malakor','telepath','boba_pilot','duck','ebalia','airguitar','jelly','trout','tiberius','podcaster','neon_hat'],
 MN:['joseph_emp','joseph_supreme','joseph_op','joseph_peace','joseph_g3','big_lad','sebastian','silver_coin','jefferson','girder','modifier','capital','squirrel','mortar_crew','greensleeves','cambric','sickle','teacups','the_article'],
 GM:['gamma_prime','gamma_drone','vespera','rexalia','knee','mtekha','linguist','helena','viking','helios','yellow_lads','rankin','aurabert'],
 AX:['higgs_josephs','thaddeus','silas','aurelia','cassian','lysandra','origami_flamingo'],
 CO:[],CR:[],
 PS:['andrew_ins','andrew_baker','andrew_sov','brazil_nut','banana','daniel','froot_elder','nuuk_cat','paperclip','waffle','sage','rosemary','thyme_h','duke_parsley']};
for(const e in ELEMENT_OF)ELEMENT_OF[e].forEach(id=>{if(CH[id])CH[id].e=e;});
