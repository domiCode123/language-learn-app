'use strict';
// === Feature: Verwechslungs-Radar & Shinkansen-Reisekarte ===
const CLASSIC_CONFUSIONS=[['まつ','もつ'],['きく','かく'],['あめ','あね'],['みる','いる'],['ねる','なる'],['かう','かく']];
function getTopConfusions(){
 const entries=Object.entries(state.confusions||{}).sort((a,b)=>b[1]-a[1]);
 const out=[];
 for(const [pk,cnt] of entries){
  if(out.length>=5)break;
  const [k1,k2]=pk.split('|');
  const p1=findItem(k1),p2=findItem(k2);
  if(p1&&p2&&isLevelEnabled(wordLevel(p1.unit,p1.index))&&isLevelEnabled(wordLevel(p2.unit,p2.index)))out.push({p1,p2,k1,k2,cnt,personal:true});
 }
 if(out.length)return out;
 const idx=dictIndex().filter(x=>isLevelEnabled(x.lvl));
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
 return `<section class="card" id="confusionRadarCard"><h2>${tr("ui.075f93e25a08")}</h2><p class="muted" style="font-size:13px">${personal?tr("ui.aab55df49018"):tr("ui.fc6d8450e7be")}</p>${pairs.map(x=>`<div class="conf-pair"><div><b lang="ja" style="font-size:18px">${esc(x.p1.unit.items[x.p1.index][0])}</b><br><small class="muted">${esc(wordMeaning(x.p1.unit,x.p1.index))}</small></div><span class="pill" style="font-size:11px;padding:2px 8px">${x.personal?x.cnt+'×':'vs.'}</span><div><b lang="ja" style="font-size:18px">${esc(x.p2.unit.items[x.p2.index][0])}</b><br><small class="muted">${esc(wordMeaning(x.p2.unit,x.p2.index))}</small></div></div>`).join('')}<button id="confusionDrillBtn" class="btn secondary wide" style="margin-top:10px">${tr("ui.7a4328f5a0bb")}</button></section>`;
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
 {id:'tokyo',jp:'東京',name:'Tokyo',threshold:0,x:246,y:126,factDe:deText("de.613fee3f4792"),factEn:enText("en.ead115bc77c1")},
 {id:'yokohama',jp:'横浜',name:'Yokohama',threshold:50,x:236,y:135,factDe:deText("de.151b0bce86c5"),factEn:enText("en.a4929ffdf78e")},
 {id:'fuji',jp:'新富士',name:'Shin-Fuji',threshold:150,x:218,y:138,factDe:deText("de.dd225ce2ce8d"),factEn:enText("en.8c4ada944510")},
 {id:'nagoya',jp:'名古屋',name:'Nagoya',threshold:300,x:194,y:134,factDe:deText("de.cdaa8f4e737a"),factEn:enText("en.07bae595076d")},
 {id:'kyoto',jp:'京都',name:'Kyoto',threshold:500,x:172,y:127,factDe:deText("de.e85cb34be0e0"),factEn:enText("en.6be33054e5a7")},
 {id:'osaka',jp:'新大阪',name:'Osaka',threshold:800,x:156,y:137,factDe:deText("de.903295c78ea8"),factEn:enText("en.d76913c71c1b")},
 {id:'hiroshima',jp:'広島',name:'Hiroshima',threshold:1200,x:108,y:133,factDe:deText("de.278eda14062b"),factEn:enText("en.6e73f7e4c51e")},
 {id:'hakata',jp:'博多',name:'Fukuoka',threshold:1800,x:62,y:146,factDe:deText("de.7fececf87b17"),factEn:enText("en.bf6e3744b6fd")},
 {id:'sendai',jp:'仙台',name:'Sendai',threshold:2500,x:268,y:86,factDe:deText("de.fdfdefb0023c"),factEn:enText("en.399dcfcf701f")},
 {id:'sapporo',jp:'札幌',name:'Sapporo',threshold:3500,x:292,y:34,factDe:deText("de.61f60ee110f5"),factEn:enText("en.a6d8500bfb9f")}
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
 return `<section class="card" id="shinkansenCard"><div class="row"><h2 style="margin:0">${tr("ui.8d6d1ab3a419")}</h2><span class="pill">${curIdx+1}/${SHINKANSEN_STATIONS.length}</span></div><p class="muted" style="font-size:13px;margin:4px 0 8px">${nextSt?tr("ui.235deb817c63", [nextSt.name, nextSt.threshold, nextSt.threshold-score], [nextSt.name, nextSt.threshold, nextSt.threshold-score]):tr("ui.7bb66e056f1e")}</p><div class="shink-wrap"><svg viewBox="0 0 360 182" width="100%" role="img" aria-label="${tr("ui.b8385df209c3")}"><path d="M262 18 L314 14 L328 38 L296 52 L272 48 Z" fill="var(--border)" opacity=".35"/><path d="M258 58 L282 72 L274 114 L248 138 L212 146 L168 144 L118 140 L84 142 L78 132 L116 122 L166 118 L208 122 L236 110 L248 76 Z" fill="var(--border)" opacity=".35"/><path d="M38 132 L78 136 L74 166 L44 168 Z" fill="var(--border)" opacity=".35"/><path d="${pathAll}" fill="none" stroke="var(--muted)" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" opacity=".55"/><path d="${pathDone}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>${SHINKANSEN_STATIONS.map((s,i)=>{const reached=i<=curIdx,sel=i===showIdx;return `<g class="shink-st" data-shink-st="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="${esc(s.name)} (${s.threshold} XP)"><circle cx="${s.x}" cy="${s.y}" r="12" fill="transparent"/><circle cx="${s.x}" cy="${s.y}" r="${sel?9:6.5}" fill="${reached?'var(--accent)':'var(--surface)'}" stroke="${sel?'var(--text)':'var(--accent)'}" stroke-width="${sel?2.5:2}"/></g>`}).join('')}<text x="${curSt.x}" y="${curSt.y-13}" text-anchor="middle" font-size="16">🚅</text></svg></div><div class="feedback" id="shinkInfo" style="margin:6px 0 0;padding:10px"><div class="row"><b>${esc(st.name)} <span lang="ja" class="muted">(${esc(st.jp)})</span></b><span class="pill" style="font-size:11px">${score>=st.threshold?tr("ui.47ab8ea707d7"):st.threshold+' XP'}</span></div><p style="margin:4px 0 0;font-size:13px">${esc(isEn()?st.factEn:st.factDe)}</p></div></section>`;
}
function renderWeaknessRadarHtml(){
 const rows=enabledUnits().filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>{
  const enIdx=enabledItemIndices(u),ds=new Set(state.done[u.id]||[]);
  const done=enIdx.filter(i=>ds.has(u.items[i][0])).length,tot=enIdx.length;
  const misses=enIdx.reduce((s,i)=>s+((state.miss||{})[itemId(u,i)]||0),0);
  const pct=tot?done/tot:1;
  return {u,done,tot,misses,score:misses*3+(1-pct)};
 }).sort((a,b)=>b.score-a.score).slice(0,3);
 return `<section class="card"><h2>${tr("ui.d6c653dd9f81")}</h2><p class="muted" style="font-size:13px">${tr("ui.79477589d286")}</p>${rows.map(r=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #a79aa822"><span>${r.u.icon} <b>${esc(unitTitle(r.u))}</b></span><small class="muted">${r.done}/${r.tot} · ${r.misses} ${tr("ui.d9ad074f8aed")}</small></div>`).join('')}<button id="focusWeakBtn" class="btn secondary wide" style="margin-top:10px">${tr("ui.1ad1e1742db5")}</button></section>`;
}
function startWeaknessFocus(){
 const ranked=enabledUnits().filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>{
  const enIdx=enabledItemIndices(u),ds=new Set(state.done[u.id]||[]);
  const done=enIdx.filter(i=>ds.has(u.items[i][0])).length,misses=enIdx.reduce((s,i)=>s+((state.miss||{})[itemId(u,i)]||0),0);
  return {u,enIdx,score:misses*3+(1-done/Math.max(1,enIdx.length))};
 }).sort((a,b)=>b.score-a.score).slice(0,3);
 const pairs=[];
 for(const r of ranked){const idxs=rand(r.enIdx).slice(0,4);for(const index of idxs)pairs.push({unit:r.u,index})}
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
  cells.push(`<div class="hm-cell ${lv}" title="${key}: ${n} ${tr("ui.3b98fdded075")}"></div>`);
 }
 return `<section class="card"><h2>${tr("ui.6f2bace33177")}</h2><p class="muted" style="font-size:12px">${tr("ui.a4ca9b1bc172")}</p><div class="hm-grid">${cells.join('')}</div></section>`;
}
function renderReport(){
 const lb=levelBreakdown(),badges=getBadges(),bDone=badges.filter(b=>b.ok);
 const enConvs=conversations.filter(c=>isLevelEnabled(c[0])),enStories=stories.filter(s=>isLevelEnabled(s[0]));
 const dDone=Object.keys(state.dialogDone||{}).filter(k=>state.dialogDone[k]&&conversations[Number(k)]&&isLevelEnabled(conversations[Number(k)][0])).length;
 const rDone=Object.keys(state.readDone||{}).filter(k=>state.readDone[k]&&stories[Number(k)]&&isLevelEnabled(stories[Number(k)][0])).length;
 const exDone=Object.entries(state.examDetails||{});
 view.innerHTML=`${subBackBtn('review')}<section class="card hero"><span class="pill">📄 ${tr("ui.d817b7482538")} · ${today()}</span><h2 style="margin-top:10px">${tr("ui.eb7b4ca5e2ce")}</h2><div class="stats"><div class="stat"><strong>Lv. ${level()}</strong><small>${fmtNum(state.xp)} XP</small></div><div class="stat"><strong>${activeStreak()} 🔥</strong><small>${tr("ui.audit.streak")}</small></div><div class="stat"><strong>${fmtNum(countDone())}/${fmtNum(totalItems())}</strong><small>${tr("ui.e436c522acd5")}</small></div></div></section><section class="card"><h3>${tr("ui.f8f7160c5490", [activeLevelsLabel()], [activeLevelsLabel()])}</h3>${enabledLevelList().map(lv=>{const x=lb[lv];return `<div style="margin:8px 0"><div class="row"><b>${levelWithJlpt(lv)}</b><span>${fmtNum(x.done)}/${fmtNum(x.total)} (${x.total?Math.round(100*x.done/x.total):0} %)</span></div>${progress(x.done,x.total)}</div>`}).join('')}<p class="muted" style="font-size:13px">${tr("ui.76220caeb83b")}: ${dDone}/${enConvs.length} · ${tr("ui.81f3081f00c6")}: ${rDone}/${enStories.length} · ${tr("ui.b7e008c4259b")}: ${state.total?Math.round(100*state.correct/state.total):0} %</p></section><section class="card"><h3>${tr("ui.056cdd2ac306")}</h3>${exDone.length?exDone.map(([lv,d])=>`<div class="row" style="padding:5px 0;border-bottom:1px solid #a79aa822"><b>${esc(levelWithJlpt(lv))}</b><span>${d.passed?tr("ui.987ccd859efa"):tr("ui.fd416fa75884")} · ${d.pct} %</span></div>`).join(''):`<p class="muted">${tr("ui.e19f977a7a34")}</p>`}</section><section class="card"><h3>${tr("ui.d582173e5747")} (${bDone.length}/${badges.length})</h3><p>${bDone.length?bDone.map(b=>esc(b.ico+' '+b.name)).join(' · '):tr("ui.2562fa9fa7a2")}</p></section><button id="printReportBtn" class="btn wide no-print">${tr("ui.4c8b7239073b")}</button>`;
 $('#printReportBtn').onclick=()=>window.print();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
}
const UNIT_CATEGORIES=[
 {id:'basics',icon:'🔤',titleKey:"ui.category.basics",ids:['hira','kata','words','numbers','colors','weekdays','sentences','grammar','everyday_pronouns','everyday_phrases','everyday_smalltalk','everyday_connectors','adverbs','verbs2','quantities','time2']},
 {id:'daily',icon:'🏠',titleKey:"ui.category.daily",ids:['daily','dailyactions4','home','housework','household4','appliances3','shopping','clothing','postal3','cityservices3','citylife4','communitylife4','sent_daily']},
 {id:'food',icon:'🍜',titleKey:"ui.category.food",ids:['food','everyday_food','kitchen2','cooking']},
 {id:'travel',icon:'✈️',titleKey:"ui.category.travel",ids:['travel','travel2','transport','everyday_airport','everyday_jp_culture','sent_out']},
 {id:'people',icon:'🤝',titleKey:"ui.category.people",ids:['family2','relationships','relationships3','feelings','emotions2','body','health2','emergency','sent_opinions']},
 {id:'leisure',icon:'🎮',titleKey:"ui.category.leisure",ids:['hobbies','everyday_anime','everyday_gaming','media','music2','arts','nature','animals2','plants','weather2','weatherobs3','environment2','geography','crafttools3','materials3','farming3']},
 {id:'work',icon:'💼',titleKey:"ui.category.work",ids:['school2','education3','jobs','work','office','digital3','technology2','society','community2','language2','thinking','abstract','sent_work']},
 {id:'advanced',icon:'📘',titleKey:"ui.category.advanced",ids:[]}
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
  const open=(q||(Object.prototype.hasOwnProperty.call(lcol,c.id)?!lcol[c.id]:ci===0))?' open':'';
  const cTitle=tr(c.titleKey);
  return `<details class="card prac-group cat-group" data-cat="${c.id}"${open}><summary class="prac-group-sum"><span>${c.icon} <b>${esc(cTitle)}</b></span><span style="display:flex;align-items:center;gap:8px"><span class="cat-meta">${list.length} ${tr("ui.ecc92575a4c2")} · ${doneSum}/${totSum}</span><span class="prac-chev" aria-hidden="true">▾</span></span></summary><div class="cat-body"><div class="grid">${list.map(u=>{const st=unitStat(u);return `<button class="lesson" data-unit="${u.id}"><span>${u.icon}</span><b>${esc(unitTitle(u))}</b><small>${esc(unitDesc(u))}</small>${progress(st.dn,st.tt)}<small>${st.dn}/${st.tt} ${tr("ui.fa364dd441ce")}</small></button>`}).join('')}</div></div></details>`;
 }).join('');
 container.innerHTML=html||`<p class="muted" style="text-align:center;padding:16px 0">${tr("ui.3a879c847b31")}</p>`;
 container.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{selectedUnit=units.find(u=>u.id===b.dataset.unit);render()});
 container.querySelectorAll('details.cat-group').forEach(d=>d.addEventListener('toggle',()=>{if(onToggle)onToggle();if(topicQuery.trim())return;if(!state.learnCollapsed||typeof state.learnCollapsed!=='object')state.learnCollapsed={};state.learnCollapsed[d.dataset.cat]=!d.open;save()}));
}
function isStandaloneMode(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function detectInstallEnv(){const ua=navigator.userAgent||'';const isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const isAndroid=/Android/i.test(ua);const isIOSSafari=isIOS&&/Safari/i.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line|WhatsApp/i.test(ua);return{isIOS,isAndroid,isIOSSafari,isIOSOther:isIOS&&!isIOSSafari}}
async function copyAppLink(btn){const url=location.href;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url)}else{throw Error('no-clip')}}catch{notifyUser(tr("ui.6beea9abf9d6")+' '+url,5000);return}if(btn){const old=btn.textContent;btn.textContent=tr("ui.09599ce6f35a");setTimeout(()=>{btn.textContent=old},2200)}}
function openInstallSheet(mode='ios'){
 const old=$('#installSheet');if(old)closeManagedModal(old,false);
 const shareSvg='<svg class="ios-share-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';
 const wrap=document.createElement('div');wrap.id='installSheet';wrap.className='install-sheet-bg';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',tr("ui.ece50aa20901"));
 if(mode==='ios'){
  wrap.innerHTML=`<div class="install-sheet"><div class="row" style="margin-bottom:6px"><h3 style="margin:0">${tr("ui.92ce1f08f638")}</h3><button type="button" id="closeInstallSheet" class="btn secondary" style="min-height:44px;padding:6px 12px">${tr("ui.9738127012b7")}</button></div><p class="muted" style="margin:4px 0 10px">${tr("ui.830cc5e8804e")}</p><div class="ios-step"><span class="ios-num">1</span><div><b>${tr("ui.b06003e8e741")}</b><br><small class="muted">${tr("ui.edc22fe76745", [shareSvg], [shareSvg])}</small></div></div><div class="ios-step"><span class="ios-num">2</span><div><b>${tr("ui.99c6b707fc60")}</b><br><small class="muted">${tr("ui.4fb2cbff3593")}</small></div></div><div class="ios-step"><span class="ios-num">3</span><div><b>${tr("ui.a63b2a81df75")}</b><br><small class="muted">${tr("ui.9d93bff4c272")}</small></div></div><div class="ios-arrow-hint">${tr("ui.bd9c4193f031")}</div><button type="button" id="sheetCopyUrl" class="btn secondary wide">${tr("ui.58f3e24d3e2d")}</button></div>`;
 }else{
  wrap.innerHTML=`<div class="install-sheet"><div class="row" style="margin-bottom:6px"><h3 style="margin:0">${tr("ui.a4e5c20320be")}</h3><button type="button" id="closeInstallSheet" class="btn secondary" style="min-height:44px;padding:6px 12px">${tr("ui.9738127012b7")}</button></div><p class="muted" style="margin:4px 0 10px">${tr("ui.2625c6e1905a")}</p><div class="ios-step"><span class="ios-num">1</span><div><b>${tr("ui.9faf8c058a52")}</b><br><small class="muted">${tr("ui.cf315afa2a8f")}</small></div></div><div class="ios-step"><span class="ios-num">2</span><div><b>${tr("ui.e0e6d0882017")}</b><br><small class="muted">${tr("ui.191d97c07917")}</small></div></div><button type="button" id="sheetCopyUrl" class="btn secondary wide" style="margin-top:12px">${tr("ui.58f3e24d3e2d")}</button></div>`;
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
 return `<section id="homeSetupBanner" class="card install-banner"><div class="ib-head"><b style="font-size:15px">${tr("ui.c14e26d5beb2")}</b><button id="dismissSetupHint" type="button" class="ib-x" aria-label="${tr("ui.caf135744e58")}">×</button></div><p class="muted" style="margin:4px 0 10px">${tr("ui.5cb0ce4a48ba")}</p><button id="openSetupSettings" type="button" class="btn secondary wide">${tr("ui.aa9816e03d2d")}</button></section>`;
}
function renderHomeInstallBanner(){
 if(isStandaloneMode()||state.installDismissed)return'';
 const env=detectInstallEnv();
 let body='';
 if(env.isIOSSafari){
  body=`<p class="muted" style="margin:4px 0 10px">${tr("ui.5c4ad277e034")}</p><button id="openIosGuide" type="button" class="btn wide">${tr("ui.b102c7199d00")}</button>`;
 }else if(env.isIOSOther){
  body=`<p class="muted" style="margin:4px 0 10px">${tr("ui.26935fbc4600")}</p><button id="copyAppUrl" type="button" class="btn wide">${tr("ui.58f3e24d3e2d")}</button>`;
 }else if(deferredInstallPrompt){
  body=`<p class="muted" style="margin:4px 0 10px">${tr("ui.40def93dca1e")}</p><button id="homePwaInstall" type="button" class="btn wide">${tr("ui.2c45c8a3b84c")}</button>`;
 }else if(env.isAndroid){
  body=`<p class="muted" style="margin:4px 0 10px">${tr("ui.26914e58faea")}</p><button id="openAndroidGuide" type="button" class="btn wide">${tr("ui.aeb011880f1c")}</button>`;
 }else{
  body=`<p class="muted" style="margin:4px 0 10px">${tr("ui.dedcccbf2929")}</p><button id="copyAppUrl" type="button" class="btn secondary wide">${tr("ui.79435df76324")}</button>`;
 }
 return `<section id="homeInstallBanner" class="card install-banner"><div class="ib-head"><b style="font-size:15px">${tr("ui.839badcef9da")}</b><button id="dismissInstall" type="button" class="ib-x" aria-label="${tr("ui.f6c592f6beed")}">×</button></div>${body}</section>`;
}
function bindInstallActions(root){
 const iosBtn=root.querySelector('#openIosGuide');if(iosBtn)iosBtn.onclick=()=>openInstallSheet('ios');
 const andBtn=root.querySelector('#openAndroidGuide');if(andBtn)andBtn.onclick=()=>openInstallSheet('android');
 const cpBtn=root.querySelector('#copyAppUrl');if(cpBtn)cpBtn.onclick=()=>copyAppLink(cpBtn);
 const pwaBtn=root.querySelector('#homePwaInstall,#pwaInstall');if(pwaBtn)pwaBtn.onclick=async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();try{await deferredInstallPrompt.userChoice}catch{}deferredInstallPrompt=null;render()};
 const disBtn=root.querySelector('#dismissInstall');if(disBtn)disBtn.onclick=()=>{state.installDismissed=true;save();render()};
 const showBtn=root.querySelector('#showInstallBanner');if(showBtn)showBtn.onclick=()=>{state.installDismissed=false;save();tab='home';render()};
}
function renderPriorityHomeBanner(){
 const backup=renderBackupReminderHtml();
 if(backup)return backup;
 if(!isStandaloneMode()&&!state.setupHintDismissed)return renderHomeSetupBanner();
 if(!isStandaloneMode()&&!state.installDismissed)return renderHomeInstallBanner();
 if(!state.tutorialSeen)return renderHomeTutorialBanner();
 return'';
}
function iceCubeSvg(active=true,extraClass=''){
 const cls=`ice-cube ${active?'on':'off'}${extraClass?' '+extraClass:''}`;
 return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon class="ice-top" points="12,2.2 20.5,7.1 12,12 3.5,7.1"/><polygon class="ice-left" points="3.5,7.1 12,12 12,21.8 3.5,16.9"/><polygon class="ice-right" points="12,12 20.5,7.1 20.5,16.9 12,21.8"/><path class="ice-shine" d="M6.2 7.4L12 4.1l5.8 3.3M12 12v8.4" fill="none" stroke-width="1.15" stroke-linecap="round"/></svg>`;
}
const TUTORIAL_STEPS=[
 {tab:'home',grp:'home',badge:()=>tr("ui.tutorial.badge.home"),title:deText("de.b9110632458e"),intro:deText("de.82ee54d37600"),points:[
  ['🎯',()=>tr("ui.tutorial.home.goal"),deText("de.d50c58ce8d80")],
  ['🧊',()=>tr("ui.tutorial.home.streak"),deText("de.97df300bbbe7")],
  ['🎯',deText("de.411549da7c30"),deText("de.291eb226c42f")],
  ['✨',()=>tr("ui.tutorial.home.compact"),deText("de.7097695ea0eb")],
  ['🌸',deText("de.5d42dde0aae3"),deText("de.b36a0091bb38")],
  ['🗓️',deText("de.315fd695e80b"),deText("de.a768821c527e")],
  ['💡',()=>tr("ui.tutorial.home.fact"),deText("de.60a27a9f4524")]
 ],tip:deText("de.362f22354158"),goLabel:deText("de.0b2b13935241"),svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="76" height="18" rx="9" fill="var(--accent-soft)"/><text x="56" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">[[ui.tutorial.svg.level]]</text><rect x="18" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="55" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">120</text><text x="55" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">XP</text><rect x="103" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="140" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">5 🔥</text><text x="140" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">[[ui.tutorial.svg.studyDays]]</text><rect x="188" y="44" width="74" height="34" rx="10" fill="var(--surface-soft)"/><text x="225" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">12/20</text><text x="225" y="72" text-anchor="middle" font-size="8" fill="var(--muted)">[[ui.tutorial.svg.dailyGoal]]</text><rect x="18" y="88" width="244" height="10" rx="5" fill="var(--border)"/><rect x="18" y="88" width="152" height="10" rx="5" fill="var(--accent)"/><rect x="18" y="103" width="90" height="8" rx="4" fill="var(--accent-2)" opacity=".55"/></svg>'},
 {tab:'learn',grp:'learn',badge:()=>tr("ui.tutorial.badge.learn"),title:()=>tr("ui.tutorial.learn.title"),intro:deText("de.73d557e2e4d6"),points:[
  ['📚',deText("de.015adcbefe77"),deText("de.8ac942afa4dd")],
  ['🈶',()=>tr("ui.tutorial.learn.kanji"),deText("de.1add1ffc626c")],
  ['🔍',()=>tr("ui.tutorial.learn.search"),deText("de.011f01c91586")],
  ['✏️',()=>tr("ui.tutorial.learn.edits"),deText("de.e38aee43aeea")]
 ],tip:deText("de.589a65a51565"),goLabel:deText("de.99f1fa4ebb43"),svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="52" height="22" rx="11" fill="var(--accent)"/><text x="44" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">A1 · N5</text><rect x="78" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="104" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">A2 · N4</text><rect x="138" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="164" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">B1 · N3</text><rect x="198" y="18" width="52" height="22" rx="11" fill="var(--accent-soft)"/><text x="224" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">B2 · N2</text><rect x="18" y="50" width="118" height="56" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="32" y="74" font-size="16">🌸</text><text x="56" y="71" font-size="10" font-weight="700" fill="var(--text)">Hiragana</text><text x="56" y="84" font-size="8" fill="var(--muted)">[[ui.tutorial.svg.kana]]</text><rect x="32" y="92" width="90" height="5" rx="2.5" fill="var(--accent)" opacity=".7"/><rect x="144" y="50" width="118" height="56" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="158" y="74" font-size="16">🍜</text><text x="182" y="71" font-size="10" font-weight="700" fill="var(--text)">[[ui.tutorial.svg.dailyTravel]]</text><text x="182" y="84" font-size="8" fill="var(--muted)">[[ui.tutorial.svg.noKanji]]</text><rect x="158" y="92" width="60" height="5" rx="2.5" fill="var(--accent-2)" opacity=".8"/></svg>'},
 {tab:'review',grp:'review',badge:deText("de.2d2e9a0660f3"),title:()=>tr("ui.tutorial.review.title"),intro:deText("de.a8fca7a70dcc"),points:[
  ['🃏',()=>tr("ui.tutorial.review.flashcards"),deText("de.8d997eaf9417")],
  ['🔁',deText("de.6b9c9c9d7c3d"),deText("de.fa1df280624f")],
  ['🎯',deText("de.96149eca8cb0"),deText("de.19bbc350024b")],
  ['📊',deText("de.9babfd2130b3"),deText("de.a0686c622b99")]
 ],tip:deText("de.896984130b49"),goLabel:deText("de.1b70c968d13c"),svg:deText("de.1083ecf1e217")},
 {tab:'practice',grp:'practice',badge:()=>tr("ui.tutorial.badge.practice"),title:deText("de.b50fbb352324"),intro:deText("de.782e387c86cb"),points:[
  ['🛒',()=>tr("ui.tutorial.practice.scenarios"),deText("de.a27478009125")],
  ['💬',()=>tr("ui.tutorial.practice.dialogues"),deText("de.5470ab787aae")],
  ['🎧',deText("de.c4dffb84e553"),deText("de.8613911d9e60")],
  ['🚇',()=>tr("ui.tutorial.practice.commuter"),deText("de.c2c842244863")],
  ['🎤',()=>tr("ui.tutorial.practice.karaoke"),deText("de.9c24c0897191")],
  ['🏪',()=>tr("ui.tutorial.practice.simulators"),deText("de.9b9b52f4abd9")],
  ['✨',()=>tr("ui.tutorial.practice.focus"),deText("de.3fee8a904cf5")],
  ['⭐',()=>tr("ui.tutorial.practice.groups"),deText("de.8ef6343447ec")]
 ],tip:deText("de.c253ed2acb45"),goLabel:deText("de.7ff9f2d2b7da"),svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="150" height="34" rx="12" fill="var(--accent-soft)"/><text x="30" y="39" font-size="11" font-weight="700" fill="var(--accent)">いらっしゃいませ！</text><rect x="86" y="58" width="176" height="28" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="98" y="76" font-size="10.5" font-weight="600" fill="var(--text)">らーめんを ください 🙏</text><g fill="var(--accent)"><rect x="24" y="96" width="5" height="8" rx="2.5"/><rect x="33" y="92" width="5" height="14" rx="2.5"/><rect x="42" y="89" width="5" height="18" rx="2.5"/><rect x="51" y="93" width="5" height="12" rx="2.5"/><rect x="60" y="96" width="5" height="8" rx="2.5"/></g><text x="76" y="103" font-size="9" fill="var(--muted)">[[ui.tutorial.svg.commuterAudio]]</text><circle cx="242" cy="35" r="16" fill="var(--accent)" opacity=".15"/><text x="242" y="40" text-anchor="middle" font-size="15">🎧</text></svg>'},
 {tab:'numListen',grp:'practice',badge:deText("de.3ab912a73194"),title:deText("de.317afb1d5d0f"),intro:deText("de.7222b1a7ced4"),points:[
  ['💴',deText("de.b4f6e4052778"),deText("de.85450391abc6")],
  ['🪧',()=>tr("ui.tutorial.listen.signs"),deText("de.6f35beb35bf2")],
  ['⚡',()=>tr("ui.tutorial.listen.blitz"),deText("de.61cf420acb0a")],
  ['🎮',()=>tr("ui.tutorial.listen.games"),deText("de.b27184c769fc")],
  ['🔤',()=>tr("ui.tutorial.listen.ime"),()=>tr("ui.tutorial.listen.imeDesc")]
 ],tip:deText("de.e3089bc64548"),goLabel:deText("de.94f67e3da2e9"),svg:deText("de.6c197ee084cd")},
 {tab:'reading',grp:'practice',badge:()=>tr("ui.tutorial.badge.reading"),title:()=>tr("ui.tutorial.reading.title"),intro:deText("de.ea0969531730"),points:[
  ['📖',()=>tr("ui.tutorial.reading.texts"),deText("de.fa56d75f6546")],
  ['✍️',()=>tr("ui.tutorial.reading.writing"),deText("de.f89814031246")],
  ['🧩',deText("de.84905a8453a1"),deText("de.2b875130ab8e")],
  ['🎯',()=>tr("ui.tutorial.reading.drills"),deText("de.170de6eab2c3")],
  ['🧩',()=>tr("ui.tutorial.reading.parser"),deText("de.437ef947dfc4")]
 ],tip:deText("de.97e42b2f765a"),goLabel:deText("de.a3e3084e99d2"),svg:'<svg viewBox="0 0 280 124" aria-hidden="true"><rect x="6" y="6" width="268" height="112" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="18" y="18" width="144" height="88" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/><text x="30" y="36" font-size="9" font-weight="700" fill="var(--accent)">[[ui.tutorial.svg.readingA1]]</text><rect x="30" y="45" width="116" height="7" rx="3.5" fill="var(--text)" opacity=".7"/><rect x="30" y="59" width="98" height="7" rx="3.5" fill="var(--muted)" opacity=".45"/><rect x="30" y="73" width="108" height="7" rx="3.5" fill="var(--muted)" opacity=".35"/><rect x="30" y="88" width="52" height="10" rx="5" fill="var(--accent-soft)"/><text x="56" y="96" text-anchor="middle" font-size="7.5" font-weight="700" fill="var(--accent)">[[ui.tutorial.svg.vocabHelp]]</text><rect x="174" y="18" width="88" height="24" rx="8" fill="var(--accent)"/><text x="218" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">は · が · を</text><rect x="174" y="49" width="88" height="24" rx="8" fill="var(--accent-soft)"/><text x="218" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">[[ui.tutorial.svg.conjugation]]</text><rect x="174" y="80" width="88" height="26" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/><path d="M188 97 H204 V88 H228 V97 H248" fill="none" stroke="var(--accent-2)" stroke-width="2.5" stroke-linecap="round"/><text x="218" y="103" text-anchor="middle" font-size="7" fill="var(--muted)">[[ui.tutorial.svg.pitch]]</text></svg>'},
 {tab:'canvas',grp:'practice',badge:()=>tr("ui.tutorial.badge.writing"),title:deText("de.eed8f77a3086"),intro:deText("de.0f14c31444fc"),points:[
  ['🖌️',deText("de.be014649ee88"),deText("de.f39ff845bc3e")],
  ['🔢',()=>tr("ui.tutorial.writing.stroke"),deText("de.dd7adf9ea02c")],
  ['漢',()=>tr("ui.tutorial.writing.families"),deText("de.6ec60d8be103")],
  ['部',()=>tr("ui.tutorial.writing.radicals"),deText("de.9c2239598fd9")]
 ],tip:deText("de.d2c3e00d9bd5"),goLabel:deText("de.dc9d5169860f"),svg:deText("de.39a1afbb94bf")},
 {tab:'exams',grp:'more',badge:deText("de.06e3dbb45bb5"),title:deText("de.7cf6499f3ce4"),intro:deText("de.e17f02267099"),points:[
  ['🎯',deText("de.bfe28f340e18"),deText("de.5daff59c3dd8")],
  ['⏱️',()=>tr("ui.tutorial.exam.timer"),deText("de.f6a4a1cbb441")],
  ['🧭',deText("de.08800b107980"),deText("de.656ad2679326")],
  ['📝',()=>tr("ui.tutorial.exam.journal"),deText("de.2efd5835086a")]
 ],tip:deText("de.cc65973261e1"),goLabel:deText("de.f5371e95e226"),svg:deText("de.4175653c68a8")},
 {tab:'travelGuide',grp:'more',badge:deText("de.854ebe81f5da"),title:()=>tr("ui.tutorial.travel.title"),intro:deText("de.554ee2aa582b"),points:[
  ['🧭',deText("de.bad0b61350d5"),deText("de.bc0a94ea2320")],
  ['📐',deText("de.fdfb346f409a"),deText("de.2d91acafed72")],
  ['📁',()=>tr("ui.tutorial.travel.decks"),deText("de.faf55a2cc114")],
  ['📺',()=>tr("ui.tutorial.travel.media"),deText("de.83936949d020")]
 ],tip:deText("de.49a5969bdf41"),goLabel:deText("de.832e49b8b57e"),svg:deText("de.f661630263d9")},
 {tab:'settings',grp:'more',badge:()=>tr("ui.tutorial.badge.settings"),title:()=>tr("ui.tutorial.settings.title"),intro:deText("de.0b220942b4ca"),points:[
  ['📦',()=>tr("ui.tutorial.settings.local"),deText("de.a29741d3da62")],
  ['💾',()=>tr("ui.tutorial.settings.backup"),deText("de.33deb4cb5926")],
  ['📲',()=>tr("ui.tutorial.settings.install"),deText("de.9a09a2fa4301")],
  ['🎨',()=>tr("ui.tutorial.settings.themes"),deText("de.c86d68385509")],
  ['⌨️',()=>tr("ui.tutorial.settings.shortcuts"),deText("de.d41840d1e188")],
  ['🎯',()=>tr("ui.tutorial.settings.levels"),deText("de.97e15f3bfcf7")]
 ],tip:deText("de.5ba030d84726"),goLabel:deText("de.d7587804ae82"),svg:deText("de.7a6d95f02ec4")}
];
function renderHomeTutorialBanner(){
 if(state.tutorialSeen)return'';
 return `<section id="tutorialBanner" class="card tut-banner"><div class="ib-head"><b style="font-size:15px">${tr("ui.dc8b9315a6e8")}</b><button id="dismissTutorial" type="button" class="ib-x" aria-label="${tr("ui.4ec37ad4a3a8")}">×</button></div><p class="muted" style="margin:4px 0 10px">${tr("ui.8fd6fc6d7bf1")}</p><button id="startTutorialBtn" type="button" class="btn wide">${tr("ui.eac701862228")}</button></section>`;
}
function openTutorial(startIdx=0){
 const old=$('#tutorialModal');if(old)closeManagedModal(old,false);
 let idx=Math.max(0,Math.min(TUTORIAL_STEPS.length-1,startIdx));
 const enTut=(EN().tutorial)||[];
 const tabs=[['home','🏠 '+tr("shell.nav.home")],['learn','📚 '+tr("shell.nav.learn")],['practice','🗣️ '+tr("shell.nav.practice")],['review','🔁 '+tr("shell.nav.review")],['more','⚙️ '+tr("shell.nav.more")]];
 const wrap=document.createElement('div');
 wrap.id='tutorialModal';wrap.className='tut-bg';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-labelledby','tutTitle');
 let modalController=null;
 const closeTutorial=(markSeen=true)=>{
  closeManagedModal(wrap);
  if(markSeen){state.tutorialSeen=true;save();const bn=$('#tutorialBanner');if(bn)bn.remove()}
 };
 const resTut=v=>typeof v==='function'?v():v;const stepData=i=>{const b=TUTORIAL_STEPS[i],base={...b,badge:resTut(b.badge),title:resTut(b.title),intro:resTut(b.intro),tip:resTut(b.tip),goLabel:resTut(b.goLabel),points:b.points.map(([ic,n,d])=>[ic,resTut(n),resTut(d)])};return(isEn()&&enTut[i])?{...base,...enTut[i]}:base};
 const localizeTutSvg=svg=>{
  let out=svg.replace(/\[\[(ui\.[^\]]+)\]\]/g,(_,key)=>tr(key));
  if(!isEn())return out;
  const keys=[
   'ui.tutorial.svg.cat','ui.tutorial.svg.activity', 'ui.tutorial.svg.again','ui.tutorial.svg.good',
   'ui.tutorial.svg.listenPrice','ui.tutorial.svg.time','ui.tutorial.svg.wordFamily',
   'ui.tutorial.svg.mnemonic','ui.tutorial.svg.mnemonicQuiz','ui.tutorial.svg.mockExam',
   'ui.tutorial.svg.examParts','ui.tutorial.svg.passed','ui.tutorial.svg.week',
   'ui.tutorial.svg.tasks','ui.tutorial.svg.pdf','ui.tutorial.svg.showCard',
   'ui.tutorial.svg.restroom','ui.tutorial.svg.addWord','ui.tutorial.svg.inSrs',
   'ui.tutorial.svg.exportImport','ui.tutorial.svg.onceDaily','ui.tutorial.svg.offlineReady',
   'ui.tutorial.svg.localDb'
  ];
  for(const key of keys){
   const de=window.NIHONGO_I18N_DE[key];
   if(de)out=out.replaceAll(de,tr(key));
  }
  return out;
 };
 const draw=()=>{
  const st=stepData(idx),activeGrp=st.grp||'home',isLast=idx===TUTORIAL_STEPS.length-1;
  wrap.innerHTML=`<div class="tut-card"><div class="row" style="gap:8px;align-items:center"><span class="pill" style="background:var(--accent-soft);color:var(--accent)">${st.badge}</span><div style="display:flex;align-items:center;gap:8px"><small class="muted" style="font-weight:700">${idx+1} / ${TUTORIAL_STEPS.length}</small><button id="tutClose" type="button" class="btn secondary" style="min-height:44px;padding:6px 11px" aria-label="${tr("ui.e1e975a8c7cd")}">✕</button></div></div><select id="tutSelect" class="tut-jump-select" aria-label="${tr("ui.e87411af3801")}">${TUTORIAL_STEPS.map((_,i)=>{const sd=stepData(i);return `<option value="${i}" ${i===idx?'selected':''}>${i+1}. ${esc(sd.title)}</option>`}).join('')}</select><div class="tut-visual">${localizeTutSvg(st.svg)}<div class="tut-minibar">${tabs.map(([id,lbl])=>`<span class="${id===activeGrp?'on':''}">${lbl}</span>`).join('')}</div></div><h3 id="tutTitle" style="margin:0 0 5px">${esc(st.title)}</h3><p class="muted" style="margin:0;line-height:1.45">${esc(st.intro)}</p><ul class="tut-points">${st.points.map(([ico,name,desc])=>`<li><span class="tp-ico" aria-hidden="true">${ico==='🧊'?iceCubeSvg(true,'tut-ice-ico'):ico}</span><div><b>${esc(name)}</b><br><span class="muted" style="font-size:12.5px">${esc(desc)}</span></div></li>`).join('')}</ul><div class="tut-tip">💡 <b>${tr("ui.89769a499230")}:</b> ${esc(st.tip)}</div><button id="tutJump" type="button" class="btn secondary wide" style="min-height:44px;margin-bottom:8px">${esc(st.goLabel)}</button><div class="tut-footer"><div class="tut-dots">${TUTORIAL_STEPS.map((_,i)=>`<button type="button" class="tut-dot ${i===idx?'on':''}" data-tut-dot="${i}" aria-label="${tr("ui.2dff98c915e7")} ${i+1}"></button>`).join('')}</div><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="tutPrev" type="button" class="btn secondary" style="flex:1;min-height:44px" ${idx===0?'disabled':''}>${tr("ui.827bed4dde52")}</button><button id="tutNext" type="button" class="btn" style="flex:1.25;min-height:44px">${isLast?tr("ui.1e90680c9be6"):tr("ui.db6316e9f815")}</button></div></div></div>`;
  const card=wrap.querySelector('.tut-card');
  card.scrollTop=0;
  let sx=0,sy=0;
  card.addEventListener('pointerdown',e=>{if(e.target.closest('button,select'))return;sx=e.clientX;sy=e.clientY},{passive:true});
  card.addEventListener('pointerup',e=>{if(!sx)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=0;sy=0;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;if(dx<0&&idx<TUTORIAL_STEPS.length-1){idx++;draw()}else if(dx>0&&idx>0){idx--;draw()}},{passive:true});
  wrap.querySelector('#tutSelect').onchange=e=>{idx=Number(e.target.value);draw()};
  wrap.querySelector('#tutClose').onclick=()=>closeTutorial(true);
  wrap.querySelector('#tutPrev').onclick=()=>{if(idx>0){idx--;draw()}};
  wrap.querySelector('#tutNext').onclick=()=>{if(isLast)closeTutorial(true);else{idx++;draw()}};
  wrap.querySelector('#tutJump').onclick=()=>{const dest=st.tab;closeTutorial(true);resetActiveViews();tab=dest;render()};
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
function removeSwToast(t,clearPersistent=true){
 if(t&&t.parentNode)t.remove();
 if(!$('#swToast'))document.body.classList.remove('has-sw-toast');
 if(clearPersistent&&t&&t.dataset.persistent==='true')persistentSwToast=null;
}
let persistentSwToast=null;
function displaySwToast({msg,actionLabel,onAction,autoHideMs},persistent=false){
 const old=$('#swToast');if(old)removeSwToast(old,false);
 const t=document.createElement('div');t.id='swToast';t.className='sw-toast';t.dataset.persistent=String(persistent);t.setAttribute('role','status');
 const sp=document.createElement('span');sp.textContent=msg;t.appendChild(sp);
 if(actionLabel&&onAction){const b=document.createElement('button');b.type='button';b.textContent=actionLabel;b.onclick=onAction;t.appendChild(b)}
 document.body.appendChild(t);
 document.body.classList.toggle('has-sw-toast', Boolean(persistent || persistentSwToast));
 if(autoHideMs>0)setTimeout(()=>{
  if($('#swToast')!==t)return;
  t.remove();
  if(persistentSwToast)displaySwToast(persistentSwToast,true);
  else document.body.classList.remove('has-sw-toast');
 },autoHideMs);
 return true;
}
function notifyUser(msg,durationMs=3400){
 if(!msg)return;
 showSwToast(String(msg),null,null,durationMs);
}
function showSwToast(msg,actionLabel,onAction,autoHideMs=0,preferHomeNotice=false,defer=false){
 const toast={msg,actionLabel,onAction,autoHideMs};
 const active=$('#swToast');
 if(autoHideMs===0&&actionLabel&&onAction){
  persistentSwToast=toast;
  if(active&&active.dataset.persistent!=='true')return false;
  return displaySwToast(toast,true);
 }
 return displaySwToast(toast);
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
  base.sf=streakFreezeCount();
  if(isValidIsoWeek(state.streakFreezeEarnedWeek))base.sfw=state.streakFreezeEarnedWeek;
  const _swd=currentWeekActiveDays();
  if(_swd.length)base.swd=_swd;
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
 if(!code.startsWith('NH1:'))throw Error(tr("ui.48865a6cd78a"));
 if(code.length>Math.ceil(IMPORT_LIMITS.bytes*4/3)+8)throw Error(tr("ui.c504f2cab7c0"));
 const decoded=_b64uDec(code.slice(4));
 assertImportSize(decoded,tr("ui.12ac3f304be4"));
 const obj=JSON.parse(decoded);
 if(!obj||typeof obj!=='object'||obj.v!==1)throw Error(tr("ui.ae9a5064ec8b"));
 return obj;
}
async function applyTransferPayload(p){
 if(!p||typeof p!=='object'||Array.isArray(p)||p.v!==1)throw Error(tr("ui.17c675def1a7"));
 assertImportSize(p,tr("ui.12ac3f304be4"));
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
 if(Number.isFinite(p.sf))state.streakFreezes=Math.max(streakFreezeCount(),Math.max(0,Math.min(STREAK_FREEZE_MAX,Math.floor(p.sf))));
 if(isValidIsoWeek(p.sfw)&&!state.streakFreezeEarnedWeek)state.streakFreezeEarnedWeek=p.sfw;
 if(Array.isArray(p.swd)){const wk=isoWeekKey();state.streakWeekDays=[...new Set([...currentWeekActiveDays(),...p.swd.filter(k=>isValidDateKey(k)&&isoWeekKey(k)===wk)])].sort()}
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
 if(!saved)throw Error(tr("ui.0b9c32658da8"));
 render();
 return{addedW,addedD};
}
function renderQrSvg(text,size=176){
 const m=buildQrMatrix(text);
 if(!m)return`<p class="muted" style="font-size:12px">${tr("ui.cf8da2399f74")}</p>`;
 const N=m.length,q=4,dim=N+q*2;
 let rects='';
 for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(m[r][c])rects+=`<rect x="${c+q}" y="${r+q}" width="1" height="1" fill="#000"/>`;
 return `<svg id="appQrSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${size}" height="${size}" role="img" aria-label="${tr("ui.363db153bccb")}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#fff"/>${rects}</svg>`;
}
const COLOR_THEMES=[
 {id:'sakura',ico:'🌸',name:'Sakura',subKey:'ui.theme.sakura',c1:'#d6457b',c2:'#f48fb1'},
 {id:'matcha',ico:'🍵',name:'Matcha',subKey:'ui.theme.matcha',c1:'#357a52',c2:'#74b987'},
 {id:'indigo',ico:'🌊',name:'Aizome',subKey:'ui.theme.indigo',c1:'#3949ab',c2:'#64b5f6'},
 {id:'momiji',ico:'🍁',name:'Momiji',subKey:'ui.theme.momiji',c1:'#c94a29',c2:'#f59e0b'},
 {id:'midnight',ico:'🌌',name:'Yozora',subKey:'ui.theme.midnight',c1:'#0284c7',c2:'#38bdf8'},
 {id:'fuji',ico:'💜',name:'Fuji',subKey:'ui.theme.fuji',c1:'#6c4ed6',c2:'#e87fb0'},
 {id:'yuzu',ico:'🍋',name:'Yuzu',subKey:'ui.theme.yuzu',c1:'#b46d00',c2:'#eab308'},
 {id:'torii',ico:'⛩️',name:'Torii',subKey:'ui.theme.torii',c1:'#c62828',c2:'#ef6c00'}
];
const JP_HOLIDAYS=[
 {m:1,d:[1,2,3],id:'hol-shogatsu',ico:'🎍',name:'Shōgatsu',subKey:'ui.holiday.shogatsu.subtitle',msgKey:'ui.holiday.shogatsu.message',c1:'#b91c1c',c2:'#d97706'},
 {m:2,d:[3],id:'hol-setsubun',ico:'👹',name:'Setsubun',subKey:'ui.holiday.setsubun.subtitle',msgKey:'ui.holiday.setsubun.message',c1:'#312e81',c2:'#d97706'},
 {m:3,d:[3],id:'hol-hinamatsuri',ico:'🎎',name:'Hinamatsuri',subKey:'ui.holiday.hinamatsuri.subtitle',msgKey:'ui.holiday.hinamatsuri.message',c1:'#e11d74',c2:'#10b981'},
 {m:5,d:[5],id:'hol-kodomo',ico:'🎏',name:'Kodomo no Hi',subKey:'ui.holiday.kodomo.subtitle',msgKey:'ui.holiday.kodomo.message',c1:'#1d4ed8',c2:'#7c3aed'},
 {m:7,d:[7],id:'hol-tanabata',ico:'🎋',name:'Tanabata',subKey:'ui.holiday.tanabata.subtitle',msgKey:'ui.holiday.tanabata.message',c1:'#6d28d9',c2:'#eab308'},
 {m:8,d:[13,14,15],id:'hol-obon',ico:'🏮',name:'Obon',subKey:'ui.holiday.obon.subtitle',msgKey:'ui.holiday.obon.message',c1:'#c2410c',c2:'#3b82f6'},
 {m:9,d:[15],id:'hol-tsukimi',ico:'🌕',name:'Tsukimi',subKey:'ui.holiday.tsukimi.subtitle',msgKey:'ui.holiday.tsukimi.message',c1:'#4338ca',c2:'#eab308'},
 {m:11,d:[3],id:'hol-bunka',ico:'🏛️',name:'Bunka no Hi',subKey:'ui.holiday.bunka.subtitle',msgKey:'ui.holiday.bunka.message',c1:'#991b1b',c2:'#b45309'},
 {m:12,d:[24,25],id:'hol-kurisumasu',ico:'🎄',name:'Kurisumasu',subKey:'ui.holiday.kurisumasu.subtitle',msgKey:'ui.holiday.kurisumasu.message',c1:'#b91c1c',c2:'#15803d'},
 {m:12,d:[31],id:'hol-omisoka',ico:'🔔',name:'Ōmisoka',subKey:'ui.holiday.omisoka.subtitle',msgKey:'ui.holiday.omisoka.message',c1:'#374151',c2:'#ca8a04'}
];
let _devHolidayId='';
function todayJpHoliday(dt=new Date()){if(_devHolidayId)return JP_HOLIDAYS.find(h=>h.id===_devHolidayId)||null;const m=dt.getMonth()+1,d=dt.getDate();return JP_HOLIDAYS.find(h=>h.m===m&&h.d.includes(d))||null}
function ownedBaseThemes(){
 const list=COLOR_THEMES.map(t=>({...t,sub:tr(t.subKey)}));
 if(state.neonUnlocked)list.push({id:'neon',ico:'🏮',name:'Neon Tokyo',sub:tr("ui.theme.neon"),c1:'#ff2e93',c2:'#00e5ff'});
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
 const list=ownedBaseThemes();
 const rndCur=state.colorTheme==='random'?ownedBaseThemes().find(x=>x.id===state.randomThemeId):null;
 list.push({id:'random',ico:'🎲',name:tr("ui.theme.randomName"),sub:rndCur?tr("ui.theme.randomToday",[rndCur.name],[rndCur.name]):tr("ui.theme.random"),c1:rndCur?rndCur.c1:'#d6457b',c2:rndCur?rndCur.c2:'#3949ab'});
 const hol=todayJpHoliday();
 if(hol)list.unshift({id:hol.id,ico:hol.ico,name:hol.name,sub:tr(hol.subKey),c1:hol.c1,c2:hol.c2});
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
 el.innerHTML=`<div class="ee-moon"><span class="ee-bunny">🐇</span><span class="ee-mochi">🍡</span></div><div class="ee-moon-cap">✦ 月のうさぎ · ${tr("ui.6b70d6ee038f")} ✦</div>`;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},4300);
}
function triggerRainbowArc(){
 const old=$('.ee-rainbow-arc');if(old)old.remove();
 const cols=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#a855f7'];
 const paths=cols.map((c,i)=>{const r=154-i*10;return `<path class="ee-arc-path" stroke="${c}" style="animation-delay:${(i*0.07).toFixed(2)}s" d="M ${180-r} 162 A ${r} ${r} 0 0 1 ${180+r} 162"/>`}).join('');
 const el=document.createElement('div');el.className='ee-rainbow-arc';
 el.innerHTML=`<svg viewBox="0 0 360 170" style="width:min(100vw,460px);height:auto;display:block" aria-hidden="true">${paths}</svg><div class="ee-moon-cap" style="border-color:#a855f7;margin-top:-12px">🌈 にじ (${tr("ui.126c1d0756cc")}) ✨</div>`;
 document.body.appendChild(el);
 setTimeout(()=>{if(el.parentNode)el.remove()},3900);
}
function triggerEarthquake(){
 const app=$('.app');
 if(app){app.classList.remove('ee-quake');void app.offsetWidth;app.classList.add('ee-quake');setTimeout(()=>app.classList.remove('ee-quake'),700)}
 const old=$('.ee-quake-banner');if(old)old.remove();
 const el=document.createElement('div');el.className='ee-quake-banner';
 el.innerHTML=`<svg width="56" height="24" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#d64545" stroke-width="2.5" stroke-linejoin="round" points="0,12 8,12 12,3 17,21 22,2 27,22 32,6 37,18 42,10 46,14 50,12 56,12"/></svg><span>じしん！(${tr("ui.adc993b51271")})</span>`;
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
 {id:'default',nameKey:'ui.icon.default.name',subKey:'ui.icon.default.subtitle',c1:'#7456d8',c2:'#9b78ea',c3:'#f38ab6',soft:false},
 {id:'pastelPink',nameKey:'ui.icon.pastelPink.name',subKey:'ui.icon.pastelPink.subtitle',c1:'#f6bfca',c2:'#f6bfca',c3:'#f2b3c0',soft:true},
 {id:'sakura',nameKey:'ui.icon.sakura.name',subKey:'ui.icon.sakura.subtitle',c1:'#d6457b',c2:'#e86c9a',c3:'#f48fb1',soft:false},
 {id:'matcha',nameKey:'ui.icon.matcha.name',subKey:'ui.icon.matcha.subtitle',c1:'#357a52',c2:'#559c6d',c3:'#74b987',soft:false},
 {id:'lavender',nameKey:'ui.icon.lavender.name',subKey:'ui.icon.lavender.subtitle',c1:'#cbbef6',c2:'#c1b1f4',c3:'#b39ef0',soft:true},
 {id:'sky',nameKey:'ui.icon.sky.name',subKey:'ui.icon.sky.subtitle',c1:'#a5d0fb',c2:'#91c4f9',c3:'#7ab6f6',soft:true},
 {id:'peach',nameKey:'ui.icon.peach.name',subKey:'ui.icon.peach.subtitle',c1:'#fbc7b2',c2:'#f9b89f',c3:'#f6a68a',soft:true},
 {id:'midnight',nameKey:'ui.icon.midnight.name',subKey:'ui.icon.midnight.subtitle',c1:'#1e293b',c2:'#334155',c3:'#475569',soft:false},
 {id:'theme',nameKey:'ui.icon.theme.name',subKey:'ui.icon.theme.subtitle',c1:'#d6457b',c2:'#f48fb1',c3:'#f48fb1',soft:false},
 {id:'custom',nameKey:'ui.icon.custom.name',subKey:'ui.icon.custom.subtitle',c1:'#f6bfca',c2:'#f6bfca',c3:'#f2b3c0',soft:true}
];
for(const item of COLOR_THEMES){
 Object.defineProperty(item,'sub',{enumerable:true,get:()=>tr(item.subKey)});
}
for(const item of JP_HOLIDAYS){
 Object.defineProperties(item,{
  sub:{enumerable:true,get:()=>tr(item.subKey)},
  msg:{enumerable:true,get:()=>tr(item.msgKey)}
 });
}
for(const preset of APP_ICON_PRESETS){
 Object.defineProperties(preset,{
  nameDe:{enumerable:true,get:()=>deText(preset.nameKey)},
  nameEn:{enumerable:true,get:()=>enText(preset.nameKey)},
  subDe:{enumerable:true,get:()=>deText(preset.subKey)},
  subEn:{enumerable:true,get:()=>enText(preset.subKey)}
 });
}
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
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="${tr("ui.audit.brand")}"><defs><linearGradient id="${bgId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="55%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/></linearGradient>${filterDef}</defs><rect width="512" height="512" rx="112" fill="url(#${bgId})"/><circle cx="256" cy="256" r="158" fill="#ffffff" fill-opacity="0.16"/><g fill="#ffffff" fill-opacity="${flowerOp}" transform="translate(256 128)"><ellipse cx="0" cy="-22" rx="14" ry="26"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(72 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(144 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(216 0 0)"/><ellipse cx="0" cy="-22" rx="14" ry="26" transform="rotate(288 0 0)"/></g><text x="256" y="325" text-anchor="middle" font-family="'Yu Gothic UI','Meiryo','Hiragino Sans','Noto Sans JP',sans-serif" font-size="220" font-weight="700" fill="#ffffff"${textFilter}>あ</text></svg>`;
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
  const lbl=i===0?tr("ui.641684db99ea"):dt.toLocaleDateString(isEn()?'en-US':'de-DE',{weekday:'short'}).slice(0,2);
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
 return `<section id="srsForecastCard" class="card"><div class="row"><h2 style="margin:0">${tr("ui.2880b1d5c168")}</h2>${vac?`<span class="pill" style="background:var(--accent-soft);color:var(--accent)">🏖️ ${tr("ui.75900c9b20a0")}</span>`:''}</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:86px;margin:10px 0 6px">${fc.map(x=>`<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><small style="font-size:11px;color:var(--muted)">${x.val}</small><div style="width:100%;max-width:34px;border-radius:8px;height:${Math.max(4,Math.round(52*x.val/maxF))}px;background:${x.isToday?'var(--accent)':'var(--accent-2)'};opacity:${x.val?1:.25}"></div><small style="font-size:11px;font-weight:${x.isToday?'800':'500'}">${x.lbl}</small></div>`).join('')}</div><label style="margin:8px 0 6px"><input id="vacationToggle" type="checkbox" ${vac?'checked':''}> 🏖️ ${tr("ui.bfcedd7a2dea")}</label><label style="margin:4px 0 0">${tr("ui.ef004f1fab8b")}<br><select id="catchupLimit"><option value="0">${tr("ui.d373d77a1cba")}</option><option value="10">${tr("ui.e741ca4e3f93")}</option><option value="20">${tr("ui.66f17aa43b4b")}</option><option value="30">${tr("ui.bfd8df7866b5")}</option></select></label>${vac&&state.vacationSince?`<p class="muted" style="font-size:12px;margin:6px 0 0">${tr("ui.9f5470bd82b3")} ${esc(state.vacationSince)}.</p>`:''}</section>`;
}
function renderJlptCompassCardHtml(){
 const lb=levelBreakdown(),levels=enabledLevelList();
 const kanaUnits=units.filter(u=>u.id==='hira'||u.id==='kata');
 const kanaTotal=kanaUnits.reduce((s,u)=>s+u.items.length,0);
 const kanaDone=kanaUnits.reduce((s,u)=>s+((state.done&&state.done[u.id])?state.done[u.id].length:0),0);
 const kanaPct=kanaTotal?Math.round(100*kanaDone/kanaTotal):0;
 const rows=levels.map(lv=>{
  const w=lb[lv]||{done:0,total:0},wPct=w.total?Math.round(100*w.done/w.total):0;
  const exPlan=examPlans.find(p=>p.code===lv);
  const exKey=exPlan?exPlan.level:lv;
  const ex=(state.examDetails||{})[exKey]||(state.examDetails||{})[lv];
  const exRes=(state.examResults||{})[exKey]??(state.examResults||{})[lv];
  const exPct=Number.isFinite(ex?.pct)?ex.pct:(Number.isFinite(exRes)?exRes:0);
  const pracConvs=conversations.map((c,i)=>({c,i})).filter(({c})=>normLevelCode(c[0])===lv);
  const pDone=pracConvs.filter(({i})=>(state.dialogDone||{})[i]).length;
  const pPct=pracConvs.length?Math.round(100*pDone/pracConvs.length):0;
  const kPct=lv==='B1'||lv==='B2'?wPct:kanaPct;
  const overall=Math.round((wPct+pPct+kPct+exPct)/4);
  return{lv,wPct,pPct,exPct,overall,hasKanji:lv==='B1'||lv==='B2',kPct};
 });
 const lowest=rows.reduce((a,b)=>(b.overall<a.overall?b:a),rows[0]);
 const nextAct=lowest?(lowest.wPct<50?{tab:'learn',txt:tr("ui.ab96250369c0", [levelWithJlpt(lowest.lv)], [levelWithJlpt(lowest.lv)])}:lowest.pPct<50?{tab:'dialogue',txt:tr("ui.1580ed613d02", [levelWithJlpt(lowest.lv)], [levelWithJlpt(lowest.lv)])}:{tab:'exams',txt:tr("ui.892077d0e4c7", [levelWithJlpt(lowest.lv)], [levelWithJlpt(lowest.lv)])}):null;
 return `<section id="jlptCompassCard" class="card"><h2>${tr("ui.858c06632ab1")}</h2>${rows.map(r=>`<div style="margin:8px 0"><div class="row" style="font-size:13.5px"><b>${esc(levelWithJlpt(r.lv))}</b><span>${r.overall} %</span></div>${progress(r.overall,100)}<div class="jlpt-grid"><div class="jlpt-cell"><b>${tr("ui.b0dd7a8ea7ef")}</b>: ${r.wPct} %</div><div class="jlpt-cell"><b>${tr("ui.76220caeb83b")}</b>: ${r.pPct} %</div><div class="jlpt-cell"><b>${r.hasKanji?'Kanji':'Kana'}</b>: ${r.kPct} %</div><div class="jlpt-cell"><b>${tr("ui.360c24e7ba76")}</b>: ${r.exPct} %</div></div></div>`).join('')}${nextAct?`<div class="feedback" style="margin-top:10px;padding:10px"><b>${tr("ui.874d3e53dc18")}</b> ${esc(nextAct.txt)}<button id="jlptNextStepBtn" type="button" class="btn secondary wide" style="margin-top:8px" data-go-tab="${nextAct.tab}">${tr("ui.52991b9a2bbe")}</button></div>`:''}</section>`;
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
let lastRenderedRouteTab=null,lastRenderedRouteFlow=null;
function resetActiveViews(keepUnit=null){
 if(shadowingPractice&&typeof revokeShadowUrl==='function')revokeShadowUrl(shadowingPractice);
 if(typeof closeTravelShowCard==='function'&&(showCardPhrase||showCardKeyHandler))closeTravelShowCard(false);
 stopMic();stopCommuter();stopBlitz();stopExamTimer();stopGames();stopDrill();stopKaraoke();stopFocusTimer();
 fcState=null;nlState=null;scnState=null;simState=null;flickState=null;registerState=null;radState=null;srsClozeState=null;speechCheckState=null;showCardPhrase=null;kanjiQuizState=null;todayMixState=null;session=null;lesson=null;selectedUnit=keepUnit;grammarPractice=null;sentencePractice=null;clozePractice=null;typingPractice=null;listeningPractice=null;listeningComp=null;shadowingPractice=null;readingIndex=null;readingAnswered=null;writingId=null;writingFeedback=null;writingShowSample=false;journalFeedback=null;exam=null;conversation=null;customQuizState=null;
}
function activeNavigationFlow(){return lesson||selectedUnit||session||todayMixState||exam||conversation||(readingIndex!==null?'reading:'+readingIndex:null)||writingId||gameState||drillState||listeningComp||shadowingPractice||grammarPractice||sentencePractice||clozePractice||typingPractice||listeningPractice||fcState||nlState||scnState||simState||flickState||registerState||radState||srsClozeState||speechCheckState||kanjiQuizState||customQuizState||null}
function finishNavigationRender(routeChanged,focusWasInView){
 lastRenderedRouteTab=tab;
 lastRenderedRouteFlow=activeNavigationFlow();
 if(!routeChanged)return;
 window.scrollTo(0,0);
 if(focusWasInView&&document.activeElement!==view)view.focus({preventScroll:true})
}
function render() {
  const focusWasInView=view.contains(document.activeElement);
  const routeChanged=lastRenderedRouteTab!==tab||lastRenderedRouteFlow!==activeNavigationFlow();
  const hol = syncRenderChrome();
  if (renderActiveFlow()) {
    finishNavigationRender(routeChanged,focusWasInView);
    return
  }
  renderCurrentTab(hol);
  bindGlobalBackNavigation();
  finishNavigationRender(routeChanged,focusWasInView)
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
      sfCount = streakFreezeCount(),
      sfWeekDays = currentWeekActiveDays().length;
    const sfBarHtml = `<div id="streakFreezeBar" class="sf-bar"><div class="sf-pill" aria-label="${esc(tr("ui.streakFreeze.aria", [sfCount, STREAK_FREEZE_MAX]))}"><span class="sf-slots" aria-hidden="true">${[0,1,2].map(i=>iceCubeSvg(i<sfCount)).join('')}</span><span class="sf-label">${tr("ui.a9cf9790656b")}: <strong>${sfCount} / ${STREAK_FREEZE_MAX}</strong></span></div><div class="sf-week"><span>${tr("ui.streakFreeze.weekProgress", [sfWeekDays])}</span>${iceCubeSvg(true,'sf-reward-ico')}</div></div>`;
    const learnPathHtml = `<section class="card"><h2>${tr("ui.d0be7ef050e1")}</h2><p class="muted">${tr("ui.65c61571643a", [UNIT_CATEGORIES.length, enabledUnits().length], [UNIT_CATEGORIES.length, enabledUnits().length])}</p>${UNIT_CATEGORIES.map(c=>{const cu=enabledUnits().filter(u=>categoryForUnit(u)===c.id);if(!cu.length)return'';const dn=cu.reduce((n,u)=>{const ds=new Set(state.done[u.id]||[]);return n+enabledItemIndices(u).filter(i=>ds.has(u.items[i][0])).length},0),tt=cu.reduce((n,u)=>n+enabledItemIndices(u).length,0);return `<button type="button" data-home-cat="${c.id}" style="all:unset;box-sizing:border-box;width:100%;display:block;cursor:pointer;padding:9px 0;border-bottom:1px solid #a79aa81c"><div class="row" style="margin-bottom:4px"><span>${c.icon} ${esc(tr(c.titleKey))} <small class="muted">(${cu.length})</small></span><b>${fmtNum(dn)}/${fmtNum(tt)}</b></div>${progress(dn,tt)}</button>`}).join('')}</section>`;
    const homeExtraInner = `${renderWotdCardHtml()}${renderFactOfDayCardHtml()}${learnPathHtml}`;
    const homeExtraHtml = state.homeCompact ? `<details id="homeExtraDetails" class="card home-extra"><summary class="prac-group-sum"><span>📚 <b>${tr("ui.64d1e1689b61")}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="home-extra-body">${homeExtraInner}</div></details>` : homeExtraInner;
    const priorityBanner = renderPriorityHomeBanner();
    const holidayBanner = hol?`<section id="jpHolidayBanner" class="card home-holiday-banner"><div class="row"><b>${hol.ico} ${esc(hol.name)}</b><span class="pill">${tr("ui.a5cbc8059086")}</span></div><p class="muted">${esc(tr(hol.msgKey))}</p></section>`:'';
    view.innerHTML = `<section class="card hero"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><button id="homeLevelPill" type="button" class="pill" style="cursor:pointer">${tr("ui.home.levelPill",[level()],[level()])}</button>${!isAllLevelsEnabled()?`<button id="homeActiveLevelsPill" type="button" class="pill" style="cursor:pointer;border:1px solid var(--accent);background:var(--accent-soft);color:var(--accent)">🎯 ${esc(activeLevelsLabel())}</button>`:''}</div><button id="homeCompactToggle" type="button" class="pill home-compact-btn${state.homeCompact?' on':''}" aria-pressed="${!!state.homeCompact}">${state.homeCompact?tr("ui.e41359efc013"):tr("ui.5d9343a359d4")}</button></div><h2 id="homeGreet" style="margin-top:12px;cursor:pointer">${timeGreeting()}</h2><p style="margin:4px 0 0">${tr("ui.01cdd77a0020")}</p><div class="stats"><div class="stat"><strong>${fmtNum(state.xp)}</strong><small>XP</small></div><div class="stat"><strong>${activeStreak()} 🔥</strong><small>${tr("ui.d981bf7fdd61")}</small></div><div class="stat"><strong>${fmtNum(countDone())}/${fmtNum(totalItems())}</strong><small>${tr("ui.d7139a695ef0")}</small></div></div>${sfBarHtml}<p class="muted">${tr("ui.2c79d4c8784b")} ${Math.round(countDone()/totalItems()*100)} %</p>${progress(countDone(),totalItems())}<button id="continue" class="btn wide">${tr("ui.9eecceb6dfbb")}</button><div class="mix-strip"><span class="mix-lbl">${tr("ui.e18d1ca1da42")}</span><button type="button" class="btn secondary mix-btn" data-mix-min="3">3 ${tr("ui.audit.minutes")}</button><button type="button" class="btn secondary mix-btn" data-mix-min="5">5 ${tr("ui.audit.minutes")}</button><button type="button" class="btn secondary mix-btn" data-mix-min="10">10 ${tr("ui.audit.minutes")}</button></div></section>${priorityBanner}<section id="homeDailyGoalCard" class="card"><div class="row"><h3 style="margin:0">${tr("ui.e31f648c1077")}</h3><span class="pill">${tp.done?tr("ui.a2e601689687"):tp.count+'/'+tp.goal}</span></div>${progress(tp.count,tp.goal)}<p class="muted" style="font-size:13px;margin:6px 0 0">${tp.count} ${tr("ui.575747298c8d")} ${tp.goal} ${tr("ui.a119c4114ae5")} · ${tp.xp} XP · ${dueN} ${tr("ui.31873f58d53b")}</p>${dueN?`<button id="homeReview" class="btn secondary wide" style="margin-top:10px">🔁 ${dueN} ${tr("ui.d5d1dfb5898e")}</button>`:''}</section>${renderDailyQuestsCardHtml()}${holidayBanner}${(()=>{const sp=Object.entries(state.studyPlans||{}).find(([,v])=>v&&v.doneDays&&v.doneDays.length);if(!sp)return'';const pl=STUDY_PLANS.find(p=>p.id===sp[0]);if(!pl)return'';return `<section class="card" style="padding:12px 14px"><div class="row"><span>${pl.icon} <b>${esc(isEn()?pl.titleEn:pl.titleDe)}</b></span><span class="pill">${sp[1].doneDays.length}/${pl.days.length}</span></div><button id="homePlanBtn" type="button" class="btn secondary wide" style="margin-top:8px">🧭 ${tr("ui.8aa865e00b48")}</button></section>`})()}${homeExtraHtml}`;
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
          unlockEasterEgg('rabbit', tr("ui.02a5f09d0260"))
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
          unlockEasterEgg('neon', tr("ui.27802ba1412d"));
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
        bt.textContent = on ? tr("ui.58f46b238007") : tr("ui.3ce1000afc26");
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
        bt.textContent = on ? tr("ui.58f46b238007") : tr("ui.3ce1000afc26");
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
      render()
    };
    if ($('#startTutorialBtn')) $('#startTutorialBtn').onclick = () => openTutorial(0);
    if ($('#dismissTutorial')) $('#dismissTutorial').onclick = () => {
      state.tutorialSeen = true;
      save();
      render()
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
    view.innerHTML = `<section class="card hero"><span class="pill">${tr("ui.efd5d2aa3ca1")} · ${enabledUnits().length} ${tr("ui.6e47c3a90697")}</span><h2 style="margin-top:10px">${tr("ui.a13f63113d0e")}</h2>${levelChips()}<div class="prac-toolbar" style="margin:8px 0"><input id="topicSearch" class="cat-search" type="search" value="${esc(topicQuery)}" placeholder="${tr("ui.74a421fb4fdd")}" style="margin:0;flex:1"><button id="learnToggleAll" type="button" class="btn secondary" style="min-height:44px;padding:6px 11px;font-size:12px;white-space:nowrap">${tr("ui.4157ca8c871f")}</button></div><p class="muted" style="margin:0">${enabledUnits().length} ${tr("ui.2f33f2437d78")} ${UNIT_CATEGORIES.length} ${tr("ui.08af0ced6c4e")} · ${totalItems()} ${tr("ui.6ff034d218dd")}</p></section><div id="learnCatList"></div>`;
    const catBox = $('#learnCatList');
    const ltBtn = $('#learnToggleAll');
    const syncLt = () => {
      const ds = [...catBox.querySelectorAll('details.cat-group')];
      if (ltBtn) ltBtn.textContent = ds.length && ds.every(d => !d.open) ? tr("ui.4157ca8c871f") : tr("ui.e54373c67bb3")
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
    const revBar = `<div class="subtab-bar" role="tablist" aria-label="${tr("ui.da6b89c6ce1c")}"><button type="button" role="tab" aria-selected="${rTab==='practice'}" class="subtab-btn${rTab==='practice'?' active':''}" data-review-tab="practice">🔁 ${tr("ui.e9240015e42e")}</button><button type="button" role="tab" aria-selected="${rTab==='stats'}" class="subtab-btn${rTab==='stats'?' active':''}" data-review-tab="stats">📊 ${tr("ui.394ea650821a")}</button></div>`;
    const revPracticeHtml = `<section class="card"><h2>${tr("ui.0a24797c9509")}</h2><div class="stats"><div class="stat"><strong>${rs.due}</strong><small>${tr("ui.65990c6333e4")}</small></div><div class="stat"><strong>${rs.problems}</strong><small>${tr("ui.69e7b9f8e395")}</small></div><div class="stat"><strong>${rs.mastered}</strong><small>${tr("ui.0ed0de3e3978")}</small></div></div><p class="muted">${rs.tracked} ${tr("ui.4e19d9048a13")} · ${rs.learning} ${tr("ui.0de3772f89c4")} · ${rs.dueSoon} ${tr("ui.923596e82e65")}</p>${rs.due?`<button id="reviewStart" class="btn wide">${tr("ui.5287c8131ac3")} (${rs.due})</button>`:`<p class="muted" style="font-size:13px;margin:8px 0 0">${tr("ui.53d072e8ebcc")}</p><button id="reviewMixFallback" type="button" class="btn wide" style="margin-top:6px">${tr("ui.fb583225d694")}</button>`}<button id="reviewCardsStart" class="btn secondary wide" style="margin-top:8px">${tr("ui.2a867b491ded")}</button><button id="reviewClozeStart" class="btn secondary wide" style="margin-top:8px">${tr("ui.199e70a15906")}</button><button id="probStart" class="btn secondary wide" style="margin-top:8px" ${rs.problems?'':'disabled'}>${tr("ui.4c2d81f069ca")} (${rs.problems})</button></section>${renderSrsForecastCardHtml()}${renderWeaknessRadarHtml()}${renderConfusionRadarHtml()}`;
    const revStatsHtml = `<div class="prac-toolbar" style="justify-content:flex-end;margin-bottom:10px"><button id="reviewToggleAll" type="button" class="btn secondary" style="min-height:44px;padding:6px 12px;font-size:12px;white-space:nowrap">${revAllCol?tr("ui.4157ca8c871f"):tr("ui.e54373c67bb3")}</button></div>${revGrp('compass','🧭',tr("ui.fa797231df41"),renderJlptCompassCardHtml())}${revGrp('activity','📊',tr("ui.74ec2e9b78cc"),`<section class="card"><h2>${tr("ui.290ebe863a26")}</h2><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:96px;margin:10px 0 4px">${days.map(x=>`<div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><small style="font-size:11px;color:var(--muted)">${x.val}</small><div style="width:100%;max-width:34px;border-radius:8px;height:${Math.max(4,Math.round(62*x.val/maxD))}px;background:${x.isToday?'var(--accent)':'var(--accent-2)'};opacity:${x.val?1:.25}"></div><small style="font-size:11px;font-weight:${x.isToday?'800':'500'}">${x.lbl}</small></div>`).join('')}</div><p class="muted" style="font-size:13px">${tr("ui.edbbb0e71ab4")}: ${tp.count}/${tp.goal} ${tr("ui.3b98fdded075")} · ${tr("ui.b7af6af35a48")}: ${state.total} (${state.total?Math.round(state.correct/state.total*100):0} ${tr("ui.2192290cd979")})<br>${(()=>{const bs=Math.max(state.bestStreak||0,activeStreak());return `🏆 ${tr("ui.c7835520916d")}: ${bs} ${bs===1?tr("ui.443df3c232ed"):tr("ui.f8e4cc7a46a9")}`})()}</p></section>`)}${revGrp('heatmap','🟩',tr("ui.0b86d7f51866"),renderHeatmapHtml())}${revGrp('shinkansen','🚅',tr("ui.feb1667c603d"),renderShinkansenMapHtml())}${revGrp('levels','📈',tr("ui.7bde52414ef1"),`<section class="card"><h2>${tr("ui.dbe729f63845")}</h2>${enabledLevelList().map(lv=>{const x=lb[lv];return `<div style="margin:9px 0"><div class="row" style="font-size:14px"><b>${levelWithJlpt(lv)}</b><span>${x.done}/${x.total} (${x.total?Math.round(100*x.done/x.total):0} %)</span></div>${progress(x.done,x.total)}</div>`}).join('')}<div class="grid" style="margin-top:12px"><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${dDone}/${enConvs.length}</b><br><small class="muted">${tr("ui.76220caeb83b")}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${rDone}/${enStories.length}</b><br><small class="muted">${tr("ui.81f3081f00c6")}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${wDone}/${enWriting.length}</b><br><small class="muted">${tr("ui.3a46ce2fe064")}</small></div><div class="feedback" style="margin:0;padding:10px;text-align:center"><b>${lDone}/${enListen.length}</b><br><small class="muted">${tr("ui.be12cb995ece")}</small></div></div></section>`)}${revGrp('badges','🏅',`${tr("ui.08e26fecf204")} (${bDone}/${badges.length})`,`<section class="card"><h2>${tr("ui.ee3237ea2aff")} (${bDone}/${badges.length})</h2><div class="grid">${badges.map(b=>`<div class="feedback" style="margin:0;padding:12px;opacity:${b.ok?1:.48};border:1px solid ${b.ok?'var(--accent)':'transparent'}"><b>${b.ico} ${esc(b.name)}</b><br><small class="muted">${esc(b.desc)}</small></div>`).join('')}</div></section>`)}<button id="openReport" class="btn secondary wide" style="margin-bottom:12px">${tr("ui.1884ffbe86cd")}</button>`;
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
        bt.textContent = ac ? tr("ui.4157ca8c871f") : tr("ui.e54373c67bb3")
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
            showEePop(tr("ui.8439ca5fdc66", [delta], [delta]), 2000)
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
    view.querySelectorAll('[data-shink-st]').forEach(g => {
      const pick = () => {
        selectedShinkIdx = Number(g.dataset.shinkSt);
        render();
        const next = view.querySelector(`[data-shink-st="${selectedShinkIdx}"]`);
        if (next) next.focus();
      };
      g.onclick = pick;
      g.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      };
    });
    if ($('#openReport')) $('#openReport').onclick = () => {
      tab = 'report';
      render()
    }
}
function renderSettingsTab() {
    const vs = jaVoices(),
      isStandalone = isStandaloneMode(),
      spTxt = storagePersisted === 'persisted' ? tr("ui.5f34513a2e11") : storagePersisted === 'standard' ? tr("ui.e76cd9090b5d") : storagePersisted === 'unavailable' ? tr("ui.240c478ec9e3") : tr("ui.f61da00090db");
    view.innerHTML = `${subBackBtn('more')}<section class="card"><h2>${tr("ui.c0733d487cfa")}</h2>${isStandalone?`<p class="muted">${tr("ui.77d372db5e2f")}</p>`:`${deferredInstallPrompt?`<button id="pwaInstall" class="btn wide" style="margin-bottom:10px">${tr("ui.7129f95fcf73")}</button>`:''}<div class="grid" style="margin-bottom:10px"><button id="openIosGuide" type="button" class="btn secondary">${tr("ui.5e20223f517c")}</button><button id="copyAppUrl" type="button" class="btn secondary">${tr("ui.58f3e24d3e2d")}</button></div><p class="muted">${tr("ui.dc83e1c50986")}</p><p class="muted" style="font-size:12px">${tr("ui.66c1562596b0")}</p><div id="qrBox" class="qr-box"><div class="qr-wrap">${renderQrSvg(location.href,176)}</div><p class="muted" style="font-size:12px;margin:8px 0 0"><span style="word-break:break-all">${esc(location.href)}</span><br>${tr("ui.ba45b92c6716")}</p></div>${state.installDismissed?`<button id="showInstallBanner" type="button" class="btn secondary wide" style="margin-top:8px">${tr("ui.fcbf7637b964")}</button>`:''}`}</section><section class="card"><h2>${tr("ui.124cb570aa57")}</h2><label>${tr("ui.27256a319fdd")}<br><select id="uiLang"><option value="de">${tr("ui.audit.language.german")}</option><option value="en">${tr("ui.audit.language.english")}</option></select></label><div id="levelToggleBox" class="feedback" style="margin:10px 0;padding:12px"><b style="display:block;margin-bottom:4px">🎯 ${tr("ui.763a09ecb972")}</b><p class="muted" style="font-size:12px;margin:0 0 8px">${tr("ui.6375fd16ad10")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${ALL_LEVELS.map(lv=>{const on=enabledLevelsMap()[lv];return `<button type="button" class="btn ${on?'':'secondary'}" style="min-height:44px;padding:5px 10px;font-size:12.5px" data-toggle-level="${lv}" aria-pressed="${on}">${esc(levelWithJlpt(lv))}</button>`}).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn ${!isAllLevelsEnabled()&&enabledLevelList().join(',')==='A1,A2'?'':'secondary'}" style="min-height:44px;padding:4px 10px;font-size:12px" data-level-preset="a1a2">🌱 ${tr("ui.2b4180907b44")}</button><button type="button" class="btn ${isAllLevelsEnabled()?'':'secondary'}" style="min-height:44px;padding:4px 10px;font-size:12px" data-level-preset="all">🌐 ${tr("ui.e4ccc3ecd84e")}</button></div></div><label><input id="romaji" type="checkbox" ${state.romaji?'checked':''}> ${tr("ui.1c33deccb31d")}</label><label>${tr("ui.41014317ae3c")}<br><select id="difficulty"><option value="easy">${tr("ui.c174339b8260")}</option><option value="normal">${tr("ui.f89aa11fd40b")}</option><option value="hard">${tr("ui.69ea67403ed7")}</option></select></label><label><input id="adaptiveDiff" type="checkbox" ${state.adaptiveDifficulty!==false?'checked':''}> ${tr("ui.ceffac8a6547")}</label><label>${tr("ui.52fdbf1ff781")}<br><select id="dailyGoal"><option value="10">${tr("ui.d69354d6f4a7")}</option><option value="20">${tr("ui.e50cbc45faab")}</option><option value="30">${tr("ui.f749c388dd1e")}</option><option value="50">${tr("ui.5b9d4b5694e2")}</option></select></label><label>${tr("ui.ce41b3a12d65")}<br><select id="mode"><option value="mixed">${tr("ui.2392c5d371a8")}</option><option value="normal">${tr("ui.ae353dc83852")}</option><option value="reverse">${tr("ui.c34b3d23abf7")}</option><option value="listening">${tr("ui.09d7728d0846")}</option></select></label><label>${tr("ui.3daa2660c9a9")}<br><select id="speed"><option value="0.7">${tr("ui.0eb8bdd30979")}</option><option value="0.85">${tr("ui.77f8b7ff15ca")}</option><option value="1">${tr("ui.58b8f2d5e932")}</option></select></label><label>${tr("ui.1553412fa62c")}<br><select id="voice"><option value="">${tr("ui.2cb2dd4ef396")}</option>${vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label><p class="muted" id="speechStatus">${esc(speechStatus())}</p><button id="speechTest" class="btn secondary wide">${tr("ui.ff03f4e7f387")}</button><label><input id="dark" type="checkbox" ${state.dark?'checked':''}> ${tr("ui.audit.darkMode")}</label><label><input id="highContrast" type="checkbox" ${state.highContrast?'checked':''}> ${tr("ui.cc83406c5831")}</label><label><input id="imeSetting" type="checkbox" ${state.imeEnabled?'checked':''}> ${tr("ui.6e89c83171a0")}</label><label><input id="soundFx" type="checkbox" ${state.soundFx!==false?'checked':''}> ${tr("ui.196febee7732")}</label><label><input id="haptics" type="checkbox" ${state.haptics!==false?'checked':''}> ${tr("ui.ad14cfeea45c")}</label><label><input id="autoNext" type="checkbox" ${state.autoNext?'checked':''}> ${tr("ui.2addd122eea5")}</label><label>${tr("ui.4c85934adc48")}<br><select id="colorTheme">${availableColorThemes().map(t=>`<option value="${t.id}">${t.ico} ${esc(t.name)} (${esc(t.sub)})</option>`).join('')}</select></label><div id="themeSwatches" class="theme-grid">${availableColorThemes().map(t=>{const act=(state.colorTheme||'sakura')===t.id;return `<button type="button" class="theme-chip${act?' active':''}" data-pick-theme="${t.id}" aria-pressed="${act}"><span class="theme-dots"><span class="theme-dot" style="background:${t.c1}"></span><span class="theme-dot" style="background:${t.c2}"></span></span><span style="min-width:0;overflow:hidden"><b style="display:block;font-size:13px;line-height:1.15">${t.ico} ${esc(t.name)}</b><small class="muted" style="font-size:11px;display:block">${esc(t.sub)}</small></span></button>`}).join('')}</div><label>${tr("ui.0f660c8b75b7")}</label>${(()=>{const curId=APP_ICON_PRESETS.some(x=>x.id===state.appIcon)?state.appIcon:'default',curHex=/^#[0-9a-f]{6}$/i.test(state.appIconColor||'')?state.appIconColor.toLowerCase():'#f6bfca',curP=APP_ICON_PRESETS.find(x=>x.id===curId)||APP_ICON_PRESETS[0],curName=isEn()?curP.nameEn:curP.nameDe;return `<div class="icon-preview-row"><div id="appIconPreview" class="icon-preview-box">${buildAppIconSvg(curId,curHex,'prev')}</div><div style="flex:1;min-width:0"><b id="appIconName" style="display:block;font-size:14px">${esc(curName)}</b><button id="downloadAppIcon" type="button" class="btn secondary" style="min-height:44px;padding:6px 12px;font-size:13px;margin-top:6px">${tr("ui.a4355e2a8c1d")}</button></div></div><div id="iconSwatches" class="theme-grid">${APP_ICON_PRESETS.map(p=>{const act=curId===p.id,pn=isEn()?p.nameEn:p.nameDe,ps=isEn()?p.subEn:p.subDe;return `<button type="button" class="theme-chip${act?' active':''}" data-pick-icon="${p.id}" aria-pressed="${act}"><span class="icon-chip-ico">${buildAppIconSvg(p.id,curHex,'sw_'+p.id)}</span><span style="min-width:0;overflow:hidden"><b style="display:block;font-size:13px;line-height:1.15">${esc(pn)}</b><small class="muted" style="font-size:11px;display:block">${esc(ps)}</small></span></button>`}).join('')}</div><div class="icon-color-row"><input id="appIconColor" type="color" value="${curHex}" aria-label="${tr("ui.575d22b1aaad")}"><input id="appIconHex" type="text" maxlength="7" value="${curHex}" aria-label="${tr("ui.a3c1b603e1bb")}"></div><div id="appIconCustomHint" class="feedback" style="margin:6px 0 8px;padding:9px 11px;font-size:12px;${curId==='custom'?'':'display:none'}">${tr("ui.740c9f5d5e26")}</div><p class="muted" style="font-size:12px;margin:0 0 10px">${tr("ui.0f31b3321cb7")}</p>`})()}<label>${tr("ui.f9786159c56a")}<br><select id="seasonFx"><option value="auto">${tr("ui.2b1c2ddf124b")}</option><option value="spring">${tr("ui.f2d82aee6315")}</option><option value="summer">${tr("ui.727e85f7252d")}</option><option value="autumn">${tr("ui.65fa2d3e40bd")}</option><option value="winter">${tr("ui.21893df710bc")}</option><option value="off">${tr("ui.7c5743ed49a2")}</option></select></label><label>${tr("ui.fe42dd3b2369")}<br><select id="fontScale"><option value="1">${tr("ui.audit.font.normal")}</option><option value="1.15">${tr("ui.f6063e3d86f3")}</option><option value="1.3">${tr("ui.95d91a2a19dd")}</option></select></label><label><input id="kanjiHelp" type="checkbox" ${state.kanjiHelp?'checked':''}> ${tr("ui.e284f9467ed4")}</label></section><section class="card"><h2>${tr("ui.c0d2f7a0b011")}</h2><div class="feedback" style="font-size:13px"><b>${tr("ui.d82e53923e34")}</b> ${idbAvailable?tr("ui.3462c50015b9"):tr("ui.62638b587ea3")}<br><b>${tr("ui.092de8776c76")}</b> ${esc(spTxt)}<br><span id="backupStatus"><b>${tr("ui.20e8bc4ba57b")}</b> ${esc(formatBackupDate(state.lastBackupAt))}</span><br><span id="manualBackupStatus"><b>${tr("ui.d12cbb866f4b")}</b> ${esc(formatBackupDate(state.lastManualBackupAt))}</span></div><label>${tr("ui.66dc0455eb80")}<br><select id="backupRemindDays"><option value="7">${tr("ui.8db9058f127d")}</option><option value="14">${tr("ui.9723a4e3532c")}</option><option value="30">${tr("ui.caf0702f9a64")}</option><option value="0">${tr("ui.7c5743ed49a2")}</option></select></label><label><input id="autoBackup" type="checkbox" ${state.autoBackupOnLeave===true?'checked':''}> ${tr("ui.911ef12d5999")}</label><p class="muted" style="font-size:12px">${tr("ui.e875f08fad95")}</p><button class="btn wide" id="export">${tr("ui.c5efa6b248d8")}</button><button class="btn secondary wide" id="restoreSnap" style="margin-top:10px">${tr("ui.921e410129c9")}</button><label class="btn secondary wide" style="margin-top:10px">${tr("ui.44c886c2fc0b")}<input id="import" type="file" accept=".json,application/json" style="display:none"></label><div class="row" style="gap:8px;margin-top:12px;align-items:center">            <input id="icsTime" type="time" value="19:00" aria-label="${tr("ui.5ea743be5673")}" style="padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"><button class="btn secondary" id="icsDownload" style="flex:1">${tr("ui.29da46ca209e")}</button></div><div id="transferBox" class="feedback" style="margin-top:14px;padding:12px"><h3 style="margin:0 0 6px">${tr("ui.9b057bd2a9dc")}</h3><p class="muted" style="font-size:12px;margin:0 0 8px">${tr("ui.31e901ac75b5")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><button type="button" class="btn ${transferMode==='words'?'':'secondary'}" style="min-height:44px;padding:4px 10px;font-size:12px" data-tr-mode="words">${tr("ui.4001c2dca437")}</button><button type="button" class="btn ${transferMode==='full'?'':'secondary'}" style="min-height:44px;padding:4px 10px;font-size:12px" data-tr-mode="full">${tr("ui.008daab714c1")}</button></div>${transferMode==='full'?`<p class="muted" style="font-size:11.5px;margin:0 0 8px">${tr("ui.3835969a9ee9")}</p>`:`<p class="muted" style="font-size:11.5px;margin:0 0 8px">    ${tr("ui.b6cfea480762")}</p>`}<button type="button" id="trGen" class="btn secondary wide">${tr("ui.57b359fdf3b4")}</button>${lastTransferCode?`<textarea id="trOut" readonly rows="3" style="width:100%;margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:16px;font-family:monospace">${esc(lastTransferCode)}</textarea><button type="button" id="trCopy" class="btn secondary wide" style="margin-top:6px;min-height:44px">${tr("ui.60a19c28f043")}</button>${(()=>{const qm=buildQrMatrix(lastTransferCode);return qm?`<div class="qr-box" style="margin-top:8px"><div class="qr-wrap">${renderQrSvg(lastTransferCode,164)}</div></div>`:`<p class="muted" style="font-size:11.5px;margin:6px 0 0">${tr("ui.ddf082d6ec71")}</p>`})()}`:''}<div class="row" style="gap:6px;margin-top:10px"><input id="trIn" type="text" placeholder="NH1:…" style="flex:1;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:16px"><button type="button" id="trImp" class="btn" style="min-height:44px;padding:6px 12px">${tr("ui.b1bfa0615b5c")}</button></div></div><p style="margin-top:14px"><button class="btn danger wide" id="reset">${tr("ui.3c1c981fc2a7")}</button></p></section>`;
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
      if (writingFilter && !isLevelEnabled(writingFilter)) writingFilter = '';
      if (dictLevel && !isLevelEnabled(dictLevel)) dictLevel = '';
      if (memLevel && !isLevelEnabled(memLevel)) memLevel = '';
      if (sentenceLevel && !isLevelEnabled(sentenceLevel)) sentenceLevel = '';
      invalidateVocabCaches()
    };
    view.querySelectorAll('[data-toggle-level]').forEach(b => b.onclick = () => {
      const lv = b.dataset.toggleLevel,
        m = {
          ...enabledLevelsMap()
        };
      if (m[lv] && ALL_LEVELS.filter(x => m[x]).length <= 1) {
        showEePop(tr("ui.47d83786a93c"), 1800);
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
      showEePop(tr("ui.9af4607a2841"), 1600)
    };
    if ($('#trImp')) $('#trImp').onclick = async () => {
      try {
        const p = decodeTransferPayload($('#trIn').value);
        const res = await applyTransferPayload(p);
        notifyUser(tr("ui.42f9dcab33b7", [res.addedW, res.addedD], [res.addedW, res.addedD]))
      } catch (err) {
        notifyUser(tr("ui.cb793bf5a188") + err.message)
      }
    };
    $('#restoreSnap').onclick = async () => {
      try {
        const snap = await idbGet(BACKUP_SNAP_KEY);
        if (!snap) {
          notifyUser(tr("ui.04326dd6456d"));
          return
        }
        if (!(await openConfirmModal(tr("ui.12dbe9111a07")))) return;
        await applyImportedData(snap);
        notifyUser(tr("ui.0fe4428883dd"))
      } catch (err) {
        notifyUser(tr("ui.98d268c6ae1a") + err.message)
      }
    };
    $('#import').onchange = async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        if (file.size > IMPORT_LIMITS.bytes) throw Error(tr("ui.64a22389e333"));
        const data = JSON.parse(await file.text());
        await applyImportedData(data);
        notifyUser(tr("ui.b7406d07ded1"))
      } catch (err) {
        notifyUser(tr("ui.14055632cda6") + err.message)
      } finally {
        e.target.value = ''
      }
    };
    $('#reset').onclick = async () => {
      if (await openConfirmModal(tr("ui.374a2b7be91f"), { danger: true })) {
        resetActiveViews();
        lastTransferCode = '';
        deckShareCode = '';
        deckShareName = '';
        topicQuery = '';
        dictQuery = '';
        dictLevel = '';
        ovQuery = '';
        gamesFilterQuery = '';
        moreFilterQuery = '';
        practiceFilterQuery = '';
        grammarQuery = '';
        travelQuery = '';
        readingQuery = '';
        dialogQuery = '';
        kanjiFamQuery = '';
        kanjiFamSelected = '';
        levelFilter = '';
        memLevel = '';
        sentenceLevel = '';
        dialogFilter = '';
        readingFilter = '';
        writingFilter = '';
        customDeckFilter = '';
        state = structuredClone(defaults);
        state.startDate = today();
        dirtySinceBackup = false;
        invalidateVocabCaches();
        await persistStateSnapshot(state, false, false, true);
        render()
      }
    }
  }
function start(unit){const enIdx=enabledItemIndices(unit);const base=enIdx.length?enIdx:unit.items.map((_,i)=>i);let missing=base.filter(i=>!(state.done[unit.id]||[]).includes(unit.items[i][0]));let pool=missing.length?missing:base;session={unit,indices:rand(pool).slice(0,5),pos:0,score:0,selected:null,review:false,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}function startReview(){const keys=dueKeys();const lim=Number(state.catchupLimit)||0;const picked=rand(keys).slice(0,lim>0?lim:10);session={pairs:picked.map(findItem).filter(Boolean),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}
function quiz(){if(!session)return;let s=session,len=s.review?s.pairs.length:s.indices.length;if(s.pos>=len){if(s.score===len&&len>0&&!s._eeFired){s._eeFired=true;triggerConfetti('gold');unlockEasterEgg('perfect',tr("ui.d7db31b774dd"))}view.innerHTML=`<section class="card hero" style="text-align:center"><div style="font-size:55px">🎉</div><h2>${tr("ui.05ea14caca21")}</h2><p><b>${s.score}/${len}</b> ${tr("ui.2d8fc815c050")}</p><p>+${s.score*10} ${tr("ui.8597aa0515d9")}</p><button id="finish" class="btn wide">${tr("ui.7ee251af5006")}</button></section>`;$('#finish').onclick=()=>{session=null;tab='home';render()};return}const unit=s.review?s.pairs[s.pos].unit:s.unit,idx=s.review?s.pairs[s.pos].index:s.indices[s.pos],item=unit.items[idx],key=itemId(unit,idx),mDe=wordMeaning(unit,idx),mRom=wordRomaji(unit,idx);let isScript=unit.id==='hira'||unit.id==='kata';let prompt=s.mode==='reverse'?mDe:item[0],answer=s.mode==='reverse'?item[0]:mDe;let effDiff=effectiveDifficulty(key);if(!s.options){const pool=[...new Set(unit.items.map((it,ix)=>s.mode==='reverse'?it[0]:wordMeaning(unit,ix)).filter(x=>x!==answer))];const twin=s.review&&s.pairs[s.pos]&&s.pairs[s.pos].twin;const need=(effDiff==='easy'?2:effDiff==='hard'?6:4)-1;const picks=[];if(twin&&twin!==answer)picks.push(twin);for(const x of rand(pool)){if(picks.length>=need)break;if(!picks.includes(x))picks.push(x)}s.options=rand([answer,...picks])}let correct=s.selected===answer,diffLabel=effDiff==='easy'?tr("ui.51ad3b63f7af"):effDiff==='hard'?tr("ui.f997afcd071c"):tr("ui.58b8f2d5e932");view.innerHTML=`<section class="card"><div class="row"><span class="pill">${unit.icon} ${esc(unitTitle(unit))}${state.adaptiveDifficulty!==false?' · '+tr("ui.fb3a27d328a8")+': '+diffLabel:''}</span><span class="muted">${tr("ui.290fd74beffe")} ${s.pos+1}/${len}</span></div>${progress(s.pos,len)}<div class="question">${s.mode==='listening'?'🎧':esc(prompt)}</div><div style="text-align:center;margin-top:8px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">${s.mode==='reverse'&&s.selected===null?'':`<button id="speak" type="button" class="btn secondary">${tr("ui.ddf514d231f1")}</button>`}<button id="quizBm" type="button" class="btn secondary" aria-label="${tr("ui.d284d8ede14f")}" aria-pressed="${isBookmarked(key)}">${isBookmarked(key)?tr("ui.58f46b238007"):tr("ui.3ce1000afc26")}</button></div><div class="reading">${s.mode==='normal'&&state.romaji&&!isScript?esc(mRom):'&nbsp;'}</div>${kanjiWordHelp(unit,idx)}<p class="muted" style="text-align:center">${s.mode==='listening'?tr("ui.5f0ed2f0143b"):s.mode==='reverse'?tr("ui.9c0153e1883a"):isScript?tr("ui.83880774fd51"):tr("ui.5d4c05f1cad9")}</p><div class="answers">${s.options.map((opt,i)=>`<button class="answer ${s.selected!==null?(opt===answer?'correct':opt===s.selected?'wrong':''):''}" data-answer="${i}" ${s.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${s.selected!==null?`<div class="feedback" role="status"><div class="row" style="align-items:flex-start;gap:8px"><div>${correct?tr("ui.46d4842a80c4"):tr("ui.b039a5cdb932")+esc(answer)}<br><small>${esc(item[0])} · ${esc(mRom)}</small></div><button id="quizEdit" type="button" class="btn secondary" style="min-height:44px;padding:4px 10px;font-size:12px" aria-label="${tr("ui.10885ef98850")}">${tr("ui.6462ca9b2fa0")}</button></div></div>${exampleHtml(unit,idx)}<button class="btn wide" id="next">${s.pos===len-1?tr("ui.d5ce23372311"):tr("ui.db6316e9f815")}</button>`:''}<button class="btn secondary wide" id="quit" style="margin-top:12px">${tr("ui.8dd2fb7c0964")}</button></section>`;if($('#speak'))$('#speak').onclick=()=>speakJapanese(item[0]);if($('#quizBm'))$('#quizBm').onclick=()=>{toggleBookmark(key);quiz()};if($('#quizEdit'))$('#quizEdit').onclick=()=>openVocabEditModal(key,()=>{s.options=null;quiz()});view.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(s.selected!==null)return;s.selected=s.options[Number(b.dataset.answer)];const ok=s.selected===answer;state.total++;if(ok){state.correct++;state.xp+=10;s.score++;if(!state.done[unit.id])state.done[unit.id]=[];if(!state.done[unit.id].includes(item[0]))state.done[unit.id].push(item[0]);if(state.miss[key]){state.miss[key]--;if(!state.miss[key])delete state.miss[key]}}else{state.miss[key]=(state.miss[key]||0)+1;const matchIdx=unit.items.findIndex((it,ix)=>ix!==idx&&(s.mode==='reverse'?it[0]===s.selected:wordMeaning(unit,ix)===s.selected));if(matchIdx>=0){const wk=itemId(unit,matchIdx),ck=[key,wk].sort().join('|');state.confusions=state.confusions||{};if(Object.keys(state.confusions).length<200||state.confusions[ck])state.confusions[ck]=(state.confusions[ck]||0)+1}}scheduleReview(key,ok);pushRecentResult(ok);recordActivity('answers',1,ok?10:0);playFeedback(ok);streak();save();quiz();scheduleAutoNext(ok,'#next')});if(s.selected!==null)$('#next').onclick=()=>{s.pos++;s.selected=null;s.options=null;if(state.mode==='mixed')s.mode=['normal','reverse','listening'][Math.floor(Math.random()*3)];quiz()};$('#quit').onclick=()=>{session=null;render()}}
function localSpeechVoice(lang){
 if(!('speechSynthesis' in window))return null;
 const wanted=String(lang||'').toLowerCase().split(/[-_]/)[0];
 const voices=window.speechSynthesis.getVoices().filter(v=>v.localService===true&&String(v.lang||'').toLowerCase().split(/[-_]/)[0]===wanted);
 if(wanted==='ja'&&state.voiceURI){
  const chosen=voices.find(v=>v.voiceURI===state.voiceURI);
  if(chosen)return chosen;
 }
 return voices[0]||null;
}
function jaVoices(){return('speechSynthesis' in window)?window.speechSynthesis.getVoices().filter(v=>v.localService===true&&/^ja([-_]|$)/i.test(v.lang)):[]}
function selectedJaVoice(){const vs=jaVoices();return(state.voiceURI&&vs.find(v=>v.voiceURI===state.voiceURI))||vs[0]||null}
function speechStatus(){if(!('speechSynthesis' in window))return tr("ui.5fb80e4513d1");const voice=selectedJaVoice();return voice?tr("ui.1542ed1d2126", [voice.name, voice.lang], [voice.name, voice.lang]):tr("ui.security.localVoiceUnavailable")}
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
let _localVoiceWarned=false;
function showLocalVoiceUnavailable(){
 if(typeof commuterRunning!=='undefined'&&commuterRunning&&typeof stopCommuter==='function')stopCommuter();
 if(_localVoiceWarned)return false;
 _localVoiceWarned=true;
 notifyUser(tr("ui.security.localVoiceUnavailable"),4200);
 return true;
}
function speakJapanese(text,rateOverride,onComplete){
 if(!('speechSynthesis' in window)){showLocalVoiceUnavailable();if(onComplete)onComplete();return false}
 const synth=window.speechSynthesis;
 function play(){const voice=selectedJaVoice();if(!voice){showLocalVoiceUnavailable();if(onComplete)onComplete();return false}const utter=new SpeechSynthesisUtterance(text);utter.lang='ja-JP';utter.rate=Number(rateOverride||state.speed)||0.85;utter.voice=voice;
 utter.onend=()=>{if(onComplete)onComplete()};
 utter.onerror=e=>{const code=e&&e.error||'unknown';if(code==='canceled'||code==='interrupted')return;if(code==='not-allowed'){notifyUser(tr("ui.5608f3db6d76"));return}if(code==='language-unavailable'||code==='voice-unavailable'){showLocalVoiceUnavailable();if(onComplete)onComplete();return}notifyUser(tr("ui.24f9a4573f06")+code+tr("ui.3059bfa85340"))};
 synth.cancel();if(synth.paused)synth.resume();synth.speak(utter)}
 if(synth.getVoices().length){play();return true}
 let finished=false;const once=()=>{if(finished)return;finished=true;synth.removeEventListener('voiceschanged',once);play()};
 synth.addEventListener('voiceschanged',once);setTimeout(once,1200);
 return true;
}
if('speechSynthesis' in window&&window.speechSynthesis.addEventListener){window.speechSynthesis.addEventListener('voiceschanged',()=>{if(tab!=='settings')return;const st=$('#speechStatus'),sel=$('#voice');if(st)st.textContent=speechStatus();if(sel){const vs=jaVoices();sel.innerHTML=`<option value="">${tr("ui.2cb2dd4ef396")}</option>`+vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('');sel.value=vs.some(v=>v.voiceURI===state.voiceURI)?state.voiceURI:''}})}
function openGlobalSearch(){
 const old=$('#globalSearchModal');if(old)closeManagedModal(old,false);
 const wrap=document.createElement('div');
 wrap.id='globalSearchModal';wrap.className='tut-bg';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',tr("ui.3bbbf5868bd8"));
 wrap.innerHTML=`<div class="tut-card gs-card"><div class="row" style="gap:8px;align-items:center;margin-bottom:8px"><h3 style="margin:0;font-size:16px">🔍 ${tr("ui.3cd4709c128f")}</h3><button id="gsClose" type="button" class="btn secondary" style="min-height:44px;padding:6px 11px" aria-label="${tr("ui.6922ceef62e5")}">✕</button></div><input id="globalSearchInput" class="cat-search" type="search" style="margin:0 0 10px" placeholder="${tr("ui.78110edabe8a")}"><div id="gsResults" class="gs-results"></div></div>`;
 document.body.appendChild(wrap);
 const close=()=>closeManagedModal(wrap);
 const navTo=(dest,unitObj=null,isPrac=false)=>{close();resetActiveViews(unitObj);if(isPrac&&typeof trackPracticeRecent==='function')trackPracticeRecent(dest);tab=dest;render()};
 const moreTools=[
  {id:'dict',ico:'🔎',title:tr("ui.b332f8d2c46b"),sub:tr("ui.ef26c75f4867", [fmtNum(totalItems())])},
  {id:'conjugator',ico:'🔄',title:tr("ui.4ec52bfd172b"),sub:tr("ui.d4e4179502ea")},
  {id:'travelGuide',ico:'🧭',title:tr("ui.729d1ee5e7b1"),sub:tr("ui.38166efd0c4f")},
  {id:'exams',ico:'🎯',title:tr("ui.67df164e43f7"),sub:tr("ui.7f54ae1baebf")},
  {id:'roadmap',ico:'🗺️',title:tr("ui.4ed415c01f42"),sub:tr("ui.bdd3827a1622")},
  {id:'kanjiFam',ico:'漢',title:tr("ui.70bba5c4ff4e"),sub:tr("ui.c89024c52ae4")},
  {id:'kanjiRadicals',ico:'🧱',title:tr("ui.3b8475df8601"),sub:tr("ui.721099c96708")},
  {id:'custom',ico:'📝',title:tr("ui.12dbaf4a9cc2"),sub:tr("ui.261fbce72ec3")},
  {id:'simulators',ico:'🏪',title:tr("ui.30eb21cdeceb"),sub:tr("ui.d892fbd233ea")},
  {id:'textReader',ico:'📄',title:tr("ui.c93835db6b7e"),sub:tr("ui.9ead0267103f")},
  {id:'speechCheck',ico:'🎤',title:tr("ui.6a194b85485b"),sub:tr("ui.486bc4bbe688")},
  {id:'blitz',ico:'⚡',title:tr("ui.40e7fbde5ba4"),sub:tr("ui.e7e2c0b3b9e1")},
  {id:'flashcards',ico:'🃏',title:tr("ui.b897887cc128"),sub:tr("ui.da039983ad30")},
  {id:'srsCloze',ico:'🧩',title:tr("ui.05793ae2b7f8"),sub:tr("ui.748d7f3d75c6")},
  {id:'journal',ico:'📝',title:tr("ui.f8a8f830d27d"),sub:tr("ui.5273c2caca11")},
  {id:'mediaHub',ico:'📺',title:tr("ui.3fb538340b5a"),sub:tr("ui.9e1413e1551d")},
  {id:'overrides',ico:'✏️',title:tr("ui.81254b3e1314"),sub:tr("ui.3b242f7277a0")},
  {id:'report',ico:'📄',title:tr("ui.5a7a7ce8ba3e"),sub:tr("ui.876e67b3d80e")},
  {id:'settings',ico:'⚙️',title:tr("ui.769b22aa6a34"),sub:tr("ui.76eabafe4ff3")}
 ];
 const resBox=wrap.querySelector('#gsResults');
 const renderRes=rawQ=>{
  const q=String(rawQ||'').trim().toLowerCase();
  const pTools=typeof getPracticeToolsMeta==='function'?getPracticeToolsMeta():[];
  const pSet=new Set(pTools.map(t=>t.id));
  if(!q){
   const rec=(Array.isArray(state.practiceRecent)?state.practiceRecent:[]).map(id=>pTools.find(t=>t.id===id)).filter(Boolean);
   resBox.innerHTML=`${rec.length?`<div class="gs-sec">🕒 ${tr("ui.e2ca802d5f3e")}</div><div class="quick-chips" style="margin-bottom:10px">${rec.map(t=>`<button type="button" class="quick-chip" data-gs-tab="${t.id}">${t.ico} ${esc(t.title.split(' (')[0])}</button>`).join('')}</div>`:''}<div class="gs-sec">⚡ ${tr("ui.fc52e971ed09")}</div><div class="quick-chips"><button type="button" class="quick-chip" id="gsStartMix">🎯 ${tr("ui.98bcc49c7933")}</button><button type="button" class="quick-chip" data-gs-tab="dict">🔎 ${tr("ui.091126165664")}</button><button type="button" class="quick-chip" data-gs-tab="conjugator">🔄 ${tr("ui.b7c160847b82")}</button><button type="button" class="quick-chip" data-gs-tab="travelGuide">🧭 ${tr("ui.641202929ed6")}</button><button type="button" class="quick-chip" data-gs-tab="games">🎮 ${tr("ui.5ea03b2a6cb7")}</button></div><p class="muted" style="font-size:12px;margin:12px 0 0">${tr("ui.97c9316bca8d")}</p>`;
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
   if(hitTools.length)html.push(`<div class="gs-sec">🛠️ ${tr("ui.10c23eb2a4ec")}</div>`+hitTools.map(t=>`<button type="button" class="gs-item" data-gs-tab="${t.id}"><span class="gs-ico">${t.ico}</span><span class="gs-body"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span></button>`).join(''));
   if(hitUnits.length)html.push(`<div class="gs-sec">📚 ${tr("ui.e87d20dece0d")}</div>`+hitUnits.map(u=>`<button type="button" class="gs-item" data-gs-unit="${esc(u.id)}"><span class="gs-ico">${u.icon||'📘'}</span><span class="gs-body"><b>${esc(unitTitle(u))}</b><small>${esc(unitDesc(u))}</small></span></button>`).join(''));
   if(hitGrammar.length)html.push(`<div class="gs-sec">🧩 ${tr("ui.35ac60c18227")}</div>`+hitGrammar.map(({g})=>`<button type="button" class="gs-item" data-gs-tab="grammar"><span class="gs-ico">🧩</span><span class="gs-body"><b>${esc(g[0])}</b><small lang="ja">${esc(g[2])}</small></span></button>`).join(''));
   if(hitWords.length)html.push(`<div class="gs-sec">🗣️ ${tr("ui.d0164ee9d2d1")}</div>`+hitWords.map(w=>{const bm=isBookmarked(w.key);return `<div class="gs-word-row"><button type="button" class="gs-item" data-gs-unit="${esc(w.u.id)}"><span class="gs-body"><b lang="ja">${esc(w.jp)}</b> <small class="muted">${esc(w.rm)}</small><br><small>${esc(w.mn)} · ${esc(unitTitle(w.u))}</small></span></button><button type="button" class="gs-act" data-gs-speak="${esc(w.jp)}" aria-label="${tr("ui.3ac57d7532e8")}">🔊</button><button type="button" class="gs-act" data-gs-bm="${esc(w.key)}" aria-pressed="${bm}" aria-label="${tr("ui.898469660e81")}">${bm?'⭐':'☆'}</button></div>`}).join(''));
   resBox.innerHTML=html.length?html.join(''):`<div class="empty" style="padding:18px 8px">${tr("ui.e3597f0389a8")} ${fmtQuote(esc(rawQ))}</div>`;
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
$('#theme').onclick=()=>{state.dark=!state.dark;save();render()};if($('#openSearch'))$('#openSearch').onclick=()=>openGlobalSearch();if($('#langToggle'))$('#langToggle').onclick=()=>toggleUiLang();if($('#openTutorial'))$('#openTutorial').onclick=()=>openTutorial(0);document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{resetActiveViews();lastHubTab=b.dataset.tab;tab=b.dataset.tab;render();window.scrollTo(0,0)});view.addEventListener('click',e=>{const hb=e.target.closest('[data-hub-back]');if(hb){if(!hb.onclick){tab=hb.dataset.hubBack;render()}return}const l=e.target.closest('[data-level]'),p=e.target.closest('[data-practice]');if(l){levelFilter=l.dataset.level;render()}else if(p)practiceLevel(p.dataset.practice)});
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
document.addEventListener('keydown',e=>{if(document.querySelector('[aria-modal="true"]'))return;const ae=document.activeElement,tag=(ae&&ae.tagName)||'';if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openGlobalSearch();return}if(['INPUT','TEXTAREA','SELECT'].includes(tag)||(ae&&ae.isContentEditable))return;const isInteractive=!!(ae&&(tag==='BUTTON'||tag==='A'||tag==='SUMMARY'||(typeof ae.matches==='function'&&ae.matches('button,a[href],summary,[role="button"],[role="tab"],[role="link"],[role="checkbox"],[role="switch"]'))));if(e.key==='/'){e.preventDefault();openGlobalSearch();return}if(e.key===_KONAMI[_konamiPos]||e.key.toLowerCase()===_KONAMI[_konamiPos]){_konamiPos++;if(_konamiPos===_KONAMI.length){_konamiPos=0;state.neonUnlocked=true;state.colorTheme='neon';unlockEasterEgg('neon',tr("ui.16d1a97a99c0"));triggerConfetti('firework');render()}}else{_konamiPos=0}if(gameState&&gameState.kind==='snake'&&!gameState.over){if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();snakeSetDir(0,-1);return}if(e.key==='ArrowDown'||e.key==='s'||e.key==='S'){e.preventDefault();snakeSetDir(0,1);return}if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){e.preventDefault();snakeSetDir(-1,0);return}if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){e.preventDefault();snakeSetDir(1,0);return}if(e.code==='Space'&&!isInteractive){e.preventDefault();gameState.paused=!gameState.paused;renderSnake();return}}if(/^[1-6]$/.test(e.key)){const btns=[...view.querySelectorAll('.answer:not([disabled])')];const b=btns[Number(e.key)-1];if(b){e.preventDefault();b.click()}}else if(e.code==='Space'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!isInteractive){const sp=view.querySelector('#speak,#cardSpeak,#lcPlay,#examAudio,#readingSpeak,#drillSpeak,#cvSpeak');if(sp){e.preventDefault();sp.click()}}else if(e.key==='Enter'&&!isInteractive){const nx=view.querySelector('#next,#drillNext,#mixNext,#lcNext,#examNext');if(nx&&!nx.disabled){e.preventDefault();nx.click()}}else if(e.key==='Escape'){const ex=view.querySelector('#quit,#drillExit,#mixExit,#lcExit,#kqExit,#cqExit,#examAbort');if(ex){e.preventDefault();ex.click()}}});
async function initApp(){
 let loadFailed=false,snapshotRecovered=false;
 try{
  const stored=await idbReadState();
  storageRevision=stored.revision;
  if(stored.state&&typeof stored.state==='object'&&!Array.isArray(stored.state)){
   state={...structuredClone(defaults),...structuredClone(stored.state)};
   normalizeStreakFreezeState(state,stored.state);
  }else{
   const snapshot=await idbGet(BACKUP_SNAP_KEY);
   if(snapshot&&typeof snapshot==='object'&&!Array.isArray(snapshot)){
    state={...structuredClone(defaults),...structuredClone(snapshot)};
    normalizeStreakFreezeState(state,snapshot);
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
    normalizeStreakFreezeState(state,snapshot);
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
 if(location.hash&&location.hash.startsWith('#transfer=NH1:')){try{const rawCode=decodeURIComponent(location.hash.slice(10));const p=decodeTransferPayload(rawCode);if(await openConfirmModal(tr("ui.0469a812f08d")))await applyTransferPayload(p)}catch(err){notifyUser(tr("ui.cb793bf5a188")+err.message)}try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
 const _holInit=todayJpHoliday();if(_holInit&&state.holidayAppliedDay!==today()){if(!state.colorTheme||!state.colorTheme.startsWith('hol-')){state.preHolidayTheme=isValidUserTheme(state.colorTheme)?state.colorTheme:'sakura'}state.colorTheme=_holInit.id;state.holidayAppliedDay=today();save()}
 selectDailyRareSeasonFx();
 const _logoEl=document.querySelector('header .logo');if(_logoEl){_logoEl.style.cursor='pointer';_logoEl.onclick=()=>{const now=Date.now();window._lgTaps=(window._lgTaps||[]).filter(t=>now-t<2500);window._lgTaps.push(now);if(window._lgTaps.length>=5){window._lgTaps=[];showEePop(`🐱 <span>にゃー！${tr("ui.32d2f3af3322")}</span>`);triggerConfetti('sakura');unlockEasterEgg('maneki',tr("ui.0d93b45ae2bf"),25)}}}
 weekNumber();
 if(navigator.storage&&navigator.storage.persist){
  try{const ok=await navigator.storage.persist();storagePersisted=ok?'persisted':'standard'}catch{storagePersisted='unavailable'}
 }else{storagePersisted='unavailable'}
 const canSW='serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1');
 if(canSW){
  let swRefreshing=false,swUserTriggeredReload=false;
  const hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!swUserTriggeredReload||swRefreshing)return;swRefreshing=true;location.reload()});
  const promptSwUpdate=worker=>{
   showSwToast(tr("ui.30a6dc352659"),tr("ui.8446fb19d383"),()=>{
    swUserTriggeredReload=true;
    if(worker&&worker.state==='installed'){
     try{worker.postMessage({type:'SKIP_WAITING'})}catch{}
     setTimeout(()=>{if(!swRefreshing){swRefreshing=true;location.reload()}},300);
    }else if(!swRefreshing){swRefreshing=true;location.reload()}
   },0,true,true);
  };
  navigator.serviceWorker.register('./sw.js').then(reg=>{
   if(reg.waiting)promptSwUpdate(reg.waiting);
   reg.addEventListener('updatefound',()=>{
    const nw=reg.installing;if(!nw)return;
    nw.addEventListener('statechange',()=>{
     if(nw.state==='installed'){
      if(hadController||navigator.serviceWorker.controller)promptSwUpdate(reg.waiting||nw);
      else showSwToast(tr("ui.f5c43b60562c"),null,null,3500,true);
     }
    });
   });
  }).catch(()=>{});
 }
 initStorageChannel();
 render();
 if(loadFailed)notifyPersistenceBlocked(null,tr("ui.be435483859b"));
}
/*DEV_TEST_START*/
if(location.search.includes('test=1')&&(location.hostname==='localhost'||location.hostname==='127.0.0.1')){
 window.__NIHONGO_DEV__={
  getState:()=>state,save,render,syncSeasonFx,triggerConfetti,showEePop,showMoonRabbit,triggerRainbowArc,triggerEarthquake,unlockEasterEgg,openTutorial,toggleUiLang,setVocabOverride,
  getHolidays:()=>JP_HOLIDAYS,getThemes:()=>availableColorThemes(),getBaseThemes:()=>COLOR_THEMES,getRareList:()=>RARE_BG_FX.map(([id,key])=>[id,tr(key)]),
  setRareFx:v=>{if(!RARE_BG_FX.some(effect=>effect[0]===v))return;if(state.seasonFx==='off')state.seasonFx='auto';rareSeasonFx=v;state.rareSeasonDay=today();state.rareSeasonId=v;_lastSeason='';save();syncSeasonFx()},
  setHoliday:id=>{_devHolidayId=id||'';if(id){if(!state.colorTheme||!state.colorTheme.startsWith('hol-')){state.preHolidayTheme=isValidUserTheme(state.colorTheme)?state.colorTheme:'sakura'}state.colorTheme=id}else if(state.colorTheme&&state.colorTheme.startsWith('hol-')){const prev=state.preHolidayTheme;state.colorTheme=isValidUserTheme(prev)?prev:'sakura';state.preHolidayTheme=''}save();render()},
  setTheme:id=>{if(id==='neon')state.neonUnlocked=true;state.colorTheme=id;if(!String(id||'').startsWith('hol-'))state.preHolidayTheme='';if(id==='random')pickDailyRandomTheme();save();render()},
  setSeason:s=>{state.seasonFx=s;_lastSeason='';save();syncSeasonFx()},
  goTab:t=>{stopGames();stopKaraoke();tab=t;render()},
  markLearned:n=>{let added=0;for(const u of units){if(u.id==='hira'||u.id==='kata')continue;if(!state.done[u.id])state.done[u.id]=[];for(const it of u.items){if(added>=n)break;if(!state.done[u.id].includes(it[0])){state.done[u.id].push(it[0]);added++}}if(added>=n)break}save();render();return added},
  nextFact:()=>{factOffset=(factOffset+1)%VOCAB_FACTS.length;render()},
  openDictWord:w=>{window._lastDictMagic='';dictQuery=w;tab='dict';render()}
 };
 const s=document.createElement('script');s.src='./dev-test.js';document.head.appendChild(s);
}
/*DEV_TEST_END*/
initApp();
