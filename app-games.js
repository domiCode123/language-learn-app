'use strict';
// === Stufe 16 Paket 2: 4 Mini-Games & YouTube / YouTube Music Hub ===
let gameState=null,gameTimer=null;
function stopGames(){if(gameTimer){clearInterval(gameTimer);gameTimer=null}gameState=null}
function gameHighs(){state.gameHighs=Object.assign({shiritori:0,memory:0,fall:0,tf:0,match5:0,sakura:0,anagram:0,wordle:0,snake:0,scrabble:0,suchsel:0,wabe:0,conn:0,cross:0,sushi:0,bombe:0,audioMem:0,ladder:0},state.gameHighs||{});return state.gameHighs}
function _effectiveGamePool(){const gp=state.gamePool||'all';if(gp==='A1'&&!isLevelEnabled('A1'))return'all';if(gp==='A1A2'&&!isLevelEnabled('A1')&&!isLevelEnabled('A2'))return'all';if(gp==='B1'&&!isLevelEnabled('B1'))return'all';if(gp==='B2'&&!isLevelEnabled('B2'))return'all';return gp}
function matchesGamePool(u,i,lv){if(!isLevelEnabled(lv))return false;const gp=_effectiveGamePool();if(gp==='all')return true;if(gp==='learned')return(state.done[u.id]||[]).includes(u.items[i][0]);if(gp==='A1')return lv==='A1';if(gp==='A1A2')return lv==='A1'||lv==='A2';if(gp==='B1')return lv==='B1';if(gp==='B2')return lv==='B2';if(gp.startsWith('deck:')){const d=(state.customDecks||[]).find(x=>x.id===gp.slice(5));return !!d&&Array.isArray(d.keys)&&d.keys.includes(itemId(u,i))}return true}
function gamePoolCount(){let n=0;for(const u of units){if(u.id==='hira'||u.id==='kata')continue;for(let i=0;i<u.items.length;i++)if(matchesGamePool(u,i,wordLevel(u,i)))n++}return n}
function kanaWordPool(lvl='',ignoreGamePool=false){
 const out=[];
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  for(let i=0;i<u.items.length;i++){
   const lv=wordLevel(u,i);
   if(lvl&&lv!==lvl)continue;
   if(!ignoreGamePool&&!isLevelEnabled(lv))continue;
   if(!lvl&&!ignoreGamePool&&!matchesGamePool(u,i,lv))continue;
   const it=u.items[i];
   out.push({jp:it[0],de:wordMeaning(u,i),rom:wordRomaji(u,i),lvl:lv,surf:lv==='B2'?b2KanjiSurface(it):it[0]});
  }
 }
 if(!lvl&&!ignoreGamePool&&out.length<6)return kanaWordPool('',true);
 return out;
}
const _SMALL_KANA={'ゃ':'や','ゅ':'ゆ','ょ':'よ','ぁ':'あ','ぃ':'い','ぅ':'う','ぇ':'え','ぉ':'お','っ':'つ','ゎ':'わ'};
function toHiraChar(ch){
 if(!ch)return'';
 const c=ch.charCodeAt(0);
 const h=(c>=0x30A1&&c<=0x30F6)?String.fromCharCode(c-0x60):ch;
 return _SMALL_KANA[h]||h;
}
function cleanKanaForShiri(w){return String(w||'').replace(/[\s。、！？「」・.,!?()（）]/g,'')}
function shiriHead(w){const s=cleanKanaForShiri(w);return s?toHiraChar([...s][0]):''}
function shiriTail(w){
 const s=[...cleanKanaForShiri(w)];if(!s.length)return'';
 let last=s[s.length-1];
 if(last==='ー'&&s.length>1)last=s[s.length-2];
 return toHiraChar(last);
}
function buildShiriChoices(tail,used){
 const pool=kanaWordPool('').filter(w=>/^[ぁ-んァ-ヶー]{2,}$/.test(cleanKanaForShiri(w.jp))&&!used.has(w.jp));
 const matchOk=rand(pool.filter(w=>shiriHead(w.jp)===tail&&shiriTail(w.jp)!=='ん'));
 const trapN=rand(pool.filter(w=>shiriTail(w.jp)==='ん'));
 const wrong=rand(pool.filter(w=>shiriHead(w.jp)!==tail&&shiriTail(w.jp)!=='ん'));
 const picks=[...matchOk.slice(0,2)];
 if(trapN.length)picks.push(trapN[0]);
 for(const x of wrong){if(picks.length>=4)break;if(!picks.some(p=>p.jp===x.jp))picks.push(x)}
 for(const x of matchOk.slice(2)){if(picks.length>=4)break;if(!picks.some(p=>p.jp===x.jp))picks.push(x)}
 return rand(picks.slice(0,4));
}
function startShiritori(){
 stopGames();
 const pool=kanaWordPool('').filter(w=>/^[ぁ-んァ-ヶー]{2,6}$/.test(cleanKanaForShiri(w.jp))&&shiriTail(w.jp)!=='ん');
 const first=pool[Math.floor(Math.random()*pool.length)]||{jp:'りんご',de:'Apfel',rom:'ringo',lvl:'A1',surf:'りんご'};
 const used=new Set([first.jp]),tail=shiriTail(first.jp);
 gameState={kind:'shiritori',chain:[{who:'app',jp:first.jp,de:first.de}],tail,used,score:0,over:false,reason:'',choices:buildShiriChoices(tail,used)};
 renderShiritori();
}
function renderShiritori(){
 const g=gameState;if(!g||g.kind!=='shiritori')return;
 const hi=gameHighs().shiritori||0;
 if(g.over){
  if(!g.qd){g.qd=true;bumpDailyQuest('games',1);save()}view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero" style="text-align:center"><span class="pill">🔗 Shiritori (しりとり)</span><h2>Runde beendet!</h2><p>${esc(g.reason)}</p><div class="stats"><div class="stat"><strong>${g.score}</strong><small>Wörter</small></div><div class="stat"><strong>${hi}</strong><small>Bestwert</small></div><div class="stat"><strong>+${g.score*5}</strong><small>XP</small></div></div><div class="scn-log">${g.chain.slice(-6).map(m=>`<div class="scn-bubble${m.who==='me'?' user':''}"><b lang="ja">${esc(m.jp)}</b> <small class="muted">(${esc(m.de)})</small></div>`).join('')}</div><button id="shiriAgain" type="button" class="btn wide" style="margin-top:10px">Nochmal spielen</button><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
  $('#shiriAgain').onclick=startShiritori;
  $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
  return;
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🔗 Shiritori</h2><span class="pill">✅ ${g.score} · 🏆 ${hi}</span></div><p class="muted" style="margin:4px 0 8px">Wähle ein Wort, das mit <b lang="ja" style="font-size:16px">「${esc(g.tail)}」</b> beginnt – und vermeide Wörter auf <b lang="ja">「ん」</b>!</p><div class="scn-log">${g.chain.slice(-5).map(m=>`<div class="scn-bubble${m.who==='me'?' user':''}"><b lang="ja">${esc(m.jp)}</b> <small class="muted">(${esc(m.de)})</small></div>`).join('')}</div><div class="feedback" style="text-align:center">Nächste Silbe: <b lang="ja" style="font-size:26px">${esc(g.tail)}</b></div><div class="answers">${g.choices.map((c,i)=>`<button type="button" class="answer" data-shiri-idx="${i}"><span lang="ja" style="font-size:19px">${esc(c.jp)}</span><br><small class="muted">${esc(c.de)}</small></button>`).join('')}</div><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:10px">← Zu den Mini-Games</button></section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
 $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
 view.querySelectorAll('[data-shiri-idx]').forEach(b=>b.onclick=()=>{
  const pick=g.choices[Number(b.dataset.shiriIdx)];if(!pick)return;
  const h=shiriHead(pick.jp),t=shiriTail(pick.jp);
  if(h!==g.tail){
   g.over=true;g.reason=`„${pick.jp}“ beginnt mit 「${h}」 statt 「${g.tail}」.`;playFeedback(false);renderShiritori();return;
  }
  if(t==='ん'){
   g.over=true;g.chain.push({who:'me',jp:pick.jp,de:pick.de});g.reason=`„${pick.jp}“ endet auf 「ん」 – klassisches Shiritori-Aus!`;playFeedback(false);renderShiritori();return;
  }
  g.used.add(pick.jp);g.chain.push({who:'me',jp:pick.jp,de:pick.de});g.score++;
  state.xp+=5;recordActivity('answers',1,5);playFeedback(true);
  if(g.score>(gameHighs().shiritori||0))gameHighs().shiritori=g.score;
  streak();save();
  const replyPool=rand(kanaWordPool('').filter(w=>/^[ぁ-んァ-ヶー]{2,6}$/.test(cleanKanaForShiri(w.jp))&&!g.used.has(w.jp)&&shiriHead(w.jp)===t&&shiriTail(w.jp)!=='ん'));
  if(!replyPool.length){g.over=true;g.reason='Du hast mich geschlagen – mir fällt kein passendes Wort mehr ein!';renderShiritori();return}
  const rep=replyPool[0];g.used.add(rep.jp);g.chain.push({who:'app',jp:rep.jp,de:rep.de});g.tail=shiriTail(rep.jp);
  g.choices=buildShiriChoices(g.tail,g.used);
  renderShiritori();
 });
}
let memLevel='';
function startMemory(lvl){
 stopGames();
 if(typeof lvl==='string')memLevel=lvl;
 const pool=rand(kanaWordPool(memLevel)).slice(0,6);
 const cards=[];
 pool.forEach((w,pairId)=>{
  cards.push({id:pairId*2,pairId,lang:'ja',text:w.surf});
  cards.push({id:pairId*2+1,pairId,lang:'de',text:w.de});
 });
 gameState={kind:'memory',cards:rand(cards),open:[],matched:[],moves:0,lock:false};
 renderMemory();
}
function renderMemory(){
 const g=gameState;if(!g||g.kind!=='memory')return;
 const hi=gameHighs().memory||0;
 const lvBar=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${['','A1','A2','B1','B2'].map(l=>`<button type="button" class="btn ${memLevel===l?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-mem-lvl="${l}">${l||'Alle'}</button>`).join('')}</div>`;
 const done=g.matched.length===6;
 if(done&&!g.awarded){
  g.awarded=true;state.xp+=20;recordActivity('answers',6,20);bumpDailyQuest('games',1);
  if(!hi||g.moves<hi)gameHighs().memory=g.moves;
  streak();save();
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🃏 Vokabel-Memory</h2><span class="pill">Paare ${g.matched.length}/6 · Züge ${g.moves}</span></div>${lvBar}${done?`<div class="feedback" style="text-align:center"><b>🎉 Geschafft in ${g.moves} Zügen! +20 XP</b><br><small>Bestwert: ${gameHighs().memory} Züge</small></div><button id="memAgain" type="button" class="btn wide" style="margin-bottom:8px">Neues Memory</button>`:''}<div class="mem-grid">${g.cards.map((c,idx)=>{const isMatched=g.matched.includes(c.pairId),isOpen=isMatched||g.open.includes(idx);return `<button type="button" class="mem-card${isOpen?' open':''}${isMatched?' matched':''}" data-mem-idx="${idx}" ${isMatched||g.lock?'disabled':''} lang="${isOpen&&c.lang==='ja'?'ja':'de'}">${isOpen?esc(c.text):'🌸'}</button>`}).join('')}</div><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
 view.querySelectorAll('[data-mem-lvl]').forEach(b=>b.onclick=()=>startMemory(b.dataset.memLvl));
 $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
 if($('#memAgain'))$('#memAgain').onclick=()=>startMemory(memLevel);
 view.querySelectorAll('[data-mem-idx]').forEach(b=>b.onclick=()=>{
  if(g.lock)return;
  const idx=Number(b.dataset.memIdx);
  if(g.open.includes(idx)||g.matched.includes(g.cards[idx].pairId))return;
  g.open.push(idx);
  if(g.open.length<2){renderMemory();return}
  g.moves++;
  const [a,c]=g.open.map(i=>g.cards[i]);
  if(a.pairId===c.pairId){
   g.matched.push(a.pairId);g.open=[];playFeedback(true);renderMemory();
  }else{
   g.lock=true;playFeedback(false);renderMemory();
   setTimeout(()=>{if(gameState===g){g.open=[];g.lock=false;renderMemory()}},650);
  }
 });
}
function nextFallWave(g){
 const pool=rand((state.gamePool||'all')==='all'?kanaWordPool('A1').concat(kanaWordPool('A2')):kanaWordPool(''));
 const target=pool[0];
 const distractors=pool.slice(1).filter(w=>w.jp!==target.jp&&w.de!==target.de).slice(0,2);
 const chips=rand([target,...distractors]).map((w,lane)=>({jp:w.jp,de:w.de,ok:w.jp===target.jp,lane,y:2}));
 g.target=target;g.chips=chips;
 g.speed=Math.min(2.6,0.9+g.score*0.012);
}
function startFallGame(){
 stopGames();
 const g={kind:'fall',score:0,lives:3,speed:0.9,over:false,target:null,chips:[]};
 nextFallWave(g);gameState=g;renderFallGame();
 gameTimer=setInterval(()=>{
  if(gameState!==g||g.over){clearInterval(gameTimer);gameTimer=null;return}
  let missed=false;
  for(const ch of g.chips){ch.y+=g.speed;if(ch.ok&&ch.y>=84)missed=true}
  if(missed){
   g.lives--;playFeedback(false);
   if(g.lives<=0){finishFallGame(g);return}
   nextFallWave(g);renderFallGame();return;
  }
  const els=view.querySelectorAll('.fall-chip');
  els.forEach((el,i)=>{if(g.chips[i])el.style.top=g.chips[i].y+'%'});
 },70);
}
function finishFallGame(g){
 if(gameTimer){clearInterval(gameTimer);gameTimer=null}
 g.over=true;
 const xp=Math.min(40,Math.floor(g.score/2));
 if(xp>0){state.xp+=xp;recordActivity('answers',Math.floor(g.score/10),xp)}
 if(g.score>(gameHighs().fall||0))gameHighs().fall=g.score;bumpDailyQuest('games',1);
 streak();save();renderFallGame();
}
function renderFallGame(){
 const g=gameState;if(!g||g.kind!=='fall')return;
 const hi=gameHighs().fall||0;
 if(g.over){
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero" style="text-align:center"><span class="pill">🌧️ Wort-Fall</span><h2>Game Over!</h2><div class="stats"><div class="stat"><strong>${g.score}</strong><small>Punkte</small></div><div class="stat"><strong>${hi}</strong><small>Bestwert</small></div></div><button id="fallAgain" type="button" class="btn wide">Nochmal spielen</button><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
  $('#fallAgain').onclick=startFallGame;
  $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
  return;
 }
 const hearts='❤️'.repeat(Math.max(0,g.lives))+'🤍'.repeat(Math.max(0,3-g.lives));
 const lefts=['2%','35%','68%'];
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🌧️ Wort-Fall</h2><span class="pill">${hearts} · ${g.score} Pkt</span></div><div class="feedback" style="text-align:center;margin:8px 0"><small class="muted">Tippe auf:</small><br><b style="font-size:20px">${esc(g.target.de)}</b></div><div class="fall-arena">${g.chips.map((c,i)=>`<button type="button" class="fall-chip" data-fall-idx="${i}" style="left:${lefts[c.lane]};top:${c.y}%" lang="ja">${esc(c.jp)}</button>`).join('')}</div><button id="gameBackHub" type="button" class="btn secondary wide">← Spiel beenden</button></section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
 $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
 view.querySelectorAll('[data-fall-idx]').forEach(b=>b.onclick=()=>{
  const c=g.chips[Number(b.dataset.fallIdx)];if(!c)return;
  if(c.ok){g.score+=10;playFeedback(true);nextFallWave(g);renderFallGame()}
  else{g.lives--;playFeedback(false);if(g.lives<=0){finishFallGame(g);return}nextFallWave(g);renderFallGame()}
 });
}
function nextTfCard(g){
 const pool=rand(kanaWordPool(''));
 const w=pool[0],isMatch=Math.random()<0.5;
 const shownDe=isMatch?w.de:(pool.find(x=>x.de!==w.de)||w).de;
 g.card={jp:w.surf,de:shownDe,ok:isMatch};
 g.timeLeft=3000;
}
function startTfSprint(){
 stopGames();
 const g={kind:'tf',score:0,combo:0,lives:3,timeLeft:3000,over:false,card:null};
 nextTfCard(g);gameState=g;renderTfSprint();
 gameTimer=setInterval(()=>{
  if(gameState!==g||g.over){clearInterval(gameTimer);gameTimer=null;return}
  g.timeLeft-=100;
  const fill=view.querySelector('#tfFill');
  if(fill)fill.style.width=Math.max(0,Math.round(100*g.timeLeft/3000))+'%';
  if(g.timeLeft<=0){
   g.combo=0;g.lives--;playFeedback(false);
   if(g.lives<=0){finishTfSprint(g);return}
   nextTfCard(g);renderTfSprint();
  }
 },100);
}
function finishTfSprint(g){
 if(gameTimer){clearInterval(gameTimer);gameTimer=null}
 g.over=true;
 const xp=Math.min(40,Math.floor(g.score/3));
 if(xp>0){state.xp+=xp;recordActivity('answers',Math.floor(g.score/5),xp)}
 if(g.score>(gameHighs().tf||0))gameHighs().tf=g.score;bumpDailyQuest('games',1);
 streak();save();renderTfSprint();
}
function renderTfSprint(){
 const g=gameState;if(!g||g.kind!=='tf')return;
 const hi=gameHighs().tf||0;
 if(g.over){
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero" style="text-align:center"><span class="pill">⚡ Richtig/Falsch-Sprint</span><h2>Sprint beendet!</h2><div class="stats"><div class="stat"><strong>${g.score}</strong><small>Punkte</small></div><div class="stat"><strong>${hi}</strong><small>Bestwert</small></div></div><button id="tfAgain" type="button" class="btn wide">Nochmal spielen</button><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
  view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
  $('#tfAgain').onclick=startTfSprint;
  $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
  return;
 }
 const mult=Math.min(4,1+Math.floor(g.combo/3));
 const hearts='❤️'.repeat(Math.max(0,g.lives))+'🤍'.repeat(Math.max(0,3-g.lives));
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">⚡ Richtig/Falsch</h2><span class="pill">${hearts} · ${g.score} Pkt · ×${mult}</span></div><div class="tf-bar"><div id="tfFill" class="tf-fill" style="width:${Math.max(0,Math.round(100*g.timeLeft/3000))}%"></div></div><div class="question" lang="ja" style="margin:18px 0 8px">${esc(g.card.jp)}</div><p style="text-align:center;font-size:21px;font-weight:700;margin:0 0 18px">= ${esc(g.card.de)}?</p><div class="grid"><button id="tfFalse" type="button" class="btn danger" style="min-height:56px;font-size:17px">❌ Falsch</button><button id="tfTrue" type="button" class="btn" style="min-height:56px;font-size:17px">✅ Richtig</button></div><button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:12px">← Spiel beenden</button></section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
 $('#gameBackHub').onclick=()=>{stopGames();renderGamesHub()};
 const answerTf=val=>{
  if(g.over)return;
  if(val===g.card.ok){g.combo++;const m=Math.min(4,1+Math.floor(g.combo/3));g.score+=5*m;playFeedback(true)}
  else{g.combo=0;g.lives--;playFeedback(false);if(g.lives<=0){finishTfSprint(g);return}}
  nextTfCard(g);renderTfSprint();
 };
 $('#tfTrue').onclick=()=>answerTf(true);
 $('#tfFalse').onclick=()=>answerTf(false);
}
// === Stufe 17: Tägliche Mini-Quests, Kana-Drill, Satz-Zerleger, Karaoke & 4 neue Mini-Games ===
const DAILY_QUEST_POOL=[
 {id:'ans5',metric:'answers',target:5,xp:15,ico:'✅',title:'5 Antworten lösen',tab:'review'},
 {id:'game1',metric:'games',target:1,xp:15,ico:'🎮',title:'1 Mini-Game spielen',tab:'games'},
 {id:'drill1',metric:'drills',target:1,xp:15,ico:'🎯',title:'1 Spezial-Drill üben',tab:'drills'},
 {id:'cards5',metric:'cards',target:5,xp:15,ico:'🃏',title:'5 Karteikarten üben',tab:'flashcards'},
 {id:'read1',metric:'reading',target:1,xp:15,ico:'📖',title:'1 Lesetext oder Satz-Zerleger',tab:'reading'},
 {id:'dlg1',metric:'dialogue',target:1,xp:15,ico:'🗣️',title:'1 Dialog meistern',tab:'dialogue'}
];
function dqHash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function dailyQuestDefs(d){const pool=DAILY_QUEST_POOL.slice(),out=[];let h=dqHash('dq-'+d);while(out.length<3&&pool.length){out.push(pool.splice(h%pool.length,1)[0]);h=Math.imul((h^0x9e3779b9)>>>0,16777619)>>>0}return out}
function ensureDailyQuestDay(d){if(!state.dailyQuests||typeof state.dailyQuests!=='object')state.dailyQuests={};if(!state.dailyQuests[d]){state.dailyQuests[d]={progress:{},claimed:[],allClaimed:false};const ks=Object.keys(state.dailyQuests).sort();if(ks.length>14)for(const k of ks.slice(0,ks.length-14))delete state.dailyQuests[k]}return state.dailyQuests[d]}
function todayDailyQuests(){const d=today(),rec=(state.dailyQuests||{})[d]||{progress:{},claimed:[],allClaimed:false};const items=dailyQuestDefs(d).map(q=>{const cur=Math.min(q.target,(rec.progress||{})[q.metric]||0);return{...q,cur,done:cur>=q.target}});const doneCount=items.filter(x=>x.done).length;return{day:d,items,doneCount,allDone:doneCount===items.length}}
function bumpDailyQuest(metric,n=1){const d=today(),rec=ensureDailyQuestDay(d);rec.progress[metric]=(rec.progress[metric]||0)+n;let all=true;for(const q of dailyQuestDefs(d)){if((rec.progress[q.metric]||0)>=q.target){if(!rec.claimed.includes(q.id)){rec.claimed.push(q.id);state.xp+=q.xp}}else all=false}if(all&&!rec.allClaimed){rec.allClaimed=true;state.xp+=25}}
function renderDailyQuestsCardHtml(){const dq=todayDailyQuests(),enQ=(EN().quests)||{};return `<section id="dailyQuestsCard" class="card"><div class="row"><h3 style="margin:0">${L('🗓️ Tägliche Mini-Quests','🗓️ Daily Mini-Quests')}</h3><span class="pill">${dq.allDone?L('🎉 Alle erledigt','🎉 All done'):dq.doneCount+'/3'}</span></div><p class="muted" style="font-size:13px;margin:6px 0 0">${L('Je +15 XP · alle 3 geschafft = +25 Bonus-XP · jeden Tag neu.','+15 XP each · all 3 = +25 bonus XP · new every day.')}</p>${dq.items.map(q=>`<button type="button" class="quest-row${q.done?' done':''}" data-quest-tab="${q.tab}"><span>${q.ico} <b>${esc(isEn()?(enQ[q.id]||q.title):q.title)}</b></span><small class="muted" style="white-space:nowrap">${q.done?'✅':q.cur+'/'+q.target} · +${q.xp} XP</small></button>`).join('')}</section>`}

// Kana-Verwechslungs- & Lautlängen-Drill
const KANA_CONF_CHARS=[
 ['h','nu','ぬ',['め','ね'],'ぬ hat unten rechts eine kleine Schlaufe – め endet offen.'],
 ['h','me','め',['ぬ','の'],'め endet offen ohne Schlaufe – ぬ hat eine Schlaufe.'],
 ['h','wa','わ',['れ','ね'],'わ endet rund, れ mit einem Haken nach außen, ね mit einer Schlaufe.'],
 ['h','re','れ',['わ','ね'],'れ endet mit einem Haken nach rechts außen.'],
 ['h','ne','ね',['れ','わ'],'ね endet mit einer kleinen Schlaufe.'],
 ['h','ru','る',['ろ','そ'],'る hat unten eine Schlaufe, ろ ist unten offen.'],
 ['h','ro','ろ',['る','ら'],'ろ ist unten offen – る hat eine Schlaufe.'],
 ['h','ha','は',['ほ','け'],'ほ hat oben einen zusätzlichen Querstrich, は nicht.'],
 ['h','ho','ほ',['は','ま'],'ほ hat oben einen zusätzlichen Querstrich.'],
 ['h','sa','さ',['ち','き'],'さ und ち sind fast spiegelverkehrt – さ öffnet sich nach links unten.'],
 ['h','chi','ち',['さ','ら'],'ち hat den Bauch nach rechts – wie eine gespiegelte さ.'],
 ['k','shi','シ',['ツ','ン'],'シ: Punkte links übereinander, langer Strich von unten nach oben.'],
 ['k','tsu','ツ',['シ','ソ'],'ツ: Punkte oben nebeneinander, langer Strich von oben nach unten.'],
 ['k','so','ソ',['ン','リ'],'ソ: Punkt oben, langer Strich von oben nach unten.'],
 ['k','n','ン',['ソ','シ'],'ン: Punkt links, langer Strich von unten nach oben.'],
 ['k','ku','ク',['ワ','ケ'],'ク hat einen kurzen schrägen Anfangsstrich, ワ einen senkrechten.'],
 ['k','wa','ワ',['ク','ウ'],'ワ beginnt mit einem senkrechten Strich, ohne Punkt oben.'],
 ['k','u','ウ',['ワ','フ'],'ウ hat oben einen kleinen Strich wie ein Hut.'],
 ['k','a','ア',['マ','ヤ'],'ア hat einen langen Strich nach unten links.'],
 ['k','ma','マ',['ア','ム'],'マ hat unten einen kurzen Strich nach rechts.'],
 ['k','chi','チ',['テ','モ'],'チ hat oben einen schrägen Strich, テ einen geraden.'],
 ['k','te','テ',['チ','ラ'],'テ hat oben einen geraden Strich.'],
 ['k','ko','コ',['ユ','ロ'],'コ ist links offen, ユ hat unten einen durchgehenden Strich.'],
 ['k','yu','ユ',['コ','エ'],'ユ hat unten einen langen durchgehenden Strich.']
];
const KANA_LEN_PAIRS=[
 ['きて','kite','komm! (て-Form)','きって','kitte','Briefmarke'],
 ['さか','saka','Hang','さっか','sakka','Schriftsteller/in'],
 ['おと','oto','Ton / Geräusch','おっと','otto','Ehemann'],
 ['おばさん','obasan','Tante','おばあさん','obaasan','Großmutter'],
 ['おじさん','ojisan','Onkel','おじいさん','ojiisan','Großvater'],
 ['ゆき','yuki','Schnee','ゆうき','yuuki','Mut'],
 ['びる','biru','Gebäude','びーる','biiru','Bier'],
 ['ここ','koko','hier','こうこう','koukou','Oberschule'],
 ['とる','toru','nehmen','とおる','tooru','durchgehen'],
 ['かれ','kare','er','かれー','karee','Curry'],
 ['ちず','chizu','Landkarte','ちーず','chiizu','Käse'],
 ['しゅじん','shujin','Ehemann','しゅうじん','shuujin','Gefangene/r']
];
let kanaConfMode='all';
function buildKanaConfTasks(mode){const out=[];if(mode!=='len')for(const [sc,rom,ans,dis,note] of KANA_CONF_CHARS)out.push({tag:'Kana-Verwechslung',sub:sc==='h'?'Hiragana – welches Zeichen wird so gelesen?':'Katakana – welches Zeichen wird so gelesen?',prompt:rom,options:rand([ans,...dis]),answer:ans,audio:ans,note});if(mode!=='conf')for(const [a,ra,da,b,rb,db] of KANA_LEN_PAIRS){const useB=Math.random()<.5,w=useB?b:a,d=useB?db:da;out.push({tag:'Lautlänge & っ',sub:'Welches Wort ist richtig? Achte auf っ und lange Vokale.',prompt:'„'+d+'“',options:rand([a,b]),answer:w,audio:w,note:`${a} (${ra}) = ${da} · ${b} (${rb}) = ${db}`})}return out}
function startKanaConfDrill(mode){if(typeof mode==='string')kanaConfMode=mode;const items=rand(buildKanaConfTasks(kanaConfMode)).slice(0,10);drillState={kind:'kanaConf',title:'Kana-Verwechslung & Lautlängen',items,pos:0,score:0,selected:null};renderDrillsHub()}
function kanaConfBarHtml(){return `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">${[['all','Alle'],['conf','Zeichen-Verwechslung'],['len','Lautlänge & っ']].map(([m,l])=>`<button type="button" class="btn ${kanaConfMode===m?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-kc-mode="${m}">${esc(l)}</button>`).join('')}</div>`}

// Offline-Satz-Zerleger
const PARSER_PARTICLES={'は':'Thema-Partikel („was … betrifft“)','が':'Subjekt-Partikel (betont, wer/was)','を':'Objekt-Partikel (direktes Objekt)','に':'Ziel, Zeitpunkt oder Ort des Seins („in, an, nach“)','で':'Ort der Handlung oder Mittel („in, mit“)','へ':'Richtung („nach, zu“)','と':'„und“ / „mit“ / Zitat','から':'„von, ab“ oder „weil“','まで':'„bis“','より':'„als“ (Vergleich)','の':'Besitz / Verbindung („von“)','も':'„auch“','や':'„und (unter anderem)“','ね':'Satzende: „nicht wahr?“','よ':'Satzende: Betonung / neue Info','か':'Fragepartikel','けど':'„aber, obwohl“','ので':'„weil“ (sachlich)','のに':'„obwohl“ (Enttäuschung)','だけ':'„nur“','しか':'„nur“ (mit Verneinung)'};
const PARSER_PART_KEYS=Object.keys(PARSER_PARTICLES).sort((a,b)=>b.length-a.length);
const PARSER_SAMPLES=[['A1','わたしは まいにち みずを のみます。'],['A1','ねこが へやに います。'],['A2','あしたは ともだちと えいがを みに いきます。'],['A2','えきまで ばすで いきますか。'],['B1','にほんごを べんきょうして いるので、まいにち にゅーすを ききます。'],['B2','経済の 問題について 意見を 交換しました。']];
let _parserIdx=null,_parserMax=2,parserText='',parserSel=null;
function parserIndex(){if(_parserIdx)return _parserIdx;const m=new Map();for(const u of units){if(u.id==='hira'||u.id==='kata')continue;for(let i=0;i<u.items.length;i++){const it=u.items[i],lv=wordLevel(u,i),e={jp:it[0],de:wordMeaning(u,i),rom:wordRomaji(u,i),lvl:lv,key:itemId(u,i)},forms=[it[0]];if(lv==='B2'){try{const s=b2KanjiSurface(it);if(s&&s!==it[0])forms.push(s)}catch{}}for(const f of forms){if(!f||f.length<2||/\s/.test(f))continue;if(!m.has(f)){m.set(f,e);if(f.length>_parserMax)_parserMax=Math.min(12,f.length)}}}}_parserIdx=m;return m}
function parseJapaneseSentence(text){const idx=parserIndex(),s=[...String(text||'')],out=[];let i=0;while(i<s.length){const ch=s[i];if(/[\s。、！？「」・,.!?（）()]/.test(ch)){out.push({type:'punct',text:ch});i++;continue}let word=null;for(let L=Math.min(_parserMax,s.length-i);L>=2;L--){const sub=s.slice(i,i+L).join('');if(idx.has(sub)){word={text:sub,entry:idx.get(sub),len:L};break}}let part=null;for(const p of PARSER_PART_KEYS){if(s.slice(i,i+p.length).join('')===p){part=p;break}}if(part&&(!word||word.len<=part.length)){out.push({type:'part',text:part,desc:PARSER_PARTICLES[part]});i+=part.length;continue}if(word){out.push({type:'word',text:word.text,entry:word.entry});i+=word.len;continue}const last=out[out.length-1];if(last&&last.type==='other')last.text+=ch;else out.push({type:'other',text:ch});i++}return out}
function renderParser(){
 if(!parserText)parserText=PARSER_SAMPLES[0][1];
 const toks=parseJapaneseSentence(parserText),sel=parserSel!==null?toks[parserSel]:null;
 const known=toks.filter(t=>t.type==='word').length,parts=toks.filter(t=>t.type==='part').length;
 let detail;
 if(sel&&sel.type==='part')detail=`<div id="parserDetail" class="feedback"><span class="pill">${L('Partikel','Particle')}</span> <b lang="ja" style="font-size:22px">${esc(sel.text)}</b><br>${esc(sel.desc)}<div style="margin-top:8px"><button id="parserDetSpeak" type="button" class="btn secondary" style="min-height:36px;padding:6px 12px">🔊 ${L('Anhören','Listen')}</button></div></div>`;
 else if(sel&&sel.type==='word'){const e=sel.entry,bm=isBookmarked(e.key);detail=`<div id="parserDetail" class="feedback"><div class="row"><b lang="ja" style="font-size:22px">${esc(sel.text)}</b><span class="pill">${esc(levelWithJlpt(e.lvl))}</span></div>${sel.text!==e.jp?`<div lang="ja" class="muted">${esc(e.jp)}</div>`:''}${state.romaji?`<small class="muted">${esc(e.rom)}</small><br>`:''}<b>${esc(e.de)}</b><div class="row" style="gap:8px;margin-top:8px"><button id="parserDetSpeak" type="button" class="btn secondary" style="flex:1">🔊 ${L('Anhören','Listen')}</button><button id="parserDetBm" type="button" class="btn ${bm?'':'secondary'}" style="flex:1" aria-pressed="${bm}">${bm?L('⭐ Gemerkt','⭐ Saved'):L('☆ Merken','☆ Save')}</button><button id="parserDetEdit" type="button" class="btn secondary" aria-label="${L('Übersetzung korrigieren','Edit translation')}">✏️</button></div></div>`}
 else detail=`<div id="parserDetail" class="feedback muted" style="font-size:13px">${L('👆 Tippe auf ein farbiges Wort oder eine Partikel für Erklärung &amp; Aussprache.','👆 Tap a highlighted word or particle for explanation &amp; audio.')}</div>`;
 const mini='font-size:12px;min-height:0;padding:2px 7px;cursor:default';
 view.innerHTML=`${subBackBtn('practice','Praxis')}${subModeBar([['parser',L('🔍 Satz-Zerleger','🔍 Sentence Parser')],['textReader',L('📄 Text-Reader (＋ SRS)','📄 Text Reader (＋ SRS)')]],'parser')}<section class="card hero"><span class="pill">${L('🧩 Satz-Zerleger','🧩 Sentence Parser')}</span><h2 style="margin-top:10px">${L('Sätze offline verstehen','Understand sentences offline')}</h2><p class="muted">${L(`Partikeln werden farbig erklärt, bekannte Wörter aus ${totalItems().toLocaleString('de-DE')} Einträgen sind antippbar. Konjugierte Formen werden nicht immer erkannt.`,`Particles are color-coded and known words from ${totalItems().toLocaleString('en-US')} entries are tappable. Conjugated forms may not always match.`)}</p></section><section class="card"><textarea id="parserInput" rows="3" lang="ja" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;font-size:17px">${esc(parserText)}</textarea><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${PARSER_SAMPLES.map(([lv],i)=>`<button type="button" class="btn secondary" style="min-height:34px;padding:5px 10px;font-size:13px" data-parser-sample="${i}">${L('Beispiel','Sample')} ${lv}</button>`).join('')}</div><button id="parserAnalyze" type="button" class="btn wide">${L('🧩 Zerlegen','🧩 Parse')}</button><div class="row" style="gap:8px;margin-top:8px"><button id="parserSpeak" type="button" class="btn secondary" style="flex:1">${L('🔊 Satz anhören','🔊 Listen')}</button><button id="parserSlow" type="button" class="btn secondary">${L('🐢 Langsam','🐢 Slow')}</button></div></section><section class="card"><div class="row"><h3 style="margin:0">${L('Ergebnis','Result')}</h3><small class="muted">${known} ${L('Wörter','words')} · ${parts} ${L('Partikeln','particles')}</small></div><div class="tok-flow" lang="ja">${toks.map((t,i)=>t.type==='punct'?(t.text.trim()?`<span style="align-self:center">${esc(t.text)}</span>`:''):t.type==='other'?`<span class="tok-chip" style="cursor:default;opacity:.75">${esc(t.text)}</span>`:`<button type="button" class="tok-chip ${t.type==='part'?'tok-part':'tok-word'}${parserSel===i?' active':''}" data-tok-idx="${i}">${esc(t.text)}</button>`).join('')}</div>${detail}<p class="muted" style="font-size:12px;margin:8px 0 0"><span class="tok-chip tok-part" style="${mini}">は</span> ${L('Partikel','Particle')} · <span class="tok-chip tok-word" style="${mini}">ねこ</span> ${L('bekanntes Wort','known word')} · <span class="tok-chip" style="${mini};opacity:.75">…</span> ${L('nicht erkannt','unknown')}</p></section>`;
 bindSubModeBar();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 $('#parserAnalyze').onclick=()=>{parserText=($('#parserInput').value||'').trim()||PARSER_SAMPLES[0][1];parserSel=null;bumpDailyQuest('reading',1);save();renderParser()};
 view.querySelectorAll('[data-parser-sample]').forEach(b=>b.onclick=()=>{parserText=PARSER_SAMPLES[Number(b.dataset.parserSample)][1];parserSel=null;renderParser()});
 $('#parserSpeak').onclick=()=>speakJapanese(parserText);
 $('#parserSlow').onclick=()=>speakJapanese(parserText,0.7);
 view.querySelectorAll('[data-tok-idx]').forEach(b=>b.onclick=()=>{parserSel=Number(b.dataset.tokIdx);renderParser()});
 if($('#parserDetSpeak'))$('#parserDetSpeak').onclick=()=>speakJapanese(sel.type==='word'?sel.entry.jp:sel.text);
 if($('#parserDetBm'))$('#parserDetBm').onclick=()=>{toggleBookmark(sel.entry.key);renderParser()};
 if($('#parserDetEdit'))$('#parserDetEdit').onclick=()=>openVocabEditModal(sel.entry.key,()=>renderParser());
}

// === Stufe 29.2: „Eigenen Text lesen & lernen“-Reader ===
const READER_SAMPLES=[
 ['A1','わたしは まいにち にほんごを べんきょうします。ねこが すきです。'],
 ['A2','きのう ともだちと えきで ばんごはんを たべました。とても おいしかったです。'],
 ['B1','あしたは あめが ふる らしいので、うちで ほんを よむ つもりです。']
];
let textReaderText='',textReaderSel=null;
function renderTextReader(){
 if(!textReaderText)textReaderText=READER_SAMPLES[0][1];
 const toks=parseJapaneseSentence(textReaderText),sel=textReaderSel!==null?toks[textReaderSel]:null;
 const known=toks.filter(t=>t.type==='word').length,unknown=toks.filter(t=>t.type==='other').length,parts=toks.filter(t=>t.type==='part').length;
 let detail=`<div id="trDetail" class="feedback muted" style="font-size:13px">${L('👆 Tippe auf ein Wort, um Bedeutung &amp; 1-Tipp „＋ SRS“ zu öffnen.','👆 Tap any word to see its meaning &amp; 1-tap “＋ SRS”.')}</div>`;
 if(sel&&sel.type==='part'){
  detail=`<div id="trDetail" class="feedback"><span class="pill">${L('Partikel','Particle')}</span> <b lang="ja" style="font-size:21px">${esc(sel.text)}</b><br>${esc(sel.desc)}<div style="margin-top:8px"><button id="trDetSpeak" type="button" class="btn secondary" style="min-height:34px;padding:4px 10px">🔊 ${L('Anhören','Listen')}</button></div></div>`;
 }else if(sel&&sel.type==='word'){
  const e=sel.entry,inCw=(state.customWords||[]).some(w=>w.jp===e.jp);
  detail=`<div id="trDetail" class="feedback"><div class="row"><b lang="ja" style="font-size:21px">${esc(sel.text)}</b><span class="pill">${esc(levelWithJlpt(e.lvl))}</span></div>${state.romaji?`<small class="muted">${esc(e.rom)}</small><br>`:''}<b>${esc(e.de)}</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button id="trDetSpeak" type="button" class="btn secondary" style="min-height:36px;padding:5px 10px">🔊 ${L('Anhören','Listen')}</button><button id="trMineBtn" type="button" class="btn ${inCw?'secondary mine-btn-on':''}" style="min-height:36px;padding:5px 10px">${inCw?L('✓ Im SRS','✓ In SRS'):L('＋ SRS','＋ SRS')}</button></div></div>`;
 }else if(sel&&sel.type==='other'){
  detail=`<div id="trDetail" class="feedback"><div class="row"><b lang="ja" style="font-size:21px">${esc(sel.text)}</b><span class="pill">${L('Neu / unbekannt','New / unknown')}</span></div><div class="row" style="gap:6px;margin-top:8px"><input id="trNewMeaning" type="text" placeholder="${L('Bedeutung eingeben…','Enter meaning…')}" style="flex:1;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit;font-size:13px"><button id="trMineBtn" type="button" class="btn" style="min-height:36px;padding:5px 10px">${L('＋ SRS','＋ SRS')}</button></div></div>`;
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}${subModeBar([['parser',L('🔍 Satz-Zerleger','🔍 Sentence Parser')],['textReader',L('📄 Text-Reader (＋ SRS)','📄 Text Reader (＋ SRS)')]],'textReader')}<section class="card hero"><span class="pill">📖 ${L('Text-Reader','Text Reader')}</span><h2 style="margin-top:10px">${L('Eigenen Text lesen & lernen','Read & Learn Your Own Text')}</h2><p class="muted">${L('Füge japanischen Text ein – bekannte Wörter werden markiert und lassen sich mit 1 Tipp ins SRS übernehmen.','Paste any Japanese text — known words are highlighted and can be saved to SRS in 1 tap.')}</p></section><section class="card"><textarea id="trInput" rows="3" lang="ja" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;font-size:17px">${esc(textReaderText)}</textarea><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${READER_SAMPLES.map(([lv],i)=>`<button type="button" class="btn secondary" style="min-height:34px;padding:4px 10px;font-size:12.5px" data-tr-sample="${i}">${L('Beispiel','Sample')} ${lv}</button>`).join('')}</div><button id="trAnalyzeBtn" type="button" class="btn wide">🔍 ${L('Text analysieren','Analyze text')}</button></section><section class="card"><div class="row"><h3 style="margin:0">${L('Wörter &amp; Partikeln','Words &amp; Particles')}</h3><small class="muted">${known} ${L('bekannt','known')} · ${unknown} ${L('neu','new')} · ${parts} ${L('Part.','part.')}</small></div><div class="tok-flow" lang="ja">${toks.map((t,i)=>t.type==='punct'?(t.text.trim()?`<span style="align-self:center">${esc(t.text)}</span>`:''):`<button type="button" class="tok-chip ${t.type==='part'?'tok-part':t.type==='word'?'tok-word':''}${textReaderSel===i?' active':''}" data-tr-tok="${i}">${esc(t.text)}</button>`).join('')}</div>${detail}</section>`;
 bindSubModeBar();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 $('#trAnalyzeBtn').onclick=()=>{textReaderText=($('#trInput').value||'').trim()||READER_SAMPLES[0][1];textReaderSel=null;bumpDailyQuest('reading',1);save();renderTextReader()};
 view.querySelectorAll('[data-tr-sample]').forEach(b=>b.onclick=()=>{textReaderText=READER_SAMPLES[Number(b.dataset.trSample)][1];textReaderSel=null;renderTextReader()});
 view.querySelectorAll('[data-tr-tok]').forEach(b=>b.onclick=()=>{textReaderSel=Number(b.dataset.trTok);renderTextReader()});
 if($('#trDetSpeak'))$('#trDetSpeak').onclick=()=>speakJapanese(sel.type==='word'?sel.entry.jp:sel.text);
 if($('#trMineBtn'))$('#trMineBtn').onclick=()=>{
  state.customWords=state.customWords||[];
  const jp=sel.type==='word'?sel.entry.jp:sel.text;
  const de=sel.type==='word'?sel.entry.de:((($('#trNewMeaning')||{}).value||'').trim()||L('Eigener Eintrag','Custom entry'));
  const rom=sel.type==='word'?(sel.entry.rom||''):'';
  if(!state.customWords.some(w=>w.jp===jp)){
   const id='cw_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
   state.customWords.push({id,jp,de,rom,deck:'Reader'});
   scheduleReview('cw->'+id,false);
   save();
   showEePop(L('＋ Ins SRS gespeichert!','＋ Saved to SRS!'),1500);
  }
  renderTextReader();
 };
}

// Karaoke-Mitlese-Modus (Lesetexte & Dialoge)
let karaokeState=null,karaokeSeq=0,karaokeRate=0.85;
function splitSentencesJa(text){return String(text||'').split(/(?<=[。？！])/).map(s=>s.trim()).filter(Boolean)}
function karaokeClearTimers(ks){if(!ks)return;if(ks.timer){clearTimeout(ks.timer);ks.timer=null}if(ks.fallback){clearTimeout(ks.fallback);ks.fallback=null}}
function stopKaraoke(){if(!karaokeState)return;karaokeClearTimers(karaokeState);karaokeState=null;try{if('speechSynthesis' in window)window.speechSynthesis.cancel()}catch{}syncKaraokeDom()}
function karaokeLabel(scope,idle){const ks=karaokeState;if(!ks||ks.scope!==scope)return idle;return ks.paused?'▶ Weiter':'⏸ Pause'}
function syncKaraokeDom(){const ks=karaokeState;view.querySelectorAll('[data-k-idx]').forEach(el=>{const sc=el.closest('[data-k-scope]');el.classList.toggle('karaoke-active',!!(ks&&sc&&sc.dataset.kScope===ks.scope&&Number(el.dataset.kIdx)===ks.idx))});view.querySelectorAll('[data-k-btn]').forEach(el=>{el.textContent=karaokeLabel(el.dataset.kBtn,el.dataset.kIdle)});view.querySelectorAll('[data-k-stop]').forEach(el=>{el.disabled=!(ks&&ks.scope===el.dataset.kStop)})}
function karaokePlay(idx){
 const ks=karaokeState;if(!ks||ks.paused)return;
 if(!view.querySelector(`[data-k-scope="${ks.scope}"]`)){stopKaraoke();return}
 if(idx>=ks.lines.length){karaokeClearTimers(ks);karaokeState=null;syncKaraokeDom();return}
 karaokeClearTimers(ks);ks.idx=idx;syncKaraokeDom();
 const seq=ks.seq,line=ks.lines[idx];let done=false;
 const next=()=>{if(done)return;done=true;const k=karaokeState;if(!k||k.seq!==seq||k.paused||k.idx!==idx)return;karaokeClearTimers(k);k.timer=setTimeout(()=>{const k2=karaokeState;if(k2&&k2.seq===seq&&!k2.paused&&k2.idx===idx)karaokePlay(idx+1)},300)};
 try{if('speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'){const syn=window.speechSynthesis;syn.cancel();const u=new SpeechSynthesisUtterance(line);u.lang='ja-JP';u.rate=ks.rate;const v=selectedJaVoice();if(v)u.voice=v;u.onend=next;u.onerror=()=>{};syn.speak(u)}}catch{}
 ks.fallback=setTimeout(next,Math.max(1500,Math.round(line.length*260/ks.rate)+800));
}
function startKaraoke(lines,scope){stopKaraoke();if(!lines||!lines.length)return;karaokeSeq++;karaokeState={seq:karaokeSeq,scope,lines,idx:0,paused:false,rate:karaokeRate,timer:null,fallback:null};karaokePlay(0)}
function toggleKaraokePause(){const ks=karaokeState;if(!ks)return;if(!ks.paused){ks.paused=true;karaokeClearTimers(ks);try{window.speechSynthesis.cancel()}catch{}syncKaraokeDom()}else{ks.paused=false;karaokeSeq++;ks.seq=karaokeSeq;karaokePlay(ks.idx)}}
function karaokeLinesHtml(lines,scope,prefixFn){const ks=karaokeState;return lines.map((s,i)=>`<span class="karaoke-line${ks&&ks.scope===scope&&ks.idx===i?' karaoke-active':''}" data-k-idx="${i}">${prefixFn?prefixFn(i):''}${esc(s)}</span>`).join(prefixFn?'<br>':' ')}
function karaokeControlsHtml(prefix,scope,idle){const ks=karaokeState,on=!!(ks&&ks.scope===scope);return `<div data-k-scope="${scope}" style="margin-top:8px"><div class="row" style="gap:8px"><button id="${prefix}KaraokeBtn" type="button" class="btn secondary" style="flex:1" data-k-btn="${scope}" data-k-idle="${esc(idle)}">${karaokeLabel(scope,idle)}</button><button id="${prefix}KaraokeStop" type="button" class="btn secondary" data-k-stop="${scope}" ${on?'':'disabled'}>⏹ Stopp</button></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center"><small class="muted">Tempo:</small>${[[0.7,'0,7×'],[0.85,'0,85×'],[1,'1,0×']].map(([r,l])=>`<button type="button" class="btn ${karaokeRate===r?'':'secondary'}" style="min-height:32px;padding:4px 10px;font-size:12.5px" data-k-rate="${r}">${l}</button>`).join('')}</div></div>`}
function bindKaraokeControls(prefix,scope,getLines,onStart){const btn=$('#'+prefix+'KaraokeBtn');if(btn)btn.onclick=()=>{const ks=karaokeState;if(!ks||ks.scope!==scope){startKaraoke(getLines(),scope);if(onStart)onStart();else syncKaraokeDom()}else toggleKaraokePause()};const st=$('#'+prefix+'KaraokeStop');if(st)st.onclick=()=>stopKaraoke();view.querySelectorAll('[data-k-rate]').forEach(b=>b.onclick=()=>{karaokeRate=Number(b.dataset.kRate);if(karaokeState)karaokeState.rate=karaokeRate;view.querySelectorAll('[data-k-rate]').forEach(x=>x.classList.toggle('secondary',Number(x.dataset.kRate)!==karaokeRate))})}
function dialogKaraokeLines(data){const out=[];for(const st of data[2]){out.push(st[0]);out.push(st[2][st[3]])}return out}
function dialogKaraokeBoxHtml(data){const ks=karaokeState;if(!ks||ks.scope!=='dialog')return'';const lines=dialogKaraokeLines(data);return `<div id="dialogKaraokeBox" class="feedback" data-k-scope="dialog" lang="ja" style="font-size:15px;line-height:1.8">${karaokeLinesHtml(lines,'dialog',i=>i%2?'🙋 ':'🧑 ')}</div>`}

// 4 neue Mini-Games: Match-5, Sakura-Wortraten, Silben-Salat, Kana-Wordle
const HIRA_COMMON=[...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん'];
function pureHiraWords(min,max){const re=new RegExp(`^[あ-ん]{${min},${max}}$`);const allowB2=(state.gamePool||'all')==='B2';const filtered=kanaWordPool('').filter(w=>(w.lvl!=='B2'||allowB2)&&re.test(w.jp)&&!/[ぁぃぅぇぉっゃゅょゎ]/.test(w.jp));if(filtered.length>=6)return filtered;return kanaWordPool('',true).filter(w=>w.lvl!=='B2'&&re.test(w.jp)&&!/[ぁぃぅぇぉっゃゅょゎ]/.test(w.jp))}
function kanaKeys(target,n=15){const set=new Set([...target]);for(const ch of rand(HIRA_COMMON)){if(set.size>=n)break;set.add(ch)}return rand([...set])}
function bindGameNav(){view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});const gb=$('#gameBackHub');if(gb)gb.onclick=()=>{stopGames();renderGamesHub()}}
function startMatch5(){
 stopGames();
 const picked=[],seenDe=new Set(),seenJp=new Set();
 for(const w of rand(kanaWordPool(''))){if(picked.length>=5)break;if(seenDe.has(w.de)||seenJp.has(w.surf))continue;seenDe.add(w.de);seenJp.add(w.surf);picked.push(w)}
 const g={kind:'match5',words:picked,left:rand(picked.map((w,i)=>({id:i,text:w.surf}))),right:rand(picked.map((w,i)=>({id:i,text:w.de}))),selL:null,selR:null,done:[],bad:null,errors:0,elapsedMs:0,over:false};
 gameState=g;renderMatch5();
 gameTimer=setInterval(()=>{if(gameState!==g||g.over){clearInterval(gameTimer);gameTimer=null;return}g.elapsedMs+=100;const el=view.querySelector('#m5Time');if(el)el.textContent=(g.elapsedMs/1000).toFixed(1)+' s'},100);
}
function renderMatch5(){
 const g=gameState;if(!g||g.kind!=='match5')return;
 const best=gameHighs().match5||0;
 const chip=(side,c)=>{const isDone=g.done.includes(c.id),sel=side==='l'?g.selL===c.id:g.selR===c.id,bad=g.bad&&g.bad[side]===c.id;return `<button type="button" class="m5-chip${isDone?' ok':''}${sel?' sel':''}${bad?' bad':''}" data-m5-side="${side}" data-m5-id="${c.id}" ${isDone?'disabled':''} ${side==='l'?'lang="ja"':''}>${esc(c.text)}</button>`};
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🔗 Match-5</h2><span class="pill">⏱ <span id="m5Time">${(g.elapsedMs/1000).toFixed(1)} s</span> · 🏆 ${best?best.toFixed(1)+' s':'—'}</span></div><p class="muted" style="margin:6px 0 0">Verbinde jedes japanische Wort mit seiner Bedeutung – so schnell wie möglich.</p>${g.over?`<div class="feedback" style="text-align:center"><b>🎉 Alle 5 Paare in ${(g.elapsedMs/1000).toFixed(1)} s!</b> +20 XP<br><small>${g.errors} Fehler · Bestzeit: ${(gameHighs().match5||0).toFixed(1)} s</small></div><button id="m5Again" type="button" class="btn wide" style="margin-bottom:8px">Nochmal spielen</button>`:''}<div class="m5-grid"><div class="m5-col">${g.left.map(c=>chip('l',c)).join('')}</div><div class="m5-col">${g.right.map(c=>chip('r',c)).join('')}</div></div><button id="gameBackHub" type="button" class="btn secondary wide">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#m5Again'))$('#m5Again').onclick=startMatch5;
 view.querySelectorAll('[data-m5-id]').forEach(b=>b.onclick=()=>{
  if(g.over)return;
  const id=Number(b.dataset.m5Id),side=b.dataset.m5Side;if(g.done.includes(id))return;
  if(side==='l')g.selL=g.selL===id?null:id;else g.selR=g.selR===id?null:id;
  if(g.selL!==null&&g.selR!==null){
   if(g.selL===g.selR){g.done.push(g.selL);playFeedback(true)}
   else{g.errors++;g.bad={l:g.selL,r:g.selR};playFeedback(false);setTimeout(()=>{if(gameState===g&&g.bad){g.bad=null;renderMatch5()}},450)}
   g.selL=null;g.selR=null;
   if(g.done.length===g.words.length){
    g.over=true;if(gameTimer){clearInterval(gameTimer);gameTimer=null}
    const t=Math.round(g.elapsedMs/100)/10||0.1,h=gameHighs();
    if(!h.match5||t<h.match5)h.match5=t;
    state.xp+=20;recordActivity('answers',5,20);bumpDailyQuest('games',1);streak();save();
   }
  }
  renderMatch5();
 });
}
let sakuraStreak=0;
function startSakura(keep){stopGames();if(!keep)sakuraStreak=0;const pool=pureHiraWords(3,5),w=pool[Math.floor(Math.random()*pool.length)]||{jp:'さくら',de:'Kirschblüte',rom:'sakura'};gameState={kind:'sakura',word:w,target:[...w.jp],hit:[],miss:[],lives:6,keys:kanaKeys(w.jp),over:false,won:false};renderSakura()}
function renderSakura(){
 const g=gameState;if(!g||g.kind!=='sakura')return;
 const best=gameHighs().sakura||0;
 const petals='🌸'.repeat(Math.max(0,g.lives))+'<span style="opacity:.35">🥀</span>'.repeat(Math.max(0,6-g.lives));
 const slots=g.target.map(ch=>`<span class="wd-cell${g.hit.includes(ch)?' wd-ok':''}" style="width:44px">${g.hit.includes(ch)||g.over?esc(ch):''}</span>`).join('');
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🌸 Sakura-Wortraten</h2><span class="pill">🔥 ${sakuraStreak} · 🏆 ${best}</span></div><div style="text-align:center;font-size:24px;letter-spacing:2px;margin:10px 0" aria-label="${g.lives} Blütenblätter übrig">${petals}</div><p class="muted" style="text-align:center;margin:0 0 6px">Hinweis: <b>${esc(g.word.de)}</b> · ${g.target.length} Silben</p><div lang="ja" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0">${slots}</div>${g.over?`<div class="feedback" style="text-align:center">${g.won?`🎉 Richtig! <b lang="ja">${esc(g.word.jp)}</b> = ${esc(g.word.de)} · +15 XP`:`🥀 Alle Blütenblätter sind gefallen. Lösung: <b lang="ja">${esc(g.word.jp)}</b> (${esc(g.word.rom)})`}</div><button id="sakNext" type="button" class="btn wide">${g.won?'Nächstes Wort →':'Nochmal spielen'}</button>`:`<div class="kana-kbd" lang="ja">${g.keys.map(ch=>{const used=g.hit.includes(ch)||g.miss.includes(ch);return `<button type="button" class="kana-key${g.hit.includes(ch)?' wd-ok':g.miss.includes(ch)?' wd-no':''}" data-sak-ch="${ch}" ${used?'disabled':''}>${ch}</button>`}).join('')}</div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#sakNext'))$('#sakNext').onclick=()=>startSakura(g.won);
 view.querySelectorAll('[data-sak-ch]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const ch=b.dataset.sakCh;if(g.hit.includes(ch)||g.miss.includes(ch))return;
  if(g.target.includes(ch)){g.hit.push(ch);playFeedback(true)}else{g.miss.push(ch);g.lives--;playFeedback(false)}
  if(g.target.every(c=>g.hit.includes(c))){g.over=true;g.won=true;sakuraStreak++;const h=gameHighs();if(sakuraStreak>(h.sakura||0))h.sakura=sakuraStreak;state.xp+=15;recordActivity('answers',1,15);bumpDailyQuest('games',1);streak();save()}
  else if(g.lives<=0){g.over=true;g.won=false;sakuraStreak=0;bumpDailyQuest('games',1);save()}
  renderSakura();
 });
}
let anagramScore=0;
function startAnagram(keep){stopGames();if(!keep)anagramScore=0;const pool=pureHiraWords(3,5).filter(w=>new Set(w.jp).size>=2),w=pool[Math.floor(Math.random()*pool.length)]||{jp:'りんご',de:'Apfel',rom:'ringo'},chars=[...w.jp];let order=chars.map((c,i)=>i);for(let k=0;k<30;k++){order=rand(chars.map((c,i)=>i));if(order.map(i=>chars[i]).join('')!==w.jp)break}gameState={kind:'anagram',word:w,pool:order.map(i=>chars[i]),built:[],over:false,won:false,wrong:false};renderAnagram()}
function renderAnagram(){
 const g=gameState;if(!g||g.kind!=='anagram')return;
 const best=gameHighs().anagram||0;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🔀 Silben-Salat</h2><span class="pill">✅ ${anagramScore} · 🏆 ${best}</span></div><p class="muted" style="margin:6px 0">Ordne die Silben zum Wort für: <b>${esc(g.word.de)}</b></p><div id="anagBuilt" lang="ja" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:54px;margin:8px 0;padding:6px;border:2px dashed var(--border);border-radius:12px">${g.built.length?g.built.map((pi,bi)=>`<button type="button" class="kana-key${g.over&&g.won?' wd-ok':g.wrong?' wd-pos':''}" style="width:46px" data-anag-rm="${bi}" ${g.over?'disabled':''}>${esc(g.pool[pi])}</button>`).join(''):'<small class="muted" style="align-self:center;text-align:center">Tippe unten die Silben in der richtigen Reihenfolge an</small>'}</div><div lang="ja" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0">${g.pool.map((ch,pi)=>`<button type="button" class="kana-key${g.built.includes(pi)?' used':''}" style="width:46px" data-anag-pick="${pi}" ${g.built.includes(pi)||g.over?'disabled':''}>${esc(ch)}</button>`).join('')}</div>${g.over?`<div class="feedback" style="text-align:center">${g.won?`🎉 Richtig! <b lang="ja">${esc(g.word.jp)}</b> (${esc(g.word.rom)}) · +10 XP`:`Lösung: <b lang="ja">${esc(g.word.jp)}</b> (${esc(g.word.rom)})`}</div><button id="anagNext" type="button" class="btn wide">Nächstes Wort →</button>`:`${g.wrong?`<div class="feedback" style="text-align:center">💡 Noch nicht richtig – tippe Silben oben an, um sie zu entfernen.</div>`:''}<div class="grid"><button id="anagClear" type="button" class="btn secondary">↺ Leeren</button><button id="anagGiveUp" type="button" class="btn secondary">🏳️ Lösung zeigen</button></div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#anagNext'))$('#anagNext').onclick=()=>startAnagram(g.won);
 if($('#anagClear'))$('#anagClear').onclick=()=>{g.built=[];g.wrong=false;renderAnagram()};
 if($('#anagGiveUp'))$('#anagGiveUp').onclick=()=>{g.over=true;g.won=false;anagramScore=0;bumpDailyQuest('games',1);save();renderAnagram()};
 view.querySelectorAll('[data-anag-rm]').forEach(b=>b.onclick=()=>{if(g.over)return;g.built.splice(Number(b.dataset.anagRm),1);g.wrong=false;renderAnagram()});
 view.querySelectorAll('[data-anag-pick]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const pi=Number(b.dataset.anagPick);if(g.built.includes(pi))return;
  g.built.push(pi);g.wrong=false;
  if(g.built.length===g.pool.length){
   if(g.built.map(i=>g.pool[i]).join('')===g.word.jp){g.over=true;g.won=true;anagramScore++;const h=gameHighs();if(anagramScore>(h.anagram||0))h.anagram=anagramScore;state.xp+=10;recordActivity('answers',1,10);bumpDailyQuest('games',1);streak();save();playFeedback(true)}
   else{g.wrong=true;playFeedback(false)}
  }
  renderAnagram();
 });
}
let wordleLen=3;
function startWordle(len){stopGames();if(len===3||len===4)wordleLen=len;const pool=pureHiraWords(wordleLen,wordleLen),w=pool[Math.floor(Math.random()*pool.length)]||(wordleLen===3?{jp:'さくら',de:'Kirschblüte',rom:'sakura'}:{jp:'ともだち',de:'Freund / Freundin',rom:'tomodachi'});gameState={kind:'wordle',word:w,target:[...w.jp],rows:[],cur:[],keys:kanaKeys(w.jp,15),hint:false,over:false,won:false};renderWordle()}
function wordleMarks(guess,target){const res=Array(guess.length).fill('no'),left={};target.forEach((c,i)=>{if(guess[i]===c)res[i]='ok';else left[c]=(left[c]||0)+1});guess.forEach((c,i)=>{if(res[i]!=='ok'&&left[c]>0){res[i]='pos';left[c]--}});return res}
function renderWordle(){
 const g=gameState;if(!g||g.kind!=='wordle')return;
 const wins=gameHighs().wordle||0,L=g.target.length,keyStat={};
 for(const r of g.rows)r.guess.forEach((c,i)=>{const m=r.marks[i],p=keyStat[c];if(m==='ok')keyStat[c]='ok';else if(m==='pos'&&p!=='ok')keyStat[c]='pos';else if(!p)keyStat[c]='no'});
 const rowsHtml=Array.from({length:6},(_,ri)=>{const r=g.rows[ri];const cells=Array.from({length:L},(_,ci)=>{if(r)return `<div class="wd-cell wd-${r.marks[ci]}">${esc(r.guess[ci])}</div>`;if(ri===g.rows.length&&!g.over)return `<div class="wd-cell" style="border-color:${g.cur[ci]?'var(--accent)':'var(--border)'}">${esc(g.cur[ci]||'')}</div>`;return '<div class="wd-cell"></div>'}).join('');return `<div class="wd-row" style="grid-template-columns:repeat(${L},1fr)">${cells}</div>`}).join('');
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🟩 Kana-Wordle</h2><span class="pill">🏆 ${wins} Siege</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${[3,4].map(n=>`<button type="button" class="btn ${wordleLen===n?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-wd-len="${n}">${n} Silben</button>`).join('')}<button id="wdHintBtn" type="button" class="btn ${g.hint?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" aria-pressed="${g.hint}">💡 Hinweis</button></div>${g.hint?`<p style="margin:0 0 4px;font-weight:700">💡 ${esc(g.word.de)}</p>`:''}<p class="muted" style="font-size:12.5px;margin:0">🟩 richtige Stelle · 🟨 im Wort, andere Stelle · ⬜ nicht im Wort · 6 Versuche</p><div class="wd-grid" lang="ja" style="max-width:${L*54}px">${rowsHtml}</div>${g.over?`<div class="feedback" style="text-align:center">${g.won?`🎉 Geschafft in ${g.rows.length}/6! <b lang="ja">${esc(g.word.jp)}</b> = ${esc(g.word.de)} · +25 XP`:`Lösung: <b lang="ja">${esc(g.word.jp)}</b> (${esc(g.word.rom)}) = ${esc(g.word.de)}`}</div><button id="wdAgain" type="button" class="btn wide">Neues Wort</button>`:`<div class="kana-kbd" lang="ja">${g.keys.map(ch=>`<button type="button" class="kana-key${keyStat[ch]?' wd-'+keyStat[ch]:''}" data-wd-key="${ch}">${ch}</button>`).join('')}</div><div class="grid"><button id="wdDel" type="button" class="btn secondary">⌫ Löschen</button><button id="wdSubmit" type="button" class="btn" ${g.cur.length===L?'':'disabled'}>✓ Prüfen</button></div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 view.querySelectorAll('[data-wd-len]').forEach(b=>b.onclick=()=>startWordle(Number(b.dataset.wdLen)));
 $('#wdHintBtn').onclick=()=>{g.hint=!g.hint;renderWordle()};
 if($('#wdAgain'))$('#wdAgain').onclick=()=>startWordle(wordleLen);
 view.querySelectorAll('[data-wd-key]').forEach(b=>b.onclick=()=>{if(g.over||g.cur.length>=L)return;g.cur.push(b.dataset.wdKey);renderWordle()});
 if($('#wdDel'))$('#wdDel').onclick=()=>{g.cur.pop();renderWordle()};
 if($('#wdSubmit'))$('#wdSubmit').onclick=()=>{
  if(g.over||g.cur.length!==L)return;
  const marks=wordleMarks(g.cur,g.target);g.rows.push({guess:g.cur.slice(),marks});g.cur=[];
  if(marks.every(m=>m==='ok')){g.over=true;g.won=true;const h=gameHighs();h.wordle=(h.wordle||0)+1;state.xp+=25;recordActivity('answers',1,25);bumpDailyQuest('games',1);streak();save();playFeedback(true)}
  else if(g.rows.length>=6){g.over=true;g.won=false;bumpDailyQuest('games',1);save();playFeedback(false)}
  renderWordle();
 };
}
// Spiel 9: Wort-Snake (9x9 Wrap-around)
const SN_N=9;
function pickSnakeWord(){const pool=pureHiraWords(2,4);return pool[Math.floor(Math.random()*pool.length)]||{jp:'ねこ',de:'Katze',rom:'neko'}}
function snakeSpawnFoods(g){
 const occ=new Set(g.body.map(s=>`${s.x},${s.y}`));
 const pickFree=()=>{for(let k=0;k<200;k++){const x=Math.floor(Math.random()*SN_N),y=Math.floor(Math.random()*SN_N),key=`${x},${y}`;if(!occ.has(key)){occ.add(key);return{x,y}}}for(let y=0;y<SN_N;y++)for(let x=0;x<SN_N;x++){const key=`${x},${y}`;if(!occ.has(key)){occ.add(key);return{x,y}}}return null};
 const need=g.target[g.step],foods=[];
 const f0=pickFree();if(f0)foods.push({x:f0.x,y:f0.y,ch:need,ok:true});
 const decoys=rand(HIRA_COMMON.filter(c=>c!==need)).slice(0,2);
 for(const d of decoys){const p=pickFree();if(p)foods.push({x:p.x,y:p.y,ch:d,ok:false})}
 g.foods=foods;
}
function snakeSetDir(dx,dy){const g=gameState;if(!g||g.kind!=='snake'||g.over)return;if(dx===-g.dir.x&&dy===-g.dir.y)return;g.nextDir={x:dx,y:dy}}
function snakeBoardInnerHtml(g){
 const head=g.body[0],bodySet=new Set(g.body.slice(1).map(s=>`${s.x},${s.y}`)),foodMap=new Map(g.foods.map(f=>[`${f.x},${f.y}`,f]));
 let html='';
 for(let y=0;y<SN_N;y++)for(let x=0;x<SN_N;x++){
  const k=`${x},${y}`;
  if(x===head.x&&y===head.y)html+='<div class="sn-cell sn-head">🐍</div>';
  else if(bodySet.has(k))html+='<div class="sn-cell sn-body"></div>';
  else if(foodMap.has(k))html+=`<div class="sn-cell sn-food" lang="ja">${esc(foodMap.get(k).ch)}</div>`;
  else html+='<div class="sn-cell"></div>';
 }
 return html;
}
function snakeSlotsInnerHtml(g){return g.target.map((ch,i)=>i<g.step?`<span class="sn-slot ok">${esc(ch)}</span>`:'<span class="sn-slot">_</span>').join('')}
function updateSnakeDom(){
 const g=gameState;if(!g||g.kind!=='snake')return;
 const bd=$('#snakeBoard'),sl=$('#snSlots'),hd=$('#snHud'),ms=$('#snMsg'),tg=$('#snTargetDe');
 if(bd)bd.innerHTML=snakeBoardInnerHtml(g);
 if(sl)sl.innerHTML=snakeSlotsInnerHtml(g);
 if(hd)hd.textContent=`❤️ ${g.hearts} · ⭐ ${g.score} · 🏆 ${gameHighs().snake||0}`;
 if(ms)ms.textContent=g.msg||'';
 if(tg)tg.textContent=g.word.de;
}
function snakeTick(){
 const g=gameState;if(!g||g.kind!=='snake'||g.over){if(gameTimer){clearInterval(gameTimer);gameTimer=null}return}
 if(g.paused)return;
 g.dir={x:g.nextDir.x,y:g.nextDir.y};
 const head=g.body[0],nx=(head.x+g.dir.x+SN_N)%SN_N,ny=(head.y+g.dir.y+SN_N)%SN_N;
 const fIdx=g.foods.findIndex(f=>f.x===nx&&f.y===ny);
 if(fIdx>=0){
  const f=g.foods[fIdx];
  if(f.ok){
   g.body.unshift({x:nx,y:ny});g.step++;g.score+=10;playFeedback(true);
   if(g.step>=g.target.length){
    g.wordsDone++;g.score+=20;state.xp+=15;recordActivity('answers',1,15);bumpDailyQuest('games',1);streak();
    const h=gameHighs();if(g.score>(h.snake||0))h.snake=g.score;save();
    g.msg=`🎉 ${g.word.jp} (${g.word.de}) +20!`;
    if(g.body.length>18)g.body.length=18;
    const nw=pickSnakeWord();g.word=nw;g.target=[...nw.jp];g.step=0;g.hint=false;
    snakeSpawnFoods(g);
    renderSnake();
    return;
   }
   g.msg=`✅ ${f.ch} richtig! +10`;
   snakeSpawnFoods(g);
  }else{
   g.body.pop();g.body.unshift({x:nx,y:ny});g.hearts--;playFeedback(false);
   g.msg=`❌ Falsche Silbe! Gesucht: nächste Silbe von „${g.word.de}“`;
   if(g.hearts<=0){
    g.over=true;const h=gameHighs();if(g.score>(h.snake||0))h.snake=g.score;bumpDailyQuest('games',1);save();
    if(gameTimer){clearInterval(gameTimer);gameTimer=null}
    renderSnake();return;
   }
   const occ=new Set(g.body.map(s=>`${s.x},${s.y}`));g.foods.forEach((o,i)=>{if(i!==fIdx)occ.add(`${o.x},${o.y}`)});
   const need=g.target[g.step],dc=rand(HIRA_COMMON.filter(c=>c!==need))[0]||'ん';
   let px=f.x,py=f.y;for(let k=0;k<200;k++){const rx=Math.floor(Math.random()*SN_N),ry=Math.floor(Math.random()*SN_N);if(!occ.has(`${rx},${ry}`)){px=rx;py=ry;break}}
   g.foods[fIdx]={x:px,y:py,ch:dc,ok:false};
  }
 }else{
  g.body.pop();
  if(g.body.some(s=>s.x===nx&&s.y===ny)){
   g.over=true;g.msg='💥 In dich selbst gebissen!';const h=gameHighs();if(g.score>(h.snake||0))h.snake=g.score;bumpDailyQuest('games',1);save();playFeedback(false);
   if(gameTimer){clearInterval(gameTimer);gameTimer=null}
   renderSnake();return;
  }
  g.body.unshift({x:nx,y:ny});
 }
 updateSnakeDom();
}
function startSnake(){
 stopGames();
 const w=pickSnakeWord();
 const g={kind:'snake',body:[{x:4,y:4},{x:3,y:4},{x:2,y:4}],dir:{x:1,y:0},nextDir:{x:1,y:0},word:w,target:[...w.jp],step:0,foods:[],hearts:3,score:0,wordsDone:0,paused:false,hint:false,msg:'',over:false};
 snakeSpawnFoods(g);gameState=g;renderSnake();
 gameTimer=setInterval(snakeTick,340);
}
function renderSnake(){
 const g=gameState;if(!g||g.kind!=='snake')return;
 const best=gameHighs().snake||0;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🐍 Wort-Snake</h2><span id="snHud" class="pill">❤️ ${g.hearts} · ⭐ ${g.score} · 🏆 ${best}</span></div><p style="margin:6px 0 2px;text-align:center">Bilde: <b id="snTargetDe">${esc(g.word.de)}</b>${g.hint?` <span class="muted">(${esc(g.word.rom)} · ${esc(g.word.jp)})</span>`:''}</p><div id="snSlots" class="sn-slots" lang="ja">${snakeSlotsInnerHtml(g)}</div><div id="snMsg" class="muted" style="text-align:center;font-size:12.5px;min-height:18px;margin-bottom:4px">${esc(g.msg)}</div><div id="snakeBoard" class="sn-board" aria-label="Wort-Snake Spielfeld">${snakeBoardInnerHtml(g)}</div>${g.over?`<div class="feedback" style="text-align:center"><b>Spiel vorbei!</b><br>Wörter: ${g.wordsDone} · Punkte: ${g.score} · Bestwert: ${best}</div><button id="snAgain" type="button" class="btn wide">Nochmal spielen</button>`:`<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0"><button id="snHintBtn" type="button" class="btn ${g.hint?'':'secondary'}" style="min-height:36px;padding:5px 12px;font-size:13px">💡 Hinweis</button><button id="snPause" type="button" class="btn secondary" style="min-height:36px;padding:5px 12px;font-size:13px">${g.paused?'▶ Weiter':'⏸ Pause'}</button></div><div class="sn-dpad"><span></span><button type="button" class="btn secondary" data-sn-dir="up" aria-label="Hoch">▲</button><span></span><button type="button" class="btn secondary" data-sn-dir="left" aria-label="Links">◀</button><button type="button" class="btn secondary" data-sn-dir="down" aria-label="Runter">▼</button><button type="button" class="btn secondary" data-sn-dir="right" aria-label="Rechts">▶</button></div><p class="muted" style="text-align:center;font-size:12px;margin:4px 0 0">Wände gehen durch · Pfeiltasten / WASD / Wischen</p>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#snAgain'))$('#snAgain').onclick=startSnake;
 if($('#snHintBtn'))$('#snHintBtn').onclick=()=>{g.hint=!g.hint;renderSnake()};
 if($('#snPause'))$('#snPause').onclick=()=>{g.paused=!g.paused;renderSnake()};
 const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 view.querySelectorAll('[data-sn-dir]').forEach(b=>b.onclick=()=>{const d=dirs[b.dataset.snDir];if(d)snakeSetDir(d[0],d[1])});
 const bd=$('#snakeBoard');
 if(bd&&!g.over){
  let sx=0,sy=0;
  bd.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY},{passive:true});
  bd.addEventListener('pointerup',e=>{if(!sx&&!sy)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=0;sy=0;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;if(Math.abs(dx)>Math.abs(dy))snakeSetDir(dx>0?1:-1,0);else snakeSetDir(0,dy>0?1:-1)},{passive:true});
 }
}
// Spiel 10: Solo-Scrabble (7x7)
const SCB_N=7;
let _scbDict=null;
function scrabbleDict(){
 if(_scbDict)return _scbDict;
 const map=new Map();
 for(const w of kanaWordPool('')){
  if(w.lvl==='B2')continue;
  if(!/^[あ-ん]{2,7}$/.test(w.jp)||/[ぁぃぅぇぉっゃゅょゎ]/.test(w.jp))continue;
  if(!map.has(w.jp))map.set(w.jp,{jp:w.jp,de:w.de,rom:w.rom});
 }
 _scbDict=map;return map;
}
const _SCB_P1=new Set([...'いうかきくこさしすたてとなにのはまみらりるん']);
const _SCB_P2=new Set([...'あえおけせそちつともひふほめもよれろ']);
const _SCB_P4=new Set([...'ぱぴぷぺぽぬねへむゆわ']);
function scbPts(ch){if(_SCB_P1.has(ch))return 1;if(_SCB_P2.has(ch))return 2;if(_SCB_P4.has(ch))return 4;return 3}
function scbBonus(r,c){
 if(r===3&&c===3)return'★';
 if((r===0||r===6)&&(c===0||c===6))return'2W';
 if(((r===1||r===5)&&(c===1||c===5))||((r===1||r===5)&&c===3)||(r===3&&(c===1||c===5)))return'2B';
 return'';
}
function scbBuildBag(dict){
 const freq={};for(const jp of dict.keys())for(const ch of jp)freq[ch]=(freq[ch]||0)+1;
 const entries=Object.entries(freq).sort((a,b)=>b[1]-a[1]),tot=entries.reduce((s,e)=>s+e[1],0)||1,bag=[];
 for(const [ch,cnt] of entries){const n=Math.max(1,Math.min(7,Math.round(cnt/tot*75)));for(let i=0;i<n;i++)bag.push(ch)}
 while(bag.length>75)bag.splice(Math.floor(Math.random()*bag.length),1);
 return rand(bag);
}
function validateScrabbleMove(board,placed,dict){
 if(!placed.length)return{ok:false,msg:'Lege zuerst mindestens 1 Stein aufs Brett.'};
 const hasLocked=board.some(row=>row.some(Boolean));
 const rows=new Set(placed.map(p=>p.r)),cols=new Set(placed.map(p=>p.c));
 if(rows.size>1&&cols.size>1)return{ok:false,msg:'Alle Steine eines Zuges müssen in einer Zeile oder Spalte liegen.'};
 const horiz=rows.size===1,pMap=new Map(placed.map(p=>[`${p.r},${p.c}`,p]));
 const getCell=(r,c)=>{if(r<0||r>=SCB_N||c<0||c>=SCB_N)return'';return board[r][c]||(pMap.get(`${r},${c}`)?.ch||'')};
 if(!hasLocked){
  if(!pMap.has('3,3'))return{ok:false,msg:'Der erste Zug muss über das Zentrum ★ gehen.'};
  if(placed.length<2)return{ok:false,msg:'Lege beim ersten Zug mindestens 2 Silben.'};
 }else{
  const touches=placed.some(p=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dr,dc])=>{const nr=p.r+dr,nc=p.c+dc;return nr>=0&&nr<SCB_N&&nc>=0&&nc<SCB_N&&!!board[nr][nc]}));
  if(!touches)return{ok:false,msg:'Neue Steine müssen an ein vorhandenes Wort angrenzen.'};
 }
 if(horiz){
  const r=placed[0].r,cs=placed.map(p=>p.c),minC=Math.min(...cs),maxC=Math.max(...cs);
  for(let c=minC;c<=maxC;c++)if(!getCell(r,c))return{ok:false,msg:'Zwischen den Steinen darf keine Lücke sein.'};
 }else{
  const c=placed[0].c,rs=placed.map(p=>p.r),minR=Math.min(...rs),maxR=Math.max(...rs);
  for(let r=minR;r<=maxR;r++)if(!getCell(r,c))return{ok:false,msg:'Zwischen den Steinen darf keine Lücke sein.'};
 }
 const readRun=(r,c,dr,dc)=>{
  let sr=r,sc=c;while(getCell(sr-dr,sc-dc)){sr-=dr;sc-=dc}
  const cells=[];let cr=sr,cc=sc;while(getCell(cr,cc)){cells.push({r:cr,c:cc,ch:getCell(cr,cc),isNew:pMap.has(`${cr},${cc}`)});cr+=dr;cc+=dc}
  return cells;
 };
 const words=[],seenKey=new Set();
 const addRun=cells=>{if(cells.length<2)return;const key=`${cells[0].r},${cells[0].c}-${cells[cells.length-1].r},${cells[cells.length-1].c}`;if(seenKey.has(key))return;seenKey.add(key);words.push(cells)};
 if(placed.length===1){
  addRun(readRun(placed[0].r,placed[0].c,0,1));
  addRun(readRun(placed[0].r,placed[0].c,1,0));
 }else if(horiz){
  addRun(readRun(placed[0].r,placed[0].c,0,1));
  for(const p of placed)addRun(readRun(p.r,p.c,1,0));
 }else{
  addRun(readRun(placed[0].r,placed[0].c,1,0));
  for(const p of placed)addRun(readRun(p.r,p.c,0,1));
 }
 if(!words.length)return{ok:false,msg:'Es entsteht kein Wort mit mindestens 2 Silben.'};
 let total=0;const found=[];
 for(const cells of words){
  const str=cells.map(x=>x.ch).join('');
  const entry=dict.get(str);
  if(!entry)return{ok:false,msg:`„${str}“ ist nicht im Wörterbuch.`};
  let pts=0,wMul=1;
  for(const cell of cells){
   let cp=scbPts(cell.ch);
   if(cell.isNew){const b=scbBonus(cell.r,cell.c);if(b==='2B')cp*=2;else if(b==='2W'||b==='★')wMul*=2}
   pts+=cp;
  }
  const wp=pts*wMul;total+=wp;found.push({jp:str,de:entry.de,pts:wp});
 }
 if(placed.length>=5)total+=15;
 return{ok:true,pts:total,words:found,bingo:placed.length>=5};
}
function canFormWord(word,counts){const need={};for(const ch of word){need[ch]=(need[ch]||0)+1;if(need[ch]>(counts[ch]||0))return false}return true}
function scrabbleFindHint(g){
 const dict=scrabbleDict(),hasLocked=g.board.some(row=>row.some(Boolean));
 const avail={};g.rack.forEach(ch=>{if(ch)avail[ch]=(avail[ch]||0)+1});
 if(!hasLocked){
  const cands=[...dict.values()].filter(w=>w.jp.length>=2&&w.jp.length<=5&&canFormWord(w.jp,avail)).sort((a,b)=>b.jp.length-a.jp.length);
  if(cands.length)return`💡 Tipp: „${cands[0].jp}“ (${cands[0].de}) mittig über ★ legen!`;
  return'💡 Kein Startwort gefunden – nutze 🔄 Tauschen.';
 }
 const wordsList=[...dict.values()].filter(w=>w.jp.length>=2&&w.jp.length<=5);
 for(let r=0;r<SCB_N;r++)for(let c=0;c<SCB_N;c++){
  const anc=g.board[r][c];if(!anc)continue;
  for(const [dr,dc] of [[0,1],[1,0]]){
   for(const w of wordsList){
    const chars=[...w.jp],idx=chars.indexOf(anc);if(idx<0)continue;
    const sr=r-dr*idx,sc=c-dc*idx,er=sr+dr*(chars.length-1),ec=sc+dc*(chars.length-1);
    if(sr<0||sc<0||er>=SCB_N||ec>=SCB_N)continue;
    const pool={...avail},placed=[];let fits=true;
    for(let i=0;i<chars.length;i++){
     const cr=sr+dr*i,cc=sc+dc*i,cur=g.board[cr][cc];
     if(cur){if(cur!==chars[i]){fits=false;break}}
     else{if(!pool[chars[i]]){fits=false;break}pool[chars[i]]--;placed.push({r:cr,c:cc,ch:chars[i]})}
    }
    if(!fits||!placed.length)continue;
    const v=validateScrabbleMove(g.board,placed,dict);
    if(v.ok)return`💡 Tipp: „${w.jp}“ (${w.de}) bringt +${v.pts} Pkt.!`;
   }
  }
 }
 return'💡 Kein passender Zug gefunden – probiere 🔄 Steine tauschen.';
}
function startScrabble(){
 stopGames();
 const dict=scrabbleDict(),bag=scbBuildBag(dict);
 const starters=pureHiraWords(2,4).filter(w=>dict.has(w.jp));
 const pick3=starters.filter(w=>w.jp.length===3);
 const starter=(pick3.length?pick3:starters)[Math.floor(Math.random()*(pick3.length?pick3.length:starters.length))]||{jp:'さくら',de:'Kirschblüte',rom:'sakura'};
 const rack=[...starter.jp];
 for(const ch of rack){const bi=bag.indexOf(ch);if(bi>=0)bag.splice(bi,1)}
 while(rack.length<7&&bag.length)rack.push(bag.pop());
 const g={kind:'scrabble',board:Array.from({length:SCB_N},()=>Array(SCB_N).fill('')),bag,rack:rand(rack),placed:[],selRack:null,score:0,words:[],msg:'Wähle unten einen Stein und tippe ein Feld (Start über ★).',over:false};
 gameState=g;renderScrabble();
}
function renderScrabble(){
 const g=gameState;if(!g||g.kind!=='scrabble')return;
 const best=gameHighs().scrabble||0,pMap=new Map(g.placed.map(p=>[`${p.r},${p.c}`,p])),usedIdx=new Set(g.placed.map(p=>p.ri));
 let boardHtml='';
 for(let r=0;r<SCB_N;r++)for(let c=0;c<SCB_N;c++){
  const lock=g.board[r][c],st=pMap.get(`${r},${c}`),b=scbBonus(r,c);
  if(st)boardHtml+=`<button type="button" class="scb-cell scb-staged" data-scb-cell="${r},${c}" lang="ja">${esc(st.ch)}<span class="scb-pts">${scbPts(st.ch)}</span></button>`;
  else if(lock)boardHtml+=`<button type="button" class="scb-cell scb-locked" data-scb-cell="${r},${c}" lang="ja" disabled>${esc(lock)}<span class="scb-pts">${scbPts(lock)}</span></button>`;
  else boardHtml+=`<button type="button" class="scb-cell${b==='2W'||b==='★'?' scb-b2w':b==='2B'?' scb-b2b':''}" data-scb-cell="${r},${c}" aria-label="Feld ${r+1},${c+1}">${b?`<span class="scb-bonus">${b}</span>`:''}</button>`;
 }
 const rackHtml=g.rack.map((ch,i)=>{
  if(!ch)return'<div class="scb-tile used"></div>';
  const isUsed=usedIdx.has(i),isSel=g.selRack===i;
  return`<button type="button" class="scb-tile${isSel?' sel':''}${isUsed?' used':''}" data-scb-rack="${i}" lang="ja" ${isUsed||g.over?'disabled':''}>${esc(ch)}<span class="scb-pts">${scbPts(ch)}</span></button>`;
 }).join('');
 const recent=g.words.slice(-6).reverse();
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🀄 Solo-Scrabble</h2><span class="pill">⭐ ${g.score} · 🎒 ${g.bag.length} · 🏆 ${best}</span></div><div id="scbBoard" class="scb-board">${boardHtml}</div><div id="scbRack" class="scb-rack">${rackHtml}</div><div id="scbMsg" class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<div class="feedback" style="text-align:center"><b>Spiel beendet!</b> · ${g.words.length} Wörter · ${g.score} Punkte · Bestwert: ${best}</div><button id="scbAgain" type="button" class="btn wide">Neues Spiel</button>`:`<div class="grid" style="grid-template-columns:1fr 1fr;gap:6px;margin-top:6px"><button id="scbPlay" type="button" class="btn" ${g.placed.length?'':'disabled'}>✓ Zug prüfen</button><button id="scbUndo" type="button" class="btn secondary" ${g.placed.length?'':'disabled'}>↩ Zurück</button></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:6px"><button id="scbSwap" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px" ${g.bag.length?'':'disabled'}>🔄 Tauschen</button><button id="scbHint" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">💡 Tipp</button><button id="scbFinish" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">🏁 Beenden</button></div>`}${recent.length?`<div style="margin-top:10px;font-size:12.5px"><b>Gelegte Wörter:</b><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">${recent.map(w=>`<span class="pill" lang="ja">${esc(w.jp)} · ${esc(w.de)} (+${w.pts})</span>`).join('')}</div></div>`:''}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#scbAgain'))$('#scbAgain').onclick=startScrabble;
 view.querySelectorAll('[data-scb-rack]').forEach(b=>b.onclick=()=>{if(g.over)return;const i=Number(b.dataset.scbRack);g.selRack=g.selRack===i?null:i;renderScrabble()});
 view.querySelectorAll('[data-scb-cell]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const [r,c]=b.dataset.scbCell.split(',').map(Number);
  const pi=g.placed.findIndex(p=>p.r===r&&p.c===c);
  if(pi>=0){g.selRack=g.placed[pi].ri;g.placed.splice(pi,1);renderScrabble();return}
  if(g.board[r][c]||g.selRack===null)return;
  const ch=g.rack[g.selRack];if(!ch)return;
  g.placed.push({r,c,ch,ri:g.selRack});g.selRack=null;renderScrabble();
 });
 if($('#scbUndo'))$('#scbUndo').onclick=()=>{g.placed=[];g.selRack=null;g.msg='Steine zurückgelegt.';renderScrabble()};
 if($('#scbHint'))$('#scbHint').onclick=()=>{g.msg=scrabbleFindHint(g);renderScrabble()};
 if($('#scbSwap'))$('#scbSwap').onclick=()=>{
  if(!g.bag.length)return;
  const used=new Set(g.placed.map(p=>p.ri)),keep=[],swap=[];
  g.rack.forEach((ch,i)=>{if(!ch)return;if(used.has(i))keep.push(ch);else swap.push(ch)});
  g.placed=[];g.selRack=null;
  const newBag=rand([...g.bag,...swap]),newRack=[];
  while(newRack.length<7&&newBag.length)newRack.push(newBag.pop());
  g.bag=newBag;g.rack=newRack;g.msg=`🔄 ${swap.length} Steine neu gezogen.`;renderScrabble();
 };
 if($('#scbFinish'))$('#scbFinish').onclick=()=>{
  g.over=true;g.placed=[];g.selRack=null;const h=gameHighs();if(g.score>(h.scrabble||0))h.scrabble=g.score;
  if(g.words.length)bumpDailyQuest('games',1);save();renderScrabble();
 };
 if($('#scbPlay'))$('#scbPlay').onclick=()=>{
  const res=validateScrabbleMove(g.board,g.placed,scrabbleDict());
  if(!res.ok){g.msg='❌ '+res.msg;playFeedback(false);renderScrabble();return}
  for(const p of g.placed){g.board[p.r][p.c]=p.ch;g.rack[p.ri]=g.bag.length?g.bag.pop():''}
  g.placed=[];g.selRack=null;g.score+=res.pts;g.words.push(...res.words);
  const h=gameHighs();if(g.score>(h.scrabble||0))h.scrabble=g.score;
  state.xp+=Math.min(30,res.pts);recordActivity('answers',1,Math.min(30,res.pts));bumpDailyQuest('games',1);streak();save();playFeedback(true);
  g.msg=`🎉 +${res.pts} Pkt.${res.bingo?' (Bingo +15!)':''}: `+res.words.map(w=>`${w.jp} (${w.de})`).join(', ');
  renderScrabble();
 };
}
// Spiel 11: Kana-Suchsel (8x8)
const SU_N=8;
function startSuchsel(){
 stopGames();
 const grid=Array.from({length:SU_N},()=>Array(SU_N).fill(''));
 const pool=rand(pureHiraWords(2,5)).filter(w=>w.jp.length>=2&&w.jp.length<=5);
 const placed=[],seen=new Set();
 for(const w of pool){
  if(placed.length>=5)break;if(seen.has(w.jp))continue;
  const chars=[...w.jp];let ok=false;
  for(let t=0;t<60;t++){
   const horiz=Math.random()<0.5,dr=horiz?0:1,dc=horiz?1:0;
   const sr=Math.floor(Math.random()*(SU_N-(horiz?0:chars.length-1)));
   const sc=Math.floor(Math.random()*(SU_N-(horiz?chars.length-1:0)));
   let fits=true;
   for(let i=0;i<chars.length;i++){const cur=grid[sr+dr*i][sc+dc*i];if(cur&&cur!==chars[i]){fits=false;break}}
   if(!fits)continue;
   const cells=[];
   for(let i=0;i<chars.length;i++){grid[sr+dr*i][sc+dc*i]=chars[i];cells.push(`${sr+dr*i},${sc+dc*i}`)}
   placed.push({jp:w.jp,de:w.de,rom:w.rom,cells,sr,sc,found:false});seen.add(w.jp);ok=true;break;
  }
  if(!ok)continue;
 }
 for(let r=0;r<SU_N;r++)for(let c=0;c<SU_N;c++)if(!grid[r][c])grid[r][c]=HIRA_COMMON[Math.floor(Math.random()*HIRA_COMMON.length)];
 gameState={kind:'suchsel',grid,words:placed,sel:null,hintKey:'',msg:'Tippe Start- und Endfeld eines Wortes an (waagerecht/senkrecht).',over:false};
 renderSuchsel();
}
function renderSuchsel(){
 const g=gameState;if(!g||g.kind!=='suchsel')return;
 const best=gameHighs().suchsel||0,foundSet=new Set();
 g.words.forEach(w=>{if(w.found)w.cells.forEach(k=>foundSet.add(k))});
 const doneCount=g.words.filter(w=>w.found).length;
 let gridHtml='';
 for(let r=0;r<SU_N;r++)for(let c=0;c<SU_N;c++){
  const k=`${r},${c}`,isSel=g.sel&&g.sel.r===r&&g.sel.c===c,isF=foundSet.has(k),isH=g.hintKey===k;
  gridHtml+=`<button type="button" class="su-cell${isF?' found':''}${isSel?' sel':''}${isH?' hint':''}" data-su-c="${k}" lang="ja">${esc(g.grid[r][c])}</button>`;
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🔍 Kana-Suchsel</h2><span class="pill">✅ ${doneCount}/${g.words.length} · 🏆 ${best}</span></div><div class="su-grid">${gridHtml}</div><div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${g.words.map(w=>`<span class="pill" style="${w.found?'background:var(--ok-bg);border-color:var(--ok-border);text-decoration:line-through':''}">${w.found?`✓ ${esc(w.jp)} = `:''}${esc(w.de)}</span>`).join('')}</div>${g.over?`<button id="suAgain" type="button" class="btn wide">Neues Suchsel</button>`:`<div class="grid"><button id="suHintBtn" type="button" class="btn secondary">💡 Tipp</button><button id="suNew" type="button" class="btn secondary">↻ Neu</button></div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#suAgain'))$('#suAgain').onclick=startSuchsel;
 if($('#suNew'))$('#suNew').onclick=startSuchsel;
 if($('#suHintBtn'))$('#suHintBtn').onclick=()=>{const w=g.words.find(x=>!x.found);if(w){g.hintKey=`${w.sr},${w.sc}`;g.msg=`💡 „${w.de}“ startet bei der markierten Silbe (${g.grid[w.sr][w.sc]}).`}renderSuchsel()};
 view.querySelectorAll('[data-su-c]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const [r,c]=b.dataset.suC.split(',').map(Number);
  if(!g.sel){g.sel={r,c};g.hintKey='';renderSuchsel();return}
  if(g.sel.r===r&&g.sel.c===c){g.sel=null;renderSuchsel();return}
  if(g.sel.r!==r&&g.sel.c!==c){g.sel={r,c};g.msg='Nur waagerecht oder senkrecht – neue Startzelle gewählt.';renderSuchsel();return}
  const dr=Math.sign(r-g.sel.r),dc=Math.sign(c-g.sel.c);
  const line=[];let cr=g.sel.r,cc=g.sel.c;
  while(true){line.push(g.grid[cr][cc]);if(cr===r&&cc===c)break;cr+=dr;cc+=dc}
  const fwd=line.join(''),rev=[...line].reverse().join('');
  const hit=g.words.find(w=>!w.found&&(w.jp===fwd||w.jp===rev));
  g.sel=null;
  if(hit){
   hit.found=true;playFeedback(true);g.msg=`🎉 Gefunden: ${hit.jp} (${hit.rom}) = ${hit.de}`;
   if(g.words.every(w=>w.found)){g.over=true;const h=gameHighs();h.suchsel=(h.suchsel||0)+1;state.xp+=25;recordActivity('answers',1,25);bumpDailyQuest('games',1);streak();save();g.msg='🏆 Alle 5 Wörter gefunden! +25 XP'}
  }else{g.msg=`❌ „${fwd}“ ist keines der gesuchten Wörter.`;playFeedback(false)}
  renderSuchsel();
 });
}
// Spiel 12: Kana-Wabe (Spelling Bee)
function startWabe(){
 stopGames();
 const dict=scrabbleDict(),allWords=[...dict.values()],seeds=rand(pureHiraWords(4,5));
 let best=null;
 for(let t=0;t<15;t++){
  const seed=seeds[t%seeds.length]||{jp:'さくらんぼ'};
  const set=new Set([...seed.jp]);
  for(const ch of rand(HIRA_COMMON)){if(set.size>=7)break;set.add(ch)}
  const letters=[...set].slice(0,7),ctr=letters[0],allowed=new Set(letters);
  const valid=allWords.filter(w=>w.jp.length>=2&&w.jp.includes(ctr)&&[...w.jp].every(ch=>allowed.has(ch)));
  if(!best||valid.length>best.valid.length)best={ctr,outer:letters.slice(1),valid};
  if(valid.length>=14)break;
 }
 if(!best)best={ctr:'あ',outer:[...'いめかさたな'],valid:allWords.filter(w=>w.jp.includes('あ')&&[...w.jp].every(c=>'あいめかさたな'.includes(c)))};
 gameState={kind:'wabe',ctr:best.ctr,outer:best.outer,valid:best.valid,found:[],cur:'',score:0,msg:'Bilde Wörter mit der mittleren Pflicht-Silbe!'};
 renderWabe();
}
function renderWabe(){
 const g=gameState;if(!g||g.kind!=='wabe')return;
 const best=gameHighs().wabe||0,o=g.outer;
 const hexBtn=(ch,ctr=false)=>`<button type="button" class="wb-hex${ctr?' ctr':''}" data-wb-k="${esc(ch)}" lang="ja">${esc(ch)}</button>`;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🍯 Kana-Wabe</h2><span class="pill">⭐ ${g.score} · ${g.found.length}/${g.valid.length} · 🏆 ${best}</span></div><div id="wbCur" lang="ja" style="min-height:44px;margin:8px 0;padding:8px;border:2px dashed var(--border);border-radius:12px;text-align:center;font-size:22px;font-weight:800">${g.cur?esc(g.cur):'<span class="muted" style="font-size:13px">Silben antippen…</span>'}</div><div class="wb-hive"><div class="wb-row">${hexBtn(o[0])}${hexBtn(o[1])}</div><div class="wb-row">${hexBtn(o[2])}${hexBtn(g.ctr,true)}${hexBtn(o[3])}</div><div class="wb-row">${hexBtn(o[4])}${hexBtn(o[5])}</div></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:6px;margin-top:6px"><button id="wbSubmit" type="button" class="btn" ${g.cur.length>=2?'':'disabled'}>✓ Prüfen</button><button id="wbDel" type="button" class="btn secondary" ${g.cur?'':'disabled'}>⌫ Löschen</button></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:6px"><button id="wbShuf" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">🔀 Mischen</button><button id="wbHint" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">💡 Tipp</button><button id="wbNew" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">↻ Neu</button></div><div id="wbMsg" class="feedback" style="text-align:center;font-size:13px;margin:8px 0">${esc(g.msg)}</div>${g.found.length?`<div style="display:flex;flex-wrap:wrap;gap:5px">${g.found.slice().reverse().map(w=>`<span class="pill" lang="ja">${esc(w.jp)} = ${esc(w.de)}</span>`).join('')}</div>`:''}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 view.querySelectorAll('[data-wb-k]').forEach(b=>b.onclick=()=>{if(g.cur.length>=7)return;g.cur+=b.dataset.wbK;renderWabe()});
 if($('#wbDel'))$('#wbDel').onclick=()=>{g.cur=[...g.cur].slice(0,-1).join('');renderWabe()};
 if($('#wbShuf'))$('#wbShuf').onclick=()=>{g.outer=rand(g.outer);renderWabe()};
 if($('#wbNew'))$('#wbNew').onclick=startWabe;
 if($('#wbHint'))$('#wbHint').onclick=()=>{const w=g.valid.find(x=>!g.found.some(f=>f.jp===x.jp));g.msg=w?`💡 Tipp: Bedeutung „${w.de}“ (${w.jp.length} Silben, beginnt mit ${[...w.jp][0]})`:'🏆 Du hast schon alle Wörter gefunden!';renderWabe()};
 if($('#wbSubmit'))$('#wbSubmit').onclick=()=>{
  const str=g.cur;g.cur='';
  if(!str.includes(g.ctr)){g.msg=`❌ Die Pflicht-Silbe „${g.ctr}“ muss vorkommen.`;playFeedback(false);renderWabe();return}
  if(g.found.some(f=>f.jp===str)){g.msg=`„${str}“ hast du schon gefunden.`;renderWabe();return}
  const hit=g.valid.find(w=>w.jp===str);
  if(hit){const pts=hit.jp.length*2+(hit.jp.length>=4?5:0);g.found.push(hit);g.score+=pts;const h=gameHighs();if(g.score>(h.wabe||0))h.wabe=g.score;state.xp+=10;recordActivity('answers',1,10);bumpDailyQuest('games',1);streak();save();playFeedback(true);g.msg=`🎉 ${hit.jp} = ${hit.de} (+${pts} Pkt.)`}
  else{g.msg=`❌ „${str}“ ist nicht im Wörterbuch.`;playFeedback(false)}
  renderWabe();
 };
}
// Spiel 13: 4x4-Verbindungen (Connections)
function startConn(){
 stopGames();
 const cands=rand(units.filter(u=>!['hira','kata','sentences','grammar'].includes(u.id)));
 const build=useFilter=>{
  const gs=[],usedJp=new Set();
  for(const u of cands){
   if(gs.length>=4)break;
   const items=[];
   for(let i=0;i<u.items.length;i++){
    const lv=wordLevel(u,i);
    if(lv==='B2'&&state.gamePool!=='B2')continue;
    if(useFilter&&!matchesGamePool(u,i,lv))continue;
    const jp=u.items[i][0];if(!jp||jp.includes(' ')||jp.length>6||usedJp.has(jp))continue;
    if(!items.some(x=>x.jp===jp))items.push({jp,de:u.items[i][1]});
   }
   if(items.length>=4){
    const pick=rand(items).slice(0,4);pick.forEach(x=>usedJp.add(x.jp));
    gs.push({id:gs.length,title:`${u.icon} ${u.title}`,items:pick,solved:false});
   }
  }
  return gs;
 };
 let groups=build(true);if(groups.length<4)groups=build(false);
 const tiles=rand(groups.flatMap(gr=>gr.items.map(it=>({jp:it.jp,de:it.de,gid:gr.id}))));
 gameState={kind:'conn',groups,tiles,sel:[],lives:4,showDe:false,msg:'Finde 4 Gruppen à 4 thematisch passende Wörter.',over:false,won:false};
 renderConn();
}
function renderConn(){
 const g=gameState;if(!g||g.kind!=='conn')return;
 const best=gameHighs().conn||0,solvedGroups=g.groups.filter(x=>x.solved);
 const remTiles=g.tiles.filter(t=>!g.groups[t.gid].solved);
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🟦 4×4-Verbindungen</h2><span class="pill">❤️ ${g.lives} · 🏆 ${best}</span></div>${solvedGroups.map(gr=>`<div class="cn-solved"><b>${esc(gr.title)}</b><div lang="ja">${gr.items.map(x=>esc(x.jp)).join(' · ')}</div></div>`).join('')}${remTiles.length?`<div class="cn-grid">${remTiles.map(t=>{const idx=g.tiles.indexOf(t),isSel=g.sel.includes(idx);return`<button type="button" class="cn-tile${isSel?' sel':''}" data-cn-i="${idx}" lang="ja"><span>${esc(t.jp)}</span>${g.showDe?`<small class="muted" style="font-size:10px;font-weight:500">${esc(t.de)}</small>`:''}</button>`}).join('')}</div>`:''}<div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<div style="margin:6px 0">${g.groups.filter(x=>!x.solved).map(gr=>`<div class="cn-solved" style="opacity:.85"><b>${esc(gr.title)}</b><div lang="ja">${gr.items.map(x=>`${esc(x.jp)} (${esc(x.de)})`).join(' · ')}</div></div>`).join('')}</div><button id="cnAgain" type="button" class="btn wide">Neue Runde</button>`:`<div class="grid" style="grid-template-columns:1fr 1fr;gap:6px"><button id="cnSubmit" type="button" class="btn" ${g.sel.length===4?'':'disabled'}>✓ Gruppe prüfen</button><button id="cnClear" type="button" class="btn secondary" ${g.sel.length?'':'disabled'}>↺ Leeren</button></div><button id="cnDeToggle" type="button" class="btn secondary wide" style="margin-top:6px;font-size:13px">${g.showDe?'🙈 Deutsch ausblenden':'💡 Deutsch anzeigen'}</button>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#cnAgain'))$('#cnAgain').onclick=startConn;
 if($('#cnClear'))$('#cnClear').onclick=()=>{g.sel=[];renderConn()};
 if($('#cnDeToggle'))$('#cnDeToggle').onclick=()=>{g.showDe=!g.showDe;renderConn()};
 view.querySelectorAll('[data-cn-i]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const idx=Number(b.dataset.cnI),pos=g.sel.indexOf(idx);
  if(pos>=0)g.sel.splice(pos,1);else if(g.sel.length<4)g.sel.push(idx);
  renderConn();
 });
 if($('#cnSubmit'))$('#cnSubmit').onclick=()=>{
  if(g.sel.length!==4)return;
  const counts={};g.sel.forEach(i=>{const gid=g.tiles[i].gid;counts[gid]=(counts[gid]||0)+1});
  const top=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0],hitGid=Number(top[0]),cnt=top[1];
  if(cnt===4){
   g.groups[hitGid].solved=true;g.sel=[];playFeedback(true);g.msg=`🎉 Richtig! Gruppe: ${g.groups[hitGid].title}`;
   if(g.groups.every(x=>x.solved)){g.over=true;g.won=true;const h=gameHighs();h.conn=(h.conn||0)+1;state.xp+=30;recordActivity('answers',1,30);bumpDailyQuest('games',1);streak();save();g.msg='🏆 Alle 4 Verbindungen gefunden! +30 XP'}
  }else{
   g.lives--;g.sel=[];playFeedback(false);g.msg=cnt===3?'🔥 Fast! 3 von 4 passen zur selben Gruppe.':'❌ Diese 4 passen noch nicht zusammen.';
   if(g.lives<=0){g.over=true;g.won=false;bumpDailyQuest('games',1);save();g.msg='Keine Versuche mehr – hier sind die Lösungen.'}
  }
  renderConn();
 };
}
// Spiel 14: Mini-Kreuzworträtsel (6x6)
const CR_N=6;
function buildCrossLayout(){
 const dict=scrabbleDict(),all=rand([...dict.values()].filter(w=>w.jp.length>=2&&w.jp.length<=5));
 for(let attempt=0;attempt<20;attempt++){
  const grid=Array.from({length:CR_N},()=>Array(CR_N).fill('')),words=[];
  const base=all.find(w=>w.jp.length>=3&&w.jp.length<=5);if(!base)break;
  const bc=[...base.jp],br=2,bcol=Math.floor((CR_N-bc.length)/2);
  for(let i=0;i<bc.length;i++)grid[br][bcol+i]=bc[i];
  words.push({jp:base.jp,de:base.de,r:br,c:bcol,dir:'h'});
  const canPlace=(jp,r,c,dir)=>{
   const chs=[...jp],dr=dir==='v'?1:0,dc=dir==='h'?1:0;
   if(r<0||c<0||r+dr*(chs.length-1)>=CR_N||c+dc*(chs.length-1)>=CR_N)return false;
   if(r-dr>=0&&c-dc>=0&&grid[r-dr][c-dc])return false;
   const er=r+dr*chs.length,ec=c+dc*chs.length;if(er<CR_N&&ec<CR_N&&grid[er][ec])return false;
   let cross=0;
   for(let i=0;i<chs.length;i++){
    const cr=r+dr*i,cc=c+dc*i,cur=grid[cr][cc];
    if(cur){if(cur!==chs[i])return false;cross++}
    else{
     const pr1=cr+dc,pc1=cc+dr,pr2=cr-dc,pc2=cc-dr;
     if((pr1<CR_N&&pc1<CR_N&&grid[pr1][pc1])||(pr2>=0&&pc2>=0&&grid[pr2][pc2]))return false;
    }
   }
   return cross===1;
  };
  for(let col=bcol;col<bcol+bc.length&&words.length<4;col++){
   const anchor=grid[br][col];
   const cand=rand(all).find(w=>!words.some(x=>x.jp===w.jp)&&[...w.jp].includes(anchor)&&[...w.jp].some((ch,idx)=>ch===anchor&&canPlace(w.jp,br-idx,col,'v')));
   if(!cand)continue;
   const idx=[...cand.jp].findIndex((ch,i)=>ch===anchor&&canPlace(cand.jp,br-i,col,'v'));
   if(idx>=0){const sr=br-idx;[...cand.jp].forEach((ch,i)=>grid[sr+i][col]=ch);words.push({jp:cand.jp,de:cand.de,r:sr,c:col,dir:'v'})}
  }
  if(words.length>=3)return{grid,words};
 }
 // Fallback A1-Kreuzworträtsel
 const g=Array.from({length:CR_N},()=>Array(CR_N).fill(''));
 [['ねこ',2,1,'h'],['ねつ',2,1,'v'],['こえ',2,2,'v']].forEach(([jp,r,c,d])=>[...jp].forEach((ch,i)=>g[r+(d==='v'?i:0)][c+(d==='h'?i:0)]=ch));
 return{grid:g,words:[{jp:'ねこ',de:'Katze',r:2,c:1,dir:'h'},{jp:'ねつ',de:'Fieber',r:2,c:1,dir:'v'},{jp:'こえ',de:'Stimme',r:2,c:2,dir:'v'}]};
}
function startCross(){
 stopGames();
 const layout=buildCrossLayout(),sol=layout.grid,user=Array.from({length:CR_N},()=>Array(CR_N).fill(''));
 const nums={};layout.words.forEach((w,i)=>{w.num=i+1;const k=`${w.r},${w.c}`;if(!nums[k])nums[k]=w.num});
 const targetChars=[...new Set(sol.flat().filter(Boolean))];
 const keys=kanaKeys(targetChars.join(''),15);
 const first=layout.words[0];
 gameState={kind:'cross',sol,user,words:layout.words,nums,keys,sel:{r:first.r,c:first.c},checked:false,over:false,msg:'Wähle ein Feld und tippe die passende Silbe ein.'};
 renderCross();
}
function renderCross(){
 const g=gameState;if(!g||g.kind!=='cross')return;
 const best=gameHighs().cross||0;
 let gridHtml='';
 for(let r=0;r<CR_N;r++)for(let c=0;c<CR_N;c++){
  if(!g.sol[r][c]){gridHtml+='<div class="cr-blk"></div>';continue}
  const k=`${r},${c}`,isSel=g.sel&&g.sel.r===r&&g.sel.c===c,u=g.user[r][c];
  const st=g.checked&&u?(u===g.sol[r][c]?' ok':' bad'):'';
  gridHtml+=`<button type="button" class="cr-cell${isSel?' sel':''}${st}" data-cr-c="${k}" lang="ja">${g.nums[k]?`<span class="cr-num">${g.nums[k]}</span>`:''}${esc(u)}</button>`;
 }
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">✏️ Mini-Kreuzwort</h2><span class="pill">🏆 ${best}</span></div><div class="cr-grid">${gridHtml}</div><div style="display:grid;gap:4px;font-size:12.5px;margin:6px 0">${g.words.map(w=>`<div><b>${w.num}. ${w.dir==='h'?'→':'↓'}</b> ${esc(w.de)} <span class="muted">(${w.jp.length} Silben)</span></div>`).join('')}</div><div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<button id="crAgain" type="button" class="btn wide">Neues Kreuzwort</button>`:`<div class="kana-kbd" lang="ja">${g.keys.map(ch=>`<button type="button" class="kana-key" data-cr-k="${ch}">${ch}</button>`).join('')}</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:6px"><button id="crCheck" type="button" class="btn" style="font-size:12.5px;padding:8px 4px">✓ Prüfen</button><button id="crHint" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">💡 Tipp</button><button id="crDel" type="button" class="btn secondary" style="font-size:12.5px;padding:8px 4px">⌫ Leeren</button></div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#crAgain'))$('#crAgain').onclick=startCross;
 view.querySelectorAll('[data-cr-c]').forEach(b=>b.onclick=()=>{if(g.over)return;const [r,c]=b.dataset.crC.split(',').map(Number);g.sel={r,c};renderCross()});
 if($('#crDel'))$('#crDel').onclick=()=>{if(!g.sel||g.over)return;g.user[g.sel.r][g.sel.c]='';g.checked=false;renderCross()};
 if($('#crHint'))$('#crHint').onclick=()=>{if(!g.sel||g.over)return;g.user[g.sel.r][g.sel.c]=g.sol[g.sel.r][g.sel.c];g.checked=false;g.msg='💡 Silbe eingetragen.';renderCross()};
 view.querySelectorAll('[data-cr-k]').forEach(b=>b.onclick=()=>{
  if(!g.sel||g.over)return;g.user[g.sel.r][g.sel.c]=b.dataset.crK;g.checked=false;
  const active=g.words.find(w=>{const dr=w.dir==='v'?1:0,dc=w.dir==='h'?1:0;for(let i=0;i<w.jp.length;i++){if(w.r+dr*i===g.sel.r&&w.c+dc*i===g.sel.c)return true}return false});
  if(active){const dr=active.dir==='v'?1:0,dc=active.dir==='h'?1:0;for(let i=0;i<active.jp.length;i++){const nr=active.r+dr*i,nc=active.c+dc*i;if(!g.user[nr][nc]){g.sel={r:nr,c:nc};break}}}
  renderCross();
 });
 if($('#crCheck'))$('#crCheck').onclick=()=>{
  g.checked=true;let ok=true,filled=0,tot=0;
  for(let r=0;r<CR_N;r++)for(let c=0;c<CR_N;c++)if(g.sol[r][c]){tot++;if(g.user[r][c])filled++;if(g.user[r][c]!==g.sol[r][c])ok=false}
  if(ok){g.over=true;const h=gameHighs();h.cross=(h.cross||0)+1;state.xp+=30;recordActivity('answers',1,30);bumpDailyQuest('games',1);streak();save();playFeedback(true);g.msg='🏆 Perfekt gelöst! +30 XP'}
  else{playFeedback(false);g.msg=`Noch ${tot-filled>0?(tot-filled)+' Felder leer / ':''}rot markierte Felder prüfen.`}
  renderCross();
 };
}
// Spiel 15: Sushi-Fließband (Kaiten-Sushi)
function sushiNextRound(g){
 const pool=rand(pureHiraWords(2,5));
 g.target=pool[0]||{jp:'えき',de:'Bahnhof',rom:'eki'};
 const decoys=pool.slice(1,4);
 const items=rand([g.target,...decoys]);
 g.plates=items.map((w,i)=>({id:i+1,jp:w.jp,de:w.de,ok:w.jp===g.target.jp,x:96+i*36}));
}
function sushiUpdateDom(){
 const g=gameState;if(!g||g.kind!=='sushi')return;
 const belt=$('#suBelt'),hd=$('#suHud'),tg=$('#suTargetDe'),ms=$('#suMsg');
 if(hd)hd.textContent=`❤️ ${g.hearts} · ⭐ ${g.score} · 🔥 ${g.kombo} · 🏆 ${gameHighs().sushi||0}`;
 if(tg)tg.textContent=g.target.de;
 if(ms)ms.textContent=g.msg||'';
 if(belt)belt.innerHTML=g.plates.map(p=>`<button type="button" class="su-plate" data-su-pid="${p.id}" lang="ja" style="left:${p.x.toFixed(1)}%">🍣 ${esc(p.jp)}</button>`).join('');
}
function sushiTick(){
 const g=gameState;if(!g||g.kind!=='sushi'||g.over){if(gameTimer){clearInterval(gameTimer);gameTimer=null}return}
 if(g.paused)return;
 const speed=Math.min(5.2,2.2+g.score*0.03);
 g.plates.forEach(p=>{p.x-=speed});
 const missed=g.plates.find(p=>p.ok&&p.x<-24);
 if(missed){
  g.hearts--;g.kombo=0;playFeedback(false);g.msg=`Verpasst! „${g.target.de}“ = ${g.target.jp}`;
  if(g.hearts<=0){g.over=true;const h=gameHighs();if(g.score>(h.sushi||0))h.sushi=g.score;bumpDailyQuest('games',1);save();clearInterval(gameTimer);gameTimer=null;renderSushi();return}
  sushiNextRound(g);
 }
 g.plates=g.plates.filter(p=>p.x>=-28);
 sushiUpdateDom();
}
function startSushi(){
 stopGames();
 const g={kind:'sushi',target:{jp:'えき',de:'Bahnhof'},plates:[],hearts:3,score:0,kombo:0,paused:false,msg:'Tippe den passenden Teller an!',over:false};
 sushiNextRound(g);gameState=g;renderSushi();
 gameTimer=setInterval(sushiTick,180);
}
function renderSushi(){
 const g=gameState;if(!g||g.kind!=='sushi')return;
 const best=gameHighs().sushi||0;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🍣 Sushi-Fließband</h2><span id="suHud" class="pill">❤️ ${g.hearts} · ⭐ ${g.score} · 🔥 ${g.kombo} · 🏆 ${best}</span></div><p style="text-align:center;margin:8px 0">Bestellung: <b id="suTargetDe">${esc(g.target.de)}</b></p><div id="suBelt" class="su-belt"></div><div id="suMsg" class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<div class="feedback" style="text-align:center"><b>Spiel vorbei!</b> · Punkte: ${g.score} · Bestwert: ${best}</div><button id="suAgain" type="button" class="btn wide">Nochmal spielen</button>`:`<button id="suPause" type="button" class="btn secondary wide">${g.paused?'▶ Weiter':'⏸ Pause'}</button>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();sushiUpdateDom();
 if($('#suAgain'))$('#suAgain').onclick=startSushi;
 if($('#suPause'))$('#suPause').onclick=()=>{g.paused=!g.paused;renderSushi()};
 const belt=$('#suBelt');
 if(belt&&!g.over)belt.addEventListener('click',e=>{
  const btn=e.target.closest('[data-su-pid]');if(!btn||g.paused||g.over)return;
  const p=g.plates.find(x=>x.id===Number(btn.dataset.suPid));if(!p)return;
  if(p.ok){
   g.score+=10+g.kombo*2;g.kombo++;const h=gameHighs();if(g.score>(h.sushi||0))h.sushi=g.score;
   state.xp+=10;recordActivity('answers',1,10);bumpDailyQuest('games',1);streak();save();playFeedback(true);
   g.msg=`🎉 Lecker! ${p.jp} = ${p.de}`;sushiNextRound(g);sushiUpdateDom();
  }else{
   g.hearts--;g.kombo=0;playFeedback(false);g.msg=`❌ Falscher Teller! Das war „${p.de}“.`;
   if(g.hearts<=0){g.over=true;const h=gameHighs();if(g.score>(h.sushi||0))h.sushi=g.score;bumpDailyQuest('games',1);save();if(gameTimer){clearInterval(gameTimer);gameTimer=null}renderSushi();return}
   g.plates=g.plates.filter(x=>x.id!==p.id);sushiUpdateDom();
  }
 });
}
// Spiel 16: Silben-Bombe (10-Sek.-Kettenreaktion)
function bombeNext(g){
 const pool=pureHiraWords(2,5),byHead={};
 for(const w of pool){const h=[...w.jp][0];if(!byHead[h])byHead[h]=[];byHead[h].push(w)}
 const heads=Object.keys(byHead).filter(h=>byHead[h].length>=3);
 const head=heads[Math.floor(Math.random()*heads.length)]||'あ';
 const good=rand(byHead[head]).slice(0,2);
 const bad=rand(pool.filter(w=>[...w.jp][0]!==head)).slice(0,4);
 g.head=head;g.opts=rand([...good,...bad]);g.maxMs=Math.max(5000,10000-g.score*250);g.timeMs=g.maxMs;
}
function bombeTick(){
 const g=gameState;if(!g||g.kind!=='bombe'||g.over){if(gameTimer){clearInterval(gameTimer);gameTimer=null}return}
 g.timeMs-=100;
 const fill=$('#bmFill'),sec=$('#bmSec');
 if(fill)fill.style.width=Math.max(0,g.timeMs/g.maxMs*100)+'%';
 if(sec)sec.textContent=(Math.max(0,g.timeMs)/1000).toFixed(1)+' s';
 if(g.timeMs<=0){g.over=true;g.msg='💥 Bumm! Zeit abgelaufen.';const h=gameHighs();if(g.score>(h.bombe||0))h.bombe=g.score;bumpDailyQuest('games',1);save();playFeedback(false);clearInterval(gameTimer);gameTimer=null;renderBombe()}
}
function startBombe(){
 stopGames();
 const g={kind:'bombe',head:'あ',opts:[],score:0,maxMs:10000,timeMs:10000,msg:'Wähle schnell ein Wort, das mit der Silbe beginnt!',over:false};
 bombeNext(g);gameState=g;renderBombe();
 gameTimer=setInterval(bombeTick,100);
}
function renderBombe(){
 const g=gameState;if(!g||g.kind!=='bombe')return;
 const best=gameHighs().bombe||0;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">💣 Silben-Bombe</h2><span class="pill">🔥 ${g.score} · 🏆 ${best}</span></div><div style="text-align:center;margin:8px 0"><div class="muted" style="font-size:13px">Beginnt mit:</div><div lang="ja" style="font-size:44px;font-weight:900;color:var(--accent);line-height:1.1">「${esc(g.head)}」</div><div id="bmSec" style="font-weight:700;font-size:13px">${(Math.max(0,g.timeMs)/1000).toFixed(1)} s</div></div><div class="tf-bar"><div id="bmFill" class="tf-fill" style="width:${Math.max(0,g.timeMs/g.maxMs*100)}%"></div></div><div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<button id="bmAgain" type="button" class="btn wide">Nochmal spielen</button>`:`<div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">${g.opts.map((w,i)=>`<button type="button" class="btn secondary" data-bm-i="${i}" lang="ja" style="font-size:18px;font-weight:800;min-height:52px">${esc(w.jp)}</button>`).join('')}</div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#bmAgain'))$('#bmAgain').onclick=startBombe;
 view.querySelectorAll('[data-bm-i]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const w=g.opts[Number(b.dataset.bmI)];
  if([...w.jp][0]===g.head){
   g.score++;const h=gameHighs();if(g.score>(h.bombe||0))h.bombe=g.score;
   state.xp+=5;recordActivity('answers',1,5);bumpDailyQuest('games',1);streak();save();playFeedback(true);
   g.msg=`✅ ${w.jp} = ${w.de}`;bombeNext(g);renderBombe();
  }else{g.timeMs-=2000;playFeedback(false);g.msg=`❌ „${w.jp}“ beginnt nicht mit ${g.head}! (-2 s)`;renderBombe()}
 });
}
// Spiel 17: Hör-Memory (Audio-Paare)
function startAudioMem(){
 stopGames();
 const pool=rand(pureHiraWords(2,5)).slice(0,6);
 const cards=rand(pool.flatMap((w,i)=>[{id:i*2,pid:i,kind:'audio',jp:w.jp,de:w.de,done:false},{id:i*2+1,pid:i,kind:'de',jp:w.jp,de:w.de,done:false}]));
 gameState={kind:'audioMem',cards,open:[],moves:0,lock:false,lastAudio:'',over:false,msg:'Hör-Karten (🔊) spielen per Audio – finde das deutsche Paar!'};
 renderAudioMem();
}
function renderAudioMem(){
 const g=gameState;if(!g||g.kind!=='audioMem')return;
 const best=gameHighs().audioMem||0,donePairs=g.cards.filter(c=>c.done).length/2;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🎧 Hör-Memory</h2><span class="pill">Paare ${donePairs}/6 · Züge ${g.moves} · 🏆 ${best?best+' Z.':'—'}</span></div><div class="am-grid">${g.cards.map((c,i)=>{const isOpen=g.open.includes(i)||c.done;let txt='?';if(c.done)txt=`${c.jp}<small class="muted">${c.de}</small>`;else if(isOpen)txt=c.kind==='audio'?'🔊 Anhören':esc(c.de);return`<button type="button" class="am-card${c.done?' ok':isOpen?' flip':''}" data-am-i="${i}" ${c.done?'disabled':''}>${txt}</button>`}).join('')}</div><div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<button id="amAgain" type="button" class="btn wide">Neues Hör-Memory</button>`:`<button id="amReplay" type="button" class="btn secondary wide" ${g.lastAudio?'':'disabled'}>🔊 Letztes Audio nochmal</button>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#amAgain'))$('#amAgain').onclick=startAudioMem;
 if($('#amReplay'))$('#amReplay').onclick=()=>{if(g.lastAudio)speakJapanese(g.lastAudio)};
 view.querySelectorAll('[data-am-i]').forEach(b=>b.onclick=()=>{
  if(g.lock||g.over)return;const i=Number(b.dataset.amI),c=g.cards[i];
  if(c.done||g.open.includes(i))return;
  if(c.kind==='audio'){g.lastAudio=c.jp;speakJapanese(c.jp)}
  g.open.push(i);
  if(g.open.length<2){renderAudioMem();return}
  g.moves++;const [i1,i2]=g.open,a=g.cards[i1],d=g.cards[i2];
  if(a.pid===d.pid&&a.kind!==d.kind){
   a.done=true;d.done=true;g.open=[];playFeedback(true);g.msg=`🎉 Paar gefunden: ${a.jp} = ${a.de}`;
   if(g.cards.every(x=>x.done)){g.over=true;const h=gameHighs();if(!h.audioMem||g.moves<h.audioMem)h.audioMem=g.moves;state.xp+=25;recordActivity('answers',1,25);bumpDailyQuest('games',1);streak();save();g.msg=`🏆 Alle 6 Paare in ${g.moves} Zügen! +25 XP`}
   renderAudioMem();
  }else{
   g.lock=true;playFeedback(false);g.msg='Nicht passend – merk dir die Position!';renderAudioMem();
   setTimeout(()=>{if(gameState!==g)return;g.open=[];g.lock=false;renderAudioMem()},850);
  }
 });
}
// Spiel 18: Wort-Leiter (1-Silben-Wechsel)
let _ladWords=null;
function ladderWords(){if(_ladWords)return _ladWords;_ladWords=[...scrabbleDict().values()].filter(w=>w.jp.length===2);return _ladWords}
function ladderDiff1(a,b){const x=[...a],y=[...b];if(x.length!==y.length)return false;let d=0;for(let i=0;i<x.length;i++)if(x[i]!==y[i])d++;return d===1}
function buildLadderPuzzle(){
 const words=ladderWords(),byJp=new Map(words.map(w=>[w.jp,w]));
 for(let t=0;t<18;t++){
  const start=words[Math.floor(Math.random()*words.length)];if(!start)break;
  const q=[[start.jp]],seen=new Set([start.jp]),found=[];
  while(q.length&&q.length<400){
   const path=q.shift(),cur=path[path.length-1];
   if(path.length>=3&&path.length<=4)found.push(path);
   if(path.length>=4)continue;
   for(const w of words){if(!seen.has(w.jp)&&ladderDiff1(cur,w.jp)){seen.add(w.jp);q.push([...path,w.jp])}}
  }
  if(found.length){const p=found[Math.floor(Math.random()*found.length)];return{path:p,start:byJp.get(p[0]),goal:byJp.get(p[p.length-1])}}
 }
 return{path:['あめ','あか','あさ'],start:{jp:'あめ',de:'Regen'},goal:{jp:'あさ',de:'Morgen'}};
}
function startLadder(){
 stopGames();
 const pz=buildLadderPuzzle(),dict=scrabbleDict();
 const keySet=new Set(pz.path.flatMap(w=>[...w]));
 const keys=kanaKeys([...keySet].join(''),15);
 gameState={kind:'ladder',chain:[pz.start],goal:pz.goal,solution:pz.path,cur:[...pz.start.jp],selPos:0,keys,over:false,msg:`Ändere pro Schritt genau 1 Silbe bis „${pz.goal.de}“.`};
 renderLadder();
}
function renderLadder(){
 const g=gameState;if(!g||g.kind!=='ladder')return;
 const best=gameHighs().ladder||0;
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><div class="row"><h2 style="margin:0">🪜 Wort-Leiter</h2><span class="pill">Züge ${g.chain.length-1} · 🏆 ${best}</span></div><p style="text-align:center;margin:6px 0">Ziel: <b lang="ja">${esc(g.goal.jp)}</b> <span class="muted">(${esc(g.goal.de)})</span></p><div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:6px 0">${g.chain.map(w=>`<span class="pill" lang="ja">${esc(w.jp)} (${esc(w.de)})</span>`).join('<span class="muted">→</span>')}</div><div class="ld-chain" lang="ja">${g.cur.map((ch,i)=>`<button type="button" class="ld-slot${g.selPos===i?' sel':''}" data-ld-pos="${i}">${esc(ch)}</button>`).join('')}</div><div class="feedback" style="text-align:center;font-size:13px;margin:6px 0">${esc(g.msg)}</div>${g.over?`<button id="ldAgain" type="button" class="btn wide">Neue Wort-Leiter</button>`:`<div class="kana-kbd" lang="ja">${g.keys.map(ch=>`<button type="button" class="kana-key" data-ld-k="${ch}">${ch}</button>`).join('')}</div><div class="grid" style="grid-template-columns:1fr 1fr;gap:6px;margin-top:6px"><button id="ldHint" type="button" class="btn secondary">💡 Tipp</button><button id="ldBack" type="button" class="btn secondary" ${g.chain.length>1?'':'disabled'}>↩ Schritt zurück</button></div>`}<button id="gameBackHub" type="button" class="btn secondary wide" style="margin-top:8px">← Zu den Mini-Games</button></section>`;
 bindGameNav();
 if($('#ldAgain'))$('#ldAgain').onclick=startLadder;
 view.querySelectorAll('[data-ld-pos]').forEach(b=>b.onclick=()=>{g.selPos=Number(b.dataset.ldPos);renderLadder()});
 if($('#ldBack'))$('#ldBack').onclick=()=>{if(g.chain.length>1){g.chain.pop();g.cur=[...g.chain[g.chain.length-1].jp];renderLadder()}};
 if($('#ldHint'))$('#ldHint').onclick=()=>{const next=g.solution[g.chain.length]||g.goal.jp;g.msg=`💡 Tipp: Nächstes mögliches Wort ist „${next}“.`;renderLadder()};
 view.querySelectorAll('[data-ld-k]').forEach(b=>b.onclick=()=>{
  if(g.over)return;const last=g.chain[g.chain.length-1].jp,cand=[...last];cand[g.selPos]=b.dataset.ldK;const str=cand.join('');
  if(str===last)return;
  const entry=scrabbleDict().get(str);
  if(!entry){g.msg=`❌ „${str}“ ist nicht im Wörterbuch.`;playFeedback(false);renderLadder();return}
  if(g.chain.some(x=>x.jp===str)){g.msg=`„${str}“ war schon in der Kette.`;renderLadder();return}
  g.chain.push({jp:str,de:entry.de});g.cur=[...str];playFeedback(true);g.msg=`✅ ${str} = ${entry.de}`;
  if(str===g.goal.jp){g.over=true;const h=gameHighs();h.ladder=(h.ladder||0)+1;state.xp+=25;recordActivity('answers',1,25);bumpDailyQuest('games',1);streak();save();g.msg=`🏆 Ziel in ${g.chain.length-1} Zügen erreicht! +25 XP`}
  renderLadder();
 });
}
function renderGamesHub(){
 if(gameState){
  if(gameState.kind==='shiritori'){renderShiritori();return}
  if(gameState.kind==='memory'){renderMemory();return}
  if(gameState.kind==='fall'){renderFallGame();return}
  if(gameState.kind==='tf'){renderTfSprint();return}
  if(gameState.kind==='match5'){renderMatch5();return}
  if(gameState.kind==='sakura'){renderSakura();return}
  if(gameState.kind==='anagram'){renderAnagram();return}
  if(gameState.kind==='wordle'){renderWordle();return}
  if(gameState.kind==='snake'){renderSnake();return}
  if(gameState.kind==='scrabble'){renderScrabble();return}
  if(gameState.kind==='suchsel'){renderSuchsel();return}
  if(gameState.kind==='wabe'){renderWabe();return}
  if(gameState.kind==='conn'){renderConn();return}
  if(gameState.kind==='cross'){renderCross();return}
  if(gameState.kind==='sushi'){renderSushi();return}
  if(gameState.kind==='bombe'){renderBombe();return}
  if(gameState.kind==='audioMem'){renderAudioMem();return}
  if(gameState.kind==='ladder'){renderLadder();return}
 }
 const h=gameHighs(),gp=_effectiveGamePool(),gpN=gamePoolCount(),enG=(EN().games)||{};
 const gLbl=(id,deT,deD)=>isEn()&&enG[id]?[enG[id][0],enG[id][1]]:[deT,deD];
 const gpOpts=[['all',L('🌐 Alle','🌐 All')],['learned',L('✅ Gelernt','✅ Learned')],...(isLevelEnabled('A1')?[['A1','A1']]:[]),...((isLevelEnabled('A1')||isLevelEnabled('A2'))?[['A1A2','A1–A2']]:[]),...(isLevelEnabled('B1')?[['B1','B1']]:[]),...(isLevelEnabled('B2')?[['B2','B2']]:[]),...(state.customDecks||[]).filter(d=>d.keys&&d.keys.length).map(d=>['deck:'+d.id,'📁 '+d.name])];
 const gCards=[
  ['goShiri','🔗','Shiritori (しりとり)','Wortkette gegen die App',`🏆 ${L('Bestwert','Best')}: ${h.shiritori||0}`],
  ['goMemory','🃏','Vokabel-Memory','6 Paare (JP ↔ DE) aufdecken',`🏆 ${L('Bestwert','Best')}: ${h.memory?h.memory+' '+L('Züge','moves'):'—'}`],
  ['goFall','🌧️','Kana-/Wort-Fall (Arcade)','Herabfallende Wörter rechtzeitig antippen',`🏆 ${L('Bestwert','Best')}: ${h.fall||0}`],
  ['goTf','⚡','Richtig/Falsch-Sprint','3-Sekunden-Entscheidung mit Kombo',`🏆 ${L('Bestwert','Best')}: ${h.tf||0}`],
  ['goMatch5','🔗','Match-5-Verbinden','5 Paare JP ↔ DE auf Zeit',`🏆 ${L('Bestzeit','Best')}: ${h.match5?h.match5.toFixed(1)+' s':'—'}`],
  ['goSakura','🌸','Sakura-Wortraten','Silben erraten, bevor 6 Blütenblätter fallen',`🏆 ${L('Serie','Streak')}: ${h.sakura||0}`],
  ['goAnagram','🔀','Silben-Salat (Anagramm)','Gemischte Silben zum Wort ordnen',`🏆 ${L('Serie','Streak')}: ${h.anagram||0}`],
  ['goWordle','🟩','Kana-Wordle (ことば当て)','3–4-Silben-Wort in 6 Versuchen',`🏆 ${L('Siege','Wins')}: ${h.wordle||0}`],
  ['goSnake','🐍','Wort-Snake','Silben in der richtigen Reihenfolge fressen',`🏆 ${L('Bestwert','Best')}: ${h.snake||0}`],
  ['goScrabble','🀄','Solo-Scrabble','Kana-Wörter auf dem 7×7-Brett legen',`🏆 ${L('Bestwert','Best')}: ${h.scrabble||0}`],
  ['goSuchsel','🔍','Kana-Suchsel (Wortsuche)','5 Wörter im 8×8-Gitter finden',`🏆 ${L('Gelöst','Solved')}: ${h.suchsel||0}`],
  ['goWabe','🍯','Kana-Wabe (Spelling Bee)','Wörter mit Pflicht-Silbe in der Mitte',`🏆 ${L('Bestwert','Best')}: ${h.wabe||0}`],
  ['goConn','🟦','4×4-Verbindungen','16 Wörter in 4 Themen gruppieren',`🏆 ${L('Gelöst','Solved')}: ${h.conn||0}`],
  ['goCross','✏️','Mini-Kreuzworträtsel','6×6 automatisch aus deinem Wortschatz',`🏆 ${L('Gelöst','Solved')}: ${h.cross||0}`],
  ['goSushi','🍣','Sushi-Fließband','Passende Teller rechtzeitig antippen',`🏆 ${L('Bestwert','Best')}: ${h.sushi||0}`],
  ['goBombe','💣','Silben-Bombe','10-Sek.-Kettenreaktion mit Start-Silbe',`🏆 ${L('Bestwert','Best')}: ${h.bombe||0}`],
  ['goAudioMem','🎧','Hör-Memory (Audio)','TTS-Paare ↔ Deutsch finden',`🏆 ${L('Bestwert','Best')}: ${h.audioMem?h.audioMem+' '+L('Züge','moves'):'—'}`],
  ['goLadder','🪜','Wort-Leiter','Per 1-Silben-Wechsel ans Ziel',`🏆 ${L('Gelöst','Solved')}: ${h.ladder||0}`]
 ];
 view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card hero"><span class="pill">🎮 Mini-Games</span><h2 style="margin-top:10px">${L('Spielerisch Japanisch üben','Practice Japanese through play')}</h2><p class="muted">${L('18 schnelle Offline-Spiele mit deinen 5.359 Wörtern &amp; lokalen Highscores in IndexedDB.','18 quick offline games with your 5,359 words &amp; local highscores in IndexedDB.')}</p></section><section id="gamePoolBar" class="card" style="padding:12px 14px"><div class="row" style="margin-bottom:6px"><b style="font-size:13.5px">${L('🎯 Wortschatz-Filter','🎯 Vocabulary Filter')}</b><span class="pill">${gpN} ${L('Wörter','words')}</span></div><div style="display:flex;gap:6px;flex-wrap:wrap">${gpOpts.map(([id,lbl])=>`<button type="button" class="btn ${gp===id?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:12.5px" data-gpool="${id}" aria-pressed="${gp===id}">${lbl}</button>`).join('')}</div>${gpN<20?`<p class="muted" style="font-size:12px;margin:6px 0 0">${L('Bei zu wenig passenden Wörtern wird automatisch auf den Gesamtpool erweitert.','Automatically expands to the full pool when too few words match.')}</p>`:''}</section><div class="hub-list">${gCards.map(([id,ico,dt,dd,hs])=>{const [t,d]=gLbl(id,dt,dd);return `<button type="button" class="hub-item" id="${id}"><span class="hub-ico">${ico}</span><span class="hub-body"><b>${t}</b><small>${d} · ${hs}</small></span><span class="hub-arrow">›</span></button>`}).join('')}</div>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{stopGames();tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-gpool]').forEach(b=>b.onclick=()=>{state.gamePool=b.dataset.gpool;save();renderGamesHub()});
 $('#goShiri').onclick=startShiritori;
 $('#goMemory').onclick=()=>startMemory(memLevel);
 $('#goFall').onclick=startFallGame;
 $('#goTf').onclick=startTfSprint;
 $('#goMatch5').onclick=startMatch5;
 $('#goSakura').onclick=()=>startSakura(false);
 $('#goAnagram').onclick=()=>startAnagram(false);
 $('#goWordle').onclick=()=>startWordle(wordleLen);
 $('#goSnake').onclick=startSnake;
 $('#goScrabble').onclick=startScrabble;
 $('#goSuchsel').onclick=startSuchsel;
 $('#goWabe').onclick=startWabe;
 $('#goConn').onclick=startConn;
 $('#goCross').onclick=startCross;
 $('#goSushi').onclick=startSushi;
 $('#goBombe').onclick=startBombe;
 $('#goAudioMem').onclick=startAudioMem;
 $('#goLadder').onclick=startLadder;
}
function ytSearchUrl(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q)}
function ytmSearchUrl(q){return 'https://music.youtube.com/search?q='+encodeURIComponent(q)}
const MEDIA_TIPS=[
 {platform:'yt',level:'A1',cat:'Comprehensible Input',title:'Comprehensible Japanese (Beginner)',query:'Comprehensible Japanese beginner',tip:'Kurze Alltagsgeschichten mit Bildern – perfekt ohne Untertitel.'},
 {platform:'yt',level:'A1',cat:'Grammatik',title:'Japanese Ammo with Misa',query:'Japanese Ammo with Misa absolute beginner',tip:'Sehr klare Erklärungen zu Partikeln, Verben & Höflichkeit.'},
 {platform:'yt',level:'A1',cat:'Alltag',title:'JapanesePod101 Absolute Beginner',query:'JapanesePod101 absolute beginner listening',tip:'Langsame Dialoge mit praktischen Alltagssätzen.'},
 {platform:'yt',level:'A2',cat:'Sprechen',title:'Speak Japanese Naturally',query:'Speak Japanese Naturally vlog',tip:'Natürliches Reisetempo durch Japan mit Fokus auf Alltag.'},
 {platform:'yt',level:'A2',cat:'Podcast',title:'Japanese with Shun',query:'Japanese with Shun podcast',tip:'Genki-naher Wortschatz und entspannte Hörgeschichten.'},
 {platform:'yt',level:'B1',cat:'Vlog & Hörverstehen',title:'Akane-teki Nihongo',query:'あかね的日本語教室',tip:'Echte Alltagssituationen (Café, Zug, Einkaufen) auf natürlichem Japanisch.'},
 {platform:'yt',level:'B1',cat:'Grammatik & Nuancen',title:'Sambon Juku (三本塾)',query:'三本塾 N3',tip:'Komplett auf Japanisch erklärt – super Brücke zu B1/B2.'},
 {platform:'yt',level:'B1',cat:'Podcast',title:'Bite Size Japanese',query:'Bite Size Japanese podcast',tip:'Kurze 5–10-Minuten-Folgen ideal für unterwegs.'},
 {platform:'yt',level:'B2',cat:'Nachrichten',title:'ANN / TBS News Japan',query:'ANNnewsCH 日本語 ニュース',tip:'Klare Nachrichtensprache für B2-Wortschatz und Hörtempo.'},
 {platform:'yt',level:'B2',cat:'Podcast',title:'YUYU no Nihongo Podcast',query:'YUYUの日本語Podcast',tip:'Längere natürliche Gespräche über Kultur, Arbeit & Alltag.'},
 {platform:'ytm',level:'A1',cat:'Balladen & Ghibli',title:'Langsame Balladen & Studio Ghibli',query:'スタジオジブリ 歌 歌詞',tip:'Langsames Tempo & deutliche Aussprache – ideal zum Mitlesen.'},
 {platform:'ytm',level:'A1',cat:'Kinder- & Lernlieder',title:'Einfache japanische Lieder',query:'日本の童謡 歌詞',tip:'Kurze Sätze und sich wiederholende Muster bleiben schnell hängen.'},
 {platform:'ytm',level:'A2',cat:'J-Pop',title:'Eingängiger J-Pop (Aimyon / Spitz)',query:'あいみょん スピッツ',tip:'Sehr gut verständliche Alltagstexte mit klaren Refrains.'},
 {platform:'ytm',level:'A2',cat:'City Pop',title:'City Pop Klassiker',query:'山下達郎 松任谷由実',tip:'Entspannte Rhythmen – perfekt zum passiven Einhören.'},
 {platform:'ytm',level:'B1',cat:'Anime OST',title:'Anime-Openings & Endings (Aimer / RADWIMPS)',query:'Aimer RADWIMPS LiSA',tip:'Viele emotionale Verben und Alltagsvokabeln im Ohrwurm-Format.'},
 {platform:'ytm',level:'B2',cat:'J-Pop / J-Rock',title:'YOASOBI, Kenshi Yonezu & Vaundy',query:'YOASOBI 米津玄師 Vaundy',tip:'Schnelles Tempo, Umgangssprache & bildreiche Ausdrücke für B2.'}
];
let mediaPlat='all',mediaLvl='',mediaQuery='japanese listening practice';
function renderMediaHub(){
 const items=MEDIA_TIPS.filter(m=>(mediaPlat==='all'||m.platform===mediaPlat)&&(!mediaLvl||m.level===mediaLvl));
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card hero"><span class="pill">📺 YouTube &amp; YT Music</span><h2 style="margin-top:10px">Videos, Podcasts &amp; Musik</h2><p class="muted">100 % offline-safe Empfehlungsliste ohne API oder Embeds. Antippen öffnet direkt die Suche in YouTube oder YouTube Music.</p></section><section class="card"><h3>🔎 Eigene 1-Klick-Suche</h3><input id="mediaQueryInput" type="search" value="${esc(mediaQuery)}" placeholder="z. B. 日本語 リスニング, YOASOBI, Ramen…" style="width:100%;padding:11px 13px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin:6px 0 10px"><div class="grid"><a id="mediaGoYt" class="btn secondary" href="${ytSearchUrl(mediaQuery)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;text-align:center">▶ Auf YouTube suchen</a><a id="mediaGoYtm" class="btn secondary" href="${ytmSearchUrl(mediaQuery)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;text-align:center">🎵 In YT Music suchen</a></div></section><section class="card"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${[['all','Alle'],['yt','▶ YouTube'],['ytm','🎵 YouTube Music']].map(([v,l])=>`<button type="button" class="btn ${mediaPlat===v?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-mplat="${v}">${esc(l)}</button>`).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${['','A1','A2','B1','B2'].map(l=>`<button type="button" class="btn ${mediaLvl===l?'':'secondary'}" style="min-height:34px;padding:5px 10px;font-size:13px" data-mlvl="${l}">${l||'Alle Niveaus'}</button>`).join('')}</div></section><div style="display:grid;gap:10px">${items.map(m=>`<section class="card" style="margin:0"><div class="row" style="margin-bottom:4px"><span class="pill">${m.platform==='ytm'?'🎵 YT Music':'▶ YouTube'} · ${esc(m.level)}</span><small class="muted">${esc(m.cat)}</small></div><h3 style="margin:6px 0 4px">${esc(m.title)}</h3><p class="muted" style="font-size:13px;margin:0 0 10px">${esc(m.tip)}</p><a class="btn secondary wide" href="${m.platform==='ytm'?ytmSearchUrl(m.query):ytSearchUrl(m.query)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">${m.platform==='ytm'?'🎵 In YouTube Music öffnen ↗':'▶ Auf YouTube öffnen ↗'}</a></section>`).join('')||'<p class="muted empty">Keine Einträge für diesen Filter.</p>'}</div>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 view.querySelectorAll('[data-mplat]').forEach(b=>b.onclick=()=>{mediaPlat=b.dataset.mplat;renderMediaHub()});
 view.querySelectorAll('[data-mlvl]').forEach(b=>b.onclick=()=>{mediaLvl=b.dataset.mlvl;renderMediaHub()});
 const inp=$('#mediaQueryInput');
 if(inp)inp.oninput=e=>{mediaQuery=e.target.value;const yt=$('#mediaGoYt'),ytm=$('#mediaGoYtm');if(yt)yt.href=ytSearchUrl(mediaQuery||'japanese');if(ytm)ytm.href=ytmSearchUrl(mediaQuery||'japanese')};
}
let moreFilterQuery='';
function renderMoreHub(){
 const w=weekNumber(),exDone=Object.keys(state.examResults||{}).length,bmCount=bookmarkedKeys().length,ovCount=Object.keys(state.vocabOverrides||{}).length;
 const q=moreFilterQuery.trim().toLowerCase();
 const col=state.moreCollapsed&&typeof state.moreCollapsed==='object'?state.moreCollapsed:{};
 const match=(t,s)=>!q||(t+' '+s).toLowerCase().includes(q);
 const item=(go,ico,title,sub)=>match(title,sub)?`<button class="hub-item" data-go-tab="${go}"><span class="hub-ico">${ico}</span><span class="hub-body"><b>${title}</b><small>${sub}</small></span><span class="hub-arrow">›</span></button>`:'';
 const grp=(id,ico,title,body)=>body?`<details class="card prac-group" data-more-group="${id}" ${q||!col[id]?'open':''}><summary class="prac-group-sum"><span>${ico} <b>${title}</b></span><span class="prac-chev" aria-hidden="true">▾</span></summary><div class="hub-list prac-group-list">${body}</div></details>`:'';
 const refBody=[
  item('dict','🔎',L('Wörterbuch & Lesezeichen','Dictionary & Bookmarks'),L(`5.000 Wörter durchsuchen · ${bmCount} gemerkt`,`Search 5,000+ words · ${bmCount} saved`)),
  item('conjugator','📐',L('Verb- &amp; Adjektiv-Konjugator','Verb &amp; Adjective Conjugator'),L('Formen-Rechner für ます, て, た, ない, Volitional &amp; mehr','Lookup for ます, て, た, ない, volitional &amp; more')),
  item('travelGuide','🧭',L('Alltags- & Reise-Sprachführer','Everyday & Travel Phrasebook'),L('120 Sätze in 12 Kategorien & Zeigekarte','120 phrases in 12 categories & show-card')),
  item('kanjiFam','漢',L('Kanji-Wortfamilien','Kanji Word Families'),L('B1/B2-Kanji vernetzt + Lesequiz','Connected B1/B2 Kanji + reading quiz')),
  item('kanjiRadicals','部',L('Kanji-Radikal-Baukasten','Kanji Radical Builder'),L('B1/B2-Bausteine erkunden &amp; kombinieren','Explore &amp; combine B1/B2 radicals')),
  item('custom','📝',L('Eigene Vokabeln & CSV/Anki','Custom Words & CSV/Anki'),`${(state.customWords||[]).length} ${L('eigene Einträge · Export & Import','custom entries · export & import')}`),
  item('overrides','✏️',L('Korrigierte Übersetzungen','Edited Translations'),`${ovCount} ${L(`Anpassung${ovCount===1?'':'en'} · ändern oder zurücksetzen`,`edit${ovCount===1?'':'s'} · change or reset`)}`)
 ].join('');
 const planBody=[
  item('roadmap','🗺️',L('Lernpfad & Wochenplan','Roadmap & Weekly Plan'),`${L('Aktuell Woche','Current week')} ${w} · ${esc(weekInfo(w).phase.level)}`),
  item('exams','🎯',L('Prüfungen (A1–B2)','Exams (A1–B2)'),L(`4-teilige Tests mit Feedback · ${exDone} abgeschlossen`,`4-part tests with feedback · ${exDone} completed`)),
  item('journal','📝',L('Lernjournal','Learning Journal'),L('Eigene japanische Texte lokal speichern','Save your Japanese texts locally')),
  item('mediaHub','📺','YouTube &amp; YouTube Music',L('Kuratierte Lern-Videos, Musik nach A1–B2 &amp; 1-Klick-Suche','Curated videos, music by A1–B2 &amp; 1-click search'))
 ].join('');
 const tutTitle=L('App-Tour &amp; Feature-Guide','App Tour &amp; Feature Guide'),tutSub=L('Kurze visuelle Einführung in alle Bereiche','Short visual guide to all features');
 const appBody=[
  item('settings','💾',L('Optionen, PWA & Backup','Settings, PWA & Backup'),L('IndexedDB · Auto-Backup · Stimmen · Dark Mode','IndexedDB · Auto-Backup · Language · Dark Mode')),
  match(tutTitle,tutSub)?`<button class="hub-item" id="moreTutorial" type="button"><span class="hub-ico">🎓</span><span class="hub-body"><b>${tutTitle}</b><small>${tutSub}</small></span><span class="hub-arrow">›</span></button>`:''
 ].join('');
 const mIds=['ref','plan','app'];
 const allCol=mIds.every(id=>!!col[id]);
 const groupsHtml=grp('ref','📚',L('Nachschlagen & Wörter','Reference & Words'),refBody)+grp('plan','🗺️',L('Plan, Prüfung & Medien','Plan, Exams & Media'),planBody)+grp('app','⚙️',L('App & Daten','App & Data'),appBody)||`<section class="card empty">${L('Kein Bereich gefunden.','No section found.')}</section>`;
 view.innerHTML=`<section class="card hero"><span class="pill">${L('⚙️ Mehr','⚙️ More')}</span><h2 style="margin-top:10px">${L('Plan, Wörterbuch & App','Plan, Dictionary & App')}</h2><p class="muted" style="margin-bottom:10px">${L('In 3 Gruppen sortiert – Fokus-Timer findest du jetzt nur noch im Praxis-Tab.','Sorted into 3 groups — Focus Timer now lives exclusively in Practice.')}</p><div class="prac-toolbar"><input id="moreFilter" class="cat-search" type="search" value="${esc(moreFilterQuery)}" placeholder="${L('🔍 Bereich filtern…','🔍 Filter section…')}" style="margin:0;flex:1"><button id="moreToggleAll" type="button" class="btn secondary" style="min-height:42px;padding:6px 11px;font-size:12px;white-space:nowrap">${allCol?L('Alle auf','Expand all'):L('Alle zu','Collapse all')}</button></div></section>${groupsHtml}`;
 const mf=$('#moreFilter');if(mf)mf.oninput=e=>{moreFilterQuery=e.target.value;const st=mf.selectionStart;renderMoreHub();const nf=$('#moreFilter');if(nf){nf.focus();try{nf.setSelectionRange(st,st)}catch{}}};
 const mt=$('#moreToggleAll');if(mt)mt.onclick=()=>{const nowAll=mIds.every(id=>state.moreCollapsed&&state.moreCollapsed[id]);state.moreCollapsed={};if(!nowAll)for(const id of mIds)state.moreCollapsed[id]=true;save();renderMoreHub()};
 view.querySelectorAll('details[data-more-group]').forEach(d=>d.addEventListener('toggle',()=>{if(moreFilterQuery.trim())return;if(!state.moreCollapsed||typeof state.moreCollapsed!=='object')state.moreCollapsed={};if(d.open)delete state.moreCollapsed[d.dataset.moreGroup];else state.moreCollapsed[d.dataset.moreGroup]=true;save()}));
 if($('#moreTutorial'))$('#moreTutorial').onclick=()=>openTutorial(0);
 view.querySelectorAll('[data-go-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.goTab;render()});
}
