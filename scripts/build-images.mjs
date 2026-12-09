// Writes WebP copies of the selected originals into public/images/<name>-<width>.webp.
// Originals in docs/source-audit stay untouched.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { IMAGES } from './image-list.mjs';

const SRC = 'docs/source-audit/original-assets/images';
const OUT = 'public/images';
const WIDTHS = [800, 1600, 2400];
// Only the full-screen hero frames need 2400px; everything else is capped at 1920px.
const maxWidth = (name) => (name.startsWith('hero-') ? 2400 : 1920);
fs.mkdirSync(OUT, { recursive: true });

const meta = {};
for (const [name, rel] of Object.entries(IMAGES)) {
  const src = path.join(SRC, rel);
  const img = sharp(src).rotate();
  const { width, height } = await img.metadata();
  const isLogo = name.startsWith('logo') || name.startsWith('ya-');
  // Standard widths below the source width, plus the source width itself (capped at 2400).
  const cap = Math.min(width, maxWidth(name));
  // Logos are shown small, so they also get a 256px copy next to the original.
  const widths = isLogo ? [...(width > 256 ? [256] : []), width] : [...WIDTHS.filter((w) => w < cap), cap];
  const done = [];
  for (const w of [...new Set(widths)].sort((a, b) => a - b)) {
    const file = path.join(OUT, `${name}-${w}.webp`);
    if (!fs.existsSync(file)) {
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true })
        .webp({ quality: isLogo ? 90 : 76, alphaQuality: 100, effort: 6 }).toFile(file);
    }
    done.push(w);
  }
  meta[name] = { w: width, h: height, sizes: done };
}
fs.writeFileSync('src/data/image-meta.json', JSON.stringify(meta, null, 1));
console.log('images:', Object.keys(meta).length);
