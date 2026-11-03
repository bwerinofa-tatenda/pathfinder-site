type Area = { title: string; problem: string; items: string[]; why: string };

export interface Industry {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  context: string;
  pressures: string[];
  consequence: string;
  areasTitle: string;
  areasIntro: string;
  areas: Area[];
  workflows: string[];
  approachTitle: string;
  approachIntro: string;
  focus?: { label: string; title: string; intro: string; items: { title: string; body: string }[]; outro: string };
  closing: { title: string; body: string };
}

const approach = (first: string) => [
  { title: 'Audit and prioritise', body: first, output: 'Opportunities ranked' },
  { title: 'Build and launch', body: 'We build in short cycles. A single workflow is often live within one to two weeks, monitored for accuracy from the first day.', output: 'Workflows live' },
  { title: 'Monitor and extend', body: 'Every automation is tracked against the measure we agreed. We fix, tune and add workflows as your needs and the rules change.', output: 'Measured monthly' },
];

export const industryList: (Industry & { steps: ReturnType<typeof approach> })[] = [
  {
    slug: 'cybersecurity-automation',
    title: 'Cyber Security & Technology',
    description:
      'Automation and AI for South African MSPs, MSSPs, cyber security firms and tech companies: ticket triage, client onboarding, alert handling, compliance evidence and renewals.',
    h1: 'AI and automation for cyber security and technology firms',
    lede: 'Take on more clients and protect your margin, without hiring engineers at the same rate.',
    context:
      'Managed service providers, security firms and technology companies run on a constant stream of tickets, alerts, onboarding tasks and renewals. Most of it follows rules, and most of it is still handled by skilled people who should be doing something harder.',
    pressures: [
      'Ticket and alert volumes growing faster than the team',
      'Client onboarding that takes days of manual set-up',
      'Compliance evidence gathered by hand before every audit',
      'Licence renewals and contract dates tracked in spreadsheets',
      'POPIA breach-notification duties for client data you handle',
      'Senior engineers pulled into admin and reporting',
    ],
    consequence: 'Without automation, response times slip, engineers burn out on repetitive work, and growth means hiring before the margin is there to pay for it.',
    areasTitle: 'Where automation helps a technology firm',
    areasIntro: 'Security and IT work needs automation that is logged, permissioned and easy to audit. We build it that way.',
    areas: [
      {
        title: 'Ticket and alert triage',
        problem: 'Engineers spend the first part of every ticket working out what it is.',
        items: ['Classify tickets and alerts by type, client and urgency', 'Enrich alerts with asset and client context', 'Route to the right queue or engineer', 'Suppress known noise with documented rules', 'Draft first responses for review'],
        why: 'Faster triage means faster resolution, and engineers start on the work instead of the sorting.',
      },
      {
        title: 'Client onboarding',
        problem: 'Every new client means the same checklist, done by hand.',
        items: ['Create the client in your PSA, CRM and documentation tools', 'Collect contacts, assets and access securely', 'Generate the welcome pack and contract from templates', 'Schedule kick-off and track outstanding items'],
        why: 'A consistent onboarding is faster for you and makes a better first impression on the client.',
      },
      {
        title: 'Compliance and audit evidence',
        problem: 'Audit preparation means weeks of screenshots and spreadsheets.',
        items: ['Collect evidence from your tools on a schedule', 'Map evidence to the controls it supports', 'Flag gaps and overdue reviews', 'Keep a record ready for clients and auditors'],
        why: 'Evidence gathered continuously turns audit season into a review instead of a scramble.',
      },
      {
        title: 'Renewals and billing',
        problem: 'Licences, contracts and usage are tracked in too many places.',
        items: ['Track licence and contract renewal dates', 'Reconcile vendor licences against client billing', 'Send renewal quotes and reminders on schedule', 'Flag clients using more than they pay for'],
        why: 'Fewer missed renewals and less unbilled usage go straight to the bottom line.',
      },
    ],
    workflows: ['Alert enrichment and routing', 'Ticket classification and first-response drafting', 'New client set-up across PSA, CRM and documentation', 'Continuous compliance evidence collection', 'Licence reconciliation against billing', 'Security incident notification workflows', 'Monthly client reports generated automatically', 'Quote-to-contract automation'],
    approachTitle: 'Secure by default, automated second',
    approachIntro: 'In a security business, the automation itself has to meet your own standards: least privilege, full logging and nothing irreversible without approval.',
    closing: { title: 'Grow the client base, not the headcount', body: 'Tell us where your engineers lose the most time. We’ll show you what automating it is worth, and what it would cost.' },
    steps: approach('We look at ticket and alert volumes, onboarding effort, audit preparation and renewal tracking to find where engineering time is leaking.'),
  },
  {
    slug: 'financial-services',
    title: 'Financial Services',
    description:
      'Automation and AI for South African financial advisers, wealth managers, brokers and finance teams: FICA onboarding, document collection, client reviews, approvals and reporting.',
    h1: 'AI and automation for financial services firms',
    lede: 'Onboard clients faster, cut the cost of paperwork and stay inspection-ready, without adding staff.',
    context:
      'Financial advisers, wealth managers, insurance brokers and lenders work under close regulatory scrutiny. FICA due diligence, FAIS record-keeping and POPIA all add steps to every client interaction. Automation can take on the routine parts of that work while keeping a complete record of who did what.',
    pressures: [
      'FICA customer due diligence that relies on emailed documents',
      'Record-keeping duties that grow with every client',
      'Annual reviews and renewals tracked by hand',
      'Client information spread across several systems',
      'Personal and financial information that must be kept secure',
      'Advisers spending client time on admin',
    ],
    consequence: 'Without automation, onboarding drags, review dates slip, and preparing for an inspection takes resources the business could use to serve clients.',
    areasTitle: 'Where automation strengthens a financial services firm',
    areasIntro: 'Automation in a regulated business must be secure, auditable and governed. It should increase control, not reduce it.',
    areas: [
      {
        title: 'Client onboarding and FICA',
        problem: 'Collecting and checking documents takes days of back-and-forth.',
        items: ['A secure upload portal instead of email attachments', 'Checklists by client type: individual, company or trust', 'Automatic reminders for missing documents', 'AI-assisted completeness checks, verified by a person', 'A complete, retained record of every step'],
        why: 'Faster onboarding means clients start sooner, and the record is ready if anyone asks.',
      },
      {
        title: 'Reviews and renewals',
        problem: 'Annual reviews depend on someone remembering to book them.',
        items: ['Schedule reviews from policy and portfolio dates', 'Prepare the review pack from your systems', 'Send reminders and booking links to clients', 'Log outcomes and next actions to the client record'],
        why: 'Reviews that happen on time protect the client relationship and your compliance position.',
      },
      {
        title: 'Back-office processing',
        problem: 'Applications, instructions and reconciliations are re-keyed between systems.',
        items: ['Extract data from forms and statements', 'Sync client records between your CRM and platforms', 'Route instructions for approval by value or type', 'Escalate exceptions instead of everything'],
        why: 'Less re-keying means fewer errors and more capacity without more staff.',
      },
      {
        title: 'Client communication',
        problem: 'Clients phone to ask where things stand.',
        items: ['Automatic updates at each milestone', 'Escalation when a case stalls', 'Personalised, consented communication sequences', 'Secure document delivery'],
        why: 'Proactive updates cut inbound calls and build trust.',
      },
    ],
    workflows: ['FICA document collection and tracking', 'Client onboarding across CRM and platforms', 'Annual review scheduling and pack preparation', 'Application data extraction', 'Approval routing by value', 'Commission and fee reconciliation', 'Board and management reporting packs', 'Client milestone notifications'],
    approachTitle: 'Compliance first, automation second',
    approachIntro: 'In financial services, every automation has to be auditable, permissioned, secure and compatible with the systems you already run.',
    focus: {
      label: 'Finance teams',
      title: 'Close the month in days, not weeks',
      intro: 'Finance teams lose days every month to work that follows the same rules each time. We automate three areas first.',
      items: [
        { title: 'Approvals', body: 'Route invoices and expenses by threshold, match invoices to purchase orders, check them against policy and flag duplicates before they reach the ledger.' },
        { title: 'Reconciliation', body: 'Reconcile bank feeds automatically in Xero or Sage, match transactions across systems and surface exceptions as they happen, so month-end stops being a scramble.' },
        { title: 'Reporting', body: 'Live dashboards, management packs on schedule and alerts on variances, so leadership works from current figures rather than last month’s.' },
      ],
      outro: 'Every workflow keeps a full audit trail, so the time your team gets back does not cost you control.',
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
    lede: 'More billable hours per fee earner, faster intake and invoices that go out on time.',
    context:
      'Attorneys and legal teams carry a heavy load of administration around the legal work itself: intake, conflict checks, FICA documents, drafting from precedents, time capture and billing. Much of it is predictable, and all of it has to be done carefully.',
    pressures: [
      'Matter intake and conflict checks done by email and memory',
      'FICA documents chased from clients for every new matter',
      'First drafts assembled by hand from precedents',
      'Unrecorded time and late invoices',
      'Clients asking for updates on matters',
      'Confidential information that must be handled securely',
    ],
    consequence: 'Without automation, fee earners spend hours each week on work that is not billable, and the firm’s capacity is capped by its admin.',
    areasTitle: 'Where automation helps a legal practice',
    areasIntro: 'Legal automation has to respect privilege, confidentiality and professional duties. People stay responsible for every legal judgement.',
    areas: [
      {
        title: 'Intake and conflict checks',
        problem: 'New matters arrive by phone, email and referral, and details get lost.',
        items: ['One intake form that feeds your practice management system', 'Automatic conflict search across clients and parties', 'Engagement letters generated from approved templates', 'FICA document requests sent and tracked'],
        why: 'A clean, quick intake gets matters started properly and reduces risk.',
      },
      {
        title: 'Document assembly and review',
        problem: 'Standard documents are rebuilt from old files every time.',
        items: ['Draft standard agreements from approved precedents', 'AI-assisted summaries and clause extraction for review', 'Version control and filing to the matter', 'Electronic signature where the law allows it'],
        why: 'Fee earners start from a solid first draft and spend their time on the judgement calls.',
      },
      {
        title: 'Time, billing and collections',
        problem: 'Time goes unrecorded and invoices go out late.',
        items: ['Prompts to capture time from calendar and email activity', 'Draft invoices prepared for partner review', 'Debtor reminders on a polite, consistent schedule', 'Work-in-progress dashboards by matter and fee earner'],
        why: 'Better time capture and faster billing improve cash flow without longer hours.',
      },
      {
        title: 'Client updates',
        problem: 'Clients phone to ask where their matter stands.',
        items: ['Automatic updates at key milestones', 'A secure portal for documents', 'Reminders for client actions and deadlines'],
        why: 'Clients feel informed, and staff answer fewer status calls.',
      },
    ],
    workflows: ['Matter intake and conflict search', 'FICA collection for new clients', 'Engagement letter generation', 'Precedent-based first drafts', 'Contract summary and clause extraction', 'Time capture prompts', 'Debtor follow-up sequences', 'Client milestone updates'],
    approachTitle: 'Confidentiality first, automation second',
    approachIntro: 'Every automation respects privilege and confidentiality, keeps data in places you control, and leaves legal judgement with a person.',
    closing: { title: 'Turn admin hours into billable hours', body: 'Tell us where admin slows your matters down. We’ll show you what can be automated safely, and what it’s worth.' },
    steps: approach('We look at intake, document work, time capture and billing to find where fee-earner time is being lost.'),
  },
  {
    slug: 'recruitment',
    title: 'Recruitment',
    description:
      'Automation and AI for South African recruitment agencies and HR teams: CV screening, interview scheduling, candidate updates on WhatsApp, compliance and placements.',
    h1: 'AI and automation for recruitment',
    lede: 'More placements per consultant, with candidates kept informed at every step.',
    context:
      'Recruiters juggle hundreds of candidates, dozens of roles and a constant stream of scheduling, follow-ups and paperwork. The admin around each placement is predictable, and it is where good candidates are lost.',
    pressures: [
      'CVs arriving faster than consultants can read them',
      'Interview scheduling by email chains and phone tag',
      'Candidates left without updates, and dropping out',
      'Candidate data held under POPIA in too many places',
      'Duplicate records across job boards and the ATS',
      'Consultants spending selling time on admin',
    ],
    consequence: 'Without automation, the best candidates accept other offers while your team is still scheduling, and growth is capped by how much admin each consultant can handle.',
    areasTitle: 'Where automation helps a recruitment business',
    areasIntro: 'Recruitment automation should speed things up for candidates and clients, while people make every hiring decision.',
    areas: [
      {
        title: 'Screening and shortlisting',
        problem: 'Every CV has to be read before anyone knows whether it fits.',
        items: ['Parse CVs into structured candidate records', 'Match candidates to role criteria for a consultant to review', 'Flag missing information and send follow-up questions', 'Remove duplicates across sources'],
        why: 'Consultants spend their time on the best-fit candidates. AI suggests; people decide.',
      },
      {
        title: 'Interview scheduling',
        problem: 'Booking one interview can take a dozen messages.',
        items: ['Self-service booking links tied to interviewer calendars', 'Confirmations and reminders by email, SMS or WhatsApp', 'Automatic rescheduling when someone cancels', 'Interview packs sent to the hiring manager'],
        why: 'Faster scheduling keeps candidates engaged and shortens time to hire.',
      },
      {
        title: 'Candidate communication',
        problem: 'Candidates hear nothing for weeks and assume the worst.',
        items: ['Status updates at every stage', 'Polite, prompt feedback when a candidate is not progressing', 'WhatsApp templates approved for business messaging', 'Consent and opt-outs recorded'],
        why: 'A good candidate experience protects your reputation and your pipeline.',
      },
      {
        title: 'Placement admin and compliance',
        problem: 'Offers, contracts and checks are handled by hand for each placement.',
        items: ['Offer letters and contracts from templates', 'Reference and background check requests tracked', 'Retention of candidate data managed under POPIA', 'Placement fees and invoices raised automatically'],
        why: 'Consistent placement admin means faster invoicing and fewer compliance gaps.',
      },
    ],
    workflows: ['CV parsing and candidate record creation', 'Shortlist matching for consultant review', 'Interview booking and reminders', 'Candidate status updates on WhatsApp', 'Duplicate candidate clean-up', 'Reference check tracking', 'Offer and contract generation', 'Placement invoicing'],
    approachTitle: 'People decide, automation does the rest',
    approachIntro: 'Hiring decisions affect people’s lives, so we keep them with your consultants. Automation handles the scheduling, chasing and paperwork around them.',
    closing: { title: 'More placements, less chasing', body: 'Tell us where candidates drop out of your process. We’ll show you where automation can keep them, and what that’s worth in fees.' },
    steps: approach('We look at screening effort, scheduling delays, candidate drop-off and placement admin to find the biggest wins.'),
  },
];
