import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page) {
  await page.route("http://kumimoji.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
}
test("the shared builder covers table options and every host format", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("http://kumimoji.test/builder.html?lang=ja");
  await expect(page.locator("#bld-stage [data-hand]")).toHaveCount(7);
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  await page.locator('#bld-makers [data-maker="table"]').click();
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("locale, palette, keep and controls preserve the same native game", async ({ page }) => {
  await serve(page);
  await page.goto("http://kumimoji.test/embed/?language=english&hand=3&level=hard&seed=44&size=small");
  const table = page.locator("kumimoji-table");
  await expect(table.locator("[data-hand]")).toHaveCount(3);
  const result = await table.evaluate(async (element) => {
    await element.table.ready;
    const handle = element.table;
    const play = handle.play();
    element.options = { onChange: () => undefined };
    element.theme = "dark";
    element.lang = "ja";
    element.keep = true;
    element.controls = false;
    await Promise.resolve();
    return {
      same: element.table === handle,
      play: element.table.play() === play,
      set: typeof element.table.set,
      locale: element.querySelector('[data-testid="km-status"]').textContent,
      keep: element.querySelector('[data-testid="km-keep"]') !== null,
      hidden: element.querySelector('[data-testid="km-controls"]').hidden,
    };
  });
  expect(result).toMatchObject({ same: true, play: true, set: "function", keep: true });
  expect(result.locale).toContain("袋の残り");
  await expect(table.locator('[data-testid="km-controls"]')).not.toBeVisible();
});
for (const language of ["english", "japanese"])
  test(`${language} UTC daily deals repeat without storing progress`, async ({ page }) => {
    await serve(page);
    await page.goto(`http://kumimoji.test/embed/?language=${language}&daily=2026-10-09&hand=3&level=hard&size=small`);
    const table = page.locator("kumimoji-table");
    await expect(table.locator("[data-hand]")).toHaveCount(3);
    const deal = await table.evaluate((element) => element.saved.deal);
    expect(deal.seed).toBe(20261009);
    await page.reload();
    await expect(table.locator("[data-hand]")).toHaveCount(3);
    expect(await table.evaluate((element) => element.saved.deal)).toEqual(deal);
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
  });
test("native saved state restores and change events keep their shape across a shadow root", async ({ page }) => {
  await serve(page);
  await page.goto("http://kumimoji.test/embed/?hand=3&level=hard&seed=44");
  await expect(page.locator("[data-hand]")).toHaveCount(3);
  const result = await page.evaluate(async () => {
    const { defineTable } = await import("../dist/element.js");
    defineTable("article-crossword");
    defineTable("article-crossword");
    const saved = document.querySelector("kumimoji-table").saved;
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const table = document.createElement("article-crossword");
    table.options = { saved, keep: false };
    table.size = "small";
    shadow.append(table);
    await table.table.ready;
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "kumimoji-change",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    await table.setGame(saved);
    return { event: await heard, play: table.saved.play, expected: saved.play };
  });
  expect(result.event).toMatchObject({ composed: true, bubbles: true, detail: { saved: { deal: { seed: 44 } } } });
  expect(result.play).toEqual(result.expected);
});
test("load failures are visible and reported without unhandled page errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.route("**/words.en.data.js", (route) => route.abort());
  await page.goto("http://kumimoji.test/embed/?language=english&lang=ja&seed=44");
  await expect(page.locator('[data-testid="km-status"]')).toHaveText(
    "単語の一覧を読み込めませんでした。もう一度お試しください。",
  );
  expect(errors).toEqual([]);
});
test("copied iframe forwards native JSON detail, fits a phone and ignores bad fields", async ({ page }) => {
  await serve(page);
  await page.goto("http://kumimoji.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage [data-hand]")).toHaveCount(7);
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())
    .replaceAll("https://johnmorrisdotca.github.io/kumimoji/", "http://kumimoji.test/")
    .replace('loading="lazy"', "");
  await page.route("http://article.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("http://article.test/");
  await expect(page.frameLocator("iframe").locator("[data-hand]")).toHaveCount(7);
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "kumimoji-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().includes("kumimoji.test/embed/"));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto(
    "http://kumimoji.test/embed/?hand=5&seed=-1&daily=2026-02-30&language=bad&width=Infinity&label=%3Cimg%3E",
  );
  await expect(page.locator("[data-hand]")).toHaveCount(7);
  await expect(page.locator("kumimoji-table")).toHaveAttribute("aria-label", "<img>");
  for (const name of ["hand", "seed", "daily", "language", "width"])
    await expect(page.locator("kumimoji-table")).not.toHaveAttribute(name, /.*/);
});

test("the cloth attribute lays the felt in each of the five and keeps the game; taking it off gives the green back", async ({
  page,
}) => {
  await serve(page);
  await page.goto("http://kumimoji.test/embed/?seed=42&cloth=blue");
  const table = page.locator("kumimoji-table");
  await expect(table).toHaveAttribute("cloth", "blue");
  await expect(table.locator(".km-board")).toBeVisible();
  const felt = () =>
    table.evaluate((el) => getComputedStyle(el.querySelector(".km-root")).getPropertyValue("--km-felt").trim());
  expect(await felt()).toBe("#2865a6");
  const hand = () => table.locator(".km-hand").textContent();
  const held = await hand();
  for (const [name, colour] of [
    ["green", "#2f5d4a"],
    ["red", "#a3342e"],
    ["black", "#2f3236"],
    ["wood", "#e2ba7a"],
  ]) {
    await table.evaluate((el, value) => el.setAttribute("cloth", value), name);
    await expect.poll(felt).toBe(colour);
  }
  expect(await hand()).toBe(held);
  await table.evaluate((el) => el.removeAttribute("cloth"));
  await expect.poll(felt).not.toBe("#e2ba7a");
  await page.goto("http://kumimoji.test/embed/?cloth=plaid");
  await expect(page.locator("kumimoji-table")).not.toHaveAttribute("cloth", /./);
});
