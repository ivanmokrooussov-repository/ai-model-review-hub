import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site);
  const llms = new URL('llms.txt', site);
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n# LLM summary: ${llms.href}\n`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
