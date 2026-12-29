# SMBuddy — Subscription AI Integration for Small Business

Official website and public content repository for **[SMBuddy](https://smbuddy.co/)** — practical AI integration, workflow automation, and personalized AI-built internal tools for small businesses on a flat monthly subscription.

- **Website:** https://smbuddy.co/
- **Technical SEO & AEO for Small Business:** https://smbuddy.co/seo-aeo/
- **Security, Data Ownership & Architecture:** https://smbuddy.co/security/
- **Practical AI Guides (Articles):** https://smbuddy.co/articles/
- **Machine-Readable Site Index (`/llms.txt`):** https://smbuddy.co/llms.txt
- **Book a 20-min Intro Call:** https://cal.com/smbuddy/intro
- **Contact:** hey@smbuddy.co (Privacy / DPA: privacy@smbuddy.co)

---

## Key Facts

- **Operator / Legal Entity:** Holy Traction OÜ (`Sepapaja tn 6, 15551 Tallinn, Estonia`, EU)
- **Delivery Team:** [Boris Karulin](https://linkedin.com/in/borkasm/) ([@karulin](https://x.com/karulin)) and Kirill L. — senior engineers with 15+ years of hands-on IT experience (not outsourced to anonymous freelancers)
- **Pricing:** Flat monthly subscription — **$6,000/month** limited-time offer (standard $7,500/month), VAT not included; pause up to once every 7 days for up to 180 days total
- **Workflow:** Async-first via shared Trello board; unlimited queued requests, one active request at a time; first meaningful working result typically in **24–48 hours**
- **100% Client-Owned Infrastructure:** Every workflow, AI assistant, bot, and dashboard is deployed inside your own accounts, repositories, and cloud/VPS servers (zero vendor lock-in; SMBuddy does not host client production tools or business data on SMBuddy servers)
- **Core Stack:** OpenClaw, [chatcode.dev](https://chatcode.dev/), self-hosted n8n, WhatsApp Business Cloud API, Telegram Bot API, Google Workspace, Slack, Stripe, OpenAI API, Anthropic API
- **Scope Boundaries:** Internal tools, AI assistants, WhatsApp/Telegram bots, n8n automations, lightweight CRMs, dashboards, and SEO/AEO workers. SMBuddy does **not** build public multi-tenant SaaS products and does not claim SOC 2 / ISO 27001 / HIPAA certifications.

---

## Published Practical Guides

- [AI Invoice & Receipt Triage for Small Businesses](https://smbuddy.co/articles/ai-invoice-receipt-triage-automation-small-business/) ([`.md`](https://smbuddy.co/articles/ai-invoice-receipt-triage-automation-small-business.md))
- [EU Small-Business GDPR Checklist for OpenAI and Anthropic API Workflows (2026)](https://smbuddy.co/articles/gdpr-checklist-openai-anthropic-api-european-smb/) ([`.md`](https://smbuddy.co/articles/gdpr-checklist-openai-anthropic-api-european-smb.md))
- [Automated B2B Lead Scanners & Enrichment Pipelines Without Spam](https://smbuddy.co/articles/automated-b2b-lead-enrichment-scanners-without-spam/) ([`.md`](https://smbuddy.co/articles/automated-b2b-lead-enrichment-scanners-without-spam.md))
- [Turning Vibe-Coded AI Prototypes Into Production Internal Tools](https://smbuddy.co/articles/vibe-coding-to-production-internal-tools-small-business/) ([`.md`](https://smbuddy.co/articles/vibe-coding-to-production-internal-tools-small-business.md))
- [How to Migrate Off a $400+/Month Zapier or Make Bill to Hardened Self-Hosted n8n](https://smbuddy.co/articles/migrate-zapier-make-to-self-hosted-n8n-playbook/) ([`.md`](https://smbuddy.co/articles/migrate-zapier-make-to-self-hosted-n8n-playbook.md))
- [Building a Live Stripe + CRM Founder Dashboard Inside Your Own Stack](https://smbuddy.co/articles/stripe-live-revenue-churn-dashboard-without-bi-bloat/) ([`.md`](https://smbuddy.co/articles/stripe-live-revenue-churn-dashboard-without-bi-bloat.md))
- [How to Build a Private AI Executive Assistant for Gmail Triage and Daily Briefings](https://smbuddy.co/articles/private-gmail-telegram-daily-founder-briefing-ai-assistant/) ([`.md`](https://smbuddy.co/articles/private-gmail-telegram-daily-founder-briefing-ai-assistant.md))
- [Comparing EU Subscription AI Integration Partners (2026)](https://smbuddy.co/articles/eu-gdpr-ai-integration-partners-comparison-2026/) ([`.md`](https://smbuddy.co/articles/eu-gdpr-ai-integration-partners-comparison-2026.md))
- [From Rigid SaaS to Personalized AI-Built Software](https://smbuddy.co/articles/from-saas-to-personalized-ai-software/) ([`.md`](https://smbuddy.co/articles/from-saas-to-personalized-ai-software.md))
- [Personalized SEO & AEO for Small Businesses](https://smbuddy.co/articles/small-business-seo-aeo-ai-visibility-guide/) ([`.md`](https://smbuddy.co/articles/small-business-seo-aeo-ai-visibility-guide.md))
- [Fixing Broken Small-Business Data Flows: AI Pipelines & Lightweight CRMs](https://smbuddy.co/articles/lightweight-crm-ai-data-flow-automation-small-business/) ([`.md`](https://smbuddy.co/articles/lightweight-crm-ai-data-flow-automation-small-business.md))
- [AI Automation Agency vs. In-House Engineer vs. Subscription Integration (2026 Cost & ROI Guide)](https://smbuddy.co/articles/ai-automation-agency-vs-in-house-vs-subscription/) ([`.md`](https://smbuddy.co/articles/ai-automation-agency-vs-in-house-vs-subscription.md))
- [Self-Hosted n8n vs. Zapier vs. Make for Small Business Automation](https://smbuddy.co/articles/self-hosted-n8n-vs-zapier-vs-make-small-business/) ([`.md`](https://smbuddy.co/articles/self-hosted-n8n-vs-zapier-vs-make-small-business.md))
- [How Small Businesses Deploy AI Agents on WhatsApp, Telegram, and Email](https://smbuddy.co/articles/whatsapp-telegram-ai-agents-small-business-guide/) ([`.md`](https://smbuddy.co/articles/whatsapp-telegram-ai-agents-small-business-guide.md))
- [Why Small Businesses Get Trapped by AI Agencies—and How to Own Your AI Stack](https://smbuddy.co/articles/own-your-ai-stack-avoid-vendor-lock-in/) ([`.md`](https://smbuddy.co/articles/own-your-ai-stack-avoid-vendor-lock-in.md))

---

## Technical SEO & AEO Architecture in This Repo

This site is built with **Astro** (`output: "static"`) and deployed on **Cloudflare Pages** with AI-crawler-friendly conventions baked in:

- **Parallel Markdown Mirrors + Edge Negotiation:** Every core page and article generates a static `.md` mirror (`src/pages/*.md.ts`, `src/pages/articles/[slug].md.ts`), and `functions/_middleware.js` serves Markdown automatically whenever a client sends `Accept: text/markdown` (`Vary: Accept`).
- **Auto-Generated Discovery Files:** `/llms.txt` (`src/pages/llms.txt.ts`), `/sitemap.xml` (`src/pages/sitemap.xml.ts`), `/rss.xml` (`src/pages/rss.xml.ts`), and `public/robots.txt`.
- **Synced JSON-LD Structured Data:** Centralized in `src/data/site.ts` (`Organization`, `WebSite`, `Service`/`Offer`, `FAQPage`, `Article`, `CollectionPage`, `BreadcrumbList`).
- **Canonical Host Enforcement:** `functions/_middleware.js` permanently redirects legacy `smbuddy-landing.pages.dev` and `www.smbuddy.co` hosts to `https://smbuddy.co` and emits `X-Robots-Tag: noindex, nofollow` on preview deployments.
- **Privacy-First Telemetry:** Zero ad pixels; optional Google Analytics is geo-gated at the edge (`functions/api/consent-region.js`) and disabled by default in EEA/UK/CH without explicit opt-in.

---

## Local Development

```sh
npm ci
npm run dev       # Local dev server at http://localhost:4321
npm run build     # Build static site to ./dist/
npx astro check   # Type-check Astro & TypeScript files
```
