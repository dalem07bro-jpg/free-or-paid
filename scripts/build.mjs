// Builds apps.json from apps.csv. Run: npm run build
// With --check it only verifies that apps.json is up to date (used in CI).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { readApps, JSON_PATH } from './lib.mjs';

const json = JSON.stringify(readApps(), null, 2) + '\n';

if (process.argv.includes('--check')) {
  const current = existsSync(JSON_PATH) ? readFileSync(JSON_PATH, 'utf8') : '';
  if (current !== json) {
    console.error('apps.json is out of date. Run "npm run build" and commit the result.');
    process.exit(1);
  }
  console.log('apps.json is up to date.');
} else {
  writeFileSync(JSON_PATH, json);
  console.log(`Wrote apps.json (${JSON.parse(json).length} apps).`);
}
