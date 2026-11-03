import type { Step } from '../components/Steps.astro';
import type { QA } from '../components/Faq.astro';

type Item = { title: string; body: string };

export interface Service {
  slug: string;
  title: string;
  description: string;
  label: string;
  h1: string;
  lede: string;
  price: { from: string; unit?: string; note: string };
  problem: { title: string; intro: string; withoutTitle: string; without: string[]; withTitle: string; with: string[] };
  deliver: { title: string; intro: string; items: Item[] };
  measure: { title: string; intro: string; items: Item[] };
  steps: { title: string; intro: string; items: Step[] };
  extra?: { label: string; title: string; intro: string; items: Item[] };
  audience: { title: string; items: string[] };
  faq?: QA[];
  closing: { title: string; body: string };
}

export const serviceList: Service[] = [
  {
    slug: 'ai-readiness-assessment',
    title: 'AI Readiness Assessment',
    description:
      'A fixed-fee assessment of your processes, systems and data that ranks every AI and automation opportunity by return. From R5,000, credited against your build, with a guarantee.',
    label: 'Start with clarity',
    h1: 'AI Readiness Assessment',
    lede:
      'Before you spend on software or a build, find out where automation will actually pay. We review how work moves through your business and hand you a ranked, costed roadmap.',
    price: { from: 'R5,000', note: 'Fixed fee, credited in full against your build.' },
    problem: {
      title: 'Why start with an assessment?',
      intro:
        'Most automation money is wasted in the same way: a tool gets bought, or a build gets started, before anyone has measured the work it is meant to replace. The assessment puts the measuring first.',
      withoutTitle: 'Starting without one',
      without: [
        'Projects chosen by whoever shouts loudest, not by return',
        'Software bought for problems you turn out not to have',
        'Builds that automate a broken process instead of fixing it',
        'No baseline, so nobody can say later whether it worked',
      ],
      withTitle: 'Starting with one',
      with: [
        'Every opportunity costed, valued and ranked',
        'A clear order of work, starting with the quickest payback',
        'Process fixes identified before anything is built',
        'A measured baseline to judge every build against',
      ],
    },
    deliver: {
      title: "What's in the assessment",
      intro: 'One engagement that covers the processes, the systems, the data and the rules around them.',
      items: [
        { title: 'Process review', body: 'We sit with the people who do the work and map how it really runs, including the workarounds nobody wrote down.' },
        { title: 'Systems and integration check', body: 'What you already pay for, what it can connect to, and where data is being moved by hand between tools.' },
        { title: 'Data quality and flow', body: 'Where your data lives, how clean it is, and whether it is in a state that automation or AI can rely on.' },
        { title: 'Opportunity ranking', body: 'Each opportunity scored for value, effort and risk, with a Rand estimate of what it returns each month.' },
        { title: 'POPIA and security review', body: 'Where personal information flows, which tools process it outside South Africa, and what safeguards a build will need.' },
        { title: 'Stakeholder alignment', body: 'A session with leadership and the teams affected, so the roadmap is agreed before the first build starts.' },
      ],
    },
    measure: {
      title: 'What the report gives you',
      intro: 'A written deliverable your team can act on, whether or not we do the build.',
      items: [
        { title: 'A ranked opportunity list', body: 'Every opportunity with its estimated monthly return, build effort and payback period.' },
        { title: 'A sequenced roadmap', body: 'What to do first, what depends on what, and what to leave alone.' },
        { title: 'A scope for each build', body: 'Enough detail to get a fixed price, from us or anyone else.' },
        { title: 'The baseline', body: 'Volumes, handling times and error rates measured today, so success can be checked later.' },
      ],
    },
    steps: {
      title: 'From assessment to build',
      intro: 'The assessment is the first stop on the route, not a document that sits in a drawer.',
      items: [
        { title: 'Assess', body: 'Workshops, system access and a look at real examples of the work.', output: 'Current state mapped' },
        { title: 'Prioritise', body: 'Opportunities ranked by return, with a recommended order of work.', output: 'Roadmap agreed' },
        { title: 'Build', body: 'If you go ahead, the fee is credited against the first build.', output: 'Fee credited' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Businesses where processes that worked at a smaller size are now slowing everyone down',
        'Teams juggling several tools that do not share data',
        'Owners who want a clear return estimate before they commit budget to AI',
        'Companies that have tried AI tools informally and want a structured way forward',
      ],
    },
    faq: [
      { q: 'How long does it take?', a: 'Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope.' },
      { q: 'What do you need from us?', a: 'A sponsor who can make decisions, a few hours with the people who do the work, read-only access to the main systems, and a handful of real examples.' },
      { q: 'How does the guarantee work?', a: 'If the assessment finds fewer than five automation opportunities with a documented return estimate that is higher than their cost to build and run, we refund the fee.' },
      { q: 'Do we have to use you for the build?', a: 'No. The report is yours, and the scopes in it are written so any competent builder can price them.' },
    ],
    closing: {
      title: 'Measure first, then build.',
      body: 'Book a free discovery call. We will tell you whether an assessment is worth it for your business, or whether you already know enough to go straight to a build.',
    },
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    description:
      'Custom AI agents that read, sort, draft and act across your systems, with human approval where it matters. Built for South African businesses, with POPIA in mind.',
    label: 'Judgement on tap, people in charge',
    h1: 'AI agent development',
    lede:
      'Rules-based automation breaks the moment an email, a document or a customer does something unexpected. AI agents handle that variety: they read, decide what kind of thing they are looking at, and take the next step, with a person approving anything that matters.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'Where rules run out',
      intro:
        'Traditional automation is excellent at fixed, predictable steps. A lot of real work is not like that: it arrives as free text, attachments and half-finished forms.',
      withoutTitle: 'Rules-based automation',
      without: [
        'Fails when an input is in a format it has not seen',
        'Cannot read free text, scanned documents or voice notes',
        'Needs a developer every time the process shifts',
        'Follows one fixed path, with no room for exceptions',
      ],
      withTitle: 'An AI agent',
      with: [
        'Copes with varied inputs and asks when it is unsure',
        'Reads emails, PDFs, forms and chat messages',
        'Adjusts to new cases through instructions and examples',
        'Works across several systems to finish a multi-step task',
      ],
    },
    deliver: {
      title: 'Agents we build',
      intro: 'Each one is designed around a specific job in your business, your data and your approval rules.',
      items: [
        { title: 'Customer service agents', body: 'Answer routine questions on email, web chat or WhatsApp from your own documents, and hand over to a person with the full context.' },
        { title: 'Document processing agents', body: 'Read invoices, applications, claims and contracts, pull out the fields you need and route them for checking.' },
        { title: 'Inbox triage agents', body: 'Sort a shared mailbox by type and urgency, draft replies, and file attachments where they belong.' },
        { title: 'Reporting agents', body: 'Answer questions about your data in plain language and produce the weekly report without anyone assembling it.' },
        { title: 'Internal knowledge assistants', body: 'Give staff quick, sourced answers from your policies, procedures and product information.' },
        { title: 'Multi-step agents', body: 'Agents that work together on longer jobs, such as researching a lead, enriching the CRM record and drafting the first email.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'We agree the target with you before the build and report against it after launch.',
      items: [
        { title: 'Handling time', body: 'Minutes spent per enquiry, document or task, before and after.' },
        { title: 'Accuracy', body: 'How often the agent gets it right, checked against a sample your team reviews.' },
        { title: 'Hand-over rate', body: 'How many cases go to a person, and whether those are the right ones.' },
        { title: 'Response time', body: 'How quickly customers or colleagues get a useful first answer, at any hour.' },
      ],
    },
    steps: {
      title: 'How we build an agent',
      intro: 'Agents are only as good as their testing, so testing gets as much time as building.',
      items: [
        { title: 'Define', body: 'The job, the data it may use, what it may and may not do, and how success is judged.', output: 'Scope and guardrails' },
        { title: 'Build', body: 'Prompts, tools and connections to your systems, using your real documents and examples.', output: 'Working agent' },
        { title: 'Test', body: 'Run against real past cases, including the awkward ones, until the accuracy target is met.', output: 'Tested on your cases' },
        { title: 'Deploy', body: 'Go live with monitoring, logging and a person in the loop for anything consequential.', output: 'Live and monitored' },
      ],
    },
    extra: {
      label: 'Guardrails',
      title: 'Built so you can trust it.',
      intro: 'Every agent we deploy has limits designed in from the start.',
      items: [
        { title: 'Narrow permissions', body: 'An agent can only touch the systems and actions its job needs.' },
        { title: 'Human approval', body: 'Payments, refunds, legal or HR decisions and anything irreversible wait for a person.' },
        { title: 'Full logs', body: 'Every input, decision and action is recorded, so you can see why it did what it did.' },
        { title: 'Data minimisation', body: 'Personal information is masked or left out wherever the task allows, in line with POPIA.' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Teams handling a high volume of similar enquiries or requests',
        'Businesses that key data out of documents and emails every day',
        'Companies that want to grow without adding admin headcount at the same rate',
        'Leaders who want AI working inside their processes, not beside them',
      ],
    },
    closing: {
      title: 'Hand the repetitive judgement calls to an agent.',
      body: 'Tell us which tasks eat your team’s time. We will tell you honestly whether an agent, a simple automation or neither is the right answer.',
    },
  },
  {
    slug: 'operational-automation',
    title: 'Operational Automation',
    description:
      'Automation for approvals, onboarding, invoices, scheduling and reporting, so your team stops chasing and re-keying. Fixed-price builds for South African businesses.',
    label: 'Less chasing, more doing',
    h1: 'Operational automation',
    lede:
      'As a business grows, its admin grows faster. We automate the internal work that holds teams up, from approvals and onboarding to invoices and month-end reporting, so people spend their time on work that needs them.',
    price: { from: 'R10,000', note: 'Fixed-price builds, paid in milestones.' },
    problem: {
      title: 'What manual operations cost you',
      intro:
        'When every process depends on someone remembering, growth creates drag. Errors creep in, approvals stall in inboxes, and nobody can see where work is stuck.',
      withoutTitle: 'Run by hand',
      without: [
        'Skilled people spending their days on repetitive admin',
        'Each person doing the process slightly differently',
        'Approvals waiting in someone’s inbox for days',
        'No view of where work is stuck or why',
      ],
      withTitle: 'Run by workflows',
      with: [
        'The same steps, in the same order, every time',
        'An audit trail built into every process',
        'Routing, reminders and escalations that happen on their own',
        'A live view of volumes, delays and bottlenecks',
      ],
    },
    deliver: {
      title: 'What we automate',
      intro: 'End-to-end workflows across the back office.',
      items: [
        { title: 'Staff onboarding and offboarding', body: 'Contracts from approved templates, accounts created, equipment requested and training assigned when an offer is signed. Access removed on the last day.' },
        { title: 'Documents and approvals', body: 'Route quotes, purchase orders and contracts to the right approver by amount or type, with reminders and a record of who signed off.' },
        { title: 'Accounts payable and receivable', body: 'Supplier invoices captured and coded into Xero or Sage, debtor reminders sent on schedule, and statements produced without manual work.' },
        { title: 'Tasks and hand-offs', body: 'Work assigned by role, region or capacity, with deadlines tracked and anything overdue escalated.' },
        { title: 'Scheduling and bookings', body: 'Appointments, site visits and resources booked and confirmed, with reminders by email, SMS or WhatsApp.' },
        { title: 'Operational reporting', body: 'Dashboards that update themselves, and the weekly report delivered on Monday morning without anyone building it.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'Each build starts with a baseline, so you can see what changed.',
      items: [
        { title: 'Hours of manual work', body: 'Time spent each month on the process, before and after.' },
        { title: 'Cycle time', body: 'How long an approval, an onboarding or an invoice takes from start to finish.' },
        { title: 'Error and rework rate', body: 'How often something has to be corrected or redone.' },
        { title: 'Process compliance', body: 'How often the agreed steps are actually followed.' },
      ],
    },
    steps: {
      title: 'How a build runs',
      intro: 'Fixed scope, fixed price, and tested on your real work before anyone relies on it.',
      items: [
        { title: 'Map', body: 'We document the process as it runs today and agree the improved version.', output: 'Process agreed' },
        { title: 'Build', body: 'Workflows built in your accounts, connected to the tools you already use.', output: 'Workflows built' },
        { title: 'Test', body: 'Run in parallel with the old way until the results match.', output: 'Proven on real work' },
        { title: 'Hand over', body: 'Training, a written playbook and support while your team settles in.', output: 'Your team in control' },
      ],
    },
    extra: {
      label: 'Where it applies',
      title: 'Two places it pays quickly.',
      intro: 'Most operational waste sits in the hand-offs between teams.',
      items: [
        { title: 'HR and onboarding', body: 'Hiring and onboarding pass between HR, IT, finance and line managers, and the hand-offs are where things slip. We automate CV routing, interview scheduling, contract generation, IT set-up and training, and track probation dates and renewals with reminders, so nothing depends on memory.' },
        { title: 'Operations and fulfilment', body: 'Coordinating the work often takes longer than doing it. A signed quote can trigger the job card, the purchase order, the delivery booking and the customer update, with each person notified at the right moment and the data kept in step across your systems.' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Operations teams buried in repetitive, rules-based work',
        'Businesses where admin is growing faster than revenue',
        'Finance and HR teams handling a high volume of approvals and documents',
        'Managers who want to see where work is stuck without asking around',
      ],
    },
    closing: {
      title: 'Take the admin out of operations.',
      body: 'Tell us which process your team complains about most. That is usually the right place to start.',
    },
  },
  {
    slug: 'system-data-integration',
    title: 'System & Data Integration',
    description:
      'Connect your CRM, accounting, spreadsheets and operational tools so data is entered once and correct everywhere. Integration and data work for South African businesses.',
    label: 'Enter it once, use it everywhere',
    h1: 'System and data integration',
    lede:
      'Your tools should work together, not leave your team to copy data between them. We connect your systems, clean up the data and build the integration layer that automation and AI depend on.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'The cost of disconnected systems',
      intro:
        'As a business grows it adds tools that were never designed to work together. The gaps get filled by people exporting, re-keying and reconciling.',
      withoutTitle: 'Disconnected',
      without: [
        'Data copied between systems by hand',
        'Different numbers in different reports',
        'No single, trusted record of each customer or job',
        'Automation projects that stall because the data is not ready',
      ],
      withTitle: 'Connected',
      with: [
        'Data moving between systems as soon as it changes',
        'One consistent view of customers, jobs and money',
        'Clean, structured data that automation can rely on',
        'Reports that build themselves from live data',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'The connections, pipelines and data structures that let the rest of your stack work properly.',
      items: [
        { title: 'API integrations', body: 'Connect your CRM, accounting package, e-commerce store, payment provider and operational tools through their APIs.' },
        { title: 'Data pipelines', body: 'Scheduled or real-time flows that extract, clean and load data where it is needed.' },
        { title: 'Integration platforms', body: 'Maintainable integration layers built in Make, n8n or Zapier, or in custom code where volume or complexity calls for it.' },
        { title: 'Consolidation and migration', body: 'Move off old systems and spreadsheets, remove duplicates and set up a single source of truth.' },
        { title: 'Two-way sync', body: 'Keep records in step across systems, with clear rules about which system wins when they disagree.' },
        { title: 'Unified reporting', body: 'Dashboards that combine sales, finance and operations data in one place.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'Integration work is judged by what stops happening.',
      items: [
        { title: 'Manual data entry', body: 'Hours spent re-keying or exporting each month.' },
        { title: 'Record consistency', body: 'Mismatches between systems for the same customer, product or invoice.' },
        { title: 'Duplicates', body: 'How many duplicate records exist, and whether new ones are being created.' },
        { title: 'Reporting time', body: 'How long it takes to produce the reports leadership relies on.' },
      ],
    },
    steps: {
      title: 'Our integration approach',
      intro: 'Integrations need to keep working long after launch, so we design for failure from day one.',
      items: [
        { title: 'Audit', body: 'Map your systems, data flows and the gaps between them.', output: 'Data map' },
        { title: 'Design', body: 'Decide the data model, the system of record for each field and the error handling.', output: 'Integration design' },
        { title: 'Build', body: 'Build the connections, pipelines and transformations, with retries and alerts.', output: 'Connections live' },
        { title: 'Monitor', body: 'Health checks and alerts to a named person, so problems are fixed before anyone notices.', output: 'Watched and maintained' },
      ],
    },
    extra: {
      label: 'Governance',
      title: 'Secure at every connection.',
      intro: 'Integrations move personal information, so they are built with POPIA’s security safeguards in mind.',
      items: [
        { title: 'Least access', body: 'Each connection uses its own credentials with only the permissions it needs.' },
        { title: 'Encryption', body: 'Data is encrypted in transit and stored only where it has to be.' },
        { title: 'Audit logs', body: 'Every sync is logged, so you can trace where a record came from.' },
        { title: 'Data location', body: 'We tell you which services process data outside South Africa, so you can decide with your eyes open.' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Businesses with tools that do not share data',
        'Teams spending hours a week moving information between systems',
        'Companies preparing their data for automation or AI',
        'Leaders who want one set of numbers instead of three',
      ],
    },
    closing: {
      title: 'Connect the tools you already pay for.',
      body: 'Tell us which systems you run and where the data gets stuck. We will show you what connecting them would take.',
    },
  },
  {
    slug: 'secure-ai-implementation',
    title: 'Secure AI Implementation',
    description:
      'AI implementation with POPIA, access control, audit trails and human oversight designed in. Governance-first AI for South African businesses.',
    label: 'Governance first',
    h1: 'Secure AI implementation',
    lede:
      'AI is only useful if you can trust it with your data and your customers. We put the policies, safeguards and oversight in place first, so AI can be used openly instead of quietly.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'Why governance comes first',
      intro:
        'Rushing AI in without rules exposes the business to data leaks, unreliable outputs and compliance trouble. Getting the foundations right is what makes it safe to move quickly afterwards.',
      withoutTitle: 'AI without governance',
      without: [
        'Customer and staff data pasted into public AI tools',
        'No record of what the AI decided or why',
        'Wrong or biased answers reaching customers',
        'Staff using unapproved tools with nobody aware of it',
      ],
      withTitle: 'Governance-first AI',
      with: [
        'Personal information protected by clear rules and technical controls',
        'Logs that show what went in, what came out and who approved it',
        'Outputs tested and monitored for quality',
        'Approved tools, a clear policy and someone accountable',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'The policies, controls and checks that make AI safe to use in your business.',
      items: [
        { title: 'AI use policy', body: 'A short, workable policy covering approved tools, what data may never be entered, and who signs off new uses.' },
        { title: 'Data protection by design', body: 'Masking, minimisation and access controls so AI only sees the personal information the task needs.' },
        { title: 'Monitoring and audit logs', body: 'A record of inputs, outputs and actions, with alerts when something looks wrong.' },
        { title: 'Risk assessment', body: 'A review of each use for data leakage, wrong answers, bias and dependence on a single supplier.' },
        { title: 'POPIA alignment', body: 'Each use mapped against POPIA’s conditions, including cross-border transfers and automated decision-making.' },
        { title: 'Human oversight', body: 'Approval steps, review samples and escalation paths so people stay responsible for decisions that matter.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'Governance should be visible, not assumed.',
      items: [
        { title: 'Approved versus unapproved use', body: 'Which AI tools are in use, and whether they are on the approved list.' },
        { title: 'Output quality', body: 'Accuracy on a regular review sample, tracked over time.' },
        { title: 'Incidents', body: 'Data or quality issues raised, and how quickly they were resolved.' },
        { title: 'Review coverage', body: 'How many consequential AI actions had a human check.' },
      ],
    },
    steps: {
      title: 'Our approach',
      intro: 'A practical framework, sized for a growing business rather than a bank.',
      items: [
        { title: 'Assess', body: 'Find out what AI is already in use, what data it touches and which rules apply.', output: 'Current use mapped' },
        { title: 'Frame', body: 'Write the policy, set roles and decide which uses need approval.', output: 'Policy and roles' },
        { title: 'Implement', body: 'Deploy AI with the controls, logging and review steps built in.', output: 'Controlled deployment' },
        { title: 'Maintain', body: 'Regular reviews of quality, incidents and new uses.', output: 'Reviewed quarterly' },
      ],
    },
    extra: {
      label: 'Principles',
      title: 'Four principles behind every build.',
      intro: 'They sit underneath every AI system we implement.',
      items: [
        { title: 'Transparency', body: 'Clear documentation of what each AI system does, what data it uses and how it reaches its outputs.' },
        { title: 'Accountability', body: 'A named owner for each deployment, with audit trails and a way to challenge its decisions.' },
        { title: 'Security', body: 'Personal and confidential information protected at every step, in line with POPIA’s security safeguards.' },
        { title: 'Fairness', body: 'Outputs tested for bias and monitored, so no group of customers or staff is treated unfairly.' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Businesses exploring AI but worried about POPIA and data risk',
        'Regulated firms such as financial services, legal and healthcare practices',
        'Companies whose staff already use AI tools without a policy',
        'Boards and owners who want assurance that AI use is controlled',
      ],
    },
    closing: {
      title: 'Use AI openly, with the controls in place.',
      body: 'Book a call and tell us how AI is being used in your business today. We will tell you what needs tightening first.',
    },
  },
  {
    slug: 'sales-marketing',
    title: 'Sales & Marketing Automation',
    description:
      'Lead routing, follow-up, CRM automation and campaign workflows that let your sales team sell. Pipedrive and HubSpot automation for South African businesses.',
    label: 'Sell more, type less',
    h1: 'Sales and marketing automation',
    lede:
      'Your sales team should be selling, not updating spreadsheets. Your marketing team should be creating, not exporting lists. We automate the repetitive work around both, so leads are followed up and campaigns go out on time.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'Where sales and marketing time goes',
      intro:
        'Salespeople lose hours to data entry and chasing, and marketers juggle tools that do not talk to each other. The cost shows up as slow replies, lost leads and reports nobody trusts.',
      withoutTitle: 'Common problems',
      without: [
        'Enquiries waiting hours or days for a first reply',
        'Sales time spent typing notes into the CRM',
        'Campaigns built by hand across disconnected tools',
        'No clear view of which channels bring in revenue',
      ],
      withTitle: 'With automation',
      with: [
        'Every enquiry routed and acknowledged within minutes',
        'CRM records updated from emails, calls and forms',
        'Campaigns that run on triggers and schedules',
        'Dashboards that show pipeline and source at a glance',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'Automation across the whole route from first enquiry to signed deal.',
      items: [
        { title: 'Lead capture and routing', body: 'Web forms, email, WhatsApp and phone enquiries captured in one place and assigned to the right person straight away.' },
        { title: 'Lead scoring', body: 'Rules or AI models that rank leads by fit and intent, so the team calls the best ones first.' },
        { title: 'CRM automation', body: 'Deals created, activities scheduled, emails logged and stale deals flagged in Pipedrive or HubSpot.' },
        { title: 'Follow-up sequences', body: 'Personalised email and WhatsApp follow-ups that stop as soon as the prospect replies, with consent and opt-outs handled.' },
        { title: 'Campaign automation', body: 'Segmented campaigns across email and social, with testing and reporting built in.' },
        { title: 'Pipeline reporting', body: 'Live dashboards for pipeline value, conversion by stage and revenue by source.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'Targets are set with you before the build.',
      items: [
        { title: 'Speed to first response', body: 'Minutes from enquiry to a useful reply.' },
        { title: 'Admin time per rep', body: 'Hours each week spent on data entry and chasing.' },
        { title: 'Conversion by stage', body: 'How many leads move from one stage to the next.' },
        { title: 'Pipeline visibility', body: 'Whether the CRM reflects reality, checked against a sample of deals.' },
      ],
    },
    steps: {
      title: 'How we work',
      intro: 'We start with your sales process, then fit the tools to it.',
      items: [
        { title: 'Map', body: 'Walk through how a lead becomes a customer today, step by step.', output: 'Sales process mapped' },
        { title: 'Design', body: 'Agree stages, fields, routing rules and the follow-up cadence.', output: 'Pipeline designed' },
        { title: 'Build', body: 'Configure the CRM and build the automations and integrations.', output: 'Automations live' },
        { title: 'Coach', body: 'Train the team and review adoption after the first month.', output: 'Team using it' },
      ],
    },
    audience: {
      title: 'Who it suits',
      items: [
        'Sales teams that spend more time on admin than on selling',
        'Marketing teams running campaigns by hand across several tools',
        'Sales leaders who cannot trust what the CRM is telling them',
        'Businesses that want to grow outbound without hiring at the same rate',
      ],
    },
    closing: {
      title: 'Let your sales team get back to selling.',
      body: 'Tell us how leads reach you today and what happens next. We will show you where they are slipping away.',
    },
  },
  {
    slug: 'revenue-operations',
    title: 'Revenue Operations',
    description:
      'Revenue operations for scaling B2B businesses: a revenue engine audit from R3,000, a 90-day plan and fractional RevOps leadership. South Africa.',
    label: 'Build the engine behind the number',
    h1: 'Revenue operations for scaling businesses',
    lede:
      'You have a sales team, a CRM and a growth target. What you probably do not have is someone who owns how they fit together. We design the revenue engine, connect the systems behind it and help your team run it.',
    price: { from: 'R3,000', note: 'Revenue engine audit. Fixed fee, credited against the next step.' },
    problem: {
      title: 'The revenue engine was an afterthought',
      intro:
        'Most growing businesses run on a sales and marketing set-up that was assembled under pressure and never rebuilt. It coped at ten people. At forty it costs you deals you never see.',
      withoutTitle: 'Signs it needs work',
      without: [
        'The forecast changes on the day it is presented',
        'Sales, marketing and finance each have a different pipeline number',
        'The CRM is updated after the fact, or not at all',
        'Someone loses a day a week assembling reports by hand',
      ],
      withTitle: 'What good looks like',
      with: [
        'A forecast built on agreed stage rules that people stand behind',
        'One pipeline, one set of numbers, used by every team',
        'A CRM that is updated as work happens, mostly by automation',
        'Reports that produce themselves and are current every morning',
      ],
    },
    deliver: {
      title: 'Six areas we assess and rebuild',
      intro: 'Every engagement starts from the same six-part view of the revenue engine, judged on evidence rather than opinion.',
      items: [
        { title: 'Market and positioning', body: 'Who you sell to, why they buy, and how you are positioned against the alternatives.' },
        { title: 'Demand generation', body: 'How pipeline is created across inbound, outbound, partners and referrals, and what each source really costs.' },
        { title: 'Sales execution', body: 'Stage definitions, qualification, forecasting cadence, win and loss reviews, and how new salespeople get up to speed.' },
        { title: 'Customer growth', body: 'Renewals, upsell, account ownership and the signals that a customer is at risk.' },
        { title: 'Systems and analytics', body: 'CRM design, data quality, lead routing, attribution and dashboards.' },
        { title: 'AI and automation', body: 'Where manual work can be removed from the revenue process, and the controls that keep it reliable.' },
      ],
    },
    measure: {
      title: 'What we measure',
      intro: 'The audit sets a baseline for each of these.',
      items: [
        { title: 'Forecast accuracy', body: 'How close the forecast lands to the actual result.' },
        { title: 'Pipeline coverage', body: 'Pipeline value against target, by stage and by period.' },
        { title: 'Sales cycle length', body: 'Days from first contact to closed deal.' },
        { title: 'Data completeness', body: 'How many deals have the fields that reports depend on.' },
      ],
    },
    steps: {
      title: 'Three steps to a revenue engine that runs',
      intro: 'Each step credits into the next, and you can stop after any of them.',
      items: [
        { title: 'Revenue engine audit', body: 'One week. All six areas scored against evidence, with a ranked list of gaps.', output: 'Baseline and gaps' },
        { title: '90-day plan', body: 'The gaps turned into a plan with owners, dependencies and success measures, written so your team can run it with or without us.', output: 'Plan with owners' },
        { title: 'Fractional RevOps', body: 'Part-time revenue operations leadership on a monthly retainer. We run the cadence and build the systems alongside your team.', output: 'Engine running' },
      ],
    },
    extra: {
      label: 'Why us',
      title: 'Commercial thinking, technical delivery.',
      intro: 'Revenue operations sits between strategy and systems. We do both.',
      items: [
        { title: 'We start from the number', body: 'The work begins with what revenue needs to be and works back to the process and systems, not the other way round.' },
        { title: 'We build what we recommend', body: 'CRM design, integrations, automations and AI agents in the plan get built by us, not handed to another supplier.' },
        { title: 'Automation is a method, not a product', body: 'We do not resell a platform. We use automation where it pays and leave it out where it does not.' },
      ],
    },
    audience: {
      title: 'Signs the timing is right',
      items: [
        'You are hiring salespeople faster than you are documenting how they should sell',
        'The person who owns reporting has another job',
        'Your CRM has been customised so often that nobody can explain how it works',
        'You are raising money, or planning to, and need a forecast you can defend',
      ],
    },
    faq: [
      { q: 'What does a revenue operations consultant do?', a: 'We design and run the system that connects marketing, sales and customer success: the process, the data, the tools and the reporting. The aim is a revenue process that other people can run without the founder in every deal.' },
      { q: 'What is fractional RevOps?', a: 'A senior revenue operations lead working part-time in your business on a monthly retainer. It suits companies that need the expertise before they can justify a full-time hire.' },
      { q: 'How is revenue operations different from sales operations?', a: 'Sales operations supports the sales team. Revenue operations covers the whole route to revenue, including marketing, sales, customer success and the data between them.' },
      { q: 'Do you work with HubSpot and Pipedrive?', a: 'Yes. We are Pipedrive certified and build in HubSpot too. We can also work with other CRMs your team already uses.' },
      { q: 'What does it cost?', a: 'The revenue engine audit starts from R3,000. The 90-day plan and fractional support are scoped after the audit, and the audit fee is credited against them.' },
      { q: 'How quickly will we see results?', a: 'The audit gives you a clear picture within a week. Quick fixes such as routing and reporting usually land in the first month of the plan; structural changes take longer.' },
    ],
    closing: {
      title: 'Start with the audit.',
      body: 'One week, six areas scored, and a clear view of what to fix first. If it shows your engine is in good shape, that is a useful answer too.',
    },
  },
];

export const getService = (slug: string) => serviceList.find((s) => s.slug === slug)!;
