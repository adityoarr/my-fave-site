export type WatchStatus = 'ok' | 'yt' | 'no';

export interface WatchItem {
  slug: string;
  section: 'anime' | 'movie' | 'dokumenter';
  title: string;
  /** Tahun rilis, kosongkan bila tidak ada. */
  year?: number;
  /** Studio, sutradara, atau keterangan singkat. */
  by: string;
  note: string;
  status: WatchStatus;
  cover?: string;
}

export const watchStatus: Record<WatchStatus, string> = {
  ok: '✓ koleksi pribadi',
  yt: '↗ ada di YouTube',
  no: '✕ belum ada file',
};

export const watchSections = [
  { id: 'series', title: 'Series' },
  { id: 'anime', title: 'Anime' },
  { id: 'movie', title: 'Movie' },
  { id: 'dokumenter', title: 'Dokumenter' },
  { id: 'adult', title: '18+' },
];

const anilist = (file: string) => `https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/${file}`;
const wiki = (path: string) => `https://upload.wikimedia.org/wikipedia/en/${path}`;

export const heronCover = anilist('bx109979-BRHXpBkCw4oc.jpg');

export const watchItems: WatchItem[] = [
  { slug: 'frieren', section: 'anime', title: 'Frieren: Beyond Journey’s End', year: 2023, by: 'Madhouse', note: '“Anime terbaik dua dekade terakhir. No debat.”', status: 'yt', cover: anilist('bx154587-qQTzQnEJJ3oB.jpg') },
  { slug: 'vinland-saga', section: 'anime', title: 'Vinland Saga S1', year: 2019, by: 'Wit Studio', note: '“Aku tidak punya musuh. 🪓”', status: 'ok', cover: anilist('bx101348-2fhDFPCuMNiz.jpg') },
  { slug: 'mob-psycho-100', section: 'anime', title: 'Mob Psycho 100', year: 2016, by: 'Bones', note: '“Nunggu mood rewatch yang pas.”', status: 'no', cover: anilist('bx21507-6YUSbh2m0N1p.jpg') },
  { slug: 'made-in-abyss', section: 'anime', title: 'Made in Abyss', year: 2017, by: 'Kinema Citrus', note: '“Imut di luar, traumatis di dalam.”', status: 'ok', cover: anilist('bx97986-TQ7dCgbS3y5s.jpg') },
  { slug: 'interstellar', section: 'movie', title: 'Interstellar', year: 2014, by: 'Christopher Nolan', note: '“Relate sama ending-nya setiap rewatch.”', status: 'ok', cover: wiki('b/bc/Interstellar_film_poster.jpg') },
  { slug: 'whiplash', section: 'movie', title: 'Whiplash', year: 2014, by: 'Damien Chazelle', note: '“Tensi drumnya bikin ikut sesak napas.”', status: 'ok', cover: wiki('0/01/Whiplash_poster.jpg') },
  { slug: 'the-raid', section: 'movie', title: 'The Raid', year: 2011, by: 'Gareth Evans', note: '“Wajib — nunggu file rapi dulu.”', status: 'no', cover: wiki('9/9a/The_Raid_2011_poster.jpg') },
  { slug: 'spirited-away', section: 'movie', title: 'Spirited Away', year: 2001, by: 'Studio Ghibli', note: '“Comfort film sepanjang masa.”', status: 'ok', cover: anilist('bx199-sWefXJvXkDOb.jpg') },
  { slug: 'your-name', section: 'movie', title: 'Your Name', year: 2016, by: 'Makoto Shinkai', note: '“Soundtracknya masih nyangkut di kepala.”', status: 'yt', cover: anilist('bx21519-SUo3ZQuCbYhJ.png') },
  { slug: 'samudra-dalam', section: 'dokumenter', title: 'Samudra Dalam', by: 'Klip pilihan · rasa-rasa NatGeo', note: '“Biar ingat dunia masih lebih besar dari deadline.”', status: 'yt' },
  { slug: 'langit-malam-atacama', section: 'dokumenter', title: 'Langit Malam Atacama', by: 'Short · 15 detik, tapi bikin tenang', note: '“Diputar pas lagi overthinking.”', status: 'ok' },
];

export const watchMeta = (item: WatchItem) => [item.year, item.by].filter(Boolean).join(' · ');
