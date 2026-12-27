import type { APIRoute } from 'astro';
import { freeTiersDataset } from '../../lib/dataset';

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(freeTiersDataset(), null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
