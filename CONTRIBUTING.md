# Contributing

Thanks for helping keep the data right. Prices and free plans change all the time, so every correction counts.

## Report a wrong label or a missing app

No code needed: open an issue with the [Wrong label](../../issues/new?template=wrong-label.yml) or [Add an app](../../issues/new?template=add-app.yml) form. Please always link the official pricing page.

## Change the data yourself

1. Edit `apps.csv`. One row per site:
   - `domain`: lowercase, without `https://` and without `www.`, for example `notion.so`
   - `label`: one of `free`, `freemium`, `trial`, `paid`, `open-source`, `shop` (see the [README](README.md#the-file) for what each means)
   - `category`: an existing category if one fits, otherwise a new one in `lowercase-with-dashes`
   - `costdar_page`: leave empty for new apps, it is filled in when the app goes live on Costdar
   - `pricing_page`: the official page your label is based on
   - `checked_on`: the date you checked, `YYYY-MM-DD`
2. Run `npm run build` to update `apps.json`, then `npm test`. You need Node.js 18 or newer, nothing else to install.
3. Open a pull request. CI runs the same checks.

## How we decide on a label

- Use only the official pricing page or terms, not review sites.
- If there is any free plan with no time limit, it is `freemium`, even if it is small.
- "Free trial" that turns into a paid plan, or a free plan that ends after N days, is `trial`.
- Open source that you can self-host is `open-source`, even if there is also a paid cloud version.
- When in doubt, say so in the pull request and we decide together.

## Code

The lookup library (`index.js`), the CLI (`cli.js`) and the scripts have no dependencies. Please keep it that way. Add a test in `test/` for any new behaviour.
