---
title: "How to choose an AI automation partner"
description: "Questions to ask, red flags to watch for, and how to compare proposals before you hire anyone to automate your business."
pubDate: 2026-10-13
category: "Guides"
kind: guide
---

Automation projects tend to go wrong in the buying, not the building. A business picks a partner on a confident demo and a low hourly rate, then discovers months later that nobody measured the problem, nobody documented the build, and the accounts belong to someone else. The questions in this guide are the ones that show the difference before you sign.

## Start from the problem, not the tool

A partner who opens with a tool is selling a tool. A partner who opens with questions about your process is trying to understand the work. The same problem can be solved with a Make scenario, a small Python service or a change to how your team uses software you already own. The right answer depends on volume, exception rate, the systems you have and who will maintain the result.

Before you discuss platforms, write the problem in one paragraph: what happens today, how often, how long it takes, what goes wrong and what it costs. Then ask the partner to repeat it back, including what they think is out of scope. If they cannot, they are already thinking about the build.

Be careful with the word AI. Ask what the model does, what data it reads, and what happens when the answer is wrong. Much useful automation in a small or mid-sized business is not AI at all: it is moving data between systems, checking it against a rule and routing the exceptions to a person. A partner who proposes an AI agent for a problem a rule could solve is either following a fashion or has not understood the problem.

Ask the partner what they would not automate. A good answer names processes that are too variable, too small, or better fixed by changing the process itself. A partner with no answer will build anything you ask, which sounds helpful until the invoice arrives.

## Questions to ask before you sign

Put the same questions to every partner and ask for written answers. Verbal answers are easy to give and hard to compare.

### Who actually builds it?

Ask who will do the work, not who sold it. Meet the person who will configure the system and ask how much is built in-house and what is subcontracted. Ask what happens when that person is on leave, and whether a second person knows your build. Small firms can do excellent work, but you should know how thin the bench is before you depend on it.

### Who owns the accounts?

Every automation runs on someone's account: the automation platform, the database, the CRM, the email or WhatsApp sender. Ask whether the accounts will be in your company's name, on your domain, with your payment method and your recovery email. If the partner owns them for convenience, you are renting your own operations. You should be able to remove the partner and keep the system running, even if the handover is awkward.

### How are errors handled?

Every automation fails at some point. A field changes, a token expires, a rate limit is reached, a supplier sends a scan instead of a spreadsheet. Ask what happens then: does the job retry, does someone get alerted, where is the failure logged, who fixes it and how quickly? A partner who says it will not fail has not built enough of them.

Ask about the fallback too. If the automation stops on a Friday afternoon, who notices and what does the team do on Monday? The answer should be a named person, an alert channel and a manual path that keeps the work moving.

### How do you measure success?

The partner should state what will be measured before the build starts: hours saved, errors avoided, cycle time, items processed without touch. Ask to see the baseline in your own numbers. If nobody has measured the current process, no one can prove the automation improved it. A deployment is not a result.

Ask how the number will be measured after go-live and who collects it. A monthly one-page review is enough, as long as it compares the same figures you agreed at the start.

### What happens when a key person leaves?

Ask for documentation before you need it: a diagram of the flow, a written description of each scenario, a list of credentials and where they are stored, and a runbook for common failures. Ask whether your own staff will be trained to make small changes, and whether a second builder at the partner knows the system. The test is simple: could another competent builder take over from the documents alone? If not, you are buying a relationship you cannot end.

### POPIA and where data is processed

Ask where personal information goes. POPIA is the Protection of Personal Information Act 4 of 2013, enforced by the Information Regulator. It sets eight conditions for lawful processing: accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, and data subject participation. Every responsible party has an Information Officer, by default the head of the organisation, who must be registered with the Regulator. Section 19 requires appropriate, reasonable technical and organisational measures to secure personal information, and section 22 requires notifying the Regulator and affected data subjects of a security compromise.

Many AI and SaaS tools process data outside South Africa. Section 72 restricts transferring personal information out of the country unless the recipient is bound by adequate protection through law, binding rules or an agreement, the person consents, or another listed exception applies. Ask the partner to name each vendor that receives personal information, say where it is processed, and explain the basis for the transfer. Ask about sub-processors and retention too.

Ask for the data flow in writing: what leaves your systems, which vendor receives it, where it is stored and processed, how long it is kept, and who can access it. Section 71 also gives people protection against decisions based solely on automated processing that have legal or similarly significant effects on them, with listed exceptions. A partner who cannot describe the flow is not ready to handle customer data.

This is general information, not legal advice.

## Red flags

A red flag is not a reason to walk away on its own. It is a question to press on.

### No baseline measurement

If the proposal cannot say how many items the process handles, how long each one takes and what goes wrong today, the promised improvement has nothing to sit against. A partner who skips the baseline will report success by anecdote.

### Pricing by the hour with no scope

Hourly work is fair when the work is genuinely unknown. It is not fair when the partner has not defined what will be delivered. An open-ended hourly quote transfers all the risk to you and rewards the slowest path to done. Ask for a fixed scope with a fixed fee, or at least a capped budget with a written change process.

### Everything is an AI agent

When the only tool in the proposal is an agent, the partner is fitting the problem to the product. Agents are useful for messy, language-heavy work with a human check. They are a poor choice for a deterministic rule, a scheduled data move or a simple approval. Ask why an agent is better than a rule, and what it costs when it is wrong.

### No documentation

If the proposal does not mention documentation, training or handover, assume there will be none. The build will work until the person who made it stops answering. Documentation is not paperwork. It is the thing that lets you change supplier, survive staff turnover and pass an audit.

### Vendor lock-in

Lock-in shows up in small ways: accounts in the partner's name, credentials held in a shared vault you cannot see, custom code with no repository, a platform you cannot export from, a contract that forbids another party from touching the build. Ask what happens if you leave, and ask to see the exit terms before you sign, not after.

## How to compare proposals

Price is the easiest thing to compare and the least useful on its own. Build a scoring table before you read the proposals, decide what matters and how much, and score every proposal against the same list. A simple version uses a five-point score and a weight out of 100.

| Criterion | What good looks like | Weight | Score (1 to 5) |
|---|---|---|---|
| Problem definition | Repeats your problem and names what is out of scope | 15 | |
| Scope and price | Fixed deliverables, clear exclusions, milestone payments | 20 | |
| Measurement | Baseline in your numbers and a review date | 15 | |
| Data protection | Named vendors, processing locations, lawful transfer basis | 15 | |
| Ownership and documentation | Your accounts, your code, a runbook and training | 15 | |
| Support | Named person, response time, cost after launch | 10 | |
| Tool knowledge | Platform skills and relevant build experience | 10 | |

Score each criterion from 1 (poor) to 5 (strong), multiply by the weight and add the totals. Decide the weights before you see the prices, or the price will pull every other score towards it. Price belongs in the scope row, not in a row of its own, because a cheap proposal for the wrong scope is not cheap.

Read the scope line by line. Two proposals can both say invoice automation and mean different things: one captures supplier invoices for one entity, the other includes customer invoices, credit notes and a portal. Ask each partner to price the same written scope, or ask them to break their price into discovery, build, testing, training and support. Then compare the parts.

Tool knowledge belongs in the table with a small weight, and certifications are one signal. A Make, Airtable or Pipedrive certification shows tool knowledge, not judgement. Judgement is what you are hiring: the ability to say that a process should be fixed before it is automated, that a simpler tool will do, or that the project is not worth doing.

Payment terms matter too. A large upfront payment makes you a funder. Milestones tied to delivered and tested work keep the incentives aligned. Hold back a portion until the system has run in production for a few weeks.

## What a good first engagement looks like

A good first engagement is small, fixed in scope and measurable. One process, one owner, one clear result. It should be possible to describe the finish line in a sentence and check it against a number you both agreed before the work started.

Say the scope is supplier invoice capture for one entity, up to 500 invoices a month, with a four-week build and a two-week shadow run where the old and new methods run side by side. The fee is fixed, training and documentation are included, and the success measure is the number of invoices processed without manual capture plus the error count. That is a test you can judge. A twelve-month programme touching five departments is not a first engagement but a bet.

Fixed scope does not mean no changes. It means changes have a written price and a decision. Ask how the partner handles a discovery that something is harder than expected: do they stop, explain and re-quote, or do they absorb it and rush? The first is professional; the second tends to end in a broken build or a surprise invoice.

Insist on a review after go-live. Thirty days is enough to see whether the automation is used, whether errors are handled and whether the numbers moved. Decide in advance what result would make you continue to a second process and what would make you stop. A partner who is confident in the work will welcome that review.

## Where to start

Write the problem paragraph, gather last month's volume, time per item and error count, and send the same questions to every partner on your shortlist. Score the written answers before you open the prices. If you want help framing the problem and the numbers, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap. Then hire for the smallest useful piece of that roadmap.
