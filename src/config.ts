// Business details used across the site. Values set to null are not known yet:
// the footer hides them and the legal pages show a visible placeholder instead.
export const site = {
  name: 'Pathfinder Technologies',
  legalName: 'Pathfinder Technologies',
  // Keep this in step with astro.config.mjs. Set PUBLIC_SITE_URL when the final
  // domain is live; until then the working Vercel URL is the canonical one.
  url: import.meta.env.PUBLIC_SITE_URL || 'https://pathfinder-site-ten.vercel.app',
  email: 'hello@pathfinder-technologies.io',
  phone: null as string | null,
  registrationNumber: null as string | null,
  vatNumber: null as string | null,
  address: null as string | null,
  informationOfficer: null as string | null,
  // Paste a booking link (Calendly, Cal.com, Microsoft Bookings...) to send every
  // "Book a discovery call" button there. Empty sends visitors to /contact.
  bookingUrl: '',
  legalUpdated: '2026-11-03',
  // The email, company details and Information Officer are not confirmed yet, so the site
  // hides them. Set to true to show them again; the values above stay as they are.
  showContactDetails: false,
};

export const bookingHref = site.bookingUrl || '/contact#book';

export const placeholder = (value: string | null, label: string) => value ?? `[${label}]`;
