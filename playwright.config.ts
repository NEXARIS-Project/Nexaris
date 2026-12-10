import { defineConfig } from "@playwright/test";
const ci = Boolean(process.env.CI);
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: ci ? 2 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3000",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: [
    {
      command: "npm run dev:api",
      url: "http://127.0.0.1:4000/api/health",
      reuseExistingServer: !ci,
      timeout: 120_000,
      stdout: "pipe",
      stderr: "pipe",
    },
    {
      command: "npm run dev:web",
      url: "http://127.0.0.1:3000",
      reuseExistingServer: !ci,
      timeout: 120_000,
      stdout: "pipe",
      stderr: "pipe",
    },
  ],
});
