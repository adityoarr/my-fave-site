/** Akses ke YT-Fave API dari sisi server. Setel YT_FAVE_API untuk memakai server lain, misalnya saat uji lokal. */
import { normalizeBookCategory, type Book } from '../data/books';
import { type Game } from '../data/games';

export const API = import.meta.env.YT_FAVE_API || 'https://api.adityoarr.com/yt-fave/v1';

export class ApiError extends Error {
  constructor(public status: number, path: string) {
    super(`Upstream ${status}: ${path}`);
  }
}

async function request(path: string): Promise<any> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new ApiError(res.status, path);
  return (await res.json())?.data;
}

/** Mengambil semua halaman dari endpoint daftar. */
export async function fetchAll(path: string, params: Record<string, string> = {}, maxPages = 20): Promise<any[]> {
  const all: any[] = [];
  for (let page = 0; page < maxPages; page++) {
    const data = await request(`${path}?${new URLSearchParams({ ...params, page: String(page), size: '100' })}`);
    all.push(...(data?.content ?? []));
    if (data?.last ?? true) break;
  }
  return all;
}

/* ---------- Listen ---------- */
const SONG_CATEGORIES: Record<string, string> = {
  'ost anime': 'ost',
  'non-anime': 'non',
  remix: 'remix',
  instrumental: 'instrumental',
  islamic: 'islamic',
};

export async function getSongs(filters: Record<string, string> = {}) {
  const rows = await fetchAll('/listen', { sort: 'createdAt', direction: 'asc', ...filters }, 10);
  return rows
    .filter((v) => v?.videoCode)
    .map((v) => ({
      id: v.videoCode as string,
      title: (v.title || 'Untitled') as string,
      artist: (v.channelName || 'YouTube') as string,
      channelLink: v.channelLink || null,
      thumb: String(v.thumbnailLink || '').replace(/(maxres|sd)default\.jpg$/, 'hqdefault.jpg')
        || `https://i.ytimg.com/vi/${v.videoCode}/hqdefault.jpg`,
      category: SONG_CATEGORIES[String(v.musicCategory || '').toLowerCase().trim()] ?? 'non',
      source: v.source || 'youtube', // 'youtube' atau 'local'
      localSrc: v.localSrc || null,
      createdAt: (v.createdAt ?? '') as string,
    }));
}

/* ---------- Watch ---------- */
const WATCH_SECTIONS: Record<string, string> = {
  series: 'series',
  anime: 'anime',
  movie: 'movie',
  film: 'movie',
  dokumenter: 'dokumenter',
  documentary: 'dokumenter',
  '18+': 'adult',
  adult: 'adult',
};

export async function getWatchlists() {
  const rows = await fetchAll('/watch', { sort: 'createdAt', direction: 'desc' });
  return rows
    .filter((w) => w?.id)
    .map((w) => ({
      id: String(w.id),
      title: (w.title || 'Untitled') as string,
      category: (w.category || '-') as string,
      section: WATCH_SECTIONS[String(w.category ?? '').toLowerCase().trim()] ?? null, // null = kategori tidak dikenal
      year: (w.year ?? null) as number | null,
      cover: (w.coverLink || undefined) as string | undefined,
      episodes: (w.detailCount ?? 0) as number,
      createdAt: (w.createdAt ?? '') as string,
    }));
}

/* ---------- Read ---------- */
const toBook = (b: any): Book => ({
  id: String(b.id),
  cat: normalizeBookCategory(b.category),
  title: b.title || 'Untitled',
  author: b.author ?? '',
  note: b.note ?? '',
  unit: b.unit === 'page' ? 'page' : 'chapter',
  cur: Number(b.progress) || 0,
  max: b.total ?? null,
  flag: b.status ?? '',
  cover: b.coverLink || undefined,
  video: b.videoCode || undefined,
  createdAt: b.createdAt ?? '',
});
export const getBooks = async () => (await fetchAll('/read')).filter((b) => b?.id).map(toBook);
export const getBook = async (id: string) => toBook(await request(`/read/${encodeURIComponent(id)}`));

/* ---------- Games ---------- */
const toGame = (g: any): Game => ({
  id: String(g.id),
  title: g.title || 'Untitled',
  status: g.status,
  platforms: g.platforms ?? [],
  hours: Number(g.hours) || 0,
  rating: g.rating ?? null,
  note: g.note ?? '',
  cover: g.coverLink || undefined,
  video: g.videoCode || undefined,
  createdAt: g.createdAt ?? '',
});
export const getGames = async () => (await fetchAll('/games')).filter((g) => g?.id).map(toGame);
export const getGame = async (id: string) => toGame(await request(`/games/${encodeURIComponent(id)}`));

/** Simpan halaman di CDN 5 menit. Jangan dipakai saat ada data yang gagal dimuat. */
export const cachePage = (headers: Headers) =>
  headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
