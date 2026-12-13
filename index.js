// free-or-paid: is an app free, freemium, a trial or paid?
// Data: apps.csv (CC BY 4.0, Costdar). Code: MIT.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/** @type {import('./index').App[]} */
export const apps = require('./apps.json');

export const LABELS = ['free', 'freemium', 'trial', 'paid', 'open-source', 'shop'];

const byDomain = new Map(apps.map((app) => [app.domain, app]));

/**
 * Turns "https://www.Notion.so/pricing?x=1" into "notion.so".
 * @param {string} input
 */
export function normalizeDomain(input) {
  if (typeof input !== 'string') return '';
  let s = input.trim().toLowerCase();
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, ''); // scheme
  s = s.split(/[/?#]/)[0]; // path, query, hash
  s = s.replace(/^[^@]*@/, ''); // user:pass@
  s = s.replace(/:\d+$/, ''); // port
  s = s.replace(/\.$/, ''); // trailing dot
  s = s.replace(/^www\d*\./, '');
  return s;
}

/**
 * Finds an app by URL or domain. Subdomains fall back to the parent domain,
 * so "app.notion.so" finds notion.so.
 * @param {string} urlOrDomain
 */
export function lookup(urlOrDomain) {
  let domain = normalizeDomain(urlOrDomain);
  while (domain.includes('.')) {
    const app = byDomain.get(domain);
    if (app) return app;
    domain = domain.slice(domain.indexOf('.') + 1);
  }
  return null;
}

/**
 * true if you can use the app for free without a time limit (free, freemium, open-source),
 * false if it is trial-only or paid, null if unknown or an online shop.
 * @param {string} urlOrDomain
 */
export function hasFreeOption(urlOrDomain) {
  const app = lookup(urlOrDomain);
  if (!app || app.label === 'shop') return null;
  return app.label === 'free' || app.label === 'freemium' || app.label === 'open-source';
}

/** All categories, sorted. */
export const categories = [...new Set(apps.map((app) => app.category))].sort();
