import type { APIRoute } from 'astro';
import { getWatchlists } from '../../lib/api';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    return Response.json(await getWatchlists(), { headers: { 'Cache-Control': 'public, max-age=300' } });
  } catch (err) {
    console.error('[watchlists] upstream error:', err);
    return Response.json({ error: 'upstream failed' }, { status: 502 });
  }
};
