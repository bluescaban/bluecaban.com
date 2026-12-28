/**
 * Pre-launch no-JS word-count check (Build Plan §21, Dec 26–27 updates).
 *
 * Reads the prerendered HTML from `next build` output and fails if any page
 * returns near-zero visible text — the classic symptom of client-only content
 * that AI crawlers and search bots cannot read.
 *
 * Usage: npm run build && npm run check:nojs
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CASE_STUDIES } from "../src/lib/work-data";

const BUILD_DIR = join(process.cwd(), ".next", "server", "app");

function visibleWordCount(html: string): number {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#x27;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
  return text.split(/\s+/).filter(Boolean).length;
}

interface Target {
  label: string;
  file: string;
  minWords: number;
}

const targets: Target[] = [
  { label: "/", file: "index.html", minWords: 150 },
  ...CASE_STUDIES.map((cs) => ({
    label: `/work/${cs.slug}`,
    file: join("work", `${cs.slug}.html`),
    minWords: 100,
  })),
];

let failures = 0;

for (const target of targets) {
  const path = join(BUILD_DIR, target.file);
  if (!existsSync(path)) {
    console.error(`✗ ${target.label}: missing build output ${target.file} (run \`npm run build\` first)`);
    failures += 1;
    continue;
  }

  const words = visibleWordCount(readFileSync(path, "utf8"));
  if (words < target.minWords) {
    console.error(
      `✗ ${target.label}: only ${words} visible words in server HTML (minimum ${target.minWords}) — possible client-only content`
    );
    failures += 1;
  } else {
    console.log(`✓ ${target.label}: ${words} visible words`);
  }
}

if (failures > 0) {
  console.error(`\nNo-JS check failed with ${failures} problem(s).`);
  process.exit(1);
}

console.log(`\nNo-JS HTML check passed for ${targets.length} pages.`);
