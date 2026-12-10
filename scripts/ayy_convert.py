"""Convert the downloaded ayy.fi TTER pages into Markdown and JSON. Reads only; treats the HTML as data."""
import json, os, re, sys
from html.parser import HTMLParser

class Node:
    def __init__(s, tag, attrs, parent): s.tag, s.attrs, s.parent, s.kids = tag, dict(attrs), parent, []
    def cls(s): return s.attrs.get("class", "") or ""
VOID = {"br", "img", "hr", "input", "meta", "link", "source", "wbr"}
class Tree(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.root = Node("root", [], None); s.cur = s.root
    def handle_starttag(s, t, a):
        n = Node(t, a, s.cur); s.cur.kids.append(n)
        if t not in VOID: s.cur = n
    def handle_startendtag(s, t, a): s.cur.kids.append(Node(t, a, s.cur))
    def handle_endtag(s, t):
        n = s.cur
        while n is not s.root and n.tag != t: n = n.parent
        if n is not s.root: s.cur = n.parent
    def handle_data(s, d): s.cur.kids.append(d)

def find(n, pred):
    out = []
    for k in n.kids:
        if isinstance(k, Node):
            if pred(k): out.append(k)
            else: out += find(k, pred)
    return out
def text(n):
    if isinstance(n, str): return n
    if n.tag in ("script", "style"): return ""
    return "".join(text(k) for k in n.kids)
def clean(t): return re.sub(r"\s+", " ", t.replace("­", "").replace(" ", " ")).strip()

def inline(n, base):
    if isinstance(n, str): return re.sub(r"\s+", " ", n.replace("­", "").replace(" ", " "))
    if n.tag in ("script", "style", "svg"): return ""
    inner = "".join(inline(k, base) for k in n.kids)
    if n.tag in ("strong", "b") and inner.strip(): return "**" + inner.strip() + "**" + (" " if inner.endswith(" ") else "")
    if n.tag in ("em", "i") and inner.strip(): return "*" + inner.strip() + "*" + (" " if inner.endswith(" ") else "")
    if n.tag == "br": return "  \n"
    if n.tag == "a" and inner.strip():
        href = n.attrs.get("href", "") or ""
        if href.startswith("/"): href = base + href
        return "[" + inner.strip() + "](" + href + ")"
    return inner

def block(n, base, out, depth=0):
    if isinstance(n, str): return
    c = n.cls()
    if n.tag in ("script", "style", "svg", "nav", "form", "img", "figure", "picture"): return
    if any(x in c for x in ("aalto-content-bottom", "aalto-some-share", "aalto-quick-search", "page-title-block", "single-image", "liftup", "visually-hidden")): return
    if "accordion__header" in c:
        out.append("\n## " + clean(text(n)) + "\n"); return
    if n.tag in ("h1", "h2", "h3", "h4", "h5"):
        t = clean(text(n))
        if t: out.append("\n" + "#" * max(2, int(n.tag[1])) + " " + t + "\n")
        return
    if n.tag == "p":
        t = inline(n, base).strip()
        if t: out.append(t + "\n")
        return
    if n.tag in ("ul", "ol"):
        for li in [k for k in n.kids if isinstance(k, Node) and k.tag == "li"]:
            head = "".join(inline(k, base) for k in li.kids if not (isinstance(k, Node) and k.tag in ("ul", "ol"))).strip()
            head = re.sub(r"\s*\n\s*", " ", head)
            out.append("  " * depth + ("1. " if n.tag == "ol" else "- ") + head)
            for k in li.kids:
                if isinstance(k, Node) and k.tag in ("ul", "ol"): block(k, base, out, depth + 1)
        if depth == 0: out.append("")
        return
    if n.tag == "table": return
    if n.tag == "a" and ("file" in c or "attachment" in c or (n.attrs.get("href", "") or "").endswith(".pdf")):
        t = inline(n, base).strip()
        if t: out.append(t + "\n")
        return
    for k in n.kids: block(k, base, out, depth)

def page(path):
    t = Tree(); t.feed(open(path, encoding="utf-8").read())
    main = find(t.root, lambda n: n.tag == "main")[0]
    title = clean(text(find(main, lambda n: n.tag == "h1")[0]))
    out = []; block(main, "https://www.ayy.fi", out)
    md = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"
    return title, md, main

def grants(main):
    res = []
    for hd in find(main, lambda n: "accordion__header" in n.cls()):
        pass
    # walk in document order: accordion header, then its table
    order = find(main, lambda n: "accordion__header" in n.cls() or n.tag == "table")
    cur = None
    for n in order:
        if n.tag == "table":
            rows = []
            for tr in find(n, lambda x: x.tag == "tr"):
                cells = [clean(text(td)) for td in find(tr, lambda x: x.tag in ("td", "th"))]
                if len(cells) >= 3: rows.append(cells[:3])
            if rows and cur is not None:
                cur.setdefault("header", rows[0]); cur["rows"] += rows[1:]
        else:
            cur = {"meeting": clean(text(n)), "rows": []}; res.append(cur)
    return res

if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
    for lang in ("fi", "en", "sv"):
        for name in ("home", "apply", "payout"):
            title, md, _ = page(os.path.join(src, "%s-%s.html" % (lang, name)))
            open(os.path.join(dst, "%s-%s.md" % (lang, name)), "w", encoding="utf-8").write("# " + title + "\n\n" + md)
            print(lang, name, repr(title), len(md), [l for l in md.split("\n") if l.startswith("#")])
        title, md, main = page(os.path.join(src, "%s-grants.html" % lang))
        g = grants(main); json.dump(g, open(os.path.join(dst, "%s-grants.json" % lang), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print(lang, "grants", repr(title), len(g), "meetings", sum(len(m["rows"]) for m in g), "rows", g[0]["meeting"], g[0].get("header"), g[-1]["meeting"])
