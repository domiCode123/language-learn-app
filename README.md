# Nihongo – Offline-First Japanisch-Lern-PWA

Leichtgewichtige, framework-freie **Progressive Web App (PWA)** für Android (inkl. Pixel 10), iOS und Desktop – 100 % lokal, ohne Backend und ohne Konto.

## Enthaltene Inhalte & Funktionen
- **5.479 eindeutige Einträge in 125 Themen** (0 Duplikate, inkl. 4 eigenen Satz-Lektionen mit 120 Alltagssätzen, in **8 aufklappbaren Oberkategorien** + Live-Themensuche), mit festen IDs, Beispielsätzen (A1), durchsuchbarem **Wörterbuch** (inkl. Wort-Fakten), **Lesezeichen** und **Korrigierten Übersetzungen (`✏️` direkt am Wort + Verwaltungsansicht)**
- **Englisch-Support (`DE -> JP <- EN`):** dauerhafter 1-Tipp On-the-fly `DE`/`EN`-Schalter im Header (100 % Offline-EN-Abdeckung für UI, 125 Themen, 5.479 Vokabeln/Sätze, 200 Grammatikregeln, 120 Satzbau-Übungen, 120 Sprachführer-Sätze, 15 Szenarien, 110 Dialoge, 204 Lesetexte, 16 Schreibaufgaben, 12 Hörtests & App-Tour)
- **Kanji-Regel:** A1 & A2 komplett ohne Kanji, B1 mit abschaltbarer Kanji-Hilfe (`B1_KANJI`), B2 mit Kanji (`B2_KANJI`)
- **Praxis & Mini-Games:** **18 Praxis-Tools in 4 aufklappbaren Gruppen** (mit Favoriten `☆`, *Zuletzt genutzt*-Leiste, Live-Filter & Kombi-Reitern für Szenarien/Simulatoren, Satz-Zerleger/Text-Reader sowie Shadowing/Sprach-Check), **Globale Schnellsuche (`🔍` / `/` / `Strg+K`)**, **Geführter Heute-Mix (3 / 5 / 10 Min. inkl. SRS)**, **200 Grammatikregeln** (**120 Satzbau- & Lückentext-Übungen**, Tippen & Hörtests), **110 Dialoge (A1–B2)**, **204 Lesetexte**, **15 Alltags-Mini-Szenarien**, **4 interaktive Alltags-Simulatoren (Konbini, Fahrkartenautomat, Ramen, Hotel; A1/A2 ohne Kanji)**, **Kana-Flick-Tastatur-Trainer (12-Tasten-Wischlayout)**, **120 Alltags- & Reise-Sprachführer-Sätze (12 Kategorien + Zeigekarte + Sentence Mining `＋ SRS`)**, **36 japanische Schilder & Speisekarten (horizontal & vertikal)**, **16 Schreibaufgaben**, **Shadowing-Studio (TTS & lokale Aufnahme)**, **Karaoke-Mitlese-Modus**, **Offline-Satz-Zerleger**, **Verb- & Adjektiv-Konjugator (Formen-Rechner)**, **Karteikarten (Flip & Swipe)**, **19 Offline-Mini-Games** (mit zentralem Wortschatz-Filter inkl. eigener Lern-Listen), **YouTube & YouTube Music Hub**, **8 Spezial-Drills** (Konjugation, Partikeln, Zählwörter, Keigo, Transitiv/Intransitiv, Onomatopoesie, Pitch-Accent, Kana-Verwechslung/Lautlängen), **Zeichen-Canvas (mit Strichreihenfolge)**, **Kanji-Wortfamilien, Radikal-Baukasten (B1/B2) & Eselsbrücken**, **Register-Umschalter (`タメ口` / `丁寧語` / `敬語`)**, **Text-Reader mit `＋ SRS`**, **Dynamischer SRS-Lückentext**, **Sprach-Check (`SpeechRecognition` `ja-JP` + Diff)**, **Fokus-Timer (Pomodoro + Offline-Ambient-Sound)**, **Pendler-Modus 2.0 (Audio-Loop mit MediaSession)**, **Zahlen-, Preis-, Große-Zahlen-(`まん`), Zeit-, Datums- & Wochentag-Hörtrainer**, 60s-Blitzrunde, Hör-Diktat mit Diff
- **Motivation & Langzeitlernen:** SM-2-ähnliches SRS (**Üben-Tab in 2 Reitern:** *Jetzt üben* / *Statistik & Reise*), Tagesziele direkt unter dem schlanken Hero, **Kompakt-Startseite** (Wort/Fakt des Tages & Lernweg einklappbar), **Tägliche 3 Mini-Quests**, **Wort des Tages**, **Fakt des Tages (482 kuratierte Fakten)**, **Shinkansen-Reisekarte (SVG)**, **Verwechslungs-Radar & Duell**, **3 geführte Lernpläne („Roter Faden“)**, **eigene Lern-Listen/Decks (Lesezeichen 2.0)**, 12+1 Abzeichen, 12-Wochen-Heatmap, Schwächen-Radar, Streak-Schutz, `.ics`-Erinnerung, druckbarer Lernbericht, Lernjournal, eigene Vokabeln & CSV/Anki-Export/-Import, **Offline-Geräte-Transfer per Code/QR (`NH1:`)** sowie eine **10-Kapitel-App-Tour** (Mehr-Tab in 3 Gruppen)
- **Design & Barrierefreiheit:** **Globale Stufen-Steuerung (`A1–B2` per Klick ein-/ausschaltbar, ohne Fortschritt zu verlieren)**, Dark Mode, Hochkontrast, **änderbares App-Icon** (10 Vorlagen inkl. Pastell-Rosa `#f6bfca`, freie Farbwahl & 512×512 PNG-Download), **8 japanische Farb-Themes** + **tägliches Zufalls-Theme** + **10 exklusive japanische Feiertags-Themes (mit Rückkehr zum vorherigen Theme)** + **saisonale Hintergrund-Effekte** + **visuelle Easter Eggs**, anpassbare Schriftgröße, Live-Romaji→Hiragana-IME, Sound-Effekte/Haptik, Wisch-Gesten & Tastatur-Shortcuts
- **4-teilige Prüfungen (A1–B2 / JLPT N5–N2)** inkl. optionalem 15-Min-Timer
- **Speicher & Backup:** rein **IndexedDB** (`nihongo_db`, ohne `localStorage`), `navigator.storage.persist()`, automatisches Backup beim Verlassen (optional, standardmäßig aus, max. 1×/Tag + lokaler Snapshot), manuelles Sichern/Teilen/Importieren & **Backup-Erinnerungs-Checker** (7/14/30 Tage oder Aus). Der Reset entfernt Hauptstand und lokalen Restore-Snapshot.
- **Privater Sprachmodus:** Browser-Spracherkennung läuft nur mit explizit angeforderter lokaler Verarbeitung; TTS nutzt nur Stimmen mit `localService=true`. Ist keine lokale Verarbeitung verfügbar, wird die Funktion blockiert und manuelle Eingabe bleibt nutzbar.

## PWA-Dateien (17 Dateien für das Deployment)
1. `index.html` (schlankes HTML-Grundgerüst)
2. `styles.css` (Layout, Themes & Animationen)
3. `lang-de.js` (deutscher Locale-Katalog und i18n-Laufzeit)
4. `lang-en.js` (englischer Locale-Katalog)
5. `en-vocab.js`
6. `en-content1.js`
7. `data-core.js` (Kerndaten, Dialoge, Texte, Grammatik & Lernpläne)
8. `data-vocab.js` (Wortschatz-Packs, Kanji-Hilfen & Satzbau)
9. `app-practice.js` (IndexedDB, Drills, Konjugator, Sprachführer, Schilder, Szenarien, Pendler)
10. `app-games.js` (19 Mini-Games & Wortschatz-Filter)
11. `app-ui.js` (UI, Verwechslungs-Radar, Shinkansen-Karte, Transfer, Themes, App-Icon & `initApp()`)
12. `manifest.webmanifest`
13. `sw.js`
14. `icon.svg`
15. `icon-180.png` (iOS Home-Bildschirm / Apple Touch Icon)
16. `icon-192.png`
17. `icon-512.png`

Die Installationsmetadaten bleiben bewusst sprachneutral (`Nihongo – 日本語`, `DE / EN`) und sind im Browser- sowie Home-Bildschirm-Dialog unabhängig von der gewählten App-Sprache verständlich. Alle Manifest-Varianten lassen Portrait und Landscape zu.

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
python -m playwright install webkit                                   # einmalig für die Safari/WebKit-E2E-Prüfung
python test_app.py                                                    # Automatisierte Python + Playwright E2E-Testsuite
```

Die E2E-Suite unterscheidet drei Stufen: **erreicht** bedeutet, dass ein sichtbarer Hub-Eintrag eine nichtleere, bedienbare Ansicht öffnet; **gültiger Zustand** bedeutet, dass die primäre UI geladen und eine erwartete Aktion ausgeführt werden kann; **vollständig abgeschlossen** bedeutet, dass ein Nutzerflow über sichtbare Controls bis zu einem sichtbaren oder persistenten Ergebnis durchgeführt wird. Praxis und Mehr werden zunächst über sichtbare Klicks gecrawlt, danach werden zentrale Flows – darunter Shadowing, Journal, Schreiben, Dialog, Lesen, Prüfungen, Backup/Import und alle 19 Mini-Games – konkret ausgeführt. Leere Zustände, abgebrochene Prüfungen, Offline-Reload, Importfehler und Berechtigungsverweigerung werden separat geprüft; für Browser-SpeechRecognition bleibt zusätzlich ein deterministischer Stub-Test bestehen, während die Aufnahmeberechtigung über Chromium-CDP real verweigert wird. WebKit läuft dauerhaft mit iPhone- und iPad-Viewports in Portrait/Landscape; der 390/412-px-Toolbar-, Feiertags- und Overflow-Check ist ebenfalls Teil der Suite.

## Entwicklung & Issue-Management
- Die README beschreibt Produktstand, Architektur, Befehle und Release-Abläufe.
- Neue Bugs, Audit-Befunde und offene Entwicklungsaufgaben werden als GitHub-Issues verwaltet.
- Offene Audit-Aufgaben werden im [GitHub-Issue-Tracker](https://github.com/domiCode123/language-learn-app/issues) gepflegt.
- Sichtbare UI-Metadaten, Tutorialtexte und Spielnamen werden per `tr('key')`, `deText('key')` oder `enText('key')` aus den Locale-Dateien geladen; neue Texte dürfen nicht direkt in `app-*.js` stehen. Lerninhalte und japanische Beispielsätze bleiben in ihren dafür vorgesehenen Datenkatalogen.
- `build-dist.ps1` führt `check_i18n.py --static` automatisch aus. Der Check kombiniert Locale-Key-Vollständigkeit, Markup-/SVG- und UI-Metadaten-Scans (inkl. Theme, Feiertag, App-Icon, Quest, Satzbau und Hörtest-Datenblöcke), Inline-DE/EN-Erkennung sowie deutsche Laufzeitprüfung; er ersetzt keinen manuellen visuellen Blick auf neue Ansichten. Die breitere Laufzeitprüfung läuft mit `python check_i18n.py`.
- Änderungen an `styles.css`, `data-*.js` oder `app-*.js`: App-Tour prüfen → `CACHE_NAME` in `sw.js` erhöhen → `build-dist.ps1` ausführen → `python test_app.py` → `python check_i18n.py`.

## Git-Repository & GitHub Pages
- **Remote (`origin`):** https://github.com/domiCode123/language-learn-app.git (Branch `main`, SHA-256, **Public**)
- **Live-URL (GitHub Pages):** https://domicode123.github.io/language-learn-app/
- **Auto-Deployment:** [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) baut `dist/` (via `build-dist.ps1`, inkl. `.nojekyll`) bei jedem Push auf `main` und veröffentlicht die App automatisch auf GitHub Pages.
- **Wichtig (Öffentliches Repo):** Niemals persönliche Daten, Passwörter, API-Keys, Tokens oder `.env`-Dateien in die App oder ins Repository aufnehmen! Alles in diesem Repo und im ausgelieferten Frontend-Code ist öffentlich einsehbar.

## Manueller Geräte- und Sprach-Audit

Automatisierte Viewport- und WebKit-Prüfungen ersetzen keine physischen Geräte. Vor einem Release zusätzlich je einmal dokumentieren:

- **iPhone/Safari:** PWA-Installation, Safe-Area, Tastatur, Navigation, Backup-Import, Linkkopie aus In-App-Browsern sowie Offline-Neustart.
- **Android/Chrome (z. B. Pixel):** Installationsprompt, Vibration, Browserstimmen, Mikrofonfreigabe, lokale Audiodatei, Offline-Neustart und externe Transfer-Links.
- **iPad/Safari:** Portrait/Landscape, Split-View, virtuelle Tastatur, Touch-Targets und Modalfokus.
- **Sprache/Mikrofon:** Berechtigung verweigert/erteilt, verfügbare lokale japanische Stimme, Karaoke, Pendler-Modus, Shadowing-Aufnahme, Speech-Recognition mit und ohne lokale Sprachmodelle.
- **Screenreader:** Skip-Link, Tabreihenfolge, Dialoge, Kartenantworten, Einstellungen und Rücksprung nach Escape/Schließen.

Dokumentation: Gerät/OS/Browser, Datum, getestete Sprache (DE/EN), Ergebnis und Screenshots bzw. kurze Notizen. Kein automatischer Test darf als Ersatz für diesen physischen Smoke-Test ausgegeben werden.
