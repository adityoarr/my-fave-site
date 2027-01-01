export type GameStatus = 'playing' | 'finished' | 'backlog' | 'dropped';

export interface Game {
  id: string;
  title: string;
  status: GameStatus;
  platforms: string[];
  hours: number;
  rating: number | null;
  note: string;
  cover?: string;
  /** Kode video YouTube, bila datanya berasal dari sana. */
  video?: string;
  createdAt: string;
}

export const gameStatus: Record<GameStatus, { label: string; filter: string }> = {
  playing: { label: '● playing', filter: 'Playing' },
  finished: { label: '✓ finished', filter: 'Finished' },
  backlog: { label: '◌ backlog', filter: 'Backlog' },
  dropped: { label: '✕ dropped', filter: 'Dropped' },
};

export const hoursLabel = (g: Game) => (g.hours ? `~${g.hours} ${g.hours === 1 ? 'hour' : 'hours'}` : 'not started');

export const ratingLabel = (g: Game) => {
  if (g.rating == null) return 'not rated yet';
  const full = Math.floor(g.rating + 0.35);
  return `${'★'.repeat(full)}${'☆'.repeat(5 - full)} ${g.rating.toFixed(1)}`;
};
