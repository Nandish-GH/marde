import { test, expect } from "@playwright/test";

test("direct entries, fragments, reload and history never restart the push", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      if (this.matches(".v2-opening")) {
        document.documentElement.dataset.push = "played";
        document.documentElement.dataset.pushBeforeHero = String(!document.querySelector("#hero-heading"));
      }
      return animate.apply(this, args);
    };
  });
  const check = async () => {
    await expect(page.locator("html")).toHaveClass(/marde-intro-complete/);
    await expect(page.locator("html")).not.toHaveAttribute("data-push", "played");
  };
  for (const route of ["/research/response-gap/", "/contact/", "/#response-gap"]) {
    await page.goto(route);
    await check();
  }
  await expect(page.locator("#response-gap")).toBeInViewport();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-push", "played");
  await expect(page.locator("html")).toHaveAttribute("data-push-before-hero", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".v2-opening")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await check();
  await page.goto("/technology/");
  await page.goBack();
  await check();
  await page.goForward();
  await check();
});

test("last workflow selection wins and FAQ supports the keyboard", async ({ page }) => {
  await page.goto("/technology/#workflow");
  await expect(page.locator("html")).toHaveClass(/marde-intro-complete/);
  const buttons = page.locator("#workflow ol button");
  await buttons.evaluateAll((nodes) => {
    for (const i of [4, 1, 5, 0, 3]) (nodes[i] as HTMLButtonElement).click();
  });
  await expect(buttons.nth(3)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#response-detail h3")).toHaveText("MARDE Ground");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => page.locator("[data-flow-marker]").evaluate((el) => el.getAnimations().length))
    .toBe(0);
  await page.goto("/");
  const first = page.locator("#faq button").first();
  await first.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await first.press("Space");
  await expect(first).toHaveAttribute("aria-expanded", "false");
});

test("contact trims, retains failures and focuses confirmation after one retry", async ({ page }) => {
  const sent: string[] = [];
  await page.route("https://formspree.io/**", async (r) => {
    sent.push(r.request().postDataBuffer()!.toString());
    await r.fulfill({ status: sent.length === 1 ? 503 : 200, json: {} });
  });
  await page.goto("/contact/");
  const name = page.locator('[name="name"]'),
    message = page.locator("textarea"),
    send = page.locator("form button");
  await page.fill('[name="email"]', "test@example.org");
  await name.fill("  ");
  await message.fill("   ");
  await send.click();
  await expect(name).toBeFocused();
  await name.fill("  佐藤 Éva  ");
  await send.click();
  await expect(message).toBeFocused();
  expect(sent).toHaveLength(0);
  await message.fill("  Request information  ");
  await send.click();
  await expect(page.getByRole("alert").filter({ hasText: "entries" })).toBeVisible();
  await expect(message).toHaveValue("  Request information  ");
  await expect(name).toHaveValue("  佐藤 Éva  ");
  await page.locator("form").evaluate((form) => {
    (form as HTMLFormElement).requestSubmit();
    (form as HTMLFormElement).requestSubmit();
  });
  await expect(page.getByRole("heading", { name: "Thank you for reaching out." })).toBeFocused();
  expect(sent).toHaveLength(2);
  expect(sent[1]).toContain("\r\n佐藤 Éva\r\n");
  expect(sent[1]).toContain("\r\nRequest information\r\n");
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("navigation, questions, diagrams, support and contact actions", async ({ page }) => {
    await page.goto("/");
    await page.locator("#faq summary").first().click();
    await expect(page.locator("#faq details[open] p")).toBeVisible();
    await page.locator("header summary").click();
    await page.getByRole("link", { name: "Technology", exact: true }).first().click();
    await expect(page.locator("#workflow [data-transcript] p:visible")).toHaveCount(6);
    await expect(page.locator("#nexus [data-transcript] p:visible")).toHaveCount(3);
    await expect(page.locator("button:visible")).toHaveCount(0);
    await page.goto("/support/");
    await expect(page.getByRole("link", { name: "Donate on GoFundMe" })).toBeVisible();
    await expect(page.locator("button:visible")).toHaveCount(0);
    await page.goto("/nandish/");
    await expect(page.locator("a[download]")).toBeVisible();
    await expect(page.locator('a[href*="calendly"]')).toBeVisible();
    await expect(page.locator("button:visible")).toHaveCount(0);
  });
});
