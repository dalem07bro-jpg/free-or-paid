export type Label = 'free' | 'freemium' | 'trial' | 'paid' | 'open-source' | 'shop';

export interface App {
  /** Product name, e.g. "Notion" */
  name: string;
  /** The site that was checked, e.g. "notion.so" */
  domain: string;
  label: Label;
  /** Costdar category, e.g. "note-taking-apps" */
  category: string;
  /** Costdar page with plans, prices and the source sentence */
  costdar_page: string;
  /** The official pricing page the label is based on */
  pricing_page: string;
  /** Date of the check, YYYY-MM-DD */
  checked_on: string;
}

export const apps: App[];
export const LABELS: Label[];
export const categories: string[];

/** Turns "https://www.Notion.so/pricing" into "notion.so". */
export function normalizeDomain(input: string): string;

/** Finds an app by URL or domain. Subdomains fall back to the parent domain. */
export function lookup(urlOrDomain: string): App | null;

/**
 * true for free, freemium and open-source; false for trial and paid;
 * null if the app is unknown or an online shop.
 */
export function hasFreeOption(urlOrDomain: string): boolean | null;
