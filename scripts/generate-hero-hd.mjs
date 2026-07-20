import sharp from "sharp";
import { existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const images = join(root, "public", "images");

/** Prefer largest available source for 4K upscale */
const sources = [
  join(images, "therapy-room-user-hd.backup.png"),
  join(images, "therapy-room-hd.png"),
  join(images, "therapy-room-user.png"),
];

const input = sources.find((p) => existsSync(p));
if (!input) {
  console.error("No source image found.");
  process.exit(1);
}

/** 4K UHD width (3840px) */
const TARGET_WIDTH = 3840;

const pipeline = sharp(input)
  .resize(TARGET_WIDTH, null, {
    fit: "inside",
    withoutEnlargement: false,
    kernel: sharp.kernel.lanczos3,
  })
  .sharpen({ sigma: 0.45, m1: 0.45, m2: 0.3 });

await pipeline
  .clone()
  .jpeg({ quality: 95, mozjpeg: true, chromaSubsampling: "4:4:4" })
  .toFile(join(images, "therapy-room-user-hd.jpg"));

await pipeline
  .clone()
  .webp({ quality: 95, effort: 6, smartSubsample: false })
  .toFile(join(images, "therapy-room-user-hd.webp"));

const meta = await sharp(join(images, "therapy-room-user-hd.jpg")).metadata();
console.log(`Generated 4K hero from ${input}`);
console.log(`  → ${meta.width}×${meta.height} (jpg + webp @ q95)`);
