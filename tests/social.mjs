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
  await page.waitForSelector(".hero");
  await page.addStyleTag({
    content: `
 .intro,header,.actions,.bottom,#cursor{display:none}
 .stage{padding-top:0}
 .art{width:670px;top:53%}
 .hero h1{font-size:118px}
 .hero h2{font-size:24px;margin-top:34px}
 .hero p{font-size:18px}
 .hero .eyebrow{margin-bottom:26px;font-size:15px}
 `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ type: "jpeg", quality: 94, path: "public/og.jpg" });
} finally {
  await browser.close();
}
