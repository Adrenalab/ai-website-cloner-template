"""Assemble public/sites/sekra/sekra-standalone.html from the prerendered Next build.

Usage (after `npm run build`):  python3 scripts/sekra-standalone/build.py
Inlines the page markup, sekra.css, the Unbounded/Inter latin variable fonts and the vanilla
JS port (scripts/sekra-standalone/sekra.js) into one self-contained file.
"""

import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

html = (ROOT / ".next/server/app/index.html").read_text()
body = html[html.index('<div class="sk-root">'):]
body = body[: body.index("<script")]
body = re.sub(r"<!--.*?-->", "", body, flags=re.S).replace("</body></html>", "")

targets = iter(["15", "5", "1.3"])
body, n = re.subn(
    r'(<p class="sk-display sk-stat-num"[^>]*>)<span>',
    lambda m: m.group(1) + f'<span data-to="{next(targets)}">',
    body,
)
assert n == 3, n


def inline_img(m: re.Match) -> str:
    data = base64.b64encode((ROOT / "public/sites/sekra" / m.group(1)).read_bytes()).decode()
    return f"data:image/jpeg;base64,{data}"


body, n_img = re.subn(r"/sites/sekra/([a-z]+\.jpg)", inline_img, body)
assert n_img >= 7, n_img


def font(family: str, rel: str) -> str:
    data = base64.b64encode((ROOT / rel).read_bytes()).decode()
    return (
        f"@font-face{{font-family:'{family}';font-style:normal;font-display:swap;font-weight:100 900;"
        f"src:url(data:font/woff2;base64,{data}) format('woff2-variations');}}\n"
    )


fonts = font(
    "Unbounded Variable",
    "node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2",
) + font("Inter Variable", "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")

RESET = """*,::before,::after{box-sizing:border-box;margin:0;padding:0;border:0 solid}
html{-webkit-text-size-adjust:100%;line-height:1.5}body{margin:0;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
h1,h2,h3,p{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}
ul{list-style:none}img,svg,video,canvas{display:block;max-width:100%}button,input{font:inherit;color:inherit;background:transparent}
button{cursor:pointer}sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}
"""

css = (ROOT / "src/components/sites/sekra/sekra.css").read_text()
js = (ROOT / "scripts/sekra-standalone/sekra.js").read_text()

out = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sekra — Move first</title>
<meta name="description" content="Sekra builds precision systems for people who move first. Calm until it counts. Exact when it does.">
<!-- Internal study: Sekra page rebuilt from the SORO Graphics reel. Single self-contained file. -->
<style>
{fonts}{RESET}{css}
</style>
</head>
<body>
{body}
<script>
{js}
</script>
</body>
</html>
"""

dest = ROOT / "public/sites/sekra/sekra-standalone.html"
dest.write_text(out)
print(f"wrote {dest.relative_to(ROOT)} ({len(out) // 1024} KB)")
