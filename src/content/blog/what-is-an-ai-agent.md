---
title: "What an AI agent is, and the jobs it should not do"
description: "A clear definition of AI agents, where they earn their keep, and the decisions that should stay with people."
pubDate: 2026-10-17
category: "AI agents"
kind: article
---

An AI agent is a model that can use tools and take a series of steps towards a goal, rather than answer one question and stop. The difference sounds small, but it changes what you can hand over and what you should keep. This article gives a working definition, the jobs where agents pay off, the jobs where they should not be trusted alone, and the controls that make the difference.

## What an AI agent actually is

A fixed workflow follows a path you designed in advance. When an invoice arrives, it reads the PDF, matches the supplier to the finance system, checks the amount and files the document. The steps are known, the order is fixed, and the software does the same thing every time. That is automation, and for many jobs it is still the right answer.

An agent works from a goal instead. Give it access to an inbox, a calendar and a document store, and ask it to prepare a briefing for a meeting. It will search for the relevant emails, read the attachments, check who is attending and write a summary. Nobody scripted those steps. The model chose them, one at a time, based on what it found.

Three parts make an agent: a model that can reason over text, tools it can call, and a loop that lets it act, look at the result and act again. Take away the tools and you have a writer. Take away the loop and you have a chatbot. Keep all three and you have something that can do useful work, and also something that can make a mess.

The label matters less than the design. For a job with known steps, a fixed workflow is cheaper, faster and easier to test. Reach for an agent when the steps vary and the next move depends on what the last one turned up.

## Good jobs for an agent

Good agent work has three features: the volume is high, the steps vary, and a person can check the output before it matters. Here is where that combination tends to appear.

### Triage and routing

An agent can read each new message, decide whether it is a quote request, a complaint, a supplier note or noise, and send it to the right queue. The gain is not that the agent is clever. The gain is that nothing sits unread overnight and your team starts the day with a sorted list.

### Drafting replies

Give an agent your price list, your standard terms and a set of approved replies, and it can produce a first draft for a person to edit. The agent does the typing. Your team keeps the judgement and the relationship, which is where the value was in the first place.

### Pulling data out of documents

Invoices, delivery notes, application forms and contracts carry the same fields in slightly different layouts. An agent can read them and return structured data for your finance or operations system. A person then checks the exceptions, which are usually the only ones that need thought.

### Researching leads and answering questions

An agent can gather public information about a prospect and summarise what the business does and where your offer might fit. It can also answer customer questions from your own policies and product documents, with a link to the source so the answer can be checked.

The pattern is the same in every case: the agent prepares, a person decides. The table sets out the split.

| Job | What the agent does | What a person still owns |
|---|---|---|
| Inbox triage | Sorts messages by type and urgency, flags decisions | The rules, and the misses |
| Draft replies | Writes a first response from approved material | The wording and the send |
| Document extraction | Returns dates, amounts, names and line items | Exceptions and sign-off |
| Lead research | Summarises public information on a prospect | Who gets a call |
| FAQ answers | Answers from your own documents, with sources | The source material |

## Bad jobs for an agent

Some jobs should stay with people. The reason is not that today's models are weak. It is that a wrong answer lands on someone who never agreed to the risk, and the damage is hard to undo.

### Final credit and hiring decisions

A credit limit, a loan refusal or a shortlist of candidates can change a person's options. An agent can collect the documents, check them against a policy and summarise the case. It should not make the call. A person can hear the context, ask a question and take responsibility for the answer.

Hiring deserves the same care. Screening CVs against stated requirements is a reasonable sorting aid. Rejecting a candidate is a decision about a person's livelihood, and it should be made by a person who can explain it.

### Anything irreversible without review

Sending a legal notice, deleting records, publishing a post, closing an account or changing a customer's details all have one thing in common: the action cannot be taken back. An agent can prepare any of them. A person should press the button.

### Payments and bank detail changes

An agent can prepare a payment run, match invoices to purchase orders and flag duplicates. It should not release funds. Changes to bank details deserve a phone call to a number you already have, not a reply to an email that may have come from the wrong place. This is a known fraud route, and an agent that trusts its inbox will follow it.

## Guardrails that make an agent safe

An agent without limits is a risk with a login. These controls are not exotic. They are the same disciplines you would apply to a new staff member with access to your systems.

**Narrow scope.** Give the agent one job and a clear boundary. "Answer questions about our delivery policy" is a scope. "Help with operations" is not. A narrow agent is easier to test, easier to watch and easier to switch off.

**Tool permissions.** Decide what the agent can read and what it can change. Most jobs need read access only. Where it must write, limit it to the records it needs, use a dedicated account, and keep administrative credentials out of reach. If the agent only needs leave balances, it does not need payroll.

**Human approval.** Put an approval step in front of anything that leaves the company, changes a record or spends money. Make the approval a real decision: show the draft, the source and the reason, not a button that says "approve all". A person who rubber-stamps every output is not a control.

**Logging.** Record what the agent was asked, which tools it called, what came back and who approved the result. Logs let you answer a customer complaint and spot a pattern before it becomes a problem. POPIA section 19 requires appropriate, reasonable technical and organisational measures to secure personal information, and logging is part of that picture. Keep the logs for a set period and treat them as personal information in their own right.

**Evaluation on real examples.** Before go-live, collect fifty real emails, invoices or questions, write down the correct answer for each, and run the agent against them. Fix what fails. Run the same set after every change to the prompt, the model or the tools. A demo on five tidy examples tells you very little.

**A named owner and a kill switch.** One person should be responsible for the agent's behaviour and able to stop it. If nobody owns it, nobody notices when it drifts.

## What section 71 says about automated decisions

Section 71 of POPIA gives people protection against decisions based solely on automated processing that have legal or similarly significant effects on them, with listed exceptions. A credit refusal, a job rejection or a decision that someone cannot access a service can fall into that territory. If your agent makes such a decision and no person is meaningfully involved, you are in the area the section covers.

The practical response is straightforward. Keep a person in the decision, record the reasons, and make sure that person can change the outcome. A reviewer who sees every case but never changes the decision is not really in the loop. If you want to rely on one of the exceptions, get proper advice for your situation.

This is general information, not legal advice.

## Where to start

Choose one job with a clear boundary, a real cost of failure and a person who can approve the output. Run it on your own examples before it touches a customer. If you want help choosing that first job, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap. Keep the scope narrow until the evidence says to widen it.
