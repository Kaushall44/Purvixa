import type { ImgHTMLAttributes } from "react";

const ARTWORK_FILES = {
  heroGlobe: "hero-globe",
  searchRot: "problem-search-rot",
  signalDecay: "problem-signal-decay",
  dmQuestions: "problem-dm-questions",
  domainTrust: "problem-domain-trust",
  webPresence: "service-web-presence",
  reviewStand: "service-review-stand",
  googleMaps: "service-google-maps",
  socialPosts: "service-social-posts",
  campaigns: "service-campaign-megaphone",
  sariBoutique: "sample-sari-boutique",
  filmProduction: "sample-film-production",
  goldenThreadz: "sample-golden-threadz",
  tattooStudio: "sample-tattoo-studio",
  faqRadar: "faq-radar",
  aboutRing: "about-ring",
} as const;

export type ArtworkName = keyof typeof ARTWORK_FILES;

type ArtworkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes"> & {
  name: ArtworkName;
  sizes: string;
};

const AVIF_WIDTHS = [480, 768, 1200] as const;
const WEBP_WIDTHS = [480, 1200] as const;
const LANDSCAPE_ARTWORKS = new Set([
  "problem-search-rot",
  "problem-signal-decay",
  "problem-domain-trust",
  "service-web-presence",
]);

function responsiveSrcSet(file: string, format: "avif" | "webp", widths: readonly number[]) {
  return widths
    .map((width) => `/art/optimized/responsive/${file}-${width}.${format} ${width}w`)
    .join(", ");
}

export function Artwork({ name, sizes, decoding = "async", loading = "lazy", ...imageProps }: ArtworkProps) {
  const file = ARTWORK_FILES[name];
  const isHero = name === "heroGlobe";
  const webpSrcSet = responsiveSrcSet(file, "webp", isHero ? [...WEBP_WIDTHS, 1600] : WEBP_WIDTHS);
  const landscape = LANDSCAPE_ARTWORKS.has(file);

  return (
    <picture className="artwork-picture">
      <source
        type="image/avif"
        srcSet={responsiveSrcSet(file, "avif", isHero ? [...AVIF_WIDTHS, 1600] : AVIF_WIDTHS)}
        sizes={sizes}
      />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        {...imageProps}
        src={`/art/optimized/responsive/${file}-1200.webp`}
        srcSet={webpSrcSet}
        sizes={sizes}
        width={imageProps.width ?? (landscape ? 2336 : 2048)}
        height={imageProps.height ?? (landscape ? 1752 : 2048)}
        decoding={decoding}
        loading={loading}
      />
    </picture>
  );
}
