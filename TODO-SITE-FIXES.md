# Pathfinder site — manual fix checklist

**Purpose:** fix the contact form, the dead email link, the missing lead capture, and put the site on a real domain.

**Last updated:** 27 November 2026

---

## Current state

| Item | Status |
|---|---|
| Live site | `https://pathfinder-site-ten.vercel.app` |
| Vercel project | `pathfinder-site`, team `tbwerinofa263-5241` |
| Source folder | `pathfinder-site/`, branch `revamp` |
| Site email in code | `hello@pathfinder-technologies.io` |
| Email domain | **Dead** — no DNS, no MX records, does not resolve |
| Booking link | Empty (`site.bookingUrl = ''`), so no "Choose a time" button |
| Contact form | `mailto:` only — no backend, no database |
| Vercel domain | None attached |
| Vercel env vars | None |
| Vercel database | None |
| Vercel Git connection | Not connected — deploys are manual |
| Canonical URL in code | `https://pathfinder-technologies.io` — same dead domain |

**What "done" looks like:**

- [ ] `https://yourdomain.co.za` loads with a valid certificate
- [ ] `hello@yourdomain.co.za` receives and sends mail
- [ ] The contact form emails you and shows a success message
- [ ] "Book a discovery call" opens a working Cal.com page
- [ ] Canonical URLs, sitemap and social preview image use the real domain
- [ ] Pushing to the production branch deploys automatically

**Two kinds of work:**

- **Manual (you):** accounts, payments, DNS, verifying emails, clicking through dashboards.
- **Code (me, when you say go):** config changes, form handler, build, deploy, Git connection.

**Time estimate:** about 2 hours of actual work, spread over a day because DNS and email verification need time to propagate.

**How to read this:** you do **not** need every checkbox. Each phase has options A/B/C — pick one and ignore the rest. The quick path below is the minimum.

---

## Quick path (recommended)

If you just want the shortest route, do these six things in order:

1. **Buy the domain** — `pathfinder-technologies.co.za` at xneelo, R110/year. See [Phase 1](#phase-1--register-the-domain).
2. **Point it at Vercel** — add the domain in Vercel, then add the A/CNAME records at xneelo (or move DNS to Cloudflare first for easier automation). See [Phase 2](#phase-2--point-the-domain-at-vercel).
3. **Create the mailbox** — Zoho Mail Free, `hello@yourdomain.co.za`. See [Phase 3](#phase-3--set-up-hello).
4. **Create the free accounts** — Cal.com for booking, Web3Forms for the form. See [Phase 4](#phase-4--set-up-calcom) and [Phase 5](#phase-5--set-up-the-contact-form-web3forms).
5. **Send me three things** — the domain, the Cal.com link, and the Web3Forms access key. I'll update the code, build and deploy. See [Phase 6](#phase-6--update-the-site-code) and [Phase 7](#phase-7--build-and-deploy).
6. **Connect Git to Vercel** — so future changes deploy on push. See [Phase 8](#phase-8--connect-git-to-vercel-stop-deploying-by-hand).

Then work through [Phase 9](#phase-9--test-everything) as the acceptance test.

---

## What can be automated

Legend: ✅ I can do it · 🟡 one manual step first · ❌ you must do it

| Phase | Automatable | What remains manual |
|---|---|---|
| 0. Decisions | ❌ | Choosing the domain, mailbox, form and booking tool |
| 1. Domain | 🟡 | Payment, registrant details, CAPTCHA. `.io` at Porkbun can be bought through its API after you fund the account and create a key. `.co.za` at xneelo is manual. |
| 2. Vercel + DNS | ✅ / 🟡 | Attaching the domain to Vercel is automated. DNS is automated if DNS is hosted at Cloudflare or Porkbun; at xneelo it is manual, or one zone-file import. |
| 3. Email | 🟡 | Account signup, Zoho verification click, mailbox creation. DNS records are automated if DNS is API-managed. Inbox send/receive testing is manual on Zoho Free (no IMAP); it can be automated with Zoho Mail Lite or Porkbun Email. |
| 4. Cal.com | 🟡 | Account, Google Calendar OAuth, API key. Event type and schedule can be created through the API. |
| 5. Web3Forms | 🟡 | Account, form, recipient verification, access key. Form code and a POST test are automated. |
| 6. Code | ✅ | Nothing, once you send the domain, Cal.com link and Web3Forms key |
| 7. Deploy | ✅ | Nothing. The Vercel CLI is already authenticated. |
| 8. Git | ✅ / 🟡 | Repo creation, commit, push and merge are automated with `gh`. Vercel Git connect is automated; a one-time Vercel GitHub App approval may be needed. |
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

## Phase 4 — Set up Cal.com

- [ ] Go to <https://cal.com/signup>
- [ ] Sign up with Google (this also connects your calendar)
- [ ] Choose a username, for example `pathfinder-technologies`
- [ ] Connect your Google Calendar
- [ ] Create an event type: **Discovery call**
  - Duration: **30 minutes**
  - Location: **Google Meet** (or Zoom)
  - Availability: weekdays, your working hours
  - Buffer before/after: 10 minutes
  - Minimum notice: 4 hours
- [ ] Copy the event link. It looks like:
  `https://cal.com/pathfinder-technologies/discovery-call`
- [ ] Test it in an incognito window and book a slot
- [ ] Confirm the booking appears in your calendar and you receive the confirmation email

The free plan includes 1 user, unlimited booking links and unlimited meetings. Cal.com branding stays on the booking page. Removing it requires the Teams plan ($12/user/month annual, $16 monthly).

---

## Phase 5 — Set up the contact form (Web3Forms)

- [ ] Go to <https://web3forms.com>
- [ ] Sign up with your email
- [ ] Create a new form
- [ ] Set the recipient to `hello@yourdomain.co.za` (or your Gmail if you skipped Phase 3)
- [ ] Verify the recipient email
- [ ] Copy the **Access Key** (a long UUID)
- [ ] Save the key somewhere safe

Free plan limits: 250 submissions/month, 1 recipient, 30-day submission history, spam protection.

- [ ] Optional: enable the Web3Forms hCaptcha site key in the dashboard
- [ ] Keep the access key ready for Phase 6

> The access key is public by design — it is embedded in the HTML. It is not a secret like a database password.

---

## Phase 6 — Update the site code

These are the changes I can make for you. If you want to do them yourself, the exact spots are below.

### 6.1 `src/config.ts`

Change these values:

```ts
export const site = {
  name: 'Pathfinder Technologies',
  legalName: 'Pathfinder Technologies',
  url: 'https://yourdomain.co.za',          // ← your real domain
  email: 'hello@yourdomain.co.za',          // ← your real mailbox
  phone: null as string | null,
  registrationNumber: null as string | null,
  vatNumber: null as string | null,
  address: null as string | null,
  informationOfficer: null as string | null,
  bookingUrl: 'https://cal.com/pathfinder-technologies/discovery-call', // ← Cal.com link
  legalUpdated: '2026-11-27',
  showContactDetails: true,                 // ← see warning below
};
```

**Warning about `showContactDetails`:**
Setting it to `true` shows the email everywhere, but it also makes the legal pages show bracketed placeholders for any missing company details:

- `[registration number]`
- `[VAT number]`
- `[business address]`
- `[Information Officer name]`

If those are not ready, either fill them in or ask me to split the setting into `showEmail` and `showCompanyDetails` so the email can be visible without the placeholders.

### 6.2 `astro.config.mjs`

```js
export default defineConfig({
  site: 'https://yourdomain.co.za',   // ← same domain, no trailing slash
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
```

Both `site.url` and `astro.config.mjs` must match, or canonical URLs and the sitemap will disagree.

### 6.3 `src/pages/contact.astro`

Replace the existing `<form ...>...</form>` block with this:

```astro
<form
  class="card request"
  action="https://api.web3forms.com/submit"
  method="POST"
  data-contact-form
>
  <input type="hidden" name="access_key" value="YOUR-WEB3FORMS-ACCESS-KEY" />
  <input type="hidden" name="subject" value="Discovery call request from the website" />
  <input type="hidden" name="from_name" value="Pathfinder Technologies website" />
  <input type="checkbox" name="botcheck" class="botcheck" tabindex="-1" autocomplete="off" />

  <h3>Request a call</h3>
  <div class="row">
    <label><span class="label">Name</span><input name="name" autocomplete="name" required /></label>
    <label><span class="label">Company</span><input name="company" autocomplete="organization" /></label>
  </div>
  <div class="row">
    <label><span class="label">Work email</span><input name="email" type="email" autocomplete="email" required /></label>
    <label><span class="label">Phone <span class="opt">(optional)</span></span><input name="phone" type="tel" autocomplete="tel" /></label>
  </div>
  <label><span class="label">Which process costs your team the most time?</span><textarea name="process" rows="5" required></textarea></label>
  <label><span class="label">Times that suit you <span class="opt">(optional)</span></span><input name="times" placeholder="For example: weekday mornings" /></label>

  <button class="btn btn-primary" type="submit">Send request</button>
  <p class="form-note" data-form-status role="status" aria-live="polite" hidden></p>
  <p class="form-note">
    We use these details only to reply to you, as set out in our <a class="text-link" href="/privacy">privacy notice</a>.
  </p>
</form>
```

Add this CSS inside the existing `<style>` block:

```css
.botcheck { display: none; }
```

Replace the existing mailto `<script>` with:

```astro
<script>
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = document.querySelector<HTMLElement>('[data-form-status]');
  const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!status || !button) return;

    status.hidden = false;
    button.disabled = true;
    status.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        status.textContent = 'Thank you. We will reply within one working day.';
      } else {
        status.textContent =
          result.message || 'Something went wrong. Please email hello@yourdomain.co.za.';
      }
    } catch {
      status.textContent =
        'Something went wrong. Please email hello@yourdomain.co.za.';
    } finally {
      button.disabled = false;
    }
  });
</script>
```

No-JS fallback: the form still posts to Web3Forms and shows its default success page. If you want a branded fallback, add:

```html
<input type="hidden" name="redirect" value="https://yourdomain.co.za/contact?sent=1" />
```

### 6.4 Add `public/robots.txt`

```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.co.za/sitemap-index.xml
```

### 6.5 Sweep for the old domain

Run:

```powershell
cd "C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site"
git grep -n "pathfinder-technologies.io" -- src astro.config.mjs public
```

Update any live references. It is fine to leave the old domain in `PLAN.md` and `briefs/` — those are historical records.

### 6.6 Outside the site (optional)

These files also carry the dead address:

- `email-signatures/pathfinder/signature.html`
- `sales/example-email/front-desk-overview.html`

Update them when the new mailbox is live.

---

## Phase 7 — Build and deploy

- [ ] Open a terminal in `pathfinder-site`
- [ ] Run `npm run build`
- [ ] Confirm the build completes without errors and still produces 43 pages
- [ ] Run `npx vercel@latest deploy --prod --yes`
- [ ] Open the new production URL
- [ ] Confirm the custom domain serves the new deployment

If the domain is already attached in Vercel, the new deployment will appear on it automatically.

---

## Phase 8 — Connect Git to Vercel (stop deploying by hand)

Right now the Vercel project is **not connected to a Git repository**, so every change needs a manual `vercel deploy`. Fix that once and future changes deploy on push.

The `revamp` branch is 34 commits ahead of `master`, and `master` is an ancestor of `revamp`, so a fast-forward merge is clean.

- [ ] Create a private repository on GitHub, for example `pathfinder-site`
- [ ] In `pathfinder-site`, add the remote:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/pathfinder-site.git
git push -u origin revamp
```

- [ ] Merge the revamp into `master` so the production branch is current:

```powershell
git checkout master
git merge --ff-only revamp
git push -u origin master
git checkout revamp
```

- [ ] In Vercel, open the `pathfinder-site` project
- [ ] Go to **Settings → Git**
- [ ] Click **Connect Git Repository**
- [ ] Choose the GitHub repo
- [ ] Set the **production branch** to `master`
- [ ] Save

**Do not connect the repo with `master` as the production branch before merging** — Vercel would deploy the old pre-revamp site.

After this, every push to `master` deploys to production, and pushes to other branches create previews.

---

## Phase 9 — Test everything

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

- [ ] Submit from desktop; you receive the email
- [ ] Submit from a phone; you receive the email
- [ ] The success message appears without leaving the page
- [ ] Required fields block an empty submit
- [ ] The submission appears in the Web3Forms dashboard
- [ ] Test with JavaScript disabled — the native POST still works
- [ ] Check the spam folder for the notification email

### Booking

- [ ] Every "Book a discovery call" button opens Cal.com
- [ ] The contact page shows the "Choose a time" button
- [ ] Booking a slot sends a confirmation and adds it to your calendar
- [ ] Reschedule and cancel links work

### Contact and careers

- [ ] The contact page shows `hello@yourdomain.co.za` (if `showContactDetails` is on)
- [ ] The footer shows the email (if on)
- [ ] The careers "Email us about a role" button opens the new address
- [ ] The privacy, terms and cookies pages show the right contact details

### SEO and sharing

- [ ] View source → `<link rel="canonical">` uses the new domain
- [ ] `/sitemap-index.xml` lists the new domain
- [ ] `/robots.txt` returns 200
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
- [ ] Vercel account
- [ ] Zoho Mail admin login
- [ ] Cal.com login
- [ ] Web3Forms account and Access Key
- [ ] Neon account and `DATABASE_URL` (if used)
- [ ] Resend account and `RESEND_API_KEY` (if used)
- [ ] GitHub account and repo URL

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
- `bookingUrl` must be non-empty in `src/config.ts`
- Rebuild and redeploy after changing it

**Canonical still points at the old domain**
- Check both `src/config.ts` and `astro.config.mjs`
- Rebuild; canonical URLs are generated at build time
- Hard-refresh the page

**Vercel deploys the old site after Git connection**
- The production branch is probably `master` before the merge
- Merge `revamp` into `master` and push, or set the production branch to `revamp`

---

## What I can do when you're ready

- Update `src/config.ts` and `astro.config.mjs`
- Replace the mailto form with Web3Forms and test it
- Build, deploy, and verify the site
- Connect the Git repo to Vercel
- Add the optional Neon + Resend database handler
- Update the email signature and sales email template
- Split `showContactDetails` into `showEmail` and `showCompanyDetails` if you want the email visible before the legal details are ready

Just send me the domain, the Cal.com link and the Web3Forms access key, and I'll do the code and deploy.
