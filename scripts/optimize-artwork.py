from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "art-source"
OUTPUT_DIR = ROOT / "public" / "art" / "optimized" / "responsive"

ARTWORKS = (
    "hero-globe",
    "problem-search-rot",
    "problem-signal-decay",
    "problem-dm-questions",
    "problem-domain-trust",
    "service-web-presence",
    "service-review-stand",
    "service-google-maps",
    "service-social-posts",
    "service-campaign-megaphone",
    "sample-sari-boutique",
    "sample-film-production",
    "sample-golden-threadz",
    "sample-tattoo-studio",
    "faq-radar",
    "about-ring",
)


def encode_variant(image: Image.Image, output: Path, width: int, format: str) -> int:
    variant = image.copy()
    variant.thumbnail((width, width), Image.Resampling.LANCZOS, reducing_gap=3.0)

    if format == "avif":
        variant.save(output, format="AVIF", quality=52, speed=6)
    else:
        variant.save(output, format="WEBP", quality=75, method=4, alpha_quality=100, exact=True)

    return output.stat().st_size


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    total_source_bytes = 0
    total_output_bytes = 0

    for name in ARTWORKS:
        source_path = SOURCE_DIR / f"{name}.png"
        if not source_path.is_file():
            raise FileNotFoundError(f"Artwork source is missing: {source_path}")

        with Image.open(source_path) as opened:
            source = ImageOps.exif_transpose(opened).convert("RGBA")
            total_source_bytes += source_path.stat().st_size
            widths = (480, 768, 1200, 1600) if name == "hero-globe" else (480, 768, 1200)

            for width in widths:
                formats = ("avif", "webp") if width in (480, 1200) or (name == "hero-globe" and width == 1600) else ("avif",)
                for format in formats:
                    output_path = OUTPUT_DIR / f"{name}-{width}.{format}"
                    output_bytes = encode_variant(source, output_path, width, format)
                    total_output_bytes += output_bytes
                    print(f"{output_path.relative_to(ROOT)}: {output_bytes:,} bytes")

    saved = total_source_bytes - total_output_bytes
    reduction = saved / total_source_bytes * 100 if total_source_bytes else 0
    print(
        f"Generated {total_output_bytes:,} responsive image bytes from "
        f"{total_source_bytes:,} source bytes ({reduction:.1f}% smaller)."
    )


if __name__ == "__main__":
    main()
