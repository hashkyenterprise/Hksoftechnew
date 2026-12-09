export const SITE = {
  name: 'HK Softech',
  url: 'https://hksoftech.com',
  email: 'hasan@hksoftech.com',
  tagline: 'AI, software and growth systems for ambitious businesses',
  // Indexing is OFF unless the build runs with SITE_STAGE=production.
  // Staging builds must never be indexed by search engines.
  isProduction: process.env.SITE_STAGE === 'production',
};
