---
title: "Human in the loop: deciding where people stay in an automated process"
description: "Not every step should be automated. A practical way to decide where a person approves, reviews or takes over."
pubDate: 2026-10-03
category: "AI agents"
kind: article
---

Automation projects often start with a list of tasks and one question: what can we hand over? A better first question is where a person must stay, and what kind of involvement actually earns its place. Get that split right and the automation is easier to trust, audit and defend.

## A simple test for any step

Take one step in a process and ask four questions. You do not need a score out of ten. One strong answer can settle the matter.

**What does a mistake cost?** A wrong delivery slot is annoying. A wrong payment is expensive. A wrong decision about someone's credit can follow them for years.

**Can it be undone?** Reversible actions tolerate more speed. A draft, an internal note or a suggested price can be changed. Sending a contract, deleting a record or releasing a payment cannot. When the action is permanent, a person should press the button.

**What volume are we talking about?** High volume with low stakes points to sampling. Low volume with high stakes points to checking every case. Attention is finite: a queue that is too long turns review into a formality.

**How much regulatory weight sits on the decision?** Decisions about credit, hiring, access to a service or someone's personal information carry more weight than an internal routing choice. Section 71 of POPIA is relevant here, and it gets its own section below.

Where two answers conflict, take the stricter one. A cheap, reversible, high-volume step with a legal consequence is still a legal step.

The table turns the test into a starting position for your business.

| Situation | Default pattern | Who decides |
|---|---|---|
| Payment release or a change of bank details | Approve before action | Finance manager, every time |
| A quote or discount above the limit you set | Approve before action | Account manager or owner |
| Routine replies to common customer questions | Review a sample after | Team leader |
| Invoice or document data capture | Handle exceptions | Finance team |
| A sales conversation that turns complex or heated | Take over the conversation | The person on duty |
| A hiring, credit or access decision | Approve before action, with written reasons | A named person with authority |

## Four patterns that cover most work

Most processes need one of four patterns. They differ in when the person enters, not in whether the person matters.

### Approve before action

Use this for anything irreversible, expensive or regulated. The automation prepares the action and stops. A person sees the draft, the evidence and the consequence, then approves, edits or rejects. Payments, contract sends, refunds above a limit and changes to bank details belong here.

The approval must be about the substance. "Approve this payment to a new supplier, with the invoice and purchase order attached" is a decision. "Approve all" is a rubber stamp with extra steps.

### Review a sample after the fact

Use this for high-volume, low-stakes work where a mistake is easy to correct. Routine replies, data capture and first-line triage fit. The automation acts, and a team leader checks a random sample each day or week.

The sample must be genuinely random, and the reviewer must have the authority to change the process, not just the output. If the sample fails, widen the review until it holds.

### Handle exceptions

Let the clean cases run straight through and queue the odd ones for a person. An invoice that matches its purchase order needs no one. A mismatch, a new supplier or an amount outside the tolerance needs a person.

Write down what counts as an exception, who owns the queue and what happens when it ages. An exception queue with no owner is a silent backlog.

### Take over a conversation

Use this when a chat or call moves beyond the script: a complaint, a cancellation, a large deal or a customer who is clearly frustrated. The agent should hand over with context, including the transcript, the customer's details, what it already tried and why it stopped.

A handover that starts with "please repeat your problem" undoes the work.

## Designing approvals that stay fast

An approval that takes ten minutes will be skipped or rushed. Design for the busiest person on their worst day.

- **One click, one decision.** Approve, edit or reject, with the consequence spelled out: "will send this reply" or "will pay this supplier". Avoid a screen that asks for a password, a reference and a note before the decision.
- **Enough context to judge.** Show the original request, the draft, the source document and the policy line that applies. If the reviewer has to open three systems, they will approve blind.
- **Mobile first.** Test the screen on a phone: can the reviewer see the amount, the customer and the change without scrolling sideways? If not, fix it before go-live.
- **Put it where people work.** Email, WhatsApp, Teams or the finance tool. A queue nobody opens is a delay with a dashboard.
- **Decide what silence means.** Default to no action, and escalate after a set time. Never let an unanswered approval count as yes.

## Avoiding rubber-stamping

Rubber-stamping is what happens when approval becomes a queue to clear. The person is busy, the context is thin, and the safest social move is to press approve. The control exists on paper and not in practice.

Picture a 40-person engineering supplier in East London where every quote needs the owner's approval. By Thursday the owner is clearing them in bed at 11pm, glancing at the total and pressing approve. The fix is fewer approvals, better context and a named deputy.

Watch for the signs: decisions cleared in seconds, one person approving everything and almost no rejections. Reduce the number of approvals to what the test says matters. Show the thing itself, not a summary.

Ask for a reason on rejections, but not on every click; a mandatory note trains people to type "ok". Sample the reviewer's decisions the way the reviewer samples the automation. When reviewers keep fixing the same field, fix the automation instead of blaming the reviewer.

## Logging who approved what

Log the decision, not just the result. For each approval, record who approved, the date and time, what they were shown, the version of the draft, what they decided and what the system did next. If the approval came through WhatsApp or email, keep the message reference.

The log answers the questions that arrive later: who knew what, when, and on what evidence. It also shows which steps are consistently edited, the best signal for improving the automation. Log the automation's inputs and tool calls too. An approval record alone will not tell you that the agent read the wrong email.

Treat the log as personal information. Restrict access, set a retention period and keep it out of an open shared folder. A clear record of decisions also supports the accountability condition under POPIA, and section 19 requires appropriate, reasonable technical and organisational measures to secure personal information.

## What section 71 means for the design

Section 71 of POPIA gives people protection against decisions based solely on automated processing that have legal or similarly significant effects on them, with listed exceptions. The word "solely" carries the weight. A decision that a person genuinely reviews is not solely automated. A decision that a person clicks through is harder to defend.

So the design question is not "is there a human?" It is "can the human change the outcome, and could we show that they did?" The reviewer needs the evidence, the authority to reverse the recommendation, a way to ask for more information and a place to record a reason when the call is close. For credit, hiring or access to a service, keep the person in the decision and record why.

If you want to rely on one of the listed exceptions, get advice for your situation. This is general information, not legal advice.

## Where to start

Pick one process where a mistake is expensive and the work is repetitive. Write down the four answers: cost, reversibility, volume and regulatory weight. Choose the lightest pattern that satisfies them, then design the approval as if a busy person will see it on a phone after a long day. If you want a structured way to choose that first process, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
