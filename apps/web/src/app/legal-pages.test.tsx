import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CookiesPage from "./cookies/page";
import DisclaimerPage from "./disclaimer/page";
import PrivacyPage from "./privacy/page";
import TermsPage from "./terms/page";

describe("legal pages", () => {
  const pages = [
    ["Privacy Policy", PrivacyPage],
    ["Terms of Use", TermsPage],
    ["Cookies and Storage Notice", CookiesPage],
    ["Content Disclaimer", DisclaimerPage],
  ] as const;

  it.each(pages)("renders %s with a heading, date and draft notice", (heading, Page) => {
    const markup = renderToStaticMarkup(createElement(Page));
    expect(markup).toContain(`>${heading}</h1>`);
    expect(markup).toContain("Last updated:");
    expect(markup).toContain("Draft pending legal review");
  });

  it("does not promise self-service deletion or analytics", () => {
    const privacy = renderToStaticMarkup(createElement(PrivacyPage));
    expect(privacy).toContain("not available yet");
    expect(privacy).toContain("do not currently use analytics");
  });

  it("discloses that content rights are not cleared", () => {
    const disclaimer = renderToStaticMarkup(createElement(DisclaimerPage));
    expect(disclaimer).toContain("no clearance is claimed");
  });
});
