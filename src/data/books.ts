export interface Book {
  slug: string;
  cat: string;
  title: string;
  author: string;
  note: string;
  unit: 'ch' | 'hal';
  cur: number;
  max: number;
  flag: string;
  cover?: string;
}

export const bookCategories = [
  { id: 'manga', title: 'Manga' },
  { id: 'manhwa', title: 'Manhwa' },
  { id: 'manhua', title: 'Manhua' },
  { id: 'novel', title: 'Novel' },
  { id: 'majalah', title: 'Majalah' },
];

const anilist = (file: string) => `https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/${file}`;
const openLibrary = (id: number) => `https://covers.openlibrary.org/b/id/${id}-L.jpg`;

/** `slug` juga menjadi kunci progres di localStorage, jadi jangan diganti sembarangan. */
export const books: Book[] = [
  { slug: 'one-piece', cat: 'manga', title: 'One Piece', author: 'Eiichiro Oda', note: '“Arc Elbaf makin nggak masuk akal. Dalam artian baik.”', unit: 'ch', cur: 1112, max: 1120, flag: 'on-going', cover: anilist('bx30013-BeslEMqiPhlk.jpg') },
  { slug: 'vagabond', cat: 'manga', title: 'Vagabond', author: 'Takehiko Inoue', note: '“Hiatus 10 tahun lebih. Tetap setia. 😭”', unit: 'ch', cur: 327, max: 400, flag: 'hiatus abadi', cover: anilist('bx30656-9mW113O7rDnA.png') },
  { slug: 'solo-leveling', cat: 'manhwa', title: 'Solo Leveling', author: 'Chugong & DUBU', note: '“Tamat. Panel-nya DUBU nggak ada obat.”', unit: 'ch', cur: 179, max: 179, flag: 'tamat ✓', cover: anilist('bx105398-b673Vt5ZSuz3.jpg') },
  { slug: 'tower-of-god', cat: 'manhwa', title: 'Tower of God', author: 'SIU', note: '“Ikut dari 2014. Ini bukan hobi, ini komitmen.”', unit: 'ch', cur: 620, max: 650, flag: 'on-going', cover: anilist('bx85143-23oup3ETbFJk.jpg') },
  { slug: 'tales-of-demons-and-gods', cat: 'manhua', title: 'Tales of Demons and Gods', author: 'Mad Snail', note: '“Guilty pleasure pas makan siang.”', unit: 'ch', cur: 480, max: 520, flag: 'on-going', cover: anilist('bx86707-QD3UyAOHUEaT.jpg') },
  { slug: 'martial-peak', cat: 'manhua', title: 'Martial Peak', author: 'Momo', note: '“3.000 bab lebih. Jangan tanya kapan selesai.”', unit: 'ch', cur: 3120, max: 3500, flag: 'maraton tiap minggu', cover: anilist('bx104494-xmWuGEwxzbfB.jpg') },
  { slug: 'bumi-manusia', cat: 'novel', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', note: '“Pram bikin sejarah terasa seperti gosip tetangga. Seru.”', unit: 'hal', cur: 260, max: 535, flag: 'lagi dibaca', cover: openLibrary(6643692) },
  { slug: 'laut-bercerita', cat: 'novel', title: 'Laut Bercerita', author: 'Leila S. Chudori', note: '“Nangis di halaman terakhir, di kereta, tanpa suara.”', unit: 'hal', cur: 372, max: 372, flag: 'tamat ★', cover: openLibrary(10648285) },
  { slug: 'norwegian-wood', cat: 'novel', title: 'Norwegian Wood', author: 'Haruki Murakami', note: '“Nunggu mood baca berat datang sendiri.”', unit: 'hal', cur: 0, max: 384, flag: 'wishlist', cover: 'https://upload.wikimedia.org/wikipedia/en/e/e0/Norwegian_Wood_%28novel%29_%28Book_Cover%29.jpeg' },
  { slug: 'natgeo-okt-2026', cat: 'majalah', title: 'National Geographic', author: 'Edisi Oktober 2026', note: '“Fotonya saja sudah worth it.”', unit: 'hal', cur: 12, max: 160, flag: 'PDF di tablet' },
];

export const finishedBooks = books.filter((b) => b.cur >= b.max).length;
export const percent = (b: Book) => Math.round((b.cur / b.max) * 100);
