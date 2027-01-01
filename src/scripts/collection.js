/* Pencarian, filter, dan pengurutan untuk halaman yang memakai Toolbar.astro.
   Item: [data-item] dengan data-cat, data-title, data-search.
   Daftar: [data-list]. Grup opsional: [data-group]; selama data-loading grup tetap tampil. */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const normalize = (s) => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Panggil setelah item ditambahkan secara dinamis. */
export const collectionChanged = () => document.dispatchEvent(new Event('collection:changed'));

export function initCollection() {
  const bar = $('[data-toolbar]');
  if (!bar) return;

  const search = $('[data-search-input]', bar);
  const sort = $('[data-sort-input]', bar);
  const buttons = $$('[data-filter]', bar);
  const countEl = $('[data-result-count]', bar);
  const noResult = $('[data-no-result]');
  let filter = 'all';
  let nextOrder = 0;

  const compare = (key, dir) => (a, b) => {
    if (key === 'default') return a.dataset.order - b.dataset.order;
    const x = a.dataset[key] ?? '';
    const y = b.dataset[key] ?? '';
    // Item tanpa nilai selalu di akhir
    if (!x || !y) return (x ? 0 : 1) - (y ? 0 : 1);
    const diff = isNaN(x) || isNaN(y) ? x.localeCompare(y, 'en', { numeric: true }) : x - y;
    return (dir === 'desc' ? -diff : diff) || a.dataset.order - b.dataset.order;
  };

  const total = (n) => `${n} ${bar.dataset.unit}${n === 1 ? '' : 's'}`;

  function apply() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    const [key, dir] = sort.value.split(':');
    const items = $$('[data-item]');

    items.forEach((item) => {
      item.dataset.order ??= String(nextOrder++);
      const text = normalize(`${item.dataset.title} ${item.dataset.search ?? ''}`);
      item.hidden = !((filter === 'all' || item.dataset.cat === filter) && words.every((w) => text.includes(w)));
    });

    $$('[data-list]').forEach((list) => {
      const own = $$('[data-item]', list);
      const sorted = [...own].sort(compare(key, dir));
      if (sorted.some((el, i) => el !== own[i])) list.append(...sorted);
    });

    let loading = false;
    $$('[data-group]').forEach((group) => {
      const visible = $$('[data-item]', group).filter((i) => !i.hidden).length;
      const waiting = group.hasAttribute('data-loading') && !words.length
        && (filter === 'all' || filter === group.dataset.group);
      loading ||= waiting;
      group.hidden = !visible && !waiting;
      const count = $('[data-group-count]', group);
      if (count) count.textContent = waiting ? 'loading…' : total(visible);
    });

    const shown = items.filter((i) => !i.hidden).length;
    countEl.textContent = loading && !shown ? '' : shown === items.length
      ? total(shown)
      : `${shown} of ${total(items.length)}`;
    // Saat belum ada item sama sekali, pesan status halaman yang berbicara
    noResult.hidden = loading || shown > 0 || items.length === 0;
  }

  function setFilter(value) {
    filter = value;
    buttons.forEach((b) => {
      const on = b.dataset.filter === value;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    apply();
  }

  buttons.forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  $('[data-reset]')?.addEventListener('click', () => {
    search.value = '';
    setFilter('all');
    search.focus();
  });
  document.addEventListener('collection:changed', apply);
  apply();
}
