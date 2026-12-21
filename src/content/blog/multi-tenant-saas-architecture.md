---
title: "What is multi-tenant SaaS architecture? Models and trade-offs"
description: "Multi-tenant SaaS architecture explained for founders and product leaders: the pool, bridge and silo models, how tenant data is isolated, the trade-offs in cost and risk, and how to choose."
published: 2026-12-21
service: software-development
faq:
  - q: "What is a tenant in SaaS?"
    a: "A tenant is one customer organization using your product, with its own users, settings and data. In a multi-tenant system many tenants share the same application, and the software keeps each tenant's data separate."
  - q: "Is multi-tenant SaaS secure?"
    a: "It can be very secure, but isolation has to be designed and tested. In a shared database, every query must be limited to the current tenant, ideally enforced by the database itself through row-level security, and tested by trying to read another tenant's data."
  - q: "Should a startup build multi-tenant from day one?"
    a: "Build the tenant concept in from day one: a tenant ID on every record and access rules that use it. You can start with the simplest shared model and move large or regulated customers to dedicated databases later. Adding tenancy after launch is far harder."
---

**Multi-tenant SaaS architecture means one running copy of your software serves many customer organizations, called tenants, while keeping each one's data and settings separate.** It is how almost every B2B SaaS product works, because it lets you onboard a new customer in minutes and run one codebase for everyone. The key design choice is how strongly tenants are separated: they can share tables (pool), share a server but get their own database or schema (bridge), or get fully separate infrastructure (silo). Each step up in isolation costs more to run.

We design for this from the first sprint. One example from our work is a [patient-safety observation platform for behavioral health hospitals](/work/behavioral-health-observation-platform/), where several hospitals share one white-label platform, each with its own users, branding and isolated data.

## Single-tenant vs multi-tenant

| | Single-tenant | Multi-tenant |
|---|---|---|
| Setup per customer | A new deployment each time | A new record and configuration |
| Running cost per customer | High | Low, shared across customers |
| Updates | Rolled out to each deployment | One release for everyone |
| Isolation | Strongest by default | Must be designed and tested |
| Customization | Easy to diverge (and hard to maintain) | Through settings and feature flags |

Single-tenant suits a handful of large customers with strict requirements. For anything you want to sell to many companies, multi-tenant is the default.

## The three data models: pool, bridge and silo

This vocabulary comes from AWS's SaaS guidance and is now widely used. Here is how it applies to a typical PostgreSQL database.

**Pool: shared tables.** Every table has a `tenant_id` column and all tenants' rows live together. It is the cheapest to run and the easiest to onboard and update. The risk is that one missing filter shows one customer another customer's data, and one heavy tenant can slow down everyone (the "noisy neighbor" problem).

**Bridge: shared server, separate schema or database.** Each tenant gets its own schema or database on a shared server. Isolation is stronger and per-tenant backups are easier, but every schema change must be applied to every tenant, which gets slow as you grow.

**Silo: dedicated infrastructure.** Each tenant gets its own database or even its own full stack. It offers the strongest isolation, per-tenant encryption keys and no noisy neighbors, at the highest cost and operational effort.

| | Pool | Bridge | Silo |
|---|---|---|---|
| Cost per tenant | Lowest | Moderate | Highest |
| Isolation | Logical (enforced in software and the database) | Stronger | Strongest |
| Noisy-neighbor risk | High | Moderate | None |
| Onboarding a tenant | Instant | Moderate | Slow |
| Rolling out changes | Once | Per schema or database | Per deployment |
| Best for | Many small and mid-size tenants | Moderate tenant counts, some isolation needs | Enterprise or regulated tenants |

Many mature products are **hybrid**: most customers in the pool, with a few large or regulated ones on dedicated databases, often as a premium tier.

## How tenant isolation works in a shared database

In the pool model, isolation should not depend on every developer remembering a `WHERE tenant_id = ?` clause. Use layers:

1. **Tenant context from authentication.** The user's tenant is resolved from their login token on the server, never from a value the browser sends.
2. **Database-enforced rules.** PostgreSQL row-level security (RLS) policies filter every query to the current tenant automatically. Platforms such as Supabase rely on RLS for exactly this. When those policies are missing, data leaks, which is what happened in a [widely reported 2025 vulnerability affecting AI-built apps](/blog/ai-prototype-to-production/).
3. **Role-based access within a tenant.** Administrators, managers and staff see different data. Our healthcare platform has four roles per hospital, and our [field service SaaS](/work/field-service-management-saas/) separates super admins, company admins and field workers.
4. **Tests that try to break it.** Automated tests that log in as tenant A and attempt to read tenant B's records, run on every release.

## What else must be tenant-aware

Data is only part of it. A multi-tenant product also needs:

- **Per-tenant settings and branding**, including white-label domains and logos.
- **Tenant-aware billing**: plans, seats and usage tracked per organization.
- **Background jobs and files** scoped to the tenant, so an export or upload cannot cross over.
- **Rate limits and quotas** per tenant, to contain noisy neighbors.
- **Logging and support tools** that show which tenant each event belongs to.
- **Data residency options** for customers who need data in a specific region, which is common in Europe and the Middle East. See [how we handle data by region](/working-with-us/).

## How to choose

- **Early-stage product, many small customers expected:** pool, with RLS and tenant tests from day one.
- **Selling to mid-market with some security reviews:** pool plus clear isolation evidence; offer bridge for customers who insist.
- **Enterprise, healthcare or finance customers:** plan a silo tier, or hybrid, and price it accordingly.

Whatever you choose, put a tenant ID on every record from the first migration. Retrofitting multi-tenancy is one of the most expensive changes in software, as we explain in [what decides SaaS development cost](/blog/saas-development-cost/).

## Building a multi-tenant product?

We design and build multi-tenant SaaS, from data model and isolation to billing and white-label setup. See our [SaaS development](/services/software-development/saas/) service, or request a free call to talk through your architecture before you write the first migration.
