import { describe, expect, it } from "vitest";
import {
  buildFeatureFlags,
  featureFlags,
  isFeatureEnabled,
  parseFlag,
  protectedCapabilities,
} from "./features";

describe("parseFlag", () => {
  it("uses the default when unset, empty or unrecognised", () => {
    expect(parseFlag(undefined, true)).toBe(true);
    expect(parseFlag(undefined, false)).toBe(false);
    expect(parseFlag("", true)).toBe(true);
    expect(parseFlag("maybe", false)).toBe(false);
    expect(parseFlag("fasle", true)).toBe(true);
  });

  it("accepts documented true and false spellings case-insensitively", () => {
    for (const value of ["true", "TRUE", " 1 ", "yes", "on"]) expect(parseFlag(value, false)).toBe(true);
    for (const value of ["false", "False", "0", "no", " OFF "]) expect(parseFlag(value, true)).toBe(false);
  });
});

describe("feature flags", () => {
  it("enables existing optional capabilities by default", () => {
    const flags = buildFeatureFlags({});
    expect(flags.translations).toBe(true);
    expect(flags.mushafLayout).toBe(true);
    expect(flags.surahHeaders).toBe(true);
    expect(flags.bookmarks).toBe(true);
    expect(flags.authMicrosoft).toBe(true);
    expect(flags.authPasswordReset).toBe(true);
  });

  it("keeps new public pages off until they are enabled", () => {
    const flags = buildFeatureFlags({});
    for (const key of [
      "pageAbout",
      "pageFaq",
      "pageContact",
      "pageSponsor",
      "pageCareers",
      "pageInternships",
      "pageChangelog",
      "announcementBanner",
    ] as const) {
      expect(flags[key]).toBe(false);
    }
    expect(buildFeatureFlags({ pageAbout: "true" }).pageAbout).toBe(true);
  });

  it("lets a flag be disabled independently", () => {
    const flags = buildFeatureFlags({ bookmarks: "false" });
    expect(flags.bookmarks).toBe(false);
    expect(flags.notes).toBe(true);
  });

  it("does not expose protected core capabilities as flags", () => {
    const keys = Object.keys(featureFlags);
    for (const capability of protectedCapabilities) expect(keys).not.toContain(capability);
    expect(keys).not.toContain("legalPages");
    expect(keys).not.toContain("quranReader");
  });

  it("exposes a typed lookup for application gates", () => {
    expect(isFeatureEnabled("search")).toBe(featureFlags.search);
    expect(isFeatureEnabled("authEmailOtp")).toBe(featureFlags.authEmailOtp);
  });
});
