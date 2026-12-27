#!/usr/bin/env python3
"""Generate WP silo pages: SEO hub + Open in the house."""
from pathlib import Path

APP = "https://app.luminaries.love"
IMG = "https://raw.githubusercontent.com/ShieldWindowandDoor/luminary-breathwork/main/public/house"
PAGES = [
    {
        "file": "memory.html",
        "kicker": "Mind",
        "title": "Memory training",
        "hero": "lum-aether-memory.jpg",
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
        "title": "Chess",
        "hero": "lum-aether-chess.jpg",
        "blurb": "Play a person who is signed in, or the computer. Blind drills still live here. This page is the chess silo. The board lives in the house.",
        "path": "/chess",
        "cta": "Open chess in the house",
        "points": [
            "Live games with another signed-in person",
            "Computer play and vision drills",
            "XP on the same house ledger",
        ],
    },
    {
        "file": "esp.html",
        "kicker": "Mind",
        "title": "ESP practice",
        "hero": "lum-aether-esp.jpg",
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
        "hero": "lum-aether-reaction.jpg",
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
        "file": "law.html",
        "kicker": "True Law",
        "title": "Law",
        "hero": "lum-aether-law.jpg",
        "blurb": "Public rules you can cite. Common law, equity, trust law, procedure, contracts, and property. Equity is not another word for trusts — trusts are equity’s most famous child. Not legal advice.",
        "path": "/law",
        "cta": "Open Law in the house",
        "points": [
            "Foundations, then pick a branch",
            "Gates measure study, not legal power",
            "Document desk after the trust funding gate",
        ],
    },
    {
        "file": "free-law.html",
        "kicker": "True Law",
        "title": "Law",
        "hero": "lum-aether-law.jpg",
        "blurb": "This slug used to be called Free Law. The room is Law now. Same literacy path. Not legal advice.",
        "path": "/law",
        "cta": "Open Law in the house",
        "points": [
            "Renamed to Law",
            "Branches: common law, equity, trusts, procedure, contracts, property",
            "Old links still land here until the house redirect is live",
        ],
    },
    {
        "file": "trust-builders.html",
        "kicker": "True Law",
        "title": "Trust law",
        "hero": "lum-aether-trust.jpg",
        "blurb": "Trusts sit under equity, not as a separate universe. Parties, funding, and a document desk. Not legal advice.",
        "path": "/law/trusts",
        "cta": "Open Trust law in the house",
        "points": [
            "Settlor, trustee, beneficiary",
            "Funding is a real transfer",
            "Equity is the parent; trusts are the child",
        ],
    },
    {
        "file": "common-law.html",
        "kicker": "True Law",
        "title": "Common law",
        "hero": "lum-aether-law.jpg",
        "blurb": "Judge-made principle, precedent, holdings tied to facts. Public and written. Not a membership that opts you out of statutes.",
        "path": "/law/common",
        "cta": "Open common law in the house",
        "points": [
            "Sits with constitutions and statutes",
            "Holdings, not slogans",
            "Cite the court and the facts",
        ],
    },
    {
        "file": "equity.html",
        "kicker": "True Law",
        "title": "Equity",
        "hero": "lum-aether-trust.jpg",
        "blurb": "Conscience courts: injunctions, specific performance, and the home of the trust. Wider than trust law.",
        "path": "/law/equity",
        "cta": "Open equity in the house",
        "points": [
            "Not a synonym for trusts",
            "Remedies when money is not enough",
            "Merged courts still do equity",
        ],
    },
    {
        "file": "breathwork.html",
        "kicker": "Body",
        "title": "Breathwork",
        "hero": "lum-aether-breath.jpg",
        "blurb": "Rhythm, holds, tests, and the record of your practice. This page ranks and explains. The studio itself is in the house.",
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
    extra = ""
    if p["file"] == "law.html":
        extra = """
    <h2 style="font-weight:500;font-size:22px;margin:36px 0 12px;color:#eee9e1;">Branches</h2>
    <ul>
      <li><a href="/common-law/" style="color:#b4aee0;">Common law</a></li>
      <li><a href="/equity/" style="color:#b4aee0;">Equity</a> (parent of trusts, not a synonym)</li>
      <li><a href="/trust-builders/" style="color:#b4aee0;">Trust law</a></li>
    </ul>
"""
    href = APP + p["path"] + "?from=/" + p["file"].replace(".html", "")
    hero = f"{IMG}/{p['hero']}"
    return f"""<!-- wp:html -->
<style>
.lum-silo, .lum-silo * {{ box-sizing: border-box; }}
.lum-silo {{
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  color: #eee9e1; background: #2c2a27;
  width: 100vw; max-width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw);
}}
.lum-silo a {{ text-decoration: none; }}
.lum-silo-hero {{
  min-height: min(62vh, 560px);
  display: flex; align-items: flex-end;
  background-color: #2c2a27;
  background-image: linear-gradient(180deg, rgba(44,42,39,.28) 0%, rgba(44,42,39,.55) 42%, #2c2a27 100%), url("{hero}");
  background-size: cover;
  background-position: center;
}}
.lum-silo-wrap {{ width: min(720px, calc(100% - 40px)); margin: 0 auto; padding: 48px 0 80px; }}
.lum-silo-hero .lum-silo-wrap {{ padding: 72px 0 40px; }}
.lum-silo h1 {{ font-weight: 500; letter-spacing: -.03em; font-size: clamp(32px,5vw,48px); margin: 8px 0 14px; color: #eee9e1; }}
.lum-silo p, .lum-silo li {{ color: #b7b0a6; line-height: 1.65; font-size: 17px; }}
.lum-silo ul {{ padding-left: 1.2em; }}
.lum-go {{
  display: inline-flex; background: #8b85d1; color: #fff !important; font-weight: 600;
  letter-spacing: .04em; text-transform: uppercase; font-size: 13px; border-radius: 999px; padding: 14px 22px; margin-top: 8px;
}}
</style>
<div class="lum-silo">
  <div class="lum-silo-hero">
    <div class="lum-silo-wrap">
      <p style="letter-spacing:.2em;text-transform:uppercase;font-size:11px;font-weight:700;color:#b4aee0;margin:0;">{p["kicker"]}</p>
      <h1>{p["title"]}</h1>
      <p style="color:#eee9e1;max-width:36em;">{p["blurb"]}</p>
      <p><a class="lum-go" href="{href}">{p["cta"]}</a></p>
    </div>
  </div>
  <div class="lum-silo-wrap" style="padding-top:8px;">
    <h2 style="font-weight:500;font-size:22px;margin:0 0 12px;color:#eee9e1;">In this room</h2>
    <ul>{items}</ul>
    {extra}
    <p style="margin-top:28px;">More guides will live on this slug. Sign in at <a href="{APP}/you" style="color:#b4aee0;">You</a> to keep XP and levels across every studio.</p>
  </div>
</div>
<!-- /wp:html -->
"""


out = Path(__file__).resolve().parent
for p in PAGES:
    (out / p["file"]).write_text(page(p))
    print("wrote", p["file"])
