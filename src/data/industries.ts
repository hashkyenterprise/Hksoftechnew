// Industry pages. Each one answers "can you help a business like mine?"
// with problems and use cases specific to that industry (not a name swap).
import type { Page } from './services';

export type Industry = Page & { blurb: string; services: { hub: string; sub?: string }[] };

export const industries: Industry[] = [
  {
    slug: 'saas',
    blurb: 'Product, AI features and the growth engine for software companies.',
    name: 'SaaS companies',
    title: 'AI, Automation & Growth for SaaS Companies | HK Softech',
    description:
      'For SaaS companies: build product and AI features faster, automate onboarding and RevOps, and build the outbound and SEO engine that grows ARR.',
    h1: 'AI, software and growth for SaaS companies',
    intro:
      'SaaS teams have to ship product, prove AI value and grow revenue at the same time, usually with a small team. We help on all three with one connected plan.',
    answer:
      'HK Softech helps SaaS companies ship product and AI features, automate the operations behind trials, onboarding and billing, and build go-to-market systems such as outbound, SEO and RevOps. One team covers product and growth, so the data flows between them.',
    sections: [
      {
        heading: 'Common SaaS problems we solve',
        items: [
          'The roadmap is full and AI features keep slipping',
          'Trial users sign up but never reach the moment the product proves its value',
          'Product usage data never reaches the CRM, so sales calls the wrong accounts',
          'Outbound and content depend on one founder who has no time left',
        ],
      },
      {
        heading: 'What we typically build',
        items: [
          'LLM features inside the product: summaries, search, assistants and extraction',
          'Onboarding automation triggered by what users do, or fail to do, in the product',
          'Product-usage signals synced to the CRM for product-led sales',
          'Comparison, alternative and use-case pages that capture buyers searching for solutions',
        ],
      },
    ],
    services: [
      { hub: 'software-development', sub: 'saas' },
      { hub: 'ai-development', sub: 'rag-llm-integration' },
      { hub: 'gtm', sub: 'revops' },
      { hub: 'digital-marketing', sub: 'seo' },
    ],
    faq: [
      {
        q: 'Can you work alongside our in-house engineers?',
        a: 'Yes. We can own a feature end to end or work inside your repository and process, with code reviews by your team.',
      },
      {
        q: 'Do you work with early-stage SaaS?',
        a: 'Yes. For pre-launch products our MVP service keeps scope small and focused on validating the idea.',
      },
    ],
  },
  {
    slug: 'professional-services',
    blurb: 'Automation and client acquisition for consultancies, accountants and law firms.',
    name: 'Professional services',
    title: 'Automation & AI for Professional Services Firms | HK Softech',
    description:
      'For consultancies, accounting and law firms: automate intake, documents and reporting with AI, and build a steady pipeline of the right clients.',
    h1: 'Automation and AI for professional services firms',
    intro:
      'In a professional services firm, billable time is the product. Every hour spent on intake, chasing documents or formatting reports is an hour not sold. We automate that work carefully and help firms win clients more predictably.',
    answer:
      'HK Softech helps consultancies, accounting firms, law firms and agencies automate client intake, document collection, drafting and reporting, using workflow automation and AI with human review. We also build referral-independent client acquisition through SEO and targeted outbound.',
    sections: [
      {
        heading: 'Where time goes today',
        items: [
          'Client intake and conflict or eligibility checks done by hand',
          'Chasing clients for documents over email',
          'Copying data between practice management, billing and spreadsheets',
          'First drafts of routine letters, summaries and reports written from scratch',
        ],
      },
      {
        heading: 'What we automate',
        items: [
          'Intake forms that create the client record, folders and engagement letter automatically',
          'Document request portals with reminders until everything is in',
          'AI first drafts of routine documents from templates and case data, always reviewed by a professional',
          'Search across past work and internal knowledge, with access controls',
        ],
      },
      {
        heading: 'Confidentiality first',
        body:
          'Client data stays in systems you control. We choose AI providers and settings that meet your confidentiality obligations, limit what data each tool can see, and keep a person in the loop for anything sent to clients.',
      },
    ],
    services: [
      { hub: 'automation', sub: 'n8n' },
      { hub: 'ai-development', sub: 'chatbots' },
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'gtm', sub: 'outbound-lead-generation' },
    ],
    faq: [
      {
        q: 'Is it safe to use AI with confidential client data?',
        a: 'It can be, with the right provider terms, access limits and human review. We review your obligations with you first and design the system around them.',
      },
      {
        q: 'Can you connect to our practice management software?',
        a: 'If it has an API or reliable export, yes. We check this in discovery before quoting.',
      },
    ],
  },
  {
    slug: 'ecommerce',
    blurb: 'Store operations, customer service AI and paid growth for online brands.',
    name: 'E-commerce',
    title: 'Automation & AI for E-commerce Brands | HK Softech',
    description:
      'For e-commerce brands: automate orders, stock and fulfilment, answer customers with AI support grounded in your policies, and grow with SEO and paid search.',
    h1: 'Automation and AI for e-commerce brands',
    intro:
      'Online stores run on many connected tools: the store, marketplaces, inventory, shipping, support and ads. When they do not talk to each other, people fill the gaps by hand. We connect them and add AI where it removes real work.',
    answer:
      'HK Softech helps e-commerce brands automate order, inventory and fulfilment workflows between their store and back-office tools, deploy AI customer service grounded in their own policies, and grow revenue with SEO, Google Ads and better product content.',
    sections: [
      {
        heading: 'Operations we automate',
        items: [
          'Order routing to warehouses or suppliers, with tracking sent back to the customer',
          'Stock sync between the store, marketplaces and inventory system',
          'Low-stock alerts and purchase order drafts',
          'Returns and refunds workflows with clear rules and approvals',
        ],
      },
      {
        heading: 'AI where it pays off',
        items: [
          'Support assistant that answers order-status, shipping and returns questions from your policies and order data',
          'Product description and attribute clean-up at scale, reviewed before publishing',
          'Review and ticket analysis to find product and delivery problems early',
        ],
      },
    ],
    services: [
      { hub: 'automation', sub: 'make' },
      { hub: 'ai-development', sub: 'chatbots' },
      { hub: 'digital-marketing', sub: 'ppc' },
      { hub: 'digital-marketing', sub: 'seo' },
    ],
    faq: [
      {
        q: 'Do you work with Shopify?',
        a: 'Yes. Shopify, WooCommerce and most store platforms with an API can be connected to your other tools.',
      },
      {
        q: 'Will an AI support assistant upset customers?',
        a: 'Not if it is scoped well. It answers the questions it can answer reliably, such as order status, and hands everything else to your team with the context attached.',
      },
    ],
  },
  {
    slug: 'agencies',
    blurb: 'White-label builds and internal automation for marketing and digital agencies.',
    name: 'Agencies',
    title: 'White-Label AI & Automation Partner for Agencies | HK Softech',
    description:
      'For marketing and digital agencies: a white-label partner for AI, automation and development projects, plus automation of your own reporting and onboarding.',
    h1: 'AI, automation and development partner for agencies',
    intro:
      'Clients now ask their agencies for AI agents, automations and custom builds. We work behind your brand as a delivery partner, and help automate your own agency operations.',
    answer:
      'HK Softech is a white-label delivery partner for marketing and digital agencies, building AI agents, automations, web apps and integrations for their clients under the agency\'s brand. We also automate agency operations such as client onboarding and reporting.',
    sections: [
      {
        heading: 'White-label delivery',
        items: [
          'We scope with you, build to your standards and stay invisible to your client if you prefer',
          'AI agents, chatbots, n8n and Make automations, and custom web apps',
          'Clear handover documentation your team can present as its own',
          'Agreed response times for fixes after launch',
        ],
      },
      {
        heading: 'Automating your own agency',
        items: [
          'Client onboarding: contracts, access requests, folders and kickoff scheduling',
          'Reporting pulled automatically from ad platforms, analytics and CRM into one report',
          'Time tracking and project data synced to invoicing',
        ],
      },
    ],
    services: [
      { hub: 'automation', sub: 'n8n' },
      { hub: 'ai-development', sub: 'ai-agents' },
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'automation', sub: 'crm-automation' },
    ],
    faq: [
      {
        q: 'Will you contact our clients directly?',
        a: 'Only if you want us to. By default we work through you and sign a confidentiality agreement covering your clients.',
      },
      {
        q: 'How do you price white-label work?',
        a: 'Per project from a written scope, so you can set your own margin.',
      },
    ],
  },
];
