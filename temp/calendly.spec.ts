import { test, expect } from "@playwright/test";

test("Calendly popup opens", async ({ page }) => {
  await page.goto("http://localhost:3000/contact");

  await page.click("text=Schedule");

  await page.waitForSelector("iframe[src*='calendly']", {
    timeout: 5000,
  });

  await expect(page.locator("iframe[src*='calendly']")).toBeVisible();
});