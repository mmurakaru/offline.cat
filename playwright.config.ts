import { defineConfig, devices } from "@playwright/test";

const testOrigin = "http://127.0.0.1:4175";

export default defineConfig({
  testDir: "e2e",
  testIgnore: process.env.CAPTURE_DEMO ? [] : ["**/capture-demo.spec.ts"],
  timeout: 30000,
  retries: 0,
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4175 --strictPort",
    url: testOrigin,
  },
  use: {
    baseURL: testOrigin,
  },
  projects: [
    {
      name: "chromium",
      use: devices["Desktop Chrome"],
    },
  ],
});
