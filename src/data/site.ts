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
