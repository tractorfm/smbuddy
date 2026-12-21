import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../data/site";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection("articles")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const lastBuildDate =
    articles.length > 0
      ? (articles[0].data.updatedDate ?? articles[0].data.pubDate).toUTCString()
      : new Date().toUTCString();

  const itemsXml = articles
    .map((article) => {
      const link = `${SITE.url}/articles/${article.id}/`;
      return `    <item>
      <title>${escapeXml(article.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${article.data.pubDate.toUTCString()}</pubDate>
      <category>${escapeXml(article.data.category)}</category>
      <description>${escapeXml(article.data.description)}</description>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.name} – Practical AI Integration Guides`)}</title>
    <link>${SITE.url}/articles/</link>
    <description>${escapeXml(SITE.defaultDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
