export type GameStatus = 'play' | 'done' | 'back' | 'drop';

export interface Game {
  slug: string;
  title: string;
  status: GameStatus;
  platforms: string[];
  hours: number;
  rating?: number;
  note: string;
  cover?: string;
}

export const gameStatus: Record<GameStatus, { label: string; filter: string }> = {
  play: { label: '● lagi main', filter: 'Lagi main' },
  done: { label: '✓ tamat', filter: 'Tamat' },
  back: { label: '◌ backlog', filter: 'Backlog' },
  drop: { label: '✕ dropped', filter: 'Dropped' },
};

const steam = (id: number) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_600x900.jpg`;

export const games: Game[] = [
  { slug: 'hades-2', title: 'Hades II', status: 'play', platforms: ['PC', 'Switch'], hours: 84, rating: 4.9, note: '“Supergiant nggak pernah miss. Sekali run lagi deh… (84 jam kemudian)”', cover: steam(1145350) },
  { slug: 'elden-ring', title: 'Elden Ring + Shadow of the Erdtree', status: 'done', platforms: ['PC'], hours: 210, rating: 4.7, note: '“Tamat setelah tiga tahun denial. Malenia, aku maafkan kamu.”', cover: steam(1245620) },
  { slug: 'stardew-valley', title: 'Stardew Valley', status: 'play', platforms: ['PC', 'Android'], hours: 340, rating: 4.8, note: '“Satu petak lagi, janji. (narasi: tidak berhenti di satu petak)”', cover: steam(413150) },
  { slug: 'celeste', title: 'Celeste', status: 'done', platforms: ['Switch'], hours: 26, rating: 5, note: '“Nangis di chapter 7. Nggak malu.”', cover: steam(504230) },
  { slug: 'hollow-knight', title: 'Hollow Knight', status: 'back', platforms: ['PC'], hours: 11, note: '“Nyangkut di Radiance. Someday, ksatria kecil. Someday.”', cover: steam(367520) },
  { slug: 'disco-elysium', title: 'Disco Elysium', status: 'back', platforms: ['PC'], hours: 0, note: '“Nunggu mood baca berat. Katanya sih game terbaik dekade ini.”', cover: steam(632470) },
  { slug: 'tears-of-the-kingdom', title: 'Zelda: Tears of the Kingdom', status: 'done', platforms: ['Switch'], hours: 150, rating: 4.9, note: '“Aku datang untuk menyelamatkan Zelda, aku stayed untuk bikin pesawat.”', cover: 'https://upload.wikimedia.org/wikipedia/en/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg' },
  { slug: 'dead-cells', title: 'Dead Cells', status: 'drop', platforms: ['Android'], hours: 40, rating: 3.5, note: '“Seru kok. Tapi jariku menyerah duluan 😅”', cover: steam(588650) },
];

export const totalHours = games.reduce((sum, g) => sum + g.hours, 0);

export const hoursLabel = (g: Game) => (g.hours ? `± ${g.hours} jam` : '0 jam');

export const ratingLabel = (g: Game) => {
  if (g.rating == null) return 'belum dinilai';
  const full = Math.floor(g.rating + 0.35);
  return `${'★'.repeat(full)}${'☆'.repeat(5 - full)} ${g.rating.toFixed(1)}`;
};
