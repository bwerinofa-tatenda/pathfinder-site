# S2: mute the contact details (2026-11-12)

The owner wants the contact details off the site for now, muted and not removed: the values stay
in `src/config.ts`, and one setting brings every one of them back. The site must not break: the
contact form and the careers button keep working.

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`
(branch `revamp`).

## Rules

- Edit only the files named below. No refactoring, no formatting changes, no other copy.
- No git writes, no build, no `npm install`, no servers, no browser, no deploy.
- Read a file with Read before you edit it; edit with Edit; search with Grep. Never open
  `.env.prod` or `.env.staging`.
- Keep the typographic apostrophe (’) where the source has it. No en dash, no double hyphen, no
  em dash in copy.
- The muting pattern, everywhere: the CURRENT markup stays, unchanged, in the `true` branch of
  `site.showContactDetails`; the muted version is the `false` branch. Nothing is deleted.
- If a string below does not match the file, leave that item, and say so in the report.

## 1. The setting: `src/config.ts`

Add to `site`, directly after `legalUpdated`:

```ts
  // The email, company details and Information Officer are not confirmed yet, so the site
  // hides them. Set to true to show them again; the values above stay as they are.
  showContactDetails: false,
```

## 2. Where each detail is muted

`src/components/Footer.astro`

- Line 41, the `footer-mail` link: render it only when `site.showContactDetails` is true.
- `facts` (lines 29 to 33): when `site.showContactDetails` is false, `facts` is an empty array.

`src/pages/contact.astro`

- Lines 35 to 39, the `<div class="direct">` block ("Or email us"): render it only when
  `site.showContactDetails` is true. The form stays exactly as it is.

`src/pages/company/careers.astro`

- Line 71, the `<p class="small">`. True branch: as it is. False branch:
  `<p class="small">We use what you send only to consider you for a role, as set out in our <a class="text-link" href="/privacy">privacy notice</a>.</p>`
  The `applyHref` button stays as it is.

`src/pages/cookies.astro`

- Line 20. False branch:
  `<p>Use our <a href="/contact">contact page</a>. See also our <a href="/privacy">privacy notice</a>.</p>`

`src/pages/privacy.astro`

- Line 11. False branch:
  `<p>{site.legalName} is the responsible party for the personal information described in this notice.</p>`
- Line 12. False branch:
  `<p>You can reach our Information Officer through our <a href="/contact">contact page</a>.</p>`
- Line 35: only the words `Email <a href={`mailto:${site.email}`}>{site.email}</a>` change. False
  branch: `Contact us through our <a href="/contact">contact page</a>`. Put the ternary inline in
  the paragraph, so the rest of the sentence is written once.

`src/pages/terms.astro`

- Line 11. False branch:
  `<p>This website is run by {site.legalName}. You can contact us through our <a href="/contact">contact page</a>.</p>`

If `placeholder` or `site` becomes unused in a file because of this, it does not: the true branch
still uses it. Leave the imports.

## Done when

1. Grep `src` for `site\.email|placeholder\(` and list every match with its file and line; each
   one is in a true branch, or in `contact.astro`'s form, or in `careers.astro`'s `applyHref`.
2. Grep `src` for `showContactDetails` and list every match.
3. `git status --short` lists only the files above and your report.

## The report

Write `briefs/reports/s2.md`: the files changed, anything you did not do with the reason, and the
three results. Reply with a five-line summary.
