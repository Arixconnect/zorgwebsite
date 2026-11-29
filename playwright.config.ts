import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const baseURL = process.env.PREVIEW_URL || "http://127.0.0.1:4173";
const systemChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  fullyParallel: true,
  workers: 3,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  use: {
    baseURL,
    viewport: { width: 1440, height: 1000 },
    locale: "nl-NL",
    timezoneId: "Europe/Amsterdam",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: {
      executablePath:
        process.env.CHROME_PATH ||
        (existsSync(systemChrome) ? systemChrome : undefined),
    },
  },
  webServer: process.env.PREVIEW_URL
    ? undefined
    : {
        command: "pnpm exec next start --hostname 127.0.0.1 --port 4173",
        url: baseURL,
        reuseExistingServer: true,
        timeout: 60_000,
      },
});
