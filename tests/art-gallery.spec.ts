import { expect, test } from "@playwright/test";

test("overview medium links open that medium's gallery", async ({ page }) => {
  await page.goto("/art");
  await page
    .getByRole("navigation", { name: "Art mediums" })
    .getByRole("link", { name: "Photographs" })
    .click();
  await expect(page).toHaveURL(/\/art\/photographs$/);
});

test("overview slideshow advances and can be paused", async ({ page }) => {
  await page.goto("/art");
  const section = page.getByRole("region", { name: "Fine art slideshow" });
  await section.scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: /slideshow/ })).toHaveCount(1);
  const active = section.locator('img[data-active="true"]');
  const first = await active.getAttribute("src");
  await expect(active).not.toHaveAttribute("src", first!, { timeout: 8000 });

  await section.getByRole("button", { name: /Pause/ }).click();
  const paused = await active.getAttribute("src");
  await page.waitForTimeout(5500);
  await expect(active).toHaveAttribute("src", paused!);
});

test("slideshow starts paused with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/art");
  await expect(
    page.getByRole("region", { name: "Fine art slideshow" }).getByRole("button", { name: /Play/ })
  ).toBeVisible();
});

for (const width of [375, 731, 768, 1440]) {
  test(`gallery layout and controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/art/gouache");
    const main = page.getByTestId("gallery-main");
    const strip = page.getByTestId("gallery-carousel");
    const grid = page.getByTestId("gallery-thumbnails");
    const [m, s, g] = await Promise.all([main.boundingBox(), strip.boundingBox(), grid.boundingBox()]);

    expect(s!.y).toBeGreaterThanOrEqual(m!.y + m!.height);
    if (width >= 640) expect(g!.x).toBeGreaterThanOrEqual(m!.x + m!.width);
    else expect(g!.y).toBeGreaterThan(s!.y);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);

    const image = main.locator("img");
    const first = await image.getAttribute("src");
    await page.getByRole("button", { name: "Next image" }).click();
    await expect(image).not.toHaveAttribute("src", first!);
    const second = await image.getAttribute("src");
    await grid.getByRole("link").nth(5).click();
    await expect(image).not.toHaveAttribute("src", second!);
    await expect(page).toHaveURL(/\/art\/gouache$/);

    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/gallery-${width}.png` });
    await page.goto("/art");
    await page.getByRole("region", { name: "Fine art slideshow" }).scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/overview-${width}.png`, fullPage: false });
  });
}
