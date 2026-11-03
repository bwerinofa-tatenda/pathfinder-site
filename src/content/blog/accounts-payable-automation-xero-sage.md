---
title: "From emailed invoice to approved bill: automating accounts payable in Xero or Sage"
description: "A step-by-step look at automating supplier invoices, from the inbox to an approved, coded bill in your accounting system."
pubDate: 2026-10-27
category: "Finance ops"
kind: article
---

A supplier invoice usually arrives by email, as a PDF or a photo of a piece of paper. Someone downloads the file, types the details into Xero or Sage Accounting, and then walks it around for approval. The work is repetitive, easy to get wrong, and hard to see until month end.

## The manual process, and where the time goes

The steps are familiar. An invoice lands in a shared mailbox or someone's personal inbox. A clerk downloads it, renames the file, and keys the supplier, invoice date, invoice number, line items, VAT and cost code into the accounting system. Then they email a manager for approval, wait, follow up, and file the document somewhere that makes sense at the time.

The time goes into the handoffs, not the typing. Switching between inbox, PDF, accounting system and a spreadsheet takes a few minutes each time, and those minutes repeat for every invoice. Chasing an approval can take days. Fixing a mis-keyed supplier or a VAT line at month end takes longer than keying it correctly the first time.

Duplicate invoices get paid because nobody checks, early settlement discounts get missed because the bill sits in an inbox, and suppliers call to ask where their payment is.

Say a clerk costs R25,000 a month and works about 160 hours. If invoice admin takes 25 of those hours, that is roughly R3,900 a month of salary going into downloading, keying and chasing, before a manager touches an approval. The exact figure matters less than the pattern: the work is predictable, repetitive and measurable, which makes it a good candidate for automation.

## The automated flow, step by step

An automated accounts payable flow keeps the accounting system as the record of truth and removes the manual handoffs around it. The shape is the same whether you use Xero or Sage Accounting.

### Capture from a dedicated inbox

Create one address for supplier invoices, such as invoices@yourcompany.co.za, and tell suppliers to use it. The automation watches that mailbox, not a person. Each email and attachment is saved with a unique reference, and the original file is kept for audit.

Not every invoice will arrive there. Add a forwarding rule for the staff who still receive invoices directly, and a rule that sends emails with no attachment to an exceptions queue. A handwritten invoice should go to a person, not a guess.

### Extraction with AI

AI document extraction reads the PDF or image and returns structured fields: supplier name, invoice number, invoice date, due date, currency, line items, net amount, VAT and total. It handles layouts a fixed template would miss, including scans.

Treat extraction as a proposal, not a posting. Each field should carry a confidence score, and any field below your threshold should go to a human. Keep the original document linked to the record so whoever checks it can see the source.

### Validation against supplier and VAT rules

This is where the common errors are caught. The flow checks the extracted data against your own records and a small set of rules:

- The supplier exists and is active, or the invoice is flagged as a new supplier.
- The supplier's VAT number is present and matches the supplier record.
- The line items add up to the net amount, VAT is 15% of the net where the supply is standard-rated, and the total equals net plus VAT.
- The invoice number has not been used before for that supplier.
- The invoice date falls in the current period, or the invoice is flagged as old.
- If you use purchase orders, the quantities and prices match the order.

Each failed rule should give a clear reason. "VAT is R1,240 but 15% of the net is R1,200" tells a clerk what to check. "Validation failed" does not.

### Duplicate checks

Match on supplier and invoice number first, then on amount, date and a hash of the file. Check against open bills in Xero or Sage and against the archive of everything already processed. Suppliers resend invoices, and staff forward the same email twice. A duplicate check is cheap. A duplicate payment is not.

### Approval routing by amount

Route each bill according to your policy, not according to who is online. A simple set of thresholds is enough to start:

- Under R5,000: finance manager.
- R5,000 to R25,000: department head and finance manager.
- Above R25,000: managing director.

The approval request should carry the invoice image, the extracted fields and two buttons, approve or query. Record who approved and when. If nobody responds within a set time, escalate to the next person.

Write the thresholds down and review them once a year. Approval by amount is a policy choice, not a software setting.

### Posting a draft bill to Xero or Sage Accounting

Once approved, the flow creates a draft bill in the accounting system. The supplier is matched to an existing contact, the line items are coded to the right accounts, the VAT rate is applied, the tracking category or cost code is set, and the original document is attached.

Draft, not authorised. A person still reviews and posts, or the system posts on a schedule after a final check. Xero's API can create a bill as a draft. Sage's APIs differ by product and region, so confirm what your edition supports before you design this step. If the accounting system rejects the bill, it goes back to the exception queue with the reason attached.

Post the bill, not the payment. Payment remains a separate step with its own approval, because paying the wrong supplier is much harder to undo than correcting a draft bill.

## Where a human must stay

Automation is good at reading documents and applying rules. It is bad at context, and accounts payable is full of context. Keep people in these places:

- **New suppliers.** A person should confirm the company exists, check its registration and VAT number, and verify bank details using a phone number from an independent source, not the number on the invoice.
- **Changed bank details.** This is one of the highest-risk changes in accounts payable. A fraudster intercepts an email, sends an invoice with new banking details, and the money leaves before anyone notices. No bank detail change should be processed from an email alone. Call the supplier on a number already on file, and have a second person approve the change.
- **Exceptions.** Low-confidence extraction, an unmatched supplier, VAT that does not reconcile, a missing purchase order, a suspected duplicate, a foreign currency invoice, or an amount above the normal range. A person decides, and the reason is recorded.
- **Judgement calls.** Whether to pay early, whether to dispute a line item, and how to treat an invoice that mixes standard-rated and zero-rated supplies.

Invoices and supplier records contain personal information, and POPIA's section 19 requires appropriate, reasonable technical and organisational measures to secure it. If your extraction tool processes documents on servers outside South Africa, section 72 restricts the transfer unless the recipient is bound by adequate protection, the person consents, or another listed exception applies. Ask the vendor where processing happens and what agreement covers it. This is general information, not legal advice.

## What to measure

Measure before you change anything, then measure again on the same basis. Two numbers tell you if it is working.

**Time per invoice.** Minutes from the invoice arriving in the inbox to an approved bill in Xero or Sage. Track it invoice by invoice, then look at the median rather than the average, so that one awful invoice does not hide the pattern. The number should fall as the flow settles.

**Exception rate.** The number of invoices that need a person to investigate or correct, divided by all invoices received. Track it by reason, because the reasons tell you what to fix: a new supplier layout, a missing VAT number, a purchase order that was never raised. A rate that stays high after a month means the rules need work, not that the team is slow.

Give the new flow a month. A rising exception rate in the first two weeks is normal while suppliers adjust and the rules get tuned. Watch the trend, not a single week.

## Where to start

Start with one mailbox and one group of suppliers, not the whole ledger. Map the current steps, time a sample of invoices, and write down the approval and VAT rules you already use. Fix the bank detail change process before you automate anything, because automation will make a bad process faster. If you want a structured starting point, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
