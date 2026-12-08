// ===================== VRM ANIME-GIRL MODELS =====================
// One rigged, sculpted anime base (VRM 1.0 sample by pixiv Inc., VRM Public License 1.0:
// avatar use by everyone, modification + redistribution allowed). Every character is the
// same base with her own hair colour/length/style, eyes, skin, painted outfit, clothing
// geometry, accessories, props, pose and expression.
const VRMQ={loader:null,bin:null,base:null};
function vrmBin(){if(VRMQ.bin)return VRMQ.bin;const s=atob(VRM_B64);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);VRMQ.bin=u.buffer;return VRMQ.bin;}
async function parseVRM(){
  if(!VRMQ.loader){VRMQ.loader=new THREE.GLTFLoader();VRMQ.loader.register(p=>new THREE.VRMLoaderPlugin(p));
    // every character is the same file: decode its 15 images once and share the textures
    // (each parse used to decode ~38 MB of pixels; a battle parses ten models)
    VRMQ.tex={};VRMQ.loader.register(p=>({name:'wr_texcache',loadTexture(i){if(!VRMQ.tex[i])VRMQ.tex[i]=p.loadTexture(i).then(t=>{if(t)t.userData.keep=1;return t;});return VRMQ.tex[i];}}));}
  // Web build: the model is a separate cached file (VRM_URL); the single-file build inlines it as VRM_B64.
  if(!VRMQ.bin&&typeof VRM_URL!=='undefined'){VRMQ.fetching=VRMQ.fetching||fetch(VRM_URL).then(r=>{if(!r.ok)throw new Error('VRM '+r.status);return r.arrayBuffer();});VRMQ.bin=await VRMQ.fetching;}
  const gltf=await VRMQ.loader.parseAsync(vrmBin(),'');const vrm=gltf.userData.vrm;
  vrm.scene.traverse(o=>{o.frustumCulled=false;});vrm.scene.updateMatrixWorld(true);
  if(!VRMQ.base)vrmBaseInfo(vrm);
  return vrm;
}
const mname=m=>(Array.isArray(m)?m[0]:m).name||'';
function vrmMeshes(vrm){const out={};vrm.scene.traverse(o=>{if(o.isMesh){const n=mname(o.material).replace(/ \(Outline\)$/,'');(out[n]=out[n]||[]).push(o);}});return out;}
function vrmMats(mesh){return Array.isArray(mesh.material)?mesh.material:[mesh.material];}
// ---------- base caches (pixels, bind-pose geometry, bones) ----------
function vrmBaseInfo(vrm){
  const B={pix:{},geo:{},bone:{}};const ms=vrmMeshes(vrm);
  for(const n in ms){const m=ms[n][0];const mat=vrmMats(m)[0];
    if(mat.map&&mat.map.image&&!B.pix[n]){const im=mat.map.image;const w=im.width,h=im.height;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.drawImage(im,0,0);B.pix[n]={w,h,d:x.getImageData(0,0,w,h).data,wrapS:mat.map.wrapS,wrapT:mat.map.wrapT};}
    const g=m.geometry;B.geo[n]={pos:g.attributes.position.array,uv:g.attributes.uv?g.attributes.uv.array:null,idx:g.index?g.index.array:null};}
  const H=vrm.humanoid,v=new THREE.Vector3();
  ['hips','spine','chest','upperChest','neck','head','leftShoulder','leftUpperArm','leftLowerArm','leftHand','leftUpperLeg','leftLowerLeg','leftFoot','leftToes'].forEach(n=>{const b=H.getRawBoneNode(n);if(b){b.getWorldPosition(v);B.bone[n]=v.clone();}});
  // average luminance refs
  const lum=(P,mask)=>{let s=0,c=0;const d=P.d;for(let i=0;i<d.length;i+=16){if(d[i+3]<8)continue;const l=(.299*d[i]+.587*d[i+1]+.114*d[i+2])/255;if(mask&&!mask(d[i],d[i+1],d[i+2]))continue;s+=l;c++;}return c?s/c:.5;};
  B.ref={hair:lum(B.pix['Hair_00_HAIR']),hairBack:lum(B.pix['HairBack_00_HAIR']),iris:lum(B.pix['EyeIris_00_EYE'],(r,g,b)=>r+g+b>60),bottoms:lum(B.pix['Bottoms_01_CLOTH'],(r,g,b)=>r+g+b<200),shoes:lum(B.pix['Shoes_01_CLOTH'],(r,g,b)=>r+g+b<300)};
  VRMQ.base=B;
  const REP=['Hair_00_HAIR','HairBack_00_HAIR','EyeIris_00_EYE','Body_00_SKIN','Face_00_SKIN','Tops_01_CLOTH','Bottoms_01_CLOTH','Shoes_01_CLOTH'];
  // every texture slot of every material; only map/shadeMultiply of the repainted parts get replaced
  const slots=mt=>{const o=[];for(const k in mt){const v=mt[k];if(v&&v.isTexture)o.push([k,v]);}if(mt.uniforms)for(const k in mt.uniforms){const v=mt.uniforms[k]&&mt.uniforms[k].value;if(v&&v.isTexture)o.push([k,v]);}return o;};
  const used=new Set(),drop=new Set();
  for(const n in ms)ms[n].forEach(m=>vrmMats(m).forEach(mt=>slots(mt).forEach(([k,t])=>((REP.includes(n)&&/^(map|shadeMultiplyTexture)$/.test(k))?drop:used).add(t.source))));
  drop.forEach(src=>{if(used.has(src))return;const im=src.data;if(im&&im.close)try{im.close();}catch(e){}src.data=tinyCanvas();});
}
function tinyCanvas(){const c=document.createElement('canvas');c.width=c.height=1;return c;}
// ---------- pixel tools ----------
const hex3=h=>{let c=String(h||'#888').replace('#','');if(c.length===3)c=c.split('').map(q=>q+q).join('');const n=parseInt(c,16)||0;return [(n>>16)&255,(n>>8)&255,n&255];};
function pxCanvas(P,scale){const w=Math.round(P.w*(scale||1)),h=Math.round(P.h*(scale||1));const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
  if(scale&&scale!==1){const t=document.createElement('canvas');t.width=P.w;t.height=P.h;t.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(P.d),P.w,P.h),0,0);x.drawImage(t,0,0,w,h);t.width=t.height=0;}
  else x.putImageData(new ImageData(new Uint8ClampedArray(P.d),P.w,P.h),0,0);
  return cv;}
function pxEdit(cv,fn){const x=cv.getContext('2d',{willReadFrequently:true});const id=x.getImageData(0,0,cv.width,cv.height);const d=id.data;for(let i=0;i<d.length;i+=4)fn(d,i);x.putImageData(id,0,0);return cv;}
// tint by luminance, preserving the painted shading; highlights roll toward white
function tintLum(cv,col,ref,keepDark){const C=hex3(col);return pxEdit(cv,(d,i)=>{const l=(.299*d[i]+.587*d[i+1]+.114*d[i+2])/255;if(keepDark&&l<keepDark)return;let f=l/ref;const w=f>1?Math.min(1,(f-1)*.55):0;f=Math.min(f,1.25);for(let k=0;k<3;k++)d[i+k]=Math.min(255,C[k]*f*(1-w)+255*w);});}
function tintMul(cv,col){const C=hex3(col);return pxEdit(cv,(d,i)=>{for(let k=0;k<3;k++)d[i+k]=d[i+k]*C[k]/255;});}
function tintLift(cv,col,ref,lightKeep){const C=hex3(col);return pxEdit(cv,(d,i)=>{const l=(.299*d[i]+.587*d[i+1]+.114*d[i+2])/255;if(lightKeep&&l>lightKeep)return;const f=Math.max(.55,Math.min(1.2,.88+(l-ref)*1.6));for(let k=0;k<3;k++)d[i+k]=Math.min(255,C[k]*f);});}
// Painted textures keep their pixels only until the GPU has them: then the canvas is emptied
// (iPhone Safari caps total canvas memory and crashes the tab past it). There is one shared
// GL context, so nothing needs the pixels again; a context reset repaints from scratch.
function cvTex(cv,P){const t=new THREE.CanvasTexture(cv);t.userData.keep=1;t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=P.wrapS;t.wrapT=P.wrapT;t.anisotropy=4;t.needsUpdate=true;
  t.onUpdate=()=>{t.onUpdate=null;const c=t.image;if(c&&c.getContext){t.source.data=tinyCanvas();c.width=c.height=0;}};return t;}
// Rasterise mesh triangles into their UV island and paint pixels whose interpolated
// bind-pose position passes a rule. Gives crisp sleeves, tights, cuffs, plackets...
function uvPaint(cv,G,rules){
  if(!rules.length||!G.uv)return cv;const W=cv.width,H=cv.height;const x=cv.getContext('2d',{willReadFrequently:true});const id=x.getImageData(0,0,W,H);const d=id.data;const d0=new Uint8ClampedArray(d);
  const P=G.pos,U=G.uv,I=G.idx;const nT=I?I.length/3:P.length/9;const p=[0,0,0];const cols=rules.map(r=>r.c?hex3(r.c):null);
  const grow=1.6;
  for(let t=0;t<nT;t++){const a=I?I[t*3]:t*3,b=I?I[t*3+1]:t*3+1,c=I?I[t*3+2]:t*3+2;
    // quick reject: test the triangle centroid region against every rule's bounding test
    const cx=(P[a*3]+P[b*3]+P[c*3])/3,cy=(P[a*3+1]+P[b*3+1]+P[c*3+1])/3,cz=(P[a*3+2]+P[b*3+2]+P[c*3+2])/3;
    let any=false;for(const r of rules){if(!r.box||r.box(cx,cy,cz)){any=true;break;}}if(!any)continue;
    const ax=U[a*2]*W,ay=U[a*2+1]*H,bx=U[b*2]*W,by=U[b*2+1]*H,qx=U[c*2]*W,qy=U[c*2+1]*H;
    const area=(bx-ax)*(qy-ay)-(qx-ax)*(by-ay);if(Math.abs(area)<1e-6)continue;
    const minX=Math.max(0,Math.floor(Math.min(ax,bx,qx)-grow)),maxX=Math.min(W-1,Math.ceil(Math.max(ax,bx,qx)+grow)),minY=Math.max(0,Math.floor(Math.min(ay,by,qy)-grow)),maxY=Math.min(H-1,Math.ceil(Math.max(ay,by,qy)+grow));
    const e0=Math.hypot(qx-bx,qy-by),e1=Math.hypot(ax-qx,ay-qy),e2=Math.hypot(bx-ax,by-ay);
    for(let py=minY;py<=maxY;py++)for(let px=minX;px<=maxX;px++){const sx=px+.5,sy=py+.5;
      let w0=((bx-sx)*(qy-sy)-(qx-sx)*(by-sy))/area,w1=((qx-sx)*(ay-sy)-(ax-sx)*(qy-sy))/area,w2=1-w0-w1;
      // allow a ~1.6px skirt outside the triangle so island borders don't leak base colour
      if(w0*Math.abs(area)/e0<-grow||w1*Math.abs(area)/e1<-grow||w2*Math.abs(area)/e2<-grow)continue;
      const W0=Math.max(0,w0),W1=Math.max(0,w1),W2=Math.max(0,w2),S=W0+W1+W2;
      for(let k=0;k<3;k++)p[k]=(P[a*3+k]*W0+P[b*3+k]*W1+P[c*3+k]*W2)/S;
      for(let ri=0;ri<rules.length;ri++){const r=rules[ri];if(r.test(p[0],p[1],p[2])){const o=(py*W+px)*4;
        if(r.fn)r.fn(d,o,p);else{const C=cols[ri];const keep=r.shade!==false;const l=keep?(.299*d0[o]+.587*d0[o+1]+.114*d0[o+2])/255:1;const f=keep?Math.min(1.08,.72+.32*l/(r.ref||.92)):1;d[o]=Math.min(255,C[0]*f);d[o+1]=Math.min(255,C[1]*f);d[o+2]=Math.min(255,C[2]*f);}
        break;}}
    }}
  x.putImageData(id,0,0);return cv;}
// ---------- outfit spec from the character's look ----------
const TOP_SLEEVE={idol:'puff',dress:'puff',gown:'none'};
function lookOf(c){const L=Object.assign({body:'f',top:'uniform',bottom:'skirt',pose:'down-down',acc:[]},c.look||{});L.acc=(L.acc||[]).filter(a=>a!=='mustache');return L;}
function outfitRules(L,P,B){
  const bn=B.bone,wx=bn.leftHand.x,ex=bn.leftLowerArm.x,knee=bn.leftLowerLeg.y,ank=bn.leftFoot.y,hipY=bn.leftUpperLeg.y;
  const top=L.top,bot=L.bottom,out=P.out,o2=P.out2,o3=P.out3;
  const body=[],tops=[];const ax=x=>Math.abs(x);
  const isArm=(x,y)=>ax(x)>.118&&y>1.17;
  const boots=L.boots!==undefined?L.boots:(['military','coat','armor'].includes(top)||(L.acc||[]).includes('ushanka'));
  const gloves=L.gloves||(top==='armor'?shade(o2,-.1):null)||(['military'].includes(top)&&L.whiteGloves?'#f8fafc':null);
  // ---- arms ----
  if(gloves)body.push({box:(x,y)=>isArm(x,y),test:(x,y)=>isArm(x,y)&&ax(x)>wx-.012,c:gloves});
  const sleeve=TOP_SLEEVE[top]||'full';
  const cuff={military:o2,coat:o2,uniform:o2,chef:o2,suit:o3,tracksuit:o2,armor:shade(out,-.25),robe:o2,hoodie:shade(out,-.18),sweater:shade(out,-.18)}[top];
  if(sleeve==='full'){
    if(cuff&&!gloves)body.push({box:isArm,test:(x,y)=>isArm(x,y)&&ax(x)>wx-.05&&ax(x)<wx-.008,c:cuff});
    if(top==='tracksuit')body.push({box:isArm,test:(x,y,z)=>isArm(x,y)&&ax(x)<wx-.008&&y>bn.leftLowerArm.y+.022,c:o2});
    body.push({box:isArm,test:(x,y)=>isArm(x,y)&&ax(x)<wx-.008,c:out});
  }
  // ---- neck (high collar) ----
  if(['military','armor','robe','coat'].includes(top))body.push({box:(x,y)=>y>1.25&&y<1.36,test:(x,y)=>y>1.282&&y<1.338&&ax(x)<.075,c:top==='armor'?shade(out,-.15):out});
  // ---- legs ----
  const legs=(x,y)=>y<hipY+.02&&y>ank-.01&&ax(x)<.2;
  if(boots){const bt=knee-.075;body.push({box:legs,test:(x,y)=>legs(x,y)&&y<bt&&y>bt-.022,c:shade(P.shoe,-.3)});body.push({box:legs,test:(x,y)=>legs(x,y)&&y<bt,c:P.shoe});}
  if(bot==='pants')body.push({box:legs,test:legs,c:P.pants});
  else if(P.legs){const lh=L.legH||0;const ty=!lh?hipY+.02:lh>=640?knee+.17:lh>=600?knee+.1:knee-.02;
    body.push({box:legs,test:(x,y)=>legs(x,y)&&y<ty&&y>ty-.022,c:mix(P.legs,lh?'#ffffff':P.legs,.25)});
    body.push({box:legs,test:(x,y)=>legs(x,y)&&y<ty,c:P.legs});}
  if(L.operaGloves){const sx=bn.leftUpperArm.x,gx=sx+(ex-sx)*.45;body.push({box:isArm,test:(x,y)=>isArm(x,y)&&ax(x)>gx&&ax(x)<gx+.012,c:L.gloveTrim||'#e8c04a'});body.push({box:isArm,test:(x,y)=>isArm(x,y)&&ax(x)>gx,c:L.operaGloves});}
  // ---- shirt details (Tops mesh, bind pose) ----
  const front=(x,y,z)=>z>.0;
  const steps=(y,y0,y1,n)=>{let best=9;for(let i=0;i<n;i++){const yy=y0+(y1-y0)*i/(n-1);best=Math.min(best,Math.abs(y-yy));}return best;};
  const btn=(xs,y0,y1,n,r,c)=>tops.push({test:(x,y,z)=>z>.02&&y<y0+.01&&y>y1-.01&&xs.some(bx=>Math.hypot(x-bx,steps(y,y0,y1,n))<r),c,shade:false});
  const sleeveEnd=.286;
  if(L.spots)tops.push({test:(x,y)=>Math.sin(x*60)*Math.sin(y*60)>.95,c:L.spotC||'#00ffd5',shade:false});
  if(L.sash)tops.push({test:(x,y,z)=>Math.abs((z>0?x:-x)+(y-1.0)*.42)<.026,c:L.sash});
  if(['military','coat','uniform','chef','tracksuit','idol','suit'].includes(top))tops.push({test:(x,y)=>ax(x)>sleeveEnd,c:top==='idol'?o3:top==='suit'?out:o2});
  switch(top){
    case 'military':btn([0],1.24,.92,6,.011,'#f2c94c');tops.push({test:(x,y,z)=>z>0&&ax(x)<.008,c:o2});tops.push({test:(x,y)=>y<.87,c:o2});tops.push({test:(x,y)=>y>1.3,c:o2});break;
    case 'coat':btn([-.035,.035],1.18,.95,4,.01,shade(o2,.1));tops.push({test:(x,y,z)=>z>.02&&y>1.02&&ax(x)<(y-1.02)*.32+.006&&ax(x)>(y-1.02)*.32-.012,c:o2});tops.push({test:(x,y,z)=>z>.02&&y>1.02&&ax(x)<(y-1.02)*.32,c:o3});tops.push({test:(x,y)=>y<.87,c:shade(out,-.2)});break;
    case 'suit':tops.push({test:(x,y,z)=>z>.02&&y>1.0&&ax(x)<.011,c:o2});tops.push({test:(x,y,z)=>z>.02&&y>1.0&&ax(x)<(y-1.0)*.3,c:o3});tops.push({test:(x,y,z)=>z>.02&&y>.98&&ax(x)<(y-.98)*.3+.016,c:shade(out,-.25)});btn([0],.96,.9,2,.009,shade(out,-.45));break;
    case 'uniform':{const bc=L.bowC||o2;tops.push({test:(x,y,z)=>y>1.17&&(z<-.03||ax(x)>.105)&&y<1.19,c:o3});tops.push({test:(x,y,z)=>y>1.17&&(z<-.03||ax(x)>.105),c:bc});tops.push({test:(x,y,z)=>z>0&&y>1.08&&ax(x)<(y-1.08)*.62,c:bc});tops.push({test:(x,y)=>y<.87,c:bc});break;}
    case 'armor':tops.push({test:(x,y,z)=>Math.hypot(x,y-1.17)<.034&&z>0,c:o2,shade:false});tops.push({test:(x,y)=>Math.abs(((y*1000)|0)%62-31)<3,c:shade(out,-.35)});tops.push({test:(x,y)=>ax(x)>.19,c:shade(out,.12)});tops.push({test:(x,y)=>y<.88,c:o2});break;
    case 'hoodie':tops.push({test:(x,y,z)=>z>0&&ax(x)<.1&&y>.89&&y<1.0,c:shade(out,-.14)});tops.push({test:(x,y)=>y<.87,c:shade(out,-.18)});tops.push({test:(x,y,z)=>z>0&&ax(x)<.006&&y>1.08,c:o2});break;
    case 'sweater':tops.push({test:(x,y)=>y<.9&&Math.sin(y*420)>0,c:shade(out,-.12)});tops.push({test:(x,y,z)=>z>0&&ax(x)<.032&&Math.sin(y*300)>.2,c:shade(out,-.08)});tops.push({test:(x,y)=>y>1.3,c:shade(out,-.12)});break;
    case 'tracksuit':tops.push({test:(x,y,z)=>z>0&&ax(x)<.006,c:'#e5e7eb'});tops.push({test:(x,y)=>ax(x)>.15&&y>1.29,c:o2});tops.push({test:(x,y)=>y<.87,c:o2});break;
    case 'chef':btn([-.04,.04],1.22,1.0,4,.01,'#d6d3d1');tops.push({test:(x,y)=>y>1.29,c:o2});break;
    case 'dress':tops.push({test:(x,y)=>y>.92&&y<.97,c:o2});tops.push({test:(x,y)=>y>1.3,c:o3});break;
    case 'robe':tops.push({test:(x,y,z)=>z>0&&Math.abs(x-(y-1.0)*.35)<.016,c:o2});tops.push({test:(x,y)=>y>.92&&y<.97,c:o2});break;
    case 'gown':{const nl=L.neckY||1.262;
      if(L.bust){const yc=x=>{const d=(ax(x)-.058)/.046;return 1.142+.032*d*d;};tops.push({test:(x,y,z)=>z>.03&&Math.abs(ax(x)-.058)<.044&&Math.abs(y-yc(x))<.004,c:shade(out,-.16)});}
      tops.push({test:(x,y)=>ax(x)>.2&&ax(x)>.4,c:o2,shade:false});
      tops.push({test:(x,y)=>ax(x)>.2,c:out});
      tops.push({test:(x,y,z)=>y>gownNeck(x,z)-.008,c:P.skin,shade:false});
      if(!L.noSash){tops.push({test:(x,y,z)=>z>0&&Math.abs(x+(y-1.0)*.42)<.024,c:o3});
      tops.push({test:(x,y,z)=>z>0&&Math.abs(x+(y-1.0)*.42)<.03,c:o2,shade:false});
      tops.push({test:(x,y,z)=>z<=0&&Math.abs(x-(y-1.0)*.42)<.03,c:o3});}
      tops.push({test:(x,y)=>y<.93&&y>.9,c:o2,shade:false});
      tops.push({test:(x,y,z)=>z>.02&&y<1.05&&y>.93&&ax(x)<(1.05-y)*.55+.004&&ax(x)>(1.05-y)*.55-.006,c:o2,shade:false});break;}
    case 'idol':tops.push({test:(x,y)=>y<.875,c:o3});tops.push({test:(x,y,z)=>z>0&&ax(x)<.016,c:o2});tops.push({test:(x,y)=>y>1.3,c:o3});break;
  }
  return {body,tops,boots,gloves};
}
// ---------- hair length / shirt fit (bind-pose geometry edits) ----------
function hairCut(g,hs){const short=['short','spiky','bun','buns2','pony','twin'].includes(hs),bob=hs==='bob';if(!short&&!bob)return;
  const thr=short?1.395:1.375,floor=short?1.30:1.235;const p=g.attributes.position;let minY=9;for(let i=0;i<p.count;i++)minY=Math.min(minY,p.getY(i));
  for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>=thr)continue;const t=(thr-y)/(thr-minY);const ny=thr-(thr-floor)*Math.pow(t,.85);const pull=short?.18*t:.08*t;p.setXYZ(i,p.getX(i)*(1-pull*.6),ny,p.getZ(i)*(1-pull)+(short?.012*t:0));}
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}
function shirtFit(g,k){const p=g.attributes.position;const ay=1.274,az=-.025;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ax=Math.abs(x);
    if(ax>.13&&y>1.14){const dy=y-ay,dz=z-az;const t=Math.max(0,Math.min(1,(ax-.13)/.05));const f=1-(1-k.sl)*t;y=ay+dy*f;z=az+dz*f;}
    else if(y<1.13){const t=Math.min(1,(1.13-y)/.25);const f=1-k.waist*t;x*=f;z=z*(1-k.waist*.8*t);}
    p.setXYZ(i,x,y,z);}
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}
// ---------- materials for added clothing / accessories ----------
let _gradV=null;
function toonGradV(){if(_gradV)return _gradV;const d=new Uint8Array([150,150,150,255,232,232,232,255,255,255,255,255]);_gradV=new THREE.DataTexture(d,3,1,THREE.RGBAFormat);_gradV.userData.keep=1;_gradV.minFilter=_gradV.magFilter=THREE.NearestFilter;_gradV.needsUpdate=true;return _gradV;}
function toonV(o){return new THREE.MeshToonMaterial(Object.assign({vertexColors:true,gradientMap:toonGradV(),side:THREE.DoubleSide},o||{}));}
function olineV(geo,th){const m=outline(geo,th||.0028);m.material.color.set('#2a1c26');return m;}
function meshV(geo,ol){const g=new THREE.Group();g.add(new THREE.Mesh(geo,toonV()));if(ol!==false)g.add(olineV(geo,ol));return g;}
function attachTo(bone,obj){bone.updateMatrixWorld(true);bone.attach(obj);}
// skirt / coat tails / robe: a pleated lathe in world (bind-pose) space, attached to the hips bone
function skirtGeo(kind,P,L){
  const long=kind==='long',tails=kind==='tails';
  const prof=long?[[.128,1.0],[.15,.93],[.2,.7],[.26,.42],[.31,.18],[.33,.08]]:tails?[[.134,.99],[.15,.92],[.18,.78],[.21,.6],[.235,.44]]:[[.128,1.0],[.152,.93],[.2,.8],[.245,.69]];
  const seg=long?72:64;const phS=tails?.55:0,phL=tails?Math.PI*2-1.1:Math.PI*2;
  const g=g3lathe(prof,seg,phS,phL);const p=g.attributes.position;const top=prof[0][1],hem=prof[prof.length-1][1];
  const PL=long?30:tails?14:26;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ph=Math.atan2(x,z);const k=Math.max(0,Math.min(1,(top-.02-y)/(top-hem)));
    const u=((ph+Math.PI)*PL/(2*Math.PI))%1;const pleat=tails?Math.sin(ph*PL)*.5:(Math.abs(u*2-1)-.5);
    const f=1+(long?.06:.1)*pleat*k;x*=f;z*=f*.86;z+=.004;p.setXYZ(i,x,y,z);}
  g.computeVertexNormals();
  const base=L.skirtC&&!tails?L.skirtC:(kind==='tails'?P.out:(L.skirtC||P.out));
  const trim=kind==='long'&&L.top==='robe'?P.out2:(L.top==='idol'?P.out3:P.out2);
  g3paint(g,(x,y,z)=>{if(y<hem+.018)return trim;const u=((Math.atan2(x,z)+Math.PI)*PL/(2*Math.PI))%1;return (!tails&&u<.5&&y<top-.04)?shade(base,-.1):base;});
  return g;}
// evening gown: fitted to mid-thigh, mermaid flare to the floor, with a thigh-high slit on the character's left front
function gownGeo(P,L){
  const up=[[.118,.955],[.138,.91],[.163,.8],[.18,.7],[.185,.6]],lo=[[.185,.6],[.2,.45],[.25,.25],[.32,.08],[.35,.02]];
  const sA=.18,sL=.62;const gU=g3lathe(up,72),gL=g3lathe(lo,72,sA+sL,Math.PI*2-sL);
  const base=L.skirtC||P.out,trim=P.out2,PL=34;
  [gU,gL].forEach(g=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ph=Math.atan2(x,z);const k=Math.max(0,Math.min(1,(.62-y)/.6));
      const u=((ph+Math.PI)*PL/(2*Math.PI))%1;const f=1+.05*(Math.abs(u*2-1)-.5)*k;x*=f;z*=f*.88;z+=.004;p.setXYZ(i,x,y,z);}
    g.computeVertexNormals();
    g3paint(g,(x,y,z)=>{if(y<.045)return trim;const ph=Math.atan2(x,z);if(y<.6&&(Math.abs(ph-sA)<.035||Math.abs(ph-(sA+sL))<.035))return trim;
      const u=((ph+Math.PI)*PL/(2*Math.PI))%1;if(L.spots&&Math.sin(x*60+ph)*Math.sin(y*60)>.96)return L.spotC||'#00ffd5';return u<.5?shade(base,-.07):(Math.abs(u-.75)<.07?shade(base,.13):base);});});
  return g3merge([gU,gL]);}
function capeGeo(P,L){const g=g3lathe([[.11,1.33],[.17,1.26],[.24,1.0],[.3,.6],[.33,.2]],48,Math.PI*.58,Math.PI*.84);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*.75-.035);g.computeVertexNormals();
  g3paint(g,(x,y,z)=>y<.24?shade(L.capeC||'#7f1d1d',.25):(L.capeIn&&z>-.08?L.capeIn:(L.capeC||'#7f1d1d')));return g;}

// ---------- head extras (tails, buns, ears, hats...) in head-centred space, radius R ----------
function buildHeadExtras(c,L,P,R){
  const geos=[],tails=[],glass=[];const rnd=srand(c.id);
  const hairCol=(x,y,z)=>{const t=Math.max(0,Math.min(1,(y+R*4)/(R*5.2)));let col=mix(P.hairS,shade(P.hair,.1),t);if(z>R*.2&&y>R*.42&&y<R*.62)col=mix(col,P.hairH,.75);return col;};
  const bang=L.bang||'full',hs=L.hs||'short';
  if(hs==='spiky')for(let i=0;i<9;i++){const az=Math.PI*(.4+i/8*1.2);const el=.55+(i%3)*.22;const base=sphP(az,el,R*1.0);const tip=sphP(az,el+.1,R*1.42+rnd()*R*.12);geos.push(g3paint(g3tube([base,base.clone().lerp(tip,.5),tip],t=>R*.26*(1-t)+.002,{segs:10,rs:10}),hairCol));}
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
    headSpecial(a,L,P,R,geos,glass);
    const H=(r)=>{const g=new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2);g.scale(r*.95,r*.75,r*.98);return g;};
    if(a==='crown'){geos.push(g3paint(g3cyl(R*.55,R*.6,R*.38,0,R*1.12,-R*.05,0,0,20),'#ffd84d'));for(let i=0;i<7;i++){const q=i/7*Math.PI*2;geos.push(g3paint(g3cone(R*.1,R*.36,Math.sin(q)*R*.55,R*1.46,Math.cos(q)*R*.55-R*.05),'#ffd84d'));}geos.push(g3paint(g3sph(R*.1,0,R*1.12,R*.52),'#e0245e'));}
    if(a==='sidelock'){const tg=g3tube([V3(-R*.75,R*.2,R*.35),V3(-R*1.0,-R*.8,R*.55),V3(-R*1.05,-R*2.0,R*.75),V3(-R*.85,-R*3.3,R*.95),V3(-R*.95,-R*4.3,R*.9)],t=>R*(.34-.12*t)+.002,{segs:24,rs:10,flat:.55});geos.push(g3paint(tg,hairCol));}
    if(a==='earrings')[1,-1].forEach(s=>{geos.push(g3paint(g3sph(R*.05,s*R*.93,-R*.32,R*.05),'#f2c94c'));geos.push(g3paint(g3cyl(R*.012,R*.012,R*.22,s*R*.93,-R*.45,R*.05),'#f2c94c'));const g=new THREE.OctahedronGeometry(R*.09);g.scale(.8,1.4,.8);g.translate(s*R*.93,-R*.64,R*.05);geos.push(g3paint(g,L.gemC||'#10b981'));});
    if(a==='gemtiara'){geos.push(g3paint(g3torus(R*.9,R*.045,0,R*.68,R*.1,-Math.PI/2.6,0,Math.PI),'#f2c94c'));for(let i=-3;i<=3;i++){const q=i*.32;const h=R*(i===0?.42:.24-Math.abs(i)*.03);const g=g3cone(R*.07,h,Math.sin(q)*R*.86,R*.9+h*.4,Math.cos(q)*R*.86*.95-R*.05,-.35);geos.push(g3paint(g,'#f2c94c'));const gm=new THREE.OctahedronGeometry(R*(i===0?.11:.06));gm.scale(.8,1.3,.6);gm.translate(Math.sin(q)*R*.9,R*.86+(i===0?R*.1:0),Math.cos(q)*R*.9*.95-R*.02);geos.push(g3paint(gm,i===0?(L.gemC||'#10b981'):(i%2?'#dc2626':'#fde047')));}}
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
    if(a==='glasses'){[1,-1].forEach(s=>{geos.push(g3paint(g3torus(R*.19,R*.014,s*R*.315,-R*.2,R*.88,-.1,s*.22),'#2b2b3a'));geos.push(g3paint(g3tube([V3(s*R*.5,-R*.16,R*.8),V3(s*R*.82,-R*.12,R*.45),V3(s*R*.9,-R*.12,0)],R*.018,{segs:8,rs:5}),'#2b2b3a'));});geos.push(g3paint(g3cyl(R*.016,R*.016,R*.17,0,-R*.17,R*.93,0,Math.PI/2,6),'#2b2b3a'));}
    if(a==='monocle'){geos.push(g3paint(g3torus(R*.2,R*.02,-R*.315,-R*.2,R*.89,-.1,-.22),'#d4a017'));geos.push(g3paint(g3tube([V3(-R*.45,-R*.36,R*.82),V3(-R*.6,-R*.9,R*.7),V3(-R*.5,-R*1.5,R*.55)],R*.012,{segs:8,rs:4}),'#d4a017'));}
    if(a==='tophat'){geos.push(g3paint(g3cyl(R*.7,R*.7,R*1.2,0,R*1.45,-R*.05,0,0,24),'#15151c'));geos.push(g3paint(g3cyl(R*1.3,R*1.3,R*.06,0,R*.86,-R*.05,0,0,32),'#15151c'));geos.push(g3paint(g3cyl(R*.72,R*.72,R*.2,0,R*1.0,-R*.05,0,0,24),P.out2));}
    if(a==='bonnet'){geos.push(g3paint(g3sph(R*1.2,0,R*.85,-R*.05,1,.32,1),'#1e3a8a'));geos.push(g3paint(g3torus(R*1.07,R*.07,0,R*.72,-R*.05,Math.PI/2),'#b91c1c'));geos.push(g3paint(g3sph(R*.18,0,R*1.25,-R*.05),'#dc2626'));}
    if(a==='sunhat'){geos.push(g3paint(g3cyl(R*1.85,R*1.85,R*.05,0,R*.72,0,.12,0,40),'#ecd08a'));const g=H(R*1.12);g.translate(0,R*.74,0);geos.push(g3paint(g,'#ecd08a'));geos.push(g3paint(g3torus(R*1.08,R*.08,0,R*.8,0,Math.PI/2),'#38bdf8'));}
    if(a==='rayhood'){const g=new THREE.SphereGeometry(1,32,16);g.scale(R*3.1,R*.45,R*1.7);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setZ(i,z-Math.abs(x)*.25);}g.computeVertexNormals();g.translate(0,R*1.0,-R*.25);geos.push(g3paint(g,(x,y)=>y>R*.95?P.out:P.out2));geos.push(g3paint(g3tube([V3(0,R*1.0,-R*1.6),V3(0,R*.6,-R*2.6),V3(R*.3,-R*.8,-R*3.2)],t=>R*.12*(1-t)+.002,{segs:12,rs:6}),P.out));[1,-1].forEach(s=>{geos.push(g3paint(g3sph(R*.14,s*R*.35,R*1.4,R*.9),'#fff'));geos.push(g3paint(g3sph(R*.07,s*R*.35,R*1.42,R*1.02),'#000'));});}
    if(a==='nuthood'){const cap=new THREE.SphereGeometry(1,32,10,0,Math.PI*2,0,Math.PI*.3);cap.scale(R*1.25,R*1.6,R*1.2);cap.translate(0,R*.1,-R*.12);geos.push(g3paint(cap,'#7a4a24'));const g=new THREE.SphereGeometry(1,32,14,Math.PI/2+1.15,Math.PI*2-2.3,Math.PI*.3,Math.PI*.34);g.scale(R*1.25,R*1.6,R*1.2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>R*.9){const k=(y-R*.9)/(R*.7);p.setX(i,p.getX(i)*(1-k*.7));p.setZ(i,p.getZ(i)*(1-k*.7));}}g.computeVertexNormals();g.translate(0,R*.1,-R*.12);geos.push(g3paint(g,(x,y,z)=>Math.abs(x)<R*.05&&z>0?'#3b2414':'#7a4a24'));}
    if(a==='peelhood'){[-2.5,-1.35,1.35,2.5].forEach(q=>{geos.push(g3paint(g3tube([V3(0,R*1.7,0),sphP(q,.9,R*1.35),sphP(q,-.4,R*1.25),sphP(q*1.05,-1.2,R*1.3)],t=>R*.38*Math.sin(Math.PI*(.12+t*.82))+.003,{segs:18,rs:10,flat:.3,ref:(t,p)=>p.clone().normalize()}),'#ffe14d'));});geos.push(g3paint(g3cyl(R*.08,R*.12,R*.3,0,R*1.8,0),'#7c4a12'));}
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


// ---------- poses (normalized humanoid bones; VRM 1.0 faces +Z, character's left = +X) ----------
const ARMP={
  hair:{u:[-1.75,-.15,.55],l:[0,-2.1,0],h:[.2,0,.3],f:.3},
  down:{u:[.25,-.5,-1.2],l:[0,-.4,0],h:[0,0,-.1],f:.35},
  hold:{u:[0,-.6,-.9],l:[0,-.9,0],h:[-.2,0,.1],f:1.05},
  hip:{u:[1.25,-.7,-.3],l:[0,-1.4,0],h:[0,0,.2],f:.55},
  salute:{u:[-1.5,-.9,-.6],l:[0,-1.8,0],h:[0,0,0],f:.05},
  wave:{u:[-1.5,-.5,-.1],l:[0,-1,0],h:[0,0,0],f:.1},
  cross:{u:[0,-1.4,-.9],l:[0,-1.7,0],h:[0,0,0],f:.6}
};
function poseVRM(vrm,pose,L){
  const N=n=>vrm.humanoid.getNormalizedBoneNode(n);const pp=(pose||'down-down').split('-');
  const sides=[['right',-1,pp[0]],['left',1,pp[1]||pp[0]]];
  sides.forEach(([sd,s,k])=>{const A=ARMP[k]||ARMP.down;
    const U=N(sd+'UpperArm'),Lo=N(sd+'LowerArm'),Ha=N(sd+'Hand'),Sh=N(sd+'Shoulder');
    // mirror: rotations about Y and Z flip sign for the right side
    U.rotation.set(A.u[0],s*A.u[1],s*A.u[2]);Lo.rotation.set(A.l[0],s*A.l[1],s*A.l[2]);Ha.rotation.set(A.h[0],s*A.h[1],s*A.h[2]);
    if(Sh)Sh.rotation.set(0,0,k==='wave'||k==='salute'?s*.12:0);
    ['Index','Middle','Ring','Little'].forEach((f,fi)=>['Proximal','Intermediate','Distal'].forEach((j,ji)=>{const b=N(sd+f+j);if(b)b.rotation.set(0,0,-s*A.f*(ji===0?.8:1.05)*(1+fi*.08));}));
    const tp=N(sd+'ThumbProximal');if(tp)tp.rotation.set(0,-s*.35*A.f,-s*.1);
  });
  const hips=N('hips'),sp=N('spine'),ch=N('chest'),nk=N('neck'),hd=N('head');
  hips.rotation.set(0,0,0);sp.rotation.set(0,0,0);ch.rotation.set(0,0,0);nk.rotation.set(0,0,0);hd.rotation.set(0,0,0);
  const asym=(pp[0]==='hip')!==(pp[1]==='hip');
  hips.rotation.z=asym?(pp[1]==='hip'?-.035:.035):0;sp.rotation.z=-hips.rotation.z*.8;
  N('leftUpperLeg').rotation.set(0,0,-.03+(asym?hips.rotation.z*.6:0));N('rightUpperLeg').rotation.set(0,0,.03+(asym?hips.rotation.z*.6:0));
  N('leftLowerLeg').rotation.set(0,0,0);N('rightLowerLeg').rotation.set(0,0,0);N('leftFoot').rotation.set(0,0,0);N('rightFoot').rotation.set(0,0,0);
  if(pp.includes('cross'))ch.rotation.x=-.04;
  if(L&&L.superglam){hips.rotation.z=.07;sp.rotation.z=-.05;ch.rotation.z=-.03;nk.rotation.z=.02;hd.rotation.set(.03,0,.07);
    N('leftUpperLeg').rotation.set(-.14,0,-.13);N('leftLowerLeg').rotation.set(.12,0,0);N('leftFoot').rotation.set(-.05,0,.02);N('rightUpperLeg').rotation.set(.02,0,-.02);}
}
// ---------- face ----------
const MOUTH={smile:{Fcl_MTH_Fun:.55},grin:{Fcl_MTH_Joy:.55,Fcl_EYE_Fun:.25},smug:{Fcl_MTH_Fun:.45,Fcl_EYE_Fun:.38,Fcl_BRW_Fun:.4},fang:{Fcl_MTH_Joy:.4,Fcl_HA_Fung1:.9},o:{Fcl_MTH_Surprised:.45,Fcl_EYE_Surprised:.3},frown:{Fcl_MTH_Sorrow:.5},flat:{Fcl_MTH_Neutral:.0},allure:{Fcl_MTH_Fun:.38,Fcl_EYE_Fun:.2,Fcl_BRW_Fun:.35},wink:{Fcl_MTH_Fun:.45,Fcl_EYE_Close_L:1,Fcl_BRW_Fun:.3}};
const BROW={angry:{Fcl_BRW_Angry:.75,Fcl_EYE_Angry:.25},sad:{Fcl_BRW_Sorrow:.8},calm:{}};
function faceVRM(m,mouth,brow){const w=Object.assign({},MOUTH[mouth]||MOUTH.smile,BROW[brow]||{});m.faceMeshes.forEach(fm=>{const D=fm.morphTargetDictionary;if(!D)return;
  Object.keys(D).forEach(k=>{if(/Fcl_(MTH_(Fun|Joy|Sorrow|Surprised|Angry|Neutral)|EYE_(Fun|Angry|Surprised)|BRW_|HA_Fung1$)/.test(k.replace('Face_Blendshape.','')))fm.morphTargetInfluences[D[k]]=0;});
  for(const k in w){const i=D['Face_Blendshape.'+k];if(i!==undefined)fm.morphTargetInfluences[i]=w[k];}
  const na=D['Face_Blendshape.Fcl_EYE_Natural'];if(na!==undefined)fm.morphTargetInfluences[na]=m.L&&m.L.body!=='kid'&&!window.NO_MATURE?.45:0;});}
// ---------- assemble one character ----------
const HEADC=V3(0,1.468,-.012),HEADS=.86,HR=.132;
const TEXC={};
async function buildVRMModel(cid,o){
  o=o||{};const c=CH[cid];const L=lookOf(c);const P=palette(L);
  const vrm=await parseVRM();const B=VRMQ.base;const ms=vrmMeshes(vrm);
  const root=new THREE.Group();root.add(vrm.scene);
  const H=vrm.humanoid,raw=n=>H.getRawBoneNode(n);
  const kid=L.body==='kid';
  // --- geometry edits ---
  if(ms['Hair_00_HAIR'])ms['Hair_00_HAIR'].forEach(m=>hairCut(m.geometry,L.hs||'long'));
  if(ms['Tops_01_CLOTH'])ms['Tops_01_CLOTH'].forEach(m=>shirtFit(m.geometry,{sl:L.top==='gown'?.5:['idol','dress'].includes(L.top)?.86:.74,waist:L.superglam?.38:['hoodie','sweater','robe'].includes(L.top)?.1:L.glam?.3:.2}));
  if(L.bust)['Tops_01_CLOTH','Body_00_SKIN'].forEach(n=>(ms[n]||[]).forEach(m=>bustFit(m.geometry,L.bust)));
  // --- textures (cached per character) ---
  let T=TEXC[cid];
  if(!T){const R=outfitRules(L,P,B);T={};const q=PF().scale;const qs=q===1?undefined:q;
    T.hair=cvTex(tintLum(pxCanvas(B.pix['Hair_00_HAIR'],qs),P.hair,B.ref.hair),B.pix['Hair_00_HAIR']);
    T.hairBack=cvTex(tintLum(pxCanvas(B.pix['HairBack_00_HAIR'],qs),P.hair,B.ref.hairBack),B.pix['HairBack_00_HAIR']);
    T.iris=cvTex(tintLum(pxCanvas(B.pix['EyeIris_00_EYE'],qs),P.eye,B.ref.iris,.03),B.pix['EyeIris_00_EYE']);
    const sk=hex3(P.skin),base=[251,232,222];const sr=sk.map((v,i)=>Math.min(1.08,v/base[i]));
    const skinT=cv=>pxEdit(cv,(d,i)=>{for(let k=0;k<3;k++)d[i+k]=Math.min(255,d[i+k]*sr[k]);});
    const bodyCv=skinT(pxCanvas(B.pix['Body_00_SKIN'],1024*q/B.pix['Body_00_SKIN'].w));
    T.body=cvTex(uvPaint(bodyCv,B.geo['Body_00_SKIN'],R.body),B.pix['Body_00_SKIN']);
    T.face=cvTex(skinT(pxCanvas(B.pix['Face_00_SKIN'],qs)),B.pix['Face_00_SKIN']);
    T.tops=cvTex(uvPaint(tintMul(pxCanvas(B.pix['Tops_01_CLOTH'],.5*q),P.out),B.geo['Tops_01_CLOTH'],R.tops),B.pix['Tops_01_CLOTH']);
    const botC=L.bottom==='pants'?P.pants:(['skirt','longskirt'].includes(L.bottom)?(L.skirtC||P.out):P.pants);
    T.bottoms=cvTex(tintLift(pxCanvas(B.pix['Bottoms_01_CLOTH'],qs),botC,B.ref.bottoms),B.pix['Bottoms_01_CLOTH']);
    T.shoes=cvTex(tintLift(pxCanvas(B.pix['Shoes_01_CLOTH'],qs),P.shoe,B.ref.shoes,.62),B.pix['Shoes_01_CLOTH']);
    T.R=R;TEXC[cid]=T;}
  const freeTex=t=>{if(t&&!t.userData.keep){if(t.image&&t.image.close)try{t.image.close();}catch(e){}t.dispose();}};
  const setTex=(name,tex)=>(ms[name]||[]).forEach(m=>vrmMats(m).forEach(mt=>{if(mt.map!==undefined){if(mt.map!==tex)freeTex(mt.map);if(mt.shadeMultiplyTexture&&mt.shadeMultiplyTexture!==tex)freeTex(mt.shadeMultiplyTexture);mt.map=tex;if('shadeMultiplyTexture' in mt)mt.shadeMultiplyTexture=tex;mt.needsUpdate=true;}}));
  setTex('Hair_00_HAIR',T.hair);setTex('HairBack_00_HAIR',T.hairBack);setTex('EyeIris_00_EYE',T.iris);setTex('Body_00_SKIN',T.body);setTex('Face_00_SKIN',T.face);
  setTex('Tops_01_CLOTH',T.tops);setTex('Bottoms_01_CLOTH',T.bottoms);setTex('Shoes_01_CLOTH',T.shoes);
  if(L.top==='gown')gownOverlay(ms,L,P,B,T);
  // hair spec ring keeps its sheen but takes the hair hue
  (ms['Hair_00_HAIR']||[]).forEach(m=>vrmMats(m).forEach(mt=>{if(mt.emissive)mt.emissive.set(shade(P.hair,.35));}));
  // --- added clothing (built in bind pose, attached to bones) ---
  const hips=raw('hips'),upc=raw('upperChest')||raw('chest'),head=raw('head');
  const add=(bone,geo,ol)=>{const g=meshV(geo,ol);g.userData.acc=1;attachTo(bone,g);return g;};
  if(L.top==='gown')add(hips,gownGeo(P,L));
  else if(['skirt'].includes(L.bottom)&&!['dress','robe'].includes(L.top))add(hips,skirtGeo('short',P,L));
  if(L.top!=='gown'&&(L.bottom==='longskirt'||['dress','robe'].includes(L.top)))add(hips,skirtGeo(L.bottom==='skirt'&&L.top==='dress'?'short':'long',P,L));
  if(['coat','military'].includes(L.top)&&L.bottom==='pants'&&L.tails!==false)add(hips,skirtGeo('tails',P,L));
  const acc=L.acc||[];
  if(acc.includes('cape'))add(upc,capeGeo(P,L));
  const addGlass=(bone,geo,op)=>{const mh=new THREE.Mesh(geo,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:toonGradV(),transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide}));mh.userData.acc=1;attachTo(bone,mh);return mh;};
  specialParts(L,P,{hips,upc,add,addGlass});
  const bodyBits=[];
  if(acc.includes('epaulettes')||L.top==='military')[1,-1].forEach(s=>{bodyBits.push(g3paint(g3box(.075,.014,.06,s*.125,1.318,-.02,0,s*-.22),'#e8c04a'));for(let i=0;i<6;i++)bodyBits.push(g3paint(g3cyl(.0025,.0025,.03,s*(.095+i*.011),1.297,.012,0,0,4),'#f2c94c'));});
  if(acc.includes('medals'))[['#b91c1c',0],['#1d4ed8',.016],['#15803d',.032]].forEach(([cl,dx])=>{bodyBits.push(g3paint(g3box(.014,.022,.006,.045+dx,1.18,.098),cl));bodyBits.push(g3paint(g3cyl(.008,.008,.004,.045+dx,1.158,.1,Math.PI/2,0,10),'#f2c94c'));});
  if(acc.includes('collar'))[1,-1].forEach(s=>bodyBits.push(g3paint(g3box(.075,.13,.008,s*.06,1.36,-.05,s*.5,s*-.25),P.out2)));
  if(acc.includes('burgerpad'))[1,-1].forEach(s=>[['#e9a23b',.02,.03],['#16a34a',.006,.012],['#7c2d12',.016,0],['#e9a23b',.014,-.016]].forEach(([cl,h,dy])=>bodyBits.push(g3paint(g3cyl(.045,.045,h,s*.15,1.31+dy,-.02,0,0,16),cl))));
  if(['military','coat','robe','dress','armor'].includes(L.top)||L.belt)bodyBits.push(g3paint(g3torus(.128,.008,0,.975,.004,Math.PI/2),L.top==='armor'?P.out2:shade(P.out,-.45)));
  if(L.top==='uniform'){const bc=L.bowC||P.out2;bodyBits.push(g3paint(g3sph(.03,-.025,1.105,.112,1,.6,.4),bc));bodyBits.push(g3paint(g3sph(.03,.025,1.105,.112,1,.6,.4),bc));bodyBits.push(g3paint(g3sph(.012,0,1.105,.118),shade(bc,-.2)));}
  if(L.top==='armor')[1,-1].forEach(s=>bodyBits.push(g3paint(g3sph(.06,s*.15,1.3,-.02,1.1,.55,1),(x,y)=>y>1.31?shade(P.out,.15):P.out)));
  if(L.top==='hoodie'){const hg=g3sph(.11,0,1.29,-.12,1.05,.55,.7);bodyBits.push(g3paint(hg,shade(P.out,-.08)));[1,-1].forEach(s=>bodyBits.push(g3paint(g3cyl(.003,.003,.11,s*.03,1.24,.115,0,0,5),P.out2)));}
  if(L.superglam){bodyBits.push(g3paint(g3torus(.106,.008,0,.962,.004,Math.PI/2),L.beltC||'#f2c94c'));const bk=new THREE.OctahedronGeometry(.015);bk.scale(1.3,1,.5);bk.translate(0,.962,.112);bodyBits.push(g3paint(bk,L.gemC||'#10b981'));}
  if(acc.includes('choker')){bodyBits.push(g3paint(g3torus(.047,.0045,0,1.392,-.012,Math.PI/2+.12),L.chokerC||'#111'));bodyBits.push(g3paint(new THREE.OctahedronGeometry(.011).translate(0,1.37,.04),L.gemC||'#10b981'));bodyBits.push(g3paint(g3sph(.004,0,1.383,.038),'#f2c94c'));}
  if(acc.includes('glitter'))for(let i=0;i<16;i++){const q=i*2.399,r=.3+((i*37)%10)/40,yy=.2+((i*53)%17)/11;const g=new THREE.OctahedronGeometry(.012+((i*13)%5)/600);g.scale(1,1.6,1);g.translate(Math.cos(q)*r,yy,Math.sin(q)*r*.6-.05);bodyBits.push(g3paint(g,i%3?'#fde68a':'#ffffff'));}
  if(acc.includes('coinhalo'))bodyBits.push(g3paint(g3cyl(.3,.3,.01,0,1.25,-.2,Math.PI/2,0,48),(x,y)=>Math.hypot(x,y-1.25)>.27?'#94a3b8':'#e5e7eb'));
  if(acc.includes('kneeglow'))[1,-1].forEach(s=>bodyBits.push(g3paint(g3sph(.03,s*.077,.52,.06),'#43ff8e')));
  if(bodyBits.length)add(upc,g3merge(bodyBits),.0022);
  // --- head extras (tied tails, buns, ears, hats, glasses...) ---
  const hb=buildHeadExtras(c,L,P,HR);
  const hg=new THREE.Group();hg.position.copy(HEADC);hg.scale.setScalar(HEADS);
  if(hb.geos.length)hg.add(meshV(g3merge(hb.geos),.0034));
  hb.glass.forEach(gl=>{g3paint(gl.g,gl.col);hg.add(new THREE.Mesh(gl.g,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:toonGradV(),transparent:true,opacity:gl.op,depthWrite:false,side:THREE.DoubleSide})));});
  const tails=[];hb.tails.forEach(tl=>{const grp=new THREE.Group();grp.position.copy(tl.pivot);grp.add(meshV(tl.g,.0034));hg.add(grp);tails.push({grp,s:tl.s});});
  attachTo(head,hg);
  // --- pose, then props in the posed hand ---
  if(L.prop&&GRIP[L.prop]&&GRIP[L.prop].r){const pp=(L.pose||'down-down').split('-');if(pp.length<2)pp.push(pp[0]);const useR=pp[1]==='hold'?false:pp[0]==='hold'?true:L.propHand?L.propHand==='L':(pp[1]!=='down'&&pp[0]==='down');
    const si=useR?0:1;if(pp[si]==='down'||pp[si]==='hip'){pp[si]='hold';L.pose=pp.join('-');}}
  poseVRM(vrm,L.pose,L);vrm.humanoid.update();vrm.scene.updateMatrixWorld(true);
  if(L.prop){const pp=(L.pose||'down-down').split('-');const useR=pp[1]==='hold'?false:pp[0]==='hold'?true:L.propHand?L.propHand==='L':(pp[1]!=='down'&&pp[0]==='down');
    const hand=raw(useR?'rightHand':'leftHand');const F=gripFrame(raw,useR);
    let pg;if(F){pg=buildProp(L.prop,{x:0,y:0,z:-.01},P);}else{const mid=raw(useR?'rightMiddleProximal':'leftMiddleProximal');const hp=new THREE.Vector3(),mp=new THREE.Vector3();hand.getWorldPosition(hp);(mid||hand).getWorldPosition(mp);const at=hp.clone().lerp(mp,.85);pg=buildProp(L.prop,{x:at.x,y:at.y,z:at.z},P);}
    if(pg.length){let geo=g3merge(pg);if(F)geo=placeProp(L.prop,geo,F);const g=meshV(geo,.0022);g.userData.acc=1;attachTo(hand,g);}}
  // --- character-wide effects ---
  // --- proportions: grown-ups get a slightly smaller head, longer neck and longer legs (still anime) ---
  if(kid){root.scale.setScalar(.84);head.scale.setScalar(1.1);}
  else if(!window.NO_MATURE){const up=L.superglam?1.075:L.glam?1.06:1.05,lo=L.superglam?1.04:1.03;
    raw('leftUpperLeg').scale.y=raw('rightUpperLeg').scale.y=up;raw('leftLowerLeg').scale.y=raw('rightLowerLeg').scale.y=lo;
    {const hs=L.superglam?.9:.92;head.scale.set(hs,hs*1.03,hs);}const nk=raw('neck');if(nk)nk.position.y+=.012;
    vrm.scene.position.y+=.353*(up-1)+.414*(lo-1);}
  if(!kid&&!window.NO_MATURE)(ms['EyeIris_00_EYE']||[]).forEach(m=>{if(m.userData.irisDone)return;m.userData.irisDone=1;const p=m.geometry.attributes.position;const C={};for(let i=0;i<p.count;i++){const sd=p.getX(i)>0?1:-1;C[sd]=C[sd]||[0,0,0,0];C[sd][0]+=p.getX(i);C[sd][1]+=p.getY(i);C[sd][2]+=p.getZ(i);C[sd][3]++;}
    for(let i=0;i<p.count;i++){const c=C[p.getX(i)>0?1:-1];const cx=c[0]/c[3],cy=c[1]/c[3];p.setXY(i,cx+(p.getX(i)-cx)*.86,cy+(p.getY(i)-cy)*.88);}p.needsUpdate=true;});
  const faceMeshes=[];vrm.scene.traverse(x=>{if(x.isMesh&&x.morphTargetDictionary)faceMeshes.push(x);});
  const m={root,vrm,cid,L,P,tails,faceMeshes,hb:hg};
  faceVRM(m,L.mouth,L.brow);
  if(acc.includes('aura')){const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');const gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,L.auraC||ELEM[c.e].c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.1),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));sp.position.set(0,.95,-.45);root.add(sp);}
  if(L.ghost)vrm.scene.traverse(x=>{if(x.isMesh)vrmMats(x).forEach(mt=>{if(mt.isOutline){mt.visible=false;return;}mt.transparent=true;mt.depthWrite=false;if(mt.uniforms&&mt.uniforms.colorAlpha)mt.uniforms.colorAlpha.value=.5;else mt.opacity=.5;mt.needsUpdate=true;});});
  settleVRM(m);
  if(acc.includes('multi')&&!o.noMulti){[[-.5,.0,-.45],[.5,0,-.45],[-.27,.05,-.8],[.27,.05,-.8]].forEach(([dx,dy,dz])=>{const cl=THREE.SkeletonUtils.clone(vrm.scene);cl.traverse(x=>{if(x.isMesh){const arr=vrmMats(x).map((mt,ii)=>{const n=new THREE.MeshBasicMaterial({map:mt.map||null,transparent:true,opacity:ii?0:.32,depthWrite:false,side:THREE.DoubleSide});if(!mt.map&&mt.color)n.color.copy(mt.color);if(mt.uniforms&&mt.uniforms.litFactor)n.color.copy(mt.uniforms.litFactor.value);if(ii)n.visible=false;return n;});x.material=Array.isArray(x.material)?arr:arr[0];}});cl.position.set(dx,dy,dz);cl.scale.setScalar(.94);root.add(cl);});}
  root.userData.isModel=1;return m;
}
// let springs (hair, skirt bones) fall into place after posing
function settleVRM(m){const v=m.vrm;v.scene.updateMatrixWorld(true);if(v.springBoneManager)v.springBoneManager.reset();for(let i=0;i<40;i++)v.update(1/60);}
// geometry (incl. morph-target textures), materials, skeleton bone textures and per-model maps
// (shared VRM textures and cached painted ones carry userData.keep and stay)
function disposeVRM(m){if(!m)return;if(m.root.parent)m.root.parent.remove(m.root);const sk=new Set(),tx=new Set();
  m.root.traverse(o=>{if(o.isMesh){o.geometry&&o.geometry.dispose();if(o.isSkinnedMesh&&o.skeleton)sk.add(o.skeleton);
    vrmMats(o).forEach(mt=>{for(const k in mt){const v=mt[k];if(v&&v.isTexture&&!v.userData.keep)tx.add(v);}mt.dispose();});}});
  sk.forEach(s=>s.dispose());tx.forEach(t=>{if(!t.userData.shared)t.dispose();});}
