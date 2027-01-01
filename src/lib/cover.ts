/** Escape teks sebelum disisipkan ke HTML/SVG. */
export const esc = (s: unknown): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

/** Sampul buatan (inisial judul) untuk item tanpa gambar atau gambar yang gagal dimuat. */
export function fallbackCover(title: string, width = 400, height = 600, accent = '#79c0ff'): string {
  const initial = esc((Array.from((title || '?').trim())[0] ?? '?').toUpperCase());
  const size = Math.round(Math.min(width, height) * 0.45);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#332a23"/><stop offset="1" stop-color="#171310"/></linearGradient></defs>` +
    `<rect width="100%" height="100%" fill="url(#g)"/>` +
    `<text x="50%" y="50%" dy=".35em" font-family="sans-serif" font-weight="700" font-size="${size}" fill="${accent}" opacity=".85" text-anchor="middle">${initial}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
