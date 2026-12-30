import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const issues: string[] = [];
test.beforeEach(async ({ page }) => {
  issues.length = 0;
  page.on("pageerror", (e) => issues.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") issues.push(msg.text().slice(0, 160));
  });
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:4174/") &&
      !r.url().startsWith("data:")
    )
      issues.push(r.url());
  });
  await page.goto("/");
  await page.locator("h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
});
test.afterEach(() => expect(issues).toEqual([]));
async function scene(page: Page, id: string, p = 0) {
  await page.evaluate(
    ([id, p]) => {
      const el = document.getElementById(String(id))!;
      scrollTo({
        top:
          el.offsetTop + Number(p) * Math.max(0, el.offsetHeight - innerHeight),
        behavior: "instant",
      });
    },
    [id, p],
  );
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
}
test("local assets, HTTP headers and links", async ({ request, page }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  for (const url of [
    "/robots.txt",
    "/studio-2400.webp",
    "/studio-1200.webp",
    "/blade.svg",
    "/hy.svg",
    "/og.jpg",
  ])
    expect((await request.get(url)).headers()["content-type"]).toMatch(
      /image|text\/plain/,
    );
  for (const link of await page.locator("a").all()) {
    const href = await link.getAttribute("href");
    if (href?.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
    else
      expect([
        "https://github.com/Xavnetex",
        "https://github.com/Xavnetex/PassHolder",
        "mailto:haktanyurur0044@gmail.com",
      ]).toContain(href);
    if ((await link.getAttribute("target")) === "_blank")
      await expect(link).toHaveAttribute("rel", /noopener/);
  }
});
test("anchor navigation, language persistence, keyboard palette and email copy", async ({
  page,
  context,
}) => {
  await page.locator('nav a[href="#about"]').click();
  await expect(page.locator("nav [aria-current]")).toHaveText("About");
  await page.locator(".timeline button").nth(1).click();
  await expect(page.locator(".timeline p")).toContainText("database");
  await page.locator(".tools>button").first().click();
  await page.getByText("Türkçe", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await page.reload();
  await expect(page.locator("nav a").first()).toHaveText("Ana Sayfa");
  await expect(page.locator(".intro")).toHaveCount(0);
  await page.keyboard.press("Control+k");
  await page.locator("dialog input").fill("iletişim");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("footer")).toBeInViewport();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.locator(".mail button").click();
  await expect(page.getByRole("status")).toHaveText("Kopyalandı");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "haktanyurur0044@gmail.com",
  );
  await page.locator("footer a").last().click();
  await expect(page.locator("h1")).toBeInViewport();
});
test("reversible scroll, technology selection, request steps and security", async ({
  page,
}) => {
  await scene(page, "home", 0.65);
  await expect(page.locator("canvas")).toHaveCSS("opacity", "1");
  await expect(page.locator("h1")).not.toBeVisible();
  await scene(page, "home");
  await expect(page.locator("h1")).toBeVisible();
  await scene(page, "stack");
  const node = page.getByRole("button", { name: "Python" });
  const box = await node.boundingBox();
  await scene(page, "stack", 0.85);
  expect((await node.boundingBox())?.x).not.toBe(box?.x);
  await node.hover();
  await expect(page.locator(".detail h3")).toHaveText("Python");
  for (const n of [0, 1, 2, 3, 4, 5, 3, 1, 0]) {
    await scene(page, "architecture", n / 6);
    await expect(page.locator(".flow li.lit")).toHaveCount(n + 1);
  }
  await page.locator(".flow button").nth(4).click();
  await expect(page.locator(".readout .meta")).toContainText("Database");
  await scene(page, "security", 0.82);
  await page.locator(".principles button").nth(1).click();
  await expect(page.locator(".principles p")).toContainText("TLS");
});
test("simulation, autocomplete, history, links, clear and escaped input", async ({
  page,
}) => {
  await scene(page, "terminal");
  const input = page.locator(".shell input"),
    log = page.getByRole("log");
  await input.fill("who");
  await input.press("Tab");
  await expect(input).toHaveValue("whoami");
  await input.press("Enter");
  await expect(log).toContainText("Haktan Yürür");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("whoami");
  await input.press("ArrowDown");
  await expect(input).toHaveValue("");
  for (const cmd of [
    "help",
    "about",
    "skills",
    "projects",
    "education",
    "github",
    "contact",
  ]) {
    await input.fill(cmd);
    await input.press("Enter");
  }
  await expect(log.locator("a")).toHaveCount(3);
  await expect(log).not.toContainText("Unknown");
  await input.fill("<img src=x onerror=alert(1)>");
  await input.press("Enter");
  await expect(log.locator("img")).toHaveCount(0);
  await expect(log).toContainText("Unknown command");
  await page.getByRole("button", { name: "clear", exact: true }).click();
  await expect(log.locator("div")).toHaveCount(0);
});
test.describe("Touchscreen", () => {
  test.use({ hasTouch: true });
  test("touch navigation and reduced motion", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("canvas")).toBeHidden();
    await expect(page.locator(".pin").first()).toHaveCSS(
      "position",
      "relative",
    );
    await page.locator(".menu").tap();
    await expect(page.locator("nav")).toBeVisible();
    await page.locator('nav [href="#architecture"]').tap();
    await expect(page.locator("nav")).toBeHidden();
    await page.locator(".flow button").nth(2).click();
    await expect(page.locator(".readout")).toContainText("session");
    await scene(page, "stack");
    await page.getByRole("button", { name: "SQL Server" }).click();
    await expect(page.locator(".detail h3")).toHaveText("Microsoft SQL Server");
  });
});
test("responsive layout and collision checks in both languages", async ({
  page,
}) => {
  for (const tr of [false, true]) {
    if (tr) {
      await page.locator(".tools>button").first().click();
      await page.getByText("Türkçe", { exact: true }).click();
    }
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [390, 844],
      [430, 932],
      [600, 800],
      [768, 1024],
      [820, 1180],
      [667, 375],
      [844, 390],
      [1024, 768],
      [1280, 720],
      [1440, 900],
      [1920, 1080],
      [2560, 1080],
      [3840, 2160],
    ]) {
      await page.setViewportSize({ width, height });
      await scene(page, "home");
      const errors = await page.evaluate(() => {
        const problems: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth)
          problems.push(
            "page overflow: " +
              document.documentElement.scrollWidth +
              " " +
              Array.from(document.querySelectorAll("main *"))
                .filter(
                  (el) => el.getBoundingClientRect().right > innerWidth + 1,
                )
                .map((el) => el.tagName + "." + el.className)
                .join(", "),
          );
        for (const selector of [
          ".glass h1",
          ".glass p",
          ".glass h2",
          ".bar a",
          ".bar button",
          "footer a",
          ".mail",
          ".copy h2",
          ".story",
          ".readout",
          ".principles",
          ".timeline button",
        ]) {
          document.querySelectorAll(selector).forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.left < -1 || r.right > innerWidth + 1)
              problems.push(selector);
          });
        }
        const studio = document.querySelector<HTMLImageElement>(".studio")!;
        if (
          Math.abs(
            studio.clientWidth / studio.clientHeight -
              studio.naturalWidth / studio.naturalHeight,
          ) > 0.01
        )
          problems.push("distorted studio");
        const glass = document.querySelector(".glass")!.getBoundingClientRect();
        for (const child of document.querySelectorAll(".glass > *")) {
          if (!child.getClientRects().length) continue;
          const rect = child.getBoundingClientRect();
          if (
            rect.top < glass.top - 1 ||
            rect.bottom > glass.bottom + 1 ||
            rect.left < glass.left - 1 ||
            rect.right > glass.right + 1
          )
            problems.push("outside monitor: " + child.tagName);
        }
        return problems;
      });
      expect.soft(errors, width + "x" + height + " tr=" + tr).toEqual([]);
      await scene(page, "stack");
      const pairs = await page
        .locator(".universe button")
        .evaluateAll((nodes) =>
          nodes.flatMap((a, i) =>
            nodes.slice(i + 1).flatMap((b) => {
              const s = a.getBoundingClientRect(),
                t = b.getBoundingClientRect();
              return s.left < t.right &&
                s.right > t.left &&
                s.bottom > t.top &&
                s.top < t.bottom
                ? [a.textContent + " + " + b.textContent]
                : [];
            }),
          ),
        );
      expect.soft(pairs, width + "x" + height + " tech").toEqual([]);
    }
  }
});
test("axe WCAG A and AA for desktop and mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        result.violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
        ]),
      )
      .toEqual([]);
  }
});

test("mobile zoom reverses and keeps the screen centered", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const screen = page.locator(".glass");
  await scene(page, "home", 0.62);
  const box = (await screen.boundingBox())!;
  expect(box.x).toBeLessThan(0);
  expect(box.y).toBeLessThan(0);
  expect(box.y + box.height).toBeGreaterThan(844);
  await expect(page.locator(".portal")).toHaveCSS("opacity", "1");
  await scene(page, "home", 0.2);
  await expect(page.locator("h1")).toBeVisible();
  await scene(page, "home", 0);
  expect((await screen.boundingBox())!.width).toBeLessThan(390);
});
test("expired session bypasses query and restores success", async ({
  page,
}) => {
  await scene(page, "architecture", 0.72);
  await expect(page.locator(".readout code")).toContainText("SELECT");
  await page.locator(".session").click();
  await expect(page.locator(".flow button").nth(4)).toBeDisabled();
  await expect(page.locator(".readout code")).toContainText("401");
  await page.locator(".session").click();
  await scene(page, "architecture", 0.94);
  await expect(page.locator(".readout code")).toContainText(
    '200 · {"name":"Haktan"}',
  );
  await expect(page.locator("#projects article")).toHaveCount(1);
  await expect(page.locator("#road li")).toHaveCount(9);
});
