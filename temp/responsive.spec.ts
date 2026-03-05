import { test, expect, devices } from "@playwright/test";

const BASE_URL = "http://localhost:3000";

const viewports = [
  { name: "Desktop", width: 1440, height: 900 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile", width: 375, height: 812 },
];

for (const device of viewports) {
  test(`Layout works on ${device.name}`, async ({ page }) => {
    await page.setViewportSize({
      width: device.width,
      height: device.height,
    });

    await page.goto(BASE_URL);
    await expect(page.locator("body")).toBeVisible();
  });
}