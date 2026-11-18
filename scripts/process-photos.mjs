// Crops, grades and exports every photo in ./photos so the whole site shares one look.
// Output: public/photos/<same filename> (graded JPG master; next/image serves AVIF/WebP from it)
//         src/content/photos.generated.json (sizes, blur placeholders, before/after pairs)
// Run: npm run photos
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'photos');
const OUT = path.join(ROOT, 'public', 'photos');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/photos.json'), 'utf8'));
const [fw, fh] = manifest.frame;
const MAX_WIDTH = 1600;
const PAIR_RE = /^(\d+)-(before|after)\.jpe?g$/i;

// 4:5 crop box from [centerX, centerY, width] fractions, clamped inside the image.
function cropBox(W, H, crop = [0.5, 0.5, 1]) {
  const [cx, cy, wFrac] = crop;
  let w = Math.round(W * wFrac);
  let h = Math.round((w * fh) / fw);
  if (h > H) { h = H; w = Math.round((h * fw) / fh); }
  if (w > W) { w = W; h = Math.round((w * fh) / fw); }
  const left = Math.min(Math.max(0, Math.round(W * cx - w / 2)), W - w);
  const top = Math.min(Math.max(0, Math.round(H * cy - h / 2)), H - h);
  return { left, top, width: w, height: h };
}

// The shared grade: level each shot, then a soft, slightly warm, slightly pink lift.
function grade(img) {
  return img
    .normalise({ lower: 1, upper: 99.5 })
    .linear(1.04, -3)
    .modulate({ brightness: 1.03, saturation: 1.06 })
    .recomb([
      [1.03, 0.01, 0],
      [0, 0.99, 0.01],
      [0.01, 0, 0.97],
    ])
    .sharpen({ sigma: 0.6 });
}

async function processOne(file, crop) {
  const input = sharp(path.join(SRC, file)).rotate();
  const { data, info } = await input.toBuffer({ resolveWithObject: true });
  const box = cropBox(info.width, info.height, crop);
  const width = Math.min(MAX_WIDTH, box.width);
  const cropped = sharp(data).extract(box).resize({ width });
  const isMono = file.startsWith('about-');
  const graded = isMono ? cropped.linear(1.03, -2) : grade(cropped);
  // Privacy: sharp drops EXIF (GPS, camera, dates), XMP and IPTC unless told to keep them.
  // Never add .withMetadata()/.keepExif() here; Lexus works from home. check-photo-metadata.mjs enforces it.
  const out = await graded.jpeg({ quality: 88, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(OUT, file), out.data);
  const tiny = await sharp(out.data).resize(12).webp({ quality: 40 }).toBuffer();
  return {
    src: `/photos/${file}`,
    width: out.info.width,
    height: out.info.height,
    blurDataURL: `data:image/webp;base64,${tiny.toString('base64')}`,
    sourceWidth: info.width,
  };
}

if (!fs.existsSync(SRC)) {
  // Originals aren't in git; they live on the laptop (and Lexus's phone). Builds don't need them.
  console.error('No ./photos folder. Put the original photos in ./photos to re-process them.');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readdirSync(SRC).filter((f) => /\.jpe?g$/i.test(f) && !manifest.exclude.includes(f)).sort();
const images = {};
for (const file of files) {
  const entry = manifest.photos[file];
  if (!entry && !PAIR_RE.test(file)) {
    console.warn(`skip ${file}: not listed in src/content/photos.json`);
    continue;
  }
  images[file] = await processOne(file, entry?.crop);
  const lowRes = images[file].sourceWidth < 1500 ? '  (low-res source: keep it small)' : '';
  console.log(`ok   ${file} -> ${images[file].width}x${images[file].height}${lowRes}`);
}

// Real before/after pairs: drop NN-before.jpg + NN-after.jpg into ./photos and they replace the hero looks.
const pairs = [...new Set(files.map((f) => f.match(PAIR_RE)?.[1]).filter(Boolean))]
  .map((id) => ({ id, before: files.find((f) => new RegExp(`^${id}-before\\.jpe?g$`, 'i').test(f)), after: files.find((f) => new RegExp(`^${id}-after\\.jpe?g$`, 'i').test(f)) }))
  .filter((p) => p.before && p.after);

// Remove exports whose source is gone, so a deleted photo can't linger on the site.
for (const f of fs.readdirSync(OUT)) if (!images[f]) fs.rmSync(path.join(OUT, f));

fs.writeFileSync(path.join(ROOT, 'src/content/photos.generated.json'), JSON.stringify({ images, pairs }, null, 2) + '\n');
console.log(`\n${Object.keys(images).length} photos, ${pairs.length} before/after pairs`);
