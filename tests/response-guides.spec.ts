import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const slugs = ["drone-aed-delivery-new-jersey", "teleoperated-ground-robot-emergency-response", "aed-delivery-before-ems-arrival", "for-ems-agencies"];

test("research library and shared footer lead to the response guides", async ({ page }) => {
  await page.goto("/research/");
  const directory = page.getByRole("navigation", { name: "Response guides", exact: true });
  for (const slug of slugs) await expect(directory.locator(`a[href="/${slug}/"]`)).toBeVisible();
  const footer = page.getByRole("navigation", { name: "Footer navigation", exact: true });
  for (const slug of [slugs[0], slugs[2]]) await expect(footer.locator(`a[href="/${slug}/"]`)).toBeVisible();
});

test("revised guides expose practical worksheets in HTML and Markdown", async ({ request }) => {
  for (const [slug, heading, detail] of [
    [slugs[0], "New Jersey site-review checklist", "Assign the aviation review"],
    [slugs[2], "A timing worksheet", "Receiver retrieval (T4)"],
  ]) {
    const html = await (await request.get(`/${slug}/`)).text();
    expect(html).toContain(heading);
    expect(html).toMatch(/<ol\b/);
    expect(html).toContain(detail);
    expect(html).toMatch(/datetime="2026-12-03"/i);
    const markdown = await (await request.get(`/${slug}/index.md`)).text();
    expect(markdown).toContain(heading);
    expect(markdown).toContain(detail);
  }
});

test("focused guides are discoverable, canonical and readable without JavaScript", async ({ page, request }) => {
  await page.goto("/research/");
  for (const slug of slugs) {
    await expect(page.locator(`nav[aria-label="Response guides"] a[href="/${slug}/"]`)).toHaveCount(1);
    const response = await request.get(`/${slug}/`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain("New Jersey");
    expect(html).toContain("pre-prototype");
    await page.goto(`/${slug}/`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://mardeinc.com/${slug}/`);
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(text => JSON.parse(text));
    expect(schemas.map(item => item["@type"])).toEqual(["WebPage", "BreadcrumbList"]);
    expect(schemas[0].url).toBe(`https://mardeinc.com/${slug}/`);
    expect(schemas[1].itemListElement[1].item).toBe(schemas[0].url);
    await expect(page.getByRole("navigation", { name: "Breadcrumb", exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const meta = await page.locator('meta[name="description"]').getAttribute("content");
    expect(meta!.length).toBeLessThanOrEqual(155);
    const issues = await new AxeBuilder({ page }).analyze();
    expect(issues.violations.filter(issue => ["critical", "serious"].includes(issue.impact || ""))).toEqual([]);
    await page.goto("/research/");
  }
});

test("FAQ provides 20 concise practitioner answers with exact schema parity", async ({ page }) => {
  await page.goto("/faq/");
  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(schema.mainEntity).toHaveLength(20);
  for (const item of schema.mainEntity) {
    const words = item.acceptedAnswer.text.trim().split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(40);
    expect(words).toBeLessThanOrEqual(60);
    await expect(page.getByRole("heading", { name: item.name, exact: true })).toBeVisible();
    await expect(page.getByText(item.acceptedAnswer.text, { exact: true })).toBeVisible();
  }
});
