// ===================== web.js: save codes, backups, save migrations, update notices =====================
// Loaded last in both builds. The Claude-hosted single file uses the save-code tools too,
// which is how players move their progress from the artifact to the real website.

// ---- Save versioning. To change the save format in a future update, bump SAVE_VERSION and
// add a function to SAVE_MIGRATIONS at index (old version): it receives the old save object
// and returns the upgraded one. Never delete old entries.
const SAVE_VERSION=1;
const SAVE_MIGRATIONS=[
  o=>o // 0 -> 1: the first versioned save; nothing to change, just stamps saveVer.
];
function migrateSave(o){let v=o.saveVer||0;while(v<SAVE_VERSION){const f=SAVE_MIGRATIONS[v];if(f)o=f(o)||o;v++;}o.saveVer=SAVE_VERSION;return o;}
if(S&&(S.saveVer||0)<SAVE_VERSION){S=migrateSave(S);save();}

// ---- Rolling backups: at most one every 5 minutes, newest 3 kept.
const BAK_KEY=SAVE_KEY+'_bak';let _lastBak=0;const _plainSave=save;
save=function(){_plainSave();const t=Date.now();if(t-_lastBak<5*60e3)return;_lastBak=t;
  try{const cur=localStorage.getItem(SAVE_KEY);if(!cur)return;const bak=JSON.parse(localStorage.getItem(BAK_KEY)||'[]');
    if(bak[0]&&bak[0].d===cur)return;bak.unshift({t,d:cur});localStorage.setItem(BAK_KEY,JSON.stringify(bak.slice(0,3)));}catch(e){}};
function listBackups(){try{return JSON.parse(localStorage.getItem(BAK_KEY)||'[]');}catch(e){return [];}}

// ---- Save codes: "WR1." + gzip + base64url (or "WR0." + plain base64url where gzip isn't available).
function b64u(bytes){let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unb64u(str){str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const s=atob(str);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
async function exportSaveCode(){save();const json=JSON.stringify(Object.assign({},S,{saveVer:SAVE_VERSION}));
  if(typeof CompressionStream!=='undefined'){const st=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));return 'WR1.'+b64u(new Uint8Array(await new Response(st).arrayBuffer()));}
  return 'WR0.'+b64u(new TextEncoder().encode(json));}
async function decodeSaveCode(code){code=String(code||'').replace(/\s+/g,'');const tag=code.slice(0,4),body=code.slice(4);let json;
  if(tag==='WR1.'){if(typeof DecompressionStream==='undefined')throw new Error('This browser can\'t open compressed save codes. Try a newer browser.');
    const st=new Blob([unb64u(body)]).stream().pipeThrough(new DecompressionStream('gzip'));json=await new Response(st).text();}
  else if(tag==='WR0.')json=new TextDecoder().decode(unb64u(body));
  else throw new Error('That isn\'t a Woodworking Reflection save code. Codes start with WR1. or WR0.');
  let o;try{o=JSON.parse(json);}catch(e){throw new Error('That save code is damaged or incomplete.');}
  if(!o||typeof o!=='object'||!o.roster||!o.mc)throw new Error('That save code is missing its roster. It may be cut off.');
  return migrateSave(o);}
function saveSummary(o){const units=Object.keys(o.roster||{}).length,cleared=Object.keys(o.mc||{}).length;return `${units} units · ${cleared} missions cleared`;}
function applySave(o){S=Object.assign(freshState(),o);save();closeModal();go('home');toast('Progress loaded: '+saveSummary(o));}

async function copySaveCode(){try{const code=await exportSaveCode();
  try{await navigator.clipboard.writeText(code);toast('Save code copied. Paste it somewhere safe.');}
  catch(e){modal(`<h2 style="margin-top:0">Your save code</h2><div class="sk" style="font-size:12px">Copy all of this text:</div><textarea readonly style="width:100%;height:160px;font:11px monospace" onclick="this.select()">${code}</textarea>`);}
  }catch(e){toast('Could not make a save code: '+e.message);}}
async function downloadSaveFile(){const code=await exportSaveCode();const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='woodworking-reflection-save-'+new Date().toISOString().slice(0,10)+'.txt';
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('Save file downloaded.');}
function openImport(){modal(`<h2 style="margin-top:0">📥 Load a Save</h2>
  <div class="sk" style="font-size:12px">Paste a save code (it starts with <b>WR1.</b>), or choose a save file. This replaces the progress on this device.</div>
  <textarea id="impcode" placeholder="WR1.…" style="width:100%;height:120px;font:11px monospace;box-sizing:border-box"></textarea>
  <div class="row" style="gap:8px;margin-top:8px"><label class="btn blue" style="flex:1;text-align:center">📄 Choose file<input type="file" accept=".txt,text/plain" style="display:none" onchange="readSaveFile(this)"></label>
  <button class="btn" style="flex:1" onclick="doImport()">Load</button></div>`);}
function readSaveFile(inp){const f=inp.files&&inp.files[0];if(!f)return;f.text().then(t=>{const ta=document.getElementById('impcode');if(ta)ta.value=t.trim();doImport();});}
async function doImport(){const ta=document.getElementById('impcode');try{const o=await decodeSaveCode(ta?ta.value:'');
  askConfirm(`Load this save? (${saveSummary(o)}) Your current progress on this device (${saveSummary(S)}) will be replaced.`,()=>applySave(o));}
  catch(e){toast(e.message);}}
function openBackups(){const b=listBackups();modal(`<h2 style="margin-top:0">🕘 Automatic Backups</h2>
  <div class="sk" style="font-size:12px">The game keeps your last 3 saves, at most one every 5 minutes, on this device.</div>
  ${b.length?b.map((x,i)=>{let sum='';try{sum=saveSummary(JSON.parse(x.d));}catch(e){sum='unreadable';}return `<div class="sk row" style="justify-content:space-between"><span>${new Date(x.t).toLocaleString()}<br><small>${sum}</small></span><button class="btn sm blue" onclick="restoreBackup(${i})">Restore</button></div>`;}).join(''):'<div class="sk">No backups yet. Play for a few minutes.</div>'}`);}
function restoreBackup(i){const x=listBackups()[i];if(!x)return;let o;try{o=migrateSave(JSON.parse(x.d));}catch(e){toast('That backup is unreadable.');return;}
  askConfirm(`Restore the backup from ${new Date(x.t).toLocaleString()}? (${saveSummary(o)})`,()=>applySave(o));}

// ---- Add the save tools (and the version) to the Settings menu.
const _plainSettings=openSettings;
openSettings=function(){_plainSettings();const box=document.querySelector('#modal .box');if(!box)return;const d=document.createElement('div');
  d.innerHTML=`<div class="sk"><b>💾 Save & Transfer</b><div style="font-size:12px;margin:4px 0 8px">Your progress lives in this browser. Save codes move it to another device or browser, including from the Claude version to the website.</div>
   <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm blue" onclick="copySaveCode()">Copy save code</button>${typeof WEB_BUILD!=='undefined'?'<button class="btn sm blue" onclick="downloadSaveFile()">Download save file</button>':''}
   <button class="btn sm" onclick="openImport()">Load a save</button><button class="btn sm gray" onclick="openBackups()">Backups</button></div></div>
   <div style="font-size:10px;color:var(--sub);text-align:center;margin-top:6px">${typeof WEB_BUILD!=='undefined'?`Version ${WEB_BUILD.version} · build ${WEB_BUILD.build}`:'Claude-hosted version'}</div>`;
  const reset=box.querySelector('.btn.red');box.insertBefore(d,reset||null);};

// ---- Website only: offline cache, persistent storage, and "new update" notices.
if(typeof WEB_BUILD!=='undefined'){
  if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  const checkUpdate=async()=>{try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=await r.json();
    if(v.build&&v.build!==WEB_BUILD.build)showUpdateBar(v);}catch(e){}};
  window.showUpdateBar=function(v){if(document.getElementById('updbar'))return;const d=document.createElement('div');d.id='updbar';
    d.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:9999;background:#3b2a6a;color:#fff;border:2px solid #ffe066;border-radius:12px;padding:8px 12px;font:600 13px sans-serif;box-shadow:0 4px 14px #0006;display:flex;gap:10px;align-items:center;max-width:92vw';
    d.innerHTML=`<span>📬 Update ${v.version||''} is out${v.title?': '+v.title:''}</span><button style="background:#ffe066;border:0;border-radius:8px;padding:5px 10px;font-weight:900;cursor:pointer">Reload</button>`;
    d.querySelector('button').onclick=()=>{save();location.reload();};document.body.appendChild(d);};
  setTimeout(checkUpdate,6000);setInterval(checkUpdate,10*60e3);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate();});
  window.addEventListener('pagehide',()=>save());
}
