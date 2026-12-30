import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const FOLDER_MAP: Record<string, string> = {
  "Abstract Assemblage": "abstract-assemblage",
  "Digital Collage": "digital-collages",
  "Digital Portraits": "digital-paintings",
  Gouache: "gouache",
  Oil: "oil-paintings",
  Photography: "photographs",
};

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|tiff?|gif)$/i;
const MAX_DIMENSION = 1400;
const QUALITY = 80;
const CONCURRENCY = 6;

function slugify(filename: string): string {
  return filename
    .replace(IMAGE_EXT, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "work";
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile() && IMAGE_EXT.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

interface Job {
  src: string;
  dest: string;
  medium: string;
}

async function main() {
  const srcRoot = path.join(process.cwd(), "art");
  const outRoot = path.join(process.cwd(), "public", "art");

  const jobs: Job[] = [];

  for (const [folder, medium] of Object.entries(FOLDER_MAP)) {
    const srcDir = path.join(srcRoot, folder);
    const outDir = path.join(outRoot, medium);
    fs.mkdirSync(outDir, { recursive: true });

    const files = walkFiles(srcDir);
    const usedSlugs = new Set<string>();

    for (const src of files) {
      let base = slugify(path.basename(src));
      let candidate = base;
      let n = 2;
      while (usedSlugs.has(candidate)) {
        candidate = `${base}-${n}`;
        n += 1;
      }
      usedSlugs.add(candidate);
      jobs.push({
        src,
        dest: path.join(outDir, `${candidate}.webp`),
        medium,
      });
    }
  }

  console.log(`Found ${jobs.length} image files to optimize...`);

  let done = 0;
  let skipped = 0;
  let failed = 0;
  let totalBytes = 0;

  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) {
      const idx = cursor++;
      const job = jobs[idx];
      try {
        if (fs.existsSync(job.dest)) {
          totalBytes += fs.statSync(job.dest).size;
          skipped += 1;
        } else {
          const info = await sharp(job.src)
            .rotate()
            .resize({
              width: MAX_DIMENSION,
              height: MAX_DIMENSION,
              fit: "inside",
              withoutEnlargement: true,
            })
            .webp({ quality: QUALITY })
            .toFile(job.dest);
          totalBytes += info.size;
        }
        done += 1;
        if (done % 100 === 0 || done === jobs.length) {
          console.log(
            `Progress: ${done}/${jobs.length} (${(totalBytes / 1024 / 1024).toFixed(1)} MB)`
          );
        }
      } catch (err) {
        failed += 1;
        console.warn(
          `SKIP ${path.basename(job.src)}: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  console.log(
    `DONE: ${done} ok (${skipped} cached), ${failed} failed, total ${(totalBytes / 1024 / 1024).toFixed(1)} MB`
  );
}

void main();
