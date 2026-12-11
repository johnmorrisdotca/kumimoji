import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "src/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.data.ts"],
      reporter: ["text", "html"],
      thresholds: { lines: 66, branches: 62, functions: 70, statements: 65 },
    },
    // The word lists are read from disk where there is no browser; the tests that deal and check games need them.
    setupFiles: ["./src/words.ts"],
    testTimeout: 60_000,
  },
});
