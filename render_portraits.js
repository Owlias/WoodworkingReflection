// Renders every unit's portrait crops to portraits/<id>_<crop>.webp for the website build.
// Phones then show plain pictures instead of building a 3D model for every card on screen.
//   python3 build.py && node render_portraits.js            (only new or changed units)
//   node render_portraits.js --all                           (everything)
// Needs Node with Playwright. Uses the single-file build in dist/index.html.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const crypto=require('crypto');
const GEN=1; // bump when the 3D look of every character changes
const ROOT=__dirname,OUT=path.join(ROOT,'portraits'),IDX=path.join(OUT,'index.json');
const CROPS={card:1,half:1.5,full:1.5,face:1};
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  let idx={gen:GEN,units:{}};try{const o=JSON.parse(fs.readFileSync(IDX,'utf8'));if(o.gen===GEN&&!process.argv.includes('--all'))idx=o;}catch(e){}
  const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:400,height:820}});p.on('pageerror',e=>console.log('page error',e.message));
  await p.goto('file://'+path.join(ROOT,'dist','index.html'));await p.waitForTimeout(2000);
  await p.evaluate(()=>{document.querySelectorAll('.vn').forEach(x=>x.remove());S.perf='high';perfInit();});
  const sigs=await p.evaluate(()=>{const o={};CHARS.forEach(c=>{o[c.id]=JSON.stringify([c.e,c.r,lookOf(c)]);});return o;});
  const todo=Object.keys(sigs).filter(id=>{const h=crypto.createHash('sha1').update(sigs[id]).digest('hex').slice(0,12);sigs[id]=h;
    return idx.units[id]!==h||Object.keys(CROPS).some(k=>!fs.existsSync(path.join(OUT,`${id}_${k}.webp`)));});
  console.log(`${todo.length} of ${Object.keys(sigs).length} units to render`);
  let n=0;
  for(const id of todo){
    const r=await p.evaluate(async([id,C])=>{const m=await getModel(id);const o={};m.busy=(m.busy||0)+1;try{for(const k in C){const c=shotCanvas(m,k,C[k]);o[k]=c.toDataURL('image/webp',.8);c.width=c.height=0;}}finally{m.busy--;}return o;},[id,CROPS]);
    for(const k in r)fs.writeFileSync(path.join(OUT,`${id}_${k}.webp`),Buffer.from(r[k].split(',')[1],'base64'));
    idx.units[id]=sigs[id];if(++n%10===0){fs.writeFileSync(IDX,JSON.stringify(idx));console.log(n+'/'+todo.length);}
  }
  // forget units that no longer exist
  for(const id in idx.units)if(!(id in sigs))delete idx.units[id];
  fs.writeFileSync(IDX,JSON.stringify(idx));await b.close();console.log('done');
})();
