from base64 import b64encode
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw

root = Path(__file__).resolve().parent.parent
source = root / "public" / "logo-p-green-dark-transparent.png"
raw = source.read_bytes()
logo = Image.open(BytesIO(raw)).convert("RGBA")
encoded = b64encode(raw).decode("ascii")
svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" '
    f'viewBox="0 0 {logo.width} {logo.height}">'
    f'<image width="{logo.width}" height="{logo.height}" '
    f'href="data:image/png;base64,{encoded}"/></svg>'
)
(root / "public" / "logo-p-green-dark-transparent.svg").write_text(svg, encoding="utf-8")

size = 512
icon = Image.new("RGBA", (size, size), (0, 0, 0, 0))
ImageDraw.Draw(icon).rounded_rectangle(
    (0, 0, size - 1, size - 1), radius=112, fill="#174f37"
)
mask = logo.getchannel("A").point(lambda alpha: 255 if alpha > 128 else 0)
mask = mask.crop(mask.getbbox())
mask.thumbnail((350, 430), Image.Resampling.LANCZOS)
mark = Image.new("RGBA", mask.size, (255, 255, 255, 0))
mark.putalpha(mask)
icon.alpha_composite(mark, ((size - mask.width) // 2, (size - mask.height) // 2))
icon.save(root / "app" / "icon.png")
