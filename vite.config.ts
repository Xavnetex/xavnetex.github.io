import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
const headers = Object.fromEntries(
  readFileSync("public/_headers", "utf8")
    .trim()
    .split("\n")
    .slice(1)
    .map((line) => line.trim().split(": ")),
);
export default defineConfig({
  build: { assetsInlineLimit: 0 },
  preview: { headers },
  plugins: [
    {
      name: "social-url",
      apply: "build",
      transformIndexHtml(html) {
        const csp = headers["Content-Security-Policy"].replace(
          "frame-ancestors 'none'; ",
          "",
        );
        html = html.replace(
          "<head>",
          `<head><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="no-referrer">`,
        );
        const url = process.env.SITE_URL;
        return url
          ? html
              .replace("/og.jpg", new URL("/og.jpg", url).href)
              .replace(
                "</head>",
                `<link rel="canonical" href="${new URL("/", url).href}"><meta property="og:url" content="${new URL("/", url).href}"></head>`,
              )
          : html;
      },
    },
  ],
});
