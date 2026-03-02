import { test } from "@playwright/test";
import { playAudit } from "playwright-lighthouse";
import chromium from "playwright";

test("Lighthouse audit - homepage", async () => {
  const browser = await chromium.chromium.launch({
    args: ["--remote-debugging-port=9222"],
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("http://localhost:3000");

  await playAudit({
    page,
    port: 9222, // REQUIRED
    thresholds: {
      performance: 80,
      accessibility: 90,
      seo: 90,
      "best-practices": 80,
    },
    reports: {
      formats: {
        html: true,
      },
      name: "homepage-lighthouse",
      directory: "lighthouse-report",
    },
  });

  await browser.close();
});