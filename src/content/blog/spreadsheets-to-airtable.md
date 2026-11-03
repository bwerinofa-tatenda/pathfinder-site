---
title: "When to move a process from spreadsheets to Airtable"
description: "The signs your spreadsheet has become a system, and how to move it into Airtable without breaking the way your team works."
pubDate: 2026-11-03
category: "Automation"
kind: article
---

No one sets out to build a system in a spreadsheet. Someone opens a file to track one thing, a colleague adds a tab, someone else adds a column, and two years later the business runs on a workbook that nobody fully understands and everybody is afraid to change. Airtable is not a better spreadsheet. It is a small database with a readable front end, and that difference is the whole reason to move.

## The signs your spreadsheet has become a system

A spreadsheet is the right tool for a calculation. It is the wrong tool for a process that several people share, and the gap between those two jobs shows up in predictable ways.

The first sign is that more than one person needs to change the data at the same time. In a sheet that means either a shared file where people overwrite each other, or a queue that runs through one person's inbox. Neither is a working process.

Then come the copies that travel by email. A file leaves the shared drive as `budget_v4_final_JM.xlsx`, gets edited on a laptop, and returns with changes nobody can trace. By the time two versions disagree, the argument is about which file is real rather than what the numbers say.

Lookups across tabs are another sign. When a workbook has VLOOKUP or XLOOKUP formulas running between five tabs, you have built a relational database by hand, without the safeguards. One inserted column breaks the chain, and the errors are often silent until a client notices.

Status columns are the clearest sign of all. A column called Status, with a dropdown of Open, In progress, Waiting on client and Done, is a workflow. If the business depends on that column being current, the sheet is already a system, and it deserves a system's controls.

Finally, there is no audit trail. A spreadsheet records the value now, not who changed it, when, or what it replaced. If a client disputes a date, an approval or a price, the file cannot settle the question.

## What Airtable actually gives you

Airtable sits between a spreadsheet and custom software. The grid looks familiar, but underneath it the data is structured as records in tables, and that structure makes the useful parts possible.

### Linked records

A client record can hold many projects, and a project can hold many tasks. You enter the client once and link each project to that record, so a name change happens in one place instead of eleven. Lookups still exist, but they follow the links rather than depending on a fragile range.

### Views

The same table can appear as a grid for the administrator, a calendar for scheduling, a Kanban board for delivery, and a gallery for a product catalogue. Views are not copies. They are different lenses on the same records, each with its own filters, sorts and groupings, so two people can look at the same data and see what their job needs.

### Permissions

You can decide who edits, who comments and who only reads, down to specific fields on the higher plans. That matters more than it sounds. The real risk is that anyone with the link can change anything, including the formulas that hold the process together.

### Forms

A form writes straight into a table, which turns a messy email intake into a consistent record. Required fields, dropdowns and date pickers do the validation at the door instead of leaving it to whoever cleans up later.

### Automations

A status change can send an email, create a task, update a linked record or call another system. It connects to Make, n8n, Zapier and custom code when a workflow needs to reach beyond the base. The point is to remove the manual step where someone notices a change and copies it somewhere else.

### Interfaces

An interface is a purpose-built page on top of the base, with only the fields a role needs and none of the ones it does not. A warehouse clerk sees a stock count screen. A director sees a summary. Neither has to learn the full table.

## A migration plan that holds up

Moving a live process is not an import. It is a small change programme, and the order matters.

**1. Map the entities.** Before you open Airtable, list the nouns in the process: clients, projects, quotes, invoices, suppliers, stock items, staff. Each noun becomes a table, and each attribute becomes a field. If two nouns have a one-to-many relationship, that is a link, not a repeated column. This step is usually an afternoon with a whiteboard and the person who actually runs the process.

**2. Clean the data before it travels.** Duplicates, inconsistent client names, dates stored as text and blank status fields all arrive intact if you import carelessly. Decide the format for each field, fix the worst records, and keep a note of what you changed. It is far easier to clean a spreadsheet than to hunt the same mess inside a new base.

**3. Link the records.** Import the parent tables first, then the child tables, and match on a stable key such as an account number rather than a name. Keep the old spreadsheet reference in a field during the transition, so any record can be traced back to the original row.

**4. Build views per role, not per table.** Ask each person how they start their day and what they need to see first. The dispatch view and the finance view may sit on the same records but should not look the same. A view that tries to serve everyone usually serves nobody.

**5. Run in parallel for a short period.** Keep the old sheet alive for two to four weeks while people learn the new one, but stop editing it as the source of truth on a fixed date. Parallel running that drags on becomes two systems, two versions of the truth and a team that trusts neither. Name one owner for the cutover and a date when the old file goes read-only.

## When not to move

Airtable is not the answer to every spreadsheet, and pretending otherwise wastes money.

If one person owns the data, nobody else needs to see it, and the calculations are simple, a spreadsheet is cheaper and faster. Moving it adds a login, a subscription and another place where something can break, for no gain in control.

Heavy financial modelling belongs in a spreadsheet. A model with scenarios, debt schedules, circular references and sensitivity tables needs a calculation engine, and a database is not one. Keep the model where it is and move only the inputs and outputs that other people need to see, such as the approved budget or the invoice summary.

The same applies to work that is mostly free text and one-off analysis. Structure has a cost, and it only pays back when the same records are used repeatedly by more than one person.

## Access control and POPIA

Airtable lets you control who can edit, comment or read, and on higher plans you can restrict access to specific fields, which supports the access control side of the security safeguards that section 19 of POPIA requires. This is general information, not legal advice.

## Where to start

Pick the process that hurts most, not the one that looks most impressive, and move that single workflow first. Give it a named owner, a clean data set and a cutover date, and keep the old sheet read-only once the team has settled in. Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap, and it can tell you whether Airtable is the right home for that workflow or whether the sheet should stay where it is.
