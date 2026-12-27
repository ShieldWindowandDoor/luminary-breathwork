#!/usr/bin/env python3
"""Generate WP silo pages: SEO hub + Open in the house."""
from pathlib import Path

APP = "https://app.luminaries.love"
# Breathwork already runs on the old Vercel host until app.luminaries.love DNS exists.
BREATH = "https://breathwork.luminaries.love"
PAGES = [
    {
        "file": "memory.html",
        "kicker": "Mind",
        "title": "Memory training",
        "blurb": "Numbers, names with photos, word lists, and a growing grid. Read here. Practice in the house so your scores and XP stay on one account.",
        "path": "/memory",
        "cta": "Open Memory in the house",
        "points": [
            "Digit span, forward and backward",
            "Names matched to faces (no mixed-up genders)",
            "Word lists and lights / flip grids",
        ],
    },
    {
        "file": "chess.html",
        "kicker": "Mind",
        "title": "Blind chess",
        "blurb": "Squares, pieces, and reconstruction with the board hidden. This page is the chess silo. The trainer lives in the house.",
        "path": "/chess",
        "cta": "Open chess in the house",
        "points": [
            "Find-square drills",
            "Speak and reconstruct",
            "Practice without leaving your login",
        ],
    },
    {
        "file": "esp.html",
        "kicker": "Mind",
        "title": "ESP practice",
        "blurb": "Zener cards, four boxes, sealed impressions. Scored against chance. Articles and notes can grow here; the drill is in the house.",
        "path": "/esp",
        "cta": "Open ESP in the house",
        "points": [
            "Guess vs chance, not proof of powers",
            "Short rounds you can repeat",
            "Stats post to your house account",
        ],
    },
    {
        "file": "reaction.html",
        "kicker": "Mind",
        "title": "Reaction time",
        "blurb": "Wait for the flash. Tap. See milliseconds. Guides and science notes belong on this site; the pad is in the house.",
        "path": "/reaction",
        "cta": "Open Reaction in the house",
        "points": [
            "Simple wait-and-tap loop",
            "Honor-system times (under 90 ms are thrown out)",
            "XP when you post from You",
        ],
    },
    {
        "file": "free-law.html",
        "kicker": "Will",
        "title": "Free Law",
        "blurb": "Civic literacy. Not legal advice. This silo is for explainers. The gated trainer is in the house.",
        "path": "/free-law",
        "cta": "Open Free Law in the house",
        "points": [
            "Literacy path with a gate",
            "Document desk in the trainer",
            "Progress on your house login",
        ],
    },
    {
        "file": "trust-builders.html",
        "kicker": "Will",
        "title": "Trust builders",
        "blurb": "Parties, funding, and a document desk. Use this slug for long-form. Practice and review in the house.",
        "path": "/trust",
        "cta": "Open Trust builders in the house",
        "points": [
            "Parties and funding notes",
            "Paste-and-review desk",
            "One account with the other rooms",
        ],
    },
    {
        "file": "breathwork.html",
        "kicker": "Body",
        "title": "Breathwork",
        "blurb": "Rhythm, holds, tests, and the record of your practice. This page ranks and explains. The studio itself is in the house, not on a one-off subdomain.",
        "path": "/breathwork",
        "cta": "Open breathwork in the house",
        "points": [
            "Rhythm and hold work",
            "Tests and a practice log",
            "Same login as Memory, chess, and You",
        ],
    },
]


def page(p):
    items = "".join(f"<li>{x}</li>" for x in p["points"])
    href = (
        BREATH
        if p["file"] == "breathwork.html"
        else APP + p["path"] + "?from=/" + p["file"].replace(".html", "")
    )
    return f"""<!-- wp:html -->
<style>
.lum-silo, .lum-silo * {{ box-sizing: border-box; }}
.lum-silo {{
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  color: #eee9e1; background: #2c2a27;
  width: 100vw; max-width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw);
}}
.lum-silo a {{ text-decoration: none; }}
.lum-silo-wrap {{ width: min(720px, calc(100% - 40px)); margin: 0 auto; padding: 48px 0 80px; }}
.lum-silo h1 {{ font-weight: 500; letter-spacing: -.03em; font-size: clamp(32px,5vw,48px); margin: 8px 0 14px; }}
.lum-silo p, .lum-silo li {{ color: #b7b0a6; line-height: 1.65; font-size: 17px; }}
.lum-silo ul {{ padding-left: 1.2em; }}
.lum-go {{
  display: inline-flex; background: #8b85d1; color: #fff !important; font-weight: 600;
  letter-spacing: .04em; text-transform: uppercase; font-size: 13px; border-radius: 999px; padding: 14px 22px; margin-top: 8px;
}}
</style>
<div class="lum-silo">
  <div class="lum-silo-wrap">
    <p style="letter-spacing:.2em;text-transform:uppercase;font-size:11px;font-weight:700;color:#b4aee0;margin:0;">{p["kicker"]}</p>
    <h1>{p["title"]}</h1>
    <p>{p["blurb"]}</p>
    <p><a class="lum-go" href="{href}">{p["cta"]}</a></p>
    <h2 style="font-weight:500;font-size:22px;margin:36px 0 12px;color:#eee9e1;">In this room</h2>
    <ul>{items}</ul>
    <p style="margin-top:28px;">More guides will live on this slug. Sign in at <a href="{APP}/you" style="color:#b4aee0;">You</a> to keep XP and levels across every studio.</p>
  </div>
</div>
<!-- /wp:html -->
"""


out = Path(__file__).resolve().parent
for p in PAGES:
    (out / p["file"]).write_text(page(p))
    print("wrote", p["file"])
