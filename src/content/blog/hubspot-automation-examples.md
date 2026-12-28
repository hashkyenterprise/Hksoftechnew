---
title: "12 HubSpot automation examples for B2B teams"
description: "Twelve practical HubSpot workflow examples for B2B marketing, sales and customer success, with the trigger, the actions and the mistake to avoid for each, plus when to go beyond HubSpot workflows."
published: 2026-12-28
service: automation
faq:
  - q: "Which HubSpot plans include workflows?"
    a: "Workflow automation is available across HubSpot's Marketing, Sales, Service, Data and Content hubs, but the number of workflows and features such as branching, webhooks and custom code depend on your tier. Check HubSpot's current pricing page for your hub and edition."
  - q: "What is the most useful HubSpot workflow to start with?"
    a: "Lead routing with an instant notification: when a qualified lead arrives, assign an owner, create a follow-up task and alert them. Speed of first response affects conversion more than most other automations, and the workflow is simple to build."
  - q: "When should I use n8n or Make instead of HubSpot workflows?"
    a: "When the automation spans tools HubSpot cannot reach natively, needs complex data transformation or loops, or calls AI models and external APIs in several steps. Many teams keep simple CRM logic in HubSpot and run cross-system workflows in n8n or Make."
---

**The HubSpot automations that pay off fastest are the ones that respond to leads quickly, keep data clean and hand work between teams without dropping context.** Below are twelve workflows we see make a real difference for B2B teams, grouped by marketing, sales, customer success and data. Each one lists the trigger, the actions and the most common mistake. Build two or three, measure them, then add more.

## Marketing

### 1. Lead capture to instant follow-up
- **Trigger:** form submission on a demo or contact page.
- **Actions:** set lifecycle stage, enroll in a short sequence or send a confirmation from a real person's inbox, notify the owner.
- **Mistake to avoid:** sending a generic "thanks" with no next step. Include a booking link.

### 2. Lifecycle stage progression
- **Trigger:** property changes, such as a lead score threshold or a meeting booked.
- **Actions:** move contacts from subscriber to lead to marketing-qualified lead (MQL) to sales-qualified lead (SQL) by explicit rules.
- **Mistake to avoid:** letting several workflows edit lifecycle stage. One workflow should own it.

### 3. Content-based nurture
- **Trigger:** downloaded a guide or viewed pricing pages more than once.
- **Actions:** send two or three emails related to that topic, then hand off to sales if they engage.
- **Mistake to avoid:** long nurture tracks nobody maintains. Short and specific beats long and generic.

## Sales

### 4. Lead routing and rotation
- **Trigger:** contact becomes a sales-qualified lead.
- **Actions:** assign an owner by territory, segment or round robin, create a "call within one hour" task, alert the rep in Slack or Teams.
- **Mistake to avoid:** routing rules that leave edge cases unassigned. Add a fallback owner.

### 5. Deal stage tasks
- **Trigger:** deal moves to a new stage.
- **Actions:** create the tasks that stage needs, such as sending a proposal or booking a technical call, with due dates.
- **Mistake to avoid:** too many automatic tasks. Reps ignore task lists that grow faster than they can clear them.

### 6. Stalled deal alerts
- **Trigger:** no activity on an open deal for a set number of days.
- **Actions:** notify the owner and their manager, with a link to the deal.
- **Mistake to avoid:** alerting on every deal. Limit it to deals above a value threshold or in late stages.

### 7. Closed-won handoff
- **Trigger:** deal marked closed won.
- **Actions:** create the onboarding ticket or project, notify customer success, send a webhook to billing or provisioning, update the company record.
- **Mistake to avoid:** losing the sales context. Copy key deal notes and promises into the handoff. This is where [client onboarding automation](/services/automation/client-onboarding-automation/) starts.

## Customer success

### 8. Onboarding check-ins
- **Trigger:** onboarding ticket created.
- **Actions:** scheduled tasks for the account manager at day 3, day 14 and day 30; a short survey after the first month.
- **Mistake to avoid:** replacing human check-ins with emails. Automate the reminder, not the relationship.

### 9. Renewal reminders
- **Trigger:** a set number of days before contract end date.
- **Actions:** create a renewal deal, notify the owner, prompt a health review.
- **Mistake to avoid:** a renewal date that is not stored as a property. Fix the data first.

### 10. Ticket escalation
- **Trigger:** ticket open beyond its service-level target, or tagged urgent.
- **Actions:** reassign, notify a team lead, update priority.

## Data quality

### 11. Standardize and enrich new records
- **Trigger:** contact or company created.
- **Actions:** format country, job title and phone fields consistently; associate contacts to companies by domain; enrich from your data provider.
- **Mistake to avoid:** enrichment that overwrites good data. Only fill empty fields unless you trust the source more.

### 12. Duplicate and bad-data alerts
- **Trigger:** missing required fields, invalid email, or a suspected duplicate.
- **Actions:** add to a weekly clean-up list for an owner.

Clean data makes every other workflow on this list work. It is the foundation of [RevOps](/blog/what-is-revops/).

## Rules for a HubSpot portal that stays manageable

- **Name workflows consistently,** for example "SALES | Routing | SQL to owner".
- **One owner per property** that drives automation, such as lifecycle stage.
- **Document each workflow** in its description: purpose, trigger, owner.
- **Review quarterly** and turn off what nobody uses.
- **Test with a test contact** before turning a workflow on.

## When HubSpot workflows are not enough

HubSpot workflows are strong inside HubSpot. They get awkward when you need to loop over many records, transform data between systems, call AI models in several steps, or connect tools without a native integration. Some of that is possible with webhooks and custom code on higher tiers; the rest is easier in [n8n](/services/automation/n8n/) or [Make](/services/automation/make/), with HubSpot as the system of record. For example, our [AI lead research](/services/ai-development/ai-lead-research/) workflows run outside HubSpot and write a sourced brief back to each record.

If you are deciding between CRMs first, see [HubSpot vs Salesforce for small B2B teams](/blog/hubspot-vs-salesforce/). To audit and automate your HubSpot portal, see our [CRM and HubSpot automation](/services/automation/crm-automation/) service or request a free call.
