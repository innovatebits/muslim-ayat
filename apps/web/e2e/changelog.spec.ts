import { expect, test } from "@playwright/test";

test("changelog is hidden (404) until its flag is on and entries exist", async ({ page }) => {
  const response = await page.goto("/changelog");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Footer" }).locator('a[href="/changelog"]')).toHaveCount(0);
});

test("no announcement banner is shown while the banner flag is off", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Announcement" })).toHaveCount(0);
});

test("the changelog is not advertised in the sitemap while disabled", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  expect(body).not.toContain("/changelog");
});
