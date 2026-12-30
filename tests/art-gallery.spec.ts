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

for (const width of [375, 731, 768, 1440, 2560]) {
  test(`gallery layout and controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 2560 ? 1300 : 900 });
    await page.goto("/art/gouache");
    const main = page.getByTestId("gallery-main");
    const strip = page.getByTestId("gallery-carousel");
    const grid = page.getByTestId("gallery-thumbnails");
    const phone = width < 640;
    await expect(strip).toBeVisible({ visible: phone });
    await expect(grid).toBeVisible({ visible: !phone });
    const m = (await main.boundingBox())!;
    if (phone) expect((await strip.boundingBox())!.y).toBeGreaterThanOrEqual(m.y + m.height);
    else expect((await grid.boundingBox())!.x).toBeGreaterThanOrEqual(m.x + m.width);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);

    const image = main.locator("img");
    const first = await image.getAttribute("src");
    if (phone) {
      await page.getByRole("button", { name: "Next image" }).click();
      await expect(image).not.toHaveAttribute("src", first!);
      const second = await image.getAttribute("src");
      await strip.getByRole("button").nth(2).click();
      await expect(image).not.toHaveAttribute("src", second!);
    } else {
      await grid.getByRole("link").nth(5).click();
      await expect(image).not.toHaveAttribute("src", first!);
    }
    await expect(page).toHaveURL(/\/art\/gouache$/);

    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/gallery-${width}.png` });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/home-${width}.png` });
    await page.goto("/art");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/overview-${width}.png`, fullPage: false });
  });
}
