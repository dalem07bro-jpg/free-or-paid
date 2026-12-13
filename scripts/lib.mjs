// Shared helpers for the build and validate scripts. No dependencies.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const CSV_PATH = join(ROOT, 'apps.csv');
export const JSON_PATH = join(ROOT, 'apps.json');

export const COLUMNS = ['name', 'domain', 'label', 'category', 'costdar_page', 'pricing_page', 'checked_on'];
export const LABELS = ['free', 'freemium', 'trial', 'paid', 'open-source', 'shop'];

// RFC 4180 CSV parser: handles quoted fields, escaped quotes and commas/newlines inside quotes.
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

export function readRows() {
  return parseCsv(readFileSync(CSV_PATH, 'utf8'));
}

export function readApps() {
  const [header, ...rows] = readRows();
  return rows.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i]])));
}
