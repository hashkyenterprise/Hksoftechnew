---
title: "How to choose an AI development company: 12 questions to ask"
description: "A buyer's guide to choosing an AI development company: the questions that expose weak vendors, how to compare proposals, who owns what, running costs, model lock-in and the red flags to walk away from."
published: 2026-12-17
service: ai-development
faq:
  - q: "What should I look for in an AI development company?"
    a: "A team that restates your problem in plain business terms, tells you when AI is the wrong tool, explains how it will measure quality before building, and puts ownership of code, prompts and data in writing. Demos matter less than how they test and maintain what they ship."
  - q: "Should I hire an AI agency or a freelancer?"
    a: "A freelancer can be a good fit for a single, well-defined feature. Choose a company when the work touches several systems, needs ongoing support, or carries real risk, such as customer-facing answers or personal data, because you need testing, cover and continuity."
  - q: "How do I compare AI development proposals?"
    a: "Put them side by side on the same five points: the problem as they understood it, the approach and why, how quality will be measured, what is excluded, and the estimated monthly running cost. A low price that skips evaluation or running costs is not cheaper."
---

**Choose the AI development company that can explain how it will prove the system works, not the one with the most impressive demo.** Almost any team can make a large language model look clever in a meeting. The difference shows up later: wrong answers in front of customers, costs that grow with usage, and a system nobody on your side can change. The twelve questions below separate teams that ship reliable AI from teams that ship demos, wherever in the world they are based.

## Before you talk to anyone: write one page

Vendors give better answers to a better brief. Write down:

1. **The task** in one sentence, such as "draft replies to inbound support emails for an agent to approve".
2. **Who uses the output** and what a mistake costs.
3. **The systems involved:** inbox, CRM, help desk, database, documents.
4. **Twenty real examples** of the task with the correct outcome. These become the test set.
5. **Your constraints:** budget range, deadline, where data may be stored.

Send the same page to every company on your shortlist. Now you can compare like with like.

## The 12 questions

### Fit and approach

**1. "Can you describe our problem back to us, and tell us when AI would be the wrong tool?"**
A good partner sometimes recommends a rules-based automation, a better form or a search box instead of a model. If every answer is "AI agent", they are selling a hammer.

**2. "Which approach would you use, and what would change your mind?"**
Listen for reasons, not buzzwords. Retrieval-augmented generation (RAG) answers from your documents; fine-tuning changes how a model behaves; an agent takes actions across tools. Each has different risks and costs. Our [RAG vs fine-tuning guide](/blog/rag-vs-fine-tuning/) and [AI agent vs chatbot comparison](/blog/ai-agent-vs-chatbot/) explain the differences in plain terms.

**3. "What would you simplify, delay or not build at all?"**
The best proposals are smaller than you expected. A team that pushes back on scope is protecting your budget.

### Quality and safety

**4. "How will you measure whether it works, before and after launch?"**
This is the most important question. The answer should include a test set of real examples, a pass rate you agree on, and a process to re-run tests whenever prompts, data or models change. If the answer is "we test it manually", expect quality to drift.

**5. "What happens when the model is wrong or unsure?"**
Look for source citations, confidence checks, approval steps before any action, and a clean handover to a person.

**6. "How do you handle security, including prompt injection?"**
Any system that reads emails, web pages or documents can be fed hidden instructions. Ask how the team limits what the AI is allowed to do, keeps secrets out of prompts, and logs every action.

### Data and ownership

**7. "Who owns the code, prompts, test sets and any trained models, and what happens when we part ways?"**
The contract should assign all of it to you. Code should live in a repository you own from the first day, and model provider accounts should be in your company's name.

**8. "Where does our data go, and is it used to train anyone's models?"**
Ask which model providers and regions are used, whether data is retained, and how personal data is handled under the laws of the markets you serve. If you have users in the European Union, ask how they will meet the EU AI Act's transparency duties, which since August 2026 include telling people when they are talking to an AI system. Our [working with us](/working-with-us/) page shows the data questions we answer for clients in different regions.

**9. "If a better or cheaper model comes out next year, how hard is it to switch?"**
Prompts, tests and data pipelines should not be tied to one provider. A team that has built a model-agnostic layer can move you in days, not months.

### Cost and continuity

**10. "What will this cost to run each month at our expected volume?"**
Model usage is billed per token, plus hosting, monitoring and maintenance. A serious vendor estimates this before you sign and explains how to keep it down, for example by routing simple steps to smaller models. See [what drives the cost of an AI agent](/blog/ai-agent-cost-drivers/) and [what an AI chatbot costs](/blog/ai-chatbot-cost/).

**11. "Who exactly will work on this, and who makes technical decisions?"**
Meet the engineers, not only the sales lead. Ask what they have personally shipped.

**12. "What does support look like after launch?"**
Models get updated and connected tools change their APIs. Agree on monitoring, response times and a small monthly maintenance budget up front.

## How to compare proposals

| Check | Strong proposal | Weak proposal |
|---|---|---|
| Problem | Restated in your words, with success defined | Generic description of "AI transformation" |
| Approach | One clear method, with reasons and alternatives | Several buzzwords, no trade-offs |
| Quality | Test set, target pass rate, re-testing process | "Thorough QA" with no detail |
| Scope | Explicit exclusions and assumptions | Everything included, nothing priced separately |
| Running cost | Monthly estimate at your volume | Not mentioned |
| Ownership | IP, repository and accounts assigned to you | Silent, or vendor-hosted only |

## Red flags

- A polished demo, but no explanation of how accuracy is measured.
- Guarantees such as "100% accurate" or "fully autonomous".
- Refusal to put code in your repository until final payment.
- No questions about your users, data or what a mistake would cost.
- A fixed price far below the others with no explanation of what was left out.

## Start small, then scale

The safest way to choose is to buy a small piece of work first: a paid discovery, a prototype tested on your twenty examples, or one workflow in production. You learn more about a team from two weeks of real work than from any number of calls. Many of the products in our [portfolio](/work/) began exactly this way, as a focused prototype before a larger build.

If you are shortlisting partners for an AI project, we are happy to be measured against these questions. See how we approach [AI development](/services/ai-development/) and [custom AI agents](/services/ai-development/ai-agents/), then request a free call and bring your one-page brief.
