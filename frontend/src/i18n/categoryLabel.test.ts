import { describe, expect, it } from "vitest";
import i18n from "./index";
import { formatCategorySlug, getCategoryLabel } from "./categoryLabel";

describe("formatCategorySlug", () => {
  it("formats hyphenated slugs and preserves common acronyms", () => {
    expect(formatCategorySlug("ipo-markets")).toBe("IPO Markets");
  });

  it("uses localized labels when present and readable fallbacks for new categories", () => {
    expect(getCategoryLabel("funding", i18n.t)).toBe("ನಿಧಿ ಸಂಗ್ರಹ");
    expect(getCategoryLabel("ipo-markets", i18n.t)).toBe("ಐಪಿಒಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆಗಳು");
    expect(getCategoryLabel("ipo-markets", i18n.t, "ipo-markets")).toBe("ಐಪಿಒಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆಗಳು");
  });

  it("provides Kannada labels for every built-in category", () => {
    const categorySlugs = [
      "funding",
      "launches",
      "ai",
      "fintech",
      "founders",
      "ipo-markets",
      "policy",
    ];

    for (const language of ["kn"]) {
      const translate = i18n.getFixedT(language);
      for (const slug of categorySlugs) {
        const label = getCategoryLabel(slug, translate);
        expect(label.length, `${language} translation for ${slug}`).toBeGreaterThan(0);
      }
      expect(getCategoryLabel("saas", translate)).toBe("SaaS");
    }
  });
});
