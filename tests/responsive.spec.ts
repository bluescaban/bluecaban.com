import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "tablet-768", width: 768, height: 1024 },
];

const ROUTES = [
  "/",
  "/about",
  "/resume",
  "/contact",
  "/art",
  "/art/gouache",
  "/work/trellis-partner-hub",
  "/work/signal-ui",
  "/work/kotoflow",
  "/work/zettle",
];

for (const vp of VIEWPORTS) {
  test.describe(`Responsive check @ ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const route of ROUTES) {
      test(`no horizontal overflow on ${route}`, async ({ page }) => {
        await page.goto(route, { waitUntil: "networkidle" });
        const metrics = await page.evaluate(() => {
          const docEl = document.documentElement;
          const header = document.querySelector("header");
          return {
            scrollWidth: docEl.scrollWidth,
            clientWidth: docEl.clientWidth,
            overflowPx: docEl.scrollWidth - docEl.clientWidth,
            headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
          };
        });
        expect(
          metrics.overflowPx,
          `${route} @ ${vp.name}: horizontal overflow ${metrics.overflowPx}px (scrollWidth=${metrics.scrollWidth}, clientWidth=${metrics.clientWidth}, headerH=${metrics.headerHeight})`
        ).toBeLessThanOrEqual(1);
      });
    }
  });
}
