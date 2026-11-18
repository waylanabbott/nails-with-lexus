// Plain facts for AI assistants, generated from the same config as the site so prices never drift.
import { CITIES } from "@/content/cities";
import { ADD_ONS, BOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, SERVICE_AREA, SERVICES } from "@/content/site";
import { SITE_URL } from "@/content/url";

function body() {
  const line = (s: { name: string; price: string; note?: string }) => `- ${s.name}: ${s.price}${s.note ? ` (${s.note})` : ""}`;
  return `# Nails with Lexus

> At-home nail salon in Provo, Utah, run by Lexus Abbott, a licensed nail tech. Specialties: Builder Gel and Gel-X.

## Location
- At-home nail salon in Provo, Utah. The street address is private and is shared only after an appointment is booked.
- Serves clients from Draper to Mapleton: ${SERVICE_AREA.join(", ")}.

## Services and prices (USD)
${SERVICES.map(line).join("\n")}

## Add-ons
${ADD_ONS.map(line).join("\n")}

## How to book
- Booking is by Instagram DM: ${BOOK_URL}
- Instagram: @${INSTAGRAM_HANDLE} (${INSTAGRAM_URL})
- Send the service you want and the days that work. The appointment time and the address come by DM once booked.

## Pages
- [Home](${SITE_URL}/): gallery, prices, about Lexus, service area, FAQ
${CITIES.map((c) => `- [${c.h1}](${SITE_URL}/nails/${c.slug})`).join("\n")}
`;
}

export function GET() {
  return new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
