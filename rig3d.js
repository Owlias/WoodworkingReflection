// ===================== 3D ANIME RIG (three.js, toon-shaded single mesh) =====================
const R3={ok:false};
try{const _c=document.createElement('canvas');_c.width=_c.height=1;const _g=_c.getContext('webgl')||_c.getContext('experimental-webgl');R3.ok=!!(window.THREE&&_g);
  // release the test context right away (phones only allow a few at a time)
  const _l=_g&&_g.getExtension('WEBGL_lose_context');if(_l)_l.loseContext();}catch(e){R3.ok=false;}
// ---------- performance profile ----------
// high: desktop. phone: half-size painted textures, tiny caches. lite: no live 3D, 2D battles.
// "auto" picks phone on iPhone/iPad, low-memory devices and small touch screens.
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const PERF_SET={high:{models:6,tex:10,scale:1,mul:2,live:true,b3:true,b3pr:1.75},phone:{models:2,tex:2,scale:.5,mul:1.5,live:true,b3:true,b3pr:1.25},lite:{models:1,tex:0,scale:.5,mul:1,live:false,b3:false,b3pr:1}};
const PERF={};
function perfAuto(){try{const dm=navigator.deviceMemory;const small=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<560;return (IS_IOS||(dm&&dm<=4)||small)?'phone':'high';}catch(e){return IS_IOS?'phone':'high';}}
function perfInit(){const want=(typeof S!=='undefined'&&S&&S.perf)||'auto';const mode=want==='auto'?perfAuto():(PERF_SET[want]?want:'high');
  Object.assign(PERF,PERF_SET[mode],{pick:want,mode,ready:typeof S!=='undefined'&&!!S});return PERF;}
function PF(){return PERF.ready?PERF:perfInit();}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);

// ---------- geometry helpers ----------
function g3paint(geo,col){const pos=geo.attributes.position,n=pos.count,a=new Float32Array(n*3),c=new THREE.Color();
  for(let i=0;i<n;i++){c.set(typeof col==='function'?col(pos.getX(i),pos.getY(i),pos.getZ(i)):col);a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}
  geo.setAttribute('color',new THREE.BufferAttribute(a,3));return geo;}
function g3merge(geos){
  geos=geos.filter(Boolean).map(g=>{if(g.index===null){const ix=[];for(let i=0;i<g.attributes.position.count;i++)ix.push(i);g.setIndex(ix);}if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.color)g3paint(g,'#ffffff');return g;});
  let nv=0,ni=0;geos.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index.count;});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let ov=0,oi=0;
  geos.forEach(g=>{P.set(g.attributes.position.array,ov*3);N.set(g.attributes.normal.array,ov*3);C.set(g.attributes.color.array,ov*3);
    const ix=g.index.array;for(let i=0;i<ix.length;i++)I[oi+i]=ix[i]+ov;ov+=g.attributes.position.count;oi+=ix.length;});
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('color',new THREE.BufferAttribute(C,3));m.setIndex(new THREE.BufferAttribute(I,1));return m;}
// tapered tube along curve; ref(t,p) -> outward vector for flat ribbons
function g3tube(pts,rad,o){
  o=o||{};const segs=o.segs||22,rs=o.rs||12,flat=o.flat||1;
  const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal');
  const pos=[],nor=[],idx=[];
  for(let i=0;i<=segs;i++){
    const t=i/segs,p=curve.getPointAt(t),T=curve.getTangentAt(t).normalize();
    let ref=o.ref?(typeof o.ref==='function'?o.ref(t,p):o.ref.clone()):(Math.abs(T.z)>.9?V3(1,0,0):V3(0,0,1));
    let N=new THREE.Vector3().crossVectors(T,ref);if(N.lengthSq()<1e-6)N=new THREE.Vector3().crossVectors(T,V3(0,1,0));N.normalize();
    const Bv=new THREE.Vector3().crossVectors(T,N).normalize();
    const r=typeof rad==='function'?rad(t):rad;
    for(let j=0;j<=rs;j++){const a=j/rs*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
      pos.push(p.x+N.x*ca*r+Bv.x*sa*r*flat,p.y+N.y*ca*r+Bv.y*sa*r*flat,p.z+N.z*ca*r+Bv.z*sa*r*flat);
      const nn=V3(N.x*ca*flat+Bv.x*sa,N.y*ca*flat+Bv.y*sa,N.z*ca*flat+Bv.z*sa).normalize();nor.push(nn.x,nn.y,nn.z);}
  }
  for(let i=0;i<segs;i++)for(let j=0;j<rs;j++){const a=i*(rs+1)+j,b=a+rs+1;idx.push(a,a+1,b,b,a+1,b+1);}
  if(o.cap){const p0=curve.getPointAt(0),c0=pos.length/3;pos.push(p0.x,p0.y,p0.z);const T0=curve.getTangentAt(0).normalize().negate();nor.push(T0.x,T0.y,T0.z);for(let j=0;j<rs;j++)idx.push(c0,j,j+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);return g;
}
function g3sph(r,x,y,z,sx,sy,sz,ws){const g=new THREE.SphereGeometry(r,ws||16,ws?Math.max(8,ws*.66|0):12);g.scale(sx||1,sy||1,sz||1);g.translate(x,y,z);return g;}
function g3cyl(rt,rb,h,x,y,z,rx,rz,seg){const g=new THREE.CylinderGeometry(rt,rb,h,seg||16);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g;}
function g3box(w,h,d,x,y,z,ry,rz){const g=new THREE.BoxGeometry(w,h,d);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);g.translate(x,y,z);return g;}
function densify(prof,st){st=st||.01;const o=[prof[0]];for(let i=1;i<prof.length;i++){const a=prof[i-1],b=prof[i];const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));for(let k=1;k<=n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}return o;}
function g3lathe(prof,seg,phiS,phiL){prof=densify(prof);const g=new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),seg||40,phiS||0,phiL||Math.PI*2);g.computeVertexNormals();return g;}
function g3torus(R,r,x,y,z,rx,ry,arc){const g=new THREE.TorusGeometry(R,r,8,32,arc||Math.PI*2);if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);g.translate(x,y,z);return g;}
function g3cone(r,h,x,y,z,rx,rz,seg){const g=new THREE.ConeGeometry(r,h,seg||10);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g;}
const W=v=>(766-v)/286*.86; // svg leg-height -> world y

// head deformation: unit sphere -> anime head
function deformHead(x,y,z){let X=x*.9,Y=y,Z=z*.93;if(y<0){const k=-y;X*=1-.4*Math.pow(k,1.7);Z*=1-.22*Math.pow(k,1.5);Y=y*1.12;if(z>0)Z+=.05*k*z;}else Y=y*1.03;return [X,Y,Z];}
function g3head(R,ws,r2,patch){
  const g=patch?new THREE.SphereGeometry(1,ws,ws,patch[0],patch[1],patch[2],patch[3]):new THREE.SphereGeometry(1,ws,Math.round(ws*.75));
  const p=g.attributes.position;for(let i=0;i<p.count;i++){const d=deformHead(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,d[0]*R*r2,d[1]*R*r2,d[2]*R*r2);}g.computeVertexNormals();return g;}

// ---------- toon materials ----------
let _grad=null;
function toonGrad(){if(_grad)return _grad;const d=new Uint8Array([105,105,105,255,190,190,190,255,255,255,255,255]);_grad=new THREE.DataTexture(d,3,1,THREE.RGBAFormat);_grad.userData.keep=1;_grad.minFilter=_grad.magFilter=THREE.NearestFilter;_grad.needsUpdate=true;return _grad;}
function toonMat(o){return new THREE.MeshToonMaterial(Object.assign({vertexColors:true,gradientMap:toonGrad(),side:THREE.DoubleSide},o||{}));}
function outline(geo,th,col){const g=geo.clone();const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*th,p.getY(i)+n.getY(i)*th,p.getZ(i)+n.getZ(i)*th);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col||'#2b2233',side:THREE.BackSide}));m.userData.ol=1;return m;}
function meshOf(geo,mat,ol){const grp=new THREE.Group();grp.add(new THREE.Mesh(geo,mat||toonMat()));if(ol!==false)grp.add(outline(geo,ol||.0042));return grp;}

// ---------- face texture (reuses the 2D anime eye/mouth art) ----------
function faceSVGstr(cid,closed){
  const c=CH[cid];const L=Object.assign({mouth:'smile',brow:'calm',acc:[]},c.look);const P=palette(L);const id='fx'+cid;
  let o=`<defs><linearGradient id="${id}iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(P.eye,-.55)}"/><stop offset=".5" stop-color="${P.eye}"/><stop offset="1" stop-color="${shade(P.eye,.55)}"/></linearGradient></defs>`;
  if(closed){[[174,1],[226,-1]].forEach(([cx,sg])=>{o+=`<path d="M${cx-20*sg},216 Q${cx},228 ${cx+19*sg},214" stroke="${P.lash}" stroke-width="4" fill="none" stroke-linecap="round"/>`;const by=214-38;const X=v=>cx+sg*(v-cx);o+=`<path d="M${X(cx-18)},${by+4} Q${X(cx-2)},${by-5} ${X(cx+15)},${by+2} L${X(cx+14)},${by+5} Q${X(cx-2)},${by-1} ${X(cx-18)},${by+7}Z" fill="${P.hairD}"/>`;});}
  else o+=eyeSVG(174,214,P,L.brow,false,id)+eyeSVG(226,214,P,L.brow,true,id);
  o+=`<path d="M201,234 L198,240 L202,240" stroke="${P.skinL}" stroke-width="1.3" fill="none" opacity=".65"/>`;
  o+=`<ellipse cx="160" cy="242" rx="15" ry="6" fill="#ff7f98" opacity=".33"/><ellipse cx="240" cy="242" rx="15" ry="6" fill="#ff7f98" opacity=".33"/><path d="M152,244 l5,-6 M159,245 l5,-6 M166,245 l5,-6 M234,245 l5,-6 M241,245 l5,-6 M248,244 l5,-6" stroke="#ff6f8a" stroke-width="1.2" opacity=".5"/>`;
  o+=mouthSVG(L.mouth,P);
  if((L.acc||[]).includes('mustache'))o+=headAcc('mustache',P,L);
  if((L.acc||[]).includes('scar'))o+=headAcc('scar',P,L);
  if(L.body==='old'||L.aged)o+=`<path d="M146,232 l10,4 M254,232 l-10,4" stroke="${P.skinL}" stroke-width="1" opacity=".45" fill="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="120 120 160 160">${o}</svg>`;
}
function svgImg(str){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str);});}
async function faceTex(cid,closed){const im=await svgImg(faceSVGstr(cid,closed));const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');if(im)x.drawImage(im,0,0,512,512);const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return t;}

// ---------- body ----------
const BD3={f:{sw:.152,cr:.112,wr:.08,hr:.118,lx:.062,arm:[.038,.032,.026]},m:{sw:.18,cr:.135,wr:.105,hr:.122,lx:.068,arm:[.045,.038,.03]},kid:{sw:.15,cr:.11,wr:.088,hr:.112,lx:.062,arm:[.037,.031,.025]},old:{sw:.18,cr:.14,wr:.115,hr:.125,lx:.068,arm:[.045,.038,.03]}};
function torsoProfile(D){return [[0,.8],[D.hr*.9,.8],[D.hr,.86],[D.hr*.93,.93],[D.wr,.99],[D.cr*.92,1.06],[D.cr,1.12],[D.sw*.78,1.195],[D.sw*.6,1.24],[.045,1.268],[.033,1.285],[0,1.29]];}
function profR(prof,y){for(let i=1;i<prof.length;i++){const a=prof[i-1],b=prof[i];if(y>=a[1]&&y<=b[1]){const t=(y-a[1])/(b[1]-a[1]||1);return a[0]+(b[0]-a[0])*t;}}return 0;}
function armJoints(type,s,D){
  const sx=s*(D.sw-.01),sh=V3(sx,1.215,0);let el,wr;const X=v=>s*v;
  switch(type){
    case 'hip':el=V3(X(D.sw+.11),1.03,-.05);wr=V3(X(D.hr+.005),.905,.02);break;
    case 'hold':el=V3(X(D.sw+.025),.99,.03);wr=V3(X(.07),1.07,.16);break;
    case 'salute':el=V3(X(D.sw+.13),1.33,.05);wr=V3(X(.075),1.47,.12);break;
    case 'wave':el=V3(X(D.sw+.11),1.36,-.01);wr=V3(X(D.sw+.09),1.6,.02);break;
    case 'cross':el=V3(X(D.sw+.02),1.02,.06);wr=V3(X(-.07),1.1,.15);break;
    default:el=V3(X(D.sw+.02),.98,-.015);wr=V3(X(D.sw+.01),.76,.02);
  }
  return {sh,el,wr};
}

function buildBody(c,L,P,D,parts){
  const geos=[];const prof=torsoProfile(D);const t=L.top||'uniform';const out=P.out,out2=P.out2,out3=P.out3;
  const fz=y=>profR(prof,y)*.72+.003;
  // torso
  const tg=g3lathe(prof,48);tg.scale(1,1,.72);
  g3paint(tg,(x,y,z)=>{
    if(y>1.262)return P.skin;
    if(t==='uniform'||t==='suit'||t==='idol'){if(z>0&&Math.abs(x)<(1.27-y)*.42&&y>1.04)return t==='suit'&&Math.abs(x)<.011&&y<1.24?out2:out3;if(y>.96&&y<.995)return out2;}
    if(t==='military'||t==='coat'){if(y>.958&&y<.998)return shade(out2,-.2);if(y>1.245)return P.outS;if(z>0&&Math.abs(x)<.004)return P.outL;}
    if(t==='dress'){if(y>1.2&&z>0&&Math.abs(x)<.085)return y>1.214?P.skin:out2;}
    if(t==='robe'){if(Math.abs(x+(y-1.1)*.9)<.032&&z>-.02)return out2;if(y>1.22&&z>0&&Math.abs(x)<.05)return P.skin;}
    if(t==='chef'&&y>1.235)return out2;
    if(t==='armor'&&(Math.abs(y-1.1)<.007||Math.abs(y-1.0)<.007||(z>0&&Math.abs(x)<.005&&y<1.1)))return out2;
    if(t==='sweater'){if(y>1.24)return out2;if(Math.sin(x*140)>.75)return shade(out,-.1);}
    if(t==='tracksuit'){if(z>0&&Math.abs(x)<.005)return '#e5e7eb';if(Math.abs(x)>D.sw*.62&&y>1.0)return out2;}
    if(t==='hoodie'&&z>0&&y>.88&&y<.97&&Math.abs(x)<.065)return P.outS;
    return out;});
  geos.push(tg);
  [1,-1].forEach(s=>geos.push(g3paint(g3sph(.046,s*(D.sw-.025),1.212,0,1,.9,.9),out)));
  // buttons / details
  if(t==='uniform'||t==='idol')[0,1,2].forEach(i=>geos.push(g3paint(g3sph(.006,0,1.02+i*.03,fz(1.02+i*.03),1,1,.6,8),'#f5c542')));
  if(t==='military'||t==='coat'||t==='chef')[0,1,2,3].forEach(i=>{const y=1.17-i*.05;[-1,1].forEach(s=>geos.push(g3paint(g3sph(.007,s*.03,y,fz(y)-.004,1,1,.6,8),t==='chef'?'#ddd':'#e8c04a')));});
  if(t==='military'||t==='coat')geos.push(g3paint(g3box(.03,.04,.012,0,.977,fz(.977)),'#e8c04a'));
  if(t==='armor')geos.push(g3paint(g3sph(.022,0,1.12,fz(1.12),1,1,.5),out2));
  if(t==='hoodie')geos.push(g3paint(g3torus(.075,.03,0,1.255,-.03,Math.PI/2.4),out));
  if(t==='uniform'||t==='idol'){const bc=L.bowC||'#1b2550';[-1,1].forEach(s=>geos.push(g3paint(g3sph(.022,s*.022,1.255,fz(1.25)+.012,1,.7,.5),bc)));geos.push(g3paint(g3sph(.009,0,1.255,fz(1.25)+.018),bc));}
  if(t==='suit')geos.push(g3paint(g3box(.022,.016,.01,0,1.255,fz(1.25)+.006),out2));
  // neck
  geos.push(g3paint(g3cyl(.031,.034,.11,0,1.32,0),P.skin));
  // arms
  const [lp,rp]=(L.pose||'down-down').split('-');const hands={};
  [[lp,-1],[rp,1]].forEach(([type,s])=>{
    const J=armJoints(type,s,D);const w=D.arm;
    const up=g3tube([J.sh,J.sh.clone().lerp(J.el,.5),J.el],t2=>w[0]+(w[1]-w[0])*t2,{segs:10,rs:12});
    const dir=J.wr.clone().sub(J.el).normalize();const wr2=J.wr.clone().sub(dir.clone().multiplyScalar(.012));
    const fo=g3tube([J.el,J.el.clone().lerp(wr2,.5),wr2],t2=>w[1]+(w[2]-w[1])*t2,{segs:10,rs:12});
    g3paint(up,out);g3paint(fo,(x,y,z)=>V3(x,y,z).distanceTo(wr2)<.03?out2:out);
    geos.push(up,fo,g3paint(g3sph(w[1]*1.02,J.el.x,J.el.y,J.el.z),out));
    const hp=J.wr.clone().add(dir.clone().multiplyScalar(.022));
    const hg=new THREE.SphereGeometry(.024,14,10);hg.scale(1,1.35,.8);hg.lookAt(dir);hg.rotateX(0);hg.translate(hp.x,hp.y,hp.z);
    geos.push(g3paint(hg,P.skin));hands[s]=hp;
  });
  parts.hands=hands;
  // lower body
  const b=L.bottom||'skirt';const legs=(top,col)=>{[-1,1].forEach(s=>{const lx=s*D.lx;
      const lg=g3lathe([[0,.05],[.03,.06],[.036,.12],[.041,.22],[.039,.3],[.034,.38],[.042,.45],[.055,.56],[.063,.7],[.066,top-.02],[.05,top],[0,top+.01]],20);lg.translate(lx,0,0);
      g3paint(lg,(x,y,z)=>P.legs&&y<(L.legH?W(L.legH):.46)?(Math.abs(y-(L.legH?W(L.legH):.46))<.012?shade(P.legs,.25):P.legs):(col&&y>top-.12?col:P.skin));geos.push(lg);
      if(L.acc&&L.acc.includes('kneeglow'))geos.push(g3paint(g3sph(.03,lx,.4,.03),'#43ff8e'));
      geos.push(g3paint(g3sph(.042,lx,.035,.022,1,.75,1.75),P.shoe));});};
  if(b==='pants'){[-1,1].forEach(s=>{const lx=s*D.lx;const pg=g3lathe([[0,.06],[.046,.06],[.05,.2],[.054,.4],[.064,.6],[.074,.78],[.078,.88],[0,.9]],22);pg.translate(lx,0,0);geos.push(g3paint(pg,P.pants));geos.push(g3paint(g3sph(.044,lx,.035,.024,1,.75,1.75),P.shoe));});
    geos.push(g3paint(g3sph(D.hr*.98,0,.87,0,1,.6,.72),P.pants));}
  else if(b==='longskirt'||t==='robe'){const sk=g3lathe([[D.wr*1.04,.995],[D.hr*1.08,.88],[D.hr*1.35,.5],[D.hr*1.6,.06],[0,.05]],56);sk.scale(1,1,.85);g3paint(sk,(x,y)=>y<.1?out2:out);geos.push(sk);[-1,1].forEach(s=>geos.push(g3paint(g3sph(.04,s*.05,.04,.08,1,.7,1.5),P.shoe)));}
  else if(b==='shorts'){legs(.86,null);[-1,1].forEach(s=>{const pg=g3lathe([[0,.6],[.07,.6],[.074,.75],[.078,.88],[0,.9]],20);pg.translate(s*D.lx,0,0);geos.push(g3paint(pg,P.pants));});geos.push(g3paint(g3sph(D.hr*.98,0,.87,0,1,.6,.72),P.pants));}
  else{ // skirt / coat
    legs(.86,null);
    const coat=t==='coat';const hem=coat?.46:.66;const flare=coat?1.3:1.45;
    if(!coat){const pt=g3lathe([[D.hr*1.3,.69],[D.hr*1.46,.645],[D.hr*1.4,.635]],56);pt.scale(1,1,.82);geos.push(g3paint(pt,'#ffffff'));}
    const sk=g3lathe([[D.wr*1.04,.998],[D.hr*1.06,.89],[D.hr*(flare-.12),.76],[D.hr*flare,hem]],64);sk.scale(1,1,.82);
    const p=sk.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ph=Math.atan2(x,z);const k=Math.max(0,(.95-y)/.35);const f=1+(coat?.015:.05)*Math.sin(ph*16)*k;p.setXYZ(i,x*f,y,z*f);}sk.computeVertexNormals();
    const skc=coat||!L.skirtC?out:L.skirtC;g3paint(sk,(x,y)=>y<hem+.022?out2:skc);geos.push(sk);
  }
  // extras on body
  const acc=L.acc||[];
  if(acc.includes('epaulettes')||t==='military')[1,-1].forEach(s=>{geos.push(g3paint(g3box(.07,.016,.06,s*(D.sw-.01),1.245,0,0,s*-.15),'#e8c04a'));for(let i=0;i<5;i++)geos.push(g3paint(g3cyl(.003,.003,.03,s*(D.sw+.02-i*.012),1.225,.022),'#e8c04a'));});
  if(acc.includes('medals')){[['#b91c1c',0],['#1d4ed8',.014],['#15803d',.028]].forEach(([cl,dy])=>geos.push(g3paint(g3box(.03,.011,.008,-.055,1.13-dy,fz(1.13-dy)),cl)));geos.push(g3paint(g3cyl(.014,.014,.006,-.055,1.07,fz(1.07),Math.PI/2,0,5),'#facc15'));}
  if(acc.includes('collar'))[1,-1].forEach(s=>geos.push(g3paint(g3box(.07,.14,.01,s*.07,1.32,-.03,s*.5,s*-.25),out2)));
  if(acc.includes('cape')){const cp=g3lathe([[D.sw*1.02,1.23],[D.sw*1.25,.9],[D.sw*1.55,.4],[D.sw*1.7,.06]],32,Math.PI*.55,Math.PI*.9);cp.scale(1,1,.75);geos.push(g3paint(cp,L.capeC||'#7f1d1d'));}
  if(acc.includes('burgerpad')){const x=D.sw+.01;[['#e9a23b',.02,.03],['#16a34a',.006,.012],['#7c2d12',.016,0],['#e9a23b',.014,-.016]].forEach(([cl,h,dy])=>geos.push(g3paint(g3cyl(.05,.05,h,x,1.26+dy,0,0,0,20),cl)));}
  if(acc.includes('coinhalo'))geos.push(g3paint(g3cyl(.36,.36,.012,0,1.25,-.25,Math.PI/2,0,48),(x,y)=>Math.hypot(x,y-1.25)>.33?'#94a3b8':'#e5e7eb'));
  return geos;
}

// ---------- head ----------
function sphP(az,el,r){return V3(r*Math.sin(az)*Math.cos(el)*.9,r*Math.sin(el),r*Math.cos(az)*Math.cos(el)*.93);}
function buildHead(c,L,P,R){
  const geos=[],tails=[],glass=[];const rnd=srand(c.id);
  const hairCol=(x,y,z)=>{const t=Math.max(0,Math.min(1,(y+R*4)/(R*5.2)));let col=mix(P.hairS,shade(P.hair,.1),t);if(z>R*.2&&y>R*.42&&y<R*.62)col=mix(col,P.hairH,.75);return col;};
  // skull + ears
  geos.push(g3paint(g3head(R,48,1),P.skin));
  [1,-1].forEach(s=>geos.push(g3paint(g3sph(R*.2,s*R*.88,-R*.12,-R*.05,.55,1,.8),P.skin)));
  // hair shell
  const bang=L.bang||'full',hs=L.hs||'short';
  const sh=new THREE.SphereGeometry(1,48,36);const sp=sh.attributes.position;const rr=bang==='buzz'?1.04:1.1;
  for(let i=0;i<sp.count;i++){let x=sp.getX(i),y=sp.getY(i),z=sp.getZ(i);
    if(y<0){const k=-y;x*=1-.18*k;z*=1-.1*k;if(hs==='bob'){y*=1.45;x*=1.08;}else if(hs==='short'||hs==='spiky'||hs==='buns2'||hs==='bun'){y*=1.0;}else y*=1.2;}
    let s=rr;if(z>.22&&y<(bang==='slick'?.38:.46)&&!(hs==='bob'&&Math.abs(x)>.62))s=.88;
    if((hs==='short'||hs==='spiky')&&y<-.62)y=-.62;
    sp.setXYZ(i,x*.94*R*s,(y*R+R*.05)*s/ (s<1?1:1),(z*.97*R-R*.03)*s);}
  sh.computeVertexNormals();geos.push(g3paint(sh,hairCol));
  // bangs
  const ref=(t,p)=>p.clone().normalize();
  const strand=(a,w,flat)=>g3paint(g3tube(a,t=>w*Math.pow(1-t,.8)+.0015,{segs:16,rs:8,flat:flat||.42,ref}),hairCol);
  if(bang!=='buzz'&&bang!=='slick'){
    const n=bang==='spiky'?9:11;
    for(let i=0;i<n;i++){const u=i/(n-1);const az=-1.05+u*2.1;let tipEl=bang==='hime'?.12:.08+rnd()*.14;let drift;
      if(bang==='parted')drift=(u<.5?-1:1)*(.12+rnd()*.1);else if(bang==='side')drift=-.2-rnd()*.1;else if(bang==='swept')drift=.2+rnd()*.1;else if(bang==='messy')drift=(rnd()-.5)*.35;else drift=(rnd()-.5)*.12;
      if(bang==='hime')drift=0;if(bang==='side')tipEl=-.05+u*.3;if(bang==='spiky')tipEl=.18+rnd()*.12;
      const edge=Math.abs(az)>.8?-.15:0;
      geos.push(strand([sphP(az,.98,R*1.06),sphP(az+drift*.45,(.98+tipEl)/2,R*1.17),sphP(az+drift,tipEl+edge,R*1.07)],R*(.2+rnd()*.06)));}
  }
  if(bang==='slick')for(let i=0;i<7;i++){const az=-.8+i/6*1.6;geos.push(strand([sphP(az,.35,R*1.03),sphP(az*.9,.8,R*1.16),sphP(az*.7,1.3,R*1.1)],R*.24,.4));}
  if(bang==='spiky'||hs==='spiky')for(let i=0;i<11;i++){const az=Math.PI*(.25+i/10*1.5);const el=.35+(i%3)*.3;const base=sphP(az,el,R*.95);const tip=sphP(az,el+.15,R*1.75+rnd()*R*.3);geos.push(g3paint(g3tube([base,base.clone().lerp(tip,.5),tip],t=>R*.32*(1-t)+.002,{segs:10,rs:10}),hairCol));}
  // side locks
  const lockEnd=hs==='short'||hs==='spiky'||hs==='buns2'||hs==='bun'?-1.05:(hs==='bob'?-1.35:-2.2);
  if(bang!=='buzz'&&bang!=='slick')[1,-1].forEach(s=>{geos.push(g3paint(g3tube([sphP(s*1.25,.55,R*1.05),sphP(s*1.32,-.1,R*1.08),V3(s*R*.86,R*lockEnd*.6,R*.35),V3(s*R*.8,R*lockEnd,R*.3)],t=>R*.2*Math.pow(1-t,.7)+.002,{segs:20,rs:8,flat:.45,ref:(t,p)=>V3(p.x,0,p.z).normalize()}),hairCol));});
  // back hair styles
  if(hs==='long'||hs==='hime'){const end=hs==='hime'?-3.6:-4.4;geos.push(g3paint(g3tube([V3(0,R*.5,-R*.6),V3(0,-R*.4,-R*1.05),V3(0,-R*2,-R*1.0),V3(0,R*end,-R*.85)],t=>R*(1.12-.15*t)*(t>.92&&hs!=='hime'?(1-(t-.92)*8):1),{segs:24,rs:20,flat:.38,ref:V3(0,0,-1)}),hairCol));}
  if(hs==='twin')[1,-1].forEach(s=>{const tg=g3tube([V3(s*R*.85,R*.45,-R*.2),V3(s*R*1.5,R*.15,-R*.35),V3(s*R*1.75,-R*2,-R*.4),V3(s*R*1.55,-R*4.4,-R*.3),V3(s*R*1.7,-R*5.6,-R*.2)],t=>R*(.32+.25*Math.sin(Math.PI*Math.min(1,t*1.4)))*(1-t*.75)+.002,{segs:28,rs:12,flat:.8});g3paint(tg,hairCol);tg.translate(-s*R*.85,-R*.45,R*.2);tails.push({g:tg,pivot:V3(s*R*.85,R*.45,-R*.2),s});geos.push(g3paint(g3sph(R*.13,s*R*.85,R*.45,-R*.2),'#f472b6'));});
  if(hs==='pony'){const tg=g3tube([V3(0,R*.65,-R*.85),V3(0,R*.5,-R*1.35),V3(0,-R*1.5,-R*1.35),V3(R*.2,-R*3.6,-R*1.1)],t=>R*(.34-.25*t)+.002,{segs:22,rs:12,flat:.8});g3paint(tg,hairCol);tg.translate(0,-R*.65,R*.85);tails.push({g:tg,pivot:V3(0,R*.65,-R*.85),s:1});}
  if(hs==='bun')geos.push(g3paint(g3sph(R*.42,0,R*1.0,-R*.45),hairCol));
  if(hs==='buns2')[1,-1].forEach(s=>geos.push(g3paint(g3sph(R*.36,s*R*.78,R*.82,-R*.15),hairCol)));
  if(L.ahoge)geos.push(g3paint(g3tube([V3(0,R*1.1,R*.1),V3(R*.12,R*1.5,R*.2),V3(R*.4,R*1.45,R*.35)],t=>R*.09*(1-t)+.001,{segs:12,rs:6,flat:.5}),hairCol));
  // animal ears
  const ec=L.earC||P.hair;
  if(L.ears==='bunny')[1,-1].forEach(s=>{geos.push(g3paint(g3tube([V3(s*R*.35,R*.95,0),V3(s*R*.55,R*1.8,-R*.05),V3(s*R*.7,R*2.6,-R*.15)],t=>R*.26*Math.sin(Math.PI*(.15+t*.8))+.002,{segs:16,rs:10,flat:.4,ref:V3(0,0,1)}),(x,y,z)=>z>R*.04?'#ffb3c6':ec));});
  if(L.ears==='cat')[1,-1].forEach(s=>geos.push(g3paint(g3tube([V3(s*R*.55,R*.82,0),V3(s*R*.72,R*1.35,0),V3(s*R*.82,R*1.62,-R*.02)],t=>R*.36*(1-t)+.001,{segs:10,rs:10,flat:.45,ref:V3(0,0,1)}),(x,y,z)=>z>R*.06?'#ffb3c6':ec)));
  if(L.ears==='pika')[1,-1].forEach(s=>geos.push(g3paint(g3sph(R*.36,s*R*.78,R*.95,0,1,1,.45),(x,y,z)=>z>R*.08?'#ffb3c6':ec)));
  // accessories
  const acc=L.acc||[];
  acc.forEach(a=>{
    const H=(r)=>{const g=new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2);g.scale(r*.95,r*.75,r*.98);return g;};
    if(a==='crown'){geos.push(g3paint(g3cyl(R*.55,R*.6,R*.38,0,R*1.12,-R*.05,0,0,20),'#ffd84d'));for(let i=0;i<7;i++){const q=i/7*Math.PI*2;geos.push(g3paint(g3cone(R*.1,R*.36,Math.sin(q)*R*.55,R*1.46,Math.cos(q)*R*.55-R*.05),'#ffd84d'));}geos.push(g3paint(g3sph(R*.1,0,R*1.12,R*.52),'#e0245e'));}
    if(a==='tiara'){geos.push(g3paint(g3torus(R*.88,R*.04,0,R*.68,R*.12,-Math.PI/2.6,0,Math.PI),'#e5e7eb'));geos.push(g3paint(g3sph(R*.09,0,R*.9,R*.82,1,1.3,.6),'#3b82f6'));}
    if(a==='laurel'){geos.push(g3paint(g3torus(R*1.04,R*.05,0,R*.55,0,Math.PI/2),'#33691e'));for(let i=0;i<18;i++){const q=i/18*Math.PI*2;geos.push(g3paint(g3sph(R*.16,Math.sin(q)*R*1.05,R*.58,Math.cos(q)*R*1.05,1,.45,.7),'#7cb342'));}}
    if(a==='ushanka'){const g=H(R*1.22);g.translate(0,R*.55,0);geos.push(g3paint(g,'#6b4f3a'));geos.push(g3paint(g3torus(R*1.1,R*.18,0,R*.58,0,Math.PI/2),'#b09070'));[1,-1].forEach(s=>geos.push(g3paint(g3box(R*.22,R*.9,R*.7,s*R*1.05,R*.1,0),'#b09070')));geos.push(g3paint(g3cyl(R*.12,R*.12,R*.05,0,R*.75,R*1.13,Math.PI/2,0,5),'#d32f2f'));}
    if(a==='hardhat'){const hg=new THREE.SphereGeometry(R*1.1,24,12,0,Math.PI*2,0,Math.PI/2);hg.translate(0,R*.55,-R*.02);geos.push(g3paint(hg,'#f59e0b'));geos.push(g3paint(g3cyl(R*1.25,R*1.25,R*.05,0,R*.58,R*.08,0,0,32),'#f59e0b'));}
    if(a==='herbcrown'){geos.push(g3paint(g3torus(R*1.04,R*.05,0,R*.55,0,Math.PI/2),'#3f6212'));for(let i=0;i<18;i++){const q=i/18*Math.PI*2;geos.push(g3paint(g3sph(R*.15,Math.sin(q)*R*1.05,R*.6,Math.cos(q)*R*1.05,1,.5,.7),['#16a34a','#a3e635','#94a3b8','#65a30d'][i%4]));}}
    if(a==='neonhat'){geos.push(g3paint(g3cyl(R*.7,R*.7,R*1.2,0,R*1.45,-R*.05,0,0,24),'#0f172a'));geos.push(g3paint(g3cyl(R*1.3,R*1.3,R*.06,0,R*.86,-R*.05,0,0,32),'#f0abfc'));geos.push(g3paint(g3cyl(R*.72,R*.72,R*.2,0,R*1.0,-R*.05,0,0,24),'#22d3ee'));}
    if(a==='sharkfin')geos.push(g3paint(g3cone(R*.3,R*1.1,0,R*1.35,-R*.25,-.35),'#64748b'));
    if(a==='antenna')[1,-1].forEach(s=>{geos.push(g3paint(g3cyl(R*.03,R*.03,R*.8,s*R*.5,R*1.25,0,0,-s*.3),'#475569'));geos.push(g3paint(g3sph(R*.1,s*R*.65,R*1.62,0),'#f43f5e'));});
    if(a==='horns'){const g=H(R*1.2);g.translate(0,R*.45,0);geos.push(g3paint(g,'#9ca3af'));geos.push(g3paint(g3torus(R*1.13,R*.07,0,R*.47,0,Math.PI/2),'#6b7280'));[1,-1].forEach(s=>geos.push(g3paint(g3tube([V3(s*R*.95,R*.8,0),V3(s*R*1.6,R*1.1,0),V3(s*R*1.7,R*1.9,-R*.1),V3(s*R*1.45,R*2.4,-R*.1)],t=>R*.18*(1-t)+.002,{segs:14,rs:10}),'#fef3c7')));}
    if(a==='tricorn'){const g=g3cyl(R*1.45,R*1.45,R*.08,0,R*.72,0,0,0,3);g.rotateY(Math.PI/6);geos.push(g3paint(g,'#1b1f2e'));const g2=H(R*1.05);g2.translate(0,R*.75,0);geos.push(g3paint(g2,'#1b1f2e'));}
    if(a==='chef'){geos.push(g3paint(g3cyl(R*.78,R*.75,R*.45,0,R*.95,-R*.05,0,0,24),'#ffffff'));[[-.45,1.35],[0,1.55],[.45,1.35]].forEach(([dx,dy])=>geos.push(g3paint(g3sph(R*.5,dx*R,dy*R,-R*.05),'#f8f8f8')));}
    if(a==='cap'||a==='starcap'||a==='mcap'){const g=g3cyl(R*1.28,R*1.05,R*.5,0,R*.86,-R*.06,-.12,0,32);geos.push(g3paint(g,(x,y)=>y>R*1.05?shade(P.out,.08):P.out));geos.push(g3paint(g3torus(R*1.07,R*.06,0,R*.62,-R*.02,Math.PI/2),a==='starcap'?'#b91c1c':P.out2));
      const br=new THREE.CylinderGeometry(R*.85,R*.85,R*.05,24,1,false,-Math.PI/2.2,Math.PI/1.1);br.scale(1,1,.8);br.translate(0,R*.56,R*.3);geos.push(g3paint(br,'#111'));
      geos.push(g3paint(g3cyl(R*.16,R*.16,R*.05,0,R*.95,R*.93,Math.PI/2.4,0,a==='cap'?16:5),a==='cap'?P.out2:(a==='starcap'?'#d32f2f':'#facc15')));}
    if(a==='headband'){geos.push(g3paint(g3torus(R*1.06,R*.07,0,R*.5,0,Math.PI/2+.25),P.out2));[1,-1].forEach(s=>geos.push(g3paint(g3tube([V3(s*R*.2,R*.6,-R*1.0),V3(s*R*.6,R*.3,-R*1.3),V3(s*R*.9,R*.1,-R*1.4)],R*.07,{segs:8,rs:6,flat:.3}),P.out2)));}
    if(a==='headset'||a==='headphones'){const c2=a==='headset'?'#222':P.out2;geos.push(g3paint(g3torus(R*1.12,R*.06,0,R*.1,0,0,0,Math.PI),c2));[1,-1].forEach(s=>geos.push(g3paint(g3cyl(R*.3,R*.3,R*.2,s*R*1.0,R*0,0,0,Math.PI/2,20),c2)));if(a==='headset')geos.push(g3paint(g3tube([V3(-R*1.0,-R*.1,R*.1),V3(-R*.85,-R*.75,R*.6),V3(-R*.35,-R*.85,R*.95)],R*.035,{segs:10,rs:6}),'#222'));}
    if(a==='visor'){const g=new THREE.CylinderGeometry(R*1.06,R*1.06,R*.36,32,1,true,-Math.PI/2.1,Math.PI/1.05);g.scale(.9,1,.95);g.translate(0,-R*.18,0);glass.push({g,col:P.out2,op:.5});}
    if(a==='goggles'){geos.push(g3paint(g3torus(R*1.08,R*.05,0,R*.55,0,Math.PI/2),'#334155'));[1,-1].forEach(s=>{geos.push(g3paint(g3torus(R*.25,R*.07,s*R*.38,R*.62,R*.96,-.25),'#334155'));glass.push({g:g3sph(R*.24,s*R*.38,R*.62,R*.95,1,1,.3),col:'#7dd3fc',op:.75});});}
    if(a==='glasses'){[1,-1].forEach(s=>geos.push(g3paint(g3torus(R*.29,R*.028,s*R*.36,-R*.28,R*1.0,-.12,s*.25),'#2b2b3a')));geos.push(g3paint(g3cyl(R*.025,R*.025,R*.2,0,-R*.25,R*1.05,0,Math.PI/2,6),'#2b2b3a'));}
    if(a==='monocle')geos.push(g3paint(g3torus(R*.3,R*.04,-R*.36,-R*.28,R*1.0,-.12,-.25),'#d4a017'));
    if(a==='tophat'){geos.push(g3paint(g3cyl(R*.7,R*.7,R*1.2,0,R*1.45,-R*.05,0,0,24),'#15151c'));geos.push(g3paint(g3cyl(R*1.3,R*1.3,R*.06,0,R*.86,-R*.05,0,0,32),'#15151c'));geos.push(g3paint(g3cyl(R*.72,R*.72,R*.2,0,R*1.0,-R*.05,0,0,24),P.out2));}
    if(a==='bonnet'){geos.push(g3paint(g3sph(R*1.2,0,R*.85,-R*.05,1,.32,1),'#1e3a8a'));geos.push(g3paint(g3torus(R*1.07,R*.07,0,R*.72,-R*.05,Math.PI/2),'#b91c1c'));geos.push(g3paint(g3sph(R*.18,0,R*1.25,-R*.05),'#dc2626'));}
    if(a==='sunhat'){geos.push(g3paint(g3cyl(R*1.85,R*1.85,R*.05,0,R*.72,0,.12,0,40),'#ecd08a'));const g=H(R*1.12);g.translate(0,R*.74,0);geos.push(g3paint(g,'#ecd08a'));geos.push(g3paint(g3torus(R*1.08,R*.08,0,R*.8,0,Math.PI/2),'#38bdf8'));}
    if(a==='rayhood'){const g=new THREE.SphereGeometry(1,32,16);g.scale(R*3.1,R*.45,R*1.7);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setZ(i,z-Math.abs(x)*.25);}g.computeVertexNormals();g.translate(0,R*1.0,-R*.25);geos.push(g3paint(g,(x,y)=>y>R*.95?P.out:P.out2));geos.push(g3paint(g3tube([V3(0,R*1.0,-R*1.6),V3(0,R*.6,-R*2.6),V3(R*.3,-R*.8,-R*3.2)],t=>R*.12*(1-t)+.002,{segs:12,rs:6}),P.out));[1,-1].forEach(s=>{geos.push(g3paint(g3sph(R*.14,s*R*.35,R*1.4,R*.9),'#fff'));geos.push(g3paint(g3sph(R*.07,s*R*.35,R*1.42,R*1.02),'#000'));});}
    if(a==='nuthood'){const g=new THREE.SphereGeometry(1,32,20,0,Math.PI*2,0,Math.PI*.62);g.scale(R*1.25,R*1.6,R*1.2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>R*.9){const k=(y-R*.9)/(R*.7);p.setX(i,p.getX(i)*(1-k*.7));p.setZ(i,p.getZ(i)*(1-k*.7));}}g.computeVertexNormals();g.translate(0,R*.1,-R*.12);geos.push(g3paint(g,(x,y,z)=>Math.abs(x)<R*.05&&z>0?'#3b2414':'#7a4a24'));}
    if(a==='peelhood'){[0,1,2,3].forEach(i=>{const q=-1.6+i*1.05;geos.push(g3paint(g3tube([V3(0,R*1.7,0),sphP(q,.9,R*1.35),sphP(q,-.4,R*1.25),sphP(q*1.05,-1.2,R*1.3)],t=>R*.38*Math.sin(Math.PI*(.12+t*.82))+.003,{segs:18,rs:10,flat:.3,ref:(t,p)=>p.clone().normalize()}),'#ffe14d'));});geos.push(g3paint(g3cyl(R*.08,R*.12,R*.3,0,R*1.8,0),'#7c4a12'));}
    if(a==='duckcap'){const g=H(R*1.16);g.translate(0,R*.55,0);geos.push(g3paint(g,'#e5e7eb'));geos.push(g3paint(g3sph(R*.5,0,R*.6,R*1.15,1,.25,.8),'#ff8a1e'));[1,-1].forEach(s=>geos.push(g3paint(g3sph(R*.1,s*R*.4,R*1.05,R*.85),'#111')));}
    if(a==='crabclip'){geos.push(g3paint(g3sph(R*.22,R*.75,R*.75,R*.35,1,.7,.7),'#d9822b'));[1,-1].forEach(s=>geos.push(g3paint(g3sph(R*.1,R*.75+s*R*.28,R*.92,R*.4),'#d9822b')));}
    if(a==='starclips')[1,-1].forEach(s=>{const g=new THREE.OctahedronGeometry(R*.2);g.scale(1,1,.4);g.translate(s*R*.8,R*.65,R*.45);geos.push(g3paint(g,'#ffd84a'));});
    if(a==='sprinkles')['#ef4444','#3b82f6','#eab308','#22c55e','#ec4899','#a855f7'].forEach((cl,i)=>geos.push(g3paint(g3cyl(R*.035,R*.035,R*.2,Math.sin(i)*R*.7,R*(.9+(i%2)*.12),Math.cos(i*1.7)*R*.4+R*.3,i,i*.7,6),cl)));
    if(a==='hexhalo')for(let i=0;i<10;i++){const q=i/10*Math.PI*2;geos.push(g3paint(g3cyl(R*.22,R*.22,R*.06,Math.cos(q)*R*2.3,Math.sin(q)*R*2.3,-R*.6,Math.PI/2,0,6),P.out2));}
    if(a==='dinohood'){const g=H(R*1.22);g.scale(1,1.1,1.1);g.translate(0,R*.4,-R*.05);geos.push(g3paint(g,'#4d9a3a'));for(let i=0;i<6;i++){geos.push(g3paint(g3cone(R*.16,R*.42,0,R*(1.35-i*.35),-R*(.2+i*.28)-R*.2,-.6-i*.2),'#f59e0b'));}[1,-1].forEach(s=>{geos.push(g3paint(g3sph(R*.12,s*R*.45,R*1.05,R*.9),'#fff'));geos.push(g3paint(g3sph(R*.06,s*R*.45,R*1.07,R*1.0),'#000'));});}
    if(a==='jellyhat'){const g=H(R*1.35);g.translate(0,R*.55,0);glass.push({g,col:'#f9a8d4',op:.55});for(let i=0;i<8;i++){const q=i/8*Math.PI*2;geos.push(g3paint(g3tube([V3(Math.sin(q)*R*1.15,R*.55,Math.cos(q)*R*1.15),V3(Math.sin(q)*R*1.25,-R*.6,Math.cos(q)*R*1.25),V3(Math.sin(q+.3)*R*1.2,-R*1.8,Math.cos(q+.3)*R*1.2)],t=>R*.06*(1-t)+.002,{segs:12,rs:6}),'#f472b6'));}}
    if(a==='clip'){const g=new THREE.TorusGeometry(R*.22,R*.035,6,24);g.scale(1,2.2,1);g.rotateZ(.4);g.translate(R*.8,R*.6,R*.45);geos.push(g3paint(g,'#cbd5e1'));}
  });
  return {geos,tails,glass};
}

// ---------- props ----------
function buildProp(p,h,P){
  const g=[];const x=h.x,y=h.y,z=h.z+.01;
  switch(p){
    case 'napoleon':[['#f3d8a6',.04],['#fff8e1',.028],['#d9a55c',.016],['#fff8e1',.004],['#c98f44',-.01]].forEach(([c,dy])=>g.push(g3paint(g3box(.15,.012,.07,x+.05,y+dy,z+.02,0,-.15),c)));break;
    case 'flag':g.push(g3paint(g3cyl(.006,.006,.75,x,y+.2,z),'#78716c'));g.push(g3paint(g3box(.002,.12,.16,x,y+.5,z+.08,Math.PI/2),'#e8cf86'));break;
    case 'disc':g.push(g3paint(g3cyl(.1,.1,.014,x+.03,y+.02,z+.04,1.1),(X,Y,Z)=>Math.hypot(X-x-.03,Z-z-.04)>.085?'#e5e7eb':'#22c55e'));break;
    case 'moneybag':g.push(g3paint(g3sph(.06,x,y-.03,z+.03,1,1.1,1),'#a16207'));g.push(g3paint(g3cyl(.02,.03,.03,x,y+.04,z+.03),'#7a4a07'));break;
    case 'tablet':g.push(g3paint(g3box(.13,.09,.008,x+.02,y+.04,z+.03,0,-.1),'#0f172a'));g.push(g3paint(g3box(.115,.075,.002,x+.02,y+.04,z+.036,0,-.1),'#0f3d24'));break;
    case 'chart':g.push(g3paint(g3box(.13,.09,.006,x+.02,y+.04,z+.03,0,-.1),'#ffffff'));g.push(g3paint(g3box(.1,.006,.002,x+.02,y+.04,z+.034,0,.3),'#ef4444'));break;
    case 'lever':g.push(g3paint(g3box(.08,.03,.06,x,y-.02,z+.03),'#334155'));g.push(g3paint(g3cyl(.006,.006,.12,x,y+.05,z+.03),'#94a3b8'));g.push(g3paint(g3sph(.016,x,y+.11,z+.03),'#ef4444'));break;
    case 'boba':g.push(g3paint(g3cyl(.034,.028,.11,x+.01,y+.02,z+.03),(X,Y)=>Y<y-.02?'#3b2414':'#f5d0a9'));g.push(g3paint(g3cyl(.036,.036,.008,x+.01,y+.08,z+.03),'#fff'));g.push(g3paint(g3cyl(.005,.005,.09,x+.01,y+.12,z+.03),'#ec4899'));break;
    case 'icecream':g.push(g3paint(g3cone(.024,.08,x,y-.01,z+.03,Math.PI),'#d6a15a'));g.push(g3paint(g3sph(.03,x,y+.045,z+.03),'#a7d987'));break;
    case 'bowl':{const bg=new THREE.SphereGeometry(.06,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2);bg.translate(x,y+.02,z+.05);g.push(g3paint(bg,'#fff'));['#ef4444','#f59e0b','#22c55e','#3b82f6'].forEach((c,i)=>g.push(g3paint(g3torus(.008,.004,x-.03+i*.02,y+.022,z+.05,Math.PI/2),c)));break;}
    case 'shoe':g.push(g3paint(g3sph(.05,x+.02,y,z+.03,1.5,.6,.8),'#3b2414'));break;
    case 'bagpipe':g.push(g3paint(g3sph(.06,x,y,z+.04,1,.8,.8),'#14532d'));[[-.03,.15],[0,.18],[.03,.14]].forEach(([dx,l])=>g.push(g3paint(g3cyl(.006,.006,l,x+dx,y+l/2,z+.02,0,dx*4),'#3b2414')));break;
    case 'pie':g.push(g3paint(g3cyl(.1,.09,.025,x+.02,y+.02,z+.06),(X,Y)=>Y>y+.03?'#7a4a24':'#c98f44'));break;
    case 'paddle':g.push(g3paint(g3cyl(.007,.007,.22,x,y+.06,z+.02),'#d6b370'));g.push(g3paint(g3sph(.03,x,y+.2,z+.02,1,1.6,.3),'#d6b370'));break;
    case 'tulip':g.push(g3paint(g3cyl(.004,.004,.14,x,y+.05,z+.02),'#16a34a'));g.push(g3paint(g3sph(.024,x,y+.13,z+.02,1,1.3,1),'#f43f5e'));break;
    case 'burger':[['#e9a23b',.025,.045],['#16a34a',.006,.028],['#7c2d12',.02,.014],['#facc15',.006,.0],['#7c2d12',.02,-.014],['#e9a23b',.02,-.034]].forEach(([c,hh,dy])=>g.push(g3paint(g3cyl(.06,.06,hh,x+.02,y+dy,z+.04,0,0,20),c)));break;
    case 'speaker':g.push(g3paint(g3box(.1,.08,.06,x+.02,y+.02,z+.04),'#1f2937'));g.push(g3paint(g3cyl(.026,.03,.01,x+.02,y+.02,z+.075,Math.PI/2),'#9ca3af'));break;
    case 'claw':g.push(g3paint(g3sph(.05,x+.02,y+.02,z+.03,1.2,.8,.6),'#d9822b'));g.push(g3paint(g3sph(.03,x+.06,y+.06,z+.03,1.2,.6,.6),'#d9822b'));break;
    case 'laser':g.push(g3paint(g3cyl(.02,.024,.16,x+.06,y,z+.04,0,Math.PI/2),'#475569'));g.push(g3paint(g3sph(.012,x+.14,y,z+.04),'#ef4444'));break;
    case 'hay':g.push(g3paint(g3cyl(.05,.05,.04,x,y,z+.04,Math.PI/2.4),'#e8cf86'));break;
    case 'waffle':g.push(g3paint(g3box(.15,.15,.02,x+.03,y+.03,z+.05),(X,Y)=>((Math.floor((X-x)*60)+Math.floor((Y-y)*60))%2)?'#f59e0b':'#b45309'));break;
    case 'mic':g.push(g3paint(g3cyl(.008,.008,.08,x,y+.03,z+.03),'#374151'));g.push(g3paint(g3sph(.02,x,y+.08,z+.03),'#d1d5db'));break;
    case 'formula':g.push(g3paint(g3box(.09,.11,.006,x+.02,y+.05,z+.04,0,-.15),'#fffbe8'));break;
    case 'airguitar':break;
    case 'pickaxe':g.push(g3paint(g3cyl(.007,.007,.3,x,y+.08,z+.02),'#a16207'));g.push(g3paint(g3tube([V3(x-.09,y+.2,z+.02),V3(x,y+.24,z+.02),V3(x+.09,y+.2,z+.02)],t=>.012*(1-Math.abs(t-.5))+.004,{segs:10,rs:6}),'#9ca3af'));break;
    case 'radio':g.push(g3paint(g3box(.12,.09,.06,x+.02,y+.02,z+.04),'#57534e'));for(let i=0;i<3;i++)g.push(g3paint(g3cyl(.008,.01,.035,x-.015+i*.025,y+.08,z+.04),'#fde68a'));g.push(g3paint(g3cyl(.002,.002,.16,x+.06,y+.12,z+.04),'#1f2937'));break;
    case 'crate':g.push(g3paint(g3box(.14,.1,.09,x+.02,y,z+.05),(X,Y)=>Math.abs(Y-y)<.008?'#7c4a12':'#c08a4a'));break;
    case 'book':g.push(g3paint(g3box(.1,.13,.025,x+.02,y+.04,z+.04,0,-.1),(X,Y,Z)=>Z>z+.05?'#fffbe8':'#3b2f6b'));break;
    case 'flask':g.push(g3paint(g3sph(.045,x,y,z+.04),'#a3e635'));g.push(g3paint(g3cyl(.012,.014,.06,x,y+.06,z+.04),'#e5e7eb'));break;
    case 'trident':g.push(g3paint(g3cyl(.006,.006,.8,x,y+.15,z+.02),'#0e7490'));[-.04,0,.04].forEach(dx=>g.push(g3paint(g3cone(.01,.07,x+dx,y+.58,z+.02),'#67e8f9')));g.push(g3paint(g3box(.1,.01,.01,x,y+.54,z+.02),'#0e7490'));break;
    case 'shield':g.push(g3paint(g3sph(.13,x+.03,y+.02,z+.07,1,1.15,.25),(X,Y)=>Math.hypot(X-x-.03,Y-y-.02)<.05?'#fff36b':'#7dd3fc'));break;
    case 'orb':g.push(g3paint(g3sph(.06,x+.02,y+.06,z+.05),'#c4b5fd'));g.push(g3paint(g3torus(.08,.005,x+.02,y+.06,z+.05,1.2),'#f0abfc'));break;
    case 'sonar':g.push(g3paint(g3cyl(.06,.02,.05,x+.02,y+.02,z+.06,Math.PI/2),'#334155'));g.push(g3paint(g3torus(.09,.004,x+.02,y+.02,z+.1),'#5eead4'));break;
    case 'pineapple':g.push(g3paint(g3sph(.06,x+.02,y+.02,z+.05,1,1.3,1),(X,Y,Z)=>((Math.floor(X*80)+Math.floor(Y*80))%2?'#facc15':'#eab308')));for(let i=0;i<5;i++){const q=i/5*Math.PI*2;g.push(g3paint(g3cone(.012,.07,x+.02+Math.cos(q)*.015,y+.12,z+.05+Math.sin(q)*.015,Math.sin(q)*.4,-Math.cos(q)*.4),'#16a34a'));}break;
    case 'syrup':g.push(g3paint(g3cyl(.035,.04,.12,x+.01,y+.02,z+.04),'#b45309'));g.push(g3paint(g3cyl(.012,.012,.04,x+.01,y+.1,z+.04),'#fef3c7'));break;
    case 'sickle':g.push(g3paint(g3cyl(.008,.008,.13,x,y,z+.02),'#7c4a12'));g.push(g3paint(g3torus(.07,.012,x+.05,y+.08,z+.02,0,0,Math.PI*1.1),'#8b5a2b'));break;
    case 'teacup':g.push(g3paint(g3cyl(.045,.032,.05,x+.01,y+.02,z+.05),(X,Y)=>Y>y+.035?'#7c4a12':'#fdf2f8'));g.push(g3paint(g3torus(.018,.005,x+.06,y+.02,z+.05),'#fdf2f8'));g.push(g3paint(g3cyl(.07,.07,.006,x+.01,y-.008,z+.05),'#f9a8d4'));break;
    case 'kazoo':g.push(g3paint(g3cyl(.012,.02,.13,x+.03,y+.02,z+.04,0,Math.PI/2.2),'#ef4444'));g.push(g3paint(g3cyl(.012,.012,.012,x+.03,y+.04,z+.04),'#facc15'));break;
    case 'cane':g.push(g3paint(g3cyl(.012,.012,.26,x,y+.06,z+.03),(X,Y)=>Math.floor((Y-y)*40)%2?'#dc2626':'#ffffff'));{const t=new THREE.TorusGeometry(.04,.012,8,16,Math.PI);t.translate(x+.04,y+.19,z+.03);g.push(g3paint(t,(X,Y)=>Math.floor((X+Y)*40)%2?'#dc2626':'#ffffff'));}break;
    case 'sharpener':g.push(g3paint(g3box(.06,.045,.035,x+.02,y+.02,z+.05),'#d4a017'));g.push(g3paint(g3cyl(.008,.008,.06,x+.02,y-.02,z+.05),'#b45309'));g.push(g3paint(g3torus(.022,.006,x+.02,y-.055,z+.05,0,0,Math.PI),'#b45309'));break;
    case 'spyglass':g.push(g3paint(g3cyl(.016,.012,.2,x+.06,y+.03,z+.04,0,Math.PI/2.3),'#d4a017'));g.push(g3paint(g3cyl(.02,.02,.04,x+.15,y+.07,z+.04,0,Math.PI/2.3),'#7c4a12'));g.push(g3paint(g3torus(.019,.004,x+.17,y+.08,z+.04,0,Math.PI/2),'#f2c94c'));break;
    case 'stabilizer':g.push(g3paint(g3sph(.045,x+.02,y+.03,z+.05),'#f59e0b'));g.push(g3paint(g3torus(.055,.006,x+.02,y+.03,z+.05,Math.PI/2),'#b45309'));g.push(g3paint(g3torus(.055,.006,x+.02,y+.03,z+.05,0,Math.PI/2),'#b45309'));for(let i=0;i<8;i++){const q=i/8*Math.PI*2;g.push(g3paint(g3box(.012,.012,.012,x+.02+Math.cos(q)*.06,y+.03+Math.sin(q)*.06,z+.05),'#d4a017'));}break;
    case 'acorn':g.push(g3paint(g3sph(.035,x+.02,y+.01,z+.05,1,1.25,1),'#a16207'));g.push(g3paint(g3sph(.038,x+.02,y+.045,z+.05,1,.55,1),'#713f12'));g.push(g3paint(g3cyl(.005,.005,.025,x+.02,y+.075,z+.05),'#451a03'));break;
    case 'salt':g.push(g3paint(g3cyl(.025,.03,.07,x+.02,y+.03,z+.05),'#f1f5f9'));g.push(g3paint(g3sph(.026,x+.02,y+.075,z+.05,1,.6,1),'#cbd5e1'));break;
    case 'walkingcane':g.push(g3paint(g3cyl(.007,.007,.62,x,y-.2,z+.03),'#3b2414'));g.push(g3paint(g3sph(.022,x,y+.11,z+.03),'#d4a017'));break;
    case 'lantern':g.push(g3paint(g3box(.07,.1,.07,x+.02,y-.06,z+.05),'#fde68a'));g.push(g3paint(g3box(.08,.012,.08,x+.02,y-.005,z+.05),'#1f2937'));g.push(g3paint(g3box(.08,.012,.08,x+.02,y-.115,z+.05),'#1f2937'));g.push(g3paint(g3torus(.025,.004,x+.02,y+.02,z+.05),'#1f2937'));break;
    case 'shears':[-1,1].forEach(sd=>{g.push(g3paint(g3box(.016,.32,.004,x+sd*.012,y+.2,z+.03,0,sd*.09),'#cbd5e1'));});g.push(g3paint(g3cyl(.014,.014,.16,x,y-.02,z+.03),'#16a34a'));g.push(g3paint(g3box(.05,.03,.05,x,y+.07,z+.03),'#334155'));g.push(g3paint(g3sph(.012,x,y+.07,z+.06),'#22d3ee'));break;
    case 'baton':g.push(g3paint(g3cyl(.006,.006,.42,x,y+.12,z+.03),'#f8fafc'));g.push(g3paint(g3sph(.026,x,y+.34,z+.03),'#f2c94c'));g.push(g3paint(g3sph(.016,x,y-.1,z+.03),'#f2c94c'));break;
    case 'egg':g.push(g3paint(g3sph(.07,x+.03,y+.04,z+.07,.85,1.12,.85),(X,Y,Z)=>(Math.sin(X*300)*Math.sin(Y*260)>.85?'#e7dcc0':'#fdf6e3')));break;
    case 'calculator':g.push(g3paint(g3box(.075,.11,.014,x+.02,y+.03,z+.05,0,-.15),(X,Y)=>Y>y+.055?'#86efac':'#1e293b'));for(let r=0;r<3;r++)for(let c=0;c<3;c++)g.push(g3paint(g3box(.014,.012,.006,x+.0+c*.021,y+.035-r*.02,z+.058,0,-.15),r===2&&c===2?'#f97316':'#e2e8f0'));break;
    case 'binder':g.push(g3paint(g3box(.12,.15,.035,x+.03,y+.03,z+.05,0,-.15),(X,Y)=>Math.abs(X-x-.03)<.012?'#991b1b':'#dc2626'));g.push(g3paint(g3box(.05,.07,.002,x+.03,y+.04,z+.069,0,-.15),'#facc15'));break;
    case 'greatsword':g.push(g3paint(g3box(.045,.62,.008,x,y+.4,z+.03),(X,Y)=>Math.abs(X-x)<.006?'#a1a1aa':'#e4e4e7'));g.push(g3paint(g3box(.16,.025,.03,x,y+.08,z+.03),'#7f1d1d'));g.push(g3paint(g3cyl(.014,.014,.14,x,y,z+.03),'#27272a'));g.push(g3paint(g3sph(.022,x,y-.075,z+.03),'#a1a1aa'));break;
    case 'fan':g.push(g3paint(g3cyl(.11,.11,.012,x+.03,y+.06,z+.08,Math.PI/2),(X,Y)=>{const a=Math.atan2(Y-y-.06,X-x-.03);return Math.hypot(X-x-.03,Y-y-.06)<.025?'#64748b':(Math.floor((a+Math.PI)/(Math.PI/3))%2?'#e2e8f0':'#94a3b8');}));g.push(g3paint(g3torus(.115,.006,x+.03,y+.06,z+.085),'#475569'));g.push(g3paint(g3cyl(.012,.012,.1,x+.03,y-.04,z+.07),'#475569'));break;
    case 'chisel':g.push(g3paint(g3cyl(.016,.02,.15,x,y,z+.03),'#8b5a2b'));g.push(g3paint(g3cyl(.022,.022,.015,x,y+.08,z+.03),'#a1a1aa'));g.push(g3paint(g3box(.032,.17,.008,x,y+.17,z+.03),(X,Y)=>Y>y+.24?'#ecfccb':'#86efac'));g.push(g3paint(g3box(.05,.2,.02,x,y+.17,z+.03),'#bbf7d0'));break;
    case 'quill':g.push(g3paint(g3cyl(.004,.006,.2,x,y+.06,z+.03),'#334155'));g.push(g3paint(g3box(.045,.17,.004,x+.012,y+.13,z+.03,0,.15),(X,Y)=>Math.abs(X-x-.012)<.004?'#cbd5e1':'#f8fafc'));break;
    case 'drumstick':g.push(g3paint(g3sph(.04,x+.03,y+.05,z+.05,1,1.4,1),'#b45309'));g.push(g3paint(g3cyl(.008,.008,.06,x+.03,y-.01,z+.05),'#fef3c7'));break;
    case 'scepter':g.push(g3paint(g3cyl(.008,.006,.5,x,y+.1,z+.03),'#d4a017'));g.push(g3paint(g3sph(.028,x,y+.37,z+.03),'#10b981'));g.push(g3paint(g3torus(.03,.005,x,y+.37,z+.03,Math.PI/2),'#f2c94c'));for(let i=0;i<5;i++){const q=i/5*Math.PI*2;g.push(g3paint(g3cone(.007,.03,x+Math.cos(q)*.02,y+.41,z+.03+Math.sin(q)*.02),'#f2c94c'));}g.push(g3paint(g3sph(.012,x,y-.15,z+.03),'#f2c94c'));break;
    case 'cheese':g.push(g3paint(g3cyl(.09,.09,.06,x+.03,y+.03,z+.05,Math.PI/2,0,3),'#fbbf24'));g.push(g3paint(g3sph(.012,x+.05,y+.05,z+.085),'#d97706'));g.push(g3paint(g3sph(.01,x+.01,y+.01,z+.085),'#d97706'));break;
    case 'bell':g.push(g3paint(g3cone(.04,.06,x+.02,y+.03,z+.05),'#d4a017'));g.push(g3paint(g3sph(.01,x+.02,y-.005,z+.05),'#78350f'));g.push(g3paint(g3torus(.012,.003,x+.02,y+.07,z+.05),'#d4a017'));break;
    case 'gravy':g.push(g3paint(g3box(.1,.13,.012,x+.02,y+.04,z+.05,0,-.1),(X,Y)=>Math.abs(Y-y-.04)<.02?'#fde68a':'#78350f'));break;
    case 'eraser':g.push(g3paint(g3box(.1,.05,.04,x+.02,y+.02,z+.05,0,-.2),'#fda4af'));g.push(g3paint(g3box(.04,.052,.042,x+.05,y+.026,z+.05,0,-.2),'#1d4ed8'));break;
    case 'pencil':g.push(g3paint(g3cyl(.02,.02,.3,x,y+.1,z+.03,0,0,6),'#facc15'));g.push(g3paint(g3cyl(.021,.021,.012,x,y+.25,z+.03),'#a1a1aa'));g.push(g3paint(g3cyl(.02,.02,.04,x,y+.276,z+.03),'#fda4af'));g.push(g3paint(g3cone(.02,.05,x,y-.075,z+.03,Math.PI),'#e7c9a0'));g.push(g3paint(g3cone(.007,.018,x,y-.094,z+.03,Math.PI),'#1f2937'));break;
    case 'daggers':[[-1,.35],[1,-.35]].forEach(([sd,r])=>{g.push(g3paint(g3box(.014,.17,.004,x+sd*.035,y+.11,z+.04,0,r),'#c084fc'));g.push(g3paint(g3box(.05,.012,.012,x+sd*.012,y+.025,z+.04,0,r),'#1f2937'));});break;
    case 'spire':g.push(g3paint(g3cone(.035,.2,x+.02,y+.14,z+.05),'#bae6fd'));g.push(g3paint(g3cone(.018,.1,x+.06,y+.08,z+.05,0,-.4),'#e0f2fe'));g.push(g3paint(g3cone(.035,.05,x+.02,y+.02,z+.05,Math.PI),'#7dd3fc'));break;
    case 'toaster':g.push(g3paint(g3box(.13,.09,.07,x+.03,y+.02,z+.05),'#cbd5e1'));g.push(g3paint(g3box(.09,.06,.012,x+.03,y+.08,z+.04),'#d97706'));g.push(g3paint(g3box(.09,.06,.012,x+.03,y+.08,z+.065),'#b45309'));[-1,1].forEach(sd=>g.push(g3paint(g3box(.06,.012,.05,x+.03+sd*.1,y+.04,z+.05,0,sd*.5),'#ffffff')));break;
    case 'bubble':g.push(g3paint(g3sph(.075,x+.03,y+.08,z+.06),'#f9a8d4'));g.push(g3paint(g3sph(.02,x+.06,y+.11,z+.12),'#ffffff'));break;
    case 'herring':g.push(g3paint(g3sph(.05,x+.03,y+.02,z+.04,2.2,.6,.45),(X,Y)=>Y>y+.03?'#7f1d1d':'#b45309'));g.push(g3paint(g3cone(.03,.05,x-.09,y+.02,z+.04,0,Math.PI/2),'#7c2d12'));g.push(g3paint(g3sph(.008,x+.11,y+.03,z+.06),'#111'));break;
    case 'sizzle':g.push(g3paint(g3cyl(.1,.1,.014,x+.03,y+.02,z+.05),'#27272a'));g.push(g3paint(g3cyl(.11,.11,.01,x+.03,y+.008,z+.05),'#7c4a1e'));[[-.03,'#f97316'],[0,'#16a34a'],[.03,'#dc2626'],[.05,'#facc15']].forEach(([dx,c])=>g.push(g3paint(g3box(.05,.012,.014,x+.03+dx,y+.035,z+.05,0,dx*6),c)));[-.02,.02,.06].forEach(dx=>g.push(g3paint(g3sph(.014,x+.03+dx,y+.09+Math.abs(dx),z+.05,1,1.8,1),'#f1f5f9')));break;
    case 'trout':g.push(g3paint(g3sph(.05,x+.03,y+.02,z+.04,2,.7,.5),(X)=>X>x+.05?'#a3e635':'#f472b6'));g.push(g3paint(g3cone(.03,.05,x-.08,y+.02,z+.04,0,Math.PI/2),'#86efac'));break;
    case 'jar':g.push(g3paint(g3cyl(.05,.05,.1,x+.01,y+.02,z+.05),(X,Y)=>Math.abs(Y-y-.02)<.02?'#fef3c7':'#f97316'));g.push(g3paint(g3cyl(.052,.052,.02,x+.01,y+.08,z+.05),'#facc15'));break;
    case 'shirt':g.push(g3paint(g3box(.14,.15,.01,x+.03,y+.03,z+.06,0,-.05),'#f8fafc'));g.push(g3paint(g3box(.22,.04,.01,x+.03,y+.09,z+.06,0,-.05),'#f8fafc'));break;
    case 'hammer':g.push(g3paint(g3cyl(.008,.008,.34,x,y+.08,z+.02),'#4c1d95'));g.push(g3paint(g3box(.12,.07,.07,x,y+.26,z+.02),'#7e22ce'));break;
    case 'herbs':[['#16a34a',-.02],['#65a30d',0],['#4d7c0f',.02],['#84cc16',.04]].forEach(([c,dx])=>{g.push(g3paint(g3cyl(.003,.003,.14,x+dx,y+.06,z+.04),'#3f6212'));g.push(g3paint(g3sph(.022,x+dx,y+.14,z+.04,.7,1.3,.7),c));});break;
    case 'watch':g.push(g3paint(g3sph(.055,x+.02,y-.01,z+.05,1,1.4,.25),(X,Y)=>Math.hypot(X-x-.02,Y-y+.01)<.04?'#fffbeb':'#d4a017'));break;
    case 'nut':g.push(g3paint(g3sph(.045,x+.02,y+.02,z+.05,1.4,.9,.9),(X,Y,Z)=>Y>y+.03?'#5a3418':'#7a4a24'));break;
    case 'girder':g.push(g3paint(g3box(.05,.012,.5,x,y+.06,z+.02),'#64748b'));g.push(g3paint(g3box(.05,.012,.5,x,y-.0,z+.02),'#64748b'));g.push(g3paint(g3box(.01,.06,.5,x,y+.03,z+.02),'#475569'));break;
    case 'spatula':g.push(g3paint(g3cyl(.006,.006,.16,x,y+.05,z+.02),'#475569'));g.push(g3paint(g3box(.05,.07,.008,x,y+.16,z+.02),'#94a3b8'));break;
    case 'mortar':g.push(g3paint(g3cyl(.035,.045,.2,x+.03,y+.06,z+.05,.5),'#4d5a3a'));g.push(g3paint(g3sph(.03,x+.08,y+.16,z+.09,1.3,.9,.9),'#7a4a24'));break;
    case 'payload':g.push(g3paint(g3sph(.05,x+.02,y+.03,z+.05),'#7ee8a8'));g.push(g3paint(g3torus(.05,.008,x+.02,y+.03,z+.05,Math.PI/2),'#94a3b8'));break;
  }
  return g;
}

// ---------- model cache (VRM builds are heavy: keep a small LRU) ----------
const MODELP={},MODEL_LRU=[];
function getModel(cid){
  const i=MODEL_LRU.indexOf(cid);if(i>=0)MODEL_LRU.splice(i,1);MODEL_LRU.push(cid);
  if(!MODELP[cid]){MODELP[cid]=buildVRMModel(cid);MODELP[cid].then(m=>{MODELP[cid].m=m;});}
  // evict the oldest models that nobody is drawing right now
  const MAX=PF().models;for(let i=0;MODEL_LRU.length>MAX&&i<MODEL_LRU.length-1;){const old=MODEL_LRU[i];const p=MODELP[old];const m=p&&p.m;
    if(!m||(LIVE&&LIVE.cid===old)||m.busy>0){i++;continue;}
    MODEL_LRU.splice(i,1);delete MODELP[old];disposeVRM(m);trimTex();}
  return MODELP[cid];}
// painted textures outlive their model a little (re-opening a unit is instant), up to PF().tex spares
function trimTex(all){const busy=new Set(Object.keys(MODELP));if(typeof B3!=='undefined'&&B3.on)for(const u in B3.U)busy.add(B3.U[u].cid);
  const spare=Object.keys(TEXC).filter(k=>!busy.has(k));const n=all?spare.length:spare.length-PF().tex;if(n<=0)return;
  spare.slice(0,n).forEach(k=>{const T=TEXC[k];['hair','hairBack','iris','body','face','tops','bottoms','shoes'].forEach(q=>T[q]&&T[q].dispose());delete TEXC[k];});}
// drop every model that nobody is drawing (used when the performance mode changes or the GPU resets)
function flush3D(){Object.keys(MODELP).forEach(cid=>{const m=MODELP[cid].m;if(!m||m.busy>0)return;if(LIVE&&LIVE.cid===cid){LIVE.m=null;LIVE.cid=null;LIVE.key=null;}
    const i=MODEL_LRU.indexOf(cid);if(i>=0)MODEL_LRU.splice(i,1);delete MODELP[cid];disposeVRM(m);});
  trimTex(true);if(LIVE&&LIVE.el){LIVE.el=null;requestAnimationFrame(mountLive);}}
// ---------- one shared WebGL renderer for thumbnails, live views and battles ----------
// (phones allow very few GL contexts and each one holds its own copy of every texture)
let _gl=null;
function GLR(){if(_gl)return _gl;_gl=new THREE.WebGLRenderer({antialias:true,alpha:true});_gl.setPixelRatio(1);_gl.setClearColor(0,0);
  const cv=_gl.domElement;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();R3.lost=true;});
  // painted textures dropped their pixels after upload, so a GPU reset means repainting them
  cv.addEventListener('webglcontextrestored',()=>{R3.lost=false;flush3D();});return _gl;}

// ---------- rendering ----------
let SC3=null;
function scene3(){
  if(SC3)return SC3;
  const scene=new THREE.Scene();
  const key=new THREE.DirectionalLight(0xffffff,Math.PI*.95);key.position.set(-1.1,2.2,2.6);scene.add(key);
  scene.add(new THREE.AmbientLight(0xfff4f8,Math.PI*.42));
  const rim=new THREE.DirectionalLight(0xcfe6ff,Math.PI*.25);rim.position.set(1.6,1.6,-1.8);scene.add(rim);
  const cam=new THREE.PerspectiveCamera(20,1,.05,20);scene.add(cam);
  SC3={scene,cam};return SC3;
}
const FRAME={card:{y:1.43,h:.5,rot:-.3,w:300,hgt:360},half:{y:1.2,h:.95,rot:-.26,w:400,hgt:480},full:{y:.83,h:1.8,rot:-.24,w:360,hgt:720},face:{y:1.46,h:.3,rot:-.18,w:240,hgt:288},lobby:{y:.88,h:1.82,rot:-.24,w:420,hgt:735}};
function frameCam(cam,f,aspect){cam.aspect=aspect;const d=(f.h/2)/Math.tan(cam.fov*Math.PI/360);cam.position.set(0,f.y+.04,d);cam.lookAt(0,f.y,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();}
function showOnly(m){const {scene}=scene3();if(m.root.parent!==scene)scene.add(m.root);scene.children.forEach(ch=>{if(ch.userData.isModel)ch.visible=ch===m.root;});}
function eyesTo(m,cam){const la=m.vrm.lookAt;if(la){la.target=cam;la.autoUpdate=true;}}
function shotMul(){const d=window.devicePixelRatio||1;return PF().mode==='high'?Math.min(2,Math.max(1.5,d)):Math.min(PF().mul,Math.max(1,d));}
// render one still into a fresh 2D canvas (the shared GL canvas may be on screen in a battle)
function shotCanvas(m,crop,mul){
  const f=FRAME[crop]||FRAME.card;const r=GLR();const {scene,cam}=scene3();mul=mul||shotMul();
  const W=Math.round(f.w*mul),H=Math.round(f.hgt*mul);const prev=r.getSize(new THREE.Vector2());r.setSize(W,H,false);
  showOnly(m);m.root.rotation.y=f.rot;
  const fy=Object.assign({},f,{y:f.y*m.root.scale.y});frameCam(cam,fy,f.w/f.hgt);eyesTo(m,cam);
  m.vrm.expressionManager&&m.vrm.expressionManager.setValue('blink',0);m.vrm.update(1/60);r.render(scene,cam);
  const out=document.createElement('canvas');out.width=W;out.height=H;out.getContext('2d').drawImage(r.domElement,0,0);
  if(typeof B3!=='undefined'&&B3.on&&B3.r===r){r.setSize(prev.x,prev.y,false);r.render(B3.scene,B3.cam);}
  return out;}
async function renderShot(m,crop){
  m.busy=(m.busy||0)+1;try{const out=shotCanvas(m,crop);
  return await new Promise(res=>out.toBlob(b=>{const u=b?URL.createObjectURL(b):out.toDataURL();out.width=out.height=0;res(u);},'image/png'));}finally{m.busy--;}
}
const THUMBS={},TQ=[];let tBusy=false;
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
// website build: pre-rendered pictures of every unit (PORTRAITS = {id:[card,half,full,face] file hashes})
const PCROPS=['card','half','full','face'];
function preUrl(k){let [cid,crop]=k.split('|');if(crop==='lobby')crop='full';const P=typeof PORTRAITS!=='undefined'&&PORTRAITS[cid];const i=PCROPS.indexOf(crop);return P&&i>=0&&P[i]?`assets/p/${cid}_${crop}.${P[i]}.webp`:null;}
function requestThumb(k){if(THUMBS[k])return;const pu=preUrl(k);if(pu){THUMBS[k]=pu;return;}const i=TQ.indexOf(k);if(i>=0)TQ.splice(i,1);TQ.push(k);pumpThumbs();}
async function pumpThumbs(){if(tBusy)return;tBusy=true;
  while(TQ.length){
    // render every queued crop of the same character together, newest request first
    const k=TQ.pop();const cid=k.split('|')[0];const same=[k,...TQ.filter(q=>q.split('|')[0]===cid)];same.slice(1).forEach(q=>TQ.splice(TQ.indexOf(q),1));
    try{const m=await getModel(cid);for(const kk of same){THUMBS[kk]=await renderShot(m,kk.split('|')[1]);document.querySelectorAll(`img[data-p="${kk}"]`).forEach(im=>{im.src=THUMBS[kk];im.classList.add('on');});}}catch(e){console.warn('thumb',k,e);}
    await new Promise(r=>setTimeout(r,0));}
  tBusy=false;}
// live animated view (one at a time)
let LIVE=null;
function liveTarget(){const top=document.querySelector('.splash')||document.querySelector('.pullfx')||document.querySelector('.vn')||document.querySelector('#modal')||document.getElementById('app');
  const els=[...top.querySelectorAll('[data-live]')];return els[els.length-1]||null;}
function mountLive(){
  if(!R3.ok)return;
  const el=liveTarget();
  if(!el){if(LIVE){LIVE.el=null;LIVE.canvas.width=LIVE.canvas.height=0;}return;}
  if(LIVE&&LIVE.el===el&&LIVE.canvas.parentNode===el)return;
  if(!LIVE){const cv=document.createElement('canvas');LIVE={canvas:cv,ctx:cv.getContext('2d'),el:null,m:null,key:null,run:false,cid:null};cv.className='livecv';}
  if(LIVE.el&&LIVE.el!==el){const pi=LIVE.el.parentNode&&LIVE.el.parentNode.querySelector('img');if(pi)pi.style.opacity='';}
  // never show the previous character's last frame
  LIVE.canvas.classList.remove('on');LIVE.ctx.clearRect(0,0,LIVE.canvas.width,LIVE.canvas.height);LIVE.el=el;el.appendChild(LIVE.canvas);
  const [cid,crop]=el.dataset.live.split('|');LIVE.key=el.dataset.live;LIVE.m=null;LIVE.cid=cid;LIVE.t0=performance.now();
  getModel(cid).then(m=>{if(LIVE.el===el&&LIVE.cid===cid){LIVE.m=m;LIVE.crop=crop;LIVE.drawn=false;}});
  if(!LIVE.run){LIVE.run=true;requestAnimationFrame(liveLoop);}
}
function idleVRM(m,t,dt,amp){
  const v=m.vrm,N=n=>v.humanoid.getNormalizedBoneNode(n);amp=amp||1;
  if(!m.rest){m.rest={};['spine','chest','neck','head','leftUpperArm','rightUpperArm','hips'].forEach(n=>{m.rest[n]=N(n).rotation.clone();});}
  const R=m.rest;const br=Math.sin(t*2.1);
  N('chest').rotation.x=R.chest.x+br*.012*amp;N('spine').rotation.x=R.spine.x-br*.006*amp;
  N('head').rotation.set(R.head.x+Math.sin(t*.7)*.03*amp,R.head.y+Math.sin(t*.45)*.05*amp,R.head.z+Math.sin(t*.9)*.03*amp);
  N('leftUpperArm').rotation.z=R.leftUpperArm.z+br*.02*amp;N('rightUpperArm').rotation.z=R.rightUpperArm.z-br*.02*amp;
  N('hips').rotation.y=R.hips.y+Math.sin(t*.5)*.02*amp;
  const bl=(t%4.1)<.14?1:0;v.expressionManager&&v.expressionManager.setValue('blink',bl);
  m.tails.forEach(tl=>{tl.grp.rotation.z=tl.s*Math.sin(t*1.8)*.07;tl.grp.rotation.x=Math.sin(t*1.3)*.04;});
  v.update(Math.min(dt,1/20));
}
function liveLoop(ts){
  if(!LIVE||!LIVE.el||!LIVE.el.isConnected){if(LIVE)LIVE.run=false;mountLive();return;}
  requestAnimationFrame(liveLoop);
  if(!LIVE.m)return;
  if(ts-(LIVE.last||0)<32)return;const dt=LIVE.last?(ts-LIVE.last)/1000:1/30;LIVE.last=ts;
  if(document.querySelector('.battle'))return;
  if(R3.lost)return;
  const el=LIVE.el,w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const mul=Math.min(PF().mul,window.devicePixelRatio||1);
  const W=Math.round(w*mul),H=Math.round(h*mul),cv=LIVE.canvas;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  const r=GLR();const sz=r.getSize(new THREE.Vector2());if(sz.x!==W||sz.y!==H)r.setSize(W,H,false);
  const m=LIVE.m,f=FRAME[LIVE.crop]||FRAME.half,t=ts/1000;const {scene,cam}=scene3();
  showOnly(m);
  m.root.rotation.y=f.rot+Math.sin(t*.45)*.05;
  const fh=Object.assign({},f,{y:f.y*m.root.scale.y});const asp=w/h;if(asp>f.w/f.hgt)fh.h=f.h; else fh.h=f.h*(f.w/f.hgt)/asp;
  frameCam(cam,fh,asp);eyesTo(m,cam);idleVRM(m,t,dt);r.render(scene,cam);LIVE.ctx.clearRect(0,0,W,H);LIVE.ctx.drawImage(r.domElement,0,0);
  if(!LIVE.drawn){LIVE.drawn=true;LIVE.canvas.classList.add('on');const im=el.parentNode&&el.parentNode.querySelector('img');if(im)im.style.opacity='0';}
}

// ---------- public portrait API (3D with 2D fallback) ----------
function portraitSVG(cid,opt){
  opt=opt||{};if(!preUrl(cid+'|'+(opt.crop||(opt.nobg?'half':'card')))&&(!R3.ok||PF().mode==='lite'))return portrait2D(cid,opt);
  const c=CH[cid];if(!c)return '';
  const crop=opt.crop||(opt.nobg?'half':'card');const k=cid+'|'+crop;if(!THUMBS[k])requestThumb(k);const src=THUMBS[k];
  if(!PF().live)opt=Object.assign({},opt,{anim:0});
  const E=ELEM[c.e];const bg=opt.nobg?'':`background:radial-gradient(circle at 50% 30%,${shade(E.c,.62)},${E.c} 52%,${E.d})`;
  const fx=!opt.nobg&&(c.r==='UR'||c.r==='SSR')?'<i class="shine"></i>':'';
  return `<div class="pt p3" style="${bg}">${fx}${src&&src.startsWith('assets/')?`<img data-p="${k}" src="${src}" class="${crop==='card'?'cv':''}" loading="lazy" decoding="async" onload="this.classList.add('on')" alt="">`:`<img data-p="${k}" src="${src||BLANK}" class="${src?'on':''}${crop==='card'?' cv':''}" alt="">`}${opt.anim?`<div class="live" data-live="${k}"></div>`:''}</div>`;
}
let _mo=null;
function watchLive(){if(!R3.ok||_mo)return;_mo=new MutationObserver(()=>requestAnimationFrame(mountLive));_mo.observe(document.getElementById('app'),{childList:true,subtree:true});}
