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
import shutil
import socket
import socketserver
import struct
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="backslashreplace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="backslashreplace")

ROOT = Path(__file__).resolve().parent
PWA_FILES = [
    "index.html",
    "styles.css",
    "lang-de.js",
    "lang-en.js",
    "en-vocab.js",
    "en-content1.js",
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


def launch_chromium(p):
    """Startet gebuendeltes Playwright-Chromium (CI/Linux) mit Fallback auf Microsoft Edge (Windows)."""
    try:
        return p.chromium.launch(headless=True)
    except Exception:
        return p.chromium.launch(channel="msedge", headless=True)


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


def start_server(directory: Path = ROOT) -> tuple[ReusableTCPServer, str]:
    handler = functools.partial(QuietHandler, directory=str(directory))
    server = ReusableTCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}/"


def run_dev_server_abort_test() -> None:
    shell = shutil.which("pwsh") or shutil.which("powershell")
    if not shell:
        check("start-local.ps1 uebersteht abgebrochenen Client", False, "PowerShell nicht gefunden")
        return
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
        probe.bind(("127.0.0.1", 0))
        port = probe.getsockname()[1]
    cmd = [
        shell,
        "-NoProfile",
        "-ExecutionPolicy",
        "Bypass",
        "-File",
        str(ROOT / "start-local.ps1"),
        "-Port",
        str(port),
        "-NoBrowser",
    ]
    proc = subprocess.Popen(cmd, cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    url = f"http://localhost:{port}/"
    ready = False
    outside = tempfile.NamedTemporaryFile(
        mode="w",
        prefix=f"{ROOT.name}-path-boundary-",
        suffix=".txt",
        dir=ROOT.parent,
        delete=False,
        encoding="utf-8",
    )
    outside.write("private boundary probe")
    outside.close()
    try:
        deadline = time.monotonic() + 12
        while time.monotonic() < deadline and proc.poll() is None:
            try:
                with urllib.request.urlopen(url, timeout=0.5) as response:
                    response.read(1)
                ready = True
                break
            except Exception:
                time.sleep(0.15)
        aborted = False
        traversal_blocked = False
        if ready:
            client = socket.create_connection(("localhost", port), timeout=3)
            client.settimeout(3)
            client.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack("hh" if os.name == "nt" else "ii", 1, 0))
            client.sendall(b"GET /app-ui.js HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n")
            client.close()
            time.sleep(0.25)
            aborted = True
            probe = socket.create_connection(("localhost", port), timeout=3)
            probe.settimeout(3)
            probe.sendall(
                (
                    f"GET /..%2F{outside.name.replace(str(ROOT.parent) + os.sep, '')} "
                    "HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n"
                ).encode("ascii")
            )
            response = b""
            try:
                while True:
                    chunk = probe.recv(4096)
                    if not chunk:
                        break
                    response += chunk
            except socket.timeout:
                pass
            finally:
                probe.close()
            status_line = response.split(b"\r\n", 1)[0]
            traversal_blocked = b"private boundary probe" not in response
        healthy = False
        if ready and proc.poll() is None:
            try:
                with urllib.request.urlopen(url, timeout=3) as response:
                    healthy = response.status == 200 and b"<html" in response.read(256).lower()
            except Exception:
                healthy = False
        check(
            "start-local.ps1 uebersteht abgebrochenen Client",
            ready and aborted and healthy and traversal_blocked and proc.poll() is None,
            f"ready={ready}, aborted={aborted}, healthy={healthy}, traversal={traversal_blocked}, alive={proc.poll() is None}",
        )
    finally:
        if proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(timeout=5)
        try:
            Path(outside.name).unlink()
        except FileNotFoundError:
            pass


def audit_controls(page) -> dict:
    return page.evaluate(
        r"""() => {
          const visible = el => {
            if (!el || el.hidden || el.closest('[hidden], [aria-hidden="true"]')) return false;
            const s = getComputedStyle(el), r = el.getBoundingClientRect();
            return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
          };
          const labelFor = el => {
            const direct = el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('title') || el.getAttribute('placeholder');
            if (direct && direct.trim()) return direct.trim();
            if (el.labels && el.labels.length) return [...el.labels].map(x => x.innerText.trim()).filter(Boolean).join(' ');
            return (el.innerText || el.textContent || el.value || '').replace(/\s+/g, ' ').trim();
          };
          const controls = [...document.querySelectorAll('button,a[href],summary,input:not([type="hidden"]),select,textarea,[role="button"]')]
            .filter(visible);
          const small = [], unnamed = [];
          for (const el of controls) {
            const target = el.matches('input[type="checkbox"],input[type="radio"]') ? (el.closest('label') || el) : el;
            const r = target.getBoundingClientRect();
            const minSize = el.matches('.shink-st')
              ? 20
              : el.matches('.tut-dot')
                ? 24
                : el.matches('.su-cell,.scb-cell,.scb-tile,.cr-cell')
                  ? 34
                  : 43.5;
            if (r.width < minSize || r.height < minSize) {
              small.push(`${el.tagName.toLowerCase()}#${el.id || el.className || '?'}:${Math.round(r.width)}x${Math.round(r.height)}`);
            }
            if (!labelFor(el)) unnamed.push(`${el.tagName.toLowerCase()}#${el.id || el.className || '?'}`);
          }
          const rgb = value => {
            const m = String(value).match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\)/);
            if (m) return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] == null ? 1 : Number(m[4])];
            const c = String(value).match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/);
            return c ? [Number(c[1]) * 255, Number(c[2]) * 255, Number(c[3]) * 255, c[4] == null ? 1 : Number(c[4])] : null;
          };
          const bgFor = el => {
            for (let cur = el; cur; cur = cur.parentElement) {
              const c = rgb(getComputedStyle(cur).backgroundColor);
              if (c && c[3] >= .99) return c;
            }
            return [255, 255, 255, 1];
          };
          const luminance = c => {
            const v = c.slice(0, 3).map(n => {
              n /= 255;
              return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4);
            });
            return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
          };
          const lowContrast = [];
          const textEls = [...document.querySelectorAll('#view .muted,#view .btn,#view button,#view summary,#view a[href]')].filter(visible);
          for (const el of textEls) {
            const style = getComputedStyle(el), fg = rgb(style.color), bg = bgFor(el);
            if (!fg || fg[3] < .99 || !el.textContent.trim()) continue;
            const a = luminance(fg), b = luminance(bg);
            const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
            const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && Number(style.fontWeight) >= 700);
            if (ratio + .01 < (large ? 3 : 4.5)) {
              lowContrast.push(`${el.tagName.toLowerCase()}#${el.id || el.className || '?'}:${ratio.toFixed(2)}`);
            }
          }
          const focusTarget = controls.find(el => el.matches('button,summary,a[href],[role="button"]') && !el.disabled);
          let focus = false;
          if (focusTarget) {
            focusTarget.focus();
            const s = getComputedStyle(focusTarget);
            focus = focusTarget.matches(':focus-visible') || parseFloat(s.outlineWidth) > 0 || s.boxShadow !== 'none';
          }
          const aria = [];
          document.querySelectorAll('[role="tab"]').forEach(el => {
            if (el.getAttribute('aria-selected') === null) aria.push(`${el.tagName.toLowerCase()}#${el.id}:missing-aria-selected`);
          });
          const ids = [...document.querySelectorAll('[id]')], seenIds = new Set(), duplicateIds = [];
          ids.forEach(el => {
            if (seenIds.has(el.id)) duplicateIds.push(el.id);
            seenIds.add(el.id);
          });
          const unnamedMedia = [...document.querySelectorAll('img,svg[role="img"]')].filter(el => {
            if (el.closest('[aria-hidden="true"]')) return false;
            return !(el.getAttribute('alt') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby'));
          }).map(el => `${el.tagName.toLowerCase()}#${el.id || el.className.baseVal || el.className || '?'}`);
          const hiddenFocusable = [...document.querySelectorAll('[aria-hidden="true"],[hidden]')].filter(root =>
            root.querySelector('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')
          ).map(el => `${el.tagName.toLowerCase()}#${el.id || el.className || '?'}`);
          return {small, unnamed, lowContrast, focus, aria, duplicateIds, unnamedMedia, hiddenFocusable};
        }"""
    )


def run_control_audit(page, where: str) -> None:
    audit = audit_controls(page)
    ok = (
        not audit["small"]
        and not audit["unnamed"]
        and not audit["lowContrast"]
        and audit["focus"]
        and not audit["aria"]
        and not audit["duplicateIds"]
        and not audit["unnamedMedia"]
        and not audit["hiddenFocusable"]
    )
    check(
        f"Touch & A11y ({where})",
        ok,
        "; ".join(
            [
                f"small={audit['small'][:4]}",
                f"unnamed={audit['unnamed'][:4]}",
                f"contrast={audit['lowContrast'][:4]}",
                f"focus={audit['focus']}",
                f"aria={audit['aria'][:4]}",
                f"duplicateIds={audit['duplicateIds'][:4]}",
                f"unnamedMedia={audit['unnamedMedia'][:4]}",
                f"hiddenFocusable={audit['hiddenFocusable'][:4]}",
            ]
        ),
    )


def run_static_checks() -> str | None:
    print("\n=== Teil 1: Statische PWA- & Inhalts-Checks ===", flush=True)
    from check_i18n import (
        direct_en_maps,
        direct_language_pairs,
        direct_ui_data_literals,
        direct_ui_literals,
        is_german,
        locale_catalog_checks,
    )

    synthetic_tutorial = """const TUTORIAL_STEPS=[
      {tab:'home',badge:'Start',points:[['🎯','Harter Titel','Beschreibung']]}
    ];"""
    synthetic_game = """const gCards=[
      ['goTest','🎮','Hard title','Hard description',`score`]
     ];"""
    synthetic_forced_language = """const gCards=[
      ['goFall','🌧️',deText("de.test.title"),deText("de.test.desc"),`score`]
     ];
     const GAME_GROUPS=[
      {id:'speed',ico:'⚡',de:'Tempo & Arcade',en:enText("en.test.group")}
     ];"""
    synthetic_theme = """const COLOR_THEMES=[
      {id:'test',name:'Aizome',sub:'Hard subtitle'}
     ];"""
    synthetic_quest = """const DAILY_QUEST_POOL=[
      {id:'test',title:'Hard quest title'}
     ];"""
    synthetic_prompt = """const sentenceExercises=[
      {level:'A1',prompt:'Hard German prompt',parts:['かな']}
     ];"""
    synthetic_listening = """const listeningTasks=[
      ['listen_1','A1',null,'かな',null,null,['Hard listening option'],0]
     ];"""
    checker_catches_samples = (
        bool(direct_ui_data_literals("app-ui.js", synthetic_tutorial))
        and bool(direct_ui_data_literals("app-games.js", synthetic_game))
        and bool(direct_ui_data_literals("app-games.js", synthetic_forced_language))
        and bool(direct_ui_data_literals("app-ui.js", synthetic_theme))
        and bool(direct_ui_data_literals("app-games.js", synthetic_quest))
        and bool(direct_ui_data_literals("app-practice.js", synthetic_prompt))
        and bool(direct_ui_data_literals("app-practice.js", synthetic_listening))
        and bool(direct_language_pairs("app-ui.js", "const x=isEn()?'English label':'Deutsches Label'"))
        and bool(direct_language_pairs("app-practice.js", "const x=isEn()?'English label':'Deutsches Label'"))
        and bool(direct_en_maps("app-practice.js", "const PRACTICE_EN = { 'a': 'b' };"))
        and bool(locale_catalog_checks({"de": '"ui.onlyDe":"Hallo {0}"', "en": '"ui.onlyEn":"Hi"'}, ['tr("ui.onlyDe")', 'tr("ui.onlyEn")']))
        and bool(locale_catalog_checks({"de": '"ui.ph":"Hallo {0}"', "en": '"ui.ph":"Hi {0} {1}"'}, ['tr("ui.ph")']))
        and bool(direct_ui_literals("const x='<svg><text>Hard SVG label</text></svg>'"))
    )
    check(
        "i18n-Checker erkennt harte UI-Metadaten und erzwungene Sprachquellen",
        checker_catches_samples,
        str(checker_catches_samples),
    )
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

    preset_ids = ["pastelPink", "sakura", "matcha", "lavender", "sky", "peach", "midnight"]
    manifest_paths = [manifest_path, *(ROOT / "icons" / f"manifest-{pid}.webmanifest" for pid in preset_ids)]
    manifest_meta_errors: list[str] = []
    for path in manifest_paths:
        try:
            manifest_data = json.loads(path.read_text(encoding="utf-8"))
            if any(is_german(str(manifest_data.get(field, ""))) for field in ("name", "short_name", "description")):
                manifest_meta_errors.append(f"{path.name}: nicht sprachneutral")
            if "lang" in manifest_data:
                manifest_meta_errors.append(f"{path.name}: einsprachiges lang")
            if manifest_data.get("orientation", "any") != "any":
                manifest_meta_errors.append(f"{path.name}: orientation={manifest_data.get('orientation')}")
        except Exception as exc:
            manifest_meta_errors.append(f"{path.name}: {exc}")
    check(
        "PWA-Metadaten sprachneutral & Ausrichtung frei",
        not manifest_meta_errors,
        str(manifest_meta_errors) if manifest_meta_errors else f"{len(manifest_paths)} Manifeste",
    )

    preset_errors: list[str] = []
    for pid in preset_ids:
        pm_path = ROOT / "icons" / f"manifest-{pid}.webmanifest"
        if not pm_path.is_file():
            preset_errors.append(f"fehlt: {pm_path.name}")
            continue
        try:
            pm = json.loads(pm_path.read_text(encoding="utf-8"))
            if pm.get("start_url") != "../" or pm.get("scope") != "../":
                preset_errors.append(f"{pid}: start_url/scope ungueltig")
            for ic in pm.get("icons", []):
                ic_rel = ic.get("src", "").lstrip("./")
                if not (ROOT / "icons" / ic_rel).is_file():
                    preset_errors.append(f"{pid}: fehlt {ic_rel}")
            if not (ROOT / "icons" / f"icon-{pid}-180.png").is_file():
                preset_errors.append(f"{pid}: fehlt icon-{pid}-180.png")
        except Exception as exc:
            preset_errors.append(f"{pid}: {exc}")
    check(
        "Preset-Manifeste & statische Icons (icons/) vollstaendig",
        not preset_errors,
        f"{len(preset_ids)} Presets" + (f", Fehler: {preset_errors}" if preset_errors else ""),
    )

    sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    m_cache = re.search(r"CACHE_NAME\s*=\s*['\"]([^'\"]+)['\"]", sw_text)
    cache_name = m_cache.group(1) if m_cache else None
    check("sw.js definiert CACHE_NAME", bool(cache_name), cache_name or "nicht gefunden")
    check(
        "Service Worker bereinigt nur Nihongo-Caches",
        "const CACHE_PREFIX = 'nihongo-pwa-'" in sw_text
        and "k.startsWith(CACHE_PREFIX)" in sw_text
        and "k !== CACHE_NAME" in sw_text,
    )
    check(
        "Issue #34: Service Worker lädt atomar mit cache:'reload', liest aus CACHE_NAME und liefert 503 statt undefined offline",
        "cache: 'reload'" in sw_text
        and "caches.open(CACHE_NAME)" in sw_text
        and "status: 503" in sw_text
        and "caches.match(req)" not in sw_text,
    )

    m_assets = re.search(r"const\s+ASSETS\s*=\s*\[(.*?)\];", sw_text, re.S)
    if m_assets:
        assets = re.findall(r"['\"]([^'\"]+)['\"]", m_assets.group(1))
        missing_assets = [a for a in assets if a != "./" and not (ROOT / a.lstrip("./")).is_file()]
        icons_expected = sorted(f"./icons/{p.name}" for p in (ROOT / "icons").iterdir() if p.is_file())
        missing_icon_precache = [a for a in icons_expected if a not in assets]
        check(
            "sw.js ASSETS alle vorhanden (inkl. aller Preset-Icons & -Manifeste)",
            not missing_assets and not missing_icon_precache,
            f"{len(assets)} Eintraege"
            + (f", fehlen: {missing_assets}" if missing_assets else "")
            + (f", nicht geprecacht: {missing_icon_precache}" if missing_icon_precache else ""),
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
        """async () => {
            if (typeof saveQueue !== 'undefined' && saveQueue && typeof saveQueue.then === 'function') {
                await saveQueue.catch(() => {});
            }
            return await new Promise((resolve) => {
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
            });
        }"""
    )


def read_idb_snapshot(page) -> dict | None:
    return page.evaluate(
        """async () => {
            if (typeof saveQueue !== 'undefined' && saveQueue && typeof saveQueue.then === 'function') {
                await saveQueue.catch(() => {});
            }
            return await new Promise((resolve) => {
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
            });
        }"""
    )


def run_browser_tests(url: str, cache_name: str | None) -> None:
    print("\n=== Teil 2: Playwright Browser-E2E-Tests (Microsoft Edge) ===", flush=True)
    try:
        from playwright.sync_api import Error as PlaywrightError, sync_playwright
    except ImportError as exc:
        check("Playwright importierbar", False, f"pip install playwright ausfuehren ({exc})")
        return

    console_errors: list[str] = []
    page_errors: list[str] = []

    def accept_sw_update(page) -> None:
        button = page.locator("#swToast button")
        if button.count() != 1:
            return
        try:
            with page.expect_navigation(wait_until="domcontentloaded", timeout=15000):
                button.click(no_wait_after=True)
        except PlaywrightError as exc:
            if "Timeout" not in str(exc):
                page.reload(wait_until="domcontentloaded")
        page.wait_for_selector("#view .hero")

    with sync_playwright() as p:
        browser = launch_chromium(p)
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
        m_total = re.search(r"([\d.,]+)\s*/\s*([\d.,]+)", home_text)
        total_items = int(re.sub(r"[.,]", "", m_total.group(2))) if m_total else 0
        check("Umfang Lerninhalte >= 5000 (Start-Anzeige)", total_items >= 5000, f"{total_items} Eintraege")

        first_start = page.evaluate(
            """() => {
                const saved = {
                    holiday: _devHolidayId,
                    lang: state.uiLang,
                    setup: state.setupHintDismissed,
                    install: state.installDismissed,
                    tutorial: state.tutorialSeen
                };
                state.setupHintDismissed = false;
                state.installDismissed = false;
                state.tutorialSeen = false;
                const bannerCount = () => document.querySelectorAll(
                    '#jpHolidayBanner,#homeSetupBanner,#homeInstallBanner,#tutorialBanner,#backupRemindBanner'
                ).length;
                const result = {};
                for (const lang of ['de', 'en']) {
                    state.setupHintDismissed = false;
                    state.installDismissed = false;
                    state.tutorialSeen = false;
                    state.uiLang = lang;
                    syncStaticChromeLang();
                    _devHolidayId = 'hol-shogatsu';
                    render();
                    const withHoliday = bannerCount();
                    const holidayWithPriority = !!document.querySelector('#jpHolidayBanner');
                    _devHolidayId = 'none';
                    render();
                    const withoutHoliday = bannerCount();
                    state.setupHintDismissed = true;
                    state.installDismissed = true;
                    state.tutorialSeen = true;
                    _devHolidayId = 'hol-shogatsu';
                    render();
                    const holidayOnlyOrder = {
                        dailyGoalBeforeHoliday: !!document.querySelector('#homeDailyGoalCard') && !!document.querySelector('#jpHolidayBanner')
                            && !!(document.querySelector('#homeDailyGoalCard').compareDocumentPosition(document.querySelector('#jpHolidayBanner')) & Node.DOCUMENT_POSITION_FOLLOWING),
                        questsBeforeHoliday: !!document.querySelector('#dailyQuestsCard') && !!document.querySelector('#jpHolidayBanner')
                            && !!(document.querySelector('#dailyQuestsCard').compareDocumentPosition(document.querySelector('#jpHolidayBanner')) & Node.DOCUMENT_POSITION_FOLLOWING)
                    };
                    result[lang] = {
                        withHoliday,
                        holidayWithPriority,
                        withoutHoliday,
                        continueVisible: document.querySelector('#continue').getBoundingClientRect().bottom <= innerHeight,
                        ...holidayOnlyOrder
                    };
                }
                Object.assign(state, {
                    uiLang: saved.lang,
                    setupHintDismissed: saved.setup,
                    installDismissed: saved.install,
                    tutorialSeen: saved.tutorial
                });
                _devHolidayId = saved.holiday;
                syncStaticChromeLang();
                render();
                return result;
            }"""
        )
        check(
            "Feiertagshinweis bleibt trotz Prioritätshinweis sichtbar und Weiterlernen im Blick",
            all(
                info["withHoliday"] == 2
                and info["holidayWithPriority"]
                and info["withoutHoliday"] == 1
                and info["continueVisible"]
                and info["dailyGoalBeforeHoliday"]
                and info["questsBeforeHoliday"]
                for info in first_start.values()
            ),
            str(first_start),
        )

        toast_notice = page.evaluate(
            """async () => {
                const visible = selector => {
                    const el = document.querySelector(selector);
                    return !!el && getComputedStyle(el).display !== 'none';
                };
                const homeNotices =
                    '#backupRemindBanner,#homeInstallBanner,#homeSetupBanner,#tutorialBanner';
                const oldToast = document.querySelector('#swToast');
                if (oldToast) removeSwToast(oldToast);
                const saved = {
                    setupHintDismissed: state.setupHintDismissed,
                    installDismissed: state.installDismissed,
                    tutorialSeen: state.tutorialSeen,
                    backupRemindDays: state.backupRemindDays
                };
                state.setupHintDismissed = false;
                state.installDismissed = false;
                state.tutorialSeen = false;
                state.backupRemindDays = 0;
                tab = 'home';
                render();
                const bannerOrder = [document.querySelector('#homeSetupBanner,#homeInstallBanner,#tutorialBanner')?.id];
                state.setupHintDismissed = true;
                render();
                bannerOrder.push(document.querySelector('#homeSetupBanner,#homeInstallBanner,#tutorialBanner')?.id);
                state.installDismissed = true;
                render();
                bannerOrder.push(document.querySelector('#homeSetupBanner,#homeInstallBanner,#tutorialBanner')?.id);
                state.setupHintDismissed = false;
                state.installDismissed = false;
                render();
                const updateShownOnHome =
                    showSwToast('Update verfügbar', 'Aktualisieren', () => {}, 0, true, true) === true
                    && !!document.querySelector('#swToast');
                const homeNoticeHiddenForUpdate = !visible(homeNotices);
                const holidayVisibleForUpdate = !todayJpHoliday() || visible('#jpHolidayBanner');
                const specialShownFirst =
                    showSwToast('Spezial-Info', null, null, 80, true) === true
                    && document.querySelector('#swToast span')?.textContent === 'Spezial-Info';
                const holidayVisibleForSpecial = !todayJpHoliday() || visible('#jpHolidayBanner');
                await new Promise(resolve => setTimeout(resolve, 120));
                const updateRestored =
                    document.querySelector('#swToast')?.dataset.persistent === 'true'
                    && document.querySelector('#swToast span')?.textContent === 'Update verfügbar';
                render();
                await new Promise(resolve => setTimeout(resolve, 120));
                const updatePersistent = document.querySelector('#swToast span')?.textContent === 'Update verfügbar';
                const updateToast = document.querySelector('#swToast');
                const actionButton = updateToast && updateToast.querySelector('button');
                const toastRect = updateToast && updateToast.getBoundingClientRect();
                const actionRect = actionButton && actionButton.getBoundingClientRect();
                const updateToastFits = !!toastRect && !!actionRect
                    && toastRect.left >= 0
                    && toastRect.right <= innerWidth
                    && actionRect.right <= toastRect.right;
                const updateHasNoCloseButton = !!actionButton && !updateToast.querySelector('.ib-x,[data-close]');
                if (updateToast) removeSwToast(updateToast);
                state.setupHintDismissed = saved.setupHintDismissed;
                state.installDismissed = saved.installDismissed;
                state.tutorialSeen = saved.tutorialSeen;
                state.backupRemindDays = saved.backupRemindDays;
                render();
                return {
                    bannerOrder,
                    updateShownOnHome,
                    homeNoticeHiddenForUpdate,
                    holidayVisibleForUpdate,
                    specialShownFirst,
                    holidayVisibleForSpecial,
                    updateRestored,
                    updatePersistent,
                    updateHasNoCloseButton,
                    updateToastFits
                };
            }"""
        )
        check(
            "Home-Hinweise priorisieren Einstellungen, Installation, Tour; Toasts priorisieren Spezial vor dauerhaftem Update",
            toast_notice["bannerOrder"]
            == ["homeSetupBanner", "homeInstallBanner", "tutorialBanner"]
            and toast_notice["updateShownOnHome"]
            and toast_notice["homeNoticeHiddenForUpdate"]
            and toast_notice["holidayVisibleForUpdate"]
            and toast_notice["specialShownFirst"]
            and toast_notice["holidayVisibleForSpecial"]
            and toast_notice["updateRestored"]
            and toast_notice["updatePersistent"]
            and toast_notice["updateHasNoCloseButton"]
            and toast_notice["updateToastFits"],
            str(toast_notice),
        )

        holiday_window = page.evaluate(
            """() => ({
                jan1: todayJpHoliday(new Date(2027, 0, 1))?.id,
                jan2: todayJpHoliday(new Date(2027, 0, 2))?.id,
                jan3: todayJpHoliday(new Date(2027, 0, 3))?.id,
                jan4: todayJpHoliday(new Date(2027, 0, 4))?.id || null,
                aug13: todayJpHoliday(new Date(2027, 7, 13))?.id,
                aug15: todayJpHoliday(new Date(2027, 7, 15))?.id,
                aug16: todayJpHoliday(new Date(2027, 7, 16))?.id || null,
                dec24: todayJpHoliday(new Date(2027, 11, 24))?.id,
                dec25: todayJpHoliday(new Date(2027, 11, 25))?.id,
                dec26: todayJpHoliday(new Date(2027, 11, 26))?.id || null
            })"""
        )
        check(
            "Mehrtägige Feiertags-Themes enden an ihren dokumentierten Grenzen",
            holiday_window == {
                "jan1": "hol-shogatsu",
                "jan2": "hol-shogatsu",
                "jan3": "hol-shogatsu",
                "jan4": None,
                "aug13": "hol-obon",
                "aug15": "hol-obon",
                "aug16": None,
                "dec24": "hol-kurisumasu",
                "dec25": "hol-kurisumasu",
                "dec26": None,
            },
            str(holiday_window),
        )

        speech_security = page.evaluate(
            """() => {
                const ownSpeech = Object.getOwnPropertyDescriptor(window, 'speechSynthesis');
                const ownSR = Object.getOwnPropertyDescriptor(window, 'SpeechRecognition');
                const oldAlert = window.alert;
                let alerts = 0, speaks = 0;
                const fakeSynth = {
                    paused: false,
                    getVoices: () => [{
                        name: 'Cloud Japanese', voiceURI: 'cloud-ja', lang: 'ja-JP', localService: false
                    }],
                    cancel() {},
                    resume() {},
                    speak() { speaks += 1; },
                    addEventListener() {},
                    removeEventListener() {}
                };
                function CloudRecognition() {}
                function LocalRecognition() {}
                LocalRecognition.prototype.processLocally = false;
                window.alert = () => { alerts += 1; };
                try {
                    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: fakeSynth });
                    Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: CloudRecognition });
                    const cloudRecognitionBlocked = localSpeechRecognizer() === null;
                    _localVoiceWarned = false;
                    const oldToast = document.querySelector('#swToast');
                    if (oldToast) oldToast.remove();
                    speakJapanese('にほん');
                    const toastAfterFirst = !!document.querySelector('#swToast');
                    speakJapanese('にほん');
                    const remoteVoiceBlocked = speaks === 0 && alerts === 0 && toastAfterFirst && _localVoiceWarned === true;
                    Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: LocalRecognition });
                    const localRec = localSpeechRecognizer();
                    const localRecognitionConfigured = !!localRec && localRec.processLocally === true;
                    const karaokeScope = document.createElement('div');
                    karaokeScope.dataset.kScope = 'security-test';
                    document.querySelector('#view').appendChild(karaokeScope);
                    startKaraoke(['にほんご'], 'security-test');
                    const karaokeBlocked = karaokeState !== null && speaks === 0;
                    stopKaraoke();
                    karaokeScope.remove();
                    return {
                        cloudRecognitionBlocked,
                        remoteVoiceBlocked,
                        localRecognitionConfigured,
                        karaokeBlocked,
                        speaks,
                        alerts
                    };
                } finally {
                    window.alert = oldAlert;
                    if (ownSpeech) Object.defineProperty(window, 'speechSynthesis', ownSpeech);
                    else delete window.speechSynthesis;
                    if (ownSR) Object.defineProperty(window, 'SpeechRecognition', ownSR);
                    else delete window.SpeechRecognition;
                }
            }"""
        )
        check(
            "Speech/TTS blockiert Cloud-Dienste und verlangt lokale Verarbeitung",
            speech_security["cloudRecognitionBlocked"]
            and speech_security["remoteVoiceBlocked"]
            and speech_security["localRecognitionConfigured"]
            and speech_security["karaokeBlocked"],
            str(speech_security),
        )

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
            run_control_audit(page, f"Tab {tab_name} (390x844)")
        check(
            "Alle 5 Bottom-Tabs & kein horizontales Ueberlaufen (390x844)",
            not overflow_issues,
            str(overflow_issues) if overflow_issues else "OK",
        )
        scroll_failures = []
        for source_tab, target_tab in (
            ("practice", "home"),
            ("home", "learn"),
            ("learn", "practice"),
            ("practice", "review"),
            ("review", "more"),
        ):
            page.click(f'nav.nav button[data-tab="{source_tab}"]')
            page.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)")
            page.wait_for_timeout(50)
            page.click(f'nav.nav button[data-tab="{target_tab}"]')
            page.wait_for_timeout(50)
            scroll_y = page.evaluate("() => scrollY")
            if scroll_y > 0:
                scroll_failures.append(f"{source_tab}->{target_tab}:{scroll_y}px")
        for hub_name in ("practice", "more"):
            page.click(f'nav.nav button[data-tab="{hub_name}"]')
            page.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)")
            tool_id = page.eval_on_selector(
                "#view [data-go-tab]",
                "el => el.dataset.goTab",
            )
            page.click(f'#view [data-go-tab="{tool_id}"]')
            page.wait_for_timeout(50)
            scroll_y = page.evaluate("() => scrollY")
            if scroll_y > 0:
                scroll_failures.append(f"{hub_name}->{tool_id}:{scroll_y}px")
        check(
            "Tab- und Tool-Navigation setzt die Scrollposition auf 0",
            not scroll_failures,
            str(scroll_failures) if scroll_failures else "OK",
        )
        toolbar_issues = []
        for hub_name, input_id, button_id in (
            ("practice", "practiceFilter", "practiceToggleAll"),
            ("more", "moreFilter", "moreToggleAll"),
            ("games", "gamesFilter", "gamesToggleAll"),
        ):
            page.click(f'nav.nav button[data-tab="{"practice" if hub_name == "games" else hub_name}"]')
            if hub_name == "games":
                page.click('button[data-go-tab="games"]')
            page.wait_for_selector(f"#{input_id}")
            toolbar = page.evaluate(
                """ids => {
                    const input = document.querySelector('#' + ids[0]);
                    const button = document.querySelector('#' + ids[1]);
                    const ir = input.getBoundingClientRect(), br = button.getBoundingClientRect();
                    return {
                        inputWidth: ir.width,
                        inputHeight: ir.height,
                        buttonHeight: br.height,
                        buttonWidth: br.width,
                        overlap: ir.right > br.left + 1,
                        overflow: document.documentElement.scrollWidth - innerWidth
                    };
                }""",
                [input_id, button_id],
            )
            if toolbar["inputWidth"] < 190 or toolbar["inputHeight"] < 44 or toolbar["buttonHeight"] < 44 or toolbar["overlap"] or toolbar["overflow"] > 1:
                toolbar_issues.append(f"{hub_name}:{toolbar}")
        check(
            "Filter-Toolbar bleibt bei 390 px breit, getrennt und ohne Overflow",
            not toolbar_issues,
            str(toolbar_issues) if toolbar_issues else "OK",
        )

        crawler_failures = []
        for hub_name in ["practice", "more"]:
            page.click(f'nav.nav button[data-tab="{hub_name}"]')
            tool_ids = page.eval_on_selector_all(
                "#view [data-go-tab]",
                "els => [...new Set(els.map(el => el.dataset.goTab))]",
            )
            for tool_id in tool_ids:
                try:
                    page.click(f'nav.nav button[data-tab="{hub_name}"]')
                    locator = page.locator(f'#view [data-go-tab="{tool_id}"]')
                    if locator.count() != 1:
                        crawler_failures.append(f"{hub_name}:{tool_id}:nicht eindeutig")
                        continue
                    locator.click()
                    page.wait_for_timeout(35)
                    if page.locator("#view > *").count() == 0:
                        crawler_failures.append(f"{hub_name}:{tool_id}:leere Ansicht")
                    elif page.locator("#view button:not([disabled]), #view input, #view select, #view textarea, #view canvas").count() == 0:
                        crawler_failures.append(f"{hub_name}:{tool_id}:keine nutzbare Aktion")
                except Exception as exc:
                    crawler_failures.append(f"{hub_name}:{tool_id}:{str(exc).splitlines()[0][:80]}")
        page.evaluate("() => { stopGames(); selectedUnit=null; session=null; todayMixState=null; tab='home'; render(); }")
        check(
            "Sichtbarer Klick-Crawler erreicht zentrale Praxis- und Mehr-Tools",
            not crawler_failures,
            str(crawler_failures[:6]) if crawler_failures else "OK",
        )

        page.click('nav.nav button[data-tab="practice"]')
        page.fill("#practiceFilter", "zzzz-kein-treffer")
        practice_empty = page.locator("#view .empty").count() == 1
        page.fill("#practiceFilter", "")
        page.click('nav.nav button[data-tab="more"]')
        page.fill("#moreFilter", "zzzz-kein-treffer")
        more_empty = page.locator("#view .empty").count() == 1
        page.fill("#moreFilter", "")
        check(
            "Praxis- und Mehr-Suche zeigen einen klaren leeren Zustand",
            practice_empty and more_empty,
            f"practice={practice_empty}, more={more_empty}",
        )

        page.evaluate(
            """() => {
                window.__issue19SpeechDescriptor = Object.getOwnPropertyDescriptor(window, 'SpeechRecognition');
                function DeniedRecognition() { this.processLocally = false; }
                DeniedRecognition.prototype.start = function () {
                    setTimeout(() => this.onerror && this.onerror({error:'not-allowed'}), 0);
                };
                DeniedRecognition.prototype.stop = function () {};
                Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: DeniedRecognition });
            }"""
        )
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="shadowing"]')
        page.click('button[data-sub-mode="speechCheck"]')
        page.click("#scMicBtn")
        page.wait_for_timeout(80)
        mic_denied = (
            page.locator("#scManualIn").is_enabled()
            and len(page.locator("#view").inner_text()) > 80
            and "Mikrofonzugriff verweigert" in page.locator("#view").inner_text()
            and "not-allowed" not in page.locator("#view").inner_text()
        )
        page.evaluate(
            """() => {
                const descriptor = window.__issue19SpeechDescriptor;
                if (descriptor) Object.defineProperty(window, 'SpeechRecognition', descriptor);
                else delete window.SpeechRecognition;
                delete window.__issue19SpeechDescriptor;
            }"""
        )
        check(
            "Mikrofon-Verweigerung meldet Fehler und erhält manuelle Eingabe",
            mic_denied,
            f"manual={mic_denied}",
        )

        # --- Praxis-Hub & Zähler dynamisch prüfen ---
        page.click('nav.nav button[data-tab="practice"]')
        practice_txt = page.inner_text("#view")
        prac_counts = page.evaluate(
            """() => ({
                dlg: conversations.length,
                st: stories.length,
                wr: writingTasks.length,
                gr: grammarNotes.length,
                li: listeningTasks.length
            })"""
        )
        check(
            "Praxis-Hub zeigt korrekte Live-Zaehler (Dialoge, Texte, Aufgaben, Regeln, Hoertests)",
            all(
                s in practice_txt
                for s in (
                    f"{prac_counts['dlg']} Szenen",
                    f"{prac_counts['st']} Texte",
                    f"{prac_counts['wr']} Aufgaben",
                    f"{prac_counts['gr']} Regeln",
                    f"/{prac_counts['li']} Hörtests",
                )
            ),
            str(prac_counts),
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
        page.click("#toggleVocab")
        vocab_hit = page.evaluate(
            """() => ({ matches: extractStoryVocab('べんきょうしています').map(v => v.jp) })"""
        )
        page.click("#toggleAnalysis")
        page.locator('[data-mine-needs-meaning="1"]').first.click()
        page.wait_for_selector("#mineMeaningModal #mmInput")
        page.fill("#mmInput", "My name is Mari.")
        page.click("#mmSave")
        page.wait_for_selector("#mineMeaningModal", state="detached")
        mined_reading = page.evaluate(
            """() => {
                const words = state.customWords || [];
                const word = words.find(w => w.jp === 'わたしは まりです。');
                return { found: !!word, meaning: word && word.de };
            }"""
        )
        check(
            "Issue 13: Lesetext-Hilfe matcht Wortanfänge und Satz-Mining speichert eine Bedeutung",
            "きょうし" not in vocab_hit["matches"]
            and "べんきょうする" in vocab_hit["matches"]
            and mined_reading["meaning"] == "My name is Mari.",
            f"matches={vocab_hit['matches']}, mined={mined_reading}",
        )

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

        # Shadowing: sichtbaren Primärflow und echte Browser-Mikrofonverweigerung prüfen
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="shadowing"]')
        page.wait_for_selector("#shadowPlay")
        cdp = context.new_cdp_session(page)
        permission_error = None
        try:
            cdp.send(
                "Browser.setPermission",
                {
                    "permission": {"name": "microphone"},
                    "setting": "denied",
                    "origin": url.rstrip("/"),
                },
            )
            page.click("#shadowRecBtn")
            page.wait_for_selector("#view [role='alert']")
            permission_error = page.locator("#view [role='alert']").inner_text()
        except Exception as exc:
            permission_error = f"CDP permission test failed: {exc}"
        finally:
            try:
                cdp.send(
                    "Browser.setPermission",
                    {
                        "permission": {"name": "microphone"},
                        "setting": "prompt",
                        "origin": url.rstrip("/"),
                    },
                )
            except Exception:
                pass
            cdp.detach()
        page.click("#shadowPlay")
        page.wait_for_selector("#shadowGood")
        shadow_position_before = page.evaluate("() => shadowingPractice.pos")
        page.click("#shadowGood")
        page.wait_for_selector("#shadowNext")
        page.click("#shadowNext")
        shadow_position_after = page.evaluate("() => shadowingPractice.pos")
        check(
            "Shadowing-Primärflow ist bedienbar und Browser-Mikrofon wird verweigert",
            bool(permission_error)
            and not permission_error.startswith("CDP permission test failed:")
            and shadow_position_after == shadow_position_before + 1,
            f"permission={permission_error!r}, position={shadow_position_before}->{shadow_position_after}",
        )
        page.click("#shadowExit")

        # --- Mehr: Lernjournal & Prüfungen ---
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="journal"]')
        page.wait_for_selector("textarea")
        journal_entry = "きょうは てすとを しました。"
        page.locator("#entry").fill(journal_entry)
        page.click("#saveEntry")
        page.wait_for_timeout(150)
        journal_saved = page.evaluate(
            """text => Object.values(state.journal || {}).includes(text)""",
            journal_entry,
        )
        page.reload(wait_until="domcontentloaded")
        page.wait_for_selector("#view .hero")
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="journal"]')
        journal_restored = page.locator("#entry").input_value() == journal_entry
        check(
            "Lernjournal speichert und stellt den Eintrag nach Reload wieder her",
            journal_saved and journal_restored,
            f"saved={journal_saved}, restored={journal_restored}",
        )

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

        save_queue_result = page.evaluate(
            """async () => {
                const originalXp = state.xp;
                state.xp = originalXp + 1;
                const first = save();
                state.xp = originalXp + 2;
                const second = save();
                await Promise.all([first, second]);
                const stored = await idbReadState();
                state.xp = originalXp;
                await save();
                return stored.state.xp === originalXp + 2;
            }"""
        )
        check("IndexedDB-Schreibwarteschlange bewahrt die Save-Reihenfolge", save_queue_result)

        sync_context = browser.new_context(viewport={"width": 390, "height": 844})
        try:
            first_tab = sync_context.new_page()
            second_tab = sync_context.new_page()
            second_tab.on("dialog", lambda dlg: dlg.accept())
            first_tab.goto(url, wait_until="networkidle")
            first_tab.wait_for_selector("#view .hero")
            second_tab.goto(url, wait_until="networkidle")
            second_tab.wait_for_selector("#view .hero")
            sync_result = first_tab.evaluate(
                """async () => {
                    const base = state.xp;
                    state.xp = base + 1;
                    const first = save();
                    state.xp = base + 2;
                    const second = save();
                    await Promise.all([first, second]);
                    return { base, stored: (await idbReadState()).state.xp };
                }"""
            )
            second_tab.wait_for_function(f"() => state.xp === {sync_result['base'] + 2}")
            second_tab.evaluate("() => storageChannel.close()")
            first_value = first_tab.evaluate(
                """async () => {
                    state.xp += 11;
                    await save();
                    return state.xp;
                }"""
            )
            second_tab.evaluate(
                f"""async () => {{
                    state.xp = {sync_result['base'] + 22};
                    await save();
                }}"""
            )
            second_tab.wait_for_function("() => persistenceBlocked")
            final_value = read_idb_state(first_tab)
            check(
                "BroadcastChannel同步 Tabs; veralteter Tab kann neueren Stand nicht überschreiben",
                sync_result["stored"] == sync_result["base"] + 2
                and first_value == sync_result["base"] + 13
                and bool(final_value)
                and final_value.get("xp") == first_value,
                f"sync={sync_result}, blocked={second_tab.evaluate('() => persistenceBlocked')}, "
                f"stored={final_value.get('xp') if final_value else None}",
            )
        finally:
            sync_context.close()

        recovery_context = browser.new_context(viewport={"width": 390, "height": 844})
        try:
            recovery_page = recovery_context.new_page()
            recovery_page.goto(url + "?test=1", wait_until="networkidle")
            recovery_page.wait_for_selector("#view .hero")
            seeded = recovery_page.evaluate(
                """async () => {
                    state.xp = 54321;
                    await persistStateSnapshot(state, true, false);
                    await idbDel(KEY);
                    return true;
                }"""
            )
            recovery_page.reload(wait_until="networkidle")
            recovery_page.wait_for_function("() => state.xp === 54321")
            recovered = read_idb_state(recovery_page)
            check(
                "BACKUP_SNAP_KEY stellt fehlenden Hauptspielstand wieder her",
                seeded and bool(recovered) and recovered.get("xp") == 54321,
                f"xp={recovered.get('xp') if recovered else None}",
            )
        finally:
            recovery_context.close()

        failure_context = browser.new_context(viewport={"width": 390, "height": 844})
        try:
            failure_page = failure_context.new_page()
            failure_page.on("dialog", lambda dlg: dlg.accept())
            failure_page.add_init_script(
                """IDBFactory.prototype.open = function() {
                    window.__idbOpenAttempts = (window.__idbOpenAttempts || 0) + 1;
                    throw new DOMException('Blocked for storage safety test', 'SecurityError');
                };"""
            )
            failure_page.goto(url + "?test=1", wait_until="networkidle")
            failure_page.wait_for_selector("#view .hero")
            failure_page.wait_for_function("() => persistenceBlocked")
            failure_result = failure_page.evaluate(
                """async () => {
                    state.xp = 999;
                    const saved = await save();
                    return { blocked: persistenceBlocked, saved, attempts: window.__idbOpenAttempts };
                }"""
            )
            check(
                "IndexedDB-Ladefehler sperrt Speichern statt Defaults zu persistieren",
                failure_result == {"blocked": True, "saved": False, "attempts": 1},
                str(failure_result),
            )
        finally:
            failure_context.close()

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
            rare_day = page.evaluate("() => today()")
            payload["rareSeasonDay"] = rare_day
            payload["rareSeasonId"] = "lanterns"
            Path(tmp_path).write_text(json.dumps(payload), encoding="utf-8")
            has_keys = all(k in payload for k in ("xp", "done", "miss", "bookmarks", "colorTheme", "seasonFx", "rareSeasonDay", "rareSeasonId", "gameHighs"))
            name_ok = bool(BACKUP_NAME_RE.match(dl_name))
            check("Manueller Backup-Download Dateiname & gueltiges JSON", name_ok and has_keys, dl_name)

            page.click("#reset")
            page.wait_for_selector("#confirmModal")
            page.click("#confirmOk")
            page.wait_for_timeout(300)
            after_reset = read_idb_state(page)
            snapshot_after_reset = read_idb_snapshot(page)
            check(
                "Reset setzt Stand zurueck und loescht lokalen Restore-Snapshot",
                bool(after_reset)
                and after_reset.get("xp", -1) == 0
                and len(after_reset.get("bookmarks", {})) == 0
                and snapshot_after_reset is None,
                f"xp={after_reset.get('xp') if after_reset else None}, "
                f"bm={len(after_reset.get('bookmarks', {})) if after_reset else None}, "
                f"snapshot={snapshot_after_reset}",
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
                and after_import.get("rareSeasonDay") == rare_day
                and after_import.get("rareSeasonId") == "lanterns"
                and gh_keys >= 18
                and "s-lanterns" in season_cls
                and season_pts > 0,
                f"bm={len(after_import.get('bookmarks', {})) if after_import else None}, theme={after_import.get('colorTheme') if after_import else None}, season={after_import.get('seasonFx') if after_import else None}, gh={gh_keys}, cls={season_cls}, pts={season_pts}",
            )
            import_safety = page.evaluate(
                """async () => {
                    const saved = structuredClone(state);
                    const savedTab = tab;
                    const legacy = structuredClone(saved);
                    delete legacy.gamesCollapsed;
                    legacy.xp = 321;
                    legacy.lastDay = '2024-02-29';
                    legacy.gameHighs.match5 = 12.34;
                    legacy.gameHighs.memory = 2.8;
                    session = { pairs: [] };
                    exam = { stage: 'vocab' };
                    window._reviewSubTab = 'stats';
                    state.reviewSubTab = 'stats';
                    await applyImportedData(legacy);
                    const legacyResult = {
                        xp: state.xp,
                        lastDay: state.lastDay,
                        match5: state.gameHighs.match5,
                        memory: state.gameHighs.memory,
                        gamesCollapsed: { ...state.gamesCollapsed },
                        session: session === null,
                        exam: exam === null,
                        reviewTab: window._reviewSubTab,
                        savedReviewTab: state.reviewSubTab
                    };
                    const invalid = structuredClone(legacy);
                    invalid.lastDay = '2024-02-30';
                    invalid.streak = 4;
                    invalid.gamesCollapsed = { word: true, speed: 'yes', unexpected: true };
                    invalid.journal = { 1: 123, 2: 'gültig' };
                    invalid.weeks = { 1: { quiz: 'yes', write: true } };
                    invalid.reviewSchedule = { 'broken-key': 7, 'animals2->ねこ': { due: 123, ease: 'bad' } };
                    invalid.examDetails = { A1: 9 };
                    invalid.dailyLog = { '2024-01-01': 4, '2024-01-02': { answers: 5.8, xp: 'bad' } };
                    invalid.writingDone = { w_a1_1: 12 };
                    invalid.journalMeta = { 1: 4 };
                    await applyImportedData(invalid);
                    tab = 'journal';
                    render();
                    const invalidResult = {
                        lastDay: state.lastDay,
                        streak: state.streak,
                        gamesCollapsed: { ...state.gamesCollapsed },
                        journal: { ...state.journal },
                        weeks: structuredClone(state.weeks),
                        reviewSchedule: structuredClone(state.reviewSchedule),
                        examDetails: structuredClone(state.examDetails),
                        dailyLog: structuredClone(state.dailyLog),
                        writingDone: structuredClone(state.writingDone),
                        journalMeta: structuredClone(state.journalMeta),
                        rendered: !!document.querySelector('#entry')
                    };
                    const originalSave = save;
                    let persistenceFailureVisible = false;
                    save = () => Promise.resolve(false);
                    try {
                        await applyImportedData(saved);
                    } catch {
                        persistenceFailureVisible = true;
                    } finally {
                        save = originalSave;
                    }
                    await applyImportedData(saved);
                    tab = savedTab;
                    render();
                    return { legacyResult, invalidResult, persistenceFailureVisible };
                }"""
            )
            check(
                "Backup-Import bleibt abwärtskompatibel und sanitisiert Restore-Daten",
                import_safety["legacyResult"]["xp"] == 321
                and import_safety["legacyResult"]["lastDay"] == "2024-02-29"
                and import_safety["legacyResult"]["match5"] == 12.34
                and import_safety["legacyResult"]["memory"] == 2
                and import_safety["legacyResult"]["gamesCollapsed"] == {}
                and import_safety["legacyResult"]["session"]
                and import_safety["legacyResult"]["exam"]
                and import_safety["legacyResult"]["reviewTab"] == "practice"
                and import_safety["legacyResult"]["savedReviewTab"] == "practice"
                and import_safety["invalidResult"]["lastDay"] == ""
                and import_safety["invalidResult"]["streak"] == 0
                and import_safety["invalidResult"]["gamesCollapsed"] == {"word": True}
                and import_safety["invalidResult"]["journal"] == {"2": "gültig"}
                and import_safety["invalidResult"]["weeks"] == {"1": {"write": True}}
                and import_safety["invalidResult"]["reviewSchedule"] == {}
                and import_safety["invalidResult"]["examDetails"] == {}
                and import_safety["invalidResult"]["dailyLog"]["2024-01-02"] == {"answers": 5, "xp": 0}
                and import_safety["invalidResult"]["writingDone"] == {}
                and import_safety["invalidResult"]["journalMeta"] == {}
                and import_safety["invalidResult"]["rendered"]
                and import_safety["persistenceFailureVisible"],
                str(import_safety),
            )
            xss_guard = page.evaluate(
                """async () => {
                    window.__x = 0;
                    const saved = structuredClone(state);
                    const savedTab = tab;
                    const payloadName = '<img src=x onerror="window.__x=1">';
                    const badId = 'dk_bad" onmouseover="window.__x=2';
                    const sampleKey = itemId(units.find(u => u.id !== 'hira' && u.id !== 'kata'), 0);
                    await applyImportedData({
                        ...saved,
                        customDecks: [
                            { id: badId, name: 'Bad ID Deck', keys: [sampleKey] },
                            { id: 'dk_xss_safe', name: payloadName, keys: [sampleKey] }
                        ],
                        vocabOverrides: {
                            [sampleKey]: { de: '<img src=x onerror="window.__x=3">', en: '<img src=x onerror="window.__x=4">' }
                        },
                        practiceCollapsed: { constructor: true, prototype: true, core: true },
                        moreCollapsed: { constructor: true, learn: true },
                        reviewCollapsed: { prototype: true, journey: true },
                        learnCollapsed: { constructor: true, basics: true }
                    });
                    const badIdRejected = !(state.customDecks || []).some(d => d.id === badId);
                    const safeDeckKept = (state.customDecks || []).some(d => d.id === 'dk_xss_safe');
                    const collapsedSafe =
                        !Object.prototype.hasOwnProperty.call(state.practiceCollapsed, 'constructor')
                        && !Object.prototype.hasOwnProperty.call(state.practiceCollapsed, 'prototype')
                        && state.practiceCollapsed.core === true
                        && !Object.prototype.hasOwnProperty.call(state.moreCollapsed, 'constructor')
                        && !Object.prototype.hasOwnProperty.call(state.reviewCollapsed, 'prototype')
                        && !Object.prototype.hasOwnProperty.call(state.learnCollapsed, 'constructor');

                    tab = 'games';
                    gameState = null;
                    renderGamesHub();
                    const gamesImgs = document.querySelectorAll('#gamePoolBar img').length;
                    const gamesTextSafe = (document.querySelector('#gamePoolBar')?.textContent || '').includes(payloadName);

                    // Attribute escaping in Flashcards even if a malicious ID somehow exists in memory
                    state.customDecks.push({ id: badId, name: payloadName, keys: [sampleKey] });
                    tab = 'flashcards';
                    startFlashcards('mix');
                    const fcImgs = document.querySelectorAll('#view img').length;
                    const fcAttrInjected = document.querySelectorAll('#view [onmouseover]').length;

                    // Audio-Memory matched card escaping for vocabOverrides
                    startAudioMem();
                    gameState.cards[0].jp = '<img src=x onerror="window.__x=5">';
                    gameState.cards[0].de = '<img src=x onerror="window.__x=6">';
                    gameState.cards[0].done = true;
                    renderAudioMem();
                    const amImgs = document.querySelectorAll('#view img').length;
                    const amTextSafe = (document.querySelector('.am-card.ok')?.textContent || '').includes('<img');

                    // NH1 transfer deck import with XSS deck name
                    await applyTransferPayload({ v: 1, m: 'deck', cd: [[payloadName, [sampleKey]]] });
                    stopGames();
                    tab = 'games';
                    renderGamesHub();
                    const nhImgs = document.querySelectorAll('#gamePoolBar img').length;

                    const xssTriggered = window.__x;
                    delete window.__x;
                    await applyImportedData(saved);
                    tab = savedTab;
                    render();
                    return {
                        badIdRejected, safeDeckKept, collapsedSafe,
                        gamesImgs, gamesTextSafe, fcImgs, fcAttrInjected,
                        amImgs, amTextSafe, nhImgs, xssTriggered
                    };
                }"""
            )
            check(
                "Issue #44: XSS-Schutz in Mini-Games, Karteikarten, Audio-Memory & Import-Sanitizing",
                xss_guard["badIdRejected"]
                and xss_guard["safeDeckKept"]
                and xss_guard["collapsedSafe"]
                and xss_guard["gamesImgs"] == 0
                and xss_guard["gamesTextSafe"]
                and xss_guard["fcImgs"] == 0
                and xss_guard["fcAttrInjected"] == 0
                and xss_guard["amImgs"] == 0
                and xss_guard["amTextSafe"]
                and xss_guard["nhImgs"] == 0
                and xss_guard["xssTriggered"] == 0,
                str(xss_guard),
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

        # Heute-Mix & Shortcut '1' & 60: Streak-Schutz-Anzeige auf Startseite
        page.click('nav.nav button[data-tab="home"]')
        home_txt = page.inner_text("#view")
        check("Streak-Schutz auf Startseite sichtbar (60)", "Streak-Schutz" in home_txt)
        page.click('button[data-mix-min="3"]')
        page.wait_for_selector("[data-mix-ans]")
        page.keyboard.press("1")  # 59: Tastatur-Shortcut '1'
        check("Heute-Mix & Shortcut '1' funktionieren (56/59)", page.locator("#mixNext").count() > 0)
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
        reminder_input = page.locator("#icsTime")
        reminder_input.fill("19:00")
        reminder_display_ok = reminder_input.input_value() == "19:00" and reminder_input.get_attribute("type") == "time"
        with page.expect_download() as ics_dl:
            page.click("#icsDownload")
        ics_download = ics_dl.value
        ics_name = ics_download.suggested_filename
        with tempfile.NamedTemporaryFile(suffix=".ics", delete=False) as tmp:
            ics_path = tmp.name
        ics_download.save_as(ics_path)
        try:
            ics_text = Path(ics_path).read_text(encoding="utf-8")
        finally:
            os.unlink(ics_path)
        ics_time_ok = re.search(r"^DTSTART:\d{8}T190000$", ics_text, re.MULTILINE) is not None
        check(
            "Offline-Erinnerung (.ics) Download (60)",
            ics_name == "nihongo-erinnerung.ics" and reminder_display_ok and ics_time_ok,
            f"name={ics_name}, display24h={reminder_display_ok}, time=190000:{ics_time_ok}",
        )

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

        # 66: 60-Sekunden-Blitzrunde (jetzt in Mini-Games -> Tempo & Arcade)
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="games"]')
        page.click("#goBlitz")
        page.click("#bzStart")
        page.wait_for_selector("#bzTime")
        page.locator("[data-bzans]").first.click()
        blitz_ok = page.locator("#bzTime").count() == 1
        check("60s-Blitzrunde startet & zaehlt (66)", blitz_ok)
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
        page.wait_for_timeout(50)
        sc_ok = page.locator('#showCardModal[role="dialog"][aria-modal="true"]').count() == 1
        sc_focus = page.evaluate("() => document.querySelector('#showCardModal').contains(document.activeElement)")
        page.keyboard.press("Escape")
        sc_closed = page.locator("#showCardModal").count() == 0
        sc_returned = page.evaluate("() => document.activeElement && document.activeElement.matches('[data-tshow=\"0\"]')")
        check(
            "Reise-Sprachfuehrer & barrierefreie Zeigekarte (68)",
            sc_ok and sc_focus and sc_closed and sc_returned,
            f"dialog={sc_ok}, initialFocus={sc_focus}, escape={sc_closed}, focusReturn={sc_returned}",
        )

        # 69 & 70: 12-Wochen-Heatmap & Schwächen-Radar
        page.click('nav.nav button[data-tab="review"]')
        radar_ok = page.locator("#focusWeakBtn").count() == 1
        page.click('button[data-review-tab="stats"]')
        hm_cells = page.locator(".hm-cell").count()
        page.click('button[data-review-tab="practice"]')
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
            ui_state["theme"] == "matcha"
            and ui_state["hc"]
            and bool(idb_ui)
            and idb_ui.get("colorTheme") == "matcha"
            and sw_cnt >= 9
            and page.locator('[data-pick-theme="matcha"]').count() == 1
            and page.locator('[data-pick-theme="momiji"]').count() == 1
            and momiji_ok,
            f"{ui_state}, swatches={sw_cnt}, momiji={momiji_ok}",
        )
        # Wieder auf Standard zurücksetzen für sauberen Offline-Test
        page.select_option("#colorTheme", "sakura")
        page.select_option("#fontScale", "1")
        page.uncheck("#highContrast")

        # App-Icon-Auswahl (Pastell-Rosa #f6bfca, statisches Preset-Manifest & Apple-Icon, Custom-HEX-Hinweis & PNG-Download)
        page.click('[data-pick-icon="pastelPink"]')
        page.wait_for_timeout(200)
        ic_info = page.evaluate(
            """() => ({
                hasHdrSvg: !!document.querySelector('header .logo svg'),
                fav: (document.querySelector('link[rel="icon"]') || {}).getAttribute ? document.querySelector('link[rel="icon"]').getAttribute('href') : '',
                apple: (document.querySelector('link[rel="apple-touch-icon"]') || {}).getAttribute ? document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href') : '',
                manifest: (document.querySelector('link[rel="manifest"]') || {}).getAttribute ? document.querySelector('link[rel="manifest"]').getAttribute('href') : '',
                overflow: document.documentElement.scrollWidth - window.innerWidth
            })"""
        )
        idb_ic = read_idb_state(page)
        with page.expect_download() as ic_dl:
            page.click("#downloadAppIcon")
        ic_dl_name = ic_dl.value.suggested_filename
        check(
            "App-Icon-Picker (Pastell-Rosa #f6bfca, statisches Manifest, iOS-Icon & PNG-Download)",
            ic_info["hasHdrSvg"]
            and "f6bfca" in (ic_info["fav"] or "").lower()
            and ic_info["apple"] == "./icons/icon-pastelPink-180.png"
            and ic_info["manifest"] == "./icons/manifest-pastelPink.webmanifest"
            and ic_info["overflow"] <= 1
            and bool(idb_ic)
            and idb_ic.get("appIcon") == "pastelPink"
            and ic_dl_name.endswith(".png"),
            f"svg={ic_info['hasHdrSvg']}, apple={ic_info['apple']}, manifest={ic_info['manifest']}, overflow={ic_info['overflow']}px, dl={ic_dl_name}",
        )
        page.click('[data-pick-icon="custom"]')
        page.wait_for_timeout(150)
        custom_info = page.evaluate(
            """() => ({
                hintVisible: !!document.querySelector('#appIconCustomHint') && getComputedStyle(document.querySelector('#appIconCustomHint')).display !== 'none',
                apple: (document.querySelector('link[rel="apple-touch-icon"]') || {}).getAttribute ? document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href') : '',
                manifest: (document.querySelector('link[rel="manifest"]') || {}).getAttribute ? document.querySelector('link[rel="manifest"]').getAttribute('href') : ''
            })"""
        )
        check(
            "App-Icon-Picker Custom-HEX (Hinweis sichtbar & Fallback auf Data-PNG/Default-Manifest)",
            custom_info["hintVisible"]
            and (custom_info["apple"] or "").startswith("data:image/png;base64,")
            and custom_info["manifest"] == "./manifest.webmanifest",
            f"hintVisible={custom_info['hintVisible']}, manifest={custom_info['manifest']}",
        )
        page.click('[data-pick-icon="default"]')
        page.wait_for_timeout(150)

        # 72: Druckbarer Lernbericht (im Üben-Tab -> Statistik & Reise)
        page.click('nav.nav button[data-tab="review"]')
        page.click('button[data-review-tab="stats"]')
        page.click("#openReport")
        check("Druckbarer Lernbericht oeffnet (72)", page.locator("#printReportBtn").count() == 1)

        # --- Stufe 15 E2E-Tests (Punkte 97–104) ---
        print("\n--- Stufe 15 E2E-Tests (97-104) ---", flush=True)

        # 101: Wort des Tages auf der Startseite (im Kompakt-Modus aufklappen)
        page.click('nav.nav button[data-tab="home"]')
        if page.locator("#homeExtraDetails").count() and not page.locator("#homeExtraDetails").evaluate("el => el.open"):
            page.click("#homeExtraDetails > summary")
        wotd_ok = page.locator("#wotdCard").count() == 1 and page.locator("#wotdBm").count() == 1
        if wotd_ok:
            before_bm = page.locator("#wotdBm").get_attribute("aria-pressed")
            page.click("#wotdBm")
            after_bm = page.locator("#wotdBm").get_attribute("aria-pressed")
            wotd_ok = before_bm != after_bm
        check("Wort des Tages & 1-Tipp Merken (101)", wotd_ok)

        # 97: Klassischer Karteikarten-Modus (Flip & SRS im Üben-Tab)
        page.click('nav.nav button[data-tab="review"]')
        page.click('button[data-review-tab="practice"]')
        page.click("#reviewCardsStart")
        page.wait_for_selector("#fcCard")
        page.click("#fcFlip")
        flipped_ok = page.locator("#fcCard.flipped").count() == 1
        quality_controls_ok = all(page.locator(f"#fc{quality}").count() == 1 for quality in ("Again", "Hard", "Good", "Easy"))
        page.click("#fcGood")
        check(
            "Karteikarten Flip & vier SRS-Bewertungen (97)",
            flipped_ok and quality_controls_ok and page.locator("#fcCard").count() == 1,
        )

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

        exam_safety = page.evaluate(
            """() => {
                const savedState = structuredClone(state);
                const savedExam = exam;
                const task = { minSentences: 3, minChars: 25, targetParticles: ['は', 'が'] };
                const repeatedWriting = evaluateJapaneseWriting('わたしは学生です。'.repeat(4), task);
                const fillerWriting = evaluateJapaneseWriting('あ'.repeat(80) + '。', task);
                const normalWriting = evaluateJapaneseWriting(
                    'わたしはまりです。とうきょうからきました。しゅみはおんがくです。',
                    task
                );
                const makeExam = () => ({
                    plan: examPlans[0], stage: 'vocab', vocabQs: [], listenQs: [], readQs: [],
                    vocabScore: 0, listenScore: 0, readScore: 0, wrongUnits: {}
                });
                let timeoutResult, bestResult;
                try {
                    state.examWriting = { ...(state.examWriting || {}), A1: 'わたしはまりです。とうきょうからきました。しゅみはおんがくです。' };
                    state.examResults = { ...(state.examResults || {}) };
                    state.examDetails = { ...(state.examDetails || {}) };
                    delete state.examResults.A1;
                    delete state.examDetails.A1;
                    exam = makeExam();
                    finishExam(true);
                    timeoutResult = {
                        writingCleared: state.examWriting.A1 === '',
                        writeScore: state.examDetails.A1.writeScore,
                        timedOut: state.examDetails.A1.timedOut
                    };

                    state.examResults.A1 = 90;
                    state.examDetails.A1 = { ...state.examDetails.A1, pct: 90, writeScore: 88 };
                    exam = makeExam();
                    finishExam(false);
                    bestResult = {
                        score: state.examResults.A1,
                        detailScore: state.examDetails.A1.pct,
                        writeScore: state.examDetails.A1.writeScore
                    };
                } finally {
                    stopExamTimer();
                    state = savedState;
                    exam = savedExam;
                    save();
                    if (exam) renderExam();
                    else renderExams();
                }
                return { timeoutResult, bestResult, repeatedScore: repeatedWriting.score,
                    fillerScore: fillerWriting.score, normalScore: normalWriting.score };
            }"""
        )
        check(
            "Issue 7: Timeout verwirft alte Schreibantwort; schlechtere Wiederholung erhält den Bestwert",
            exam_safety["timeoutResult"] == {"writingCleared": True, "writeScore": 0, "timedOut": True}
            and exam_safety["bestResult"] == {"score": 90, "detailScore": 90, "writeScore": 88},
            str(exam_safety),
        )
        check(
            "Issue 7: Wiederholungen und Fülltext erhalten keine gute Schreibwertung",
            exam_safety["repeatedScore"] <= 50
            and exam_safety["fillerScore"] <= 50
            and exam_safety["normalScore"] >= 70,
            str(exam_safety),
        )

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
        if page.locator('details[data-drill-ref="pitch"]').count() and not page.locator('details[data-drill-ref="pitch"]').evaluate("d => d.open"):
            page.click('details[data-drill-ref="pitch"] > summary')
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
        sent_ok = tok_count >= 2 and rm_ok and page.locator("[data-sentence-rm]").count() == 0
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
        page.click("#langToggle")
        en_game_copy = page.evaluate(
            """() => {
                const expected = {
                    goFall: ["ui.game.fall.title", "ui.game.fall.desc"],
                    goTf: ["ui.game.tf.title", "ui.game.tf.desc"],
                    goSnake: ["ui.game.snake.title", "ui.game.snake.desc"],
                    goLadder: ["ui.game.ladder.title", "ui.game.ladder.desc"]
                };
                return Object.entries(expected).every(([id, keys]) => {
                    const text = document.querySelector(`#${id}`)?.innerText || "";
                    return keys.every(key => text.includes(tr(key)));
                });
            }"""
        )
        check("Mini-Games Hub ist im EN-Modus vollständig lokalisiert", en_game_copy)
        page.click("#langToggle")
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

        # Stufe 19: 8 weitere Offline-Mini-Games (insgesamt 19)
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
        run_control_audit(page, "Kana-Suchsel 8x8 (390x844)")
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
        all_game_states = [
            blitz_ok,
            shiri_ok,
            mem_ok,
            fall_ok,
            tf_ok,
            m5_cnt == 10 and m5_sel,
            sak_ok,
            ana_ok,
            wd_ok,
            sn_cells == 81 and sn_diff <= 1.5 and sn_paused and sn_sw <= 1,
            scb_cells == 49 and scb_diff <= 1.5 and scb_tiles == 7 and scb_hint_ok
                and scb_staged == 1 and scb_cleared == 0 and scb_sw <= 1,
            su_cells == 64 and su_diff <= 1.5 and su_sw <= 1,
            wb_cnt == 7 and wb_sw <= 1,
            cn_cnt == 16 and cn_sw <= 1,
            cr_cnt == 36 and cr_diff <= 1.5 and cr_sw <= 1,
            sush_ok and sush_sw <= 1,
            bm_cnt == 6 and bm_fill and bm_sw <= 1,
            am_cnt == 12 and am_flip and am_sw <= 1,
            ld_cnt == 2 and ld_sw <= 1,
        ]
        check(
            "Alle 19 Mini-Games erreichen per sichtbarem Klick einen gültigen Zustand",
            len(all_game_states) == 19 and all(all_game_states),
            f"games={sum(all_game_states)}/19",
        )

        # Stufe 20: Fakt des Tages & Saisonale Effekte
        page.click('nav.nav button[data-tab="home"]')
        if page.locator("#homeExtraDetails").count() and not page.locator("#homeExtraDetails").evaluate("el => el.open"):
            page.click("#homeExtraDetails > summary")
        page.wait_for_selector("#factOfDayCard")
        fact_total = page.evaluate("() => VOCAB_FACTS.length")
        fact_before = page.inner_text("#factOfDayCard")
        fact_has_total = f"/{fact_total}" in fact_before
        page.click("#factNext")
        fact_after = page.inner_text("#factOfDayCard")
        fact_sw = overflow_px()
        check(
            "Fakt des Tages (Startseite, dynamische Anzahl & Blaettern)",
            fact_total > 0 and fact_has_total and fact_before != fact_after and fact_sw <= 1,
            f"total={fact_total}, hasTotal={fact_has_total}, changed={fact_before != fact_after}, overflow={fact_sw}px",
        )

        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="settings"]')
        page.click('[data-go-tab="settings"]')
        page.wait_for_selector("#seasonFx")
        fx_rare_before = page.evaluate("() => state.rareSeasonId")
        page.select_option("#seasonFx", "spring")
        page.wait_for_timeout(150)
        fx_manual_cls = page.locator("#seasonBg").get_attribute("class") or ""
        fx_manual_resolved = page.evaluate("() => resolveSeason()")
        fx_idb = read_idb_state(page).get("seasonFx")
        page.select_option("#seasonFx", "off")
        page.wait_for_timeout(100)
        fx_off_cnt = page.locator("#seasonBg .s-pt").count()
        page.select_option("#seasonFx", "auto")
        page.wait_for_timeout(100)
        fx_auto_resolved = page.evaluate("() => resolveSeason()")
        fx_sw = overflow_px()
        check(
            "Saisonale Effekte bewahren Tages-Rare bei manueller Wahl",
            fx_rare_before == "lanterns"
            and fx_manual_cls == "s-lanterns"
            and fx_manual_resolved == fx_rare_before
            and fx_idb == "spring"
            and fx_off_cnt == 0
            and fx_auto_resolved == fx_rare_before
            and fx_sw <= 1,
            f"rare={fx_rare_before}, manual={fx_manual_cls}/{fx_manual_resolved}, off={fx_off_cnt}, auto={fx_auto_resolved}, idb={fx_idb}, overflow={fx_sw}px",
        )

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
        page.click('button[data-review-tab="stats"]')
        rev_txt = page.inner_text("#view")
        secret_badge_ok = "Geheimnisse" in rev_txt
        page.click('button[data-review-tab="practice"]')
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
        page.wait_for_selector("#vocabEditModal", state="detached")
        dict_after_edit = page.inner_text("#view")
        ov_idb_1 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.reload(wait_until="domcontentloaded")
        page.wait_for_function("() => typeof persistenceReady !== 'undefined' && persistenceReady")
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
        page.wait_for_selector("#vocabEditModal", state="detached")
        ov_txt_2 = page.inner_text("#view")
        ov_idb_2 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.click('[data-ov-del="0"]')
        page.wait_for_selector('[data-ov-del="0"]', state="detached")
        ov_idb_3 = (read_idb_state(page) or {}).get("vocabOverrides") or {}
        page.click('nav.nav button[data-tab="more"]')
        page.wait_for_selector('[data-go-tab="dict"]')
        page.click('[data-go-tab="dict"]')
        page.wait_for_selector("#dictSearch")
        page.fill("#dictSearch", "ねこ")
        page.wait_for_timeout(100)
        dict_after_del = page.inner_text("#view")
        ov1_des = [(v or {}).get("de") for v in ov_idb_1.values()]
        ov2_des = [(v or {}).get("de") for v in ov_idb_2.values()]
        check(
            "Vokabel-Uebersetzung korrigieren, verwalten & loeschen (Stufe 21)",
            "Hauskatze (Test)" in dict_after_edit
            and "Hauskatze (Test)" in ov1_des
            and "Hauskatze (Test)" in ov_txt_1
            and "Katze" in ov_txt_1
            and "Stubentiger" in ov_txt_2
            and "Stubentiger" in ov2_des
            and len(ov_idb_3) == 0
            and "Stubentiger" not in dict_after_del
            and "Katze" in dict_after_del
            and ov_sw <= 1,
            f"ov1={len(ov_idb_1)}({ov1_des}), ov2={len(ov_idb_2)}({ov2_des}), ov3={len(ov_idb_3)}, "
            f"dictEdit={'Hauskatze (Test)' in dict_after_edit}, ov1Txt={'Hauskatze (Test)' in ov_txt_1 and 'Katze' in ov_txt_1}, "
            f"ov2Txt={'Stubentiger' in ov_txt_2}, dictDel={'Stubentiger' not in dict_after_del and 'Katze' in dict_after_del}, "
            f"overflow={ov_sw}px",
        )

        # Visuelles App-Tutorial (10 Kapitel)
        page.click('nav.nav button[data-tab="home"]')
        page.evaluate("() => { _devHolidayId='none'; state.setupHintDismissed=true; state.installDismissed=true; state.tutorialSeen=false; tab='home'; render(); }")
        page.wait_for_selector("#tutorialBanner")
        tut_entry_ok = page.locator("#openTutorial").count() == 1 and page.locator("#startTutorialBtn").count() == 1
        page.click("#startTutorialBtn")
        page.wait_for_selector("#tutorialModal .tut-visual svg")
        page.wait_for_timeout(50)
        tut_initial_focus = page.evaluate("() => !!document.querySelector('#tutorialModal').contains(document.activeElement)")
        for _ in range(18):
            page.keyboard.press("Tab")
        tut_focus_trapped = page.evaluate("() => !!document.querySelector('#tutorialModal').contains(document.activeElement)")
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
        page.wait_for_timeout(50)
        for _ in range(18):
            page.keyboard.press("Tab")
        tut_reopen_focus_trapped = page.evaluate("() => !!document.querySelector('#tutorialModal').contains(document.activeElement)")
        page.click("#tutClose")
        tut_focus_returned = page.evaluate("() => document.activeElement && document.activeElement.id === 'openTutorial'")
        check(
            "Visuelle App-Tour (10 Kapitel, SVG, Tipps & IndexedDB)",
            tut_entry_ok and tut_dots == 10 and tut_points >= 3 and tut_tip == 1 and tut_sw <= 1 and tut_closed and tut_saved and tut_reopen and tut_initial_focus and tut_focus_trapped and tut_reopen_focus_trapped and tut_focus_returned,
            f"dots={tut_dots}, points={tut_points}, overflow={tut_sw}px, saved={tut_saved}, focus={tut_initial_focus}/{tut_focus_trapped}/{tut_focus_returned}",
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
        doc_title_en = page.title()
        nav_label_en = page.get_attribute("nav.nav", "aria-label")
        if page.locator("#homeExtraDetails").count() and not page.locator("#homeExtraDetails").evaluate("el => el.open"):
            page.click("#homeExtraDetails > summary")
        fact_txt_en = page.inner_text("#factOfDayCard")
        en_home_sw = overflow_px()
        page.click('nav.nav button[data-tab="practice"]')
        page.click('button[data-go-tab="reading"]')
        page.wait_for_selector("[data-story]")
        page.locator("[data-story]").first.click()
        page.click("#toggleVocab")
        page.click("#toggleAnalysis")
        en_reading_help = page.inner_text("#view")
        page.click('nav.nav button[data-tab="review"]')
        page.click('button[data-review-tab="practice"]')
        page.wait_for_selector("#reviewCardsStart")
        page.click("#reviewCardsStart")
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
        run_control_audit(page, "Einstellungen (EN, 390x844)")
        page.click("#langToggle")
        page.wait_for_timeout(80)
        check(
            "Englisch-Support & On-the-fly DE/EN-Schalter (Stufe 22)",
            lt_before == "DE"
            and lt_after == "EN"
            and html_lang == "en"
            and doc_title_en == "Nihongo – Learn Japanese"
            and nav_label_en == "Main navigation"
            and "Home" in nav_txt_en
            and "Learn" in nav_txt_en
            and "Practice" in nav_txt_en
            and "Review" in nav_txt_en
            and "More" in nav_txt_en
            and "Fact of the Day" in fact_txt_en
            and "Japanese" in en_reading_help
            and "Polite copula" in en_reading_help
            and "Höfliche Kopula" not in en_reading_help
            and "Japanisch" not in en_reading_help
            and fc_jp_before == fc_jp_de == fc_jp_en
            and tut_title_en == "Home & Daily Routine"
            and ui_lang_opts == ["de", "en"]
            and idb_lang == "en"
            and en_home_sw <= 1,
            f"lang={html_lang}, title={doc_title_en}, nav={nav_label_en}, fc_same={fc_jp_before == fc_jp_en}, tut={tut_title_en}, opts={ui_lang_opts}, overflow={en_home_sw}px",
        )

        # Stufe 23: EN-Vokabeln & Themen 100% Abdeckung
        cov = page.evaluate(
            """() => {
                const eu = window.NIHONGO_EN_UNITS || {};
                const ev = window.NIHONGO_EN_VOCAB || {};
                const nonKana = units.filter(u => u.id !== 'hira' && u.id !== 'kata')
                    .reduce((n, u) => n + u.items.length, 0);
                let missing = 0;
                for (const u of units) {
                    if (u.id === 'hira' || u.id === 'kata') continue;
                    u.items.forEach((x, i) => {
                        const f = typeof factByJp === 'function' && factByJp(x[0]);
                        if (!ev[itemId(u, i)] && !ev[x[0]] && !(f && f[3])) missing++;
                    });
                }
                return {
                    uCount: Object.keys(eu).length,
                    uTotal: units.length,
                    vCount: Object.keys(ev).length,
                    nonKana,
                    missing,
                    neko: ev['ねこ'] || ''
                };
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
            cov["uCount"] == cov["uTotal"]
            and cov["missing"] == 0
            and "cat" in cov["neko"].lower()
            and "ねこ" in dict_en_txt
            and "Basics & Language" in learn_en_txt,
            f"units={cov['uCount']}/{cov['uTotal']}, vocab={cov['vCount']}, missing={cov['missing']}, neko={cov['neko']}",
        )

        # Stufe 24: EN-Grammatik, Szenarien & Dialoge 100% Abdeckung
        c1 = page.evaluate(
            """() => ({
                g: (window.NIHONGO_EN_GRAMMAR || []).length,
                gTot: grammarNotes.length,
                s: Object.keys(window.NIHONGO_EN_SCENARIOS || {}).length,
                sTot: MINI_SCENARIOS.length,
                d: (window.NIHONGO_EN_DIALOGUES || []).length,
                dTot: conversations.length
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
            c1["g"] == c1["gTot"] and c1["s"] == c1["sTot"] and c1["d"] == c1["dTot"]
            and "Everyday Mini-Scenarios" in scn_en_txt
            and "Dialogue Practice" in dlg_en_txt
            and "Grammar Guide" in grm_en_txt,
            f"g={c1['g']}/{c1['gTot']}, s={c1['s']}/{c1['sTot']}, d={c1['d']}/{c1['dTot']}",
        )

        # Stufe 25: EN-Lesetexte, Schreibstudio & Hoertests 100% Abdeckung
        c2 = page.evaluate(
            """() => ({
                st: (window.NIHONGO_EN_STORIES || []).length,
                stTot: stories.length,
                wr: Object.keys(window.NIHONGO_EN_WRITING || {}).length,
                wrTot: writingTasks.length,
                li: Object.keys(window.NIHONGO_EN_LISTENING || {}).length,
                liTot: listeningTasks.length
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
            c2["st"] == c2["stTot"] and c2["wr"] == c2["wrTot"] and c2["li"] == c2["liTot"]
            and "Reading Practice" in read_en_list
            and "Mari" in read_en_story
            and "Writing Studio" in wr_en_txt
            and "Listen to the short clip" in lc_en_txt,
            f"st={c2['st']}/{c2['stTot']}, wr={c2['wr']}/{c2['wrTot']}, li={c2['li']}/{c2['liTot']}",
        )

        # EN-UI Vollstaendigkeit (5 nachgezogene UI-Bloecke)
        page.click("#langToggle")  # switch to EN
        page.wait_for_timeout(80)
        page.click('nav.nav button[data-tab="practice"]')
        en_pr = page.inner_text("#view")
        page.click('nav.nav button[data-tab="review"]')
        page.click('button[data-review-tab="practice"]')
        en_rv = page.inner_text("#view")
        page.click('button[data-review-tab="stats"]')
        en_rv += "\n" + page.inner_text("#view")
        page.click('button[data-review-tab="practice"]')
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
            "Practice Hub" in en_pr and "Special Drills" in en_pr and "Praxis-Hub" not in en_pr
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
        # Issue #40: Alle 7 App-Icon-Presets (Manifeste + 180/192/512 PNGs) offline aus dem SW-Cache pruefen
        offline_icons = page.evaluate(
            """async () => {
                const presets = ['lavender', 'matcha', 'midnight', 'pastelPink', 'peach', 'sakura', 'sky'];
                const failed = [];
                for (const id of presets) {
                    const urls = [
                        `./icons/manifest-${id}.webmanifest`,
                        `./icons/icon-${id}-180.png`,
                        `./icons/icon-${id}-192.png`,
                        `./icons/icon-${id}-512.png`,
                    ];
                    for (const u of urls) {
                        const r = await fetch(u);
                        if (!r.ok || r.status !== 200) failed.push(`${u}:${r.status}`);
                    }
                }
                return { total: presets.length * 4, failed };
            }"""
        )
        check(
            "Issue #40: Alle 28 Preset-Icons & -Manifeste sind offline aus dem SW-Cache ladbar",
            offline_icons["total"] == 28 and not offline_icons["failed"],
            str(offline_icons),
        )
        context.set_offline(False)

        # --- Fehlerfreiheit ---
        check("0 Konsolenfehler (console.error)", len(console_errors) == 0, str(console_errors[:3]) if console_errors else "0")
        check("0 unbehandelte JS-Fehler (pageerror)", len(page_errors) == 0, str(page_errors[:3]) if page_errors else "0")

        # --- Issue #34: Offline-Miss für Nicht-Navigation liefert sauber 503 statt TypeError ---
        context.set_offline(True)
        pe_before = len(page_errors)
        offline_miss = page.evaluate(
            """async () => {
                const res = await fetch('./nonexistent-offline-probe-34.txt');
                return { status: res.status, ok: res.ok };
            }"""
        )
        context.set_offline(False)
        check(
            "Issue #34: Offline-Miss für Nicht-Navigation liefert sauber 503 statt TypeError",
            offline_miss.get("status") == 503 and offline_miss.get("ok") is False and len(page_errors) == pe_before,
            str(offline_miss),
        )

        # --- Google Pixel 10 Viewport (412x915) ---
        page.set_viewport_size({"width": 412, "height": 915})
        px_overflows = []
        for tab_name in ["home", "learn", "practice", "review", "more"]:
            page.click(f'nav.nav button[data-tab="{tab_name}"]')
            sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if sw > 1:
                px_overflows.append(f"{tab_name}:{sw}px")
        check("Google Pixel 10 Viewport (412x915) ohne Overflow", not px_overflows, str(px_overflows) if px_overflows else "0px")
        page.click('nav.nav button[data-tab="practice"]')
        pixel_toolbar = page.evaluate(
            """() => {
                const input = document.querySelector('#practiceFilter').getBoundingClientRect();
                const button = document.querySelector('#practiceToggleAll').getBoundingClientRect();
                return {width: input.width, overlap: input.right > button.left + 1};
            }"""
        )
        check(
            "Filter-Toolbar bei 412 px lesbar und nicht abgeschnitten",
            pixel_toolbar["width"] >= 200 and not pixel_toolbar["overlap"],
            str(pixel_toolbar),
        )

        # --- Issue #45: Tutorial-Dots, Solo-Scrabble & Kana-Suchsel ohne Card-/Modal-Overflow ---
        layout_45 = {}
        for vp_name, vp_w, vp_h in [
            ("iphone_se_375", 375, 667),
            ("iphone_390", 390, 844),
            ("pixel10_412", 412, 915),
            ("desktop_1440", 1440, 900),
        ]:
            page.set_viewport_size({"width": vp_w, "height": vp_h})
            page.evaluate("() => { stopGames(); tab='home'; render(); openTutorial(0); }")
            page.wait_for_selector(".tut-card .tut-dot")
            tut_check = page.evaluate("""() => {
                const card = document.querySelector('.tut-card');
                const cr = card.getBoundingClientRect();
                const dots = [...card.querySelectorAll('.tut-dot')].map(d => d.getBoundingClientRect());
                return {
                    count: dots.length,
                    minDim: Math.round(Math.min(...dots.flatMap(r => [r.width, r.height]))),
                    fitsCard: dots.every(r => r.left >= cr.left - 1 && r.right <= cr.right + 1),
                    cardOverflow: card.scrollWidth - card.clientWidth,
                    docOverflow: document.documentElement.scrollWidth - window.innerWidth
                };
            }""")
            page.click("#tutClose")

            page.evaluate("() => { startScrabble(); }")
            page.wait_for_selector("#scbBoard .scb-cell")
            scb_check = page.evaluate("""() => {
                const card = document.querySelector('#scbBoard').closest('.card');
                const cr = card.getBoundingClientRect();
                const board = document.querySelector('#scbBoard').getBoundingClientRect();
                const rack = document.querySelector('#scbRack').getBoundingClientRect();
                const cells = [...document.querySelectorAll('#scbBoard .scb-cell')].map(el => el.getBoundingClientRect());
                return {
                    boardFits: board.left >= cr.left - 1 && board.right <= cr.right + 1,
                    rackFits: rack.left >= cr.left - 1 && rack.right <= cr.right + 1,
                    minCell: Math.round(Math.min(...cells.flatMap(r => [r.width, r.height]))),
                    cardOverflow: card.scrollWidth - card.clientWidth,
                    docOverflow: document.documentElement.scrollWidth - window.innerWidth
                };
            }""")

            page.evaluate("() => { startSuchsel(); }")
            page.wait_for_selector(".su-grid .su-cell")
            su_check = page.evaluate("""() => {
                const card = document.querySelector('.su-grid').closest('.card');
                const cr = card.getBoundingClientRect();
                const grid = document.querySelector('.su-grid').getBoundingClientRect();
                const cells = [...document.querySelectorAll('.su-grid .su-cell')].map(el => el.getBoundingClientRect());
                return {
                    gridFits: grid.left >= cr.left - 1 && grid.right <= cr.right + 1,
                    cellsFit: cells.every(r => r.left >= cr.left - 1 && r.right <= cr.right + 1),
                    minCell: Math.round(Math.min(...cells.flatMap(r => [r.width, r.height]))),
                    cardOverflow: card.scrollWidth - card.clientWidth,
                    docOverflow: document.documentElement.scrollWidth - window.innerWidth
                };
            }""")
            page.evaluate("() => { stopGames(); tab='home'; render(); }")
            layout_45[vp_name] = {"tut": tut_check, "scb": scb_check, "su": su_check}

        check(
            "Issue #45: Tutorial-Dots, Solo-Scrabble & Kana-Suchsel passen ohne Overflow auf 375/390/412/1440 px",
            all(
                v["tut"]["count"] >= 10
                and v["tut"]["minDim"] >= 24
                and v["tut"]["fitsCard"]
                and v["tut"]["cardOverflow"] <= 1
                and v["tut"]["docOverflow"] <= 1
                and v["scb"]["boardFits"]
                and v["scb"]["rackFits"]
                and v["scb"]["minCell"] >= 34
                and v["scb"]["cardOverflow"] <= 1
                and v["scb"]["docOverflow"] <= 1
                and v["su"]["gridFits"]
                and v["su"]["cellsFit"]
                and v["su"]["minCell"] >= 34
                and v["su"]["cardOverflow"] <= 1
                and v["su"]["docOverflow"] <= 1
                for v in layout_45.values()
            ),
            str(layout_45),
        )

        # --- Issue #48: Zählwort-Filter, ??-Platzhalter, Falling-Words-Crash, Speech-Check-Leak, Scrabble-Swap ---
        bug48 = page.evaluate(
            """() => {
                const savedLevels = structuredClone(state.enabledLevels);
                const savedPool = state.gamePool;
                const savedTab = tab;

                // 1. Zählwort-Filter liefert echte Aufgaben statt 0
                drillState = null;
                tab = 'drills';
                renderDrillsHub();
                const counterBtn = document.querySelector('[data-ccat="Zählwort"]');
                let counterItems = 0;
                if (counterBtn) {
                    counterBtn.click();
                    counterItems = drillState ? drillState.items.length : 0;
                }
                drillState = null;

                // 2. Kein "??" im Mini-Games-Suchfeld (DE & EN)
                const gamesPhDe = window.NIHONGO_I18N_DE['ui.bc0338c363ea'] || '';
                const gamesPhEn = window.NIHONGO_I18N_EN['ui.bc0338c363ea'] || '';

                // 3. Falling Words crasht nicht bei deaktiviertem A1 & A2
                state.enabledLevels = { A1: false, A2: false, B1: true, B2: true };
                state.gamePool = 'all';
                let fallOk = false;
                try {
                    startFallGame();
                    fallOk = !!(gameState && gameState.kind === 'fall' && gameState.target && gameState.chips.length >= 1);
                } finally {
                    stopGames();
                    state.enabledLevels = savedLevels;
                    state.gamePool = savedPool;
                }

                // 4. Solo-Scrabble Tauschen behält gelegte Steine (Gesamtsteinzahl konstant)
                startScrabble();
                const totalBefore = gameState.bag.length + gameState.rack.filter(Boolean).length;
                const keptTile = gameState.rack[0];
                gameState.placed.push({ r: 3, c: 3, ch: keptTile, ri: 0 });
                renderScrabble();
                document.querySelector('#scbSwap').click();
                const totalAfter = gameState.bag.length + gameState.rack.filter(Boolean).length;
                const keptStillInRack = gameState.rack.includes(keptTile);
                stopGames();

                // 5. Speech-Check registriert activeRec, stoppt bei Tab-Wechsel & überschreibt keinen fremden Tab
                const ownSR = Object.getOwnPropertyDescriptor(window, 'SpeechRecognition');
                let startedRec = null, stoppedCount = 0;
                function FakeLocalRec() {
                    this.processLocally = false;
                    this.start = () => { startedRec = this; };
                    this.stop = () => { stoppedCount += 1; };
                    this.abort = () => { stoppedCount += 1; };
                }
                FakeLocalRec.prototype.processLocally = false;
                let micLeakSafe = false;
                try {
                    Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: FakeLocalRec });
                    speechCheckState = null;
                    tab = 'speechCheck';
                    renderSpeechCheck();
                    document.querySelector('#scMicBtn').click();
                    const activeAssigned = activeRec === startedRec && startedRec !== null;
                    // Navigiere weg und feuere verspäteten onresult
                    stopMic();
                    tab = 'home';
                    render();
                    const homeBefore = document.querySelector('#view .hero') !== null;
                    if (startedRec && startedRec.onresult) {
                        startedRec.onresult({ results: [[{ transcript: 'テスト' }]] });
                    }
                    const homeStillIntact = document.querySelector('#view .hero') !== null && !document.querySelector('#scMicBtn');
                    micLeakSafe = activeAssigned && stoppedCount >= 1 && homeBefore && homeStillIntact;
                } finally {
                    if (ownSR) Object.defineProperty(window, 'SpeechRecognition', ownSR);
                    else delete window.SpeechRecognition;
                    stopMic();
                    speechCheckState = null;
                    tab = savedTab;
                    render();
                }

                return {
                    counterBtnFound: !!counterBtn,
                    counterItems,
                    gamesPhOk: !gamesPhDe.includes('??') && !gamesPhEn.includes('??') && gamesPhDe.startsWith('🔍') && gamesPhEn.startsWith('🔍'),
                    fallOk,
                    scrabbleTotalSame: totalBefore === totalAfter && keptStillInRack,
                    totalBefore,
                    totalAfter,
                    micLeakSafe
                };
            }"""
        )
        check(
            "Issue #48: Zählwort-Filter, ??-Platzhalter, Falling-Words-Fallback, Scrabble-Swap & Speech-Check-Lifecycle",
            bug48["counterBtnFound"]
            and bug48["counterItems"] > 0
            and bug48["gamesPhOk"]
            and bug48["fallOk"]
            and bug48["scrabbleTotalSame"]
            and bug48["micLeakSafe"],
            str(bug48),
        )

        # --- Issue #30: EN-Runtime-Leaks (Drills, Pitch H-L, Keigo-Tabelle, Vokabel-Editor & Memory lang) ---
        en30 = page.evaluate(
            """() => {
                const savedLang = state.uiLang;
                const savedTab = tab;
                const savedOv = structuredClone(state.vocabOverrides || {});
                state.uiLang = 'en';
                syncStaticChromeLang();

                // 1. Partikel-Drill Ergebnis-Titel auf EN
                tab = 'drills';
                startParticleDrill();
                drillState.pos = drillState.items.length;
                renderDrillsHub();
                const particleResultText = document.querySelector('#view')?.innerText || '';

                // 2. Pitch-Drill Notation (H-L/L-H statt H-T) & Ergebnis-Titel auf EN
                startPitchDrill();
                const pitchPromptText = document.querySelector('#view')?.innerText || '';
                drillState.pos = drillState.items.length;
                renderDrillsHub();
                const pitchResultText = document.querySelector('#view')?.innerText || '';

                // 3. Keigo-Referenztabelle im EN-Modus übersetzt
                drillState = null;
                renderDrillsHub();
                const keigoDetails = document.querySelector('details[data-drill-ref="keigo"]');
                if (keigoDetails) keigoDetails.open = true;
                const keigoText = keigoDetails ? keigoDetails.innerText : '';

                // 4. Vokabel-Editor & Overrides zeigen EN Original/Primär
                const sampleUnit = units.find(u => u.id === 'words' || (u.id !== 'hira' && u.id !== 'kata'));
                const sampleKey = itemId(sampleUnit, 0);
                const sampleEn = (window.NIHONGO_EN_VOCAB && (window.NIHONGO_EN_VOCAB[sampleKey] || window.NIHONGO_EN_VOCAB[sampleUnit.items[0][0]])) || '';
                openVocabEditModal(sampleKey);
                const modalText = document.querySelector('#vocabEditModal')?.innerText || '';
                const veClose = document.querySelector('#veClose');
                if (veClose) veClose.click();
                setVocabOverride(sampleKey, 'Haus-DE', 'House-EN', '');
                tab = 'overrides';
                renderOverrides();
                const ovText = document.querySelector('#view')?.innerText || '';

                // 5. Memory setzt lang="en" im EN-Modus
                startMemory('');
                const memLangs = [...document.querySelectorAll('.mem-card')].map(el => el.getAttribute('lang'));
                stopGames();

                state.vocabOverrides = savedOv;
                invalidateVocabCaches();
                state.uiLang = savedLang;
                syncStaticChromeLang();
                tab = savedTab;
                render();

                return {
                    particleEn: particleResultText.includes('Particle Special Trainer') && !particleResultText.includes('Partikel-Spezialtrainer'),
                    pitchNoHT: !pitchPromptText.includes('(H-T)') && !pitchPromptText.includes('(T-H)'),
                    pitchEn: pitchResultText.includes('Pitch-Accent Minimal Pairs') && !pitchResultText.includes('Pitch-Accent-Minimalpaare'),
                    keigoEn: keigoText.includes('to go') && !keigoText.includes('(gehen)') && !keigoText.includes('(essen)'),
                    modalEn: !!sampleEn && modalText.includes(sampleEn),
                    ovEn: !!sampleEn && ovText.includes(sampleEn) && ovText.includes('House-EN'),
                    memLangEn: memLangs.length > 0 && memLangs.every(l => l === 'en')
                };
            }"""
        )
        check(
            "Issue #30: EN-Runtime-Leaks behoben (Partikel/Pitch-Titel, H-L, Keigo, Vokabel-Editor, Memory-lang)",
            all(en30.values()),
            str(en30),
        )

        # --- Issue #46: WCAG AA Kontrast (>=4.5:1) im Light & Dark Mode ueber alle Themes ---
        contrast_46 = page.evaluate(
            r"""() => {
                const rgb = v => {
                    const m = String(v).match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\)/);
                    if (m) return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] == null ? 1 : Number(m[4])];
                    const c = String(v).match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/);
                    return c ? [Number(c[1]) * 255, Number(c[2]) * 255, Number(c[3]) * 255, c[4] == null ? 1 : Number(c[4])] : null;
                };
                const lum = c => {
                    const v = c.slice(0, 3).map(n => {
                        n /= 255;
                        return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4);
                    });
                    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
                };
                const ratio = (a, b) => {
                    const l1 = lum(a), l2 = lum(b);
                    return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
                };
                const savedDark = state.dark;
                const savedTheme = document.body.dataset.theme;
                const savedTab = tab;
                const themes = [
                    'sakura','matcha','indigo','momiji','midnight','fuji','yuzu','torii','neon',
                    'hol-shogatsu','hol-setsubun','hol-hinamatsuri','hol-kodomo','hol-tanabata',
                    'hol-obon','hol-tsukimi','hol-bunka','hol-kurisumasu','hol-omisoka'
                ];
                const failures = [];
                tab = 'settings';
                render();
                for (const dark of [false, true]) {
                    document.body.classList.toggle('dark', dark);
                    for (const th of themes) {
                        document.body.dataset.theme = th;
                        for (const [label, sel] of [['primary', '#view .btn:not(.secondary):not(.danger)'], ['secondary', '#view .btn.secondary'], ['danger', '#view .btn.danger']]) {
                            const el = document.querySelector(sel);
                            if (!el) continue;
                            const st = getComputedStyle(el);
                            const fg = rgb(st.color), bg = rgb(st.backgroundColor);
                            if (!fg || !bg) continue;
                            const r = ratio(fg, bg);
                            if (r + .01 < 4.5) failures.push(`${dark ? 'dark' : 'light'}:${th}:${label}=${r.toFixed(2)}`);
                        }
                    }
                }
                // Dark-Mode Lesetext-Analyse-Chips & Speech-Check Fehlertext prüfen
                document.body.classList.add('dark');
                document.body.dataset.theme = 'sakura';
                readingIndex = 0;
                readingShowAnalysis = true;
                renderReadingDetail();
                const chipEl = document.querySelector('#view .feedback span[style*="border-radius:10px"]');
                const chipBg = chipEl ? rgb(getComputedStyle(chipEl).backgroundColor) : null;
                const chipText = chipEl ? rgb(getComputedStyle(chipEl).color) : null;
                const chipRatio = (chipBg && chipText) ? ratio(chipText, chipBg) : 0;

                speechCheckState = { idx: 0, heard: '', diff: null, listening: false, err: 'Test error', awarded: false };
                tab = 'speechCheck';
                renderSpeechCheck();
                const errEl = document.querySelector('#view p[style*="--err-text"]');
                const cardEl = errEl ? errEl.closest('.card') : null;
                const errRatio = (errEl && cardEl) ? ratio(rgb(getComputedStyle(errEl).color), rgb(getComputedStyle(cardEl).backgroundColor)) : 0;
                speechCheckState = null;
                readingIndex = null;
                readingShowAnalysis = false;

                document.body.classList.toggle('dark', savedDark);
                if (savedTheme) document.body.dataset.theme = savedTheme;
                else delete document.body.dataset.theme;
                tab = savedTab;
                render();
                return { failures, chipRatio: +chipRatio.toFixed(2), errRatio: +errRatio.toFixed(2) };
            }"""
        )
        check(
            "Issue #46: Dark- & Light-Mode Kontrast (>=4.5:1) ueber alle 19 Themes + Chips & Fehlertext",
            not contrast_46["failures"]
            and contrast_46["chipRatio"] >= 4.5
            and contrast_46["errRatio"] >= 4.5,
            str(contrast_46),
        )

        # --- Issue #47: Kein iOS-Safari Auto-Zoom (font-size >= 16px auf allen Text-Inputs/Selects/Textareas) ---
        page.set_viewport_size({"width": 390, "height": 844})
        ios_zoom_47 = page.evaluate(
            """() => {
                const savedTab = tab;
                const savedTransfer = lastTransferCode;
                const savedShare = deckShareCode;
                const small = [];
                const scan = label => {
                    for (const el of document.querySelectorAll('input, select, textarea')) {
                        const r = el.getBoundingClientRect();
                        if (r.width === 0 || r.height === 0) continue;
                        if (['checkbox','radio','range','color','file','hidden'].includes(el.type)) continue;
                        const fs = parseFloat(getComputedStyle(el).fontSize);
                        if (fs < 15.9) small.push(`${label}:${el.tagName.toLowerCase()}#${el.id || el.className}:${fs}px`);
                    }
                };
                for (const t of ['learn', 'practice', 'more', 'games', 'grammar', 'reading', 'dialogue', 'travel', 'speechCheck', 'flick', 'textReader']) {
                    tab = t;
                    render();
                    scan(t);
                }
                lastTransferCode = 'NH1:test';
                tab = 'settings';
                render();
                scan('settings');
                deckShareCode = 'NH1:deck';
                tab = 'custom';
                render();
                scan('custom');
                openTutorial(0);
                scan('tutorial');
                document.querySelector('#tutClose')?.click();
                openGlobalSearch();
                scan('globalSearch');
                document.querySelector('#gsClose')?.click();
                lastTransferCode = savedTransfer;
                deckShareCode = savedShare;
                tab = savedTab;
                render();
                return small;
            }"""
        )
        check(
            "Issue #47: Alle Text-Inputs, Selects & Textareas haben font-size >= 16px (kein iOS Auto-Zoom)",
            not ios_zoom_47,
            str(ios_zoom_47) if ios_zoom_47 else "0 Treffer",
        )

        # --- Issue #31: Mobile-Header (320-430 px) nicht abgeschnitten & Offline-Badge sichtbar ---
        header_31 = {}
        for vw, vh in [(320, 568), (375, 667), (390, 844), (393, 852), (412, 915), (430, 932), (844, 390)]:
            page.set_viewport_size({"width": vw, "height": vh})
            page.evaluate("() => { tab='home'; render(); }")
            header_31[f"{vw}x{vh}"] = page.evaluate("""() => {
                const h1 = document.querySelector('header h1');
                const sub = document.querySelector('header .sub');
                const actions = document.querySelector('header .actions');
                const h1r = h1.getBoundingClientRect();
                const ar = actions.getBoundingClientRect();
                const subSt = getComputedStyle(sub);
                const subHidden = subSt.display === 'none';
                const subFits = subHidden || sub.scrollWidth <= sub.clientWidth + 1;
                return {
                    h1Fits: h1.scrollWidth <= h1.clientWidth + 1 && h1r.right <= ar.left + 1,
                    subHidden,
                    subFits,
                    overflow: document.documentElement.scrollWidth - window.innerWidth
                };
            }""")
        page.set_viewport_size({"width": 390, "height": 844})
        offline_pill_visible_mobile = page.evaluate("""() => {
            const pill = document.querySelector('#netStatus');
            const hadOffline = pill.classList.contains('offline');
            pill.classList.add('offline');
            const st = getComputedStyle(pill);
            const r = pill.getBoundingClientRect();
            const vis = st.display !== 'none' && r.width > 0 && r.height > 0;
            if (!hadOffline) pill.classList.remove('offline');
            return vis;
        }""")
        check(
            "Issue #31: Header bei 320–430 px (und Landscape) unbeschnitten & Offline-Badge mobil sichtbar",
            all(v["h1Fits"] and v["subFits"] and v["overflow"] <= 1 for v in header_31.values())
            and offline_pill_visible_mobile,
            f"offlineVisible={offline_pill_visible_mobile}, widths={header_31}",
        )

        # --- Issue #32: Lange zusammengesetzte Woerter umbrechen in .answer, .hub-item & .lesson ---
        wrap_32 = {}
        for vw in [320, 375, 390, 412]:
            page.set_viewport_size({"width": vw, "height": 844})
            wrap_32[str(vw)] = page.evaluate("""() => {
                const host = document.createElement('div');
                host.style.cssText = 'position:relative;width:100%';
                host.innerHTML = `
                    <div class="answers" style="grid-template-columns:repeat(2,minmax(0,1fr))">
                        <button type="button" class="answer">Meinungsverschiedenheit</button>
                        <button type="button" class="answer">Katastrophenschutz</button>
                    </div>
                    <div class="hub-list" style="grid-template-columns:repeat(2,minmax(0,1fr))">
                        <button type="button" class="hub-item"><span class="hub-ico">🧩</span><span class="hub-body"><b>Meinungsverschiedenheit</b><small>Katastrophenschutz</small></span></button>
                        <button type="button" class="lesson"><b>Katastrophenschutz</b><small>Meinungsverschiedenheit</small></button>
                    </div>`;
                const viewEl = document.querySelector('#view');
                viewEl.appendChild(host);
                const targets = [...host.querySelectorAll('.answer, .hub-item, .hub-body, .lesson')];
                const bad = targets
                    .filter(el => el.scrollWidth > el.clientWidth + 1)
                    .map(el => `${el.className}:${el.scrollWidth}>${el.clientWidth}`);
                const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
                host.remove();
                return { bad, docOverflow };
            }""")
        check(
            "Issue #32: Lange Woerter (Meinungsverschiedenheit/Katastrophenschutz) umbrechen ohne Overflow bei 320-412 px",
            all(not v["bad"] and v["docOverflow"] <= 1 for v in wrap_32.values()),
            str(wrap_32),
        )

        # --- Issue #41: iPad & Desktop Breakpoints, zentrierte Dock-Nav & 0px Overflow ---
        layout_41 = {}
        for vp_w, vp_h in [(768, 1024), (1024, 768), (1280, 800), (1440, 900), (1920, 1080)]:
            page.set_viewport_size({"width": vp_w, "height": vp_h})
            page.evaluate("() => { tab='home'; render(); }")
            info = page.evaluate("""() => {
                const app = document.querySelector('.app').getBoundingClientRect();
                const nav = document.querySelector('nav.nav').getBoundingClientRect();
                const navCenter = (nav.left + nav.right) / 2;
                const vpCenter = window.innerWidth / 2;
                return {
                    appWidth: Math.round(app.width),
                    navWidth: Math.round(nav.width),
                    navCentered: Math.abs(navCenter - vpCenter) <= 2,
                    navCompact: nav.width <= 725,
                    overflow: document.documentElement.scrollWidth - window.innerWidth
                };
            }""")
            layout_41[f"{vp_w}x{vp_h}"] = info
        page.set_viewport_size({"width": 390, "height": 844})
        mobile_nav_full = page.evaluate("() => document.querySelector('nav.nav').getBoundingClientRect().width >= 388")
        check(
            "Issue #41: iPad- & Desktop-Layout skalieren sauber mit zentrierter Dock-Navigation (768–1920 px)",
            all(v["navCentered"] and v["navCompact"] and v["overflow"] <= 1 for v in layout_41.values())
            and layout_41["768x1024"]["appWidth"] >= 720
            and layout_41["1440x900"]["appWidth"] >= 860
            and mobile_nav_full,
            f"mobileFull={mobile_nav_full}, viewports={layout_41}",
        )

        # --- Issue #38: A11y (kein globales aria-live auf #view, #theme type=button, Shinkansen-Tastatur + Touch-Target) ---
        page.set_viewport_size({"width": 390, "height": 844})
        a11y_38 = page.evaluate(
            """() => {
                const viewHasLive = document.querySelector('#view').hasAttribute('aria-live');
                const themeType = document.querySelector('#theme').getAttribute('type');
                state.reviewSubTab = 'stats';
                state.reviewCollapsed = {};
                tab = 'review';
                render();
                const st3 = document.querySelector('[data-shink-st="3"]');
                st3.focus();
                st3.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
                const afterEnter = document.querySelector('#shinkInfo')?.innerText || '';
                const st4 = document.querySelector('[data-shink-st="4"]');
                st4.focus();
                st4.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
                const afterSpace = document.querySelector('#shinkInfo')?.innerText || '';
                const r = document.querySelector('[data-shink-st="4"]').getBoundingClientRect();
                return {
                    viewHasLive,
                    themeType,
                    enterWorked: afterEnter.includes('Nagoya') || afterEnter.includes('名古屋'),
                    spaceWorked: afterSpace.includes('Kyoto') || afterSpace.includes('京都'),
                    minDim: Math.round(Math.min(r.width, r.height))
                };
            }"""
        )
        run_control_audit(page, "Review-Statistik / Shinkansen (390x844)")
        check(
            "Issue #38: A11y (kein aria-live auf #view, #theme type=button, Shinkansen Enter/Space & Hit-Target)",
            not a11y_38["viewHasLive"]
            and a11y_38["themeType"] == "button"
            and a11y_38["enterWorked"]
            and a11y_38["spaceWorked"]
            and a11y_38["minDim"] >= 20,
            str(a11y_38),
        )

        # --- iPad (dauerhafte Suite, Touch + Layout) ---
        page.set_viewport_size({"width": 768, "height": 1024})
        ipad_overflows = []
        for tab_name in ["home", "learn", "practice", "review", "more"]:
            page.click(f'nav.nav button[data-tab="{tab_name}"]')
            sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if sw > 1:
                ipad_overflows.append(f"{tab_name}:{sw}px")
        check("iPad-Viewport (768x1024) ohne Overflow", not ipad_overflows, str(ipad_overflows) if ipad_overflows else "0px")
        page.evaluate("() => { tab='settings'; render(); }")
        run_control_audit(page, "Einstellungen/Tools (iPad 768x1024)")

        # --- Check A: Daten- & Kanji-Integritaet auf allen Runtime-Daten ---
        data_audit = page.evaluate(
            """() => {
                const kanjiRe = /[\u4e00-\u9fff]/;
                const unitIds = new Set();
                let dupUnitIds = 0;
                let dupItems = 0;
                let totalEntries = 0;
                const a12UnitKanji = [];
                for (const u of (typeof units !== 'undefined' ? units : [])) {
                    if (unitIds.has(u.id)) dupUnitIds++;
                    unitIds.add(u.id);
                    const seen = new Set();
                    for (const it of (u.items || [])) {
                        totalEntries++;
                        const jp = String(it[0] || '');
                        if (seen.has(jp)) dupItems++;
                        seen.add(jp);
                        if ((u.level === 'A1' || u.level === 'A2') && kanjiRe.test(jp)) {
                            a12UnitKanji.push(u.id + ':' + jp);
                        }
                    }
                }
                const a12StoryKanji = [];
                for (const st of (typeof stories !== 'undefined' ? stories : [])) {
                    const lv = st[0];
                    const title = String(st[1] || '');
                    const body = String(st[2] || '');
                    if ((lv === 'A1' || lv === 'A2') && (kanjiRe.test(title) || kanjiRe.test(body))) {
                        a12StoryKanji.push(lv + ':' + title);
                    }
                }
                const enVocabCount = Object.keys(window.NIHONGO_EN_VOCAB || {}).length;
                const storyPositions = (typeof stories !== 'undefined' ? stories : []).map(st =>
                    Array.isArray(st[4]) ? st[4].indexOf(st[5]) : -1
                );
                const enStoryAligned = (typeof stories !== 'undefined' ? stories : []).every((st, i) => {
                    const en = (window.NIHONGO_EN_STORIES || [])[i];
                    return !en || !Array.isArray(en[1]) || en[1].length === st[4].length;
                });
                return { totalEntries, dupUnitIds, dupItems, a12UnitKanji, a12StoryKanji, enVocabCount, storyPositions, enStoryAligned };
            }"""
        )
        check(
            "Lesetext-Antwortoptionen gemischt und EN-Optionen ausgerichtet",
            data_audit["storyPositions"]
            and all(pos >= 0 for pos in data_audit["storyPositions"])
            and len(set(data_audit["storyPositions"])) > 1
            and data_audit["enStoryAligned"],
            f"stories={len(data_audit['storyPositions'])}, positions={len(set(data_audit['storyPositions']))}",
        )
        check(
            "Daten-Integritaet (0 Kanji in A1/A2 Vokabeln & Lesetexten, 0 Duplikate, EN-Lexikon)",
            data_audit["dupUnitIds"] == 0
            and data_audit["dupItems"] == 0
            and len(data_audit["a12UnitKanji"]) == 0
            and len(data_audit["a12StoryKanji"]) == 0
            and data_audit["totalEntries"] >= 5000
            and data_audit["enVocabCount"] >= 5000,
            f"entries={data_audit['totalEntries']}, dupU={data_audit['dupUnitIds']}, dupI={data_audit['dupItems']}, "
            f"a12UK={len(data_audit['a12UnitKanji'])}, a12SK={len(data_audit['a12StoryKanji'])}, enV={data_audit['enVocabCount']}",
        )

        # --- Check B: SRS-Logik (SM-2) Verifikation ---
        srs_audit = page.evaluate(
            """() => {
                const k = '__srs_test__';
                state.reviewSchedule = state.reviewSchedule || {};
                delete state.reviewSchedule[k];
                scheduleReview(k, true);
                state.reviewSchedule[k].last = '2000-01-01';
                scheduleReview(k, true);
                state.reviewSchedule[k].last = '2000-01-01';
                scheduleReview(k, true);
                const after3 = { ...state.reviewSchedule[k] };
                state.reviewSchedule[k].last = '2000-01-01';
                scheduleReview(k, false);
                const afterFail = { ...state.reviewSchedule[k] };
                delete state.reviewSchedule[k];
                return { after3, afterFail };
            }"""
        )
        srs_ok = (
            srs_audit["after3"]["step"] == 3
            and srs_audit["after3"]["interval"] > 3
            and srs_audit["after3"]["ease"] > 2.2
            and srs_audit["afterFail"]["interval"] == 1
            and srs_audit["afterFail"]["lapses"] == 1
            and srs_audit["afterFail"]["step"] < 3
        )
        check(
            "SRS-Logik (SM-2 Intervall waechst bei richtig & faellt bei falsch zurueck)",
            srs_ok,
            f"after3={srs_audit['after3']}, afterFail={srs_audit['afterFail']}",
        )
        srs_quality = page.evaluate(
            """() => {
                const previous = state.reviewSchedule;
                const qualities = {};
                try {
                    state.reviewSchedule = {};
                    for (const quality of ['again', 'hard', 'good', 'easy']) {
                        const key = '__srs_quality_' + quality + '__';
                        state.reviewSchedule[key] = {
                            step: 1, ease: 2.2, interval: 1, lapses: 0,
                            due: '2000-01-01', last: '2000-01-01'
                        };
                        scheduleReview(key, quality);
                        qualities[quality] = { ...state.reviewSchedule[key] };
                    }
                    const key = '__srs_same_day__';
                    state.reviewSchedule[key] = {
                        step: 1, ease: 2.2, interval: 3, lapses: 0,
                        due: addDaysStr(3), last: '2000-01-01'
                    };
                    scheduleReview(key, 'good');
                    const afterFirst = { ...state.reviewSchedule[key] };
                    const acceptedSecond = scheduleReview(key, 'easy');
                    const afterSecond = { ...state.reviewSchedule[key] };
                    return { qualities, afterFirst, afterSecond, acceptedSecond };
                } finally {
                    state.reviewSchedule = previous;
                }
            }"""
        )
        srs_quality_ok = (
            srs_quality["qualities"]["again"]["lapses"] == 1
            and srs_quality["qualities"]["again"]["step"] == 0
            and srs_quality["qualities"]["hard"]["step"] == 1
            and srs_quality["qualities"]["good"]["step"] == 2
            and srs_quality["qualities"]["easy"]["step"] == 2
            and srs_quality["qualities"]["again"]["interval"] < srs_quality["qualities"]["good"]["interval"]
            and srs_quality["qualities"]["good"]["interval"] < srs_quality["qualities"]["easy"]["interval"]
            and not srs_quality["acceptedSecond"]
            and srs_quality["afterFirst"] == srs_quality["afterSecond"]
        )
        check(
            "Issue 3: Vier SRS-Qualitaetsstufen und kein mehrmaliger Tages-Boost",
            srs_quality_ok,
            f"ratings={srs_quality['qualities']}, sameDay={srs_quality['acceptedSecond']}",
        )
        custom_srs = page.evaluate(
            """() => {
                const oldWords = state.customWords;
                const oldSchedule = state.reviewSchedule;
                const oldSession = session, oldTab = tab;
                const id = '__cw_srs_issue3__', key = 'cw->' + id;
                let dueFirst = false, canStart = false, dueAgain = false, canRepeat = false;
                try {
                    state.customWords = [...(oldWords || []), {
                        id, jp: 'しけんよう', de: 'Issue test', rom: 'shikenyou', deck: 'Reader'
                    }];
                    state.reviewSchedule = {
                        [key]: { step: 0, ease: 2.2, interval: 1, lapses: 0, due: today(), last: '2000-01-01' }
                    };
                    dueFirst = dueKeys().includes(key);
                    tab = 'review';
                    startReview();
                    canStart = !!(session && session.review &&
                        session.pairs.some(pair => itemId(pair.unit, pair.index) === key));
                    scheduleReview(key, 'good');
                    state.reviewSchedule[key].due = today();
                    state.reviewSchedule[key].last = '2000-01-01';
                    dueAgain = dueKeys().includes(key);
                    startReview();
                    canRepeat = !!(session && session.review &&
                        session.pairs.some(pair => itemId(pair.unit, pair.index) === key));
                    return { dueFirst, canStart, dueAgain, canRepeat };
                } finally {
                    state.customWords = oldWords;
                    state.reviewSchedule = oldSchedule;
                    session = oldSession;
                    tab = oldTab;
                    render();
                }
            }"""
        )
        check(
            "Issue 3: Reader-Custom-Words erscheinen im SRS und lassen sich erneut starten",
            custom_srs["dueFirst"] and custom_srs["canStart"] and custom_srs["dueAgain"] and custom_srs["canRepeat"],
            str(custom_srs),
        )

        # --- Check C: Negativ-Tests (kaputtes Backup-JSON & ungueltiger NH1:-Code) ---
        page.click('nav.nav button[data-tab="more"]')
        page.click('button[data-go-tab="settings"]')
        page.wait_for_selector("#trIn")
        pe_before = len(page_errors)
        page.fill("#trIn", "NH1:ungueltig!!!")
        page.click("#trImp")
        page.wait_for_timeout(150)
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as bad_tmp:
            bad_tmp.write("{kaputt")
            bad_path = bad_tmp.name
        try:
            page.set_input_files("#import", bad_path)
            page.wait_for_timeout(200)
        finally:
            try:
                os.unlink(bad_path)
            except OSError:
                pass
        idb_after_bad = read_idb_state(page)
        check(
            "Negativ-Tests (ungueltiger NH1:-Code & kaputtes JSON crashen nicht)",
            len(page_errors) == pe_before and bool(idb_after_bad) and page.locator("#view").count() == 1,
            f"new_page_errors={len(page_errors) - pe_before}, has_idb={bool(idb_after_bad)}",
        )

        import_limits = page.evaluate(
            """async () => {
                const savedWords = structuredClone(state.customWords || []);
                const longMeaning = 'x'.repeat(12000);
                const csvRows = ['Japanisch,Deutsch', `wort0,${longMeaning}`];
                for (let i = 1; i < 2501; i++) csvRows.push(`csv${i},meaning${i}`);
                state.customWords = [];
                const csvAdded = await importCsvText(csvRows.join('\\n'));
                const csvCount = state.customWords.length;
                const csvMaxLength = Math.max(...state.customWords.map(word => word.de.length));
                state.customWords = [];
                const nhRows = [[`nh0`, longMeaning]];
                for (let i = 1; i < 2501; i++) nhRows.push([`nh${i}`, `meaning${i}`]);
                const transfer = await applyTransferPayload({ v: 1, m: 'words', cw: nhRows });
                const nhCount = state.customWords.length;
                const nhMaxLength = Math.max(...state.customWords.map(word => word.de.length));
                state.customWords = savedWords;
                await save();
                return { csvAdded, csvCount, csvMaxLength, nhAdded: transfer.addedW, nhCount, nhMaxLength };
            }"""
        )
        check(
            "CSV- und NH1-Import teilen Anzahl- und Feldlängenlimits",
            import_limits["csvAdded"] == 2000
            and import_limits["csvCount"] == 2000
            and import_limits["csvMaxLength"] == 2000
            and import_limits["nhAdded"] == 2000
            and import_limits["nhCount"] == 2000
            and import_limits["nhMaxLength"] == 2000,
            str(import_limits),
        )

        # --- Check D: Desktop-Viewport (1280x800) & voller 5-Fragen-Quiz-Durchlauf ---
        page.set_viewport_size({"width": 1280, "height": 800})
        dk_overflows = []
        for tab_name in ["home", "learn", "practice", "review", "more"]:
            page.click(f'nav.nav button[data-tab="{tab_name}"]')
            sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if sw > 1:
                dk_overflows.append(f"{tab_name}:{sw}px")
        before_total = (read_idb_state(page) or {}).get("total", 0)
        page.evaluate("() => start(units[0])")
        for _ in range(5):
            page.wait_for_selector('[data-answer="0"]')
            page.click('[data-answer="0"]')
            page.wait_for_selector("#next")
            page.click("#next")
        page.wait_for_selector("#finish")
        page.click("#finish")
        page.wait_for_timeout(300)
        after_total = (read_idb_state(page) or {}).get("total", 0)
        check(
            "Desktop-Viewport (1280x800) ohne Overflow & voller 5-Fragen-Quiz-Durchlauf",
            not dk_overflows and after_total >= before_total + 5,
            f"overflows={dk_overflows or '0px'}, total={before_total}->{after_total}",
        )

        context.close()
        browser.close()

        # --- WebKit/Safari-Renderer für iOS & In-App-Simulation ---
        ios_browser = p.webkit.launch(headless=True)
        try:
            ios_ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
            ios_ctx = ios_browser.new_context(viewport={"width": 390, "height": 844}, user_agent=ios_ua)
            ios_page = ios_ctx.new_page()
            ios_page.goto(url, wait_until="networkidle")
            accept_sw_update(ios_page)
            if ios_page.locator("#dismissSetupHint").count() == 1:
                ios_page.click("#dismissSetupHint")
            ios_ok = ios_page.locator("#homeInstallBanner #openIosGuide").count() == 1
            if ios_ok:
                ios_page.click("#openIosGuide")
                ios_ok = ios_page.locator("#installSheet .ios-step").count() == 3
            ios_sw = ios_page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            ios_page.evaluate(
                """() => {
                    const sheet = document.querySelector('#installSheet');
                    if (sheet) closeManagedModal(sheet, false);
                    tab = 'more';
                    render();
                    window.scrollTo(0, document.documentElement.scrollHeight);
                }"""
            )
            ios_page.click('nav.nav button[data-tab="home"]')
            ios_scroll_y = ios_page.evaluate("() => scrollY")
            check(
                "iOS Safari Install-Banner & 3-Schritt-Sheet",
                ios_ok and ios_sw <= 1 and ios_scroll_y == 0,
                f"overflow={ios_sw}px, scrollY={ios_scroll_y}px",
            )
            ios_page.evaluate(
                """() => {
                    const sheet = document.querySelector('#installSheet');
                    if (sheet) closeManagedModal(sheet, false);
                    state.uiLang = 'en';
                    syncStaticChromeLang();
                    startScrabble();
                }"""
            )
            scrabble_cells_en = ios_page.eval_on_selector_all(
                "#scbBoard [aria-label]",
                "els => els.map(el => el.getAttribute('aria-label'))",
            )
            ios_page.evaluate("() => openVocabEditModal(itemId(units[2], 0))")
            vocab_modal_en = ios_page.evaluate(
                """() => ({
                    romaji: [...document.querySelectorAll('#vocabEditModal label')].some(el => el.textContent.includes('Romaji (optional)')),
                    placeholder: document.querySelector('#veEn').getAttribute('placeholder')
                })"""
            )
            ios_page.click("#veClose")
            ios_page.evaluate("() => { tab='settings'; render(); }")
            settings_en = ios_page.inner_text("#view")
            run_control_audit(ios_page, "WebKit Safari: Einstellungen EN")
            check(
                "WebKit EN: Scrabble, Einstellungen & eigene Vokabeln lokalisiert",
                len(scrabble_cells_en) > 0
                and all(label.startswith("Cell ") for label in scrabble_cells_en)
                and "Dark mode" in settings_en
                and "Normal (100%)" in settings_en
                and vocab_modal_en["romaji"]
                and vocab_modal_en["placeholder"] != "Englische Bedeutung…",
                f"cells={len(scrabble_cells_en)}, modal={vocab_modal_en}",
            )
            ipad_ua = "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
            ipad_failures = []
            for orientation, viewport in (
                ("portrait", {"width": 768, "height": 1024}),
                ("landscape", {"width": 1024, "height": 768}),
            ):
                ipad_ctx = ios_browser.new_context(
                    viewport=viewport,
                    user_agent=ipad_ua,
                    has_touch=True,
                )
                ipad_page = ipad_ctx.new_page()
                ipad_page.set_default_timeout(10000)
                ipad_page.goto(url, wait_until="networkidle")
                for tab_name in ("home", "learn", "practice", "review", "more"):
                    ipad_page.click(f'nav.nav button[data-tab="{tab_name}"]')
                    if ipad_page.locator("#view > *").count() == 0:
                        ipad_failures.append(f"{orientation}:{tab_name}:empty")
                    overflow = ipad_page.evaluate(
                        "() => document.documentElement.scrollWidth - innerWidth"
                    )
                    if overflow > 1:
                        ipad_failures.append(
                            f"{orientation}:{tab_name}:overflow={overflow}px"
                        )
                ipad_page.click('nav.nav button[data-tab="practice"]')
                ipad_page.fill("#practiceFilter", "Audio")
                filtered = ipad_page.locator(
                    "#practiceGroupsWrap [data-go-tab]"
                ).count()
                ipad_page.fill("#practiceFilter", "")
                restored = ipad_page.locator(
                    "#practiceGroupsWrap [data-go-tab]"
                ).count()
                if filtered == 0 or restored <= filtered:
                    ipad_failures.append(
                        f"{orientation}:practice-filter={filtered}/{restored}"
                    )
                ipad_ctx.close()
            check(
                "WebKit iPad Portrait/Landscape: Tabs, Filter & Overflow",
                not ipad_failures,
                str(ipad_failures) if ipad_failures else "OK",
            )
            inapp_ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/130.0.0.0 Mobile/15E148 Safari/604.1"
            ia_ctx = ios_browser.new_context(viewport={"width": 390, "height": 844}, user_agent=inapp_ua)
            ia_page = ia_ctx.new_page()
            ia_page.goto(url, wait_until="networkidle")
            accept_sw_update(ia_page)
            if ia_page.locator("#dismissSetupHint").count() == 1:
                ia_page.click("#dismissSetupHint")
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
        tm_ctx = launch_chromium(p)
        try:
            tc = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            tp = tc.new_page()
            tp.goto(url + "?test=1", wait_until="networkidle")
            tp.wait_for_selector("#devTestToggle")
            tp.click("#devTestToggle")
            tp.wait_for_selector("#devTestPanel:not(.hidden)")
            tp.click('[data-dev-rare="lanterns"]')
            rare_ok = tp.locator("#seasonBg.s-lanterns .s-pt").count() == 16
            rare_daily = tp.evaluate(
                """async () => {
                    const random = Math.random;
                    state.rareSeasonDay = '';
                    state.rareSeasonId = '';
                    Math.random = () => 0;
                    try { selectDailyRareSeasonFx(); }
                    finally { Math.random = random; }
                    window.__NIHONGO_DEV__.setSeason('spring');
                    await save();
                    return {
                        day: state.rareSeasonDay,
                        id: state.rareSeasonId,
                        resolved: resolveSeason()
                    };
                }"""
            )
            tp.reload(wait_until="domcontentloaded")
            tp.wait_for_selector("#seasonBg.s-lanterns")
            rare_stable = tp.evaluate(
                """() => ({
                    day: state.rareSeasonDay,
                    id: state.rareSeasonId,
                    resolved: resolveSeason(),
                    stored: !!state.rareSeasonDay
                })"""
            )
            tp.wait_for_selector("#devTestToggle")
            tp.click("#devTestToggle")
            tp.evaluate(
                "() => { state.setupHintDismissed=true; state.installDismissed=true; state.tutorialSeen=true; render(); }"
            )
            tp.click('[data-dev-hol="hol-tanabata"]')
            hol_ok = tp.evaluate("() => document.body.dataset.theme") == "hol-tanabata" and tp.locator("#jpHolidayBanner").count() == 1
            tp.evaluate(
                """async () => {
                    state.setupHintDismissed=false;
                    state.installDismissed=false;
                    state.tutorialSeen=false;
                    await save();
                }"""
            )
            tp.click("#devHc")
            tb = tp.locator("#devTestToggle").bounding_box()
            hc_ok = bool(tb) and tb["y"] < 844
            tm_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Lokaler Testmodus (?test=1, Tages-Rare, Feiertag & Kontrast)",
                rare_ok
                and rare_daily == {"day": rare_stable["day"], "id": "lanterns", "resolved": "lanterns"}
                and rare_stable["id"] == "lanterns"
                and rare_stable["resolved"] == "lanterns"
                and rare_stable["stored"]
                and hol_ok
                and hc_ok
                and tm_sw <= 1,
                f"rare={rare_ok}, daily={rare_daily}, reload={rare_stable}, hol={hol_ok}, hc={hc_ok}, overflow={tm_sw}px",
            )

            # Feiertags-Rückkehr & Tägliches Zufalls-Theme
            theme_res = tp.evaluate("""() => {
                const api = window.__NIHONGO_DEV__;
                const baseIds = api.getBaseThemes().map(t => t.id);
                api.setHoliday('');
                const s = api.getState();
                s.neonUnlocked = false;
                api.setTheme('matcha');
                api.setHoliday('hol-tanabata');
                const holFromMatcha = document.body.dataset.theme === 'hol-tanabata' && s.colorTheme === 'hol-tanabata';
                api.setHoliday('');
                const restoredMatcha = s.colorTheme === 'matcha' && document.body.dataset.theme === 'matcha';

                api.setTheme('random');
                const rnd1 = document.body.dataset.theme;
                const rndValid = s.colorTheme === 'random' && rnd1 !== 'random' && rnd1 !== 'neon' && baseIds.includes(rnd1);
                api.render();
                const rndStable = document.body.dataset.theme === rnd1;

                api.setHoliday('hol-shogatsu');
                const holFromRnd = document.body.dataset.theme === 'hol-shogatsu' && s.preHolidayTheme === 'random';
                api.setHoliday('');
                const restoredRnd = s.colorTheme === 'random' && document.body.dataset.theme === rnd1;

                api.setTheme('sakura');
                return { holFromMatcha, restoredMatcha, rndValid, rndStable, holFromRnd, restoredRnd, rnd1 };
            }""")
            check(
                "Feiertags-Rueckkehr & Taegliches Zufalls-Theme",
                all(theme_res[k] for k in ("holFromMatcha", "restoredMatcha", "rndValid", "rndStable", "holFromRnd", "restoredRnd")),
                str(theme_res),
            )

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
            issue13_content = tp.evaluate(
                """() => {
                    const phrase = TRAVEL_PHRASES.find(p => p[3] === 'Ich möchte meine IC-Karte aufladen.');
                    const give = KEIGO_SETS.find(p => p[0] === 'あげる (geben)');
                    return {
                        aruNai: conjugateVerb('ある', 'godan', 'nai'),
                        icJp: phrase && phrase[1],
                        icRom: phrase && phrase[2],
                        giveHonorific: give && give[2],
                        giveNote: give && give[4]
                    };
                }"""
            )
            check(
                "Issue 13: ある, IC-Karte und Keigo-Richtung sind fachlich korrigiert",
                issue13_content["aruNai"] == "ない"
                and issue13_content["icJp"] == "ICカードを ちゃーじしたいです。"
                and issue13_content["icRom"] == "IC kaado o chaaji shitai desu"
                and issue13_content["giveHonorific"] == "おあげになります"
                and "くださいます" not in issue13_content["giveNote"],
                str(issue13_content),
            )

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
            if tp.locator('button[data-review-tab="practice"]').count():
                tp.click('button[data-review-tab="practice"]')
            conf_ok = tp.locator("#confusionRadarCard").count() == 1 and tp.locator("#confusionDrillBtn").count() == 1
            tp.click('button[data-review-tab="stats"]')
            shink_ok = tp.locator("#shinkansenCard svg [data-shink-st]").count() == 10
            tp.locator("#shinkansenCard svg [data-shink-st='4']").click()
            shink_info_ok = "Kyoto" in tp.inner_text("#shinkInfo")
            tp.click('button[data-review-tab="practice"]')
            check("Feature 8: Verwechslungs-Radar & Duell-Button", conf_ok)
            check("Feature 9: Shinkansen-Reisekarte (SVG & Klick)", shink_ok and shink_info_ok, f"stations={shink_ok}, kyoto={shink_info_ok}")

            # 10) Offline-Geräte-Transfer per Code/QR
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-tr-mode="full"]')
            transfer_notice = tp.inner_text("#transferBox")
            tp.click('[data-tr-mode="words"]')
            tp.click("#trGen")
            tr_code = tp.input_value("#trOut")
            tr_ok = tr_code.startswith("NH1:") and tp.locator("#trImp").count() == 1
            check("Feature 10: Offline-Geräte-Transfer (NH1:-Code)", tr_ok, f"len={len(tr_code)}")
            check(
                "Lernstand-Transfer weist klar auf Backup-Umfang hin",
                "Kein vollständiges Backup" in transfer_notice
                and "SRS-Fälligkeiten" in transfer_notice
                and "JSON-Backup" in transfer_notice,
            )

            # Stufe 32: Globale Stufen-Steuerung (A1/A2/B1/B2 ein-/ausschalten)
            tp.click('[data-level-preset="a1a2"]')
            tp.wait_for_timeout(120)
            lv_idb = tp.evaluate("() => window.__NIHONGO_DEV__.getState().enabledLevels")
            lv_ok_idb = lv_idb == {"A1": True, "A2": True, "B1": False, "B2": False}
            lv_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            lv_en_ok = "Active Study Levels" in tp.inner_text("#levelToggleBox")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('home')")
            lv_pill = tp.inner_text("#homeActiveLevelsPill") if tp.locator("#homeActiveLevelsPill").count() else ""
            m_lv_tot = re.search(r"([\d.,]+)\s*/\s*([\d.,]+)", tp.inner_text("#view"))
            lv_tot = int(re.sub(r"[.,]", "", m_lv_tot.group(2))) if m_lv_tot else 9999
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('learn')")
            lv_no_b = tp.locator('[data-level="B1"]').count() == 0 and tp.locator('[data-level="B2"]').count() == 0 and tp.locator('details[data-cat="advanced"]').count() == 0
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('exams')")
            lv_ex = tp.locator("button[data-exam]").count()
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('games')")
            lv_gm = tp.locator('[data-gpool="B1"]').count() == 0 and tp.locator('[data-gpool="B2"]').count() == 0
            # Schutz gegen 0 aktive Stufen
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-toggle-level="A2"]')
            tp.wait_for_timeout(60)
            tp.click('[data-toggle-level="A1"]')
            tp.wait_for_timeout(60)
            lv_guard = tp.evaluate("() => window.__NIHONGO_DEV__.getState().enabledLevels.A1 === true && window.__NIHONGO_DEV__.getState().enabledLevels.A2 === false")
            # Alles wieder aktivieren
            tp.click('[data-level-preset="all"]')
            tp.wait_for_timeout(120)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('home')")
            m_all_tot = re.search(r"([\d.,]+)\s*/\s*([\d.,]+)", tp.inner_text("#view"))
            all_tot = int(re.sub(r"[.,]", "", m_all_tot.group(2))) if m_all_tot else 0
            full_total = tp.evaluate("() => totalItems()")
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('exams')")
            all_ex = tp.locator("button[data-exam]").count()
            check(
                "Stufe 32: Globale Stufen-Steuerung (A1/A2/B1/B2 ein-/ausschalten)",
                lv_ok_idb and lv_sw <= 1 and lv_en_ok and "A1 · A2" in lv_pill and lv_tot < full_total
                and lv_no_b and lv_ex == 2 and lv_gm and lv_guard and all_tot == full_total and all_ex == 4,
                f"idb={lv_ok_idb}, en={lv_en_ok}, pill='{lv_pill}', tot={lv_tot}->{all_tot}, full={full_total}, ex={lv_ex}->{all_ex}, guard={lv_guard}, overflow={lv_sw}px",
            )

            # Stufe 28a: Konbini-, Ticket- & Restaurant-Simulatoren
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('simulators')")
            sim_all_cnt = tp.locator("[data-sim-start]").count()
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            sim_en_ok = "Konbini Checkout" in tp.inner_text("#view")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            tp.click('[data-sim-start="konbini_a1"]')
            sim_prompt = tp.inner_text(".sim-screen-jp")
            sim_no_kanji = not bool(KANJI_RE.search(sim_prompt))
            sim_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            for _ in range(5):
                tp.click('[data-sim-opt="0"]')
                tp.wait_for_selector("#simNext")
                tp.click("#simNext")
            sim_done = tp.evaluate("() => !!window.__NIHONGO_DEV__.getState().simDone?.konbini_a1")
            tp.click("#simListBack")
            # A1/A2-Filter prüfen
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-level-preset="a1a2"]')
            tp.wait_for_timeout(80)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('simulators')")
            sim_a12_cnt = tp.locator("[data-sim-start]").count()
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-level-preset="all"]')
            tp.wait_for_timeout(80)
            check(
                "Stufe 28a: Konbini-, Ticket- & Restaurant-Simulatoren (A1-B2, 0 Kanji A1, EN)",
                sim_all_cnt == 4 and sim_en_ok and sim_no_kanji and sim_done and sim_a12_cnt == 2 and sim_sw <= 1,
                f"cnt={sim_all_cnt}, a12={sim_a12_cnt}, en={sim_en_ok}, no_kanji={sim_no_kanji}, done={sim_done}, overflow={sim_sw}px",
            )

            # Stufe 28b: Kana-Flick-Tastatur-Trainer
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('flickTrainer')")
            fl_keys = tp.locator("#flickPad .flick-key").count()
            fl_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            fl_en_ok = "Kana Flick Keyboard Trainer" in tp.inner_text("#view")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            tp.click('[data-flick-mode="free"]')
            tp.click('[data-flick-key="ka"]')
            tp.click("#flickDakuten")
            fl_ga = tp.inner_text("#flickInput")
            tp.click("#flickBack")
            fl_after_bs = tp.inner_text("#flickInput")
            check(
                "Stufe 28b: Kana-Flick-Tastatur-Trainer (12 Tasten, Dakuten, Backspace, EN)",
                fl_keys == 12 and fl_sw <= 1 and fl_en_ok and "が" in fl_ga and "が" not in fl_after_bs,
                f"keys={fl_keys}, en={fl_en_ok}, ga='{fl_ga}', overflow={fl_sw}px",
            )

            # Stufe 29a: Register-Umschalter
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('register')")
            reg_rows = tp.locator(".reg-row").count()
            reg_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click('[data-reg-mode="quiz"]')
            tp.locator("[data-reg-opt]").first.click()
            reg_q_ok = tp.locator("#regQNext").count() == 1
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            reg_en_ok = "Register Switcher" in tp.inner_text("#view")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            check(
                "Stufe 29a: Register-Umschalter (3 Stufen, Quiz, EN, 0px Overflow)",
                reg_rows == 3 and reg_q_ok and reg_en_ok and reg_sw <= 1,
                f"rows={reg_rows}, quiz={reg_q_ok}, en={reg_en_ok}, overflow={reg_sw}px",
            )

            # Stufe 29b: Eigenen Text lesen & lernen (Reader)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('textReader')")
            cw_r0 = tp.evaluate("() => (window.__NIHONGO_DEV__.getState().customWords||[]).length")
            tp.locator(".tok-chip.tok-word").first.click()
            tp.wait_for_selector("#trMineBtn")
            tp.click("#trMineBtn")
            cw_r1 = tp.evaluate("() => (window.__NIHONGO_DEV__.getState().customWords||[]).length")
            tr_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            tr_en_ok = "Read & Learn Your Own Text" in tp.inner_text("#view")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            check(
                "Stufe 29b: Text-Reader (Tokens, + SRS, EN, 0px Overflow)",
                cw_r1 == cw_r0 + 1 and tr_en_ok and tr_sw <= 1,
                f"cw={cw_r0}->{cw_r1}, en={tr_en_ok}, overflow={tr_sw}px",
            )

            # Stufe 29c: Kanji-Radikal-Baukasten (nur B1/B2)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('kanjiRadicals')")
            rad_chips = tp.locator(".rad-chip").count()
            tp.click('[data-rad-mode="game"]')
            tp.locator("[data-rad-opt]").first.click()
            rad_q_ok = tp.locator("#radNext").count() == 1
            rad_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-level-preset="a1a2"]')
            tp.wait_for_timeout(60)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('kanjiRadicals')")
            rad_guard = tp.locator("#radGoSettings").count() == 1
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('settings')")
            tp.click('[data-level-preset="all"]')
            tp.wait_for_timeout(60)
            check(
                "Stufe 29c: Kanji-Radikal-Baukasten (Explorer, Spiel, A1/A2-Schutz)",
                rad_chips == 8 and rad_q_ok and rad_guard and rad_sw <= 1,
                f"chips={rad_chips}, game={rad_q_ok}, guard={rad_guard}, overflow={rad_sw}px",
            )

            # Stufe 30a: Dynamischer SRS-Lückentext
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('srsCloze')")
            scz_opts = tp.locator("[data-scz-opt]").count()
            scz_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.locator("[data-scz-opt]").first.click()
            scz_next = tp.locator("#sczNext").count() == 1
            check(
                "Stufe 30a: Dynamischer SRS-Lückentext (4 Optionen, SRS-Buchung, 0px)",
                scz_opts == 4 and scz_next and scz_sw <= 1,
                f"opts={scz_opts}, next={scz_next}, overflow={scz_sw}px",
            )

            # Stufe 30b & 30c: SRS-Vorhersage, Urlaubs-Modus & JLPT-Kompass
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('review')")
            if tp.locator('button[data-review-tab="practice"]').count():
                tp.click('button[data-review-tab="practice"]')
            fc_ok = tp.locator("#srsForecastCard").count() == 1 and tp.locator("#vacationToggle").count() == 1
            tp.check("#vacationToggle")
            tp.wait_for_timeout(80)
            vac_on = tp.evaluate("() => !!window.__NIHONGO_DEV__.getState().vacationMode")
            tp.uncheck("#vacationToggle")
            tp.wait_for_timeout(80)
            vac_off = tp.evaluate("() => !window.__NIHONGO_DEV__.getState().vacationMode")
            tp.click('button[data-review-tab="stats"]')
            jlpt_ok = tp.locator("#jlptCompassCard").count() == 1 and tp.locator("#jlptNextStepBtn").count() == 1
            rv_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click('button[data-review-tab="practice"]')
            check(
                "Stufe 30b/c: SRS-Vorhersage, Urlaubs-Modus & JLPT-Kompass",
                fc_ok and jlpt_ok and vac_on and vac_off and rv_sw <= 1,
                f"fc={fc_ok}, jlpt={jlpt_ok}, vac={vac_on}/{vac_off}, overflow={rv_sw}px",
            )

            # Stufe 31a: Einzelnes Deck teilen (NH1: / QR)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('custom')")
            tp.evaluate("() => { const d=(window.__NIHONGO_DEV__.getState().customDecks||[])[0]; if(d&&(!d.keys||!d.keys.length))d.keys=['words:ねこ']; }")
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('custom')")
            dk_share_ok = False
            if tp.locator("[data-dk-share]").count() > 0:
                tp.locator("[data-dk-share]").first.click()
                ds_code = tp.input_value("#deckShareOut") if tp.locator("#deckShareOut").count() else ""
                dk_share_ok = ds_code.startswith("NH1:") and tp.locator("#deckShareBox svg").count() >= 1
            check("Stufe 31a: Einzelne Lern-Liste teilen (NH1: & QR-SVG)", dk_share_ok)

            # Stufe 31b: Fokus-Timer (Pomodoro) mit Ambient-Sound
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('focusTimer')")
            tp.click('[data-ft-preset="5"]')
            ft_clk = tp.inner_text("#ftClock")
            tp.select_option("#ftAmbient", "rain")
            tp.click("#ftStart")
            tp.wait_for_timeout(100)
            ft_pause_btn = tp.inner_text("#ftStart")
            tp.click("#ftStart")
            ft_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 31b: Fokus-Timer (Preset, Start/Pause, Ambient, 0px Overflow)",
                "05:00" in ft_clk and ("Pause" in ft_pause_btn) and ft_sw <= 1,
                f"clk={ft_clk}, btn={ft_pause_btn}, overflow={ft_sw}px",
            )

            # Stufe 31c: Sprach-Check (Diff & Fallback aufs Shadowing-Studio)
            tp.evaluate("() => window.__NIHONGO_DEV__.goTab('speechCheck')")
            tp.fill("#scManualIn", "おはようございます")
            tp.click("#scCheckBtn")
            sc_diff_txt = tp.inner_text("#scDiff") if tp.locator("#scDiff").count() else ""
            sc_fb_ok = tp.locator('button[data-sub-mode="shadowing"]').count() == 1 and tp.locator("#scFallbackShadow").count() == 0
            sc_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 31c: Sprach-Check (Diff 100%, Fallback Shadowing, 0px)",
                "100 %" in sc_diff_txt and sc_fb_ok and sc_sw <= 1,
                f"fb={sc_fb_ok}, overflow={sc_sw}px",
            )

            # Stufe 33a: Globale Schnellsuche (Header-Button, Suche, Navigation, Escape)
            tp.click("#openSearch")
            tp.wait_for_selector("#globalSearchModal")
            tp.fill("#globalSearchInput", "Konjugator")
            gs_txt = tp.inner_text("#gsResults")
            gs_found = "Konjugator" in gs_txt
            tp.fill("#globalSearchInput", "ねこ")
            gs_vocab_ok = "ねこ" in tp.inner_text("#gsResults")
            tp.keyboard.press("Escape")
            gs_closed = tp.locator("#globalSearchModal").count() == 0
            tp.click("#openSearch")
            tp.fill("#globalSearchInput", "Konjugator")
            tp.locator('#gsResults [data-gs-tab="conjugator"]').first.click()
            gs_nav_ok = "Konjugator" in tp.inner_text("#view")
            check(
                "Stufe 33a: Globale Schnellsuche (Tool + Vokabel + Escape + Navigation)",
                gs_found and gs_vocab_ok and gs_closed and gs_nav_ok,
                f"found={gs_found}, vocab={gs_vocab_ok}, closed={gs_closed}, nav={gs_nav_ok}",
            )

            # Stufe 33b: Startseite Kompakt-Modus (Standard = an) & Persistenz
            tp.click('nav.nav button[data-tab="home"]')
            hc_folded = tp.locator("#homeExtraDetails").count() == 1 and not tp.locator("#homeExtraDetails").evaluate("el => el.open")
            hc_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click("#homeCompactToggle")
            tp.wait_for_timeout(120)
            hc_restored = tp.locator("#homeExtraDetails").count() == 0
            tp.click("#homeCompactToggle")
            tp.wait_for_timeout(100)
            hc_refolded = tp.locator("#homeExtraDetails").count() == 1 and not tp.locator("#homeExtraDetails").evaluate("el => el.open")
            check(
                "Stufe 33b: Kompakt-Startseite (Standard aktiv, Aus-/Einklappen + 0px Overflow)",
                hc_folded and hc_restored and hc_refolded and hc_sw <= 1,
                f"folded={hc_folded}, restored={hc_restored}, refolded={hc_refolded}, overflow={hc_sw}px",
            )

            # Stufe 33c: Praxis-Hub Gruppierung, Favoriten, Zuletzt genutzt & Filter
            tp.click('nav.nav button[data-tab="practice"]')
            grp_count = tp.locator("details[data-prac-group]").count()
            grp_open = tp.locator("details[data-prac-group][open]").count()
            tp.click('button[data-fav-tab="dialogue"]')
            tp.wait_for_timeout(100)
            fav_chip = tp.locator('.prac-quick [data-quick-tab="dialogue"]').count() == 1
            tp.click('button[data-go-tab="games"]')
            tp.wait_for_timeout(100)
            tp.click('nav.nav button[data-tab="practice"]')
            rec_chip = tp.locator('.prac-quick [data-quick-tab="games"]').count() == 1
            tp.fill("#practiceFilter", "Flick")
            tp.wait_for_timeout(100)
            filt_ok = tp.locator('button[data-go-tab="flickTrainer"]').count() == 1 and tp.locator('button[data-go-tab="games"]').count() == 0
            tp.fill("#practiceFilter", "")
            tp.click('button[data-fav-tab="dialogue"]')
            ph_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 33c: Praxis-Hub (4 Gruppen, Favorit, Zuletzt genutzt, Filter, 0px)",
                grp_count == 4 and grp_open == 4 and fav_chip and rec_chip and filt_ok and ph_sw <= 1,
                f"grps={grp_open}/{grp_count}, fav={fav_chip}, rec={rec_chip}, filt={filt_ok}, overflow={ph_sw}px",
            )

            # Stufe 33d: Gefuehrter Heute-Mix (3 Min = 5 Schritte)
            tp.click('nav.nav button[data-tab="home"]')
            tp.click('button[data-mix-min="3"]')
            tp.wait_for_selector("[data-mix-ans]")
            mix_steps = 0
            for _ in range(8):
                if tp.locator("#mixHome").count() > 0:
                    break
                tp.locator("[data-mix-ans]").first.click()
                tp.wait_for_selector("#mixNext")
                tp.click("#mixNext")
                mix_steps += 1
            mix_done = tp.locator("#mixHome").count() == 1 and mix_steps == 5
            if tp.locator("#mixHome").count() > 0:
                tp.click("#mixHome")
            check(
                "Stufe 33d: Gefuehrter Heute-Mix (3 Min, 5 Schritte, Ergebnis)",
                mix_done,
                f"steps={mix_steps}, done={mix_done}",
            )

            # Stufe 34: UX-Bereinigung (Hero schlank, Review 2 Reiter, Mehr 3 Gruppen, Sub-Mode-Bars, 0px)
            tp.click('nav.nav button[data-tab="home"]')
            lean_hero_ok = tp.locator("#goPractice").count() == 0 and tp.locator("#goRoad").count() == 0
            goal_before_wotd = tp.evaluate("() => { const dg = document.getElementById('homeDailyGoalCard'); const wd = document.getElementById('wotdCard'); return !!dg && (!wd || (dg.compareDocumentPosition(wd) & 4) !== 0); }")
            tp.click('nav.nav button[data-tab="more"]')
            more_grps = tp.locator("details[data-more-group]").count()
            no_dup_ft = tp.locator('#view button[data-go-tab="focusTimer"]').count() == 0
            tp.click('nav.nav button[data-tab="practice"]')
            prac_count = tp.locator("#practiceGroupsWrap button[data-go-tab]").count()
            tp.click('button[data-go-tab="scenarios"]')
            sm_scn_ok = tp.locator('button[data-sub-mode="simulators"]').count() == 1
            tp.click('button[data-sub-mode="simulators"]')
            sm_sim_ok = "Simulatoren" in tp.inner_text("#view")
            tp.click('nav.nav button[data-tab="practice"]')
            tp.click('button[data-go-tab="parser"]')
            sm_par_ok = tp.locator('button[data-sub-mode="textReader"]').count() == 1
            tp.click('button[data-sub-mode="textReader"]')
            sm_tr_ok = "Text-Reader" in tp.inner_text("#view")
            tp.click('nav.nav button[data-tab="practice"]')
            tp.click('button[data-go-tab="shadowing"]')
            sm_sh_ok = tp.locator('button[data-sub-mode="speechCheck"]').count() == 1
            tp.click('button[data-sub-mode="speechCheck"]')
            sm_sc_ok = "Sprach-Check" in tp.inner_text("#view")
            ux_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 34: UX-Bereinigung (Hero, 18 Tools, Sub-Modes, Mehr 3 Gruppen, 0px)",
                lean_hero_ok and goal_before_wotd and more_grps == 3 and no_dup_ft and prac_count == 18
                and sm_scn_ok and sm_sim_ok and sm_par_ok and sm_tr_ok and sm_sh_ok and sm_sc_ok and ux_sw <= 1,
                f"hero={lean_hero_ok}, order={goal_before_wotd}, more={more_grps}, dupFT={not no_dup_ft}, prac={prac_count}, sub={sm_scn_ok}/{sm_sim_ok}/{sm_par_ok}/{sm_tr_ok}/{sm_sh_ok}/{sm_sc_ok}, overflow={ux_sw}px",
            )

            # Stufe 35: Finale Polierpunkte (DE/EN Parser & Shadowing, Toggle-All Lernen/Mehr, Filter Mehr)
            tp.click('nav.nav button[data-tab="learn"]')
            lt_ok = tp.locator("#learnToggleAll").count() == 1
            tp.click("#learnToggleAll")
            tp.click('nav.nav button[data-tab="more"]')
            mt_ok = tp.locator("#moreToggleAll").count() == 1 and tp.locator("#moreFilter").count() == 1
            tp.fill("#moreFilter", "Backup")
            mf_ok = tp.locator('#view button[data-go-tab="settings"]').count() == 1 and tp.locator('#view button[data-go-tab="exams"]').count() == 0
            tp.fill("#moreFilter", "")
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            tp.click('nav.nav button[data-tab="practice"]')
            tp.click('button[data-go-tab="parser"]')
            p_en = tp.inner_text("#view")
            p_en_ok = "Understand sentences offline" in p_en and "Parse" in p_en and "Zerlegen" not in p_en
            tp.click('nav.nav button[data-tab="practice"]')
            tp.click('button[data-go-tab="shadowing"]')
            sh_en = tp.inner_text("#view")
            sh_en_ok = "Shadowing Studio" in sh_en and "Record your voice" in sh_en and "Eigene Stimme aufnehmen" not in sh_en
            tp.click("#langToggle")
            tp.wait_for_timeout(80)
            st35_sw = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 35: Finale Polierpunkte (DE/EN Parser+Shadowing, Lernen/Mehr Controls, 0px)",
                lt_ok and mt_ok and mf_ok and p_en_ok and sh_en_ok and st35_sw <= 1,
                f"lt={lt_ok}, mt={mt_ok}, mf={mf_ok}, pEn={p_en_ok}, shEn={sh_en_ok}, overflow={st35_sw}px",
            )

            # Stufe 36: bestStreak, abgelaufene Streak beim Start, Streak-Schutz (Eisbloecke) & EN-Beispielsaetze
            st36 = tp.evaluate("""() => {
                const daysAgo = (n) => {
                    const d = new Date();
                    d.setDate(d.getDate() - n);
                    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
                };
                // 1) Abgelaufene Streak (vor 3 Tagen, selbst mit Eisblock) -> activeStreak() === 0
                state.streak = 7;
                state.bestStreak = 0;
                state.lastDay = daysAgo(3);
                state.streakFreezes = 1;
                const expiredVal = activeStreak();
                // 2) Vor 2 Tagen mit 1 Eisblock -> bleibt aktiv; mit 0 Eisbloecken -> 0
                state.lastDay = daysAgo(2);
                const freezeVal = activeStreak();
                state.streakFreezes = 0;
                const noFreezeVal = activeStreak();
                // 3) Import sichert bestStreak & streakFreezes
                applyImportedData({ ...state, streak: 4, bestStreak: 12, streakFreezes: 2, lastDay: daysAgo(0) });
                const impBest = state.bestStreak;
                const impFreeze = state.streakFreezes;
                // 4) Transfer-Code enthaelt bestStreak (bs), streak (sk) & streakFreezes (sf)
                const code = encodeTransferPayload('full');
                const decoded = decodeTransferPayload(code);
                const trOk = decoded.bs === 12 && decoded.sk === 4 && decoded.sf === 2;
                // 5) EN-Beispielsatz
                const prevLang = state.uiLang;
                state.uiLang = 'de';
                const exDe = getExample('words:ねこ');
                state.uiLang = 'en';
                const exEn = getExample('words:ねこ');
                state.uiLang = prevLang;
                const exOk = !!(exDe && exDe[1].includes('Katze') && exEn && exEn[1] === 'There is a cat.');
                return { expiredVal, freezeVal, noFreezeVal, impBest, impFreeze, trOk, exOk };
            }""")
            tp.click('nav.nav button[data-tab="review"]')
            tp.click('button[data-review-tab="stats"]')
            stats_txt = tp.inner_text("#view")
            rec_ok = "Rekord: 12 Tage" in stats_txt
            # Reload-Check fuer Migration & Reset beim Oeffnen
            tp.evaluate("""() => {
                const d = new Date(); d.setDate(d.getDate() - 4);
                state.streak = 9;
                state.bestStreak = 0;
                state.lastDay = [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
                return persistStateSnapshot(state);
            }""")
            tp.reload(wait_until="networkidle")
            tp.wait_for_selector("#view .hero")
            mig = tp.evaluate("() => ({ streak: state.streak, bestStreak: state.bestStreak, hero: document.querySelector('#view .hero').innerText })")
            mig_ok = mig["streak"] == 0 and mig["bestStreak"] == 9 and "0 🔥" in mig["hero"]
            check(
                "Stufe 36: bestStreak, abgelaufene Streak (Migration+Reset), Freeze & EN-Beispielsaetze",
                st36["expiredVal"] == 0 and st36["freezeVal"] == 7 and st36["noFreezeVal"] == 0
                and st36["impBest"] == 12 and st36["impFreeze"] == 2
                and st36["trOk"] and st36["exOk"] and rec_ok and mig_ok,
                f"st36={st36}, rec={rec_ok}, mig={mig_ok}",
            )

            # Stufe 37: Wegklickbarer Erststart-Einstellungshinweis vor dem Installieren
            tp.click('nav.nav button[data-tab="home"]')
            tp.evaluate("() => { _devHolidayId='none'; render(); }")
            tp.wait_for_selector("#homeSetupBanner")
            sb_ov = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            tp.click("#openSetupSettings")
            sb_set_ok = tp.locator("#appIconColor").count() == 1
            tp.click('nav.nav button[data-tab="home"]')
            tp.wait_for_selector("#dismissSetupHint")
            tp.click("#dismissSetupHint")
            sb_gone = tp.locator("#homeSetupBanner").count() == 0 and tp.evaluate("() => state.setupHintDismissed === true")
            check(
                "Stufe 37: Erststart-Einstellungshinweis (Start -> Einstellungen -> Wegklicken, 0px)",
                sb_set_ok and sb_gone and sb_ov <= 1,
                f"settings={sb_set_ok}, dismissed={sb_gone}, overflow={sb_ov}px",
            )

            # Stufe 38: Finale Fixes (EN Heute-Mix, navGroupForTab, Replay-XP, Sprach-Check, Auto-Weiter, Review-Gruppen, Tutorial Kap. 3)
            # 1) Heute-Mix komplett im EN-Modus
            tp.evaluate("() => { state.uiLang='en'; state.autoNext=false; syncStaticChromeLang(); startTodayMix(5); }")
            tp.wait_for_selector("#view .answers button")
            mix_len = tp.evaluate("() => todayMixState.items.length")
            mix_undef = False
            mix_bad_listen = False
            mix_de_particle = False
            for _ in range(mix_len):
                info = tp.evaluate("""() => {
                    const it = todayMixState.items[todayMixState.pos];
                    const btns = [...document.querySelectorAll('#view .answers button')].map(b => b.textContent.trim());
                    return {phase: it ? it.phase : '', kind: it ? it.kind : '', note: it ? it.note : '', btns, txt: document.querySelector('#view').innerText};
                }""")
                if "undefined" in info["txt"]:
                    mix_undef = True
                if info["phase"] == "listen" and any(len(b) <= 1 for b in info["btns"]):
                    mix_bad_listen = True
                if info["kind"] == "Particle" and any(ch in (info["note"] or "") for ch in "äöüÄÖÜß"):
                    mix_de_particle = True
                tp.locator("#view .answers button").first.click()
                tp.wait_for_selector("#mixNext")
                tp.click("#mixNext")
            mix_done = tp.locator("#mixHome").count() == 1
            tp.click("#mixHome")
            tp.evaluate("() => { state.uiLang='de'; syncStaticChromeLang(); render(); }")
            check(
                "Stufe 38: Heute-Mix EN-Modus (kein undefined, Hoer-Antworten >1 Zeichen, Partikel-Notiz EN)",
                mix_done and not mix_undef and not mix_bad_listen and not mix_de_particle,
                f"done={mix_done}, undef={mix_undef}, bad_listen={mix_bad_listen}, de_particle={mix_de_particle}",
            )

            # 2) navGroupForTab Highlighting fuer flashcards, srsCloze und report -> review
            tp.click('nav.nav button[data-tab="review"]')
            tp.click('button[data-review-tab="practice"]')
            tp.click("#reviewCardsStart")
            nav_fc = "selected" in (tp.get_attribute('nav.nav button[data-tab="review"]', "class") or "")
            tp.click('nav.nav button[data-tab="review"]')
            tp.click("#reviewClozeStart")
            nav_scz = "selected" in (tp.get_attribute('nav.nav button[data-tab="review"]', "class") or "")
            tp.click('nav.nav button[data-tab="review"]')
            tp.click('button[data-review-tab="stats"]')
            tp.click("#openReport")
            nav_rep = "selected" in (tp.get_attribute('nav.nav button[data-tab="review"]', "class") or "")
            check(
                "Stufe 38: navGroupForTab (flashcards, srsCloze, report -> review aktiv)",
                nav_fc and nav_scz and nav_rep,
                f"fc={nav_fc}, scz={nav_scz}, rep={nav_rep}",
            )

            # 3) Review-Tab Statistik ein-/zuklappen
            tp.click('nav.nav button[data-tab="review"]')
            tp.click('button[data-review-tab="stats"]')
            tp.wait_for_selector("#reviewToggleAll")
            tp.click("#reviewToggleAll")
            rev_closed = tp.evaluate("() => [...document.querySelectorAll('details[data-rev-group]')].every(d => !d.open)")
            tp.click("#reviewToggleAll")
            rev_open = tp.evaluate("() => [...document.querySelectorAll('details[data-rev-group]')].every(d => d.open)")
            rev_ov = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 38: Review-Statistik einklappbar (Alle zu / Alle auf, 0px)",
                rev_closed and rev_open and rev_ov <= 1,
                f"closed={rev_closed}, open={rev_open}, overflow={rev_ov}px",
            )

            # 4) Szenario Replay XP + Simulator Replay XP + Sprach-Check XP-Lock
            def play_first_scenario():
                tp.evaluate("() => { state.autoNext=false; scnState=null; tab='scenarios'; render(); }")
                tp.wait_for_selector("[data-scn-idx]")
                tp.locator("[data-scn-idx]").first.click()
                while tp.locator("[data-scn-opt]").count() > 0:
                    tp.locator("[data-scn-opt]").first.click()
                    tp.wait_for_selector("#scnNext")
                    tp.click("#scnNext")
                return tp.inner_text("#view")

            xp0 = tp.evaluate("() => { delete state.scenarioDone['konbini']; return state.xp; }")
            scn_t1 = play_first_scenario()
            xp1 = tp.evaluate("() => state.xp")
            scn_t2 = play_first_scenario()
            xp2 = tp.evaluate("() => state.xp")
            scn_ok = (xp1 - xp0 == 20) and ("+20 XP" in scn_t1) and (xp2 == xp1) and ("+20 XP" not in scn_t2)

            def play_first_sim():
                tp.evaluate("() => { state.autoNext=false; simState=null; tab='simulators'; render(); }")
                tp.wait_for_selector("[data-sim-start]")
                tp.locator("[data-sim-start]").first.click()
                while tp.locator("[data-sim-opt]").count() > 0:
                    tp.locator("[data-sim-opt]").first.click()
                    tp.wait_for_selector("#simNext")
                    tp.click("#simNext")
                return tp.inner_text("#view")

            sxp0 = tp.evaluate("() => { delete state.simDone['konbini_a1']; return state.xp; }")
            sim_t1 = play_first_sim()
            sxp1 = tp.evaluate("() => state.xp")
            sim_t2 = play_first_sim()
            sxp2 = tp.evaluate("() => state.xp")
            sim_ok = (sxp1 - sxp0 == 15) and ("+15 XP" in sim_t1) and (sxp2 == sxp1) and ("+15 XP" not in sim_t2)

            tp.evaluate("() => { speechCheckState=null; tab='speechCheck'; render(); }")
            tp.wait_for_selector("#scManualIn")
            no_dup_shadow = tp.locator("#scFallbackShadow").count() == 0
            cxp0 = tp.evaluate("() => state.xp")
            tp.fill("#scManualIn", "おはようございます")
            tp.click("#scCheckBtn")
            cxp1 = tp.evaluate("() => state.xp")
            tp.fill("#scManualIn", "おはようございます")
            tp.click("#scCheckBtn")
            cxp2 = tp.evaluate("() => state.xp")
            sc_ok = no_dup_shadow and (cxp1 - cxp0 == 10) and (cxp2 == cxp1)
            check(
                "Stufe 38: Gamification Replay-XP & Sprach-Check XP-Lock (ohne doppelten Button)",
                scn_ok and sim_ok and sc_ok,
                f"scn={scn_ok} ({xp1-xp0}/{xp2-xp1}), sim={sim_ok} ({sxp1-sxp0}/{sxp2-sxp1}), speech={sc_ok} ({cxp1-cxp0}/{cxp2-cxp1}, no_dup={no_dup_shadow})",
            )

            # 5) Auto-Weiter erweitert (SRS-Lueckentext)
            tp.evaluate("() => { state.autoNext=true; srsClozeState=null; tab='srsCloze'; render(); }")
            tp.wait_for_selector("[data-scz-opt]")
            ok_idx = tp.evaluate("() => srsClozeState.opts.indexOf(srsClozeState.items[0].word)")
            tp.locator(f'[data-scz-opt="{ok_idx}"]').click()
            tp.wait_for_timeout(1200)
            scz_pos = tp.evaluate("() => srsClozeState ? srsClozeState.pos : -1")
            tp.evaluate("() => { state.autoNext=false; }")
            check("Stufe 38: Auto-Weiter in SRS-Lueckentext", scz_pos == 1, f"pos={scz_pos}")

            # 6) Tutorial Kapitel 3 (DE & EN): Urlaubs-Pause unter Jetzt ueben / Practice now
            tp.evaluate("() => { state.uiLang='de'; openTutorial(2); }")
            tut_de = tp.inner_text("#tutorialModal")
            tut_de_ok = "Jetzt üben" in tut_de and tut_de.find("Urlaubs-Pause") < tut_de.find("Statistik & Reise")
            tp.evaluate("() => { state.uiLang='en'; openTutorial(2); }")
            tut_en = tp.inner_text("#tutorialModal")
            tut_en_ok = "Practice now" in tut_en and tut_en.find("vacation pause") < tut_en.find("Stats & Journey")
            tp.click("#tutClose")
            tp.evaluate("() => { state.uiLang='de'; syncStaticChromeLang(); render(); }")
            check(
                "Stufe 38: Tutorial Kapitel 3 Zuordnung Urlaubs-Pause (DE & EN)",
                tut_de_ok and tut_en_ok,
                f"de={tut_de_ok}, en={tut_en_ok}",
            )

            # === Stufe 39: Finale Audit-Regressionstests ===
            # 1) EN-Modus: Hoer-Diktat ohne deutschen Text & kein '-Ziel' in Listen/Hubs
            tp.evaluate("() => { state.uiLang='en'; syncStaticChromeLang(); dictIdxPos=0; dictResult=null; tab='dictation'; render(); }")
            tp.wait_for_selector("#dictCheck")
            tp.fill("#dictInput", "test")
            tp.click("#dictCheck")
            tp.wait_for_timeout(80)
            dict_en_res = tp.inner_text("#view")
            dict_en_ok = ("Match:" in dict_en_res) and not any(ch in dict_en_res for ch in "äöüÄÖÜß")
            ziel_leaks = []
            for check_tab in ("reading", "dialogue", "writing", "exams", "more"):
                tp.evaluate(f"() => {{ readingIndex=null; conversation=null; writingId=null; exam=null; tab='{check_tab}'; render(); }}")
                tp.wait_for_timeout(60)
                if "-Ziel" in tp.inner_text("#view"):
                    ziel_leaks.append(check_tab)
            tp.evaluate("() => { state.uiLang='de'; syncStaticChromeLang(); render(); }")
            check(
                "Stufe 39: EN-Diktat lokalisiert & kein '-Ziel' in EN-Ansichten",
                dict_en_ok and not ziel_leaks,
                f"dict_en_ok={dict_en_ok}, ziel_leaks={ziel_leaks}",
            )

            # 2) Replay-Streak: Szenario-Wiederholung setzt lastDay/activeStreak ohne Doppel-XP
            tp.evaluate("() => { state.lastDay='2000-01-01'; state.streak=3; state.scenarioDone=state.scenarioDone||{}; state.scenarioDone['konbini']=true; }")
            rxp0 = tp.evaluate("() => state.xp")
            play_first_scenario()
            rinfo = tp.evaluate("() => ({ xp: state.xp, lastDay: state.lastDay, today: today(), sk: activeStreak() })")
            check(
                "Stufe 39: Replay haelt Streak aktuell ohne XP-Farming (Szenario)",
                rinfo["xp"] == rxp0 and rinfo["lastDay"] == rinfo["today"] and rinfo["sk"] >= 1,
                f"xp={rxp0}->{rinfo['xp']}, lastDay={rinfo['lastDay']}, streak={rinfo['sk']}",
            )

            # 3) Live-Sync aller 5 Toggle-All-Buttons beim manuellen Einklappen
            toggle_sync = {}
            for hub_tab, btn_sel, det_sel, pre_js in [
                ("learn", "#learnToggleAll", "details.cat-group", "topicQuery='';"),
                ("practice", "#practiceToggleAll", "details[data-prac-group]", "practiceFilterQuery='';"),
                ("more", "#moreToggleAll", "details[data-more-group]", "moreFilterQuery='';"),
                ("games", "#gamesToggleAll", "details[data-game-group]", "gamesFilterQuery='';"),
                ("review", "#reviewToggleAll", "details[data-rev-group]", "window._reviewSubTab='stats';state.reviewSubTab='stats';"),
            ]:
                tp.evaluate(f"() => {{ {pre_js} tab='{hub_tab}'; render(); }}")
                tp.wait_for_selector(btn_sel)
                tp.evaluate(f"() => {{ document.querySelectorAll('{det_sel}').forEach(d => d.open = false); }}")
                tp.wait_for_timeout(80)
                lbl_closed = tp.inner_text(btn_sel).strip()
                tp.evaluate(f"() => {{ document.querySelectorAll('{det_sel}').forEach(d => d.open = true); }}")
                tp.wait_for_timeout(80)
                lbl_open = tp.inner_text(btn_sel).strip()
                toggle_sync[hub_tab] = (lbl_closed == "Alle auf" and lbl_open == "Alle zu")
            check(
                "Stufe 39: Live-Sync 'Alle auf / Alle zu' bei Einzel-Toggle in 5 Hubs",
                all(toggle_sync.values()),
                str(toggle_sync),
            )

            # 4) Tutorial-Updates: Kapitel 3 -> review, Kapitel 10 >= 5 Punkte
            tut_meta = tp.evaluate("() => ({ ch3Tab: TUTORIAL_STEPS[2].tab, ch10Len: TUTORIAL_STEPS[9].points.length, ch10EnLen: window.NIHONGO_EN.tutorial[9].points.length })")
            check(
                "Stufe 39: Tutorial Kapitel 3 (review) & Kapitel 10 aufgeteilt",
                tut_meta["ch3Tab"] == "review" and tut_meta["ch10Len"] >= 5 and tut_meta["ch10EnLen"] == tut_meta["ch10Len"],
                str(tut_meta),
            )

            # === Stufe 40: Optionale UX-Optimierungen ===
            # 1) Blitz in Mini-Games (speed) & Hoertests direkt in Praxis -> Hoeren & Sprechen
            tp.evaluate("() => { tab='practice'; practiceFilterQuery=''; render(); }")
            lc_direct = tp.locator('details[data-prac-group="speakListen"] button[data-go-tab="listeningComp"]').count() == 1
            blitz_removed_prac = tp.locator('button[data-go-tab="blitz"]').count() == 0
            tp.click('button[data-go-tab="games"]')
            blitz_in_games = tp.locator('details[data-game-group="speed"] #goBlitz').count() == 1
            tp.click("#goBlitz")
            tp.wait_for_selector("#bzStart")
            blitz_back_games = tp.locator('button[data-hub-back="games"]').count() == 1
            tp.click('button[data-hub-back="games"]')
            check(
                "Stufe 40a: Blitz in Mini-Games & Hoertests in Hoeren/Sprechen",
                lc_direct and blitz_removed_prac and blitz_in_games and blitz_back_games,
                f"lc={lc_direct}, blitz_removed={blitz_removed_prac}, in_games={blitz_in_games}, back={blitz_back_games}",
            )

            # 2) Spezial-Drills: 3 Referenz-Karten einklappbar (standardmaessig zu)
            tp.evaluate("() => { drillState=null; tab='drills'; render(); }")
            drill_refs = tp.locator("details[data-drill-ref]")
            dr_cnt = drill_refs.count()
            dr_closed = tp.evaluate("() => [...document.querySelectorAll('details[data-drill-ref]')].every(d => !d.open)")
            tp.locator('details[data-drill-ref="pitch"] > summary').click()
            dr_opened = tp.locator('details[data-drill-ref="pitch"]').evaluate("d => d.open")
            dr_ov = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 40b: Spezial-Drills Referenzen einklappbar (0px Overflow)",
                dr_cnt == 3 and dr_closed and dr_opened and dr_ov <= 1,
                f"cnt={dr_cnt}, closed={dr_closed}, opened={dr_opened}, overflow={dr_ov}px",
            )

            # 3) Auto-Weiter in Dialog, Lesetext & Hoerverstaendnis
            tp.evaluate("() => { state.autoNext=true; conversation={index:0,pos:0,score:0,selected:null,order:null}; tab='dialogue'; render(); }")
            tp.wait_for_selector("[data-dialog-answer]")
            d_ok = tp.evaluate("() => conversation.order.findIndex(o => o.correct)")
            tp.locator(f'[data-dialog-answer="{d_ok}"]').click()
            tp.wait_for_timeout(1150)
            d_pos = tp.evaluate("() => conversation ? conversation.pos : -1")

            tp.evaluate("() => { readingIndex=0; readingAnswered=null; tab='reading'; render(); }")
            tp.wait_for_selector("[data-reading]")
            r_ok = tp.evaluate("() => stories[0][4].indexOf(stories[0][5])")
            tp.locator(f'[data-reading="{r_ok}"]').click()
            tp.wait_for_timeout(1150)
            r_idx = tp.evaluate("() => readingIndex")

            tp.evaluate("() => { tab='listeningComp'; startListeningComp(''); }")
            tp.wait_for_selector("[data-lc-ans]")
            l_ok = tp.evaluate("() => listeningComp.order[0][7]")
            tp.locator(f'[data-lc-ans="{l_ok}"]').click()
            tp.wait_for_timeout(1150)
            l_pos = tp.evaluate("() => listeningComp ? listeningComp.pos : -1")
            tp.evaluate("() => { state.autoNext=false; listeningComp=null; conversation=null; readingIndex=null; }")
            check(
                "Stufe 40c: Auto-Weiter in Dialog, Lesetext & Hoerverstaendnis",
                d_pos == 1 and r_idx == 1 and l_pos == 1,
                f"dialog_pos={d_pos}, reading_idx={r_idx}, lc_pos={l_pos}",
            )

            # === Stufe 41: Tiefen-Audit Invarianten ===
            # 1) Generische STUDY_PLANS-Invariante: jede unit-ID existiert
            sp_audit = tp.evaluate(
                """() => {
                    const ids = new Set(units.map(u => u.id));
                    const missing = [];
                    for (const p of STUDY_PLANS) {
                        for (const d of p.days) {
                            if (d.unit && !ids.has(d.unit)) missing.push(p.id + ':' + d.unit);
                        }
                    }
                    activeStudyPlanId = 'travel14';
                    tab = 'roadmap'; render();
                    const hasNextUnitBtn = !!document.querySelector('[data-sp-unit]');
                    return { missing, hasDay1Btn: hasNextUnitBtn };
                }"""
            )
            check(
                "Stufe 41a: Alle STUDY_PLANS unit-IDs existieren & Lektion-Button sichtbar",
                len(sp_audit["missing"]) == 0 and sp_audit["hasDay1Btn"],
                f"missing={sp_audit['missing']}, day1Btn={sp_audit['hasDay1Btn']}",
            )

            # 2) Persistenter Zurueck-Button nach In-View-Suche/Filter in 4 Listen
            back_ok = {}
            for ltab, input_sel, qval, expect_hub in [
                ("dict", "#dictSearch", "ねこ", "more"),
                ("reading", "#readingSearch", "あさ", "practice"),
                ("dialogue", "#dialogSearch", "Café", "practice"),
                ("grammar", "#grammarSearch", "から", "practice"),
            ]:
                tp.evaluate(f"() => {{ readingIndex=null; conversation=null; grammarPractice=null; tab='{ltab}'; render(); }}")
                tp.wait_for_selector(input_sel)
                tp.fill(input_sel, qval)
                tp.wait_for_timeout(80)
                cnt = tp.locator(f'button[data-hub-back="{expect_hub}"]').count()
                if cnt == 1:
                    tp.click(f'button[data-hub-back="{expect_hub}"]')
                    tp.wait_for_timeout(60)
                    back_ok[ltab] = tp.evaluate("() => tab") == expect_hub
                else:
                    back_ok[ltab] = False
            check(
                "Stufe 41b: Zurueck-Button bleibt nach Suche erhalten & funktioniert",
                all(back_ok.values()),
                str(back_ok),
            )

            # 3) Globale Suche findet Blitz & Karteikarten; Blitz/Canvas filtern A1/A2
            tp.click("#openSearch")
            tp.fill("#globalSearchInput", "Blitz")
            gs_blitz = tp.locator('[data-gs-tab="blitz"]').count() == 1
            tp.fill("#globalSearchInput", "Karteikarten")
            gs_fc = tp.locator('[data-gs-tab="flashcards"]').count() == 1
            tp.click("#gsClose")

            tp.evaluate("() => { state.enabledLevels={A1:true,A2:true,B1:false,B2:false}; blitzCat='B2'; canvasCat='b2k'; tab='blitz'; render(); }")
            bz_no_b = tp.locator('[data-bzcat="B1"]').count() == 0 and tp.locator('[data-bzcat="B2"]').count() == 0
            tp.evaluate("() => { tab='canvas'; render(); }")
            cv_no_b = tp.locator('[data-cc="b1k"]').count() == 0 and tp.locator('[data-cc="b2k"]').count() == 0
            tp.evaluate("() => { state.enabledLevels={A1:true,A2:true,B1:true,B2:true}; canvasCat='hira'; blitzCat='A1'; }")
            check(
                "Stufe 41c: Globale Suche (Blitz/Karten) & A1/A2-Filter in Blitz/Canvas",
                gs_blitz and gs_fc and bz_no_b and cv_no_b,
                f"gs_blitz={gs_blitz}, gs_fc={gs_fc}, bz_no_b={bz_no_b}, cv_no_b={cv_no_b}",
            )

            # === Stufe 42: Design-Polierpunkte (Ueben 0-faellig & Lernen card prac-group) ===
            tp.evaluate("() => { const bk = state.reviewSchedule; state.reviewSchedule = {}; window._reviewSubTab='practice'; state.reviewSubTab='practice'; tab='review'; render(); window._bkRS = bk; }")
            zero_due_ok = tp.locator("#reviewStart").count() == 0 and tp.locator("#reviewMixFallback").count() == 1
            tp.evaluate("() => { state.reviewSchedule = window._bkRS || {}; delete window._bkRS; topicQuery=''; tab='learn'; render(); }")
            learn_styled = tp.evaluate("() => [...document.querySelectorAll('details.cat-group')].every(d => d.classList.contains('card') && d.classList.contains('prac-group'))")
            learn_ov = tp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            check(
                "Stufe 42: Ueben ohne deaktivierten 0-Button & Lernen im card prac-group Stil",
                zero_due_ok and learn_styled and learn_ov <= 1,
                f"zero_due_ok={zero_due_ok}, learn_styled={learn_styled}, overflow={learn_ov}px",
            )

            # === Stufe 43: Edge-Cases (renderCustom EN + Auto-Weiter, veTitle A11y) ===
            tp.evaluate("""() => {
                window._bkCW = state.customWords;
                state.customWords = [{ id: 'cw_test1', jp: 'てすと', de: 'Testword', rom: 'tesuto', deck: 'Allgemein' }];
                state.uiLang = 'en'; state.autoNext = true; customQuizState = null; customDeckFilter = '';
                tab = 'custom'; render();
            }""")
            cw_en_list = tp.inner_text("#view")
            cw_gen_ok = "General" in cw_en_list and "Allgemein" not in cw_en_list
            tp.click("#customPractice")
            tp.wait_for_selector("[data-cq-ans]")
            cw_opts = tp.evaluate("() => customQuizState.options")
            cw_ok_idx = cw_opts.index("Testword")
            cw_no_de = not any("Katze" in o or any(ch in o for ch in "äöüÄÖÜß") for o in cw_opts)
            tp.locator(f'[data-cq-ans="{cw_ok_idx}"]').click()
            tp.wait_for_timeout(1150)
            cw_auto_pos = tp.evaluate("() => customQuizState ? customQuizState.pos : -1")
            tp.evaluate("""() => {
                state.customWords = window._bkCW || []; delete window._bkCW;
                customQuizState = null; state.autoNext = false; state.uiLang = 'de'; syncStaticChromeLang();
                openVocabEditModal(itemId(units[2], 0));
            }""")
            ve_title_ok = tp.locator("#vocabEditModal #veTitle").count() == 1
            tp.click("#veClose")
            check(
                "Stufe 43: Eigene Vokabeln EN (General, Distraktoren, Auto-Weiter) & #veTitle A11y",
                cw_gen_ok and cw_no_de and cw_auto_pos == 1 and ve_title_ok,
                f"gen={cw_gen_ok}, no_de={cw_no_de}, auto_pos={cw_auto_pos}, veTitle={ve_title_ok}",
            )

            # === Stufe 44: Hoer-Tools Zurueck-Navigation & enabledLevels-Filterung ===
            tp.evaluate("() => { state.enabledLevels={A1:true,A2:true,B1:true,B2:true}; tab='listeningComp'; startListeningComp(''); }")
            lc_has_back = tp.locator('button[data-hub-back="practice"]').count() == 1
            tp.evaluate("() => { listeningComp.pos = listeningComp.order.length; renderListeningComp(); }")
            lc_done_back_txt = tp.inner_text("#lcBack")
            lc_done_back_ok = ("Zur Praxis" in lc_done_back_txt) and ("Grammatik" not in lc_done_back_txt)

            tp.evaluate("() => { state.enabledLevels={A1:true,A2:true,B1:false,B2:false}; tab='listeningComp'; startListeningComp(''); }")
            lc_no_b_chips = tp.locator('[data-lc-level="B1"]').count() == 0 and tp.locator('[data-lc-level="B2"]').count() == 0
            lc_only_a = tp.evaluate("() => listeningComp.order.every(t => t[1] === 'A1' || t[1] === 'A2')")

            tp.evaluate("() => { dictIdxPos=0; tab='dictation'; render(); }")
            dc_only_a = tp.evaluate("() => { const dcEn=listeningTasks.filter(x=>isLevelEnabled(x[1])); return dcEn.length>0 && dcEn.every(x=>x[1]==='A1'||x[1]==='A2') && !/\\bB[12]\\b/.test(document.querySelector('#view').innerText); }")

            tp.evaluate("() => { commuterSource='B2'; tab='commuter'; render(); }")
            cm_no_b = tp.locator('#cmSrc option[value="B1"]').count() == 0 and tp.locator('#cmSrc option[value="B2"]').count() == 0

            mix_only_a = tp.evaluate("""() => {
                startTodayMix(5);
                const lItems = todayMixState.items.filter(it => it.phase === 'listen');
                return lItems.length > 0 && lItems.every(it => {
                    const t = listeningTasks.find(x => x[3] === it.audio);
                    return t && (t[1] === 'A1' || t[1] === 'A2');
                });
            }""")
            tp.evaluate("() => { state.enabledLevels={A1:true,A2:true,B1:true,B2:true}; listeningComp=null; todayMixState=null; commuterSource='A1'; dictIdxPos=0; }")
            check(
                "Stufe 44: Hoer-Tools (Zurueck zur Praxis & A1/A2-Filter in Listening/Diktat/Pendler/Mix)",
                lc_has_back and lc_done_back_ok and lc_no_b_chips and lc_only_a and dc_only_a and cm_no_b and mix_only_a,
                f"back={lc_has_back}, doneBack={lc_done_back_ok}, noBChips={lc_no_b_chips}, lcOnlyA={lc_only_a}, dcOnlyA={dc_only_a}, cmNoB={cm_no_b}, mixOnlyA={mix_only_a}",
            )

            # === Issue #49: Cache-Invalidierung, enabledLevels-Konsistenz & Lifecycle-Cleanup ===
            res49 = tp.evaluate("""() => {
                // 1) Cache invalidation covers _kanjiFamIdx & _vocabIdx
                kanjiFamIndex();
                vocabIndex();
                const hadCaches = _kanjiFamIdx !== null && _vocabIdx !== null;
                invalidateVocabCaches();
                const clearedCaches = _kanjiFamIdx === null && _vocabIdx === null;

                // 2) enabledLevels = A1+A2 only
                state.enabledLevels = { A1: true, A2: true, B1: false, B2: false };
                memLevel = 'B2';
                tab = 'games';
                startMemory('B2');
                const memCards = document.querySelectorAll('.mem-card').length;
                const memNoB = !document.querySelector('[data-mem-lvl="B1"]') && !document.querySelector('[data-mem-lvl="B2"]');

                const fcSrcs = fcSources().map(x => x[0]);
                const fcNoB = !fcSrcs.includes('B1') && !fcSrcs.includes('B2');
                const fcMixOk = buildFcPool('mix').every(p => isLevelEnabled(wordLevel(p.unit, p.index)));

                sentenceLevel = 'B2';
                tab = 'grammar';
                startSentencePractice('B2');
                const sentOnlyA = sentencePractice && sentencePractice.order.length > 0 && sentencePractice.order.every(i => isLevelEnabled(sentenceExercises[i].level || 'A1'));
                const sentNoB = !document.querySelector('[data-sent-lvl="B1"]') && !document.querySelector('[data-sent-lvl="B2"]');
                sentencePractice = null;

                dictLevel = 'B2';
                tab = 'dict';
                renderDictionary();
                const dictNoB = !document.querySelector('[data-dlvl="B1"]') && !document.querySelector('[data-dlvl="B2"]') && dictLevel === '';

                startWeaknessFocus();
                const weakOnlyA = session && session.pairs.length > 0 && session.pairs.every(p => isLevelEnabled(wordLevel(p.unit, p.index)));
                session = null;

                // 3) activeNavigationFlow & resetActiveViews
                readingIndex = 0;
                const flowRead = activeNavigationFlow() === 'reading:0';
                exam = { level: 'A1' };
                conversation = { index: 0 };
                resetActiveViews();
                const resetOk = exam === null && conversation === null && readingIndex === null && showCardKeyHandler === null;

                // 4) Custom deck & custom word reference cleanup
                const dk = createCustomDeck('CleanupDeck49');
                const cwId = 'cw_test49';
                state.customWords.push({ id: cwId, jp: 'テスト四十九', de: 'Test 49', rom: '', deck: 'Allgemein' });
                toggleKeyInDeck(dk.id, 'cw->' + cwId);
                state.reviewSchedule['cw->' + cwId] = { due: today(), interval: 1, ease: 2.2, reps: 0 };
                state.miss['cw->' + cwId] = 2;
                state.gamePool = 'deck:' + dk.id;
                tab = 'custom';
                renderCustom();
                const delCwBtn = document.querySelector(`[data-cwdel="${cwId}"]`);
                if (delCwBtn) delCwBtn.click();
                const cwClean = !state.customWords.some(w => w.id === cwId)
                    && !(state.customDecks.find(d => d.id === dk.id)?.keys || []).includes('cw->' + cwId)
                    && !('cw->' + cwId in (state.reviewSchedule || {}))
                    && !('cw->' + cwId in (state.miss || {}));
                deleteCustomDeck(dk.id);
                const poolReset = state.gamePool === 'all';

                // Restore defaults
                state.enabledLevels = { A1: true, A2: true, B1: true, B2: true };
                resetActiveViews();
                tab = 'home';
                render();
                return { hadCaches, clearedCaches, memCards, memNoB, fcNoB, fcMixOk, sentOnlyA, sentNoB, dictNoB, weakOnlyA, flowRead, resetOk, cwClean, poolReset };
            }""")
            check(
                "Issue #49: Caches, enabledLevels, activeNavigationFlow & Cleanup",
                all([
                    res49["hadCaches"], res49["clearedCaches"],
                    res49["memCards"] == 12, res49["memNoB"],
                    res49["fcNoB"], res49["fcMixOk"],
                    res49["sentOnlyA"], res49["sentNoB"],
                    res49["dictNoB"], res49["weakOnlyA"],
                    res49["flowRead"], res49["resetOk"],
                    res49["cwClean"], res49["poolReset"],
                ]),
                str(res49),
            )

            # === Issue #50: Nicht-blockierende Hinweise & IME-stabile Live-Suche ===
            tp.evaluate("""() => {
                state.vocabOverrides = state.vocabOverrides || {};
                state.vocabOverrides[itemId(units[2], 0)] = { de: 'Katze50', en: 'Cat50', rom: 'neko' };
                state.journal = state.journal || {};
                state.journal[1] = 'テスト日記五十';
            }""")
            ime_views = [
                ("games", "#gamesFilter", "mem"),
                ("more", "#moreFilter", "dic"),
                ("practice", "#practiceFilter", "dia"),
                ("grammar", "#grammarSearch", "から"),
                ("dict", "#dictSearch", "ねこ"),
                ("travelGuide", "#travelSearch", "みち"),
                ("reading", "#readingSearch", "あさ"),
                ("dialogue", "#dialogSearch", "ca"),
                ("journal", "#jSearch", "テスト"),
                ("overrides", "#ovSearch", "Katze"),
                ("kanjiFam", "#kfSearch", "日"),
            ]
            ime_stable = {}
            for vtab, sel, val in ime_views:
                tp.evaluate(f"() => {{ readingIndex=null; conversation=null; grammarPractice=null; kanjiQuizState=null; showCardPhrase=null; tab='{vtab}'; render(); }}")
                tp.wait_for_selector(sel)
                same_node = tp.evaluate(
                    """([sel, val]) => {
                        const el1 = document.querySelector(sel);
                        if (!el1) return false;
                        el1.focus();
                        el1.value = val.slice(0, 1);
                        el1.dispatchEvent(new Event('input', { bubbles: true }));
                        const el2 = document.querySelector(sel);
                        el2.value = val;
                        el2.dispatchEvent(new Event('input', { bubbles: true }));
                        const el3 = document.querySelector(sel);
                        return el1 === el2 && el2 === el3 && document.activeElement === el1;
                    }""",
                    [sel, val],
                )
                ime_stable[vtab] = same_node
            tp.evaluate("""() => {
                gamesFilterQuery = ''; moreFilterQuery = ''; practiceFilterQuery = '';
                grammarQuery = ''; dictQuery = ''; travelQuery = ''; readingQuery = '';
                dialogQuery = ''; journalSearch = ''; ovQuery = ''; kanjiFamQuery = '';
                delete state.vocabOverrides[itemId(units[2], 0)];
                delete state.journal[1];
                tab = 'home'; render();
            }""")
            check(
                "Issue #50: Alle 11 Live-Suchfelder behalten ihre DOM-Node-Identitaet (IME-stabil)",
                all(ime_stable.values()),
                str(ime_stable),
            )

            # === Issue #39: Konsistente DE/EN Zahlen-, Datums-, Anfuehrungszeichen- & ICS-Formatierung ===
            res39 = tp.evaluate("""() => {
                state.uiLang = 'de'; syncStaticChromeLang(); tab = 'home'; render();
                const deHome = document.querySelector('#view').innerText;
                const deDate = fmtDateDayMonth(5, 3);
                const deQuote = fmtQuote('Test');
                const deKanaTask = buildKanaConfTasks('len')[0].prompt;
                const deIcsName = tr('ui.ics.filename');
                state.uiLang = 'en'; syncStaticChromeLang(); tab = 'home'; render();
                const enHome = document.querySelector('#view').innerText;
                const enDate = fmtDateDayMonth(5, 3);
                const enDateNorm = normNumAnswer('date', '3/5');
                const enQuote = fmtQuote('Test');
                const enKanaTask = buildKanaConfTasks('len')[0].prompt;
                const enIcsName = tr('ui.ics.filename');
                openGlobalSearch();
                const inp = document.querySelector('#globalSearchInput');
                inp.value = 'zzzznotfound39';
                inp.dispatchEvent(new Event('input', { bubbles: true }));
                const enGsEmpty = document.querySelector('#gsResults').innerText;
                document.querySelector('#gsClose').click();
                state.uiLang = 'de'; syncStaticChromeLang(); tab = 'home'; render();
                return {
                    deNum: deHome.includes('5.479'),
                    enNum: enHome.includes('5,479'),
                    deDate, enDate, enDateNorm,
                    deQuote, enQuote,
                    deKanaQuote: deKanaTask.startsWith('„') && deKanaTask.endsWith('“'),
                    enKanaQuote: enKanaTask.startsWith('“') && enKanaTask.endsWith('”'),
                    enGsQuote: enGsEmpty.includes('“zzzznotfound39”') && !enGsEmpty.includes('„'),
                    deIcsName, enIcsName,
                };
            }""")
            check(
                "Issue #39: Konsistente DE/EN Formatierung (Zahlen, Datum, Anfuehrungszeichen, ICS)",
                res39["deNum"] and res39["enNum"]
                and res39["deDate"] == "5.3." and res39["enDate"] == "3/5" and res39["enDateNorm"] == "5.3"
                and res39["deQuote"] == "„Test“" and res39["enQuote"] == "“Test”"
                and res39["deKanaQuote"] and res39["enKanaQuote"] and res39["enGsQuote"]
                and res39["deIcsName"] == "nihongo-erinnerung.ics" and res39["enIcsName"] == "nihongo-reminder.ics",
                str(res39),
            )

            tc.close()

            # === Issue #35: Vollstaendige E2E-Klickflows fuer Kern-Lernmodi, Mini-Games, Shortcuts & Dark Mode ===
            i35_ctx = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            i35_console: list[str] = []
            i35_pageerr: list[str] = []
            try:
                p35 = i35_ctx.new_page()
                p35.set_default_timeout(15000)
                p35.on("dialog", lambda d: d.accept())
                p35.on("console", lambda m: i35_console.append(m.text) if m.type == "error" else None)
                p35.on("pageerror", lambda e: i35_pageerr.append(str(e)))
                p35.goto(url, wait_until="networkidle")
                p35.wait_for_selector("#continue")

                # 1) Home #continue -> Lektionsliste -> 4-Schritt-Lektionsflow (Intro -> Karten -> 5 Fragen -> Ergebnis)
                p35.click("#continue")
                p35.wait_for_selector("button[data-lesson]")
                p35.locator("button[data-lesson]").first.click()
                p35.wait_for_selector("#lessonNext")
                p35.click("#lessonNext")
                for _ in range(5):
                    p35.wait_for_selector("#cardNext")
                    p35.click("#cardNext")
                for _ in range(5):
                    p35.wait_for_selector("button[data-choice]")
                    p35.locator("button[data-choice]").first.click()
                    p35.wait_for_selector("#testNext")
                    p35.click("#testNext")
                p35.wait_for_selector("#lessonExit")
                lesson_res_ok = p35.locator("#lessonAction").count() == 1 and "4/4" in p35.inner_text("#view")
                p35.click("#lessonExit")
                p35.wait_for_selector("#lessonBack")
                p35.click("#lessonBack")
                p35.wait_for_selector("details.prac-group")
                check(
                    "Issue #35a: Home #continue -> 4-Schritt-Lektion per UI-Klick bis Ergebnis",
                    lesson_res_ok,
                    f"result4of4={lesson_res_ok}",
                )

                # 2) Alle 6 Grammatik-Sub-Trainer per UI-Klick
                p35.click('nav.nav button[data-tab="practice"]')
                p35.click('button[data-go-tab="grammar"]')
                p35.wait_for_selector("#grammarStart")
                g6 = {}
                p35.click("#grammarStart")
                p35.wait_for_selector("#view .answers button")
                p35.locator("#view .answers button").first.click()
                g6["grammar"] = p35.locator("#grammarExit").count() == 1
                p35.click("#grammarExit")
                p35.wait_for_selector("#sentenceStart")
                p35.click("#sentenceStart")
                p35.wait_for_selector("[data-sentence-token]")
                tok_cnt = p35.locator("[data-sentence-token]").count()
                for _ in range(tok_cnt):
                    p35.locator("[data-sentence-token]:not([disabled])").first.click()
                p35.click("#sentenceCheck")
                g6["sentence"] = p35.locator("#sentenceNext").count() == 1
                p35.click("#sentenceExit")
                p35.wait_for_selector("#clozeStart")
                p35.click("#clozeStart")
                p35.wait_for_selector("[data-cloze]")
                p35.locator("[data-cloze]").first.click()
                g6["cloze"] = p35.locator("#clozeNext").count() == 1
                p35.click("#clozeExit")
                p35.wait_for_selector("#typingStart")
                p35.click("#typingStart")
                p35.wait_for_selector("#typingAnswer")
                p35.fill("#typingAnswer", "わたしは がくせいです。")
                p35.click("#typingCheck")
                g6["typing"] = p35.locator("#typingNext").count() == 1
                p35.click("#typingExit")
                p35.wait_for_selector("#listeningStart")
                p35.click("#listeningStart")
                p35.wait_for_selector("#listeningPlay")
                p35.click("#listeningPlay")
                p35.wait_for_selector("#listeningReveal")
                p35.click("#listeningReveal")
                p35.locator("[data-listening-choice]").first.click()
                g6["listening"] = p35.locator("#listeningNext").count() == 1
                p35.click("#listeningExit")
                p35.wait_for_selector("#listenCompStart")
                p35.click("#listenCompStart")
                p35.wait_for_selector("[data-lc-ans]")
                p35.locator("[data-lc-ans]").first.click()
                g6["listenComp"] = p35.locator("#lcNext").count() == 1
                p35.click("#lcExit")
                check(
                    "Issue #35b: Alle 6 Grammatik-Trainer per UI-Klick durchlaufen",
                    all(g6.values()),
                    str(g6),
                )

                # 3) Review-Aktionen, Deck-Picker-Modal, Wochenplan-Navigation & 4-teiliger Pruefungsdurchlauf
                p35.evaluate("""() => {
                    const u = units[2];
                    for (let i = 0; i < 4; i++) {
                        const k = itemId(u, i);
                        state.reviewSchedule[k] = { due: '2020-01-01', interval: 1, ease: 2.2, step: 0, lapses: 1 };
                        state.miss[k] = 2;
                        state.bookmarks[k] = true;
                    }
                    save();
                }""")
                p35.click('nav.nav button[data-tab="review"]')
                rev_ok = {}
                for btn_sel, key_name in [
                    ("#reviewStart", "review"),
                    ("#probStart", "prob"),
                    ("#focusWeakBtn", "weak"),
                    ("#confusionDrillBtn", "confusion"),
                ]:
                    p35.wait_for_selector(btn_sel)
                    p35.click(btn_sel)
                    p35.wait_for_selector("[data-answer]")
                    p35.locator("[data-answer]").first.click()
                    rev_ok[key_name] = p35.locator("#next").count() == 1
                    p35.click("#quit")
                p35.click('nav.nav button[data-tab="more"]')
                p35.click('button[data-go-tab="dict"]')
                p35.wait_for_selector("#dictPracticeBm")
                p35.click("#dictPracticeBm")
                p35.wait_for_selector("[data-answer]")
                p35.locator("[data-answer]").first.click()
                rev_ok["dictBm"] = p35.locator("#next").count() == 1
                p35.click("#quit")
                p35.wait_for_selector("[data-ddeck]")
                p35.locator("[data-ddeck]").first.click()
                p35.wait_for_selector("#deckPickerModal #dkmNew")
                p35.fill("#dkmNew", "E2EDeck35")
                p35.click("#dkmAdd")
                deck_checked = p35.locator("#deckPickerModal [data-dkm-tog].done").count() >= 1
                p35.click("#dkmClose")
                p35.click('nav.nav button[data-tab="more"]')
                p35.click('button[data-go-tab="custom"]')
                p35.wait_for_selector("[data-dk-qz]")
                p35.locator("[data-dk-qz]").first.click()
                p35.wait_for_selector("[data-answer]")
                rev_ok["deckQuiz"] = deck_checked and p35.locator("[data-answer]").count() >= 2
                p35.click("#quit")

                p35.click('nav.nav button[data-tab="more"]')
                p35.click('button[data-go-tab="roadmap"]')
                p35.wait_for_selector("#weekNext")
                p35.click('button[data-mark="quiz"]')
                p35.click("#weekNext")
                w_after_next = p35.evaluate("() => weekNumber()")
                p35.click("#weekPrev")
                w_after_prev = p35.evaluate("() => weekNumber()")
                rev_ok["roadmap"] = w_after_next == w_after_prev + 1

                p35.click('nav.nav button[data-tab="more"]')
                p35.click('button[data-go-tab="exams"]')
                p35.wait_for_selector('button[data-exam="0"]')
                p35.click('button[data-exam="0"]')
                for _ in range(40):
                    if p35.locator("#examWriting").count() > 0:
                        p35.fill("#examWriting", "わたしは まいにち にほんごを べんきょうします。たのしいです。")
                        p35.click("#examFinish")
                        break
                    if p35.locator("[data-exam-answer]").count() > 0:
                        p35.locator("[data-exam-answer]").first.click()
                        p35.click("#examNext")
                    elif p35.locator("[data-ex-l]").count() > 0:
                        p35.locator("[data-ex-l]").first.click()
                        p35.click("#examNext")
                    elif p35.locator("[data-ex-r]").count() > 0:
                        p35.locator("[data-ex-r]").first.click()
                        p35.click("#examNext")
                    else:
                        break
                exam_saved = p35.evaluate("() => !!(state.examDetails && state.examDetails.A1 && typeof state.examDetails.A1.pct === 'number')")
                rev_ok["exam4Part"] = exam_saved
                check(
                    "Issue #35c: Review-Aktionen, Deck-Picker, Wochenplan & 4-teilige Pruefung per UI-Klick",
                    all(rev_ok.values()),
                    str(rev_ok),
                )

                # 4) Mini-Games: Abschluss (Sieg/Game-Over), Highscore, Replay, Control-Audit & EN-Check
                p35.click('nav.nav button[data-tab="practice"]')
                p35.click('button[data-go-tab="games"]')
                p35.wait_for_selector("#goMemory")
                p35.click("#goMemory")
                p35.wait_for_selector(".mem-card")
                xp_before_mem = p35.evaluate("() => state.xp")
                pair_indices = p35.evaluate("""() => {
                    const map = {};
                    gameState.cards.forEach((c, idx) => { (map[c.pairId] = map[c.pairId] || []).push(idx); });
                    return Object.values(map);
                }""")
                for a_idx, b_idx in pair_indices:
                    p35.click(f'[data-mem-idx="{a_idx}"]')
                    p35.click(f'[data-mem-idx="{b_idx}"]')
                p35.wait_for_selector("#memAgain")
                mem_hi = p35.evaluate("() => gameHighs().memory || 0")
                mem_xp_gain = p35.evaluate("() => state.xp") > xp_before_mem
                p35.click("#memAgain")
                mem_replayed = p35.evaluate("() => gameState && gameState.kind === 'memory' && gameState.matched.length === 0")
                p35.click("#gameBackHub")

                p35.wait_for_selector("#goTf")
                p35.click("#goTf")
                p35.wait_for_selector("#tfTrue")
                for _ in range(2):
                    is_ok = p35.evaluate("() => gameState.card.ok")
                    p35.click("#tfTrue" if is_ok else "#tfFalse")
                for _ in range(4):
                    if p35.locator("#tfAgain").count() > 0:
                        break
                    is_ok = p35.evaluate("() => gameState && gameState.card ? gameState.card.ok : null")
                    if is_ok is None:
                        break
                    try:
                        p35.click("#tfFalse" if is_ok else "#tfTrue", timeout=3000)
                    except Exception:
                        if p35.locator("#tfAgain").count() > 0:
                            break
                        raise
                p35.wait_for_selector("#tfAgain")
                tf_hi = p35.evaluate("() => gameHighs().tf || 0")
                p35.click("#tfAgain")
                tf_replayed = p35.evaluate("() => gameState && gameState.kind === 'tf' && !gameState.over")
                p35.click("#gameBackHub")

                p35.wait_for_selector("#goMatch5")
                p35.click("#goMatch5")
                p35.wait_for_selector('[data-m5-side="l"]')
                for mid in range(5):
                    p35.click(f'[data-m5-side="l"][data-m5-id="{mid}"]')
                    p35.click(f'[data-m5-side="r"][data-m5-id="{mid}"]')
                p35.wait_for_selector("#m5Again")
                m5_hi = p35.evaluate("() => gameHighs().match5 || 0")
                p35.click("#m5Again")
                m5_replayed = p35.evaluate("() => gameState && gameState.kind === 'match5' && !gameState.over")
                p35.click("#gameBackHub")

                game_audits_ok = {}
                p35.click("#langToggle")  # -> EN
                for gid in ["#goMemory", "#goTf", "#goMatch5", "#goWordle", "#goSuchsel", "#goScrabble"]:
                    p35.wait_for_selector(gid)
                    p35.click(gid)
                    p35.wait_for_timeout(80)
                    aud = audit_controls(p35)
                    ov = p35.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                    game_audits_ok[gid] = (
                        not aud["small"] and not aud["unnamed"] and not aud["duplicateIds"] and not aud["aria"] and ov <= 1
                    )
                    p35.click("#gameBackHub")
                p35.click("#langToggle")  # -> DE
                check(
                    "Issue #35d: Mini-Games Abschluss, Highscores, Replay, A11y-Audit & EN-Modus",
                    mem_hi > 0 and mem_xp_gain and mem_replayed
                    and tf_hi > 0 and tf_replayed
                    and m5_hi > 0 and m5_replayed
                    and all(game_audits_ok.values()),
                    f"mem={mem_hi}/{mem_xp_gain}/{mem_replayed}, tf={tf_hi}/{tf_replayed}, m5={m5_hi}/{m5_replayed}, audits={game_audits_ok}",
                )

                # 5) Tastatur-Shortcuts, Touch-Swipe (Karteikarten) & Dark-Mode-A11y-Check
                p35.click('nav.nav button[data-tab="home"]')
                p35.keyboard.press("Control+k")
                p35.wait_for_selector("#globalSearchModal")
                gs_ctrlk = p35.locator("#globalSearchModal").count() == 1
                p35.keyboard.press("Escape")
                p35.wait_for_selector("#globalSearchModal", state="detached")
                p35.keyboard.press("/")
                p35.wait_for_selector("#globalSearchModal")
                gs_slash = p35.locator("#globalSearchModal").count() == 1
                p35.keyboard.press("Escape")
                p35.wait_for_selector("#globalSearchModal", state="detached")

                p35.evaluate("""() => {
                    for (let i = 0; i < 4; i++) {
                        state.reviewSchedule[itemId(units[3], i)] = { due: '2020-01-01', interval: 1, ease: 2.2, step: 0, lapses: 1 };
                    }
                    save();
                }""")
                p35.click('nav.nav button[data-tab="review"]')
                p35.click("#reviewStart")
                p35.wait_for_selector("[data-answer]")
                p35.keyboard.press("1")
                p35.wait_for_selector("#next")
                p35.keyboard.press("Enter")
                quiz_pos_after_enter = p35.evaluate("() => session ? session.pos : -1")
                p35.keyboard.press("Escape")
                quiz_closed_esc = p35.evaluate("() => session === null")

                p35.click('nav.nav button[data-tab="practice"]')
                p35.click('button[data-go-tab="games"]')
                p35.click("#goSnake")
                p35.wait_for_selector(".sn-board")
                p35.keyboard.press("ArrowDown")
                sn_dir = p35.evaluate("() => gameState && gameState.kind === 'snake' ? gameState.nextDir : null")
                p35.keyboard.press("Space")
                sn_paused = p35.evaluate("() => !!(gameState && gameState.paused)")
                p35.click("#gameBackHub")

                p35.click('nav.nav button[data-tab="review"]')
                p35.click("#reviewCardsStart")
                p35.wait_for_selector("#fcCard")
                fc_pos0 = p35.evaluate("() => fcState ? fcState.pos : -1")
                p35.evaluate("""() => {
                    const c = document.querySelector('#fcCard');
                    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 60, clientY: 200, bubbles: true }));
                    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 220, clientY: 205, bubbles: true }));
                }""")
                fc_pos1 = p35.evaluate("() => fcState ? fcState.pos : -1")

                p35.click("#theme")
                dark_on = p35.evaluate("() => document.body.classList.contains('dark')")
                dark_audits = {}
                for dtab in ["home", "learn", "practice", "review", "more"]:
                    p35.click(f'nav.nav button[data-tab="{dtab}"]')
                    aud = audit_controls(p35)
                    dark_audits[dtab] = (
                        not aud["small"] and not aud["unnamed"] and aud["focus"]
                        and not aud["aria"] and not aud["duplicateIds"]
                        and not aud["unnamedMedia"] and not aud["hiddenFocusable"]
                    )
                p35.click("#theme")
                check(
                    "Issue #35e: Tastatur-Shortcuts, Karteikarten-Swipe & Dark-Mode-A11y (0 Fehler)",
                    gs_ctrlk and gs_slash and quiz_pos_after_enter == 1 and quiz_closed_esc
                    and sn_dir == {"x": 0, "y": 1} and sn_paused
                    and fc_pos0 == 0 and fc_pos1 == 1
                    and dark_on and all(dark_audits.values())
                    and len(i35_console) == 0 and len(i35_pageerr) == 0,
                    f"gs={gs_ctrlk}/{gs_slash}, quiz={quiz_pos_after_enter}/{quiz_closed_esc}, snake={sn_dir}/{sn_paused}, fc={fc_pos0}->{fc_pos1}, dark={dark_on}/{dark_audits}, err={len(i35_console)}/{len(i35_pageerr)}",
                )
            finally:
                i35_ctx.close()

            # === Issue #36: DE/EN Voll-Klick-Matrix & 7-Geraete-Viewport-Matrix (inkl. Element-/Modal-Overflow) ===
            from check_i18n import is_german as _is_german_i36

            def _check_elem_overflow(pg) -> list[str]:
                return pg.evaluate(
                    """() => {
                        const vw = window.innerWidth, bad = [];
                        const els = document.querySelectorAll('#view .card, #view button, #view input, #view select, .tut-card, .tut-dots, .scb-board, .su-grid, header');
                        for (const el of els) {
                            const s = getComputedStyle(el);
                            if (s.display === 'none' || s.visibility === 'hidden') continue;
                            const r = el.getBoundingClientRect();
                            if (r.width === 0 || r.height === 0) continue;
                            if (r.right > vw + 2) {
                                bad.push(`${el.tagName.toLowerCase()}#${el.id || (el.className || '').toString().split(' ')[0] || '?'}:right=${Math.round(r.right)}>${vw}`);
                            }
                            if (bad.length >= 5) break;
                        }
                        return bad;
                    }"""
                )

            i36_console: list[str] = []
            i36_pageerr: list[str] = []
            i36_route_failures: list[str] = []
            i36_visited = 0
            for lang_tag in ("de", "en"):
                i36_ctx = tm_ctx.new_context(viewport={"width": 430, "height": 932})
                try:
                    p36 = i36_ctx.new_page()
                    p36.set_default_timeout(15000)
                    p36.on("dialog", lambda d: d.accept())
                    p36.on("console", lambda m: i36_console.append(m.text) if m.type == "error" else None)
                    p36.on("pageerror", lambda e: i36_pageerr.append(str(e)))
                    p36.goto(url, wait_until="networkidle")
                    p36.wait_for_selector("#view .hero")

                    def _audit_route(lt: str, route_name: str):
                        nonlocal i36_visited
                        i36_visited += 1
                        ov = p36.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                        if ov > 1:
                            i36_route_failures.append(f"{lt}:{route_name}:doc-overflow={ov}px")
                        eov = _check_elem_overflow(p36)
                        if eov:
                            i36_route_failures.append(f"{lt}:{route_name}:elem-overflow={eov[:2]}")
                        if lt == "en":
                            texts = p36.evaluate(
                                """() => {
                                    const out = [];
                                    const walk = document.createTreeWalker(document.querySelector('#view') || document.body, NodeFilter.SHOW_TEXT);
                                    for (let n; (n = walk.nextNode()); ) {
                                        if (!n.parentElement || n.parentElement.closest('script,style,[lang="ja"]')) continue;
                                        const t = n.textContent.trim();
                                        if (t) out.push(t);
                                    }
                                    return out;
                                }"""
                            )
                            for t in texts:
                                if "undefined" in t.lower():
                                    i36_route_failures.append(f"en:{route_name}:undefined={t[:50]!r}")
                                    break
                                if _is_german_i36(t):
                                    i36_route_failures.append(f"en:{route_name}:de-leak={t[:50]!r}")
                                    break

                    if lang_tag == "en":
                        p36.click("#langToggle")
                        p36.wait_for_timeout(80)
                    for main_tab in ("home", "learn", "practice", "review", "more"):
                        p36.click(f'nav.nav button[data-tab="{main_tab}"]')
                        _audit_route(lang_tag, f"tab:{main_tab}")
                    # Alle Praxis-Tools per echtem UI-Klick besuchen
                    p36.click('nav.nav button[data-tab="practice"]')
                    prac_ids = p36.evaluate("() => [...document.querySelectorAll('#practiceGroupsWrap [data-go-tab]')].map(b => b.dataset.goTab)")
                    for tid in prac_ids:
                        p36.click('nav.nav button[data-tab="practice"]')
                        p36.locator(f'#practiceGroupsWrap [data-go-tab="{tid}"]').first.click()
                        p36.wait_for_timeout(40)
                        _audit_route(lang_tag, f"practice:{tid}")
                    # Alle Mehr-Tools per echtem UI-Klick besuchen
                    p36.click('nav.nav button[data-tab="more"]')
                    more_ids = p36.evaluate("() => [...document.querySelectorAll('#view [data-go-tab]')].map(b => b.dataset.goTab)")
                    for tid in more_ids:
                        p36.click('nav.nav button[data-tab="more"]')
                        p36.locator(f'#view [data-go-tab="{tid}"]').first.click()
                        p36.wait_for_timeout(40)
                        _audit_route(lang_tag, f"more:{tid}")
                    # Modals (Globale Suche & Tutorial) per Klick oeffnen & pruefen
                    p36.click('nav.nav button[data-tab="home"]')
                    p36.click("#openSearch")
                    p36.wait_for_selector("#globalSearchModal")
                    _audit_route(lang_tag, "modal:search")
                    p36.click("#gsClose")
                    p36.click("#openTutorial")
                    p36.wait_for_selector("#tutorialModal")
                    _audit_route(lang_tag, "modal:tutorial")
                    p36.click("#tutClose")
                finally:
                    i36_ctx.close()
            check(
                "Issue #36a: Vollstaendige DE/EN UI-Klick-Matrix (Tabs, Hubs, Tools, Modals)",
                i36_visited >= 60 and not i36_route_failures and not i36_console and not i36_pageerr,
                f"visited={i36_visited}, failures={i36_route_failures[:6]}, console={len(i36_console)}, pageerr={len(i36_pageerr)}",
            )

            # 7-Geraete-Viewport-Matrix: iPhone SE, iPhone 16, Pixel 10, iPad Portrait/Landscape, Desktop 1440/1920
            device_matrix = [
                ("iPhone-SE", 375, 667),
                ("iPhone-16", 393, 852),
                ("Pixel-10", 412, 915),
                ("iPad-Portrait", 768, 1024),
                ("iPad-Landscape", 1024, 768),
                ("Desktop-1440", 1440, 900),
                ("Desktop-1920", 1920, 1080),
            ]
            matrix_failures: list[str] = []
            for dev_name, vw, vh in device_matrix:
                d_ctx = tm_ctx.new_context(viewport={"width": vw, "height": vh})
                d_err: list[str] = []
                try:
                    dp = d_ctx.new_page()
                    dp.set_default_timeout(15000)
                    dp.on("dialog", lambda d: d.accept())
                    dp.on("console", lambda m: d_err.append(m.text) if m.type == "error" else None)
                    dp.on("pageerror", lambda e: d_err.append(str(e)))
                    dp.goto(url, wait_until="networkidle")
                    dp.wait_for_selector("#view .hero")
                    for mtab in ("home", "learn", "practice", "review", "more"):
                        dp.click(f'nav.nav button[data-tab="{mtab}"]')
                        ov = dp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                        if ov > 1:
                            matrix_failures.append(f"{dev_name}:{mtab}:doc-ov={ov}px")
                        eov = _check_elem_overflow(dp)
                        if eov:
                            matrix_failures.append(f"{dev_name}:{mtab}:elem-ov={eov[:2]}")
                    if vw >= 768 and not dp.locator("#netStatus").is_visible():
                        matrix_failures.append(f"{dev_name}:netStatus-hidden")
                    # Kritische Mini-Games (Scrabble & Suchsel) + Tutorial-Modal auf jedem Viewport
                    dp.click('nav.nav button[data-tab="practice"]')
                    dp.click('#practiceGroupsWrap [data-go-tab="games"]')
                    for gid in ("#goScrabble", "#goSuchsel"):
                        dp.wait_for_selector(gid)
                        dp.click(gid)
                        ov = dp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                        if ov > 1:
                            matrix_failures.append(f"{dev_name}:{gid}:doc-ov={ov}px")
                        eov = _check_elem_overflow(dp)
                        if eov:
                            matrix_failures.append(f"{dev_name}:{gid}:elem-ov={eov[:2]}")
                        dp.click("#gameBackHub")
                    dp.click("#openTutorial")
                    dp.wait_for_selector("#tutorialModal")
                    tov = _check_elem_overflow(dp)
                    if tov:
                        matrix_failures.append(f"{dev_name}:tutorial:elem-ov={tov[:2]}")
                    dp.click("#tutClose")
                    if d_err:
                        matrix_failures.append(f"{dev_name}:errors={d_err[:2]}")
                finally:
                    d_ctx.close()
            check(
                "Issue #36b: 7-Geraete-Viewport-Matrix (375..1920px, Tabs, Spiele, Modals, Element-Overflow)",
                not matrix_failures,
                f"devices={len(device_matrix)}, failures={matrix_failures[:6]}" if matrix_failures else f"OK ({len(device_matrix)} viewports)",
            )

            # === Issue #78: Vollstaendige E2E-Abdeckung (19 Mini-Games, 8 Drills, 4 Simulatoren, Report, Modals, Landscape/Split-View) ===
            i78_ctx = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            try:
                p78 = i78_ctx.new_page()
                p78.set_default_timeout(15000)
                p78_console: list[str] = []
                p78_pageerr: list[str] = []
                p78.on("dialog", lambda d: d.accept())
                p78.on("console", lambda m: p78_console.append(m.text) if m.type == "error" else None)
                p78.on("pageerror", lambda e: p78_pageerr.append(str(e)))
                p78.goto(url, wait_until="networkidle")
                p78.wait_for_selector("#view .hero")

                # 78a: Alle 19 Mini-Games per UI-Klick starten, reale Spielaktion ausfuehren & sauber verlassen
                all_19_games = [
                    ("#goBlitz", "#bzStart"),
                    ("#goShiri", "[data-shiri-i], #view .answer"),
                    ("#goMemory", "[data-mem-idx]"),
                    ("#goFall", ".fall-chip, #fallPause"),
                    ("#goTf", "#tfTrue"),
                    ("#goMatch5", '[data-m5-side="l"]'),
                    ("#goSakura", "[data-sak-ch], .kana-key"),
                    ("#goAnagram", "[data-anag-pick]"),
                    ("#goWordle", ".kana-key"),
                    ("#goSnake", "[data-sn-dir], #snPause"),
                    ("#goScrabble", ".scb-tile, #scbSwap"),
                    ("#goSuchsel", ".su-cell, #suHint"),
                    ("#goWabe", ".wb-hex, #wbShuffle"),
                    ("#goConn", ".cn-tile"),
                    ("#goCross", "#crHint, .kana-key"),
                    ("#goSushi", "#suPause, .su-plate"),
                    ("#goBombe", "[data-bm-i]"),
                    ("#goAudioMem", ".am-card"),
                    ("#goLadder", "#ldHint, .kana-key"),
                ]
                games_78_fail: list[str] = []
                p78.click('nav.nav button[data-tab="practice"]')
                p78.click('#practiceGroupsWrap [data-go-tab="games"]')
                for gid, action_sel in all_19_games:
                    p78.wait_for_selector(gid)
                    p78.click(gid)
                    p78.wait_for_timeout(60)
                    ov = p78.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                    if ov > 1:
                        games_78_fail.append(f"{gid}:ov={ov}px")
                    act = p78.locator(action_sel).first
                    if act.count() > 0 and act.is_visible():
                        try:
                            act.click(timeout=2000)
                            p78.wait_for_timeout(40)
                            if gid == "#goBlitz" and p78.locator("[data-bzans]").count() > 0:
                                p78.locator("[data-bzans]").first.click(timeout=2000)
                                p78.wait_for_timeout(30)
                                if p78.locator("#bzStop").count() > 0:
                                    p78.click("#bzStop")
                        except Exception as exc:
                            games_78_fail.append(f"{gid}:click={str(exc).splitlines()[0][:50]}")
                    else:
                        games_78_fail.append(f"{gid}:no-action({action_sel})")
                    if p78.locator("#gameBackHub").count() > 0:
                        p78.click("#gameBackHub")
                    elif p78.locator("[data-hub-back]").count() > 0:
                        p78.locator("[data-hub-back]").first.click()
                    if p78.locator("#gamesGroupsWrap").count() == 0:
                        p78.click('nav.nav button[data-tab="practice"]')
                        p78.click('#practiceGroupsWrap [data-go-tab="games"]')
                check(
                    "Issue #78a: Alle 19 Mini-Games per UI-Klick gestartet, interagiert & ohne Overflow/Fehler verlassen",
                    len(all_19_games) == 19 and not games_78_fail and not p78_console and not p78_pageerr,
                    f"games={len(all_19_games)}, fails={games_78_fail[:5]}, err={len(p78_console)}/{len(p78_pageerr)}",
                )

                # 78b: Alle 8 Spezial-Drills, alle 4 Simulatoren, report-Tab & Modals (Edit, Showcard, Deck, Install)
                p78.click('nav.nav button[data-tab="practice"]')
                p78.click('#practiceGroupsWrap [data-go-tab="drills"]')
                drills_8 = ["#drillConj", "#drillParticle", "#drillCounter", "#drillKeigo", "#drillTrans", "#drillOnom", "#drillPitch", "#drillKanaConf"]
                drills_ok = 0
                for did in drills_8:
                    p78.wait_for_selector(did)
                    p78.click(did)
                    p78.wait_for_selector("[data-drill-ans]")
                    p78.locator("[data-drill-ans]").first.click()
                    p78.wait_for_selector('#view [role="status"]')
                    drills_ok += 1
                    p78.click("#drillExit")

                p78.click('nav.nav button[data-tab="practice"]')
                p78.click('#practiceGroupsWrap [data-go-tab="scenarios"]')
                p78.click('[data-sub-mode="simulators"]')
                sim_ids = p78.evaluate("() => [...document.querySelectorAll('[data-sim-start]')].map(b => b.dataset.simStart)")
                sims_completed = 0
                for sid in sim_ids:
                    p78.click(f'[data-sim-start="{sid}"]')
                    for _ in range(10):
                        if p78.locator("#simListBack").count() > 0:
                            sims_completed += 1
                            p78.click("#simListBack")
                            break
                        p78.locator("[data-sim-opt]").first.click()
                        p78.wait_for_selector("#simNext")
                        p78.click("#simNext")

                # Review-Statistik-Subtab & report-Tab
                p78.click('nav.nav button[data-tab="review"]')
                p78.click('[data-review-tab="stats"]')
                p78.wait_for_selector("#openReport")
                p78.click("#openReport")
                p78.wait_for_selector("#printReportBtn")
                report_ok = (
                    p78.locator("#printReportBtn").is_visible()
                    and p78.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
                )
                p78.locator("[data-hub-back]").first.click()

                # Modals: Vocab-Edit, Showcard, Deck-Picker, Install-Sheet
                p78.click('nav.nav button[data-tab="home"]')
                if p78.locator("#homeExtraDetails:not([open]) summary").count() > 0:
                    p78.click("#homeExtraDetails summary")
                p78.wait_for_selector("#wotdEdit")
                p78.click("#wotdEdit")
                p78.wait_for_selector("#veTitle")
                edit_modal_ok = p78.locator("#veTitle").is_visible()
                p78.keyboard.press("Escape")
                p78.wait_for_timeout(40)

                p78.click('nav.nav button[data-tab="more"]')
                p78.click('#view [data-go-tab="travelGuide"]')
                p78.wait_for_selector('[data-tshow="0"]')
                p78.click('[data-tshow="0"]')
                p78.wait_for_selector("#showCardModal")
                showcard_ok = p78.locator("#showCardModal").is_visible()
                p78.click("#scClose")

                p78.click('nav.nav button[data-tab="more"]')
                p78.click('#view [data-go-tab="dict"]')
                p78.wait_for_selector('[data-ddeck="0"]')
                p78.click('[data-ddeck="0"]')
                p78.wait_for_selector("#deckPickerModal")
                deck_modal_ok = p78.locator("#deckPickerModal").is_visible()
                p78.keyboard.press("Escape")
                p78.wait_for_timeout(40)

                p78.evaluate("() => openInstallSheet('ios')")
                p78.wait_for_selector("#installSheet")
                install_modal_ok = p78.locator("#installSheet").is_visible()
                p78.click("#closeInstallSheet")

                check(
                    "Issue #78b: Alle 8 Spezial-Drills, 4 Simulatoren, report-Tab & 4 Modals per UI-Klick abgedeckt",
                    drills_ok == 8 and sims_completed == len(sim_ids) and len(sim_ids) >= 4
                    and report_ok and edit_modal_ok and showcard_ok and deck_modal_ok and install_modal_ok
                    and not p78_console and not p78_pageerr,
                    f"drills={drills_ok}/8, sims={sims_completed}/{len(sim_ids)}, report={report_ok}, "
                    f"modals=({edit_modal_ok},{showcard_ok},{deck_modal_ok},{install_modal_ok}), err={len(p78_console)}/{len(p78_pageerr)}",
                )
            finally:
                i78_ctx.close()

            # 78c: Erweiterte Viewport-Matrix (Smartphone-Landscape & iPad Split View in DE & EN)
            ext_vp_failures: list[str] = []
            for vp_label, vw, vh in [("iPhone15-Landscape", 844, 390), ("Pixel10-Landscape", 915, 412), ("iPad-SplitView", 320, 1024)]:
                v_ctx = tm_ctx.new_context(viewport={"width": vw, "height": vh})
                try:
                    vp = v_ctx.new_page()
                    vp.set_default_timeout(15000)
                    vp_err: list[str] = []
                    vp.on("console", lambda m: vp_err.append(m.text) if m.type == "error" else None)
                    vp.on("pageerror", lambda e: vp_err.append(str(e)))
                    vp.goto(url, wait_until="networkidle")
                    vp.wait_for_selector("#view .hero")
                    for lt in ("de", "en"):
                        if lt == "en":
                            vp.click("#langToggle")
                            vp.wait_for_timeout(60)
                        for mt in ("home", "learn", "practice", "review", "more"):
                            vp.click(f'nav.nav button[data-tab="{mt}"]')
                            ov = vp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                            if ov > 1:
                                ext_vp_failures.append(f"{vp_label}/{lt}/{mt}:doc-ov={ov}px")
                            eov = _check_elem_overflow(vp)
                            if eov:
                                ext_vp_failures.append(f"{vp_label}/{lt}/{mt}:elem-ov={eov[:2]}")
                        vp.click("#openTutorial")
                        vp.wait_for_selector("#tutorialModal")
                        tov = _check_elem_overflow(vp)
                        if tov:
                            ext_vp_failures.append(f"{vp_label}/{lt}/tutorial:{tov[:2]}")
                        vp.click("#tutClose")
                        vp.click("#openSearch")
                        vp.wait_for_selector("#globalSearchModal")
                        sov = _check_elem_overflow(vp)
                        if sov:
                            ext_vp_failures.append(f"{vp_label}/{lt}/search:{sov[:2]}")
                        vp.click("#gsClose")
                    if vp_err:
                        ext_vp_failures.append(f"{vp_label}:err={vp_err[:2]}")
                finally:
                    v_ctx.close()
            check(
                "Issue #78c: Smartphone-Landscape (844x390, 915x412) & iPad Split View (320x1024) in DE/EN ohne Overflow",
                not ext_vp_failures,
                str(ext_vp_failures[:6]) if ext_vp_failures else "OK (3 Viewports x DE/EN)",
            )

            # === P1-Regressionstests: Issues #74 & #75 ===
            from check_i18n import direct_tr_lang_args as _direct_tr_lang_args, direct_ui_data_literals as _direct_ui_data_literals
            i74_guard = (
                bool(_direct_tr_lang_args('''tr("ui.x", [' Felder leer '], [' squares empty '])'''))
                and bool(_direct_ui_data_literals("app-games.js", "const x = {jp:'えき',de:'Bahnhof'};"))
                and bool(_direct_ui_data_literals("app-practice.js", "const CONJ_VERBS=[\n ['たべる','ichidan','essen']\n];"))
            )
            check(
                "Issue #74: check_i18n erkennt abweichende tr()-Sprachargumente, Tabellen-Strings & Fallbacks",
                i74_guard,
                str(i74_guard),
            )

            p75_ctx = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            try:
                p75 = p75_ctx.new_page()
                p75.set_default_timeout(15000)
                p75.goto(url, wait_until="networkidle")
                p75.wait_for_selector("#view .hero")
                fb_75 = p75.evaluate("""() => {
                    state.uiLang = 'en';
                    const keys = ['apple','cat','fever','voice','station','rain','morning'];
                    const enVals = keys.map(k => tr('ui.game.fallback.' + k));
                    const deBad = ['Apfel','Katze','Fieber','Stimme','Bahnhof','Regen','Morgen'];
                    const noDe = enVals.every((v, i) => v && v !== deBad[i] && !v.startsWith('[i18n:'));
                    const crossEn = tr("ui.9868e36aa234", [tr("ui.game.cross.emptyPrefix", [2])]);
                    const recEn = tr("ui.b1c9574544ff", ['A1', 1, 5, tr("ui.exam.rec.especially", ['Food'])]);
                    state.uiLang = 'de';
                    const crossDe = tr("ui.9868e36aa234", [tr("ui.game.cross.emptyPrefix", [2])]);
                    return { noDe, enVals, crossEnOk: crossEn.includes('2 squares empty'), crossDeOk: crossDe.includes('2 Felder leer'), recEnOk: recEn.includes('especially Food') };
                }""")
                check(
                    "Issue #75/#74: Mini-Game-Fallbacks & 2-Arg tr()-Lokalisierung sauber in DE & EN",
                    fb_75["noDe"] and fb_75["crossEnOk"] and fb_75["crossDeOk"] and fb_75["recEnOk"],
                    str(fb_75),
                )
            finally:
                p75_ctx.close()

            # === P0-Regressionstests: Issues #71, #72, #73 ===
            p0_ctx = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            try:
                pp0 = p0_ctx.new_page()
                pp0.set_default_timeout(15000)
                pp0.goto(url, wait_until="networkidle")
                pp0.wait_for_selector("#view .hero")

                # Issue #71: Neon-Theme im Light-Mode (.stat & .pill >= WCAG AA)
                neon_light_contrast = pp0.evaluate("""() => {
                    const prevTheme = state.colorTheme, prevDark = state.dark, prevNeon = state.neonUnlocked;
                    state.neonUnlocked = true; state.colorTheme = 'neon'; state.dark = false; render();
                    const cv = document.createElement('canvas'); cv.width = 1; cv.height = 1;
                    const ctx = cv.getContext('2d', { willReadFrequently: true });
                    const toRgba = c => { ctx.clearRect(0,0,1,1); ctx.fillStyle='rgba(0,0,0,0)'; ctx.fillStyle=c; ctx.fillRect(0,0,1,1); const d=ctx.getImageData(0,0,1,1).data; return [d[0],d[1],d[2],d[3]/255]; };
                    const blend = (f, b) => [Math.round(f[0]*f[3]+b[0]*(1-f[3])), Math.round(f[1]*f[3]+b[1]*(1-f[3])), Math.round(f[2]*f[3]+b[2]*(1-f[3])), 1];
                    const effBg = el => { const st=[]; for(let c=el;c&&c!==document.documentElement;c=c.parentElement) st.push(toRgba(getComputedStyle(c).backgroundColor)); let acc=[255,255,255,1]; for(let i=st.length-1;i>=0;i--) if(st[i][3]>0) acc=blend(st[i],acc); return acc; };
                    const lum = ([r,g,b]) => { const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
                    const ratio = (a,b) => (Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);
                    const fails = [];
                    for (const el of document.querySelectorAll('#homeLevelPill, .pill, .stat strong, .stat small')) {
                        const cs = getComputedStyle(el);
                        if (cs.display === 'none' || !el.textContent.trim()) continue;
                        const bg = effBg(el), fg = blend(toRgba(cs.color), bg), cr = ratio(fg, bg);
                        const fs = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
                        const min = (fs >= 24 || (fs >= 18.66 && bold)) ? 3.0 : 4.5;
                        if (cr < min) fails.push(`${el.id||el.className}:${cr.toFixed(2)}`);
                    }
                    state.colorTheme = prevTheme; state.dark = prevDark; state.neonUnlocked = prevNeon; render();
                    return fails;
                }""")
                check(
                    "Issue #71: Neon-Theme im Light-Mode lesbar (.stat & .pill erfuellen WCAG AA)",
                    not neon_light_contrast,
                    str(neon_light_contrast) if neon_light_contrast else "OK (alle >= WCAG AA)",
                )

                # Issue #72: Offline-Badge ueberlappt auf 320-430 px weder Header-Buttons noch Brand oder Inhalt
                offline_overlap_72 = []
                for vw, vh in [(320, 1024), (375, 667), (390, 844), (412, 915), (430, 932)]:
                    pp0.set_viewport_size({"width": vw, "height": vh})
                    for lcode in ("de", "en"):
                        hits = pp0.evaluate(f"""() => {{
                            state.uiLang = '{lcode}'; syncStaticChromeLang(); tab = 'home'; render();
                            const pill = document.querySelector('#netStatus');
                            pill.classList.add('offline');
                            pill.textContent = 'Offline';
                            const pr = pill.getBoundingClientRect();
                            const bad = [];
                            if (getComputedStyle(pill).display === 'none' || pr.width <= 0 || pr.height <= 0) bad.push('hidden');
                            if (pr.left < 0 || pr.right > window.innerWidth + 1) bad.push('clipped');
                            const overlaps = r => !(pr.right <= r.left + 1 || pr.left >= r.right - 1 || pr.bottom <= r.top + 1 || pr.top >= r.bottom - 1);
                            const brand = document.querySelector('header .brand');
                            if (brand && overlaps(brand.getBoundingClientRect())) bad.push('brand');
                            for (const b of document.querySelectorAll('header .actions button')) {{
                                if (overlaps(b.getBoundingClientRect())) bad.push(b.id || 'btn');
                            }}
                            const firstCard = document.querySelector('#view > *');
                            if (firstCard && overlaps(firstCard.getBoundingClientRect())) bad.push('firstCard');
                            pill.classList.remove('offline'); updateNetStatus();
                            return bad;
                        }}""")
                        if hits:
                            offline_overlap_72.append(f"{vw}px/{lcode}:{hits}")
                pp0.set_viewport_size({"width": 390, "height": 844})
                pp0.evaluate("() => { state.uiLang = 'de'; syncStaticChromeLang(); render(); }")
                check(
                    "Issue #72: Offline-Badge bei 320–430 px (DE/EN) ohne Overlap mit Brand, Header-Buttons & Inhalt",
                    not offline_overlap_72,
                    str(offline_overlap_72) if offline_overlap_72 else "OK (0 Overlaps)",
                )

                # Issue #73: Globale Space/Enter-Shortcuts kapern keine fokussierten Buttons/Summary-Elemente
                shortcut_73 = pp0.evaluate("""() => {
                    session = { pairs: [{ unit: units[2], index: 0 }, { unit: units[2], index: 1 }], pos: 0, score: 0, selected: null, review: true, mode: 'normal' };
                    quiz();
                    const quit = document.querySelector('#quit');
                    const speak = document.querySelector('#speak');
                    let speakCalls = 0;
                    if (speak) speak.addEventListener('click', () => { speakCalls++; });
                    quit.focus();
                    const evSpaceBtn = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
                    document.dispatchEvent(evSpaceBtn);
                    const spaceBlockedOnBtn = !evSpaceBtn.defaultPrevented && speakCalls === 0;

                    // Wenn Fokus auf #view/body liegt, funktioniert Space weiterhin
                    quit.blur();
                    const evSpaceBody = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
                    document.dispatchEvent(evSpaceBody);
                    const spaceWorksOnBody = evSpaceBody.defaultPrevented && speakCalls === 1;

                    // Antwort waehlen damit #next erscheint, dann #quit fokussieren und Enter pruefen
                    const ans = document.querySelector('#view .answer');
                    if (ans) ans.click();
                    const posBefore = session ? session.pos : -1;
                    const quit2 = document.querySelector('#quit');
                    if (quit2) quit2.focus();
                    const evEnterBtn = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true });
                    document.dispatchEvent(evEnterBtn);
                    const enterNotHijacked = !evEnterBtn.defaultPrevented && session && session.pos === posBefore;

                    // Wenn Fokus auf #view/body liegt, funktioniert Enter weiterhin
                    if (quit2) quit2.blur();
                    const evEnterBody = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true });
                    document.dispatchEvent(evEnterBody);
                    const enterWorksOnBody = evEnterBody.defaultPrevented && session && session.pos === posBefore + 1;

                    session = null; tab = 'home'; render();
                    return { spaceBlockedOnBtn, spaceWorksOnBody, enterNotHijacked, enterWorksOnBody };
                }""")
                check(
                    "Issue #73: Globale Space/Enter-Shortcuts kapern keine fokussierten Buttons",
                    all(shortcut_73.values()),
                    str(shortcut_73),
                )
            finally:
                p0_ctx.close()

            # === P1-Regressionstests: Issues #76 & #77 ===
            css_src_76 = (ROOT / "styles.css").read_text(encoding="utf-8-sig")
            m768 = re.search(r"@media\(min-width:768px\)\{(.*?)\n\}", css_src_76, re.S)
            m1024 = re.search(r"@media\(min-width:1024px\)\{(.*?)\n\}", css_src_76, re.S)
            b768 = m768.group(1) if m768 else ""
            b1024 = m1024.group(1) if m1024 else ""
            safe_area_76_ok = (
                "env(safe-area-inset-left)" in b768
                and "env(safe-area-inset-right)" in b768
                and "env(safe-area-inset-bottom)" in b768
                and "env(safe-area-inset-left)" in b1024
                and "env(safe-area-inset-right)" in b1024
            )
            check(
                "Issue #76: Safe-Area-Insets bleiben ab 768px & 1024px (iPad & Smartphone-Landscape) erhalten",
                safe_area_76_ok,
                f"768={bool(m768)}, 1024={bool(m1024)}",
            )

            p77_ctx = tm_ctx.new_context(viewport={"width": 390, "height": 844})
            try:
                p77 = p77_ctx.new_page()
                p77.set_default_timeout(15000)
                p77.goto(url, wait_until="networkidle")
                p77.wait_for_selector("nav.nav button.selected")
                nav_contrast_77 = p77.evaluate("""() => {
                    const cv = document.createElement('canvas'); cv.width = 1; cv.height = 1;
                    const ctx = cv.getContext('2d', { willReadFrequently: true });
                    const toRgba = c => { ctx.clearRect(0,0,1,1); ctx.fillStyle='rgba(0,0,0,0)'; ctx.fillStyle=c; ctx.fillRect(0,0,1,1); const d=ctx.getImageData(0,0,1,1).data; return [d[0],d[1],d[2],d[3]/255]; };
                    const blend = (f, b) => [Math.round(f[0]*f[3]+b[0]*(1-f[3])), Math.round(f[1]*f[3]+b[1]*(1-f[3])), Math.round(f[2]*f[3]+b[2]*(1-f[3])), 1];
                    const effBg = el => { const st=[]; for(let c=el;c&&c!==document.documentElement;c=c.parentElement) st.push(toRgba(getComputedStyle(c).backgroundColor)); let acc=[255,255,255,1]; for(let i=st.length-1;i>=0;i--) if(st[i][3]>0) acc=blend(st[i],acc); return acc; };
                    const lum = ([r,g,b]) => { const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
                    const ratio = (a,b) => (Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);
                    const themes = ['fuji','sakura','matcha','indigo','momiji','midnight','yuzu','torii','neon',
                        'hol-shogatsu','hol-setsubun','hol-hinamatsuri','hol-kodomo','hol-tanabata',
                        'hol-obon','hol-tsukimi','hol-bunka','hol-kurisumasu','hol-omisoka'];
                    const fails = [];
                    const btn = document.querySelector('nav.nav button.selected');
                    const prevT = document.body.dataset.theme, prevD = document.body.classList.contains('dark'), prevH = document.body.classList.contains('hc');
                    for (const th of themes) {
                        for (const dark of [false, true]) {
                            for (const hc of [false, true]) {
                                document.body.dataset.theme = th;
                                document.body.classList.toggle('dark', dark);
                                document.body.classList.toggle('hc', hc);
                                const bg = effBg(btn), fg = blend(toRgba(getComputedStyle(btn).color), bg), cr = ratio(fg, bg);
                                if (cr < 4.5) fails.push(`${th}(d=${dark?1:0},hc=${hc?1:0}):${cr.toFixed(2)}`);
                            }
                        }
                    }
                    document.body.dataset.theme = prevT || '';
                    document.body.classList.toggle('dark', prevD);
                    document.body.classList.toggle('hc', prevH);
                    return { checked: themes.length * 4, fails };
                }""")
                check(
                    "Issue #77: Aktiver Bottom-Nav-Tab erreicht WCAG AA (>= 4.5:1) in allen 76 Theme/Dark/HC-Kombinationen",
                    not nav_contrast_77["fails"],
                    f"checked={nav_contrast_77['checked']}, fails={nav_contrast_77['fails'][:6]}",
                )
            finally:
                p77_ctx.close()

            # === P2-Regressionstests: Issues #79 & #80 ===
            p79_ctx = tm_ctx.new_context(viewport={"width": 844, "height": 390})
            try:
                p79 = p79_ctx.new_page()
                p79.set_default_timeout(15000)
                p79.goto(url, wait_until="networkidle")
                p79.wait_for_selector("#view .hero")
                land_79 = p79.evaluate("""() => {
                    const hdr = document.querySelector('header').getBoundingClientRect();
                    const nav = document.querySelector('nav.nav').getBoundingClientRect();
                    const btns = [...document.querySelectorAll('nav.nav button')];
                    const minBtnH = Math.min(...btns.map(b => b.getBoundingClientRect().height));
                    const chromeH = Math.round(hdr.height + nav.height);
                    return { chromeH, usableH: Math.round(window.innerHeight - hdr.height - nav.height), minBtnH: Math.round(minBtnH), ov: document.documentElement.scrollWidth - window.innerWidth };
                }""")
                check(
                    "Issue #79: Kompaktes Smartphone-Landscape-Layout (844x390, Chrome <= 112px, Touch >= 44px)",
                    land_79["chromeH"] <= 112 and land_79["usableH"] >= 278 and land_79["minBtnH"] >= 44 and land_79["ov"] <= 1,
                    str(land_79),
                )

                p79.click("#openTutorial")
                p79.wait_for_selector("#tutorialModal")
                lock_on = p79.evaluate("() => document.body.classList.contains('modal-open') && getComputedStyle(document.body).overflow === 'hidden'")
                p79.click("#tutClose")
                lock_off = p79.evaluate("() => !document.body.classList.contains('modal-open') && getComputedStyle(document.body).overflow !== 'hidden'")
                z_80 = p79.evaluate("""() => {
                    const z = sel => { const e = document.querySelector(sel); return e ? parseInt(getComputedStyle(e).zIndex, 10) || 0 : -1; };
                    const season = z('#seasonBg'), hdr = z('header'), nav = z('nav.nav');
                    const css = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules]; } catch { return []; } }).map(r => r.cssText).join('\\n');
                    const getRuleZ = pat => { const m = css.match(pat); return m ? parseInt(m[1], 10) : -1; };
                    const eePop = getRuleZ(/\\.ee-pop\\s*\\{[^}]*z-index:\\s*(\\d+)/);
                    const tut = getRuleZ(/\\.tut-bg\\s*\\{[^}]*z-index:\\s*(\\d+)/);
                    const showcard = getRuleZ(/\\.showcard-overlay\\s*\\{[^}]*z-index:\\s*(\\d+)/);
                    return { season, hdr, nav, eePop, tut, showcard, ok: season < hdr && hdr < nav && eePop < tut && tut < showcard };
                }""")
                check(
                    "Issue #80: Modal Body-Scroll-Lock aktiv/freigegeben & Z-Index-Hierarchie sauber (#seasonBg < header < nav < ee < modals)",
                    lock_on and lock_off and z_80["ok"],
                    f"lock={lock_on}/{lock_off}, z={z_80}",
                )

                # Issue #81: Keine nativen confirm()-Aufrufe mehr; In-App-Confirm-Modal funktioniert (Cancel + Escape + OK)
                app_js_src = "\n".join((ROOT / fn).read_text(encoding="utf-8-sig") for fn in ("app-ui.js", "app-practice.js", "app-games.js"))
                no_native_confirm = not re.search(r"\bconfirm\s*\(", app_js_src)
                c81 = p79.evaluate("""async () => {
                    const p1 = openConfirmModal('Test Cancel', { danger: true });
                    const m1 = document.querySelector('#confirmModal[role="dialog"][aria-modal="true"]');
                    const escEv = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
                    document.dispatchEvent(escEv);
                    const r1 = await p1;
                    const p2 = openConfirmModal('Test OK');
                    const okBtn = document.querySelector('#confirmOk');
                    if (okBtn) okBtn.click();
                    const r2 = await p2;
                    return { hadModal: !!m1, cancelRes: r1, okRes: r2, closed: !document.querySelector('#confirmModal') };
                }""")
                check(
                    "Issue #81: Blockierende window.confirm()-Dialoge durch zugaengliches In-App-Modal ersetzt",
                    no_native_confirm and c81["hadModal"] and c81["cancelRes"] is False and c81["okRes"] is True and c81["closed"],
                    f"noNative={no_native_confirm}, modal={c81}",
                )

                # Issue #82: SW-Update aktiviert abwaertskompatibel (skipWaiting + SKIP_WAITING postMessage + Nutzer-gesteuerter Reload)
                sw_src_82 = (ROOT / "sw.js").read_text(encoding="utf-8-sig")
                ui_src_82 = (ROOT / "app-ui.js").read_text(encoding="utf-8-sig")
                sw_82_ok = (
                    "addEventListener('message'" in sw_src_82
                    and "SKIP_WAITING" in sw_src_82
                    and ".then(() => self.skipWaiting())" in sw_src_82
                    and "postMessage({type:'SKIP_WAITING'})" in ui_src_82
                    and "swUserTriggeredReload" in ui_src_82
                    and "controllerchange" in ui_src_82
                )
                check(
                    "Issue #82: Service-Worker aktiviert abwaertskompatibel (skipWaiting + SKIP_WAITING + Nutzer-Reload)",
                    sw_82_ok,
                    str(sw_82_ok),
                )

                # Issue #83: Web-Speech-Fehlercodes in DE & EN lokalisiert + keine manuellen toLocaleString-Zahlen
                sp_83 = p79.evaluate("""() => {
                    state.uiLang = 'de';
                    const deDenied = localizedSpeechError('not-allowed');
                    const deNoSpeech = localizedSpeechError('no-speech');
                    state.uiLang = 'en';
                    const enDenied = localizedSpeechError('not-allowed');
                    const enNoSpeech = localizedSpeechError('no-speech');
                    state.uiLang = 'de';
                    return {
                        deOk: deDenied.includes('Mikrofonzugriff') && !deDenied.includes('not-allowed') && deNoSpeech.includes('Sprache'),
                        enOk: enDenied.includes('Microphone') && !enDenied.includes('not-allowed') && enNoSpeech.includes('No speech'),
                    };
                }""")
                no_manual_num_locale = "totalItems().toLocaleString(" not in app_js_src
                check(
                    "Issue #83: SpeechCheck-Fehlercodes in DE & EN lokalisiert & konsistente fmtNum()-Nutzung",
                    sp_83["deOk"] and sp_83["enOk"] and no_manual_num_locale,
                    f"speech={sp_83}, noManualLocale={no_manual_num_locale}",
                )

                # Issue #84: Keine Inline-Styles auf Header-Buttons in index.html, kein globales !important auf button-Touch-Targets, stopDrill genutzt
                idx_src_84 = (ROOT / "index.html").read_text(encoding="utf-8-sig")
                css_src_84 = (ROOT / "styles.css").read_text(encoding="utf-8-sig")
                hygiene_84 = (
                    'style="' not in idx_src_84
                    and "min-height:44px!important" not in css_src_84
                    and "min-width:44px!important" not in css_src_84
                    and "stopDrill();" in ui_src_82
                )
                check(
                    "Issue #84: CSS/Code-Hygiene (keine Inline-Styles in index.html, kein !important auf Touch-Targets, stopDrill aktiv)",
                    hygiene_84,
                    str(hygiene_84),
                )

                # Issue #85: Desktop-Ergonomie (>= 1024px Top-Tab-Nav, >= 1280px 1040px-Container & 3-Spalten-Grid ohne Overlap)
                p79.set_viewport_size({"width": 1440, "height": 900})
                p79.evaluate("() => { tab = 'practice'; render(); }")
                p79.wait_for_timeout(60)
                desk_85 = p79.evaluate("""() => {
                    const hdr = document.querySelector('header').getBoundingClientRect();
                    const nav = document.querySelector('nav.nav').getBoundingClientRect();
                    const first = document.querySelector('#view > *').getBoundingClientRect();
                    const app = document.querySelector('.app').getBoundingClientRect();
                    const btnDir = getComputedStyle(document.querySelector('nav.nav button')).flexDirection;
                    const gridEl = document.querySelector('.prac-group-list');
                    const cols = gridEl ? getComputedStyle(gridEl).gridTemplateColumns.split(' ').length : 0;
                    return {
                        topNavBelowHeader: nav.top >= hdr.bottom - 1 && nav.top < 120,
                        viewBelowNav: first.top >= nav.bottom - 1,
                        horizontalBtns: btnDir === 'row',
                        appWide: Math.round(app.width) >= 1000,
                        cols3: cols === 3,
                        ov: document.documentElement.scrollWidth - window.innerWidth,
                    };
                }""")
                check(
                    "Issue #85: Desktop-Ergonomie (1440x900: Top-Tab-Nav ohne Overlap, 1040px-Spalte & 3-Spalten-Grid)",
                    desk_85["topNavBelowHeader"] and desk_85["viewBelowNav"] and desk_85["horizontalBtns"]
                    and desk_85["appWide"] and desk_85["cols3"] and desk_85["ov"] <= 1,
                    str(desk_85),
                )

                # Issue #93a: Aufbau (0-6 vs 7/7 Tage), keine Doppel-Vergabe am 7. Tag, Max-Deckel bei 3
                sf93_earn = p79.evaluate("""() => {
                    state.streak = 0; state.bestStreak = 0; state.lastDay = '';
                    state.streakFreezes = 0; state.streakFreezeEarnedWeek = ''; state.streakWeekDays = [];
                    const w1 = ['2027-01-04','2027-01-05','2027-01-06','2027-01-07','2027-01-08','2027-01-09','2027-01-10'];
                    const after6 = [];
                    for (let i = 0; i < 6; i++) {
                        streak(w1[i]);
                        after6.push({ day: i + 1, cnt: currentWeekActiveDays(w1[i]).length, freezes: streakFreezeCount() });
                    }
                    const noneBefore7 = after6.every((r, idx) => r.cnt === idx + 1 && r.freezes === 0);
                    // 7. Tag -> +1 Eisblock
                    streak(w1[6]);
                    const on7 = { cnt: currentWeekActiveDays(w1[6]).length, freezes: streakFreezeCount(), earnedWk: state.streakFreezeEarnedWeek };
                    // Mehrfache Aktivitaet am 7. Tag -> keine Doppel-Vergabe
                    streak(w1[6]); streak(w1[6]); streak(w1[6]);
                    const afterRepeats = streakFreezeCount();
                    // Max-Deckel bei 3/3 -> weitere volle Woche fuehrt nicht zu 4
                    state.streakFreezes = 3; state.streakFreezeEarnedWeek = ''; state.streakWeekDays = []; state.lastDay = ''; state.streak = 0;
                    const w2 = ['2027-01-11','2027-01-12','2027-01-13','2027-01-14','2027-01-15','2027-01-16','2027-01-17'];
                    for (const d of w2) streak(d);
                    const capCheck = { freezes: streakFreezeCount(), earnedWk: state.streakFreezeEarnedWeek, days: currentWeekActiveDays(w2[6]).length };
                    return { noneBefore7, on7, afterRepeats, capCheck };
                }""")
                check(
                    "Issue #93a: Streak-Schutz Aufbau (0-6 Tage=0, 7/7=+1, keine Doppelvergabe, Cap bei 3)",
                    sf93_earn["noneBefore7"]
                    and sf93_earn["on7"]["cnt"] == 7 and sf93_earn["on7"]["freezes"] == 1 and sf93_earn["on7"]["earnedWk"] == "2027-W01"
                    and sf93_earn["afterRepeats"] == 1
                    and sf93_earn["capCheck"]["freezes"] == 3 and sf93_earn["capCheck"]["earnedWk"] == "2027-W02" and sf93_earn["capCheck"]["days"] == 7,
                    str(sf93_earn),
                )

                # Issue #93b: Verbrauch (1 verpasster Tag mit >=1 vs 0 Eisbloecken, >1 Tag Luecke)
                sf93_use = p79.evaluate("""() => {
                    // 1) 1 Tag verpasst mit 2 Eisbloecken -> Streak bleibt, Eisbloecke sinken auf 1
                    state.streak = 5; state.lastDay = '2027-01-18'; state.streakFreezes = 2; state.streakWeekDays = ['2027-01-18'];
                    const activeWithFreeze = activeStreak('2027-01-20');
                    streak('2027-01-20');
                    const afterFreeze = { streak: state.streak, freezes: streakFreezeCount(), weekDays: currentWeekActiveDays('2027-01-20').length };
                    // 2) 1 Tag verpasst mit 0 Eisbloecken -> Streak verfaellt (0 -> 1)
                    state.streak = 5; state.lastDay = '2027-01-18'; state.streakFreezes = 0; state.streakWeekDays = ['2027-01-18'];
                    const activeNoFreeze = activeStreak('2027-01-20');
                    streak('2027-01-20');
                    const afterNoFreeze = { streak: state.streak, freezes: streakFreezeCount() };
                    // 3) >1 Tag Luecke (3 Tage Abstand) selbst mit 3 Eisbloecken -> Streak verfaellt, kein Eisblock verschwendet
                    state.streak = 8; state.lastDay = '2027-01-18'; state.streakFreezes = 3; state.streakWeekDays = ['2027-01-18'];
                    const activeGap3 = activeStreak('2027-01-21');
                    streak('2027-01-21');
                    const afterGap3 = { streak: state.streak, freezes: streakFreezeCount() };
                    return { activeWithFreeze, afterFreeze, activeNoFreeze, afterNoFreeze, activeGap3, afterGap3 };
                }""")
                check(
                    "Issue #93b: Streak-Schutz Verbrauch (1 Tag mit/ohne Eisblock & >1 Tag Luecke)",
                    sf93_use["activeWithFreeze"] == 5 and sf93_use["afterFreeze"] == {"streak": 6, "freezes": 1, "weekDays": 2}
                    and sf93_use["activeNoFreeze"] == 0 and sf93_use["afterNoFreeze"] == {"streak": 1, "freezes": 0}
                    and sf93_use["activeGap3"] == 0 and sf93_use["afterGap3"] == {"streak": 1, "freezes": 3},
                    str(sf93_use),
                )

                # Issue #93c: Wochenwechsel (So -> Mo), Migration alter Backups/IDB-States, Import/Export/Transfer + Clamping
                sf93_mig = p79.evaluate("""async () => {
                    // 1) Wochenwechsel Sonntag -> Montag
                    state.streak = 0; state.lastDay = ''; state.streakFreezes = 0; state.streakFreezeEarnedWeek = ''; state.streakWeekDays = [];
                    const w1 = ['2027-01-04','2027-01-05','2027-01-06','2027-01-07','2027-01-08','2027-01-09','2027-01-10'];
                    for (const d of w1) streak(d);
                    const sunDays = currentWeekActiveDays('2027-01-10').length;
                    const monBefore = currentWeekActiveDays('2027-01-11').length;
                    const monFreezesBefore = streakFreezeCount();
                    streak('2027-01-11');
                    const monAfter = { days: currentWeekActiveDays('2027-01-11').length, freezes: streakFreezeCount(), streak: state.streak };
                    // 2) Migration altes Backup mit streakFreezeWeek (ohne streakFreezes / streakWeekDays)
                    const legacyBackup = { v: 2, xp: 150, done: {}, miss: {}, streak: 3, bestStreak: 5, lastDay: today(), streakFreezeWeek: isoWeekKey(), dailyLog: { [today()]: { answers: 5, xp: 50 } } };
                    applyImportedData(legacyBackup);
                    const legOk = state.streakFreezes === 0 && !('streakFreezeWeek' in state) && currentWeekActiveDays().length === 1;
                    // 3) Clamping bei Import (< 0 und > 3)
                    applyImportedData({ ...legacyBackup, streakFreezes: -5, streakWeekDays: [] });
                    const clampLow = state.streakFreezes;
                    applyImportedData({ ...legacyBackup, streakFreezes: 99, streakWeekDays: [today()] });
                    const clampHigh = state.streakFreezes;
                    // 4) Transfer-Code Roundtrip & Clamping
                    applyImportedData({ ...legacyBackup, streakFreezes: 2, streakFreezeEarnedWeek: '2027-W01', streakWeekDays: [today()] });
                    const code = encodeTransferPayload('full');
                    const dec = decodeTransferPayload(code);
                    state.streakFreezes = 0; state.streakFreezeEarnedWeek = ''; state.streakWeekDays = [];
                    await applyTransferPayload(dec);
                    const trRoundtrip = state.streakFreezes === 2 && state.streakFreezeEarnedWeek === '2027-W01' && currentWeekActiveDays().length === 1;
                    state.streakFreezes = 0;
                    await applyTransferPayload({ v: 1, m: 'full', sf: 9 });
                    const trClampHigh = state.streakFreezes;
                    state.streakFreezes = 0;
                    await applyTransferPayload({ v: 1, m: 'full', sf: -4 });
                    const trClampLow = state.streakFreezes;
                    // 5) Legacy IDB-Reload-Migration vorbereiten
                    const rawLegacy = { ...structuredClone(defaults), xp: 200, streak: 2, lastDay: today(), streakFreezeWeek: isoWeekKey() };
                    delete rawLegacy.streakFreezes; delete rawLegacy.streakFreezeEarnedWeek; delete rawLegacy.streakWeekDays;
                    await persistStateSnapshot(rawLegacy);
                    return { sunDays, monBefore, monFreezesBefore, monAfter, legOk, clampLow, clampHigh, trRoundtrip, trClampHigh, trClampLow };
                }""")
                p79.reload(wait_until="networkidle")
                p79.wait_for_selector("#view .hero")
                sf93_reload = p79.evaluate("() => ({ freezes: state.streakFreezes, hasLegacy: 'streakFreezeWeek' in state, weekDays: currentWeekActiveDays().length })")
                check(
                    "Issue #93c: Wochenwechsel (So->Mo), Legacy-Migration (Backup+Reload), Transfer & Clamping (0..3)",
                    sf93_mig["sunDays"] == 7 and sf93_mig["monBefore"] == 0 and sf93_mig["monFreezesBefore"] == 1
                    and sf93_mig["monAfter"] == {"days": 1, "freezes": 1, "streak": 8}
                    and sf93_mig["legOk"] and sf93_mig["clampLow"] == 0 and sf93_mig["clampHigh"] == 3
                    and sf93_mig["trRoundtrip"] and sf93_mig["trClampHigh"] == 3 and sf93_mig["trClampLow"] == 0
                    and sf93_reload["freezes"] == 0 and not sf93_reload["hasLegacy"] and sf93_reload["weekDays"] == 1,
                    f"mig={sf93_mig}, reload={sf93_reload}",
                )

                # Issue #93d: UI, Eisblock-Icon & i18n (DE + EN, 0/3, 1/3, 3/3, Y/7, kein Schild-Icon, Tutorial)
                sf93_ui = p79.evaluate("""() => {
                    const isoDays = (n) => {
                        // n eindeutige Tage innerhalb derselben aktuellen ISO-Woche erzeugen
                        const d = new Date();
                        const dow = d.getDay() || 7;
                        const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (dow - 1));
                        const out = [];
                        for (let i = 0; i < n; i++) {
                            const cur = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
                            out.push(localDateKey(cur));
                        }
                        return out;
                    };
                    const inspectBar = (lang, freezes, dayCount) => {
                        state.uiLang = lang;
                        state.streakFreezes = freezes;
                        state.streakWeekDays = isoDays(dayCount);
                        tab = 'home';
                        syncStaticChromeLang();
                        render();
                        const bar = document.querySelector('#streakFreezeBar');
                        const heroTxt = document.querySelector('#view .hero').innerText;
                        return {
                            hasBar: !!bar,
                            txt: bar ? bar.innerText : '',
                            onSlots: bar ? bar.querySelectorAll('.sf-slots .ice-cube.on').length : -1,
                            offSlots: bar ? bar.querySelectorAll('.sf-slots .ice-cube.off').length : -1,
                            rewardIco: bar ? bar.querySelectorAll('.sf-week .ice-cube.sf-reward-ico.on').length : -1,
                            noShieldInHero: !heroTxt.includes('🛡️') && !document.querySelector('#view .hero').innerHTML.includes('🛡️'),
                        };
                    };
                    const de0 = inspectBar('de', 0, 0);
                    const de1 = inspectBar('de', 1, 3);
                    const de3 = inspectBar('de', 3, 7);
                    const en1 = inspectBar('en', 1, 3);
                    // Tutorial DE & EN pruefen (kein Schild-Icon, Eisblock-SVG vorhanden)
                    const checkTut = (lang) => {
                        state.uiLang = lang;
                        syncStaticChromeLang();
                        openTutorial(0);
                        const mod = document.querySelector('#tutorialModal');
                        const ok = !!mod && !mod.innerHTML.includes('🛡️') && mod.querySelectorAll('.ice-cube.tut-ice-ico').length >= 1
                            && (lang === 'de' ? mod.innerText.includes('7/7 Tage') : mod.innerText.includes('7/7 days'));
                        if (mod) closeManagedModal(mod, false);
                        return ok;
                    };
                    const tutDe = checkTut('de');
                    const tutEn = checkTut('en');
                    state.uiLang = 'de'; syncStaticChromeLang(); render();
                    return { de0, de1, de3, en1, tutDe, tutEn };
                }""")
                check(
                    "Issue #93d: Eisblock-UI & i18n (DE/EN, 0/3, 1/3, 3/3, Y/7, Tutorial, kein Schild-Icon)",
                    sf93_ui["de0"]["hasBar"] and sf93_ui["de0"]["onSlots"] == 0 and sf93_ui["de0"]["offSlots"] == 3 and sf93_ui["de0"]["rewardIco"] == 1
                    and "Streak-Schutz: 0 / 3" in sf93_ui["de0"]["txt"] and "Diese Woche: 0/7 Tage → +1" in sf93_ui["de0"]["txt"]
                    and sf93_ui["de1"]["onSlots"] == 1 and sf93_ui["de1"]["offSlots"] == 2
                    and "Streak-Schutz: 1 / 3" in sf93_ui["de1"]["txt"] and "Diese Woche: 3/7 Tage → +1" in sf93_ui["de1"]["txt"]
                    and sf93_ui["de3"]["onSlots"] == 3 and sf93_ui["de3"]["offSlots"] == 0
                    and "Streak-Schutz: 3 / 3" in sf93_ui["de3"]["txt"] and "Diese Woche: 7/7 Tage → +1" in sf93_ui["de3"]["txt"]
                    and "Streak freeze: 1 / 3" in sf93_ui["en1"]["txt"] and "This week: 3/7 days → +1" in sf93_ui["en1"]["txt"]
                    and sf93_ui["de0"]["noShieldInHero"] and sf93_ui["en1"]["noShieldInHero"]
                    and sf93_ui["tutDe"] and sf93_ui["tutEn"],
                    str(sf93_ui),
                )

                # Issue #93e: Responsive Layout & Theme-Kompatibilitaet auf allen Viewports (320px bis 1280px, Portrait & Landscape, Light/Dark/Neon/HC)
                sf93_vp_fails = []
                for vp_name, vp_w, vp_h in [
                    ("320px-split", 320, 568),
                    ("iphone", 390, 844),
                    ("pixel10", 412, 915),
                    ("ipad", 768, 1024),
                    ("landscape", 844, 390),
                    ("desktop", 1280, 800),
                ]:
                    p79.set_viewport_size({"width": vp_w, "height": vp_h})
                    for th_name, dark_on, theme_id, hc_on in [
                        ("light", False, "sakura", False),
                        ("dark", True, "midnight", False),
                        ("neon", True, "neon", False),
                        ("hc", False, "sakura", True),
                    ]:
                        res = p79.evaluate("""([d, th, hc]) => {
                            state.dark = d; state.colorTheme = th; state.highContrast = hc;
                            state.streakFreezes = 2; tab = 'home';
                            render();
                            const bar = document.querySelector('#streakFreezeBar');
                            const pill = bar ? bar.querySelector('.sf-pill') : null;
                            const wk = bar ? bar.querySelector('.sf-week') : null;
                            const ov = document.documentElement.scrollWidth - window.innerWidth;
                            const bR = bar ? bar.getBoundingClientRect() : null;
                            const pR = pill ? pill.getBoundingClientRect() : null;
                            const wR = wk ? wk.getBoundingClientRect() : null;
                            return {
                                ov,
                                barOk: !!bR && bR.width > 0 && bR.right <= window.innerWidth + 1,
                                pillOk: !!pR && pR.width > 0 && pR.right <= window.innerWidth + 1,
                                wkOk: !!wR && wR.width > 0 && wR.right <= window.innerWidth + 1,
                            };
                        }""", [dark_on, theme_id, hc_on])
                        if res["ov"] > 1 or not (res["barOk"] and res["pillOk"] and res["wkOk"]):
                            sf93_vp_fails.append(f"{vp_name}/{th_name}:{res}")
                check(
                    "Issue #93e: Eisblock-Leiste responsiv auf allen Viewports (320-1280px, Landscape) & Themes (Light/Dark/Neon/HC)",
                    len(sf93_vp_fails) == 0,
                    f"fails={sf93_vp_fails[:4] if sf93_vp_fails else 'none (24/24 clean)'}",
                )

                # Issue #96: JLPT-Readiness-Kompass (B1-Ziel/B2-Ziel + echte A1/A2-Kana-Quote)
                jlpt_96 = p79.evaluate(r"""() => {
                    const savedDone = structuredClone(state.done || {});
                    const savedExDet = structuredClone(state.examDetails || {});
                    const savedExRes = structuredClone(state.examResults || {});
                    try {
                        state.done = {};
                        state.examDetails = { 'B1-Ziel': { pct: 80 }, 'B2-Ziel': { pct: 64 } };
                        state.examResults = { 'B1-Ziel': 80, 'B2-Ziel': 64 };
                        const htmlFresh = renderJlptCompassCardHtml();
                        const hiraUnit = units.find(u => u.id === 'hira');
                        const kataUnit = units.find(u => u.id === 'kata');
                        state.done = { hira: hiraUnit.items.map(x => x[0]), kata: kataUnit.items.map(x => x[0]) };
                        const htmlKana = renderJlptCompassCardHtml();
                        return {
                            a1ZeroKana: /A1 \(N5\)[\s\S]*?Kana<\/b>:\s*0\s*%/.test(htmlFresh),
                            a1FullKana: /A1 \(N5\)[\s\S]*?Kana<\/b>:\s*100\s*%/.test(htmlKana),
                            b1Exam80: /B1 \(N3\)[\s\S]*?80\s*%/.test(htmlFresh),
                            b2Exam64: /B2 \(N2\)[\s\S]*?64\s*%/.test(htmlFresh),
                        };
                    } finally {
                        state.done = savedDone;
                        state.examDetails = savedExDet;
                        state.examResults = savedExRes;
                    }
                }""")
                check(
                    "Issue #96: JLPT-Kompass liest B1-Ziel/B2-Ziel & berechnet echte A1/A2-Kana-Quote",
                    all(jlpt_96.values()),
                    str(jlpt_96),
                )

                # Issue #97: Heute-Mix startet fuer Einsteiger im Einstiegsniveau (kein B2-Einstieg)
                mix_97 = p79.evaluate("""() => {
                    const savedDone = structuredClone(state.done || {});
                    const savedSrs = structuredClone(state.srs || {});
                    const savedMiss = structuredClone(state.miss || {});
                    const savedMix = todayMixState;
                    try {
                        state.done = {};
                        state.srs = {};
                        state.miss = {};
                        startTodayMix(5);
                        const vocabSteps = (todayMixState?.items || []).filter(s => s.phase === 'vocab');
                        const levels = vocabSteps.map(s => {
                            const p = findItem(s.srsKey);
                            return p ? wordLevel(p.unit, p.index) : null;
                        });
                        return { count: vocabSteps.length, levels, allA1: levels.length > 0 && levels.every(l => l === 'A1') };
                    } finally {
                        todayMixState = savedMix;
                        state.done = savedDone;
                        state.srs = savedSrs;
                        state.miss = savedMiss;
                    }
                }""")
                check(
                    "Issue #97: Heute-Mix startet fuer Einsteiger auf A1-Niveau",
                    mix_97["allA1"],
                    str(mix_97),
                )

                # Issue #98: Desktop & iPad Landscape Top-Nav vollbreit maskiert & buendig unter Header
                nav_98_res = {}
                for vp_w, vp_h in [(1440, 900), (1180, 820)]:
                    p79.set_viewport_size({"width": vp_w, "height": vp_h})
                    p79.evaluate("() => { tab = 'practice'; render(); window.scrollTo(0, 300); }")
                    p79.wait_for_timeout(80)
                    nav_98_res[f"{vp_w}x{vp_h}"] = p79.evaluate("""() => {
                        const hdr = document.querySelector('header').getBoundingClientRect();
                        const nav = document.querySelector('nav.nav').getBoundingClientRect();
                        const navBf = getComputedStyle(document.querySelector('nav.nav'), '::before');
                        const hdrBf = getComputedStyle(document.querySelector('header'), '::before');
                        return {
                            navBackdropFull: parseFloat(navBf.width) >= window.innerWidth - 1 && navBf.content !== 'none',
                            hdrBackdropFull: parseFloat(hdrBf.width) >= window.innerWidth - 1 && hdrBf.content !== 'none',
                            flushBelowHeader: nav.top >= hdr.bottom - 1 && nav.top <= hdr.bottom + 2,
                            navCompact: nav.width <= 725,
                            ov: document.documentElement.scrollWidth - window.innerWidth,
                        };
                    }""")
                check(
                    "Issue #98: Desktop & iPad Landscape Top-Nav vollbreit maskiert & buendig unter Header beim Scrollen",
                    all(v["navBackdropFull"] and v["hdrBackdropFull"] and v["flushBelowHeader"] and v["navCompact"] and v["ov"] <= 1 for v in nav_98_res.values()),
                    str(nav_98_res),
                )

                # Issue #99: Keine Inline-Touch-Targets < 44px auf <button> in den JS-Dateien
                small_inline_99 = []
                for js_fn in ["data-core.js", "data-vocab.js", "app-practice.js", "app-games.js", "app-ui.js"]:
                    for ln_no, ln_txt in enumerate((ROOT / js_fn).read_text(encoding="utf-8-sig").splitlines(), 1):
                        if re.search(r"<button[^>]*min-height:\s*(?:[0-3]?[0-9]|4[0-3])px", ln_txt):
                            small_inline_99.append(f"{js_fn}:{ln_no}")
                check(
                    "Issue #99: Keine <button> mit inline min-height < 44px in JS-Dateien",
                    len(small_inline_99) == 0,
                    str(small_inline_99[:8]),
                )

                # Issue #100: Kein natives confirm() in data-vocab.js & #ovResetAll oeffnet In-App-Modal
                dv_src_100 = (ROOT / "data-vocab.js").read_text(encoding="utf-8-sig")
                no_confirm_100 = not re.search(r"\b(?:window\.)?confirm\s*\(", dv_src_100)
                ov_modal_100 = p79.evaluate("""() => {
                    const prev = structuredClone(state.vocabOverrides || {});
                    const u = units.find(x => x.id === 'words');
                    const k = itemId(u, 0);
                    state.vocabOverrides = { [k]: { de: 'Test' } };
                    renderOverrides();
                    const btn = document.querySelector('#ovResetAll');
                    if (btn) btn.click();
                    const hasModal = !!document.querySelector('#confirmModal');
                    const cancel = document.querySelector('#confirmCancel');
                    if (cancel) cancel.click();
                    state.vocabOverrides = prev;
                    return { hadBtn: !!btn, hasModal, closed: !document.querySelector('#confirmModal') };
                }""")
                check(
                    "Issue #100: #ovResetAll nutzt In-App-Confirm-Modal statt window.confirm()",
                    no_confirm_100 and ov_modal_100["hadBtn"] and ov_modal_100["hasModal"] and ov_modal_100["closed"],
                    f"noNative={no_confirm_100}, modal={ov_modal_100}",
                )

                # Issue #101: .sw-toast button erfuellt WCAG AA (>= 4.5:1) in allen 76 Theme/Dark/HC-Kombinationen
                toast_101 = p79.evaluate("""() => {
                    const themeIds = ['', 'sakura', 'matcha', 'indigo', 'momiji', 'midnight', 'fuji', 'yuzu', 'torii', 'neon',
                        'hol-shogatsu', 'hol-setsubun', 'hol-hinamatsuri', 'hol-kodomo', 'hol-tanabata', 'hol-obon',
                        'hol-tsukimi', 'hol-bunka', 'hol-kurisumasu', 'hol-omisoka'];
                    const cv = document.createElement('canvas');
                    cv.width = 1; cv.height = 1;
                    const ctx = cv.getContext('2d');
                    const toRgb = c => {
                        ctx.clearRect(0, 0, 1, 1);
                        ctx.fillStyle = '#000';
                        ctx.fillStyle = c;
                        ctx.fillRect(0, 0, 1, 1);
                        const d = ctx.getImageData(0, 0, 1, 1).data;
                        return [d[0], d[1], d[2]];
                    };
                    const lum = ([r, g, b]) => {
                        const f = v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
                        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
                    };
                    const ratio = (c1, c2) => {
                        const l1 = lum(toRgb(c1)), l2 = lum(toRgb(c2));
                        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                    };
                    const toast = document.createElement('div');
                    toast.className = 'sw-toast';
                    toast.innerHTML = '<span>Update</span><button type="button">OK</button>';
                    document.body.appendChild(toast);
                    const btn = toast.querySelector('button');
                    const prevDark = document.body.classList.contains('dark');
                    const prevHc = document.body.classList.contains('hc');
                    const prevTheme = document.body.dataset.theme || '';
                    const fails = [];
                    let checked = 0;
                    for (const th of themeIds.slice(1)) {
                        for (const dark of [false, true]) {
                            for (const hc of [false, true]) {
                                document.body.classList.toggle('dark', dark);
                                document.body.classList.toggle('hc', hc);
                                document.body.dataset.theme = th;
                                const cs = getComputedStyle(btn);
                                const cr = ratio(cs.color, cs.backgroundColor);
                                checked++;
                                if (cr < 4.5) fails.push(`${th}/${dark?'d':'l'}/${hc?'hc':'std'}:${cr.toFixed(2)}`);
                            }
                        }
                    }
                    document.body.classList.toggle('dark', prevDark);
                    document.body.classList.toggle('hc', prevHc);
                    if (prevTheme) document.body.dataset.theme = prevTheme; else delete document.body.dataset.theme;
                    toast.remove();
                    return { checked, fails };
                }""")
                check(
                    "Issue #101: .sw-toast button erfuellt WCAG AA (>= 4.5:1) in allen 76 Theme/Dark/HC-Kombinationen",
                    toast_101["checked"] == 76 and len(toast_101["fails"]) == 0,
                    f"checked={toast_101['checked']}, fails={toast_101['fails'][:8]}",
                )

                # Issue #102: activeNavigationFlow() erfasst alle 11 Sub-Flows & setzt Scroll zurueck
                nav_102 = p79.evaluate("""() => {
                    const keys = ['fcState','nlState','scnState','simState','flickState','registerState','radState','srsClozeState','speechCheckState','kanjiQuizState','customQuizState'];
                    const missing = [];
                    for (const k of keys) {
                        const prev = eval(k);
                        eval(`${k} = { _t: 1 }`);
                        if (!activeNavigationFlow()) missing.push(k);
                        eval(`${k} = prev`);
                    }
                    // Verify scroll reset when entering a sub-flow
                    const prevFc = fcState;
                    tab = 'flashcards';
                    fcState = null;
                    render();
                    window.scrollTo(0, 250);
                    fcState = { source: 'A1', pairs: buildFcPool('A1'), pos: 0, flipped: false, known: 0, again: 0 };
                    render();
                    const scrolledAfter = window.scrollY;
                    fcState = prevFc;
                    return { missing, scrolledAfter };
                }""")
                check(
                    "Issue #102: activeNavigationFlow() erfasst alle 11 Sub-Flows & Scroll-Reset greift",
                    len(nav_102["missing"]) == 0 and nav_102["scrolledAfter"] == 0,
                    str(nav_102),
                )

                # Issue #103: Reverse-Pruefungsfragen setzen kein falsches lang="ja" auf DE/EN-Text
                exam_103 = p79.evaluate("""() => {
                    const prevExam = exam;
                    try {
                        beginExam(0);
                        exam.pos = 0; exam.selected = null; exam.options = null;
                        renderExam();
                        const jpLang = document.querySelector('.question')?.getAttribute('lang');
                        exam.pos = 1; exam.selected = null; exam.options = null;
                        renderExam();
                        const revLang = document.querySelector('.question')?.getAttribute('lang');
                        stopExamTimer();
                        return { jpLang, revLang };
                    } finally {
                        exam = prevExam;
                    }
                }""")
                check(
                    "Issue #103: Reverse-Pruefungsfragen haben kein lang='ja' auf DE/EN-Prompt",
                    exam_103["jpLang"] == "ja" and exam_103["revLang"] is None,
                    str(exam_103),
                )

                # Issue #104: App-Tour-Modal mit sticky Footer & kein CLS durch temporaeren Toast
                p79.set_viewport_size({"width": 390, "height": 844})
                ux_104 = p79.evaluate("""() => {
                    state.tutorialSeen = false;
                    tab = 'home'; render();
                    openTutorial(0);
                    const footer = document.querySelector('.tut-footer');
                    const nextBtn = document.querySelector('#tutNext');
                    const nextRect = nextBtn ? nextBtn.getBoundingClientRect() : null;
                    const stickyOk = !!footer && getComputedStyle(footer).position === 'sticky'
                        && !!nextRect && nextRect.bottom <= window.innerHeight + 1;
                    const closeBtn = document.querySelector('#tutClose');
                    if (closeBtn) closeBtn.click();
                    // Temporary toast must NOT add has-sw-toast (prevents first-load CLS)
                    if (typeof persistentSwToast !== 'undefined') persistentSwToast = null;
                    const oldT = document.querySelector('#swToast');
                    if (oldT) oldT.remove();
                    document.body.classList.remove('has-sw-toast');
                    showSwToast('Offline bereit', null, null, 200, true);
                    const hasClassForTemp = document.body.classList.contains('has-sw-toast');
                    const t2 = document.querySelector('#swToast');
                    if (t2) t2.remove();
                    document.body.classList.remove('has-sw-toast');
                    return { stickyOk, footerPos: footer ? getComputedStyle(footer).position : null, hasClassForTemp };
                }""")
                check(
                    "Issue #104: App-Tour-Footer sticky & temporaerer Toast loest kein has-sw-toast/CLS aus",
                    ux_104["stickyOk"] and not ux_104["hasClassForTemp"],
                    str(ux_104),
                )

                # Issue #105a: Statischer Scan ALLER 5 JS-Dateien auf native confirm/alert/prompt
                native_dialogs_105 = []
                for js_fn in ["data-core.js", "data-vocab.js", "app-practice.js", "app-games.js", "app-ui.js"]:
                    for ln_no, ln_txt in enumerate((ROOT / js_fn).read_text(encoding="utf-8-sig").splitlines(), 1):
                        if re.search(r"\b(?:window\.)?(?:confirm|alert|prompt)\s*\(", ln_txt) and "deferredInstallPrompt.prompt(" not in ln_txt and "deferredPrompt.prompt(" not in ln_txt:
                            native_dialogs_105.append(f"{js_fn}:{ln_no}")
                check(
                    "Issue #105a: 0 native confirm/alert/prompt-Aufrufe in allen 5 JS-Dateien",
                    len(native_dialogs_105) == 0,
                    str(native_dialogs_105[:8]),
                )

                # Issue #105b: Touch-Target/ARIA/ID-Audit in Sub-Views (390x844)
                p79.set_viewport_size({"width": 390, "height": 844})
                subview_tabs_105 = ["roadmap", "writing", "journal", "reading", "exams", "custom", "overrides", "drills", "games"]
                for sv_tab in subview_tabs_105:
                    p79.evaluate("t => { resetActiveViews(); tab = t; render(); }", sv_tab)
                    p79.wait_for_timeout(40)
                    run_control_audit(p79, f"Issue #105b Sub-View {sv_tab} (390x844)")
            finally:
                p79_ctx.close()
        finally:
            tm_ctx.close()


def run_dist_smoke_test(dist_url: str) -> None:
    print("\n=== Teil 3: dist/-Browser-Smoke-Test (Produktions-Build) ===", flush=True)
    from playwright.sync_api import sync_playwright

    dist_console_errors: list[str] = []
    dist_page_errors: list[str] = []
    with sync_playwright() as p:
        browser = launch_chromium(p)
        try:
            ctx = browser.new_context(viewport={"width": 390, "height": 844})
            page = ctx.new_page()
            page.set_default_timeout(15000)
            page.on("console", lambda msg: dist_console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: dist_page_errors.append(str(err)))
            page.goto(dist_url + "?test=1", wait_until="networkidle")
            page.wait_for_selector("#view .hero")
            home_text = page.inner_text("#view")
            m_total = re.search(r"([\d.,]+)\s*/\s*([\d.,]+)", home_text)
            dist_total = int(re.sub(r"[.,]", "", m_total.group(2))) if m_total else 0
            no_dev = page.evaluate("() => typeof window.__NIHONGO_DEV__ === 'undefined'") and page.locator("#devTestToggle").count() == 0
            overflows = []
            for tab_name in ["home", "learn", "practice", "review", "more"]:
                page.click(f'nav.nav button[data-tab="{tab_name}"]')
                sw = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                if sw > 1:
                    overflows.append(f"{tab_name}:{sw}px")
            page.click("#langToggle")
            page.wait_for_timeout(100)
            en_ok = page.inner_text("#langToggle").strip() == "EN"
            page.click("#langToggle")
            page.wait_for_timeout(100)
            de_ok = page.inner_text("#langToggle").strip() == "DE"
            check(
                "dist/ Smoke-Test (ohne Dev-Hooks, >=5000 Eintraege, 5 Tabs, DE/EN, 0 Fehler)",
                dist_total >= 5000 and no_dev and not overflows and en_ok and de_ok
                and len(dist_console_errors) == 0 and len(dist_page_errors) == 0,
                f"total={dist_total}, no_dev={no_dev}, overflows={overflows or '0px'}, "
                f"lang={en_ok}/{de_ok}, console={len(dist_console_errors)}, pageerr={len(dist_page_errors)}",
            )

            # Issue #78d: dist/ Service-Worker-Precache & echter Offline-Reload
            sw_ready = page.evaluate("""async () => {
                if (!('serviceWorker' in navigator)) return { ok: false, reason: 'no-sw' };
                const reg = await navigator.serviceWorker.ready;
                const keys = await caches.keys();
                let entries = 0;
                for (const k of keys) {
                    const c = await caches.open(k);
                    entries += (await c.keys()).length;
                }
                return { ok: !!reg.active && entries >= 15, keys, entries };
            }""")
            ctx.set_offline(True)
            page.reload(wait_until="domcontentloaded")
            page.wait_for_selector("#view .hero")
            offline_text = page.inner_text("#view")
            m_off = re.search(r"([\d.,]+)\s*/\s*([\d.,]+)", offline_text)
            off_total = int(re.sub(r"[.,]", "", m_off.group(2))) if m_off else 0
            ctx.set_offline(False)
            check(
                "Issue #78d: dist/ Service-Worker precacht Assets & uebersteht echten Offline-Reload",
                sw_ready["ok"] and off_total >= 5000 and len(dist_page_errors) == 0,
                f"sw={sw_ready}, offlineTotal={off_total}, pageerr={len(dist_page_errors)}",
            )
            ctx.close()
        finally:
            browser.close()


def main() -> int:
    cache_name = run_static_checks()
    run_dev_server_abort_test()
    server, url = start_server(ROOT)
    dist_dir = ROOT / "dist"
    dist_server = None
    dist_url = None
    if dist_dir.is_dir():
        dist_server, dist_url = start_server(dist_dir)
    try:
        run_browser_tests(url, cache_name)
        if dist_url:
            run_dist_smoke_test(dist_url)
        else:
            check("dist/ Verzeichnis vorhanden fuer Smoke-Test", False, str(dist_dir))
    finally:
        server.shutdown()
        server.server_close()
        if dist_server:
            dist_server.shutdown()
            dist_server.server_close()

    passed = sum(1 for ok, _, _ in results if ok)
    failed = len(results) - passed
    print(f"\n=== Zusammenfassung: {passed}/{len(results)} bestanden, {failed} fehlgeschlagen ===")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
