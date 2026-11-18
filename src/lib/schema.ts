// JSON-LD builders. Everything here must match what's visible on the page.
import { INSTAGRAM_URL, SERVICE_AREA, SERVICES } from "@/content/site";
import { SITE_URL } from "@/content/url";

export type QA = { q: string; a: string };

const SALON_ID = `${SITE_URL}/#salon`;

export function salonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": SALON_ID,
    name: "Nails with Lexus",
    description: "At-home nail salon in Provo, Utah specializing in Builder Gel and Gel-X.",
    url: SITE_URL,
    image: `${SITE_URL}/photos/02-cherry-red.jpg`,
    // Service-area business: city only, never the street address.
    address: { "@type": "PostalAddress", addressLocality: "Provo", addressRegion: "UT", addressCountry: "US" },
    areaServed: SERVICE_AREA.map((city) => ({ "@type": "City", name: `${city}, UT` })),
    priceRange: "$30–$45",
    sameAs: [INSTAGRAM_URL],
    employee: { "@type": "Person", name: "Lexus Abbott", jobTitle: "Licensed nail technician" },
    // Only services with a set price; Gel-X is "DM for pricing" for now.
    makesOffer: SERVICES.filter((s) => s.price.startsWith("$")).map((s) => ({
      "@type": "Offer",
      price: s.price.replace("$", ""),
      priceCurrency: "USD",
      itemOffered: { "@type": "Service", name: s.name },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Nails with Lexus",
    url: SITE_URL,
    publisher: { "@id": SALON_ID },
  };
}

export function faqSchema(items: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
