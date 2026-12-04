"""Merges overlapping contours in a font so text-stroke outlines have no inner lines.

Used to build src/assets/fonts/roboto-outline-latin-900.woff2 (h1.fancy) from
files/roboto-latin-900-normal.woff2 in the @fontsource/roboto npm package (5.3.0).

    npm pack @fontsource/roboto@5.3.0 && tar xzf fontsource-roboto-5.3.0.tgz
    python3 -m venv .venv && .venv/bin/pip install fonttools skia-pathops brotli
    .venv/bin/python scripts/merge-font.py package/files/roboto-latin-900-normal.woff2 \
        src/assets/fonts/roboto-outline-latin-900.woff2 "Roboto Outline"
"""
import sys

from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps

RENAMED_IDS = {1, 16}  # family name, typographic family name
FULL_NAME_ID = 4
POSTSCRIPT_NAME_ID = 6

src, dst, family = sys.argv[1:4]
font = TTFont(src)
removeOverlaps(font, removeHinting=True)

# The OFL asks that modified fonts get their own name.
names = font["name"]
for record in list(names.names):
    ids = (record.platformID, record.platEncID, record.langID)
    if record.nameID in RENAMED_IDS:
        names.setName(family, record.nameID, *ids)
    elif record.nameID == FULL_NAME_ID:
        names.setName(f"{family} Black", record.nameID, *ids)
    elif record.nameID == POSTSCRIPT_NAME_ID:
        names.setName(f"{family.replace(' ', '')}-Black", record.nameID, *ids)

font.flavor = "woff2"
font.save(dst)
