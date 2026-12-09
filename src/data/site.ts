export const SITE = {
  name: 'HK Softech',
  url: 'https://hksoftech.com',
  email: 'hasan@hksoftech.com',
  phone: '+92 301 1457030',
  phoneHref: 'tel:+923011457030',
  whatsapp: 'https://wa.me/923011457030',
  address: { street: 'Suite 106, Homeland', city: 'Karachi', country: 'PK', countryName: 'Pakistan' },
  founder: 'Hasan',
  tagline: 'AI, software and growth systems for ambitious businesses',
  // Indexing is OFF unless the build runs with SITE_STAGE=production.
  // Staging builds must never be indexed by search engines.
  isProduction: process.env.SITE_STAGE === 'production',
};
