import { defineConfig } from "@playwright/test";
import "dotenv/config";

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3000",
    headless: true,
  },
});
