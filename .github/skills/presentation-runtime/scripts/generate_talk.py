import argparse
import base64
import html
import json
import mimetypes
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
RT = os.path.join(ROOT, ".github", "skills", "presentation-runtime", "assets")
SC = os.path.join(ROOT, ".github", "skills", "slide-components", "assets")

THEMES = {
    "showman": {
        "description": "Showman keynote style — ultra-minimal words, big visual splits, light/dark switching",
        "theme_css": ["theme-showman.css"],
        "extra_css": [],
        "section_class": "mz-custom-header",
        "line_numbers": False,
    },
    "showman-cyberpunk": {
        "description": "Showman layout with neon HUD brackets, grid background, and editor line numbers",
        "theme_css": ["theme-showman.css"],
        "extra_css": ["theme-matthias-cyberpunk.css"],
        "section_class": "mz-custom-header slide-dark",
        "line_numbers": True,
    },
    "business": {
        "description": "Business & executive style — action titles, structured evidence cards, KPI scorecards, and decision bars",
        "theme_css": ["theme-showman.css"],
        "extra_css": ["theme-business.css"],
        "section_class": "mz-custom-header",
        "line_numbers": False,
    },
    "retrospective": {
        "description": "Retrospective & Checkpoint style — warm dot-grid whiteboard, sticky notes, flipchart Polaroids, dot votes & champions",
        "theme_css": ["theme-showman.css"],
        "extra_css": ["theme-retrospective.css"],
        "section_class": "mz-custom-header",
        "line_numbers": False,
    },
    "cyberpunk": {
        "description": "Pure SlideCraft Cyberpunk theme",
        "theme_css": ["theme-cyberpunk.css"],
        "extra_css": [],
        "section_class": "",
        "line_numbers": False,
    },
    "rbi": {
        "description": "Raiffeisen Bank International (RBI) corporate theme (Amalia, #225B45 cover, #FEE600 yellow, #F1EDE6 warm gray)",
        "theme_css": ["theme-showman.css"],
        "extra_css": ["theme-rbi.css"],
        "section_class": "mz-custom-header",
        "line_numbers": False,
    },
}

THEME_ALIASES = {
    "matthias": "showman",
    "matthias_personal_slide_style": "showman",
    "matthias-cyberpunk": "showman-cyberpunk",
    "retro": "retrospective",
    "checkpoint": "retrospective",
    "business-talk": "business",
    "showman-talk": "showman",
    "rbi-corporate": "rbi",
    "default": "showman",
}

SLUG_ALIASES = {
    "_template": "_templates/showman-talk",
}


def resolve_theme(name):
    key = THEME_ALIASES.get(name, name)
    if key not in THEMES:
        available = ", ".join(sorted(THEMES))
        raise SystemExit(f"Unknown theme '{name}'. Available themes: {available}")
    return key, THEMES[key]


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def parse_frontmatter(text):
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    meta, body = {}, text
    if m:
        body = text[m.end():]
        for line in m.group(1).splitlines():
            if not line.strip() or ":" not in line:
                continue
            k, v = line.split(":", 1)
            v = v.strip()
            try:
                meta[k.strip()] = json.loads(v)
            except ValueError:
                meta[k.strip()] = v.strip('"')
    return meta, body


def split_notes(body):
    m = re.search(r"<!--\s*note\s*-->(.*?)<!--\s*endnote\s*-->", body, re.S)
    if not m:
        return body.strip(), ""
    return (body[:m.start()] + body[m.end():]).strip(), m.group(1).strip()


def make_asset_inliner(talk_dir):
    cache = {}

    def inline_assets(markup):
        def repl(m):
            rel = m.group(2)
            path = os.path.join(talk_dir, rel.replace("/", os.sep))
            if not os.path.exists(path):
                print("WARN missing asset:", rel)
                return m.group(0)
            if path not in cache:
                mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
                with open(path, "rb") as fh:
                    data = base64.b64encode(fh.read()).decode("ascii")
                cache[path] = f"data:{mime};base64,{data}"
            return f'{m.group(1)}{cache[path]}"'

        return re.sub(r'(<(?:img|source|video)\b[^>]*?\bsrc=")((?:assets|bilder|media|images)/[^"]+)"', repl, markup)

    return inline_assets


def number_code_lines(markup):
    def wrap(m):
        out, line, stack = [], [], []
        for tok in re.split(r"(<[^>]+>|\n)", m.group(2)):
            if tok == "\n":
                out.append('<span class="cp-ln">' + "".join(line) + "</span>" * len(stack) + "</span>")
                line = list(stack)
            elif tok.startswith("</span"):
                stack.pop()
                line.append(tok)
            elif tok.startswith("<span"):
                stack.append(tok)
                line.append(tok)
            elif tok:
                line.append(tok)
        out.append('<span class="cp-ln">' + "".join(line) + "</span>")
        return m.group(1) + "\n".join(out) + m.group(3)

    return re.sub(r'(<pre class="code-block"[^>]*><code>)(.*?)(</code></pre>)', wrap, markup, flags=re.S)


def js_json(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2).replace("<", "\\u003c")


def generate(slug, theme_override=None, out_override=None, no_brand=False):
    norm_slug = SLUG_ALIASES.get(slug.replace("\\", "/"), slug.replace("\\", "/"))
    talk_dir = os.path.join(ROOT, "talks", *norm_slug.split("/"))
    if not os.path.isdir(talk_dir):
        raise SystemExit(f"Talk not found: {talk_dir}")

    talk_meta, _ = parse_frontmatter(read(os.path.join(talk_dir, "talk.md")))
    show_brand = (not no_brand) and (talk_meta.get("brand", True) is not False)
    configured_key, _ = resolve_theme(talk_meta.get("theme", "showman"))
    if theme_override:
        theme_key, theme_cfg = resolve_theme(theme_override)
    else:
        theme_key, theme_cfg = configured_key, THEMES[configured_key]

    if out_override:
        out_slug = out_override.replace("\\", "/")
    elif theme_override and theme_key != configured_key:
        out_slug = f"{norm_slug}-{theme_key}"
    else:
        out_slug = norm_slug

    out_dir = os.path.join(ROOT, "dist", *out_slug.split("/"))
    inline_assets = make_asset_inliner(talk_dir)

    files = []
    slides_dir = os.path.join(talk_dir, "slides")
    for chapter in sorted(os.listdir(slides_dir)):
        cdir = os.path.join(slides_dir, chapter)
        if os.path.isdir(cdir):
            for fname in sorted(os.listdir(cdir)):
                if fname.endswith(".md"):
                    files.append((chapter, fname))

    n = len(files)
    sections, data = [], []
    extra_cls = f" {theme_cfg['section_class']}" if theme_cfg["section_class"] else ""

    for i, (chapter, fname) in enumerate(files):
        meta, body = parse_frontmatter(read(os.path.join(slides_dir, chapter, fname)))
        content, notes = split_notes(body)
        rel = f"talks/{norm_slug}/slides/{chapter}/{fname}"
        sid = f"slide-{i + 1}"
        esc = html.escape
        pct = (i + 1) / n
        rendered = inline_assets(content)
        if theme_cfg["line_numbers"]:
            rendered = number_code_lines(rendered)

        brand_html = '<span class="slidecraft-brand">Created with SlideCraft</span>' if show_brand else ""
        active = " active" if i == 0 else ""
        sections.append(f'''<section class="slide layout-{esc(meta.get("layout", "single"))}{extra_cls}{active}" id="{sid}" data-index="{i}" data-chapter="{esc(meta.get("chapter", ""))}" data-source-file="{rel}">
        <header class="slide-header">
          <div class="slide-tag">{esc(meta.get("chapter", ""))}</div>
          <h1 class="slide-title">{esc(meta.get("title", ""))}</h1>
          <div class="slide-subtitle">{esc(meta.get("subtitle", ""))}</div>
        </header>
        <div class="slide-body">
{rendered}
        </div>
        <footer class="slide-footer">
          <span class="footer-quote">{esc(meta.get("footer", ""))}</span>
          <span class="footer-counter">{brand_html}© Matthias Zax • {i + 1} / {n}</span>
        </footer>
        <div class="slide-progress-bar" style="width: {pct * 100:.1f}%;" title="Progress: {pct * 100:.1f}%"></div>
        <div class="slide-progress-pie" style="background: conic-gradient(#a9a9a9 {pct * 360:.1f}deg, #ffffff 0deg);" title="Slide {i + 1} of {n}"></div>
      </section>
''')
        data.append({"index": i, "id": sid, "meta": meta, "notes": notes, "filePath": rel})

    theme_css = "\n".join(
        [read(os.path.join(SC, "css", "common.css"))]
        + [read(os.path.join(SC, "css", f)) for f in theme_cfg["theme_css"]]
    )
    extra_css = "\n".join(read(os.path.join(SC, "css", f)) for f in theme_cfg["extra_css"])
    components_css = read(os.path.join(SC, "css", "components.css"))
    if extra_css:
        components_css = components_css + "\n" + extra_css

    meta_json = {
        "slug": out_slug,
        "title": talk_meta.get("title", ""),
        "subtitle": talk_meta.get("subtitle", ""),
        "speaker": talk_meta.get("speaker", ""),
        "theme": theme_key,
        "targetMinutes": int(talk_meta.get("targetMinutes", 20)),
    }

    repl = {
        "/* {{THEME_CSS}} */": theme_css,
        "/* {{COMPONENTS_CSS}} */": components_css,
        "/* {{PRESENTER_CSS}} */": read(os.path.join(SC, "css", "presenter.css")),
        "/* {{SYNC_ENGINE_JS}} */": read(os.path.join(RT, "js", "sync-engine.js")),
        "/* {{AUDIENCE_CONTROLLER_JS}} */": read(os.path.join(RT, "js", "audience-controller.js")),
        "/* {{PRESENTER_CONTROLLER_JS}} */": read(os.path.join(RT, "js", "presenter-controller.js")),
        "/* {{TALK_META_JSON}} */": js_json(meta_json),
        "/* {{SLIDES_DATA_JSON}} */": js_json(data),
        "<!-- {{SLIDES_HTML}} -->": "\n      ".join(sections),
        "{{CHANNEL_NAME}}": f"slidecraft:{out_slug}",
        "{{TALK_TITLE}}": html.escape(meta_json["title"]),
    }

    os.makedirs(out_dir, exist_ok=True)
    for name in ("audience.html", "presenter.html", "deck.html"):
        tpl = read(os.path.join(RT, "templates", name))
        for k, v in repl.items():
            tpl = tpl.replace(k, v)
        left = re.findall(r"\{\{[A-Z_]+\}\}", tpl)
        with open(os.path.join(out_dir, name), "w", encoding="utf-8") as fh:
            fh.write(tpl)
        print(f"{out_slug}/{name}: {len(tpl)} bytes, unresolved={left}")
    print(f"theme={theme_key}, slides={n}, out={out_dir}")


def main():
    parser = argparse.ArgumentParser(description="Generate SlideCraft HTML outputs from a Markdown talk.")
    parser.add_argument("talk", nargs="?", help="Talk slug under talks/<talk-name>/")
    parser.add_argument("--theme", help="Override theme from talk.md (writes to dist/<talk>-<theme>/)")
    parser.add_argument("--out", help="Custom output folder slug under dist/")
    parser.add_argument("--no-brand", action="store_true", help="Omit the subtle SlideCraft footer brand mark")
    parser.add_argument("--list-themes", action="store_true", help="List available themes and exit")
    args = parser.parse_args()

    if args.list_themes:
        for k, cfg in THEMES.items():
            print(f"{k:20s} {cfg['description']}")
        return
    if not args.talk:
        parser.error("talk slug is required unless --list-themes is set")
    generate(args.talk, theme_override=args.theme, out_override=args.out, no_brand=args.no_brand)


if __name__ == "__main__":
    main()
