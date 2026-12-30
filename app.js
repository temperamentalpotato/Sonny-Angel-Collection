const STORAGE_KEY='sonnyAngelChecklist_v2', CATALOG_URL_KEY='sonnyAngelCatalogUrl_v1', CATALOG_CACHE_KEY='sonnyAngelCatalogCache_v1', LETTER_KEY='sophiaAngelLetter_v1';
let saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'),activeYear='all',currentAngel=null,DATA=[],photoDb;
const $=s=>document.querySelector(s),escapeHtml=v=>String(v??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c])),OFFICIAL='https://www.sonnyangel.com/en/products/';
const openDb=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('SonnyAngelPhotos',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function photoGet(k){return new Promise(resolve=>{if(!photoDb)return resolve(null);let r=photoDb.transaction('photos').objectStore('photos').get(k);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null)})}
async function photoSet(k,b){return new Promise((resolve,reject)=>{let r=photoDb.transaction('photos','readwrite').objectStore('photos').put(b,k);r.onsuccess=resolve;r.onerror=()=>reject(r.error)})}
async function photoDelete(k){return new Promise(resolve=>{let r=photoDb.transaction('photos','readwrite').objectStore('photos').delete(k);r.onsuccess=resolve;r.onerror=resolve})}
const allAngels=()=>DATA.flatMap(y=>y.series.flatMap(s=>s.figures.map(f=>({year:y.year,series:s.name,emoji:s.emoji,name:f.name,key:f.id||`${y.year}|${s.name}|${f.name}`,image:f.image||'',officialUrl:f.officialUrl||s.officialUrl||OFFICIAL}))));
const isOwned=k=>!!saved[k]?.owned;
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(saved));counts()}
function counts(){let a=allAngels(),n=a.filter(x=>isOwned(x.key)).length;$('#ownedCount').textContent=n;$('#totalCount').textContent=a.length;let p=a.length?Math.round(n/a.length*100):0;$('#progressPercent').textContent=p+'%';$('#progressBar').style.width=p+'%'}
function safeCatalog(j){return !!j&&Array.isArray(j.collections)&&j.collections.every(y=>y&&Array.isArray(y.series)&&y.series.every(s=>s&&Array.isArray(s.figures)));}
function showCatalog(j,label='Catalogue loaded'){if(!safeCatalog(j))throw Error('invalid catalogue format');DATA=j.collections;const total=DATA.reduce((n,y)=>n+y.series.reduce((m,s)=>m+s.figures.length,0),0),series=DATA.reduce((n,y)=>n+y.series.length,0);$('#catalogStatus').textContent=`${label} · ${j.lastUpdated||'date not set'} · ${total} figures / ${series} series`;renderYears();render();}
function coverColor(y){return ({2026:'#ffe4eb',2025:'#fff0d8',2024:'#e5f3f7',2023:'#f0e6fa',2022:'#e7f3e6',2021:'#fff0df',2020:'#e5efff',2019:'#ffe7e0',2018:'#f5e7f0',2017:'#e8f2ed',2016:'#fff0d9',2014:'#fce6e8'})[y]||'#ffe8ef'}
function renderYears(){let ys=['all',...DATA.map(x=>String(x.year))];$('#yearNav').innerHTML=ys.map(y=>`<button class="year-chip ${String(activeYear)===y?'active':''}" data-year="${y}">${y==='all'?'All years':y}</button>`).join('');$('#yearNav').querySelectorAll('button').forEach(b=>b.onclick=()=>{activeYear=b.dataset.year;renderYears();render()})}
async function getFigureImage(a){let blob=await photoGet(a.key);return blob?URL.createObjectURL(blob):a.image}
function openMojiFor(name){const n=name.toLowerCase();if(/fruit|apple|strawber/.test(n))return '1F353';if(/animal|rabbit|bunny|cat|dog/.test(n))return '1F430';if(/flower|tulip/.test(n))return '1F337';if(/marine|sea|ocean|aquatic/.test(n))return '1F42C';if(/sweet|cake|dessert/.test(n))return '1F370';if(/vegetable|veggie|carrot/.test(n))return '1F955';if(/snack|popcorn/.test(n))return '1F37F';if(/christmas|holiday|winter/.test(n))return '1F384';if(/limited|artist|master|special/.test(n))return '2B50';return '';}
async function render(){
 const q=$('#searchInput').value.trim().toLowerCase(),filter=$('#filterSelect').value;let html='';
 for(const y of DATA.filter(y=>activeYear==='all'||String(y.year)===String(activeYear))){
  let blocks='';
  for(const s of y.series){
   const items=s.figures.map(f=>{const key=f.id||`${y.year}|${s.name}|${f.name}`;return {name:f.name,key,emoji:s.emoji,image:f.image||'',nickname:saved[key]?.nickname||''}}).filter(a=>(!q||`${a.name} ${a.nickname} ${s.name} ${y.year}`.toLowerCase().includes(q))&&(filter==='all'||(filter==='owned'?isOwned(a.key):!isOwned(a.key))));
   if(!items.length)continue;let own=items.filter(a=>isOwned(a.key)).length;
   let tiles=await Promise.all(items.map(async a=>{let img=await getFigureImage(a);return `<button class="angel-tile ${isOwned(a.key)?'owned':''}" data-key="${encodeURIComponent(a.key)}"><span class="check">${isOwned(a.key)?'✓':'+'}</span>${img?`<img class="figure-photo" src="${img}" alt="${escapeHtml(a.nickname||a.name)}" loading="lazy">`:`<span class="emoji">${a.emoji}</span>`}<span class="angel-name">${escapeHtml(a.nickname||a.name)}</span>${a.nickname?`<span class="angel-original">${escapeHtml(a.name)}</span>`:''}</button>`}));
   const coverKey=`series-cover|${y.year}|${s.name}`,coverBlob=await photoGet(coverKey),coverUrl=coverBlob?URL.createObjectURL(coverBlob):'';
   blocks+=`<section class="series-card"><div class="series-top"><div class="series-cover" style="--cover:${coverColor(y.year)}">${coverUrl?`<img class="series-cover-photo" src="${coverUrl}" alt="${escapeHtml(s.name)} cover">`:openMojiFor(s.name)?`<img class="series-icon" src="https://raw.githubusercontent.com/hfg-gmuend/openmoji/master/color/svg/${openMojiFor(s.name)}.svg" alt="" loading="lazy">`:s.emoji}</div><div class="series-info"><h3>${s.name}</h3><p>${y.year} · ${s.figures.length} figures listed</p><div class="series-progress">${own} / ${items.length} in this view owned<div class="mini-track"><i style="width:${items.length?own/items.length*100:0}%"></i></div></div><a class="series-link" href="${s.officialUrl||OFFICIAL}" target="_blank" rel="noopener">View official listing ↗</a><button class="cover-edit-btn" type="button" data-cover-key="${encodeURIComponent(coverKey)}">${coverUrl?'Change collection photo':'Upload collection photo'} ✧</button>${coverUrl?`<button class="cover-remove-btn" type="button" data-cover-remove="${encodeURIComponent(coverKey)}">Remove photo</button>`:''}</div></div><div class="angel-grid">${tiles.join('')}</div></section>`;
  }
  if(blocks)html+=`<div class="year-heading"><h2>${y.year}</h2><span>little treasures</span></div>${blocks}`;
 }
 $('#collectionList').innerHTML=html||'<div class="empty">No angels found just yet ♡<br>Try another search or filter.</div>';
 $('#collectionList').querySelectorAll('.angel-tile').forEach(b=>b.onclick=()=>openAngel(decodeURIComponent(b.dataset.key)));
 $('#collectionList').querySelectorAll('.cover-edit-btn').forEach(b=>b.onclick=()=>{const input=$('#seriesCoverInput');input.dataset.coverKey=decodeURIComponent(b.dataset.coverKey);input.value='';input.click()});
 $('#collectionList').querySelectorAll('.cover-remove-btn').forEach(b=>b.onclick=async()=>{await photoDelete(decodeURIComponent(b.dataset.coverRemove));render();toast('Collection cover photo removed')});counts();
}
async function syncCatalog(notify=true){
 const remote=(localStorage.getItem(CATALOG_URL_KEY)||'').trim();
 const url=remote||'./catalog.json';
 try{
  const r=await fetch(`${url}${url.includes('?')?'&':'?'}v=${Date.now()}`,{cache:'no-store'});
  if(!r.ok)throw Error(`HTTP ${r.status}`);
  const j=await r.json(); if(!safeCatalog(j))throw Error('The JSON file does not have the expected collections/series/figures structure.');
  localStorage.setItem(CATALOG_CACHE_KEY,JSON.stringify(j)); showCatalog(j,remote?'Synced':'Bundled catalogue');
  if(notify)toast('Catalogue synced ♡'); return true;
 }catch(e){
  const cached=localStorage.getItem(CATALOG_CACHE_KEY);
  if(cached){try{showCatalog(JSON.parse(cached),'Using last synced catalogue');}catch(_){}}
  $('#catalogStatus').textContent=DATA.length?'Offline · showing last saved catalogue':'Catalogue sync unavailable';
  if(notify)toast('Sync failed. Showing last saved catalogue.');
  if(!DATA.length)$('#collectionList').innerHTML='<div class="empty">Could not load catalogue. Check your connection or import a catalogue JSON file.</div>';
  return false;
 }
}
async function loadCatalog(notify=false){return syncCatalog(notify)}
function downloadJson(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$('#manageCatalogBtn').onclick=()=>{$('#catalogUrlInput').value=localStorage.getItem(CATALOG_URL_KEY)||'';$('#catalogDialog').showModal()};
$('#saveCatalogUrlBtn').onclick=async()=>{const u=$('#catalogUrlInput').value.trim();if(u&&!/^https:\/\//i.test(u))return toast('Please enter an HTTPS URL');if(u)localStorage.setItem(CATALOG_URL_KEY,u);else localStorage.removeItem(CATALOG_URL_KEY);await syncCatalog(true)};
$('#syncNowBtn').onclick=()=>syncCatalog(true);
$('#downloadCatalogBtn').onclick=()=>downloadJson({schemaVersion:1,lastUpdated:new Date().toISOString().slice(0,10),source:'Community-maintained Sonny Angel tracker catalogue',totalFigures:allAngels().length,totalSeries:DATA.reduce((n,y)=>n+y.series.length,0),collections:DATA},'catalog.json');
$('#catalogFileInput').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!safeCatalog(j))throw Error('wrong format');localStorage.setItem(CATALOG_CACHE_KEY,JSON.stringify(j));localStorage.removeItem(CATALOG_URL_KEY);$('#catalogUrlInput').value='';showCatalog(j,'Imported catalogue');toast('Catalogue imported ♡')}catch(err){toast('Could not import. Please check the JSON file.')}e.target.value=''};
async function openAngel(k){currentAngel=k;let a=allAngels().find(x=>x.key===k);if(!a)return;$('#dialogSeries').textContent=`${a.year} · ${a.series}`;$('#dialogName').textContent=saved[k]?.nickname||a.name;$('#angelNickname').value=saved[k]?.nickname||'';$('#dialogOriginalName').textContent=saved[k]?.nickname?`Catalogue name: ${a.name}`:'';let img=await getFigureImage(a);$('#dialogArt').innerHTML=img?`<img class="dialog-photo" src="${img}" alt="${a.name}">`:`<span>${a.emoji}</span>`;$('#ownedCheckbox').checked=isOwned(k);$('#angelNote').value=saved[k]?.note||'';$('#dialogStatus').textContent=isOwned(k)?'Already part of your little family ♡':'Waiting to join your collection';$('#photoInput').value='';$('#angelDialog').showModal()}
$('#saveAngel').onclick=()=>{saved[currentAngel]={...(saved[currentAngel]||{}),owned:$('#ownedCheckbox').checked,note:$('#angelNote').value,nickname:$('#angelNickname').value.trim()};persist();$('#angelDialog').close();render();toast($('#ownedCheckbox').checked?'Angel added to your collection ♡':'Updated your checklist')};
$('#photoInput').onchange=async e=>{let f=e.target.files?.[0];if(!f||!currentAngel)return;if(!f.type.startsWith('image/'))return toast('Choose an image file');await photoSet(currentAngel,f);let u=URL.createObjectURL(f);$('#dialogArt').innerHTML=`<img class="dialog-photo" src="${u}" alt="Your figure photo">`;render();toast('Your figure photo was saved ♡')};
$('#removePhoto').onclick=async()=>{if(!currentAngel)return;await photoDelete(currentAngel);let a=allAngels().find(x=>x.key===currentAngel);$('#dialogArt').innerHTML=`<span>${a?.emoji||'♡'}</span>`;render();toast('Custom photo removed')};
$('#seriesCoverInput').onchange=async e=>{const f=e.target.files?.[0],k=e.target.dataset.coverKey;if(!f||!k)return;if(!f.type.startsWith('image/'))return toast('Choose an image file');await photoSet(k,f);render();toast('Collection cover photo saved ♡')};
function loadLetter(){const msg=localStorage.getItem(LETTER_KEY)||'Dear Sophia,\n\nMay your collection always bring you little moments of happiness. Keep choosing the angels that make you smile. Each one is special, just like you.\n\nWith lots of love,\n♡';$('#letterMessage').textContent=msg;$('#letterEditor').value=msg}
$('#openLetterBtn').onclick=()=>{loadLetter();$('#letterEditor').hidden=true;$('#letterDialog').showModal()};
$('#editLetterBtn').onclick=()=>{$('#letterEditor').hidden=false;$('#letterEditor').focus()};
$('#saveLetterBtn').onclick=()=>{localStorage.setItem(LETTER_KEY,$('#letterEditor').value.trim());loadLetter();$('#letterEditor').hidden=true;toast('Message saved for Sophia ♡')};
$('#searchInput').addEventListener('input',render);$('#filterSelect').addEventListener('change',render);
function toast(t){let e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2100)}
$('#surpriseBtn').onclick=()=>{let a=allAngels().filter(x=>!isOwned(x.key));if(a.length)openAngel(a[Math.floor(Math.random()*a.length)].key);else toast('You found them all! ♡')};
$('#refreshBtn').onclick=()=>loadCatalog(true);
$('#backupBtn').onclick=async()=>{let photos={};for(const a of allAngels()){let b=await photoGet(a.key);if(b)photos[a.key]=await new Promise(ok=>{let r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)})}for(const y of DATA)for(const s of y.series){const k=`series-cover|${y.year}|${s.name}`,b=await photoGet(k);if(b)photos[k]=await new Promise(ok=>{let r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)})}let blob=new Blob([JSON.stringify({saved,photos,letter:localStorage.getItem(LETTER_KEY)||'',exportedAt:new Date().toISOString()},null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='my-sonny-angel-backup.json';a.click();URL.revokeObjectURL(u);toast('Backup downloaded ♡')};
(async()=>{try{photoDb=await openDb()}catch(e){}await loadCatalog()})();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
