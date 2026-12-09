// Single source of truth for service pages.
// Rule: describe what we do and how. Never add client results, numbers or
// testimonials here unless they are real and approved by the client.

export type FAQ = { q: string; a: string };

export type Section = { heading: string; body?: string; items?: string[] };

export type Page = {
  slug: string;
  name: string; // short menu name
  title: string; // <title>, ~60 chars
  description: string; // meta description, ~155 chars
  h1: string;
  intro: string;
  answer: string; // 2-3 sentence direct answer used at the top (AEO)
  sections: Section[];
  tools?: string[];
  faq: FAQ[];
};

export type Hub = Page & { subs: Page[]; plannedSubs?: string[]; blurb: string };

const process: Section = {
  heading: 'How an engagement works',
  items: [
    'Discovery call (30 minutes): we learn the goal, the tools you already use and where time or revenue is being lost.',
    'Written scope: what we will build, what it connects to, how we will know it works, and a fixed quote or a time-and-materials estimate.',
    'Build in short cycles: you see working progress every week, not a big reveal at the end.',
    'Test the critical paths with real data, then launch.',
    'Handover: documentation, a walkthrough recording and the option of ongoing support.',
  ],
};

export const hubs: Hub[] = [
  {
    slug: 'ai-development',
    blurb: 'AI agents, chatbots and LLM features built on your data and tools.',
    name: 'AI services',
    title: 'AI Development Services: Agents, Chatbots & LLM Apps | HK Softech',
    description:
      'AI development services for growing businesses: custom AI agents, chatbots and LLM integrations built on your data and tools, with clear scope and handover.',
    h1: 'AI development services',
    intro:
      'We design and build AI systems that do real work inside your business: agents that research and act, assistants that answer from your own documents, and LLM features inside your product.',
    answer:
      'AI development services cover designing, building and connecting AI models such as GPT and Claude to your data, tools and workflows. HK Softech builds custom AI agents, chatbots and LLM integrations, and hands them over with documentation so your team can run them.',
    sections: [
      {
        heading: 'What we build',
        items: [
          'AI agents that research, decide and take actions across your tools',
          'Chatbots and assistants that answer from your own knowledge base',
          'Retrieval-augmented generation (RAG) over documents, tickets and CRM data',
          'LLM features inside existing products: summaries, classification, extraction, drafting',
          'Evaluation and guardrails so outputs can be checked before they reach customers',
        ],
      },
      {
        heading: 'When AI is the wrong answer',
        body:
          'Some problems are solved faster and cheaper by a plain automation or a better form. In discovery we will tell you when a rules-based workflow beats a model, because an AI system you do not need is a cost you keep paying.',
      },
      process,
    ],
    tools: ['OpenAI', 'Anthropic Claude', 'n8n', 'Make', 'LangChain', 'Vector databases', 'Supabase', 'HubSpot'],
    faq: [
      {
        q: 'Which AI models do you work with?',
        a: 'We work with the major hosted models, including OpenAI GPT and Anthropic Claude, and choose per task based on quality, cost and data rules. The system is built so the model can be swapped later.',
      },
      {
        q: 'Is our data used to train the AI?',
        a: 'Business API plans from the major providers state that API data is not used for training by default. We confirm the current terms for the provider you choose and design the system so sensitive data is only sent where needed.',
      },
      {
        q: 'How long does an AI project take?',
        a: 'It depends on scope and on how ready your data is. After discovery you get a written scope with a timeline before any build starts.',
      },
    ],
    subs: [
      {
        slug: 'ai-agents',
        name: 'AI agent development',
        title: 'AI Agent Development Services | Custom AI Agents | HK Softech',
        description:
          'Custom AI agent development: agents that research, reason and act across your CRM, inbox and tools, with human review where it matters.',
        h1: 'AI agent development services',
        intro:
          'An AI agent is software that uses a language model to plan steps and use tools on its own: searching, reading, updating records, drafting messages. We build agents for specific jobs, connected to the systems you already use.',
        answer:
          'AI agent development is building software that uses a language model to plan and carry out multi-step tasks with tools, such as researching an account and updating your CRM. HK Softech builds single-purpose and multi-agent systems with human approval steps where mistakes would be costly.',
        sections: [
          {
            heading: 'Jobs agents do well',
            items: [
              'Account and lead research before a sales call',
              'Inbox triage: classify, route and draft replies for review',
              'Back-office checks: compare documents, flag mismatches, fill records',
              'Internal assistants that answer questions from company knowledge',
              'Multi-step workflows where each step needs judgment, not just rules',
            ],
          },
          {
            heading: 'How we keep agents reliable',
            items: [
              'One clear job per agent, with limited tools and permissions',
              'Human approval before anything is sent to a customer or money moves',
              'Logs of every step so you can see what the agent did and why',
              'Test sets of real examples, re-run whenever prompts or models change',
            ],
          },
          process,
        ],
        tools: ['OpenAI', 'Anthropic Claude', 'n8n', 'LangChain', 'HubSpot', 'Google Workspace', 'Slack'],
        faq: [
          {
            q: 'What is the difference between an AI agent and an automation?',
            a: 'An automation follows fixed rules you define in advance. An agent decides the next step itself based on what it finds. Many good systems combine both: rules for the predictable parts, an agent for the parts that need judgment.',
          },
          {
            q: 'Can an AI agent work with our CRM?',
            a: 'Yes, if the CRM has an API, which HubSpot, Salesforce, Pipedrive and most modern CRMs do. The agent gets only the permissions its job needs.',
          },
          {
            q: 'What does it cost to build an AI agent?',
            a: 'Cost depends on the number of tools it connects to, how much review and testing it needs, and model usage. Read our guide on what drives AI agent cost, then book a call for a written quote.',
          },
        ],
      },
    ],
    plannedSubs: ['Custom AI chatbots', 'RAG and LLM integration'],
  },
  {
    slug: 'automation',
    blurb: 'n8n and Make workflows that remove repetitive work across your tools.',
    name: 'Automation',
    title: 'AI Automation Agency: n8n, Make & Workflow Automation | HK Softech',
    description:
      'AI automation agency for growing teams. We connect your tools with n8n and Make, remove repetitive work and add AI where judgment is needed.',
    h1: 'AI automation agency',
    intro:
      'We connect the tools your team already uses so data moves on its own, and we add AI steps where a task needs reading, sorting or writing. The goal is fewer copy-paste jobs and fewer things that fall through the cracks.',
    answer:
      'An AI automation agency builds workflows that move data between your business tools and use AI for steps that need judgment, such as classifying emails or drafting replies. HK Softech builds these on n8n and Make, documents them and hands them over.',
    sections: [
      {
        heading: 'Common automations',
        items: [
          'Lead capture: form to CRM to Slack alert to follow-up task',
          'Inbox and ticket triage with AI classification',
          'Invoices and documents: extract fields and file them',
          'Reporting: pull data from several tools into one weekly summary',
          'Onboarding: accounts, emails and tasks created when a deal closes',
        ],
      },
      {
        heading: 'n8n or Make?',
        body:
          'Both are strong. n8n can be self-hosted and suits teams that want control over data and cost at volume; Make is quick to start with a polished visual editor. We recommend one after seeing your volumes, data rules and who will maintain it.',
      },
      process,
    ],
    tools: ['n8n', 'Make', 'Zapier', 'HubSpot', 'Google Workspace', 'Slack', 'Airtable', 'OpenAI'],
    faq: [
      {
        q: 'Do we need to change the tools we use?',
        a: 'Usually not. Automation works with the tools you already have, as long as they offer an API or a supported integration.',
      },
      {
        q: 'Who maintains the automations after launch?',
        a: 'You choose: we hand over documentation and a walkthrough so your team can maintain them, or we support them on an ongoing basis.',
      },
    ],
    subs: [
      {
        slug: 'n8n',
        name: 'n8n automation',
        title: 'n8n Automation Agency | n8n Experts for AI Workflows | HK Softech',
        description:
          'n8n automation agency: we design, build and self-host n8n workflows and AI agents, connect your CRM and inbox, and hand over clean, documented flows.',
        h1: 'n8n automation agency',
        intro:
          'n8n is a workflow automation platform you can run in the cloud or on your own server. We build n8n workflows and AI agents for sales, operations and support teams, and we set up hosting when you want to own it.',
        answer:
          'An n8n automation agency designs, builds and maintains workflows in n8n, the open workflow platform that can be self-hosted. HK Softech builds n8n workflows and AI agent flows, connects them to your CRM, inbox and databases, and documents every flow.',
        sections: [
          {
            heading: 'What we do with n8n',
            items: [
              'New workflows from scratch, designed around your process',
              'AI agent flows using n8n AI nodes with OpenAI or Claude',
              'Self-hosted n8n setup with backups and updates',
              'Migration from Zapier or Make when cost or limits become a problem',
              'Clean-up of existing flows: error handling, naming, documentation',
            ],
          },
          {
            heading: 'Why teams choose n8n',
            items: [
              'Self-hosting keeps data on infrastructure you control',
              'Code steps (JavaScript or Python) when a no-code step is not enough',
              'Pricing that does not grow per step the way some tools do',
            ],
          },
          process,
        ],
        tools: ['n8n', 'OpenAI', 'Anthropic Claude', 'HubSpot', 'Postgres', 'Google Workspace', 'Slack'],
        faq: [
          {
            q: 'Can you host n8n for us?',
            a: 'Yes. We can set up n8n Cloud, or self-host it on a server you own, with backups and an update routine.',
          },
          {
            q: 'Can you move our Zapier workflows to n8n?',
            a: 'Yes. We map each Zap, rebuild it in n8n, run both in parallel while we compare results, then switch off the old one.',
          },
        ],
      },
    ],
    plannedSubs: ['Make.com automation', 'CRM and HubSpot automation'],
  },
  {
    slug: 'software-development',
    blurb: 'MVPs, SaaS products and web apps on a modern stack you own.',
    name: 'Software development',
    title: 'Custom Software Development Company: MVPs & SaaS | HK Softech',
    description:
      'Custom software development for startups and growing businesses: MVPs, SaaS products and web apps built with modern stacks and AI-accelerated delivery.',
    h1: 'Custom software development',
    intro:
      'We build web products from first version to production: MVPs to test an idea, SaaS platforms, internal tools and customer portals. AI tools speed up the build; experienced engineering judgment keeps it maintainable.',
    answer:
      'Custom software development is designing and building software for a specific business need instead of buying an off-the-shelf product. HK Softech builds MVPs, SaaS products and web apps using modern stacks such as React and TypeScript, with AI-accelerated delivery.',
    sections: [
      {
        heading: 'What we build',
        items: [
          'MVPs to validate a product idea with real users',
          'SaaS products with accounts, billing and admin areas',
          'Internal tools and dashboards that replace spreadsheets',
          'Customer portals connected to your CRM or database',
          'AI features inside new or existing products',
        ],
      },
      {
        heading: 'AI-accelerated, not AI-generated',
        body:
          'We use AI coding tools to move faster on boilerplate and tests. Architecture, security, data design and code review stay with experienced engineers, so the product holds up after launch.',
      },
      process,
    ],
    tools: ['React', 'TypeScript', 'Next.js', 'Astro', 'Node.js', 'Supabase', 'Postgres', 'Stripe', 'Cursor'],
    faq: [
      {
        q: 'Do we own the code?',
        a: 'Yes. Code lives in a repository you own from day one, and you receive full access at handover.',
      },
      {
        q: 'Can you take over an app built with a no-code or AI builder?',
        a: 'Often yes. We review the code and data, then advise whether to extend it, harden it or rebuild the parts that will not scale.',
      },
    ],
    subs: [
      {
        slug: 'mvp',
        name: 'MVP development',
        title: 'MVP Development Services for Startups | HK Softech',
        description:
          'MVP development services: we help founders scope the smallest product that tests the idea, then design, build and launch it with clean code you own.',
        h1: 'MVP development services',
        intro:
          'An MVP (minimum viable product) is the smallest version of a product that real users can use, so you learn whether the idea works before spending more. We help you decide what goes in, build it, and launch it.',
        answer:
          'MVP development services help founders define, build and launch the smallest usable version of a product to test demand. HK Softech scopes MVPs around one core user journey, builds them on a modern stack you own, and plans what comes after launch.',
        sections: [
          {
            heading: 'How we scope an MVP',
            items: [
              'Name the one question the MVP must answer, such as "will teams pay for this?"',
              'Map the single journey a user needs to get value',
              'Cut everything else to a later list, in writing',
              'Agree on what to measure after launch',
            ],
          },
          {
            heading: 'What you get',
            items: [
              'A working product on its own domain',
              'Code in a repository you own',
              'Analytics on the key actions',
              'A short list of next steps based on what users do',
            ],
          },
          process,
        ],
        tools: ['React', 'TypeScript', 'Next.js', 'Supabase', 'Stripe', 'Vercel', 'Cursor'],
        faq: [
          {
            q: 'How fast can an MVP be built?',
            a: 'It depends on scope. Keeping the MVP to one core journey is the biggest factor in speed, and the written scope after discovery includes a timeline.',
          },
          {
            q: 'Can the MVP grow into the full product?',
            a: 'Yes. We build on production-grade foundations so the MVP can be extended rather than thrown away, unless you choose a quick prototype on purpose.',
          },
        ],
      },
    ],
    plannedSubs: ['SaaS development', 'Web app development'],
  },
  {
    slug: 'gtm',
    blurb: 'Target lists, AI research and outbound that fills your pipeline.',
    name: 'GTM services',
    title: 'Go-to-Market Agency for B2B: Outbound, GTM Engineering | HK Softech',
    description:
      'Go-to-market services for B2B companies: ideal customer profile, outbound lead generation, GTM engineering and CRM systems that turn research into pipeline.',
    h1: 'Go-to-market services for B2B',
    intro:
      'We build the systems behind pipeline: who to target, how to find and research them, what to say, and how every touch is tracked in your CRM. Strategy and the machinery to run it, together.',
    answer:
      'A go-to-market (GTM) agency helps a company decide who to sell to and builds the systems to reach them, such as outbound campaigns, data enrichment and CRM workflows. HK Softech combines GTM strategy with GTM engineering, so research, outreach and follow-up run as one system.',
    sections: [
      {
        heading: 'What we deliver',
        items: [
          'Ideal customer profile and target account lists',
          'Data enrichment and AI research on each account',
          'Personalized outbound sequences by email and LinkedIn',
          'CRM setup so every lead, reply and next step is tracked',
          'Weekly reporting on replies, meetings and pipeline',
        ],
      },
      {
        heading: 'Deliverability first',
        body:
          'Cold email only works if it reaches the inbox. We set up separate sending domains, authentication (SPF, DKIM, DMARC), warm-up and sending limits before any campaign starts, and follow the opt-out rules of the markets you sell into.',
      },
      process,
    ],
    tools: ['Clay', 'Apollo', 'HubSpot', 'LinkedIn Sales Navigator', 'Instantly', 'n8n', 'OpenAI'],
    faq: [
      {
        q: 'Do you guarantee meetings?',
        a: 'No. Results depend on the offer, the market and the list. We commit to the work, the targets we agree on and transparent weekly reporting, and we change course quickly when something does not work.',
      },
      {
        q: 'Will cold email hurt our main domain?',
        a: 'Not when it is set up properly. Outreach is sent from separate, authenticated domains so your main domain\'s reputation is protected.',
      },
    ],
    subs: [
      {
        slug: 'outbound-lead-generation',
        name: 'Outbound lead generation',
        title: 'B2B Lead Generation Agency: Outbound & Cold Email | HK Softech',
        description:
          'B2B outbound lead generation: targeted lists, AI-assisted research, personalized cold email and LinkedIn outreach, with deliverability set up properly.',
        h1: 'B2B outbound lead generation',
        intro:
          'Outbound means reaching companies that fit your ideal customer profile before they find you. We build the list, research each account, write the outreach and run it, with every reply tracked in your CRM.',
        answer:
          'B2B outbound lead generation is finding companies that match your ideal customer and contacting them directly by email, LinkedIn or phone to book meetings. HK Softech builds targeted lists, uses AI to research each account, and runs personalized sequences on properly authenticated domains.',
        sections: [
          {
            heading: 'The outbound system',
            items: [
              'Define the ideal customer profile and buying triggers',
              'Build and verify the contact list',
              'Research each account with AI so messages reference something real',
              'Write and test sequences with clear, low-friction asks',
              'Hand positive replies to your calendar and CRM automatically',
            ],
          },
          {
            heading: 'Compliance',
            body:
              'Outreach follows the rules of the markets you target, such as CAN-SPAM in the US and GDPR-based rules in the UK and EU, including a clear way to opt out.',
          },
          process,
        ],
        tools: ['Clay', 'Apollo', 'Instantly', 'HubSpot', 'LinkedIn Sales Navigator', 'OpenAI'],
        faq: [
          {
            q: 'How many leads will we get?',
            a: 'We do not promise a number before seeing your market and offer. After the first two to three weeks of sending, the reply and meeting data tells us what to expect and what to change.',
          },
          {
            q: 'Do you write the emails?',
            a: 'Yes. We write and test the sequences, and you approve the messaging before anything is sent.',
          },
        ],
      },
    ],
    plannedSubs: ['GTM engineering', 'RevOps consulting'],
  },
  {
    slug: 'digital-marketing',
    blurb: 'SEO, AEO, Google Ads and LinkedIn, measured by pipeline.',
    name: 'Digital marketing',
    title: 'B2B Digital Marketing Agency: SEO, PPC & LinkedIn | HK Softech',
    description:
      'B2B digital marketing for tech and service companies: SEO, content, Google Ads and LinkedIn ads, measured by leads and pipeline rather than clicks.',
    h1: 'B2B digital marketing',
    intro:
      'Marketing that is measured by leads and pipeline, not impressions. We plan and run SEO, content, Google Ads and LinkedIn ads for B2B companies, connected to your CRM so you can see what produces revenue.',
    answer:
      'A B2B digital marketing agency plans and runs online channels such as SEO, content, Google Ads and LinkedIn ads to win business customers. HK Softech ties each channel to tracked conversions in your CRM so spend follows what produces pipeline.',
    sections: [
      {
        heading: 'Channels',
        items: [
          'SEO and content: service pages and articles that answer buyer questions',
          'Answer engine optimization: content structured to be cited by AI search',
          'Google Ads for high-intent searches',
          'LinkedIn ads for precise B2B targeting',
          'Analytics and conversion tracking in GA4 and your CRM',
        ],
      },
      {
        heading: 'How we measure',
        body:
          'Every campaign is set up with conversion tracking before it spends. We report on leads, meetings and pipeline by channel, so budget moves to what works.',
      },
      process,
    ],
    tools: ['Google Search Console', 'Google Analytics 4', 'Google Ads', 'LinkedIn Campaign Manager', 'HubSpot', 'Astro'],
    faq: [
      {
        q: 'How long does SEO take?',
        a: 'Google says some changes take effect in hours and others take several months. Specific, lower-competition searches usually move first; broad terms take longer.',
      },
      {
        q: 'What is AEO?',
        a: 'Answer engine optimization means structuring content so AI assistants and AI search features can quote it. Google says its AI features use the same core ranking systems, so helpful, well-structured pages are the foundation.',
      },
    ],
    subs: [],
    plannedSubs: ['SEO for SaaS', 'PPC management', 'LinkedIn ads'],
  },
];

export const findHub = (slug: string) => hubs.find((h) => h.slug === slug);
