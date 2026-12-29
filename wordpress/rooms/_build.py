#!/usr/bin/env python3
"""Build WordPress room pages: shared _room.css + <room>.body.html -> <room>.html

Pass --preview to also write standalone files to _preview/ for a local look.
WordPress encodes ampersands inside inline scripts, so bodies must not use && in JS.
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
IMG = "https://raw.githubusercontent.com/ShieldWindowandDoor/luminary-breathwork/main/public"
FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&amp;display=swap">'

css = (HERE / "_room.css").read_text()
for src in sorted(HERE.glob("*.body.html")):
    name = src.name.replace(".body.html", "")
    body = src.read_text().replace("{{IMG}}", IMG)
    for script in re.findall(r"<script>(.*?)</script>", body, re.S):
        assert "&" not in script, f"{name}: ampersand in inline script"
    inner = f'{FONT}\n<style>\n{css}</style>\n<div class="rm">\n{body}</div>'
    (HERE / f"{name}.html").write_text(f"<!-- wp:html -->\n{inner}\n<!-- /wp:html -->\n")
    if "--preview" in sys.argv:
        out = HERE / "_preview"
        out.mkdir(exist_ok=True)
        (out / f"{name}.html").write_text(
            '<!doctype html><html lang="en"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<body style="margin:0">{inner}</body></html>'
        )
    print("built", name)
