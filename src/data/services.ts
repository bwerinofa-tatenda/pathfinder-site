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
      'A fixed-fee assessment that shows where AI and automation will save your business the most time and money, with an ROI estimate for every opportunity. From R5,000, credited against your build.',
    label: 'Know before you spend',
    h1: 'AI Readiness Assessment',
    lede:
      'Find out exactly where AI and automation will save your business the most time and money before you commit a budget. You get a ranked, costed roadmap in about a week, for a fixed fee.',
    price: { from: 'R5,000', note: 'Fixed fee, credited in full against your first build.' },
    problem: {
      title: 'Why start with an assessment?',
      intro:
        'Most wasted AI and automation spend comes from starting in the wrong place: a tool gets bought or a build gets started before anyone has worked out what it will return. The assessment shows you where the money is before you spend any.',
      withoutTitle: 'Without an assessment',
      without: [
        'Budget goes to whoever argues loudest, not to the best return',
        'Software bought for problems you don’t actually have',
        'Broken processes automated, so mistakes happen faster',
        'No way to prove later whether the spend paid off',
      ],
      withTitle: 'With an assessment',
      with: [
        'Every opportunity costed and ranked by ROI',
        'The quickest payback built first',
        'Process problems fixed before anything is built',
        'A baseline that proves the return after launch',
      ],
    },
    deliver: {
      title: 'What’s included',
      intro: 'One fixed-fee engagement covering your processes, systems, data and risk.',
      items: [
        { title: 'Process review', body: 'We sit with the people who do the work and map how it really runs, including the workarounds that cost you hours every week.' },
        { title: 'Systems check', body: 'What you already pay for, what it could be doing that it isn’t, and where staff move data between tools by hand.' },
        { title: 'Data quality review', body: 'Whether your data is clean enough for automation and AI to rely on, and what to fix first if it isn’t.' },
        { title: 'An ROI estimate for every opportunity', body: 'Each opportunity scored for value, effort and risk, with the Rand it returns each month and how quickly it pays back.' },
        { title: 'POPIA and security review', body: 'Where personal information flows, which tools send it outside South Africa, and what safeguards each build will need.' },
        { title: 'Leadership alignment', body: 'A session with leadership and the teams affected, so everyone agrees the plan before any money is spent on a build.' },
      ],
    },
    measure: {
      title: 'What you walk away with',
      intro: 'A written report your team can act on, whether or not we do the build.',
      items: [
        { title: 'A ranked list of opportunities', body: 'Every opportunity with its monthly return, build cost and payback period.' },
        { title: 'A roadmap', body: 'What to do first, what depends on what, and what to leave alone.' },
        { title: 'A scope for each build', body: 'Enough detail to get a fixed price, from us or anyone else.' },
        { title: 'Your baseline', body: 'Today’s volumes, hours and error rates, so you can prove the return after launch.' },
      ],
    },
    steps: {
      title: 'From assessment to results',
      intro: 'The assessment is step one, and its fee comes back to you when you build with us.',
      items: [
        { title: 'Assess', body: 'Workshops with your team, read-only access to your systems and a look at real examples of the work.', output: 'Opportunities found' },
        { title: 'Prioritise', body: 'Opportunities ranked by return, with a recommended order of work and a price for each build.', output: 'Roadmap agreed' },
        { title: 'Build', body: 'If you go ahead, the full assessment fee is credited against your first build.', output: 'Fee credited' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Growing businesses where processes that worked at a smaller size now slow everyone down',
        'Owners who want an ROI estimate before committing budget to AI',
        'Teams paying for several tools that don’t share data',
        'Companies already experimenting with AI tools that want a plan, not more experiments',
      ],
    },
    faq: [
      { q: 'How long does it take?', a: 'Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope.' },
      { q: 'What do you need from us?', a: 'A sponsor who can make decisions, a few hours with the people who do the work, read-only access to the main systems, and a handful of real examples.' },
      { q: 'How does the guarantee work?', a: 'If the assessment finds fewer than five opportunities with a positive return, meaning the measurable gain outweighs the cost to build and run it, we refund your fee.' },
      { q: 'Do we have to use you for the build?', a: 'No. The report is yours, and each scope in it is written so any competent builder can price it.' },
    ],
    closing: {
      title: 'Find out where AI will pay in your business',
      body: 'Book a free 30-minute discovery call with our CTO. We’ll tell you whether an assessment is worth it for you, or whether you already know enough to go straight to a build.',
    },
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    description:
      'Custom AI agents that answer customers, process documents and update your systems around the clock, with a person approving anything that matters. Built for South African businesses, within POPIA.',
    label: 'Do more without hiring more',
    h1: 'AI agents',
    lede:
      'AI agents take on the work that needs a little judgement: reading emails and documents, answering customers and updating your systems, at any hour. Your team handles more volume without adding headcount, and a person approves anything that matters.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'Where ordinary automation stops',
      intro:
        'Rules-based automation is excellent at fixed, predictable steps. But much of the work that fills your team’s day arrives as emails, PDFs, voice notes and half-finished forms. That is where AI agents pay for themselves.',
      withoutTitle: 'Rules-based automation',
      without: [
        'Breaks when an input looks different',
        'Can’t read free text, scanned documents or voice notes',
        'Needs a developer every time the process changes',
        'Leaves every exception for a person to handle',
      ],
      withTitle: 'An AI agent',
      with: [
        'Handles varied inputs and asks when it’s unsure',
        'Reads emails, PDFs, forms and WhatsApp messages',
        'Adapts to new cases through instructions and examples',
        'Finishes multi-step tasks across several systems',
      ],
    },
    deliver: {
      title: 'Agents we build',
      intro: 'Each one is built for a specific job in your business, works from your own documents and follows your approval rules.',
      items: [
        { title: 'Customer service agents', body: 'Answer routine questions on email, web chat or WhatsApp at any hour, from your own documents, and hand over to a person with the full context.' },
        { title: 'Document processing agents', body: 'Read invoices, applications, claims and contracts, pull out the details you need and send them for checking. Hours of typing become minutes of review.' },
        { title: 'Inbox agents', body: 'Sort a shared mailbox by type and urgency, draft replies and file attachments where they belong, so nothing important waits.' },
        { title: 'Reporting agents', body: 'Answer questions about your numbers in plain language and produce the weekly report without anyone assembling it.' },
        { title: 'Staff knowledge assistants', body: 'Give staff quick, sourced answers from your policies and product information, so new hires get up to speed faster.' },
        { title: 'Sales research agents', body: 'Research a new lead, update the CRM record and draft the first email, so your sales team starts every call prepared.' },
      ],
    },
    measure: {
      title: 'The results we measure',
      intro: 'We agree the targets with you before the build and report against them after launch.',
      items: [
        { title: 'Hours saved', body: 'Time your team spends on each enquiry, document or task, before and after.' },
        { title: 'Cost per task', body: 'What it costs to handle each enquiry or document, including the agent’s running costs.' },
        { title: 'Response time', body: 'How quickly customers get a useful answer, including after hours and at weekends.' },
        { title: 'Accuracy', body: 'How often the agent gets it right, checked against a sample your team reviews.' },
      ],
    },
    steps: {
      title: 'How we build an agent',
      intro: 'An agent is only as good as its testing, so testing gets as much time as building.',
      items: [
        { title: 'Define', body: 'The job, the data it may use, what it may and may not do, and how success is judged.', output: 'Scope and guardrails' },
        { title: 'Build', body: 'Instructions, tools and connections to your systems, using your real documents and examples.', output: 'Working agent' },
        { title: 'Test', body: 'Run against real past cases, including the awkward ones, until it meets the accuracy target.', output: 'Tested on your cases' },
        { title: 'Launch', body: 'Go live with monitoring, logging and a person in the loop for anything consequential.', output: 'Live and monitored' },
      ],
    },
    extra: {
      label: 'Guardrails',
      title: 'Built so you can trust it with your customers',
      intro: 'Every agent we deploy has limits designed in from the start.',
      items: [
        { title: 'Narrow permissions', body: 'An agent can only touch the systems and actions its job needs.' },
        { title: 'Human approval', body: 'Payments, refunds, legal or HR decisions and anything that can’t be undone wait for a person.' },
        { title: 'Full logs', body: 'Every input, decision and action is recorded, so you can always see why it did what it did.' },
        { title: 'Data minimisation', body: 'Personal information is masked or left out wherever the task allows, in line with POPIA.' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Teams answering the same customer questions every day',
        'Businesses that type data out of documents and emails by hand',
        'Companies that want to grow without growing admin headcount at the same rate',
        'Owners who want customers answered after hours without paying for a night shift',
      ],
    },
    closing: {
      title: 'Handle more work without adding headcount',
      body: 'Tell us which tasks eat your team’s time. We’ll tell you honestly whether an AI agent, a simpler automation or neither is the right answer.',
    },
  },
  {
    slug: 'operational-automation',
    title: 'Operational Automation',
    description:
      'Automate approvals, onboarding, invoices, scheduling and reporting so your business can take on more work without adding overheads. Fixed-price builds for South African businesses.',
    label: 'Cut the cost of admin',
    h1: 'Operational automation',
    lede:
      'As a business grows, its admin grows faster. We automate the internal work that slows teams down, from approvals and onboarding to invoices and month-end, so you can take on more work without adding overheads.',
    price: { from: 'R10,000', note: 'Fixed-price builds, paid in milestones.' },
    problem: {
      title: 'What manual operations really cost you',
      intro:
        'When every process depends on someone remembering, growth creates drag. Errors creep in, approvals stall in inboxes, and skilled people spend their days on work that earns the business nothing.',
      withoutTitle: 'Run by hand',
      without: [
        'Skilled, well-paid people doing repetitive admin',
        'Errors and rework from steps done differently each time',
        'Approvals stuck in inboxes, delaying work and cash',
        'No view of where work is stuck or why',
      ],
      withTitle: 'Run by automation',
      with: [
        'Admin hours back for client work and growth',
        'The same steps, in the same order, every time',
        'Routing, reminders and escalations that happen on their own',
        'A live view of volumes, delays and bottlenecks',
      ],
    },
    deliver: {
      title: 'What we automate',
      intro: 'End-to-end workflows across the back office.',
      items: [
        { title: 'Staff onboarding and offboarding', body: 'Contracts from approved templates, accounts created, equipment requested and training assigned when an offer is signed. Access removed on the last day.' },
        { title: 'Documents and approvals', body: 'Quotes, purchase orders and contracts sent to the right approver by amount or type, with reminders and a record of who signed off.' },
        { title: 'Invoices and debtors', body: 'Supplier invoices captured and coded into Xero or Sage, debtor reminders sent on schedule, and statements produced without manual work.' },
        { title: 'Tasks and hand-offs', body: 'Work assigned by role, region or capacity, with deadlines tracked and anything overdue escalated.' },
        { title: 'Scheduling and bookings', body: 'Appointments, site visits and resources booked and confirmed, with reminders by email, SMS or WhatsApp.' },
        { title: 'Operational reporting', body: 'Dashboards that update themselves, and the weekly report delivered on Monday morning without anyone building it.' },
      ],
    },
    measure: {
      title: 'The results we measure',
      intro: 'Every build starts with a baseline, so you can see exactly what changed.',
      items: [
        { title: 'Admin hours saved', body: 'Hours spent on the process each month, before and after.' },
        { title: 'Turnaround time', body: 'How long an approval, an onboarding or an invoice takes from start to finish.' },
        { title: 'Errors and rework', body: 'How often something has to be corrected or redone, and what that costs.' },
        { title: 'Cost per transaction', body: 'What it costs to process each invoice, order or new starter.' },
      ],
    },
    steps: {
      title: 'How a build runs',
      intro: 'Fixed scope, fixed price, and tested on your real work before anyone relies on it.',
      items: [
        { title: 'Map', body: 'We document the process as it runs today and agree the improved version with you.', output: 'Process agreed' },
        { title: 'Build', body: 'Workflows built in your accounts, connected to the tools you already use.', output: 'Workflows built' },
        { title: 'Test', body: 'Run alongside the old way until the results match.', output: 'Proven on real work' },
        { title: 'Hand over', body: 'Training, a written playbook and support while your team settles in.', output: 'Your team in control' },
      ],
    },
    extra: {
      label: 'Where it pays first',
      title: 'Two places the return comes quickly',
      intro: 'Most operational waste sits in the hand-offs between teams.',
      items: [
        { title: 'HR and onboarding', body: 'Hiring and onboarding pass between HR, IT, finance and line managers, and the hand-offs are where things slip. We automate CV routing, interview scheduling, contract generation, IT set-up and training, and track probation dates and renewals with reminders, so nothing depends on memory.' },
        { title: 'Operations and fulfilment', body: 'Coordinating the work often takes longer than doing it. A signed quote can trigger the job card, the purchase order, the delivery booking and the customer update, with each person notified at the right moment and the data kept in step across your systems.' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Operations teams buried in repetitive admin',
        'Businesses where overheads are growing faster than revenue',
        'Finance and HR teams handling high volumes of approvals and documents',
        'Owners who want to see where work is stuck without asking around',
      ],
    },
    closing: {
      title: 'Take on more work without adding overheads',
      body: 'Tell us which process your team complains about most. That’s usually where the quickest return is.',
    },
  },
  {
    slug: 'system-data-integration',
    title: 'System & Data Integration',
    description:
      'Connect your CRM, accounting package, spreadsheets and operational tools so data is entered once, reports are right and decisions are made on numbers you trust. South Africa.',
    label: 'One set of numbers you can trust',
    h1: 'System and data integration',
    lede:
      'Your tools should work together, not leave your team copying data between them. We connect your systems so information is typed in once, your reports are right, and you make decisions on numbers you trust.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'What disconnected systems cost you',
      intro:
        'Every tool you add solves one problem and creates another: data that someone has to move by hand. The cost shows up as wasted hours, mistakes that reach customers and reports nobody believes.',
      withoutTitle: 'Disconnected',
      without: [
        'Staff re-keying the same data into several systems',
        'Different numbers in different reports',
        'Mistakes that reach customers and invoices',
        'Decisions made on last month’s figures',
      ],
      withTitle: 'Connected',
      with: [
        'Data entered once and correct everywhere',
        'One version of every customer, job and invoice',
        'Fewer errors and far less rework',
        'Live reports you can make decisions on',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'The connections that let the tools you already pay for work as one system.',
      items: [
        { title: 'Connected systems', body: 'Your CRM, accounting package, online store, payment provider and operational tools connected, so data flows between them on its own.' },
        { title: 'Automatic data flows', body: 'Data moved, cleaned and loaded where it’s needed, on a schedule or the moment it changes.' },
        { title: 'Integrations built to last', body: 'Built in Make, n8n or Zapier, or in custom code where volume calls for it, with alerts to a named person if anything fails.' },
        { title: 'Spreadsheet and system clean-up', body: 'Move off old systems and spreadsheets, remove duplicates and set up one trusted source for each kind of data.' },
        { title: 'Records kept in step', body: 'Customer, product and invoice records kept the same across systems, with clear rules about which system wins.' },
        { title: 'Management dashboards', body: 'Sales, finance and operations figures in one place, current every morning.' },
      ],
    },
    measure: {
      title: 'The results we measure',
      intro: 'Integration work is judged by what stops happening.',
      items: [
        { title: 'Hours of re-keying', body: 'Time spent each month typing or exporting data between systems.' },
        { title: 'Errors and mismatches', body: 'Records that disagree between systems for the same customer, product or invoice.' },
        { title: 'Duplicate records', body: 'How many duplicates exist, and whether new ones are still being created.' },
        { title: 'Reporting time', body: 'How long the reports leadership relies on take to produce.' },
      ],
    },
    steps: {
      title: 'How we connect your systems',
      intro: 'Integrations have to keep working long after launch, so we plan for failure from day one.',
      items: [
        { title: 'Audit', body: 'Map your systems, how data moves between them and where it gets stuck.', output: 'Data map' },
        { title: 'Design', body: 'Decide which system owns each piece of data and what happens when something fails.', output: 'Integration design' },
        { title: 'Build', body: 'Build the connections, with automatic retries and alerts.', output: 'Connections live' },
        { title: 'Monitor', body: 'Health checks and alerts to a named person, so problems are fixed before anyone notices.', output: 'Watched and maintained' },
      ],
    },
    extra: {
      label: 'Security',
      title: 'Secure at every connection',
      intro: 'Integrations move personal information, so they are built with POPIA’s security safeguards in mind.',
      items: [
        { title: 'Least access', body: 'Each connection uses its own credentials with only the permissions it needs.' },
        { title: 'Encryption', body: 'Data is encrypted in transit and stored only where it has to be.' },
        { title: 'Audit logs', body: 'Every sync is logged, so you can trace where any record came from.' },
        { title: 'Data location', body: 'We tell you which services process data outside South Africa, so you decide with your eyes open.' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Businesses whose tools don’t share data',
        'Teams spending hours a week moving information between systems',
        'Owners who want one set of numbers instead of three',
        'Companies getting their data ready for automation or AI',
      ],
    },
    closing: {
      title: 'Get more from the tools you already pay for',
      body: 'Tell us which systems you run and where the data gets stuck. We’ll show you what connecting them would take, and what it would save.',
    },
  },
  {
    slug: 'secure-ai-implementation',
    title: 'Secure AI Implementation',
    description:
      'Put AI to work in your business with POPIA, access control, audit trails and human oversight built in. Secure, governed AI for South African businesses.',
    label: 'AI without the risk',
    h1: 'Secure AI implementation',
    lede:
      'AI only pays if you can trust it with your data and your customers. We put the policies, safeguards and oversight in place, so your team can use AI openly, productively and within POPIA.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'The cost of getting AI wrong',
      intro:
        'Rushing AI in without rules exposes the business to data leaks, wrong answers reaching customers and POPIA fines of up to R10 million. Getting the foundations right is what lets you move fast afterwards.',
      withoutTitle: 'AI without controls',
      without: [
        'Client and staff data pasted into public AI tools',
        'Wrong or biased answers reaching customers',
        'No record of what the AI did or why',
        'Staff using unapproved tools without anyone knowing',
      ],
      withTitle: 'AI with controls',
      with: [
        'Personal information protected by clear rules and controls',
        'Outputs tested and checked before they reach customers',
        'A full record of inputs, outputs and approvals',
        'Approved tools, a clear policy and someone accountable',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'The policies, controls and checks that make AI safe to use across your business.',
      items: [
        { title: 'AI use policy', body: 'A short, workable policy covering approved tools, what data may never be entered, and who signs off new uses.' },
        { title: 'Data protection by design', body: 'Masking, minimisation and access controls, so AI only sees the personal information the task needs.' },
        { title: 'Monitoring and audit logs', body: 'A record of inputs, outputs and actions, with alerts when something looks wrong.' },
        { title: 'Risk assessment', body: 'A review of each use for data leaks, wrong answers, bias and dependence on a single supplier.' },
        { title: 'POPIA alignment', body: 'Each use checked against POPIA’s conditions, including cross-border transfers and automated decisions.' },
        { title: 'Human oversight', body: 'Approval steps, review samples and escalation paths, so people stay responsible for decisions that matter.' },
      ],
    },
    measure: {
      title: 'What we track',
      intro: 'Control should be visible, not assumed.',
      items: [
        { title: 'Approved versus unapproved use', body: 'Which AI tools are in use, and whether they are on the approved list.' },
        { title: 'Output quality', body: 'Accuracy on a regular review sample, tracked over time.' },
        { title: 'Incidents', body: 'Data or quality issues raised, and how quickly they were resolved.' },
        { title: 'Review coverage', body: 'How many consequential AI actions had a human check.' },
      ],
    },
    steps: {
      title: 'Our approach',
      intro: 'A practical framework sized for a growing business, not a bank.',
      items: [
        { title: 'Assess', body: 'Find out what AI is already in use, what data it touches and which rules apply.', output: 'Current use mapped' },
        { title: 'Set the rules', body: 'Write the policy, assign roles and decide which uses need approval.', output: 'Policy and roles' },
        { title: 'Implement', body: 'Roll out AI with the controls, logging and review steps built in.', output: 'Controlled roll-out' },
        { title: 'Maintain', body: 'Regular reviews of quality, incidents and new uses.', output: 'Reviewed quarterly' },
      ],
    },
    extra: {
      label: 'Principles',
      title: 'Four principles behind every build',
      intro: 'They sit underneath every AI system we put into a business.',
      items: [
        { title: 'Transparency', body: 'Clear documentation of what each AI system does, what data it uses and how it reaches its outputs.' },
        { title: 'Accountability', body: 'A named owner for each system, with audit trails and a way to challenge its decisions.' },
        { title: 'Security', body: 'Personal and confidential information protected at every step, in line with POPIA’s security safeguards.' },
        { title: 'Fairness', body: 'Outputs tested for bias and monitored, so no group of customers or staff is treated unfairly.' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Businesses that want the productivity of AI but worry about POPIA and data risk',
        'Regulated firms such as financial services, legal and healthcare practices',
        'Companies whose staff already use AI tools without a policy',
        'Boards and owners who want assurance that AI use is under control',
      ],
    },
    closing: {
      title: 'Use AI with confidence',
      body: 'Book a call and tell us how AI is being used in your business today. We’ll tell you what needs tightening first.',
    },
  },
  {
    slug: 'sales-marketing',
    title: 'Sales & Marketing Automation',
    description:
      'Lead follow-up, CRM automation and campaign workflows that turn more of your leads into revenue. Pipedrive and HubSpot automation for South African businesses.',
    label: 'Sell more, type less',
    h1: 'Sales and marketing automation',
    lede:
      'Your sales team should be selling, not updating spreadsheets. We automate lead follow-up, CRM updates and campaigns, so every enquiry gets a fast reply, no deal is forgotten and more of your pipeline turns into revenue.',
    price: { from: 'R10,000', note: 'Fixed-price builds, scoped before we start.' },
    problem: {
      title: 'Where your revenue leaks',
      intro:
        'Salespeople lose hours a week to data entry and chasing, and marketers juggle tools that don’t talk to each other. The cost shows up as slow replies, lost deals and reports nobody trusts.',
      withoutTitle: 'Without automation',
      without: [
        'Enquiries waiting hours or days for a first reply',
        'Quotes sent and never followed up',
        'Sales time lost to typing notes into the CRM',
        'No clear view of which marketing brings in revenue',
      ],
      withTitle: 'With automation',
      with: [
        'Every enquiry answered and routed within minutes',
        'Follow-ups that happen on time, every time',
        'CRM records updated from emails, calls and forms',
        'Revenue traced back to the channel that produced it',
      ],
    },
    deliver: {
      title: 'What we deliver',
      intro: 'Automation across the whole journey from first enquiry to signed deal.',
      items: [
        { title: 'Lead capture and routing', body: 'Web forms, email, WhatsApp and phone enquiries captured in one place and assigned to the right person straight away.' },
        { title: 'Lead scoring', body: 'Rules or AI that rank leads by fit and intent, so your team calls the best ones first.' },
        { title: 'CRM automation', body: 'Deals created, activities scheduled, emails logged and stale deals flagged in Pipedrive or HubSpot.' },
        { title: 'Follow-up sequences', body: 'Personalised email and WhatsApp follow-ups that stop as soon as the prospect replies, with consent and opt-outs handled.' },
        { title: 'Campaign automation', body: 'Targeted campaigns across email and social, with testing and reporting built in.' },
        { title: 'Pipeline reporting', body: 'Live dashboards for pipeline value, conversion by stage and revenue by source.' },
      ],
    },
    measure: {
      title: 'The results we measure',
      intro: 'Targets are agreed with you before the build.',
      items: [
        { title: 'Speed to first response', body: 'Minutes from enquiry to a useful reply.' },
        { title: 'Conversion rate', body: 'How many enquiries become customers, stage by stage.' },
        { title: 'Selling time', body: 'Hours each week your salespeople spend selling instead of on admin.' },
        { title: 'Revenue by source', body: 'Which channels and campaigns bring in paying customers.' },
      ],
    },
    steps: {
      title: 'How we work',
      intro: 'We start with how you sell, then fit the tools to it.',
      items: [
        { title: 'Map', body: 'Walk through how a lead becomes a customer today, step by step.', output: 'Sales process mapped' },
        { title: 'Design', body: 'Agree stages, fields, routing rules and the follow-up schedule.', output: 'Pipeline designed' },
        { title: 'Build', body: 'Set up the CRM and build the automations and integrations.', output: 'Automations live' },
        { title: 'Coach', body: 'Train the team and review how it’s being used after the first month.', output: 'Team using it' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        'Sales teams that spend more time on admin than on selling',
        'Businesses losing leads to slow replies and forgotten follow-ups',
        'Sales leaders who can’t trust what the CRM is telling them',
        'Owners who want to grow sales without hiring at the same rate',
      ],
    },
    closing: {
      title: 'Turn more of your leads into revenue',
      body: 'Tell us how leads reach you today and what happens next. We’ll show you where they slip away.',
    },
  },
  {
    slug: 'revenue-operations',
    title: 'Revenue Operations',
    description:
      'Revenue operations for growing B2B businesses: a revenue engine audit from R3,000, a 90-day plan and fractional RevOps leadership, for growth you can forecast. South Africa.',
    label: 'Revenue growth you can forecast',
    h1: 'Revenue operations for growing businesses',
    lede:
      'You have a sales team, a CRM and a growth target. What you probably don’t have is someone who owns how they fit together. We build the revenue engine behind your number, so growth stops depending on the founder closing every deal.',
    price: { from: 'R3,000', note: 'Revenue engine audit. Fixed fee, credited against the next step.' },
    problem: {
      title: 'Why growth stalls at the sales engine',
      intro:
        'Most growing businesses run on a sales and marketing set-up that was put together under pressure and never rebuilt. It coped at ten people. At forty it costs you deals you never see.',
      withoutTitle: 'Signs it needs work',
      without: [
        'The forecast changes on the day it’s presented',
        'Sales, marketing and finance each quote a different pipeline number',
        'The CRM is updated after the fact, or not at all',
        'Someone loses a day a week assembling reports by hand',
      ],
      withTitle: 'What good looks like',
      with: [
        'A forecast built on agreed rules that people stand behind',
        'One pipeline and one set of numbers, used by every team',
        'A CRM that is updated as work happens, mostly by automation',
        'Reports that produce themselves and are current every morning',
      ],
    },
    deliver: {
      title: 'Six areas we assess and rebuild',
      intro: 'Every engagement starts from the same six-part view of your revenue engine, judged on evidence rather than opinion.',
      items: [
        { title: 'Market and positioning', body: 'Who you sell to, why they buy, and how you compare with the alternatives.' },
        { title: 'Lead generation', body: 'Where your pipeline comes from, across inbound, outbound, partners and referrals, and what each source really costs.' },
        { title: 'Sales execution', body: 'Stage definitions, qualification, forecasting, win and loss reviews, and how quickly new salespeople become productive.' },
        { title: 'Customer growth', body: 'Renewals, upsell, account ownership and the early signs that a customer is at risk.' },
        { title: 'Systems and reporting', body: 'CRM design, data quality, lead routing, attribution and dashboards.' },
        { title: 'AI and automation', body: 'Where manual work can be taken out of the revenue process, and the controls that keep it reliable.' },
      ],
    },
    measure: {
      title: 'The results we measure',
      intro: 'The audit sets a baseline for each of these.',
      items: [
        { title: 'Forecast accuracy', body: 'How close the forecast lands to the actual result.' },
        { title: 'Win rate', body: 'How many qualified deals you close.' },
        { title: 'Sales cycle length', body: 'Days from first contact to signed deal.' },
        { title: 'Pipeline coverage', body: 'Pipeline value against target, by stage and by period.' },
      ],
    },
    steps: {
      title: 'Three steps to a revenue engine that runs',
      intro: 'Each step is credited into the next, and you can stop after any of them.',
      items: [
        { title: 'Revenue engine audit', body: 'One week. All six areas scored against evidence, with a ranked list of gaps.', output: 'Baseline and gaps' },
        { title: '90-day plan', body: 'The gaps turned into a plan with owners, deadlines and success measures, written so your team can run it with or without us.', output: 'Plan with owners' },
        { title: 'Fractional RevOps', body: 'Part-time revenue operations leadership on a monthly retainer. We run the cadence and build the systems alongside your team.', output: 'Engine running' },
      ],
    },
    extra: {
      label: 'Why us',
      title: 'Commercial thinking, technical delivery',
      intro: 'Revenue operations sits between strategy and systems. We do both.',
      items: [
        { title: 'We start from the number', body: 'The work begins with what revenue needs to be and works back to the process and systems, not the other way round.' },
        { title: 'We build what we recommend', body: 'The CRM design, integrations, automations and AI agents in the plan are built by us, not handed to another supplier.' },
        { title: 'No platform to sell you', body: 'We don’t resell software. We use automation where it pays and leave it out where it doesn’t.' },
      ],
    },
    audience: {
      title: 'Signs the timing is right',
      items: [
        'You are hiring salespeople faster than you are documenting how they should sell',
        'The person who owns reporting has another full-time job',
        'Your CRM has been customised so often that nobody can explain how it works',
        'You are raising money, or planning to, and need a forecast you can defend',
      ],
    },
    faq: [
      { q: 'What does a revenue operations consultant do?', a: 'We design and run the system that connects marketing, sales and customer success: the process, the data, the tools and the reporting. The aim is a revenue process other people can run without the founder in every deal.' },
      { q: 'What is fractional RevOps?', a: 'A senior revenue operations lead working part-time in your business on a monthly retainer. It suits companies that need the expertise before they can justify a full-time hire.' },
      { q: 'How is revenue operations different from sales operations?', a: 'Sales operations supports the sales team. Revenue operations covers the whole journey to revenue, including marketing, sales, customer success and the data between them.' },
      { q: 'Do you work with HubSpot and Pipedrive?', a: 'Yes. We are Pipedrive certified and build in HubSpot too. We can also work with the CRM your team already uses.' },
      { q: 'What does it cost?', a: 'The revenue engine audit starts from R3,000. The 90-day plan and fractional support are scoped after the audit, and the audit fee is credited against them.' },
      { q: 'How quickly will we see results?', a: 'The audit gives you a clear picture within a week. Quick fixes such as lead routing and reporting usually land in the first month of the plan; bigger structural changes take longer.' },
    ],
    closing: {
      title: 'Start with the revenue engine audit',
      body: 'One week, six areas scored, and a clear view of what to fix first. If it shows your engine is in good shape, that’s a useful answer too.',
    },
  },
];

export const getService = (slug: string) => serviceList.find((s) => s.slug === slug)!;
