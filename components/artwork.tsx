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

export function Artwork({ name, sizes, decoding = "async", loading = "lazy", ...imageProps }: ArtworkProps) {
  const file = ARTWORK_FILES[name];
  const mobile = `/art/optimized/mobile/${file}.webp`;
  const desktop = `/art/optimized/desktop/${file}.webp`;

  return (
    <img
      {...imageProps}
      src={desktop}
      srcSet={`${mobile} 1200w, ${desktop} 1600w`}
      sizes={sizes}
      decoding={decoding}
      loading={loading}
    />
  );
}
