'use strict';
let tab='home',session=null,selectedUnit=null,grammarPractice=null,sentencePractice=null,clozePractice=null,typingPractice=null,listeningPractice=null,shadowingPractice=null;const $=s=>document.querySelector(s),view=$('#view');
const IMPORT_LIMITS=Object.freeze({
 bytes:5000000,
 customWords:2000,
 customWordJp:200,
 customWordMeaning:2000,
 customWordRomaji:200,
 customWordDeck:80,
 decks:50,
 deckKeys:500,
 mapEntries:5000
});
function closeManagedModal(root,restoreFocus=true){
 if(!root)return;
 if(root._modalController){
  root._modalController.close(restoreFocus);
  return;
 }
 root.remove();
}
function bindModalA11y(root,{initialFocus='',onClose,onKey}={}){
 const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
 const selector='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
 const focusables=()=>[...root.querySelectorAll(selector)].filter(el=>!el.hidden&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none');
 const focus=()=>{
  const first=(initialFocus&&root.querySelector(initialFocus))||focusables()[0]||root;
  if(first===root)root.setAttribute('tabindex','-1');
  first.focus();
 };
 let closed=false;
 const handleKey=e=>{
  if(closed||!root.isConnected)return;
  if(e.key==='Escape'){
   e.preventDefault();
   e.stopImmediatePropagation();
   if(typeof onClose==='function')onClose();
   else closeManagedModal(root);
   return;
  }
  if(e.key==='Tab'){
   e.stopImmediatePropagation();
   const list=focusables();
   if(!list.length){e.preventDefault();root.focus();return}
   const first=list[0],last=list[list.length-1],active=document.activeElement;
   if(e.shiftKey&&(active===first||!root.contains(active))){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&(active===last||!root.contains(active))){e.preventDefault();first.focus()}
   return;
  }
  if(typeof onKey==='function'&&onKey(e)===true)e.stopImmediatePropagation();
 };
 const controller={
  focus,
  close(restoreFocus=true){
   if(closed)return;
   closed=true;
     document.removeEventListener('keydown',handleKey,true);
   root.remove();
   if(restoreFocus&&previous&&previous.isConnected&&typeof previous.focus==='function')previous.focus();
  }
 };
 root._modalController=controller;
 document.addEventListener('keydown',handleKey,true);
 setTimeout(focus,20);
 return controller;
}
function assertImportSize(value,label=tr("ui.4c88b81e4991")){
 const text=typeof value==='string'?value:JSON.stringify(value);
 if(typeof TextEncoder!=='undefined'&&new TextEncoder().encode(text||'').length>IMPORT_LIMITS.bytes){
  throw Error(tr("ui.854727aa41cc", [label], [label]).trim())
 }
}
// IndexedDB-Speicherschicht.
function openDb(){if(_dbP)return _dbP;_dbP=new Promise((resolve,reject)=>{if(!('indexedDB' in window)){idbAvailable=false;reject(Error(tr("ui.fe56f16c0f07")));return}const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(DB_STORE))db.createObjectStore(DB_STORE)};req.onsuccess=()=>resolve(req.result);req.onerror=()=>{idbAvailable=false;reject(req.error||Error(tr("ui.2fcf4c14d482")))}});return _dbP}
function idbGet(k){return openDb().then(db=>new Promise((res,rej)=>{const tx=db.transaction(DB_STORE,'readonly'),r=tx.objectStore(DB_STORE).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
function idbDel(k){return openDb().then(db=>new Promise((res,rej)=>{const tx=db.transaction(DB_STORE,'readwrite'),r=tx.objectStore(DB_STORE).delete(k);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)}))}
const PERSIST_REV_KEY=KEY+'_revision';
let saveQueue=Promise.resolve(),persistenceReady=false,persistenceBlocked=false,persistenceWarned=false,lastPersistedState=null,storageRevision=0,storageChannel=null;
const storageTabId=`${Date.now()}-${Math.random().toString(36).slice(2)}`;
function idbReadState(){return openDb().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readonly'),store=tx.objectStore(DB_STORE),stateReq=store.get(KEY),revisionReq=store.get(PERSIST_REV_KEY);let saved,revision=0;stateReq.onsuccess=()=>{saved=stateReq.result};revisionReq.onsuccess=()=>{revision=Number.isSafeInteger(revisionReq.result)?revisionReq.result:0};tx.oncomplete=()=>resolve({state:saved,revision});tx.onabort=()=>reject(tx.error||Error('IndexedDB state read aborted'))}))}
function idbWriteState(value,includeSnapshot,expectedRevision,deleteSnapshot=false){return openDb().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readwrite'),store=tx.objectStore(DB_STORE),revisionReq=store.get(PERSIST_REV_KEY);let nextRevision=0,stale=false;revisionReq.onsuccess=()=>{const current=Number.isSafeInteger(revisionReq.result)?revisionReq.result:0;if(current!==expectedRevision){stale=true;tx.abort();return}nextRevision=current+1;try{store.put(value,KEY);store.put(nextRevision,PERSIST_REV_KEY);if(deleteSnapshot)store.delete(BACKUP_SNAP_KEY);else if(includeSnapshot)store.put(value,BACKUP_SNAP_KEY)}catch(err){tx.abort();reject(err)}};tx.oncomplete=()=>resolve(nextRevision);tx.onabort=()=>{const err=stale?Object.assign(Error('IndexedDB state changed in another tab'),{code:'STALE_WRITE'}):tx.error||Error('IndexedDB state write aborted');reject(err)}}))}
function statesEqual(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function notifyPersistenceBlocked(err,message){persistenceBlocked=true;if(err)console.warn('IndexedDB persistence blocked:',err);if(!persistenceWarned){persistenceWarned=true;alert(message||tr("ui.0bef37ce9cd6"))}}
function adoptPersistedState(saved,revision){state={...structuredClone(defaults),...structuredClone(saved)};storageRevision=revision;lastPersistedState=structuredClone(state);dirtySinceBackup=true;render()}
function initStorageChannel(){if(!('BroadcastChannel'in window))return;storageChannel=new BroadcastChannel('nihongo-state-v2');storageChannel.onmessage=async event=>{const message=event.data;if(!message||message.type!=='saved'||message.source===storageTabId||!Number.isSafeInteger(message.revision)||message.revision<=storageRevision||persistenceBlocked)return;try{const latest=await idbReadState();if(latest.revision<=storageRevision||!latest.state||typeof latest.state!=='object'||Array.isArray(latest.state))return;if(!statesEqual(state,lastPersistedState)){notifyPersistenceBlocked(null);return}adoptPersistedState(latest.state,latest.revision)}catch(err){notifyPersistenceBlocked(err,tr("ui.2443c5ddd59d"))}}}
function persistStateSnapshot(snapshot,includeSnapshot=false,markDirty=true,deleteSnapshot=false){
 if(markDirty)dirtySinceBackup=true;
 if(!persistenceReady||persistenceBlocked)return Promise.resolve(false);
 const copy=structuredClone(snapshot);
 saveQueue=saveQueue.then(async()=>{
  if(persistenceBlocked)return false;
  try{
   const revision=await idbWriteState(copy,includeSnapshot,storageRevision,deleteSnapshot);
   storageRevision=revision;
   lastPersistedState=copy;
   if(storageChannel){
    try{storageChannel.postMessage({type:'saved',source:storageTabId,revision})}
    catch(err){console.warn('BroadcastChannel save notification failed:',err)}
   }
   return true;
  }catch(err){
   if(err&&err.code==='STALE_WRITE'){
    try{
     const latest=await idbReadState();
     if(latest.state&&statesEqual(copy,latest.state)){
      storageRevision=latest.revision;
      lastPersistedState=structuredClone(latest.state);
      return true;
     }
     if(latest.state&&statesEqual(state,lastPersistedState)){
      adoptPersistedState(latest.state,latest.revision);
      return false;
     }
    }catch(readErr){
     notifyPersistenceBlocked(readErr,tr("ui.7cf8e8732ea3"));
     return false;
    }
    notifyPersistenceBlocked(err,tr("ui.60ed50099984"));
    return false;
   }
   notifyPersistenceBlocked(err,tr("ui.3346159dcdd6"));
   return false;
  }
 });
 return saveQueue;
}
function save(){return persistStateSnapshot(state)}
function backupFilename(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `nihongo-backup-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}.json`}
function buildBackupBlob(){return new Blob([JSON.stringify(state,null,2)],{type:'application/json'})}
function formatBackupDate(iso){if(!iso)return tr("ui.bf1e2a0ed9fc");try{const d=new Date(iso);return d.toLocaleString(isEn()?'en-US':'de-DE',{dateStyle:'medium',timeStyle:'short'})}catch{return iso}}
function downloadBackup(silent=false){try{const blob=buildBackupBlob(),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=backupFilename();a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);dirtySinceBackup=false;const nowIso=new Date().toISOString();state.lastBackupAt=nowIso;if(!silent){state.lastManualBackupAt=nowIso;state.backupRemindSnoozeUntil=''}persistStateSnapshot(state,true,false);if(!silent){const el=$('#backupStatus');if(el)el.innerHTML=`<b>${tr("ui.20e8bc4ba57b")}</b> ${esc(formatBackupDate(state.lastBackupAt))}`;const mEl=$('#manualBackupStatus');if(mEl)mEl.innerHTML=`<b>${tr("ui.d12cbb866f4b")}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}`;const bn=$('#backupRemindBanner');if(bn)bn.remove()}}catch(err){if(!silent)alert(tr("ui.6c9573b97190")+err.message)}}
async function shareOrDownloadBackup(){const blob=buildBackupBlob(),name=backupFilename();try{const file=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Nihongo Backup',text:tr("ui.f188894e3649")});dirtySinceBackup=false;const nowIso=new Date().toISOString();state.lastBackupAt=nowIso;state.lastManualBackupAt=nowIso;state.backupRemindSnoozeUntil='';await persistStateSnapshot(state,true,false);const el=$('#backupStatus');if(el)el.innerHTML=`<b>${tr("ui.20e8bc4ba57b")}</b> ${esc(formatBackupDate(state.lastBackupAt))}`;const mEl=$('#manualBackupStatus');if(mEl)mEl.innerHTML=`<b>${tr("ui.d12cbb866f4b")}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}`;const bn=$('#backupRemindBanner');if(bn)bn.remove();return}}catch(e){if(e&&e.name==='AbortError')return}downloadBackup(false)}
function addDaysKey(n){const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function backupReminderInfo(){
 const limit=Number(state.backupRemindDays??14);
 if(!limit)return{due:false,days:0,never:false};
 const hasProgress=(state.xp||0)>=50||countDone()>=5||(state.customWords||[]).length>0||Object.keys(state.vocabOverrides||{}).length>0;
 if(!hasProgress)return{due:false,days:0,never:false};
 if(state.backupRemindSnoozeUntil&&state.backupRemindSnoozeUntil>today())return{due:false,days:0,never:false};
 const refIso=state.lastManualBackupAt||(state.startDate?state.startDate+'T00:00:00':'');
 if(!refIso)return{due:false,days:0,never:true};
 const ms=Date.parse(refIso);if(!Number.isFinite(ms))return{due:false,days:0,never:!state.lastManualBackupAt};
 const days=Math.max(0,Math.floor((Date.now()-ms)/86400000));
 return{due:days>=limit,days,never:!state.lastManualBackupAt,limit};
}
function renderBackupReminderHtml(){
 const info=backupReminderInfo();
 if(!info.due)return'';
 const msg=info.never
  ?tr("ui.d68361a0258b", [info.days], [info.days])
  :tr("ui.271e791d150c", [info.days], [info.days]);
 return `<section id="backupRemindBanner" class="card" style="border:1.5px solid var(--accent)"><div class="ib-head"><b style="font-size:15px">${tr("ui.79375f549b31")}</b><button id="backupRemindSnooze" type="button" class="ib-x" aria-label="${tr("ui.adf6e4c436aa")}">×</button></div><p class="muted" style="margin:4px 0 10px;font-size:13.5px">${msg}</p><div class="row" style="gap:8px"><button id="backupRemindNow" type="button" class="btn" style="flex:1">${tr("ui.701a46ae52b3")}</button><button id="backupRemindLater" type="button" class="btn secondary">${tr("ui.22c14e98c7e3")}</button></div></section>`;
}
function isValidDateKey(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;
}
function sanitizeGamesCollapsed(value){
 if(!value||typeof value!=='object'||Array.isArray(value))return{};
 const allowed=new Set(['word','speed','puzzle','memory']);
 return Object.fromEntries(Object.entries(value).filter(([key,collapsed])=>allowed.has(key)&&collapsed===true));
}
function validateImportedData(data) {
  if (!data || typeof data !== 'object' || !Number.isFinite(data.xp) ||
      !data.done || typeof data.done !== 'object' || Array.isArray(data.done) ||
      !data.miss || typeof data.miss !== 'object' || Array.isArray(data.miss)) {
    throw Error(tr("ui.f0b9f111670b"))
  }
  assertImportSize(data,tr("ui.a9bc7f3a6609"))
}
function importedRecord(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
}
function safeImportedKey(key,maxLength=160){
 return typeof key==='string'&&key.length>0&&key.length<=maxLength&&
  !['__proto__','prototype','constructor'].includes(key)
}
function importedNumber(value,min=0,max=1000000,fallback=null){
 return Number.isFinite(value)?Math.max(min,Math.min(max,Math.floor(value))):fallback
}
function sanitizeImportedBooleanMap(value,maxEntries=IMPORT_LIMITS.mapEntries){
 const result={};
 for(const [key,enabled] of Object.entries(importedRecord(value)).slice(0,maxEntries)){
  if(enabled===true&&safeImportedKey(key))result[key]=true
 }
 return result
}
function sanitizeImportedWeeks(value){
 const result={};
 for(const [key,candidate] of Object.entries(importedRecord(value)).slice(0,IMPORT_LIMITS.mapEntries)){
  const week=Number(key);
  if(!Number.isInteger(week)||week<1||week>10000||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  const entry={};
  for(const field of ['quiz','listen','write'])if(candidate[field]===true)entry[field]=true;
  result[week]=entry
 }
 return result
}
function sanitizeImportedJournal(value){
 const result={};
 for(const [key,text] of Object.entries(importedRecord(value)).slice(0,IMPORT_LIMITS.mapEntries)){
  const week=Number(key);
  if(Number.isInteger(week)&&week>=1&&week<=10000&&typeof text==='string')result[week]=text.slice(0,15000)
 }
 return result
}
function sanitizeImportedReviewSchedule(value,customIds){
 const result={};
 for(const [key,candidate] of Object.entries(importedRecord(value)).slice(0,IMPORT_LIMITS.mapEntries)){
  const validKey=!!findItem(key)||(key.startsWith('cw->')&&customIds.has(key.slice(4)));
  if(!validKey||!candidate||typeof candidate!=='object'||Array.isArray(candidate)||!isValidDateKey(candidate.due))continue;
  const entry={
   step:importedNumber(candidate.step,0,100,0),
   ease:Number.isFinite(candidate.ease)?Math.max(1.3,Math.min(2.8,candidate.ease)):2.2,
   interval:importedNumber(candidate.interval,1,180,1),
   lapses:importedNumber(candidate.lapses,0,999,0)
  };
  entry.due=candidate.due;
  if(isValidDateKey(candidate.last))entry.last=candidate.last;
  result[key]=entry
 }
 return result
}
function sanitizeImportedExamResults(value){
 const result={};
 const allowed=new Set(['A1','A2',deText("de.6fe47403b272"),deText("de.2b5b9b1b49df")]);
 for(const [level,pct] of Object.entries(importedRecord(value))){
  if(allowed.has(level)&&Number.isFinite(pct))result[level]=Math.max(0,Math.min(100,Math.floor(pct)))
 }
 return result
}
function sanitizeImportedExamDetails(value){
 const result={};
 const allowed=new Set(['A1','A2',deText("de.6fe47403b272"),deText("de.2b5b9b1b49df")]);
 for(const [level,candidate] of Object.entries(importedRecord(value))){
  if(!allowed.has(level)||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  result[level]={
   vocab:importedNumber(candidate.vocab,0,100,0),
   vocabTotal:importedNumber(candidate.vocabTotal,0,100,0),
   listen:importedNumber(candidate.listen,0,100,0),
   listenTotal:importedNumber(candidate.listenTotal,0,100,0),
   read:importedNumber(candidate.read,0,100,0),
   readTotal:importedNumber(candidate.readTotal,0,100,0),
   writeScore:importedNumber(candidate.writeScore,0,100,0),
   pct:importedNumber(candidate.pct,0,100,0),
   passed:candidate.passed===true,
   weakUnits:Array.isArray(candidate.weakUnits)?candidate.weakUnits.filter(id=>safeImportedKey(id,80)).slice(0,20):[],
   date:isValidDateKey(candidate.date)?candidate.date:'',
   timedOut:candidate.timedOut===true
  }
 }
 return result
}
function sanitizeImportedTextMap(value,maxLength=10000,keys=null){
 const result={};
 const allowed=keys?new Set(keys):null;
 for(const [key,text] of Object.entries(importedRecord(value)).slice(0,IMPORT_LIMITS.mapEntries)){
  if((!allowed||allowed.has(key))&&safeImportedKey(key)&&typeof text==='string')result[key]=text.slice(0,maxLength)
 }
 return result
}
function sanitizeImportedWritingDone(value){
 const result={};
 for(const [key,candidate] of Object.entries(importedRecord(value)).slice(0,1000)){
  if(!safeImportedKey(key,80)||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  result[key]={
   text:typeof candidate.text==='string'?candidate.text.slice(0,5000):'',
   score:importedNumber(candidate.score,0,100,0),
   updatedAt:typeof candidate.updatedAt==='string'?candidate.updatedAt.slice(0,40):'',
   xpAwarded:candidate.xpAwarded===true
  }
 }
 return result
}
function sanitizeImportedJournalMeta(value){
 const result={};
 const moods=new Set(['gut','knifflig','motiviert','muede']);
 for(const [key,candidate] of Object.entries(importedRecord(value)).slice(0,IMPORT_LIMITS.mapEntries)){
  const week=Number(key);
  if(!Number.isInteger(week)||week<1||week>10000||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  const entry={};
  if(moods.has(candidate.mood))entry.mood=candidate.mood;
  if(typeof candidate.updatedAt==='string')entry.updatedAt=candidate.updatedAt.slice(0,40);
  result[week]=entry
 }
 return result
}
function sanitizeImportedDailyLog(value){
 const result={};
 for(const [day,candidate] of Object.entries(importedRecord(value)).slice(-90)){
  if(!isValidDateKey(day)||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  result[day]={
   answers:importedNumber(candidate.answers,0,100000,0),
   xp:importedNumber(candidate.xp,0,1000000,0)
  }
 }
 return result
}
function sanitizeImportedWeekActivity(value){
 const result={};
 for(const [key,candidate] of Object.entries(importedRecord(value)).slice(0,5000)){
  const week=Number(key);
  if(!Number.isInteger(week)||week<1||week>10000||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  const entry={};
  for(const kind of ['answers','lessons','dialogues','readings','writings','listenings']){
   if(Number.isFinite(candidate[kind]))entry[kind]=Math.max(0,Math.min(1000000,Math.floor(candidate[kind])))
  }
  result[week]=entry
 }
 return result
}
function sanitizeImportedDailyQuests(value){
 const result={};
 const metrics=new Set(['answers','games','drills','cards','reading','dialogue']);
 const claimedIds=new Set(['ans5','game1','drill1','cards5','read1','dlg1']);
 for(const [day,candidate] of Object.entries(importedRecord(value)).slice(-30)){
  if(!isValidDateKey(day)||!candidate||typeof candidate!=='object'||Array.isArray(candidate))continue;
  const progress={};
  for(const [metric,count] of Object.entries(importedRecord(candidate.progress))){
   if(metrics.has(metric)&&Number.isFinite(count))progress[metric]=Math.max(0,Math.min(10000,Math.floor(count)))
  }
  result[day]={
   progress,
   claimed:Array.isArray(candidate.claimed)?[...new Set(candidate.claimed.filter(id=>claimedIds.has(id)))]:[],
   allClaimed:candidate.allClaimed===true
  }
 }
 return result
}
function sanitizeImportedProgress(data) {
  const done = {};
  for (const unit of units) {
    const words = new Set(unit.items.map(item => item[0]));
    done[unit.id] = Array.isArray(data.done[unit.id]) ?
      [...new Set(data.done[unit.id].filter(word => words.has(word)))] : []
  }
  const miss = {};
  for (const [key, count] of Object.entries(importedRecord(data.miss))) {
    if (findItem(key) && Number.isInteger(count) && count > 0) miss[key] = Math.min(100, count)
  }
  return { done, miss }
}
function sanitizeImportedBookmarks(value) {
  const bookmarks = {};
  for (const [key, enabled] of Object.entries(importedRecord(value)).slice(0, IMPORT_LIMITS.mapEntries)) {
    if (enabled === true && findItem(key)) bookmarks[key] = true
  }
  return bookmarks
}
function sanitizeImportedCustomWords(value) {
  if (!Array.isArray(value)) return [];
  const words=[],seenIds=new Set(),seenPairs=new Set();
  for(const word of value){
   if(!word||typeof word.jp!=='string'||typeof word.de!=='string')continue;
   const jp=word.jp.trim().slice(0,IMPORT_LIMITS.customWordJp);
   const de=word.de.trim().slice(0,IMPORT_LIMITS.customWordMeaning);
   if(!jp||!de)continue;
   const pair=jp+'\0'+de;
   let id=safeImportedKey(word.id,80)?word.id:'cw_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);
   if(seenIds.has(id))id='cw_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);
   if(seenPairs.has(pair))continue;
   words.push({
    id,
    jp,
    de,
    rom:typeof word.rom==='string'?word.rom.trim().slice(0,IMPORT_LIMITS.customWordRomaji):'',
    deck:typeof word.deck==='string'&&word.deck.trim()?word.deck.trim().slice(0,IMPORT_LIMITS.customWordDeck):'Allgemein'
   });
   seenIds.add(id);seenPairs.add(pair);
   if(words.length>=IMPORT_LIMITS.customWords)break
  }
  return words
}
function mergeImportedCustomWords(existing,incoming){
 const before=sanitizeImportedCustomWords(existing);
 const after=sanitizeImportedCustomWords([...before,...incoming.map(word=>({
  id:word&&word.id,
  jp:word&&word.jp,
  de:word&&word.de,
  rom:word&&word.rom,
  deck:word&&word.deck
 }))]);
 return {words:after,added:after.length-before.length}
}
function sanitizeImportedVocabOverrides(value) {
  const overrides = {};
  for (const [key, candidate] of Object.entries(importedRecord(value)).slice(0,2000)) {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate) || !findItem(key)) continue;
    const override = {};
    if (typeof candidate.de === 'string' && candidate.de.trim()) override.de = candidate.de.trim().slice(0, 200);
    if (typeof candidate.en === 'string' && candidate.en.trim()) override.en = candidate.en.trim().slice(0, 200);
    if (typeof candidate.rom === 'string' && candidate.rom.trim()) override.rom = candidate.rom.trim().slice(0, 120);
    if (override.de || override.en || override.rom) {
      override.updatedAt = typeof candidate.updatedAt === 'string' ? candidate.updatedAt : '';
      overrides[key] = override
    }
  }
  return overrides
}
function sanitizeImportedLevels(value) {
  const source = importedRecord(value);
  const levels = {
    A1: source.A1 !== false,
    A2: source.A2 !== false,
    B1: source.B1 !== false,
    B2: source.B2 !== false
  };
  return Object.values(levels).some(Boolean) ? levels : {
    A1: true,
    A2: true,
    B1: true,
    B2: true
  }
}
function sanitizeImportedAppearance(data) {
  const validThemes = ['sakura', 'matcha', 'indigo', 'momiji', 'midnight', 'fuji', 'yuzu', 'torii', 'random'];
  if (data.neonUnlocked) validThemes.push('neon');
  const validHoliday = typeof data.colorTheme === 'string' &&
    JP_HOLIDAYS.some(holiday => holiday.id === data.colorTheme);
  const ownedThemes = validThemes.filter(theme => theme !== 'random');
  const validIcons = ['default', 'pastelPink', 'sakura', 'matcha', 'lavender', 'sky', 'peach', 'midnight', 'theme', 'custom'];
  return {
    colorTheme: validThemes.includes(data.colorTheme) || validHoliday ? data.colorTheme : 'sakura',
    preHolidayTheme: validThemes.includes(data.preHolidayTheme) ? data.preHolidayTheme : '',
    randomThemeDay: typeof data.randomThemeDay === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(data.randomThemeDay) ? data.randomThemeDay : '',
    randomThemeId: ownedThemes.includes(data.randomThemeId) ? data.randomThemeId : '',
    appIcon: validIcons.includes(data.appIcon) ? data.appIcon : 'default',
    appIconColor: typeof data.appIconColor === 'string' &&
      /^#[0-9a-f]{6}$/i.test(data.appIconColor) ? data.appIconColor.toLowerCase() : '#f6bfca',
    seasonFx: ['auto', 'spring', 'summer', 'autumn', 'winter', 'off'].includes(data.seasonFx) ? data.seasonFx : 'auto'
  }
}
function sanitizeImportedGameHighs(value) {
  const gameHighs = { ...defaults.gameHighs };
  for (const key of Object.keys(gameHighs)) {
    if (Number.isFinite(importedRecord(value)[key])) {
      gameHighs[key] = Math.max(0, Math.min(1000000, key === 'match5' ? value[key] : Math.floor(value[key])))
    }
  }
  return gameHighs
}
async function resetRuntimeAfterImport(next) {
  session = null;
  stopGames();
  stopExamTimer();
  exam = null;
  window._reviewSubTab = 'practice';
  state = next;
  invalidateVocabCaches();
  const saved = await save();
  if (!saved) throw Error(tr("ui.1538f5708ab0"));
  render();
  _lastSeason = '';
  syncSeasonFx();
  return true
}
function applyImportedData(data) {
  validateImportedData(data);
  const progress = sanitizeImportedProgress(data);
  const next = {
    ...structuredClone(defaults),
    xp: Math.max(0, Math.min(1000000000, Math.floor(data.xp))),
    done: progress.done,
    miss: progress.miss
  };
  next.startDate = isValidDateKey(data.startDate) ? data.startDate : today();
  next.week = importedNumber(data.week,1,10000,today()===next.startDate?1:Math.max(1,Math.floor((Date.parse(today()+'T00:00:00Z')-Date.parse(next.startDate+'T00:00:00Z'))/604800000)+1));
  next.weeks = sanitizeImportedWeeks(data.weeks);
  next.journal = sanitizeImportedJournal(data.journal);
  next.lessonDone = sanitizeImportedBooleanMap(data.lessonDone);
  next.readDone = sanitizeImportedBooleanMap(data.readDone);
  next.examResults = sanitizeImportedExamResults(data.examResults);
  next.examDetails = sanitizeImportedExamDetails(data.examDetails);
  next.examWriting = sanitizeImportedTextMap(data.examWriting,10000);
  next.dialogDone = sanitizeImportedBooleanMap(data.dialogDone);
  next.listenDone = sanitizeImportedBooleanMap(data.listenDone);
  next.writingDone = sanitizeImportedWritingDone(data.writingDone);
  next.journalMeta = sanitizeImportedJournalMeta(data.journalMeta);
  next.dailyGoal = [10, 20, 30, 50].includes(data.dailyGoal) ? data.dailyGoal : 20;
  next.dailyLog = sanitizeImportedDailyLog(data.dailyLog);
  next.weekActivity = sanitizeImportedWeekActivity(data.weekActivity);
  next.weekBonus = sanitizeImportedBooleanMap(data.weekBonus);
  next.adaptiveDifficulty = data.adaptiveDifficulty !== false;
  next.recentResults = Array.isArray(data.recentResults) ? data.recentResults.slice(-20).map(Boolean) : [];
  next.bookmarks = sanitizeImportedBookmarks(data.bookmarks);
  next.voiceURI = typeof data.voiceURI === 'string' ? data.voiceURI : '';
  next.autoBackupOnLeave = data.autoBackupOnLeave === true;
  next.lastBackupAt = typeof data.lastBackupAt === 'string' ? data.lastBackupAt : '';
  next.lastAutoBackupDay = typeof data.lastAutoBackupDay === 'string' ? data.lastAutoBackupDay : '';
  next.lastManualBackupAt = typeof data.lastManualBackupAt === 'string' ? data.lastManualBackupAt : '';
  next.backupRemindDays = [0, 7, 14, 30].includes(Number(data.backupRemindDays)) ? Number(data.backupRemindDays) : 14;
  next.backupRemindSnoozeUntil = typeof data.backupRemindSnoozeUntil === 'string' ? data.backupRemindSnoozeUntil : '';
  next.customWords = sanitizeImportedCustomWords(data.customWords);
  const customIds=new Set(next.customWords.map(word=>word.id));
  next.reviewSchedule = sanitizeImportedReviewSchedule(data.reviewSchedule,customIds);
  next.vocabOverrides = sanitizeImportedVocabOverrides(data.vocabOverrides);
  next.streakFreezeWeek = typeof data.streakFreezeWeek === 'string' ? data.streakFreezeWeek : '';
  next.imeEnabled = !!data.imeEnabled;
  next.blitzBest = {};
  for (const [key,score] of Object.entries(importedRecord(data.blitzBest))) {
    if (['hira','kata','A1','A2','B1','B2'].includes(key) && Number.isFinite(score)) {
      next.blitzBest[key] = importedNumber(score,0,10000,0)
    }
  }
  next.fontScale = [1, 1.15, 1.3].includes(Number(data.fontScale)) ? Number(data.fontScale) : 1;
  next.highContrast = !!data.highContrast;
  next.kanjiHelp = !!data.kanjiHelp;
  next.uiLang = data.uiLang === 'en' ? 'en' : 'de';
  next.enabledLevels = sanitizeImportedLevels(data.enabledLevels);
  next.tutorialSeen = !!data.tutorialSeen;
  next.neonUnlocked = !!data.neonUnlocked;
  Object.assign(next, sanitizeImportedAppearance(data));
  next.easterEggs = sanitizeImportedBooleanMap(data.easterEggs,50);
  next.holidayAppliedDay = typeof data.holidayAppliedDay === 'string' ? data.holidayAppliedDay : '';
  next.dailyQuests = sanitizeImportedDailyQuests(data.dailyQuests);
  next.gamePool = ['all', 'learned', 'A1', 'A1A2', 'B1', 'B2'].includes(data.gamePool) ? data.gamePool : 'all';
  next.gameHighs = sanitizeImportedGameHighs(data.gameHighs);
  next.installDismissed = !!data.installDismissed;
  next.setupHintDismissed = !!data.setupHintDismissed;
  next.soundFx = data.soundFx !== false;
  next.haptics = data.haptics !== false;
  next.scenarioDone = sanitizeImportedBooleanMap(data.scenarioDone);
  next.customDecks = Array.isArray(data.customDecks) ? data.customDecks.filter(d => d && safeImportedKey(d.id,80) && typeof d.name === 'string' && d.name.trim()).slice(0, IMPORT_LIMITS.decks).map(d => ({
    id: d.id,
    name: d.name.trim().slice(0, 40),
    keys: Array.isArray(d.keys) ? [...new Set(d.keys.filter(k => safeImportedKey(k,120)))].slice(0, IMPORT_LIMITS.deckKeys) : []
  })) : [];
  next.confusions = {};
  if (data.confusions && typeof data.confusions === 'object') {
    let _cn = 0;
    for (const [k, v] of Object.entries(data.confusions)) {
      if (_cn >= 200) break;
      if (typeof k === 'string' && k.includes('|') && Number.isInteger(v) && v > 0) {
        next.confusions[k] = Math.min(999, v);
        _cn++
      }
    }
  }
  next.studyPlans = {};
  if (data.studyPlans && typeof data.studyPlans === 'object') {
    for (const [pid, pv] of Object.entries(importedRecord(data.studyPlans)).slice(0,20)) {
      if (safeImportedKey(pid,80) && pv && typeof pv === 'object' && !Array.isArray(pv)) {
        next.studyPlans[pid] = {
          startedAt: isValidDateKey(pv.startedAt) ? pv.startedAt : today(),
          doneDays: Array.isArray(pv.doneDays) ? [...new Set(pv.doneDays.filter(n => Number.isInteger(n) && n >= 1 && n <= 60))].slice(0,60) : []
        }
      }
    }
  }
  next.signsDone = sanitizeImportedBooleanMap(data.signsDone);
  next.simDone = sanitizeImportedBooleanMap(data.simDone);
  next.flickBest = importedNumber(data.flickBest,0,1000000,0);
  next.vacationMode = !!data.vacationMode;
  next.vacationSince = typeof data.vacationSince === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.vacationSince) ? data.vacationSince : '';
  next.catchupLimit = [0, 10, 20, 30].includes(Number(data.catchupLimit)) ? Number(data.catchupLimit) : 0;
  next.focusSessions = importedNumber(data.focusSessions,0,1000000,0);
  next.homeCompact = data.homeCompact !== false;
  next.autoNext = !!data.autoNext;
  next.reviewSubTab = 'practice';
  next.practiceFavs = Array.isArray(data.practiceFavs) ? [...new Set(data.practiceFavs.filter(x => typeof x === 'string' && x.length > 0 && x.length < 32))].slice(0, 25) : [];
  next.practiceRecent = Array.isArray(data.practiceRecent) ? [...new Set(data.practiceRecent.filter(x => typeof x === 'string' && x.length > 0 && x.length < 32))].slice(0, 6) : [];
  next.practiceCollapsed = {};
  if (data.practiceCollapsed && typeof data.practiceCollapsed === 'object') {
    for (const [k, v] of Object.entries(data.practiceCollapsed))
      if (v && typeof k === 'string' && k.length < 32) next.practiceCollapsed[k] = true
  }
  next.moreCollapsed = {};
  if (data.moreCollapsed && typeof data.moreCollapsed === 'object') {
    for (const [k, v] of Object.entries(data.moreCollapsed))
      if (v && typeof k === 'string' && k.length < 32) next.moreCollapsed[k] = true
  }
  next.reviewCollapsed = {};
  if (data.reviewCollapsed && typeof data.reviewCollapsed === 'object') {
    for (const [k, v] of Object.entries(data.reviewCollapsed))
      if (v && typeof k === 'string' && k.length < 32) next.reviewCollapsed[k] = true
  }
  next.learnCollapsed = {};
  if (data.learnCollapsed && typeof data.learnCollapsed === 'object') {
    for (const [k, v] of Object.entries(data.learnCollapsed))
      if (typeof v === 'boolean' && typeof k === 'string' && k.length < 32) next.learnCollapsed[k] = v
  }
  next.total = importedNumber(data.total,0,1000000000,0);
  next.correct = Number.isFinite(data.correct) ? Math.max(0, Math.min(next.total, Math.floor(data.correct))) : 0;
  next.streak = importedNumber(data.streak,0,100000,0);
  next.lastDay = isValidDateKey(data.lastDay) ? data.lastDay : '';
  if (!next.lastDay) next.streak = 0;
  next.gamesCollapsed = sanitizeGamesCollapsed(data.gamesCollapsed);
  next.bestStreak = Math.max(importedNumber(data.bestStreak,0,100000,0), next.streak);
  next.mode = ['mixed', 'normal', 'reverse', 'listening'].includes(data.mode) ? data.mode : 'mixed';
  next.speed = [0.7, 0.85, 1].includes(data.speed) ? data.speed : 0.85;
  next.dark = !!data.dark;
  next.romaji = !!data.romaji;
  next.difficulty = ['easy', 'normal', 'hard'].includes(data.difficulty) ? data.difficulty : 'normal';
  return resetRuntimeAfterImport(next)
}
function updateNetStatus(){const el=$('#netStatus');if(!el)return;const on=navigator.onLine!==false;el.textContent=tr(on?'shell.online':'shell.offline');el.classList.toggle('offline',!on)}function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function level(){return Math.floor(state.xp/100)+1}function countDone(){let n=0;for(const u of units){const doneSet=new Set(state.done[u.id]||[]);if(!doneSet.size)continue;for(const i of enabledItemIndices(u))if(doneSet.has(u.items[i][0]))n++}return n}function totalItems(){return units.reduce((n,u)=>n+enabledItemIndices(u).length,0)}function today(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}function isoWeekKey(){const d=new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+String(Math.ceil((((t-y)/86400000)+1)/7)).padStart(2,'0')}function activeStreak(){if(!state.streak||!state.lastDay)return 0;const d=today();if(state.lastDay===d)return state.streak;const yDt=new Date();yDt.setDate(yDt.getDate()-1);const y=[yDt.getFullYear(),String(yDt.getMonth()+1).padStart(2,'0'),String(yDt.getDate()).padStart(2,'0')].join('-');if(state.lastDay===y)return state.streak;const y2Dt=new Date();y2Dt.setDate(y2Dt.getDate()-2);const y2=[y2Dt.getFullYear(),String(y2Dt.getMonth()+1).padStart(2,'0'),String(y2Dt.getDate()).padStart(2,'0')].join('-');if(state.lastDay===y2&&state.streakFreezeWeek!==isoWeekKey())return state.streak;return 0}function streak(){const d=today();if(state.lastDay===d){state.bestStreak=Math.max(state.bestStreak||0,state.streak||0);return}const yDt=new Date();yDt.setDate(yDt.getDate()-1);const y=[yDt.getFullYear(),String(yDt.getMonth()+1).padStart(2,'0'),String(yDt.getDate()).padStart(2,'0')].join('-');const y2Dt=new Date();y2Dt.setDate(y2Dt.getDate()-2);const y2=[y2Dt.getFullYear(),String(y2Dt.getMonth()+1).padStart(2,'0'),String(y2Dt.getDate()).padStart(2,'0')].join('-');const wk=isoWeekKey();if(state.lastDay===y){state.streak=(state.streak||0)+1}else if(state.lastDay===y2&&state.streak>0&&state.streakFreezeWeek!==wk){state.streakFreezeWeek=wk;state.streak=(state.streak||0)+1}else{state.streak=1}state.bestStreak=Math.max(state.bestStreak||0,state.streak||0);state.lastDay=d}function rand(a){return [...a].sort(()=>Math.random()-.5)}function progress(n,d){return `<div class="progress"><div style="width:${Math.min(100,Math.round(100*n/Math.max(d,1)))}%"></div></div>`}function startGrammarPractice(){const order=rand(grammarNotes.map((_,i)=>i)).slice(0,Math.min(10,grammarNotes.length));grammarPractice={order,pos:0,correct:0,selected:null,options:null};renderGrammarPractice()}
function renderGrammarPractice(){const p=grammarPractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.198bd8aa5df6")}</span><div style="font-size:48px;margin:14px">${p.correct>=Math.ceil(p.order.length*.8)?'🏆':'💪'}</div><h2>${p.correct} ${tr("ui.575747298c8d")} ${p.order.length} ${tr("ui.98a56f9235e8")}</h2><p>${p.correct>=Math.ceil(p.order.length*.8)?tr("ui.d63a39e4bce5"):tr("ui.9f1af10727d9")}</p><button id="grammarAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="grammarBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.6176c48a036f")}</button></section>`;$('#grammarAgain').onclick=startGrammarPractice;$('#grammarBack').onclick=()=>{grammarPractice=null;render()};return}const index=p.order[p.pos],g=grammarEntry(index);if(!p.options){const distractors=rand(grammarNotes.map((x,i)=>({x,i})).filter(x=>x.i!==index));p.options=rand([index,...distractors.slice(0,3).map(x=>x.i)])}view.innerHTML=`<section class="card"><div class="row"><span class="pill">${tr("ui.57ec0c7aa319")}</span><span class="muted">${tr("ui.290fd74beffe")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${tr("ui.bd3d41f0deb4")}</p><div class="question" lang="ja">${esc(g[2])}</div><div class="answers">${p.options.map(i=>`<button data-grammar-choice="${i}" class="answer ${p.selected!==null?(i===index?'correct':i===p.selected?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(grammarEntry(i)[0])}</button>`).join('')}</div>${p.selected!==null?`<div class="feedback"><b>${p.selected===index?tr("ui.f625096ca0e2"):tr("ui.5cfc9806d5b6")+esc(g[0])}</b><br>${esc(g[1])}<br><small>${esc(g[3])}</small></div><button id="grammarNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="grammarExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;view.querySelectorAll('[data-grammar-choice]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.grammarChoice);const ok=p.selected===index;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderGrammarPractice();scheduleAutoNext(ok,'#grammarNext')});if($('#grammarNext'))$('#grammarNext').onclick=()=>{p.pos++;p.selected=null;p.options=null;renderGrammarPractice()};$('#grammarExit').onclick=()=>{grammarPractice=null;render()}}
const sentenceExercises=[
{level:'A1',prompt:deText("de.67fb7f1b4f3d"),promptEn:enText("en.59ed8b89a12a"),parts:['わたしは','みずを','のみます。']},
{level:'A1',prompt:deText("de.d2f3c5ef3056"),promptEn:enText("en.e61de1522d6f"),parts:['きのう','えいがを','みました。']},
{level:'A1',prompt:deText("de.f4a3a467262b"),promptEn:enText("en.ca9f848c390d"),parts:['ともだちと','えきへ','いきます。']},
{level:'A1',prompt:deText("de.770cc56f1002"),promptEn:enText("en.77e600a3c4fb"),parts:['これは','わたしの','ほんです。']},
{level:'A1',prompt:deText("de.7c529e9146f8"),promptEn:enText("en.7483d0559e03"),parts:['まいにち','しちじに','おきます。']},
{level:'A1',prompt:deText("de.9dc9a4522c6e"),promptEn:enText("en.932fde1d72d7"),parts:['としょかんで','ほんを','よみます。']},
{level:'A1',prompt:deText("de.92fdff55fcae"),promptEn:enText("en.d58f154a36ed"),parts:['この','ぱんは','とても','おいしいです。']},
{level:'A1',prompt:deText("de.37da9f306198"),promptEn:enText("en.df1a1db8ebbb"),parts:['あした','がっこうへ','いきません。']},
{level:'A1',prompt:deText("de.ecfb5fb7ce76"),promptEn:enText("en.c1e975a00b34"),parts:['まいあさ','ぱんを','たべます。']},
{level:'A1',prompt:deText("de.d3a590524715"),promptEn:enText("en.0a680e3fd13f"),parts:['はを','きれいに','みがきます。']},
{level:'A1',prompt:deText("de.156fbc65f1e8"),promptEn:enText("en.0c4d9e315a80"),parts:['はちじに','しごとへ','いきます。']},
{level:'A1',prompt:deText("de.da609ffe0598"),promptEn:enText("en.496b950da89c"),parts:['あさ','こーひーは','のみません。']},
{level:'A1',prompt:deText("de.115bdce62ce4"),promptEn:enText("en.c3b5421412ad"),parts:['きょうは','とても','あついです。']},
{level:'A1',prompt:deText("de.1ba3285da5d4"),promptEn:enText("en.a326da7ea907"),parts:['あしたは','あめが','ふります。']},
{level:'A1',prompt:deText("de.952e18a13486"),promptEn:enText("en.c9f1147a8396"),parts:['こうえんに','はなが','たくさん','あります。']},
{level:'A1',prompt:deText("de.e138228f32a4"),promptEn:enText("en.47f3fbc5d1f1"),parts:['いえに','ねこが','います。']},
{level:'A1',prompt:deText("de.064cb018d369"),promptEn:enText("en.802ff8d50f77"),parts:['すーぱーで','りんごを','かいます。']},
{level:'A1',prompt:deText("de.0d9a1bdcb381"),promptEn:enText("en.6abc5354a1e0"),parts:['といれは','どこ','ですか。']},
{level:'A1',prompt:'Wie viel kostet diese Tasche?',promptEn:enText("en.d3ece2a713b3"),parts:['この','かばんは','いくら','ですか。']},
{level:'A1',prompt:deText("de.48d05119237b"),promptEn:enText("en.dae1c5891221"),parts:['この','みずを','ください。']},
{level:'A1',prompt:deText("de.a43948b0dabb"),promptEn:enText("en.7faf45824768"),parts:['にほんごを','すこし','はなします。']},
{level:'A1',prompt:deText("de.d8e5c7c0a000"),promptEn:enText("en.1d03c3da7a2a"),parts:['えいごは','わかりません。']},
{level:'A1',prompt:deText("de.191d2c5b355f"),promptEn:enText("en.c31b5ea371ba"),parts:['にちようびに','さっかーを','します。']},
{level:'A1',prompt:deText("de.55fd92a93cb6"),promptEn:enText("en.f82f9638bdd4"),parts:['よる','よく','おんがくを','ききます。']},
{level:'A1',prompt:deText("de.4215a1d5c7ef"),promptEn:enText("en.2524ee5b1f09"),parts:['へやは','ちいさいですが','きれいです。']},
{level:'A1',prompt:deText("de.f94d2d3ae7c5"),promptEn:enText("en.37f6ae3f0359"),parts:['ははに','てがみを','かきます。']},
{level:'A1',prompt:deText("de.f331756f007e"),promptEn:enText("en.5bd1c74995bb"),parts:['じゅういちじに','べっどで','ねます。']},
{level:'A1',prompt:deText("de.8e940f4e599e"),promptEn:enText("en.bcf84dc957a2"),parts:['この','ほんは','たかく','ないです。']},
{level:'A1',prompt:deText("de.320ef61cb7ad"),promptEn:enText("en.3998e76f6ac6"),parts:['えいがは','なんじに','はじまりますか。']},
{level:'A1',prompt:deText("de.382b128f673b"),promptEn:enText("en.7e558f329dcf"),parts:['でんしゃで','とうきょうへ','いきます。']},
{level:'A1',prompt:deText("de.9f9f5d4641ab"),promptEn:enText("en.a3d9b6b38691"),parts:['あには','せんせい','です。']},
{level:'A1',prompt:deText("de.86bfeb0357d2"),promptEn:enText("en.4a3e64686027"),parts:['にほんの','りょうりが','すきです。']},
{level:'A1',prompt:deText("de.6a460adde6e1"),promptEn:enText("en.b634638b1c63"),parts:['きょうは','かさを','もっていきます。']},
{level:'A2',prompt:deText("de.fe1b4b483dca"),promptEn:enText("en.203e22dada25"),parts:['あした','あめが','ふったら、','うちに','います。']},
{level:'A2',prompt:deText("de.d53b56781dcd"),promptEn:enText("en.97f910959027"),parts:['ねるまえに','はを','みがきます。']},
{level:'A2',prompt:deText("de.10b1587dacf7"),promptEn:enText("en.fc937268c4b8"),parts:['おんがくを','ききながら','べんきょうします。']},
{level:'A2',prompt:deText("de.b3e5eab5cf4b"),promptEn:enText("en.e1d0753756c9"),parts:['さむくても','さんぽします。']},
{level:'A2',prompt:deText("de.2a7380ae7a41"),promptEn:enText("en.43905583d2ca"),parts:['もう','すこし','ゆっくり','はなして','ください。']},
{level:'A2',prompt:deText("de.d2fc0766a265"),promptEn:enText("en.cf95d2a5ade3"),parts:['ごはんを','たべてから、','さらを','あらいます。']},
{level:'A2',prompt:deText("de.00cd79336f27"),promptEn:enText("en.c4593ab46c25"),parts:['ここで','しゃしんを','とっては','いけません。']},
{level:'A2',prompt:deText("de.7e5bc351cb2d"),promptEn:enText("en.2e3b1b0a1e47"),parts:['ひこうきは','でんしゃより','はやいです。']},
{level:'A2',prompt:deText("de.63e070256503"),promptEn:enText("en.ceb93afc7b21"),parts:['ここに','すわっても','いいですか。']},
{level:'A2',prompt:deText("de.34d35b9db20c"),promptEn:enText("en.606fd03fc900"),parts:['きょうとに','いった','ことが','あります。']},
{level:'A2',prompt:deText("de.ceb5fc338bd7"),promptEn:enText("en.2a300c68be89"),parts:['つかれたので','はやく','ねます。']},
{level:'A2',prompt:deText("de.54285acd9499"),promptEn:enText("en.420b0f6a38fd"),parts:['いっしょに','ひるごはんを','たべませんか。']},
{level:'A2',prompt:deText("de.f972c2135279"),promptEn:enText("en.ac9560aeec3d"),parts:['この','りょうりを','たべて','みます。']},
{level:'A2',prompt:deText("de.f742f9c2564b"),promptEn:enText("en.8b0a633fc1e9"),parts:['ここに','なまえを','かいて','ください。']},
{level:'A2',prompt:deText("de.ce8bc20a8954"),promptEn:enText("en.a2c49043daa5"),parts:['でんしゃに','かばんを','わすれて','しまいました。']},
{level:'A2',prompt:deText("de.50d91de1ab0b"),promptEn:enText("en.0279893cc808"),parts:['しごとの','あとで','かいものに','いきます。']},
{level:'A2',prompt:deText("de.cf210ba51cda"),promptEn:enText("en.88080824049b"),parts:['あたらしい','じゃけっとを','かいたいです。']},
{level:'A2',prompt:deText("de.72ad06d3a73a"),promptEn:enText("en.ea75c1e5387d"),parts:['なつは','はるより','あたたかいです。']},
{level:'A2',prompt:deText("de.ea38605db50d"),promptEn:enText("en.64cb4c4eef20"),parts:['きょうは','こなくても','いいです。']},
{level:'A2',prompt:deText("de.ece4d70c0a5d"),promptEn:enText("en.98cf0243b826"),parts:['ここで','かーどで','はらえますか。']},
{level:'A2',prompt:deText("de.a87e08b9dcf5"),promptEn:enText("en.f2ad12056793"),parts:['あしたの','よる','でんわを','かけます。']},
{level:'A2',prompt:deText("de.04bdd67d7fcc"),promptEn:enText("en.2512763c0240"),parts:['さきに','せきを','よやくして','おきます。']},
{level:'A2',prompt:deText("de.45ca57c7efb2"),promptEn:enText("en.bf8700475e25"),parts:['まどは','もう','あけて','あります。']},
{level:'A2',prompt:deText("de.2d9b0a040305"),promptEn:enText("en.b52018852e58"),parts:['あめだから','ばすに','のります。']},
{level:'A2',prompt:deText("de.c227e0b90ecf"),promptEn:enText("en.3936595edcee"),parts:['こーひーより','おちゃの','ほうが','すきです。']},
{level:'A2',prompt:deText("de.92a2acf36ded"),promptEn:enText("en.c2893b9d1bbb"),parts:['しゅうまつは','もう','よていが','ありますか。']},
{level:'A2',prompt:deText("de.26c45c18cce2"),promptEn:enText("en.5ca7431009b7"),parts:['もうすぐ','ゆきが','ふると','おもいます。']},
{level:'A2',prompt:deText("de.86afefe61cf8"),promptEn:enText("en.87a520d1db30"),parts:['みずを','もう','いっぱい','ください。']},
{level:'A2',prompt:deText("de.d60bb1ef37f5"),promptEn:enText("en.99b4c9550070"),parts:['いえに','かえった','とき、','りょうりしました。']},
{level:'A2',prompt:deText("de.972d384b4445"),promptEn:enText("en.9eff467f8845"),parts:['よめますが、','まだ','よく','はなせません。']},
{level:'A2',prompt:'Mein Freund hat mir dieses Buch geliehen.',promptEn:enText("en.58adbc5ee514"),parts:['ともだちが','この','ほんを','かしてくれました。']},
{level:'A2',prompt:deText("de.dc7c2bf906d6"),promptEn:enText("en.8a28fa1ab97c"),parts:['いちねんまえから','にほんごを','べんきょうして','います。']},
{level:'A2',prompt:deText("de.428f4e17583e"),promptEn:enText("en.20072e95be93"),parts:['えきで','かれを','まちましょう。']},
{level:'B1',prompt:deText("de.4e2ab4319467"),promptEn:enText("en.371f6d5bbd19"),parts:['この ことばについて','せつめいします。']},
{level:'B1',prompt:deText("de.7f99e4e888a1"),promptEn:enText("en.3b44c0c0b552"),parts:['らいねん','にほんへ','いく','つもりです。']},
{level:'B1',prompt:deText("de.c22346b39293"),promptEn:enText("en.695efa67b763"),parts:['せんせいのおかげで','よく','わかりました。']},
{level:'B1',prompt:deText("de.9c974868e7b2"),promptEn:enText("en.6b9e83e52fee"),parts:['はやく','ねた','ほうが','いいです。']},
{level:'B1',prompt:deText("de.cd520e4e21e3"),promptEn:enText("en.b72c1f7668ea"),parts:['かさを','もっていくのを','わすれました。']},
{level:'B1',prompt:deText("de.272c77ec2cdf"),promptEn:enText("en.357a1d9a27a6"),parts:['あしたまでに','この','れぽーとを','ださなければなりません。']},
{level:'B1',prompt:deText("de.01f28d0c7ba4"),promptEn:enText("en.87025012f72d"),parts:['れんしゅう','すれば','するほど','じょうずになります。']},
{level:'B1',prompt:deText("de.3caccb127a13"),promptEn:enText("en.cfcd553117ae"),parts:['あしたは','はれる','らしいです。']},
{level:'B1',prompt:deText("de.112e06a35804"),promptEn:enText("en.80c2e64cd39b"),parts:['じゅうたいの','せいで','おくれて','しまいました。']},
{level:'B1',prompt:deText("de.8613c0267581"),promptEn:enText("en.b9dcb02b8dad"),parts:['まいにち','うんどうする','ように','しています。']},
{level:'B1',prompt:deText("de.0d2a8449adb3"),promptEn:enText("en.31ed6a86332e"),parts:['かれが','ひっこすとは','しんじられません。']},
{level:'B1',prompt:deText("de.56a2ee4908f3"),promptEn:enText("en.2528c22a4c75"),parts:['じかんが','あれば','あいに','いきます。']},
{level:'B1',prompt:deText("de.78e0e0cda14e"),promptEn:enText("en.0046fb8febab"),parts:['もっと','はやく','おきる','ことにしました。']},
{level:'B1',prompt:deText("de.7eab85cb1a3e"),promptEn:enText("en.42029903c46e"),parts:['かいぎは','えんきする','ことに','なりました。']},
{level:'B1',prompt:deText("de.fe1da1219b61"),promptEn:enText("en.0731df8ebcdf"),parts:['まにあうか','どうか','わかりません。']},
{level:'B1',prompt:deText("de.53045efe94a6"),promptEn:enText("en.fa381e84501c"),parts:['そとに','でたとたんに','あめが','ふりました。']},
{level:'B1',prompt:deText("de.f05f5c91854d"),promptEn:enText("en.4812805d3d19"),parts:['あけない','ままで','にもつを','かえしたいです。']},
{level:'B1',prompt:deText("de.c3e5ff358a72"),promptEn:enText("en.5c47a6448d7c"),parts:['でんしゃが','おくれる','かも','しれません。']},
{level:'B1',prompt:deText("de.e8016b44ad97"),promptEn:enText("en.377f12a1e2bd"),parts:['やさいが','きらいな','わけでは','ありません。']},
{level:'B1',prompt:deText("de.04acbc1117a8"),promptEn:enText("en.338bee6313b7"),parts:['いまから','めーるを','かく','ところです。']},
{level:'B1',prompt:deText("de.11df8afb9266"),promptEn:enText("en.dbdb88bd2168"),parts:['ひっこしてから','つうきんが','みじかく','なりました。']},
{level:'B1',prompt:'Falls etwas passiert, sag mir sofort Bescheid.',promptEn:enText("en.3d30418df9b0"),parts:['なにか','あったら','すぐに','れんらくして','ください。']},
{level:'B1',prompt:deText("de.49e0bc31a7de"),promptEn:enText("en.fb649c30c2bd"),parts:['おかいけいは','げんきんで','はらう','つもりです。']},
{level:'B1',prompt:deText("de.e40120d45905"),promptEn:enText("en.9d0f12b80828"),parts:['もう','いちど','かくにんして','いただけますか。']},
{level:'B1',prompt:deText("de.59489f5f52d9"),promptEn:enText("en.9276cd123ade"),parts:['この','みせは','やすいだけでなく','おいしいです。']},
{level:'B1',prompt:deText("de.1ab1c60fe10f"),promptEn:enText("en.fc3b23d260f8"),parts:['りょこうの','まえに','りすとを','つくっておきました。']},
{level:'B1',prompt:deText("de.01ace3aa6132"),promptEn:enText("en.9ab815e85fbb"),parts:['ながく','かんがえた','すえに','このこーすを','えらびました。']},
{level:'B2',prompt:deText("de.87d2fed0085b"),promptEn:enText("en.8ff5484db1f9"),parts:['大雨のため、','電車は','運転を','見合わせました。']},
{level:'B2',prompt:deText("de.eb96b6e833c9"),promptEn:enText("en.c412e05a6e46"),parts:['困難に','にもかかわらず、','彼は','あきらめなかった。']},
{level:'B2',prompt:deText("de.04e19fb2887e"),promptEn:enText("en.8b4321a2419e"),parts:['状況によって、','決定が','変わる','ことがある。']},
{level:'B2',prompt:deText("de.9f767dc7c019"),promptEn:enText("en.47ee83e6765d"),parts:['安い','だけでなく、','品質も','非常に','高い。']},
{level:'B2',prompt:deText("de.3ba49fdc1caf"),promptEn:enText("en.06c1906fc839"),parts:['毎日','十分だけ','読書する','ようにしている。']},
{level:'B2',prompt:deText("de.da25ba9a9996"),promptEn:enText("en.87543aba1e03"),parts:['この店は','もうすぐ','閉店する','そうだ。']},
{level:'B2',prompt:deText("de.82693ecd2afb"),promptEn:enText("en.4f324f7478ff"),parts:['昨年に','比べて、','売上が','大きく','伸びた。']},
{level:'B2',prompt:deText("de.cd30c006edee"),promptEn:enText("en.a91fae2baa74"),parts:['デジタル化に','伴って、','働き方も','変わって','きている。']},
{level:'B2',prompt:deText("de.b1e1babf87b5"),promptEn:enText("en.a995e3a741b0"),parts:['年齢に','かかわらず、','誰でも','参加','できます。']},
{level:'B2',prompt:deText("de.e6de9b899e8f"),promptEn:enText("en.50ab208a96d8"),parts:['データに','基づいて、','計画を','見直しました。']},
{level:'B2',prompt:deText("de.87683218ba74"),promptEn:enText("en.78291444f9e6"),parts:['便利だが、','一方で','費用も','かなり','かかる。']},
{level:'B2',prompt:deText("de.d1b02cff4b1f"),promptEn:enText("en.56937b44edce"),parts:['会議を','忘れたので、','すぐに','謝罪','しました。']},
{level:'B2',prompt:deText("de.9315f3ec5c8e"),promptEn:enText("en.1e3f8bba6618"),parts:['金曜日までに','資料を','作成して','おきます。']},
{level:'B2',prompt:deText("de.5a9d14dbc80f"),promptEn:enText("en.6ac6f967526b"),parts:['事前の','登録なしでは','入場','できません。']},
{level:'B2',prompt:deText("de.b26fd6c47973"),promptEn:enText("en.6a2e5ee4a4d3"),parts:['この方法は','チームにとって','最も','現実的','だ。']},
{level:'B2',prompt:deText("de.a9b150d73957"),promptEn:enText("en.772a3998789c"),parts:['約束した','ものの、','返事が','来なかった。']},
{level:'B2',prompt:deText("de.d9e9a275ef85"),promptEn:enText("en.fdb6bfff6368"),parts:['彼は','在宅勤務をし、','彼女は','子供の','世話をした。']},
{level:'B2',prompt:deText("de.0c157cf199c6"),promptEn:enText("en.012aa8d7fd77"),parts:['日程が','変更になるのは','避けられない','ことだ。']},
{level:'B2',prompt:deText("de.da2707f5851f"),promptEn:enText("en.2ea69cef554b"),parts:['意見を','踏まえて、','アプリを','改善','しています。']},
{level:'B2',prompt:deText("de.c05cb17990f9"),promptEn:enText("en.327944d9981f"),parts:['本日に','限り、','学生は','入場無料','です。']},
{level:'B2',prompt:deText("de.0092fd2c6c2f"),promptEn:enText("en.ce23d539b375"),parts:['議論すれば','するほど、','目標が','明確に','なる。']},
{level:'B2',prompt:deText("de.d338bdc15d52"),promptEn:enText("en.4437ea2c05c9"),parts:['雨天の','場合でも、','祭りは','予定通り','行われる。']},
{level:'B2',prompt:deText("de.809789ae9274"),promptEn:enText("en.90cc8b04bf2e"),parts:['彼は','まだ','契約書を','読んでいない','ようだ。']},
{level:'B2',prompt:deText("de.69e7ea20ee2d"),promptEn:enText("en.f8ffd1c2136a"),parts:['私の','知る限り、','他に','誤りは','ない。']},
{level:'B2',prompt:deText("de.42867cad3739"),promptEn:enText("en.50606d1a52b5"),parts:['予報に','反して、','一日中','晴れて','いた。']},
{level:'B2',prompt:deText("de.4dc26dd7d64c"),promptEn:enText("en.b8aef894c249"),parts:['費用を','抑えるため、','複数の','会社を','比較した。']},
{level:'B2',prompt:deText("de.b1b1e749859e"),promptEn:enText("en.f463c524bba2"),parts:['仕事と','プライベートの','両立が','とても','重要だ。']}
];
let sentenceLevel='';
function startSentencePractice(lvl){if(typeof lvl==='string')sentenceLevel=lvl;const pool=sentenceExercises.map((x,i)=>({x,i})).filter(o=>!sentenceLevel||o.x.level===sentenceLevel).map(o=>o.i);sentencePractice={order:rand(pool).slice(0,Math.min(8,pool.length)),pos:0,correct:0,built:[],answered:null,choices:null};renderSentencePractice()}
function renderSentencePractice(){const p=sentencePractice;if(!p)return;const lvBar=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${['','A1','A2','B1','B2'].map(l=>`<button type="button" class="btn ${sentenceLevel===l?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-sent-lvl="${l}">${l||tr("ui.2ba206ff3be0")}</button>`).join('')}</div>`;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.165680da4e3e")}</span><div style="font-size:48px;margin:14px">${p.correct>=Math.ceil(p.order.length*0.75)?'🏆':'💪'}</div><h2>${p.correct} ${tr("ui.575747298c8d")} ${p.order.length} ${tr("ui.2d0c40107b34")}</h2><p>${p.correct>=Math.ceil(p.order.length*0.75)?tr("ui.a5b633b79a02"):tr("ui.675ea19fc88d")}</p>${lvBar}<button id="sentenceAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="sentenceBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.6176c48a036f")}</button></section>`;view.querySelectorAll('[data-sent-lvl]').forEach(b=>b.onclick=()=>startSentencePractice(b.dataset.sentLvl));$('#sentenceAgain').onclick=()=>startSentencePractice(sentenceLevel);$('#sentenceBack').onclick=()=>{sentencePractice=null;render()};return}const ex=sentenceExercises[p.order[p.pos]],pr=isEn()&&ex.promptEn?ex.promptEn:ex.prompt;if(!p.choices)p.choices=rand(ex.parts.map((_,i)=>i));const builtHtml=p.built.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${p.built.map((idx,pos)=>`<button type="button" class="btn secondary" data-sentence-rm="${pos}" style="min-height:36px;padding:5px 10px;font-size:18px" lang="ja"${p.answered!==null?' disabled':''}>${esc(ex.parts[idx])}${p.answered===null?' ×':''}</button>`).join('')}</div>`:`<span class="muted">${tr("ui.d6691b1acf5c")}</span>`;view.innerHTML=`<section class="card"><div class="row"><span class="pill">🧱 ${tr("ui.e4a5a74227eb")} · ${esc(ex.level||'A1')}</span><span class="muted">${tr("ui.d4615c7f777e")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}${lvBar}<p class="muted" style="text-align:center">${tr("ui.f6f203331135")}</p><div class="feedback" style="text-align:center;font-size:19px"><b>${esc(pr)}</b></div><div class="question" lang="ja" style="font-size:clamp(18px,5vw,26px);min-height:64px;display:flex;align-items:center;justify-content:center">${builtHtml}</div><div class="answers">${p.choices.map(i=>`<button class="answer" data-sentence-token="${i}" ${p.built.includes(i)||p.answered!==null?'disabled':''} lang="ja">${esc(ex.parts[i])}</button>`).join('')}</div><div class="row"><button id="sentenceUndo" class="btn secondary" ${!p.built.length||p.answered!==null?'disabled':''}>${tr("ui.09fb010b6f2d")}</button><button id="sentenceReset" class="btn secondary" ${!p.built.length||p.answered!==null?'disabled':''}>${tr("ui.c611a243690f")}</button></div>${p.answered!==null?`<div class="feedback" role="status">${p.answered?tr("ui.46d4842a80c4"):tr("ui.35a8c9be06f9")+'<span lang="ja">'+esc(ex.parts.join(' '))+'</span>'}<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button id="sentenceSpeak" type="button" class="btn secondary" style="min-height:36px;padding:6px 12px">${tr("ui.911844a24a97")}</button>${mineBtnHtml(ex.parts.join(' '),pr,'')}</div></div><button id="sentenceNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.fb979facbffb")}</button>`:p.built.length===ex.parts.length?`<button id="sentenceCheck" class="btn wide" style="margin-top:12px">${tr("ui.f0d92c5acab9")}</button>`:''}<button id="sentenceExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;bindMineButtons(view);view.querySelectorAll('[data-sent-lvl]').forEach(b=>b.onclick=()=>startSentencePractice(b.dataset.sentLvl));view.querySelectorAll('[data-sentence-token]').forEach(b=>b.onclick=()=>{if(p.answered!==null)return;p.built.push(Number(b.dataset.sentenceToken));renderSentencePractice()});view.querySelectorAll('[data-sentence-rm]').forEach(b=>b.onclick=()=>{if(p.answered!==null)return;p.built.splice(Number(b.dataset.sentenceRm),1);renderSentencePractice()});if($('#sentenceUndo'))$('#sentenceUndo').onclick=()=>{p.built.pop();renderSentencePractice()};if($('#sentenceReset'))$('#sentenceReset').onclick=()=>{p.built=[];renderSentencePractice()};if($('#sentenceCheck'))$('#sentenceCheck').onclick=()=>{p.answered=p.built.every((x,i)=>x===i);state.total++;if(p.answered){p.correct++;state.correct++;state.xp+=10;recordActivity('answers',1,10)}else recordActivity('answers',1,0);playFeedback(p.answered);streak();save();renderSentencePractice()};if($('#sentenceSpeak'))$('#sentenceSpeak').onclick=()=>speakJapanese(ex.parts.join(''));if($('#sentenceNext'))$('#sentenceNext').onclick=()=>{p.pos++;p.built=[];p.answered=null;p.choices=null;renderSentencePractice()};$('#sentenceExit').onclick=()=>{sentencePractice=null;render()}}
function startClozePractice(){clozePractice={order:rand(sentenceExercises.map((_,i)=>i)).slice(0,6),pos:0,correct:0,selected:null,choices:null,hole:null};renderClozePractice()}
function renderClozePractice(){const p=clozePractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.4d9f01e981fe")}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${tr("ui.575747298c8d")} ${p.order.length} ${tr("ui.8cf7f273a191")}</h2><p>${p.correct>=5?tr("ui.b81262a1eb5b"):tr("ui.5cc49594723c")}</p><button id="clozeAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="clozeBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.6176c48a036f")}</button></section>`;$('#clozeAgain').onclick=startClozePractice;$('#clozeBack').onclick=()=>{clozePractice=null;render()};return}const ex=sentenceExercises[p.order[p.pos]],pr=isEn()&&ex.promptEn?ex.promptEn:ex.prompt;if(p.hole===null)p.hole=Math.floor(Math.random()*ex.parts.length);const answer=ex.parts[p.hole];if(!p.choices){const pool=[...new Set(sentenceExercises.flatMap(x=>x.parts).filter(x=>x!==answer))];p.choices=rand([answer,...rand(pool).slice(0,3)])}const prompt=ex.parts.map((x,i)=>i===p.hole?'＿＿＿':x).join(' ');view.innerHTML=`<section class="card"><div class="row"><span class="pill">${tr("ui.3601a54062d8")}</span><span class="muted">${tr("ui.d4615c7f777e")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${tr("ui.06f1d4b4e16a")}</p><div class="feedback" style="text-align:center"><b>${esc(pr)}</b></div><div class="question" lang="ja" style="font-size:clamp(20px,6vw,32px)">${esc(prompt)}</div><div class="answers">${p.choices.map((x,i)=>`<button data-cloze="${i}" class="answer ${p.selected!==null?(x===answer?'correct':i===p.selected?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${p.selected!==null?`<div class="feedback">${p.choices[p.selected]===answer?tr("ui.f625096ca0e2"):tr("ui.d30e83293654")+esc(answer)}</div><button id="clozeNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="clozeExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;view.querySelectorAll('[data-cloze]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.cloze);const ok=p.choices[p.selected]===answer;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderClozePractice()});if($('#clozeNext'))$('#clozeNext').onclick=()=>{p.pos++;p.selected=null;p.choices=null;p.hole=null;renderClozePractice()};$('#clozeExit').onclick=()=>{clozePractice=null;render()}}
function startTypingPractice(){typingPractice={order:rand(grammarNotes.map((_,i)=>i)).slice(0,6),pos:0,correct:0,submitted:null,ok:false};renderTypingPractice()}
function renderTypingPractice(){const p=typingPractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.2b78c133b068")}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${tr("ui.575747298c8d")} ${p.order.length} ${tr("ui.2d0c40107b34")}</h2><p>${p.correct>=5?tr("ui.97a0329e4d6b"):tr("ui.675ea19fc88d")}</p><button id="typingAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="typingBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.6176c48a036f")}</button></section>`;$('#typingAgain').onclick=startTypingPractice;$('#typingBack').onclick=()=>{typingPractice=null;render()};return}const g=grammarEntry(p.order[p.pos]);view.innerHTML=`<section class="card"><div class="row"><span class="pill">${tr("ui.c5424a247c9a")}</span><span class="muted">${tr("ui.d4615c7f777e")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${tr("ui.910586e91a37")}</p><div class="feedback" style="text-align:center"><b>${esc(g[3])}</b></div>${p.submitted===null?`<label for="typingAnswer">${tr("ui.dfe169f0e7bd")}<br><input id="typingAnswer" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;margin-top:8px;font-size:20px" placeholder="ここに入力"></label><button id="typingCheck" class="btn wide">${tr("ui.f0d92c5acab9")}</button>`:`<div class="feedback">${p.ok?tr("ui.46d4842a80c4"):tr("ui.dbe9b08fa4d4")+esc(g[2])}<br><small>${tr("ui.38a6d5289e71")} ${esc(p.submitted)}</small></div><button id="typingNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`}<button id="typingExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;if($('#typingCheck'))$('#typingCheck').onclick=()=>{const value=$('#typingAnswer').value;if(!value.trim())return;p.submitted=value;p.ok=value.replace(/\s+/g,'')===g[2].replace(/\s+/g,'');state.total++;if(p.ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,p.ok?10:0);playFeedback(p.ok);streak();save();renderTypingPractice()};if($('#typingNext'))$('#typingNext').onclick=()=>{p.pos++;p.submitted=null;p.ok=false;renderTypingPractice()};$('#typingExit').onclick=()=>{typingPractice=null;render()}}
function startListeningPractice(){
 const order=rand(grammarNotes.map((_,i)=>i)).slice(0,Math.min(6,grammarNotes.length));
 listeningPractice={order,pos:0,correct:0,selected:null,options:null,heard:false,revealed:false};
 renderListeningPractice();
}
function renderListeningPractice(){
 const p=listeningPractice;if(!p)return;
 if(p.pos>=p.order.length){
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.dbfdbe4feb21")}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${tr("ui.575747298c8d")} ${p.order.length} ${tr("ui.98a56f9235e8")}</h2><p>${p.correct>=5?tr("ui.43af1a975c2e"):tr("ui.c5d393609084")}</p><button id="listeningAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="listeningBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.6176c48a036f")}</button></section>`;
  $('#listeningAgain').onclick=startListeningPractice;
  $('#listeningBack').onclick=()=>{listeningPractice=null;render()};
  return;
 }
 const index=p.order[p.pos],g=grammarEntry(index);
 if(!p.options){
  const pool=rand(grammarNotes.map((x,i)=>({x:grammarEntry(i),i})).filter(x=>x.i!==index&&x.x[3]!==g[3]));
  p.options=rand([{i:index,text:g[3]},...pool.slice(0,3).map(x=>({i:x.i,text:x.x[3]}))]);
 }
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">${tr("ui.4f3f22168f80")}</span><span class="muted">${tr("ui.290fd74beffe")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${tr("ui.f1d86d1272f1")}</p><button id="listeningPlay" class="btn wide">${tr("ui.8f6843ac4b64")}</button>${p.heard&&!p.revealed?`<button id="listeningReveal" class="btn secondary wide" style="margin-top:10px">${tr("ui.1028e0d6697b")}</button>`:''}${p.revealed?`<div class="answers">${p.options.map((x,n)=>`<button data-listening-choice="${n}" class="answer ${p.selected!==null?(x.i===index?'correct':x===p.options[p.selected]?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(x.text)}</button>`).join('')}</div>`:''}${p.selected!==null?`<div class="feedback" role="status">${p.options[p.selected].i===index?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(g[3])}<br><small lang="ja">${esc(g[2])}</small></div><button id="listeningNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="listeningExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.497a6640b788")}</button></section>`;
 $('#listeningPlay').onclick=()=>{speakJapanese(g[2]);p.heard=true;renderListeningPractice()};
 if($('#listeningReveal'))$('#listeningReveal').onclick=()=>{p.revealed=true;renderListeningPractice()};
 view.querySelectorAll('[data-listening-choice]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.listeningChoice);const ok=p.options[p.selected].i===index;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderListeningPractice()});
 if($('#listeningNext'))$('#listeningNext').onclick=()=>{p.pos++;p.selected=null;p.options=null;p.heard=false;p.revealed=false;renderListeningPractice()};
 $('#listeningExit').onclick=()=>{listeningPractice=null;render()};
}

function speechRecCtor(){return window.SpeechRecognition||window.webkitSpeechRecognition||null}
function localSpeechRecognizer(lang='ja-JP'){
 const Ctor=speechRecCtor();
 if(!Ctor)return null;
 try{
  const rec=new Ctor();
  if(!('processLocally' in rec))return null;
  rec.processLocally=true;
  rec.lang=lang;
  return rec;
 }catch{return null}
}
let activeRec=null,activeRecorder=null,activeRecStream=null,activeRecChunks=[];
function stopShadowRecorder(){
 try{if(activeRecorder&&activeRecorder.state!=='inactive')activeRecorder.stop()}catch{}
 activeRecorder=null;
 if(activeRecStream){try{activeRecStream.getTracks().forEach(t=>t.stop())}catch{}activeRecStream=null}
}
function revokeShadowUrl(p){if(p&&p.recUrl){try{URL.revokeObjectURL(p.recUrl)}catch{}p.recUrl=''}}
function stopMic(){if(activeRec){try{activeRec.abort()}catch{}activeRec=null}stopShadowRecorder()}
function normJa(s){return String(s||'').replace(/[\s。、！？「」・.,!?]/g,'')}
function startShadowingPractice(lvl){
 stopMic();
 if(shadowingPractice)revokeShadowUrl(shadowingPractice);
 const lv=typeof lvl==='string'?lvl:'';
 const idxs=grammarNotes.map((g,i)=>({g,i})).filter(o=>!lv||String(o.g[0]||'').includes(lv)).map(o=>o.i);
 const pool=idxs.length?idxs:grammarNotes.map((_,i)=>i);
 shadowingPractice={level:lv,order:rand(pool).slice(0,Math.min(6,pool.length)),pos:0,good:0,played:false,selected:null,micActive:false,micText:'',micMatch:null,micError:'',isRecording:false,recUrl:'',recErr:''};
 renderShadowingPractice();
}
function renderShadowingPractice(){
 const p=shadowingPractice;if(!p)return;
 const backFn=()=>{stopMic();revokeShadowUrl(p);shadowingPractice=null;if(tab==='shadowing')tab='practice';render()};
 if(p.pos>=p.order.length){
  stopMic();
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.d4ce154ca735")}</span><div style="font-size:48px;margin:14px">${p.good>=Math.ceil(p.order.length*0.75)?'🏆':'💪'}</div><h2>${tr("ui.070168199a88", [p.good, p.order.length], [p.good, p.order.length])}</h2><p>${tr("ui.022a306186b9")}</p><button id="shadowAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="shadowBack" class="btn secondary wide" style="margin-top:10px">${tab==='shadowing'?tr("ui.5e88ceabc9bd"):tr("ui.132390788355")}</button></section>`;
  $('#shadowAgain').onclick=()=>startShadowingPractice(p.level);
  $('#shadowBack').onclick=backFn;
  return;
 }
 const g=grammarEntry(p.order[p.pos]),hasLocalSR=!!localSpeechRecognizer();
 view.innerHTML=`${tab==='shadowing'?subBackBtn('practice')+subModeBar([['shadowing',tr("ui.3fa0e98389bb")],['speechCheck',tr("ui.7c0ae6e209ab")]],'shadowing'):''}<section class="card"><div class="row"><span class="pill">${tr("ui.6ea7c6fd96e9")}</span><span class="muted">${tr("ui.d4615c7f777e")} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${tr("ui.f6ba0a81ff0d")}</p><div class="feedback" style="text-align:center"><b>${esc(g[3])}</b></div><div class="row" style="gap:8px;margin:8px 0"><button id="shadowPlay" type="button" class="btn" style="flex:1">🔊 ${tr("ui.audit.original")}</button><button id="shadowSlow" type="button" class="btn secondary" style="flex:1">${tr("ui.b9b15b58c5ea")}</button></div>${p.played?`<div class="question" lang="ja" style="font-size:clamp(20px,6vw,30px)">${esc(g[2])}</div>`:''}<button id="shadowRecBtn" type="button" class="btn ${p.isRecording?'danger':'secondary'} wide" style="margin-top:8px">${p.isRecording?tr("ui.847f12a77c23"):tr("ui.2c03b220575b")}</button>${p.recErr?`<div class="feedback" role="alert">${esc(p.recErr)}</div>`:''}${p.recUrl?`<div class="feedback" style="margin-top:10px"><small class="muted">${tr("ui.7c2feba1a0eb")}</small><audio id="shadowAudio" controls src="${p.recUrl}" style="width:100%;margin-top:6px"></audio><button id="shadowAB" type="button" class="btn secondary wide" style="margin-top:8px">${tr("ui.1132892607d3")}</button></div>`:''}${p.played&&p.selected===null&&hasLocalSR?`<button id="shadowMic" type="button" class="btn secondary wide" style="margin-top:8px">${p.micActive?tr("ui.9570334c30e2"):tr("ui.8caee7b44cbc")}</button>`:''}${p.played&&!hasLocalSR?`<p class="muted" style="font-size:12.5px">${tr("ui.security.localSpeechUnavailable")}</p>`:''}${p.micError?`<div class="feedback" role="alert">${esc(p.micError)}</div>`:''}${p.micText?`<div class="feedback" role="status">${p.micMatch?tr("ui.7dbf91ce509b", [esc(p.micText)], [esc(p.micText)]):tr("ui.7c9bbc62be99", [esc(p.micText)], [esc(p.micText)])}</div>`:''}${p.selected!==null?`<div class="feedback">${p.selected?tr("ui.e5ccb5e2ea54"):tr("ui.91c123b79c56")}</div><button id="shadowNext" class="btn wide">${p.pos===p.order.length-1?tr("ui.f755105bdeae"):tr("ui.fb979facbffb")}</button>`:p.played?`<div class="answers" style="margin-top:10px"><button id="shadowGood" class="answer">${tr("ui.4bc5bad93ac0")}</button><button id="shadowAgainOnce" class="answer">${tr("ui.8a987219c84a")}</button></div>`:''}<button id="shadowExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;
 bindSubModeBar(()=>{revokeShadowUrl(p);shadowingPractice=null});
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopMic();revokeShadowUrl(p);shadowingPractice=null;tab=b.dataset.hubBack;render()});
 $('#shadowPlay').onclick=()=>{speakJapanese(g[2]);if(!p.played){p.played=true;renderShadowingPractice()}};
 $('#shadowSlow').onclick=()=>{speakJapanese(g[2],0.7);if(!p.played){p.played=true;renderShadowingPractice()}};
 $('#shadowRecBtn').onclick=async()=>{
  if(p.isRecording){
   stopShadowRecorder();
   p.isRecording=false;
   return;
  }
  p.recErr='';
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==='undefined'){
   p.recErr=tr("ui.49c6850c2d66");
   renderShadowingPractice();return;
  }
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   activeRecStream=stream;
   activeRecChunks=[];
   const rec=new MediaRecorder(stream);
   activeRecorder=rec;
   rec.ondataavailable=ev=>{if(ev.data&&ev.data.size>0)activeRecChunks.push(ev.data)};
   rec.onstop=()=>{
    const blob=new Blob(activeRecChunks,{type:rec.mimeType||'audio/webm'});
    revokeShadowUrl(p);
    p.recUrl=URL.createObjectURL(blob);
    p.isRecording=false;
    p.played=true;
    if(activeRecStream){try{activeRecStream.getTracks().forEach(t=>t.stop())}catch{}activeRecStream=null}
    activeRecorder=null;
    renderShadowingPractice();
   };
   rec.start();
   p.isRecording=true;
   renderShadowingPractice();
  }catch(err){
   p.recErr=tr("ui.d9c83ac3779f");
   p.isRecording=false;
   renderShadowingPractice();
  }
 };
 if($('#shadowAB'))$('#shadowAB').onclick=()=>{
  const au=$('#shadowAudio');
  if(!au)return;
  au.pause();au.currentTime=0;
  let started=false;
  const playMine=()=>{if(started)return;started=true;au.play().catch(()=>{})};
  speakJapanese(g[2],state.speed||0.85,()=>setTimeout(playMine,250));
 };
 if($('#shadowMic'))$('#shadowMic').onclick=()=>{
  if(p.micActive){stopMic();p.micActive=false;renderShadowingPractice();return}
  stopMic();p.micError='';p.micText='';p.micMatch=null;
  const rec=localSpeechRecognizer();
  if(!rec){p.micError=tr("ui.security.localSpeechUnavailable");renderShadowingPractice();return}
  activeRec=rec;rec.lang='ja-JP';rec.interimResults=false;rec.maxAlternatives=3;p.micActive=true;renderShadowingPractice();
  rec.onresult=e=>{const alts=[];const res=e.results&&e.results[0];if(res){for(let i=0;i<res.length;i++)if(res[i]&&res[i].transcript)alts.push(res[i].transcript)}p.micText=alts[0]||'';const targetNorm=normJa(g[2]);const kj=kanjiMap.get(g[2])||'';const kjNorm=kj?normJa(kj.replace(/\{([^|]+)\|[^}]+\}/g,'$1')):'';p.micMatch=alts.some(a=>{const na=normJa(a);return na&&(na===targetNorm||(kjNorm&&na===kjNorm))});p.micActive=false;activeRec=null;renderShadowingPractice()};
  rec.onerror=e=>{const code=e&&e.error||'unknown';if(code==='aborted'){p.micActive=false;activeRec=null;return}const msgs={'not-allowed':tr("ui.82a8b689ccfc"),'service-not-allowed':tr("ui.82a8b689ccfc"),'no-speech':tr("ui.ebecba0c1bba"),'audio-capture':tr("ui.8404dd0f9331"),'network':tr("ui.3e6dce5b1484")};p.micError=msgs[code]||(tr("ui.a9a866bb9cdc")+' ('+code+').');p.micActive=false;activeRec=null;renderShadowingPractice()};
  rec.onend=()=>{if(p.micActive){p.micActive=false;activeRec=null;renderShadowingPractice()}};
  try{rec.start()}catch(err){p.micError=tr("ui.d729b0e835c6");p.micActive=false;activeRec=null;renderShadowingPractice()}
 };
 if($('#shadowGood'))$('#shadowGood').onclick=()=>{stopMic();p.micActive=false;p.isRecording=false;p.selected=true;p.good++;state.xp+=10;recordActivity('answers',1,10);playFeedback(true);streak();save();renderShadowingPractice()};
 if($('#shadowAgainOnce'))$('#shadowAgainOnce').onclick=()=>{stopMic();p.micActive=false;p.isRecording=false;p.selected=false;renderShadowingPractice()};
 if($('#shadowNext'))$('#shadowNext').onclick=()=>{stopMic();revokeShadowUrl(p);p.pos++;p.played=false;p.selected=null;p.micActive=false;p.isRecording=false;p.micText='';p.micMatch=null;p.micError='';p.recErr='';renderShadowingPractice()};
 $('#shadowExit').onclick=backFn;
}
// Hörverständnis-Aufgaben (A1–B2): [id, level, title, jpText, deTranslation, question, options, correctIndex]
const listeningTasks=[
 ['l_a1_1','A1',deText("de.0de264ae5401"),'おはようございます。いま はちじです。きょうは がっこうへ いきます。',deText("de.00bc9c19edcb"),deText("de.73cd29ded00f"),['Sieben Uhr','Acht Uhr','Neun Uhr','Zehn Uhr'],1],
 ['l_a1_2','A1',deText("de.6ba51535efd7"),'すみません、おちゃを ください。それから、あまい けーきも ひとつ おねがいします。',deText("de.6a35abaa09a8"),deText("de.c0a1d8d77fe1"),['Kaffee',deText("de.f9d96ea6c488"),deText("de.ff826843ffb4"),deText("de.ac2ceb7a01dd")],2],
 ['l_a1_3','A1','Familie','これは わたしの かぞくです。ちちは いしゃです。ははは せんせいです。',deText("de.6a970c974e38"),'Welchen Beruf hat die Mutter?',[deText("de.f2ac44d05d27"),'Lehrkraft',deText("de.92b7ef5258cd"),'Ingenieurin'],1],
 ['l_a2_1','A2','Am Bahnhof','つぎの でんしゃは さんばんせんから でます。とうきょうゆきは じゅうごふんに はっしゃします。',deText("de.a74b501a94b7"),deText("de.56a8756e2662"),['Gleis 1','Gleis 2','Gleis 3','Gleis 4'],2],
 ['l_a2_2','A2','Wochenendplan','あしたは あめかもしれません。ですから、こうえんへ いかないで、いえで えいがを みます。',deText("de.5b45255e9c1b"),'Was macht die Person morgen voraussichtlich?',[deText("de.466995fe641b"),deText("de.180717e92e38"),'Einkaufen fahren','Arbeiten'],1],
 ['l_a2_3','A2',deText("de.60c0db3b519b"),'この あおい かばんは いくらですか。さんぜんえん です。じゃ、それを ください。',deText("de.2735c21864fb"),'Wie viel kostet die blaue Tasche?',['1.000 Yen','2.000 Yen','3.000 Yen','5.000 Yen'],2],
 ['l_b1_1','B1',deText("de.c9aa34486673"),'すみません、あしたの かいぎですが、ごぜん じゅうじから ごご にじに かわりました。しりょうは まえの ひまでに おくってください。',deText("de.2eea0f5e91d0"),deText("de.33eeb6cb39b3"),['10 Uhr vormittags','12 Uhr mittags','14 Uhr nachmittags','16 Uhr nachmittags'],2],
 ['l_b1_2','B1','Arztpraxis','あしたは げつようびですが、びょういんは やすみです。かようびの あさ くじから うけつけを はじめます。',deText("de.df289a2c271c"),deText("de.450520e4b77f"),['Montag um 9 Uhr','Dienstag um 9 Uhr','Dienstag um 14 Uhr','Mittwoch um 8 Uhr'],1],
 ['l_b1_3','B1','Wetterbericht','きょうの ごごは かぜが つよくなり、よるには あめが ふるでしょう。でかける ときは かさを わすれないでください。',deText("de.c09f88fed765"),deText("de.5744b722520e"),['Sonnencreme mitzunehmen','Warme Schuhe anzuziehen',deText("de.776485144a82"),deText("de.9c8be13558d6")],2],
 ['l_b2_1','B2','Unternehmensmeldung','きぎょうの しゅうえきは さくねんに くらべて ぞうかしましたが、ざいりょうひの じょうしょうにより りえきりつは ていかしました。',deText("de.cc832f2a518d"),deText("de.e2c0f12e93fc"),['Wegen geringerer Nachfrage','Wegen steigender Materialkosten','Wegen neuer Steuern','Wegen fehlender Mitarbeiter'],1],
 ['l_b2_2','B2','Energiepolitik','せいふは さいせいかのうえねるぎーの きょうきゅうを かくだいする ほうしんを しめし、たいようこうはつでんと ふうりょくはつでんへの とうしを ふやす よていです。',deText("de.11386a857ed5"),deText("de.4232e6b69047"),['Kohleimporte',deText("de.4ac5c679df79"),'Strompreise','Die Zahl neuer Autobahnen'],1],
 ['l_b2_3','B2','Gesundheitsversorgung','ちいきいりょうの じんざいぶそくを かいぜんするため、びょういんは よぼういがくの けんしゅうと でーたぶんせきの かつようを すすめている。',deText("de.b18de924cefc"),deText("de.8e23b5dfb26e"),[deText("de.71d939aa653d"),deText("de.42127a001915"),deText("de.6c8f590e840c"),deText("de.1b3ff28a3cac")],1]
];
let listeningComp=null;
function startListeningComp(levelFilterVal=''){const en=listeningTasks.filter(t=>isLevelEnabled(t[1])),base=en.length?en:listeningTasks,lv=levelFilterVal&&base.some(t=>t[1]===levelFilterVal)?levelFilterVal:'',pool=base.filter(t=>!lv||t[1]===lv);listeningComp={level:lv,order:rand(pool),pos:0,score:0,played:false,showText:false,selected:null};renderListeningComp()}
function renderListeningComp(){const c=listeningComp;if(!c)return;const en=listeningTasks.filter(t=>isLevelEnabled(t[1])),base=en.length?en:listeningTasks,lvChips=['',...enabledLevelList()],backHtml=tab==='listeningComp'?subBackBtn('practice'):'',bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{listeningComp=null;tab=b.dataset.hubBack;render()});if(c.pos>=c.order.length){view.innerHTML=`${backHtml}<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.7b779a9de403")}</span><div style="font-size:48px;margin:14px">${c.score>=Math.ceil(c.order.length*0.75)?'🏆':'💪'}</div><h2>${c.score} ${tr("ui.575747298c8d")} ${c.order.length} ${tr("ui.f08fd6580a6f")}</h2><p>${tr("ui.6dc2b1cd179f")}</p><div class="row" style="justify-content:center;gap:8px;margin-bottom:12px">${lvChips.map(l=>`<button class="btn ${l===c.level?'':'secondary'}" data-lc-level="${l}">${l||tr("ui.2ba206ff3be0")}</button>`).join('')}</div><button id="lcAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="lcBack" class="btn secondary wide" style="margin-top:10px">${tab==='listeningComp'?tr("ui.5e88ceabc9bd"):tr("ui.6176c48a036f")}</button></section>`;bindBack();view.querySelectorAll('[data-lc-level]').forEach(b=>b.onclick=()=>startListeningComp(b.dataset.lcLevel));$('#lcAgain').onclick=()=>startListeningComp(c.level);$('#lcBack').onclick=()=>{listeningComp=null;if(tab==='listeningComp')tab='practice';render()};return}const t=c.order[c.pos],le=listeningEn(t),lTitle=le?le[0]:t[2],lTrans=le?le[1]:t[4],lQ=le?le[2]:t[5],lOpts=le?le[3]:t[6],doneCount=base.filter(x=>(state.listenDone||{})[x[0]]).length,ok=c.selected===t[7];view.innerHTML=`${backHtml}<section class="card"><div class="row"><span class="pill">🎧 ${esc(t[1])} · ${esc(lTitle)}</span><span class="muted">${c.pos+1}/${c.order.length}</span></div>${progress(c.pos,c.order.length)}<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">${lvChips.map(l=>`<button class="btn ${l===c.level?'':'secondary'}" style="padding:8px 12px;min-height:36px" data-lc-level="${l}">${l||tr("ui.2ba206ff3be0")}</button>`).join('')}</div><p class="muted" style="text-align:center">${tr("ui.05f3879d82a8")} (${doneCount}/${base.length} ${tr("ui.2ad7654cc8ca")})</p><div class="row" style="gap:8px;margin:12px 0"><button id="lcPlay" class="btn" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="lcSlow" class="btn secondary" style="flex:1">${tr("ui.a0b170ff6d72")}</button></div>${c.played&&c.selected===null&&!c.showText?`<button id="lcReveal" class="btn secondary wide" style="margin-bottom:10px">${tr("ui.c4491caabe6c")}</button>`:''}${(c.showText||c.selected!==null)?`<div class="feedback" lang="ja" style="font-size:17px;line-height:1.7">${esc(t[3])}</div>`:''}${c.selected!==null&&t[1]==='B2'?kanjiHelp(t[3],deText("de.2b5b9b1b49df")):c.selected!==null&&t[1]==='B1'?kanjiHelp(t[3],deText("de.6fe47403b272")):''}<h3 style="margin-top:16px">${esc(lQ)}</h3><div class="answers">${lOpts.map((opt,i)=>`<button class="answer ${c.selected!==null?(i===t[7]?'correct':i===c.selected?'wrong':''):''}" data-lc-ans="${i}" ${c.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${c.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.382c2dbfee96"):tr("ui.b039a5cdb932")+esc(lOpts[t[7]])}<br><small>${esc(lTrans)}</small></div><button id="lcNext" class="btn wide">${c.pos===c.order.length-1?tr("ui.f755105bdeae"):tr("ui.19bed252cdef")}</button>`:''}<button id="lcExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;bindBack();view.querySelectorAll('[data-lc-level]').forEach(b=>b.onclick=()=>startListeningComp(b.dataset.lcLevel));$('#lcPlay').onclick=()=>{speakJapanese(t[3]);if(!c.played){c.played=true;renderListeningComp()}};$('#lcSlow').onclick=()=>{speakJapanese(t[3],0.7);if(!c.played){c.played=true;renderListeningComp()}};if($('#lcReveal'))$('#lcReveal').onclick=()=>{c.showText=true;renderListeningComp()};view.querySelectorAll('[data-lc-ans]').forEach(b=>b.onclick=()=>{if(c.selected!==null)return;c.selected=Number(b.dataset.lcAns);const ok=c.selected===t[7];state.total++;if(ok){state.correct++;state.xp+=15;c.score++;state.listenDone=state.listenDone||{};state.listenDone[t[0]]=true;recordActivity('listenings',1,15)}playFeedback(ok);streak();save();renderListeningComp();scheduleAutoNext(ok,'#lcNext')});if($('#lcNext'))$('#lcNext').onclick=()=>{c.pos++;c.played=false;c.showText=false;c.selected=null;renderListeningComp()};$('#lcExit').onclick=()=>{listeningComp=null;if(tab==='listeningComp')tab='practice';render()}}
let grammarQuery='';
function renderGrammar(){if(grammarPractice){renderGrammarPractice();return}if(sentencePractice){renderSentencePractice();return}if(clozePractice){renderClozePractice();return}if(typingPractice){renderTypingPractice();return}if(listeningPractice){renderListeningPractice();return}if(shadowingPractice){renderShadowingPractice();return}if(listeningComp){renderListeningComp();return}const gq=grammarQuery.trim().toLowerCase();const filtered=grammarNotes.map((_,i)=>({i,g:grammarEntry(i)})).filter(({g})=>!gq||(g[0]+' '+g[1]+' '+g[2]+' '+g[3]).toLowerCase().includes(gq));view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.b9e04700d0ce")}</h2><p class="muted">${grammarNotes.length} ${tr("ui.10d1d690c9e6")}</p><button id="grammarStart" class="btn wide">${tr("ui.084e6709b937")}</button><button id="sentenceStart" class="btn secondary wide" style="margin-top:10px">${tr("ui.dbe801843a58")}</button><button id="clozeStart" class="btn secondary wide" style="margin-top:10px">${tr("ui.b9afc667829c")}</button><button id="typingStart" class="btn secondary wide" style="margin-top:10px">${tr("ui.c5424a247c9a")}</button><button id="listeningStart" class="btn secondary wide" style="margin-top:10px">${tr("ui.4f3f22168f80")}</button><button id="listenCompStart" class="btn secondary wide" style="margin-top:10px">${tr("ui.39b8ad0c4746")}</button><input id="grammarSearch" class="cat-search" type="search" value="${esc(grammarQuery)}" placeholder="${tr("ui.0a475d7c0314")}" style="margin-top:12px;margin-bottom:0"></section>${filtered.map(({i,g})=>`<section class="card"><h3>${i+1}. ${esc(g[0])}</h3><p>${esc(g[1])}</p><div class="feedback"><b lang="ja">${esc(g[2])}</b><br><small>${esc(g[3])}</small></div><button class="btn secondary" data-grammar-say="${i}">${tr("ui.ddf514d231f1")}</button></section>`).join('')||`<section class="card empty">${tr("ui.bdb3719aff70")}</section>`}`;$('#grammarStart').onclick=startGrammarPractice;$('#sentenceStart').onclick=startSentencePractice;$('#clozeStart').onclick=startClozePractice;$('#typingStart').onclick=startTypingPractice;$('#listeningStart').onclick=startListeningPractice;$('#listenCompStart').onclick=()=>startListeningComp('');const gs=$('#grammarSearch');if(gs)gs.oninput=e=>{grammarQuery=e.target.value;const pos=gs.selectionStart;renderGrammar();const ns=$('#grammarSearch');if(ns){ns.focus();try{ns.setSelectionRange(pos,pos)}catch{}}};view.querySelectorAll('[data-grammar-say]').forEach(b=>b.onclick=()=>speakJapanese(grammarNotes[Number(b.dataset.grammarSay)][2]))}
// Punkte 40, 41 & 42: Lesezeichen & durchsuchbares Wörterbuch mit Lazy-Index und Paginierung.
function isBookmarked(key){return!!(state.bookmarks||{})[key]}
function toggleBookmark(key){state.bookmarks=state.bookmarks||{};if(state.bookmarks[key])delete state.bookmarks[key];else state.bookmarks[key]=true;save()}
function bookmarkedKeys(){return Object.keys(state.bookmarks||{}).filter(k=>state.bookmarks[k]&&findItem(k))}
function startBookmarkReview(){const keys=bookmarkedKeys();if(!keys.length)return;const picked=rand(keys).slice(0,10);session={pairs:picked.map(findItem).filter(Boolean),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}
let _dictIdx=null,dictQuery='',dictLevel='',dictOnlySaved=false,dictLimit=60;
let _dictIdxLang='';
function dictIndex(){
 if(_dictIdx&&_dictIdxLang===state.uiLang)return _dictIdx;
 const out=[];
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  for(let i=0;i<u.items.length;i++){
   const it=u.items[i],jp=it[0],key=itemId(u,i),de=wordMeaning(u,i),rom=wordRomaji(u,i),edited=hasVocabOverride(key),lvl=wordLevel(u,i);
   const kRaw=lvl==='B2'?b2KanjiRaw(it):(lvl==='B1'?(u.id==='geography'&&jp==='じしん'?'{地震|じしん}':u.id==='health2'&&jp==='はれ'?'{腫|は}れ':B1_KANJI[jp]||''):'');
   const kPlain=kRaw?kRaw.replace(/\{([^|]+)\|[^}]+\}/g,'$1'):'';
   out.push({key,u,i,jp,de,origDe:it[1],rom,origRom:it[2],edited,lvl,kRaw,kPlain,searchStr:(jp+' '+de+' '+it[1]+' '+rom+' '+it[2]+' '+kPlain).toLowerCase()});
  }
 }
 _dictIdx=out;_dictIdxLang=state.uiLang;return _dictIdx;
}
function renderDictionary(){
 const idx=dictIndex(),bmCount=bookmarkedKeys().length,q=dictQuery.trim().toLowerCase();
 const hits=idx.filter(x=>(!dictLevel||x.lvl===dictLevel)&&(!dictOnlySaved||isBookmarked(x.key))&&(!q||x.searchStr.includes(q)));
 const shown=hits.slice(0,dictLimit);
 const magicClass=q==='にじ'?' ee-rainbow':q==='じしん'?' ee-shake':'';
 if(['にじ','じしん','はなび','さくら'].includes(q)&&window._lastDictMagic!==q){
  window._lastDictMagic=q;
  if(q==='はなび')triggerConfetti('firework');
  else if(q==='さくら')triggerConfetti('sakura');
  else if(q==='にじ')triggerRainbowArc();
  else if(q==='じしん')triggerEarthquake();
  unlockEasterEgg('dictMagic',tr("ui.f52f42c6c2f4"));
 }else if(!['にじ','じしん','はなび','さくら'].includes(q)){window._lastDictMagic=''}
 view.innerHTML=`${subBackBtn('more')}<section class="card${magicClass}"><h2>${tr("ui.fe6a58bdc0fa")}</h2><p class="muted">${idx.length} ${tr("ui.a61c4956b8e8")}</p><input id="dictSearch" type="search" placeholder="${tr("ui.2e44d83f43c8")}" value="${esc(dictQuery)}" aria-label="${tr("ui.c1048d541de0")}" style="width:100%;padding:11px 13px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin:6px 0 10px"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${['','A1','A2','B1','B2'].map(lv=>`<button class="btn ${lv===dictLevel?'':'secondary'}" style="padding:7px 11px;min-height:36px" data-dlvl="${lv}" aria-pressed="${lv===dictLevel}">${lv||tr("ui.2ba206ff3be0")}</button>`).join('')}<button class="btn ${dictOnlySaved?'':'secondary'}" style="padding:7px 11px;min-height:36px" id="dictSavedToggle" aria-pressed="${dictOnlySaved}">${tr("ui.ecb6f8b581e9")} (${bmCount})</button></div>${bmCount?`<button id="dictPracticeBm" class="btn secondary wide" style="margin-bottom:10px">🔁 ${tr("ui.069e25e1df85")} (${Math.min(10,bmCount)})</button>`:''}<p class="muted" style="font-size:13px;margin:4px 0 10px">${hits.length} ${tr("ui.7020567c7bd4")}${hits.length>shown.length?` · ${tr("ui.1d1bac483abf")} ${shown.length}`:''}</p>${shown.length?shown.map((x,n)=>{const bm=isBookmarked(x.key),showK=x.kRaw&&(x.lvl==='B2'||(x.lvl==='B1'&&state.kanjiHelp)),ex=exampleMap.get(x.key);return `<div class="feedback" style="margin:8px 0;padding:12px"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:150px"><b lang="ja" style="font-size:17px">${esc(x.jp)}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(x.lvl)}</span>${x.edited?` <span class="pill" style="font-size:11px;padding:2px 7px;background:var(--accent-soft);color:var(--accent)">${tr("ui.fda4ab291ecf")}</span>`:''}${showK?`<div lang="ja" style="font-size:15px;margin-top:2px">${esc(x.kRaw).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')}</div>`:''}${state.romaji?`<small class="muted" style="display:block">${esc(x.rom)}</small>`:''}<div style="margin-top:2px">${esc(x.de)}</div>${ex?`<small class="muted" lang="ja" style="display:block;margin-top:4px">${esc(ex[0])}</small>`:''}${(()=>{const vf=factByJp(x.jp);return vf?`<small style="display:block;margin-top:4px;color:var(--accent)">💡 ${esc(isEn()?vf[5]:vf[4])}</small>`:''})()}<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><a class="ext-pill" href="${ytSearchUrl(x.jp+' 日本語')}" target="_blank" rel="noopener noreferrer">${tr("ui.audit.youtubeShort")}</a><a class="ext-pill" href="${ytmSearchUrl(x.jp+' 歌詞')}" target="_blank" rel="noopener noreferrer">${tr("ui.audit.ytMusicShort")}</a></div></div><div style="display:flex;gap:6px;flex:0 0 auto;flex-wrap:wrap;justify-content:flex-end;max-width:118px"><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dsay="${n}" aria-label="${tr("ui.3f10085c5384")}">🔊</button><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dbm="${n}" aria-label="${tr("ui.d284d8ede14f")}" aria-pressed="${bm}">${bm?'⭐':'☆'}</button><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-ddeck="${n}" aria-label="${tr("ui.95945d85d58e")}">📁</button>${isConjugableWord(x.jp)?`<button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dconj="${n}" aria-label="${tr("ui.889d749749f6")}">📐</button>`:''}<button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dedit="${n}" aria-label="${tr("ui.10885ef98850")}">✏️</button></div></div></div>`}).join(''):`<p class="muted empty">${tr("ui.1a19de4e69b6")}</p>`}${hits.length>shown.length?`<button id="dictMore" class="btn secondary wide" style="margin-top:10px">${tr("ui.12e6dcf22a97")} (${hits.length-shown.length})</button>`:''}</section>`;
 $('#dictSearch').oninput=e=>{dictQuery=e.target.value;dictLimit=60;const pos=e.target.selectionStart;renderDictionary();const ni=$('#dictSearch');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch{}}};
 view.querySelectorAll('[data-dlvl]').forEach(b=>b.onclick=()=>{dictLevel=b.dataset.dlvl;dictLimit=60;renderDictionary()});
 $('#dictSavedToggle').onclick=()=>{dictOnlySaved=!dictOnlySaved;dictLimit=60;renderDictionary()};
 if($('#dictPracticeBm'))$('#dictPracticeBm').onclick=()=>startBookmarkReview();
 if($('#dictMore'))$('#dictMore').onclick=()=>{dictLimit+=60;renderDictionary()};
 view.querySelectorAll('[data-dsay]').forEach(b=>b.onclick=()=>speakJapanese(shown[Number(b.dataset.dsay)].jp));
 view.querySelectorAll('[data-dbm]').forEach(b=>b.onclick=()=>{toggleBookmark(shown[Number(b.dataset.dbm)].key);renderDictionary()});
 view.querySelectorAll('[data-ddeck]').forEach(b=>b.onclick=()=>openDeckPickerModal(shown[Number(b.dataset.ddeck)].key));
 view.querySelectorAll('[data-dconj]').forEach(b=>b.onclick=()=>openConjugatorWith(shown[Number(b.dataset.dconj)].jp));
 view.querySelectorAll('[data-dedit]').forEach(b=>b.onclick=()=>openVocabEditModal(shown[Number(b.dataset.dedit)].key,()=>renderDictionary()));
}
// === Stufe 8 Paket 1: Spezial-Drills (Punkte 49–52) ===
let drillState=null;
function stopDrill(){drillState=null}
// EN-Texte zu den Drill- und Kanji-Tabellen (Schlüssel = deutscher Text)
const PRACTICE_EN={
 "essen": "eat",
 "sehen": "see / watch",
 "aufstehen": "get up",
 "schlafen": "sleep",
 "unterrichten": "teach",
 "vergessen": "forget",
 [deText("de.0fb51f5b765e")]: "open",
 "hinausgehen": "go out",
 "geben": "give",
 "beginnen": "begin",
 [deText("de.bd4a24d2b5e7")]: "think / consider",
 [deText("de.8e68b15258e0")]: "look up / check",
 "schreiben": "write",
 [deText("de.63010cc9b2bd")]: "hear / ask",
 "gehen": "go",
 "schwimmen": "swim",
 "sprechen": "speak",
 "warten": "wait",
 "sterben": "die",
 "rufen": "call",
 "lesen": "read",
 "trinken": "drink",
 "spielen": "play",
 "kaufen": "buy",
 "nehmen": "take",
 "hineingehen": "enter",
 [deText("de.9cf51754d341")]: "give back",
 "wissen": "know",
 "gehen / spazieren": "walk",
 "laufen / rennen": "run",
 "machen / herstellen": "make",
 "benutzen": "use",
 "denken / meinen": "think / believe",
 "verstehen": "understand",
 "bekommen": "receive",
 [deText("de.ad5531e2bc69")]: "stop / stay overnight",
 "enden / fertig werden": "end / finish",
 "stehen / aufstehen": "stand / stand up",
 "tun / machen": "do / make",
 "kommen": "come",
 [deText("de.e088b812980a")]: "big",
 "klein": "small",
 "teuer / hoch": "expensive / high",
 [deText("de.5aed1e03fb2c")]: "cheap",
 [deText("de.1a8bb4a1e4a2")]: "new",
 "lecker": "delicious",
 "kalt": "cold",
 "gut": "good",
 [deText("de.3c132ca08034")]: "hot",
 [deText("de.83b4517bfd5a")]: "fun",
 "schwierig": "difficult",
 [deText("de.dcefae178e69")]: "busy",
 "ruhig": "quiet",
 "praktisch": "convenient",
 "gesund / munter": "healthy / lively",
 [deText("de.2a07539918d4")]: "to like",
 "wichtig / wertvoll": "important / precious",
 [deText("de.f32842cfca11")]: "famous",
 [deText("de.b3d507c7e3c5")]: "open (by itself) / open (something)",
 [deText("de.59d4dc13948f")]: "close (by itself) / close (something)",
 [deText("de.485edca0a1e3")]: "begin / start (something)",
 "enden / beenden": "end / finish (something)",
 "angehen / einschalten": "turn on (by itself) / switch on",
 "ausgehen / ausschalten": "go off / switch off",
 "herauskommen / herausholen": "come out / take out",
 "hineingehen / hineintun": "go in / put in",
 "fallen / fallen lassen": "fall / drop",
 "steigen / heben": "rise / raise",
 "sinken / senken": "go down / lower",
 [deText("de.300338778888")]: "change / change (something)",
 "stehen bleiben / anhalten": "stop / stop (something)",
 "sich bewegen / bewegen": "move / move (something)",
 "kaputtgehen / kaputtmachen": "break / break (something)",
 "geheilt sein / reparieren": "be fixed / repair",
 [deText("de.8ba1ab6b9b3b")]: "be found / find",
 "sich versammeln / sammeln": "gather / collect",
 [deText("de.0cccb8acd9be")]: "increase / increase (something)",
 "abnehmen / reduzieren": "decrease / reduce",
 [deText("de.1a68c25a2b6d")]: "が → intransitive (the door opens by itself).",
 [deText("de.b996f4388a5e")]: "を → transitive (someone closes the window).",
 "が → intransitiv (Besprechung beginnt).": "が → intransitive (the meeting begins).",
 "を → transitiv (Arbeit beenden).": "を → transitive (finish the work).",
 "を → transitiv (Licht einschalten).": "を → transitive (switch on the light).",
 "が → intransitiv (Fernseher geht aus).": "が → intransitive (the TV goes off).",
 "を → transitiv (Buch herausholen).": "を → transitive (take out a book).",
 [deText("de.336b469921e0")]: "に → intransitive (go into the room).",
 "を → transitiv (Handy fallen lassen).": "を → transitive (drop the phone).",
 "が → intransitiv (Preis steigt).": "が → intransitive (the price rises).",
 "を → transitiv (Temperatur senken).": "を → transitive (lower the temperature).",
 [deText("de.5ec315b89297")]: "が → intransitive (the plan changes).",
 "を → transitiv (Auto anhalten).": "を → transitive (stop the car).",
 [deText("de.360e8d68342a")]: "が → intransitive (the machine runs).",
 "が → intransitiv (Stuhl geht kaputt).": "が → intransitive (the chair breaks).",
 "を → transitiv (Uhr reparieren).": "を → transitive (repair the clock).",
 [deText("de.3bf2e12b908d")]: "が → intransitive (the key turns up).",
 [deText("de.3c273881f565")]: "が/で → intransitive (everyone comes together).",
 [deText("de.6cc719c76e71")]: "を → transitive (increase the time).",
 "が → intransitiv (Menge nimmt ab).": "が → intransitive (the amount decreases).",
 [deText("de.f7747f072dc3")]: "heart pounding (excitement/nervousness)",
 "voller Vorfreude": "full of anticipation",
 [deText("de.2f078c7f8390")]: "fluent (language)",
 [deText("de.a608b02272ce")]: "just barely",
 [deText("de.fccd361d3735")]: "sparkling / shiny",
 [deText("de.87dbe9164376")]: "munching happily",
 "faul herumliegen / grollen": "lazing around / rumbling",
 [deText("de.3e844694698b")]: "hectic / busy",
 [deText("de.ef8a13f08f25")]: "smiling warmly",
 "genervt / gereizt": "annoyed / irritated",
 "schwindelig / planlos": "dizzy / aimless",
 [deText("de.36ad1f03f34f")]: "smoothly / effortlessly (reading/speaking)",
 [deText("de.4816b5026f4c")]: "fast asleep",
 "aus Versehen / unachtsam": "by mistake / carelessly",
 "ordentlich / fest": "properly / firmly",
 [deText("de.78d9ccc5de93")]: "leisurely / relaxed",
 [deText("de.d16d88be24a6")]: "surprised / startled",
 [deText("de.9767983df27f")]: "clearly",
 "genau passend": "just right / a perfect fit",
 "erfrischt / befreit": "refreshed / relieved",
 [deText("de.a726515ce5d8")]: "pouring (rain)",
 "wau wau (Hundegebell)": "woof woof (dog barking)",
 "miau (Katze)": "meow (cat)",
 [deText("de.0771c8fa8bd8")]: "steadily / more and more",
 [deText("de.9e5c1632f8c0")]: "chopsticks",
 "Regen": "rain",
 "Gott": "god",
 "Auster": "oyster",
 "Lachs (しゃけ)": "salmon (しゃけ)",
 "Wolke": "cloud",
 "Blume": "flower",
 [deText("de.611899e12d0e")]: "hot (weather)",
 "schneiden": "to cut",
 [deText("de.7568444764fb")]: "to return",
 [deText("de.a7e45d6daa63")]: "now",
 "Morgen": "morning",
 "Wille / Absicht": "will / intention",
 "Meer": "sea",
 "Vogel": "bird",
 "fallen (Regen)": "to fall (rain)",
 "Herbst": "autumn",
 [deText("de.c9f9b402481f")]: "bridge",
 "Bonbon": "candy",
 "Papier / Haar": "paper / hair",
 "Kaki-Frucht": "persimmon",
 "Sake / Alkohol": "sake / alcohol",
 "Spinne": "spider",
 "Nase": "nose",
 "dick (Buch)": "thick (book)",
 "anziehen": "to put on (clothes)",
 "Frosch": "frog",
 "Wohnzimmer": "living room",
 "Hanf / Leinen": "hemp / linen",
 "Stein": "stone",
 "Eiter": "pus",
 "Torii-Tor (Region)": "torii gate (regional)",
 "Chrysantheme": "chrysanthemum",
 [deText("de.3f0d79ab7550")]: "to shake / wave",
 "Leere / freier Platz": "empty / free space",
 [deText("de.6fb28ed56126")]: "はし (H-L) = chopsticks · はし (L-H) = bridge.",
 "あめ (H-T) = Regen · あめ (T-H) = Bonbon.": "あめ (H-L) = rain · あめ (L-H) = candy.",
 "かみ (H-T) = Gott · かみ (T-H) = Papier/Haar.": "かみ (H-L) = god · かみ (L-H) = paper/hair.",
 "かき (H-T) = Auster · かき (T-H) = Kaki.": "かき (H-L) = oyster · かき (L-H) = persimmon.",
 "さけ (H-T) = Lachs · さけ (T-H) = Sake/Alkohol.": "さけ (H-L) = salmon · さけ (L-H) = sake/alcohol.",
 "くも (H-T) = Wolke · くも (T-H) = Spinne.": "くも (H-L) = cloud · くも (L-H) = spider.",
 [deText("de.3154abb83970")]: "はな (L-H, particle drops) = flower · はな (heiban) = nose.",
 [deText("de.1709b67beb01")]: "あつい (L-H-L) = hot · あつい (L-H-H) = thick.",
 "きる (H-T) = schneiden · きる (T-H) = anziehen.": "きる (H-L) = cut · きる (L-H) = put on.",
 [deText("de.877c9020343b")]: "かえる (H-L-L) = return · かえる (L-H-H) = frog.",
 [deText("de.561b471a5d5d")]: "いま (H-L) = now · いま (L-H) = living room.",
 "あさ (H-T) = Morgen · あさ (T-H) = Hanf/Leinen.": "あさ (H-L) = morning · あさ (L-H) = hemp/linen.",
 "いし (H-T) = Wille · いし (T-H) = Stein.": "いし (H-L) = will · いし (L-H) = stone.",
 "うみ (H-T) = Meer · うみ (T-H) = Eiter.": "うみ (H-L) = sea · うみ (L-H) = pus.",
 "とり (T-H) = Vogel · とり (H-T) = regional/Sonderfall.": "とり (L-H) = bird · とり (H-L) = regional/special case.",
 [deText("de.33da23b76489")]: "きく (L-H) = hear · きく (H-L) = chrysanthemum.",
 [deText("de.248734dbe6d2")]: "ふる (H-L) = fall (rain) · ふる (L-H) = shake.",
 [deText("de.96e47f4c863b")]: "あき (H-L) = autumn · あき (L-H) = gap/vacancy.",
 [deText("de.97790fac6945")]: "は marks the topic of the sentence.",
 [deText("de.d4786364bcda")]: "を marks the direct object of an action.",
 [deText("de.300469b8307a")]: "が marks the subject with います/あります.",
 "へ zeigt die Richtung einer Bewegung an.": "へ shows the direction of a movement.",
 [deText("de.9c845f0eb657")]: "の links nouns (possession).",
 "も bedeutet „auch“.": "も means “also”.",
 [deText("de.3fe49e1093da")]: "で marks the place of an active action.",
 [deText("de.09992cf94028")]: "に marks a fixed point in time.",
 [deText("de.a472491404ec")]: "と means “with” (company/partner).",
 [deText("de.b2aadd4233ba")]: "から marks the starting point (“from”).",
 [deText("de.c80c001233a1")]: "まで marks the goal/end (“to, until”).",
 [deText("de.4619bf643362")]: "で names the means of transport or tool.",
 [deText("de.521cfa71dfe7")]: "With あります, the existing thing takes が.",
 [deText("de.98936b51a9fe")]: "With わかります, what is understood takes が.",
 [deText("de.e42a59fc00ea")]: "With すき/きらい, the thing liked takes が.",
 [deText("de.ce6dcca4a1a1")]: "に marks the destination of いく/くる/かえる.",
 [deText("de.da6fc60a1e35")]: "With のる (board), the vehicle takes に.",
 [deText("de.401f9f6cc000")]: "で marks the place of getting off here (or から for the vehicle).",
 [deText("de.fd557ef56528")]: "に marks the recipient when giving (あげる).",
 [deText("de.81cc03b0c66d")]: "から/に marks the source when receiving (もらう).",
 "より bildet Vergleiche („als“).": "より forms comparisons (“than”).",
 [deText("de.3f51b6397a73")]: "を marks the direct object (watch a film).",
 "Bei Naturerscheinungen wie あめが ふる steht が.": "Natural phenomena such as あめが ふる take が.",
 [deText("de.7a540541710e")]: "With すむ (live), the place of residence takes に.",
 [deText("de.de6631937745")]: "に marks the exact starting time.",
 [deText("de.ec4015943bc7")]: "で names the place of the action (“photographed in Tokyo”).",
 [deText("de.e0d36e5e99d0")]: "までに means “by … at the latest”.",
 [deText("de.1977444cf865")]: "に places the event in time.",
 [deText("de.16794fba6ae5")]: "With いく, the destination takes に or へ.",
 [deText("de.8b985911e423")]: "を marks the direct object of つたえる.",
 [deText("de.add97b306120")]: "4:00 in Japanese",
 [deText("de.803e4910b602")]: "7:00 in Japanese",
 [deText("de.e57c6f540489")]: "9:00 in Japanese",
 [deText("de.f7cf09fecb0e")]: "8:30 in Japanese",
 [deText("de.6fdd4c075307")]: "10 minutes in Japanese",
 [deText("de.950f86c537b5")]: "The 1st day of the month",
 [deText("de.6f74bc511b20")]: "The 2nd day of the month",
 [deText("de.eec67a099244")]: "The 3rd day of the month",
 [deText("de.411a15f25377")]: "The 4th day of the month",
 [deText("de.06b564c50214")]: "The 8th day of the month",
 [deText("de.6633a45880e1")]: "The 10th day of the month",
 [deText("de.cb4dcce766f6")]: "The 20th day of the month",
 "300 Yen": "300 yen",
 "600 Yen": "600 yen",
 "800 Yen": "800 yen",
 "3.000 Yen": "3,000 yen",
 "8.000 Yen": "8,000 yen",
 "1 Person": "1 person",
 "2 Personen": "2 people",
 "4 Personen": "4 people",
 "1 langes Objekt (Stift/Flasche)": "1 long object (pen/bottle)",
 "3 lange Objekte (Stifte/Flaschen)": "3 long objects (pens/bottles)",
 "1 flaches Objekt (Papier/Hemd)": "1 flat object (paper/shirt)",
 "1 kleines Tier (Katze/Hund)": "1 small animal (cat/dog)",
 "3 kleine Tiere": "3 small animals",
 "2 Maschinen / Autos": "2 machines / cars",
 [deText("de.e6a2d3309a30")]: "3 books",
 "5 Dinge (allgemein)": "5 things (general)",
 "9 Dinge (allgemein)": "9 things (general)",
 [deText("de.ac025a8a67e0")]: "4 o'clock is irregular: よじ (not よんじ).",
 [deText("de.5b10f28c1250")]: "しちじ is the standard form for 7 o'clock.",
 [deText("de.c0de1d6b9596")]: "9 o'clock is irregular: くじ.",
 [deText("de.98c6fc2eb303")]: "“half past” a full hour is はん.",
 [deText("de.731b72bbb342")]: "10 minutes has the sound change to っぷん.",
 [deText("de.c451d8325443")]: "The 1st of the month is ついたち (いちにち = a duration of 1 day).",
 [deText("de.832d5828e4bc")]: "The 2nd is irregular: ふつか.",
 [deText("de.d8f12ea57080")]: "The 3rd is みっか.",
 [deText("de.dc1a67a65fbd")]: "The 4th is よっか (don't confuse it with ようか = 8th!).",
 [deText("de.6feac69967ae")]: "The 8th is ようか.",
 [deText("de.218ee5d08b22")]: "The 10th is とおか.",
 [deText("de.dddce034a701")]: "The 20th is irregular: はつか.",
 [deText("de.fbae9c6e6efa")]: "At 300, ひゃく changes to びゃく.",
 [deText("de.abf9aadea3a9")]: "600 becomes ろっぴゃくえん.",
 [deText("de.21ec9b5bb12b")]: "800 becomes はっぴゃくえん.",
 [deText("de.a129db1046e6")]: "At 3,000, せん changes to ぜん.",
 [deText("de.252f2f7ca358")]: "8,000 becomes はっせんえん.",
 "1 Person = ひとり, 2 Personen = ふたり.": "1 person = ひとり, 2 people = ふたり.",
 [deText("de.fe52c6be419a")]: "2 people is irregular: ふたり.",
 [deText("de.b5ca5a8baf4a")]: "4 people is よにん.",
 [deText("de.c4ab348bd49b")]: "ほん changes to っぽん after 1/6/8/10.",
 [deText("de.93920ea68869")]: "After 3, ほん changes to ぼん.",
 [deText("de.6d6d7d0bbb79")]: "まい counts flat things without sound changes.",
 [deText("de.effed44374a2")]: "ひき changes to っぴき after 1/6/8/10.",
 [deText("de.e1080cf071c2")]: "After 3, ひき changes to びき.",
 [deText("de.4ffb2bc9452f")]: "だい counts machines, vehicles and devices.",
 [deText("de.bcf9bcbad09a")]: "さつ counts bound books and notebooks.",
 "Die allgemeine Reihe: ひとつ, ふたつ, みっつ, よっつ, いつつ.": "The general series: ひとつ, ふたつ, みっつ, よっつ, いつつ.",
 [deText("de.328645526d02")]: "9 things in the general series is ここのつ.",
 "Uhrzeit": "Time",
 "Datum": "Date",
 [deText("de.a221a020f826")]: "Counter",
 "いく (gehen)": "いく (to go)",
 "くる (kommen)": "くる (to come)",
 "いる (sein)": "いる (to be)",
 "たべる (essen)": "たべる (to eat)",
 "のむ (trinken)": "のむ (to drink)",
 "みる (sehen)": "みる (to see)",
 "いう (sagen)": "いう (to say)",
 "する (tun)": "する (to do)",
 "しる (wissen)": "しる (to know)",
 "きく (fragen)": "きく (to ask)",
 "あう (treffen)": "あう (to meet)",
 "あげる (geben)": "あげる (to give)",
 "もらう (bekommen)": "もらう (to receive)",
 "くれる (mir geben)": "くれる (to give me)",
 "まつ (warten)": "まつ (to wait)",
 "よむ (lesen)": "よむ (to read)",
 [deText("de.7eb9cef98a47")]: "尊敬語 for others: いらっしゃる, 謙譲語 for yourself: まいる.",
 [deText("de.027dd187d91e")]: "いらっしゃる and まいる also mean “to come”.",
 [deText("de.aa08dda2eded")]: "おる is the humble form of “to be”.",
 [deText("de.19203a175126")]: "いただきます is the humble form of たべる/のむ.",
 [deText("de.6fe136d8e6f5")]: "Same for eating and drinking: めしあがる / いただく.",
 "はいけんする = „bescheiden anschauen“ (z. B. Unterlagen).": "はいけんする = “to look humbly” (e.g. at documents).",
 [deText("de.067b48acdc77")]: "もうします is used e.g. when introducing yourself: やまだと もうします.",
 [deText("de.89fa206645e0")]: "いたします = humble form for your own actions.",
 [deText("de.31a39ed790d9")]: "Polite “I don't know”: ぞんじません / しりません.",
 [deText("de.4cb93e2673e6")]: "うかがう means humbly “to ask” or “to visit”.",
 [deText("de.d58ffe499abe")]: "おめにかかる = “to have the honour of meeting someone”.",
 [deText("de.95fe8ad88220")]: "おあげになる honors the giver without changing あげる's direction. さしあげる = humbly giving upward.",
 "さしあげる = bescheiden nach oben geben.": "さしあげる = humbly giving to someone higher.",
 [deText("de.126d3090d749")]: "いただく is the polite form of もらう.",
 [deText("de.3dd9d3cc07fd")]: "くださる shows respect towards the giver.",
 "Typische Formel: しばらく おまちください.": "Typical phrase: しばらく おまちください.",
 [deText("de.f8a0447f3e2a")]: "はいけんする is also often used for letters/reports.",
 [deText("de.c0fd7779725b")]: "人 (person) + 木 (tree) → a person rests against a tree.",
 [deText("de.31de08f0b18c")]: "日 (sun) + 月 (moon) → sun and moon together make it bright.",
 [deText("de.cacfe1d33627")]: "門 (gate) + 耳 (ear) → listening with an ear at the gate / to hear.",
 [deText("de.0c6807343916")]: "田 (rice field) + 力 (power) → strength in the rice field.",
 [deText("de.9ab560168a6b")]: "女 (woman) + 子 (child) → a mother loves her child → to like.",
 [deText("de.aa05be8cf4c0")]: "人 (person) + 言 (word) → standing by one's words → to trust.",
 [deText("de.e764f2060157")]: "田 (field/head) + 心 (heart) → thoughts in the heart → to think.",
 [deText("de.a06ce5257f03")]: "雨 (rain) + 申 (lightning) → rain cloud with lightning → electricity.",
 [deText("de.72f6a0c0961c")]: "馬 (horse) + 尺 (measure) → former post station for horses → station.",
 "人 (Person) + 動 (bewegen) → Mensch in Bewegung → arbeiten.": "人 (person) + 動 (move) → a person in motion → to work.",
 [deText("de.143a2fe2bfa9")]: "木 + 木 → two trees = a grove.",
 [deText("de.f18183aa063e")]: "木 + 木 + 木 → three trees = a dense forest.",
 "目 (Auge) + 儿 (Beine) → Laufendes Auge → sehen.": "目 (eye) + 儿 (legs) → a walking eye → to see.",
 [deText("de.347cd7e4b72e")]: "口 (mouth) + sound waves → to speak / word.",
 [deText("de.fea6b097e61e")]: "言 (word) + 吾 (I / five mouths) → language.",
 [deText("de.b5af7cb58ae9")]: "言 (word) + 売 (sell) → reading words aloud.",
 [deText("de.492a52a9ecc5")]: "A hand holds a brush over paper → to write.",
 [deText("de.a8432087b022")]: "言 (word) + 舌 (tongue) → forming words with the tongue → to talk.",
 [deText("de.b6c280a1fe58")]: "網 (net) + 貝 (shell/money) → gathering with money → to buy.",
 "士 + 買-Unterteil → Waren anbieten → verkaufen.": "士 + lower part of 買 → offering goods → to sell.",
 "Dach + 良 (gut) → Gut essen.": "Roof + 良 (good) → eating well.",
 "食-Radikal + 欠 (Mund weit offen) → trinken.": "食 radical + 欠 (mouth wide open) → to drink.",
 [deText("de.a11650e8e00e")]: "A cart with wheels seen from above → car / vehicle.",
 [deText("de.7bc54eb05481")]: "Two door wings → gate.",
 "門 (Tor) + 日 (Sonne) → Licht scheint durchs Tor → Zwischenraum / Zeit.": "門 (gate) + 日 (sun) → light shines through the gate → gap / time.",
 [deText("de.02a71bf29d20")]: "日 (sun) + 寺 (temple) → the temple bell on the hour → time.",
 [deText("de.a2cd4463feb8")]: "A roof over a moment → now.",
 "Beine voran → vorher / voraus.": "Legs ahead → before / ahead.",
 [deText("de.f49dfd12aaf5")]: "A plant sprouting from the earth → life / born.",
 [deText("de.a0753780bc83")]: "A child (子) under a roof studying → to learn / school.",
 "木 (Holz) + 交 (Kreuzung) → Ort des Austauschs → Schule.": "木 (wood) + 交 (crossing) → a place of exchange → school.",
 [deText("de.d91488124d2e")]: "Two hands reaching out → friend.",
 [deText("de.63851faba020")]: "人 (person) + 本 (origin/tree) → body.",
 "Stilisiertes Herz → Herz / Geist.": "A stylised heart → heart / mind.",
 [deText("de.9abae1a7461b")]: "Three flowing lines → river.",
 [deText("de.4a583ebb7aed")]: "Three peaks → mountain.",
 [deText("de.83690866ae1e")]: "ます-form (polite)",
 [deText("de.bba807be9df1")]: "ません-form (polite neg.)",
 [deText("de.812b6d87bfc9")]: "ました-form (polite past)",
 "て-Form": "て-form",
 "ない-Form (verneint)": "ない-form (negative)",
 "た-Form (Vergangenheit)": "た-form (past)",
 "Volitionalform (lass uns / will)": "Volitional (let’s / want to)",
 [deText("de.d64ded6aa3cc")]: "Potential (can)",
 "Passivform": "Passive",
 "Kausativform (lassen)": "Causative (make/let)",
 "Verneinung (Gegenwart)": "Negative (present)",
 "Vergangenheit": "Past",
 "Verneinung (Vergangenheit)": "Negative (past)",
 "て-Form (Verbindung)": "て-form (connecting)"
};
function tx(de){return isEn()?(PRACTICE_EN[de]||de):de}
const CONJ_VERBS=[
 ['たべる','ichidan','essen'],['みる','ichidan','sehen'],['おきる','ichidan','aufstehen'],['ねる','ichidan','schlafen'],
 ['おしえる','ichidan','unterrichten'],['わすれる','ichidan','vergessen'],['あける','ichidan',deText("de.0fb51f5b765e")],['でかける','ichidan','hinausgehen'],
 ['あげる','ichidan','geben'],['はじめる','ichidan','beginnen'],['かんがえる','ichidan',deText("de.bd4a24d2b5e7")],['しらべる','ichidan',deText("de.8e68b15258e0")],
 ['かく','godan','schreiben'],['きく','godan',deText("de.63010cc9b2bd")],['いく','godan','gehen'],['およぐ','godan','schwimmen'],
 ['はなす','godan','sprechen'],['まつ','godan','warten'],['しぬ','godan','sterben'],['よぶ','godan','rufen'],
 ['よむ','godan','lesen'],['のむ','godan','trinken'],['あそぶ','godan','spielen'],['かう','godan','kaufen'],
 ['とる','godan','nehmen'],['はいる','godan','hineingehen'],['かえす','godan',deText("de.9cf51754d341")],['しる','godan','wissen'],
 ['あるく','godan','gehen / spazieren'],['はしる','godan','laufen / rennen'],['つくる','godan','machen / herstellen'],['つかう','godan','benutzen'],
 ['おもう','godan','denken / meinen'],['わかる','godan','verstehen'],['もらう','godan','bekommen'],['とまる','godan',deText("de.ad5531e2bc69")],
 ['おわる','godan','enden / fertig werden'],['たつ','godan','stehen / aufstehen'],
 ['する','suru','tun / machen'],['くる','kuru','kommen']
];
const CONJ_ADJS=[
 ['おおきい','i',deText("de.e088b812980a")],['ちいさい','i','klein'],['たかい','i','teuer / hoch'],['やすい','i',deText("de.5aed1e03fb2c")],
 ['あたらしい','i',deText("de.1a8bb4a1e4a2")],['おいしい','i','lecker'],['さむい','i','kalt'],['いい','i','gut'],
 ['あつい','i',deText("de.3c132ca08034")],['たのしい','i',deText("de.83b4517bfd5a")],['むずかしい','i','schwierig'],['いそがしい','i',deText("de.dcefae178e69")],
 ['しずか','na','ruhig'],['べんり','na','praktisch'],['げんき','na','gesund / munter'],['すき','na',deText("de.2a07539918d4")],
 ['たいせつ','na','wichtig / wertvoll'],['ゆうめい','na',deText("de.f32842cfca11")]
];
const VERB_FORMS=[
 ['masu',deText("de.83690866ae1e")],['masen',deText("de.bba807be9df1")],['mashita',deText("de.812b6d87bfc9")],
 ['te','て-Form'],['nai','ない-Form (verneint)'],['ta','た-Form (Vergangenheit)'],
 ['volitional','Volitionalform (lass uns / will)'],['potential',deText("de.d64ded6aa3cc")],['passive','Passivform'],['causative','Kausativform (lassen)']
];
const ADJ_FORMS=[
 ['neg','Verneinung (Gegenwart)'],['past','Vergangenheit'],['pastNeg','Verneinung (Vergangenheit)'],['te','て-Form (Verbindung)']
];
function godanRow(ch,col){
 const m={
  'う':['あ','い','う','え','お'],'く':['か','き','く','け','こ'],'ぐ':['が','ぎ','ぐ','げ','ご'],
  'す':['さ','し','す','せ','そ'],'つ':['た','ち','つ','て','と'],'ぬ':['な','に','ぬ','ね','の'],
  'ぶ':['ば','び','ぶ','べ','ぼ'],'む':['ま','み','む','め','も'],'る':['ら','り','る','れ','ろ']
 };
 const row=m[ch];if(!row)return ch;
 return row[{a:0,i:1,u:2,e:3,o:4}[col]];
}
function conjugateVerb(dict,cls,form){
 if(dict==='ある'&&form==='nai')return'ない';
 if(cls==='suru'){
  const pre=dict.endsWith('する')&&dict.length>2?dict.slice(0,-2):'';
  const base={masu:'します',masen:'しません',mashita:'しました',te:'して',nai:'しない',ta:'した',volitional:'しよう',potential:'できる',passive:'される',causative:'させる'}[form];
  return pre+base;
 }
 if(cls==='kuru'){
  return {masu:'きます',masen:'きません',mashita:'きました',te:'きて',nai:'こない',ta:'きた',volitional:'こよう',potential:'こられる',passive:'こられる',causative:'こさせる'}[form];
 }
 if(cls==='ichidan'){
  const st=dict.slice(0,-1);
  return {masu:st+'ます',masen:st+'ません',mashita:st+'ました',te:st+'て',nai:st+'ない',ta:st+'た',volitional:st+'よう',potential:st+'られる',passive:st+'られる',causative:st+'させる'}[form];
 }
 const st=dict.slice(0,-1),last=dict.slice(-1);
 const iSt=st+godanRow(last,'i');
 if(form==='masu')return iSt+'ます';
 if(form==='masen')return iSt+'ません';
 if(form==='mashita')return iSt+'ました';
 if(form==='volitional')return st+godanRow(last,'o')+'う';
 if(form==='nai')return st+(last==='う'?'わ':godanRow(last,'a'))+'ない';
 if(form==='potential')return st+godanRow(last,'e')+'る';
 if(form==='passive')return st+(last==='う'?'わ':godanRow(last,'a'))+'れる';
 if(form==='causative')return st+(last==='う'?'わ':godanRow(last,'a'))+'せる';
 if(dict==='いく')return form==='te'?'いって':'いった';
 let suf='';
 if(['う','つ','る'].includes(last))suf='って';
 else if(['む','ぶ','ぬ'].includes(last))suf='んで';
 else if(last==='く')suf='いて';
 else if(last==='ぐ')suf='いで';
 else if(last==='す')suf='して';
 if(form==='ta')suf=suf.replace(/て$/,'た').replace(/で$/,'だ');
 return st+suf;
}
function conjugateAdj(base,cls,form){
 if(cls==='i'){
  if(base==='いい')return {neg:'よくない',past:'よかった',pastNeg:'よくなかった',te:'よくて'}[form];
  const st=base.slice(0,-1);
  return {neg:st+'くない',past:st+'かった',pastNeg:st+'くなかった',te:st+'くて'}[form];
 }
 return {neg:base+'じゃない',past:base+'だった',pastNeg:base+'じゃなかった',te:base+'で'}[form];
}
// === Feature: Verb- & Adjektiv-Konjugator (Formen-Rechner) ===
const _IE_KANA='いきしちにひみりぎじぢびぴえけせてねへめれげぜでべぺ';
const _NA_I_EXC=new Set(['きれい','きらい','ゆうめい','ていねい','とくい','しつれい']);
function detectConjugationClass(raw){
 const w=String(raw||'').trim();
 if(!w)return'godan';
 const vHit=CONJ_VERBS.find(v=>v[0]===w);if(vHit)return vHit[1];
 const aHit=CONJ_ADJS.find(a=>a[0]===w);if(aHit)return aHit[1];
 if(w==='する'||(w.endsWith('する')&&w.length>=3))return'suru';
 if(w==='くる')return'kuru';
 if(_NA_I_EXC.has(w))return'na';
 if(w.endsWith('い')&&w.length>=2)return'i';
 const last=w.slice(-1),prev=w.slice(-2,-1);
 if(last==='る'&&w.length>=2&&_IE_KANA.includes(prev))return'ichidan';
 if('うくぐすつぬぶむる'.includes(last))return'godan';
 return'na';
}
function isConjugableWord(jp){
 const w=String(jp||'').trim();
 if(!w||w.length<2||w.includes(' ')||w.includes('。')||w.includes('？'))return false;
 if(CONJ_VERBS.some(v=>v[0]===w)||CONJ_ADJS.some(a=>a[0]===w))return true;
 return /[うくぐすつぬぶむるい]$/.test(w);
}
let conjWord='たべる',conjCls='ichidan';
function openConjugatorWith(word){
 conjWord=String(word||'たべる').trim()||'たべる';
 conjCls=detectConjugationClass(conjWord);
 tab='conjugator';
 render();
}
function renderConjugator(){
 const w=conjWord.trim(),cls=conjCls;
 const isAdj=cls==='i'||cls==='na';
 const clsOpts=[['godan','Godan'],['ichidan','Ichidan'],['suru','Suru'],['kuru','Kuru'],['i',tr("ui.25017b1c1ebd")],['na',tr("ui.6a058512a721")]];
 const quickWords=['たべる','いく','のむ','かく','はなす','する','くる','おおきい','いい','しずか'];
 const vLabels={masu:tr("ui.6ccf3267d12a"),masen:tr("ui.6b7343edc212"),mashita:tr("ui.15ecf55e262b"),te:tr("ui.bc57e3abdbd3"),nai:tr("ui.8acbd98dee6d"),ta:tr("ui.97ac07409b1a"),volitional:tr("ui.4c57f4b3704b"),potential:tr("ui.48e2c6dac5db"),passive:tr("ui.a80d220a5416"),causative:tr("ui.319d169ed1f9")};
 const aLabels={neg:tr("ui.498dfa761bc8"),past:tr("ui.e88e048dd615"),pastNeg:tr("ui.b58248414f5b"),te:tr("ui.365dbc7f83d8")};
 const rows=w?(isAdj?[['dict',tr("ui.30118b1bdf5a"),w],...ADJ_FORMS.map(([f])=>[f,aLabels[f]||f,conjugateAdj(w,cls,f)])]:[['dict',tr("ui.30118b1bdf5a"),w],...VERB_FORMS.map(([f])=>[f,vLabels[f]||f,conjugateVerb(w,cls,f)])]):[];
 view.innerHTML=`${subBackBtn('more')}<section class="card"><h2>${tr("ui.33d185949830")}</h2><p class="muted">${tr("ui.e91bc1ab5e82")}</p><div class="row" style="gap:8px;margin:10px 0"><input id="cjInput" type="text" lang="ja" value="${esc(conjWord)}" placeholder="${tr("ui.e1e256c3ed50")}" style="flex:1;padding:11px 13px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;font-size:18px"><button id="cjGo" type="button" class="btn">${tr("ui.9f7811733f59")}</button></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${quickWords.map(qw=>`<button type="button" class="btn ${w===qw?'':'secondary'}" style="min-height:32px;padding:4px 9px;font-size:14px" lang="ja" data-cj-q="${qw}">${qw}</button>`).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 4px">${clsOpts.map(([id,lbl])=>`<button type="button" class="btn ${cls===id?'':'secondary'}" style="min-height:32px;padding:4px 10px;font-size:12px" data-cj-cls="${id}">${lbl}</button>`).join('')}</div><p class="muted" style="font-size:12px;margin:4px 0 10px">${tr("ui.62bf5dd7aa73")}</p>${rows.length?`<table class="conj-table"><thead><tr><th style="text-align:left">${tr("ui.bf17edddf616")}</th><th style="text-align:left">${tr("ui.2b2e68af8ba3")}</th><th></th></tr></thead><tbody>${rows.map(([f,lbl,val],i)=>`<tr><td><small class="muted">${esc(lbl)}</small></td><td><b lang="ja" style="font-size:18px">${esc(val)}</b>${state.romaji?`<br><small class="muted">${esc(hiraganaToRomaji(val))}</small>`:''}</td><td style="text-align:right;width:48px"><button type="button" class="btn secondary" style="min-height:34px;padding:4px 9px" data-cj-say="${i}" aria-label="${tr("ui.84eac7b7551e")}">🔊</button></td></tr>`).join('')}</tbody></table>`:`<p class="muted empty">${tr("ui.b2e524b72b8e")}</p>`}</section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 const applyWord=nw=>{conjWord=String(nw||'').trim();conjCls=detectConjugationClass(conjWord);renderConjugator()};
 $('#cjGo').onclick=()=>applyWord($('#cjInput').value);
 $('#cjInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();applyWord($('#cjInput').value)}};
 view.querySelectorAll('[data-cj-q]').forEach(b=>b.onclick=()=>applyWord(b.dataset.cjQ));
 view.querySelectorAll('[data-cj-cls]').forEach(b=>b.onclick=()=>{conjCls=b.dataset.cjCls;renderConjugator()});
 view.querySelectorAll('[data-cj-say]').forEach(b=>b.onclick=()=>speakJapanese(rows[Number(b.dataset.cjSay)][2]));
}
// === Stufe 9 Paket 1: Transitiv/Intransitiv (61), Onomatopoesie (62), Pitch-Accent (63), Kanji-Eselsbrücken (64) ===
const TRANS_PAIRS=[
 ['あく','あける',deText("de.b3d507c7e3c5"),'どあが ［　］。','あく',deText("de.1a68c25a2b6d")],
 ['しまる','しめる',deText("de.59d4dc13948f"),'まどを ［　］。','しめる',deText("de.b996f4388a5e")],
 ['はじまる','はじめる',deText("de.485edca0a1e3"),'かいぎが ［　］。','はじまる','が → intransitiv (Besprechung beginnt).'],
 ['おわる','おえる','enden / beenden','しごとを ［　］。','おえる','を → transitiv (Arbeit beenden).'],
 ['つく','つける','angehen / einschalten','でんきを ［　］。','つける','を → transitiv (Licht einschalten).'],
 ['きえる','けす','ausgehen / ausschalten','てれびが ［　］。','きえる','が → intransitiv (Fernseher geht aus).'],
 ['でる','だす','herauskommen / herausholen','かばんから ほんを ［　］。','だす','を → transitiv (Buch herausholen).'],
 ['はいる','いれる','hineingehen / hineintun','へやに ［　］。','はいる',deText("de.336b469921e0")],
 ['おちる','おとす','fallen / fallen lassen','すまほを ［　］。','おとす','を → transitiv (Handy fallen lassen).'],
 ['あがる','あげる','steigen / heben','ねだんが ［　］。','あがる','が → intransitiv (Preis steigt).'],
 ['さがる','さげる','sinken / senken','おんどを ［　］。','さげる','を → transitiv (Temperatur senken).'],
 ['かわる','かえる',deText("de.300338778888"),'よていが ［　］。','かわる',deText("de.5ec315b89297")],
 ['とまる','とめる','stehen bleiben / anhalten','くるまを ［　］。','とめる','を → transitiv (Auto anhalten).'],
 ['うごく','うごかす','sich bewegen / bewegen','きかいが ［　］。','うごく',deText("de.360e8d68342a")],
 ['こわれる','こわす','kaputtgehen / kaputtmachen','いすが ［　］。','こわれる','が → intransitiv (Stuhl geht kaputt).'],
 ['なおる','なおす','geheilt sein / reparieren','とけいを ［　］。','なおす','を → transitiv (Uhr reparieren).'],
 ['みつかる','みつける',deText("de.8ba1ab6b9b3b"),'かぎが ［　］。','みつかる',deText("de.3bf2e12b908d")],
 ['あつまる','あつめる','sich versammeln / sammeln','みんなで ［　］。','あつまる',deText("de.3c273881f565")],
 ['ふえる','ふやす',deText("de.0cccb8acd9be"),'じかんを ［　］。','ふやす',deText("de.6cc719c76e71")],
 ['へる','へらす','abnehmen / reduzieren','りょうが ［　］。','へる','が → intransitiv (Menge nimmt ab).']
];
function startTransDrill(){
 const items=rand(TRANS_PAIRS).slice(0,8).map(([vi,vt,de,sent,ans,note])=>({
  tag:'自動詞 / 他動詞',prompt:sent,sub:`${tr("ui.a337b07eaa73")}: ${vi} / ${vt} (${tx(de)})`,
  answer:ans,options:rand([vi,vt,vi+'ます',vt+'ます'].slice(0,2).concat([vi+'ない',vt+'ない'].slice(0,2))),audio:sent.replace('［　］',ans),note:tx(note)
 }));
 drillState={kind:'trans',title:tr("ui.17348c1e8501"),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const ONOM_LIST=[
 ['どきどき',deText("de.f7747f072dc3"),'はっぴょうの まえに どきどき します。'],
 ['わくわく','voller Vorfreude','りょこうが わくわく します。'],
 ['ぺらぺら',deText("de.2f078c7f8390"),'にほんごが ぺらぺら です。'],
 ['ぎりぎり',deText("de.a608b02272ce"),'でんしゃに ぎりぎり まにあいました。'],
 ['ぴかぴか',deText("de.fccd361d3735"),'くつが ぴかぴか です。'],
 ['もぐもぐ',deText("de.87dbe9164376"),'ごはんを もぐもぐ たべます。'],
 ['ごろごろ','faul herumliegen / grollen','やすみの ひは いえで ごろごろ します。'],
 ['ばたばた',deText("de.3e844694698b"),'きょうは 朝から ばたばた です。'],
 ['にこにこ',deText("de.ef8a13f08f25"),'いつも にこにこ して います。'],
 ['いらいら','genervt / gereizt','じゅうたいで いらいら します。'],
 ['ふらふら','schwindelig / planlos','ねつが あって ふらふら します。'],
 ['すらすら',deText("de.36ad1f03f34f"),'すらすら よめました。'],
 ['ぐっすり',deText("de.4816b5026f4c"),'きのうは ぐっすり ねました。'],
 ['うっかり','aus Versehen / unachtsam','うっかり わすれました。'],
 ['しっかり','ordentlich / fest','しっかり べんきょうします。'],
 ['のんびり',deText("de.78d9ccc5de93"),'おんせんで のんびり します。'],
 ['びっくり',deText("de.d16d88be24a6"),'おおきな おとに びっくり しました。'],
 ['はっきり',deText("de.9767983df27f"),'はっきり いって ください。'],
 ['ぴったり','genau passend','この ふくは ぴったり です。'],
 ['すっきり','erfrischt / befreit','おふろの あとは すっきり します。'],
 ['ざあざあ',deText("de.a726515ce5d8"),'あめが ざあざあ ふって います。'],
 ['わんわん','wau wau (Hundegebell)','いぬが わんわん ないて います。'],
 ['にゃあにゃあ','miau (Katze)','ねこが にゃあにゃあ ないて います。'],
 ['どんどん',deText("de.0771c8fa8bd8"),'どんどん じょうずに なります。']
];
function startOnomDrill(){
 const items=rand(ONOM_LIST).slice(0,8).map(([word,de,ex])=>{
  const pool=rand(ONOM_LIST.filter(x=>x[0]!==word)).slice(0,3).map(x=>tx(x[1]));
  return {tag:'擬音語・擬態語',prompt:word,sub:tr("ui.142d785a8668"),answer:tx(de),options:rand([tx(de),...pool]),audio:ex,note:`${tr("ui.54306967b860")}: ${ex}`};
 });
 drillState={kind:'onom',title:tr("ui.db61cccce5e2"),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
// Pitch-Accent: pattern array of 'H' or 'L' (true=H, false=L)
const PITCH_PAIRS=[
 ['はし',[1,0],deText("de.9e5c1632f8c0"),'はし',[0,1],deText("de.c9f9b402481f"),deText("de.6fb28ed56126")],
 ['あめ',[1,0],'Regen','あめ',[0,1],'Bonbon','あめ (H-T) = Regen · あめ (T-H) = Bonbon.'],
 ['かみ',[1,0],'Gott','かみ',[0,1],'Papier / Haar','かみ (H-T) = Gott · かみ (T-H) = Papier/Haar.'],
 ['かき',[1,0],'Auster','かき',[0,1],'Kaki-Frucht','かき (H-T) = Auster · かき (T-H) = Kaki.'],
 ['さけ',[1,0],'Lachs (しゃけ)','さけ',[0,1],'Sake / Alkohol','さけ (H-T) = Lachs · さけ (T-H) = Sake/Alkohol.'],
 ['くも',[1,0],'Wolke','くも',[0,1],'Spinne','くも (H-T) = Wolke · くも (T-H) = Spinne.'],
 ['はな',[1,0],'Blume','はな',[0,1],'Nase',deText("de.3154abb83970")],
 ['あつい',[0,1,0],deText("de.611899e12d0e"),'あつい',[0,1,1],'dick (Buch)',deText("de.1709b67beb01")],
 ['きる',[1,0],'schneiden','きる',[0,1],'anziehen','きる (H-T) = schneiden · きる (T-H) = anziehen.'],
 ['かえる',[1,0,0],deText("de.7568444764fb"),'かえる',[0,1,1],'Frosch',deText("de.877c9020343b")],
 ['いま',[1,0],deText("de.a7e45d6daa63"),'いま',[0,1],'Wohnzimmer',deText("de.561b471a5d5d")],
 ['あさ',[1,0],'Morgen','あさ',[0,1],'Hanf / Leinen','あさ (H-T) = Morgen · あさ (T-H) = Hanf/Leinen.'],
 ['いし',[1,0],'Wille / Absicht','いし',[0,1],'Stein','いし (H-T) = Wille · いし (T-H) = Stein.'],
 ['うみ',[1,0],'Meer','うみ',[0,1],'Eiter','うみ (H-T) = Meer · うみ (T-H) = Eiter.'],
 ['とり',[0,1],'Vogel','とり',[1,0],'Torii-Tor (Region)','とり (T-H) = Vogel · とり (H-T) = regional/Sonderfall.'],
 ['きく',[0,1],deText("de.63010cc9b2bd"),'きく',[1,0],'Chrysantheme',deText("de.33da23b76489")],
 ['ふる',[1,0],'fallen (Regen)','ふる',[0,1],deText("de.3f0d79ab7550"),deText("de.248734dbe6d2")],
 ['あき',[1,0],'Herbst','あき',[0,1],'Leere / freier Platz',deText("de.96e47f4c863b")]
];
function renderPitchWord(word,pat){
 const chars=[...word];
 return `<span class="pitch-word" lang="ja">${chars.map((c,i)=>{const h=!!pat[i],drop=h&&pat[i+1]===0;return `<span class="pitch-mora ${drop?'drop':h?'h':''}">${esc(c)}</span>`}).join('')}</span>`;
}
function startPitchDrill(){
 const items=rand(PITCH_PAIRS).slice(0,8).map(([w1,p1,d1,w2,p2,d2,note])=>{
  const first=Math.random()<0.5;
  const target=first?[w1,p1,d1]:[w2,p2,d2];
  const patLabel=target[1].map(x=>x?'H':'T').join('-');
  const answer=tx(target[2]),pool=rand([tx(d1),tx(d2),tr("ui.77e86eb70cab"),tr("ui.0207bb8f87f5"),tr("ui.443df3c232ed")]).filter((v,i,a)=>v!==answer&&a.indexOf(v)===i).slice(0,3);
  return {tag:'Pitch-Accent',prompt:`${target[0]} (${patLabel})`,promptHtml:`${renderPitchWord(target[0],target[1])}<div class="muted" style="font-size:13px;margin-top:4px">(${esc(patLabel)})</div>`,sub:tr("ui.8c0aedfb7ace"),answer,options:rand([answer,...pool]),audio:target[0],note:tx(note)};
 });
 drillState={kind:'pitch',title:'Pitch-Accent-Minimalpaare',items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const KANJI_MNEMONICS={
 '休':deText("de.c0fd7779725b"),
 '明':deText("de.31de08f0b18c"),
 '聞':deText("de.cacfe1d33627"),
 '男':deText("de.0c6807343916"),
 '好':deText("de.9ab560168a6b"),
 '信':deText("de.aa05be8cf4c0"),
 '思':deText("de.e764f2060157"),
 '電':deText("de.a06ce5257f03"),
 '駅':deText("de.72f6a0c0961c"),
 '働':'人 (Person) + 動 (bewegen) → Mensch in Bewegung → arbeiten.',
 '林':deText("de.143a2fe2bfa9"),
 '森':deText("de.f18183aa063e"),
 '見':'目 (Auge) + 儿 (Beine) → Laufendes Auge → sehen.',
 '言':deText("de.347cd7e4b72e"),
 '語':deText("de.fea6b097e61e"),
 '読':deText("de.b5af7cb58ae9"),
 '書':deText("de.492a52a9ecc5"),
 '話':deText("de.a8432087b022"),
 '買':deText("de.b6c280a1fe58"),
 '売':'士 + 買-Unterteil → Waren anbieten → verkaufen.',
 '食':'Dach + 良 (gut) → Gut essen.',
 '飲':'食-Radikal + 欠 (Mund weit offen) → trinken.',
 '車':deText("de.a11650e8e00e"),
 '門':deText("de.7bc54eb05481"),
 '間':'門 (Tor) + 日 (Sonne) → Licht scheint durchs Tor → Zwischenraum / Zeit.',
 '時':deText("de.02a71bf29d20"),
 '今':deText("de.a2cd4463feb8"),
 '先':'Beine voran → vorher / voraus.',
 '生':deText("de.f49dfd12aaf5"),
 '学':deText("de.a0753780bc83"),
 '校':'木 (Holz) + 交 (Kreuzung) → Ort des Austauschs → Schule.',
 '友':deText("de.d91488124d2e"),
 '体':deText("de.63851faba020"),
 '心':'Stilisiertes Herz → Herz / Geist.',
 '川':deText("de.9abae1a7461b"),
 '山':deText("de.4a583ebb7aed")
};
let kanjiOnlyMnemonics=false;
let conjMode='all';
function startConjDrill(mode){
 if(typeof mode==='string')conjMode=mode;
 const basicForms=VERB_FORMS.filter(f=>['masu','masen','mashita','te','nai','ta'].includes(f[0]));
 const advForms=VERB_FORMS.filter(f=>['potential','passive','causative'].includes(f[0]));
 const pushVerb=(items,forms)=>{
  const v=CONJ_VERBS[Math.floor(Math.random()*CONJ_VERBS.length)];
  const f=forms[Math.floor(Math.random()*forms.length)];
  const ans=conjugateVerb(v[0],v[1],f[0]);
  const pool=[...new Set(VERB_FORMS.map(x=>conjugateVerb(v[0],v[1],x[0])).filter(x=>x!==ans))];
  const opts=rand([ans,...rand(pool).slice(0,3)]);
  const clsLabel=v[1]==='ichidan'?tr("ui.da8552662f70"):v[1]==='godan'?tr("ui.059096829d18"):v[1]==='suru'?tr("ui.7c0d24dff5c0"):tr("ui.5c67b922f034");
  items.push({tag:clsLabel,prompt:`${v[0]} (${tx(v[2])})`,sub:`${tr("ui.5d4774451fa5")}: ${tx(f[1])}`,answer:ans,options:opts,audio:ans,note:`${v[0]} → ${ans} (${tx(f[1])}, ${clsLabel})`});
 };
 const pushAdj=items=>{
  const a=CONJ_ADJS[Math.floor(Math.random()*CONJ_ADJS.length)];
  const f=ADJ_FORMS[Math.floor(Math.random()*ADJ_FORMS.length)];
  const ans=conjugateAdj(a[0],a[1],f[0]);
  const pool=[...new Set(ADJ_FORMS.map(x=>conjugateAdj(a[0],a[1],x[0])).filter(x=>x!==ans))];
  const opts=rand([ans,...rand(pool).slice(0,3)]);
  const clsLabel=a[1]==='i'?tr("ui.1471c9fbb1a5"):tr("ui.5af51e7fc515");
  items.push({tag:clsLabel,prompt:`${a[0]} (${tx(a[2])})`,sub:`${tr("ui.5d4774451fa5")}: ${tx(f[1])}`,answer:ans,options:opts,audio:ans,note:`${a[0]} → ${ans} (${tx(f[1])}, ${clsLabel})`});
 };
 const items=[];
 if(conjMode==='a1a2'){for(let i=0;i<6;i++)pushVerb(items,basicForms);for(let i=0;i<2;i++)pushAdj(items)}
 else if(conjMode==='b1b2'){for(let i=0;i<8;i++)pushVerb(items,advForms)}
 else if(conjMode==='adj'){for(let i=0;i<8;i++)pushAdj(items)}
 else{for(let i=0;i<6;i++)pushVerb(items,VERB_FORMS);for(let i=0;i<2;i++)pushAdj(items)}
 drillState={kind:'conj',title:tr("ui.9c2a761e03bb"),items:rand(items),pos:0,score:0,selected:null};
 renderDrillsHub();
}
const PARTICLE_TASKS=[
 ['A1','わたし［　］ がくせいです。','は',['は','を','に','で'],deText("de.97790fac6945")],
 ['A1','みず［　］ のみます。','を',['を','が','に','へ'],deText("de.d4786364bcda")],
 ['A1','ねこ［　］ います。','が',['が','を','で','へ'],deText("de.300469b8307a")],
 ['A1','がっこう［　］ いきます。','へ',['へ','を','で','の'],'へ zeigt die Richtung einer Bewegung an.'],
 ['A1','わたし［　］ ほんです。','の',['の','を','で','と'],deText("de.9c845f0eb657")],
 ['A1','わたし［　］ いきます。','も',['も','を','へ','まで'],'も bedeutet „auch“.'],
 ['A1','いえ［　］ べんきょうします。','で',['で','に','を','へ'],deText("de.3fe49e1093da")],
 ['A1','しちじ［　］ おきます。','に',['に','で','を','が'],deText("de.09992cf94028")],
 ['A1','ともだち［　］ はなします。','と',['と','を','に','で'],deText("de.a472491404ec")],
 ['A1','えき［　］ うちまで あるきます。','から',['から','まで','を','が'],deText("de.b2aadd4233ba")],
 ['A1','くうこう［　］ ばすで いきます。','まで',['まで','から','を','が'],deText("de.c80c001233a1")],
 ['A1','ばす［　］ かいしゃへ いきます。','で',['で','に','を','と'],deText("de.4619bf643362")],
 ['A2','つくえの うえに ほん［　］ あります。','が',['が','を','で','へ'],deText("de.521cfa71dfe7")],
 ['A2','にほんご［　］ わかります。','が',['が','を','で','に'],deText("de.98936b51a9fe")],
 ['A2','りんご［　］ すきです。','が',['が','を','で','へ'],deText("de.e42a59fc00ea")],
 ['A2','あしたは がっこう［　］ いきます。','に',['に','で','を','が'],deText("de.ce6dcca4a1a1")],
 ['A2','でんしゃ［　］ のります。','に',['に','を','で','が'],deText("de.da6fc60a1e35")],
 ['A2','えき［　］ でんしゃを おります。','で',['で','を','に','から'],deText("de.401f9f6cc000")],
 ['A2','はは［　］ ぷれぜんとを あげました。','に',['に','を','で','と'],deText("de.fd557ef56528")],
 ['A2','せんせい［　］ ほんを もらいました。','から',['から','を','で','へ'],deText("de.81cc03b0c66d")],
 ['A2','なつ［　］ ふゆの ほうが さむいです。','より',['より','から','まで','と'],'より bildet Vergleiche („als“).'],
 ['A2','えいが［　］ みてから、ごはんを たべます。','を',['を','が','に','で'],deText("de.3f51b6397a73")],
 ['A2','あめ［　］ ふって います。','が',['が','を','で','に'],'Bei Naturerscheinungen wie あめが ふる steht が.'],
 ['A2','とうきょう［　］ すんで います。','に',['に','で','を','へ'],deText("de.7a540541710e")],
 ['B1','かいぎは にじ［　］ はじまります。','に',['に','で','を','から'],deText("de.de6631937745")],
 ['B1','この しゃしんは とうきょう［　］ とりました。','で',['で','に','を','が'],deText("de.ec4015943bc7")],
 ['B1','しけんは らいしゅう［　］ おわります。','までに',['までに','まで','で','が'],deText("de.e0d36e5e99d0")],
 ['B1','こんどの やすみ［　］ おんせんへ いきたいです。','に',['に','で','を','が'],deText("de.1977444cf865")],
 ['B1','びょういん［　］ いって、くすりを もらいました。','に',['に','で','を','が'],deText("de.16794fba6ae5")],
 ['B1','じぶんの いけん［　］ はっきり つたえました。','を',['を','が','に','で'],deText("de.8b985911e423")]
];
function startParticleDrill(){
 const items=rand(PARTICLE_TASKS).slice(0,10).map(([lv,sent,ans,opts,rule])=>({
  tag:`${tr("ui.2fca05c4cf79")} · ${lv}`,prompt:sent,sub:tr("ui.e83c6fe5139b"),
  answer:ans,options:rand(opts),audio:sent.replace('［　］',ans),note:tx(rule)
 }));
 drillState={kind:'particle',title:'Partikel-Spezialtrainer',items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const COUNTER_TASKS=[
 ['Uhrzeit',deText("de.add97b306120"),'よじ',['よんじ','よじ','しじ','よっじ'],deText("de.ac025a8a67e0")],
 ['Uhrzeit',deText("de.803e4910b602"),'しちじ',['ななじ','しちじ','ひちじ','しちぢ'],deText("de.5b10f28c1250")],
 ['Uhrzeit',deText("de.e57c6f540489"),'くじ',['きゅうじ','くじ','きゅじ','ぐじ'],deText("de.c0de1d6b9596")],
 ['Uhrzeit',deText("de.f7cf09fecb0e"),'はちじはん',['はちじさんじゅん','はちじはん','はっじはん','はちじじゅうはん'],deText("de.98c6fc2eb303")],
 ['Uhrzeit',deText("de.6fdd4c075307"),'じゅっぷん',['じゅうふん','じゅっぷん','じゅうぷん','じっふん'],deText("de.731b72bbb342")],
 ['Datum',deText("de.950f86c537b5"),'ついたち',['いちにち','ついたち','ひとつか','いちか'],deText("de.c451d8325443")],
 ['Datum',deText("de.6f74bc511b20"),'ふつか',['ににち','ふつか','みっか','ふっつか'],deText("de.832d5828e4bc")],
 ['Datum',deText("de.eec67a099244"),'みっか',['さんにち','みっか','みか','よっか'],deText("de.d8f12ea57080")],
 ['Datum',deText("de.411a15f25377"),'よっか',['よんにち','よっか','ようか','よか'],deText("de.dc1a67a65fbd")],
 ['Datum',deText("de.06b564c50214"),'ようか',['はちにち','ようか','よっか','はつか'],deText("de.6feac69967ae")],
 ['Datum',deText("de.6633a45880e1"),'とおか',['じゅうにち','とおか','はつか','むいか'],deText("de.218ee5d08b22")],
 ['Datum',deText("de.cb4dcce766f6"),'はつか',['にじゅうにち','はつか','ようか','ふつか'],deText("de.dddce034a701")],
 ['Yen','300 Yen','さんびゃくえん',['さんひゃくえん','さんびゃくえん','さんぴゃくえん','ざんひゃくえん'],deText("de.fbae9c6e6efa")],
 ['Yen','600 Yen','ろっぴゃくえん',['ろくひゃくえん','ろっぴゃくえん','ろくびゃくえん','ろっびゃくえん'],deText("de.abf9aadea3a9")],
 ['Yen','800 Yen','はっぴゃくえん',['はちひゃくえん','はっぴゃくえん','はちびゃくえん','はっびゃくえん'],deText("de.21ec9b5bb12b")],
 ['Yen','3.000 Yen','さんぜんえん',['さんせんえん','さんぜんえん','さんえん','さんじぇんえん'],deText("de.a129db1046e6")],
 ['Yen','8.000 Yen','はっせんえん',['はちせんえん','はっせんえん','はちぜんえん','はっぜんえん'],deText("de.252f2f7ca358")],
 [deText("de.a221a020f826"),'1 Person','ひとり',['いちにん','ひとり','いっにん','ひとつ'],'1 Person = ひとり, 2 Personen = ふたり.'],
 [deText("de.a221a020f826"),'2 Personen','ふたり',['ににん','ふたり','ふたつ','にじん'],deText("de.fe52c6be419a")],
 [deText("de.a221a020f826"),'4 Personen','よにん',['よんにん','よにん','しにん','よっにん'],deText("de.b5ca5a8baf4a")],
 [deText("de.a221a020f826"),'1 langes Objekt (Stift/Flasche)','いっぽん',['いちほん','いっぽん','いっほん','いちぼん'],deText("de.c4ab348bd49b")],
 [deText("de.a221a020f826"),'3 lange Objekte (Stifte/Flaschen)','さんぼん',['さんほん','さんぼん','さんぽん','ざんほん'],deText("de.93920ea68869")],
 [deText("de.a221a020f826"),'1 flaches Objekt (Papier/Hemd)','いちまい',['いちまい','いっまい','ひとつ','いちさつ'],deText("de.6d6d7d0bbb79")],
 [deText("de.a221a020f826"),'1 kleines Tier (Katze/Hund)','いっぴき',['いちひき','いっぴき','いっびき','いちびき'],deText("de.effed44374a2")],
 [deText("de.a221a020f826"),'3 kleine Tiere','さんびき',['さんひき','さんびき','さんぴき','さんみき'],deText("de.e1080cf071c2")],
 [deText("de.a221a020f826"),'2 Maschinen / Autos','にだい',['にだい','ふたつ','にさつ','にまい'],deText("de.4ffb2bc9452f")],
 [deText("de.a221a020f826"),deText("de.e6a2d3309a30"),'さんさつ',['さんさつ','さんまい','さんほん','さんぼん'],deText("de.bcf9bcbad09a")],
 [deText("de.a221a020f826"),'5 Dinge (allgemein)','いつつ',['ごつ','いつつ','よっつ','むっつ'],'Die allgemeine Reihe: ひとつ, ふたつ, みっつ, よっつ, いつつ.'],
 [deText("de.a221a020f826"),'9 Dinge (allgemein)','ここのつ',['きゅうつ','ここのつ','ななつ','やっつ'],deText("de.328645526d02")]
];
let counterCat='';
function startCounterDrill(cat=''){
 counterCat=cat;
 const pool=COUNTER_TASKS.filter(x=>!cat||x[0]===cat);
 const items=rand(pool).slice(0,8).map(([c,prompt,ans,opts,note])=>({
  tag:tx(c),prompt:tx(prompt),sub:tr("ui.7adccd5d6a21"),
  answer:ans,options:rand(opts),audio:ans,note:tx(note)
 }));
 drillState={kind:'counter',title:tr("ui.88ffd62cca94"),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const KEIGO_SETS=[
 ['いく (gehen)','いきます','いらっしゃいます','まいります',deText("de.7eb9cef98a47")],
 ['くる (kommen)','きます','いらっしゃいます','まいります',deText("de.027dd187d91e")],
 ['いる (sein)','います','いらっしゃいます','おります',deText("de.aa08dda2eded")],
 ['たべる (essen)','たべます','めしあがります','いただきます',deText("de.19203a175126")],
 ['のむ (trinken)','のみます','めしあがります','いただきます',deText("de.6fe136d8e6f5")],
 ['みる (sehen)','みます','ごらんになります','はいけんします','はいけんする = „bescheiden anschauen“ (z. B. Unterlagen).'],
 ['いう (sagen)','いいます','おっしゃいます','もうします',deText("de.067b48acdc77")],
 ['する (tun)','します','なさいます','いたします',deText("de.89fa206645e0")],
 ['しる (wissen)','しっています','ごぞんじです','ぞんじております',deText("de.31a39ed790d9")],
 ['きく (fragen)','ききます','おききになります','うかがいます',deText("de.4cb93e2673e6")],
 ['あう (treffen)','あいます','おあいになります','おめにかかります',deText("de.d58ffe499abe")],
 ['あげる (geben)','あげます','おあげになります','さしあげます',deText("de.95fe8ad88220")],
 ['もらう (bekommen)','もらいます','—','いただきます',deText("de.126d3090d749")],
 ['くれる (mir geben)','くれます','くださいます','—',deText("de.3dd9d3cc07fd")],
 ['まつ (warten)','まちます','おまちになります','おまちしております','Typische Formel: しばらく おまちください.'],
 ['よむ (lesen)','よみます','およみになります','はいけんします',deText("de.f8a0447f3e2a")]
];
function startKeigoDrill(){
 const items=rand(KEIGO_SETS).slice(0,8).map(([base,masu,son,ken,note])=>{
  const askSon=Math.random()<0.5&&son!=='—';
  const useKen=!askSon&&ken!=='—';
  const mode=useKen?tr("ui.ada8f91d9067"):tr("ui.4814947f675e");
  const ans=useKen?ken:son;
  const pool=[...new Set(KEIGO_SETS.flatMap(x=>[x[2],x[3]]).filter(x=>x!=='—'&&x!==ans))];
  return {tag:'Keigo · B1/B2',prompt:`${tx(base)} (${masu})`,sub:`${tr("ui.5d4774451fa5")}: ${mode}`,answer:ans,options:rand([ans,...rand(pool).slice(0,3)]),audio:ans,note:tx(note)};
 });
 drillState={kind:'keigo',title:tr("ui.ee14354bb9ec"),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
function renderDrillsHub(){
 const d=drillState;
 if(d){
  const conjBar=d.kind==='kanaConf'?kanaConfBarHtml():d.kind==='conj'?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${[['all',tr("ui.2ba206ff3be0")],['a1a2',tr("ui.dbbc9d99edde")],['b1b2',tr("ui.bfd7e39a48cd")],['adj',tr("ui.cce97e6f8384")]].map(([m,l])=>`<button type="button" class="btn ${conjMode===m?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-conj-mode="${m}">${esc(l)}</button>`).join('')}</div>`:'';
  if(d.pos>=d.items.length){
   const bonus=d.score>=Math.ceil(d.items.length*0.75)?20:0;
   if(bonus&&!d.awarded){d.awarded=true;state.xp+=bonus;recordActivity('answers',0,bonus);save()}
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🎯 ${esc(d.title)}</span>${conjBar}<div style="font-size:48px;margin:12px">${d.score>=Math.ceil(d.items.length*0.75)?'🏆':'💪'}</div><h2>${d.score} ${tr("ui.575747298c8d")} ${d.items.length} ${tr("ui.98a56f9235e8")}</h2>${bonus?`<p>Bonus: +${bonus} XP!</p>`:''}<button id="drillAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="drillBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.3c91894a3628")}</button></section>`;
   view.querySelectorAll('[data-conj-mode]').forEach(b=>b.onclick=()=>startConjDrill(b.dataset.conjMode));view.querySelectorAll('[data-kc-mode]').forEach(b=>b.onclick=()=>startKanaConfDrill(b.dataset.kcMode));
   $('#drillAgain').onclick=()=>{if(d.kind==='conj')startConjDrill(conjMode);else if(d.kind==='particle')startParticleDrill();else if(d.kind==='counter')startCounterDrill(counterCat);else if(d.kind==='trans')startTransDrill();else if(d.kind==='onom')startOnomDrill();else if(d.kind==='pitch')startPitchDrill();else if(d.kind==='kanaConf')startKanaConfDrill(kanaConfMode);else startKeigoDrill()};
   $('#drillBack').onclick=()=>{drillState=null;renderDrillsHub()};
   return;
  }
  const it=d.items[d.pos],ok=d.selected===it.answer;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">🎯 ${esc(it.tag)}</span><span class="muted">${d.pos+1}/${d.items.length}</span></div>${progress(d.pos,d.items.length)}${conjBar}<p class="muted" style="text-align:center;margin-bottom:4px">${esc(it.sub)}</p><div class="question" lang="ja" style="font-size:clamp(22px,6vw,30px)">${it.promptHtml||esc(it.prompt)}</div><div class="answers">${it.options.map((opt,i)=>`<button class="answer ${d.selected!==null?(opt===it.answer?'correct':opt===d.selected?'wrong':''):''}" data-drill-ans="${i}" ${d.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${d.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(it.answer)}<br><small>${esc(it.note)}</small><div style="margin-top:8px"><button id="drillSpeak" class="btn secondary" style="min-height:36px;padding:6px 12px">${tr("ui.ddf514d231f1")}</button></div></div><button id="drillNext" class="btn wide">${d.pos===d.items.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="drillExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.bfee7d7dc076")}</button></section>`;
  view.querySelectorAll('[data-conj-mode]').forEach(b=>b.onclick=()=>startConjDrill(b.dataset.conjMode));view.querySelectorAll('[data-kc-mode]').forEach(b=>b.onclick=()=>startKanaConfDrill(b.dataset.kcMode));
  view.querySelectorAll('[data-drill-ans]').forEach(b=>b.onclick=()=>{if(d.selected!==null)return;d.selected=it.options[Number(b.dataset.drillAns)];bumpDailyQuest('drills',1);state.total++;if(d.selected===it.answer){state.correct++;state.xp+=10;d.score++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);streak();save();renderDrillsHub();scheduleAutoNext(d.selected===it.answer,'#drillNext')});
  if($('#drillSpeak'))$('#drillSpeak').onclick=()=>speakJapanese(it.audio);
  if($('#drillNext'))$('#drillNext').onclick=()=>{d.pos++;d.selected=null;renderDrillsHub()};
  $('#drillExit').onclick=()=>{drillState=null;renderDrillsHub()};
  return;
 }
 view.innerHTML=`${subBackBtn('practice')}<section class="card hero"><span class="pill">🎯 ${tr("ui.b1267c9b14dd")}</span><h2 style="margin-top:10px">${tr("ui.452558378e9b")}</h2><p class="muted">${tr("ui.76374eab5126")}</p></section><div class="hub-list"><button class="hub-item" id="drillConj"><span class="hub-ico">🔄</span><span class="hub-body"><b>${tr("ui.9c2a761e03bb")}</b><small>${CONJ_VERBS.length} ${tr("ui.c63c118268a4")} · ${CONJ_ADJS.length} ${tr("ui.7d23aa02b2c8")} · ます/て/ない/た/${tr("ui.472a85b6d80c")}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillParticle"><span class="hub-ico">🔗</span><span class="hub-body"><b>${tr("ui.84ca70e8204b")}</b><small>${PARTICLE_TASKS.length} ${tr("ui.759241bacb29")} (は/が/を/に/で/へ/と/から/まで/より)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillCounter"><span class="hub-ico">🔢</span><span class="hub-body"><b>${tr("ui.88ffd62cca94")}</b><small>${COUNTER_TASKS.length} ${tr("ui.e6e8ec0c3e3a")}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillKeigo"><span class="hub-ico">🙇</span><span class="hub-body"><b>${tr("ui.14240e3d50dd")}</b><small>${KEIGO_SETS.length} ${tr("ui.898af64a14d3")}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillTrans"><span class="hub-ico">🚪</span><span class="hub-body"><b>${tr("ui.eb9a97ba74cd")}</b><small>${TRANS_PAIRS.length} ${tr("ui.79325c001eed")} (自動詞・他動詞, が vs. を)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillOnom"><span class="hub-ico">✨</span><span class="hub-body"><b>${tr("ui.db61cccce5e2")}</b><small>${ONOM_LIST.length} ${tr("ui.23eae7515514")} (どきどき, わくわく, ぺらぺら…)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillPitch"><span class="hub-ico">〰️</span><span class="hub-body"><b>${tr("ui.4114e3b4e55f")}</b><small>${PITCH_PAIRS.length} ${tr("ui.8b117310d964")}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillKanaConf"><span class="hub-ico">🔤</span><span class="hub-body"><b>${tr("ui.66be6250bc55")}</b><small>${KANA_CONF_CHARS.length} ${tr("ui.d046e72d301f")} (ぬ/め · シ/ツ · ソ/ン) · ${KANA_LEN_PAIRS.length} ${tr("ui.c423bba7a0db")}</small></span><span class="hub-arrow">›</span></button></div><details class="card prac-group" data-drill-ref="pitch" style="margin-top:12px"><summary class="prac-group-sum"><span>〰️ <b>${tr("ui.545788cb1cc9")}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="grid" style="margin:10px 0"><div class="feedback" style="margin:0;padding:10px"><b>${tr("ui.audit.pitch.heiban")}</b><br>${renderPitchWord('さくら',[0,1,1])}<br><small class="muted">${tr("ui.16cf7cffa4fc")}</small></div><div class="feedback" style="margin:0;padding:10px"><b>${tr("ui.audit.pitch.atamadaka")}</b><br>${renderPitchWord('いのち',[1,0,0])}<br><small class="muted">${tr("ui.b2ff1b627930")}</small></div><div class="feedback" style="margin:0;padding:10px"><b>${tr("ui.audit.pitch.nakadaka")}</b><br>${renderPitchWord('こころ',[0,1,0])}<br><small class="muted">${tr("ui.1d40a67276d4")}</small></div><div class="feedback" style="margin:0;padding:10px"><b>${tr("ui.audit.pitch.odaka")}</b><br>${renderPitchWord('おとこ',[0,1,1])}<br><small class="muted">${tr("ui.453e68faaea8")}</small></div></div><details><summary style="cursor:pointer;font-weight:700;padding:6px 0">${tr("ui.55240d7a132f", [PITCH_PAIRS.length], [PITCH_PAIRS.length])}</summary><div style="display:grid;gap:8px;margin-top:8px">${PITCH_PAIRS.map(([w1,p1,d1,w2,p2,d2])=>`<div class="feedback" style="margin:0;padding:10px"><div class="row"><div>${renderPitchWord(w1,p1)} <small>${esc(tx(d1))}</small></div><div>${renderPitchWord(w2,p2)} <small>${esc(tx(d2))}</small></div></div></div>`).join('')}</div></details></details><details class="card prac-group" data-drill-ref="counters" style="margin-top:12px"><summary class="prac-group-sum"><span>🔢 <b>${tr("ui.1233b15ffda8")}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${[['','common.all'],['Uhrzeit','common.time'],['Datum','common.date'],['Yen','common.yen'],['Z?hlwort','common.counter']].map(([c,key])=>`<button class="btn secondary" style="min-height:36px;padding:6px 11px" data-ccat="${c}">${tr(key)}</button>`).join('')}</div></details><details class="card prac-group" data-drill-ref="keigo" style="margin-top:12px"><summary class="prac-group-sum"><span>🙇 <b>${tr("ui.07e4a1e3d2b2")}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div style="overflow-x:auto;margin-top:10px"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr style="border-bottom:1px solid var(--border);text-align:left"><th style="padding:6px">${tr("ui.73f936d257e0")}</th><th style="padding:6px">尊敬語</th><th style="padding:6px">謙譲語</th></tr></thead><tbody>${KEIGO_SETS.slice(0,10).map(r=>`<tr style="border-bottom:1px solid #a79aa822"><td style="padding:6px" lang="ja">${esc(r[0])}</td><td style="padding:6px" lang="ja">${esc(r[2])}</td><td style="padding:6px" lang="ja">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div></details>`;
 $('#drillConj').onclick=()=>startConjDrill(conjMode);
 $('#drillParticle').onclick=startParticleDrill;
 $('#drillCounter').onclick=()=>startCounterDrill('');
 $('#drillKeigo').onclick=startKeigoDrill;
 $('#drillTrans').onclick=startTransDrill;
 $('#drillOnom').onclick=startOnomDrill;
 $('#drillPitch').onclick=startPitchDrill;
 $('#drillKanaConf').onclick=()=>startKanaConfDrill(kanaConfMode);
 view.querySelectorAll('[data-ccat]').forEach(b=>b.onclick=()=>startCounterDrill(b.dataset.ccat));
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}
// === Stufe 8 Paket 2: Zeichen-Canvas (53), Kanji-Wortfamilien (54), Pendler-Modus (55), 5-Minuten-Sprint (56) ===
let canvasCat='hira',canvasIdx=0,canvasShowGuide=true,canvasShowStrokes=true,canvasStrokes=[],canvasDrawing=false;
const STROKE_GUIDES={
 'あ':[[24,30,74,28],[48,14,46,82],[68,42,34,76]],
 'い':[[28,28,36,74],[66,30,76,66]],
 'う':[[36,20,60,26],[28,44,68,68]],
 'え':[[38,20,62,24],[24,42,74,40],[48,42,68,78]],
 'お':[[20,34,68,32],[44,14,42,82],[68,24,78,34]],
 'か':[[22,40,62,48],[46,16,32,82],[70,30,82,54]],
 'き':[[24,30,74,26],[22,50,76,46],[46,14,56,64],[32,74,66,80]],
 'く':[[64,18,32,50],[32,50,66,84]],
 'け':[[24,22,26,80],[44,36,78,34],[64,18,52,82]],
 'こ':[[28,28,72,30],[26,64,74,72]],
 'さ':[[22,34,76,28],[44,16,60,58],[30,72,66,80]],
 'し':[[36,18,38,76]],
 'す':[[20,34,80,32],[54,14,50,82]],
 'せ':[[18,46,82,42],[64,20,62,60],[36,22,40,80]],
 'そ':[[32,22,66,20],[24,46,74,44],[50,48,54,82]],
 'た':[[22,34,64,30],[44,14,32,82],[56,50,76,52],[54,74,78,76]],
 'ち':[[22,32,76,28],[44,14,36,60]],
 'つ':[[18,42,80,46]],
 'て':[[20,30,78,28]],
 'と':[[34,18,48,46],[70,34,30,74]],
 'な':[[20,30,58,28],[38,14,26,76],[66,24,78,36],[62,48,58,80]],
 'に':[[24,22,26,80],[48,32,76,32],[46,66,78,70]],
 'ぬ':[[30,24,36,74],[58,22,38,76]],
 'ね':[[30,16,30,84],[18,36,44,36]],
 'の':[[50,30,24,70]],
 'は':[[24,20,26,80],[46,36,78,34],[66,18,64,80]],
 'ひ':[[24,30,56,74]],
 'ふ':[[42,16,58,24],[46,38,54,74],[24,58,20,76],[70,56,82,70]],
 'へ':[[16,58,42,36]],
 'ほ':[[24,20,26,80],[48,30,78,28],[46,48,78,46],[64,28,62,80]],
 'ま':[[24,28,76,26],[26,48,74,46],[52,14,50,80]],
 'み':[[28,26,56,28],[74,44,64,80]],
 'む':[[20,32,56,30],[40,14,38,76],[72,28,82,40]],
 'め':[[32,24,42,76],[62,22,36,76]],
 'も':[[48,16,44,78],[26,38,72,36],[26,56,72,54]],
 'や':[[20,46,74,38],[56,20,66,36],[38,24,52,82]],
 'ゆ':[[24,24,26,78],[54,16,52,82]],
 'よ':[[50,34,76,34],[48,16,46,80]],
 'ら':[[40,16,60,26],[32,38,34,62]],
 'り':[[30,22,32,68],[66,20,62,82]],
 'る':[[30,22,68,20]],
 'れ':[[32,16,32,82],[18,36,44,34]],
 'ろ':[[30,22,68,20]],
 'わ':[[30,16,30,82],[18,36,46,34]],
 'を':[[22,30,72,28],[44,14,32,58],[74,46,36,74]],
 'ん':[[56,18,26,76]],
 'ア':[[22,24,78,24],[48,40,34,82]],
 'イ':[[68,20,24,56],[52,44,52,84]],
 'ウ':[[50,14,50,28],[24,32,24,52],[24,32,76,32]],
 'エ':[[24,26,76,26],[50,26,50,74],[18,74,82,74]],
 'オ':[[20,34,80,34],[58,14,58,82],[56,38,24,72]],
 'カ':[[20,36,74,34],[48,14,24,80]],
 'キ':[[22,34,76,28],[18,54,82,48],[46,14,58,82]],
 'ク':[[46,18,24,52],[44,28,74,28]],
 'ケ':[[40,16,20,52],[34,36,80,36],[60,36,36,82]],
 'コ':[[24,28,74,28],[24,72,74,72]],
 'サ':[[18,36,82,36],[36,16,36,56],[64,14,64,46]],
 'シ':[[28,22,42,30],[22,42,36,50],[28,78,76,34]],
 'ス':[[24,26,74,26],[56,52,80,80]],
 'セ':[[18,46,82,36],[40,16,40,76]],
 'ソ':[[28,24,38,44],[72,22,36,80]],
 'タ':[[44,18,22,52],[40,26,74,26],[36,46,56,60]],
 'チ':[[70,18,24,28],[18,48,82,48],[52,24,38,82]],
 'ツ':[[24,24,32,42],[44,20,52,38],[76,24,34,80]],
 'テ':[[28,24,72,24],[18,44,82,44],[52,44,36,82]],
 'ト':[[38,16,38,84],[38,44,72,58]],
 'ナ':[[20,38,80,38],[54,14,34,82]],
 'ニ':[[28,32,72,32],[18,70,82,70]],
 'ヌ':[[26,26,74,26],[36,44,76,78]],
 'ネ':[[48,14,52,28],[24,36,74,36],[50,48,50,84],[54,50,78,66]],
 'ノ':[[68,20,26,80]],
 'ハ':[[38,28,20,76],[62,28,80,76]],
 'ヒ':[[74,34,30,48],[28,18,28,74]],
 'フ':[[20,28,76,28]],
 'ヘ':[[16,60,42,36]],
 'ホ':[[20,34,80,34],[50,14,50,82],[30,52,18,72],[70,52,82,72]],
 'マ':[[20,28,78,28],[40,56,64,78]],
 'ミ':[[30,22,68,30],[28,46,66,54],[24,70,74,80]],
 'ム':[[48,20,22,74],[64,54,80,80]],
 'メ':[[70,22,26,78],[32,38,72,68]],
 'モ':[[26,30,74,30],[18,52,82,52],[48,30,48,74]],
 'ヤ':[[18,44,78,34],[38,16,54,82]],
 'ユ':[[28,30,70,30],[18,74,82,74]],
 'ヨ':[[26,26,72,26],[26,50,70,50],[24,74,72,74]],
 'ラ':[[30,22,70,22],[22,42,78,42]],
 'リ':[[32,20,32,56],[66,18,64,54]],
 'ル':[[34,24,20,76],[56,18,56,78]],
 'レ':[[30,20,30,78]],
 'ロ':[[24,28,24,76],[24,28,76,28],[24,74,76,74]],
 'ワ':[[24,26,24,48],[24,26,76,26]],
 'ヲ':[[24,26,76,26],[26,48,72,48]],
 'ン':[[26,26,44,38],[76,34,28,78]],
 '一':[[16,50,84,50]],
 '二':[[26,34,74,34],[18,68,82,68]],
 '三':[[26,26,74,26],[30,50,70,50],[18,74,82,74]],
 '十':[[16,48,84,48],[50,16,50,84]],
 '大':[[18,40,82,40],[50,16,20,82],[50,42,82,82]],
 '小':[[50,18,50,82],[28,40,18,64],[72,40,84,64]],
 '中':[[22,34,26,64],[22,34,78,34],[26,62,74,62],[50,14,50,86]],
 '口':[[24,26,26,78],[24,26,76,26],[26,74,74,74]],
 '日':[[28,20,28,82],[28,20,72,20],[28,50,72,50],[28,80,72,80]],
 '月':[[32,18,22,82],[32,18,68,18],[32,40,68,40],[30,60,68,60]],
 '木':[[18,40,82,40],[50,14,50,86],[50,40,18,76],[50,40,82,76]],
 '本':[[18,36,82,36],[50,14,50,86],[50,36,18,74],[50,36,82,74],[32,68,68,68]],
 '水':[[50,16,50,84],[18,44,40,44],[78,30,58,48],[54,44,82,76]],
 '火':[[24,38,20,56],[78,32,60,48],[50,16,20,82],[50,46,82,82]],
 '土':[[26,46,74,46],[50,16,50,80],[18,80,82,80]],
 '山':[[50,18,50,78],[24,42,24,78],[76,42,76,82]],
 '川':[[26,24,22,78],[50,26,50,68],[74,18,74,84]],
 '人':[[50,18,20,82],[46,44,82,82]],
 '目':[[30,18,30,82],[30,18,70,18],[30,40,70,40],[30,60,70,60],[30,80,70,80]],
 '手':[[68,20,26,28],[22,44,78,44],[16,62,84,62],[50,24,50,84]],
 '足':[[32,18,34,42],[32,18,68,18],[34,40,66,40],[50,40,50,76],[50,58,72,58],[30,52,20,80],[28,68,82,84]],
 '金':[[50,14,16,50],[50,14,84,50],[32,44,68,44],[24,60,76,60],[50,44,50,82],[30,68,38,78],[70,68,62,78],[20,84,80,84]],
 '学':[[26,18,32,30],[48,14,52,28],[74,18,64,32],[20,38,20,52],[20,38,80,38],[34,52,66,52],[50,60,50,84],[20,66,82,66]],
 '生':[[34,20,22,44],[28,36,76,36],[26,58,74,58],[50,16,50,82],[18,82,82,82]]
};
let _kanjiFamIdx=null,kanjiFamQuery='',kanjiFamSelected='',kanjiQuizState=null;
let commuterHeard=0,commuterRunning=false,commuterTimer=null,commuterSource='A1',commuterPos=0,commuterPause=1600,commuterList=[];

function canvasItems(){
 if(canvasCat==='hira')return units.find(u=>u.id==='hira').items.map(x=>[x[0],x[2]]);
 if(canvasCat==='kata')return units.find(u=>u.id==='kata').items.map(x=>[x[0],x[2]]);
 const map=canvasCat==='b1k'?B1_KANJI:B2_KANJI;
 const seen=new Set(),out=[];
 for(const [kana,raw] of Object.entries(map)){
  const chars=(raw||'').match(/[\u4e00-\u9fff]/g)||[];
  for(const ch of chars){if(!seen.has(ch)){seen.add(ch);out.push([ch,kana]);if(out.length>=60)return out}}
 }
 return out.length?out:[['日','にち']];
}
function drawCanvasBoard(char){
 const cv=$('#drawCanvas');if(!cv)return;
 const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
 ctx.clearRect(0,0,w,h);
 ctx.fillStyle=state.dark?'#1f1b2e':'#ffffff';ctx.fillRect(0,0,w,h);
 ctx.save();ctx.strokeStyle=state.dark?'#ffffff22':'#00000018';ctx.setLineDash([6,6]);ctx.lineWidth=1.5;
 ctx.beginPath();ctx.moveTo(w/2,0);ctx.lineTo(w/2,h);ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();ctx.restore();
 if(canvasShowGuide){
  ctx.save();ctx.fillStyle=state.dark?'rgba(255,255,255,0.14)':'rgba(98,67,202,0.14)';
  ctx.font=`${Math.round(w*0.66)}px "Noto Sans JP","Yu Gothic","Hiragino Sans",sans-serif`;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(char,w/2,h/2+6);ctx.restore();
 }
 if(canvasShowStrokes&&STROKE_GUIDES[char]){
  const guides=STROKE_GUIDES[char],sx=w/100,sy=h/100;
  ctx.save();
  guides.forEach(([x1,y1,x2,y2],idx)=>{
   const px1=x1*sx,py1=y1*sy,px2=x2*sx,py2=y2*sy;
   ctx.strokeStyle=state.dark?'rgba(158,130,243,0.72)':'rgba(108,78,214,0.58)';
   ctx.lineWidth=2.5;ctx.setLineDash([5,4]);
   ctx.beginPath();ctx.moveTo(px1,py1);ctx.lineTo(px2,py2);ctx.stroke();
   ctx.setLineDash([]);
   const ang=Math.atan2(py2-py1,px2-px1),al=9;
   ctx.fillStyle=state.dark?'rgba(158,130,243,0.88)':'rgba(108,78,214,0.8)';
   ctx.beginPath();ctx.moveTo(px2,py2);ctx.lineTo(px2-al*Math.cos(ang-0.5),py2-al*Math.sin(ang-0.5));ctx.lineTo(px2-al*Math.cos(ang+0.5),py2-al*Math.sin(ang+0.5));ctx.closePath();ctx.fill();
   ctx.fillStyle=state.dark?'#9e82f3':'#6c4ed6';
   ctx.beginPath();ctx.arc(px1,py1,10,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#ffffff';ctx.font='bold 11px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(String(idx+1),px1,py1+0.5);
  });
  ctx.restore();
 }
 ctx.save();ctx.strokeStyle=state.dark?'#f5f2ff':'#231b3d';ctx.lineWidth=10;ctx.lineCap='round';ctx.lineJoin='round';
 for(const stroke of canvasStrokes){
  if(!stroke.length)continue;
  ctx.beginPath();ctx.moveTo(stroke[0][0],stroke[0][1]);
  for(let i=1;i<stroke.length;i++)ctx.lineTo(stroke[i][0],stroke[i][1]);
  ctx.stroke();
 }
 ctx.restore();
}
function renderCanvas(){
 const cvCats=[['hira','Hiragana'],['kata','Katakana'],...(isLevelEnabled('B1')?[['b1k','B1-Kanji']]:[]),...(isLevelEnabled('B2')?[['b2k','B2-Kanji']]:[])];
 if(!cvCats.some(([v])=>v===canvasCat)){canvasCat='hira';canvasIdx=0;canvasStrokes=[]}
 const list=canvasItems();if(canvasIdx>=list.length)canvasIdx=0;if(canvasIdx<0)canvasIdx=list.length-1;
 const [ch,read]=list[canvasIdx],sg=STROKE_GUIDES[ch];
 const strokeInfo=sg?`${sg.length} ${sg.length===1?tr("ui.e6f3159d98c1"):tr("ui.650c19c668d5")}`:tr("ui.d1a47f85be9d");
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.ccee96122eb9")}</h2><p class="muted">${tr("ui.622038a0d479")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${cvCats.map(([v,l])=>`<button class="btn ${v===canvasCat?'':'secondary'}" style="min-height:36px;padding:6px 11px" data-cc="${v}">${l}</button>`).join('')}</div><div class="row" style="margin:8px 0"><span class="pill" lang="ja" style="font-size:20px">${esc(ch)} <small>(${esc(read)})</small></span><span class="muted">${esc(strokeInfo)} · ${canvasIdx+1}/${list.length}</span></div><div style="display:flex;justify-content:center;margin:10px 0"><canvas id="drawCanvas" width="320" height="320" style="width:100%;max-width:320px;aspect-ratio:1/1;border:2px solid var(--border);border-radius:16px;touch-action:none;cursor:crosshair"></canvas></div><div class="grid" style="margin-top:8px"><button id="cvPrev" class="btn secondary">${tr("ui.827bed4dde52")}</button><button id="cvNext" class="btn">${tr("ui.db6316e9f815")}</button><button id="cvUndo" class="btn secondary">${tr("ui.73985d6a3f28")}</button><button id="cvClear" class="btn secondary">${tr("ui.304f2de3f8e9")}</button><button id="cvGuide" class="btn secondary">${canvasShowGuide?tr("ui.68de84a6f867"):tr("ui.b99f373541b0")}</button><button id="cvStrokeOrder" class="btn secondary">${canvasShowStrokes?tr("ui.f38b64d421bb"):tr("ui.03a643097daa")}</button><button id="cvSpeak" class="btn secondary" style="grid-column:1/-1">${tr("ui.ddf514d231f1")}</button></div></section>`;
 drawCanvasBoard(ch);
 const cv=$('#drawCanvas');
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(cv.width/r.width),(e.clientY-r.top)*(cv.height/r.height)]};
 cv.onpointerdown=e=>{e.preventDefault();canvasDrawing=true;try{cv.setPointerCapture(e.pointerId)}catch{}canvasStrokes.push([pt(e)]);drawCanvasBoard(ch)};
 cv.onpointermove=e=>{if(!canvasDrawing)return;e.preventDefault();canvasStrokes[canvasStrokes.length-1].push(pt(e));drawCanvasBoard(ch)};
 cv.onpointerup=()=>{canvasDrawing=false};cv.onpointercancel=()=>{canvasDrawing=false};
 view.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{canvasCat=b.dataset.cc;canvasIdx=0;canvasStrokes=[];renderCanvas()});
 $('#cvPrev').onclick=()=>{canvasIdx--;canvasStrokes=[];renderCanvas()};
 $('#cvNext').onclick=()=>{if(canvasStrokes.length){state.xp+=2;recordActivity('answers',1,2);streak();save()}canvasIdx++;canvasStrokes=[];renderCanvas()};
 $('#cvUndo').onclick=()=>{canvasStrokes.pop();drawCanvasBoard(ch)};
 $('#cvClear').onclick=()=>{canvasStrokes=[];drawCanvasBoard(ch)};
 $('#cvGuide').onclick=()=>{canvasShowGuide=!canvasShowGuide;renderCanvas()};
 $('#cvStrokeOrder').onclick=()=>{canvasShowStrokes=!canvasShowStrokes;renderCanvas()};
 $('#cvSpeak').onclick=()=>speakJapanese(ch);
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}

function kanjiFamIndex(){
 if(_kanjiFamIdx)return _kanjiFamIdx;
 const map=new Map();
 const add=(k,entry)=>{if(!map.has(k))map.set(k,[]);const arr=map.get(k);if(!arr.some(x=>x.jp===entry.jp&&x.de===entry.de))arr.push(entry)};
 for(const x of dictIndex()){
  if(!x.kPlain)continue;
  const chars=[...new Set(x.kPlain.match(/[\u4e00-\u9fff]/g)||[])];
  for(const ch of chars)add(ch,{jp:x.jp,de:x.de,kPlain:x.kPlain,kRaw:x.kRaw,lvl:x.lvl});
 }
 _kanjiFamIdx=map;return map;
}
function startKanjiQuiz(){
 const idx=kanjiFamIndex();
 const pool=[...idx.entries()].filter(([,arr])=>arr.length>=1).map(([k,arr])=>({k,sample:arr[0]}));
 const picked=rand(pool).slice(0,8);
 kanjiQuizState={items:picked,pos:0,score:0,selected:null,options:null};
 renderKanjiFam();
}
function renderKanjiFam(){
 const idx=kanjiFamIndex();
 if(kanjiQuizState){
  const q=kanjiQuizState;
  if(q.pos>=q.items.length){
   const bonus=q.score>=6?20:0;
   if(bonus&&!q.awarded){q.awarded=true;state.xp+=bonus;recordActivity('answers',0,bonus);save()}
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${tr("ui.2596942f2b73")}</span><div style="font-size:48px;margin:12px">${q.score>=6?'🏆':'💪'}</div><h2>${q.score} ${tr("ui.575747298c8d")} ${q.items.length} ${tr("ui.98a56f9235e8")}</h2>${bonus?`<p>Bonus: +${bonus} XP!</p>`:''}<button id="kqAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="kqBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.882711bed4b0")}</button></section>`;
   $('#kqAgain').onclick=startKanjiQuiz;$('#kqBack').onclick=()=>{kanjiQuizState=null;renderKanjiFam()};return;
  }
  const cur=q.items[q.pos],ans=`${cur.sample.jp} (${cur.sample.de})`;
  if(!q.options){
   const dist=rand([...idx.values()].map(a=>a[0]).filter(x=>x&&x.jp!==cur.sample.jp)).slice(0,3).map(x=>`${x.jp} (${x.de})`);
   q.options=rand([ans,...dist]);
  }
  const ok=q.selected===ans;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${tr("ui.2596942f2b73")}</span><span class="muted">${q.pos+1}/${q.items.length}</span></div>${progress(q.pos,q.items.length)}<p class="muted" style="text-align:center">${tr("ui.4867cbcf3896")}</p><div class="question" lang="ja" style="font-size:52px">${esc(cur.k)}</div><div class="answers">${q.options.map((opt,i)=>`<button class="answer ${q.selected!==null?(opt===ans?'correct':opt===q.selected?'wrong':''):''}" data-kq-ans="${i}" ${q.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${q.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(ans)}<br><small lang="ja">${esc(cur.sample.kPlain)} · ${esc(cur.sample.jp)}</small></div><button id="drillNext" class="btn wide">${q.pos===q.items.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="kqExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.1d2cb36e7af3")}</button></section>`;
  view.querySelectorAll('[data-kq-ans]').forEach(b=>b.onclick=()=>{if(q.selected!==null)return;q.selected=q.options[Number(b.dataset.kqAns)];state.total++;if(q.selected===ans){state.correct++;state.xp+=10;q.score++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);streak();save();renderKanjiFam()});
  if($('#drillNext'))$('#drillNext').onclick=()=>{q.pos++;q.selected=null;q.options=null;renderKanjiFam()};
  $('#kqExit').onclick=()=>{kanjiQuizState=null;renderKanjiFam()};
  return;
 }
 const q=kanjiFamQuery.trim();
 const allKeys=[...idx.keys()].sort((a,b)=>idx.get(b).length-idx.get(a).length);
 const shownKeys=(q?allKeys.filter(k=>k===q||idx.get(k).some(x=>x.jp.includes(q)||x.de.toLowerCase().includes(q.toLowerCase()))):allKeys).filter(k=>!kanjiOnlyMnemonics||KANJI_MNEMONICS[k]).slice(0,60);
 const fam=kanjiFamSelected&&idx.has(kanjiFamSelected)?idx.get(kanjiFamSelected):[];
 const mnem=kanjiFamSelected?tx(KANJI_MNEMONICS[kanjiFamSelected]||''):'';
 view.innerHTML=`${subBackBtn('more')}<section class="card"><h2>${tr("ui.4f4aac8bd91a")}</h2><p class="muted">${tr("ui.159882ad4362", [idx.size, Object.keys(KANJI_MNEMONICS).length], [idx.size, Object.keys(KANJI_MNEMONICS).length])}</p><button id="kanjiQuizStart" class="btn wide" style="margin:8px 0 10px">${tr("ui.784edec69eea")}</button><div style="display:flex;gap:8px;margin-bottom:10px"><input id="kfSearch" type="search" placeholder="${tr("ui.e17a9551e28e")}" value="${esc(kanjiFamQuery)}" aria-label="${tr("ui.749a32a88cc0")}" style="flex:1;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit"><button id="kfMnemToggle" class="btn ${kanjiOnlyMnemonics?'':'secondary'}" style="min-height:42px;padding:6px 10px;white-space:nowrap">${tr("ui.6eb1c696201f")}</button></div>${kanjiFamSelected?`<div class="feedback" style="margin-bottom:12px"><div class="row"><b lang="ja" style="font-size:28px">${esc(kanjiFamSelected)}</b><button id="kfClose" class="btn secondary" style="min-height:34px;padding:4px 10px">${tr("ui.9738127012b7")}</button></div>${mnem?`<p style="margin:6px 0;padding:8px;border-radius:10px;background:var(--accent-soft)"><b>${tr("ui.dfba4dabbefa")}</b> ${esc(mnem)}</p>`:''}<p class="muted" style="font-size:13px">${fam.length} ${tr("ui.211a67326fdc")}</p>${fam.slice(0,30).map((w,i)=>`<div class="row" style="padding:6px 0;border-bottom:1px solid #a79aa822"><div><b lang="ja">${esc(w.kPlain)}</b> <small class="muted">(${esc(w.jp)})</small><br><small>${esc(w.de)} · ${esc(w.lvl)}</small></div><button class="btn secondary" style="min-height:34px;padding:5px 9px" data-kfsay="${i}" aria-label="${tr("ui.84eac7b7551e")}">🔊</button></div>`).join('')}</div>`:''}<div style="display:flex;flex-wrap:wrap;gap:6px">${shownKeys.map(k=>`<button class="btn ${k===kanjiFamSelected?'':'secondary'}" style="min-width:52px;min-height:48px;padding:6px 8px;flex-direction:column" data-kf="${esc(k)}"><span lang="ja" style="font-size:20px;line-height:1">${esc(k)}</span><small style="font-size:10px;opacity:.75">${KANJI_MNEMONICS[k]?'💡 ':''}${idx.get(k).length}</small></button>`).join('')}</div></section>`;
 $('#kanjiQuizStart').onclick=startKanjiQuiz;
 $('#kfMnemToggle').onclick=()=>{kanjiOnlyMnemonics=!kanjiOnlyMnemonics;renderKanjiFam()};
 $('#kfSearch').oninput=e=>{kanjiFamQuery=e.target.value;const pos=e.target.selectionStart;renderKanjiFam();const ni=$('#kfSearch');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch{}}};
 if($('#kfClose'))$('#kfClose').onclick=()=>{kanjiFamSelected='';renderKanjiFam()};
 view.querySelectorAll('[data-kf]').forEach(b=>b.onclick=()=>{kanjiFamSelected=b.dataset.kf;renderKanjiFam()});
 view.querySelectorAll('[data-kfsay]').forEach(b=>b.onclick=()=>speakJapanese(fam[Number(b.dataset.kfsay)].jp));
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}

let commuterPattern='pimsleur';
function updateMediaSession(jp,meaning){
 if(!('mediaSession' in navigator))return;
 try{
  if(typeof MediaMetadata==='function'){
   navigator.mediaSession.metadata=new MediaMetadata({title:jp,artist:meaning,album:'Nihongo'});
  }
  navigator.mediaSession.playbackState=commuterRunning?'playing':'paused';
  const nav=navigator.mediaSession;
  nav.setActionHandler('play',()=>{if(!commuterRunning&&commuterList.length){commuterRunning=true;playCommuterStep();const bt=$('#cmToggle');if(bt)bt.textContent=tr("ui.a5d5d09a3c1c")}});
  nav.setActionHandler('pause',()=>{stopCommuter();const bt=$('#cmToggle');if(bt)bt.textContent=tr("ui.f1a113fa6aae")});
  nav.setActionHandler('previoustrack',()=>{commuterPos=(commuterPos-1+Math.max(1,commuterList.length))%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else if(tab==='commuter')renderCommuter()});
  nav.setActionHandler('nexttrack',()=>{commuterPos=(commuterPos+1)%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else if(tab==='commuter')renderCommuter()});
  nav.setActionHandler('stop',()=>{stopCommuter();if(tab==='commuter')renderCommuter()});
 }catch{}
}
function buildCommuterList(){
 if(commuterSource==='due')return dueKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 if(commuterSource==='bm')return bookmarkedKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 if(commuterSource==='custom')return (state.customWords||[]).map(w=>[w.jp,w.de]);
 if(commuterSource==='mined')return (state.customWords||[]).filter(w=>w.deck===deText("de.c714351c05cf")||w.deck==='Sentences').map(w=>[w.jp,w.de]);
 if(commuterSource.startsWith('deck:'))return deckPairs(commuterSource.slice(5)).map(p=>p.custom?[p.custom.jp,p.custom.de]:[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 return dictIndex().filter(x=>x.lvl===commuterSource).slice(0,40).map(x=>[x.jp,x.de]);
}
function stopCommuter(){commuterRunning=false;if(commuterTimer){clearTimeout(commuterTimer);commuterTimer=null}if('speechSynthesis' in window)try{window.speechSynthesis.cancel()}catch{}if('mediaSession' in navigator)try{navigator.mediaSession.playbackState='paused'}catch{}}
function speakLang(text,lang,rate,done){
 if(!('speechSynthesis' in window)){showLocalVoiceUnavailable();stopCommuter();done();return}
 try{
  const voice=localSpeechVoice(lang);
  if(!voice){showLocalVoiceUnavailable();stopCommuter();done();return}
  const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=rate||state.speed||0.85;
  u.voice=voice;
  u.onend=()=>done();u.onerror=()=>done();
  window.speechSynthesis.speak(u);
 }catch{done()}
}
function playCommuterStep(){
 if(!commuterRunning||!commuterList.length)return;
 if(commuterPos>=commuterList.length)commuterPos=0;
 const [jp,de]=commuterList[commuterPos];
 commuterHeard++;if(commuterHeard%10===0){state.xp+=5;recordActivity('answers',0,5);streak();save()}
 updateMediaSession(jp,de);
 const el=$('#cmCurrent');if(el)el.innerHTML=`<div class="question" lang="ja">${esc(jp)}</div><p class="muted" style="text-align:center">${esc(de)}</p><p class="muted" style="text-align:center;font-size:12px">${commuterPos+1} / ${commuterList.length}</p>`;
 const mLang=isEn()?'en-US':'de-DE';
 if(commuterPattern==='pimsleur'){
  speakLang(de,mLang,1.0,()=>{
   if(!commuterRunning)return;
   commuterTimer=setTimeout(()=>{
    if(!commuterRunning)return;
    speakLang(jp,'ja-JP',0.7,()=>{
     if(!commuterRunning)return;
     commuterTimer=setTimeout(()=>{
      if(!commuterRunning)return;
      speakLang(jp,'ja-JP',state.speed||0.85,()=>{
       if(!commuterRunning)return;
       commuterTimer=setTimeout(()=>{commuterPos++;playCommuterStep()},commuterPause);
      });
     },700);
    });
   },commuterPause);
  });
 }else{
  speakLang(jp,'ja-JP',state.speed||0.85,()=>{
   if(!commuterRunning)return;
   commuterTimer=setTimeout(()=>{
    if(!commuterRunning)return;
    speakLang(de,mLang,1.0,()=>{
     if(!commuterRunning)return;
     commuterTimer=setTimeout(()=>{
      if(!commuterRunning)return;
      speakLang(jp,'ja-JP',state.speed||0.85,()=>{
       if(!commuterRunning)return;
       commuterTimer=setTimeout(()=>{commuterPos++;playCommuterStep()},commuterPause);
      });
     },700);
    });
   },commuterPause);
  });
 }
}
function renderCommuter(){
 const cmLvls=enabledLevelList();
 if(ALL_LEVELS.includes(commuterSource)&&!cmLvls.includes(commuterSource))commuterSource=cmLvls[0]||'A1';
 commuterList=buildCommuterList();
 if(commuterPos>=commuterList.length)commuterPos=0;
 const cur=commuterList[commuterPos];
 const decks=(state.customDecks||[]).filter(d=>d.keys&&d.keys.length);
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.cb0ab663c973")}</h2><p class="muted">${tr("ui.77b238742199")}</p><label>${tr("ui.98ce1891596b")}<br><select id="cmPat"><option value="pimsleur">${tr("ui.c7451ab16bf3")}</option><option value="classic">${tr("ui.b314aa17386b")}</option></select></label><label>${tr("ui.08fe450e0273")}<br><select id="cmSrc">${cmLvls.map(lv=>`<option value="${lv}">${tr("ui.b0305fb601b7", [lv], [lv])}</option>`).join('')}<option value="due">${tr("ui.3ec041854829")}</option><option value="bm">${tr("ui.0a1508136fa4")}</option><option value="mined">${tr("ui.f2df2b955c4a")}</option><option value="custom">${tr("ui.8934278922d4")}</option>${decks.map(d=>`<option value="deck:${esc(d.id)}">📁 ${esc(d.name)} (${d.keys.length})</option>`).join('')}</select></label><label>${tr("ui.3c4c6636f3f6")}<br><select id="cmPause"><option value="1000">${tr("ui.audit.pause.one")}</option><option value="1600">${tr("ui.audit.pause.oneSix")}</option><option value="2500">${tr("ui.audit.pause.twoFive")}</option><option value="3500">${tr("ui.audit.pause.threeFive")}</option></select></label><div id="cmCurrent" class="feedback" style="margin:14px 0;min-height:110px">${cur?`<div class="question" lang="ja">${esc(cur[0])}</div><p class="muted" style="text-align:center">${esc(cur[1])}</p><p class="muted" style="text-align:center;font-size:12px">${commuterPos+1} / ${commuterList.length}</p>`:`<p class="muted" style="text-align:center">${tr("ui.14b3c522614c")}</p>`}</div><div class="row" style="gap:8px"><button id="cmPrev" class="btn secondary">⏮</button><button id="cmToggle" class="btn" style="flex:1" ${commuterList.length?'':'disabled'}>${commuterRunning?tr("ui.a5d5d09a3c1c"):tr("ui.f1a113fa6aae")}</button><button id="cmNext" class="btn secondary">⏭</button></div></section>`;
 $('#cmPat').value=commuterPattern;$('#cmPat').onchange=e=>{commuterPattern=e.target.value;if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}};
 $('#cmSrc').value=commuterSource;if(!$('#cmSrc').value){commuterSource='A1';$('#cmSrc').value='A1'}$('#cmSrc').onchange=e=>{stopCommuter();commuterSource=e.target.value;commuterPos=0;renderCommuter()};
 $('#cmPause').value=String(commuterPause);$('#cmPause').onchange=e=>{commuterPause=Number(e.target.value)};
 $('#cmToggle').onclick=()=>{if(commuterRunning){stopCommuter();renderCommuter()}else{commuterRunning=true;$('#cmToggle').textContent=tr("ui.a5d5d09a3c1c");playCommuterStep()}};
 $('#cmPrev').onclick=()=>{commuterPos=(commuterPos-1+Math.max(1,commuterList.length))%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else renderCommuter()};
 $('#cmNext').onclick=()=>{commuterPos=(commuterPos+1)%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else renderCommuter()};
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopCommuter();tab=b.dataset.hubBack;render()});
}

// Geführter "Heute-Mix" (3 / 5 / 10 Min.)
let todayMixState=null;
function startTodayMix(minutes=5){
 const cfg=minutes===3?{vocab:2,grammar:1,listen:1,scenario:1,bonus:20}:minutes===10?{vocab:5,grammar:4,listen:3,scenario:2,bonus:60}:{vocab:3,grammar:2,listen:2,scenario:1,bonus:35};
 const steps=[];
 // Phase 1: Wortschatz (SRS-fällig -> Problemwörter -> aktivierte Vokabeln)
 const vKeys=[];
 const pushUnique=k=>{if(k&&!vKeys.includes(k)&&findItem(k))vKeys.push(k)};
 rand(dueKeys()).forEach(pushUnique);
 rand(problemKeys()).forEach(pushUnique);
 if(vKeys.length<cfg.vocab){
  const enPool=[];
  for(const u of enabledUnits()){
   if(u.id==='hira'||u.id==='kata')continue;
   for(const ix of enabledItemIndices(u))enPool.push(itemId(u,ix));
  }
  rand(enPool).slice(0,cfg.vocab*3).forEach(pushUnique);
 }
 for(const key of vKeys.slice(0,cfg.vocab)){
  const p=findItem(key);if(!p)continue;
  const it=p.unit.items[p.index],mDe=wordMeaning(p.unit,p.index),mRom=wordRomaji(p.unit,p.index);
  const pool=[...new Set(p.unit.items.map((x,ix)=>wordMeaning(p.unit,ix)).filter(x=>x!==mDe))];
  if(pool.length<3)for(const ou of enabledUnits().slice(0,5))for(const ox of ou.items.slice(0,3)){const mv=wordMeaning(ou,ou.items.indexOf(ox));if(mv&&mv!==mDe&&!pool.includes(mv))pool.push(mv)}
  steps.push({phase:'vocab',kind:tr("ui.b0dd7a8ea7ef"),srsKey:key,prompt:it[0],sub:tr("ui.dba67ee3fea2"),answer:mDe,options:rand([mDe,...rand(pool).slice(0,3)]),audio:it[0],note:`${it[0]} · ${mRom}`});
 }
 // Phase 2: Grammatik & Partikeln
 const gList=grammarNotes.map((_,i)=>i);
 const useParticles=Math.min(Math.ceil(cfg.grammar/2),PARTICLE_TASKS.length);
 for(const pt of rand(PARTICLE_TASKS).slice(0,useParticles)){
  steps.push({phase:'grammar',kind:tr("ui.2fca05c4cf79"),prompt:pt[1],sub:tr("ui.2dde5268848a"),answer:pt[2],options:rand(pt[3]),audio:pt[1].replace('［　］',pt[2]),note:tx(pt[4])});
 }
 const remG=Math.max(0,cfg.grammar-useParticles);
 for(const gi of rand(gList).slice(0,remG)){
  const g=grammarEntry(gi);
  const ds=rand(gList.filter(x=>x!==gi)).slice(0,3).map(x=>grammarEntry(x)[0]);
  steps.push({phase:'grammar',kind:tr("ui.75808970abcf"),prompt:g[2],sub:tr("ui.a00b756e7f07"),answer:g[0],options:rand([g[0],...ds]),audio:g[2],note:`${g[1]} ${g[3]}`});
 }
 // Phase 3: Hören
 const ltEn=listeningTasks.filter(lt=>isLevelEnabled(lt[1])),ltPool=ltEn.length?ltEn:listeningTasks;
 for(const lt of rand(ltPool).slice(0,Math.min(cfg.listen,ltPool.length))){
  const localized=isEn()&&typeof listeningEn==='function'?listeningEn(lt):null;
  const opts=localized?localized[3]:lt[6],ans=opts[lt[7]];
  steps.push({phase:'listen',kind:tr("ui.97e9d58f6709"),prompt:'🎧 '+(localized?localized[0]:lt[2]),sub:localized?localized[2]:lt[5],answer:ans,options:rand(opts),audio:lt[3],note:localized?localized[1]:lt[4]});
 }
 // Phase 4: Alltagsszenario
 const scPool=MINI_SCENARIOS.filter(sc=>isLevelEnabled(sc.level));
 const pickedSc=rand(scPool.length?scPool:MINI_SCENARIOS).slice(0,cfg.scenario);
 for(const sc of pickedSc){
  const sen=typeof scenarioEn==='function'?scenarioEn(sc):null;
  const sIdx=Math.floor(Math.random()*sc.steps.length);
  const st=sc.steps[sIdx];
  const ans=st.opts[st.ok];
  const stDe=sen&&sen.steps&&sen.steps[sIdx]?sen.steps[sIdx]:st.de;
  steps.push({phase:'scenario',kind:tr("ui.00701196fe1b"),prompt:st.npc,sub:`${sc.icon} ${isEn()&&sen?sen.title:sc.title} · ${stDe}`,answer:ans,options:rand(st.opts),audio:st.npc,note:st.reply});
 }
 todayMixState={minutes,bonus:cfg.bonus,items:steps,pos:0,score:0,phaseStats:{},selected:null,awarded:false};
 renderTodayMix();
}
function renderTodayMix(){
 const s=todayMixState;if(!s)return;
 if(s.pos>=s.items.length){
  if(!s.awarded){s.awarded=true;state.xp+=s.bonus;recordActivity('answers',0,s.bonus);bumpDailyQuest('drills',1);streak();save()}
  const phaseLbl={vocab:tr("ui.4cad2dea3786"),grammar:tr("ui.93257a9685e1"),listen:tr("ui.d23d932d6f09"),scenario:tr("ui.4f6a1eeadc4c")};
  const summaryRows=Object.entries(s.phaseStats).map(([ph,st])=>`<div class="mix-sum-row"><span>${phaseLbl[ph]||ph}</span><b>${st.ok}/${st.total}</b></div>`).join('');
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🎯 ${tr("ui.14438345df11")} · ${s.minutes} ${tr("ui.d3457cce7eec")}</span><div style="font-size:48px;margin:12px">${s.score>=Math.ceil(s.items.length*.75)?'🏆':'🌸'}</div><h2>${s.score}/${s.items.length} ${tr("ui.5cb7daff18ff")}</h2><p>${tr("ui.8d7e6daa0e3f")} <b>+${s.bonus} XP</b></p><div class="mix-sum">${summaryRows}</div><button id="mixHome" class="btn wide" style="margin-top:12px">${tr("ui.9c341a290be2")}</button><button id="mixAgain" class="btn secondary wide" style="margin-top:8px">${tr("ui.5ccd85144b68")}</button></section>`;
  $('#mixHome').onclick=()=>{todayMixState=null;tab='home';render()};
  $('#mixAgain').onclick=()=>startTodayMix(s.minutes);
  return;
 }
 const it=s.items[s.pos],ok=s.selected===it.answer;
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">🎯 ${tr("ui.14438345df11")} · ${esc(it.kind)}</span><span class="muted">${s.pos+1}/${s.items.length}</span></div>${progress(s.pos,s.items.length)}<p class="muted" style="text-align:center">${esc(it.sub)}</p><div class="question" lang="ja" style="font-size:clamp(21px,5.6vw,28px)">${esc(it.prompt)}</div><div style="text-align:center;margin-bottom:8px"><button id="speak" type="button" class="btn secondary">🔊 ${tr("ui.3ac57d7532e8")}</button></div><div class="answers">${it.options.map((opt,i)=>`<button class="answer ${s.selected!==null?(opt===it.answer?'correct':opt===s.selected?'wrong':''):''}" data-mix-ans="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(it.answer)}<br><small>${esc(it.note)}</small></div><button id="mixNext" class="btn wide">${s.pos===s.items.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="mixExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.864d56242728")}</button></section>`;
 $('#speak').onclick=()=>speakJapanese(it.audio);
 view.querySelectorAll('[data-mix-ans]').forEach(b=>b.onclick=()=>{if(s.selected!==null)return;s.selected=it.options[Number(b.dataset.mixAns)];state.total++;const right=s.selected===it.answer;if(!s.phaseStats[it.phase])s.phaseStats[it.phase]={ok:0,total:0};s.phaseStats[it.phase].total++;if(right){state.correct++;state.xp+=10;s.score++;s.phaseStats[it.phase].ok++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);if(it.srsKey)scheduleReview(it.srsKey,right);playFeedback(right);streak();save();renderTodayMix();scheduleAutoNext(right,'#mixNext')});
 if($('#mixNext'))$('#mixNext').onclick=()=>{s.pos++;s.selected=null;renderTodayMix()};
 $('#mixExit').onclick=()=>{todayMixState=null;render()};
}
// === Stufe 8 Paket 3: Eigene Vokabeln & CSV/Anki (57–58), Gesten & Shortcuts (59), ICS (60) ===
let customDeckFilter='',customQuizState=null;
function csvEscape(s){const t=String(s??'');return /[",\t\n\r]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}
function exportWordsFile(kind,sep=','){
 let rows=[];
 if(kind==='custom')rows=(state.customWords||[]).map(w=>[w.jp,w.de,w.rom||'',w.deck||'Eigene']);
 else if(kind==='bm')rows=bookmarkedKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index),wordRomaji(p.unit,p.index)||'',p.unit.title]);
 else rows=problemKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index),wordRomaji(p.unit,p.index)||'',p.unit.title]);
 if(!rows.length){alert(tr("ui.7ab38b64bd1b"));return}
 const ext=sep==='\t'?'tsv':'csv';
 const header=sep==='\t'?'':(isEn()?['Japanese','English','Romaji','Deck']:['Japanisch','Deutsch','Romaji','Deck']).join(sep)+'\n';
 const body=rows.map(r=>r.map(csvEscape).join(sep)).join('\n');
 const blob=new Blob(['\uFEFF'+header+body],{type:sep==='\t'?'text/tab-separated-values;charset=utf-8':'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=`nihongo-${kind}-${today()}.${ext}`;a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function parseCsvLine(line,sep){
 const out=[];let cur='',inQ=false;
 for(let i=0;i<line.length;i++){
  const ch=line[i];
  if(inQ){if(ch==='"'&&line[i+1]==='"'){cur+='"';i++}else if(ch==='"')inQ=false;else cur+=ch}
  else{if(ch==='"')inQ=true;else if(ch===sep){out.push(cur.trim());cur=''}else cur+=ch}
 }
 out.push(cur.trim());return out;
}
async function importCsvText(text){
 const source=String(text||'');
 assertImportSize(source,tr("ui.4d45e515f8c6"));
 const lines=source.replace(/^\uFEFF/,'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 if(!lines.length)return 0;
 const sep=lines[0].includes('\t')?'\t':lines[0].includes(';')?';':',';
 const incoming=[];
 lines.slice(0,IMPORT_LIMITS.customWords+1).forEach((line,idx)=>{
  const cols=parseCsvLine(line,sep);
  if(cols.length<2)return;
  if(idx===0&&/^(japanisch|japanese)$/i.test(cols[0])&&/^(deutsch|english)$/i.test(cols[1]))return;
  const jp=cols[0],de=cols[1],rom=cols[2]||'',deck=cols[3]||'Import';
  if(!jp||!de)return;
  incoming.push({id:'cw_'+Date.now().toString(36)+'_'+idx,jp,de,rom,deck});
 });
 const merged=mergeImportedCustomWords(state.customWords,incoming);
 state.customWords=merged.words;
 if(!merged.added)return 0;
 const saved=await save();
 if(!saved)throw Error(tr("ui.f279b3a6fdd8"));
 return merged.added;
}
function startCustomPractice(){
 const list=(state.customWords||[]).filter(w=>!customDeckFilter||w.deck===customDeckFilter);
 if(!list.length)return;
 customQuizState={items:rand(list).slice(0,10),pos:0,score:0,selected:null,options:null};
 renderCustom();
}
// === Feature: Eigene Lern-Listen / Decks (Lesezeichen 2.0) ===
function createCustomDeck(rawName){
 const name=String(rawName||'').trim().slice(0,40);
 if(!name)return null;
 state.customDecks=state.customDecks||[];
 if(state.customDecks.length>=50)return null;
 const id='dk_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 const deck={id,name,keys:[]};
 state.customDecks.push(deck);
 save();
 return deck;
}
function deleteCustomDeck(id){
 state.customDecks=(state.customDecks||[]).filter(d=>d.id!==id);
 save();
}
function toggleKeyInDeck(deckId,key){
 const d=(state.customDecks||[]).find(x=>x.id===deckId);
 if(!d)return false;
 d.keys=d.keys||[];
 const ix=d.keys.indexOf(key);
 let on=false;
 if(ix>=0)d.keys.splice(ix,1);
 else{d.keys.push(key);on=true}
 save();
 return on;
}
function deckPairs(deckId){
 const d=(state.customDecks||[]).find(x=>x.id===deckId);
 if(!d||!Array.isArray(d.keys))return[];
 const out=[];
 for(const k of d.keys){
  if(k.startsWith('cw->')){
   const cid=k.slice(4),cw=(state.customWords||[]).find(w=>w.id===cid);
   if(cw)out.push({custom:cw,key:k});
  }else{
   const p=findItem(k);
   if(p)out.push({unit:p.unit,index:p.index,key:k});
  }
 }
 return out;
}
function startDeckQuiz(deckId){
 const pairs=deckPairs(deckId).filter(p=>p.unit);
 if(pairs.length){
  session={pairs:rand(pairs).slice(0,10),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};
  quiz();
  return;
 }
 const cws=deckPairs(deckId).filter(p=>p.custom).map(p=>p.custom);
 if(cws.length){
  customQuizState={items:rand(cws).slice(0,10),pos:0,score:0,selected:null,options:null};
  tab='custom';renderCustom();
 }
}
function openDeckPickerModal(key){
 const old=$('#deckPickerModal');if(old)closeManagedModal(old,false);
 state.customDecks=state.customDecks||[];
 const wrap=document.createElement('div');
 wrap.id='deckPickerModal';
 wrap.className='deck-modal-bg';
 let modalController=null;
 const close=()=>closeManagedModal(wrap);
 const draw=()=>{
  const decks=state.customDecks||[];
  wrap.innerHTML=`<div class="deck-modal" role="dialog" aria-modal="true" aria-label="${tr("ui.72a17e1c7063")}"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">${tr("ui.b6c738e07738")}</h3><button type="button" id="dkmClose" class="btn secondary" style="min-height:34px;padding:4px 10px">✕</button></div><div style="display:flex;gap:6px;margin-bottom:10px"><input id="dkmNew" type="text" placeholder="${tr("ui.8dc41f44de54")}" style="flex:1;padding:9px 11px;border:1px solid var(--border);border-radius:10px;background:var(--surface-soft);color:inherit"><button type="button" id="dkmAdd" class="btn" style="min-height:38px;padding:6px 12px">＋</button></div>${decks.length?decks.map(d=>{const has=(d.keys||[]).includes(key);return `<button type="button" class="quest-row${has?' done':''}" data-dkm-tog="${esc(d.id)}"><span>${has?'✅':'⬜'} <b>${esc(d.name)}</b></span><small class="muted">${(d.keys||[]).length}</small></button>`}).join(''):`<p class="muted" style="font-size:13px">${tr("ui.14fb2e4f59ee")}</p>`}</div>`;
  wrap.querySelector('#dkmClose').onclick=close;
  wrap.querySelector('#dkmAdd').onclick=()=>{const nm=wrap.querySelector('#dkmNew').value;const nd=createCustomDeck(nm);if(nd){toggleKeyInDeck(nd.id,key);draw()}};
  wrap.querySelectorAll('[data-dkm-tog]').forEach(b=>b.onclick=()=>{toggleKeyInDeck(b.dataset.dkmTog,key);draw()});
  if(modalController)setTimeout(modalController.focus,0);
 };
 wrap.onclick=e=>{if(e.target===wrap)close()};
 document.body.appendChild(wrap);
 draw();
 modalController=bindModalA11y(wrap,{initialFocus:'#dkmNew',onClose:close});
}
function renderCustom(){
 state.customWords=state.customWords||[];
 state.customDecks=state.customDecks||[];
 const deckLbl=d=>(!d||d==='Allgemein')?tr("ui.c71a04d3b87e"):d;
 if(customQuizState){
  const q=customQuizState;
  if(q.pos>=q.items.length){
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">📝 ${tr("ui.b65b00b6d9f1")}</span><div style="font-size:48px;margin:12px">${q.score>=Math.ceil(q.items.length*0.7)?'🏆':'💪'}</div><h2>${q.score}/${q.items.length} ${tr("ui.98a56f9235e8")}</h2><button id="cqAgain" class="btn wide">${tr("ui.6bb050b2836d")}</button><button id="cqBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.b76179676841")}</button></section>`;
   $('#cqAgain').onclick=startCustomPractice;$('#cqBack').onclick=()=>{customQuizState=null;renderCustom()};return;
  }
  const cur=q.items[q.pos];
  if(!q.options){
   const distPool=[...new Set([...state.customWords.map(x=>x.de),...units.flatMap(u=>u.items.slice(0,5).map((_,ix)=>wordMeaning(u,ix)))].filter(x=>x&&x!==cur.de))];
   q.options=rand([cur.de,...rand(distPool).slice(0,3)]);
  }
  const ok=q.selected===cur.de;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">📝 Deck: ${esc(deckLbl(cur.deck))}</span><span class="muted">${q.pos+1}/${q.items.length}</span></div>${progress(q.pos,q.items.length)}<div class="question" lang="ja">${esc(cur.jp)}</div><div style="text-align:center;margin-bottom:8px"><button id="speak" class="btn secondary">${tr("ui.ddf514d231f1")}</button></div><div class="answers">${q.options.map((opt,i)=>`<button class="answer ${q.selected!==null?(opt===cur.de?'correct':opt===q.selected?'wrong':''):''}" data-cq-ans="${i}" ${q.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${q.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(cur.de)}${cur.rom?`<br><small>${esc(cur.rom)}</small>`:''}</div><button id="drillNext" class="btn wide">${q.pos===q.items.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="cqExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.af7d2125f33a")}</button></section>`;
  $('#speak').onclick=()=>speakJapanese(cur.jp);
  view.querySelectorAll('[data-cq-ans]').forEach(b=>b.onclick=()=>{if(q.selected!==null)return;q.selected=q.options[Number(b.dataset.cqAns)];const isOk=q.selected===cur.de;state.total++;if(isOk){state.correct++;state.xp+=10;q.score++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);scheduleReview('cw->'+cur.id,isOk);playFeedback(isOk);streak();save();renderCustom();scheduleAutoNext(isOk,'#drillNext')});
  if($('#drillNext'))$('#drillNext').onclick=()=>{q.pos++;q.selected=null;q.options=null;renderCustom()};
  $('#cqExit').onclick=()=>{customQuizState=null;renderCustom()};
  return;
 }
 const decks=[...new Set(state.customWords.map(w=>w.deck||'Allgemein'))];
 const shown=state.customWords.filter(w=>!customDeckFilter||w.deck===customDeckFilter);
 const cDecks=state.customDecks;
 view.innerHTML=`${subBackBtn('more')}<section class="card"><h2>${tr("ui.9aae2633954c")}</h2><p class="muted">${tr("ui.d0e2d4d4d8a1")}</p><div class="row" style="gap:8px;margin:10px 0"><input id="newDeckName" type="text" placeholder="${tr("ui.f9202be810c8")}" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><button id="createDeckBtn" type="button" class="btn">${tr("ui.e2181f540842")}</button></div>${cDecks.length?cDecks.map(d=>{const cnt=(d.keys||[]).length;return `<div class="feedback" style="margin:8px 0;padding:10px"><div class="row" style="gap:8px"><b>📁 ${esc(d.name)} <span class="pill" style="font-size:11px;padding:1px 7px">${cnt}</span></b><button class="btn danger" style="min-height:32px;padding:4px 9px" data-dkdel="${esc(d.id)}" aria-label="${tr("ui.fbce1ed0629d")}">🗑</button></div>${cnt?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-fc="${esc(d.id)}">🃏 ${tr("ui.a19cd5fb4807")}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-qz="${esc(d.id)}">🧠 ${tr("ui.7f4f6eb21da4")}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-gm="${esc(d.id)}">🎮 ${tr("ui.ed154e80c618")}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-cm="${esc(d.id)}">🎧 ${tr("ui.497761a1d80f")}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-share="${esc(d.id)}">📤 ${tr("ui.3e6325996d4f")}</button></div>`:`<small class="muted">${tr("ui.4964dfc86b90")}</small>`}</div>`}).join(''):`<p class="muted empty">${tr("ui.14fb2e4f59ee")}</p>`}${deckShareCode?`<div id="deckShareBox" class="feedback" style="margin:10px 0;padding:10px"><div class="row" style="margin-bottom:6px"><b>📤 ${esc(deckShareName)}</b><button type="button" id="closeDeckShare" class="btn secondary" style="min-height:28px;padding:2px 8px;font-size:11px">✕</button></div><textarea id="deckShareOut" readonly rows="2" style="width:100%;box-sizing:border-box;padding:7px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:inherit;font-size:11px;font-family:monospace">${esc(deckShareCode)}</textarea><button type="button" id="deckShareCopy" class="btn secondary wide" style="margin-top:6px;min-height:34px;font-size:12px">📋 ${tr("ui.942416868948")}</button>${(()=>{const qm=buildQrMatrix(deckShareCode);return qm?`<div class="qr-box" style="margin-top:8px"><div class="qr-wrap">${renderQrSvg(deckShareCode,148)}</div></div>`:''})()}</div>`:''}<div class="row" style="gap:6px;margin-top:8px"><input id="deckImpIn" type="text" placeholder="${tr("ui.790fa0fcb5c8")}" style="flex:1;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:12px"><button type="button" id="deckImpBtn" class="btn secondary" style="min-height:36px;padding:5px 10px;font-size:12px">📥</button></div></section><section class="card"><h2>${tr("ui.1f76ef70839e")}</h2><p class="muted">${state.customWords.length} ${tr("ui.71506e732366")}</p><div style="display:flex;flex-direction:column;gap:8px;margin:10px 0"><input id="cwJp" type="text" placeholder="${tr("ui.ddcab00ce294")}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><input id="cwDe" type="text" placeholder="${tr("ui.53637cf3ee0b")}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><div class="row" style="gap:8px"><input id="cwRom" type="text" placeholder="${tr("ui.audit.vocab.romajiOptional")}" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><input id="cwDeck" type="text" placeholder="${tr("ui.820c7c71a9a6")}" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></div><button id="cwAdd" class="btn wide">${tr("ui.2c8678218e29")}</button></div>${shown.length?`<button id="customPractice" class="btn secondary wide" style="margin-bottom:10px">🔁 ${tr("ui.5a5915841926")} (${Math.min(10,shown.length)})</button>`:''}${decks.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${['',...decks].map(dk=>`<button class="btn ${dk===customDeckFilter?'':'secondary'}" style="min-height:34px;padding:5px 10px" data-cwdeck="${esc(dk)}">${esc(dk?deckLbl(dk):tr("ui.2ba206ff3be0"))}</button>`).join('')}</div>`:''}${shown.length?shown.map(w=>`<div class="feedback" style="margin:6px 0;padding:10px"><div class="row" style="gap:8px"><div style="flex:1"><b lang="ja">${esc(w.jp)}</b> <span class="pill" style="font-size:11px;padding:1px 6px">${esc(deckLbl(w.deck))}</span><div>${esc(w.de)}</div>${w.rom?`<small class="muted">${esc(w.rom)}</small>`:''}</div><div style="display:flex;gap:5px"><button class="btn secondary" style="min-height:34px;padding:5px 9px" data-cwsay="${esc(w.jp)}" aria-label="${tr("ui.d5c9f1359a1f")}">🔊</button><button class="btn danger" style="min-height:34px;padding:5px 9px" data-cwdel="${esc(w.id)}" aria-label="${tr("ui.ce3727313380")}">🗑</button></div></div></div>`).join(''):`<p class="muted empty">${tr("ui.15f36f4d8c4c")}</p>`}</section><section class="card"><h3>${tr("ui.846b5f718d95")}</h3><p class="muted" style="font-size:13px">${tr("ui.82d9e36ad27d")}</p><div class="grid"><button id="expCustomCsv" class="btn secondary">${tr("ui.a1bbd2216383")}</button><button id="expCustomTsv" class="btn secondary">${tr("ui.9a63fd90bae1")}</button><button id="expBmCsv" class="btn secondary">${tr("ui.351dfb24c43e")}</button><button id="expProbCsv" class="btn secondary">${tr("ui.0735544dfc98")}</button></div><label class="btn secondary wide" style="margin-top:10px">${tr("ui.2627731e2667")}<input id="csvImport" type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values" style="display:none"></label></section>`;
 $('#createDeckBtn').onclick=()=>{const nm=$('#newDeckName').value;if(!nm.trim())return;createCustomDeck(nm);renderCustom()};
 view.querySelectorAll('[data-dkdel]').forEach(b=>b.onclick=()=>{deleteCustomDeck(b.dataset.dkdel);renderCustom()});
 view.querySelectorAll('[data-dk-fc]').forEach(b=>b.onclick=()=>{tab='flashcards';startFlashcards('deck:'+b.dataset.dkFc)});
 view.querySelectorAll('[data-dk-qz]').forEach(b=>b.onclick=()=>startDeckQuiz(b.dataset.dkQz));
 view.querySelectorAll('[data-dk-gm]').forEach(b=>b.onclick=()=>{state.gamePool='deck:'+b.dataset.dkGm;save();tab='games';renderGamesHub()});
 view.querySelectorAll('[data-dk-cm]').forEach(b=>b.onclick=()=>{commuterSource='deck:'+b.dataset.dkCm;commuterPos=0;tab='commuter';renderCommuter()});
 view.querySelectorAll('[data-dk-share]').forEach(b=>b.onclick=()=>{const d=(state.customDecks||[]).find(x=>x.id===b.dataset.dkShare);if(!d)return;deckShareName=d.name;deckShareCode=encodeSingleDeckPayload(d.id);renderCustom()});
 if($('#closeDeckShare'))$('#closeDeckShare').onclick=()=>{deckShareCode='';deckShareName='';renderCustom()};
 if($('#deckShareCopy'))$('#deckShareCopy').onclick=()=>{const t=$('#deckShareOut');if(!t)return;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).catch(()=>{});showEePop(tr("ui.03f8b8507b11"),1500)};
 if($('#deckImpBtn'))$('#deckImpBtn').onclick=async()=>{try{const p=decodeTransferPayload($('#deckImpIn').value);const res=await applyTransferPayload(p);showEePop(tr("ui.966fc26899e0", [res.addedD], [res.addedD]),1700);renderCustom()}catch(err){alert(tr("ui.14055632cda6")+err.message)}};
 $('#cwAdd').onclick=()=>{const jp=$('#cwJp').value.trim(),de=$('#cwDe').value.trim(),rom=$('#cwRom').value.trim(),deck=$('#cwDeck').value.trim()||'Allgemein';if(!jp||!de){alert(tr("ui.c85451d0a083"));return}state.customWords.push({id:'cw_'+Date.now().toString(36),jp,de,rom,deck});save();renderCustom()};
 if($('#customPractice'))$('#customPractice').onclick=startCustomPractice;
 view.querySelectorAll('[data-cwdeck]').forEach(b=>b.onclick=()=>{customDeckFilter=b.dataset.cwdeck;renderCustom()});
 view.querySelectorAll('[data-cwsay]').forEach(b=>b.onclick=()=>speakJapanese(b.dataset.cwsay));
 view.querySelectorAll('[data-cwdel]').forEach(b=>b.onclick=()=>{state.customWords=state.customWords.filter(w=>w.id!==b.dataset.cwdel);save();renderCustom()});
 $('#expCustomCsv').onclick=()=>exportWordsFile('custom',',');
 $('#expCustomTsv').onclick=()=>exportWordsFile('custom','\t');
 $('#expBmCsv').onclick=()=>exportWordsFile('bm',',');
 $('#expProbCsv').onclick=()=>exportWordsFile('prob',',');
 $('#csvImport').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>IMPORT_LIMITS.bytes)throw Error(tr("ui.64a22389e333"));const n=await importCsvText(await f.text());alert(tr("ui.2fe51507efe2", [n], [n]));renderCustom()}catch(err){alert(tr("ui.14055632cda6")+err.message)}};
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}
function normalizeReminderTime(value){
 const match=/^(\d{2}):(\d{2})$/.exec(String(value||''));
 if(!match)return'19:00';
 const hours=Number(match[1]),minutes=Number(match[2]);
 return hours<=23&&minutes<=59?`${match[1]}:${match[2]}`:'19:00'
}
function downloadReminderIcs(hhmm){
 const [hh,mm]=normalizeReminderTime(hhmm).split(':');
 const d=today().replace(/-/g,'');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nihongo PWA//DE','BEGIN:VEVENT',`UID:nihongo-daily-${d}@local`,`DTSTAMP:${d}T000000Z`,`DTSTART:${d}T${hh}${mm}00`,'RRULE:FREQ=DAILY',tr("ui.f6d8e185cad9"),tr("ui.331754000a02"),'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY',tr("ui.4570815a463d"),'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='nihongo-erinnerung.ics';a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
// === Stufe 9 Paket 2: Live-IME (65), 60s-Blitzrunde (66), Hör-Diktat (67), Reise-Sprachführer (68) ===
const ROMA_MAP={
 kusha:'くしゃ',sha:'しゃ',shu:'しゅ',sho:'しょ',cha:'ちゃ',chu:'ちゅ',cho:'ちょ',
 kya:'きゃ',kyu:'きゅ',kyo:'きょ',nya:'にゃ',nyu:'にゅ',nyo:'にょ',hya:'ひゃ',hyu:'ひゅ',hyo:'ひょ',
 mya:'みゃ',myu:'みゅ',myo:'みょ',rya:'りゃ',ryu:'りゅ',ryo:'りょ',gya:'ぎゃ',gyu:'ぎゅ',gyo:'ぎょ',
 jya:'じゃ',jyu:'じゅ',jyo:'じょ',bya:'びゃ',byu:'びゅ',byo:'びょ',pya:'ぴゃ',pyu:'ぴゅ',pyo:'ぴょ',
 shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ',ja:'じゃ',ju:'じゅ',jo:'じょ',
 ka:'か',ki:'き',ku:'く',ke:'け',ko:'こ',sa:'さ',si:'し',su:'す',se:'せ',so:'そ',
 ta:'た',ti:'ち',tu:'つ',te:'て',to:'と',na:'な',ni:'に',nu:'ぬ',ne:'ね',no:'の',
 ha:'は',hi:'ひ',hu:'ふ',he:'へ',ho:'ほ',ma:'ま',mi:'み',mu:'む',me:'め',mo:'も',
 ya:'や',yu:'ゆ',yo:'よ',ra:'ら',ri:'り',ru:'る',re:'れ',ro:'ろ',wa:'わ',wo:'を',
 ga:'が',gi:'ぎ',gu:'ぐ',ge:'げ',go:'ご',za:'ざ',zi:'じ',zu:'ず',ze:'ぜ',zo:'ぞ',
 da:'だ',di:'ぢ',du:'づ',de:'で',do:'ど',ba:'ば',bi:'び',bu:'ぶ',be:'べ',bo:'ぼ',
 pa:'ぱ',pi:'ぴ',pu:'ぷ',pe:'ぺ',po:'ぽ',nn:'ん',
 a:'あ',i:'い',u:'う',e:'え',o:'お','-':'ー'
};
const ROMA_KEYS=Object.keys(ROMA_MAP).sort((a,b)=>b.length-a.length);
function romajiToHiragana(src){
 let s=String(src||'').toLowerCase(),out='',i=0;
 while(i<s.length){
  const c=s[i],nx=s[i+1]||'';
  if(c===nx&&'kgsztdhbpmyrwfcj'.includes(c)){out+='っ';i++;continue}
  if(c==='n'&&nx&&!'aiueoyn'.includes(nx)&&/[a-z]/.test(nx)){out+='ん';i++;continue}
  let matched=false;
  for(const k of ROMA_KEYS){if(s.startsWith(k,i)){out+=ROMA_MAP[k];i+=k.length;matched=true;break}}
  if(!matched){out+=src[i];i++}
 }
 return out;
}
function attachIme(el){
 if(!el)return;
 el.addEventListener('input',()=>{
  if(!state.imeEnabled)return;
  const v=el.value,nv=romajiToHiragana(v);
  if(nv!==v){el.value=nv}
 });
}

let blitzTimer=null,blitzCat='A1',blitzActive=false,blitzLeft=60,blitzScore=0,blitzCombo=0,blitzQ=null;
function stopBlitz(){blitzActive=false;if(blitzTimer){clearInterval(blitzTimer);blitzTimer=null}}
function nextBlitzQ(){
 const pool=blitzCat==='hira'||blitzCat==='kata'?units.find(u=>u.id===blitzCat).items.map(x=>[x[0],x[1]]):dictIndex().filter(x=>x.lvl===blitzCat).map(x=>[x.jp,x.de]);
 if(!pool.length)return null;
 const it=pool[Math.floor(Math.random()*pool.length)];
 const dist=rand(pool.filter(x=>x[1]!==it[1])).slice(0,3).map(x=>x[1]);
 return {prompt:it[0],answer:it[1],options:rand([it[1],...dist])};
}
function startBlitz(cat){
 stopBlitz();blitzCat=cat||blitzCat;blitzActive=true;blitzLeft=60;blitzScore=0;blitzCombo=0;blitzQ=nextBlitzQ();
 blitzTimer=setInterval(()=>{
  if(!blitzActive){stopBlitz();return}
  blitzLeft--;
  const tEl=$('#bzTime');if(tEl)tEl.textContent=blitzLeft+'s';
  if(blitzLeft<=0){
   stopBlitz();
   state.blitzBest=state.blitzBest||{};
   const prev=state.blitzBest[blitzCat]||0;
   if(blitzScore>prev){state.blitzBest[blitzCat]=blitzScore}
   const bXp=Math.min(50,blitzScore*2);if(bXp>0){state.xp+=bXp;recordActivity('answers',blitzScore,bXp);streak()}bumpDailyQuest('games',1);save();renderBlitz(true);
  }
 },1000);
 renderBlitz(false);
}
function renderBlitz(ended){
 state.blitzBest=state.blitzBest||{};
 const best=state.blitzBest[blitzCat]||0;
 if(ended){
  view.innerHTML=`${subBackBtn('games')}<section class="card hero" style="text-align:center"><span class="pill">⚡ ${tr("ui.1612dc5e0d25")} (${esc(blitzCat)})</span><div style="font-size:48px;margin:12px">⏱️</div><h2>${blitzScore} ${tr("ui.ec91020766ce")}</h2><p>${tr("ui.4b85a70c43e1")} <b>${best}</b> · Bonus: +${Math.min(50,blitzScore*2)} XP</p><button id="bzRestart" class="btn wide">${tr("ui.137dd8a902b0")}</button></section>`;
  $('#bzRestart').onclick=()=>startBlitz(blitzCat);
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopBlitz();tab=b.dataset.hubBack;render()});return;
 }
 if(!blitzActive){
  const bzCats=[['hira','Hiragana'],['kata','Katakana'],...['A1','A2','B1','B2'].filter(isLevelEnabled).map(l=>[l,l])];
  if(!bzCats.some(([v])=>v===blitzCat))blitzCat=bzCats[0][0];
  view.innerHTML=`${subBackBtn('games')}<section class="card hero"><span class="pill">⚡ ${tr("ui.40e7fbde5ba4")}</span><h2 style="margin-top:10px">${tr("ui.33685ff90509")}</h2><p class="muted">${tr("ui.3450b210e3ef")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0">${bzCats.map(([v,l])=>`<button class="btn ${v===blitzCat?'':'secondary'}" style="min-height:38px;padding:6px 12px" data-bzcat="${v}">${l} (${state.blitzBest[v]||0})</button>`).join('')}</div><button id="bzStart" class="btn wide">${tr("ui.cad8637f66f6")}</button></section>`;
  view.querySelectorAll('[data-bzcat]').forEach(b=>b.onclick=()=>{blitzCat=b.dataset.bzcat;renderBlitz(false)});
  $('#bzStart').onclick=()=>startBlitz(blitzCat);
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopBlitz();tab=b.dataset.hubBack;render()});return;
 }
 if(!blitzQ){stopBlitz();renderBlitz(false);return}
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">⚡ ${esc(blitzCat)} · ${tr("ui.f60e0e8d618a")} ${blitzScore} · ${tr("ui.b68eb3f15e96")} ${blitzCombo}x</span><b id="bzTime" style="font-size:18px">${blitzLeft}s</b></div><div class="question" lang="ja">${esc(blitzQ.prompt)}</div><div class="answers">${blitzQ.options.map((o,i)=>`<button class="answer" data-bzans="${i}">${esc(o)}</button>`).join('')}</div><button id="bzStop" class="btn secondary wide">${tr("ui.035b7526ccbf")}</button></section>`;
 view.querySelectorAll('[data-bzans]').forEach(b=>b.onclick=()=>{const ok=blitzQ.options[Number(b.dataset.bzans)]===blitzQ.answer;if(ok){blitzCombo++;blitzScore+=1+(blitzCombo>=5?1:0)}else blitzCombo=0;blitzQ=nextBlitzQ();renderBlitz(false)});
 $('#bzStop').onclick=()=>{stopBlitz();renderBlitz(false)};
}

let dictIdxPos=0,dictResult=null;
function diffCharsHtml(expected,actual){
 const exp=[...expected.replace(/\s+/g,'')],act=[...actual.replace(/\s+/g,'')];
 let ok=0;const out=[];
 for(let i=0;i<exp.length;i++){
  if(act[i]===exp[i]){ok++;out.push(`<span style="background:var(--ok-bg);padding:1px 3px;border-radius:4px">${esc(exp[i])}</span>`)}
  else out.push(`<span style="background:var(--err-bg);padding:1px 3px;border-radius:4px">${esc(exp[i])}</span>`);
 }
 const pct=exp.length?Math.round(100*ok/exp.length):0;
 return {pct,html:out.join('')};
}
function renderDictation(){
 const dcEn=listeningTasks.filter(x=>isLevelEnabled(x[1])),dcList=dcEn.length?dcEn:listeningTasks;
 const t=dcList[dictIdxPos%dcList.length],le=listeningEn(t),lTrans=le?le[1]:t[4];
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.86b58c193e36")}</h2><p class="muted">${tr("ui.f2dc6bd52a27")} (${dictIdxPos%dcList.length+1}/${dcList.length} · ${esc(t[1])}).</p><div class="row" style="gap:8px;margin:10px 0"><button id="dcPlay" class="btn" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="dcSlow" class="btn secondary">${tr("ui.b9b15b58c5ea")}</button></div><label style="margin:6px 0"><input id="imeToggle" type="checkbox" ${state.imeEnabled?'checked':''}> ${tr("ui.39b021ef7c8b")}</label><textarea id="dictInput" rows="3" placeholder="${tr("ui.2cfcfd51f6fd")}" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit"></textarea><div class="row" style="gap:8px;margin-top:10px"><button id="dictCheck" class="btn" style="flex:1">${tr("ui.1d699650bae3")}</button><button id="dcNext" class="btn secondary">${tr("ui.fb979facbffb")}</button></div>${dictResult?`<div class="feedback" style="margin-top:12px"><b>${tr("ui.de01124ea9af")} ${dictResult.pct} %</b><div lang="ja" style="font-size:19px;line-height:2;margin-top:6px">${dictResult.html}</div><small class="muted" style="display:block;margin-top:4px">${esc(lTrans)}</small></div>`:''}</section>`;
 attachIme($('#dictInput'));
 $('#imeToggle').onchange=e=>{state.imeEnabled=e.target.checked;save()};
 $('#dcPlay').onclick=()=>speakJapanese(t[3]);
 $('#dcSlow').onclick=()=>speakJapanese(t[3],0.7);
 $('#dictCheck').onclick=()=>{const val=$('#dictInput').value;dictResult=diffCharsHtml(t[3],val);if(dictResult.pct>=80){state.xp+=15;recordActivity('listenings',1,15);streak();save()}renderDictation()};
 $('#dcNext').onclick=()=>{dictIdxPos=(dictIdxPos+1)%dcList.length;dictResult=null;renderDictation()};
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}

const TRAVEL_CAT_EN={
 'Restaurant':'Restaurant',
 'Bahnhof':'Station',
 'Hotel':'Hotel',
 'Arzt / Notfall':'Doctor / Emergency',
 'Einkaufen':'Shopping',
 [deText("de.6a63e3a63e89")]:'Politeness',
 'Café & Konbini':'Café & Konbini',
 'Verabredungen':'Meetups',
 'Smalltalk':'Smalltalk',
 'Arbeit & Schule':'Work & School',
 'Telefon & Chat':'Phone & Chat',
 'Unterwegs':'Getting Around'
};
const TRAVEL_PHRASES=[
 ['Restaurant','すみません、めにゅーを おねがいします。','sumimasen, menyuu o onegai shimasu',deText("de.0840d3b79580"),'Excuse me, the menu please.'],
 ['Restaurant','みずを ください。','mizu o kudasai',deText("de.1dd49901fa22"),'Water, please.'],
 ['Restaurant','おかいけいを おねがいします。','okaikei o onegai shimasu',deText("de.510362ccb9d2"),'The check, please.'],
 ['Restaurant','これは なんですか。','kore wa nan desu ka',deText("de.282f58758533"),'What is this?'],
 ['Restaurant','べじたりあん りょうりは ありますか。','bejitarian ryouri wa arimasu ka','Haben Sie vegetarische Gerichte?','Do you have vegetarian dishes?'],
 ['Restaurant','おすすめは なんですか。','osusume wa nan desu ka','Was empfehlen Sie?','What do you recommend?'],
 ['Restaurant','たまご あれるぎーが あります。','tamago arerugii ga arimasu',deText("de.5fa680d27fbd"),'I have an egg allergy.'],
 ['Restaurant','あまり からくないのが いいです。','amari karakunai no ga ii desu',deText("de.779d58104779"),'Not too spicy, please.'],
 ['Restaurant','べつべつに はらえますか。','betsubetsu ni haraemasu ka',deText("de.b45fd5ec7efb"),'Can we pay separately?'],
 ['Restaurant','とても おいしかったです！','totemo oishikatta desu','Es war sehr lecker!','It was very delicious!'],
 ['Bahnhof','えきは どこですか。','eki wa doko desu ka',deText("de.cbbbb57ebbcf"),'Where is the train station?'],
 ['Bahnhof','この でんしゃは とうきょうに いきますか。','kono densha wa toukyou ni ikimasu ka',deText("de.d13a35124707"),'Does this train go to Tokyo?'],
 ['Bahnhof','きっぷは どこで かえますか。','kippu wa doko de kaemasu ka','Wo kann man Fahrkarten kaufen?','Where can I buy tickets?'],
 ['Bahnhof','なんばんせん から でますか。','nanbansen kara demasu ka',deText("de.b9266b1e9260"),'Which platform does it depart from?'],
 ['Bahnhof','ちずを みせて ください。','chizu o misete kudasai',deText("de.ff384179ea1c"),'Please show me the map.'],
 ['Bahnhof','のりかえは ありますか。','norikae wa arimasu ka',deText("de.d7e15198153d"),'Do I need to transfer?'],
 ['Bahnhof','つぎの でんしゃは なんじですか。','tsugi no densha wa nanji desu ka',deText("de.9965b983da88"),'What time is the next train?'],
 ['Bahnhof','しゅうでんは なんじですか。','shuuden wa nanji desu ka',deText("de.45856b4d1767"),'When is the last train?'],
 ['Bahnhof','こいんろっかーは どこですか。','koin rokkaa wa doko desu ka',deText("de.1927a1973731"),'Where are the coin lockers?'],
 ['Bahnhof','ICカードを ちゃーじしたいです。','IC kaado o chaaji shitai desu',deText("de.9522da2ff3fe"),'I would like to top up my IC card.'],
 ['Hotel','ちぇっくいんを おねがいします。','chekkuin o onegai shimasu',deText("de.03461be89e08"),'I would like to check in, please.'],
 ['Hotel','わいふぁいの ぱすわーどは なんですか。','waifai no pasuwaado wa nan desu ka',deText("de.5f7904e6ae88"),'What is the Wi-Fi password?'],
 ['Hotel','にもつを あずかって いただけますか。','nimotsu o azukatte itadakemasu ka',deText("de.71bbbf67bc71"),'Could you store my luggage?'],
 ['Hotel','ちぇっくあうとは なんじですか。','chekkuauto wa nanji desu ka',deText("de.49c1d5c1d5ab"),'What time is check-out?'],
 ['Hotel','たおるを もう いちまい ください。','taoru o mou ichimai kudasai',deText("de.db06c4476a92"),'One more towel, please.'],
 ['Hotel','あさごはんは なんじからですか。','asagohan wa nanji kara desu ka',deText("de.6aba8bd0c981"),'What time does breakfast start?'],
 ['Hotel','へやの かぎを わすれました。','heya no kagi o wasuremashita',deText("de.c3b5ebd59ff9"),'I forgot my room key.'],
 ['Hotel','えあこんが うごきません。','eakon ga ugokimasen',deText("de.70c457833e87"),'The air conditioner is not working.'],
 ['Hotel','たくしーを よんで いただけますか。','takushii o yonde itadakemasu ka',deText("de.d25dde7ea1c5"),'Could you call a taxi?'],
 ['Hotel','しずかな へやを おねがいします。','shizuka na heya o onegai shimasu',deText("de.46be05f79124"),'A quiet room, please.'],
 ['Arzt / Notfall','びょういんへ いきたいです。','byouin e ikitai desu',deText("de.dab2e6109470"),'I want to go to the hospital.'],
 ['Arzt / Notfall','あたまが いたいです。','atama ga itai desu',deText("de.08bfeb94bb54"),'I have a headache.'],
 ['Arzt / Notfall','ねつが あります。','netsu ga arimasu',deText("de.9a7b6942764b"),'I have a fever.'],
 ['Arzt / Notfall','たすけて ください！','tasukete kudasai',deText("de.8c043980907d"),'Help, please!'],
 ['Arzt / Notfall','くすりやは どこですか。','kusuriya wa doko desu ka',deText("de.f75eed24568b"),'Where is the pharmacy?'],
 ['Arzt / Notfall','おなかが いたいです。','onaka ga itai desu',deText("de.8ab888230f1c"),'I have a stomachache.'],
 ['Arzt / Notfall','かぜを ひきました。','kaze o hikimashita',deText("de.4cbd9ae6543a"),'I caught a cold.'],
 ['Arzt / Notfall','きゅうきゅうしゃを よんで ください！','kyuukyuusha o yonde kudasai',deText("de.e444edcc47fd"),'Please call an ambulance!'],
 ['Arzt / Notfall','さいふを なくしました。','saifu o nakushimashita',deText("de.7a163c16edc2"),'I lost my wallet.'],
 ['Arzt / Notfall','けいさつは どこですか。','keisatsu wa doko desu ka',deText("de.97d90051534f"),'Where is the police station?'],
 ['Einkaufen','これは いくらですか。','kore wa ikura desu ka',deText("de.9d2203d79476"),'How much is this?'],
 ['Einkaufen','かーどで はらえますか。','kaado de haraemasu ka',deText("de.549309fddb99"),'Can I pay by card?'],
 ['Einkaufen','ふくろは いりません。','fukuro wa irimasen',deText("de.956f888c3d46"),'I do not need a bag.'],
 ['Einkaufen','もう すこし おおきい さいずは ありますか。','mou sukoshi ookii saizu wa arimasu ka',deText("de.8f4b4dfc7f09"),'Do you have a slightly larger size?'],
 ['Einkaufen','これを ください。','kore o kudasai',deText("de.9c133ff63995"),'I will take this, please.'],
 ['Einkaufen','しちゃくしても いいですか。','shichaku shitemo ii desu ka',deText("de.808a3fc98a95"),'May I try this on?'],
 ['Einkaufen','ほかの いろは ありますか。','hoka no iro wa arimasu ka','Gibt es andere Farben?','Do you have other colors?'],
 ['Einkaufen','めんぜいで かえますか。','menzei de kaemasu ka',deText("de.68a4337533f7"),'Can I buy this tax-free?'],
 ['Einkaufen','れしーとを ください。','reshiito o kudasai',deText("de.e1721116d70e"),'The receipt, please.'],
 ['Einkaufen','ぷれぜんとように つつんで ください。','purezento you ni tsutsunde kudasai',deText("de.729cfed57f33"),'Please wrap it as a gift.'],
 [deText("de.6a63e3a63e89"),'もう いちど ゆっくり おねがいします。','mou ichido yukkuri onegai shimasu',deText("de.224673e0cbcf"),'Once more slowly, please.'],
 [deText("de.6a63e3a63e89"),'にほんごは すこし しか わかりません。','nihongo wa sukoshi shika wakarimasen',deText("de.1434a0e97f2a"),'I only understand a little Japanese.'],
 [deText("de.6a63e3a63e89"),'えいごを はなせますか。','eigo o hanasemasu ka','Sprechen Sie Englisch?','Do you speak English?'],
 [deText("de.6a63e3a63e89"),'といれは どこですか。','toire wa doko desu ka',deText("de.0d9a1bdcb381"),'Where is the restroom?'],
 [deText("de.6a63e3a63e89"),'ありがとう ございます！','arigatou gozaimasu','Vielen Dank!','Thank you very much!'],
 [deText("de.6a63e3a63e89"),'すみません、ちょっと いいですか。','sumimasen, chotto ii desu ka','Entschuldigung, haben Sie kurz Zeit?','Excuse me, do you have a moment?'],
 [deText("de.6a63e3a63e89"),'おじゃまします。','ojama shimasu',deText("de.e67fd706c901"),'Excuse me for intruding.'],
 [deText("de.6a63e3a63e89"),'ごめんなさい、おくれました。','gomennasai, okuremashita',deText("de.42e0aa901b33"),'Sorry, I am late.'],
 [deText("de.6a63e3a63e89"),'きに しないで ください。','ki ni shinaide kudasai','Machen Sie sich nichts draus.','Please do not worry about it.'],
 [deText("de.6a63e3a63e89"),'また よろしく おねがいします。','mata yoroshiku onegai shimasu',deText("de.86baf8110170"),'Looking forward to next time!'],
 ['Café & Konbini','あいすこーひーを ひとつ ください。','aisu koohii o hitotsu kudasai',deText("de.fa07b3ba4d2a"),'One iced coffee, please.'],
 ['Café & Konbini','ほっとで おねがいします。','hotto de onegai shimasu',deText("de.e86c5a6d427e"),'Hot, please.'],
 ['Café & Konbini','もちかえりで おねがいします。','mochikaeri de onegai shimasu',deText("de.f26ccd411e05"),'To go, please.'],
 ['Café & Konbini','ここで のんでいきます。','koko de nonde ikimasu',deText("de.ed50e3db13a7"),'I will drink it here.'],
 ['Café & Konbini','おべんとうを あたためて ください。','obentou o atatamete kudasai',deText("de.738fba334b36"),'Please heat up the bento.'],
 ['Café & Konbini','おはしを いちぜん ください。','ohashi o ichizen kudasai',deText("de.2b546c2668d0"),'One pair of chopsticks, please.'],
 ['Café & Konbini','すぷーんも おねがいします。','supuun mo onegai shimasu',deText("de.88562a04bb43"),'A spoon as well, please.'],
 ['Café & Konbini','わいふぁいは つかえますか。','waifai wa tsukaemasu ka','Kann man hier WLAN nutzen?','Can I use Wi-Fi here?'],
 ['Café & Konbini','じゅうでんしても いいですか。','juuden shitemo ii desu ka',deText("de.5aed0654a361"),'May I charge my device here?'],
 ['Café & Konbini','すとろーは どこですか。','sutoroo wa doko desu ka','Wo sind die Strohhalme?','Where are the straws?'],
 ['Verabredungen','こんしゅうの どようびは あいていますか。','konshuu no doyoubi wa aite imasu ka',deText("de.1b1370f2cea2"),'Are you free this Saturday?'],
 ['Verabredungen','いっしょに ごはんを たべませんか。','issho ni gohan o tabemasen ka','Wollen wir zusammen essen gehen?','Shall we eat together?'],
 ['Verabredungen','なんじに あいましょうか。','nanji ni aimashou ka','Um wie viel Uhr sollen wir uns treffen?','What time shall we meet?'],
 ['Verabredungen','えきの まえで まちあわせましょう。','eki no mae de machiawasemashou',deText("de.34f21dd5b80f"),'Let us meet in front of the station.'],
 ['Verabredungen','ごめんなさい、すこし おくれます。','gomennasai, sukoshi okuremasu',deText("de.c393e00e4705"),'Sorry, I will be a little late.'],
 ['Verabredungen','もうすぐ つきます。','mousugu tsukimasu',deText("de.824e829f0783"),'I will be there soon.'],
 ['Verabredungen','また らいしゅうに しませんか。','mata raishuu ni shimasen ka',deText("de.689f58f357e0"),'Shall we do it next week instead?'],
 ['Verabredungen','きょうは とても たのしかったです。','kyou wa totemo tanoshikatta desu',deText("de.6d7a86c88457"),'Today was really fun.'],
 ['Verabredungen','また いっしょに いきましょう。','mata issho ni ikimashou','Lass uns bald wieder zusammen gehen.','Let us go together again.'],
 ['Verabredungen','きをつけて かえってね。','ki o tsukete kaette ne','Komm gut nach Hause!','Get home safely!'],
 ['Smalltalk','きょうは いい てんきですね。','kyou wa ii tenki desu ne',deText("de.0afe036820c0"),'Nice weather today, is it not?'],
 ['Smalltalk','しゅうまつは なにを しましたか。','shuumatsu wa nani o shimashita ka',deText("de.541448bcbc08"),'What did you do on the weekend?'],
 ['Smalltalk','しゅみは なんですか。','shumi wa nan desu ka',deText("de.d4f62e5b17c9"),'What are your hobbies?'],
 ['Smalltalk','にほんに どのくらい すんでいますか。','nihon ni dono kurai sunde imasu ka',deText("de.89111f1ac8a3"),'How long have you been living in Japan?'],
 ['Smalltalk','おひさしぶりです！','ohisashiburi desu',deText("de.97b3bc8e7de8"),'Long time no see!'],
 ['Smalltalk','おげんきでしたか。','ogenki deshita ka','Wie ging es dir?','Have you been well?'],
 ['Smalltalk','にほんごが とても じょうずですね。','nihongo ga totemo jouzu desu ne',deText("de.72170e799f95"),'Your Japanese is really good!'],
 ['Smalltalk','なるほど、わかりました。','naruhodo, wakarimashita',deText("de.3fd12d654712"),'I see, got it.'],
 ['Smalltalk','それは すごいですね！','sore wa sugoi desu ne',deText("de.46c454563c8f"),'That is amazing!'],
 ['Smalltalk','わたしも そう おもいます。','watashi mo sou omoimasu',deText("de.6593e23bbed9"),'I think so too.'],
 ['Arbeit & Schule','しつもんが あります。','shitsumon ga arimasu',deText("de.3be3d5f86a14"),'I have a question.'],
 ['Arbeit & Schule','もういちど せつめいして ください。','mou ichido setsumei shite kudasai',deText("de.8718dbdff2a8"),'Please explain it once more.'],
 ['Arbeit & Schule','しめきりは いつですか。','shimekiri wa itsu desu ka',deText("de.4ce63bfb7be0"),'When is the deadline?'],
 ['Arbeit & Schule','あとで おくります。','atode okurimasu',deText("de.6388b5633d47"),'I will send it later.'],
 ['Arbeit & Schule','かくにんして いただけますか。','kakunin shite itadakemasu ka',deText("de.1f951fd8548f"),'Could you check this?'],
 ['Arbeit & Schule','きゅうけいに しましょう。','kyuukei ni shimashou',deText("de.724cad5da5e3"),'Let us take a break.'],
 ['Arbeit & Schule','おさきに しつれいします。','osaki ni shitsurei shimasu',deText("de.0840ee700fd4"),'Excuse me for leaving first.'],
 ['Arbeit & Schule','おつかれさまでした！','otsukaresama deshita',deText("de.b333df707063"),'Thanks for your hard work!'],
 ['Arbeit & Schule','あしたは やすみです。','ashita wa yasumi desu',deText("de.78e91683b331"),'Tomorrow is my day off.'],
 ['Arbeit & Schule','かいぎは なんじからですか。','kaigi wa nanji kara desu ka',deText("de.3ec5cda89d36"),'What time does the meeting start?'],
 ['Telefon & Chat','もしもし、きこえますか。','moshimoshi, kikoemasu ka',deText("de.1d188cfb7038"),'Hello, can you hear me?'],
 ['Telefon & Chat','あとで でんわします。','atode denwa shimasu',deText("de.9d195afe5a67"),'I will call back later.'],
 ['Telefon & Chat','いま でんしゃの なかです。','ima densha no naka desu',deText("de.40a8493b86ef"),'I am on the train right now.'],
 ['Telefon & Chat','へんじが おそくて ごめんなさい。','henji ga osokute gomennasai',deText("de.dc497994bfb1"),'Sorry for the late reply.'],
 ['Telefon & Chat','めーるを おくりました。','meeru o okurimashita',deText("de.7bc1c81d6f3a"),'I sent you an email.'],
 ['Telefon & Chat','しゃしんを おくって ください。','shashin o okutte kudasai',deText("de.99ad5376dcbc"),'Please send me the photo.'],
 ['Telefon & Chat','ばってりーが もう ありません。','batterii ga mou arimasen',deText("de.7101f2a349f7"),'My battery is almost dead.'],
 ['Telefon & Chat','みゅーとに なって いますよ。','myuuto ni natte imasu yo',deText("de.cccc4e450457"),'You are on mute.'],
 ['Telefon & Chat','れんらく ありがとう！','renraku arigatou',deText("de.ebb5885746d6"),'Thanks for reaching out!'],
 ['Telefon & Chat','また れんらくします。','mata renraku shimasu',deText("de.5b0b1cd7adec"),'I will be in touch again.'],
 ['Unterwegs','まっすぐ いって ください。','massugu itte kudasai',deText("de.fca7f4d20e19"),'Please go straight ahead.'],
 ['Unterwegs','みぎに まがって ください。','migi ni magatte kudasai',deText("de.84d751cfddf3"),'Please turn right.'],
 ['Unterwegs','ひだりに まがって ください。','hidari ni magatte kudasai',deText("de.c865d812221c"),'Please turn left.'],
 ['Unterwegs','あるいて どのくらい かかりますか。','aruite dono kurai kakarimasu ka',deText("de.7c5e672715c3"),'How long does it take on foot?'],
 ['Unterwegs','ばすていは どこですか。','basutei wa doko desu ka',deText("de.3a32ff329fe5"),'Where is the bus stop?'],
 ['Unterwegs','みちに まよいました。','michi ni mayoimashita',deText("de.61a15918291b"),'I got lost.'],
 ['Unterwegs','この じゅうしょへ いきたいです。','kono juusho e ikitai desu',deText("de.b11a1dbf5a31"),'I would like to go to this address.'],
 ['Unterwegs','ここで とまって ください。','koko de tomatte kudasai',deText("de.bd2db217dd8e"),'Please stop here.'],
 ['Unterwegs','しゃしんを とって いただけますか。','shashin o totte itadakemasu ka',deText("de.d320b85ad7a1"),'Could you take a photo for me?'],
 ['Unterwegs','ちかくに こんびにが ありますか。','chikaku ni konbini ga arimasu ka',deText("de.2f43fb2ec456"),'Is there a convenience store nearby?']
];
// === Feature: Sentence Mining (+ SRS) ===
function isMinedSentence(jp){const s=String(jp||'').trim();return !!s&&(state.customWords||[]).some(w=>w.jp===s)}
function mineSentence(jp,de,rom=''){
 const s=String(jp||'').trim(),m=String(de||'').trim();
 if(!s||!m)return false;
 state.customWords=state.customWords||[];
 if(state.customWords.some(w=>w.jp===s))return false;
 const id='cw_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 state.customWords.push({id,jp:s,de:m,rom:String(rom||'').trim(),deck:tr("ui.6f4788dfa4e2")});
 state.reviewSchedule=state.reviewSchedule||{};
 state.reviewSchedule['cw->'+id]={due:today(),interval:1,ease:2.3,reps:0};
 save();
 return true;
}
function mineBtnHtml(jp,de,rom,extra=''){
 const mined=isMinedSentence(jp);
 return `<button type="button" class="btn secondary${mined?' mine-btn-on':''}" style="min-height:36px;padding:5px 10px;font-size:12px" data-mine-jp="${esc(jp)}" data-mine-de="${esc(de)}" data-mine-rom="${esc(rom||'')}" ${extra}${mined?' disabled':''}>${mined?tr("ui.17d38a3c0165"):tr("ui.c73ecef9dd8c")}</button>`;
}
function bindMineButtons(root=view){
 root.querySelectorAll('[data-mine-jp]').forEach(b=>{
  if(b.dataset.mineBound)return;
  b.dataset.mineBound='1';
  b.onclick=()=>{
   let meaning=String(b.dataset.mineDe||'').trim();
   if(!meaning&&b.dataset.mineNeedsMeaning==='1'){
    const answer=prompt(tr("ui.e4ed25a7c5c9"),'');
    meaning=answer===null?'':answer.trim();
    if(!meaning)return;
   }
   const ok=mineSentence(b.dataset.mineJp,meaning,b.dataset.mineRom);
   if(!ok)return;
   b.textContent=tr("ui.17d38a3c0165");
   b.classList.add('mine-btn-on');
   b.disabled=true;
   if(ok&&typeof showEePop==='function')showEePop(tr("ui.5e57743dc177"),1800);
  };
 });
}
let travelCat='Restaurant',showCardPhrase=null,showCardReturnIndex=null,showCardKeyHandler=null;
let travelQuery='';
function closeTravelShowCard(){
 if(showCardKeyHandler){document.removeEventListener('keydown',showCardKeyHandler,true);showCardKeyHandler=null}
 showCardPhrase=null;
 renderTravelGuide();
 const returnIndex=showCardReturnIndex;
 showCardReturnIndex=null;
 const trigger=view.querySelector(`[data-tshow="${returnIndex}"]`);
 if(trigger)trigger.focus()
}
function bindTravelShowCardA11y(){
 if(showCardKeyHandler){document.removeEventListener('keydown',showCardKeyHandler,true);showCardKeyHandler=null}
 const modal=$('#showCardModal');
 if(!modal||!showCardPhrase)return;
 const focusable=()=>[...modal.querySelectorAll('button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
 showCardKeyHandler=e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeTravelShowCard();return}
  if(e.key!=='Tab')return;
  const list=focusable();
  if(!list.length){e.preventDefault();modal.focus();return}
  const first=list[0],last=list[list.length-1],active=document.activeElement;
  if(e.shiftKey&&(active===first||!modal.contains(active))){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&(active===last||!modal.contains(active))){e.preventDefault();first.focus()}
 };
 document.addEventListener('keydown',showCardKeyHandler,true);
 modal.addEventListener('click',e=>{if(e.target===modal)closeTravelShowCard()});
 setTimeout(()=>{const close=$('#scClose');if(close)close.focus()},20)
}
function renderTravelGuide(){
 const cats=[...new Set(TRAVEL_PHRASES.map(x=>x[0]))];
 const catLbl=c=>isEn()?(TRAVEL_CAT_EN[c]||c):c;
 const pTxt=p=>isEn()&&p[4]?p[4]:p[3];
 const tq=travelQuery.trim().toLowerCase();
 const list=tq?TRAVEL_PHRASES.filter(x=>(x[0]+' '+catLbl(x[0])+' '+x[1]+' '+x[2]+' '+x[3]+' '+(x[4]||'')).toLowerCase().includes(tq)):TRAVEL_PHRASES.filter(x=>x[0]===travelCat);
 view.innerHTML=`${subBackBtn('more')}<section class="card"><h2>${tr("ui.b80b62b76c4c")}</h2><p class="muted">${tr("ui.e3ac4e87dce0", [TRAVEL_PHRASES.length, cats.length], [TRAVEL_PHRASES.length, cats.length])}</p><input id="travelSearch" class="cat-search" type="search" value="${esc(travelQuery)}" placeholder="${tr("ui.9b778839b21b")}" style="margin:8px 0">${tq?'':`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${cats.map(c=>`<button class="btn ${c===travelCat?'':'secondary'}" style="min-height:36px;padding:6px 10px" data-tcat="${esc(c)}">${esc(catLbl(c))}</button>`).join('')}</div>`}${list.map((p,i)=>`<div class="feedback" style="margin:8px 0;padding:12px">${tq?`<small class="pill" style="font-size:11px;padding:2px 7px;margin-bottom:4px;display:inline-block">${esc(catLbl(p[0]))}</small>`:''}<b lang="ja" style="font-size:18px;display:block">${esc(p[1])}</b><small class="muted" style="display:block">${esc(p[2])}</small><div style="margin:4px 0 8px">${esc(pTxt(p))}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn secondary" style="min-height:36px;padding:5px 10px" data-tsay="${i}" aria-label="${tr("ui.c68f58f07ba9")}">🔊</button><button class="btn secondary" style="min-height:36px;padding:5px 10px" data-tshow="${i}">${tr("ui.025a129c7538")}</button>${mineBtnHtml(p[1],pTxt(p),p[2])}</div></div>`).join('')||`<p class="empty">${tr("ui.4efa78579e85")}</p>`}</section>${showCardPhrase?`<div id="showCardModal" class="showcard-overlay" role="dialog" aria-modal="true" aria-label="${tr("ui.f7e80144b676")}"><div lang="ja" style="font-size:clamp(28px,8vw,46px);font-weight:800;line-height:1.5;margin-bottom:18px">${esc(showCardPhrase[1])}</div><p style="font-size:18px;color:var(--muted);margin:0 0 8px">${esc(showCardPhrase[2])}</p><p style="font-size:20px;margin:0 0 28px">${esc(pTxt(showCardPhrase))}</p><div style="display:flex;gap:10px"><button id="scSpeak" class="btn">${tr("ui.a96750dbb4a4")}</button><button id="scClose" class="btn secondary">${tr("ui.9738127012b7")}</button></div></div>`:''}`;
 const ts=$('#travelSearch');if(ts)ts.oninput=e=>{travelQuery=e.target.value;const pos=ts.selectionStart;renderTravelGuide();const ns=$('#travelSearch');if(ns){ns.focus();try{ns.setSelectionRange(pos,pos)}catch{}}};
 view.querySelectorAll('[data-tcat]').forEach(b=>b.onclick=()=>{travelCat=b.dataset.tcat;renderTravelGuide()});
 view.querySelectorAll('[data-tsay]').forEach(b=>b.onclick=()=>speakJapanese(list[Number(b.dataset.tsay)][1]));
 view.querySelectorAll('[data-tshow]').forEach(b=>b.onclick=()=>{showCardReturnIndex=Number(b.dataset.tshow);showCardPhrase=list[showCardReturnIndex];renderTravelGuide()});
 bindMineButtons(view);
 if($('#scSpeak'))$('#scSpeak').onclick=()=>speakJapanese(showCardPhrase[1]);
 if($('#scClose'))$('#scClose').onclick=closeTravelShowCard;
 bindTravelShowCardA11y();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{if(showCardKeyHandler){document.removeEventListener('keydown',showCardKeyHandler,true);showCardKeyHandler=null}showCardPhrase=null;tab=b.dataset.hubBack;render()});
}
function navGroupForTab(t){if(['flashcards','srsCloze','report','review'].includes(t))return'review';if(['dialogue','reading','grammar','writing','drills','canvas','commuter','blitz','dictation','numListen','signs','scenarios','simulators','flickTrainer','register','textReader','focusTimer','speechCheck','shadowing','listeningComp','games','parser','practice'].includes(t))return'practice';if(['roadmap','journal','exams','settings','dict','overrides','conjugator','kanjiFam','kanjiRadicals','custom','travelGuide','mediaHub','more'].includes(t))return'more';return t}
let lastHubTab='home';
let _autoNextTok=0;
function scheduleAutoNext(ok,sel){const tok=++_autoNextTok;if(!ok||!state.autoNext)return;setTimeout(()=>{if(tok!==_autoNextTok)return;const nx=view.querySelector(sel);if(nx&&!nx.disabled)nx.click()},900)}
function subBackBtn(target){const dest=target||lastHubTab||'home',key={practice:'shell.nav.practice',more:'shell.nav.more',learn:'shell.nav.learn',home:'shell.nav.home',review:'shell.nav.review',games:'shell.nav.games'}[dest];return `<button class="btn secondary sub-back" data-hub-back="${dest}">← ${key?tr(key):esc(dest)}</button>`}
function subModeBar(items,activeId){
 return `<div class="subtab-bar" role="tablist">${items.map(([id,lbl])=>`<button type="button" role="tab" aria-selected="${id===activeId}" class="subtab-btn${id===activeId?' active':''}" data-sub-mode="${id}">${lbl}</button>`).join('')}</div>`;
}
function bindSubModeBar(onSwitch){
 view.querySelectorAll('[data-sub-mode]').forEach(b=>b.onclick=()=>{const dest=b.dataset.subMode;if(onSwitch)onSwitch();stopMic();tab=dest;render()});
}
const PRACTICE_GROUPS=[
 {id:'speakListen',ico:'🎧',de:deText("de.06e8a68bb76e"),en:enText("en.0573aaec92be"),ids:['dialogue','listeningComp','numListen','shadowing','commuter','dictation']},
 {id:'readWrite',ico:'📖',de:'Lesen, Schreiben & Grammatik',en:enText("en.e291afb83c49"),ids:['reading','grammar','writing','canvas','parser','flickTrainer']},
 {id:'everyday',ico:'🏮',de:'Alltag & Kultur',en:enText("en.941e53cc5411"),ids:['scenarios','signs','register']},
 {id:'gamesSpeed',ico:'🎮',de:'Drills, Tempo & Spiele',en:enText("en.6959e767b585"),ids:['drills','games','focusTimer']}
];
let practiceFilterQuery='';
function trackPracticeRecent(id){
 if(!id||!PRACTICE_GROUPS.some(g=>g.ids.includes(id)))return;
 const arr=Array.isArray(state.practiceRecent)?state.practiceRecent.filter(x=>x!==id):[];
 arr.unshift(id);state.practiceRecent=arr.slice(0,4);save();
}
function togglePracticeFav(id){
 if(!id)return;
 const arr=Array.isArray(state.practiceFavs)?[...state.practiceFavs]:[];
 const ix=arr.indexOf(id);
 if(ix>=0)arr.splice(ix,1);else arr.unshift(id);
 state.practiceFavs=arr.slice(0,25);save();
}
function getPracticeToolsMeta(){
 const enConvs=conversations.filter(c=>isLevelEnabled(c[0])),enStories=stories.filter(s=>isLevelEnabled(s[0])),enWriting=writingTasks.filter(t=>isLevelEnabled(t.level));
 const dDone=Object.keys(state.dialogDone||{}).filter(k=>state.dialogDone[k]&&conversations[Number(k)]&&isLevelEnabled(conversations[Number(k)][0])).length;
 const rDone=Object.keys(state.readDone||{}).filter(k=>state.readDone[k]&&stories[Number(k)]&&isLevelEnabled(stories[Number(k)][0])).length;
 const enListen=listeningTasks.filter(t=>isLevelEnabled(t[1])),lPool=enListen.length?enListen:listeningTasks,lDone=lPool.filter(t=>(state.listenDone||{})[t[0]]).length;
 const wDone=Object.keys(state.writingDone||{}).filter(k=>state.writingDone[k]&&enWriting.some(t=>t.id===k)).length;
 const scnDone=Object.keys(state.scenarioDone||{}).filter(k=>state.scenarioDone[k]).length;
 const signsDone=Object.keys(state.signsDone||{}).filter(k=>state.signsDone[k]).length;
 const simEn=REAL_SIMULATORS.filter(s=>isLevelEnabled(s.level));
 const simDone=simEn.filter(s=>(state.simDone||{})[s.id]).length;
 return [
  {id:'dialogue',group:'speakListen',ico:'🗣️',title:tr("ui.768e635bfc87"),sub:tr("ui.c07b081bb9f1", [enConvs.length, activeLevelsLabel(), dDone], [enConvs.length, activeLevelsLabel(), dDone])},
  {id:'listeningComp',group:'speakListen',ico:'🎧',title:tr("ui.e6fcc2ef8080"),sub:tr("ui.2c0ffe649ce5", [lDone, lPool.length, activeLevelsLabel()], [lDone, lPool.length, activeLevelsLabel()])},
  {id:'numListen',group:'speakListen',ico:'💴',title:tr("ui.204880737c0a"),sub:tr("ui.8101bf131596")},
  {id:'shadowing',group:'speakListen',ico:'🎙️',title:tr("ui.898033053425"),sub:tr("ui.708116afa95d")},
  {id:'commuter',group:'speakListen',ico:'🎧',title:tr("ui.a6b8422350fe"),sub:tr("ui.4c24b5aee09f")},
  {id:'dictation',group:'speakListen',ico:'⌨️',title:tr("ui.423caee0f168"),sub:tr("ui.1112c09c956e")},
  {id:'reading',group:'readWrite',ico:'📖',title:tr("ui.2774c49eb33b"),sub:tr("ui.83acecd1e94f", [enStories.length, rDone], [enStories.length, rDone])},
  {id:'grammar',group:'readWrite',ico:'🧩',title:tr("ui.b1ba09fa695d"),sub:tr("ui.01ffe6bc2756", [grammarNotes.length, lDone, lPool.length], [grammarNotes.length, lDone, lPool.length])},
  {id:'writing',group:'readWrite',ico:'✍️',title:tr("ui.a39950e38174"),sub:tr("ui.598dd0b5ff6a", [enWriting.length, activeLevelsLabel(), wDone], [enWriting.length, activeLevelsLabel(), wDone])},
  {id:'canvas',group:'readWrite',ico:'🖌️',title:tr("ui.3b0fceafc67b"),sub:tr("ui.4401b3645373")},
  {id:'parser',group:'readWrite',ico:'🔍',title:tr("ui.0670c9d3e923"),sub:tr("ui.9a1d0f47badd")},
  {id:'flickTrainer',group:'readWrite',ico:'📱',title:tr("ui.b736fd4a9744"),sub:tr("ui.6b557a5f572a", [state.flickBest||0], [state.flickBest||0])},
  {id:'scenarios',group:'everyday',ico:'🛒',title:tr("ui.3afc55492ce0"),sub:tr("ui.759544ad33e1", [scnDone, MINI_SCENARIOS.length, simDone, simEn.length, activeLevelsLabel()], [scnDone, MINI_SCENARIOS.length, simDone, simEn.length, activeLevelsLabel()])},
  {id:'signs',group:'everyday',ico:'🪧',title:tr("ui.2a2fe545d349"),sub:tr("ui.021191e953cf", [signsDone, JP_SIGNS.length], [signsDone, JP_SIGNS.length])},
  {id:'register',group:'everyday',ico:'🎭',title:tr("ui.9f0ec82ec14f"),sub:tr("ui.e019a3e4b150")},
  {id:'drills',group:'gamesSpeed',ico:'🎯',title:tr("ui.b1267c9b14dd"),sub:tr("ui.4faf527bdb31")},
  {id:'games',group:'gamesSpeed',ico:'🎮',title:tr("ui.22ad4177821b"),sub:tr("ui.d1efba510b76")},
  {id:'focusTimer',group:'gamesSpeed',ico:'⏱️',title:tr("ui.49f2f9622bdf"),sub:tr("ui.ee8e5391a942")}
 ];
}
function renderPracticeHub(){
 const tools=getPracticeToolsMeta();
 const toolMap=new Map(tools.map(t=>[t.id,t]));
 const favIds=(Array.isArray(state.practiceFavs)?state.practiceFavs:[]).filter(id=>toolMap.has(id));
 const recIds=(Array.isArray(state.practiceRecent)?state.practiceRecent:[]).filter(id=>toolMap.has(id)&&!favIds.includes(id));
 const q=practiceFilterQuery.trim().toLowerCase();
 const col=state.practiceCollapsed&&typeof state.practiceCollapsed==='object'?state.practiceCollapsed:{};
 const allCollapsed=PRACTICE_GROUPS.every(g=>!!col[g.id]);
 const quickHtml=(favIds.length||recIds.length)?`<section class="card prac-quick">${favIds.length?`<div class="prac-quick-lbl">⭐ ${tr("ui.e3a001012cb9")}</div><div class="quick-chips">${favIds.map(id=>{const t=toolMap.get(id);return `<button type="button" class="quick-chip" data-quick-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`}).join('')}</div>`:''}${recIds.length?`<div class="prac-quick-lbl" style="${favIds.length?'margin-top:8px':''}">🕒 ${tr("ui.e2ca802d5f3e")}</div><div class="quick-chips">${recIds.map(id=>{const t=toolMap.get(id);return `<button type="button" class="quick-chip" data-quick-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`}).join('')}</div>`:''}</section>`:'';
 const groupsHtml=PRACTICE_GROUPS.map(g=>{
  const items=g.ids.map(id=>toolMap.get(id)).filter(t=>t&&(!q||(t.title+' '+t.sub).toLowerCase().includes(q)));
  if(!items.length)return'';
  const isOpen=q?true:!col[g.id];
  return `<details class="card prac-group" data-prac-group="${g.id}" ${isOpen?'open':''}><summary class="prac-group-sum"><span>${g.ico} <b>${esc(localePair(g.de,g.en))}</b> <small class="muted">(${items.length})</small></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="hub-list prac-group-list">${items.map(t=>{const fav=favIds.includes(t.id);return `<div class="hub-row"><button class="hub-item" data-go-tab="${t.id}"><span class="hub-ico">${t.ico}</span><span class="hub-body"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span><span class="hub-arrow">›</span></button><button type="button" class="hub-fav${fav?' on':''}" data-fav-tab="${t.id}" aria-pressed="${fav}" aria-label="${esc(fav?tr("ui.b93b795a14be"):tr("ui.4ea8fd154165"))}" title="${esc(tr("ui.eeec7a531756"))}">${fav?'⭐':'☆'}</button></div>`}).join('')}</div></details>`;
 }).join('')||`<section class="card empty">${tr("ui.31eaea1c926c")}</section>`;
 view.innerHTML=`<section class="card hero"><span class="pill">${tr("ui.3fe8d9bdd93a")} · ${tools.length} Tools</span><h2 style="margin-top:10px">${tr("ui.167e2773806a")}</h2><p class="muted" style="margin-bottom:10px">${tr("ui.7eadd5e8ae58")}</p><div class="prac-toolbar"><input id="practiceFilter" class="cat-search" type="search" value="${esc(practiceFilterQuery)}" placeholder="${tr("ui.81d9280b43f3")}" style="margin:0;flex:1"><button id="practiceToggleAll" type="button" class="btn secondary" style="min-height:42px;padding:6px 11px;font-size:12px;white-space:nowrap">${allCollapsed?tr("ui.4157ca8c871f"):tr("ui.e54373c67bb3")}</button></div></section>${quickHtml}<div id="practiceGroupsWrap">${groupsHtml}</div>`;
 const bindItems=root=>{
  root.querySelectorAll('[data-go-tab]').forEach(b=>b.onclick=()=>{const dest=b.dataset.goTab;trackPracticeRecent(dest);tab=dest;render()});
  root.querySelectorAll('[data-quick-tab]').forEach(b=>b.onclick=()=>{const dest=b.dataset.quickTab;trackPracticeRecent(dest);tab=dest;render()});
  root.querySelectorAll('[data-fav-tab]').forEach(b=>b.onclick=e=>{e.stopPropagation();togglePracticeFav(b.dataset.favTab);renderPracticeHub()});
  root.querySelectorAll('details[data-prac-group]').forEach(d=>d.addEventListener('toggle',()=>{if(practiceFilterQuery.trim())return;if(!state.practiceCollapsed||typeof state.practiceCollapsed!=='object')state.practiceCollapsed={};if(d.open)delete state.practiceCollapsed[d.dataset.pracGroup];else state.practiceCollapsed[d.dataset.pracGroup]=true;save();const bt=$('#practiceToggleAll');if(bt){const ac=PRACTICE_GROUPS.every(g=>state.practiceCollapsed&&state.practiceCollapsed[g.id]);bt.textContent=ac?tr("ui.4157ca8c871f"):tr("ui.e54373c67bb3")}}));
 };
 bindItems(view);
 const pf=$('#practiceFilter');
 if(pf)pf.oninput=e=>{practiceFilterQuery=e.target.value;const st=pf.selectionStart;renderPracticeHub();const nf=$('#practiceFilter');if(nf){nf.focus();try{nf.setSelectionRange(st,st)}catch{}}};
 const ta=$('#practiceToggleAll');
 if(ta)ta.onclick=()=>{const nowAll=PRACTICE_GROUPS.every(g=>state.practiceCollapsed&&state.practiceCollapsed[g.id]);state.practiceCollapsed={};if(!nowAll)for(const g of PRACTICE_GROUPS)state.practiceCollapsed[g.id]=true;save();renderPracticeHub()};
}
// Punkt 101: Deterministisches "Wort des Tages"
function wordOfTheDay(){
 const pool=[];
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  for(let i=0;i<u.items.length;i++)if(isLevelEnabled(wordLevel(u,i)))pool.push({unit:u,index:i});
 }
 if(!pool.length){
  for(const u of units){
   if(u.id==='hira'||u.id==='kata')continue;
   for(let i=0;i<u.items.length;i++)pool.push({unit:u,index:i});
  }
 }
 if(!pool.length)return null;
 const d=today();
 let h=2166136261>>>0;
 for(let i=0;i<d.length;i++){h^=d.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
 const pick=pool[h%pool.length];
 const item=pick.unit.items[pick.index],key=itemId(pick.unit,pick.index),lvl=wordLevel(pick.unit,pick.index);
 return{unit:pick.unit,index:pick.index,item,key,lvl};
}
function renderWotdCardHtml(){
 const w=wordOfTheDay();if(!w)return'';
 const bm=isBookmarked(w.key);
 const surface=w.lvl==='B2'?b2KanjiSurface(w.item):w.item[0];
 const ruby=w.lvl==='B2'?`<div class="reading" lang="ja">${b2KanjiRubyHtml(w.item)}</div>`:(w.lvl==='B1'&&state.kanjiHelp?kanjiWordHelp(w.unit,w.index):'');
 const ex=getExample(w.key);
 return `<section id="wotdCard" class="card"><div class="row"><b style="font-size:15px">${tr("ui.1083289d2c98")}</b><span class="pill">${esc(levelWithJlpt(w.lvl))}</span></div><div class="question" lang="ja" style="margin:12px 0 4px">${esc(surface)}</div>${ruby}${state.romaji?`<div class="reading">${esc(wordRomaji(w.unit,w.index))}</div>`:''}<p style="text-align:center;font-weight:700;font-size:18px;margin:4px 0 6px">${esc(wordMeaning(w.unit,w.index))}</p><p class="muted" style="text-align:center;font-size:12px;margin:0 0 10px">${w.unit.icon} ${esc(unitTitle(w.unit))}</p>${ex?`<div class="feedback" style="margin:8px 0;font-size:13px"><b lang="ja">${esc(ex[0])}</b><br><small>${esc(ex[1])}</small></div>`:''}${(()=>{const vf=factByJp(w.item[0]);return vf?`<div class="feedback" style="margin:8px 0;font-size:12.5px;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent)"><b>💡 ${tr("ui.e13625c1a30d")}:</b> ${esc(isEn()?vf[5]:vf[4])}</div>`:''})()}<div class="row" style="gap:8px;margin-top:8px"><button id="wotdSpeak" type="button" class="btn secondary" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="wotdBm" type="button" class="btn ${bm?'':'secondary'}" style="flex:1" aria-pressed="${bm}">${bm?tr("ui.58f46b238007"):tr("ui.3ce1000afc26")}</button><button id="wotdEdit" type="button" class="btn secondary" aria-label="${tr("ui.10885ef98850")}">✏️</button></div></section>`;
}
// Stufe 20: Saisonale Hintergrund-Effekte & Fakt des Tages (60 kuratierte Einträge, DE & EN)
let rareSeasonFx='';
const RARE_BG_FX=[['lanterns','🏮 Himmelslaternen (Tōrō)','🏮 Sky Lanterns (Tōrō)'],['meteors','🌠 Sternschnuppen (Nagareboshi)','🌠 Shooting Stars (Nagareboshi)'],['goldsakura','✨ Goldene Sakura','✨ Golden Sakura'],['cranes','🦢 Papierkraniche (Orizuru)','🦢 Paper Cranes (Orizuru)']];
function resolveSeason(){
 const pref=state.seasonFx||'auto';
 if(pref==='off')return'off';
 if(rareSeasonFx)return rareSeasonFx;
 if(['spring','summer','autumn','winter'].includes(pref))return pref;
 const m=new Date().getMonth()+1;
 if(m>=3&&m<=5)return'spring';
 if(m>=6&&m<=8)return'summer';
 if(m>=9&&m<=11)return'autumn';
 return'winter';
}
let _lastSeason='';
function syncSeasonFx(){
 const el=$('#seasonBg');if(!el)return;
 const s=resolveSeason();
 if(s===_lastSeason)return;
 _lastSeason=s;
 el.className=s==='off'?'':'s-'+s;
 if(s==='off'){el.innerHTML='';return}
 const parts=[],cnt=s==='meteors'?6:s==='cranes'?8:16;
 for(let i=0;i<cnt;i++){
  const x=((i*6.5+3+((i*17)%5))%96).toFixed(1);
  const y=(12+((i*23)%72)).toFixed(1);
  const d=(s==='meteors'?5+(i%3)*2:s==='cranes'?14+(i%4)*3:10+(i%5)*2.4+(s==='summer'||s==='lanterns'?2:0)).toFixed(1);
  const dl=(-(i*1.37)).toFixed(2);
  const sz=(s==='winter'?5+(i%4)*1.8:s==='summer'?6+(i%3)*2.5:10+(i%4)*2.5).toFixed(1);
  const dr=(((i%2?1:-1)*(18+(i%4)*11))).toFixed(0);
  const rot=(((i%2?1:-1)*(160+(i%5)*45))).toFixed(0);
  parts.push(`<span class="s-pt" style="--x:${x}%;--y:${y}%;--d:${d}s;--dl:${dl}s;--sz:${sz}px;--dr:${dr}px;--rot:${rot}deg">${s==='cranes'?'🦢':''}</span>`);
 }
 el.innerHTML=parts.join('');
}
const VOCAB_FACTS=[
 ['ありがとう','arigatou','Danke','Thank you',deText("de.dd9e72efaa7e"),'Literally "hard to exist / rare" (有り難う), originally expressing wonder at something precious and unexpected.'],
 ['さようなら','sayounara',deText("de.0221b9612c86"),'Goodbye',deText("de.8c8172755a09"),'Comes from "sayou naraba" ("if that is so") and is mainly used for long farewells; daily speech prefers "ja ne" or "mata ne".'],
 ['いただきます','itadakimasu',deText("de.1c46db2b9bad"),'Thanks for the meal (before eating)',deText("de.18e91ec9b594"),'Literally "I humbly receive" — thanking cooks, farmers, and the plants or animals that became the meal.'],
 ['ごちそうさまでした','gochisousama deshita',deText("de.37cec7125f57"),'Thank you for the meal (after eating)',deText("de.f97c3997d782"),'"Chisou" (馳走) originally meant "running around", referring to hosts hurrying afar to gather fine ingredients for guests.'],
 ['ねこ','neko','Katze','Cat',deText("de.06d3556a1a1f"),'Maneki-neko ("beckoning cats") are good-luck charms: a raised right paw invites wealth, the left invites customers.'],
 ['さくら','sakura',deText("de.4032f6485747"),'Cherry blossom',deText("de.e6a262db4bb2"),'Sakura’s brief bloom symbolizes life’s impermanence (mono no aware); flower-viewing picnics underneath are called hanami.'],
 ['こんびに','konbini','Convenience Store','Convenience store',deText("de.c9138c24f20c"),'Short for "convenience store". Japanese konbini handle far more than snacks: utility bills, printing, tickets, and parcel pickups.'],
 ['でんしゃ','densha','Zug','Train',deText("de.2a70d630e725"),'Literally "electric car" (電車). Japanese railways track delays down to the second and issue delay certificates for commuters.'],
 ['おんせん','onsen',deText("de.b29b892d1b65"),'Hot spring',deText("de.efe8a1a2f957"),'Thanks to volcanic activity, Japan has over 27,000 hot springs; to qualify as an onsen, water must be naturally heated or mineral-rich.'],
 ['たいふう','taifuu','Taifun','Typhoon',deText("de.150b9ebe3c7e"),'Most typhoons hit Japan between August and October, and the word shares deep linguistic roots with English "typhoon".'],
 ['つなみ','tsunami','Tsunami','Tsunami',deText("de.dab1373e9598"),'An international loanword from Japanese: "tsu" (津, harbor) + "nami" (波, wave) — literally "harbor wave".'],
 ['からおけ','karaoke','Karaoke','Karaoke',deText("de.13f7022635cd"),'From "kara" (空, empty) + "oke" (short for orchestra) — literally "empty orchestra", pioneered in Japan in the 1970s.'],
 ['えもじ','emoji','Emoji','Emoji',deText("de.649cb66fc0e4"),'Unrelated to English "emotion"! "e" (絵) means picture and "moji" (文字) means character — literally "picture character".'],
 ['おりがみ','origami','Origami','Origami',deText("de.667e8b4b8801"),'From "ori" (fold) + "kami" (paper). Through sequential voicing (rendaku), kami softens to gami: origami.'],
 ['すし','sushi','Sushi','Sushi',deText("de.9fc9acc558e2"),'Originated as a preservation method (narezushi) fermenting salted fish in rice — originally the rice was discarded.'],
 ['らーめん','raamen','Ramen','Ramen',deText("de.73a77ff1db40"),'Adapted from Chinese noodle soup, Japan evolved iconic regional styles like shoyu (Tokyo), miso (Sapporo), and tonkotsu (Hakata).'],
 ['おちゃ','ocha','Tee','Tea',deText("de.bff267a830a9"),'The prefix "o" adds politeness. Without further specification, "ocha" in Japan almost always means unsweetened green tea.'],
 ['まつり','matsuri','Fest / Festival','Festival',deText("de.00f38a05faad"),'Traditional matsuri are tied to Shinto shrines, featuring portable shrines (mikoshi), taiko drums, and festival food stalls.'],
 ['もみじ','momiji','Ahorn / Herbstlaub','Autumn leaves / maple',deText("de.6752c471ad5b"),'Viewing autumn foliage is called "momijigari" (literally "maple hunting"), autumn’s counterpart to spring hanami.'],
 ['ゆき','yuki','Schnee','Snow',deText("de.0e182d889653"),'Northern Japan (e.g., Sapporo and the Japanese Alps) is among the snowiest places on Earth, hosting giant snow festivals each February.'],
 ['つき','tsuki','Mond','Moon',deText("de.7f9bf711a070"),'In Japanese folklore, the moon shows not a man, but a rabbit pounding mochi (rice cakes).'],
 ['あめ','ame','Regen','Rain',deText("de.a90423b18468"),'"Ame" means rain — and with a different pitch accent (and kanji 飴), it means candy! Pitch accent tells them apart.'],
 ['にじ','niji','Regenbogen','Rainbow',deText("de.55f296a3094a"),'The kanji 虹 contains the insect radical (虫) because ancient legends pictured the rainbow as a sky dragon or serpent.'],
 ['やま','yama',deText("de.c77f8b3a7afa"),'Mountain',deText("de.a8e29bf906b0"),'About three quarters of Japan is mountainous. Mount Fuji (3,776 m) is the tallest peak and an active volcano.'],
 ['うみ','umi','Meer','Sea',deText("de.007cdd25e0c8"),'As an island nation, Japan has an extraordinarily long coastline, shaping its cuisine, climate, and seasonal traditions.'],
 ['はな','hana','Blume','Flower',deText("de.42c99cd5f2fc"),'Same kana, different pitch: "hana" means both flower (花) and nose (鼻). Context almost always makes the meaning clear.'],
 ['いぬ','inu','Hund','Dog',deText("de.49a8a72004fb"),'Hachikō, the loyal Akita dog, waited daily at Shibuya Station for nearly 10 years; his statue is now Tokyo’s iconic meeting spot.'],
 ['さかな','sakana','Fisch','Fish',deText("de.b3a26f6ac042"),'Originally "sakana" (肴) meant any side dish served with sake ("sa" = alcohol, "na" = side) before shifting to mean fish.'],
 ['ごはん','gohan','Reis / Mahlzeit','Rice / meal',deText("de.e0b0152f3d44"),'Rice is so central that "gohan" means both cooked rice and "meal" in general (e.g., asagohan = breakfast).'],
 ['みず','mizu',deText("de.f9d96ea6c488"),'Water',deText("de.6c00f65af385"),'"Mizu" specifically means cold or room-temperature water; hot water has its own word in Japanese: "oyu" (お湯).'],
 ['しんかんせん','shinkansen','Shinkansen (Hochgeschwindigkeitszug)','Shinkansen (bullet train)',deText("de.01de04217060"),'Literally "new trunk line". Running since 1964 at up to 320 km/h, the Shinkansen is renowned for punctuality and safety.'],
 ['まんが','manga','Manga (Comic)','Manga (comic)',deText("de.f7924faf8e12"),'Literally "whimsical pictures", the term was popularized in the 19th century by ukiyo-e artist Hokusai’s sketchbooks.'],
 ['あにめ','anime','Anime','Anime',deText("de.8a6ffb5ee668"),'In Japan, "anime" (from animation) refers to ALL animated films and shows — including Western ones.'],
 ['せんせい','sensei','Lehrkraft / Meister/in','Teacher / master',deText("de.cf697f495444"),'Literally "born before" (先生). Used respectfully not just for teachers, but also for doctors, lawyers, and manga artists.'],
 ['せんぱい','senpai',deText("de.26c93edf4630"),'Senior (school/work)',deText("de.194daac2d781"),'The senpai–kōhai relationship shapes schools, clubs, and offices: seniors mentor and guide newer members (kōhai).'],
 ['ともだち','tomodachi','Freund / Freundin','Friend',deText("de.30f9dc7500b7"),'Although "-tachi" usually marks plurals, in "tomodachi" it is fused into the singular word for a single friend.'],
 ['かぞく','kazoku','Familie','Family',deText("de.af67adb4106d"),'Japanese uses humble words for your own family (haha = my mother) and polite ones for someone else’s (okaasan).'],
 ['おはよう','ohayou','Guten Morgen','Good morning',deText("de.59f041de50e3"),'Literally "it is early". In offices and entertainment, people often say "ohayou gozaimasu" even in the afternoon when first meeting.'],
 ['こんにちは','konnichiwa',deText("de.37006b8816cc"),'Hello / good afternoon',deText("de.f1ef38b48ba0"),'Short for an old question meaning "How is today?" — that’s why its final syllable is spelled with the topic particle は (wa).'],
 ['すみません','sumimasen','Entschuldigung / Danke','Excuse me / sorry / thanks',deText("de.369436b9e4fa"),'A true Swiss-army word: it serves as "sorry", "excuse me" (to call staff), and even "thank you for the trouble".'],
 ['おつかれさまです','otsukaresama desu',deText("de.667c999aa057"),'Good work / thank you for your effort',deText("de.06cc39645e7c"),'One of the most used workplace phrases: literally "you have become tired", acknowledging someone’s effort.'],
 ['がんばる','ganbaru','sein Bestes geben','To do one’s best',deText("de.47d34f7f9662"),'Japan’s classic cheer ("ganbatte!"). It emphasizes persistence and steady effort rather than mere luck.'],
 ['だいじょうぶ','daijoubu','in Ordnung / okay','Okay / alright',deText("de.9c9db75efe66"),'Historically meant "a great, reliable man"; today "daijoubu?" simply asks if everything is alright or if you need help.'],
 ['もったいない','mottainai',deText("de.5ad7791bbcb2"),'Wasteful / what a shame',deText("de.2d16363848ca"),'Famous for expressing regret over wasting food, time, or resources — deeply tied to Japanese sustainability culture.'],
 ['しょうがない','shou ga nai','da kann man nichts machen','It can’t be helped',deText("de.0f2f0c6dd3bf"),'Expresses calm acceptance of things beyond one’s control — roughly "there’s nothing we can do about it".'],
 ['かわいい','kawaii',deText("de.88707d246a40"),'Cute',deText("de.725cc5dc612e"),'Derived from an old word meaning "pitiful/embarrassing", it evolved into a global pillar of Japanese pop culture and design.'],
 ['おいしい','oishii','lecker','Delicious',deText("de.d9a8065539b4"),'Comes from an old word "ishii" (good/admirable) plus polite "o" — now the go-to compliment at the table.'],
 ['いってきます','ittekimasu',deText("de.2f3ada49a0ea"),'I’m heading out (and will be back)',deText("de.a9667c5f1193"),'Literally "I go and come back" — a reassuring daily promise when leaving home; the reply is "itterasshai".'],
 ['ただいま','tadaima',deText("de.de7d2d7222c1"),'I’m home',deText("de.abc03cf3cdd0"),'Short for "tadaima kaerimashita" ("I have just returned"). The household replies with "okaerinasai".'],
 ['おかえりなさい','okaerinasai',deText("de.8094ae79b7a6"),'Welcome back',deText("de.0b7cb223a3b2"),'The warm greeting for someone returning home — distinct from "irasshaimase" used for guests or shop customers.'],
 ['はじめまして','hajimemashite','Freut mich (Erstbegegnung)','Nice to meet you (first time)',deText("de.54c35878a9a2"),'From the verb "hajimeru" (to begin) — literally greeting the beginning of a new acquaintance.'],
 ['よろしく おねがいします','yoroshiku onegaishimasu',deText("de.1e6a7d46cb31"),'Please treat me well / looking forward to working with you',deText("de.a62d996e49e3"),'Hard to translate literally: it asks for goodwill and smooth cooperation, whether meeting someone or ending an email.'],
 ['ほん','hon','Buch','Book',deText("de.74caa11eacdb"),'The kanji 本 means "book", "origin", and "main" (as in 日本, origin of the sun) — and doubles as the counter for long objects.'],
 ['でんわ','denwa','Telefon','Telephone',deText("de.a406241d01cb"),'Literally "electric speech" (電話). On Japanese trains, passengers switch phones to silent ("manner mode") and avoid calls.'],
 ['とけい','tokei','Uhr','Clock / watch',deText("de.f49b0447d943"),'Literally "time measurer" (時計), used for both wristwatches and wall clocks.'],
 ['おかね','okane','Geld','Money',deText("de.69508cb94aaf"),'"Kane" (金) originally means metal or gold; with the polite prefix "o", it becomes the everyday word for money.'],
 ['くつ','kutsu','Schuhe','Shoes',deText("de.ab1cde5374f6"),'In Japanese homes, temples, and many traditional restaurants, shoes come off at the entrance step (genkan).'],
 ['かさ','kasa','Regenschirm','Umbrella',deText("de.a5fab824ae4d"),'Clear vinyl umbrellas are sold at nearly every konbini for a few hundred yen, and shops provide umbrella racks outside.'],
 ['りょかん','ryokan','japanisches Gasthaus','Traditional Japanese inn',deText("de.1f2ba640d025"),'Ryokan feature tatami floors, futon bedding, yukata robes, and often multi-course kaiseki dinners plus hot-spring baths.'],
 ['べんとう','bentou','Lunchbox (Bento)','Boxed lunch (bento)',deText("de.1971aee8e181"),'Derived from a word meaning "convenient". Train stations sell beloved regional boxed lunches called "ekiben".'],
 ['いち','ichi','eins','one',deText("de.65eb2965bc2c"),'In calligraphy and contracts, 一 is often replaced by 壱 to prevent anyone from altering the number with extra strokes.'],
 ['さん','san','drei','three',deText("de.d1d27c481f51"),'Three is often lucky in Japan, echoed in the proverb "sandome no shoujiki" (third time’s the charm).'],
 ['よん','yon','vier','four',deText("de.e30b7fb9583c"),'Its older reading "shi" sounds like the word for death (死), so hospitals and hotels often skip floor 4 or say "yon".'],
 ['なな','nana','sieben','seven',deText("de.95405c0a73e7"),'People favor "nana" over "shichi" in everyday speech to avoid confusion with "ichi" (1) or "shi" (4).'],
 ['はち','hachi','acht','eight',deText("de.b4ea4341c287"),'Eight is considered lucky because 八 widens at the bottom (suehirogari), symbolizing expanding prosperity.'],
 ['きゅう','kyuu','neun','nine',deText("de.5ffad4526c1c"),'The reading "ku" sounds like suffering (苦), so "kyuu" is preferred and room 9 is sometimes skipped in hospitals.'],
 ['じゅう','juu','zehn','ten',deText("de.68d549dccfde"),'The kanji 十 is the foundation of Japanese counting: 11 is literally "10+1" (juuichi) and 20 is "2×10" (nijuu).'],
 ['はし','hashi',deText("de.b07c91680bb1"),'chopsticks / bridge',deText("de.63e95b0025e7"),'A classic pitch-accent trio: depending on pitch, "hashi" means chopsticks (箸), bridge (橋), or edge (端).'],
 ['かみ','kami','Papier / Haar / Gott','paper / hair / god',deText("de.4b9d2516f676"),'Depending on kanji and pitch, "kami" means god/spirit (神), paper (紙), or hair (髪).'],
 ['さけ','sake','Sake / Lachs','sake / salmon',deText("de.1e3558e742e5"),'In Japan "sake" means alcohol in general (rice wine is "nihonshu") — and with kanji 鮭, it means salmon!'],
 ['かえる','kaeru',deText("de.24a423a7b1fa"),'frog / to return',deText("de.77ef741e73f1"),'Since "kaeru" means both frog and "to return", frog charms are popular tokens for safe journeys home.'],
 ['のり','nori',deText("de.952a73fb366a"),'seaweed / glue',deText("de.027892da82ac"),'Same reading: "nori" means both toasted seaweed (海苔) and glue/paste (糊).'],
 ['しろ','shiro',deText("de.a61fcf7def56"),'white / castle',deText("de.1ba32a2095aa"),'Many Japanese castles (shiro, 城), like Himeji, are plastered bright white (shiro, 白) — earning the nickname White Heron Castle.'],
 ['びょういん','byouin','Krankenhaus','hospital',deText("de.8fd8e1a533f7"),'Watch the vowel length: "byouin" is hospital, while "biyouin" (with bi = beauty) is a hair salon!'],
 ['あか','aka','Rot','red',deText("de.c51e65ecfead"),'Red symbolizes energy and protection in Japan, which is why Shinto torii gates are painted bright vermilion.'],
 ['あお','ao',deText("de.1f2164db2920"),'blue / green',deText("de.79be882731d4"),'Historically "ao" covered green too — so Japanese still calls a green traffic light "aoshingou" (blue signal).'],
 ['くろ','kuro','Schwarz','black',deText("de.52485d8ec6ad"),'Black is worn for formal funerals and weddings, and in idioms "kuroi" can hint at something shady.'],
 ['みどり','midori',deText("de.3e954f2439c8"),'green',deText("de.8e3fcbbf1bf8"),'Originally meaning "young sprout", "midori" only became clearly distinct from "ao" (blue) in modern Japanese.'],
 ['きいろ','kiiro','Gelb','yellow',deText("de.13d681f44c12"),'Literally "yellow color". Yellow caps and bags are widely used by Japanese schoolchildren for road safety.'],
 ['ちゃいろ','chairo','Braun','brown',deText("de.7db5f92c7a1c"),'Literally "tea color" (茶色), named after the hue of brewed tea.'],
 ['ぴんく','pinku','Rosa / Pink','pink',deText("de.948cd472256c"),'A loanword from English used alongside the traditional Japanese word "momoiro" (peach color).'],
 ['はる','haru',deText("de.fe30bab0c2aa"),'spring',deText("de.91bbe7ae2aea"),'In Japan, spring marks not just sakura season, but the start of the new school and fiscal year on April 1.'],
 ['なつ','natsu','Sommer','summer',deText("de.3c299cc1bc51"),'Japanese summers are iconic for cicadas, fireworks (hanabi), wind chimes (fuurin), and chilled somen noodles.'],
 ['あき','aki','Herbst','autumn',deText("de.5546a9cb3dbd"),'Autumn is celebrated as the season of reading, art, sports, and hearty food ("autumn of appetite").'],
 ['ふゆ','fuyu','Winter','winter',deText("de.3a52662941a4"),'In winter, heated tables under blankets (kotatsu) and bubbling hot pots (nabe) define cozy home life.'],
 ['そら','sora','Himmel','sky',deText("de.006bdc67b287"),'The kanji 空 means both "sky" and "empty" (as in karate = empty hand, karaoke = empty orchestra).'],
 ['ほし','hoshi','Stern','star',deText("de.99d5300557de"),'During the Tanabata star festival (July 7), people write wishes on colorful paper strips and hang them on bamboo.'],
 ['かぜ','kaze',deText("de.2870d632b2c6"),'wind / cold (illness)',deText("de.4121cc476d73"),'Same pronunciation: "kaze" means both wind (風) and a cold (風邪), reflecting an old belief that illness came on the wind.'],
 ['かみなり','kaminari','Donner / Blitz','thunder / lightning',deText("de.c1d242eadff9"),'Literally "roar of the gods". Folklore jokingly warns children to hide their belly buttons from the thunder god Raijin.'],
 ['じしん','jishin','Erdbeben','earthquake',deText("de.36b5c9078ec3"),'Careful: "jishin" can mean earthquake (地震), confidence (自信), or oneself (自身) depending on kanji.'],
 ['しま','shima','Insel','island',deText("de.3c99cf05515e"),'Japan comprises over 14,000 islands; the four main ones are Honshu, Hokkaido, Kyushu, and Shikoku.'],
 ['かわ','kawa','Fluss','river',deText("de.86c031ac7589"),'Many Japanese place names contain "kawa" or "gawa" (river), such as Kanagawa and Edogawa.'],
 ['たけ','take','Bambus','bamboo',deText("de.ec5cec366649"),'Bamboo symbolizes flexibility and resilience in Japan and features in classic tales like Princess Kaguya.'],
 ['まつ','matsu','Kiefer / warten','pine / to wait',deText("de.46e92c11a6d0"),'Evergreen pines symbolize longevity in Japan — and share the exact pronunciation "matsu" with the verb "to wait".'],
 ['うめ','ume',deText("de.12dbc109a902"),'plum blossom',deText("de.398bd6bd3ba6"),'Ume blossoms open in February before sakura, heralding the coming spring.'],
 ['きく','kiku',deText("de.953c0c07b4d2"),'chrysanthemum / to listen',deText("de.3b5b5250ecc1"),'The 16-petal chrysanthemum is Japan’s Imperial Seal; "kiku" also means "to listen" or "to ask".'],
 ['あじさい','ajisai','Hortensie','hydrangea',deText("de.02318c77068f"),'Hydrangeas bloom during Japan’s rainy season (tsuyu, June–July) and brighten temples across the country.'],
 ['ひまわり','himawari','Sonnenblume','sunflower',deText("de.fdd4bb502644"),'Literally "sun-turning" (向日葵). Vast sunflower fields are a beloved summer day-trip attraction.'],
 ['たんぽぽ','tanpopo',deText("de.a0b10b1ce9ce"),'dandelion',deText("de.0602b3078261"),'A playful, rhythmic Japanese name historically linked to the sound of small hand drums.'],
 ['はなび','hanabi','Feuerwerk','fireworks',deText("de.5172eb1b6a53"),'Literally "fire flowers" (花火). Major summer fireworks festivals in Japan often last an hour or more.'],
 ['おにぎり','onigiri',deText("de.21aba370057b"),'rice ball',deText("de.db10bb045569"),'From "nigiru" (to shape by hand). Konbini wrappers keep the seaweed crisp until the very second you unwrap it.'],
 ['てんぷら','tempura','Tempura','tempura',deText("de.32d518279bf5"),'Inspired by 16th-century Portuguese frying methods (Latin "quatuor tempora"), then refined in Japan.'],
 ['やきとり','yakitori',deText("de.1bd3019e1eda"),'grilled chicken skewers',deText("de.3c8d6a7222c3"),'Literally "grilled bird" (焼き鳥), cooked over charcoal and seasoned with salt (shio) or sweet soy glaze (tare).'],
 ['たこやき','takoyaki',deText("de.abf8f4dcf172"),'octopus balls',deText("de.04bd89804099"),'An Osaka street-food classic: savory batter balls filled with octopus and topped with waving bonito flakes.'],
 ['おこのみやき','okonomiyaki','Japanischer Pfannkuchen','savory pancake',deText("de.4aa694a0c471"),'Literally "grilled as you like it" (okonomi = preference, yaki = grill), famous in Osaka and Hiroshima styles.'],
 ['かれー','karee','Curry','curry',deText("de.2690048707aa"),'Introduced via Britain in the Meiji era, Japanese curry rice is now one of Japan’s top comfort foods.'],
 ['まっちゃ','matcha',deText("de.b8460954d549"),'matcha',deText("de.502587a81b72"),'Literally "powdered tea" (抹茶). Shading the tea leaves before harvest creates its vivid color and umami sweetness.'],
 ['びーる','biiru','Bier','beer',deText("de.f77e9734d089"),'Borrowed from Dutch "bier" during the Edo period. Izakaya visits often begin with "toriaezu biiru!" (beer first!).'],
 ['わさび','wasabi','Wasabi','wasabi',deText("de.100927f3fb9e"),'True wasabi grows in cold, pure mountain streams; outside Japan, green paste is often dyed horseradish.'],
 ['うどん','udon','Udon-Nudeln','udon noodles',deText("de.6514eeeaa0d2"),'Thick wheat noodles, so iconic in Kagawa Prefecture that it nicknames itself the "Udon Prefecture".'],
 ['そば','soba','Soba-Nudeln','soba noodles',deText("de.5a5004f773a4"),'Buckwheat noodles eaten on New Year’s Eve ("toshikoshi soba") to wish for a long, resilient life.'],
 ['みそしる','misoshiru','Misosuppe','miso soup',deText("de.b5f7ce366989"),'A daily staple typically sipped directly from the bowl rather than eaten with a spoon.'],
 ['とうふ','toufu','Tofu','tofu',deText("de.01cf797d3af8"),'Literally "bean curd" (豆腐). Common types include silky kinugoshi and firmer momen tofu.'],
 ['しょうゆ','shouyu',deText("de.5bc330fa7eea"),'soy sauce',deText("de.2d7fe01a531c"),'Soy sauce is rich in umami, fermented from soybeans, wheat, salt, and koji culture.'],
 ['しお','shio','Salz','salt',deText("de.869de35b12ec"),'In Shinto, salt purifies — sumo wrestlers toss it into the ring before bouts, and shops place small salt piles outside.'],
 ['さとう','satou','Zucker','sugar',deText("de.3b9c650a44c0"),'The kanji 糖 appears in health terms too, such as blood sugar (kettou).'],
 ['たまご','tamago','Ei','egg',deText("de.0418b5e08635"),'Strict safety standards make eggs widely eaten raw over hot rice (tamago kake gohan) in Japan.'],
 ['りんご','ringo','Apfel','apple',deText("de.9509acc558c5"),'Aomori Prefecture in northern Japan is famous for giant, sweet apples.'],
 ['みかん','mikan','Mandarine','mandarin orange',deText("de.a859ceeb5ec8"),'Seedless mikan are Japan’s quintessential winter snack, often eaten under a warm kotatsu table.'],
 ['いちご','ichigo','Erdbeere','strawberry','Spannendes Wortspiel: „ichi-go“ (1-5) klingt genau wie Erdbeere – weshalb viele Erdbeer-Events am 15. Januar (1/15) stattfinden.','A fun pun: "ichi-go" sounds like 1-5, so strawberry festivals often land on January 15 (1/15).'],
 ['すいか','suika','Wassermelone','watermelon',deText("de.089a53cd3b47"),'Literally "western melon" (西瓜). At summer beaches, people play suikawari — blindfolded watermelon splitting.'],
 ['もも','momo','Pfirsich','peach',deText("de.08b23069e894"),'Central to the classic folktale Momotaro, the hero born from a giant floating peach.'],
 ['ぶどう','budou','Traube','grape',deText("de.d5cd29f245ab"),'Japan is famous for prized luxury grapes like Shine Muscat, frequently given as high-end gifts.'],
 ['にんにく','ninniku','Knoblauch','garlic',deText("de.04a9fb958906"),'Originally linked to a Buddhist term for "endurance" (忍辱), referring to enduring its pungent aroma.'],
 ['しょうが','shouga','Ingwer','ginger',deText("de.2ddcfb474fc6"),'Pickled ginger (gari) served with sushi cleanses the palate between bites.'],
 ['きつね','kitsune','Fuchs','fox',deText("de.e2285abcc6d7"),'In Shinto, foxes are messengers of Inari (deity of rice) and famous shapeshifters in folklore.'],
 ['たぬき','tanuki','Marderhund','raccoon dog',deText("de.07c007df8e51"),'Tanuki statues stand outside countless shops and pubs as cheerful charms for prosperity.'],
 ['つる','tsuru','Kranich','crane',deText("de.e863650bf176"),'Cranes symbolize a 1,000-year life; folding 1,000 origami cranes (senbazuru) is said to grant a wish.'],
 ['かめ','kame',deText("de.3eb339838701"),'turtle',deText("de.897fe5a1e9bb"),'Paired with cranes in the saying "a crane lives 1,000 years, a turtle 10,000", symbolizing longevity.'],
 ['こい','koi','Koi-Karpfen / Liebe','koi carp / love',deText("de.967d2de09d00"),'A famous pun: "koi" means both carp (鯉) and romantic love (恋) in Japanese poetry.'],
 ['うさぎ','usagi','Kaninchen','rabbit',deText("de.6c3e25232955"),'Rabbits are traditionally counted with "-wa" (the counter for birds), inspiring several historical theories.'],
 ['さる','saru','Affe','monkey',deText("de.4a2b6f3e8d35"),'The famous "three wise monkeys" at Nikko play on "saru" (monkey) and the old negative ending "-zaru".'],
 ['くま','kuma',deText("de.a42b250151a4"),'bear',deText("de.3bc40c24e122"),'Brown bears (higuma) roam Hokkaido, inspiring iconic souvenirs and trail warning signs.'],
 ['とり','tori','Vogel','bird',deText("de.80e203ea0181"),'"Tori" appears in everyday food words like "yakitori" (grilled chicken) and bird-themed place names.'],
 ['たこ','tako','Oktopus / Drachen','octopus / kite',deText("de.9bd508e63c01"),'Depending on kanji and pitch, "tako" means either octopus (蛸) or a paper kite (凧).'],
 ['いか','ika','Tintenfisch','squid',deText("de.38633327c772"),'In port cities like Hakodate, ultra-fresh translucent squid is a prized regional dish.'],
 ['えび','ebi','Garnele','shrimp',deText("de.fbe3ae407551"),'Its curved shape resembles an elder’s bent back, making shrimp a New Year symbol for long life.'],
 ['かに','kani','Krabbe','crab',deText("de.10fdcd0223e3"),'Winter snow crabs from Hokkaido and the Sea of Japan are a celebrated seasonal delicacy.'],
 ['くじら','kujira','Wal','whale',deText("de.a12e919f7e6d"),'The kanji 鯨 combines "fish" (魚) and "capital/great" (京), hinting at the whale’s immense size.'],
 ['ちょう','chou','Schmetterling','butterfly',deText("de.64b128f4b757"),'Butterflies symbolize graceful transformation and joy in traditional Japanese art.'],
 ['じんじゃ','jinja','Shintō-Schrein','Shinto shrine',deText("de.45fdd013ad7d"),'Marked by a torii gate; visitors bow, clap twice, and bow again — unlike Buddhist temples.'],
 ['とりい','torii','Torii-Tor','torii gate',deText("de.47a3af61608d"),'Marks the sacred threshold between the everyday world and a Shinto shrine’s grounds.'],
 ['おまもり','omamori',deText("de.c1ce76fab49c"),'lucky charm',deText("de.d1a170bfaedd"),'Fabric amulets sold at shrines for health, study, or travel — traditionally kept unopened.'],
 ['おみくじ','omikuji','Orakelzettel','fortune slip',deText("de.31f0ed021abc"),'Paper fortunes ranging from great luck (daikichi) to bad luck — unlucky ones are tied on racks to leave behind.'],
 ['きもの','kimono','Kimono','kimono',deText("de.5675dfa1d330"),'Literally "thing to wear" (着る + 物). Once meaning clothing in general, now referring to the traditional robe.'],
 ['ゆかた','yukata','Sommer-Kimono','casual summer kimono',deText("de.4d59da6af8f5"),'A light cotton kimono worn at summer festivals, fireworks, and after hot-spring baths.'],
 ['たたみ','tatami','Tatami-Matte','tatami mat',deText("de.c7bc9784c34d"),'Japanese room sizes are still measured in tatami mats (jou), such as a 6-mat room (rokujou).'],
 ['ふとん','futon','Futon (Bett)','futon',deText("de.d0d2408edaaa"),'Folded away into a closet each morning so one room can serve for both sleeping and living.'],
 ['まくら','makura','Kissen','pillow',deText("de.c2a71329a09f"),'Traditional pillows filled with buckwheat hulls (sobagara) stay firm and cool in humid summers.'],
 ['けんどう','kendou','Kendo','kendo',deText("de.0b05abf1c038"),'Literally "way of the sword" (剣道), practiced with bamboo swords (shinai) and protective armor.'],
 ['じゅうどう','juudou','Judo','judo',deText("de.1c56752d1df0"),'Literally "gentle way" (柔道), using an opponent’s momentum rather than brute force.'],
 ['からて','karate','Karate','karate',deText("de.bc31bd8f26c3"),'Literally "empty hand" (空手), an unarmed martial art originating on Okinawa.'],
 ['すもう','sumou','Sumo','sumo',deText("de.01a63996ba3d"),'Japan’s national sport with deep Shinto roots, including ceremonial salt throwing before bouts.'],
 ['さどう','sadou','Teezeremonie','tea ceremony',deText("de.6b867f50ad36"),'Literally "way of tea" (茶道), guided by "ichigo ichie" — every encounter is once in a lifetime.'],
 ['しょどう','shodou','Kalligrafie','calligraphy',deText("de.718c8107364b"),'Literally "way of writing" (書道), valuing rhythm, balance, and brushwork in ink.'],
 ['はいく','haiku','Haiku (Kurzgedicht)','haiku',deText("de.6e5538841ac6"),'A 5-7-5 syllable poem that traditionally includes a seasonal word (kigo).'],
 ['おたく','otaku','Otaku (Nerd/Fan)','otaku (enthusiast)',deText("de.6e1f52a5fad1"),'Comes from a polite word for "your house"; today it describes passionate fans of anime, manga, or games.'],
 ['こすぷれ','kosupure','Cosplay','cosplay',deText("de.1351e8a0c469"),'A Japanese-coined blend (wasei-eigo) of "costume" + "play" adopted worldwide.'],
 ['がちゃ','gacha','Gacha (Zufalls-Ziehung)','gacha',deText("de.4ac8062fd70e"),'Named after the crank sound of Japanese capsule-toy vending machines (gachapon).'],
 ['いせかい','isekai','Isekai (Andere Welt)','isekai (another world)',deText("de.491182fbcf76"),'Literally "different world" (異世界), a huge anime and novel genre about being transported to fantasy realms.'],
 ['しょうねん','shounen','Junge / Shōnen-Genre','boy / shonen',deText("de.77ade1f421cc"),'Literally "youth/boy". In manga, shonen stories often center on friendship, growth, and adventure.'],
 ['しょうじょ','shoujo',deText("de.d9927154cac4"),'girl / shojo',deText("de.ebc3a9643414"),'As a manga demographic, shojo emphasizes emotional depth, relationships, and expressive visuals.'],
 ['せいゆう','seiyuu','Synchronsprecher/in','voice actor',deText("de.3ebb6e124980"),'Voice actors (seiyuu) often have pop-star status in Japan, hosting concerts and radio shows.'],
 ['おーぷにんぐ','oopuningu','Opening (Vorspann)','opening theme',deText("de.64a83b6bc667"),'Anime openings frequently become top chart hits in Japan and set the tone for each season.'],
 ['えんでぃんぐ','endingu','Ending (Abspann)','ending theme',deText("de.41be19fd5a0b"),'Anime endings are often calmer and sometimes hide short post-credit teaser scenes.'],
 ['げーむ','geemu',deText("de.166bebff8402"),'game / video game',deText("de.4f7f974557c7"),'In Japan "geemu" almost always refers to video games; board games are called "boodogeemu".'],
 ['ぱそこん','pasokon','PC / Laptop','personal computer',deText("de.7318e60be710"),'Short for "paasonaru konpyuutaa" (personal computer), a classic Japanese clipping.'],
 ['すまほ','sumaho','Smartphone','smartphone',deText("de.bd2a87c66012"),'Short for "sumaato fon", far more common than the full phrase in daily Japanese.'],
 ['あぷり','apuri','App','app',deText("de.b704287bbcbb"),'Short for "apurikeeshon" (application); Japanese loves trimming loanwords to 3–4 morae.'],
 ['てれび','terebi','Fernseher','television',deText("de.500e924294ae"),'Short for "terebijon". Japanese TV shows famously overlay lively, colorful captions called telop.'],
 ['かめら','kamera','Kamera','camera',deText("de.9c9bd679c37b"),'Japanese brands like Canon, Nikon, Sony, and Fujifilm have shaped global photography for decades.'],
 ['やばい','yabai',deText("de.6fa92c8ccd2c"),'crazy / risky / awesome',deText("de.a6e8ae4f8e82"),'Once purely negative ("dangerous"), modern slang uses "yabai" for both trouble and amazement!'],
 ['すごい','sugoi','toll / beeindruckend','amazing / great',deText("de.e1e92fe07bfd"),'Often shortened to "sugee!" in casual speech — one of the handiest reactions in Japanese.'],
 ['うまい','umai','lecker / geschickt','tasty / skillful','Bedeutet sowohl „sehr lecker“ (lockerer als „oishii“) als auch „gut in etwas sein“.','Means both "delicious" (more casual than "oishii") and "skillful at something".'],
 ['ちかてつ','chikatetsu','U-Bahn','subway',deText("de.8277a1c85ff7"),'Literally "underground iron" (地下鉄). Tokyo’s subway moves millions daily with remarkable punctuality.'],
 ['じてんしゃ','jitensha','Fahrrad','bicycle',deText("de.aabe7231e89d"),'Literally "self-turning vehicle" (自転車). Practical basket bikes ("mamachari") are everywhere in Japan.'],
 ['めいし','meishi','Visitenkarte','business card',deText("de.e8f98338ba1f"),'Exchanged with both hands and read respectfully, a business card is treated as an extension of the person.'],
 ['ざんぎょう','zangyou',deText("de.fd8e8443428f"),'overtime work',deText("de.99d0a7991502"),'Literally "remaining work" (残業), a widely discussed focus of modern Japanese work-life reforms.'],
 ['けっこん','kekkon','Heirat / Hochzeit','marriage / wedding',deText("de.3f89ba81fde7"),'Many Japanese couples blend a traditional Shinto ceremony in kimono with a Western-style reception.'],
 ['こころ','kokoro',deText("de.50125e860dd3"),'heart / mind / spirit',deText("de.24c0c90fdd9a"),'Refers not to the physical organ, but the unity of heart, mind, feeling, and spirit.'],
["げんかん", "genkan", "Eingangsbereich", "entranceway", deText("de.d8387f821ab0"), "The word 玄関 originally came from Zen Buddhism, meaning a “profound gateway” to enlightenment. In Japanese homes, it is the sunken entry where outdoor shoes are removed and neatly turned toward the door."],
["おふろ", "ofuro", "Bad / Badewanne", "bath / bathtub", deText("de.f562d6b6d81a"), "In Japanese bathing culture, you soap up and rinse completely outside the tub first. The hot ofuro water is purely for soaking and is often reheated (oidaki) so the whole family can share it."],
["だいどころ", "daidokoro", deText("de.27521de9f3df"), "kitchen", deText("de.e341a857841b"), "Literally “place of the serving stand” (台所). Historically, it referred to the side room in noble residences where food trays were arranged before being brought out."],
["れいぞうこ", "reizouko", deText("de.82ff02ac3dc0"), "refrigerator", deText("de.4e8556b036f2"), "Its kanji 冷蔵庫 literally mean “cold storage depot” (冷 cold, 蔵 store, 庫 warehouse). Swapping one character turns it into れいとうこ (冷凍庫), meaning freezer."],
["かがみ", "kagami", "Spiegel", "mirror", deText("de.40dc1c5ebdd1"), "The sacred mirror Yata no Kagami is one of Japan’s Three Imperial Regalia. Many Shinto shrines house a mirror at their core, symbolically reflecting the visitor’s own heart and mind."],
["まど", "mado", "Fenster", "window", deText("de.b119fbfe7ce5"), "The word 窓 appears in the famous office term “madogiwa-zoku” (“window-side tribe”), an ironic nickname for sidelined staff given a bright desk by the window with few key duties."],
["そうじ", "souji", "Putzen / Saubermachen", "cleaning", deText("de.51f7b83fb800"), "Japanese schools rarely hire janitors to clean classrooms; instead, students perform daily o-souji together to foster respect and shared responsibility for their environment."],
["ごみだし", "gomidashi", deText("de.64f67203f79f"), "taking out the trash", deText("de.a6094d185dec"), "Trash sorting in Japan is famously detailed: burnables, non-burnables, plastics, cans, and PET bottles follow strict neighborhood schedules, usually placed out in clear bags by early morning."],
["せんたく", "sentaku", deText("de.6eceaccfb4a8"), "laundry", deText("de.a9349d451906"), "Most Japanese households skip tumble dryers and line-dry laundry (sentakumono) in the sun on balconies — or inside the bathroom using its built-in drying vent on rainy days."],
["くつした", "kutsushita", "Socken", "socks", deText("de.d27503e430a2"), "Literally “under-shoes” (靴下), combining 靴 (shoe) and 下 (under). Because shoes come off at the genkan, people in Japan pay extra attention to keeping their socks neat and hole-free."],
["てぶくろ", "tebukuro", "Handschuhe", "gloves", deText("de.f9dac7304cba"), "While German calls them “hand-shoes” (Handschuhe), Japanese literally calls them “hand-bags” (手袋: 手 hand + 袋 pouch/bag)."],
["めがね", "megane", "Brille", "glasses", deText("de.ac3479d56b04"), "Formed from 眼 (eye) and 鏡 (mirror/lens). Rather than using a generic “wear” verb, Japanese “hangs” glasses on the face using the verb かける (kakeru)."],
["ぼうし", "boushi", deText("de.551297c763fa"), "hat / cap", deText("de.01dfda78fe6a"), "Japanese picks clothing verbs by body part: hats, caps, and helmets use かぶる (kaburu, to put over the head) rather than きる (kiru)."],
["きる", "kiru", "anziehen (Oberteil)", "to wear (upper body)", deText("de.131291215107"), "Used specifically for shirts, coats, and kimonos. Written in kana, it matches 切る (to cut), distinguished by context and pitch accent (high-low for cut, low-high for wear)."],
["はく", "haku", "anziehen (Hose / Schuhe)", "to wear (lower body / shoes)", deText("de.6cb39d5fce18"), "Used for everything worn below the waist: pants, skirts, socks, and shoes. It shares its reading with 掃く (to sweep) and 吐く (to spit/throw up), separated by kanji and context."],
["ぬぐ", "nugu", "ausziehen (Kleidung)", "to take off (clothes)", deText("de.2a95115c13ff"), "Unlike putting clothes on — which splits into several verbs by body part — taking off shirts, pants, or shoes almost always uses one universal verb: ぬぐ."],
["かっぱ", "kappa", "Regenmantel", "raincoat", deText("de.5ddf1aeb67ff"), "A 16th-century loanword from Portuguese “capa” (cloak), written 合羽. It is pronounced identically to the mythical Japanese river creature kappa (河童)."],
["さいふ", "saifu", deText("de.b9b686a8a182"), "wallet", deText("de.536a77a4b8fa"), "Its kanji 財布 literally mean “wealth cloth” (財 wealth, 布 fabric), recalling old money pouches. At Japanese registers, cash is politely placed in a small tray rather than handed palm-to-palm."],
["はんかち", "hankachi", "Taschentuch", "handkerchief", deText("de.35e7c6aedae5"), "Shortened from English “handkerchief”. Almost everyone carries one in Japan because many public restrooms lack both paper towels and air dryers."],
["めざまし", "mezamashi", "Wecker", "alarm clock", deText("de.d61f1df6ed75"), "Literally “eye-waker” (目覚まし: 目 eye + 覚ます awaken). Daily speech routinely clips the longer mezamashidokei down to simply mezamashi."],
["うでどけい", "udedokei", "Armbanduhr", "wristwatch", deText("de.2e3f689facc2"), "Built from 腕 (arm) and 時計 (clock/watch), with sequential voicing (rendaku) softening tokei into dokei — literally “arm time-measurer”."],
["たおる", "taoru", "Handtuch", "towel", deText("de.ef067329a0eb"), "Borrowed from English “towel”. Alongside plush towels, Japan prizes thin cotton tenugui cloths that dry rapidly and serve as towels, wraps, or decor."],
["ふきん", "fukin", "Geschirrtuch", "dishcloth", deText("de.d2d8b13aa564"), "Literally “cloth towel” (布巾). Japanese households keep a strict boundary: fukin touches only dishes and tables, while floor rags are called ぞうきん (zoukin)."],
["あたま", "atama", "Kopf", "head", deText("de.5c2844c2ad59"), "A powerhouse in idioms: atama ga ii means smart, atama ga katai means stubborn (“hard-headed”), and atama ga sagaru (“my head bows”) expresses deep respect."],
["くち", "kuchi", "Mund", "mouth", deText("de.9a09e8be40ee"), "Drives vivid idioms: kuchi ga karui (“light-mouthed”) describes a blabbermouth, while kuchi ga katai (“tight-mouthed”) praises someone who keeps secrets."],
["くび", "kubi", "Hals", "neck", deText("de.1793e72ffc25"), "Means “neck” (and historically “head”). That is why the everyday idiom kubi ni naru (literally “to lose one’s head”) means getting fired from a job!"],
["かた", "kata", "Schulter", "shoulder", deText("de.c16b38fc4954"), "Shares its exact reading with 型/形 (“form” or “pattern”, famous from martial arts kata). Context and kanji keep the two distinct."],
["ゆび", "yubi", "Finger", "finger", deText("de.14fd9220d517"), "In the Japanese pinky promise “yubikiri genman”, kids hook little fingers and playfully chant that anyone who breaks the vow must swallow a thousand needles."],
["せなか", "senaka", deText("de.0c823e8f69f1"), "back", deText("de.7c674193b7e4"), "Literally “middle of the back” (背中). The warm idiom senaka o osu (“to give someone’s back a push”) means encouraging them to take the leap."],
["むね", "mune", "Brust", "chest", deText("de.e18ae5d040a6"), "In Japanese, the chest houses intense emotion: mune ga ippai (“my chest is full”) describes being moved beyond words."],
["のど", "nodo", "Hals / Kehle", "throat", deText("de.863c51b9c31c"), "Instead of literally saying “I am thirsty”, Japanese says nodo ga kawaita — “my throat has dried up”."],
["ほね", "hone", "Knochen", "bone", deText("de.efbc970f1545"), "The idiom hone o oru (literally “to break a bone”) doesn’t mean an injury — it means taking great pains and putting serious effort into something."],
["かたこり", "katakori", "Schulterverspannung", "stiff shoulders", deText("de.9976105d6711"), "Few everyday aches are talked about as often in Japan as katakori; drugstores dedicate entire aisles to cooling and warming patches just for it."],
["かふんしょう", "kafunshou", "Heuschnupfen", "hay fever", deText("de.a07913fde218"), "From 花粉 (pollen) + 症 (condition). Spring cedar (sugi) pollen hits so hard in Japan that masks and wraparound glasses become everyday essentials each March and April."],
["ばんそうこう", "bansoukou", "Pflaster", "adhesive bandage", deText("de.aa35094fad6c"), "A fun dialect quirk: Japan uses several regional nicknames for ordinary bandages — such as “sabio” in Hokkaido, “riban” in parts of Kyushu, and “kattoban” elsewhere."],
["たいおんけい", "taionkei", "Fieberthermometer", "thermometer", deText("de.e1e870839f71"), "Literally “body-temperature meter” (体温計). In Japan, temperature is routinely taken under the armpit (waki) with quick-beeping digital thermometers."],
["くしゃみ", "kushami", "Niesen", "sneeze", deText("de.75b0c2d68b72"), "Popular Japanese folklore says one sneeze means someone praises you, two means they criticize you, three means they love you — and four just means a cold."],
["ねつ", "netsu", "Fieber", "fever", deText("de.06df44e44033"), "Means both “fever/heat” and “passion/enthusiasm”. Context tells you whether netsu ga aru refers to a temperature or being fired up about something."],
["びょうき", "byouki", "Krankheit", "illness", deText("de.47c0a897e69f"), "Built from 病 (sickness) + 気 (energy/spirit) — literally “sick energy”, the conceptual mirror image of 元気 (genki, vital energy)."],
["げんき", "genki", "gesund / munter", "healthy / energetic", deText("de.4b49f339376e"), "Literally “original energy” (元気). It captures physical health and cheerful vitality together, as in the classic greeting “Ogenki desu ka?”"],
["げつようび", "getsuyoubi", "Montag", "Monday", deText("de.8e0b287355b3"), "Literally “moon day” (月曜日), preserving the exact same celestial root as English “Monday” and French “lundi”."],
["にちようび", "nichiyoubi", "Sonntag", "Sunday", deText("de.aeebb7bdfee8"), "Literally “sun day” (日曜日). Japan’s seven weekdays pair sun and moon with the five classical elements: fire (Tue), water (Wed), wood (Thu), metal/gold (Fri), and earth (Sat)."],
["しゅうまつ", "shuumatsu", "Wochenende", "weekend", deText("de.f8d7b467c123"), "Watch the kanji: 週末 means “weekend”, while the exact homophone 終末 means “end of the world / apocalypse” — thankfully context always rescues you."],
["たんじょうび", "tanjoubi", "Geburtstag", "birthday", deText("de.e6ce55352525"), "Combines 誕 (be born), 生 (life), and 日 (day). Until the mid-20th century, Japan traditionally counted everyone a year older together on New Year’s Day (kazoedoshi)."],
["まよなか", "mayonaka", "Mitternacht", "midnight", deText("de.38798f458255"), "Its kanji 真夜中 combine 真 (true/exact), 夜 (night), and 中 (middle) — literally “the dead center of the night”."],
["しょうご", "shougo", "Mittag (12 Uhr)", "noon", deText("de.a41356d5a73f"), "Literally “exact hour of the horse” (正午). In the old zodiac clock system, the midpoint of the horse’s hour landed right at 12:00 noon."],
["ごぜん", "gozen", "vormittags (AM)", "morning / AM", deText("de.8c1a380dffe6"), "Derived from the zodiac “hour of the horse” (午 = noon): 午前 literally means “before noon” (AM), paired with 午後 (gogo, afternoon/PM)."],
["まだ", "mada", deText("de.fdf5d487c75e"), "still / not yet", deText("de.8d53a5a739f5"), "A linguistic chameleon: with an affirmative verb it means “still”, while with a negative verb it flips to “not yet”."],
["ようやく", "youyaku", deText("de.c69be8bb7217"), "finally / at last", deText("de.eb591bc45bbb"), "Conveys genuine relief when something finally happens after sustained effort or a long wait, focusing on the journey to that moment."],
["つゆ", "tsuyu", "Regenzeit", "rainy season", deText("de.4e7dde05f798"), "Written 梅雨 — literally “plum rain”. Japan’s June–July rainy season earns its name because it coincides with the ripening of ume plums."],
["むしあつい", "mushiatsui", deText("de.330f450359e0"), "humid / sultry", deText("de.f3a23808b207"), "Combines 蒸す (to steam) and 暑い (hot) — literally “steamed-hot”, a painfully vivid match for peak Japanese summer humidity."],
["すずしい", "suzushii", deText("de.4b1b09fa1f6a"), "pleasantly cool", deText("de.0b946c1ecfed"), "Describes specifically refreshing, comfortable coolness, like an evening breeze. Uncomfortable cold splits into さむい (air) and つめたい (touch)."],
["つめたい", "tsumetai", deText("de.a21d0469c4a3"), "cold (to the touch)", deText("de.6cbcae631b26"), "Applies to cold drinks, water, or hands — and figuratively to a cold-hearted or aloof person (tsumetai hito)."],
["ふぶき", "fubuki", "Schneesturm", "snowstorm / blizzard", deText("de.5aec5f305bb8"), "Its kanji 吹雪 literally mean “blowing snow”. It is a staple of winter weather reports in snowy northern Japan, especially Hokkaido."],
["こさめ", "kosame", "leichter Regen", "light rain / drizzle", deText("de.f5eefb7e17eb"), "Literally “small rain” (小雨). Note the sound change from ame to same — preserving an ancient pronunciation of “rain” inside compounds."],
["てんきよほう", "tenkiyohou", "Wettervorhersage", "weather forecast", deText("de.8a8b6ddd1b0b"), "Literally “advance report on the sky’s mood” (天気予報: 天 sky, 気 spirit/mood, 予報 advance report)."],
["はずかしい", "hazukashii", "peinlich / verlegen", "embarrassed / shy", deText("de.aa448e0db2fb"), "Covers both genuine embarrassment and modest bashfulness — often carrying a softer, gentler tone than English “embarrassed”."],
["さびしい", "sabishii", "einsam", "lonely", deText("de.d4b4fc3ff4d0"), "Means not just loneliness, but also bittersweet wistfulness — such as when a fun trip ends or friends head home."],
["うらやましい", "urayamashii", deText("de.de05b6410b34"), "envious", deText("de.eb49b6a0d69a"), "Unlike bitter jealousy, urayamashii usually expresses warm, playful envy — closer to “Lucky you, I’m so jealous!”"],
["あこがれる", "akogareru", "bewundern / sich sehnen", "to admire / long for", deText("de.b764f3e3d3d7"), "The kanji 憧れる blends “heart” (忄) and “child” (童), capturing wide-eyed admiration and longing for a role model, career, or dream city."],
["ほっとする", "hotto suru", "erleichtert sein", "to feel relieved", deText("de.95cad6dbfdb2"), "Built on the mimetic word hotto, mimicking the gentle exhale of a sigh of relief."],
["おちつく", "ochitsuku", "sich beruhigen", "to calm down / settle", deText("de.4421406f529e"), "Literally “to fall and arrive” (落ち着く), like a leaf gently settling. Used both for calming down and for spaces that feel cozy and peaceful."],
["まじめ", "majime", deText("de.4a4e08ceee24"), "earnest / diligent", deText("de.9d349802553d"), "Its kanji 真面目 literally mean “true face and eyes” — describing someone sincere, conscientious, and diligent without pretense."],
["しあわせ", "shiawase", deText("de.1397494f4610"), "happiness", deText("de.38fb280d1c7c"), "Traces back to 仕合わせ (“fortunate coming together of circumstances”), denoting deep, lasting happiness rather than mere luck."],
["しんぱい", "shinpai", "Sorge", "worry", deText("de.c6cef542b97e"), "Literally “distributing the heart” (心配: 心 heart, 配 divide/share out) — picturing a mind spread thin with concern."],
["あんしん", "anshin", "Erleichterung / Sicherheit", "relief / peace of mind", deText("de.ad9a06953831"), "The comforting counterpart to shinpai: 安心 literally means “placing the heart at ease” (安 calm/safe, 心 heart)."],
["りょうしん", "ryoushin", "Eltern", "parents", deText("de.4989930470f6"), "Literally “both parents” (両親). Spoken aloud, it is an exact homophone of 良心 (“conscience”), a classic pun in Japanese wordplay."],
["きょうだい", "kyoudai", "Geschwister", "siblings", deText("de.b9e3da3ea86e"), "Although the kanji 兄弟 literally read “older brother and younger brother”, spoken Japanese uses kyoudai for siblings of any gender."],
["ひとりっこ", "hitorikko", "Einzelkind", "only child", deText("de.c9af14ad0898"), "From 一人 (one person) plus the affectionate child suffix っ子 (-kko), with the double consonant giving it a crisp, natural rhythm."],
["あかちゃん", "akachan", "Baby", "baby", deText("de.cf8e964caf0a"), "Literally “little red one” (赤ちゃん), affectionately named after the rosy, reddish skin of newborns."],
["いとこ", "itoko", "Cousin / Cousine", "cousin", deText("de.8d74187e4ecf"), "Spoken Japanese uses just one word (itoko), while the kanji spellings can pinpoint both gender and whether the cousin is older or younger."],
["おじゃまします", "ojama shimasu", deText("de.39af88625a56"), "excuse me for intruding", deText("de.7decfb8f3b00"), "Literally “I am being a nuisance” (お邪魔します). It is a polite, automatic phrase spoken whenever stepping inside someone else’s home."],
["しつれいします", "shitsurei shimasu", deText("de.1676762dfa93"), "excuse my rudeness", deText("de.6423e63317ca"), "A polite Swiss-army phrase meaning “excuse my rudeness” — used when entering a room, hanging up a call, or leaving work before colleagues."],
["いってらっしゃい", "itterasshai", deText("de.e3e9f4b49d05"), "have a good day / see you later", deText("de.0a7d5c97cf4e"), "The set household reply to ittekimasu whenever someone heads out — literally “go and come back safely”."],
["いらっしゃいませ", "irasshaimase", deText("de.092ff5604dfa"), "welcome (to a shop)", deText("de.cfb4025a3b71"), "Heard the moment you enter nearly any shop in Japan. Customers aren’t expected to repeat it back; a small nod or quiet smile is plenty."],
["さしみ", "sashimi", "Sashimi (roher Fisch)", "sashimi (sliced raw fish)", deText("de.7a56e15ad00f"), "Literally 'pierced flesh' (刺身): historically, a fish tail was sometimes skewered alongside slices to identify the catch. Knife angle defines its texture."],
["ていしょく", "teishoku", deText("de.79031dbe4625"), "set meal", deText("de.2355ecb3ee45"), "A balanced Japanese set meal pairing a main dish with rice, miso soup, and pickles, echoing the classic 'ichiju sansai' (one soup, three sides) structure."],
["どんぶり", "donburi", deText("de.743f76e96879"), "rice bowl dish", deText("de.1dfcfd6db76f"), "Often shortened to '-don' (gyudon, katsudon, oyakodon). The kanji 丼 visually resembles a deep bowl with a single morsel dropped inside."],
["からあげ", "karaage", deText("de.1bc9a6903f52"), "Japanese fried chicken", deText("de.cb44ccff091c"), "Marinated bite-sized chicken dusted lightly in starch and deep-fried. The 'kara' (唐) historically signals a Chinese-inspired cooking method."],
["とんかつ", "tonkatsu", "paniertes Schweineschnitzel", "breaded pork cutlet", deText("de.7072de334757"), "Blends 'ton' (豚, pork) with 'katsu' (from English 'cutlet'). Because katsu sounds like 勝つ ('to win'), students eat it before exams for good luck."],
["ぎょうざ", "gyouza", "Teigtaschen", "dumplings (gyoza)", deText("de.7210190010df"), "Unlike many Chinese jiaozi, Japanese gyoza feature thinner wrappers, generous garlic, and crisp pan-fried bottoms, commonly served beside ramen."],
["ちゃーはん", "chaahan", "gebratener Reis", "fried rice", deText("de.1461ce3b5bc6"), "Adapted from Chinese 'chaofan' (炒飯). In Japanese ramen shops, pairing a half portion of fried rice with ramen is nicknamed 'han-chan'."],
["やきそば", "yakisoba", "gebratene Nudeln", "fried noodles", deText("de.ce0076afe94f"), "Despite containing 'soba', yakisoba uses wheat noodles rather than buckwheat, stir-fried on a griddle with a tangy, Worcestershire-style sauce."],
["もち", "mochi", "Mochi (Reiskuchen)", "mochi (rice cake)", deText("de.d76a3e912a56"), "Made by pounding steamed glutinous rice into a chewy dough. The New Year pounding ritual, mochitsuki, demands split-second teamwork."],
["だんご", "dango", deText("de.f27450249b53"), "dango (rice dumplings)", deText("de.27ffde29ff48"), "Made from rice flour rather than pounded whole grains. The proverb 'hana yori dango' (dumplings over flowers) celebrates practicality over beauty."],
["たいやき", "taiyaki", "Taiyaki (Fischwaffel)", "fish-shaped sweet waffle", deText("de.2e7ec20061b9"), "A waffle shaped like a lucky sea bream (tai) filled with sweet red bean paste. A playful Japanese debate asks whether you bite the head or tail first."],
["せんべい", "senbei", "Senbei (Reiscracker)", "rice cracker", deText("de.bf14420de438"), "Crisp rice crackers often glazed with soy sauce and wrapped in nori. In Nara, special sugar-free 'shika senbei' are sold to feed the park deer."],
["みそ", "miso", "Miso-Paste", "fermented soybean paste", deText("de.01c376c3c947"), "Fermented soybean paste made with koji culture, ranging from sweet white miso in Kyoto to bold red miso in Nagoya across hundreds of regional styles."],
["おそうざい", "osouzai", "Fertiggericht / Beilage", "prepared side dish", deText("de.1fdbb62092f3"), "Ready-to-eat savory side dishes sold in supermarkets and delis, from simmered vegetables to croquettes, forming a staple of busy weeknight dinners."],
["おかわり", "okawari", deText("de.73cc36939cb4"), "second helping / refill", deText("de.637bcdf0c394"), "From 'kawaru' (to replace) with polite 'o'. Many Japanese set-meal restaurants offer free okawari refills of rice, miso soup, or tea."],
["こめ", "kome", "Reis (ungekocht)", "uncooked rice", deText("de.291c91f9e1b8"), "Japanese separates rice by stage: 'ine' (plant), 'kome' (uncooked grain), and 'gohan' (cooked). The kanji 米 breaks into 八十八 (88), evoking 88 steps of care."],
["ぱん", "pan", "Brot", "bread", deText("de.dd557a481d87"), "One of Japan’s oldest loanwords, borrowed from Portuguese 'pao' in the 16th century. Its pillowy white loaf style is known as shokupan."],
["こーひー", "koohii", "Kaffee", "coffee", deText("de.f4f82f8b3302"), "Arrived via Dutch traders ('koffie') in Nagasaki. Japan blends retro 'kissaten' coffeehouses with omnipresent hot and cold canned coffee in vending machines."],
["こうちゃ", "koucha", "schwarzer Tee", "black tea", deText("de.e9f2f943ffa7"), "Literally 'red tea' (紅茶), named for the reddish-amber color of the brew rather than the dark dried leaves as in English."],
["わいん", "wain", "Wein", "wine", deText("de.ee67b3062bfe"), "Japan has a thriving wine region centered in Yamanashi near Mount Fuji, famed for its native pale-skinned Koshu grape that pairs subtly with seafood."],
["ゆのみ", "yunomi", "japanische Teetasse", "handleless teacup", deText("de.b4f2e62724fb"), "A tall, handleless cup for daily green tea — literally 'hot-water drinking vessel' (湯呑み). Its shape lets you gauge the tea’s warmth with your palms."],
["やく", "yaku", "braten / backen / grillen", "to grill / bake / fry", deText("de.e190ae1f62e1"), "A versatile cooking verb covering grilling, baking, pan-frying, and even firing pottery — united by the idea of cooking with dry heat."],
["にる", "niru", "kochen / schmoren", "to simmer / stew", deText("de.111ce15e17bd"), "Means simmering ingredients in seasoned broth (as in nikujaga or oden), distinctly separate from boiling in plain water (yuderu)."],
["ゆでる", "yuderu", deText("de.1b529ac77d7f"), "to boil (in water)", deText("de.5965fdefa26a"), "Specifically for boiling eggs, noodles, or vegetables in water — distinct from 'wakasu', which means heating the water itself to a boil."],
["むす", "musu", deText("de.88a6a5fc33a5"), "to steam", deText("de.4f79e4ba8b73"), "A gentle traditional method for custard (chawanmushi), buns, and glutinous rice. The same root appears in 'mushiatsui' (muggy, humid)."],
["あげる", "ageru", "frittieren", "to deep-fry", deText("de.3fce1a256421"), "Shares its reading with 'ageru' (to give/lift), written 揚げる because fried food floats upward in hot oil when ready."],
["いためる", "itameru", deText("de.99596995347e"), "to stir-fry", deText("de.deb4be5b7189"), "Quickly sautéing over high heat in a little oil. Watch the kanji: 炒める means to stir-fry, whereas the homophone 痛める means to injure or spoil."],
["もりつけ", "moritsuke", deText("de.68edecd8de18"), "food plating / presentation", deText("de.61b23bffafbc"), "The art of plating dishes with height, negative space, and balanced colors — often using odd numbers of pieces to create natural visual harmony."],
["したごしらえ", "shitagoshirae", deText("de.58024711bfac"), "ingredient prep", deText("de.66a95e18657b"), "The careful washing, trimming, peeling, and marinating done before cooking begins — Japan’s culinary equivalent of French 'mise en place'."],
["しょっかん", "shokkan", deText("de.0a3429e03859"), "mouthfeel / texture", deText("de.32785a14ce97"), "Japanese prizes texture nearly as much as taste, using vivid words like 'sakusaku' (crispy), 'mochimochi' (chewy), and 'torotoro' (melt-in-the-mouth)."],
["あじみ", "ajimi", "Probieren (Geschmack)", "taste-testing", deText("de.46986fdc35e7"), "Literally 'seeing the taste' (味見). Japanese frequently uses 'miru' (to see) to mean trying or checking, including tasting food while cooking."],
["す", "su", "Essig", "vinegar", deText("de.7e98cb62195c"), "A single-syllable staple (酢): Japanese rice vinegar is milder and slightly sweeter than Western wine vinegar, giving sushi rice its glossy sheen."],
["ごま", "goma", "Sesam", "sesame", deText("de.63797ee372b1"), "Roasted white or black sesame enriches dressings, vegetables (goma-ae), and even ice cream. The idiom 'goma o suru' (to grind sesame) means to flatter someone."],
["すいはんき", "suihanki", "Reiskocher", "rice cooker", deText("de.20bce8ddab08"), "The heart of most Japanese kitchens: modern rice cookers calibrate temperature curves precisely, play cheerful chimes, and keep rice fluffy for hours."],
["まないた", "manaita", "Schneidebrett", "cutting board", deText("de.7442802f1bdc"), "Literally 'fish board' (俎板), from an archaic word 'mana' for fish or food. Traditional hinoki cypress boards smell fresh and are gentle on blades."],
["ほうちょう", "houchou", deText("de.99eb062304fc"), "kitchen knife", deText("de.9fa007982de4"), "Named after a legendary ancient cook (庖丁). Japanese blades like the santoku ('three virtues': meat, fish, vegetables) are prized by chefs globally."],
["ざる", "zaru", "Sieb / Bambussieb", "bamboo strainer / colander", deText("de.e0a8324f3e69"), "Gives its name to 'zaru soba' — chilled buckwheat noodles served on a flat bamboo strainer so excess water drains neatly beneath them."],
["だいこん", "daikon", "Rettich (Daikon)", "daikon radish", deText("de.3d5caac1ec06"), "Literally 'great root' (大根). Far milder than European radish, it is grated raw over grilled fish, simmered in oden, or pickled as bright yellow takuan."],
["かぼちゃ", "kabocha", deText("de.e1baa9fa6e90"), "kabocha squash", deText("de.e4fa5eb56fa9"), "Named after Cambodia, as Portuguese sailors introduced it to Japan via Southeast Asia in the 16th century. Its dense flesh tastes faintly of chestnut."],
["なす", "nasu", "Aubergine", "eggplant", deText("de.0699ad87976c"), "In the New Year dream proverb 'First Fuji, second hawk, third eggplant', it brings luck because 'nasu' sounds like the verb 'to accomplish'."],
["じゃがいも", "jagaimo", "Kartoffel", "potato", deText("de.85713487fae5"), "Literally 'Jakarta tuber' (ジャガ芋): Dutch traders brought potatoes to southern Japan from Batavia (modern-day Jakarta) in the early 17th century."],
["にんじん", "ninjin", "Karotte", "carrot", deText("de.8879131bdbd2"), "The kanji 人参 originally referred to ginseng; the name shifted to the carrot, which entered Japan later as a similar-shaped root vegetable."],
["ほうれんそう", "hourensou", "Spinat", "spinach", deText("de.f9518a216ecb"), "A famous Japanese workplace pun: 'ho-ren-so' sounds like spinach while abbreviating three core habits — report (houkoku), inform (renraku), and consult (soudan)."],
["えだまめ", "edamame", "Edamame (junge Sojabohnen)", "edamame (young soybeans)", deText("de.221b26543a5e"), "Literally 'branch beans' (枝豆), historically sold and boiled while still attached to their stems — now the quintessential izakaya snack with beer."],
["れんこん", "renkon", "Lotuswurzel", "lotus root", deText("de.95c0a755eee3"), "Because you can see right through its holes, lotus root symbolizes a clear view of the future and is a prized dish in New Year osechi boxes."],
["ごぼう", "gobou", "Klettenwurzel", "burdock root", deText("de.406489ea791f"), "An earthy, crisp root rarely eaten outside East Asia. In Japan, 'kinpira gobo' (sautéed with soy sauce and chili) is beloved home-style comfort food."],
["もやし", "moyashi", "Sojasprossen", "bean sprouts", deText("de.d8f8394da531"), "From 'moyasu' (to sprout). Famous as a budget-friendly kitchen hero in Japan, a generous bag often costs just around 30–40 yen."],
["しいたけ", "shiitake", "Shiitake-Pilz", "shiitake mushroom", deText("de.3796cc86c5ec"), "Literally 'mushroom of the shii tree' (椎茸), a type of hardwood it grows on. Drying concentrates its savory umami compounds for rich dashi broths."],
["かき", "kaki", "Kaki / Persimone", "persimmon", deText("de.c9e02e091797"), "Watch your pitch accent! Depending on tone and kanji, 'kaki' can mean persimmon (柿), oyster (牡蠣), or even a garden hedge/fence (垣)."],
["なし", "nashi", "japanische Birne", "Asian pear (nashi)", deText("de.7600bb21a70d"), "Crisp like an apple and juicy like a pear. Because 'nashi' also means 'none/without', superstitious sellers sometimes jokingly called it 'ari-no-mi' (fruit that exists)."],
["はちみつ", "hachimitsu", "Honig", "honey", deText("de.95d9bade77de"), "Combines 'hachi' (蜂, bee) and 'mitsu' (蜜, nectar). Its literal meaning is 'bee nectar', and it pairs often with lemon tea or pancakes."],
["うなぎ", "unagi", "Aal", "freshwater eel", deText("de.9eea01c2c479"), "Traditionally eaten on the hottest midsummer day ('Day of the Ox') as glazed kabayaki over rice to restore stamina during Japan’s humid summers."],
["まぐろ", "maguro", "Thunfisch", "tuna", deText("de.d70bd5502f57"), "The star of sushi, graded by fat content from lean red 'akami' to medium 'chutoro' and prized belly 'otoro', famous for dramatic Toyosu Market auctions."],
["たい", "tai", "Meerbrasse", "sea bream", deText("de.4dca6f41e356"), "Japan’s ultimate celebratory fish: 'tai' echoes 'medetai' (auspicious/joyful), making whole grilled sea bream a staple for weddings and New Year."],
["いわし", "iwashi", "Sardine", "sardine", deText("de.ed7a048ceade"), "Thought to come from 'yowashi' (weak), since sardines spoil quickly once caught. During Setsubun, people place sardine heads at doorways to ward off spirits."],
["きんぎょ", "kingyo", "Goldfisch", "goldfish", deText("de.3dfb36ec4675"), "Literally 'gold fish' (金魚). Scooping live goldfish with a fragile paper paddle ('kingyo-sukui') is a nostalgic hallmark of summer festival stalls."],
["しか", "shika", "Hirsch", "deer", deText("de.07759ec58eec"), "More than a thousand wild deer roam Nara Park, revered as sacred messengers of Kasuga Shrine; many have learned to bow politely for special crackers."],
["おおかみ", "ookami", "Wolf", "wolf", deText("de.3edf46d2ecf4"), "Historically linked to 'oo-kami' (great spirit/deity). Though Japan’s native wolves went extinct around 1905, mountain shrines still honor them as guardians."],
["へび", "hebi", "Schlange", "snake", deText("de.cd28717464d0"), "Associated with renewal (shedding skin) and prosperity, the snake is one of the 12 zodiac signs; white snakes in particular are treasured as lucky signs."],
["さめ", "same", "Hai", "shark", deText("de.17b651453d89"), "Its kanji 鮫 pairs 'fish' (魚) with 'cross/exchange' (交). In ancient Japanese myths, sharks were sometimes referred to with the older word 'wani'."],
["いるか", "iruka", "Delfin", "dolphin", deText("de.71762975b88d"), "The kanji 海豚 literally translates to 'sea pig' — matching the etymology of English 'porpoise' and German 'Meerschwein'."],
["あり", "ari", "Ameise", "ant", deText("de.0cb6428f290f"), "Counted with '-hiki' (the counter for small creatures). Aesop’s fable 'The Ant and the Grasshopper' ('Ari to Kirigirisu') is a childhood classic in Japan."],
["うま", "uma", "Pferd", "horse", deText("de.56d641ac26e0"), "One of the 12 zodiac animals. Traditional wooden shrine wishing plaques are called 'ema' (literally 'horse picture'), echoing ancient horse offerings."],
["ぶた", "buta", "Schwein", "pig", deText("de.6929a0492013"), "In Japanese summers, ceramic coil holders for mosquito incense are traditionally shaped like smiling pigs ('katori-buta')."],
["すぎ", "sugi", "Zeder (japanische Sicheltanne)", "Japanese cedar", deText("de.5648f8f702b7"), "Japan’s tallest native tree, famous in ancient forests like Yakushima — and also notorious as the primary trigger of Japan’s spring pollen allergy (kafunsho)."],
["いちょう", "ichou", "Ginkgobaum", "ginkgo tree", deText("de.fead0d634a22"), "Its fan-shaped leaf is Tokyo’s official symbol. Every November, grand ginkgo avenues like Jingu Gaien turn stretches of the city bright gold."],
["ばら", "bara", "Rose", "rose", deText("de.93a39b5adaf5"), "The kanji 薔薇 is notoriously complex and packed with strokes, so even native speakers almost always write 'bara' in katakana (バラ) or hiragana."],
["たんぼ", "tanbo", "Reisfeld", "rice paddy", deText("de.057ae8e37acf"), "Derived from 田 ('ta'), a clear pictograph of a divided flooded field. In late spring, filled paddies act like giant mirrors reflecting sky and mountains."],
["いね", "ine", "Reispflanze", "rice plant", deText("de.fd1844366074"), "Refers specifically to the living rice plant in the field, distinct from raw grain (kome) and cooked rice (gohan). It shares roots with the rice deity Inari."],
["だいず", "daizu", "Sojabohne", "soybean", deText("de.e0733026c4cd"), "Literally 'great bean' (大豆) — the quiet foundation of Japanese cuisine, giving rise to tofu, miso, soy sauce, natto, edamame, and kinako flour."],
["かざん", "kazan", "Vulkan", "volcano", deText("de.decc4de22eee"), "Literally 'fire mountain' (火山). Sitting on the Pacific Ring of Fire, Japan has over 100 active volcanoes, which also heat its thousands of onsen."],
["はんとう", "hantou", "Halbinsel", "peninsula", deText("de.a276000c102e"), "Literally 'half island' (半島). Japan’s rugged coastline forms dozens of scenic peninsulas, including Izu, Noto, and wild Shiretoko in Hokkaido."],
["たき", "taki", "Wasserfall", "waterfall", deText("de.6cbf8f232c5e"), "The kanji 滝 pairs 'water' (氵) with 'dragon' (龍), reflecting how plunging cascades resemble a dragon rising through mist."],
["みずうみ", "mizuumi", "See", "lake", deText("de.4d3dc219bea0"), "Literally 'water sea' (水海). Lake Biwa near Kyoto is Japan’s largest lake and, at roughly 4 million years old, one of the oldest lakes on Earth."],
["もり", "mori", "Wald", "forest", deText("de.7f81b46e6815"), "A classic pictograph: 森 stacks three trees (木) to depict a deep, dense forest — contrasting with two trees (林) for a smaller grove."],
["はやし", "hayashi", deText("de.ce588e3aba31"), "grove / woods", deText("de.6e93abfa752c"), "Written with two trees (林), 'hayashi' denotes a lighter, smaller grove or managed woods, distinct from a deep natural forest ('mori', 森)."],
["おてら", "otera", "buddhistischer Tempel", "Buddhist temple", deText("de.13e40b33613f"), "Combines polite \"o\" with 寺 (tera). Unlike Shinto shrines (jinja), visitors at Buddhist temples pray quietly with palms together rather than clapping and often offer incense."],
["ごしゅいんちょう", "goshuinchou", "Stempelbuch (Schrein/Tempel)", "shrine/temple stamp book", deText("de.537942ab602b"), "Literally \"book of august vermilion seals\" (御朱印帳). Priests and monks hand-brush calligraphy and press red seals inside, turning temple visits into a living travel journal."],
["おせんこう", "osenkou", deText("de.a08264079b04"), "incense stick", deText("de.a167bc316627"), "From polite \"o\" + 線香 (\"line fragrance\"). At major temples like Tokyo's Senso-ji, visitors traditionally waft incense smoke toward themselves for health and wisdom."],
["おしろ", "oshiro", "Burg", "castle", deText("de.0e3b39c56759"), "Japanese castles served as fortified seats of feudal lords (daimyo). The towering main keep is called \"tenshukaku\", epitomized by the gleaming white Himeji Castle."],
["ていえん", "teien", "japanischer Garten", "Japanese garden", deText("de.082b09488f26"), "Japanese gardens (庭園) arrange stones, water, moss, and pruned trees into living miniature landscapes, from dry Zen rock gardens (karesansui) to strolling pond gardens."],
["ふすま", "fusuma", deText("de.b7f1cbaa9f56"), "sliding door (fusuma)", deText("de.f3723820c129"), "Opaque sliding doors (襖) framed in wood and covered in thick paper or cloth, often painted with seasonal scenes. Removing them instantly turns two rooms into one hall."],
["しょうじ", "shouji", deText("de.a038bc30b6a5"), "shoji paper sliding door", deText("de.aee658c7d816"), "Translucent sliding doors (障子) with delicate wooden lattices lined in washi paper, diffusing bright sunlight into a soft glow inside tatami rooms."],
["ちょうちん", "chouchin", "Laterne", "paper lantern (chochin)", deText("de.11358d1023df"), "Collapsible bamboo-framed paper lanterns (提灯). Red lanterns (akachochin) hanging outside a doorway still signal a cozy izakaya pub at dusk."],
["でんとう", "dentou", "Tradition", "tradition", deText("de.4242dc91eb42"), "Combines 伝 (pass down) and 統 (lineage). Japan officially honors master artisans of living traditions with the title \"Living National Treasure\" (ningen kokuho)."],
["おじぎ", "ojigi", "Verbeugung", "bow (greeting)", deText("de.47d657832d22"), "Bow angles convey nuance: ~15° (eshaku) for casual greetings, ~30° (keirei) for business respect, and ~45° (saikeirei) for deep gratitude or sincere apology."],
["はなみ", "hanami", deText("de.66df0dda4ead"), "flower viewing (hanami)", deText("de.89d4ebb5d7fe"), "Literally \"flower viewing\" (花見). Though synonymous with sakura picnics today, Nara-period nobles in the 8th century originally practiced hanami under plum blossoms (ume)."],
["きっさてん", "kissaten", "traditionelles Café", "traditional cafe (kissaten)", deText("de.ac9f5807ceec"), "Literally \"tea-drinking shop\" (喫茶店). Retro Showa-era kissaten feature dark wood booths, pour-over coffee, vinyl jazz, and thick toast — a calm contrast to modern chains."],
["いざかや", "izakaya", "Izakaya (Kneipe)", "izakaya (Japanese pub)", deText("de.557e689f4772"), "Literally \"stay-and-drink shop\" (居酒). Evolved from Edo-period liquor shops where patrons began lingering to drink and share small plates on the spot."],
["やたい", "yatai", deText("de.48133ec468d0"), "street food stall (yatai)", deText("de.fc7eb175836d"), "Literally \"roof stand\" (屋台). Mobile wooden carts brighten matsuri festivals and line Fukuoka's Nakasu riverside at night, serving ramen, yakitori, and oden."],
["ちっぷ", "chippu", "Trinkgeld", "tip / gratuity", deText("de.db372f7969d8"), "Borrowed from English \"tip\", yet tipping is not customary in Japan and is often politely refused. Attentive service is simply part of omotenashi (hospitality)."],
["げいじゅつ", "geijutsu", "Kunst", "art (fine arts)", deText("de.4e657fa6fd1c"), "The compound 芸術 covers the fine and performing arts. Historically, \"gei\" referred to any disciplined craft perfected over years, from painting to tea ceremony."],
["さくひん", "sakuhin", "Werk / Kunstwerk", "work of art / creation", deText("de.d152c35721f1"), "Combines 作 (create) and 品 (piece/item), applying broadly to paintings, sculptures, novels, films, musical pieces, and anime works alike."],
["てんらんかい", "tenrankai", "Ausstellung", "exhibition", deText("de.469cde24b6b0"), "Literally \"display-and-view gathering\" (展覧会). Uniquely in Japan, major department stores often house full exhibition halls hosting museum-grade art shows."],
["えんげき", "engeki", deText("de.d162d48391e4"), "theater / drama", deText("de.cbceb7c23ed4"), "From 演 (perform) + 劇 (drama), encompassing modern stage plays alongside classical Japanese forms like Noh, Kabuki, and Bunraku puppet theater."],
["ぶたい", "butai", deText("de.3484a8e595ec"), "stage", deText("de.ce831e212c4e"), "Literally \"dance platform\" (舞台). Beyond theater, it is commonly used figuratively for the real-world setting of a novel, film, or anime."],
["かんきゃく", "kankyaku", "Publikum", "audience / spectators", deText("de.368088ef2a42"), "Literally \"viewing guests\" (観客). Japanese audiences are renowned for attentive silence during performances, saving warm applause for the finale."],
["にほんが", "nihonga", "japanische Malerei", "Japanese-style painting (nihonga)", deText("de.caca55140e0b"), "Coined in the Meiji era to distinguish paintings made with natural mineral pigments, sumi ink, and washi paper from Western-style oil painting (yoga)."],
["すみえ", "sumie", "Tuschemalerei", "ink wash painting (sumi-e)", deText("de.80ae3ed5196e"), "Creates endless shades of gray using only black sumi ink and water. Deliberate empty space (yohaku) is treated as just as expressive as the brushstrokes."],
["ちょうこく", "choukoku", "Skulptur", "sculpture", deText("de.577773063e0e"), "From 彫 (carve) + 刻 (engrave), spanning towering wooden Buddhist statues of the Nara period to tiny, intricate Edo-era netsuke toggles."],
["とうげい", "tougei", deText("de.24354ec706bb"), "pottery / ceramic art", deText("de.98ca64fa9153"), "Japan celebrates its \"Six Ancient Kilns\" (rokkoyo). The famous craft of kintsugi mends cracked ceramics with gold lacquer, turning scars into beauty."],
["やきもの", "yakimono", "Keramik", "ceramics / earthenware", deText("de.e931df0a88f5"), "Literally \"fired things\" (焼き物). A neat double meaning: besides regional ceramics like Arita-yaki, it also refers to grilled dishes on Japanese menus."],
["ふで", "fude", "Pinsel", "calligraphy/painting brush", deText("de.36c2da5bf8c6"), "Made of animal hair and bamboo for calligraphy and painting. Unlike a ballpoint pen, brush pressure dynamically shapes every stroke from hairline to bold sweep."],
["すずり", "suzuri", "Tuschestein", "inkstone", deText("de.942255559f6c"), "Solid ink sticks are ground with water on this stone slab (硯). With brush, ink, and paper, it forms the classical \"Four Treasures of the Study\"."],
["すみ", "sumi", "Tusche", "ink (sumi)", deText("de.5d67758bb962"), "Traditional black ink (墨) made from pine soot and animal glue, ground fresh before painting. Its close cousin \"sumi\" (炭) also means charcoal."],
["ものがたり", "monogatari", deText("de.d958958119d2"), "tale / narrative", deText("de.dc4901790bbe"), "Literally \"telling of things\" (物語). Murasaki Shikibu's The Tale of Genji (c. 1008) is widely regarded as the world's first full-length novel."],
["でんせつ", "densetsu", "Legende", "legend", deText("de.957a2addfb11"), "From 伝 (hand down) + 説 (account). Unlike myths of gods, Japanese legends are usually anchored to real mountains, temples, bridges, or historical figures."],
["しんわ", "shinwa", "Mythos", "myth / mythology", deText("de.86a341f1a161"), "Literally \"tales of the gods\" (神話). Japan's creation myths — featuring the sun goddess Amaterasu — are preserved in the Kojiki (712) and Nihon Shoki (720)."],
["がろう", "garou", "Kunstgalerie", "art gallery", deText("de.a0f90d9d763c"), "Literally \"painting corridor\" (画廊). Tokyo's Ginza district alone packs hundreds of intimate galleries, most welcoming passersby free of charge."],
["みんよう", "minyou", "Volkslied", "folk song", deText("de.20458ebead6d"), "Traditional regional songs (民謡) tied to farming, fishing, and local festivals — such as Hokkaido's energetic fishermen's chant Soran Bushi."],
["どうよう", "douyou", "Kinderlied", "children's song", deText("de.7e1e33c5e57e"), "Literally \"children's song\" (童謡). Classics like Akatombo (Red Dragonfly) are loved by adults too and often chime over town speakers at dusk to signal heading home."],
["こもりうた", "komoriuta", "Wiegenlied", "lullaby", deText("de.dbcf6321b6a5"), "Literally \"child-minding song\" (子守唄). Historically sung by young nannies, famous examples like the Takeda Lullaby carry a haunting, bittersweet mood."],
["がっしょう", "gasshou", "Chorgesang", "chorus / choir", deText("de.0266b9e03e1c"), "A notable homophone: 合唱 means choral singing, while 合掌 (same reading \"gasshou\") means pressing the palms together in prayer or before meals."],
["おんかい", "onkai", "Tonleiter", "musical scale", deText("de.a9e3dcebb187"), "Literally \"sound stairs\" (音階). Traditional Japanese melodies often favor pentatonic scales like yonanuki-onkai, omitting the fourth and seventh degrees."],
["おんてい", "ontei", deText("de.85970be34fbb"), "pitch / musical interval", deText("de.0e0b94b3624a"), "Refers to pitch accuracy or musical interval (音程). Staying accurately on pitch (ontei) is one of the main criteria scored by Japanese karaoke machines."],
["がっき", "gakki", "Musikinstrument", "musical instrument", deText("de.ebf00d2a2906"), "From 楽 (music) + 器 (vessel/tool). Traditional Japanese instruments (wagakki) include the plucked koto, three-stringed shamisen, bamboo shakuhachi, and taiko drums."],
["ばち", "bachi", "Trommelstock / Plektrum", "drumstick / plectrum (bachi)", deText("de.f33ad028a177"), "Names both the sturdy wooden sticks for taiko drumming (桴) and the large fan-shaped plectrum used to pluck the shamisen and biwa (撥)."],
["えんそう", "ensou", deText("de.ec29c6433635"), "musical performance", deText("de.16784d7cdac0"), "Describes live instrumental performance (演奏), whether solo or orchestral. Pure singing is typically called \"utau\" or \"kasho\" instead."],
["さっきょく", "sakkyoku", "Komposition", "musical composition", deText("de.34eaffa56265"), "Combines 作 (make) and 曲 (piece/melody). A composer is a sakkyokuka, almost always credited right beside sakushi (lyricist) on Japanese tracks."],
["さくし", "sakushi", "Textdichtung", "songwriting (lyrics)", deText("de.7c2a8e863e9c"), "From 作 (make) + 詞 (poetic words). In J-pop and anime openings, celebrated lyricists (sakushika) are credited prominently alongside composers."],
["きゅうどう", "kyuudou", deText("de.d963a9a10a05"), "kyudo (Japanese archery)", deText("de.830e90865b5a"), "Literally \"way of the bow\" (弓道). Its asymmetrical bamboo bow often stands over two meters tall, valuing calm breath, posture, and form as much as hitting the target."],
["やきゅう", "yakyuu", "Baseball", "baseball", deText("de.08c13b5fff6a"), "Literally \"field ball\" (野球), coined in 1894 in part through haiku poet Masaoka Shiki. Today it is Japan's most popular team sport, crowned by the Koshien high-school tournament."],
["しょうぎ", "shougi", "Shōgi (japanisches Schach)", "shogi (Japanese chess)", deText("de.92a567a20716"), "The \"game of generals\" (将棋). Its famous twist on chess: captured enemy pieces can be dropped back onto the board as your own, making draws rare and comebacks thrilling."],
["ご", "go", "Go (Brettspiel)", "Go (board game)", deText("de.45bed7a7d8d5"), "A strategic territory game played with black and white stones on a 19×19 grid. Brought from China over 1,200 years ago, it became a classic pastime of samurai and nobles."],
["たっきゅう", "takkyuu", "Tischtennis", "table tennis", deText("de.b956b6dddb26"), "Literally \"table ball\" (卓球). At hot-spring ryokan inns, playing casual table tennis in yukata robes right after a bath is a beloved Japanese tradition."],
["とざん", "tozan", "Bergsteigen", "mountain climbing", deText("de.a75a3227d34c"), "Literally \"climbing a mountain\" (登山). Mount Fuji's official climbing season runs only from early July to early September, when trails and mountain huts open."],
["さんぽ", "sanpo", "Spaziergang", "stroll / walk", deText("de.4f0ef348e933"), "Literally \"scattering steps\" (散歩). Conveys an unhurried, leisurely wander through neighborhoods, parks, or temple lanes rather than brisk exercise."],
["すいえい", "suiei", "Schwimmen (Sport)", "swimming", deText("de.f27ebb345b06"), "From 水 (water) + 泳 (swim). Most Japanese elementary schools have their own outdoor pools, making summer swimming lessons a shared childhood memory."],
["りょこう", "ryokou", "Reise", "travel / trip", deText("de.fec83696c07d"), "The everyday word for traveling (旅行), whether domestic (kokunai-ryoko) or abroad (kaigai-ryoko). For a more poetic feel, Japanese turns to \"tabi\"."],
["たび", "tabi", "Reise", "journey / travel", deText("de.f2814da37e5e"), "More poetic than \"ryoko\", the single kanji 旅 highlights the experience of being on the road — famously echoed in poet Matsuo Basho's classic travelogue."],
["めいしょ", "meisho", deText("de.f7cbeab85ea2"), "famous sight / landmark", deText("de.5579d0f7aed7"), "Literally \"named/famous place\" (名所). Edo-era woodblock series like Hiroshige's One Hundred Famous Views of Edo acted as artistic predecessors to modern travel guides."],
["ひがえり", "higaeri", "Tagesausflug", "day trip", deText("de.3f86bbdb8ec7"), "Literally \"returning the same day\" (日帰り). Thanks to Japan's dense rail network, even day-trip hot-spring visits (higaeri-onsen) are hugely popular."],
["しゅうゆう", "shuuyuu", "Rundreise", "round trip / sightseeing tour", deText("de.507e828aa8e7"), "From 周 (around/circuit) + 遊 (travel). Often appears on regional transit passes (shuyu-pasu) allowing unlimited hops across scenic stops."],
["あなば", "anaba", "Geheimtipp", "hidden gem / little-known spot", deText("de.20094975b7e0"), "Literally \"hole spot\" (穴場). Originally a horse-racing term for a surprise long-shot winner, it now describes uncrowded hidden gems known mostly to locals."],
["ぎょうれつ", "gyouretsu", "Warteschlange", "line / queue", deText("de.90e41db5aa2f"), "In Japan, a neat queue (行列) outside a ramen shop or bakery is widely read as a badge of quality — a \"shop worth lining up for\"."],
["てんぼうだい", "tenboudai", "Aussichtsplattform", "observation deck", deText("de.9d8cfe1633e8"), "From 展 (spread out) + 望 (gaze afar) + 台 (platform). Atop towers like Tokyo Skytree or scenic peaks, panoramic decks are a staple of Japanese sightseeing."],
["しゅくはく", "shukuhaku", deText("de.d27b870e53db"), "lodging / overnight stay", deText("de.cbcc1480d6fc"), "Combines 宿 (inn) and 泊 (stay overnight), covering everything from luxury ryokan and business hotels to capsule hotels and temple lodgings (shukubo)."],
["じさぼけ", "jisaboke", "Jetlag", "jet lag", deText("de.b2bc25216be2"), "Vivid phrasing: 時差 (time difference) + ボケ (hazy/spaced out), neatly capturing the foggy feeling of crossing time zones."],
["てつどう", "tetsudou", "Eisenbahn", "railway", deText("de.630bd7ae6530"), "Literally \"iron road\" (鉄道). Japan opened its first railway in 1872 between Shimbashi (Tokyo) and Yokohama, launching a transformation in nationwide travel."],
["とっきゅう", "tokkyuu", "Schnellzug (Limited Express)", "limited express train", deText("de.47d72152cac3"), "Short for \"tokubetsu kyuko\" (special express). Stopping only at major hubs, many feature reserved panoramic seats or charming themed sightseeing designs."],
["きゅうこう", "kyuukou", "Expresszug", "express train", deText("de.c305fa286f0d"), "Literally \"hurried going\" (急行). Skips smaller stops between major stations — quicker than a local train, yet typically less costly than a limited express."],
["かくえきていしゃ", "kakueki teisha", deText("de.43ec24c68927"), "local train (all stops)", deText("de.2d13fbad0142"), "Literally \"stopping at every station\" (各駅停車). Often shortened to \"kakueki\" on platform boards — ideal for soaking up rural scenery along quiet lines."],
["のりかえ", "norikae", "Umsteigen", "transfer (transit)", deText("de.154e5b46dc33"), "From 乗る (board) + 換える (switch). At massive hubs like Shinjuku — the world's busiest station — color-coded lines and station melodies guide smooth transfers."],
["ふみきり", "fumikiri", deText("de.e6279264161f"), "railroad crossing", deText("de.883c149ca71c"), "Literally \"stepping across\" (踏切). Japanese crossings are instantly recognizable by their repeating chime bells and flashing arrows showing the train's direction."],
["ろめんでんしゃ", "romen densha", deText("de.aac3db17e211"), "tram / streetcar", deText("de.4d4a6c688d07"), "Literally \"road-surface electric train\" (路面電車). Classic streetcars remain iconic daily transport in cities like Hiroshima, Nagasaki, and Matsuyama."],
["ひだりがわつうこう", "hidarigawa tsuukou", "Linksverkehr", "driving on the left", deText("de.b54457b0fa5d"), "Traffic keeps left in Japan — and in many cities escalator riders stand left too (Osaka famously keeps right!). One popular theory links this to samurai wearing swords on their left hip."],
["とどうふけん", "todoufuken", deText("de.010e78aed858"), "prefectures of Japan", deText("de.9dd7da25eb10"), "Packs all four types of Japan's 47 prefectures into one word: 1 都 (Tokyo), 1 道 (Hokkaido), 2 府 (Osaka, Kyoto), and 43 県 (other prefectures)."],
["しまぐに", "shimaguni", "Inselstaat", "island nation", deText("de.dc8a29921513"), "Literally \"island country\" (島国). Japan's mountainous island geography nurtured distinct dialects (hogen), cuisines, and crafts stretching from Hokkaido to Okinawa."],
["しゅじんこう", "shujinkou", "Hauptfigur / Protagonist", "Protagonist / main character", deText("de.60ec6ba7f5f5"), "Literally 'lord of the house' (主人公). Originating in Zen Buddhism as a metaphor for one’s true self, it now names a story’s main character."],
["じまく", "jimaku", "Untertitel", "Subtitles", deText("de.159a70233f2e"), "Combines 'ji' (字, character) and 'maku' (幕, curtain) — literally 'character curtain'. Japanese cinemas often screen films in both jimaku (subbed) and fukikae (dubbed)."],
["ふきかえ", "fukikae", "Synchronfassung", "Dubbed version", deText("de.e2bee8d20d59"), "Literally 'swap by blowing/breathing in' (吹き替え). Once used for stage or film stand-ins, it now refers to replacing a foreign voice track with Japanese voice actors."],
["さくが", "sakuga", "Animation / Zeichenstil", "Animation / artwork", deText("de.86b1352a05d4"), "Literally 'making drawings' (作画). Among global anime fans, 'sakuga' specifically celebrates standout, fluid bursts of key animation."],
["ふきだし", "fukidashi", "Sprechblase", "Speech bubble", deText("de.ee85f8f6366f"), "From 吹き出す ('to blow out'), like breath emerging from a mouth. In manga, bubble shapes instantly signal tone: jagged for shouting, dashed for whispering, cloudy for thought."],
["おし", "oshi", "Lieblingscharakter / Favorit", "Favorite / bias (oshi)", deText("de.9cd9c0a03630"), "Derived from 推す ('to recommend or champion'). Spread from idol fandom (推しメン) into anime and gaming; actively supporting your favorite is called oshikatsu (推し活)."],
["ねたばれ", "netabare", "Spoiler", "Spoiler", deText("de.26561cff274e"), "'Neta' reverses the syllables of 'tane' (seed/material) — old backstage slang from rakugo and kabuki theater. Paired with 'bare' (exposed), it literally means 'the twist is out'."],
["せりふ", "serifu", "Dialogzeile / Spruch", "Line / dialogue", deText("de.5c4acaf17801"), "Written with ateji kanji 台詞. Rooted in kabuki theater, it covers everything from iconic anime lines to someone’s rehearsed excuses in daily life."],
["いっきみ", "ikkimi", "Binge-Watching", "Binge-watching", deText("de.b4b58210dc11"), "Literally 'watch in one breath' (一気見). It mirrors 一気読み (binge-reading) and 一気飲み (chugging a drink in one go)."],
["まんがきっさ", "manga kissa", "Manga-Café", "Manga café", deText("de.a7cad493c007"), "Literally 'manga tea house' (漫画喫茶). Many stay open 24/7 with private booths, unlimited drinks, showers, and thousands of volumes — budget travelers even sleep in them."],
["くりあ", "kuria", "Geschafft / Durchgespielt", "Cleared / beaten (a game)", deText("de.5cbb4101491c"), "Classic Japanese gaming usage of English 'clear': beating a stage or finishing a game is クリアする (kuria suru), now also used for completing tough real-life tasks."],
["けいけんち", "keikenchi", "Erfahrungspunkte (XP)", "Experience points (XP)", deText("de.85c33e0dbfaf"), "Literally 'experience value' (経験値). Born in RPGs, it crossed into everyday speech to joke about real-life experience gained in work, travel, or dating."],
["たいりょく", "tairyoku", "Lebenspunkte (HP)", "Health points (HP) / stamina", deText("de.3e64257a78ac"), "Literally 'body strength' (体力). It stands for HP bars in games and simply means physical stamina or endurance in daily life."],
["かきん", "kakin", "In-App-Kauf", "In-game purchase / microtransaction", deText("de.b18f031d5113"), "Originally 課金 meant a company levying a fee. Gamers flipped it to describe players spending real money: 無課金 (no-spend/F2P) vs. 重課金 (heavy spender)."],
["じっきょう", "jikkyou", "Let's Play / Live-Kommentar", "Live commentary / Let's Play", deText("de.dd4685c97d85"), "Literally 'actual situation' (実況). Long used for live sports broadcasts, it now powers Japan’s huge ゲーム実況 (game commentary / Let’s Play) culture."],
["ばぐ", "bagu", "Bug / Programmfehler", "Bug / glitch", deText("de.87ce81968592"), "Borrowed from English 'bug', Japanese even turned it into a verb: バグる (to glitch out). Slang jokingly applies it to people having a brain freeze."],
["ちーと", "chiito", "Cheat", "Cheat / overpowered", deText("de.37ed29eb8210"), "Beyond actual game cheating, in anime and isekai fandom チート means absurdly overpowered — abilities so strong they feel like a cheat code."],
["はいしん", "haishin", "Livestream", "Livestream / broadcast", deText("de.ce2ed14f8f4f"), "Literally 'distribute and send' (配信). The standard word for VTuber and gaming streams (生配信 when live), podcasts, and digital releases."],
["れべるあっぷ", "reberu appu", "Level-Up", "Level up", deText("de.20cf845ab3c4"), "A gaming-born phrase deeply woven into daily Japanese: cooking skills, language study, or career growth can all be celebrated as a レベルアップ."],
["さぶすく", "sabusuku", "Abo-Dienst", "Subscription service", deText("de.8531428338fd"), "A classic 4-mora clipping of 'subscription' (like konbini or sumaho). In Japan, サブスク covers music and anime — plus ramen, coffee, and clothing plans."],
["ばずる", "bazuru", "viral gehen", "To go viral", deText("de.ac2d03aad5d0"), "Formed from English 'buzz' plus the Japanese verb ending -る. Japanese loves these playful hybrid verbs — just like ググる (to google)."],
["えんじょう", "enjou", deText("de.bf35d5d5e24b"), "Online backlash / flame war", deText("de.2dd885e21f8e"), "Literally 'go up in flames' (炎上). Traditionally describing a fire engulfing a building, online it vividly captures a post catching fire from mass backlash."],
["いいね", "iine", deText("de.b50d30e376c6"), "Like (social media)", deText("de.3b467f88ea03"), "The casual everyday phrase 'that’s nice!' became the standard Japanese UI label for a social-media Like — naturally fitting right into conversation."],
["あいどる", "aidoru", "Idol", "Idol", deText("de.672bc3c970e7"), "From English 'idol', yet uniquely Japanese in practice: synchronized fan chants (call), glowsticks (penlight), and handshake events define the scene."],
["すくしょ", "sukusho", "Screenshot", "Screenshot", deText("de.e8516507f122"), "Short for スクリーンショット (screenshot), following Japan’s favorite clipping formula: keep the first two moras of each half and snap them together."],
["とうこう", "toukou", "Beitrag / Post", "Post / submission", deText("de.cbef3b85ed6b"), "Literally 'drop in a manuscript' (投稿). Used long before social media for submitting letters to newspapers or stories to magazines."],
["ぐっず", "guzzu", "Merchandise", "Merchandise / fan goods", deText("de.997fb25c41de"), "Borrowed from English 'goods', in modern Japan it strongly evokes fan merch — acrylic stands, badges, keychains, and collectible cards."],
["ふぃぎゅあ", "figyua", "Sammelfigur", "Collectible figurine", deText("de.de7506db8899"), "In Japan, フィギュア almost always evokes detailed anime/game figurines (or figure skating) rather than numbers or body shapes."],
["はまる", "hamaru", deText("de.10dd94281441"), "To get hooked on", deText("de.1ae98d16a896"), "Written 嵌まる, it originally meant 'to fit snugly' or 'fall into a trap'. Today it is the go-to word for getting completely hooked on an anime, game, or hobby."],
["ねっと", "netto", "Internet", "Internet", deText("de.fd0c9ffa5f54"), "A snappy 3-mora clipping of インターネット. Compounds like ネットカフェ (internet café) and ネットショッピング dominate casual speech."],
["ほぞん", "hozon", deText("de.3b0c227e6cb8"), "Save (data)", deText("de.4872fbef623d"), "Literally 'preserve and keep' (保存). Software uses the exact same kanji as food preservation, where 保存食 means shelf-stable emergency food."],
["きどう", "kidou", deText("de.574def6c89ab"), "Boot up / launch", deText("de.cbb3fce04a5f"), "Combines 起 ('rise') and 動 ('move'). It boots up PCs, launches apps, and — in sci-fi anime — powers up giant mecha!"],
["あんごう", "angou", deText("de.49ed49b67665"), "Encryption / cipher", deText("de.80dcb5691ba9"), "Literally 'dark/hidden number' (暗号). It spans everything from classic mystery-story ciphers to modern digital encryption."],
["まなーもーど", "manaamoodo", "Lautlos-Modus", "Silent mode", deText("de.b6405c8afb06"), "Clever wasei-eigo: instead of 'silent mode', Japan calls it 'manner mode' (マナーモード), framing muted phones on trains as good etiquette."],
["きないもーど", "kinaimoodo", "Flugmodus", "Airplane mode", deText("de.5a8ec635e76c"), "A neat hybrid compound pairing Sino-Japanese 機内 ('inside the aircraft') with the English loanword モード ('mode')."],
["でんぱ", "denpa", "Empfang / Signal", "Signal / reception", deText("de.8687eb4fc542"), "Literally 'electric wave' (電波). Beyond cell reception (電波が悪い), internet slang also uses it for bizarre, surreal media or 'weird vibes'."],
["けいたい", "keitai", "Handy", "Mobile phone", deText("de.cbc9111c1025"), "Short for 携帯電話 ('portable phone'). Before smartphones (sumaho), Japan’s uniquely advanced flip phones were nicknamed ガラケー ('Galápagos keitai')."],
["ぼーるぺん", "boorupen", "Kugelschreiber", "Ballpoint pen", deText("de.521348e0cfcc"), "Clipped from English 'ballpoint pen'. Japanese stationery shops are famous for ultra-smooth fine-tip gel pens down to 0.38 mm."],
["ほっちきす", "hotchikisu", "Tacker / Hefter", "Stapler", deText("de.3f8d964776ab"), "A classic genericized trademark: Japan imported early staplers from the US firm Hotchkiss in 1903, and the brand name stuck ever since."],
["えらー", "eraa", "Fehler", "Error", deText("de.a65811f18fc9"), "From English 'error' — covering computer alerts, baseball fielding errors, and jokingly even tiny human brain glitches."],
["じゅうでん", "juuden", "Aufladen", "Charging (battery)", deText("de.7012f8e8c8b8"), "Literally 'fill with electricity' (充電). Used for phone batteries and figuratively for people recharging their energy on vacation."],
["こうこう", "koukou", "Oberschule", "High school", deText("de.d29421a8a60f"), "Short for 高等学校 ('upper school'). Unlike elementary and middle school, high school isn’t mandatory — admission requires entrance exams, making it an iconic anime setting."],
["こくご", "kokugo", "Muttersprache (Schulfach)", "National language (school subject)", deText("de.44a64aa42e46"), "Literally 'national language' (国語). It names Japanese literature and language class for native students, distinct from 日本語 (Japanese as a foreign language)."],
["あんき", "anki", "Auswendiglernen", "Memorization / rote learning", deText("de.14483af66844"), "Literally 'silently remember' (暗記). The famous spaced-repetition flashcard app Anki takes its name directly from this Japanese word."],
["よしゅう", "yoshuu", "Unterrichtsvorbereitung", "Lesson preparation", deText("de.ba65a91b1070"), "Literally 'study in advance' (予習). Paired with ふくしゅう (review), it forms the classic Japanese study cycle before and after every class."],
["たんい", "tan'i", "Leistungspunkt / Credit", "Academic credit / unit", deText("de.ef3460699507"), "Means both measurement unit (meters, grams) and university credit. Students dread 単位を落とす ('dropping a credit' / failing a course)."],
["そつろん", "sotsuron", "Abschlussarbeit", "Graduation thesis", deText("de.d5be361610a5"), "A crisp clipping of the first kanji of 卒業 (graduation) and 論文 (thesis). Writing the sotsuron is a major senior-year milestone before entering the workforce."],
["ぜみ", "zemi", "Seminar", "University seminar", deText("de.58850a7ef875"), "Short for ゼミナール — borrowed directly from German 'Seminar'! One of several academic and medical loanwords Japan adopted from German."],
["はかせ", "hakase", "Doktortitel / Doktor", "Doctorate / PhD", deText("de.d09fb910ab74"), "Written 博士 ('broad knowledge'), it names a PhD — and affectionately nicknames eccentric anime inventors or kids who know everything about a topic."],
["ごうかく", "goukaku", deText("de.c825d9d88900"), "Passing an exam", deText("de.65158a6e9daa"), "Literally 'matching the standard' (合格). During Japan’s intense entrance exam season, seeing your number on the passing board is a deeply emotional moment."],
["りれきしょ", "rirekisho", "Lebenslauf", "Résumé / CV", deText("de.63d56ef6bd2e"), "Literally 'document tracing one’s footsteps' (履歴書). Traditionally submitted on a standardized template with a portrait photo — sometimes even handwritten."],
["ゆうきゅう", "yuukyuu", "bezahlter Urlaub", "Paid leave", deText("de.54b2f15f98cf"), "Short for 有給休暇 ('paid vacation'). Workers legally accrue paid days off, though traditional office norms have historically made using all of them sensitive."],
["たいきん", "taikin", "Feierabend", "Clocking out / leaving work", deText("de.5173e072a8ab"), "Literally 'leaving duty' (退勤), paired with しゅっきん (clocking in). Many Japanese offices log both timestamps precisely with IC cards or timeclocks."],
["しめきり", "shimekiri", "Frist / Deadline", "Deadline", deText("de.6bdfe765a359"), "Literally 'tighten and cut' (締め切り). Once used for closing gates or ticket windows, today it is the dreaded deadline of office workers and manga artists alike."],
["ぎじろく", "gijiroku", "Protokoll", "Meeting minutes", deText("de.b8def94dd585"), "Literally 'record of discussed matters' (議事録). Writing crisp meeting minutes is a classic rite of passage for new hires in Japanese companies."],
["てんしょく", "tenshoku", "Jobwechsel", "Career change / job switch", deText("de.4fab861a65c7"), "Literally 'shifting jobs' (転職). Once rare during Japan’s lifetime-employment era, it is now common — and shares its sound with 天職 ('heavenly calling / vocation')!"],
["みつもり", "mitsumori", "Kostenvoranschlag", "Cost estimate / quote", deText("de.432bc48a04c7"), "Literally 'look and pile up' (見積もり). In Japanese business culture, a formal written quote almost always precedes any purchase order."],
["ひらがな", "hiragana", "Hiragana", "Hiragana", deText("de.ea897c934f31"), "Literally 'ordinary borrowed names' (平仮名). Evolved from cursive kanji in the Heian period, they powered classics written by court women like Murasaki Shikibu."],
["かたかな", "katakana", "Katakana", "Katakana", deText("de.de7078864380"), "Literally 'fragmentary borrowed names' (片仮名). Buddhist monks carved them from single pieces of kanji as quick pronunciation notes in classical texts."],
["ろーまじ", "roomaji", "Romaji", "Romaji (Latin script)", deText("de.9e813aa3e468"), "Literally 'Roman letters' (ローマ字). Used on keyboards, train signs, and international names across Japan — most often following the Hepburn system."],
["けいご", "keigo", deText("de.b21b99f7ce27"), "Honorific language (keigo)", deText("de.b5c676b46fe0"), "Literally 'respect language' (敬語). It splits into three tiers: teineigo (polite), sonkeigo (respectful/exalting), and kenjougo (humbling yourself)."],
["あくせんと", "akusento", "Akzent", "Pitch accent", deText("de.390441115563"), "Unlike German or English stress, Japanese uses pitch accent (high vs. low tone), which tells apart homophones like 'ame' (rain vs. candy)."],
["あいまい", "aimai", "mehrdeutig / unklar", "Ambiguous / vague", deText("de.2ffaef6ac959"), "A key concept in Japanese communication (曖昧): deliberate indirectness softens refusals and helps preserve social harmony."],
["はつおん", "hatsuon", "Aussprache", "Pronunciation", deText("de.e947df888992"), "Literally 'emit sound' (発音). Fun twin word: the homophone 撥音 (also read hatsuon) is the linguistic term for the nasal mora ん!"],
["ごい", "goi", "Wortschatz", "Vocabulary", deText("de.e585a3abefb0"), "Literally 'word collection' (語彙). Japanese vocabulary runs on three distinct layers: native wago (和語), Sino-Japanese kango (漢語), and loanwords gairaigo (外来語)."],
["たんか", "tanka", "Tanka-Gedicht", "Tanka poem", deText("de.fc8143f18ffa"), "Literally 'short song' (短歌). Built on a 5–7–5–7–7 mora pattern, tanka is even older than haiku and has thrived for over 1,300 years."],
["ずいひつ", "zuihitsu", "Essay", "Essay (zuihitsu)", deText("de.96f960ba48cf"), "Literally 'following the brush' (随筆). A distinctly Japanese genre of free-flowing essays, popularized around 1002 CE by Sei Shōnagon’s The Pillow Book."],
["ほんやくか", "honyakuka", deText("de.1b2b8f92bf46"), "Translator", deText("de.b97956cc9552"), "The kanji 翻 means 'to flip over' (like turning wings). 翻訳家 refers specifically to written translators, while live interpreters are つうやく (通訳)."],
["どういたしまして", "douitashimashite", "Gern geschehen", "you're welcome", deText("de.867bb9df866a"), "Literally “what did I do?” It is the textbook reply to thank-you, though casual speech often prefers a modest いいえ (“not at all”)."],
["もうしわけありません", "moushiwake arimasen", "Es tut mir aufrichtig leid", "I sincerely apologize", deText("de.f8fa3622cfb4"), "Literally “I have no excuse to offer” (申し訳ありません) — one of the most sincere and formal apologies used in daily and business Japanese."],
["けっこうです", "kekkou desu", deText("de.d414e04a6a62"), "no thank you / that's splendid", deText("de.58ce5c4f3f3b"), "Tone is everything: said warmly, it means “Splendid / wonderful!”; said with a gentle decline, it politely means “No thank you, I’m all set.”"],
["おみやげ", "omiyage", "Mitbringsel / Souvenir", "souvenir / local gift", deText("de.8e1716b80584"), "Literally \"product of the land\" (お土産). Bringing back neatly boxed regional snacks for coworkers, friends, and family is an essential Japanese travel custom."],
["りょうがえ", "ryougae", "Geldwechsel", "currency exchange", deText("de.f49cb3c7b5d0"), "Literally \"exchanging both\" (両替). The term dates back to Edo-period money changers (ryogaeya) who converted gold, silver, and copper coins."],
["ひきわけ", "hikiwake", "Unentschieden", "Draw / tie", deText("de.4d720fd7758e"), "Literally 'pull apart' (引き分け). The image comes from sumō and martial arts, when a referee physically separates two evenly matched fighters."],
["がくしょく", "gakushoku", "Mensa", "University cafeteria", deText("de.0aba6792d34a"), "Short for 学生食堂 ('student dining hall'). Japanese campus cafeterias are famous for hearty, low-cost meals (often ¥300–600) and often welcome visitors."],
["ばいと", "baito", "Nebenjob", "Part-time job", deText("de.4552f0564d39"), "Clipped from アルバイト — borrowed from German 'Arbeit'! Unlike in German, in Japan it almost always means a part-time or student job."],
["ないてい", "naitei", "Jobzusage", "Tentative job offer", deText("de.df56dbc0e106"), "Literally 'internal decision' (内定). Under Japan’s synchronized hiring system, students often receive job offers months before graduation for an April start."],
["しんちょく", "shinchoku", "Fortschritt", "Progress (project)", deText("de.5ec77a07b8bd"), "A staple of Japanese tech and office life: the polite check-in '進捗どうですか？' ('How’s progress?') even became a relatable meme."],
["ぶれすと", "buresuto", "Brainstorming", "Brainstorming", deText("de.bf51c8b404c0"), "Clipped from ブレインストーミング (brainstorming), following Japanese’s snappy habit of merging two moras from each half."]
];
let factOffset=0,_factMap=null;
function factByJp(jp){if(!_factMap){_factMap=new Map();for(const f of VOCAB_FACTS)if(!_factMap.has(f[0]))_factMap.set(f[0],f)}return _factMap.get(jp)||null}
function findItemKeyByJp(jp){
 for(const u of units){if(u.id==='hira'||u.id==='kata')continue;const i=u.items.findIndex(x=>x[0]===jp);if(i>=0)return itemId(u,i)}
 return'';
}
function factOfTheDay(off=factOffset){
 const d='fact:'+today();let h=2166136261>>>0;
 for(let i=0;i<d.length;i++){h^=d.charCodeAt(i);h=Math.imul(h,16777619)>>>0}
 const idx=(h+(off%VOCAB_FACTS.length)+VOCAB_FACTS.length)%VOCAB_FACTS.length;
 const [jp,rom,de,en,factDe,factEn]=VOCAB_FACTS[idx];
 return{idx,total:VOCAB_FACTS.length,jp,rom,de,en,factDe,factEn,key:findItemKeyByJp(jp)};
}
function renderFactOfDayCardHtml(){
 const f=factOfTheDay(),bm=f.key?isBookmarked(f.key):false;
 return `<section id="factOfDayCard" class="card"><div class="row"><b style="font-size:15px">${tr("ui.956720880d37")}</b><span class="pill">${f.idx+1}/${f.total}</span></div><div style="text-align:center;margin:8px 0 6px"><span lang="ja" style="font-size:24px;font-weight:800">${esc(f.jp)}</span>${state.romaji?` <span class="muted" style="font-size:13px">(${esc(f.rom)})</span>`:''}<div style="font-weight:700;font-size:14.5px;margin-top:2px">${esc(isEn()?f.en:f.de)}</div></div><p style="margin:6px 0 10px;font-size:14px;line-height:1.5">${esc(isEn()?f.factEn:f.factDe)}</p><div style="display:grid;grid-template-columns:${f.key?'1fr 1fr 1fr':'1fr 1fr'};gap:6px"><button id="factSpeak" type="button" class="btn secondary" style="font-size:13px;padding:8px 6px">${tr("ui.ddf514d231f1")}</button>${f.key?`<button id="factBm" type="button" class="btn ${bm?'':'secondary'}" style="font-size:13px;padding:8px 6px" aria-pressed="${bm}">${bm?tr("ui.58f46b238007"):tr("ui.3ce1000afc26")}</button>`:''}<button id="factNext" type="button" class="btn secondary" style="font-size:13px;padding:8px 6px">${tr("ui.59d7d305f408")}</button></div></section>`;
}
// Punkt 97: Klassischer Karteikarten-Modus (Flip & Swipe, mit SRS-Anbindung)
let fcState=null;
function fcSources(){const base=[['due',tr("ui.f20938b30906")],['bm',tr("ui.861006d20dcc")],['A1','A1 (N5)'],['A2','A2 (N4)'],['B1','B1 (N3)'],['B2','B2 (N2)'],['mix','Mix']];for(const d of (state.customDecks||[])){if(d.keys&&d.keys.length)base.push(['deck:'+d.id,'📁 '+d.name])}return base}
function buildFcPool(source){
 if(source==='due')return dueKeys().map(findItem).filter(Boolean);
 if(source==='bm')return bookmarkedKeys().map(findItem).filter(Boolean);
 if(source&&source.startsWith('deck:'))return deckPairs(source.slice(5)).filter(p=>p.unit);
 const all=[];
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  for(let i=0;i<u.items.length;i++){
   if(source==='mix'||wordLevel(u,i)===source)all.push({unit:u,index:i});
  }
 }
 return rand(all).slice(0,25);
}
function startFlashcards(source){
 const src=source||(dueKeys().length?'due':'mix');
 fcState={source:src,pairs:buildFcPool(src),pos:0,flipped:false,known:0,again:0};
 renderFlashcards();
}
function renderFlashcards(){
 if(!fcState){startFlashcards();return}
 const f=fcState;
 const pills=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${fcSources().map(([v,l])=>`<button type="button" class="btn ${f.source===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-fc-src="${v}">${esc(l)}</button>`).join('')}</div>`;
 const bindCommon=()=>{
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{fcState=null;tab=b.dataset.hubBack;render()});
  view.querySelectorAll('[data-fc-src]').forEach(b=>b.onclick=()=>startFlashcards(b.dataset.fcSrc));
 };
 if(!f.pairs.length){
  view.innerHTML=`${subBackBtn('review')}<section class="card"><h2>${tr("ui.0e9fd3d1ff06")}</h2>${pills}<p class="empty">${tr("ui.b6f5dccd1968")}</p></section>`;
  bindCommon();return;
 }
 if(f.pos>=f.pairs.length){
  view.innerHTML=`${subBackBtn('review')}<section class="card hero" style="text-align:center"><h2>${tr("ui.408d4841223a")}</h2><div class="stats"><div class="stat"><strong>${f.known}</strong><small>${tr("ui.565aa573511c")}</small></div><div class="stat"><strong>${f.again}</strong><small>${tr("ui.3ce54bf88e0e")}</small></div><div class="stat"><strong>+${f.known*5}</strong><small>XP</small></div></div><button id="fcRestart" type="button" class="btn wide">${tr("ui.b3a36b747fd2")}</button></section>`;
  bindCommon();$('#fcRestart').onclick=()=>startFlashcards(f.source);return;
 }
 const pair=f.pairs[f.pos],u=pair.unit,idx=pair.index,item=u.items[idx],key=itemId(u,idx),lvl=wordLevel(u,idx),bm=isBookmarked(key);
 const surface=lvl==='B2'?b2KanjiSurface(item):item[0];
 const ex=getExample(key);
 view.innerHTML=`${subBackBtn('review')}<section class="card"><div class="row"><h2 style="margin:0">${tr("ui.0e9fd3d1ff06")}</h2><span class="muted">${f.pos+1}/${f.pairs.length}</span></div>${pills}${progress(f.pos,f.pairs.length)}<div class="fc-stage"><div id="fcCard" class="fc-card${f.flipped?' flipped':''}" role="button" tabindex="0" aria-label="${tr("ui.c7802461f487")}"><div class="fc-face fc-front"><span class="pill" style="margin-bottom:8px">${u.icon} ${esc(levelWithJlpt(lvl))}</span><div class="question" lang="ja" style="margin:8px 0">${esc(surface)}</div><small class="muted">${tr("ui.b5eda38a21d1")}</small></div><div class="fc-face fc-back"><div style="font-size:24px;font-weight:800;margin-bottom:6px">${esc(wordMeaning(u,idx))}</div><div class="muted" style="margin-bottom:6px">${esc(wordRomaji(u,idx))}</div>${lvl==='B2'?`<div style="margin-bottom:6px" lang="ja">${b2KanjiRubyHtml(item)}</div>`:(lvl==='B1'&&state.kanjiHelp?kanjiWordHelp(u,idx):'')}${ex?`<div style="font-size:13px;margin-top:6px"><b lang="ja">${esc(ex[0])}</b><br><small class="muted">${esc(ex[1])}</small></div>`:''}</div></div></div><div class="row" style="gap:8px;margin-top:10px"><button id="fcSpeak" type="button" class="btn secondary" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="fcBm" type="button" class="btn ${bm?'':'secondary'}" style="flex:1" aria-pressed="${bm}">${bm?tr("ui.58f46b238007"):tr("ui.3ce1000afc26")}</button><button id="fcEdit" type="button" class="btn secondary" aria-label="${tr("ui.10885ef98850")}">✏️</button></div><button id="fcFlip" type="button" class="btn secondary wide" style="margin-top:10px">${f.flipped?tr("ui.e6549a17ad2c"):tr("ui.8b7933c990fe")}</button><div class="grid" style="margin-top:10px"><button id="fcAgain" type="button" class="btn danger">${tr("ui.0e951d72c540")}</button><button id="fcHard" type="button" class="btn secondary">${tr("ui.97687a61e11f")}</button><button id="fcGood" type="button" class="btn">${tr("ui.5052bdf4cf78")}</button><button id="fcEasy" type="button" class="btn">${tr("ui.b5af110649db")}</button></div><p class="muted" style="font-size:12px;text-align:center;margin:10px 0 0">${tr("ui.93f629620022")}</p></section>`;
 bindCommon();
 const toggleFlip=()=>{f.flipped=!f.flipped;const c=$('#fcCard');if(c)c.classList.toggle('flipped',f.flipped);const fb=$('#fcFlip');if(fb)fb.textContent=f.flipped?tr("ui.e6549a17ad2c"):tr("ui.8b7933c990fe")};
 const grade=quality=>{
  scheduleReview(key,quality);
  const known=quality!=='again',points=quality==='easy'?7:quality==='good'?5:quality==='hard'?3:0;
  if(known){
   f.known++;state.xp+=points;state.total++;state.correct++;
   if(!state.done[u.id])state.done[u.id]=[];
   if(!state.done[u.id].includes(item[0]))state.done[u.id].push(item[0]);
   if(state.miss[key]){state.miss[key]--;if(!state.miss[key])delete state.miss[key]}
   recordActivity('answers',1,points);
  }else{
   f.again++;state.total++;state.miss[key]=(state.miss[key]||0)+1;
   recordActivity('answers',1,0);
  }
  playFeedback(known);streak();save();
  bumpDailyQuest('cards',1);save();f.pos++;f.flipped=false;renderFlashcards();
 };
 const card=$('#fcCard');
 let sx=0,sy=0,moved=false;
 card.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;moved=false};
 card.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){moved=true;grade(dx>0?'good':'again')}};
 card.onclick=()=>{if(!moved)toggleFlip();moved=false};
 card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleFlip()}};
 $('#fcFlip').onclick=toggleFlip;
 $('#fcSpeak').onclick=()=>speakJapanese(item[0]);
 $('#fcBm').onclick=()=>{toggleBookmark(key);renderFlashcards()};
 $('#fcEdit').onclick=()=>openVocabEditModal(key,()=>renderFlashcards());
 $('#fcAgain').onclick=()=>grade('again');
 $('#fcHard').onclick=()=>grade('hard');
 $('#fcGood').onclick=()=>grade('good');
 $('#fcEasy').onclick=()=>grade('easy');
}
// Punkt 98: Endlos-Hörtrainer für Preise (Yen), Uhrzeiten & Daten (reines Kana)
const _JP_DIG=['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];
function jpIntToKana(num){
 let n=Math.floor(num);if(n===0)return'ぜろ';
 let out='';
 const man=Math.floor(n/10000);n%=10000;
 if(man>0)out+=(man===1?'いち':jpIntToKana(man))+'まん';
 const sen=Math.floor(n/1000);n%=1000;
 if(sen===1)out+='せん';else if(sen===3)out+='さんぜん';else if(sen===8)out+='はっせん';else if(sen>0)out+=_JP_DIG[sen]+'せん';
 const hyaku=Math.floor(n/100);n%=100;
 if(hyaku===1)out+='ひゃく';else if(hyaku===3)out+='さんびゃく';else if(hyaku===6)out+='ろっぴゃく';else if(hyaku===8)out+='はっぴゃく';else if(hyaku>0)out+=_JP_DIG[hyaku]+'ひゃく';
 const juu=Math.floor(n/10);n%=10;
 if(juu===1)out+='じゅう';else if(juu>1)out+=_JP_DIG[juu]+'じゅう';
 if(n>0)out+=_JP_DIG[n];
 return out;
}
function jpHourKana(h){
 if(h===4)return'よじ';if(h===7)return'しちじ';if(h===9)return'くじ';if(h===0)return'れいじ';
 return jpIntToKana(h)+'じ';
}
function jpMinKana(m){
 if(m===0)return'';if(m===30)return'はん';
 const tens=Math.floor(m/10),ones=m%10;
 let out='';
 if(ones===0){
  if(tens===1)return'じゅっぷん';if(tens===2)return'にじゅっぷん';if(tens===3)return'さんじゅっぷん';if(tens===4)return'よんじゅっぷん';if(tens===5)return'ごじゅっぷん';
 }
 if(tens===1)out='じゅう';else if(tens>1)out=_JP_DIG[tens]+'じゅう';
 const oMap={1:'いっぷん',2:'にふん',3:'さんぷん',4:'よんぷん',5:'ごふん',6:'ろっぷん',7:'ななふん',8:'はっぷん',9:'きゅうふん'};
 return out+(oMap[ones]||'');
}
const _JP_DAY_SPEC={1:'ついたち',2:'ふつか',3:'みっか',4:'よっか',5:'いつか',6:'むいか',7:'なのか',8:'ようか',9:'ここのか',10:'とおか',14:'じゅうよっか',20:'はつか',24:'にじゅうよっか'};
function jpDateKana(day,month){
 const mMap={4:'しがつ',7:'しちがつ',9:'くがつ'};
 const mk=mMap[month]||(jpIntToKana(month)+'がつ');
 const dk=_JP_DAY_SPEC[day]||(jpIntToKana(day)+'にち');
 return mk+dk;
}
const _JP_WEEKDAYS=[
 {jp:'げつようび',rom:'getsuyoubi',de:'Montag',en:enText("en.932eeb1076c8"),abbr:['mo','mon','montag','monday']},
 {jp:'かようび',rom:'kayoubi',de:'Dienstag',en:enText("en.42e43b612a5d"),abbr:['di','tue','tues','dienstag','tuesday']},
 {jp:'すいようび',rom:'suiyoubi',de:'Mittwoch',en:enText("en.5656b9b79b03"),abbr:['mi','wed','mittwoch','wednesday']},
 {jp:'もくようび',rom:'mokuyoubi',de:'Donnerstag',en:enText("en.76031ddf9245"),abbr:['do','thu','thur','thurs','donnerstag','thursday']},
 {jp:'きんようび',rom:'kinyoubi',de:'Freitag',en:enText("en.d166e844a3f3"),abbr:['fr','fri','freitag','friday']},
 {jp:'どようび',rom:'doyoubi',de:'Samstag',en:enText("en.17063c506b81"),abbr:['sa','sat','samstag','saturday']},
 {jp:'にちようび',rom:'nichiyoubi',de:'Sonntag',en:enText("en.bc5dd045b862"),abbr:['so','sun','sonntag','sunday']}
];
const _HIRA_ROM_MAP={
 きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',
 にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',
 りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',
 びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',
 あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',
 さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
 な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
 ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',
 ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',
 が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:deText("de.6fb3fb4c1df9"),ぜ:'ze',ぞ:'zo',
 だ:'da',ぢ:'ji',づ:deText("de.6fb3fb4c1df9"),で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',
 ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ー:'-'
};
function hiraganaToRomaji(src){
 const s=String(src||'');let out='',i=0;
 while(i<s.length){
  const ch=s[i];
  if(ch==='っ'&&i+1<s.length){const nxt=hiraganaToRomaji(s.slice(i+1,i+3));if(nxt)out+=nxt[0];i++;continue}
  const two=s.slice(i,i+2);
  if(_HIRA_ROM_MAP[two]){out+=_HIRA_ROM_MAP[two];i+=2;continue}
  if(_HIRA_ROM_MAP[ch]){out+=_HIRA_ROM_MAP[ch];i++;continue}
  out+=ch;i++;
 }
 return out;
}
function genNumTask(mode){
 const kind=mode==='mix'?['yen','time','date','big','weekday'][Math.floor(Math.random()*5)]:mode;
 if(kind==='yen'){
  const pools=[100,150,280,300,350,420,480,500,680,750,800,980,1200,1500,1800,2400,3000,3500,4800,6500,8000,12000,15000,23500];
  const val=Math.random()<0.45?pools[Math.floor(Math.random()*pools.length)]:(Math.floor(Math.random()*190)+1)*10;
  return{kind:'yen',label:tr("ui.b2a71d81ba2b"),kana:jpIntToKana(val)+'えん',answer:String(val),display:val.toLocaleString(isEn()?'en-US':'de-DE')+' ¥',placeholder:tr("ui.039a5271eca9")};
 }
 if(kind==='big'){
  const bigPool=[10000,12000,15000,20000,25000,30000,35000,48000,50000,65000,80000,100000,120000,150000,200000,300000,500000,750000,1000000];
  const val=Math.random()<0.65?bigPool[Math.floor(Math.random()*bigPool.length)]:(Math.floor(Math.random()*49)+1)*10000+(Math.random()<0.5?Math.floor(Math.random()*9+1)*1000:0);
  return{kind:'big',label:tr("ui.0b53873809df"),kana:jpIntToKana(val),answer:String(val),display:val.toLocaleString(isEn()?'en-US':'de-DE'),placeholder:tr("ui.3ebe9840425f")};
 }
 if(kind==='weekday'){
  const wd=_JP_WEEKDAYS[Math.floor(Math.random()*_JP_WEEKDAYS.length)];
  return{kind:'weekday',label:tr("ui.9c83119c85bd"),kana:wd.jp,answer:wd.abbr[0],display:isEn()?wd.en:wd.de,placeholder:tr("ui.817991365c00")};
 }
 if(kind==='time'){
  const h=Math.floor(Math.random()*12)+1,mins=[0,5,10,15,20,25,30,35,40,45,50,55];
  const m=mins[Math.floor(Math.random()*mins.length)];
  const mm=String(m).padStart(2,'0');
  return{kind:'time',label:tr("ui.497d60f41e5c"),kana:jpHourKana(h)+jpMinKana(m),answer:`${h}:${mm}`,display:`${h}:${mm}`,placeholder:tr("ui.9d8d3ccb1ffe")};
 }
 const month=Math.floor(Math.random()*12)+1,maxD=month===2?28:([4,6,9,11].includes(month)?30:31);
 const specDays=Object.keys(_JP_DAY_SPEC).map(Number).filter(x=>x<=maxD);
 const day=Math.random()<0.5?specDays[Math.floor(Math.random()*specDays.length)]:Math.floor(Math.random()*maxD)+1;
 return{kind:'date',label:tr("ui.58c2908640c7"),kana:jpDateKana(day,month),answer:`${day}.${month}`,display:`${day}.${month}.`,placeholder:tr("ui.e9f2f01e5d4f")};
}
function normNumAnswer(kind,raw){
 const s=String(raw||'').trim().replace(/\s+/g,'').replace(/¥|円|uhr/gi,'');
 if(kind==='yen'||kind==='big')return s.replace(/[.,_]/g,'');
 if(kind==='weekday'){
  const lo=s.toLowerCase();
  const hit=_JP_WEEKDAYS.find(w=>w.abbr.includes(lo)||w.de.toLowerCase()===lo||w.en.toLowerCase()===lo||w.jp===s);
  return hit?hit.abbr[0]:lo;
 }
 if(kind==='time'){
  const m=s.match(/^(\d{1,2})[:.](\d{1,2})$/);
  if(m)return `${Number(m[1])}:${String(Number(m[2])).padStart(2,'0')}`;
  const m2=s.match(/^(\d{1,2})$/);if(m2)return `${Number(m2[1])}:00`;
  return s;
 }
 const md=s.match(/^(\d{1,2})[./-](\d{1,2})\.?$/);
 if(md)return `${Number(md[1])}.${Number(md[2])}`;
 return s;
}
let nlState=null;
function renderNumListen(){
 if(!nlState)nlState={mode:'mix',task:genNumTask('mix'),score:0,streak:0,checked:false,ok:false,showHint:false,input:''};
 const n=nlState,t=n.task;
 const modes=[['mix',tr("ui.2392c5d371a8")],['yen',tr("ui.7cf07c0fc6af")],['big',tr("ui.fdd7cf59d99a")],['time',tr("ui.0df303919510")],['date',tr("ui.ed4ef03cd35d")],['weekday',tr("ui.16024767e48a")]];
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><div class="row"><h2 style="margin:0">${tr("ui.64321666eeec")}</h2><span class="pill">✅ ${n.score} · 🔥 ${n.streak}</span></div><p class="muted" style="margin:4px 0 8px">${tr("ui.7a3bd78cd85f")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${modes.map(([v,l])=>`<button type="button" class="btn ${n.mode===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-nl-mode="${v}">${esc(l)}</button>`).join('')}</div><div class="feedback" style="text-align:center"><span class="pill">${esc(t.label)}</span><div class="row" style="gap:8px;margin-top:12px"><button id="nlPlay" type="button" class="btn" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="nlSlow" type="button" class="btn secondary" style="flex:1">${tr("ui.b9b15b58c5ea")}</button></div><button id="nlHint" type="button" class="btn secondary wide" style="margin-top:8px">${n.showHint?tr("ui.db126700a3a1"):tr("ui.a2dc18bd5adc")}</button>${n.showHint||n.checked?`<div lang="ja" style="font-size:22px;font-weight:700;margin-top:10px">${esc(t.kana)}</div>${state.romaji?`<small class="muted">${esc(hiraganaToRomaji(t.kana))}</small>`:''}`:''}</div><input id="nlInput" type="text" inputmode="${t.kind==='weekday'?'text':'decimal'}" value="${esc(n.input)}" placeholder="${esc(t.placeholder)}" style="width:100%;padding:13px 14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:var(--text);font-size:18px;text-align:center;margin:8px 0"${n.checked?' disabled':''}>${n.checked?`<div class="feedback" role="status">${n.ok?tr("ui.27d300a86332"):tr("ui.b039a5cdb932")+'<b>'+esc(t.display)+'</b>'}<br><small lang="ja">${esc(t.kana)}</small></div><button id="nlNext" type="button" class="btn wide">${tr("ui.f57948b60e1e")}</button>`:`<button id="nlCheck" type="button" class="btn wide">${tr("ui.5351e06f18cb")}</button>`}</section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{nlState=null;tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-nl-mode]').forEach(b=>b.onclick=()=>{n.mode=b.dataset.nlMode;n.task=genNumTask(n.mode);n.checked=false;n.showHint=false;n.input='';renderNumListen()});
 $('#nlPlay').onclick=()=>speakJapanese(t.kana);
 $('#nlSlow').onclick=()=>speakJapanese(t.kana,0.7);
 $('#nlHint').onclick=()=>{n.showHint=!n.showHint;renderNumListen()};
 const inp=$('#nlInput');if(inp)inp.oninput=e=>{n.input=e.target.value};
 if($('#nlCheck')){
  const doCheck=()=>{
   if(n.checked)return;
   n.input=inp?inp.value:n.input;
   const got=normNumAnswer(t.kind,n.input),exp=normNumAnswer(t.kind,t.answer);
   n.ok=got===exp;n.checked=true;state.total++;
   if(n.ok){n.score++;n.streak++;state.correct++;state.xp+=5;recordActivity('answers',1,5)}
   else{n.streak=0;recordActivity('answers',1,0)}
   playFeedback(n.ok);streak();save();renderNumListen();
  };
  $('#nlCheck').onclick=doCheck;
  if(inp)inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();doCheck()}};
 }
 if($('#nlNext'))$('#nlNext').onclick=()=>{n.task=genNumTask(n.mode);n.checked=false;n.ok=false;n.showHint=false;n.input='';renderNumListen()};
}
// === Feature: Japanische Schilder & Speisekarten (Katakana- & Alltags-Lesetrainer) ===
const JP_SIGNS=[
 ['s_v1','vending','つめた〜い','tsumetai',deText("de.19663a9e20c3"),'Ice cold (vending machine)',deText("de.c47341607db5"),'Blue label on Japanese vending machines.'],
 ['s_v2','vending','あったか〜い','attakai',deText("de.90e044d09d42"),'Hot / Warm (vending machine)',deText("de.d9d6dffcc7d3"),'Red label on vending machines (e.g. hot tea or coffee).'],
 ['s_v3','vending','うりきれ','urikire','Ausverkauft','Sold out',deText("de.8fe781c91de4"),'Lights up red when a drink is sold out.'],
 ['s_v4','vending','おつり','otsuri','Wechselgeld','Change',deText("de.80ed138425d0"),'Slot where coin change comes out.'],
 ['s_v5','vending','コーヒー','koohii','Kaffee','Coffee',deText("de.72558f7b90ed"),'Katakana classic on nearly every vending machine.'],
 ['s_v6','vending','おちゃ','ocha',deText("de.f572454313ab"),'Green tea','Meist zuckerfrei (むとう).','Usually unsweetened (むとう).'],
 ['s_v7','vending','コーラ','koora','Cola','Cola','Englisches Lehnwort in Katakana.','English loanword in Katakana.'],
 ['s_v8','vending','おみず','omizu',deText("de.f9d96ea6c488"),'Water',deText("de.d5a19fcb9078"),'Mineral water — often the cheapest option.'],
 ['s_v9','vending','サイダー','saidaa','Limonade / Sprudel','Lemon-lime soda',deText("de.3241bb8f8b07"),'In Japan, "Cider" is a sweet non-alcoholic fizzy drink.'],
 ['s_m1','menu','ラーメン','raamen','Ramen (Nudelsuppe)','Ramen (noodle soup)',deText("de.716d4eaebed8"),'Often written vertically on red noren curtains.'],
 ['s_m2','menu','うどん','udon','Udon (dicke Weizennudeln)','Udon (thick wheat noodles)',deText("de.66952414feaf"),'Mild broth, popular for a quick meal.'],
 ['s_m3','menu','ぎょうざ','gyouza','Gyoza (Teigtaschen)','Gyoza (dumplings)',deText("de.deccf3c9e5c7"),'Frequently ordered alongside ramen.'],
 ['s_m4','menu','チャーハン','chaahan','Gebratener Reis','Fried rice',deText("de.1e34d07ed2e4"),'Often offered as a half portion (はんチャーハン).'],
 ['s_m5','menu','カレーライス','karee raisu',deText("de.24d2ea47fbef"),'Curry rice','Beliebtes mildes japanisches Alltagsgericht.','Beloved mild Japanese comfort dish.'],
 ['s_m6','menu','ていしょく','teishoku',deText("de.79031dbe4625"),'Set meal','Hauptgericht + Reis + Misosuppe + Beilagen.','Main dish + rice + miso soup + sides.'],
 ['s_m7','menu','おかいけい','okaikei','Rechnung / Bezahlen','The bill / Check',deText("de.7cd417ffdb78"),'Say "okaikei onegaishimasu" when ready to pay.'],
 ['s_m8','menu','おすすめ','osusume','Empfehlung des Hauses','Recommended / Special',deText("de.5cf4293ddf53"),deText("de.b506492d027b")],
 ['s_m9','menu','からい','karai','Scharf / Pikant','Spicy',deText("de.4993cab68a71"),'Good to spot before ordering!'],
 ['s_st1','station','でぐち','deguchi','Ausgang','Exit',deText("de.00b49c830d25"),'Usually yellow signs with exit numbers.'],
 ['s_st2','station','いりぐち','iriguchi','Eingang','Entrance',deText("de.06a1cd32ebdb"),'Main entrance to a station or shop.'],
 ['s_st3','station','のりかえ','norikae','Umsteigen','Transfer',deText("de.ac6f5fa968d9"),'Points toward connecting train lines.'],
 ['s_st4','station','きっぷ','kippu','Fahrkarte','Ticket',deText("de.1726f618c834"),'Used at ticket machines (きっぷうりば).'],
 ['s_st5','station','かいさつ','kaisatsu','Fahrkartensperre','Ticket gate','Hier tippt man die IC-Karte (Suica/Pasmo) an.','Where you tap your IC card (Suica/Pasmo).'],
 ['s_st6','station','エレベーター','erebeetaa','Aufzug','Elevator',deText("de.94afc955887d"),'Handy with luggage or strollers.'],
 ['s_st7','station','トイレ','toire','Toilette','Restroom','Standard-Katakana an jedem Bahnhof.','Standard Katakana in every station.'],
 ['s_st8','station','コインロッカー','koin rokkaa',deText("de.dd7273715cb9"),'Coin locker',deText("de.7e1141938b29"),'Luggage storage inside the station.'],
 ['s_st9','station','ちかてつ','chikatetsu','U-Bahn','Subway',deText("de.4a365f57e86a"),'Fastest transit option in big cities.'],
 ['s_sh1','shop','セール','seeru','Sale / Ausverkauf','Sale',deText("de.2e7e060c7516"),'Often shown in red inside shop windows.'],
 ['s_sh2','shop','コンビニ','konbini','Convenience Store','Convenience store',deText("de.7b13b1eb4a26"),'Short for コンビニエンスストア.'],
 ['s_sh3','shop','レジ','reji','Kasse','Register / Checkout',deText("de.d11dcbf1eaf4"),'From English "register".'],
 ['s_sh4','shop','カード','kaado','Kartenzahlung / Karte','Card',deText("de.781c4defc15c"),'For credit or IC cards.'],
 ['s_sh5','shop','ふくろ','fukuro',deText("de.d6348c30331f"),'Bag',deText("de.a0365d44c7a4"),'Cashiers often ask "fukuro wa irimasu ka?".'],
 ['s_sh6','shop','おす','osu',deText("de.93e7fd1af822"),'Push (door)',deText("de.503f964f74e7"),'Opposite of ひく (Pull).'],
 ['s_sh7','shop','ひく','hiku',deText("de.99939ce199f7"),'Pull (door)',deText("de.24316486feb2"),'Opposite of おす (Push).'],
 ['s_sh8','shop','えいぎょうちゅう','eigyouchuu',deText("de.49ec6d971057"),'Open',deText("de.cb6177cc44af"),'Displayed outside while the shop is open.'],
 ['s_sh9','shop','じゅんびちゅう','junbichuu','In Vorbereitung / Geschlossen','Preparing / Closed',deText("de.23acf9b7410a"),'Often posted between lunch and dinner hours.']
];
let signFilter='all',signVert=false,signState=null;
function pickNextSign(){
 const pool=JP_SIGNS.filter(s=>signFilter==='all'||s[1]===signFilter);
 const undone=pool.filter(s=>!(state.signsDone||{})[s[0]]);
 const src=undone.length?undone:pool;
 const cur=src[Math.floor(Math.random()*src.length)]||JP_SIGNS[0];
 const mean=s=>isEn()?s[5]:s[4];
 const distractors=rand(JP_SIGNS.filter(s=>s[0]!==cur[0])).slice(0,3).map(mean);
 return{cur,options:rand([mean(cur),...distractors]),selected:null};
}
function renderSigns(){
 if(!signState)signState=pickNextSign();
 const s=signState,cur=s.cur,mean=x=>isEn()?x[5]:x[4],tip=isEn()?cur[7]:cur[6];
 const cats=[['all',tr("ui.2ba206ff3be0")],['menu',tr("ui.a6cc92d718ee")],['vending',tr("ui.fc2d3dd218bc")],['station',tr("ui.32607c149954")],['shop',tr("ui.c659d170247d")]];
 const catLbl={vending:tr("ui.fc2d3dd218bc"),menu:tr("ui.824b71c1cf94"),station:tr("ui.32607c149954"),shop:tr("ui.c659d170247d")};
 const doneCount=Object.keys(state.signsDone||{}).filter(k=>state.signsDone[k]).length;
 const ans=mean(cur),ok=s.selected===ans;
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><div class="row"><h2 style="margin:0">${tr("ui.d55ee9e218cf")}</h2><span class="pill">✅ ${doneCount}/${JP_SIGNS.length}</span></div><p class="muted" style="margin:4px 0 8px">${tr("ui.2432f848ea9d")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${cats.map(([v,l])=>`<button type="button" class="btn ${signFilter===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-sg-cat="${v}">${esc(l)}</button>`).join('')}<button type="button" id="sgVert" class="btn ${signVert?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" aria-pressed="${signVert}">↕ ${tr("ui.7f3825c2d2fd")}</button></div><div class="jp-sign-stage"><div class="jp-sign-card jp-sign-${cur[1]}${signVert?' jp-sign-vert':''}" lang="ja"><span class="jp-sign-badge">${esc(catLbl[cur[1]]||cur[1])}</span>${esc(cur[2])}</div></div><div style="text-align:center;margin-bottom:10px"><button id="sgSpeak" type="button" class="btn secondary" style="min-height:36px;padding:5px 14px">${tr("ui.3af3001e7819")}</button></div><div class="answers">${s.options.map((opt,i)=>`<button type="button" class="answer ${s.selected!==null?(opt===ans?'correct':opt===s.selected?'wrong':''):''}" data-sg-ans="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status">${ok?tr("ui.27d300a86332"):tr("ui.b039a5cdb932")+'<b>'+esc(ans)+'</b>'}<br><small><b>${esc(cur[3])}</b> · ${esc(tip)}</small></div><button id="sgNext" type="button" class="btn wide">${tr("ui.43073b206667")}</button>`:''}</section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{signState=null;tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-sg-cat]').forEach(b=>b.onclick=()=>{signFilter=b.dataset.sgCat;signState=pickNextSign();renderSigns()});
 $('#sgVert').onclick=()=>{signVert=!signVert;renderSigns()};
 $('#sgSpeak').onclick=()=>speakJapanese(cur[2]);
 view.querySelectorAll('[data-sg-ans]').forEach(b=>b.onclick=()=>{
  if(s.selected!==null)return;
  s.selected=s.options[Number(b.dataset.sgAns)];
  const isOk=s.selected===ans;
  state.total++;
  if(isOk){
   state.correct++;state.xp+=5;
   state.signsDone=state.signsDone||{};state.signsDone[cur[0]]=true;
   recordActivity('answers',1,5);
  }else recordActivity('answers',1,0);
  playFeedback(isOk);streak();save();renderSigns();scheduleAutoNext(isOk,'#sgNext');
 });
 if($('#sgNext'))$('#sgNext').onclick=()=>{signState=pickNextSign();renderSigns()};
}
// Punkt 103: Interaktive Alltags-Mini-Szenarien (A1/A2, strikt ohne Kanji)
const MINI_SCENARIOS=[
 {id:'konbini',icon:'🏪',title:deText("de.15d9963f1783"),level:'A1',desc:deText("de.71f0a60c7f3c"),steps:[
  {npc:'いらっしゃいませ！',de:'Willkommen!',opts:['こんにちは。','おやすみなさい。','さようなら。'],ok:0,reply:'おかいものですか？'},
  {npc:'おべんとうは あたためますか？',de:deText("de.a0d170d89d92"),opts:['はい、おねがいします。','えきは どこですか。','あしたは あめです。'],ok:0,reply:'わかりました。あたためますね。'},
  {npc:'ふくろは いりますか？',de:deText("de.f5220fcd1c84"),opts:['いいえ、だいじょうぶです。','ねこが います。','にほんごを よみます。'],ok:0,reply:'かしこまりました。'},
  {npc:'おかいけいは ろっぴゃくえんです。',de:deText("de.7789f0c1f9ab"),opts:['かーどで おねがいします。','おなまえは なんですか。','あついですね。'],ok:0,reply:'ありがとうございます！'}
 ]},
 {id:'ramen',icon:'🍜',title:deText("de.ef4777cc67f2"),level:'A1',desc:deText("de.8c13d4461541"),steps:[
  {npc:'いらっしゃいませ。なんめいさまですか？',de:'Willkommen. Wie viele Personen sind Sie?',opts:['ひとりです。','みぎです。','きっぷです。'],ok:0,reply:'かうんたーへ どうぞ！'},
  {npc:'ごちゅうもんは おきまりですか？',de:deText("de.620eebe3a356"),opts:['らーめんを ひとつ ください。','でんしゃに のります。','いえに かえります。'],ok:0,reply:'はい、らーめん ひとつですね。'},
  {npc:'からさは どうしますか？',de:'Wie scharf soll es sein?',opts:['ふつうで おねがいします。','いぬが すきです。','げんきです。'],ok:0,reply:'わかりました。しょうしょう おまちください。'},
  {npc:'おまちどおさま。らーめんです！',de:deText("de.1a78ebd51316"),opts:['いただきます！','おつかれさまです！','おやすみなさい！'],ok:0,reply:'ごゆっくり どうぞ。'}
 ]},
 {id:'station',icon:'🚆',title:'Am Bahnhof',level:'A2',desc:'Ticket, Gleis & Umsteigen',steps:[
  {npc:'なにか おこまりですか？',de:deText("de.6f06ca1f7e50"),opts:['しんじゅくへの きっぷを かいたいです。','あさごはんを たべました。','きょうは さむいです。'],ok:0,reply:'じどうはんばいきで かえますよ。'},
  {npc:'どの でんしゃに のりますか？',de:deText("de.75e40845d1a5"),opts:['いちばん はやい でんしゃです。','おちゃを のみます。','ほんを よみます。'],ok:0,reply:'それなら かいそくが いいですよ。'},
  {npc:'ホームは にばんせんです。',de:deText("de.b10057b22ac2"),opts:['にばんせんは どこですか？','これは いくらですか？','りんごが あります。'],ok:0,reply:'みぎの かいだんを あがって ください。'},
  {npc:'きをつけて いってらっしゃい！',de:deText("de.04101d8fe7f3"),opts:['ありがとう ございます！','すみません、おそいです。','また あした ねます。'],ok:0,reply:'よい たびを！'}
 ]},
 {id:'cafe',icon:'☕',title:deText("de.6ba51535efd7"),level:'A1',desc:deText("de.f36f9050af7a"),steps:[
  {npc:'いらっしゃいませ。なにに しますか？',de:'Willkommen. Was darf es sein?',opts:['こーひーを ください。','くるまを かいます。','がっこうへ いきます。'],ok:0,reply:'あたたかいのと つめたいの、どちらに しますか？'},
  {npc:'さいずは どうしますか？',de:deText("de.0220807e59e9"),opts:['ちいさいので おねがいします。','はちじに おきます。','ともだちが きます。'],ok:0,reply:'はい、Sさいずですね。'},
  {npc:'こちらで おめしあがりですか？',de:deText("de.09e15438107e"),opts:['もちかえりで おねがいします。','にほんから きました。','うみは ひろいです。'],ok:0,reply:'かしこまりました。'},
  {npc:'おまたせしました！どうぞ。',de:deText("de.5164ca5e673d"),opts:['ありがとう ございます。','わかりません。','おなかが すきました。'],ok:0,reply:'また おこしください！'}
 ]},
 {id:'hotel',icon:'🏨',title:'Hotel Check-in',level:'A2',desc:deText("de.58272dd36ba6"),steps:[
  {npc:'いらっしゃいませ。ちぇっくいんですか？',de:deText("de.d632e3d163a7"),opts:['はい、よやくして あります。','いいえ、くすりやです。','みぎに まがります。'],ok:0,reply:'おなまえを おねがいします。'},
  {npc:'あさごはんは なんじからですか？',de:deText("de.65873071d40c"),opts:['しちじから じゅうじまでです。','あかい かばんです。','すこし むずかしいです。'],ok:0,reply:'いちかいの れすとらんで たべられます。'},
  {npc:'わいふぁいは つかえますか？',de:'Kann man WLAN nutzen?',opts:['はい、ぱすわーどは かぎに あります。','きのう えいがを みました。','ねこが かわいいです。'],ok:0,reply:'なにか あれば いつでも よんでください。'},
  {npc:'こちらが おへやの かぎです。',de:deText("de.e0041ac8069c"),opts:['ありがとう ございます。','ごちそうさまでした。','いってきます。'],ok:0,reply:'ごゆっくり おやすみください！'}
 ]},
 {id:'pharmacy',icon:'💊',title:deText("de.b4e14198d8f3"),level:'A1',desc:deText("de.136bab71753e"),steps:[
  {npc:'いらっしゃいませ。どうなさいましたか？',de:'Willkommen. Was fehlt Ihnen?',opts:['かぜを ひきました。','でんしゃが おそいです。','ねこが すきです。'],ok:0,reply:'ねつは ありますか？'},
  {npc:'ねつは ありますか？',de:'Haben Sie Fieber?',opts:['すこし あります。','パンを かいます。','みぎに まがります。'],ok:0,reply:'では、この かぜぐすりが いいですよ。'},
  {npc:'いつ のみますか？',de:'Wann sollen Sie es nehmen?',opts:['あさと よるに のみます。','えきで のります。','あした みます。'],ok:0,reply:'はい、ごはんの あとで のんでください。'},
  {npc:'おだいじに どうぞ。',de:'Gute Besserung!',opts:['ありがとう ございます。','いただきます。','おやすみなさい。'],ok:0,reply:'また いつでも きてください。'}
 ]},
 {id:'supermarket',icon:'🛒',title:deText("de.9165ec16d416"),level:'A1',desc:'Obst suchen, Kasse & Beutel',steps:[
  {npc:'なにか おさがしですか？',de:'Suchen Sie etwas Bestimmtes?',opts:['りんごは どこですか？','いま なんじですか？','なまえは なんですか？'],ok:0,reply:'あちらの みぎに ありますよ。'},
  {npc:'ぽいんとかーどは おもちですか？',de:deText("de.79ef119b0f47"),opts:['いいえ、もっていません。','はい、おいしいです。','いいえ、ねこです。'],ok:0,reply:'かしこまりました。'},
  {npc:'ふくろは ごりようですか？',de:deText("de.bbf8ff9fb6ac"),opts:['いいえ、だいじょうぶです。','はい、あついです。','あした いきます。'],ok:0,reply:'では、このまま おわたしします。'},
  {npc:'おかいけいは にせんえんです。',de:deText("de.ac9b2b2f253f"),opts:['かーどで はらえますか？','えきは ちかいですか？','しずかですね。'],ok:0,reply:'はい、どうぞ こちらへ。'}
 ]},
 {id:'izakaya',icon:'🍱',title:deText("de.f462a23c75a6"),level:'A2',desc:deText("de.3365bab3142e"),steps:[
  {npc:'いらっしゃいませ！なんめいさまですか？',de:'Willkommen! Wie viele Personen?',opts:['ふたりです。','みぎです。','きっぷです。'],ok:0,reply:'では、こちらの てーぶるへ どうぞ。'},
  {npc:'まずは おのみものを どうぞ。',de:deText("de.a05040ed054e"),opts:['おちゃと びーるを ください。','へやを そうじします。','ちずを みます。'],ok:0,reply:'すぐ おもちしますね！'},
  {npc:'おたべものは いかがですか？',de:deText("de.9deb91e2af79"),opts:['えだまめと やきとりを おねがいします。','はちじに おきます。','しごとが あります。'],ok:0,reply:'かしこまりました。'},
  {npc:'おかいけいは ごいっしょですか？',de:'Zahlen Sie zusammen?',opts:['べつべつで おねがいします。','もうすぐ ねます。','はなが きれいです。'],ok:0,reply:'はい、わかりました！'}
 ]},
 {id:'postoffice',icon:'📮',title:deText("de.4e38a90c6971"),level:'A2',desc:'Paket versenden & Laufzeit',steps:[
  {npc:'いらっしゃいませ。ごようけんは？',de:deText("de.90a153a8e150"),opts:['この にもつを おくりたいです。','こーひーを ください。','びょういんへ いきます。'],ok:0,reply:'どちらへ おくりますか？'},
  {npc:'なかに われものは ありますか？',de:deText("de.fc4af2ef8283"),opts:['いいえ、ほんと ふくだけです。','はい、しちじです。','みぎに あります。'],ok:0,reply:'では、こちらに じゅうしょを かいてください。'},
  {npc:'ふつうびんと そくたつ、どちらにしますか？',de:deText("de.c445460701b7"),opts:['そくたつで おねがいします。','つめたいので おねがいします。','ちいさいので いいです。'],ok:0,reply:'かしこまりました。せんえんです。'},
  {npc:'あしたの ごぜんに つきます。',de:'Es kommt morgen Vormittag an.',opts:['ありがとう ございます。','いただきます。','いってきます。'],ok:0,reply:'ありがとうございました！'}
 ]},
 {id:'hairdresser',icon:'💇',title:deText("de.cc8115b8e36d"),level:'A2',desc:deText("de.fbc758ea427e"),steps:[
  {npc:'きょうは どのように しますか？',de:deText("de.3533fc8cbd2b"),opts:['すこし みじかく してください。','ごはんを たべます。','かさを かいます。'],ok:0,reply:'かしこまりました。'},
  {npc:'まえがみは きりますか？',de:deText("de.c1262bf7740a"),opts:['はい、すこし だけ おねがいします。','いいえ、でんしゃです。','あめが ふります。'],ok:0,reply:'わかりました。ちょうど いい ながさに しますね。'},
  {npc:'しゃんぷーは あたたかいですか？',de:deText("de.489f5ec866d6"),opts:['はい、ちょうど いいです。','いいえ、えきです。','ねこが います。'],ok:0,reply:'よかったです。'},
  {npc:'いかがですか？',de:deText("de.8f009933f23a"),opts:['とても いいです！ありがとう。','わかりません。','おなかが すきました。'],ok:0,reply:'また おまちして いますね！'}
 ]},
 {id:'karaoke',icon:'🎤',title:deText("de.7cf70b2ee48a"),level:'A1',desc:deText("de.3f18dde962a4"),steps:[
  {npc:'いらっしゃいませ。なんじかん ごりようですか？',de:deText("de.9bfa1a2b2c0b"),opts:['にじかん おねがいします。','みぎに いきます。','パンが すきです。'],ok:0,reply:'かしこまりました。'},
  {npc:'どりんくばーは つけますか？',de:deText("de.7a2e679e7b11"),opts:['はい、おねがいします。','いいえ、ねこです。','いま あさです。'],ok:0,reply:'では、にばんの へやへ どうぞ。'},
  {npc:'まいくは だいじょうぶですか？',de:'Funktionieren die Mikrofone?',opts:['はい、よく きこえます。','あしたは やすみです。','ほんを よみます。'],ok:0,reply:'たのしんで くださいね！'},
  {npc:'あと じゅっぷんで おじかんです。',de:deText("de.34003db27f76"),opts:['わかりました。ありがとう。','いただきます。','はじめまして。'],ok:0,reply:'ごりよう ありがとう ございました。'}
 ]},
 {id:'doctor',icon:'🏥',title:deText("de.39c028ac6d78"),level:'A2',desc:'Beschwerden, Dauer & Ruhe',steps:[
  {npc:'きょうは どう しましたか？',de:deText("de.de8ae8e287da"),opts:['きのうから のどが いたいです。','あした かいものに いきます。','しんかんせんは はやいです。'],ok:0,reply:'ねつは はかりましたか？'},
  {npc:'いつから いたいですか？',de:'Seit wann haben Sie Schmerzen?',opts:['おとといの よるからです。','みっつ ください。','とうきょうに すんでいます。'],ok:0,reply:'わかりました。のどを みせてください。'},
  {npc:'おさけは のみますか？',de:'Trinken Sie Alkohol?',opts:['いいえ、のみません。','はい、いきます。','いいえ、さむいです。'],ok:0,reply:'では、くすりを だして おきますね。'},
  {npc:'きょうは ゆっくり やすんで ください。',de:deText("de.10d3e4e0c374"),opts:['はい、そう します。ありがとう。','いってきます！','おかいけいを おねがいします。'],ok:0,reply:'おだいじに！'}
 ]},
 {id:'taxi',icon:'🚕',title:deText("de.ecaa81c4a1f4"),level:'A1',desc:deText("de.6ad39248c935"),steps:[
  {npc:'どちらまで いかれますか？',de:'Wohin soll es gehen?',opts:['とうきょうえきまで おねがいします。','これは いくらですか？','りんごを たべます。'],ok:0,reply:'かしこまりました。しゅっぱつしますね。'},
  {npc:'まどを あけても いいですか？',de:deText("de.be11ba3218c5"),opts:['はい、おねがいします。','いいえ、いぬです。','よみません。'],ok:0,reply:'はい、どうぞ。'},
  {npc:'ここで とめて ください。',de:deText("de.bd2db217dd8e"),opts:['はい、ここに とめますね。','あした あめです。','こーひーを のみます。'],ok:0,reply:'おつかれさまでした。'},
  {npc:'ごせんえんです。',de:deText("de.4974272c6709"),opts:['かーどで はらえますか？','えきは どこですか？','おやすみなさい。'],ok:0,reply:'はい、こちらに たっちして ください。'}
 ]},
 {id:'clothes',icon:'🛍️',title:deText("de.7ee166fc07ae"),level:'A2',desc:deText("de.33399b055d83"),steps:[
  {npc:'いらっしゃいませ！',de:'Willkommen!',opts:['この しゃつの Mさいずは ありますか？','あさごはんは なんじですか？','でんしゃに のります。'],ok:0,reply:'はい、こちらに ありますよ。'},
  {npc:'しちゃくして みますか？',de:deText("de.ab43de799eba"),opts:['はい、おねがいします。','いいえ、あめです。','たかいです。'],ok:0,reply:'しちゃくしつは おくの ひだりです。'},
  {npc:'さいずは いかがでしたか？',de:deText("de.bbacf9921c4f"),opts:['すこし おおきいです。Sは ありますか？','とても おいしかったです。','しごとが あります。'],ok:0,reply:'すぐ おもちしますね！'},
  {npc:'ほかの いろは いかがですか？',de:deText("de.fe816b0e2bae"),opts:['くろが いいです。これを ください。','いえに かえります。','ねむいです。'],ok:0,reply:'ありがとうございます！れじへ どうぞ。'}
 ]},
 {id:'meetup',icon:'🤝',title:deText("de.a8f68d6ecce1"),level:'A1',desc:deText("de.178fca8d722c"),steps:[
  {npc:'おひさしぶり！げんき？',de:deText("de.f68b5d20ab21"),opts:['うん、げんきだよ！','ここは えきです。','かばんが おもいです。'],ok:0,reply:'よかった！'},
  {npc:'きょう なにを する？',de:deText("de.3dd1c73b7702"),opts:['かふぇで おちゃを のもうよ。','きのう ねました。','らいねん いきます。'],ok:0,reply:'いいね！いこう！'},
  {npc:'おなか すいたね。',de:deText("de.2eaf9c734c5c"),opts:['らーめんを たべに いかない？','でんわを かけます。','まどを しめます。'],ok:0,reply:'さんせい！'},
  {npc:'そろそろ かえろうか。',de:'Sollen wir langsam nach Hause gehen?',opts:['そうだね、またね！','いらっしゃいませ。','すみません、わかりません。'],ok:0,reply:'うん、きをつけて かえってね！'}
 ]}
];
let scnState=null;
function renderScenarios(){
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{scnState=null;tab=b.dataset.hubBack;render()});
 if(!scnState){
  view.innerHTML=`${subBackBtn('practice')}${subModeBar([['scenarios',tr("ui.373f74cc0b53")],['simulators',tr("ui.3ce442cf6088")]],'scenarios')}<section class="card"><h2>${tr("ui.c0c959f066d0")}</h2><p class="muted">${tr("ui.91681385a8d9")}</p><div class="hub-list" style="margin-top:10px">${MINI_SCENARIOS.map((s,i)=>{const done=!!(state.scenarioDone||{})[s.id],se=scenarioEn(s);return `<button type="button" class="hub-item" data-scn-idx="${i}"><span class="hub-ico">${s.icon}</span><span class="hub-body"><b>${esc(se?se.title:s.title)} ${done?'✅':''}</b><small>${esc(levelWithJlpt(s.level))} · ${esc(se?se.desc:s.desc)} (${s.steps.length} ${tr("ui.c96812940a81")})</small></span><span class="hub-arrow">›</span></button>`}).join('')}</div></section>`;
  bindSubModeBar(()=>{scnState=null});
  bindBack();
  view.querySelectorAll('[data-scn-idx]').forEach(b=>b.onclick=()=>{scnState={idx:Number(b.dataset.scnIdx),step:0,log:[],selected:null,order:null};renderScenarios()});
  return;
 }
 const sc=MINI_SCENARIOS[scnState.idx],se=scenarioEn(sc);
 if(scnState.step>=sc.steps.length){
  if(!(state.scenarioDone||{})[sc.id]){scnState.firstClear=true;state.scenarioDone=state.scenarioDone||{};state.scenarioDone[sc.id]=true;state.xp+=20;recordActivity('answers',sc.steps.length,20)}streak();save();
  view.innerHTML=`${subBackBtn('practice')}<section class="card hero" style="text-align:center"><span class="pill">${sc.icon} ${esc(se?se.title:sc.title)} · ${esc(levelWithJlpt(sc.level))}</span><h2>${tr("ui.9c13a2a1fbf6")}</h2><p>${scnState.firstClear?tr("ui.609ab3fa0726"):tr("ui.2b18da7fadc8")}</p><div class="scn-log">${scnState.log.map(m=>`<div class="scn-bubble${m.u?' user':''}" lang="ja">${esc(m.t)}</div>`).join('')}</div><button id="scnBack" type="button" class="btn wide" style="margin-top:10px">${tr("ui.2a21d162d780")}</button></section>`;
  bindBack();$('#scnBack').onclick=()=>{scnState=null;renderScenarios()};return;
 }
 const st=sc.steps[scnState.step],stDe=se&&se.steps&&se.steps[scnState.step]?se.steps[scnState.step]:st.de;
 if(!scnState.order)scnState.order=rand(st.opts.map((_,i)=>i));
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><div class="row"><span class="pill">${sc.icon} ${esc(se?se.title:sc.title)} · ${esc(levelWithJlpt(sc.level))}</span><span class="muted">${scnState.step+1}/${sc.steps.length}</span></div>${progress(scnState.step,sc.steps.length)}${scnState.log.length?`<div class="scn-log">${scnState.log.map(m=>`<div class="scn-bubble${m.u?' user':''}" lang="ja">${esc(m.t)}</div>`).join('')}</div>`:''}<div class="scn-bubble" style="margin:10px 0"><b lang="ja" style="font-size:19px">${esc(st.npc)}</b><br><small class="muted">${esc(stDe)}</small></div><div class="row" style="gap:8px;margin:8px 0"><button id="scnSpeak" type="button" class="btn secondary" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="scnSlow" type="button" class="btn secondary" style="flex:1">${tr("ui.b9b15b58c5ea")}</button></div><div class="answers">${scnState.order.map(origIdx=>{const opt=st.opts[origIdx];const cls=scnState.selected!==null?(origIdx===st.ok?'correct':origIdx===scnState.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-scn-opt="${origIdx}" lang="ja"${scnState.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${scnState.selected!==null?`<div class="feedback" role="status">${scnState.selected===st.ok?tr("ui.6a831fda11f9"):tr("ui.ac9f2c38ff6a")+'<span lang="ja">'+esc(st.opts[st.ok])+'</span>'}<br><small lang="ja">→ ${esc(st.reply)}</small></div><button id="scnNext" type="button" class="btn wide">${tr("ui.db6316e9f815")}</button>`:''}<button id="scnAbort" type="button" class="btn secondary wide" style="margin-top:10px">${tr("ui.2a9f61f9fbfb")}</button></section>`;
 bindBack();
 $('#scnSpeak').onclick=()=>speakJapanese(st.npc);
 $('#scnSlow').onclick=()=>speakJapanese(st.npc,0.7);
 $('#scnAbort').onclick=()=>{scnState=null;renderScenarios()};
 view.querySelectorAll('[data-scn-opt]').forEach(b=>b.onclick=()=>{if(scnState.selected!==null)return;scnState.selected=Number(b.dataset.scnOpt);const ok=scnState.selected===st.ok;playFeedback(ok);renderScenarios();scheduleAutoNext(ok,'#scnNext')});
 if($('#scnNext'))$('#scnNext').onclick=()=>{scnState.log.push({u:false,t:st.npc},{u:true,t:st.opts[st.ok]},{u:false,t:st.reply});scnState.step++;scnState.selected=null;scnState.order=null;renderScenarios()};
}

// === Stufe 28.1: Konbini-, Restaurant- & Ticketautomat-Simulator ===
const REAL_SIMULATORS=[
 {id:'konbini_a1',level:'A1',ico:'🏪',titleDe:'Konbini-Kasse',titleEn:enText("en.af889a522c66"),descDe:deText("de.bb94fb9162c9"),descEn:enText("en.ef3b52b35d2d"),steps:[
  {headDe:'SCHRITT 1 · KASSE',headEn:enText("en.cdaf371c856b"),jp:'ふくろは いりますか。',rom:'fukuro wa irimasu ka.',goalDe:deText("de.8d0d25993588"),goalEn:enText("en.dfe6e29dcaea"),opts:['だいじょうぶです。','おねがいします。','ありがとう。'],ok:0,expDe:deText("de.72ff27519031"),expEn:enText("en.43057b103afe")},
  {headDe:'SCHRITT 2 · BENTO',headEn:enText("en.53b48e44250c"),jp:'おべんとうは あたためますか。',rom:'obentō wa atatamemasu ka.',goalDe:deText("de.5ebac87754bb"),goalEn:enText("en.308baca39bbe"),opts:['はい、おねがいします。','いいえ、けっこうです。','いくらですか。'],ok:0,expDe:deText("de.d42a8c868229"),expEn:enText("en.60dfc3d78aa2")},
  {headDe:'SCHRITT 3 · BESTECK',headEn:enText("en.90e5a2c6852f"),jp:'おはしは おつけしますか。',rom:'ohashi wa otsuke shimasu ka.',goalDe:deText("de.aeda8fe8569b"),goalEn:enText("en.1001c90670b9"),opts:['はい、ひとくみ おねがいします。','すぷーんは いりません。','また きます。'],ok:0,expDe:deText("de.3a9c5e8544cf"),expEn:enText("en.cc72e14414fd")},
  {headDe:'SCHRITT 4 · PUNKTKARTE',headEn:enText("en.226b38e4f76e"),jp:'ぽいんとかーどは おもちですか。',rom:'pointo kādo wa omochi desu ka.',goalDe:deText("de.3e7c9e438e2d"),goalEn:enText("en.e00584dac7f0"),opts:['もって いません。','はい、ここに あります。','おねがいします。'],ok:0,expDe:deText("de.d10a470615b0"),expEn:enText("en.908c70f5e492")},
  {headDe:'SCHRITT 5 · BEZAHLEN',headEn:enText("en.a5d14cffeeb8"),jp:'おかいけいは 580えんです。',rom:'okaikei wa gohyakuhachijū-en desu.',goalDe:deText("de.70c9b21ddfd6"),goalEn:enText("en.bfb618baaa85"),opts:['すいかで おねがいします。','げんきんで おねがいします。','ふくろを ください。'],ok:0,expDe:'Die Zahlungsart + „で おねがいします“ versteht jede Kasse sofort.',expEn:enText("en.fcc58c01696f")}
 ]},
 {id:'ticket_a2',level:'A2',ico:'🎫',titleDe:'Fahrkartenautomat',titleEn:enText("en.ab7ef73a84ac"),descDe:'Einzelfahrkarte, Erwachsene, Zielstation & Bargeld',descEn:enText("en.7e093567f6d4"),steps:[
  {headDe:deText("de.0bf789e20c57"),headEn:enText("en.309b765ca553"),jp:'ごようけんを おえらびください。',rom:'goyōken o oerabi kudasai.',goalDe:deText("de.3dd14c6324af"),goalEn:enText("en.18aa1dd8b4b4"),opts:['きっぷを かう','あいしい かーどを ちゃーじする','りょうしゅうしょを だす'],ok:0,expDe:'„きっぷを かう“ = Einzelfahrkarte kaufen.',expEn:enText("en.798007c87d4c")},
  {headDe:'AUTOMAT · PERSONEN',headEn:enText("en.6bc7f7ca710b"),jp:'にんずうを おしてください。',rom:'ninzū o oshite kudasai.',goalDe:deText("de.7fc75aa25559"),goalEn:enText("en.ee1a5778a07d"),opts:['おとな ひとり','こども ひとり','おとな ふたり'],ok:0,expDe:'„おとな ひとり“ = 1 Erwachsener.',expEn:enText("en.ab56e16c7766")},
  {headDe:'AUTOMAT · TARIF',headEn:enText("en.9ed8e01b6dad"),jp:'しぶやまで 170えんです。',rom:'shibuya made hyakunanajū-en desu.',goalDe:deText("de.cfcc5366028a"),goalEn:enText("en.3f8862dfcc82"),opts:['170えん','210えん','140えん'],ok:0,expDe:deText("de.99c25078b1f8"),expEn:enText("en.97f792b6f096")},
  {headDe:'AUTOMAT · ZAHLUNG',headEn:enText("en.6fe17d136503"),jp:'おかねを いれて ください。',rom:'okane o irete kudasai.',goalDe:deText("de.ae79270780b2"),goalEn:enText("en.c4925a69b71c"),opts:['おかねを いれる','とりけしを おす','かいさつへ いく'],ok:0,expDe:deText("de.5d059bd062d7"),expEn:enText("en.10a5ae765fd8")}
 ]},
 {id:'ramen_b1',level:'B1',ico:'🍜',titleDe:'Ramen-Automat & Bestellung',titleEn:enText("en.4ff0ada27f4b"),descDe:deText("de.64789de29df5"),descEn:enText("en.12c27b705b2d"),steps:[
  {headDe:'RAMEN · AUTOMAT',headEn:enText("en.4c671ded8fc4"),jp:'しょうゆらーめんの けんを えらんで ください。',kanji:'{醤油|しょうゆ}らーめんの {券|けん}を {選|えら}んで ください。',rom:'shōyu rāmen no ken o erande kudasai.',goalDe:deText("de.a05bfb7b298b"),goalEn:enText("en.d2916e825455"),opts:['しょうゆらーめん','みそらーめん','しおらーめん'],ok:0,expDe:deText("de.ee84e392ef4b"),expEn:enText("en.49cdfa7366a2")},
  {headDe:deText("de.9b4b3d35d92d"),headEn:enText("en.8a944f364643"),jp:'めんの かたさは どう なさいますか。',kanji:'{麺|めん}の {硬|かた}さは どう なさいますか。',rom:'men no katasa wa dō nasaimasu ka.',goalDe:deText("de.d503f4d04bc3"),goalEn:enText("en.1d87dc1160e7"),opts:['かためで おねがいします。','やわらかめで おねがいします。','ふつうで おねがいします。'],ok:0,expDe:'かため = fester, ふつう = normal, やわらかめ = weicher.',expEn:enText("en.4111b438df6f")},
  {headDe:'RAMEN · TOPPING',headEn:enText("en.2c9d01ebb36f"),jp:'とっぴんぐは いりますか。',kanji:'とっぴんぐは {要|い}りますか。',rom:'toppingu wa irimasu ka.',goalDe:deText("de.df8c37c09c39"),goalEn:enText("en.008f7d6edae5"),opts:['あじたまを つけて ください。','のりは いりません。','おみずだけ ください。'],ok:0,expDe:deText("de.94bbb7bc9223"),expEn:enText("en.c4b5a2a603aa")},
  {headDe:'RAMEN · ABSCHIED',headEn:enText("en.46ae1c6407e9"),jp:'おまちどうさまでした。どうぞ。',kanji:'お{待|ま}ちどおさまでした。どうぞ。',rom:'omachidōsama deshita. dōzo.',goalDe:deText("de.ae621ec4a52e"),goalEn:enText("en.22322f83e494"),opts:['ごちそうさまでした。','いただきます。','おねがいします。'],ok:0,expDe:deText("de.a3fac0ded27d"),expEn:enText("en.11e764db7666")}
 ]},
 {id:'hotel_b2',level:'B2',ico:'🏨',titleDe:'Hotel Check-in & Schalter',titleEn:enText("en.d7603b31b93f"),descDe:deText("de.8fffe2ca7f94"),descEn:enText("en.71470e9980ab"),steps:[
  {headDe:deText("de.1e1e912b5e47"),headEn:enText("en.09197f623cd2"),jp:'ご予約のお名前をうかがえますか。',kanji:'ご{予約|よやく}のお{名前|なまえ}をうかがえますか。',rom:'goyoyaku no onamae o ukagaemasu ka.',goalDe:deText("de.c3aa4a63422d"),goalEn:enText("en.216173b32f64"),opts:['よやくしている たなかです。ちぇっくいんを おねがいします。','いま から かえります。','へやの かぎを なくしました。'],ok:0,expDe:deText("de.fabf10fd2952"),expEn:enText("en.d9f1a995c406")},
  {headDe:deText("de.6162647b9953"),headEn:enText("en.2f276a25f615"),jp:'チェックイン前ですが、いかがいたしますか。',kanji:'チェックイン{前|まえ}ですが、いかがいたしますか。',rom:'chekku-in mae desu ga, ikaga itashimasu ka.',goalDe:deText("de.04e1c44b28c5"),goalEn:enText("en.bdcdf6150a25"),opts:['にもつを あずかって いただけますか。','あした また きます。','ちゃーじして ください。'],ok:0,expDe:deText("de.a3ced366567e"),expEn:enText("en.c02f87537563")},
  {headDe:deText("de.1afd0aa68d82"),headEn:enText("en.59b51f2482b4"),jp:'朝食は7時から10時まででございます。',kanji:'{朝食|ちょうしょく}は7{時|じ}から10{時|じ}まででございます。',rom:'chōshoku wa shichiji kara jūji made de gozaimasu.',goalDe:deText("de.e3d06c903aee"),goalEn:enText("en.0fbcfedd5a66"),opts:['なんがいで たべられますか。','いくらですか。','いつ つきますか。'],ok:0,expDe:deText("de.4d4a0ebd1197"),expEn:enText("en.660c16db1b9e")},
  {headDe:'CHECK-OUT · QUITTUNG',headEn:enText("en.1b4ba7fd68db"),jp:'ご宿泊ありがとうございました。',kanji:'ご{宿泊|しゅくはく}ありがとうございました。',rom:'goshukuhaku arigatō gozaimashita.',goalDe:deText("de.d841c2530faf"),goalEn:enText("en.222a4873d758"),opts:['りょうしゅうしょを いただけますか。','ふくろは いりません。','また よやくします。'],ok:0,expDe:deText("de.1bcd247579a4"),expEn:enText("en.bf265f72823a")}
 ]}
];
let simState=null;
function _simRubyHtml(text){
 return esc(text).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
}
function renderSimulators(){
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{simState=null;tab=b.dataset.hubBack;render()});
 const list=REAL_SIMULATORS.filter(s=>isLevelEnabled(s.level));
 if(!simState){
  view.innerHTML=`${subBackBtn('practice')}${subModeBar([['scenarios',tr("ui.373f74cc0b53")],['simulators',tr("ui.3ce442cf6088")]],'simulators')}<section class="card hero"><span class="pill">🏪 ${esc(activeLevelsLabel())}</span><h2 style="margin-top:10px">${tr("ui.8d343d435b6d")}</h2><p class="muted">${tr("ui.159fa4cae399")}</p></section>${list.length?`<div class="hub-list">${list.map(s=>{const done=!!(state.simDone||{})[s.id];return `<button type="button" class="hub-item" data-sim-start="${s.id}"><span class="hub-ico">${s.ico}</span><span class="hub-body"><b>${esc(isEn()?s.titleEn:s.titleDe)} ${done?'✅':''}</b><small>${esc(levelWithJlpt(s.level))} · ${esc(isEn()?s.descEn:s.descDe)} (${s.steps.length} ${tr("ui.c96812940a81")})</small></span><span class="hub-arrow">›</span></button>`}).join('')}</div>`:`<section class="card"><p class="muted">${tr("ui.8d8146739053")}</p></section>`}`;
  bindSubModeBar(()=>{simState=null});
  bindBack();
  view.querySelectorAll('[data-sim-start]').forEach(b=>b.onclick=()=>{simState={id:b.dataset.simStart,step:0,score:0,selected:null,order:null};renderSimulators()});
  return;
 }
 const sim=REAL_SIMULATORS.find(x=>x.id===simState.id)||REAL_SIMULATORS[0];
 if(simState.step>=sim.steps.length){
  if(!(state.simDone||{})[sim.id]){simState.firstClear=true;state.simDone=state.simDone||{};state.simDone[sim.id]=true;state.xp+=15;recordActivity('dialogues',1,15)}streak();save();
  view.innerHTML=`${subBackBtn('practice')}<section class="card hero" style="text-align:center"><span class="pill">${sim.ico} ${esc(isEn()?sim.titleEn:sim.titleDe)} · ${esc(levelWithJlpt(sim.level))}</span><h2>${tr("ui.6aadd7be9b2e")}</h2><p><b>${simState.score}/${sim.steps.length}</b> ${simState.firstClear?tr("ui.afd537a0f354"):tr("ui.98a56f9235e8")}</p><button id="simRestart" type="button" class="btn wide">${tr("ui.46c423cf2627")}</button><button id="simListBack" type="button" class="btn secondary wide" style="margin-top:8px">${tr("ui.11030672d5b6")}</button></section>`;
  bindBack();
  $('#simRestart').onclick=()=>{simState={id:sim.id,step:0,score:0,selected:null,order:null};renderSimulators()};
  $('#simListBack').onclick=()=>{simState=null;renderSimulators()};
  return;
 }
 const st=sim.steps[simState.step];
 if(!simState.order)simState.order=rand(st.opts.map((_,i)=>i));
 const showKanji=(sim.level==='B2'&&st.kanji)||(sim.level==='B1'&&state.kanjiHelp&&st.kanji);
 const jpHtml=showKanji?_simRubyHtml(st.kanji):esc(st.jp);
 const sayText=st.jp;
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><div class="row"><span class="pill">${sim.ico} ${esc(isEn()?sim.titleEn:sim.titleDe)} · ${esc(levelWithJlpt(sim.level))}</span><span class="muted">${simState.step+1}/${sim.steps.length}</span></div>${progress(simState.step,sim.steps.length)}<div class="sim-screen"><div class="sim-screen-head">${esc(isEn()?st.headEn:st.headDe)}</div><div class="sim-screen-jp" lang="ja">${jpHtml}</div>${state.romaji?`<div class="muted" style="font-size:12.5px">${esc(st.rom)}</div>`:''}<p style="font-size:13.5px;margin:8px 0 0"><b>🎯 ${esc(isEn()?st.goalEn:st.goalDe)}</b></p></div><div class="row" style="gap:8px;margin:8px 0"><button id="simSpeak" type="button" class="btn secondary" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="simSlow" type="button" class="btn secondary" style="flex:1">${tr("ui.b9b15b58c5ea")}</button></div><div class="answers">${simState.order.map(origIdx=>{const opt=st.opts[origIdx];const cls=simState.selected!==null?(origIdx===st.ok?'correct':origIdx===simState.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-sim-opt="${origIdx}" lang="ja"${simState.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${simState.selected!==null?`<div class="feedback" role="status"><b>${simState.selected===st.ok?tr("ui.f625096ca0e2"):tr("ui.ab017462310f")+'<span lang="ja">'+esc(st.opts[st.ok])+'</span>'}</b><br><small>${esc(isEn()?st.expEn:st.expDe)}</small><div style="margin-top:6px"><button id="simSayReply" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${tr("ui.c466179a8c10")}</button></div></div><button id="simNext" type="button" class="btn wide">${simState.step===sim.steps.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="simAbort" type="button" class="btn secondary wide" style="margin-top:10px">${tr("ui.98023146b18d")}</button></section>`;
 bindBack();
 $('#simSpeak').onclick=()=>speakJapanese(sayText);
 $('#simSlow').onclick=()=>speakJapanese(sayText,0.7);
 $('#simAbort').onclick=()=>{simState=null;renderSimulators()};
 if($('#simSayReply'))$('#simSayReply').onclick=()=>speakJapanese(st.opts[st.ok]);
 view.querySelectorAll('[data-sim-opt]').forEach(b=>b.onclick=()=>{if(simState.selected!==null)return;simState.selected=Number(b.dataset.simOpt);const ok=simState.selected===st.ok;if(ok)simState.score++;playFeedback(ok);renderSimulators();scheduleAutoNext(ok,'#simNext')});
 if($('#simNext'))$('#simNext').onclick=()=>{simState.step++;simState.selected=null;simState.order=null;renderSimulators()};
}

// === Stufe 28.2: Kana-Flick-Tastatur-Trainer (12-Tasten-Handy-Layout) ===
const FLICK_KEYS=[
 {id:'a',chars:['あ','い','う','え','お'],sub:'いうえお'},
 {id:'ka',chars:['か','き','く','け','こ'],sub:'きくけこ'},
 {id:'sa',chars:['さ','し','す','せ','そ'],sub:'しすせそ'},
 {id:'ta',chars:['た','ち','つ','て','と'],sub:'ちつてと'},
 {id:'na',chars:['な','に','ぬ','ね','の'],sub:'にぬねの'},
 {id:'ha',chars:['は','ひ','ふ','へ','ほ'],sub:'ひふへほ'},
 {id:'ma',chars:['ま','み','む','め','も'],sub:'みむめも'},
 {id:'ya',chars:['や','「','ゆ','」','よ'],sub:'ゆ よ'},
 {id:'ra',chars:['ら','り','る','れ','ろ'],sub:'りるれろ'},
 {id:'fn_dk',fn:'dakuten',label:'゛゜小',sub:'がぱっ'},
 {id:'wa',chars:['わ','を','ん','ー','・'],sub:'をんー'},
 {id:'fn_bs',fn:'back',label:'⌫',sub:'del'}
];
const _FLICK_CYCLE={
 'か':'が','が':'か','き':'ぎ','ぎ':'き','く':'ぐ','ぐ':'く','け':'げ','げ':'け','こ':'ご','ご':'こ',
 'さ':'ざ','ざ':'さ','し':'じ','じ':'し','す':'ず','ず':'す','せ':'ぜ','ぜ':'せ','そ':'ぞ','ぞ':'そ',
 'た':'だ','だ':'た','ち':'ぢ','ぢ':'ち','つ':'っ','っ':'づ','づ':'つ','て':'で','で':'て','と':'ど','ど':'と',
 'は':'ば','ば':'ぱ','ぱ':'は','ひ':'び','び':'ぴ','ぴ':'ひ','ふ':'ぶ','ぶ':'ぷ','ぷ':'ふ','へ':'べ','べ':'ぺ','ぺ':'へ','ほ':'ぼ','ぼ':'ぽ','ぽ':'ほ',
 'や':'ゃ','ゃ':'や','ゆ':'ゅ','ゅ':'ゆ','よ':'ょ','ょ':'よ',
 'あ':'ぁ','ぁ':'あ','い':'ぃ','ぃ':'い','う':'ぅ','ぅ':'う','え':'ぇ','ぇ':'え','お':'ぉ','ぉ':'お'
};
const _FLICK_DIR_ARROW=['●','←','↑','→','↓'];
let flickState=null;
function _pickFlickWord(){
 const pool=kanaWordPool('',false).filter(w=>/^[ぁ-んー]{2,5}$/.test(w.jp));
 const fallback=[{jp:'ねこ',de:'Katze',rom:'neko'},{jp:'いぬ',de:'Hund',rom:'inu'},{jp:'みず',de:deText("de.f9d96ea6c488"),rom:'mizu'},{jp:'りんご',de:'Apfel',rom:'ringo'},{jp:'さくら',de:deText("de.4032f6485747"),rom:'sakura'}];
 const src=pool.length?pool:fallback;
 return src[Math.floor(Math.random()*src.length)];
}
function _flickHintFor(ch){
 if(!ch)return'';
 for(const k of FLICK_KEYS){
  if(!k.chars)continue;
  const idx=k.chars.indexOf(ch);
  if(idx>=0)return`${k.chars[0]} → ${_FLICK_DIR_ARROW[idx]} (${ch})`;
 }
 for(const [base,cyc] of Object.entries(_FLICK_CYCLE)){
  if(cyc===ch){
   const k=FLICK_KEYS.find(x=>x.chars&&x.chars.includes(base));
   if(k)return`${k.chars[0]} → ${_FLICK_DIR_ARROW[k.chars.indexOf(base)]} (${base}) + ゛゜小`;
  }
 }
 return ch;
}
function _ensureFlickState(){
 if(!flickState)flickState={mode:'word',input:'',target:_pickFlickWord(),activeKey:'a',streak:0,showHint:false,solvedMsg:''};
 return flickState;
}
function renderFlickTrainer(){
 const fs=_ensureFlickState();
 const activeK=FLICK_KEYS.find(k=>k.id===fs.activeKey&&k.chars)||FLICK_KEYS[0];
 const targetJp=fs.mode==='word'&&fs.target?fs.target.jp:'';
 const nextCh=targetJp&&fs.input.length<targetJp.length?targetJp[fs.input.length]:'';
 const hintStr=fs.showHint&&nextCh?_flickHintFor(nextCh):'';
 const compass=(activeK&&activeK.chars)?activeK.chars:['','','','',''];
 view.innerHTML=`${subBackBtn('practice')}<section class="card"><div class="row"><span class="pill">⌨️ ${tr("ui.9c067de5f4d0")}</span><span class="pill">🔥 ${fs.streak} · 🏆 ${state.flickBest||0}</span></div><h2 style="margin-top:10px">${tr("ui.b736fd4a9744")}</h2><div style="display:flex;gap:8px;margin:8px 0"><button type="button" class="btn ${fs.mode==='word'?'':'secondary'}" style="flex:1;min-height:36px" data-flick-mode="word">${tr("ui.5b42754e6e09")}</button><button type="button" class="btn ${fs.mode==='free'?'':'secondary'}" style="flex:1;min-height:36px" data-flick-mode="free">${tr("ui.5e4f902644bb")}</button></div>${fs.mode==='word'&&fs.target?`<div class="feedback" style="text-align:center;margin:8px 0"><b style="font-size:18px">${esc(fs.target.de)}</b><br><small class="muted">${targetJp.length} ${tr("ui.d046e72d301f")}${state.romaji&&fs.target.rom?' · '+esc(fs.target.rom):''}</small>${hintStr?`<div style="margin-top:6px;font-weight:700;color:var(--accent)">💡 ${esc(hintStr)}</div>`:''}<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px"><button id="flickSpeak" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${tr("ui.ddf514d231f1")}</button><button id="flickHintBtn" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${tr("ui.3da59540a5e9")}</button><button id="flickSkip" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${tr("ui.337b900fc187")}</button></div></div>`:''}${fs.solvedMsg?`<div class="feedback" style="text-align:center;border:1px solid var(--accent)">${esc(fs.solvedMsg)}</div>`:''}<div id="flickInput" class="flick-display" lang="ja">${fs.input?esc(fs.input):`<span class="muted" style="font-size:14px">${tr("ui.a70381a82dc6")}</span>`}</div><div id="flickCompass" class="flick-compass" aria-hidden="true"><span></span><span>${esc(compass[2])}</span><span></span><span>${esc(compass[1])}</span><span class="fc-mid">${esc(compass[0])}</span><span>${esc(compass[3])}</span><span></span><span>${esc(compass[4])}</span><span></span></div><div id="flickRowBar" class="flick-row-bar">${compass.map(ch=>`<button type="button" data-flick-pick="${esc(ch)}" lang="ja">${esc(ch)}</button>`).join('')}</div><div id="flickPad" class="flick-grid">${FLICK_KEYS.map(k=>{if(k.fn==='dakuten')return`<button type="button" id="flickDakuten" class="flick-key fk-fn" data-flick-fn="dakuten"><span>${k.label}</span><small>${k.sub}</small></button>`;if(k.fn==='back')return`<button type="button" id="flickBack" class="flick-key fk-fn" data-flick-fn="back"><span>${k.label}</span><small>${k.sub}</small></button>`;return`<button type="button" class="flick-key${fs.activeKey===k.id?' fk-active':''}" data-flick-key="${k.id}" lang="ja"><span>${k.chars[0]}</span><small>${k.sub}</small></button>`}).join('')}</div></section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{flickState=null;tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-flick-mode]').forEach(b=>b.onclick=()=>{fs.mode=b.dataset.flickMode;fs.input='';fs.showHint=false;fs.solvedMsg='';if(fs.mode==='word'&&!fs.target)fs.target=_pickFlickWord();renderFlickTrainer()});
 if($('#flickSpeak'))$('#flickSpeak').onclick=()=>speakJapanese(targetJp);
 if($('#flickHintBtn'))$('#flickHintBtn').onclick=()=>{fs.showHint=!fs.showHint;renderFlickTrainer()};
 if($('#flickSkip'))$('#flickSkip').onclick=()=>{fs.target=_pickFlickWord();fs.input='';fs.showHint=false;fs.solvedMsg='';renderFlickTrainer()};
 const pushChar=(ch,keyId)=>{
  if(keyId)fs.activeKey=keyId;
  fs.input+=ch;fs.solvedMsg='';
  if(fs.mode==='word'&&fs.target&&fs.input===fs.target.jp){
   playFeedback(true);state.xp+=5;fs.streak++;if(fs.streak>(state.flickBest||0))state.flickBest=fs.streak;
   recordActivity('answers',1,5);streak();save();
   fs.solvedMsg=tr("ui.0eaa0d1fdabb", [fs.target.jp, fs.target.de], [fs.target.jp, fs.target.de]);
   fs.target=_pickFlickWord();fs.input='';fs.showHint=false;
  }
  renderFlickTrainer();
 };
 view.querySelectorAll('[data-flick-pick]').forEach(b=>b.onclick=()=>pushChar(b.dataset.flickPick,fs.activeKey));
 if($('#flickDakuten'))$('#flickDakuten').onclick=()=>{
  if(!fs.input)return;
  const arr=[...fs.input],last=arr[arr.length-1],nxt=_FLICK_CYCLE[last];
  if(nxt){arr[arr.length-1]=nxt;fs.input=arr.join('');if(fs.mode==='word'&&fs.target&&fs.input===fs.target.jp){playFeedback(true);state.xp+=5;fs.streak++;if(fs.streak>(state.flickBest||0))state.flickBest=fs.streak;recordActivity('answers',1,5);streak();save();fs.solvedMsg=tr("ui.0eaa0d1fdabb", [fs.target.jp, fs.target.de], [fs.target.jp, fs.target.de]);fs.target=_pickFlickWord();fs.input='';fs.showHint=false;}renderFlickTrainer()}
 };
 if($('#flickBack'))$('#flickBack').onclick=()=>{if(!fs.input)return;const arr=[...fs.input];arr.pop();fs.input=arr.join('');renderFlickTrainer()};
 view.querySelectorAll('[data-flick-key]').forEach(btn=>{
  let sx=0,sy=0,down=false;
  btn.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;down=true;btn.setPointerCapture&&btn.setPointerCapture(e.pointerId)});
  btn.addEventListener('pointerup',e=>{
   if(!down)return;down=false;
   const dx=e.clientX-sx,dy=e.clientY-sy,k=FLICK_KEYS.find(x=>x.id===btn.dataset.flickKey);
   if(!k||!k.chars)return;
   let dir=0;
   if(Math.max(Math.abs(dx),Math.abs(dy))>=18){
    if(Math.abs(dx)>Math.abs(dy))dir=dx<0?1:3;
    else dir=dy<0?2:4;
   }
   pushChar(k.chars[dir]||k.chars[0],k.id);
  });
  btn.addEventListener('pointercancel',()=>{down=false});
 });
}

let deckShareCode='',deckShareName='';

// === Stufe 29.1: Register-Umschalter (Locker ↔ Standard ↔ Höflich) ===
const REGISTER_SETS=[
 {id:'r1',level:'A1',de:'Danke',en:enText("en.6b50e31a7e13"),casual:'ありがとう',polite:'ありがとうございます',keigo:'まことにありがとうございます',noteDe:deText("de.b93c0f621c77"),noteEn:enText("en.6a1d6459b355")},
 {id:'r2',level:'A1',de:'Entschuldigung',en:enText("en.936e07a54533"),casual:'ごめん',polite:'すみません',keigo:'もうしわけございません',noteDe:deText("de.ab3a06db42f2"),noteEn:enText("en.86e0d1e71151")},
 {id:'r3',level:'A1',de:deText("de.14712d4ac0cf"),en:enText("en.3b25e691e35e"),casual:'ちょっとまって',polite:'ちょっとまってください',keigo:'しょうしょうおまちください',noteDe:deText("de.d814febd28b9"),noteEn:enText("en.683e3416e5a7")},
 {id:'r4',level:'A2',de:deText("de.79194dbbe29a"),en:enText("en.842a9bdd000f"),casual:'わかった',polite:'わかりました',keigo:'かしこまりました',noteDe:deText("de.71c0c6ad409f"),noteEn:enText("en.133b2102f8eb")},
 {id:'r5',level:'A2',de:deText("de.1a6b1197f8cf"),en:enText("en.6b11d394e068"),casual:'いくよ',polite:'いきます',keigo:'まいります',noteDe:deText("de.1767eee828a7"),noteEn:enText("en.91418042bd8e")},
 {id:'r6',level:'A2',de:deText("de.f7f9ff30acb8"),en:enText("en.f0b22237929d"),casual:'たべる',polite:'たべます',keigo:'いただきます',noteDe:'Bescheidene Form: „いただきます“.',noteEn:enText("en.0ed9a0f00f9d")},
 {id:'r7',level:'B1',de:deText("de.d363f97a6f01"),en:enText("en.07afb512980c"),casual:'しらない',polite:'しりません',keigo:'ぞんじません',noteDe:deText("de.d4e520497b15"),noteEn:enText("en.036a8d8a4016")},
 {id:'r8',level:'B1',de:deText("de.8f833a2e9374"),en:enText("en.a0190e8c6b8a"),casual:'きて',polite:'きてください',keigo:'おこしください',noteDe:deText("de.1fc279044351"),noteEn:enText("en.09dd89905dff")},
 {id:'r9',level:'B1',de:deText("de.4cc47e97850f"),en:enText("en.e935452f143b"),casual:'みた',polite:'みました',keigo:'はいけんしました',noteDe:deText("de.b440e7ff75c1"),noteEn:enText("en.3a9669c28daa")},
 {id:'r10',level:'B2',de:deText("de.317f5eecee46"),en:enText("en.28140f8b6415"),casual:'これみて',polite:'これをみてください',keigo:'こちらをごらんください',noteDe:'Respektvoll (Sonkeigo): „ごらんください“ + „こちら“.',noteEn:enText("en.ce6ab85fa292")},
 {id:'r11',level:'B2',de:deText("de.cb526ffce329"),en:enText("en.3a799cc03758"),casual:'かくにんして',polite:'かくにんしてください',keigo:'ごかくにんいただけますでしょうか',noteDe:deText("de.e07e06682744"),noteEn:enText("en.33888f53cb21")},
 {id:'r12',level:'B2',de:deText("de.29faa8113fd3"),en:enText("en.54f8a12d9614"),casual:'あしたいうね',polite:'あしたつたえます',keigo:'あしたもうしあげます',noteDe:deText("de.ebb6fe2bbbba"),noteEn:enText("en.15f42ab0dc76")}
];
let registerState=null;
function renderRegister(){
 const list=REGISTER_SETS.filter(r=>isLevelEnabled(r.level));
 if(!registerState)registerState={mode:'compare',idx:0,qIdx:0,score:0,selected:null,opts:null,dir:'up'};
 const rs=registerState;
 if(!list.length){
  view.innerHTML=`${subBackBtn('practice')}<section class="card"><p class="muted">${tr("ui.fe145c4330a1")}</p></section>`;
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{registerState=null;tab=b.dataset.hubBack;render()});return;
 }
 if(rs.idx>=list.length)rs.idx=0;
 if(rs.qIdx>=list.length)rs.qIdx=0;
 const head=`${subBackBtn('practice')}<section class="card hero"><span class="pill">🎭 ${esc(activeLevelsLabel())}</span><h2 style="margin-top:10px">${tr("ui.9f0ec82ec14f")}</h2><p class="muted">${tr("ui.aac606883e90")}</p><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn ${rs.mode==='compare'?'':'secondary'}" style="flex:1;min-height:36px" data-reg-mode="compare">${tr("ui.90d716fd117e")}</button><button type="button" class="btn ${rs.mode==='quiz'?'':'secondary'}" style="flex:1;min-height:36px" data-reg-mode="quiz">${tr("ui.54f407ff2775")}</button></div></section>`;
 if(rs.mode==='compare'){
  const cur=list[rs.idx];
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(cur.level))}</span><span class="muted">${rs.idx+1}/${list.length}</span></div><h3 style="margin:8px 0 4px">${esc(isEn()?cur.en:cur.de)}</h3><div class="reg-row"><span class="reg-badge">${tr("ui.0c454a0e8060")}</span><div class="row"><b lang="ja">${esc(cur.casual)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.casual)}">🔊</button></div></div><div class="reg-row"><span class="reg-badge">${tr("ui.f2875377feb0")}</span><div class="row"><b lang="ja">${esc(cur.polite)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.polite)}">🔊</button></div></div><div class="reg-row"><span class="reg-badge">${tr("ui.72d95b23046b")}</span><div class="row"><b lang="ja">${esc(cur.keigo)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.keigo)}">🔊</button></div></div><p class="muted" style="font-size:12.5px;margin:10px 0">💡 ${esc(isEn()?cur.noteEn:cur.noteDe)}</p><div class="row" style="gap:8px"><button id="regPrev" type="button" class="btn secondary" style="flex:1">← ${tr("ui.1e0d4a45add4")}</button><button id="regNext" type="button" class="btn" style="flex:1">${tr("ui.db6316e9f815")}</button></div></section>`;
  view.querySelectorAll('[data-reg-say]').forEach(b=>b.onclick=()=>speakJapanese(b.dataset.regSay));
  $('#regPrev').onclick=()=>{rs.idx=(rs.idx-1+list.length)%list.length;renderRegister()};
  $('#regNext').onclick=()=>{rs.idx=(rs.idx+1)%list.length;renderRegister()};
 }else{
  const cur=list[rs.qIdx];
  const promptJp=rs.dir==='up'?cur.casual:cur.keigo;
  const answer=rs.dir==='up'?cur.keigo:cur.casual;
  const askLbl=rs.dir==='up'?tr("ui.77afc87a3968"):tr("ui.86e95045592c");
  if(!rs.opts){
   const dist=rand(list.filter(x=>x.id!==cur.id).map(x=>rs.dir==='up'?x.keigo:x.casual)).slice(0,2);
   rs.opts=rand([answer,...dist]);
  }
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(cur.level))} · 🏆 ${rs.score}</span><span class="muted">${rs.qIdx+1}/${list.length}</span></div><p class="muted" style="margin:8px 0 4px">${askLbl}</p><div class="feedback" style="text-align:center"><b lang="ja" style="font-size:21px">${esc(promptJp)}</b><br><small class="muted">${esc(isEn()?cur.en:cur.de)}</small></div><div class="answers">${rs.opts.map((opt,i)=>{const cls=rs.selected!==null?(opt===answer?'correct':opt===rs.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-reg-opt="${i}" lang="ja"${rs.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${rs.selected!==null?`<div class="feedback" role="status">${rs.selected===answer?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+'<span lang="ja">'+esc(answer)+'</span>'}<br><small>${esc(isEn()?cur.noteEn:cur.noteDe)}</small></div><button id="regQNext" type="button" class="btn wide">${tr("ui.fb979facbffb")}</button>`:''}</section>`;
  view.querySelectorAll('[data-reg-opt]').forEach(b=>b.onclick=()=>{if(rs.selected!==null)return;rs.selected=rs.opts[Number(b.dataset.regOpt)];const ok=rs.selected===answer;if(ok){rs.score++;state.xp+=10;recordActivity('answers',1,10)}else recordActivity('answers',1,0);playFeedback(ok);streak();save();renderRegister();scheduleAutoNext(ok,'#regQNext')});
  if($('#regQNext'))$('#regQNext').onclick=()=>{rs.qIdx=(rs.qIdx+1)%list.length;rs.dir=rs.dir==='up'?'down':'up';rs.selected=null;rs.opts=null;renderRegister()};
 }
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{registerState=null;tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-reg-mode]').forEach(b=>b.onclick=()=>{rs.mode=b.dataset.regMode;rs.selected=null;rs.opts=null;renderRegister()});
}

// === Stufe 29.3: Kanji-Radikal-Baukasten (nur B1/B2) ===
const KANJI_RADICALS=[
 {r:'氵',nameDe:deText("de.f9d96ea6c488"),nameEn:enText("en.de9b1be49dae"),items:[['海','うみ','Meer','sea','氵+毎'],['洗','あらう','waschen','wash','氵+先'],['泳','およぐ','schwimmen','swim','氵+永'],['清','きよい','klar','clear','氵+青']]},
 {r:'言',nameDe:'Sprache',nameEn:enText("en.d00d85949cca"),items:[['話','はなす','sprechen','speak','言+舌'],['語','ご','Sprache','language','言+吾'],['読','よむ','lesen','read','言+売'],['記','しるす','notieren','record','言+己']]},
 {r:'心',nameDe:'Herz',nameEn:enText("en.2a37335eebda"),items:[['思','おもう','denken','think','田+心'],['急','いそぐ','eilen','hurry','刍+心'],['忘','わすれる','vergessen','forget','亡+心'],['息','いき','Atem','breath','自+心']]},
 {r:'木',nameDe:'Baum',nameEn:enText("en.99f5ff6378a0"),items:[['休','やすむ','ausruhen','rest','亻+木'],['林','はやし',deText("de.773969de0167"),'grove','木+木'],['森','もり','Wald','forest','木+木+木'],['校','こう','Schule','school','木+交']]},
 {r:'日',nameDe:deText("de.1a0b11c803cd"),nameEn:enText("en.afa5d14dc8fe"),items:[['明','あかるい','hell','bright','日+月'],['時','とき','Zeit','time','日+寺'],['晴','はれる','sonnig','sunny','日+青'],['曜','よう','Wochentag','weekday','日+翟']]},
 {r:'口',nameDe:'Mund',nameEn:enText("en.8b89346ec194"),items:[['味','あじ','Geschmack','taste','口+未'],['鳴','なく','rufen/zwitschern','chirp','口+鳥'],['吸','すう','einatmen','inhale','口+及'],['呼','よぶ','rufen','call','口+乎']]},
 {r:'女',nameDe:'Frau',nameEn:enText("en.1cb72b910862"),items:[['好','すき',deText("de.2a07539918d4"),'like','女+子'],['妹','いもうと',deText("de.effac8a3a32b"),'younger sister','女+未'],['姉','あね',deText("de.1803be0e68e7"),'older sister','女+市'],['始','はじめる','beginnen','start','女+台']]},
 {r:'金',nameDe:'Metall / Geld',nameEn:enText("en.c4ce6f416e5a"),items:[['銀','ぎん','Silber','silver','金+艮'],['鉄','てつ','Eisen','iron','金+失'],['鐘','かね','Glocke','bell','金+童'],['釣','つる','angeln','fish','金+勺']]}
];
const RADICAL_COMBOS=[
 {parts:'日 ＋ 月',ans:'明',kana:'あかるい',de:'hell',en:enText("en.0570b92fa1d6"),wrong:['林','休','語']},
 {parts:'木 ＋ 木',ans:'林',kana:'はやし',de:deText("de.773969de0167"),en:enText("en.74b5148da8da"),wrong:['森','明','好']},
 {parts:'人 ＋ 木',ans:'休',kana:'やすむ',de:'ausruhen',en:enText("en.27ad1672d8c9"),wrong:['体','林','思']},
 {parts:'女 ＋ 子',ans:'好',kana:'すき',de:deText("de.2a07539918d4"),en:enText("en.c4eb7d7fea3c"),wrong:['妹','明','鳴']},
 {parts:'口 ＋ 鳥',ans:'鳴',kana:'なく',de:'zwitschern',en:enText("en.b91105648886"),wrong:['味','話','清']},
 {parts:'氵 ＋ 青',ans:'清',kana:'きよい',de:'klar',en:enText("en.168cbb2ea52b"),wrong:['海','晴','洗']},
 {parts:'言 ＋ 舌',ans:'話',kana:'はなす',de:'sprechen',en:enText("en.a65265946e25"),wrong:['語','読','記']},
 {parts:'田 ＋ 心',ans:'思',kana:'おもう',de:'denken',en:enText("en.b7c61c80ab26"),wrong:['息','忘','男']}
];
let radState=null;
function renderKanjiRadicals(){
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{radState=null;tab=b.dataset.hubBack;render()});
 if(!isLevelEnabled('B1')&&!isLevelEnabled('B2')){
  view.innerHTML=`${subBackBtn('more')}<section class="card hero"><span class="pill">部 ${tr("ui.00d1a4a65fb6")}</span><h2 style="margin-top:10px">${tr("ui.6a252549b197")}</h2><p class="muted">${tr("ui.a6a052051919")}</p><button id="radGoSettings" type="button" class="btn secondary wide">${tr("ui.2c3d385543f2")}</button></section>`;
  bindBack();$('#radGoSettings').onclick=()=>{tab='settings';render()};return;
 }
 if(!radState)radState={mode:'explore',sel:'氵',qIdx:0,score:0,selected:null,opts:null};
 const rs=radState;
 const head=`${subBackBtn('more')}<section class="card hero"><span class="pill">部 ${tr("ui.audit.radical.level")}</span><h2 style="margin-top:10px">${tr("ui.6a252549b197")}</h2><p class="muted">${tr("ui.73ef239fcacc")}</p><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn ${rs.mode==='explore'?'':'secondary'}" style="flex:1;min-height:36px" data-rad-mode="explore">${tr("ui.e5261f2fb6dd")}</button><button type="button" class="btn ${rs.mode==='game'?'':'secondary'}" style="flex:1;min-height:36px" data-rad-mode="game">${tr("ui.22dc619d4992")}</button></div></section>`;
 if(rs.mode==='explore'){
  const cur=KANJI_RADICALS.find(x=>x.r===rs.sel)||KANJI_RADICALS[0];
  view.innerHTML=`${head}<section class="card"><div class="rad-grid">${KANJI_RADICALS.map(x=>`<button type="button" class="rad-chip${x.r===cur.r?' active':''}" data-rad-pick="${x.r}" lang="ja"><span>${x.r}</span><small>${esc(isEn()?x.nameEn:x.nameDe)}</small></button>`).join('')}</div><h3 style="margin:10px 0 6px">${cur.r} · ${esc(isEn()?cur.nameEn:cur.nameDe)}</h3><div class="grid">${cur.items.map(([k,kana,de,en,parts])=>`<div class="feedback" style="margin:0;padding:10px;text-align:center"><b lang="ja" style="font-size:28px">${k}</b><br><small class="muted" lang="ja">${kana}</small><br><b style="font-size:13px">${esc(isEn()?en:de)}</b><br><small class="muted">${esc(parts)}</small></div>`).join('')}</div></section>`;
  view.querySelectorAll('[data-rad-pick]').forEach(b=>b.onclick=()=>{rs.sel=b.dataset.radPick;renderKanjiRadicals()});
 }else{
  const c=RADICAL_COMBOS[rs.qIdx%RADICAL_COMBOS.length];
  if(!rs.opts)rs.opts=rand([c.ans,...c.wrong]);
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">🧩 ${tr("ui.4ada569bbaf4")}</span><span class="muted">🏆 ${rs.score}</span></div><div class="feedback" style="text-align:center;margin:10px 0"><div lang="ja" style="font-size:32px;font-weight:800">${esc(c.parts)}</div><small class="muted">${esc(isEn()?c.en:c.de)} (${esc(c.kana)})</small></div><div class="answers">${rs.opts.map((opt,i)=>{const cls=rs.selected!==null?(opt===c.ans?'correct':opt===rs.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-rad-opt="${i}" lang="ja" style="font-size:26px"${rs.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${rs.selected!==null?`<div class="feedback" role="status">${rs.selected===c.ans?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(c.ans)}</div><button id="radNext" type="button" class="btn wide">${tr("ui.19bed252cdef")}</button>`:''}</section>`;
  view.querySelectorAll('[data-rad-opt]').forEach(b=>b.onclick=()=>{if(rs.selected!==null)return;rs.selected=rs.opts[Number(b.dataset.radOpt)];const ok=rs.selected===c.ans;if(ok){rs.score++;state.xp+=10;recordActivity('answers',1,10)}else recordActivity('answers',1,0);playFeedback(ok);streak();save();renderKanjiRadicals();scheduleAutoNext(ok,'#radNext')});
  if($('#radNext'))$('#radNext').onclick=()=>{rs.qIdx=(rs.qIdx+1)%RADICAL_COMBOS.length;rs.selected=null;rs.opts=null;renderKanjiRadicals()};
 }
 bindBack();
 view.querySelectorAll('[data-rad-mode]').forEach(b=>b.onclick=()=>{rs.mode=b.dataset.radMode;rs.selected=null;rs.opts=null;renderKanjiRadicals()});
}

// === Stufe 30.1: Dynamischer SRS-Lückentext ===
let srsClozeState=null;
function _buildSrsClozePool(){
 const due=dueKeys().filter(k=>exampleMap.has(k));
 const picks=[];
 const pushKey=k=>{const fi=findItem(k),ex=exampleMap.get(k);if(!fi||!ex)return;if(!isLevelEnabled(wordLevel(fi.unit,fi.index)))return;const w=fi.unit.items[fi.index][0];if(!ex[0].includes(w))return;picks.push({key:k,word:w,de:wordMeaning(fi.unit,fi.index),sent:ex[0],tr:ex[1],unit:fi.unit,idx:fi.index})};
 for(const k of due)pushKey(k);
 if(picks.length<5){
  for(const k of exampleMap.keys()){if(picks.length>=15)break;if(picks.some(p=>p.key===k))continue;pushKey(k)}
 }
 return rand(picks).slice(0,10);
}
function renderSrsCloze(){
 if(!srsClozeState)srsClozeState={items:_buildSrsClozePool(),pos:0,score:0,selected:null,opts:null};
 const sc=srsClozeState;
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{srsClozeState=null;tab=b.dataset.hubBack;render()});
 if(!sc.items.length){
  view.innerHTML=`${subBackBtn('review')}<section class="card"><p class="muted">${tr("ui.03c032e2c5e5")}</p></section>`;
  bindBack();return;
 }
 if(sc.pos>=sc.items.length){
  view.innerHTML=`${subBackBtn('review')}<section class="card hero" style="text-align:center"><h2>${tr("ui.703fe8e86c30")}</h2><p><b>${sc.score}/${sc.items.length}</b> ${tr("ui.98a56f9235e8")}</p><button id="sczAgain" type="button" class="btn wide">${tr("ui.dfe15077645d")}</button><button id="sczBack" type="button" class="btn secondary wide" style="margin-top:8px">${tr("ui.827bed4dde52")}</button></section>`;
  bindBack();$('#sczAgain').onclick=()=>{srsClozeState=null;renderSrsCloze()};$('#sczBack').onclick=()=>{srsClozeState=null;tab='review';render()};return;
 }
 const cur=sc.items[sc.pos];
 if(!sc.opts){
  const dist=rand(cur.unit.items.map(it=>it[0]).filter(x=>x!==cur.word)).slice(0,3);
  sc.opts=rand([cur.word,...dist]);
 }
 const blanked=cur.sent.replace(cur.word,'＿＿＿');
 view.innerHTML=`${subBackBtn('review')}<section class="card"><div class="row"><span class="pill">🧩 ${tr("ui.8ce8e40bd9de")}</span><span class="muted">${sc.pos+1}/${sc.items.length}</span></div>${progress(sc.pos,sc.items.length)}<div class="feedback" style="text-align:center;margin:10px 0"><div lang="ja" style="font-size:20px;line-height:1.7;font-weight:700">${esc(sc.selected!==null?cur.sent:blanked)}</div><small class="muted">${esc((getExample(cur.key)||['',cur.tr])[1])}</small></div><button id="sczSpeak" type="button" class="btn secondary wide" style="margin-bottom:8px">🔊 ${tr("ui.76bbdd0a0c79")}</button><div class="answers">${sc.opts.map((opt,i)=>{const cls=sc.selected!==null?(opt===cur.word?'correct':opt===sc.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-scz-opt="${i}" lang="ja"${sc.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${sc.selected!==null?`<div class="feedback" role="status">${sc.selected===cur.word?tr("ui.46d4842a80c4"):tr("ui.10bffa423a29")+esc(cur.word)} (${esc(cur.de)})</div><button id="sczNext" type="button" class="btn wide">${sc.pos===sc.items.length-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}</section>`;
 bindBack();
 $('#sczSpeak').onclick=()=>speakJapanese(cur.sent);
 view.querySelectorAll('[data-scz-opt]').forEach(b=>b.onclick=()=>{if(sc.selected!==null)return;sc.selected=sc.opts[Number(b.dataset.sczOpt)];const ok=sc.selected===cur.word;if(ok){sc.score++;state.xp+=10}scheduleReview(cur.key,ok);recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderSrsCloze();scheduleAutoNext(ok,'#sczNext')});
 if($('#sczNext'))$('#sczNext').onclick=()=>{sc.pos++;sc.selected=null;sc.opts=null;renderSrsCloze()};
}

// === Stufe 31.2: Fokus-Timer (Pomodoro) mit Offline-Ambient-Sound ===
let focusState=null,focusInterval=null,_ambientNodes=null;
function stopFocusAudio(){
 if(!_ambientNodes)return;
 try{_ambientNodes.src&&_ambientNodes.src.stop()}catch{}
 try{_ambientNodes.gain&&_ambientNodes.gain.disconnect()}catch{}
 _ambientNodes=null;
}
function startFocusAudio(kind){
 stopFocusAudio();
 if(!kind||kind==='off')return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!_audioCtx)_audioCtx=new AC();
  if(_audioCtx.state==='suspended')_audioCtx.resume().catch(()=>{});
  const len=_audioCtx.sampleRate*2,buf=_audioCtx.createBuffer(1,len,_audioCtx.sampleRate),data=buf.getChannelData(0);
  let last=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;if(kind==='brown'){last=(last+0.02*w)/1.02;data[i]=last*2.5}else{data[i]=w*0.5}}
  const src=_audioCtx.createBufferSource();src.buffer=buf;src.loop=true;
  const flt=_audioCtx.createBiquadFilter();flt.type=kind==='rain'?'bandpass':'lowpass';flt.frequency.value=kind==='rain'?1100:380;
  const gain=_audioCtx.createGain();gain.gain.value=kind==='rain'?0.08:0.12;
  src.connect(flt);flt.connect(gain);gain.connect(_audioCtx.destination);src.start();
  _ambientNodes={src,gain};
 }catch{}
}
function playTempleBell(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!_audioCtx)_audioCtx=new AC();
  if(_audioCtx.state==='suspended')_audioCtx.resume().catch(()=>{});
  const t0=_audioCtx.currentTime;
  [220,440,659.25].forEach((f,idx)=>{const o=_audioCtx.createOscillator(),g=_audioCtx.createGain();o.type='sine';o.frequency.setValueAtTime(f,t0);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(idx===0?0.09:0.035,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+2.2/(idx+1));o.connect(g);g.connect(_audioCtx.destination);o.start(t0);o.stop(t0+2.3)});
 }catch{}
}
function stopFocusTimer(){if(focusInterval){clearInterval(focusInterval);focusInterval=null}if(focusState)focusState.running=false;stopFocusAudio()}
function renderFocusTimer(){
 if(!focusState)focusState={preset:15,sec:15*60,running:false,ambient:'off'};
 const fs=focusState;
 view.innerHTML=`${subBackBtn('practice')}<section class="card hero"><span class="pill">⏱️ ${tr("ui.0e24e5c07477")} · ${state.focusSessions||0} ${tr("ui.0355d0edbba4")}</span><h2 style="margin-top:10px">${tr("ui.90bf6cb60d95")}</h2><p class="muted">${tr("ui.a05654ea7711")}</p></section><section class="card"><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">${[[5,'5 Min'],[15,'15 Min'],[25,'25 Min']].map(([m,lbl])=>`<button type="button" class="btn ${fs.preset===m?'':'secondary'}" style="min-height:36px;padding:4px 12px" data-ft-preset="${m}">${lbl}</button>`).join('')}</div><div id="ftClock" class="ft-clock">${formatMMSS(fs.sec)}</div><div class="row" style="gap:8px;margin-bottom:10px"><button id="ftStart" type="button" class="btn" style="flex:1">${fs.running?tr("ui.4d6d3ff71052"):tr("ui.03d7e7e3a147")}</button><button id="ftReset" type="button" class="btn secondary">${tr("ui.5a14239d3cff")}</button></div><label>${tr("ui.5e32b7e6b0bd")}<br><select id="ftAmbient"><option value="off">${tr("ui.7c5743ed49a2")}</option><option value="rain">${tr("ui.af9029e978f5")}</option><option value="brown">${tr("ui.1d3fef1946b6")}</option></select></label><button id="ftBellTest" type="button" class="btn secondary wide" style="margin-top:8px">🔔 ${tr("ui.9ec59b33783c")}</button></section>`;
 $('#ftAmbient').value=fs.ambient||'off';
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopFocusTimer();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-ft-preset]').forEach(b=>b.onclick=()=>{stopFocusTimer();fs.preset=Number(b.dataset.ftPreset);fs.sec=fs.preset*60;renderFocusTimer()});
 $('#ftAmbient').onchange=e=>{fs.ambient=e.target.value;if(fs.running)startFocusAudio(fs.ambient);else if(fs.ambient==='off')stopFocusAudio()};
 $('#ftBellTest').onclick=()=>playTempleBell();
 $('#ftReset').onclick=()=>{stopFocusTimer();fs.sec=fs.preset*60;renderFocusTimer()};
 $('#ftStart').onclick=()=>{
  if(fs.running){if(focusInterval){clearInterval(focusInterval);focusInterval=null}fs.running=false;stopFocusAudio();renderFocusTimer();return}
  fs.running=true;if(fs.ambient!=='off')startFocusAudio(fs.ambient);
  focusInterval=setInterval(()=>{
   fs.sec=Math.max(0,fs.sec-1);const cl=$('#ftClock');if(cl)cl.textContent=formatMMSS(fs.sec);
   if(fs.sec===0){stopFocusTimer();playTempleBell();state.focusSessions=(state.focusSessions||0)+1;state.xp+=15;recordActivity('answers',0,15);streak();save();showEePop(tr("ui.399c65262347"),2200);renderFocusTimer()}
  },1000);
  renderFocusTimer();
 };
}

// === Stufe 31.3: Sprach-Check per Mikrofon (SpeechRecognition ja-JP + Diff) ===
const SPEECH_PROMPTS=[
 {level:'A1',jp:'おはようございます',de:'Guten Morgen',en:enText("en.0f7689264bc6")},
 {level:'A1',jp:'みずをください',de:deText("de.23f9f3533dcc"),en:enText("en.c6b791b49aac")},
 {level:'A1',jp:'えきはどこですか',de:deText("de.cbbbb57ebbcf"),en:enText("en.5ed5b87c945a")},
 {level:'A2',jp:'あしたえいがをみます',de:deText("de.e31d8316e998"),en:enText("en.7b82c4489441")},
 {level:'A2',jp:'にほんごをべんきょうしています',de:deText("de.4eb39667498f"),en:enText("en.0e10387d36af")},
 {level:'B1',jp:'てつだっていただけますか',de:deText("de.6ba06c6ce255"),en:enText("en.6def0a827260")},
 {level:'B1',jp:'やくそくをわすれてしまいました',de:deText("de.da3633334ba4"),en:enText("en.3ea9c5e549da")},
 {level:'B2',jp:'ごかくにんをおねがいいたします',de:deText("de.8842bfea1cf3"),en:enText("en.dc210dadb818")}
];
let speechCheckState=null;
function _cleanJaDiff(s){return String(s||'').replace(/[\s。、！？「」・.,!?]/g,'')}
function _computeJaDiff(target,actual){
 const t=[..._cleanJaDiff(target)],a=[..._cleanJaDiff(actual)];
 let hits=0;
 const html=t.map((ch,i)=>{const ok=a[i]===ch;if(ok)hits++;return`<span class="${ok?'sc-ch-ok':'sc-ch-bad'}">${esc(ch)}</span>`}).join('');
 return{pct:t.length?Math.round(100*hits/t.length):0,html};
}
function renderSpeechCheck(){
 const pool=SPEECH_PROMPTS.filter(p=>isLevelEnabled(p.level));
 const list=pool.length?pool:SPEECH_PROMPTS;
 if(!speechCheckState)speechCheckState={idx:0,heard:'',diff:null,listening:false,err:'',awarded:false};
 const sc=speechCheckState;
 if(sc.idx>=list.length)sc.idx=0;
 const cur=list[sc.idx];
 const hasSR=!!localSpeechRecognizer();
 view.innerHTML=`${subBackBtn('practice')}${subModeBar([['shadowing',tr("ui.3fa0e98389bb")],['speechCheck',tr("ui.7c0ae6e209ab")]],'speechCheck')}<section class="card hero"><span class="pill">🎤 ${esc(levelWithJlpt(cur.level))}</span><h2 style="margin-top:10px">${tr("ui.46b646d2710b")}</h2><p class="muted">${tr("ui.c654ddb83710")}</p></section><section class="card"><div class="feedback" style="text-align:center"><b style="font-size:19px">${esc(isEn()?cur.en:cur.de)}</b><br><small class="muted">${esc(cur.jp.length)} ${tr("ui.d046e72d301f")}</small></div><div class="row" style="gap:8px;margin:8px 0"><button id="scMicBtn" type="button" class="btn" style="flex:1"${hasSR?'':' disabled'}>${sc.listening?tr("ui.cd28b36c8e3a"):tr("ui.4fb87e18f08d")}</button><button id="scSpeakModel" type="button" class="btn secondary">🔊 ${tr("ui.fa3b72f33063")}</button></div>${hasSR?'':`<p class="muted" style="font-size:12.5px">${tr("ui.9201a6d1a786")}</p>`}${sc.err?`<p class="muted" style="font-size:12.5px;color:#b91c1c">${esc(sc.err)}</p>`:''}<div class="row" style="gap:6px;margin-top:8px"><input id="scManualIn" type="text" lang="ja" value="${esc(sc.heard)}" placeholder="${tr("ui.33bea5db62f8")}" style="flex:1;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:14px"><button id="scCheckBtn" type="button" class="btn secondary">${tr("ui.5351e06f18cb")}</button></div>${sc.diff?`<div id="scDiff" class="feedback" style="margin-top:10px"><b>${tr("ui.ba7c85ace788")}: ${sc.diff.pct} %</b><div class="sc-diff" lang="ja">${sc.diff.html}</div><small class="muted">${tr("ui.5a7ba07d41b3")} <span lang="ja">${esc(sc.heard||'—')}</span></small></div>`:''}<div style="margin-top:10px"><button id="scNextBtn" type="button" class="btn secondary wide">${tr("ui.52ca8b207601")}</button></div></section>`;
 bindSubModeBar(()=>{speechCheckState=null});
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{speechCheckState=null;tab=b.dataset.hubBack;render()});
 $('#scSpeakModel').onclick=()=>speakJapanese(cur.jp);
 $('#scNextBtn').onclick=()=>{sc.idx=(sc.idx+1)%list.length;sc.heard='';sc.diff=null;sc.err='';sc.awarded=false;renderSpeechCheck()};
 const runCheck=txt=>{sc.heard=txt;sc.diff=_computeJaDiff(cur.jp,txt);if(sc.diff.pct>=70){if(!sc.awarded){sc.awarded=true;state.xp+=10;recordActivity('answers',1,10);streak();save()}playFeedback(true)}else{playFeedback(false)}renderSpeechCheck()};
 $('#scCheckBtn').onclick=()=>runCheck($('#scManualIn').value);
 if($('#scMicBtn')&&hasSR)$('#scMicBtn').onclick=()=>{
  try{
   const rec=localSpeechRecognizer();
   if(!rec){sc.listening=false;sc.err=tr("ui.security.localSpeechUnavailable");renderSpeechCheck();return}
   rec.interimResults=false;rec.maxAlternatives=1;
   sc.listening=true;sc.err='';renderSpeechCheck();
   rec.onresult=e=>{sc.listening=false;runCheck((e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||'')};
   rec.onerror=e=>{sc.listening=false;sc.err=tr("ui.b7956a4c6077")+(e.error||'error');renderSpeechCheck()};
   rec.onend=()=>{if(sc.listening){sc.listening=false;renderSpeechCheck()}};
   rec.start();
  }catch(err){sc.listening=false;sc.err=String(err.message||err);renderSpeechCheck()}
 };
}
