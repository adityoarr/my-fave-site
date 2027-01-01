/* Menambahkan judul dari API ke grid watchlist. */
import { esc, fallbackCover } from '../lib/cover';
import { collectionChanged } from './collection.js';

const card = (s) => `
  <a class="poster" href="/series/${encodeURIComponent(s.id)}" data-item data-cat="${esc(s.section)}"
     data-title="${esc(s.title)}" data-search="${esc(s.category)}" data-year="${esc(s.year)}">
    <div class="p-cover">
      <img src="${fallbackCover(s.title)}" alt="" width="400" height="600">
      <span class="p-status api">▶ ${Number(s.episodes) || 0} episode</span>
    </div>
    <div class="p-meta">
      <strong>${esc(s.title)}</strong>
      <span>${esc([s.year, s.category].filter(Boolean).join(' · '))}</span>
    </div>
  </a>`;

async function load() {
  const status = document.getElementById('watchStatus');
  const series = document.querySelector('[data-group="series"]');
  status.hidden = true;
  series.setAttribute('data-loading', '');
  collectionChanged();

  let items = null;
  try {
    const r = await fetch('/api/watchlists');
    if (r.ok) items = await r.json();
  } catch (err) {
    console.warn('Gagal memuat watchlist dari API.', err);
  }

  series.removeAttribute('data-loading');
  if (Array.isArray(items)) {
    document.querySelectorAll('.skeleton').forEach((el) => el.remove());
    items.forEach((s) => {
      const list = document.querySelector(`[data-group="${CSS.escape(s.section ?? '')}"] [data-list]`);
      if (list) list.insertAdjacentHTML('beforeend', card(s));
      else console.warn('Kategori watchlist tidak dikenal, dilewati:', s.category);
    });
  } else {
    status.hidden = false;
  }
  collectionChanged();
}

document.getElementById('watchRetry').addEventListener('click', load);
load();
