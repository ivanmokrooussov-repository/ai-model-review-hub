# AI Model & Tool Review Hub

Live site: [https://ai.helmhubtools.com](https://ai.helmhubtools.com)

AI Model & Tool Review Hub is a free static site for freelancers and small teams. Ivan publishes it. Visitors can:

- Compare AI chat plans and API list prices
- Estimate a monthly API bill in the browser
- Download the price and free-tier datasets as CSV or JSON
- Read the methodology, cite the data, and email corrections to [hello@helmhubtools.com](mailto:hello@helmhubtools.com)
- Buy the optional Starter Pack for $2.99 USD on Gumroad

The canonical address is `https://ai.helmhubtools.com`. Requests to the Cloudflare `pages.dev` hostname redirect there.

## What is on the site

- Guides and comparisons under `/guides/`
- Research notes under `/research/`
- API cost table and calculator at `/api-pricing/`
- Free API tiers at `/free-tiers/`
- Downloadable datasets at `/data/`
- Methodology, about, contact, privacy, and affiliate disclosure pages

Cloudflare Web Analytics is enabled. It sets no cookies and does not track visitors across sites. Google site verification is present. Helm Hub family links stay in the footer.

## Local development

Node.js 22 or later:

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

## Publish

Cloudflare Pages builds this repository with:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: `22`

The public hostname is already set in `astro.config.ts`. Sitemap, canonical links, and Open Graph tags use `https://ai.helmhubtools.com`.

## Update prices

Edit `src/data/api-pricing.json` and `src/data/free-tiers.json`. Keep the matching guide tables in `content/guides/` in the same commit. Each row should keep its official source URL and check date.

## IndexNow

The IndexNow key file is served at `/124490f06e19182b89a084390bee1214.txt`.

After a production build, submit the sitemap URLs with:

```bash
node scripts/submit-indexnow.mjs
```

Do not run that script as part of the normal build. It notifies IndexNow and should be used only when you intend to submit.

## Add a guide

1. Create a Markdown file in `content/guides/`.
2. Use a lowercase hyphenated `slug` that matches the file name.
3. Set `title`, `date`, `category`, and `summary`.
4. Commit and push. Cloudflare rebuilds from `main`.

To hide a draft, add `draft: true`.
