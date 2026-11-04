---
title: "POPIA and AI tools: what to check before you paste in customer data"
description: "A practical checklist for using ChatGPT-style tools and AI APIs with personal information without breaking POPIA."
pubDate: 2026-10-20
category: "Compliance"
kind: article
---

Picture a support agent pasting a customer's email, ID number and policy details into a chat window to draft a reply. It feels like typing a note, but the information leaves your systems and may be processed in another country. POPIA sets eight conditions for lawful processing, and four matter most before the next paste: purpose specification, further processing limitation, security safeguards and openness.

## Start with the purpose

Purpose specification is the first test. Before you open the tool, write down the reason in one sentence. "Draft a reply to this customer's complaint" is a purpose. "Improve customer service" is too vague to guide anyone.

The purpose tells you which fields are needed and which are not. Keep a short record for each AI use: the process, the tool, the data fields, the person who owns it, and the approval date. This is not bureaucracy for its own sake. When a customer asks what you do with their information, or when the Information Regulator asks, you will have an answer that does not depend on memory.

If the purpose changes, stop and review. A tool bought to summarise support tickets should not quietly become a tool for scoring customers.

## A second use is a second decision

Further processing limitation asks whether a new use fits the purpose for which the information was collected. Training a model, building a searchable knowledge base or analysing trends is a new use, even if the data is already in your systems. It needs its own justification and its own review.

This is where provider terms matter. Some consumer tools use what you type to improve their models. Business and API tiers often offer terms that limit this, but you have to read them.

Look for data processing terms, a statement about training use, and a list of subcontractors. If the terms do not answer the question, ask the provider before you send personal information.

## Security does not stop at your firewall

Section 19 requires appropriate, reasonable technical and organisational measures to secure personal information. With AI, that covers more than passwords. It covers who can access the tool, what they are allowed to paste, how the account is configured, and whether activity is logged.

Section 22 requires you to notify the Regulator and affected data subjects of a security compromise. If a prompt containing customer data ends up in the wrong account, treat it as an incident and follow your Section 22 process. Know who does what before it happens.

Accountability sits behind both. Your Information Officer, by default the head of the organisation, must be registered with the Information Regulator. Give that person visibility of AI tools, including the ones bought on a team credit card without an IT review.

## Be open about it

Openness is easy to skip because it feels like paperwork, but section 18 of POPIA requires it. Your privacy notice should say that you use AI tools to process personal information, what you use them for, and where the data is processed. If a customer would be surprised to learn that their email was sent to a model provider, the notice is not doing its job.

Staff need a shorter version: one page that says which tools are approved, what may never be pasted, and who to ask when unsure. A rule that lives only in a policy folder will not stop the paste that matters.

## Sending data across the border

Many AI providers process data abroad, so Section 72 deserves a look. It restricts transferring personal information outside South Africa unless the recipient is bound by adequate protection, through law, binding rules or an agreement, or the person consents, or another listed exception applies.

Start with the agreement. A provider's standard terms may include a data processing agreement that binds it to protections for the data you send. Ask where processing takes place, which subcontractors are involved, and what happens if the provider changes those terms. Keep the answer with your records.

Consent is the other common route, but it has to be real: the customer must know their information will be processed abroad, and agree to it. A clause buried in a sign-up form is weak. Rely on a contract with adequate protections where you can.

## Consumer apps and business tiers

The same model can sit behind very different terms. A consumer chat app is built for individuals. Its terms may allow inputs to be used to improve the service, and it may offer no data processing agreement you can sign. A business or API tier is usually sold to organisations, with administrative controls, a data processing agreement and a clearer statement of where data is processed.

Check the tier, not the brand. A free account and a paid business account from the same provider can be different products with different obligations. If a team member is using a personal account for work, fix that first. Ask how long prompts and outputs are kept, and whether you can delete them.

## Put less in the prompt

Data minimisation is practical. If the task is to draft a reply, the model does not need the customer's ID number, bank details or full address. Remove what the task does not need before you paste.

Masking is the next step. Replace names with "Customer A", use an internal reference for account numbers, and keep the mapping in your own system, not in the chat. For an automated workflow, strip sensitive fields before the model call and log the request without the raw values.

Ask a simple question before every paste: would I email this to a stranger? If the answer is no, do not put it in a prompt. That test is blunt, but it catches the mistakes that matter.

## When the model decides

Section 71 protects people against decisions based solely on automated processing that have legal or similarly significant effects on them, with listed exceptions. A model that drafts a reply is not making that kind of decision. A model that decides whether someone gets credit, a refund or a job interview is making that kind of decision.

Keep a person in the loop for those decisions, and make sure the person can change the outcome rather than approve it by habit. Record who reviewed what, and why. If you cannot explain the decision to the person in plain language, the process is not ready.

## A checklist before you paste

| Check | What to confirm |
|---|---|
| Purpose | Written reason for the AI use, tied to a specific process |
| Data fields | Only what the task needs, with identifiers removed |
| Provider tier | Business or API terms, not a personal account |
| Training use | Terms state whether your inputs are used to improve models |
| Location | Where data is processed and which subcontractors are involved |
| Cross-border basis | Section 72 basis documented, with the agreement or consent record on file |
| Security | Access control, logging and a rule on what may be pasted |
| Retention | Prompts and outputs deleted when no longer needed |
| Human review | A named reviewer for decisions with significant effects |
| Openness | Privacy notice and staff rule updated |
| Incident plan | Section 22 steps and contact details ready |

This is general information, not legal advice.

## Where to start

Pick one AI tool already in use and one process that handles customer data. Write down the purpose, list the fields that reach the model, and check the terms for training use, location and deletion. If you want help turning that into a policy and a safe workflow, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap. Do the check before the next paste, not after.
