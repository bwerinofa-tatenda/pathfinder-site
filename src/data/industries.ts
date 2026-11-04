type Area = { title: string; problem: string; items: string[] };

export interface Industry {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  problemTitle: string;
  context: string;
  pressures: string[];
  consequence: string;
  areasTitle: string;
  areasIntro: string;
  areas: Area[];
  workflows: string[];
  approachTitle: string;
  approachIntro: string;
  focus?: { title: string; intro: string; items: { title: string; body: string }[]; outro: string };
  closing: { title: string; body: string };
}

const approach = (first: string) => [
  { title: 'Audit and prioritise', body: first, output: 'Opportunities ranked' },
  { title: 'Build and launch', body: 'We build in short cycles. A single workflow can be live within one to two weeks, and it is checked for accuracy from the first day.', output: 'Workflows live' },
  { title: 'Monitor and extend', body: 'Each automation is tracked against the measure we agreed, and we tune it or add to it as your needs and the rules change.', output: 'Measured monthly' },
];

export const industryList: (Industry & { steps: ReturnType<typeof approach> })[] = [
  {
    slug: 'cybersecurity-automation',
    title: 'Cyber Security & Technology',
    description:
      'Automation and AI for South African MSPs, MSSPs, cyber security firms and tech companies: ticket triage, client onboarding, alert handling, compliance evidence and renewals.',
    h1: 'AI and automation for cyber security and technology firms',
    lede: 'Handle more clients per engineer, so growth doesn’t have to wait for the next hire.',
    problemTitle: 'Most of the queue follows rules',
    context:
      'Managed service providers, security firms and technology companies run on a constant stream of tickets, alerts, onboarding tasks and renewals. Most of it follows rules, and most of it is still handled by skilled engineers.',
    pressures: [
      'Ticket and alert volumes growing faster than the team',
      'Client onboarding that takes days of manual set-up',
      'Compliance evidence gathered by hand before every audit',
      'Licence renewals and contract dates tracked in spreadsheets',
      'POPIA breach-notification duties for the client data you hold',
    ],
    consequence: 'Response times slip as the client count grows, and the usual fix is another hire before the margin can carry it.',
    areasTitle: 'Where engineering hours go back to engineering',
    areasIntro: 'Every automation is logged and permissioned, and anything that changes a client environment waits for an engineer to approve it.',
    areas: [
      {
        title: 'Ticket and alert triage',
        problem: 'Engineers spend the first part of every ticket working out what it is.',
        items: ['Classify tickets and alerts by type, client and urgency', 'Add asset and client context to each alert', 'Route to the right queue or engineer', 'Suppress known noise with documented rules', 'Draft first responses for review'],
      },
      {
        title: 'Client onboarding',
        problem: 'Every new client means the same checklist, done by hand.',
        items: ['Create the client in your PSA, CRM and documentation tools', 'Collect contacts, assets and access securely', 'Generate the welcome pack and contract from templates', 'Schedule kick-off and track outstanding items'],
      },
      {
        title: 'Compliance and audit evidence',
        problem: 'Audit preparation means weeks of screenshots and spreadsheets.',
        items: ['Collect evidence from your tools on a schedule', 'Map evidence to the controls it supports', 'Flag gaps and overdue reviews', 'Keep a record ready for clients and auditors'],
      },
      {
        title: 'Renewals and billing',
        problem: 'Licences, contracts and usage are tracked in too many places, and unbilled usage comes straight off the margin.',
        items: ['Track licence and contract renewal dates', 'Reconcile vendor licences against client billing', 'Send renewal quotes and reminders on schedule', 'Flag clients using more than they pay for'],
      },
    ],
    workflows: ['Alert enrichment and routing', 'Ticket classification and first-response drafting', 'New client set-up across PSA, CRM and documentation', 'Continuous compliance evidence collection', 'Licence reconciliation against billing', 'Monthly client reports', 'Quote-to-contract automation'],
    approachTitle: 'Built to your own security standard',
    approachIntro: 'Least privilege, full logs and nothing irreversible without an engineer’s approval: the same controls you would expect in a client’s environment.',
    closing: { title: 'Find out what admin is costing your engineers', body: 'Tell us where your engineers lose the most time. We’ll show you what automating it is worth, and what it would cost.' },
    steps: approach('We look at ticket and alert volumes, onboarding effort, audit preparation and renewal tracking to find where engineering time is going.'),
  },
  {
    slug: 'financial-services',
    title: 'Financial Services',
    description:
      'Automation and AI for South African financial advisers, wealth managers, brokers and finance teams: FICA onboarding, document collection, client reviews, approvals and reporting.',
    h1: 'AI and automation for financial services firms',
    lede: 'Onboard clients faster, spend less staff time on paperwork, and keep every record ready for inspection.',
    problemTitle: 'Every new client adds records you have to keep',
    context:
      'Financial advisers, wealth managers, insurance brokers and lenders work under close regulatory scrutiny. FICA due diligence, FAIS record-keeping and POPIA all add steps to every client interaction. Automation can take on the routine parts of that work and keep a complete record of who did what.',
    pressures: [
      'FICA customer due diligence that relies on emailed documents',
      'Record-keeping duties that grow with every client',
      'Annual reviews and renewals tracked by hand',
      'Client information spread across several systems',
      'Personal and financial information that must be kept secure',
      'Advisers spending client time on admin',
    ],
    consequence: 'Onboarding drags, review dates slip, and preparing for an inspection pulls people away from clients for weeks.',
    areasTitle: 'Where automation helps a financial services firm',
    areasIntro: 'In a regulated business every automated step has to leave a record and stay inside the permissions you set. We build it expecting it to be inspected.',
    areas: [
      {
        title: 'Client onboarding and FICA',
        problem: 'Collecting and checking documents takes days of back-and-forth before a client can start.',
        items: ['A secure upload portal instead of email attachments', 'Checklists by client type: individual, company or trust', 'Automatic reminders for missing documents', 'AI-assisted completeness checks, verified by a person', 'A complete, retained record of every step'],
      },
      {
        title: 'Reviews and renewals',
        problem: 'Annual reviews depend on someone remembering to book them.',
        items: ['Schedule reviews from policy and portfolio dates', 'Prepare the review pack from your systems', 'Send reminders and booking links to clients', 'Log outcomes and next actions to the client record'],
      },
      {
        title: 'Back-office processing',
        problem: 'Applications, instructions and reconciliations are re-keyed between systems.',
        items: ['Extract data from forms and statements', 'Sync client records between your CRM and platforms', 'Route instructions for approval by value or type', 'Send exceptions to a person and let the rest flow through'],
      },
    ],
    workflows: ['FICA document collection and tracking', 'Client onboarding across CRM and platforms', 'Annual review scheduling and pack preparation', 'Application data extraction', 'Approval routing by value', 'Commission and fee reconciliation', 'Board and management reporting packs', 'Client milestone notifications'],
    approachTitle: 'Every step on the record',
    approachIntro: 'Each automation is permissioned, logged and built to work with the platforms you already run, so an inspector can see who approved what and when.',
    focus: {
      title: 'A shorter month-end for finance teams',
      intro: 'Finance teams lose days each month to work that follows the same rules every time. These are the three areas we automate first.',
      items: [
        { title: 'Approvals', body: 'Route invoices and expenses by threshold, match invoices to purchase orders, check them against policy and flag duplicates before they reach the ledger.' },
        { title: 'Reconciliation', body: 'Reconcile bank feeds in Xero or Sage, match transactions across systems and surface exceptions as they happen instead of at month-end.' },
        { title: 'Reporting', body: 'Management packs produced on schedule, live dashboards and alerts on variances, so leadership works from this week’s figures.' },
      ],
      outro: 'Each workflow keeps a full audit trail.',
    },
    closing: { title: 'Serve more clients with the team you have', body: 'Tell us where onboarding, reviews and back-office work slow you down. We’ll show you what automating it is worth.' },
    steps: approach('We look at onboarding effort, review backlogs, re-keying between systems and reporting time to find the highest-return opportunities.'),
  },
  {
    slug: 'legal-services',
    title: 'Legal Services',
    description:
      'Automation and AI for South African law firms and legal teams: matter intake, conflict checks, FICA, document assembly, billing and client updates.',
    h1: 'AI and automation for law firms',
    lede: 'More billable hours per fee earner, quicker intake, and invoices that go out on time.',
    problemTitle: 'The admin around each matter eats billable time',
    context:
      'Attorneys and legal teams carry a heavy load of administration around the legal work itself: intake, conflict checks, FICA documents, drafting from precedents, time capture and billing. Much of it is predictable, and all of it has to be done carefully.',
    pressures: [
      'Matter intake and conflict checks done by email and memory',
      'FICA documents chased from clients for every new matter',
      'Time that never gets recorded, and invoices that go out late',
      'Clients phoning to ask where their matter stands',
    ],
    consequence: 'Fee earners lose hours every week to work nobody can bill, and the firm can only take on as many matters as its admin can carry.',
    areasTitle: 'Where automation helps a legal practice',
    areasIntro: 'Privilege and confidentiality come first. Matter data stays in systems you control, and every legal judgement stays with an attorney.',
    areas: [
      {
        title: 'Intake and conflict checks',
        problem: 'New matters arrive by phone, email and referral, and details get lost on the way.',
        items: ['One intake form that feeds your practice management system', 'Automatic conflict search across clients and parties', 'Engagement letters generated from approved templates', 'FICA document requests sent and tracked'],
      },
      {
        title: 'Document assembly and review',
        problem: 'Standard documents are rebuilt from old files every time.',
        items: ['Draft standard agreements from approved precedents', 'AI-assisted summaries and clause extraction for review', 'Version control and filing to the matter', 'Electronic signature where the law allows it'],
      },
      {
        title: 'Time, billing and collections',
        problem: 'Unrecorded time is income the firm earned and never invoiced.',
        items: ['Prompts to capture time from calendar and email activity', 'Draft invoices prepared for partner review', 'Debtor reminders on a polite, consistent schedule', 'Work-in-progress dashboards by matter and fee earner'],
      },
      {
        title: 'Client updates',
        problem: 'Status calls take up time no one bills for.',
        items: ['Automatic updates at key milestones', 'A secure portal for documents', 'Reminders for client actions and deadlines'],
      },
    ],
    workflows: ['Matter intake and conflict search', 'FICA collection for new clients', 'Engagement letter generation', 'Precedent-based first drafts', 'Time capture prompts', 'Debtor follow-up sequences'],
    approachTitle: 'Built around privilege',
    approachIntro: 'Before we build anything we agree where matter data may go and which tools may see it. Anything that reaches a client or another party is approved by an attorney first.',
    closing: { title: 'Turn admin hours into billable hours', body: 'Tell us where admin slows your matters down. We’ll show you what can be automated safely, and what it’s worth.' },
    steps: approach('We look at intake, document work, time capture and billing to find where fee-earner time is being lost.'),
  },
  {
    slug: 'recruitment',
    title: 'Recruitment',
    description:
      'Automation and AI for South African recruitment agencies and HR teams: CV screening, interview scheduling, candidate updates on WhatsApp, compliance and placements.',
    h1: 'AI and automation for recruitment',
    lede: 'More placements per consultant, and candidates who hear from you at every stage.',
    problemTitle: 'Good candidates drop out while the admin catches up',
    context:
      'Recruiters juggle hundreds of candidates, dozens of roles and a constant stream of scheduling, follow-ups and paperwork. The admin around each placement is predictable, and it’s where good candidates are lost.',
    pressures: [
      'CVs arriving faster than consultants can read them',
      'Interview scheduling by email chains and phone tag',
      'Candidates left without updates, and dropping out',
      'Candidate data held under POPIA in too many places',
      'Duplicate records across job boards and the ATS',
    ],
    consequence: 'The best candidates accept other offers while your team is still scheduling, and each consultant can only run as many roles as their admin allows.',
    areasTitle: 'Where automation helps a recruitment business',
    areasIntro: 'Automation handles the scheduling, chasing and paperwork. Your consultants make every hiring decision.',
    areas: [
      {
        title: 'Screening and shortlisting',
        problem: 'Every CV has to be read before anyone knows whether it fits.',
        items: ['Parse CVs into structured candidate records', 'Match candidates to role criteria for a consultant to review', 'Flag missing information and send follow-up questions', 'Remove duplicates across sources'],
      },
      {
        title: 'Interview scheduling',
        problem: 'Booking one interview can take a dozen messages, and every day of delay is a day another agency can make an offer.',
        items: ['Self-service booking links tied to interviewer calendars', 'Confirmations and reminders by email, SMS or WhatsApp', 'Automatic rescheduling when someone cancels', 'Interview packs sent to the hiring manager'],
      },
      {
        title: 'Candidate communication',
        problem: 'Candidates hear nothing for weeks and assume the worst.',
        items: ['Status updates at every stage', 'Prompt, polite feedback when a candidate is not progressing', 'WhatsApp templates approved for business messaging', 'Consent and opt-outs recorded'],
      },
      {
        title: 'Placement admin and compliance',
        problem: 'Offers, contracts and checks are handled by hand for each placement, so invoices go out late.',
        items: ['Offer letters and contracts from templates', 'Reference and background check requests tracked', 'Candidate data retention managed under POPIA', 'Placement invoices raised automatically'],
      },
    ],
    workflows: ['CV parsing and candidate record creation', 'Shortlist matching for consultant review', 'Interview booking and reminders', 'Candidate status updates on WhatsApp', 'Duplicate candidate clean-up', 'Offer and contract generation', 'Placement invoicing'],
    approachTitle: 'Consultants make the calls',
    approachIntro: 'Hiring decisions affect people’s lives, so they stay with your consultants. Matching scores are suggestions a consultant reviews, and software never rejects a candidate on its own.',
    closing: { title: 'Find out where candidates drop out', body: 'Tell us how a candidate moves from application to placement. We’ll show you where they’re lost, and what keeping them is worth in fees.' },
    steps: approach('We look at screening effort, scheduling delays, candidate drop-off and placement admin to find the biggest wins.'),
  },
];
