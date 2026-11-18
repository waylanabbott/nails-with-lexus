import type { MetadataRoute } from "next";
import { CITIES } from "@/content/cities";
import { SITE_URL } from "@/content/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...CITIES.map((c) => ({ url: `${SITE_URL}/nails/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
