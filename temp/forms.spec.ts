import { test, expect } from "@playwright/test";

test("Contact form works", async ({ page }) => {
  await page.goto("http://localhost:3000/contact");

  await page.fill('input[name="name"]', "Test User");
  await page.fill('input[name="email"]', "test@test.com");
  await page.fill('textarea[name="message"]', "Automation test");

  await page.click('button[type="submit"]');

  await page.waitForTimeout(1000);

  await expect(page.locator("body")).toContainText("Thank");
});