import { test, expect } from "@playwright/test";

test("flow marker travels between selected steps and follows responsive layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/technology/#workflow");
  const marker = page.locator("[data-flow-marker]");
  await marker.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const start = await marker.evaluate(el => el.getBoundingClientRect().x);
  await page.getByRole("button", { name: "03 MARDE Air Reach", exact: true }).click();
  await page.waitForTimeout(120);
  const midway = await marker.evaluate(el => el.getBoundingClientRect().x);
  await page.waitForTimeout(550);
  const end = await marker.evaluate(el => el.getBoundingClientRect().x);
  expect(midway).toBeGreaterThan(start);
  expect(midway).toBeLessThan(end);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  const alignment = await page.locator("[data-flow-node='2']").evaluate(el => {
    const node = el.getBoundingClientRect();
    const dot = el.closest('[aria-hidden="true"]')!.querySelector('[data-flow-marker]')!.getBoundingClientRect();
    return Math.abs(dot.x - (node.x + node.width / 2));
  });
  expect(alignment).toBeLessThan(2);
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.locator("[data-flow-node='2']").evaluate(el => {
      const node = el.getBoundingClientRect();
      const dot = el.closest('[aria-hidden="true"]')!.querySelector('[data-flow-marker]')!.getBoundingClientRect();
      return Math.abs(dot.x - (node.x + node.width / 2));
    }), { timeout: 1500 }).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("homepage route draws from curb after the logo reveal across target widths", async ({ page }) => {
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const figure = page.locator("[data-v2-home] figure");
    const route = figure.locator("picture[data-route-reveal] img");
    await expect(route).toBeVisible();
    await expect(route).toHaveJSProperty("naturalWidth", width <= 600 ? 640 : 1200);
    await expect(page.locator("html")).toHaveClass(/marde-opening-finished/);
    await expect(figure).toHaveAttribute("data-route-supported", "true");
    await expect(figure).toHaveAttribute("data-route-reveal", "revealing");
    const drawing = figure.locator("svg path").last();
    await expect.poll(() => drawing.evaluate(path => path.getAnimations().some(animation => animation.playState === "running"))).toBe(true);
    await expect.poll(() => drawing.evaluate(path => path.getAnimations().some(animation => animation.playState === "finished" && animation.effect?.getTiming().duration === 700)), { timeout: 1500 }).toBe(true);
    const dimensions = await figure.evaluate(element => {
      const base = element.querySelector("picture:not([data-route-reveal])")!.getBoundingClientRect();
      const overlay = element.querySelector("picture[data-route-reveal]")!.getBoundingClientRect();
      return { width: Math.abs(base.width - overlay.width), height: Math.abs(base.height - overlay.height) };
    });
    expect(dimensions.width).toBeLessThan(1);
    expect(dimensions.height).toBeLessThan(1);
    const artworkMotion = await figure.evaluate(element => ({
      opacity: getComputedStyle(element).opacity,
      transform: getComputedStyle(element).transform,
    }));
    expect(artworkMotion).toEqual({ opacity: "1", transform: "none" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("workflow details wait for marker arrival, follow the latest selection, and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/technology/#workflow");
  const controls = page.locator('[aria-label="Conceptual response sequence"] button');
  const detail = page.locator("#response-detail h3");
  await page.getByRole("button", { name: "03 MARDE Air Reach", exact: true }).click();
  await expect(page.getByRole("button", { name: "03 MARDE Air Reach", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(detail).toHaveText("Simulated dispatch");
  await page.getByRole("button", { name: "05 Response supplies Deliver", exact: true }).click();
  await page.getByRole("button", { name: "02 MARDE Nexus Coordinate", exact: true }).click();
  await expect(detail).toHaveText("MARDE Nexus", { timeout: 1500 });
  await expect(page.locator("#response-detail")).toHaveAttribute("data-detail-visible", "true");
  await controls.nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(controls.nth(1)).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "04 MARDE Ground Access", exact: true }).click();
  await expect(detail).toHaveText("MARDE Ground");
});

test("homepage baked route remains intact without JavaScript and with reduced motion", async ({ browser, page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-v2-home] figure")).not.toHaveAttribute("data-route-reveal", "revealing");
  await expect(page.locator("[data-v2-home] figure picture:not([data-route-reveal]) img").first()).toBeVisible();

  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: process.env.QA_BASE_URL || (process.env.QA_EXPORT ? "http://127.0.0.1:3001" : "http://localhost:3000") });
  const noScriptPage = await context.newPage();
  await noScriptPage.goto("/");
  await expect(noScriptPage.locator("[data-v2-home] figure")).not.toHaveAttribute("data-route-supported", "true");
  await expect(noScriptPage.locator("[data-v2-home] figure picture:not([data-route-reveal]) img").first()).toBeVisible();
  await context.close();
});

test("platform links expose their focus treatment", async ({page}) => {
  await page.goto("/");
  const air = page.locator('#system a').first();
  await air.focus();
  await expect(air).toBeFocused();
  await expect(air.locator('strong')).toHaveCSS('text-decoration-color', await air.evaluate(el => getComputedStyle(el).color));
});
