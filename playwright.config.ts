import { defineConfig } from "@playwright/test";
const ci = Boolean(process.env.CI);
const webPort = process.env.NEXARIS_WEB_PORT ?? "3000";
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:${webPort}`,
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
      command: `npm run dev:web -- -- --hostname 127.0.0.1 --port ${webPort}`,
      url: `http://127.0.0.1:${webPort}`,
      reuseExistingServer: !ci,
      timeout: 120_000,
      stdout: "pipe",
      stderr: "pipe",
    },
  ],
});
