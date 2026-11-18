import type { Metadata, Viewport } from "next";
import { Cherry_Bomb_One, Figtree } from "next/font/google";
import "./globals.css";

const cherry = Cherry_Bomb_One({ variable: "--font-cherry", subsets: ["latin"], weight: "400" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const title = "Nails with Lexus | Builder Gel & Gel-X in Provo, Utah";
const description =
  "At-home nail salon in Provo, Utah. Builder Gel, Gel-X, chrome, french and nail art by Lexus. Serving Draper to Mapleton. Book on Instagram @nails.with.lexus.";

// No custom domain yet: use the Vercel URL so share previews resolve. Swap in the real domain later.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/photos/02-cherry-red.jpg", width: 1600, height: 2000, alt: "Glossy cherry red almond nails" }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f7d6db",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cherry.variable} ${figtree.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
