import { Helmet } from "react-helmet-async";
import type { Story } from "@/types/story";
import { SITE_URL } from "@/lib/site";

const pageTitle = "Startup Suddi Mane | ಭಾರತೀಯ ಸ್ಟಾರ್ಟಪ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಸುದ್ದಿ";
const pageDescription =
  "Startup Suddi Mane ನಲ್ಲಿ ಭಾರತೀಯ ಸ್ಟಾರ್ಟಪ್‌ಗಳ ಪ್ರಮುಖ ಸುದ್ದಿ, ನಿಧಿ ಸಂಗ್ರಹ, ಸ್ಥಾಪಕರ ಕಥೆಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಟ್ರೆಂಡ್‌ಗಳನ್ನು ಪ್ರತಿದಿನ ಓದಿ.";
const logoUrl = `${SITE_URL}/startup-suddi-mane-logo.png`;

type HomeSEOProps = {
  latestArticles?: Pick<Story, "slug" | "title" | "publishedAt">[];
};

export function HomeSEO({ latestArticles = [] }: HomeSEOProps) {
  const articles = [...latestArticles]
    .sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0))
    .slice(0, 10);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph":
      articles.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#latest-stories`,
              name: "ಇತ್ತೀಚಿನ ಸ್ಟಾರ್ಟಪ್ ಸುದ್ದಿ",
              isPartOf: { "@id": `${SITE_URL}/#webpage` },
              itemListElement: articles.map((article, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE_URL}/news/${encodeURIComponent(article.slug)}`,
                name: article.title,
              })),
            },
          ]
        : [],
  };
  const safeStructuredData = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta
        name="keywords"
        content="startup news, Indian startup news, startup funding news, Bengaluru startups, tech news India"
      />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={`${SITE_URL}/`} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Startup Suddi Mane" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={`${SITE_URL}/`} />
      <meta property="og:image" content={logoUrl} />
      <meta property="og:image:alt" content="Startup Suddi Mane" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={logoUrl} />

      <script type="application/ld+json">{safeStructuredData}</script>
    </Helmet>
  );
}
