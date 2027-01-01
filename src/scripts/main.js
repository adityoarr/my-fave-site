/* Interaksi bersama semua halaman: nav, reveal, kata berganti, koleksi, progres baca, dialog. */
import { initCollection } from './collection.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

/* ---------- nav mobile ---------- */
const navBtn = $('#navBtn');
const siteNav = $('#siteNav');
const setNav = (open) => {
  siteNav.classList.toggle('open', open);
  navBtn.classList.toggle('open', open);
  navBtn.setAttribute('aria-expanded', String(open));
  navBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
};
navBtn.addEventListener('click', () => setNav(!siteNav.classList.contains('open')));
siteNav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && siteNav.classList.contains('open')) { setNav(false); navBtn.focus(); }
});

/* ---------- reveal on scroll ---------- */
$$('[data-stagger]').forEach((parent) => {
  $$('.rv', parent).forEach((el, i) => { el.style.transitionDelay = `${Math.min(i * 45, 270)}ms`; });
});
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: 0.05 });
$$('.rv').forEach((el) => io.observe(el));

/* ---------- kata berganti (halaman depan) ---------- */
const flip = $('#flipWord');
if (flip && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = [
    ['lagu', 'var(--c-listen)'],
    ['film', 'var(--c-watch)'],
    ['manga', 'var(--c-read)'],
    ['game', 'var(--c-games)'],
  ];
  let wi = 0;
  setInterval(() => {
    flip.classList.add('swap');
    setTimeout(() => {
      wi = (wi + 1) % words.length;
      [flip.textContent, flip.style.color] = words[wi];
      flip.classList.remove('swap');
    }, 270);
  }, 2400);
}

/* ---------- dialog: tombol pembuka & penutup ---------- */
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open-dialog]');
  if (opener) document.getElementById(opener.dataset.openDialog)?.showModal();
  else if (e.target.closest('[data-close]')) e.target.closest('dialog')?.close();
});

/* ---------- progres baca ----------
   Tombol +1 hanya muncul di mode edit (?edit=1), karena progresnya cuma tersimpan di browser ini. */
const progress = $$('[data-progress]');
if (progress.length) {
  const editing = new URLSearchParams(location.search).get('edit') === '1';
  let store = {};
  try { store = JSON.parse(localStorage.getItem('rakkuRead')) ?? {}; } catch { /* data rusak: pakai nilai bawaan */ }

  progress.forEach((el) => {
    const { progress: key, unit } = el.dataset;
    const max = Number(el.dataset.max);
    let cur = Math.min(Number(store[key] ?? el.dataset.cur), max);
    const btn = $('.b-add', el);
    const render = () => {
      const pct = Math.round((cur / max) * 100);
      $('.prog i', el).style.width = `${pct}%`;
      $('.prog', el).setAttribute('aria-valuenow', String(pct));
      $('.b-count', el).textContent = `${unit} ${cur}/${max}`;
      $('.b-pct', el).textContent = `${pct}%`;
      el.classList.toggle('done', cur >= max);
      btn.hidden = !editing || cur >= max;
      const item = el.closest('[data-item]');
      if (item) item.dataset.pct = String(pct);
    };
    btn.addEventListener('click', () => {
      cur = Math.min(cur + 1, max);
      store[key] = cur;
      try { localStorage.setItem('rakkuRead', JSON.stringify(store)); } catch { /* penyimpanan diblokir */ }
      render();
    });
    render();
  });
}

initCollection();
$('#y').textContent = String(new Date().getFullYear());
