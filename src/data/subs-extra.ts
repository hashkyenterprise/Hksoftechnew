// Sub-service pages added in the December 2026 expansion.
// Each page targets one distinct search intent. Same rule as services.ts:
// no client results, numbers or testimonials unless real and approved.
import type { Page } from './services';
import { process } from './shared';

export const extraSubs: Record<string, Page[]> = {
  'ai-development': [
    {
      slug: 'chatbots',
      name: 'Custom AI chatbots',
      title: 'Custom AI Chatbot Development for Business | HK Softech',
      description:
        'Custom AI chatbots that answer from your own documents and data, hand off to a human when unsure, and plug into your website, Slack or help desk.',
      h1: 'Custom AI chatbot development',
      intro:
        'A chatbot is only useful if its answers are right. We build assistants that answer from your approved content, say when they do not know, and pass the conversation to a person when it matters.',
      answer:
        'Custom AI chatbot development means building a conversational assistant on a large language model, grounded in your own documents and systems instead of general internet knowledge. HK Softech builds chatbots for websites, support desks and internal teams, with source citations, human handoff and logging.',
      sections: [
        {
          heading: 'Where custom chatbots fit',
          items: [
            'Website assistant that answers product, pricing-policy and onboarding questions',
            'Support deflection: answers common tickets and hands the rest to an agent with context',
            'Internal help desk for HR, IT and operations policies',
            'Sales assistant that qualifies inbound visitors and books meetings',
          ],
        },
        {
          heading: 'Off-the-shelf or custom?',
          body:
            'If a help-desk tool you already pay for has a built-in AI assistant that reads your knowledge base, start there. A custom build makes sense when answers must combine several systems, follow strict rules, use your own branding and flows, or when you need full control of data and logs.',
        },
        {
          heading: 'What makes answers trustworthy',
          items: [
            'Answers are generated from retrieved passages of your content, with links to the source',
            'A confidence rule: if nothing relevant is found, the bot says so and offers a human',
            'Topics it must never answer (legal, medical, pricing exceptions) are blocked by design',
            'Every conversation is logged so you can review and improve weak answers',
          ],
        },
        process,
      ],
      tools: ['OpenAI', 'Anthropic Claude', 'Vector databases', 'Intercom', 'Zendesk', 'Slack', 'Supabase'],
      faq: [
        {
          q: 'Will the chatbot make things up?',
          a: 'Language models can produce wrong answers, so we reduce the risk by design: answers come from retrieved passages of your content, the bot cites them, and it declines when nothing relevant is found. We also test it against a set of real questions before launch.',
        },
        {
          q: 'Where can the chatbot run?',
          a: 'On your website as a chat widget, inside Slack or Microsoft Teams, or inside a help desk such as Intercom or Zendesk through their APIs.',
        },
        {
          q: 'How do we keep its knowledge up to date?',
          a: 'The bot reads from your documents and systems, so updating the source updates the answers. We set up a scheduled or automatic re-index when content changes.',
        },
      ],
    },
    {
      slug: 'rag-llm-integration',
      name: 'RAG and LLM integration',
      title: 'RAG Development & LLM Integration Services | HK Softech',
      description:
        'Retrieval-augmented generation (RAG) and LLM integration: connect GPT or Claude to your documents, database and product with evaluation and access control.',
      h1: 'RAG development and LLM integration',
      intro:
        'Language models do not know your business. Retrieval-augmented generation (RAG) fixes that by finding the right passages in your own data and giving them to the model at the moment it answers. We build RAG systems and LLM features into products and internal tools.',
      answer:
        'RAG (retrieval-augmented generation) is a pattern where a system first searches your own content for relevant passages, then asks a language model to answer using only those passages. HK Softech designs the indexing, search, prompts, access control and evaluation, and integrates the result into your product or tools.',
      sections: [
        {
          heading: 'What we integrate',
          items: [
            'Document search and Q&A over PDFs, wikis, tickets and contracts',
            'LLM features inside your product: summaries, classification, extraction and drafting',
            'Structured extraction from unstructured text into your database',
            'Permission-aware retrieval, so users only get answers from content they may see',
          ],
        },
        {
          heading: 'The parts that decide quality',
          items: [
            'Chunking and metadata: how documents are split and labelled before indexing',
            'Search: combining keyword and semantic (vector) search, then re-ranking results',
            'Prompting: instructions that make the model stick to the retrieved sources',
            'Evaluation: a test set of real questions with expected answers, re-run on every change',
          ],
        },
        {
          heading: 'RAG or fine-tuning?',
          body:
            'RAG is the usual first choice when the problem is knowledge: facts that change, private documents, or answers that need citations. Fine-tuning changes how a model behaves, such as format or tone, and is worth it only after a RAG and prompting approach has been measured.',
        },
        process,
      ],
      tools: ['OpenAI', 'Anthropic Claude', 'pgvector', 'Pinecone', 'LangChain', 'LlamaIndex', 'Supabase'],
      faq: [
        {
          q: 'Do we need a vector database?',
          a: 'Usually some form of vector search, but not necessarily a new product. PostgreSQL with the pgvector extension is often enough; dedicated vector databases make sense at larger scale or for specific features.',
        },
        {
          q: 'Can RAG respect user permissions?',
          a: 'Yes. Each indexed passage carries access labels from the source system, and the search only returns passages the current user is allowed to see.',
        },
        {
          q: 'How do you measure whether it works?',
          a: 'We build a test set of real questions with known good answers and score retrieval and answers against it. The same test runs whenever prompts, data or the model change.',
        },
      ],
    },
    {
      slug: 'ai-lead-research',
      name: 'AI lead research & qualification',
      title: 'AI Lead Research & Qualification Agents for B2B | HK Softech',
      description:
        'AI agents that research every new lead or target account, score it against your ideal customer profile and write a sourced brief into your CRM, with human review built in.',
      h1: 'AI lead research and qualification',
      intro:
        'Reps lose hours every week reading websites, LinkedIn pages and news before they can decide whether a lead is worth a call. We build AI workflows that do that research for every lead, score it against your ideal customer profile and put a short, sourced brief in your CRM before a rep opens the record.',
      answer:
        'An AI lead research and qualification workflow takes each new inbound lead or target account, gathers live information from sources such as the company website, your data provider and public news, has a language model summarize it with a source link for every claim, scores the fit against your rules, and writes the result to your CRM. Low-confidence or high-value records go to a person for review. HK Softech builds these workflows in n8n, Make or code, on your own accounts.',
      sections: [
        {
          heading: 'What the workflow does',
          items: [
            'Triggers when a lead fills in a form, a list is imported, or an account is added to a target list',
            'Pulls verified firmographics and contacts from your data provider, never from the model’s memory',
            'Reads the company’s website and recent public news, then summarizes what the company does, who it sells to and any buying signals',
            'Scores fit against your ideal customer profile using rules you can read and change, not a black box',
            'Writes a short brief, the score and the reasons into the CRM record and notifies the owning rep',
            'Routes hot inbound leads for an instant reply and a meeting link, and low-fit leads to nurture',
          ],
        },
        {
          heading: 'Built to be trusted',
          body:
            'Language models will invent a plausible funding round or a contact’s email if you let them. Our workflows fetch real data first and only ask the model to summarize it, attach a source link to every claim and check that the link works, and never let the model produce contact details. Records with missing sources, stale data or low confidence go to a review queue. Every run is logged, so you can see what was researched, from where and why a lead was scored the way it was.',
        },
        {
          heading: 'Where a person stays in the loop',
          items: [
            'Reviewing briefs for your most valuable accounts before outreach',
            'Approving any message before it is sent; the workflow drafts, people send',
            'Handling ambiguous replies, objections and anything that looks like an opt-out',
            'Changing the scoring rules as you learn which leads actually close',
          ],
        },
        {
          heading: 'Data and compliance',
          body:
            'Prospect research uses business information, which is still personal data under laws such as GDPR when it names a person. We keep data in accounts you own, send only what each step needs to the model provider, and design outreach to follow the rules of the markets you sell into, including a clear way to opt out. Our working-with-us page explains how we handle data by region.',
        },
        process,
      ],
      tools: ['n8n', 'Make', 'HubSpot', 'Salesforce', 'Apollo', 'Clay', 'OpenAI', 'Anthropic Claude'],
      faq: [
        {
          q: 'Will this replace our SDRs?',
          a: 'No. It removes the research and data entry so reps spend their time on conversations. Writing to important prospects, handling objections and judging fit on a call still need a person.',
        },
        {
          q: 'How do you stop the AI making things up?',
          a: 'The model never answers from memory. It only summarizes pages and data the workflow has just fetched, every claim carries a source link that is checked, and anything unsourced or low-confidence goes to a review queue instead of the CRM.',
        },
        {
          q: 'Do we need Clay for this?',
          a: 'No. Clay is a good tool for exploring lists, and we can build around it. For research you run every week at volume, a workflow that calls your data provider and model directly is often cheaper and easier to own.',
        },
        {
          q: 'Which CRMs do you support?',
          a: 'HubSpot and Salesforce most often, and any CRM with an API. We map fields in a versioned config so a renamed CRM field cannot silently break the workflow.',
        },
      ],
    },
    {
      slug: 'ai-document-processing',
      name: 'AI document and invoice processing',
      title: 'AI Invoice & Document Processing Automation | HK Softech',
      description:
        'AI document processing for invoices, forms and contracts: extract the data, validate it against your records, route exceptions to a person and post clean data to your systems.',
      h1: 'AI document and invoice processing',
      intro:
        'Invoices, purchase orders, application forms and contracts still arrive as PDFs, scans and email attachments, and someone types them into the accounting system or CRM. We build workflows that read those documents, check the data against your own records, send anything doubtful to a person and post the rest automatically.',
      answer:
        'AI document processing uses AI models to read documents such as invoices, receipts, forms and contracts, extract the fields you need, and pass them into your systems. HK Softech builds it as a full workflow: capture from email or upload, extraction, validation rules against your records, a human review queue for exceptions, and posting to accounting, ERP or CRM with an audit trail.',
      sections: [
        {
          heading: 'Documents we typically automate',
          items: [
            'Supplier invoices and credit notes into accounting or ERP',
            'Receipts and expense claims',
            'Purchase orders, delivery notes and matching against invoices',
            'Application, intake and onboarding forms',
            'Contracts and agreements: key dates, parties, renewal and payment terms',
            'Bank statements and remittance advice for payment reconciliation',
          ],
        },
        {
          heading: 'How the workflow works',
          items: [
            'Capture: documents arrive from a shared mailbox, upload form, scanner or storage folder and are logged with a unique ID',
            'Extraction: an AI model reads the document, including scans and photos, and returns structured fields such as supplier, dates, totals, tax and line items',
            'Validation: rules check the result against your data, for example that the supplier exists, totals add up, tax is consistent, the purchase order matches and the invoice is not a duplicate',
            'Review: anything that fails a rule or falls below a confidence threshold goes to a review screen with the document side by side, so a person approves or corrects it in seconds',
            'Posting: approved data goes to QuickBooks, Xero, your ERP, CRM or database, with the original file attached and every change logged',
          ],
        },
        {
          heading: 'Why validation and review matter more than the model',
          body:
            'Modern AI models read documents far better than older template-based OCR, but none is perfect. In a 2025 research benchmark of invoice extraction, even the strongest models made errors on scanned documents, and bank account numbers were among the hardest fields. A workflow that posts whatever the model returns will eventually pay a wrong amount or a fraudulent bank change. So we design around checks: totals that must reconcile, suppliers and bank details that must match your records, duplicates that are blocked, and a person who approves anything unusual.',
        },
        {
          heading: 'When you may not need AI extraction',
          body:
            'If your suppliers can send structured e-invoices, read them directly instead of extracting data from a PDF. Structured e-invoicing is spreading: the EU has adopted rules that make e-invoicing mandatory for cross-border business within the EU from July 2030, and several countries already require it domestically. We often build both paths: structured invoices go straight through, and PDFs and scans go through AI extraction and review.',
        },
        {
          heading: 'Data and security',
          items: [
            'Models and hosting chosen for your data rules, including providers that do not train on your data and regional hosting where required',
            'Role-based access to the review queue and an audit log of every approval and correction',
            'Sensitive fields such as bank details flagged for extra checks before any change is accepted',
            'Documents retained or deleted according to your retention policy',
          ],
        },
        process,
      ],
      tools: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Azure AI Document Intelligence', 'Google Document AI', 'n8n', 'Make', 'QuickBooks', 'Xero', 'Google Workspace', 'Microsoft 365'],
      work: ['payments-review-desk', 'client-visits-billing-portal'],
      workHeading: 'Related projects: billing and payment review',
      faq: [
        {
          q: 'How accurate is AI invoice processing?',
          a: 'Accuracy depends on document quality, layout variety and the fields you need. Clean digital PDFs extract very reliably; poor scans and handwritten notes less so. We measure accuracy on a sample of your real documents during scoping and set review rules so errors are caught before they reach your books.',
        },
        {
          q: 'Will this replace our accounts payable team?',
          a: 'It removes most of the typing and checking, so the team spends its time on exceptions, supplier questions and approvals. Someone still owns the process and approves anything the rules flag.',
        },
        {
          q: 'Can it handle invoices in different languages and formats?',
          a: 'Yes. Current AI models read many languages and layouts without a template per supplier, which is the main advantage over older OCR tools. We test your mix of suppliers before committing to accuracy targets.',
        },
        {
          q: 'Which systems can the data go into?',
          a: 'Accounting tools such as QuickBooks and Xero, ERPs, CRMs, spreadsheets or your own database, through their APIs or automation platforms such as n8n and Make.',
        },
      ],
    },
  ],
  automation: [
    {
      slug: 'make',
      name: 'Make.com automation',
      title: 'Make.com Automation Agency | Make Scenario Experts | HK Softech',
      description:
        'Make.com automation services: we design, build and fix Make scenarios that connect your apps, with error handling, documentation and usage kept in check.',
      h1: 'Make.com automation services',
      intro:
        'Make is a visual automation platform with a very large library of app connections. We design scenarios that are easy for your team to follow, handle errors properly and do not waste operations.',
      answer:
        'Make.com automation services cover designing, building and maintaining Make scenarios that move data and trigger actions across your apps. HK Softech builds scenarios with error handling, clear naming and documentation, and reviews usage so your plan is not consumed by inefficient steps.',
      sections: [
        {
          heading: 'Typical Make projects',
          items: [
            'Lead capture: forms and ads into the CRM, enriched and routed to the right owner',
            'Client onboarding: contracts, invoices, folders and welcome emails created automatically',
            'Reporting: data pulled from several tools into Google Sheets or a dashboard on a schedule',
            'E-commerce operations: orders, stock and fulfilment updates between store and back office',
          ],
        },
        {
          heading: 'Fixing existing scenarios',
          body:
            'Many teams already have Make scenarios that fail silently or use more operations than they should. We audit them, add error routes and alerts, remove wasted steps and document what each scenario does.',
        },
        {
          heading: 'When Make is not the right tool',
          body:
            'If you need self-hosting, heavy custom code or very high volume, n8n or a small custom service can be the better fit. We will say so in discovery rather than force a tool.',
        },
        process,
      ],
      tools: ['Make', 'HubSpot', 'Google Workspace', 'Airtable', 'Slack', 'Shopify', 'OpenAI'],
      faq: [
        {
          q: 'Should we use Make or n8n?',
          a: 'Make suits teams that want a polished visual editor and a very large app library. n8n suits teams that want self-hosting, code steps and predictable cost at high volume. Our n8n vs Make guide compares them in detail.',
        },
        {
          q: 'Can you work in our existing Make account?',
          a: 'Yes. We work in your account so you own every scenario, and we document the changes we make.',
        },
        {
          q: 'How do you keep Make usage under control?',
          a: 'We filter early so scenarios stop when there is nothing to do, avoid unnecessary polling, and batch work where the apps allow it.',
        },
      ],
    },
    {
      slug: 'crm-automation',
      name: 'CRM and HubSpot automation',
      title: 'CRM & HubSpot Automation Services | Clean Data, Less Admin',
      description:
        'CRM and HubSpot automation: lead routing, deal stages, data enrichment and clean-up, and handoffs between marketing, sales and success, built in your CRM.',
      h1: 'CRM and HubSpot automation',
      intro:
        'A CRM is only as good as the data in it. We automate the admin that sales teams skip, keep records clean, and make handoffs between marketing, sales and customer success happen on time.',
      answer:
        'CRM automation uses workflows inside the CRM, and integrations around it, to create, update and route records without manual work. HK Softech automates HubSpot and other CRMs for lead routing, enrichment, deal-stage tasks, data hygiene and reporting.',
      sections: [
        {
          heading: 'What we automate',
          items: [
            'Lead routing by territory, company size or product interest, with instant owner alerts',
            'Enrichment of new contacts and companies from approved data sources',
            'Deal-stage tasks, reminders and required fields so the pipeline stays accurate',
            'Duplicate detection and merge rules, and standard formats for key fields',
            'Handoff from closed-won to onboarding with the context the next team needs',
          ],
        },
        {
          heading: 'Native workflows first',
          body:
            'Where your CRM can do the job with its own workflows, we use them, because they are easier for your admins to maintain. We add n8n, Make or custom code only for steps the CRM cannot do on its own.',
        },
        process,
      ],
      tools: ['HubSpot', 'Salesforce', 'Pipedrive', 'n8n', 'Make', 'Clay', 'Slack'],
      faq: [
        {
          q: 'Do you work with CRMs other than HubSpot?',
          a: 'Yes. We work with HubSpot most often, and also with Salesforce, Pipedrive and other CRMs that have an API.',
        },
        {
          q: 'Which HubSpot plan do we need?',
          a: 'Workflow features depend on your HubSpot hub and tier. We check what your current plan includes during discovery and design around it before suggesting any upgrade.',
        },
        {
          q: 'Can you clean up our existing CRM data?',
          a: 'Yes. We audit duplicates, missing fields and inconsistent values, agree the rules with you, then clean the data and add automation so it stays clean.',
        },
      ],
    },
    {
      slug: 'client-onboarding-automation',
      name: 'Client onboarding automation',
      title: 'Client Onboarding Automation for Agencies & Firms | HK Softech',
      description:
        'Automate client onboarding from signed contract to kickoff: welcome emails, intake forms, project setup, folders, invoices and reminders, with a person still in the loop.',
      h1: 'Client onboarding automation',
      intro:
        'The weeks after a client signs decide whether they trust you. When onboarding depends on someone remembering every step, welcome emails go out late, folders are missing and the kickoff slips. We automate the repeatable steps, so every client gets the same fast, complete start and your team spends its time on the human parts.',
      answer:
        'Client onboarding automation connects the tools you already use, such as your e-signature tool, CRM, project management, accounting and email, so that a signed contract automatically triggers the welcome email, intake form, project and folder setup, first invoice and kickoff scheduling. HK Softech builds these workflows in n8n, Make or Zapier, with alerts when a client stalls and a named person who checks in during the first week.',
      sections: [
        {
          heading: 'Signs your onboarding needs automating',
          items: [
            'New clients wait hours or days for a welcome email and next steps',
            'Each account manager onboards differently, so clients get different experiences',
            'Someone copies the same details into the CRM, project tool, accounting and shared drive',
            'Kickoffs are delayed because intake information arrives late or incomplete',
            'Nobody notices when a client has not returned a form or booked a call',
          ],
        },
        {
          heading: 'A typical onboarding workflow we build',
          items: [
            'Trigger on the fully signed contract or a closed-won deal, not on "sent", so onboarding never starts early',
            'Personal welcome email within minutes, naming the account manager, with the intake form and a booking link',
            'Project created from a template that matches the service or tier, with owners and due dates already assigned',
            'Shared folders, client portal access and the first invoice created automatically',
            'Team notified in Slack or Teams; approvals for large accounts routed in parallel, not one after another',
            'Kickoff invite sent once intake is complete, with reminders and an alert to the account manager if the client goes quiet',
          ],
        },
        {
          heading: 'What stays human',
          body:
            'Automation should make the first week feel more personal, not less. The welcome comes from a real person’s name and inbox, the account manager gets a task to call the client in the first days, and anything unusual, such as a custom contract term, pauses the workflow for a person to review.',
        },
        {
          heading: 'Built to be reliable',
          items: [
            'Field mapping kept in one place and tested, because wrong mapping is the most common failure',
            'Tested end to end with test records, including missed intakes and clients who never book',
            'Error alerts to a named owner, and a log of every client’s onboarding steps',
            'Documentation of each workflow, so your team can change it later',
          ],
        },
        process,
      ],
      tools: ['n8n', 'Make', 'Zapier', 'HubSpot', 'DocuSign', 'PandaDoc', 'ClickUp', 'Asana', 'Google Workspace', 'Microsoft 365', 'QuickBooks', 'Xero', 'Slack'],
      work: ['hr-consultancy-client-portal'],
      workHeading: 'Related project: a client portal with onboarding',
      faq: [
        {
          q: 'Which tools can you connect?',
          a: 'Most modern e-signature, CRM, project management, accounting, storage and messaging tools, through their APIs or the integrations in n8n, Make or Zapier. We confirm each one during scoping.',
        },
        {
          q: 'Do we need a client portal?',
          a: 'Not always. Many firms start with automated emails, forms and shared folders. A portal makes sense when clients exchange documents and status updates with you often, as in our project for an HR and employment law consultancy.',
        },
        {
          q: 'How long does it take to build?',
          a: 'A standard onboarding flow across a few tools is usually days to a couple of weeks, depending on how many service types and approval rules you have.',
        },
      ],
    },
  ],
  'software-development': [
    {
      slug: 'saas',
      name: 'SaaS development',
      title: 'SaaS Development Company | Build & Scale Your SaaS | HK Softech',
      description:
        'SaaS development from first version to scale: multi-tenant architecture, billing, authentication, admin tools and AI features, on a modern stack you own.',
      h1: 'SaaS development services',
      intro:
        'A SaaS product needs more than features: accounts and teams, billing, permissions, onboarding, admin tools and monitoring. We build those foundations properly, so you can focus on what makes your product different.',
      answer:
        'SaaS development is designing and building software sold as a subscription service, including multi-tenant data, sign-up and billing, roles and permissions, and the infrastructure to run it. HK Softech builds SaaS products on a modern stack, adds AI features where they help, and hands over code you own.',
      sections: [
        {
          heading: 'The SaaS foundations we build',
          items: [
            'Multi-tenant data model: each customer sees only their own data',
            'Authentication, teams, roles and invitations',
            'Subscription billing with plans, trials and usage limits through Stripe',
            'Admin tools for your team: customer lookup, impersonation with audit logs, feature flags',
            'Monitoring, error tracking and automated backups',
          ],
        },
        {
          heading: 'From MVP to scale',
          body:
            'If you are still validating the idea, start with our MVP service and a smaller scope. If you already have customers, we can take over an existing codebase, fix the weak points, and continue building with you.',
        },
        process,
      ],
      tools: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Stripe'],
      faq: [
        {
          q: 'Do we own the code?',
          a: 'Yes. Code, repositories, cloud accounts and domains are set up in your name from the start.',
        },
        {
          q: 'Can you take over an existing SaaS codebase?',
          a: 'Yes. We start with a short code and infrastructure review, report the risks we find, and agree priorities before we change anything.',
        },
        {
          q: 'Which stack do you use?',
          a: 'Usually TypeScript with React or Next.js on the front end, Node.js and PostgreSQL on the back end, and Stripe for billing. We choose based on your team and product, not habit.',
        },
      ],
    },
    {
      slug: 'web-apps',
      name: 'Web app development',
      title: 'Custom Web Application Development Services | HK Softech',
      description:
        'Custom web application development: internal tools, customer portals and dashboards that replace spreadsheets and connect to the systems you already use.',
      h1: 'Custom web application development',
      intro:
        'Many businesses run critical work on spreadsheets and email threads. We build web applications that give that work a proper home: internal tools, customer portals and dashboards connected to your existing systems.',
      answer:
        'Custom web application development is building browser-based software for a specific business need, such as an internal tool, a client portal or a reporting dashboard. HK Softech builds secure, maintainable web apps that connect to your existing data and tools.',
      sections: [
        {
          heading: 'What we build',
          items: [
            'Internal tools that replace shared spreadsheets: approvals, scheduling, inventory, quoting',
            'Customer and partner portals with secure logins and document sharing',
            'Dashboards that combine data from your CRM, finance and operations tools',
            'Booking, ordering and onboarding flows for your customers',
          ],
        },
        {
          heading: 'Build or buy?',
          body:
            'If an off-the-shelf product covers most of what you need, buying is usually cheaper. A custom app is worth it when your process is a competitive advantage, when several tools must work as one, or when per-seat licences cost more than building.',
        },
        process,
      ],
      tools: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Retool'],
      faq: [
        {
          q: 'Can a web app work on mobile?',
          a: 'Yes. We build responsive web apps that work on phones and tablets. A separate native app is only needed for features such as offline use or deep device access.',
        },
        {
          q: 'Can it connect to our existing tools?',
          a: 'Yes, through their APIs. Most modern CRMs, accounting and productivity tools offer one.',
        },
        {
          q: 'Who hosts the application?',
          a: 'It runs in a cloud account in your name. We set up hosting, backups and monitoring, and document how it all works.',
        },
      ],
    },
    {
      slug: 'prototype-to-production',
      name: 'Prototype to production',
      title: 'Lovable & Bolt Prototype to Production Service | HK Softech',
      description:
        'We audit and harden apps built with Lovable, Bolt, v0 and other AI builders: security, data model, tests and deployment, so your prototype is safe to launch.',
      h1: 'Take your AI-built prototype to production',
      intro:
        'You built a working app with Lovable, Bolt or v0 and people like it. Before real customers and real data arrive, it needs the parts AI builders skip: access rules, a sound data model, tests, monitoring and a deployment you own. We add them and keep what already works.',
      answer:
        'HK Softech turns prototypes built with AI app builders into production software. We audit the code and database, fix security gaps such as missing row-level security, move sensitive logic to the server, add tests, backups and monitoring, and deploy from a GitHub repository you own. We keep the interface your users already know and rebuild only what has to be trusted.',
      sections: [
        {
          heading: 'Signs your prototype needs this',
          items: [
            'You are about to invite paying customers or store personal data',
            'Small changes in the builder keep breaking unrelated screens',
            'You are not sure whether one user can see another user’s data',
            'Payments, permissions or integrations run in the browser',
            'The code, database or domain are not in accounts your company owns',
          ],
        },
        {
          heading: 'What we do',
          items: [
            'Ownership first: code moved to your GitHub, accounts moved to your company, exposed keys rotated',
            'Audit report in plain language: data access, secrets, data model, auth, code structure and error handling, each marked keep, harden or rebuild',
            'Security hardening: row-level security or server-side checks on every table and endpoint, tested as an outsider and as another customer',
            'Backend work: payments, permissions and integrations moved to server-side functions or an API',
            'Production basics: staging environment, automated tests on critical paths, backups with a tested restore, error tracking and rate limiting',
            'A clear handover, so you can keep building in the AI tool, with developers, or both',
          ],
        },
        {
          heading: 'Why work with us on this',
          body:
            'Interactive prototypes are a large part of our work: most of the products in our portfolio began as clickable builds with realistic data, made to test a workflow before the full backend. Our own website made the same move, from Lovable to a hand-maintained codebase on GitHub. We know which parts of an AI-built app are worth keeping, and which parts must be rebuilt before launch.',
        },
        {
          heading: 'How it works',
          items: [
            'Free 30-minute call: share the app link and tell us who will use it',
            'Fixed-price audit: a written report and a plan with a quote for the fixes',
            'Hardening and launch in weekly cycles, with a working demo each week',
            'Optional ongoing support once you are live',
          ],
        },
      ],
      tools: ['Lovable', 'Bolt', 'v0', 'Supabase', 'React', 'TypeScript', 'PostgreSQL', 'GitHub', 'Cloudflare'],
      work: ['field-service-management-saas', 'home-care-operations-suite', 'client-visits-billing-portal'],
      workHeading: 'Prototypes we have built',
      faq: [
        {
          q: 'Do you rebuild the whole app?',
          a: 'Rarely. Most AI-built apps have an interface worth keeping. We harden the backend and rebuild only what must be trusted, such as payments, permissions and integrations. A full rebuild is recommended only when the data model is wrong or the code cannot be changed safely.',
        },
        {
          q: 'Can we keep using Lovable or Bolt after you are done?',
          a: 'Yes. With the code in GitHub and changes reviewed before they go live, you can keep using the builder for interface work. Some teams switch to a conventional developer workflow once they have paying customers.',
        },
        {
          q: 'How long does it take?',
          a: 'The audit takes days, not weeks. The fixes depend on what it finds: a small app with a sound data model may need a few weeks; an app with many roles, payments or sensitive data needs more.',
        },
        {
          q: 'Which builders do you work with?',
          a: 'Lovable, Bolt, v0 and similar tools, and apps generated with AI coding assistants. Most use React with a hosted database such as Supabase, which we work with daily.',
        },
      ],
    },
    {
      slug: 'patient-observation-software',
      name: 'Patient observation software',
      title: 'Patient Safety Observation Software Development | HK Softech',
      description:
        'Custom patient safety observation software for behavioral health: timed rounds, 1:1 observation, missed-check alerts, audit-ready reports and multi-facility, white-label SaaS.',
      h1: 'Patient safety observation software for behavioral health',
      intro:
        'Timed safety checks are among the most frequent and most scrutinized tasks on a behavioral health unit, yet many hospitals still record them on paper. We build observation software that makes every round visible as it happens, flags late or missed checks, and produces audit-ready records without retyping.',
      answer:
        'Patient safety observation software replaces paper observation sheets in behavioral health and psychiatric units. Staff record each check on a phone or tablet, the system tracks timing for every patient by observation level, supervisors see overdue checks immediately, and reports for audits are generated from the same data. HK Softech has built this as a multi-tenant, white-label platform, so one product can serve several hospitals with isolated data.',
      sections: [
        {
          heading: 'What paper observation sheets get wrong',
          items: [
            'A late or missed check is only discovered after the shift, if at all',
            'Handwriting, initials and times are hard to read and easy to fill in after the fact',
            'Supervisors cannot see the whole unit’s status without walking the floor',
            'Audits and incident reviews mean pulling and reading stacks of forms',
          ],
        },
        {
          heading: 'What we build',
          items: [
            'Observation workflows by level, such as 5-minute checks, 15-minute rounds and continuous one-to-one (1:1) observation',
            'Fast mobile check entry: patient location, behavior and status in a few taps',
            'Live unit board showing each patient’s next check due, with alerts for anything overdue',
            'Role-based views for nurses, technicians, supervisors and administrators',
            'Handover of observation assignments between staff and shifts',
            'Reports for compliance reviews and incident investigations, exportable without retyping',
            'Multi-tenant and white-label setup for vendors selling to several facilities',
          ],
        },
        {
          heading: 'Built around policy, not just screens',
          body:
            'Observation levels, check intervals and documentation rules differ between organizations and are set in each hospital’s own policy. Accreditation bodies such as The Joint Commission expect high-risk patients in units with ligature risks to be on continuous 1:1 observation by qualified staff. The software should make those rules configurable per facility and enforce them, rather than hard-code one hospital’s policy.',
        },
        {
          heading: 'Buy or build?',
          body:
            'If an existing observation product fits your workflow and integrations, buying is usually faster. Custom development makes sense when you are a health-tech company building your own product to sell, when you need the observation data inside your own platform or EHR workflow, or when off-the-shelf tools cannot follow your policies. We start with a clickable prototype using fictional data, so clinical staff can test the workflow before anything is built underneath.',
        },
        {
          heading: 'Privacy and security',
          body:
            'Observation records are health data. We build with role-based access, audit logs of every change, encryption and hosting in the region you choose, designed for the rules of your market such as HIPAA in the United States or GDPR in Europe. Formal compliance also depends on your hosting agreements and policies, and we say so in writing at the start.',
        },
      ],
      tools: ['React', 'TypeScript', 'PostgreSQL', 'Role-based access control', 'Multi-tenant architecture', 'Progressive web apps'],
      work: ['behavioral-health-observation-platform'],
      workHeading: 'Observation platform we have built',
      faq: [
        {
          q: 'Does it work on phones and tablets?',
          a: 'Yes. Staff record checks on mobile devices as they walk the unit. It can run as a mobile-friendly web app or be packaged for managed hospital devices.',
        },
        {
          q: 'Can it serve several hospitals?',
          a: 'Yes. The platform we built is multi-tenant: each hospital has its own users, settings and isolated data, and the product can carry each operator’s brand.',
        },
        {
          q: 'Can it connect to our EHR?',
          a: 'Often, depending on what the EHR exposes. Many support standards such as HL7 FHIR or vendor APIs. We confirm what is possible during scoping before promising an integration.',
        },
        {
          q: 'Can we try the workflow before committing?',
          a: 'Yes. We usually start with a clickable prototype with fictional patients, so nurses and supervisors can test it on the unit and give feedback before the full build.',
        },
      ],
    },
  ],
  gtm: [
    {
      slug: 'gtm-engineering',
      name: 'GTM engineering',
      title: 'GTM Engineering Services | Data, Automation & AI for Sales',
      description:
        'GTM engineering services: we build the data, automation and AI workflows behind your go-to-market, from account lists and enrichment to signals and routing.',
      h1: 'GTM engineering services',
      intro:
        'GTM engineering applies engineering to sales and marketing: data pipelines, enrichment, signals and automation that let a small team reach the right accounts at the right time. We build and run that system with you.',
      answer:
        'GTM engineering is the practice of building the technical systems behind go-to-market: account and contact data, enrichment, intent and timing signals, AI research and automated routing into the CRM and outreach tools. HK Softech designs these systems and hands them over documented.',
      sections: [
        {
          heading: 'What a GTM engineering engagement delivers',
          items: [
            'An ideal customer profile turned into filters you can actually run',
            'Account and contact lists built and enriched from several data sources',
            'Signals such as hiring, funding or technology changes that mark good timing',
            'AI research that writes a short, accurate brief on each account',
            'Automatic routing of qualified accounts into the CRM and sequences',
          ],
        },
        {
          heading: 'How it differs from outbound lead generation',
          body:
            'Our outbound service runs campaigns for you. GTM engineering builds the machine behind any campaign, so your own team can run it. Many clients start with one and add the other.',
        },
        process,
      ],
      tools: ['Clay', 'Apollo', 'HubSpot', 'n8n', 'OpenAI', 'Smartlead', 'Google Sheets'],
      faq: [
        {
          q: 'What is a GTM engineer?',
          a: 'A GTM engineer builds the data and automation systems that sales and marketing teams use, combining skills from sales operations, data and software. Our article on GTM engineering explains the role in detail.',
        },
        {
          q: 'Do we need Clay?',
          a: 'Clay is a popular tool for enrichment and research workflows, but it is not required. We choose tools based on your data needs, volume and budget.',
        },
        {
          q: 'Is the data compliant with privacy rules?',
          a: 'We use reputable data providers, keep records of data sources, and set up opt-out handling. Rules differ by country, so we agree the target regions and approach with you first.',
        },
      ],
    },
    {
      slug: 'revops',
      name: 'RevOps consulting',
      title: 'RevOps Consulting: Revenue Operations for B2B | HK Softech',
      description:
        'RevOps consulting for B2B teams: one funnel definition, clean CRM data, connected tools and reporting that shows where revenue is won and lost.',
      h1: 'RevOps consulting',
      intro:
        'When marketing, sales and customer success each use their own definitions and tools, nobody trusts the numbers. Revenue operations (RevOps) aligns the process, data and systems so the whole team works from one version of the truth.',
      answer:
        'RevOps (revenue operations) consulting aligns the processes, data and tools of marketing, sales and customer success around one revenue funnel. HK Softech defines stages and handoffs, cleans and connects CRM data, automates the busywork and builds reporting leadership can trust.',
      sections: [
        {
          heading: 'What we deliver',
          items: [
            'A shared funnel: lifecycle stages, definitions and entry and exit rules',
            'CRM structure: properties, pipelines and required fields that match the process',
            'Integrations between CRM, marketing, billing and support tools',
            'Dashboards for pipeline, conversion by stage, sales cycle and source',
            'A short operating manual so the system survives staff changes',
          ],
        },
        {
          heading: 'Signs you need RevOps',
          items: [
            'Marketing and sales report different lead numbers',
            'Forecasts rely on spreadsheets outside the CRM',
            'Leads wait hours or days for follow-up',
            'Nobody can say which channel produces customers, not just leads',
          ],
        },
        process,
      ],
      tools: ['HubSpot', 'Salesforce', 'Stripe', 'Looker Studio', 'n8n', 'Make', 'Google Sheets'],
      faq: [
        {
          q: 'What is the difference between RevOps and sales ops?',
          a: 'Sales ops supports the sales team. RevOps covers the whole revenue process across marketing, sales and customer success, so handoffs and reporting are consistent end to end.',
        },
        {
          q: 'Do we need a full-time RevOps hire?',
          a: 'Not always. Many growing companies start with an external project to set up the system, then hire once there is enough ongoing work.',
        },
        {
          q: 'How long does a RevOps project take?',
          a: 'It depends on the number of tools and the state of the data. After discovery you get a written scope with a timeline.',
        },
      ],
    },
  ],
  'digital-marketing': [
    {
      slug: 'seo',
      name: 'B2B and SaaS SEO',
      title: 'B2B & SaaS SEO Agency | Technical SEO & Content | HK Softech',
      description:
        'B2B and SaaS SEO: technical fixes, keyword strategy built on buyer intent, service and comparison pages, and content measured by leads, not just traffic.',
      h1: 'B2B and SaaS SEO services',
      intro:
        'B2B buyers search for solutions, comparisons and answers long before they talk to sales. We make sure your site is technically sound and has a strong page for each of those searches.',
      answer:
        'B2B and SaaS SEO is improving a business website so it ranks in search for the queries potential customers use, through technical fixes, pages matched to buyer intent and content that earns links and trust. HK Softech measures SEO by leads and pipeline, using Search Console and your CRM.',
      sections: [
        {
          heading: 'What the work includes',
          items: [
            'Technical audit: crawling, indexing, site speed, structured data and internal links',
            'Keyword research grouped by intent: problem, solution, comparison and brand',
            'Service, use-case and comparison pages written for buyers, not just keywords',
            'Articles that answer real questions from your sales calls and support tickets',
            'Monthly reporting from Search Console, GA4 and your CRM',
          ],
        },
        {
          heading: 'What we will not do',
          body:
            'We do not buy links, publish near-duplicate pages for every keyword or city, or mass-produce thin AI articles. Google\'s spam policies target those tactics, and a penalty costs far more than it ever gains.',
        },
        process,
      ],
      tools: ['Google Search Console', 'Google Analytics 4', 'Ahrefs', 'Semrush', 'Screaming Frog', 'Schema.org'],
      faq: [
        {
          q: 'How long does SEO take to work?',
          a: 'Google says some changes show within hours and others take several months. Specific, lower-competition searches usually move first; broad terms take longer.',
        },
        {
          q: 'Do you use AI to write content?',
          a: 'We use AI tools to speed up research and drafting, but every page is planned, fact-checked and edited by a person, and based on real expertise. Google judges content by its helpfulness, not by how it was produced.',
        },
        {
          q: 'Do you guarantee rankings?',
          a: 'No. Nobody controls Google\'s rankings, and Google itself warns against agencies that guarantee them. We commit to the work, the reporting and transparent results.',
        },
      ],
    },
    {
      slug: 'aeo',
      name: 'AEO and AI search optimization',
      title: 'AEO Services: Answer Engine & AI Search Optimization',
      description:
        'Answer engine optimization (AEO): structure your content so AI assistants and AI search features can find, understand and cite your business.',
      h1: 'AEO and AI search optimization',
      intro:
        'Buyers increasingly ask AI assistants and AI search features instead of scrolling results. Answer engine optimization (AEO) makes your content easy for those systems to find, understand and quote.',
      answer:
        'AEO (answer engine optimization) is structuring and writing content so AI-powered search features and assistants can retrieve it and cite it in their answers. It builds on SEO: Google says its AI features rely on the same core systems, so crawlable, helpful and clearly structured pages come first.',
      sections: [
        {
          heading: 'What we do',
          items: [
            'Make sure key pages can be crawled and indexed, including by the crawlers AI tools use',
            'Lead each page with a direct, quotable answer to the question it targets',
            'Add question-led headings and visible FAQs that match how people ask',
            'Use structured data so your organization, services and articles are clearly described',
            'Build consistent facts about your business across your site and trusted profiles',
          ],
        },
        {
          heading: 'How we measure it',
          body:
            'AI answers are harder to track than classic rankings. We combine Search Console data, referral traffic from AI tools in analytics, and regular manual checks of a fixed set of buyer questions across the main AI assistants.',
        },
        process,
      ],
      tools: ['Google Search Console', 'Google Analytics 4', 'Schema.org', 'Bing Webmaster Tools'],
      faq: [
        {
          q: 'Is AEO different from SEO?',
          a: 'It is an extension of SEO, not a replacement. The foundations are the same; AEO puts extra weight on direct answers, clear structure and consistent facts that AI systems can quote.',
        },
        {
          q: 'Can you guarantee we appear in ChatGPT or Google AI answers?',
          a: 'No. Nobody controls which sources AI systems cite. We improve the factors that make your content easier to retrieve and quote, and report what changes.',
        },
        {
          q: 'Do we need special AI files on our site?',
          a: 'Google says no special files or markup are needed for its AI features. The priority is good, crawlable content; proposed formats such as llms.txt are optional extras with no confirmed effect on Google.',
        },
      ],
    },
    {
      slug: 'ppc',
      name: 'Google Ads (PPC) management',
      title: 'Google Ads Management for B2B | PPC Agency | HK Softech',
      description:
        'B2B Google Ads management: high-intent keywords, tight landing pages, offline conversion tracking from your CRM, and spend optimized for pipeline.',
      h1: 'Google Ads management for B2B',
      intro:
        'Google Ads can bring in buyers who are searching right now, or burn budget on clicks that never become customers. We set campaigns up to buy the right searches and optimize on the outcomes that matter to you.',
      answer:
        'PPC (pay-per-click) management for B2B is planning, running and optimizing paid search campaigns, mainly on Google Ads, to win qualified leads. HK Softech focuses on high-intent keywords, dedicated landing pages and conversion tracking that feeds CRM outcomes back into bidding.',
      sections: [
        {
          heading: 'How we run campaigns',
          items: [
            'Keyword selection around buying intent, with strict negative keyword lists',
            'Dedicated landing pages for each campaign theme',
            'Conversion tracking for forms and calls, plus offline conversions from the CRM',
            'Bidding strategies chosen for your volume and conversion data',
            'Weekly search-term reviews and monthly reporting on cost per qualified lead',
          ],
        },
        {
          heading: 'Is paid search right for you?',
          body:
            'It works best when people already search for what you sell and a customer is worth enough to cover the click costs. If search volume is low, we will tell you, and LinkedIn ads or outbound may be a better first channel.',
        },
        process,
      ],
      tools: ['Google Ads', 'Google Analytics 4', 'Google Tag Manager', 'HubSpot', 'Looker Studio'],
      faq: [
        {
          q: 'How much should we spend on Google Ads?',
          a: 'It depends on click costs in your market and how many leads you need. We estimate a test budget from keyword data during discovery, before any spend.',
        },
        {
          q: 'Do you charge a percentage of ad spend?',
          a: 'We quote management as a fixed monthly fee based on scope, so our fee does not rise just because spend does.',
        },
        {
          q: 'Who owns the ad account?',
          a: 'You do. Campaigns run in an account in your name with your billing, and we get access as managers.',
        },
      ],
    },
    {
      slug: 'linkedin-ads',
      name: 'LinkedIn ads',
      title: 'LinkedIn Ads Agency for B2B Lead Generation | HK Softech',
      description:
        'LinkedIn ads for B2B: precise targeting by role, company and industry, offers that earn the click, lead-gen forms synced to your CRM, measured by pipeline.',
      h1: 'LinkedIn ads for B2B',
      intro:
        'LinkedIn lets you target by job title, seniority, company size and industry, which no other ad platform matches for B2B. It is also expensive per click, so offers, creative and follow-up must be planned carefully.',
      answer:
        'LinkedIn ads management is planning and running paid campaigns on LinkedIn to reach specific business audiences. HK Softech builds targeting from your ideal customer profile, creates offers and creative, syncs lead-gen forms to your CRM and reports on meetings and pipeline.',
      sections: [
        {
          heading: 'What we set up',
          items: [
            'Audiences by role, seniority, company size and industry, or uploaded account lists',
            'Offers matched to buying stage: guides, assessments, webinars or direct demos',
            'Ad creative and copy tested in small, clear variations',
            'Lead-gen forms synced to the CRM with instant follow-up',
            'Retargeting of website visitors and video viewers',
          ],
        },
        {
          heading: 'LinkedIn ads plus outbound',
          body:
            'Running ads to the same account list your sales team is contacting helps buyers recognize your name before a call. We coordinate both so they support each other.',
        },
        process,
      ],
      tools: ['LinkedIn Campaign Manager', 'HubSpot', 'Google Analytics 4', 'Canva', 'Figma'],
      faq: [
        {
          q: 'Is LinkedIn advertising worth the cost?',
          a: 'It can be when a customer is worth a lot and your buyers are easy to define by role and company. For low-value products the click costs are usually too high.',
        },
        {
          q: 'Can you target a list of specific companies?',
          a: 'Yes. LinkedIn supports matched audiences from an uploaded list of companies or contacts, subject to minimum audience sizes.',
        },
        {
          q: 'Do lead-gen forms work better than landing pages?',
          a: 'Lead-gen forms often convert more because they are pre-filled, but leads can be less qualified. We test both and judge them by meetings and pipeline, not form fills.',
        },
      ],
    },
  ],
};
