---
title: "Automating client onboarding and FICA document collection"
description: "How accountants, financial advisers and attorneys can collect and check onboarding documents without the back-and-forth emails."
pubDate: 2026-10-01
category: "Compliance"
kind: article
---

Onboarding a new client should take an afternoon. In many accounting, advisory and legal practices it drags on for weeks, most of it spent asking for the same ID copy again and again. The work is not complicated, just spread across email threads, shared drives and someone's inbox.

## The manual pain

Picture a five-person accounting practice in Pretoria. A new client signs an engagement letter, and the admin person emails a list of documents. The client replies with a photo of an ID, but the back is missing. Two days later a proof of address arrives as a screenshot, dated eight months ago. The admin person asks again, the client apologises, and the file sits half complete while the work waits.

The cost is not only time. Documents get lost between mailboxes, different versions of the same file circulate, and nobody can say with confidence which version was checked and by whom. When a compliance review arrives, the file has to be rebuilt from memory and from whatever is still in someone's sent items.

Clients find it frustrating too. They are asked for the same document by three different people, in three different formats, with no clear idea of what happens next.

## A secure upload portal instead of email attachments

Most of this disappears when the client gets one link instead of an email address to reply to. The link opens a short form: who they are, what kind of client they are, and an upload area. The form saves as they go, so a client who is interrupted can come back later without starting again.

On the practice side, every upload lands in one place, named consistently and linked to the client record. No one forwards an attachment to a colleague, and no one guesses which file is the latest. A dashboard shows which clients are complete, which are waiting and which have been waiting too long.

A portal also lets you control access. Staff see the clients they work on, not the whole archive. Clients see only their own file. Every view and download can be logged, which matters when you have to explain who saw what.

None of this needs custom software. A form tool, a database such as Airtable and an automation layer such as Make or n8n will cover most of it. Not every client will use a portal happily, so keep a fallback for the person who insists on WhatsApp or email, and have someone move that file into the same structure the same day.

## Checklists that change with the client type

The form should ask what kind of client this is, then show only the documents that apply. An individual, a company and a trust need different things, and one generic checklist is how files end up with the wrong paperwork attached.

| Client type | Typical documents | Why it matters |
|-|-|-|
| Individual | ID or passport, proof of address, tax number, source of funds where relevant | Confirms who you are dealing with |
| Company | Registration documents, directors' IDs, proof of address, beneficial ownership, signed mandate | Shows the entity and the people behind it |
| Trust | Trust deed, letters of authority, trustees' IDs, proof of address, beneficiary details | Shows who may act for the trust |

The exact documents depend on your practice, the client and your own policies. Treat the table as a starting point, not a legal list. The value of putting it in a form is that the client sees the full set once, rather than discovering a missing item a week later.

## Reminders that do the chasing

Once the checklist exists, reminders can run from the data rather than from someone's memory. Each outstanding item has an owner, a date and a status. The system sends the first reminder after a set number of days, then a second, then escalates to the person managing the relationship.

Keep the tone human. A short message that names the missing document is better than a generic notice that the application is incomplete. If you use WhatsApp for reminders, note that the WhatsApp Business Platform requires pre-approved message templates for business-initiated messages outside the 24-hour customer service window.

Reminders should stop the moment the item arrives. Nothing damages trust faster than being chased for a document you sent yesterday.

## AI-assisted completeness checks, with a human deciding

This is where AI earns its place, if it is used narrowly. A model can read an uploaded document and answer simple questions: is this the right type of document, does the name match the client record, is there a date on it, is the scan readable, is a page missing? It can read a trust deed and pull out trustee names for a person to confirm.

It should not decide whether the client is acceptable. That is a judgement with legal consequences, and it belongs to a person who is accountable for it.

POPIA section 71 gives people protection against decisions based solely on automated processing that have legal or similarly significant effects on them, with listed exceptions. Keeping a person in the loop is good practice and the safer reading of that section.

Build the review step into the workflow. The AI flags, a person confirms or rejects, and the system records who decided and when. The flag is a prompt, not a verdict. If the model is unsure, it should say so and hand the document to a person rather than guess.

## Records, retention and access

FICA requires accountable institutions to identify and verify clients and to keep records. The practical question is whether you can produce a complete, ordered file when asked. A folder of email attachments is not a record system.

Decide three things before you automate: what you keep, where it lives, and who can see it. A client record should hold the documents, the date each was received, the checks performed and the name of the person who signed off. Store that metadata with the file, not in a separate spreadsheet that drifts out of date.

Retention periods come from your FICA obligations and your practice's policy. Confirm the specifics with your compliance officer, then set the system to match: keep what you must, delete what you should not hold, and make deletion deliberate rather than accidental.

POPIA is the Protection of Personal Information Act 4 of 2013, enforced by the Information Regulator. It sets eight conditions for lawful processing: accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, and data subject participation.

Every responsible party has an Information Officer, by default the head of the organisation, who must be registered with the Information Regulator. Section 19 requires appropriate, reasonable technical and organisational measures to secure personal information. Section 22 requires notifying the Regulator and affected data subjects of a security compromise.

In practice that means access control by role, encryption in transit and at rest, audit logs, and a short list of people who can export or delete. It also means knowing where the data goes. Many AI and SaaS tools process data abroad, and section 72 restricts transferring personal information outside South Africa unless the recipient is bound by adequate protection, the person consents, or another listed exception applies.

Email is the weakest link. An ID copy forwarded to a personal address, or a proof of address sitting in a shared inbox, is hard to control and easy to lose. Use the portal where you can. Where a client sends documents by email anyway, move them into the controlled system and delete the email copy.

Signatures can be electronic. ECTA gives legal recognition to electronic signatures and data messages, with some exceptions, so a signed engagement letter or mandate does not need to be printed and posted.

This is general information, not legal advice, and you should confirm your own obligations with your compliance officer or attorney.

## Where to start

Start with one client type and one checklist. Map the documents you actually ask for, count the steps between request and complete file, and fix the worst step first. If you want a structured view of what else could be automated, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
