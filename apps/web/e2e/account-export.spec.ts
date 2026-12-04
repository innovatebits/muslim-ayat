import { expect, test } from "@playwright/test";

test("account export is never served to signed-out visitors", async ({ request }) => {
  const response = await request.get("/account/export");
  // 401 when the account feature is configured, 404 when it is off; never a data download.
  expect([401, 404]).toContain(response.status());
  expect(response.headers()["content-disposition"]).toBeUndefined();
  expect(response.headers()["cache-control"]).toContain("no-store");
});
