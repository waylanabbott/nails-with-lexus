import manifest from "./photos.json";
import generated from "./photos.generated.json";

export type Photo = {
  file: string;
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
  caption: string;
  tags: string[];
  feature: boolean;
};

type ManifestEntry = { tags: string[]; alt: string; caption?: string; role?: string; feature?: boolean };
const entries = manifest.photos as Record<string, ManifestEntry>;
const images = generated.images as Record<string, Omit<Photo, "file" | "alt" | "caption" | "tags" | "feature">>;
const pairs = generated.pairs as { id: string; before: string; after: string }[];

function photo(file: string, fallbackAlt = ""): Photo {
  const img = images[file];
  if (!img) throw new Error(`Photo ${file} has not been processed. Run \`npm run photos\`.`);
  const entry = entries[file];
  return {
    file,
    src: img.src,
    width: img.width,
    height: img.height,
    blurDataURL: img.blurDataURL,
    alt: entry?.alt ?? fallbackAlt,
    caption: entry?.caption ?? "",
    tags: entry?.tags ?? [],
    feature: entry?.feature ?? false,
  };
}

export const galleryPhotos: Photo[] = Object.keys(entries)
  .filter((file) => !entries[file].role && images[file])
  .map((file) => photo(file));

export const aboutPhoto = photo("about-lexus-wedding.jpg");

export type ComparePair = {
  id: string;
  before: Photo;
  after: Photo;
  beforeLabel: string;
  afterLabel: string;
};

// Real before/after pairs win when they exist; until then the hero compares two finished looks.
export const comparePairs: ComparePair[] = pairs.length
  ? pairs.map((p) => ({
      id: p.id,
      before: photo(p.before, "Natural nails before the appointment"),
      after: photo(p.after, "The same nails after a fresh set"),
      beforeLabel: "Before",
      afterLabel: "After",
    }))
  : [
      {
        id: "looks",
        before: photo(manifest.heroLooks.before),
        after: photo(manifest.heroLooks.after),
        beforeLabel: manifest.heroLooks.beforeLabel,
        afterLabel: manifest.heroLooks.afterLabel,
      },
    ];
