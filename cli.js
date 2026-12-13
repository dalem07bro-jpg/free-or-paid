#!/usr/bin/env node
// Usage: npx free-or-paid notion.so https://figma.com [--json]
import { lookup, apps } from './index.js';

const args = process.argv.slice(2);
const json = args.includes('--json');
const sites = args.filter((a) => !a.startsWith('-'));

if (!sites.length || args.includes('--help') || args.includes('-h')) {
  console.log(`free-or-paid: is an app free, freemium, a trial or paid?
${apps.length} apps checked by hand. Data: https://costdar.com (CC BY 4.0)

Usage:
  npx free-or-paid <url-or-domain> [more...] [--json]

Examples:
  npx free-or-paid notion.so
  npx free-or-paid https://www.figma.com/pricing canva.com --json`);
  process.exit(sites.length ? 0 : 1);
}

const DESCRIPTIONS = {
  free: 'free, no time limit, no paid plan needed',
  freemium: 'free plan with limits, plus paid plans',
  trial: 'free only for a limited time',
  paid: 'no free access',
  'open-source': 'open source, can be self-hosted',
  shop: 'online shop',
};

const results = sites.map((site) => ({ query: site, app: lookup(site) }));

if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  for (const { query, app } of results) {
    if (!app) {
      console.log(`${query}: not in the dataset. Check it on https://costdar.com`);
      continue;
    }
    console.log(`${app.name} (${app.domain}): ${app.label.toUpperCase()} (${DESCRIPTIONS[app.label]})`);
    console.log(`  checked ${app.checked_on}, details: ${app.costdar_page}`);
  }
}

process.exit(results.every((r) => r.app) ? 0 : 2);
