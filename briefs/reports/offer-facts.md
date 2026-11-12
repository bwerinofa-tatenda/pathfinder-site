# Offer facts report

Extraction only. Every quote is verbatim from the file at `path:line` (tree at commit `e568d64`, branch `revamp`). Nothing here is judged, corrected or added from outside the files.

Conventions:
- `services.ts:N` always means `src/data/services.ts:N`. Every other path is written in full from the project root.
- The source uses the curly apostrophe (’) and I kept it.
- Where a field spans several lines, the line given is the line it starts on.
- "Page-written text" means text typed in the page itself, not pulled from a data file.
- Files read beyond the brief's list: `src/data/roadmap.ts` and `src/data/nav.ts` (imported by Lander and the home page), `src/pages/ai-audit-south-africa.astro` and `src/pages/automation-agency-south-africa.astro` (they pass the props Lander renders).

---

## 1. Services

`serviceList` count: **7** (`services.ts:23` opens the array; entries start at lines 24, 103, 187, 269, 353, 427, 501; the array closes at `services.ts:591`).

`price.unit` is not set on any entry (the `Service` type allows it at `services.ts:12`). `description` is quoted too because it carries price and credit claims.

### 1.1 ai-readiness-assessment (`services.ts:24`)

- slug: `services.ts:25` ai-readiness-assessment
- title: `services.ts:26` AI Readiness Assessment
- description: `services.ts:27` "A fixed-fee assessment that shows where AI and automation will save your business the most time and money, with an ROI estimate for every opportunity. From R5,000, credited against your build."
- h1: `services.ts:29` AI Readiness Assessment
- lede: `services.ts:30` "In about a week we find where AI and automation would save your business time and money, put a Rand value on each opportunity, and rank them so you know what to build first."
- price: `services.ts:32` from: "R5,000"; unit: none; note: "Fixed fee, credited in full against your first build."
- problem (`services.ts:33`)
  - title `services.ts:34`: "Most wasted automation spend starts in the wrong place"
  - intro `services.ts:35`: "A tool gets bought, or a build gets started, before anyone has worked out what it will return. The assessment does that sum first."
  - withoutTitle `services.ts:37`: "Without an assessment"
  - without (`services.ts:38`):
    - `services.ts:39` "Budget goes to whoever argues loudest"
    - `services.ts:40` "Software bought for problems you don’t have"
    - `services.ts:41` "Broken processes automated, so the mistakes happen faster"
    - `services.ts:42` "No way to tell later whether the spend paid off"
  - withTitle `services.ts:44`: "With an assessment"
  - with (`services.ts:45`):
    - `services.ts:46` "Every opportunity costed and ranked by return"
    - `services.ts:47` "The fastest payback built first"
    - `services.ts:48` "Process problems fixed before anything is built"
    - `services.ts:49` "A baseline to measure the return against"
- deliver (`services.ts:52`)
  - title `services.ts:53`: "What’s included"
  - intro `services.ts:54`: "One fixed-fee engagement covering your processes, systems, data and risk."
  - items (`services.ts:55`):
    - `services.ts:56` Process review: "We sit with the people who do the work and map how it runs, including the workarounds that cost hours every week."
    - `services.ts:57` Systems check: "What you already pay for, what it could be doing, and where staff move data between tools by hand."
    - `services.ts:58` Data quality review: "Whether your data is clean enough for automation and AI to rely on, and what to fix first if it isn’t."
    - `services.ts:59` An ROI estimate for every opportunity: "Each opportunity scored for value, effort and risk, with the Rand it returns each month and how quickly it pays back."
    - `services.ts:60` POPIA and security review: "Where personal information flows, which tools send it outside South Africa, and the safeguards each build will need."
    - `services.ts:61` Agreement on the plan: "A session with leadership and the teams affected, so the plan is agreed before money goes into a build."
- measure (`services.ts:64`)
  - title `services.ts:65`: "What you walk away with"
  - intro `services.ts:66`: "A written report your team can act on, whether or not we do the build."
  - items (`services.ts:67`):
    - `services.ts:68` A ranked list of opportunities: "Every opportunity with its monthly return, build cost and payback period."
    - `services.ts:69` A roadmap: "What to do first, what depends on what, and what to leave alone."
    - `services.ts:70` A scope for each build: "Enough detail to get a fixed price, from us or anyone else."
    - `services.ts:71` Your baseline: "Today’s volumes, hours and error rates, so the return can be measured after launch."
- steps (`services.ts:74`)
  - title `services.ts:75`: "From assessment to results"
  - intro `services.ts:76`: "The fee is credited against your first build with us."
  - items (`services.ts:77`):
    - `services.ts:78` Assess: "Workshops with your team, read-only access to your systems and a look at real examples of the work." output: "Opportunities found"
    - `services.ts:79` Prioritise: "Opportunities ranked by return, with a recommended order of work and a price for each build." output: "Roadmap agreed"
    - `services.ts:80` Build: "If you go ahead, the full assessment fee comes off your first build." output: "Fee credited"
- extra: none
- audience (`services.ts:83`) title `services.ts:84`: "Who it’s for"
  - `services.ts:86` "Growing businesses where processes that worked at a smaller size now slow everyone down"
  - `services.ts:87` "Owners who want an ROI estimate before committing budget to AI"
  - `services.ts:88` "Teams paying for several tools that don’t share data"
  - `services.ts:89` "Companies already trying AI tools that now want a plan"
- faq (`services.ts:92`):
  - `services.ts:93` Q: "How long does it take?" A: "Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope."
  - `services.ts:94` Q: "What do you need from us?" A: "A sponsor who can make decisions, a few hours with the people who do the work, read-only access to the main systems, and a handful of real examples."
  - `services.ts:95` Q: "How does the guarantee work?" A: "If the assessment finds fewer than five opportunities with a positive return, meaning the measurable gain outweighs the cost to build and run it, we refund your fee."
  - `services.ts:96` Q: "Do we have to use you for the build?" A: "No. The report is yours, and each scope in it is written so any competent builder can price it."
- closing (`services.ts:98`)
  - title `services.ts:99`: "Find out where AI will pay in your business"
  - body `services.ts:100`: "Book a free 30-minute call with our CTO. We’ll tell you whether an assessment is worth it for you, or whether you already know enough to go straight to a build."

### 1.2 ai-agents (`services.ts:103`)

- slug: `services.ts:104` ai-agents
- title: `services.ts:105` AI Agents
- description: `services.ts:106` "Custom AI agents that answer customers, process documents and update your systems around the clock, with a person approving anything that matters. Built for South African businesses, within POPIA."
- h1: `services.ts:108` AI agents
- lede: `services.ts:109` "An AI agent takes on work that needs a little judgement: reading emails and documents, answering customers and updating your systems, at any hour. Your team handles more volume with the same headcount, and a person approves anything that matters."
- price: `services.ts:111` from: "R10,000"; unit: none; note: "Fixed-price builds, scoped before we start."
- problem (`services.ts:112`)
  - title `services.ts:113`: "Where ordinary automation stops"
  - intro `services.ts:114`: "Rules-based automation handles fixed, predictable steps well. Much of your team’s day arrives as emails, PDFs, voice notes and half-filled forms, and that is the work an agent can take on."
  - withoutTitle `services.ts:116`: "Rules-based automation"
  - without (`services.ts:117`):
    - `services.ts:118` "Breaks when an input looks different"
    - `services.ts:119` "Can’t read free text, scanned documents or voice notes"
    - `services.ts:120` "Needs a developer every time the process changes"
    - `services.ts:121` "Leaves every exception for a person to handle"
  - withTitle `services.ts:123`: "An AI agent"
  - with (`services.ts:124`):
    - `services.ts:125` "Handles varied inputs and asks when it’s unsure"
    - `services.ts:126` "Reads emails, PDFs, forms and WhatsApp messages"
    - `services.ts:127` "Learns new cases from instructions and examples"
    - `services.ts:128` "Finishes multi-step tasks across several systems"
- deliver (`services.ts:131`)
  - title `services.ts:132`: "Agents we build"
  - intro `services.ts:133`: "Each one does one job in your business, works from your own documents and follows your approval rules."
  - items (`services.ts:134`):
    - `services.ts:135` Customer service agents: "Answer routine questions on email, web chat or WhatsApp at any hour, from your own documents, and hand over to a person with the conversation attached."
    - `services.ts:136` Document processing agents: "Read invoices, applications, claims and contracts, pull out the details you need and send them for checking. Hours of typing become minutes of review."
    - `services.ts:137` Inbox agents: "Sort a shared mailbox by type and urgency, draft replies and file attachments where they belong."
    - `services.ts:138` Reporting agents: "Answer questions about your numbers in plain language and produce the weekly report without anyone assembling it."
    - `services.ts:139` Staff knowledge assistants: "Answer staff questions from your policies and product information, with a link to the source, so new hires get up to speed faster."
    - `services.ts:140` Sales research agents: "Research a new lead, update the CRM record and draft the first email before your salesperson picks up the phone."
- measure (`services.ts:143`)
  - title `services.ts:144`: "The results we measure"
  - intro `services.ts:145`: "We agree the targets with you before the build and report against them after launch."
  - items (`services.ts:146`):
    - `services.ts:147` Hours saved: "Time your team spends on each enquiry, document or task, before and after."
    - `services.ts:148` Cost per task: "What it costs to handle each enquiry or document, including the agent’s running costs."
    - `services.ts:149` Response time: "How quickly customers get a useful answer, including after hours and at weekends."
    - `services.ts:150` Accuracy: "How often the agent gets it right, checked against a sample your team reviews."
- steps (`services.ts:153`)
  - title `services.ts:154`: "How we build an agent"
  - intro `services.ts:155`: "Testing gets as much time as building, and it runs on your real past cases."
  - items (`services.ts:156`):
    - `services.ts:157` Define: "The job, the data it may use, what it may and may not do, and how success is judged." output: "Scope and guardrails"
    - `services.ts:158` Build: "Instructions, tools and connections to your systems, using your real documents and examples." output: "Working agent"
    - `services.ts:159` Test: "Run against past cases, including the awkward ones, until it meets the accuracy target." output: "Tested on your cases"
    - `services.ts:160` Launch: "Go live with monitoring, logging and a person in the loop for anything consequential." output: "Live and monitored"
- extra (`services.ts:163`)
  - title `services.ts:164`: "The limits every agent ships with"
  - intro `services.ts:165`: "They are set before the build starts and written into the scope."
  - items (`services.ts:166`):
    - `services.ts:167` Narrow permissions: "An agent can only touch the systems and actions its job needs."
    - `services.ts:168` Human approval: "Payments, refunds, legal or HR decisions and anything that can’t be undone wait for a person."
    - `services.ts:169` Full logs: "Every input, decision and action is recorded, so you can see why it did what it did."
    - `services.ts:170` Data minimisation: "Personal information is masked or left out wherever the task allows, in line with POPIA."
- audience (`services.ts:173`) title `services.ts:174`: "Who it’s for"
  - `services.ts:176` "Teams answering the same customer questions every day"
  - `services.ts:177` "Businesses that type data out of documents and emails by hand"
  - `services.ts:178` "Companies that want to grow without growing admin headcount at the same rate"
  - `services.ts:179` "Owners who want customers answered after hours without paying for a night shift"
- faq: none
- closing (`services.ts:182`)
  - title `services.ts:183`: "Handle more work with the team you have"
  - body `services.ts:184`: "Tell us which tasks take up your team’s time. We’ll tell you whether an AI agent, a simpler automation or neither is the right answer."

### 1.3 operational-automation (`services.ts:187`)

- slug: `services.ts:188` operational-automation
- title: `services.ts:189` Operational Automation
- description: `services.ts:190` "Automate approvals, onboarding, invoices, scheduling and reporting so your business can take on more work without adding overheads. Fixed-price builds for South African businesses."
- h1: `services.ts:192` Operational automation
- lede: `services.ts:193` "We automate the internal work that slows a growing team down: approvals, onboarding, supplier invoices and month-end reporting. You take on more work without adding people to the back office."
- price: `services.ts:195` from: "R10,000"; unit: none; note: "Fixed-price builds, paid in milestones."
- problem (`services.ts:196`)
  - title `services.ts:197`: "What running operations by hand costs"
  - intro `services.ts:198`: "When a process depends on someone remembering, it slips as soon as that person is busy. Approvals sit in inboxes, steps get done differently each time, and skilled people spend hours on work no client pays for."
  - withoutTitle `services.ts:200`: "Run by hand"
  - without (`services.ts:201`):
    - `services.ts:202` "Skilled, well-paid people doing repetitive admin"
    - `services.ts:203` "Errors and rework from steps done differently each time"
    - `services.ts:204` "Approvals stuck in inboxes, delaying work and cash"
    - `services.ts:205` "No view of where work is stuck or why"
  - withTitle `services.ts:207`: "Run by automation"
  - with (`services.ts:208`):
    - `services.ts:209` "Admin hours back for client work"
    - `services.ts:210` "The same steps, in the same order, every time"
    - `services.ts:211` "Routing, reminders and escalations that run on their own"
    - `services.ts:212` "A live view of volumes, delays and bottlenecks"
- deliver (`services.ts:215`)
  - title `services.ts:216`: "What we automate"
  - intro `services.ts:217`: "Workflows that run from start to finish across the back office."
  - items (`services.ts:218`):
    - `services.ts:219` Staff onboarding and offboarding: "When an offer is signed: the contract from an approved template, accounts created, equipment requested and training assigned. Access removed on the last day."
    - `services.ts:220` Documents and approvals: "Quotes, purchase orders and contracts sent to the right approver by amount or type, with reminders and a record of who signed off."
    - `services.ts:221` Invoices and debtors: "Supplier invoices captured and coded into Xero or Sage, debtor reminders sent on schedule, and statements produced without manual work."
    - `services.ts:222` Tasks and hand-offs: "Work assigned by role, region or capacity, with deadlines tracked and anything overdue escalated."
    - `services.ts:223` Scheduling and bookings: "Appointments, site visits and resources booked and confirmed, with reminders by email, SMS or WhatsApp."
    - `services.ts:224` Operational reporting: "Dashboards that update themselves, and the weekly report in your inbox on Monday morning."
- measure (`services.ts:227`)
  - title `services.ts:228`: "The results we measure"
  - intro `services.ts:229`: "Every build starts with a baseline, so you can see what changed."
  - items (`services.ts:230`):
    - `services.ts:231` Admin hours saved: "Hours spent on the process each month, before and after."
    - `services.ts:232` Turnaround time: "How long an approval, an onboarding or an invoice takes from start to finish."
    - `services.ts:233` Errors and rework: "How often something has to be corrected or redone, and what that costs."
    - `services.ts:234` Cost per transaction: "What it costs to process each invoice, order or new starter."
- steps (`services.ts:237`)
  - title `services.ts:238`: "How a build runs"
  - intro `services.ts:239`: "Scope and price are fixed before we start, and every workflow is tested on your real work before anyone relies on it."
  - items (`services.ts:240`):
    - `services.ts:241` Map: "We document the process as it runs today and agree the improved version with you." output: "Process agreed"
    - `services.ts:242` Build: "Workflows built in your accounts, connected to the tools you already use." output: "Workflows built"
    - `services.ts:243` Test: "Run alongside the old way until the results match." output: "Proven on real work"
    - `services.ts:244` Hand over: "Training, a written playbook and support while your team settles in." output: "Your team in control"
- extra (`services.ts:247`)
  - title `services.ts:248`: "Two places the return comes quickly"
  - intro `services.ts:249`: "Most operational waste sits in the hand-offs between teams."
  - items (`services.ts:250`):
    - `services.ts:251` HR and onboarding: "Hiring and onboarding pass between HR, IT, finance and line managers, and things slip at each hand-off. We automate CV routing, interview scheduling, contract generation, IT set-up and training, and track probation dates and renewals with reminders."
    - `services.ts:252` Operations and fulfilment: "Coordinating the work often takes longer than doing it. A signed quote can trigger the job card, the purchase order, the delivery booking and the customer update, with each person notified when it’s their turn and the data kept in step across your systems."
- audience (`services.ts:255`) title `services.ts:256`: "Who it’s for"
  - `services.ts:258` "Operations teams buried in repetitive admin"
  - `services.ts:259` "Businesses where overheads are growing faster than revenue"
  - `services.ts:260` "Finance and HR teams handling high volumes of approvals and documents"
  - `services.ts:261` "Owners who want to see where work is stuck without asking around"
- faq: none
- closing (`services.ts:264`)
  - title `services.ts:265`: "Take on more work without adding overheads"
  - body `services.ts:266`: "Tell us which process your team complains about most. That’s usually where the quickest return is."

### 1.4 system-data-integration (`services.ts:269`)

- slug: `services.ts:270` system-data-integration
- title: `services.ts:271` System & Data Integration
- description: `services.ts:272` "Connect your CRM, accounting package, spreadsheets and operational tools so data is entered once, reports are right and decisions are made on numbers you trust. South Africa."
- h1: `services.ts:274` System and data integration
- lede: `services.ts:275` "We connect your CRM, accounting package and spreadsheets so information is typed in once, the reports agree with each other, and decisions rest on current numbers."
- price: `services.ts:277` from: "R10,000"; unit: none; note: "Fixed-price builds, scoped before we start."
- problem (`services.ts:278`)
  - title `services.ts:279`: "What disconnected systems cost you"
  - intro `services.ts:280`: "Each new tool solves one problem and adds another job, because someone now has to move its data by hand. The cost shows up as lost hours, mistakes that reach customers, and reports nobody believes."
  - withoutTitle `services.ts:282`: "Disconnected"
  - without (`services.ts:283`):
    - `services.ts:284` "Staff re-keying the same data into several systems"
    - `services.ts:285` "Different numbers in different reports"
    - `services.ts:286` "Mistakes that reach customers and invoices"
    - `services.ts:287` "Decisions made on last month’s figures"
  - withTitle `services.ts:289`: "Connected"
  - with (`services.ts:290`):
    - `services.ts:291` "Data entered once and correct everywhere"
    - `services.ts:292` "One record for every customer, job and invoice"
    - `services.ts:293` "Fewer errors and far less rework"
    - `services.ts:294` "Live reports you can make decisions on"
- deliver (`services.ts:297`)
  - title `services.ts:298`: "What we deliver"
  - intro `services.ts:299`: "The connections that let the tools you already pay for work as one system."
  - items (`services.ts:300`):
    - `services.ts:301` Connected systems: "Your CRM, accounting package, online store, payment provider and operational tools connected, so data moves between them on its own."
    - `services.ts:302` Automatic data flows: "Data moved, cleaned and loaded where it’s needed, on a schedule or the moment it changes."
    - `services.ts:303` Integrations built to last: "Built in Make, n8n or Zapier, or in custom code where volume calls for it, with alerts to a named person if anything fails."
    - `services.ts:304` Spreadsheet and system clean-up: "Move off old systems and spreadsheets, remove duplicates and set up one trusted source for each kind of data."
    - `services.ts:305` Records kept in step: "Customer, product and invoice records kept the same across systems, with clear rules about which system wins."
    - `services.ts:306` Management dashboards: "Sales, finance and operations figures in one place, current every morning."
- measure (`services.ts:309`)
  - title `services.ts:310`: "The results we measure"
  - intro `services.ts:311`: "We measure what stops happening once the systems are connected."
  - items (`services.ts:312`):
    - `services.ts:313` Hours of re-keying: "Time spent each month typing or exporting data between systems."
    - `services.ts:314` Errors and mismatches: "Records that disagree between systems for the same customer, product or invoice."
    - `services.ts:315` Duplicate records: "How many duplicates exist, and whether new ones are still being created."
    - `services.ts:316` Reporting time: "How long the reports leadership relies on take to produce."
- steps (`services.ts:319`)
  - title `services.ts:320`: "How we connect your systems"
  - intro `services.ts:321`: "An integration has to keep working for years, so we decide what happens when it fails before we build it."
  - items (`services.ts:322`):
    - `services.ts:323` Audit: "Map your systems, how data moves between them and where it gets stuck." output: "Data map"
    - `services.ts:324` Design: "Decide which system owns each piece of data and what happens when something fails." output: "Integration design"
    - `services.ts:325` Build: "Build the connections, with automatic retries and alerts." output: "Connections live"
    - `services.ts:326` Monitor: "Health checks and alerts to a named person, so a failure is caught the same day." output: "Watched and maintained"
- extra (`services.ts:329`)
  - title `services.ts:330`: "How we protect data in transit"
  - intro `services.ts:331`: "Integrations move personal information, so they are built with POPIA’s security safeguards in mind."
  - items (`services.ts:332`):
    - `services.ts:333` Least access: "Each connection uses its own credentials with only the permissions it needs."
    - `services.ts:334` Encryption: "Data is encrypted in transit and stored only where it has to be."
    - `services.ts:335` Audit logs: "Every sync is logged, so you can trace where any record came from."
    - `services.ts:336` Data location: "We list which services process data outside South Africa, so you can decide whether that’s acceptable."
- audience (`services.ts:339`) title `services.ts:340`: "Who it’s for"
  - `services.ts:342` "Businesses whose tools don’t share data"
  - `services.ts:343` "Teams spending hours a week moving information between systems"
  - `services.ts:344` "Owners who want one set of numbers instead of three"
  - `services.ts:345` "Companies getting their data ready for automation or AI"
- faq: none
- closing (`services.ts:348`)
  - title `services.ts:349`: "Get more from the tools you already pay for"
  - body `services.ts:350`: "Tell us which systems you run and where the data gets stuck. We’ll show you what connecting them would take, and what it would save."

### 1.5 secure-ai-implementation (`services.ts:353`)

- slug: `services.ts:354` secure-ai-implementation
- title: `services.ts:355` Secure AI Implementation
- description: `services.ts:356` "Put AI to work in your business with POPIA, access control, audit trails and human oversight built in. Secure, governed AI for South African businesses."
- h1: `services.ts:358` Secure AI implementation
- lede: `services.ts:359` "Your staff are probably using AI already. We write the policy, set up the safeguards and add human checks where they matter, so they can keep using it within POPIA."
- price: `services.ts:361` from: "R10,000"; unit: none; note: "Fixed-price builds, scoped before we start."
- problem (`services.ts:362`)
  - title `services.ts:363`: "The cost of getting AI wrong"
  - intro `services.ts:364`: "AI brought in without rules exposes the business to data leaks, wrong answers reaching customers and POPIA fines of up to R10 million."
  - withoutTitle `services.ts:366`: "AI without controls"
  - without (`services.ts:367`):
    - `services.ts:368` "Client and staff data pasted into public AI tools"
    - `services.ts:369` "Wrong or biased answers reaching customers"
    - `services.ts:370` "No record of what the AI did or why"
    - `services.ts:371` "Staff using unapproved tools without anyone knowing"
  - withTitle `services.ts:373`: "AI with controls"
  - with (`services.ts:374`):
    - `services.ts:375` "Personal information protected by clear rules and controls"
    - `services.ts:376` "Outputs tested and checked before they reach customers"
    - `services.ts:377` "A full record of inputs, outputs and approvals"
    - `services.ts:378` "Approved tools, a clear policy and someone accountable"
- deliver (`services.ts:381`)
  - title `services.ts:382`: "What we deliver"
  - intro `services.ts:383`: "The policies, controls and checks that make AI safe to use across your business."
  - items (`services.ts:384`):
    - `services.ts:385` AI use policy: "A short, workable policy covering approved tools, what data may never be entered, and who signs off new uses."
    - `services.ts:386` Data protection by design: "Masking, minimisation and access controls, so AI only sees the personal information the task needs."
    - `services.ts:387` Monitoring and audit logs: "A record of inputs, outputs and actions, with alerts when something looks wrong."
    - `services.ts:388` Risk assessment: "A review of each use for data leaks, wrong answers, bias and dependence on a single supplier."
    - `services.ts:389` POPIA alignment: "Each use checked against POPIA’s conditions, including cross-border transfers and automated decisions."
    - `services.ts:390` Human oversight: "Approval steps, review samples and escalation paths, so people stay responsible for decisions that matter."
- measure (`services.ts:393`)
  - title `services.ts:394`: "What we track"
  - intro `services.ts:395`: "We set a baseline for each of these and review them with you every quarter."
  - items (`services.ts:396`):
    - `services.ts:397` Approved versus unapproved use: "Which AI tools are in use, and whether they are on the approved list."
    - `services.ts:398` Output quality: "Accuracy on a regular review sample, tracked over time."
    - `services.ts:399` Incidents: "Data or quality issues raised, and how quickly they were resolved."
    - `services.ts:400` Review coverage: "How many consequential AI actions had a human check."
- steps (`services.ts:403`)
  - title `services.ts:404`: "Our approach"
  - intro `services.ts:405`: "Sized for a growing business, with as little paperwork as POPIA allows."
  - items (`services.ts:406`):
    - `services.ts:407` Assess: "Find out what AI is already in use, what data it touches and which rules apply." output: "Current use mapped"
    - `services.ts:408` Set the rules: "Write the policy, assign roles and decide which uses need approval." output: "Policy and roles"
    - `services.ts:409` Implement: "Roll out AI with the controls, logging and review steps built in." output: "Controlled roll-out"
    - `services.ts:410` Maintain: "Regular reviews of quality, incidents and new uses." output: "Reviewed quarterly"
- extra: none
- audience (`services.ts:413`) title `services.ts:414`: "Who it’s for"
  - `services.ts:416` "Businesses that want the productivity of AI but worry about POPIA and data risk"
  - `services.ts:417` "Regulated firms such as financial services, legal and healthcare practices"
  - `services.ts:418` "Companies whose staff already use AI tools without a policy"
  - `services.ts:419` "Boards and owners who want assurance that AI use is under control"
- faq: none
- closing (`services.ts:422`)
  - title `services.ts:423`: "Find out where your AI use is exposed"
  - body `services.ts:424`: "Book a call and tell us how AI is being used in your business today. We’ll tell you what needs tightening first."

### 1.6 sales-marketing (`services.ts:427`)

- slug: `services.ts:428` sales-marketing
- title: `services.ts:429` Sales & Marketing Automation
- description: `services.ts:430` "Lead follow-up, CRM automation and campaign workflows that turn more of your leads into revenue. Pipedrive and HubSpot automation for South African businesses."
- h1: `services.ts:432` Sales and marketing automation
- lede: `services.ts:433` "We automate lead follow-up, CRM updates and campaigns in Pipedrive or HubSpot. Every enquiry gets a reply within minutes and every quote is followed up on schedule, so your salespeople spend more of the day selling."
- price: `services.ts:435` from: "R10,000"; unit: none; note: "Fixed-price builds, scoped before we start."
- problem (`services.ts:436`)
  - title `services.ts:437`: "Where your revenue leaks"
  - intro `services.ts:438`: "Salespeople lose hours a week to data entry and chasing, and marketers juggle tools that don’t talk to each other. The cost is slow replies, deals that go quiet and a pipeline report nobody quite believes."
  - withoutTitle `services.ts:440`: "Without automation"
  - without (`services.ts:441`):
    - `services.ts:442` "Enquiries waiting hours or days for a first reply"
    - `services.ts:443` "Quotes sent and never followed up"
    - `services.ts:444` "Sales time lost to typing notes into the CRM"
    - `services.ts:445` "No clear view of which marketing brings in revenue"
  - withTitle `services.ts:447`: "With automation"
  - with (`services.ts:448`):
    - `services.ts:449` "Every enquiry answered and routed within minutes"
    - `services.ts:450` "Follow-ups sent on schedule until the prospect replies"
    - `services.ts:451` "CRM records updated from emails, calls and forms"
    - `services.ts:452` "Revenue traced back to the channel that produced it"
- deliver (`services.ts:455`)
  - title `services.ts:456`: "What we deliver"
  - intro `services.ts:457`: "Automation from the first enquiry to the signed deal."
  - items (`services.ts:458`):
    - `services.ts:459` Lead capture and routing: "Web forms, email, WhatsApp and phone enquiries captured in one place and assigned to the right person straight away."
    - `services.ts:460` Lead scoring: "Rules or AI that rank leads by fit and intent, so your team calls the best ones first."
    - `services.ts:461` CRM automation: "Deals created, activities scheduled, emails logged and stale deals flagged in Pipedrive or HubSpot."
    - `services.ts:462` Follow-up sequences: "Personalised email and WhatsApp follow-ups that stop as soon as the prospect replies, with consent and opt-outs handled."
    - `services.ts:463` Campaign automation: "Targeted campaigns across email and social, with testing and reporting built in."
    - `services.ts:464` Pipeline reporting: "Live dashboards for pipeline value, conversion by stage and revenue by source."
- measure (`services.ts:467`)
  - title `services.ts:468`: "The results we measure"
  - intro `services.ts:469`: "Targets are agreed with you before the build."
  - items (`services.ts:470`):
    - `services.ts:471` Speed to first response: "Minutes from enquiry to a useful reply."
    - `services.ts:472` Conversion rate: "How many enquiries become customers, stage by stage."
    - `services.ts:473` Selling time: "Hours each week your salespeople spend selling instead of on admin."
    - `services.ts:474` Revenue by source: "Which channels and campaigns bring in paying customers."
- steps (`services.ts:477`)
  - title `services.ts:478`: "How we work"
  - intro `services.ts:479`: "We start with how you sell, then fit the tools to it."
  - items (`services.ts:480`):
    - `services.ts:481` Map: "Walk through how a lead becomes a customer today, step by step." output: "Sales process mapped"
    - `services.ts:482` Design: "Agree stages, fields, routing rules and the follow-up schedule." output: "Pipeline designed"
    - `services.ts:483` Build: "Set up the CRM and build the automations and integrations." output: "Automations live"
    - `services.ts:484` Coach: "Train the team and review how it’s being used after the first month." output: "Team using it"
- extra: none
- audience (`services.ts:487`) title `services.ts:488`: "Who it’s for"
  - `services.ts:490` "Sales teams that spend more time on admin than on selling"
  - `services.ts:491` "Businesses losing leads to slow replies and forgotten follow-ups"
  - `services.ts:492` "Sales leaders who can’t trust what the CRM is telling them"
  - `services.ts:493` "Owners who want to grow sales without hiring at the same rate"
- faq: none
- closing (`services.ts:496`)
  - title `services.ts:497`: "Turn more of your leads into revenue"
  - body `services.ts:498`: "Tell us how leads reach you today and what happens next. We’ll show you where they slip away."

### 1.7 revenue-operations (`services.ts:501`)

- slug: `services.ts:502` revenue-operations
- title: `services.ts:503` Revenue Operations
- description: `services.ts:504` "Revenue operations for growing B2B businesses: a revenue engine audit from R3,000, a 90-day plan and fractional RevOps leadership, for growth you can forecast. South Africa."
- h1: `services.ts:506` Revenue operations for growing businesses
- lede: `services.ts:507` "You have a sales team, a CRM and a growth target. What you probably don’t have is someone who owns how they fit together. We build the revenue engine behind your number, so growth stops depending on the founder closing every deal."
- price: `services.ts:509` from: "R3,000"; unit: none; note: "Revenue engine audit. Fixed fee, credited against the next step."
- problem (`services.ts:510`)
  - title `services.ts:511`: "Why growth stalls at the sales engine"
  - intro `services.ts:512`: "Most growing businesses run on a sales and marketing set-up that was put together under pressure and never rebuilt. It coped at ten people. At forty it costs you deals you never see."
  - withoutTitle `services.ts:514`: "Signs it needs work"
  - without (`services.ts:515`):
    - `services.ts:516` "The forecast changes on the day it’s presented"
    - `services.ts:517` "Sales, marketing and finance each quote a different pipeline number"
    - `services.ts:518` "The CRM is updated after the fact, or not at all"
    - `services.ts:519` "Someone loses a day a week assembling reports by hand"
  - withTitle `services.ts:521`: "What good looks like"
  - with (`services.ts:522`):
    - `services.ts:523` "A forecast built on agreed rules that people stand behind"
    - `services.ts:524` "One pipeline and one set of numbers, used by every team"
    - `services.ts:525` "A CRM that is updated as work happens, mostly by automation"
    - `services.ts:526` "Reports that produce themselves and are current every morning"
- deliver (`services.ts:529`)
  - title `services.ts:530`: "Six areas we assess and rebuild"
  - intro `services.ts:531`: "Every engagement scores the same six areas against evidence from your CRM, your accounts and your team."
  - items (`services.ts:532`):
    - `services.ts:533` Market and positioning: "Who you sell to, why they buy, and how you compare with the alternatives."
    - `services.ts:534` Lead generation: "Where your pipeline comes from, across inbound, outbound, partners and referrals, and what each source costs."
    - `services.ts:535` Sales execution: "Stage definitions, qualification, forecasting, win and loss reviews, and how quickly new salespeople become productive."
    - `services.ts:536` Customer growth: "Renewals, upsell, account ownership and the early signs that a customer is at risk."
    - `services.ts:537` Systems and reporting: "CRM design, data quality, lead routing, attribution and dashboards."
    - `services.ts:538` AI and automation: "Where manual work can be taken out of the revenue process, and the controls that keep it reliable."
- measure (`services.ts:541`)
  - title `services.ts:542`: "The results we measure"
  - intro `services.ts:543`: "The audit sets a baseline for each of these."
  - items (`services.ts:544`):
    - `services.ts:545` Forecast accuracy: "How close the forecast lands to the actual result."
    - `services.ts:546` Win rate: "How many qualified deals you close."
    - `services.ts:547` Sales cycle length: "Days from first contact to signed deal."
    - `services.ts:548` Pipeline coverage: "Pipeline value against target, by stage and by period."
- steps (`services.ts:551`)
  - title `services.ts:552`: "Three steps to a revenue engine that runs"
  - intro `services.ts:553`: "Each step is credited into the next, and you can stop after any of them."
  - items (`services.ts:554`):
    - `services.ts:555` Revenue engine audit: "One week. All six areas scored against evidence, with a ranked list of gaps." output: "Baseline and gaps"
    - `services.ts:556` 90-day plan: "The gaps turned into a plan with owners, deadlines and success measures, written so your team can run it with or without us." output: "Plan with owners"
    - `services.ts:557` Fractional RevOps: "Part-time revenue operations leadership on a monthly retainer. We run the cadence and build the systems alongside your team." output: "Engine running"
- extra (`services.ts:560`)
  - title `services.ts:561`: "Strategy and the build from one team"
  - intro `services.ts:562`: "Revenue operations sits between strategy and systems, and we work on both."
  - items (`services.ts:563`):
    - `services.ts:564` We start from the number: "The work begins with what revenue needs to be and works back to the process and the systems."
    - `services.ts:565` We build what we recommend: "The CRM design, integrations, automations and AI agents in the plan are built by us. Nothing gets handed to another supplier."
    - `services.ts:566` We don’t resell software: "So the plan includes a tool only where it pays for itself."
- audience (`services.ts:569`) title `services.ts:570`: "Signs the timing is right"
  - `services.ts:572` "You are hiring salespeople faster than you are documenting how they should sell"
  - `services.ts:573` "The person who owns reporting has another full-time job"
  - `services.ts:574` "Your CRM has been customised so often that nobody can explain how it works"
  - `services.ts:575` "You are raising money, or planning to, and need a forecast you can defend"
- faq (`services.ts:578`):
  - `services.ts:579` Q: "What does a revenue operations consultant do?" A: "We design and run the system that connects marketing, sales and customer success: the process, the data, the tools and the reporting. The aim is a revenue process other people can run without the founder in every deal."
  - `services.ts:580` Q: "What is fractional RevOps?" A: "A senior revenue operations lead working part-time in your business on a monthly retainer. It suits companies that need the expertise before they can justify a full-time hire."
  - `services.ts:581` Q: "How is revenue operations different from sales operations?" A: "Sales operations supports the sales team. Revenue operations covers the whole path to revenue, including marketing, sales, customer success and the data between them."
  - `services.ts:582` Q: "Do you work with HubSpot and Pipedrive?" A: "Yes. We are Pipedrive certified and build in HubSpot too. We can also work with the CRM your team already uses."
  - `services.ts:583` Q: "What does it cost?" A: "The revenue engine audit starts from R3,000. The 90-day plan and fractional support are scoped after the audit, and the audit fee is credited against them."
  - `services.ts:584` Q: "How quickly will we see results?" A: "The audit gives you a clear picture within a week. Quick fixes such as lead routing and reporting usually land in the first month of the plan; bigger structural changes take longer."
- closing (`services.ts:586`)
  - title `services.ts:587`: "Start with the revenue engine audit"
  - body `services.ts:588`: "One week, six areas scored, and a ranked list of what to fix first."

### 1.8 Page-written text on the services pages

`src/pages/services/index.astro`:
- `src/pages/services/index.astro:11` title "AI & Automation Services"
- `src/pages/services/index.astro:12` description "AI readiness assessments, AI agents, operational automation, system integration, secure AI, sales and marketing automation and revenue operations for South African businesses."
- `src/pages/services/index.astro:15` hero title "What we build, and what each one costs to start."
- `src/pages/services/index.astro:16` hero lede "Most businesses start with the assessment, because it tells you which of these is worth paying for. If you already know what needs automating, we can price the build straight away."
- `src/pages/services/index.astro:28` and `src/pages/services/index.astro:45` render "from" before each `price.from`; `src/pages/services/index.astro:29` renders the assessment `price.note`.
- `src/pages/services/index.astro:50` "Questions about scope, price or timing?" (link text "See pricing")
- `src/pages/services/index.astro:55` CtaBand title "Not sure which of these you need?"
- `src/pages/services/index.astro:56` CtaBand body "That's what the first call is for. Tell us where the time goes and we'll say which service fits, or whether you need one at all."

Home page capability blurbs (`src/pages/index.astro:27`, one per service; heading `src/pages/index.astro:148` "What we do"; intro `src/pages/index.astro:149` "Each service stands on its own. Most clients start with the assessment, because it shows which of the others is worth paying for."):
- `src/pages/index.astro:31` ai-readiness-assessment: "A short, fixed-fee survey of your processes, systems and data that ranks what’s worth automating and what to leave alone."
- `src/pages/index.astro:36` ai-agents: "Agents that read documents, answer customers and update your systems, with a person approving anything that matters."
- `src/pages/index.astro:41` operational-automation: "Approvals, invoices, onboarding and reporting that run on their own and stop for a person only when something is unusual."
- `src/pages/index.astro:46` system-data-integration: "Your CRM, accounting package and spreadsheets connected, so figures are typed once and every report agrees."
- `src/pages/index.astro:51` secure-ai-implementation: "Policies, tooling and controls that let your team use AI without sending client data where it shouldn’t go."
- `src/pages/index.astro:56` sales-marketing: "Every enquiry answered, assigned and followed up, and every quote chased until the prospect replies."
- `src/pages/index.astro:61` revenue-operations: "One pipeline from first enquiry to paid invoice, with a forecast your sales team trusts."

`src/pages/services/[slug].astro`: the only page-written strings are the labels "From" (`src/pages/services/[slug].astro:30`), "Book a discovery call" (`:65`, `:111`), "Frequently asked questions" (`:123`), "Other services" (`:132`) and "From {price}" with the unit appended when set (`:141`). It carries no offer facts of its own.

---

## 2. Prices

### 2.1 Plans on `src/pages/pricing.astro`

Count: **4** plans (`src/pages/pricing.astro:9` opens `plans`). Every card renders the word "from" before the price (`src/pages/pricing.astro:83`). Every card has a "Book a discovery call" button (`src/pages/pricing.astro:89`).

| # | name | price | unit | for | items | note | guarantee |
|---|---|---|---|---|---|---|---|
| 1 | `src/pages/pricing.astro:11` "AI Readiness Assessment" | `src/pages/pricing.astro:12` "R5,000" | `src/pages/pricing.astro:13` "" (empty) | `src/pages/pricing.astro:14` "For owners who suspect automation would save money and want to know where before they spend on it." | `src/pages/pricing.astro:15` "Workshops with the people who do the work"; "A Rand value and payback time for every opportunity"; "A roadmap ranked by return, in about a week"; "Credited in full against your first build" | none | Yes: `src/pages/pricing.astro:18` `guarantee: true`, rendered at `src/pages/pricing.astro:87` |
| 2 | `src/pages/pricing.astro:21` "Design, build and deploy" | `src/pages/pricing.astro:22` "R10,000" | `src/pages/pricing.astro:23` "" (empty) | `src/pages/pricing.astro:24` "For when you already know which process is costing you." | `src/pages/pricing.astro:25` "Scope, price and timeline fixed in writing before we start"; "Paid in stages as each part goes live"; "Measured against a baseline we take first" | none | No |
| 3 | `src/pages/pricing.astro:29` "Revenue engine audit" | `src/pages/pricing.astro:30` "R3,000" | `src/pages/pricing.astro:31` "" (empty) | `src/pages/pricing.astro:32` "For B2B sales teams who don’t trust their forecast." | `src/pages/pricing.astro:33` "A week reviewing six areas of how you win and keep revenue"; "Where deals stall and revenue leaks, ranked by size"; "Credited against the 90-day plan" | none | No |
| 4 | `src/pages/pricing.astro:37` "Fractional AI lead" | `src/pages/pricing.astro:38` "R2,000" | `src/pages/pricing.astro:39` "a month" | `src/pages/pricing.astro:40` "A senior AI lead for the hours you need each month." | `src/pages/pricing.astro:41` "Your AI roadmap and the rules for using AI safely"; "A monthly review of what each build returns"; "Build time every month"; "Monitoring and fixes for everything live"; "Changes when your business changes" | `src/pages/pricing.astro:42` "Support on its own, for monitoring and fixes on a live build, starts from R250 a month." | No |

Plan 1 also has a link "See the assessment" (`src/pages/pricing.astro:16`) and `featured: true` (`src/pages/pricing.astro:17`). Plan 2 link: "See services" (`src/pages/pricing.astro:26`). Plan 3 link: "See revenue operations" (`src/pages/pricing.astro:34`). Plan 4 has no link.

The guarantee line printed on plan 1 is `src/pages/pricing.astro:87`: "If we find fewer than five opportunities with a positive return, we refund the fee."

Notes under the plans:
- `src/pages/pricing.astro:95` "Prices exclude VAT, which is added where it applies. Software subscriptions are billed to you directly by the vendor."
- Pricing page hero: `src/pages/pricing.astro:71` title "Prices in Rand, fixed before any work starts."; `src/pages/pricing.astro:72` lede "The assessment starts at R5,000 and is credited in full against your first build. If you already know what you want automated, we can price the build straight away, from R10,000."; `src/pages/pricing.astro:74` note "The first call is free and takes 30 minutes."
- Pricing page description: `src/pages/pricing.astro:68` "Fixed prices in Rand, agreed before we start. AI Readiness Assessment from R5,000, builds from R10,000, revenue engine audit from R3,000 and a fractional AI lead from R2,000 a month."
- Pricing page calculator section: `src/pages/pricing.astro:102` "Set the price against what manual work costs you"; `src/pages/pricing.astro:103` "Put in your own numbers and compare the result with the prices above. The sums run in your browser." (The calculator component `RoiCalculator.astro` is not in the brief's list and was not read.)

### 2.2 Every Rand amount in the files above

| amount | what it is the price of (as the file says) | path:line |
|---|---|---|
| R5,000 | AI Readiness Assessment (plan price) | `src/pages/pricing.astro:12` |
| R5,000 | "The assessment starts at R5,000" | `src/pages/pricing.astro:72` |
| R5,000 | "AI Readiness Assessment from R5,000" (meta description) | `src/pages/pricing.astro:68` |
| R5,000 | service price `from` for AI Readiness Assessment | `services.ts:32` |
| R5,000 | "From R5,000, credited against your build." (description) | `services.ts:28` |
| R5,000 | "From R5,000" fact, label "fixed fee, agreed before we start" | `src/components/Lander.astro:25` |
| R5,000 | "From R5,000, as a fixed fee agreed before we start, excluding VAT where it applies." | `src/components/Lander.astro:45` |
| R5,000 | "for a fixed fee from R5,000" | `src/components/Lander.astro:60` |
| R5,000 | "from R5,000, or you don't pay" (meta description, AI audit page) | `src/pages/ai-audit-south-africa.astro:6` |
| R5,000 | "from R5,000, or you don't pay" (meta description, automation agency page) | `src/pages/automation-agency-south-africa.astro:6` |
| R10,000 | Design, build and deploy (plan price) | `src/pages/pricing.astro:22` |
| R10,000 | "we can price the build straight away, from R10,000" | `src/pages/pricing.astro:72` |
| R10,000 | "builds from R10,000" (meta description) | `src/pages/pricing.astro:68` |
| R10,000 | "Every build has a fixed scope and a fixed price, agreed in writing before we start, from R10,000." | `src/pages/pricing.astro:54` |
| R10,000 | AI Agents `price.from` | `services.ts:111` |
| R10,000 | Operational Automation `price.from` | `services.ts:195` |
| R10,000 | System & Data Integration `price.from` | `services.ts:277` |
| R10,000 | Secure AI Implementation `price.from` | `services.ts:361` |
| R10,000 | Sales & Marketing Automation `price.from` | `services.ts:435` |
| R3,000 | Revenue engine audit (plan price) | `src/pages/pricing.astro:30` |
| R3,000 | "revenue engine audit from R3,000" (meta description) | `src/pages/pricing.astro:68` |
| R3,000 | Revenue Operations `price.from` | `services.ts:509` |
| R3,000 | "a revenue engine audit from R3,000" (description) | `services.ts:505` |
| R3,000 | "The revenue engine audit starts from R3,000." (FAQ) | `services.ts:583` |
| R2,000 a month | Fractional AI lead (plan price and unit) | `src/pages/pricing.astro:38`, `src/pages/pricing.astro:39` |
| R2,000 a month | "a fractional AI lead from R2,000 a month" (meta description) | `src/pages/pricing.astro:68` |
| R2,000 a month | "It starts from R2,000 a month." (FAQ) | `src/pages/pricing.astro:61` |
| R250 a month | Support on its own, for monitoring and fixes on a live build | `src/pages/pricing.astro:42` |
| R250 a month | "If you only need a live build kept running, support starts from R250 a month." | `src/pages/pricing.astro:61` |
| R10 million | "POPIA fines of up to R10 million" (stated as a risk, not a price) | `services.ts:365` |
| R350 an hour | "Staff time is valued at R350 an hour" in the example roadmap (illustrative) | `src/data/roadmap.ts:3`, `src/data/roadmap.ts:19`, `src/data/roadmap.ts:38` |
| R10,000 a deal | "a deal at R10,000" in the example roadmap (illustrative) | `src/data/roadmap.ts:4`, `src/data/roadmap.ts:28`, `src/data/roadmap.ts:38` |

The example-roadmap file says (`src/data/roadmap.ts:1`): "The example assessment roadmap on the home page. The figures are illustrative and the chart says so; `working` shows how each value a year is reached." The row values are computed in code from `HOURLY = 350` and `DEAL = 10_000`, so no per-row Rand total is written as a literal in the file; the written formulas are `${h} hours × R${HOURLY} × 12 months` (`src/data/roadmap.ts:19`) and `2 deals × R${DEAL.toLocaleString('en-US')} × 12 months` (`src/data/roadmap.ts:28`). The paybacks written in the file are: "3 weeks" (`src/data/roadmap.ts:30`), "2 months" (`src/data/roadmap.ts:32`), "2 months" (`src/data/roadmap.ts:33`), "6 weeks" (`src/data/roadmap.ts:34`), "3 months" (`src/data/roadmap.ts:35`). Roadmap tasks and hours: `src/data/roadmap.ts:26` "Reply to every new enquiry within five minutes" / "2 more deals a month"; `src/data/roadmap.ts:32` "Capture supplier invoices straight into Xero" 30 hours; `src/data/roadmap.ts:33` "Onboard new clients, FICA checks included" 24 hours; `src/data/roadmap.ts:34` "Chase overdue invoices automatically" 16 hours; `src/data/roadmap.ts:35` "Build the Monday management report" 10 hours. The roadmap note: `src/data/roadmap.ts:38` "Illustrative figures. Staff time is valued at R350 an hour and a deal at R10,000. Your assessment uses your own numbers."

No Rand amount appears in `src/pages/index.astro`, `src/pages/company/about.astro`, `src/pages/contact.astro`, `src/components/CtaBand.astro`, `src/components/Footer.astro` or `src/config.ts`. The industries file `src/data/industries.ts` has no Rand amount either.

---

## 3. The guarantee

### 3.1 Every wording

1. `src/pages/pricing.astro:87` (printed on plan 1 only, bold): "If we find fewer than five opportunities with a positive return, we refund the fee."
2. `src/pages/pricing.astro:49` FAQ, Q: "How does the guarantee work?" A: "If the assessment does not identify at least five automation opportunities with a positive return, we refund the fee. An opportunity has a positive return when its measurable gain, such as time saved, less rework or faster cash collection, is greater than the cost of building and running it."
3. `services.ts:95` FAQ, Q: "How does the guarantee work?" A: "If the assessment finds fewer than five opportunities with a positive return, meaning the measurable gain outweighs the cost to build and run it, we refund your fee."
4. `src/components/CtaBand.astro:31`: "If the AI Readiness Assessment finds fewer than five automation opportunities that pay for themselves, we refund the fee." (Shown when `guarantee` is true, the default, `src/components/CtaBand.astro:8`/`:14`.)
5. `src/components/Lander.astro:60` (lander hero lede): "A costed roadmap in about a week, for a fixed fee from R5,000. If we can’t find at least five opportunities that pay for themselves, we refund the fee."
6. `src/components/Lander.astro:132`-`:133` ("The guarantee" box): heading "The guarantee"; text "If the audit doesn’t find at least five automation opportunities with a positive return, each with a documented ROI estimate, we refund the fee."
7. `src/components/Lander.astro:26` (facts list): value "Five or more", label "opportunities with a positive return, or your fee back".
8. `src/pages/ai-audit-south-africa.astro:6` (meta description): "A fixed-fee AI audit that shows South African businesses exactly where to invest. A costed roadmap in about a week, from R5,000, or you don't pay."
9. `src/pages/automation-agency-south-africa.astro:6` (meta description): "A fixed-fee automation audit that shows South African businesses exactly where to automate. A costed roadmap in about a week, from R5,000, or you don't pay."

Where the CtaBand guarantee line is switched off: `src/pages/index.astro:232` (`guarantee={false}`), `src/components/Lander.astro:143` (`guarantee={false}`). The CtaBand calls in `src/pages/pricing.astro:123`, `src/pages/company/about.astro:96`, `src/pages/services/index.astro:54` and `src/pages/services/[slug].astro:147` pass no `guarantee` prop, so they use the default (`true`). `src/components/Footer.astro` has no guarantee line.

Guarantee flag in data: `src/pages/pricing.astro:18` `guarantee: true` on plan 1 only.

### 3.2 Definition of a "positive return"

- `src/pages/pricing.astro:49`: "An opportunity has a positive return when its measurable gain, such as time saved, less rework or faster cash collection, is greater than the cost of building and running it."
- `services.ts:95`: "meaning the measurable gain outweighs the cost to build and run it"
- `src/components/Lander.astro:133` adds "each with a documented ROI estimate" and gives no definition.
- `src/components/CtaBand.astro:31` and `src/components/Lander.astro:60` use "pay for themselves" and give no definition.

No file states a refund deadline, a refund method or conditions on the claim. See section 10.

---

## 4. How an engagement runs

### 4.1 Home page, "How an engagement runs" (`src/pages/index.astro:75`)

- Heading `src/pages/index.astro:169` "How an engagement runs"; intro `src/pages/index.astro:170` "Each stage ends with something you can check before you commit to the next."
- `src/pages/index.astro:76` Survey: "We sit with the people who do the work and map where it waits, gets retyped or goes missing." output: "A map of the gaps"
- `src/pages/index.astro:77` Plan: "You get a ranked roadmap that says what to build first and why, with a fixed price for each build." output: "Roadmap and prices"
- `src/pages/index.astro:78` Build: "We build inside the tools you already use, and run it on real work before anyone relies on it." output: "Live and tested"
- `src/pages/index.astro:79` Run: "We monitor what’s live, fix what breaks, report what it saved, and look for the next route." output: "Reported monthly"

### 4.2 Home page, "Where the work goes" (`src/pages/index.astro:65`)

- Heading `src/pages/index.astro:159` "Where the work goes"; intro `src/pages/index.astro:160` "Each build takes one piece of work from where it starts to where it should end, through the tools you already have."
- Labels `src/pages/index.astro:65`: 'Starts as', 'Travels through', 'Arrives as'
- `src/pages/index.astro:67` New enquiry | Website form, WhatsApp, Pipedrive | A booked call with an owner
- `src/pages/index.astro:68` Supplier invoice | Inbox, approval by amount, Xero or Sage | Paid and reconciled
- `src/pages/index.astro:69` Signed offer | HR system, Microsoft 365, payroll | A new starter ready on day one
- `src/pages/index.astro:70` Customer question | WhatsApp or web chat, your own documents | Answered, or handed to a person
- `src/pages/index.astro:71` Month-end figures | CRM, accounting package, spreadsheets | One report everyone trusts
- `src/pages/index.astro:72` New client | Intake form, FICA checks, document store | Onboarded, with the file complete

### 4.3 About page, "From first call to a working build" (`src/pages/company/about.astro:20`)

- Heading `src/pages/company/about.astro:89` "From first call to a working build"; intro `src/pages/company/about.astro:90` "Work goes ahead only if the numbers say it will pay."
- These five steps have no `output` field.
- `src/pages/company/about.astro:21` Readiness assessment: "We review your processes and systems with the people who run them."
- `src/pages/company/about.astro:22` Choose the processes: "We pick the work with the clearest commercial return."
- `src/pages/company/about.astro:23` Fix the process: "We fix the workflow before we automate it, so a bad habit doesn’t just get faster."
- `src/pages/company/about.astro:24` Work out the return: "We estimate time saved, cost avoided and revenue gained before anything is built."
- `src/pages/company/about.astro:25` Build, test and launch: "We build, test, train your team and go live, then measure the result against the baseline."

### 4.4 Each service

Step lists are quoted in full, with their outputs, in section 1:
- ai-readiness-assessment: `services.ts:74`-`:82` (Assess, Prioritise, Build)
- ai-agents: `services.ts:153`-`:162` (Define, Build, Test, Launch)
- operational-automation: `services.ts:237`-`:246` (Map, Build, Test, Hand over)
- system-data-integration: `services.ts:319`-`:328` (Audit, Design, Build, Monitor)
- secure-ai-implementation: `services.ts:403`-`:412` (Assess, Set the rules, Implement, Maintain)
- sales-marketing: `services.ts:477`-`:486` (Map, Design, Build, Coach)
- revenue-operations: `services.ts:551`-`:559` (Revenue engine audit, 90-day plan, Fractional RevOps)

### 4.5 Contact page, the discovery call (`src/pages/contact.astro:26`)

- `src/pages/contact.astro:26` "The call has three parts, and you can stop after any of them."
- `src/pages/contact.astro:28` "You tell us where your business loses the most time and money."
- `src/pages/contact.astro:29` "We tell you whether automating it would pay, and roughly what it's worth."
- `src/pages/contact.astro:30` "If it would, we suggest the next step: an assessment or a fixed-price build."

### 4.6 Lander (`src/components/Lander.astro`)

The lander has no step list. It has a list of what the assessment delivers (`src/components/Lander.astro:35`), with heading `src/components/Lander.astro:97` "What you walk away with" and intro `src/components/Lander.astro:98` "A written report and roadmap your team can act on, whether or not we do the build. It takes about a week and the fee is fixed.":
- `src/components/Lander.astro:36` Prioritised roadmap: "what to automate first, and why"
- `src/components/Lander.astro:37` ROI estimates: "Rand and hours saved for each opportunity"
- `src/components/Lander.astro:38` Process bottlenecks: "where your business is losing time and money"
- `src/components/Lander.astro:39` Tech stack review: "what’s earning its keep and what isn’t"
- `src/components/Lander.astro:40` POPIA check: "the safeguards each proposed build needs"
- `src/components/Lander.astro:41` Implementation plan: "clear next steps, with a fixed price for each build"

Lander facts (`src/components/Lander.astro:23`):
- `src/components/Lander.astro:24` "About a week" / "from kick-off to roadmap"
- `src/components/Lander.astro:25` "From R5,000" / "fixed fee, agreed before we start"
- `src/components/Lander.astro:26` "Five or more" / "opportunities with a positive return, or your fee back"

Lander roadmap section: `src/components/Lander.astro:110` "Your roadmap, ranked by return"; `src/components/Lander.astro:111` "Every opportunity gets a value in Rand a year and a payback time, and the list is ranked so the fastest payback is built first. Hover over or tap a row to see the working." Example roadmap rows are in section 2.2. Lander calculator section: `src/components/Lander.astro:120` "What is manual work costing you?"; `src/components/Lander.astro:121` "Put in your own numbers. The audit replaces these estimates with measured figures from your business."

Lander benefits (`src/components/Lander.astro:29`):
- `src/components/Lander.astro:30` Know where to start: "The audit shows where ${thing} would save the most time and money, so your first build is the one that pays back fastest." (`thing` is "AI" on `src/pages/ai-audit-south-africa.astro:8` and "automation" on `src/pages/automation-agency-south-africa.astro:8`)
- `src/components/Lander.astro:31` Spend on what returns most: "Budget goes to the opportunities with the highest return, and each one comes with a measure you can check after launch."
- `src/components/Lander.astro:32` Avoid expensive mistakes: "You find out what to fix, what to buy and what to leave alone before you commit money to a tool or a build."
- Lander section head `src/components/Lander.astro:80` "Find out where the money is before you build"; intro is the `intro` prop: `src/pages/ai-audit-south-africa.astro:10` "AI projects tend to stall when the building starts before anyone knows where the value is. The audit does that work first."; `src/pages/automation-agency-south-africa.astro:10` "Automation projects tend to go wrong when the tool is chosen before the problem is understood. The audit starts with the problem."
- Lander hero side panel: `src/components/Lander.astro:68` "You’ll speak with our CTO."; `src/components/Lander.astro:69` "The call is free and takes 30 minutes. You’ll get a straight answer on whether an audit is worth doing for your business."
- Lander CtaBand: `src/components/Lander.astro:141` title "Talk it through with our CTO"; `src/components/Lander.astro:142` body "Thirty minutes, free. By the end you’ll know whether an ${thing} audit is worth doing for your business."

### 4.7 Industry approach steps (`src/data/industries.ts:23`)

The same three steps are used for every industry page (the `approach` function):
- `src/data/industries.ts:24` Audit and prioritise: body is the per-industry sentence passed in (see below); output: "Opportunities ranked"
- `src/data/industries.ts:25` Build and launch: "We build in short cycles. A single workflow can be live within one to two weeks, and it is checked for accuracy from the first day." output: "Workflows live"
- `src/data/industries.ts:26` Monitor and extend: "Each automation is tracked against the measure we agreed, and we tune it or add to it as your needs and the rules change." output: "Measured monthly"

First-step sentences: `src/data/industries.ts:76` (cyber) "We look at ticket and alert volumes, onboarding effort, audit preparation and renewal tracking to find where engineering time is going."; `src/data/industries.ts:130` (financial) "We look at onboarding effort, review backlogs, re-keying between systems and reporting time to find the highest-return opportunities."; `src/data/industries.ts:177` (legal) "We look at intake, document work, time capture and billing to find where fee-earner time is being lost."; `src/data/industries.ts:225` (recruitment) "We look at screening effort, scheduling delays, candidate drop-off and placement admin to find the biggest wins."

---

## 5. Commitments and policies

### 5.1 Who owns what is built

- `src/pages/index.astro:88` title "You own everything we build"; `src/pages/index.astro:89` "We build in accounts that belong to you and document each build, so another developer could take it over."
- `src/pages/pricing.astro:56` Q: "Who owns what you build?" A: "You do. We build in accounts that belong to you and document everything, so another developer could take it over."
- `services.ts:96` "No. The report is yours, and each scope in it is written so any competent builder can price it."
- `services.ts:242` "Workflows built in your accounts, connected to the tools you already use."
- `services.ts:244` "Training, a written playbook and support while your team settles in."
- `services.ts:556` "written so your team can run it with or without us."
- `services.ts:565` "The CRM design, integrations, automations and AI agents in the plan are built by us. Nothing gets handed to another supplier."
- `services.ts:66`/`:70` "A written report your team can act on, whether or not we do the build." / "Enough detail to get a fixed price, from us or anyone else."
- `src/components/Lander.astro:98` "A written report and roadmap your team can act on, whether or not we do the build."
- `src/components/Lander.astro:48` Q: "Do you build it too?" A: "Yes, if you want us to. Each build in the roadmap is scoped well enough that you could get it priced by us or by anyone else."

### 5.2 How a build is priced and paid for

- `src/pages/index.astro:96` title "A fixed price before work starts"; `src/pages/index.astro:97` "Scope, price and timeline are agreed in writing before any work begins, and you pay in stages as each part goes live."
- `src/pages/pricing.astro:54` Q: "How is a build priced and paid for?" A: "Every build has a fixed scope and a fixed price, agreed in writing before we start, from R10,000. The price depends on the processes involved and the systems we connect. You pay in stages tied to delivery milestones."
- `src/pages/pricing.astro:25` "Scope, price and timeline fixed in writing before we start"; "Paid in stages as each part goes live"; "Measured against a baseline we take first"
- `services.ts:195` "Fixed-price builds, paid in milestones."
- `services.ts:111`, `services.ts:277`, `services.ts:361`, `services.ts:435` "Fixed-price builds, scoped before we start."
- `services.ts:239` "Scope and price are fixed before we start, and every workflow is tested on your real work before anyone relies on it."
- `services.ts:79` "Opportunities ranked by return, with a recommended order of work and a price for each build."
- `src/pages/pricing.astro:50` A: "...If you go ahead, we agree the scope, price and success measure for the build before any work starts." (full pair in section 8)
- Credit of the assessment fee: `services.ts:32` "Fixed fee, credited in full against your first build."; `services.ts:76` "The fee is credited against your first build with us."; `services.ts:80` "If you go ahead, the full assessment fee comes off your first build."; `src/pages/pricing.astro:15` "Credited in full against your first build"; `src/pages/pricing.astro:48` "Its fee is credited against any build we deliver for you."; `src/components/Lander.astro:45` "The fee is credited in full against your first build with us."
- Revenue engine audit credit: `services.ts:509`, `services.ts:553`, `services.ts:583`, `src/pages/pricing.astro:33` (quoted in sections 1 and 2).
- Ongoing work: `src/pages/pricing.astro:62` "Ongoing work is bought as a monthly bank of hours, paid in advance, and you can stop at the end of any month."; `services.ts:557` "Part-time revenue operations leadership on a monthly retainer."

### 5.3 Who pays for software subscriptions

- `src/pages/pricing.astro:55` A: "Not usually. We work with what you already have and only suggest a new tool when what you have can’t do the job. Where a tool has a subscription, the vendor bills you for it directly, in your name."
- `src/pages/pricing.astro:95` "Software subscriptions are billed to you directly by the vendor."
- Related: `src/pages/index.astro:140` "We have no software of our own to sell."; `src/pages/company/about.astro:63` "We have no software of our own to sell, so what we recommend is whatever fits your business, and that’s usually the tools you already pay for."; `services.ts:566` "We don’t resell software" / "So the plan includes a tool only where it pays for itself."

### 5.4 VAT

- `src/pages/pricing.astro:58` Q: "Do your prices include VAT?" A: "Prices on this page exclude VAT, which is added where it applies."
- `src/pages/pricing.astro:95` "Prices exclude VAT, which is added where it applies."
- `src/components/Lander.astro:45` "From R5,000, as a fixed fee agreed before we start, excluding VAT where it applies."
- `src/config.ts:10` `vatNumber: null as string | null`

### 5.5 Where the work is done

- `src/pages/pricing.astro:51` Q: "Where do you work?" A: "Anywhere in South Africa. Most of the work is done remotely, and workshops can be run on site by arrangement."
- Where data goes: `services.ts:336` "We list which services process data outside South Africa, so you can decide whether that’s acceptable."; `services.ts:60` "which tools send it outside South Africa".
- `src/pages/company/about.astro:34` "We’re a South African consultancy"

### 5.6 How long the assessment takes

- `services.ts:30` "In about a week we find where..." (lede, quoted in 1.1); `services.ts:93` "Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope."
- `src/pages/pricing.astro:15` "A roadmap ranked by return, in about a week"
- `src/components/Lander.astro:24` "About a week" / "from kick-off to roadmap"; `src/components/Lander.astro:47` "About a week from kick-off to the written roadmap."; `src/components/Lander.astro:60` "A costed roadmap in about a week"; `src/components/Lander.astro:98` "It takes about a week and the fee is fixed."
- Revenue engine audit: `services.ts:555` "One week."; `services.ts:584` "The audit gives you a clear picture within a week."; `src/pages/pricing.astro:33` "A week reviewing six areas of how you win and keep revenue"; `services.ts:588` "One week, six areas scored, and a ranked list of what to fix first."
- Build time per workflow (industry pages): `src/data/industries.ts:25` "A single workflow can be live within one to two weeks, and it is checked for accuracy from the first day."
- Other timings: `services.ts:584` "Quick fixes such as lead routing and reporting usually land in the first month of the plan; bigger structural changes take longer."

### 5.7 Support and ongoing work

- `src/pages/index.astro:79` Run: "We monitor what’s live, fix what breaks, report what it saved, and look for the next route." output: "Reported monthly"
- `src/pages/company/about.astro:17` "We stay after launch" / "We build, test, train your team and go live, then keep it running and report what it saves."
- `src/pages/pricing.astro:41` Fractional AI lead items (quoted in 2.1); `src/pages/pricing.astro:42` "Support on its own, for monitoring and fixes on a live build, starts from R250 a month."
- `src/pages/pricing.astro:61` Q: "What does the fractional AI lead include?" A: "A senior lead who owns your AI roadmap and governance, a monthly review, build time each month, and support for everything we have built: monitoring, fixes, exception handling and changes. It starts from R2,000 a month. If you only need a live build kept running, support starts from R250 a month."
- `src/pages/pricing.astro:62` Q: "Is there a minimum term?" A: "No. Ongoing work is bought as a monthly bank of hours, paid in advance, and you can stop at the end of any month."
- `services.ts:244` "Training, a written playbook and support while your team settles in."; `services.ts:326` "Health checks and alerts to a named person, so a failure is caught the same day."; `services.ts:410`/`:395` "Regular reviews of quality, incidents and new uses." / "We set a baseline for each of these and review them with you every quarter."; `services.ts:484` "Train the team and review how it’s being used after the first month."; `services.ts:557` "We run the cadence and build the systems alongside your team."
- `src/data/industries.ts:26` "Each automation is tracked against the measure we agreed, and we tune it or add to it as your needs and the rules change."
- No support hours, response targets or service levels are stated anywhere in the files read.

### 5.7a First call

- `src/pages/index.astro:119` "The first call is free and it’s with our CTO."
- `src/pages/pricing.astro:74` "The first call is free and takes 30 minutes."
- `src/pages/contact.astro:18` "The first call is free, takes 30 minutes and is with our CTO. Bring the process that costs your business the most and we'll tell you what automating it could be worth."
- `src/components/CtaBand.astro:13` default body "The first call is free and it’s with our CTO. You’ll hear where we’d start, and whether automation is worth it for a business your size."
- `src/pages/company/about.astro:98` CtaBand body "It shows where AI and automation would earn the most in your business, with a cost and a return for each opportunity. It starts with a free call."
- `src/pages/company/about.astro:64` "Your discovery call is with our CTO, who stays on the work through to go-live."
- `src/pages/index.astro:85` "Your first call is with our CTO, who stays on the work until it’s live. There’s no sales team in between."

### 5.8 Reply times

- `src/pages/contact.astro:38` "We reply within 24 hours." (under "Or email us")
- Not about Pathfinder's own replies but written in the offer: `services.ts:433` "Every enquiry gets a reply within minutes and every quote is followed up on schedule" (sales-marketing lede); `services.ts:449` "Every enquiry answered and routed within minutes"; `src/data/roadmap.ts:26` "Reply to every new enquiry within five minutes" (example roadmap row).

### 5.9 NDAs

No statement about NDAs, non-disclosure agreements or signing confidentiality terms was found in the files read. The only "confidential" hit is `src/data/industries.ts:150` "Privilege and confidentiality come first. Matter data stays in systems you control, and every legal judgement stays with an attorney." (legal-services industry page, about the client's matter data).

### 5.10 Data protection and POPIA

- `src/pages/index.astro:92` title "Data rules before the build"; `src/pages/index.astro:93` "Before we build, we agree which personal information each automation may touch and who signs it off, in line with POPIA."
- `src/pages/company/about.astro:82` "Data rules come first. Before we build, we agree which personal information each automation may touch and who signs it off, in line with POPIA."
- `services.ts:60` POPIA and security review (quoted in 1.1); `services.ts:107` "within POPIA" (ai-agents description); `services.ts:170` "Personal information is masked or left out wherever the task allows, in line with POPIA."
- `services.ts:331` "Integrations move personal information, so they are built with POPIA’s security safeguards in mind."; `services.ts:333`-`:336` Least access, Encryption, Audit logs, Data location (quoted in 1.4).
- `services.ts:359` "...so they can keep using it within POPIA."; `services.ts:365` "...POPIA fines of up to R10 million."; `services.ts:385`-`:390` (quoted in 1.5); `services.ts:405` "Sized for a growing business, with as little paperwork as POPIA allows."
- `services.ts:462` "...with consent and opt-outs handled."
- `src/components/Lander.astro:40` "POPIA check" / "the safeguards each proposed build needs"
- Industry pages: `src/data/industries.ts:45` "POPIA breach-notification duties for the client data you hold"; `src/data/industries.ts:87` "FICA due diligence, FAIS record-keeping and POPIA all add steps to every client interaction..."; `src/data/industries.ts:193` "Candidate data held under POPIA in too many places"; `src/data/industries.ts:218` "Candidate data retention managed under POPIA"; `src/data/industries.ts:150` (quoted in 5.9).
- `src/pages/contact.astro:55` "We use these details only to reply to you, as set out in our privacy notice." (full sentence in section 9)
- `src/config.ts:12` `informationOfficer: null as string | null`
- The privacy page (`src/pages/privacy.astro`) is outside the brief's list and was not read.

### 5.11 Human approval of what an AI does

- `services.ts:107` "with a person approving anything that matters"; `services.ts:110` "a person approves anything that matters"; `services.ts:133` "follows your approval rules"; `services.ts:135` "hand over to a person with the conversation attached"; `services.ts:125` "Handles varied inputs and asks when it’s unsure"; `services.ts:160` "Go live with monitoring, logging and a person in the loop for anything consequential."; `services.ts:168` Human approval: "Payments, refunds, legal or HR decisions and anything that can’t be undone wait for a person."; `services.ts:136` "send them for checking"; `services.ts:360` "add human checks where they matter".
- `services.ts:376` "Outputs tested and checked before they reach customers"; `services.ts:390` Human oversight: "Approval steps, review samples and escalation paths, so people stay responsible for decisions that matter."; `services.ts:400` "How many consequential AI actions had a human check."; `services.ts:408` "Write the policy, assign roles and decide which uses need approval."
- `src/pages/index.astro:36` "Agents that read documents, answer customers and update your systems, with a person approving anything that matters."; `src/pages/index.astro:41` "stop for a person only when something is unusual"
- Industry pages: `src/data/industries.ts:49` "Every automation is logged and permissioned, and anything that changes a client environment waits for an engineer to approve it."; `src/data/industries.ts:74` "Least privilege, full logs and nothing irreversible without an engineer’s approval: the same controls you would expect in a client’s environment."; `src/data/industries.ts:103` "AI-assisted completeness checks, verified by a person"; `src/data/industries.ts:98` "In a regulated business every automated step has to leave a record and stay inside the permissions you set. We build it expecting it to be inspected."; `src/data/industries.ts:113` "Send exceptions to a person and let the rest flow through"; `src/data/industries.ts:150` "...every legal judgement stays with an attorney."; `src/data/industries.ts:175` "Anything that reaches a client or another party is approved by an attorney first."; `src/data/industries.ts:198` "Your consultants make every hiring decision."; `src/data/industries.ts:223` "Hiring decisions affect people’s lives, so they stay with your consultants. Matching scores are suggestions a consultant reviews, and software never rejects a candidate on its own."
- Data agreement before build: see 5.10 (`src/pages/index.astro:93`).

### 5.12 How many clients are taken on

- `src/pages/company/about.astro:64` "We take on a limited number of new clients each month so that the people who scope a project also have the time to build it."
- No number is given in any file read.

### 5.13 Other commitments written in the files

- `src/pages/pricing.astro:57` Q: "How do you measure success?" A: "Against measures agreed before the build, such as hours saved, error rates, cycle times or response times. We take a baseline first so the change can be checked."
- `src/pages/index.astro:84` "One team from first call to go-live"; `src/pages/index.astro:85` (quoted in 5.7a).
- `src/pages/company/about.astro:14` "The return comes first": "We estimate what each piece of work will return before we build it, and only recommend the ones that pay for themselves."; `src/pages/company/about.astro:15` "Designed around your business": "Every plan starts from how your business makes money and how your team actually works."; `src/pages/company/about.astro:16`, `:17` (quoted in section 6).
- About page title block: `src/pages/company/about.astro:72` "What you can hold us to".

---

## 6. The company

Company statements (page-written and data):

- `src/config.ts:4` name: 'Pathfinder Technologies'; `src/config.ts:5` legalName: 'Pathfinder Technologies'
- `src/pages/index.astro:103` "Pathfinder Technologies designs, builds and runs AI agents, automation and system integrations for South African businesses, inside the software you already use." (also `src/pages/index.astro:112`-`:113` hero lede, same sentence split across two lines)
- `src/pages/index.astro:110` hero h1 "The shortest route from manual work to working systems."
- `src/components/Footer.astro:40` "AI agents, automation and integrations for South African businesses."
- `src/pages/company/about.astro:30` description "Pathfinder Technologies is a South African AI and automation consultancy. We find where automation will save the most time and money, then design, build and support it."
- `src/pages/company/about.astro:33` title "The people who scope your project are the ones who build it."
- `src/pages/company/about.astro:34` lede "We’re a South African consultancy that finds where AI and automation will save a business time and money, works out what each change will return, and then builds it."
- `src/pages/company/about.astro:46` "Plenty of businesses pay for software that never earns its cost, while their staff re-key the same figures into three systems and chase approvals by email."
- `src/pages/company/about.astro:47` "AI and automation are good at exactly that kind of repetitive work. Taking it off people’s desks gives them time for the judgement calls they were hired to make."
- `src/pages/company/about.astro:48` "We started Pathfinder Technologies to do this work properly. We find the processes worth automating, put a Rand figure on each one, then build and run the ones that pay."
- `src/pages/company/about.astro:50` "Where automation projects usually go wrong"; `src/pages/company/about.astro:8`-`:10` "Tools bought before anyone decided how they’d be used"; "AI added on top of a process that was already broken"; "Pilots that never make it into daily work"
- `src/pages/company/about.astro:60` "Advice and the build, from the same people"
- `src/pages/company/about.astro:63` "We have no software of our own to sell, so what we recommend is whatever fits your business, and that’s usually the tools you already pay for."
- `src/pages/company/about.astro:64` "Your discovery call is with our CTO, who stays on the work through to go-live. We take on a limited number of new clients each month so that the people who scope a project also have the time to build it."
- `src/pages/company/about.astro:15`-`:17`: "Designed around your business" ("Every plan starts from how your business makes money and how your team actually works."); "Certified where it counts": "Make, Airtable and Pipedrive certified, and we write Python, C# or SQL when a no-code tool isn’t the right fit."; "We stay after launch": "We build, test, train your team and go live, then keep it running and report what it saves."
- `src/pages/index.astro:140` "Certified in Make, Airtable and Pipedrive. We have no software of our own to sell."
- `src/pages/index.astro:84`-`:85` "One team from first call to go-live" / "Your first call is with our CTO, who stays on the work until it’s live. There’s no sales team in between."
- `src/pages/index.astro:126`-`:128` "Most businesses already own the software they need. The work still stalls between the tools: an enquiry waits to be typed into the CRM, an invoice waits to be captured in Xero, a report waits for someone to build it on Monday. We map those gaps and build the routes across them."
- `services.ts:582` "Yes. We are Pipedrive certified and build in HubSpot too. We can also work with the CRM your team already uses."
- `src/components/Lander.astro:68` "You’ll speak with our CTO."
- `src/pages/pricing.astro:61` "A senior lead who owns your AI roadmap and governance..." (quoted in 5.7)
- `services.ts:565`, `services.ts:566` (quoted in 1.7)
- `src/pages/company/about.astro:98` CtaBand: title "Start with the assessment".

Tools and platforms named (home page stack, `src/pages/index.astro:17`-`:25`; heading `src/pages/index.astro:131` "Built on the tools you already run"):
- `src/pages/index.astro:18` Automation: Make, n8n, Zapier
- `src/pages/index.astro:19` Data: Airtable, SQL
- `src/pages/index.astro:20` CRM and sales: Pipedrive, HubSpot
- `src/pages/index.astro:21` Finance: Xero, Sage
- `src/pages/index.astro:22` Workplace: Microsoft 365, Google Workspace, Slack
- `src/pages/index.astro:23` Messaging: WhatsApp Business
- `src/pages/index.astro:24` Code: Python, C#

Other tools named in the service data: Xero or Sage (`services.ts:221`); Make, n8n or Zapier, "or in custom code where volume calls for it" (`services.ts:303`); Pipedrive or HubSpot (`services.ts:433`, `:461`, `:430`); WhatsApp (`services.ts:126`, `:135`, `:223`, `:459`, `:462`); email, web chat (`services.ts:135`). The cyber industry page names PSA, CRM and documentation tools (`src/data/industries.ts:59`).

Certifications named: Make, Airtable, Pipedrive (`src/pages/index.astro:140`, `src/pages/company/about.astro:16`); Pipedrive (`services.ts:582`). Programming languages named: Python, C# or SQL (`src/pages/company/about.astro:16`); Python, C# and SQL in the stack list (`src/pages/index.astro:19`, `:24`).

The CTO is named only as "our CTO"; no person's name, qualification or history appears in the files read. Careers page (`src/pages/company/careers.astro`) is outside the brief's list and was not read.

Footer legal facts: `src/components/Footer.astro:29`-`:33` builds "Reg. no. ...", "VAT no. ..." and the address only when set; all three are `null` in `src/config.ts:9`-`:11`, so none shows. Footer line `src/components/Footer.astro:55`: "© {year} {site.legalName}" plus those facts when present.

---

## 7. Who it is for

### 7.1 Audience lists (each is quoted in full in section 1)

- ai-readiness-assessment, title "Who it’s for": `services.ts:84`-`:89`
- ai-agents, "Who it’s for": `services.ts:174`-`:179`
- operational-automation, "Who it’s for": `services.ts:256`-`:261`
- system-data-integration, "Who it’s for": `services.ts:340`-`:345`
- secure-ai-implementation, "Who it’s for": `services.ts:414`-`:419`
- sales-marketing, "Who it’s for": `services.ts:488`-`:493`
- revenue-operations, "Signs the timing is right": `services.ts:570`-`:575`

### 7.2 Other statements about who the offer is for

- `src/pages/pricing.astro:14` "For owners who suspect automation would save money and want to know where before they spend on it."
- `src/pages/pricing.astro:24` "For when you already know which process is costing you."
- `src/pages/pricing.astro:32` "For B2B sales teams who don’t trust their forecast."
- `src/pages/pricing.astro:40` "A senior AI lead for the hours you need each month."
- `src/pages/pricing.astro:48` A: "No. If you already know which process you want automated, we can scope and price the build straight away. The assessment is for teams that know automation could help but need to know where to start..." (full pair in section 8)
- `src/pages/index.astro:149` "Each service stands on its own. Most clients start with the assessment, because it shows which of the others is worth paying for."
- `src/pages/index.astro:196` "Another industry? Most of what we automate turns up in every sector."
- `src/components/Lander.astro:65` "For South African businesses in professional services, financial services, legal, recruitment, technology, property and manufacturing."
- `src/components/Lander.astro:49` Q: "Which industries do you work with?" A: "Any business with repetitive work that’s growing faster than its team. Our <a href="/use-cases">industry pages</a> cover technology, financial services, legal and recruitment."
- `src/components/Lander.astro:46` Q: "What if we’re not ready?" A: "Then the audit will say so, and tell you what to fix first. You don’t have to go any further with us."
- `src/pages/company/about.astro:34` "a South African consultancy"; `src/pages/pricing.astro:51` "Anywhere in South Africa."
- `services.ts:507` (RevOps lede) "You have a sales team, a CRM and a growth target."; `services.ts:505` "for growing B2B businesses"

### 7.3 Sentences that say who the service is not for

None found. No file read contains a sentence stating a type of client the service is not for (searched `src` for "not for", "isn't for", "isn’t for"). Nearest lines, quoted without comment, in case they are wanted:
- `services.ts:184` "We’ll tell you whether an AI agent, a simpler automation or neither is the right answer."
- `services.ts:100` "We’ll tell you whether an assessment is worth it for you, or whether you already know enough to go straight to a build."
- `src/components/Lander.astro:69` "You’ll get a straight answer on whether an audit is worth doing for your business."
- `src/pages/services/index.astro:56` "...or whether you need one at all."
- `src/pages/pricing.astro:125` "...and whether an assessment or a straight build is the better first step."

### 7.4 Industries

Source: `src/data/industries.ts` (`industryList`, `src/data/industries.ts:29`). Count: **4**. Cards on the home page and footer come from `src/data/nav.ts` (`industries`, `src/data/nav.ts:41`), whose blurbs are also quoted. Home heading: `src/pages/index.astro:179` "What automation looks like in your industry".

**Cyber Security & Technology** (`src/data/industries.ts:31` slug `cybersecurity-automation`)
- title `src/data/industries.ts:32`: "Cyber Security & Technology"
- description `src/data/industries.ts:33`: "Automation and AI for South African MSPs, MSSPs, cyber security firms and tech companies: ticket triage, client onboarding, alert handling, compliance evidence and renewals."
- h1 `src/data/industries.ts:35`: "AI and automation for cyber security and technology firms"
- lede `src/data/industries.ts:36`: "Handle more clients per engineer, so growth doesn’t have to wait for the next hire."
- nav blurb `src/data/nav.ts:45`: "Grow your client base without growing your support desk."
- workflows `src/data/industries.ts:72`: "Alert enrichment and routing"; "Ticket classification and first-response drafting"; "New client set-up across PSA, CRM and documentation"; "Continuous compliance evidence collection"; "Licence reconciliation against billing"; "Monthly client reports"; "Quote-to-contract automation"

**Financial Services** (`src/data/industries.ts:79` slug `financial-services`)
- title `src/data/industries.ts:80`: "Financial Services"
- description `src/data/industries.ts:81`: "Automation and AI for South African financial advisers, wealth managers, brokers and finance teams: FICA onboarding, document collection, client reviews, approvals and reporting."
- h1 `src/data/industries.ts:83`: "AI and automation for financial services firms"
- lede `src/data/industries.ts:84`: "Onboard clients faster, spend less staff time on paperwork, and keep every record ready for inspection."
- nav blurb `src/data/nav.ts:50`: "Onboard clients faster, with FICA done right every time."
- workflows `src/data/industries.ts:116`: "FICA document collection and tracking"; "Client onboarding across CRM and platforms"; "Annual review scheduling and pack preparation"; "Application data extraction"; "Approval routing by value"; "Commission and fee reconciliation"; "Board and management reporting packs"; "Client milestone notifications"
- context `src/data/industries.ts:87`: "Financial advisers, wealth managers, insurance brokers and lenders work under close regulatory scrutiny. FICA due diligence, FAIS record-keeping and POPIA all add steps to every client interaction. Automation can take on the routine parts of that work and keep a complete record of who did what."
- focus `src/data/industries.ts:119`: title "A shorter month-end for finance teams"; intro "Finance teams lose days each month to work that follows the same rules every time. These are the three areas we automate first."; Approvals (`src/data/industries.ts:123`) "Route invoices and expenses by threshold, match invoices to purchase orders, check them against policy and flag duplicates before they reach the ledger."; Reconciliation (`src/data/industries.ts:124`) "Reconcile bank feeds in Xero or Sage, match transactions across systems and surface exceptions as they happen instead of at month-end."; Reporting (`src/data/industries.ts:125`) "Management packs produced on schedule, live dashboards and alerts on variances, so leadership works from this week’s figures."; outro (`src/data/industries.ts:127`) "Each workflow keeps a full audit trail."

**Legal Services** (`src/data/industries.ts:133` slug `legal-services`)
- title `src/data/industries.ts:134`: "Legal Services"
- description `src/data/industries.ts:135`: "Automation and AI for South African law firms and legal teams: matter intake, conflict checks, FICA, document assembly, billing and client updates."
- h1 `src/data/industries.ts:137`: "AI and automation for law firms"
- lede `src/data/industries.ts:138`: "More billable hours per fee earner, quicker intake, and invoices that go out on time."
- nav blurb `src/data/nav.ts:55`: "More billable hours, less time on intake and admin."
- workflows `src/data/industries.ts:173`: "Matter intake and conflict search"; "FICA collection for new clients"; "Engagement letter generation"; "Precedent-based first drafts"; "Time capture prompts"; "Debtor follow-up sequences"

**Recruitment** (`src/data/industries.ts:180` slug `recruitment`)
- title `src/data/industries.ts:181`: "Recruitment"
- description `src/data/industries.ts:182`: "Automation and AI for South African recruitment agencies and HR teams: CV screening, interview scheduling, candidate updates on WhatsApp, compliance and placements."
- h1 `src/data/industries.ts:184`: "AI and automation for recruitment"
- lede `src/data/industries.ts:185`: "More placements per consultant, and candidates who hear from you at every stage."
- nav blurb `src/data/nav.ts:60`: "Place candidates faster, with less admin per placement."
- workflows `src/data/industries.ts:221`: "CV parsing and candidate record creation"; "Shortlist matching for consultant review"; "Interview booking and reminders"; "Candidate status updates on WhatsApp"; "Duplicate candidate clean-up"; "Offer and contract generation"; "Placement invoicing"

The per-industry `approachTitle`/`approachIntro` lines are quoted in 5.11 where they concern human approval: cyber `src/data/industries.ts:73`-`:74`, financial `:117`-`:118`, legal `:174`-`:175`, recruitment `:222`-`:223`.

---

## 8. Questions and answers

FAQ pairs in `services.ts` are all quoted in section 1 (`services.ts:93`-`:96` and `:579`-`:584`; ten pairs). The guarantee pair at `src/pages/pricing.astro:49` is quoted in section 3. The pairs below are the rest.

Count: **16** (10 on `src/pages/pricing.astro`, 6 in `src/components/Lander.astro`).

### 8.1 Pricing page (`src/pages/pricing.astro:46`)

Page heading `src/pages/pricing.astro:112` "Frequently asked questions"; `src/pages/pricing.astro:113` "Anything not covered here, ask on the call." Group titles: "Getting started" (`src/pages/pricing.astro:116`), "Builds" (`src/pages/pricing.astro:117`), "Ongoing" (`src/pages/pricing.astro:118`).

Getting started (`src/pages/pricing.astro:47`)
1. `src/pages/pricing.astro:48` Q: "Do we need an assessment before a build?" A: "No. If you already know which process you want automated, we can scope and price the build straight away. The assessment is for teams that know automation could help but need to know where to start. Its fee is credited against any build we deliver for you."
2. (guarantee pair at `src/pages/pricing.astro:49`, quoted in section 3)
3. `src/pages/pricing.astro:50` Q: "What happens after the assessment?" A: "You get a ranked list of opportunities and a recommended roadmap. If you go ahead, we agree the scope, price and success measure for the build before any work starts."
4. `src/pages/pricing.astro:51` Q: "Where do you work?" A: "Anywhere in South Africa. Most of the work is done remotely, and workshops can be run on site by arrangement."

Builds (`src/pages/pricing.astro:53`)
5. `src/pages/pricing.astro:54` Q: "How is a build priced and paid for?" A: "Every build has a fixed scope and a fixed price, agreed in writing before we start, from R10,000. The price depends on the processes involved and the systems we connect. You pay in stages tied to delivery milestones."
6. `src/pages/pricing.astro:55` Q: "Do we need particular software?" A: "Not usually. We work with what you already have and only suggest a new tool when what you have can’t do the job. Where a tool has a subscription, the vendor bills you for it directly, in your name."
7. `src/pages/pricing.astro:56` Q: "Who owns what you build?" A: "You do. We build in accounts that belong to you and document everything, so another developer could take it over."
8. `src/pages/pricing.astro:57` Q: "How do you measure success?" A: "Against measures agreed before the build, such as hours saved, error rates, cycle times or response times. We take a baseline first so the change can be checked."
9. `src/pages/pricing.astro:58` Q: "Do your prices include VAT?" A: "Prices on this page exclude VAT, which is added where it applies."

Ongoing (`src/pages/pricing.astro:60`)
10. `src/pages/pricing.astro:61` Q: "What does the fractional AI lead include?" A: "A senior lead who owns your AI roadmap and governance, a monthly review, build time each month, and support for everything we have built: monitoring, fixes, exception handling and changes. It starts from R2,000 a month. If you only need a live build kept running, support starts from R250 a month."
11. `src/pages/pricing.astro:62` Q: "Is there a minimum term?" A: "No. Ongoing work is bought as a monthly bank of hours, paid in advance, and you can stop at the end of any month."

(That is 11 pairs on the page; pair 2 is the guarantee pair counted in section 3, so 10 are listed in this section.)

### 8.2 Lander FAQ (`src/components/Lander.astro:44`)

Heading `src/components/Lander.astro:130` "Questions before you book".
1. `src/components/Lander.astro:45` Q: "How much does it cost?" A: "From R5,000, as a fixed fee agreed before we start, excluding VAT where it applies. The fee is credited in full against your first build with us."
2. `src/components/Lander.astro:46` Q: "What if we’re not ready?" A: "Then the audit will say so, and tell you what to fix first. You don’t have to go any further with us."
3. `src/components/Lander.astro:47` Q: "How long does it take?" A: "About a week from kick-off to the written roadmap."
4. `src/components/Lander.astro:48` Q: "Do you build it too?" A: "Yes, if you want us to. Each build in the roadmap is scoped well enough that you could get it priced by us or by anyone else."
5. `src/components/Lander.astro:49` Q: "Which industries do you work with?" A: "Any business with repetitive work that’s growing faster than its team. Our <a href="/use-cases">industry pages</a> cover technology, financial services, legal and recruitment."
6. `src/components/Lander.astro:50` Q: "What’s the first step?" A: "Book a free 30-minute discovery call with our CTO."

No other FAQ pairs exist in the files in the brief (home, about, contact, `services/index.astro`, `[slug].astro`, `CtaBand.astro`, `Footer.astro`, `config.ts`).

---

## 9. Contact

### 9.1 `src/config.ts`

Comment `src/config.ts:1`-`:2`: "Business details used across the site. Values set to null are not known yet: the footer hides them and the legal pages show a visible placeholder instead."

| key | value as it stands | status | path:line |
|---|---|---|---|
| name | 'Pathfinder Technologies' | value | `src/config.ts:4` |
| legalName | 'Pathfinder Technologies' | value | `src/config.ts:5` |
| url | 'https://pathfinder-technologies.io' | value | `src/config.ts:6` |
| email | 'hello@pathfinder-technologies.io' | value | `src/config.ts:7` |
| phone | null as string \| null | PLACEHOLDER (the file's comment at `src/config.ts:1`-`:2` says null means not known yet) | `src/config.ts:8` |
| registrationNumber | null as string \| null | PLACEHOLDER (same comment) | `src/config.ts:9` |
| vatNumber | null as string \| null | PLACEHOLDER (same comment) | `src/config.ts:10` |
| address | null as string \| null | PLACEHOLDER (same comment) | `src/config.ts:11` |
| informationOfficer | null as string \| null | PLACEHOLDER (same comment) | `src/config.ts:12` |
| bookingUrl | '' (empty string) | PLACEHOLDER (empty string; comment `src/config.ts:13`-`:14`: "Paste a booking link (Calendly, Cal.com, Microsoft Bookings...) to send every "Book a discovery call" button there. Empty sends visitors to /contact.") | `src/config.ts:15` |
| legalUpdated | '2026-11-03' | value | `src/config.ts:16` |

Other lines: `src/config.ts:19` `export const bookingHref = site.bookingUrl || '/contact#book';` and `src/config.ts:21` `export const placeholder = (value: string | null, label: string) => value ?? `[${label}]`;`

### 9.2 Email addresses, URLs and phone numbers in the files above

- Email `hello@pathfinder-technologies.io`: `src/config.ts:7`; rendered as the mail link on `src/pages/contact.astro:37` (`mailto:${site.email}`), as the form target `src/pages/contact.astro:42`, and in the footer `src/components/Footer.astro:41`.
- URL `https://pathfinder-technologies.io`: `src/config.ts:6` only.
- Booking link: no value set (`src/config.ts:15` is empty), so every "Book a discovery call" button points to `/contact#book` (`src/config.ts:19`). The contact page shows a "Choose a time" button only when `bookingUrl` is set (`src/pages/contact.astro:32`-`:34`).
- Phone: none for Pathfinder. The contact form has a visitor field `src/pages/contact.astro:50` "Phone (optional)".
- No other email address, URL or phone number appears in the files in the brief.

### 9.3 Contact page text (page-written)

- `src/pages/contact.astro:14` description "Book a free 30-minute discovery call with Pathfinder Technologies, or email us. Tell us which process costs your team the most time."
- `src/pages/contact.astro:17` title "Book a call, or send us an email."
- `src/pages/contact.astro:18` lede (quoted in 5.7a)
- `src/pages/contact.astro:25` "Book a discovery call"; `src/pages/contact.astro:26`, `:28`-`:30` (quoted in 4.5)
- `src/pages/contact.astro:36` "Or email us"; `src/pages/contact.astro:38` "We reply within 24 hours."
- `src/pages/contact.astro:43` "Request a call"
- `src/pages/contact.astro:55` "This opens your email app with your message filled in. Nothing is sent until you press send there. We use these details only to reply to you, as set out in our privacy notice." (link to `/privacy`)
- Next-step cards `src/pages/contact.astro:7`-`:9`: "Not sure what to automate?" / "See the AI Readiness Assessment"; "Want to know what it costs?" / "See pricing"; "Looking for a role?" / "See careers"
- Form field labels (`src/pages/contact.astro:45`-`:53`): "Name", "Company", "Work email", "Phone (optional)", "Which process costs your team the most time?", "Times that suit you (optional)" with placeholder "For example: weekday mornings".

### 9.4 CtaBand defaults (`src/components/CtaBand.astro`)

- `src/components/CtaBand.astro:12` default title "Tell us where the work gets stuck"
- `src/components/CtaBand.astro:13` default body (quoted in 5.7a)
- `src/components/CtaBand.astro:15` default secondary button "See pricing" to `/pricing`
- `src/components/CtaBand.astro:26` button "Book a discovery call"
- `src/components/CtaBand.astro:31` guarantee line (quoted in section 3)

### 9.5 Other call-to-action text

- `src/pages/pricing.astro:124`-`:125` CtaBand title "Start with a free discovery call"; body "Tell us which process costs you the most. We’ll say where we’d expect the biggest return, and whether an assessment or a straight build is the better first step."
- `src/pages/index.astro:116` "Book a discovery call", `src/pages/index.astro:117` "See what we do"

---

## 10. Conflicts and gaps

### 10.1 CONFLICT entries

**CONFLICT 1: what the assessment fee is credited against.**
- "against your first build": `services.ts:32` "Fixed fee, credited in full against your first build."; `services.ts:76`; `services.ts:80`; `src/pages/pricing.astro:15`; `src/pages/pricing.astro:72`; `src/components/Lander.astro:45` ("against your first build with us").
- "against any build": `src/pages/pricing.astro:48` "Its fee is credited against any build we deliver for you."
- "against your build": `services.ts:28` "From R5,000, credited against your build."

**CONFLICT 2: wording of the guarantee.**
- Threshold wording: "fewer than five opportunities with a positive return" (`src/pages/pricing.astro:87`, `services.ts:95`); "does not identify at least five automation opportunities with a positive return" (`src/pages/pricing.astro:49`); "fewer than five automation opportunities that pay for themselves" (`src/components/CtaBand.astro:31`); "at least five opportunities that pay for themselves" (`src/components/Lander.astro:60`); "at least five automation opportunities with a positive return, each with a documented ROI estimate" (`src/components/Lander.astro:133`).
- Remedy wording: "we refund the fee" or "we refund your fee" (items 1 to 6 in 3.1) versus "or you don't pay" (`src/pages/ai-audit-south-africa.astro:6`, `src/pages/automation-agency-south-africa.astro:6`) and "or your fee back" (`src/components/Lander.astro:26`).
- "Positive return" is defined at `src/pages/pricing.astro:49` and `services.ts:95`; "pay for themselves" and "documented ROI estimate" have no definition in the files.

**CONFLICT 3: which industries are served.**
- `src/components/Lander.astro:65` "professional services, financial services, legal, recruitment, technology, property and manufacturing"
- `src/components/Lander.astro:49` "technology, financial services, legal and recruitment"
- `src/data/industries.ts:29`-`:227` and `src/data/nav.ts:41`-`:62` list four industries: Cyber Security & Technology, Financial Services, Legal Services, Recruitment.
- `src/pages/index.astro:196` "Most of what we automate turns up in every sector."; `src/components/Lander.astro:49` "Any business with repetitive work that’s growing faster than its team."

**CONFLICT 4: what the revenue engine audit fee is credited against.**
- `services.ts:509` "Fixed fee, credited against the next step."
- `services.ts:553` "Each step is credited into the next, and you can stop after any of them."
- `services.ts:583` "the audit fee is credited against them" (the 90-day plan and fractional support)
- `src/pages/pricing.astro:33` "Credited against the 90-day plan"

**CONFLICT 5 (caveat present in one place only): how long the assessment takes.**
- `services.ts:93` "Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope."
- `src/components/Lander.astro:47` "About a week from kick-off to the written roadmap."; `src/pages/pricing.astro:15`; `services.ts:30` "In about a week" (no "usually" and no caveat).

### 10.2 Asked for by the brief and not in the files

- Definition of "positive return" beyond the two wordings in 3.2: none. Refund deadline, refund method and claim conditions: not stated.
- Any statement about NDAs: none (see 5.9).
- A number of clients taken on each month: not given (`src/pages/company/about.astro:64` says "a limited number").
- Support hours, response targets or service levels for ongoing work: none. Reply time for email is the only one (`src/pages/contact.astro:38`).
- A sentence saying who the service is not for: none (see 7.3).
- The name, qualifications or history of the CTO: none.
- Company registration number, VAT number, address, phone, information officer: all `null` in `src/config.ts:8`-`:12`.
- A booking link: `bookingUrl` is an empty string (`src/config.ts:15`).
- Price for Fractional RevOps (`services.ts:557`): not stated in any file read; the audit fee is credited against "fractional support" (`services.ts:583`) which is "scoped after the audit".
- The Fractional AI lead (R2,000 a month) and the R250 a month support tier appear on the pricing page only; neither is an entry of `serviceList` and neither has a service page in the files read.
- A fixed duration or price for builds beyond "from R10,000" and "scoped before we start": not stated; the pricing FAQ says "The price depends on the processes involved and the systems we connect." (`src/pages/pricing.astro:54`).
- Contract terms (liability, warranty, termination, payment dates in days): not in any file read. `src/pages/terms.astro` and `src/pages/privacy.astro` are outside the brief's list and were not read.

### 10.3 Terminology variance (not marked CONFLICT, listed for the writer)

The same assessment is called "AI Readiness Assessment" and "assessment" (`services.ts:26`), a "short, fixed-fee survey" (`src/pages/index.astro:31`), "Survey" as the first step (`src/pages/index.astro:76`), "Readiness assessment" (`src/pages/company/about.astro:21`), and "audit" or "AI audit" / "automation audit" on the lander (`src/components/Lander.astro:30`, `:60`, `:133`; `src/pages/ai-audit-south-africa.astro:3`-`:11`). The revenue engine audit is a separate product (`services.ts:509`).

### 10.4 Files outside the brief's list, not read

`src/components/RoiCalculator.astro`, `src/components/RoiChart.astro`, `src/components/Faq.astro`, `src/components/Steps.astro`, `src/pages/use-cases/[slug].astro`, `src/pages/use-cases/index.astro`, `src/pages/company/careers.astro`, `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/pages/cookies.astro`, `src/pages/blog/*`, `src/pages/guides/*`. The `industries.ts` fields not asked for (`pressures`, `consequence`, `areas`, `focus` for the other three industries, `closing`) were read but only quoted where they fit sections 4, 5 and 7.
