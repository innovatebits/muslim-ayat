import { describe, expect, it } from "vitest";
import { getPublicStudyAyah, getStudyAyah, getStudySources } from "./study";

describe("Quran study resource access", () => {
  it("returns separately attributed tafsir and English word glosses", () => {
    const ayah = getStudyAyah(1, 1);

    expect(ayah?.tafsir.length).toBeGreaterThan(100);
    expect(ayah?.words[0]).toMatchObject({ number: 1, gloss: "In (the) name" });
    expect(ayah?.sources.tafsir.rightsReview.reviewStatus).toBe("unreviewed");
    expect(ayah?.sources.wordByWord.rightsReview.reviewStatus).toBe("unreviewed");
  });

  it("returns a public study payload without internal rights-review metadata", () => {
    const publicAyah = getPublicStudyAyah(1, 1);
    expect(publicAyah?.sources.tafsir.url).toBe("https://qul.tarteel.ai/resources/tafsir");
    expect(publicAyah?.sources.wordByWord.url).toBe("https://qul.tarteel.ai/resources/translation/92");
    const serialized = JSON.stringify(publicAyah);
    expect(serialized).not.toContain("rightsReview");
    expect(serialized).not.toContain("license");
    expect(serialized).not.toContain("attributionNote");
    expect(serialized).not.toContain("unreviewed");
    expect(serialized).not.toContain("unknown");
  });

  it("leaves missing word glosses empty instead of filling them", () => {
    const ayah = getStudyAyah(2, 181);

    expect(ayah?.missingGlossNumbers).toContain(4);
    expect(ayah?.words.find((word) => word.number === 4)?.gloss).toBeNull();
  });

  it("rejects invalid Quran references and exposes study source records", () => {
    expect(getStudyAyah(1, 8)).toBeUndefined();
    expect(getStudySources()).toMatchObject([
      { kind: "tafsir", source: { rightsReview: { reviewStatus: "unreviewed" } } },
      {
        kind: "word-by-word-translation",
        source: { rightsReview: { reviewStatus: "unreviewed" } },
      },
    ]);
  });
});