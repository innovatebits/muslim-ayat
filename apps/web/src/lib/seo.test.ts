import { describe, expect, it } from "vitest";
import { buildFeatureFlags } from "./features";
import { buildSitemapEntries, privateRoutes } from "./seo";

const origin = "https://example.test";

describe("buildSitemapEntries", () => {
  it("lists the reader, every surah and the always-on legal pages", () => {
    const urls = buildSitemapEntries(114, buildFeatureFlags({}), origin).map((entry) => entry.url);
    expect(urls).toContain(`${origin}/`);
    expect(urls).toContain(`${origin}/quran`);
    expect(urls).toContain(`${origin}/juz`);
    expect(urls).toContain(`${origin}/surah/1`);
    expect(urls).toContain(`${origin}/surah/114`);
    expect(urls.filter((url) => url.includes("/surah/"))).toHaveLength(114);
    for (const path of ["/privacy", "/terms", "/cookies", "/disclaimer"]) expect(urls).toContain(`${origin}${path}`);
  });

  it("omits disabled informational pages and includes them once enabled", () => {
    const off = buildSitemapEntries(1, buildFeatureFlags({}), origin).map((entry) => entry.url);
    expect(off).not.toContain(`${origin}/contact`);
    const on = buildSitemapEntries(1, buildFeatureFlags({ pageContact: "true" }), origin).map((entry) => entry.url);
    expect(on).toContain(`${origin}/contact`);
  });

  it("never advertises private routes", () => {
    const urls = buildSitemapEntries(114, buildFeatureFlags({ pageAbout: "true" }), origin).map((entry) => entry.url);
    for (const route of privateRoutes) {
      expect(urls.some((url) => url.startsWith(`${origin}${route}`))).toBe(false);
    }
  });
});
