import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/nibiwocai/",
  test: { globals: true, environment: "jsdom" },
});
