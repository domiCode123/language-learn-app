# Nihongo – To-do

## Regeln
- Offline-first PWA (`17` Dateien) · keine Frameworks/Backend/Konten · rein IndexedDB (`nihongo_db`) · Auto-Backup max. 1×/Tag + Erinnerungs-Checker · `_alt/` unverändert.
- **GitHub Pages (Public Repo):** Live unter `https://domicode123.github.io/language-learn-app/` (Auto-Deploy via `.github/workflows/deploy-pages.yml`).
- **Datenschutz / Sicherheit:** **NIE** persönliche Daten, Passwörter, API-Keys, Tokens oder andere Secrets in die App oder ins Repository hinzufügen – alles ist öffentlich einsehbar!
- **Kanji:** A1/A2 ohne · B1 optional · B2 mit Kanji.
- **Sprache:** strikt `DE -> JP <- EN` (kein `DE <-> EN`).

## Stand
- [x] **Stufen 1–44 abgeschlossen:** 17 PWA-Dateien, 5.479 Einträge / 125 Themen, 100 % Offline-EN (`DE -> JP <- EN`), globale Stufen-Steuerung (`A1–B2`), Kompakt-Startseite mit Heute-Mix, einheitliche Hubs (Lernen: 8 Gruppen · Praxis: 18 Tools · Mini-Games: 19 Spiele · Mehr: 3 Gruppen · Üben: 2 Reiter), Auto-Weiter & aktuelle 10-Kapitel-App-Tour (Details in [README.md](README.md)).
- [x] **Qualitätssicherung & Build:** `sw.js` = `nihongo-pwa-v81` (`dist/` aktuell) · `test_app.py` **162/162 OK** · `check_i18n.py` **0 Funde (87 Ansichten)**.

## Offen
- *(keine offenen Punkte)*

## Workflow bei Änderungen
`styles.css` / `data-*.js` / `app-*.js` ändern → **App-Tour/Tutorial prüfen** → `CACHE_NAME` in `sw.js` erhöhen → `build-dist.ps1` → `python test_app.py` → `python check_i18n.py`.
