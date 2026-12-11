"""One-off import of the TTER pages from ayy.fi into this site's content files.

Usage:  python3 scripts/import_content.py <folder with downloaded html> 
The folder holds fi-home.html, fi-apply.html, fi-payout.html, fi-grants.html and the same for en and sv.
After the import the Markdown files under src/content/pages are the source of truth: edit them directly.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ayy_convert import page, grants

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOME_TITLE = {"fi": "Teekkaritoiminnan edistämisrahasto"}

def tidy(md):
    md = re.sub(r"tter\((?:ät|at)\)ayy\.fi", "tter@ayy.fi", md)
    md = md.replace(", pdf, attachment]", " (pdf)]")
    # the old report-form address now lands on a general forms page: point straight at the form itself
    md = re.sub(r"\(https?://lomake\.ayy\.fi/tter/raporttien-palautus/?\)", "(https://opnform.com/forms/nostettavan-avustuksen-tiedot-9ztzc7)", md)
    md = re.sub(r"\(https?://lomake\.ayy\.fi/tter[^)]*\)", "(#lomakkeet)", md)   # the forms are buttons on the page itself
    return re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"

def amount(a):
    """Write a sum the Finnish way, 8 000,00 (with a non-breaking space), whatever spacing the source used."""
    t = re.sub(r"[\s\u00a0\u202f€]", "", a)
    if re.fullmatch(r"\d{1,3}(,\d{3})+\.\d{2}", t): t = t.replace(",", "").replace(".", ",")   # 3,500.00 -> 3500,00
    if not re.fullmatch(r"\d+(,\d{1,2})?", t): return a
    whole, _, dec = t.partition(",")
    return re.sub(r"(?<=\d)(?=(\d{3})+$)", "\u00a0", whole) + "," + (dec + "00")[:2]

def write(lang, key, title, body, notice=None):
    d = os.path.join(ROOT, "src", "content", "pages", lang); os.makedirs(d, exist_ok=True)
    head = "title: %s\n" % json.dumps(title, ensure_ascii=False)
    if notice: head += "notice: %s\n" % json.dumps(tidy(notice).strip(), ensure_ascii=False)
    open(os.path.join(d, key + ".md"), "w", encoding="utf-8").write("---\n%s---\n\n%s" % (head, tidy(body)))

def main(src):
    for lang in ("fi", "en", "sv"):
        _, md, _ = page(os.path.join(src, "%s-home.html" % lang))
        parts = re.split(r"(?m)^## (.+)$", md)           # ['', h2a, intro, h2b, about..., h2c, ...]
        # the "forms can be found here" line is dropped: the buttons are right below the text
        intro = re.sub(r"\n[^\n]*\]\(https?://lomake\.ayy\.fi/tter[^)]*\)\.?\n", "\n", parts[2])
        write(lang, "home", HOME_TITLE.get(lang, parts[1].strip()), intro)
        about = "".join(("## " + p if k % 2 else p) for k, p in enumerate(parts[4:]))
        about = re.sub(r"\A\s*### ", "## ", about)
        write(lang, "about", parts[3].strip(), about)
        for key in ("apply", "payout"):
            _, md, _ = page(os.path.join(src, "%s-%s.html" % (lang, key)))
            parts = re.split(r"(?m)^## (.+)$", md, maxsplit=1)
            body = parts[2].strip(); notice = None
            if key == "apply":   # the opening notice is shown above the form buttons
                notice, _, body = body.partition("\n\n")
                # the "you can find the form here" line is dropped: the form buttons are right on the page
                body = re.sub(r"\n[^\n]*\]\(https?://lomake\.ayy\.fi/tter[^)]*\)\.?\n\n", "\n", body)
            write(lang, key, parts[1].strip(), body, notice)
    _, _, main_node = page(os.path.join(src, "fi-grants.html"))
    out = []
    for m in grants(main_node):
        out.append({"meeting": re.sub(r"^\D+", "", m["meeting"]), "grants": [{"applicant": r[0], "purpose": r[1], "amount": amount(r[2])} for r in m["rows"]]})
    os.makedirs(os.path.join(ROOT, "src", "data"), exist_ok=True)
    json.dump(out, open(os.path.join(ROOT, "src", "data", "grants.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(len(out), "meetings imported")

if __name__ == "__main__": main(sys.argv[1])
