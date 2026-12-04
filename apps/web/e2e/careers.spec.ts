import { expect, test } from "@playwright/test";

test("careers and internships are hidden (404) until flags are on and content exists", async ({ page }) => {
  for (const path of ["/careers", "/internships"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  }
  const footer = page.getByRole("navigation", { name: "Footer" });
  await expect(footer.locator('a[href="/careers"]')).toHaveCount(0);
  await expect(footer.locator('a[href="/internships"]')).toHaveCount(0);
});
