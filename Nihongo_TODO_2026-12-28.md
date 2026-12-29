# Nihongo – To-do

## Regeln
- Offline-first PWA (`11` Dateien) · keine Frameworks/Backend/Konten · rein IndexedDB (`nihongo_db`) · Auto-Backup max. 1×/Tag + Erinnerungs-Checker · `_alt/` unverändert.
- **GitHub Pages (Public Repo):** Live unter `https://domicode123.github.io/language-learn-app/` (Auto-Deploy via `.github/workflows/deploy-pages.yml`).
- **Datenschutz / Sicherheit:** **NIE** persönliche Daten, Passwörter, API-Keys, Tokens oder andere Secrets in die App oder ins Repository hinzufügen – alles ist öffentlich einsehbar!
- **Kanji:** A1/A2 ohne · B1 optional · B2 mit Kanji.
- **Sprache:** strikt `DE -> JP <- EN` (kein `DE <-> EN`).

## Stand
- [x] **v1 & v2 (Stufen 1–25) komplett erledigt:** 5.359 Einträge (121 Themen, 0 Duplikate), 100 % Offline-EN (On-the-fly-Schalter), Korrektur-Layer (`✏️`), 200 Grammatikregeln, 110 Dialoge, 204 Texte, 5 Szenarien, 16 Schreibaufgaben, 12 Hörtests, 18 Mini-Games (mit Pool-Filter), 482 Fakten des Tages, 8 japanische Themes + 10 Feiertags-Themes + saisonale Effekte + Easter Eggs, 10-Kapitel-App-Tour, Backup-Checker, lokaler Testmodus (`-TestMode`).
- **Build:** `sw.js` = `nihongo-pwa-v54` · `dist/` aktuell (11 PWA-Dateien) · `test_app.py`: **107/107 OK** · v1-Snapshot in `_alt/Nihongo_PWA_v34_2026-12-28/`.

## Offen
*(Aktuell keine offenen Punkte.)*

## Workflow bei Änderungen
`index.html` ändern → **App-Tour/Tutorial prüfen** → `CACHE_NAME` in `sw.js` erhöhen → `build-dist.ps1` → `python test_app.py`.
