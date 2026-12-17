import { writeFile } from 'node:fs/promises';

if (process.argv.slice(2).some((arg) => arg !== '--production')) throw new Error('Only --production is supported.');
const production = process.argv.includes('--production') || process.env.NODE_ENV === 'production';
const siteUrl = (process.env.PUBLIC_SITE_URL || '').trim();
const supportEmail = (process.env.SUPPORT_EMAIL || '').trim();
if (production && (!siteUrl || !supportEmail)) {
  throw new Error('Production requires PUBLIC_SITE_URL and SUPPORT_EMAIL.');
}
if (siteUrl) {
  const url = new URL(siteUrl);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || (production && url.protocol !== 'https:')) {
    throw new Error('PUBLIC_SITE_URL must be an absolute HTTPS deployment base URL without credentials, query or fragment.');
  }
}
if (supportEmail && !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(supportEmail)) {
  throw new Error('SUPPORT_EMAIL must be a valid public support email.');
}
const config = { siteUrl: siteUrl ? siteUrl.replace(/\/?$/, '/') : '', supportEmail };
await writeFile(new URL('../public-config.js', import.meta.url), `window.FLASHHELPER_PUBLIC_CONFIG = ${JSON.stringify(config)};\n`);
console.log('Public site configuration generated.');
