import type { APIRoute } from "astro";
import { SITE } from "../data/site";

export const GET: APIRoute = async () => {
  const md = `# Technical SEO & AEO (AI Visibility) for Small Business – ${SITE.name}

Canonical URL: ${SITE.url}/seo-aeo/
Operator: ${SITE.legalEntity} (${SITE.legalAddress})
Contact: ${SITE.email} | Booking: ${SITE.bookingUrl}

## Summary

SMBuddy implements modern technical SEO and Answer Engine Optimization (AEO / GEO) directly inside your repository and hosting infrastructure so your small business gets crawled, indexed, and cited accurately by Google, Bing, ChatGPT, Claude, Perplexity, Grok, and Google AI Mode.

## What We Build & Configure

1. **Parallel Markdown Mirrors & Edge Content Negotiation:** Static \`.md\` mirrors for every core page and article plus Cloudflare/edge \`Accept: text/markdown\` negotiation (\`Vary: Accept\`).
2. **Dynamic \`/llms.txt\` & AI Crawler Verification:** Auto-generated \`/llms.txt\` with canonical key facts, clean \`robots.txt\` welcoming Googlebot/Bingbot/GPTBot/OAI-SearchBot/ClaudeBot/PerplexityBot, and verification that WAF/Cloudflare rules aren't silently blocking AI bots with \`HTTP 403\`.
3. **Synced JSON-LD Structured Data:** Single-source-of-truth \`Organization\`, \`WebSite\`, \`Service\`/\`Offer\`, \`FAQPage\`, \`Article\`, and \`BreadcrumbList\` schemas.
4. **Entity Trust & Architecture Pages:** Visible legal entity, team attribution, and contact info in the footer plus a dedicated \`/security/\` or \`/how-it-works/\` page with concrete specs and honest limitations.
5. **Automated Indexing & Monitoring Workers:** Auto-generated \`sitemap.xml\` and \`rss.xml\`, IndexNow key hosting and post-deploy submission, Bing Webmaster API, and Google Search Console inspection.
6. **Narrow Pain-Point Guides & Multi-Engine AI Audits:** Demand-backed articles structured for extraction (Quick Answer TL;DR, fair comparison tables, structured FAQs) plus repeatable blank-context AI visibility audits across ChatGPT, Perplexity, Claude, Grok, and Google AI Mode.

## Pricing & Ownership

- Included in SMBuddy's flat monthly subscription ($${SITE.pricing.currentMonthly.toLocaleString("en-US")}/month limited-time offer; standard $${SITE.pricing.standardMonthly.toLocaleString("en-US")}/month; VAT excluded).
- Pause anytime (once every 7 days, up to 180 days total).
- 100% client-owned code, repositories, and infrastructure — zero agency lock-in.

## Related Pages

- [SMBuddy Home](${SITE.url}/index.md)
- [Security, Data Ownership & Architecture](${SITE.url}/security.md)
- [Personalized SEO & AEO Guide](${SITE.url}/articles/small-business-seo-aeo-ai-visibility-guide.md)
- [LLMs Index](${SITE.url}/llms.txt)
`;

  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
