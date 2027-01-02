// Portfolio. Source: projects Hasan built in the HK Softech Lovable workspace
// (project descriptions and code), Oct 2025 to Nov 2026.
// Rules: describe only what was built. No invented metrics or quotes.
// Client company names are withheld by default (SHOW_CLIENT_NAMES) until
// Hasan confirms each client is happy to be named.
export const SHOW_CLIENT_NAMES = true; // Hasan approved 2026-12-10, except Albatha (keep anonymous)

export type Work = {
  slug: string;
  title: string;
  client?: string; // shown only if SHOW_CLIENT_NAMES
  country?: string;
  image?: string; // /work/<slug>.webp, real screenshot of the delivered product
  sector: string;
  kind: 'Platform' | 'Interactive prototype' | 'Website' | 'Mobile app' | 'Data migration';
  year: string;
  summary: string;
  challenge: string;
  built: string[];
  roles?: string[];
  stack: string[];
  services: { label: string; href: string }[];
};

const SW = { label: 'Software development', href: '/services/software-development/' };
const SAAS = { label: 'SaaS development', href: '/services/software-development/saas/' };
const WEB = { label: 'Web app development', href: '/services/software-development/web-apps/' };
const MVP = { label: 'MVP development', href: '/services/software-development/mvp/' };
const AUTO = { label: 'Automation', href: '/services/automation/' };
const MKT = { label: 'Digital marketing', href: '/services/digital-marketing/' };

export const work: Work[] = [
  {
    slug: 'behavioral-health-observation-platform',
    image: '/work/behavioral-health-observation-platform.webp',
    client: 'MedFlow',
    title: 'Patient safety observation platform for behavioral health hospitals',
    sector: 'Healthcare',
    kind: 'Platform',
    year: '2026',
    summary:
      'A white-label SaaS platform that replaces paper forms for patient safety observations in behavioral health hospitals.',
    challenge:
      'Behavioral health units run frequent, timed safety checks on patients, traditionally recorded on paper. Paper makes missed or late checks hard to spot and reporting slow, and each hospital needs its own users and data.',
    built: [
      'Digital workflows for 5-minute safety checks, 15-minute observation rounds and one-to-one (1:1) observations',
      'Multi-tenant design: several hospitals on one platform with isolated data and user management',
      'Role-based dashboards for administrators, nurses, technicians and supervisors',
      'Reporting on completed observations for oversight and audits',
      'White-label setup so the platform can carry each operator’s brand',
    ],
    roles: ['Administrator', 'Nurse', 'Technician', 'Supervisor'],
    stack: ['React', 'TypeScript', 'Role-based access control', 'Multi-tenant architecture'],
    services: [{ label: 'Patient observation software', href: '/services/software-development/patient-observation-software/' }, SAAS, AUTO],
  },
  {
    slug: 'home-care-operations-suite',
    image: '/work/home-care-operations-suite.webp',
    client: 'QSP Core Solutions',
    title: 'Home care operations suite with EVV and service notes',
    sector: 'Healthcare',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A rebuild of a home and community care provider’s operations application: scheduling, electronic visit verification, service notes and compliance in one place.',
    challenge:
      'Care providers must schedule visits, prove that each visit happened, document the service, and keep authorizations, medication and incident records audit-ready. The project recreated the provider’s existing application interface faithfully from screenshots, as the base for further development.',
    built: [
      'Scheduling and visit detail views',
      'Simulated electronic visit verification (EVV) clock-in and clock-out',
      'Service-note creation and review workflow',
      'Authorizations, medication records, incidents and compliance sections',
      'Applicant tracking and staff training modules',
      'Reports with CSV export',
    ],
    stack: ['React', 'TypeScript', 'TanStack'],
    services: [WEB, SW],
  },
  {
    slug: 'client-visits-billing-portal',
    image: '/work/client-visits-billing-portal.webp',
    client: 'Compass Drug Screening of West Michigan',
    country: 'United States',
    title: 'Client journey, visits and billing portal for a drug screening provider',
    sector: 'Healthcare',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'An operations portal that follows each client from first visit through services, billing and payment, with an audit trail.',
    challenge:
      'Client records, visits, services, payers and invoices lived in separate places, so nobody had one view of where a client stood or what was still unbilled.',
    built: [
      'Client, visit, service, payer, invoice and payment records in one model',
      'Lifecycle view showing where each client is in the journey',
      'Billing, lab and dashboard views',
      'Audit entries for changes, with seeded demo data for testing flows',
    ],
    stack: ['React', 'TanStack Router', 'Zustand', 'TypeScript'],
    services: [WEB, AUTO],
  },
  {
    slug: 'payments-review-desk',
    image: '/work/payments-review-desk.webp',
    client: 'Compass Drug Screening of West Michigan',
    country: 'United States',
    title: 'Payments review and billing desk for a drug screening provider',
    sector: 'Healthcare',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A focused operations portal for reviewing incoming payments and keeping billing records accurate.',
    challenge:
      'Billing teams needed a single desk to review payments against billing records and fix mismatches, instead of working across spreadsheets.',
    built: [
      'Payment review queue and billing record management',
      'Shared billing helpers and application state across screens',
      'Fictional seeded data so workflows could be tested safely before integration',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript'],
    services: [{ label: 'AI document and invoice processing', href: '/services/ai-development/ai-document-processing/' }, WEB],
  },
  {
    slug: 'hr-consultancy-client-portal',
    image: '/work/hr-consultancy-client-portal.webp',
    client: 'Mitchell HR Partners',
    country: 'United Kingdom',
    title: 'Client portal for an HR and employment law consultancy',
    sector: 'Professional services',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A unified portal for a UK-based HR consultancy to manage HR documents, client onboarding and employment law cases.',
    challenge:
      'The consultancy wanted one professional workspace for documents, onboarding and cases that it could demonstrate to a prospective client before a full build.',
    built: [
      'HR document management area',
      'Client onboarding workflow',
      'Employment law case tracking',
      'Realistic sample data and working navigation, designed for client demonstrations',
    ],
    stack: ['React', 'TypeScript'],
    services: [MVP, WEB],
  },
  {
    slug: 'career-development-platform',
    title: 'Individual development plan and career platform for a diversified group',
    sector: 'Enterprise HR',
    kind: 'Platform',
    year: '2026',
    summary:
      'A platform for managing individual development plans (IDPs) and career progression across a group of companies.',
    challenge:
      'Development plans were hard to keep consistent across many companies and managers, and HR had limited oversight of progress.',
    built: [
      'Development plans that align individual goals with role requirements and career milestones',
      'Role-based access with tailored dashboards for employees, line managers, executives and HR administrators',
      'Integrated learning and training plans with progress tracking',
      'Group-wide oversight of professional growth for HR',
    ],
    roles: ['Employee', 'Line manager', 'Executive', 'HR administrator'],
    stack: ['React', 'TypeScript', 'Role-based access control'],
    services: [WEB, SW],
  },
  {
    slug: 'employee-data-migration-hub',
    title: 'Employee data migration and HR self-service hub',
    sector: 'Enterprise HR',
    kind: 'Data migration',
    year: '2026',
    summary:
      'A central HR data hub that migrates core employee records and collects missing data from employees after go-live.',
    challenge:
      'Moving to a new HR system meant migrating employee master data accurately, then gathering details the old system never held.',
    built: [
      'Migration of employee master data, personal identification and communication records',
      'Data validation and reporting to catch errors before and after go-live',
      'Post-go-live collection of addresses and family information through Power Apps',
      'An HR dashboard for administrators',
    ],
    stack: ['Microsoft Power Apps', 'React', 'TypeScript'],
    services: [AUTO, WEB],
  },
  {
    slug: 'field-service-management-saas',
    image: '/work/field-service-management-saas.webp',
    client: 'FieldPro',
    title: 'Field service management SaaS for trade businesses',
    sector: 'Field services',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A SaaS product for plumbing, electrical and HVAC businesses to run jobs, workers, inventory and invoicing.',
    challenge:
      'Trade businesses juggle jobs, technicians, stock and invoices across calls, paper and spreadsheets. The goal was a complete, clickable product that demonstrates every workflow before the back end is built.',
    built: [
      'Company, job, worker, inventory and invoicing management',
      'Scheduling and dispatching with interactive dashboards',
      'Role-based access for super admins, admins and field workers',
      'Communication logging with customers',
      'Reporting, all driven by realistic data and front-end logic that mimics the future back end',
    ],
    roles: ['Super admin', 'Admin', 'Field worker'],
    stack: ['React', 'TypeScript'],
    services: [SAAS, MVP],
  },
  {
    slug: 'multi-branch-pet-services-platform',
    client: 'Pawsitive Hub',
    title: 'Multi-branch pet services booking and management platform',
    sector: 'Consumer services',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'Online booking, customer management and operations for a pet services business with several locations.',
    challenge:
      'Each branch handled bookings and customers its own way, and the owner had no central view of appointments, memberships and payments.',
    built: [
      'Online booking for customers',
      'Separate portals for administrators, branch managers, staff and customers',
      'Appointments, pet profiles, memberships and payments',
      'Central oversight across branches',
    ],
    roles: ['Administrator', 'Branch manager', 'Staff', 'Customer'],
    stack: ['React', 'TypeScript'],
    services: [SAAS, WEB],
  },
  {
    slug: 'security-guard-performance-app',
    image: '/work/security-guard-performance-app.webp',
    client: 'ABRE Facilities Management',
    country: 'United Arab Emirates',
    title: 'Gamified performance and learning app for security guards in Dubai',
    sector: 'Security services',
    kind: 'Mobile app',
    year: '2026',
    summary:
      'A mobile app that improves guard fitness, knowledge, professionalism and teamwork through challenges, courses and rewards.',
    challenge:
      'Security companies struggle to keep a spread-out workforce engaged with training and standards between shifts.',
    built: [
      '"Guard Points" earned by completing challenges and learning modules',
      'Rewards that guards can redeem with their points',
      'A personal dashboard to track progress',
      'An interface built on Material Design 3 principles',
    ],
    stack: ['Material Design 3', 'React', 'TypeScript'],
    services: [MVP, SW],
  },
  {
    slug: 'real-estate-transaction-portal',
    client: 'TransactPro',
    image: '/work/real-estate-transaction-portal.webp',
    title: 'Real estate transaction and document management portal',
    sector: 'Real estate',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A portal for managing property transactions, their document checklists and e-signatures.',
    challenge:
      'Every real estate transaction needs the right documents, in the right state, before closing. Tracking that manually per deal is slow and error-prone.',
    built: [
      'Transaction-specific document checklists',
      'Attachments tab for document management',
      'DocuSign e-signature action in the workflow',
      'A document rules module for conditional requirements and formatting',
    ],
    stack: ['React', 'TypeScript', 'DocuSign'],
    services: [WEB, AUTO],
  },
  {
    slug: 'luxury-menswear-storefront',
    image: '/work/luxury-menswear-storefront.webp',
    client: 'White Pigeon',
    title: 'Editorial storefront for a luxury menswear brand',
    sector: 'E-commerce',
    kind: 'Interactive prototype',
    year: '2026',
    summary:
      'A premium e-commerce storefront for a collection of white menswear, including kurtas and thobes.',
    challenge:
      'The brand needed a storefront that matches a premium, minimalist identity, prototyped with placeholder pricing and imagery so the experience could be approved first.',
    built: [
      'Editorial, minimalist storefront in an ivory, charcoal and champagne palette',
      'Collection, product detail and brand story pages',
      'A simulated shopping flow for testing the customer journey',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript'],
    services: [WEB, MKT],
  },
  {
    slug: 'ecommerce-redesign',
    image: '/work/ecommerce-redesign.webp',
    client: 'Alf Mabrook',
    country: 'United Arab Emirates',
    title: 'Redesign of a gift store for Hajj, Umrah and celebrations',
    sector: 'E-commerce',
    kind: 'Website',
    year: '2026',
    summary:
      'A redesigned storefront for curated gifts for Hajj, Umrah, Khatam al-Quran and other milestone moments, with product imagery first and shopping by occasion.',
    challenge:
      'The existing store made it hard to see the product range at a glance, so browsing felt slow.',
    built: [
      'Modern, visual-first layout centred on product imagery',
      'Shopping by occasion, so customers find the right gift faster',
      'Clearer navigation across the main product categories',
      'Responsive storefront for mobile and desktop',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript'],
    services: [WEB, MKT],
  },
  {
    slug: 'restaurant-launch-page',
    image: '/work/restaurant-launch-page.webp',
    client: 'Fig & Olive',
    country: 'United Arab Emirates',
    title: 'Launch page for a fine dining restaurant in Sharjah',
    sector: 'Hospitality',
    kind: 'Website',
    year: '2026',
    summary:
      'A premium landing page that introduced a new fine dining restaurant to guests in Sharjah ahead of its full website.',
    challenge:
      'The restaurant needed a polished online presence quickly, before the full site was ready, using its official brand assets.',
    built: [
      'Brand-led landing page using the restaurant’s official logos and imagery',
      'Messaging for the upcoming launch',
      'A foundation for the full website that followed',
    ],
    stack: ['React', 'TypeScript'],
    services: [WEB, MKT],
  },
];
