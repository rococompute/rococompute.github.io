"""Builds src/skeleton.woff: a skeleton face for the Agora page's logic flow
(src/flow.css). Every visible character is a solid bar as wide as
DepartureMono's (all its glyphs share one advance), and a space is blank,
so text set in it reads as skeleton bars of the same width as the words.

Run from eva/: python3 scripts/skeleton-font.py (needs fontTools).
"""

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

UPM, ADVANCE = 550, 350  # DepartureMono's em and advance
ASCENT, DESCENT = 550, -150
BAR_BOTTOM, BAR_TOP = 0, 350  # baseline up to between x-height and cap height

chars = [c for c in range(0x21, 0x7F)] + [c for c in range(0xA1, 0x100)]
names = [".notdef", "space", "nbspace"] + [f"uni{c:04X}" for c in chars]


def bar():
    pen = TTGlyphPen(None)
    pen.moveTo((0, BAR_BOTTOM))
    pen.lineTo((0, BAR_TOP))
    pen.lineTo((ADVANCE, BAR_TOP))
    pen.lineTo((ADVANCE, BAR_BOTTOM))
    pen.closePath()
    return pen.glyph()


def blank():
    return TTGlyphPen(None).glyph()


fb = FontBuilder(UPM, isTTF=True)
fb.setupGlyphOrder(names)
fb.setupCharacterMap({0x20: "space", 0xA0: "nbspace", **{c: f"uni{c:04X}" for c in chars}})
fb.setupGlyf({n: (blank() if n in ("space", "nbspace") else bar()) for n in names})
fb.setupHorizontalMetrics({n: (ADVANCE, 0) for n in names})
fb.setupHorizontalHeader(ascent=ASCENT, descent=DESCENT)
fb.setupNameTable({"familyName": "Rococompute Skeleton", "styleName": "Regular"})
fb.setupOS2(sTypoAscender=ASCENT, sTypoDescender=DESCENT, usWinAscent=ASCENT, usWinDescent=-DESCENT, sxHeight=300, sCapHeight=400)
fb.setupPost(isFixedPitch=1)
fb.font.flavor = "woff"
fb.save("src/skeleton.woff")
