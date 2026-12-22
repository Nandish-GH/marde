import { test, expect } from "@playwright/test";

test("flow marker travels between selected steps and follows responsive layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/technology/#workflow");
  const marker = page.locator("[data-flow-marker]");
  await marker.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const start = await marker.evaluate(el => el.getBoundingClientRect().x);
  await page.getByRole("button", { name: "03 MARDE Air Reach", exact: true }).click();
  await expect.poll(() => marker.evaluate(el => el.getBoundingClientRect().x), { timeout: 1000 })
    .not.toBe(start);
  const midway = await marker.evaluate(el => el.getBoundingClientRect().x);
  const destination = await page.locator("[data-flow-node='2']").evaluate(el => el.getBoundingClientRect().x + el.getBoundingClientRect().width / 2);
  await page.waitForTimeout(600);
  const end = await marker.evaluate(el => el.getBoundingClientRect().x);
  expect(midway).toBeGreaterThan(start);
  expect(midway).toBeLessThan(destination);
  expect(Math.abs(end - destination)).toBeLessThan(2);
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

test("shared page reveals run on scroll and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/mission/");
  const sections = page.locator("main section");
  await expect(sections.first()).toHaveAttribute("data-motion-state", "visible");
  await expect(sections.last()).toHaveAttribute("data-motion-state", "pending");
  await sections.last().scrollIntoViewIfNeeded();
  await expect(sections.last()).toHaveAttribute("data-motion-state", "visible");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/mission/");
  await expect(page.locator("main [data-motion-state='pending']")).toHaveCount(0);
});

test("background remains static with both motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const route of ["/", "/nandish/"]) {
    await page.goto(route);
    await expect.poll(() => page.locator("body").evaluate(el => getComputedStyle(el, "::before").animationName))
      .toBe("none");
    await expect.poll(() => page.locator("body").evaluate(el => getComputedStyle(el, "::before").content))
      .toBe("none");
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => page.locator("body").evaluate(el => getComputedStyle(el, "::before").animationName))
    .toBe("none");
});

test("response statistics count up and roadmap steps reveal as they enter the viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const firstStat = page.locator("article[data-reveal='stat']").first();
  const firstCount = firstStat.locator("[data-count]");
  await expect(firstStat).toHaveAttribute("data-motion-state", "pending");
  await expect(firstCount).toHaveText("6.4");
  await firstStat.scrollIntoViewIfNeeded();
  await expect(firstStat).toHaveAttribute("data-motion-state", "visible");
  await expect.poll(async () => Number(await firstCount.textContent())).toBeGreaterThan(0);
  await expect(firstCount).toHaveText("6.4", { timeout: 3000 });

  const finalStep = page.locator("li[data-reveal='roadmap']").last();
  await expect(finalStep).toHaveAttribute("data-motion-state", "pending");
  await finalStep.scrollIntoViewIfNeeded();
  await expect(finalStep).toHaveAttribute("data-motion-state", "visible");
  await expect.poll(() => finalStep.evaluate(el =>
    Math.abs(parseFloat(getComputedStyle(el, "::before").width) - el.getBoundingClientRect().width)))
    .toBeLessThan(1);
});

test("technology page omits the removed integrated-response concept illustration", async ({ page }) => {
  await page.goto("/technology/");
  await expect(page.locator("[data-system-art]")).toHaveCount(0);
  await expect(page.getByText("INTEGRATED RESPONSE ARCHITECTURE", { exact: true })).toHaveCount(0);
});

test("shared hover motion works without creating narrow-screen overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Hover is only available in fine-pointer contexts.");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const platformLink = page.locator("#system a").first();
  await platformLink.hover();
  await expect(platformLink).toHaveCSS("transform", "none");
  await expect(platformLink.locator("svg").last()).toHaveCSS("transform", /matrix/);
  const footerLink = page.locator("footer nav a").first();
  await footerLink.hover();
  await expect(footerLink).toHaveCSS("transform", "none");
  await expect(footerLink).toHaveCSS("text-decoration-line","underline");
  const instagram = page.getByRole("link", { name: "Instagram", exact: true });
  const tiktok = page.getByRole("link", { name: "TikTok", exact: true });
  await instagram.hover();
  await expect(instagram).toHaveCSS("border-top-color", "rgb(243, 243, 240)");
  await tiktok.hover();
  await expect(tiktok).toHaveCSS("border-top-color", "rgb(243, 243, 240)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
