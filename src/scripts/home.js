/* Melengkapi hitungan rak di halaman depan dengan data API. Bila gagal, teks bawaan tetap dipakai. */
async function items(url) {
  try {
    const r = await fetch(url);
    const data = r.ok ? await r.json() : [];
    return Array.isArray(data) ? data.length : 0;
  } catch {
    return 0;
  }
}

async function update(name, url, unit) {
  const n = await items(url);
  if (!n) return;
  document.querySelectorAll(`[data-count="${name}"]`).forEach((el) => {
    el.textContent = `${Number(el.dataset.base ?? 0) + n} ${unit}`;
  });
}

update('listen', '/api/yt-fave', 'lagu');
update('watch', '/api/watchlists', 'tontonan');
