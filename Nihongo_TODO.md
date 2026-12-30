# Nihongo – To-do

## Regeln
- Offline-first PWA (`17` Dateien) · keine Frameworks/Backend/Konten · rein IndexedDB (`nihongo_db`) · Auto-Backup max. 1×/Tag + Erinnerungs-Checker · `_alt/` unverändert.
- **GitHub Pages (Public Repo):** Live unter `https://domicode123.github.io/language-learn-app/` (Auto-Deploy via `.github/workflows/deploy-pages.yml`).
- **Datenschutz / Sicherheit:** **NIE** persönliche Daten, Passwörter, API-Keys, Tokens oder andere Secrets in die App oder ins Repository hinzufügen – alles ist öffentlich einsehbar!
- **Kanji:** A1/A2 ohne · B1 optional · B2 mit Kanji.
- **Sprache:** strikt `DE -> JP <- EN` (kein `DE <-> EN`).

## Stand
- [x] **Stufen 1–35 erledigt:** Modularisiert (17 PWA-Dateien), 5.479 Einträge / 125 Themen, 100 % Offline-EN (`DE -> JP <- EN`), globale Stufen-Steuerung (`A1–B2`), schlanke Startseite mit Heute-Mix (3/5/10 Min.) & Kompakt-Modus, globale Schnellsuche (`🔍`), Praxis-Hub (20 Tools in 4 Gruppen, Kombi-Reiter, Favoriten/Zuletzt genutzt/Filter), Üben-Tab in 2 Reitern & Mehr-Tab in 3 Gruppen mit Filter (Details siehe [README.md](README.md)).
- **Build:** `sw.js` = `nihongo-pwa-v67` · `dist/` aktuell (17 Dateien) · `test_app.py`: **140/140 OK**.

## Offen
*(Aktuell keine offenen Punkte.)*

## Workflow bei Änderungen
`styles.css` / `data-*.js` / `app-*.js` ändern → **App-Tour/Tutorial prüfen** → `CACHE_NAME` in `sw.js` erhöhen → `build-dist.ps1` → `python test_app.py`.
