# Writes the static Archivo instances that offer/service-offering.html loads, one TrueType file per
# weight and width the page uses. Chrome can't embed a variable font in a PDF (it draws each glyph
# as a Type 3 picture, which Microsoft Edge renders badly), so the page uses static fonts instead.
#
# Needs fontTools and brotli (brotli is the WOFF2 decoder). Run it only when the font or the list
# below changes; the generated .ttf files are committed, so the PDF build (tools/offer-pdf.cjs)
# never needs Python.
#   python tools/offer-fonts.py
import os

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

# (weight, width) pairs. Keep in step with the @font-face rules in offer/service-offering.html;
# tools/offer-pdf.cjs fails the build if the page uses a pair that has no face.
INSTANCES = [
    (400, 100),
    (500, 100),
    (560, 100),
    (600, 100),
    (540, 104),
    (560, 104),
    (600, 104),
    (520, 108),
]

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
source = os.path.join(
    root, "node_modules", "@fontsource-variable", "archivo", "files", "archivo-latin-wdth-normal.woff2"
)
out_dir = os.path.join(root, "offer", "fonts")
os.makedirs(out_dir, exist_ok=True)

for weight, width in INSTANCES:
    font = TTFont(source)
    instance = instantiateVariableFont(font, {"wght": weight, "wdth": width})
    instance.flavor = None
    target = os.path.join(out_dir, "archivo-%d-%d.ttf" % (weight, width))
    instance.save(target)
    print("wrote", target, os.path.getsize(target), "bytes")
