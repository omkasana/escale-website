import { test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "fs";

test("Homepage accessibility scan", async ({ page }) => {
  await page.goto("http://localhost:3000");

  const results = await new AxeBuilder({ page }).analyze();

  fs.writeFileSync(
    "axe-report.json",
    JSON.stringify(results, null, 2)
  );
});