---
title: "How to take a Lovable or Bolt prototype to production"
description: "A practical guide to turning an AI-built prototype from Lovable, Bolt or a similar tool into a secure, maintainable production app: what to keep, what to rebuild, and a launch checklist."
published: 2026-12-16
service: software-development
faq:
  - q: "Can a Lovable app be used in production?"
    a: "It can, for the right kind of product, if someone reviews the code and database security before launch. The front end is usually solid. The risks are in access rules, secrets, data model and testing, which AI builders often leave unfinished."
  - q: "Should I rebuild my AI-built prototype from scratch?"
    a: "Usually not. Most prototypes have a reusable interface and a backend that needs hardening. A full rebuild makes sense when the data model is wrong, the code has become impossible to change safely, or you need a stack the builder does not support."
  - q: "How long does it take to make a prototype production-ready?"
    a: "It depends on the gap. A small app with a sound data model may need a few weeks of security, testing and deployment work. An app with many roles, payments or sensitive data needs more, mostly in the backend."
---

**An AI-built prototype is a strong start, not a finished product.** Tools like Lovable, Bolt and v0 produce a working interface very fast, and that interface is often worth keeping. What they tend to leave unfinished is everything a stranger's data depends on: access rules, secrets, the data model, tests, monitoring and a deployment you control. Getting to production means auditing those layers, fixing or rebuilding what is weak, and keeping what works.

We work on both sides of this. Many of the products in our [portfolio](/work/) began as interactive prototypes built with AI tools and realistic, seeded data, so clients could test the workflow before paying for a full backend. This website did the same journey: it started on Lovable and was moved to a hand-maintained codebase on GitHub with static hosting once it needed many more pages and full control over SEO.

## Why prototypes break in production

The prototype was built to answer "does this workflow make sense?" Production has to answer different questions:

- **Can user A see user B's data?** The single most common failure.
- **What happens when something fails?** Prototypes assume the happy path.
- **Can a developer change one thing without breaking three others?** AI-generated code often duplicates logic across files.
- **Who owns the accounts, the code and the data?**

### The security problem is real, not theoretical

Many AI builders pair a React front end with a hosted database such as Supabase, where the browser talks to the database directly using a public key. That design is safe only if every table has correct row-level security (RLS) policies. When they are missing, anyone can query the data with the key that ships in the page.

This has happened at scale. In 2025 a security researcher disclosed [CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757), covering Lovable-built apps whose missing or weak RLS policies exposed user data to unauthenticated requests. Lovable has since added security scanning, but a scanner cannot know your business rules, such as "a branch manager may see only their own branch". Someone has to check that by hand.

## Step 1: Take ownership of the code

Before anything else:

1. **Connect the project to a GitHub repository you own.** Lovable and Bolt both support GitHub sync or export.
2. **Move every account into your company's name:** database, hosting, domain, email sending, payment provider.
3. **Rotate any keys** that were pasted into prompts or committed to the code, and move secrets into environment variables on the server.

## Step 2: Audit before you change anything

Spend a few days reading, not writing. Look at:

| Area | What to check | Common finding |
|---|---|---|
| Data access | RLS or server-side checks on every table and endpoint | Policies missing, or "allow all" left from testing |
| Secrets | Keys in the browser bundle or repository | Private API keys callable from the front end |
| Data model | Tables, relationships, constraints | No foreign keys, duplicated fields, no tenant separation |
| Auth | Sign-up, password reset, roles, session expiry | Roles checked only in the interface, not on the server |
| Code structure | Duplication, file size, dead code | Same logic copied into many components |
| Errors | What the user sees when a call fails | Blank screens and silent failures |

Then make one decision per layer: **keep, harden or rebuild.**

## Step 3: Keep the interface, harden the backend

In most projects we see, the split looks like this:

- **Keep:** screens, layout, components and the overall user flow. That is where AI builders are strongest, and users have already reacted to it.
- **Harden:** authentication, database policies, input validation and error handling.
- **Rebuild:** anything that must be trusted: payments, permissions across organizations, integrations that write to other systems, and business logic that currently runs in the browser. Move it to server-side functions or an API where it can be tested.

If the product serves several companies from one system, design tenant separation now. Retrofitting multi-tenancy after launch is one of the most expensive changes in software, as we explain in [what decides SaaS development cost](/blog/saas-development-cost/).

## Step 4: Add the parts prototypes skip

- **Tests** for the critical paths: sign-up, the core workflow, payments, permissions.
- **Separate environments:** a staging copy for testing changes, and production for customers.
- **Backups** with a tested restore.
- **Monitoring and error tracking**, so you hear about failures before customers tell you.
- **Rate limiting** on forms and APIs.
- **Privacy basics** for the markets you serve, such as GDPR in Europe: a privacy policy, data deletion on request, and knowing where data is stored.

## Step 5: Decide where you will keep building

You can keep using the AI builder for interface work after hardening, as long as changes go through review in GitHub. Many teams find that once real customers arrive, a conventional workflow is easier: developers in a normal code editor, pull requests, automated tests and deployment from the repository. The decision depends on who will maintain the product. There is no shame in either.

## Rebuild or refactor? A quick test

Rebuild the backend, or the whole app, if two or more of these are true:

- The data model does not match how the business actually works.
- Small changes regularly break unrelated features.
- You need features the builder's stack cannot support well.
- Sensitive data, such as health or financial records, is involved and the current code cannot be audited with confidence.

Otherwise, refactor in place. It is faster and keeps everything users already like.

## Pre-launch checklist

1. Code in your GitHub, accounts in your name, secrets rotated.
2. Every table and endpoint checked for access rules, tested as a logged-out user and as a user from another account.
3. Payments, permissions and integrations running on the server.
4. Tests on critical paths; staging environment in place.
5. Backups, monitoring and error pages live.
6. Privacy policy and data handling written for your markets.

## Need a second pair of eyes?

If you have a Lovable, Bolt or v0 app that people love and you are unsure whether it is safe to launch, we can audit it, tell you what to keep, and take it to production with you through our [prototype to production service](/services/software-development/prototype-to-production/). See how we approach [MVP development](/services/software-development/mvp/) and [custom web apps](/services/software-development/web-apps/), read [how we work with clients worldwide](/working-with-us/), or request a free call and bring the link.
