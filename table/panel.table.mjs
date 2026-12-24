import { expect, test } from "@playwright/test";

import { frameHeight } from "../demo/snippets.js";
import { open, serve } from "./table.mjs";

test("the embed panel follows the game set up on the page, and writes its code", async ({ page }) => {
  const errors = await open(page);
  const code = page.locator('[data-testid="embed-panel"] pre').first();
  await expect(code).toContainText('language="english" hand="3" level="hard"');
  await page.locator('.setup [data-set="hand=11"]').click();
  await expect(code).toContainText('hand="11"');
  await page.locator('[data-testid="embed-level"] button[data-value="easy"]').click();
  await expect(code).toContainText('level="easy"');
  await page.locator('[data-testid="embed-size"] button[data-value="320"]').click();
  await expect(code).toContainText('width="320"');
  expect(errors).toEqual([]);
});

for (const width of [320, 480, 640]) {
  for (const lang of ["en", "ja"]) {
    test(`a frame ${width} wide holds the whole table and the credit, in ${lang}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desk", "The frame has the size the code gives it, not the window's.");
      const errors = await serve(page);
      await page.setViewportSize({ width, height: frameHeight(width) });
      for (const language of ["english", "japanese"]) {
        await page.goto(`/embed/?language=${language}&hand=11&level=easy&length=full&width=${width}&lang=${lang}&keep=false`);
        await expect(page.locator('[data-testid="km-root"][data-state="playing"]')).toBeVisible({ timeout: 30000 });
        await expect(page.locator("kazoku-page-credits")).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        const size = await page.evaluate(() => ({
          table: document.querySelector("kumimoji-table").scrollHeight,
          credit: document.querySelector("kazoku-page-credits").getBoundingClientRect().height,
          width: document.documentElement.scrollWidth,
        }));
        expect(size.table + size.credit + 8, language).toBeLessThanOrEqual(frameHeight(width));
        expect(size.width, language).toBeLessThanOrEqual(width);
      }
      expect(errors).toEqual([]);
    });
  }
}
