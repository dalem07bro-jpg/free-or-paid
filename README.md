# Free or paid? 1,700 apps checked by hand

Is it free, freemium, only a free trial or paid? This dataset answers that for about 1,700 popular apps, web services and online shops. Every label was set by hand from the app's official pricing page in November 2026.

It is the data behind [Costdar](https://costdar.com), a free tool that checks any website the same way: paste an address and see in a second whether it is free, with its plans, prices and the sentence from the pricing page as proof.

## What we found

Out of 1,604 apps (online shops left out):

| What you get for free | Share |
|---|---|
| Completely free | 8.7% |
| Open source | 14.5% |
| Freemium (free plan with limits) | 49.8% |
| Free trial only | 19.5% |
| Paid only | 7.7% |

About **1 in 5** apps only offers a free trial, often behind a "Try for free" button. In some categories it is almost every second one:

| Category | Trial only |
|---|---|
| Customer support tools | 50% |
| Accounting and invoicing software | 47% |
| AI writing tools | 45% |
| Mac utilities | 44% |

The full report with all categories: [How many "free" apps are really free?](https://costdar.com/report/free-apps-2026/) ([German version](https://costdar.com/de/bericht/kostenlose-apps-2026/)).

## The file

[`apps.csv`](apps.csv), one row per app:

| Column | Meaning |
|---|---|
| `name` | Product name |
| `domain` | The site that was checked |
| `label` | `free`, `freemium`, `trial`, `paid`, `open-source` or `shop` |
| `category` | Costdar category, for example `vpns` or `note-taking-apps` |
| `costdar_page` | Page with plans, prices and the source sentence |
| `pricing_page` | The official page the label is based on |
| `checked_on` | Date of the check |

**Labels:** `free` means free to use with no time limit and no paid plan needed. `freemium` means a free plan with limits plus paid plans. `trial` means free only for a limited time. `paid` means no free access. `open-source` means the code is free and can be self-hosted. `shop` marks online shops, where "free" does not apply.

Prices and plans change. For the current answer, open the `costdar_page` link or check the site on [costdar.com](https://costdar.com).

## Using the data

The data is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): you may use, share and change it, also commercially, as long as you credit Costdar with a link, for example:

> Source: [Costdar](https://costdar.com), "Free or paid? 1,700 apps checked by hand", November 2026.

Found a wrong label? Open an issue, or check the site on [costdar.com](https://costdar.com).
