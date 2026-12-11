// @vitest-environment jsdom
import { waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { defineTable, KumimojiTable } from "./element-define.ts";
import { squareAt } from "./grid.ts";

let host: HTMLElement;

beforeEach(() => {
  host = document.createElement("main");
  document.body.append(host);
});

afterEach(() => {
  host.replaceChildren();
  host.remove();
});

it("registers a custom tag once and bubbles game changes to its host", async () => {
  defineTable("kumimoji-example");
  const registered = customElements.get("kumimoji-example");
  defineTable("kumimoji-example");
  expect(customElements.get("kumimoji-example")).toBe(registered);
  expect(customElements.get("kumimoji-table")).toBe(KumimojiTable);

  const tag = document.createElement("kumimoji-example") as KumimojiTable;
  tag.options = { seed: 44, hand: 3, level: "hard" };
  const onLoad = vi.fn<(event: CustomEvent) => void>();
  const onChange = vi.fn<(event: CustomEvent) => void>();
  host.addEventListener("kumimoji-load", onLoad as EventListener, { once: true });
  host.addEventListener("kumimoji-change", onChange as EventListener);
  host.append(tag);
  const view = within(tag);
  const user = userEvent.setup();
  await waitFor(() => expect(onLoad).toHaveBeenCalledTimes(1));
  expect(onLoad.mock.calls[0]?.[0]).toMatchObject({ target: tag, detail: { seed: 44, day: null }, composed: true });

  await user.click(view.getByRole("button", { name: "n" }));
  const square = view.getByTestId("km-board").querySelector<HTMLElement>('[data-square="0,0"]')!;
  await user.click(square);
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(tag.saved?.play.tiles.get(squareAt(0, 0))).toBe("n");
  expect(onChange.mock.lastCall?.[0].detail.saved.play.hand).toEqual(["w", "o"]);
  tag.remove();
  expect(tag.table).toBeNull();
  expect(view.queryByTestId("km-root")).toBeNull();
});

it("preserves the game when embed presentation changes and restores host attributes when overrides are removed", async () => {
  const tag = document.createElement("kumimoji-table") as KumimojiTable;
  tag.style.width = "60%";
  tag.setAttribute("aria-label", "Host label");
  tag.setAttribute("role", "region");
  tag.daily = "2026-10-09";
  tag.hand = 3;
  host.append(tag);
  await tag.table?.ready;
  expect(tag.saved?.deal.seed).toBe(20261009);

  const active = tag.table;
  tag.width = 450;
  tag.label = "Crossword table";
  tag.lang = "ja";
  tag.controls = false;
  tag.keep = false;
  await waitFor(() => expect(tag.style.width).toBe("450px"));
  expect(tag.getAttribute("role")).toBe("group");
  expect(tag.getAttribute("aria-label")).toBe("Crossword table");
  expect(tag.table).toBe(active);
  const view = within(tag);
  expect(view.getByTestId("km-status").textContent).toContain("袋の残り");
  expect(view.getByTestId("km-controls").hidden).toBe(true);
  expect(view.queryByTestId("km-keep")).toBeNull();

  tag.width = null;
  tag.label = null;
  await waitFor(() => expect(tag.style.width).toBe("60%"));
  expect(tag.getAttribute("role")).toBe("region");
  expect(tag.getAttribute("aria-label")).toBe("Host label");
  expect(tag.table).toBe(active);
});

it("reports invalid attributes and starts a playable game after they are corrected", async () => {
  const tag = document.createElement("kumimoji-table") as KumimojiTable;
  const onError = vi.fn<(event: CustomEvent) => void>();
  tag.addEventListener("kumimoji-error", onError as EventListener);
  tag.hand = 5;
  host.append(tag);
  const view = within(tag);
  expect(view.getByRole("status").textContent).toBe("Choose a hand of 3, 7 or 11 tiles.");
  expect(onError.mock.calls[0]?.[0].detail).toEqual({ message: "Choose a hand of 3, 7 or 11 tiles." });
  expect(tag.saved).toBeNull();

  tag.hand = 3;
  tag.seed = 44;
  tag.level = "hard";
  await view.findByRole("button", { name: "n" });
  expect(tag.saved?.deal.seed).toBe(44);
  expect(tag.saved?.play.hand).toEqual(["n", "w", "o"]);
  expect(onError).toHaveBeenCalledTimes(1);
});
