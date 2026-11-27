// Business details used across the site. Values set to null are not known yet:
// the footer hides them and the legal pages show a visible placeholder instead.
export const site = {
  name: 'Pathfinder Technologies',
  legalName: 'Pathfinder Technologies',
  // Keep this in step with astro.config.mjs. Set PUBLIC_SITE_URL when the final
  // domain is live; until then the working Vercel URL is the canonical one.
  url: import.meta.env.PUBLIC_SITE_URL || 'https://pathfinder-site-ten.vercel.app',
  // Set PUBLIC_CONTACT_EMAIL to a working mailbox. Until then the site hides
  // mailto links and the contact form uses its Web3Forms path or a notice.
  email: (import.meta.env.PUBLIC_CONTACT_EMAIL || null) as string | null,
  phone: null as string | null,
  registrationNumber: null as string | null,
  vatNumber: null as string | null,
  address: null as string | null,
  informationOfficer: null as string | null,
  // Set PUBLIC_BOOKING_URL to a Cal.com (or other) link to send every
  // "Book a discovery call" button there. Empty sends visitors to /contact.
  bookingUrl: import.meta.env.PUBLIC_BOOKING_URL || '',
  legalUpdated: '2026-11-03',
  // The company details and Information Officer are not confirmed yet, so the
  // site hides them. Email visibility follows the email value above.
  showContactDetails: false,
};

export const bookingHref = site.bookingUrl || '/contact#book';
export const contactHref = site.email ? `mailto:${site.email}` : '/contact';
export const web3formsKey = import.meta.env.PUBLIC_WEB3FORMS_KEY || '';

export const placeholder = (value: string | null, label: string) => value ?? `[${label}]`;
