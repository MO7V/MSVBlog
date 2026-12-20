import { test, expect } from "@playwright/test";

const PAGE_404 = "/404.html";
const DONE = "html[data-anim-404='done']";

test.describe("404 artwork: default motion", () => {
  test("draws the artwork and ends in the finished state", async ({ page }) => {
    await page.goto(PAGE_404);
    await expect(page.locator(DONE)).toBeAttached({ timeout: 10_000 });

    const strokes = page.locator("[data-stroke]");
    await expect(strokes).toHaveCount(3);
    for (const stroke of await strokes.all()) {
      const offset = await stroke.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset));
      expect(offset).toBeCloseTo(0, 5); // fully drawn
    }
    await expect(page.locator("[data-dot]")).toHaveCSS("opacity", "1");
    await expect(page.locator("[data-reveal]")).toHaveCSS("opacity", "1");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Page not found");
    await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
  });

  test("the dot floats on its own, without any pointer input", async ({ page }) => {
    await page.goto(PAGE_404);
    await expect(page.locator(DONE)).toBeAttached({ timeout: 10_000 });

    const dot = page.locator("[data-dot]");
    const start = await dot.boundingBox();
    await expect
      .poll(
        async () => {
          const now = await dot.boundingBox();
          return Math.hypot(now.x - start.x, now.y - start.y);
        },
        { timeout: 6_000 }
      )
      .toBeGreaterThan(1);
  });

  test("runs without page errors or console errors", async ({ page }) => {
    const problems = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") problems.push(msg.text());
    });
    await page.goto(PAGE_404);
    await expect(page.locator(DONE)).toBeAttached({ timeout: 10_000 });
    expect(problems).toEqual([]);
  });

  test("the animation bundle loads only on the 404 page", async ({ page }) => {
    await page.goto(PAGE_404);
    await expect(page.locator('script[src*="/js/404"]')).toHaveCount(1);
    await page.goto("/");
    await expect(page.locator('script[src*="/js/404"]')).toHaveCount(0);
  });
});

test.describe("404 artwork: reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows the finished artwork immediately, with no animation", async ({ page }) => {
    await page.goto(PAGE_404);
    await expect(page.locator(DONE)).toBeAttached({ timeout: 2_000 });

    await expect(page.locator("[data-dot]")).toHaveCSS("opacity", "1");
    await expect(page.locator("[data-reveal]")).toHaveCSS("opacity", "1");
    for (const stroke of await page.locator("[data-stroke]").all()) {
      await expect(stroke).toHaveCSS("stroke-dasharray", "none");
    }

    // The dot must stay in its gap: its position does not change over time.
    const dot = page.locator("[data-dot]");
    const first = await dot.boundingBox();
    await page.waitForTimeout(1_200);
    expect(await dot.boundingBox()).toEqual(first);
  });
});

test.describe("404 artwork: JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("the artwork and the text stay fully visible", async ({ page }) => {
    await page.goto(PAGE_404);
    await expect(page.locator("[data-dot]")).toHaveCSS("opacity", "1");
    await expect(page.locator("[data-reveal]")).toHaveCSS("opacity", "1");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Page not found");
    await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
  });
});
