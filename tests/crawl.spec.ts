import { test, expect } from "@playwright/test";
import fs from "fs";

test("Advanced Website Audit", async ({ browser, request }) => {
  const baseUrl = "http://localhost:3000";

  const visited = new Set<string>();
  const brokenPages: string[] = [];
  const brokenLinks: string[] = [];
  const brokenImages: string[] = [];
  const buttonIssues: string[] = [];
  const seoIssues: string[] = [];
  const ogIssues: string[] = [];

  const performanceData: {
    url: string;
    responseTime: number;
    loadTime: number;
  }[] = [];

  async function crawl(url: string) {
    if (visited.has(url)) return;
    visited.add(url);

    const context = await browser.newContext();
    const page = await context.newPage();

    const startTime = Date.now();
    const response = await page.goto(url, { waitUntil: "load" });
    

    if (!response || response.status() >= 400) {
      brokenPages.push(`${url} → Status ${response?.status()}`);
      await context.close();
      return;
    }

   const navigationStart = Date.now();

await page.goto(url, { waitUntil: "load" });

const loadTime = Date.now() - navigationStart;

const performanceTiming = await page.evaluate(() => {
  const timing = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
  return {
    domContentLoaded: timing.domContentLoadedEventEnd,
    loadEventEnd: timing.loadEventEnd,
    responseEnd: timing.responseEnd,
  };
});

performanceData.push({
  url,
  responseTime: performanceTiming.responseEnd,
  loadTime,
});

    // === SEO META CHECK ===
    const title = await page.title();
    if (!title) seoIssues.push(`${url} → Missing <title>`);

    const description = await page
      .locator("meta[name='description']")
      .getAttribute("content");
    if (!description)
      seoIssues.push(`${url} → Missing meta description`);

    // === OpenGraph CHECK ===
    const ogTitle = await page
      .locator("meta[property='og:title']")
      .getAttribute("content");

    if (!ogTitle)
      ogIssues.push(`${url} → Missing og:title`);

    // === IMAGE CHECK ===
    const images = await page.$$eval("img[src]", imgs =>
      imgs.map(img => (img as HTMLImageElement).src)
    );

    for (const img of images) {
      const res = await request.get(img);
      if (!res.ok()) {
        brokenImages.push(`${url} → ${img}`);
      }
    }

    // === BUTTON VALIDATION ===
    const buttons = await page.$$eval("button", btns =>
      btns.map(b => b.textContent?.trim())
    );

    if (buttons.length === 0) {
      buttonIssues.push(`${url} → No interactive buttons`);
    }

    // === LINK CHECK ===
    const links = await page.$$eval("a[href]", anchors =>
      anchors.map(a => (a as HTMLAnchorElement).href)
    );

    for (const link of links) {
      if (!link.startsWith(baseUrl)) continue;

      const res = await request.get(link);
      if (!res.ok()) {
        brokenLinks.push(`${url} → ${link}`);
      }

      await crawl(link);
    }

    await context.close();
  }

  // === SITEMAP DISCOVERY ===
  try {
    const sitemapRes = await request.get(`${baseUrl}/sitemap.xml`);
    if (sitemapRes.ok()) {
      const xml = await sitemapRes.text();
      const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
      for (const u of urls) await crawl(u);
    } else {
      await crawl(baseUrl);
    }
  } catch {
    await crawl(baseUrl);
  }

  const report = {
    summary: {
      totalPages: visited.size,
      brokenPages: brokenPages.length,
      brokenLinks: brokenLinks.length,
      brokenImages: brokenImages.length,
      buttonIssues: buttonIssues.length,
      seoIssues: seoIssues.length,
      ogIssues: ogIssues.length,
    },
    performance: performanceData,
    visited: [...visited],
    brokenPages,
    brokenLinks,
    brokenImages,
    buttonIssues,
    seoIssues,
    ogIssues,
  };

  fs.writeFileSync("advanced-audit-report.json", JSON.stringify(report, null, 2));

  // === HTML REPORT ===
  const html = `
  <html>
  <head>
  <title>Advanced Website Audit</title>
  <style>
  body { font-family: Arial; padding:40px; background:#f4f6f8; }
  h1 { margin-bottom:30px; }
  .card { background:white; padding:20px; margin-bottom:20px; border-radius:10px; box-shadow:0 5px 20px rgba(0,0,0,0.05);}
  .error { color:#d32f2f; }
  </style>
  </head>
  <body>
  <h1>Advanced Website Audit Report</h1>

  <div class="card">
  <h2>Summary</h2>
  <p>Total Pages: ${report.summary.totalPages}</p>
  <p>Broken Pages: ${report.summary.brokenPages}</p>
  <p>Broken Links: ${report.summary.brokenLinks}</p>
  <p>Broken Images: ${report.summary.brokenImages}</p>
  <p>Button Issues: ${report.summary.buttonIssues}</p>
  <p>SEO Issues: ${report.summary.seoIssues}</p>
  <p>OpenGraph Issues: ${report.summary.ogIssues}</p>
  </div>

  <div class="card">
  <h2>Performance Metrics</h2>
  ${performanceData.map(p => `
    <p>${p.url} → Load Time: ${p.loadTime}ms</p>
  `).join("")}
  </div>

  </body>
  </html>
  `;

  fs.writeFileSync("advanced-audit-report.html", html);

  console.log("\nAdvanced HTML Report Generated: advanced-audit-report.html\n");

  expect(brokenPages.length).toBe(0);
});