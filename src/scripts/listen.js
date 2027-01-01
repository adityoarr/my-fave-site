/* Halaman Listen: memuat lagu dari API dan memutar audio lokal / YouTube lewat satu now playing bar. */
import { SITE_NAME } from '../data/site';
import { esc, fallbackCover } from '../lib/cover';
import { collectionChanged } from './collection.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

const fmt = (s) => (!isFinite(s) || s <= 0
  ? '0:00'
  : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`);

/* ---------- memuat & menggambar daftar ---------- */
function trackItem(v) {
  const local = v.source === 'local' && v.localSrc;
  const li = document.createElement('li');
  li.className = 'track';
  li.dataset.item = '';
  li.dataset.cat = v.category;
  li.dataset.title = v.title;
  li.dataset.search = v.artist;
  li.dataset.artist = v.artist;
  if (local) li.dataset.src = v.localSrc;
  else li.dataset.yt = v.id;

  const artist = v.channelLink && /^https?:\/\//.test(v.channelLink)
    ? `<a class="t-channel" href="${esc(v.channelLink)}" target="_blank" rel="noopener noreferrer">${esc(v.artist)} <span aria-hidden="true">↗</span></a>`
    : `<span>${esc(v.artist)}</span>`;

  li.innerHTML = `
    <span class="t-idx" aria-hidden="true"></span>
    <button type="button" class="t-play" aria-label="Play ${esc(v.title)}">▶</button>
    <img src="${esc(v.thumb)}" alt="" width="44" height="44" loading="lazy" decoding="async">
    <div class="t-info"><strong title="${esc(v.title)}">${esc(v.title)}</strong>${artist}</div>
    <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="t-status ${local ? 'ok' : 'yt'}">● ${local ? 'local audio' : 'via YouTube'}</span>`;
  const img = $('img', li);
  img.addEventListener('error', () => { img.src = fallbackCover(v.title, 90, 90, '#ff8a5c'); }, { once: true });
  return li;
}

async function loadTracks() {
  const status = $('#listenStatus');
  const groups = $$('[data-group]');
  status.hidden = true;
  groups.forEach((g) => g.setAttribute('data-loading', ''));
  collectionChanged();

  let tracks = null;
  try {
    const r = await fetch('/api/listen');
    if (r.ok) tracks = await r.json();
  } catch (err) {
    console.warn('Failed to load songs.', err);
  }

  groups.forEach((g) => g.removeAttribute('data-loading'));
  if (Array.isArray(tracks)) {
    groups.forEach((g) => {
      const own = tracks.filter((t) => t.category === g.dataset.group);
      $('[data-list]', g).replaceChildren(...own.map(trackItem));
    });
  }
  if (!Array.isArray(tracks) || !tracks.length) {
    $('p', status).textContent = tracks
      ? 'No songs here yet.'
      : 'Couldn’t load the songs. Please try again in a moment.';
    status.hidden = false;
  }
  collectionChanged();
}

/* ---------- player ---------- */
function initPlayer() {
  const bar = $('#nowbar');
  const title = $('#nbTitle');
  const artist = $('#nbArtist');
  const playBtn = $('#nbPlay');
  const seek = $('#nbBar');
  const curEl = $('#nbCur');
  const durEl = $('#nbDur');
  const videoWrap = $('#ytPlayerWrap');
  const restore = $('#ytRestoreBtn');
  const pageTitle = document.title;
  const audio = new Audio();

  let current = null;
  let playing = false;
  let seeking = false;
  let failures = 0;
  let yt = null;       // instance YT.Player yang sudah siap
  let ytLoading = null;

  const isYt = () => Boolean(current?.dataset.yt);
  const visible = () => $$('.track').filter((t) => !t.hidden);

  function setPlaying(on) {
    playing = on;
    playBtn.textContent = on ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    bar.classList.toggle('playing', on);
    document.title = on && current ? `▶ ${current.dataset.title} — ${SITE_NAME}` : pageTitle;
    $$('.track').forEach((t) => {
      const active = t === current;
      t.classList.toggle('current', active);
      t.classList.toggle('playing', active && on);
      const b = $('.t-play', t);
      b.textContent = active && on ? '❚❚' : '▶';
      b.setAttribute('aria-label', `${active && on ? 'Pause' : 'Play'} ${t.dataset.title}`);
    });
  }

  function showTime(cur, dur) {
    durEl.textContent = fmt(dur);
    if (seeking) return;
    const ratio = dur > 0 ? cur / dur : 0;
    seek.value = String(Math.round(ratio * 1000));
    seek.style.setProperty('--p', `${ratio * 100}%`);
    seek.setAttribute('aria-valuetext', `${fmt(cur)} of ${fmt(dur)}`);
    curEl.textContent = fmt(cur);
  }

  const duration = () => (isYt() ? yt?.getDuration() ?? 0 : audio.duration) || 0;

  function showVideo(on) {
    videoWrap.classList.toggle('show', on);
    videoWrap.inert = !on;
    restore.classList.toggle('show', !on && isYt());
    restore.inert = on || !isYt();
  }

  function fail() {
    failures += 1;
    setPlaying(false);
    if (failures < visible().length) step(1);
    else artist.textContent = 'This song can’t be played.';
  }

  /** Memuat API YouTube sekali saja, saat lagu YouTube pertama diputar. */
  function loadYt() {
    ytLoading ??= new Promise((resolve, reject) => {
      const create = () => {
        const player = new window.YT.Player('ytPlayerFrame', {
          playerVars: { playsinline: 1, controls: 1, rel: 0 },
          events: {
            onReady: () => { yt = player; resolve(); },
            onError: () => { if (isYt()) fail(); },
            onStateChange: ({ data }) => {
              if (!isYt()) return;
              const S = window.YT.PlayerState;
              if (data === S.PLAYING) { failures = 0; setPlaying(true); }
              else if (data === S.PAUSED) setPlaying(false);
              else if (data === S.ENDED) step(1);
            },
          },
        });
      };
      if (window.YT?.Player) { create(); return; }
      window.onYouTubeIframeAPIReady = create;
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.onerror = () => { tag.remove(); reject(new Error('YouTube API')); };
      document.head.append(tag);
    }).catch((err) => { ytLoading = null; throw err; });
    return ytLoading;
  }

  async function play(track) {
    if (!track) return;
    audio.pause();
    if (isYt() && !track.dataset.yt) yt?.stopVideo();
    current = track;
    title.textContent = track.dataset.title;
    artist.textContent = track.dataset.artist;
    bar.classList.add('show');
    bar.inert = false;
    document.body.classList.add('has-nowbar');
    setPlaying(false);
    showTime(0, 0);

    if (track.dataset.src) {
      showVideo(false);
      audio.src = track.dataset.src;
      audio.play().catch((err) => { if (err.name === 'NotAllowedError') setPlaying(false); });
      return;
    }
    if (!videoWrap.classList.contains('show')) showVideo(false);
    try {
      if (!yt) {
        artist.textContent = 'loading the YouTube player…';
        await loadYt();
      }
      if (current !== track) return; // pengguna sudah pindah lagu
      artist.textContent = track.dataset.artist;
      yt.loadVideoById(track.dataset.yt);
    } catch {
      if (current === track) artist.textContent = 'Couldn’t load the YouTube player. Check your connection or ad blocker.';
    }
  }

  function toggle() {
    if (!current) return play(visible()[0]);
    if (isYt()) {
      if (!yt) return play(current);
      return playing ? yt.pauseVideo() : yt.playVideo();
    }
    return audio.paused ? audio.play().catch(() => setPlaying(false)) : audio.pause();
  }

  function step(dir) {
    const list = visible();
    if (!list.length) return;
    const i = list.indexOf(current);
    play(list[i < 0 ? 0 : (i + dir + list.length) % list.length]);
  }

  function close() {
    audio.pause();
    yt?.stopVideo();
    current = null;
    setPlaying(false);
    showVideo(false);
    bar.classList.remove('show');
    bar.inert = true;
    document.body.classList.remove('has-nowbar');
  }

  audio.addEventListener('play', () => { failures = 0; setPlaying(true); });
  audio.addEventListener('pause', () => { if (!isYt()) setPlaying(false); });
  audio.addEventListener('ended', () => step(1));
  audio.addEventListener('error', () => { if (current?.dataset.src) fail(); });

  setInterval(() => {
    if (!current) return;
    if (!isYt()) showTime(audio.currentTime, duration());
    else if (yt && playing) showTime(yt.getCurrentTime() || 0, duration());
  }, 500);

  seek.addEventListener('input', () => {
    seeking = true;
    seek.style.setProperty('--p', `${seek.value / 10}%`);
    curEl.textContent = fmt((seek.value / 1000) * duration());
  });
  seek.addEventListener('change', () => {
    const to = (seek.value / 1000) * duration();
    seeking = false;
    if (isYt()) yt?.seekTo(to, true);
    else if (duration()) audio.currentTime = to;
  });

  playBtn.addEventListener('click', toggle);
  $('#nbPrev').addEventListener('click', () => step(-1));
  $('#nbNext').addEventListener('click', () => step(1));
  $('#nbClose').addEventListener('click', close);
  $('#ytMinBtn').addEventListener('click', () => { showVideo(false); restore.focus(); });
  restore.addEventListener('click', () => { showVideo(true); $('#ytMinBtn').focus(); });

  document.addEventListener('click', (e) => {
    const track = e.target.closest('.track');
    if (!track || e.target.closest('a')) return;
    failures = 0;
    if (track === current) toggle();
    else play(track);
  });
}

initPlayer();
$('#listenRetry').addEventListener('click', loadTracks);
loadTracks();
