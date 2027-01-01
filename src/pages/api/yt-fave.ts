import type { APIRoute } from 'astro';
import { getSongs } from '../../lib/api';

export const prerender = false;

const FILTERS = ['category', 'channelName', 'search', 'sort', 'direction'];

export const GET: APIRoute = async ({ url }) => {
  const filters = Object.fromEntries([...url.searchParams].filter(([key, value]) => FILTERS.includes(key) && value));
  try {
    return Response.json(await getSongs(filters), { headers: { 'Cache-Control': 'public, max-age=300' } });
  } catch (err) {
    console.error('[yt-fave] upstream error:', err);
    return Response.json({ error: 'upstream failed' }, { status: 502 });
  }
};
