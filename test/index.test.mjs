import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { apps, lookup, hasFreeOption, normalizeDomain, categories, LABELS } from '../index.js';

test('dataset loads', () => {
  assert.ok(apps.length > 1000);
  assert.ok(apps.every((a) => LABELS.includes(a.label)));
  assert.ok(categories.length > 10);
});

test('normalizeDomain strips scheme, www, path, port and case', () => {
  assert.equal(normalizeDomain('https://www.Example.COM:8080/pricing?x=1#a'), 'example.com');
  assert.equal(normalizeDomain('  example.com/  '), 'example.com');
  assert.equal(normalizeDomain('http://user:pw@www2.example.com'), 'example.com');
  assert.equal(normalizeDomain(undefined), '');
});

test('lookup finds every domain in the dataset', () => {
  for (const app of apps) assert.equal(lookup(app.domain)?.domain, app.domain);
});

test('lookup accepts URLs and subdomains', () => {
  const app = apps[0];
  assert.equal(lookup(`https://www.${app.domain}/pricing`)?.domain, app.domain);
  assert.equal(lookup(`app.${app.domain}`)?.domain, app.domain);
});

test('lookup returns null for unknown sites and junk', () => {
  assert.equal(lookup('definitely-not-in-the-dataset.example'), null);
  assert.equal(lookup(''), null);
  assert.equal(lookup('com'), null);
});

test('hasFreeOption maps labels', () => {
  const pick = (label) => apps.find((a) => a.label === label).domain;
  assert.equal(hasFreeOption(pick('free')), true);
  assert.equal(hasFreeOption(pick('freemium')), true);
  assert.equal(hasFreeOption(pick('open-source')), true);
  assert.equal(hasFreeOption(pick('trial')), false);
  assert.equal(hasFreeOption(pick('paid')), false);
  assert.equal(hasFreeOption(pick('shop')), null);
  assert.equal(hasFreeOption('unknown.example'), null);
});

test('CLI prints a label and exits 0, exits 2 for unknown', () => {
  const cli = fileURLToPath(new URL('../cli.js', import.meta.url));
  const app = apps[0];
  const out = execFileSync(process.execPath, [cli, app.domain], { encoding: 'utf8' });
  assert.match(out, new RegExp(app.label.toUpperCase()));
  assert.throws(() => execFileSync(process.execPath, [cli, 'unknown.example'], { stdio: 'pipe' }), (e) => e.status === 2);
});
