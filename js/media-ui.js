// Songs and Videos pages. One player sits at the top; tapping an item loads it there, so the child never
// leaves the website. Audio plays in a normal audio element; YouTube items play in the official embedded
// player (IFrame API). If a video cannot be embedded, it is skipped instead of showing a "watch on YouTube" page.
import { SONGS, VIDEOS, SONG_TABS, VIDEO_CATS, parseSource } from './media.js';
import { stop } from './audio.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const thumb = (id) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const MAX_SKIPS = 4; // stop skipping after this many unplayable items in a row

/* ---------- YouTube IFrame API (loaded once, only when a YouTube item is played) ---------- */
let apiPromise = null;
function loadYT() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { apiPromise = null; s.remove(); reject(new Error('offline')); };
    document.head.append(s);
  });
  return apiPromise;
}

/* ---------- Items the parent added (kept on this device only) ---------- */
const storeKey = (kind) => `aa.media.custom.${kind}`;
const loadCustom = (kind) => {
  try { const v = JSON.parse(localStorage.getItem(storeKey(kind)) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
};
const saveCustom = (kind, list) => { try { localStorage.setItem(storeKey(kind), JSON.stringify(list)); } catch { /* private mode */ } };


/* ---------- Availability: hide videos YouTube says cannot be embedded ---------- */
// YouTube's public oEmbed endpoint answers 401/403 (embedding off) or 404 (removed/private) for unusable videos.
// A network failure proves nothing, so those videos stay. Results are remembered on this device for a week.
const TTL = 7 * 24 * 3600 * 1000;
const probeKey = 'aa.media.probe';
const loadProbe = () => { try { const v = JSON.parse(localStorage.getItem(probeKey) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
const saveProbe = (m) => { try { localStorage.setItem(probeKey, JSON.stringify(m)); } catch { /* private mode */ } };
const isBad = (m, id) => m[id] && m[id].bad && Date.now() - m[id].t < TTL;
const markBad = (id) => { const m = loadProbe(); m[id] = { bad: 1, t: Date.now() }; saveProbe(m); };
async function probe(ids, onProgress) {
  const m = loadProbe();
  const todo = ids.filter((id) => !m[id] || Date.now() - m[id].t >= TTL);
  let found = 0, i = 0;
  const worker = async () => {
    while (i < todo.length) {
      const id = todo[i++];
      try {
        const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`);
        if (r.ok) m[id] = { t: Date.now() };
        else if ([401, 403, 404].includes(r.status)) { m[id] = { bad: 1, t: Date.now() }; found++; }
      } catch { /* offline or blocked: unknown, keep the video */ }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  saveProbe(m);
  if (found && onProgress) onProgress(found);
}

export function mediaViews({ app, backBtn, $ }) {
  let cleanup = () => {};

  function page({ kind, heading, items, tabs, match, current }) {
    cleanup();
    backBtn.hidden = false;
    const custom = loadCustom(kind).map((c) => ({ ...c, custom: true }));
    const known = loadProbe();
    const all = [...items.filter((x) => x.kind !== 'video' || !isBad(known, x.yt)), ...custom];
    const shown = all.filter((x) => match(x, current));
    const customOf = (x) => custom.indexOf(x);
    let playing = -1;
    let skips = 0;
    let token = 0; // invalidates late callbacks from a player the child has already moved away from
    let yt = null;
    let audio = null;
    const gate = [3 + Math.floor(Math.random() * 7), 12 + Math.floor(Math.random() * 8)]; // parent check: small × two-digit

    const section = $(`<section class="media">
      <h2 class="title">${heading}</h2>
      <div class="chips">${tabs.map((f) =>
        `<a class="chip${f.id === current ? ' on' : ''}" href="#/${kind}/${f.id}">${f.en} · ${f.hi}</a>`).join('')}</div>
      <div class="player" aria-live="polite"><div class="ph"><span>${kind === 'songs' ? '🎧' : '📺'}</span><p>Tap ${kind === 'songs' ? 'a song' : 'a video'} to play it here</p></div></div>
      <div class="pctl" hidden><button class="prev" aria-label="Previous">◀ Prev</button><b class="now"></b><button class="next" aria-label="Next">Next ▶</button></div>
      <p class="note" role="status" hidden></p>
      <div class="mlist">${shown.length ? shown.map((x, i) => `
        <div class="mcard" role="button" tabindex="0" data-i="${i}">
          <span class="th"><span class="ic">${x.icon || '🎬'}</span>${x.kind === 'video' ? `<img src="${thumb(x.yt)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</span>
          <span class="tx"><b>${esc(x.title)}</b><small>${x.kind === 'audio' ? '🎧 Audio' : x.kind === 'list' ? '▶▶ Playlist: Next plays them all' : '📺 Video'}${x.by ? ` · ${esc(x.by)}` : ''}</small></span>
          ${x.custom ? `<button class="rm" data-c="${customOf(x)}" aria-label="Remove ${esc(x.title)}">🗑</button>` : '<span class="go" aria-hidden="true">▶</span>'}
        </div>`).join('') : '<p class="note">Nothing here yet.</p>'}</div>
      <details class="adder"><summary>➕ Add a song, video, playlist or channel (for parents)</summary>
        <form class="addf" autocomplete="off">
          <label>Parent check: what is ${gate[0]} × ${gate[1]}? <input name="gate" inputmode="numeric" required></label>
          <label>YouTube link <input name="src" placeholder="Video, playlist or channel link" required></label>
          <label>Name <input name="name" placeholder="e.g. Tables song" maxlength="60" required></label>
          <button class="savebtn" type="submit">Save</button>
          <p class="note err" role="alert" hidden></p>
        </form>
      </details>
    </section>`);

    const $player = section.querySelector('.player');
    const $ctl = section.querySelector('.pctl');
    const $now = section.querySelector('.now');
    const $note = section.querySelector('.note');
    const cards = [...section.querySelectorAll('.mcard')];
    section.querySelectorAll('.th img').forEach((im) => im.addEventListener('error', () => im.remove()));

    const say = (msg) => { $note.textContent = msg; $note.hidden = !msg; };
    const dropPlayers = () => {
      token++;
      if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); audio = null; }
      if (yt) { try { yt.destroy(); } catch { /* already gone */ } yt = null; }
    };
    cleanup = () => { dropPlayers(); window.removeEventListener('hashchange', cleanupOnce); };
    const cleanupOnce = () => { dropPlayers(); window.removeEventListener('hashchange', cleanupOnce); };
    window.addEventListener('hashchange', cleanupOnce);

    function advance(step) {
      skips = 0;
      play(playing + step, step);
    }
    /** An item could not play: skip to the next one, but never loop forever. */
    function skip(step, why) {
      skips++;
      if (skips >= MAX_SKIPS) { say('😕 These could not play right now. Check the internet and try another one.'); return; }
      say(`${why} Playing the next one…`);
      setTimeout(() => play(playing + step, step), 900);
    }

    function play(i, step = 1) {
      if (!shown.length) return;
      dropPlayers();
      playing = (i + shown.length) % shown.length;
      const x = shown[playing];
      const my = token;
      stop(); // silence the app's own voice before a song starts
      cards.forEach((c, k) => c.classList.toggle('on', k === playing));
      $ctl.hidden = false;
      $now.textContent = `${x.icon || '🎬'} ${x.title}`;
      if (skips === 0) say('');
      $player.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

      if (x.kind === 'audio') {
        $player.replaceChildren($(`<div class="aud"><span class="big">${x.icon}</span><b>${esc(x.title)}</b><small>${esc(x.by || '')}</small></div>`));
        audio = new Audio();
        audio.controls = true;
        audio.preload = 'auto';
        audio.addEventListener('ended', () => { if (my === token) advance(1); });
        audio.addEventListener('playing', () => { if (my === token) { skips = 0; say(''); } });
        audio.addEventListener('error', () => { if (my === token) skip(step, '⚠️ This audio could not load.'); });
        audio.src = x.src;
        $player.querySelector('.aud').append(audio);
        audio.play().catch(() => { /* the child can press play */ });
        return;
      }

      const holder = document.createElement('div');
      $player.replaceChildren(holder);
      say('⏳ Loading…');
      loadYT().then((YT) => {
        if (my !== token) return;
        const vars = { autoplay: 1, rel: 0, playsinline: 1, origin: location.origin };
        if (x.kind === 'list') Object.assign(vars, { listType: 'playlist', list: x.list });
        yt = new YT.Player(holder, {
          host: 'https://www.youtube-nocookie.com',
          width: '100%', height: '100%',
          videoId: x.kind === 'video' ? x.yt : undefined,
          playerVars: vars,
          events: {
            onReady: () => { if (my === token) say(''); },
            onStateChange: (e) => {
              if (my !== token) return;
              if (e.data === 1) { skips = 0; say(''); }
              if (e.data === 0 && x.kind === 'video') advance(1); // a single video ended: go to the next item
            },
            onError: (e) => {
              if (my !== token) return;
              if (x.kind === 'list' && yt && yt.nextVideo) { // one video inside a playlist cannot be embedded
                skips++;
                if (skips >= MAX_SKIPS) { say('😕 Those videos could not play here. Try another playlist.'); return; }
                yt.nextVideo();
              } else {
                if (x.kind === 'video' && !x.custom && [2, 100, 101, 150].includes(e && e.data)) markBad(x.yt);
                skip(step, '⚠️ This one cannot play inside the website.');
              }
            },
          },
        });
      }).catch(() => { if (my === token) { $player.replaceChildren($('<div class="ph"><span>📶</span><p>Videos need an internet connection</p></div>')); say(''); } });
    }

    cards.forEach((c) => {
      const go = () => { skips = 0; play(Number(c.dataset.i)); };
      c.addEventListener('click', (e) => { if (!e.target.closest('.rm')) go(); });
      c.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); go(); } });
    });
    section.querySelector('.prev').addEventListener('click', () => {
      if (yt && shown[playing]?.kind === 'list' && yt.previousVideo) { yt.previousVideo(); return; }
      advance(-1);
    });
    section.querySelector('.next').addEventListener('click', () => {
      if (yt && shown[playing]?.kind === 'list' && yt.nextVideo) { yt.nextVideo(); return; } // next video inside the playlist
      advance(1);
    });
    section.querySelectorAll('.rm').forEach((b) => b.addEventListener('click', () => {
      const list = loadCustom(kind); list.splice(Number(b.dataset.c), 1); saveCustom(kind, list); page({ kind, heading, items, tabs, match, current });
    }));

    const form = section.querySelector('.addf');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = form.querySelector('.err');
      const fail = (m) => { err.textContent = m; err.hidden = false; };
      const f = new FormData(form);
      if (Number(String(f.get('gate')).trim()) !== gate[0] * gate[1]) return fail('Parent check is not right. Please try again.');
      const src = parseSource(f.get('src'));
      if (src.error) return fail(src.error);
      const list = loadCustom(kind);
      list.push({ ...src, title: String(f.get('name')).trim().slice(0, 60), icon: src.kind === 'list' ? '🎬' : '⭐', lang: 'en', cat: 'english', by: 'Added by parent' });
      saveCustom(kind, list);
      if (current === 'mine') page({ kind, heading, items, tabs, match, current });
      else location.hash = `#/${kind}/mine`; // the router redraws the page
    });
    app.replaceChildren(section);

    // Quietly check the videos on this page; if some cannot be embedded, redraw without them (never mid-play).
    const ids = items.filter((x) => x.kind === 'video').map((x) => x.yt);
    const here = location.hash;
    probe(ids, () => {
      if (location.hash !== here) return;
      if (playing === -1) page({ kind, heading, items, tabs, match, current });
    });
  }

  const songs = (tab = 'all') => page({
    kind: 'songs', heading: 'गाने <span>Songs & Rhymes</span>', items: SONGS, tabs: SONG_TABS,
    match: (x, t) => t === 'all' || (t === 'audio' ? x.kind === 'audio' : t === 'mine' ? x.custom : x.lang === t),
    current: SONG_TABS.some((t) => t.id === tab) ? tab : 'all',
  });
  const videos = (cat = 'all') => page({
    kind: 'videos', heading: 'वीडियो <span>Learning Videos</span>', items: VIDEOS, tabs: VIDEO_CATS,
    match: (x, t) => t === 'all' || (t === 'mine' ? x.custom : x.cat === t),
    current: VIDEO_CATS.some((c) => c.id === cat) ? cat : 'all',
  });
  return { songs, videos };
}
