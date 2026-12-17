import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const pages = ['index.html', 'delete-account/index.html', 'privacy-policy/index.html', 'support/index.html'];
for (const page of pages) {
  const file = new URL(`../${page}`, import.meta.url);
  const html = await readFile(file, 'utf8');
  assert(html.includes('<html lang="vi">'), `${page} must declare its language`);
  if (page !== 'index.html') {
    assert(html.includes('<h1>'), `${page} must have a page title`);
    assert(!/<form\b|type=["']password/i.test(html), `${page} must not collect credentials or tickets`);
    assert(html.includes('data-page='), `${page} must identify its route`);
  }
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|#)/.test(href)) continue;
    const target = new URL(href, file);
    const info = await stat(target).catch(() => null);
    assert(info, `${page} has a broken local reference ${href}`);
    if (info.isDirectory()) await stat(new URL('index.html', target.href.endsWith('/') ? target : `${target.href}/`));
  }
}
console.log('Validated four pages, local routes/assets and no credential collection forms.');
