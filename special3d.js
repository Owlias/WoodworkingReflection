// ===================== special3d: custom "special model" parts for arc protagonists =====================
// All parts are built in the VRM bind pose (character faces +Z, character's left = +X) and attached to bones.

// gentle, tasteful curvier bodice (geometry edit on the shirt + body, front only)
function bustFit(g,a){const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(z<=.0)continue;const ax=Math.abs(x);
    const w=Math.exp(-(((ax-.058)*(ax-.058))/.0019+((y-1.19)*(y-1.19))/.0024));if(w<.02)continue;p.setZ(i,z+a*w*Math.min(1,z/.04+.2));}
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}

// floor-length cape with a stand-up collar; options: capeC, capeIn, capeTrim, tatter, ermine
function greatCapeGeo(P,L){
  const parts=[];const C=L.capeC||'#7f1d1d',I=L.capeIn||shade(C,-.25),T=L.capeTrim||'#f2c94c';
  const ph0=Math.PI*.52,phL=Math.PI*.96;
  const g=g3lathe([[.11,1.37],[.19,1.29],[.27,1.02],[.35,.55],[.42,.03]],64,ph0,phL);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ph=Math.atan2(x,z);
    let yy=y;if(L.tatter&&y<.3)yy=y+Math.max(0,Math.sin(ph*23)*.05+Math.sin(ph*9)*.03)*(1-y/.3);
    const wave=Math.sin(ph*7)*.012*(1.2-y);p.setXYZ(i,x*(1+wave),yy,z*.78-.045+wave*.5);}
  g.computeVertexNormals();
  g3paint(g,(x,y,z)=>{const ph=Math.atan2(x,z);const edge=Math.min(Math.abs(ph-ph0),Math.abs(ph-(ph0+phL)));
    if(y<.07||edge<.05)return T;if(z>-.075)return I;return Math.sin(ph*14)>.75?shade(C,.1):C;});
  parts.push(g);
  const col=g3lathe([[.085,1.32],[.1,1.41],[.135,1.5]],40,Math.PI*.62,Math.PI*.76);
  g3paint(col,(x,y)=>L.ermine?((Math.sin(x*140)*Math.sin(y*160)>.8)?'#111':'#f8fafc'):(y>1.47?T:I));parts.push(col);
  return g3merge(parts);}

// fluffy fur mantle around the shoulders
function mantleGeo(P,L){const c=L.mantleC||'#e7e5e4';const g=g3lathe([[.08,1.345],[.13,1.33],[.185,1.3],[.215,1.255],[.205,1.21],[.17,1.19]],64);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ph=Math.atan2(x,z);const f=1+.05*Math.sin(ph*31+y*40)+.03*Math.sin(ph*13);p.setXYZ(i,x*f,y,z*f*.9-.01);}
  g.computeVertexNormals();g3paint(g,(x,y,z)=>{const ph=Math.atan2(x,z);return L.ermine&&Math.sin(ph*18)>.9&&y<1.3?'#111':(Math.sin(ph*31+y*40)>.5?shade(c,.08):shade(c,-.06));});return g;}

// ornate shoulder plates (L.pauldrons: 'both' | 'L' | 'R'); L.spikes adds horns
function pauldronGeos(P,L){const out=[];const pc=L.plateC||P.out2,tr=L.plateTrim||'#f2c94c';
  const sides=L.pauldrons==='L'?[1]:L.pauldrons==='R'?[-1]:[1,-1];
  sides.forEach(s=>{out.push(g3paint(g3sph(.078,s*.16,1.305,-.012,1.2,.62,1.12,20),(x,y)=>y>1.33?shade(pc,.12):pc));
    out.push(g3paint(g3torus(.083,.009,s*.16,1.285,-.012,Math.PI/2),tr));
    out.push(g3paint(g3sph(.017,s*.205,1.312,.04),L.gemC||'#dc2626'));
    if(L.spikes)for(let k=0;k<3;k++)out.push(g3paint(g3cone(.014,.07,s*(.13+k*.035),1.37-k*.01,-.02,0,s*-(.35+k*.25)),tr));});
  return out;}

// sculpted breastplate
function cuirassGeo(P,L){const pc=L.plateC||P.out2,tr=L.plateTrim||'#f2c94c';const out=[];
  out.push(g3paint(g3sph(.12,0,1.13,.035,1.05,1.25,.55,24),(x,y,z)=>Math.abs(x)<.006&&z>.07?tr:(y>1.24?shade(pc,.1):pc)));
  out.push(g3paint(g3torus(.117,.006,0,1.0,.03,Math.PI/2,0,Math.PI),tr));return out;}

// manta-ray wings behind the shoulders (gridded so the spots can be painted)
function rayWingsGeo(P,L){const span=.66,yc=1.13;const g=new THREE.PlaneGeometry(2,2,64,24);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const u=p.getX(i)/2,v=p.getY(i)/2;const x=u*2*span,ax=Math.abs(x)/span;
    const hh=.21*Math.pow(Math.max(0,1-Math.pow(ax,1.6)),.7)+.006;const y=yc+v*2*hh-.1*ax*ax+.03*Math.sin(ax*5);
    const z=-.15+.13*ax*ax-.03*Math.cos(v*3);p.setXYZ(i,x,y,z);}
  g.computeVertexNormals();const top=L.wingC||'#0a3f5e',edge=L.wingEdge||'#4fe0ff',spot=L.spotC||'#00ffd5';
  g3paint(g,(x,y,z)=>{const ax=Math.abs(x)/span;const dot=Math.sin(x*70)*Math.sin(y*70)>.86;if(dot&&ax>.15)return spot;
    const yy=y-(yc-.1*ax*ax);const hh=.21*Math.pow(Math.max(0,1-Math.pow(ax,1.6)),.7);return Math.abs(yy)>hh-.018?edge:(yy<0?shade(top,-.15):top);});
  return g;}
function rayTailGeo(P,L){const out=[];const c=L.wingC||'#0a3f5e';
  const t=g3tube([V3(0,.93,-.1),V3(0,.7,-.3),V3(.04,.4,-.42),V3(.1,.14,-.44),V3(.16,.03,-.36)],t=>.022*(1-t)+.004,{segs:30,rs:8});
  g3paint(t,(x,y)=>Math.sin(y*80)>.7?(L.spotC||'#00ffd5'):c);out.push(t);
  out.push(g3paint(g3cone(.018,.09,.17,.02,-.34,Math.PI/2+.4,-.6),L.wingEdge||'#4fe0ff'));return out;}

// objects orbiting the body (static ring): coin | mote | bubble | shard
function orbitGeos(L){const o=L.orbit;const out=[];const n=o.n||10;
  for(let i=0;i<n;i++){const q=i/n*Math.PI*2+.3;const r=(o.r||.42)*(1+.12*Math.sin(i*2.3));const y=(o.y||1.0)+.28*Math.sin(i*1.7)+(i%3)*.06;
    const x=Math.cos(q)*r,z=Math.sin(q)*r*.7-.05;let g;
    if(o.kind==='coin'){g=g3cyl(.032,.032,.007,0,0,0,Math.PI/2,0,18);g.rotateY(q);g.translate(x,y,z);g3paint(g,(X,Y,Z)=>Math.hypot(X-x,Y-y)>.024?shade(o.c||'#f2c94c',-.15):(o.c||'#f2c94c'));}
    else if(o.kind==='bubble'){g=g3sph(.018+(i%3)*.008,x,y,z);g3paint(g,o.c||'#bdf3ff');}
    else if(o.kind==='airship'){const gs=[g3paint(g3sph(.05,x,y,z,1.9,.75,.75),'#e5e7eb'),g3paint(g3box(.05,.016,.022,x,y-.05,z),'#7c4a12'),g3paint(g3cone(.02,.03,x-.1,y,z,0,Math.PI/2),'#94a3b8')];g=g3merge(gs);}
    else if(o.kind==='trigram'){const gs=[];const bits=[[1,1,1],[0,0,0],[1,0,1],[0,1,0],[1,1,0],[0,1,1],[1,0,0],[0,0,1]][i%8];bits.forEach((b,k)=>{const yy=y-.03+k*.03;if(b)gs.push(g3box(.07,.012,.008,x,yy,z,-q));else{gs.push(g3box(.03,.012,.008,x-Math.sin(q+Math.PI/2)*.02,yy,z-Math.cos(q+Math.PI/2)*.02,-q));gs.push(g3box(.03,.012,.008,x+Math.sin(q+Math.PI/2)*.02,yy,z+Math.cos(q+Math.PI/2)*.02,-q));}});g=g3paint(g3merge(gs.map(h=>g3paint(h,o.c||'#f2c94c'))),o.c||'#f2c94c');}
    else if(o.kind==='shard'){g=g3cone(.016,.07,x,y,z,(i*.7)%3,(i*1.3)%3,4);g3paint(g,o.c||'#94a3b8');}
    else{g=new THREE.OctahedronGeometry(.016+(i%3)*.006);g.scale(1,1.5,1);g.translate(x,y,z);g3paint(g,i%2?(o.c||'#f0abfc'):(o.c2||'#fff36b'));}
    out.push(g);}
  return out;}

// sheer back train from the waist (glass material)
function trainGeo(P,L){const g=g3lathe([[.13,.95],[.2,.62],[.3,.28],[.44,.01]],48,Math.PI*.62,Math.PI*.76);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const y=p.getY(i);p.setZ(i,p.getZ(i)-(.95-y)*.32);}g.computeVertexNormals();g3paint(g,L.trainC||'#f2c94c');return g;}

// fur stole draped behind the back and over both forearms
function stoleGeo(P,L){const c=L.stoleC||'#f1ece4';const t=g3tube([V3(.19,.88,.0),V3(.2,1.06,-.06),V3(.15,1.24,-.11),V3(0,1.28,-.13),V3(-.15,1.24,-.11),V3(-.2,1.06,-.06),V3(-.19,.88,.0)],t=>.028+.005*Math.sin(t*40),{segs:60,rs:12});
  g3paint(t,(x,y,z)=>Math.sin(x*90+y*70)>.6?shade(c,-.05):c);return t;}

// all body-level special parts
function specialParts(L,P,o){const acc=L.acc||[];const bits=[];
  if(acc.includes('greatcape'))o.add(o.upc,greatCapeGeo(P,L));
  if(acc.includes('mantle'))o.add(o.upc,mantleGeo(P,L),.002);
  if(L.pauldrons)bits.push(...pauldronGeos(P,L));
  if(acc.includes('cuirass'))bits.push(...cuirassGeo(P,L));
  if(acc.includes('raywings'))o.add(o.upc,rayWingsGeo(P,L));
  if(acc.includes('raytail'))o.add(o.hips,g3merge(rayTailGeo(P,L)));
  if(acc.includes('stole'))o.add(o.upc,stoleGeo(P,L),.002);
  if(acc.includes('train'))o.addGlass(o.hips,trainGeo(P,L),.38);
  if(L.orbit)o.add(o.hips,g3merge(orbitGeos(L)),.0015);
  if(acc.includes('chains'))for(let i=0;i<26;i++){const t=i/26;const q=t*Math.PI*4;const g=g3torus(.02,.005,Math.sin(q)*.19,1.25-t*.6,Math.cos(q)*.15+.01,i%2?Math.PI/2:0,q);bits.push(g3paint(g,'#9ca3af'));}
  if(bits.length)o.add(o.upc,g3merge(bits),.0022);}

// head-space specials (radius R): imperial crown, halo, veil, dark crown
function headSpecial(a,L,P,R,geos,glass){
  if(a==='imperialcrown'||a==='darkcrown'){const gold=a==='darkcrown'?'#1f1f2e':'#f2c94c',trim=a==='darkcrown'?'#b91c1c':'#f2c94c';
    geos.push(g3paint(g3cyl(R*.62,R*.66,R*.34,0,R*1.08,-R*.05,0,0,28),gold));
    geos.push(g3paint(g3torus(R*.68,R*.09,0,R*.92,-R*.05,Math.PI/2),a==='darkcrown'?'#3f0d12':'#f8fafc'));
    [0,Math.PI/2].forEach(rot=>{const t=new THREE.TorusGeometry(R*.6,R*.04,8,24,Math.PI);t.rotateY(rot);t.translate(0,R*1.22,-R*.05);geos.push(g3paint(t,trim));});
    geos.push(g3paint(g3sph(R*.12,0,R*1.84,-R*.05),a==='darkcrown'?'#dc2626':'#2563eb'));
    if(a==='darkcrown')for(let i=0;i<9;i++){const q=i/9*Math.PI*2;geos.push(g3paint(g3cone(R*.08,R*.5,Math.sin(q)*R*.62,R*1.45,Math.cos(q)*R*.62-R*.05,Math.cos(q)*.3,-Math.sin(q)*.3),'#1f1f2e'));}
    else geos.push(g3paint(g3box(R*.08,R*.32,R*.06,0,R*2.02,-R*.05),'#f2c94c'),g3paint(g3box(R*.22,R*.07,R*.06,0,R*2.06,-R*.05),'#f2c94c'));
    for(let i=0;i<6;i++){const q=i/6*Math.PI*2;geos.push(g3paint(g3sph(R*.07,Math.sin(q)*R*.66,R*1.08,Math.cos(q)*R*.66-R*.05,1,1.3,.6),['#dc2626','#16a34a','#2563eb'][i%3]));}}
  if(a==='nightcap'){const c=g3tube([V3(0,R*.55,0),V3(0,R*1.3,-R*.1),V3(R*.4,R*1.6,-R*.6),V3(R*.9,R*1.1,-R*1.0)],t=>R*(1.08*(1-t))+R*.06,{segs:24,rs:20});geos.push(g3paint(c,(x,y)=>Math.sin(y*90)>.7?'#fde68a':(L.capC||'#4c1d95')));geos.push(g3paint(g3torus(R*1.06,R*.12,0,R*.55,0,Math.PI/2),'#f8fafc'));geos.push(g3paint(g3sph(R*.2,R*.9,R*1.05,-R*1.0),'#f8fafc'));}
  if(a==='stetson'){geos.push(g3paint(g3cyl(R*1.7,R*1.7,R*.06,0,R*.78,-R*.05,.08,0,40),'#78716c'));const cr=g3cyl(R*.72,R*.82,R*.62,0,R*1.08,-R*.05,0,0,24);cr.scale(1,1,.85);geos.push(g3paint(cr,'#78716c'));geos.push(g3paint(g3torus(R*.8,R*.07,0,R*.86,-R*.05,Math.PI/2),'#3b2414'));}
  if(a==='mitre'){const g=g3cone(R*.62,R*1.3,0,R*1.45,-R*.05,0,0,24);g.scale(1,1,.55);geos.push(g3paint(g,(x,y)=>Math.abs(x)<R*.08||Math.abs(y-R*1.05)<R*.06?'#d4a017':'#f8fafc'));geos.push(g3paint(g3torus(R*.62,R*.06,0,R*.85,-R*.05,Math.PI/2),'#d4a017'));}
  if(a==='halo'){geos.push(g3paint(g3torus(R*1.55,R*.06,0,R*.55,-R*.95),L.haloC||'#fde68a'));geos.push(g3paint(g3torus(R*1.75,R*.02,0,R*.55,-R*1.0),L.haloC2||'#ffffff'));
    for(let i=0;i<12;i++){const q=i/12*Math.PI*2;const g=new THREE.OctahedronGeometry(R*.07);g.translate(Math.cos(q)*R*1.65,R*.55+Math.sin(q)*R*1.65,-R*.97);geos.push(g3paint(g,L.haloC||'#fde68a'));}}
  if(a==='veil'){const g=g3lathe([[R*1.05,R*.6],[R*1.25,-R*.8],[R*1.55,-R*3.0],[R*1.9,-R*5.2]],40,Math.PI*.55,Math.PI*.9);glass.push({g,col:L.veilC||'#f5f3ff',op:.38});}
}

// ===================== gown overlay: a real bodice mesh over the shirt =====================
// Cloned from the (already fitted) shirt mesh, subdivided twice, cut to a sweetheart neckline,
// pushed out a little (plus optional bust shaping), skinned to the same skeleton, with its own painted texture and outline hull.
function gownNeck(x,z){const ax=Math.abs(x);const f=Math.max(0,Math.min(1,(z+.02)/.08));
  const front=1.252+.008*Math.exp(-((ax-.06)*(ax-.06))/.0009)-.022*Math.exp(-(x*x)/.0005);return 1.232+(front-1.232)*f;}
function subdivGeo(D){let {pos,nor,uv,si,sw,idx}=D;
  for(let lv=0;lv<2;lv++){const mid={};const P=[...pos],N=[...nor],U=[...uv],SI=[...si],SW=[...sw],I=[];
    const m=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(mid[k]!==undefined)return mid[k];const i=P.length/3;
      for(let c=0;c<3;c++){P.push((pos[a*3+c]+pos[b*3+c])/2);N.push((nor[a*3+c]+nor[b*3+c])/2);}
      U.push((uv[a*2]+uv[b*2])/2,(uv[a*2+1]+uv[b*2+1])/2);for(let c=0;c<4;c++){SI.push(si[a*4+c]);SW.push(sw[a*4+c]);}mid[k]=i;return i;};
    for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2];const ab=m(a,b),bc=m(b,c),ca=m(c,a);I.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);}
    pos=P;nor=N;uv=U;si=SI;sw=SW;idx=I;}
  return {pos,nor,uv,si,sw,idx};}
function gownOverlay(ms,L,P,B,T){
  const src=(ms['Tops_01_CLOTH']||[])[0];if(!src||!src.isSkinnedMesh)return;const g=src.geometry;
  const A=g.attributes,ix=g.index?g.index.array:null,nT=ix?ix.length/3:A.position.count/3;
  const sleeve=(x,y)=>Math.abs(x)>.15&&y>1.13;
  // 1) torso triangles only
  const keepV=new Map();const D={pos:[],nor:[],uv:[],si:[],sw:[],idx:[]};
  const vid=i=>{if(keepV.has(i))return keepV.get(i);const k=D.pos.length/3;keepV.set(i,k);
    D.pos.push(A.position.getX(i),A.position.getY(i),A.position.getZ(i));D.nor.push(A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i));D.uv.push(A.uv.getX(i),A.uv.getY(i));
    for(let c=0;c<4;c++){D.si.push(A.skinIndex.getComponent(i,c));D.sw.push(A.skinWeight.getComponent(i,c));}return k;};
  for(let t=0;t<nT;t++){const a=ix?ix[t*3]:t*3,b=ix?ix[t*3+1]:t*3+1,c=ix?ix[t*3+2]:t*3+2;
    const cx=(A.position.getX(a)+A.position.getX(b)+A.position.getX(c))/3,cy=(A.position.getY(a)+A.position.getY(b)+A.position.getY(c))/3,cz=(A.position.getZ(a)+A.position.getZ(b)+A.position.getZ(c))/3;
    if(sleeve(cx,cy)||cy>1.3||cy<.86)continue;D.idx.push(vid(a),vid(b),vid(c));}
  // 2) subdivide, cut to the neckline, clamp the edge
  const S=subdivGeo(D);const I2=[];const p=S.pos;
  for(let t=0;t<S.idx.length;t+=3){const v=[S.idx[t],S.idx[t+1],S.idx[t+2]];const cy=(p[v[0]*3+1]+p[v[1]*3+1]+p[v[2]*3+1])/3,cx=(p[v[0]*3]+p[v[1]*3]+p[v[2]*3])/3,cz=(p[v[0]*3+2]+p[v[1]*3+2]+p[v[2]*3+2])/3;
    if(cy>gownNeck(cx,cz)+.004||sleeve(cx,cy))continue;I2.push(...v);}
  const used=new Set(I2);const bust=L.bust||.012;
  for(const i of used){let x=p[i*3],y=p[i*3+1],z=p[i*3+2];const nl=gownNeck(x,z);if(y>nl)y=nl;
    let nx=S.nor[i*3],ny=S.nor[i*3+1],nz=S.nor[i*3+2];const nn=Math.hypot(nx,ny,nz)||1;nx/=nn;ny/=nn;nz/=nn;
    x+=nx*.005;y+=ny*.005;z+=nz*.005;
    if(z>0){const ax=Math.abs(x);const w=Math.exp(-(((ax-.06)*(ax-.06))/.0017+((y-1.18)*(y-1.18))/.0026));z+=bust*w*Math.min(1,z/.05+.3);}
    p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(S.uv,2));
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(S.si,4));geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(S.sw,4));
  geo.setIndex(I2);geo.computeVertexNormals();
  // 3) the bodice texture (painted in the shirt's UV space)
  if(!T.gown){const pix=B.pix['Tops_01_CLOTH'];const cv=document.createElement('canvas');cv.width=pix.w;cv.height=pix.h;const cx=cv.getContext('2d');cx.fillStyle=P.out;cx.fillRect(0,0,pix.w,pix.h);
    const o2=P.out2,o3=P.out3,ax=x=>Math.abs(x),R=[];
    R.push({test:(x,y,z)=>y>gownNeck(x,z)-.016,c:o2,shade:false});
    R.push({test:(x,y,z)=>y>gownNeck(x,z)-.021,c:shade(o2,-.35),shade:false});
    if(L.spots)R.push({test:(x,y)=>Math.sin(x*60)*Math.sin(y*60)>.95,c:L.spotC||'#00ffd5',shade:false});
    if(!L.noSash){R.push({test:(x,y,z)=>z>0&&Math.abs(x+(y-1.0)*.42)<.022,c:o3,shade:false});R.push({test:(x,y,z)=>z>0&&Math.abs(x+(y-1.0)*.42)<.028,c:o2,shade:false});
      R.push({test:(x,y,z)=>z<=0&&Math.abs(x-(y-1.0)*.42)<.022,c:o3,shade:false});R.push({test:(x,y,z)=>z<=0&&Math.abs(x-(y-1.0)*.42)<.028,c:o2,shade:false});}
    R.push({test:(x,y)=>y<.935,c:o2,shade:false});R.push({test:(x,y)=>y<.945,c:shade(o2,-.35),shade:false});
    R.push({test:(x,y,z)=>z>.02&&y<1.13&&ax(ax(x)-(.055+(1.13-y)*.12))<.0035,c:shade(P.out,-.3),shade:false});
    R.push({test:(x,y,z)=>z>.02&&y<1.08&&y>.94&&ax(x)<.004&&Math.sin(y*300)>0,c:o2,shade:false});
    if(L.bust)R.push({test:(x,y,z)=>{if(z<=.03)return false;const d=(ax(x)-.06)/.046;return ax(d)<1&&ax(y-(1.138+.03*d*d))<.004;},c:shade(P.out,-.25),shade:false});
    R.push({test:(x,y,z)=>z>.03&&y>1.15&&y<gownNeck(x,z)-.03&&ax(ax(x)-.06)<.02,c:shade(P.out,.1),shade:false});
    uvPaint(cv,B.geo['Tops_01_CLOTH'],R);T.gown=cvTex(cv,pix);}
  const mat=new THREE.MeshToonMaterial({map:T.gown,gradientMap:toonGradV(),side:THREE.DoubleSide});
  const mesh=new THREE.SkinnedMesh(geo,mat);mesh.frustumCulled=false;mesh.userData.acc=1;
  src.parent.add(mesh);mesh.bind(src.skeleton,src.bindMatrix);
  // (no outline hull: an open-edged hull shows through the cut edges)
}

// ===================== grip: put held props properly in the hand =====================
// rod: grip point g + local axis a (the end that points "up" out of the fist toward the thumb side)
// anchor: point g sits at the grip centre, world orientation kept (lanterns, bells)
// palm: object's bounding-box centre sits just in front of the palm
const GRIP={flag:{r:[0,0,.01]},paddle:{r:[0,0,.03]},tulip:{r:[0,0,.03]},mic:{r:[0,.01,.04]},pickaxe:{r:[0,0,.03]},trident:{r:[0,0,.03]},sickle:{r:[0,0,.03]},cane:{r:[0,0,.04]},
  hammer:{r:[0,0,.03]},spatula:{r:[0,0,.03]},scepter:{r:[0,0,.04]},walkingcane:{r:[0,0,.04]},shears:{r:[0,0,.03]},greatsword:{r:[0,0,.03]},chisel:{r:[0,0,.03]},quill:{r:[0,0,.03]},baton:{r:[0,0,.03]},pencil:{r:[0,0,.04]},herbs:{r:[.01,0,.05]},drumstick:{r:[.03,-.01,.06]},
  spyglass:{r:[.08,.035,.05],a:[-Math.sin(Math.PI/2.3),Math.cos(Math.PI/2.3),0]},kazoo:{r:[.03,.02,.05],a:[-Math.sin(Math.PI/2.2),Math.cos(Math.PI/2.2),0]},
  laser:{r:[.03,0,.05],a:[1,0,0]},lantern:{anchor:[.02,.02,.06]},bell:{anchor:[.02,.07,.06]},watch:{anchor:[.02,.04,.06]}};
function gripFrame(raw,useR){const sd=useR?'right':'left';const v=n=>{const b=raw(sd+n);const o=new THREE.Vector3();if(b)b.getWorldPosition(o);return b?o:null;};
  const w=v('Hand'),mp=v('MiddleProximal'),md=v('MiddleDistal')||v('MiddleIntermediate'),ip=v('IndexProximal'),lp=v('LittleProximal');if(!w||!mp||!ip||!lp)return null;
  const ax=mp.clone().sub(w).normalize();let n=md?md.clone().sub(mp):new THREE.Vector3(0,0,1);n.sub(ax.clone().multiplyScalar(n.dot(ax)));if(n.lengthSq()<1e-8)n.set(0,0,1);n.normalize();
  let up=ip.clone().sub(lp).normalize();if(up.y<0&&Math.abs(up.y)>.2)up.negate();
  const c=w.clone().lerp(mp,.72).add(n.clone().multiplyScalar(.024));const palm=w.clone().lerp(mp,.55);return {c,n,up,palm};}
function placeProp(kind,geo,F){const s=GRIP[kind];
  if(s&&s.r){const a=new THREE.Vector3(...(s.a||[0,1,0])).normalize();geo.translate(-s.r[0],-s.r[1],-s.r[2]);
    const q=new THREE.Quaternion().setFromUnitVectors(a,F.up);geo.applyQuaternion(q);geo.translate(F.c.x,F.c.y,F.c.z);return geo;}
  if(s&&s.anchor){geo.translate(-s.anchor[0],-s.anchor[1],-s.anchor[2]);geo.translate(F.c.x,F.c.y,F.c.z);return geo;}
  geo.computeBoundingBox();const bb=geo.boundingBox,ctr=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());
  const half=Math.abs(F.n.x)*sz.x/2+Math.abs(F.n.y)*sz.y/2+Math.abs(F.n.z)*sz.z/2;
  const at=F.palm.clone().add(F.n.clone().multiplyScalar(half+.012));geo.translate(at.x-ctr.x,at.y-ctr.y,at.z-ctr.z);return geo;}
