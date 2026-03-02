import { test, expect } from "@playwright/test";

test("Homepage visual snapshot", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await expect(page).toHaveScreenshot("homepage.png", {
    maxDiffPixels: 200,
  });
});