# Nihongo – Offline-First Japanisch-Lern-PWA

Leichtgewichtige, framework-freie **Progressive Web App (PWA)** für Android (inkl. Pixel 10), iOS und Desktop – 100 % lokal, ohne Backend und ohne Konto.

## Enthaltene Inhalte & Funktionen
- **5.359 eindeutige Einträge in 121 Themen** (0 Duplikate, in **8 aufklappbaren Oberkategorien** + Live-Themensuche), mit festen IDs, Beispielsätzen (A1), durchsuchbarem **Wörterbuch** (inkl. Wort-Fakten), **Lesezeichen** und **Korrigierten Übersetzungen (`✏️` direkt am Wort + Verwaltungsansicht)**
- **Englisch-Support (`DE -> JP <- EN`):** dauerhafter 1-Tipp On-the-fly `DE`/`EN`-Schalter im Header (100 % Offline-EN-Abdeckung für UI, 121 Themen, 5.359 Vokabeln, 200 Grammatikregeln, 5 Szenarien, 110 Dialoge, 204 Lesetexte, 16 Schreibaufgaben, 12 Hörtests & App-Tour)
- **Kanji-Regel:** A1 & A2 komplett ohne Kanji, B1 mit abschaltbarer Kanji-Hilfe (`B1_KANJI`), B2 mit Kanji (`B2_KANJI`)
- **Praxis & Mini-Games:** **200 Grammatikregeln** (Satzbau-Baukasten, Lückentext, Tippen & Hörtests), **110 Dialoge (A1–B2)**, **204 Lesetexte**, **5 Alltags-Mini-Szenarien**, **16 Schreibaufgaben**, **Shadowing-Studio (TTS & lokale Aufnahme)**, **Karaoke-Mitlese-Modus**, **Offline-Satz-Zerleger**, **Karteikarten (Flip & Swipe)**, **18 Offline-Mini-Games** (mit zentralem Wortschatz-Filter), **YouTube & YouTube Music Hub**, **8 Spezial-Drills** (Konjugation, Partikeln, Zählwörter, Keigo, Transitiv/Intransitiv, Onomatopoesie, Pitch-Accent, Kana-Verwechslung/Lautlängen), **Zeichen-Canvas (mit Strichreihenfolge)**, Kanji-Wortfamilien & Eselsbrücken, Pendler-Modus, 5-Minuten-Sprint, 60s-Blitzrunde, Hör-Diktat mit Diff, Reise-Sprachführer & Zeigekarte
- **Motivation & Langzeitlernen:** SM-2-ähnliches SRS, Tagesziele, **Tägliche 3 Mini-Quests**, **Wort des Tages**, **Fakt des Tages (482 kuratierte Fakten)**, 12+1 Abzeichen, 12-Wochen-Heatmap, Schwächen-Radar, Streak-Schutz, `.ics`-Erinnerung, druckbarer Lernbericht, Lernjournal, eigene Vokabeln & CSV/Anki-Export/-Import sowie eine **10-Kapitel-App-Tour**
- **Design & Barrierefreiheit:** Dark Mode, Hochkontrast, **8 japanische Farb-Themes** + **10 exklusive japanische Feiertags-Themes** + **saisonale Hintergrund-Effekte** + **visuelle Easter Eggs**, anpassbare Schriftgröße, Live-Romaji→Hiragana-IME, Sound-Effekte/Haptik, Wisch-Gesten & Tastatur-Shortcuts
- **4-teilige Prüfungen (A1–B2 / JLPT N5–N2)** inkl. optionalem 15-Min-Timer
- **Speicher & Backup:** rein **IndexedDB** (`nihongo_db`, ohne `localStorage`), `navigator.storage.persist()`, automatisches Backup beim Verlassen (max. 1×/Tag + lokaler Snapshot), manuelles Sichern/Teilen/Importieren & **Backup-Erinnerungs-Checker** (7/14/30 Tage oder Aus)

## PWA-Dateien (11 Dateien für das Deployment)
1. `index.html`
2. `lang-en.js`
3. `en-vocab.js`
4. `en-content1.js`
5. `en-content2.js`
6. `manifest.webmanifest`
7. `sw.js`
8. `icon.svg`
9. `icon-180.png` (iOS Home-Bildschirm / Apple Touch Icon)
10. `icon-192.png`
11. `icon-512.png`

## Deployment-Paket erstellen (ohne Testmodus, Tests & Doku)
```powershell
powershell -ExecutionPolicy Bypass -File .\build-dist.ps1
```
Danach liegt alles sauber im Ordner `dist/`:
- **Schnellste Lösung (Netlify Drop):** `dist/` auf `https://app.netlify.com/drop` ziehen → fertige `https://`-URL aufs Handy senden.
- **Dauerhafte Lösung (GitHub Pages / Cloudflare Pages):** Inhalt von `dist/` veröffentlichen → Updates erscheinen auf iOS & Android automatisch über das integrierte Update-Banner.

## Auf iOS & Android installieren
- **iOS (Safari):** Link in **Safari** öffnen (nicht im WhatsApp-/Mail-In-App-Browser; die App erkennt das und zeigt einen „Link kopieren“-Button) → auf **„iOS-Anleitung (3 Schritte)“** oder direkt auf **Teilen → Zum Home-Bildschirm → Hinzufügen** tippen.
- **Android (Chrome / Edge, z. B. Pixel 10):** Auf der Startseite **„App jetzt installieren“** tippen (oder Menü `⋮` → *App installieren*).

## Lokal testen & E2E-Tests
```powershell
powershell -ExecutionPolicy Bypass -File .\start-local.ps1            # http://localhost:8080/
powershell -ExecutionPolicy Bypass -File .\start-local.ps1 -TestMode  # lokales Testpanel (dev-test.js, nicht in dist/)
python test_app.py                                                    # Automatisierte Python + Playwright E2E-Testsuite
```

## Git-Repository & GitHub Pages
- **Remote (`origin`):** https://github.com/domiCode123/language-learn-app.git (Branch `main`, SHA-256, **Public**)
- **Live-URL (GitHub Pages):** https://domicode123.github.io/language-learn-app/
- **Auto-Deployment:** [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) baut `dist/` (via `build-dist.ps1`, inkl. `.nojekyll`) bei jedem Push auf `main` und veröffentlicht die App automatisch auf GitHub Pages.
- **Wichtig (Öffentliches Repo):** Niemals persönliche Daten, Passwörter, API-Keys, Tokens oder `.env`-Dateien in die App oder ins Repository aufnehmen! Alles in diesem Repo und im ausgelieferten Frontend-Code ist öffentlich einsehbar.
