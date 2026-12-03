import { describe, expect, it } from "vitest";
import { isPlaceholder, legalConfig, legalNav } from "./legal-config";

describe("legal config", () => {
  it("detects bracketed placeholders", () => {
    expect(isPlaceholder("[to be confirmed]")).toBe(true);
    expect(isPlaceholder("Example Org")).toBe(false);
  });

  it("uses an ISO last-updated date", () => {
    expect(legalConfig.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
  });

  it("lists the four required legal routes", () => {
    expect(legalNav.map((link) => link.href)).toEqual(["/privacy", "/terms", "/cookies", "/disclaimer"]);
  });
});
