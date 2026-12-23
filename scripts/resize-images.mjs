// Creates the resized project images that next/image requests through
// src/lib/image-loader.ts. Static hosting has no image optimizer.
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = "public/images/projects";
const output = "public/images/generated";
const widths = JSON.parse(await readFile("src/lib/image-widths.json", "utf8"));

await mkdir(output, { recursive: true });

const files = (await readdir(source)).filter((file) => file.endsWith(".webp"));
await Promise.all(
  files.flatMap((file) =>
    widths.map((width) =>
      sharp(path.join(source, file))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(
          path.join(output, `${path.basename(file, ".webp")}-${width}.webp`),
        ),
    ),
  ),
);
console.log(`Resized ${files.length} project images`);
