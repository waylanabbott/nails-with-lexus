// Everything Lexus might want to change lives here: prices, services, area, links.

export const INSTAGRAM_HANDLE = "nails.with.lexus";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
// ig.me opens a DM thread straight away in the Instagram app (and on the web when logged in).
export const BOOK_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

export type Service = {
  name: string;
  price: string;
  note?: string;
  /** How the service reads in the pre-filled DM: "I'd love to book <bookAs>" */
  bookAs?: string;
};

export const SERVICES: Service[] = [
  { name: "Builder Gel, long nails", price: "$45", note: "Strength and shape on your natural nails", bookAs: "Builder Gel (long)" },
  { name: "Builder Gel, short nails", price: "$40", note: "Same strength, shorter length", bookAs: "Builder Gel (short)" },
  // Price not set yet. When Lexus confirms one, put it here (e.g. "$50") and it shows everywhere.
  { name: "Gel-X", price: "DM for pricing", note: "Soft gel extensions for instant length", bookAs: "a Gel-X set" },
  { name: "Gel polish manicure", price: "$30", note: "Glossy color on your natural nails", bookAs: "a gel polish manicure" },
];

export const ADD_ONS: Service[] = [
  { name: "French tip", price: "$10" },
  { name: "Chrome or cat eye", price: "$10" },
  { name: "Nail art", price: "$1–5", note: "per nail" },
];

// North to south along I-15. Provo is home base.
export const SERVICE_AREA = [
  "Draper",
  "Bluffdale",
  "Lehi",
  "Saratoga Springs",
  "American Fork",
  "Highland",
  "Pleasant Grove",
  "Lindon",
  "Orem",
  "Vineyard",
  "Provo",
  "Springville",
  "Mapleton",
] as const;

export const GALLERY_FILTERS = [
  { id: "all", label: "All" },
  { id: "solids", label: "Solids" },
  { id: "chrome", label: "Chrome & cat eye" },
  { id: "french", label: "French" },
  { id: "art", label: "Art" },
  { id: "seasonal", label: "Seasonal" },
  { id: "bridal", label: "Bridal" },
] as const;

export type GalleryFilter = (typeof GALLERY_FILTERS)[number]["id"];
