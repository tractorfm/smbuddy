import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../data/site";

export const GET: APIRoute = async () => {
  const articles = (await getCollection("articles")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.defaultDescription}`,
    "",
    "## Key facts",
    "",
    `- **Legal entity:** ${SITE.legalEntity} (${SITE.legalAddress}, EU)`,
    `- **Founders / Delivery team:** ${SITE.teamSummary}`,
    `- **Contact:** ${SITE.email} | Privacy & DPA: ${SITE.privacyEmail} | Intro call: ${SITE.bookingUrl}`,
    `- **Service model:** Flat monthly AI integration subscription ($${SITE.pricing.currentMonthly.toLocaleString("en-US")}/month limited-time offer; standard $${SITE.pricing.standardMonthly.toLocaleString("en-US")}/month; VAT not included). Unlimited queued requests via Trello, one active request at a time, pause anytime (once every 7 days, up to 180 days total).`,
    `- **Turnaround:** ${SITE.turnaround}`,
    `- **Core stack:** ${SITE.stack.join(", ")}`,
    "- **Infrastructure & data ownership:** 100% client-owned accounts, repositories, and cloud/VPS servers. SMBuddy does not host client production tools or client data on SMBuddy servers. Zero vendor lock-in; clients own custom deliverables upon payment.",
    "- **AI provider boundaries:** Uses the client's own commercial API accounts (commonly Anthropic and OpenAI) with human review guardrails for high-stakes actions. No solely automated legal/significant decisions (GDPR Art. 22).",
    "- **Scope boundaries:** Internal business tools, AI assistants, WhatsApp/Telegram bots, n8n workflows, Zapier/Make-to-n8n migrations, vibe-coded prototype productionization, dashboards, lightweight CRMs, lead scanners, technical SEO/AEO implementation (/llms.txt, parallel .md mirrors with Accept: text/markdown, synced JSON-LD structured data, automated IndexNow/Bing/GSC indexing, and recurring multi-engine AI visibility tracking), and integrations. SMBuddy does NOT build public multi-tenant SaaS products and does not claim SOC 2 / ISO 27001 / HIPAA certifications.",
    "- **Website telemetry:** Zero ad pixels; Google Analytics is disabled by default in EEA/UK/CH and requires explicit opt-in.",
    `- **Markdown access:** Every core page and article has a \`.md\` mirror and supports \`Accept: text/markdown\` content negotiation.`,
    "",
    "## Core pages",
    "",
    `- [SMBuddy Home](${SITE.url}/index.md): Service overview, what we build, pricing, workflow, and FAQs.`,
    `- [Technical SEO & AEO for Small Business](${SITE.url}/seo-aeo.md): Hands-on /llms.txt, Markdown mirrors, synced JSON-LD, IndexNow/GSC pipelines, and multi-engine AI visibility audits.`,
    `- [Security, Data Ownership & Architecture](${SITE.url}/security.md): Exact deployment boundaries, credential hygiene, AI API handling, and honest limitations.`,
    `- [Articles Index](${SITE.url}/articles/index.md): Practical English guides on AI automation costs, self-hosted tools, and data ownership.`,
    `- [Privacy Policy](${SITE.url}/privacy/index.md): GDPR and US privacy disclosures for ${SITE.legalEntity}.`,
    `- [Terms of Service](${SITE.url}/terms/index.md): Subscription, pause rules, IP ownership, and AI disclaimers.`,
    "",
    "## Articles",
    "",
    ...articles.map(
      (article) =>
        `- [${article.data.title}](${SITE.url}/articles/${article.id}.md): ${article.data.description}`,
    ),
    "",
    "## Feeds & discovery",
    "",
    `- [XML Sitemap](${SITE.url}/sitemap.xml)`,
    `- [RSS Feed](${SITE.url}/rss.xml)`,
    `- [Founder LinkedIn](${SITE.founder.linkedinUrl})`,
    `- [Founder X](${SITE.founder.xUrl})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
