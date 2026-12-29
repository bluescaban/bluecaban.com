import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/resume", name: "resume" },
  { path: "/contact", name: "contact" },
  { path: "/for-ai", name: "for-ai" },
  { path: "/art", name: "art overview" },
  { path: "/art/photographs", name: "art medium" },
  { path: "/work/trellis-partner-hub", name: "trellis case study + demo" },
  { path: "/work/portfolio-ai-evals", name: "portfolio ai evals + scorecard" },
  { path: "/work/signal-ui", name: "signal ui playground" },
  { path: "/work/kotoflow", name: "kotoflow demo" },
  { path: "/work/zettle", name: "zettle demo" },
];

test.describe("WCAG 2.2 AA axe-core audit", () => {
  for (const page of PAGES) {
    test(`0 critical/serious violations — ${page.name} (${page.path})`, async ({
      page: browserPage,
    }) => {
      await browserPage.goto(page.path, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page: browserPage })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const blocking = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      const summary = blocking
        .map(
          (v) =>
            `${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`
        )
        .join("\n");
      expect(blocking, `${page.path} blocking violations:\n${summary}`).toHaveLength(0);
    });
  }
});
