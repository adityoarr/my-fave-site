/* Menambahkan judul dari API ke grid watchlist. */
import { esc, fallbackCover } from '../lib/cover';
import { collectionChanged } from './collection.js';

const card = (s) => `
  <a class="poster" href="/series/${encodeURIComponent(s.id)}" data-item data-cat="${esc(s.section)}"
     data-title="${esc(s.title)}" data-search="${esc(s.category)}" data-year="${esc(s.year)}">
    <div class="p-cover">
      <img src="${esc(s.cover || fallbackCover(s.title))}" data-fb="${fallbackCover(s.title)}"
           onerror="this.onerror=null;this.src=this.dataset.fb" alt="" width="400" height="600"
           loading="lazy" decoding="async" referrerpolicy="no-referrer">
      <span class="p-status api">▶ ${Number(s.episodes) || 0} ${Number(s.episodes) === 1 ? 'episode' : 'episodes'}</span>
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
    const r = await fetch('/api/watch');
    if (r.ok) items = await r.json();
  } catch (err) {
    console.warn('Failed to load the watchlist from the API.', err);
  }

  series.removeAttribute('data-loading');
  if (Array.isArray(items)) {
    document.querySelectorAll('.skeleton').forEach((el) => el.remove());
    items.forEach((s) => {
      const list = document.querySelector(`[data-group="${CSS.escape(s.section ?? '')}"] [data-list]`);
      if (list) list.insertAdjacentHTML('beforeend', card(s));
      else console.warn('Unknown watchlist category, skipped:', s.category);
    });
  }
  if (!items?.length) {
    status.querySelector('p').textContent = items
      ? 'Nothing to watch here yet.'
      : 'Couldn’t load the list. Please try again in a moment.';
    status.hidden = false;
  }
  collectionChanged();
}

document.getElementById('watchRetry').addEventListener('click', load);
load();
