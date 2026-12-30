import { expect, test } from "@playwright/test";
import { CASE_STUDIES } from "../src/lib/work-data";

const PAGES = ["/", "/resume", "/art", "/art/gouache", "/llms.txt", "/llms-full.txt", "/resume.json"].concat(
  CASE_STUDIES.map((cs) => `/work/${cs.slug}`)
);

test("no placeholder text on public pages", async ({ request }) => {
  for (const path of PAGES) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/\[TODO|summary pending|In the works|5 Mediums/i);
  }
});

test("resume page offers working PDF and DOCX downloads", async ({ page, request }) => {
  await page.goto("/resume");
  for (const [name, magic] of [["Download PDF", "%PDF"], ["Download DOCX", "PK"]]) {
    const href = await page.getByRole("link", { name }).getAttribute("href");
    const res = await request.get(href!);
    expect(res.status(), name).toBe(200);
    expect((await res.body()).subarray(0, magic.length).toString(), name).toBe(magic);
  }
});

test("shared links have a title, preview image and favicon", async ({ page, request }) => {
  for (const path of ["/", "/about", "/resume", "/art", "/art/gouache", "/work/trellis-partner-hub", "/work/tarot"]) {
    await page.goto(path);
    const meta = (p: string) => page.locator(`meta[property="${p}"]`).first().getAttribute("content");
    expect(await meta("og:title"), path).toBe(await page.title());
    const image = new URL((await meta("og:image"))!);
    const res = await request.get(image.pathname + image.search);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toBe("image/png");
  }
  expect((await request.get("/favicon.ico")).status()).toBe(200);
});

test("homepage leads with Trellis and its image loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main h2").first()).toHaveText("Trellis Partner Hub");
  const image = page.getByRole("img", { name: /Trellis Partner Hub/ });
  await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

for (const width of [390, 1440]) {
  test(`gouache loads thumbnails as you scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/art/gouache", { waitUntil: "networkidle" });
    const panel = page.getByTestId(width < 640 ? "gallery-carousel" : "gallery-thumbnails");
    const before = await panel.locator("img").count();
    expect(before).toBeGreaterThan(3);
    expect(before).toBeLessThan(80);
    await panel.evaluate((el) => el.scrollTo(el.scrollWidth, el.scrollHeight));
    await expect(panel.locator(":scope > *").last().locator("img")).toBeVisible();
  });
}
