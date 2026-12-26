---
title: "How to Build a Private AI Executive Assistant for Gmail Triage and Daily Telegram or Slack Briefings"
description: "Stop starting every morning buried in 100 emails. Here is the practical, draft-first architecture for a private AI founder assistant using Gmail/Google Workspace, Telegram or Slack, and your own OpenAI or Anthropic API keys."
tldr: "The safest, highest-ROI founder AI assistant never auto-sends emails on your behalf. Connect Google Workspace (read + draft-only scopes) to an n8n or OpenClaw workflow powered by your own Anthropic/OpenAI API key: classify incoming threads overnight, place suggested replies straight into Gmail Drafts, and send one concise 7:30 AM executive briefing to Telegram or Slack listing only the messages and calendar items that require your decision today."
pubDate: 2026-12-23
updatedDate: 2026-12-23
category: "Implementation Guide"
tags:
  - AI email triage Gmail
  - daily founder briefing Telegram
  - private AI executive assistant
  - OpenClaw Gmail assistant
  - Google Workspace AI automation
readingTime: "8 min read"
author: "Boris Karulin"
faqs:
  - q: "Is it safe to give an AI assistant access to my Google Workspace / Gmail inbox?"
    a: "It is safe only when you enforce strict boundaries: run the workflow on your own server/account (never a shared third-party SaaS inbox scraper), request narrow OAuth scopes (read + create drafts—never unrestricted send/delete if you don't need them), use your own commercial OpenAI or Anthropic API key under zero-training API terms, and keep a human in the loop for every outgoing reply."
  - q: "Why should an AI inbox assistant create Gmail Drafts instead of replying automatically?"
    a: "One wrong autonomous email to a major client, investor, or vendor can undo months of trust. Draft-first triage gives you 85–90% of the time savings—your reply is already researched, structured, and waiting in Gmail Drafts—while keeping 100% human judgment over what actually sends."
  - q: "How much does it cost per month to run a private Gmail + Telegram AI assistant?"
    a: "If you process 80–150 emails per day plus one morning briefing using a fast model for classification and a flagship model (Claude Sonnet / GPT-4o class) for drafting key replies, your direct API token bill is typically $8–$25/month on top of a $10–$15/month VPS running n8n or OpenClaw."
  - q: "Can the daily briefing include calendar context, CRM history, and Stripe alerts too?"
    a: "Yes. Once the morning briefing workflow runs in your own stack, adding read-only lookups to Google Calendar (who you're meeting today + last email with each attendee), overdue CRM follow-ups, and overnight Stripe payments turns a simple inbox summary into a complete 60-second founder command briefing."
---

Most founders lose the first 45 to 90 minutes of every workday to inbox roulette: scanning 90 newsletters, receipts, cold pitches, and CC threads just to uncover the four emails that actually need a thoughtful reply—and realizing at 10:55 AM that they haven't prepped for their 11:00 AM client call.

Off-the-shelf "AI email apps" usually ask you to route your entire company mailbox through a venture-backed SaaS proxy, charge $30–$50/seat, and still miss your CRM, Stripe, and calendar context.

Building a **private AI executive assistant inside your own stack** gives you tighter privacy, richer business context, and roughly **$15–$35/month** in raw hosting + API costs.

## What Your 7:30 AM Telegram / Slack Briefing Looks Like

Instead of opening Gmail cold, you receive one structured message every weekday morning:

- **Action Required Today (3 threads):** Sender, 1-sentence summary, why it's urgent, and confirmation that a tailored reply is already waiting in **Gmail Drafts**.
- **Today's Meetings (4 calls):** Attendee name, company, last 2 email/CRM touchpoints, and any open invoices or proposals before you join the call.
- **Overnight Revenue & Ops Pulse:** New Stripe signups, failed payments needing follow-up, and inbound WhatsApp/web leads captured by your [messaging agents](/articles/whatsapp-telegram-ai-agents-small-business-guide/).
- **Auto-Archived Noise:** Count of cold sales emails, receipts, and newsletters cleanly labeled without interrupting you.

## The 4-Part Private Architecture (Zero Third-Party Inbox Proxies)

1. **Google Workspace Access (Least-Privilege OAuth):**
   Connect your Gmail and Google Calendar directly inside your own self-hosted [n8n](/articles/migrate-zapier-make-to-self-hosted-n8n-playbook/) or **OpenClaw** environment using your own Google Cloud project credentials. Grant read + label + `gmail.compose` (drafts) permissions—explicitly excluding automatic send or permanent delete.
2. **Two-Stage LLM Pipeline (Fast Triage + Smart Drafting):**
   - **Stage 1 (Cheap/Fast Model):** Classifies each new email into strict JSON buckets (`Urgent Client`, `Sales Lead`, `Billing/Invoice`, `Waiting on Team`, `Newsletter/Cold Pitch`) plus priority score `1–5`.
   - **Stage 2 (Flagship Model — Claude/GPT via your own API key):** Runs *only* on priority `1–2` threads, pulls the last 3 messages + relevant CRM note, and writes a concise, zero-fluff reply matching your tone directly into **Gmail Drafts**.
3. **Tone & Guardrail File (Markdown, Versioned in Git):**
   Keep a simple `assistant-rules.md` file in your repo defining your writing style, sign-off, pricing rules, VIP domains, and strict prohibitions (*"Never promise custom discounts, never confirm legal terms, flag refund requests as Urgent"*).
4. **Interactive Delivery in Telegram or Slack:**
   Push the morning digest (plus real-time pings *only* for VIP/urgent messages) to your private Telegram bot or Slack DM—with inline buttons like `[Mark Handled]`, `[Snooze 24h]`, or `[Open Thread]`.

## Comparing Off-the-Shelf AI Email Apps vs. Private Stack Assistant

| Feature | Consumer AI Email SaaS | Private Assistant (n8n / OpenClaw + Your API Keys) |
| --- | --- | --- |
| **Where Email Data Lives** | Vendor's SaaS cloud | ✓ Your Google Workspace + your VPS + direct commercial LLM API |
| **CRM, Stripe & Calendar Context** | Rarely connected | ✓ Pulls live CRM, Stripe, and calendar history automatically |
| **Safety Against Bad Replies** | Varies | ✓ Enforced draft-only mode (cannot auto-send) |
| **Custom Business Rules** | Rigid UI presets | ✓ Exact Markdown rules, VIP lists, and escalation triggers |
| **Monthly Running Cost** | $30–$50/seat/mo | ✓ ~$15–$35/mo total (VPS + direct API tokens) |

## 5 Guardrails Before Going Live

1. **Never auto-send in v1.** Draft-only mode eliminates 100% of reputational risk while delivering almost all the speed gain.
2. **Filter prompt-injection payloads.** Treat incoming email bodies strictly as untrusted data inside delimited tags—never let an email body trigger write tools or forward messages.
3. **Never delete emails automatically.** Apply Gmail labels (`AI/Noise`, `AI/Receipts`, `AI/Urgent`) and archive at most; keep everything searchable.
4. **Use commercial API accounts (not consumer chat logins).** Connect via your company's Anthropic or OpenAI API organization where commercial zero-training terms apply (see [Security & Data Ownership](/security/)).
5. **Review 10 drafts on Day 3 and tighten `assistant-rules.md`.** Five minutes of tuning removes robotic phrasing permanently.

Want a private Gmail + Calendar + Telegram/Slack founder assistant deployed inside your own stack in 24–48 hours? [Book a 20-minute intro call](/#booking) and we will scope your exact inbox and briefing rules.
