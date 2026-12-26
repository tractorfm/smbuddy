import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { HOMEPAGE_FAQS, SITE, WHAT_WE_BUILD } from "../data/site";

export const GET: APIRoute = async () => {
  const articles = (await getCollection("articles")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const lines: string[] = [
    `# ${SITE.name} – ${SITE.tagline}`,
    "",
    `> ${SITE.defaultDescription}`,
    "",
    `Canonical URL: ${SITE.url}/`,
    `Operator: ${SITE.legalEntity} (${SITE.legalAddress})`,
    `Founders / Delivery Team: ${SITE.teamSummary}`,
    `Contact: ${SITE.email} | Booking: ${SITE.bookingUrl}`,
    "",
    "## Key Facts",
    "",
    `- **Pricing:** $${SITE.pricing.currentMonthly.toLocaleString("en-US")}/month limited-time offer (standard $${SITE.pricing.standardMonthly.toLocaleString("en-US")}/month), VAT not included. Flat monthly subscription, no long-term contracts.`,
    `- **Pause policy:** ${SITE.pricing.pauseTerms}`,
    `- **Workflow:** ${SITE.workflow}`,
    `- **Turnaround:** ${SITE.turnaround}`,
    "- **Ownership & Data Residency:** Everything is built and deployed inside your own accounts and infrastructure (zero vendor lock-in; SMBuddy does not host client production tools or client business data on SMBuddy servers).",
    `- **Core Stack:** ${SITE.stack.join(", ")}.`,
    "- **Scope Boundary:** Practical internal tools, AI assistants, chat bots, and workflow automations. SMBuddy does not build public-facing multi-tenant SaaS products.",
    "",
    "## What SMBuddy Builds",
    "",
    ...WHAT_WE_BUILD.map((item) => `- **${item.title}:** ${item.summary}`),
    "",
    "## How It Works",
    "",
    "1. **Book intro call:** 20–25 minutes to map your stack, goals, and highest-ROI first automation.",
    "2. **Get your workspace:** Shared Trello board as your async command center.",
    "3. **Submit requests:** Unlimited queued tasks; one active request at a time for speed and quality.",
    "4. **Build and iterate:** Incremental updates shipped frequently, reviewed asynchronously.",
    "5. **Handoff and own it:** Full documentation, credentials kept in your stack, and a short usage guide.",
    "6. **Pause or repeat:** Queue the next automation or pause billing for up to 180 days.",
    "",
    "## Frequently Asked Questions",
    "",
    ...HOMEPAGE_FAQS.flatMap((faq) => [`### ${faq.q}`, "", faq.a, ""]),
    "## Practical Guides & Articles",
    "",
    ...articles.map(
      (a) =>
        `- [${a.data.title}](${SITE.url}/articles/${a.id}.md) (${SITE.url}/articles/${a.id}/) — ${a.data.description}`,
    ),
    "",
    "## Documentation & Policies",
    "",
    `- [Technical SEO & AEO for Small Business](${SITE.url}/seo-aeo.md) (${SITE.url}/seo-aeo/)`,
    `- [Security, Data Ownership & Architecture](${SITE.url}/security.md) (${SITE.url}/security/)`,
    `- [Privacy Policy](${SITE.url}/privacy/index.md) (${SITE.url}/privacy/)`,
    `- [Terms of Service](${SITE.url}/terms/index.md) (${SITE.url}/terms/)`,
    `- [LLMs Index](${SITE.url}/llms.txt)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
