// Regenerates the hero photos in src/assets/hero from full-size originals.
//
//   npm install --no-save sharp
//   node scripts/hero-images.js src/assets/hero path/to/car1.jpeg ...
//
// Writes <name>-<width>.avif and .webp for each width, and prints each image's
// tiny blurred-preview placeholder as a data URL: paste it into the matching
// entry in src/utils/heroImages.js.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { HERO_IMAGE_WIDTHS } from "../src/utils/heroImageWidths.js";

const PLACEHOLDER_WIDTH = 24;
const AVIF = { quality: 50, effort: 6 };
const WEBP = { quality: 72 };
const PLACEHOLDER_WEBP = { quality: 40 };

const [outDir, ...inputs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

for (const input of inputs) {
  const name = path.basename(input, path.extname(input));
  const source = sharp(input).rotate(); // honour EXIF orientation
  for (const width of HERO_IMAGE_WIDTHS) {
    const resized = source.clone().resize({ width, withoutEnlargement: true });
    await resized.clone().avif(AVIF).toFile(`${outDir}/${name}-${width}.avif`);
    await resized.clone().webp(WEBP).toFile(`${outDir}/${name}-${width}.webp`);
  }
  const placeholder = await source
    .clone()
    .resize({ width: PLACEHOLDER_WIDTH })
    .webp(PLACEHOLDER_WEBP)
    .toBuffer();
  console.info(
    `${name}: data:image/webp;base64,${placeholder.toString("base64")}`,
  );
}
