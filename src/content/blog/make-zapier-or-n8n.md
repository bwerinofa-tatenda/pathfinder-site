---
title: "Make, Zapier or n8n: choosing an automation platform"
description: "An honest comparison of the three most common automation platforms, and how to choose based on your team and your data."
pubDate: 2026-10-15
category: "Automation"
kind: article
---

Most automation comparisons turn into feature lists, which does not help a small team choose. Make, Zapier and n8n all connect the apps a business already uses. The differences that matter are how you build a workflow, how the vendor charges, where the data goes and who looks after it.

## Start with the process, not the platform

Before comparing tools, write down the process you want to automate. Note the apps involved, the decisions a person makes and how often it runs. A weekly reminder email and a quote-to-invoice process that touches four systems are not the same problem.

All three can trigger on an event, read and write data, call an API and run steps in sequence. The choice comes down to complexity, cost, data sensitivity and who will own the workflow.

## Make: visual building for messier processes

Make lays out a scenario on a canvas, with modules connected by lines, so you can see data flowing between steps. Routers split the flow into branches, filters decide which branch runs, and iterators and aggregators handle lists. For a process with conditions, several systems and data to reshape, that picture is easier to reason about than a long list.

Make is no-code, but it expects more from the builder. The first scenario takes longer than a simple Zap, and a badly documented one is difficult to pick up. The payoff is control: you can handle edge cases, transform values and build error paths.

Make charges by usage, counted per module action, so each module that performs an action adds to the bill. A scenario that loops over many records can use a lot of that allowance in one run.

## Zapier: the shortest path to a working automation

Zapier is the easiest of the three to start with. A Zap is usually a trigger followed by one or more actions, and the editor asks for the minimum needed to connect two apps. Its app library is the largest, which matters when your stack includes niche or older tools.

That simplicity is a real advantage. A non-technical manager can build a working Zap in an afternoon, test it and hand it over with a short note. For routine work such as adding a form submission to a CRM, Zapier is often the quickest route.

The limits appear when the logic gets untidy. Zapier supports filters, paths and formatting, but a process with several branches, repeated steps over a list and careful data mapping becomes harder to read and maintain.

## n8n: open source, self-hosted and closer to code

n8n is the most technical of the three, and that is the point. It is open source, and you can run it on your own server, in your own cloud account or in your office. n8n's hosted version is available if you would rather not run the infrastructure.

The editor is node-based, like Make, but n8n gives you more room to write code. A Code node accepts JavaScript or Python, an HTTP Request node can call almost any API, and expressions let you work with data directly. Custom logic does not force you to another tool.

n8n's app library is smaller than Zapier's, though the HTTP node covers most gaps and community nodes fill some of them. Test community nodes before relying on them. The bigger trade-off is maintenance: a self-hosted instance is only as reliable as the person who looks after it. If nobody owns that work, self-hosting costs more than the price list suggests.

## What the pricing models reward

The pricing model decides which kind of automation is affordable. Zapier charges per task, so cost follows the number of actions that run. A long Zap that runs constantly consumes tasks quickly.

Make counts module actions, so cost follows the number of modules that execute. Branching, looping and error handling add operations. This suits complex logic at modest volume.

n8n's hosted version charges per execution, so one run counts once regardless of node count. Self-hosted n8n has no per-execution fee, but you pay for a server, backups and the person who looks after it. Prices change, so ask each vendor for a current quote based on your expected volume.

## Data residency, POPIA and section 72

POPIA is the Protection of Personal Information Act 4 of 2013, enforced by the Information Regulator. Section 72 restricts transferring personal information outside South Africa unless the recipient is bound by adequate protection through law, binding rules or an agreement, the person consents, or another listed exception applies. Many AI and SaaS tools process data abroad.

Zapier and Make run in the vendor's cloud, so personal information may be processed outside South Africa depending on the region, the apps and the vendor's sub-processors. A data processing agreement can help you meet section 72, but it must provide adequate protection; check where the data is stored and who can access it.

Self-hosted n8n changes the picture. If you run it on infrastructure you control in South Africa, the workflow data can stay in your environment, subject to your backups and support arrangements. That can remove one cross-border transfer from the chain.

It does not settle your POPIA obligations on its own. You still need the security safeguards required by section 19, a plan for notifying the Regulator and affected data subjects under section 22 after a compromise, and a clear view of every external API the workflow calls.

Picture a 25-person insurance broker in Bloemfontein. It may keep its workflow engine in-house and still send customer data to a foreign AI service. Sending data to that service remains a cross-border transfer.

This is general information, not legal advice.

## Who maintains it

Every automation needs an owner after launch. With Zapier and Make, the vendor runs the platform, but your team owns the Zaps or scenarios, the app connections and the response when a step breaks. Write down who is responsible and where the workflow is documented.

Self-hosted n8n shifts more work in-house. Someone has to patch the server, upgrade n8n, manage the database, keep backups and handle security. That can be an IT person, a managed service provider or a consultancy, but it cannot be nobody. The hosted version removes the server work while leaving workflow ownership with you.

This is often the deciding factor. A platform that fits the process but has no maintainer will fail quietly, while a slightly less elegant platform with a clear owner is the better business choice.

## How they compare

| Question | Make | Zapier | n8n |
| - | - | - | - |
| Best fit | Complex, multi-step processes | Simple processes, widest app choice | Technical teams wanting control or self-hosting |
| How you build | Visual canvas of modules | Linear trigger and action steps | Node-based workflows with code options |
| App coverage | Broad | The largest of the three | Good, smaller than Zapier, API-extensible |
| Branching and data | Strong routers, filters and iterators | Filters and paths, simpler mapping | Strong branching, expressions and code |
| Code steps | Limited, depending on plan | Available, but not the main strength | JavaScript and Python |
| Hosting | Vendor cloud | Vendor cloud | Self-hosted or vendor cloud |
| Pricing shape | Per module action, free tier | Per task, free tier | Per execution in cloud; infrastructure and time if self-hosted |
| Maintenance | Vendor runs it, you own scenarios | Vendor runs it, you own Zaps | You run the server if self-hosted |
| Data residency | Vendor regions and terms | Vendor regions and terms | Self-hosted: you choose; cloud: vendor regions |

## A short decision guide

Choose Zapier when the process is simple, the apps are common and the builder is not technical. It is also the right first stop for a quick result.

Choose Make when the process has real branching, several systems and data that needs cleaning or reshaping between steps. It suits an operations person who will learn the canvas and document what they build.

Choose n8n when you have someone who can run a server, when volume makes usage-based pricing painful, or when data residency requires the workflow to stay in your environment. It is also the natural choice when custom code is central.

If none of those fits, start with the simplest platform that can handle the process and revisit the decision when volume or complexity changes. Running three platforms at once is a maintenance problem disguised as flexibility.

## Where to start

Pick one process that already costs your team time each week, note every step and system it touches, and choose the platform that fits the person who will maintain it. Then build one workflow, run it alongside the manual process, and fix what breaks before adding the next one. If you want help choosing that first process, Pathfinder's AI Readiness Assessment is a fixed-fee review that produces a prioritised automation roadmap.
