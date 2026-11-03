---
title: "Setting up Pipedrive so your sales team actually uses it"
description: "The pipeline design, automations and habits that turn a CRM from a chore into the place your team works."
pubDate: 2026-11-02
category: "Sales & CRM"
kind: article
---

Pipedrive is easy to buy, but making it stick is harder. The software is rarely the problem. The problem is usually a pipeline that reflects internal hopes, fields nobody fills in, and admin that pushes the team back to spreadsheets and WhatsApp.

## Design stages around buyer actions

A stage should mark something the buyer has done. If it marks something your team has done, or hopes will happen, it will not survive a busy month.

"Proposal sent" is a seller action. "Proposal reviewed with the buyer" is a buyer action. Only the second one tells you whether the deal is real.

| Weak stage | Better stage | What it proves |
| --- | --- | --- |
| Qualified | Discovery call held | The buyer described a problem, a timeline and who decides. |
| Demo done | Technical fit confirmed by their operations lead | The person who will use the product has seen it. |
| Proposal sent | Proposal walked through, questions answered | The buyer engaged with the price and scope. |
| Verbal yes | Signed order or written approval received | The buyer committed in a form you can file. |

Four to six stages is usually enough for an SME. Each stage needs an exit rule, an owner and a next step. A deal with no dated activity is not really in a stage; it is parked. Treat it that way: move it back, put it in a nurture list, or close it.

## Keep required fields to the minimum

The only required fields should be the ones you use to decide what happens next or to report on the pipeline. Deal title, organisation, deal value, expected close date, owner and source will carry most of that. Everything else can be optional.

Every extra required field is a tax on the person closest to the buyer, and busy people pay that tax with guesses. Use pick lists instead of free text for source, industry and loss reason. A free-text source field becomes "google", "Google", "Google Ads" and "referral from Jan", and then no report works. If a field is only read once a quarter, do not block a deal on it.

## Automations that remove admin

The point of automation is not to look clever. It is to remove the five minutes after every call and the ten minutes before every review. Pipedrive has native automations and webhooks. Make, n8n or Zapier handle the logic that crosses systems.

### Create deals from web forms

A form submission should create or update the organisation and person, create a deal in the first stage, set the source, assign an owner and create a first activity with a due date. Match on email address and phone number before creating a new record, or you will build a duplicate factory. If the form is a quote request, put the product interest in a custom field so the first call starts with context.

### Log emails without asking

Connect the sales mailbox so email syncs to the right person and deal. Two-way sync is usually worth it because it keeps the thread in one place. Check how shared mailboxes and personal folders behave before you switch it on. The rule should be simple: if an email is about a deal, it belongs on the deal.

### Create the next activity automatically

When a deal moves to a stage, create the next task with a due date and an owner. Proposal delivered creates a follow-up call in three days. Demo completed creates a technical review task.

This is often the most useful automation in a CRM because it turns a stage change into a commitment. Keep the task description specific: name the buyer, the question and the date, rather than writing a vague follow-up.

### Rotate leads fairly

Round-robin assignment works when the rules are written down: who is eligible, what happens when someone is on leave, how territory or product specialisation overrides the rotation, and how quickly a lead must be contacted. Build the rotation so it does not reassign a deal every time a record is edited. Log the assignment so you can answer why a lead went to a particular salesperson without a meeting.

## Run a weekly pipeline review

One meeting, same time, 30 to 45 minutes, every week. Go deal by deal, oldest first. The owner answers three questions: what did the buyer do since we last spoke, what is the next committed step and when, and what is in the way.

If there has been no buyer action since the last review, the deal moves back a stage, goes to a nurture list, or closes as lost with a reason. That sounds harsh. It is also the fastest way to stop a forecast from turning into fiction.

The review is not a forecast call and not a performance review. It is a hygiene routine. Keep it boring. Boring reviews surface problems early, while there is still time to act.

## Report on three things

Build one dashboard, not twelve. If a report does not lead to a decision, delete it. Three reports earn their place.

### Stage conversion

Count deals that entered each stage and deals that moved on. The gap tells you where the pipeline leaks. Look at the stage first, then the owner. A stage that leaks for everyone is a design problem, not a people problem.

### Deal age

Time in stage matters more than total age. A deal that has been in "Proposal" for six weeks is not progressing; it is waiting. Set a threshold per stage and use it to trigger a review, not an automatic loss.

### Activity

Completed calls, meetings and emails per owner, plus overdue activities. Use it to spot a full diary that produces no movement, or an empty diary that needs help. Do not use it as a league table. Activity is a leading indicator, not a score.

## Common mistakes

The same mistakes show up again and again. They are cheaper to fix before the first deal is loaded.

- Copying a twelve-stage enterprise pipeline into a ten-person sales team. Every extra stage is another place for a deal to hide.
- Making every field required. The team will fill the gaps with guesses.
- Automating outbound email or WhatsApp without checking consent and including an opt-out. That is a legal problem, not just a deliverability problem.
- Using the CRM to watch people rather than to help them sell. The team notices, and they stop updating.
- Letting duplicates pile up until nobody trusts the record.
- Launching without a weekly review. The tool cannot enforce a habit.
- Reporting on activity alone. Calls are not revenue.

## Keep the data rules simple

A CRM holds personal information, so POPIA applies. The Act is the Protection of Personal Information Act 4 of 2013, and it is enforced by the Information Regulator. It sets eight conditions for lawful processing, including purpose specification, security safeguards and data subject participation. Every responsible party has an Information Officer, by default the head of the organisation, who must be registered with the Regulator.

Four sections matter for day-to-day CRM work. Section 19 requires appropriate, reasonable technical and organisational measures to secure personal information. Section 22 requires notifying the Regulator and affected data subjects of a security compromise.

If your automations send marketing email, SMS or WhatsApp, Section 69 restricts direct marketing by electronic communication: it needs the person's consent unless they are an existing customer who bought a similar product or service and was given the chance to opt out, and every message must offer an opt-out. If the CRM or an automation tool stores data outside South Africa, Section 72 restricts the transfer unless the recipient is bound by adequate protection, the person consents, or another listed exception applies.

This is general information, not legal advice.

## Where to start

Pick one pipeline, five stages and one weekly review. Build the web form to deal automation first because it removes the most visible admin, then add activity creation and email sync. If you want help deciding what to automate first, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
