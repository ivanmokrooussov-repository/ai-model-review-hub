import { copyFileSync } from 'node:fs';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { affiliateHosts } from './src/config';
import { rehypeExternalLinks, rehypeResponsiveImages, rehypeWrapTables } from './src/lib/rehype';

// Canonical public address. Sitemap, canonical links, and Open Graph tags use this.
const site = 'https://ai.helmhubtools.com';

const lastmodByPath: Record<string, string> = {
  '/': '2026-12-27',
  '/about/': '2026-12-27',
  '/affiliate-disclosure/': '2026-12-27',
  '/api-pricing/': '2026-12-27',
  '/capabilities/': '2026-12-25',
  '/contact/': '2026-12-27',
  '/data/': '2026-12-27',
  '/free-tiers/': '2026-12-27',
  '/guides/': '2026-12-27',
  '/guides/alternatives-to-chatgpt/': '2026-12-27',
  '/guides/best-ai-for-writing-emails-2026/': '2026-12-27',
  '/guides/best-free-ai-chat-options-2026/': '2026-12-27',
  '/guides/best-free-llm-apis-december-2026/': '2026-12-27',
  '/guides/cheapest-llm-apis-compared-2026/': '2026-12-27',
  '/guides/claude-vs-chatgpt/': '2026-12-27',
  '/guides/how-to-calculate-llm-api-cost/': '2026-12-27',
  '/guides/how-to-pick-an-ai-model-for-everyday-work/': '2026-12-27',
  '/guides/gemini-price-change-january-2027/': '2026-12-27',
  '/research/ai-answer-sources-december-2026/': '2026-12-27',
  '/methodology/': '2026-12-27',
  '/pack/': '2026-12-19',
  '/privacy/': '2026-12-27',
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = lastmodByPath[path];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    {
      name: 'sitemap-xml-alias',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const folder = dir.pathname;
          copyFileSync(`${folder}sitemap-index.xml`, `${folder}sitemap.xml`);
        },
      },
    },
  ],
  markdown: {
    processor: unified({
      gfm: true,
      smartypants: false,
      rehypePlugins: [rehypeWrapTables, rehypeResponsiveImages, [rehypeExternalLinks, affiliateHosts]],
    }),
  },
});
