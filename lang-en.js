'use strict';
window.NIHONGO_EN = {
  nav: {
    home: 'Home',
    learn: 'Learn',
    practice: 'Practice',
    review: 'Review',
    more: 'More'
  },
  categories: {
    basics: 'Basics & Language',
    daily: 'Daily Life, Home & Shopping',
    food: 'Food & Cooking',
    travel: 'Travel, Japan & Transport',
    people: 'People, Family & Health',
    leisure: 'Leisure, Pop Culture & Nature',
    work: 'Work, School & Digital',
    advanced: 'B1 & B2 Upper Course'
  },
  themes: {
    sakura: 'Cherry Blossom',
    matcha: 'Green Tea',
    indigo: 'Indigo',
    momiji: 'Autumn Leaves',
    midnight: 'Night Sky',
    fuji: 'Wisteria',
    yuzu: 'Citrus Gold',
    torii: 'Vermilion',
    neon: 'Secret',
    random: 'New theme each day',
    randomName: 'Daily Random'
  },
  holidays: {
    'hol-shogatsu': ['お正月 · New Year', 'あけまして おめでとうございます！ Happy Japanese New Year — the exclusive Shōgatsu theme is unlocked today.'],
    'hol-setsubun': ['節分 · Start of Spring', 'おには そと、ふくは うち！ Today is Setsubun — exclusive holiday theme active.'],
    'hol-hinamatsuri': ['ひな祭り · Girls’ Day', 'Today is Hinamatsuri (Doll Festival) — with an exclusive peach & jade theme.'],
    'hol-kodomo': ['こどもの日 · Children’s Day', 'Today is Kodomo no Hi — koi streamers decorate the sky!'],
    'hol-tanabata': ['七夕 · Star Festival', 'Today is Tanabata (Star Festival) — hang your wishes on the bamboo!'],
    'hol-obon': ['お盆 · Lantern Festival', 'Today is Obon — lanterns glow to honor ancestors.'],
    'hol-tsukimi': ['お月見 · Moon Viewing', 'Today is Tsukimi (Moon Festival) — time for dango under the full moon!'],
    'hol-bunka': ['文化の日 · Culture Day', 'Today is Bunka no Hi (Culture Day) — exclusive crimson & gold theme active.'],
    'hol-kurisumasu': ['クリスマス · Winter Lights', 'メリークリスマス！ Japan lights up with winter illuminations today.'],
    'hol-omisoka': ['大晦日 · New Year’s Eve', 'Today is Ōmisoka — 108 temple bell chimes welcome the new year!']
  },
  quests: {
    ans5: 'Solve 5 answers',
    game1: 'Play 1 mini-game',
    drill1: 'Practice 1 special drill',
    cards5: 'Practice 5 flashcards',
    read1: '1 reading text or sentence parser',
    dlg1: 'Complete 1 dialogue'
  },
  badges: [
    ['First Step', '10 expressions learned'],
    ['100 Words', '100 expressions learned'],
    ['500 Words', '500 expressions learned'],
    ['1,000 Words', '1,000 expressions learned'],
    ['3-Day Streak', '3 study days in a row'],
    ['7-Day Streak', '7 study days in a row'],
    ['5 Dialogues', '5 conversations mastered'],
    ['10 Reading Texts', '10 texts solved correctly'],
    ['3 Writing Texts', '3 writing tasks saved'],
    ['5 Listening Tests', '5 listening exercises done'],
    ['50 Mastered', '50 words at SRS stage ≥ 3'],
    ['Daily Goal', 'Daily goal reached today']
  ],
  secretBadge: ['Secrets', 'Hidden Easter eggs discovered'],
  games: {
    goBlitz: ['60-Second Blitz', 'Timed speed quiz (60s)'],
    goShiri: ['Shiritori (しりとり)', 'Word chain against the app'],
    goMemory: ['Vocab Memory', 'Match 6 pairs (JP ↔ EN)'],
    goFall: ['Kana / Word Fall (Arcade)', 'Tap falling words in time'],
    goTf: ['True / False Sprint', '3-second decisions with combo'],
    goMatch5: ['Match-5', 'Connect 5 JP ↔ EN pairs on the clock'],
    goSakura: ['Sakura Guess', 'Guess syllables before 6 petals fall'],
    goAnagram: ['Syllable Scramble', 'Arrange shuffled syllables into a word'],
    goWordle: ['Kana Wordle (ことば当て)', 'Guess a 3–4 syllable word in 6 tries'],
    goSnake: ['Word Snake', 'Eat syllables in the right order'],
    goScrabble: ['Solo Scrabble', 'Place Kana words on a 7×7 board'],
    goSuchsel: ['Kana Word Search', 'Find 5 words in an 8×8 grid'],
    goWabe: ['Kana Bee (Spelling Bee)', 'Build words with the center syllable'],
    goConn: ['4×4 Connections', 'Group 16 words into 4 categories'],
    goCross: ['Mini Crossword', '6×6 generated from your vocabulary'],
    goSushi: ['Sushi Conveyor', 'Tap matching plates in time'],
    goBombe: ['Syllable Bomb', '10-second chain with a starting syllable'],
    goAudioMem: ['Audio Memory', 'Match TTS audio ↔ English meaning'],
    goLadder: ['Word Ladder', 'Reach the target one syllable at a time']
  },
  tutorial: [
    {
      badge: '🏠 Home',
      title: 'Home & Daily Routine',
      intro: 'The home screen is your cockpit: it shows your progress and takes you into your next useful session with one tap.',
      points: [
        ['🎯', 'Daily goal (10–50 answers)', 'Shows live how many answers remain today, plus today’s XP and due reviews.'],
        ['🛡️', 'Streak freeze', '1 rest day per week automatically protects your study streak if you miss a day.'],
        ['🎯', 'Today’s Mix (3 / 5 / 10 min)', 'Guided session combining due SRS words, problem words, grammar, listening & everyday scenarios — with bonus XP & summary.'],
        ['✨', 'Compact home mode', 'Keeps daily goals right at the top by default — unfold Word/Fact of the Day & the learning path anytime in one tap.'],
        ['🌸', 'Word of the day', 'A new word matching your level every day — with audio and 1-tap bookmarking.'],
        ['🗓️', 'Daily 3 mini-quests', '3 rotating bite-sized quests every day (+15 XP each, all 3 = +25 bonus XP). Tap to jump straight there.'],
        ['💡', 'Fact of the day', 'An interesting culture or language fact about a real vocab word — with audio, bookmarking, and shuffle.']
      ],
      tip: 'Start each day with Today’s Mix (3 min) or your due reviews to keep your streak effortless.',
      goLabel: 'Go to Home →'
    },
    {
      badge: '📚 Learn',
      title: 'Lessons & Kanji Rules',
      intro: 'In the Learn tab you find the full structured vocabulary — neatly organized by level and topic.',
      points: [
        ['📚', '5,479 entries in 125 topics', 'Grouped into 8 expandable categories — including 4 sentence lessons (120 everyday sentences), travel, food, anime & gaming.'],
        ['🈶', 'Clear Kanji rule', 'A1 & A2 are strictly without Kanji. B1 Kanji help is optional, and B2 displays Kanji.'],
        ['🔍', 'Topic search & level chips', 'Filter directly by A1/N5 to B2/N2 or search topics like “Travel” or “Anime”.'],
        ['✏️', 'Free lesson access & edits', 'Jump into any lesson without locks and fix any translation permanently via ✏️.']
      ],
      tip: 'If you are just starting out, begin with Hiragana & Katakana and stay in A1/A2 — no Kanji needed yet.',
      goLabel: 'Open Lessons →'
    },
    {
      badge: '🔁 Review',
      title: 'Flashcards & Smart Review (SRS)',
      intro: 'So you don’t forget what you learn, Nihongo schedules reviews automatically — and bundles flashcards & SRS cloze right here.',
      points: [
        ['🃏', 'Flip & swipe flashcards', 'Tap to flip, swipe left = Again, swipe right = Good. Rate with Again, Hard, Good, or Easy. Choose due cards, bookmarks, or A1–B2.'],
        ['🔁', 'Smart SRS (SM-2) & Cloze', 'Tracks how confident you are for each word and offers due words as a dynamic SRS cloze quiz.'],
        ['🎯', 'Problem words, weakness & confusion radar', 'Highlights your 3 weakest topics and frequently mixed-up pairs — with instant duel launch.'],
        ['📊', '2 tabs: Practice now & Stats', '“Practice now” holds SRS, flashcards, cloze, forecast/vacation pause & radars — “Stats & Journey” holds the heatmap, streak record, Shinkansen map, JLPT compass, PDF report & 12+1 badges.']
      ],
      tip: 'Use “Due as Flashcards” in the Review tab for quick sessions — every rating updates your SRS directly.',
      goLabel: 'Open Review →'
    },
    {
      badge: '🗣️ Practice',
      title: 'Dialogues, Scenarios & Listening',
      intro: 'Practice real Japanese in everyday situations — with audio playback, chat roleplay, and an on-the-go mode.',
      points: [
        ['🛒', '15 interactive mini-scenarios', 'Konbini, ramen, station, café, hotel, pharmacy, izakaya, post office & more as pure-Kana chat roleplays with instant feedback.'],
        ['💬', '110 dialogues (A1–B2)', 'Everyday conversations with line-by-line audio, translations, and comprehension questions.'],
        ['🎧', '12 listening tests & Shadowing Studio', 'Listen, pick the right answer, and record yourself locally for A/B comparison.'],
        ['🚇', 'Commuter Mode 2.0 (Audio Loop)', 'Hands-free audio loop with Bluetooth/lock-screen controls (MediaSession) — ideal on the go.'],
        ['🎤', 'Karaoke read-along', 'Highlights each line live while reading dialogues & stories aloud — with pause, stop & 0.7×–1.0× speed.'],
        ['🏪', 'Simulators & Kana Flick Trainer', 'Interactive Konbini, ticket machine, ramen & hotel simulators plus a 12-key Japanese flick keyboard trainer.'],
        ['✨', 'Register, Reader & Focus', 'Compare casual/polite/keigo registers, read custom texts with 1-tap + SRS, Pomodoro focus timer (with ambient sound) & mic speech check.'],
        ['⭐', '4 groups, favorites & filter', 'All 18 practice tools organized into 4 groups — pin favorites with ☆, see recently used on top & filter live.']
      ],
      tip: 'Set speech speed to 0.7× (Slow) in Settings if dialogues feel too fast at first.',
      goLabel: 'Open Practice →'
    },
    {
      badge: '🎧 Listening, Speed & Games',
      title: 'Number Trainer, 60s Blitz, Dictation & Games',
      intro: 'Sharpen your ear for prices & times — or play a quick round with your 5,479 entries.',
      points: [
        ['💴', 'Numbers, prices, time & weekday trainer', 'Endless drill for yen prices, big numbers (まん), clock times, dates & weekdays with sound changes.'],
        ['🪧', 'Signs & menus', '36 authentic Katakana signs, vending machines & menus — switchable between horizontal & vertical.'],
        ['⚡', '60-second Blitz & Dictation', 'Timed reaction quiz plus audio dictation with character diff view and live IME.'],
        ['🎮', '19 offline mini-games in 4 categories', 'Word & Syllables, Speed & Arcade (incl. 60s Blitz), Puzzles & Board, and Listening & Memory — with live search, vocab pool filter (All, Learned, A1–B2, custom decks) & local highscores.'],
        ['🔤', 'Live Romaji → Hiragana (IME)', 'Type “ohayou” in Latin letters and the app converts it live to おはよう.']
      ],
      tip: 'Prices and times matter most when traveling in Japan — and Shiritori or Memory makes vocab playful.',
      goLabel: 'Open Number Trainer →'
    },
    {
      badge: '📖 Reading & Grammar',
      title: 'Reading, Writing & Special Drills',
      intro: 'From short A1 texts to focused grammar drills — everything to understand and build sentences yourself.',
      points: [
        ['📖', '204 reading texts', 'With search, level filter, vocabulary help, sentence breakdown, and comprehension questions from A1 to B2.'],
        ['✍️', 'Writing Studio (16 tasks)', 'Write short Japanese texts with rule-based feedback and optional sample answers.'],
        ['🧩', '200 grammar rules & 120 sentence tasks', 'Searchable reference plus 120 sentence builder & fill-in-the-blank tasks (A1–B2), and typing tasks with XP & streak.'],
        ['🎯', '8 special drills', 'Conjugation with level filter, particles, counters, keigo, transitive/intransitive, onomatopoeia, pitch accent guide & kana confusion/length pairs.'],
        ['🧩', 'Offline sentence parser', 'Color-codes particles like は/が/を/に with short explanations and makes known words tappable.']
      ],
      tip: 'If particles like は/が/を/に confuse you, try the dedicated particle drill in Practice.',
      goLabel: 'Open Reading →'
    },
    {
      badge: '🖌️ Writing & Kanji',
      title: 'Drawing Canvas, Kanji Families & Radicals',
      intro: 'Trace Japanese characters in the Practice tab — and learn Kanji systematically in More via word families and the radical builder.',
      points: [
        ['🖌️', 'Drawing canvas (in Practice)', 'Practice all Hiragana, Katakana, and basic Kanji freely — clear and redraw anytime.'],
        ['🔢', 'Stroke order hints', 'Numbered start points and arrows show the proper structure (toggleable).'],
        ['漢', 'Kanji word families (in More)', 'Connects B1/B2 Kanji via shared components so you remember several words at once.'],
        ['部', 'Radical builder (in More)', 'Explore B1/B2 Kanji components, combine them, and test yourself in a reading quiz.']
      ],
      tip: 'Turn stroke hints on first, then hide them after 2–3 tries to draw from memory.',
      goLabel: 'Open Canvas →'
    },
    {
      badge: '🎯 Exams & Plan',
      title: 'Exams (N5–N2), Weekly Plan & Journal',
      intro: 'Check your real level under exam-like conditions and plan your progress week by week.',
      points: [
        ['🎯', '4-part exams (A1–B2)', 'Vocabulary, listening, reading & writing with detailed results and personal tips.'],
        ['⏱️', 'Optional 15-min timer', 'Turn on the countdown to simulate real JLPT (N5–N2) timing.'],
        ['🧭', 'Guided study plans & weekly plan', 'Work through ready-made daily combos of vocab & practice step by step.'],
        ['📝', 'Learning journal & 📄 PDF report', 'Save your own Japanese texts locally and print your progress report anytime from the Review tab.']
      ],
      tip: 'Take the A1 exam once without a timer to explore — then once with the 15-min timer as a real check.',
      goLabel: 'Open Exams →'
    },
    {
      badge: '🧭 Travel, Media & Words',
      title: 'Travel Guide, Conjugator & Custom Decks',
      intro: 'Great on the road, for fast lookup, and flexible for your own vocabulary & bookmark decks.',
      points: [
        ['🧭', 'Everyday & travel guide (120 phrases)', 'Ready phrases in 12 categories with search & fullscreen show-card (100% offline).'],
        ['📐', 'Dictionary, conjugator & edits', 'Under More (3 collapsible groups with search) you find all 5,479 entries, bookmarks, Edited Translations, and the form lookup for ます, て, た, ない & more.'],
        ['📁', 'Custom vocab & study decks (Bookmarks 2.0)', 'Add missing words or group favorites into custom decks — playable in quizzes & mini-games.'],
        ['📺', 'YouTube/YT Music & CSV/Anki', 'Curated channels by A1–B2 plus CSV/Anki export & import in seconds.']
      ],
      tip: 'At a restaurant or station, just tap “Show card” and hold up your phone — works 100% offline.',
      goLabel: 'Open Travel Guide →'
    },
    {
      badge: '💾 Offline & Backup',
      title: 'Offline PWA, Backup, Themes & Controls',
      intro: 'All data belongs to you and stays on your device. Customize look, audio, language, and backups in Settings.',
      points: [
        ['📦', '100% local in IndexedDB', 'No account, no tracking, no cloud required — the app runs completely offline.'],
        ['💾', 'Auto-backup, reminder & transfer (Code/QR)', 'Optional auto-backup on leave (max. 1×/day), local snapshot, plus offline device transfer via code or QR.'],
        ['📲', 'App install & 📷 offline QR', 'Add Nihongo to your home screen (iPhone & Android) or scan the offline QR code on mobile.'],
        ['🎨', 'Themes, app icon & seasonal effects', '8 Japanese color themes + daily random theme + 10 holiday themes (with auto-restore), customizable app icon (incl. pastel pink #f6bfca, color picker & PNG download), seasonal effects, dark mode, high contrast & font scale.'],
        ['⌨️', 'Language, search, audio & shortcuts', 'On-the-fly DE/EN switch & global quick search (🔍 / key /) in the header, sound/haptics, optional auto-advance, .ics reminder & keys 1–6 / Space / Enter / Esc.'],
        ['🎯', 'Active study levels (A1–B2)', 'Show or hide A1, A2, B1, and B2 in Settings anytime — your saved progress is never deleted.']
      ],
      tip: 'After big study sessions, tap “Back up now” once manually — especially on iOS Safari.',
      goLabel: 'Open Settings →'
    }
  ]
};
