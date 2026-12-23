import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import { HomeSEO } from "./HomeSEO";

describe("HomeSEO", () => {
  it("sets homepage metadata and lists the 10 latest articles", () => {
    const articles = Array.from({ length: 12 }, (_, index) => ({
      slug: `story-${index + 1}`,
      title: `Story ${index + 1}`,
      publishedAt: new Date(Date.UTC(2026, 10, index + 1)).toISOString(),
    }));
    const html = renderToString(
      <HelmetProvider>
        <HomeSEO latestArticles={articles} />
      </HelmetProvider>,
    );

    expect(html).toContain("<title>Startup Suddi Mane | ಭಾರತೀಯ ಸ್ಟಾರ್ಟಪ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಸುದ್ದಿ</title>");
    expect(html).toContain(
      'name="description" content="Startup Suddi Mane ನಲ್ಲಿ ಭಾರತೀಯ ಸ್ಟಾರ್ಟಪ್‌ಗಳ ಪ್ರಮುಖ ಸುದ್ದಿ, ನಿಧಿ ಸಂಗ್ರಹ, ಸ್ಥಾಪಕರ ಕಥೆಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಟ್ರೆಂಡ್‌ಗಳನ್ನು ಪ್ರತಿದಿನ ಓದಿ."',
    );
    expect(html).toContain('rel="canonical" href="https://startupsuddimane.in/"');
    const jsonLd = html.match(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
    )?.[1];
    if (!jsonLd) throw new Error("Homepage JSON-LD script was not rendered");

    const schema = JSON.parse(jsonLd) as {
      "@graph": { "@type": string; itemListElement?: { position: number; url: string }[] }[];
    };
    const itemList = schema["@graph"].find((item) => item["@type"] === "ItemList");

    expect(itemList?.itemListElement).toHaveLength(10);
    expect(itemList?.itemListElement?.[0]).toMatchObject({
      position: 1,
      url: "https://startupsuddimane.in/news/story-12",
    });
    expect(itemList?.itemListElement?.[9]?.position).toBe(10);
  });
});
