"""Cut Chiron Sung HK down to the Chinese characters this site uses.

    pip install fonttools brotli
    python3 scripts/build-chinese-font.py "ChironSungHK[wght].ttf"

Get the source file from github.com/google/fonts, folder ofl/chironsunghk. Run this after adding
Chinese text. Until then, new characters show in the visitor's own font.
"""
import io, pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = pathlib.Path(__file__).resolve().parent.parent
DESIGN = ROOT / "src/design"
text = "".join(p.read_text("utf-8") for p in (ROOT / "src").rglob("*") if p.suffix in {".ts", ".astro", ".md"})
codes = sorted({ord(c) for c in re.findall("[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]", text)})

parts, start = [], codes[0]
for a, b in zip(codes, codes[1:] + [None]):
    if b != a + 1:
        parts.append(f"U+{start:X}" if start == a else f"U+{start:X}-{a:X}")
        start = b

css = re.sub(r'@font-face\{font-family:"Chiron Sung HK".*\n', "", (DESIGN / "css/fonts.css").read_text("utf-8"))
for weight, real in ((400, 600), (500, 800)):  # one step heavier than asked: thin strokes fade on dark
    buffer = io.BytesIO()
    instancer.instantiateVariableFont(TTFont(sys.argv[1]), {"wght": real}).save(buffer)
    buffer.seek(0)
    font, options = TTFont(buffer), subset.Options(flavor="woff2", layout_features=["kern"])
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=codes)
    cutter.subset(font)
    name = f"chiron-sung-{real}.woff2"
    subset.save_font(font, str(DESIGN / "fonts" / name), options)
    css += (f'@font-face{{font-family:"Chiron Sung HK";src:url("../fonts/{name}") format("woff2");font-weight:{weight};'
            f'font-style:normal;font-display:swap;unicode-range:{",".join(parts)}}}\n')
(DESIGN / "css/fonts.css").write_text(css, "utf-8")
print(len(codes), "characters")
