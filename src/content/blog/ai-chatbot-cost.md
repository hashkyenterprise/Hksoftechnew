---
title: "How much does an AI chatbot cost? The factors that set the price"
description: "What an AI chatbot costs to build and run, explained by the five factors that decide it: scope, knowledge sources, integrations, safety and usage. Includes a checklist to get an accurate quote."
published: 2026-12-16
service: ai-development
faq:
  - q: "How much does it cost to run an AI chatbot each month?"
    a: "Running costs are model usage, billed per token by providers such as OpenAI and Anthropic, plus hosting, any chatbot platform subscription and time for updates. For most business chatbots, model usage is modest compared with build cost, but it grows with conversation volume and how much context each answer needs."
  - q: "Is a no-code chatbot builder cheaper than a custom chatbot?"
    a: "To start, yes. A platform chatbot trained on your website can be live in days. Custom builds are worth it when the chatbot must take actions in your systems, follow strict rules, or handle sensitive data."
  - q: "How long does it take to build an AI chatbot?"
    a: "A website FAQ assistant can take days to a couple of weeks. A chatbot that connects to your CRM, bookings or order systems, with testing and human handover, usually takes several weeks."
---

**An AI chatbot's cost depends on what it must do, not on the AI.** A chatbot that answers questions from your website is a small project. One that looks up orders, books appointments, updates your CRM and hands sensitive cases to a person is a software project. Five factors decide where yours sits.

## 1. Scope: answering versus doing

- **Answering only:** the chatbot replies from approved content, such as your help centre, policies and product pages. This is the cheapest kind.
- **Doing:** the chatbot takes actions, such as checking an order, creating a ticket or booking a call. Each action needs an integration, permission rules and tests. At this point it is closer to an AI agent; see [AI agent vs chatbot](/blog/ai-agent-vs-chatbot/).

## 2. Knowledge sources

To answer accurately from your information, the chatbot searches your content and gives it to the model at answer time, a method called retrieval-augmented generation, or RAG. Cost depends on how many sources there are (website, PDFs, help desk, internal wiki), how clean they are, and how often they change. Messy or contradictory content is the most common hidden cost. Our [RAG vs fine-tuning guide](/blog/rag-vs-fine-tuning/) explains why RAG is usually the right method.

## 3. Integrations and channels

Every system the chatbot reads from or writes to adds work: CRM, booking tool, e-commerce platform, help desk. So does every channel: website widget, WhatsApp, Slack, Microsoft Teams or email. Start with one channel and add more once the first works.

## 4. Safety, accuracy and handover

A chatbot that speaks to customers on your behalf needs:

- rules for what it must never say or promise,
- answers that cite their source, so mistakes are easy to spot,
- a clear handover to a person, with the conversation history attached,
- a test set of real questions re-run after every change.

This is what separates a demo from a chatbot you can trust, and it is not the place to save money.

## 5. Usage and running costs

Model providers bill per token, roughly the amount of text read and written. Monthly cost depends on conversation volume, the model chosen and how much content is sent with each question. Routine questions can use smaller, cheaper models. Check providers' current pricing pages, because prices change often. Add hosting, monitoring and a few hours a month for content updates.

## Platform or custom build?

| | No-code chatbot platform | Custom-built chatbot |
|---|---|---|
| Time to launch | Days | Weeks |
| Upfront cost | Low | Higher |
| Monthly cost | Subscription, often per conversation or seat | Model usage plus hosting |
| Actions in your systems | Limited to the platform's integrations | Anything with an API |
| Control over data and behaviour | Limited | Full |

Start with a platform if you only need answers from public content. Build custom when the chatbot must act in your systems, follow strict rules or handle personal data.

## Get an accurate quote: the checklist

1. List the 20 questions or requests customers ask most.
2. Mark which ones need a lookup or action in another system.
3. List where the answers live today.
4. Choose the first channel.
5. Decide what must always go to a person.

With those five answers, any competent team can give you a fixed, written estimate. Send them to us through our [AI chatbot development](/services/ai-development/chatbots/) page and we will reply with scope and cost.
