---
title: "Cold email deliverability: SPF, DKIM and DMARC explained"
description: "A plain-English guide to cold email deliverability: what SPF, DKIM and DMARC do, what Gmail, Yahoo and Outlook now require, how to set up sending domains safely, and the habits that keep you out of spam."
published: 2026-12-24
service: gtm
faq:
  - q: "Do I need DMARC for cold email?"
    a: "Yes. Gmail requires DMARC for anyone sending more than 5,000 messages a day to its users, and Outlook.com rejects mail from high-volume senders without it since May 2025. Even below those volumes, a DMARC record with a policy of at least none, aligned with SPF or DKIM, is now the baseline mailbox providers expect."
  - q: "Should I send cold email from my main domain?"
    a: "It is safer not to. Use a separate, similar domain for outbound, so a reputation problem from prospecting cannot affect invoices, support and other email from your main domain. Set up SPF, DKIM and DMARC on it, and point its website to your main site."
  - q: "Why are my cold emails going to spam even with SPF and DKIM?"
    a: "Authentication only proves who you are. Placement also depends on reputation: how many recipients mark you as spam, bounce rates from bad addresses, sending volume and how often people reply. Clean lists, low volume per mailbox, relevant messages and an easy opt-out matter as much as DNS records."
---

**Cold email reaches the inbox when mailbox providers can verify who sent it and trust that recipients want it.** SPF, DKIM and DMARC handle the first part: they are DNS records that prove a message really came from your domain. Since 2024 Gmail and Yahoo, and since May 2025 Outlook.com, require them from bulk senders and treat missing authentication harshly. The second part, trust, comes from clean lists, sensible volume and messages people do not report as spam.

## The three records in plain English

**SPF (Sender Policy Framework)** is a list, published in your DNS, of the servers allowed to send email for your domain. If Google Workspace sends your mail, your SPF record names Google. A message from a server not on the list fails SPF.

**DKIM (DomainKeys Identified Mail)** adds a cryptographic signature to every message. Your email provider signs it with a private key, and receivers check it against a public key in your DNS. A valid signature proves the message was not altered and came from a server you authorized. Google recommends 2048-bit keys.

**DMARC (Domain-based Message Authentication, Reporting and Conformance)** ties the two together. It tells receivers what to do when a message claiming to be from your domain fails SPF and DKIM, and asks them to send you reports. Crucially, DMARC checks **alignment**: the domain in the visible From address must match the domain that passed SPF or DKIM.

A DMARC record has a policy:

| Policy | What receivers do with failing mail | When to use |
|---|---|---|
| `p=none` | Deliver normally, but report | Starting out; the minimum required |
| `p=quarantine` | Send to spam | Once reports show all legitimate mail passes |
| `p=reject` | Refuse it | Full protection against spoofing |

## What the big mailbox providers require

| Provider | Applies to | Requirements |
|---|---|---|
| Gmail | All senders | SPF or DKIM, valid forward and reverse DNS, TLS, spam rate under 0.3% in Postmaster Tools |
| Gmail | Over 5,000 messages a day | SPF and DKIM, DMARC (at least `p=none`) aligned with the From domain, one-click unsubscribe for marketing mail |
| Yahoo | Bulk senders | Similar rules to Gmail, announced at the same time in 2024 |
| Outlook.com, Hotmail, Live | Over 5,000 messages a day | SPF and DKIM passing, DMARC at least `p=none` aligned with SPF or DKIM; non-compliant mail is rejected since May 5, 2025 |

Sources: [Google's email sender guidelines](https://support.google.com/mail/answer/81126) and [Microsoft's announcement for high-volume senders](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem/4399730). Rules change, so check them yearly.

Most cold email programs never reach 5,000 a day from one domain. Set everything up as if you did anyway: providers judge smaller senders by the same signals, just less publicly.

## Setting up an outbound domain, step by step

1. **Register a separate domain** that is clearly yours, such as a short variation of your brand. Keep your main domain for customer, billing and team email.
2. **Point its website to your main site** with a redirect, so curious recipients find you.
3. **Create mailboxes for real people** on a mainstream provider such as Google Workspace or Microsoft 365.
4. **Publish SPF** listing only the services that send for that domain. If you add a sequencing tool that sends through its own servers, add it too.
5. **Turn on DKIM** in your email provider and publish the key it gives you.
6. **Publish DMARC** starting with `p=none` and a reporting address, then move to `quarantine` once reports look clean.
7. **Set up a custom tracking domain** in your sequencing tool if you track clicks, so links do not point to a shared domain with a poor reputation.
8. **Warm up gradually.** Start with low daily volumes and real conversations, then increase slowly over several weeks.

## Reputation: what authentication cannot fix

- **List quality.** Verify every address before sending. Bounces from invalid addresses damage reputation quickly. Never let an AI tool guess email addresses.
- **Volume per mailbox.** Spread sending across several mailboxes and keep each one's daily volume modest, rather than pushing one inbox hard.
- **Relevance.** Spam complaints are the strongest negative signal. Tight targeting and genuinely useful messages keep complaints near zero. See how our [AI lead research](/services/ai-development/ai-lead-research/) workflows qualify accounts before anyone is emailed.
- **An easy way out.** Every message needs a clear opt-out, and opt-outs must be honored immediately. Laws such as CAN-SPAM in the US and GDPR-based rules in the UK and EU also require it.
- **Plain, personal formatting.** Short messages, few links, no attachments in the first email, and no image-heavy templates.

## How to check your setup

- Send a test message to a Gmail account, open it, choose "Show original" and look for **PASS** next to SPF, DKIM and DMARC.
- Register your outbound domain in Google Postmaster Tools to watch spam rate and reputation.
- Read your DMARC reports, or use a free DMARC report service, to spot tools sending as your domain without authentication.

## Getting help

We set up outbound infrastructure as part of our [outbound lead generation](/services/gtm/outbound-lead-generation/) and [GTM engineering](/services/gtm/gtm-engineering/) work: sending domains, authentication, warm-up, verified data and the CRM workflows around them. If you are unsure whether your setup is hurting your results, request a free call and we will review it with you.
