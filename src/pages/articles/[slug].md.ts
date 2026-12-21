import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { SITE } from "../../data/site";

export async function getStaticPaths() {
  const articles = await getCollection("articles");
  return articles.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props as { entry: CollectionEntry<"articles"> };
  const pubIso = entry.data.pubDate.toISOString().slice(0, 10);
  const updIso = (entry.data.updatedDate ?? entry.data.pubDate)
    .toISOString()
    .slice(0, 10);

  const lines: string[] = [
    `# ${entry.data.title}`,
    "",
    `> ${entry.data.tldr}`,
    "",
    `- **Canonical URL:** ${SITE.url}/articles/${entry.id}/`,
    `- **Markdown URL:** ${SITE.url}/articles/${entry.id}.md`,
    `- **Author:** ${entry.data.author} (${SITE.founder.role}, ${SITE.founder.linkedinUrl})`,
    `- **Publisher:** ${SITE.name} (${SITE.legalEntity}, ${SITE.country})`,
    `- **Category:** ${entry.data.category}`,
    `- **Published:** ${pubIso} | **Updated:** ${updIso} | **Reading time:** ${entry.data.readingTime}`,
    `- **Tags:** ${entry.data.tags.join(", ")}`,
    "",
    "---",
    "",
    (entry.body ?? "").trim(),
  ];

  if (entry.data.faqs.length > 0) {
    lines.push("", "## Frequently Asked Questions", "");
    for (const faq of entry.data.faqs) {
      lines.push(`### ${faq.q}`, "", faq.a, "");
    }
  }

  lines.push(
    "---",
    "",
    `Published by **${SITE.name}** (${SITE.legalEntity}, ${SITE.legalAddress}).`,
    `Need practical AI workflows built inside your own stack? Book a 20-minute intro call at ${SITE.bookingUrl} or email ${SITE.email}.`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
