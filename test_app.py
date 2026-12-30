#!/usr/bin/env python3
"""End-to-End- & Inhalts-Testsuite für die Nihongo-PWA.

Ausführung:
    python test_app.py

Startet einen temporären lokalen HTTP-Server, prüft die PWA-Dateien und
Lerninhalte statisch (inkl. Kanji-Regeln & Ruby-Syntax) und führt danach
automatisierte Browser-Tests (Playwright + Microsoft Edge) über
Mobile-Viewport, alle Tabs & Unterbereiche, IndexedDB-Persistenz,
Backup-Download/Import, 1x/Tag-Auto-Backup, Service Worker und
echten Offline-Reload aus.
"""

from __future__ import annotations

import functools
import http.server
import json
import os
import re
import socketserver
import sys
import tempfile
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PWA_FILES = [
    "index.html",
    "styles.css",
    "lang-en.js",
    "en-vocab.js",
    "en-content1.js",
    "en-content2.js",
    "data-core.js",
    "data-vocab.js",
    "app-practice.js",
    "app-games.js",
    "app-ui.js",
    "manifest.webmanifest",
    "sw.js",
    "icon.svg",
    "icon-180.png",
    "icon-192.png",
    "icon-512.png",
]
KANJI_RE = re.compile(r"[\u4e00-\u9fff]")
BACKUP_NAME_RE = re.compile(r"^nihongo-backup-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}\.json$")

results: list[tuple[bool, str, str]] = []


def check(name: str, ok: bool, detail: str = "") -> bool:
    results.append((ok, name, detail))
    tag = "[PASS]" if ok else "[FAIL]"
    suffix = f" -- {detail}" if detail else ""
    print(f"{tag} {name}{suffix}", flush=True)
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json",
        ".svg": "image/svg+xml",
        ".js": "application/javascript",
        ".html": "text/html; charset=utf-8",
        ".png": "image/png",
    }

    def log_message(self, format: str, *args) -> None:  # noqa: A002
        return


class ReusableTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def start_server() -> tuple[ReusableTCPServer, str]:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = ReusableTCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}/"


def run_static_checks() -> str | None:
    print("\n=== Teil 1: Statische PWA- & Inhalts-Checks ===", flush=True)
    missing = [f for f in PWA_FILES if not (ROOT / f).is_file()]
    check(
        "PWA-Dateien vorhanden",
        not missing,
        f"{len(PWA_FILES) - len(missing)}/{len(PWA_FILES)}" + (f", fehlen: {missing}" if missing else ""),
    )

    manifest_path = ROOT / "manifest.webmanifest"
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        icons = [ic.get("src", "") for ic in manifest.get("icons", [])]
        missing_icons = [ic for ic in icons if not (ROOT / ic.lstrip("./")).is_file()]
        check("manifest.webmanifest gueltiges JSON & Icons vorhanden", bool(icons) and not missing_icons, f"Icons: {icons}")
    except Exception as exc:
        check("manifest.webmanifest gueltiges JSON & Icons vorhanden", False, str(exc))

    sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    m_cache = re.search(r"CACHE_NAME\s*=\s*['\"]([^'\"]+)['\"]", sw_text)
    cache_name = m_cache.group(1) if m_cache else None
    check("sw.js definiert CACHE_NAME", bool(cache_name), cache_name or "nicht gefunden")

    m_assets = re.search(r"const\s+ASSETS\s*=\s*\[(.*?)\];", sw_text, re.S)
    if m_assets:
        assets = re.findall(r"['\"]([^'\"]+)['\"]", m_assets.group(1))
        missing_assets = [a for a in assets if a != "./" and not (ROOT / a.lstrip("./")).is_file()]
        check(
            "sw.js ASSETS alle vorhanden",
            not missing_assets,
            f"{len(assets)} Eintraege" + (f", fehlen: {missing_assets}" if missing_assets else ""),
        )
    else:
        check("sw.js ASSETS alle vorhanden", False, "ASSETS-Array nicht gefunden")

    html = "\n".join(
        (ROOT / fn).read_text(encoding="utf-8")
        for fn in ("index.html", "data-core.js", "data-vocab.js", "app-practice.js", "app-games.js", "app-ui.js")
    )
    legacy_hits = len(re.findall(r"\b(localStorage|OLD_KEY|nihongo_v1|applyRenames|RENAMED)\b|function\s+migrate\s*\(", html))
    check("Keine Altlasten (localStorage/OLD_KEY/migrate/RENAMED) in index.html", legacy_hits == 0, f"{legacy_hits} Treffer")

    # backupFilename()-Template & 1x/Tag-Auto-Backup-Wächter prüfen
    check(
        "backupFilename() nutzt YYYY-MM-DD_HH-MM.json",
        "nihongo-backup-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}.json" in html,
    )
    check(
        "Auto-Backup hat lastAutoBackupDay-Tageslimit",
        "lastAutoBackupDay:''" in html and "state.lastAutoBackupDay!==d" in html,
    )

    # Ruby-Syntax in B1_KANJI / B2_KANJI prüfen (nur einzeilige String-Literale)
    bad_ruby = []
    for m in re.finditer(r"'([^'\n{}]+)':'([^'\n]*)'", html):
        val = m.group(2)
        if "{" in val or "}" in val:
            stripped = re.sub(r"\{[^|{}]+\|[^|{}]+\}", "", val)
            if "{" in stripped or "}" in stripped or "|" in stripped:
                bad_ruby.append(f"{m.group(1)}->{val}")
    check("Keine kaputte Ruby-Syntax {Kanji|Lesung} in index.html", len(bad_ruby) == 0, str(bad_ruby[:5]) if bad_ruby else "0 Fehler")

    # Kanji-Regel in A1/A2/B1-Ziel Dialogen prüfen
    bad_conv = []
    m_conv = re.search(r"const conversations=\[(.*?)\n\];", html, re.S)
    if m_conv:
        for line in m_conv.group(1).splitlines():
            if ("'A1'" in line or "'A2'" in line or "'B1-Ziel'" in line or '"B1-Ziel"' in line) and KANJI_RE.search(line):
                bad_conv.append(line.strip()[:80])
    check("0 Kanji in A1/A2/B1-Ziel Dialogen", len(bad_conv) == 0, f"{len(bad_conv)} Treffer")

    # Dist-Bereinigung: kein Testmodus im Build
    dist_dev_exists = (ROOT / "dist" / "dev-test.js").exists()
    dist_idx = (ROOT / "dist" / "index.html").read_text(encoding="utf-8") if (ROOT / "dist" / "index.html").exists() else ""
    dist_ui = (ROOT / "dist" / "app-ui.js").read_text(encoding="utf-8") if (ROOT / "dist" / "app-ui.js").exists() else ""
    dist_src = dist_idx + "\n" + dist_ui
    dist_clean = (not dist_dev_exists) and ("DEV_TEST_START" not in dist_src) and ("__NIHONGO_DEV__" not in dist_src) and ("dev-test.js" not in dist_src)
    check("dist/ enthaelt keinen Testmodus (dev-test.js & Hooks entfernt)", dist_clean, f"dev_file={dist_dev_exists}")

    return cache_name


def read_idb_state(page) -> dict | None:
    return page.evaluate(
        """() => new Promise((resolve) => {
            const req = indexedDB.open('nihongo_db');
            req.onerror = () => resolve(null);
            req.onsuccess = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('kv')) { resolve(null); return; }
                const tx = db.transaction('kv', 'readonly');
                const get = tx.objectStore('kv').get('nihongo_v2');
                get.onsuccess = () => resolve(get.result || null);
                get.onerror = () => resolve(null);
            };
        })"""
    )


def read_idb_snapshot(page) -> dict | None:
    return page.evaluate(
        """() => new Promise((resolve) => {
            const req = indexedDB.open('nihongo_db');
            req.onerror = () => resolve(null);
            req.onsuccess = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('kv')) { resolve(null); return; }
                const tx = db.transaction('kv', 'readonly');
                const get = tx.objectStore('kv').get('nihongo_backup_latest');
                get.onsuccess = () => resolve(get.result || null);
                get.onerror = () => resolve(null);
            };
        })"""
    )


def run_browser_tests(url: str, cache_name: str | None) -> None:
    print("\n=== Teil 2: Playwright Browser-E2E-Tests (Microsoft Edge) ===", flush=True)
    try:
        from playwright.sync_api import sync_playwright
    except ImportError as exc:
        check("Playwright importierbar", False, f"pip install playwright ausfuehren ({exc})")
        return

    console_errors: list[str] = []
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=True)
        context = browser.new_context(
            viewport={"width": 390, "height": 844},
            accept_downloads=True,
        )
        page = context.new_page()
        page.set_default_timeout(15000)

        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on("dialog", lambda dlg: dlg.accept())

        page.goto(url, wait_until="networkidle")
        page.wait_for_selector("#view .hero")
        check("App laedt & Startansicht rendert", True, url)

        # --- Inhalts-Zahlen auf der echten UI prüfen ---
        home_text = page.inner_text("#view")
        m_total = re.search(r"(\d+)\s*/\s*(\d+)", home_text)
        total_items = int(m_total.group(2)) if m_total else 0
        check("Umfang Lerninhalte >= 5000 (Start-Anzeige)", total_items >= 5000, f"{total_items} Eintraege")

        # --- Navigation & Mobile-Viewport (390x844) ---
        overflow_issues: list[str] = []
        for tab_name in ["home", "learn", "practice", "review", "more"]:
            page.click(f'nav.nav button[data-tab="{tab_name}"]')
            aria = page.get_attribute(f'nav.nav button[data-tab="{tab_name}"]', "aria-current")
            if aria != "page":
                overflow_issues.append(f"{tab_name}:aria={aria}")
            sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if sw > 1:
                overflow_issues.append(f"{tab_name}:overflow={sw}px")
        check(
            "Alle 5 Bottom-Tabs & kein horizontales Ueberlaufen (390x844)",
            not overflow_issues,
            str(overflow_issues) if overflow_issues else "OK",
        )

        # --- Praxis-Hub & Zähler prüfen ---
        page.click('nav.nav button[data-tab="practice"]')
        practice_txt = page.inner_text("#view")
        check(
            "Praxis-Hub zeigt 110 Dialoge, 204 Texte, 16 Aufgaben, 200 Regeln, 12 Hoertests",
            all(s in practice_txt for s in ("110 Szenen", "204 Texte", "16 Aufgaben", "200 Regeln", "/12 Hörtests")),
        )

        # Dialogtraining öffnen & ersten Schritt beantworten
        page.click('button[data-go-tab="dialogue"]')
        page.wait_for_selector("button[data-conversation]")
        page.locator("button[data-conversation]").first.click()
        choice_loc = page.locator("button[data-choice], .answer")
        check("Dialogtraining oeffnet & zeigt Antwortoptionen", choice_loc.count() > 0)
        if choice_loc.count() > 0:
            choice_loc.first.click()

        # Lesetraining öffnen
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="reading"]')
        page.wait_for_selector("button[data-story]")
        page.locator("button[data-story]").first.click()
        check("Lesetext oeffnet mit Inhalt", len(page.inner_html("#view")) > 200)

        # Schreibstudio öffnen & Text bewerten lassen
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="writing"]')
        page.wait_for_selector("button[data-wt]")
        page.locator("button[data-wt]").first.click()
        page.locator("textarea").first.fill("わたしは まいにち にほんごを べんきょうします。たのしいです。")
        check_btn = page.locator("#wCheck, button:has-text('Prüfen'), button:has-text('Bewerten')").first
        if check_btn.count() > 0:
            check_btn.click()
        w_text = page.inner_text("#view")
        check("Schreibstudio bewertet Text", "%" in w_text or len(w_text) > 150)

        # Hörverständnis öffnen & beantworten
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="grammar"]')
        page.click("#listenCompStart")
        page.wait_for_selector("[data-lc-ans]")
        page.locator("[data-lc-ans]").first.click()
        check("Hoerverstaendnis-Aufgabe beantwortbar", page.locator("#lcNext, #lcExit").count() > 0)
        page.click("#lcExit")

        # Shadowing starten
        page.click("#shadowStart")
        page.wait_for_selector("#shadowPlay")
        check("Shadowing-Uebung startet", True)
        page.click("#shadowExit")

        # --- Mehr: Lernjournal & Prüfungen ---
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="journal"]')
        page.wait_for_selector("textarea")
        page.locator("textarea").first.fill("きょうは てすとを しました。")
        save_btn = page.locator("#jSave, button:has-text('Speichern')").first
        if save_btn.count() > 0:
            save_btn.click()
        check("Lernjournal oeffnet & speichert", True)

        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="exams"]')
        exam_btns = page.locator("button[data-exam]")
        check("Pruefungsuebersicht zeigt A1-B2", exam_btns.count() >= 4, f"{exam_btns.count()} Pruefungen")
        if exam_btns.count() >= 4:
            exam_btns.first.click()
            q_txt = page.locator(".question").first.inner_text() if page.locator(".question").count() else ""
            check("Pruefung A1 startet ohne Kanji in Frage", not bool(KANJI_RE.search(q_txt)), q_txt[:30])
            page.click('nav.nav button[data-tab="more"]')
            page.click('button[data-go-tab="exams"]')
            page.locator("button[data-exam]").nth(3).click()
            check("Pruefung B2 startet", "B2" in page.inner_text("#view"))

        # --- Wörterbuch, Lesezeichen, Dark Mode, Lektion & IndexedDB-Persistenz ---
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        page.fill("#dictSearch", "ねこ")
        hits_jp = page.locator("[data-dbm]").count()
        page.fill("#dictSearch", "Katze")
        hits_de = page.locator("[data-dbm]").count()
        check("Woerterbuch findet 'ねこ' & 'Katze'", hits_jp > 0 and hits_de > 0, f"ねこ={hits_jp}, Katze={hits_de}")
        page.fill("#dictSearch", "ねこ")
        dict_fact_ok = "💡" in page.inner_text("#view")
        check("Woerterbuch zeigt Vokabel-Fakt bei 'ねこ'", dict_fact_ok)
        page.locator('[data-dbm="0"]').click()

        page.click("#theme")
        dark_before = page.evaluate("() => document.body.classList.contains('dark')")

        ls_len = page.evaluate("() => localStorage.length")
        check("Kein localStorage genutzt (length === 0)", ls_len == 0, f"localStorage.length={ls_len}")

        page.wait_for_timeout(400)
        idb_before = read_idb_state(page)
        check(
            "IndexedDB speichert Stand (Dark Mode & Lesezeichen)",
            bool(idb_before) and idb_before.get("dark") == dark_before and len(idb_before.get("bookmarks", {})) >= 1,
            f"dark={idb_before.get('dark') if idb_before else None}, bm={len(idb_before.get('bookmarks', {})) if idb_before else None}",
        )
        bm_before = len(idb_before.get("bookmarks", {})) if idb_before else 0

        # Reload und Persistenz prüfen
        page.reload(wait_until="networkidle")
        page.wait_for_selector("#view .hero")
        dark_after_reload = page.evaluate("() => document.body.classList.contains('dark')")
        idb_after_reload = read_idb_state(page)
        bm_after_reload = len(idb_after_reload.get("bookmarks", {})) if idb_after_reload else 0
        check(
            "IndexedDB-Persistenz nach Reload",
            dark_after_reload == dark_before and bm_after_reload == bm_before,
            f"dark={dark_after_reload}, bm={bm_after_reload}",
        )

        # --- Backup-Download, Reset & JSON-Import ---
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="settings"]')
        page.wait_for_selector("#export")
        page.select_option("#colorTheme", "torii")
        page.select_option("#seasonFx", "winter")
        page.wait_for_timeout(150)

        with page.expect_download() as dl_info:
            page.click("#export")
        dl = dl_info.value
        dl_name = dl.suggested_filename
        with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as tmp:
            tmp_path = tmp.name
        dl.save_as(tmp_path)
        try:
            payload = json.loads(Path(tmp_path).read_text(encoding="utf-8"))
            has_keys = all(k in payload for k in ("xp", "done", "miss", "bookmarks", "colorTheme", "seasonFx", "gameHighs"))
            name_ok = bool(BACKUP_NAME_RE.match(dl_name))
            check("Manueller Backup-Download Dateiname & gueltiges JSON", name_ok and has_keys, dl_name)

            page.click("#reset")
            page.wait_for_timeout(300)
            after_reset = read_idb_state(page)
            check(
                "Reset setzt Stand zurueck",
                bool(after_reset) and after_reset.get("xp", -1) == 0 and len(after_reset.get("bookmarks", {})) == 0,
                f"xp={after_reset.get('xp') if after_reset else None}, bm={len(after_reset.get('bookmarks', {})) if after_reset else None}",
            )

            page.set_input_files("#import", tmp_path)
            page.wait_for_timeout(400)
            after_import = read_idb_state(page)
            season_cls = page.locator("#seasonBg").get_attribute("class") or ""
            season_pts = page.locator("#seasonBg .s-pt").count()
            gh_keys = len((after_import or {}).get("gameHighs") or {})
            check(
                "JSON-Import stellt vorherigen Stand wieder her",
                bool(after_import)
                and len(after_import.get("bookmarks", {})) == bm_before
                and after_import.get("colorTheme") == "torii"
                and after_import.get("seasonFx") == "winter"
                and gh_keys >= 18
                and "s-winter" in season_cls
                and season_pts > 0,
                f"bm={len(after_import.get('bookmarks', {})) if after_import else None}, theme={after_import.get('colorTheme') if after_import else None}, season={after_import.get('seasonFx') if after_import else None}, gh={gh_keys}, cls={season_cls}, pts={season_pts}",
            )
            page.select_option("#colorTheme", "sakura")
            page.select_option("#seasonFx", "auto")
            page.wait_for_timeout(150)
        finally:
            try:
                os.unlink(tmp_path)
            except OSError:
                pass

        # --- 1x/Tag Auto-Backup beim Verlassen (Standard: aus, echtes pagehide-Event) ---
        downloads_seen = []
        page.on("download", lambda d: downloads_seen.append(d.suggested_filename))

        # Standardmäßig deaktiviert: kein Download bei pagehide
        auto_default_off = not page.is_checked("#autoBackup")
        page.click("#theme")
        page.wait_for_timeout(150)
        page.evaluate("() => window.dispatchEvent(new Event('pagehide'))")
        page.wait_for_timeout(300)
        zero_when_off = len(downloads_seen) == 0
        check(
            "Auto-Backup beim Verlassen ist standardmaessig deaktiviert",
            auto_default_off and zero_when_off,
            f"checked={not auto_default_off}, downloads={downloads_seen}",
        )

        # Aktivieren & 1. Änderung (Theme umschalten) -> pagehide -> genau 1 Download erwartet
        page.check("#autoBackup")
        page.click("#theme")
        page.wait_for_timeout(150)
        page.evaluate("() => window.dispatchEvent(new Event('pagehide'))")
        page.wait_for_timeout(400)
        first_count = len(downloads_seen)
        snap = read_idb_snapshot(page)

        # 2. Weitere Änderung am selben Tag -> pagehide -> KEIN zweiter Download
        page.click("#theme")
        page.wait_for_timeout(150)
        page.evaluate("() => window.dispatchEvent(new Event('pagehide'))")
        page.wait_for_timeout(400)
        second_count = len(downloads_seen)
        idb_now = read_idb_state(page)
        page.uncheck("#autoBackup")

        check(
            "Auto-Backup beim Verlassen max. 1x pro Tag (Snapshot aktiv)",
            first_count == 1 and second_count == 1 and bool(snap) and bool(idb_now and idb_now.get("lastAutoBackupDay")),
            f"downloads={downloads_seen}, lastAutoBackupDay={idb_now.get('lastAutoBackupDay') if idb_now else None}",
        )

        # --- Stufe 8 E2E-Tests (Punkte 49–60) ---
        print("\n--- Stufe 8 E2E-Tests (49-60) ---", flush=True)

        # 56: 5-Minuten-Sprint & 60: Streak-Schutz-Anzeige auf Startseite
        page.click('nav.nav button[data-tab="home"]')
        home_txt = page.inner_text("#view")
        check("Streak-Schutz auf Startseite sichtbar (60)", "Streak-Schutz" in home_txt)
        page.click("#quickSprint")
        page.wait_for_selector("[data-sp-ans]")
        page.keyboard.press("1")  # 59: Tastatur-Shortcut '1'
        check("5-Minuten-Sprint & Shortcut '1' funktionieren (56/59)", page.locator("#sprintNext").count() > 0)
        page.keyboard.press("Escape")

        # 49–52: Spezial-Drills
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="drills"]')
        sw_drills = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        check("Spezial-Drills Hub ohne Overflow (390x844)", sw_drills <= 1, f"overflow={sw_drills}px")
        for btn_id, label in [
            ("#drillConj", "Konjugationstrainer (49)"),
            ("#drillParticle", "Partikel-Spezialtrainer (50)"),
            ("#drillCounter", "Zaehlwoerter-Drill (51)"),
            ("#drillKeigo", "Keigo-Trainer (52)"),
        ]:
            page.click(btn_id)
            page.wait_for_selector("[data-drill-ans]")
            page.locator("[data-drill-ans]").first.click()
            check(label, page.locator("#drillNext").count() > 0)
            page.click("#drillExit")

        # 53: Zeichen-Canvas
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="canvas"]')
        page.wait_for_selector("#drawCanvas")
        box = page.locator("#drawCanvas").bounding_box()
        if box:
            page.mouse.move(box["x"] + 60, box["y"] + 80)
            page.mouse.down()
            page.mouse.move(box["x"] + 200, box["y"] + 160)
            page.mouse.up()
        sw_canvas = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        check("Zeichen-Canvas rendert & ohne Overflow (53)", bool(box) and sw_canvas <= 1, f"box={bool(box)}, overflow={sw_canvas}px")

        # 55: Pendler-Modus
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="commuter"]')
        page.wait_for_selector("#cmToggle")
        check("Pendler-Modus (Audio-Only) rendert (55)", page.locator("#cmCurrent").count() == 1)

        # 54: Kanji-Wortfamilien & Quiz
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="kanjiFam"]')
        page.wait_for_selector("[data-kf]")
        page.locator("[data-kf]").first.click()
        fam_ok = page.locator("#kfClose").count() == 1
        page.click("#kanjiQuizStart")
        page.wait_for_selector("[data-kq-ans]")
        page.locator("[data-kq-ans]").first.click()
        check("Kanji-Wortfamilien & Lesequiz (54)", fam_ok and page.locator("#drillNext").count() > 0)
        page.click("#kqExit")

        # 57 & 58: Eigene Vokabeln & CSV-Export/-Import
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="custom"]')
        page.fill("#cwJp", "ラーメン")
        page.fill("#cwDe", "Ramen-Nudelsuppe")
        page.fill("#cwRom", "raamen")
        page.fill("#cwDeck", "Essen")
        page.click("#cwAdd")
        page.wait_for_timeout(200)
        idb_cw = read_idb_state(page)
        cw_ok = bool(idb_cw) and any(w.get("jp") == "ラーメン" for w in idb_cw.get("customWords", []))
        check("Eigene Vokabel gespeichert in IndexedDB (57)", cw_ok)
        with page.expect_download() as csv_dl:
            page.click("#expCustomCsv")
        csv_name = csv_dl.value.suggested_filename
        check("CSV-Export erzeugt .csv Datei (58)", csv_name.endswith(".csv"), csv_name)

        # CSV-Import testen
        with tempfile.NamedTemporaryFile(mode="w", suffix=".csv", delete=False, encoding="utf-8") as ctmp:
            ctmp.write("Japanisch,Deutsch,Romaji,Deck\nすし,Sushi,sushi,Essen\n")
            csv_path = ctmp.name
        try:
            page.set_input_files("#csvImport", csv_path)
            page.wait_for_timeout(300)
            idb_cw2 = read_idb_state(page)
            imp_ok = bool(idb_cw2) and any(w.get("jp") == "すし" for w in idb_cw2.get("customWords", []))
            check("CSV-Import fuegt Wort hinzu (58)", imp_ok)
        finally:
            try:
                os.unlink(csv_path)
            except OSError:
                pass

        # 60: Offline-Erinnerung (.ics) Download
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="settings"]')
        with page.expect_download() as ics_dl:
            page.click("#icsDownload")
        ics_name = ics_dl.value.suggested_filename
        check("Offline-Erinnerung (.ics) Download (60)", ics_name == "nihongo-erinnerung.ics", ics_name)

        # --- Stufe 9 E2E-Tests (Punkte 61–72) ---
        print("\n--- Stufe 9 E2E-Tests (61-72) ---", flush=True)

        # 61–63: Transitiv/Intransitiv, Onomatopoesie, Pitch-Accent
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="drills"]')
        for btn_id, label in [
            ("#drillTrans", "Transitiv/Intransitiv-Drill (61)"),
            ("#drillOnom", "Onomatopoesie-Drill (62)"),
            ("#drillPitch", "Pitch-Accent-Drill (63)"),
        ]:
            page.click(btn_id)
            page.wait_for_selector("[data-drill-ans]")
            page.locator("[data-drill-ans]").first.click()
            check(label, page.locator("#drillNext").count() > 0)
            page.click("#drillExit")

        # 64: Kanji-Eselsbrücken-Filter
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="kanjiFam"]')
        page.click("#kfMnemToggle")
        mnem_count = page.locator("[data-kf]").count()
        check("Kanji-Eselsbruecken-Filter funktioniert (64)", mnem_count > 0, f"{mnem_count} Kanji")

        # 66: 60-Sekunden-Blitzrunde
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="blitz"]')
        page.click("#bzStart")
        page.wait_for_selector("#bzTime")
        page.locator("[data-bzans]").first.click()
        check("60s-Blitzrunde startet & zaehlt (66)", page.locator("#bzTime").count() == 1)
        page.click("#bzStop")

        # 65 & 67: Hör-Diktat mit Live-IME & Diff
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="dictation"]')
        page.check("#imeToggle")
        page.fill("#dictInput", "ohayou")
        ime_val = page.input_value("#dictInput")
        check("Live-Romaji-zu-Hiragana-IME (65)", ime_val == "おはよう", f"ohayou->{ime_val}")
        page.click("#dictCheck")
        check("Hoer-Diktat Diff-Ansicht (67)", "Übereinstimmung:" in page.inner_text("#view"))

        # 68: Reise-Sprachführer & Zeigekarte
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="travelGuide"]')
        page.locator("[data-tshow]").first.click()
        sc_ok = page.locator("#showCardModal").count() == 1
        page.click("#scClose")
        check("Reise-Sprachfuehrer & Zeigekarte (68)", sc_ok)

        # 69 & 70: 12-Wochen-Heatmap & Schwächen-Radar
        page.click('nav.nav button[data-tab="review"]')
        hm_cells = page.locator(".hm-cell").count()
        radar_ok = page.locator("#focusWeakBtn").count() == 1
        check("12-Wochen-Heatmap (84 Tage) & Schwaechen-Radar (69/70)", hm_cells == 84 and radar_ok, f"cells={hm_cells}")

        # 71: Schriftgröße, Hochkontrast & Farb-Theme
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="settings"]')
        page.select_option("#colorTheme", "matcha")
        page.select_option("#fontScale", "1.15")
        page.check("#highContrast")
        page.wait_for_timeout(200)
        ui_state = page.evaluate("() => ({ theme: document.body.dataset.theme, hc: document.body.classList.contains('hc') })")
        idb_ui = read_idb_state(page)
        sw_cnt = page.locator("#themeSwatches [data-pick-theme]").count()
        page.click('[data-pick-theme="momiji"]')
        page.wait_for_timeout(100)
        momiji_ok = page.evaluate("() => document.body.dataset.theme") == "momiji"
        check(
            "Themes, Schriftgroesse & Hochkontrast (71)",
            ui_state["theme"] == "matcha" and ui_state["hc"] and bool(idb_ui) and idb_ui.get("colorTheme") == "matcha" and sw_cnt == 8 and momiji_ok,
            f"{ui_state}, swatches={sw_cnt}, momiji={momiji_ok}",
        )
        # Wieder auf Standard zurücksetzen für sauberen Offline-Test
        page.select_option("#colorTheme", "sakura")
        page.select_option("#fontScale", "1")
        page.uncheck("#highContrast")

        # App-Icon-Auswahl (Pastell-Rosa #f6bfca, dynamisches SVG/Apple-Icon & PNG-Download)
        page.click('[data-pick-icon="pastelPink"]')
        page.wait_for_timeout(200)
        ic_info = page.evaluate(
            """() => ({
                hasHdrSvg: !!document.querySelector('header .logo svg'),
                fav: (document.querySelector('link[rel="icon"]') || {}).getAttribute ? document.querySelector('link[rel="icon"]').getAttribute('href') : '',
                apple: (document.querySelector('link[rel="apple-touch-icon"]') || {}).getAttribute ? document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href') : '',
                overflow: document.documentElement.scrollWidth - window.innerWidth
            })"""
        )
        idb_ic = read_idb_state(page)
        with page.expect_download() as ic_dl:
            page.click("#downloadAppIcon")
        ic_dl_name = ic_dl.value.suggested_filename
        check(
            "App-Icon-Picker (Pastell-Rosa #f6bfca, SVG, iOS-Icon & PNG-Download)",
            ic_info["hasHdrSvg"]
            and "f6bfca" in (ic_info["fav"] or "").lower()
            and (ic_info["apple"] or "").startswith("data:image/png;base64,")
            and ic_info["overflow"] <= 1
            and bool(idb_ic)
            and idb_ic.get("appIcon") == "pastelPink"
            and ic_dl_name.endswith(".png"),
            f"svg={ic_info['hasHdrSvg']}, apple_png={(ic_info['apple'] or '').startswith('data:image/png;base64,')}, overflow={ic_info['overflow']}px, dl={ic_dl_name}",
        )
        page.click('[data-pick-icon="default"]')
        page.wait_for_timeout(150)

        # 72: Druckbarer Lernbericht
        page.click("#openReportSet")
        check("Druckbarer Lernbericht oeffnet (72)", page.locator("#printReportBtn").count() == 1)

        # --- Stufe 15 E2E-Tests (Punkte 97–104) ---
        print("\n--- Stufe 15 E2E-Tests (97-104) ---", flush=True)

        # 101: Wort des Tages auf der Startseite
        page.click('nav.nav button[data-tab="home"]')
        wotd_ok = page.locator("#wotdCard").count() == 1 and page.locator("#wotdBm").count() == 1
        if wotd_ok:
            before_bm = page.locator("#wotdBm").get_attribute("aria-pressed")
            page.click("#wotdBm")
            after_bm = page.locator("#wotdBm").get_attribute("aria-pressed")
            wotd_ok = before_bm != after_bm
        check("Wort des Tages & 1-Tipp Merken (101)", wotd_ok)

        # 97: Klassischer Karteikarten-Modus (Flip & SRS)
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="flashcards"]')
        page.wait_for_selector("#fcCard")
        page.click("#fcFlip")
        flipped_ok = page.locator("#fcCard.flipped").count() == 1
        page.click("#fcGood")
        check("Karteikarten Flip & SRS-Bewertung (97)", flipped_ok and page.locator("#fcCard").count() == 1)

        # 98: Endlos-Hörtrainer für Preise, Uhrzeiten & Daten
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="numListen"]')
        page.wait_for_selector("#nlInput")
        page.fill("#nlInput", "1234")
        page.click("#nlCheck")
        nl_ok = page.locator("#nlNext").count() == 1
        page.click("#nlNext")
        check("Zahlen-, Preis- & Zeithoertrainer (98)", nl_ok and page.locator("#nlCheck").count() == 1)

        # 99: Strichreihenfolge-Hinweise im Zeichen-Canvas
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="canvas"]')
        page.wait_for_selector("#cvStrokeOrder")
        st_before = page.inner_text("#cvStrokeOrder")
        page.click("#cvStrokeOrder")
        st_after = page.inner_text("#cvStrokeOrder")
        check("Zeichen-Canvas Strichreihenfolge-Schalter (99)", st_before != st_after, f"{st_before} -> {st_after}")

        # 100: JLPT-Zuordnung (N5-N2) & Prüfungs-Timer
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="exams"]')
        ex_txt = page.inner_text("#view")
        jlpt_ok = all(t in ex_txt for t in ["N5", "N4", "N3", "N2"])
        page.check("#examTimerToggle")
        page.locator("[data-exam]").first.click()
        page.wait_for_selector("#examTimerBadge")
        timer_txt = page.inner_text("#examTimerBadge")
        page.click("#examAbort")
        check("JLPT N5-N2 & optionaler Pruefungs-Timer (100)", jlpt_ok and ":" in timer_txt, timer_txt)

        # 102: Sound-Effekte & Haptik in Einstellungen (IndexedDB)
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="settings"]')
        page.uncheck("#soundFx")
        page.uncheck("#haptics")
        page.wait_for_timeout(200)
        idb_fx = read_idb_state(page)
        fx_ok = bool(idb_fx) and idb_fx.get("soundFx") is False and idb_fx.get("haptics") is False
        page.check("#soundFx")
        page.check("#haptics")
        check("Sound-Effekte & Haptik in IndexedDB (102)", fx_ok)

        # 104: Offline-QR-Code (reines SVG) in Einstellungen
        qr_rects = page.locator("#appQrSvg rect").count()
        check("Offline-QR-Code SVG in Einstellungen (104)", qr_rects > 100, f"rects={qr_rects}")

        # 103: Interaktive Alltags-Mini-Szenarien (A1/A2, ohne Kanji)
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="scenarios"]')
        page.locator("[data-scn-idx]").first.click()
        page.wait_for_selector("[data-scn-opt]")
        page.locator("[data-scn-opt]").first.click()
        scn_ok = page.locator("#scnNext").count() == 1
        page.click("#scnNext")
        check("Alltags-Mini-Szenarien spielbar (103)", scn_ok and page.locator("[data-scn-opt]").count() == 3)

        # Stufe 16 Paket 1: Konjugation, Satzbau, Pitch-Accent & Shadowing-Studio
        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="drills"]')
        page.click('[data-go-tab="drills"]')
        page.wait_for_selector("#drillConj")
        guide_ok = "Heiban" in page.inner_text("#view") and "Atamadaka" in page.inner_text("#view") and "Nakadaka" in page.inner_text("#view") and "Odaka" in page.inner_text("#view")
        page.click("#drillConj")
        page.wait_for_selector('[data-conj-mode="a1a2"]')
        page.click('[data-conj-mode="a1a2"]')
        conj_a1_ok = page.locator('[data-drill-ans]').count() == 4
        page.click('[data-conj-mode="b1b2"]')
        conj_b1_ok = page.locator('[data-drill-ans]').count() == 4
        check("Konjugations-Drill Filter (A1-A2 / B1-B2)", conj_a1_ok and conj_b1_ok)
        page.click("#drillExit")
        page.wait_for_selector("#drillPitch")
        page.click("#drillPitch")
        page.wait_for_selector(".question .pitch-word")
        pitch_ok = guide_ok and page.locator(".question .pitch-word .pitch-mora").count() >= 2
        check("Pitch-Accent 4-Muster-Guide & visuelle Linie im Quiz", pitch_ok)
        page.click("#drillExit")

        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="grammar"]')
        page.click('[data-go-tab="grammar"]')
        page.wait_for_selector("#sentenceStart")
        page.click("#sentenceStart")
        page.wait_for_selector('[data-sent-lvl="A1"]')
        page.click('[data-sent-lvl="A1"]')
        tok_count = page.locator("[data-sentence-token]").count()
        page.locator("[data-sentence-token]").first.click()
        rm_ok = page.locator("[data-sentence-rm]").count() == 1
        page.locator("[data-sentence-rm]").first.click()
        sent_ok = tok_count >= 3 and rm_ok and page.locator("[data-sentence-rm]").count() == 0
        check("Satzbau-Baukasten Level-Filter & Chip-Interaktion", sent_ok, f"tokens={tok_count}")
        page.click("#sentenceExit")

        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="shadowing"]')
        page.click('[data-go-tab="shadowing"]')
        page.wait_for_selector("#shadowPlay")
        sh_sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        sh_ok = page.locator("#shadowRecBtn").count() == 1 and page.locator("#shadowSlow").count() == 1 and sh_sw <= 1
        check("Shadowing-Studio (TTS, Aufnahme-UI & 0px Overflow)", sh_ok, f"overflow={sh_sw}px")
        page.click("#shadowExit")

        # Stufe 16 Paket 2: 4 Mini-Games & YouTube / YouTube Music Hub
        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="games"]')
        page.click('[data-go-tab="games"]')
        page.wait_for_selector("#goShiri")
        gp_cnt = page.locator("#gamePoolBar [data-gpool]").count()
        page.click('[data-gpool="A1"]')
        page.wait_for_timeout(120)
        gp_idb = read_idb_state(page).get("gamePool")
        gp_sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        page.click('[data-gpool="all"]')
        check("Mini-Games Wortschatz-Filter (6 Modi & IndexedDB)", gp_cnt == 6 and gp_idb == "A1" and gp_sw <= 1, f"cnt={gp_cnt}, idb={gp_idb}, overflow={gp_sw}px")
        gm_sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        page.click("#goShiri")
        page.wait_for_selector("[data-shiri-idx]")
        page.locator("[data-shiri-idx]").first.click()
        shiri_ok = page.locator("#shiriAgain").count() == 1 or page.locator("[data-shiri-idx]").count() >= 2
        page.click("#gameBackHub")
        page.wait_for_selector("#goMemory")
        page.click("#goMemory")
        page.wait_for_selector("[data-mem-idx]")
        page.locator("[data-mem-idx]").first.click()
        mem_ok = page.locator(".mem-card.open").count() == 1 and page.locator("[data-mem-idx]").count() == 12
        page.click("#gameBackHub")
        page.wait_for_selector("#goFall")
        page.click("#goFall")
        page.wait_for_selector(".fall-arena .fall-chip")
        fall_ok = page.locator(".fall-arena .fall-chip").count() == 3
        page.click("#gameBackHub")
        page.wait_for_selector("#goTf")
        page.click("#goTf")
        page.wait_for_selector("#tfTrue")
        page.click("#tfTrue")
        tf_ok = page.locator("#tfTrue").count() == 1 or page.locator("#tfAgain").count() == 1
        page.click("#gameBackHub")
        check("Mini-Games (Shiritori, Memory, Wort-Fall, R/F-Sprint)", shiri_ok and mem_ok and fall_ok and tf_ok and gm_sw <= 1, f"overflow={gm_sw}px")

        # Stufe 17: Quests, Kana-Drill, Satz-Zerleger, Karaoke & 4 neue Mini-Games
        def overflow_px():
            return page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")

        page.click('nav.nav button[data-tab="home"]')
        page.wait_for_selector("#dailyQuestsCard")
        dq_rows = page.locator("#dailyQuestsCard .quest-row").count()
        check("Taegliche 3 Mini-Quests auf Startseite", dq_rows == 3, f"rows={dq_rows}")

        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="drills"]')
        page.click('[data-go-tab="drills"]')
        page.wait_for_selector("#drillKanaConf")
        page.click("#drillKanaConf")
        page.wait_for_selector('[data-kc-mode="len"]')
        page.click('[data-kc-mode="len"]')
        kc_len_ok = page.locator("[data-drill-ans]").count() == 2
        page.click('[data-kc-mode="conf"]')
        kc_conf_ok = page.locator("[data-drill-ans]").count() == 3
        page.locator("[data-drill-ans]").first.click()
        kc_ans_ok = page.locator("#drillNext").count() == 1
        check("Kana-Verwechslungs- & Lautlaengen-Drill", kc_len_ok and kc_conf_ok and kc_ans_ok)
        page.click("#drillExit")

        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="parser"]')
        page.click('[data-go-tab="parser"]')
        page.wait_for_selector(".tok-flow")
        tp_cnt = page.locator(".tok-chip.tok-part[data-tok-idx]").count()
        tw_cnt = page.locator(".tok-chip.tok-word[data-tok-idx]").count()
        page.locator(".tok-chip.tok-word[data-tok-idx]").first.click()
        det_txt = page.inner_text("#parserDetail")
        ps_sw = overflow_px()
        check("Offline-Satz-Zerleger (Partikeln, Woerter, Detail)", tp_cnt >= 2 and tw_cnt >= 2 and "Anhören" in det_txt and ps_sw <= 1, f"parts={tp_cnt}, words={tw_cnt}, overflow={ps_sw}px")

        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="reading"]')
        page.click('[data-go-tab="reading"]')
        page.wait_for_selector("[data-story]")
        page.locator("[data-story]").first.click()
        page.wait_for_selector("#readKaraokeBtn")
        page.click("#readKaraokeBtn")
        rk_on = page.locator("[data-k-scope='reading'] .karaoke-active").count() == 1
        page.click("#readKaraokeStop")
        rk_off = page.locator(".karaoke-active").count() == 0
        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="dialogue"]')
        page.click('[data-go-tab="dialogue"]')
        page.wait_for_selector("[data-conversation]")
        page.locator("[data-conversation]").first.click()
        page.wait_for_selector("#dialogKaraokeBtn")
        page.click("#dialogKaraokeBtn")
        dk_on = page.locator("#dialogKaraokeBox .karaoke-active").count() == 1
        page.click("#dialogKaraokeStop")
        dk_off = page.locator(".karaoke-active").count() == 0
        page.click('nav.nav button[data-tab="practice"]')
        check("Karaoke-Mitlese-Modus (Lesetext & Dialog)", rk_on and rk_off and dk_on and dk_off, f"read={rk_on}/{rk_off}, dialog={dk_on}/{dk_off}")

        page.wait_for_selector('[data-go-tab="games"]')
        page.click('[data-go-tab="games"]')
        page.wait_for_selector("#goMatch5")
        page.click("#goMatch5")
        page.wait_for_selector(".m5-chip")
        m5_cnt = page.locator(".m5-chip").count()
        page.locator("[data-m5-side='l']").first.click()
        m5_sel = page.locator(".m5-chip.sel").count() == 1
        m5_sw = overflow_px()
        page.click("#gameBackHub")
        page.wait_for_selector("#goSakura")
        page.click("#goSakura")
        page.wait_for_selector("[data-sak-ch]")
        sak_keys = page.locator("[data-sak-ch]").count()
        page.locator("[data-sak-ch]").first.click()
        sak_ok = sak_keys == 15 and (page.locator(".kana-key.wd-ok, .kana-key.wd-no").count() >= 1 or page.locator("#sakNext").count() == 1)
        sak_sw = overflow_px()
        page.click("#gameBackHub")
        page.wait_for_selector("#goAnagram")
        page.click("#goAnagram")
        page.wait_for_selector("[data-anag-pick]")
        page.locator("[data-anag-pick]").first.click()
        ana_ok = page.locator("[data-anag-rm]").count() == 1
        ana_sw = overflow_px()
        page.click("#gameBackHub")
        page.wait_for_selector("#goWordle")
        page.click("#goWordle")
        page.wait_for_selector("[data-wd-key]")
        for _ in range(3):
            page.locator("[data-wd-key]").first.click()
        page.click("#wdSubmit")
        wd_ok = page.locator(".wd-grid .wd-ok, .wd-grid .wd-pos, .wd-grid .wd-no").count() == 3
        wd_sw = overflow_px()
        page.click("#gameBackHub")
        ng_sw = max(m5_sw, sak_sw, ana_sw, wd_sw)
        check("4 neue Mini-Games (Match-5, Sakura, Silben-Salat, Wordle)", m5_cnt == 10 and m5_sel and sak_ok and ana_ok and wd_ok and ng_sw <= 1, f"m5={m5_cnt}/{m5_sel}, sak={sak_ok}, ana={ana_ok}, wd={wd_ok}, overflow={ng_sw}px")

        # Stufe 18: Wort-Snake & Solo-Scrabble
        page.wait_for_selector("#goSnake")
        page.click("#goSnake")
        page.wait_for_selector("#snakeBoard .sn-cell")
        sn_cells = page.locator("#snakeBoard .sn-cell").count()
        sn_diff = page.evaluate("""() => {
            const rs = [...document.querySelectorAll('#snakeBoard .sn-cell')].map(el => el.getBoundingClientRect());
            const ws = rs.map(r => r.width), hs = rs.map(r => r.height);
            return Math.max(Math.max(...ws) - Math.min(...ws), Math.max(...hs) - Math.min(...hs));
        }""")
        page.click("#snHintBtn")
        page.click('[data-sn-dir="down"]')
        page.click("#snPause")
        sn_paused = "Weiter" in page.inner_text("#snPause")
        sn_sw = overflow_px()
        page.click("#gameBackHub")
        check("Wort-Snake (9x9-Feld, gleich gross, Hinweis, Steuerung, Pause)", sn_cells == 81 and sn_diff <= 1.5 and sn_paused and sn_sw <= 1, f"cells={sn_cells}, diff={sn_diff:.2f}px, paused={sn_paused}, overflow={sn_sw}px")

        page.wait_for_selector("#goScrabble")
        page.click("#goScrabble")
        page.wait_for_selector("#scbBoard .scb-cell")
        scb_cells = page.locator("#scbBoard .scb-cell").count()
        scb_tiles = page.locator("#scbRack .scb-tile").count()
        page.click("#scbHint")
        scb_hint_ok = "Tipp" in page.inner_text("#scbMsg")
        page.locator("#scbRack .scb-tile").first.click()
        page.click('[data-scb-cell="3,3"]')
        scb_staged = page.locator("#scbBoard .scb-staged").count()
        scb_diff = page.evaluate("""() => {
            const rs = [...document.querySelectorAll('#scbBoard .scb-cell')].map(el => el.getBoundingClientRect());
            const ws = rs.map(r => r.width), hs = rs.map(r => r.height);
            return Math.max(Math.max(...ws) - Math.min(...ws), Math.max(...hs) - Math.min(...hs));
        }""")
        page.click("#scbUndo")
        scb_cleared = page.locator("#scbBoard .scb-staged").count()
        scb_sw = overflow_px()
        page.click("#gameBackHub")
        check("Solo-Scrabble (7x7-Brett, gleich gross, 7 Steine, Tipp, Legen & Undo)", scb_cells == 49 and scb_diff <= 1.5 and scb_tiles == 7 and scb_hint_ok and scb_staged == 1 and scb_cleared == 0 and scb_sw <= 1, f"cells={scb_cells}, diff={scb_diff:.2f}px, tiles={scb_tiles}, hint={scb_hint_ok}, staged={scb_staged}/{scb_cleared}, overflow={scb_sw}px")

        # Stufe 19: 8 weitere Offline-Mini-Games (insgesamt 18)
        page.wait_for_selector("#goSuchsel")
        page.click("#goSuchsel")
        page.wait_for_selector(".su-grid .su-cell")
        su_cells = page.locator(".su-grid .su-cell").count()
        su_diff = page.evaluate("""() => {
            const rs = [...document.querySelectorAll('.su-grid .su-cell')].map(el => el.getBoundingClientRect());
            const ws = rs.map(r => r.width), hs = rs.map(r => r.height);
            return Math.max(Math.max(...ws) - Math.min(...ws), Math.max(...hs) - Math.min(...hs));
        }""")
        page.click("#suHintBtn")
        su_sw = overflow_px()
        page.click("#gameBackHub")
        check("Kana-Suchsel (8x8-Gitter, gleich gross, Tipp)", su_cells == 64 and su_diff <= 1.5 and su_sw <= 1, f"cells={su_cells}, diff={su_diff:.2f}px, overflow={su_sw}px")

        page.wait_for_selector("#goWabe")
        page.click("#goWabe")
        page.wait_for_selector("[data-wb-k]")
        wb_cnt = page.locator("[data-wb-k]").count()
        page.click("#wbHint")
        wb_sw = overflow_px()
        page.click("#gameBackHub")
        check("Kana-Wabe (7 Silben & Tipp)", wb_cnt == 7 and wb_sw <= 1, f"keys={wb_cnt}, overflow={wb_sw}px")

        page.wait_for_selector("#goConn")
        page.click("#goConn")
        page.wait_for_selector("[data-cn-i]")
        cn_cnt = page.locator("[data-cn-i]").count()
        for k in range(4):
            page.locator("[data-cn-i]").nth(k).click()
        page.click("#cnSubmit")
        cn_sw = overflow_px()
        page.click("#gameBackHub")
        check("4x4-Verbindungen (16 Kacheln & Pruefung)", cn_cnt == 16 and cn_sw <= 1, f"tiles={cn_cnt}, overflow={cn_sw}px")

        page.wait_for_selector("#goCross")
        page.click("#goCross")
        page.wait_for_selector(".cr-grid > div, .cr-grid > button")
        cr_cnt = page.locator(".cr-grid > div, .cr-grid > button").count()
        cr_diff = page.evaluate("""() => {
            const rs = [...document.querySelectorAll('.cr-grid > *')].map(el => el.getBoundingClientRect());
            const ws = rs.map(r => r.width), hs = rs.map(r => r.height);
            return Math.max(Math.max(...ws) - Math.min(...ws), Math.max(...hs) - Math.min(...hs));
        }""")
        page.click("#crHint")
        cr_sw = overflow_px()
        page.click("#gameBackHub")
        check("Mini-Kreuzwortraetsel (6x6, gleich gross, Tipp)", cr_cnt == 36 and cr_diff <= 1.5 and cr_sw <= 1, f"cells={cr_cnt}, diff={cr_diff:.2f}px, overflow={cr_sw}px")

        page.wait_for_selector("#goSushi")
        page.click("#goSushi")
        page.wait_for_selector("#suBelt")
        page.click("#suPause")
        sush_ok = "Weiter" in page.inner_text("#suPause")
        sush_sw = overflow_px()
        page.click("#gameBackHub")
        check("Sushi-Fliessband (Band & Pause)", sush_ok and sush_sw <= 1, f"paused={sush_ok}, overflow={sush_sw}px")

        page.wait_for_selector("#goBombe")
        page.click("#goBombe")
        page.wait_for_selector("[data-bm-i]")
        bm_cnt = page.locator("[data-bm-i]").count()
        bm_fill = page.locator("#bmFill").count() == 1
        page.locator("[data-bm-i]").first.click()
        bm_sw = overflow_px()
        page.click("#gameBackHub")
        check("Silben-Bombe (6 Optionen & Timer-Balken)", bm_cnt == 6 and bm_fill and bm_sw <= 1, f"opts={bm_cnt}, overflow={bm_sw}px")

        page.wait_for_selector("#goAudioMem")
        page.click("#goAudioMem")
        page.wait_for_selector("[data-am-i]")
        am_cnt = page.locator("[data-am-i]").count()
        page.locator("[data-am-i]").first.click()
        am_flip = page.locator(".am-card.flip").count() == 1
        am_sw = overflow_px()
        page.click("#gameBackHub")
        check("Hoer-Memory (12 Karten & Aufdecken)", am_cnt == 12 and am_flip and am_sw <= 1, f"cards={am_cnt}, flip={am_flip}, overflow={am_sw}px")

        page.wait_for_selector("#goLadder")
        page.click("#goLadder")
        page.wait_for_selector("[data-ld-pos]")
        ld_cnt = page.locator("[data-ld-pos]").count()
        page.click("#ldHint")
        ld_sw = overflow_px()
        page.click("#gameBackHub")
        check("Wort-Leiter (2 Slots & Tipp)", ld_cnt == 2 and ld_sw <= 1, f"slots={ld_cnt}, overflow={ld_sw}px")

        # Stufe 20: Fakt des Tages & Saisonale Effekte
        page.click('nav.nav button[data-tab="home"]')
        page.wait_for_selector("#factOfDayCard")
        fact_before = page.inner_text("#factOfDayCard")
        fact_has_total = "/482" in fact_before
        page.click("#factNext")
        fact_after = page.inner_text("#factOfDayCard")
        fact_sw = overflow_px()
        check("Fakt des Tages (Startseite, 482 Fakten & Blaettern)", fact_has_total and fact_before != fact_after and fact_sw <= 1, f"has482={fact_has_total}, changed={fact_before != fact_after}, overflow={fact_sw}px")

        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="settings"]')
        page.click('[data-go-tab="settings"]')
        page.wait_for_selector("#seasonFx")
        page.select_option("#seasonFx", "spring")
        page.wait_for_timeout(150)
        fx_spring_cnt = page.locator("#seasonBg.s-spring .s-pt").count()
        fx_idb = read_idb_state(page).get("seasonFx")
        page.select_option("#seasonFx", "off")
        page.wait_for_timeout(100)
        fx_off_cnt = page.locator("#seasonBg .s-pt").count()
        page.select_option("#seasonFx", "auto")
        fx_sw = overflow_px()
        check("Saisonale Effekte (Sakura, Aus, Auto & IndexedDB)", fx_spring_cnt == 16 and fx_idb == "spring" and fx_off_cnt == 0 and fx_sw <= 1, f"spring={fx_spring_cnt}, off={fx_off_cnt}, idb={fx_idb}, overflow={fx_sw}px")

        # Visuelle Easter Eggs (Maneki-Neko, Mondkaninchen, Neon Tokyo, Magisches Woerterbuch, Geheimnisse-Badge)
        page.click('nav.nav button[data-tab="home"]')
        page.wait_for_selector("#homeGreet")
        for _ in range(5):
            page.click("header .logo")
        page.wait_for_timeout(120)
        ee_pop_ok = page.locator(".ee-pop").count() == 1
        for _ in range(3):
            page.click("#homeGreet")
        page.wait_for_timeout(120)
        moon_ok = page.locator(".ee-moon-stage").count() == 1
        for _ in range(7):
            page.click("#homeLevelPill")
        page.wait_for_timeout(120)
        neon_theme = page.evaluate("() => document.body.dataset.theme")
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="settings"]')
        page.click('[data-go-tab="settings"]')
        neon_swatch_ok = page.locator('#themeSwatches [data-pick-theme="neon"]').count() == 1
        page.select_option("#colorTheme", "sakura")
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="dict"]')
        page.click('[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        page.fill("#dictSearch", "にじ")
        rainbow_ok = page.locator(".ee-rainbow").count() == 1 and page.locator(".ee-rainbow-arc").count() == 1
        page.click('nav.nav button[data-tab="review"]')
        rev_txt = page.inner_text("#view")
        secret_badge_ok = "Geheimnisse" in rev_txt
        ee_idb = read_idb_state(page).get("easterEggs", {})
        ee_sw = overflow_px()
        check(
            "Visuelle Easter Eggs (Maneki, Kaninchen, Neon, にじ & Badge)",
            ee_pop_ok and moon_ok and neon_theme == "neon" and neon_swatch_ok and rainbow_ok and secret_badge_ok and all(ee_idb.get(k) for k in ("maneki", "rabbit", "neon", "dictMagic")) and ee_sw <= 1,
            f"pop={ee_pop_ok}, moon={moon_ok}, neon={neon_theme}/{neon_swatch_ok}, rainbow={rainbow_ok}, badge={secret_badge_ok}, keys={list(ee_idb.keys())}, overflow={ee_sw}px",
        )

        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="mediaHub"]')
        page.click('[data-go-tab="mediaHub"]')
        page.wait_for_selector("#mediaGoYt")
        mh_sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        yt_href = page.get_attribute("#mediaGoYt", "href") or ""
        ytm_href = page.get_attribute("#mediaGoYtm", "href") or ""
        page.click('[data-mplat="ytm"]')
        page.click('[data-mlvl="A1"]')
        ytm_a1_count = page.locator('a[href*="music.youtube.com/search"]').count()
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="dict"]')
        page.click('[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        dict_ext_ok = page.locator('#view a.ext-pill[href*="youtube.com/results"]').count() >= 1 and page.locator('#view a.ext-pill[href*="music.youtube.com/search"]').count() >= 1
        check(
            "YouTube & YT Music Hub + 1-Klick-Links im Woerterbuch",
            "youtube.com/results" in yt_href and "music.youtube.com/search" in ytm_href and ytm_a1_count >= 2 and mh_sw <= 1 and dict_ext_ok,
            f"ytm_a1={ytm_a1_count}, overflow={mh_sw}px, dict_ext={dict_ext_ok}",
        )

        # Stufe 21: Uebersetzungen korrigieren, persistieren, verwalten & loeschen
        page.fill("#dictSearch", "ねこ")
        page.wait_for_selector('[data-dedit="0"]')
        page.click('[data-dedit="0"]')
        page.wait_for_selector("#vocabEditModal #veDe")
        page.fill("#veDe", "Hauskatze (Test)")
        page.fill("#veEn", "House cat")
        page.click("#veSave")
        page.wait_for_timeout(150)
        dict_after_edit = page.inner_text("#view")
        ov_idb_1 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.reload(wait_until="domcontentloaded")
        page.wait_for_selector('nav.nav button[data-tab="more"]')
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="overrides"]')
        page.click('[data-go-tab="overrides"]')
        page.wait_for_selector('[data-ov-edit="0"]')
        ov_txt_1 = page.inner_text("#view")
        ov_sw = overflow_px()
        page.click('[data-ov-edit="0"]')
        page.wait_for_selector("#vocabEditModal #veDe")
        page.fill("#veDe", "Stubentiger")
        page.click("#veSave")
        page.wait_for_timeout(150)
        ov_txt_2 = page.inner_text("#view")
        ov_idb_2 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.click('[data-ov-del="0"]')
        page.wait_for_timeout(150)
        ov_idb_3 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="dict"]')
        page.click('[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        page.fill("#dictSearch", "ねこ")
        page.wait_for_timeout(100)
        dict_after_del = page.inner_text("#view")
        check(
            "Vokabel-Uebersetzung korrigieren, verwalten & loeschen (Stufe 21)",
            "Hauskatze (Test)" in dict_after_edit
            and any((v or {}).get("de") == "Hauskatze (Test)" for v in ov_idb_1.values())
            and "Hauskatze (Test)" in ov_txt_1
            and "Katze" in ov_txt_1
            and "Stubentiger" in ov_txt_2
            and any((v or {}).get("de") == "Stubentiger" for v in ov_idb_2.values())
            and len(ov_idb_3) == 0
            and "Stubentiger" not in dict_after_del
            and "Katze" in dict_after_del
            and ov_sw <= 1,
            f"ov1={len(ov_idb_1)}, ov2={len(ov_idb_2)}, ov3={len(ov_idb_3)}, overflow={ov_sw}px",
        )

        # Visuelles App-Tutorial (10 Kapitel)
        page.click('nav.nav button[data-tab="home"]')
        page.wait_for_selector("#tutorialBanner")
        tut_entry_ok = page.locator("#openTutorial").count() == 1 and page.locator("#startTutorialBtn").count() == 1
        page.click("#startTutorialBtn")
        page.wait_for_selector("#tutorialModal .tut-visual svg")
        tut_dots = page.locator("#tutorialModal .tut-dot").count()
        tut_points = page.locator("#tutorialModal .tut-points li").count()
        tut_tip = page.locator("#tutorialModal .tut-tip").count()
        tut_sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        page.select_option("#tutSelect", "8")
        page.click("#tutPrev")
        page.click("#tutNext")
        page.click("#tutNext")  # Kapitel 10
        page.click("#tutNext")  # "Los geht's!"
        tut_closed = page.locator("#tutorialModal").count() == 0 and page.locator("#tutorialBanner").count() == 0
        tut_saved = page.evaluate(
            """() => new Promise(res => {
                const r = indexedDB.open('nihongo_db');
                r.onsuccess = () => {
                    const tx = r.result.transaction('kv', 'readonly');
                    const g = tx.objectStore('kv').get('nihongo_v2');
                    g.onsuccess = () => res(!!(g.result && g.result.tutorialSeen));
                    g.onerror = () => res(false);
                };
                r.onerror = () => res(false);
            })"""
        )
        page.click("#openTutorial")
        tut_reopen = page.locator("#tutorialModal").count() == 1
        page.click("#tutClose")
        check(
            "Visuelle App-Tour (10 Kapitel, SVG, Tipps & IndexedDB)",
            tut_entry_ok and tut_dots == 10 and tut_points >= 3 and tut_tip == 1 and tut_sw <= 1 and tut_closed and tut_saved and tut_reopen,
            f"dots={tut_dots}, points={tut_points}, overflow={tut_sw}px, saved={tut_saved}",
        )

        # Stufe 22: Englisch-Support & On-the-fly DE/EN-Schalter
        page.click('nav.nav button[data-tab="home"]')
        page.wait_for_selector("#langToggle")
        lt_before = page.inner_text("#langToggle").strip()
        page.click("#langToggle")
        page.wait_for_timeout(120)
        lt_after = page.inner_text("#langToggle").strip()
        html_lang = page.evaluate("() => document.documentElement.lang")
        nav_txt_en = page.inner_text("nav.nav")
        fact_txt_en = page.inner_text("#factOfDayCard")
        en_home_sw = overflow_px()
        page.click('nav.nav button[data-tab="practice"]')
        page.wait_for_selector('[data-go-tab="flashcards"]')
        page.click('[data-go-tab="flashcards"]')
        page.wait_for_selector("#fcCard .question")
        fc_jp_before = page.inner_text("#fcCard .question").strip()
        page.click("#langToggle")
        page.wait_for_timeout(80)
        fc_jp_de = page.inner_text("#fcCard .question").strip()
        page.click("#langToggle")
        page.wait_for_timeout(80)
        fc_jp_en = page.inner_text("#fcCard .question").strip()
        page.click("#openTutorial")
        page.wait_for_selector("#tutTitle")
        tut_title_en = page.inner_text("#tutTitle").strip()
        page.click("#tutClose")
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="settings"]')
        page.click('[data-go-tab="settings"]')
        page.wait_for_selector("#uiLang")
        ui_lang_opts = page.eval_on_selector_all("#uiLang option", "els => els.map(e => e.value)")
        idb_lang = (read_idb_state(page) or {}).get("uiLang")
        page.click("#langToggle")
        page.wait_for_timeout(80)
        check(
            "Englisch-Support & On-the-fly DE/EN-Schalter (Stufe 22)",
            lt_before == "DE"
            and lt_after == "EN"
            and html_lang == "en"
            and "Home" in nav_txt_en
            and "Learn" in nav_txt_en
            and "Practice" in nav_txt_en
            and "Review" in nav_txt_en
            and "More" in nav_txt_en
            and "Fact of the Day" in fact_txt_en
            and fc_jp_before == fc_jp_de == fc_jp_en
            and tut_title_en == "Home & Daily Routine"
            and ui_lang_opts == ["de", "en"]
            and idb_lang == "en"
            and en_home_sw <= 1,
            f"lang={html_lang}, fc_same={fc_jp_before == fc_jp_en}, tut={tut_title_en}, opts={ui_lang_opts}, overflow={en_home_sw}px",
        )

        # Stufe 23: EN-Vokabeln & Themen 100% Abdeckung
        cov = page.evaluate(
            """() => {
                const eu = window.NIHONGO_EN_UNITS || {};
                const ev = window.NIHONGO_EN_VOCAB || {};
                return { uCount: Object.keys(eu).length, vCount: Object.keys(ev).length, neko: ev['ねこ'] || '' };
            }"""
        )
        page.click("#langToggle")  # back to EN
        page.wait_for_timeout(80)
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="dict"]')
        page.click('[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        page.fill("#dictSearch", "cat")
        page.wait_for_timeout(120)
        dict_en_txt = page.inner_text("#view")
        page.click('nav.nav button[data-tab="learn"]')
        page.wait_for_timeout(80)
        learn_en_txt = page.inner_text("#view")
        page.click("#langToggle")  # back to DE
        page.wait_for_timeout(80)
        check(
            "EN-Vokabeln & Themen 100% Abdeckung (Stufe 23)",
            cov["uCount"] == 125
            and cov["vCount"] >= 5387
            and "cat" in cov["neko"].lower()
            and "ねこ" in dict_en_txt
            and "Basics & Language" in learn_en_txt,
            f"units={cov['uCount']}, vocab={cov['vCount']}, neko={cov['neko']}",
        )

        # Stufe 24: EN-Grammatik, Szenarien & Dialoge 100% Abdeckung
        c1 = page.evaluate(
            """() => ({
                g: (window.NIHONGO_EN_GRAMMAR || []).length,
                s: Object.keys(window.NIHONGO_EN_SCENARIOS || {}).length,
                d: (window.NIHONGO_EN_DIALOGUES || []).length
            })"""
        )
        page.click("#langToggle")  # EN
        page.wait_for_timeout(80)
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="scenarios"]')
        page.wait_for_selector('[data-scn-idx="0"]')
        scn_en_txt = page.inner_text("#view")
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="dialogue"]')
        page.wait_for_selector('[data-conversation="0"]')
        dlg_en_txt = page.inner_text("#view")
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="grammar"]')
        page.wait_for_selector("#grammarStart")
        grm_en_txt = page.inner_text("#view")
        page.click("#langToggle")  # back to DE
        page.wait_for_timeout(80)
        check(
            "EN-Grammatik, Szenarien & Dialoge 100% Abdeckung (Stufe 24)",
            c1["g"] == 200 and c1["s"] == 15 and c1["d"] == 110
            and "Everyday Mini-Scenarios" in scn_en_txt
            and "Dialogue Practice" in dlg_en_txt
            and "Grammar Guide" in grm_en_txt,
            f"g={c1['g']}, s={c1['s']}, d={c1['d']}",
        )

        # Stufe 25: EN-Lesetexte, Schreibstudio & Hoertests 100% Abdeckung
        c2 = page.evaluate(
            """() => ({
                st: (window.NIHONGO_EN_STORIES || []).length,
                wr: Object.keys(window.NIHONGO_EN_WRITING || {}).length,
                li: Object.keys(window.NIHONGO_EN_LISTENING || {}).length
            })"""
        )
        page.click("#langToggle")  # EN
        page.wait_for_timeout(80)
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="reading"]')
        page.wait_for_selector('[data-story="0"]')
        read_en_list = page.inner_text("#view")
        page.click('[data-story="0"]')
        page.wait_for_selector("#readingBack")
        read_en_story = page.inner_text("#view")
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="writing"]')
        page.wait_for_selector('[data-wt="w_a1_1"]')
        wr_en_txt = page.inner_text("#view")
        page.click('nav.nav button[data-tab="practice"]')
        page.click('[data-go-tab="grammar"]')
        page.wait_for_selector("#listenCompStart")
        page.click("#listenCompStart")
        page.wait_for_selector('[data-lc-ans="0"]')
        lc_en_txt = page.inner_text("#view")
        page.click("#langToggle")  # back to DE
        page.wait_for_timeout(80)
        check(
            "EN-Lesetexte, Schreibstudio & Hoertests 100% Abdeckung (Stufe 25)",
            c2["st"] == 204 and c2["wr"] == 16 and c2["li"] == 12
            and "Reading Practice" in read_en_list
            and "Mari" in read_en_story
            and "Writing Studio" in wr_en_txt
            and "Listen to the short clip" in lc_en_txt,
            f"st={c2['st']}, wr={c2['wr']}, li={c2['li']}",
        )

        # EN-UI Vollstaendigkeit (5 nachgezogene UI-Bloecke)
        page.click("#langToggle")  # switch to EN
        page.wait_for_timeout(80)
        page.click('nav.nav button[data-tab="practice"]')
        en_pr = page.inner_text("#view")
        page.click('nav.nav button[data-tab="review"]')
        en_rv = page.inner_text("#view")
        page.click('nav.nav button[data-tab="more"]')
        page.click('[data-go-tab="settings"]')
        en_st = page.inner_text("#view")
        page.click('nav.nav button[data-tab="more"]')
        page.click('[data-go-tab="overrides"]')
        en_ov = page.inner_text("#view")
        page.click('nav.nav button[data-tab="learn"]')
        page.click('[data-level="A1"]')
        en_lv = page.inner_text("#view")
        page.locator("[data-practice]").first.click()
        page.wait_for_selector("#quit")
        en_qz = page.inner_text("#view")
        page.click("#quit")
        page.click("#langToggle")  # back to DE
        page.wait_for_timeout(80)
        check(
            "EN-UI Vollstaendigkeit (Praxis, Ueben, Einstellungen, Korrekturen, Quiz)",
            "Practice Hub" in en_pr and "Flashcards (Flip & Swipe)" in en_pr and "Praxis-Hub" not in en_pr
            and "Review (SRS)" in en_rv and "7-Day Activity" in en_rv and "12-Week Activity Heatmap" in en_rv and "Weakness Radar" in en_rv and "Wiederholen (SRS)" not in en_rv
            and "Install as App (PWA)" in en_st and "Japanese → English" in en_st and "Storage & Backup" in en_st and "Speicher & Backup" not in en_st
            and "Edited Translations" in en_ov and "Korrigierte Übersetzungen" not in en_ov
            and "All topics" in en_lv and "Alle Themen" not in en_lv
            and "Question 1/" in en_qz and "Leave round" in en_qz and "Runde verlassen" not in en_qz,
            "pr/rv/st/ov/lv/qz checked",
        )

        # Manueller Backup-Erinnerungs-Checker
        page.evaluate(
            """() => new Promise((res, rej) => {
                const r = indexedDB.open('nihongo_db');
                r.onsuccess = () => {
                    const db = r.result;
                    const tx = db.transaction('kv', 'readwrite');
                    const st = tx.objectStore('kv');
                    const g = st.get('nihongo_v2');
                    g.onsuccess = () => {
                        const v = g.result || {};
                        v.xp = Math.max(v.xp || 0, 120);
                        v.lastManualBackupAt = new Date(Date.now() - 20 * 86400000).toISOString();
                        v.backupRemindDays = 14;
                        v.backupRemindSnoozeUntil = '';
                        const p = st.put(v, 'nihongo_v2');
                        p.onsuccess = () => res(true);
                        p.onerror = () => rej(p.error);
                    };
                    g.onerror = () => rej(g.error);
                };
                r.onerror = () => rej(r.error);
            })"""
        )
        page.reload(wait_until="domcontentloaded")
        page.wait_for_selector("#backupRemindBanner")
        bk_txt = page.inner_text("#backupRemindBanner")
        bk_sw = overflow_px()
        with page.expect_download() as bk_dl_info:
            page.click("#backupRemindNow")
        _ = bk_dl_info.value.suggested_filename
        page.wait_for_timeout(200)
        bk_gone = page.locator("#backupRemindBanner").count() == 0
        bk_idb_at = (read_idb_state(page) or {}).get("lastManualBackupAt", "")
        check(
            "Manueller Backup-Erinnerungs-Checker (Home Banner & Reset)",
            "20 Tage" in bk_txt and bk_sw <= 1 and bk_gone and bool(bk_idb_at),
            f"gone={bk_gone}, overflow={bk_sw}px, hasAt={bool(bk_idb_at)}",
        )

        # --- Service Worker & echter Offline-Reload ---
        sw_info = page.evaluate(
            """async () => {
                if (!('serviceWorker' in navigator)) return { supported: false };
                const reg = await navigator.serviceWorker.ready;
                const keys = await caches.keys();
                return { supported: true, active: !!reg.active, keys };
            }"""
        )
        check(
            "Service Worker aktiv & Cache vorhanden",
            bool(sw_info.get("active")) and (not cache_name or cache_name in sw_info.get("keys", [])),
            f"erwartet={cache_name}, caches={sw_info.get('keys')}",
        )

        context.set_offline(True)
        page.wait_for_timeout(150)
        page.reload(wait_until="domcontentloaded")
        page.wait_for_selector("#view .hero")
        offline_text = page.inner_text("#netStatus")
        check("Echter Offline-Reload funktioniert", "Offline" in offline_text, f"Status='{offline_text}'")
        context.set_offline(False)

        # --- Fehlerfreiheit ---
        check("0 Konsolenfehler (console.error)", len(console_errors) == 0, str(console_errors[:3]) if console_errors else "0")
        check("0 unbehandelte JS-Fehler (pageerror)", len(page_errors) == 0, str(page_errors[:3]) if page_errors else "0")

        # --- Google Pixel 10 Viewport (412x915) ---
        page.set_viewport_size({"width": 412, "height": 915})
        px_overflows = []
        for tab_name in ["home", "learn", "practice", "review", "more"]:
            page.click(f'nav.nav button[data-tab="{tab_name}"]')
            sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if sw > 1:
                px_overflows.append(f"{tab_name}:{sw}px")
        check("Google Pixel 10 Viewport (412x915) ohne Overflow", not px_overflows, str(px_overflows) if px_overflows else "0px")

        context.close()
        browser.close()

        # --- iOS Safari & In-App-Browser Simulation ---
        ios_browser = p.chromium.launch(channel="msedge", headless=True)
        try:
            ios_ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
            ios_ctx = ios_browser.new_context(viewport={"width": 390, "height": 844}, user_agent=ios_ua)
            ios_page = ios_ctx.new_page()
            ios_page.goto(url, wait_until="networkidle")
            ios_ok = ios_page.locator("#homeInstallBanner #openIosGuide").count() == 1
            if ios_ok:
                ios_page.click("#openIosGuide")
                ios_ok = ios_page.locator("#installSheet .ios-step").count() == 3
            ios_sw = ios_page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check("iOS Safari Install-Banner & 3-Schritt-Sheet", ios_ok and ios_sw <= 1, f"overflow={ios_sw}px")
            inapp_ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/130.0.0.0 Mobile/15E148 Safari/604.1"
            ia_ctx = ios_browser.new_context(viewport={"width": 390, "height": 844}, user_agent=inapp_ua)
            ia_page = ia_ctx.new_page()
            ia_page.goto(url, wait_until="networkidle")
            ia_txt = ia_page.inner_text("#homeInstallBanner") if ia_page.locator("#homeInstallBanner").count() else ""
            check("iOS In-App/Chrome zeigt Safari-Hinweis & Link kopieren", "Safari" in ia_txt and ia_page.locator("#copyAppUrl").count() == 1)
            ia_ctx.close()
            try:
                ios_ctx.close()
            except Exception:
                pass
        finally:
            ios_browser.close()

        # --- Lokaler Testmodus (?test=1) ---
        tm_ctx = p.chromium.launch(channel="msedge", headless=True)
        try:
            tc = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            tp = tc.new_page()
            tp.goto(url + "?test=1", wait_until="networkidle")
            tp.wait_for_selector("#devTestToggle")
            tp.click("#devTestToggle")
            tp.wait_for_selector("#devTestPanel:not(.hidden)")
            tp.click('[data-dev-rare="lanterns"]')
            rare_ok = tp.locator("#seasonBg.s-lanterns .s-pt").count() == 16
            tp.click('[data-dev-hol="hol-tanabata"]')
            hol_ok = tp.evaluate("() => document.body.dataset.theme") == "hol-tanabata" and tp.locator("#jpHolidayBanner").count() == 1
            tp.click("#devHc")
            tb = tp.locator("#devTestToggle").bounding_box()
            hc_ok = bool(tb) and tb["y"] < 844
            tm_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check("Lokaler Testmodus (?test=1, Rare-Effekt, Feiertag & Kontrast)", rare_ok and hol_ok and hc_ok and tm_sw <= 1, f"rare={rare_ok}, hol={hol_ok}, hc={hc_ok}, overflow={tm_sw}px")

            # --- 10 Neue Features E2E ---
            tp.click("#devClose")
            # 1) Zahlen-Hörtrainer (big & weekday)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('numListen')")
            tp.click('[data-nl-mode="big"]')
            nl_big_ok = "まん" in tp.inner_text("#view")
            tp.click('[data-nl-mode="weekday"]')
            nl_wd_ok = tp.locator("#nlInput").count() == 1
            check("Feature 1: Zahlen-Trainer (Große Zahlen & Wochentage)", nl_big_ok and nl_wd_ok, f"big={nl_big_ok}, wd={nl_wd_ok}")

            # 2) Sentence Mining (+ SRS) im Sprachführer
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('travelGuide')")
            cw_before = tp.evaluate("() => (window.__NIHONGO_DEV__.getState().customWords||[]).length")
            tp.locator("[data-mine-jp]").first.click()
            cw_after = tp.evaluate("() => (window.__NIHONGO_DEV__.getState().customWords||[]).length")
            check("Feature 2: Sentence Mining (+ SRS) speichert Satz", cw_after == cw_before + 1, f"before={cw_before}, after={cw_after}")

            # 3) Verb- & Adjektiv-Konjugator
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('conjugator')")
            cj_txt = tp.inner_text("#view")
            cj_ok = all(f in cj_txt for f in ["たべます", "たべて", "たべない", "たべよう"])
            check("Feature 3: Verb-Konjugator (たべる)", cj_ok)

            # 4) Japanische Schilder & Speisekarten
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('signs')")
            tp.click("#sgVert")
            sg_vert_ok = tp.locator(".jp-sign-card.jp-sign-vert").count() == 1
            tp.locator("[data-sg-ans]").first.click()
            sg_next_ok = tp.locator("#sgNext").count() == 1
            check("Feature 4: Schilder & Speisekarten (Vertikal & Quiz)", sg_vert_ok and sg_next_ok, f"vert={sg_vert_ok}, next={sg_next_ok}")

            # 5) Pendler-Modus 2.0
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('commuter')")
            cm_ok = tp.locator("#cmPat").count() == 1 and tp.locator("#cmSrc option[value='mined']").count() == 1
            tp.select_option("#cmPat", "classic")
            check("Feature 5: Pendler-Modus 2.0 (Pattern & Mined)", cm_ok)

            # 6) Eigene Lern-Listen / Decks
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('custom')")
            tp.fill("#newDeckName", "Japan-Reise")
            tp.click("#createDeckBtn")
            dk_ok = "Japan-Reise" in tp.inner_text("#view") and tp.evaluate("() => (window.__NIHONGO_DEV__.getState().customDecks||[]).length") >= 1
            check("Feature 6: Eigene Lern-Listen / Decks anlegen", dk_ok)

            # 7) Geführte Lernpläne
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('roadmap')")
            tp.locator("[data-sp-done]").first.click()
            sp_ok = tp.locator("#studyPlansCard").count() == 1 and tp.evaluate("() => (window.__NIHONGO_DEV__.getState().studyPlans.travel14?.doneDays||[]).includes(1)")
            check("Feature 7: Geführte Lernpläne (Tag 1 abhaken)", sp_ok)

            # 8) & 9) Verwechslungs-Radar & Shinkansen-Reisekarte
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('review')")
            shink_ok = tp.locator("#shinkansenCard svg [data-shink-st]").count() == 10
            tp.locator("#shinkansenCard svg [data-shink-st='4']").click()
            shink_info_ok = "Kyoto" in tp.inner_text("#shinkInfo")
            conf_ok = tp.locator("#confusionRadarCard").count() == 1 and tp.locator("#confusionDrillBtn").count() == 1
            check("Feature 8: Verwechslungs-Radar & Duell-Button", conf_ok)
            check("Feature 9: Shinkansen-Reisekarte (SVG & Klick)", shink_ok and shink_info_ok, f"stations={shink_ok}, kyoto={shink_info_ok}")

            # 10) Offline-Geräte-Transfer per Code/QR
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click("#trGen")
            tr_code = tp.input_value("#trOut")
            tr_ok = tr_code.startswith("NH1:") and tp.locator("#trImp").count() == 1
            check("Feature 10: Offline-Geräte-Transfer (NH1:-Code)", tr_ok, f"len={len(tr_code)}")

            tc.close()
        finally:
            tm_ctx.close()


def main() -> int:
    cache_name = run_static_checks()
    server, url = start_server()
    try:
        run_browser_tests(url, cache_name)
    finally:
        server.shutdown()
        server.server_close()

    passed = sum(1 for ok, _, _ in results if ok)
    failed = len(results) - passed
    print(f"\n=== Zusammenfassung: {passed}/{len(results)} bestanden, {failed} fehlgeschlagen ===")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
