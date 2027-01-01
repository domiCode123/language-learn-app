# UI/UX Design-Guide (Offline-First Mobile-First PWA)

Wiederverwendbare Vorlage für zukünftige Web-Apps & PWAs – abgeleitet aus dem erprobten Design-System und der UX-Struktur von **Nihongo**. Ziel: **ruhige, moderne, einladende Oberfläche**, die sich sowohl am Handy als auch am Desktop mühelos bedienen lässt, 100 % offline funktioniert und auch für „faule“ Alltagsnutzer sofort verständlich ist.

---

## 1. Produkt- & UX-Grundprinzipien („Für faule Alltagsnutzer“)

1. **1-Tipp-Alltagseinstieg (Decision Fatigue vermeiden)**
   - Auf der Startseite oben im **Hero** maximal **2 Kernaktionen**:
     - **Primär-CTA:** *▶ Weiterlernen* (führt direkt da weiter, wo man aufgehört hat)
     - **Geführter Schnellstart:** z. B. *Heute-Mix (3 / 5 / 10 Min.)* – nimmt dem Nutzer jede Auswahl ab und baut automatisch die sinnvollste Kurz-Session.
   - **Keine doppelten Navigations-Buttons im Hero** (nichts wiederholen, was ohnehin in der Bottom-Nav steht).
2. **Klare Priorität von oben nach unten**
   - **Oben:** Status + Kernaktion (Hero) → optionale Banner (nur wenn relevant: Update, Backup-Erinnerung, Install-Hinweis, App-Tour) → **Tagesziel & Fälliges** → **Tägliche Mini-Quests** → aktiver Lern-/Arbeitsplan.
   - **Unten:** Entdeckungs- & Übersichtskarten (*Wort/Tipp des Tages*, Gesamtfortschritt).
   - **Kompakt-Modus:** 1-Tipp-Schalter im Hero klappt die unteren Entdeckungskarten in eine geschlossene `<details>`-Karte ein (Zustand persistent speichern).
3. **Anti-Bloat- & Anti-Dopplungs-Regel**
   - Jedes Feature hat **genau einen** festen Platz in der Navigation.
   - Zwei eng verwandte Modi (z. B. *Mini-Szenarien* & *Simulatoren*, *Analyse* & *Reader*) nicht als zwei getrennte Menüpunkte führen, sondern in **einem Eintrag mit 2-Reiter-Umschaltleiste (`.subtab-bar`)** bündeln.
   - Keine parallelen Schnellstart-Modi (besser *einen* starken „Mix“ als „Mix“ + alten „Sprint“ nebeneinander).
4. **Reibungslose Ein- & Mehrsprachigkeit**
   - Alle UI-Texte aus echten DE/EN-Locale-Dateien über Schlüssel wie `tr('shell.title')` ausgeben – **niemals** sichtbare Labels direkt hardcoden oder Sprachpaare inline im Code ablegen.
   - 1-Tipp-Sprachschalter im Header aktualisiert UI & geöffnete Ansichten live ohne Seitenreload.

---

## 2. Informationsarchitektur & Navigation

### App-Shell
- **Single-Column-Container:** `max-width: 680px; margin: auto;` mit großzügigem Bottom-Padding (`calc(92px + env(safe-area-inset-bottom))`), damit die fixe Bottom-Nav nie Inhalt überdeckt.
- **Sticky Header (Glassmorphism):**
  - Links: Marken-Logo (`38×38px`, `border-radius: 12px`, Gradient `--accent` → `--accent-2`) + Titel (`21px`) + Untertitel (`12px`, `ellipsis`).
  - Rechts: kompakte Icon-Buttons (`min-height: 38–40px`, `border-radius: 12px`): Online-Pill (auf `≤430px` ausblenden), **Globale Schnellsuche (`🔍`)**, Sprache (`DE`/`EN`), Hilfe/App-Tour (`?`), Theme (`🌙`/`☀️`).
- **5-Tab-Bottom-Navigation (`position: fixed; bottom: 0`):**
  - Exakt 5 Tabs in einem `repeat(5, 1fr)`-Grid mit `backdrop-filter: blur(14px)` und `env(safe-area-inset-bottom)`.
  - Aktiver Tab: `aria-current="page"`, `--accent` Textfarbe, `--accent-soft` Hintergrund, `font-weight: 800`.
  - Beispiel-Aufteilung: **Start · Lernen · Praxis · Üben · Mehr**.

### Globale Schnellsuche (`🔍` / `/` / `Strg+K`)
- Ab ~15 Funktionen Pflicht: Ein Modal durchsucht gleichzeitig **Tools/Bereiche**, **Kategorien/Themen**, **Regeln/Doku** und **Einzeleinträge** (mit direkten Inline-Aktionen wie `🔊` / `☆`).
- Bei leerer Suche zeigt es **Zuletzt genutzt** + **Schnellzugriff-Chips**.
- Schließt per `✕`, Backdrop-Klick oder `Escape`.

### Einheitliche Listen- & Hub-Patterns
- Sobald ein Tab mehr als ~6–8 Einträge hat:
  - In **3–4 aufklappbare `<details>`-Gruppen** gliedern (standardmäßig `open`, Zustand persistent in IndexedDB).
  - Darüber eine einheitliche Toolbar (`.prac-toolbar`): **Live-Filter** (`type="search"`) + **„Alle zu / Alle auf“**-Button.
  - Optional (bei >10 Tools): **Favoriten (`☆`)** + **Zuletzt genutzt** als Chip-Leiste ganz oben.
- Für Tabs, die **Aktion und Statistik** mischen (z. B. *Üben*):
  - Mit einer **2-Reiter-Segmentleiste (`.subtab-bar`)** trennen:
    - Reiter 1 (Default): *Jetzt üben* (nur direkt ausführbare Aktionen, max. 4 Karten)
    - Reiter 2: *Statistik & Reise* (Charts, Heatmap, Meilensteine, Abzeichen, Export)

---

## 3. Visuelles Design-System & CSS-Tokens

### Basis-Tokens (`:root`)
Alle Farben laufen konsequent über CSS Custom Properties – Komponenten nutzen **keine** harten Hex-Farben für Text, Flächen oder Rahmen.

```css
:root {
  --bg: #f7f4fb;
  --surface: #ffffff;
  --surface-soft: #f3effa;
  --border: #e8e0f2;
  --text: #231f38;
  --muted: #6e6884;
  --accent: #6c4ed6;
  --accent-2: #e87fb0;
  --accent-soft: #efe9fc;
  --hero-1: #ffdbe9;
  --hero-2: #fbe8f4;
  --ok-bg: #e2f7e9;
  --ok-border: #3db575;
  --err-bg: #ffe8eb;
  --err-border: #e2718a;
  --jp-scale: 1;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: var(--text);
  background: var(--bg);
}
```

### Dark Mode & Hochkontrast
```css
body.dark {
  --bg: #131120;
  --surface: #201d32;
  --surface-soft: #2c2745;
  --border: #3a3456;
  --text: #f3efff;
  --muted: #b7aec9;
  --accent: #9e82f3;
  --accent-soft: #352e56;
  --ok-bg: #1c4a38;
  --ok-border: #40b979;
  --err-bg: #5d2b38;
  --err-border: #e2718a;
}

body.hc {
  --border: #111 !important;
  --text: #000 !important;
  --muted: #222 !important;
  --surface: #fff !important;
  --bg: #f2f2f2 !important;
}
body.dark.hc {
  --border: #fff !important;
  --text: #fff !important;
  --muted: #e8e8e8 !important;
  --surface: #0d0d14 !important;
  --bg: #000 !important;
}
```

### Multi-Theme-Architektur (1 Block pro Theme)
Neue Farb-Themes werden über `body[data-theme="name"]` und `body.dark[data-theme="name"]` ergänzt – alle Komponenten passen sich automatisch an:

```css
body[data-theme="matcha"] {
  --bg: #f4f9f5; --surface: #fff; --surface-soft: #e8f4ec;
  --border: #d3e7d9; --accent: #357a52; --accent-2: #74b987;
  --accent-soft: #e1f2e7; --hero-1: #daf2e2; --hero-2: #eef7e6;
}
```
- `<meta name="theme-color">` bei Theme-/Dark-Mode-Wechsel dynamisch auf `--bg` / `--accent` synchronisieren.
- **Farb-Harmonie-Tipp:** Pro Theme eine klare Hauptfarbe (`--accent`), eine weiche Begleitfarbe (`--accent-2`) und ein stark abgedimmter Flächenton (`--accent-soft`).

### Radien, Typografie, Touch-Targets & Spacing
- **Radien:** Cards `20px` (Mobile `≤430px`: `18px`), Hub-Items `18px`, Buttons `14px`, Inputs/Selects `12px`, Pills/Chips `999px`.
- **Schatten:** Sehr weich (`0 6px 24px #2f1f580a` auf Cards, `0 4px 16px #2f1f5808` auf Hub-Items) – in Dark Mode tragen primär die `--border`-Linien die Trennung.
- **Typografie:** System-Font-Stack (kein externer Font-Download → 100 % offline & schnell), `h1: 21px` (`18px` auf `≤430px`), `h2: 20px`, `h3: 17px`, Fließtext `14–15px`, responsive Fokus-Inhalte mit `clamp(24px, 7.5vw, 40px)`.
- **Touch-Targets:** Buttons mindestens `48px` hoch (`min-height: 48px`), Listeneinträge `66–76px`, Header-/Icon-Buttons `≥38px`, Feedback-Tactile via `:active { transform: scale(.98); }`.
- **Abstände:** Standard-Gap `8–10px`, Card-Padding `18px` (`16px` auf `≤430px`), vertikaler Abstand zwischen Cards `14px`.

---

## 4. Komponenten-Katalog (Copy-Paste-Muster)

| Komponente | Klasse / Struktur | Besonderheiten |
|---|---|---|
| **Hero-Card** | `<section class="card hero">` | Gradient `135deg, --hero-1, --hero-2`, oben Pill-Leiste (Level + Kompakt-Toggle), 3er-Stat-Grid, Progress-Bar, 1 Primary-CTA + kompakter Schnellstart |
| **3er-Stat-Grid** | `.stats` → `3 × .stat` | Halbtransparentes Weiß (`#ffffffb8`, Dark: `#ffffff14`), `border-radius: 14px`, große Zahl (`20px`) + kleines Label |
| **Progress-Bar** | `.progress > div` | `height: 10px`, `border-radius: 99px`, Gradient `--accent-2 → --accent`, `transition: width .3s` |
| **Buttons** | `.btn`, `.btn.secondary`, `.btn.danger`, `.wide` | Primär (`--accent`), Sekundär (`--accent-soft`), Gefahr (`#fbe6eb` / `#a12f52`) |
| **Hub-Zeile mit Favorit** | `.hub-row` → `<button class="hub-item">` + `<button class="hub-fav">` | **Wichtig:** Favoriten-Stern **neben** dem `<button>`, niemals darin verschachteln (HTML/A11y-Standard!) |
| **Sub-Tab-Bar** | `.subtab-bar` → `2 × .subtab-btn` | `role="tablist"`, `aria-selected`, aktiver Tab als schwebende weiße Pill auf `--surface-soft` |
| **Faltbare Gruppe** | `<details class="card prac-group" open>` | `<summary class="prac-group-sum">` mit Chevron `▾`, das bei `[open]` um `180°` rotiert |
| **Modal / Bottom-Sheet** | `.tut-bg` → `.tut-card` | `max-width: 440px`, `max-height: 88dvh`, `overflow-y: auto`, `role="dialog"`, `aria-modal="true"`, schließt per Backdrop & `Escape` |
| **Toast / Notification** | `.sw-toast` | Mittig über der Bottom-Nav (`bottom: calc(74px + env(safe-area-inset-bottom))`), optionaler Action-Button (z. B. *„Aktualisieren“*) |
| **Schnellzugriff-Chips** | `.quick-chips` → `.quick-chip` | Pill-Buttons (`min-height: 34px`) für Favoriten, *Zuletzt genutzt* & Such-Vorschläge |
| **Feedback-Box** | `.feedback` | `--surface-soft`, `border-radius: 14px`, `role="status"` für sofortige Rückmeldung |

---

## 5. Gamification & Langzeit-Motivation (dezent, nicht nervig)

- **Tagesziel** (konfigurierbar, z. B. 10 / 20 / 30 / 50 Aktionen) mit klarer Fortschrittsanzeige direkt unter dem Hero.
- **Streak + automatischer Streak-Schutz** (1× pro Kalenderwoche ein Pausentag ohne Verlust – motiviert langfristig statt frustriert aufzugeben).
- **XP & Level** (z. B. `Level = Math.floor(xp / 100) + 1`) + kleine Bonus-XP für runde Tages-Sessions.
- **Tägliche 3 Mini-Quests** (wechselnde, kleine Aufgaben, anklickbar mit Direkt-Sprung zum passenden Feature).
- **Visuelle Fortschrittsreize (im Statistik-Reiter):** 7-Tage-Balkenchart, 12-Wochen-Heatmap (`.hm-grid`, `12×7`), Meilenstein-Reisekarte (SVG), Abzeichen-Raster (abgeschlossen: `opacity: 1` + `--accent`-Rand; offen: `opacity: .48`).
- **Kleine Überraschungen (Easter Eggs):** Mehrfach-Tipp auf Logo/Level/Greeting oder Konami-Code schaltet ein Bonus-Theme/Konfetti frei – immer dezent und ohne den Alltag zu stören.

---

## 6. Barrierefreiheit, Mobile & Offline-PWA-Standards

### Barrierefreiheit (A11y)
- Skip-Link (`.skip-link`) als erstes Fokus-Element.
- Deutlicher Fokus-Rahmen: `:focus-visible { outline: 3px solid #a782ed; outline-offset: 2px; }`.
- Dynamischer Hauptbereich mit `aria-live="polite"`, Feedback mit `role="status"`, Toggle-Buttons mit `aria-pressed`.
- Animationen konsequent deaktivierbar: `@media(prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }`.
- Druckansicht (`@media print`): Header, Nav, Buttons & Back-Links ausblenden; weißer Hintergrund, schwarzer Text, `break-inside: avoid` auf Cards.

### Tastatur-Shortcuts & Gesten
- **`/`** oder **`Strg/Cmd+K`**: Globale Schnellsuche öffnen (außerhalb von `input`/`textarea`/`select`).
- **`1–6`**: Antwort-Buttons direkt wählen.
- **`Leertaste`**: Audio abspielen / Pausieren.
- **`Enter`**: Weiter-Button auslösen.
- **`Escape`**: Modal/Quiz verlassen.
- **Swipe-Gesten (Touch):** Horizontaler Wisch (`>60px`) für *Weiter/Zurück* in Karten/Quizzen – immer ausgeschlossen auf `canvas`, `input`, `textarea`, `select`, `button` und `.fc-card`.

### Responsive & PWA-Basics
- **0 px horizontaler Overflow** prüfen bei: `390×844` (iPhone), `412×915` (Android), `1280×800` (Desktop).
- **Safe-Area-Insets** (`viewport-fit=cover` + `env(safe-area-inset-top/bottom/left/right)`).
- **Offline-First ohne Backend:**
  - Zustand komplett in **IndexedDB** speichern (kein `localStorage`-Limit, async & robust).
  - JSON-**Backup Export/Import** + konfigurierbare Backup-Erinnerung (7 / 14 / 30 Tage / Aus) + optionaler lokaler Snapshot.
  - **Import-Sanitizing:** Beim Laden eines Backups jedes Feld gegen erwartete Typen/Bereiche prüfen.
  - **Service Worker** mit expliziter `ASSETS`-Liste und `CACHE_NAME`-Bump bei jedem Release + Update-Toast.
  - **Sauberer `dist/`-Build:** Entwicklungs-/Test-Hooks in `/*DEV_TEST_START*/ ... /*DEV_TEST_END*/` kapseln und beim Build automatisch entfernen.
  - **iOS-Hinweise:** Erkennen, ob die App im In-App-Browser/Chrome auf iOS läuft → *„In Safari öffnen + Link kopieren“* und 3-Schritt-Installationsanleitung anzeigen.

---

## 7. Checkliste vor jedem Release (und für neue Apps)

- [ ] **Startseite:** Hero hat ≤ 2 Kernaktionen, Tagesziel/Kernaufgabe steht vor Entdeckungskarten, Kompakt-Modus funktioniert.
- [ ] **Keine Dopplungen:** Jedes Feature hat genau 1 Hauptplatz; eng verwandte Modi teilen sich eine `.subtab-bar`.
- [ ] **Konsistente Tabs:** Große Listen haben `<details>`-Gruppen, Live-Filter und *„Alle zu / Alle auf“*; Status wird gespeichert.
- [ ] **Schnellsuche:** Alle Tools, Kategorien & Einträge über `🔍` / `/` / `Strg+K` erreichbar.
- [ ] **DE/EN (falls mehrsprachig):** Keine hartkodierten UI-Strings; Umschalter wirkt sofort ohne Reload.
- [ ] **Mobile & Desktop:** **0 px horizontaler Overflow** bei `390×844`, `412×915`, `1280×800`; Dark Mode & Hochkontrast lesbar.
- [ ] **App-Tour / Hilfe:** Texte passen zum aktuellen Feature-Stand & zur aktuellen Tool-Anzahl.
- [ ] **Offline & Tests:** `CACHE_NAME` in `sw.js` erhöht, `dist/` neu gebaut, automatisierte E2E-Tests (inkl. Offline-Reload, 0 Konsolen-/JS-Fehler, `dist/`-Smoke-Test) grün.

---

## 8. Kurz-Prompt für zukünftige Projekte (Copy-Paste)

> Baue eine offline-first, mobile-first PWA ohne Framework/Backend (reines HTML/CSS/JS, IndexedDB statt `localStorage`, Service Worker + JSON-Backup) exakt nach den Mustern aus `DESIGN_GUIDE.md`:
> - Single-Column `max-width: 680px`, sticky Glassmorphism-Header mit `🔍` Schnellsuche (`/` / `Strg+K`), 5-Tab-Bottom-Nav mit Safe-Area-Insets.
> - Vollständige CSS-Token-Architektur (`--bg`, `--surface`, `--surface-soft`, `--border`, `--text`, `--muted`, `--accent`, `--accent-2`, `--accent-soft`, `--hero-1/2`, `--ok-*`, `--err-*`) mit Light Mode, Dark Mode, Hochkontrast und austauschbaren `data-theme`-Paletten.
> - UX für faule Alltagsnutzer: schlanker Hero (max. 2 Kernaktionen: Weiter + geführter 3/5/10-Min-Mix), Tagesziel direkt darunter, Kompakt-Modus, keine Feature-Dopplungen, große Listen in aufklappbaren `<details>`-Gruppen mit Live-Filter, „Alle zu/auf“, Favoriten & *Zuletzt genutzt*, sowie 2-Reiter-`.subtab-bar` für Aktion vs. Statistik.
> - Touch-Targets ≥ 48px, `0px` horizontaler Overflow auf `390×844` / `412×915` / `1280×800`, `prefers-reduced-motion`, Keyboard-Shortcuts und E2E-Smoke-Tests.
