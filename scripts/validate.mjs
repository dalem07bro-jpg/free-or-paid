// Checks apps.csv for mistakes. Run: npm run validate
// Exits with code 1 and lists every problem it finds.
import { readRows, COLUMNS, LABELS } from './lib.mjs';

const errors = [];
const [header, ...rows] = readRows();

if (header.join(',') !== COLUMNS.join(',')) {
  errors.push(`Header must be exactly: ${COLUMNS.join(',')}`);
}

const DOMAIN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const CATEGORY = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const seenDomains = new Map();
const seenNames = new Map();

rows.forEach((r, i) => {
  const line = i + 2; // header is line 1
  const err = (msg) => errors.push(`apps.csv line ${line}: ${msg}`);
  if (r.length !== COLUMNS.length) return err(`expected ${COLUMNS.length} columns, found ${r.length}`);
  const [name, domain, label, category, costdarPage, pricingPage, checkedOn] = r;

  if (!name.trim() || name !== name.trim()) err('name is empty or has extra spaces');
  if (!DOMAIN.test(domain)) err(`domain "${domain}" must be lowercase, without https:// or a path`);
  if (domain.startsWith('www.')) err(`domain "${domain}" must not start with www.`);
  if (!LABELS.includes(label)) err(`label "${label}" must be one of: ${LABELS.join(', ')}`);
  if (!CATEGORY.test(category)) err(`category "${category}" must be lowercase words joined by -`);
  if (costdarPage && !costdarPage.startsWith('https://costdar.com/')) err('costdar_page must start with https://costdar.com/');
  if (!/^https?:\/\/\S+$/.test(pricingPage)) err(`pricing_page "${pricingPage}" must be a full URL`);
  if (!DATE.test(checkedOn) || Number.isNaN(Date.parse(checkedOn))) err(`checked_on "${checkedOn}" must be a date like 2026-11-04`);
  else if (Date.parse(checkedOn) > Date.now() + 86400000) err(`checked_on "${checkedOn}" is in the future`);

  if (seenDomains.has(domain)) err(`domain "${domain}" is already on line ${seenDomains.get(domain)}`);
  else seenDomains.set(domain, line);
  // The same product may appear under several domains (mega.io and mega.nz), but the label must agree.
  const key = name.toLowerCase();
  const earlier = seenNames.get(key);
  if (earlier && earlier.label !== label) {
    err(`"${name}" is labelled "${label}" here but "${earlier.label}" on line ${earlier.line}`);
  } else if (!earlier) seenNames.set(key, { line, label });
});

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log(`apps.csv is valid: ${rows.length} apps.`);
