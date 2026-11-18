import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/url";

// Everyone, including AI search and citation bots, may crawl: it's a public business site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
