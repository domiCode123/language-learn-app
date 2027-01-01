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
function assertImportSize(value,label=L('Import','Import')){
 const text=typeof value==='string'?value:JSON.stringify(value);
 if(typeof TextEncoder!=='undefined'&&new TextEncoder().encode(text||'').length>IMPORT_LIMITS.bytes){
  throw Error(L(`${label} ist zu groß.`,` ${label} is too large.`).trim())
 }
}
// IndexedDB-Speicherschicht.
function openDb(){if(_dbP)return _dbP;_dbP=new Promise((resolve,reject)=>{if(!('indexedDB' in window)){idbAvailable=false;reject(Error(L('IndexedDB nicht verfügbar','IndexedDB not available')));return}const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(DB_STORE))db.createObjectStore(DB_STORE)};req.onsuccess=()=>resolve(req.result);req.onerror=()=>{idbAvailable=false;reject(req.error||Error(L('IndexedDB-Fehler','IndexedDB error')))}});return _dbP}
function idbGet(k){return openDb().then(db=>new Promise((res,rej)=>{const tx=db.transaction(DB_STORE,'readonly'),r=tx.objectStore(DB_STORE).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
function idbDel(k){return openDb().then(db=>new Promise((res,rej)=>{const tx=db.transaction(DB_STORE,'readwrite'),r=tx.objectStore(DB_STORE).delete(k);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)}))}
const PERSIST_REV_KEY=KEY+'_revision';
let saveQueue=Promise.resolve(),persistenceReady=false,persistenceBlocked=false,persistenceWarned=false,lastPersistedState=null,storageRevision=0,storageChannel=null;
const storageTabId=`${Date.now()}-${Math.random().toString(36).slice(2)}`;
function idbReadState(){return openDb().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readonly'),store=tx.objectStore(DB_STORE),stateReq=store.get(KEY),revisionReq=store.get(PERSIST_REV_KEY);let saved,revision=0;stateReq.onsuccess=()=>{saved=stateReq.result};revisionReq.onsuccess=()=>{revision=Number.isSafeInteger(revisionReq.result)?revisionReq.result:0};tx.oncomplete=()=>resolve({state:saved,revision});tx.onabort=()=>reject(tx.error||Error('IndexedDB state read aborted'))}))}
function idbWriteState(value,includeSnapshot,expectedRevision){return openDb().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readwrite'),store=tx.objectStore(DB_STORE),revisionReq=store.get(PERSIST_REV_KEY);let nextRevision=0,stale=false;revisionReq.onsuccess=()=>{const current=Number.isSafeInteger(revisionReq.result)?revisionReq.result:0;if(current!==expectedRevision){stale=true;tx.abort();return}nextRevision=current+1;try{store.put(value,KEY);store.put(nextRevision,PERSIST_REV_KEY);if(includeSnapshot)store.put(value,BACKUP_SNAP_KEY)}catch(err){tx.abort();reject(err)}};tx.oncomplete=()=>resolve(nextRevision);tx.onabort=()=>{const err=stale?Object.assign(Error('IndexedDB state changed in another tab'),{code:'STALE_WRITE'}):tx.error||Error('IndexedDB state write aborted');reject(err)}}))}
function statesEqual(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function notifyPersistenceBlocked(err,message){persistenceBlocked=true;if(err)console.warn('IndexedDB persistence blocked:',err);if(!persistenceWarned){persistenceWarned=true;alert(message||L('Der Spielstand hat sich in einem anderen Tab geändert. Speichern wurde zum Schutz vor Datenverlust angehalten. Exportiere bei Bedarf ein JSON-Backup und lade die Seite neu.','Progress changed in another tab. Saving has been paused to prevent data loss. Export a JSON backup if needed, then reload the page.'))}}
function adoptPersistedState(saved,revision){state={...structuredClone(defaults),...structuredClone(saved)};storageRevision=revision;lastPersistedState=structuredClone(state);dirtySinceBackup=true;render()}
function initStorageChannel(){if(!('BroadcastChannel'in window))return;storageChannel=new BroadcastChannel('nihongo-state-v2');storageChannel.onmessage=async event=>{const message=event.data;if(!message||message.type!=='saved'||message.source===storageTabId||!Number.isSafeInteger(message.revision)||message.revision<=storageRevision||persistenceBlocked)return;try{const latest=await idbReadState();if(latest.revision<=storageRevision||!latest.state||typeof latest.state!=='object'||Array.isArray(latest.state))return;if(!statesEqual(state,lastPersistedState)){notifyPersistenceBlocked(null);return}adoptPersistedState(latest.state,latest.revision)}catch(err){notifyPersistenceBlocked(err,L('Der Spielstand konnte nach einer Änderung in einem anderen Tab nicht erneut geladen werden. Speichern wurde angehalten.','Progress could not be reloaded after a change in another tab. Saving has been paused.'))}}}
function persistStateSnapshot(snapshot,includeSnapshot=false,markDirty=true){
 if(markDirty)dirtySinceBackup=true;
 if(!persistenceReady||persistenceBlocked)return Promise.resolve(false);
 const copy=structuredClone(snapshot);
 saveQueue=saveQueue.then(async()=>{
  if(persistenceBlocked)return false;
  try{
   const revision=await idbWriteState(copy,includeSnapshot,storageRevision);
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
     notifyPersistenceBlocked(readErr,L('Der aktuelle Spielstand konnte nach einem Speicher-Konflikt nicht geladen werden. Bitte exportiere ein JSON-Backup, bevor du neu lädst.','The latest progress could not be loaded after a save conflict. Export a JSON backup before reloading.'));
     return false;
    }
    notifyPersistenceBlocked(err,L('Der Spielstand hat sich in einem anderen Tab geändert. Speichern wurde angehalten, damit keine Fortschritte überschrieben werden. Exportiere bei Bedarf ein JSON-Backup und lade die Seite neu.','Progress changed in another tab. Saving has been paused to prevent overwrites. Export a JSON backup if needed, then reload the page.'));
    return false;
   }
   notifyPersistenceBlocked(err,L('Speichern in IndexedDB fehlgeschlagen. Bitte lade sicherheitshalber ein JSON-Backup herunter.','Saving to IndexedDB failed. Please download a JSON backup to be safe.'));
   return false;
  }
 });
 return saveQueue;
}
function save(){return persistStateSnapshot(state)}
function backupFilename(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `nihongo-backup-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}.json`}
function buildBackupBlob(){return new Blob([JSON.stringify(state,null,2)],{type:'application/json'})}
function formatBackupDate(iso){if(!iso)return L('noch keines','none yet');try{const d=new Date(iso);return d.toLocaleString(isEn()?'en-US':'de-DE',{dateStyle:'medium',timeStyle:'short'})}catch{return iso}}
function downloadBackup(silent=false){try{const blob=buildBackupBlob(),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=backupFilename();a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);dirtySinceBackup=false;const nowIso=new Date().toISOString();state.lastBackupAt=nowIso;if(!silent){state.lastManualBackupAt=nowIso;state.backupRemindSnoozeUntil=''}persistStateSnapshot(state,true,false);if(!silent){const el=$('#backupStatus');if(el)el.innerHTML=`<b>${L('Letztes Backup:','Last backup:')}</b> ${esc(formatBackupDate(state.lastBackupAt))}`;const mEl=$('#manualBackupStatus');if(mEl)mEl.innerHTML=`<b>${L('Letztes manuelles Backup:','Last manual backup:')}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}`;const bn=$('#backupRemindBanner');if(bn)bn.remove()}}catch(err){if(!silent)alert(L('Backup fehlgeschlagen: ','Backup failed: ')+err.message)}}
async function shareOrDownloadBackup(){const blob=buildBackupBlob(),name=backupFilename();try{const file=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Nihongo Backup',text:L('Lokale Sicherung meines Japanisch-Fortschritts','Local backup of my Japanese learning progress')});dirtySinceBackup=false;const nowIso=new Date().toISOString();state.lastBackupAt=nowIso;state.lastManualBackupAt=nowIso;state.backupRemindSnoozeUntil='';await persistStateSnapshot(state,true,false);const el=$('#backupStatus');if(el)el.innerHTML=`<b>${L('Letztes Backup:','Last backup:')}</b> ${esc(formatBackupDate(state.lastBackupAt))}`;const mEl=$('#manualBackupStatus');if(mEl)mEl.innerHTML=`<b>${L('Letztes manuelles Backup:','Last manual backup:')}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}`;const bn=$('#backupRemindBanner');if(bn)bn.remove();return}}catch(e){if(e&&e.name==='AbortError')return}downloadBackup(false)}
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
  ?L(`Du hast seit ${info.days} Tagen noch kein manuelles Backup erstellt. Sicher dir deinen Fortschritt als JSON-Datei!`,`You haven’t created a manual backup in ${info.days} days. Save your progress as a JSON file!`)
  :L(`Dein letztes manuelles Backup ist ${info.days} Tage her. Zeit für eine frische Sicherung!`,`Your last manual backup was ${info.days} days ago. Time for a fresh backup!`);
 return `<section id="backupRemindBanner" class="card" style="border:1.5px solid var(--accent)"><div class="ib-head"><b style="font-size:15px">${L('💾 Backup-Erinnerung','💾 Backup Reminder')}</b><button id="backupRemindSnooze" type="button" class="ib-x" aria-label="${L('Später erinnern','Remind later')}">×</button></div><p class="muted" style="margin:4px 0 10px;font-size:13.5px">${msg}</p><div class="row" style="gap:8px"><button id="backupRemindNow" type="button" class="btn" style="flex:1">${L('💾 Jetzt sichern','💾 Back up now')}</button><button id="backupRemindLater" type="button" class="btn secondary">${L('Später (3 T.)','Later (3d)')}</button></div></section>`;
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
    throw Error(L('Ungültiger Spielstand', 'Invalid save data'))
  }
  assertImportSize(data,L('Backup','Backup'))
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
 const allowed=new Set(['A1','A2','B1-Ziel','B2-Ziel']);
 for(const [level,pct] of Object.entries(importedRecord(value))){
  if(allowed.has(level)&&Number.isFinite(pct))result[level]=Math.max(0,Math.min(100,Math.floor(pct)))
 }
 return result
}
function sanitizeImportedExamDetails(value){
 const result={};
 const allowed=new Set(['A1','A2','B1-Ziel','B2-Ziel']);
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
  if (!saved) throw Error(L('Import konnte nicht dauerhaft gespeichert werden.', 'Import could not be persisted.'));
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
function updateNetStatus(){const el=$('#netStatus');if(!el)return;const on=navigator.onLine!==false;el.textContent=on?'● Online':'● Offline';el.classList.toggle('offline',!on)}function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function level(){return Math.floor(state.xp/100)+1}function countDone(){let n=0;for(const u of units){const doneSet=new Set(state.done[u.id]||[]);if(!doneSet.size)continue;for(const i of enabledItemIndices(u))if(doneSet.has(u.items[i][0]))n++}return n}function totalItems(){return units.reduce((n,u)=>n+enabledItemIndices(u).length,0)}function today(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}function isoWeekKey(){const d=new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+String(Math.ceil((((t-y)/86400000)+1)/7)).padStart(2,'0')}function activeStreak(){if(!state.streak||!state.lastDay)return 0;const d=today();if(state.lastDay===d)return state.streak;const yDt=new Date();yDt.setDate(yDt.getDate()-1);const y=[yDt.getFullYear(),String(yDt.getMonth()+1).padStart(2,'0'),String(yDt.getDate()).padStart(2,'0')].join('-');if(state.lastDay===y)return state.streak;const y2Dt=new Date();y2Dt.setDate(y2Dt.getDate()-2);const y2=[y2Dt.getFullYear(),String(y2Dt.getMonth()+1).padStart(2,'0'),String(y2Dt.getDate()).padStart(2,'0')].join('-');if(state.lastDay===y2&&state.streakFreezeWeek!==isoWeekKey())return state.streak;return 0}function streak(){const d=today();if(state.lastDay===d){state.bestStreak=Math.max(state.bestStreak||0,state.streak||0);return}const yDt=new Date();yDt.setDate(yDt.getDate()-1);const y=[yDt.getFullYear(),String(yDt.getMonth()+1).padStart(2,'0'),String(yDt.getDate()).padStart(2,'0')].join('-');const y2Dt=new Date();y2Dt.setDate(y2Dt.getDate()-2);const y2=[y2Dt.getFullYear(),String(y2Dt.getMonth()+1).padStart(2,'0'),String(y2Dt.getDate()).padStart(2,'0')].join('-');const wk=isoWeekKey();if(state.lastDay===y){state.streak=(state.streak||0)+1}else if(state.lastDay===y2&&state.streak>0&&state.streakFreezeWeek!==wk){state.streakFreezeWeek=wk;state.streak=(state.streak||0)+1}else{state.streak=1}state.bestStreak=Math.max(state.bestStreak||0,state.streak||0);state.lastDay=d}function rand(a){return [...a].sort(()=>Math.random()-.5)}function progress(n,d){return `<div class="progress"><div style="width:${Math.min(100,Math.round(100*n/Math.max(d,1)))}%"></div></div>`}function startGrammarPractice(){const order=rand(grammarNotes.map((_,i)=>i)).slice(0,Math.min(10,grammarNotes.length));grammarPractice={order,pos:0,correct:0,selected:null,options:null};renderGrammarPractice()}
function renderGrammarPractice(){const p=grammarPractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('🧩 Grammatik-Übung abgeschlossen','🧩 Grammar practice complete')}</span><div style="font-size:48px;margin:14px">${p.correct>=Math.ceil(p.order.length*.8)?'🏆':'💪'}</div><h2>${p.correct} ${L('von','of')} ${p.order.length} ${L('richtig','correct')}</h2><p>${p.correct>=Math.ceil(p.order.length*.8)?L('Sehr gut! Du erkennst die Regeln sicher.','Great job! You recognize the rules well.'):L('Wiederhole die Regeln und versuche es noch einmal.','Review the rules and try again.')}</p><button id="grammarAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="grammarBack" class="btn secondary wide" style="margin-top:10px">${L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;$('#grammarAgain').onclick=startGrammarPractice;$('#grammarBack').onclick=()=>{grammarPractice=null;render()};return}const index=p.order[p.pos],g=grammarEntry(index);if(!p.options){const distractors=rand(grammarNotes.map((x,i)=>({x,i})).filter(x=>x.i!==index));p.options=rand([index,...distractors.slice(0,3).map(x=>x.i)])}view.innerHTML=`<section class="card"><div class="row"><span class="pill">${L('🧩 Grammatik erkennen','🧩 Spot the grammar')}</span><span class="muted">${L('Frage','Question')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${L('Welche Regel beschreibt den Beispielsatz?','Which rule matches the example sentence?')}</p><div class="question" lang="ja">${esc(g[2])}</div><div class="answers">${p.options.map(i=>`<button data-grammar-choice="${i}" class="answer ${p.selected!==null?(i===index?'correct':i===p.selected?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(grammarEntry(i)[0])}</button>`).join('')}</div>${p.selected!==null?`<div class="feedback"><b>${p.selected===index?L('✅ Richtig!','✅ Correct!'):L('💡 Gemeint ist: ','💡 Answer: ')+esc(g[0])}</b><br>${esc(g[1])}<br><small>${esc(g[3])}</small></div><button id="grammarNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="grammarExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;view.querySelectorAll('[data-grammar-choice]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.grammarChoice);const ok=p.selected===index;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderGrammarPractice();scheduleAutoNext(ok,'#grammarNext')});if($('#grammarNext'))$('#grammarNext').onclick=()=>{p.pos++;p.selected=null;p.options=null;renderGrammarPractice()};$('#grammarExit').onclick=()=>{grammarPractice=null;render()}}
const sentenceExercises=[
{level:'A1',prompt:'Ich trinke Wasser.',promptEn:'I drink water.',parts:['わたしは','みずを','のみます。']},
{level:'A1',prompt:'Gestern habe ich einen Film gesehen.',promptEn:'Yesterday I watched a movie.',parts:['きのう','えいがを','みました。']},
{level:'A1',prompt:'Ich fahre mit einem Freund zum Bahnhof.',promptEn:'I go to the station with a friend.',parts:['ともだちと','えきへ','いきます。']},
{level:'A1',prompt:'Das ist mein Buch.',promptEn:'This is my book.',parts:['これは','わたしの','ほんです。']},
{level:'A1',prompt:'Ich stehe jeden Tag um sieben Uhr auf.',promptEn:'I wake up at seven every day.',parts:['まいにち','しちじに','おきます。']},
{level:'A1',prompt:'In der Bibliothek lese ich ein Buch.',promptEn:'I read a book in the library.',parts:['としょかんで','ほんを','よみます。']},
{level:'A1',prompt:'Dieses Brot ist sehr lecker.',promptEn:'This bread is very delicious.',parts:['この','ぱんは','とても','おいしいです。']},
{level:'A1',prompt:'Morgen gehe ich nicht zur Schule.',promptEn:'I am not going to school tomorrow.',parts:['あした','がっこうへ','いきません。']},
{level:'A1',prompt:'Ich esse jeden Morgen Brot.',promptEn:'I eat bread every morning.',parts:['まいあさ','ぱんを','たべます。']},
{level:'A1',prompt:'Ich putze mir die Zähne.',promptEn:'I brush my teeth.',parts:['はを','きれいに','みがきます。']},
{level:'A1',prompt:'Um acht Uhr gehe ich zur Arbeit.',promptEn:'I go to work at eight.',parts:['はちじに','しごとへ','いきます。']},
{level:'A1',prompt:'Ich trinke morgens keinen Kaffee.',promptEn:'I do not drink coffee in the morning.',parts:['あさ','こーひーは','のみません。']},
{level:'A1',prompt:'Heute ist es sehr heiß.',promptEn:'Today is very hot.',parts:['きょうは','とても','あついです。']},
{level:'A1',prompt:'Morgen wird es regnen.',promptEn:'It will rain tomorrow.',parts:['あしたは','あめが','ふります。']},
{level:'A1',prompt:'Im Park gibt es viele Blumen.',promptEn:'There are many flowers in the park.',parts:['こうえんに','はなが','たくさん','あります。']},
{level:'A1',prompt:'Zu Hause gibt es eine Katze.',promptEn:'There is a cat at home.',parts:['いえに','ねこが','います。']},
{level:'A1',prompt:'Ich kaufe einen Apfel im Supermarkt.',promptEn:'I buy an apple at the supermarket.',parts:['すーぱーで','りんごを','かいます。']},
{level:'A1',prompt:'Wo ist die Toilette?',promptEn:'Where is the restroom?',parts:['といれは','どこ','ですか。']},
{level:'A1',prompt:'Wie viel kostet diese Tasche?',promptEn:'How much is this bag?',parts:['この','かばんは','いくら','ですか。']},
{level:'A1',prompt:'Ich nehme dieses Wasser, bitte.',promptEn:'I will take this water, please.',parts:['この','みずを','ください。']},
{level:'A1',prompt:'Ich spreche ein wenig Japanisch.',promptEn:'I speak a little Japanese.',parts:['にほんごを','すこし','はなします。']},
{level:'A1',prompt:'Ich verstehe Englisch nicht.',promptEn:'I do not understand English.',parts:['えいごは','わかりません。']},
{level:'A1',prompt:'Am Sonntag spiele ich Fußball.',promptEn:'On Sunday I play soccer.',parts:['にちようびに','さっかーを','します。']},
{level:'A1',prompt:'Ich höre abends oft Musik.',promptEn:'I often listen to music in the evening.',parts:['よる','よく','おんがくを','ききます。']},
{level:'A1',prompt:'Mein Zimmer ist klein, aber sauber.',promptEn:'My room is small, but clean.',parts:['へやは','ちいさいですが','きれいです。']},
{level:'A1',prompt:'Ich schreibe meiner Mutter einen Brief.',promptEn:'I write a letter to my mother.',parts:['ははに','てがみを','かきます。']},
{level:'A1',prompt:'Um elf Uhr gehe ich schlafen.',promptEn:'I go to sleep at eleven.',parts:['じゅういちじに','べっどで','ねます。']},
{level:'A1',prompt:'Dieses Buch ist nicht teuer.',promptEn:'This book is not expensive.',parts:['この','ほんは','たかく','ないです。']},
{level:'A1',prompt:'Wann beginnt der Film?',promptEn:'When does the movie start?',parts:['えいがは','なんじに','はじまりますか。']},
{level:'A1',prompt:'Ich fahre mit dem Zug nach Tokio.',promptEn:'I go to Tokyo by train.',parts:['でんしゃで','とうきょうへ','いきます。']},
{level:'A1',prompt:'Mein älterer Bruder ist Lehrer.',promptEn:'My older brother is a teacher.',parts:['あには','せんせい','です。']},
{level:'A1',prompt:'Ich mag japanisches Essen sehr.',promptEn:'I really like Japanese food.',parts:['にほんの','りょうりが','すきです。']},
{level:'A1',prompt:'Ich nehme heute einen Regenschirm mit.',promptEn:'I am taking an umbrella today.',parts:['きょうは','かさを','もっていきます。']},
{level:'A2',prompt:'Wenn es morgen regnet, bleibe ich zu Hause.',promptEn:'If it rains tomorrow, I will stay home.',parts:['あした','あめが','ふったら、','うちに','います。']},
{level:'A2',prompt:'Vor dem Schlafengehen putze ich die Zähne.',promptEn:'I brush my teeth before going to bed.',parts:['ねるまえに','はを','みがきます。']},
{level:'A2',prompt:'Ich lerne, während ich Musik höre.',promptEn:'I study while listening to music.',parts:['おんがくを','ききながら','べんきょうします。']},
{level:'A2',prompt:'Auch wenn es kalt ist, gehe ich spazieren.',promptEn:'Even if it is cold, I go for a walk.',parts:['さむくても','さんぽします。']},
{level:'A2',prompt:'Bitte sprechen Sie etwas langsamer.',promptEn:'Please speak a little more slowly.',parts:['もう','すこし','ゆっくり','はなして','ください。']},
{level:'A2',prompt:'Nach dem Essen wasche ich das Geschirr.',promptEn:'After eating, I wash the dishes.',parts:['ごはんを','たべてから、','さらを','あらいます。']},
{level:'A2',prompt:'Ich darf hier kein Foto machen.',promptEn:'I must not take a photo here.',parts:['ここで','しゃしんを','とっては','いけません。']},
{level:'A2',prompt:'Das Flugzeug ist schneller als der Zug.',promptEn:'The airplane is faster than the train.',parts:['ひこうきは','でんしゃより','はやいです。']},
{level:'A2',prompt:'Darf ich mich hier hinsetzen?',promptEn:'May I sit down here?',parts:['ここに','すわっても','いいですか。']},
{level:'A2',prompt:'Ich war schon einmal in Kyoto.',promptEn:'I have been to Kyoto before.',parts:['きょうとに','いった','ことが','あります。']},
{level:'A2',prompt:'Weil ich müde bin, gehe ich früh schlafen.',promptEn:'Because I am tired, I go to bed early.',parts:['つかれたので','はやく','ねます。']},
{level:'A2',prompt:'Wollen wir zusammen zu Mittag essen?',promptEn:'Shall we eat lunch together?',parts:['いっしょに','ひるごはんを','たべませんか。']},
{level:'A2',prompt:'Ich probiere dieses Gericht einmal aus.',promptEn:'I will try eating this dish.',parts:['この','りょうりを','たべて','みます。']},
{level:'A2',prompt:'Schreib deinen Namen hier bitte auf.',promptEn:'Please write your name here.',parts:['ここに','なまえを','かいて','ください。']},
{level:'A2',prompt:'Ich habe meine Tasche im Zug vergessen.',promptEn:'I left my bag on the train.',parts:['でんしゃに','かばんを','わすれて','しまいました。']},
{level:'A2',prompt:'Nach der Arbeit gehe ich einkaufen.',promptEn:'After work I go shopping.',parts:['しごとの','あとで','かいものに','いきます。']},
{level:'A2',prompt:'Ich möchte eine neue Jacke kaufen.',promptEn:'I want to buy a new jacket.',parts:['あたらしい','じゃけっとを','かいたいです。']},
{level:'A2',prompt:'Im Sommer ist es wärmer als im Frühling.',promptEn:'Summer is warmer than spring.',parts:['なつは','はるより','あたたかいです。']},
{level:'A2',prompt:'Sie müssen heute nicht kommen.',promptEn:'You do not have to come today.',parts:['きょうは','こなくても','いいです。']},
{level:'A2',prompt:'Kann ich hier mit Karte bezahlen?',promptEn:'Can I pay by card here?',parts:['ここで','かーどで','はらえますか。']},
{level:'A2',prompt:'Ich rufe dich morgen Abend an.',promptEn:'I will call you tomorrow evening.',parts:['あしたの','よる','でんわを','かけます。']},
{level:'A2',prompt:'Ich reserviere im Voraus einen Tisch.',promptEn:'I will reserve a table in advance.',parts:['さきに','せきを','よやくして','おきます。']},
{level:'A2',prompt:'Das Fenster steht schon offen.',promptEn:'The window is already left open.',parts:['まどは','もう','あけて','あります。']},
{level:'A2',prompt:'Wegen des Regens nehme ich den Bus.',promptEn:'Because of the rain I take the bus.',parts:['あめだから','ばすに','のります。']},
{level:'A2',prompt:'Ich trinke lieber Tee als Kaffee.',promptEn:'I prefer tea over coffee.',parts:['こーひーより','おちゃの','ほうが','すきです。']},
{level:'A2',prompt:'Hast du am Wochenende schon Pläne?',promptEn:'Do you already have plans this weekend?',parts:['しゅうまつは','もう','よていが','ありますか。']},
{level:'A2',prompt:'Ich habe das Gefühl, es wird gleich schneien.',promptEn:'I think it will snow soon.',parts:['もうすぐ','ゆきが','ふると','おもいます。']},
{level:'A2',prompt:'Bitte gib mir noch ein Glas Wasser.',promptEn:'Please give me one more glass of water.',parts:['みずを','もう','いっぱい','ください。']},
{level:'A2',prompt:'Als ich nach Hause kam, habe ich gekocht.',promptEn:'When I got home, I cooked.',parts:['いえに','かえった','とき、','りょうりしました。']},
{level:'A2',prompt:'Ich kann zwar lesen, aber noch nicht gut sprechen.',promptEn:'I can read, but cannot speak well yet.',parts:['よめますが、','まだ','よく','はなせません。']},
{level:'A2',prompt:'Mein Freund hat mir dieses Buch geliehen.',promptEn:'My friend lent me this book.',parts:['ともだちが','この','ほんを','かしてくれました。']},
{level:'A2',prompt:'Ich lerne schon seit einem Jahr Japanisch.',promptEn:'I have been studying Japanese for a year.',parts:['いちねんまえから','にほんごを','べんきょうして','います。']},
{level:'A2',prompt:'Lass uns am Bahnhof auf ihn warten.',promptEn:'Let us wait for him at the station.',parts:['えきで','かれを','まちましょう。']},
{level:'B1',prompt:'Ich erkläre dieses Wort.',promptEn:'I will explain this word.',parts:['この ことばについて','せつめいします。']},
{level:'B1',prompt:'Ich habe vor, nächstes Jahr nach Japan zu fahren.',promptEn:'I plan to go to Japan next year.',parts:['らいねん','にほんへ','いく','つもりです。']},
{level:'B1',prompt:'Dank der Lehrkraft habe ich es gut verstanden.',promptEn:'Thanks to the teacher I understood it well.',parts:['せんせいのおかげで','よく','わかりました。']},
{level:'B1',prompt:'Es ist besser, früh ins Bett zu gehen.',promptEn:'It is better to go to bed early.',parts:['はやく','ねた','ほうが','いいです。']},
{level:'B1',prompt:'Ich habe vergessen, den Schirm mitzunehmen.',promptEn:'I forgot to bring the umbrella.',parts:['かさを','もっていくのを','わすれました。']},
{level:'B1',prompt:'Bis morgen muss ich diesen Bericht abgeben.',promptEn:'I must submit this report by tomorrow.',parts:['あしたまでに','この','れぽーとを','ださなければなりません。']},
{level:'B1',prompt:'Je mehr man übt, desto besser wird man.',promptEn:'The more you practice, the better you get.',parts:['れんしゅう','すれば','するほど','じょうずになります。']},
{level:'B1',prompt:'Es heißt, dass morgen die Sonne scheint.',promptEn:'I heard that it will be sunny tomorrow.',parts:['あしたは','はれる','らしいです。']},
{level:'B1',prompt:'Wegen des Staus bin ich zu spät gekommen.',promptEn:'Because of the traffic jam I arrived late.',parts:['じゅうたいの','せいで','おくれて','しまいました。']},
{level:'B1',prompt:'Ich bemühe mich, jeden Tag Sport zu treiben.',promptEn:'I try to exercise every day.',parts:['まいにち','うんどうする','ように','しています。']},
{level:'B1',prompt:'Ich kann es kaum glauben, dass er umzieht.',promptEn:'I can hardly believe that he is moving.',parts:['かれが','ひっこすとは','しんじられません。']},
{level:'B1',prompt:'Wenn ich Zeit hätte, würde ich dich besuchen.',promptEn:'If I had time, I would visit you.',parts:['じかんが','あれば','あいに','いきます。']},
{level:'B1',prompt:'Ich habe mich entschieden, früher aufzustehen.',promptEn:'I decided to wake up earlier.',parts:['もっと','はやく','おきる','ことにしました。']},
{level:'B1',prompt:'Man hat beschlossen, das Treffen zu verschieben.',promptEn:'It was decided to postpone the meeting.',parts:['かいぎは','えんきする','ことに','なりました。']},
{level:'B1',prompt:'Ich bin nicht sicher, ob ich rechtzeitig ankomme.',promptEn:'I am not sure if I will arrive on time.',parts:['まにあうか','どうか','わかりません。']},
{level:'B1',prompt:'Kaum ging ich hinaus, fing es an zu regnen.',promptEn:'As soon as I stepped outside, it started raining.',parts:['そとに','でたとたんに','あめが','ふりました。']},
{level:'B1',prompt:'Ich möchte das Paket ohne Öffnen zurückgeben.',promptEn:'I want to return the package without opening it.',parts:['あけない','ままで','にもつを','かえしたいです。']},
{level:'B1',prompt:'Es kann sein, dass der Zug Verspätung hat.',promptEn:'The train might be delayed.',parts:['でんしゃが','おくれる','かも','しれません。']},
{level:'B1',prompt:'Es ist nicht so, dass ich Gemüse nicht mag.',promptEn:'It is not that I dislike vegetables.',parts:['やさいが','きらいな','わけでは','ありません。']},
{level:'B1',prompt:'Ich bin gerade dabei, die E-Mail zu schreiben.',promptEn:'I am just about to write the email.',parts:['いまから','めーるを','かく','ところです。']},
{level:'B1',prompt:'Seit ich umgezogen bin, ist der Arbeitsweg kürzer.',promptEn:'Since I moved, the commute has become shorter.',parts:['ひっこしてから','つうきんが','みじかく','なりました。']},
{level:'B1',prompt:'Falls etwas passiert, sag mir sofort Bescheid.',promptEn:'If anything happens, let me know right away.',parts:['なにか','あったら','すぐに','れんらくして','ください。']},
{level:'B1',prompt:'Ich werde die Rechnung in bar bezahlen.',promptEn:'I will pay the bill in cash.',parts:['おかいけいは','げんきんで','はらう','つもりです。']},
{level:'B1',prompt:'Könnten Sie das bitte noch einmal überprüfen?',promptEn:'Could you please check that once more?',parts:['もう','いちど','かくにんして','いただけますか。']},
{level:'B1',prompt:'Dieses Restaurant ist nicht nur günstig, sondern auch lecker.',promptEn:'This restaurant is not only cheap, but also delicious.',parts:['この','みせは','やすいだけでなく','おいしいです。']},
{level:'B1',prompt:'Vor der Reise habe ich eine Liste gemacht.',promptEn:'Before the trip I made a list.',parts:['りょこうの','まえに','りすとを','つくっておきました。']},
{level:'B1',prompt:'Nach langem Überlegen habe ich diesen Kurs gewählt.',promptEn:'After thinking long, I chose this course.',parts:['ながく','かんがえた','すえに','このこーすを','えらびました。']},
{level:'B2',prompt:'Aufgrund des starken Regens wurde der Zug gestoppt.',promptEn:'Due to heavy rain, the train service was suspended.',parts:['大雨のため、','電車は','運転を','見合わせました。']},
{level:'B2',prompt:'Trotz der Schwierigkeiten gab er nicht auf.',promptEn:'Despite the difficulties, he did not give up.',parts:['困難に','にもかかわらず、','彼は','あきらめなかった。']},
{level:'B2',prompt:'Je nach Situation kann sich die Entscheidung ändern.',promptEn:'Depending on the situation, the decision may change.',parts:['状況によって、','決定が','変わる','ことがある。']},
{level:'B2',prompt:'Nicht nur günstig, sondern auch die Qualität ist hoch.',promptEn:'Not only is it cheap, the quality is also very high.',parts:['安い','だけでなく、','品質も','非常に','高い。']},
{level:'B2',prompt:'Ich versuche, jeden Tag zehn Minuten zu lesen.',promptEn:'I try to read for ten minutes every day.',parts:['毎日','十分だけ','読書する','ようにしている。']},
{level:'B2',prompt:'Es heißt, dass dieses Geschäft bald schließt.',promptEn:'I heard that this shop will close soon.',parts:['この店は','もうすぐ','閉店する','そうだ。']},
{level:'B2',prompt:'Im Vergleich zum Vorjahr ist der Umsatz gestiegen.',promptEn:'Compared to last year, sales increased significantly.',parts:['昨年に','比べて、','売上が','大きく','伸びた。']},
{level:'B2',prompt:'Mit zunehmender Digitalisierung ändert sich unsere Arbeitsweise.',promptEn:'Along with digitalization, the way we work is changing.',parts:['デジタル化に','伴って、','働き方も','変わって','きている。']},
{level:'B2',prompt:'Unabhängig vom Alter kann jeder teilnehmen.',promptEn:'Anyone can participate regardless of age.',parts:['年齢に','かかわらず、','誰でも','参加','できます。']},
{level:'B2',prompt:'Aufgrund der Daten haben wir den Plan angepasst.',promptEn:'Based on the data, we adjusted the plan.',parts:['データに','基づいて、','計画を','見直しました。']},
{level:'B2',prompt:'Es ist bequem, andererseits aber auch ziemlich teuer.',promptEn:'It is convenient, but on the other hand quite expensive.',parts:['便利だが、','一方で','費用も','かなり','かかる。']},
{level:'B2',prompt:'Da ich das Meeting vergaß, entschuldigte ich mich sofort.',promptEn:'Since I forgot the meeting, I apologized immediately.',parts:['会議を','忘れたので、','すぐに','謝罪','しました。']},
{level:'B2',prompt:'Ich werde die Unterlagen bis Freitag fertigstellen.',promptEn:'I will finish the documents by Friday.',parts:['金曜日までに','資料を','作成して','おきます。']},
{level:'B2',prompt:'Ohne vorherige Anmeldung ist kein Eintritt möglich.',promptEn:'Entry is not possible without prior registration.',parts:['事前の','登録なしでは','入場','できません。']},
{level:'B2',prompt:'Diese Lösung ist für unser Team am sinnvollsten.',promptEn:'This solution makes the most sense for our team.',parts:['この方法は','チームにとって','最も','現実的','だ。']},
{level:'B2',prompt:'Trotz des Versprechens kam keine Antwort zurück.',promptEn:'Despite the promise, no reply came back.',parts:['約束した','ものの、','返事が','来なかった。']},
{level:'B2',prompt:'Während er zu Hause arbeitete, kümmerte sie sich um die Kinder.',promptEn:'While he worked from home, she took care of the kids.',parts:['彼は','在宅勤務をし、','彼女は','子供の','世話をした。']},
{level:'B2',prompt:'Es ist unvermeidlich, dass sich Termine manchmal verschieben.',promptEn:'It is unavoidable that schedules sometimes shift.',parts:['日程が','変更になるのは','避けられない','ことだ。']},
{level:'B2',prompt:'Auf Basis des Feedbacks verbessern wir die App.',promptEn:'Based on feedback, we are improving the app.',parts:['意見を','踏まえて、','アプリを','改善','しています。']},
{level:'B2',prompt:'Nur heute ist der Eintritt für Studenten frei.',promptEn:'Only today, admission is free for students.',parts:['本日に','限り、','学生は','入場無料','です。']},
{level:'B2',prompt:'Je mehr wir diskutieren, desto klarer wird das Ziel.',promptEn:'The more we discuss, the clearer the goal becomes.',parts:['議論すれば','するほど、','目標が','明確に','なる。']},
{level:'B2',prompt:'Selbst bei Regen findet das Fest wie geplant statt.',promptEn:'Even if it rains, the festival will take place as planned.',parts:['雨天の','場合でも、','祭りは','予定通り','行われる。']},
{level:'B2',prompt:'Er scheint den Vertrag noch nicht gelesen zu haben.',promptEn:'He seems not to have read the contract yet.',parts:['彼は','まだ','契約書を','読んでいない','ようだ。']},
{level:'B2',prompt:'Soweit ich weiß, gibt es keine weiteren Fehler.',promptEn:'As far as I know, there are no further errors.',parts:['私の','知る限り、','他に','誤りは','ない。']},
{level:'B2',prompt:'Im Gegensatz zur Prognose blieb es den ganzen Tag sonnig.',promptEn:'Contrary to the forecast, it stayed sunny all day.',parts:['予報に','反して、','一日中','晴れて','いた。']},
{level:'B2',prompt:'Um Kosten zu senken, verglichen wir mehrere Anbieter.',promptEn:'To reduce costs, we compared several providers.',parts:['費用を','抑えるため、','複数の','会社を','比較した。']},
{level:'B2',prompt:'Es ist wichtig, die Balance zwischen Arbeit und Freizeit zu halten.',promptEn:'It is important to keep a balance between work and free time.',parts:['仕事と','プライベートの','両立が','とても','重要だ。']}
];
let sentenceLevel='';
function startSentencePractice(lvl){if(typeof lvl==='string')sentenceLevel=lvl;const pool=sentenceExercises.map((x,i)=>({x,i})).filter(o=>!sentenceLevel||o.x.level===sentenceLevel).map(o=>o.i);sentencePractice={order:rand(pool).slice(0,Math.min(8,pool.length)),pos:0,correct:0,built:[],answered:null,choices:null};renderSentencePractice()}
function renderSentencePractice(){const p=sentencePractice;if(!p)return;const lvBar=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${['','A1','A2','B1','B2'].map(l=>`<button type="button" class="btn ${sentenceLevel===l?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-sent-lvl="${l}">${l||L('Alle','All')}</button>`).join('')}</div>`;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('🧱 Satzbau abgeschlossen','🧱 Sentence builder complete')}</span><div style="font-size:48px;margin:14px">${p.correct>=Math.ceil(p.order.length*0.75)?'🏆':'💪'}</div><h2>${p.correct} ${L('von','of')} ${p.order.length} ${L('Sätzen richtig','sentences correct')}</h2><p>${p.correct>=Math.ceil(p.order.length*0.75)?L('Sehr gut! Die Satzteile sitzen.','Great job! You nailed the word order.'):L('Sieh dir die Lösungen an und versuche es noch einmal.','Check the solutions and try again.')}</p>${lvBar}<button id="sentenceAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="sentenceBack" class="btn secondary wide" style="margin-top:10px">${L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;view.querySelectorAll('[data-sent-lvl]').forEach(b=>b.onclick=()=>startSentencePractice(b.dataset.sentLvl));$('#sentenceAgain').onclick=()=>startSentencePractice(sentenceLevel);$('#sentenceBack').onclick=()=>{sentencePractice=null;render()};return}const ex=sentenceExercises[p.order[p.pos]],pr=isEn()&&ex.promptEn?ex.promptEn:ex.prompt;if(!p.choices)p.choices=rand(ex.parts.map((_,i)=>i));const builtHtml=p.built.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${p.built.map((idx,pos)=>`<button type="button" class="btn secondary" data-sentence-rm="${pos}" style="min-height:36px;padding:5px 10px;font-size:18px" lang="ja"${p.answered!==null?' disabled':''}>${esc(ex.parts[idx])}${p.answered===null?' ×':''}</button>`).join('')}</div>`:`<span class="muted">${L('Tippe die Satzteile in der richtigen Reihenfolge an','Tap the parts in the correct order')}</span>`;view.innerHTML=`<section class="card"><div class="row"><span class="pill">🧱 ${L('Satzbau','Sentence builder')} · ${esc(ex.level||'A1')}</span><span class="muted">${L('Satz','Sentence')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}${lvBar}<p class="muted" style="text-align:center">${L('Setze die Teile zum japanischen Satz zusammen.','Arrange the parts into a Japanese sentence.')}</p><div class="feedback" style="text-align:center;font-size:19px"><b>${esc(pr)}</b></div><div class="question" lang="ja" style="font-size:clamp(18px,5vw,26px);min-height:64px;display:flex;align-items:center;justify-content:center">${builtHtml}</div><div class="answers">${p.choices.map(i=>`<button class="answer" data-sentence-token="${i}" ${p.built.includes(i)||p.answered!==null?'disabled':''} lang="ja">${esc(ex.parts[i])}</button>`).join('')}</div><div class="row"><button id="sentenceUndo" class="btn secondary" ${!p.built.length||p.answered!==null?'disabled':''}>${L('↩ Letztes entfernen','↩ Undo last')}</button><button id="sentenceReset" class="btn secondary" ${!p.built.length||p.answered!==null?'disabled':''}>${L('Zurücksetzen','Reset')}</button></div>${p.answered!==null?`<div class="feedback" role="status">${p.answered?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtige Reihenfolge: ','💡 Correct order: ')+'<span lang="ja">'+esc(ex.parts.join(' '))+'</span>'}<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button id="sentenceSpeak" type="button" class="btn secondary" style="min-height:36px;padding:6px 12px">${L('🔊 Satz anhören','🔊 Listen')}</button>${mineBtnHtml(ex.parts.join(' '),pr,'')}</div></div><button id="sentenceNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Nächster Satz →','Next sentence →')}</button>`:p.built.length===ex.parts.length?`<button id="sentenceCheck" class="btn wide" style="margin-top:12px">${L('Antwort prüfen','Check answer')}</button>`:''}<button id="sentenceExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;bindMineButtons(view);view.querySelectorAll('[data-sent-lvl]').forEach(b=>b.onclick=()=>startSentencePractice(b.dataset.sentLvl));view.querySelectorAll('[data-sentence-token]').forEach(b=>b.onclick=()=>{if(p.answered!==null)return;p.built.push(Number(b.dataset.sentenceToken));renderSentencePractice()});view.querySelectorAll('[data-sentence-rm]').forEach(b=>b.onclick=()=>{if(p.answered!==null)return;p.built.splice(Number(b.dataset.sentenceRm),1);renderSentencePractice()});if($('#sentenceUndo'))$('#sentenceUndo').onclick=()=>{p.built.pop();renderSentencePractice()};if($('#sentenceReset'))$('#sentenceReset').onclick=()=>{p.built=[];renderSentencePractice()};if($('#sentenceCheck'))$('#sentenceCheck').onclick=()=>{p.answered=p.built.every((x,i)=>x===i);state.total++;if(p.answered){p.correct++;state.correct++;state.xp+=10;recordActivity('answers',1,10)}else recordActivity('answers',1,0);playFeedback(p.answered);streak();save();renderSentencePractice()};if($('#sentenceSpeak'))$('#sentenceSpeak').onclick=()=>speakJapanese(ex.parts.join(''));if($('#sentenceNext'))$('#sentenceNext').onclick=()=>{p.pos++;p.built=[];p.answered=null;p.choices=null;renderSentencePractice()};$('#sentenceExit').onclick=()=>{sentencePractice=null;render()}}
function startClozePractice(){clozePractice={order:rand(sentenceExercises.map((_,i)=>i)).slice(0,6),pos:0,correct:0,selected:null,choices:null,hole:null};renderClozePractice()}
function renderClozePractice(){const p=clozePractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('✍️ Lückentext abgeschlossen','✍️ Cloze practice complete')}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${L('von','of')} ${p.order.length} ${L('Lücken richtig','blanks correct')}</h2><p>${p.correct>=5?L('Sehr gut! Du erinnerst dich an die Satzteile.','Great job! You remember the sentence parts.'):L('Prüfe die Lösungen und versuche es noch einmal.','Check the solutions and try again.')}</p><button id="clozeAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="clozeBack" class="btn secondary wide" style="margin-top:10px">${L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;$('#clozeAgain').onclick=startClozePractice;$('#clozeBack').onclick=()=>{clozePractice=null;render()};return}const ex=sentenceExercises[p.order[p.pos]],pr=isEn()&&ex.promptEn?ex.promptEn:ex.prompt;if(p.hole===null)p.hole=Math.floor(Math.random()*ex.parts.length);const answer=ex.parts[p.hole];if(!p.choices){const pool=[...new Set(sentenceExercises.flatMap(x=>x.parts).filter(x=>x!==answer))];p.choices=rand([answer,...rand(pool).slice(0,3)])}const prompt=ex.parts.map((x,i)=>i===p.hole?'＿＿＿':x).join(' ');view.innerHTML=`<section class="card"><div class="row"><span class="pill">${L('✍️ Lückentext','✍️ Fill in the blank')}</span><span class="muted">${L('Satz','Sentence')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${L('Wähle den Satzteil, der die Lücke sinnvoll ergänzt.','Choose the part that completes the sentence.')}</p><div class="feedback" style="text-align:center"><b>${esc(pr)}</b></div><div class="question" lang="ja" style="font-size:clamp(20px,6vw,32px)">${esc(prompt)}</div><div class="answers">${p.choices.map((x,i)=>`<button data-cloze="${i}" class="answer ${p.selected!==null?(x===answer?'correct':i===p.selected?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${p.selected!==null?`<div class="feedback">${p.choices[p.selected]===answer?L('✅ Richtig!','✅ Correct!'):L('💡 Gesucht: ','💡 Answer: ')+esc(answer)}</div><button id="clozeNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="clozeExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;view.querySelectorAll('[data-cloze]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.cloze);const ok=p.choices[p.selected]===answer;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderClozePractice()});if($('#clozeNext'))$('#clozeNext').onclick=()=>{p.pos++;p.selected=null;p.choices=null;p.hole=null;renderClozePractice()};$('#clozeExit').onclick=()=>{clozePractice=null;render()}}
function startTypingPractice(){typingPractice={order:rand(grammarNotes.map((_,i)=>i)).slice(0,6),pos:0,correct:0,submitted:null,ok:false};renderTypingPractice()}
function renderTypingPractice(){const p=typingPractice;if(!p)return;if(p.pos>=p.order.length){view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('⌨️ Tippübung abgeschlossen','⌨️ Typing practice complete')}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${L('von','of')} ${p.order.length} ${L('Sätzen richtig','sentences correct')}</h2><p>${p.correct>=5?L('Sehr gut! Du hast die japanischen Beispiele sicher getippt.','Great job! You typed the Japanese examples accurately.'):L('Sieh dir die Lösungen an und versuche es noch einmal.','Check the solutions and try again.')}</p><button id="typingAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="typingBack" class="btn secondary wide" style="margin-top:10px">${L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;$('#typingAgain').onclick=startTypingPractice;$('#typingBack').onclick=()=>{typingPractice=null;render()};return}const g=grammarEntry(p.order[p.pos]);view.innerHTML=`<section class="card"><div class="row"><span class="pill">${L('⌨️ Japanisch tippen','⌨️ Type Japanese')}</span><span class="muted">${L('Satz','Sentence')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${L('Tippe den Beispielsatz auf Japanisch. Leerzeichen werden beim Prüfen ignoriert.','Type the example sentence in Japanese. Spaces are ignored.')}</p><div class="feedback" style="text-align:center"><b>${esc(g[3])}</b></div>${p.submitted===null?`<label for="typingAnswer">${L('Japanischer Satz','Japanese sentence')}<br><input id="typingAnswer" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;margin-top:8px;font-size:20px" placeholder="ここに入力"></label><button id="typingCheck" class="btn wide">${L('Antwort prüfen','Check answer')}</button>`:`<div class="feedback">${p.ok?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Lösung: ','💡 Solution: ')+esc(g[2])}<br><small>${L('Deine Eingabe:','Your answer:')} ${esc(p.submitted)}</small></div><button id="typingNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`}<button id="typingExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;if($('#typingCheck'))$('#typingCheck').onclick=()=>{const value=$('#typingAnswer').value;if(!value.trim())return;p.submitted=value;p.ok=value.replace(/\s+/g,'')===g[2].replace(/\s+/g,'');state.total++;if(p.ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,p.ok?10:0);playFeedback(p.ok);streak();save();renderTypingPractice()};if($('#typingNext'))$('#typingNext').onclick=()=>{p.pos++;p.submitted=null;p.ok=false;renderTypingPractice()};$('#typingExit').onclick=()=>{typingPractice=null;render()}}
function startListeningPractice(){
 const order=rand(grammarNotes.map((_,i)=>i)).slice(0,Math.min(6,grammarNotes.length));
 listeningPractice={order,pos:0,correct:0,selected:null,options:null,heard:false,revealed:false};
 renderListeningPractice();
}
function renderListeningPractice(){
 const p=listeningPractice;if(!p)return;
 if(p.pos>=p.order.length){
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('🎧 Hörübung abgeschlossen','🎧 Listening practice complete')}</span><div style="font-size:48px;margin:14px">${p.correct>=5?'🏆':'💪'}</div><h2>${p.correct} ${L('von','of')} ${p.order.length} ${L('richtig','correct')}</h2><p>${p.correct>=5?L('Sehr gut! Du hast die Sätze sicher verstanden.','Great job! You understood the sentences well.'):L('Höre die Sätze noch einmal und versuche es erneut.','Listen to the sentences again and retry.')}</p><button id="listeningAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="listeningBack" class="btn secondary wide" style="margin-top:10px">${L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;
  $('#listeningAgain').onclick=startListeningPractice;
  $('#listeningBack').onclick=()=>{listeningPractice=null;render()};
  return;
 }
 const index=p.order[p.pos],g=grammarEntry(index);
 if(!p.options){
  const pool=rand(grammarNotes.map((x,i)=>({x:grammarEntry(i),i})).filter(x=>x.i!==index&&x.x[3]!==g[3]));
  p.options=rand([{i:index,text:g[3]},...pool.slice(0,3).map(x=>({i:x.i,text:x.x[3]}))]);
 }
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">${L('🎧 Reine Höraufgaben','🎧 Listening only')}</span><span class="muted">${L('Frage','Question')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${L('Höre den japanischen Satz an. Welche deutsche Bedeutung passt?','Listen to the Japanese sentence. Which meaning matches?')}</p><button id="listeningPlay" class="btn wide">${L('🔊 Japanischen Satz anhören','🔊 Listen to sentence')}</button>${p.heard&&!p.revealed?`<button id="listeningReveal" class="btn secondary wide" style="margin-top:10px">${L('Ich habe zugehört · Antworten anzeigen','I listened · Show choices')}</button>`:''}${p.revealed?`<div class="answers">${p.options.map((x,n)=>`<button data-listening-choice="${n}" class="answer ${p.selected!==null?(x.i===index?'correct':x===p.options[p.selected]?'wrong':''):''}" ${p.selected!==null?'disabled':''}>${esc(x.text)}</button>`).join('')}</div>`:''}${p.selected!==null?`<div class="feedback" role="status">${p.options[p.selected].i===index?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(g[3])}<br><small lang="ja">${esc(g[2])}</small></div><button id="listeningNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="listeningExit" class="btn secondary wide" style="margin-top:10px">${L('Abbrechen / zur Übersicht','Exit practice')}</button></section>`;
 $('#listeningPlay').onclick=()=>{speakJapanese(g[2]);p.heard=true;renderListeningPractice()};
 if($('#listeningReveal'))$('#listeningReveal').onclick=()=>{p.revealed=true;renderListeningPractice()};
 view.querySelectorAll('[data-listening-choice]').forEach(b=>b.onclick=()=>{if(p.selected!==null)return;p.selected=Number(b.dataset.listeningChoice);const ok=p.options[p.selected].i===index;state.total++;if(ok){p.correct++;state.correct++;state.xp+=10}recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();renderListeningPractice()});
 if($('#listeningNext'))$('#listeningNext').onclick=()=>{p.pos++;p.selected=null;p.options=null;p.heard=false;p.revealed=false;renderListeningPractice()};
 $('#listeningExit').onclick=()=>{listeningPractice=null;render()};
}

function speechRecCtor(){return window.SpeechRecognition||window.webkitSpeechRecognition||null}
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
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('🗣️ Shadowing abgeschlossen','🗣️ Shadowing complete')}</span><div style="font-size:48px;margin:14px">${p.good>=Math.ceil(p.order.length*0.75)?'🏆':'💪'}</div><h2>${L(`${p.good} von ${p.order.length} Sätzen sicher nachgesprochen`,`${p.good} of ${p.order.length} sentences repeated confidently`)}</h2><p>${L('Sprich jeden Satz klar und im gleichen Rhythmus wie das Original nach.','Repeat each sentence clearly and in the same rhythm as the original.')}</p><button id="shadowAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="shadowBack" class="btn secondary wide" style="margin-top:10px">${tab==='shadowing'?L('← Zur Praxis','← Back to Practice'):L('Zur Grammatikübersicht','Back to Grammar')}</button></section>`;
  $('#shadowAgain').onclick=()=>startShadowingPractice(p.level);
  $('#shadowBack').onclick=backFn;
  return;
 }
 const g=grammarEntry(p.order[p.pos]),Rec=speechRecCtor();
 view.innerHTML=`${tab==='shadowing'?subBackBtn('practice','Praxis')+subModeBar([['shadowing',L('🎙️ Shadowing','🎙️ Shadowing')],['speechCheck',L('🎤 Sprach-Check','🎤 Speech Check')]],'shadowing'):''}<section class="card"><div class="row"><span class="pill">${L('🎙️ Shadowing-Studio','🎙️ Shadowing Studio')}</span><span class="muted">${L('Satz','Sentence')} ${p.pos+1}/${p.order.length}</span></div>${progress(p.pos,p.order.length)}<p class="muted" style="text-align:center">${L('Original anhören, eigene Stimme lokal aufnehmen (nur im RAM) &amp; im A/B-Vergleich gegenhören.','Listen to the original, record your voice locally (RAM only) &amp; compare A/B.')}</p><div class="feedback" style="text-align:center"><b>${esc(g[3])}</b></div><div class="row" style="gap:8px;margin:8px 0"><button id="shadowPlay" type="button" class="btn" style="flex:1">🔊 Original</button><button id="shadowSlow" type="button" class="btn secondary" style="flex:1">${L('🐢 Langsam','🐢 Slow')}</button></div>${p.played?`<div class="question" lang="ja" style="font-size:clamp(20px,6vw,30px)">${esc(g[2])}</div>`:''}<button id="shadowRecBtn" type="button" class="btn ${p.isRecording?'danger':'secondary'} wide" style="margin-top:8px">${p.isRecording?L('⏹ Aufnahme stoppen','⏹ Stop recording'):L('🎙️ Eigene Stimme aufnehmen','🎙️ Record your voice')}</button>${p.recErr?`<div class="feedback" role="alert">${esc(p.recErr)}</div>`:''}${p.recUrl?`<div class="feedback" style="margin-top:10px"><small class="muted">${L('Deine Aufnahme (nur lokal im Arbeitsspeicher):','Your recording (local RAM only):')}</small><audio id="shadowAudio" controls src="${p.recUrl}" style="width:100%;margin-top:6px"></audio><button id="shadowAB" type="button" class="btn secondary wide" style="margin-top:8px">${L('🔁 A/B-Vergleich (Original → Du)','🔁 A/B Compare (Original → You)')}</button></div>`:''}${p.played&&p.selected===null&&Rec?`<button id="shadowMic" type="button" class="btn secondary wide" style="margin-top:8px">${p.micActive?L('⏹ Erkennung stoppen','⏹ Stop recognition'):L('🗣️ Aussprache-Text prüfen (optional)','🗣️ Check spoken text (optional)')}</button>`:''}${p.micError?`<div class="feedback" role="alert">${esc(p.micError)}</div>`:''}${p.micText?`<div class="feedback" role="status">${p.micMatch?L(`✅ Gut erkannt: „${esc(p.micText)}“`,`✅ Recognized well: “${esc(p.micText)}”`):L(`🎤 Erkannt: „${esc(p.micText)}“ – vergleiche mit dem Satz oben und bewerte selbst.`,`🎤 Heard: “${esc(p.micText)}” — compare with the sentence above and rate yourself.`)}</div>`:''}${p.selected!==null?`<div class="feedback">${p.selected?L('✅ Als sicher markiert. +10 XP','✅ Marked as confident. +10 XP'):L('🔁 Für mehr Übung markiert.','🔁 Marked for more practice.')}</div><button id="shadowNext" class="btn wide">${p.pos===p.order.length-1?L('Ergebnis ansehen','See result'):L('Nächster Satz →','Next sentence →')}</button>`:p.played?`<div class="answers" style="margin-top:10px"><button id="shadowGood" class="answer">${L('Ich habe sicher nachgesprochen','I repeated it confidently')}</button><button id="shadowAgainOnce" class="answer">${L('Noch einmal üben','Practice again')}</button></div>`:''}<button id="shadowExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;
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
   p.recErr=L('Lokale Audio-Aufnahme wird von diesem Browser nicht unterstützt.','This browser does not support local audio recording.');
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
   p.recErr=L('Mikrofonzugriff verweigert oder nicht verfügbar.','Microphone access denied or unavailable.');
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
  if('speechSynthesis' in window){
   const synth=window.speechSynthesis;
   const u=new SpeechSynthesisUtterance(g[2]);
   u.lang='ja-JP';u.rate=Number(state.speed)||0.85;
   const v=selectedJaVoice();if(v)u.voice=v;
   u.onend=()=>setTimeout(playMine,250);
   u.onerror=playMine;
   synth.cancel();if(synth.paused)synth.resume();synth.speak(u);
   setTimeout(playMine,Math.min(7000,Math.max(1800,g[2].length*240)));
  }else playMine();
 };
 if($('#shadowMic'))$('#shadowMic').onclick=()=>{
  if(p.micActive){stopMic();p.micActive=false;renderShadowingPractice();return}
  stopMic();p.micError='';p.micText='';p.micMatch=null;
  let rec;try{rec=new Rec()}catch(err){p.micError=L('Mikrofon konnte nicht gestartet werden.','Could not start the microphone.');renderShadowingPractice();return}
  activeRec=rec;rec.lang='ja-JP';rec.interimResults=false;rec.maxAlternatives=3;p.micActive=true;renderShadowingPractice();
  rec.onresult=e=>{const alts=[];const res=e.results&&e.results[0];if(res){for(let i=0;i<res.length;i++)if(res[i]&&res[i].transcript)alts.push(res[i].transcript)}p.micText=alts[0]||'';const targetNorm=normJa(g[2]);const kj=kanjiMap.get(g[2])||'';const kjNorm=kj?normJa(kj.replace(/\{([^|]+)\|[^}]+\}/g,'$1')):'';p.micMatch=alts.some(a=>{const na=normJa(a);return na&&(na===targetNorm||(kjNorm&&na===kjNorm))});p.micActive=false;activeRec=null;renderShadowingPractice()};
  rec.onerror=e=>{const code=e&&e.error||'unknown';if(code==='aborted'){p.micActive=false;activeRec=null;return}const msgs={'not-allowed':L('Mikrofonzugriff wurde verweigert.','Microphone access was denied.'),'service-not-allowed':L('Mikrofonzugriff wurde verweigert.','Microphone access was denied.'),'no-speech':L('Keine Sprache erkannt. Bitte erneut versuchen.','No speech detected. Please try again.'),'audio-capture':L('Kein Mikrofon gefunden.','No microphone found.'),'network':L('Spracherkennung benötigt ggf. Internet.','Speech recognition may need an internet connection.')};p.micError=msgs[code]||(L('Spracherkennung fehlgeschlagen','Speech recognition failed')+' ('+code+').');p.micActive=false;activeRec=null;renderShadowingPractice()};
  rec.onend=()=>{if(p.micActive){p.micActive=false;activeRec=null;renderShadowingPractice()}};
  try{rec.start()}catch(err){p.micError=L('Aufnahme konnte nicht gestartet werden.','Could not start recording.');p.micActive=false;activeRec=null;renderShadowingPractice()}
 };
 if($('#shadowGood'))$('#shadowGood').onclick=()=>{stopMic();p.micActive=false;p.isRecording=false;p.selected=true;p.good++;state.xp+=10;recordActivity('answers',1,10);playFeedback(true);streak();save();renderShadowingPractice()};
 if($('#shadowAgainOnce'))$('#shadowAgainOnce').onclick=()=>{stopMic();p.micActive=false;p.isRecording=false;p.selected=false;renderShadowingPractice()};
 if($('#shadowNext'))$('#shadowNext').onclick=()=>{stopMic();revokeShadowUrl(p);p.pos++;p.played=false;p.selected=null;p.micActive=false;p.isRecording=false;p.micText='';p.micMatch=null;p.micError='';p.recErr='';renderShadowingPractice()};
 $('#shadowExit').onclick=backFn;
}
// Hörverständnis-Aufgaben (A1–B2): [id, level, title, jpText, deTranslation, question, options, correctIndex]
const listeningTasks=[
 ['l_a1_1','A1','Begrüßung & Uhrzeit','おはようございます。いま はちじです。きょうは がっこうへ いきます。','Guten Morgen. Es ist jetzt acht Uhr. Heute gehe ich zur Schule.','Wie spät ist es in der Durchsage?',['Sieben Uhr','Acht Uhr','Neun Uhr','Zehn Uhr'],1],
 ['l_a1_2','A1','Im Café','すみません、おちゃを ください。それから、あまい けーきも ひとつ おねがいします。','Entschuldigung, bitte einen Tee. Außerdem noch ein süßes Stück Kuchen.','Was bestellt die Person neben dem Tee?',['Kaffee','Wasser','Einen Kuchen','Ein Sandwich'],2],
 ['l_a1_3','A1','Familie','これは わたしの かぞくです。ちちは いしゃです。ははは せんせいです。','Das ist meine Familie. Mein Vater ist Arzt. Meine Mutter ist Lehrkraft.','Welchen Beruf hat die Mutter?',['Ärztin','Lehrkraft','Köchin','Ingenieurin'],1],
 ['l_a2_1','A2','Am Bahnhof','つぎの でんしゃは さんばんせんから でます。とうきょうゆきは じゅうごふんに はっしゃします。','Der nächste Zug fährt von Gleis 3 ab. Der Zug nach Tokio fährt um 15 Minuten nach der vollen Stunde ab.','Von welchem Gleis fährt der Zug ab?',['Gleis 1','Gleis 2','Gleis 3','Gleis 4'],2],
 ['l_a2_2','A2','Wochenendplan','あしたは あめかもしれません。ですから、こうえんへ いかないで、いえで えいがを みます。','Morgen regnet es vielleicht. Deshalb gehe ich nicht in den Park, sondern sehe zu Hause einen Film.','Was macht die Person morgen voraussichtlich?',['In den Park gehen','Einen Film zu Hause sehen','Einkaufen fahren','Arbeiten'],1],
 ['l_a2_3','A2','Beim Einkaufen','この あおい かばんは いくらですか。さんぜんえん です。じゃ、それを ください。','Wie viel kostet diese blaue Tasche? 3.000 Yen. Dann nehme ich sie bitte.','Wie viel kostet die blaue Tasche?',['1.000 Yen','2.000 Yen','3.000 Yen','5.000 Yen'],2],
 ['l_b1_1','B1','Terminänderung','すみません、あしたの かいぎですが、ごぜん じゅうじから ごご にじに かわりました。しりょうは まえの ひまでに おくってください。','Entschuldigung, die Besprechung morgen wurde von 10 Uhr vormittags auf 14 Uhr nachmittags verschoben. Bitte senden Sie die Unterlagen bis zum Vortag.','Wann findet die Besprechung jetzt statt?',['10 Uhr vormittags','12 Uhr mittags','14 Uhr nachmittags','16 Uhr nachmittags'],2],
 ['l_b1_2','B1','Arztpraxis','あしたは げつようびですが、びょういんは やすみです。かようびの あさ くじから うけつけを はじめます。','Morgen ist Montag, aber die Klinik hat geschlossen. Am Dienstag ab 9 Uhr morgens öffnet die Anmeldung wieder.','Wann öffnet die Anmeldung?',['Montag um 9 Uhr','Dienstag um 9 Uhr','Dienstag um 14 Uhr','Mittwoch um 8 Uhr'],1],
 ['l_b1_3','B1','Wetterbericht','きょうの ごごは かぜが つよくなり、よるには あめが ふるでしょう。でかける ときは かさを わすれないでください。','Heute Nachmittag wird der Wind stärker, und am Abend wird es wohl regnen. Vergessen Sie beim Hinausgehen Ihren Regenschirm nicht.','Was empfiehlt der Wetterbericht?',['Sonnencreme mitzunehmen','Warme Schuhe anzuziehen','Einen Regenschirm nicht zu vergessen','Das Fenster offen zu lassen'],2],
 ['l_b2_1','B2','Unternehmensmeldung','きぎょうの しゅうえきは さくねんに くらべて ぞうかしましたが、ざいりょうひの じょうしょうにより りえきりつは ていかしました。','Der Umsatz des Unternehmens ist im Vergleich zum Vorjahr gestiegen, jedoch sank die Gewinnmarge aufgrund steigender Materialkosten.','Warum ist die Gewinnmarge gesunken?',['Wegen geringerer Nachfrage','Wegen steigender Materialkosten','Wegen neuer Steuern','Wegen fehlender Mitarbeiter'],1],
 ['l_b2_2','B2','Energiepolitik','せいふは さいせいかのうえねるぎーの きょうきゅうを かくだいする ほうしんを しめし、たいようこうはつでんと ふうりょくはつでんへの とうしを ふやす よていです。','Die Regierung kündigte an, die Versorgung mit erneuerbaren Energien auszubauen, und plant, die Investitionen in Solar- und Windkraft zu erhöhen.','Was plant die Regierung zu erhöhen?',['Kohleimporte','Investitionen in Solar- und Windkraft','Strompreise','Die Zahl neuer Autobahnen'],1],
 ['l_b2_3','B2','Gesundheitsversorgung','ちいきいりょうの じんざいぶそくを かいぜんするため、びょういんは よぼういがくの けんしゅうと でーたぶんせきの かつようを すすめている。','Um den Fachkräftemangel in der regionalen Gesundheitsversorgung zu verbessern, fördert das Krankenhaus Schulungen in Präventivmedizin und den Einsatz von Datenanalyse.','Welche Maßnahme wird im Bericht genannt?',['Schließung kleiner Kliniken','Förderung von Präventivmedizin-Schulungen und Datenanalyse','Erhöhung der Parkgebühren','Verkürzung der Sprechzeiten'],1]
];
let listeningComp=null;
function startListeningComp(levelFilterVal=''){const en=listeningTasks.filter(t=>isLevelEnabled(t[1])),base=en.length?en:listeningTasks,lv=levelFilterVal&&base.some(t=>t[1]===levelFilterVal)?levelFilterVal:'',pool=base.filter(t=>!lv||t[1]===lv);listeningComp={level:lv,order:rand(pool),pos:0,score:0,played:false,showText:false,selected:null};renderListeningComp()}
function renderListeningComp(){const c=listeningComp;if(!c)return;const en=listeningTasks.filter(t=>isLevelEnabled(t[1])),base=en.length?en:listeningTasks,lvChips=['',...enabledLevelList()],backHtml=tab==='listeningComp'?subBackBtn('practice','Praxis'):'',bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{listeningComp=null;tab=b.dataset.hubBack;render()});if(c.pos>=c.order.length){view.innerHTML=`${backHtml}<section class="card hero" style="text-align:center"><span class="pill">${L('🎧 Hörverständnis abgeschlossen','🎧 Listening practice complete')}</span><div style="font-size:48px;margin:14px">${c.score>=Math.ceil(c.order.length*0.75)?'🏆':'💪'}</div><h2>${c.score} ${L('von','of')} ${c.order.length} ${L('Aufgaben richtig','correct')}</h2><p>${L('Gute Arbeit! Wiederhole gerne Aufgaben auf einem höheren Niveau.','Great job! Try a higher level whenever you are ready.')}</p><div class="row" style="justify-content:center;gap:8px;margin-bottom:12px">${lvChips.map(l=>`<button class="btn ${l===c.level?'':'secondary'}" data-lc-level="${l}">${l||L('Alle','All')}</button>`).join('')}</div><button id="lcAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="lcBack" class="btn secondary wide" style="margin-top:10px">${tab==='listeningComp'?L('← Zur Praxis','← Back to Practice'):L('Zur Grammatikübersicht','Back to grammar')}</button></section>`;bindBack();view.querySelectorAll('[data-lc-level]').forEach(b=>b.onclick=()=>startListeningComp(b.dataset.lcLevel));$('#lcAgain').onclick=()=>startListeningComp(c.level);$('#lcBack').onclick=()=>{listeningComp=null;if(tab==='listeningComp')tab='practice';render()};return}const t=c.order[c.pos],le=listeningEn(t),lTitle=le?le[0]:t[2],lTrans=le?le[1]:t[4],lQ=le?le[2]:t[5],lOpts=le?le[3]:t[6],doneCount=base.filter(x=>(state.listenDone||{})[x[0]]).length,ok=c.selected===t[7];view.innerHTML=`${backHtml}<section class="card"><div class="row"><span class="pill">🎧 ${esc(t[1])} · ${esc(lTitle)}</span><span class="muted">${c.pos+1}/${c.order.length}</span></div>${progress(c.pos,c.order.length)}<div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">${lvChips.map(l=>`<button class="btn ${l===c.level?'':'secondary'}" style="padding:8px 12px;min-height:36px" data-lc-level="${l}">${l||L('Alle','All')}</button>`).join('')}</div><p class="muted" style="text-align:center">${L('Höre dir den kurzen Text an und beantworte die Frage.','Listen to the short clip and answer the question.')} (${doneCount}/${base.length} ${L('gelöst','done')})</p><div class="row" style="gap:8px;margin:12px 0"><button id="lcPlay" class="btn" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="lcSlow" class="btn secondary" style="flex:1">${L('🐢 Langsam anhören','🐢 Slow')}</button></div>${c.played&&c.selected===null&&!c.showText?`<button id="lcReveal" class="btn secondary wide" style="margin-bottom:10px">${L('Transkript als Hilfe zeigen','Show transcript hint')}</button>`:''}${(c.showText||c.selected!==null)?`<div class="feedback" lang="ja" style="font-size:17px;line-height:1.7">${esc(t[3])}</div>`:''}${c.selected!==null&&t[1]==='B2'?kanjiHelp(t[3],'B2-Ziel'):c.selected!==null&&t[1]==='B1'?kanjiHelp(t[3],'B1-Ziel'):''}<h3 style="margin-top:16px">${esc(lQ)}</h3><div class="answers">${lOpts.map((opt,i)=>`<button class="answer ${c.selected!==null?(i===t[7]?'correct':i===c.selected?'wrong':''):''}" data-lc-ans="${i}" ${c.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${c.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +15 XP','✅ Correct! +15 XP'):L('💡 Richtig wäre: ','💡 Correct answer: ')+esc(lOpts[t[7]])}<br><small>${esc(lTrans)}</small></div><button id="lcNext" class="btn wide">${c.pos===c.order.length-1?L('Ergebnis ansehen','See result'):L('Nächste Aufgabe →','Next →')}</button>`:''}<button id="lcExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;bindBack();view.querySelectorAll('[data-lc-level]').forEach(b=>b.onclick=()=>startListeningComp(b.dataset.lcLevel));$('#lcPlay').onclick=()=>{speakJapanese(t[3]);if(!c.played){c.played=true;renderListeningComp()}};$('#lcSlow').onclick=()=>{speakJapanese(t[3],0.7);if(!c.played){c.played=true;renderListeningComp()}};if($('#lcReveal'))$('#lcReveal').onclick=()=>{c.showText=true;renderListeningComp()};view.querySelectorAll('[data-lc-ans]').forEach(b=>b.onclick=()=>{if(c.selected!==null)return;c.selected=Number(b.dataset.lcAns);const ok=c.selected===t[7];state.total++;if(ok){state.correct++;state.xp+=15;c.score++;state.listenDone=state.listenDone||{};state.listenDone[t[0]]=true;recordActivity('listenings',1,15)}playFeedback(ok);streak();save();renderListeningComp();scheduleAutoNext(ok,'#lcNext')});if($('#lcNext'))$('#lcNext').onclick=()=>{c.pos++;c.played=false;c.showText=false;c.selected=null;renderListeningComp()};$('#lcExit').onclick=()=>{listeningComp=null;if(tab==='listeningComp')tab='practice';render()}}
let grammarQuery='';
function renderGrammar(){if(grammarPractice){renderGrammarPractice();return}if(sentencePractice){renderSentencePractice();return}if(clozePractice){renderClozePractice();return}if(typingPractice){renderTypingPractice();return}if(listeningPractice){renderListeningPractice();return}if(shadowingPractice){renderShadowingPractice();return}if(listeningComp){renderListeningComp();return}const gq=grammarQuery.trim().toLowerCase();const filtered=grammarNotes.map((_,i)=>({i,g:grammarEntry(i)})).filter(({g})=>!gq||(g[0]+' '+g[1]+' '+g[2]+' '+g[3]).toLowerCase().includes(gq));view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('🧩 Grammatik verstehen','🧩 Grammar Guide')}</h2><p class="muted">${grammarNotes.length} ${L('Regeln mit Beispielen. In der Übung erkennst du die passende Regel am japanischen Satz.','rules with examples. Practice spotting each rule in a real sentence.')}</p><button id="grammarStart" class="btn wide">${L('🧠 10-Fragen-Übung starten','🧠 Start 10-question quiz')}</button><button id="sentenceStart" class="btn secondary wide" style="margin-top:10px">${L('🧱 Satzbau üben','🧱 Sentence builder')}</button><button id="clozeStart" class="btn secondary wide" style="margin-top:10px">${L('✍️ Lückentext üben','✍️ Fill in the blank')}</button><button id="typingStart" class="btn secondary wide" style="margin-top:10px">${L('⌨️ Japanisch tippen','⌨️ Type Japanese')}</button><button id="listeningStart" class="btn secondary wide" style="margin-top:10px">${L('🎧 Reine Höraufgaben','🎧 Listening only')}</button><button id="listenCompStart" class="btn secondary wide" style="margin-top:10px">${L('🎧 Hörverständnis-Aufgaben','🎧 Listening comprehension')}</button><input id="grammarSearch" class="cat-search" type="search" value="${esc(grammarQuery)}" placeholder="${L('🔍 Regel suchen (z. B. て, から, B1)…','🔍 Search grammar rule (e.g. て, から, B1)…')}" style="margin-top:12px;margin-bottom:0"></section>${filtered.map(({i,g})=>`<section class="card"><h3>${i+1}. ${esc(g[0])}</h3><p>${esc(g[1])}</p><div class="feedback"><b lang="ja">${esc(g[2])}</b><br><small>${esc(g[3])}</small></div><button class="btn secondary" data-grammar-say="${i}">${L('🔊 Anhören','🔊 Listen')}</button></section>`).join('')||`<section class="card empty">${L('Keine passende Grammatikregel gefunden.','No matching grammar rule found.')}</section>`}`;$('#grammarStart').onclick=startGrammarPractice;$('#sentenceStart').onclick=startSentencePractice;$('#clozeStart').onclick=startClozePractice;$('#typingStart').onclick=startTypingPractice;$('#listeningStart').onclick=startListeningPractice;$('#listenCompStart').onclick=()=>startListeningComp('');const gs=$('#grammarSearch');if(gs)gs.oninput=e=>{grammarQuery=e.target.value;const pos=gs.selectionStart;renderGrammar();const ns=$('#grammarSearch');if(ns){ns.focus();try{ns.setSelectionRange(pos,pos)}catch{}}};view.querySelectorAll('[data-grammar-say]').forEach(b=>b.onclick=()=>speakJapanese(grammarNotes[Number(b.dataset.grammarSay)][2]))}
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
  unlockEasterEgg('dictMagic',L('✨ Magisches Wort im Wörterbuch entdeckt!','✨ Magic word found in the dictionary!'));
 }else if(!['にじ','じしん','はなび','さくら'].includes(q)){window._lastDictMagic=''}
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card${magicClass}"><h2>${L('🔎 Wörterbuch & Lesezeichen','🔎 Dictionary & Bookmarks')}</h2><p class="muted">${idx.length} ${L('Einträge durchsuchen (Kana, Kanji, Romaji oder Deutsch).','entries to search (Kana, Kanji, Romaji, or English).')}</p><input id="dictSearch" type="search" placeholder="${L('Wort suchen, z. B. ねこ, Katze, neko, 経済…','Search words, e.g. ねこ, cat, neko, 経済…')}" value="${esc(dictQuery)}" aria-label="${L('Wörterbuch durchsuchen','Search dictionary')}" style="width:100%;padding:11px 13px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin:6px 0 10px"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${['','A1','A2','B1','B2'].map(lv=>`<button class="btn ${lv===dictLevel?'':'secondary'}" style="padding:7px 11px;min-height:36px" data-dlvl="${lv}" aria-pressed="${lv===dictLevel}">${lv||L('Alle','All')}</button>`).join('')}<button class="btn ${dictOnlySaved?'':'secondary'}" style="padding:7px 11px;min-height:36px" id="dictSavedToggle" aria-pressed="${dictOnlySaved}">${L('⭐ Lesezeichen','⭐ Bookmarks')} (${bmCount})</button></div>${bmCount?`<button id="dictPracticeBm" class="btn secondary wide" style="margin-bottom:10px">🔁 ${L('Lesezeichen üben','Practice bookmarks')} (${Math.min(10,bmCount)})</button>`:''}<p class="muted" style="font-size:13px;margin:4px 0 10px">${hits.length} ${L('Treffer','matches')}${hits.length>shown.length?` · ${L('zeige erste','showing first')} ${shown.length}`:''}</p>${shown.length?shown.map((x,n)=>{const bm=isBookmarked(x.key),showK=x.kRaw&&(x.lvl==='B2'||(x.lvl==='B1'&&state.kanjiHelp)),ex=exampleMap.get(x.key);return `<div class="feedback" style="margin:8px 0;padding:12px"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:150px"><b lang="ja" style="font-size:17px">${esc(x.jp)}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(x.lvl)}</span>${x.edited?` <span class="pill" style="font-size:11px;padding:2px 7px;background:var(--accent-soft);color:var(--accent)">${L('✏️ Korrigiert','✏️ Edited')}</span>`:''}${showK?`<div lang="ja" style="font-size:15px;margin-top:2px">${esc(x.kRaw).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')}</div>`:''}${state.romaji?`<small class="muted" style="display:block">${esc(x.rom)}</small>`:''}<div style="margin-top:2px">${esc(x.de)}</div>${ex?`<small class="muted" lang="ja" style="display:block;margin-top:4px">${esc(ex[0])}</small>`:''}${(()=>{const vf=factByJp(x.jp);return vf?`<small style="display:block;margin-top:4px;color:var(--accent)">💡 ${esc(isEn()?vf[5]:vf[4])}</small>`:''})()}<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><a class="ext-pill" href="${ytSearchUrl(x.jp+' 日本語')}" target="_blank" rel="noopener noreferrer">▶ YT</a><a class="ext-pill" href="${ytmSearchUrl(x.jp+' 歌詞')}" target="_blank" rel="noopener noreferrer">🎵 YTM</a></div></div><div style="display:flex;gap:6px;flex:0 0 auto;flex-wrap:wrap;justify-content:flex-end;max-width:118px"><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dsay="${n}" aria-label="${L('Aussprechen','Speak')}">🔊</button><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dbm="${n}" aria-label="${L('Lesezeichen umschalten','Toggle bookmark')}" aria-pressed="${bm}">${bm?'⭐':'☆'}</button><button class="btn secondary" style="padding:6px 10px;min-height:38px" data-ddeck="${n}" aria-label="${L('Zur Lern-Liste hinzufügen','Add to custom deck')}">📁</button>${isConjugableWord(x.jp)?`<button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dconj="${n}" aria-label="${L('Konjugieren','Conjugate')}">📐</button>`:''}<button class="btn secondary" style="padding:6px 10px;min-height:38px" data-dedit="${n}" aria-label="${L('Übersetzung korrigieren','Edit translation')}">✏️</button></div></div></div>`}).join(''):`<p class="muted empty">${L('Keine passenden Wörter gefunden.','No matching words found.')}</p>`}${hits.length>shown.length?`<button id="dictMore" class="btn secondary wide" style="margin-top:10px">${L('Mehr anzeigen','Show more')} (${hits.length-shown.length})</button>`:''}</section>`;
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
 "öffnen": "open",
 "hinausgehen": "go out",
 "geben": "give",
 "beginnen": "begin",
 "überlegen / nachdenken": "think / consider",
 "nachschlagen / prüfen": "look up / check",
 "schreiben": "write",
 "hören / fragen": "hear / ask",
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
 "zurückgeben": "give back",
 "wissen": "know",
 "gehen / spazieren": "walk",
 "laufen / rennen": "run",
 "machen / herstellen": "make",
 "benutzen": "use",
 "denken / meinen": "think / believe",
 "verstehen": "understand",
 "bekommen": "receive",
 "stehen bleiben / übernachten": "stop / stay overnight",
 "enden / fertig werden": "end / finish",
 "stehen / aufstehen": "stand / stand up",
 "tun / machen": "do / make",
 "kommen": "come",
 "groß": "big",
 "klein": "small",
 "teuer / hoch": "expensive / high",
 "günstig": "cheap",
 "neu": "new",
 "lecker": "delicious",
 "kalt": "cold",
 "gut": "good",
 "heiß": "hot",
 "spaßig / schön": "fun",
 "schwierig": "difficult",
 "beschäftigt": "busy",
 "ruhig": "quiet",
 "praktisch": "convenient",
 "gesund / munter": "healthy / lively",
 "mögen": "to like",
 "wichtig / wertvoll": "important / precious",
 "berühmt": "famous",
 "sich öffnen / öffnen": "open (by itself) / open (something)",
 "sich schließen / schließen": "close (by itself) / close (something)",
 "beginnen (selbst / starten)": "begin / start (something)",
 "enden / beenden": "end / finish (something)",
 "angehen / einschalten": "turn on (by itself) / switch on",
 "ausgehen / ausschalten": "go off / switch off",
 "herauskommen / herausholen": "come out / take out",
 "hineingehen / hineintun": "go in / put in",
 "fallen / fallen lassen": "fall / drop",
 "steigen / heben": "rise / raise",
 "sinken / senken": "go down / lower",
 "sich ändern / ändern": "change / change (something)",
 "stehen bleiben / anhalten": "stop / stop (something)",
 "sich bewegen / bewegen": "move / move (something)",
 "kaputtgehen / kaputtmachen": "break / break (something)",
 "geheilt sein / reparieren": "be fixed / repair",
 "gefunden werden / finden": "be found / find",
 "sich versammeln / sammeln": "gather / collect",
 "zunehmen / erhöhen": "increase / increase (something)",
 "abnehmen / reduzieren": "decrease / reduce",
 "が → intransitiv (Tür geht von selbst auf).": "が → intransitive (the door opens by itself).",
 "を → transitiv (jemand schließt das Fenster).": "を → transitive (someone closes the window).",
 "が → intransitiv (Besprechung beginnt).": "が → intransitive (the meeting begins).",
 "を → transitiv (Arbeit beenden).": "を → transitive (finish the work).",
 "を → transitiv (Licht einschalten).": "を → transitive (switch on the light).",
 "が → intransitiv (Fernseher geht aus).": "が → intransitive (the TV goes off).",
 "を → transitiv (Buch herausholen).": "を → transitive (take out a book).",
 "に → intransitiv (in das Zimmer gehen).": "に → intransitive (go into the room).",
 "を → transitiv (Handy fallen lassen).": "を → transitive (drop the phone).",
 "が → intransitiv (Preis steigt).": "が → intransitive (the price rises).",
 "を → transitiv (Temperatur senken).": "を → transitive (lower the temperature).",
 "が → intransitiv (Plan ändert sich).": "が → intransitive (the plan changes).",
 "を → transitiv (Auto anhalten).": "を → transitive (stop the car).",
 "が → intransitiv (Maschine läuft).": "が → intransitive (the machine runs).",
 "が → intransitiv (Stuhl geht kaputt).": "が → intransitive (the chair breaks).",
 "を → transitiv (Uhr reparieren).": "を → transitive (repair the clock).",
 "が → intransitiv (Schlüssel taucht auf).": "が → intransitive (the key turns up).",
 "が/で → intransitiv (alle kommen zusammen).": "が/で → intransitive (everyone comes together).",
 "を → transitiv (Zeit vergrößern).": "を → transitive (increase the time).",
 "が → intransitiv (Menge nimmt ab).": "が → intransitive (the amount decreases).",
 "Herzklopfen (Aufregung/Nervosität)": "heart pounding (excitement/nervousness)",
 "voller Vorfreude": "full of anticipation",
 "fließend (Sprache)": "fluent (language)",
 "gerade noch / knapp": "just barely",
 "blitzblank / glänzend": "sparkling / shiny",
 "genüsslich kauend": "munching happily",
 "faul herumliegen / grollen": "lazing around / rumbling",
 "hektisch / geschäftig": "hectic / busy",
 "freundlich lächelnd": "smiling warmly",
 "genervt / gereizt": "annoyed / irritated",
 "schwindelig / planlos": "dizzy / aimless",
 "flüssig / mühelos (lesen/reden)": "smoothly / effortlessly (reading/speaking)",
 "tief und fest (schlafen)": "fast asleep",
 "aus Versehen / unachtsam": "by mistake / carelessly",
 "ordentlich / fest": "properly / firmly",
 "gemütlich / entspannt": "leisurely / relaxed",
 "überrascht / erschrocken": "surprised / startled",
 "klar und deutlich": "clearly",
 "genau passend": "just right / a perfect fit",
 "erfrischt / befreit": "refreshed / relieved",
 "stark strömend (Regen)": "pouring (rain)",
 "wau wau (Hundegebell)": "woof woof (dog barking)",
 "miau (Katze)": "meow (cat)",
 "immer weiter / zügig": "steadily / more and more",
 "Essstäbchen": "chopsticks",
 "Regen": "rain",
 "Gott": "god",
 "Auster": "oyster",
 "Lachs (しゃけ)": "salmon (しゃけ)",
 "Wolke": "cloud",
 "Blume": "flower",
 "heiß (Wetter)": "hot (weather)",
 "schneiden": "to cut",
 "zurückkehren": "to return",
 "jetzt": "now",
 "Morgen": "morning",
 "Wille / Absicht": "will / intention",
 "Meer": "sea",
 "Vogel": "bird",
 "fallen (Regen)": "to fall (rain)",
 "Herbst": "autumn",
 "Brücke": "bridge",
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
 "schütteln / winken": "to shake / wave",
 "Leere / freier Platz": "empty / free space",
 "はし (H-T) = Stäbchen · はし (T-H) = Brücke.": "はし (H-L) = chopsticks · はし (L-H) = bridge.",
 "あめ (H-T) = Regen · あめ (T-H) = Bonbon.": "あめ (H-L) = rain · あめ (L-H) = candy.",
 "かみ (H-T) = Gott · かみ (T-H) = Papier/Haar.": "かみ (H-L) = god · かみ (L-H) = paper/hair.",
 "かき (H-T) = Auster · かき (T-H) = Kaki.": "かき (H-L) = oyster · かき (L-H) = persimmon.",
 "さけ (H-T) = Lachs · さけ (T-H) = Sake/Alkohol.": "さけ (H-L) = salmon · さけ (L-H) = sake/alcohol.",
 "くも (H-T) = Wolke · くも (T-H) = Spinne.": "くも (H-L) = cloud · くも (L-H) = spider.",
 "はな (T-H, Partikel fällt) = Blume · はな (Heiban) = Nase.": "はな (L-H, particle drops) = flower · はな (heiban) = nose.",
 "あつい (T-H-T) = heiß · あつい (T-H-H) = dick.": "あつい (L-H-L) = hot · あつい (L-H-H) = thick.",
 "きる (H-T) = schneiden · きる (T-H) = anziehen.": "きる (H-L) = cut · きる (L-H) = put on.",
 "かえる (H-T-T) = zurückkehren · かえる (T-H-H) = Frosch.": "かえる (H-L-L) = return · かえる (L-H-H) = frog.",
 "いま (H-T) = jetzt · いま (T-H) = Wohnzimmer.": "いま (H-L) = now · いま (L-H) = living room.",
 "あさ (H-T) = Morgen · あさ (T-H) = Hanf/Leinen.": "あさ (H-L) = morning · あさ (L-H) = hemp/linen.",
 "いし (H-T) = Wille · いし (T-H) = Stein.": "いし (H-L) = will · いし (L-H) = stone.",
 "うみ (H-T) = Meer · うみ (T-H) = Eiter.": "うみ (H-L) = sea · うみ (L-H) = pus.",
 "とり (T-H) = Vogel · とり (H-T) = regional/Sonderfall.": "とり (L-H) = bird · とり (H-L) = regional/special case.",
 "きく (T-H) = hören · きく (H-T) = Chrysantheme.": "きく (L-H) = hear · きく (H-L) = chrysanthemum.",
 "ふる (H-T) = fallen (Regen) · ふる (T-H) = schütteln.": "ふる (H-L) = fall (rain) · ふる (L-H) = shake.",
 "あき (H-T) = Herbst · あき (T-H) = Leere/Lücke.": "あき (H-L) = autumn · あき (L-H) = gap/vacancy.",
 "は markiert das Thema des Satzes.": "は marks the topic of the sentence.",
 "を markiert das direkte Objekt einer Handlung.": "を marks the direct object of an action.",
 "が markiert bei います/あります das Subjekt.": "が marks the subject with います/あります.",
 "へ zeigt die Richtung einer Bewegung an.": "へ shows the direction of a movement.",
 "の verbindet Nomen (Zugehörigkeit).": "の links nouns (possession).",
 "も bedeutet „auch“.": "も means “also”.",
 "で markiert den Ort einer aktiven Handlung.": "で marks the place of an active action.",
 "に markiert einen festen Zeitpunkt.": "に marks a fixed point in time.",
 "と steht für „mit“ (Begleitung/Partner).": "と means “with” (company/partner).",
 "から markiert den Ausgangspunkt („von/ab“).": "から marks the starting point (“from”).",
 "まで markiert das Ziel/Ende („bis“).": "まで marks the goal/end (“to, until”).",
 "で nennt das Verkehrsmittel oder Werkzeug.": "で names the means of transport or tool.",
 "Bei あります steht das vorhandene Ding mit が.": "With あります, the existing thing takes が.",
 "Bei わかります steht das Verstandene mit が.": "With わかります, what is understood takes が.",
 "Bei すき/きらい steht die Vorliebe mit が.": "With すき/きらい, the thing liked takes が.",
 "に markiert das Ziel von いく/くる/かえる.": "に marks the destination of いく/くる/かえる.",
 "Bei のる (einsteigen) steht das Verkehrsmittel mit に.": "With のる (board), the vehicle takes に.",
 "で markiert hier den Ort des Aussteigens (oder から für das Fahrzeug).": "で marks the place of getting off here (or から for the vehicle).",
 "に markiert den Empfänger beim Geben (あげる).": "に marks the recipient when giving (あげる).",
 "から/に markiert die Quelle beim Bekommen (もらう).": "から/に marks the source when receiving (もらう).",
 "より bildet Vergleiche („als“).": "より forms comparisons (“than”).",
 "を markiert das direkte Objekt (Film sehen).": "を marks the direct object (watch a film).",
 "Bei Naturerscheinungen wie あめが ふる steht が.": "Natural phenomena such as あめが ふる take が.",
 "Bei すむ (wohnen) steht der Wohnort mit に.": "With すむ (live), the place of residence takes に.",
 "に markiert den genauen Startzeitpunkt.": "に marks the exact starting time.",
 "で nennt den Ort der Handlung („in Tokio fotografiert“).": "で names the place of the action (“photographed in Tokyo”).",
 "までに bedeutet „bis spätestens zu“.": "までに means “by … at the latest”.",
 "に ordnet das Ereignis zeitlich ein.": "に places the event in time.",
 "Bei いく steht das Ziel mit に oder へ.": "With いく, the destination takes に or へ.",
 "を markiert das direkte Objekt von つたえる.": "を marks the direct object of つたえる.",
 "4:00 Uhr auf Japanisch": "4:00 in Japanese",
 "7:00 Uhr auf Japanisch": "7:00 in Japanese",
 "9:00 Uhr auf Japanisch": "9:00 in Japanese",
 "8:30 Uhr auf Japanisch": "8:30 in Japanese",
 "10 Minuten auf Japanisch": "10 minutes in Japanese",
 "Der 1. Tag des Monats": "The 1st day of the month",
 "Der 2. Tag des Monats": "The 2nd day of the month",
 "Der 3. Tag des Monats": "The 3rd day of the month",
 "Der 4. Tag des Monats": "The 4th day of the month",
 "Der 8. Tag des Monats": "The 8th day of the month",
 "Der 10. Tag des Monats": "The 10th day of the month",
 "Der 20. Tag des Monats": "The 20th day of the month",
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
 "3 Bücher": "3 books",
 "5 Dinge (allgemein)": "5 things (general)",
 "9 Dinge (allgemein)": "9 things (general)",
 "Bei 4 Uhr sagt man unregelmäßig よじ (nicht よんじ).": "4 o'clock is irregular: よじ (not よんじ).",
 "Bei 7 Uhr ist しちじ die Standardform.": "しちじ is the standard form for 7 o'clock.",
 "Bei 9 Uhr sagt man unregelmäßig くじ.": "9 o'clock is irregular: くじ.",
 "„halb“ nach einer vollen Stunde heißt はん.": "“half past” a full hour is はん.",
 "Bei 10 Minuten kommt der Lautwechsel zu っぷん.": "10 minutes has the sound change to っぷん.",
 "Der 1. des Monats heißt ついたち (いちにち = 1 Tag Dauer).": "The 1st of the month is ついたち (いちにち = a duration of 1 day).",
 "Der 2. Tag heißt unregelmäßig ふつか.": "The 2nd is irregular: ふつか.",
 "Der 3. Tag heißt みっか.": "The 3rd is みっか.",
 "Der 4. Tag heißt よっか (nicht mit ようか = 8. verwechseln!).": "The 4th is よっか (don't confuse it with ようか = 8th!).",
 "Der 8. Tag heißt ようか.": "The 8th is ようか.",
 "Der 10. Tag heißt とおか.": "The 10th is とおか.",
 "Der 20. Tag heißt unregelmäßig はつか.": "The 20th is irregular: はつか.",
 "Bei 300 wechselt ひゃく zu びゃく.": "At 300, ひゃく changes to びゃく.",
 "Bei 600 wird es zu ろっぴゃくえん.": "600 becomes ろっぴゃくえん.",
 "Bei 800 wird es zu はっぴゃくえん.": "800 becomes はっぴゃくえん.",
 "Bei 3.000 wechselt せん zu ぜん.": "At 3,000, せん changes to ぜん.",
 "Bei 8.000 wird es zu はっせんえん.": "8,000 becomes はっせんえん.",
 "1 Person = ひとり, 2 Personen = ふたり.": "1 person = ひとり, 2 people = ふたり.",
 "2 Personen heißt unregelmäßig ふたり.": "2 people is irregular: ふたり.",
 "4 Personen heißt よにん.": "4 people is よにん.",
 "ほん wechselt nach 1/6/8/10 zu っぽん.": "ほん changes to っぽん after 1/6/8/10.",
 "Nach 3 wechselt ほん zu ぼん.": "After 3, ほん changes to ぼん.",
 "まい zählt flache Dinge ohne Lautwechsel.": "まい counts flat things without sound changes.",
 "ひき wechselt nach 1/6/8/10 zu っぴき.": "ひき changes to っぴき after 1/6/8/10.",
 "Nach 3 wechselt ひき zu びき.": "After 3, ひき changes to びき.",
 "だい zählt Maschinen, Fahrzeuge und Geräte.": "だい counts machines, vehicles and devices.",
 "さつ zählt gebundene Bücher und Hefte.": "さつ counts bound books and notebooks.",
 "Die allgemeine Reihe: ひとつ, ふたつ, みっつ, よっつ, いつつ.": "The general series: ひとつ, ふたつ, みっつ, よっつ, いつつ.",
 "9 Dinge allgemein heißt ここのつ.": "9 things in the general series is ここのつ.",
 "Uhrzeit": "Time",
 "Datum": "Date",
 "Zählwort": "Counter",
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
 "尊敬語 für andere: いらっしゃる, 謙譲語 für dich: まいる.": "尊敬語 for others: いらっしゃる, 謙譲語 for yourself: まいる.",
 "Auch für „kommen“ gelten いらっしゃる und まいる.": "いらっしゃる and まいる also mean “to come”.",
 "おる ist die bescheidene Form für „sein/sich befinden“.": "おる is the humble form of “to be”.",
 "いただきます ist die bescheidene Form von たべる/のむ.": "いただきます is the humble form of たべる/のむ.",
 "Für essen und trinken identisch: めしあがる / いただく.": "Same for eating and drinking: めしあがる / いただく.",
 "はいけんする = „bescheiden anschauen“ (z. B. Unterlagen).": "はいけんする = “to look humbly” (e.g. at documents).",
 "もうします nutzt man z. B. bei der Vorstellung: やまだと もうします.": "もうします is used e.g. when introducing yourself: やまだと もうします.",
 "いたします = bescheidene Form für eigenes Handeln.": "いたします = humble form for your own actions.",
 "„Ich weiß nicht“ höflich: ぞんじません / しりません.": "Polite “I don't know”: ぞんじません / しりません.",
 "うかがう bedeutet bescheiden „fragen“ oder „besuchen“.": "うかがう means humbly “to ask” or “to visit”.",
 "おめにかかる = „die Ehre haben, jemanden zu treffen“.": "おめにかかる = “to have the honour of meeting someone”.",
 "おあげになる respektiert die gebende Person, ändert aber nicht die Richtung von あげる. さしあげる = bescheiden nach oben geben.": "おあげになる honors the giver without changing あげる's direction. さしあげる = humbly giving upward.",
 "さしあげる = bescheiden nach oben geben.": "さしあげる = humbly giving to someone higher.",
 "いただく ist die höfliche Form von もらう.": "いただく is the polite form of もらう.",
 "くださる drückt Respekt gegenüber dem Gebenden aus.": "くださる shows respect towards the giver.",
 "Typische Formel: しばらく おまちください.": "Typical phrase: しばらく おまちください.",
 "Auch für Briefe/Berichte nutzt man oft はいけんする.": "はいけんする is also often used for letters/reports.",
 "人 (Person) + 木 (Baum) → Eine Person ruht sich an einem Baum aus.": "人 (person) + 木 (tree) → a person rests against a tree.",
 "日 (Sonne) + 月 (Mond) → Sonne und Mond zusammen machen es hell.": "日 (sun) + 月 (moon) → sun and moon together make it bright.",
 "門 (Tor) + 耳 (Ohr) → Mit dem Ohr am Tor lauschen / hören.": "門 (gate) + 耳 (ear) → listening with an ear at the gate / to hear.",
 "田 (Reisfeld) + 力 (Kraft) → Kraft auf dem Reisfeld.": "田 (rice field) + 力 (power) → strength in the rice field.",
 "女 (Frau) + 子 (Kind) → Mutter liebt ihr Kind → mögen.": "女 (woman) + 子 (child) → a mother loves her child → to like.",
 "人 (Person) + 言 (Wort) → Zu den Worten eines Menschen stehen → vertrauen.": "人 (person) + 言 (word) → standing by one's words → to trust.",
 "田 (Feld/Kopf) + 心 (Herz) → Gedanken im Herz → denken.": "田 (field/head) + 心 (heart) → thoughts in the heart → to think.",
 "雨 (Regen) + 申 (Blitz) → Regenwolke mit Blitz → Strom.": "雨 (rain) + 申 (lightning) → rain cloud with lightning → electricity.",
 "馬 (Pferd) + 尺 (Maß) → Früher Poststation für Pferde → Bahnhof.": "馬 (horse) + 尺 (measure) → former post station for horses → station.",
 "人 (Person) + 動 (bewegen) → Mensch in Bewegung → arbeiten.": "人 (person) + 動 (move) → a person in motion → to work.",
 "木 + 木 → Zwei Bäume = Wäldchen.": "木 + 木 → two trees = a grove.",
 "木 + 木 + 木 → Drei Bäume = dichter Wald.": "木 + 木 + 木 → three trees = a dense forest.",
 "目 (Auge) + 儿 (Beine) → Laufendes Auge → sehen.": "目 (eye) + 儿 (legs) → a walking eye → to see.",
 "口 (Mund) + Schallwellen → sprechen / Wort.": "口 (mouth) + sound waves → to speak / word.",
 "言 (Wort) + 吾 (ich/fünf Münder) → Sprache.": "言 (word) + 吾 (I / five mouths) → language.",
 "言 (Wort) + 売 (verkaufen) → Wörter laut vorlesen.": "言 (word) + 売 (sell) → reading words aloud.",
 "Hand hält Pinsel über Blatt → schreiben.": "A hand holds a brush over paper → to write.",
 "言 (Wort) + 舌 (Zunge) → Mit der Zunge Worte formen → reden.": "言 (word) + 舌 (tongue) → forming words with the tongue → to talk.",
 "網 (Netz) + 貝 (Muschel/Geld) → Mit Geld einsammeln → kaufen.": "網 (net) + 貝 (shell/money) → gathering with money → to buy.",
 "士 + 買-Unterteil → Waren anbieten → verkaufen.": "士 + lower part of 買 → offering goods → to sell.",
 "Dach + 良 (gut) → Gut essen.": "Roof + 良 (good) → eating well.",
 "食-Radikal + 欠 (Mund weit offen) → trinken.": "食 radical + 欠 (mouth wide open) → to drink.",
 "Wagen von oben mit Rädern → Auto / Fahrzeug.": "A cart with wheels seen from above → car / vehicle.",
 "Zwei Torflügel → Tor.": "Two door wings → gate.",
 "門 (Tor) + 日 (Sonne) → Licht scheint durchs Tor → Zwischenraum / Zeit.": "門 (gate) + 日 (sun) → light shines through the gate → gap / time.",
 "日 (Sonne) + 寺 (Tempel) → Tempelglocke zur Zeit → Uhrzeit / Zeit.": "日 (sun) + 寺 (temple) → the temple bell on the hour → time.",
 "Dach über Moment → jetzt.": "A roof over a moment → now.",
 "Beine voran → vorher / voraus.": "Legs ahead → before / ahead.",
 "Pflanze sprießt aus der Erde → Leben / geboren.": "A plant sprouting from the earth → life / born.",
 "Kind (子) unter Dach beim Lernen → lernen / Schule.": "A child (子) under a roof studying → to learn / school.",
 "木 (Holz) + 交 (Kreuzung) → Ort des Austauschs → Schule.": "木 (wood) + 交 (crossing) → a place of exchange → school.",
 "Zwei Hände reichen sich → Freund.": "Two hands reaching out → friend.",
 "人 (Person) + 本 (Ursprung/Baum) → Körper.": "人 (person) + 本 (origin/tree) → body.",
 "Stilisiertes Herz → Herz / Geist.": "A stylised heart → heart / mind.",
 "Drei fließende Linien → Fluss.": "Three flowing lines → river.",
 "Drei Gipfel → Berg.": "Three peaks → mountain.",
 "ます-Form (höflich)": "ます-form (polite)",
 "ません-Form (höflich verneint)": "ません-form (polite neg.)",
 "ました-Form (höflich Verg.)": "ました-form (polite past)",
 "て-Form": "て-form",
 "ない-Form (verneint)": "ない-form (negative)",
 "た-Form (Vergangenheit)": "た-form (past)",
 "Volitionalform (lass uns / will)": "Volitional (let’s / want to)",
 "Potentialform (können)": "Potential (can)",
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
 ['おしえる','ichidan','unterrichten'],['わすれる','ichidan','vergessen'],['あける','ichidan','öffnen'],['でかける','ichidan','hinausgehen'],
 ['あげる','ichidan','geben'],['はじめる','ichidan','beginnen'],['かんがえる','ichidan','überlegen / nachdenken'],['しらべる','ichidan','nachschlagen / prüfen'],
 ['かく','godan','schreiben'],['きく','godan','hören / fragen'],['いく','godan','gehen'],['およぐ','godan','schwimmen'],
 ['はなす','godan','sprechen'],['まつ','godan','warten'],['しぬ','godan','sterben'],['よぶ','godan','rufen'],
 ['よむ','godan','lesen'],['のむ','godan','trinken'],['あそぶ','godan','spielen'],['かう','godan','kaufen'],
 ['とる','godan','nehmen'],['はいる','godan','hineingehen'],['かえす','godan','zurückgeben'],['しる','godan','wissen'],
 ['あるく','godan','gehen / spazieren'],['はしる','godan','laufen / rennen'],['つくる','godan','machen / herstellen'],['つかう','godan','benutzen'],
 ['おもう','godan','denken / meinen'],['わかる','godan','verstehen'],['もらう','godan','bekommen'],['とまる','godan','stehen bleiben / übernachten'],
 ['おわる','godan','enden / fertig werden'],['たつ','godan','stehen / aufstehen'],
 ['する','suru','tun / machen'],['くる','kuru','kommen']
];
const CONJ_ADJS=[
 ['おおきい','i','groß'],['ちいさい','i','klein'],['たかい','i','teuer / hoch'],['やすい','i','günstig'],
 ['あたらしい','i','neu'],['おいしい','i','lecker'],['さむい','i','kalt'],['いい','i','gut'],
 ['あつい','i','heiß'],['たのしい','i','spaßig / schön'],['むずかしい','i','schwierig'],['いそがしい','i','beschäftigt'],
 ['しずか','na','ruhig'],['べんり','na','praktisch'],['げんき','na','gesund / munter'],['すき','na','mögen'],
 ['たいせつ','na','wichtig / wertvoll'],['ゆうめい','na','berühmt']
];
const VERB_FORMS=[
 ['masu','ます-Form (höflich)'],['masen','ません-Form (höflich verneint)'],['mashita','ました-Form (höflich Verg.)'],
 ['te','て-Form'],['nai','ない-Form (verneint)'],['ta','た-Form (Vergangenheit)'],
 ['volitional','Volitionalform (lass uns / will)'],['potential','Potentialform (können)'],['passive','Passivform'],['causative','Kausativform (lassen)']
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
 const clsOpts=[['godan','Godan'],['ichidan','Ichidan'],['suru','Suru'],['kuru','Kuru'],['i',L('i-Adj','i-Adj')],['na',L('na-Adj','na-Adj')]];
 const quickWords=['たべる','いく','のむ','かく','はなす','する','くる','おおきい','いい','しずか'];
 const vLabels={masu:L('ます-Form (höflich)','ます-form (polite)'),masen:L('ません-Form (höflich verneint)','ません-form (polite neg.)'),mashita:L('ました-Form (höflich Verg.)','ました-form (polite past)'),te:L('て-Form','て-form'),nai:L('ない-Form (verneint)','ない-form (negative)'),ta:L('た-Form (Vergangenheit)','た-form (past)'),volitional:L('Volitional (lass uns…)','Volitional (let\'s…)'),potential:L('Potential (können)','Potential (can)'),passive:L('Passiv','Passive'),causative:L('Kausativ (lassen)','Causative (make/let)')};
 const aLabels={neg:L('Verneinung','Negative'),past:L('Vergangenheit','Past'),pastNeg:L('Vergangenheit verneint','Past negative'),te:L('て-Form (Verbindung)','て-form (connecting)')};
 const rows=w?(isAdj?[['dict',L('Grundform','Dictionary'),w],...ADJ_FORMS.map(([f])=>[f,aLabels[f]||f,conjugateAdj(w,cls,f)])]:[['dict',L('Grundform','Dictionary'),w],...VERB_FORMS.map(([f])=>[f,vLabels[f]||f,conjugateVerb(w,cls,f)])]):[];
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><h2>${L('📐 Verb- &amp; Adjektiv-Konjugator','📐 Verb &amp; Adjective Conjugator')}</h2><p class="muted">${L('Tippe ein japanisches Verb oder Adjektiv in Hiragana ein – alle Formen erscheinen sofort offline inkl. Vorlesen.','Enter any Japanese verb or adjective in Hiragana — all forms appear instantly offline with audio.')}</p><div class="row" style="gap:8px;margin:10px 0"><input id="cjInput" type="text" lang="ja" value="${esc(conjWord)}" placeholder="${L('z. B. たべる, いく, べんきょうする…','e.g. たべる, いく, べんきょうする…')}" style="flex:1;padding:11px 13px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;font-size:18px"><button id="cjGo" type="button" class="btn">${L('Berechnen','Conjugate')}</button></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${quickWords.map(qw=>`<button type="button" class="btn ${w===qw?'':'secondary'}" style="min-height:32px;padding:4px 9px;font-size:14px" lang="ja" data-cj-q="${qw}">${qw}</button>`).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 4px">${clsOpts.map(([id,lbl])=>`<button type="button" class="btn ${cls===id?'':'secondary'}" style="min-height:32px;padding:4px 10px;font-size:12px" data-cj-cls="${id}">${lbl}</button>`).join('')}</div><p class="muted" style="font-size:12px;margin:4px 0 10px">${L('Ausnahme wie はいる/かえる? Tippe oben einfach auf „Godan“.','Exception like はいる/かえる? Just tap "Godan" above.')}</p>${rows.length?`<table class="conj-table"><thead><tr><th style="text-align:left">${L('Form','Form')}</th><th style="text-align:left">${L('Japanisch','Japanese')}</th><th></th></tr></thead><tbody>${rows.map(([f,lbl,val],i)=>`<tr><td><small class="muted">${esc(lbl)}</small></td><td><b lang="ja" style="font-size:18px">${esc(val)}</b>${state.romaji?`<br><small class="muted">${esc(hiraganaToRomaji(val))}</small>`:''}</td><td style="text-align:right;width:48px"><button type="button" class="btn secondary" style="min-height:34px;padding:4px 9px" data-cj-say="${i}" aria-label="${L('Vorlesen','Speak')}">🔊</button></td></tr>`).join('')}</tbody></table>`:`<p class="muted empty">${L('Bitte gib ein Wort in Hiragana ein.','Please enter a word in Hiragana.')}</p>`}</section>`;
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
 ['あく','あける','sich öffnen / öffnen','どあが ［　］。','あく','が → intransitiv (Tür geht von selbst auf).'],
 ['しまる','しめる','sich schließen / schließen','まどを ［　］。','しめる','を → transitiv (jemand schließt das Fenster).'],
 ['はじまる','はじめる','beginnen (selbst / starten)','かいぎが ［　］。','はじまる','が → intransitiv (Besprechung beginnt).'],
 ['おわる','おえる','enden / beenden','しごとを ［　］。','おえる','を → transitiv (Arbeit beenden).'],
 ['つく','つける','angehen / einschalten','でんきを ［　］。','つける','を → transitiv (Licht einschalten).'],
 ['きえる','けす','ausgehen / ausschalten','てれびが ［　］。','きえる','が → intransitiv (Fernseher geht aus).'],
 ['でる','だす','herauskommen / herausholen','かばんから ほんを ［　］。','だす','を → transitiv (Buch herausholen).'],
 ['はいる','いれる','hineingehen / hineintun','へやに ［　］。','はいる','に → intransitiv (in das Zimmer gehen).'],
 ['おちる','おとす','fallen / fallen lassen','すまほを ［　］。','おとす','を → transitiv (Handy fallen lassen).'],
 ['あがる','あげる','steigen / heben','ねだんが ［　］。','あがる','が → intransitiv (Preis steigt).'],
 ['さがる','さげる','sinken / senken','おんどを ［　］。','さげる','を → transitiv (Temperatur senken).'],
 ['かわる','かえる','sich ändern / ändern','よていが ［　］。','かわる','が → intransitiv (Plan ändert sich).'],
 ['とまる','とめる','stehen bleiben / anhalten','くるまを ［　］。','とめる','を → transitiv (Auto anhalten).'],
 ['うごく','うごかす','sich bewegen / bewegen','きかいが ［　］。','うごく','が → intransitiv (Maschine läuft).'],
 ['こわれる','こわす','kaputtgehen / kaputtmachen','いすが ［　］。','こわれる','が → intransitiv (Stuhl geht kaputt).'],
 ['なおる','なおす','geheilt sein / reparieren','とけいを ［　］。','なおす','を → transitiv (Uhr reparieren).'],
 ['みつかる','みつける','gefunden werden / finden','かぎが ［　］。','みつかる','が → intransitiv (Schlüssel taucht auf).'],
 ['あつまる','あつめる','sich versammeln / sammeln','みんなで ［　］。','あつまる','が/で → intransitiv (alle kommen zusammen).'],
 ['ふえる','ふやす','zunehmen / erhöhen','じかんを ［　］。','ふやす','を → transitiv (Zeit vergrößern).'],
 ['へる','へらす','abnehmen / reduzieren','りょうが ［　］。','へる','が → intransitiv (Menge nimmt ab).']
];
function startTransDrill(){
 const items=rand(TRANS_PAIRS).slice(0,8).map(([vi,vt,de,sent,ans,note])=>({
  tag:'自動詞 / 他動詞',prompt:sent,sub:`${L('Paar','Pair')}: ${vi} / ${vt} (${tx(de)})`,
  answer:ans,options:rand([vi,vt,vi+'ます',vt+'ます'].slice(0,2).concat([vi+'ない',vt+'ない'].slice(0,2))),audio:sent.replace('［　］',ans),note:tx(note)
 }));
 drillState={kind:'trans',title:L('Transitiv / Intransitiv (自動詞・他動詞)','Transitive / Intransitive (自動詞・他動詞)'),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const ONOM_LIST=[
 ['どきどき','Herzklopfen (Aufregung/Nervosität)','はっぴょうの まえに どきどき します。'],
 ['わくわく','voller Vorfreude','りょこうが わくわく します。'],
 ['ぺらぺら','fließend (Sprache)','にほんごが ぺらぺら です。'],
 ['ぎりぎり','gerade noch / knapp','でんしゃに ぎりぎり まにあいました。'],
 ['ぴかぴか','blitzblank / glänzend','くつが ぴかぴか です。'],
 ['もぐもぐ','genüsslich kauend','ごはんを もぐもぐ たべます。'],
 ['ごろごろ','faul herumliegen / grollen','やすみの ひは いえで ごろごろ します。'],
 ['ばたばた','hektisch / geschäftig','きょうは 朝から ばたばた です。'],
 ['にこにこ','freundlich lächelnd','いつも にこにこ して います。'],
 ['いらいら','genervt / gereizt','じゅうたいで いらいら します。'],
 ['ふらふら','schwindelig / planlos','ねつが あって ふらふら します。'],
 ['すらすら','flüssig / mühelos (lesen/reden)','すらすら よめました。'],
 ['ぐっすり','tief und fest (schlafen)','きのうは ぐっすり ねました。'],
 ['うっかり','aus Versehen / unachtsam','うっかり わすれました。'],
 ['しっかり','ordentlich / fest','しっかり べんきょうします。'],
 ['のんびり','gemütlich / entspannt','おんせんで のんびり します。'],
 ['びっくり','überrascht / erschrocken','おおきな おとに びっくり しました。'],
 ['はっきり','klar und deutlich','はっきり いって ください。'],
 ['ぴったり','genau passend','この ふくは ぴったり です。'],
 ['すっきり','erfrischt / befreit','おふろの あとは すっきり します。'],
 ['ざあざあ','stark strömend (Regen)','あめが ざあざあ ふって います。'],
 ['わんわん','wau wau (Hundegebell)','いぬが わんわん ないて います。'],
 ['にゃあにゃあ','miau (Katze)','ねこが にゃあにゃあ ないて います。'],
 ['どんどん','immer weiter / zügig','どんどん じょうずに なります。']
];
function startOnomDrill(){
 const items=rand(ONOM_LIST).slice(0,8).map(([word,de,ex])=>{
  const pool=rand(ONOM_LIST.filter(x=>x[0]!==word)).slice(0,3).map(x=>tx(x[1]));
  return {tag:'擬音語・擬態語',prompt:word,sub:L('Was drückt diese Lautmalerei aus?','What does this sound word express?'),answer:tx(de),options:rand([tx(de),...pool]),audio:ex,note:`${L('Beispiel','Example')}: ${ex}`};
 });
 drillState={kind:'onom',title:L('Onomatopoesie / Lautmalerei','Onomatopoeia / Sound Words'),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
// Pitch-Accent: pattern array of 'H' or 'L' (true=H, false=L)
const PITCH_PAIRS=[
 ['はし',[1,0],'Essstäbchen','はし',[0,1],'Brücke','はし (H-T) = Stäbchen · はし (T-H) = Brücke.'],
 ['あめ',[1,0],'Regen','あめ',[0,1],'Bonbon','あめ (H-T) = Regen · あめ (T-H) = Bonbon.'],
 ['かみ',[1,0],'Gott','かみ',[0,1],'Papier / Haar','かみ (H-T) = Gott · かみ (T-H) = Papier/Haar.'],
 ['かき',[1,0],'Auster','かき',[0,1],'Kaki-Frucht','かき (H-T) = Auster · かき (T-H) = Kaki.'],
 ['さけ',[1,0],'Lachs (しゃけ)','さけ',[0,1],'Sake / Alkohol','さけ (H-T) = Lachs · さけ (T-H) = Sake/Alkohol.'],
 ['くも',[1,0],'Wolke','くも',[0,1],'Spinne','くも (H-T) = Wolke · くも (T-H) = Spinne.'],
 ['はな',[1,0],'Blume','はな',[0,1],'Nase','はな (T-H, Partikel fällt) = Blume · はな (Heiban) = Nase.'],
 ['あつい',[0,1,0],'heiß (Wetter)','あつい',[0,1,1],'dick (Buch)','あつい (T-H-T) = heiß · あつい (T-H-H) = dick.'],
 ['きる',[1,0],'schneiden','きる',[0,1],'anziehen','きる (H-T) = schneiden · きる (T-H) = anziehen.'],
 ['かえる',[1,0,0],'zurückkehren','かえる',[0,1,1],'Frosch','かえる (H-T-T) = zurückkehren · かえる (T-H-H) = Frosch.'],
 ['いま',[1,0],'jetzt','いま',[0,1],'Wohnzimmer','いま (H-T) = jetzt · いま (T-H) = Wohnzimmer.'],
 ['あさ',[1,0],'Morgen','あさ',[0,1],'Hanf / Leinen','あさ (H-T) = Morgen · あさ (T-H) = Hanf/Leinen.'],
 ['いし',[1,0],'Wille / Absicht','いし',[0,1],'Stein','いし (H-T) = Wille · いし (T-H) = Stein.'],
 ['うみ',[1,0],'Meer','うみ',[0,1],'Eiter','うみ (H-T) = Meer · うみ (T-H) = Eiter.'],
 ['とり',[0,1],'Vogel','とり',[1,0],'Torii-Tor (Region)','とり (T-H) = Vogel · とり (H-T) = regional/Sonderfall.'],
 ['きく',[0,1],'hören / fragen','きく',[1,0],'Chrysantheme','きく (T-H) = hören · きく (H-T) = Chrysantheme.'],
 ['ふる',[1,0],'fallen (Regen)','ふる',[0,1],'schütteln / winken','ふる (H-T) = fallen (Regen) · ふる (T-H) = schütteln.'],
 ['あき',[1,0],'Herbst','あき',[0,1],'Leere / freier Platz','あき (H-T) = Herbst · あき (T-H) = Leere/Lücke.']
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
  const answer=tx(target[2]),pool=rand([tx(d1),tx(d2),L('Wasser','water'),L('Berg','mountain'),L('Tag','day')]).filter((v,i,a)=>v!==answer&&a.indexOf(v)===i).slice(0,3);
  return {tag:'Pitch-Accent',prompt:`${target[0]} (${patLabel})`,promptHtml:`${renderPitchWord(target[0],target[1])}<div class="muted" style="font-size:13px;margin-top:4px">(${esc(patLabel)})</div>`,sub:L('Welches Wort passt zu diesem Betonungsmuster?','Which word matches this pitch pattern?'),answer,options:rand([answer,...pool]),audio:target[0],note:tx(note)};
 });
 drillState={kind:'pitch',title:'Pitch-Accent-Minimalpaare',items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const KANJI_MNEMONICS={
 '休':'人 (Person) + 木 (Baum) → Eine Person ruht sich an einem Baum aus.',
 '明':'日 (Sonne) + 月 (Mond) → Sonne und Mond zusammen machen es hell.',
 '聞':'門 (Tor) + 耳 (Ohr) → Mit dem Ohr am Tor lauschen / hören.',
 '男':'田 (Reisfeld) + 力 (Kraft) → Kraft auf dem Reisfeld.',
 '好':'女 (Frau) + 子 (Kind) → Mutter liebt ihr Kind → mögen.',
 '信':'人 (Person) + 言 (Wort) → Zu den Worten eines Menschen stehen → vertrauen.',
 '思':'田 (Feld/Kopf) + 心 (Herz) → Gedanken im Herz → denken.',
 '電':'雨 (Regen) + 申 (Blitz) → Regenwolke mit Blitz → Strom.',
 '駅':'馬 (Pferd) + 尺 (Maß) → Früher Poststation für Pferde → Bahnhof.',
 '働':'人 (Person) + 動 (bewegen) → Mensch in Bewegung → arbeiten.',
 '林':'木 + 木 → Zwei Bäume = Wäldchen.',
 '森':'木 + 木 + 木 → Drei Bäume = dichter Wald.',
 '見':'目 (Auge) + 儿 (Beine) → Laufendes Auge → sehen.',
 '言':'口 (Mund) + Schallwellen → sprechen / Wort.',
 '語':'言 (Wort) + 吾 (ich/fünf Münder) → Sprache.',
 '読':'言 (Wort) + 売 (verkaufen) → Wörter laut vorlesen.',
 '書':'Hand hält Pinsel über Blatt → schreiben.',
 '話':'言 (Wort) + 舌 (Zunge) → Mit der Zunge Worte formen → reden.',
 '買':'網 (Netz) + 貝 (Muschel/Geld) → Mit Geld einsammeln → kaufen.',
 '売':'士 + 買-Unterteil → Waren anbieten → verkaufen.',
 '食':'Dach + 良 (gut) → Gut essen.',
 '飲':'食-Radikal + 欠 (Mund weit offen) → trinken.',
 '車':'Wagen von oben mit Rädern → Auto / Fahrzeug.',
 '門':'Zwei Torflügel → Tor.',
 '間':'門 (Tor) + 日 (Sonne) → Licht scheint durchs Tor → Zwischenraum / Zeit.',
 '時':'日 (Sonne) + 寺 (Tempel) → Tempelglocke zur Zeit → Uhrzeit / Zeit.',
 '今':'Dach über Moment → jetzt.',
 '先':'Beine voran → vorher / voraus.',
 '生':'Pflanze sprießt aus der Erde → Leben / geboren.',
 '学':'Kind (子) unter Dach beim Lernen → lernen / Schule.',
 '校':'木 (Holz) + 交 (Kreuzung) → Ort des Austauschs → Schule.',
 '友':'Zwei Hände reichen sich → Freund.',
 '体':'人 (Person) + 本 (Ursprung/Baum) → Körper.',
 '心':'Stilisiertes Herz → Herz / Geist.',
 '川':'Drei fließende Linien → Fluss.',
 '山':'Drei Gipfel → Berg.'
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
  const clsLabel=v[1]==='ichidan'?L('Ichidan-Verb (る)','Ichidan verb (る)'):v[1]==='godan'?L('Godan-Verb','Godan verb'):v[1]==='suru'?L('Unregelmäßig (する)','Irregular (する)'):L('Unregelmäßig (くる)','Irregular (くる)');
  items.push({tag:clsLabel,prompt:`${v[0]} (${tx(v[2])})`,sub:`${L('Gesucht','Wanted')}: ${tx(f[1])}`,answer:ans,options:opts,audio:ans,note:`${v[0]} → ${ans} (${tx(f[1])}, ${clsLabel})`});
 };
 const pushAdj=items=>{
  const a=CONJ_ADJS[Math.floor(Math.random()*CONJ_ADJS.length)];
  const f=ADJ_FORMS[Math.floor(Math.random()*ADJ_FORMS.length)];
  const ans=conjugateAdj(a[0],a[1],f[0]);
  const pool=[...new Set(ADJ_FORMS.map(x=>conjugateAdj(a[0],a[1],x[0])).filter(x=>x!==ans))];
  const opts=rand([ans,...rand(pool).slice(0,3)]);
  const clsLabel=a[1]==='i'?L('い-Adjektiv','い-adjective'):L('な-Adjektiv','な-adjective');
  items.push({tag:clsLabel,prompt:`${a[0]} (${tx(a[2])})`,sub:`${L('Gesucht','Wanted')}: ${tx(f[1])}`,answer:ans,options:opts,audio:ans,note:`${a[0]} → ${ans} (${tx(f[1])}, ${clsLabel})`});
 };
 const items=[];
 if(conjMode==='a1a2'){for(let i=0;i<6;i++)pushVerb(items,basicForms);for(let i=0;i<2;i++)pushAdj(items)}
 else if(conjMode==='b1b2'){for(let i=0;i<8;i++)pushVerb(items,advForms)}
 else if(conjMode==='adj'){for(let i=0;i<8;i++)pushAdj(items)}
 else{for(let i=0;i<6;i++)pushVerb(items,VERB_FORMS);for(let i=0;i<2;i++)pushAdj(items)}
 drillState={kind:'conj',title:L('Verb- & Adjektiv-Konjugation','Verb & Adjective Conjugation'),items:rand(items),pos:0,score:0,selected:null};
 renderDrillsHub();
}
const PARTICLE_TASKS=[
 ['A1','わたし［　］ がくせいです。','は',['は','を','に','で'],'は markiert das Thema des Satzes.'],
 ['A1','みず［　］ のみます。','を',['を','が','に','へ'],'を markiert das direkte Objekt einer Handlung.'],
 ['A1','ねこ［　］ います。','が',['が','を','で','へ'],'が markiert bei います/あります das Subjekt.'],
 ['A1','がっこう［　］ いきます。','へ',['へ','を','で','の'],'へ zeigt die Richtung einer Bewegung an.'],
 ['A1','わたし［　］ ほんです。','の',['の','を','で','と'],'の verbindet Nomen (Zugehörigkeit).'],
 ['A1','わたし［　］ いきます。','も',['も','を','へ','まで'],'も bedeutet „auch“.'],
 ['A1','いえ［　］ べんきょうします。','で',['で','に','を','へ'],'で markiert den Ort einer aktiven Handlung.'],
 ['A1','しちじ［　］ おきます。','に',['に','で','を','が'],'に markiert einen festen Zeitpunkt.'],
 ['A1','ともだち［　］ はなします。','と',['と','を','に','で'],'と steht für „mit“ (Begleitung/Partner).'],
 ['A1','えき［　］ うちまで あるきます。','から',['から','まで','を','が'],'から markiert den Ausgangspunkt („von/ab“).'],
 ['A1','くうこう［　］ ばすで いきます。','まで',['まで','から','を','が'],'まで markiert das Ziel/Ende („bis“).'],
 ['A1','ばす［　］ かいしゃへ いきます。','で',['で','に','を','と'],'で nennt das Verkehrsmittel oder Werkzeug.'],
 ['A2','つくえの うえに ほん［　］ あります。','が',['が','を','で','へ'],'Bei あります steht das vorhandene Ding mit が.'],
 ['A2','にほんご［　］ わかります。','が',['が','を','で','に'],'Bei わかります steht das Verstandene mit が.'],
 ['A2','りんご［　］ すきです。','が',['が','を','で','へ'],'Bei すき/きらい steht die Vorliebe mit が.'],
 ['A2','あしたは がっこう［　］ いきます。','に',['に','で','を','が'],'に markiert das Ziel von いく/くる/かえる.'],
 ['A2','でんしゃ［　］ のります。','に',['に','を','で','が'],'Bei のる (einsteigen) steht das Verkehrsmittel mit に.'],
 ['A2','えき［　］ でんしゃを おります。','で',['で','を','に','から'],'で markiert hier den Ort des Aussteigens (oder から für das Fahrzeug).'],
 ['A2','はは［　］ ぷれぜんとを あげました。','に',['に','を','で','と'],'に markiert den Empfänger beim Geben (あげる).'],
 ['A2','せんせい［　］ ほんを もらいました。','から',['から','を','で','へ'],'から/に markiert die Quelle beim Bekommen (もらう).'],
 ['A2','なつ［　］ ふゆの ほうが さむいです。','より',['より','から','まで','と'],'より bildet Vergleiche („als“).'],
 ['A2','えいが［　］ みてから、ごはんを たべます。','を',['を','が','に','で'],'を markiert das direkte Objekt (Film sehen).'],
 ['A2','あめ［　］ ふって います。','が',['が','を','で','に'],'Bei Naturerscheinungen wie あめが ふる steht が.'],
 ['A2','とうきょう［　］ すんで います。','に',['に','で','を','へ'],'Bei すむ (wohnen) steht der Wohnort mit に.'],
 ['B1','かいぎは にじ［　］ はじまります。','に',['に','で','を','から'],'に markiert den genauen Startzeitpunkt.'],
 ['B1','この しゃしんは とうきょう［　］ とりました。','で',['で','に','を','が'],'で nennt den Ort der Handlung („in Tokio fotografiert“).'],
 ['B1','しけんは らいしゅう［　］ おわります。','までに',['までに','まで','で','が'],'までに bedeutet „bis spätestens zu“.'],
 ['B1','こんどの やすみ［　］ おんせんへ いきたいです。','に',['に','で','を','が'],'に ordnet das Ereignis zeitlich ein.'],
 ['B1','びょういん［　］ いって、くすりを もらいました。','に',['に','で','を','が'],'Bei いく steht das Ziel mit に oder へ.'],
 ['B1','じぶんの いけん［　］ はっきり つたえました。','を',['を','が','に','で'],'を markiert das direkte Objekt von つたえる.']
];
function startParticleDrill(){
 const items=rand(PARTICLE_TASKS).slice(0,10).map(([lv,sent,ans,opts,rule])=>({
  tag:`${L('Partikel','Particle')} · ${lv}`,prompt:sent,sub:L('Welche Partikel passt in die Lücke?','Which particle fits the gap?'),
  answer:ans,options:rand(opts),audio:sent.replace('［　］',ans),note:tx(rule)
 }));
 drillState={kind:'particle',title:'Partikel-Spezialtrainer',items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const COUNTER_TASKS=[
 ['Uhrzeit','4:00 Uhr auf Japanisch','よじ',['よんじ','よじ','しじ','よっじ'],'Bei 4 Uhr sagt man unregelmäßig よじ (nicht よんじ).'],
 ['Uhrzeit','7:00 Uhr auf Japanisch','しちじ',['ななじ','しちじ','ひちじ','しちぢ'],'Bei 7 Uhr ist しちじ die Standardform.'],
 ['Uhrzeit','9:00 Uhr auf Japanisch','くじ',['きゅうじ','くじ','きゅじ','ぐじ'],'Bei 9 Uhr sagt man unregelmäßig くじ.'],
 ['Uhrzeit','8:30 Uhr auf Japanisch','はちじはん',['はちじさんじゅん','はちじはん','はっじはん','はちじじゅうはん'],'„halb“ nach einer vollen Stunde heißt はん.'],
 ['Uhrzeit','10 Minuten auf Japanisch','じゅっぷん',['じゅうふん','じゅっぷん','じゅうぷん','じっふん'],'Bei 10 Minuten kommt der Lautwechsel zu っぷん.'],
 ['Datum','Der 1. Tag des Monats','ついたち',['いちにち','ついたち','ひとつか','いちか'],'Der 1. des Monats heißt ついたち (いちにち = 1 Tag Dauer).'],
 ['Datum','Der 2. Tag des Monats','ふつか',['ににち','ふつか','みっか','ふっつか'],'Der 2. Tag heißt unregelmäßig ふつか.'],
 ['Datum','Der 3. Tag des Monats','みっか',['さんにち','みっか','みか','よっか'],'Der 3. Tag heißt みっか.'],
 ['Datum','Der 4. Tag des Monats','よっか',['よんにち','よっか','ようか','よか'],'Der 4. Tag heißt よっか (nicht mit ようか = 8. verwechseln!).'],
 ['Datum','Der 8. Tag des Monats','ようか',['はちにち','ようか','よっか','はつか'],'Der 8. Tag heißt ようか.'],
 ['Datum','Der 10. Tag des Monats','とおか',['じゅうにち','とおか','はつか','むいか'],'Der 10. Tag heißt とおか.'],
 ['Datum','Der 20. Tag des Monats','はつか',['にじゅうにち','はつか','ようか','ふつか'],'Der 20. Tag heißt unregelmäßig はつか.'],
 ['Yen','300 Yen','さんびゃくえん',['さんひゃくえん','さんびゃくえん','さんぴゃくえん','ざんひゃくえん'],'Bei 300 wechselt ひゃく zu びゃく.'],
 ['Yen','600 Yen','ろっぴゃくえん',['ろくひゃくえん','ろっぴゃくえん','ろくびゃくえん','ろっびゃくえん'],'Bei 600 wird es zu ろっぴゃくえん.'],
 ['Yen','800 Yen','はっぴゃくえん',['はちひゃくえん','はっぴゃくえん','はちびゃくえん','はっびゃくえん'],'Bei 800 wird es zu はっぴゃくえん.'],
 ['Yen','3.000 Yen','さんぜんえん',['さんせんえん','さんぜんえん','さんえん','さんじぇんえん'],'Bei 3.000 wechselt せん zu ぜん.'],
 ['Yen','8.000 Yen','はっせんえん',['はちせんえん','はっせんえん','はちぜんえん','はっぜんえん'],'Bei 8.000 wird es zu はっせんえん.'],
 ['Zählwort','1 Person','ひとり',['いちにん','ひとり','いっにん','ひとつ'],'1 Person = ひとり, 2 Personen = ふたり.'],
 ['Zählwort','2 Personen','ふたり',['ににん','ふたり','ふたつ','にじん'],'2 Personen heißt unregelmäßig ふたり.'],
 ['Zählwort','4 Personen','よにん',['よんにん','よにん','しにん','よっにん'],'4 Personen heißt よにん.'],
 ['Zählwort','1 langes Objekt (Stift/Flasche)','いっぽん',['いちほん','いっぽん','いっほん','いちぼん'],'ほん wechselt nach 1/6/8/10 zu っぽん.'],
 ['Zählwort','3 lange Objekte (Stifte/Flaschen)','さんぼん',['さんほん','さんぼん','さんぽん','ざんほん'],'Nach 3 wechselt ほん zu ぼん.'],
 ['Zählwort','1 flaches Objekt (Papier/Hemd)','いちまい',['いちまい','いっまい','ひとつ','いちさつ'],'まい zählt flache Dinge ohne Lautwechsel.'],
 ['Zählwort','1 kleines Tier (Katze/Hund)','いっぴき',['いちひき','いっぴき','いっびき','いちびき'],'ひき wechselt nach 1/6/8/10 zu っぴき.'],
 ['Zählwort','3 kleine Tiere','さんびき',['さんひき','さんびき','さんぴき','さんみき'],'Nach 3 wechselt ひき zu びき.'],
 ['Zählwort','2 Maschinen / Autos','にだい',['にだい','ふたつ','にさつ','にまい'],'だい zählt Maschinen, Fahrzeuge und Geräte.'],
 ['Zählwort','3 Bücher','さんさつ',['さんさつ','さんまい','さんほん','さんぼん'],'さつ zählt gebundene Bücher und Hefte.'],
 ['Zählwort','5 Dinge (allgemein)','いつつ',['ごつ','いつつ','よっつ','むっつ'],'Die allgemeine Reihe: ひとつ, ふたつ, みっつ, よっつ, いつつ.'],
 ['Zählwort','9 Dinge (allgemein)','ここのつ',['きゅうつ','ここのつ','ななつ','やっつ'],'9 Dinge allgemein heißt ここのつ.']
];
let counterCat='';
function startCounterDrill(cat=''){
 counterCat=cat;
 const pool=COUNTER_TASKS.filter(x=>!cat||x[0]===cat);
 const items=rand(pool).slice(0,8).map(([c,prompt,ans,opts,note])=>({
  tag:tx(c),prompt:tx(prompt),sub:L('Wähle die richtige japanische Form:','Choose the correct Japanese form:'),
  answer:ans,options:rand(opts),audio:ans,note:tx(note)
 }));
 drillState={kind:'counter',title:L('Zählwörter, Zahlen & Uhrzeit','Counters, Numbers & Time'),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
const KEIGO_SETS=[
 ['いく (gehen)','いきます','いらっしゃいます','まいります','尊敬語 für andere: いらっしゃる, 謙譲語 für dich: まいる.'],
 ['くる (kommen)','きます','いらっしゃいます','まいります','Auch für „kommen“ gelten いらっしゃる und まいる.'],
 ['いる (sein)','います','いらっしゃいます','おります','おる ist die bescheidene Form für „sein/sich befinden“.'],
 ['たべる (essen)','たべます','めしあがります','いただきます','いただきます ist die bescheidene Form von たべる/のむ.'],
 ['のむ (trinken)','のみます','めしあがります','いただきます','Für essen und trinken identisch: めしあがる / いただく.'],
 ['みる (sehen)','みます','ごらんになります','はいけんします','はいけんする = „bescheiden anschauen“ (z. B. Unterlagen).'],
 ['いう (sagen)','いいます','おっしゃいます','もうします','もうします nutzt man z. B. bei der Vorstellung: やまだと もうします.'],
 ['する (tun)','します','なさいます','いたします','いたします = bescheidene Form für eigenes Handeln.'],
 ['しる (wissen)','しっています','ごぞんじです','ぞんじております','„Ich weiß nicht“ höflich: ぞんじません / しりません.'],
 ['きく (fragen)','ききます','おききになります','うかがいます','うかがう bedeutet bescheiden „fragen“ oder „besuchen“.'],
 ['あう (treffen)','あいます','おあいになります','おめにかかります','おめにかかる = „die Ehre haben, jemanden zu treffen“.'],
 ['あげる (geben)','あげます','おあげになります','さしあげます','おあげになる respektiert die gebende Person, ändert aber nicht die Richtung von あげる. さしあげる = bescheiden nach oben geben.'],
 ['もらう (bekommen)','もらいます','—','いただきます','いただく ist die höfliche Form von もらう.'],
 ['くれる (mir geben)','くれます','くださいます','—','くださる drückt Respekt gegenüber dem Gebenden aus.'],
 ['まつ (warten)','まちます','おまちになります','おまちしております','Typische Formel: しばらく おまちください.'],
 ['よむ (lesen)','よみます','およみになります','はいけんします','Auch für Briefe/Berichte nutzt man oft はいけんする.']
];
function startKeigoDrill(){
 const items=rand(KEIGO_SETS).slice(0,8).map(([base,masu,son,ken,note])=>{
  const askSon=Math.random()<0.5&&son!=='—';
  const useKen=!askSon&&ken!=='—';
  const mode=useKen?L('謙譲語 (bescheiden, eigenes Tun)','謙譲語 (humble, your own actions)'):L('尊敬語 (respektvoll, Gegenüber)','尊敬語 (respectful, the other person)');
  const ans=useKen?ken:son;
  const pool=[...new Set(KEIGO_SETS.flatMap(x=>[x[2],x[3]]).filter(x=>x!=='—'&&x!==ans))];
  return {tag:'Keigo · B1/B2',prompt:`${tx(base)} (${masu})`,sub:`${L('Gesucht','Wanted')}: ${mode}`,answer:ans,options:rand([ans,...rand(pool).slice(0,3)]),audio:ans,note:tx(note)};
 });
 drillState={kind:'keigo',title:L('Keigo-Trainer (Höflichkeit)','Keigo Trainer (Politeness)'),items,pos:0,score:0,selected:null};
 renderDrillsHub();
}
function renderDrillsHub(){
 const d=drillState;
 if(d){
  const conjBar=d.kind==='kanaConf'?kanaConfBarHtml():d.kind==='conj'?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${[['all',L('Alle','All')],['a1a2',L('A1–A2 Basis','A1–A2 Basic')],['b1b2',L('B1–B2 Fortgeschr.','B1–B2 Adv.')],['adj',L('Adjektive','Adjectives')]].map(([m,l])=>`<button type="button" class="btn ${conjMode===m?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-conj-mode="${m}">${esc(l)}</button>`).join('')}</div>`:'';
  if(d.pos>=d.items.length){
   const bonus=d.score>=Math.ceil(d.items.length*0.75)?20:0;
   if(bonus&&!d.awarded){d.awarded=true;state.xp+=bonus;recordActivity('answers',0,bonus);save()}
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🎯 ${esc(d.title)}</span>${conjBar}<div style="font-size:48px;margin:12px">${d.score>=Math.ceil(d.items.length*0.75)?'🏆':'💪'}</div><h2>${d.score} ${L('von','of')} ${d.items.length} ${L('richtig','correct')}</h2>${bonus?`<p>Bonus: +${bonus} XP!</p>`:''}<button id="drillAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="drillBack" class="btn secondary wide" style="margin-top:10px">${L('← Zu den Spezial-Drills','← Back to special drills')}</button></section>`;
   view.querySelectorAll('[data-conj-mode]').forEach(b=>b.onclick=()=>startConjDrill(b.dataset.conjMode));view.querySelectorAll('[data-kc-mode]').forEach(b=>b.onclick=()=>startKanaConfDrill(b.dataset.kcMode));
   $('#drillAgain').onclick=()=>{if(d.kind==='conj')startConjDrill(conjMode);else if(d.kind==='particle')startParticleDrill();else if(d.kind==='counter')startCounterDrill(counterCat);else if(d.kind==='trans')startTransDrill();else if(d.kind==='onom')startOnomDrill();else if(d.kind==='pitch')startPitchDrill();else if(d.kind==='kanaConf')startKanaConfDrill(kanaConfMode);else startKeigoDrill()};
   $('#drillBack').onclick=()=>{drillState=null;renderDrillsHub()};
   return;
  }
  const it=d.items[d.pos],ok=d.selected===it.answer;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">🎯 ${esc(it.tag)}</span><span class="muted">${d.pos+1}/${d.items.length}</span></div>${progress(d.pos,d.items.length)}${conjBar}<p class="muted" style="text-align:center;margin-bottom:4px">${esc(it.sub)}</p><div class="question" lang="ja" style="font-size:clamp(22px,6vw,30px)">${it.promptHtml||esc(it.prompt)}</div><div class="answers">${it.options.map((opt,i)=>`<button class="answer ${d.selected!==null?(opt===it.answer?'correct':opt===d.selected?'wrong':''):''}" data-drill-ans="${i}" ${d.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${d.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(it.answer)}<br><small>${esc(it.note)}</small><div style="margin-top:8px"><button id="drillSpeak" class="btn secondary" style="min-height:36px;padding:6px 12px">${L('🔊 Anhören','🔊 Listen')}</button></div></div><button id="drillNext" class="btn wide">${d.pos===d.items.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="drillExit" class="btn secondary wide" style="margin-top:10px">${L('Drill beenden','Exit drill')}</button></section>`;
  view.querySelectorAll('[data-conj-mode]').forEach(b=>b.onclick=()=>startConjDrill(b.dataset.conjMode));view.querySelectorAll('[data-kc-mode]').forEach(b=>b.onclick=()=>startKanaConfDrill(b.dataset.kcMode));
  view.querySelectorAll('[data-drill-ans]').forEach(b=>b.onclick=()=>{if(d.selected!==null)return;d.selected=it.options[Number(b.dataset.drillAns)];bumpDailyQuest('drills',1);state.total++;if(d.selected===it.answer){state.correct++;state.xp+=10;d.score++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);streak();save();renderDrillsHub();scheduleAutoNext(d.selected===it.answer,'#drillNext')});
  if($('#drillSpeak'))$('#drillSpeak').onclick=()=>speakJapanese(it.audio);
  if($('#drillNext'))$('#drillNext').onclick=()=>{d.pos++;d.selected=null;renderDrillsHub()};
  $('#drillExit').onclick=()=>{drillState=null;renderDrillsHub()};
  return;
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero"><span class="pill">🎯 ${L('Spezial-Drills','Special Drills')}</span><h2 style="margin-top:10px">${L('Gezielt Hürden meistern','Master tough spots')}</h2><p class="muted">${L('Konjugation, Partikeln, Zählwörter & Keigo – 100 % offline.','Conjugation, particles, counters & keigo — 100% offline.')}</p></section><div class="hub-list"><button class="hub-item" id="drillConj"><span class="hub-ico">🔄</span><span class="hub-body"><b>${L('Verb- & Adjektiv-Konjugation','Verb & Adjective Conjugation')}</b><small>${CONJ_VERBS.length} ${L('Verben','verbs')} · ${CONJ_ADJS.length} ${L('Adjektive','adjectives')} · ます/て/ない/た/${L('Potential/Passiv/Kausativ','Potential/Passive/Causative')}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillParticle"><span class="hub-ico">🔗</span><span class="hub-body"><b>${L('Partikel-Spezialtrainer','Particle Trainer')}</b><small>${PARTICLE_TASKS.length} ${L('Lückentexte','cloze items')} (は/が/を/に/で/へ/と/から/まで/より)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillCounter"><span class="hub-ico">🔢</span><span class="hub-body"><b>${L('Zählwörter, Zahlen & Uhrzeit','Counters, Numbers & Time')}</b><small>${COUNTER_TASKS.length} ${L('Drills (Uhrzeit, Datum, Yen, つ/人/本/枚/匹/台/冊)','drills (time, date, Yen, つ/人/本/枚/匹/台/冊)')}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillKeigo"><span class="hub-ico">🙇</span><span class="hub-body"><b>${L('Keigo-Trainer (B1/B2)','Keigo Trainer (B1/B2)')}</b><small>${KEIGO_SETS.length} ${L('Sets · Informell ↔ です/ます ↔ 尊敬語/謙譲語','sets · Casual ↔ です/ます ↔ 尊敬語/謙譲語')}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillTrans"><span class="hub-ico">🚪</span><span class="hub-body"><b>${L('Transitiv / Intransitiv','Transitive / Intransitive')}</b><small>${TRANS_PAIRS.length} ${L('Verbpaare','verb pairs')} (自動詞・他動詞, が vs. を)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillOnom"><span class="hub-ico">✨</span><span class="hub-body"><b>${L('Onomatopoesie / Lautmalerei','Onomatopoeia / Sound Words')}</b><small>${ONOM_LIST.length} ${L('Ausdrücke','expressions')} (どきどき, わくわく, ぺらぺら…)</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillPitch"><span class="hub-ico">〰️</span><span class="hub-body"><b>${L('Pitch-Accent-Minimalpaare','Pitch Accent Minimal Pairs')}</b><small>${PITCH_PAIRS.length} ${L('Paare mit visueller Hoch/Tief-Linie','pairs with visual high/low pitch line')}</small></span><span class="hub-arrow">›</span></button><button class="hub-item" id="drillKanaConf"><span class="hub-ico">🔤</span><span class="hub-body"><b>${L('Kana-Verwechslung &amp; Lautlängen','Kana Lookalikes &amp; Vowel Length')}</b><small>${KANA_CONF_CHARS.length} ${L('Zeichen','chars')} (ぬ/め · シ/ツ · ソ/ン) · ${KANA_LEN_PAIRS.length} ${L('Paare mit っ &amp; langen Vokalen','pairs with っ &amp; long vowels')}</small></span><span class="hub-arrow">›</span></button></div><details class="card prac-group" data-drill-ref="pitch" style="margin-top:12px"><summary class="prac-group-sum"><span>〰️ <b>${L('Pitch-Accent-Guide (4 Muster)','Pitch Accent Guide (4 Patterns)')}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="grid" style="margin:10px 0"><div class="feedback" style="margin:0;padding:10px"><b>平板 Heiban</b><br>${renderPitchWord('さくら',[0,1,1])}<br><small class="muted">${L('Tief → hoch, fällt nicht ab','Low → high, does not drop')}</small></div><div class="feedback" style="margin:0;padding:10px"><b>頭高 Atamadaka</b><br>${renderPitchWord('いのち',[1,0,0])}<br><small class="muted">${L('Startet hoch, fällt nach 1. Mora','Starts high, drops after 1st mora')}</small></div><div class="feedback" style="margin:0;padding:10px"><b>中高 Nakadaka</b><br>${renderPitchWord('こころ',[0,1,0])}<br><small class="muted">${L('Steigt an &amp; fällt in der Mitte','Rises &amp; drops in the middle')}</small></div><div class="feedback" style="margin:0;padding:10px"><b>尾高 Odaka</b><br>${renderPitchWord('おとこ',[0,1,1])}<br><small class="muted">${L('Fällt erst bei der Partikel','Drops on the following particle')}</small></div></div><details><summary style="cursor:pointer;font-weight:700;padding:6px 0">${L(`Alle ${PITCH_PAIRS.length} Minimalpaare anzeigen`,`Show all ${PITCH_PAIRS.length} minimal pairs`)}</summary><div style="display:grid;gap:8px;margin-top:8px">${PITCH_PAIRS.map(([w1,p1,d1,w2,p2,d2])=>`<div class="feedback" style="margin:0;padding:10px"><div class="row"><div>${renderPitchWord(w1,p1)} <small>${esc(tx(d1))}</small></div><div>${renderPitchWord(w2,p2)} <small>${esc(tx(d2))}</small></div></div></div>`).join('')}</div></details></details><details class="card prac-group" data-drill-ref="counters" style="margin-top:12px"><summary class="prac-group-sum"><span>🔢 <b>${L('Zählwörter-Kategorien','Counter Categories')}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${[['','Alle','All'],['Uhrzeit','Uhrzeit','Time'],['Datum','Datum','Date'],['Yen','Yen','Yen'],['Zählwort','Zählwort','Counter']].map(([c,deL,enL])=>`<button class="btn secondary" style="min-height:36px;padding:6px 11px" data-ccat="${c}">${L(deL,enL)}</button>`).join('')}</div></details><details class="card prac-group" data-drill-ref="keigo" style="margin-top:12px"><summary class="prac-group-sum"><span>🙇 <b>${L('Keigo-Übersicht (Kurzreferenz)','Keigo Quick Reference')}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div style="overflow-x:auto;margin-top:10px"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr style="border-bottom:1px solid var(--border);text-align:left"><th style="padding:6px">${L('Verb','Verb')}</th><th style="padding:6px">尊敬語</th><th style="padding:6px">謙譲語</th></tr></thead><tbody>${KEIGO_SETS.slice(0,10).map(r=>`<tr style="border-bottom:1px solid #a79aa822"><td style="padding:6px" lang="ja">${esc(r[0])}</td><td style="padding:6px" lang="ja">${esc(r[2])}</td><td style="padding:6px" lang="ja">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div></details>`;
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
 const strokeInfo=sg?`${sg.length} ${sg.length===1?L('Strich','stroke'):L('Striche','strokes')}`:L('Oben → unten, links → rechts','Top → bottom, left → right');
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('🖌️ Zeichen-Canvas','🖌️ Drawing Canvas')}</h2><p class="muted">${L('Zeichne das Zeichen mit Finger oder Maus direkt nach.','Trace the character directly with your finger or mouse.')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${cvCats.map(([v,l])=>`<button class="btn ${v===canvasCat?'':'secondary'}" style="min-height:36px;padding:6px 11px" data-cc="${v}">${l}</button>`).join('')}</div><div class="row" style="margin:8px 0"><span class="pill" lang="ja" style="font-size:20px">${esc(ch)} <small>(${esc(read)})</small></span><span class="muted">${esc(strokeInfo)} · ${canvasIdx+1}/${list.length}</span></div><div style="display:flex;justify-content:center;margin:10px 0"><canvas id="drawCanvas" width="320" height="320" style="width:100%;max-width:320px;aspect-ratio:1/1;border:2px solid var(--border);border-radius:16px;touch-action:none;cursor:crosshair"></canvas></div><div class="grid" style="margin-top:8px"><button id="cvPrev" class="btn secondary">${L('← Zurück','← Back')}</button><button id="cvNext" class="btn">${L('Weiter →','Next →')}</button><button id="cvUndo" class="btn secondary">${L('↩ Rückgängig','↩ Undo')}</button><button id="cvClear" class="btn secondary">${L('🗑 Löschen','🗑 Clear')}</button><button id="cvGuide" class="btn secondary">${canvasShowGuide?L('👁 Vorlage aus','👁 Hide guide'):L('👁 Vorlage an','👁 Show guide')}</button><button id="cvStrokeOrder" class="btn secondary">${canvasShowStrokes?L('🔢 Strichfolge aus','🔢 Hide strokes'):L('🔢 Strichfolge an','🔢 Show strokes')}</button><button id="cvSpeak" class="btn secondary" style="grid-column:1/-1">${L('🔊 Anhören','🔊 Listen')}</button></div></section>`;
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
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">${L('漢 Kanji-Lesequiz','漢 Kanji Reading Quiz')}</span><div style="font-size:48px;margin:12px">${q.score>=6?'🏆':'💪'}</div><h2>${q.score} ${L('von','of')} ${q.items.length} ${L('richtig','correct')}</h2>${bonus?`<p>Bonus: +${bonus} XP!</p>`:''}<button id="kqAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="kqBack" class="btn secondary wide" style="margin-top:10px">${L('← Zu den Kanji-Wortfamilien','← Back to Kanji families')}</button></section>`;
   $('#kqAgain').onclick=startKanjiQuiz;$('#kqBack').onclick=()=>{kanjiQuizState=null;renderKanjiFam()};return;
  }
  const cur=q.items[q.pos],ans=`${cur.sample.jp} (${cur.sample.de})`;
  if(!q.options){
   const dist=rand([...idx.values()].map(a=>a[0]).filter(x=>x&&x.jp!==cur.sample.jp)).slice(0,3).map(x=>`${x.jp} (${x.de})`);
   q.options=rand([ans,...dist]);
  }
  const ok=q.selected===ans;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${L('漢 Kanji-Lesequiz','漢 Kanji Reading Quiz')}</span><span class="muted">${q.pos+1}/${q.items.length}</span></div>${progress(q.pos,q.items.length)}<p class="muted" style="text-align:center">${L('Welches Wort enthält dieses Kanji?','Which word contains this Kanji?')}</p><div class="question" lang="ja" style="font-size:52px">${esc(cur.k)}</div><div class="answers">${q.options.map((opt,i)=>`<button class="answer ${q.selected!==null?(opt===ans?'correct':opt===q.selected?'wrong':''):''}" data-kq-ans="${i}" ${q.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${q.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(ans)}<br><small lang="ja">${esc(cur.sample.kPlain)} · ${esc(cur.sample.jp)}</small></div><button id="drillNext" class="btn wide">${q.pos===q.items.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="kqExit" class="btn secondary wide" style="margin-top:10px">${L('Quiz beenden','Exit quiz')}</button></section>`;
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
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><h2>${L('漢 Kanji-Wortfamilien & Bausteine','漢 Kanji Word Families & Components')}</h2><p class="muted">${L(`${idx.size} Kanji aus dem B1/B2-Wortschatz verknüpft · ${Object.keys(KANJI_MNEMONICS).length} Eselsbrücken. Tippe ein Kanji an, um Wörter & Eselsbrücke zu sehen.`,`${idx.size} Kanji from B1/B2 vocab linked · ${Object.keys(KANJI_MNEMONICS).length} mnemonics. Tap a Kanji to see words & mnemonic.`)}</p><button id="kanjiQuizStart" class="btn wide" style="margin:8px 0 10px">${L('🧠 Kanji-Lesequiz starten (8 Fragen)','🧠 Start Kanji Reading Quiz (8 questions)')}</button><div style="display:flex;gap:8px;margin-bottom:10px"><input id="kfSearch" type="search" placeholder="${L('Kanji, Kana oder Deutsch suchen…','Search Kanji, Kana, or English…')}" value="${esc(kanjiFamQuery)}" aria-label="${L('Kanji suchen','Search Kanji')}" style="flex:1;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit"><button id="kfMnemToggle" class="btn ${kanjiOnlyMnemonics?'':'secondary'}" style="min-height:42px;padding:6px 10px;white-space:nowrap">${L('💡 Eselsbrücke','💡 Mnemonic')}</button></div>${kanjiFamSelected?`<div class="feedback" style="margin-bottom:12px"><div class="row"><b lang="ja" style="font-size:28px">${esc(kanjiFamSelected)}</b><button id="kfClose" class="btn secondary" style="min-height:34px;padding:4px 10px">${L('Schließen','Close')}</button></div>${mnem?`<p style="margin:6px 0;padding:8px;border-radius:10px;background:var(--accent-soft)"><b>${L('💡 Eselsbrücke:','💡 Mnemonic:')}</b> ${esc(mnem)}</p>`:''}<p class="muted" style="font-size:13px">${fam.length} ${L('Wörter in dieser Familie:','words in this family:')}</p>${fam.slice(0,30).map((w,i)=>`<div class="row" style="padding:6px 0;border-bottom:1px solid #a79aa822"><div><b lang="ja">${esc(w.kPlain)}</b> <small class="muted">(${esc(w.jp)})</small><br><small>${esc(w.de)} · ${esc(w.lvl)}</small></div><button class="btn secondary" style="min-height:34px;padding:5px 9px" data-kfsay="${i}" aria-label="${L('Vorlesen','Speak')}">🔊</button></div>`).join('')}</div>`:''}<div style="display:flex;flex-wrap:wrap;gap:6px">${shownKeys.map(k=>`<button class="btn ${k===kanjiFamSelected?'':'secondary'}" style="min-width:52px;min-height:48px;padding:6px 8px;flex-direction:column" data-kf="${esc(k)}"><span lang="ja" style="font-size:20px;line-height:1">${esc(k)}</span><small style="font-size:10px;opacity:.75">${KANJI_MNEMONICS[k]?'💡 ':''}${idx.get(k).length}</small></button>`).join('')}</div></section>`;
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
  nav.setActionHandler('play',()=>{if(!commuterRunning&&commuterList.length){commuterRunning=true;playCommuterStep();const bt=$('#cmToggle');if(bt)bt.textContent=L('⏸ Stopp','⏸ Stop')}});
  nav.setActionHandler('pause',()=>{stopCommuter();const bt=$('#cmToggle');if(bt)bt.textContent=L('▶ Schleife starten','▶ Start loop')});
  nav.setActionHandler('previoustrack',()=>{commuterPos=(commuterPos-1+Math.max(1,commuterList.length))%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else if(tab==='commuter')renderCommuter()});
  nav.setActionHandler('nexttrack',()=>{commuterPos=(commuterPos+1)%Math.max(1,commuterList.length);if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}else if(tab==='commuter')renderCommuter()});
  nav.setActionHandler('stop',()=>{stopCommuter();if(tab==='commuter')renderCommuter()});
 }catch{}
}
function buildCommuterList(){
 if(commuterSource==='due')return dueKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 if(commuterSource==='bm')return bookmarkedKeys().map(findItem).filter(Boolean).map(p=>[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 if(commuterSource==='custom')return (state.customWords||[]).map(w=>[w.jp,w.de]);
 if(commuterSource==='mined')return (state.customWords||[]).filter(w=>w.deck==='Sätze'||w.deck==='Sentences').map(w=>[w.jp,w.de]);
 if(commuterSource.startsWith('deck:'))return deckPairs(commuterSource.slice(5)).map(p=>p.custom?[p.custom.jp,p.custom.de]:[p.unit.items[p.index][0],wordMeaning(p.unit,p.index)]);
 return dictIndex().filter(x=>x.lvl===commuterSource).slice(0,40).map(x=>[x.jp,x.de]);
}
function stopCommuter(){commuterRunning=false;if(commuterTimer){clearTimeout(commuterTimer);commuterTimer=null}if('speechSynthesis' in window)try{window.speechSynthesis.cancel()}catch{}if('mediaSession' in navigator)try{navigator.mediaSession.playbackState='paused'}catch{}}
function speakLang(text,lang,rate,done){
 if(!('speechSynthesis' in window)){commuterTimer=setTimeout(done,800);return}
 try{
  const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=rate||state.speed||0.85;
  if(lang.startsWith('ja')){const v=selectedJaVoice();if(v)u.voice=v}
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
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('🎧 Pendler-Modus 2.0 (Audio-Loop)','🎧 Commuter Mode 2.0 (Audio Loop)')}</h2><p class="muted">${L('Hands-Free Schleife inkl. Bluetooth-/Sperrbildschirm-Steuerung (MediaSession).','Hands-free loop with Bluetooth &amp; lock-screen controls (MediaSession).')}</p><label>${L('Ablauf / Muster','Pattern')}<br><select id="cmPat"><option value="pimsleur">${L('DE → Pause → JP langsam → JP normal','EN → Pause → JP slow → JP normal')}</option><option value="classic">${L('JP → Pause → DE → JP','JP → Pause → EN → JP')}</option></select></label><label>${L('Quelle','Source')}<br><select id="cmSrc">${cmLvls.map(lv=>`<option value="${lv}">${L(`${lv}-Wörter`,`${lv} words`)}</option>`).join('')}<option value="due">${L('Fällige SRS-Wörter','Due SRS words')}</option><option value="bm">${L('Lesezeichen','Bookmarks')}</option><option value="mined">${L('Gespeicherte Sätze (Mining)','Mined sentences')}</option><option value="custom">${L('Eigene Vokabeln','Custom words')}</option>${decks.map(d=>`<option value="deck:${esc(d.id)}">📁 ${esc(d.name)} (${d.keys.length})</option>`).join('')}</select></label><label>${L('Pause zwischen den Schritten','Pause between steps')}<br><select id="cmPause"><option value="1000">1,0 s</option><option value="1600">1,6 s</option><option value="2500">2,5 s</option><option value="3500">3,5 s</option></select></label><div id="cmCurrent" class="feedback" style="margin:14px 0;min-height:110px">${cur?`<div class="question" lang="ja">${esc(cur[0])}</div><p class="muted" style="text-align:center">${esc(cur[1])}</p><p class="muted" style="text-align:center;font-size:12px">${commuterPos+1} / ${commuterList.length}</p>`:`<p class="muted" style="text-align:center">${L('Keine Wörter in dieser Quelle.','No words in this source.')}</p>`}</div><div class="row" style="gap:8px"><button id="cmPrev" class="btn secondary">⏮</button><button id="cmToggle" class="btn" style="flex:1" ${commuterList.length?'':'disabled'}>${commuterRunning?L('⏸ Stopp','⏸ Stop'):L('▶ Schleife starten','▶ Start loop')}</button><button id="cmNext" class="btn secondary">⏭</button></div></section>`;
 $('#cmPat').value=commuterPattern;$('#cmPat').onchange=e=>{commuterPattern=e.target.value;if(commuterRunning){stopCommuter();commuterRunning=true;playCommuterStep()}};
 $('#cmSrc').value=commuterSource;if(!$('#cmSrc').value){commuterSource='A1';$('#cmSrc').value='A1'}$('#cmSrc').onchange=e=>{stopCommuter();commuterSource=e.target.value;commuterPos=0;renderCommuter()};
 $('#cmPause').value=String(commuterPause);$('#cmPause').onchange=e=>{commuterPause=Number(e.target.value)};
 $('#cmToggle').onclick=()=>{if(commuterRunning){stopCommuter();renderCommuter()}else{commuterRunning=true;$('#cmToggle').textContent=L('⏸ Stopp','⏸ Stop');playCommuterStep()}};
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
  steps.push({phase:'vocab',kind:L('Wortschatz','Vocab'),srsKey:key,prompt:it[0],sub:L('Was bedeutet dieses Wort?','What does this word mean?'),answer:mDe,options:rand([mDe,...rand(pool).slice(0,3)]),audio:it[0],note:`${it[0]} · ${mRom}`});
 }
 // Phase 2: Grammatik & Partikeln
 const gList=grammarNotes.map((_,i)=>i);
 const useParticles=Math.min(Math.ceil(cfg.grammar/2),PARTICLE_TASKS.length);
 for(const pt of rand(PARTICLE_TASKS).slice(0,useParticles)){
  steps.push({phase:'grammar',kind:L('Partikel','Particle'),prompt:pt[1],sub:L('Welche Partikel passt?','Which particle fits?'),answer:pt[2],options:rand(pt[3]),audio:pt[1].replace('［　］',pt[2]),note:tx(pt[4])});
 }
 const remG=Math.max(0,cfg.grammar-useParticles);
 for(const gi of rand(gList).slice(0,remG)){
  const g=grammarEntry(gi);
  const ds=rand(gList.filter(x=>x!==gi)).slice(0,3).map(x=>grammarEntry(x)[0]);
  steps.push({phase:'grammar',kind:L('Grammatik','Grammar'),prompt:g[2],sub:L('Welche Regel passt zu diesem Satz?','Which grammar rule fits?'),answer:g[0],options:rand([g[0],...ds]),audio:g[2],note:`${g[1]} ${g[3]}`});
 }
 // Phase 3: Hören
 const ltEn=listeningTasks.filter(lt=>isLevelEnabled(lt[1])),ltPool=ltEn.length?ltEn:listeningTasks;
 for(const lt of rand(ltPool).slice(0,Math.min(cfg.listen,ltPool.length))){
  const tr=isEn()&&typeof listeningEn==='function'?listeningEn(lt):null;
  const opts=tr?tr[3]:lt[6],ans=opts[lt[7]];
  steps.push({phase:'listen',kind:L('Hören','Listening'),prompt:'🎧 '+(tr?tr[0]:lt[2]),sub:tr?tr[2]:lt[5],answer:ans,options:rand(opts),audio:lt[3],note:tr?tr[1]:lt[4]});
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
  steps.push({phase:'scenario',kind:L('Alltag','Everyday'),prompt:st.npc,sub:`${sc.icon} ${isEn()&&sen?sen.title:sc.title} · ${stDe}`,answer:ans,options:rand(st.opts),audio:st.npc,note:st.reply});
 }
 todayMixState={minutes,bonus:cfg.bonus,items:steps,pos:0,score:0,phaseStats:{},selected:null,awarded:false};
 renderTodayMix();
}
function renderTodayMix(){
 const s=todayMixState;if(!s)return;
 if(s.pos>=s.items.length){
  if(!s.awarded){s.awarded=true;state.xp+=s.bonus;recordActivity('answers',0,s.bonus);bumpDailyQuest('drills',1);streak();save()}
  const phaseLbl={vocab:L('📚 Wortschatz','📚 Vocab'),grammar:L('🧩 Grammatik','🧩 Grammar'),listen:L('🎧 Hören','🎧 Listening'),scenario:L('🛒 Alltag','🛒 Everyday')};
  const summaryRows=Object.entries(s.phaseStats).map(([ph,st])=>`<div class="mix-sum-row"><span>${phaseLbl[ph]||ph}</span><b>${st.ok}/${st.total}</b></div>`).join('');
  view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🎯 ${L('Heute-Mix','Today’s Mix')} · ${s.minutes} ${L('Min.','min')}</span><div style="font-size:48px;margin:12px">${s.score>=Math.ceil(s.items.length*.75)?'🏆':'🌸'}</div><h2>${s.score}/${s.items.length} ${L('richtig!','correct!')}</h2><p>${L('Mix-Bonus:','Mix bonus:')} <b>+${s.bonus} XP</b></p><div class="mix-sum">${summaryRows}</div><button id="mixHome" class="btn wide" style="margin-top:12px">${L('Zur Startseite','Back to Home')}</button><button id="mixAgain" class="btn secondary wide" style="margin-top:8px">${L('🔁 Neuen Mix starten','🔁 Start another mix')}</button></section>`;
  $('#mixHome').onclick=()=>{todayMixState=null;tab='home';render()};
  $('#mixAgain').onclick=()=>startTodayMix(s.minutes);
  return;
 }
 const it=s.items[s.pos],ok=s.selected===it.answer;
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">🎯 ${L('Heute-Mix','Today’s Mix')} · ${esc(it.kind)}</span><span class="muted">${s.pos+1}/${s.items.length}</span></div>${progress(s.pos,s.items.length)}<p class="muted" style="text-align:center">${esc(it.sub)}</p><div class="question" lang="ja" style="font-size:clamp(21px,5.6vw,28px)">${esc(it.prompt)}</div><div style="text-align:center;margin-bottom:8px"><button id="speak" type="button" class="btn secondary">🔊 ${L('Anhören','Listen')}</button></div><div class="answers">${it.options.map((opt,i)=>`<button class="answer ${s.selected!==null?(opt===it.answer?'correct':opt===s.selected?'wrong':''):''}" data-mix-ans="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(it.answer)}<br><small>${esc(it.note)}</small></div><button id="mixNext" class="btn wide">${s.pos===s.items.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="mixExit" class="btn secondary wide" style="margin-top:10px">${L('Mix beenden','Exit mix')}</button></section>`;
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
 if(!rows.length){alert(L('Keine Einträge für diesen Export vorhanden.','There are no entries to export.'));return}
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
 assertImportSize(source,L('CSV-/TSV-Import','CSV/TSV import'));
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
 if(!saved)throw Error(L('Import konnte nicht gespeichert werden.','Import could not be persisted.'));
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
  wrap.innerHTML=`<div class="deck-modal" role="dialog" aria-modal="true" aria-label="${L('Zu Lern-Liste hinzufügen','Add to deck')}"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">${L('📁 Lern-Listen','📁 Custom Decks')}</h3><button type="button" id="dkmClose" class="btn secondary" style="min-height:34px;padding:4px 10px">✕</button></div><div style="display:flex;gap:6px;margin-bottom:10px"><input id="dkmNew" type="text" placeholder="${L('Neue Liste (z. B. Reise)','New deck (e.g. Travel)')}" style="flex:1;padding:9px 11px;border:1px solid var(--border);border-radius:10px;background:var(--surface-soft);color:inherit"><button type="button" id="dkmAdd" class="btn" style="min-height:38px;padding:6px 12px">＋</button></div>${decks.length?decks.map(d=>{const has=(d.keys||[]).includes(key);return `<button type="button" class="quest-row${has?' done':''}" data-dkm-tog="${esc(d.id)}"><span>${has?'✅':'⬜'} <b>${esc(d.name)}</b></span><small class="muted">${(d.keys||[]).length}</small></button>`}).join(''):`<p class="muted" style="font-size:13px">${L('Noch keine Lern-Listen angelegt.','No custom decks yet.')}</p>`}</div>`;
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
 const deckLbl=d=>(!d||d==='Allgemein')?L('Allgemein','General'):d;
 if(customQuizState){
  const q=customQuizState;
  if(q.pos>=q.items.length){
   view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">📝 ${L('Eigene Vokabeln','My words')}</span><div style="font-size:48px;margin:12px">${q.score>=Math.ceil(q.items.length*0.7)?'🏆':'💪'}</div><h2>${q.score}/${q.items.length} ${L('richtig','correct')}</h2><button id="cqAgain" class="btn wide">${L('Neue Runde','New round')}</button><button id="cqBack" class="btn secondary wide" style="margin-top:10px">${L('← Zu meinen Vokabeln','← Back to my words')}</button></section>`;
   $('#cqAgain').onclick=startCustomPractice;$('#cqBack').onclick=()=>{customQuizState=null;renderCustom()};return;
  }
  const cur=q.items[q.pos];
  if(!q.options){
   const distPool=[...new Set([...state.customWords.map(x=>x.de),...units.flatMap(u=>u.items.slice(0,5).map((_,ix)=>wordMeaning(u,ix)))].filter(x=>x&&x!==cur.de))];
   q.options=rand([cur.de,...rand(distPool).slice(0,3)]);
  }
  const ok=q.selected===cur.de;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">📝 Deck: ${esc(deckLbl(cur.deck))}</span><span class="muted">${q.pos+1}/${q.items.length}</span></div>${progress(q.pos,q.items.length)}<div class="question" lang="ja">${esc(cur.jp)}</div><div style="text-align:center;margin-bottom:8px"><button id="speak" class="btn secondary">${L('🔊 Anhören','🔊 Listen')}</button></div><div class="answers">${q.options.map((opt,i)=>`<button class="answer ${q.selected!==null?(opt===cur.de?'correct':opt===q.selected?'wrong':''):''}" data-cq-ans="${i}" ${q.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${q.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(cur.de)}${cur.rom?`<br><small>${esc(cur.rom)}</small>`:''}</div><button id="drillNext" class="btn wide">${q.pos===q.items.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="cqExit" class="btn secondary wide" style="margin-top:10px">${L('Übung beenden','Exit practice')}</button></section>`;
  $('#speak').onclick=()=>speakJapanese(cur.jp);
  view.querySelectorAll('[data-cq-ans]').forEach(b=>b.onclick=()=>{if(q.selected!==null)return;q.selected=q.options[Number(b.dataset.cqAns)];const isOk=q.selected===cur.de;state.total++;if(isOk){state.correct++;state.xp+=10;q.score++;recordActivity('answers',1,10)}else recordActivity('answers',1,0);scheduleReview('cw->'+cur.id,isOk);playFeedback(isOk);streak();save();renderCustom();scheduleAutoNext(isOk,'#drillNext')});
  if($('#drillNext'))$('#drillNext').onclick=()=>{q.pos++;q.selected=null;q.options=null;renderCustom()};
  $('#cqExit').onclick=()=>{customQuizState=null;renderCustom()};
  return;
 }
 const decks=[...new Set(state.customWords.map(w=>w.deck||'Allgemein'))];
 const shown=state.customWords.filter(w=>!customDeckFilter||w.deck===customDeckFilter);
 const cDecks=state.customDecks;
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><h2>${L('📁 Eigene Lern-Listen (Lesezeichen 2.0)','📁 Custom Decks (Bookmarks 2.0)')}</h2><p class="muted">${L('Ordne Wörterbuch-Einträge über 📁 in eigene Listen (z. B. Japan-Reise, N5, Schwierige Verben) und übe sie direkt in Karteikarten, Quiz, Mini-Games oder Pendler-Modus.','Group dictionary words via 📁 into custom decks (e.g. Japan Trip, N5, Hard Verbs) and study them in flashcards, quiz, mini-games or commuter mode.')}</p><div class="row" style="gap:8px;margin:10px 0"><input id="newDeckName" type="text" placeholder="${L('Neuer Listenname (z. B. Japan-Reise)','New deck name (e.g. Japan Trip)')}" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><button id="createDeckBtn" type="button" class="btn">${L('＋ Liste','＋ Deck')}</button></div>${cDecks.length?cDecks.map(d=>{const cnt=(d.keys||[]).length;return `<div class="feedback" style="margin:8px 0;padding:10px"><div class="row" style="gap:8px"><b>📁 ${esc(d.name)} <span class="pill" style="font-size:11px;padding:1px 7px">${cnt}</span></b><button class="btn danger" style="min-height:32px;padding:4px 9px" data-dkdel="${esc(d.id)}" aria-label="${L('Liste löschen','Delete deck')}">🗑</button></div>${cnt?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-fc="${esc(d.id)}">🃏 ${L('Karten','Cards')}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-qz="${esc(d.id)}">🧠 ${L('Quiz','Quiz')}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-gm="${esc(d.id)}">🎮 ${L('Games','Games')}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-cm="${esc(d.id)}">🎧 ${L('Pendler','Audio')}</button><button class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" data-dk-share="${esc(d.id)}">📤 ${L('Teilen','Share')}</button></div>`:`<small class="muted">${L('Noch leer – im Wörterbuch über 📁 Wörter hinzufügen.','Empty — add words in the dictionary via 📁.')}</small>`}</div>`}).join(''):`<p class="muted empty">${L('Noch keine Lern-Listen angelegt.','No custom decks yet.')}</p>`}${deckShareCode?`<div id="deckShareBox" class="feedback" style="margin:10px 0;padding:10px"><div class="row" style="margin-bottom:6px"><b>📤 ${esc(deckShareName)}</b><button type="button" id="closeDeckShare" class="btn secondary" style="min-height:28px;padding:2px 8px;font-size:11px">✕</button></div><textarea id="deckShareOut" readonly rows="2" style="width:100%;box-sizing:border-box;padding:7px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:inherit;font-size:11px;font-family:monospace">${esc(deckShareCode)}</textarea><button type="button" id="deckShareCopy" class="btn secondary wide" style="margin-top:6px;min-height:34px;font-size:12px">📋 ${L('Code kopieren','Copy code')}</button>${(()=>{const qm=buildQrMatrix(deckShareCode);return qm?`<div class="qr-box" style="margin-top:8px"><div class="qr-wrap">${renderQrSvg(deckShareCode,148)}</div></div>`:''})()}</div>`:''}<div class="row" style="gap:6px;margin-top:8px"><input id="deckImpIn" type="text" placeholder="${L('Liste per NH1:-Code importieren…','Import deck via NH1: code…')}" style="flex:1;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:12px"><button type="button" id="deckImpBtn" class="btn secondary" style="min-height:36px;padding:5px 10px;font-size:12px">📥</button></div></section><section class="card"><h2>${L('📝 Eigene Vokabeln & Decks','📝 My words & decks')}</h2><p class="muted">${state.customWords.length} ${L('eigene Einträge in IndexedDB & Backup. Direkt im SRS übbar.','own entries in IndexedDB & backup. Ready to practise in SRS.')}</p><div style="display:flex;flex-direction:column;gap:8px;margin:10px 0"><input id="cwJp" type="text" placeholder="${L('Japanisch (z. B. ラーメン)','Japanese (e.g. ラーメン)')}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><input id="cwDe" type="text" placeholder="${L('Deutsch (z. B. Ramen-Nudelsuppe)','Meaning (e.g. ramen noodle soup)')}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><div class="row" style="gap:8px"><input id="cwRom" type="text" placeholder="Romaji (optional)" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><input id="cwDeck" type="text" placeholder="${L('Deck (z. B. Urlaub)','Deck (e.g. holiday)')}" style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></div><button id="cwAdd" class="btn wide">${L('＋ Wort hinzufügen','＋ Add word')}</button></div>${shown.length?`<button id="customPractice" class="btn secondary wide" style="margin-bottom:10px">🔁 ${L('Eigene Wörter üben','Practise my words')} (${Math.min(10,shown.length)})</button>`:''}${decks.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${['',...decks].map(dk=>`<button class="btn ${dk===customDeckFilter?'':'secondary'}" style="min-height:34px;padding:5px 10px" data-cwdeck="${esc(dk)}">${esc(dk?deckLbl(dk):L('Alle','All'))}</button>`).join('')}</div>`:''}${shown.length?shown.map(w=>`<div class="feedback" style="margin:6px 0;padding:10px"><div class="row" style="gap:8px"><div style="flex:1"><b lang="ja">${esc(w.jp)}</b> <span class="pill" style="font-size:11px;padding:1px 6px">${esc(deckLbl(w.deck))}</span><div>${esc(w.de)}</div>${w.rom?`<small class="muted">${esc(w.rom)}</small>`:''}</div><div style="display:flex;gap:5px"><button class="btn secondary" style="min-height:34px;padding:5px 9px" data-cwsay="${esc(w.jp)}" aria-label="${L('Vorlesen','Read aloud')}">🔊</button><button class="btn danger" style="min-height:34px;padding:5px 9px" data-cwdel="${esc(w.id)}" aria-label="${L('Löschen','Delete')}">🗑</button></div></div></div>`).join(''):`<p class="muted empty">${L('Noch keine eigenen Wörter gespeichert.','No words of your own saved yet.')}</p>`}</section><section class="card"><h3>${L('📦 CSV / Anki-Export & -Import','📦 CSV / Anki export & import')}</h3><p class="muted" style="font-size:13px">${L('Exportiere deine Listen als UTF-8 <code>.csv</code> oder Anki-<code>.tsv</code>, oder importiere vorhandene Wortlisten.','Export your lists as UTF-8 <code>.csv</code> or Anki <code>.tsv</code>, or import existing word lists.')}</p><div class="grid"><button id="expCustomCsv" class="btn secondary">${L('⬇ Eigene (.csv)','⬇ My words (.csv)')}</button><button id="expCustomTsv" class="btn secondary">${L('⬇ Eigene (Anki .tsv)','⬇ My words (Anki .tsv)')}</button><button id="expBmCsv" class="btn secondary">${L('⬇ Lesezeichen (.csv)','⬇ Bookmarks (.csv)')}</button><button id="expProbCsv" class="btn secondary">${L('⬇ Problemwörter (.csv)','⬇ Problem words (.csv)')}</button></div><label class="btn secondary wide" style="margin-top:10px">${L('⬆ CSV / TSV importieren','⬆ Import CSV / TSV')}<input id="csvImport" type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values" style="display:none"></label></section>`;
 $('#createDeckBtn').onclick=()=>{const nm=$('#newDeckName').value;if(!nm.trim())return;createCustomDeck(nm);renderCustom()};
 view.querySelectorAll('[data-dkdel]').forEach(b=>b.onclick=()=>{deleteCustomDeck(b.dataset.dkdel);renderCustom()});
 view.querySelectorAll('[data-dk-fc]').forEach(b=>b.onclick=()=>{tab='flashcards';startFlashcards('deck:'+b.dataset.dkFc)});
 view.querySelectorAll('[data-dk-qz]').forEach(b=>b.onclick=()=>startDeckQuiz(b.dataset.dkQz));
 view.querySelectorAll('[data-dk-gm]').forEach(b=>b.onclick=()=>{state.gamePool='deck:'+b.dataset.dkGm;save();tab='games';renderGamesHub()});
 view.querySelectorAll('[data-dk-cm]').forEach(b=>b.onclick=()=>{commuterSource='deck:'+b.dataset.dkCm;commuterPos=0;tab='commuter';renderCommuter()});
 view.querySelectorAll('[data-dk-share]').forEach(b=>b.onclick=()=>{const d=(state.customDecks||[]).find(x=>x.id===b.dataset.dkShare);if(!d)return;deckShareName=d.name;deckShareCode=encodeSingleDeckPayload(d.id);renderCustom()});
 if($('#closeDeckShare'))$('#closeDeckShare').onclick=()=>{deckShareCode='';deckShareName='';renderCustom()};
 if($('#deckShareCopy'))$('#deckShareCopy').onclick=()=>{const t=$('#deckShareOut');if(!t)return;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).catch(()=>{});showEePop(L('📋 Listen-Code kopiert!','📋 Deck code copied!'),1500)};
 if($('#deckImpBtn'))$('#deckImpBtn').onclick=async()=>{try{const p=decodeTransferPayload($('#deckImpIn').value);const res=await applyTransferPayload(p);showEePop(L(`✅ +${res.addedD} Liste(n) importiert!`,`✅ +${res.addedD} deck(s) imported!`),1700);renderCustom()}catch(err){alert(L('Import fehlgeschlagen: ','Import failed: ')+err.message)}};
 $('#cwAdd').onclick=()=>{const jp=$('#cwJp').value.trim(),de=$('#cwDe').value.trim(),rom=$('#cwRom').value.trim(),deck=$('#cwDeck').value.trim()||'Allgemein';if(!jp||!de){alert(L('Bitte Japanisch und Deutsch ausfüllen.','Please fill in Japanese and meaning.'));return}state.customWords.push({id:'cw_'+Date.now().toString(36),jp,de,rom,deck});save();renderCustom()};
 if($('#customPractice'))$('#customPractice').onclick=startCustomPractice;
 view.querySelectorAll('[data-cwdeck]').forEach(b=>b.onclick=()=>{customDeckFilter=b.dataset.cwdeck;renderCustom()});
 view.querySelectorAll('[data-cwsay]').forEach(b=>b.onclick=()=>speakJapanese(b.dataset.cwsay));
 view.querySelectorAll('[data-cwdel]').forEach(b=>b.onclick=()=>{state.customWords=state.customWords.filter(w=>w.id!==b.dataset.cwdel);save();renderCustom()});
 $('#expCustomCsv').onclick=()=>exportWordsFile('custom',',');
 $('#expCustomTsv').onclick=()=>exportWordsFile('custom','\t');
 $('#expBmCsv').onclick=()=>exportWordsFile('bm',',');
 $('#expProbCsv').onclick=()=>exportWordsFile('prob',',');
 $('#csvImport').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>IMPORT_LIMITS.bytes)throw Error(L('Datei zu groß','File too large'));const n=await importCsvText(await f.text());alert(L(`${n} neue Wörter importiert!`,`${n} new words imported!`));renderCustom()}catch(err){alert(L('Import fehlgeschlagen: ','Import failed: ')+err.message)}};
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
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nihongo PWA//DE','BEGIN:VEVENT',`UID:nihongo-daily-${d}@local`,`DTSTAMP:${d}T000000Z`,`DTSTART:${d}T${hh}${mm}00`,'RRULE:FREQ=DAILY',L('SUMMARY:Japanisch lernen (Nihongo)','SUMMARY:Learn Japanese (Nihongo)'),L('DESCRIPTION:Kurze tägliche Runde in der Nihongo-PWA!','DESCRIPTION:A short daily round in the Nihongo PWA!'),'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY',L('DESCRIPTION:Zeit für deine Nihongo-Runde!','DESCRIPTION:Time for your Nihongo round!'),'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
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
  view.innerHTML=`${subBackBtn('games','Mini-Games')}<section class="card hero" style="text-align:center"><span class="pill">⚡ ${L('60s-Blitzrunde','60s Blitz Round')} (${esc(blitzCat)})</span><div style="font-size:48px;margin:12px">⏱️</div><h2>${blitzScore} ${L('Punkte','points')}</h2><p>${L('Highscore:','High score:')} <b>${best}</b> · Bonus: +${Math.min(50,blitzScore*2)} XP</p><button id="bzRestart" class="btn wide">${L('Noch eine Runde!','Play again!')}</button></section>`;
  $('#bzRestart').onclick=()=>startBlitz(blitzCat);
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopBlitz();tab=b.dataset.hubBack;render()});return;
 }
 if(!blitzActive){
  const bzCats=[['hira','Hiragana'],['kata','Katakana'],...['A1','A2','B1','B2'].filter(isLevelEnabled).map(l=>[l,l])];
  if(!bzCats.some(([v])=>v===blitzCat))blitzCat=bzCats[0][0];
  view.innerHTML=`${subBackBtn('games','Mini-Games')}<section class="card hero"><span class="pill">⚡ ${L('60-Sekunden-Blitzrunde','60-Second Blitz Round')}</span><h2 style="margin-top:10px">${L('Wie schnell erkennst du es?','How fast can you spot it?')}</h2><p class="muted">${L('Beantworte so viele Fragen wie möglich in 60 Sekunden. Jede Serie zählt!','Answer as many questions as possible in 60 seconds. Combos count!')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0">${bzCats.map(([v,l])=>`<button class="btn ${v===blitzCat?'':'secondary'}" style="min-height:38px;padding:6px 12px" data-bzcat="${v}">${l} (${state.blitzBest[v]||0})</button>`).join('')}</div><button id="bzStart" class="btn wide">${L('⚡ Jetzt starten (60 Sek.)','⚡ Start now (60s)')}</button></section>`;
  view.querySelectorAll('[data-bzcat]').forEach(b=>b.onclick=()=>{blitzCat=b.dataset.bzcat;renderBlitz(false)});
  $('#bzStart').onclick=()=>startBlitz(blitzCat);
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopBlitz();tab=b.dataset.hubBack;render()});return;
 }
 if(!blitzQ){stopBlitz();renderBlitz(false);return}
 view.innerHTML=`<section class="card"><div class="row"><span class="pill">⚡ ${esc(blitzCat)} · ${L('Punkte:','Score:')} ${blitzScore} · ${L('Kombo:','Combo:')} ${blitzCombo}x</span><b id="bzTime" style="font-size:18px">${blitzLeft}s</b></div><div class="question" lang="ja">${esc(blitzQ.prompt)}</div><div class="answers">${blitzQ.options.map((o,i)=>`<button class="answer" data-bzans="${i}">${esc(o)}</button>`).join('')}</div><button id="bzStop" class="btn secondary wide">${L('Abbrechen','Cancel')}</button></section>`;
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
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('⌨️ Hör-Diktat mit Wort-Diff','⌨️ Listening Dictation (Word Diff)')}</h2><p class="muted">${L('Höre dir den Satz an und tippe ihn ein','Listen to the sentence and type it')} (${dictIdxPos%dcList.length+1}/${dcList.length} · ${esc(t[1])}).</p><div class="row" style="gap:8px;margin:10px 0"><button id="dcPlay" class="btn" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="dcSlow" class="btn secondary">${L('🐢 Langsam','🐢 Slow')}</button></div><label style="margin:6px 0"><input id="imeToggle" type="checkbox" ${state.imeEnabled?'checked':''}> ${L('Live-Romaji → Hiragana (IME)','Live Romaji → Hiragana (IME)')}</label><textarea id="dictInput" rows="3" placeholder="${L('Tippe hier auf Japanisch (oder Romaji mit IME)…','Type in Japanese (or Romaji with IME)…')}" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit"></textarea><div class="row" style="gap:8px;margin-top:10px"><button id="dictCheck" class="btn" style="flex:1">${L('🔎 Vergleichen','🔎 Compare')}</button><button id="dcNext" class="btn secondary">${L('Nächster Satz →','Next sentence →')}</button></div>${dictResult?`<div class="feedback" style="margin-top:12px"><b>${L('Übereinstimmung:','Match:')} ${dictResult.pct} %</b><div lang="ja" style="font-size:19px;line-height:2;margin-top:6px">${dictResult.html}</div><small class="muted" style="display:block;margin-top:4px">${esc(lTrans)}</small></div>`:''}</section>`;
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
 'Höflichkeit':'Politeness',
 'Café & Konbini':'Café & Konbini',
 'Verabredungen':'Meetups',
 'Smalltalk':'Smalltalk',
 'Arbeit & Schule':'Work & School',
 'Telefon & Chat':'Phone & Chat',
 'Unterwegs':'Getting Around'
};
const TRAVEL_PHRASES=[
 ['Restaurant','すみません、めにゅーを おねがいします。','sumimasen, menyuu o onegai shimasu','Entschuldigung, die Speisekarte bitte.','Excuse me, the menu please.'],
 ['Restaurant','みずを ください。','mizu o kudasai','Bitte ein Wasser.','Water, please.'],
 ['Restaurant','おかいけいを おねがいします。','okaikei o onegai shimasu','Die Rechnung bitte.','The check, please.'],
 ['Restaurant','これは なんですか。','kore wa nan desu ka','Was ist das?','What is this?'],
 ['Restaurant','べじたりあん りょうりは ありますか。','bejitarian ryouri wa arimasu ka','Haben Sie vegetarische Gerichte?','Do you have vegetarian dishes?'],
 ['Restaurant','おすすめは なんですか。','osusume wa nan desu ka','Was empfehlen Sie?','What do you recommend?'],
 ['Restaurant','たまご あれるぎーが あります。','tamago arerugii ga arimasu','Ich habe eine Eier-Allergie.','I have an egg allergy.'],
 ['Restaurant','あまり からくないのが いいです。','amari karakunai no ga ii desu','Bitte nicht zu scharf.','Not too spicy, please.'],
 ['Restaurant','べつべつに はらえますか。','betsubetsu ni haraemasu ka','Können wir getrennt zahlen?','Can we pay separately?'],
 ['Restaurant','とても おいしかったです！','totemo oishikatta desu','Es war sehr lecker!','It was very delicious!'],
 ['Bahnhof','えきは どこですか。','eki wa doko desu ka','Wo ist der Bahnhof?','Where is the train station?'],
 ['Bahnhof','この でんしゃは とうきょうに いきますか。','kono densha wa toukyou ni ikimasu ka','Fährt dieser Zug nach Tokio?','Does this train go to Tokyo?'],
 ['Bahnhof','きっぷは どこで かえますか。','kippu wa doko de kaemasu ka','Wo kann man Fahrkarten kaufen?','Where can I buy tickets?'],
 ['Bahnhof','なんばんせん から でますか。','nanbansen kara demasu ka','Von welchem Gleis fährt er ab?','Which platform does it depart from?'],
 ['Bahnhof','ちずを みせて ください。','chizu o misete kudasai','Zeigen Sie mir bitte die Karte.','Please show me the map.'],
 ['Bahnhof','のりかえは ありますか。','norikae wa arimasu ka','Muss ich umsteigen?','Do I need to transfer?'],
 ['Bahnhof','つぎの でんしゃは なんじですか。','tsugi no densha wa nanji desu ka','Wann fährt der nächste Zug?','What time is the next train?'],
 ['Bahnhof','しゅうでんは なんじですか。','shuuden wa nanji desu ka','Wann fährt der letzte Zug?','When is the last train?'],
 ['Bahnhof','こいんろっかーは どこですか。','koin rokkaa wa doko desu ka','Wo sind die Schließfächer?','Where are the coin lockers?'],
 ['Bahnhof','ICカードを ちゃーじしたいです。','IC kaado o chaaji shitai desu','Ich möchte meine IC-Karte aufladen.','I would like to top up my IC card.'],
 ['Hotel','ちぇっくいんを おねがいします。','chekkuin o onegai shimasu','Ich möchte bitte einchecken.','I would like to check in, please.'],
 ['Hotel','わいふぁいの ぱすわーどは なんですか。','waifai no pasuwaado wa nan desu ka','Wie lautet das WLAN-Passwort?','What is the Wi-Fi password?'],
 ['Hotel','にもつを あずかって いただけますか。','nimotsu o azukatte itadakemasu ka','Können Sie mein Gepäck aufbewahren?','Could you store my luggage?'],
 ['Hotel','ちぇっくあうとは なんじですか。','chekkuauto wa nanji desu ka','Wann ist Check-out?','What time is check-out?'],
 ['Hotel','たおるを もう いちまい ください。','taoru o mou ichimai kudasai','Bitte noch ein Handtuch.','One more towel, please.'],
 ['Hotel','あさごはんは なんじからですか。','asagohan wa nanji kara desu ka','Ab wann gibt es Frühstück?','What time does breakfast start?'],
 ['Hotel','へやの かぎを わすれました。','heya no kagi o wasuremashita','Ich habe meinen Zimmerschlüssel vergessen.','I forgot my room key.'],
 ['Hotel','えあこんが うごきません。','eakon ga ugokimasen','Die Klimaanlage funktioniert nicht.','The air conditioner is not working.'],
 ['Hotel','たくしーを よんで いただけますか。','takushii o yonde itadakemasu ka','Können Sie ein Taxi rufen?','Could you call a taxi?'],
 ['Hotel','しずかな へやを おねがいします。','shizuka na heya o onegai shimasu','Ein ruhiges Zimmer bitte.','A quiet room, please.'],
 ['Arzt / Notfall','びょういんへ いきたいです。','byouin e ikitai desu','Ich möchte ins Krankenhaus.','I want to go to the hospital.'],
 ['Arzt / Notfall','あたまが いたいです。','atama ga itai desu','Ich habe Kopfschmerzen.','I have a headache.'],
 ['Arzt / Notfall','ねつが あります。','netsu ga arimasu','Ich habe Fieber.','I have a fever.'],
 ['Arzt / Notfall','たすけて ください！','tasukete kudasai','Hilfe, bitte!','Help, please!'],
 ['Arzt / Notfall','くすりやは どこですか。','kusuriya wa doko desu ka','Wo ist die Apotheke?','Where is the pharmacy?'],
 ['Arzt / Notfall','おなかが いたいです。','onaka ga itai desu','Ich habe Bauchschmerzen.','I have a stomachache.'],
 ['Arzt / Notfall','かぜを ひきました。','kaze o hikimashita','Ich habe mich erkältet.','I caught a cold.'],
 ['Arzt / Notfall','きゅうきゅうしゃを よんで ください！','kyuukyuusha o yonde kudasai','Rufen Sie bitte einen Krankenwagen!','Please call an ambulance!'],
 ['Arzt / Notfall','さいふを なくしました。','saifu o nakushimashita','Ich habe mein Portemonnaie verloren.','I lost my wallet.'],
 ['Arzt / Notfall','けいさつは どこですか。','keisatsu wa doko desu ka','Wo ist die Polizei?','Where is the police station?'],
 ['Einkaufen','これは いくらですか。','kore wa ikura desu ka','Wie viel kostet das?','How much is this?'],
 ['Einkaufen','かーどで はらえますか。','kaado de haraemasu ka','Kann ich mit Karte zahlen?','Can I pay by card?'],
 ['Einkaufen','ふくろは いりません。','fukuro wa irimasen','Ich brauche keine Tüte.','I do not need a bag.'],
 ['Einkaufen','もう すこし おおきい さいずは ありますか。','mou sukoshi ookii saizu wa arimasu ka','Gibt es eine etwas größere Größe?','Do you have a slightly larger size?'],
 ['Einkaufen','これを ください。','kore o kudasai','Ich nehme das bitte.','I will take this, please.'],
 ['Einkaufen','しちゃくしても いいですか。','shichaku shitemo ii desu ka','Darf ich es anprobieren?','May I try this on?'],
 ['Einkaufen','ほかの いろは ありますか。','hoka no iro wa arimasu ka','Gibt es andere Farben?','Do you have other colors?'],
 ['Einkaufen','めんぜいで かえますか。','menzei de kaemasu ka','Kann ich steuerfrei einkaufen?','Can I buy this tax-free?'],
 ['Einkaufen','れしーとを ください。','reshiito o kudasai','Den Kassenbon bitte.','The receipt, please.'],
 ['Einkaufen','ぷれぜんとように つつんで ください。','purezento you ni tsutsunde kudasai','Bitte als Geschenk einpacken.','Please wrap it as a gift.'],
 ['Höflichkeit','もう いちど ゆっくり おねがいします。','mou ichido yukkuri onegai shimasu','Noch einmal langsam bitte.','Once more slowly, please.'],
 ['Höflichkeit','にほんごは すこし しか わかりません。','nihongo wa sukoshi shika wakarimasen','Ich verstehe nur wenig Japanisch.','I only understand a little Japanese.'],
 ['Höflichkeit','えいごを はなせますか。','eigo o hanasemasu ka','Sprechen Sie Englisch?','Do you speak English?'],
 ['Höflichkeit','といれは どこですか。','toire wa doko desu ka','Wo ist die Toilette?','Where is the restroom?'],
 ['Höflichkeit','ありがとう ございます！','arigatou gozaimasu','Vielen Dank!','Thank you very much!'],
 ['Höflichkeit','すみません、ちょっと いいですか。','sumimasen, chotto ii desu ka','Entschuldigung, haben Sie kurz Zeit?','Excuse me, do you have a moment?'],
 ['Höflichkeit','おじゃまします。','ojama shimasu','Entschuldigen Sie die Störung (beim Eintreten).','Excuse me for intruding.'],
 ['Höflichkeit','ごめんなさい、おくれました。','gomennasai, okuremashita','Tut mir leid, ich bin zu spät.','Sorry, I am late.'],
 ['Höflichkeit','きに しないで ください。','ki ni shinaide kudasai','Machen Sie sich nichts draus.','Please do not worry about it.'],
 ['Höflichkeit','また よろしく おねがいします。','mata yoroshiku onegai shimasu','Bis zum nächsten Mal / Alles Gute!','Looking forward to next time!'],
 ['Café & Konbini','あいすこーひーを ひとつ ください。','aisu koohii o hitotsu kudasai','Einen Eiskaffee bitte.','One iced coffee, please.'],
 ['Café & Konbini','ほっとで おねがいします。','hotto de onegai shimasu','Heiß bitte.','Hot, please.'],
 ['Café & Konbini','もちかえりで おねがいします。','mochikaeri de onegai shimasu','Zum Mitnehmen bitte.','To go, please.'],
 ['Café & Konbini','ここで のんでいきます。','koko de nonde ikimasu','Ich trinke es hier.','I will drink it here.'],
 ['Café & Konbini','おべんとうを あたためて ください。','obentou o atatamete kudasai','Bitte wärmen Sie das Bento auf.','Please heat up the bento.'],
 ['Café & Konbini','おはしを いちぜん ください。','ohashi o ichizen kudasai','Ein Paar Stäbchen bitte.','One pair of chopsticks, please.'],
 ['Café & Konbini','すぷーんも おねがいします。','supuun mo onegai shimasu','Einen Löffel bitte auch.','A spoon as well, please.'],
 ['Café & Konbini','わいふぁいは つかえますか。','waifai wa tsukaemasu ka','Kann man hier WLAN nutzen?','Can I use Wi-Fi here?'],
 ['Café & Konbini','じゅうでんしても いいですか。','juuden shitemo ii desu ka','Darf ich hier aufladen?','May I charge my device here?'],
 ['Café & Konbini','すとろーは どこですか。','sutoroo wa doko desu ka','Wo sind die Strohhalme?','Where are the straws?'],
 ['Verabredungen','こんしゅうの どようびは あいていますか。','konshuu no doyoubi wa aite imasu ka','Hast du diesen Samstag Zeit?','Are you free this Saturday?'],
 ['Verabredungen','いっしょに ごはんを たべませんか。','issho ni gohan o tabemasen ka','Wollen wir zusammen essen gehen?','Shall we eat together?'],
 ['Verabredungen','なんじに あいましょうか。','nanji ni aimashou ka','Um wie viel Uhr sollen wir uns treffen?','What time shall we meet?'],
 ['Verabredungen','えきの まえで まちあわせましょう。','eki no mae de machiawasemashou','Lass uns vor dem Bahnhof treffen.','Let us meet in front of the station.'],
 ['Verabredungen','ごめんなさい、すこし おくれます。','gomennasai, sukoshi okuremasu','Tut mir leid, ich komme etwas später.','Sorry, I will be a little late.'],
 ['Verabredungen','もうすぐ つきます。','mousugu tsukimasu','Ich bin gleich da.','I will be there soon.'],
 ['Verabredungen','また らいしゅうに しませんか。','mata raishuu ni shimasen ka','Wollen wir es auf nächste Woche verschieben?','Shall we do it next week instead?'],
 ['Verabredungen','きょうは とても たのしかったです。','kyou wa totemo tanoshikatta desu','Heute hat es sehr viel Spaß gemacht.','Today was really fun.'],
 ['Verabredungen','また いっしょに いきましょう。','mata issho ni ikimashou','Lass uns bald wieder zusammen gehen.','Let us go together again.'],
 ['Verabredungen','きをつけて かえってね。','ki o tsukete kaette ne','Komm gut nach Hause!','Get home safely!'],
 ['Smalltalk','きょうは いい てんきですね。','kyou wa ii tenki desu ne','Heute ist schönes Wetter, nicht wahr?','Nice weather today, is it not?'],
 ['Smalltalk','しゅうまつは なにを しましたか。','shuumatsu wa nani o shimashita ka','Was hast du am Wochenende gemacht?','What did you do on the weekend?'],
 ['Smalltalk','しゅみは なんですか。','shumi wa nan desu ka','Was sind deine Hobbys?','What are your hobbies?'],
 ['Smalltalk','にほんに どのくらい すんでいますか。','nihon ni dono kurai sunde imasu ka','Wie lange lebst du schon in Japan?','How long have you been living in Japan?'],
 ['Smalltalk','おひさしぶりです！','ohisashiburi desu','Lange nicht gesehen!','Long time no see!'],
 ['Smalltalk','おげんきでしたか。','ogenki deshita ka','Wie ging es dir?','Have you been well?'],
 ['Smalltalk','にほんごが とても じょうずですね。','nihongo ga totemo jouzu desu ne','Dein Japanisch ist richtig gut!','Your Japanese is really good!'],
 ['Smalltalk','なるほど、わかりました。','naruhodo, wakarimashita','Aha, jetzt verstehe ich.','I see, got it.'],
 ['Smalltalk','それは すごいですね！','sore wa sugoi desu ne','Das ist ja toll!','That is amazing!'],
 ['Smalltalk','わたしも そう おもいます。','watashi mo sou omoimasu','Das denke ich auch.','I think so too.'],
 ['Arbeit & Schule','しつもんが あります。','shitsumon ga arimasu','Ich habe eine Frage.','I have a question.'],
 ['Arbeit & Schule','もういちど せつめいして ください。','mou ichido setsumei shite kudasai','Bitte erklären Sie es noch einmal.','Please explain it once more.'],
 ['Arbeit & Schule','しめきりは いつですか。','shimekiri wa itsu desu ka','Wann ist die Frist?','When is the deadline?'],
 ['Arbeit & Schule','あとで おくります。','atode okurimasu','Ich schicke es später.','I will send it later.'],
 ['Arbeit & Schule','かくにんして いただけますか。','kakunin shite itadakemasu ka','Könnten Sie das überprüfen?','Could you check this?'],
 ['Arbeit & Schule','きゅうけいに しましょう。','kyuukei ni shimashou','Lass uns eine Pause machen.','Let us take a break.'],
 ['Arbeit & Schule','おさきに しつれいします。','osaki ni shitsurei shimasu','Ich gehe dann mal (Feierabend).','Excuse me for leaving first.'],
 ['Arbeit & Schule','おつかれさまでした！','otsukaresama deshita','Danke für deine gute Arbeit!','Thanks for your hard work!'],
 ['Arbeit & Schule','あしたは やすみです。','ashita wa yasumi desu','Morgen habe ich frei.','Tomorrow is my day off.'],
 ['Arbeit & Schule','かいぎは なんじからですか。','kaigi wa nanji kara desu ka','Ab wann ist das Meeting?','What time does the meeting start?'],
 ['Telefon & Chat','もしもし、きこえますか。','moshimoshi, kikoemasu ka','Hallo, kannst du mich hören?','Hello, can you hear me?'],
 ['Telefon & Chat','あとで でんわします。','atode denwa shimasu','Ich rufe später zurück.','I will call back later.'],
 ['Telefon & Chat','いま でんしゃの なかです。','ima densha no naka desu','Ich bin gerade im Zug.','I am on the train right now.'],
 ['Telefon & Chat','へんじが おそくて ごめんなさい。','henji ga osokute gomennasai','Sorry für die späte Antwort.','Sorry for the late reply.'],
 ['Telefon & Chat','めーるを おくりました。','meeru o okurimashita','Ich habe dir eine E-Mail geschickt.','I sent you an email.'],
 ['Telefon & Chat','しゃしんを おくって ください。','shashin o okutte kudasai','Schick mir bitte das Foto.','Please send me the photo.'],
 ['Telefon & Chat','ばってりーが もう ありません。','batterii ga mou arimasen','Mein Akku ist fast leer.','My battery is almost dead.'],
 ['Telefon & Chat','みゅーとに なって いますよ。','myuuto ni natte imasu yo','Du bist stumm geschaltet.','You are on mute.'],
 ['Telefon & Chat','れんらく ありがとう！','renraku arigatou','Danke für die Nachricht!','Thanks for reaching out!'],
 ['Telefon & Chat','また れんらくします。','mata renraku shimasu','Ich melde mich wieder.','I will be in touch again.'],
 ['Unterwegs','まっすぐ いって ください。','massugu itte kudasai','Bitte gehen Sie geradeaus.','Please go straight ahead.'],
 ['Unterwegs','みぎに まがって ください。','migi ni magatte kudasai','Bitte biegen Sie rechts ab.','Please turn right.'],
 ['Unterwegs','ひだりに まがって ください。','hidari ni magatte kudasai','Bitte biegen Sie links ab.','Please turn left.'],
 ['Unterwegs','あるいて どのくらい かかりますか。','aruite dono kurai kakarimasu ka','Wie lange dauert es zu Fuß?','How long does it take on foot?'],
 ['Unterwegs','ばすていは どこですか。','basutei wa doko desu ka','Wo ist die Bushaltestelle?','Where is the bus stop?'],
 ['Unterwegs','みちに まよいました。','michi ni mayoimashita','Ich habe mich verlaufen.','I got lost.'],
 ['Unterwegs','この じゅうしょへ いきたいです。','kono juusho e ikitai desu','Ich möchte zu dieser Adresse.','I would like to go to this address.'],
 ['Unterwegs','ここで とまって ください。','koko de tomatte kudasai','Bitte halten Sie hier an.','Please stop here.'],
 ['Unterwegs','しゃしんを とって いただけますか。','shashin o totte itadakemasu ka','Könnten Sie ein Foto machen?','Could you take a photo for me?'],
 ['Unterwegs','ちかくに こんびにが ありますか。','chikaku ni konbini ga arimasu ka','Gibt es hier einen Konbini in der Nähe?','Is there a convenience store nearby?']
];
// === Feature: Sentence Mining (+ SRS) ===
function isMinedSentence(jp){const s=String(jp||'').trim();return !!s&&(state.customWords||[]).some(w=>w.jp===s)}
function mineSentence(jp,de,rom=''){
 const s=String(jp||'').trim(),m=String(de||'').trim();
 if(!s||!m)return false;
 state.customWords=state.customWords||[];
 if(state.customWords.some(w=>w.jp===s))return false;
 const id='cw_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 state.customWords.push({id,jp:s,de:m,rom:String(rom||'').trim(),deck:L('Sätze','Sentences')});
 state.reviewSchedule=state.reviewSchedule||{};
 state.reviewSchedule['cw->'+id]={due:today(),interval:1,ease:2.3,reps:0};
 save();
 return true;
}
function mineBtnHtml(jp,de,rom,extra=''){
 const mined=isMinedSentence(jp);
 return `<button type="button" class="btn secondary${mined?' mine-btn-on':''}" style="min-height:36px;padding:5px 10px;font-size:12px" data-mine-jp="${esc(jp)}" data-mine-de="${esc(de)}" data-mine-rom="${esc(rom||'')}" ${extra}${mined?' disabled':''}>${mined?L('✅ Im SRS','✅ In SRS'):L('＋ SRS','＋ SRS')}</button>`;
}
function bindMineButtons(root=view){
 root.querySelectorAll('[data-mine-jp]').forEach(b=>{
  if(b.dataset.mineBound)return;
  b.dataset.mineBound='1';
  b.onclick=()=>{
   let meaning=String(b.dataset.mineDe||'').trim();
   if(!meaning&&b.dataset.mineNeedsMeaning==='1'){
    const answer=prompt(L('Bedeutung des Satzes eingeben:','Enter the meaning of this sentence:'),'');
    meaning=answer===null?'':answer.trim();
    if(!meaning)return;
   }
   const ok=mineSentence(b.dataset.mineJp,meaning,b.dataset.mineRom);
   if(!ok)return;
   b.textContent=L('✅ Im SRS','✅ In SRS');
   b.classList.add('mine-btn-on');
   b.disabled=true;
   if(ok&&typeof showEePop==='function')showEePop(L('＋ Satz im SRS gespeichert!','＋ Sentence saved to SRS!'),1800);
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
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><h2>${L('🧭 Alltags- & Reise-Sprachführer','🧭 Everyday & Travel Phrasebook')}</h2><p class="muted">${L(`Offline-Spickzettel mit ${TRAVEL_PHRASES.length} Sätzen in ${cats.length} Kategorien. Tippe auf „Zeigekarte“, um den Satz groß vorzuzeigen.`,`Offline cheat sheet with ${TRAVEL_PHRASES.length} phrases in ${cats.length} categories. Tap "Show card" to display it big.`)}</p><input id="travelSearch" class="cat-search" type="search" value="${esc(travelQuery)}" placeholder="${L('🔍 Satz suchen (alle 12 Kategorien)…','🔍 Search phrases (all 12 categories)…')}" style="margin:8px 0">${tq?'':`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${cats.map(c=>`<button class="btn ${c===travelCat?'':'secondary'}" style="min-height:36px;padding:6px 10px" data-tcat="${esc(c)}">${esc(catLbl(c))}</button>`).join('')}</div>`}${list.map((p,i)=>`<div class="feedback" style="margin:8px 0;padding:12px">${tq?`<small class="pill" style="font-size:11px;padding:2px 7px;margin-bottom:4px;display:inline-block">${esc(catLbl(p[0]))}</small>`:''}<b lang="ja" style="font-size:18px;display:block">${esc(p[1])}</b><small class="muted" style="display:block">${esc(p[2])}</small><div style="margin:4px 0 8px">${esc(pTxt(p))}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn secondary" style="min-height:36px;padding:5px 10px" data-tsay="${i}" aria-label="${L('Satz vorlesen','Speak phrase')}">🔊</button><button class="btn secondary" style="min-height:36px;padding:5px 10px" data-tshow="${i}">${L('📱 Zeigekarte','📱 Show card')}</button>${mineBtnHtml(p[1],pTxt(p),p[2])}</div></div>`).join('')||`<p class="empty">${L('Kein passender Satz gefunden.','No matching phrase found.')}</p>`}</section>${showCardPhrase?`<div id="showCardModal" class="showcard-overlay" role="dialog" aria-modal="true" aria-label="${L('Japanische Zeigekarte','Japanese show card')}"><div lang="ja" style="font-size:clamp(28px,8vw,46px);font-weight:800;line-height:1.5;margin-bottom:18px">${esc(showCardPhrase[1])}</div><p style="font-size:18px;color:var(--muted);margin:0 0 8px">${esc(showCardPhrase[2])}</p><p style="font-size:20px;margin:0 0 28px">${esc(pTxt(showCardPhrase))}</p><div style="display:flex;gap:10px"><button id="scSpeak" class="btn">${L('🔊 Vorlesen','🔊 Speak')}</button><button id="scClose" class="btn secondary">${L('Schließen','Close')}</button></div></div>`:''}`;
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
function subBackBtn(target,label){const dest=target||lastHubTab||'home';const deLbl=({practice:'Praxis',more:'Mehr',learn:'Lernen',home:'Start',review:'Üben',games:'Mini-Games'})[dest]||label;const enLbl=isEn()?(({Praxis:'Practice',Mehr:'More',Lernen:'Learn',Start:'Home','Üben':'Review','Mini-Games':'Mini-Games'})[deLbl]||deLbl):deLbl;return `<button class="btn secondary sub-back" data-hub-back="${dest}">← ${enLbl}</button>`}
function subModeBar(items,activeId){
 return `<div class="subtab-bar" role="tablist">${items.map(([id,lbl])=>`<button type="button" role="tab" aria-selected="${id===activeId}" class="subtab-btn${id===activeId?' active':''}" data-sub-mode="${id}">${lbl}</button>`).join('')}</div>`;
}
function bindSubModeBar(onSwitch){
 view.querySelectorAll('[data-sub-mode]').forEach(b=>b.onclick=()=>{const dest=b.dataset.subMode;if(onSwitch)onSwitch();stopMic();tab=dest;render()});
}
const PRACTICE_GROUPS=[
 {id:'speakListen',ico:'🎧',de:'Hören & Sprechen',en:'Listening & Speaking',ids:['dialogue','listeningComp','numListen','shadowing','commuter','dictation']},
 {id:'readWrite',ico:'📖',de:'Lesen, Schreiben & Grammatik',en:'Reading, Writing & Grammar',ids:['reading','grammar','writing','canvas','parser','flickTrainer']},
 {id:'everyday',ico:'🏮',de:'Alltag & Kultur',en:'Everyday & Culture',ids:['scenarios','signs','register']},
 {id:'gamesSpeed',ico:'🎮',de:'Drills, Tempo & Spiele',en:'Drills, Speed & Games',ids:['drills','games','focusTimer']}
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
  {id:'dialogue',group:'speakListen',ico:'🗣️',title:L('Dialogtraining','Dialogue Practice'),sub:L(`${enConvs.length} Szenen (${activeLevelsLabel()}) · ${dDone} gemeistert`,`${enConvs.length} scenes (${activeLevelsLabel()}) · ${dDone} mastered`)},
  {id:'listeningComp',group:'speakListen',ico:'🎧',title:L('Hörverständnis-Tests','Listening Comprehension'),sub:L(`${lDone}/${lPool.length} Hörtests (${activeLevelsLabel()}) mit Transkript-Hilfe`,`${lDone}/${lPool.length} listening tests (${activeLevelsLabel()}) with transcript help`)},
  {id:'numListen',group:'speakListen',ico:'💴',title:L('Zahlen-, Preis- & Zeithörtrainer','Numbers, Prices & Time Listening'),sub:L('Endlos-Zufallsgenerator: Yen, große Zahlen, Uhrzeiten, Daten & Wochentage','Endless drill: Yen, big numbers, times, dates & weekdays')},
  {id:'shadowing',group:'speakListen',ico:'🎙️',title:L('Sprech-Studio (Shadowing & Mikrofon)','Speaking Studio (Shadowing & Mic)'),sub:L('Aufnehmen & A/B-Vergleich · Sprach-Check (ja-JP)','Record & A/B compare · Speech check (ja-JP)')},
  {id:'commuter',group:'speakListen',ico:'🎧',title:L('Pendler-Modus (Audio-Only)','Commuter Mode (Audio-Only)'),sub:L('Automatische Hörschleife für unterwegs','Automatic listening loop on the go')},
  {id:'dictation',group:'speakListen',ico:'⌨️',title:L('Hör-Diktat (mit Wort-Diff)','Listening Dictation (with Word Diff)'),sub:L('Hören, tippen (mit Live-IME) & genau vergleichen','Listen, type (with live IME) & compare word by word')},
  {id:'reading',group:'readWrite',ico:'📖',title:L('Lesetraining','Reading Practice'),sub:L(`${enStories.length} Texte mit Vokabelhilfe & Satzanalyse · ${rDone} gelöst`,`${enStories.length} texts with vocab help & sentence breakdown · ${rDone} solved`)},
  {id:'grammar',group:'readWrite',ico:'🧩',title:L('Grammatik, Satzbau & Hören','Grammar, Sentence Builder & Listening'),sub:L(`${grammarNotes.length} Regeln · Satzbau · Lückentext · ${lDone}/${lPool.length} Hörtests`,`${grammarNotes.length} rules · sentence builder · cloze · ${lDone}/${lPool.length} listening tests`)},
  {id:'writing',group:'readWrite',ico:'✍️',title:L('Schreibstudio','Writing Studio'),sub:L(`${enWriting.length} Aufgaben (${activeLevelsLabel()}) mit Feedback · ${wDone} gespeichert`,`${enWriting.length} tasks (${activeLevelsLabel()}) with feedback · ${wDone} saved`)},
  {id:'canvas',group:'readWrite',ico:'🖌️',title:L('Zeichen-Canvas','Drawing Canvas'),sub:L('Hiragana, Katakana & Kanji mit Strichreihenfolge','Hiragana, Katakana & Kanji with stroke order')},
  {id:'parser',group:'readWrite',ico:'🔍',title:L('Satz-Zerleger & Text-Reader','Sentence Parser & Text Reader'),sub:L('Partikeln farbig erklärt · eigene Texte ＋ SRS','Color-coded particles · custom texts ＋ SRS')},
  {id:'flickTrainer',group:'readWrite',ico:'📱',title:L('Kana-Flick-Tastatur-Trainer','Kana Flick Keyboard Trainer'),sub:L(`12-Tasten-Handy-Wischlayout · Serie: ${state.flickBest||0}`,`12-key phone flick layout · Best: ${state.flickBest||0}`)},
  {id:'scenarios',group:'everyday',ico:'🛒',title:L('Alltags-Szenarien & Simulatoren','Everyday Scenarios & Simulators'),sub:L(`${scnDone}/${MINI_SCENARIOS.length} Szenarien · ${simDone}/${simEn.length} Simulatoren (${activeLevelsLabel()})`,`${scnDone}/${MINI_SCENARIOS.length} scenarios · ${simDone}/${simEn.length} simulators (${activeLevelsLabel()})`)},
  {id:'signs',group:'everyday',ico:'🪧',title:L('Schilder & Speisekarten','Signs & Menus'),sub:L(`Echte Katakana-Schilder, Automaten & Menüs · ${signsDone}/${JP_SIGNS.length}`,`Real Katakana signs, vending & menus · ${signsDone}/${JP_SIGNS.length}`)},
  {id:'register',group:'everyday',ico:'🎭',title:L('Register-Umschalter','Register Switcher'),sub:L('Locker (タメ口) ↔ Standard (丁寧語) ↔ Höflich (敬語)','Casual ↔ Polite ↔ Keigo + quiz')},
  {id:'drills',group:'gamesSpeed',ico:'🎯',title:L('Spezial-Drills','Special Drills'),sub:L('Konjugation · Partikeln · Zählwörter · Keigo','Conjugation · Particles · Counters · Keigo')},
  {id:'games',group:'gamesSpeed',ico:'🎮',title:L('Mini-Games (19 Spiele)','Mini-Games (19 Games)'),sub:L('Blitz · Shiritori · Memory · Wordle · Wort-Snake · Solo-Scrabble · Suchsel · Wabe · Verbindungen · Kreuzwort · Sushi · Bombe · Hör-Memory · Wort-Leiter u. v. m.','Blitz · Shiritori · Memory · Wordle · Word Snake · Solo Scrabble · Word Search · Hive · Connections · Crossword · Sushi · Bomb · Audio Memory · Word Ladder & more')},
  {id:'focusTimer',group:'gamesSpeed',ico:'⏱️',title:L('Fokus-Timer & Ambient','Focus Timer & Ambient'),sub:L('Pomodoro mit Offline-Regen & Tempelglocke','Pomodoro with offline rain & temple bell')}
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
 const quickHtml=(favIds.length||recIds.length)?`<section class="card prac-quick">${favIds.length?`<div class="prac-quick-lbl">⭐ ${L('Favoriten','Favorites')}</div><div class="quick-chips">${favIds.map(id=>{const t=toolMap.get(id);return `<button type="button" class="quick-chip" data-quick-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`}).join('')}</div>`:''}${recIds.length?`<div class="prac-quick-lbl" style="${favIds.length?'margin-top:8px':''}">🕒 ${L('Zuletzt genutzt','Recently used')}</div><div class="quick-chips">${recIds.map(id=>{const t=toolMap.get(id);return `<button type="button" class="quick-chip" data-quick-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`}).join('')}</div>`:''}</section>`:'';
 const groupsHtml=PRACTICE_GROUPS.map(g=>{
  const items=g.ids.map(id=>toolMap.get(id)).filter(t=>t&&(!q||(t.title+' '+t.sub).toLowerCase().includes(q)));
  if(!items.length)return'';
  const isOpen=q?true:!col[g.id];
  return `<details class="card prac-group" data-prac-group="${g.id}" ${isOpen?'open':''}><summary class="prac-group-sum"><span>${g.ico} <b>${esc(L(g.de,g.en))}</b> <small class="muted">(${items.length})</small></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="hub-list prac-group-list">${items.map(t=>{const fav=favIds.includes(t.id);return `<div class="hub-row"><button class="hub-item" data-go-tab="${t.id}"><span class="hub-ico">${t.ico}</span><span class="hub-body"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span><span class="hub-arrow">›</span></button><button type="button" class="hub-fav${fav?' on':''}" data-fav-tab="${t.id}" aria-pressed="${fav}" aria-label="${esc(fav?L('Aus Favoriten entfernen','Remove from favorites'):L('Als Favorit merken','Add to favorites'))}" title="${esc(L('Favorit','Favorite'))}">${fav?'⭐':'☆'}</button></div>`}).join('')}</div></details>`;
 }).join('')||`<section class="card empty">${L('Kein Praxis-Tool gefunden.','No practice tool found.')}</section>`;
 view.innerHTML=`<section class="card hero"><span class="pill">${L('🗣️ Praxis-Hub','🗣️ Practice Hub')} · ${tools.length} Tools</span><h2 style="margin-top:10px">${L('Hören, Lesen, Schreiben & Sprechen','Listening, Reading, Writing & Speaking')}</h2><p class="muted" style="margin-bottom:10px">${L('In 4 Gruppen sortiert. Mit ☆ oben anpinnen.','Sorted into 4 groups. Pin with ☆ to the top.')}</p><div class="prac-toolbar"><input id="practiceFilter" class="cat-search" type="search" value="${esc(practiceFilterQuery)}" placeholder="${L('🔍 Tool filtern (z. B. Dialog, Audio, Kanji)…','🔍 Filter tools (e.g. Dialogue, Audio, Kanji)…')}" style="margin:0;flex:1"><button id="practiceToggleAll" type="button" class="btn secondary" style="min-height:42px;padding:6px 11px;font-size:12px;white-space:nowrap">${allCollapsed?L('Alle auf','Expand all'):L('Alle zu','Collapse all')}</button></div></section>${quickHtml}<div id="practiceGroupsWrap">${groupsHtml}</div>`;
 const bindItems=root=>{
  root.querySelectorAll('[data-go-tab]').forEach(b=>b.onclick=()=>{const dest=b.dataset.goTab;trackPracticeRecent(dest);tab=dest;render()});
  root.querySelectorAll('[data-quick-tab]').forEach(b=>b.onclick=()=>{const dest=b.dataset.quickTab;trackPracticeRecent(dest);tab=dest;render()});
  root.querySelectorAll('[data-fav-tab]').forEach(b=>b.onclick=e=>{e.stopPropagation();togglePracticeFav(b.dataset.favTab);renderPracticeHub()});
  root.querySelectorAll('details[data-prac-group]').forEach(d=>d.addEventListener('toggle',()=>{if(practiceFilterQuery.trim())return;if(!state.practiceCollapsed||typeof state.practiceCollapsed!=='object')state.practiceCollapsed={};if(d.open)delete state.practiceCollapsed[d.dataset.pracGroup];else state.practiceCollapsed[d.dataset.pracGroup]=true;save();const bt=$('#practiceToggleAll');if(bt){const ac=PRACTICE_GROUPS.every(g=>state.practiceCollapsed&&state.practiceCollapsed[g.id]);bt.textContent=ac?L('Alle auf','Expand all'):L('Alle zu','Collapse all')}}));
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
 return `<section id="wotdCard" class="card"><div class="row"><b style="font-size:15px">${L('🌸 Wort des Tages','🌸 Word of the Day')}</b><span class="pill">${esc(levelWithJlpt(w.lvl))}</span></div><div class="question" lang="ja" style="margin:12px 0 4px">${esc(surface)}</div>${ruby}${state.romaji?`<div class="reading">${esc(wordRomaji(w.unit,w.index))}</div>`:''}<p style="text-align:center;font-weight:700;font-size:18px;margin:4px 0 6px">${esc(wordMeaning(w.unit,w.index))}</p><p class="muted" style="text-align:center;font-size:12px;margin:0 0 10px">${w.unit.icon} ${esc(unitTitle(w.unit))}</p>${ex?`<div class="feedback" style="margin:8px 0;font-size:13px"><b lang="ja">${esc(ex[0])}</b><br><small>${esc(ex[1])}</small></div>`:''}${(()=>{const vf=factByJp(w.item[0]);return vf?`<div class="feedback" style="margin:8px 0;font-size:12.5px;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent)"><b>💡 ${L('Fakt','Fact')}:</b> ${esc(isEn()?vf[5]:vf[4])}</div>`:''})()}<div class="row" style="gap:8px;margin-top:8px"><button id="wotdSpeak" type="button" class="btn secondary" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="wotdBm" type="button" class="btn ${bm?'':'secondary'}" style="flex:1" aria-pressed="${bm}">${bm?L('⭐ Gemerkt','⭐ Saved'):L('☆ Merken','☆ Save')}</button><button id="wotdEdit" type="button" class="btn secondary" aria-label="${L('Übersetzung korrigieren','Edit translation')}">✏️</button></div></section>`;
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
 ['ありがとう','arigatou','Danke','Thank you','Wörtlich „schwer zu haben / selten“ (有り難う). Ursprünglich drückte es Staunen über etwas Kostbares und Unerwartetes aus.','Literally "hard to exist / rare" (有り難う), originally expressing wonder at something precious and unexpected.'],
 ['さようなら','sayounara','Auf Wiedersehen','Goodbye','Entstand aus „sayou naraba“ („wenn es denn so ist“) und wird heute meist für längere Abschiede genutzt – im Alltag sagt man oft „じゃね“ oder „またね“.','Comes from "sayou naraba" ("if that is so") and is mainly used for long farewells; daily speech prefers "ja ne" or "mata ne".'],
 ['いただきます','itadakimasu','Guten Appetit (vor dem Essen)','Thanks for the meal (before eating)','Wörtlich „ich empfange demütig“ – es dankt zugleich den Köchen, Bauern und den Lebewesen bzw. Pflanzen für die Nahrung.','Literally "I humbly receive" — thanking cooks, farmers, and the plants or animals that became the meal.'],
 ['ごちそうさまでした','gochisousama deshita','Danke für das Essen (danach)','Thank you for the meal (after eating)','„Chisou“ (馳走) bedeutete früher „umherrennen“, weil Gastgeber weit liefen, um gute Zutaten für ihre Gäste zu besorgen.','"Chisou" (馳走) originally meant "running around", referring to hosts hurrying afar to gather fine ingredients for guests.'],
 ['ねこ','neko','Katze','Cat','In Japan gelten Winkekatzen (Maneki-neko) als Glücksbringer: Die rechte Pfote winkt Geld an, die linke Pfote Kunden und Besucher.','Maneki-neko ("beckoning cats") are good-luck charms: a raised right paw invites wealth, the left invites customers.'],
 ['さくら','sakura','Kirschblüte','Cherry blossom','Die kurze Blütezeit der Sakura symbolisiert in Japan die Vergänglichkeit des Lebens (Mono no aware). Das Picknick darunter heißt Hanami.','Sakura’s brief bloom symbolizes life’s impermanence (mono no aware); flower-viewing picnics underneath are called hanami.'],
 ['こんびに','konbini','Convenience Store','Convenience store','Abkürzung von „convenience store“. In japanischen Konbini kann man nicht nur essen, sondern auch Stromrechnungen zahlen, drucken und Pakete abholen.','Short for "convenience store". Japanese konbini handle far more than snacks: utility bills, printing, tickets, and parcel pickups.'],
 ['でんしゃ','densha','Zug','Train','Wörtlich „elektrischer Wagen“ (電車). Japanische Bahnen melden schon ab wenigen Sekunden Verspätung offizielle Abweichungen – für viele Pendler gibt es Verspätungszettel.','Literally "electric car" (電車). Japanese railways track delays down to the second and issue delay certificates for commuters.'],
 ['おんせん','onsen','Heiße Quelle','Hot spring','Durch vulkanische Aktivität besitzt Japan über 27.000 heiße Quellen. Ein echtes Onsen muss von Natur aus heiß oder mineralhaltig sein.','Thanks to volcanic activity, Japan has over 27,000 hot springs; to qualify as an onsen, water must be naturally heated or mineral-rich.'],
 ['たいふう','taifuu','Taifun','Typhoon','Die meisten Taifune erreichen Japan zwischen August und Oktober. Das Wort klingt nicht zufällig ähnlich wie das englische „typhoon“.','Most typhoons hit Japan between August and October, and the word shares deep linguistic roots with English "typhoon".'],
 ['つなみ','tsunami','Tsunami','Tsunami','Internationales Lehnwort aus dem Japanischen: „tsu“ (津) = Hafen und „nami“ (波) = Welle – wörtlich „Hafenwelle“.','An international loanword from Japanese: "tsu" (津, harbor) + "nami" (波, wave) — literally "harbor wave".'],
 ['からおけ','karaoke','Karaoke','Karaoke','Zusammengesetzt aus „kara“ (空, leer) und „oke“ (abgekürzt von Orchester) – wörtlich „leeres Orchester“. Erfunden in Japan in den 1970er-Jahren.','From "kara" (空, empty) + "oke" (short for orchestra) — literally "empty orchestra", pioneered in Japan in the 1970s.'],
 ['えもじ','emoji','Emoji','Emoji','Hat nichts mit „Emotion“ zu tun! „e“ (絵) heißt Bild und „moji“ (文字) heißt Schriftzeichen – also wörtlich „Bildzeichen“.','Unrelated to English "emotion"! "e" (絵) means picture and "moji" (文字) means character — literally "picture character".'],
 ['おりがみ','origami','Origami','Origami','Aus „ori“ (falten) und „kami“ (Papier). Durch Lautwechsel (Rendaku) wird „kami“ zu „gami“: origami.','From "ori" (fold) + "kami" (paper). Through sequential voicing (rendaku), kami softens to gami: origami.'],
 ['すし','sushi','Sushi','Sushi','Entstand ursprünglich als Fermentationsmethode (Narezushi), bei der gesalzener Fisch in Reis haltbar gemacht wurde – der Reis wurde damals weggeworfen.','Originated as a preservation method (narezushi) fermenting salted fish in rice — originally the rice was discarded.'],
 ['らーめん','raamen','Ramen','Ramen','Ursprünglich aus China übernommen, entwickelte Japan unzählige Regionalstile wie Shoyu (Tokio), Miso (Sapporo) und Tonkotsu (Hakata).','Adapted from Chinese noodle soup, Japan evolved iconic regional styles like shoyu (Tokyo), miso (Sapporo), and tonkotsu (Hakata).'],
 ['おちゃ','ocha','Tee','Tea','Das vorangestellte „o“ ist eine Höflichkeitsvorsilbe. Ohne Zusatz meint „ocha“ in Japan fast immer ungesüßten grünen Tee.','The prefix "o" adds politeness. Without further specification, "ocha" in Japan almost always means unsweetened green tea.'],
 ['まつり','matsuri','Fest / Festival','Festival','Traditionelle Matsuri sind meist mit Shintō-Schreinen verbunden und ziehen mit tragbaren Schreinen (Mikoshi), Taiko-Trommeln und Streetfood durch die Straßen.','Traditional matsuri are tied to Shinto shrines, featuring portable shrines (mikoshi), taiko drums, and festival food stalls.'],
 ['もみじ','momiji','Ahorn / Herbstlaub','Autumn leaves / maple','Herbstlaub-Schauen heißt „Momijigari“ (wörtlich „Ahornjagd“) – das herbstliche Gegenstück zum Kirschblüten-Hanami im Frühling.','Viewing autumn foliage is called "momijigari" (literally "maple hunting"), autumn’s counterpart to spring hanami.'],
 ['ゆき','yuki','Schnee','Snow','Nordjapan (z. B. Sapporo und die Japanischen Alpen) gehört zu den schneereichsten Regionen der Erde – dort werden im Februar riesige Schneeskulpturen gebaut.','Northern Japan (e.g., Sapporo and the Japanese Alps) is among the snowiest places on Earth, hosting giant snow festivals each February.'],
 ['つき','tsuki','Mond','Moon','Im Japanischen sehen die Menschen im Mond traditionell keinen Mann, sondern ein Kaninchen, das Reiskuchen (Mochi) stampft.','In Japanese folklore, the moon shows not a man, but a rabbit pounding mochi (rice cakes).'],
 ['あめ','ame','Regen','Rain','„Ame“ bedeutet Regen, aber mit anderem Pitch-Accent (und Kanji 飴) auch Bonbon! Das Gehör für die Betonung macht hier den Unterschied.','"Ame" means rain — and with a different pitch accent (and kanji 飴), it means candy! Pitch accent tells them apart.'],
 ['にじ','niji','Regenbogen','Rainbow','Das Kanji 虹 enthält das Insekten-Radikal (虫), weil man in alten Legenden den Regenbogen für eine himmlische Schlange oder einen Drachen hielt.','The kanji 虹 contains the insect radical (虫) because ancient legends pictured the rainbow as a sky dragon or serpent.'],
 ['やま','yama','Berg','Mountain','Rund drei Viertel Japans bestehen aus Gebirge. Der Berg Fuji (3.776 m) ist der höchste Gipfel und ein aktiver Vulkan.','About three quarters of Japan is mountainous. Mount Fuji (3,776 m) is the tallest peak and an active volcano.'],
 ['うみ','umi','Meer','Sea','Als Inselstaat besitzt Japan eine extrem lange Küstenlinie. „Umibe“ heißt Küste und „kaisuiyoku“ ist das Baden im Meer.','As an island nation, Japan has an extraordinarily long coastline, shaping its cuisine, climate, and seasonal traditions.'],
 ['はな','hana','Blume','Flower','Gleiche Aussprache, andere Betonung: „hana“ heißt sowohl Blume (花) als auch Nase (鼻). Aus dem Kontext ist es fast immer sofort klar.','Same kana, different pitch: "hana" means both flower (花) and nose (鼻). Context almost always makes the meaning clear.'],
 ['いぬ','inu','Hund','Dog','Der berühmte Akita-Hund Hachikō wartete fast zehn Jahre täglich am Bahnhof Shibuya auf sein Herrchen – seine Statue ist heute ein Kult-Treffpunkt.','Hachikō, the loyal Akita dog, waited daily at Shibuya Station for nearly 10 years; his statue is now Tokyo’s iconic meeting spot.'],
 ['さかな','sakana','Fisch','Fish','Ursprünglich bezeichnete „sakana“ (肴) alle kleinen Häppchen zum Sake („sa“ = Alkohol, „na“ = Beilage) – später übertrug sich das Wort auf Fisch.','Originally "sakana" (肴) meant any side dish served with sake ("sa" = alcohol, "na" = side) before shifting to mean fish.'],
 ['ごはん','gohan','Reis / Mahlzeit','Rice / meal','Weil Reis so zentral ist, bedeutet „gohan“ zugleich „gekochter Reis“ und allgemein „Mahlzeit“ (z. B. asagohan = Frühstück).','Rice is so central that "gohan" means both cooked rice and "meal" in general (e.g., asagohan = breakfast).'],
 ['みず','mizu','Wasser','Water','„Mizu“ meint kaltes bzw. zimmerwarmes Wasser. Heißes Wasser heißt im Japanischen komplett anders: „oyu“ (お湯).','"Mizu" specifically means cold or room-temperature water; hot water has its own word in Japanese: "oyu" (お湯).'],
 ['しんかんせん','shinkansen','Shinkansen (Hochgeschwindigkeitszug)','Shinkansen (bullet train)','Wörtlich „neue Stammstrecke“. Der Shinkansen fährt seit 1964 mit bis zu 320 km/h und gilt als einer der sichersten Züge der Welt.','Literally "new trunk line". Running since 1964 at up to 320 km/h, the Shinkansen is renowned for punctuality and safety.'],
 ['まんが','manga','Manga (Comic)','Manga (comic)','Der Begriff „Manga“ (wörtlich „zwanglose Bilder“) wurde bereits im 19. Jahrhundert durch die Skizzenbücher des Holzschnittkünstlers Hokusai populär.','Literally "whimsical pictures", the term was popularized in the 19th century by ukiyo-e artist Hokusai’s sketchbooks.'],
 ['あにめ','anime','Anime','Anime','In Japan bezeichnet „anime“ (von engl. animation) JEDE Art von Zeichentrick oder Animationsfilm – auch westliche Produktionen wie Disney.','In Japan, "anime" (from animation) refers to ALL animated films and shows — including Western ones.'],
 ['せんせい','sensei','Lehrkraft / Meister/in','Teacher / master','Wörtlich „früher geboren“ (先生). Der Titel wird nicht nur für Lehrer, sondern respektvoll auch für Ärzte, Anwälte und Manga-Zeichner genutzt.','Literally "born before" (先生). Used respectfully not just for teachers, but also for doctors, lawyers, and manga artists.'],
 ['せんぱい','senpai','Älterer Kollege / Mitschüler','Senior (school/work)','Das Senpai-Kōhai-System prägt Schule, Uni und Büro: Wer früher angefangen hat, unterstützt und berät die Jüngeren (Kōhai).','The senpai–kōhai relationship shapes schools, clubs, and offices: seniors mentor and guide newer members (kōhai).'],
 ['ともだち','tomodachi','Freund / Freundin','Friend','Mit der Endung „tachi“ kann man eigentlich Gruppen bilden – bei „tomodachi“ gehört sie aber schon fest zum Singular-Wort für einen einzelnen Freund.','Although "-tachi" usually marks plurals, in "tomodachi" it is fused into the singular word for a single friend.'],
 ['かぞく','kazoku','Familie','Family','Im Japanischen gibt es oft zwei Wörter für Familienmitglieder: bescheidene für die eigene Familie (haha = meine Mutter) und höfliche für andere (okaasan).','Japanese uses humble words for your own family (haha = my mother) and polite ones for someone else’s (okaasan).'],
 ['おはよう','ohayou','Guten Morgen','Good morning','Wörtlich „es ist früh“. In Büros und in der Unterhaltungsbranche sagt man „ohayou gozaimasu“ oft sogar nachmittags beim ersten Treffen des Tages.','Literally "it is early". In offices and entertainment, people often say "ohayou gozaimasu" even in the afternoon when first meeting.'],
 ['こんにちは','konnichiwa','Guten Tag','Hello / good afternoon','Ursprünglich der Anfang einer Frage: „Wie geht es heute?“ („konnichi wa ikaga desu ka“). Deshalb wird es mit dem Partikel-Kanji は geschrieben.','Short for an old question meaning "How is today?" — that’s why its final syllable is spelled with the topic particle は (wa).'],
 ['すみません','sumimasen','Entschuldigung / Danke','Excuse me / sorry / thanks','Ein echtes Allzweckwort: Es heißt Entschuldigung, „darf ich kurz stören?“ (im Restaurant) und oft sogar „danke für die Mühe“.','A true Swiss-army word: it serves as "sorry", "excuse me" (to call staff), and even "thank you for the trouble".'],
 ['おつかれさまです','otsukaresama desu','Danke für deine Mühe','Good work / thank you for your effort','Eine der wichtigsten Alltagsfloskeln im Job: Wörtlich „du bist müde geworden“ – man würdigt damit einfach die Anstrengung des anderen.','One of the most used workplace phrases: literally "you have become tired", acknowledging someone’s effort.'],
 ['がんばる','ganbaru','sein Bestes geben','To do one’s best','Das wohl häufigste Anfeuerungswort in Japan („ganbatte!“). Es betont Ausdauer und Durchhaltevermögen – nicht bloß Glück.','Japan’s classic cheer ("ganbatte!"). It emphasizes persistence and steady effort rather than mere luck.'],
 ['だいじょうぶ','daijoubu','in Ordnung / okay','Okay / alright','Historisch meinte das Wort „großer, verlässlicher Mann“ – heute fragt „daijoubu?“ freundlich, ob alles okay ist oder man Hilfe braucht.','Historically meant "a great, reliable man"; today "daijoubu?" simply asks if everything is alright or if you need help.'],
 ['もったいない','mottainai','zu schade / Verschwendung','Wasteful / what a shame','Berühmt als Ausdruck für Bedauern über unnötige Verschwendung von Essen, Zeit oder Ressourcen – ein Kerngedanke der japanischen Nachhaltigkeit.','Famous for expressing regret over wasting food, time, or resources — deeply tied to Japanese sustainability culture.'],
 ['しょうがない','shou ga nai','da kann man nichts machen','It can’t be helped','Drückt gelassenes Akzeptieren von Dingen aus, die man nicht ändern kann (ähnlich wie „muss man halt so hinnehmen“).','Expresses calm acceptance of things beyond one’s control — roughly "there’s nothing we can do about it".'],
 ['かわいい','kawaii','süß / niedlich','Cute','Stammt von einem alten Wort für „verlegen/mitleiderregend“ ab und prägt heute weltweit Popkultur, Design und Maskottchen.','Derived from an old word meaning "pitiful/embarrassing", it evolved into a global pillar of Japanese pop culture and design.'],
 ['おいしい','oishii','lecker','Delicious','„Oishi“ kommt vom alten Wort „ishii“ (gut/bewundernswert) mit dem Höflichkeits-„o“ – heute das häufigste Lob beim Essen.','Comes from an old word "ishii" (good/admirable) plus polite "o" — now the go-to compliment at the table.'],
 ['いってきます','ittekimasu','Ich gehe jetzt (und komme wieder)','I’m heading out (and will be back)','Wörtlich „ich gehe und komme“. Damit verspricht man zu Hause, wohlbegründet wieder zurückzukehren – die Antwort ist „itterasshai“.','Literally "I go and come back" — a reassuring daily promise when leaving home; the reply is "itterasshai".'],
 ['ただいま','tadaima','Ich bin wieder da','I’m home','Kurzform von „tadaima kaerimashita“ („ich bin gerade eben zurückgekehrt“). Die Antwort der anderen lautet „okaerinasai“.','Short for "tadaima kaerimashita" ("I have just returned"). The household replies with "okaerinasai".'],
 ['おかえりなさい','okaerinasai','Willkommen zurück','Welcome back','Die herzliche Begrüßung, wenn jemand nach Hause kommt – nicht zu verwechseln mit „irasshaimase“ (für Gäste/Kunden in Geschäften).','The warm greeting for someone returning home — distinct from "irasshaimase" used for guests or shop customers.'],
 ['はじめまして','hajimemashite','Freut mich (Erstbegegnung)','Nice to meet you (first time)','Kommt vom Verb „hajimeru“ (beginnen) – man begrüßt wörtlich den „Beginn“ einer neuen Bekanntschaft.','From the verb "hajimeru" (to begin) — literally greeting the beginning of a new acquaintance.'],
 ['よろしく おねがいします','yoroshiku onegaishimasu','Auf gute Zusammenarbeit','Please treat me well / looking forward to working with you','Schwer direkt übersetzbar: Es bittet um Wohlwollen und gute Zusammenarbeit – egal ob beim Kennenlernen, im Team oder per E-Mail.','Hard to translate literally: it asks for goodwill and smooth cooperation, whether meeting someone or ending an email.'],
 ['ほん','hon','Buch','Book','Das Kanji 本 bedeutet zugleich „Buch“, „Ursprung“ und „Haupt-“ (wie in 日本 Nihon = Ursprung der Sonne) – und dient als Zählwort für lange Dinge.','The kanji 本 means "book", "origin", and "main" (as in 日本, origin of the sun) — and doubles as the counter for long objects.'],
 ['でんわ','denwa','Telefon','Telephone','Wörtlich „elektrisches Sprechen“ (電話). Die japanische Vorwahl ist +81, und in Zügen sollte man Telefonate auf stumm stellen (Manner Mode).','Literally "electric speech" (電話). On Japanese trains, passengers switch phones to silent ("manner mode") and avoid calls.'],
 ['とけい','tokei','Uhr','Clock / watch','Zusammengesetzt aus „toki“ (Zeit) und „kei“ (messen) – wörtlich „Zeitmesser“. Gilt für Armbanduhren genauso wie für Wanduhren.','Literally "time measurer" (時計), used for both wristwatches and wall clocks.'],
 ['おかね','okane','Geld','Money','Das „kane“ (金) meint ursprünglich Metall bzw. Gold; mit der Höflichkeitsvorsilbe „o“ wird es zum alltäglichen Wort für Geld.','"Kane" (金) originally means metal or gold; with the polite prefix "o", it becomes the everyday word for money.'],
 ['くつ','kutsu','Schuhe','Shoes','In japanischen Wohnungen, Tempeln und vielen traditionellen Restaurants zieht man die Schuhe im Eingangsbereich (Genkan) aus.','In Japanese homes, temples, and many traditional restaurants, shoes come off at the entrance step (genkan).'],
 ['かさ','kasa','Regenschirm','Umbrella','Durchsichtige Vinyl-Schirme (Binīru-gasa) gibt es in fast jedem Konbini für wenige hundert Yen – und vor Läden stehen Schirmständer.','Clear vinyl umbrellas are sold at nearly every konbini for a few hundred yen, and shops provide umbrella racks outside.'],
 ['りょかん','ryokan','japanisches Gasthaus','Traditional Japanese inn','Ryokan bieten Tatami-Matten, Futon-Betten, Yukata-Morgenmäntel und oft mehrgängige Kaiseki-Menüs sowie eigene Onsen-Bäder.','Ryokan feature tatami floors, futon bedding, yukata robes, and often multi-course kaiseki dinners plus hot-spring baths.'],
 ['べんとう','bentou','Lunchbox (Bento)','Boxed lunch (bento)','Abgeleitet vom chinesischen Wort für „praktisch/bequem“. Auf Bahnhöfen gibt es berühmte regionale Reise-Bento namens „Ekiben“.','Derived from a word meaning "convenient". Train stations sell beloved regional boxed lunches called "ekiben".'],
 ['いち','ichi','eins','one','In der Kalligrafie und auf Verträgen nutzt man statt 一 oft das komplexe Kanji 壱, damit niemand einfach einen Strich hinzufügen und die Zahl fälschen kann.','In calligraphy and contracts, 一 is often replaced by 壱 to prevent anyone from altering the number with extra strokes.'],
 ['さん','san','drei','three','Die 3 gilt in Japan oft als Glückszahl – etwa im Sprichwort „Sando-me no shoujiki“ (aller guten Dinge sind drei).','Three is often lucky in Japan, echoed in the proverb "sandome no shoujiki" (third time’s the charm).'],
 ['よん','yon','vier','four','Weil die alte Lesung „shi“ genau wie das Wort für Tod (死) klingt, vermeidet man sie oft in Krankenhäusern und Hotels und sagt lieber „yon“.','Its older reading "shi" sounds like the word for death (死), so hospitals and hotels often skip floor 4 or say "yon".'],
 ['なな','nana','sieben','seven','Im Alltag bevorzugt man „nana“ statt „shichi“, damit man es am Telefon nicht mit „ichi“ (1) oder „shi“ (4) verwechselt.','People favor "nana" over "shichi" in everyday speech to avoid confusion with "ichi" (1) or "shi" (4).'],
 ['はち','hachi','acht','eight','Die 8 gilt als Glückszahl, weil sich das Kanji 八 nach unten öffnet (Suehirogari) – Symbol für wachsenden Wohlstand.','Eight is considered lucky because 八 widens at the bottom (suehirogari), symbolizing expanding prosperity.'],
 ['きゅう','kyuu','neun','nine','Die Lesung „ku“ klingt wie „Leid / Schmerz“ (苦), weshalb auch die 9 in Krankenhäusern gelegentlich ausgelassen wird und man häufiger „kyuu“ sagt.','The reading "ku" sounds like suffering (苦), so "kyuu" is preferred and room 9 is sometimes skipped in hospitals.'],
 ['じゅう','juu','zehn','ten','Das Kanji 十 erinnert an ein Kreuz und bildet die Basis des einfachen Zahlensystems: 11 ist einfach „10 + 1“ (juuichi), 20 ist „2 × 10“ (nijuu).','The kanji 十 is the foundation of Japanese counting: 11 is literally "10+1" (juuichi) and 20 is "2×10" (nijuu).'],
 ['はし','hashi','Essstäbchen / Brücke','chopsticks / bridge','Ein Klassiker für Pitch-Accent: Je nach Betonung bedeutet „hashi“ Essstäbchen (箸), Brücke (橋) oder Rand/Ecke (端).','A classic pitch-accent trio: depending on pitch, "hashi" means chopsticks (箸), bridge (橋), or edge (端).'],
 ['かみ','kami','Papier / Haar / Gott','paper / hair / god','Je nach Kanji und Betonung heißt „kami“ Gott/Geist (神), Papier (紙) oder Haar (髪) – im gesprochenen Japanisch hilft der Kontext.','Depending on kanji and pitch, "kami" means god/spirit (神), paper (紙), or hair (髪).'],
 ['さけ','sake','Sake / Lachs','sake / salmon','„Sake“ meint in Japan Alkohol allgemein (für Reiswein sagt man oft „Nihonshu“) – und bedeutet in anderer Schreibung (鮭) auch Lachs!','In Japan "sake" means alcohol in general (rice wine is "nihonshu") — and with kanji 鮭, it means salmon!'],
 ['かえる','kaeru','Frosch / zurückkehren','frog / to return','Weil „kaeru“ sowohl Frosch als auch „zurückkehren“ heißt, verschenkt man kleine Frosch-Talismane für eine sichere Heimkehr.','Since "kaeru" means both frog and "to return", frog charms are popular tokens for safe journeys home.'],
 ['のり','nori','Algenblätter / Klebstoff','seaweed / glue','Gleiche Aussprache: „nori“ heißt sowohl geröstete Sushi-Alge (海苔) als auch Papierkleber (糊).','Same reading: "nori" means both toasted seaweed (海苔) and glue/paste (糊).'],
 ['しろ','shiro','Weiß / Burg','white / castle','Viele japanische Burgen (shiro, 城) wie Himeji-jō sind strahlend weiß (shiro, 白) verputzt – daher ihr Spitzname „Weißreiherburg“.','Many Japanese castles (shiro, 城), like Himeji, are plastered bright white (shiro, 白) — earning the nickname White Heron Castle.'],
 ['びょういん','byouin','Krankenhaus','hospital','Achtung beim langen Vokal: „byouin“ (mit langem o) ist das Krankenhaus, „biyouin“ (mit „bi“ = schön) der Friseursalon!','Watch the vowel length: "byouin" is hospital, while "biyouin" (with bi = beauty) is a hair salon!'],
 ['あか','aka','Rot','red','In Japan steht Rot (aka) für Energie, Schutz und Glück – deshalb sind Torii-Tore an Shintō-Schreinen traditionell zinnoberrot.','Red symbolizes energy and protection in Japan, which is why Shinto torii gates are painted bright vermilion.'],
 ['あお','ao','Blau / Grün','blue / green','Historisch umfasste „ao“ auch Grün! Deshalb sagt man in Japan bis heute „blaue Ampel“ (aoshingou) und „blauer Apfel“ für grüne Äpfel.','Historically "ao" covered green too — so Japanese still calls a green traffic light "aoshingou" (blue signal).'],
 ['くろ','kuro','Schwarz','black','Vor Hochzeiten und Beerdigungen trägt man traditionell Schwarz – in Redewendungen steht „kuroi“ manchmal auch für etwas Verdächtiges.','Black is worn for formal funerals and weddings, and in idioms "kuroi" can hint at something shady.'],
 ['みどり','midori','Grün','green','Erst ab der Neuzeit trennte man „midori“ klar von „ao“ (Blau); das Wort bedeutete ursprünglich „frischer Trieb / Knospe“.','Originally meaning "young sprout", "midori" only became clearly distinct from "ao" (blue) in modern Japanese.'],
 ['きいろ','kiiro','Gelb','yellow','Wörtlich „die Farbe von ki“ (Gelb). Im Straßenverkehr und bei Schulkindern steht Gelb (z. B. gelbe Hüte) für gute Sichtbarkeit.','Literally "yellow color". Yellow caps and bags are widely used by Japanese schoolchildren for road safety.'],
 ['ちゃいろ','chairo','Braun','brown','Wörtlich „Teefarbe“ (茶色) – abgeleitet von der Farbe gerösteter bzw. aufgegossener Teeblätter.','Literally "tea color" (茶色), named after the hue of brewed tea.'],
 ['ぴんく','pinku','Rosa / Pink','pink','Ein Lehnwort aus dem Englischen, neben dem traditionellen „momoiro“ (Pfirsichfarbe) im Alltag sehr beliebt.','A loanword from English used alongside the traditional Japanese word "momoiro" (peach color).'],
 ['はる','haru','Frühling','spring','Im Frühling beginnt in Japan nicht nur das neue Schuljahr, sondern auch das neue Geschäftsjahr (1. April).','In Japan, spring marks not just sakura season, but the start of the new school and fiscal year on April 1.'],
 ['なつ','natsu','Sommer','summer','Der japanische Sommer ist berühmt für Zikadengesang (semi), Feuerwerke (hanabi), Windspiele (fuurin) und abgekühltes Somen.','Japanese summers are iconic for cicadas, fireworks (hanabi), wind chimes (fuurin), and chilled somen noodles.'],
 ['あき','aki','Herbst','autumn','Der Herbst gilt als Saison für Kunst, Lesen, Sport und gutes Essen („shokuyoku no aki“ = Herbst des Appetits).','Autumn is celebrated as the season of reading, art, sports, and hearty food ("autumn of appetite").'],
 ['ふゆ','fuyu','Winter','winter','Im Winter sind beheizte Tische mit Decke (Kotatsu) und heiße Eintöpfe (Nabe) ein Symbol für Gemütlichkeit zu Hause.','In winter, heated tables under blankets (kotatsu) and bubbling hot pots (nabe) define cozy home life.'],
 ['そら','sora','Himmel','sky','Das Kanji 空 bedeutet sowohl „Himmel“ als auch „leer“ (wie in „karate“ = leere Hand oder „karaoke“ = leeres Orchester).','The kanji 空 means both "sky" and "empty" (as in karate = empty hand, karaoke = empty orchestra).'],
 ['ほし','hoshi','Stern','star','Beim Sternenfest Tanabata (7. Juli) schreibt man Wünsche auf bunte Papierstreifen und hängt sie an Bambuszweige.','During the Tanabata star festival (July 7), people write wishes on colorful paper strips and hang them on bamboo.'],
 ['かぜ','kaze','Wind / Erkältung','wind / cold (illness)','„Kaze“ heißt Wind (風) und in derselben Aussprache Erkältung (風邪) – früher glaubte man, böser Wind verursache Krankheiten.','Same pronunciation: "kaze" means both wind (風) and a cold (風邪), reflecting an old belief that illness came on the wind.'],
 ['かみなり','kaminari','Donner / Blitz','thunder / lightning','Wörtlich „Brüllen der Götter“ (雷 / 神鳴り). Im Kinder-Aberglauben versteckt man bei Donner seinen Bauchnabel vor dem Donnergott Raijin.','Literally "roar of the gods". Folklore jokingly warns children to hide their belly buttons from the thunder god Raijin.'],
 ['じしん','jishin','Erdbeben','earthquake','Achtung: „jishin“ heißt Erdbeben (地震), Selbstvertrauen (自信) und „selbst“ (自身) – je nach Kanji völlig verschieden.','Careful: "jishin" can mean earthquake (地震), confidence (自信), or oneself (自身) depending on kanji.'],
 ['しま','shima','Insel','island','Japan besteht aus rund 14.000 Inseln; die vier größten Hauptinseln sind Honshū, Hokkaidō, Kyūshū und Shikoku.','Japan comprises over 14,000 islands; the four main ones are Honshu, Hokkaido, Kyushu, and Shikoku.'],
 ['かわ','kawa','Fluss','river','Viele Ortsnamen in Japan enthalten „kawa“ bzw. „gawa“, z. B. Kanagawa oder Edogawa.','Many Japanese place names contain "kawa" or "gawa" (river), such as Kanagawa and Edogawa.'],
 ['たけ','take','Bambus','bamboo','Bambus steht in Japan für Biegsamkeit, Stärke und Wachstum und taucht in unzähligen Märchen auf (z. B. Kaguya-hime).','Bamboo symbolizes flexibility and resilience in Japan and features in classic tales like Princess Kaguya.'],
 ['まつ','matsu','Kiefer / warten','pine / to wait','Die Kiefer (matsu) bleibt im Winter grün und steht deshalb als Glückssymbol für Langlebigkeit – gleichlautend mit dem Verb „warten“.','Evergreen pines symbolize longevity in Japan — and share the exact pronunciation "matsu" with the verb "to wait".'],
 ['うめ','ume','Pflaumenblüte','plum blossom','Noch vor den Kirschblüten blüht im Februar die Ume (japanische Aprikose/Pflaume) und kündigt den kommenden Frühling an.','Ume blossoms open in February before sakura, heralding the coming spring.'],
 ['きく','kiku','Chrysantheme / hören','chrysanthemum / to listen','Die 16-blättrige Chrysantheme ist das kaiserliche Wappen Japans – und „kiku“ heißt zugleich hören oder fragen.','The 16-petal chrysanthemum is Japan’s Imperial Seal; "kiku" also means "to listen" or "to ask".'],
 ['あじさい','ajisai','Hortensie','hydrangea','Hortensien blühen in der japanischen Regenzeit (Tsuyu, Juni/Juli) und gelten als Symbol für Anmut und Dankbarkeit.','Hydrangeas bloom during Japan’s rainy season (tsuyu, June–July) and brighten temples across the country.'],
 ['ひまわり','himawari','Sonnenblume','sunflower','Wörtlich „sich zur Sonne drehend“ (向日葵). Im Sommer gibt es in Japan ganze Felder davon als Ausflugsziel.','Literally "sun-turning" (向日葵). Vast sunflower fields are a beloved summer day-trip attraction.'],
 ['たんぽぽ','tanpopo','Löwenzahn','dandelion','Ein lautmalerischer Name, der an das Geräusch kleiner Trommeln (tsuzumi) oder das weiche Flugschirmen erinnert.','A playful, rhythmic Japanese name historically linked to the sound of small hand drums.'],
 ['はなび','hanabi','Feuerwerk','fireworks','Wörtlich „Blumen aus Feuer“ (花火). Große Sommer-Feuerwerke dauern in Japan oft eine Stunde mit Zehntausenden Raketen.','Literally "fire flowers" (花火). Major summer fireworks festivals in Japan often last an hour or more.'],
 ['おにぎり','onigiri','Reisbällchen','rice ball','Vom Verb „nigiru“ (formen/drücken). In Konbini sorgt eine clevere Folie dafür, dass das Nori-Blatt bis zum Essen knusprig bleibt.','From "nigiru" (to shape by hand). Konbini wrappers keep the seaweed crisp until the very second you unwrap it.'],
 ['てんぷら','tempura','Tempura','tempura','Im 16. Jahrhundert von portugiesischen Missionaren inspiriert (lat. „quatuor tempora“ = Fastenzeiten) und in Japan perfektioniert.','Inspired by 16th-century Portuguese frying methods (Latin "quatuor tempora"), then refined in Japan.'],
 ['やきとり','yakitori','Hähnchenspieße','grilled chicken skewers','Wörtlich „gegrillter Vogel“ (焼き鳥) – meist über Bincho-Holzkohle gegrillt und mit Salz (shio) oder süßer Soße (tare) serviert.','Literally "grilled bird" (焼き鳥), cooked over charcoal and seasoned with salt (shio) or sweet soy glaze (tare).'],
 ['たこやき','takoyaki','Oktopusbällchen','octopus balls','Spezialität aus Osaka: knusprige Teigbällchen mit Oktopusstücken, Bonitoflocken (die durch die Hitze „tanzen“) und Soße.','An Osaka street-food classic: savory batter balls filled with octopus and topped with waving bonito flakes.'],
 ['おこのみやき','okonomiyaki','Japanischer Pfannkuchen','savory pancake','Wörtlich „gebraten, wie es dir gefällt“ (okonomi = Vorliebe, yaki = braten) – besonders beliebt in Osaka und Hiroshima.','Literally "grilled as you like it" (okonomi = preference, yaki = grill), famous in Osaka and Hiroshima styles.'],
 ['かれー','karee','Curry','curry','Japanisches Curry (Karē Raisu) kam über Großbritannien nach Japan und ist heute eines der beliebtesten Hausmannskost-Gerichte.','Introduced via Britain in the Meiji era, Japanese curry rice is now one of Japan’s top comfort foods.'],
 ['まっちゃ','matcha','Matcha (Grüntee-Pulver)','matcha','Wörtlich „gemahlener Tee“ (抹茶). Die Teepflanzen werden vor der Ernte beschattet, was die leuchtend grüne Farbe und Umami-Süße bringt.','Literally "powdered tea" (抹茶). Shading the tea leaves before harvest creates its vivid color and umami sweetness.'],
 ['びーる','biiru','Bier','beer','Abgeleitet vom niederländischen „bier“ (nicht Englisch!). In Japan bestellt man im Izakaya oft direkt mit „toriaezu biiru!“ (erst mal ein Bier!).','Borrowed from Dutch "bier" during the Edo period. Izakaya visits often begin with "toriaezu biiru!" (beer first!).'],
 ['わさび','wasabi','Wasabi','wasabi','Echter Wasabi wächst in kühlen, klaren Gebirgsbächen. Außerhalb Japans ist grüne Paste oft Meerrettich mit Lebensmittelfarbe.','True wasabi grows in cold, pure mountain streams; outside Japan, green paste is often dyed horseradish.'],
 ['うどん','udon','Udon-Nudeln','udon noodles','Dicke Weizennudeln – besonders berühmt in der Präfektur Kagawa, die deshalb auch „Udon-Präfektur“ genannt wird.','Thick wheat noodles, so iconic in Kagawa Prefecture that it nicknames itself the "Udon Prefecture".'],
 ['そば','soba','Soba-Nudeln','soba noodles','Buchweizennudeln. An Silvester isst man „Toshikoshi Soba“: Die langen Nudeln symbolisieren ein langes, gesundes Leben.','Buckwheat noodles eaten on New Year’s Eve ("toshikoshi soba") to wish for a long, resilient life.'],
 ['みそしる','misoshiru','Misosuppe','miso soup','Grundpfeiler der japanischen Küche – meist trinkt man sie direkt aus der Schale, ohne Löffel.','A daily staple typically sipped directly from the bowl rather than eaten with a spoon.'],
 ['とうふ','toufu','Tofu','tofu','Wörtlich „Bohnen-Quark“ (豆腐). In Japan gibt es ihn seidig weich (kinugoshi) für Suppen oder fester (momen) zum Braten.','Literally "bean curd" (豆腐). Common types include silky kinugoshi and firmer momen tofu.'],
 ['しょうゆ','shouyu','Sojasoße','soy sauce','Sojasoße liefert die fünfte Geschmacksrichtung „Umami“ (herzhaft) und wird aus Sojabohnen, Weizen, Salz und Koji fermentiert.','Soy sauce is rich in umami, fermented from soybeans, wheat, salt, and koji culture.'],
 ['しお','shio','Salz','salt','Salz gilt im Shintō als reinigend – Sumoringer werfen vor dem Kampf Salz in den Ring (Mori-shio steht oft auch vor Restaurants).','In Shinto, salt purifies — sumo wrestlers toss it into the ring before bouts, and shops place small salt piles outside.'],
 ['さとう','satou','Zucker','sugar','Das Kanji 糖 taucht auch in Wörtern wie Blutzucker (kettou) oder Diabetes (tounyoubyou) auf.','The kanji 糖 appears in health terms too, such as blood sugar (kettou).'],
 ['たまご','tamago','Ei','egg','In Japan werden Eier extrem streng kontrolliert, sodass viele Menschen sie sogar roh auf heißem Reis essen (Tamago Kake Gohan).','Strict safety standards make eggs widely eaten raw over hot rice (tamago kake gohan) in Japan.'],
 ['りんご','ringo','Apfel','apple','Die Präfektur Aomori im Norden ist für riesige, besonders süße Äpfel berühmt – dort findet man sogar Apfel-Briefkästen.','Aomori Prefecture in northern Japan is famous for giant, sweet apples.'],
 ['みかん','mikan','Mandarine','mandarin orange','Die kernlose Satsuma-Mandarine gehört untrennbar zum japanischen Winter – am besten warm im Kotatsu geschält.','Seedless mikan are Japan’s quintessential winter snack, often eaten under a warm kotatsu table.'],
 ['いちご','ichigo','Erdbeere','strawberry','Spannendes Wortspiel: „ichi-go“ (1-5) klingt genau wie Erdbeere – weshalb viele Erdbeer-Events am 15. Januar (1/15) stattfinden.','A fun pun: "ichi-go" sounds like 1-5, so strawberry festivals often land on January 15 (1/15).'],
 ['すいか','suika','Wassermelone','watermelon','Wörtlich „Wasser-Melone“ (西瓜). Am Sommerstrand spielen Kinder „Suikawari“ – Melonen-Zerschlagen mit verbundenen Augen.','Literally "western melon" (西瓜). At summer beaches, people play suikawari — blindfolded watermelon splitting.'],
 ['もも','momo','Pfirsich','peach','Der Pfirsich ist das Herz des berühmten Märchens „Momotarō“ (Pfirsichjunge), der aus einem riesigen Pfirsich schlüpft.','Central to the classic folktale Momotaro, the hero born from a giant floating peach.'],
 ['ぶどう','budou','Traube','grape','Japan züchtet extrem edle Traubensorten wie Shine Muscat oder Ruby Roman, die oft als luxuriöses Geschenk überreicht werden.','Japan is famous for prized luxury grapes like Shine Muscat, frequently given as high-end gifts.'],
 ['にんにく','ninniku','Knoblauch','garlic','Das Wort stammt vom buddhistischen Begriff für „Geduld / Ertragen“ (忍辱) – weil Mönche den strengen Geruch ertragen mussten.','Originally linked to a Buddhist term for "endurance" (忍辱), referring to enduring its pungent aroma.'],
 ['しょうが','shouga','Ingwer','ginger','Eingelegter Ingwer (Gari) beim Sushi reinigt den Gaumen zwischen verschiedenen Fischsorten und wirkt leicht antibakteriell.','Pickled ginger (gari) served with sushi cleanses the palate between bites.'],
 ['きつね','kitsune','Fuchs','fox','Im Shintō sind Füchse die Boten der Reisgottheit Inari – und in Sagen können sie sich in Menschen verwandeln.','In Shinto, foxes are messengers of Inari (deity of rice) and famous shapeshifters in folklore.'],
 ['たぬき','tanuki','Marderhund','raccoon dog','Tanuki-Statuen mit großem Bauch und Strohhut stehen vor vielen Kneipen als Glücksbringer für guten Umsatz.','Tanuki statues stand outside countless shops and pubs as cheerful charms for prosperity.'],
 ['つる','tsuru','Kranich','crane','Der Kranich symbolisiert 1.000 Jahre Leben. Wer 1.000 Origami-Kraniche (Senbazuru) faltet, hat nach Legende einen Wunsch frei.','Cranes symbolize a 1,000-year life; folding 1,000 origami cranes (senbazuru) is said to grant a wish.'],
 ['かめ','kame','Schildkröte','turtle','Im Sprichwort „Tsuru wa sennen, kame wa mannen“ (Kranich 1.000 Jahre, Schildkröte 10.000) steht die Schildkröte für extremes Glück.','Paired with cranes in the saying "a crane lives 1,000 years, a turtle 10,000", symbolizing longevity.'],
 ['こい','koi','Koi-Karpfen / Liebe','koi carp / love','Wortspiel: „koi“ heißt sowohl Karpfen (鯉) als auch romantische Liebe (恋) – weshalb Koi-Motive auch in Gedichten doppeldeutig sind.','A famous pun: "koi" means both carp (鯉) and romantic love (恋) in Japanese poetry.'],
 ['うさぎ','usagi','Kaninchen','rabbit','Kaninchen werden in Japan traditionell mit der Endung „wa“ gezählt – genau wie Vögel! Warum, darüber gibt es verschiedene historische Theorien.','Rabbits are traditionally counted with "-wa" (the counter for birds), inspiring several historical theories.'],
 ['さる','saru','Affe','monkey','Die berühmten „drei weisen Affen“ (nichts sehen, hören, sagen) in Nikkō heißen auf Japanisch „mizaru, kikazaru, iwazaru“.','The famous "three wise monkeys" at Nikko play on "saru" (monkey) and the old negative ending "-zaru".'],
 ['くま','kuma','Bär','bear','Auf Hokkaidō lebt der Braunbär (Higuma) – auf Warnschildern und Souvenirs eines der bekanntesten Tiere Nordjapans.','Brown bears (higuma) roam Hokkaido, inspiring iconic souvenirs and trail warning signs.'],
 ['とり','tori','Vogel','bird','Das Wort „tori“ steckt auch in „yakitori“ (gegrilltes Hähnchen) und beim Zählwort für Vögel (-wa).','"Tori" appears in everyday food words like "yakitori" (grilled chicken) and bird-themed place names.'],
 ['たこ','tako','Oktopus / Drachen','octopus / kite','Je nach Betonung und Kanji heißt „tako“ Oktopus (蛸) oder Papierdrachen (凧).','Depending on kanji and pitch, "tako" means either octopus (蛸) or a paper kite (凧).'],
 ['いか','ika','Tintenfisch','squid','In Küstenregionen wie Hakodate ist fangfrischer, fast durchsichtiger Tintenfisch eine Spezialität.','In port cities like Hakodate, ultra-fresh translucent squid is a prized regional dish.'],
 ['えび','ebi','Garnele','shrimp','Die gebogene Form der Garnele erinnert an einen gebeugten Rücken im hohen Alter – deshalb steht Ebi an Neujahr für Langlebigkeit.','Its curved shape resembles an elder’s bent back, making shrimp a New Year symbol for long life.'],
 ['かに','kani','Krabbe','crab','Riesige Schneekrabben aus Hokkaidō und dem Japanischen Meer sind im Winter ein beliebtes Festessen.','Winter snow crabs from Hokkaido and the Sea of Japan are a celebrated seasonal delicacy.'],
 ['くじら','kujira','Wal','whale','Das Kanji 鯨 setzt sich aus „Fisch“ (魚) und „Hauptstadt/groß“ (京) zusammen – ein Hinweis auf die gewaltige Größe.','The kanji 鯨 combines "fish" (魚) and "capital/great" (京), hinting at the whale’s immense size.'],
 ['ちょう','chou','Schmetterling','butterfly','Schmetterlinge stehen in Japan für Verwandlung, Eleganz und ein glückliches Eheleben.','Butterflies symbolize graceful transformation and joy in traditional Japanese art.'],
 ['じんじゃ','jinja','Shintō-Schrein','Shinto shrine','Erkennbar am Torii-Tor am Eingang. Anders als buddhistische Tempel (tera) betet man im Schrein mit Klatschen und Verbeugen.','Marked by a torii gate; visitors bow, clap twice, and bow again — unlike Buddhist temples.'],
 ['とりい','torii','Torii-Tor','torii gate','Bildet die symbolische Grenze zwischen der Alltagswelt und dem heiligen Bereich eines Shintō-Schreins.','Marks the sacred threshold between the everyday world and a Shinto shrine’s grounds.'],
 ['おまもり','omamori','Glücksbringer','lucky charm','Amulett aus Schreinen oder Tempeln für Gesundheit, Schule, Liebe oder Verkehrssicherheit – man öffnet den Stoffbeutel nicht!','Fabric amulets sold at shrines for health, study, or travel — traditionally kept unopened.'],
 ['おみくじ','omikuji','Orakelzettel','fortune slip','Papier-Orakel an Schreinen von „Daikichi“ (großes Glück) bis „Kyou“ (Pech). Unglückszettel knotet man einfach an ein Gestell, um sie zurückzulassen.','Paper fortunes ranging from great luck (daikichi) to bad luck — unlucky ones are tied on racks to leave behind.'],
 ['きもの','kimono','Kimono','kimono','Wörtlich „Ding zum Anziehen“ (着る + 物). Früher bezeichnete es Kleidung allgemein – heute vor allem das traditionelle Gewand.','Literally "thing to wear" (着る + 物). Once meaning clothing in general, now referring to the traditional robe.'],
 ['ゆかた','yukata','Sommer-Kimono','casual summer kimono','Ein leichter Baumwoll-Kimono für Sommerfeste (Matsuri), Feuerwerke und nach dem Bad im Onsen oder Ryokan.','A light cotton kimono worn at summer festivals, fireworks, and after hot-spring baths.'],
 ['たたみ','tatami','Tatami-Matte','tatami mat','Die Größe japanischer Zimmer wird traditionell in Tatami-Matten (Jou) angegeben – z. B. ein „6-Matten-Zimmer“ (rokujou).','Japanese room sizes are still measured in tatami mats (jou), such as a 6-mat room (rokujou).'],
 ['ふとん','futon','Futon (Bett)','futon','Wird tagsüber zusammengefaltet und im Schrank verstaut, sodass derselbe Raum Wohn- und Schlafzimmer sein kann.','Folded away into a closet each morning so one room can serve for both sleeping and living.'],
 ['まくら','makura','Kissen','pillow','Traditionelle japanische Kissen sind oft mit Buchweizenschalen (Sobagara) gefüllt – angenehm fest und kühl im Sommer.','Traditional pillows filled with buckwheat hulls (sobagara) stay firm and cool in humid summers.'],
 ['けんどう','kendou','Kendo','kendo','Wörtlich „Weg des Schwertes“ (剣道). Statt echter Klingen nutzt man Bambusschwerter (Shinai) und Schutzrüstung.','Literally "way of the sword" (剣道), practiced with bamboo swords (shinai) and protective armor.'],
 ['じゅうどう','juudou','Judo','judo','Wörtlich „der sanfte Weg“ (柔道): Man nutzt die Kraft und Bewegung des Gegners, statt ihr bloß mit Gewalt zu begegnen.','Literally "gentle way" (柔道), using an opponent’s momentum rather than brute force.'],
 ['からて','karate','Karate','karate','Wörtlich „leere Hand“ (空手) – Kampfkunst, die auf Okinawa entstand und ohne Waffen ausgeübt wird.','Literally "empty hand" (空手), an unarmed martial art originating on Okinawa.'],
 ['すもう','sumou','Sumo','sumo','Japans Nationalsport mit über 1.500 Jahren Tradition, voller Shintō-Rituale wie dem Salzwerfen vor jedem Kampf.','Japan’s national sport with deep Shinto roots, including ceremonial salt throwing before bouts.'],
 ['さどう','sadou','Teezeremonie','tea ceremony','Wörtlich „Weg des Tees“ (茶道), geprägt vom Leitspruch „Ichigo ichie“ – jede Begegnung ist einmalig.','Literally "way of tea" (茶道), guided by "ichigo ichie" — every encounter is once in a lifetime.'],
 ['しょどう','shodou','Kalligrafie','calligraphy','Wörtlich „Weg des Schreibens“ (書道). Mit Pinsel (Fude), Tusche (Sumi) und speziellem Papier zählt die Harmonie jeder Linie.','Literally "way of writing" (書道), valuing rhythm, balance, and brushwork in ink.'],
 ['はいく','haiku','Haiku (Kurzgedicht)','haiku','Die kürzeste Gedichtform der Welt (5–7–5 Silben) und enthält traditionell ein Jahreszeitenwort (Kigo).','A 5-7-5 syllable poem that traditionally includes a seasonal word (kigo).'],
 ['おたく','otaku','Otaku (Nerd/Fan)','otaku (enthusiast)','Leitet sich von einem höflichen Wort für „dein Haus / du“ ab und bezeichnet heute leidenschaftliche Fans von Anime, Manga oder Games.','Comes from a polite word for "your house"; today it describes passionate fans of anime, manga, or games.'],
 ['こすぷれ','kosupure','Cosplay','cosplay','Ein typisch japanisches Kofferwort (Wasei-eigo) aus „costume“ + „play“, das weltweit übernommen wurde.','A Japanese-coined blend (wasei-eigo) of "costume" + "play" adopted worldwide.'],
 ['がちゃ','gacha','Gacha (Zufalls-Ziehung)','gacha','Benannt nach dem klackenden Geräusch der Dreh-Automaten (Gachapon) für kleine Kapselspielzeuge in Japan.','Named after the crank sound of Japanese capsule-toy vending machines (gachapon).'],
 ['いせかい','isekai','Isekai (Andere Welt)','isekai (another world)','Wörtlich „andere Welt“ (異世界) – heute ein riesiges Anime- und Light-Novel-Genre rund um Helden in Fantasy-Welten.','Literally "different world" (異世界), a huge anime and novel genre about being transported to fantasy realms.'],
 ['しょうねん','shounen','Junge / Shōnen-Genre','boy / shonen','Wörtlich „junge Jahre“. Als Manga-Kategorie meint es Serien mit Fokus auf Freundschaft, Training und Abenteuer.','Literally "youth/boy". In manga, shonen stories often center on friendship, growth, and adventure.'],
 ['しょうじょ','shoujo','Mädchen / Shōjo-Genre','girl / shojo','Als Manga-Kategorie legt Shōjo traditionell besonderen Wert auf Emotionen, Beziehungen und ausdrucksstarkes Layout.','As a manga demographic, shojo emphasizes emotional depth, relationships, and expressive visuals.'],
 ['せいゆう','seiyuu','Synchronsprecher/in','voice actor','Synchronsprecher (Seiyū) genießen in Japan oft echten Popstar-Status mit eigenen Alben, Radio-Shows und Live-Events.','Voice actors (seiyuu) often have pop-star status in Japan, hosting concerts and radio shows.'],
 ['おーぷにんぐ','oopuningu','Opening (Vorspann)','opening theme','In Japan sind Anime-Openings oft echte Chart-Hits bekannter Bands und geben die Stimmung der Staffel vor.','Anime openings frequently become top chart hits in Japan and set the tone for each season.'],
 ['えんでぃんぐ','endingu','Ending (Abspann)','ending theme','Der Abspann ist oft ruhiger als das Opening und enthält manchmal zusätzliche Hinweise oder kurze Bonus-Szenen danach.','Anime endings are often calmer and sometimes hide short post-credit teaser scenes.'],
 ['げーむ','geemu','Spiel / Videospiel','game / video game','In Japan nutzt man „geemu“ fast ausschließlich für Videospiele – Brettspiele heißen meist „boodogeemu“.','In Japan "geemu" almost always refers to video games; board games are called "boodogeemu".'],
 ['ぱそこん','pasokon','PC / Laptop','personal computer','Abkürzung von „paasonaru konpyuutaa“ (personal computer) – ein typisches Beispiel für verkürzte Katakana-Wörter.','Short for "paasonaru konpyuutaa" (personal computer), a classic Japanese clipping.'],
 ['すまほ','sumaho','Smartphone','smartphone','Kurzform von „sumaato fon“ – im Alltag viel häufiger als das ausgeschriebene Wort.','Short for "sumaato fon", far more common than the full phrase in daily Japanese.'],
 ['あぷり','apuri','App','app','Kurzform von „apurikeeshon“ (application) – japanische Lehnwörter werden gern auf 3–4 Silben verkürzt.','Short for "apurikeeshon" (application); Japanese loves trimming loanwords to 3–4 morae.'],
 ['てれび','terebi','Fernseher','television','Kurzform von „terebijon“ – in japanischen Sendungen sind fast immer farbige Untertitel (Telop) eingeblendet.','Short for "terebijon". Japanese TV shows famously overlay lively, colorful captions called telop.'],
 ['かめら','kamera','Kamera','camera','Japanische Marken wie Canon, Nikon, Sony und Fujifilm prägen die weltweite Fotografie seit Jahrzehnten.','Japanese brands like Canon, Nikon, Sony, and Fujifilm have shaped global photography for decades.'],
 ['やばい','yabai','krass / gefährlich / genial','crazy / risky / awesome','Früher rein negativ („gefährlich“), heute im Jugendslang auch höchstes Lob („voll gut / lecker!“).','Once purely negative ("dangerous"), modern slang uses "yabai" for both trouble and amazement!'],
 ['すごい','sugoi','toll / beeindruckend','amazing / great','Im lockeren Alltag oft zu „sugee!“ verkürzt – eine der praktischsten Reaktionen im Japanischen.','Often shortened to "sugee!" in casual speech — one of the handiest reactions in Japanese.'],
 ['うまい','umai','lecker / geschickt','tasty / skillful','Bedeutet sowohl „sehr lecker“ (lockerer als „oishii“) als auch „gut in etwas sein“.','Means both "delicious" (more casual than "oishii") and "skillful at something".'],
 ['ちかてつ','chikatetsu','U-Bahn','subway','Wörtlich „unterirdisches Eisen“ (地下鉄). Die Tokioter U-Bahn befördert täglich mehrere Millionen Fahrgäste extrem pünktlich.','Literally "underground iron" (地下鉄). Tokyo’s subway moves millions daily with remarkable punctuality.'],
 ['じてんしゃ','jitensha','Fahrrad','bicycle','Wörtlich „sich selbst drehendes Rad“ (自転車). Sogenannte „Mamachari“ (Alltagsräder mit Korb) prägen das Stadtbild.','Literally "self-turning vehicle" (自転車). Practical basket bikes ("mamachari") are everywhere in Japan.'],
 ['めいし','meishi','Visitenkarte','business card','In Japan überreicht man die Meishi mit beiden Händen und liest sie aufmerksam – sie gilt als Verlängerung der Person.','Exchanged with both hands and read respectfully, a business card is treated as an extension of the person.'],
 ['ざんぎょう','zangyou','Überstunden','overtime work','Wörtlich „übrig gebliebene Arbeit“ (残業). Ein bekanntes Thema in der japanischen Arbeitskultur, das heute verstärkt reformiert wird.','Literally "remaining work" (残業), a widely discussed focus of modern Japanese work-life reforms.'],
 ['けっこん','kekkon','Heirat / Hochzeit','marriage / wedding','Viele Paare in Japan feiern sowohl eine Shintō-Zeremonie im Kimono als auch einen westlichen Empfang im Kleid.','Many Japanese couples blend a traditional Shinto ceremony in kimono with a Western-style reception.'],
 ['こころ','kokoro','Herz / Geist / Gefühl','heart / mind / spirit','Meint nicht das Organ, sondern die Einheit aus Gefühl, Denken und innerer Haltung – ähnlich wie „Seele / Gemüt“.','Refers not to the physical organ, but the unity of heart, mind, feeling, and spirit.'],
["げんかん", "genkan", "Eingangsbereich", "entranceway", "Der Name 玄関 stammt ursprünglich aus dem Zen-Buddhismus und bedeutete „tiefgründiges Tor“ zur Erleuchtung. Im japanischen Zuhause ist der Genkan die Schwelle, an der man Straßenschuhe auszieht und ordentlich mit den Spitzen zur Tür ausrichtet.", "The word 玄関 originally came from Zen Buddhism, meaning a “profound gateway” to enlightenment. In Japanese homes, it is the sunken entry where outdoor shoes are removed and neatly turned toward the door."],
["おふろ", "ofuro", "Bad / Badewanne", "bath / bathtub", "Im japanischen Badezimmer wäscht und seift man sich zuerst außerhalb der Wanne ab. Das heiße Wasser im Ofuro dient ausschließlich zum Entspannen und wird oft über eine eingebaute Heizfunktion (Oidaki) für das nächste Familienmitglied warm gehalten.", "In Japanese bathing culture, you soap up and rinse completely outside the tub first. The hot ofuro water is purely for soaking and is often reheated (oidaki) so the whole family can share it."],
["だいどころ", "daidokoro", "Küche", "kitchen", "Wörtlich „Ort der Ablage/Tafel“ (台所). Früher bezeichnete das Wort den Nebenraum in Adelshäusern, in dem Serviertabletts und Speisen für das Hauptzimmer vorbereitet wurden.", "Literally “place of the serving stand” (台所). Historically, it referred to the side room in noble residences where food trays were arranged before being brought out."],
["れいぞうこ", "reizouko", "Kühlschrank", "refrigerator", "Die Kanji 冷蔵庫 bedeuten wörtlich „Kühl-Speicher-Depot“ (冷 = kalt, 蔵 = lagern, 庫 = Lagerhalle). Ein einzelnes anderes Kanji macht daraus das Gefrierfach: れいとうこ (冷凍庫, „Frost-Depot“).", "Its kanji 冷蔵庫 literally mean “cold storage depot” (冷 cold, 蔵 store, 庫 warehouse). Swapping one character turns it into れいとうこ (冷凍庫), meaning freezer."],
["かがみ", "kagami", "Spiegel", "mirror", "Der heilige Spiegel Yata no Kagami gehört zu den drei kaiserlichen Insignien Japans. In vielen Shintō-Schreinen steht im Inneren ein Spiegel, der den Betrachter symbolisch sich selbst und sein Herz prüfen lässt.", "The sacred mirror Yata no Kagami is one of Japan’s Three Imperial Regalia. Many Shinto shrines house a mirror at their core, symbolically reflecting the visitor’s own heart and mind."],
["まど", "mado", "Fenster", "window", "Das Wort 窓 steckt auch im bekannten Büro-Begriff „Madogiwa-zoku“ („Fensterplatz-Stamm“) für ältere Mitarbeiter, die an den Rand geschoben wurden – eine ironische Anspielung auf den hellen Platz ohne zentrale Aufgaben.", "The word 窓 appears in the famous office term “madogiwa-zoku” (“window-side tribe”), an ironic nickname for sidelined staff given a bright desk by the window with few key duties."],
["そうじ", "souji", "Putzen / Saubermachen", "cleaning", "An japanischen Schulen gibt es meist keine Hausmeister für die Klassenräume: Die Schülerinnen und Schüler übernehmen das tägliche O-souji gemeinsam mit Besen, Lappen und Eimer, um Verantwortung für den gemeinsamen Raum zu lernen.", "Japanese schools rarely hire janitors to clean classrooms; instead, students perform daily o-souji together to foster respect and shared responsibility for their environment."],
["ごみだし", "gomidashi", "Müll rausbringen", "taking out the trash", "In Japan ist Mülltrennung eine kleine Alltagswissenschaft: Brennbares, Nicht-Brennbares, Plastik, Dosen und PET-Flaschen werden meist nach strengem Wochenplan in durchsichtigen Beuteln bis morgens um 8 Uhr hinausgestellt.", "Trash sorting in Japan is famously detailed: burnables, non-burnables, plastics, cans, and PET bottles follow strict neighborhood schedules, usually placed out in clear bags by early morning."],
["せんたく", "sentaku", "Wäsche waschen", "laundry", "Viele japanische Haushalte verzichten auf einen Wäschetrockner und hängen ihre Wäsche (sentakumono) zum Trocknen in die Sonne auf den Balkon – an Regentagen auch im Badezimmer mit eingebauter Lüftungs-Trocknung.", "Most Japanese households skip tumble dryers and line-dry laundry (sentakumono) in the sun on balconies — or inside the bathroom using its built-in drying vent on rainy days."],
["くつした", "kutsushita", "Socken", "socks", "Wörtlich „unter den Schuhen“ (靴下) – zusammengesetzt aus 靴 (Schuh) und 下 (unter). Durch die Genkan-Tradition ohne Schuhe achtet man in Japan oft besonders auf saubere, ordentliche Socken.", "Literally “under-shoes” (靴下), combining 靴 (shoe) and 下 (under). Because shoes come off at the genkan, people in Japan pay extra attention to keeping their socks neat and hole-free."],
["てぶくろ", "tebukuro", "Handschuhe", "gloves", "Während das Deutsche von „Handschuhen“ spricht, nennt das Japanische sie wörtlich „Handtaschen / Handbeutel“ (手袋: 手 = Hand, 袋 = Beutel).", "While German calls them “hand-shoes” (Handschuhe), Japanese literally calls them “hand-bags” (手袋: 手 hand + 袋 pouch/bag)."],
["めがね", "megane", "Brille", "glasses", "Zusammengesetzt aus 眼 (Auge) und 鏡 (Spiegel/Linse). Im Japanischen „trägt“ man eine Brille nicht einfach, sondern „hängt“ sie auf das Gesicht – das passende Verb lautet かける (kakeru).", "Formed from 眼 (eye) and 鏡 (mirror/lens). Rather than using a generic “wear” verb, Japanese “hangs” glasses on the face using the verb かける (kakeru)."],
["ぼうし", "boushi", "Hut / Mütze", "hat / cap", "Im Japanischen hängt das Verb fürs Anziehen vom Körperteil ab: Hüte, Mützen und Helme werden „übergestülpt“ (かぶる, kaburu), nicht mit きる (kiru) angezogen.", "Japanese picks clothing verbs by body part: hats, caps, and helmets use かぶる (kaburu, to put over the head) rather than きる (kiru)."],
["きる", "kiru", "anziehen (Oberteil)", "to wear (upper body)", "Gilt nur für Oberteile, Jacken oder Kimonos. Mit denselben Kana bedeutet 切る „schneiden“ – im Gespräch verraten der Kontext und der Pitch-Accent (き↘る = schneiden, き↗る = anziehen) den Unterschied.", "Used specifically for shirts, coats, and kimonos. Written in kana, it matches 切る (to cut), distinguished by context and pitch accent (high-low for cut, low-high for wear)."],
["はく", "haku", "anziehen (Hose / Schuhe)", "to wear (lower body / shoes)", "Wird für alles ab der Hüfte abwärts genutzt: Hosen, Röcke, Socken und Schuhe. Gleichlautend existieren 掃く (fegen) und 吐く (ausspucken/sich übergeben) – Kanji und Kontext machen es eindeutig.", "Used for everything worn below the waist: pants, skirts, socks, and shoes. It shares its reading with 掃く (to sweep) and 吐く (to spit/throw up), separated by kanji and context."],
["ぬぐ", "nugu", "ausziehen (Kleidung)", "to take off (clothes)", "Anders als beim Anziehen (wo man je nach Kleidungsstück zwischen きる, はく, かぶる und anderen Verben wählt) gibt es fürs Ausziehen fast nur ein universelles Verb: ぬぐ!", "Unlike putting clothes on — which splits into several verbs by body part — taking off shirts, pants, or shoes almost always uses one universal verb: ぬぐ."],
["かっぱ", "kappa", "Regenmantel", "raincoat", "Ein historisches Lehnwort aus dem 16. Jahrhundert vom portugiesischen „capa“ (Umhang), geschrieben 合羽. Es klingt exakt wie der mythische japanische Flussgeist Kappa (河童)!", "A 16th-century loanword from Portuguese “capa” (cloak), written 合羽. It is pronounced identically to the mythical Japanese river creature kappa (河童)."],
["さいふ", "saifu", "Geldbörse", "wallet", "Die Kanji 財布 bedeuten wörtlich „Vermögens-Tuch“ (財 = Reichtum, 布 = Stoff), da man Geld früher in Stoffbeuteln trug. An japanischen Kassen legt man Scheine und Münzen meist in ein kleines Schälchen statt sie direkt in die Hand zu drücken.", "Its kanji 財布 literally mean “wealth cloth” (財 wealth, 布 fabric), recalling old money pouches. At Japanese registers, cash is politely placed in a small tray rather than handed palm-to-palm."],
["はんかち", "hankachi", "Taschentuch", "handkerchief", "Abgeleitet vom englischen „handkerchief“. Ein eigenes Stofftaschentuch hat in Japan fast jeder dabei, weil viele öffentliche Toiletten weder Papiertücher noch Händetrockner bieten.", "Shortened from English “handkerchief”. Almost everyone carries one in Japan because many public restrooms lack both paper towels and air dryers."],
["めざまし", "mezamashi", "Wecker", "alarm clock", "Wörtlich „Augen-Wecker“ (目覚まし: 目 = Auge, 覚ます = aufwecken). Im Alltag sagt man meist kurz „mezamashi“ statt des längeren „mezamashidokei“.", "Literally “eye-waker” (目覚まし: 目 eye + 覚ます awaken). Daily speech routinely clips the longer mezamashidokei down to simply mezamashi."],
["うでどけい", "udedokei", "Armbanduhr", "wristwatch", "Zusammengesetzt aus 腕 (Arm) und 時計 (Uhr) – durch Lautwechsel (Rendaku) wird „tokei“ zu „dokei“. Wörtlich also „Arm-Zeitmesser“.", "Built from 腕 (arm) and 時計 (clock/watch), with sequential voicing (rendaku) softening tokei into dokei — literally “arm time-measurer”."],
["たおる", "taoru", "Handtuch", "towel", "Aus dem Englischen „towel“ übernommen. Neben dicken Frottee-Handtüchern sind in Japan dünne, gemusterte Baumwolltücher (Tenugui) beliebt, die extrem schnell trocknen und vielseitig genutzt werden.", "Borrowed from English “towel”. Alongside plush towels, Japan prizes thin cotton tenugui cloths that dry rapidly and serve as towels, wraps, or decor."],
["ふきん", "fukin", "Geschirrtuch", "dishcloth", "Wörtlich „Stoff-Tuch“ (布巾). In japanischen Küchen wird streng getrennt: ふきん berührt nur sauberes Geschirr und den Esstisch, während Putzlappen für den Boden ぞうきん (Zoukin) heißen.", "Literally “cloth towel” (布巾). Japanese households keep a strict boundary: fukin touches only dishes and tables, while floor rags are called ぞうきん (zoukin)."],
["あたま", "atama", "Kopf", "head", "Ein echtes Idiom-Wort: „atama ga ii“ heißt klug, „atama ga katai“ stur („harter Kopf“) und „atama ga sagaru“ („der Kopf senkt sich“) drückt großen Respekt aus.", "A powerhouse in idioms: atama ga ii means smart, atama ga katai means stubborn (“hard-headed”), and atama ga sagaru (“my head bows”) expresses deep respect."],
["くち", "kuchi", "Mund", "mouth", "Steckt in treffenden Redewendungen: „kuchi ga karui“ („leichter Mund“) bedeutet geschwätzig, während „kuchi ga katai“ („fester Mund“) jemanden beschreibt, der Geheimnisse bewahrt.", "Drives vivid idioms: kuchi ga karui (“light-mouthed”) describes a blabbermouth, while kuchi ga katai (“tight-mouthed”) praises someone who keeps secrets."],
["くび", "kubi", "Hals", "neck", "Heißt wörtlich „Hals“ (und historisch auch „Kopf“). Deshalb bedeutet die Redewendung „kubi ni naru“ („den Kopf verlieren“) im modernen Arbeitsleben: gefeuert werden!", "Means “neck” (and historically “head”). That is why the everyday idiom kubi ni naru (literally “to lose one’s head”) means getting fired from a job!"],
["かた", "kata", "Schulter", "shoulder", "Gleich ausgesprochen wie 型/形 („Form/Muster“, bekannt aus den Kampfkünsten). Die Kanji und der Kontext unterscheiden die beiden Wörter sofort.", "Shares its exact reading with 型/形 (“form” or “pattern”, famous from martial arts kata). Context and kanji keep the two distinct."],
["ゆび", "yubi", "Finger", "finger", "Beim japanischen Kleinfinger-Versprechen „Yubikiri genman“ hakt man die kleinen Finger ein und singt scherzhaft, dass der Wortbrecher tausend Nadeln schlucken müsse.", "In the Japanese pinky promise “yubikiri genman”, kids hook little fingers and playfully chant that anyone who breaks the vow must swallow a thousand needles."],
["せなか", "senaka", "Rücken", "back", "Wörtlich „Mitte des Rückens“ (背中). Die schöne Redewendung „senaka o osu“ („jemandem einen Stups in den Rücken geben“) bedeutet: jemandem Mut machen und unterstützen.", "Literally “middle of the back” (背中). The warm idiom senaka o osu (“to give someone’s back a push”) means encouraging them to take the leap."],
["むね", "mune", "Brust", "chest", "Im Japanischen ist die Brust ein zentraler Sitz starker Gefühle: „mune ga ippai“ („die Brust ist voll“) heißt, dass man vor Rührung oder Freude kaum sprechen kann.", "In Japanese, the chest houses intense emotion: mune ga ippai (“my chest is full”) describes being moved beyond words."],
["のど", "nodo", "Hals / Kehle", "throat", "Auf Japanisch sagt man nicht wörtlich „Ich habe Durst“, sondern „nodo ga kawaita“ – „meine Kehle ist ausgetrocknet“.", "Instead of literally saying “I am thirsty”, Japanese says nodo ga kawaita — “my throat has dried up”."],
["ほね", "hone", "Knochen", "bone", "Die Redewendung „hone o oru“ (wörtlich „sich die Knochen brechen“) hat nichts mit einer Verletzung zu tun, sondern bedeutet, sich für etwas richtig ins Zeug zu legen und große Mühe aufzubringen.", "The idiom hone o oru (literally “to break a bone”) doesn’t mean an injury — it means taking great pains and putting serious effort into something."],
["かたこり", "katakori", "Schulterverspannung", "stiff shoulders", "Kaum ein Körpergefühl wird im japanischen Alltag so oft erwähnt wie Katakori – in Drogeriemärkten füllen kühlende und wärmende Pflaster dagegen ganze Regalmeter.", "Few everyday aches are talked about as often in Japan as katakori; drugstores dedicate entire aisles to cooling and warming patches just for it."],
["かふんしょう", "kafunshou", "Heuschnupfen", "hay fever", "Zusammengesetzt aus 花粉 (Blütenpollen) und 症 (Krankheit/Symptom). Vor allem die Zedernpollen (Sugi) im Frühling machen Masken und spezielle Schutzbrillen in Japan allgegenwärtig.", "From 花粉 (pollen) + 症 (condition). Spring cedar (sugi) pollen hits so hard in Japan that masks and wraparound glasses become everyday essentials each March and April."],
["ばんそうこう", "bansoukou", "Pflaster", "adhesive bandage", "Spannender Dialekt-Fakt: Für das ganz normale Heftpflaster gibt es in Japan viele regionale Spitznamen – z. B. „Sabio“ in Hokkaidō, „Riban“ in Teilen Kyūshūs und „Kattoban“ in anderen Regionen.", "A fun dialect quirk: Japan uses several regional nicknames for ordinary bandages — such as “sabio” in Hokkaido, “riban” in parts of Kyushu, and “kattoban” elsewhere."],
["たいおんけい", "taionkei", "Fieberthermometer", "thermometer", "Wörtlich „Körpertemperatur-Messer“ (体温計). In Japan misst man Fieber standardmäßig unter der Achsel (waki), und digitale Thermometer piepen nach wenigen Sekunden.", "Literally “body-temperature meter” (体温計). In Japan, temperature is routinely taken under the armpit (waki) with quick-beeping digital thermometers."],
["くしゃみ", "kushami", "Niesen", "sneeze", "Nach einem beliebten japanischen Aberglauben bedeutet einmal Niesen, dass jemand gut über dich redet, zweimal schlecht, dreimal verliebt – und viermal hast du einfach eine Erkältung.", "Popular Japanese folklore says one sneeze means someone praises you, two means they criticize you, three means they love you — and four just means a cold."],
["ねつ", "netsu", "Fieber", "fever", "Bedeutet sowohl „Fieber/Hitze“ als auch „Begeisterung/Leidenschaft“. Erst der Zusammenhang zeigt, ob „netsu ga aru“ eine Erkältung oder echtes Feuer für ein Projekt meint.", "Means both “fever/heat” and “passion/enthusiasm”. Context tells you whether netsu ga aru refers to a temperature or being fired up about something."],
["びょうき", "byouki", "Krankheit", "illness", "Zusammengesetzt aus 病 (Krankheit) und 気 (Lebensenergie/Geist) – wörtlich „kranke Energie“. Das direkte Gegenstück dazu ist 元気 (genki = gesunde, ursprüngliche Energie).", "Built from 病 (sickness) + 気 (energy/spirit) — literally “sick energy”, the conceptual mirror image of 元気 (genki, vital energy)."],
["げんき", "genki", "gesund / munter", "healthy / energetic", "Wörtlich „ursprüngliche Lebensenergie“ (元気). Das Wort fragt nicht nur nach der Gesundheit, sondern auch nach guter Laune und Schwung („Ogenki desu ka?“).", "Literally “original energy” (元気). It captures physical health and cheerful vitality together, as in the classic greeting “Ogenki desu ka?”"],
["げつようび", "getsuyoubi", "Montag", "Monday", "Wörtlich „Mond-Tag“ (月曜日) – genau dieselbe alte Himmelskörper-Zuordnung wie im englischen Monday oder französischen lundi!", "Literally “moon day” (月曜日), preserving the exact same celestial root as English “Monday” and French “lundi”."],
["にちようび", "nichiyoubi", "Sonntag", "Sunday", "Wörtlich „Sonnen-Tag“ (日曜日). Das japanische Wochensystem verbindet Sonne und Mond mit den fünf klassischen Elementen: Feuer (Di), Wasser (Mi), Holz (Do), Metall/Gold (Fr) und Erde (Sa).", "Literally “sun day” (日曜日). Japan’s seven weekdays pair sun and moon with the five classical elements: fire (Tue), water (Wed), wood (Thu), metal/gold (Fri), and earth (Sat)."],
["しゅうまつ", "shuumatsu", "Wochenende", "weekend", "Achtung beim Kanji: 週末 heißt „Wochenende“, aber exakt gleich ausgesprochen bedeutet 終末 „Weltuntergang / Ende der Zeit“. Zum Glück klärt der Kontext die Sache fast immer.", "Watch the kanji: 週末 means “weekend”, while the exact homophone 終末 means “end of the world / apocalypse” — thankfully context always rescues you."],
["たんじょうび", "tanjoubi", "Geburtstag", "birthday", "Aus 誕 (geboren werden), 生 (Leben) und 日 (Tag). Bis Mitte des 20. Jahrhunderts feierte man in Japan das neue Lebensjahr traditionell gemeinsam an Neujahr (Kazoedoshi) statt am persönlichen Geburtstag.", "Combines 誕 (be born), 生 (life), and 日 (day). Until the mid-20th century, Japan traditionally counted everyone a year older together on New Year’s Day (kazoedoshi)."],
["まよなか", "mayonaka", "Mitternacht", "midnight", "Die Kanji 真夜中 setzen sich aus 真 (echt/genau), 夜 (Nacht) und 中 (Mitte) zusammen – wörtlich „die wahre Mitte der Nacht“.", "Its kanji 真夜中 combine 真 (true/exact), 夜 (night), and 中 (middle) — literally “the dead center of the night”."],
["しょうご", "shougo", "Mittag (12 Uhr)", "noon", "Wörtlich „exakte Stunde des Pferdes“ (正午)! Im alten Zwölf-Stunden-Tierkreiskalender fiel die Mitte des Pferde-Zeitraums genau auf 12 Uhr mittags.", "Literally “exact hour of the horse” (正午). In the old zodiac clock system, the midpoint of the horse’s hour landed right at 12:00 noon."],
["ごぜん", "gozen", "vormittags (AM)", "morning / AM", "Leitet sich von der „Stunde des Pferdes“ (午 = Mittag) ab: 午前 heißt wörtlich „vor Mittag“, das Gegenstück 午後 (gogo) „nach Mittag“.", "Derived from the zodiac “hour of the horse” (午 = noon): 午前 literally means “before noon” (AM), paired with 午後 (gogo, afternoon/PM)."],
["まだ", "mada", "noch / noch nicht", "still / not yet", "Ein echtes Chamäleon-Wort: Mit positivem Verb heißt es „noch“ (z. B. まだ あります = es ist noch da), mit verneintem Verb dagegen „noch nicht“ (まだ です = noch nicht).", "A linguistic chameleon: with an affirmative verb it means “still”, while with a negative verb it flips to “not yet”."],
["ようやく", "youyaku", "endlich / schließlich", "finally / at last", "Drückt Erleichterung aus, wenn etwas nach langem Warten oder großer Mühe endlich klappt – deutlich stärker auf den Prozess bezogen als ein neutrales „schließlich“.", "Conveys genuine relief when something finally happens after sustained effort or a long wait, focusing on the journey to that moment."],
["つゆ", "tsuyu", "Regenzeit", "rainy season", "Geschrieben 梅雨 – wörtlich „Pflaumenregen“! Die Regenzeit zwischen Juni und Juli heißt so, weil genau dann die japanischen Ume-Pflaumen reifen.", "Written 梅雨 — literally “plum rain”. Japan’s June–July rainy season earns its name because it coincides with the ripening of ume plums."],
["むしあつい", "mushiatsui", "schwül", "humid / sultry", "Zusammengesetzt aus 蒸す (dampfgaren) und 暑い (heiß) – wörtlich „wie gedämpft heiß“. Kaum ein Wort beschreibt den japanischen Hochsommer treffender.", "Combines 蒸す (to steam) and 暑い (hot) — literally “steamed-hot”, a painfully vivid match for peak Japanese summer humidity."],
["すずしい", "suzushii", "kühl / angenehm", "pleasantly cool", "Bezeichnet nur angenehme, erfrischende Kühle – etwa eine Brise am Sommerabend. Für unangenehme Kälte nutzt das Japanische stattdessen さむい (Luft) oder つめたい (Berührung).", "Describes specifically refreshing, comfortable coolness, like an evening breeze. Uncomfortable cold splits into さむい (air) and つめたい (touch)."],
["つめたい", "tsumetai", "kalt (Berührung)", "cold (to the touch)", "Beschreibt kalte Getränke, Wasser oder Hände – und im übertragenen Sinn auch einen „kaltherzigen“ Menschen (つめたい ひと).", "Applies to cold drinks, water, or hands — and figuratively to a cold-hearted or aloof person (tsumetai hito)."],
["ふぶき", "fubuki", "Schneesturm", "snowstorm / blizzard", "Die Kanji 吹雪 bedeuten wörtlich „wehender Schnee“. In schneereichen Regionen Nordjapans (z. B. Hokkaidō) gehört das Wort fest zum Winterwetterbericht.", "Its kanji 吹雪 literally mean “blowing snow”. It is a staple of winter weather reports in snowy northern Japan, especially Hokkaido."],
["こさめ", "kosame", "leichter Regen", "light rain / drizzle", "Wörtlich „kleiner Regen“ (小雨). Spannender Lautwandel: „ame“ wird hier zu „same“ – eine uralte Wortform, die sich in Zusammensetzungen bis heute erhalten hat.", "Literally “small rain” (小雨). Note the sound change from ame to same — preserving an ancient pronunciation of “rain” inside compounds."],
["てんきよほう", "tenkiyohou", "Wettervorhersage", "weather forecast", "Wörtlich „Vorausbericht über die Stimmung des Himmels“ (天気予報: 天 = Himmel, 気 = Stimmung/Energie, 予報 = Vorab-Meldung).", "Literally “advance report on the sky’s mood” (天気予報: 天 sky, 気 spirit/mood, 予報 advance report)."],
["はずかしい", "hazukashii", "peinlich / verlegen", "embarrassed / shy", "Deckt sowohl „mir ist das total peinlich“ als auch eine freundliche, bescheidene Schüchternheit ab – im Alltag viel milder als ein deutsches „peinlich“.", "Covers both genuine embarrassment and modest bashfulness — often carrying a softer, gentler tone than English “embarrassed”."],
["さびしい", "sabishii", "einsam", "lonely", "Bedeutet nicht nur Einsamkeit, sondern oft auch sanfte Wehmut beim Abschied – etwa wenn ein toller Urlaub zu Ende geht oder gute Freunde nach Hause fahren.", "Means not just loneliness, but also bittersweet wistfulness — such as when a fun trip ends or friends head home."],
["うらやましい", "urayamashii", "neidisch (im guten Sinn)", "envious", "Im Gegensatz zu missgünstigem Neid meint うらやましい im Alltag fast immer bewunderndes „Oh, wie cool, da bin ich ein bisschen neidisch!“.", "Unlike bitter jealousy, urayamashii usually expresses warm, playful envy — closer to “Lucky you, I’m so jealous!”"],
["あこがれる", "akogareru", "bewundern / sich sehnen", "to admire / long for", "Das Kanji 憧れる verbindet „Herz“ (忄) und „Kind“ (童) – es beschreibt jenes schwärmerische Aufschauen zu einem Vorbild, einem Beruf oder einem Traumort.", "The kanji 憧れる blends “heart” (忄) and “child” (童), capturing wide-eyed admiration and longing for a role model, career, or dream city."],
["ほっとする", "hotto suru", "erleichtert sein", "to feel relieved", "Basiert auf dem lautmalerischen „hotto“, das das warme Ausatmen bei einem Seufzer der Erleichterung nachahmt.", "Built on the mimetic word hotto, mimicking the gentle exhale of a sigh of relief."],
["おちつく", "ochitsuku", "sich beruhigen", "to calm down / settle", "Wörtlich „fallen und ankommen“ (落ち着く) – wie ein Blatt, das sanft zur Ruhe kommt. Gilt sowohl für Menschen als auch für eine gemütliche, entspannte Atmosphäre in einem Raum.", "Literally “to fall and arrive” (落ち着く), like a leaf gently settling. Used both for calming down and for spaces that feel cozy and peaceful."],
["まじめ", "majime", "ernsthaft / fleißig", "earnest / diligent", "Die Kanji 真面目 bedeuten wörtlich „wahres Gesicht und wahre Augen“ – ursprünglich ein Wort für echte Aufrichtigkeit ohne Verstellung.", "Its kanji 真面目 literally mean “true face and eyes” — describing someone sincere, conscientious, and diligent without pretense."],
["しあわせ", "shiawase", "Glück", "happiness", "Das Wort entstand aus 仕合わせ („glückliches Zusammentreffen von Umständen“) und beschreibt tiefes, anhaltendes Lebensglück – nicht bloß kurzes Glück im Spiel.", "Traces back to 仕合わせ (“fortunate coming together of circumstances”), denoting deep, lasting happiness rather than mere luck."],
["しんぱい", "shinpai", "Sorge", "worry", "Wörtlich „das Herz verteilen“ (心配: 心 = Herz, 配 = aufteilen). Man ist gedanklich so sehr beim anderen, dass man sich förmlich zerteilt.", "Literally “distributing the heart” (心配: 心 heart, 配 divide/share out) — picturing a mind spread thin with concern."],
["あんしん", "anshin", "Erleichterung / Sicherheit", "relief / peace of mind", "Das schöne Gegenstück zu しんぱい: 安心 bedeutet wörtlich „das Herz an einen sicheren, ruhigen Ort legen“ (安 = ruhig/sicher, 心 = Herz).", "The comforting counterpart to shinpai: 安心 literally means “placing the heart at ease” (安 calm/safe, 心 heart)."],
["りょうしん", "ryoushin", "Eltern", "parents", "Wörtlich „beide Elternteile“ (両親). Exakt gleich ausgesprochen heißt 良心 „Gewissen“ – ein beliebtes Wortspiel in japanischen Rätseln.", "Literally “both parents” (両親). Spoken aloud, it is an exact homophone of 良心 (“conscience”), a classic pun in Japanese wordplay."],
["きょうだい", "kyoudai", "Geschwister", "siblings", "Obwohl die Kanji 兄弟 wörtlich „älterer Bruder und jüngerer Bruder“ bedeuten, nutzt man das Wort im Alltag für Geschwister jedes Geschlechts.", "Although the kanji 兄弟 literally read “older brother and younger brother”, spoken Japanese uses kyoudai for siblings of any gender."],
["ひとりっこ", "hitorikko", "Einzelkind", "only child", "Aus 一人 (eine Person) und der familiären Kind-Endung っ子 (-kko). Das verdoppelte „kk“ verleiht dem Wort einen lebendigen, natürlichen Klang.", "From 一人 (one person) plus the affectionate child suffix っ子 (-kko), with the double consonant giving it a crisp, natural rhythm."],
["あかちゃん", "akachan", "Baby", "baby", "Wörtlich „kleines Rotes“ (赤ちゃん)! Der liebevolle Name spielt auf die rötliche Haut von Neugeborenen an.", "Literally “little red one” (赤ちゃん), affectionately named after the rosy, reddish skin of newborns."],
["いとこ", "itoko", "Cousin / Cousine", "cousin", "Während das gesprochene Japanisch mit einem einzigen Wort (いとこ) auskommt, verrät die Kanji-Schreibweise genau Geschlecht und Altersunterschied (z. B. 従兄 für älteren Cousin).", "Spoken Japanese uses just one word (itoko), while the kanji spellings can pinpoint both gender and whether the cousin is older or younger."],
["おじゃまします", "ojama shimasu", "Störe ich? (beim Eintreten)", "excuse me for intruding", "Wörtlich „ich bin eine Störung / ein Hindernis“ (お邪魔します). Wer in Japan eine fremde Wohnung betritt, sagt diese bescheidene Formel ganz selbstverständlich an der Tür.", "Literally “I am being a nuisance” (お邪魔します). It is a polite, automatic phrase spoken whenever stepping inside someone else’s home."],
["しつれいします", "shitsurei shimasu", "Entschuldigen Sie die Störung", "excuse my rudeness", "Ein echtes Schweizer Taschenmesser der Höflichkeit: Man nutzt es beim Betreten eines Büros, beim Auflegen am Telefon und sogar, wenn man früher als die Kollegen Feierabend macht.", "A polite Swiss-army phrase meaning “excuse my rudeness” — used when entering a room, hanging up a call, or leaving work before colleagues."],
["いってらっしゃい", "itterasshai", "Mach's gut / Bis später", "have a good day / see you later", "Die feste Antwort auf いってきます, wenn jemand das Haus verlässt – wörtlich „geh los und komm wohlbehalten zurück“.", "The set household reply to ittekimasu whenever someone heads out — literally “go and come back safely”."],
["いらっしゃいませ", "irasshaimase", "Willkommen! (im Laden)", "welcome (to a shop)", "Diese Begrüßung hört man beim Betreten fast jedes Ladens in Japan. Kunden müssen nicht darauf antworten – ein kurzes Nicken oder leichtes Lächeln genügt völlig.", "Heard the moment you enter nearly any shop in Japan. Customers aren’t expected to repeat it back; a small nod or quiet smile is plenty."],
["さしみ", "sashimi", "Sashimi (roher Fisch)", "sashimi (sliced raw fish)", "Wörtlich „gestochenes Fleisch“ (刺身): Früher steckte man zur Kennzeichnung oft einen Fischschwanz in die Scheiben. Durch die Schnitttechnik entsteht die feine Textur.", "Literally 'pierced flesh' (刺身): historically, a fish tail was sometimes skewered alongside slices to identify the catch. Knife angle defines its texture."],
["ていしょく", "teishoku", "Tagesmenü / Set", "set meal", "Ein ausgewogenes japanisches Menü aus Hauptgericht, Reis, Misosuppe und eingelegtem Gemüse (Tsukemono) – klassisch nach dem Prinzip „ichijū sansai“ (eine Suppe, drei Beilagen).", "A balanced Japanese set meal pairing a main dish with rice, miso soup, and pickles, echoing the classic 'ichiju sansai' (one soup, three sides) structure."],
["どんぶり", "donburi", "Reisschüsselgericht", "rice bowl dish", "Kurz oft „don“ genannt (z. B. Gyūdon, Katsudon, Oyakodon). Das Kanji 丼 sieht aus wie eine Schüssel mit einem kleinen Tropfen darin.", "Often shortened to '-don' (gyudon, katsudon, oyakodon). The kanji 丼 visually resembles a deep bowl with a single morsel dropped inside."],
["からあげ", "karaage", "frittiertes Hähnchen", "Japanese fried chicken", "„Kara“ bedeutet ursprünglich leer/chinesisch (唐), „age“ frittieren. Die Fleischstücke werden mariniert und nur dünn in Stärke gewälzt – besonders saftig und knusprig.", "Marinated bite-sized chicken dusted lightly in starch and deep-fried. The 'kara' (唐) historically signals a Chinese-inspired cooking method."],
["とんかつ", "tonkatsu", "paniertes Schweineschnitzel", "breaded pork cutlet", "Eine Mischung aus „ton“ (豚, Schwein) und „katsu“ (abgeleitet vom engl. cutlet). Weil „katsu“ wie 勝つ (siegen) klingt, essen Schüler es vor Prüfungen als Glücksbringer.", "Blends 'ton' (豚, pork) with 'katsu' (from English 'cutlet'). Because katsu sounds like 勝つ ('to win'), students eat it before exams for good luck."],
["ぎょうざ", "gyouza", "Teigtaschen", "dumplings (gyoza)", "Anders als chinesische Jiaozi sind japanische Gyoza meist dünner ummantelt, stark mit Knoblauch gewürzt und unten kross angebraten (yaki-gyōza) – oft als Beilage zu Ramen.", "Unlike many Chinese jiaozi, Japanese gyoza feature thinner wrappers, generous garlic, and crisp pan-fried bottoms, commonly served beside ramen."],
["ちゃーはん", "chaahan", "gebratener Reis", "fried rice", "Aus dem chinesischen „chǎofàn“ (炒飯). In japanischen Ramen-Läden heißt der Klassiker aus Ramen und gebratenem Reis einfach „han-chan“.", "Adapted from Chinese 'chaofan' (炒飯). In Japanese ramen shops, pairing a half portion of fried rice with ramen is nicknamed 'han-chan'."],
["やきそば", "yakisoba", "gebratene Nudeln", "fried noodles", "Obwohl „soba“ drin steckt, besteht Yakisoba aus Weizen- statt Buchweizennudeln. Es wird mit süß-würziger Worcestershire-ähnlicher Soße auf der Eisenplatte gebraten.", "Despite containing 'soba', yakisoba uses wheat noodles rather than buckwheat, stir-fried on a griddle with a tangy, Worcestershire-style sauce."],
["もち", "mochi", "Mochi (Reiskuchen)", "mochi (rice cake)", "Wird aus gedämpftem Klebreis (Mochigome) im Holzmörser gestampft – dieses Neujahrsritual heißt „Mochitsuki“ und verlangt perfektes Timing zwischen Hammer und Hand.", "Made by pounding steamed glutinous rice into a chewy dough. The New Year pounding ritual, mochitsuki, demands split-second teamwork."],
["だんご", "dango", "Dango (Reisklößchen)", "dango (rice dumplings)", "Anders als Mochi wird Dango aus Reismehl statt gestampftem Ganzkorn gefertigt. Berühmt ist das Sprichwort „hana yori dango“ (Klößchen statt Blumen): Nutzen vor Schönheit.", "Made from rice flour rather than pounded whole grains. The proverb 'hana yori dango' (dumplings over flowers) celebrates practicality over beauty."],
["たいやき", "taiyaki", "Taiyaki (Fischwaffel)", "fish-shaped sweet waffle", "Eine Waffel in Form einer Meerbrasse (Tai), gefüllt mit süßer Bohnenpaste (Anko). Die Fischform symbolisiert Glück – Streitpunkt in Japan: Isst man zuerst den Kopf oder den Schwanz?", "A waffle shaped like a lucky sea bream (tai) filled with sweet red bean paste. A playful Japanese debate asks whether you bite the head or tail first."],
["せんべい", "senbei", "Senbei (Reiscracker)", "rice cracker", "Herzhafte oder süße Reiscracker, oft mit Sojasoße bestrichen und mit Nori umwickelt. In Nara gibt es spezielle „Shika-Senbei“ zum Füttern der berühmten Hirsche.", "Crisp rice crackers often glazed with soy sauce and wrapped in nori. In Nara, special sugar-free 'shika senbei' are sold to feed the park deer."],
["みそ", "miso", "Miso-Paste", "fermented soybean paste", "Durch Koji-Schimmel fermentierte Sojabohnenpaste – je nach Region hell-süß (Shiro-miso, Kyoto) oder dunkel-kräftig (Aka-miso, Nagoya). In Japan gibt es über tausend regionale Sorten.", "Fermented soybean paste made with koji culture, ranging from sweet white miso in Kyoto to bold red miso in Nagoya across hundreds of regional styles."],
["おそうざい", "osouzai", "Fertiggericht / Beilage", "prepared side dish", "Die traditionellen Alltagsbeilagen im Supermarkt oder Spezialitätenladen (Sōzai-ya) – von Kartoffelsalat bis geschmortem Gemüse. Für Berufstätige fester Teil der Esskultur.", "Ready-to-eat savory side dishes sold in supermarkets and delis, from simmered vegetables to croquettes, forming a staple of busy weeknight dinners."],
["おかわり", "okawari", "Nachschlag / Nachfüllen", "second helping / refill", "Vom Verb „kawaru“ (wechseln/ersetzen) mit Höflichkeits-„o“. In vielen Teishoku-Restaurants gibt es Reis, Misosuppe oder grünen Tee gratis als Okawari.", "From 'kawaru' (to replace) with polite 'o'. Many Japanese set-meal restaurants offer free okawari refills of rice, miso soup, or tea."],
["こめ", "kome", "Reis (ungekocht)", "uncooked rice", "Japanisch unterscheidet streng: „ine“ (Reispflanze), „kome“ (ungekochte Körner) und „gohan“ (gekochter Reis). Das Kanji 米 hat 88 Striche in seiner Zerlegung: 八十八 = 88 Arbeitsschritte.", "Japanese separates rice by stage: 'ine' (plant), 'kome' (uncooked grain), and 'gohan' (cooked). The kanji 米 breaks into 八十八 (88), evoking 88 steps of care."],
["ぱん", "pan", "Brot", "bread", "Eines der ältesten Lehnwörter Japans – es kam im 16. Jahrhundert aus dem portugiesischen „pão“. Die weiche, fluffige japanische Version heißt „Shokupan“.", "One of Japan’s oldest loanwords, borrowed from Portuguese 'pao' in the 16th century. Its pillowy white loaf style is known as shokupan."],
["こーひー", "koohii", "Kaffee", "coffee", "Kam über niederländische Händler (koffie) nach Nagasaki. In Japan gibt es neben modernen Cafés nostalgische „Kissaten“ und heißen Dosenkaffee aus dem Automaten.", "Arrived via Dutch traders ('koffie') in Nagasaki. Japan blends retro 'kissaten' coffeehouses with omnipresent hot and cold canned coffee in vending machines."],
["こうちゃ", "koucha", "schwarzer Tee", "black tea", "Wörtlich „roter Tee“ (紅茶) – wegen der rötlich-bernsteinfarbenen Tasse. In Japan wird er deshalb farblich klar vom grünen Tee (ryokucha) unterschieden.", "Literally 'red tea' (紅茶), named for the reddish-amber color of the brew rather than the dark dried leaves as in English."],
["わいん", "wain", "Wein", "wine", "Japan besitzt eine eigene Weintradition, etwa in Yamanashi am Fuß des Fuji. Die einheimische helle Traubensorte „Kōshū“ gilt als besonders fein und passend zu Sushi.", "Japan has a thriving wine region centered in Yamanashi near Mount Fuji, famed for its native pale-skinned Koshu grape that pairs subtly with seafood."],
["ゆのみ", "yunomi", "japanische Teetasse", "handleless teacup", "Ein zylindrischer Teebecher ohne Henkel für den täglichen Grüntee – wörtlich „Heißwasser-Trinkgefäß“ (湯呑み). Man hält ihn bewusst mit beiden Händen, um die Wärme zu spüren.", "A tall, handleless cup for daily green tea — literally 'hot-water drinking vessel' (湯呑み). Its shape lets you gauge the tea’s warmth with your palms."],
["やく", "yaku", "braten / backen / grillen", "to grill / bake / fry", "Ein echtes Universalverb der Küche: Es deckt Brotbacken, Steakgrillen, Fischbraten und sogar Keramikbrennen ab – entscheidend ist trockene Hitze.", "A versatile cooking verb covering grilling, baking, pan-frying, and even firing pottery — united by the idea of cooking with dry heat."],
["にる", "niru", "kochen / schmoren", "to simmer / stew", "Bezeichnet sanftes Garen in gewürzter Brühe (wie bei Nikujaga oder Oden) – klar getrennt von „yuderu“ (kochen in reinem Wasser).", "Means simmering ingredients in seasoned broth (as in nikujaga or oden), distinctly separate from boiling in plain water (yuderu)."],
["ゆでる", "yuderu", "in Wasser kochen", "to boil (in water)", "Speziell für Eier, Pasta, Nudeln oder Gemüse in siedendem Wasser ohne dicke Soße. Im Gegensatz zu „wakasu“ (Wasser selbst zum Kochen bringen).", "Specifically for boiling eggs, noodles, or vegetables in water — distinct from 'wakasu', which means heating the water itself to a boil."],
["むす", "musu", "dämpfen", "to steam", "Eine der ältesten Garmethoden Japans für Chawanmushi, gedämpfte Brötchen oder Klebreis. Mit einem anderen Kanji bedeutet „musu“ auch schwül-feucht werden (mushiatsui).", "A gentle traditional method for custard (chawanmushi), buns, and glutinous rice. The same root appears in 'mushiatsui' (muggy, humid)."],
["あげる", "ageru", "frittieren", "to deep-fry", "Teilt seine Aussprache mit „geben“ und „hochheben“ (上げる), trägt aber das Kanji 揚げる – weil die Zutaten beim Frittieren im heißen Öl nach oben schwimmen.", "Shares its reading with 'ageru' (to give/lift), written 揚げる because fried food floats upward in hot oil when ready."],
["いためる", "itameru", "anbraten / pfannenrühren", "to stir-fry", "Kurzes, heißes Anbraten in wenig Öl (z. B. Yasai-itame). Achtung beim Kanji: 炒める heißt anbraten, 痛める hingegen verletzen oder verderben.", "Quickly sautéing over high heat in a little oil. Watch the kanji: 炒める means to stir-fry, whereas the homophone 痛める means to injure or spoil."],
["もりつけ", "moritsuke", "Anrichten von Speisen", "food plating / presentation", "Die Kunst, ein Gericht harmonisch zu arrangieren – mit Höhe, Farbkontrast (fünf Farben) und ungerader Stückzahl. In Japan isst das Auge fast gleichberechtigt mit.", "The art of plating dishes with height, negative space, and balanced colors — often using odd numbers of pieces to create natural visual harmony."],
["したごしらえ", "shitagoshirae", "Vorbereitung der Zutaten", "ingredient prep", "Das sorgfältige Waschen, Schneiden, Schälen, Entgräten und Marinieren vor dem eigentlichen Kochen – das japanische Gegenstück zum französischen „Mise en place“.", "The careful washing, trimming, peeling, and marinating done before cooking begins — Japan’s culinary equivalent of French 'mise en place'."],
["しょっかん", "shokkan", "Konsistenz im Mund", "mouthfeel / texture", "Im Japanischen ein eigenes Zentralkriterium neben Geschmack: Lautmalerische Wörter wie „sakusaku“ (knusprig), „mochimochi“ (zäh-weich) oder „torotoro“ (schmelzend) beschreiben sie.", "Japanese prizes texture nearly as much as taste, using vivid words like 'sakusaku' (crispy), 'mochimochi' (chewy), and 'torotoro' (melt-in-the-mouth)."],
["あじみ", "ajimi", "Probieren (Geschmack)", "taste-testing", "Wörtlich „Geschmack sehen“ (味見). Im Japanischen nutzt man das Verb „miru“ (sehen) oft für Ausprobieren und Prüfen – auch beim Abschmecken im Kochtopf.", "Literally 'seeing the taste' (味見). Japanese frequently uses 'miru' (to see) to mean trying or checking, including tasting food while cooking."],
["す", "su", "Essig", "vinegar", "Ein einzelnes Zeichen (酢) mit enormer Rolle: Japanischer Reisessig (Komesu) ist milder als europäischer Essig und gibt Sushi-Reis seinen typischen Glanz.", "A single-syllable staple (酢): Japanese rice vinegar is milder and slightly sweeter than Western wine vinegar, giving sushi rice its glossy sheen."],
["ごま", "goma", "Sesam", "sesame", "Ob schwarz (kurogoma) oder weiß (shirogoma): Gerösteter Sesam wird in Dressing, Spinatbeilage (Goma-ae) und sogar Eiscreme genutzt. „Goma o suru“ heißt wörtlich „schleimen“.", "Roasted white or black sesame enriches dressings, vegetables (goma-ae), and even ice cream. The idiom 'goma o suru' (to grind sesame) means to flatter someone."],
["すいはんき", "suihanki", "Reiskocher", "rice cooker", "Ein Herzstück jeder japanischen Küche: Moderne Modelle messen Temperaturkurven aufs Grad genau, spielen Melodien beim Start und halten Reis stundenlang perfekt warm.", "The heart of most Japanese kitchens: modern rice cookers calibrate temperature curves precisely, play cheerful chimes, and keep rice fluffy for hours."],
["まないた", "manaita", "Schneidebrett", "cutting board", "Wörtlich „Fisch-Brett“ (俎板): „Mana“ war ein altes Wort für Fisch bzw. Essen. Traditionelle Bretter aus Hinoki-Zypresse riechen angenehm und schonen Messerklingen.", "Literally 'fish board' (俎板), from an archaic word 'mana' for fish or food. Traditional hinoki cypress boards smell fresh and are gentle on blades."],
["ほうちょう", "houchou", "Küchenmesser", "kitchen knife", "Benannt nach einem legendären chinesischen Meisterkoch (Pao Ding / 庖丁). Japanische Messer wie Santoku („drei Tugenden“: Fleisch, Fisch, Gemüse) sind weltweit begehrt.", "Named after a legendary ancient cook (庖丁). Japanese blades like the santoku ('three virtues': meat, fish, vegetables) are prized by chefs globally."],
["ざる", "zaru", "Sieb / Bambussieb", "bamboo strainer / colander", "Namensgeber für „Zaru-Soba“: Kalte Buchweizennudeln, die dekorativ auf einem flachen Bambussieb serviert werden, damit überschüssiges Wasser abtropft.", "Gives its name to 'zaru soba' — chilled buckwheat noodles served on a flat bamboo strainer so excess water drains neatly beneath them."],
["だいこん", "daikon", "Rettich (Daikon)", "daikon radish", "Wörtlich „große Wurzel“ (大根). Japanischer Daikon ist deutlich milder als unser weißer Rettich und wird roh gerieben, in Suppe geschmort oder als gelber Takuan eingelegt.", "Literally 'great root' (大根). Far milder than European radish, it is grated raw over grilled fish, simmered in oden, or pickled as bright yellow takuan."],
["かぼちゃ", "kabocha", "Kürbis", "kabocha squash", "Der Name kommt vom Land Kambodscha, weil portugiesische Seeleute den Kürbis im 16. Jahrhundert über Südostasien nach Japan brachten. Schmeckt leicht nach Esskastanie.", "Named after Cambodia, as Portuguese sailors introduced it to Japan via Southeast Asia in the 16th century. Its dense flesh tastes faintly of chestnut."],
["なす", "nasu", "Aubergine", "eggplant", "Gilt im Neujahrstraum-Sprichwort „Ichi Fuji, ni taka, san nasubi“ (1. Fuji, 2. Falke, 3. Aubergine) als drittgrößtes Glückssymbol, weil „nasu“ wie „gelingen“ klingt.", "In the New Year dream proverb 'First Fuji, second hawk, third eggplant', it brings luck because 'nasu' sounds like the verb 'to accomplish'."],
["じゃがいも", "jagaimo", "Kartoffel", "potato", "Wörtlich „Jakarta-Knolle“ (ジャガ芋): Niederländische Händler brachten die Kartoffel über den Hafen Batavia (heute Jakarta) auf die Insel Kyushu.", "Literally 'Jakarta tuber' (ジャガ芋): Dutch traders brought potatoes to southern Japan from Batavia (modern-day Jakarta) in the early 17th century."],
["にんじん", "ninjin", "Karotte", "carrot", "Das Kanji 人参 bedeutet heute Karotte, aber ursprünglich Ginseng – weil beide Wurzeln ähnlich wirken und man den Namen auf das neue Gemüse übertrug.", "The kanji 人参 originally referred to ginseng; the name shifted to the carrot, which entered Japan later as a similar-shaped root vegetable."],
["ほうれんそう", "hourensou", "Spinat", "spinach", "Berühmtes Büro-Wortspiel in Japan: „Hō-Ren-Sō“ (報連相) steht zugleich für Berichten, Kontaktieren und Beraten – das goldene Kommunikationsprinzip am Arbeitsplatz.", "A famous Japanese workplace pun: 'ho-ren-so' sounds like spinach while abbreviating three core habits — report (houkoku), inform (renraku), and consult (soudan)."],
["えだまめ", "edamame", "Edamame (junge Sojabohnen)", "edamame (young soybeans)", "Wörtlich „Zweig-Bohnen“ (枝豆), weil sie früher noch am ganzen Zweig verkauft und gekocht wurden. Der klassische Snack zum kalten Bier im Izakaya.", "Literally 'branch beans' (枝豆), historically sold and boiled while still attached to their stems — now the quintessential izakaya snack with beer."],
["れんこん", "renkon", "Lotuswurzel", "lotus root", "Durch die vielen Löcher symbolisiert sie an Neujahr einen „klaren Blick in die Zukunft“ – deshalb fehlt Renkon in keiner traditionellen Osechi-Box.", "Because you can see right through its holes, lotus root symbolizes a clear view of the future and is a prized dish in New Year osechi boxes."],
["ごぼう", "gobou", "Klettenwurzel", "burdock root", "Eine knusprige, erdige Wurzel, die außerhalb Ostasiens selten gegessen wird. In Japan ist „Kinpira Gobō“ (mit Sojasoße und Chili glasiert) eine beliebte Hausmannskost.", "An earthy, crisp root rarely eaten outside East Asia. In Japan, 'kinpira gobo' (sautéed with soy sauce and chili) is beloved home-style comfort food."],
["もやし", "moyashi", "Sojasprossen", "bean sprouts", "Abgeleitet von „moyasu“ (sprießen lassen). In Japan gilt Moyashi als Retter des Monatsendes, weil eine ganze Packung oft nur rund 30 Yen kostet.", "From 'moyasu' (to sprout). Famous as a budget-friendly kitchen hero in Japan, a generous bag often costs just around 30–40 yen."],
["しいたけ", "shiitake", "Shiitake-Pilz", "shiitake mushroom", "Wörtlich „Pilz des Shii-Baums“ (椎茸), auf dessen totem Holz er wächst. Getrocknet entfaltet er extrem intensives Umami für Brühen (Dashi).", "Literally 'mushroom of the shii tree' (椎茸), a type of hardwood it grows on. Drying concentrates its savory umami compounds for rich dashi broths."],
["かき", "kaki", "Kaki / Persimone", "persimmon", "Vorsicht beim Pitch-Accent! „Kaki“ heißt nicht nur Persimone (柿), sondern mit anderem Tonfall auch Auster (牡蠣) – und sogar Zaun (垣).", "Watch your pitch accent! Depending on tone and kanji, 'kaki' can mean persimmon (柿), oyster (牡蠣), or even a garden hedge/fence (垣)."],
["なし", "nashi", "japanische Birne", "Asian pear (nashi)", "Knackig wie ein Apfel und saftig wie eine Birne. Weil „nashi“ auch „nicht vorhanden / ohne“ bedeutet, nennt man sie im Handel gelegentlich scherzhaft „ari-no-mi“ (Frucht, die da ist).", "Crisp like an apple and juicy like a pear. Because 'nashi' also means 'none/without', superstitious sellers sometimes jokingly called it 'ari-no-mi' (fruit that exists)."],
["はちみつ", "hachimitsu", "Honig", "honey", "Zusammengesetzt aus „hachi“ (蜂, Biene) und „mitsu“ (蜜, Nektar). Im Deutschen sagt man Bienenhonig – im Japanischen steckt die Biene fest im Wort.", "Combines 'hachi' (蜂, bee) and 'mitsu' (蜜, nectar). Its literal meaning is 'bee nectar', and it pairs often with lemon tea or pancakes."],
["うなぎ", "unagi", "Aal", "freshwater eel", "An den heißesten Hochsommertagen (Doyō no Ushi no Hi) isst man in Japan traditionell gegrillten Aal (Kabayaki), um Ausdauer und Energie für die Hitze zu tanken.", "Traditionally eaten on the hottest midsummer day ('Day of the Ox') as glazed kabayaki over rice to restore stamina during Japan’s humid summers."],
["まぐろ", "maguro", "Thunfisch", "tuna", "Der König des Sushi: Je nach Fettgehalt unterscheidet man mageres „Akami“ (rot), mittel-fettes „Chūtoro“ und butterweiches „Ōtoro“. Bei Auktionen am Toyosu-Markt erzielt er Rekordpreise.", "The star of sushi, graded by fat content from lean red 'akami' to medium 'chutoro' and prized belly 'otoro', famous for dramatic Toyosu Market auctions."],
["たい", "tai", "Meerbrasse", "sea bream", "Der Festfisch Japans schlechthin! Sein Name klingt wie das Wort „medetai“ (glückverheißend / erfreulich), weshalb er bei Hochzeiten und Neujahr ganz serviert wird.", "Japan’s ultimate celebratory fish: 'tai' echoes 'medetai' (auspicious/joyful), making whole grilled sea bream a staple for weddings and New Year."],
["いわし", "iwashi", "Sardine", "sardine", "Der Name kommt vermutlich von „yowashi“ (schwach), weil Sardinen außerhalb des Wassers sehr schnell verfallen. An Setsubun hängen Menschen geröstete Köpfe zur Abwehr von Geistern auf.", "Thought to come from 'yowashi' (weak), since sardines spoil quickly once caught. During Setsubun, people place sardine heads at doorways to ward off spirits."],
["きんぎょ", "kingyo", "Goldfisch", "goldfish", "Wörtlich „Goldfisch“ (金魚). Das sommerliche „Kingyo-sukui“ (Goldfisch-Fischen mit einem dünnen Papiernetz) ist ein Klassiker auf jedem japanischen Straßenfest.", "Literally 'gold fish' (金魚). Scooping live goldfish with a fragile paper paddle ('kingyo-sukui') is a nostalgic hallmark of summer festival stalls."],
["しか", "shika", "Hirsch", "deer", "Im Park von Nara laufen über tausend zahme Hirsche frei herum – sie gelten im Shintō als göttliche Boten des Kasuga-Schreins und verbeugen sich sogar für Kekse.", "More than a thousand wild deer roam Nara Park, revered as sacred messengers of Kasuga Shrine; many have learned to bow politely for special crackers."],
["おおかみ", "ookami", "Wolf", "wolf", "Wörtlich „großer Gott / Geist“ (大神 oder 狼). Obwohl der japanische Wolf im frühen 20. Jahrhundert ausstarb, wird er in Gebirgsschreinen noch als Beschützer verehrt.", "Historically linked to 'oo-kami' (great spirit/deity). Though Japan’s native wolves went extinct around 1905, mountain shrines still honor them as guardians."],
["へび", "hebi", "Schlange", "snake", "Gilt im japanischen Glauben als Symbol für Wohlstand, Erneuerung (wegen der Häutung) und ist eines der zwölf Tierkreiszeichen (Eto). Besonders weiße Schlangen bringen Glück.", "Associated with renewal (shedding skin) and prosperity, the snake is one of the 12 zodiac signs; white snakes in particular are treasured as lucky signs."],
["さめ", "same", "Hai", "shark", "Das Kanji 鮫 setzt sich aus Fisch (魚) und „Kreuzen/Austauschen“ (交) zusammen. Ein berühmter Schrein-Talisman und alte Sagen nutzen auch das ältere Wort „wani“.", "Its kanji 鮫 pairs 'fish' (魚) with 'cross/exchange' (交). In ancient Japanese myths, sharks were sometimes referred to with the older word 'wani'."],
["いるか", "iruka", "Delfin", "dolphin", "Das Kanji 海豚 bedeutet wörtlich „Meeresschwein“ (genau wie im Deutschen!). In Japan gibt es beliebte Delfinshows und sogar eine kurze Fähren-Route mit wilden Delfinen.", "The kanji 海豚 literally translates to 'sea pig' — matching the etymology of English 'porpoise' and German 'Meerschwein'."],
["あり", "ari", "Ameise", "ant", "Im Japanischen ist das Zählwort für Ameisen genau wie für kleine Insekten „-hiki“ (匹). Die Fabel von Grille und Ameise (Ari to Kirigirisu) kennt dort jedes Kind.", "Counted with '-hiki' (the counter for small creatures). Aesop’s fable 'The Ant and the Grasshopper' ('Ari to Kirigirisu') is a childhood classic in Japan."],
["うま", "uma", "Pferd", "horse", "Ein Wort mit viel Klangfamilie: „uma“ (馬) ist eines der zwölf Tierkreiszeichen, und die hölzernen Votivtäfelchen im Schrein heißen „Ema“ (wörtlich „Pferdebild“).", "One of the 12 zodiac animals. Traditional wooden shrine wishing plaques are called 'ema' (literally 'horse picture'), echoing ancient horse offerings."],
["ぶた", "buta", "Schwein", "pig", "Das Kanji 豚 kombiniert Fleisch (月) und Ferkel (豕). In Japan ist das klassische Moskitospiralen-Gefäß im Sommer (Katori-buta) meist als kleines Schweinchen geformt.", "In Japanese summers, ceramic coil holders for mosquito incense are traditionally shaped like smiling pigs ('katori-buta')."],
["すぎ", "sugi", "Zeder (japanische Sicheltanne)", "Japanese cedar", "Der höchste Baum Japans – und Symbol für alte Wälder (z. B. Yakushima). Zugleich berüchtigt als Hauptauslöser des japanischen Heuschnupfens (Kafunshō) im Frühling.", "Japan’s tallest native tree, famous in ancient forests like Yakushima — and also notorious as the primary trigger of Japan’s spring pollen allergy (kafunsho)."],
["いちょう", "ichou", "Ginkgobaum", "ginkgo tree", "Sein fächerförmiges Blatt ist das offizielle Symbol der Präfektur Tokio. Im November verwandeln Alleen wie in Jingū Gaien die Stadt in leuchtendes Gold.", "Its fan-shaped leaf is Tokyo’s official symbol. Every November, grand ginkgo avenues like Jingu Gaien turn stretches of the city bright gold."],
["ばら", "bara", "Rose", "rose", "Das Kanji 薔薇 ist eines der strichreichsten und gefürchtetsten Zeichen im Japanischen – selbst Muttersprachler schreiben „bara“ deshalb fast immer in Katakana (バラ) oder Hiragana.", "The kanji 薔薇 is notoriously complex and packed with strokes, so even native speakers almost always write 'bara' in katakana (バラ) or hiragana."],
["たんぼ", "tanbo", "Reisfeld", "rice paddy", "Von „ta“ (田, Feld), einem der einfachsten Bild-Kanji überhaupt: Es zeigt eine Parzelle mit Bewässerungskreuz. Im Frühjahr spiegeln sich Himmel und Berge im Wasser.", "Derived from 田 ('ta'), a clear pictograph of a divided flooded field. In late spring, filled paddies act like giant mirrors reflecting sky and mountains."],
["いね", "ine", "Reispflanze", "rice plant", "Im Gegensatz zu „kome“ (Korn) und „gohan“ (gekocht) meint „ine“ die lebende Pflanze auf dem Feld. Das Wort steckt auch in „Inari“ (Gottheit des Reises).", "Refers specifically to the living rice plant in the field, distinct from raw grain (kome) and cooked rice (gohan). It shares roots with the rice deity Inari."],
["だいず", "daizu", "Sojabohne", "soybean", "Wörtlich „große Bohne“ (大豆) – die Mutter fast aller japanischen Grundzutaten: Tofu, Miso, Sojasoße, Nattō und Kinako entstehen alle aus ihr.", "Literally 'great bean' (大豆) — the quiet foundation of Japanese cuisine, giving rise to tofu, miso, soy sauce, natto, edamame, and kinako flour."],
["かざん", "kazan", "Vulkan", "volcano", "Wörtlich „Feuerberg“ (火山). Japan liegt am Pazifischen Feuerring und zählt über 100 aktive Vulkane – sie speisen auch die berühmten heißen Quellen (Onsen).", "Literally 'fire mountain' (火山). Sitting on the Pacific Ring of Fire, Japan has over 100 active volcanoes, which also heat its thousands of onsen."],
["はんとう", "hantou", "Halbinsel", "peninsula", "Wörtlich „halbe Insel“ (半島). Durch seine zerklüftete Küste ist Japan voller bekannter Halbinseln wie Izu, Noto oder Shiretoko.", "Literally 'half island' (半島). Japan’s rugged coastline forms dozens of scenic peninsulas, including Izu, Noto, and wild Shiretoko in Hokkaido."],
["たき", "taki", "Wasserfall", "waterfall", "Das Kanji 滝 kombiniert Wasser (氵) und Drache (龍), weil tosende Wasserfälle an einen aufsteigenden Drachen erinnern. Berühmt sind die Nachi- und Kegon-Wasserfälle.", "The kanji 滝 pairs 'water' (氵) with 'dragon' (龍), reflecting how plunging cascades resemble a dragon rising through mist."],
["みずうみ", "mizuumi", "See", "lake", "Wörtlich „Wasser-Meer“ (湖 / 水海) – ein großes Binnengewässer. Der Biwa-See nahe Kyoto ist mit rund 4 Millionen Jahren einer der ältesten Seen der Welt.", "Literally 'water sea' (水海). Lake Biwa near Kyoto is Japan’s largest lake and, at roughly 4 million years old, one of the oldest lakes on Earth."],
["もり", "mori", "Wald", "forest", "Ein echtes Bild-Kanji: 森 zeigt drei Bäume (木) für einen dichten, tiefen Wald. Zwei Bäume (林) ergeben dagegen ein kleineres Wäldchen („hayashi“).", "A classic pictograph: 森 stacks three trees (木) to depict a deep, dense forest — contrasting with two trees (林) for a smaller grove."],
["はやし", "hayashi", "Wäldchen / Hain", "grove / woods", "Während „mori“ (森) einen dichten Naturwald bezeichnet, meint „hayashi“ (林, zwei Bäume) meist einen lichteren, oft von Menschen angelegten Baumbestand.", "Written with two trees (林), 'hayashi' denotes a lighter, smaller grove or managed woods, distinct from a deep natural forest ('mori', 森)."],
["おてら", "otera", "buddhistischer Tempel", "Buddhist temple", "Besteht aus dem Höflichkeits-„o“ und 寺 (tera). Anders als Shintō-Schreine (jinja) betet man im Tempel still mit gefalteten Händen statt zu klatschen und entzündet oft Räucherstäbchen.", "Combines polite \"o\" with 寺 (tera). Unlike Shinto shrines (jinja), visitors at Buddhist temples pray quietly with palms together rather than clapping and often offer incense."],
["ごしゅいんちょう", "goshuinchou", "Stempelbuch (Schrein/Tempel)", "shrine/temple stamp book", "Wörtlich „Buch für erhabene Zinnober-Siegel“ (御朱印帳). Mönche oder Priester malen darin mit Pinsel und Tusche Kalligrafien und setzen rote Siegel – ein kunstvolles Reisetagebuch.", "Literally \"book of august vermilion seals\" (御朱印帳). Priests and monks hand-brush calligraphy and press red seals inside, turning temple visits into a living travel journal."],
["おせんこう", "osenkou", "Räucherstäbchen", "incense stick", "Zusammengesetzt aus „o“ und 線香 („Linien-Duft“). Vor berühmten Tempeln wie dem Sensō-ji in Tokio fächelt man sich den Rauch traditionell Richtung Kopf oder Körper für Gesundheit und Weisheit.", "From polite \"o\" + 線香 (\"line fragrance\"). At major temples like Tokyo's Senso-ji, visitors traditionally waft incense smoke toward themselves for health and wisdom."],
["おしろ", "oshiro", "Burg", "castle", "Japanische Burgen waren befestigte Machtzentren der Feudalherren (Daimyō). Der mehrstöckige Hauptturm heißt „Tenshukaku“ – weltberühmt ist die weiße Burg Himeji-jō.", "Japanese castles served as fortified seats of feudal lords (daimyo). The towering main keep is called \"tenshukaku\", epitomized by the gleaming white Himeji Castle."],
["ていえん", "teien", "japanischer Garten", "Japanese garden", "Japanische Gärten (庭園) komponieren Steine, Wasser, Moos und beschnittene Bäume zu Miniaturlandschaften. Berühmt sind Zen-Steingärten (Karesansui) und Wandelgärten.", "Japanese gardens (庭園) arrange stones, water, moss, and pruned trees into living miniature landscapes, from dry Zen rock gardens (karesansui) to strolling pond gardens."],
["ふすま", "fusuma", "Schiebetür (Papier/Holz)", "sliding door (fusuma)", "Blickdichte Schiebetüren (襖) aus Holzrahmen und festem Papier oder Stoff, oft mit Landschaftsmalereien verziert. Man kann sie aushängen, um zwei Tatami-Zimmer zu verbinden.", "Opaque sliding doors (襖) framed in wood and covered in thick paper or cloth, often painted with seasonal scenes. Removing them instantly turns two rooms into one hall."],
["しょうじ", "shouji", "Shōji-Schiebetür", "shoji paper sliding door", "Lichtdurchlässige Schiebetüren (障子) mit feinem Holzgitter und handgeschöpftem Washi-Papier. Sie tauchen Tatami-Räume in weiches, gedämpftes Tageslicht.", "Translucent sliding doors (障子) with delicate wooden lattices lined in washi paper, diffusing bright sunlight into a soft glow inside tatami rooms."],
["ちょうちん", "chouchin", "Laterne", "paper lantern (chochin)", "Faltbare Papierlaternen (提灯) mit Bambusgerüst. Rote Laternen (Akachōchin) vor einer Tür signalisieren in Japan bis heute abends klassisch ein gemütliches Izakaya.", "Collapsible bamboo-framed paper lanterns (提灯). Red lanterns (akachochin) hanging outside a doorway still signal a cozy izakaya pub at dusk."],
["でんとう", "dentou", "Tradition", "tradition", "Vereint 伝 (weitergeben) und 統 (Linie/Zusammenhang). Meisterinnen und Meister überlieferter Handwerke werden in Japan offiziell als „Lebende Nationalschätze“ (Ningen Kokuhō) geehrt.", "Combines 伝 (pass down) and 統 (lineage). Japan officially honors master artisans of living traditions with the title \"Living National Treasure\" (ningen kokuho)."],
["おじぎ", "ojigi", "Verbeugung", "bow (greeting)", "Die Tiefe der Verbeugung hat klare Bedeutung: ca. 15° (Eshaku) für lockere Begrüßungen, 30° (Keirei) im Geschäftskontext und 45° (Saikeirei) für tiefe Dankbarkeit oder Entschuldigung.", "Bow angles convey nuance: ~15° (eshaku) for casual greetings, ~30° (keirei) for business respect, and ~45° (saikeirei) for deep gratitude or sincere apology."],
["はなみ", "hanami", "Blütenschau", "flower viewing (hanami)", "Wörtlich „Blumen schauen“ (花見). Zwar denkt man heute sofort an Kirschblüten-Picknicks, doch in der Nara-Zeit (8. Jh.) feierte der Adel Hanami ursprünglich unter Pflaumenblüten (Ume).", "Literally \"flower viewing\" (花見). Though synonymous with sakura picnics today, Nara-period nobles in the 8th century originally practiced hanami under plum blossoms (ume)."],
["きっさてん", "kissaten", "traditionelles Café", "traditional cafe (kissaten)", "Wörtlich „Teetrink-Laden“ (喫茶店). Klassische Kissaten im Retro-Stil der Shōwa-Zeit bieten Filterkaffee, Jazz auf Vinyl, dunkles Holz und dicke Toasts – ruhiger Gegenpol zu modernen Ketten.", "Literally \"tea-drinking shop\" (喫茶店). Retro Showa-era kissaten feature dark wood booths, pour-over coffee, vinyl jazz, and thick toast — a calm contrast to modern chains."],
["いざかや", "izakaya", "Izakaya (Kneipe)", "izakaya (Japanese pub)", "Wörtlich „Bleibe-und-Trink-Laden“ (居酒). Entstand in der Edo-Zeit aus Schnapsläden, in denen Gäste begannen, direkt vor Ort zu bleiben und kleine Gerichte dazu zu essen.", "Literally \"stay-and-drink shop\" (居酒). Evolved from Edo-period liquor shops where patrons began lingering to drink and share small plates on the spot."],
["やたい", "yatai", "Straßenstand", "street food stall (yatai)", "Wörtlich „Dach-Gestell“ (屋台). Mobile Essensstände prägen Sommerfeste – und in Fukuoka (Bezirk Nakasu) reihen sie sich abends für Ramen, Yakitori und Oden entlang des Flusses auf.", "Literally \"roof stand\" (屋台). Mobile wooden carts brighten matsuri festivals and line Fukuoka's Nakasu riverside at night, serving ramen, yakitori, and oden."],
["ちっぷ", "chippu", "Trinkgeld", "tip / gratuity", "Lehnwort aus dem Englischen – doch in Japan ist Trinkgeld unüblich und wird oft abgelehnt oder verwirrend empfunden. Guter Service ist fest in der Gastfreundschaft (Omotenashi) inbegriffen.", "Borrowed from English \"tip\", yet tipping is not customary in Japan and is often politely refused. Attentive service is simply part of omotenashi (hospitality)."],
["げいじゅつ", "geijutsu", "Kunst", "art (fine arts)", "Das Kanji 芸術 bezeichnet die bildenden und darstellenden Künste allgemein. Im historischen Gebrauch stand „gei“ für jede über Jahre perfektionierte Disziplin – bis hin zur Teezeremonie.", "The compound 芸術 covers the fine and performing arts. Historically, \"gei\" referred to any disciplined craft perfected over years, from painting to tea ceremony."],
["さくひん", "sakuhin", "Werk / Kunstwerk", "work of art / creation", "Zusammengesetzt aus 作 (erschaffen) und 品 (Stück/Objekt). Gilt gleichermaßen für Gemälde, Skulpturen, Romane, Filme, Musikstücke und Anime-Produktionen.", "Combines 作 (create) and 品 (piece/item), applying broadly to paintings, sculptures, novels, films, musical pieces, and anime works alike."],
["てんらんかい", "tenrankai", "Ausstellung", "exhibition", "Wörtlich „Ausbreit-und-Anschau-Versammlung“ (展覧会). Eine japanische Besonderheit: Große Kaufhäuser (Depāto) besitzen eigene Hallen für hochkarätige Kunst- und Museumsausstellungen.", "Literally \"display-and-view gathering\" (展覧会). Uniquely in Japan, major department stores often house full exhibition halls hosting museum-grade art shows."],
["えんげき", "engeki", "Theateraufführung", "theater / drama", "Aus 演 (aufführen) und 劇 (Drama). Umfasst modernes Schauspiel ebenso wie Japans klassische Bühnenkünste Nō, Kabuki und das Puppentheater Bunraku.", "From 演 (perform) + 劇 (drama), encompassing modern stage plays alongside classical Japanese forms like Noh, Kabuki, and Bunraku puppet theater."],
["ぶたい", "butai", "Bühne", "stage", "Wörtlich „Tanz-Plattform“ (舞台). Wird neben dem Theater auch oft übertragen für den realen Handlungsort eines Romans, Films oder Anime genutzt.", "Literally \"dance platform\" (舞台). Beyond theater, it is commonly used figuratively for the real-world setting of a novel, film, or anime."],
["かんきゃく", "kankyaku", "Publikum", "audience / spectators", "Wörtlich „Schau-Gäste“ (観客). Japanisches Publikum verfolgt Konzerte und Theaterstücke meist extrem konzentriert und ruhig, bevor am Ende lang anhaltender Applaus einsetzt.", "Literally \"viewing guests\" (観客). Japanese audiences are renowned for attentive silence during performances, saving warm applause for the finale."],
["にほんが", "nihonga", "japanische Malerei", "Japanese-style painting (nihonga)", "In der Meiji-Zeit geprägt, um Malerei mit traditionellen Mineralpigmenten (Iwa-enogu), Tusche und Washi-Papier klar von westlicher Ölmalerei (Yōga) abzugrenzen.", "Coined in the Meiji era to distinguish paintings made with natural mineral pigments, sumi ink, and washi paper from Western-style oil painting (yoga)."],
["すみえ", "sumie", "Tuschemalerei", "ink wash painting (sumi-e)", "Verzichtet meist auf bunte Farben und erzeugt allein mit schwarzer Tusche und Wasser unzählige Grautöne. Entscheidend ist auch die leere Fläche (Yohaku).", "Creates endless shades of gray using only black sumi ink and water. Deliberate empty space (yohaku) is treated as just as expressive as the brushstrokes."],
["ちょうこく", "choukoku", "Skulptur", "sculpture", "Aus 彫 (schnitzen) und 刻 (einritzen). Reicht von monumentalen buddhistischen Holzstatuen der Nara-Zeit bis zu winzigen, kunstvoll geschnitzten Gürtelknebeln (Netsuke).", "From 彫 (carve) + 刻 (engrave), spanning towering wooden Buddhist statues of the Nara period to tiny, intricate Edo-era netsuke toggles."],
["とうげい", "tougei", "Töpferei", "pottery / ceramic art", "Japan besitzt sechs historische „Alte Öfen“ (Rokko-yō). Die berühmte Technik „Kintsugi“ repariert zerbrochene Keramik mit Goldlack, sodass Risse Teil der Schönheit werden.", "Japan celebrates its \"Six Ancient Kilns\" (rokkoyo). The famous craft of kintsugi mends cracked ceramics with gold lacquer, turning scars into beauty."],
["やきもの", "yakimono", "Keramik", "ceramics / earthenware", "Wörtlich „Gebranntes“ (焼き物). Spannende Doppelbedeutung: Neben regionaler Keramik wie Arita-yaki oder Bizen-yaki bezeichnet dasselbe Wort auf Speisekarten gegrillte Gerichte!", "Literally \"fired things\" (焼き物). A neat double meaning: besides regional ceramics like Arita-yaki, it also refers to grilled dishes on Japanese menus."],
["ふで", "fude", "Pinsel", "calligraphy/painting brush", "Gefertigt aus Tierhaar und Bambus für Kalligrafie (Shodō) und Malerei. Anders als beim Kugelschreiber bestimmt allein der Druck des Pinsels die gesamte Strichstärke.", "Made of animal hair and bamboo for calligraphy and painting. Unlike a ballpoint pen, brush pressure dynamically shapes every stroke from hairline to bold sweep."],
["すずり", "suzuri", "Tuschestein", "inkstone", "Auf dem glatten Stein (硯) wird feste Stangentusche mit Wasser angerieben. Zusammen mit Pinsel, Tusche und Papier zählt der Suzuri zu den klassischen „Vier Schätzen des Studierzimmers“.", "Solid ink sticks are ground with water on this stone slab (硯). With brush, ink, and paper, it forms the classical \"Four Treasures of the Study\"."],
["すみ", "sumi", "Tusche", "ink (sumi)", "Traditionelle schwarze Tusche (墨) besteht aus Ruß und tierischem Leim und wird frisch angerieben. Achtung: Das Wort für Holzkohle (炭) lautet ebenfalls „sumi“.", "Traditional black ink (墨) made from pine soot and animal glue, ground fresh before painting. Its close cousin \"sumi\" (炭) also means charcoal."],
["ものがたり", "monogatari", "Erzählung / Geschichte", "tale / narrative", "Wörtlich „Dinge erzählen“ (物語). Das „Genji Monogatari“ (ca. 1008) der Hofdame Murasaki Shikibu gilt als einer der ersten vollständigen Romane der Weltliteratur.", "Literally \"telling of things\" (物語). Murasaki Shikibu's The Tale of Genji (c. 1008) is widely regarded as the world's first full-length novel."],
["でんせつ", "densetsu", "Legende", "legend", "Aus 伝 (überliefern) und 説 (Erzählung). Im Unterschied zu Göttermythen sind japanische Legenden meist fest mit realen Bergen, Tempeln, Brücken oder historischen Personen verknüpft.", "From 伝 (hand down) + 説 (account). Unlike myths of gods, Japanese legends are usually anchored to real mountains, temples, bridges, or historical figures."],
["しんわ", "shinwa", "Mythos", "myth / mythology", "Wörtlich „Göttergeschichten“ (神話). Japans Schöpfungs- und Göttermythen – etwa um die Sonnengöttin Amaterasu – sind vor allem im Kojiki (712) und Nihon Shoki (720) überliefert.", "Literally \"tales of the gods\" (神話). Japan's creation myths — featuring the sun goddess Amaterasu — are preserved in the Kojiki (712) and Nihon Shoki (720)."],
["がろう", "garou", "Kunstgalerie", "art gallery", "Wörtlich „Gemälde-Korridor“ (画廊). Allein im Tokioter Edelviertel Ginza drängen sich Hunderte kleine Galerien, deren Ausstellungen meist kostenlos zugänglich sind.", "Literally \"painting corridor\" (画廊). Tokyo's Ginza district alone packs hundreds of intimate galleries, most welcoming passersby free of charge."],
["みんよう", "minyou", "Volkslied", "folk song", "Traditionelle Regionallieder (民謡) der Bauern, Fischer und Dorffeste. Besonders bekannt ist das kraftvolle Fischerlied „Sōran Bushi“ aus Hokkaidō.", "Traditional regional songs (民謡) tied to farming, fishing, and local festivals — such as Hokkaido's energetic fishermen's chant Soran Bushi."],
["どうよう", "douyou", "Kinderlied", "children's song", "Wörtlich „Kinder-Gesang“ (童謡). Viele klassische Dōyō wie „Akatombo“ (Rote Libelle) berühren auch Erwachsene und ertönen in Städten oft nachmittags über Lautsprecher zum Heimgehen.", "Literally \"children's song\" (童謡). Classics like Akatombo (Red Dragonfly) are loved by adults too and often chime over town speakers at dusk to signal heading home."],
["こもりうた", "komoriuta", "Wiegenlied", "lullaby", "Wörtlich „Kinderhüte-Lied“ (子守唄). Historisch sangen es oft junge Kindermädchen, weshalb manche berühmte japanische Wiegenlieder wie „Takeda no Komoriuta“ überraschend melancholisch klingen.", "Literally \"child-minding song\" (子守唄). Historically sung by young nannies, famous examples like the Takeda Lullaby carry a haunting, bittersweet mood."],
["がっしょう", "gasshou", "Chorgesang", "chorus / choir", "Achtung, Homophon! Mit den Kanji 合唱 heißt „gasshou“ Chorgesang – mit 合掌 hingegen das Aneinanderlegen der Handflächen beim Gebet im Tempel oder vor dem Essen.", "A notable homophone: 合唱 means choral singing, while 合掌 (same reading \"gasshou\") means pressing the palms together in prayer or before meals."],
["おんかい", "onkai", "Tonleiter", "musical scale", "Wörtlich „Klang-Treppe“ (音階). Traditionelle japanische Melodien nutzen oft fünftönige (pentatonische) Tonleitern wie die „Yonanuki-Onkai“, bei der die 4. und 7. Stufe fehlen.", "Literally \"sound stairs\" (音階). Traditional Japanese melodies often favor pentatonic scales like yonanuki-onkai, omitting the fourth and seventh degrees."],
["おんてい", "ontei", "Tonhöhe", "pitch / musical interval", "Bezeichnet die Tonhöhe bzw. den Abstand zwischen zwei Tönen (音程). Beim Karaoke gilt gutes „ontei“ als eines der wichtigsten Kriterien für hohe Punktzahlen.", "Refers to pitch accuracy or musical interval (音程). Staying accurately on pitch (ontei) is one of the main criteria scored by Japanese karaoke machines."],
["がっき", "gakki", "Musikinstrument", "musical instrument", "Aus 楽 (Musik/Freude) und 器 (Werkzeug). Traditionelle japanische Instrumente (Wagakki) sind unter anderem die Zither Koto, die dreisaitige Shamisen, die Bambusflöte Shakuhachi und Taiko-Trommeln.", "From 楽 (music) + 器 (vessel/tool). Traditional Japanese instruments (wagakki) include the plucked koto, three-stringed shamisen, bamboo shakuhachi, and taiko drums."],
["ばち", "bachi", "Trommelstock / Plektrum", "drumstick / plectrum (bachi)", "Bezeichnet sowohl die kräftigen Holzstöcke für Taiko-Trommeln (桴) als auch das große dreieckige Plektrum zum Anreißen der Shamisen und Biwa (撥).", "Names both the sturdy wooden sticks for taiko drumming (桴) and the large fan-shaped plectrum used to pluck the shamisen and biwa (撥)."],
["えんそう", "ensou", "Musikaufführung", "musical performance", "Meint das aktive Spielen eines Musikinstruments (演奏), ob solo oder im Orchester. Reines Singen beschreibt man dagegen eher mit „utau“ oder „kashō“.", "Describes live instrumental performance (演奏), whether solo or orchestral. Pure singing is typically called \"utau\" or \"kasho\" instead."],
["さっきょく", "sakkyoku", "Komposition", "musical composition", "Zusammengesetzt aus 作 (machen) und 曲 (Musikstück). Ein Komponist heißt „Sakkyokuka“; in den Credits japanischer Songs steht es fast immer neben „Sakushi“ (Text).", "Combines 作 (make) and 曲 (piece/melody). A composer is a sakkyokuka, almost always credited right beside sakushi (lyricist) on Japanese tracks."],
["さくし", "sakushi", "Textdichtung", "songwriting (lyrics)", "Aus 作 (machen) und 詞 (dichterische Worte). Bei J-Pop-Hits und Anime-Openings genießen renommierte Liedtexter (Sakushika) oft eigene Fangemeinden.", "From 作 (make) + 詞 (poetic words). In J-pop and anime openings, celebrated lyricists (sakushika) are credited prominently alongside composers."],
["きゅうどう", "kyuudou", "Kyūdō (Bogenschießen)", "kyudo (Japanese archery)", "Wörtlich „Weg des Bogens“ (弓道). Der asymmetrische Bambusbogen ist oft über zwei Meter groß; innere Ruhe, Haltung und Atmung zählen genauso viel wie der Treffer.", "Literally \"way of the bow\" (弓道). Its asymmetrical bamboo bow often stands over two meters tall, valuing calm breath, posture, and form as much as hitting the target."],
["やきゅう", "yakyuu", "Baseball", "baseball", "Wörtlich „Feldball“ (野球), ein Begriff aus der Meiji-Zeit (1894), den u. a. der Haiku-Dichter Masaoka Shiki mitprägte. Heute Japans populärster Mannschaftssport – legendär ist das Schulturnier Kōshien.", "Literally \"field ball\" (野球), coined in 1894 in part through haiku poet Masaoka Shiki. Today it is Japan's most popular team sport, crowned by the Koshien high-school tournament."],
["しょうぎ", "shougi", "Shōgi (japanisches Schach)", "shogi (Japanese chess)", "„Spiel der Generäle“ (将棋). Der geniale Unterschied zum westlichen Schach: Geschlagene gegnerische Steine darf man wieder als eigene Figur aufs Brett setzen!", "The \"game of generals\" (将棋). Its famous twist on chess: captured enemy pieces can be dropped back onto the board as your own, making draws rare and comebacks thrilling."],
["ご", "go", "Go (Brettspiel)", "Go (board game)", "Über 1.200 Jahre altes Strategiespiel auf einem 19×19-Gitter, bei dem man mit schwarzen und weißen Steinen Gebiet umzingelt. Einst eine der klassischen Künste der Samurai.", "A strategic territory game played with black and white stones on a 19×19 grid. Brought from China over 1,200 years ago, it became a classic pastime of samurai and nobles."],
["たっきゅう", "takkyuu", "Tischtennis", "table tennis", "Wörtlich „Tischball“ (卓球). In japanischen Onsen-Ryokan gehört eine lockere Partie Tischtennis im Yukata nach dem heißen Bad fast schon zum Kultprogramm.", "Literally \"table ball\" (卓球). At hot-spring ryokan inns, playing casual table tennis in yukata robes right after a bath is a beloved Japanese tradition."],
["とざん", "tozan", "Bergsteigen", "mountain climbing", "Wörtlich „auf den Berg steigen“ (登山). Die offizielle Klettersaison für den Berg Fuji dauert nur von Anfang Juli bis Anfang September, wenn alle Berghütten geöffnet sind.", "Literally \"climbing a mountain\" (登山). Mount Fuji's official climbing season runs only from early July to early September, when trails and mountain huts open."],
["さんぽ", "sanpo", "Spaziergang", "stroll / walk", "Wörtlich „Schritte verstreuen“ (散歩). Beschreibt keinen eiligen Marsch, sondern genussvolles Schlendern durch Viertel, Parks oder Tempelgassen.", "Literally \"scattering steps\" (散歩). Conveys an unhurried, leisurely wander through neighborhoods, parks, or temple lanes rather than brisk exercise."],
["すいえい", "suiei", "Schwimmen (Sport)", "swimming", "Aus 水 (Wasser) und 泳 (schwimmen). Die meisten japanischen Grundschulen haben ein eigenes Außenbecken – Schwimmunterricht im Sommer ist fester Teil des Schulalltags.", "From 水 (water) + 泳 (swim). Most Japanese elementary schools have their own outdoor pools, making summer swimming lessons a shared childhood memory."],
["りょこう", "ryokou", "Reise", "travel / trip", "Das Standardwort für Reisen aller Art (旅行), egal ob Inlandsreise (Kokunai-ryokō) oder Auslandsurlaub (Kaigai-ryokō). Für poetische Betonung nimmt man eher „tabi“.", "The everyday word for traveling (旅行), whether domestic (kokunai-ryoko) or abroad (kaigai-ryoko). For a more poetic feel, Japanese turns to \"tabi\"."],
["たび", "tabi", "Reise", "journey / travel", "Das Einzelkanji 旅 klingt poetischer als „ryokō“ und betont das Unterwegssein selbst – wie im berühmten Reisetagebuch „Oku no Hosomichi“ des Dichters Matsuo Bashō.", "More poetic than \"ryoko\", the single kanji 旅 highlights the experience of being on the road — famously echoed in poet Matsuo Basho's classic travelogue."],
["めいしょ", "meisho", "Sehenswürdigkeit", "famous sight / landmark", "Wörtlich „namhafter Ort“ (名所). Schon in der Edo-Zeit waren Meisho-Holzschnittserien wie Hiroshiges „100 berühmte Ansichten von Edo“ beliebte Vorläufer moderner Reiseführer.", "Literally \"named/famous place\" (名所). Edo-era woodblock series like Hiroshige's One Hundred Famous Views of Edo acted as artistic predecessors to modern travel guides."],
["ひがえり", "higaeri", "Tagesausflug", "day trip", "Wörtlich „am selben Tag zurückkehren“ (日帰り). Dank dichtem Bahnnetz sind in Japan selbst Tagesausflüge zu heißen Quellen („Higaeri-onsen“) extrem beliebt.", "Literally \"returning the same day\" (日帰り). Thanks to Japan's dense rail network, even day-trip hot-spring visits (higaeri-onsen) are hugely popular."],
["しゅうゆう", "shuuyuu", "Rundreise", "round trip / sightseeing tour", "Aus 周 (im Kreis herum) und 遊 (umherziehen/reisen). Taucht oft auf regionalen Bahnpässen („Shūyū-pasu“) auf, mit denen man mehrere Ziele nacheinander abfahren kann.", "From 周 (around/circuit) + 遊 (travel). Often appears on regional transit passes (shuyu-pasu) allowing unlimited hops across scenic stops."],
["あなば", "anaba", "Geheimtipp", "hidden gem / little-known spot", "Wörtlich „Loch-Platz“ (穴場). Stammte ursprünglich aus dem Pferderennen (für einen unerwarteten Außenseitersieg) und bezeichnet heute ruhige, wenig bekannte Lieblingsorte.", "Literally \"hole spot\" (穴場). Originally a horse-racing term for a surprise long-shot winner, it now describes uncrowded hidden gems known mostly to locals."],
["ぎょうれつ", "gyouretsu", "Warteschlange", "line / queue", "In Japan gilt eine ordentliche Warteschlange (行列) vor einem Ramen-Laden oder einer Bäckerei fast schon als Qualitätsgarantie („gyōretsu no dekiru mise“).", "In Japan, a neat queue (行列) outside a ramen shop or bakery is widely read as a badge of quality — a \"shop worth lining up for\"."],
["てんぼうだい", "tenboudai", "Aussichtsplattform", "observation deck", "Aus 展 (ausbreiten), 望 (in die Ferne blicken) und 台 (Plattform). Ob auf dem Tokyo Skytree, Shibuya Sky oder Berggipfeln – Panoramablicke sind ein Klassiker japanischer Ausflüge.", "From 展 (spread out) + 望 (gaze afar) + 台 (platform). Atop towers like Tokyo Skytree or scenic peaks, panoramic decks are a staple of Japanese sightseeing."],
["しゅくはく", "shukuhaku", "Übernachtung", "lodging / overnight stay", "Vereint 宿 (Herberge) und 泊 (übernachten). Umfasst in Japan alles vom traditionellen Ryokan und Business-Hotel bis zum Kapselhotel oder Tempelquartier (Shukubō).", "Combines 宿 (inn) and 泊 (stay overnight), covering everything from luxury ryokan and business hotels to capsule hotels and temple lodgings (shukubo)."],
["じさぼけ", "jisaboke", "Jetlag", "jet lag", "Tolle Bildsprache: 時差 (Zeitunterschied) + ボケ (benommen/verpeilt). Trifft das watteweiche Kopfgefühl nach einem Langstreckenflug ziemlich genau.", "Vivid phrasing: 時差 (time difference) + ボケ (hazy/spaced out), neatly capturing the foggy feeling of crossing time zones."],
["てつどう", "tetsudou", "Eisenbahn", "railway", "Wörtlich „Eisen-Weg“ (鉄道). Japans erste Bahnstrecke eröffnete 1872 zwischen Shimbashi (Tokio) und Yokohama und leitete eine Ära der Modernisierung ein.", "Literally \"iron road\" (鉄道). Japan opened its first railway in 1872 between Shimbashi (Tokyo) and Yokohama, launching a transformation in nationwide travel."],
["とっきゅう", "tokkyuu", "Schnellzug (Limited Express)", "limited express train", "Kurzform von „tokubetsu kyūkō“ (Sonder-Express). Hält nur an wichtigen Bahnhöfen und bietet oft reservierte Panoramasitze oder liebevoll gestaltete Ausflugszüge.", "Short for \"tokubetsu kyuko\" (special express). Stopping only at major hubs, many feature reserved panoramic seats or charming themed sightseeing designs."],
["きゅうこう", "kyuukou", "Expresszug", "express train", "Wörtlich „eilendes Fahren“ (急行). Überspringt kleinere Halte auf Pendler- und Regionalstrecken – schneller als ein Nahverkehrszug, meist aber günstiger als ein Tokkyū.", "Literally \"hurried going\" (急行). Skips smaller stops between major stations — quicker than a local train, yet typically less costly than a limited express."],
["かくえきていしゃ", "kakueki teisha", "Nahverkehrszug (alle Halte)", "local train (all stops)", "Wörtlich „an jedem Bahnhof haltend“ (各駅停車). Auf Anzeigetafeln oft zu „kakueki“ abgekürzt – ideal, um entspannt ländliche Gegenden und kleine Dörfer zu entdecken.", "Literally \"stopping at every station\" (各駅停車). Often shortened to \"kakueki\" on platform boards — ideal for soaking up rural scenery along quiet lines."],
["のりかえ", "norikae", "Umsteigen", "transfer (transit)", "Aus 乗る (einsteigen) und 換える (wechseln). An riesigen Knotenpunkten wie Shinjuku – dem verkehrsreichsten Bahnhof der Welt – helfen Farb- und Jingle-Leitsysteme.", "From 乗る (board) + 換える (switch). At massive hubs like Shinjuku — the world's busiest station — color-coded lines and station melodies guide smooth transfers."],
["ふみきり", "fumikiri", "Bahnübergang", "railroad crossing", "Wörtlich „darübertreten / überqueren“ (踏切). Typisch japanisch sind die rhythmisch klingelnden Warnglocken und blinkenden Pfeile, die die Zugfahrtrichtung anzeigen.", "Literally \"stepping across\" (踏切). Japanese crossings are instantly recognizable by their repeating chime bells and flashing arrows showing the train's direction."],
["ろめんでんしゃ", "romen densha", "Straßenbahn", "tram / streetcar", "Wörtlich „Straßenoberflächen-Elektrozug“ (路面電車). Nostalgische Straßenbahnen prägen bis heute Städte wie Hiroshima, Nagasaki und Matsuyama.", "Literally \"road-surface electric train\" (路面電車). Classic streetcars remain iconic daily transport in cities like Hiroshima, Nagasaki, and Matsuyama."],
["ひだりがわつうこう", "hidarigawa tsuukou", "Linksverkehr", "driving on the left", "In Japan fährt man links – und steht in vielen Städten auch auf Rolltreppen links (außer z. B. in Osaka!). Eine beliebte Theorie führt dies auf Samurai zurück, die ihr Schwert links trugen.", "Traffic keeps left in Japan — and in many cities escalator riders stand left too (Osaka famously keeps right!). One popular theory links this to samurai wearing swords on their left hip."],
["とどうふけん", "todoufuken", "Präfekturen Japans", "prefectures of Japan", "Nennt alle vier Verwaltungstypen der 47 Präfekturen in einem Wort: 1 都 (Tokio), 1 道 (Hokkaidō), 2 府 (Osaka, Kyōto) und 43 県 (übrige Präfekturen).", "Packs all four types of Japan's 47 prefectures into one word: 1 都 (Tokyo), 1 道 (Hokkaido), 2 府 (Osaka, Kyoto), and 43 県 (other prefectures)."],
["しまぐに", "shimaguni", "Inselstaat", "island nation", "Wörtlich „Inselland“ (島国). Die bergige Insellage Japans begünstigte ausgeprägte regionale Dialekte (Hōgen), Esskulturen und Handwerkstraditionen von Hokkaidō bis Okinawa.", "Literally \"island country\" (島国). Japan's mountainous island geography nurtured distinct dialects (hogen), cuisines, and crafts stretching from Hokkaido to Okinawa."],
["しゅじんこう", "shujinkou", "Hauptfigur / Protagonist", "Protagonist / main character", "Wörtlich „Hausherr“ (主人公). Der Begriff stammt aus dem Zen-Buddhismus als Metapher für das wahre Selbst und bezeichnet heute die Hauptfigur in Geschichten.", "Literally 'lord of the house' (主人公). Originating in Zen Buddhism as a metaphor for one’s true self, it now names a story’s main character."],
["じまく", "jimaku", "Untertitel", "Subtitles", "Zusammengesetzt aus „ji“ (字, Schriftzeichen) und „maku“ (幕, Vorhang) – also wörtlich „Zeichenvorhang“. Im japanischen Kino entscheidet man oft bewusst zwischen じまく und ふきかえ (Synchro).", "Combines 'ji' (字, character) and 'maku' (幕, curtain) — literally 'character curtain'. Japanese cinemas often screen films in both jimaku (subbed) and fukikae (dubbed)."],
["ふきかえ", "fukikae", "Synchronfassung", "Dubbed version", "Wörtlich „austauschen durch Hineinblasen“ (吹き替え). Früher bezeichnete das Wort auf der Bühne oder im Film ein Double – heute den Austausch der Stimmen durch japanische Synchronsprecher.", "Literally 'swap by blowing/breathing in' (吹き替え). Once used for stage or film stand-ins, it now refers to replacing a foreign voice track with Japanese voice actors."],
["さくが", "sakuga", "Animation / Zeichenstil", "Animation / artwork", "Wörtlich „das Anfertigen von Zeichnungen“ (作画). In der internationalen Anime-Szene steht „Sakuga“ gezielt für besonders flüssige, ausdrucksstarke Schlüsselanimationen.", "Literally 'making drawings' (作画). Among global anime fans, 'sakuga' specifically celebrates standout, fluid bursts of key animation."],
["ふきだし", "fukidashi", "Sprechblase", "Speech bubble", "Von 吹き出す („herausblasen“) – wie ein Atemzug, der aus dem Mund steigt. In Manga verrät die Form der Blase sofort die Stimmung: zackig für Schreie, gestrichelt für Flüstern, wolkig für Gedanken.", "From 吹き出す ('to blow out'), like breath emerging from a mouth. In manga, bubble shapes instantly signal tone: jagged for shouting, dashed for whispering, cloudy for thought."],
["おし", "oshi", "Lieblingscharakter / Favorit", "Favorite / bias (oshi)", "Abgeleitet vom Verb 推す („empfehlen / unterstützen“). Aus der Idol-Szene (推しメン) eroberte das Wort Anime und Gaming; das aktive Unterstützen nennt man 推し活 (oshikatsu).", "Derived from 推す ('to recommend or champion'). Spread from idol fandom (推しメン) into anime and gaming; actively supporting your favorite is called oshikatsu (推し活)."],
["ねたばれ", "netabare", "Spoiler", "Spoiler", "„Neta“ ist die umgedrehte Silbenfolge von „tane“ (Samen / Bühnenstoff) – ein alter Backstage-Slang aus Rakugo und Kabuki. Mit „bare“ („aufgeflogen“) heißt es wörtlich „der Trick ist raus“.", "'Neta' reverses the syllables of 'tane' (seed/material) — old backstage slang from rakugo and kabuki theater. Paired with 'bare' (exposed), it literally means 'the twist is out'."],
["せりふ", "serifu", "Dialogzeile / Spruch", "Line / dialogue", "Geschrieben als Ateji 台詞 (Lautschreibung nach Bedeutung). Das Wort stammt aus dem Kabuki-Theater und bezeichnet heute sowohl legendäre Anime-Zitate als auch einstudierte Ausreden im Alltag.", "Written with ateji kanji 台詞. Rooted in kabuki theater, it covers everything from iconic anime lines to someone’s rehearsed excuses in daily life."],
["いっきみ", "ikkimi", "Binge-Watching", "Binge-watching", "Wörtlich „in einem Atemzug schauen“ (一気見). Es folgt demselben Muster wie 一気読み (am Stück lesen) und 一気飲み (ein Getränk auf Ex trinken).", "Literally 'watch in one breath' (一気見). It mirrors 一気読み (binge-reading) and 一気飲み (chugging a drink in one go)."],
["まんがきっさ", "manga kissa", "Manga-Café", "Manga café", "Wörtlich „Manga-Teehaus“ (漫画喫茶). Viele sind rund um die Uhr geöffnet und bieten abschließbare Kabinen, Getränke-Flatrate, Duschen und tausende Bände – manche nutzen sie sogar günstig zum Übernachten.", "Literally 'manga tea house' (漫画喫茶). Many stay open 24/7 with private booths, unlimited drinks, showers, and thousands of volumes — budget travelers even sleep in them."],
["くりあ", "kuria", "Geschafft / Durchgespielt", "Cleared / beaten (a game)", "Typisches Wasei-Eigo aus dem englischen „clear“: Im japanischen Gaming heißt ein Level schaffen oder ein Spiel durchspielen クリアする – auch im Alltag sagt man es für erledigte Aufgaben.", "Classic Japanese gaming usage of English 'clear': beating a stage or finishing a game is クリアする (kuria suru), now also used for completing tough real-life tasks."],
["けいけんち", "keikenchi", "Erfahrungspunkte (XP)", "Experience points (XP)", "Wörtlich „Erfahrungswert“ (経験値). Aus Rollenspielen sprang der Begriff in die Alltagssprache über und beschreibt heute augenzwinkernd Lebenserfahrung in Job, Reisen oder Dating.", "Literally 'experience value' (経験値). Born in RPGs, it crossed into everyday speech to joke about real-life experience gained in work, travel, or dating."],
["たいりょく", "tairyoku", "Lebenspunkte (HP)", "Health points (HP) / stamina", "Wörtlich „Körperkraft“ (体力). In Videospielen bezeichnet es die Lebensleiste (HP), im Alltag ganz normal die eigene Ausdauer und körperliche Fitness.", "Literally 'body strength' (体力). It stands for HP bars in games and simply means physical stamina or endurance in daily life."],
["かきん", "kakin", "In-App-Kauf", "In-game purchase / microtransaction", "Ursprünglich bedeutete 課金, dass ein Anbieter Gebühren erhebt. Gamer drehten die Bedeutung um: Heute bezeichnet es Spieler, die echtes Geld ausgeben (無課金 = Free-to-Play, 重課金 = „Whale“).", "Originally 課金 meant a company levying a fee. Gamers flipped it to describe players spending real money: 無課金 (no-spend/F2P) vs. 重課金 (heavy spender)."],
["じっきょう", "jikkyou", "Let's Play / Live-Kommentar", "Live commentary / Let's Play", "Wörtlich „tatsächliche Lage“ (実況). Erst für Live-Reportagen im Sport und Fernsehen genutzt, boomt der Begriff heute als ゲーム実況 für kommentierte Gaming-Videos und Streams.", "Literally 'actual situation' (実況). Long used for live sports broadcasts, it now powers Japan’s huge ゲーム実況 (game commentary / Let’s Play) culture."],
["ばぐ", "bagu", "Bug / Programmfehler", "Bug / glitch", "Aus dem englischen „bug“ – im Japanischen wird daraus sogar das Verb バグる („verbuggt sein / abstürzen“). Jugendlich nutzt man es scherzhaft auch für Menschen, die kurz „hängen“.", "Borrowed from English 'bug', Japanese even turned it into a verb: バグる (to glitch out). Slang jokingly applies it to people having a brain freeze."],
["ちーと", "chiito", "Cheat", "Cheat / overpowered", "Über das klassische Schummeln im Spiel hinaus bedeutet チート in der Anime- und Isekai-Welt vor allem „völlig übertrieben stark“ – also Fähigkeiten, die fast wie ein Cheatcode wirken.", "Beyond actual game cheating, in anime and isekai fandom チート means absurdly overpowered — abilities so strong they feel like a cheat code."],
["はいしん", "haishin", "Livestream", "Livestream / broadcast", "Wörtlich „verteilen / aussenden“ (配信). Das Standardwort für VTuber- und Gaming-Streams (生配信 = live), Podcasts und die digitale Veröffentlichung von Medien.", "Literally 'distribute and send' (配信). The standard word for VTuber and gaming streams (生配信 when live), podcasts, and digital releases."],
["れべるあっぷ", "reberu appu", "Level-Up", "Level up", "Wasei-Eigo-Schöpfung aus dem Gaming, die längst fest im Alltag verankert ist: Ob Kochkünste, Japanisch oder Karriere – jeder Fortschritt wird gern als レベルアップ gefeiert.", "A gaming-born phrase deeply woven into daily Japanese: cooking skills, language study, or career growth can all be celebrated as a レベルアップ."],
["さぶすく", "sabusuku", "Abo-Dienst", "Subscription service", "Typische japanische 4-Mora-Abkürzung von „subscription“ (wie コンビニ oder スマホ). In Japan gibt es サブスク nicht nur für Streaming, sondern sogar für Ramen, Kaffee oder Kleidung.", "A classic 4-mora clipping of 'subscription' (like konbini or sumaho). In Japan, サブスク covers music and anime — plus ramen, coffee, and clothing plans."],
["ばずる", "bazuru", "viral gehen", "To go viral", "Gebildet aus dem englischen „buzz“ plus der japanischen Verbendung -る. Japanisch liebt solche Hybridverben: genau wie ググる (googeln) oder タピる (Bubble Tea trinken).", "Formed from English 'buzz' plus the Japanese verb ending -る. Japanese loves these playful hybrid verbs — just like ググる (to google)."],
["えんじょう", "enjou", "Shitstorm / Empörung", "Online backlash / flame war", "Wörtlich „in Flammen aufgehen“ (炎上). Eigentlich beschreibt das Kanji-Paar ein brennendes Gebäude – im Netz steht es treffend für einen Beitrag, der vor lauter Kritik „brennt“.", "Literally 'go up in flames' (炎上). Traditionally describing a fire engulfing a building, online it vividly captures a post catching fire from mass backlash."],
["いいね", "iine", "Gefällt mir / Like", "Like (social media)", "Der ganz normale Alltagssatz „Das ist ja gut!“ wurde zur offiziellen UI-Bezeichnung für den Like-Button in japanischen Apps – ein wunderbar natürlicher Ersatz für das englische „Like“.", "The casual everyday phrase 'that’s nice!' became the standard Japanese UI label for a social-media Like — naturally fitting right into conversation."],
["あいどる", "aidoru", "Idol", "Idol", "Aus dem englischen „idol“, aber in Japan eine eigene Popkultur-Welt: Fan-Chöre (コール), Leuchtstäbe (ペンライト) und Handshake-Events gehören fest zur Idol-Kultur.", "From English 'idol', yet uniquely Japanese in practice: synchronized fan chants (call), glowsticks (penlight), and handshake events define the scene."],
["すくしょ", "sukusho", "Screenshot", "Screenshot", "Kurzform von スクリーンショット – nach dem beliebten japanischen Muster, aus zwei langen Wortteilen jeweils die ersten zwei Moren zu behalten und knapp zusammenzusetzen.", "Short for スクリーンショット (screenshot), following Japan’s favorite clipping formula: keep the first two moras of each half and snap them together."],
["とうこう", "toukou", "Beitrag / Post", "Post / submission", "Wörtlich „ein Manuskript einwerfen“ (投稿). Das Wort war schon lange vor Social Media üblich – etwa für Leserbriefe an Zeitungen oder Einsendungen an Magazine.", "Literally 'drop in a manuscript' (投稿). Used long before social media for submitting letters to newspapers or stories to magazines."],
["ぐっず", "guzzu", "Merchandise", "Merchandise / fan goods", "Aus dem englischen „goods“, meint im modernen Japan aber vor allem Fan-Merchandise: Acrylständer (アクスタ), Ansteckbuttons, Schlüsselanhänger und Sammelkarten.", "Borrowed from English 'goods', in modern Japan it strongly evokes fan merch — acrylic stands, badges, keychains, and collectible cards."],
["ふぃぎゅあ", "figyua", "Sammelfigur", "Collectible figurine", "In Japan denkt man bei フィギュア fast immer an detailreiche Anime- und Gaming-Sammelfiguren (oder an Eiskunstlauf, フィギュアスケート) – kaum an Zahlen oder Körperformen.", "In Japan, フィギュア almost always evokes detailed anime/game figurines (or figure skating) rather than numbers or body shapes."],
["はまる", "hamaru", "süchtig werden / eintauchen", "To get hooked on", "Mit dem Kanji 嵌まる bedeutet es eigentlich „passgenau sitzen“ oder „in eine Grube fallen“. Im Alltag ist es das treffendste Wort dafür, einem Anime, Spiel oder Hobby völlig zu verfallen.", "Written 嵌まる, it originally meant 'to fit snugly' or 'fall into a trap'. Today it is the go-to word for getting completely hooked on an anime, game, or hobby."],
["ねっと", "netto", "Internet", "Internet", "Knappe 3-Mora-Kurzform von インターネット. Zusammensetzungen wie ネットカフェ (Internet-Café) oder ネットショッピング klingen im Alltag viel natürlicher als die Langform.", "A snappy 3-mora clipping of インターネット. Compounds like ネットカフェ (internet café) and ネットショッピング dominate casual speech."],
["ほぞん", "hozon", "Speichern", "Save (data)", "Wörtlich „bewahren / erhalten“ (保存). Software nutzt exakt dasselbe Wort wie die Lebensmittelkunde – dort heißt 保存食 „haltbare Vorratsnahrung“.", "Literally 'preserve and keep' (保存). Software uses the exact same kanji as food preservation, where 保存食 means shelf-stable emergency food."],
["きどう", "kidou", "Starten (System)", "Boot up / launch", "Zusammengesetzt aus 起 („aufstehen“) und 動 („bewegen“). Man startet damit Computer und Apps – und in Sci-Fi-Anime auch riesige Mecha-Roboter!", "Combines 起 ('rise') and 動 ('move'). It boots up PCs, launches apps, and — in sci-fi anime — powers up giant mecha!"],
["あんごう", "angou", "Verschlüsselung / Code", "Encryption / cipher", "Wörtlich „dunkle / verborgene Nummer“ (暗号). Das Wort deckt sowohl klassische Geheimcodes in Detektivgeschichten als auch moderne IT-Verschlüsselung ab.", "Literally 'dark/hidden number' (暗号). It spans everything from classic mystery-story ciphers to modern digital encryption."],
["まなーもーど", "manaamoodo", "Lautlos-Modus", "Silent mode", "Schönes Wasei-Eigo: Während man im Englischen „silent mode“ sagt, heißt es in Japan „Manier-Modus“ (マナーモード) – weil das Stummschalten in der Bahn als Frage der Höflichkeit gilt.", "Clever wasei-eigo: instead of 'silent mode', Japan calls it 'manner mode' (マナーモード), framing muted phones on trains as good etiquette."],
["きないもーど", "kinaimoodo", "Flugmodus", "Airplane mode", "Elegante Wortmischung: Das sino-japanische 機内 („im Flugzeug“) verbindet sich nahtlos mit dem englischen Lehnwort モード („Modus“).", "A neat hybrid compound pairing Sino-Japanese 機内 ('inside the aircraft') with the English loanword モード ('mode')."],
["でんぱ", "denpa", "Empfang / Signal", "Signal / reception", "Wörtlich „elektrische Welle“ (電波). Neben Handyempfang (電波が悪い) bezeichnete der Begriff im Internet-Slang früher auch besonders schräge, abgedrehte Popkultur oder „komische Wellen“.", "Literally 'electric wave' (電波). Beyond cell reception (電波が悪い), internet slang also uses it for bizarre, surreal media or 'weird vibes'."],
["けいたい", "keitai", "Handy", "Mobile phone", "Kurzform von 携帯電話 („tragbares Telefon“). Bevor Smartphones (スマホ) übernahmen, nannte man Japans hochkomplexe Klapphandys spöttisch ガラケー – „Galápagos-Keitai“.", "Short for 携帯電話 ('portable phone'). Before smartphones (sumaho), Japan’s uniquely advanced flip phones were nicknamed ガラケー ('Galápagos keitai')."],
["ぼーるぺん", "boorupen", "Kugelschreiber", "Ballpoint pen", "Gekürztes Wasei-Eigo aus „ballpoint pen“. Japanische Schreibwarenläden sind berühmt für extrem feine, geschmeidige Gel-Stifte mit 0,38- oder 0,5-mm-Spitze.", "Clipped from English 'ballpoint pen'. Japanese stationery shops are famous for ultra-smooth fine-tip gel pens down to 0.38 mm."],
["ほっちきす", "hotchikisu", "Tacker / Hefter", "Stapler", "Ein klassisches Gattungsmarkenwort: 1903 importierte Japan frühe Hefter der US-Firma „Hotchkiss“ – seitdem heißt fast jeder Tacker im Land ホッチキス.", "A classic genericized trademark: Japan imported early staplers from the US firm Hotchkiss in 1903, and the brand name stuck ever since."],
["えらー", "eraa", "Fehler", "Error", "Aus dem englischen „error“ – genutzt für Computermeldungen, Fangfehler im Baseball und umgangssprachlich auch scherzhaft für kleine „Denkaussetzer“.", "From English 'error' — covering computer alerts, baseball fielding errors, and jokingly even tiny human brain glitches."],
["じゅうでん", "juuden", "Aufladen", "Charging (battery)", "Wörtlich „mit Strom füllen“ (充電). Es gilt für Smartphone-Akkus genauso wie bildlich für Menschen, die im Urlaub wieder „ihren Akku aufladen“.", "Literally 'fill with electricity' (充電). Used for phone batteries and figuratively for people recharging their energy on vacation."],
["こうこう", "koukou", "Oberschule", "High school", "Kurzform von 高等学校 („höhere Schule“). Anders als Grund- und Mittelschule ist die Oberschule nicht verpflichtend – der Zugang läuft über Aufnahmeprüfungen und prägt unzählige Anime.", "Short for 高等学校 ('upper school'). Unlike elementary and middle school, high school isn’t mandatory — admission requires entrance exams, making it an iconic anime setting."],
["こくご", "kokugo", "Muttersprache (Schulfach)", "National language (school subject)", "Wörtlich „Landessprache“ (国語). Gemeint ist das Schulfach Japanisch für Muttersprachler – im Unterschied zu 日本語, das Japanisch als Fremdsprache bezeichnet.", "Literally 'national language' (国語). It names Japanese literature and language class for native students, distinct from 日本語 (Japanese as a foreign language)."],
["あんき", "anki", "Auswendiglernen", "Memorization / rote learning", "Wörtlich „im Stillen merken“ (暗記). Die weltweit beliebte Lernkarten-App „Anki“ für Spaced Repetition wurde direkt nach diesem japanischen Wort benannt.", "Literally 'silently remember' (暗記). The famous spaced-repetition flashcard app Anki takes its name directly from this Japanese word."],
["よしゅう", "yoshuu", "Unterrichtsvorbereitung", "Lesson preparation", "Wörtlich „vorher lernen“ (予習). Zusammen mit ふくしゅう (Nachbereitung) bildet es den klassischen japanischen Lernzyklus vor und nach jeder Stunde.", "Literally 'study in advance' (予習). Paired with ふくしゅう (review), it forms the classic Japanese study cycle before and after every class."],
["たんい", "tan'i", "Leistungspunkt / Credit", "Academic credit / unit", "Bedeutet sowohl Maßeinheit (wie Meter oder Gramm) als auch Studien-Credit. An japanischen Unis ist „単位を落とす“ (einen Credit verlieren / durchfallen) ein gefürchteter Klassiker.", "Means both measurement unit (meters, grams) and university credit. Students dread 単位を落とす ('dropping a credit' / failing a course)."],
["そつろん", "sotsuron", "Abschlussarbeit", "Graduation thesis", "Elegante Kurzform aus den ersten Kanji von 卒業 (Abschluss) und 論文 (Abhandlung). Die 卒論 ist für japanische Studierende im vierten Jahr der große Meilenstein vor dem Berufseinstieg.", "A crisp clipping of the first kanji of 卒業 (graduation) and 論文 (thesis). Writing the sotsuron is a major senior-year milestone before entering the workforce."],
["ぜみ", "zemi", "Seminar", "University seminar", "Kurzform von ゼミナール – direkt aus dem deutschen Wort „Seminar“ entlehnt! Neben アルバイト oder カルテ gehört es zu den berühmten deutschen Lehnwörtern im Japanischen.", "Short for ゼミナール — borrowed directly from German 'Seminar'! One of several academic and medical loanwords Japan adopted from German."],
["はかせ", "hakase", "Doktortitel / Doktor", "Doctorate / PhD", "Mit den Kanji 博士 („umfangreiches Wissen“) bezeichnet es den Doktortitel – aber auch liebevoll schrullige Erfinder in Anime oder Kinder, die sich mit einem Thema extrem auskennen.", "Written 博士 ('broad knowledge'), it names a PhD — and affectionately nicknames eccentric anime inventors or kids who know everything about a topic."],
["ごうかく", "goukaku", "Bestehen einer Prüfung", "Passing an exam", "Wörtlich „die Vorgabe treffen“ (合格). Bei den harten Aufnahmeprüfungen (受験) in Japan ist die Veröffentlichung der 合格-Nummern an der Tafel ein hochemotionaler Moment.", "Literally 'matching the standard' (合格). During Japan’s intense entrance exam season, seeing your number on the passing board is a deeply emotional moment."],
["りれきしょ", "rirekisho", "Lebenslauf", "Résumé / CV", "Wörtlich „Schriftstück, das den eigenen Weg nachzeichnet“ (履歴書). Traditionell nutzt man in Japan ein streng standardisiertes Formular mit Passfoto – oft sogar handschriftlich.", "Literally 'document tracing one’s footsteps' (履歴書). Traditionally submitted on a standardized template with a portrait photo — sometimes even handwritten."],
["ゆうきゅう", "yuukyuu", "bezahlter Urlaub", "Paid leave", "Kurzform von 有給休暇 („vergütete Ruhezeit“). Gesetzlich stehen Angestellten bezahlte Urlaubstage zu, doch die Bürokultur lässt viele diese Tage nicht vollständig ausschöpfen.", "Short for 有給休暇 ('paid vacation'). Workers legally accrue paid days off, though traditional office norms have historically made using all of them sensitive."],
["たいきん", "taikin", "Feierabend", "Clocking out / leaving work", "Wörtlich „den Dienst verlassen“ (退勤), als Gegenstück zu しゅっきん (Arbeitsantritt). Viele japanische Firmen protokollieren beide Zeiten sekundengenau per IC-Karte.", "Literally 'leaving duty' (退勤), paired with しゅっきん (clocking in). Many Japanese offices log both timestamps precisely with IC cards or timeclocks."],
["しめきり", "shimekiri", "Frist / Deadline", "Deadline", "Wörtlich „zuschnüren und abschneiden“ (締め切り). Früher bezeichnete es das Schließen von Toren oder Schaltern – heute zittern vor allem Manga-Zeichner vor der nächsten 締め切り!", "Literally 'tighten and cut' (締め切り). Once used for closing gates or ticket windows, today it is the dreaded deadline of office workers and manga artists alike."],
["ぎじろく", "gijiroku", "Protokoll", "Meeting minutes", "Wörtlich „Aufzeichnung der Verhandlungsdinge“ (議事録). Das Schreiben präziser Protokolle gehört in vielen japanischen Büros zu den typischen Aufgaben für Berufseinsteiger.", "Literally 'record of discussed matters' (議事録). Writing crisp meeting minutes is a classic rite of passage for new hires in Japanese companies."],
["てんしょく", "tenshoku", "Jobwechsel", "Career change / job switch", "Wörtlich „Arbeit verlagern“ (転職). Einst im Zeitalter der lebenslangen Anstellung unüblich, ist es heute normal – spannend ist das Homophon 天職 („Berufung vom Himmel“)!", "Literally 'shifting jobs' (転職). Once rare during Japan’s lifetime-employment era, it is now common — and shares its sound with 天職 ('heavenly calling / vocation')!"],
["みつもり", "mitsumori", "Kostenvoranschlag", "Cost estimate / quote", "Wörtlich „ansehen und anhäufen“ (見積もり). Im japanischen Geschäftsleben (B2B) läuft fast nichts ohne ein förmliches 見積もり vor der eigentlichen Bestellung.", "Literally 'look and pile up' (見積もり). In Japanese business culture, a formal written quote almost always precedes any purchase order."],
["ひらがな", "hiragana", "Hiragana", "Hiragana", "Wörtlich „gewöhnliche, glatte Leihzeichen“ (平仮名). Sie entstanden in der Heian-Zeit aus kursiv vereinfachten Kanji und prägten frühe Meisterwerke von Hofdamen wie Murasaki Shikibu.", "Literally 'ordinary borrowed names' (平仮名). Evolved from cursive kanji in the Heian period, they powered classics written by court women like Murasaki Shikibu."],
["かたかな", "katakana", "Katakana", "Katakana", "Wörtlich „stückhafte Leihzeichen“ (片仮名). Buddhistische Mönche formten sie aus einzelnen Teilen komplexer Kanji, um klassische Texte schnell mit Lesehilfen zu versehen.", "Literally 'fragmentary borrowed names' (片仮名). Buddhist monks carved them from single pieces of kanji as quick pronunciation notes in classical texts."],
["ろーまじ", "roomaji", "Romaji", "Romaji (Latin script)", "Wörtlich „römische Schriftzeichen“ (ローマ字). In Japan nutzt man sie auf Tastaturen, Bahnhofsschildern und für internationale Namen – meist in der Hepburn-Umschrift.", "Literally 'Roman letters' (ローマ字). Used on keyboards, train signs, and international names across Japan — most often following the Hepburn system."],
["けいご", "keigo", "Höflichkeitssprache", "Honorific language (keigo)", "Wörtlich „Respektsprache“ (敬語). Sie gliedert sich in drei Ebenen: ていねいご (höflich), そんけいご (erhöht das Gegenüber) und けんじょうご (macht sich selbst bescheiden).", "Literally 'respect language' (敬語). It splits into three tiers: teineigo (polite), sonkeigo (respectful/exalting), and kenjougo (humbling yourself)."],
["あくせんと", "akusento", "Akzent", "Pitch accent", "Anders als Deutsch oder Englisch nutzt das Japanische keinen Druckakzent, sondern einen Tonhöhenakzent (Pitch Accent). Er trennt Homophone wie „ame“ (Regen vs. Bonbon).", "Unlike German or English stress, Japanese uses pitch accent (high vs. low tone), which tells apart homophones like 'ame' (rain vs. candy)."],
["あいまい", "aimai", "mehrdeutig / unklar", "Ambiguous / vague", "Ein zentraler Begriff in der japanischen Kommunikation (曖昧): Bewusst vage oder indirekte Formulierungen wahren Harmonie und mildern direkte Ablehnungen ab.", "A key concept in Japanese communication (曖昧): deliberate indirectness softens refusals and helps preserve social harmony."],
["はつおん", "hatsuon", "Aussprache", "Pronunciation", "Wörtlich „Laut aussenden“ (発音). Spannende Parallele: Das ähnlich klingende Wort 撥音 (ebenfalls „hatsuon“) ist der Fachbegriff für den Nasallaut ん!", "Literally 'emit sound' (発音). Fun twin word: the homophone 撥音 (also read hatsuon) is the linguistic term for the nasal mora ん!"],
["ごい", "goi", "Wortschatz", "Vocabulary", "Wörtlich „Wortsammlung“ (語彙). Der japanische Wortschatz hat drei Schichten: heimisches Wago (和語), sino-japanisches Kango (漢語) und moderne Lehnwörter Gairaigo (外来語).", "Literally 'word collection' (語彙). Japanese vocabulary runs on three distinct layers: native wago (和語), Sino-Japanese kango (漢語), and loanwords gairaigo (外来語)."],
["たんか", "tanka", "Tanka-Gedicht", "Tanka poem", "Wörtlich „kurzes Lied“ (短歌). Mit seinem 5–7–5–7–7-Moren-Schema ist es sogar älter als das Haiku und seit über 1.300 Jahren ein Herzstück japanischer Lyrik.", "Literally 'short song' (短歌). Built on a 5–7–5–7–7 mora pattern, tanka is even older than haiku and has thrived for over 1,300 years."],
["ずいひつ", "zuihitsu", "Essay", "Essay (zuihitsu)", "Wörtlich „dem Pinsel folgend“ (随筆). Eine urjapanische Literaturform freier Betrachtungen – berühmt geworden schon um das Jahr 1002 durch Sei Shōnagons „Kopfkissenbuch“.", "Literally 'following the brush' (随筆). A distinctly Japanese genre of free-flowing essays, popularized around 1002 CE by Sei Shōnagon’s The Pillow Book."],
["ほんやくか", "honyakuka", "Übersetzer/in", "Translator", "Das Kanji 翻 bedeutet „umwenden“ (wie ein Vogel, der die Flügel dreht). 翻訳家 bezeichnet schriftliche Übersetzer – mündliche Dolmetscher heißen つうやく (通訳).", "The kanji 翻 means 'to flip over' (like turning wings). 翻訳家 refers specifically to written translators, while live interpreters are つうやく (通訳)."],
["どういたしまして", "douitashimashite", "Gern geschehen", "you're welcome", "Wörtlich „was habe ich schon getan?“. Es ist die klassische Lehrbuch-Antwort auf Danke – im lockeren Alltag hört man allerdings oft lieber いいえ („ach, nicht doch“).", "Literally “what did I do?” It is the textbook reply to thank-you, though casual speech often prefers a modest いいえ (“not at all”)."],
["もうしわけありません", "moushiwake arimasen", "Es tut mir aufrichtig leid", "I sincerely apologize", "Wörtlich „ich habe keine Entschuldigung / Erklärung vorzubringen“ (申し訳ありません) – eine der tiefsten und formellsten Entschuldigungen im japanischen Alltag und Berufsleben.", "Literally “I have no excuse to offer” (申し訳ありません) — one of the most sincere and formal apologies used in daily and business Japanese."],
["けっこうです", "kekkou desu", "Nein danke / Das ist wunderbar", "no thank you / that's splendid", "Hier entscheidet allein der Tonfall: Mit leicht steigender, herzlicher Stimme heißt es „Ausgezeichnet!“, mit ruhiger Abwehr dagegen höflich „Nein danke, mir reicht es“.", "Tone is everything: said warmly, it means “Splendid / wonderful!”; said with a gentle decline, it politely means “No thank you, I’m all set.”"],
["おみやげ", "omiyage", "Mitbringsel / Souvenir", "souvenir / local gift", "Wörtlich „Produkt der Erde“ (お土産). Von jeder Reise hübsch verpackte regionale Snacks für Kollegen und Familie mitzubringen, gehört in Japan fest zur Etikette.", "Literally \"product of the land\" (お土産). Bringing back neatly boxed regional snacks for coworkers, friends, and family is an essential Japanese travel custom."],
["りょうがえ", "ryougae", "Geldwechsel", "currency exchange", "Wörtlich „beide (Münzen) tauschen“ (両替). Der Begriff geht auf Edo-zeitliche Geldwechsler (Ryōgaeya) zurück, die Gold-, Silber- und Kupfermünzen umtauschten.", "Literally \"exchanging both\" (両替). The term dates back to Edo-period money changers (ryogaeya) who converted gold, silver, and copper coins."],
["ひきわけ", "hikiwake", "Unentschieden", "Draw / tie", "Wörtlich „auseinanderziehen“ (引き分け). Das Bild stammt aus dem Sumō und traditionellen Kampfsport, wenn der Schiedsrichter zwei gleich starke Kämpfer voneinander trennt.", "Literally 'pull apart' (引き分け). The image comes from sumō and martial arts, when a referee physically separates two evenly matched fighters."],
["がくしょく", "gakushoku", "Mensa", "University cafeteria", "Kurzform von 学生食堂 (Studenten-Speisesaal). Japanische Mensen sind legendär für riesige, günstige Portionen (oft 300–600 Yen) und stehen häufig sogar Besuchern offen.", "Short for 学生食堂 ('student dining hall'). Japanese campus cafeterias are famous for hearty, low-cost meals (often ¥300–600) and often welcome visitors."],
["ばいと", "baito", "Nebenjob", "Part-time job", "Kurzform von アルバイト – direkt aus dem deutschen „Arbeit“ übernommen! Anders als im Deutschen meint es in Japan aber fast ausschließlich einen Neben- oder Studierendenjob.", "Clipped from アルバイト — borrowed from German 'Arbeit'! Unlike in German, in Japan it almost always means a part-time or student job."],
["ないてい", "naitei", "Jobzusage", "Tentative job offer", "Wörtlich „innere Festlegung“ (内定). Im japanischen Bewerbungssystem (就活) bekommen Studierende ihre Jobzusage oft schon Monate vor dem Abschluss für den gemeinsamen Start im April.", "Literally 'internal decision' (内定). Under Japan’s synchronized hiring system, students often receive job offers months before graduation for an April start."],
["しんちょく", "shinchoku", "Fortschritt", "Progress (project)", "Ein Dauerbrenner im japanischen IT- und Büroalltag: Die höfliche Frage „進捗どうですか？“ („Wie ist der Fortschritt?“) wurde sogar zu einem bekannten Internet-Meme.", "A staple of Japanese tech and office life: the polite check-in '進捗どうですか？' ('How’s progress?') even became a relatable meme."],
["ぶれすと", "buresuto", "Brainstorming", "Brainstorming", "Kurzform von ブレインストーミング – wieder nach dem kompakten japanischen Muster aus jeweils zwei Moren beider Wortteile zusammengesetzt.", "Clipped from ブレインストーミング (brainstorming), following Japanese’s snappy habit of merging two moras from each half."]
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
 return `<section id="factOfDayCard" class="card"><div class="row"><b style="font-size:15px">${L('💡 Fakt des Tages','💡 Fact of the Day')}</b><span class="pill">${f.idx+1}/${f.total}</span></div><div style="text-align:center;margin:8px 0 6px"><span lang="ja" style="font-size:24px;font-weight:800">${esc(f.jp)}</span>${state.romaji?` <span class="muted" style="font-size:13px">(${esc(f.rom)})</span>`:''}<div style="font-weight:700;font-size:14.5px;margin-top:2px">${esc(isEn()?f.en:f.de)}</div></div><p style="margin:6px 0 10px;font-size:14px;line-height:1.5">${esc(isEn()?f.factEn:f.factDe)}</p><div style="display:grid;grid-template-columns:${f.key?'1fr 1fr 1fr':'1fr 1fr'};gap:6px"><button id="factSpeak" type="button" class="btn secondary" style="font-size:13px;padding:8px 6px">${L('🔊 Anhören','🔊 Listen')}</button>${f.key?`<button id="factBm" type="button" class="btn ${bm?'':'secondary'}" style="font-size:13px;padding:8px 6px" aria-pressed="${bm}">${bm?L('⭐ Gemerkt','⭐ Saved'):L('☆ Merken','☆ Save')}</button>`:''}<button id="factNext" type="button" class="btn secondary" style="font-size:13px;padding:8px 6px">${L('🔀 Nächster','🔀 Next')}</button></div></section>`;
}
// Punkt 97: Klassischer Karteikarten-Modus (Flip & Swipe, mit SRS-Anbindung)
let fcState=null;
function fcSources(){const base=[['due',L('Fällige (SRS)','Due (SRS)')],['bm',L('Gemerkt','Saved')],['A1','A1 (N5)'],['A2','A2 (N4)'],['B1','B1 (N3)'],['B2','B2 (N2)'],['mix','Mix']];for(const d of (state.customDecks||[])){if(d.keys&&d.keys.length)base.push(['deck:'+d.id,'📁 '+d.name])}return base}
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
  view.innerHTML=`${subBackBtn('review','Üben')}<section class="card"><h2>${L('🃏 Karteikarten','🃏 Flashcards')}</h2>${pills}<p class="empty">${L('Keine Karten in dieser Auswahl vorhanden. Wähle eine andere Quelle oben.','No cards in this selection. Pick another source above.')}</p></section>`;
  bindCommon();return;
 }
 if(f.pos>=f.pairs.length){
  view.innerHTML=`${subBackBtn('review','Üben')}<section class="card hero" style="text-align:center"><h2>${L('🎉 Stapel geschafft!','🎉 Deck complete!')}</h2><div class="stats"><div class="stat"><strong>${f.known}</strong><small>${L('Gewusst','Good')}</small></div><div class="stat"><strong>${f.again}</strong><small>${L('Nochmal','Again')}</small></div><div class="stat"><strong>+${f.known*5}</strong><small>XP</small></div></div><button id="fcRestart" type="button" class="btn wide">${L('Neuer Stapel','New deck')}</button></section>`;
  bindCommon();$('#fcRestart').onclick=()=>startFlashcards(f.source);return;
 }
 const pair=f.pairs[f.pos],u=pair.unit,idx=pair.index,item=u.items[idx],key=itemId(u,idx),lvl=wordLevel(u,idx),bm=isBookmarked(key);
 const surface=lvl==='B2'?b2KanjiSurface(item):item[0];
 const ex=getExample(key);
 view.innerHTML=`${subBackBtn('review','Üben')}<section class="card"><div class="row"><h2 style="margin:0">${L('🃏 Karteikarten','🃏 Flashcards')}</h2><span class="muted">${f.pos+1}/${f.pairs.length}</span></div>${pills}${progress(f.pos,f.pairs.length)}<div class="fc-stage"><div id="fcCard" class="fc-card${f.flipped?' flipped':''}" role="button" tabindex="0" aria-label="${L('Karte umdrehen','Flip card')}"><div class="fc-face fc-front"><span class="pill" style="margin-bottom:8px">${u.icon} ${esc(levelWithJlpt(lvl))}</span><div class="question" lang="ja" style="margin:8px 0">${esc(surface)}</div><small class="muted">${L('Antippen zum Umdrehen','Tap to flip')}</small></div><div class="fc-face fc-back"><div style="font-size:24px;font-weight:800;margin-bottom:6px">${esc(wordMeaning(u,idx))}</div><div class="muted" style="margin-bottom:6px">${esc(wordRomaji(u,idx))}</div>${lvl==='B2'?`<div style="margin-bottom:6px" lang="ja">${b2KanjiRubyHtml(item)}</div>`:(lvl==='B1'&&state.kanjiHelp?kanjiWordHelp(u,idx):'')}${ex?`<div style="font-size:13px;margin-top:6px"><b lang="ja">${esc(ex[0])}</b><br><small class="muted">${esc(ex[1])}</small></div>`:''}</div></div></div><div class="row" style="gap:8px;margin-top:10px"><button id="fcSpeak" type="button" class="btn secondary" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="fcBm" type="button" class="btn ${bm?'':'secondary'}" style="flex:1" aria-pressed="${bm}">${bm?L('⭐ Gemerkt','⭐ Saved'):L('☆ Merken','☆ Save')}</button><button id="fcEdit" type="button" class="btn secondary" aria-label="${L('Übersetzung korrigieren','Edit translation')}">✏️</button></div><button id="fcFlip" type="button" class="btn secondary wide" style="margin-top:10px">${f.flipped?L('↺ Vorderseite','↺ Front'):L('↻ Antwort zeigen','↻ Show answer')}</button><div class="grid" style="margin-top:10px"><button id="fcAgain" type="button" class="btn danger">${L('🔁 Nochmal','🔁 Again')}</button><button id="fcHard" type="button" class="btn secondary">${L('😓 Schwer (+3 XP)','😓 Hard (+3 XP)')}</button><button id="fcGood" type="button" class="btn">${L('✅ Gut (+5 XP)','✅ Good (+5 XP)')}</button><button id="fcEasy" type="button" class="btn">${L('⚡ Einfach (+7 XP)','⚡ Easy (+7 XP)')}</button></div><p class="muted" style="font-size:12px;text-align:center;margin:10px 0 0">${L('Tipp: Wische nach links (Nochmal) oder rechts (Gut).','Tip: Swipe left (Again) or right (Good).')}</p></section>`;
 bindCommon();
 const toggleFlip=()=>{f.flipped=!f.flipped;const c=$('#fcCard');if(c)c.classList.toggle('flipped',f.flipped);const fb=$('#fcFlip');if(fb)fb.textContent=f.flipped?L('↺ Vorderseite','↺ Front'):L('↻ Antwort zeigen','↻ Show answer')};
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
 {jp:'げつようび',rom:'getsuyoubi',de:'Montag',en:'Monday',abbr:['mo','mon','montag','monday']},
 {jp:'かようび',rom:'kayoubi',de:'Dienstag',en:'Tuesday',abbr:['di','tue','tues','dienstag','tuesday']},
 {jp:'すいようび',rom:'suiyoubi',de:'Mittwoch',en:'Wednesday',abbr:['mi','wed','mittwoch','wednesday']},
 {jp:'もくようび',rom:'mokuyoubi',de:'Donnerstag',en:'Thursday',abbr:['do','thu','thur','thurs','donnerstag','thursday']},
 {jp:'きんようび',rom:'kinyoubi',de:'Freitag',en:'Friday',abbr:['fr','fri','freitag','friday']},
 {jp:'どようび',rom:'doyoubi',de:'Samstag',en:'Saturday',abbr:['sa','sat','samstag','saturday']},
 {jp:'にちようび',rom:'nichiyoubi',de:'Sonntag',en:'Sunday',abbr:['so','sun','sonntag','sunday']}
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
 が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',
 だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',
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
  return{kind:'yen',label:L('Preis (Yen)','Price (Yen)'),kana:jpIntToKana(val)+'えん',answer:String(val),display:val.toLocaleString(isEn()?'en-US':'de-DE')+' ¥',placeholder:L('z. B. 1250','e.g. 1250')};
 }
 if(kind==='big'){
  const bigPool=[10000,12000,15000,20000,25000,30000,35000,48000,50000,65000,80000,100000,120000,150000,200000,300000,500000,750000,1000000];
  const val=Math.random()<0.65?bigPool[Math.floor(Math.random()*bigPool.length)]:(Math.floor(Math.random()*49)+1)*10000+(Math.random()<0.5?Math.floor(Math.random()*9+1)*1000:0);
  return{kind:'big',label:L('Große Zahl (まん)','Big Number (まん)'),kana:jpIntToKana(val),answer:String(val),display:val.toLocaleString(isEn()?'en-US':'de-DE'),placeholder:L('z. B. 35000','e.g. 35000')};
 }
 if(kind==='weekday'){
  const wd=_JP_WEEKDAYS[Math.floor(Math.random()*_JP_WEEKDAYS.length)];
  return{kind:'weekday',label:L('Wochentag','Weekday'),kana:wd.jp,answer:wd.abbr[0],display:isEn()?wd.en:wd.de,placeholder:L('z. B. Montag oder mo','e.g. Monday or mon')};
 }
 if(kind==='time'){
  const h=Math.floor(Math.random()*12)+1,mins=[0,5,10,15,20,25,30,35,40,45,50,55];
  const m=mins[Math.floor(Math.random()*mins.length)];
  const mm=String(m).padStart(2,'0');
  return{kind:'time',label:L('Uhrzeit','Time'),kana:jpHourKana(h)+jpMinKana(m),answer:`${h}:${mm}`,display:`${h}:${mm}`,placeholder:L('z. B. 4:30','e.g. 4:30')};
 }
 const month=Math.floor(Math.random()*12)+1,maxD=month===2?28:([4,6,9,11].includes(month)?30:31);
 const specDays=Object.keys(_JP_DAY_SPEC).map(Number).filter(x=>x<=maxD);
 const day=Math.random()<0.5?specDays[Math.floor(Math.random()*specDays.length)]:Math.floor(Math.random()*maxD)+1;
 return{kind:'date',label:L('Datum (Tag.Monat)','Date (Day.Month)'),kana:jpDateKana(day,month),answer:`${day}.${month}`,display:`${day}.${month}.`,placeholder:L('z. B. 5.3','e.g. 5.3')};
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
 const modes=[['mix',L('Gemischt','Mixed')],['yen',L('Preise ¥','Prices ¥')],['big',L('Große Zahlen','Big # (まん)')],['time',L('Uhrzeiten','Time')],['date',L('Daten','Dates')],['weekday',L('Wochentage','Weekdays')]];
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">${L('💴 Zahlen-Hörtrainer','💴 Numbers Listening')}</h2><span class="pill">✅ ${n.score} · 🔥 ${n.streak}</span></div><p class="muted" style="margin:4px 0 8px">${L('Endlos-Generator für Preise (Yen), große Zahlen (まん), Uhrzeiten, Daten &amp; Wochentage auf reinem Kana.','Endless drill for Yen prices, big numbers (まん), times, dates &amp; weekdays in pure Kana.')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${modes.map(([v,l])=>`<button type="button" class="btn ${n.mode===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-nl-mode="${v}">${esc(l)}</button>`).join('')}</div><div class="feedback" style="text-align:center"><span class="pill">${esc(t.label)}</span><div class="row" style="gap:8px;margin-top:12px"><button id="nlPlay" type="button" class="btn" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="nlSlow" type="button" class="btn secondary" style="flex:1">${L('🐢 Langsam','🐢 Slow')}</button></div><button id="nlHint" type="button" class="btn secondary wide" style="margin-top:8px">${n.showHint?L('👁 Kana verbergen','👁 Hide Kana'):L('👁 Kana zeigen','👁 Show Kana')}</button>${n.showHint||n.checked?`<div lang="ja" style="font-size:22px;font-weight:700;margin-top:10px">${esc(t.kana)}</div>${state.romaji?`<small class="muted">${esc(hiraganaToRomaji(t.kana))}</small>`:''}`:''}</div><input id="nlInput" type="text" inputmode="${t.kind==='weekday'?'text':'decimal'}" value="${esc(n.input)}" placeholder="${esc(t.placeholder)}" style="width:100%;padding:13px 14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:var(--text);font-size:18px;text-align:center;margin:8px 0"${n.checked?' disabled':''}>${n.checked?`<div class="feedback" role="status">${n.ok?L('✅ Richtig! +5 XP','✅ Correct! +5 XP'):L('💡 Richtig wäre: ','💡 Correct answer: ')+'<b>'+esc(t.display)+'</b>'}<br><small lang="ja">${esc(t.kana)}</small></div><button id="nlNext" type="button" class="btn wide">${L('Nächste →','Next →')}</button>`:`<button id="nlCheck" type="button" class="btn wide">${L('Prüfen','Check')}</button>`}</section>`;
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
 ['s_v1','vending','つめた〜い','tsumetai','Eiskalt (Getränkeautomat)','Ice cold (vending machine)','Blaues Band am japanischen Getränkeautomaten.','Blue label on Japanese vending machines.'],
 ['s_v2','vending','あったか〜い','attakai','Warm / Heiß (Automat)','Hot / Warm (vending machine)','Rotes Band am Automaten (z. B. heißer Tee oder Kaffee).','Red label on vending machines (e.g. hot tea or coffee).'],
 ['s_v3','vending','うりきれ','urikire','Ausverkauft','Sold out','Leuchtet rot, wenn ein Getränk leer ist.','Lights up red when a drink is sold out.'],
 ['s_v4','vending','おつり','otsuri','Wechselgeld','Change','Fach für zurückgegebenes Münzgeld.','Slot where coin change comes out.'],
 ['s_v5','vending','コーヒー','koohii','Kaffee','Coffee','Katakana-Klassiker auf fast jedem Automaten.','Katakana classic on nearly every vending machine.'],
 ['s_v6','vending','おちゃ','ocha','Grüner Tee','Green tea','Meist zuckerfrei (むとう).','Usually unsweetened (むとう).'],
 ['s_v7','vending','コーラ','koora','Cola','Cola','Englisches Lehnwort in Katakana.','English loanword in Katakana.'],
 ['s_v8','vending','おみず','omizu','Wasser','Water','Mineralwasser – oft günstigste Option.','Mineral water — often the cheapest option.'],
 ['s_v9','vending','サイダー','saidaa','Limonade / Sprudel','Lemon-lime soda','In Japan ist „Cider“ eine süße Sprudel-Limo ohne Alkohol.','In Japan, "Cider" is a sweet non-alcoholic fizzy drink.'],
 ['s_m1','menu','ラーメン','raamen','Ramen (Nudelsuppe)','Ramen (noodle soup)','Steht oft vertikal auf roten Noren-Vorhängen.','Often written vertically on red noren curtains.'],
 ['s_m2','menu','うどん','udon','Udon (dicke Weizennudeln)','Udon (thick wheat noodles)','Milde Brühe, beliebt für schnelles Essen.','Mild broth, popular for a quick meal.'],
 ['s_m3','menu','ぎょうざ','gyouza','Gyoza (Teigtaschen)','Gyoza (dumplings)','Oft als Beilage zu Ramen bestellt.','Frequently ordered alongside ramen.'],
 ['s_m4','menu','チャーハン','chaahan','Gebratener Reis','Fried rice','Wird oft mit „はん“ als halbe Portion angeboten.','Often offered as a half portion (はんチャーハン).'],
 ['s_m5','menu','カレーライス','karee raisu','Curry mit Reis','Curry rice','Beliebtes mildes japanisches Alltagsgericht.','Beloved mild Japanese comfort dish.'],
 ['s_m6','menu','ていしょく','teishoku','Tagesmenü / Set','Set meal','Hauptgericht + Reis + Misosuppe + Beilagen.','Main dish + rice + miso soup + sides.'],
 ['s_m7','menu','おかいけい','okaikei','Rechnung / Bezahlen','The bill / Check','Beim Verlassen einfach „おかいけい おねがいします“.','Say "okaikei onegaishimasu" when ready to pay.'],
 ['s_m8','menu','おすすめ','osusume','Empfehlung des Hauses','Recommended / Special','Typischer Blickfang auf Speisekarten.','Common highlight tag on menus.'],
 ['s_m9','menu','からい','karai','Scharf / Pikant','Spicy','Gut zu wissen beim Bestellen!','Good to spot before ordering!'],
 ['s_st1','station','でぐち','deguchi','Ausgang','Exit','Meist gelb ausgeschildert mit Ausgangsnummern.','Usually yellow signs with exit numbers.'],
 ['s_st2','station','いりぐち','iriguchi','Eingang','Entrance','Hauptzugang zum Bahnhof oder Geschäft.','Main entrance to a station or shop.'],
 ['s_st3','station','のりかえ','norikae','Umsteigen','Transfer','Zeigt den Weg zu anderen Zuglinien.','Points toward connecting train lines.'],
 ['s_st4','station','きっぷ','kippu','Fahrkarte','Ticket','Für Fahrkartenautomaten (きっぷうりば).','Used at ticket machines (きっぷうりば).'],
 ['s_st5','station','かいさつ','kaisatsu','Fahrkartensperre','Ticket gate','Hier tippt man die IC-Karte (Suica/Pasmo) an.','Where you tap your IC card (Suica/Pasmo).'],
 ['s_st6','station','エレベーター','erebeetaa','Aufzug','Elevator','Praktisch mit Koffer oder Kinderwagen.','Handy with luggage or strollers.'],
 ['s_st7','station','トイレ','toire','Toilette','Restroom','Standard-Katakana an jedem Bahnhof.','Standard Katakana in every station.'],
 ['s_st8','station','コインロッカー','koin rokkaa','Schließfach','Coin locker','Gepäckaufbewahrung direkt im Bahnhof.','Luggage storage inside the station.'],
 ['s_st9','station','ちかてつ','chikatetsu','U-Bahn','Subway','Schnellstes Verkehrsmittel in Großstädten.','Fastest transit option in big cities.'],
 ['s_sh1','shop','セール','seeru','Sale / Ausverkauf','Sale','Häufig rot hinterlegt in Schaufenstern.','Often shown in red inside shop windows.'],
 ['s_sh2','shop','コンビニ','konbini','Convenience Store','Convenience store','Kurzform von コンビニエンスストア.','Short for コンビニエンスストア.'],
 ['s_sh3','shop','レジ','reji','Kasse','Register / Checkout','Von englisch „register“.','From English "register".'],
 ['s_sh4','shop','カード','kaado','Kartenzahlung / Karte','Card','Für Kredit- oder IC-Karten.','For credit or IC cards.'],
 ['s_sh5','shop','ふくろ','fukuro','Tüte / Beutel','Bag','An der Kasse hört man oft „ふくろは いりますか？“.','Cashiers often ask "fukuro wa irimasu ka?".'],
 ['s_sh6','shop','おす','osu','Drücken (Tür)','Push (door)','Gegenstück zu ひく (Ziehen).','Opposite of ひく (Pull).'],
 ['s_sh7','shop','ひく','hiku','Ziehen (Tür)','Pull (door)','Gegenstück zu おす (Drücken).','Opposite of おす (Push).'],
 ['s_sh8','shop','えいぎょうちゅう','eigyouchuu','Geöffnet','Open','Hängt außen am Laden, wenn offen ist.','Displayed outside while the shop is open.'],
 ['s_sh9','shop','じゅんびちゅう','junbichuu','In Vorbereitung / Geschlossen','Preparing / Closed','Steht oft zwischen Mittags- und Abendbetrieb.','Often posted between lunch and dinner hours.']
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
 const cats=[['all',L('Alle','All')],['menu',L('Menü','Menu')],['vending',L('Automat','Vending')],['station',L('Bahnhof','Station')],['shop',L('Laden','Shop')]];
 const catLbl={vending:L('Automat','Vending'),menu:L('Speisekarte','Menu'),station:L('Bahnhof','Station'),shop:L('Laden','Shop')};
 const doneCount=Object.keys(state.signsDone||{}).filter(k=>state.signsDone[k]).length;
 const ans=mean(cur),ok=s.selected===ans;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">${L('🪧 Schilder &amp; Speisekarten','🪧 Signs &amp; Menus')}</h2><span class="pill">✅ ${doneCount}/${JP_SIGNS.length}</span></div><p class="muted" style="margin:4px 0 8px">${L('Erkenne echte Alltags-Schilder, Automaten &amp; Menüs (horizontal oder vertikal geschrieben).','Recognize real everyday signs, vending machines &amp; menus (horizontal or vertical).')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${cats.map(([v,l])=>`<button type="button" class="btn ${signFilter===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-sg-cat="${v}">${esc(l)}</button>`).join('')}<button type="button" id="sgVert" class="btn ${signVert?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" aria-pressed="${signVert}">↕ ${L('Vertikal','Vertical')}</button></div><div class="jp-sign-stage"><div class="jp-sign-card jp-sign-${cur[1]}${signVert?' jp-sign-vert':''}" lang="ja"><span class="jp-sign-badge">${esc(catLbl[cur[1]]||cur[1])}</span>${esc(cur[2])}</div></div><div style="text-align:center;margin-bottom:10px"><button id="sgSpeak" type="button" class="btn secondary" style="min-height:36px;padding:5px 14px">${L('🔊 Vorlesen','🔊 Listen')}</button></div><div class="answers">${s.options.map((opt,i)=>`<button type="button" class="answer ${s.selected!==null?(opt===ans?'correct':opt===s.selected?'wrong':''):''}" data-sg-ans="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status">${ok?L('✅ Richtig! +5 XP','✅ Correct! +5 XP'):L('💡 Richtig wäre: ','💡 Correct answer: ')+'<b>'+esc(ans)+'</b>'}<br><small><b>${esc(cur[3])}</b> · ${esc(tip)}</small></div><button id="sgNext" type="button" class="btn wide">${L('Nächstes Schild →','Next sign →')}</button>`:''}</section>`;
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
 {id:'konbini',icon:'🏪',title:'Im Konbini',level:'A1',desc:'Einkaufen, Tüte & Bezahlen',steps:[
  {npc:'いらっしゃいませ！',de:'Willkommen!',opts:['こんにちは。','おやすみなさい。','さようなら。'],ok:0,reply:'おかいものですか？'},
  {npc:'おべんとうは あたためますか？',de:'Soll ich das Bento aufwärmen?',opts:['はい、おねがいします。','えきは どこですか。','あしたは あめです。'],ok:0,reply:'わかりました。あたためますね。'},
  {npc:'ふくろは いりますか？',de:'Brauchen Sie eine Tüte?',opts:['いいえ、だいじょうぶです。','ねこが います。','にほんごを よみます。'],ok:0,reply:'かしこまりました。'},
  {npc:'おかいけいは ろっぴゃくえんです。',de:'Das macht 600 Yen.',opts:['かーどで おねがいします。','おなまえは なんですか。','あついですね。'],ok:0,reply:'ありがとうございます！'}
 ]},
 {id:'ramen',icon:'🍜',title:'Im Ramen-Laden',level:'A1',desc:'Platz, Bestellung & Wasser',steps:[
  {npc:'いらっしゃいませ。なんめいさまですか？',de:'Willkommen. Wie viele Personen sind Sie?',opts:['ひとりです。','みぎです。','きっぷです。'],ok:0,reply:'かうんたーへ どうぞ！'},
  {npc:'ごちゅうもんは おきまりですか？',de:'Haben Sie sich schon entschieden?',opts:['らーめんを ひとつ ください。','でんしゃに のります。','いえに かえります。'],ok:0,reply:'はい、らーめん ひとつですね。'},
  {npc:'からさは どうしますか？',de:'Wie scharf soll es sein?',opts:['ふつうで おねがいします。','いぬが すきです。','げんきです。'],ok:0,reply:'わかりました。しょうしょう おまちください。'},
  {npc:'おまちどおさま。らーめんです！',de:'Danke fürs Warten. Hier ist Ihr Ramen!',opts:['いただきます！','おつかれさまです！','おやすみなさい！'],ok:0,reply:'ごゆっくり どうぞ。'}
 ]},
 {id:'station',icon:'🚆',title:'Am Bahnhof',level:'A2',desc:'Ticket, Gleis & Umsteigen',steps:[
  {npc:'なにか おこまりですか？',de:'Kann ich Ihnen irgendwie helfen?',opts:['しんじゅくへの きっぷを かいたいです。','あさごはんを たべました。','きょうは さむいです。'],ok:0,reply:'じどうはんばいきで かえますよ。'},
  {npc:'どの でんしゃに のりますか？',de:'Welchen Zug möchten Sie nehmen?',opts:['いちばん はやい でんしゃです。','おちゃを のみます。','ほんを よみます。'],ok:0,reply:'それなら かいそくが いいですよ。'},
  {npc:'ホームは にばんせんです。',de:'Das Gleis ist Bahnsteig Nummer 2.',opts:['にばんせんは どこですか？','これは いくらですか？','りんごが あります。'],ok:0,reply:'みぎの かいだんを あがって ください。'},
  {npc:'きをつけて いってらっしゃい！',de:'Gute Fahrt und passen Sie auf sich auf!',opts:['ありがとう ございます！','すみません、おそいです。','また あした ねます。'],ok:0,reply:'よい たびを！'}
 ]},
 {id:'cafe',icon:'☕',title:'Im Café',level:'A1',desc:'Getränk, Größe & Mitnehmen',steps:[
  {npc:'いらっしゃいませ。なにに しますか？',de:'Willkommen. Was darf es sein?',opts:['こーひーを ください。','くるまを かいます。','がっこうへ いきます。'],ok:0,reply:'あたたかいのと つめたいの、どちらに しますか？'},
  {npc:'さいずは どうしますか？',de:'Welche Größe möchten Sie?',opts:['ちいさいので おねがいします。','はちじに おきます。','ともだちが きます。'],ok:0,reply:'はい、Sさいずですね。'},
  {npc:'こちらで おめしあがりですか？',de:'Für hier oder zum Mitnehmen?',opts:['もちかえりで おねがいします。','にほんから きました。','うみは ひろいです。'],ok:0,reply:'かしこまりました。'},
  {npc:'おまたせしました！どうぞ。',de:'Danke fürs Warten! Bitte sehr.',opts:['ありがとう ございます。','わかりません。','おなかが すきました。'],ok:0,reply:'また おこしください！'}
 ]},
 {id:'hotel',icon:'🏨',title:'Hotel Check-in',level:'A2',desc:'Reservierung, Frühstück & WLAN',steps:[
  {npc:'いらっしゃいませ。ちぇっくいんですか？',de:'Willkommen. Möchten Sie einchecken?',opts:['はい、よやくして あります。','いいえ、くすりやです。','みぎに まがります。'],ok:0,reply:'おなまえを おねがいします。'},
  {npc:'あさごはんは なんじからですか？',de:'Wann gibt es Frühstück?',opts:['しちじから じゅうじまでです。','あかい かばんです。','すこし むずかしいです。'],ok:0,reply:'いちかいの れすとらんで たべられます。'},
  {npc:'わいふぁいは つかえますか？',de:'Kann man WLAN nutzen?',opts:['はい、ぱすわーどは かぎに あります。','きのう えいがを みました。','ねこが かわいいです。'],ok:0,reply:'なにか あれば いつでも よんでください。'},
  {npc:'こちらが おへやの かぎです。',de:'Hier ist Ihr Zimmerschlüssel.',opts:['ありがとう ございます。','ごちそうさまでした。','いってきます。'],ok:0,reply:'ごゆっくり おやすみください！'}
 ]},
 {id:'pharmacy',icon:'💊',title:'In der Apotheke',level:'A1',desc:'Erkältung, Symptome & Medizin',steps:[
  {npc:'いらっしゃいませ。どうなさいましたか？',de:'Willkommen. Was fehlt Ihnen?',opts:['かぜを ひきました。','でんしゃが おそいです。','ねこが すきです。'],ok:0,reply:'ねつは ありますか？'},
  {npc:'ねつは ありますか？',de:'Haben Sie Fieber?',opts:['すこし あります。','パンを かいます。','みぎに まがります。'],ok:0,reply:'では、この かぜぐすりが いいですよ。'},
  {npc:'いつ のみますか？',de:'Wann sollen Sie es nehmen?',opts:['あさと よるに のみます。','えきで のります。','あした みます。'],ok:0,reply:'はい、ごはんの あとで のんでください。'},
  {npc:'おだいじに どうぞ。',de:'Gute Besserung!',opts:['ありがとう ございます。','いただきます。','おやすみなさい。'],ok:0,reply:'また いつでも きてください。'}
 ]},
 {id:'supermarket',icon:'🛒',title:'Im Supermarkt',level:'A1',desc:'Obst suchen, Kasse & Beutel',steps:[
  {npc:'なにか おさがしですか？',de:'Suchen Sie etwas Bestimmtes?',opts:['りんごは どこですか？','いま なんじですか？','なまえは なんですか？'],ok:0,reply:'あちらの みぎに ありますよ。'},
  {npc:'ぽいんとかーどは おもちですか？',de:'Haben Sie eine Bonuskarte?',opts:['いいえ、もっていません。','はい、おいしいです。','いいえ、ねこです。'],ok:0,reply:'かしこまりました。'},
  {npc:'ふくろは ごりようですか？',de:'Brauchen Sie eine Einkaufstüte?',opts:['いいえ、だいじょうぶです。','はい、あついです。','あした いきます。'],ok:0,reply:'では、このまま おわたしします。'},
  {npc:'おかいけいは にせんえんです。',de:'Das macht 2.000 Yen.',opts:['かーどで はらえますか？','えきは ちかいですか？','しずかですね。'],ok:0,reply:'はい、どうぞ こちらへ。'}
 ]},
 {id:'izakaya',icon:'🍱',title:'Im Izakaya',level:'A2',desc:'Sitzplatz, Getränke & Rechnung',steps:[
  {npc:'いらっしゃいませ！なんめいさまですか？',de:'Willkommen! Wie viele Personen?',opts:['ふたりです。','みぎです。','きっぷです。'],ok:0,reply:'では、こちらの てーぶるへ どうぞ。'},
  {npc:'まずは おのみものを どうぞ。',de:'Möchten Sie zuerst etwas trinken?',opts:['おちゃと びーるを ください。','へやを そうじします。','ちずを みます。'],ok:0,reply:'すぐ おもちしますね！'},
  {npc:'おたべものは いかがですか？',de:'Was möchten Sie essen?',opts:['えだまめと やきとりを おねがいします。','はちじに おきます。','しごとが あります。'],ok:0,reply:'かしこまりました。'},
  {npc:'おかいけいは ごいっしょですか？',de:'Zahlen Sie zusammen?',opts:['べつべつで おねがいします。','もうすぐ ねます。','はなが きれいです。'],ok:0,reply:'はい、わかりました！'}
 ]},
 {id:'postoffice',icon:'📮',title:'Bei der Post',level:'A2',desc:'Paket versenden & Laufzeit',steps:[
  {npc:'いらっしゃいませ。ごようけんは？',de:'Willkommen. Wie kann ich helfen?',opts:['この にもつを おくりたいです。','こーひーを ください。','びょういんへ いきます。'],ok:0,reply:'どちらへ おくりますか？'},
  {npc:'なかに われものは ありますか？',de:'Ist etwas Zerbrechliches drin?',opts:['いいえ、ほんと ふくだけです。','はい、しちじです。','みぎに あります。'],ok:0,reply:'では、こちらに じゅうしょを かいてください。'},
  {npc:'ふつうびんと そくたつ、どちらにしますか？',de:'Normalversand oder Express?',opts:['そくたつで おねがいします。','つめたいので おねがいします。','ちいさいので いいです。'],ok:0,reply:'かしこまりました。せんえんです。'},
  {npc:'あしたの ごぜんに つきます。',de:'Es kommt morgen Vormittag an.',opts:['ありがとう ございます。','いただきます。','いってきます。'],ok:0,reply:'ありがとうございました！'}
 ]},
 {id:'hairdresser',icon:'💇',title:'Beim Friseur',level:'A2',desc:'Wunschlänge, Pony & Styling',steps:[
  {npc:'きょうは どのように しますか？',de:'Wie soll es heute werden?',opts:['すこし みじかく してください。','ごはんを たべます。','かさを かいます。'],ok:0,reply:'かしこまりました。'},
  {npc:'まえがみは きりますか？',de:'Soll ich den Pony schneiden?',opts:['はい、すこし だけ おねがいします。','いいえ、でんしゃです。','あめが ふります。'],ok:0,reply:'わかりました。ちょうど いい ながさに しますね。'},
  {npc:'しゃんぷーは あたたかいですか？',de:'Ist das Wasser warm genug?',opts:['はい、ちょうど いいです。','いいえ、えきです。','ねこが います。'],ok:0,reply:'よかったです。'},
  {npc:'いかがですか？',de:'Wie gefällt es Ihnen?',opts:['とても いいです！ありがとう。','わかりません。','おなかが すきました。'],ok:0,reply:'また おまちして いますね！'}
 ]},
 {id:'karaoke',icon:'🎤',title:'Beim Karaoke',level:'A1',desc:'Raumgröße, Zeit & Getränke',steps:[
  {npc:'いらっしゃいませ。なんじかん ごりようですか？',de:'Willkommen. Wie lange möchten Sie bleiben?',opts:['にじかん おねがいします。','みぎに いきます。','パンが すきです。'],ok:0,reply:'かしこまりました。'},
  {npc:'どりんくばーは つけますか？',de:'Möchten Sie die Getränkebar dazu?',opts:['はい、おねがいします。','いいえ、ねこです。','いま あさです。'],ok:0,reply:'では、にばんの へやへ どうぞ。'},
  {npc:'まいくは だいじょうぶですか？',de:'Funktionieren die Mikrofone?',opts:['はい、よく きこえます。','あしたは やすみです。','ほんを よみます。'],ok:0,reply:'たのしんで くださいね！'},
  {npc:'あと じゅっぷんで おじかんです。',de:'Noch zehn Minuten bis zum Ende.',opts:['わかりました。ありがとう。','いただきます。','はじめまして。'],ok:0,reply:'ごりよう ありがとう ございました。'}
 ]},
 {id:'doctor',icon:'🏥',title:'Beim Arzt',level:'A2',desc:'Beschwerden, Dauer & Ruhe',steps:[
  {npc:'きょうは どう しましたか？',de:'Was führt Sie heute her?',opts:['きのうから のどが いたいです。','あした かいものに いきます。','しんかんせんは はやいです。'],ok:0,reply:'ねつは はかりましたか？'},
  {npc:'いつから いたいですか？',de:'Seit wann haben Sie Schmerzen?',opts:['おとといの よるからです。','みっつ ください。','とうきょうに すんでいます。'],ok:0,reply:'わかりました。のどを みせてください。'},
  {npc:'おさけは のみますか？',de:'Trinken Sie Alkohol?',opts:['いいえ、のみません。','はい、いきます。','いいえ、さむいです。'],ok:0,reply:'では、くすりを だして おきますね。'},
  {npc:'きょうは ゆっくり やすんで ください。',de:'Bitte ruhen Sie sich heute gut aus.',opts:['はい、そう します。ありがとう。','いってきます！','おかいけいを おねがいします。'],ok:0,reply:'おだいじに！'}
 ]},
 {id:'taxi',icon:'🚕',title:'Im Taxi',level:'A1',desc:'Ziel, Route & Bezahlen',steps:[
  {npc:'どちらまで いかれますか？',de:'Wohin soll es gehen?',opts:['とうきょうえきまで おねがいします。','これは いくらですか？','りんごを たべます。'],ok:0,reply:'かしこまりました。しゅっぱつしますね。'},
  {npc:'まどを あけても いいですか？',de:'Darf ich das Fenster öffnen?',opts:['はい、おねがいします。','いいえ、いぬです。','よみません。'],ok:0,reply:'はい、どうぞ。'},
  {npc:'ここで とめて ください。',de:'Bitte halten Sie hier an.',opts:['はい、ここに とめますね。','あした あめです。','こーひーを のみます。'],ok:0,reply:'おつかれさまでした。'},
  {npc:'ごせんえんです。',de:'Das macht 5.000 Yen.',opts:['かーどで はらえますか？','えきは どこですか？','おやすみなさい。'],ok:0,reply:'はい、こちらに たっちして ください。'}
 ]},
 {id:'clothes',icon:'🛍️',title:'Im Kleiderladen',level:'A2',desc:'Größe, Anprobe & Farbe',steps:[
  {npc:'いらっしゃいませ！',de:'Willkommen!',opts:['この しゃつの Mさいずは ありますか？','あさごはんは なんじですか？','でんしゃに のります。'],ok:0,reply:'はい、こちらに ありますよ。'},
  {npc:'しちゃくして みますか？',de:'Möchten Sie es anprobieren?',opts:['はい、おねがいします。','いいえ、あめです。','たかいです。'],ok:0,reply:'しちゃくしつは おくの ひだりです。'},
  {npc:'さいずは いかがでしたか？',de:'Wie hat die Größe gepasst?',opts:['すこし おおきいです。Sは ありますか？','とても おいしかったです。','しごとが あります。'],ok:0,reply:'すぐ おもちしますね！'},
  {npc:'ほかの いろは いかがですか？',de:'Wie gefällt Ihnen eine andere Farbe?',opts:['くろが いいです。これを ください。','いえに かえります。','ねむいです。'],ok:0,reply:'ありがとうございます！れじへ どうぞ。'}
 ]},
 {id:'meetup',icon:'🤝',title:'Treffen mit Freunden',level:'A1',desc:'Begrüßung, Pläne & Abschied',steps:[
  {npc:'おひさしぶり！げんき？',de:'Lange nicht gesehen! Wie geht es dir?',opts:['うん、げんきだよ！','ここは えきです。','かばんが おもいです。'],ok:0,reply:'よかった！'},
  {npc:'きょう なにを する？',de:'Was wollen wir heute machen?',opts:['かふぇで おちゃを のもうよ。','きのう ねました。','らいねん いきます。'],ok:0,reply:'いいね！いこう！'},
  {npc:'おなか すいたね。',de:'Ich habe Hunger.',opts:['らーめんを たべに いかない？','でんわを かけます。','まどを しめます。'],ok:0,reply:'さんせい！'},
  {npc:'そろそろ かえろうか。',de:'Sollen wir langsam nach Hause gehen?',opts:['そうだね、またね！','いらっしゃいませ。','すみません、わかりません。'],ok:0,reply:'うん、きをつけて かえってね！'}
 ]}
];
let scnState=null;
function renderScenarios(){
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{scnState=null;tab=b.dataset.hubBack;render()});
 if(!scnState){
  view.innerHTML=`${subBackBtn('practice','Praxis')}${subModeBar([['scenarios',L('🛒 Mini-Szenarien (15)','🛒 Scenarios (15)')],['simulators',L('🏪 Simulatoren (4)','🏪 Simulators (4)')]],'scenarios')}<section class="card"><h2>${L('🛒 Alltags-Mini-Szenarien','🛒 Everyday Mini-Scenarios')}</h2><p class="muted">${L('Übe echte Alltagssituationen Schritt für Schritt auf reinem Kana mit Audio.','Practice real everyday situations step by step in pure Kana with audio.')}</p><div class="hub-list" style="margin-top:10px">${MINI_SCENARIOS.map((s,i)=>{const done=!!(state.scenarioDone||{})[s.id],se=scenarioEn(s);return `<button type="button" class="hub-item" data-scn-idx="${i}"><span class="hub-ico">${s.icon}</span><span class="hub-body"><b>${esc(se?se.title:s.title)} ${done?'✅':''}</b><small>${esc(levelWithJlpt(s.level))} · ${esc(se?se.desc:s.desc)} (${s.steps.length} ${L('Schritte','steps')})</small></span><span class="hub-arrow">›</span></button>`}).join('')}</div></section>`;
  bindSubModeBar(()=>{scnState=null});
  bindBack();
  view.querySelectorAll('[data-scn-idx]').forEach(b=>b.onclick=()=>{scnState={idx:Number(b.dataset.scnIdx),step:0,log:[],selected:null,order:null};renderScenarios()});
  return;
 }
 const sc=MINI_SCENARIOS[scnState.idx],se=scenarioEn(sc);
 if(scnState.step>=sc.steps.length){
  if(!(state.scenarioDone||{})[sc.id]){scnState.firstClear=true;state.scenarioDone=state.scenarioDone||{};state.scenarioDone[sc.id]=true;state.xp+=20;recordActivity('answers',sc.steps.length,20)}streak();save();
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero" style="text-align:center"><span class="pill">${sc.icon} ${esc(se?se.title:sc.title)} · ${esc(levelWithJlpt(sc.level))}</span><h2>${L('🎉 Szenario gemeistert!','🎉 Scenario complete!')}</h2><p>${scnState.firstClear?L('+20 XP verdient','+20 XP earned'):L('Wiederholung abgeschlossen ✅','Replay complete ✅')}</p><div class="scn-log">${scnState.log.map(m=>`<div class="scn-bubble${m.u?' user':''}" lang="ja">${esc(m.t)}</div>`).join('')}</div><button id="scnBack" type="button" class="btn wide" style="margin-top:10px">${L('← Zu den Szenarien','← Back to scenarios')}</button></section>`;
  bindBack();$('#scnBack').onclick=()=>{scnState=null;renderScenarios()};return;
 }
 const st=sc.steps[scnState.step],stDe=se&&se.steps&&se.steps[scnState.step]?se.steps[scnState.step]:st.de;
 if(!scnState.order)scnState.order=rand(st.opts.map((_,i)=>i));
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><span class="pill">${sc.icon} ${esc(se?se.title:sc.title)} · ${esc(levelWithJlpt(sc.level))}</span><span class="muted">${scnState.step+1}/${sc.steps.length}</span></div>${progress(scnState.step,sc.steps.length)}${scnState.log.length?`<div class="scn-log">${scnState.log.map(m=>`<div class="scn-bubble${m.u?' user':''}" lang="ja">${esc(m.t)}</div>`).join('')}</div>`:''}<div class="scn-bubble" style="margin:10px 0"><b lang="ja" style="font-size:19px">${esc(st.npc)}</b><br><small class="muted">${esc(stDe)}</small></div><div class="row" style="gap:8px;margin:8px 0"><button id="scnSpeak" type="button" class="btn secondary" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="scnSlow" type="button" class="btn secondary" style="flex:1">${L('🐢 Langsam','🐢 Slow')}</button></div><div class="answers">${scnState.order.map(origIdx=>{const opt=st.opts[origIdx];const cls=scnState.selected!==null?(origIdx===st.ok?'correct':origIdx===scnState.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-scn-opt="${origIdx}" lang="ja"${scnState.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${scnState.selected!==null?`<div class="feedback" role="status">${scnState.selected===st.ok?L('✅ Perfekt!','✅ Perfect!'):L('💡 Passender wäre: ','💡 Better reply: ')+'<span lang="ja">'+esc(st.opts[st.ok])+'</span>'}<br><small lang="ja">→ ${esc(st.reply)}</small></div><button id="scnNext" type="button" class="btn wide">${L('Weiter →','Next →')}</button>`:''}<button id="scnAbort" type="button" class="btn secondary wide" style="margin-top:10px">${L('← Szenarien-Übersicht','← Scenarios overview')}</button></section>`;
 bindBack();
 $('#scnSpeak').onclick=()=>speakJapanese(st.npc);
 $('#scnSlow').onclick=()=>speakJapanese(st.npc,0.7);
 $('#scnAbort').onclick=()=>{scnState=null;renderScenarios()};
 view.querySelectorAll('[data-scn-opt]').forEach(b=>b.onclick=()=>{if(scnState.selected!==null)return;scnState.selected=Number(b.dataset.scnOpt);const ok=scnState.selected===st.ok;playFeedback(ok);renderScenarios();scheduleAutoNext(ok,'#scnNext')});
 if($('#scnNext'))$('#scnNext').onclick=()=>{scnState.log.push({u:false,t:st.npc},{u:true,t:st.opts[st.ok]},{u:false,t:st.reply});scnState.step++;scnState.selected=null;scnState.order=null;renderScenarios()};
}

// === Stufe 28.1: Konbini-, Restaurant- & Ticketautomat-Simulator ===
const REAL_SIMULATORS=[
 {id:'konbini_a1',level:'A1',ico:'🏪',titleDe:'Konbini-Kasse',titleEn:'Konbini Checkout',descDe:'Tüte, Aufwärmen, Stäbchen, Punktekarte & IC-Karte',descEn:'Bag, heating, chopsticks, point card & IC card',steps:[
  {headDe:'SCHRITT 1 · KASSE',headEn:'STEP 1 · CHECKOUT',jp:'ふくろは いりますか。',rom:'fukuro wa irimasu ka.',goalDe:'Du brauchst keine Plastiktüte.',goalEn:'You do not need a plastic bag.',opts:['だいじょうぶです。','おねがいします。','ありがとう。'],ok:0,expDe:'„だいじょうぶです“ heißt hier höflich „Nein danke, es geht ohne“.',expEn:'“だいじょうぶです” politely means “No thanks, I’m fine without one.”'},
  {headDe:'SCHRITT 2 · BENTO',headEn:'STEP 2 · BENTO',jp:'おべんとうは あたためますか。',rom:'obentō wa atatamemasu ka.',goalDe:'Bitte lass dein Bento aufwärmen.',goalEn:'Please have your bento heated up.',opts:['はい、おねがいします。','いいえ、けっこうです。','いくらですか。'],ok:0,expDe:'Mit „はい、おねがいします“ bittest du freundlich um das Aufwärmen.',expEn:'With “はい、おねがいします” you politely ask to have it heated.'},
  {headDe:'SCHRITT 3 · BESTECK',headEn:'STEP 3 · CUTLERY',jp:'おはしは おつけしますか。',rom:'ohashi wa otsuke shimasu ka.',goalDe:'Bitte gib mir ein Paar Stäbchen mit.',goalEn:'Please include a pair of chopsticks.',opts:['はい、ひとくみ おねがいします。','すぷーんは いりません。','また きます。'],ok:0,expDe:'„ひとくみ“ steht für ein Paar Stäbchen.',expEn:'“ひとくみ” means one pair of chopsticks.'},
  {headDe:'SCHRITT 4 · PUNKTKARTE',headEn:'STEP 4 · POINT CARD',jp:'ぽいんとかーどは おもちですか。',rom:'pointo kādo wa omochi desu ka.',goalDe:'Du hast keine Punktekarte.',goalEn:'You do not have a point card.',opts:['もって いません。','はい、ここに あります。','おねがいします。'],ok:0,expDe:'„もって いません“ = Ich habe keine dabei.',expEn:'“もって いません” = I do not have one.'},
  {headDe:'SCHRITT 5 · BEZAHLEN',headEn:'STEP 5 · PAYMENT',jp:'おかいけいは 580えんです。',rom:'okaikei wa gohyakuhachijū-en desu.',goalDe:'Du bezahlst mit deiner IC-Karte (z. B. Suica).',goalEn:'You pay with your IC card (e.g. Suica).',opts:['すいかで おねがいします。','げんきんで おねがいします。','ふくろを ください。'],ok:0,expDe:'Die Zahlungsart + „で おねがいします“ versteht jede Kasse sofort.',expEn:'Payment method + “で おねがいします” is understood everywhere.'}
 ]},
 {id:'ticket_a2',level:'A2',ico:'🎫',titleDe:'Fahrkartenautomat',titleEn:'Train Ticket Machine',descDe:'Einzelfahrkarte, Erwachsene, Zielstation & Bargeld',descEn:'Single ticket, adult, destination & cash',steps:[
  {headDe:'AUTOMAT · MENÜ',headEn:'MACHINE · MENU',jp:'ごようけんを おえらびください。',rom:'goyōken o oerabi kudasai.',goalDe:'Du willst eine normale Einzelfahrkarte kaufen.',goalEn:'You want to buy a regular single ticket.',opts:['きっぷを かう','あいしい かーどを ちゃーじする','りょうしゅうしょを だす'],ok:0,expDe:'„きっぷを かう“ = Einzelfahrkarte kaufen.',expEn:'“きっぷを かう” = Buy a ticket.'},
  {headDe:'AUTOMAT · PERSONEN',headEn:'MACHINE · PASSENGERS',jp:'にんずうを おしてください。',rom:'ninzū o oshite kudasai.',goalDe:'Wähle 1 erwachsene Person.',goalEn:'Select 1 adult passenger.',opts:['おとな ひとり','こども ひとり','おとな ふたり'],ok:0,expDe:'„おとな ひとり“ = 1 Erwachsener.',expEn:'“おとな ひとり” = 1 adult.'},
  {headDe:'AUTOMAT · TARIF',headEn:'MACHINE · FARE',jp:'しぶやまで 170えんです。',rom:'shibuya made hyakunanajū-en desu.',goalDe:'Wähle die richtige Taste für 170 Yen.',goalEn:'Press the correct button for 170 yen.',opts:['170えん','210えん','140えん'],ok:0,expDe:'Prüfe immer den Tarif auf der Karte über dem Automaten.',expEn:'Always check the fare map above the machine.'},
  {headDe:'AUTOMAT · ZAHLUNG',headEn:'MACHINE · PAYMENT',jp:'おかねを いれて ください。',rom:'okane o irete kudasai.',goalDe:'Der Automat bittet um dein Geld – du wirfst Münzen ein.',goalEn:'The machine asks for payment — insert coins.',opts:['おかねを いれる','とりけしを おす','かいさつへ いく'],ok:0,expDe:'Danach nimmst du Fahrkarte und Wechselgeld (おつり) mit.',expEn:'Then take your ticket and change (おつり).'}
 ]},
 {id:'ramen_b1',level:'B1',ico:'🍜',titleDe:'Ramen-Automat & Bestellung',titleEn:'Ramen Machine & Order',descDe:'Ticket ziehen, Nudelhärte & Topping wählen',descEn:'Buy ramen ticket, noodle firmness & topping',steps:[
  {headDe:'RAMEN · AUTOMAT',headEn:'RAMEN · MACHINE',jp:'しょうゆらーめんの けんを えらんで ください。',kanji:'{醤油|しょうゆ}らーめんの {券|けん}を {選|えら}んで ください。',rom:'shōyu rāmen no ken o erande kudasai.',goalDe:'Wähle das Ticket für Shoyu-Ramen.',goalEn:'Select the ticket for Shoyu ramen.',opts:['しょうゆらーめん','みそらーめん','しおらーめん'],ok:0,expDe:'Mit dem ausgedruckten Bon setzt du dich an den Tresen.',expEn:'Take the printed ticket and sit at the counter.'},
  {headDe:'RAMEN · HÄRTE',headEn:'RAMEN · FIRMNESS',jp:'めんの かたさは どう なさいますか。',kanji:'{麺|めん}の {硬|かた}さは どう なさいますか。',rom:'men no katasa wa dō nasaimasu ka.',goalDe:'Du möchtest die Nudeln etwas fester.',goalEn:'You want the noodles slightly firm.',opts:['かためで おねがいします。','やわらかめで おねがいします。','ふつうで おねがいします。'],ok:0,expDe:'かため = fester, ふつう = normal, やわらかめ = weicher.',expEn:'かため = firm, ふつう = regular, やわらかめ = soft.'},
  {headDe:'RAMEN · TOPPING',headEn:'RAMEN · TOPPING',jp:'とっぴんぐは いりますか。',kanji:'とっぴんぐは {要|い}りますか。',rom:'toppingu wa irimasu ka.',goalDe:'Bestelle ein gewürztes Ei (Ajitama) dazu.',goalEn:'Add a seasoned egg (ajitama).',opts:['あじたまを つけて ください。','のりは いりません。','おみずだけ ください。'],ok:0,expDe:'„〜を つけて ください“ heißt „bitte dazu geben“.',expEn:'“〜を つけて ください” means “please add …”.'},
  {headDe:'RAMEN · ABSCHIED',headEn:'RAMEN · THANKS',jp:'おまちどうさまでした。どうぞ。',kanji:'お{待|ま}ちどおさまでした。どうぞ。',rom:'omachidōsama deshita. dōzo.',goalDe:'Du bist fertig und bedankst dich fürs Essen.',goalEn:'You finish eating and thank the staff for the meal.',opts:['ごちそうさまでした。','いただきます。','おねがいします。'],ok:0,expDe:'Vor dem Essen: いただきます · Nach dem Essen: ごちそうさまでした。',expEn:'Before eating: いただきます · After eating: ごちそうさまでした。'}
 ]},
 {id:'hotel_b2',level:'B2',ico:'🏨',titleDe:'Hotel Check-in & Schalter',titleEn:'Hotel Check-in & Desk',descDe:'Reservierung, Gepäckaufbewahrung, Frühstück & Quittung',descEn:'Reservation, luggage storage, breakfast & receipt',steps:[
  {headDe:'CHECK-IN · BEGRÜSSUNG',headEn:'CHECK-IN · GREETING',jp:'ご予約のお名前をうかがえますか。',kanji:'ご{予約|よやく}のお{名前|なまえ}をうかがえますか。',rom:'goyoyaku no onamae o ukagaemasu ka.',goalDe:'Du meldest dich höflich zum Check-in an.',goalEn:'You politely announce you are checking in.',opts:['よやくしている たなかです。ちぇっくいんを おねがいします。','いま から かえります。','へやの かぎを なくしました。'],ok:0,expDe:'Im Business-Umfeld reicht Name + „ちぇっくいんを おねがいします“ völlig.',expEn:'Name + “ちぇっくいんを おねがいします” is polite and natural.'},
  {headDe:'CHECK-IN · GEPÄCK',headEn:'CHECK-IN · LUGGAGE',jp:'チェックイン前ですが、いかがいたしますか。',kanji:'チェックイン{前|まえ}ですが、いかがいたしますか。',rom:'chekku-in mae desu ga, ikaga itashimasu ka.',goalDe:'Du möchtest deinen Koffer bis zum Check-in abstellen.',goalEn:'You want to leave your suitcase until check-in.',opts:['にもつを あずかって いただけますか。','あした また きます。','ちゃーじして ください。'],ok:0,expDe:'„あずかって いただけますか“ ist die höfliche Bitte fürs Aufbewahren.',expEn:'“あずかって いただけますか” politely asks to store luggage.'},
  {headDe:'CHECK-IN · FRÜHSTÜCK',headEn:'CHECK-IN · BREAKFAST',jp:'朝食は7時から10時まででございます。',kanji:'{朝食|ちょうしょく}は7{時|じ}から10{時|じ}まででございます。',rom:'chōshoku wa shichiji kara jūji made de gozaimasu.',goalDe:'Du fragst, in welchem Stockwerk es Frühstück gibt.',goalEn:'You ask which floor breakfast is served on.',opts:['なんがいで たべられますか。','いくらですか。','いつ つきますか。'],ok:0,expDe:'„なんがい“ fragt nach dem Stockwerk.',expEn:'“なんがい” asks which floor.'},
  {headDe:'CHECK-OUT · QUITTUNG',headEn:'CHECK-OUT · RECEIPT',jp:'ご宿泊ありがとうございました。',kanji:'ご{宿泊|しゅくはく}ありがとうございました。',rom:'goshukuhaku arigatō gozaimashita.',goalDe:'Du bittest höflich um eine Quittung.',goalEn:'You politely ask for a receipt.',opts:['りょうしゅうしょを いただけますか。','ふくろは いりません。','また よやくします。'],ok:0,expDe:'„りょうしゅうしょ“ ist die formelle Quittung.',expEn:'“りょうしゅうしょ” is a formal receipt.'}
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
  view.innerHTML=`${subBackBtn('practice','Praxis')}${subModeBar([['scenarios',L('🛒 Mini-Szenarien (15)','🛒 Scenarios (15)')],['simulators',L('🏪 Simulatoren (4)','🏪 Simulators (4)')]],'simulators')}<section class="card hero"><span class="pill">🏪 ${esc(activeLevelsLabel())}</span><h2 style="margin-top:10px">${L('Konbini-, Ticket- & Restaurant-Simulatoren','Konbini, Ticket & Restaurant Simulators')}</h2><p class="muted">${L('Realistische Alltags-Abläufe mit Audio. A1/A2 strikt ohne Kanji, B1 optional, B2 mit Kanji.','Realistic everyday flows with audio. A1/A2 strictly Kana-only, B1 optional, B2 with Kanji.')}</p></section>${list.length?`<div class="hub-list">${list.map(s=>{const done=!!(state.simDone||{})[s.id];return `<button type="button" class="hub-item" data-sim-start="${s.id}"><span class="hub-ico">${s.ico}</span><span class="hub-body"><b>${esc(isEn()?s.titleEn:s.titleDe)} ${done?'✅':''}</b><small>${esc(levelWithJlpt(s.level))} · ${esc(isEn()?s.descEn:s.descDe)} (${s.steps.length} ${L('Schritte','steps')})</small></span><span class="hub-arrow">›</span></button>`}).join('')}</div>`:`<section class="card"><p class="muted">${L('Für deine aktuell gewählten Lernstufen sind keine Simulatoren aktiv.','No simulators match your currently enabled levels.')}</p></section>`}`;
  bindSubModeBar(()=>{simState=null});
  bindBack();
  view.querySelectorAll('[data-sim-start]').forEach(b=>b.onclick=()=>{simState={id:b.dataset.simStart,step:0,score:0,selected:null,order:null};renderSimulators()});
  return;
 }
 const sim=REAL_SIMULATORS.find(x=>x.id===simState.id)||REAL_SIMULATORS[0];
 if(simState.step>=sim.steps.length){
  if(!(state.simDone||{})[sim.id]){simState.firstClear=true;state.simDone=state.simDone||{};state.simDone[sim.id]=true;state.xp+=15;recordActivity('dialogues',1,15)}streak();save();
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero" style="text-align:center"><span class="pill">${sim.ico} ${esc(isEn()?sim.titleEn:sim.titleDe)} · ${esc(levelWithJlpt(sim.level))}</span><h2>${L('🎉 Simulator geschafft!','🎉 Simulator complete!')}</h2><p><b>${simState.score}/${sim.steps.length}</b> ${simState.firstClear?L('richtig · +15 XP','correct · +15 XP'):L('richtig','correct')}</p><button id="simRestart" type="button" class="btn wide">${L('🔁 Nochmal spielen','🔁 Play again')}</button><button id="simListBack" type="button" class="btn secondary wide" style="margin-top:8px">${L('← Alle Simulatoren','← All simulators')}</button></section>`;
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
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><span class="pill">${sim.ico} ${esc(isEn()?sim.titleEn:sim.titleDe)} · ${esc(levelWithJlpt(sim.level))}</span><span class="muted">${simState.step+1}/${sim.steps.length}</span></div>${progress(simState.step,sim.steps.length)}<div class="sim-screen"><div class="sim-screen-head">${esc(isEn()?st.headEn:st.headDe)}</div><div class="sim-screen-jp" lang="ja">${jpHtml}</div>${state.romaji?`<div class="muted" style="font-size:12.5px">${esc(st.rom)}</div>`:''}<p style="font-size:13.5px;margin:8px 0 0"><b>🎯 ${esc(isEn()?st.goalEn:st.goalDe)}</b></p></div><div class="row" style="gap:8px;margin:8px 0"><button id="simSpeak" type="button" class="btn secondary" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="simSlow" type="button" class="btn secondary" style="flex:1">${L('🐢 Langsam','🐢 Slow')}</button></div><div class="answers">${simState.order.map(origIdx=>{const opt=st.opts[origIdx];const cls=simState.selected!==null?(origIdx===st.ok?'correct':origIdx===simState.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-sim-opt="${origIdx}" lang="ja"${simState.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${simState.selected!==null?`<div class="feedback" role="status"><b>${simState.selected===st.ok?L('✅ Richtig!','✅ Correct!'):L('💡 Passend wäre: ','💡 Best choice: ')+'<span lang="ja">'+esc(st.opts[st.ok])+'</span>'}</b><br><small>${esc(isEn()?st.expEn:st.expDe)}</small><div style="margin-top:6px"><button id="simSayReply" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${L('🔊 Antwort anhören','🔊 Listen to reply')}</button></div></div><button id="simNext" type="button" class="btn wide">${simState.step===sim.steps.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="simAbort" type="button" class="btn secondary wide" style="margin-top:10px">${L('← Simulatoren-Übersicht','← Simulators overview')}</button></section>`;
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
 const fallback=[{jp:'ねこ',de:'Katze',rom:'neko'},{jp:'いぬ',de:'Hund',rom:'inu'},{jp:'みず',de:'Wasser',rom:'mizu'},{jp:'りんご',de:'Apfel',rom:'ringo'},{jp:'さくら',de:'Kirschblüte',rom:'sakura'}];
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
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><span class="pill">⌨️ ${L('12-Tasten-Flick','12-Key Flick')}</span><span class="pill">🔥 ${fs.streak} · 🏆 ${state.flickBest||0}</span></div><h2 style="margin-top:10px">${L('Kana-Flick-Tastatur-Trainer','Kana Flick Keyboard Trainer')}</h2><div style="display:flex;gap:8px;margin:8px 0"><button type="button" class="btn ${fs.mode==='word'?'':'secondary'}" style="flex:1;min-height:36px" data-flick-mode="word">${L('🎯 Wort-Training','🎯 Word Drill')}</button><button type="button" class="btn ${fs.mode==='free'?'':'secondary'}" style="flex:1;min-height:36px" data-flick-mode="free">${L('✍️ Frei tippen','✍️ Free Type')}</button></div>${fs.mode==='word'&&fs.target?`<div class="feedback" style="text-align:center;margin:8px 0"><b style="font-size:18px">${esc(fs.target.de)}</b><br><small class="muted">${targetJp.length} ${L('Zeichen','chars')}${state.romaji&&fs.target.rom?' · '+esc(fs.target.rom):''}</small>${hintStr?`<div style="margin-top:6px;font-weight:700;color:var(--accent)">💡 ${esc(hintStr)}</div>`:''}<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px"><button id="flickSpeak" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${L('🔊 Anhören','🔊 Listen')}</button><button id="flickHintBtn" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${L('💡 Tipp','💡 Hint')}</button><button id="flickSkip" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px">${L('⏭ Überspringen','⏭ Skip')}</button></div></div>`:''}${fs.solvedMsg?`<div class="feedback" style="text-align:center;border:1px solid var(--accent)">${esc(fs.solvedMsg)}</div>`:''}<div id="flickInput" class="flick-display" lang="ja">${fs.input?esc(fs.input):`<span class="muted" style="font-size:14px">${L('Tippe oder wische eine Taste…','Tap or flick a key…')}</span>`}</div><div id="flickCompass" class="flick-compass" aria-hidden="true"><span></span><span>${esc(compass[2])}</span><span></span><span>${esc(compass[1])}</span><span class="fc-mid">${esc(compass[0])}</span><span>${esc(compass[3])}</span><span></span><span>${esc(compass[4])}</span><span></span></div><div id="flickRowBar" class="flick-row-bar">${compass.map(ch=>`<button type="button" data-flick-pick="${esc(ch)}" lang="ja">${esc(ch)}</button>`).join('')}</div><div id="flickPad" class="flick-grid">${FLICK_KEYS.map(k=>{if(k.fn==='dakuten')return`<button type="button" id="flickDakuten" class="flick-key fk-fn" data-flick-fn="dakuten"><span>${k.label}</span><small>${k.sub}</small></button>`;if(k.fn==='back')return`<button type="button" id="flickBack" class="flick-key fk-fn" data-flick-fn="back"><span>${k.label}</span><small>${k.sub}</small></button>`;return`<button type="button" class="flick-key${fs.activeKey===k.id?' fk-active':''}" data-flick-key="${k.id}" lang="ja"><span>${k.chars[0]}</span><small>${k.sub}</small></button>`}).join('')}</div></section>`;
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
   fs.solvedMsg=L(`✅ ${fs.target.jp} (${fs.target.de}) +5 XP!`,`✅ ${fs.target.jp} (${fs.target.de}) +5 XP!`);
   fs.target=_pickFlickWord();fs.input='';fs.showHint=false;
  }
  renderFlickTrainer();
 };
 view.querySelectorAll('[data-flick-pick]').forEach(b=>b.onclick=()=>pushChar(b.dataset.flickPick,fs.activeKey));
 if($('#flickDakuten'))$('#flickDakuten').onclick=()=>{
  if(!fs.input)return;
  const arr=[...fs.input],last=arr[arr.length-1],nxt=_FLICK_CYCLE[last];
  if(nxt){arr[arr.length-1]=nxt;fs.input=arr.join('');if(fs.mode==='word'&&fs.target&&fs.input===fs.target.jp){playFeedback(true);state.xp+=5;fs.streak++;if(fs.streak>(state.flickBest||0))state.flickBest=fs.streak;recordActivity('answers',1,5);streak();save();fs.solvedMsg=L(`✅ ${fs.target.jp} (${fs.target.de}) +5 XP!`,`✅ ${fs.target.jp} (${fs.target.de}) +5 XP!`);fs.target=_pickFlickWord();fs.input='';fs.showHint=false;}renderFlickTrainer()}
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
 {id:'r1',level:'A1',de:'Danke',en:'Thank you',casual:'ありがとう',polite:'ありがとうございます',keigo:'まことにありがとうございます',noteDe:'Standard hängt „ございます“ an; sehr höflich ergänzt „まことに“.',noteEn:'Polite adds “ございます”; formal adds “まことに”.'},
 {id:'r2',level:'A1',de:'Entschuldigung',en:'Excuse me / Sorry',casual:'ごめん',polite:'すみません',keigo:'もうしわけございません',noteDe:'Unter Freunden „ごめん“, im Alltag „すみません“, geschäftlich „もうしわけございません“.',noteEn:'Friends: “ごめん”, everyday: “すみません”, business: “もうしわけございません”.'},
 {id:'r3',level:'A1',de:'Einen Moment bitte',en:'One moment please',casual:'ちょっとまって',polite:'ちょっとまってください',keigo:'しょうしょうおまちください',noteDe:'„しょうしょう“ + „おまちください“ ist die typische Schalter-Form.',noteEn:'“しょうしょう” + “おまちください” is standard service language.'},
 {id:'r4',level:'A2',de:'Ich verstehe',en:'I understand',casual:'わかった',polite:'わかりました',keigo:'かしこまりました',noteDe:'Im Service hört man fast immer „かしこまりました“.',noteEn:'Staff almost always use “かしこまりました”.'},
 {id:'r5',level:'A2',de:'Ich gehe jetzt',en:'I am going now',casual:'いくよ',polite:'いきます',keigo:'まいります',noteDe:'„まいります“ ist die bescheidene (Kenjōgo) Form von いく.',noteEn:'“まいります” is the humble form of いく.'},
 {id:'r6',level:'A2',de:'Ich esse',en:'I eat',casual:'たべる',polite:'たべます',keigo:'いただきます',noteDe:'Bescheidene Form: „いただきます“.',noteEn:'Humble form: “いただきます”.'},
 {id:'r7',level:'B1',de:'Ich weiß nicht',en:'I do not know',casual:'しらない',polite:'しりません',keigo:'ぞんじません',noteDe:'„ぞんじる“ ist die höfliche Entsprechung zu しる.',noteEn:'“ぞんじる” is the humble verb for knowing.'},
 {id:'r8',level:'B1',de:'Kommen Sie bitte her',en:'Please come here',casual:'きて',polite:'きてください',keigo:'おこしください',noteDe:'„おこしください“ wird bei Einladungen & Geschäften genutzt.',noteEn:'“おこしください” is used in invitations & shops.'},
 {id:'r9',level:'B1',de:'Ich habe es gesehen',en:'I saw it',casual:'みた',polite:'みました',keigo:'はいけんしました',noteDe:'„はいけんする“ ist die bescheidene Form von みる.',noteEn:'“はいけんする” is the humble form of seeing.'},
 {id:'r10',level:'B2',de:'Schau dir das an',en:'Look at this',casual:'これみて',polite:'これをみてください',keigo:'こちらをごらんください',noteDe:'Respektvoll (Sonkeigo): „ごらんください“ + „こちら“.',noteEn:'Honorific: “ごらんください” + “こちら”.'},
 {id:'r11',level:'B2',de:'Bitte bestätigen Sie',en:'Please confirm',casual:'かくにんして',polite:'かくにんしてください',keigo:'ごかくにんいただけますでしょうか',noteDe:'Sehr höfliche Bitte mit „ご〜いただけますでしょうか“.',noteEn:'Formal request pattern: “ご〜いただけますでしょうか”.'},
 {id:'r12',level:'B2',de:'Ich sage es dir morgen',en:'I will tell you tomorrow',casual:'あしたいうね',polite:'あしたつたえます',keigo:'あしたもうしあげます',noteDe:'„もうしあげる“ ist die gehobene bescheidene Form von いう.',noteEn:'“もうしあげる” is the formal humble form of saying.'}
];
let registerState=null;
function renderRegister(){
 const list=REGISTER_SETS.filter(r=>isLevelEnabled(r.level));
 if(!registerState)registerState={mode:'compare',idx:0,qIdx:0,score:0,selected:null,opts:null,dir:'up'};
 const rs=registerState;
 if(!list.length){
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><p class="muted">${L('Für die aktuellen Lernstufen sind keine Register-Sätze aktiv.','No register sentences match your enabled levels.')}</p></section>`;
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{registerState=null;tab=b.dataset.hubBack;render()});return;
 }
 if(rs.idx>=list.length)rs.idx=0;
 if(rs.qIdx>=list.length)rs.qIdx=0;
 const head=`${subBackBtn('practice','Praxis')}<section class="card hero"><span class="pill">🎭 ${esc(activeLevelsLabel())}</span><h2 style="margin-top:10px">${L('Register-Umschalter','Register Switcher')}</h2><p class="muted">${L('Vergleiche Locker (タメ口), Standard (丁寧語) und Höflich (敬語) – oder übe im Umformungs-Quiz.','Compare Casual, Polite, and Keigo — or practice in the transform quiz.')}</p><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn ${rs.mode==='compare'?'':'secondary'}" style="flex:1;min-height:36px" data-reg-mode="compare">${L('📊 Vergleich','📊 Compare')}</button><button type="button" class="btn ${rs.mode==='quiz'?'':'secondary'}" style="flex:1;min-height:36px" data-reg-mode="quiz">${L('🧠 Quiz','🧠 Quiz')}</button></div></section>`;
 if(rs.mode==='compare'){
  const cur=list[rs.idx];
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(cur.level))}</span><span class="muted">${rs.idx+1}/${list.length}</span></div><h3 style="margin:8px 0 4px">${esc(isEn()?cur.en:cur.de)}</h3><div class="reg-row"><span class="reg-badge">${L('Locker · タメ口','Casual · タメ口')}</span><div class="row"><b lang="ja">${esc(cur.casual)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.casual)}">🔊</button></div></div><div class="reg-row"><span class="reg-badge">${L('Standard · 丁寧語','Polite · 丁寧語')}</span><div class="row"><b lang="ja">${esc(cur.polite)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.polite)}">🔊</button></div></div><div class="reg-row"><span class="reg-badge">${L('Höflich · 敬語','Formal · 敬語')}</span><div class="row"><b lang="ja">${esc(cur.keigo)}</b><button type="button" class="btn secondary" style="min-height:32px;padding:3px 9px" data-reg-say="${esc(cur.keigo)}">🔊</button></div></div><p class="muted" style="font-size:12.5px;margin:10px 0">💡 ${esc(isEn()?cur.noteEn:cur.noteDe)}</p><div class="row" style="gap:8px"><button id="regPrev" type="button" class="btn secondary" style="flex:1">← ${L('Zurück','Prev')}</button><button id="regNext" type="button" class="btn" style="flex:1">${L('Weiter →','Next →')}</button></div></section>`;
  view.querySelectorAll('[data-reg-say]').forEach(b=>b.onclick=()=>speakJapanese(b.dataset.regSay));
  $('#regPrev').onclick=()=>{rs.idx=(rs.idx-1+list.length)%list.length;renderRegister()};
  $('#regNext').onclick=()=>{rs.idx=(rs.idx+1)%list.length;renderRegister()};
 }else{
  const cur=list[rs.qIdx];
  const promptJp=rs.dir==='up'?cur.casual:cur.keigo;
  const answer=rs.dir==='up'?cur.keigo:cur.casual;
  const askLbl=rs.dir==='up'?L('Sag das höflicher (敬語):','Make this more formal (Keigo):'):L('Sag das lockerer (タメ口):','Make this more casual:');
  if(!rs.opts){
   const dist=rand(list.filter(x=>x.id!==cur.id).map(x=>rs.dir==='up'?x.keigo:x.casual)).slice(0,2);
   rs.opts=rand([answer,...dist]);
  }
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(cur.level))} · 🏆 ${rs.score}</span><span class="muted">${rs.qIdx+1}/${list.length}</span></div><p class="muted" style="margin:8px 0 4px">${askLbl}</p><div class="feedback" style="text-align:center"><b lang="ja" style="font-size:21px">${esc(promptJp)}</b><br><small class="muted">${esc(isEn()?cur.en:cur.de)}</small></div><div class="answers">${rs.opts.map((opt,i)=>{const cls=rs.selected!==null?(opt===answer?'correct':opt===rs.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-reg-opt="${i}" lang="ja"${rs.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${rs.selected!==null?`<div class="feedback" role="status">${rs.selected===answer?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+'<span lang="ja">'+esc(answer)+'</span>'}<br><small>${esc(isEn()?cur.noteEn:cur.noteDe)}</small></div><button id="regQNext" type="button" class="btn wide">${L('Nächster Satz →','Next sentence →')}</button>`:''}</section>`;
  view.querySelectorAll('[data-reg-opt]').forEach(b=>b.onclick=()=>{if(rs.selected!==null)return;rs.selected=rs.opts[Number(b.dataset.regOpt)];const ok=rs.selected===answer;if(ok){rs.score++;state.xp+=10;recordActivity('answers',1,10)}else recordActivity('answers',1,0);playFeedback(ok);streak();save();renderRegister();scheduleAutoNext(ok,'#regQNext')});
  if($('#regQNext'))$('#regQNext').onclick=()=>{rs.qIdx=(rs.qIdx+1)%list.length;rs.dir=rs.dir==='up'?'down':'up';rs.selected=null;rs.opts=null;renderRegister()};
 }
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{registerState=null;tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-reg-mode]').forEach(b=>b.onclick=()=>{rs.mode=b.dataset.regMode;rs.selected=null;rs.opts=null;renderRegister()});
}

// === Stufe 29.3: Kanji-Radikal-Baukasten (nur B1/B2) ===
const KANJI_RADICALS=[
 {r:'氵',nameDe:'Wasser',nameEn:'Water',items:[['海','うみ','Meer','sea','氵+毎'],['洗','あらう','waschen','wash','氵+先'],['泳','およぐ','schwimmen','swim','氵+永'],['清','きよい','klar','clear','氵+青']]},
 {r:'言',nameDe:'Sprache',nameEn:'Speech',items:[['話','はなす','sprechen','speak','言+舌'],['語','ご','Sprache','language','言+吾'],['読','よむ','lesen','read','言+売'],['記','しるす','notieren','record','言+己']]},
 {r:'心',nameDe:'Herz',nameEn:'Heart',items:[['思','おもう','denken','think','田+心'],['急','いそぐ','eilen','hurry','刍+心'],['忘','わすれる','vergessen','forget','亡+心'],['息','いき','Atem','breath','自+心']]},
 {r:'木',nameDe:'Baum',nameEn:'Tree',items:[['休','やすむ','ausruhen','rest','亻+木'],['林','はやし','Wäldchen','grove','木+木'],['森','もり','Wald','forest','木+木+木'],['校','こう','Schule','school','木+交']]},
 {r:'日',nameDe:'Sonne / Tag',nameEn:'Sun / Day',items:[['明','あかるい','hell','bright','日+月'],['時','とき','Zeit','time','日+寺'],['晴','はれる','sonnig','sunny','日+青'],['曜','よう','Wochentag','weekday','日+翟']]},
 {r:'口',nameDe:'Mund',nameEn:'Mouth',items:[['味','あじ','Geschmack','taste','口+未'],['鳴','なく','rufen/zwitschern','chirp','口+鳥'],['吸','すう','einatmen','inhale','口+及'],['呼','よぶ','rufen','call','口+乎']]},
 {r:'女',nameDe:'Frau',nameEn:'Woman',items:[['好','すき','mögen','like','女+子'],['妹','いもうと','jüngere Schwester','younger sister','女+未'],['姉','あね','ältere Schwester','older sister','女+市'],['始','はじめる','beginnen','start','女+台']]},
 {r:'金',nameDe:'Metall / Geld',nameEn:'Metal / Gold',items:[['銀','ぎん','Silber','silver','金+艮'],['鉄','てつ','Eisen','iron','金+失'],['鐘','かね','Glocke','bell','金+童'],['釣','つる','angeln','fish','金+勺']]}
];
const RADICAL_COMBOS=[
 {parts:'日 ＋ 月',ans:'明',kana:'あかるい',de:'hell',en:'bright',wrong:['林','休','語']},
 {parts:'木 ＋ 木',ans:'林',kana:'はやし',de:'Wäldchen',en:'grove',wrong:['森','明','好']},
 {parts:'人 ＋ 木',ans:'休',kana:'やすむ',de:'ausruhen',en:'rest',wrong:['体','林','思']},
 {parts:'女 ＋ 子',ans:'好',kana:'すき',de:'mögen',en:'like',wrong:['妹','明','鳴']},
 {parts:'口 ＋ 鳥',ans:'鳴',kana:'なく',de:'zwitschern',en:'chirp',wrong:['味','話','清']},
 {parts:'氵 ＋ 青',ans:'清',kana:'きよい',de:'klar',en:'clear',wrong:['海','晴','洗']},
 {parts:'言 ＋ 舌',ans:'話',kana:'はなす',de:'sprechen',en:'speak',wrong:['語','読','記']},
 {parts:'田 ＋ 心',ans:'思',kana:'おもう',de:'denken',en:'think',wrong:['息','忘','男']}
];
let radState=null;
function renderKanjiRadicals(){
 const bindBack=()=>view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{radState=null;tab=b.dataset.hubBack;render()});
 if(!isLevelEnabled('B1')&&!isLevelEnabled('B2')){
  view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card hero"><span class="pill">部 ${L('Nur B1/B2','B1/B2 only')}</span><h2 style="margin-top:10px">${L('Kanji-Radikal-Baukasten','Kanji Radical Builder')}</h2><p class="muted">${L('A1 &amp; A2 bleiben strikt ohne Kanji. Aktiviere B1 oder B2 in den Einstellungen, um den Radikal-Baukasten zu nutzen.','A1 &amp; A2 remain strictly Kana-only. Enable B1 or B2 in Settings to use the radical builder.')}</p><button id="radGoSettings" type="button" class="btn secondary wide">${L('⚙️ Stufen in Einstellungen anpassen','⚙️ Adjust levels in Settings')}</button></section>`;
  bindBack();$('#radGoSettings').onclick=()=>{tab='settings';render()};return;
 }
 if(!radState)radState={mode:'explore',sel:'氵',qIdx:0,score:0,selected:null,opts:null};
 const rs=radState;
 const head=`${subBackBtn('more','Mehr')}<section class="card hero"><span class="pill">部 B1 / B2</span><h2 style="margin-top:10px">${L('Kanji-Radikal-Baukasten','Kanji Radical Builder')}</h2><p class="muted">${L('Erkunde Bausteine (Radikale) oder kombiniere sie im Mini-Game zum passenden Kanji.','Explore building blocks (radicals) or combine them into the right Kanji.')}</p><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn ${rs.mode==='explore'?'':'secondary'}" style="flex:1;min-height:36px" data-rad-mode="explore">${L('🔍 Bausteine','🔍 Explorer')}</button><button type="button" class="btn ${rs.mode==='game'?'':'secondary'}" style="flex:1;min-height:36px" data-rad-mode="game">${L('🧩 Kombinier-Spiel','🧩 Combine Game')}</button></div></section>`;
 if(rs.mode==='explore'){
  const cur=KANJI_RADICALS.find(x=>x.r===rs.sel)||KANJI_RADICALS[0];
  view.innerHTML=`${head}<section class="card"><div class="rad-grid">${KANJI_RADICALS.map(x=>`<button type="button" class="rad-chip${x.r===cur.r?' active':''}" data-rad-pick="${x.r}" lang="ja"><span>${x.r}</span><small>${esc(isEn()?x.nameEn:x.nameDe)}</small></button>`).join('')}</div><h3 style="margin:10px 0 6px">${cur.r} · ${esc(isEn()?cur.nameEn:cur.nameDe)}</h3><div class="grid">${cur.items.map(([k,kana,de,en,parts])=>`<div class="feedback" style="margin:0;padding:10px;text-align:center"><b lang="ja" style="font-size:28px">${k}</b><br><small class="muted" lang="ja">${kana}</small><br><b style="font-size:13px">${esc(isEn()?en:de)}</b><br><small class="muted">${esc(parts)}</small></div>`).join('')}</div></section>`;
  view.querySelectorAll('[data-rad-pick]').forEach(b=>b.onclick=()=>{rs.sel=b.dataset.radPick;renderKanjiRadicals()});
 }else{
  const c=RADICAL_COMBOS[rs.qIdx%RADICAL_COMBOS.length];
  if(!rs.opts)rs.opts=rand([c.ans,...c.wrong]);
  view.innerHTML=`${head}<section class="card"><div class="row"><span class="pill">🧩 ${L('Kombinieren','Combine')}</span><span class="muted">🏆 ${rs.score}</span></div><div class="feedback" style="text-align:center;margin:10px 0"><div lang="ja" style="font-size:32px;font-weight:800">${esc(c.parts)}</div><small class="muted">${esc(isEn()?c.en:c.de)} (${esc(c.kana)})</small></div><div class="answers">${rs.opts.map((opt,i)=>{const cls=rs.selected!==null?(opt===c.ans?'correct':opt===rs.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-rad-opt="${i}" lang="ja" style="font-size:26px"${rs.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${rs.selected!==null?`<div class="feedback" role="status">${rs.selected===c.ans?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(c.ans)}</div><button id="radNext" type="button" class="btn wide">${L('Nächste Aufgabe →','Next →')}</button>`:''}</section>`;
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
  view.innerHTML=`${subBackBtn('review','Üben')}<section class="card"><p class="muted">${L('Keine passenden Beispielsätze für die aktuellen Lernstufen gefunden.','No matching example sentences for the enabled levels.')}</p></section>`;
  bindBack();return;
 }
 if(sc.pos>=sc.items.length){
  view.innerHTML=`${subBackBtn('review','Üben')}<section class="card hero" style="text-align:center"><h2>${L('🎉 Lückentext geschafft!','🎉 Cloze complete!')}</h2><p><b>${sc.score}/${sc.items.length}</b> ${L('richtig','correct')}</p><button id="sczAgain" type="button" class="btn wide">${L('🔁 Neue Runde','🔁 New round')}</button><button id="sczBack" type="button" class="btn secondary wide" style="margin-top:8px">${L('← Zurück','← Back')}</button></section>`;
  bindBack();$('#sczAgain').onclick=()=>{srsClozeState=null;renderSrsCloze()};$('#sczBack').onclick=()=>{srsClozeState=null;tab='review';render()};return;
 }
 const cur=sc.items[sc.pos];
 if(!sc.opts){
  const dist=rand(cur.unit.items.map(it=>it[0]).filter(x=>x!==cur.word)).slice(0,3);
  sc.opts=rand([cur.word,...dist]);
 }
 const blanked=cur.sent.replace(cur.word,'＿＿＿');
 view.innerHTML=`${subBackBtn('review','Üben')}<section class="card"><div class="row"><span class="pill">🧩 ${L('SRS-Lückentext','SRS Cloze')}</span><span class="muted">${sc.pos+1}/${sc.items.length}</span></div>${progress(sc.pos,sc.items.length)}<div class="feedback" style="text-align:center;margin:10px 0"><div lang="ja" style="font-size:20px;line-height:1.7;font-weight:700">${esc(sc.selected!==null?cur.sent:blanked)}</div><small class="muted">${esc((getExample(cur.key)||['',cur.tr])[1])}</small></div><button id="sczSpeak" type="button" class="btn secondary wide" style="margin-bottom:8px">🔊 ${L('Satz anhören','Listen to sentence')}</button><div class="answers">${sc.opts.map((opt,i)=>{const cls=sc.selected!==null?(opt===cur.word?'correct':opt===sc.selected?'wrong':''):'';return `<button type="button" class="answer ${cls}" data-scz-opt="${i}" lang="ja"${sc.selected!==null?' disabled':''}>${esc(opt)}</button>`}).join('')}</div>${sc.selected!==null?`<div class="feedback" role="status">${sc.selected===cur.word?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Answer: ')+esc(cur.word)} (${esc(cur.de)})</div><button id="sczNext" type="button" class="btn wide">${sc.pos===sc.items.length-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}</section>`;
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
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero"><span class="pill">⏱️ ${L('Fokus-Timer','Focus Timer')} · ${state.focusSessions||0} ${L('Sessions','sessions')}</span><h2 style="margin-top:10px">${L('Pomodoro mit Ambient-Sound','Pomodoro with Ambient Sound')}</h2><p class="muted">${L('100 % offline per Web Audio API – ohne externe Audiodateien.','100% offline via Web Audio API — no external audio files.')}</p></section><section class="card"><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">${[[5,'5 Min'],[15,'15 Min'],[25,'25 Min']].map(([m,lbl])=>`<button type="button" class="btn ${fs.preset===m?'':'secondary'}" style="min-height:36px;padding:4px 12px" data-ft-preset="${m}">${lbl}</button>`).join('')}</div><div id="ftClock" class="ft-clock">${formatMMSS(fs.sec)}</div><div class="row" style="gap:8px;margin-bottom:10px"><button id="ftStart" type="button" class="btn" style="flex:1">${fs.running?L('⏸ Pause','⏸ Pause'):L('▶ Start','▶ Start')}</button><button id="ftReset" type="button" class="btn secondary">${L('↺ Reset','↺ Reset')}</button></div><label>${L('Hintergrundklang (Web Audio)','Ambient sound (Web Audio)')}<br><select id="ftAmbient"><option value="off">${L('Aus','Off')}</option><option value="rain">${L('🌧️ Sanfter Regen','🌧️ Gentle rain')}</option><option value="brown">${L('☕ Ruhiges Rauschen','☕ Soft brown noise')}</option></select></label><button id="ftBellTest" type="button" class="btn secondary wide" style="margin-top:8px">🔔 ${L('Tempelglocke testen','Test temple bell')}</button></section>`;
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
   if(fs.sec===0){stopFocusTimer();playTempleBell();state.focusSessions=(state.focusSessions||0)+1;state.xp+=15;recordActivity('answers',0,15);streak();save();showEePop(L('🔔 Fokus-Runde geschafft! +15 XP','🔔 Focus session done! +15 XP'),2200);renderFocusTimer()}
  },1000);
  renderFocusTimer();
 };
}

// === Stufe 31.3: Sprach-Check per Mikrofon (SpeechRecognition ja-JP + Diff) ===
const SPEECH_PROMPTS=[
 {level:'A1',jp:'おはようございます',de:'Guten Morgen',en:'Good morning'},
 {level:'A1',jp:'みずをください',de:'Wasser bitte',en:'Water please'},
 {level:'A1',jp:'えきはどこですか',de:'Wo ist der Bahnhof?',en:'Where is the station?'},
 {level:'A2',jp:'あしたえいがをみます',de:'Morgen schaue ich einen Film',en:'Tomorrow I will watch a movie'},
 {level:'A2',jp:'にほんごをべんきょうしています',de:'Ich lerne Japanisch',en:'I am studying Japanese'},
 {level:'B1',jp:'てつだっていただけますか',de:'Könnten Sie mir helfen?',en:'Could you help me?'},
 {level:'B1',jp:'やくそくをわすれてしまいました',de:'Ich habe die Verabredung vergessen',en:'I forgot the appointment'},
 {level:'B2',jp:'ごかくにんをおねがいいたします',de:'Bitte bestätigen Sie es',en:'Please confirm it'}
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
 const hasSR=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
 view.innerHTML=`${subBackBtn('practice','Praxis')}${subModeBar([['shadowing',L('🎙️ Shadowing','🎙️ Shadowing')],['speechCheck',L('🎤 Sprach-Check','🎤 Speech Check')]],'speechCheck')}<section class="card hero"><span class="pill">🎤 ${esc(levelWithJlpt(cur.level))}</span><h2 style="margin-top:10px">${L('Sprach-Check (ja-JP)','Speech Check (ja-JP)')}</h2><p class="muted">${L('Sprich die japanische Übersetzung ein und vergleiche direkt per Diff mit der Musterlösung.','Speak the Japanese translation and compare it via diff against the model answer.')}</p></section><section class="card"><div class="feedback" style="text-align:center"><b style="font-size:19px">${esc(isEn()?cur.en:cur.de)}</b><br><small class="muted">${esc(cur.jp.length)} ${L('Zeichen','chars')}</small></div><div class="row" style="gap:8px;margin:8px 0"><button id="scMicBtn" type="button" class="btn" style="flex:1"${hasSR?'':' disabled'}>${sc.listening?L('🔴 Hört zu…','🔴 Listening…'):L('🎤 Jetzt sprechen','🎤 Speak now')}</button><button id="scSpeakModel" type="button" class="btn secondary">🔊 ${L('Vorbild','Model')}</button></div>${hasSR?'':`<p class="muted" style="font-size:12.5px">${L('Dein Browser unterstützt keine integrierte Spracherkennung (SpeechRecognition). Nutze das Textfeld unten oder das Shadowing-Studio.','Your browser does not support built-in SpeechRecognition. Use the text box below or the Shadowing Studio.')}</p>`}${sc.err?`<p class="muted" style="font-size:12.5px;color:#b91c1c">${esc(sc.err)}</p>`:''}<div class="row" style="gap:6px;margin-top:8px"><input id="scManualIn" type="text" lang="ja" value="${esc(sc.heard)}" placeholder="${L('Oder Japanisch eintippen…','Or type Japanese…')}" style="flex:1;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:14px"><button id="scCheckBtn" type="button" class="btn secondary">${L('Prüfen','Check')}</button></div>${sc.diff?`<div id="scDiff" class="feedback" style="margin-top:10px"><b>${L('Übereinstimmung','Match')}: ${sc.diff.pct} %</b><div class="sc-diff" lang="ja">${sc.diff.html}</div><small class="muted">${L('Erkannt / Eingabe:','Heard / Input:')} <span lang="ja">${esc(sc.heard||'—')}</span></small></div>`:''}<div style="margin-top:10px"><button id="scNextBtn" type="button" class="btn secondary wide">${L('Nächster Satz →','Next →')}</button></div></section>`;
 bindSubModeBar(()=>{speechCheckState=null});
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{speechCheckState=null;tab=b.dataset.hubBack;render()});
 $('#scSpeakModel').onclick=()=>speakJapanese(cur.jp);
 $('#scNextBtn').onclick=()=>{sc.idx=(sc.idx+1)%list.length;sc.heard='';sc.diff=null;sc.err='';sc.awarded=false;renderSpeechCheck()};
 const runCheck=txt=>{sc.heard=txt;sc.diff=_computeJaDiff(cur.jp,txt);if(sc.diff.pct>=70){if(!sc.awarded){sc.awarded=true;state.xp+=10;recordActivity('answers',1,10);streak();save()}playFeedback(true)}else{playFeedback(false)}renderSpeechCheck()};
 $('#scCheckBtn').onclick=()=>runCheck($('#scManualIn').value);
 if($('#scMicBtn')&&hasSR)$('#scMicBtn').onclick=()=>{
  try{
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
   const rec=new SR();rec.lang='ja-JP';rec.interimResults=false;rec.maxAlternatives=1;
   sc.listening=true;sc.err='';renderSpeechCheck();
   rec.onresult=e=>{sc.listening=false;runCheck((e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||'')};
   rec.onerror=e=>{sc.listening=false;sc.err=L('Erkennung fehlgeschlagen: ','Recognition failed: ')+(e.error||'error');renderSpeechCheck()};
   rec.onend=()=>{if(sc.listening){sc.listening=false;renderSpeechCheck()}};
   rec.start();
  }catch(err){sc.listening=false;sc.err=String(err.message||err);renderSpeechCheck()}
 };
}
