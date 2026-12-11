// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { squareAt } from "./grid.ts";
import { KumimojiBoard, KumimojiTable } from "./react.tsx";
import { KUMIMOJI_STRINGS } from "./strings.ts";
import * as tileWords from "./tileWords.ts";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("draws a reader's glyphs and reports the chosen square to its host", async () => {
  const square = squareAt(0, 0);
  const onSquare = vi.fn();
  const user = userEvent.setup();
  const tiles = new Map([[square, "c"]]);
  render(<KumimojiBoard aria-label="Crossword" tiles={tiles} glyphOf={() => "か"} onSquare={onSquare} />);
  const grid = screen.getByRole("grid", { name: "Crossword" });
  const tile = screen.getByRole("button", { name: "か" });
  expect(grid.contains(tile)).toBe(true);
  expect(tile.getAttribute("data-square")).toBe(square);
  expect(screen.getAllByRole("button", { name: "Empty square" }).length).toBeGreaterThan(0);
  await user.click(tile);
  expect(onSquare).toHaveBeenCalledExactlyOnceWith(square);
});

it("keeps the same game on rerender, forwards changes to the current callback, and resets at a new key", async () => {
  const firstChange = vi.fn();
  const nextChange = vi.fn();
  const user = userEvent.setup();
  const { rerender, unmount } = render(<KumimojiTable key="first" seed={44} hand={3} level="hard" onChange={firstChange} />);
  const played = await screen.findByRole("button", { name: "n" });
  expect(firstChange).toHaveBeenCalledTimes(1);
  const mounted = screen.getByTestId("km-root");
  rerender(<KumimojiTable key="first" seed={2026} hand={7} onChange={nextChange} />);
  expect(screen.getByTestId("km-root")).toBe(mounted);
  expect(mounted.dataset.seed).toBe("44");

  await user.click(played);
  const centre = screen.getByTestId("km-board").querySelector<HTMLElement>('[data-square="0,0"]');
  expect(centre).not.toBeNull();
  await user.click(centre!);
  expect(firstChange).toHaveBeenCalledTimes(1);
  expect(nextChange.mock.lastCall?.[0].play.tiles).toEqual(new Map([[squareAt(0, 0), "n"]]));

  rerender(<KumimojiTable key="second" seed={2026} hand={7} />);
  await screen.findByTestId("km-sort");
  expect(mounted.isConnected).toBe(false);
  expect(screen.getByTestId("km-root").dataset.seed).toBe("2026");
  expect(screen.getByTestId("km-hand").querySelectorAll("[data-hand]")).toHaveLength(7);
  unmount();
  expect(screen.queryByTestId("km-root")).toBeNull();
});

it("shows loading, reports a failed word list, and lets the host mount a working game", async () => {
  const failure = new Error("Word list unavailable");
  const load = vi.spyOn(tileWords, "loadTileWords").mockRejectedValueOnce(failure);
  const onError = vi.fn();
  const { rerender } = render(<KumimojiTable key="failed" seed={44} hand={3} level="hard" onError={onError} />);
  expect(screen.getByTestId("km-root").dataset.state).toBe("dealing");
  expect(screen.queryByRole("button", { name: "n" })).toBeNull();
  await screen.findByText(KUMIMOJI_STRINGS.en.loadError);
  expect(onError).toHaveBeenCalledExactlyOnceWith(failure);

  load.mockRestore();
  rerender(<KumimojiTable key="retry" seed={44} hand={3} level="hard" onError={onError} />);
  await screen.findByRole("button", { name: "n" });
  expect(screen.getByTestId("km-root").dataset.state).toBe("playing");
  expect(onError).toHaveBeenCalledTimes(1);
});
