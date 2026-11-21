// Songs and Videos pages. One player sits at the top; tapping an item loads it there,
// so the child never leaves the website.
import { SONGS, VIDEOS, VIDEO_CATS } from './media.js';
import { stop } from './audio.js';

const embed = (id) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
const thumb = (id) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function mediaViews({ app, backBtn, $ }) {
  /** Shared page: filter chips, player, list. */
  function page({ kind, heading, items, filters, filterOf, current }) {
    backBtn.hidden = false;
    const shown = current === 'all' ? items : items.filter((x) => filterOf(x) === current);
    let playing = -1;

    const section = $(`<section class="media">
      <h2 class="title">${heading}</h2>
      <div class="chips">${filters.map((f) =>
        `<a class="chip${f.id === current ? ' on' : ''}" href="#/${kind}/${f.id}">${f.en} · ${f.hi}</a>`).join('')}</div>
      <div class="player" aria-live="polite"><div class="ph"><span>${kind === 'songs' ? '🎧' : '📺'}</span><p>Tap ${kind === 'songs' ? 'a song' : 'a video'} to play it here</p></div></div>
      <div class="pctl" hidden><button class="prev" aria-label="Previous">◀ Prev</button><b class="now"></b><button class="next" aria-label="Next">Next ▶</button></div>
      <p class="net" hidden>📶 Songs and videos need an internet connection.</p>
      <div class="mlist">${shown.map((x, i) => `
        <button class="mcard" data-i="${i}">
          <span class="th"><span class="ic">${x.icon}</span><img src="${thumb(x.yt)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>
          <span class="tx"><b>${esc(x.title)}</b>${x.by ? `<small>${esc(x.by)}</small>` : ''}</span>
          <span class="go" aria-hidden="true">▶</span>
        </button>`).join('')}</div>
    </section>`);

    const $player = section.querySelector('.player');
    const $ctl = section.querySelector('.pctl');
    const $now = section.querySelector('.now');
    const cards = [...section.querySelectorAll('.mcard')];
    section.querySelectorAll('.th img').forEach((im) => im.addEventListener('error', () => im.remove()));
    section.querySelector('.net').hidden = navigator.onLine !== false;

    function play(i) {
      if (!shown.length) return;
      playing = (i + shown.length) % shown.length;
      const x = shown[playing];
      stop(); // silence the app's own voice before a song starts
      const f = $(`<iframe title="${esc(x.title)}" src="${embed(x.yt)}" loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
      $player.replaceChildren(f);
      $ctl.hidden = false;
      $now.textContent = `${x.icon} ${x.title}`;
      cards.forEach((c, k) => c.classList.toggle('on', k === playing));
      $player.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    cards.forEach((c) => c.addEventListener('click', () => play(Number(c.dataset.i))));
    section.querySelector('.prev').addEventListener('click', () => play(playing - 1));
    section.querySelector('.next').addEventListener('click', () => play(playing + 1));
    app.replaceChildren(section);
  }

  const songs = (cat = 'all') => page({
    kind: 'songs', heading: 'गाने <span>Songs & Rhymes</span>', items: SONGS,
    filters: [{ id: 'all', en: 'All', hi: 'सभी' }, { id: 'en', en: 'English', hi: 'अंग्रेज़ी' }, { id: 'hi', en: 'Hindi', hi: 'हिंदी' }],
    filterOf: (x) => x.lang, current: ['en', 'hi'].includes(cat) ? cat : 'all',
  });
  const videos = (cat = 'all') => page({
    kind: 'videos', heading: 'वीडियो <span>Learning Videos</span>', items: VIDEOS,
    filters: VIDEO_CATS, filterOf: (x) => x.cat, current: VIDEO_CATS.some((c) => c.id === cat) ? cat : 'all',
  });
  return { songs, videos };
}
