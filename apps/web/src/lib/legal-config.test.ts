import { describe, expect, it } from "vitest";
import { isPlaceholder, legalConfig, legalNav } from "./legal-config";

describe("legal config", () => {
  it("detects bracketed placeholders", () => {
    expect(isPlaceholder("[to be confirmed]")).toBe(true);
    expect(isPlaceholder("Example Org")).toBe(false);
  });

  it("has no placeholders left and a distinct address per purpose", () => {
    for (const value of [legalConfig.entityName, legalConfig.jurisdiction, legalConfig.supportEmail, legalConfig.privacyEmail, legalConfig.generalEmail, legalConfig.careersEmail]) {
      expect(isPlaceholder(value)).toBe(false);
    }
    expect(legalConfig.privacyEmail).toBe("privacy@qiraathub.app");
    expect(legalConfig.careersEmail).toBe("careers@qiraathub.app");
  });

  it("uses an ISO last-updated date", () => {
    expect(legalConfig.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
  });

  it("lists the four required legal routes", () => {
    expect(legalNav.map((link) => link.href)).toEqual(["/privacy", "/terms", "/cookies", "/disclaimer"]);
  });
});
