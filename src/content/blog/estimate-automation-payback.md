---
title: "How to estimate the payback of an automation before you build it"
description: "A simple method to put a Rand figure on an automation before you spend anything, including the costs people forget."
pubDate: 2026-10-08
category: "Strategy"
kind: article
---

Most automation proposals are approved on a feeling: the work is slow, the team is tired, the demo looked good. Then the invoice arrives and nobody can say whether the thing paid for itself. You can avoid that with four numbers from last month and one division.

## Measure the work as it is today

Start with the process, not the tool. Take last month's records and write down four numbers.

- **Volume.** How many items went through? Invoices, orders, tickets, claims. Use a real month, not a busy week.
- **Minutes per item.** Time ten items from start to finish. Include the lookup, the checking, the keying and the filing.
- **Errors per month.** Count the credit notes, corrections, duplicate payments and repeat calls, then estimate the minutes each one takes to fix. A count is more useful than a rate because it goes straight into the calculation.
- **Cost per hour.** Take the person's full monthly cost, including salary, payroll costs and overhead, and divide by the hours they actually work. If the full cost is R25,000 for 160 hours, the rate is about R156.

If you cannot measure every item, measure ten.

## A worked example, with invoices

Picture a 40-person wholesaler in Gauteng. It receives 600 supplier invoices a month, and a clerk spends about 6 minutes on each: opening it, matching it to a purchase order, checking the totals and keying it in.

At 600 invoices and 6 minutes each, the work takes 3,600 minutes, or 60 hours a month. If the clerk's full cost is R25,000 for 160 hours, that is about R156 an hour, so the time is worth about R9,360 a month.

Now add errors. Say 15 invoices a month have a wrong supplier number, a missing approval or a price that does not match the order. Each takes half an hour to trace and fix: 7.5 hours, or about R1,170. The baseline is about R10,530 a month.

Suppose an invoice automation is built. The first version matches 450 invoices to purchase orders and leaves 150 for the clerk. The 150 still take 6 minutes each, so 15 hours. Someone also spends about 40 seconds checking each of the 450 automated invoices, which is 5 hours. Handling falls to 20 hours. Errors fall from about 15 a month to 6, so rework falls to 3 hours.

Running costs are R2,000 a month for the subscription, R1,000 a month for support, and 3 hours of an internal owner's time at R156, or R468. That is R3,468 a month. The build is quoted at R40,000, and change management adds R8,000 for training and a few weeks of running both methods. The one-off cost is R48,000.

Net benefit is R10,530 minus R3,120 for 20 hours, minus R468 for 3 hours, minus R3,468 in running costs. That is R3,474 a month. Payback is R48,000 divided by R3,474, or 13.8 months. Round it to 14.

That is not a triumphant number. At 14 months the project is worth doing if the process will run for years and the error cost is real. It is not worth doing if the accounting system is being replaced next year.

| Line | Amount |
|---|---|
| Time on invoices today: 60 hours at R156 | R9,360 |
| Error rework today: 7.5 hours at R156 | R1,170 |
| **Baseline cost** | **R10,530** |
| Handling after automation: 20 hours | R3,120 |
| Error rework after automation: 3 hours | R468 |
| Subscription and support | R3,000 |
| Internal owner: 3 hours | R468 |
| **Net monthly benefit** | **R3,474** |
| One-off build and change management | R48,000 |
| **Payback** | **13.8 months** |

## Benefits beyond time

Fewer errors is the easiest benefit to count and the one most often left out. Go through last quarter's credit notes and duplicate payments. Add the hours spent fixing them, the bank charges, the supplier calls and any interest on an overpayment. If an error reaches a customer, add the rework and the apology, not the damage to the relationship, which you cannot count.

Faster cash needs care. If you invoice R2 million a month and automation lets you send invoices three days earlier, about R200,000 arrives three days earlier. That is a timing gain, not profit. It is worth something only if it reduces overdraft interest or helps you avoid a loan. Ask your accountant for a monthly Rand figure, or leave it out.

Better work is a real reason to automate and a poor number to bank. If the saved hours clear a backlog, serve more customers or free someone for better work, say so. Do not add a Rand value unless you can point to a hire you will not make, overtime you will not pay, or work you can now take on. Otherwise it is a hope, not a benefit.

## Costs people forget

Most business cases count the build and forget the running costs.

- **Subscriptions.** Tools charge per user or per operation, and the bill grows with volume. Check the tier above yours. A free tier stops being free when you need a second user or an audit trail.
- **Maintenance.** Suppliers change invoice layouts, banks change statement formats, and someone has to fix the mapping. Budget a few hours a month even when nothing is wrong.
- **Exceptions.** The automation handles the clean items. The messy ones still take time, and may take longer because they wait in a queue. If most items are exceptions, you automated the easy part and kept the hard part.
- **Change management.** Training, new instructions, a month of double running and the person who quietly keeps the old spreadsheet. This cost lands on your best people.
- **Data and integration.** Clean supplier names, account codes and duplicate records before the build. Connecting to an old accounting system can cost more than the automation.
- **Your own time.** Specifying, testing, signing off and chasing. Put an hourly cost on it, even if nobody sends you an invoice.

## The payback formula

Monthly net benefit = time saved + error costs avoided + cash benefit, minus subscriptions, support and internal time.

Payback in months = one-off cost divided by monthly net benefit.

Three rules keep it honest. Use the full cost of a person's time, not basic salary. Subtract running costs before you divide. Then run a pessimistic case: half the time saved and twice the build cost. If it still works, you have a strong case; if it only works in the optimistic case, you have a hobby.

Decide what payback you will accept before you see the number. A simple policy is 12 months for a core process, 18 at the outside for a small internal tool, and anything longer needs a reason that is not "it would be nice".

## When to walk away

Some automations should not be built. Before you build, sort last month's items into those a rule could handle and those that needed judgement. Walk away, or fix the process first, when any of these is true.

- **You cannot measure the baseline.** If volume, minutes and errors are guesses, the payback is a guess with a decimal point.
- **The payback is longer than the process will last.** A new accounting system, a merger or a move can wipe out the benefit before month 14.
- **Most items are exceptions.** If the clean cases are few and the judgement cases are many, you automate the easy part and leave the cost.
- **The benefit depends on behaviour you cannot enforce.** If staff still email PDFs and print them, the automation sits beside the old process, not in place of it.
- **The real problem is upstream.** A bad purchase order form or a supplier who sends statements instead of invoices will still be a problem after the build.
- **Nobody will own it.** An automation without an owner becomes an orphan with a subscription.
- **The only benefit is better work.** If no hire is avoided, no overtime falls and no revenue follows, the case is a preference, not an investment.

## Where to start

Pick one process and gather last month's volume, minutes per item, error count and full hourly cost. Put the numbers in a spreadsheet, subtract the running costs, and divide the one-off cost by the monthly net benefit. If you want a second pair of eyes on the assumptions, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap with documented return estimates. Do the arithmetic before you approve a build, not after.
