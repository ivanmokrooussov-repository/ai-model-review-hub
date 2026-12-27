#!/usr/bin/env node
/**
 * Submit sitemap URLs to IndexNow.
 *
 * Usage (after a production build, and only when you intend to notify IndexNow):
 *   node scripts/submit-indexnow.mjs
 *
 * This script is documented for later use. Do not run it as part of the site build.
 * It reads dist/sitemap-0.xml, then POSTs the URL list to https://api.indexnow.org/indexnow.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'ai.helmhubtools.com';
const KEY = '124490f06e19182b89a084390bee1214';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const sitemapPath = resolve('dist/sitemap-0.xml');

function urlsFromSitemap(xml) {
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
}

const xml = readFileSync(sitemapPath, 'utf8');
const urlList = urlsFromSitemap(xml);

if (urlList.length === 0) {
  console.error(`No URLs found in ${sitemapPath}. Run npm run build first.`);
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`Submitted ${urlList.length} URLs to IndexNow. HTTP ${response.status}`);
if (!response.ok) {
  const text = await response.text();
  console.error(text);
  process.exit(1);
}
