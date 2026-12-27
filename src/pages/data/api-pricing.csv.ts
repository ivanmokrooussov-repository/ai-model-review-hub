import type { APIRoute } from 'astro';
import { apiPricingCsv } from '../../lib/dataset';

export const GET: APIRoute = () =>
  new Response(apiPricingCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="api-pricing.csv"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
