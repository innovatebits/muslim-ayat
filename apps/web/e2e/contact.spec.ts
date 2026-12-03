import { expect, test } from "@playwright/test";

test("contact page is hidden (404) until its feature flag is enabled", async ({ page }) => {
  const response = await page.goto("/contact");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Footer" }).locator('a[href="/contact"]')).toHaveCount(0);
});
