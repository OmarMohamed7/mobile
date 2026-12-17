"""Builds the CV PDF from cv.html (which reads site-data.js).

Run from the repo root:  python scripts/build_cv.py
Output: Omar-Mohamed-AI-Engineer.pdf and Omar-Mohamed-Flutter-Developer.pdf
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CVS = [("", "Omar-Mohamed-AI-Engineer.pdf"), ("?v=flutter", "Omar-Mohamed-Flutter-Developer.pdf")]

errors = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    for query, name in CVS:
        page = browser.new_page(viewport={"width": 1000, "height": 1200})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto((ROOT / "cv.html").as_uri() + query)
        page.wait_for_selector("#cv h1")
        page.pdf(path=str(ROOT / name), format="A4", print_background=True,
                 prefer_css_page_size=True, tagged=True, outline=True)
        print("Wrote", name)
    browser.close()

if errors:
    raise SystemExit("cv.html raised errors: " + "; ".join(errors))
