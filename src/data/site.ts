export const SITE_NAME = 'Personal Picks';
export const SITE_DESCRIPTION =
  'A small collection of my favorite things, updated whenever I fall for something new.';

export const navItems = [
  { href: '/', label: 'Home', color: 'var(--c-home)' },
  { href: '/listen', label: 'Listen', color: 'var(--c-listen)' },
  { href: '/watchlist', label: 'Watch', color: 'var(--c-watch)' },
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
