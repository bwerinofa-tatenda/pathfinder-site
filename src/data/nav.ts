export type NavItem = { href: string; title: string; blurb: string };

export const services: NavItem[] = [
  {
    href: '/services/ai-readiness-assessment',
    title: 'AI Readiness Assessment',
    blurb: 'Find out where automation pays before you build anything.',
  },
  {
    href: '/services/ai-agents',
    title: 'AI Agents',
    blurb: 'Agents that read, sort, draft and hand over, with a person in charge.',
  },
  {
    href: '/services/operational-automation',
    title: 'Operational Automation',
    blurb: 'Take the repetitive admin out of approvals, onboarding and reporting.',
  },
  {
    href: '/services/system-data-integration',
    title: 'System & Data Integration',
    blurb: 'Connect the tools you already pay for, so data stops being re-keyed.',
  },
  {
    href: '/services/secure-ai-implementation',
    title: 'Secure AI Implementation',
    blurb: 'AI with POPIA, access control and audit trails designed in.',
  },
  {
    href: '/services/sales-marketing',
    title: 'Sales & Marketing Automation',
    blurb: 'Faster follow-up, cleaner CRM data and campaigns that go out on time.',
  },
  {
    href: '/services/revenue-operations',
    title: 'Revenue Operations',
    blurb: 'One view of revenue, from first enquiry to paid invoice.',
  },
];

export const industries: NavItem[] = [
  {
    href: '/use-cases/cybersecurity-automation',
    title: 'Cyber Security & Technology',
    blurb: 'Ticket triage, client onboarding and reporting for MSPs and tech firms.',
  },
  {
    href: '/use-cases/financial-services',
    title: 'Financial Services',
    blurb: 'FICA onboarding, document collection and client reviews.',
  },
  {
    href: '/use-cases/legal-services',
    title: 'Legal Services',
    blurb: 'Matter intake, conflict checks and document workflows.',
  },
  {
    href: '/use-cases/recruitment',
    title: 'Recruitment',
    blurb: 'Screening, interview scheduling and candidate updates.',
  },
];

export const company: NavItem[] = [
  { href: '/company/about', title: 'About', blurb: 'Who we are and how we work.' },
  { href: '/company/careers', title: 'Careers', blurb: 'Build automations with us.' },
  { href: '/blog', title: 'Blog', blurb: 'Practical articles on automation and AI.' },
  { href: '/guides', title: 'Guides', blurb: 'Longer reads for buyers.' },
];
