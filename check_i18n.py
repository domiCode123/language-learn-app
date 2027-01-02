#!/usr/bin/env python3
"""DE/EN-Vollstaendigkeitspruefung fuer die Nihongo-PWA.

  python check_i18n.py              # alle drei Pruefungen
  python check_i18n.py --static     # nur Quelltext-Scan (ohne Playwright)

1) Daten:    Hat jeder Inhalt (Thema, Vokabel, Grammatik, ...) einen EN-Eintrag?
2) Laufzeit: App im EN-Modus durchklicken und deutschen Text suchen.
3) Quelltext: Locale-Schluessel sind vollstaendig und sichtbarer Text muss in Katalogdateien liegen.

Exit-Code 1, wenn es Funde gibt.
"""
import functools, http.server, re, sys, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent
JS = ["data-core.js", "data-vocab.js", "app-practice.js", "app-games.js", "app-ui.js"]
UI_BLOCKS = ("app-games.js", "app-ui.js")
# Bewusst ohne "die", "was", "in", "an": auch englische Woerter.
GERMAN = re.compile(
    r"[äöüÄÖÜß]|\b(der|das|und|nicht|ist|ein|eine|einen|mit|für|auf|zu|zum|zur|oder|bitte|kein|keine|"
    r"dein|deine|du|ich|wird|wurde|noch|nur|schon|beim|von|dem|den|im|neu|neue|zurück|weiter|"
    r"richtig|falsch|gefunden|heute|jetzt|alle|wort|wörter|sätze|zeichen|punkte|spiel|runde|tag|"
    r"speichern|gespeichert|fehlgeschlagen|starten|wasser|berg|ziel)\b", re.I)


def is_german(text):
    text = re.sub(r"<[^>]*>", " ", text)
    return bool(GERMAN.search(text))


UI_ATTR_RE = re.compile(
    r"""\b(aria-label|title|placeholder|alt)\s*=\s*(['"])([^'"]*)\2""",
    re.I,
)
UI_ATTR_PREFIX_RE = re.compile(
    r"""\b(aria-label|title|placeholder|alt)\s*=\s*(['"])([^'"\n]*)$""",
    re.I,
)
UI_TEXT_RE = re.compile(r">([^<>\n]{1,180})<")
LATIN_TEXT_RE = re.compile(r"[A-Za-zÄÖÜäöüß]")
UI_TECHNICAL_ALLOWLIST = {"NH1:…", "NH1:...", "XP", "SRS", "CSV", "TSV", "JSON", "PDF", "IME", "TTS", "JLPT"}


def is_hard_ui_text(text):
    candidate = text.strip()
    if not candidate or candidate in UI_TECHNICAL_ALLOWLIST:
        return False
    if re.fullmatch(r"(?:ui|de|en|shell)\.[A-Za-z0-9_.-]+", candidate):
        return False
    if re.fullmatch(r"\[\[(?:ui|de|en)\.[^\]]+\]\]", candidate):
        return False
    if re.fullmatch(r"(?:A[12]|B[12]|N[25]|N[34]|[0-9]\d*)(?:\s*[·/–-]\s*(?:A[12]|B[12]|N[25]|N[34]|[0-9]\d*|[✨🔥]))*", candidate):
        return False
    if candidate in {"Hiragana", "Katakana"} or re.fullmatch(r"[a-z]+_[a-z0-9_]+", candidate):
        return False
    return bool(LATIN_TEXT_RE.search(candidate))


def direct_ui_literals(src):
    """Find literal user-facing text inside markup attributes and text nodes."""
    hits = []
    for pos, text, covered in literals(src):
        if covered or "<" not in text:
            continue
        markup = text
        for match in UI_ATTR_RE.finditer(markup):
            value = match.group(3).strip()
            if is_hard_ui_text(value):
                hits.append((pos + match.start(3), f"{match.group(1)}={value!r}"))
        for match in UI_ATTR_PREFIX_RE.finditer(markup):
            value = match.group(3).strip()
            if is_hard_ui_text(value):
                hits.append((pos + match.start(3), f"{match.group(1)}={value!r}"))
        for match in UI_TEXT_RE.finditer(markup):
            value = match.group(1).strip()
            if is_hard_ui_text(value):
                hits.append((pos + match.start(1), value))
    return hits


UI_LANG_PAIR_RE = re.compile(
    r"""(?:isEn\(\)|state\.uiLang\s*===\s*['"]en['"]|uiLang\s*===\s*['"]en['"])\s*\?\s*(['"])([^'"\n]+)\1\s*:\s*(['"])([^'"\n]+)\3"""
)
UI_LOCALE_CODES = {
    "de-DE", "en-US", "de", "en", "true", "false", "normal", "reverse", "listening",
}


def direct_language_pairs(name, src):
    """Reject literal DE/EN UI choices across all JS modules that should use locale catalogs."""
    hits = []
    for match in UI_LANG_PAIR_RE.finditer(src):
        a, b = match.group(2).strip(), match.group(4).strip()
        if a in UI_LOCALE_CODES and b in UI_LOCALE_CODES:
            continue
        if is_hard_ui_text(a) or is_hard_ui_text(b):
            hits.append((match.start(2), f"{a!r} / {b!r}"))
    return hits


INLINE_EN_MAP_RE = re.compile(r"""\bconst\s+([A-Z][A-Z0-9_]*_EN)\s*=\s*[\{\[]""")


def direct_en_maps(name, src):
    """Reject inline *_EN translation maps/arrays in app code (must live in en-content1.js / lang-en.js)."""
    return [(m.start(1), f"Inline-EN-Tabelle {m.group(1)} gehoert in en-content1.js / lang-en.js") for m in INLINE_EN_MAP_RE.finditer(src)]


LOCALE_KV_RE = re.compile(r"""(['"])((?:ui|shell)\.[^'"]+)\1\s*:\s*(['"])((?:\\.|(?!\3)[^\\])*)\3""")


def locale_catalog_checks(locale_files, js_sources):
    """Verify DE/EN ui.* key parity, placeholder parity, and zero unused ui.* keys."""
    hits = []
    kv = {lang: {m.group(2): m.group(4) for m in LOCALE_KV_RE.finditer(src)} for lang, src in locale_files.items()}
    de_keys, en_keys = set(kv["de"]), set(kv["en"])
    for key in sorted(de_keys - en_keys):
        hits.append(f"lang-en.js: UI-Schluessel {key!r} fehlt (in lang-de.js vorhanden)")
    for key in sorted(en_keys - de_keys):
        hits.append(f"lang-de.js: UI-Schluessel {key!r} fehlt (in lang-en.js vorhanden)")
    for key in sorted(de_keys & en_keys):
        p_de = sorted(set(re.findall(r"\{\d+\}", kv["de"][key])))
        p_en = sorted(set(re.findall(r"\{\d+\}", kv["en"][key])))
        if p_de != p_en:
            hits.append(f"lang-de/en.js: Platzhalter-Abweichung fuer {key!r} (DE={p_de}, EN={p_en})")
    combined_refs = "\n".join(js_sources) + "\n" + locale_files["de"]
    used_keys = set(re.findall(r"""['"]((?:ui|shell)\.[^'"]+)['"]""", "\n".join(js_sources)))
    used_keys |= set(re.findall(r"""\[\[((?:ui|shell)\.[^\]\s]+)\]\]""", combined_refs))
    for key in sorted((de_keys | en_keys) - used_keys):
        hits.append(f"lang-de/en.js: ungenutzter UI-Schluessel {key!r}")
    return hits


def direct_ui_data_locale_uses(name, src):
    """Reject language-specific helpers and literals in card/group metadata."""
    hits = []
    block_re = re.compile(
        r"""\bconst\s+([A-Za-z_$][\w$]*(?:Cards|Groups))\s*=\s*\[(.*?)\n\s*\];""",
        re.S,
    )
    for block in block_re.finditer(src):
        variable, block_src = block.group(1), block.group(2)
        offset = block.start(2)
        for match in re.finditer(r"\b(deText|enText)\s*\(", block_src):
            hits.append((offset + match.start(), f"{variable}: {match.group(1)}() erzwingt eine Sprache"))
        for match in re.finditer(
            r"""\b(de|en|title|desc|sub|label)\s*:\s*(['"])([^'"\n]+)\2""",
            block_src,
            re.I,
        ):
            value = match.group(3).strip()
            if is_hard_ui_text(value):
                hits.append((offset + match.start(3), f"{variable}.{match.group(1)}={value!r}"))
    return hits


def direct_ui_data_literals(name, src):
    """Find direct strings in known UI metadata blocks."""
    hits = []
    blocks = []
    def inspect_fields(variable, fields):
        block = re.search(rf"const\s+{variable}\s*=\s*\[(.*?)\n\s*\];", src, re.S)
        if not block:
            return
        block_src, offset = block.group(1), block.start(1)
        for field in fields:
            for match in re.finditer(rf"""\b{field}\s*:\s*(['"])([^'"\n]+)\1""", block_src):
                if is_hard_ui_text(match.group(2)):
                    hits.append((offset + match.start(2), f"{field}={match.group(2)!r}"))
        blocks.append((block_src, offset))

    def inspect_tuple_lines(variable, literal_offset):
        block = re.search(rf"const\s+{variable}\s*=\s*\[(.*?)\]\s*;", src, re.S)
        if not block:
            return
        block_src, offset = block.group(1), block.start(1)
        line_offset = 0
        for line in block_src.splitlines(True):
            found = [item for item in literals(line) if is_hard_ui_text(item[1])]
            for pos, value, _ in found[literal_offset:]:
                hits.append((offset + line_offset + pos, value))
            line_offset += len(line)
        blocks.append((block_src, offset))

    if name == "app-ui.js":
        inspect_fields("COLOR_THEMES", ("sub", "desc"))
        inspect_fields("JP_HOLIDAYS", ("sub", "msg"))
        inspect_fields("APP_ICON_PRESETS", ("nameDe", "nameEn", "subDe", "subEn"))
        block = re.search(r"const\s+TUTORIAL_STEPS\s*=\s*\[(.*?)\n\s*\];", src, re.S)
        if block:
            block_src, offset = block.group(1), block.start(1)
            for match in re.finditer(r"""\b(badge|title|intro|tip|goLabel)\s*:\s*(['"])([^'"\n]+)\2""", block_src):
                if is_hard_ui_text(match.group(3)):
                    hits.append((offset + match.start(3), f"{match.group(1)}={match.group(3)!r}"))
            for match in re.finditer(r"""\[\s*(['"])[^'"\n]*\1\s*,\s*(['"])([^'"\n]+)\2""", block_src):
                if is_hard_ui_text(match.group(3)):
                    hits.append((offset + match.start(3), match.group(3)))
            blocks.append((block_src, offset))
    if name == "app-games.js":
        inspect_fields("DAILY_QUEST_POOL", ("title", "desc"))
        inspect_fields("MEDIA_TIPS", ("cat", "title", "titleEn", "tip", "tipEn"))
        for match in re.finditer(r"""\bde\s*:\s*(['"])([^'"\n]+)\1""", src):
            if is_hard_ui_text(match.group(2)):
                hits.append((match.start(2), f"fallback.de={match.group(2)!r}"))
        klen_block = re.search(r"const\s+KANA_LEN_PAIRS\s*=\s*\[(.*?)\n\s*\];", src, re.S)
        if klen_block:
            bsrc, boff = klen_block.group(1), klen_block.start(1)
            for match in re.finditer(r"""(?:\[|,\s*)'[^']+',\s*'[^']+',\s*'([^']+)'""", bsrc):
                if is_hard_ui_text(match.group(1)):
                    hits.append((boff + match.start(1), f"KANA_LEN_PAIRS={match.group(1)!r}"))
        part_block = re.search(r"const\s+PARSER_PARTICLES\s*=\s*\{(.*?)\};", src, re.S)
        if part_block:
            bsrc, boff = part_block.group(1), part_block.start(1)
            for match in re.finditer(r""":\s*(['"])([^'"\n]+)\1""", bsrc):
                if is_hard_ui_text(match.group(2)):
                    hits.append((boff + match.start(2), f"PARSER_PARTICLES={match.group(2)!r}"))
        block = re.search(r"const\s+gCards\s*=\s*\[(.*?)\n\s*\];", src, re.S)
        if block:
            block_src, offset = block.group(1), block.start(1)
            for match in re.finditer(
                r"""^\s*\[\s*['"]go[A-Za-z0-9]+['"]\s*,\s*['"][^'"]*['"]\s*,\s*(['"])([^'"]+)\1\s*,\s*(['"])([^'"]+)\3\s*,""",
                block_src,
                re.M,
            ):
                if is_hard_ui_text(match.group(2)):
                    hits.append((offset + match.start(2), match.group(2)))
                if is_hard_ui_text(match.group(4)):
                    hits.append((offset + match.start(4), match.group(4)))
            blocks.append((block_src, offset))
    if name == "app-practice.js":
        for match in re.finditer(r"""\bdrillState\s*=\s*\{[^{}]*\btitle\s*:\s*(['"])([^'"\n]+)\1""", src):
            if is_hard_ui_text(match.group(2)):
                hits.append((match.start(2), f"drillState.title={match.group(2)!r}"))
        inspect_fields("sentenceExercises", ("prompt", "promptEn"))
        inspect_fields("_JP_WEEKDAYS", ("de", "en"))
        inspect_fields("MINI_SCENARIOS", ("title", "desc", "de"))
        inspect_fields("SPEECH_PROMPTS", ("de", "en"))
        inspect_fields("REAL_SIMULATORS", ("titleDe", "titleEn", "descDe", "descEn", "headDe", "headEn", "goalDe", "goalEn", "expDe", "expEn"))
        inspect_fields("REGISTER_SETS", ("de", "en", "noteDe", "noteEn"))
        inspect_fields("KANJI_RADICALS", ("nameDe", "nameEn"))
        inspect_fields("RADICAL_COMBOS", ("de", "en"))
        for var_name in ("CONJ_VERBS", "CONJ_ADJS"):
            cblock = re.search(rf"const\s+{var_name}\s*=\s*\[(.*?)\n\s*\];", src, re.S)
            if cblock:
                bsrc, boff = cblock.group(1), cblock.start(1)
                for match in re.finditer(r"""\['[^']+','(?:ichidan|godan|suru|kuru|i|na)','([^']+)'\]""", bsrc):
                    if is_hard_ui_text(match.group(1)):
                        hits.append((boff + match.start(1), f"{var_name}={match.group(1)!r}"))
        for var_name in ("VERB_FORMS", "ADJ_FORMS"):
            fblock = re.search(rf"const\s+{var_name}\s*=\s*\[(.*?)\n\s*\];", src, re.S)
            if fblock:
                bsrc, boff = fblock.group(1), fblock.start(1)
                for match in re.finditer(r"""\['[a-zA-Z]+','([^']+)'\]""", bsrc):
                    if is_hard_ui_text(match.group(1)):
                        hits.append((boff + match.start(1), f"{var_name}={match.group(1)!r}"))
        inspect_tuple_lines("RARE_BG_FX", 1)
        inspect_tuple_lines("VOCAB_FACTS", 2)
        block = re.search(r"const\s+listeningTasks\s*=\s*\[(.*?)\n\s*\];", src, re.S)
        if block:
            block_src, offset = block.group(1), block.start(1)
            for pos, value, covered in literals(block_src):
                if covered or not is_hard_ui_text(value):
                    continue
                candidate = value.strip()
                if re.fullmatch(r"[a-z]+_[a-z0-9_]+", candidate):
                    continue
                hits.append((offset + pos, value))
            blocks.append((block_src, offset))
    if name in ("data-core.js", "data-vocab.js"):
        for match in re.finditer(r"""\b(title|desc|titleDe|titleEn|descDe|descEn|tDe|tEn|prompt|promptEn)\s*:\s*(['"])([^'"\n]+)\2""", src):
            if is_hard_ui_text(match.group(3)):
                hits.append((match.start(3), f"{match.group(1)}={match.group(3)!r}"))
    for block_src, offset in blocks:
        for match in re.finditer(r"<text\b[^>]*>([^<]*)</text>", block_src, re.I):
            value = match.group(1).strip()
            if is_hard_ui_text(value):
                hits.append((offset + match.start(1), value))
    return hits + direct_ui_data_locale_uses(name, src)


def direct_tr_lang_args(src):
    """Reject 3-arg tr(key, deArgs, enArgs) calls where DE and EN argument expressions diverge."""
    hits = []
    for match in re.finditer(
        r"""\btr\(\s*(['"][^'"]+['"])\s*,\s*(\[[^\]]*\])\s*,\s*(\[[^\]]*\])\s*\)""",
        src,
    ):
        if match.group(2).strip() != match.group(3).strip():
            hits.append((match.start(2), f"abweichende tr()-Sprachargumente {match.group(2)} vs. {match.group(3)}"))
    return hits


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


def static_check():
    hits, locale_refs = [], set()
    locale_files = {
        "de": (ROOT / "lang-de.js").read_text(encoding="utf-8-sig"),
        "en": (ROOT / "lang-en.js").read_text(encoding="utf-8-sig"),
    }
    locale_keys = {
        lang: set(re.findall(r"""['"]((?:ui|de|en|shell)\.[^'"]+)['"]""", src))
        for lang, src in locale_files.items()
    }
    js_sources = []
    for name in JS:
        src = (ROOT / name).read_text(encoding="utf-8-sig")
        js_sources.append(src)
        if re.search(r"\bL\s*\(", src):
            hits.append(f"{name}: veralteter Inline-i18n-Aufruf L(...)")
        for helper, expected_langs in (("tr", ("de", "en")), ("deText", ("de",)), ("enText", ("en",))):
            for key in re.findall(rf"""\b{helper}\(\s*['"]((?:ui|de|en|shell)\.[^'"]+)['"]""", src):
                locale_refs.add((name, helper, key))
                for lang in expected_langs:
                    if key not in locale_keys[lang]:
                        hits.append(f"{name}: {helper}({key!r}) fehlt in {lang}")
        for field, key in re.findall(
            r"""\b(nameKey|subKey|msgKey|titleKey)\s*:\s*['"]((?:ui|de|en|shell)\.[^'"]+)['"]""",
            src,
        ):
            locale_refs.add((name, field, key))
            for lang in ("de", "en"):
                if key not in locale_keys[lang]:
                    hits.append(f"{name}: {field}={key!r} fehlt in {lang}")
        for pos, text, ok in literals(src):
            if ok or not is_german(text):
                continue
            if text == "zu" and re.search(r"[ずづズヅ]\s*:\s*$", src[max(0, pos - 8):pos]):
                continue
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: {text.strip()[:90]!r}")
        for pos, text in direct_ui_literals(src):
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: harter UI-Text {text[:100]!r}")
        for pos, text in direct_language_pairs(name, src):
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: harte Inline-Sprachwahl {text[:100]!r}")
        for pos, text in direct_en_maps(name, src):
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: {text[:100]}")
        for pos, text in direct_ui_data_literals(name, src):
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: harte UI-Metadaten {text[:100]!r}")
        for pos, text in direct_tr_lang_args(src):
            line = src.count("\n", 0, pos)
            hits.append(f"{name}:{line + 1}: {text[:120]}")
    hits.extend(locale_catalog_checks(locale_files, js_sources))
    for lang, required in (("de", ("shell.title",)), ("en", ("shell.title",))):
        for key in required:
            if key not in locale_keys[lang]:
                hits.append(f"lang-{lang}.js: Pflichtschluessel {key!r} fehlt")
        for m in re.finditer(r'"((?:ui|de|en|shell|common)\.[^"]+)"\s*:\s*"((?:[^"\\]|\\.)*)"', locale_files[lang]):
            if "??" in m.group(2) or "\ufffd" in m.group(2):
                hits.append(f"lang-{lang}.js: korrupter Platzhalter in {m.group(1)!r}: {m.group(2)[:60]!r}")
    manifests = [ROOT / "manifest.webmanifest", *(ROOT / "icons").glob("manifest-*.webmanifest")]
    for manifest_path in manifests:
        try:
            import json
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception as exc:
            hits.append(f"{manifest_path.name}: ungueltiges Manifest ({exc})")
            continue
        for field in ("name", "short_name", "description"):
            value = manifest.get(field, "")
            if is_german(value):
                hits.append(f"{manifest_path.name}: {field} ist nicht sprachneutral")
        if "orientation" in manifest and manifest["orientation"] != "any":
            hits.append(f"{manifest_path.name}: Ausrichtung ist nicht frei")
        if "lang" in manifest:
            hits.append(f"{manifest_path.name}: einsprachiges lang-Attribut")
    return hits, [f"{len(locale_refs)} gepruefte Locale-Referenzen"]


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
  list('Hoertests-DE',listeningTasks,w.NIHONGO_DE_LISTENING,x=>x[0]);
  list('Szenarien',MINI_SCENARIOS,w.NIHONGO_EN_SCENARIOS,x=>x.id);
  if(typeof RARE_BG_FX!=='undefined')RARE_BG_FX.forEach(x=>{if(!x[1]||!has(w.NIHONGO_I18N_EN,x[1]))add('RARE_BG_FX',x[0])});
  if(typeof MEDIA_TIPS!=='undefined')MEDIA_TIPS.forEach(x=>{if(!x.tipEn)add('MEDIA_TIPS',x.title)});
  if(typeof exampleMap!=='undefined')for(const k of exampleMap.keys()){if(!has(w.NIHONGO_EN_EXAMPLES,k))add('Beispielsaetze',k)}
  if(typeof TRAVEL_PHRASES!=='undefined'){
    const tc=w.NIHONGO_EN_TRAVEL_CATS||{}, tp=w.NIHONGO_EN_TRAVEL_PHRASES||{};
    TRAVEL_PHRASES.forEach(p=>{if(!has(tc,p[0]))add('Travel-Kategorien',p[0]);if(!has(tp,p[1]))add('Travel-Phrasen',p[1])});
  }
  if(typeof JP_SIGNS!=='undefined'){
    const sg=w.NIHONGO_EN_SIGNS||{};
    JP_SIGNS.forEach(s=>{if(!Array.isArray(sg[s[0]])||!sg[s[0]][0]||!sg[s[0]][1])add('Schilder',s[0])});
  }
  if(typeof KANA_CONF_CHARS!=='undefined'&&(!Array.isArray(w.NIHONGO_EN_KANA_CONF)||w.NIHONGO_EN_KANA_CONF.length<KANA_CONF_CHARS.length))add('Kana-Conf','count');
  if(typeof KANA_LEN_PAIRS!=='undefined'&&(!Array.isArray(w.NIHONGO_EN_KANA_LEN)||w.NIHONGO_EN_KANA_LEN.length<KANA_LEN_PAIRS.length))add('Kana-Len','count');
  if(typeof PARSER_PARTICLES!=='undefined')Object.keys(PARSER_PARTICLES).forEach(k=>{if(!has(w.NIHONGO_EN_PARSER_PARTICLES,k))add('Parser-Partikel',k)});
  const pr=w.NIHONGO_EN_PRACTICE||{};
  if(typeof CONJ_VERBS!=='undefined')CONJ_VERBS.forEach(v=>{if(!has(pr,v[2]))add('CONJ_VERBS',v[0])});
  if(typeof CONJ_ADJS!=='undefined')CONJ_ADJS.forEach(v=>{if(!has(pr,v[2]))add('CONJ_ADJS',v[0])});
  if(typeof VERB_FORMS!=='undefined')VERB_FORMS.forEach(v=>{if(!has(pr,v[1]))add('VERB_FORMS',v[0])});
  if(typeof ADJ_FORMS!=='undefined')ADJ_FORMS.forEach(v=>{if(!has(pr,v[1]))add('ADJ_FORMS',v[0])});
  if(typeof TRANS_PAIRS!=='undefined')TRANS_PAIRS.forEach((v,i)=>{if(!has(pr,v[2])||!has(pr,v[5]))add('TRANS_PAIRS',String(i))});
  if(typeof ONOM_LIST!=='undefined')ONOM_LIST.forEach(v=>{if(!has(pr,v[1]))add('ONOM_LIST',v[0])});
  if(typeof PITCH_PAIRS!=='undefined')PITCH_PAIRS.forEach((v,i)=>{if(!has(pr,v[2])||!has(pr,v[5])||!has(pr,v[6]))add('PITCH_PAIRS',String(i))});
  if(typeof KANJI_MNEMONICS!=='undefined')Object.entries(KANJI_MNEMONICS).forEach(([k,v])=>{if(!has(pr,v))add('KANJI_MNEMONICS',k)});
  if(typeof PARTICLE_TASKS!=='undefined')PARTICLE_TASKS.forEach((v,i)=>{if(!has(pr,v[4]))add('PARTICLE_TASKS',String(i))});
  if(typeof COUNTER_TASKS!=='undefined')COUNTER_TASKS.forEach((v,i)=>{if((v[0]!=='Yen'&&!has(pr,v[0]))||!has(pr,v[1])||!has(pr,v[4]))add('COUNTER_TASKS',String(i))});
  if(typeof KEIGO_SETS!=='undefined')KEIGO_SETS.forEach((v,i)=>{if(!has(pr,v[0])||!has(pr,v[4]))add('KEIGO_SETS',String(i))});
  if(typeof REAL_SIMULATORS!=='undefined')REAL_SIMULATORS.forEach(s=>{if(!s.titleEn||!s.descEn)add('REAL_SIMULATORS',s.id);(s.steps||[]).forEach((st,i)=>{if(!st.headEn||!st.goalEn||!st.expEn)add('REAL_SIMULATORS',s.id+':'+i)})});
  if(typeof REGISTER_SETS!=='undefined')REGISTER_SETS.forEach((r,i)=>{if(!r.en)add('REGISTER_SETS',String(i))});
  if(typeof KANJI_RADICALS!=='undefined')KANJI_RADICALS.forEach(r=>{if(!r.nameEn)add('KANJI_RADICALS',r.r);(r.items||[]).forEach((it,i)=>{if(!it[3])add('KANJI_RADICALS',r.r+':'+i)})});
  if(typeof RADICAL_COMBOS!=='undefined')RADICAL_COMBOS.forEach((c,i)=>{if(!c.en)add('RADICAL_COMBOS',String(i))});
  if(typeof SPEECH_PROMPTS!=='undefined')SPEECH_PROMPTS.forEach((p,i)=>{if(!p.en)add('SPEECH_PROMPTS',String(i))});
  if(typeof STUDY_PLANS!=='undefined')STUDY_PLANS.forEach(p=>{if(!p.titleEn||!p.descEn)add('STUDY_PLANS',p.id);(p.days||[]).forEach((d,i)=>{if(!d.tEn)add('STUDY_PLANS',p.id+':'+i)})});
  if(typeof VOCAB_FACTS!=='undefined')VOCAB_FACTS.forEach((f,i)=>{if(!f[3]||!f[5])add('VOCAB_FACTS',String(i))});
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
                page.evaluate("() => document.querySelectorAll('#view details:not([open])').forEach(d => { d.open = true; })")
                collect_text(where, page.evaluate(TEXT_JS))
                visited += 1
                # erste Antwort anklicken, damit auch Feedback-Texte erscheinen
                btn = page.query_selector("#view .answers button")
                if btn:
                    btn.click(timeout=1000)
                    collect_text(where + " (nach Antwort)", page.evaluate(TEXT_JS))
            except Exception as exc:
                errors.append(f"{where}: {str(exc).splitlines()[0][:120]}")
        try:
            fresh()
            page.click('nav.nav button[data-tab="practice"]')
            page.click('#view [data-go-tab="games"]')
            page.wait_for_selector("#goFall")
            collect_text("Mini-Games Hub (visible click)", page.evaluate(TEXT_JS))
            visited += 1
        except Exception as exc:
            errors.append(f"Mini-Games Hub (visible click): {str(exc).splitlines()[0][:120]}")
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
    section("Strukturelle i18n-Verstoesse", hits)
    report.append(f"\n=== Locale-Referenzen: {len(tables)} ===")
    report.extend(tables)
    text = "\n".join(report)
    (ROOT / "i18n-report.txt").write_text(text, encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    print(text)
    print(f"\nGesamt: {total} Funde (auch in i18n-report.txt)")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
