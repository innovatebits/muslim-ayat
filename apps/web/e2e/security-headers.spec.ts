import { expect, test } from "@playwright/test";

test("responses carry security headers and a strict content security policy", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");

  const csp = headers["content-security-policy"] ?? headers["content-security-policy-report-only"];
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("frame-ancestors 'none'");
});

test("the reader and audio keep working under the policy without violations", async ({ page }) => {
  const violations: string[] = [];
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      const store = ((window as unknown as { __csp?: string[] }).__csp ||= []);
      store.push(`${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  for (const path of ["/", "/quran", "/surah/2", "/search?q=mercy", "/privacy"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const found = await page.evaluate(() => (window as unknown as { __csp?: string[] }).__csp ?? []);
    violations.push(...found.map((item) => `${path}: ${item}`));
  }
  expect(violations).toEqual([]);
});
