'use strict';
// === Feature: Verwechslungs-Radar & Shinkansen-Reisekarte ===
const CLASSIC_CONFUSIONS=[['まつ','もつ'],['きく','かく'],['あめ','あね'],['みる','いる'],['ねる','なる'],['かう','かく']];
function getTopConfusions(){
 const entries=Object.entries(state.confusions||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const out=[];
 for(const [pk,cnt] of entries){
  const [k1,k2]=pk.split('|');
  const p1=findItem(k1),p2=findItem(k2);
  if(p1&&p2)out.push({p1,p2,k1,k2,cnt,personal:true});
 }
 if(out.length)return out;
 const idx=dictIndex();
 for(const [w1,w2] of CLASSIC_CONFUSIONS){
  const f1=idx.find(x=>x.jp===w1),f2=idx.find(x=>x.jp===w2);
  if(f1&&f2)out.push({p1:{unit:f1.u,index:f1.i},p2:{unit:f2.u,index:f2.i},k1:f1.key,k2:f2.key,cnt:0,personal:false});
 }
 return out.slice(0,5);
}
function renderConfusionRadarHtml(){
 const pairs=getTopConfusions();
 if(!pairs.length)return'';
 const personal=pairs[0].personal;
 return `<section class="card" id="confusionRadarCard"><h2>${L('⚔️ Verwechslungs-Radar','⚔️ Confusion Radar')}</h2><p class="muted" style="font-size:13px">${personal?L('Diese Wörter hast du im Quiz häufiger verwechselt:','Words you frequently mixed up in quizzes:'):L('Klassische japanische Verwechslungspaare zum Warmwerden:','Classic Japanese lookalike pairs to warm up:')}</p>${pairs.map(x=>`<div class="conf-pair"><div><b lang="ja" style="font-size:18px">${esc(x.p1.unit.items[x.p1.index][0])}</b><br><small class="muted">${esc(wordMeaning(x.p1.unit,x.p1.index))}</small></div><span class="pill" style="font-size:11px;padding:2px 8px">${x.personal?x.cnt+'×':'vs.'}</span><div><b lang="ja" style="font-size:18px">${esc(x.p2.unit.items[x.p2.index][0])}</b><br><small class="muted">${esc(wordMeaning(x.p2.unit,x.p2.index))}</small></div></div>`).join('')}<button id="confusionDrillBtn" class="btn secondary wide" style="margin-top:10px">${L('⚔️ Verwechslungs-Duell starten','⚔️ Start confusion duel')}</button></section>`;
}
function startConfusionDrill(){
 const pairs=getTopConfusions();
 if(!pairs.length)return;
 const qPairs=[];
 for(const x of pairs){
  qPairs.push({unit:x.p1.unit,index:x.p1.index,twin:wordMeaning(x.p2.unit,x.p2.index)});
  qPairs.push({unit:x.p2.unit,index:x.p2.index,twin:wordMeaning(x.p1.unit,x.p1.index)});
 }
 session={pairs:rand(qPairs).slice(0,10),pos:0,score:0,selected:null,review:true,mode:'normal'};
 quiz();
}
const SHINKANSEN_STATIONS=[
 {id:'tokyo',jp:'東京',name:'Tokyo',threshold:0,x:246,y:126,factDe:'Startbahnhof des Tokaido-Shinkansen – alle 3–4 Minuten fährt ein Zug ab.',factEn:'Origin of the Tokaido Shinkansen — a train departs every 3–4 minutes.'},
 {id:'yokohama',jp:'横浜',name:'Yokohama',threshold:50,x:236,y:135,factDe:'Japans zweitgrößte Stadt mit dem berühmten Hafen und Chinatown.',factEn:'Japan\'s second-largest city, famous for its harbor and Chinatown.'},
 {id:'fuji',jp:'新富士',name:'Shin-Fuji',threshold:150,x:218,y:138,factDe:'Bei klarem Himmel siehst du hier den Mount Fuji direkt aus dem Zugfenster!',factEn:'On clear days, Mt. Fuji towers right outside the train window!'},
 {id:'nagoya',jp:'名古屋',name:'Nagoya',threshold:300,x:194,y:134,factDe:'Berühmt für Miso-Katsu, Burg Nagoya und Automobilindustrie.',factEn:'Famous for miso-katsu, Nagoya Castle, and its auto industry.'},
 {id:'kyoto',jp:'京都',name:'Kyoto',threshold:500,x:172,y:127,factDe:'Über 1.600 buddhistische Tempel und 400 Shinto-Schreine.',factEn:'Over 1,600 Buddhist temples and 400 Shinto shrines.'},
 {id:'osaka',jp:'新大阪',name:'Osaka',threshold:800,x:156,y:137,factDe:'Die Küche Japans: Takoyaki, Okonomiyaki & lebendiges Dotonbori.',factEn:'Japan\'s kitchen: takoyaki, okonomiyaki & lively Dotonbori.'},
 {id:'hiroshima',jp:'広島',name:'Hiroshima',threshold:1200,x:108,y:133,factDe:'Tor zur Insel Miyajima mit dem schwebenden roten Torii.',factEn:'Gateway to Miyajima Island and its floating vermilion torii.'},
 {id:'hakata',jp:'博多',name:'Fukuoka',threshold:1800,x:62,y:146,factDe:'Heimat der Hakata-Ramen und gemütlicher Yatai-Straßenstände.',factEn:'Home of Hakata ramen and cozy yatai street stalls.'},
 {id:'sendai',jp:'仙台',name:'Sendai',threshold:2500,x:268,y:86,factDe:'„Stadt der Bäume“ im Norden – berühmt für Tanabata-Festivals.',factEn:'"City of Trees" in northern Honshu — famed for Tanabata.'},
 {id:'sapporo',jp:'札幌',name:'Sapporo',threshold:3500,x:292,y:34,factDe:'Ziel im hohen Norden: Miso-Ramen, Schnee-Festival & weite Natur.',factEn:'Northern terminus: miso ramen, Snow Festival & wild nature.'}
];
let selectedShinkIdx=-1;
function renderShinkansenMapHtml(){
 const score=state.xp||0;
 let curIdx=0;
 for(let i=0;i<SHINKANSEN_STATIONS.length;i++){if(score>=SHINKANSEN_STATIONS[i].threshold)curIdx=i;}
 const showIdx=selectedShinkIdx>=0?selectedShinkIdx:curIdx;
 const st=SHINKANSEN_STATIONS[showIdx],nextSt=SHINKANSEN_STATIONS[curIdx+1]||null;
 const pathAll=SHINKANSEN_STATIONS.map((s,i)=>(i?'L':'M')+s.x+' '+s.y).join(' ');
 const pathDone=SHINKANSEN_STATIONS.slice(0,curIdx+1).map((s,i)=>(i?'L':'M')+s.x+' '+s.y).join(' ');
 const curSt=SHINKANSEN_STATIONS[curIdx];
 return `<section class="card" id="shinkansenCard"><div class="row"><h2 style="margin:0">${L('🚅 Shinkansen-Reisekarte','🚅 Shinkansen Journey Map')}</h2><span class="pill">${curIdx+1}/${SHINKANSEN_STATIONS.length}</span></div><p class="muted" style="font-size:13px;margin:4px 0 8px">${nextSt?L(`Nächster Halt: ${nextSt.name} (${nextSt.threshold} XP) · noch ${nextSt.threshold-score} XP`,`Next stop: ${nextSt.name} (${nextSt.threshold} XP) · ${nextSt.threshold-score} XP to go`):L('Alle Stationen bis Hokkaido erreicht! 🎉','All stations to Hokkaido reached! 🎉')}</p><div class="shink-wrap"><svg viewBox="0 0 360 182" width="100%" role="img" aria-label="${L('Shinkansen-Reisekarte durch Japan','Shinkansen journey map across Japan')}"><path d="M262 18 L314 14 L328 38 L296 52 L272 48 Z" fill="var(--border)" opacity=".35"/><path d="M258 58 L282 72 L274 114 L248 138 L212 146 L168 144 L118 140 L84 142 L78 132 L116 122 L166 118 L208 122 L236 110 L248 76 Z" fill="var(--border)" opacity=".35"/><path d="M38 132 L78 136 L74 166 L44 168 Z" fill="var(--border)" opacity=".35"/><path d="${pathAll}" fill="none" stroke="var(--muted)" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" opacity=".55"/><path d="${pathDone}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>${SHINKANSEN_STATIONS.map((s,i)=>{const reached=i<=curIdx,sel=i===showIdx;return `<g class="shink-st" data-shink-st="${i}" tabindex="0" role="button" aria-label="${esc(s.name)} (${s.threshold} XP)"><circle cx="${s.x}" cy="${s.y}" r="${sel?9:6.5}" fill="${reached?'var(--accent)':'var(--surface)'}" stroke="${sel?'var(--text)':'var(--accent)'}" stroke-width="${sel?2.5:2}"/></g>`}).join('')}<text x="${curSt.x}" y="${curSt.y-13}" text-anchor="middle" font-size="16">🚅</text></svg></div><div class="feedback" id="shinkInfo" style="margin:6px 0 0;padding:10px"><div class="row"><b>${esc(st.name)} <span lang="ja" class="muted">(${esc(st.jp)})</span></b><span class="pill" style="font-size:11px">${score>=st.threshold?L('✅ Erreicht','✅ Reached'):st.threshold+' XP'}</span></div><p style="margin:4px 0 0;font-size:13px">${esc(isEn()?st.factEn:st.factDe)}</p></div></section>`;
}
function renderWeaknessRadarHtml(){
 const rows=units.filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>{
  const done=(state.done[u.id]||[]).length,tot=u.items.length;
  const misses=Object.entries(state.miss||{}).filter(([k])=>k.startsWith(u.id+'->')).reduce((s,[,v])=>s+v,0);
  const pct=tot?done/tot:1;
  return {u,done,tot,misses,score:misses*3+(1-pct)};
 }).sort((a,b)=>b.score-a.score).slice(0,3);
 return `<section class="card"><h2>${L('🎯 Schwächen-Radar','🎯 Weakness Radar')}</h2><p class="muted" style="font-size:13px">${L('Deine 3 Themen mit dem größten Aufholpotenzial:','Your 3 topics with the biggest room to improve:')}</p>${rows.map(r=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #a79aa822"><span>${r.u.icon} <b>${esc(unitTitle(r.u))}</b></span><small class="muted">${r.done}/${r.tot} · ${r.misses} ${L('Fehler','mistakes')}</small></div>`).join('')}<button id="focusWeakBtn" class="btn secondary wide" style="margin-top:10px">${L('🔥 Fokus-Runde starten (10 Fragen)','🔥 Start focus round (10 questions)')}</button></section>`;
}
function startWeaknessFocus(){
 const ranked=units.filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>{
  const done=(state.done[u.id]||[]).length,misses=Object.entries(state.miss||{}).filter(([k])=>k.startsWith(u.id+'->')).reduce((s,[,v])=>s+v,0);
  return {u,score:misses*3+(1-done/Math.max(1,u.items.length))};
 }).sort((a,b)=>b.score-a.score).slice(0,3);
 const pairs=[];
 for(const r of ranked){const idxs=rand(r.u.items.map((_,i)=>i)).slice(0,4);for(const index of idxs)pairs.push({unit:r.u,index})}
 if(!pairs.length)return;
 session={pairs:rand(pairs).slice(0,10),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz();
}
function renderHeatmapHtml(){
 const cells=[];
 for(let i=83;i>=0;i--){
  const dt=new Date();dt.setDate(dt.getDate()-i);
  const key=[dt.getFullYear(),String(dt.getMonth()+1).padStart(2,'0'),String(dt.getDate()).padStart(2,'0')].join('-');
  const n=((state.dailyLog||{})[key]||{}).answers||0;
  const lv=n>=30?'l4':n>=15?'l3':n>=5?'l2':n>=1?'l1':'';
  cells.push(`<div class="hm-cell ${lv}" title="${key}: ${n} ${L('Antworten','answers')}"></div>`);
 }
 return `<section class="card"><h2>${L('🟩 12-Wochen-Aktivitäts-Heatmap','🟩 12-Week Activity Heatmap')}</h2><p class="muted" style="font-size:12px">${L('Letzte 84 Tage (je dunkler, desto mehr Antworten).','Last 84 days (darker means more answers).')}</p><div class="hm-grid">${cells.join('')}</div></section>`;
}
function renderReport(){
 const lb=levelBreakdown(),badges=getBadges(),bDone=badges.filter(b=>b.ok);
 const enConvs=conversations.filter(c=>isLevelEnabled(c[0])),enStories=stories.filter(s=>isLevelEnabled(s[0]));
 const dDone=Object.keys(state.dialogDone||{}).filter(k=>state.dialogDone[k]&&conversations[Number(k)]&&isLevelEnabled(conversations[Number(k)][0])).length;
 const rDone=Object.keys(state.readDone||{}).filter(k=>state.readDone[k]&&stories[Number(k)]&&isLevelEnabled(stories[Number(k)][0])).length;
 const exDone=Object.entries(state.examDetails||{});
 view.innerHTML=`${subBackBtn('review','Üben')}<section class="card hero"><span class="pill">📄 ${L('Lernbericht','Study Report')} · ${today()}</span><h2 style="margin-top:10px">${L('Nihongo Fortschrittsübersicht','Nihongo Progress Overview')}</h2><div class="stats"><div class="stat"><strong>Lv. ${level()}</strong><small>${state.xp} XP</small></div><div class="stat"><strong>${activeStreak()} 🔥</strong><small>Streak</small></div><div class="stat"><strong>${countDone()}/${totalItems()}</strong><small>${L('Wörter','Words')}</small></div></div></section><section class="card"><h3>${L(`Niveau-Fortschritt (${activeLevelsLabel()} · JLPT N5–N2)`,`Level Progress (${activeLevelsLabel()} · JLPT N5–N2)`)}</h3>${enabledLevelList().map(lv=>{const x=lb[lv];return `<div style="margin:8px 0"><div class="row"><b>${levelWithJlpt(lv)}</b><span>${x.done}/${x.total} (${x.total?Math.round(100*x.done/x.total):0} %)</span></div>${progress(x.done,x.total)}</div>`}).join('')}<p class="muted" style="font-size:13px">${L('Dialoge','Dialogues')}: ${dDone}/${enConvs.length} · ${L('Lesetexte','Reading')}: ${rDone}/${enStories.length} · ${L('Trefferquote','Accuracy')}: ${state.total?Math.round(100*state.correct/state.total):0} %</p></section><section class="card"><h3>${L('Prüfungen','Exams')}</h3>${exDone.length?exDone.map(([lv,d])=>`<div class="row" style="padding:5px 0;border-bottom:1px solid #a79aa822"><b>${esc(levelWithJlpt(lv))}</b><span>${d.passed?L('✅ Bestanden','✅ Passed'):L('🔁 Wiederholen','🔁 Retry')} · ${d.pct} %</span></div>`).join(''):`<p class="muted">${L('Noch keine Prüfung abgeschlossen.','No exam completed yet.')}</p>`}</section><section class="card"><h3>${L('Abzeichen','Badges')} (${bDone.length}/${badges.length})</h3><p>${bDone.length?bDone.map(b=>esc(b.ico+' '+b.name)).join(' · '):L('Noch keine Abzeichen freigeschaltet.','No badges unlocked yet.')}</p></section><button id="printReportBtn" class="btn wide no-print">${L('🖨️ Bericht drucken / als PDF speichern','🖨️ Print report / save as PDF')}</button>`;
 $('#printReportBtn').onclick=()=>window.print();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}
const UNIT_CATEGORIES=[
 {id:'basics',icon:'🔤',title:'Grundlagen & Sprache',ids:['hira','kata','words','numbers','colors','weekdays','sentences','grammar','everyday_pronouns','everyday_phrases','everyday_smalltalk','everyday_connectors','adverbs','verbs2','quantities','time2']},
 {id:'daily',icon:'🏠',title:'Alltag, Zuhause & Einkaufen',ids:['daily','dailyactions4','home','housework','household4','appliances3','shopping','clothing','postal3','cityservices3','citylife4','communitylife4','sent_daily']},
 {id:'food',icon:'🍜',title:'Essen & Kochen',ids:['food','everyday_food','kitchen2','cooking']},
 {id:'travel',icon:'✈️',title:'Reisen, Japan & Verkehr',ids:['travel','travel2','transport','everyday_airport','everyday_jp_culture','sent_out']},
 {id:'people',icon:'🤝',title:'Menschen, Familie & Gesundheit',ids:['family2','relationships','relationships3','feelings','emotions2','body','health2','emergency','sent_opinions']},
 {id:'leisure',icon:'🎮',title:'Freizeit, Popkultur & Natur',ids:['hobbies','everyday_anime','everyday_gaming','media','music2','arts','nature','animals2','plants','weather2','weatherobs3','environment2','geography','crafttools3','materials3','farming3']},
 {id:'work',icon:'💼',title:'Arbeit, Schule & Digitales',ids:['school2','education3','jobs','work','office','digital3','technology2','society','community2','language2','thinking','abstract','sent_work']},
 {id:'advanced',icon:'📘',title:'B1 & B2 Aufbaukurs',ids:[]}
];
function categoryForUnit(u){for(const c of UNIT_CATEGORIES){if(c.ids.includes(u.id))return c.id}return'advanced'}
let topicQuery='';
function renderLearnCatList(container,onToggle){
 const q=topicQuery.trim().toLowerCase();
 const lcol=state.learnCollapsed&&typeof state.learnCollapsed==='object'?state.learnCollapsed:{};
 const html=UNIT_CATEGORIES.map((c,ci)=>{
  const list=enabledUnits().filter(u=>categoryForUnit(u)===c.id&&(!q||(u.title+' '+u.desc+' '+unitTitle(u)+' '+unitDesc(u)+' '+u.id).toLowerCase().includes(q)));
  if(!list.length)return'';
  const unitStat=u=>{const ix=enabledItemIndices(u),ds=new Set(state.done[u.id]||[]);return{dn:ix.filter(i=>ds.has(u.items[i][0])).length,tt:ix.length}};
  const doneSum=list.reduce((n,u)=>n+unitStat(u).dn,0),totSum=list.reduce((n,u)=>n+unitStat(u).tt,0);
  const open=(q||(Object.prototype.hasOwnProperty.call(lcol,c.id)?!lcol[c.id]:true))?' open':'';
  const enC=(EN().categories)||{};
  const cTitle=isEn()?(enC[c.id]||c.title):c.title;
  return `<details class="card prac-group cat-group" data-cat="${c.id}"${open}><summary class="prac-group-sum"><span>${c.icon} <b>${esc(cTitle)}</b></span><span style="display:flex;align-items:center;gap:8px"><span class="cat-meta">${list.length} ${L('Themen','topics')} · ${doneSum}/${totSum}</span><span class="prac-chev" aria-hidden="true">▾</span></span></summary><div class="cat-body"><div class="grid">${list.map(u=>{const st=unitStat(u);return `<button class="lesson" data-unit="${u.id}"><span>${u.icon}</span><b>${esc(unitTitle(u))}</b><small>${esc(unitDesc(u))}</small>${progress(st.dn,st.tt)}<small>${st.dn}/${st.tt} ${L('gelernt','learned')}</small></button>`}).join('')}</div></div></details>`;
 }).join('');
 container.innerHTML=html||`<p class="muted" style="text-align:center;padding:16px 0">${L('Kein passendes Thema gefunden.','No matching topic found.')}</p>`;
 container.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{selectedUnit=units.find(u=>u.id===b.dataset.unit);render()});
 container.querySelectorAll('details.cat-group').forEach(d=>d.addEventListener('toggle',()=>{if(onToggle)onToggle();if(topicQuery.trim())return;if(!state.learnCollapsed||typeof state.learnCollapsed!=='object')state.learnCollapsed={};state.learnCollapsed[d.dataset.cat]=!d.open;save()}));
}
function isStandaloneMode(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function detectInstallEnv(){const ua=navigator.userAgent||'';const isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const isAndroid=/Android/i.test(ua);const isIOSSafari=isIOS&&/Safari/i.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line|WhatsApp/i.test(ua);return{isIOS,isAndroid,isIOSSafari,isIOSOther:isIOS&&!isIOSSafari}}
async function copyAppLink(btn){const url=location.href;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url)}else{throw Error('no-clip')}}catch{prompt(L('Link kopieren:','Copy link:'),url);return}if(btn){const old=btn.textContent;btn.textContent=L('✅ Kopiert!','✅ Copied!');setTimeout(()=>{btn.textContent=old},2200)}}
function openInstallSheet(mode='ios'){
 const old=$('#installSheet');if(old)closeManagedModal(old,false);
 const shareSvg='<svg class="ios-share-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';
 const wrap=document.createElement('div');wrap.id='installSheet';wrap.className='install-sheet-bg';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',L('App-Installationsanleitung','App installation guide'));
 if(mode==='ios'){
  wrap.innerHTML=`<div class="install-sheet"><div class="row" style="margin-bottom:6px"><h3 style="margin:0">${L('🍎 Auf iPhone / iPad installieren','🍎 Install on iPhone / iPad')}</h3><button type="button" id="closeInstallSheet" class="btn secondary" style="min-height:36px;padding:6px 12px">${L('Schließen','Close')}</button></div><p class="muted" style="margin:4px 0 10px">${L('In Safari in 3 kurzen Schritten als echte Offline-App auf den Home-Bildschirm legen:','Add Nihongo to your home screen in Safari as a full offline app in 3 quick steps:')}</p><div class="ios-step"><span class="ios-num">1</span><div><b>${L('Unten in Safari auf Teilen tippen','Tap Share at the bottom in Safari')}</b><br><small class="muted">${L(`Das Symbol ${shareSvg} in der unteren Leiste.`,`The ${shareSvg} icon in the bottom bar.`)}</small></div></div><div class="ios-step"><span class="ios-num">2</span><div><b>${L('„Zum Home-Bildschirm“ wählen','Choose “Add to Home Screen”')}</b><br><small class="muted">${L('Im Menü etwas nach unten scrollen und antippen.','Scroll down in the menu and tap it.')}</small></div></div><div class="ios-step"><span class="ios-num">3</span><div><b>${L('Oben rechts auf „Hinzufügen“ tippen','Tap “Add” in the top right')}</b><br><small class="muted">${L('Danach startet Nihongo im Vollbild &amp; komplett offline.','After that, Nihongo launches fullscreen &amp; fully offline.')}</small></div></div><div class="ios-arrow-hint">${L('↓ Unten auf das Teilen-Symbol tippen ↓','↓ Tap the Share icon below ↓')}</div><button type="button" id="sheetCopyUrl" class="btn secondary wide">${L('🔗 Link kopieren','🔗 Copy link')}</button></div>`;
 }else{
  wrap.innerHTML=`<div class="install-sheet"><div class="row" style="margin-bottom:6px"><h3 style="margin:0">${L('🤖 Auf Android installieren','🤖 Install on Android')}</h3><button type="button" id="closeInstallSheet" class="btn secondary" style="min-height:36px;padding:6px 12px">${L('Schließen','Close')}</button></div><p class="muted" style="margin:4px 0 10px">${L('Falls der direkte Install-Button noch nicht erscheint (Chrome / Edge, z. B. Pixel 10):','If the direct install button does not appear yet (Chrome / Edge, e.g. Pixel 10):')}</p><div class="ios-step"><span class="ios-num">1</span><div><b>${L('Menü (⋮) oben rechts öffnen','Open the menu (⋮) top right')}</b><br><small class="muted">${L('In Chrome oder Edge auf die drei Punkte tippen.','Tap the three dots in Chrome or Edge.')}</small></div></div><div class="ios-step"><span class="ios-num">2</span><div><b>${L('„App installieren“ / „Zum Startbildschirm“','“Install app” / “Add to Home screen”')}</b><br><small class="muted">${L('Bestätigen – danach startet Nihongo offline als App.','Confirm — Nihongo will then launch offline as an app.')}</small></div></div><button type="button" id="sheetCopyUrl" class="btn secondary wide" style="margin-top:12px">${L('🔗 Link kopieren','🔗 Copy link')}</button></div>`;
 }
 let modalController=null;
 const close=()=>closeManagedModal(wrap);
 document.body.appendChild(wrap);
 wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
 const cl=wrap.querySelector('#closeInstallSheet');if(cl)cl.onclick=close;
 const cp=wrap.querySelector('#sheetCopyUrl');if(cp)cp.onclick=()=>copyAppLink(cp);
 modalController=bindModalA11y(wrap,{initialFocus:'#closeInstallSheet',onClose:close});
}
function renderHomeSetupBanner(){
 if(isStandaloneMode()||state.setupHintDismissed)return'';
 return `<section id="homeSetupBanner" class="card install-banner"><div class="ib-head"><b style="font-size:15px">${L('⚙️ Tipp vor dem Installieren: Einstellungen prüfen','⚙️ Tip before installing: Check Settings')}</b><button id="dismissSetupHint" type="button" class="ib-x" aria-label="${L('Einstellungshinweis ausblenden','Dismiss settings tip')}">×</button></div><p class="muted" style="margin:4px 0 10px">${L('Geh beim ersten Mal kurz die Einstellungen durch, bevor du die App herunterlädst – dort wählst du z. B. deine Wunsch-Icon-Farbe, dein Farb-Theme, aktive Lernstufen (A1–B2) &amp; Sprache.','Take a quick look at Settings on your first visit before installing the app — you can pick your preferred app icon color, color theme, active levels (A1–B2) &amp; language.')}</p><button id="openSetupSettings" type="button" class="btn secondary wide">${L('⚙️ Einstellungen öffnen','⚙️ Open Settings')}</button></section>`;
}
function renderHomeInstallBanner(){
 if(isStandaloneMode()||state.installDismissed)return'';
 const env=detectInstallEnv();
 let body='';
 if(env.isIOSSafari){
  body=`<p class="muted" style="margin:4px 0 10px">${L('Lege Nihongo als Offline-App auf deinen Home-Bildschirm.','Add Nihongo as an offline app to your home screen.')}</p><button id="openIosGuide" type="button" class="btn wide">${L('📲 iOS-Anleitung (3 Schritte)','📲 iOS guide (3 steps)')}</button>`;
 }else if(env.isIOSOther){
  body=`<p class="muted" style="margin:4px 0 10px">${L('Für die Offline-Installation bitte in <b>Safari</b> öffnen (In-App-Browser &amp; Chrome unterstützen „Zum Home-Bildschirm“ auf iOS eingeschränkt).','To install offline, please open in <b>Safari</b> (in-app browsers &amp; Chrome have limited “Add to Home Screen” support on iOS).')}</p><button id="copyAppUrl" type="button" class="btn wide">${L('🔗 Link kopieren','🔗 Copy link')}</button>`;
 }else if(deferredInstallPrompt){
  body=`<p class="muted" style="margin:4px 0 10px">${L('Startet im Vollbild, mit eigenem Icon &amp; komplett offline.','Launches fullscreen with its own icon &amp; fully offline.')}</p><button id="homePwaInstall" type="button" class="btn wide">${L('📲 App jetzt installieren','📲 Install app now')}</button>`;
 }else if(env.isAndroid){
  body=`<p class="muted" style="margin:4px 0 10px">${L('Startet im Vollbild &amp; komplett offline (z. B. Pixel 10).','Launches fullscreen &amp; fully offline (e.g. Pixel 10).')}</p><button id="openAndroidGuide" type="button" class="btn wide">${L('📲 Auf Android installieren','📲 Install on Android')}</button>`;
 }else{
  body=`<p class="muted" style="margin:4px 0 10px">${L('Öffne diesen Link auf dem Handy (iOS Safari oder Android Chrome), um Nihongo offline zu installieren.','Open this link on your phone (iOS Safari or Android Chrome) to install Nihongo offline.')}</p><button id="copyAppUrl" type="button" class="btn secondary wide">${L('🔗 Link fürs Handy kopieren','🔗 Copy link for phone')}</button>`;
 }
 return `<section id="homeInstallBanner" class="card install-banner"><div class="ib-head"><b style="font-size:15px">${L('📲 Nihongo als App installieren','📲 Install Nihongo as an app')}</b><button id="dismissInstall" type="button" class="ib-x" aria-label="${L('Installationshinweis ausblenden','Dismiss install banner')}">×</button></div>${body}</section>`;
}
function bindInstallActions(root){
 const iosBtn=root.querySelector('#openIosGuide');if(iosBtn)iosBtn.onclick=()=>openInstallSheet('ios');
 const andBtn=root.querySelector('#openAndroidGuide');if(andBtn)andBtn.onclick=()=>openInstallSheet('android');
 const cpBtn=root.querySelector('#copyAppUrl');if(cpBtn)cpBtn.onclick=()=>copyAppLink(cpBtn);
 const pwaBtn=root.querySelector('#homePwaInstall,#pwaInstall');if(pwaBtn)pwaBtn.onclick=async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();try{await deferredInstallPrompt.userChoice}catch{}deferredInstallPrompt=null;render()};
 const disBtn=root.querySelector('#dismissInstall');if(disBtn)disBtn.onclick=()=>{state.installDismissed=true;save();const bn=root.querySelector('#homeInstallBanner');if(bn)bn.remove()};
 const showBtn=root.querySelector('#showInstallBanner');if(showBtn)showBtn.onclick=()=>{state.installDismissed=false;save();tab='home';render()};
}
const TUTORIAL_STEPS=[
 {tab:'home',grp:'home',badge:'🏠 Start',title:'Startseite & tägliche Routine',intro:'Die Startseite ist dein Cockpit: Sie zeigt deinen Lernstand und bringt dich mit einem Tipp in die nächste sinnvolle Einheit.',points:[
  ['🎯','Tagesziel (10–50 Antworten)','Zeigt dir live, wie viele Antworten heute noch fehlen, plus deine heutigen XP und fälligen Wiederholungen.'],
  ['🛡️','Streak-Schutz','1 Pausentag pro Woche rettet automatisch deine Lernserie, falls du mal einen Tag aussetzen musst.'],
  ['🎯','Heute-Mix (3 / 5 / 10 Min.)','Geführte Session aus fälligen SRS-Wörtern, Problemwörtern, Grammatik, Hören & Alltag – mit Bonus-XP & Auswertung.'],
  ['✨','Kompakt-Startseite','Hält Fokus & Tagesziel sofort oben sichtbar – Wort/Fakt des Tages & Lernweg klappst du per 1-Tipp jederzeit auf.'],
  ['🌸','Wort des Tages','Jeden Tag ein neues Wort passend zu deinem Niveau – mit Vorlesen und 1-Tipp-Merken.'],
  ['🗓️','Tägliche 3 Mini-Quests','Jeden Tag 3 wechselnde Mini-Aufgaben (z. B. 1 Mini-Game, 5 Karteikarten, 1 Drill) – je +15 XP, alle 3 geschafft = +25 Bonus-XP. Antippen führt direkt hin.'],
  ['💡','Fakt des Tages','Jeden Tag ein spannender Kultur- oder Sprachfakt zu einer echten Vokabel – mit Vorlesen, Merken und Durchblättern.']
 ],tip:'Starte jeden Tag mit dem Heute-Mix (3 Min.) oder den fälligen Wiederholungen – das hält deinen Streak mühelos am Leben.',goLabel:'Zur Startseite →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="76" height="18" rx="9" fill="var(--accent-soft)"/><text x="56" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">Level 1 · ✨</text><rect x="18" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="55" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">120</text><text x="55" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">XP</text><rect x="103" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="140" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">5 🔥</text><text x="140" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">Lerntage</text><rect x="188" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="225" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">12/20</text><text x="225" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">Tagesziel</text><rect x="18" y="88" width="244" height="10" rx="5" fill="var(--border)"/><rect x="18" y="88" width="152" height="10" rx="5" fill="var(--accent)"/><rect x="18" y="103" width="90" height="8" rx="4" fill="var(--accent-2)" opacity=".55"/></svg>'},
 {tab:'learn',grp:'learn',badge:'📚 Lernen',title:'Lektionen & Kanji-Regeln',intro:'Im Lernen-Tab findest du den gesamten strukturierten Wortschatz – sauber sortiert nach Niveau und Themenbereichen.',points:[
  ['📚','5.479 Einträge in 125 Themen','Aufgeteilt in 8 aufklappbare Gruppen – inklusive 4 eigener Satz-Lektionen (120 Alltagssätze), Urlaub, Essen, Anime & Gaming.'],
  ['🈶','Klare Kanji-Regel','A1 & A2 sind strikt ohne Kanji. Ab B1 ist die Kanji-Hilfe optional zuschaltbar, B2 zeigt Kanji.'],
  ['🔍','Themensuche & Level-Chips','Filtere direkt nach A1/N5 bis B2/N2 oder tippe einen Begriff wie „Reise“ oder „Anime“ ein.'],
  ['✏️','Freie Lektionswahl & Korrekturen','Springe ohne Sperre direkt in jede Lektion und passe einzelne Übersetzungen dauerhaft über ✏️ an.']
 ],tip:'Wenn du neu anfängst, starte mit Hiragana & Katakana und bleibe bei A1/A2 – dort brauchst du noch kein einziges Kanji.',goLabel:'Lektionen öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="52" height="22" rx="11" fill="var(--accent)"/><text x="44" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">A1 · N5</text><rect x="78" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="104" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">A2 · N4</text><rect x="138" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="164" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">B1 · N3</text><rect x="198" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="224" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">B2 · N2</text><rect x="18" y="50" width="118" height="56" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="32" y="74" font-size="16">🌸</text><text x="56" y="71" font-size="10" font-weight="700" fill="var(--text)">Hiragana</text><text x="56" y="84" font-size="8" fill="var(--muted)">46 Silben</text><rect x="32" y="92" width="90" height="5" rx="2.5" fill="var(--accent)" opacity=".7"/><rect x="144" y="50" width="118" height="56" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="158" y="74" font-size="16">🍜</text><text x="182" y="71" font-size="10" font-weight="700" fill="var(--text)">Alltag &amp; Reise</text><text x="182" y="84" font-size="8" fill="var(--muted)">ohne Kanji</text><rect x="158" y="92" width="60" height="5" rx="2.5" fill="var(--accent-2)" opacity=".8"/></svg>'},
 {tab:'review',grp:'review',badge:'🔁 Üben',title:'Karteikarten & Smartes Wiederholen (SRS)',intro:'Damit du Gelerntes nicht vergisst, plant Nihongo Wiederholungen automatisch – und bündelt Karteikarten & SRS-Lückentext hier.',points:[
  ['🃏','Flip-&-Swipe-Karteikarten','Antippen zum Umdrehen, links wischen = Nochmal, rechts = Gut. Mit vier Bewertungen: Nochmal, Schwer, Gut und Einfach. Quelle frei wählbar (Fällige, Lesezeichen, A1–B2).'],
  ['🔁','Intelligentes SRS (SM-2) & Lückentext','Merkt sich für jedes Wort, wie sicher du bist, und bietet fällige Wörter auch direkt als dynamischen SRS-Lückentext.'],
  ['🎯','Problemwörter, Schwächen- & Verwechslungs-Radar','Zeigt dir deine 3 schwächsten Themen und häufig verwechselte Wortpaare – mit direktem Duell-Start.'],
  ['📊','2 Reiter: Jetzt üben & Statistik','Im Reiter „Jetzt üben“ liegen SRS, Karteikarten, Lückentext, Vorhersage/Urlaubs-Pause & Radar – in „Statistik & Reise“ Heatmap, Streak-Rekord, Shinkansen-Karte, JLPT-Kompass, PDF-Bericht & 12+1 Abzeichen.']
 ],tip:'Nutze „Fällige als Karteikarten“ im Üben-Tab für schnelles Wiederholen zwischendurch – jede Bewertung aktualisiert direkt dein SRS.',goLabel:'Üben öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><g transform="rotate(-4 74 62)"><rect x="22" y="20" width="104" height="82" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="2"/><text x="74" y="56" text-anchor="middle" font-size="20" font-weight="800" fill="var(--text)">ねこ</text><line x1="40" y1="68" x2="108" y2="68" stroke="var(--border)" stroke-width="2"/><text x="74" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Katze · ↻</text></g><text x="150" y="30" font-size="9" font-weight="700" fill="var(--muted)">7-Tage-Aktivität</text><rect x="150" y="70" width="13" height="28" rx="4" fill="var(--accent-2)" opacity=".4"/><rect x="167" y="56" width="13" height="42" rx="4" fill="var(--accent-2)" opacity=".65"/><rect x="184" y="76" width="13" height="22" rx="4" fill="var(--accent-2)" opacity=".45"/><rect x="201" y="48" width="13" height="50" rx="4" fill="var(--accent-2)" opacity=".8"/><rect x="218" y="62" width="13" height="36" rx="4" fill="var(--accent-2)" opacity=".7"/><rect x="235" y="42" width="13" height="56" rx="4" fill="var(--accent)"/><text x="150" y="109" font-size="8" fill="var(--muted)">← Schwer</text><text x="224" y="109" font-size="8" font-weight="700" fill="var(--accent)">Gut →</text></svg>'},
 {tab:'practice',grp:'practice',badge:'🗣️ Praxis',title:'Dialoge, Alltags-Szenarien & Hören',intro:'Übe echtes Japanisch in typischen Situationen – mit Audio-Ausgabe, Chat-Rollenspielen und einem Modus für unterwegs.',points:[
  ['🛒','15 interaktive Mini-Szenarien','Konbini, Ramen, Bahnhof, Café, Hotel, Apotheke, Izakaya, Post u. v. m. als Chat-Rollenspiel in reinem Kana mit direktem Feedback.'],
  ['💬','110 Dialoge (A1–B2)','Alltagsgespräche mit Satz-für-Satz-Audio, Übersetzung und Verständnisfragen.'],
  ['🎧','12 Hörtests & Shadowing-Studio','Zuhören, passende Antwort wählen und im Shadowing-Studio lokal aufnehmen &amp; im A/B-Vergleich gegenhören.'],
  ['🚇','Pendler-Modus 2.0 (Audio-Loop)','Hands-Free Hörschleife inkl. Bluetooth-/Sperrbildschirm-Steuerung (MediaSession) – ideal für unterwegs.'],
  ['🎤','Karaoke-Mitlesen','In Dialogen & Lesetexten liest die App Satz für Satz vor und hebt die aktuelle Zeile live hervor – mit Pause, Stopp & Tempo 0,7× bis 1,0×.'],
  ['🏪','Simulatoren & Kana-Flick-Trainer','Interaktive Konbini-, Fahrkartenautomat-, Ramen- & Hotel-Simulatoren plus 12-Tasten-Wischlayout-Trainer für schnelles Tippen.'],
  ['✨','Register, Reader & Fokus','Locker/Standard/Höflich vergleichen, eigene Texte mit ＋ SRS lesen, Fokus-Timer (Pomodoro + Ambient) & Mikrofon-Sprach-Check.'],
  ['⭐','4 Gruppen, Favoriten & Filter','Alle 18 Praxis-Tools sauber in 4 Gruppen sortiert – mit ☆ anpinnen, zuletzt genutzt oben & Live-Filter.']
 ],tip:'Stelle in den Einstellungen das Sprechtempo auf 0,7× (Langsam), wenn dir Dialoge am Anfang noch zu schnell sind.',goLabel:'Praxis öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="150" height="34" rx="12" fill="var(--accent-soft)"/><text x="30" y="39" font-size="11" font-weight="700" fill="var(--accent)">いらっしゃいませ！</text><rect x="86" y="58" width="176" height="28" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="98" y="76" font-size="10.5" font-weight="600" fill="var(--text)">らーめんを ください 🙏</text><g fill="var(--accent)"><rect x="24" y="96" width="5" height="8" rx="2.5"/><rect x="33" y="92" width="5" height="14" rx="2.5"/><rect x="42" y="89" width="5" height="18" rx="2.5"/><rect x="51" y="93" width="5" height="12" rx="2.5"/><rect x="60" y="96" width="5" height="8" rx="2.5"/></g><text x="76" y="103" font-size="9" fill="var(--muted)">Audio · 0.85× · Pendler-Modus</text><circle cx="242" cy="35" r="16" fill="var(--accent)" opacity=".15"/><text x="242" y="40" text-anchor="middle" font-size="15">🎧</text></svg>'},
 {tab:'numListen',grp:'practice',badge:'🎧 Hören, Tempo & Games',title:'Hörtrainer, 60s-Blitz, Diktat & Mini-Games',intro:'Schärfe dein Gehör für Preise & Uhrzeiten – oder spiele eine schnelle Runde mit deinen 5.479 Einträgen.',points:[
  ['💴','Zahlen-, Preis-, Zeit- & Wochentag-Hörtrainer','Endlos-Generator für Yen-Preise, große Zahlen (まん), Uhrzeiten, Daten & Wochentage inkl. Lautwechsel.'],
  ['🪧','Schilder & Speisekarten','36 echte Katakana-Schilder, Automaten & Menüs – umschaltbar zwischen horizontal & vertikal.'],
  ['⚡','60-Sekunden-Blitz & Diktat','Reaktions-Quiz auf Zeit sowie Hör-Diktat mit genauer Wort-Diff-Ansicht und Live-IME.'],
  ['🎮','19 Offline-Mini-Games in 4 Kategorien','Wort & Silben, Tempo & Arcade (inkl. 60s-Blitz), Rätsel & Brett sowie Hören & Memory – mit Live-Suche, Wortschatz-Filter (Alle, Gelernt, A1–B2, eigene Decks) und lokalen Highscores.'],
  ['🔤','Live-Romaji → Hiragana (IME)','Tippe einfach „ohayou“ in lateinischen Buchstaben – die App wandelt es live in おはよう um.']
 ],tip:'Preise und Uhrzeiten sind im Japan-Urlaub am wichtigsten – und eine Runde Shiritori oder Memory macht Vokabeln nebenbei spielerisch.',goLabel:'Zahlen-Trainer öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="114" height="44" rx="12" fill="var(--accent-soft)"/><text x="75" y="36" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent)">PREIS HÖREN</text><text x="75" y="54" text-anchor="middle" font-size="17" font-weight="800" fill="var(--text)">¥1,350</text><rect x="144" y="18" width="60" height="44" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="174" y="36" text-anchor="middle" font-size="8.5" fill="var(--muted)">UHR</text><text x="174" y="53" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text)">4:30</text><rect x="212" y="18" width="50" height="44" rx="12" fill="var(--accent)"/><text x="237" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">BLITZ</text><text x="237" y="53" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">60s</text><rect x="18" y="72" width="244" height="34" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="30" y="93" font-size="11" fill="var(--muted)">ohayou →</text><text x="90" y="93" font-size="13" font-weight="800" fill="var(--accent)">おはよう</text><text x="200" y="93" font-size="10" font-weight="700" fill="var(--ok-border)">✓ Diff OK</text></svg>'},
 {tab:'reading',grp:'practice',badge:'📖 Lesen & Grammatik',title:'Lesen, Schreiben & Spezial-Drills',intro:'Von kurzen A1-Texten bis zu gezielten Grammatik-Übungen – alles, um Sätze wirklich zu verstehen und selbst zu bauen.',points:[
  ['📖','204 Lesetexte','Mit Suche, Level-Filter, Vokabelhilfe, Satzanalyse und Verständnisfragen für A1 bis B2.'],
  ['✍️','Schreibstudio (16 Aufgaben)','Schreibe eigene kurze Texte mit regelbasiertem Feedback und optionaler Musterlösung.'],
  ['🧩','200 Grammatikregeln & 120 Satzbau-Übungen','Durchsuchbare Referenz plus 120 Satzbau-Baukasten- & Lückentext-Aufgaben (A1–B2) sowie Tipp-Übungen mit XP & Streak.'],
  ['🎯','8 Spezial-Drills','Konjugation mit Niveau-Filter, Partikeln, Zählwörter, Keigo, Transitiv/Intransitiv, Onomatopoesie, Pitch-Accent-Guide &amp; Kana-Verwechslung/Lautlängen (ぬ/め, シ/ツ, きて/きって).'],
  ['🧩','Offline-Satz-Zerleger','Färbt Partikeln wie は/が/を/に mit Kurz-Erklärung ein und macht bekannte Wörter antippbar – auch direkt aus jedem Lesetext.']
 ],tip:'Wenn dich Partikeln wie は/が/を/に verwirren, mache im Praxis-Tab gezielt den Partikel-Spezialtrainer.',goLabel:'Lesetraining öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="144" height="88" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="30" y="36" font-size="9" font-weight="700" fill="var(--accent)">📖 LESETEXT · A1</text><rect x="30" y="45" width="116" height="7" rx="3.5" fill="var(--text)" opacity=".7"/><rect x="30" y="59" width="98" height="7" rx="3.5" fill="var(--muted)" opacity=".45"/><rect x="30" y="73" width="108" height="7" rx="3.5" fill="var(--muted)" opacity=".35"/><rect x="30" y="88" width="52" height="10" rx="5" fill="var(--accent-soft)"/><text x="56" y="96" text-anchor="middle" font-size="7.5" font-weight="700" fill="var(--accent)">Vokabelhilfe</text><rect x="174" y="18" width="88" height="24" rx="8" fill="var(--accent)"/><text x="218" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">は · が · を</text><rect x="174" y="49" width="88" height="24" rx="8" fill="var(--accent-soft)"/><text x="218" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">Konjugation</text><rect x="174" y="80" width="88" height="26" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/><path d="M188 97 H204 V88 H228 V97 H248" fill="none" stroke="var(--accent-2)" stroke-width="2.5" stroke-linecap="round"/><text x="218" y="103" text-anchor="middle" font-size="7" fill="var(--muted)">Pitch-Accent</text></svg>'},
 {tab:'canvas',grp:'practice',badge:'🖌️ Schrift & Kanji',title:'Zeichen-Canvas, Kanji-Familien & Radikale',intro:'Zeichne japanische Schriftzeichen im Praxis-Tab nach – und lerne Kanji unter „Mehr“ über Wortfamilien und den Radikal-Baukasten.',points:[
  ['🖌️','Zeichen-Canvas (in Praxis)','Alle Hiragana, Katakana und Basis-Kanji frei üben, löschen und sofort neu zeichnen.'],
  ['🔢','Strichreihenfolge-Hinweise','Nummerierte Startpunkte und Richtungspfeile zeigen dir genau den richtigen Aufbau (ein-/ausblendbar).'],
  ['漢','Kanji-Wortfamilien (in Mehr)','Vernetzt B1/B2-Kanji über gemeinsame Bestandteile, damit du dir mehrere Wörter auf einmal merkst.'],
  ['部','Radikal-Baukasten (in Mehr)','Erkunde B1/B2-Kanji-Bausteine, kombiniere sie und teste dein Wissen im Lesequiz.']
 ],tip:'Schalte im Canvas zuerst die Strichfolge an und blende sie nach 2–3 Versuchen aus, um aus dem Gedächtnis zu zeichnen.',goLabel:'Zeichen-Canvas öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="24" y="18" width="96" height="88" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-dasharray="4 3"/><line x1="72" y1="18" x2="72" y2="106" stroke="var(--border)" stroke-dasharray="3 3"/><line x1="24" y1="62" x2="120" y2="62" stroke="var(--border)" stroke-dasharray="3 3"/><text x="72" y="79" text-anchor="middle" font-size="52" font-weight="700" fill="var(--accent)" opacity=".85">あ</text><circle cx="46" cy="36" r="8" fill="var(--accent-2)"/><text x="46" y="39" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">1</text><line x1="56" y1="36" x2="94" y2="36" stroke="var(--accent-2)" stroke-width="2.5" stroke-linecap="round"/><rect x="138" y="18" width="122" height="40" rx="12" fill="var(--accent-soft)"/><text x="154" y="45" font-size="22" font-weight="800" fill="var(--accent)">日</text><text x="184" y="36" font-size="10" font-weight="700" fill="var(--text)">Wortfamilie</text><text x="184" y="49" font-size="8.5" fill="var(--muted)">日本 · 毎日 · 休日</text><rect x="138" y="66" width="122" height="40" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="150" y="83" font-size="9.5" font-weight="700" fill="var(--text)">💡 Eselsbrücke</text><text x="150" y="96" font-size="8.5" fill="var(--muted)">Merkhilfen + Lesequiz</text></svg>'},
 {tab:'exams',grp:'more',badge:'🎯 Prüfungen & Plan',title:'Prüfungen (N5–N2), Wochenplan & Journal',intro:'Prüfe deinen echten Lernstand unter prüfungsnahen Bedingungen und plane deinen Fortschritt Woche für Woche.',points:[
  ['🎯','4-teilige Prüfungen (A1–B2)','Wortschatz, Hören, Lesen & Schreiben mit detaillierter Auswertung und persönlichen Tipps.'],
  ['⏱️','Optionaler 15-Min-Timer','Schalte den Countdown zu, wenn du echtes JLPT-Gefühl (N5 bis N2) simulieren möchtest.'],
  ['🧭','Geführte Lernpläne & Wochenplan','Arbeite dich mit dem „Roten Faden“ Tag für Tag durch fertige Kombinationen aus Lektionen & Praxis.'],
  ['📝','Lernjournal & 📄 PDF-Bericht','Speichere eigene japanische Texte lokal und drucke deinen Fortschritt jederzeit im Üben-Tab als Bericht aus.']
 ],tip:'Mache die A1-Prüfung einmal ohne Timer zum Kennenlernen – und danach einmal mit 15-Min-Timer als echten Check.',goLabel:'Prüfungen öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="20" width="128" height="84" rx="12" fill="var(--surface-soft)" stroke="var(--accent)" stroke-width="2"/><rect x="28" y="30" width="52" height="18" rx="9" fill="var(--accent)"/><text x="54" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">A1 · N5</text><text x="134" y="42" text-anchor="end" font-size="9" font-weight="700" fill="var(--muted)">⏱ 15:00</text><text x="28" y="66" font-size="11" font-weight="800" fill="var(--text)">Übungsprüfung</text><text x="28" y="80" font-size="8.5" fill="var(--muted)">4 Teile + Feedback</text><text x="28" y="95" font-size="9.5" font-weight="700" fill="var(--ok-border)">✓ 90 % bestanden</text><rect x="158" y="20" width="104" height="39" rx="10" fill="var(--accent-soft)"/><text x="170" y="38" font-size="9.5" font-weight="700" fill="var(--accent)">🗺️ Woche 1</text><text x="170" y="51" font-size="8.5" fill="var(--muted)">3/5 Aufgaben</text><rect x="158" y="65" width="104" height="39" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="170" y="83" font-size="9.5" font-weight="700" fill="var(--text)">📝 Journal</text><text x="170" y="96" font-size="8.5" fill="var(--muted)">📄 PDF-Bericht</text></svg>'},
 {tab:'travelGuide',grp:'more',badge:'🧭 Reise, Medien & Wörter',title:'Reise-Guide, Konjugator & Eigene Decks',intro:'Ideal für unterwegs, zum Nachschlagen und für deine eigenen Vokabel- & Lesezeichen-Decks.',points:[
  ['🧭','Alltags- & Reise-Sprachführer (120 Sätze)','Fertige Sätze in 12 Kategorien inkl. Suche & Vollbild-Zeigekarte (100 % offline).'],
  ['📐','Wörterbuch, Konjugator & Korrekturen','Unter „Mehr“ (3 aufklappbare Gruppen mit Suche) findest du alle 5.479 Einträge, deine Merkliste, Korrigierte Übersetzungen und den Formen-Rechner für ます, て, た, ない & mehr.'],
  ['📁','Eigene Vokabeln & Lern-Decks (Lesezeichen 2.0)','Ergänze fehlende Wörter oder bündele Favoriten in eigenen Decks – direkt spielbar in Quiz & Mini-Games.'],
  ['📺','YouTube/YT Music & CSV/Anki','Kuratierte Kanäle nach A1–B2 sowie CSV/Anki-Export & -Import im Handumdrehen.']
 ],tip:'Im Restaurant oder Bahnhof einfach auf „Zeigekarte“ tippen und das Handy hinhalten – funktioniert 100 % offline.',goLabel:'Reise-Guide öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="150" height="88" rx="12" fill="var(--accent-soft)"/><text x="93" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">📱 VOLLBILD-ZEIGEKARTE</text><text x="93" y="68" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text)">おてあらいは</text><text x="93" y="88" text-anchor="middle" font-size="10" fill="var(--muted)">Wo ist die Toilette?</text><rect x="180" y="18" width="82" height="40" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="221" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">+ Wort</text><text x="221" y="50" text-anchor="middle" font-size="8.5" fill="var(--muted)">im SRS</text><rect x="180" y="66" width="82" height="40" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="221" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">CSV / Anki</text><text x="221" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)">Ex- &amp; Import</text></svg>'},
 {tab:'settings',grp:'more',badge:'💾 Offline & Backup',title:'Offline-PWA, Backup, Themes & Steuerung',intro:'Alle Daten gehören dir und bleiben auf deinem Gerät. In den Einstellungen passt du Look, Audio und Sicherungen an.',points:[
  ['📦','100 % lokal in IndexedDB','Kein Konto, kein Tracking, keine Cloud-Pflicht – die App läuft vollständig offline.'],
  ['💾','Auto-Backup, Erinnerung & Transfer (Code/QR)','Optionales Auto-Backup beim Verlassen (max. 1×/Tag), lokaler Snapshot sowie Offline-Geräte-Transfer per Code oder QR.'],
  ['📲','App-Install & 📷 Offline-QR','Lege Nihongo auf den Home-Bildschirm (iPhone & Android) oder öffne den Link per QR-Code am Handy.'],
  ['🎨','Themes, App-Icon & saisonale Effekte','8 japanische Farb-Themes + tägliches Zufalls-Theme + 10 Feiertags-Themes (mit automatischer Rückkehr), änderbares App-Icon (inkl. Pastell-Rosa #f6bfca, Farbwahl & PNG-Download), saisonale Effekte, Dark Mode, Hochkontrast & Schriftgröße.'],
  ['⌨️','Sprache, Suche, Audio & Shortcuts','On-the-fly DE/EN-Umschalter & Globale Schnellsuche (🔍 / Taste /) im Header, Web-Audio/Haptik, optionales Auto-Weiter, .ics-Erinnerung & Tasten 1–6 / Leertaste / Enter / Esc.'],
  ['🎯','Aktive Lernstufen (A1–B2)','Blende A1, A2, B1 und B2 jederzeit in den Einstellungen ein oder aus – dein gespeicherter Fortschritt bleibt immer erhalten.']
 ],tip:'Sichere nach größeren Lernphasen einmal manuell über „Backup jetzt sichern“, besonders auf iOS Safari.',goLabel:'Einstellungen öffnen →',svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="26" y="16" width="58" height="92" rx="12" fill="var(--surface-soft)" stroke="var(--text)" stroke-width="2"/><rect x="35" y="25" width="40" height="58" rx="6" fill="var(--accent-soft)"/><circle cx="55" cy="54" r="14" fill="var(--accent)"/><text x="55" y="59" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">✓</text><rect x="46" y="92" width="18" height="4" rx="2" fill="var(--muted)" opacity=".6"/><rect x="106" y="20" width="96" height="36" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="116" y="37" font-size="9.5" font-weight="700" fill="var(--text)">💾 backup.json</text><text x="116" y="49" font-size="8" fill="var(--muted)">max. 1× / Tag</text><rect x="106" y="64" width="96" height="36" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/><text x="116" y="81" font-size="9.5" font-weight="700" fill="var(--accent)">● Offline bereit</text><text x="116" y="93" font-size="8" fill="var(--muted)">IndexedDB lokal</text><rect x="212" y="30" width="46" height="46" rx="8" fill="#fff" stroke="var(--border)"/><path d="M219 37h12v12h-12zM239 37h12v12h-12zM219 57h12v12h-12zM239 57h5v5h-5zM246 64h5v5h-5z" fill="#111"/></svg>'}
];
function renderHomeTutorialBanner(){
 if(state.tutorialSeen)return'';
 return `<section id="tutorialBanner" class="card tut-banner"><div class="ib-head"><b style="font-size:15px">${L('🎓 Neu hier? Ausführliche App-Tour','🎓 New here? Full App Tour')}</b><button id="dismissTutorial" type="button" class="ib-x" aria-label="${L('Tour-Hinweis ausblenden','Dismiss tour banner')}">×</button></div><p class="muted" style="margin:4px 0 10px">${L('In 10 kurzen Kapiteln siehst du genau, was jedes Feature kann – von Lektionen &amp; Karteikarten über Hörtrainer &amp; Canvas bis zu Prüfungen &amp; Backup.','In 10 short chapters, see what every feature does — from lessons &amp; flashcards to audio trainers, canvas, exams &amp; backup.')}</p><button id="startTutorialBtn" type="button" class="btn wide">${L('✨ App-Tour starten (10 Kapitel)','✨ Start App Tour (10 chapters)')}</button></section>`;
}
function openTutorial(startIdx=0){
 const old=$('#tutorialModal');if(old)closeManagedModal(old,false);
 let idx=Math.max(0,Math.min(TUTORIAL_STEPS.length-1,startIdx));
 const enTut=(EN().tutorial)||[];
 const tabs=isEn()?[['home','🏠 Home'],['learn','📚 Learn'],['practice','🗣️ Practice'],['review','🔁 Review'],['more','⚙️ More']]:[['home','🏠 Start'],['learn','📚 Lernen'],['practice','🗣️ Praxis'],['review','🔁 Üben'],['more','⚙️ Mehr']];
 const wrap=document.createElement('div');
 wrap.id='tutorialModal';wrap.className='tut-bg';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-labelledby','tutTitle');
 let modalController=null;
 const closeTutorial=(markSeen=true)=>{
  closeManagedModal(wrap);
  if(markSeen){state.tutorialSeen=true;save();const bn=$('#tutorialBanner');if(bn)bn.remove()}
 };
 const stepData=i=>{const base=TUTORIAL_STEPS[i];return(isEn()&&enTut[i])?{...base,...enTut[i]}:base};
 const localizeTutSvg=svg=>{
  if(!isEn())return svg;
  const pairs=[
   ['Lerntage','Streak'],['Tagesziel','Daily Goal'],['46 Silben','46 kana'],['Alltag &amp; Reise','Daily &amp; Travel'],['ohne Kanji','no Kanji'],
   ['Katze · ↻','Cat · ↻'],['7-Tage-Aktivität','7-Day Activity'],['← Schwer','← Again'],['Gut →','Good →'],
   ['Pendler-Modus','Commuter Mode'],['PREIS HÖREN','LISTEN PRICE'],['UHR','TIME'],
   ['LESETEXT · A1','READING · A1'],['Vokabelhilfe','Vocab help'],['Konjugation','Conjugation'],
   ['Wortfamilie','Word family'],['Eselsbrücke','Mnemonic'],['Merkhilfen + Lesequiz','Mnemonics + quiz'],
   ['Übungsprüfung','Mock Exam'],['4 Teile + Feedback','4 parts + feedback'],['✓ 90 % bestanden','✓ 90% passed'],['Woche 1','Week 1'],['3/5 Aufgaben','3/5 tasks'],['PDF-Bericht','PDF Report'],
   ['VOLLBILD-ZEIGEKARTE','FULLSCREEN SHOW-CARD'],['Wo ist die Toilette?','Where is the restroom?'],['+ Wort','+ Word'],['im SRS','in SRS'],['Ex- &amp; Import','Ex- &amp; Import'],
   ['max. 1× / Tag','max. 1× / day'],['Offline bereit','Ready offline'],['IndexedDB lokal','Local IndexedDB']
  ];
  let out=svg;for(const [de,en] of pairs)out=out.replaceAll(de,en);return out;
 };
 const draw=()=>{
  const st=stepData(idx),activeGrp=st.grp||'home',isLast=idx===TUTORIAL_STEPS.length-1;
  wrap.innerHTML=`<div class="tut-card"><div class="row" style="gap:8px;align-items:center"><span class="pill" style="background:var(--accent-soft);color:var(--accent)">${st.badge}</span><div style="display:flex;align-items:center;gap:8px"><small class="muted" style="font-weight:700">${idx+1} / ${TUTORIAL_STEPS.length}</small><button id="tutClose" type="button" class="btn secondary" style="min-height:36px;padding:6px 11px" aria-label="${L('Tour schließen','Close tour')}">✕</button></div></div><select id="tutSelect" class="tut-jump-select" aria-label="${L('Kapitel wählen','Choose chapter')}">${TUTORIAL_STEPS.map((_,i)=>{const sd=stepData(i);return `<option value="${i}" ${i===idx?'selected':''}>${i+1}. ${esc(sd.title)}</option>`}).join('')}</select><div class="tut-visual">${localizeTutSvg(st.svg)}<div class="tut-minibar">${tabs.map(([id,lbl])=>`<span class="${id===activeGrp?'on':''}">${lbl}</span>`).join('')}</div></div><h3 id="tutTitle" style="margin:0 0 5px">${esc(st.title)}</h3><p class="muted" style="margin:0;line-height:1.45">${esc(st.intro)}</p><ul class="tut-points">${st.points.map(([ico,name,desc])=>`<li><span class="tp-ico" aria-hidden="true">${ico}</span><div><b>${esc(name)}</b><br><span class="muted" style="font-size:12.5px">${esc(desc)}</span></div></li>`).join('')}</ul><div class="tut-tip">💡 <b>${L('Tipp','Tip')}:</b> ${esc(st.tip)}</div><button id="tutJump" type="button" class="btn secondary wide" style="min-height:40px;margin-bottom:8px">${esc(st.goLabel)}</button><div class="tut-dots">${TUTORIAL_STEPS.map((_,i)=>`<button type="button" class="tut-dot ${i===idx?'on':''}" data-tut-dot="${i}" aria-label="${L('Kapitel','Chapter')} ${i+1}"></button>`).join('')}</div><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="tutPrev" type="button" class="btn secondary" style="flex:1;min-height:44px" ${idx===0?'disabled':''}>${L('← Zurück','← Back')}</button><button id="tutNext" type="button" class="btn" style="flex:1.25;min-height:44px">${isLast?L("Los geht's! 🎉","Let's go! 🎉"):L('Weiter →','Next →')}</button></div></div>`;
  const card=wrap.querySelector('.tut-card');
  card.scrollTop=0;
  let sx=0,sy=0;
  card.addEventListener('pointerdown',e=>{if(e.target.closest('button,select'))return;sx=e.clientX;sy=e.clientY},{passive:true});
  card.addEventListener('pointerup',e=>{if(!sx)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=0;sy=0;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;if(dx<0&&idx<TUTORIAL_STEPS.length-1){idx++;draw()}else if(dx>0&&idx>0){idx--;draw()}},{passive:true});
  wrap.querySelector('#tutSelect').onchange=e=>{idx=Number(e.target.value);draw()};
  wrap.querySelector('#tutClose').onclick=()=>closeTutorial(true);
  wrap.querySelector('#tutPrev').onclick=()=>{if(idx>0){idx--;draw()}};
  wrap.querySelector('#tutNext').onclick=()=>{if(isLast)closeTutorial(true);else{idx++;draw()}};
  wrap.querySelector('#tutJump').onclick=()=>{const dest=st.tab;closeTutorial(true);stopMic();stopCommuter();stopBlitz();stopExamTimer();stopGames();stopKaraoke();stopFocusTimer();fcState=null;nlState=null;scnState=null;simState=null;flickState=null;registerState=null;radState=null;srsClozeState=null;speechCheckState=null;showCardPhrase=null;drillState=null;kanjiQuizState=null;todayMixState=null;session=null;lesson=null;selectedUnit=null;tab=dest;render()};
  wrap.querySelectorAll('[data-tut-dot]').forEach(b=>b.onclick=()=>{idx=Number(b.dataset.tutDot);draw()});
  if(modalController)setTimeout(modalController.focus,0);
 };
 const onKey=e=>{
  if(e.key==='ArrowRight'&&idx<TUTORIAL_STEPS.length-1){e.preventDefault();idx++;draw();return true}
  if(e.key==='ArrowLeft'&&idx>0){e.preventDefault();idx--;draw();return true}
  return false
 };
 wrap.addEventListener('click',e=>{if(e.target===wrap)closeTutorial(true)});
 draw();
 document.body.appendChild(wrap);
 modalController=bindModalA11y(wrap,{initialFocus:'#tutClose',onClose:()=>closeTutorial(true),onKey});
}
function showSwToast(msg,actionLabel,onAction,autoHideMs=0){
 const old=$('#swToast');if(old)old.remove();
 const t=document.createElement('div');t.id='swToast';t.className='sw-toast';t.setAttribute('role','status');
 const sp=document.createElement('span');sp.textContent=msg;t.appendChild(sp);
 if(actionLabel&&onAction){const b=document.createElement('button');b.type='button';b.textContent=actionLabel;b.onclick=()=>{t.remove();onAction()};t.appendChild(b)}
 document.body.appendChild(t);
 if(autoHideMs>0)setTimeout(()=>{if(t.parentNode)t.remove()},autoHideMs);
}
// Punkt 104: Reiner JS/SVG Offline-QR-Code-Generator (ISO/IEC 18004, Byte Mode, ECL L, V1–V8)
const _QR_CAP=[0,19,34,55,80,108,136,156,194];
const _QR_EC=[0,7,10,15,20,26,18,20,24];
const _QR_BLKS=[0,[[1,19]],[[1,34]],[[1,55]],[[1,80]],[[1,108]],[[2,68]],[[2,78]],[[2,97]]];
const _QR_ALIGN={2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34],7:[6,22,38],8:[6,24,42]};
const _QR_EXP=new Uint8Array(512),_QR_LOG=new Uint8Array(256);
(()=>{let x=1;for(let i=0;i<255;i++){_QR_EXP[i]=x;_QR_LOG[x]=i;x<<=1;if(x&256)x^=0x11d;}for(let i=255;i<512;i++)_QR_EXP[i]=_QR_EXP[i-255];})();
function _qrRsGen(deg){
 let p=new Uint8Array([1]);
 for(let i=0;i<deg;i++){
  const np=new Uint8Array(p.length+1);
  for(let j=0;j<p.length;j++){np[j]^=p[j];np[j+1]^=_QR_EXP[_QR_LOG[p[j]]+i];}
  p=np;
 }
 return p;
}
function _qrRsRem(data,ecLen){
 const gen=_qrRsGen(ecLen),rem=new Uint8Array(ecLen);
 for(let i=0;i<data.length;i++){
  const f=data[i]^rem[0];
  for(let j=0;j<ecLen-1;j++)rem[j]=rem[j+1];
  rem[ecLen-1]=0;
  if(f)for(let j=0;j<ecLen;j++)rem[j]^=_QR_EXP[_QR_LOG[gen[j+1]]+_QR_LOG[f]];
 }
 return rem;
}
function _qrFormatBits(mask){
 const data=(1<<3)|mask;let d=data<<10;
 for(let i=14;i>=10;i--)if((d>>>i)&1)d^=0x537<<(i-10);
 return ((data<<10)|d)^0x5412;
}
function _qrVerBits(v){
 let d=v<<12;
 for(let i=17;i>=12;i--)if((d>>>i)&1)d^=0x1f25<<(i-12);
 return (v<<12)|d;
}
function buildQrMatrix(text){
 const bytes=new TextEncoder().encode(String(text||''));
 let ver=0;for(let v=1;v<=8;v++){if(bytes.length+2<=_QR_CAP[v]){ver=v;break;}}
 if(!ver)return null;
 const totalData=_QR_CAP[ver],ecPerBlk=_QR_EC[ver],blks=_QR_BLKS[ver];
 const bits=[];const pushBits=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
 pushBits(4,4);pushBits(bytes.length,8);
 for(const b of bytes)pushBits(b,8);
 pushBits(0,Math.min(4,totalData*8-bits.length));
 while(bits.length%8)bits.push(0);
 const cw=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];cw.push(b)}
 for(let pad=0;cw.length<totalData;pad++)cw.push(pad%2===0?0xec:0x11);
 const dBlocks=[],eBlocks=[];let off=0;
 for(const [cnt,sz] of blks){
  for(let k=0;k<cnt;k++){const sl=cw.slice(off,off+sz);off+=sz;dBlocks.push(sl);eBlocks.push(_qrRsRem(sl,ecPerBlk));}
 }
 const finalBytes=[];
 const maxD=Math.max(...dBlocks.map(b=>b.length));
 for(let i=0;i<maxD;i++)for(const b of dBlocks)if(i<b.length)finalBytes.push(b[i]);
 for(let i=0;i<ecPerBlk;i++)for(const b of eBlocks)finalBytes.push(b[i]);
 const N=ver*4+17;
 const base=Array.from({length:N},()=>new Int8Array(N).fill(-1));
 const setFn=(r,c,v)=>{if(r>=0&&r<N&&c>=0&&c<N)base[r][c]=v?1:0};
 const finder=(r,c)=>{for(let dr=-1;dr<=7;dr++)for(let dc=-1;dc<=7;dc++){const rr=r+dr,cc=c+dc;if(rr<0||rr>=N||cc<0||cc>=N)continue;const inside=dr>=0&&dr<=6&&dc>=0&&dc<=6;const on=inside&&(dr===0||dr===6||dc===0||dc===6||(dr>=2&&dr<=4&&dc>=2&&dc<=4));base[rr][cc]=on?1:0}};
 finder(0,0);finder(0,N-7);finder(N-7,0);
 for(let i=8;i<N-8;i++){if(base[6][i]===-1)base[6][i]=i%2===0?1:0;if(base[i][6]===-1)base[i][6]=i%2===0?1:0;}
 if(_QR_ALIGN[ver]){
  const pos=_QR_ALIGN[ver];
  for(const r of pos)for(const c of pos){
   if((r===6&&c===6)||(r===6&&c===N-7)||(r===N-7&&c===6))continue;
   for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++){base[r+dr][c+dc]=(Math.abs(dr)===2||Math.abs(dc)===2||(dr===0&&dc===0))?1:0;}
  }
 }
 setFn(N-8,8,1);
 const reserveFmt=(m)=>{
  for(let i=0;i<9;i++){if(i!==6){m[8][i]=m[8][i]===-1?0:m[8][i];m[i][8]=m[i][8]===-1?0:m[i][8]}}
  for(let i=0;i<8;i++){m[8][N-1-i]=m[8][N-1-i]===-1?0:m[8][N-1-i];m[N-1-i][8]=m[N-1-i][8]===-1?0:m[N-1-i][8]}
 };
 const isFn=Array.from({length:N},(_,r)=>Array.from({length:N},(_,c)=>base[r][c]!==-1));
 reserveFmt(base);
 for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!isFn[r][c]&&base[r][c]!==-1)isFn[r][c]=true;
 if(ver>=7){
  const vb=_qrVerBits(ver);
  for(let i=0;i<18;i++){const bit=(vb>>>i)&1,a=N-11+(i%3),b=Math.floor(i/3);base[a][b]=bit;base[b][a]=bit;isFn[a][b]=true;isFn[b][a]=true;}
 }
 const stream=[];for(const b of finalBytes)for(let i=7;i>=0;i--)stream.push((b>>>i)&1);
 let bi=0,dir=-1;
 for(let c=N-1;c>=1;c-=2){
  if(c===6)c--;
  for(let step=0;step<N;step++){
   const r=dir===-1?N-1-step:step;
   for(let dx=0;dx<2;dx++){const cc=c-dx;if(!isFn[r][cc]){base[r][cc]=bi<stream.length?stream[bi++]:0;}}
  }
  dir=-dir;
 }
 const applyFmt=(m,mask)=>{
  const fb=_qrFormatBits(mask);
  for(let i=0;i<6;i++)m[8][i]=(fb>>>i)&1;
  m[8][7]=(fb>>>6)&1;m[8][8]=(fb>>>7)&1;m[7][8]=(fb>>>8)&1;
  for(let i=9;i<15;i++)m[14-i][8]=(fb>>>i)&1;
  for(let i=0;i<8;i++)m[N-1-i][8]=(fb>>>i)&1;
  for(let i=8;i<15;i++)m[8][N-15+i]=(fb>>>i)&1;
 };
 const maskFn=(k,r,c)=>k===0?(r+c)%2===0:k===1?r%2===0:k===2?c%3===0:k===3?(r+c)%3===0:k===4?(Math.floor(r/2)+Math.floor(c/3))%2===0:k===5?((r*c)%2+(r*c)%3)===0:k===6?((r*c)%2+(r*c)%3)%2===0:((r+c)%2+(r*c)%3)%2===0;
 const penalty=m=>{
  let p=0,dark=0;
  for(let r=0;r<N;r++){let run=1;for(let c=0;c<N;c++){dark+=m[r][c];if(c>0){if(m[r][c]===m[r][c-1])run++;else{if(run>=5)p+=3+(run-5);run=1;}}}if(run>=5)p+=3+(run-5);}
  for(let c=0;c<N;c++){let run=1;for(let r=1;r<N;r++){if(m[r][c]===m[r-1][c])run++;else{if(run>=5)p+=3+(run-5);run=1;}}if(run>=5)p+=3+(run-5);}
  for(let r=0;r<N-1;r++)for(let c=0;c<N-1;c++){const s=m[r][c]+m[r][c+1]+m[r+1][c]+m[r+1][c+1];if(s===0||s===4)p+=3;}
  p+=Math.floor(Math.abs(dark*100/(N*N)-50)/5)*10;
  return p;
 };
 let best=null,bestP=1e9;
 for(let k=0;k<8;k++){
  const m=base.map((row,r)=>row.map((v,c)=>isFn[r][c]?v:(v^(maskFn(k,r,c)?1:0))));
  applyFmt(m,k);
  const sc=penalty(m);if(sc<bestP){bestP=sc;best=m;}
 }
 return best;
}
// === Feature: Offline-Geräte-Transfer per Code / QR ===
let transferMode='words',lastTransferCode='';
function _b64uEnc(str){
 const bytes=new TextEncoder().encode(str);let bin='';
 for(const b of bytes)bin+=String.fromCharCode(b);
 return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function _b64uDec(b64){
 let s=String(b64||'').replace(/-/g,'+').replace(/_/g,'/');
 while(s.length%4)s+='=';
 const bin=atob(s),bytes=new Uint8Array(bin.length);
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
 return new TextDecoder().decode(bytes);
}
function encodeTransferPayload(mode='words'){
 const base={v:1,m:mode};
 if(mode==='words'){
  base.cw=(state.customWords||[]).slice(0,120).map(w=>[w.jp,w.de,w.rom||'',w.deck||'Allgemein']);
  base.cd=(state.customDecks||[]).slice(0,20).map(d=>[d.name,(d.keys||[]).slice(0,80)]);
 }else{
  base.xp=state.xp||0;
  base.sk=activeStreak();
  base.bs=Math.max(state.bestStreak||0,activeStreak());
  base.bm=Object.keys(state.bookmarks||{}).filter(k=>state.bookmarks[k]).slice(0,200);
  base.sg=Object.keys(state.signsDone||{}).filter(k=>state.signsDone[k]).slice(0,60);
  base.cw=(state.customWords||[]).slice(0,120).map(w=>[w.jp,w.de,w.rom||'',w.deck||'Allgemein']);
  base.cd=(state.customDecks||[]).slice(0,20).map(d=>[d.name,(d.keys||[]).slice(0,80)]);
  base.sp=state.studyPlans||{};
 }
 return 'NH1:'+_b64uEnc(JSON.stringify(base));
}
function encodeSingleDeckPayload(deckId){
 const d=(state.customDecks||[]).find(x=>x.id===deckId);
 if(!d)return'';
 return 'NH1:'+_b64uEnc(JSON.stringify({v:1,m:'deck',cd:[[d.name,(d.keys||[]).slice(0,120)]]}));
}
function decodeTransferPayload(raw){
 const s=String(raw||'').trim();
 const hashM=s.match(/#transfer=(NH1:[A-Za-z0-9\-_]+)/);
 const code=hashM?hashM[1]:s;
 if(!code.startsWith('NH1:'))throw Error(L('Code muss mit NH1: beginnen.','Code must start with NH1:.'));
 if(code.length>Math.ceil(IMPORT_LIMITS.bytes*4/3)+8)throw Error(L('Transfer-Code ist zu groß.','Transfer code is too large.'));
 const decoded=_b64uDec(code.slice(4));
 assertImportSize(decoded,L('Transfer','Transfer'));
 const obj=JSON.parse(decoded);
 if(!obj||typeof obj!=='object'||obj.v!==1)throw Error(L('Ungültiges Code-Format.','Invalid code format.'));
 return obj;
}
async function applyTransferPayload(p){
 if(!p||typeof p!=='object'||Array.isArray(p)||p.v!==1)throw Error(L('Ungültiges Transfer-Format.','Invalid transfer format.'));
 assertImportSize(p,L('Transfer','Transfer'));
 let addedW=0,addedD=0;
 if(Array.isArray(p.cw)){
  const incoming=p.cw.slice(0,IMPORT_LIMITS.customWords).filter(row=>Array.isArray(row)&&typeof row[0]==='string'&&typeof row[1]==='string').map(row=>({
   id:'cw_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),
   jp:row[0],
   de:row[1],
   rom:typeof row[2]==='string'?row[2]:'',
   deck:typeof row[3]==='string'?row[3]:'Allgemein'
  }));
  const merged=mergeImportedCustomWords(state.customWords,incoming);
  state.customWords=merged.words;
  addedW=merged.added
 }
 if(Array.isArray(p.cd)){
  state.customDecks=state.customDecks||[];
  for(const row of p.cd.slice(0,IMPORT_LIMITS.decks)){
   if(!Array.isArray(row)||typeof row[0]!=='string')continue;
   const name=row[0].trim().slice(0,40),keys=Array.isArray(row[1])?row[1].filter(k=>typeof k==='string'&&k.length>0&&k.length<120).slice(0,IMPORT_LIMITS.deckKeys):[];
   if(!name)continue;
   let existing=state.customDecks.find(d=>d.name===name);
   if(!existing&&state.customDecks.length>=IMPORT_LIMITS.decks)continue;
   if(!existing){existing={id:'dk_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name,keys:[]};state.customDecks.push(existing);addedD++}
   existing.keys=[...new Set([...(existing.keys||[]),...keys])].slice(0,IMPORT_LIMITS.deckKeys);
  }
 }
 if(Number.isFinite(p.xp))state.xp=Math.max(state.xp||0,Math.min(1000000000,Math.floor(p.xp)));
 if(Number.isFinite(p.sk)){const impSk=Math.max(0,Math.min(100000,Math.floor(p.sk)));if(impSk>activeStreak()){state.streak=impSk;if(impSk>0&&!state.lastDay)state.lastDay=today()}}
 if(Number.isFinite(p.bs))state.bestStreak=Math.max(state.bestStreak||0,Math.min(100000,Math.floor(p.bs)));
 state.bestStreak=Math.max(state.bestStreak||0,state.streak||0);
 if(Array.isArray(p.bm)){state.bookmarks=state.bookmarks||{};for(const k of p.bm.slice(0,200))if(typeof k==='string'&&findItem(k))state.bookmarks[k]=true}
 if(Array.isArray(p.sg)){state.signsDone=state.signsDone||{};for(const k of p.sg.slice(0,60))if(typeof k==='string'&&safeImportedKey(k))state.signsDone[k]=true}
 if(p.sp&&typeof p.sp==='object'){
  state.studyPlans=state.studyPlans||{};
  for(const [pid,pv] of Object.entries(p.sp).slice(0,20)){
   if(!safeImportedKey(pid,80)||!pv||!Array.isArray(pv.doneDays))continue;
   const cur=state.studyPlans[pid]||{startedAt:today(),doneDays:[]};
   cur.doneDays=[...new Set([...cur.doneDays,...pv.doneDays.filter(n=>Number.isInteger(n)&&n>=1&&n<=60)])].slice(0,60);
   state.studyPlans[pid]=cur;
  }
 }
 const saved=await save();
 if(!saved)throw Error(L('Transfer konnte nicht dauerhaft gespeichert werden.','Transfer could not be persisted.'));
 render();
 return{addedW,addedD};
}
function renderQrSvg(text,size=176){
 const m=buildQrMatrix(text);
 if(!m)return`<p class="muted" style="font-size:12px">${L('URL zu lang für Offline-QR-Code.','URL too long for offline QR code.')}</p>`;
 const N=m.length,q=4,dim=N+q*2;
 let rects='';
 for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(m[r][c])rects+=`<rect x="${c+q}" y="${r+q}" width="1" height="1" fill="#000"/>`;
 return `<svg id="appQrSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${size}" height="${size}" role="img" aria-label="${L('QR-Code zum Öffnen von Nihongo auf dem Handy','QR code to open Nihongo on your phone')}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#fff"/>${rects}</svg>`;
}
const COLOR_THEMES=[
 {id:'sakura',ico:'🌸',name:'Sakura',sub:'Kirschblüte',c1:'#d6457b',c2:'#f48fb1'},
 {id:'matcha',ico:'🍵',name:'Matcha',sub:'Grüntee',c1:'#357a52',c2:'#74b987'},
 {id:'indigo',ico:'🌊',name:'Aizome',sub:'Indigo',c1:'#3949ab',c2:'#64b5f6'},
 {id:'momiji',ico:'🍁',name:'Momiji',sub:'Herbstlaub',c1:'#c94a29',c2:'#f59e0b'},
 {id:'midnight',ico:'🌌',name:'Yozora',sub:'Nachthimmel',c1:'#0284c7',c2:'#38bdf8'},
 {id:'fuji',ico:'💜',name:'Fuji',sub:'Glyzinie',c1:'#6c4ed6',c2:'#e87fb0'},
 {id:'yuzu',ico:'🍋',name:'Yuzu',sub:'Zitrus-Gold',c1:'#b46d00',c2:'#eab308'},
 {id:'torii',ico:'⛩️',name:'Torii',sub:'Zinnoberrot',c1:'#c62828',c2:'#ef6c00'}
];
const JP_HOLIDAYS=[
 {m:1,d:[1,2,3],id:'hol-shogatsu',ico:'🎍',name:'Shōgatsu',sub:'お正月 · Neujahr',c1:'#b91c1c',c2:'#d97706',msg:'あけまして おめでとうございます！ Frohes japanisches Neujahr – heute ist das exklusive Shōgatsu-Theme freigeschaltet.'},
 {m:2,d:[3],id:'hol-setsubun',ico:'👹',name:'Setsubun',sub:'節分 · Frühlingsbeginn',c1:'#312e81',c2:'#d97706',msg:'おには そと、ふくは うち！ Heute ist Setsubun – exklusives Feiertags-Theme aktiv.'},
 {m:3,d:[3],id:'hol-hinamatsuri',ico:'🎎',name:'Hinamatsuri',sub:'ひな祭り · Mädchenfest',c1:'#e11d74',c2:'#10b981',msg:'Heute ist Hinamatsuri (Puppen-/Mädchenfest) – mit exklusivem Pfirsich- & Jade-Theme.'},
 {m:5,d:[5],id:'hol-kodomo',ico:'🎏',name:'Kodomo no Hi',sub:'こどもの日 · Kindertag',c1:'#1d4ed8',c2:'#7c3aed',msg:'Heute ist Kodomo no Hi – Koi-Karpfen-Wimpel schmücken den Himmel!'},
 {m:7,d:[7],id:'hol-tanabata',ico:'🎋',name:'Tanabata',sub:'七夕 · Sternenfest',c1:'#6d28d9',c2:'#eab308',msg:'Heute ist Tanabata (Sternenfest) – hänge deine Wünsche an den Bambus!'},
 {m:8,d:[13,14,15],id:'hol-obon',ico:'🏮',name:'Obon',sub:'お盆 · Laternenfest',c1:'#c2410c',c2:'#3b82f6',msg:'Heute ist Obon – Laternen leuchten zum Gedenken an die Ahnen.'},
 {m:9,d:[15],id:'hol-tsukimi',ico:'🌕',name:'Tsukimi',sub:'お月見 · Mondfest',c1:'#4338ca',c2:'#eab308',msg:'Heute ist Tsukimi (Mondfest) – Zeit für Dango unterm Vollmond!'},
 {m:11,d:[3],id:'hol-bunka',ico:'🏛️',name:'Bunka no Hi',sub:'文化の日 · Tag der Kultur',c1:'#991b1b',c2:'#b45309',msg:'Heute ist Bunka no Hi (Tag der Kultur) – exklusives Karmin- & Gold-Theme aktiv.'},
 {m:12,d:[24,25],id:'hol-kurisumasu',ico:'🎄',name:'Kurisumasu',sub:'クリスマス · Winterlichter',c1:'#b91c1c',c2:'#15803d',msg:'メリークリスマス！ Heute leuchtet Japan mit Winter-Illuminationen.'},
 {m:12,d:[31],id:'hol-omisoka',ico:'🔔',name:'Ōmisoka',sub:'大晦日 · Silvester',c1:'#374151',c2:'#ca8a04',msg:'Heute ist Ōmisoka – 108 Tempelglockenschläge begrüßen das neue Jahr!'}
];
let _devHolidayId='';
function todayJpHoliday(dt=new Date()){if(_devHolidayId)return JP_HOLIDAYS.find(h=>h.id===_devHolidayId)||null;const m=dt.getMonth()+1,d=dt.getDate();return JP_HOLIDAYS.find(h=>h.m===m&&h.d.includes(d))||null}
function ownedBaseThemes(){
 const enT=(EN().themes)||{};
 const list=COLOR_THEMES.map(t=>isEn()&&enT[t.id]?{...t,sub:enT[t.id]}:t);
 if(state.neonUnlocked)list.push({id:'neon',ico:'🏮',name:'Neon Tokyo',sub:isEn()?(enT.neon||'Secret'):'Geheim',c1:'#ff2e93',c2:'#00e5ff'});
 return list;
}
function isValidUserTheme(id){return id==='random'||ownedBaseThemes().some(t=>t.id===id)}
function pickDailyRandomTheme(forceNew=false){
 const pool=ownedBaseThemes().map(t=>t.id),d=today();
 if(!forceNew&&state.randomThemeDay===d&&pool.includes(state.randomThemeId))return state.randomThemeId;
 const cands=pool.length>1&&pool.includes(state.randomThemeId)?pool.filter(x=>x!==state.randomThemeId):pool;
 const picked=cands[Math.floor(Math.random()*cands.length)]||'sakura';
 state.randomThemeDay=d;state.randomThemeId=picked;
 return picked;
}
function effectiveColorThemeId(){return state.colorTheme==='random'?pickDailyRandomTheme():(state.colorTheme||'sakura')}
function availableColorThemes(){
 const enT=(EN().themes)||{},enH=(EN().holidays)||{};
 const list=ownedBaseThemes();
 const rndCur=state.colorTheme==='random'?ownedBaseThemes().find(x=>x.id===state.randomThemeId):null;
 list.push({id:'random',ico:'🎲',name:isEn()?(enT.randomName||'Daily Random'):'Zufall (Täglich)',sub:rndCur?(isEn()?`Today: ${rndCur.name}`:`Heute: ${rndCur.name}`):(isEn()?(enT.random||'New theme each day'):'Jeden Tag neu'),c1:rndCur?rndCur.c1:'#d6457b',c2:rndCur?rndCur.c2:'#3949ab'});
 const hol=todayJpHoliday();
 if(hol){const eh=isEn()&&enH[hol.id];list.unshift({id:hol.id,ico:hol.ico,name:hol.name,sub:eh?eh[0]:hol.sub,c1:hol.c1,c2:hol.c2})}
 return list;
}
function timeGreeting(){
 const h=new Date().getHours();
 if(h>=5&&h<=10)return'おはようございます！';
 if(h>=11&&h<=17)return'こんにちは！';
 if(h>=18&&h<=23)return'こんばんは！';
 return'まだ おきてるの？🦉';
}
function showEePop(html,ms=3200){
 const old=$('.ee-pop');if(old)old.remove();
 const el=document.createElement('div');el.className='ee-pop';el.innerHTML=html;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},ms);
}
function showMoonRabbit(){
 const old=$('.ee-moon-stage');if(old)old.remove();
 const el=document.createElement('div');el.className='ee-moon-stage';
 el.innerHTML=`<div class="ee-moon"><span class="ee-bunny">🐇</span><span class="ee-mochi">🍡</span></div><div class="ee-moon-cap">✦ 月のうさぎ · ${L('Mondkaninchen stampft Mochi!','Moon rabbit pounding mochi!')} ✦</div>`;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},4300);
}
function triggerRainbowArc(){
 const old=$('.ee-rainbow-arc');if(old)old.remove();
 const cols=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#a855f7'];
 const paths=cols.map((c,i)=>{const r=154-i*10;return `<path class="ee-arc-path" stroke="${c}" style="animation-delay:${(i*0.07).toFixed(2)}s" d="M ${180-r} 162 A ${r} ${r} 0 0 1 ${180+r} 162"/>`}).join('');
 const el=document.createElement('div');el.className='ee-rainbow-arc';
 el.innerHTML=`<svg viewBox="0 0 360 170" style="width:min(100vw,460px);height:auto;display:block" aria-hidden="true">${paths}</svg><div class="ee-moon-cap" style="border-color:#a855f7;margin-top:-12px">🌈 にじ (${L('Regenbogen','Rainbow')}) ✨</div>`;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},3900);
}
function triggerEarthquake(){
 const app=$('.app');
 if(app){app.classList.remove('ee-quake');void app.offsetWidth;app.classList.add('ee-quake');setTimeout(()=>app.classList.remove('ee-quake'),700)}
 const old=$('.ee-quake-banner');if(old)old.remove();
 const el=document.createElement('div');el.className='ee-quake-banner';
 el.innerHTML=`<svg width="56" height="24" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#d64545" stroke-width="2.5" stroke-linejoin="round" points="0,12 8,12 12,3 17,21 22,2 27,22 32,6 37,18 42,10 46,14 50,12 56,12"/></svg><span>じしん！(${L('Erdbeben','Earthquake')})</span>`;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},2300);
 if(state.haptics!==false&&typeof navigator.vibrate==='function'){try{navigator.vibrate([40,30,60,30,40])}catch{}}
}
function triggerConfetti(kind='default'){
 if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cols=kind==='firework'?['#fde047','#fb923c','#f472b6','#38bdf8']:kind==='sakura'?['#ffb7d5','#f472b6','#fce4ee','#fda4af']:kind==='gold'?['#fde047','#f59e0b','#f472b6','#38bdf8']:['#f472b6','#fde047','#34d399','#60a5fa','#a78bfa'];
 const wrap=document.createElement('div');wrap.className='ee-confetti';
 let h='';for(let i=0;i<28;i++){h+=`<span class="ee-cf" style="--x:${(Math.random()*96+2).toFixed(1)}%;--c:${cols[i%cols.length]};--d:${(1.2+Math.random()*1.1).toFixed(2)}s;--dl:${(Math.random()*0.25).toFixed(2)}s;--dr:${((Math.random()-.5)*120).toFixed(0)}px"></span>`}
 wrap.innerHTML=h;document.body.appendChild(wrap);
 setTimeout(()=>wrap.remove(),2600);
}
function unlockEasterEgg(id,msg,bonusXp=0){
 state.easterEggs=state.easterEggs||{};
 const isNew=!state.easterEggs[id];
 state.easterEggs[id]=true;
 if(isNew&&bonusXp>0){state.xp+=bonusXp;recordActivity('answers',0,bonusXp)}
 save();
 if(msg)showSwToast(isNew&&bonusXp?`${msg} (+${bonusXp} XP)`:msg,null,null,3600);
}
const APP_ICON_PRESETS=[
 {id:'default',nameDe:'Standard',nameEn:'Default',subDe:'Lila → Rosa',subEn:'Purple → Pink',c1:'#7456d8',c2:'#9b78ea',c3:'#f38ab6',soft:false},
 {id:'pastelPink',nameDe:'Pastell-Rosa',nameEn:'Pastel Pink',subDe:'#f6bfca · 3D-Schatten',subEn:'#f6bfca · 3D shadow',c1:'#f6bfca',c2:'#f6bfca',c3:'#f2b3c0',soft:true},
 {id:'sakura',nameDe:'Sakura',nameEn:'Sakura',subDe:'Kirschblüte',subEn:'Cherry blossom',c1:'#d6457b',c2:'#e86c9a',c3:'#f48fb1',soft:false},
 {id:'matcha',nameDe:'Matcha',nameEn:'Matcha',subDe:'Grüntee',subEn:'Green tea',c1:'#357a52',c2:'#559c6d',c3:'#74b987',soft:false},
 {id:'lavender',nameDe:'Lavendel',nameEn:'Lavender',subDe:'Sanftes Lila',subEn:'Soft lavender',c1:'#cbbef6',c2:'#c1b1f4',c3:'#b39ef0',soft:true},
 {id:'sky',nameDe:'Himmel',nameEn:'Sky',subDe:'Pastell-Blau',subEn:'Pastel blue',c1:'#a5d0fb',c2:'#91c4f9',c3:'#7ab6f6',soft:true},
 {id:'peach',nameDe:'Pfirsich',nameEn:'Peach',subDe:'Warmes Rosa',subEn:'Warm peach',c1:'#fbc7b2',c2:'#f9b89f',c3:'#f6a68a',soft:true},
 {id:'midnight',nameDe:'Nacht',nameEn:'Midnight',subDe:'Dunkelblau',subEn:'Dark slate',c1:'#1e293b',c2:'#334155',c3:'#475569',soft:false},
 {id:'theme',nameDe:'Wie Farb-Theme',nameEn:'Match Theme',subDe:'Dynamisch',subEn:'Dynamic',c1:'#d6457b',c2:'#f48fb1',c3:'#f48fb1',soft:false},
 {id:'custom',nameDe:'Eigene Farbe',nameEn:'Custom Color',subDe:'HEX / Farbwähler',subEn:'HEX / Color picker',c1:'#f6bfca',c2:'#f6bfca',c3:'#f2b3c0',soft:true}
];
let _lastAppIconKey='';
const STATIC_APP_ICON_PRESETS=new Set(['pastelPink','sakura','matcha','lavender','sky','peach','midnight']);
function staticAppIconPresetId(id=state.appIcon||'default'){
 if(STATIC_APP_ICON_PRESETS.has(id))return id;
 if(id==='theme'){const eff=effectiveColorThemeId();if(eff==='sakura'||eff==='matcha')return eff;}
 return '';
}
function darkenHexColor(hex,amt=0.06){
 const clean=/^#[0-9a-f]{6}$/i.test(hex)?hex:'#f6bfca';
 const n=parseInt(clean.slice(1),16);
 const ch=v=>Math.max(0,Math.min(255,Math.round(v*(1-amt))));
 const r=ch((n>>16)&255),g=ch((n>>8)&255),b=ch(n&255);
 return '#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
}
function resolveAppIconColors(presetId=state.appIcon||'default',customHex=state.appIconColor||'#f6bfca'){
 const safeHex=/^#[0-9a-f]{6}$/i.test(customHex||'')?customHex.toLowerCase():'#f6bfca';
 if(presetId==='theme'){
  const list=availableColorThemes(),effId=effectiveColorThemeId(),t=list.find(x=>x.id===effId)||COLOR_THEMES[0];
  return{c1:t.c1,c2:t.c1,c3:t.c2||t.c1,soft:false};
 }
 if(presetId==='custom'){
  return{c1:safeHex,c2:safeHex,c3:darkenHexColor(safeHex,0.06),soft:true};
 }
 const p=APP_ICON_PRESETS.find(x=>x.id===presetId)||APP_ICON_PRESETS[0];
 return{c1:p.c1,c2:p.c2,c3:p.c3,soft:!!p.soft};
}
function buildAppIconSvg(presetId=state.appIcon||'default',customHex=state.appIconColor||'#f6bfca',uid='ic'){
 const {c1,c2,c3,soft}=resolveAppIconColors(presetId,customHex);
 const bgId='bg_'+uid,shId='sh_'+uid;
 const filterDef=soft?`<filter id="${shId}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000000" flood-opacity="0.14"/></filter>`:'';
 const textFilter=soft?` filter="url(#${shId})"`:'';
 const flowerOp=soft?'0.30':'0.28';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Nihongo"><defs><linearGradient id="${bgId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="55%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/></linearGradient>${filterDef}</defs><rect width="512" height="512" rx="112" fill="url(#${bgId})"/><circle cx="256" cy="256" r="158" fill="#ffffff" fill-opacity="0.16"/><g fill="#ffffff" fill-opacity="${flowerOp}" transform="translate(256 128)"><ellipse cx="0" cy="-22" rx="14" ry="26"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(72 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(144 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(216 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(288 0 0)"/></g><text x="256" y="325" text-anchor="middle" font-family="'Yu Gothic UI','Meiryo','Hiragino Sans','Noto Sans JP',sans-serif" font-size="220" font-weight="700" fill="#ffffff"${textFilter}>あ</text></svg>`;
}
function renderAppIconPngDataUrl(presetId=state.appIcon||'default',customHex=state.appIconColor||'#f6bfca',size=512){
 try{
  const {c1,c2,c3,soft}=resolveAppIconColors(presetId,customHex);
  const canvas=document.createElement('canvas');
  canvas.width=size;canvas.height=size;
  const ctx=canvas.getContext('2d');
  if(!ctx)return'';
  const grad=ctx.createLinearGradient(0,0,size,size);
  grad.addColorStop(0,c1);grad.addColorStop(0.55,c2);grad.addColorStop(1,c3);
  ctx.fillStyle=grad;ctx.fillRect(0,0,size,size);
  ctx.save();ctx.beginPath();ctx.arc(size/2,size/2,(158/512)*size,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,0.16)';ctx.fill();ctx.restore();
  ctx.save();ctx.translate(size/2,(128/512)*size);ctx.fillStyle=soft?'rgba(255,255,255,0.30)':'rgba(255,255,255,0.28)';
  for(let i=0;i<5;i++){ctx.save();ctx.rotate((i*72*Math.PI)/180);ctx.beginPath();ctx.ellipse(0,(-22/512)*size,(14/512)*size,(26/512)*size,0,0,Math.PI*2);ctx.fill();ctx.restore()}
  ctx.restore();
  ctx.save();
  if(soft){ctx.shadowColor='rgba(0,0,0,0.16)';ctx.shadowBlur=size*0.025;ctx.shadowOffsetX=0;ctx.shadowOffsetY=size*0.012}
  ctx.fillStyle='#ffffff';
  ctx.font=`700 ${Math.round((220/512)*size)}px "Yu Gothic UI","Meiryo","Hiragino Sans","Noto Sans JP",sans-serif`;
  ctx.textAlign='center';ctx.textBaseline='alphabetic';
  ctx.fillText('あ',size/2,(325/512)*size);
  ctx.restore();
  return canvas.toDataURL('image/png');
 }catch{return''}
}
function syncAppIcon(){
 const id=APP_ICON_PRESETS.some(x=>x.id===state.appIcon)?state.appIcon:'default';
 const color=/^#[0-9a-f]{6}$/i.test(state.appIconColor||'')?state.appIconColor.toLowerCase():'#f6bfca';
 const resolved=resolveAppIconColors(id,color);
 const key=`${id}|${resolved.c1}|${resolved.c2}|${resolved.c3}|${resolved.soft?1:0}`;
 if(key===_lastAppIconKey)return;
 _lastAppIconKey=key;
 const logoEl=document.querySelector('header .logo');
 if(logoEl){
  logoEl.innerHTML=buildAppIconSvg(id,color,'hdr');
  logoEl.style.background='none';
  logoEl.style.padding='0';
  logoEl.style.overflow='hidden';
 }
 const fav=document.querySelector('link[rel="icon"]');
 if(fav){
  fav.setAttribute('href',id==='default'?'./icon.svg':'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(buildAppIconSvg(id,color,'fav')));
 }
 const staticId=staticAppIconPresetId(id);
 const manTarget=staticId?`./icons/manifest-${staticId}.webmanifest`:'./manifest.webmanifest';
 const man=document.querySelector('link[rel="manifest"]');
 if(man&&man.getAttribute('href')!==manTarget){
  const nextMan=document.createElement('link');
  nextMan.rel='manifest';
  nextMan.setAttribute('href',manTarget);
  man.replaceWith(nextMan);
 }
 const apple=document.querySelector('link[rel="apple-touch-icon"]');
 if(apple){
  if(id==='default')apple.setAttribute('href','./icon-180.png');
  else if(staticId)apple.setAttribute('href',`./icons/icon-${staticId}-180.png`);
  else{const png=renderAppIconPngDataUrl(id,color,180);if(png)apple.setAttribute('href',png)}
 }
}
function srsForecast7Days(){
 const out=[];
 for(let i=0;i<7;i++){
  const day=addDaysStr(i);
  const dt=new Date();dt.setDate(dt.getDate()+i);
  const lbl=i===0?L('Heu','Tod'):dt.toLocaleDateString(isEn()?'en-US':'de-DE',{weekday:'short'}).slice(0,2);
  let cnt=0;
  for(const [k,v] of Object.entries(state.reviewSchedule||{})){
   if(!v||!v.due)continue;
   const fi=findItem(k);if(!fi||!isLevelEnabled(wordLevel(fi.unit,fi.index)))continue;
   if(i===0?v.due<=day:v.due===day)cnt++;
  }
  out.push({lbl,val:cnt,isToday:i===0});
 }
 return out;
}
function renderSrsForecastCardHtml(){
 const fc=srsForecast7Days(),maxF=Math.max(1,...fc.map(x=>x.val)),vac=!!state.vacationMode,lim=Number(state.catchupLimit)||0;
 return `<section id="srsForecastCard" class="card"><div class="row"><h2 style="margin:0">${L('📅 SRS-Vorhersage (7 Tage)','📅 SRS Forecast (7 Days)')}</h2>${vac?`<span class="pill" style="background:var(--accent-soft);color:var(--accent)">🏖️ ${L('Pausiert','Paused')}</span>`:''}</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:86px;margin:10px 0 6px">${fc.map(x=>`<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><small style="font-size:11px;color:var(--muted)">${x.val}</small><div style="width:100%;max-width:34px;border-radius:8px;height:${Math.max(4,Math.round(52*x.val/maxF))}px;background:${x.isToday?'var(--accent)':'var(--accent-2)'};opacity:${x.val?1:.25}"></div><small style="font-size:11px;font-weight:${x.isToday?'800':'500'}">${x.lbl}</small></div>`).join('')}</div><label style="margin:8px 0 6px"><input id="vacationToggle" type="checkbox" ${vac?'checked':''}> 🏖️ ${L('Urlaubs-/Pause-Modus (Fälligkeiten einfrieren &amp; beim Beenden verschieben)','Vacation / Pause mode (freeze &amp; shift due dates on resume)')}</label><label style="margin:4px 0 0">${L('Tages-Aufhol-Limit','Daily catch-up limit')}<br><select id="catchupLimit"><option value="0">${L('Kein Limit','No limit')}</option><option value="10">${L('Max. 10 / Runde','Max 10 / round')}</option><option value="20">${L('Max. 20 / Runde','Max 20 / round')}</option><option value="30">${L('Max. 30 / Runde','Max 30 / round')}</option></select></label>${vac&&state.vacationSince?`<p class="muted" style="font-size:12px;margin:6px 0 0">${L('Pausiert seit','Paused since')} ${esc(state.vacationSince)}.</p>`:''}</section>`;
}
function renderJlptCompassCardHtml(){
 const lb=levelBreakdown(),levels=enabledLevelList();
 const rows=levels.map(lv=>{
  const w=lb[lv]||{done:0,total:0},wPct=w.total?Math.round(100*w.done/w.total):0;
  const ex=(state.examDetails||{})[lv],exPct=ex?ex.pct:0;
  const pracConvs=conversations.map((c,i)=>({c,i})).filter(({c})=>normLevelCode(c[0])===lv);
  const pDone=pracConvs.filter(({i})=>(state.dialogDone||{})[i]).length;
  const pPct=pracConvs.length?Math.round(100*pDone/pracConvs.length):0;
  const kPct=lv==='B1'||lv==='B2'?wPct:100;
  const overall=Math.round((wPct+pPct+(lv==='B1'||lv==='B2'?kPct:wPct)+exPct)/4);
  return{lv,wPct,pPct,exPct,overall,hasKanji:lv==='B1'||lv==='B2',kPct};
 });
 const lowest=rows.reduce((a,b)=>(b.overall<a.overall?b:a),rows[0]);
 const nextAct=lowest?(lowest.wPct<50?{tab:'learn',txt:L(`${levelWithJlpt(lowest.lv)}: Ein kurzes Wortschatz-Thema abschließen`,`${levelWithJlpt(lowest.lv)}: Complete one short vocab topic`)}:lowest.pPct<50?{tab:'dialogue',txt:L(`${levelWithJlpt(lowest.lv)}: Einen Dialog üben`,`${levelWithJlpt(lowest.lv)}: Practice one dialogue`)}:{tab:'exams',txt:L(`${levelWithJlpt(lowest.lv)}: Übungsprüfung ablegen`,`${levelWithJlpt(lowest.lv)}: Take the mock exam`)}):null;
 return `<section id="jlptCompassCard" class="card"><h2>${L('🧭 JLPT-Readiness-Kompass','🧭 JLPT Readiness Compass')}</h2>${rows.map(r=>`<div style="margin:8px 0"><div class="row" style="font-size:13.5px"><b>${esc(levelWithJlpt(r.lv))}</b><span>${r.overall} %</span></div>${progress(r.overall,100)}<div class="jlpt-grid"><div class="jlpt-cell"><b>${L('Wortschatz','Vocab')}</b>: ${r.wPct} %</div><div class="jlpt-cell"><b>${L('Dialoge','Dialogues')}</b>: ${r.pPct} %</div><div class="jlpt-cell"><b>${r.hasKanji?'Kanji':'Kana'}</b>: ${r.kPct} %</div><div class="jlpt-cell"><b>${L('Prüfung','Exam')}</b>: ${r.exPct} %</div></div></div>`).join('')}${nextAct?`<div class="feedback" style="margin-top:10px;padding:10px"><b>${L('Nächster kleinster Schritt:','Next smallest step:')}</b> ${esc(nextAct.txt)}<button id="jlptNextStepBtn" type="button" class="btn secondary wide" style="margin-top:8px" data-go-tab="${nextAct.tab}">${L('Jetzt starten →','Start now →')}</button></div>`:''}</section>`;
}
function syncThemeMeta(){const list=availableColorThemes(),effId=effectiveColorThemeId(),t=list.find(x=>x.id===effId)||COLOR_THEMES[0],m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',state.dark?'#181420':t.c1)}
function syncRenderChrome() {
  const hol = todayJpHoliday();
  if (state.colorTheme && state.colorTheme.startsWith('hol-') && (!hol || state.colorTheme !== hol.id)) {
    const prev = state.preHolidayTheme;
    state.colorTheme = isValidUserTheme(prev) ? prev : 'sakura';
    state.preHolidayTheme = '';
    save()
  }
  let effTheme = state.colorTheme || 'sakura';
  if (effTheme === 'random') {
    const prevDay = state.randomThemeDay,
      prevId = state.randomThemeId;
    effTheme = pickDailyRandomTheme();
    if (state.randomThemeDay !== prevDay || state.randomThemeId !== prevId) save()
  }
  document.body.classList.toggle('dark', !!state.dark);
  document.body.classList.toggle('hc', !!state.highContrast);
  document.body.dataset.theme = effTheme;
  document.documentElement.style.setProperty('--jp-scale', String(state.fontScale || 1));
  syncThemeMeta();
  syncAppIcon();
  syncSeasonFx();
  syncStaticChromeLang();
  $('#theme').textContent = state.dark ? '☀️' : '🌙';
  updateNetStatus();
  const grp = navGroupForTab(tab);
  document.querySelectorAll('[data-tab]').forEach(b => {
    const act = b.dataset.tab === grp;
    b.classList.toggle('selected', act);
    if (act) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current')
  });
  return hol
}
function renderActiveFlow() {
  if (lesson) {
    renderLesson();
    return true
  }
  if (selectedUnit) {
    renderLessonList(selectedUnit);
    return true
  }
  if (session) {
    quiz();
    return true
  }
  if (todayMixState) {
    renderTodayMix();
    return true
  }
  return false
}
function render() {
  const hol = syncRenderChrome();
  if (renderActiveFlow()) return;
  renderCurrentTab(hol);
  bindGlobalBackNavigation()
}
function bindGlobalBackNavigation() {
  view.querySelectorAll('[data-hub-back]').forEach(b => b.onclick = () => {
    tab = b.dataset.hubBack;
    render()
  })
}
function renderCurrentTab(hol) {
  if (tab === 'home') renderHomeTab(hol);
  else renderNonHomeTab(hol)
}
function renderHomeTab(hol) {
    const tp = todayProgress(),
      dueN = dueKeys().length,
      enC = (EN().categories) || {},
      enH = (EN().holidays) || {};
    const learnPathHtml = `<section class="card"><h2>${L('Dein Lernweg','Your Learning Path')}</h2><p class="muted">${L(`Lerne Schriftzeichen, Wörter, Sätze und Grammatik in ${UNIT_CATEGORIES.length} Themenbereichen (${enabledUnits().length} Lektionen).`,`Learn characters, words, sentences, and grammar across ${UNIT_CATEGORIES.length} categories (${enabledUnits().length} topics).`)}</p>${UNIT_CATEGORIES.map(c=>{const cu=enabledUnits().filter(u=>categoryForUnit(u)===c.id);if(!cu.length)return'';const dn=cu.reduce((n,u)=>{const ds=new Set(state.done[u.id]||[]);return n+enabledItemIndices(u).filter(i=>ds.has(u.items[i][0])).length},0),tt=cu.reduce((n,u)=>n+enabledItemIndices(u).length,0);return `<button type="button" data-home-cat="${c.id}" style="all:unset;box-sizing:border-box;width:100%;display:block;cursor:pointer;padding:9px 0;border-bottom:1px solid #a79aa81c"><div class="row" style="margin-bottom:4px"><span>${c.icon} ${esc(isEn()?(enC[c.id]||c.title):c.title)} <small class="muted">(${cu.length})</small></span><b>${dn}/${tt}</b></div>${progress(dn,tt)}</button>`}).join('')}</section>`;
    const homeExtraInner = `${renderWotdCardHtml()}${renderFactOfDayCardHtml()}${learnPathHtml}`;
    const homeExtraHtml = state.homeCompact ? `<details id="homeExtraDetails" class="card home-extra"><summary class="prac-group-sum"><span>📚 <b>${L('Wort & Fakt des Tages · Lernweg anzeigen','Show Word & Fact of the Day · Learning Path')}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="home-extra-body">${homeExtraInner}</div></details>` : homeExtraInner;
    view.innerHTML = `<section class="card hero"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span id="homeLevelPill" class="pill" style="cursor:pointer">✨ Level ${level()}</span>${!isAllLevelsEnabled()?`<button id="homeActiveLevelsPill" type="button" class="pill" style="cursor:pointer;border:1px solid var(--accent);background:var(--accent-soft);color:var(--accent)">🎯 ${esc(activeLevelsLabel())}</button>`:''}</div><button id="homeCompactToggle" type="button" class="pill home-compact-btn${state.homeCompact?' on':''}" aria-pressed="${!!state.homeCompact}">${state.homeCompact?L('✨ Kompakt: An','✨ Compact: On'):L('✨ Kompakt','✨ Compact')}</button></div><h2 id="homeGreet" style="margin-top:12px;cursor:pointer">${timeGreeting()}</h2><p style="margin:4px 0 0">${L('Dein Offline-Lernbegleiter. 🌸','Your offline learning companion. 🌸')}</p><div class="stats"><div class="stat"><strong>${state.xp}</strong><small>XP</small></div><div class="stat"><strong>${activeStreak()} 🔥</strong><small>${L('Lerntage','Streak')}</small></div><div class="stat"><strong>${countDone()}/${totalItems()}</strong><small>${L('Gelernt','Learned')}</small></div></div><p class="muted" style="font-size:12px;margin:2px 0 8px">🛡️ ${L('Streak-Schutz','Streak freeze')}: ${state.streakFreezeWeek===isoWeekKey()?L('diese Woche bereits genutzt','used this week'):L('bereit (1 Pausentag/Woche)','ready (1 rest day/week)')}</p><p class="muted">${L('Fortschritt','Progress')} ${Math.round(countDone()/totalItems()*100)} %</p>${progress(countDone(),totalItems())}<button id="continue" class="btn wide">${L('▶ Weiterlernen','▶ Continue')}</button><div class="mix-strip"><span class="mix-lbl">${L('🎯 Heute-Mix:','🎯 Today’s Mix:')}</span><button type="button" class="btn secondary mix-btn" data-mix-min="3">3 Min</button><button type="button" class="btn secondary mix-btn" data-mix-min="5">5 Min</button><button type="button" class="btn secondary mix-btn" data-mix-min="10">10 Min</button></div></section>${hol?`<section id="jpHolidayBanner" class="card" style="padding:12px 14px;border:1.5px solid var(--accent)"><div class="row"><b>${hol.ico} ${esc(hol.name)}</b><span class="pill">${L('Heute in Japan','Today in Japan')}</span></div><p class="muted" style="margin:6px 0 0;font-size:13px">${esc(isEn()&&enH[hol.id]?enH[hol.id][1]:hol.msg)}</p></section>`:''}${renderHomeSetupBanner()}${renderHomeInstallBanner()}${renderHomeTutorialBanner()}${renderBackupReminderHtml()}<section id="homeDailyGoalCard" class="card"><div class="row"><h3 style="margin:0">${L('🎯 Tagesziel','🎯 Daily Goal')}</h3><span class="pill">${tp.done?L('✅ Geschafft!','✅ Done!'):tp.count+'/'+tp.goal}</span></div>${progress(tp.count,tp.goal)}<p class="muted" style="font-size:13px;margin:6px 0 0">${tp.count} ${L('von','of')} ${tp.goal} ${L('Antworten heute','answers today')} · ${tp.xp} XP · ${dueN} ${L('Wiederholungen fällig','reviews due')}</p>${dueN?`<button id="homeReview" class="btn secondary wide" style="margin-top:10px">🔁 ${dueN} ${L('fällige wiederholen','due to review')}</button>`:''}</section>${renderDailyQuestsCardHtml()}${(()=>{const sp=Object.entries(state.studyPlans||{}).find(([,v])=>v&&v.doneDays&&v.doneDays.length);if(!sp)return'';const pl=STUDY_PLANS.find(p=>p.id===sp[0]);if(!pl)return'';return `<section class="card" style="padding:12px 14px"><div class="row"><span>${pl.icon} <b>${esc(isEn()?pl.titleEn:pl.titleDe)}</b></span><span class="pill">${sp[1].doneDays.length}/${pl.days.length}</span></div><button id="homePlanBtn" type="button" class="btn secondary wide" style="margin-top:8px">🧭 ${L('Lernplan fortsetzen','Continue study plan')}</button></section>`})()}${homeExtraHtml}`;
    if ($('#homeCompactToggle')) $('#homeCompactToggle').onclick = () => {
      state.homeCompact = !state.homeCompact;
      save();
      render()
    };
    view.querySelectorAll('[data-mix-min]').forEach(b => b.onclick = () => startTodayMix(Number(b.dataset.mixMin)));
    if ($('#homeActiveLevelsPill')) $('#homeActiveLevelsPill').onclick = () => {
      tab = 'settings';
      render()
    };
    if ($('#homeReview')) $('#homeReview').onclick = () => startReview();
    if ($('#homePlanBtn')) $('#homePlanBtn').onclick = () => {
      tab = 'roadmap';
      render()
    };
    if ($('#homeGreet')) {
      $('#homeGreet').onclick = () => {
        const now = Date.now();
        window._grTaps = (window._grTaps || []).filter(t => now - t < 2500);
        window._grTaps.push(now);
        if (window._grTaps.length >= 3) {
          window._grTaps = [];
          showMoonRabbit();
          unlockEasterEgg('rabbit', L('🐇 Mondkaninchen entdeckt!', '🐇 Moon rabbit discovered!'))
        }
      }
    }
    if ($('#homeLevelPill')) {
      $('#homeLevelPill').onclick = () => {
        const now = Date.now();
        window._lvTaps = (window._lvTaps || []).filter(t => now - t < 3000);
        window._lvTaps.push(now);
        if (window._lvTaps.length >= 7) {
          window._lvTaps = [];
          state.neonUnlocked = true;
          state.colorTheme = 'neon';
          unlockEasterEgg('neon', L('🏮 Geheimes Theme „Neon Tokyo“ freigeschaltet!', '🏮 Secret theme “Neon Tokyo” unlocked!'));
          triggerConfetti('firework');
          render()
        }
      }
    }
    view.querySelectorAll('[data-quest-tab]').forEach(b => b.onclick = () => {
      tab = b.dataset.questTab;
      render()
    });
    if ($('#wotdSpeak')) $('#wotdSpeak').onclick = () => {
      const wd = wordOfTheDay();
      if (wd) speakJapanese(wd.item[0])
    };
    if ($('#wotdBm')) $('#wotdBm').onclick = () => {
      const wd = wordOfTheDay();
      if (!wd) return;
      toggleBookmark(wd.key);
      const on = isBookmarked(wd.key),
        bt = $('#wotdBm');
      if (bt) {
        bt.textContent = on ? L('⭐ Gemerkt', '⭐ Saved') : L('☆ Merken', '☆ Save');
        bt.setAttribute('aria-pressed', String(on));
        bt.classList.toggle('secondary', !on)
      }
    };
    if ($('#wotdEdit')) $('#wotdEdit').onclick = () => {
      const wd = wordOfTheDay();
      if (wd) openVocabEditModal(wd.key, () => render())
    };
    if ($('#factSpeak')) $('#factSpeak').onclick = () => speakJapanese(factOfTheDay().jp);
    if ($('#factBm')) $('#factBm').onclick = () => {
      const f = factOfTheDay();
      if (!f.key) return;
      toggleBookmark(f.key);
      const on = isBookmarked(f.key),
        bt = $('#factBm');
      if (bt) {
        bt.textContent = on ? L('⭐ Gemerkt', '⭐ Saved') : L('☆ Merken', '☆ Save');
        bt.setAttribute('aria-pressed', String(on));
        bt.classList.toggle('secondary', !on)
      }
    };
    if ($('#factNext')) $('#factNext').onclick = () => {
      factOffset = (factOffset + 1) % VOCAB_FACTS.length;
      render()
    };
    bindInstallActions(view);
    if ($('#openSetupSettings')) $('#openSetupSettings').onclick = () => {
      tab = 'settings';
      render()
    };
    if ($('#dismissSetupHint')) $('#dismissSetupHint').onclick = () => {
      state.setupHintDismissed = true;
      save();
      const bn = $('#homeSetupBanner');
      if (bn) bn.remove()
    };
    if ($('#startTutorialBtn')) $('#startTutorialBtn').onclick = () => openTutorial(0);
    if ($('#dismissTutorial')) $('#dismissTutorial').onclick = () => {
      state.tutorialSeen = true;
      save();
      const bn = $('#tutorialBanner');
      if (bn) bn.remove()
    };
    if ($('#backupRemindNow')) $('#backupRemindNow').onclick = () => {
      shareOrDownloadBackup().then(() => render())
    };
    const _snoozeBk = () => {
      state.backupRemindSnoozeUntil = addDaysKey(3);
      save();
      const bn = $('#backupRemindBanner');
      if (bn) bn.remove()
    };
    if ($('#backupRemindSnooze')) $('#backupRemindSnooze').onclick = _snoozeBk;
    if ($('#backupRemindLater')) $('#backupRemindLater').onclick = _snoozeBk;
    $('#continue').onclick = () => (selectedUnit = enabledUnits().find(u => Array.from({
      length: lessonCount(u)
    }, (_, n) => n).some(n => !lessonPassed(u, n))) || enabledUnits()[0] || units[0], render());
    view.querySelectorAll('[data-home-cat]').forEach(b => b.onclick = () => {
      topicQuery = '';
      tab = 'learn';
      render();
      const el = view.querySelector(`details[data-cat="${b.dataset.homeCat}"]`);
      if (el) {
        el.open = true;
        el.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    });
}
function renderNonHomeTab(hol) {
  if (tab === 'learn' && levelFilter) {
    renderLevel()
  } else if (tab === 'learn') {
    view.innerHTML = `<section class="card hero"><span class="pill">${L('📚 Lernen','📚 Learn')} · ${enabledUnits().length} ${L('Themen','Topics')}</span><h2 style="margin-top:10px">${L('Lektionen & Wortschatz','Lessons & Vocabulary')}</h2>${levelChips()}<div class="prac-toolbar" style="margin:8px 0"><input id="topicSearch" class="cat-search" type="search" value="${esc(topicQuery)}" placeholder="${L('🔍 Thema filtern (z. B. Anime, Reise, Essen)…','🔍 Filter topics (e.g. Anime, Travel, Food)…')}" style="margin:0;flex:1"><button id="learnToggleAll" type="button" class="btn secondary" style="min-height:42px;padding:6px 11px;font-size:12px;white-space:nowrap">${L('Alle auf','Expand all')}</button></div><p class="muted" style="margin:0">${enabledUnits().length} ${L('Themen in','topics in')} ${UNIT_CATEGORIES.length} ${L('Gruppen','categories')} · ${totalItems()} ${L('eindeutige Einträge.','unique entries.')}</p></section><div id="learnCatList"></div>`;
    const catBox = $('#learnCatList');
    const ltBtn = $('#learnToggleAll');
    const syncLt = () => {
      const ds = [...catBox.querySelectorAll('details.cat-group')];
      if (ltBtn) ltBtn.textContent = ds.length && ds.every(d => !d.open) ? L('Alle auf', 'Expand all') : L('Alle zu', 'Collapse all')
    };
    renderLearnCatList(catBox, syncLt);
    syncLt();
    if (ltBtn) ltBtn.onclick = () => {
      const ds = [...catBox.querySelectorAll('details.cat-group')];
      const shouldOpen = ds.every(d => !d.open);
      if (!state.learnCollapsed || typeof state.learnCollapsed !== 'object') state.learnCollapsed = {};
      ds.forEach(d => {
        d.open = shouldOpen;
        state.learnCollapsed[d.dataset.cat] = !shouldOpen
      });
      save();
      syncLt()
    };
    $('#topicSearch').oninput = e => {
      topicQuery = e.target.value;
      renderLearnCatList(catBox, syncLt);
      syncLt()
    }
  } else if (tab === 'dict') {
    renderDictionary()
  } else if (tab === 'overrides') {
    renderOverrides()
  } else if (tab === 'conjugator') {
    renderConjugator()
  } else if (tab === 'signs') {
    renderSigns()
  } else if (tab === 'practice') {
    renderPracticeHub()
  } else if (tab === 'drills') {
    renderDrillsHub()
  } else if (tab === 'canvas') {
    renderCanvas()
  } else if (tab === 'kanjiFam') {
    renderKanjiFam()
  } else if (tab === 'commuter') {
    renderCommuter()
  } else if (tab === 'flashcards') {
    renderFlashcards()
  } else if (tab === 'numListen') {
    renderNumListen()
  } else if (tab === 'scenarios') {
    renderScenarios()
  } else if (tab === 'simulators') {
    renderSimulators()
  } else if (tab === 'flickTrainer') {
    renderFlickTrainer()
  } else if (tab === 'register') {
    renderRegister()
  } else if (tab === 'textReader') {
    renderTextReader()
  } else if (tab === 'kanjiRadicals') {
    renderKanjiRadicals()
  } else if (tab === 'srsCloze') {
    renderSrsCloze()
  } else if (tab === 'focusTimer') {
    renderFocusTimer()
  } else if (tab === 'speechCheck') {
    renderSpeechCheck()
  } else if (tab === 'shadowing') {
    if (!shadowingPractice) startShadowingPractice('');
    else renderShadowingPractice()
  } else if (tab === 'listeningComp') {
    if (!listeningComp) startListeningComp('');
    else renderListeningComp()
  } else if (tab === 'games') {
    renderGamesHub()
  } else if (tab === 'parser') {
    renderParser()
  } else if (tab === 'mediaHub') {
    renderMediaHub()
  } else if (tab === 'blitz') {
    renderBlitz(false)
  } else if (tab === 'dictation') {
    renderDictation()
  } else if (tab === 'travelGuide') {
    renderTravelGuide()
  } else if (tab === 'report') {
    renderReport()
  } else if (tab === 'custom') {
    renderCustom()
  } else if (tab === 'more') {
    renderMoreHub()
  } else if (tab === 'dialogue') {
    if (conversation) renderConversation();
    else renderDialogues()
  } else if (tab === 'exams') {
    if (exam) renderExam();
    else renderExams()
  } else if (tab === 'reading') {
    renderReading()
  } else if (tab === 'writing') {
    renderWriting()
  } else if (tab === 'roadmap') {
    renderRoadmap()
  } else if (tab === 'journal') {
    renderJournal()
  } else if (tab === 'grammar') {
    renderGrammar()
  } else if (tab === 'review') {
    renderReviewTab()
  } else {
    renderSettingsTab()
  }
}
function renderReviewTab() {
    const rs = reviewStats(),
      tp = todayProgress(),
      lb = levelBreakdown(),
      badges = getBadges(),
      bDone = badges.filter(b => b.ok).length,
      enConvs = conversations.filter(c => isLevelEnabled(c[0])),
      enStories = stories.filter(s => isLevelEnabled(s[0])),
      enWriting = writingTasks.filter(t => isLevelEnabled(t.level)),
      enListen = listeningTasks.filter(t => isLevelEnabled(t[1])),
      dDone = Object.keys(state.dialogDone || {}).filter(k => state.dialogDone[k] && conversations[Number(k)] && isLevelEnabled(conversations[Number(k)][0])).length,
      rDone = Object.keys(state.readDone || {}).filter(k => state.readDone[k] && stories[Number(k)] && isLevelEnabled(stories[Number(k)][0])).length,
      wDone = Object.keys(state.writingDone || {}).filter(k => state.writingDone[k] && enWriting.some(t => t.id === k)).length,
      lDone = enListen.filter(t => (state.listenDone || {})[t[0]]).length;
    const days = Array.from({
      length: 7
    }, (_, i) => {
      const dt = new Date();
      dt.setDate(dt.getDate() - (6 - i));
      const key = [dt.getFullYear(), String(dt.getMonth() + 1).padStart(2, '0'), String(dt.getDate()).padStart(2, '0')].join('-'),
        lbl = dt.toLocaleDateString(isEn() ? 'en-US' : 'de-DE', {
          weekday: 'short'
        }).slice(0, 2);
      return {
        lbl,
        val: ((state.dailyLog || {})[key] || {}).answers || 0,
        isToday: i === 6
      }
    });
    const maxD = Math.max(tp.goal, ...days.map(x => x.val), 1);
    const rTab = (window._reviewSubTab || state.reviewSubTab) === 'stats' ? 'stats' : 'practice';
    const revCol = state.reviewCollapsed && typeof state.reviewCollapsed === 'object' ? state.reviewCollapsed : {};
    const revIds = ['compass', 'activity', 'heatmap', 'shinkansen', 'levels', 'badges'];
    const revAllCol = revIds.every(id => !!revCol[id]);
    const revGrp = (id, ico, title, inner) => `<details class="card prac-group" data-rev-group="${id}" ${!revCol[id]?'open':''}><summary class="prac-group-sum"><span>${ico} <b>${esc(title)}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="rev-group-body">${inner}</div></details>`;
    const revBar = `<div class="subtab-bar" role="tablist" aria-label="${L('Üben-Ansicht','Review view')}"><button type="button" role="tab" aria-selected="${rTab==='practice'}" class="subtab-btn${rTab==='practice'?' active':''}" data-review-tab="practice">🔁 ${L('Jetzt üben','Practice now')}</button><button type="button" role="tab" aria-selected="${rTab==='stats'}" class="subtab-btn${rTab==='stats'?' active':''}" data-review-tab="stats">📊 ${L('Statistik & Reise','Stats & Journey')}</button></div>`;
    const revPracticeHtml = `<section class="card"><h2>${L('🔁 Wiederholen (SRS)','🔁 Review (SRS)')}</h2><div class="stats"><div class="stat"><strong>${rs.due}</strong><small>${L('Heute fällig','Due today')}</small></div><div class="stat"><strong>${rs.problems}</strong><small>${L('Problemwörter','Problem words')}</small></div><div class="stat"><strong>${rs.mastered}</strong><small>${L('Gefestigt','Mastered')}</small></div></div><p class="muted">${rs.tracked} ${L('im Plan','tracked')} · ${rs.learning} ${L('im Aufbau','learning')} · ${rs.dueSoon} ${L('in den nächsten 7 Tagen','in the next 7 days')}</p>${rs.due?`<button id="reviewStart" class="btn wide">${L('🔁 Fällige wiederholen','🔁 Review due')} (${rs.due})</button>`:`<p class="muted" style="font-size:13px;margin:8px 0 0">${L('✨ Heute nichts fällig – wie wäre es mit einem kurzen Mix?','✨ Nothing due today — how about a quick mix?')}</p><button id="reviewMixFallback" type="button" class="btn wide" style="margin-top:6px">${L('🎯 Heute-Mix (3 Min.) starten','🎯 Start Today’s Mix (3 min)')}</button>`}<button id="reviewCardsStart" class="btn secondary wide" style="margin-top:8px">${L('🃏 Fällige als Karteikarten','🃏 Due as flashcards')}</button><button id="reviewClozeStart" class="btn secondary wide" style="margin-top:8px">${L('🧩 Dynamischer SRS-Lückentext','🧩 Dynamic SRS cloze')}</button><button id="probStart" class="btn secondary wide" style="margin-top:8px" ${rs.problems?'':'disabled'}>${L('🎯 Problemwörter üben','🎯 Practice problem words')} (${rs.problems})</button></section>${renderSrsForecastCardHtml()}${renderWeaknessRadarHtml()}${renderConfusionRadarHtml()}`;
    const revStatsHtml = `<div class="prac-toolbar" style="justify-content:flex-end;margin-bottom:10px"><button id="reviewToggleAll" type="button" class="btn secondary" style="min-height:38px;padding:6px 12px;font-size:12px;white-space:nowrap">${revAllCol?L('Alle auf','Expand all'):L('Alle zu','Collapse all')}</button></div>${revGrp('compass','🧭',L('JLPT-Readiness-Kompass','JLPT Readiness Compass'),renderJlptCompassCardHtml())}${revGrp('activity','📊',L('7-Tage-Aktivität','7-Day Activity'),`<section class="card"><h2>${L('📊 7-Tage-Aktivität','📊 7-Day Activity')}</h2><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:96px;margin:10px 0 4px">${days.map(x=>`<div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><small style="font-size:11px;color:var(--muted)">${x.val}</small><div style="width:100%;max-width:34px;border-radius:8px;height:${Math.max(4,Math.round(62*x.val/maxD))}px;background:${x.isToday?'var(--accent)':'var(--accent-2)'};opacity:${x.val?1:.25}"></div><small style="font-size:11px;font-weight:${x.isToday?'800':'500'}">${x.lbl}</small></div>`).join('')}</div><p class="muted" style="font-size:13px">${L('Heute','Today')}: ${tp.count}/${tp.goal} ${L('Antworten','answers')} · ${L('Gesamt','Total')}: ${state.total} (${state.total?Math.round(state.correct/state.total*100):0} ${L('% richtig','% correct')})<br>${(()=>{const bs=Math.max(state.bestStreak||0,activeStreak());return `🏆 ${L('Rekord','Record')}: ${bs} ${bs===1?L('Tag','day'):L('Tage','days')}`})()}</p></section>`)}${revGrp('heatmap','🟩',L('12-Wochen-Aktivitäts-Heatmap','12-Week Activity Heatmap'),renderHeatmapHtml())}${revGrp('shinkansen','🚅',L('Shinkansen-Reisekarte','Shinkansen Journey Map'),renderShinkansenMapHtml())}${revGrp('levels','📈',L('Fortschritt nach Niveau (JLPT)','Progress by Level (JLPT)'),`<section class="card"><h2>${L('📈 Fortschritt nach Niveau (JLPT)','📈 Progress by Level (JLPT)')}</h2>${enabledLevelList().map(lv=>{const x=lb[lv];return `<div style="margin:9px 0"><div class="row" style="font-size:14px"><b>${levelWithJlpt(lv)}</b><span>${x.done}/${x.total} (${x.total?Math.round(100*x.done/x.total):0} %)</span></div>${progress(x.done,x.total)}</div>`}).join('')}<div class="grid" style="margin-top:12px"><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${dDone}/${enConvs.length}</b><br><small class="muted">${L('Dialoge','Dialogues')}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${rDone}/${enStories.length}</b><br><small class="muted">${L('Lesetexte','Reading')}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${wDone}/${enWriting.length}</b><br><small class="muted">${L('Schreibtexte','Writing')}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${lDone}/${enListen.length}</b><br><small class="muted">${L('Hörtests','Listening')}</small></div></div></section>`)}${revGrp('badges','🏅',`${L('Erfolge & Abzeichen','Achievements & Badges')} (${bDone}/${badges.length})`,`<section class="card"><h2>${L('🏅 Erfolge & Abzeichen','🏅 Achievements & Badges')} (${bDone}/${badges.length})</h2><div class="grid">${badges.map(b=>`<div class="feedback" style="margin:0;padding:12px;opacity:${b.ok?1:.48};border:1px solid ${b.ok?'var(--accent)':'transparent'}"><b>${b.ico} ${esc(b.name)}</b><br><small class="muted">${esc(b.desc)}</small></div>`).join('')}</div></section>`)}<button id="openReport" class="btn secondary wide" style="margin-bottom:12px">${L('📄 Druckbaren Lernbericht öffnen','📄 Open printable study report')}</button>`;
    view.innerHTML = revBar + (rTab === 'stats' ? revStatsHtml : revPracticeHtml);
    view.querySelectorAll('[data-review-tab]').forEach(b => b.onclick = () => {
      window._reviewSubTab = b.dataset.reviewTab;
      state.reviewSubTab = b.dataset.reviewTab;
      save();
      render()
    });
    if ($('#reviewToggleAll')) $('#reviewToggleAll').onclick = () => {
      const nowAll = revIds.every(id => state.reviewCollapsed && state.reviewCollapsed[id]);
      state.reviewCollapsed = {};
      if (!nowAll)
        for (const id of revIds) state.reviewCollapsed[id] = true;
      save();
      render()
    };
    view.querySelectorAll('details[data-rev-group]').forEach(d => d.addEventListener('toggle', () => {
      if (!state.reviewCollapsed || typeof state.reviewCollapsed !== 'object') state.reviewCollapsed = {};
      if (d.open) delete state.reviewCollapsed[d.dataset.revGroup];
      else state.reviewCollapsed[d.dataset.revGroup] = true;
      save();
      const bt = $('#reviewToggleAll');
      if (bt) {
        const ac = revIds.every(id => state.reviewCollapsed && state.reviewCollapsed[id]);
        bt.textContent = ac ? L('Alle auf', 'Expand all') : L('Alle zu', 'Collapse all')
      }
    }));
    if ($('#reviewStart')) $('#reviewStart').onclick = () => startReview();
    if ($('#reviewMixFallback')) $('#reviewMixFallback').onclick = () => startTodayMix(3);
    if ($('#reviewCardsStart')) $('#reviewCardsStart').onclick = () => {
      tab = 'flashcards';
      startFlashcards(rs.due ? 'due' : 'mix')
    };
    if ($('#reviewClozeStart')) $('#reviewClozeStart').onclick = () => {
      srsClozeState = null;
      tab = 'srsCloze';
      render()
    };
    if ($('#catchupLimit')) {
      $('#catchupLimit').value = String([0, 10, 20, 30].includes(Number(state.catchupLimit)) ? Number(state.catchupLimit) : 0);
      $('#catchupLimit').onchange = e => {
        state.catchupLimit = Number(e.target.value);
        save()
      }
    };
    if ($('#vacationToggle')) $('#vacationToggle').onchange = e => {
      if (e.target.checked) {
        state.vacationMode = true;
        state.vacationSince = today();
        save();
        render()
      } else {
        if (state.vacationSince) {
          const d1 = new Date(state.vacationSince + 'T00:00:00'),
            d2 = new Date(today() + 'T00:00:00'),
            delta = Math.max(0, Math.round((d2 - d1) / 86400000));
          if (delta > 0) {
            for (const v of Object.values(state.reviewSchedule || {})) {
              if (v && typeof v.due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v.due)) {
                const nd = new Date(v.due + 'T00:00:00');
                nd.setDate(nd.getDate() + delta);
                v.due = [nd.getFullYear(), String(nd.getMonth() + 1).padStart(2, '0'), String(nd.getDate()).padStart(2, '0')].join('-')
              }
            }
            showEePop(L(`🏖️ Pause beendet – Termine um +${delta} Tage verschoben!`, `🏖️ Pause ended — due dates shifted +${delta} days!`), 2000)
          }
        }
        state.vacationMode = false;
        state.vacationSince = '';
        save();
        render()
      }
    };
    if ($('#jlptNextStepBtn')) $('#jlptNextStepBtn').onclick = () => {
      tab = $('#jlptNextStepBtn').dataset.goTab;
      render()
    };
    if ($('#probStart')) $('#probStart').onclick = () => startProblemReview();
    if ($('#focusWeakBtn')) $('#focusWeakBtn').onclick = () => startWeaknessFocus();
    if ($('#confusionDrillBtn')) $('#confusionDrillBtn').onclick = () => startConfusionDrill();
    view.querySelectorAll('[data-shink-st]').forEach(g => g.onclick = () => {
      selectedShinkIdx = Number(g.dataset.shinkSt);
      render()
    });
    if ($('#openReport')) $('#openReport').onclick = () => {
      tab = 'report';
      render()
    }
}
function renderSettingsTab() {
    const vs = jaVoices(),
      isStandalone = isStandaloneMode(),
      spTxt = storagePersisted === 'persisted' ? L('geschützt (persistenter Speicher)', 'protected (persistent storage)') : storagePersisted === 'standard' ? L('Browser-Standard (regelmäßig Backup empfohlen)', 'browser default (regular backup recommended)') : storagePersisted === 'unavailable' ? L('nicht verfügbar (Backup empfohlen)', 'unavailable (backup recommended)') : L('wird geprüft…', 'checking…');
    view.innerHTML = `${subBackBtn('more','Mehr')}<section class="card"><h2>${L('📲 Als App installieren (PWA)','📲 Install as App (PWA)')}</h2>${isStandalone?`<p class="muted">${L('✅ Nihongo läuft bereits als installierte App.','✅ Nihongo is already running as an installed app.')}</p>`:`${deferredInstallPrompt?`<button id="pwaInstall" class="btn wide" style="margin-bottom:10px">${L('📲 App installieren','📲 Install app')}</button>`:''}<div class="grid" style="margin-bottom:10px"><button id="openIosGuide" type="button" class="btn secondary">${L('🍎 iOS-Anleitung','🍎 iOS guide')}</button><button id="copyAppUrl" type="button" class="btn secondary">${L('🔗 Link kopieren','🔗 Copy link')}</button></div><p class="muted">${L('<b>iPhone / iPad (Safari):</b> Teilen-Symbol → <i>Zum Home-Bildschirm</i>.<br><b>Android (Chrome/Edge, z. B. Pixel 10):</b> Menü (⋮) → <i>App installieren</i> bzw. <i>Zum Startbildschirm</i>.','<b>iPhone / iPad (Safari):</b> Share icon → <i>Add to Home Screen</i>.<br><b>Android (Chrome/Edge, e.g. Pixel 10):</b> Menu (⋮) → <i>Install app</i> or <i>Add to Home screen</i>.')}</p><p class="muted" style="font-size:12px">${L('Hinweis: Offline-Speicherung (Service Worker) greift beim ersten Öffnen über <b>https://</b> oder <b>localhost</b>.','Note: Offline caching (Service Worker) activates on first load via <b>https://</b> or <b>localhost</b>.')}</p><div id="qrBox" class="qr-box"><div class="qr-wrap">${renderQrSvg(location.href,176)}</div><p class="muted" style="font-size:12px;margin:8px 0 0;word-break:break-all">${esc(location.href)}<br>${L('Mit iPhone-/Pixel-Kamera scannen, um den Link direkt zu öffnen.','Scan with iPhone/Pixel camera to open the link directly.')}</p></div>${state.installDismissed?`<button id="showInstallBanner" type="button" class="btn secondary wide" style="margin-top:8px">${L('📲 Install-Hinweis auf Startseite wieder zeigen','📲 Show install banner on home screen again')}</button>`:''}`}</section><section class="card"><h2>${L('⚙️ Einstellungen','⚙️ Settings')}</h2><label>${L('App-Sprache (On-the-fly umschaltbar)','App language (switches live)')}<br><select id="uiLang"><option value="de">Deutsch (DE → JP)</option><option value="en">English (EN → JP)</option></select></label><div id="levelToggleBox" class="feedback" style="margin:10px 0;padding:12px"><b style="display:block;margin-bottom:4px">🎯 ${L('Aktive Lernstufen (A1–B2)','Active Study Levels (A1–B2)')}</b><p class="muted" style="font-size:12px;margin:0 0 8px">${L('Blende Stufen nach Bedarf ein oder aus – dein Lernfortschritt bleibt dabei immer erhalten.','Show or hide levels as needed — your learning progress is always preserved.')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${ALL_LEVELS.map(lv=>{const on=enabledLevelsMap()[lv];return `<button type="button" class="btn ${on?'':'secondary'}" style="min-height:36px;padding:5px 10px;font-size:12.5px" data-toggle-level="${lv}" aria-pressed="${on}">${esc(levelWithJlpt(lv))}</button>`}).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn ${!isAllLevelsEnabled()&&enabledLevelList().join(',')==='A1,A2'?'':'secondary'}" style="min-height:34px;padding:4px 10px;font-size:12px" data-level-preset="a1a2">🌱 ${L('Nur A1 & A2','A1 & A2 only')}</button><button type="button" class="btn ${isAllLevelsEnabled()?'':'secondary'}" style="min-height:34px;padding:4px 10px;font-size:12px" data-level-preset="all">🌐 ${L('Alle (A1–B2)','All (A1–B2)')}</button></div></div><label><input id="romaji" type="checkbox" ${state.romaji?'checked':''}> ${L('Romaji als Hilfe anzeigen','Show Romaji hint')}</label><label>${L('Schwierigkeit','Difficulty')}<br><select id="difficulty"><option value="easy">${L('Einfach (2 Antworten)','Easy (2 choices)')}</option><option value="normal">${L('Normal (4 Antworten)','Normal (4 choices)')}</option><option value="hard">${L('Schwer (6 Antworten)','Hard (6 choices)')}</option></select></label><label><input id="adaptiveDiff" type="checkbox" ${state.adaptiveDifficulty!==false?'checked':''}> ${L('Adaptive Schwierigkeit (passt Antworten automatisch an)','Adaptive difficulty (adjusts choices automatically)')}</label><label>${L('Tagesziel (Antworten)','Daily goal (answers)')}<br><select id="dailyGoal"><option value="10">${L('10 Antworten / Tag','10 answers / day')}</option><option value="20">${L('20 Antworten / Tag','20 answers / day')}</option><option value="30">${L('30 Antworten / Tag','30 answers / day')}</option><option value="50">${L('50 Antworten / Tag','50 answers / day')}</option></select></label><label>${L('Übungsmodus','Practice mode')}<br><select id="mode"><option value="mixed">${L('Gemischt','Mixed')}</option><option value="normal">${L('Japanisch → Deutsch','Japanese → English')}</option><option value="reverse">${L('Deutsch → Japanisch','English → Japanese')}</option><option value="listening">${L('Hörverständnis','Listening')}</option></select></label><label>${L('Sprechtempo','Speech speed')}<br><select id="speed"><option value="0.7">${L('Langsam','Slow')}</option><option value="0.85">${L('Normal zum Lernen','Learning pace')}</option><option value="1">${L('Normal','Normal')}</option></select></label><label>${L('Japanische Stimme','Japanese voice')}<br><select id="voice"><option value="">${L('Automatisch','Automatic')}</option>${vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label><p class="muted" id="speechStatus">${esc(speechStatus())}</p><button id="speechTest" class="btn secondary wide">${L('🔊 Japanische Stimme testen','🔊 Test Japanese voice')}</button><label><input id="dark" type="checkbox" ${state.dark?'checked':''}> Dark Mode</label><label><input id="highContrast" type="checkbox" ${state.highContrast?'checked':''}> ${L('Hochkontrast-Modus','High-contrast mode')}</label><label><input id="imeSetting" type="checkbox" ${state.imeEnabled?'checked':''}> ${L('Live-Romaji → Hiragana (IME) aktivieren','Enable live Romaji → Hiragana (IME)')}</label><label><input id="soundFx" type="checkbox" ${state.soundFx!==false?'checked':''}> ${L('Sanfte Sound-Effekte (Web Audio)','Gentle sound effects (Web Audio)')}</label><label><input id="haptics" type="checkbox" ${state.haptics!==false?'checked':''}> ${L('Haptisches Feedback (Vibration)','Haptic feedback (vibration)')}</label><label><input id="autoNext" type="checkbox" ${state.autoNext?'checked':''}> ${L('⏩ Auto-Weiter bei richtiger Antwort (Quiz, Drills, Mix & Übungen)','⏩ Auto-advance on correct answers (quizzes, drills, mix & exercises)')}</label><label>${L('Farb-Theme (Japanisch inspiriert)','Color theme (Japanese-inspired)')}<br><select id="colorTheme">${availableColorThemes().map(t=>`<option value="${t.id}">${t.ico} ${esc(t.name)} (${esc(t.sub)})</option>`).join('')}</select></label><div id="themeSwatches" class="theme-grid">${availableColorThemes().map(t=>{const act=(state.colorTheme||'sakura')===t.id;return `<button type="button" class="theme-chip${act?' active':''}" data-pick-theme="${t.id}" aria-pressed="${act}"><span class="theme-dots"><span class="theme-dot" style="background:${t.c1}"></span><span class="theme-dot" style="background:${t.c2}"></span></span><span style="min-width:0;overflow:hidden"><b style="display:block;font-size:13px;line-height:1.15">${t.ico} ${esc(t.name)}</b><small class="muted" style="font-size:11px;display:block">${esc(t.sub)}</small></span></button>`}).join('')}</div><label>${L('App-Icon (Farbton anpassen)','App icon (customize color)')}</label>${(()=>{const curId=APP_ICON_PRESETS.some(x=>x.id===state.appIcon)?state.appIcon:'default',curHex=/^#[0-9a-f]{6}$/i.test(state.appIconColor||'')?state.appIconColor.toLowerCase():'#f6bfca',curP=APP_ICON_PRESETS.find(x=>x.id===curId)||APP_ICON_PRESETS[0],curName=isEn()?curP.nameEn:curP.nameDe;return `<div class="icon-preview-row"><div id="appIconPreview" class="icon-preview-box">${buildAppIconSvg(curId,curHex,'prev')}</div><div style="flex:1;min-width:0"><b id="appIconName" style="display:block;font-size:14px">${esc(curName)}</b><button id="downloadAppIcon" type="button" class="btn secondary" style="min-height:38px;padding:6px 12px;font-size:13px;margin-top:6px">${L('⬇️ PNG (512×512)','⬇️ PNG (512×512)')}</button></div></div><div id="iconSwatches" class="theme-grid">${APP_ICON_PRESETS.map(p=>{const act=curId===p.id,pn=isEn()?p.nameEn:p.nameDe,ps=isEn()?p.subEn:p.subDe;return `<button type="button" class="theme-chip${act?' active':''}" data-pick-icon="${p.id}" aria-pressed="${act}"><span class="icon-chip-ico">${buildAppIconSvg(p.id,curHex,'sw_'+p.id)}</span><span style="min-width:0;overflow:hidden"><b style="display:block;font-size:13px;line-height:1.15">${esc(pn)}</b><small class="muted" style="font-size:11px;display:block">${esc(ps)}</small></span></button>`}).join('')}</div><div class="icon-color-row"><input id="appIconColor" type="color" value="${curHex}" aria-label="${L('Eigene Icon-Farbe wählen','Pick custom icon color')}"><input id="appIconHex" type="text" maxlength="7" value="${curHex}" aria-label="${L('HEX-Farbcode','HEX color code')}"></div><div id="appIconCustomHint" class="feedback" style="margin:6px 0 8px;padding:9px 11px;font-size:12px;${curId==='custom'?'':'display:none'}">${L('ℹ️ <b>Eigene HEX-Farbe:</b> Android &amp; iOS können frei gewählte HEX-Farben beim direkten Installieren technisch nicht automatisch als App-Icon übernehmen (sonst wird das Standard-Icon genutzt). Lade dein Icon oben über <b>„⬇️ PNG (512×512)“</b> manuell herunter und setze es über Apple Kurzbefehle (iOS) bzw. einen Shortcut-Maker / Launcher (Android).','ℹ️ <b>Custom HEX color:</b> For technical reasons, Android &amp; iOS cannot automatically use custom HEX colors as the app icon during install (they fall back to the default icon). Download your icon manually via <b>“⬇️ PNG (512×512)”</b> above and set it via Apple Shortcuts (iOS) or a shortcut maker / launcher (Android).')}</div><p class="muted" style="font-size:12px;margin:0 0 10px">${L('Header-Logo & Browser-Tab ändern sich sofort. Die festen Farb-Presets werden beim Installieren auf Android (Chrome/Pixel) &amp; iOS (Safari) direkt als App-Icon übernommen – falls schon installiert, einfach neu hinzufügen. Für eigene HEX-Farben ist der manuelle PNG-Download nötig.','Header logo & browser tab update immediately. Built-in color presets are used directly when installing on Android (Chrome/Pixel) &amp; iOS (Safari) — if already installed, simply re-add it. Custom HEX colors require the manual PNG download.')}</p>`})()}<label>${L('Saisonale Hintergrund-Effekte','Seasonal background effects')}<br><select id="seasonFx"><option value="auto">${L('Automatisch (Jahreszeit)','Automatic (by season)')}</option><option value="spring">${L('🌸 Frühling (Sakura)','🌸 Spring (Sakura)')}</option><option value="summer">${L('🎐 Sommer (Glühwürmchen)','🎐 Summer (Fireflies)')}</option><option value="autumn">${L('🍁 Herbst (Ahornblätter)','🍁 Autumn (Maple leaves)')}</option><option value="winter">${L('❄️ Winter (Schnee)','❄️ Winter (Snow)')}</option><option value="off">${L('Aus','Off')}</option></select></label><label>${L('Japanische Schriftgröße','Japanese font size')}<br><select id="fontScale"><option value="1">Normal (100 %)</option><option value="1.15">${L('Groß (115 %)','Large (115 %)')}</option><option value="1.3">${L('Sehr groß (130 %)','Extra large (130 %)')}</option></select></label><label><input id="kanjiHelp" type="checkbox" ${state.kanjiHelp?'checked':''}> ${L('Optionale B1-Kanji-Hilfe; B2-Wörter werden mit Kanji angezeigt, wenn verfügbar','Optional B1 Kanji help; B2 words are shown with Kanji when available')}</label></section><section class="card"><h2>${L('💾 Speicher & Backup','💾 Storage & Backup')}</h2><div class="feedback" style="font-size:13px"><b>${L('Speicher:','Storage:')}</b> ${idbAvailable?L('IndexedDB (lokal, viel Platz)','IndexedDB (local, plenty of space)'):L('Kein IndexedDB verfügbar','IndexedDB unavailable')}<br><b>${L('Schutz:','Protection:')}</b> ${esc(spTxt)}<br><span id="backupStatus"><b>${L('Letztes Backup:','Last backup:')}</b> ${esc(formatBackupDate(state.lastBackupAt))}</span><br><span id="manualBackupStatus"><b>${L('Letztes manuelles Backup:','Last manual backup:')}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}</span></div><label>${L('Erinnerung für manuelles Backup','Manual backup reminder')}<br><select id="backupRemindDays"><option value="7">${L('Nach 7 Tagen','After 7 days')}</option><option value="14">${L('Nach 14 Tagen (Standard)','After 14 days (default)')}</option><option value="30">${L('Nach 30 Tagen','After 30 days')}</option><option value="0">${L('Aus','Off')}</option></select></label><label><input id="autoBackup" type="checkbox" ${state.autoBackupOnLeave===true?'checked':''}> ${L('Automatisches Backup beim Verlassen herunterladen (max. 1× pro Tag)','Download automatic backup when leaving (max. 1× per day)')}</label><p class="muted" style="font-size:12px">${L('Hinweis: Einige mobile Browser (v. a. iOS Safari) blockieren automatische Downloads beim Schließen. Daher wird beim Verlassen zusätzlich ein lokaler Snapshot in IndexedDB angelegt – sichere gelegentlich auch manuell.','Note: Some mobile browsers (especially iOS Safari) block automatic downloads when closing. A local snapshot is also saved in IndexedDB on leave — please back up manually from time to time.')}</p><button class="btn wide" id="export">${L('💾 Backup jetzt sichern / teilen','💾 Save / share backup now')}</button><button class="btn secondary wide" id="restoreSnap" style="margin-top:10px">${L('♻️ Letzten lokalen Snapshot laden','♻️ Restore last local snapshot')}</button><label class="btn secondary wide" style="margin-top:10px">${L('⬆ Backup-Datei laden','⬆ Load backup file')}<input id="import" type="file" accept=".json,application/json" style="display:none"></label><div class="row" style="gap:8px;margin-top:12px;align-items:center">            <input id="icsTime" type="time" value="19:00" aria-label="${L('Erinnerungszeit','Reminder time')}" style="padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><button class="btn secondary" id="icsDownload" style="flex:1">${L('📅 Erinnerung (.ics)','📅 Reminder (.ics)')}</button></div><div id="transferBox" class="feedback" style="margin-top:14px;padding:12px"><h3 style="margin:0 0 6px">${L('📲 Offline-Geräte-Transfer (Code / QR)','📲 Offline Device Transfer (Code / QR)')}</h3><p class="muted" style="font-size:12px;margin:0 0 8px">${L('Übertrage Wörter, Decks oder Lernstand direkt per Copy-Paste-Code oder QR-Code – ganz ohne Cloud.','Transfer words, decks or progress directly via copy-paste code or QR code — no cloud needed.')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><button type="button" class="btn ${transferMode==='words'?'':'secondary'}" style="min-height:34px;padding:4px 10px;font-size:12px" data-tr-mode="words">${L('Wörter &amp; Decks (QR)','Words &amp; Decks (QR)')}</button><button type="button" class="btn ${transferMode==='full'?'':'secondary'}" style="min-height:34px;padding:4px 10px;font-size:12px" data-tr-mode="full">${L('Lernstand (Code)','Progress (Code)')}</button></div>${transferMode==='full'?`<p class="muted" style="font-size:11.5px;margin:0 0 8px">${L('Kein vollständiges Backup: Der Code enthält XP/Streak, Lesezeichen, Schilder, Lernpläne sowie begrenzte eigene Wörter und Decks. Nicht enthalten sind gelernte Wörter/Themen, SRS-Fälligkeiten, Prüfungen, Dialog-/Lese-/Hör-/Schreibfortschritt, Tagesstatistik, Einstellungen und Spielrekorde. Für vollständige Sicherungen bitte JSON-Backup verwenden.','This is not a full backup: the code includes XP/streak, bookmarks, signs, study plans, and limited custom words/decks. It does not include learned words/topics, SRS schedules, exams, dialogue/reading/listening/writing progress, daily stats, settings, or game records. Use a JSON backup for a complete backup.')}</p>`:`<p class="muted" style="font-size:11.5px;margin:0 0 8px">    ${L('Überträgt eigene Wörter (max. 120) und Decks (max. 20).','Transfers custom words (up to 120) and decks (up to 20).')}</p>`}<button type="button" id="trGen" class="btn secondary wide">${L('📤 Transfer-Code erstellen','📤 Generate transfer code')}</button>${lastTransferCode?`<textarea id="trOut" readonly rows="3" style="width:100%;margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:11px;font-family:monospace">${esc(lastTransferCode)}</textarea><button type="button" id="trCopy" class="btn secondary wide" style="margin-top:6px;min-height:36px">${L('📋 Code kopieren','📋 Copy code')}</button>${(()=>{const qm=buildQrMatrix(lastTransferCode);return qm?`<div class="qr-box" style="margin-top:8px"><div class="qr-wrap">${renderQrSvg(lastTransferCode,164)}</div></div>`:`<p class="muted" style="font-size:11.5px;margin:6px 0 0">${L('Code ist zu lang für einen QR-Code – bitte Copy-Paste nutzen.','Code is too long for a QR code — please use copy-paste.')}</p>`})()}`:''}<div class="row" style="gap:6px;margin-top:10px"><input id="trIn" type="text" placeholder="NH1:…" style="flex:1;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:12px"><button type="button" id="trImp" class="btn" style="min-height:38px;padding:6px 12px">${L('📥 Import','📥 Import')}</button></div></div><p style="margin-top:14px"><button class="btn danger wide" id="reset">${L('Fortschritt zurücksetzen','Reset progress')}</button></p></section>`;
    bindInstallActions(view);
    if ($('#openSetupSettings')) $('#openSetupSettings').onclick = () => {
      tab = 'settings';
      render()
    };
    if ($('#dismissSetupHint')) $('#dismissSetupHint').onclick = () => {
      state.setupHintDismissed = true;
      save();
      const bn = $('#homeSetupBanner');
      if (bn) bn.remove()
    };
    if ($('#uiLang')) {
      $('#uiLang').value = state.uiLang === 'en' ? 'en' : 'de';
      $('#uiLang').onchange = e => toggleUiLang(e.target.value)
    }
    const _cleanLevelFilters = () => {
      if (levelFilter && !isLevelEnabled(levelFilter)) levelFilter = '';
      if (dialogFilter && !isLevelEnabled(dialogFilter)) dialogFilter = '';
      if (readingFilter && !isLevelEnabled(readingFilter)) readingFilter = '';
      if (writingFilter && !isLevelEnabled(writingFilter)) writingFilter = ''
    };
    view.querySelectorAll('[data-toggle-level]').forEach(b => b.onclick = () => {
      const lv = b.dataset.toggleLevel,
        m = {
          ...enabledLevelsMap()
        };
      if (m[lv] && ALL_LEVELS.filter(x => m[x]).length <= 1) {
        showEePop(L('Mindestens eine Stufe muss aktiv bleiben.', 'At least one level must stay active.'), 1800);
        return
      }
      m[lv] = !m[lv];
      state.enabledLevels = m;
      _cleanLevelFilters();
      save();
      render()
    });
    view.querySelectorAll('[data-level-preset]').forEach(b => b.onclick = () => {
      state.enabledLevels = b.dataset.levelPreset === 'a1a2' ? {
        A1: true,
        A2: true,
        B1: false,
        B2: false
      } : {
        A1: true,
        A2: true,
        B1: true,
        B2: true
      };
      _cleanLevelFilters();
      save();
      render()
    });
    $('#mode').value = state.mode || 'mixed';
    $('#mode').onchange = e => {
      state.mode = e.target.value;
      save()
    };
    $('#difficulty').value = state.difficulty;
    $('#adaptiveDiff').onchange = e => {
      state.adaptiveDifficulty = e.target.checked;
      save()
    };
    $('#dailyGoal').value = String([10, 20, 30, 50].includes(state.dailyGoal) ? state.dailyGoal : 20);
    $('#dailyGoal').onchange = e => {
      state.dailyGoal = Number(e.target.value);
      save()
    };
    $('#speed').value = String(state.speed || 0.85);
    $('#speed').onchange = e => {
      state.speed = Number(e.target.value);
      save()
    };
    $('#voice').value = vs.some(v => v.voiceURI === state.voiceURI) ? state.voiceURI : '';
    $('#voice').onchange = e => {
      state.voiceURI = e.target.value;
      save();
      const st = $('#speechStatus');
      if (st) st.textContent = speechStatus()
    };
    $('#speechTest').onclick = () => speakJapanese('こんにちは。にほんごの おとを きいてください。');
    $('#romaji').onchange = e => {
      state.romaji = e.target.checked;
      save()
    };
    $('#kanjiHelp').onchange = e => {
      state.kanjiHelp = e.target.checked;
      save()
    };
    $('#autoBackup').onchange = e => {
      state.autoBackupOnLeave = e.target.checked;
      save()
    };
    if ($('#backupRemindDays')) {
      $('#backupRemindDays').value = String([0, 7, 14, 30].includes(Number(state.backupRemindDays)) ? Number(state.backupRemindDays) : 14);
      $('#backupRemindDays').onchange = e => {
        state.backupRemindDays = Number(e.target.value);
        save()
      }
    }
    $('#dark').onchange = e => {
      state.dark = e.target.checked;
      save();
      render()
    };
    $('#highContrast').onchange = e => {
      state.highContrast = e.target.checked;
      save();
      render()
    };
    $('#imeSetting').onchange = e => {
      state.imeEnabled = e.target.checked;
      save()
    };
    $('#soundFx').onchange = e => {
      state.soundFx = e.target.checked;
      save()
    };
    $('#haptics').onchange = e => {
      state.haptics = e.target.checked;
      save()
    };
    if ($('#autoNext')) $('#autoNext').onchange = e => {
      state.autoNext = e.target.checked;
      save()
    };
    $('#colorTheme').value = state.colorTheme || 'sakura';
    $('#colorTheme').onchange = e => {
      const v = e.target.value;
      state.colorTheme = v;
      if (!v.startsWith('hol-')) state.preHolidayTheme = '';
      if (v === 'random') pickDailyRandomTheme();
      save();
      render()
    };
    view.querySelectorAll('[data-pick-theme]').forEach(b => b.onclick = () => {
      const v = b.dataset.pickTheme;
      state.colorTheme = v;
      if (!v.startsWith('hol-')) state.preHolidayTheme = '';
      if (v === 'random') pickDailyRandomTheme();
      save();
      render()
    });
    const _refreshIconUi = () => {
      const cid = APP_ICON_PRESETS.some(x => x.id === state.appIcon) ? state.appIcon : 'default',
        chex = /^#[0-9a-f]{6}$/i.test(state.appIconColor || '') ? state.appIconColor.toLowerCase() : '#f6bfca',
        cp = APP_ICON_PRESETS.find(x => x.id === cid) || APP_ICON_PRESETS[0],
        prev = $('#appIconPreview'),
        nm = $('#appIconName');
      if (prev) prev.innerHTML = buildAppIconSvg(cid, chex, 'prev');
      if (nm) nm.textContent = isEn() ? cp.nameEn : cp.nameDe;
      view.querySelectorAll('[data-pick-icon]').forEach(el => {
        const a = el.dataset.pickIcon === cid;
        el.classList.toggle('active', a);
        el.setAttribute('aria-pressed', String(a))
      });
      const swC = view.querySelector('[data-pick-icon="custom"] .icon-chip-ico');
      if (swC) swC.innerHTML = buildAppIconSvg('custom', chex, 'sw_custom');
      const swT = view.querySelector('[data-pick-icon="theme"] .icon-chip-ico');
      if (swT) swT.innerHTML = buildAppIconSvg('theme', chex, 'sw_theme');
      const ch = $('#appIconCustomHint');
      if (ch) ch.style.display = cid === 'custom' ? '' : 'none';
      syncAppIcon()
    };
    view.querySelectorAll('[data-pick-icon]').forEach(b => b.onclick = () => {
      state.appIcon = b.dataset.pickIcon;
      save();
      _refreshIconUi()
    });
    if ($('#appIconColor')) $('#appIconColor').oninput = e => {
      const v = String(e.target.value || '').toLowerCase();
      if (/^#[0-9a-f]{6}$/.test(v)) {
        state.appIcon = 'custom';
        state.appIconColor = v;
        if ($('#appIconHex')) $('#appIconHex').value = v;
        save();
        _refreshIconUi()
      }
    };
    if ($('#appIconHex')) $('#appIconHex').oninput = e => {
      const raw = String(e.target.value || '').trim().toLowerCase(),
        val = raw.startsWith('#') ? raw : '#' + raw;
      if (/^#[0-9a-f]{6}$/.test(val)) {
        state.appIcon = 'custom';
        state.appIconColor = val;
        if ($('#appIconColor')) $('#appIconColor').value = val;
        save();
        _refreshIconUi()
      }
    };
    if ($('#downloadAppIcon')) $('#downloadAppIcon').onclick = () => {
      const cid = APP_ICON_PRESETS.some(x => x.id === state.appIcon) ? state.appIcon : 'default',
        chex = /^#[0-9a-f]{6}$/i.test(state.appIconColor || '') ? state.appIconColor.toLowerCase() : '#f6bfca',
        url = renderAppIconPngDataUrl(cid, chex, 512);
      if (!url) return;
      const a = document.createElement('a');
      a.href = url;
      a.download = `nihongo-icon-${cid}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove()
    };
    $('#seasonFx').value = state.seasonFx || 'auto';
    $('#seasonFx').onchange = e => {
      state.seasonFx = e.target.value;
      save();
      syncSeasonFx()
    };
    $('#fontScale').value = String(state.fontScale || 1);
    $('#fontScale').onchange = e => {
      state.fontScale = Number(e.target.value);
      save();
      render()
    };
    $('#difficulty').onchange = e => {
      state.difficulty = e.target.value;
      save()
    };
    $('#export').onclick = () => shareOrDownloadBackup();
    if ($('#icsDownload')) $('#icsDownload').onclick = () => downloadReminderIcs($('#icsTime') ? $('#icsTime').value : '19:00');
    view.querySelectorAll('[data-tr-mode]').forEach(b => b.onclick = () => {
      transferMode = b.dataset.trMode;
      lastTransferCode = '';
      render()
    });
    if ($('#trGen')) $('#trGen').onclick = () => {
      lastTransferCode = encodeTransferPayload(transferMode);
      render()
    };
    if ($('#trCopy')) $('#trCopy').onclick = () => {
      const t = $('#trOut');
      if (!t) return;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.value).catch(() => {});
      else {
        t.select();
        try {
          document.execCommand('copy')
        } catch {}
      }
      showEePop(L('📋 Transfer-Code kopiert!', '📋 Transfer code copied!'), 1600)
    };
    if ($('#trImp')) $('#trImp').onclick = async () => {
      try {
        const p = decodeTransferPayload($('#trIn').value);
        const res = await applyTransferPayload(p);
        alert(L(`Transfer erfolgreich! +${res.addedW} Wörter, +${res.addedD} Decks.`, `Transfer complete! +${res.addedW} words, +${res.addedD} decks.`))
      } catch (err) {
        alert(L('Transfer fehlgeschlagen: ', 'Transfer failed: ') + err.message)
      }
    };
    $('#restoreSnap').onclick = async () => {
      try {
        const snap = await idbGet(BACKUP_SNAP_KEY);
        if (!snap) {
          alert(L('Noch kein lokaler Snapshot vorhanden.', 'No local snapshot available yet.'));
          return
        }
        if (!confirm(L('Aktuellen Stand durch den letzten lokalen Snapshot ersetzen?', 'Replace current progress with the last local snapshot?'))) return;
        await applyImportedData(snap);
        alert(L('Lokaler Snapshot wiederhergestellt!', 'Local snapshot restored!'))
      } catch (err) {
        alert(L('Snapshot konnte nicht geladen werden: ', 'Could not load snapshot: ') + err.message)
      }
    };
    $('#import').onchange = async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        if (file.size > IMPORT_LIMITS.bytes) throw Error(L('Datei zu groß', 'File too large'));
        const data = JSON.parse(await file.text());
        await applyImportedData(data);
        alert(L('Backup erfolgreich geladen!', 'Backup loaded successfully!'))
      } catch (err) {
        alert(L('Import fehlgeschlagen: ', 'Import failed: ') + err.message)
      }
    };
    $('#reset').onclick = () => {
      if (confirm(L('Wirklich alle Fortschritte löschen?', 'Really delete all progress?'))) {
        state = structuredClone(defaults);
        state.startDate = today();
        invalidateVocabCaches();
        save();
        render()
      }
    }
  }
function start(unit){const enIdx=enabledItemIndices(unit);const base=enIdx.length?enIdx:unit.items.map((_,i)=>i);let missing=base.filter(i=>!(state.done[unit.id]||[]).includes(unit.items[i][0]));let pool=missing.length?missing:base;session={unit,indices:rand(pool).slice(0,5),pos:0,score:0,selected:null,review:false,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}function startReview(){const keys=dueKeys();const lim=Number(state.catchupLimit)||0;const picked=rand(keys).slice(0,lim>0?lim:10);session={pairs:picked.map(findItem).filter(Boolean),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}
function quiz(){if(!session)return;let s=session,len=s.review?s.pairs.length:s.indices.length;if(s.pos>=len){if(s.score===len&&len>0&&!s._eeFired){s._eeFired=true;triggerConfetti('gold');unlockEasterEgg('perfect',L('🎉 Perfekte Runde! 100 % richtig!','🎉 Perfect round! 100% correct!'))}view.innerHTML=`<section class="card hero" style="text-align:center"><div style="font-size:55px">🎉</div><h2>${L('Runde geschafft!','Round complete!')}</h2><p><b>${s.score}/${len}</b> ${L('richtig beantwortet','answered correctly')}</p><p>+${s.score*10} ${L('XP verdient','XP earned')}</p><button id="finish" class="btn wide">${L('Zur Übersicht','Back to Home')}</button></section>`;$('#finish').onclick=()=>{session=null;tab='home';render()};return}const unit=s.review?s.pairs[s.pos].unit:s.unit,idx=s.review?s.pairs[s.pos].index:s.indices[s.pos],item=unit.items[idx],key=itemId(unit,idx),mDe=wordMeaning(unit,idx),mRom=wordRomaji(unit,idx);let isScript=unit.id==='hira'||unit.id==='kata';let prompt=s.mode==='reverse'?mDe:item[0],answer=s.mode==='reverse'?item[0]:mDe;let effDiff=effectiveDifficulty(key);if(!s.options){const pool=[...new Set(unit.items.map((it,ix)=>s.mode==='reverse'?it[0]:wordMeaning(unit,ix)).filter(x=>x!==answer))];const twin=s.review&&s.pairs[s.pos]&&s.pairs[s.pos].twin;const need=(effDiff==='easy'?2:effDiff==='hard'?6:4)-1;const picks=[];if(twin&&twin!==answer)picks.push(twin);for(const x of rand(pool)){if(picks.length>=need)break;if(!picks.includes(x))picks.push(x)}s.options=rand([answer,...picks])}let correct=s.selected===answer,diffLabel=effDiff==='easy'?L('Einfach','Easy'):effDiff==='hard'?L('Schwer','Hard'):'Normal';view.innerHTML=`<section class="card"><div class="row"><span class="pill">${unit.icon} ${esc(unitTitle(unit))}${state.adaptiveDifficulty!==false?' · '+L('Adaptiv','Adaptive')+': '+diffLabel:''}</span><span class="muted">${L('Frage','Question')} ${s.pos+1}/${len}</span></div>${progress(s.pos,len)}<div class="question">${s.mode==='listening'?'🎧':esc(prompt)}</div><div style="text-align:center;margin-top:8px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">${s.mode==='reverse'&&s.selected===null?'':`<button id="speak" type="button" class="btn secondary">${L('🔊 Anhören','🔊 Listen')}</button>`}<button id="quizBm" type="button" class="btn secondary" aria-label="${L('Lesezeichen umschalten','Toggle bookmark')}" aria-pressed="${isBookmarked(key)}">${isBookmarked(key)?L('⭐ Gemerkt','⭐ Saved'):L('☆ Merken','☆ Save')}</button></div><div class="reading">${s.mode==='normal'&&state.romaji&&!isScript?esc(mRom):'&nbsp;'}</div>${kanjiWordHelp(unit,idx)}<p class="muted" style="text-align:center">${s.mode==='listening'?L('Höre zu und wähle die Bedeutung.','Listen and choose the meaning.'):s.mode==='reverse'?L('Wie heißt das auf Japanisch?','How do you say this in Japanese?'):isScript?L('Welche Silbe ist das?','Which syllable is this?'):L('Was bedeutet das auf Deutsch?','What does this mean in English?')}</p><div class="answers">${s.options.map((opt,i)=>`<button class="answer ${s.selected!==null?(opt===answer?'correct':opt===s.selected?'wrong':''):''}" data-answer="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status"><div class="row" style="align-items:flex-start;gap:8px"><div>${correct?L('✅ Richtig! +10 XP','✅ Correct! +10 XP'):L('💡 Richtig wäre: ','💡 Correct answer: ')+esc(answer)}<br><small>${esc(item[0])} · ${esc(mRom)}</small></div><button id="quizEdit" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12px" aria-label="${L('Übersetzung korrigieren','Edit translation')}">${L('✏️ Korrigieren','✏️ Edit')}</button></div></div>${exampleHtml(unit,idx)}<button class="btn wide" id="next">${s.pos===len-1?L('Ergebnis ansehen','View results'):L('Weiter →','Next →')}</button>`:''}<button class="btn secondary wide" id="quit" style="margin-top:12px">${L('Runde verlassen','Leave round')}</button></section>`;if($('#speak'))$('#speak').onclick=()=>speakJapanese(item[0]);if($('#quizBm'))$('#quizBm').onclick=()=>{toggleBookmark(key);quiz()};if($('#quizEdit'))$('#quizEdit').onclick=()=>openVocabEditModal(key,()=>{s.options=null;quiz()});view.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(s.selected!==null)return;s.selected=s.options[Number(b.dataset.answer)];const ok=s.selected===answer;state.total++;if(ok){state.correct++;state.xp+=10;s.score++;if(!state.done[unit.id])state.done[unit.id]=[];if(!state.done[unit.id].includes(item[0]))state.done[unit.id].push(item[0]);if(state.miss[key]){state.miss[key]--;if(!state.miss[key])delete state.miss[key]}}else{state.miss[key]=(state.miss[key]||0)+1;const matchIdx=unit.items.findIndex((it,ix)=>ix!==idx&&(s.mode==='reverse'?it[0]===s.selected:wordMeaning(unit,ix)===s.selected));if(matchIdx>=0){const wk=itemId(unit,matchIdx),ck=[key,wk].sort().join('|');state.confusions=state.confusions||{};if(Object.keys(state.confusions).length<200||state.confusions[ck])state.confusions[ck]=(state.confusions[ck]||0)+1}}scheduleReview(key,ok);pushRecentResult(ok);recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();quiz();scheduleAutoNext(ok,'#next')});if(s.selected!==null)$('#next').onclick=()=>{s.pos++;s.selected=null;s.options=null;if(state.mode==='mixed')s.mode=['normal','reverse','listening'][Math.floor(Math.random()*3)];quiz()};$('#quit').onclick=()=>{session=null;render()}}
function jaVoices(){return('speechSynthesis' in window)?window.speechSynthesis.getVoices().filter(v=>/^ja([-_]|$)/i.test(v.lang)):[]}
function selectedJaVoice(){const vs=jaVoices();return(state.voiceURI&&vs.find(v=>v.voiceURI===state.voiceURI))||vs[0]||null}
function speechStatus(){if(!('speechSynthesis' in window))return L('Dieser Browser unterstützt keine integrierte Sprachausgabe.','This browser does not support built-in speech synthesis.');const voices=window.speechSynthesis.getVoices(),voice=selectedJaVoice();return voice?L(`Japanische Stimme aktiv: ${voice.name} (${voice.lang}).`,`Japanese voice active: ${voice.name} (${voice.lang}).`):voices.length?L('Keine japanische Stimme in der Browserliste. Installiere eine japanische Systemstimme.','No Japanese voice in the browser list. Install a Japanese system voice.'):L('Die Browser-Stimmenliste ist noch leer. Lade die Seite nach dem Laden der Systemstimmen neu.','The browser voice list is still empty. Reload the page after system voices load.')}
let _audioCtx=null;
function playTone(freq,dur,type='sine',vol=0.06,delay=0){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!_audioCtx)_audioCtx=new AC();
  if(_audioCtx.state==='suspended')_audioCtx.resume().catch(()=>{});
  const t0=_audioCtx.currentTime+delay;
  const osc=_audioCtx.createOscillator(),gain=_audioCtx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,t0);
  gain.gain.setValueAtTime(0.0001,t0);
  gain.gain.exponentialRampToValueAtTime(vol,t0+0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  osc.connect(gain);gain.connect(_audioCtx.destination);
  osc.start(t0);osc.stop(t0+dur+0.02);
 }catch{}
}
function playFeedback(ok){
 if(state.soundFx!==false){
  if(ok){playTone(523.25,0.12,'sine',0.06,0);playTone(659.25,0.18,'sine',0.06,0.09)}
  else{playTone(250,0.14,'triangle',0.05,0);playTone(210,0.2,'triangle',0.045,0.1)}
 }
 if(state.haptics!==false&&typeof navigator.vibrate==='function'){
  try{navigator.vibrate(ok?15:[25,35,25])}catch{}
 }
}
function speakJapanese(text,rateOverride){
 if(!('speechSynthesis' in window)){alert(L('Dieser Browser unterstützt keine Sprachausgabe.','This browser does not support speech synthesis.'));return}
 const synth=window.speechSynthesis;
 function play(){const voice=selectedJaVoice();const utter=new SpeechSynthesisUtterance(text);utter.lang='ja-JP';utter.rate=Number(rateOverride||state.speed)||0.85;if(voice)utter.voice=voice;
 // Auch ohne bereits gelistete Stimme kann die Browser-Sprachausgabe ja-JP unterstützen.
 utter.onerror=e=>{const code=e&&e.error||'unknown';if(code==='canceled'||code==='interrupted')return;if(code==='not-allowed'){alert(L('Der Browser hat die Sprachausgabe blockiert. Starte sie direkt über die Anhören-Schaltfläche erneut.','Speech playback was blocked by the browser. Tap Listen again to start it.'));return}if(!voice||code==='language-unavailable'||code==='voice-unavailable'){alert(L('Keine japanische Systemstimme verfügbar. Installiere eine japanische Text-zu-Sprache-Stimme in den Systemeinstellungen und lade die App neu.','No Japanese system voice available. Install a Japanese text-to-speech voice in your system settings and reload.'));return}alert(L('Japanische Sprachausgabe fehlgeschlagen (','Japanese speech failed (')+code+L('). Bitte prüfe die Browser-Sprachausgabe und versuche es erneut.','). Please check browser speech settings and try again.'))};
 synth.cancel();if(synth.paused)synth.resume();synth.speak(utter)}
 if(synth.getVoices().length){play();return}
 let finished=false;const once=()=>{if(finished)return;finished=true;synth.removeEventListener('voiceschanged',once);play()};
 synth.addEventListener('voiceschanged',once);setTimeout(once,1200);
}
if('speechSynthesis' in window&&window.speechSynthesis.addEventListener){window.speechSynthesis.addEventListener('voiceschanged',()=>{if(tab!=='settings')return;const st=$('#speechStatus'),sel=$('#voice');if(st)st.textContent=speechStatus();if(sel){const vs=jaVoices();sel.innerHTML=`<option value="">${L('Automatisch','Automatic')}</option>`+vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('');sel.value=vs.some(v=>v.voiceURI===state.voiceURI)?state.voiceURI:''}})}
function openGlobalSearch(){
 const old=$('#globalSearchModal');if(old)closeManagedModal(old,false);
 const wrap=document.createElement('div');
 wrap.id='globalSearchModal';wrap.className='tut-bg';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',L('Globale Schnellsuche','Global Quick Search'));
 wrap.innerHTML=`<div class="tut-card gs-card"><div class="row" style="gap:8px;align-items:center;margin-bottom:8px"><h3 style="margin:0;font-size:16px">🔍 ${L('Schnellsuche','Quick Search')}</h3><button id="gsClose" type="button" class="btn secondary" style="min-height:36px;padding:6px 11px" aria-label="${L('Suche schließen','Close search')}">✕</button></div><input id="globalSearchInput" class="cat-search" type="search" style="margin:0 0 10px" placeholder="${L('Vokabel, Grammatik, Thema oder Tool suchen…','Search word, grammar, topic, or tool…')}"><div id="gsResults" class="gs-results"></div></div>`;
 document.body.appendChild(wrap);
 const close=()=>closeManagedModal(wrap);
 const navTo=(dest,unitObj=null,isPrac=false)=>{close();stopMic();stopCommuter();stopBlitz();stopExamTimer();stopGames();stopKaraoke();stopFocusTimer();fcState=null;nlState=null;scnState=null;simState=null;flickState=null;registerState=null;radState=null;srsClozeState=null;speechCheckState=null;showCardPhrase=null;drillState=null;kanjiQuizState=null;todayMixState=null;session=null;lesson=null;selectedUnit=unitObj;if(isPrac&&typeof trackPracticeRecent==='function')trackPracticeRecent(dest);tab=dest;render()};
 const moreTools=[
  {id:'dict',ico:'🔎',title:L('Wörterbuch & Lesezeichen','Dictionary & Bookmarks'),sub:L(`Alle ${totalItems().toLocaleString('de-DE')} Einträge durchsuchen`,`Search all ${totalItems().toLocaleString('en-US')} entries`)},
  {id:'conjugator',ico:'🔄',title:L('Verb- & Adjektiv-Konjugator','Verb & Adjective Conjugator'),sub:L('Formen-Rechner','Form generator')},
  {id:'travelGuide',ico:'🧭',title:L('Reise-Sprachführer','Travel Phrasebook'),sub:L('120 Sätze + Zeigekarte','120 phrases + show card')},
  {id:'exams',ico:'🎯',title:L('Prüfungen (A1–B2)','Exams (A1–B2)'),sub:L('4-teilige JLPT-Checks','4-part JLPT checks')},
  {id:'roadmap',ico:'🗺️',title:L('Lernpfad & Wochenplan','Roadmap & Weekly Plan'),sub:L('Geführte Lernpläne','Guided study plans')},
  {id:'kanjiFam',ico:'漢',title:L('Kanji-Wortfamilien','Kanji Word Families'),sub:L('B1/B2 Eselsbrücken','B1/B2 mnemonics')},
  {id:'kanjiRadicals',ico:'🧱',title:L('Radikal-Baukasten','Radical Builder'),sub:L('B1/B2 Kanji-Bausteine','B1/B2 components')},
  {id:'custom',ico:'📝',title:L('Eigene Vokabeln & CSV','Custom Vocab & CSV'),sub:L('Import / Export / Decks','Import / Export / Decks')},
  {id:'simulators',ico:'🏪',title:L('Alltags-Simulatoren','Everyday Simulators'),sub:L('Konbini, Ticket, Ramen, Hotel','Konbini, ticket, ramen, hotel')},
  {id:'textReader',ico:'📄',title:L('Text-Reader (＋ SRS)','Text Reader (＋ SRS)'),sub:L('Eigenen Text antippen & speichern','Tap words in your own text')},
  {id:'speechCheck',ico:'🎤',title:L('Sprach-Check (Mikrofon)','Speech Check (Mic)'),sub:L('ja-JP Erkennung + Diff','ja-JP recognition + diff')},
  {id:'blitz',ico:'⚡',title:L('60-Sekunden-Blitzrunde','60-Second Blitz Round'),sub:L('Reaktions-Quiz auf Zeit','Timed speed quiz')},
  {id:'flashcards',ico:'🃏',title:L('Karteikarten (Flip & Swipe)','Flashcards (Flip & Swipe)'),sub:L('Fällige, Lesezeichen & A1–B2','Due, bookmarks & A1–B2')},
  {id:'srsCloze',ico:'🧩',title:L('Dynamischer SRS-Lückentext','Dynamic SRS Cloze'),sub:L('Fällige Wörter im Satzkontext','Due words in sentence context')},
  {id:'journal',ico:'📝',title:L('Lernjournal','Learning Journal'),sub:L('Eigene japanische Texte','Your Japanese texts')},
  {id:'mediaHub',ico:'📺',title:L('YouTube & YT Music','YouTube & YT Music'),sub:L('Videos, Podcasts & Musik (A1–B2)','Videos, podcasts & music (A1–B2)')},
  {id:'overrides',ico:'✏️',title:L('Korrigierte Übersetzungen','Edited Translations'),sub:L('Eigene Wort-Anpassungen','Custom word edits')},
  {id:'report',ico:'📄',title:L('Druckbarer Lernbericht','Printable Study Report'),sub:L('Fortschritt & PDF-Druck','Progress & PDF print')},
  {id:'settings',ico:'⚙️',title:L('Einstellungen & Backup','Settings & Backup'),sub:L('Themes, Icon, Stufen, JSON','Themes, icon, levels, JSON')}
 ];
 const resBox=wrap.querySelector('#gsResults');
 const renderRes=rawQ=>{
  const q=String(rawQ||'').trim().toLowerCase();
  const pTools=typeof getPracticeToolsMeta==='function'?getPracticeToolsMeta():[];
  const pSet=new Set(pTools.map(t=>t.id));
  if(!q){
   const rec=(Array.isArray(state.practiceRecent)?state.practiceRecent:[]).map(id=>pTools.find(t=>t.id===id)).filter(Boolean);
   resBox.innerHTML=`${rec.length?`<div class="gs-sec">🕒 ${L('Zuletzt genutzt','Recently used')}</div><div class="quick-chips" style="margin-bottom:10px">${rec.map(t=>`<button type="button" class="quick-chip" data-gs-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`).join('')}</div>`:''}<div class="gs-sec">⚡ ${L('Schnellzugriff','Quick access')}</div><div class="quick-chips"><button type="button" class="quick-chip" id="gsStartMix">🎯 ${L('Heute-Mix (5 Min)','Today’s Mix (5 min)')}</button><button type="button" class="quick-chip" data-gs-tab="dict">🔎 ${L('Wörterbuch','Dictionary')}</button><button type="button" class="quick-chip" data-gs-tab="conjugator">🔄 ${L('Konjugator','Conjugator')}</button><button type="button" class="quick-chip" data-gs-tab="travelGuide">🧭 ${L('Sprachführer','Phrasebook')}</button><button type="button" class="quick-chip" data-gs-tab="games">🎮 ${L('Mini-Games','Mini-Games')}</button></div><p class="muted" style="font-size:12px;margin:12px 0 0">${L('Tipp: Taste / oder Strg+K öffnet diese Suche überall.','Tip: Press / or Ctrl+K to open this search anywhere.')}</p>`;
  }else{
   const hitTools=[...pTools,...moreTools].filter(t=>(t.title+' '+t.sub).toLowerCase().includes(q)).slice(0,6);
   const hitUnits=enabledUnits().filter(u=>(u.title+' '+u.desc+' '+unitTitle(u)+' '+unitDesc(u)).toLowerCase().includes(q)).slice(0,5);
   const hitGrammar=[];
   for(let i=0;i<grammarNotes.length&&hitGrammar.length<5;i++){
    const g=grammarEntry(i);
    if((g[0]+' '+g[1]+' '+g[2]+' '+g[3]).toLowerCase().includes(q))hitGrammar.push({i,g});
   }
   const hitWords=[];
   for(const u of enabledUnits()){
    if(hitWords.length>=6)break;
    for(const ix of enabledItemIndices(u)){
     if(hitWords.length>=6)break;
     const jp=u.items[ix][0],mn=wordMeaning(u,ix),rm=wordRomaji(u,ix);
     if((jp+' '+mn+' '+rm).toLowerCase().includes(q))hitWords.push({u,ix,key:itemId(u,ix),jp,mn,rm});
    }
   }
   const html=[];
   if(hitTools.length)html.push(`<div class="gs-sec">🛠️ ${L('Tools & Bereiche','Tools & Sections')}</div>`+hitTools.map(t=>`<button type="button" class="gs-item" data-gs-tab="${t.id}"><span class="gs-ico">${t.ico}</span><span class="gs-body"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span></button>`).join(''));
   if(hitUnits.length)html.push(`<div class="gs-sec">📚 ${L('Themen & Lektionen','Topics & Lessons')}</div>`+hitUnits.map(u=>`<button type="button" class="gs-item" data-gs-unit="${esc(u.id)}"><span class="gs-ico">${u.icon||'📘'}</span><span class="gs-body"><b>${esc(unitTitle(u))}</b><small>${esc(unitDesc(u))}</small></span></button>`).join(''));
   if(hitGrammar.length)html.push(`<div class="gs-sec">🧩 ${L('Grammatikregeln','Grammar Rules')}</div>`+hitGrammar.map(({g})=>`<button type="button" class="gs-item" data-gs-tab="grammar"><span class="gs-ico">🧩</span><span class="gs-body"><b>${esc(g[0])}</b><small lang="ja">${esc(g[2])}</small></span></button>`).join(''));
   if(hitWords.length)html.push(`<div class="gs-sec">🗣️ ${L('Vokabeln & Sätze','Words & Sentences')}</div>`+hitWords.map(w=>{const bm=isBookmarked(w.key);return `<div class="gs-word-row"><button type="button" class="gs-item" data-gs-unit="${esc(w.u.id)}"><span class="gs-body"><b lang="ja">${esc(w.jp)}</b> <small class="muted">${esc(w.rm)}</small><br><small>${esc(w.mn)} · ${esc(unitTitle(w.u))}</small></span></button><button type="button" class="gs-act" data-gs-speak="${esc(w.jp)}" aria-label="${L('Anhören','Listen')}">🔊</button><button type="button" class="gs-act" data-gs-bm="${esc(w.key)}" aria-pressed="${bm}" aria-label="${L('Merken','Bookmark')}">${bm?'⭐':'☆'}</button></div>`}).join(''));
   resBox.innerHTML=html.length?html.join(''):`<div class="empty" style="padding:18px 8px">${L('Keine Treffer für','No results for')} „${esc(rawQ)}“</div>`;
  }
  const sm=$('#gsStartMix');if(sm)sm.onclick=()=>{close();startTodayMix(5)};
  resBox.querySelectorAll('[data-gs-tab]').forEach(b=>b.onclick=()=>{const id=b.dataset.gsTab;navTo(id,null,pSet.has(id))});
  resBox.querySelectorAll('[data-gs-unit]').forEach(b=>b.onclick=()=>{const u=units.find(x=>x.id===b.dataset.gsUnit);if(u)navTo('learn',u,false)});
  resBox.querySelectorAll('[data-gs-speak]').forEach(b=>b.onclick=e=>{e.stopPropagation();speakJapanese(b.dataset.gsSpeak)});
  resBox.querySelectorAll('[data-gs-bm]').forEach(b=>b.onclick=e=>{e.stopPropagation();toggleBookmark(b.dataset.gsBm);const on=isBookmarked(b.dataset.gsBm);b.textContent=on?'⭐':'☆';b.setAttribute('aria-pressed',String(on))});
 };
 wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
 wrap.querySelector('#gsClose').onclick=close;
 const inp=wrap.querySelector('#globalSearchInput');
 inp.oninput=e=>renderRes(e.target.value);
 renderRes('');
 bindModalA11y(wrap,{initialFocus:'#globalSearchInput',onClose:close});
}
$('#theme').onclick=()=>{state.dark=!state.dark;save();render()};if($('#openSearch'))$('#openSearch').onclick=()=>openGlobalSearch();if($('#langToggle'))$('#langToggle').onclick=()=>toggleUiLang();if($('#openTutorial'))$('#openTutorial').onclick=()=>openTutorial(0);document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{stopMic();stopCommuter();stopBlitz();stopExamTimer();stopGames();stopKaraoke();stopFocusTimer();fcState=null;nlState=null;scnState=null;simState=null;flickState=null;registerState=null;radState=null;srsClozeState=null;speechCheckState=null;showCardPhrase=null;drillState=null;kanjiQuizState=null;todayMixState=null;session=null;lesson=null;selectedUnit=null;grammarPractice=null;sentencePractice=null;clozePractice=null;typingPractice=null;listeningPractice=null;listeningComp=null;shadowingPractice=null;readingIndex=null;readingAnswered=null;writingId=null;writingFeedback=null;writingShowSample=false;journalFeedback=null;exam=null;conversation=null;lastHubTab=b.dataset.tab;tab=b.dataset.tab;render()});view.addEventListener('click',e=>{const hb=e.target.closest('[data-hub-back]');if(hb){if(!hb.onclick){tab=hb.dataset.hubBack;render()}return}const l=e.target.closest('[data-level]'),p=e.target.closest('[data-practice]');if(l){levelFilter=l.dataset.level;render()}else if(p)practiceLevel(p.dataset.practice)});
// Eigenes Icon für Themen, die sich sonst eines teilen.
const ICONS={b2final01:'🗳️',b2final02:'🕊️',b2final03:'👮',b2final04:'🪙',b2final05:'💰',b2final06:'🏭',b2final07:'🗂️',b2final08:'🧪',b2final09:'💾',b2final10:'🔋',b2final11:'🌐',b2final12:'💊',b2final13:'🏺',b2final14:'🧮',b2final15:'🫂',b2final16:'🔠',b2final17:'👥',b2final18:'🚇',b2final19:'🏫',b2final20:'🐄',b2final21:'📐',b2final22:'⚙️',b1final01:'⛑️',b1final02:'🫱',b1final03:'👔',b1final04:'📰',b1final05:'🚲',b1final06:'🖌️',b1final07:'🌦️',b1final08:'🗓️',b1final09:'🚂',b1final10:'🧘',b1final11:'🌆',b1final12:'🔎',b1final13:'🌱',b1final14:'👀',b1final15:'📘',logic:'♟️',quantities:'🧷',citylife4:'🚏',psychology:'💡',communitylife4:'🫶',dailyactions4:'🪥'};
units.forEach(u=>{if(ICONS[u.id])u.icon=ICONS[u.id]});
function onLeaveBackup(){if(!dirtySinceBackup)return;const d=today();if(state.autoBackupOnLeave===true&&state.lastAutoBackupDay!==d){state.lastAutoBackupDay=d;downloadBackup(true)}else{persistStateSnapshot(state,true,false).then(saved=>{if(saved)dirtySinceBackup=false})}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')onLeaveBackup()});
window.addEventListener('pagehide',onLeaveBackup);
window.addEventListener('online',updateNetStatus);
window.addEventListener('offline',updateNetStatus);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;if(tab==='settings'||tab==='home')render()});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;if(tab==='settings'||tab==='home')render()});
// Punkt 59: Wisch-Gesten (Mobile) & Tastatur-Shortcuts (PC)
let swipeStartX=0,swipeStartY=0;
view.addEventListener('pointerdown',e=>{if(e.target.closest('canvas,.fc-card,.sn-board,input,textarea,select,button'))return;swipeStartX=e.clientX;swipeStartY=e.clientY},{passive:true});
view.addEventListener('pointerup',e=>{if(!swipeStartX||e.target.closest('canvas,.fc-card,.sn-board,input,textarea,select'))return;const dx=e.clientX-swipeStartX,dy=e.clientY-swipeStartY;swipeStartX=0;swipeStartY=0;if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.5)return;const nextBtn=view.querySelector('#next,#drillNext,#mixNext,#lcNext,#examNext,#cvNext');const prevBtn=view.querySelector('#cvPrev');if(dx<0&&nextBtn&&!nextBtn.disabled)nextBtn.click();else if(dx>0&&prevBtn&&!prevBtn.disabled)prevBtn.click()},{passive:true});
const _KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let _konamiPos=0;
document.addEventListener('keydown',e=>{if(document.querySelector('[aria-modal="true"]'))return;const tag=(document.activeElement&&document.activeElement.tagName)||'';if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openGlobalSearch();return}if(['INPUT','TEXTAREA','SELECT'].includes(tag))return;if(e.key==='/'){e.preventDefault();openGlobalSearch();return}if(e.key===_KONAMI[_konamiPos]||e.key.toLowerCase()===_KONAMI[_konamiPos]){_konamiPos++;if(_konamiPos===_KONAMI.length){_konamiPos=0;state.neonUnlocked=true;state.colorTheme='neon';unlockEasterEgg('neon',L('🏮 Konami-Code! Geheimes Theme „Neon Tokyo“ freigeschaltet!','🏮 Konami code! Secret theme “Neon Tokyo” unlocked!'));triggerConfetti('firework');render()}}else{_konamiPos=0}if(gameState&&gameState.kind==='snake'&&!gameState.over){if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();snakeSetDir(0,-1);return}if(e.key==='ArrowDown'||e.key==='s'||e.key==='S'){e.preventDefault();snakeSetDir(0,1);return}if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){e.preventDefault();snakeSetDir(-1,0);return}if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){e.preventDefault();snakeSetDir(1,0);return}if(e.code==='Space'){e.preventDefault();gameState.paused=!gameState.paused;renderSnake();return}}if(/^[1-6]$/.test(e.key)){const btns=[...view.querySelectorAll('.answer:not([disabled])')];const b=btns[Number(e.key)-1];if(b){e.preventDefault();b.click()}}else if(e.code==='Space'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const sp=view.querySelector('#speak,#cardSpeak,#lcPlay,#examAudio,#readingSpeak,#drillSpeak,#cvSpeak');if(sp){e.preventDefault();sp.click()}}else if(e.key==='Enter'){const nx=view.querySelector('#next,#drillNext,#mixNext,#lcNext,#examNext');if(nx&&!nx.disabled){e.preventDefault();nx.click()}}else if(e.key==='Escape'){const ex=view.querySelector('#quit,#drillExit,#mixExit,#lcExit,#kqExit,#cqExit,#examAbort');if(ex){e.preventDefault();ex.click()}}});
async function initApp(){
 let loadFailed=false,snapshotRecovered=false;
 try{
  const stored=await idbReadState();
  storageRevision=stored.revision;
  if(stored.state&&typeof stored.state==='object'&&!Array.isArray(stored.state)){
   state={...structuredClone(defaults),...structuredClone(stored.state)};
  }else{
   const snapshot=await idbGet(BACKUP_SNAP_KEY);
   if(snapshot&&typeof snapshot==='object'&&!Array.isArray(snapshot)){
    state={...structuredClone(defaults),...structuredClone(snapshot)};
    snapshotRecovered=true;
   }
  }
 }catch(err){
  loadFailed=true;
  persistenceBlocked=true;
  console.warn('IndexedDB init failed; persistence disabled:',err);
  try{
   const snapshot=await idbGet(BACKUP_SNAP_KEY);
   if(snapshot&&typeof snapshot==='object'&&!Array.isArray(snapshot)){
    state={...structuredClone(defaults),...structuredClone(snapshot)};
    snapshotRecovered=true;
   }
  }catch(snapshotErr){
   console.warn('IndexedDB snapshot fallback failed:',snapshotErr);
  }
 }
 persistenceReady=true;
 lastPersistedState=structuredClone(state);
 if(snapshotRecovered&&!loadFailed)persistStateSnapshot(state,true,false);
 const _curSk=Number.isFinite(state.streak)?Math.max(0,Math.floor(state.streak)):0;
 if(!Number.isFinite(state.bestStreak)||state.bestStreak<_curSk){state.bestStreak=_curSk;save()}
 if(state.streak>0&&activeStreak()===0){state.streak=0;save()}
 if(!state.startDate){state.startDate=new Date().toLocaleDateString('sv-SE');save()}
 if(location.hash&&location.hash.startsWith('#transfer=NH1:')){try{const rawCode=decodeURIComponent(location.hash.slice(10));const p=decodeTransferPayload(rawCode);if(confirm(L('Transfer-Daten im Link gefunden. Jetzt importieren?','Transfer data found in link. Import now?')))await applyTransferPayload(p)}catch(err){alert(L('Transfer fehlgeschlagen: ','Transfer failed: ')+err.message)}try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
 const _holInit=todayJpHoliday();if(_holInit&&state.holidayAppliedDay!==today()){if(!state.colorTheme||!state.colorTheme.startsWith('hol-')){state.preHolidayTheme=isValidUserTheme(state.colorTheme)?state.colorTheme:'sakura'}state.colorTheme=_holInit.id;state.holidayAppliedDay=today();save()}
 if(state.seasonFx!=='off'&&Math.random()<0.01){const pick=RARE_BG_FX[Math.floor(Math.random()*RARE_BG_FX.length)];rareSeasonFx=pick[0];unlockEasterEgg('rareBg',L('✨ Seltenes Ereignis: ','✨ Rare event: ')+(isEn()?(pick[2]||pick[1]):pick[1]))}
 const _logoEl=document.querySelector('header .logo');if(_logoEl){_logoEl.style.cursor='pointer';_logoEl.onclick=()=>{const now=Date.now();window._lgTaps=(window._lgTaps||[]).filter(t=>now-t<2500);window._lgTaps.push(now);if(window._lgTaps.length>=5){window._lgTaps=[];showEePop(`🐱 <span>にゃー！${L('Maneki-Neko bringt Glück!','Maneki-Neko brings good luck!')}</span>`);triggerConfetti('sakura');unlockEasterEgg('maneki',L('🐱 Winkekatze entdeckt!','🐱 Lucky cat discovered!'),25)}}}
 weekNumber();
 if(navigator.storage&&navigator.storage.persist){
  try{const ok=await navigator.storage.persist();storagePersisted=ok?'persisted':'standard'}catch{storagePersisted='unavailable'}
 }else{storagePersisted='unavailable'}
 const canSW='serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1');
 if(canSW){navigator.serviceWorker.register('./sw.js').then(reg=>{if(reg.waiting)showSwToast(L('✨ Neue Version verfügbar','✨ New version available'),L('Aktualisieren','Update'),()=>location.reload());reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',()=>{if(nw.state==='installed'){if(navigator.serviceWorker.controller)showSwToast(L('✨ Neue Version verfügbar','✨ New version available'),L('Aktualisieren','Update'),()=>location.reload());else showSwToast(L('✅ Offline bereit','✅ Ready offline'),null,null,3500)}})})}).catch(()=>{})}
 initStorageChannel();
 render();
 if(loadFailed)notifyPersistenceBlocked(null,L('IndexedDB konnte nicht geladen werden. Der letzte lokale Snapshot wird verwendet, falls vorhanden; automatische Speicherung ist deaktiviert. Bitte exportiere deinen Stand als JSON.','IndexedDB could not be loaded. The last local snapshot is used if available; automatic saving is disabled. Export your progress as JSON.'));
}
/*DEV_TEST_START*/
if(location.search.includes('test=1')&&(location.hostname==='localhost'||location.hostname==='127.0.0.1')){
 window.__NIHONGO_DEV__={
  getState:()=>state,save,render,syncSeasonFx,triggerConfetti,showEePop,showMoonRabbit,triggerRainbowArc,triggerEarthquake,unlockEasterEgg,openTutorial,toggleUiLang,setVocabOverride,
  getHolidays:()=>JP_HOLIDAYS,getThemes:()=>availableColorThemes(),getBaseThemes:()=>COLOR_THEMES,getRareList:()=>RARE_BG_FX,
  setRareFx:v=>{if(state.seasonFx==='off')state.seasonFx='auto';rareSeasonFx=v;_lastSeason='';syncSeasonFx()},
  setHoliday:id=>{_devHolidayId=id||'';if(id){if(!state.colorTheme||!state.colorTheme.startsWith('hol-')){state.preHolidayTheme=isValidUserTheme(state.colorTheme)?state.colorTheme:'sakura'}state.colorTheme=id}else if(state.colorTheme&&state.colorTheme.startsWith('hol-')){const prev=state.preHolidayTheme;state.colorTheme=isValidUserTheme(prev)?prev:'sakura';state.preHolidayTheme=''}save();render()},
  setTheme:id=>{if(id==='neon')state.neonUnlocked=true;state.colorTheme=id;if(!String(id||'').startsWith('hol-'))state.preHolidayTheme='';if(id==='random')pickDailyRandomTheme();save();render()},
  setSeason:s=>{rareSeasonFx='';state.seasonFx=s;_lastSeason='';save();syncSeasonFx()},
  goTab:t=>{stopGames();stopKaraoke();tab=t;render()},
  markLearned:n=>{let added=0;for(const u of units){if(u.id==='hira'||u.id==='kata')continue;if(!state.done[u.id])state.done[u.id]=[];for(const it of u.items){if(added>=n)break;if(!state.done[u.id].includes(it[0])){state.done[u.id].push(it[0]);added++}}if(added>=n)break}save();render();return added},
  nextFact:()=>{factOffset=(factOffset+1)%VOCAB_FACTS.length;render()},
  openDictWord:w=>{window._lastDictMagic='';dictQuery=w;tab='dict';render()}
 };
 const s=document.createElement('script');s.src='./dev-test.js';document.head.appendChild(s);
}
/*DEV_TEST_END*/
initApp();
