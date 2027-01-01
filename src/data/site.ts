export const SITE_NAME = 'vibes·arr';
export const SITE_DESCRIPTION =
  'Arsip kecil hal-hal favorit. Dikurasi manual, diperbarui tiap lagi jatuh cinta sama sesuatu yang baru.';

/** Tanggal kurasi terakhir, dipakai di halaman depan. */
export const LAST_UPDATED = '9 Nov 2026';

export const navItems = [
  { href: '/', label: 'Home', color: 'var(--c-home)' },
  { href: '/listen', label: 'Listen', color: 'var(--c-listen)' },
  { href: '/watchlist', label: 'Watchlist', color: 'var(--c-watch)' },
  { href: '/read', label: 'Read', color: 'var(--c-read)' },
  { href: '/games', label: 'Games', color: 'var(--c-games)' },
];

/** Isi `href` untuk menampilkan tautan di footer. Yang kosong tidak ditampilkan. */
export const socialItems = [
  { label: 'Letterboxd', href: '' },
  { label: 'AniList', href: '' },
  { label: 'Last.fm', href: '' },
  { label: 'Steam', href: '' },
  { label: 'Goodreads', href: '' },
];
