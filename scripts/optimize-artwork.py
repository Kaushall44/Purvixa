from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "art-source"
OUTPUT_DIR = ROOT / "public" / "art" / "optimized"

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

VARIANTS = (
    ("mobile", 1200, 88),
    ("desktop", 1600, 92),
)


def encode_variant(source: Image.Image, output: Path, max_width: int, quality: int) -> None:
    image = source.copy()
    image.thumbnail((max_width, max_width), Image.Resampling.LANCZOS, reducing_gap=3.0)
    image.save(
        output,
        format="WEBP",
        quality=quality,
        method=6,
        alpha_quality=100,
        exact=True,
    )


def main() -> None:
    total_source_bytes = 0
    total_output_bytes = 0

    for name in ARTWORKS:
        source_path = SOURCE_DIR / f"{name}.png"
        if not source_path.is_file():
            raise FileNotFoundError(f"Artwork source is missing: {source_path}")

        with Image.open(source_path) as opened:
            source = ImageOps.exif_transpose(opened).convert("RGBA")
            total_source_bytes += source_path.stat().st_size

            for variant, max_width, quality in VARIANTS:
                output_dir = OUTPUT_DIR / variant
                output_dir.mkdir(parents=True, exist_ok=True)
                output_path = output_dir / f"{name}.webp"
                encode_variant(source, output_path, max_width, quality)
                total_output_bytes += output_path.stat().st_size
                with Image.open(output_path) as encoded:
                    print(
                        f"{output_path.relative_to(ROOT)}: "
                        f"{encoded.width}x{encoded.height}, {output_path.stat().st_size:,} bytes"
                    )

    saved = total_source_bytes - total_output_bytes
    reduction = saved / total_source_bytes * 100 if total_source_bytes else 0
    print(
        f"Converted {len(ARTWORKS)} artworks into {len(ARTWORKS) * len(VARIANTS)} WebP files; "
        f"{total_source_bytes:,} source bytes -> {total_output_bytes:,} WebP bytes "
        f"({reduction:.1f}% smaller)."
    )


if __name__ == "__main__":
    main()
