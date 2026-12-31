// Industry pages. Each one answers "can you help a business like mine?"
// with problems and use cases specific to that industry (not a name swap).
import type { Page } from './services';

export type Industry = Page & {
  blurb: string;
  services: { hub: string; sub?: string }[];
  work?: string[]; // slugs from work.ts: real delivered projects in this sector
  reading?: { title: string; href: string }[];
};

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
    work: ['hr-consultancy-client-portal'],
    reading: [
      { title: 'Client onboarding automation', href: '/services/automation/client-onboarding-automation/' },
      { title: 'How much does workflow automation cost?', href: '/blog/workflow-automation-cost/' },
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
    work: ['luxury-menswear-storefront', 'ecommerce-redesign'],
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
  {
    slug: 'healthcare',
    blurb: 'Care operations software, compliance workflows and patient-safety tools.',
    name: 'Healthcare',
    title: 'Healthcare Software Development & Automation | HK Softech',
    description:
      'Custom healthcare software for care providers and health-tech founders: observation and EVV workflows, billing portals, multi-tenant SaaS and safe AI automation.',
    h1: 'Healthcare software development and automation',
    intro:
      'Care teams still run critical work on paper, spreadsheets and disconnected tools. We build the operational software that replaces them: safety checks, visit verification, service notes, billing and audit trails.',
    answer:
      'HK Softech builds custom software for healthcare providers and health-tech companies: patient-safety observation platforms, home care operations with electronic visit verification (EVV), client and billing portals, and multi-tenant SaaS for selling to many facilities. Every build starts with roles, audit trails and data separation, because those are what auditors and buyers ask about first.',
    sections: [
      {
        heading: 'Common healthcare problems we solve',
        items: [
          'Timed safety checks and observation rounds are recorded on paper, so missed or late checks surface only after the fact',
          'Visits, service notes, authorizations and incidents live in separate tools, which makes every audit a scramble',
          'Billing teams reconcile payments against records in spreadsheets, and unbilled services slip through',
          'A health-tech founder needs a working, credible product to show hospitals before raising money or signing pilots',
        ],
      },
      {
        heading: 'What we typically build',
        items: [
          'Observation and safety-check workflows with timers, roles and supervisor dashboards',
          'Home and community care suites: scheduling, EVV clock-in and clock-out, service notes and compliance records',
          'Client journey and billing portals with a full audit trail of every change',
          'White-label, multi-tenant SaaS so one platform can serve many facilities with isolated data',
          'AI helpers for low-risk tasks such as summarising notes or drafting reports, always with a human review step',
        ],
      },
      {
        heading: 'How we handle health data',
        body:
          'We design for the privacy rules your market applies, such as HIPAA in the United States or GDPR in the UK and EU, with role-based access, audit logs, encryption and data kept in the region you choose. Formal compliance is a shared responsibility with your hosting provider and your own policies, and we say so in writing at the start of a project rather than promising a certificate we cannot issue.',
      },
    ],
    services: [
      { hub: 'software-development', sub: 'saas' },
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'automation' },
      { hub: 'ai-development', sub: 'ai-agents' },
    ],
    work: ['behavioral-health-observation-platform', 'home-care-operations-suite', 'client-visits-billing-portal', 'payments-review-desk'],
    reading: [
      { title: 'Patient safety observation software', href: '/services/software-development/patient-observation-software/' },
      { title: 'Electronic visit verification (EVV): a practical guide', href: '/blog/evv-electronic-visit-verification-guide/' },
      { title: 'What is multi-tenant SaaS architecture?', href: '/blog/multi-tenant-saas-architecture/' },
      { title: 'What drives the cost of building an AI agent?', href: '/blog/ai-agent-cost-drivers/' },
      { title: 'How much does SaaS development cost?', href: '/blog/saas-development-cost/' },
    ],
    faq: [
      {
        q: 'Can you build a HIPAA-ready application?',
        a: 'We build with the technical safeguards HIPAA expects, such as access control, audit logging and encryption, and deploy on infrastructure that will sign a business associate agreement. Compliance also depends on your own policies and training, which we help you document but cannot certify.',
      },
      {
        q: 'Can you start from our existing system?',
        a: 'Yes. One of our healthcare projects started by recreating a provider’s existing application from screenshots so the team could keep familiar screens while the product was rebuilt underneath.',
      },
      {
        q: 'Do you build prototypes for health-tech founders?',
        a: 'Yes. A clickable prototype with realistic, fictional data is often the fastest way to test workflows with clinicians and show investors, before the full back end is built.',
      },
    ],
  },
  {
    slug: 'field-services',
    blurb: 'Scheduling, dispatch and booking software for trade and service businesses.',
    name: 'Field & home services',
    title: 'Field Service Software Development for Trades & Services | HK Softech',
    description:
      'Custom field service software for trades, cleaning, security and multi-branch service businesses: scheduling, dispatch, bookings, invoicing and mobile staff apps.',
    h1: 'Software for field and home service businesses',
    intro:
      'Service businesses win or lose on scheduling. When jobs, staff, stock and invoices live in calls, paper and spreadsheets, technicians sit idle and invoices go out late. We build the system that ties them together.',
    answer:
      'HK Softech builds custom software for field and home service businesses: job scheduling and dispatch, online booking, customer and membership management, inventory, invoicing and mobile apps for staff in the field. We also build field service SaaS products for founders who want to sell to trade businesses.',
    sections: [
      {
        heading: 'Common problems we solve',
        items: [
          'The office dispatches jobs by phone and WhatsApp, and nobody has a live view of who is where',
          'Each branch takes bookings its own way, so the owner cannot see appointments, memberships or revenue in one place',
          'Off-the-shelf field service tools charge per user and still do not fit how the business actually works',
          'Frontline staff training and performance are tracked on paper, if at all',
        ],
      },
      {
        heading: 'What we typically build',
        items: [
          'Job, worker, inventory and invoicing management with role-based access',
          'Scheduling and dispatch dashboards for the office, and simple job views for workers on their phones',
          'Customer booking portals with reminders, memberships and online payment',
          'Multi-branch oversight for owners and branch managers',
          'Mobile apps that make training and performance visible through courses, challenges and rewards',
          'Automations that send booking confirmations, review requests and overdue invoice reminders',
        ],
      },
      {
        heading: 'Buy, build or both?',
        body:
          'If a standard tool such as Jobber, ServiceTitan or Housecall Pro fits your workflow, use it: it will be cheaper than custom software. Custom makes sense when you run several service lines or branches, need a workflow the tools do not support, or are building a product to sell. Often the right answer is a standard tool plus automations around it, and we will tell you which on the first call.',
      },
    ],
    services: [
      { hub: 'software-development', sub: 'saas' },
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'automation', sub: 'n8n' },
      { hub: 'software-development', sub: 'mvp' },
    ],
    work: ['field-service-management-saas', 'multi-branch-pet-services-platform', 'security-guard-performance-app'],
    reading: [
      { title: 'How much does workflow automation cost?', href: '/blog/workflow-automation-cost/' },
      { title: 'How much does it cost to build an MVP?', href: '/blog/mvp-cost-factors/' },
    ],
    faq: [
      {
        q: 'Can workers use it on their phones?',
        a: 'Yes. Field workers get mobile-friendly job views or a dedicated mobile app, depending on whether they need offline access and device features such as GPS or the camera.',
      },
      {
        q: 'Can you connect it to our accounting software?',
        a: 'Usually yes. Common accounting tools such as QuickBooks, Xero and Zoho Books have APIs, so invoices and payments can sync automatically.',
      },
    ],
  },
  {
    slug: 'hr-people-operations',
    blurb: 'HR portals, data migration and people-development platforms.',
    name: 'HR & people operations',
    title: 'HR Software Development & HR Automation Services | HK Softech',
    description:
      'Custom HR software and automation: employee data migration, self-service portals, career and development platforms, and client portals for HR consultancies.',
    h1: 'HR software development and people-operations automation',
    intro:
      'HR teams sit on the most sensitive data in the company and often manage it with spreadsheets, email and a system that does not quite fit. We build the portals, migrations and automations that make people operations reliable.',
    answer:
      'HK Softech builds custom HR software and automation: employee data migration into a new HR system, self-service portals that collect missing employee data, individual development plan (IDP) and career platforms, and client portals for HR and employment law consultancies. Access is role-based from day one, because HR data is personal data.',
    sections: [
      {
        heading: 'Common HR problems we solve',
        items: [
          'A move to a new HR system needs employee master data migrated accurately, and the old system never held everything',
          'Development plans are inconsistent across companies and managers, and HR cannot see progress',
          'An HR consultancy shares documents and case updates with clients over email',
          'Onboarding and offboarding depend on someone remembering every step',
        ],
      },
      {
        heading: 'What we typically build',
        items: [
          'Data migration with validation reports before and after go-live',
          'Employee self-service forms, for example in Microsoft Power Apps, to collect data after go-live',
          'Development plan and learning platforms with dashboards for employees, managers, executives and HR',
          'Client portals for HR consultancies: documents, onboarding and employment law case tracking',
          'Onboarding and offboarding automations across HR, IT and payroll tools',
        ],
      },
    ],
    services: [
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'automation' },
      { hub: 'ai-development', sub: 'chatbots' },
    ],
    work: ['employee-data-migration-hub', 'career-development-platform', 'hr-consultancy-client-portal'],
    reading: [
      { title: 'How much does workflow automation cost?', href: '/blog/workflow-automation-cost/' },
      { title: 'How much does an AI chatbot cost?', href: '/blog/ai-chatbot-cost/' },
    ],
    faq: [
      {
        q: 'Do you work with Microsoft 365 and Power Apps?',
        a: 'Yes. Where a company already runs on Microsoft 365, Power Apps and Power Automate are often the quickest and cheapest way to build HR forms and approvals.',
      },
      {
        q: 'Can an AI assistant answer employee HR questions?',
        a: 'Yes, from your approved policy documents, with sources shown and a route to a person for anything sensitive or personal. We do not let it make HR decisions.',
      },
    ],
  },
  {
    slug: 'real-estate',
    blurb: 'Transaction, document and lead-handling systems for real estate teams.',
    name: 'Real estate',
    title: 'Real Estate Software Development & Automation | HK Softech',
    description:
      'Custom real estate software and automation: transaction and document portals with e-signatures, lead routing and follow-up, and AI assistants for property enquiries.',
    h1: 'Real estate software development and automation',
    intro:
      'Every property deal is a checklist of documents, signatures and deadlines, and every lead goes cold if nobody replies quickly. We build the systems that keep both moving.',
    answer:
      'HK Softech builds software and automation for brokerages, property managers and real estate tech companies: transaction portals with document checklists and e-signatures, lead capture and instant follow-up, and AI assistants that answer property enquiries from your own listings data.',
    sections: [
      {
        heading: 'Common real estate problems we solve',
        items: [
          'Agents track documents for each deal in folders and email, and missing paperwork is found days before closing',
          'Leads from portals, ads and the website arrive in different inboxes and wait hours for a reply',
          'The same enquiry questions about price, availability and viewings are answered by hand all day',
        ],
      },
      {
        heading: 'What we typically build',
        items: [
          'Transaction portals with checklists that change by deal type, attachments and DocuSign e-signature',
          'Document rules that flag missing or incorrectly formatted documents before they block a closing',
          'Lead routing from every source into one CRM, with an instant first reply and agent assignment',
          'AI enquiry assistants that answer from your listings and hand qualified leads to an agent',
        ],
      },
    ],
    services: [
      { hub: 'software-development', sub: 'web-apps' },
      { hub: 'automation', sub: 'crm-automation' },
      { hub: 'ai-development', sub: 'chatbots' },
    ],
    work: ['real-estate-transaction-portal'],
    reading: [
      { title: 'How much does an AI chatbot cost?', href: '/blog/ai-chatbot-cost/' },
      { title: 'HubSpot vs Salesforce for small B2B teams', href: '/blog/hubspot-vs-salesforce/' },
    ],
    faq: [
      {
        q: 'Can you integrate with our CRM and listing portals?',
        a: 'Where the CRM or portal offers an API or lead email, yes. We check what each one supports during scoping before promising an integration.',
      },
      {
        q: 'Do you build property listing websites?',
        a: 'Yes, as part of a wider build. Our focus is the systems behind the website: deals, documents and lead handling.',
      },
    ],
  },
];
