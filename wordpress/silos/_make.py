#!/usr/bin/env python3
"""Generate the WordPress room pages. Copy lives in _copy.py."""
from pathlib import Path

APP = "https://app.luminaries.love"
IMG = "https://raw.githubusercontent.com/ShieldWindowandDoor/luminary-breathwork/main/public/house"
from _copy import ARTICLES, PAGES


def page(p):
    items = "".join(f"<li>{x}</li>" for x in p["points"])
    extra = ""
    if p["file"] == "law.html":
        extra = """
    <h2>Branches</h2>
    <ul>
      <li><a href="/common-law/">Common law</a></li>
      <li><a href="/equity/">Equity</a></li>
      <li><a href="/trust-builders/">Trust law</a></li>
    </ul>
"""
    article = ARTICLES.get(p["file"], "")
    href = APP + p["path"] + "?from=/" + p["file"].replace(".html", "")
    hero = f"{IMG}/{p['hero']}"
    return f"""<!-- wp:html -->
<style>
#right-sidebar, #left-sidebar, #secondary, .widget-area {{ display: none !important; width: 0 !important; }}
body.right-sidebar #primary, body.left-sidebar #primary, #primary.content-area, .content-area {{
  width: 100% !important; max-width: 100% !important; float: none !important;
}}
.lum-silo, .lum-silo * {{ box-sizing: border-box; }}
.lum-silo {{
  font-family: Georgia, "Times New Roman", serif;
  color: #161410; background: #f6f1e8;
  width: 100vw; max-width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw);
}}
.lum-silo a {{ text-decoration: underline; text-underline-offset: 3px; }}
.lum-silo a[href] {{ color: #3d36a8; }}
.lum-silo-hero {{
  min-height: min(52vh, 480px);
  display: flex; align-items: flex-end;
  background-color: #161410;
  background-image: linear-gradient(180deg, rgba(22,20,16,.2) 0%, rgba(22,20,16,.82) 100%), url("{hero}");
  background-size: cover;
  background-position: center;
}}
.lum-silo-wrap {{ width: min(720px, calc(100% - 40px)); margin: 0 auto; padding: 48px 0 80px; }}
.lum-silo-hero .lum-silo-wrap {{ padding: 80px 0 44px; }}
.lum-silo h1 {{ font-weight: 600; letter-spacing: -.03em; font-size: clamp(36px,5.5vw,52px); margin: 8px 0 14px; color: #fff; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo h2 {{ font-weight: 650; font-size: 22px; margin: 36px 0 12px; color: #161410; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo h3 {{ font-weight: 650; font-size: 18px; margin: 24px 0 8px; color: #161410; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo p, .lum-silo li {{ color: #2a261f; line-height: 1.7; font-size: 18px; }}
.lum-silo ul, .lum-silo ol {{ padding-left: 1.2em; }}
.lum-silo-hero p {{ color: #f6f1e8 !important; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-go {{
  display: inline-flex; background: #3d36a8; color: #fff !important; font-weight: 700;
  letter-spacing: .04em; text-transform: uppercase; font-size: 13px; border-radius: 8px; padding: 14px 22px; margin-top: 8px;
  text-decoration: none !important; font-family: ui-sans-serif, system-ui, sans-serif;
}}
</style>
<div class="lum-silo">
  <div class="lum-silo-hero">
    <div class="lum-silo-wrap">
      <p style="letter-spacing:.18em;text-transform:uppercase;font-size:12px;font-weight:700;color:#fff;margin:0;font-family:ui-sans-serif,system-ui,sans-serif;">{p["kicker"]}</p>
      <h1>{p["title"]}</h1>
      <p style="color:#f6f1e8;max-width:36em;font-size:19px;">{p["blurb"]}</p>
      <p><a class="lum-go" href="{href}">{p["cta"]}</a></p>
    </div>
  </div>
  <div class="lum-silo-wrap" style="padding-top:8px;">
    <h2>What you’ll find</h2>
    <ul>{items}</ul>
    {extra}
    {article}
    <p style="margin-top:28px;"><a class="lum-go" href="{href}">{p["cta"]}</a></p>
  </div>
</div>
<!-- /wp:html -->
"""


out = Path(__file__).resolve().parent
for p in PAGES:
    (out / p["file"]).write_text(page(p))
    print("wrote", p["file"])
