import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rmdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = "public/stores";
const out = "public/work";
const archive = "assets/work-src";

const map = {
  "ChatGPT Image Nov 28, 2026, 04_09_36 AM-1.png": "irini",
  "ChatGPT Image Nov 28, 2026, 04_09_43 AM-3.png": "styrkr",
  "ChatGPT Image Nov 28, 2026, 04_09_45 AM-5.png": "aqryl",
  "ChatGPT Image Nov 28, 2026, 04_09_46 AM-6.png": "craftad",
  "ChatGPT Image Nov 28, 2026, 04_10_01 AM-7.png": "funkfirm",
  "Galilee Travel Portfolio Showcase-1.png": "galilee",
  "Optik am Stauffacher Editorial Showcase-2.png": "stauffacher",
};

await mkdir(out, { recursive: true });
await mkdir(archive, { recursive: true });

for (const [file, slug] of Object.entries(map)) {
  const from = path.join(src, file);
  if (!existsSync(from)) {
    console.log("skip (missing)", file);
    continue;
  }
  const target = path.join(out, `${slug}.webp`);
  await sharp(from).resize({ width: 1448, withoutEnlargement: true }).webp({ quality: 82, effort: 6 }).toFile(target);
  const [a, b] = await Promise.all([stat(from), stat(target)]);
  console.log(`${slug}.webp  ${(a.size / 1024).toFixed(0)} KB -> ${(b.size / 1024).toFixed(0)} KB`);
  await rename(from, path.join(archive, `${slug}.png`));
}

if (existsSync(src) && (await readdir(src)).length === 0) await rmdir(src);
