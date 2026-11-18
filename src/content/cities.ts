// City landing pages. Each one says plainly that the salon is in Provo and serves that city.
// Only facts we already have: location, service area, specialties, prices, how booking works.
// Never add hours, policies, drive times, reviews or claims Lexus hasn't made.
import type { QA } from "@/lib/schema";
import { INSTAGRAM_HANDLE } from "./site";

export type City = {
  slug: string;
  name: string;
  /** <title>, ~60 chars */
  title: string;
  /** meta description, ~150-160 chars */
  description: string;
  h1: string;
  /** First paragraph: where the salon is relative to this city. */
  where: string;
  /** The service this page leans into, and why it's useful to read here. */
  focus: { heading: string; body: string[] };
  photos: string[];
  faq: QA[];
};

const howToBook: QA = {
  q: "How do I book?",
  a: `DM @${INSTAGRAM_HANDLE} on Instagram with the set you want and the days that work for you. Your appointment time and the address come by DM once you're booked.`,
};

function notInCity(city: string): QA {
  return {
    q: `Is the salon in ${city}?`,
    a: `No. Nails with Lexus is an at-home nail salon in Provo, and Lexus takes clients from ${city}. The address is shared once your appointment is booked.`,
  };
}

export const CITIES: City[] = [
  {
    slug: "provo",
    name: "Provo",
    title: "Nail Tech in Provo, UT | Builder Gel & Gel-X | Nails with Lexus",
    description:
      "Nails with Lexus is an at-home nail salon in Provo, Utah. Builder Gel from $40, gel manicures $30, Gel-X, chrome, French and nail art. Book by Instagram DM.",
    h1: "Your nail tech in Provo",
    where:
      "Provo is home base. Nails with Lexus is an at-home nail salon in Provo, run by Lexus Abbott, a licensed nail tech. If you live in Provo, including around BYU, the salon is right here in town. The exact address is shared once you book.",
    focus: {
      heading: "Builder Gel and Gel-X, her two specialties",
      body: [
        "Builder Gel is a strong gel built over your natural nails to add strength and shape. It's $40 for short nails and $45 for long.",
        "Gel-X uses soft gel tips to add length right away. Gel-X pricing is by DM for now.",
      ],
    },
    photos: ["02-cherry-red.jpg", "03-red-with-art.jpg", "16-bridal-french.jpg", "08-brown-almond.jpg"],
    faq: [
      {
        q: "Is Nails with Lexus near BYU?",
        a: "The salon is in Provo, the same city as BYU. The exact address is shared once your appointment is booked.",
      },
      {
        q: "What does Lexus specialize in?",
        a: "Builder Gel and Gel-X. She also does gel polish manicures, French tips, chrome, cat eye and nail art.",
      },
      howToBook,
    ],
  },
  {
    slug: "orem",
    name: "Orem",
    title: "Gel Nails for Orem, UT | Nails with Lexus in Provo",
    description:
      "Gel nails for Orem clients from an at-home nail salon in neighboring Provo. Gel polish manicure $30, Builder Gel from $40. Book by Instagram DM.",
    h1: "Gel nails for Orem",
    where:
      "Orem is Provo's neighbor to the north. Nails with Lexus isn't in Orem: it's an at-home nail salon in Provo, and Lexus takes clients from Orem.",
    focus: {
      heading: "Gel manicure or Builder Gel?",
      body: [
        "A gel polish manicure is glossy color on your natural nails. It's $30.",
        "Builder Gel is a thicker gel built over your natural nails for strength and shape. It's $40 for short nails and $45 for long.",
        "Either one can get add-ons: French tips or chrome and cat eye for $10, and art for $1–5 per nail.",
      ],
    },
    photos: ["06-pink-purple.jpg", "13-pink-iphone-inspo.jpg", "11-neutral-brown.jpg", "04-simple-neutral-dots.jpg"],
    faq: [
      notInCity("Orem"),
      {
        q: "What's the difference between a gel manicure and Builder Gel?",
        a: "A gel polish manicure ($30) is glossy color on your natural nails. Builder Gel ($40 short, $45 long) is a thicker gel built over your natural nails for strength and shape.",
      },
      howToBook,
    ],
  },
  {
    slug: "lehi",
    name: "Lehi",
    title: "Builder Gel for Lehi, UT | Nails with Lexus in Provo",
    description:
      "Builder Gel nails for Lehi clients from an at-home nail salon in Provo, Utah. $40 short, $45 long, plus French, chrome and art add-ons. Book by DM.",
    h1: "Builder Gel for Lehi",
    where:
      "Lehi is at the north end of Utah County, up I-15 from Provo. The salon is in Provo, not Lehi, and Lehi is part of the Draper to Mapleton area Lexus serves.",
    focus: {
      heading: "What Builder Gel is",
      body: [
        "Builder Gel is a strong gel built over your natural nails to add strength and shape. It's one of Lexus's two specialties.",
        "Short nails are $40 and long nails are $45. Add a French tip or chrome and cat eye for $10, or art for $1–5 per nail.",
      ],
    },
    photos: ["01-byu-blue-chrome.jpg", "09-baseball-art.jpg", "12-olive-zebra.jpg", "19-blue-striped.jpg"],
    faq: [
      notInCity("Lehi"),
      {
        q: "How much is Builder Gel?",
        a: "Builder Gel is $40 for short nails and $45 for long nails. French tips and chrome or cat eye are $10 add-ons, and art is $1–5 per nail.",
      },
      howToBook,
    ],
  },
  {
    slug: "american-fork",
    name: "American Fork",
    title: "Gel-X for American Fork & Utah County | Nails with Lexus",
    description:
      "Gel-X extensions for American Fork and Utah County clients from an at-home nail salon in Provo. Gel-X pricing by DM. Builder Gel from $40. Book on Instagram.",
    h1: "Gel-X for American Fork",
    where:
      "American Fork is in northern Utah County, up I-15 from Provo. Nails with Lexus is an at-home nail salon in Provo, and Lexus takes clients from American Fork.",
    focus: {
      heading: "What Gel-X is",
      body: [
        "Gel-X uses soft gel tips to add length right away. It's one of Lexus's two specialties, along with Builder Gel.",
        `Gel-X pricing is by DM for now. Message @${INSTAGRAM_HANDLE} with the length and look you want.`,
      ],
    },
    photos: ["07-halloween-black-stars.jpg", "10-fall-multicolor-art.jpg", "14-blue-black-art.jpg", "05-short-black-sparkle.jpg"],
    faq: [
      notInCity("American Fork"),
      {
        q: "How much is Gel-X?",
        a: `Gel-X pricing is by DM for now. Message @${INSTAGRAM_HANDLE} on Instagram to ask.`,
      },
      howToBook,
    ],
  },
  {
    slug: "springville",
    name: "Springville",
    title: "Nails for Springville, UT | French, Chrome & Art | Nails with Lexus",
    description:
      "Nails for Springville clients from an at-home nail salon in neighboring Provo. French tips and chrome or cat eye $10, art $1–5 per nail. Book by DM.",
    h1: "Nails for Springville",
    where:
      "Springville is Provo's neighbor to the south. The salon is in Provo, not Springville, and Lexus takes clients from Springville.",
    focus: {
      heading: "The finishing touches",
      body: [
        "French tips are a $10 add-on, and so are chrome and cat eye. Nail art is $1–5 per nail.",
        "Add-ons go on any set: Builder Gel ($40 short, $45 long), Gel-X (pricing by DM) or a gel polish manicure ($30).",
      ],
    },
    photos: ["17-easter-pastel.jpg", "18-spring-break-yellow.jpg", "20-classic-set.jpg", "16-bridal-french.jpg"],
    faq: [
      notInCity("Springville"),
      {
        q: "How much are French tips and chrome?",
        a: "French tips are a $10 add-on, and chrome or cat eye is also $10. Nail art is $1–5 per nail.",
      },
      howToBook,
    ],
  },
];

export function getCity(slug: string): City {
  const city = CITIES.find((c) => c.slug === slug);
  if (!city) throw new Error(`Unknown city page: ${slug}`);
  return city;
}
