/**
 * Route-sync pre-launch check (Build Plan §21, Dec 25–27 updates).
 *
 * Verifies that sitemap.xml, llms.txt, and robots.txt — all generated from the
 * single route source in src/lib/routes.ts — never drift apart:
 *   • every public route appears in sitemap.xml and llms.txt
 *   • disallowed paths (/trap, /admin*) appear in neither, and robots.txt disallows them
 *   • the server-rendered homepage footer links to /for-ai, /llms.txt, /resume.json, /sitemap.xml
 *   • every sitemap route has prerendered HTML and carries no `noindex`
 *
 * Usage: npm run build && npm run check:sync
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DISALLOWED_PATHS, getAllPublicRoutes } from "../src/lib/routes";
import { SITE } from "../src/lib/site";

const BUILD_DIR = join(process.cwd(), ".next", "server", "app");

function readBuildFile(name: string): string {
  const path = join(BUILD_DIR, name);
  if (!existsSync(path)) {
    console.error(`✗ Missing build output ${name} (run \`npm run build\` first)`);
    process.exit(1);
  }
  return readFileSync(path, "utf8");
}

function htmlFileForPath(path: string): string {
  return path === "/" ? "index.html" : `${path.slice(1)}.html`;
}

const errors: string[] = [];
const fail = (message: string) => errors.push(message);

const routes = getAllPublicRoutes();
const sitemap = readBuildFile("sitemap.xml.body");
const llms = readBuildFile("llms.txt.body");
const robots = readBuildFile("robots.txt.body");
const homeHtml = readBuildFile("index.html");

// 1. Every public route is in the sitemap, in llms.txt, and has prerendered HTML.
for (const route of routes) {
  const url = `${SITE.url}${route.path === "/" ? "" : route.path}`;
  if (!sitemap.includes(`<loc>${url}</loc>`)) {
    fail(`${route.path} is missing from sitemap.xml`);
  }
  if (!llms.includes(url)) {
    fail(`${route.path} is missing from llms.txt`);
  }

  const htmlPath = join(BUILD_DIR, htmlFileForPath(route.path));
  if (!existsSync(htmlPath)) {
    fail(`${route.path} has no prerendered HTML (expected ${htmlFileForPath(route.path)})`);
  } else if (/noindex/i.test(readFileSync(htmlPath, "utf8"))) {
    fail(`${route.path} prerendered HTML contains "noindex" (production must be indexable)`);
  }
}

// 2. Disallowed paths are in neither the sitemap nor llms.txt, and robots.txt disallows them.
for (const path of DISALLOWED_PATHS) {
  if (sitemap.includes(`${SITE.url}${path}`)) {
    fail(`${path} must not appear in sitemap.xml`);
  }
  if (llms.includes(`${SITE.url}${path}`)) {
    fail(`${path} must not appear in llms.txt`);
  }
  if (!robots.includes(`Disallow: ${path}`)) {
    fail(`robots.txt is missing "Disallow: ${path}"`);
  }
}
if (!/^Allow: \/$/m.test(robots)) {
  fail('robots.txt is missing "Allow: /"');
}

// 3. Homepage footer discovery links (server-rendered on every page).
for (const href of ["/for-ai", "/llms.txt", "/resume.json", "/sitemap.xml"]) {
  if (!homeHtml.includes(`href="${href}"`)) {
    fail(`Homepage footer is missing a link to ${href}`);
  }
}

if (errors.length > 0) {
  console.error("Route-sync check failed:");
  for (const error of errors) {
    console.error(`  ✗ ${error}`);
  }
  process.exit(1);
}

console.log(
  `Route-sync check passed: ${routes.length} public routes in sync across sitemap.xml, llms.txt, robots.txt, and the homepage footer.`
);
