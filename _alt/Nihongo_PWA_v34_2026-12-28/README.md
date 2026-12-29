# Nihongo – Offline-First Japanisch-Lern-PWA

Leichtgewichtige, framework-freie **Progressive Web App (PWA)** für Android (inkl. Pixel 10), iOS und Desktop – 100 % lokal, ohne Backend und ohne Konto.

## Enthaltene Inhalte & Funktionen
- **5.042 eindeutige Einträge in 120 Themen** (0 Duplikate, in **8 aufklappbaren Oberkategorien** + Live-Themensuche), mit festen IDs, Beispielsätzen (A1) und durchsuchbarem **Wörterbuch** + **Lesezeichen**
- **Kanji-Regel:** A1 & A2 komplett ohne Kanji, B1 mit abschaltbarer Kanji-Hilfe (`B1_KANJI`), B2 mit Kanji (`B2_KANJI`)
- **200 Grammatikregeln** mit Erklärungen, Beispielen, Satzbau-, Lückentext-, Tipp- und reinen Hörübungen
- **110 Dialoge (A1–B2)** + **204 Lesetexte (je 51× A1–B2)** + **16 Schreibaufgaben** + **Lernjournal**
- **Spezial-Drills & Werkzeuge:** Konjugation, Partikeln, Zählwörter, Keigo, Transitiv/Intransitiv, Onomatopoesie, Pitch-Accent, Zeichen-Canvas, Kanji-Wortfamilien & Eselsbrücken, Pendler-Modus, 5-Minuten-Sprint, 60s-Blitzrunde, Hör-Diktat mit Diff, Reise-Sprachführer & Zeigekarte
- **Langzeitlernen:** SM-2-ähnliches SRS, Tagesziele, Wochenaufgaben, 12 Abzeichen, 12-Wochen-Heatmap, Schwächen-Radar, Streak-Schutz, `.ics`-Erinnerung, druckbarer Lernbericht, eigene Vokabeln & CSV/Anki-Export/-Import
- **Design & Barrierefreiheit:** Dark Mode, Hochkontrast, 4 Farb-Themes, anpassbare Schriftgröße, Live-Romaji→Hiragana-IME, Wisch-Gesten & Tastatur-Shortcuts
- **4-teilige Prüfungen (A1–B2)**
- **Speicher & Backup:** rein **IndexedDB** (`nihongo_db`, ohne `localStorage`), `navigator.storage.persist()`, automatisches Backup beim Verlassen (max. 1×/Tag + lokaler Snapshot), manuelles Sichern/Teilen/Importieren

## PWA-Dateien (7 Dateien für das Deployment)
1. `index.html`
2. `manifest.webmanifest`
3. `sw.js`
4. `icon.svg`
5. `icon-180.png` (iOS Home-Bildschirm / Apple Touch Icon)
6. `icon-192.png`
7. `icon-512.png`

## Deployment-Paket erstellen (ohne `_alt/`, Tests & Doku)
```powershell
.\build-dist.ps1
```
Danach liegt alles sauber im Ordner `dist/`:
- **Schnellste Lösung (Netlify Drop):** `dist/` auf `https://app.netlify.com/drop` ziehen → fertige `https://`-URL aufs Handy senden.
- **Dauerhafte Lösung (GitHub Pages / Cloudflare Pages):** Inhalt von `dist/` veröffentlichen → Updates erscheinen auf iOS & Android automatisch über das integrierte Update-Banner.

## Auf iOS & Android installieren
- **iOS (Safari):** Link in **Safari** öffnen (nicht im WhatsApp-/Mail-In-App-Browser; die App erkennt das und zeigt einen „Link kopieren“-Button) → auf **„iOS-Anleitung (3 Schritte)“** oder direkt auf **Teilen → Zum Home-Bildschirm → Hinzufügen** tippen.
- **Android (Chrome / Edge, z. B. Pixel 10):** Auf der Startseite **„App jetzt installieren“** tippen (oder Menü `⋮` → *App installieren*).

## Lokal testen & E2E-Tests
```powershell
.\start-local.ps1   # http://localhost:8080/
python test_app.py  # Automatisierte Python + Playwright E2E-Testsuite
```
*(Hinweis: Der Ordner `_alt/` enthält nur eine ältere Sicherung und bleibt unverändert.)*
