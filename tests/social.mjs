import { chromium } from "@playwright/test";
// Render the same self-hosted type and artwork at Open Graph dimensions.
const browser = await chromium.launch({
  channel: process.env.CI ? "chromium" : "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:4174/");
  await page.waitForSelector(".glass");
  await page.addStyleTag({
    content: `
 header,.bottom,#cursor{display:none}
 .rig{top:44%;width:1134px}
 `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ type: "jpeg", quality: 94, path: "public/og.jpg" });
} finally {
  await browser.close();
}
