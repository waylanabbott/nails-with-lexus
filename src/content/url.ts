// The site's public address, used for canonicals, OG images, JSON-LD, sitemap and robots.
// Set the SITE_URL env var (e.g. https://nailswithlexus.com) to switch to a custom domain.
// Without it, production uses the Vercel address, previews their own URL, and dev localhost.
function siteUrl(): string {
  const fromEnv = process.env.SITE_URL?.trim();
  if (fromEnv) {
    // Throws on a malformed value, which fails the build instead of shipping broken links.
    const url = new URL(fromEnv);
    return url.origin;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = siteUrl();
