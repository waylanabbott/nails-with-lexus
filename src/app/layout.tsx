import type { Metadata, Viewport } from "next";
import { Cherry_Bomb_One, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/content/url";
import "./globals.css";

const cherry = Cherry_Bomb_One({ variable: "--font-cherry", subsets: ["latin"], weight: "400" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const title = "Nails with Lexus | Builder Gel & Gel-X Nail Tech in Provo, UT";
const description =
  "At-home nail salon in Provo, Utah. Builder Gel from $40, Gel-X, gel manicures, chrome, French and nail art. Serving Utah County, Draper to Mapleton. Book by DM.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: "Nails with Lexus",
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
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
