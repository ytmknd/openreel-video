import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.ts", "src/**/*.spec.ts"],
    // Spectral-heal registry tests are CPU-heavy and can exceed the 5s default
    // under a parallel full run, as in apps/web and packages/core.
    testTimeout: 30_000,
  },
  resolve: {
    alias: {
      "@openreel/core": path.resolve(__dirname, "../core/src"),
      "@openreel/agent": path.resolve(__dirname, "./src"),
    },
  },
});
