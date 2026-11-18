// Privacy guard: Lexus works from home, so no served image may carry EXIF (GPS, camera, dates),
// XMP or IPTC metadata. Exits non-zero if any file does.
// Usage: node scripts/check-photo-metadata.mjs [files...]   (default: public/photos/*)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DEFAULT_DIR = path.join(ROOT, 'public', 'photos');
const MEDIA_DIR = path.join(ROOT, 'public', 'media');
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const photoFiles = fs.readdirSync(DEFAULT_DIR).map((f) => path.join(DEFAULT_DIR, f));
// Video posters and other site images are checked too.
const mediaFiles = fs.existsSync(MEDIA_DIR) ? fs.readdirSync(MEDIA_DIR).filter((f) => IMAGE.test(f)).map((f) => path.join(MEDIA_DIR, f)) : [];
const files = process.argv.length > 2 ? process.argv.slice(2) : [...photoFiles, ...mediaFiles];

// Zero files means the images are missing (e.g. excluded from the upload), which is its own failure.
if (process.argv.length <= 2 && photoFiles.length === 0) {
  console.error(`No images found in ${DEFAULT_DIR}. The site would ship without photos.`);
  process.exit(1);
}

let leaks = 0;
for (const file of files) {
  const meta = await sharp(fs.readFileSync(file)).metadata();
  const found = [];
  if (meta.exif?.length) found.push('EXIF (may include GPS)');
  if (meta.xmp?.length) found.push('XMP');
  if (meta.iptc?.length) found.push('IPTC');
  const name = path.basename(file);
  if (found.length) {
    leaks++;
    console.log(`LEAK ${name}: ${found.join(', ')}`);
  } else if (process.env.VERBOSE) {
    console.log(`ok   ${name} (${meta.format}${meta.icc ? ', color profile only' : ''})`);
  }
}

if (leaks) {
  console.error(`\n${leaks} file(s) carry metadata. Do not deploy.`);
  process.exit(1);
}
console.log(`metadata check: ${files.length} file(s) clean (no EXIF, GPS, XMP or IPTC)`);
