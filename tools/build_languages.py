"""Writes nl/, fr/ and assets/js/lang-*.js from the English pages and texts.txt.

Run after every change to an English page, data.js or texts.txt:
    py -3.12 tools/build_languages.py
It stops when a text has no translation, so no page is left half English.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index", "services", "pricing", "about", "contact"]
KEEP = {"ABLKOV LAB", "Ali Alibekov", "EN", "NL", "FR", "English", "Nederlands", "Français",
        "2026", "&copy;", "alialibekov982@gmail.com", "summary_large_image", "website"}
# Letters of the home headline that turn into tiles together (index without spaces), and
# sizes of the large titles: (font-stretch, size in % of the column).
GROUPS = {"nl": [[8, 15], [18, 25], [0, 2], [26, 31], [3, 7], [16, 17]],
          "fr": [[13, 17], [33, 38], [0, 3], [23, 29], [4, 9], [18, 20]]}
HERO = {"nl": [("125%", "12.9em"), ("62%", "20.2em"), ("62%", "13.25em")],
        "fr": [("112%", "11.1em"), ("62%", "15.2em"), ("62%", "11.8em")]}
TITLES = {"nl": {"services": ("125%", 15), "pricing": ("125%", 18), "about": ("75%", 13), "contact": ("110%", 16.5)},
          "fr": {"services": ("125%", 15), "pricing": ("125%", 20), "about": ("75%", 16), "contact": ("110%", 14)}}


def tidy_french(text):
    return re.sub(r" (?=[?!:;])", "\u00a0", text).replace("'", "\u2019")


def read_texts():
    page, script, target = {}, {}, None
    target = page
    for n, line in enumerate((ROOT / "tools/texts.txt").read_text("utf8").splitlines(), 1):
        if line == "[scripts]":
            target = script
        if not line.strip() or line[0] in "#[":
            continue
        parts = [p.strip().replace("&#124;", "|") for p in line.split(" | ")]
        if len(parts) != 3:
            sys.exit(f"texts.txt:{n}: expected three columns")
        target[parts[0]] = {"nl": parts[1].replace("'", "\u2019"), "fr": tidy_french(parts[2])}
    return page, script


def build_page(name, lang, texts, missing):
    html = (ROOT / f"{name}.html").read_text("utf8")

    def tr(raw):
        key = " ".join(raw.split())
        if not key or key in KEEP or key in "|.,":
            return raw
        if key not in texts:
            missing.add(f"{name}.html: {key}")
            return raw
        lead, tail = re.match(r"\s*", raw)[0], re.search(r"\s*$", raw)[0]
        return lead + texts[key][lang] + tail

    def attrs(tag):
        if re.match(r"<meta\b", tag) and not re.search(r'(name="description"|property="og:(title|description)")', tag):
            return tag
        return re.sub(r'(\s(?:content|alt|aria-label|placeholder|data-empty)=")([^"]*)(")',
                      lambda m: m[1] + tr(m[2]).replace('"', "&quot;") + m[3], tag)

    out, skip = [], False
    for piece in re.split(r"(<!--.*?-->|<[^>]*>)", html, flags=re.S):
        if piece.startswith("<"):
            if re.match(r"<(script|style)\b", piece):
                skip = True
            elif re.match(r"</(script|style)", piece):
                skip = False
            out.append(attrs(piece))
        else:
            out.append(piece if skip else tr(piece))
    html = "".join(out)

    html = html.replace('<html lang="en">', f'<html lang="{lang}">')
    html = re.sub(r'((?:href|src)=")assets/', r"\1../assets/", html)
    other = {"nl": "fr", "fr": "nl"}[lang]
    html = html.replace(f'href="{name}.html" lang="en" hreflang="en" aria-current="true"', f'href="../{name}.html" lang="en" hreflang="en"')
    html = html.replace(f'href="{lang}/{name}.html" lang="{lang}" hreflang="{lang}"', f'href="{name}.html" lang="{lang}" hreflang="{lang}" aria-current="true"')
    html = html.replace(f'href="{other}/{name}.html"', f'href="../{other}/{name}.html"')
    html = re.sub(r'(<script src="\.\./assets/js/)data(\.js[^"]*"></script>)', rf"\1data\2\n\1lang-{lang}\2", html)
    if name == "index":
        spans = iter(HERO[lang])
        head, rest = html.split('<h1 class="block">', 1)
        h1, rest = rest.split("</h1>", 1)
        h1 = re.sub("<span>", lambda m: '<span style="--w:%s;--s:%s">' % next(spans), h1)
        html = head + '<h1 class="block">' + h1 + "</h1>" + rest
    else:
        width, size = TITLES[lang][name]
        html = re.sub(r"(<h1 data-reveal style=\")[^\"]*", rf"\g<1>--w:{width};--s:{size}", html)
    return html


def script_strings():
    """Every visible text in data.js, and every t("...") or tx("...") in the scripts."""
    data = (ROOT / "assets/js/data.js").read_text("utf8")
    data = re.sub(r"/\*.*?\*/", "", data, flags=re.S).split("var SITE = {", 1)[1]
    found = {s for s in re.findall(r'"((?:[^"\\]|\\.)*)"', data)
             if (s[:1].isupper() or " " in s) and "/assets" not in s and "@" not in s}
    found |= {s for s in re.findall(r'\bsay: "([^"]*)"', data)}
    for js in ["main", "calc", "theme", "motion"]:
        code = (ROOT / f"assets/js/{js}.js").read_text("utf8")
        for call in re.findall(r"\btx?\(([^()]*(?:\([^()]*\))?[^()]*)\)", code):
            found |= {s for s in re.findall(r'"([^"]*)"', call) if s and (s[0].isupper() or " " in s)}
    return found


def main():
    page, script = read_texts()
    both = {**page, **script}
    missing = set()
    used = script_strings()
    skip = {"ABLKOV LAB", "Ali Alibekov"}
    price = re.compile(r"^[€\d,–]+$")
    for s in used - skip:
        if s not in both and not price.match(s):
            missing.add(f"scripts: {s}")
    pages = {(lang, p): build_page(p, lang, both, missing) for lang in ("nl", "fr") for p in PAGES}
    if missing:
        sys.exit("No translation for:\n  " + "\n  ".join(sorted(missing)))
    for (lang, p), html in pages.items():
        (ROOT / lang).mkdir(exist_ok=True)
        (ROOT / lang / f"{p}.html").write_text(html, "utf8", newline="\n")
    for lang in ("nl", "fr"):
        words = {k: both[k][lang] for k in sorted(set(script) | (used & set(both)))}
        body = json.dumps({"code": lang, "groups": GROUPS[lang], "text": words}, ensure_ascii=False, indent=1)
        (ROOT / f"assets/js/lang-{lang}.js").write_text(
            "/* Written by tools/build_languages.py from tools/texts.txt. Do not edit here. */\nvar LANG = " + body + ";\n",
            "utf8", newline="\n")
    print(f"{len(pages)} pages, {len(both)} texts")


main()
