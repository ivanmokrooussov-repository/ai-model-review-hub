import type { APIRoute } from 'astro';
import { freeTiersCsv } from '../../lib/dataset';

export const GET: APIRoute = () =>
  new Response(freeTiersCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="free-tiers.csv"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
