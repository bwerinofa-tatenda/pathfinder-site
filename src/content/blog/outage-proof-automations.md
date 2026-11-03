---
title: "Building automations that keep working through outages"
description: "Load-shedding, flaky internet and API downtime will happen. Here is how to design automations that pause, retry and recover instead of losing work."
pubDate: 2026-10-24
category: "Automation"
kind: article
---

An automation that only runs while one office PC is switched on is not really an automation. It is a habit that depends on a machine, a plug and a fibre line all behaving at once. The fix is not more monitoring: it is designing the workflow so that a failure pauses the work instead of destroying it.

## The office PC is a single point of failure

Picture a 30-person distributor in Gqeberha. Someone built a script that reads orders from a spreadsheet every hour and posts them into the accounting system. It runs on the reception PC because that is where the spreadsheet lives. For a while it works. Then the power goes during a storm, the machine restarts, and the scheduled task never comes back. Nobody notices for weeks because the invoices still get sent by hand, just later and with more mistakes.

Even when the PC stays on, an office connection drops. A laptop sleeps. An update reboots the machine at the wrong moment. A staff member unplugs it to move a desk. Each of these is ordinary, and each one silently stops the work. Load-shedding is the obvious local example: the power goes and the process dies halfway through a batch.

The deeper problem is that the machine holds three things at once: the schedule, the credentials and the record of what has already run. Lose the machine and you lose all three. That is why "just put it on a spare laptop" only moves the risk.

## Host the workflow where the work happens

Cloud hosting means the workflow runs on a machine you do not own, in a data centre with its own power and connectivity. Your office can go dark and the process keeps running, or at least keeps its place in line. The scheduler, the connection details and the run history live somewhere other than a reception desk.

Hosting is not magic. The platform can have an outage too, and the systems you connect to can fail. The point is not to avoid failure. The point is to make failure recoverable without someone driving to the office.

It also helps when staff change. If the person who built the script leaves, a hosted workflow with a named owner and a visible run history can be picked up by someone else. A scheduled task on a PC that nobody documents is much harder to inherit.

## Queues turn a crash into a delay

A queue is a waiting line for work items. Instead of the workflow grabbing a record and hoping for the best, it places the record in the queue and a worker takes it when it can. If the worker stops, the item stays in line. Nothing is lost and nothing is left half done.

Queues also absorb a spike. If a supplier sends 400 orders at once, they wait their turn instead of overwhelming the accounting system. The queue becomes the buffer between a fast source and a slow destination.

Use a queue wherever a step writes something important: an invoice, a payment instruction, a message to a customer. For a simple internal tidy-up, such as renaming a file, a queue is overkill. The test is simple: if losing this item would mean asking someone to redo work, it belongs in a queue.

## Retries need rules

A retry is only useful if it is patient. Retry with a gap, and make the gap longer each time: a minute, five minutes, half an hour. This is often called exponential backoff, and the name is the only complicated part. A tight loop of retries can look like an attack to the system you are calling, and it can turn a short outage into a longer block.

Set a limit. After five or six attempts, stop and move the item to a parking bay, sometimes called a dead-letter queue. Alert the owner and keep the original data so the item can be replayed once the problem is fixed. A retry that never gives up is not resilience. It is a queue that grows forever and hides the fact that something is broken.

## Idempotency: the same step twice must be safe

Idempotency sounds like a word from a textbook. The idea is simple: running the same step twice must not produce a second result. A customer gets one invoice, not two. A message goes out once, not five times. A payment is collected once.

Say an invoice sync fails after the invoice has been created but before the confirmation comes back. The workflow does not know whether the write landed. Without a guard it tries again and the customer gets two invoices. With a guard, the second attempt sees the first one and stops.

The usual guard is a key from the source system, such as the order number, stored alongside a record of what was already processed. Before writing to the destination, the workflow checks the key. If it exists, the step is skipped. Where the destination supports it, send a deduplication key with the request and let the other system enforce the rule. Either way, the decision is made before the second copy can be created, not afterwards.

## Make a named person responsible

An alert sent to a shared inbox is not an alert. It is a hope. Choose a named person, and a named backup, for each workflow. Tell them what a failure means and what to do in the first ten minutes.

A good alert answers four questions: which workflow failed, which record was involved, what was expected to happen, and what the person should do next. A link to the failed run is worth more than a paragraph of log text.

Also alert on silence. A workflow that stops running sends no error at all. A daily check such as "was there at least one successful run in the last 24 hours" catches the case where the scheduler died, a token expired or someone switched the scenario off. Some platforms call this a heartbeat or a watchdog. The name matters less than having it.

## A short failure-mode checklist

Write these answers down before go-live. Then test one of them on purpose and see who gets the alert.

| What breaks | What should happen | What to check |
|-|-|-|
| The source system is down | Hold the request and retry with backoff for a set window. If it still fails, park the item and alert the owner. Never write half a record. | Last successful sync, API status, credentials |
| The destination is down | Keep items in the queue and retry. Before replaying, check the idempotency key so nothing is sent twice. | Queue depth rising, error code, vendor status page |
| The data is malformed | Reject the single record, not the whole batch. Send it to a review queue with the raw payload, and let valid records continue. | Which field failed, the source row, who owns the fix |
| The workflow stops silently | A heartbeat check alerts the named owner. | Scheduler, token expiry, scenario switched off |

Malformed data deserves special care because it is the failure most likely to be blamed on the automation. A missing customer number or a date in the wrong format should stop one item and produce a clear message. It should not stop the other 300 items in the batch, and it should not be quietly rounded or guessed.

## Where to start

Start with the workflow whose failure would cost you the most, and write down what should happen when its source, destination or data breaks. Then test one of those failures on purpose and see who gets the alert. If you would like help deciding which processes to protect first, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
