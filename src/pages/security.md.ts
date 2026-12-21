import type { APIRoute } from "astro";
import { SITE } from "../data/site";

export const GET: APIRoute = async () => {
  const md = `# Security, Data Ownership & Architecture – ${SITE.name}

Canonical URL: ${SITE.url}/security/
Operator: ${SITE.legalEntity} (${SITE.legalAddress})
Contact: ${SITE.email} | Privacy & DPA: ${SITE.privacyEmail}

## Summary

- **Infrastructure:** 100% client-owned accounts, repositories, and cloud/VPS infrastructure. SMBuddy does not host client production tools or client business data on SMBuddy servers.
- **Deliverable ownership:** Upon full payment, clients own custom deliverables, configurations, and scripts built for them. Zero vendor lock-in — workflows keep running even if the subscription is paused or cancelled.
- **Delivery team:** ${SITE.teamSummary} Not outsourced to anonymous freelancer marketplaces.
- **Legal entity & jurisdiction:** Operated by ${SITE.legalEntity} (${SITE.legalAddress}, EU). GDPR-aligned processing; Data Processing Agreement (DPA) available on request via ${SITE.privacyEmail}. Terms governed by the laws of ${SITE.governingLaw}.

## 1. Deployment Architecture & Where Data Lives

- **n8n automation workflows:** Deployed on your own self-hosted VPS (e.g., Hetzner, DigitalOcean, AWS, or your chosen EU/US cloud) or your own n8n Cloud account.
- **AI assistants & agents:** Built with OpenClaw, chatcode.dev, and direct API integrations inside your stack.
- **Platform integrations:** Connected directly to your Google Workspace, Slack, WhatsApp Business Cloud API, Telegram Bot API, Stripe, and CRM accounts.
- **Handoff documentation:** Every completed task includes architecture notes, environment variable inventories, and a usage guide.

## 2. Access Control & Credential Hygiene

- Least-privilege collaborator accounts or scoped API tokens rather than shared root credentials.
- Secrets stored in environment variables or client secret managers — never hardcoded in source code or committed to Git.
- Instant revocation: clients retain full admin ownership and can revoke SMBuddy access at any pause or offboarding point without breaking running automations.

## 3. AI Model Providers & Data Boundaries

- Workflows connect through the client's own commercial API accounts (commonly Anthropic and OpenAI, or other client-approved providers).
- Using direct commercial API keys avoids consumer chat account mixing and applies your provider's API data-handling and zero-training policies directly.
- Human review and approval guardrails are built into high-stakes workflows (customer communications, financial operations, legal/compliance steps, destructive data operations).
- GDPR Article 22: SMBuddy does not operate solely automated decision-making with legal or similarly significant effects without meaningful human involvement.

## 4. Public Website Telemetry

- Zero advertising pixels or retargeting cookies on smbuddy.co.
- Google Analytics is disabled by default in EEA, UK, and Switzerland and loads only after explicit user consent (region checked via \`/api/consent-region\`).

## 5. Honest Scope & Limitations

- **Not a SaaS dev shop:** SMBuddy builds internal tools, assistants, bots, and operational automations — not public multi-tenant SaaS products.
- **No formal compliance certifications claimed:** SMBuddy does not claim SOC 2 Type II, ISO 27001, or HIPAA certification, and does not provide legal, tax, or compliance advice.
- **No 24/7 enterprise SLA by default:** Async Trello workflow, one active request at a time, best-effort delivery (first meaningful result typically in 24–48 hours for clear requests).
- **Client infrastructure costs:** Ongoing hosting, server backups, and AI API token bills belong to the client's accounts (SMBuddy can configure automated backups and monitoring as tasks in your queue).

## Related Links

- [SMBuddy Overview](${SITE.url}/index.md)
- [Articles](${SITE.url}/articles/index.md)
- [Privacy Policy](${SITE.url}/privacy/index.md)
- [Terms of Service](${SITE.url}/terms/index.md)
- [LLMs Index](${SITE.url}/llms.txt)
`;

  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
