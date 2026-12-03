import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildFeatureFlags } from "../../lib/features";
import { footerNav, primaryNav, visibleLinks } from "../../lib/site-config";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  it("renders the brand and core reading links", () => {
    const markup = renderToStaticMarkup(createElement(SiteHeader, { links: visibleLinks(primaryNav, buildFeatureFlags({})) }));
    expect(markup).toContain('aria-label="Qiraat Hub home"');
    expect(markup).toContain('href="/quran"');
    expect(markup).toContain('href="/juz"');
  });

  it("omits links whose features are disabled", () => {
    const flags = buildFeatureFlags({ search: "false", bookmarks: "false", notes: "false" });
    const markup = renderToStaticMarkup(createElement(SiteHeader, { links: visibleLinks(primaryNav, flags) }));
    expect(markup).not.toContain('href="/search"');
    expect(markup).not.toContain('href="/bookmarks"');
    expect(markup).toContain('href="/quran"');
  });
});

describe("SiteFooter", () => {
  it("always links to the legal pages", () => {
    const markup = renderToStaticMarkup(
      createElement(SiteFooter, { links: visibleLinks(footerNav, buildFeatureFlags({})), year: 2026 }),
    );
    expect(markup).toContain("© 2026 Qiraat Hub");
    for (const href of ["/privacy", "/terms", "/cookies", "/disclaimer"]) expect(markup).toContain(`href="${href}"`);
    expect(markup).not.toContain('href="/about"');
  });

  it("adds only enabled informational pages", () => {
    const flags = buildFeatureFlags({ pageAbout: "true", pageContact: "true" });
    const markup = renderToStaticMarkup(createElement(SiteFooter, { links: visibleLinks(footerNav, flags), year: 2026 }));
    expect(markup).toContain('href="/about"');
    expect(markup).toContain('href="/contact"');
    expect(markup).not.toContain('href="/sponsor"');
  });
});
