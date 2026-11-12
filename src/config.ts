// Business details used across the site. Values set to null are not known yet:
// the footer hides them and the legal pages show a visible placeholder instead.
export const site = {
  name: 'Pathfinder Technologies',
  legalName: 'Pathfinder Technologies',
  url: 'https://pathfinder-technologies.io',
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
