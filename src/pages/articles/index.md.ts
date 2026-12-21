import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../../data/site";

export const GET: APIRoute = async () => {
  const articles = (await getCollection("articles")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const lines = [
    `# ${SITE.name} Articles`,
    "",
    `Canonical URL: ${SITE.url}/articles/`,
    `Operator: ${SITE.legalEntity} (${SITE.country})`,
    "",
    "Practical guides on small-business AI integration, automation costs, self-hosted workflows, and data ownership.",
    "",
    ...articles.flatMap((article) => [
      `## [${article.data.title}](${SITE.url}/articles/${article.id}.md)`,
      "",
      `- **HTML:** ${SITE.url}/articles/${article.id}/`,
      `- **Markdown:** ${SITE.url}/articles/${article.id}.md`,
      `- **Category:** ${article.data.category} | **Published:** ${article.data.pubDate.toISOString().slice(0, 10)} | **Reading time:** ${article.data.readingTime}`,
      `- **Quick Answer:** ${article.data.tldr}`,
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
