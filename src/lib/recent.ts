/** Satu item terbaru dari setiap kategori di satu menu. */
export function latestPerCategory<T extends { createdAt: string }>(items: T[], categoryOf: (item: T) => string | null): T[] {
  const latest = new Map<string, T>();
  for (const item of items) {
    const category = categoryOf(item);
    if (!category) continue;
    const current = latest.get(category);
    if (!current || item.createdAt > current.createdAt) latest.set(category, item);
  }
  return [...latest.values()];
}

const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', ...options }).format(new Date(iso));

/** "11 Nov", atau "11 Nov 2026" bila bukan tahun ini. */
export function shortDate(iso: string, now = new Date()): string {
  if (isNaN(Date.parse(iso))) return '';
  const sameYear = format(iso, { year: 'numeric' }) === format(now.toISOString(), { year: 'numeric' });
  return format(iso, { day: '2-digit', month: 'short', ...(sameYear ? {} : { year: 'numeric' }) });
}
