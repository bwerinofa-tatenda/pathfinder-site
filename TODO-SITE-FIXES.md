# Pathfinder site — manual fix checklist

**Purpose:** fix the contact form, the dead email link, the missing lead capture, and put the site on a real domain.

**Last updated:** 1 December 2026

---

## Current state

| Item | Status |
|---|---|
| Live site | `https://pathfinder-site-ten.vercel.app` |
| Vercel project | `pathfinder-site`, team `tbwerinofa263-5241` |
| Source folder | `pathfinder-site/`; `revamp` is the working branch and `master` is production |
| Site email in code | `PUBLIC_CONTACT_EMAIL` set to `pathfindertechnologies01@gmail.com` |
| Email domain | **Still unregistered**. The Gmail address is the temporary public contact address; do not use `hello@pathfinder-technologies.io` |
| Booking link | `PUBLIC_BOOKING_URL` set to `https://cal.com/pathfinder-technologies-lixgqx/30min` |
| Contact form | Web3Forms live with an access key; falls back to `mailto:`; shows a setup notice only when neither is set |
| Vercel domain | None attached; the `vercel.app` URL is live |
| Vercel env vars | All four set for Production and Preview |
| Vercel database | None (optional later) |
| Vercel Git connection | Connected to `bwerinofa-tatenda/pathfinder-site`; production branch `master`; push-to-deploy verified |
| Canonical URL in code | `PUBLIC_SITE_URL` = `https://pathfinder-site-ten.vercel.app`; change it when a custom domain is attached |
| GitHub repo | `bwerinofa-tatenda/pathfinder-site` (private); `master` is default. An earlier copy remains at `tatenda-dev/pathfinder-site` |

**Done without paying (27 Nov–1 Dec 2026):**

- [x] Canonical tags, the sitemap and social preview URLs point at the live Vercel URL, not the dead domain
- [x] `PUBLIC_SITE_URL` support, so the final domain is one env var and a redeploy
- [x] `robots.txt` is generated at build time and lists the sitemap
- [x] Dead `mailto:` references removed; no `mailto:null` in the built HTML
- [x] Contact form is Web3Forms-ready and has a `mailto:` fallback when an email is configured
- [x] Booking link is env-driven; the live Cal.com page has available times
- [x] Private GitHub repo created and both `revamp` and `master` pushed
- [x] Vercel env vars set for Production and Preview
- [x] Production deployed; all 42 sitemap pages return 200 with the live email and booking link
- [x] Live form tested in a real browser: Web3Forms returned 200 JSON and the page showed the success message
- [x] Vercel Git connected to `bwerinofa-tatenda/pathfinder-site` with `master` as production branch
- [x] First push to `master` auto-deployed production (deployment `dpl_rkN6aUJgzUzcWMNJFWZC755EfHyt`)
- [x] Commit authors switched to the GitHub noreply address, so Vercel can map them to the connected GitHub account
- [x] SEO, contact and booking changes deployed to production and verified live
- [x] Email signature and sales email updated to the Gmail address and live URL
- [x] Corrected the public address to `pathfindertechnologies01@gmail.com` and updated it in Vercel Production and Preview

**Still to do — free (no payment):**

- [ ] Check the Gmail inbox and spam for the Web3Forms test lead(s) named `AUTOMATED TEST - ignore` (the public address is now `pathfindertechnologies01@gmail.com`)
- [ ] Optional: submit the form from a phone, test with JavaScript disabled, and make a real Cal.com test booking
- [ ] Optional: create Neon + Resend for database-backed lead storage

**Still to do — paid or deferred:**

- [ ] Buy the domain (`.co.za` at xneelo, or `.io` at Porkbun)
- [ ] Create the mailbox on the real domain
- [ ] Point DNS at Vercel and attach the custom domain
- [ ] Set `PUBLIC_SITE_URL` to the real domain and redeploy
- [ ] Replace the Gmail address and `vercel.app` URL in the email signature and sales email with the domain address
- [ ] Decide whether to keep the duplicate `tatenda-dev/pathfinder-site` repo as a backup or remove it

**What "done" looks like:**

- [x] The current live URL loads with a valid certificate
- [x] The contact form shows a success message after a real browser submit
- [x] "Book a discovery call" opens a working Cal.com page with availability
- [x] Canonical URLs, sitemap and social preview image use the configured site URL
- [x] Pushing to the production branch deploys automatically
- [ ] `https://yourdomain.co.za` loads with a valid certificate
- [ ] `hello@yourdomain.co.za` receives and sends mail
- [ ] The contact form emails you and shows a success message (delivery still to confirm)
- [ ] Canonical URLs, sitemap and social preview image use the real domain

**Two kinds of work:**

- **Manual (you):** payments, account creation, DNS, verifying email delivery.
- **Code (me):** the site code is ready; the free setup, deployment, Git connection and live checks are done.

**Time estimate:** the free work is done. The remaining work is the paid domain/mailbox phase; DNS and email verification need time to propagate.

**How to read this:** you do **not** need every checkbox. Each phase has options A/B/C — pick one and ignore the rest. The quick path below is the minimum.

---

## Quick path (recommended)

The free launch is complete:

1. **Live site** — `https://pathfinder-site-ten.vercel.app`
2. **Contact form** — Web3Forms key set in Vercel; tested from a browser
3. **Booking** — Cal.com link set; the page has available times
4. **Email** — `pathfindertechnologies01@gmail.com` shown in the footer, contact page, careers and legal pages
5. **Git** — Vercel is connected to `bwerinofa-tatenda/pathfinder-site`; `master` is production

The paid path, when you are ready:

1. **Buy the domain** — `pathfinder-technologies.co.za` at xneelo, R110/year. See [Phase 1](#phase-1--register-the-domain).
2. **Point it at Vercel** — add the domain in Vercel, then add the A/CNAME records at xneelo (or move DNS to Cloudflare first for easier automation). See [Phase 2](#phase-2--point-the-domain-at-vercel).
3. **Create the mailbox** — Zoho Mail Free, `hello@yourdomain.co.za`. See [Phase 3](#phase-3--set-up-hello).
4. **Switch the site over** — set `PUBLIC_SITE_URL` and `PUBLIC_CONTACT_EMAIL`, redeploy, then update the signature and sales email. See [Phase 6](#phase-6--set-the-sites-environment-variables).
5. **Re-run the acceptance test** — [Phase 9](#phase-9--test-everything).

---

## What can be automated

Legend: ✅ I can do it · 🟡 one manual step first · ❌ you must do it

| Phase | Automatable | What remains manual |
|---|---|---|
| 0. Decisions | ❌ | Choosing the domain, mailbox, form and booking tool |
| 1. Domain | 🟡 | Payment, registrant details, CAPTCHA. `.io` at Porkbun can be bought through its API after you fund the account and create a key. `.co.za` at xneelo is manual. |
| 2. Vercel + DNS | ✅ / 🟡 | Attaching the domain to Vercel is automated. DNS is automated if DNS is hosted at Cloudflare or Porkbun; at xneelo it is manual, or one zone-file import. |
| 3. Email | 🟡 | Account signup, Zoho verification click, mailbox creation. DNS records are automated if DNS is API-managed. Inbox send/receive testing is manual on Zoho Free (no IMAP); it can be automated with Zoho Mail Lite or Porkbun Email. |
| 4. Cal.com | ✅ | Account and event type exist; availability can be changed in Cal.com. |
| 5. Web3Forms | ✅ | Account, form and key exist; the live form returned success. Inbox delivery is still to confirm. |
| 6. Env vars | ✅ | Done for Production and Preview. |
| 7. Deploy | ✅ | CLI deploy and push-to-deploy to `master` are both verified. |
| 8. Git | ✅ | Connected to `bwerinofa-tatenda/pathfinder-site`; no manual step left. |
| 9. Tests | ✅ / 🟡 | DNS, TLS, HTTP, canonical, sitemap, robots, links, form POST and 404 checks are automated. Inbox delivery and a real booking are manual unless we add inbox API access or Playwright. |
| 10. Database | 🟡 | Neon and Resend signup plus API keys. Project, database, table, env vars, function, deploy and row check are automated. |

**Practical split:** I can do about 80–90% of the technical work. You handle payments, account creation, OAuth consent, and copying two or three keys.

**Cheapest path with high automation:** keep the `.co.za` at xneelo and move DNS to Cloudflare (free). You create the Cloudflare account and change the nameservers at xneelo; after that I can manage every DNS record through the Cloudflare API.

**Maximum automation:** register a `.io` at Porkbun. Its API can register the domain, manage DNS, and set up email forwarding or real mailboxes, so almost nothing needs the control panel.

---

## Phase 0 — Choose your setup

Make these four decisions before touching anything.

### Domain

- [ ] **A. `.co.za` — R110/year** (recommended for a South African business)
- [ ] **B. `.io` — ~R368 first year, ~R911/year after**
- [ ] **C. No domain — stay on `pathfinder-site-ten.vercel.app`** (R0)

### Mailbox

- [ ] **A. Zoho Mail Free — real `hello@` mailbox** (R0, recommended)
- [ ] **B. Cloudflare Email Routing — forward `hello@` to Gmail** (R0, requires Cloudflare DNS)
- [ ] **C. Gmail only** (R0, no custom address)

### Contact form

- [ ] **A. Web3Forms Free — 250 submissions/month** (R0, recommended)
- [ ] **B. Database path — Neon + Vercel Function + Resend** (R0 at low volume, more setup)

### Booking

- [ ] **Cal.com Free — 1 user, unlimited bookings** (R0)

### Recommended minimum

| Piece | Choice | Cost |
|---|---|---|
| Domain | `.co.za` | R110/year |
| Email | Zoho Mail Free | R0 |
| Booking | Cal.com Free | R0 |
| Contact form | Web3Forms Free | R0 |
| Hosting | Vercel Hobby | R0 |
| **Total** | | **R110/year** |

---

## Phase 1 — Register the domain

### Option A: `.co.za` at xneelo (recommended)

- [ ] Go to <https://xneelo.co.za/domains/>
- [ ] Search for `pathfinder-technologies.co.za`
- [ ] If taken, try `pathfindertechnologies.co.za`
- [ ] If both are taken, try `pathfinder.tech`, `pathfinder.africa`, or `pathfinder-technologies.com`
- [ ] Register the available name
- [ ] Use your real business details (registrant contact)
- [ ] Turn on **auto-renew**
- [ ] Save the control-panel login in your password manager
- [ ] Note the exact domain you bought: `_______________________________`

xneelo prices include VAT. A `.co.za` is R110 to register and R110/year to renew.

### Option B: `.io` at Porkbun

- [ ] Go to <https://porkbun.com/tld/io>
- [ ] Search for `pathfinder-technologies.io`
- [ ] Confirm it is available (it looked unregistered when checked on 26 Nov 2026)
- [ ] Register it
- [ ] Turn on **auto-renew**
- [ ] WHOIS privacy is free — leave it on
- [ ] Save the account login
- [ ] Note the exact domain: `_______________________________`

Pricing checked 26 Nov 2026: $20.91 first year, $51.80/year renewal. At ~R17.58/$ that is ~R368 first year and ~R911/year after.

### Option C: no domain

- [ ] Skip Phase 1, Phase 2 and Phase 3
- [ ] Use your existing Gmail address for the form recipient
- [ ] Update the site to say `pathfinder-site-ten.vercel.app` instead of the dead domain

---

## Phase 2 — Point the domain at Vercel

**Two ways to do this:**

- **Keep DNS at xneelo** — fewest setup steps, but every DNS change is manual.
- **Move DNS to Cloudflare** — one extra setup step (change nameservers once), then every record can be managed through the Cloudflare API. Choose this if you want me to handle DNS changes later.

### Option A: keep DNS at xneelo

- [ ] Open <https://vercel.com/dashboard>
- [ ] Select the `pathfinder-site` project
- [ ] Go to **Settings → Domains**
- [ ] Click **Add Existing**
- [ ] Add `yourdomain.co.za`
- [ ] Add `www.yourdomain.co.za` as well
- [ ] Choose one as the primary and let Vercel redirect the other
- [ ] Copy the exact **A record** value Vercel shows for the apex domain
- [ ] Copy the exact **CNAME** value Vercel shows for `www`

Then, in the **xneelo Control Panel**:

- [ ] Open **Domains → Manage DNS** for your domain
- [ ] Remove any existing `A` or `CNAME` record on `@` or `www` that points somewhere else
- [ ] Add **A** record: host `@`, value = the A value Vercel gave you
- [ ] Add **CNAME** record: host `www`, value = the CNAME value Vercel gave you
- [ ] Save

Wait 5–30 minutes, then:

- [ ] Refresh the Vercel Domains page until the domain shows as **Valid Configuration**
- [ ] Open `https://yourdomain.co.za` — it should load with a padlock
- [ ] Open `https://www.yourdomain.co.za` — it should load or redirect

**If the domain shows "Invalid Configuration":**
- Check for conflicting A or CNAME records
- Make sure the record names are `@` and `www`, not the full domain
- Wait longer; DNS can take a few hours
- Use the values Vercel shows — do not copy values from another project

### Option B: move DNS to Cloudflare (automation-friendly)

- [ ] Create a free Cloudflare account at <https://dash.cloudflare.com/sign-up>
- [ ] Click **Add a site**, enter your domain, and choose the **Free** plan
- [ ] Cloudflare shows two nameservers; copy them
- [ ] In the xneelo Control Panel, replace the current nameservers with the two Cloudflare nameservers
- [ ] Wait for Cloudflare to show the zone as **Active** (usually 5–30 minutes, up to 24 hours)
- [ ] In Cloudflare **DNS**, add the **A** record for `@` and the **CNAME** for `www` using the values from Vercel
- [ ] Set both records to **DNS only** (grey cloud), not Proxied, so Vercel can issue certificates and serve the site
- [ ] Return to Vercel → **Domains** and wait for **Valid Configuration**

After this, all later DNS records (MX, SPF, DKIM, DMARC) go in Cloudflare. I can manage them through a scoped Cloudflare API token if you want me to handle it.

---

## Phase 3 — Set up `hello@`

### Option A: Zoho Mail Free (recommended)

Free plan: 5 users, 5 GB each, one domain, webmail and mobile app. No IMAP/POP/ActiveSync.

- [ ] Go to <https://mail.zoho.com/signup?type=org&plan=free>
- [ ] Sign up with your existing email
- [ ] Choose **Mail Free**
- [ ] Add your domain (`yourdomain.co.za`)
- [ ] Verify ownership by adding the **TXT record** Zoho gives you to your DNS provider (xneelo or Cloudflare)
- [ ] Wait for verification
- [ ] Create the user `hello@yourdomain.co.za`
- [ ] Set a strong password and save it

Now add the mail records in your DNS provider (xneelo **Manage DNS** or Cloudflare **DNS**):

- [ ] Remove any existing MX records
- [ ] Add **MX** `@` → `mx.zoho.com`, priority **10**
- [ ] Add **MX** `@` → `mx2.zoho.com`, priority **20**
- [ ] Add **MX** `@` → `mx3.zoho.com`, priority **50**
- [ ] Add **TXT** `@` for SPF: `v=spf1 include:zoho.com ~all`
- [ ] Add the **DKIM TXT** record Zoho generates in **Admin Console → Email Authentication → DKIM**
- [ ] Add **TXT** `_dmarc`: `v=DMARC1; p=none; rua=mailto:hello@yourdomain.co.za`
- [ ] Save

**Important:** Zoho may give data-centre-specific MX values such as `mx.zoho.eu`. Copy the exact values from **Zoho Admin Console → Tools & Configurations**, not from this document.

Test:

- [ ] Send an email from Gmail to `hello@yourdomain.co.za`
- [ ] Confirm it arrives in Zoho webmail (check spam)
- [ ] Reply from Zoho to Gmail
- [ ] In Gmail, open the reply → **Show original** → confirm `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS`

### Option B: Cloudflare Email Routing (free forwarding)

Use this only if you move DNS to Cloudflare. It forwards inbound mail; it is not a full mailbox.

- [ ] Create a Cloudflare account
- [ ] Add your domain
- [ ] Change nameservers at xneelo to the two Cloudflare nameservers
- [ ] Wait for Cloudflare to activate the domain
- [ ] Go to **Compute → Email Service → Email Routing**
- [ ] Onboard the domain
- [ ] Add your Gmail as a destination and verify it
- [ ] Create a rule: `hello@yourdomain.co.za` → your Gmail
- [ ] Send a test email

To reply **as** `hello@`, you still need a sending mailbox (Zoho or similar). If that matters, use Option A instead.

### Option C: Gmail only

- [ ] Skip the DNS mail records
- [ ] Use your Gmail address as `site.email`
- [ ] Accept that the address will not match the domain

---

## Phase 4 — Cal.com (done)

Live event: <https://cal.com/pathfinder-technologies-lixgqx/30min>

- [x] Cal.com account and event type created
- [x] Public event link set as `PUBLIC_BOOKING_URL`
- [x] Link returns HTTP 200 and shows available times on weekdays
- [ ] Optional: rename the event from "30 min meeting" to "Discovery call" to match the site
- [ ] Optional: make a real test booking and confirm the calendar and confirmation email

The free plan includes 1 user, unlimited booking links and unlimited meetings. Cal.com branding stays on the booking page. Removing it requires the Teams plan ($12/user/month annual, $16 monthly).

---

## Phase 5 — Web3Forms (done)

- [x] Web3Forms access key created
- [x] Key set in Vercel as `PUBLIC_WEB3FORMS_KEY`
- [x] Live contact page posts to Web3Forms with the key
- [x] Real browser test returned `200 application/json` and the success message
- [ ] Confirm the recipient email is verified and the test notification arrived in inbox or spam
- [ ] Optional: enable the Web3Forms hCaptcha site key in the dashboard

The key was created with `localhost` as the website but worked from the live Vercel domain in Chrome. Server-side `curl` submissions are blocked by Web3Forms/Cloudflare; test with a browser.

Free plan limits: 250 submissions/month, 1 recipient, 30-day submission history, spam protection.

> The access key is public by design — it is embedded in the HTML. It is not a secret like a database password.

---

## Phase 6 — Set the site's environment variables

The code is ready. It reads these values at build time, so you do not need to edit any source files.

| Variable | Current value | What it changes |
|---|---|---|
| `PUBLIC_SITE_URL` | `https://pathfinder-site-ten.vercel.app` | Canonical tags, sitemap, OG URLs |
| `PUBLIC_CONTACT_EMAIL` | `pathfindertechnologies01@gmail.com` | `mailto:` links, footer, legal pages, form fallback |
| `PUBLIC_BOOKING_URL` | `https://cal.com/pathfinder-technologies-lixgqx/30min` | "Choose a time" button and every "Book a discovery call" CTA |
| `PUBLIC_WEB3FORMS_KEY` | `abfc3370-a317-4eca-8ae0-93117ccd6ca3` | Contact form posts to Web3Forms |

- [x] In Vercel, open the `pathfinder-site` project → **Settings → Environment Variables**
- [x] Add each variable for **Production** and **Preview**
- [x] Set both `PUBLIC_CONTACT_EMAIL` and `PUBLIC_WEB3FORMS_KEY`, so the form and fallback are configured
- [x] Redeploy after saving (env vars are read at build time)
- [ ] To test locally, copy `.env.example` to `.env`, fill it in, and run `npm run build` (without `.env`, a local build shows the contact setup notice)

When the custom domain is attached, change `PUBLIC_SITE_URL` and `PUBLIC_CONTACT_EMAIL` and redeploy.

**What the code does now:**

- `src/config.ts` reads `PUBLIC_SITE_URL`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_BOOKING_URL` and `PUBLIC_WEB3FORMS_KEY`.
- `src/pages/contact.astro` uses Web3Forms when a key exists, falls back to a `mailto:` form when an email exists, and otherwise shows a setup notice.
- `src/pages/robots.txt.ts` generates `robots.txt` from `Astro.site`, so it follows `PUBLIC_SITE_URL`.
- `src/components/Footer.astro`, `careers.astro`, `privacy.astro`, `terms.astro` and `cookies.astro` only show an email when `PUBLIC_CONTACT_EMAIL` is set; otherwise they point to `/contact`.

**About `showContactDetails`:** it now controls only the company details (registration number, VAT number, address, Information Officer). Email visibility follows `PUBLIC_CONTACT_EMAIL`, so you can show the email without exposing placeholder company details.

### 6.1 Confirm the old domain is gone

```powershell
cd "C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site"
git grep -n "pathfinder-technologies.io" -- src astro.config.mjs public
```

The command should return nothing. It is fine to leave the old domain in `PLAN.md`, `briefs/` and `TODO-SITE-FIXES.md` — those are historical records.

### 6.2 Outside the site (done)

These files in the workspace root also carried the dead address and now use the Gmail address and live URL:

- [x] `email-signatures/pathfinder/signature.html`
- [x] `sales/example-email/front-desk-overview.html`

Replace the Gmail address and `vercel.app` URL in both files when the custom mailbox and domain are live.

---

## Phase 7 — Build and deploy (done)

- [x] Env vars set in Phase 6 before deploying
- [x] `npm run build` completes without errors and produces 43 pages
- [x] Production is live at `https://pathfinder-site-ten.vercel.app`; the first Git auto-deploy was `dpl_rkN6aUJgzUzcWMNJFWZC755EfHyt` from commit `ac89bf2`, and later pushes deploy the same way (the earlier CLI deploy was `dpl_6CHFmnckAPNJ9wnXcz3vHJLJPkWx`)
- [x] The contact page carries the Web3Forms action and key, the Cal.com link and the Gmail `mailto:`
- [x] All 42 sitemap pages return 200 with the live email and booking link; 404 works
- [x] Canonical tags, `robots.txt`, sitemap and OG URLs use `PUBLIC_SITE_URL`
- [x] Auto-deploy verified: commit `ac89bf2` on `master` built and deployed automatically
- [ ] Re-deploy on the custom domain after it is attached

No custom domain is attached yet. The `vercel.app` URL is the live site.

---

## Phase 8 — Git to Vercel (connected)

- [x] Vercel GitHub login connection exists
- [x] GitHub App installed on `bwerinofa-tatenda` with access to all repositories
- [x] Private repo `bwerinofa-tatenda/pathfinder-site` created
- [x] `revamp` and `master` pushed; `master` is the default branch
- [x] Vercel project connected with `npx vercel git connect https://github.com/bwerinofa-tatenda/pathfinder-site.git --yes`
- [x] Production branch set to `master`
- [x] First push to `master` created production deployment `dpl_rkN6aUJgzUzcWMNJFWZC755EfHyt`

**Why the first Git connection failed:** Vercel's GitHub login is connected to `bwerinofa-tatenda`, not `tatenda-dev`. The original repo was under `tatenda-dev`, so Vercel's GitHub App could not see it. The project now uses the repo under the connected account. The original `tatenda-dev/pathfinder-site` remains as a backup.

**Why the first auto-deploys were blocked:** the commit author was `tbwerinofa263@gmail.com`, which is not linked to the connected GitHub account. Vercel could not map the author to a Git account. The repository now uses `71181629+bwerinofa-tatenda@users.noreply.github.com`; future commits deploy. Keep that email in the local git config for this repo.

After this, every push to `master` deploys to production; other branches create previews. `master` is current and contains the revamp.

---

## Phase 9 — Test everything

### Already verified on the live `vercel.app` site (30 Nov)

- [x] All 42 sitemap pages return 200
- [x] Every page has the Gmail link and the Cal.com booking link
- [x] The contact page has the Web3Forms action and key, and showed the success message after a real browser submit
- [x] Canonical tags, sitemap and `robots.txt` use the live URL
- [x] Cal.com returns 200 and shows available times on weekdays
- [x] No dead `pathfinder-technologies.io`, old Calendly link or `mailto:null` remains
- [x] A push to `master` built and deployed production automatically
- [ ] Gmail inbox delivery: check inbox and spam for the test lead(s) named `AUTOMATED TEST - ignore`
- [ ] Real Cal.com test booking

The checks below cover the paid domain/mailbox phase and the remaining manual confirmations.

### Domain and HTTPS

- [ ] `https://yourdomain.co.za` loads with a padlock
- [ ] `https://www.yourdomain.co.za` loads or redirects
- [ ] No certificate warning
- [ ] Old `vercel.app` URL still works (or redirects, if you set that up)

### Email

- [ ] Send from Gmail → `hello@yourdomain.co.za`; it arrives
- [ ] Reply from Zoho → Gmail; it arrives
- [ ] Gmail "Show original" shows `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS`
- [ ] No mail lands in spam

### Contact form

- [ ] If `PUBLIC_WEB3FORMS_KEY` is set: submit from desktop and phone; you receive the email
- [ ] If only `PUBLIC_CONTACT_EMAIL` is set: the form opens your email app with the message filled in; send it and confirm it arrives
- [ ] If neither is set: the contact page shows the "being connected" notice (expected until Phase 6)
- [ ] The success message appears without leaving the page (Web3Forms path)
- [ ] Required fields block an empty submit
- [ ] The submission appears in the Web3Forms dashboard (Web3Forms path)
- [ ] Test with JavaScript disabled — the native POST still works (Web3Forms path)
- [ ] Check the spam folder for the notification email

### Booking

- [x] Every "Book a discovery call" button opens Cal.com
- [x] The contact page shows the "Choose a time" button
- [ ] Booking a slot sends a confirmation and adds it to your calendar
- [ ] Reschedule and cancel links work

### Contact and careers

- [x] The contact page shows the email if `PUBLIC_CONTACT_EMAIL` is set
- [x] The footer shows the email if it is set
- [ ] With an email, the careers button says "Email us about a role" and opens the address
- [ ] Without an email, the careers button says "Contact us about a role" and goes to `/contact`
- [ ] The privacy, terms and cookies pages show the email if set, otherwise they link to `/contact`

### SEO and sharing

- [x] View source → `<link rel="canonical">` uses `PUBLIC_SITE_URL` if set, otherwise the Vercel URL
- [x] `/sitemap-index.xml` lists the same domain
- [x] `/robots.txt` returns 200
- [ ] The OG image URL loads
- [ ] Paste the homepage into a social preview debugger (LinkedIn, WhatsApp, X) and check the card

### Mobile and errors

- [ ] Check the homepage, contact, pricing and one blog post at phone width
- [ ] No horizontal scrolling
- [ ] No console errors
- [ ] The 404 page works

---

## Phase 10 — Optional: store leads in a database

Skip this if Web3Forms email notifications are enough. Do it if you want a queryable lead list.

**Stack:** Neon Postgres (free) + a Vercel Function (free on Hobby) + Resend (free) for notification email.

Free limits checked 27 Nov 2026:

| Service | Free allowance |
|---|---|
| Neon | 1 GB Postgres, 100 CU-hours/month, no card |
| Vercel Functions | 1M invocations/month on Hobby |
| Resend | 3,000 emails/month, 100/day |

Steps:

- [ ] Create a Neon account at <https://neon.com>
- [ ] Create a project and copy the `DATABASE_URL`
- [ ] Create a `leads` table:

```sql
CREATE TABLE leads (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  process TEXT NOT NULL,
  times TEXT,
  source TEXT DEFAULT 'website'
);
```

- [ ] Create a Resend account at <https://resend.com> and verify your domain
- [ ] Copy the `RESEND_API_KEY`
- [ ] Add `DATABASE_URL` and `RESEND_API_KEY` in Vercel → Settings → Environment Variables (Production, Preview, Development)
- [ ] Add a Vercel Function at `api/contact.js` that inserts the lead and sends the notification
- [ ] Change the form `action` to `/api/contact`
- [ ] Redeploy and test
- [ ] Confirm the row appears in Neon and the email arrives

This path needs a code change and a database driver dependency (`pg`). It is a later upgrade, not part of the minimum fix.

---

## Costs summary

| Item | Cost | Notes |
|---|---|---|
| `.co.za` domain | R110/year | xneelo, VAT inclusive |
| `.io` domain | ~R368 first year, ~R911/year | Porkbun, USD conversion |
| Zoho Mail Free | R0 | 5 users, 5 GB, webmail/mobile only |
| Cloudflare Email Routing | R0 | Inbound forwarding only |
| Cal.com Free | R0 | 1 user, unlimited bookings, branding |
| Web3Forms Free | R0 | 250 submissions/month, 1 recipient |
| Vercel Hobby | R0 | 1M function invocations/month |
| Vercel Pro | $20/month (~R352) | Not required for this site |
| Neon Free | R0 | 1 GB, 100 CU-hours/month |
| Resend Free | R0 | 3,000 emails/month, 100/day |

**Minimum professional setup:** R110/year.
**No-domain setup:** R0, but the email and URL look less established.

---

## DNS record worksheet

Fill this in as you go. Keep it with your passwords.

| Type | Name | Value | Priority | Purpose |
|---|---|---|---|---|
| A | `@` | | — | Website (from Vercel) |
| CNAME | `www` | | — | Website (from Vercel) |
| MX | `@` | `mx.zoho.com` | 10 | Incoming mail |
| MX | `@` | `mx2.zoho.com` | 20 | Incoming mail |
| MX | `@` | `mx3.zoho.com` | 50 | Incoming mail |
| TXT | `@` | `v=spf1 include:zoho.com ~all` | — | SPF |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hello@...` | — | DMARC |
| TXT | Zoho selector | | — | DKIM |
| TXT | `@` | | — | Zoho domain verification |

---

## Accounts and keys to save

- [ ] Registrar login (xneelo or Porkbun)
- [x] Vercel account
- [x] GitHub repo connected: <https://github.com/bwerinofa-tatenda/pathfinder-site>
- [x] Backup repo: <https://github.com/tatenda-dev/pathfinder-site>
- [x] Vercel GitHub login connection
- [x] Working email address for `PUBLIC_CONTACT_EMAIL`: `pathfindertechnologies01@gmail.com` (delivery still to confirm)
- [ ] Zoho Mail admin login (paid phase)
- [x] Cal.com login and event link
- [x] Web3Forms account and access key (set in Vercel)
- [ ] Neon account and `DATABASE_URL` (if used)
- [ ] Resend account and `RESEND_API_KEY` (if used)

---

## Troubleshooting

**Domain shows "Invalid Configuration" in Vercel**
- Check for conflicting A/CNAME records at xneelo
- Make sure the host is `@` for the apex and `www` for the subdomain
- Copy the values from Vercel's Domains page, not from this document
- Wait; DNS can take a few hours

**Email does not arrive**
- Check MX records with `nslookup -type=MX yourdomain.co.za 8.8.8.8`
- Make sure no old MX records remain
- Check Zoho Admin Console → Tools & Configurations for the exact MX values
- Check spam
- Confirm SPF, DKIM and DMARC pass in Gmail's "Show original"

**Contact form does not send**
- Confirm the Web3Forms access key is correct
- Confirm the recipient email is verified in Web3Forms
- Check the Web3Forms dashboard for rejected submissions
- Check spam
- Test with the browser console open and look for the fetch error

**"Choose a time" button is missing**
- `PUBLIC_BOOKING_URL` must be set in Vercel (or in `.env` for a local build)
- Redeploy after changing it; env vars are read at build time

**Canonical still points at the old domain**
- Set `PUBLIC_SITE_URL` in Vercel and redeploy
- The fallback is the live Vercel URL, not `pathfinder-technologies.io`
- Hard-refresh the page

**Vercel deploys the old site after Git connection**
- Set the production branch to `master`; it is current and contains the revamp
- Do not point production at an old branch

---

## What remains

**Free — confirmations and optional checks:**

- [ ] Check inbox/spam for the `AUTOMATED TEST - ignore` lead(s) at `pathfindertechnologies01@gmail.com`
- [ ] Optional: submit the form from a phone, test with JavaScript disabled, make a real Cal.com booking
- [ ] Optional: add the Neon + Resend database handler

**Paid or deferred:**

- [ ] Buy the domain (`.co.za` at xneelo, or `.io` at Porkbun)
- [ ] Create the mailbox on the real domain
- [ ] Point DNS at Vercel and attach the custom domain
- [ ] Set `PUBLIC_SITE_URL` and `PUBLIC_CONTACT_EMAIL` to the domain values and redeploy
- [ ] Replace the Gmail address and `vercel.app` URL in the signature and sales email
- [ ] Decide whether to keep the `tatenda-dev` backup repo

The free launch is complete; nothing else is blocked on a payment or a missing credential.
