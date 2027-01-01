/* Interaksi bersama semua halaman: nav, reveal, kata berganti, koleksi, dialog. */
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
  navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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
    ['songs', 'var(--c-listen)'],
    ['films', 'var(--c-watch)'],
    ['manga', 'var(--c-read)'],
    ['games', 'var(--c-games)'],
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

initCollection();
$('#y').textContent = String(new Date().getFullYear());
