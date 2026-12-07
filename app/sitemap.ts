import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date("2026-12-07"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: new Date("2026-12-07"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/team`, lastModified: new Date("2026-12-08"), changeFrequency: "monthly", priority: 0.6 },
  ];
}
