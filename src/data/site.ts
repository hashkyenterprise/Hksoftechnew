export const SITE = {
  name: 'HK Softech',
  url: 'https://hksoftech.com',
  // Email is never written in plain text in the HTML. It is stored reversed and
  // base64-encoded, and assembled in the browser by a small script (see Email.astro).
  emailEncoded: 'bW9jLmhjZXRmb3NraEBuYXNhaA==',
  // Phone number removed from the site at Hasan's request (2026-12-10).
  address: { street: 'Suite 106, Homeland', city: 'Karachi', country: 'PK', countryName: 'Pakistan' },
  founder: 'Hasan',
  tagline: 'AI, software and growth systems for ambitious businesses',
  // Indexing is OFF unless the build runs with SITE_STAGE=production.
  // Staging builds must never be indexed by search engines.
  isProduction: process.env.SITE_STAGE === 'production',
};

// One primary call to action, worded the same everywhere. The contact page is a form
// (there is no live calendar), so the label says "request", not "book".
export const CTA_LABEL = 'Request a free call';
export const CTA_NOTE = 'Free 30-minute call, scheduled in your working hours. You get a written scope and price before any work starts.';
// Link to the contact form that tells the lead email which page the visitor came from.
export const contactHref = (fromPath?: string) =>
  fromPath && fromPath !== '/contact/' ? `/contact/?from=${encodeURIComponent(fromPath)}` : '/contact/';
