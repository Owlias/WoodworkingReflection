// ===================== ANIME RIG v2 (cel-shaded, full body, Live2D-style idle) =====================
let _uid = 0;
function srand(seed){let h=2166136261;for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return function(){h^=h<<13;h^=h>>>17;h^=h<<5;return ((h>>>0)%10000)/10000;};}
function shade(hex,amt){let c=String(hex).replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');let n=parseInt(c,16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(amt<0?v*(1+amt):v+(255-v)*amt)));return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('');}
function mix(a,b,t){if(!(t>=0))t=0;if(t>1)t=1;const p=x=>{x=String(x).replace('#','');if(x.length===3)x=x.split('').map(q=>q+q).join('');return [0,2,4].map(i=>parseInt(x.substr(i,2),16)||0);};const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
const F=n=>n.toFixed(1);

// tapered tube along polyline
function tube(pts,ws){
  const L=[],R=[];
  for(let i=0;i<pts.length;i++){
    const p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
    let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const w=ws[i]/2;L.push([p[0]-dy*w,p[1]+dx*w]);R.push([p[0]+dy*w,p[1]-dx*w]);
  }
  const pt=q=>F(q[0])+','+F(q[1]);
  let d='M'+pt(L[0]);
  for(let i=1;i<L.length;i++){const m=[(L[i-1][0]+L[i][0])/2,(L[i-1][1]+L[i][1])/2];d+=' Q'+pt(L[i-1])+' '+pt(m);} d+=' L'+pt(L[L.length-1]);
  const e=pts[pts.length-1],wl=ws[ws.length-1]/2;
  d+=' L'+pt(R[R.length-1]);
  for(let i=R.length-2;i>=0;i--){const m=[(R[i+1][0]+R[i][0])/2,(R[i+1][1]+R[i][1])/2];d+=' Q'+pt(R[i+1])+' '+pt(m);} d+=' L'+pt(R[0])+'Z';
  return d;
}

const BODY={f:{sw:76,ww:46,hw:64,nw:13},m:{sw:92,ww:62,hw:64,nw:17},kid:{sw:66,ww:44,hw:56,nw:12},old:{sw:90,ww:66,hw:66,nw:17}};
const HS='translate(200,282) scale(.9) translate(-200,-282)';

function palette(L){
  const P={};
  P.skin=L.skin||'#fde3d3';P.skinS=mix(shade(P.skin,-.13),'#e57a8a',.18);P.skinL=shade(P.skin,-.42);
  P.hair=L.hair||'#5a3a22';P.hairS=shade(P.hair,-.28);P.hairD=shade(P.hair,-.55);P.hairH=shade(P.hair,.45);
  P.out=L.out||'#334';P.outS=shade(P.out,-.3);P.outL=shade(P.out,-.55);P.outH=shade(P.out,.25);
  P.out2=L.out2||'#d4a017';P.out2S=shade(P.out2,-.3);
  P.out3=L.out3||'#f8f6f2';P.out3S=mix(shade(P.out3,-.14),'#8a90c8',.25);
  P.eye=L.eye||'#3b82f6';P.lash=mix(shade(P.hair,-.7),'#1a0f18',.6);
  P.legs=L.legs||null;P.shoe=L.shoe||shade(P.out,-.4);P.pants=L.pants||P.out;
  return P;
}

// ---------------- FACE ----------------
function eyeSVG(cx,cy,P,mood,mirror,id){
  const T=mirror?`transform="translate(${2*cx},0) scale(-1,1)"`:'';
  const white=`M${cx-20},${cy-2} C${cx-14},${cy-19} ${cx+8},${cy-22} ${cx+17},${cy-9} C${cx+19},${cy+2} ${cx+16},${cy+14} ${cx+10},${cy+19} C${cx+2},${cy+23} ${cx-12},${cy+20} ${cx-17},${cy+10} Z`;
  const cid=id+(mirror?'er':'el');
  let o=`<clipPath id="${cid}"><path d="${white}" ${T}/></clipPath>`;
  o+=`<g ${T}><path d="${white}" fill="#fff"/></g>`;
  o+=`<g clip-path="url(#${cid})">`;
  const ix=cx+(mirror?-1:1);
  o+=`<ellipse cx="${ix}" cy="${cy+2}" rx="13.5" ry="18.5" fill="url(#${id}iris)"/>`;
  o+=`<ellipse cx="${ix}" cy="${cy+2}" rx="13.5" ry="18.5" fill="none" stroke="${shade(P.eye,-.6)}" stroke-width="1.6"/>`;
  o+=`<ellipse cx="${ix}" cy="${cy+9}" rx="9" ry="8" fill="${shade(P.eye,.55)}" opacity=".55"/>`;
  o+=`<ellipse cx="${ix}" cy="${cy+1}" rx="6" ry="9.5" fill="${shade(P.eye,-.72)}"/>`;
  o+=`<path d="M${cx-24},${cy-26} L${cx+24},${cy-26} L${cx+24},${cy-6} Q${cx},${cy-14} ${cx-24},${cy-4}Z" fill="${shade(P.eye,-.6)}" opacity=".38"/>`;
  o+=`</g>`;
  // lashes (mirrored)
  o+=`<g ${T}><path d="M${cx-23},${cy+1} C${cx-16},${cy-21} ${cx+8},${cy-26} ${cx+19},${cy-12} L${cx+21},${cy-8} C${cx+8},${cy-19} ${cx-12},${cy-18} ${cx-19},${cy+3} Z" fill="${P.lash}"/>
  <path d="M${cx-18},${cy-7} L${cx-30},${cy-6} L${cx-22},${cy-1}Z M${cx-14},${cy-14} L${cx-24},${cy-16} L${cx-17},${cy-9}Z" fill="${P.lash}"/>
  <path d="M${cx-15},${cy+14} Q${cx-3},${cy+23} ${cx+9},${cy+20}" stroke="${P.lash}" stroke-width="1.5" fill="none" opacity=".75"/>
  <path d="M${cx-13},${cy-23} Q${cx+2},${cy-30} ${cx+15},${cy-20}" stroke="${P.lash}" stroke-width="1.3" fill="none" opacity=".45"/>`;
  // brow
  const by=cy-38;
  if(mood==='angry')o+=`<path d="M${cx-17},${by-2} Q${cx},${by+4} ${cx+16},${by+11} L${cx+15},${by+14} Q${cx},${by+8} ${cx-17},${by+2}Z" fill="${P.hairD}"/>`;
  else if(mood==='sad')o+=`<path d="M${cx-17},${by+9} Q${cx},${by+2} ${cx+15},${by-3} L${cx+15},${by} Q${cx},${by+6} ${cx-17},${by+12}Z" fill="${P.hairD}"/>`;
  else o+=`<path d="M${cx-18},${by+4} Q${cx-2},${by-5} ${cx+15},${by+2} L${cx+14},${by+5} Q${cx-2},${by-1} ${cx-18},${by+7}Z" fill="${P.hairD}"/>`;
  o+=`</g>`;
  // highlights (not mirrored: light from top-left)
  o+=`<ellipse cx="${ix-5}" cy="${cy-6}" rx="5" ry="6.5" fill="#fff"/><circle cx="${ix+6}" cy="${cy+10}" r="2.6" fill="#fff" opacity=".9"/><circle cx="${ix+7}" cy="${cy-5}" r="1.5" fill="#fff"/>`;
  return o;
}
function mouthSVG(t,P){
  const x=200,y=252,L=P.skinL;
  switch(t){
    case 'smile':return `<path d="M${x-9},${y-2} Q${x},${y+6} ${x+9},${y-2}" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case 'grin':return `<path d="M${x-11},${y-4} Q${x},${y+14} ${x+11},${y-4} Q${x},${y-1} ${x-11},${y-4}Z" fill="#9b2c3c" stroke="${L}" stroke-width="1.2"/><path d="M${x-6},${y+5} Q${x},${y+10} ${x+6},${y+5} Q${x},${y+2} ${x-6},${y+5}Z" fill="#ff8b9b"/><path d="M${x-9},${y-3} L${x+9},${y-3} L${x+7},${y} L${x-7},${y}Z" fill="#fff"/>`;
    case 'smug':return `<path d="M${x-9},${y} Q${x+1},${y+5} ${x+10},${y-5}" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case 'frown':return `<path d="M${x-8},${y+3} Q${x},${y-4} ${x+8},${y+3}" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case 'fang':return `<path d="M${x-10},${y-3} Q${x},${y+8} ${x+10},${y-3}Z" fill="#9b2c3c" stroke="${L}" stroke-width="1.2"/><path d="M${x-7},${y-3} l2,6 l2,-6Z M${x+3},${y-3} l2,6 l2,-6Z" fill="#fff"/>`;
    case 'o':return `<ellipse cx="${x}" cy="${y+1}" rx="5" ry="6" fill="#9b2c3c" stroke="${L}" stroke-width="1.2"/>`;
    default:return `<path d="M${x-7},${y} L${x+7},${y}" stroke="${L}" stroke-width="2" stroke-linecap="round"/>`;
  }
}

// ---------------- HAIR ----------------
function backHairSVG(L,P,R,id){
  const hs=L.hs,g=`url(#${id}hairB)`,st=`stroke="${P.hairD}" stroke-width="1.6"`;
  let o='';
  const jag=(x1,x2,y,n,amp)=>{let s='';for(let i=0;i<=n;i++){const x=x2-(x2-x1)*i/n;s+=` L${F(x)},${F(y+(i%2?-amp:amp*.4)+R()*8)}`;}return s;};
  if(hs==='long'||hs==='hime'){const bot=hs==='hime'?540:600;
    o+=`<path d="M132,170 C112,300 118,440 102,${bot-30}${hs==='hime'?` L102,${bot} L298,${bot}`:jag(102,298,bot,10,18)} L298,${bot-30} C282,440 288,300 268,170Z" fill="${g}" ${st}/>`;
    for(let i=0;i<6;i++){const x=120+i*32;o+=`<path d="M${x+10},220 Q${x},${360} ${x+6},${bot-40}" stroke="${P.hairD}" stroke-width="1.2" fill="none" opacity=".5"/>`;}
  }
  if(hs==='twin'){
    [[1],[-1]].forEach(([s])=>{const X=v=>200+s*(v-200);
      o+=`<g class="sway${s>0?'R':'L'}"><path d="M${X(258)},150 C${X(330)},170 ${X(350)},330 ${X(326)},520 C${X(316)},600 ${X(300)},640 ${X(318)},700 C${X(270)},640 ${X(268)},590 ${X(274)},500 C${X(282)},380 ${X(262)},250 ${X(236)},178Z" fill="${g}" ${st}/>
      <path d="M${X(290)},230 Q${X(318)},400 ${X(300)},600" stroke="${P.hairD}" stroke-width="1.3" fill="none" opacity=".5"/><path d="M${X(276)},200 Q${X(300)},330 ${X(292)},450" stroke="${P.hairH}" stroke-width="3" fill="none" opacity=".35"/></g>`;});
  }
  if(hs==='pony')o+=`<g class="swayR"><path d="M240,120 C330,110 340,260 316,420 C306,480 312,520 330,560 C280,520 270,470 278,400 C292,280 270,190 230,150Z" fill="${g}" ${st}/><path d="M292,170 Q318,300 300,450" stroke="${P.hairD}" stroke-width="1.3" fill="none" opacity=".5"/></g>`;
  if(hs==='bob')o+=`<path d="M128,170 C118,250 122,300 112,318 C140,330 170,318 182,300 L218,300 C230,318 260,330 288,318 C278,300 282,250 272,170Z" fill="${g}" ${st}/>`;
  if(hs==='bun')o+=`<circle cx="200" cy="92" r="30" fill="${g}" ${st}/><path d="M178,84 Q200,70 222,84" stroke="${P.hairH}" stroke-width="3" fill="none" opacity=".5"/>`;
  if(hs==='buns2')o+=`<circle cx="148" cy="104" r="24" fill="${g}" ${st}/><circle cx="252" cy="104" r="24" fill="${g}" ${st}/>`;
  if(hs==='spiky'){let d='M140,230';for(let i=0;i<=12;i++){const a=Math.PI*(.92+i/12*1.16);const r=(i%2?78:112)+R()*14;d+=` L${F(200+Math.cos(a)*r*1.05)},${F(178+Math.sin(a)*r)}`;}o+=`<path d="${d} L260,230Z" fill="${g}" ${st}/>`;}
  // nape / skull mass
  o+=`<path d="M128,200 C120,120 160,88 200,88 C240,88 280,120 272,200 C272,232 262,252 246,262 Q200,276 154,262 C138,252 128,232 128,200Z" fill="${g}" ${st}/>`;
  return o;
}
function bangsSVG(L,P,R,id){
  const g=`url(#${id}hair)`;let o='';const b=L.bang||'full';
  if(b==='buzz')return `<path d="M136,176 C134,116 266,116 264,176 C250,140 150,140 136,176Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.4"/>`;
  if(b==='slick')return `<path d="M132,196 C120,100 280,100 268,196 C262,150 240,130 206,150 C190,128 150,140 132,196Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.4"/><path d="M160,128 Q200,108 240,128" stroke="${P.hairH}" stroke-width="5" fill="none" opacity=".5"/>`;
  // cap
  o+=`<path d="M130,206 C118,118 162,92 200,92 C238,92 282,118 270,206 C260,170 240,150 200,146 C160,150 140,170 130,206Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.4"/>`;
  // strands
  const n=b==='spiky'?9:11;const strands=[];
  for(let i=0;i<n;i++){
    const t=i/(n-1);const rx=142+t*116;const ry=128+Math.pow(Math.abs(t-.5)*2,2)*22;
    let tip=b==='spiky'?182+R()*14:(b==='hime'?190:178+R()*18);
    if(b==='side')tip=168+t*30+R()*8;
    let drift;
    if(b==='parted')drift=(t<.5?-1:1)*(10+R()*10);else if(b==='side')drift=-14-R()*8;else if(b==='swept')drift=16+R()*6;else if(b==='messy')drift=(R()-.5)*22;else drift=(R()-.5)*10;
    if(b==='hime')drift=0;
    const w=b==='hime'?22:(18+R()*12);
    strands.push({rx,ry,tip,drift,w,t});
  }
  // shadow pass then color pass
  const sp=s=>{const tx=s.rx+s.drift,c1=s.rx-s.w/2+s.drift*.25,c2=s.rx+s.w/2+s.drift*.55,my=(s.ry+s.tip)/2;return `M${F(s.rx-s.w/2)},${F(s.ry)} Q${F(c1)},${F(my)} ${F(tx)},${F(s.tip)} Q${F(c2)},${F(my)} ${F(s.rx+s.w/2)},${F(s.ry)}Z`;};
  strands.forEach(s=>{o+=`<path d="${sp({...s,tip:s.tip+5,drift:s.drift*1.1})}" fill="${P.hairS}"/>`;});
  strands.sort((a,c)=>Math.abs(c.t-.5)-Math.abs(a.t-.5)).forEach(s=>{o+=`<path d="${sp(s)}" fill="${g}" stroke="${P.hairD}" stroke-width="1.1" stroke-linejoin="round"/><path d="M${F(s.rx+s.w*.12)},${F(s.ry+6)} Q${F(s.rx+s.drift*.5+3)},${F((s.ry+s.tip)/2)} ${F(s.rx+s.drift*.85)},${F(s.tip-8)}" stroke="${P.hairD}" stroke-width="1" opacity=".45" fill="none"/><path d="M${F(s.rx-s.w*.18)},${F(s.ry+4)} Q${F(s.rx-s.w*.2+s.drift*.2)},${F(s.ry+18)} ${F(s.rx-s.w*.12+s.drift*.35)},${F(s.ry+28)}" stroke="${P.hairH}" stroke-width="2.2" opacity=".55" fill="none" stroke-linecap="round"/>`;});
  if(b==='spiky')o+=`<path d="M146,128 L128,70 L170,112 L178,58 L204,106 L226,56 L232,110 L270,72 L256,130Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.4"/>`;
  // side locks
  const lock=(s)=>{const X=v=>200+s*(v-200);const end=L.hs==='short'||L.hs==='spiky'?262:(L.hs==='bob'?300:330);return `<path d="M${X(132)},170 C${X(124)},220 ${X(130)},${end-40} ${X(138)},${end} C${X(144)},${end-30} ${X(150)},240 ${X(156)},176Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.2"/><path d="M${X(138)},190 Q${X(136)},240 ${X(140)},${end-20}" stroke="${P.hairH}" stroke-width="2" fill="none" opacity=".45"/>`;};
  o+=lock(1)+lock(-1);
  // angel ring
  o+=`<path d="M150,140 Q200,112 250,140" stroke="${P.hairH}" stroke-width="7" fill="none" stroke-dasharray="15 6" opacity=".7" stroke-linecap="round"/>`;
  if(L.ahoge)o+=`<path d="M200,94 C196,70 214,58 228,66 C214,64 206,74 206,94Z" fill="${g}" stroke="${P.hairD}" stroke-width="1.2"/>`;
  return o;
}
function animalEars(type,P,L){
  const c=L.earC||P.hair,ci='#ffb3c6';
  if(type==='bunny')return [1,-1].map(s=>{const X=v=>200+s*(v-200);return `<path d="M${X(226)},112 C${X(236)},40 ${X(262)},6 ${X(276)},20 C${X(286)},40 ${X(262)},90 ${X(246)},122Z" fill="${c}" stroke="${shade(c,-.5)}" stroke-width="1.5"/><path d="M${X(238)},104 C${X(246)},56 ${X(262)},30 ${X(270)},34 C${X(274)},50 ${X(258)},86 ${X(246)},110Z" fill="${ci}"/>`;}).join('');
  if(type==='cat')return [1,-1].map(s=>{const X=v=>200+s*(v-200);return `<path d="M${X(226)},108 L${X(262)},48 L${X(272)},128Z" fill="${c}" stroke="${shade(c,-.5)}" stroke-width="1.5"/><path d="M${X(236)},106 L${X(260)},66 L${X(264)},116Z" fill="${ci}"/>`;}).join('');
  if(type==='pika')return [1,-1].map(s=>{const X=v=>200+s*(v-200);return `<circle cx="${X(252)}" cy="92" r="24" fill="${c}" stroke="${shade(c,-.5)}" stroke-width="1.5"/><circle cx="${X(252)}" cy="94" r="13" fill="${ci}"/>`;}).join('');
  return '';
}

// ---------------- BODY ----------------
function torsoPath(B){const {sw,ww,hw,nw}=B;const side=s=>{const X=v=>200+s*(v-200);return [X(200-nw),X(200-sw),X(200-sw-4),X(200-sw+8),X(200-ww),X(200-hw)];};
  const l=side(1),r=side(-1);
  return `M${l[0]},282 C${l[0]-20},296 ${l[1]+10},298 ${l[1]},314 C${l[2]},332 ${l[3]-2},346 ${l[3]},358 C${l[4]-8},392 ${l[4]},420 ${l[4]},434 C${l[4]-6},456 ${l[5]},470 ${l[5]},488 L${r[5]},488 C${r[5]},470 ${r[4]+6},456 ${r[4]},434 C${r[4]},420 ${r[4]+8},392 ${r[3]},358 C${r[3]+2},346 ${r[2]},332 ${r[1]},314 C${r[1]-10},298 ${r[0]+20},296 ${r[0]},282 Z`;}
function armPts(type,s,B){
  const X=v=>200+s*(v-200);const sx=200-B.sw+9;
  switch(type){
    case 'hip':return [[X(sx),318],[X(sx-36),402],[X(200-B.hw+2),458]];
    case 'hold':return [[X(sx),318],[X(sx-10),422],[X(200-30),396]];
    case 'salute':return [[X(sx),318],[X(sx-26),262],[X(172),190]];
    case 'wave':return [[X(sx),318],[X(sx-42),248],[X(sx-30),168]];
    case 'cross':return [[X(sx),318],[X(sx-10),408],[X(228),386]];
    case 'chest':return [[X(sx),316],[X(sx-4),408],[X(186),360]];
    default:return [[X(sx),318],[X(sx-10),424],[X(sx-6),530]];
  }
}
function armSVG(type,s,P,B,L){
  const pts=armPts(type,s,B);const w=L.body==='m'||L.body==='old'?[40,32,25]:[33,27,21];
  const sleeve=L.top==='robe'&&false;const bare=L.sleeve==='bare';
  let o=`<path d="${tube(pts,w)}" fill="${bare?P.skin:'url(#'+L._id+'cl)'}" stroke="${bare?P.skinL:P.outL}" stroke-width="1.6"/>`;
  // shading on outer half
  o+=`<path d="${tube(pts.map(p=>[p[0]+s*-3,p[1]+2]),w.map(x=>x*.45))}" fill="${bare?P.skinS:P.outS}" opacity=".55"/>`;
  const h=pts[2],e=pts[1];const ang=Math.atan2(h[1]-e[1],h[0]-e[0])*180/Math.PI;
  if(!bare)o+=`<g transform="translate(${F(h[0])},${F(h[1])}) rotate(${F(ang-90)})"><rect x="-12" y="-14" width="24" height="9" rx="3" fill="${P.out2}" stroke="${P.outL}" stroke-width="1"/></g>`;
  o+=`<g transform="translate(${F(h[0])},${F(h[1])}) rotate(${F(ang-90)})"><g transform="scale(1.3)"><path d="M-9,-6 C-12,6 -8,16 0,17 C8,16 12,6 9,-6Z" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.3"/><path d="M-4,6 L-4,13 M0,7 L0,15 M4,6 L4,13" stroke="${P.skinL}" stroke-width=".8" opacity=".6"/></g></g>`;
  return {svg:o,hand:h};
}
function topSVG(L,P,B,id){
  const T=torsoPath(B);let o=`<clipPath id="${id}tc"><path d="${T}"/></clipPath>`;
  o+=`<path d="${T}" fill="url(#${id}cl)" stroke="${P.outL}" stroke-width="1.8"/>`;
  o+=`<g clip-path="url(#${id}tc)">`;
  const t=L.top||'uniform';
  // cel shadow (right side + under collar)
  o+=`<path d="M${200+B.ww-14},300 C${200+B.sw},340 ${200+B.ww+4},420 ${200+B.hw-6},500 L${260+B.sw},500 L${260+B.sw},290Z" fill="${P.outS}" opacity=".6"/>`;
  if(t==='uniform'||t==='suit'||t==='idol'){
    o+=`<path d="M${200-B.nw-2},282 L200,${t==='suit'?396:372} L${200+B.nw+2},282Z" fill="${P.out3}"/>`;
    if(t==='idol')o+=[0,1,2,3].map(i=>`<path d="M${186},${300+i*18} q14,8 28,0" stroke="${P.out3S}" stroke-width="2" fill="none"/>`).join('');
    o+=`<path d="M${200-B.nw-4},282 L${200-12},350 L${200-30},420 M${200+B.nw+4},282 L${200+12},350 L${200+30},420" stroke="${P.outL}" stroke-width="2" fill="none"/>`;
    o+=`<path d="M${200-B.nw-4},284 L${200-B.nw-22},330 L${200-14},346Z M${200+B.nw+4},284 L${200+B.nw+22},330 L${200+14},346Z" fill="${P.outH}" opacity=".6"/>`;
    if(t==='suit')o+=`<path d="M196,292 L204,292 L208,380 L200,392 L192,380Z" fill="${P.out2}" stroke="${P.out2S}"/>`;
    else o+=`<path d="M200,296 L180,284 L178,304Z M200,296 L220,284 L222,304Z" fill="${P.out2}" stroke="${P.out2S}" stroke-width="1"/><circle cx="200" cy="296" r="4" fill="${P.out2S}"/>`;
    [0,1,2].forEach(i=>o+=`<circle cx="200" cy="${392+i*14}" r="2.6" fill="#f5c542" stroke="#8a6a10" stroke-width=".8"/>`);
    o+=`<rect x="${200-B.ww-10}" y="424" width="${2*B.ww+20}" height="13" fill="${P.out2}" opacity=".95"/>`;
  }
  if(t==='military'||t==='coat'){
    o+=`<path d="M${200-B.nw-3},280 L${200-B.nw-3},300 L${200+B.nw+3},300 L${200+B.nw+3},280Z" fill="${P.outS}" stroke="${P.outL}"/>`;
    o+=`<path d="M200,300 L200,488" stroke="${P.outL}" stroke-width="2"/>`;
    [0,1,2,3].forEach(i=>o+=`<circle cx="${188}" cy="${322+i*28}" r="3.4" fill="#e8c04a" stroke="#7a5a10"/><circle cx="${212}" cy="${322+i*28}" r="3.4" fill="#e8c04a" stroke="#7a5a10"/>`);
    o+=`<rect x="${200-B.ww-10}" y="428" width="${2*B.ww+20}" height="14" fill="${shade(P.out2,-.2)}"/><rect x="192" y="426" width="16" height="18" rx="2" fill="#e8c04a" stroke="#7a5a10"/>`;
    o+=`<path d="M${200-B.sw+12},350 L${200-26},356 M${200+B.sw-12},350 L${200+26},356" stroke="${P.outL}" stroke-width="1.5" opacity=".7"/>`;
  }
  if(t==='dress'){o+=`<path d="M${200-B.nw-12},282 Q200,318 ${200+B.nw+12},282" fill="${P.skin}"/><path d="M${200-B.nw-14},284 Q200,322 ${200+B.nw+14},284" stroke="${P.out2}" stroke-width="5" fill="none"/>`;o+=`<path d="M180,330 Q200,350 220,330 M176,380 Q200,396 224,380" stroke="${P.outS}" stroke-width="2" fill="none"/>`;}
  if(t==='hoodie'){o+=`<path d="M${200-B.nw-24},282 Q200,330 ${200+B.nw+24},282" fill="${P.outS}"/><path d="M190,300 L188,350 M210,300 L212,350" stroke="${P.out3}" stroke-width="2.5"/><path d="M${200-40},430 Q200,412 ${200+40},430 L${200+44},474 L${200-44},474Z" fill="${P.outS}" opacity=".8"/>`;}
  if(t==='robe'){o+=`<path d="M${200-B.sw},300 L${200+B.ww},500 L${200+B.ww+40},500 L${200-B.sw+40},296Z" fill="${P.out2}" opacity=".95"/><path d="M${200-B.nw-6},282 Q200,330 ${200+B.nw+6},282" fill="${P.skin}" stroke="${P.outL}"/>`;}
  if(t==='chef'){o+=`<path d="M${200-B.nw-6},282 L${200+B.nw+6},282 L${200+B.nw+10},300 L${200-B.nw-10},300Z" fill="${P.out2}"/>`;[0,1,2].forEach(i=>o+=`<circle cx="186" cy="${330+i*30}" r="3.5" fill="#ddd" stroke="#888"/><circle cx="214" cy="${330+i*30}" r="3.5" fill="#ddd" stroke="#888"/>`);}
  if(t==='armor'){o+=`<path d="M${200-B.ww},330 L200,350 L${200+B.ww},330 M${200-B.ww+4},392 L200,410 L${200+B.ww-4},392 M200,350 L200,488" stroke="${P.out2}" stroke-width="2.5" fill="none" opacity=".9"/><circle cx="200" cy="330" r="10" fill="${P.out2}" opacity=".85"/><circle cx="200" cy="330" r="18" fill="${P.out2}" opacity=".2"/>`;}
  if(t==='sweater'){for(let i=0;i<8;i++)o+=`<path d="M${150+i*14},300 L${150+i*14},488" stroke="${P.outS}" stroke-width="2" opacity=".55"/>`;o+=`<path d="M${200-B.nw-6},280 Q200,300 ${200+B.nw+6},280 L${200+B.nw+6},292 Q200,312 ${200-B.nw-6},292Z" fill="${P.out2}"/>`;}
  if(t==='tracksuit'){o+=`<path d="M200,282 L200,488" stroke="#ddd" stroke-width="3"/><path d="M${200-B.sw+4},320 L${200-B.ww+2},488 M${200+B.sw-4},320 L${200+B.ww-2},488" stroke="${P.out2}" stroke-width="6"/>`;}
  o+=`</g>`;
  // epaulettes
  if((L.acc||[]).includes('epaulettes')||t==='military')[1,-1].forEach(s=>{const X=v=>200+s*(v-200);o+=`<path d="M${X(200-B.sw-8)},304 Q${X(200-B.sw+12)},290 ${X(200-B.sw+30)},300 L${X(200-B.sw+28)},314 L${X(200-B.sw-6)},318Z" fill="#e8c04a" stroke="#7a5a10" stroke-width="1.2"/>`+[0,1,2,3,4].map(i=>`<path d="M${X(200-B.sw-6+i*7)},316 l0,${12+(i%2)*4}" stroke="#e8c04a" stroke-width="2.4"/>`).join('');});
  return o;
}
function bottomSVG(L,P,B,id){
  const b=L.bottom||'skirt';let o='';const hw=B.hw;
  const legs=(top)=>{
    let s='';[[-1],[1]].forEach(([k])=>{const cx=200+k*(L.body==='m'||L.body==='old'?28:25);
      const leg=`M${cx-24},${top} C${cx-26},604 ${cx-16},652 ${cx-14},700 L${cx-10},742 L${cx+10},742 L${cx+14},700 C${cx+19},652 ${cx+27},604 ${cx+24},${top}Z`;
      s+=`<path d="${leg}" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.4"/><path d="M${cx+k*6},${top+10} C${cx+k*12},620 ${cx+k*6},670 ${cx+k*4},736" stroke="${P.skinS}" stroke-width="7" opacity=".55" fill="none"/><path d="M${cx-6},660 q6,5 12,0" stroke="${P.skinL}" stroke-width="1" opacity=".4" fill="none"/>`;
      if(P.legs){s+=`<clipPath id="${id}lg${k}"><path d="${leg}"/></clipPath><g clip-path="url(#${id}lg${k})"><rect x="${cx-30}" y="${L.legH||615}" width="60" height="140" fill="${P.legs}"/><rect x="${cx-30}" y="${L.legH||615}" width="60" height="7" fill="${shade(P.legs,.3)}"/><rect x="${cx+k*4}" y="${L.legH||615}" width="14" height="140" fill="#000" opacity=".18"/></g>`;}
      s+=`<path d="M${cx-12},736 C${cx-16},748 ${cx-18},762 ${cx-10},766 L${cx+18},766 C${cx+22},760 ${cx+16},748 ${cx+11},736Z" fill="${P.shoe}" stroke="${shade(P.shoe,-.5)}" stroke-width="1.4"/><path d="M${cx-8},748 Q${cx},744 ${cx+10},750" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>`;
    });return s;};
  if(b==='pants'){
    [[-1],[1]].forEach(([k])=>{const cx=200+k*29;const p=`M${200+k*2},470 L${200+k*(hw+4)},480 C${cx+k*30},600 ${cx+k*20},680 ${cx+k*18},744 L${cx-k*17},744 C${cx-k*14},680 ${200+k*4},560 ${200+k*2},470Z`;
      o+=`<path d="${p}" fill="${P.pants}" stroke="${shade(P.pants,-.55)}" stroke-width="1.6"/><path d="M${cx+k*6},520 Q${cx+k*8},640 ${cx+k*4},740" stroke="${shade(P.pants,-.3)}" stroke-width="5" opacity=".5" fill="none"/>`;
      o+=`<path d="M${cx-16},738 C${cx-20},750 ${cx-22},764 ${cx-12},768 L${cx+20},768 C${cx+24},760 ${cx+18},748 ${cx+14},738Z" fill="${P.shoe}" stroke="${shade(P.shoe,-.5)}" stroke-width="1.4"/>`;});
    return o;
  }
  if(b==='longskirt'||L.top==='robe'){
    o+=`<path d="M${200-B.ww-6},430 L${200+B.ww+6},430 C${200+hw+30},540 ${200+hw+40},680 ${200+hw+44},748 Q200,760 ${200-hw-44},748 C${200-hw-40},680 ${200-hw-30},540 ${200-B.ww-6},430Z" fill="${L.top==='robe'?P.out:P.out}" stroke="${P.outL}" stroke-width="1.8"/>`;
    for(let i=1;i<5;i++)o+=`<path d="M${200-B.ww+i*B.ww/2.5},440 Q${200-hw-30+i*(hw+30)/2.5},600 ${200-hw-40+i*(hw+40)/2.5},748" stroke="${P.outS}" stroke-width="2" fill="none" opacity=".7"/>`;
    o+=`<path d="M${200-hw-44},748 Q200,760 ${200+hw+44},748" stroke="${P.out2}" stroke-width="6" fill="none"/>`;
    o+=`<path d="M184,750 l-6,14 l20,0Z M216,750 l-6,14 l20,0Z" fill="${P.shoe}"/>`;
    return o;
  }
  // skirt / shorts / coat
  o+=legs(b==='shorts'?540:560);
  if(b==='shorts'){[[-1],[1]].forEach(([k])=>o+=`<path d="M200,470 L${200+k*(hw+4)},480 L${200+k*(hw+8)},560 L${200+k*4},560Z" fill="${P.pants}" stroke="${shade(P.pants,-.5)}" stroke-width="1.6"/>`);return o;}
  const hem=L.top==='coat'?650:590;const fl=L.top==='coat'?24:40;
  const sk=`M${200-B.ww-6},428 L${200+B.ww+6},428 L${200+hw+fl},${hem} Q200,${hem+12} ${200-hw-fl},${hem}Z`;
  if(L.top!=='coat')o+=`<path d="M${200-hw-fl+6},${hem-6} Q200,${hem+22} ${200+hw+fl-6},${hem-6} L${200+hw+fl-10},${hem+10} Q200,${hem+30} ${200-hw-fl+10},${hem+10}Z" fill="#fff" stroke="#ccc"/>`;
  o+=`<path d="${sk}" fill="${L.top==='coat'||!L.skirtC?'url(#'+id+'cl)':L.skirtC}" stroke="${P.outL}" stroke-width="1.8"/>`;
  const n=L.top==='coat'?2:6;for(let i=1;i<n;i++){const t=i/n;o+=`<path d="M${200-B.ww-6+t*(2*B.ww+12)},430 L${200-hw-fl+t*(2*hw+2*fl)},${hem+4}" stroke="${P.outS}" stroke-width="2.2" opacity=".75"/>`;}
  o+=`<path d="M${200+B.ww},432 L${200+hw+fl},${hem} Q${200+hw},${hem+6} ${200+30},${hem+8}Z" fill="${P.outS}" opacity=".45"/>`;
  o+=`<path d="M${200-hw-fl},${hem} Q200,${hem+12} ${200+hw+fl},${hem}" stroke="${P.out2}" stroke-width="6" fill="none"/>`;
  return o;
}

// ---------------- ACCESSORIES & PROPS ----------------
function headAcc(a,P,L){
  switch(a){
    case 'crown':return `<path d="M156,104 L162,64 L180,90 L200,52 L220,90 L238,64 L244,104 Q200,96 156,104Z" fill="#ffd84d" stroke="#9a6b00" stroke-width="2"/><circle cx="200" cy="82" r="6" fill="#e0245e" stroke="#7a0f2f"/><circle cx="174" cy="96" r="3.5" fill="#3b82f6"/><circle cx="226" cy="96" r="3.5" fill="#22c55e"/>`;
    case 'tiara':return `<path d="M164,124 Q200,98 236,124 L230,128 Q200,108 170,128Z" fill="#e5e7eb" stroke="#8a8fa0"/><path d="M200,104 l7,12 l-7,10 l-7,-10Z" fill="#3b82f6" stroke="#fff"/>`;
    case 'laurel':{let s='';for(let i=0;i<11;i++){const t=i/10;const a1=Math.PI*(1.02+t*.96);const x=200+Math.cos(a1)*72,y=168+Math.sin(a1)*62;s+=`<ellipse cx="${F(x)}" cy="${F(y)}" rx="12" ry="5" fill="#7cb342" stroke="#33691e" transform="rotate(${F(a1*180/Math.PI+90+(t<.5?20:-20))} ${F(x)} ${F(y)})"/>`;}return s;}
    case 'ushanka':return `<path d="M124,150 C124,72 276,72 276,150Z" fill="#6b4f3a" stroke="#3b2a1e" stroke-width="2"/><rect x="118" y="136" width="164" height="26" rx="13" fill="#b09070" stroke="#6b4f3a"/><path d="M120,150 L110,232 L142,226 L144,160Z M280,150 L290,232 L258,226 L256,160Z" fill="#b09070" stroke="#6b4f3a"/><polygon points="200,94 205,106 218,106 207,113 211,126 200,118 189,126 193,113 182,106 195,106" fill="#d32f2f"/>`;
    case 'horns':return `<path d="M128,150 C128,70 272,70 272,150Z" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/><rect x="124" y="140" width="152" height="14" fill="#6b7280"/><path d="M134,124 C96,116 80,74 94,40 C104,74 118,92 144,104Z M266,124 C304,116 320,74 306,40 C296,74 282,92 256,104Z" fill="#fef3c7" stroke="#a8a29e" stroke-width="2"/>`;
    case 'tricorn':return `<path d="M110,124 L200,62 L290,124 Q200,100 110,124Z" fill="#1b1f2e" stroke="#000"/><path d="M110,124 Q200,140 290,124" stroke="#d4a017" stroke-width="3" fill="none"/>`;
    case 'chef':return `<rect x="150" y="96" width="100" height="34" fill="#fff" stroke="#d4d4d4"/><circle cx="164" cy="80" r="24" fill="#fff" stroke="#e5e5e5"/><circle cx="200" cy="66" r="30" fill="#fff" stroke="#e5e5e5"/><circle cx="236" cy="80" r="24" fill="#fff" stroke="#e5e5e5"/>`;
    case 'cap':case 'starcap':return `<path d="M130,132 C134,82 266,82 270,132Z" fill="${P.out}" stroke="${P.outL}" stroke-width="2"/><rect x="128" y="124" width="144" height="12" fill="${P.out2}"/><path d="M126,134 L274,134 L284,150 Q200,138 116,150Z" fill="#111" stroke="#000"/>${a==='starcap'?`<polygon points="200,92 206,106 221,106 209,115 214,130 200,121 186,130 191,115 179,106 194,106" fill="#d32f2f" stroke="#7a0f0f"/>`:`<circle cx="200" cy="110" r="10" fill="${P.out2}" stroke="#7a5a10"/>`}`;
    case 'mcap':return `<path d="M136,128 C140,82 260,82 264,128Z" fill="${P.out}" stroke="${P.outL}" stroke-width="2"/><path d="M128,132 Q200,116 272,132 L264,144 Q200,130 136,144Z" fill="#111"/><polygon points="200,94 205,106 218,106 207,113 211,126 200,118 189,126 193,113 182,106 195,106" fill="#facc15"/>`;
    case 'headband':return `<path d="M136,150 Q200,128 264,150 L264,164 Q200,142 136,164Z" fill="${P.out2}"/><path d="M262,154 L296,140 L288,162 L304,176 L266,164Z" fill="${P.out2}"/>`;
    case 'headset':return `<path d="M134,196 C126,90 274,90 266,196" stroke="#222" stroke-width="7" fill="none"/><rect x="118" y="182" width="22" height="38" rx="8" fill="#222"/><rect x="260" y="182" width="22" height="38" rx="8" fill="#222"/><path d="M132,216 Q144,252 176,252" stroke="#222" stroke-width="4" fill="none"/><circle cx="178" cy="252" r="5" fill="${P.out2}"/>`;
    case 'headphones':return `<path d="M134,196 C126,90 274,90 266,196" stroke="${P.out2}" stroke-width="10" fill="none"/><ellipse cx="130" cy="204" rx="15" ry="22" fill="${P.out2}" stroke="${shade(P.out2,-.4)}"/><ellipse cx="270" cy="204" rx="15" ry="22" fill="${P.out2}" stroke="${shade(P.out2,-.4)}"/>`;
    case 'visor':return `<path d="M144,196 Q200,180 256,196 L254,226 Q200,214 146,226Z" fill="${P.out2}" opacity=".5" stroke="${P.out2}" stroke-width="2"/>`;
    case 'goggles':return `<rect x="138" y="136" width="124" height="10" fill="#334155"/><circle cx="176" cy="140" r="16" fill="#7dd3fc" stroke="#334155" stroke-width="5"/><circle cx="224" cy="140" r="16" fill="#7dd3fc" stroke="#334155" stroke-width="5"/>`;
    case 'glasses':return `<rect x="150" y="196" width="40" height="30" rx="8" fill="#fff" fill-opacity=".1" stroke="#2b2b3a" stroke-width="2.4"/><rect x="210" y="196" width="40" height="30" rx="8" fill="#fff" fill-opacity=".1" stroke="#2b2b3a" stroke-width="2.4"/><path d="M190,208 L210,208" stroke="#2b2b3a" stroke-width="2.4"/>`;
    case 'monocle':return `<circle cx="229" cy="212" r="20" fill="#fff" fill-opacity=".12" stroke="#d4a017" stroke-width="3"/><path d="M246,222 Q258,270 246,300" stroke="#d4a017" stroke-width="1.5" fill="none"/>`;
    case 'tophat':return `<rect x="156" y="30" width="88" height="70" rx="4" fill="#15151c" stroke="#000"/><rect x="156" y="80" width="88" height="10" fill="${P.out2}"/><ellipse cx="200" cy="100" rx="74" ry="12" fill="#15151c"/>`;
    case 'bonnet':return `<ellipse cx="200" cy="112" rx="74" ry="20" fill="#1e3a8a" stroke="#0f1d4a"/><rect x="128" y="114" width="144" height="12" fill="#b91c1c"/><path d="M128,114 L272,114 L272,126 L128,126Z" fill="url(#tartan)" opacity=".0"/><circle cx="200" cy="90" r="11" fill="#dc2626"/>`;
    case 'sunhat':return `<ellipse cx="200" cy="124" rx="110" ry="24" fill="#ecd08a" stroke="#b08a3c" stroke-width="2"/><path d="M146,124 C146,64 254,64 254,124Z" fill="#ecd08a" stroke="#b08a3c" stroke-width="2"/><rect x="146" y="108" width="108" height="12" fill="#38bdf8"/>`;
    case 'rayhood':return `<path d="M60,240 Q90,90 200,70 Q310,90 340,240 Q280,200 200,140 Q120,200 60,240Z" fill="${P.out}" stroke="${shade(P.out,-.5)}" stroke-width="2"/><path d="M200,70 Q206,40 230,22" stroke="${P.out}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="180" cy="92" r="7" fill="#fff"/><circle cx="220" cy="92" r="7" fill="#fff"/><circle cx="181" cy="94" r="3.5" fill="#000"/><circle cx="221" cy="94" r="3.5" fill="#000"/><path d="M100,200 Q150,150 190,134 M300,200 Q250,150 210,134" stroke="${P.out2}" stroke-width="1.5" opacity=".7" fill="none"/>`;
    case 'hexhalo':{let s='';for(let i=0;i<10;i++){const a2=i/10*Math.PI*2;const x=200+Math.cos(a2)*118,y=190+Math.sin(a2)*118;s+=`<polygon points="${[0,1,2,3,4,5].map(k=>{const q=k/6*Math.PI*2;return F(x+Math.cos(q)*13)+','+F(y+Math.sin(q)*13)}).join(' ')}" fill="${P.out2}" fill-opacity=".15" stroke="${P.out2}" stroke-width="2"/>`;}return s;}
    case 'coinhalo':return `<circle cx="200" cy="180" r="120" fill="#e5e7eb" opacity=".35" stroke="#cbd5e1" stroke-width="8"/><text x="200" y="74" text-anchor="middle" font-size="16" font-weight="900" fill="#94a3b8">2026 · UNCIRCULATED</text>`;
    case 'nuthood':return `<path d="M120,210 C108,90 160,40 200,34 C240,40 292,90 280,210 C266,140 240,112 200,108 C160,112 134,140 120,210Z" fill="#7a4a24" stroke="#3b2414" stroke-width="2.5"/><path d="M200,36 L184,110 M200,36 L216,110" stroke="#3b2414" stroke-width="2" opacity=".6"/><text x="200" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#fde68a">Se</text>`;
    case 'peelhood':return `<path d="M130,170 C110,110 150,60 200,40 C250,60 290,110 270,170 C250,120 230,96 200,92 C170,96 150,120 130,170Z" fill="#ffe14d" stroke="#a16207" stroke-width="2"/><path d="M200,40 L196,20 L206,22Z" fill="#7c4a12"/><path d="M130,170 C118,210 120,250 106,276 C140,250 146,200 150,166Z M270,170 C282,210 280,250 294,276 C260,250 254,200 250,166Z" fill="#ffe14d" stroke="#a16207" stroke-width="2"/>`;
    case 'duckcap':return `<path d="M136,136 C136,80 264,80 264,136Z" fill="#e5e7eb" stroke="#94a3b8" stroke-width="2"/><path d="M180,130 Q200,154 236,138 Q218,124 180,130Z" fill="#ff8a1e" stroke="#b45309"/><circle cx="176" cy="104" r="6" fill="#111"/><circle cx="224" cy="104" r="6" fill="#111"/>`;
    case 'crabclip':return `<g transform="translate(240,128)"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#d9822b" stroke="#7a3d0b"/><circle cx="-6" cy="-10" r="3" fill="#111"/><circle cx="6" cy="-10" r="3" fill="#111"/><path d="M-16,-2 L-24,-10 M16,-2 L24,-10" stroke="#d9822b" stroke-width="4"/></g>`;
    case 'starclips':return `<polygon points="150,128 154,138 165,138 156,145 160,156 150,149 140,156 144,145 135,138 146,138" fill="#ffd84a" stroke="#c2410c"/><polygon points="250,128 254,138 265,138 256,145 260,156 250,149 240,156 244,145 235,138 246,138" fill="#ffd84a" stroke="#c2410c"/>`;
    case 'sprinkles':return ['#ef4444','#3b82f6','#eab308','#22c55e','#ec4899','#a855f7'].map((c,i)=>`<rect x="${150+i*18}" y="${112+(i%2)*10}" width="12" height="4" rx="2" fill="${c}" transform="rotate(${i*35} ${156+i*18} ${114+(i%2)*10})"/>`).join('');
    case 'scar':return `<path d="M226,182 L246,232 M232,196 L242,190 M236,210 L246,204" stroke="#9b2335" stroke-width="2.5"/>`;
    case 'mustache':return `<path d="M178,244 Q190,236 200,242 Q210,236 222,244 Q212,250 200,246 Q188,250 178,244Z" fill="${P.hairS}"/>`;
    case 'medals':return '';
    default:return '';
  }
}
function propSVG(p,P,h){
  const [x,y]=h;const g=s=>`<g transform="translate(${F(x)},${F(y)})">${s}</g>`;
  switch(p){
    case 'napoleon':return g(`<g transform="rotate(-12)"><rect x="-6" y="-46" width="80" height="12" fill="#f3d8a6" stroke="#8a5a20"/><path d="M-2,-42 l8,6 l8,-6 l8,6 l8,-6 l8,6 l8,-6 l8,6 l8,-6" stroke="#3b2414" stroke-width="1.6" fill="none"/><rect x="-6" y="-34" width="80" height="8" fill="#fff8e1"/><rect x="-6" y="-26" width="80" height="11" fill="#d9a55c"/><rect x="-6" y="-15" width="80" height="8" fill="#fff8e1"/><rect x="-6" y="-7" width="80" height="11" fill="#c98f44" stroke="#8a5a20"/></g>`);
    case 'flag':return g(`<rect x="-3" y="-200" width="6" height="250" fill="#78716c"/><path d="M3,-198 L90,-176 L3,-150Z" fill="#e8cf86" stroke="#8a7030"/><text x="22" y="-166" font-size="16">❄</text>`);
    case 'disc':return g(`<ellipse cx="0" cy="-8" rx="46" ry="15" fill="#22c55e" stroke="#e5e7eb" stroke-width="6"/><ellipse cx="0" cy="-10" rx="15" ry="6" fill="#3b82f6"/>`);
    case 'moneybag':return g(`<path d="M-26,40 C-40,0 -14,-20 0,-22 C14,-20 40,0 26,40Z" fill="#a16207" stroke="#5a3a07" stroke-width="2"/><path d="M-10,-22 L10,-22 L6,-30 L-6,-30Z" fill="#7a4a07"/><text x="-8" y="20" font-size="26" fill="#fde68a" font-weight="900">$</text>`);
    case 'tablet':return g(`<rect x="-10" y="-60" width="70" height="52" rx="5" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/><polyline points="-2,-20 12,-34 24,-26 36,-46 52,-38" stroke="#43ff8e" stroke-width="2.5" fill="none"/>`);
    case 'chart':return g(`<rect x="-10" y="-60" width="70" height="52" rx="3" fill="#fff" stroke="#999"/><polyline points="-2,-50 14,-30 28,-38 42,-18 54,-22" stroke="#ef4444" stroke-width="3" fill="none"/>`);
    case 'lever':return g(`<rect x="-20" y="0" width="44" height="18" rx="3" fill="#334155"/><rect x="-3" y="-58" width="7" height="60" fill="#94a3b8"/><circle cx="0" cy="-60" r="9" fill="#ef4444" stroke="#7a0f0f"/>`);
    case 'boba':return g(`<path d="M-22,-50 L22,-50 L16,26 L-16,26Z" fill="#f5d0a9" stroke="#b08060" stroke-width="1.5" opacity=".95"/><rect x="-25" y="-58" width="50" height="10" rx="4" fill="#fff" stroke="#ccc"/><rect x="-2" y="-96" width="6" height="42" fill="#ec4899"/>${[0,1,2,3,4].map(i=>`<circle cx="${-12+i*6}" cy="${16-(i%2)*6}" r="4.5" fill="#3b2414"/>`).join('')}`);
    case 'icecream':return g(`<path d="M-14,-6 L0,46 L14,-6Z" fill="#d6a15a" stroke="#8a5a20"/><path d="M-12,4 L10,4 M-8,16 L8,16" stroke="#8a5a20" opacity=".5"/><circle cx="0" cy="-16" r="17" fill="#a7d987" stroke="#5a8a3a"/><circle cx="-6" cy="-22" r="5" fill="#fff" opacity=".5"/>`);
    case 'airguitar':return g(`<path d="M-60,40 L60,-80 M50,-90 L74,-66" stroke="${P.out2}" stroke-width="4" stroke-dasharray="8 6" fill="none"/><ellipse cx="-46" cy="26" rx="28" ry="20" fill="none" stroke="${P.out2}" stroke-width="4" stroke-dasharray="8 6"/>`);
    case 'bowl':return g(`<path d="M-34,-4 Q0,44 34,-4Z" fill="#fff" stroke="#aaa" stroke-width="2"/>${['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7'].map((c,i)=>`<circle cx="${-22+i*11}" cy="${-6-(i%2)*3}" r="5" fill="none" stroke="${c}" stroke-width="3"/>`).join('')}`);
    case 'shoe':return g(`<path d="M-30,10 C-30,-8 -12,-8 -4,-4 L30,0 C40,2 40,18 30,18 L-30,18Z" fill="#3b2414" stroke="#1a0f08" stroke-width="1.5"/><rect x="-12" y="-10" width="14" height="8" fill="#d4a017"/>`);
    case 'bagpipe':return g(`<ellipse cx="0" cy="0" rx="34" ry="24" fill="#14532d" stroke="#052e16" stroke-width="2"/><path d="M-20,-14 L-40,-90 M0,-20 L-4,-100 M18,-16 L36,-86" stroke="#3b2414" stroke-width="5"/><path d="M-26,14 L-56,40" stroke="#3b2414" stroke-width="5"/>`);
    case 'pie':return g(`<ellipse cx="0" cy="0" rx="44" ry="16" fill="#c98f44" stroke="#7a4a20" stroke-width="2"/><ellipse cx="0" cy="-5" rx="38" ry="12" fill="#7a4a24"/>${[0,1,2,3,4,5].map(i=>`<ellipse cx="${-26+i*10}" cy="-5" rx="4" ry="2.5" fill="#b07a45"/>`).join('')}`);
    case 'paddle':return g(`<rect x="-3" y="-90" width="7" height="110" fill="#d6b370"/><ellipse cx="0" cy="-96" rx="14" ry="24" fill="#d6b370" stroke="#8a6a30"/>`);
    case 'tulip':return g(`<rect x="-2" y="-60" width="4" height="70" fill="#16a34a"/><path d="M-16,-72 Q-10,-40 0,-48 Q10,-40 16,-72 Q8,-60 0,-80 Q-8,-60 -16,-72Z" fill="#f43f5e" stroke="#9f1239"/>`);
    case 'burger':return g(`<ellipse cx="0" cy="-30" rx="36" ry="16" fill="#e9a23b" stroke="#8a5a10"/><rect x="-36" y="-22" width="72" height="7" fill="#16a34a"/><rect x="-36" y="-15" width="72" height="11" fill="#7c2d12"/><rect x="-36" y="-4" width="72" height="6" fill="#facc15"/><rect x="-36" y="2" width="72" height="11" fill="#7c2d12"/><ellipse cx="0" cy="16" rx="36" ry="8" fill="#e9a23b" stroke="#8a5a10"/>`);
    case 'speaker':return g(`<rect x="-26" y="-30" width="52" height="40" rx="6" fill="#1f2937" stroke="#9ca3af" stroke-width="2"/><circle cx="0" cy="-10" r="13" fill="#374151" stroke="#9ca3af" stroke-width="2"/><path d="M32,-22 Q44,-10 32,2 M40,-30 Q58,-10 40,10" stroke="#facc15" stroke-width="3" fill="none"/>`);
    case 'claw':return g(`<path d="M-30,10 C-40,-30 -10,-56 18,-48 C4,-40 -2,-30 6,-22 C20,-30 34,-26 38,-14 C26,-6 6,0 -30,10Z" fill="#d9822b" stroke="#7a3d0b" stroke-width="2"/>`);
    case 'laser':return g(`<rect x="-10" y="-14" width="70" height="20" rx="6" fill="#475569" stroke="#1e293b"/><rect x="58" y="-8" width="10" height="8" fill="#ef4444"/><path d="M68,-4 L160,-4" stroke="#ef4444" stroke-width="3" opacity=".6"/>`);
    case 'hay':return g(`<ellipse cx="0" cy="0" rx="30" ry="14" fill="#e8cf86" stroke="#8a7030"/>${[0,1,2,3,4].map(i=>`<path d="M${-24+i*12},-6 l4,-14" stroke="#8a7030" stroke-width="2"/>`).join('')}`);
    case 'waffle':return g(`<rect x="-40" y="-60" width="80" height="80" rx="10" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>${[0,1,2].map(i=>`<path d="M${-20+i*20},-60 L${-20+i*20},20 M-40,${-40+i*20} L40,${-40+i*20}" stroke="#b45309" stroke-width="3"/>`).join('')}`);
    case 'formula':return g(`<text x="-10" y="-20" font-size="34" font-style="italic" font-weight="900" fill="#fff" stroke="#7c4a12" stroke-width="1">x²</text>`);
    case 'mic':return g(`<rect x="-8" y="-50" width="16" height="30" rx="8" fill="#d1d5db" stroke="#6b7280"/><rect x="-3" y="-20" width="6" height="30" fill="#374151"/>`);
    case 'map':return g(`<rect x="-10" y="-50" width="64" height="48" fill="#f5e6c8" stroke="#8a7030" stroke-width="2"/><path d="M0,-40 L20,-20 L40,-36 M10,-12 L44,-14" stroke="#b91c1c" stroke-width="2" fill="none"/>`);
    case 'knees':return '';
    default:return '';
  }
}

// ---------------- COMPOSE ----------------
function charBody(cid,id){
  const c=CH[cid];const L=Object.assign({body:'f',top:'uniform',bottom:'skirt',pose:'down-down',mouth:'smile',brow:'calm',acc:[]},c.look);
  L._id=id;const P=palette(L);const R=srand(cid);const B=BODY[L.body]||BODY.f;const acc=L.acc||[];
  let o=`<ellipse cx="200" cy="770" rx="96" ry="13" fill="#000" opacity=".18"/>`;
  if(acc.includes('hexhalo'))o+=headAcc('hexhalo',P,L);
  if(acc.includes('coinhalo'))o+=headAcc('coinhalo',P,L);
  if(acc.includes('aura'))o+=`<ellipse cx="200" cy="400" rx="190" ry="380" fill="url(#${id}aura)"/>`;
  if(acc.includes('multi')){[[-120,40,.35],[120,40,.35],[-66,10,.5],[66,10,.5]].forEach(([dx,dy,op])=>{o+=`<g opacity="${op}" transform="translate(${dx},${dy}) scale(.9) translate(20,40)"><path d="${torsoPath(B)}" fill="${P.out2}"/><ellipse cx="200" cy="190" rx="72" ry="86" fill="${P.hair}"/><path d="M138,180 C138,120 262,120 262,180 C262,230 230,268 200,272 C170,268 138,230 138,180Z" fill="${P.skin}"/><ellipse cx="174" cy="214" rx="11" ry="15" fill="${P.eye}"/><ellipse cx="226" cy="214" rx="11" ry="15" fill="${P.eye}"/><path d="M130,200 C116,110 284,110 270,200 L250,170 L230,190 L212,162 L196,190 L176,162 L160,190 L146,170Z" fill="${P.hair}"/></g>`;});}
  if(acc.includes('cape'))o+=`<path d="M${200-B.sw-10},300 C${200-B.sw-60},440 ${200-B.sw-70},640 ${200-B.sw-90},740 L${200+B.sw+90},740 C${200+B.sw+70},640 ${200+B.sw+60},440 ${200+B.sw+10},300Z" fill="${L.capeC||'#7f1d1d'}" stroke="#2a0808" stroke-width="2"/><path d="M${200-B.sw-10},300 C${200-B.sw-50},460 ${200-B.sw-50},640 ${200-B.sw-60},740 L${200-B.sw-90},740 C${200-B.sw-70},640 ${200-B.sw-60},440 ${200-B.sw-10},300Z" fill="${L.capeIn||'#d4a017'}" opacity=".5"/>`;
  o+=`<g transform="${HS}"><g class="hairB">${backHairSVG(L,P,R,id)}</g></g>`;
  if(acc.includes('rayhood'))o+=`<path d="M70,260 Q30,460 110,620 L290,620 Q370,460 330,260Z" fill="${P.out}" opacity=".85" stroke="${shade(P.out,-.5)}" stroke-width="2"/>`;
  o+=`<g class="brth">`;
  // body
  const [lp,rp]=(L.pose||'down-down').split('-');
  o+=bottomSVG(L,P,B,id);
  const armL=armSVG(lp,1,P,B,L),armR=armSVG(rp,-1,P,B,L);
  const behind=t=>t==='down';
  if(behind(lp))o+=armL.svg; if(behind(rp))o+=armR.svg;
  o+=topSVG(L,P,B,id);
  if(acc.includes('medals'))o+=`<g transform="translate(${200-36},350)"><rect x="-14" y="-4" width="28" height="10" fill="#b91c1c"/><rect x="-14" y="8" width="28" height="10" fill="#1d4ed8"/><rect x="-14" y="20" width="28" height="10" fill="#15803d"/><polygon points="0,36 5,48 18,48 8,56 12,68 0,61 -12,68 -8,56 -18,48 -5,48" fill="#facc15" stroke="#8a6a10"/></g>`;
  if(acc.includes('collar'))o+=`<path d="M${200-B.sw-20},330 L${200-B.nw-10},220 L${200-B.nw},290Z M${200+B.sw+20},330 L${200+B.nw+10},220 L${200+B.nw},290Z" fill="${P.out2}" stroke="#111" stroke-width="2"/>`;
  if(acc.includes('burgerpad'))o+=`<g transform="translate(${200+B.sw+6},300) scale(.9)">${propSVG('burger',P,[0,0])}</g>`;
  if(acc.includes('kneeglow'))o+=`<circle cx="178" cy="680" r="12" fill="#43ff8e"/><circle cx="222" cy="680" r="12" fill="#43ff8e"/><circle cx="178" cy="680" r="26" fill="#43ff8e" opacity=".25"/><circle cx="222" cy="680" r="26" fill="#43ff8e" opacity=".25"/>`;
  // neck + head
  o+=`<path d="M${200-B.nw},250 L${200-B.nw},292 Q200,302 ${200+B.nw},292 L${200+B.nw},250Z" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.4"/><path d="M${200-B.nw},266 Q200,286 ${200+B.nw},266 L${200+B.nw},252 L${200-B.nw},252Z" fill="${P.skinS}"/>`;
  if(L.top==='uniform'||L.top==='suit'||L.top==='idol')o+=`<path d="M${200-B.nw-6},276 L200,292 L${200+B.nw+6},276 L${200+B.nw+6},286 L200,300 L${200-B.nw-6},286Z" fill="${P.out3}" stroke="${P.out3S}"/>`;
  if(L.top==='uniform'||L.top==='idol')o+=`<path d="M200,292 L178,280 Q172,292 180,304Z M200,292 L222,280 Q228,292 220,304Z" fill="${L.bowC||'#1b2550'}" stroke="#000" stroke-width="1"/><circle cx="200" cy="292" r="5" fill="${L.bowC||'#1b2550'}"/>`;
  o+=`<g transform="${HS}"><g class="head">`;
  o+=`<ellipse cx="138" cy="214" rx="9" ry="15" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.2"/><ellipse cx="262" cy="214" rx="9" ry="15" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.2"/>`;
  const face='M138,180 C138,120 262,120 262,180 C262,214 250,238 230,254 C218,264 208,270 200,271 C192,270 182,264 170,254 C150,238 138,214 138,180Z';
  o+=`<path d="${face}" fill="${P.skin}" stroke="${P.skinL}" stroke-width="1.6"/>`;
  o+=`<clipPath id="${id}fc"><path d="${face}"/></clipPath><g clip-path="url(#${id}fc)"><path d="M120,150 Q200,${L.bang==='buzz'||L.bang==='slick'?150:190} 280,150 L280,120 L120,120Z" fill="${P.skinS}" opacity=".75"/><path d="M248,190 C252,226 238,252 214,268 L280,280 L280,180Z" fill="${P.skinS}" opacity=".45"/></g>`;
  if(L.body==='old'||L.aged)o+=`<path d="M146,232 l10,4 M254,232 l-10,4 M182,262 q18,8 36,0" stroke="${P.skinL}" stroke-width="1" opacity=".45" fill="none"/>`;
  o+=`<g class="eyes">${eyeSVG(174,214,P,L.brow,false,id)}${eyeSVG(226,214,P,L.brow,true,id)}</g>`;
  o+=`<path d="M201,234 L198,240 L202,240" stroke="${P.skinL}" stroke-width="1.3" fill="none" opacity=".65"/>`;
  o+=`<ellipse cx="160" cy="242" rx="15" ry="6" fill="#ff7f98" opacity=".33"/><ellipse cx="240" cy="242" rx="15" ry="6" fill="#ff7f98" opacity=".33"/><path d="M152,244 l5,-6 M159,245 l5,-6 M166,245 l5,-6 M234,245 l5,-6 M241,245 l5,-6 M248,244 l5,-6" stroke="#ff6f8a" stroke-width="1.2" opacity=".5"/>`;
  o+=mouthSVG(L.mouth,P);
  if(acc.includes('mustache'))o+=headAcc('mustache',P,L);
  if(acc.includes('scar'))o+=headAcc('scar',P,L);
  o+=bangsSVG(L,P,R,id);
  if(L.ears)o+=animalEars(L.ears,P,L);
  acc.filter(a=>!['aura','hexhalo','multi','cape','coinhalo','medals','collar','burgerpad','kneeglow','rayhood','mustache','scar','epaulettes'].includes(a)).forEach(a=>o+=headAcc(a,P,L));
  if(acc.includes('rayhood'))o+=headAcc('rayhood',P,L);
  o+=`</g></g>`;
  if(!behind(lp))o+=armL.svg; if(!behind(rp))o+=armR.svg;
  if(L.prop){const h=rp!=='down'||lp==='down'?armR.hand:armL.hand;o+=propSVG(L.prop,P,h);}
  o+=`</g>`;
  return {svg:o,P};
}

const CROPS={card:'92 74 216 259',full:'0 0 400 800',half:'40 40 320 384',face:'126 100 148 178',lobby:'0 60 400 700'};
const _cache={};
function portrait2D(cid,opt){
  opt=opt||{};
  const c=CH[cid];if(!c)return '';
  const crop=opt.crop||(opt.nobg?'half':'card');
  const key=cid+'|'+crop+'|'+(opt.nobg?1:0)+'|'+(opt.anim?1:0);
  const id='q'+(++_uid)+'_';
  if(_cache[key])return _cache[key].split('__ID__').join(id);
  const E=ELEM[c.e];const T='__ID__';
  const {svg,P}=charBody(cid,T);
  let defs=`<defs><linearGradient id="${T}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(E.c,.35)}"/><stop offset=".55" stop-color="${E.c}"/><stop offset="1" stop-color="${E.d}"/></linearGradient>
  <linearGradient id="${T}iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(P.eye,-.55)}"/><stop offset=".5" stop-color="${P.eye}"/><stop offset="1" stop-color="${shade(P.eye,.55)}"/></linearGradient>
  <linearGradient id="${T}hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(P.hair,.12)}"/><stop offset=".7" stop-color="${P.hair}"/><stop offset="1" stop-color="${shade(P.hair,-.18)}"/></linearGradient>
  <linearGradient id="${T}hairB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(P.hair,-.15)}"/><stop offset="1" stop-color="${shade(P.hair,-.38)}"/></linearGradient>
  <linearGradient id="${T}cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.outH}"/><stop offset=".5" stop-color="${P.out}"/><stop offset="1" stop-color="${shade(P.out,-.12)}"/></linearGradient>
  <radialGradient id="${T}aura"><stop offset="0" stop-color="${E.c}" stop-opacity=".8"/><stop offset="1" stop-color="${E.c}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${T}spot" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  let bg='';
  if(!opt.nobg){
    bg=`<rect x="0" y="0" width="400" height="800" fill="url(#${T}bg)"/><ellipse cx="200" cy="200" rx="200" ry="220" fill="url(#${T}spot)"/>`;
    const Rr=srand(cid+'s');
    if(c.r==='UR'||c.r==='SSR'){for(let i=0;i<16;i++){const a=Rr()*Math.PI*2;bg+=`<path d="M${F(200+Math.cos(a)*90)},${F(210+Math.sin(a)*90)} L${F(200+Math.cos(a)*400)},${F(210+Math.sin(a)*400)}" stroke="#fff" stroke-opacity="${F(.1+Rr()*.18)}" stroke-width="${F(2+Rr()*6)}"/>`;}}
    for(let i=0;i<10;i++)bg+=`<circle cx="${F(Rr()*400)}" cy="${F(Rr()*400)}" r="${F(4+Rr()*14)}" fill="#fff" opacity="${F(.08+Rr()*.15)}"/>`;
    bg+=`<text x="300" y="330" font-size="110" text-anchor="middle" fill="#fff" opacity=".12" font-weight="900">${E.i}</text>`;
  }
  let fx='';
  if(!opt.nobg&&(c.r==='UR'||c.r==='SSR')){const Rr=srand(cid+'k');for(let i=0;i<8;i++){const x=92+Rr()*216,y=74+Rr()*250,s=3+Rr()*5;fx+=`<path d="M${F(x)},${F(y-s*2)} L${F(x+s*.5)},${F(y-s*.5)} L${F(x+s*2)},${F(y)} L${F(x+s*.5)},${F(y+s*.5)} L${F(x)},${F(y+s*2)} L${F(x-s*.5)},${F(y+s*.5)} L${F(x-s*2)},${F(y)} L${F(x-s*.5)},${F(y-s*.5)}Z" fill="#fff" opacity=".9" class="twinkle" style="animation-delay:${F(Rr()*2)}s"/>`;}}
  const out=`<svg viewBox="${CROPS[crop]}" xmlns="http://www.w3.org/2000/svg" class="pt${opt.anim?' anim':''}" preserveAspectRatio="xMidYMid ${crop==='full'||crop==='lobby'?'meet':'slice'}">${defs}${bg}${svg}${fx}</svg>`;
  _cache[key]=out;
  return out.split('__ID__').join(id);
}
function echoSVG(eid){
  const e=EC[eid];const id='e'+(++_uid);
  const icons={
    jet:`<path d="M100,40 L110,90 L170,120 L170,132 L110,118 L106,160 L124,174 L124,182 L100,176 L76,182 L76,174 L94,160 L90,118 L30,132 L30,120 L90,90Z" fill="#e5e7eb"/>`,
    sail:`<path d="M100,30 L100,170 L40,170Z" fill="#e5e7eb"/><path d="M106,40 L106,170 L160,170Z" fill="#93c5fd"/><path d="M30,180 L170,180 L150,196 L50,196Z" fill="#1e3a8a"/><path d="M60,206 L140,206" stroke="#60a5fa" stroke-width="3"/>`,
    medal:`<path d="M80,30 L100,90 L120,30Z" fill="#b91c1c"/><circle cx="100" cy="130" r="46" fill="#facc15" stroke="#a16207" stroke-width="5"/><polygon points="100,98 109,122 135,122 114,138 122,162 100,147 78,162 86,138 65,122 91,122" fill="#b91c1c"/>`,
    clock:`<circle cx="100" cy="120" r="70" fill="#fef3c7" stroke="#78350f" stroke-width="8"/><path d="M100,120 L100,64 M100,120 L100,70" stroke="#111" stroke-width="6" stroke-linecap="round"/>${[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2;return `<circle cx="${100+Math.sin(a)*58}" cy="${120-Math.cos(a)*58}" r="3" fill="#78350f"/>`}).join('')}`,
    mic:`<rect x="80" y="40" width="40" height="80" rx="20" fill="#d1d5db" stroke="#6b7280" stroke-width="3"/><path d="M66,100 Q66,150 100,150 Q134,150 134,100" stroke="#e5e7eb" stroke-width="5" fill="none"/><rect x="96" y="150" width="8" height="40" fill="#e5e7eb"/><rect x="74" y="188" width="52" height="8" rx="4" fill="#e5e7eb"/><text x="150" y="70" font-size="26" fill="#fde68a">♪</text><text x="36" y="80" font-size="20" fill="#fde68a">♫</text>`,
    football:`<ellipse cx="100" cy="120" rx="70" ry="42" fill="#7c2d12" transform="rotate(-25 100 120)"/><path d="M70,134 L130,106" stroke="#fff" stroke-width="3"/>${[0,1,2,3].map(i=>`<path d="M${84+i*12},${134-i*6-6} l6,12" stroke="#fff" stroke-width="3"/>`).join('')}<text x="100" y="206" text-anchor="middle" font-size="18" font-weight="900" fill="#ffcb05">M</text>`,
    paw:`<ellipse cx="100" cy="140" rx="36" ry="30" fill="#7c2d12"/>${[[64,96],[86,78],[114,78],[136,96]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="13" ry="17" fill="#7c2d12"/>`).join('')}<text x="100" y="206" text-anchor="middle" font-size="16" font-weight="900" fill="#e5e7eb">'88 8–4</text>`
  };
  return `<svg viewBox="0 0 200 240" class="pt"><defs><radialGradient id="${id}g"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="200" height="240" fill="${e.r==='SSR'?'#2b2410':'#1c1830'}"/><circle cx="100" cy="120" r="100" fill="url(#${id}g)"/>${[...Array(18)].map((_,i)=>{const a=i/18*Math.PI*2;return `<path d="M100,120 L${100+Math.cos(a)*160},${120+Math.sin(a)*160}" stroke="#fff" stroke-opacity=".05" stroke-width="10"/>`}).join('')}${icons[e.icon]||''}<text x="100" y="232" text-anchor="middle" font-size="11" fill="#fff" opacity=".7" letter-spacing="3">LEGEND ECHO</text></svg>`;
}
