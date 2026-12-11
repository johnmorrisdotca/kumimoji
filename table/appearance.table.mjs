import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { lay, PLAYING, serve, SMALL } from "./table.mjs";

const views = [
  {
    name: "table",
    url: `/${SMALL}`,
    ready: PLAYING,
    prepare: async (page) => {
      await lay(page, 0, 0, 0);
      await lay(page, 1, 0, 1);
      await lay(page, 0, 0, 2);
      await page.mouse.move(0, 0);
    },
  },
  { name: "builder", url: "/builder.html?lang=en", ready: '#bld-stage [data-state="playing"]' },
  { name: "docs", url: "/docs/", ready: "main h1" },
  { name: "embed", url: "/embed/?hand=3&level=hard&seed=44&lang=en", ready: 'kumimoji-table [data-state="playing"]' },
];

test.use({ colorScheme: "light" });

for (const { name, url, ready, prepare } of views) {
  test(`${name} meets the automated WCAG A and AA checks`, async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith("chromium"), "axe runs on the phone and desktop Chromium projects");
    await serve(page);
    await page.goto(url);
    await expect(page.locator(ready)).toBeVisible();
    await prepare?.(page);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    const problems = violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    }));
    expect(problems).toEqual([]);
  });

  if (name === "embed") continue;
  test(`${name} matches its desktop screenshot`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
      "screenshots use the Linux x64 Chromium image from CI",
    );
    await page.clock.setFixedTime(new Date("2026-10-01T12:00:00Z"));
    await serve(page);
    await page.goto(url);
    await expect(page.locator(ready)).toBeVisible();
    await prepare?.(page);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}
