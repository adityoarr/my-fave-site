export interface Book {
  id: string;
  cat: string;
  title: string;
  author: string;
  note: string;
  unit: 'chapter' | 'page';
  cur: number;
  /** null bila jumlah akhirnya belum diketahui. */
  max: number | null;
  flag: string;
  cover?: string;
  /** Kode video YouTube, bila datanya berasal dari sana. */
  video?: string;
  createdAt: string;
}

export const bookCategories = [
  { id: 'manga', title: 'Manga' },
  { id: 'manhwa', title: 'Manhwa' },
  { id: 'manhua', title: 'Manhua' },
  { id: 'novel', title: 'Novels' },
  { id: 'magazine', title: 'Magazines' },
];

const ALIASES: Record<string, string> = { novels: 'novel', magazines: 'magazine', majalah: 'magazine' };
export const normalizeBookCategory = (raw: unknown) => {
  const id = String(raw ?? '').toLowerCase().trim();
  return ALIASES[id] ?? id;
};
export const bookCategoryTitle = (id: string) => bookCategories.find((c) => c.id === id)?.title ?? id;

export const isFinished = (b: Book) => b.max !== null && b.cur >= b.max;
export const percent = (b: Book) => (b.max ? Math.round((b.cur / b.max) * 100) : null);
