# Free or paid? 1,700 apps checked by hand

[![CI](https://github.com/dalem07bro-jpg/free-or-paid/actions/workflows/ci.yml/badge.svg)](https://github.com/dalem07bro-jpg/free-or-paid/actions/workflows/ci.yml)
[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-blue)](LICENSE)
[![Code: MIT](https://img.shields.io/badge/code-MIT-green)](LICENSE-CODE)

```console
$ npx free-or-paid notion.so
Notion (notion.so): FREEMIUM (free plan with limits, plus paid plans)
  checked 2026-11-01, details: https://costdar.com/is-notion-free/
```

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

The same data as JSON: [`apps.json`](apps.json), built from `apps.csv`.

## Use it in code

```sh
npm install free-or-paid
```

```js
import { lookup, hasFreeOption, apps } from 'free-or-paid';

lookup('https://www.notion.so/pricing');
// { name: 'Notion', domain: 'notion.so', label: 'freemium', category: 'note-taking-apps', ... }

lookup('app.mega.io').label; // 'freemium' (subdomains fall back to the main domain)

hasFreeOption('notion.so'); // true  (free, freemium or open-source)
hasFreeOption('some-unknown-site.com'); // null (not in the dataset)

apps.filter((a) => a.category === 'vpns' && a.label === 'free');
```

TypeScript types are included. No dependencies, Node.js 18 or newer. Without npm, load the JSON directly from
`https://raw.githubusercontent.com/dalem07bro-jpg/free-or-paid/main/apps.json`.

### Command line

```sh
npx free-or-paid notion.so figma.com canva.com
npx free-or-paid notion.so --json
```

The exit code is `0` if every site was found and `2` if one was not, so you can use it in scripts.

## Contributing

Found a wrong label or a missing app? Open an issue with the [Wrong label](../../issues/new?template=wrong-label.yml) or [Add an app](../../issues/new?template=add-app.yml) form, or send a pull request. Every row is checked automatically. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The data (`apps.csv`, `apps.json`) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): you may use, share and change it, also commercially, as long as you credit Costdar with a link, for example:

> Source: [Costdar](https://costdar.com), "Free or paid? 1,700 apps checked by hand", November 2026.

The code (library, CLI, scripts) is [MIT](LICENSE-CODE).
