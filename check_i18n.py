#!/usr/bin/env python3
"""DE/EN-Vollstaendigkeitspruefung fuer die Nihongo-PWA.

  python check_i18n.py              # alle drei Pruefungen
  python check_i18n.py --static     # nur Quelltext-Scan (ohne Playwright)
  python check_i18n.py --all        # auch jede Zeile aus Datentabellen listen

1) Daten:    Hat jeder Inhalt (Thema, Vokabel, Grammatik, ...) einen EN-Eintrag?
2) Laufzeit: App im EN-Modus durchklicken und deutschen Text suchen.
3) Quelltext: deutsche String-Literale ohne L(...)/isEn() (Kandidatenliste).

Ausnahmen (ein Textausschnitt pro Zeile) kommen in i18n-allow.txt.
Exit-Code 1, wenn es Funde gibt.
"""
import functools, http.server, re, sys, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent
JS = ["data-core.js", "data-vocab.js", "app-practice.js", "app-games.js", "app-ui.js"]
ALLOW_FILE = ROOT / "i18n-allow.txt"
ALLOW = [l.strip() for l in ALLOW_FILE.read_text(encoding="utf-8").splitlines()
         if l.strip() and not l.startswith("#")] if ALLOW_FILE.exists() else []
# Reine DE-Daten, deren EN-Fassung in en-*.js liegt (prueft Teil 1).
COVERED = {"units", "nextPacks", "extraPacks", "milestonePacks", "advancedPacks", "everydayPacks",
           "sentencePacks", "vocabularyPacks", "grammarNotes", "conversations", "stories",
           "writingTasks", "listeningTasks", "MINI_SCENARIOS"}
# Bewusst ohne "die", "was", "in", "an": auch englische Woerter.
GERMAN = re.compile(
    r"[äöüÄÖÜß]|\b(der|das|und|nicht|ist|ein|eine|einen|mit|für|auf|zu|zum|zur|oder|bitte|kein|keine|"
    r"dein|deine|du|ich|wird|wurde|noch|nur|schon|beim|von|dem|den|im|neu|neue|zurück|weiter|"
    r"richtig|falsch|gefunden|heute|jetzt|alle|wort|wörter|sätze|zeichen|punkte|spiel|runde|tag|"
    r"speichern|gespeichert|fehlgeschlagen|starten|wasser|berg|ziel)\b", re.I)


def is_german(text):
    if any(a in text for a in ALLOW):
        return False
    text = re.sub(r"<[^>]*>", " ", text)
    return bool(GERMAN.search(text))


def literals(src):
    """Liefert (Position, Text, abgedeckt) fuer alle String-Literale."""
    out, stack = [], []          # stack: [Klammer, ist_L_Aufruf]
    i, n, last = 0, len(src), ""  # last: letztes Token (Regex vs. Division)

    def covered(pos):
        if any(f[1] for f in stack):
            return True
        before = src[max(0, pos - 250):pos].split(";")[-1]
        return bool(re.search(r"(isEn\(\)|\ben|\bisEN)\s*\?|de\s*:\s*$", before))

    def template(j):
        buf, start = [], j
        while j < n and src[j] != "`":
            if src[j] == "\\":
                j += 2
                continue
            if src.startswith("${", j):
                stack.append(["${", False])
                break
            buf.append(src[j])
            j += 1
        out.append((start, "".join(buf), covered(start)))
        return j + (2 if src.startswith("${", j) else 1)

    while i < n:
        c = src[i]
        if src.startswith("//", i):
            i = src.find("\n", i) % (n + 1)
            continue
        if src.startswith("/*", i):
            i = src.find("*/", i + 2) + 2
            continue
        if c in "'\"":
            j = i + 1
            while j < n and src[j] != c:
                j += 2 if src[j] == "\\" else 1
            out.append((i, src[i + 1:j], covered(i)))
            i, last = j + 1, "x"
            continue
        if c == "`":
            i, last = template(i + 1), "x"
            continue
        if c == "/" and (last in "(,=:[!&|?{};+-*<>~^%" or last == "return"):
            j, cls = i + 1, False
            while j < n and (cls or src[j] != "/") and src[j] != "\n":
                if src[j] == "\\":
                    j += 1
                elif src[j] in "[]":
                    cls = src[j] == "["
                j += 1
            i, last = j + 1, "x"
            continue
        if c.isalnum() or c in "_$":
            m = re.compile(r"[\w$]+").match(src, i)
            i, last = m.end(), m.group()
            continue
        if c in "([{":
            stack.append([c, c == "(" and last == "L"])
        elif c in ")]}" and stack:
            top = stack.pop()
            if c == "}" and top[0] == "${":
                i, last = template(i + 1), "x"
                continue
        if not c.isspace():
            last = c
        i += 1
    return out


def skip_ranges(src):
    for m in re.finditer(r"^(?:const|let) (\w+)\s*=\s*\[", src, re.M):
        if m.group(1) in COVERED:
            end = re.compile(r"\]\s*;").search(src, m.end())
            yield m.start(), end.end() if end else m.end()


def table_of(lines, i):
    """Name der Datentabelle, in der Zeile i steht; None = normaler Code."""
    while i >= 0:
        line = lines[i]
        if re.match(r"(async )?function\b", line):
            return None
        m = re.match(r"(?:const|let) (\w+)", line)
        if m:
            return m.group(1)
        if line.startswith(("for", "window.", "Object.", "{")):
            return "(Vokabel-Ergänzungen)"
        i -= 1
    return None


def static_check():
    hits, tables = [], {}
    for name in JS:
        src = (ROOT / name).read_text(encoding="utf-8-sig")
        skip = list(skip_ranges(src))
        for pos, text, ok in literals(src):
            if ok or text in ("B1-Ziel", "B2-Ziel") or not is_german(text) or any(a <= pos < b for a, b in skip):
                continue
            line = src.count("\n", 0, pos)
            table = table_of(src.split("\n"), line)
            if table and "--all" not in sys.argv:
                tables[f"{name}: {table}"] = tables.get(f"{name}: {table}", 0) + 1
            else:
                hits.append(f"{name}:{line + 1}: {text.strip()[:90]!r}")
    return hits, [f"{v:5}  {k}" for k, v in sorted(tables.items(), key=lambda x: -x[1])]


DATA_JS = r"""() => {
  state.uiLang='en';
  const miss={}, add=(k,v)=>(miss[k]=miss[k]||[]).push(v), has=(o,k)=>o&&o[k]!=null;
  const w=window, ev=w.NIHONGO_EN_VOCAB||{};
  for(const u of units){
    if(!has(w.NIHONGO_EN_UNITS,u.id)) add('Themen',u.id);
    if(u.id==='hira'||u.id==='kata') continue;
    u.items.forEach((x,i)=>{const f=typeof factByJp==='function'&&factByJp(x[0]);
      if(!ev[itemId(u,i)]&&!ev[x[0]]&&!(f&&f[3])) add('Vokabeln',itemId(u,i))});
  }
  const list=(label,arr,map,key)=>arr.forEach((x,i)=>{const k=key(x,i);if(!has(map,k))add(label,String(k))});
  list('Grammatik',grammarNotes,w.NIHONGO_EN_GRAMMAR,(x,i)=>i);
  list('Dialoge',conversations,w.NIHONGO_EN_DIALOGUES,(x,i)=>i);
  list('Lesetexte',stories,w.NIHONGO_EN_STORIES,(x,i)=>i);
  list('Schreibaufgaben',writingTasks,w.NIHONGO_EN_WRITING,x=>x.id);
  list('Hoertests',listeningTasks,w.NIHONGO_EN_LISTENING,x=>x[0]);
  list('Szenarien',MINI_SCENARIOS,w.NIHONGO_EN_SCENARIOS,x=>x.id);
  if(typeof RARE_BG_FX!=='undefined')RARE_BG_FX.forEach(x=>{if(!x[2])add('RARE_BG_FX',x[0])});
  if(typeof MEDIA_TIPS!=='undefined')MEDIA_TIPS.forEach(x=>{if(!x.tipEn)add('MEDIA_TIPS',x.title)});
  if(typeof exampleMap!=='undefined')for(const k of exampleMap.keys()){if(!has(w.NIHONGO_EN_EXAMPLES,k))add('Beispielsaetze',k)}
  return miss;
}"""

# Sichtbaren Text + Attribute einsammeln (Kinder einzeln, damit Funde kurz bleiben).
TEXT_JS = r"""() => {
  const out=[], walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n;(n=walk.nextNode());) if(!n.parentElement.closest('script,style,[lang=ja]')) out.push(n.textContent);
  document.querySelectorAll('[title],[placeholder],[aria-label],[alt]').forEach(e=>
    ['title','placeholder','aria-label','alt'].forEach(a=>out.push(e.getAttribute(a)||'')));
  return out.map(s=>s.trim()).filter(Boolean);
}"""


def runtime_check():
    from playwright.sync_api import sync_playwright

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    src = "".join((ROOT / f).read_text(encoding="utf-8-sig") for f in JS)
    tabs = sorted(set(re.findall(r"tab===['\"](\w+)['\"]", src)) | {"settings"})
    starters = sorted(set(re.findall(r"^\s*function (start\w+)\(\)|^\s*function (start\w+(?:Drill|Game))\(\w*(?:=[^)]*)?\)", src, re.M)))
    starters = sorted({a or b for a, b in starters})
    found, errors, visited = {}, [], 0

    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception:
            browser = p.chromium.launch(channel="msedge", headless=True)
        page = browser.new_page(service_workers="block")
        page.on("dialog", lambda d: (collect_text("alert()", [d.message]), d.dismiss()))

        def collect_text(where, texts):
            for t in texts:
                if is_german(t):
                    found.setdefault(t[:110], where)
                if re.search(r"\bundefined\b", t):
                    found.setdefault(f"[undefined] {t[:90]}", where)

        def fresh():
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            page.wait_for_function("typeof state!=='undefined' && document.querySelector('#view').children.length")
            page.wait_for_timeout(250)
            page.evaluate("() => {state.uiLang='en'; syncStaticChromeLang(); render()}")

        fresh()
        data = page.evaluate(DATA_JS)
        views = [(f"Tab {t}", f"() => {{tab='{t}'; render()}}") for t in tabs]
        views += [("Tab review (stats)", "() => {window._reviewSubTab='stats'; state.reviewSubTab='stats'; tab='review'; render()}")]
        views += [("Tab review (practice)", "() => {window._reviewSubTab='practice'; state.reviewSubTab='practice'; tab='review'; render()}")]
        views += [(f"{s}()", f"() => {{{s}()}}") for s in starters]
        views += [(f"Tutorial {i + 1}", f"() => openTutorial({i})") for i in range(page.evaluate("TUTORIAL_STEPS.length"))]
        for where, js in views:
            try:
                fresh()
                page.evaluate(js)
                page.wait_for_timeout(100)
                collect_text(where, page.evaluate(TEXT_JS))
                visited += 1
                # erste Antwort anklicken, damit auch Feedback-Texte erscheinen
                btn = page.query_selector("#view .answers button")
                if btn:
                    btn.click(timeout=1000)
                    collect_text(where + " (nach Antwort)", page.evaluate(TEXT_JS))
            except Exception as exc:
                errors.append(f"{where}: {str(exc).splitlines()[0][:120]}")
        # Hör-Diktat nach Vergleichen im EN-Modus prüfen (Diff + Übersetzung)
        try:
            fresh()
            page.evaluate("() => {tab='dictation'; dictIdxPos=0; dictResult=null; render()}")
            page.wait_for_selector("#dictCheck")
            page.fill("#dictInput", "test")
            page.click("#dictCheck")
            page.wait_for_timeout(100)
            collect_text("Tab dictation (nach Vergleich)", page.evaluate(TEXT_JS))
            visited += 1
        except Exception as exc:
            errors.append(f"Tab dictation (nach Vergleich): {str(exc).splitlines()[0][:120]}")
        # Heute-Mix (5 Min.) komplett im EN-Modus durchlaufen
        try:
            fresh()
            page.evaluate("() => startTodayMix(5)")
            page.wait_for_timeout(120)
            mix_steps = page.evaluate("() => todayMixState ? todayMixState.items.length : 0")
            for idx in range(mix_steps):
                where = f"TodayMix Schritt {idx + 1}"
                collect_text(where, page.evaluate(TEXT_JS))
                info = page.evaluate("""() => {
                  const it = todayMixState && todayMixState.items[todayMixState.pos];
                  const btns = [...document.querySelectorAll('#view .answers button')].map(b => b.textContent.trim());
                  return {phase: it ? it.phase : '', btns};
                }""")
                if info["phase"] == "listen" and any(len(b) <= 1 for b in info["btns"]):
                    found.setdefault(f"[1-char-option] {info['btns']}", where)
                btn = page.query_selector("#view .answers button")
                if btn:
                    btn.click(timeout=1000)
                    page.wait_for_timeout(60)
                    collect_text(where + " (nach Antwort)", page.evaluate(TEXT_JS))
                nxt = page.query_selector("#mixNext")
                if nxt:
                    nxt.click(timeout=1000)
                    page.wait_for_timeout(60)
            collect_text("TodayMix Ergebnis", page.evaluate(TEXT_JS))
            visited += 1
        except Exception as exc:
            errors.append(f"TodayMix EN: {str(exc).splitlines()[0][:120]}")
        browser.close()
    server.shutdown()
    return data, [f"[{w}] {t!r}" for t, w in found.items()], visited, errors


def main():
    report, total = [], 0

    def section(title, lines):
        nonlocal total
        total += len(lines)
        report.append(f"\n=== {title}: {len(lines)} ===")
        report.extend(lines)

    if "--static" not in sys.argv:
        data, visible, visited, errors = runtime_check()
        section("Fehlende EN-Daten", [f"{k}: {len(v)} fehlen, z. B. {v[:5]}" for k, v in data.items()])
        section(f"Deutscher Text im EN-Modus ({visited} Ansichten)", visible)
        report.append(f"\n=== Nicht pruefbare Ansichten: {len(errors)} ===")
        report.extend(errors)
    hits, tables = static_check()
    section("Quelltext-Kandidaten im Code ohne L()/isEn()", hits)
    report.append(f"\n=== Info: deutsche Texte in Datentabellen (zaehlt nicht, Details mit --all): {len(tables)} ===")
    report.extend(tables)
    text = "\n".join(report)
    (ROOT / "i18n-report.txt").write_text(text, encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    print(text)
    print(f"\nGesamt: {total} Funde (auch in i18n-report.txt)")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
