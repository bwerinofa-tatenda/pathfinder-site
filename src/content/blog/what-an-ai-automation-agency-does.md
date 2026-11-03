---
title: "What an AI automation agency actually does"
description: "A plain guide to what an AI and automation agency builds, how a project runs, and what you should expect to own at the end."
pubDate: 2026-10-06
category: "Guides"
kind: guide
---

An AI automation agency is easy to describe badly and hard to buy well. At its core, the job is to design, build and hand over systems that apply rules, move data between software and use models to handle unstructured input. This guide explains what that work involves, what you should receive, what you have to put in, and what you should own at the end.

## Three kinds of work, often confused

Automation is a set of rules. When something happens, the system does something else in a fixed order. The same input produces the same result every time, which is the point. A supplier invoice arrives by email, the attachment is saved, the total is read, anything above a set amount goes to a manager for approval, and the rest is filed.

Integration moves data between systems. Two applications each hold part of the truth, and someone copies information from one to the other. Integration replaces that copying with a connection, so a new deal in the CRM creates the customer record in the finance system without anyone retyping it.

AI is judgement on unstructured input. Email text, PDFs, call recordings, photographs and chat messages do not arrive in neat fields. A model can read them, classify them, pull out the useful parts or draft a reply. It is not deterministic: the same input can produce a slightly different answer, so the output needs a confidence check or a human review step.

An agent is a model given a goal, a set of tools and some freedom in how to reach it. That freedom is useful for messy work such as researching a supplier or drafting a reply, and risky for anything that touches money or personal data. Good agent designs are narrow, log every step and stop for human approval at the points that matter.

Most useful systems combine all three. The AI reads the messy input and makes a judgement. The automation applies your rules to that judgement. The integration writes the result into the systems your team already uses. A proposal that treats one of the three as the whole job is usually incomplete.

The distinction matters because each kind fails differently. A broken rule usually fails loudly: the wrong record is created or the step stops. An AI step can fail quietly by producing a confident wrong answer, so it needs test cases, a confidence threshold and a fallback. An integration fails when a field changes, a token expires or a rate limit is hit, so it needs monitoring and a retry path.

## What the work looks like

| Work type | Example | Typical tools |
| --- | --- | --- |
| Workflow automation | Send an enquiry to the right person, create a task and request approval | Make, n8n, Zapier |
| System integration | Keep contacts, deals and invoices in step between the CRM and accounting | Make, n8n, Pipedrive, HubSpot |
| AI agent | Read incoming email, classify the request and draft a reply for review | Model APIs, n8n, Make, Python |
| Document processing | Pull line items and totals from supplier invoices into a sheet | OCR tools, model APIs, Python, Airtable |
| Dashboard and reporting | Build a daily operations summary from several systems | Looker Studio, Power BI, Airtable, SQL |
| Custom tool | Build a small internal app for a process no product covers | Python, C#, SQL |

The table is not a menu. A single job often uses three rows at once: a model reads the document, a workflow applies the approval rules, and an integration writes the result into the accounting system. The right question is not which tool to use, but which part of the process needs judgement, which part needs a rule, and which part needs a connection.

## What you should receive

A working automation is the minimum. A good engagement leaves you able to run, change and explain it without the agency.

- **A process map.** The current process drawn as it really runs, including the workarounds and the exception paths, not the version in the policy manual.
- **A measured baseline.** Time per run, volume, error and rework, and the cost of each, taken before the build with the method written down.
- **The build.** Workflows, integrations, agent prompts, scripts and configuration, built in your accounts and exportable.
- **A dashboard where it helps.** A simple view of volume, exceptions, errors and time saved, using your data.
- **Documentation.** What each step does, how data moves, where credentials live, what happens when a step fails, and who to call.
- **A test record.** The cases tested, the results, the known limits and the accepted risks.
- **A handover session.** Training for the people who will use and maintain it, recorded, with a named support contact.
- **A support agreement.** Response times, what is covered, what counts as a change, and how changes are priced.

If any of these is missing, ask why before you sign off.

## How an engagement runs

### Discovery

Discovery is one or two working sessions, not a sales call. The agency maps the process as it actually runs: who starts it, what triggers it, which systems are involved, where the exceptions go, what goes wrong, how long it takes and how often it happens. The output is a process map and a list of candidates.

### Assessment

Assessment ranks the candidates. Frequency, stability of the rules, quality of the input data, cost of failure and ease of testing all matter. A process that happens twice a month and needs a person's full attention is a worse first project than one that happens daily and follows a clear path.

Each candidate gets a return estimate with its assumptions stated: volume, minutes per run, hourly cost, error and rework cost. If a number is a guess, it should be labelled a guess. The output is a prioritised roadmap, not a pitch for the biggest possible build.

### Build

Build in short increments. Start with one path end to end, in your accounts, using your data. Demonstrate it every week. A six-month build with nothing visible until the end is a warning sign, not a sign of thoroughness.

### Test

Test the happy path, the edge cases and the failures. What happens when the model is unsure, when an API is down, when a field is missing, when two records match the same person, when someone sends a 40-page PDF. Test with the people who do the job today. They will find the cases the project team forgot.

### Handover

Handover covers documentation, training, credentials and ownership. Record the session. Confirm that every account, key and repository is in your name or under your control. Name the person who will answer questions after go-live.

### Support

Support is monitoring, alerting and a fix window. Automation fails quietly, so someone must watch the error queue and the exception report. Agree what counts as a fault, what counts as a change, and how quickly each is handled. Review the first month together and adjust.

## What you have to provide

An agency cannot deliver alone. A project needs five things from the client.

- **A process owner.** One person who knows the process, can answer questions and can sign off. A committee slows every decision.
- **Access.** Accounts, admin rights, API keys and a test environment where one exists. Give the minimum access needed, log it, and remove it at the end.
- **Test data.** Realistic data that is safe to use. Personal information in test data is still personal information, so anonymise it or use synthetic records.
- **Decisions.** What counts as an exception, who approves, what the system should do when it is unsure, and how much error is tolerable. These are business decisions, not technical ones.
- **Time.** A few hours a week from the process owner and access to the people who will test. Projects stall when the client disappears.

## Who owns what at the end

You should own the build and the accounts. This is the point to settle before the first invoice, not after go-live.

In practice, that means tool subscriptions in your name and on your billing, the workspace, drive or repository inside your organisation, API keys created under your accounts, source code and configuration transferred or exported, and documentation in your own knowledge base. The agency should be removed as an administrator once handover is signed off.

The contract should say who owns the configuration and the custom code, how data is handled, how confidentiality works, how long support lasts, and what happens to access at the end. If the agency hosts the build in its own workspace, ask what happens if the relationship ends. If the answer is a new build or a long export project, you are renting the automation, not owning it.

Before the final payment, ask for a full export and a run-through from a fresh login. If the build only works inside the agency's environment, the handover is not finished.

## What an agency should not do

Two things should end the conversation.

**Do not lock you into its own accounts.** An agency that builds in its own workspace, bills tools through its own account and holds the only copy of the documentation has made itself hard to leave. That may be good for the agency. It is bad for you.

**Do not build without a measured baseline.** If nobody records the current time, volume, error rate and cost, nobody can say whether the project worked. The feeling that it is faster is not a result. A baseline takes a few hours and protects both sides.

Other warning signs: automating a process nobody has defined, skipping the exception path, promising full autonomy from day one, hiding how often the model is wrong, shipping without monitoring, and writing custom code where a native connector would do the job.

## Data and the law

If the work touches personal information, the Protection of Personal Information Act 4 of 2013 (POPIA) applies. It sets eight conditions for lawful processing: accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, and data subject participation.

Every responsible party has an Information Officer, by default the head of the organisation, who must be registered with the Information Regulator. Section 19 requires appropriate, reasonable technical and organisational measures to secure personal information. Section 22 requires notifying the Regulator and affected data subjects of a security compromise.

Two sections matter for AI work in particular. Section 72 restricts transferring personal information outside South Africa unless the recipient is bound by adequate protection, the person consents, or another listed exception applies. Many AI and SaaS tools process data abroad, so ask where the data goes. Section 71 gives people protection against decisions based solely on automated processing that have legal or similarly significant effects, with listed exceptions.

If the project involves direct marketing by email, SMS or WhatsApp, Section 69 requires consent unless the person is an existing customer who bought a similar product or service and was given the chance to opt out, and every message must offer an opt-out. If the project involves an accountable institution, FICA requires customer due diligence and record keeping. ECTA gives legal recognition to electronic signatures and data messages, with some exceptions.

This is general information, not legal advice.

## How to tell whether it worked

Compare the same measures before and after: volume processed, minutes per run, exceptions, errors and rework, cost per run, and the time your team got back. Add a simple confidence question for the people who use it. Review at 30 days and again at 90. If the numbers are not better, say so, fix what can be fixed, and stop what cannot.

Picture a 40-person logistics firm in Durban that processes a few hundred supplier invoices a month. If the old process took four minutes an invoice and the new one takes one, the saving is the difference multiplied by the volume, minus the cost of the tools and the support. That is the kind of sum a baseline lets you do. Without it, you have an opinion.

## Where to start

Start with one process that is frequent, well understood and painful enough to matter, and measure it before anyone builds anything. If you want help choosing that process, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap with documented return estimates. Whichever route you take, insist on owning the accounts and the build at the end.
