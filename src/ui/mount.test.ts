// @vitest-environment jsdom
import { within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { kumimojiFromJSON, kumimojiToJSON } from "../export.ts";
import { encodeGrid } from "../grid.ts";
import { KUMIMOJI_STRINGS } from "../strings.ts";
import { mountKumimoji } from "../ui.ts";

const host = document.createElement("div");

afterEach(() => {
  host.remove();
  vi.restoreAllMocks();
});

it("plays a seeded game to its end and restores the finished save with its clock stopped", async () => {
  document.body.append(host);
  const user = userEvent.setup();
  const view = within(host);
  const finish = vi.fn();
  const table = mountKumimoji(host, { seed: 44, hand: 3, level: "hard", onFinish: finish });
  try {
    await table.ready;
    const lay = async (letter: string, column: number) => {
      await user.click(within(view.getByTestId("km-hand")).getByRole("button", { name: letter }));
      const square = view.getByTestId("km-board").querySelector<HTMLElement>(`[data-square="0,${column}"]`);
      expect(square).not.toBeNull();
      await user.click(square!);
    };

    expect((view.getByTestId("km-draw") as HTMLButtonElement).disabled).toBe(true);
    await lay("n", 0);
    await lay("o", 1);
    await lay("w", 2);
    expect(encodeGrid(table.play()!.tiles)).toBe("now");
    expect(view.getByTestId("km-hand").textContent).toBe(KUMIMOJI_STRINGS.en.noTiles);
    await user.click(view.getByTestId("km-draw"));
    await lay("s", -1);
    await user.click(view.getByTestId("km-draw"));
    await lay("y", 3);
    expect(encodeGrid(table.play()!.tiles)).toBe("snowy");
    expect(view.getByTestId("km-status").textContent).toMatch(/^Finished in /);
    expect(finish).toHaveBeenCalledTimes(1);

    const saved = (await kumimojiFromJSON(kumimojiToJSON(table.saved()!)))!;
    expect(saved.deal.seed).toBe(44);
    await table.newGame({ seed: 2026, hand: 7 });
    expect(table.play()?.hand).toHaveLength(7);
    await table.setGame(saved);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 60_000);
    expect(encodeGrid(table.play()!.tiles)).toBe("snowy");
    expect(table.saved()?.elapsedMs).toBe(saved.elapsedMs);
    expect(finish).toHaveBeenCalledTimes(1);
  } finally {
    table.destroy();
  }
  expect(host.childElementCount).toBe(0);
});

it("lets the player cancel a held tile and change presentation without losing progress", async () => {
  document.body.append(host);
  const user = userEvent.setup();
  const view = within(host);
  const table = mountKumimoji(host, { seed: 44, hand: 3, level: "hard", theme: { "--km-felt": "#23405a" } });
  try {
    await table.ready;
    const hand = within(view.getByTestId("km-hand"));
    await user.click(hand.getByRole("button", { name: "n" }));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(hand.getByRole("button", { name: "w" }));
    await user.keyboard("{Escape}");
    const centre = view.getByTestId("km-board").querySelector<HTMLElement>('[data-square="0,0"]')!;
    await user.click(centre);
    expect(table.play()?.tiles.size).toBe(0);
    await user.click(hand.getByRole("button", { name: "o" }));
    await user.click(view.getByTestId("km-board").querySelector<HTMLElement>('[data-square="0,0"]')!);
    const before = table.play();

    table.set({ locale: "ja", controls: false, keep: false, theme: {}, cloth: "blue" });
    expect(table.play()).toBe(before);
    expect(view.getByTestId("km-root").dataset.cloth).toBe("blue");
    expect(view.getByTestId("km-root").style.getPropertyValue("--km-felt")).not.toBe("#23405a");
    expect(view.getByTestId("km-controls").hidden).toBe(true);
    expect(view.queryByTestId("km-keep")).toBeNull();
    expect(view.getByTestId("km-status").textContent).toContain("袋の残り");
    table.set({ controls: true, keep: true });
    table.setLocale("en", { sort: "Sort tiles" });
    expect(view.getByRole("button", { name: "Sort tiles" })).toBeTruthy();
    expect(view.getByTestId("km-keep")).toBeTruthy();
    expect(encodeGrid(table.play()!.tiles)).toBe("o");
  } finally {
    table.destroy();
  }
});

it("keeps the last requested game when a previous deal is still loading", async () => {
  document.body.append(host);
  const onChange = vi.fn();
  const table = mountKumimoji(host, { seed: 44, hand: 3, level: "hard", onChange });
  try {
    await table.ready;
    onChange.mockClear();
    const japanese = table.newGame({ language: "japanese", hand: 7, seed: 19 });
    const english = table.newGame({ language: "english", hand: 3, seed: 44 });
    await Promise.all([japanese, english]);
    expect(table.saved()?.deal).toMatchObject({ language: "english", seed: 44 });
    expect(table.play()?.hand).toEqual(["n", "w", "o"]);
    expect(onChange).toHaveBeenCalledTimes(1);
  } finally {
    table.destroy();
  }
});
