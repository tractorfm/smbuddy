import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../data/site";

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection("articles")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const latestArticleDate =
    articles.length > 0
      ? (articles[0].data.updatedDate ?? articles[0].data.pubDate)
          .toISOString()
          .slice(0, 10)
      : new Date().toISOString().slice(0, 10);

  const urls: SitemapEntry[] = [
    {
      loc: `${SITE.url}/`,
      lastmod: latestArticleDate,
      changefreq: "weekly",
      priority: "1.0",
    },
    {
      loc: `${SITE.url}/seo-aeo/`,
      lastmod: latestArticleDate,
      changefreq: "monthly",
      priority: "0.9",
    },
    {
      loc: `${SITE.url}/security/`,
      lastmod: latestArticleDate,
      changefreq: "monthly",
      priority: "0.9",
    },
    {
      loc: `${SITE.url}/articles/`,
      lastmod: latestArticleDate,
      changefreq: "weekly",
      priority: "0.9",
    },
    ...articles.map((article) => ({
      loc: `${SITE.url}/articles/${article.id}/`,
      lastmod: (article.data.updatedDate ?? article.data.pubDate)
        .toISOString()
        .slice(0, 10),
      changefreq: "monthly",
      priority: "0.8",
    })),
    {
      loc: `${SITE.url}/privacy/`,
      lastmod: "2026-02-16",
      changefreq: "yearly",
      priority: "0.3",
    },
    {
      loc: `${SITE.url}/terms/`,
      lastmod: "2026-02-16",
      changefreq: "yearly",
      priority: "0.3",
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
