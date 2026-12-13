"""Generate a static Rust routing table and precompressed representations."""
import gzip
import hashlib
import io
import json
import re
import sys
from pathlib import Path

import brotli
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

src = Path("dist")
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
types = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2",
}
files = {p.name: p.read_bytes() for p in sorted(src.iterdir()) if p.suffix in types}


# Include dynamic numbers, locale separators, Danish text and future source characters.
def character_set(text):
    extra = "ÆØÅæøåÉéÄäÖöÜü“”‘’…–—−→↑↓↗€°\u00a0\u202f"
    return set(range(32, 127)) | set(map(ord, text + text.upper() + text.lower() + extra))


def subset_font(font, characters):
    required = characters.intersection(font.getBestCmap())
    options = subset.Options()
    options.layout_features = ["kern", "liga", "clig", "calt", "locl", "mark", "mkmk", "ccmp", "tnum"]
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=required)
    sub.subset(font)
    font.flavor = "woff2"
    buf = io.BytesIO()
    font.save(buf)
    encoded = buf.getvalue()
    missing = required.difference(TTFont(io.BytesIO(encoded)).getBestCmap())
    if missing:
        raise ValueError(f"Missing characters in subset: {sorted(missing)}")
    return encoded


font = TTFont(src / "inter.ttf", recalcTimestamp=False)
instantiateVariableFont(font, {"opsz": 14}, inplace=True)
tmp = io.BytesIO()
font.save(tmp)
font = TTFont(tmp, recalcTimestamp=False)
characters = character_set("".join(data.decode() for data in files.values()))
types.update({".png": "image/png", ".json": "application/manifest+json"})
for name in ('manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'):
    files[name] = (src / name).read_bytes()
types[".ico"] = "image/x-icon"
files["favicon.ico"] = (src / "favicon.ico").read_bytes()
files["inter.woff2"] = subset_font(font, characters)


def digest(data):
    return hashlib.sha256(data).hexdigest()[:24]


def url(name):
    return "/" + digest(files[name]) + "." + name


files["style.css"] = files["style.css"].replace(
    b"url(inter.ttf)", f"url({url('inter.woff2')}) format('woff2');font-weight:100 900".encode())
files["app.js"] = files["app.js"].replace(b'"ship.svg"', json.dumps(url("ship.svg")).encode())
for name in ("index.html", "directory.html"):
    html = files[name].decode()
    html = html.replace("</title>", f'</title><link rel="preload" href="{url("inter.woff2")}" as="font" type="font/woff2" crossorigin>')
    for asset in files:
        if asset.endswith((".css", ".js", ".svg")):
            html = re.sub(r'"/?' + re.escape(asset) + r'(?:\?v=\d+)?"', json.dumps(url(asset)), html)
    files[name] = html.encode().replace(b"<script src=", b"<script defer src=")


def representation(name, data):
    (out / name).write_bytes(data)
    return f'Variant {{ data: include_bytes!("{name}"), etag: "\\"{digest(data)}\\"" }}'


with (out / "routes.rs").open("w") as routes:
    print("fn lookup(path: &str) -> Option<Asset> { match path {", file=routes)
    for name, data in files.items():
        ext = Path(name).suffix
        paths = ["/" + name]
        if name == "index.html":
            paths.append("/")
        elif name == "directory.html":
            paths.extend(["/directory", "/directory/"])
        elif ext != ".txt":
            paths.append(url(name))
        variants = [representation(name, data)]
        for suffix, compress in [(".br", brotli.compress), (".gz", lambda x: gzip.compress(x, mtime=0))]:
            encoded = compress(data) if ext != ".woff2" else data
            variants.append("Some(" + representation(name + suffix, encoded) + ")"
                            if len(encoded) < len(data) else "None")
        raw, br, gz = variants
        keys = " | ".join(map(json.dumps, paths))
        print(f'{keys} => Some(Asset {{ mime: "{types[ext]}", raw: {raw}, br: {br}, gz: {gz}, '
              f'immutable: path == "{url(name)}" }}),', file=routes)
    print("_ => None } }", file=routes)
