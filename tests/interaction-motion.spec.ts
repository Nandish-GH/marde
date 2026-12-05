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
});

test("platform links expose their focus treatment", async ({page}) => {
  await page.goto("/");
  const air = page.locator('#system a').first();
  await air.focus();
  await expect(air).toBeFocused();
  await expect(air.locator('strong')).toHaveCSS('text-decoration-color', await air.evaluate(el => getComputedStyle(el).color));
});
