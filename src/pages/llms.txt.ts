import type { APIRoute } from 'astro';
import { getGuides, guidePath } from '../lib/guides';
import { pricingChecked } from '../lib/pricing';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.href.replace(/\/$/, '') ?? 'https://ai.helmhubtools.com';
  const guides = await getGuides();
  const guideLines = guides
    .map((guide) => `- [${guide.data.title}](${origin}${guidePath(guide.data.slug)}): ${guide.data.summary}`)
    .join('\n');

  const body = `# AI Model & Tool Review Hub

> Practical AI model comparisons, sourced API cost math, and free-tier notes for freelancers and small teams. Ivan publishes the site. Canonical host: ${origin}

This is a free static site. It does not publish invented benchmark scores. API prices were checked on ${pricingChecked} against official vendor pages. If a vendor page disagrees, trust the vendor page.

## Key pages

- [Home](${origin}/): what the site is and the latest guides
- [API Cost Table](${origin}/api-pricing/): list prices, calculator, worked examples, citation snippet
- [Free API tiers](${origin}/free-tiers/): which providers list a free developer API
- [Downloadable data](${origin}/data/): CSV and JSON datasets
- [API prices JSON](${origin}/data/api-pricing.json)
- [API prices CSV](${origin}/data/api-pricing.csv)
- [Free tiers JSON](${origin}/data/free-tiers.json)
- [Free tiers CSV](${origin}/data/free-tiers.csv)
- [Capabilities](${origin}/capabilities/)
- [Methodology](${origin}/methodology/)
- [About](${origin}/about/)
- [Contact](${origin}/contact/)

## Guides

${guideLines}

## Optional

- [Starter Pack](${origin}/pack/): optional $2.99 USD download on Gumroad
- [Sitemap](${origin}/sitemap-index.xml)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
