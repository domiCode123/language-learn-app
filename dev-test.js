(() => {
  'use strict';
  const api = window.__NIHONGO_DEV__;
  if (!api) return;

  const style = document.createElement('style');
  style.textContent = `
    #devTestToggle{position:fixed;left:10px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:48;border:2px solid var(--accent);border-radius:999px;background:var(--surface);color:var(--text);padding:7px 12px;font-size:12px;font-weight:800;box-shadow:0 6px 20px rgba(0,0,0,.22);cursor:pointer}
    #devTestPanel{position:fixed;left:10px;right:10px;bottom:calc(120px + env(safe-area-inset-bottom));max-width:440px;max-height:68dvh;overflow-y:auto;z-index:49;background:var(--surface);color:var(--text);border:2px solid var(--accent);border-radius:18px;padding:14px;box-shadow:0 16px 48px rgba(0,0,0,.35);font-size:12.5px}
    #devTestPanel.hidden{display:none!important}
    #devTestPanel h3{margin:10px 0 6px;font-size:12.5px;color:var(--accent);text-transform:uppercase;letter-spacing:.03em}
    #devTestPanel .dt-grid{display:flex;flex-wrap:wrap;gap:5px}
    #devTestPanel button.dt-b{border:1px solid var(--border);background:var(--surface-soft);color:var(--text);border-radius:9px;padding:6px 8px;font-size:12px;font-weight:700;cursor:pointer;min-height:32px}
    #devTestPanel button.dt-b:hover{border-color:var(--accent);background:var(--accent-soft)}
    #devTestPanel .dt-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
    #devTestPanel select{width:100%;padding:7px 9px;border-radius:9px;border:1px solid var(--border);background:var(--surface-soft);color:var(--text);font-size:12.5px}
  `;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.id = 'devTestToggle';
  btn.type = 'button';
  btn.textContent = '🧪 Test';
  btn.setAttribute('aria-label', 'Lokalen Testmodus öffnen');

  const panel = document.createElement('div');
  panel.id = 'devTestPanel';
  panel.className = 'hidden';

  const holidays = api.getHolidays();
  const baseThemes = api.getBaseThemes();
  const rareList = api.getRareList();

  panel.innerHTML = `
    <div class="dt-head">
      <b style="font-size:14px">🧪 Nihongo Testmodus (nur lokal)</b>
      <button type="button" class="dt-b" id="devClose">✕</button>
    </div>
    <p class="muted" style="margin:0 0 6px;font-size:11.5px">Wird beim <code>build-dist.ps1</code> vollständig entfernt.</p>

    <h3>🎌 Feiertag simulieren</h3>
    <select id="devHolSel" aria-label="Feiertag auswählen">
      <option value="">Echtes Datum (kein Override)</option>
      ${holidays.map(h => `<option value="${h.id}">${h.ico} ${h.name} (${h.sub})</option>`).join('')}
    </select>
    <div class="dt-grid" style="margin-top:6px">
      <button type="button" class="dt-b" data-dev-hol="">↺ Echtes Datum</button>
      <button type="button" class="dt-b" data-dev-hol="hol-shogatsu">🎍 Shōgatsu</button>
      <button type="button" class="dt-b" data-dev-hol="hol-hinamatsuri">🎎 Hina</button>
      <button type="button" class="dt-b" data-dev-hol="hol-tanabata">🎋 Tanabata</button>
      <button type="button" class="dt-b" data-dev-hol="hol-tsukimi">🌕 Tsukimi</button>
      <button type="button" class="dt-b" data-dev-hol="hol-omisoka">🔔 Ōmisoka</button>
    </div>

    <h3>🌸 Hintergrund &amp; seltene Effekte</h3>
    <div class="dt-grid">
      <button type="button" class="dt-b" data-dev-season="auto">Auto</button>
      <button type="button" class="dt-b" data-dev-season="spring">🌸 Frühling</button>
      <button type="button" class="dt-b" data-dev-season="summer">🎐 Sommer</button>
      <button type="button" class="dt-b" data-dev-season="autumn">🍁 Herbst</button>
      <button type="button" class="dt-b" data-dev-season="winter">❄️ Winter</button>
      <button type="button" class="dt-b" data-dev-season="off">Aus</button>
    </div>
    <div class="dt-grid" style="margin-top:5px">
      ${rareList.map(([id, lbl]) => `<button type="button" class="dt-b" data-dev-rare="${id}">${lbl}</button>`).join('')}
    </div>

    <h3>🎨 Themes &amp; Modus</h3>
    <div class="dt-grid">
      ${baseThemes.map(t => `<button type="button" class="dt-b" data-dev-theme="${t.id}">${t.ico} ${t.name}</button>`).join('')}
      <button type="button" class="dt-b" data-dev-theme="neon">🏮 Neon Tokyo</button>
      <button type="button" class="dt-b" data-dev-theme="random">🎲 Zufall</button>
      <button type="button" class="dt-b" id="devDark">🌙 Dark</button>
      <button type="button" class="dt-b" id="devHc">◐ Kontrast</button>
      <button type="button" class="dt-b" id="devIconPink">🌸 Pastell-Icon</button>
      <button type="button" class="dt-b" id="devIconDef">↺ Std-Icon</button>
    </div>

    <h3>🥚 Easter Eggs triggern</h3>
    <div class="dt-grid">
      <button type="button" class="dt-b" id="devManeki">🐱 Winkekatze</button>
      <button type="button" class="dt-b" id="devRabbit">🐇 Mondkaninchen</button>
      <button type="button" class="dt-b" id="devNeon">🏮 Neon freischalten</button>
      <button type="button" class="dt-b" data-dev-cf="default">🎉 Konfetti</button>
      <button type="button" class="dt-b" data-dev-cf="gold">✨ Gold</button>
      <button type="button" class="dt-b" data-dev-cf="sakura">🌸 Sakura</button>
      <button type="button" class="dt-b" data-dev-cf="firework">🎆 Feuerwerk</button>
      <button type="button" class="dt-b" data-dev-dict="にじ">🌈 にじ</button>
      <button type="button" class="dt-b" data-dev-dict="じしん">🌋 じしん</button>
      <button type="button" class="dt-b" data-dev-dict="はなび">🎆 はなび</button>
      <button type="button" class="dt-b" data-dev-dict="さくら">🌸 さくら</button>
      <button type="button" class="dt-b" id="devAllEe">🥚 Alle 6</button>
      <button type="button" class="dt-b" id="devClearEe">↺ EE leeren</button>
    </div>

    <h3>📊 Testdaten &amp; Aktionen</h3>
    <div class="dt-grid">
      <button type="button" class="dt-b" id="devXp">+500 XP</button>
      <button type="button" class="dt-b" id="devStreak">+7 Tage Streak</button>
      <button type="button" class="dt-b" id="devLearn">+50 Gelernt</button>
      <button type="button" class="dt-b" id="devFact">🔀 Nächster Fakt</button>
      <button type="button" class="dt-b" id="devBkWarn">💾 Backup-Warnung</button>
      <button type="button" class="dt-b" id="devLang">🌐 DE / EN</button>
      <button type="button" class="dt-b" id="devOv">✏️ Test-Korrektur</button>
      <button type="button" class="dt-b" id="devTour">✨ App-Tour</button>
    </div>

    <h3>🧭 Schnell-Sprung</h3>
    <div class="dt-grid">
      <button type="button" class="dt-b" data-dev-tab="home">🏠 Start</button>
      <button type="button" class="dt-b" data-dev-tab="learn">📚 Lernen</button>
      <button type="button" class="dt-b" data-dev-tab="games">🎮 Games</button>
      <button type="button" class="dt-b" data-dev-tab="scenarios">🛒 Szenarien</button>
      <button type="button" class="dt-b" data-dev-tab="travelGuide">🧭 Sprachführer</button>
      <button type="button" class="dt-b" data-dev-tab="conjugator">📐 Konjugator</button>
      <button type="button" class="dt-b" data-dev-tab="signs">🪧 Schilder</button>
      <button type="button" class="dt-b" data-dev-tab="dict">🔎 Wörterbuch</button>
      <button type="button" class="dt-b" data-dev-tab="overrides">✏️ Korrekturen</button>
      <button type="button" class="dt-b" data-dev-tab="review">🏅 Erfolge</button>
      <button type="button" class="dt-b" data-dev-tab="settings">⚙️ Einstellungen</button>
    </div>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  btn.onclick = () => panel.classList.toggle('hidden');
  panel.querySelector('#devClose').onclick = () => panel.classList.add('hidden');
  const holSel = panel.querySelector('#devHolSel');
  holSel.onchange = e => api.setHoliday(e.target.value);
  panel.querySelectorAll('[data-dev-hol]').forEach(b => b.onclick = () => {
    holSel.value = b.dataset.devHol;
    api.setHoliday(b.dataset.devHol);
    api.goTab('home');
  });
  panel.querySelectorAll('[data-dev-season]').forEach(b => b.onclick = () => api.setSeason(b.dataset.devSeason));
  panel.querySelectorAll('[data-dev-rare]').forEach(b => b.onclick = () => {
    api.setRareFx(b.dataset.devRare);
    api.unlockEasterEgg('rareBg', '✨ Seltenes Ereignis (Test): ' + b.textContent);
  });
  panel.querySelectorAll('[data-dev-theme]').forEach(b => b.onclick = () => api.setTheme(b.dataset.devTheme));
  panel.querySelector('#devDark').onclick = () => { const s = api.getState(); s.dark = !s.dark; api.save(); api.render(); };
  panel.querySelector('#devHc').onclick = () => { const s = api.getState(); s.highContrast = !s.highContrast; api.save(); api.render(); };
  panel.querySelector('#devIconPink').onclick = () => { const s = api.getState(); s.appIcon = 'pastelPink'; api.save(); api.render(); };
  panel.querySelector('#devIconDef').onclick = () => { const s = api.getState(); s.appIcon = 'default'; api.save(); api.render(); };
  panel.querySelector('#devManeki').onclick = () => { api.showEePop('🐱 <span>にゃー！Maneki-Neko bringt Glück!</span>'); api.triggerConfetti('sakura'); api.unlockEasterEgg('maneki', '🐱 Winkekatze (Test)!', 25); };
  panel.querySelector('#devRabbit').onclick = () => { api.showMoonRabbit(); api.unlockEasterEgg('rabbit', '🐇 Mondkaninchen (Test)!'); };
  panel.querySelector('#devNeon').onclick = () => { api.setTheme('neon'); api.triggerConfetti('firework'); api.unlockEasterEgg('neon', '🏮 Neon Tokyo freigeschaltet!'); };
  panel.querySelectorAll('[data-dev-cf]').forEach(b => b.onclick = () => api.triggerConfetti(b.dataset.devCf));
  panel.querySelectorAll('[data-dev-dict]').forEach(b => b.onclick = () => api.openDictWord(b.dataset.devDict));
  panel.querySelector('#devAllEe').onclick = () => {
    const s = api.getState();
    s.neonUnlocked = true;
    s.easterEggs = { maneki: true, rabbit: true, neon: true, dictMagic: true, perfect: true, rareBg: true };
    api.save(); api.render();
  };
  panel.querySelector('#devClearEe').onclick = () => {
    const s = api.getState();
    s.easterEggs = {};
    s.neonUnlocked = false;
    if (s.colorTheme === 'neon') s.colorTheme = 'sakura';
    if (s.preHolidayTheme === 'neon') s.preHolidayTheme = 'sakura';
    if (s.randomThemeId === 'neon') { s.randomThemeId = ''; s.randomThemeDay = ''; }
    api.save(); api.render();
  };
  panel.querySelector('#devXp').onclick = () => { const s = api.getState(); s.xp += 500; api.save(); api.render(); };
  panel.querySelector('#devStreak').onclick = () => { const s = api.getState(); s.streak += 7; api.save(); api.render(); };
  panel.querySelector('#devLearn').onclick = () => api.markLearned(50);
  panel.querySelector('#devFact').onclick = () => { api.nextFact(); api.goTab('home'); };
  panel.querySelector('#devBkWarn').onclick = () => { const s = api.getState(); s.xp = Math.max(s.xp || 0, 100); s.lastManualBackupAt = new Date(Date.now() - 20 * 86400000).toISOString(); s.backupRemindSnoozeUntil = ''; api.save(); api.goTab('home'); };
  panel.querySelector('#devLang').onclick = () => api.toggleUiLang();
  panel.querySelector('#devOv').onclick = () => { api.setVocabOverride('animals2->ねこ', 'Stubentiger (Test)', 'Kitty (Test)', 'neko'); api.goTab('overrides'); };
  panel.querySelector('#devTour').onclick = () => { panel.classList.add('hidden'); api.openTutorial(0); };
  panel.querySelectorAll('[data-dev-tab]').forEach(b => b.onclick = () => api.goTab(b.dataset.devTab));
})();
