// ===================== 3D BATTLE STAGE (diorama, upright phone view) =====================
// Allies stand on the left, enemies on the right, staggered in depth; a raised camera looks
// across the field so both sides are seen three-quarter. HP bars and numbers are DOM tags
// projected over each model every frame.
const B3={on:false};
// allies hold the near-left of the field, enemies the far-right: two staggered rows each
const B3POS={A:[[-.7,2.15],[-1.55,2.1],[.15,2.05],[-1.12,1.2],[-.28,1.25]],E:[[.7,-1.2],[-.15,-1.25],[1.55,-1.2],[1.12,-2.1],[.28,-2.05]]};
function b3Ground(el){
  const E=ELEM[el]||ELEM.MN;const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');
  const g=x.createRadialGradient(256,256,40,256,256,256);g.addColorStop(0,shade(E.c,.55));g.addColorStop(.6,shade(E.c,.25));g.addColorStop(1,shade(E.c,-.2));x.fillStyle=g;x.fillRect(0,0,512,512);
  x.globalAlpha=.16;for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((i+j)%2){x.fillStyle='#fff';x.fillRect(i*32,j*32,32,32);}
  x.globalAlpha=.25;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(256,30);x.lineTo(256,482);x.stroke();
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const m=new THREE.Mesh(new THREE.CircleGeometry(4.4,64),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.scale.set(1,1.15,1);return m;}
function b3Props(el,scene){
  const E=ELEM[el]||ELEM.MN;const R=srand('stage'+el);const mats=[toonV()];
  const rock=(x,z,s,c)=>{const g=new THREE.DodecahedronGeometry(s,0);g.translate(x,s*.55,z);g3paint(g,c);return g;};
  const geos=[];
  for(let i=0;i<9;i++){const a=R()*Math.PI*2,r=3.2+R()*1.1;geos.push(rock(Math.cos(a)*r,Math.sin(a)*r*1.1,.18+R()*.28,mix(shade(E.c,-.35),'#8a8f99',.5)));}
  for(let i=0;i<5;i++){const a=R()*Math.PI*2,r=2.7+R()*1.4;const g=new THREE.OctahedronGeometry(.16+R()*.12);g.scale(1,2.3,1);g.translate(Math.cos(a)*r,.35,Math.sin(a)*r*1.1);g3paint(g,shade(E.c,.2));geos.push(g);}
  for(let i=0;i<14;i++){const a=R()*Math.PI*2,r=2.4+R()*1.8;const g=new THREE.ConeGeometry(.05,.22,5);g.translate(Math.cos(a)*r,.11,Math.sin(a)*r*1.1);g3paint(g,mix('#4ea83a',E.c,.25));geos.push(g);}
  const m=new THREE.Mesh(g3merge(geos),mats[0]);scene.add(m);}
function b3Ring(col,r){const m=new THREE.Mesh(new THREE.RingGeometry(r*.78,r,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.012;return m;}
async function b3Init(stage,bgEl,units){
  const r=GLR();// the one shared renderer: its canvas moves onto the battle stage while the battle runs
  const scene=new THREE.Scene();
  const key=new THREE.DirectionalLight(0xffffff,Math.PI*.95);key.position.set(-1.5,4,4);scene.add(key);
  scene.add(new THREE.AmbientLight(0xfff4f8,Math.PI*.45));
  const rim=new THREE.DirectionalLight(0xcfe6ff,Math.PI*.2);rim.position.set(2,2,-3);scene.add(rim);
  scene.add(b3Ground(bgEl));b3Props(bgEl,scene);
  const cam=new THREE.PerspectiveCamera(34,1,.1,60);
  stage.insertBefore(r.domElement,stage.firstChild);r.domElement.className='b3cv';
  Object.assign(B3,{on:true,r,scene,cam,stage,U:{},last:0,t0:performance.now(),fx:[]});
  B3.tgtRing=b3Ring('#ff2d55',.42);B3.actRing=b3Ring('#ffb800',.46);scene.add(B3.tgtRing);scene.add(B3.actRing);B3.tgtRing.visible=B3.actRing.visible=false;
  b3Resize();
  // shadows: soft blobs under every unit
  const sh=document.createElement('canvas');sh.width=sh.height=64;const sx=sh.getContext('2d');const sg=sx.createRadialGradient(32,32,2,32,32,32);sg.addColorStop(0,'rgba(0,0,0,.45)');sg.addColorStop(1,'rgba(0,0,0,0)');sx.fillStyle=sg;sx.fillRect(0,0,64,64);
  const shT=new THREE.CanvasTexture(sh);
  // build every unit model (fresh instances: duplicates need their own skeleton)
  let done=0;const prog=$('#b3load');
  for(const u of units){
    const m=await buildVRMModel(u.cid,{noMulti:true});
    if(!B3.on||B3.scene!==scene){disposeVRM(m);return;}// battle ended while deploying
    const p=B3POS[u.side][u.idx%5]||[0,0];
    const s=(u.boss?1.28:1);m.root.scale.multiplyScalar(s);
    m.root.position.set(p[0],0,p[1]);
    m.root.rotation.y=u.side==='A'?Math.PI/2-.8:-Math.PI/2+.8;
    m.home={x:p[0],z:p[1],ry:m.root.rotation.y};m.scl=m.root.scale.y;m.ph=Math.random()*6;m.state=null;
    const blob=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.set(p[0],.006,p[1]);blob.scale.setScalar(.75*s);scene.add(blob);m.blob=blob;
    scene.add(m.root);B3.U[u.uid]=m;done++;if(prog)prog.textContent=`Deploying units… ${done}/${units.length}`;
    await new Promise(r=>setTimeout(r,0));
  }
  if(prog)prog.remove();
  requestAnimationFrame(b3Loop);
}
function b3Resize(){if(!B3.on)return;const w=B3.stage.clientWidth,h=B3.stage.clientHeight;if(!w||!h)return;const pr=Math.min(PF().b3pr,window.devicePixelRatio||1);B3.r.setSize(Math.round(w*pr),Math.round(h*pr),false);B3.w=w;B3.h=h;
  const cam=B3.cam;cam.aspect=w/h;cam.fov=30;cam.updateProjectionMatrix();
  // frame every slot (feet + head) with a raised camera; back off until all of it fits
  const pts=[];['A','E'].forEach(k=>B3POS[k].forEach(([x,z])=>{pts.push(new THREE.Vector3(x-.35,0,z),new THREE.Vector3(x+.35,0,z),new THREE.Vector3(x,2.05,z));}));
  const dir=new THREE.Vector3(0,.58,1).normalize(),look=new THREE.Vector3(0,.75,0);
  let lo=3,hi=30;for(let i=0;i<26;i++){const d=(lo+hi)/2;cam.position.copy(look).addScaledVector(dir,d);cam.lookAt(look);cam.updateMatrixWorld();
    let ok=true;for(const p of pts){const q=p.clone().project(cam);if(Math.abs(q.x)>.94||q.y>.9||q.y<-.96){ok=false;break;}}if(ok)hi=d;else lo=d;}
  cam.position.copy(look).addScaledVector(dir,hi);cam.lookAt(look);cam.updateMatrixWorld();cam.updateProjectionMatrix();
  // then zoom the projection onto the occupied area so nothing is wasted on empty floor
  let x0=9,x1=-9,y0=9,y1=-9;pts.forEach(p=>{const q=p.clone().project(cam);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);});
  const k=Math.min(1.84/(x1-x0),1.78/(y1-y0));const cx=(x0+x1)/2,cy=(y0+y1)/2;
  const M=new THREE.Matrix4().makeTranslation(-cx*k,-cy*k-.02,0).multiply(new THREE.Matrix4().makeScale(k,k,1));
  cam.projectionMatrix.premultiply(M);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();}
const _pv=new THREE.Vector3();
function b3Screen(x,y,z){_pv.set(x,y,z).project(B3.cam);return [(_pv.x*.5+.5)*B3.w,(-_pv.y*.5+.5)*B3.h];}
function b3Loop(ts){
  if(!B3.on)return;requestAnimationFrame(b3Loop);
  if(!B3.stage.isConnected){b3Stop();return;}
  const dt=Math.min(.05,B3.last?(ts-B3.last)/1000:1/60);B3.last=ts;const t=ts/1000;
  if(B3.stage.clientWidth!==B3.w||B3.stage.clientHeight!==B3.h)b3Resize();
  const sp=(typeof S!=='undefined'&&S.speed)||1;
  for(const uid in B3.U){const m=B3.U[uid];const u=B&&B.units.find(x=>x.uid===uid);
    // animation state
    let ox=0,oz=0,oy=0,tilt=0,fade=1;
    if(m.state){const k=Math.min(1,(ts-m.state.t0)/(m.state.dur/sp));const s=m.state;
      if(s.k==='lunge'){const e=k<.35?k/.35:1-(k-.35)/.65;const d=(m.home.x<0?1:-1)*.75*Math.sin(e*Math.PI/2);ox=d;oy=Math.sin(e*Math.PI)*.08;}
      else if(s.k==='hit'){const e=Math.sin(k*Math.PI);ox=(m.home.x<0?-1:1)*.14*e;tilt=(m.home.x<0?1:-1)*.12*e;}
      else if(s.k==='skill'){oy=Math.sin(k*Math.PI)*.35;}
      else if(s.k==='dead'){tilt=(m.home.x<0?1:-1)*Math.min(1,k*1.6)*1.35;oy=-Math.max(0,k-.6)*.6;fade=1-Math.max(0,k-.55)/.45;}
      if(k>=1&&s.k!=='dead')m.state=null;}
    const deadDone=m.state&&m.state.k==='dead'&&(ts-m.state.t0)>=m.state.dur/sp;
    m.root.visible=!deadDone;if(m.blob)m.blob.visible=!deadDone;
    m.root.position.set(m.home.x+ox,oy,m.home.z+oz);m.root.rotation.z=tilt;
    if(m.blob)m.blob.position.set(m.home.x+ox,.006,m.home.z);
    if(m.flash){const f=Math.max(0,1-(ts-m.flash)/220);b3Tint(m,f);if(f<=0)m.flash=0;}
    if(fade<1)b3Fade(m,fade);
    if(m.root.visible){idleVRM(m,t+m.ph,dt,.8);}
    // DOM tag + hit box
    const el=document.querySelector(`.unit[data-u="${uid}"]`);
    if(el){const top=1.72*m.scl;const [hx,hy]=b3Screen(m.home.x,top+.06,m.home.z),[fx,fy]=b3Screen(m.home.x,0,m.home.z);
      el.style.transform=`translate(${hx.toFixed(1)}px,${hy.toFixed(1)}px)`;const hb=el.querySelector('.hit');if(hb){hb.style.height=Math.max(30,fy-hy)+'px';hb.style.width=Math.max(26,(fy-hy)*.42)+'px';}
      el.style.opacity=deadDone?'.0':'';}
  }
  // rings
  const tg=B&&B.target&&B.target.alive?B3.U[B.target.uid]:null;B3.tgtRing.visible=!!tg;if(tg){B3.tgtRing.position.set(tg.home.x,.012,tg.home.z);B3.tgtRing.scale.setScalar(tg.scl*(1+Math.sin(t*5)*.05));}
  const ac=B&&B.active?B3.U[B.active.uid]:null;B3.actRing.visible=!!ac&&!(ac.state&&ac.state.k==='dead');if(ac){B3.actRing.position.set(ac.home.x,.014,ac.home.z);B3.actRing.scale.setScalar(ac.scl);B3.actRing.rotation.z=t;}
  // transient effects (skill bursts)
  B3.fx=B3.fx.filter(f=>{const k=(ts-f.t0)/(f.dur/sp);if(k>=1){B3.scene.remove(f.o);f.o.geometry.dispose();f.o.material.dispose();return false;}f.step(k);return true;});
  if(!R3.lost)B3.r.render(B3.scene,B3.cam);
}
function b3Tint(m,f){m.root.traverse(o=>{if(o.isMesh)vrmMats(o).forEach(mt=>{const e=mt.uniforms&&mt.uniforms.emissive?mt.uniforms.emissive.value:mt.emissive;if(!e)return;if(!mt._e0)mt._e0=e.clone();e.copy(mt._e0).lerp(new THREE.Color(.9,.12,.12),f);});});}
function b3Fade(m,a){if(m.faded===a)return;m.faded=a;m.root.traverse(o=>{if(o.isMesh)vrmMats(o).forEach(mt=>{if(mt.isOutline){mt.visible=false;return;}mt.transparent=true;if(mt.uniforms&&mt.uniforms.colorAlpha)mt.uniforms.colorAlpha.value=a;else mt.opacity=a;mt.needsUpdate=mt.needsUpdate||!mt._b3t;mt._b3t=1;});});}
function b3Anim(u,k){if(!B3.on)return;const m=B3.U[u.uid];if(!m)return;const dur={lunge:420,hit:300,skill:620,dead:1100}[k]||300;
  if(m.state&&m.state.k==='dead')return;m.state={k,t0:performance.now(),dur};if(k==='hit')m.flash=performance.now();
  if(k==='skill'){const E=ELEM[u.el]||ELEM.MN;const o=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,8,48),new THREE.MeshBasicMaterial({color:E.c,transparent:true,depthWrite:false}));o.rotation.x=Math.PI/2;o.position.set(m.home.x,.05,m.home.z);B3.scene.add(o);
    B3.fx.push({o,t0:performance.now(),dur:700,step:k2=>{o.scale.setScalar(m.scl*(1+k2*2.2));o.material.opacity=1-k2;o.position.y=.05+k2*.9;}});}}
function b3Stop(){if(!B3.on)return;B3.on=false;for(const uid in B3.U)disposeVRM(B3.U[uid]);B3.U={};
  // the renderer is shared, so free the stage (ground, props, shadows, rings) by hand
  const seen=new Set();B3.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();(Array.isArray(o.material)?o.material:o.material?[o.material]:[]).forEach(mt=>{if(mt.map&&!seen.has(mt.map)){seen.add(mt.map);mt.map.dispose();}mt.dispose();});});
  B3.scene.clear();B3.scene=null;if(B3.r.domElement.parentNode)B3.r.domElement.remove();trimTex();}
window.addEventListener('resize',()=>{if(B3.on)b3Resize();});
