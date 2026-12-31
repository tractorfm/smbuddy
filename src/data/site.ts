export interface FaqItem {
  q: string;
  a: string;
  aHtml?: string;
}

export const SITE = {
  name: "SMBuddy",
  url: "https://smbuddy.co",
  tagline: "Subscription AI Integration for Small Business",
  defaultTitle: "SMBuddy – Subscription AI Integration for Small Business",
  defaultDescription:
    "Practical AI integration for small businesses on a flat monthly subscription. We build AI assistants, n8n automations, WhatsApp/Telegram bots, and internal dashboards inside your own stack.",
  ogImage: "https://smbuddy.co/og-cover.jpg?1",
  legalEntity: "Holy Traction OÜ",
  legalAddress: "Sepapaja tn 6, 15551 Tallinn, Estonia",
  country: "Estonia",
  countryCode: "EE",
  governingLaw: "Portugal (Lisbon)",
  email: "hey@smbuddy.co",
  privacyEmail: "privacy@smbuddy.co",
  bookingUrl: "https://cal.com/smbuddy/intro",
  founder: {
    name: "Boris Karulin",
    role: "Founder, SMBuddy",
    xUrl: "https://x.com/karulin",
    xHandle: "@karulin",
    linkedinUrl: "https://linkedin.com/in/borkasm/",
  },
  teamSummary:
    "Boris Karulin and Kirill L. — tech professionals with 15+ years of hands-on IT experience.",
  pricing: {
    currency: "USD",
    currentMonthly: 6000,
    standardMonthly: 7500,
    note: "Flat monthly subscription, VAT not included. Cancel or pause anytime.",
    pauseTerms:
      "Pause up to once every 7 days, for up to 180 days total. Billing freezes and unused days carry forward.",
  },
  turnaround: "24–48 hours for first meaningful result from a clear request with access ready.",
  workflow:
    "Async-first via shared Trello board. Unlimited queued requests, one active request at a time, optional 25-minute monthly sync call.",
  stack: [
    "OpenClaw",
    "chatcode.dev",
    "n8n",
    "WhatsApp Business Cloud API",
    "Telegram Bot API",
    "Google Workspace",
    "Slack",
    "Stripe",
    "OpenAI API",
    "Anthropic API",
  ],
  sameAs: [
    "https://x.com/karulin",
    "https://linkedin.com/in/borkasm/",
    "https://tractor.fm",
    "https://chatcode.dev",
  ],
} as const;

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    q: "How quickly will I see results?",
    a: "Most clients receive their first working deliverable within 24-48 hours of submitting a clear request with access credentials ready. Larger projects are broken into smaller milestones shipped frequently.",
  },
  {
    q: 'What does "one request at a time" mean?',
    a: "You can add unlimited requests to your Trello board. We work on one at a time to ensure quality and fast turnaround. Once a request is complete, we immediately start the next one in your queue.",
  },
  {
    q: "Do you vibe code?",
    a: "Sure, we use AI whenever possible to ship fast, but quality remains our main priority. Every deliverable is reviewed and tested before handoff.",
  },
  {
    q: "Do you build full SaaS products?",
    a: "No. SMBuddy focuses on internal tools and automations that save you and your team time – not public-facing multi-tenant software. If your need is closer to a product build, we'll be transparent about that upfront.",
  },
  {
    q: "Where does my data live?",
    a: "On your systems. We work inside your accounts (Google Workspace, Slack, n8n, etc.) and your infrastructure. We do not host your data or production tools on our servers.",
  },
  {
    q: "Can I pause my subscription?",
    a: "Yes. You can pause once every 7 days for up to 180 days total. Billing freezes and your remaining days carry forward when you resume.",
  },
  {
    q: "Who actually does the work?",
    a: "Boris Karulin and Kirill L. – tech professionals with 15+ years of hands-on IT experience. This is not outsourced to anonymous freelancers, though we may grow our team in the future.",
    aHtml: `<a href="https://linkedin.com/in/borkasm/" target="_blank" rel="noopener">Boris Karulin</a> and Kirill L. – tech professionals with 15+ years of hands-on IT experience. This is not outsourced to anonymous freelancers but we can grow our team in the future.`,
  },
  {
    q: "What if I'm not satisfied?",
    a: "We iterate until you are. If there's something we are not able to do well, we communicate that upfront and suggest alternatives.",
  },
];

export const WHAT_WE_BUILD = [
  {
    title: "AI Assistants",
    summary:
      "Inbox triage, meeting summaries, daily briefings, and personal AI agents tailored to your role and workflow (OpenClaw & chatcode.dev).",
  },
  {
    title: "Automation Flows",
    summary:
      "Multi-step workflows across your apps using n8n and APIs — triggers, logic, and actions that stay maintainable in your stack.",
  },
  {
    title: "Chat Bots",
    summary:
      "Customer-facing and internal bots for WhatsApp and Telegram connected to your data, tone, and processes.",
  },
  {
    title: "Dashboards & Control Panels",
    summary:
      "Sales funnels, pipeline health, and churn signals pulled live from your tools instead of manual spreadsheets.",
  },
  {
    title: "Lightweight CRM",
    summary:
      "Custom pipeline stages, automated follow-ups, and summaries aligned to your actual sales process.",
  },
  {
    title: "SEO & AEO Workers",
    summary:
      "Search and AI visibility — /llms.txt, parallel .md mirrors (Accept: text/markdown), synced JSON-LD structured data, automated IndexNow/Bing/GSC indexing, content pipelines, and recurring multi-engine AI visibility tracking across ChatGPT, Perplexity, Claude, Grok, Gemini, and Google AI Mode.",
  },
  {
    title: "Lead Scanners",
    summary:
      "Automated prospecting across directories, social platforms, and public databases delivered to your CRM or inbox.",
  },
  {
    title: "Scrapers & Trackers",
    summary:
      "Structured and scheduled price monitoring, competitor tracking, and data collection pipelines.",
  },
  {
    title: "Content Generation",
    summary:
      "Blog posts, social media, newsletters, and product descriptions drafted by AI and reviewed by your team.",
  },
  {
    title: "Platform Integrations",
    summary:
      "Google Workspace, Slack, Telegram, WhatsApp, and Stripe connected and orchestrated inside your stack.",
  },
  {
    title: "Custom Internal Tools",
    summary:
      "Bespoke internal utilities built around your team's specific operational bottlenecks.",
  },
] as const;

export function toCanonicalUrl(path: string): string {
  const clean = path.trim();
  if (!clean || clean === "/") {
    return `${SITE.url}/`;
  }
  const withLeadingSlash = clean.startsWith("/") ? clean : `/${clean}`;
  if (/\.[a-z0-9]+$/i.test(withLeadingSlash)) {
    return `${SITE.url}${withLeadingSlash}`;
  }
  const withTrailingSlash = withLeadingSlash.endsWith("/")
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
  return `${SITE.url}${withTrailingSlash}`;
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalEntity,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/favicon.svg`,
    image: SITE.ogImage,
    email: SITE.email,
    founder: {
      "@type": "Person",
      "@id": `${SITE.url}/#founder`,
      name: SITE.founder.name,
      jobTitle: "Founder",
      url: SITE.founder.linkedinUrl,
      sameAs: [SITE.founder.linkedinUrl, SITE.founder.xUrl],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sepapaja tn 6",
      postalCode: "15551",
      addressLocality: "Tallinn",
      addressCountry: SITE.countryCode,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      url: SITE.bookingUrl,
      availableLanguage: ["English"],
    },
    sameAs: [...SITE.sameAs],
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

export function buildServiceSchema() {
  return {
    "@type": "Service",
    "@id": `${SITE.url}/#service`,
    name: "SMBuddy Subscription AI Integration",
    serviceType: "AI Integration and Workflow Automation Subscription",
    description: SITE.defaultDescription,
    url: `${SITE.url}/`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: ["US", "EU", "GB", "CA", "AU", "Worldwide"],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Small businesses, founders, and lean operations teams",
    },
    offers: {
      "@type": "Offer",
      name: "SMBuddy Monthly Subscription (Limited-Time Offer)",
      price: String(SITE.pricing.currentMonthly),
      priceCurrency: SITE.pricing.currency,
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/#pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: SITE.pricing.currentMonthly,
        priceCurrency: SITE.pricing.currency,
        billingDuration: 1,
        unitCode: "MON",
        valueAddedTaxIncluded: false,
      },
    },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: toCanonicalUrl(crumb.path),
    })),
  };
}
