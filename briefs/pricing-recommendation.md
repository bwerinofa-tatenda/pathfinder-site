# Pricing recommendation (applied to the site 2026-11-12)

Recorded 2026-11-12. The owner chose these figures on 2026-11-12 and the site carries them as of
`734461e`. The rest of this file is the recommendation as it was written, before that. When the owner settles the figures, apply them in one change to `/pricing`
(`src/pages/pricing.astro`, the `plans` list and the FAQ answers), the service pages
(`src/data/services.ts`, each `price`) and both landers (`src/components/Lander.astro` and the
`description` props of `ai-audit-south-africa.astro` and `automation-agency-south-africa.astro`).
Grep for `R5,000`, `R10,000`, `R3,000`, `R2,000` and `R250` to find every place.

| Item | Now | Recommended | Reasoning |
| --- | --- | --- | --- |
| AI Readiness Assessment | R5,000 | R15,000 | No consultant-led comparable found. A week of senior work with a refund guarantee, still a modest entry point next to R50,000+ builds. |
| Design, build and deploy | from R10,000 | from R35,000 | Below the one firm that publishes "R50,000 upwards" for custom builds, inside another's R5,000 to R75,000 lean range. R10,000 is about 10 hours of a mid-rate freelancer. |
| Revenue engine audit | R3,000 | R12,000 | Agency RevOps retainers start around R45,000 a month. |
| Fractional AI lead | R2,000 a month | from R15,000 a month | Top of the R5,000 to R15,000 "managed AI" range; it includes build time. |
| Support only | from R250 a month | from R2,500 a month | Platform run costs alone are R1,500 to R6,000 a month. |

All prices are assumed to exclude VAT, which the owner has not yet confirmed.

## What the competitor check found (2026-11-12)

Three web searches. Little is published in Rand, and most figures come from vendors' own pricing
pages, several of them small sites. Treat them as rough reference points, not market rates.

- Custom builds: one SA firm says "R50,000 upwards once-off"
  (https://horizonai.pages.dev/blog/ai-automation-cost-south-africa); another lists R5,000 to
  R75,000 per workflow (lean tier) and R60,000 to R350,000 (premium)
  (https://lekkelogic.pages.dev/pricing).
- Managed AI systems: R5,000 to R15,000 a month (horizonai, above).
- RevOps retainers: MO Agency from about R45,000 a month, most clients R65,000 to R110,000
  (https://www.mo.agency/blog/how-much-does-revops-cost-in-south-africa).
- Freelancers (SA-based Make, Zapier, n8n on Upwork): US$45 to US$100 an hour, roughly R800 to
  R1,800 (https://www.upwork.com/hire/integromat-freelancers/).
- Running costs: R1,500 to R6,000 a month for a typical SME workflow, separate from the build
  (https://digitalzap.pages.dev/blog/workflow-automation-roi.html).
- AI readiness assessments: no Rand price found for a consultant-led one; the only listed price
  is a self-serve tool at US$397 (https://www.capterra.co.za/software/1107979/Elevates-ai).

Before applying, it is worth asking two or three SA firms for fixed-price quotes on a comparable
scope, since no independent survey turned up.
