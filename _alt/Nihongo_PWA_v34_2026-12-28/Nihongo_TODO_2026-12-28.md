# Nihongo – To-do

## Regeln
- Offline-first PWA (`index.html`, `manifest.webmanifest`, `sw.js`, Icons) · keine Frameworks/Backend/Konten · rein IndexedDB · JSON-Auto-Backup max. 1×/Tag · `_alt/` bleibt unverändert.
- **Kanji:** A1/A2 ohne Kanji · B1 optional · B2 mit Kanji.

## Stand
- [x] **Stufen 1–19 erledigt:** 5.359 Einträge (121 Themen, 0 Duplikate), 200 Grammatikregeln, 110 Dialoge, 204 Texte, 5 Szenarien, SRS, Karteikarten, Hörtrainer, Zeichen-Canvas, Prüfungen (`N5`–`N2`), Konjugations-Filter (40 Verben / 18 Adj.), Satzbau-Baukasten (30 Sätze `A1`–`B2`), Pitch-Accent-Guide (4 Muster / 18 Paare), Shadowing-Studio (Aufnahme & A/B), **Tägliche 3 Mini-Quests** (Startseite, Bonus-XP), **Kana-Verwechslungs- & Lautlängen-Drill** (`ぬ`/`め`, `シ`/`ツ`, `ソ`/`ン`, `っ` & lange Vokale), **Offline-Satz-Zerleger** (Partikeln & antippbare Wörter), **Karaoke-Mitlese-Modus** (Dialoge & Lesetexte), **18 Offline-Mini-Games** (Shiritori, Memory, Wort-Fall, Richtig/Falsch, Match-5, Sakura-Wortraten, Silben-Salat, Kana-Wordle, Wort-Snake, Solo-Scrabble, Kana-Suchsel, Kana-Wabe, 4×4-Verbindungen, Mini-Kreuzworträtsel, Sushi-Fließband, Silben-Bombe, Hör-Memory, Wort-Leiter), YouTube & YouTube Music Hub + 1-Klick-Suche, 10-Kapitel-App-Tour, iOS/Android-Install & Pixel-10-Optimierung.
- **Stand:** `sw.js` = `nihongo-pwa-v34` · `dist/` aktuell · `test_app.py`: **93/93 OK**.

## Offen
- Keine offenen Punkte.

## Workflow bei Änderungen
`index.html` ändern → **App-Tour/Tutorial prüfen & ggf. aktualisieren** → `CACHE_NAME` in `sw.js` erhöhen → `.\build-dist.ps1` → `python test_app.py`.
