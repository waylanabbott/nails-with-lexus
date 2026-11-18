import type { Metadata } from "next";
import type { City } from "@/content/cities";

export function cityMetadata(city: City): Metadata {
  const path = `/nails/${city.slug}`;
  const image = `/photos/${city.photos[0]}`;
  return {
    title: city.title,
    description: city.description,
    alternates: { canonical: path },
    openGraph: { title: city.title, description: city.description, url: path, type: "website", images: [{ url: image, alt: city.h1 }] },
    twitter: { card: "summary_large_image", title: city.title, description: city.description, images: [image] },
  };
}
