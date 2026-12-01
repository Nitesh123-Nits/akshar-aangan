import { SETS, MATRAS, CONSONANTS, ROMAN, EXTRA, stemOf, MATRA_ROMAN } from './data.js';
import { speak, speakAsync, stop } from './audio.js';
import { addStar, getStars } from './progress.js';
import { NUMBERS, tableRows } from './numbers.js';
import { LEVELS, RHYMES } from './rhymes.js';
import { mathsViews } from './maths-ui.js';
import { lessonViews } from './lessons-ui.js';
import { progressView } from './progress-ui.js';
import { mediaViews } from './media-ui.js';
import { rankFor, streakDays } from './stats.js';
import { dailyViews, dailyScore, savedClass, todayStr } from './daily-ui.js';
import { artViews } from './art.js';
import { initTheme } from './theme.js';
import { askName, askNameOnce, getName, greetOnOpen } from './cheer.js';

let backTo = '#/home'; // where the 🏠/back button goes; views can override

const app = document.getElementById('app');
const backBtn = document.getElementById('back');
const starsEl = document.getElementById('stars');
const dlg = document.getElementById('card');

const $ = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const say = (item) => speak({ id: item.id, text: item.phrase, lang: item.lang, parts: item.parts });

function renderStars() {
  const n = getStars();
  starsEl.textContent = `${rankFor(n).rank.icon} ⭐ ${n}`;
}
/* New points: update the header count, bump it, and float "+N" up from it. */
window.addEventListener('aa:points', (e) => {
  renderStars();
  starsEl.classList.remove('bump'); void starsEl.offsetWidth; starsEl.classList.add('bump');
  const fly = document.createElement('span');
  fly.className = 'plusfly'; fly.textContent = `+${e.detail.added}`;
  const r = starsEl.getBoundingClientRect();
  fly.style.left = `${r.left + r.width / 2}px`; fly.style.top = `${r.bottom}px`;
  document.body.append(fly);
  setTimeout(() => fly.remove(), 1300);
});

/* ---------- Home ---------- */
const TILES = [
  { g: 'letters', href: '#/english', hue: 22, art: '🍎', title: 'English ABC', sub: 'A for Apple' },
  { g: 'letters', href: '#/swar', hue: 55, art: '🥭', title: 'स्वर', sub: 'अ आ इ ई' },
  { g: 'letters', href: '#/vyanjan', hue: 160, art: '🕊️', title: 'व्यंजन', sub: 'क ख ग घ' },
  { g: 'letters', href: '#/barakhadi', hue: 300, art: '🔤', title: 'बारहखड़ी', sub: 'का कि की कु' },
  { g: 'letters', href: '#/sounds/vyanjan', hue: 272, art: '🔠', title: 'क = Ka · Sounds', sub: 'Hindi letters in English' },
  { g: 'letters', href: '#/learn/nursery', hue: 4, art: '📖', title: 'पाठ · Lessons', sub: 'Learn with Chiku' },
  { g: 'numbers', href: '#/numbers', hue: 198, art: '🔢', title: 'गिनती · Numbers', sub: '1 – 100' },
  { g: 'numbers', href: '#/tables', hue: 148, art: '✖️', title: 'पहाड़े · Tables', sub: '1 – 20' },
  { g: 'numbers', href: '#/maths/nursery', hue: 38, art: '🧮', title: 'गणित · Maths', sub: 'Practice & Exam' },
  { g: 'numbers', href: '#/progress', hue: 68, art: '🏅', title: 'My Progress', sub: 'Scores & badges' },
  { g: 'create', href: '#/colour', hue: 348, art: '🎨', title: 'रंग भरो · Colour', sub: 'Tap to colour' },
  { g: 'create', href: '#/draw', hue: 322, art: '✏️', title: 'चित्र · Draw', sub: 'Draw anything' },
  { g: 'watch', href: '#/rhymes/nursery', hue: 312, art: '🎵', title: 'कविताएँ · Rhymes', sub: 'Class-wise' },
  { g: 'watch', href: '#/videos/all', hue: 245, art: '📺', title: 'वीडियो · Videos', sub: 'Rhymes, stories & lessons' },
];
const GROUPS = [
  { id: 'letters', icon: '🔤', en: 'Letters & Lessons', hi: 'अक्षर और पाठ' },
  { id: 'numbers', icon: '🧮', en: 'Numbers & Maths', hi: 'गिनती और गणित' },
  { id: 'create', icon: '🖍️', en: 'Create', hi: 'बनाओ' },
  { id: 'watch', icon: '🎬', en: 'Listen & Watch', hi: 'सुनो और देखो' },
];

const escHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function timeGreeting() {
  const h = new Date().getHours();
  return h < 12 ? ['Good morning', 'सुप्रभात'] : h < 17 ? ['Good afternoon', 'नमस्कार'] : ['Good evening', 'शुभ संध्या'];
}
function heroName() {
  const n = getName();
  return n
    ? `नमस्ते, ${escHtml(n)}! <button class="namebtn" aria-label="Change name">✏️</button>`
    : `नमस्ते! <button class="namebtn add">✏️ Your name</button>`;
}

function home() {
  backBtn.hidden = true;
  const stars = getStars();
  const { rank } = rankFor(stars);
  const streak = streakDays();
  const [gEn, gHi] = timeGreeting();
  const lv = savedClass();
  const done = dailyScore(todayStr(), lv);
  const tile = (t, k) => `<a class="tile" href="${t.href}" style="--h:${t.hue};--i:${k}"><span class="art">${t.art}</span><b>${t.title}</b><small>${t.sub}</small></a>`;
  app.replaceChildren(
    $(`<section class="home">
      <div class="herocard">
        <div class="hc-text">
          <small>${gEn} · ${gHi}</small>
          <h1 class="hero">${heroName()}</h1>
          <p>Let's learn and play · चलो सीखें और खेलें</p>
          <div class="hc-stats">
            <span>${rank.icon} ${rank.en}</span><span>⭐ ${stars}</span><span>🔥 ${streak} day${streak === 1 ? '' : 's'}</span>
          </div>
        </div>
        <span class="hc-mascot" aria-hidden="true">🐥</span>
      </div>
      <a class="todaybanner${done !== null ? ' done' : ''}" href="#/today/${lv}">
        <span class="tb-sun" aria-hidden="true">☀️</span>
        <span class="tb-text"><b>आज की चुनौती · Today's Challenge</b>
          <small>${done !== null ? `Done today: ${done}/10 · Weekly Test is waiting!` : '10 new questions + number of the day'}</small></span>
        <span class="go">${done !== null ? '✅' : 'Play ▶'}</span>
      </a>
      ${GROUPS.map((g) => `<h3 class="group"><span>${g.icon}</span>${g.en} <small>${g.hi}</small></h3>
        <div class="tiles">${TILES.filter((t) => t.g === g.id).map(tile).join('')}</div>`).join('')}
    </section>`),
  );
  app.querySelector('.namebtn').addEventListener('click', () => askName(() => { if (/^#?\/?(home)?$/.test(location.hash)) home(); }));
}

/* ---------- Letter grid + card ---------- */
function letters(kind) {
  const set = SETS[kind];
  backBtn.hidden = false;
  const section = $(`<section>
    <h2 class="title">${set.title} <span>${set.hi}</span></h2>
    <div class="grid"></div>
  </section>`);
  const grid = section.querySelector('.grid');
  set.items.forEach((item, i) => {
    const b = $(`<button class="letter" style="--h:${(i * 37) % 360}" aria-label="${item.letter}">
      <span class="l">${item.letter}</span><span class="a">${item.art}</span></button>`);
    b.addEventListener('click', () => openCard(set.items, i));
    grid.append(b);
  });
  app.replaceChildren(section);
}

function openCard(items, start) {
  let i = start;
  const render = () => {
    const it = items[i];
    dlg.innerHTML = `
      <button class="x" aria-label="Close">✕</button>
      <div class="big">${it.letter}</div>
      <div class="pic${it.artSmall ? ' sm' : ''}">${it.art}</div>
      ${it.sound ? `<div class="snd">${it.letter} = <b>${seLine(it.sound)}</b></div>` : ''}
      <div class="word">${it.word ?? ''}</div>
      <div class="meta">${[it.rom, it.en].filter(Boolean).join(' · ')}</div>
      <div class="ctrl">
        <button data-a="prev" aria-label="Previous">◀</button>
        <button data-a="play" class="play" aria-label="Play sound">🔊</button>
        <button data-a="next" aria-label="Next">▶</button>
      </div>`;
    say(it);
  };
  dlg.onclick = (e) => {
    if (e.target === dlg || e.target.closest('.x')) return dlg.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'prev') { i = (i - 1 + items.length) % items.length; render(); }
    if (a === 'next') { i = (i + 1) % items.length; render(); }
    if (a === 'play') say(items[i]);
  };
  render();
  dlg.showModal();
}
dlg.addEventListener('close', stop);

/* ---------- Numbers 1–100 ---------- */
const RANGES = [[1, 20], [21, 40], [41, 60], [61, 80], [81, 100]];

function numbers() {
  backBtn.hidden = false;
  let range = 0;
  const section = $(`<section>
    <h2 class="title">गिनती <span>Numbers 1 – 100</span></h2>
    <div class="chips"></div>
    <div class="grid nums"></div>
  </section>`);
  const chips = section.querySelector('.chips');
  const grid = section.querySelector('.nums');

  const draw = () => {
    const [from, to] = RANGES[range];
    grid.replaceChildren(
      ...NUMBERS.slice(from - 1, to).map((it, k) => {
        const b = $(`<button class="letter num" style="--h:${((from + k) * 23) % 360}" aria-label="${it.en}">
          <span class="l">${it.letter}</span><span class="a">${it.rom}</span></button>`);
        b.addEventListener('click', () => openCard(NUMBERS, from - 1 + k));
        return b;
      }),
    );
    [...chips.children].forEach((c, i) => c.classList.toggle('on', i === range));
  };

  RANGES.forEach(([a, z], i) => {
    const c = $(`<button class="chip">${a}–${z}</button>`);
    c.addEventListener('click', () => { range = i; draw(); });
    chips.append(c);
  });
  app.replaceChildren(section);
  draw();
}

/* ---------- Tables (पहाड़े) 1–20 ---------- */
let playToken = 0; // bumping this cancels a running "play all"

function tables() {
  backBtn.hidden = false;
  let n = 2;
  let mode = 'both'; // 'en' | 'hi' | 'both'
  const section = $(`<section>
    <h2 class="title">पहाड़े <span>Tables 1 – 20</span></h2>
    <div class="chips"></div>
    <div class="ctl">
      <div class="seg" role="group" aria-label="Read aloud in">
        <button data-m="en">English</button><button data-m="hi">हिंदी</button><button data-m="both">Both</button>
      </div>
      <button class="playall">▶ Play all</button>
    </div>
    <div class="rows"></div>
  </section>`);
  const chips = section.querySelector('.chips');
  const rowsEl = section.querySelector('.rows');
  const seg = section.querySelector('.seg');

  const partsFor = (r) =>
    mode === 'en' ? [{ text: r.en, lang: 'en-IN' }]
    : mode === 'hi' ? [{ text: r.hi, lang: 'hi-IN' }]
    : [{ text: r.en, lang: 'en-IN' }, { text: r.hi, lang: 'hi-IN' }];

  const draw = () => {
    playToken++; stop();
    rowsEl.replaceChildren(
      ...tableRows(n).map((r) => {
        const b = $(`<button class="row" style="--h:${r.m * 34}">
          <span class="eq">${r.n} × ${r.m} = ${r.p}</span>
          <span class="say">${r.en}</span><span class="say hi">${r.hi}</span></button>`);
        b.addEventListener('click', () => speak({ parts: partsFor(r) }));
        return b;
      }),
    );
    [...chips.children].forEach((c, i) => c.classList.toggle('on', i + 1 === n));
    [...seg.children].forEach((c) => c.classList.toggle('on', c.dataset.m === mode));
  };

  for (let t = 1; t <= 20; t++) {
    const c = $(`<button class="chip">${t}</button>`);
    c.addEventListener('click', () => { n = t; draw(); });
    chips.append(c);
  }
  seg.addEventListener('click', (e) => {
    const m = e.target.dataset?.m;
    if (m) { mode = m; draw(); }
  });
  section.querySelector('.playall').addEventListener('click', async () => {
    const token = ++playToken;
    stop();
    const rows = [...rowsEl.children];
    for (let i = 0; i < rows.length; i++) {
      if (token !== playToken) return;
      rows.forEach((r, k) => r.classList.toggle('active', k === i));
      rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      await speakAsync(partsFor(tableRows(n)[i]));
    }
    if (token === playToken) rows.forEach((r) => r.classList.remove('active'));
  });

  app.replaceChildren(section);
  draw();
}

/* ---------- Rhymes ---------- */
function rhymes(levelId) {
  backBtn.hidden = false;
  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
  const group = (lang, heading) => {
    const list = RHYMES.filter((r) => r.level === level.id && r.lang === lang);
    return `<h3 class="sub">${heading}</h3>
      <div class="tiles rh">${list.map((r, i) => `
        <a class="tile" href="#/rhyme/${r.id}" style="--h:${(i * 61 + (lang === 'hi' ? 20 : 200)) % 360}">
          <span class="art">${r.art}</span><b>${r.title}</b><small>${r.lines.length} lines</small>
        </a>`).join('')}</div>`;
  };
  app.replaceChildren(
    $(`<section>
      <h2 class="title">कविताएँ <span>Rhymes</span></h2>
      <div class="chips">${LEVELS.map((l) =>
        `<a class="chip${l.id === level.id ? ' on' : ''}" href="#/rhymes/${l.id}">${l.en} · ${l.hi}</a>`).join('')}</div>
      ${group('hi', 'हिंदी कविताएँ')}
      ${group('en', 'English Rhymes')}
    </section>`),
  );
}

function rhyme(id) {
  const r = RHYMES.find((x) => x.id === id);
  if (!r) return rhymes();
  backBtn.hidden = false;
  backTo = `#/rhymes/${r.level}`;
  const siblings = RHYMES.filter((x) => x.level === r.level && x.lang === r.lang);
  const at = siblings.indexOf(r);
  const prev = siblings[(at - 1 + siblings.length) % siblings.length];
  const next = siblings[(at + 1) % siblings.length];

  const section = $(`<section class="rhyme">
    <div class="pic">${r.art}</div>
    <h2 class="title">${r.title}</h2>
    <div class="ctl center">
      <a class="nav" href="#/rhyme/${prev.id}" aria-label="Previous rhyme">◀</a>
      <button class="playall">▶ Play</button>
      <button class="stopbtn">■ Stop</button>
      <a class="nav" href="#/rhyme/${next.id}" aria-label="Next rhyme">▶</a>
    </div>
    <div class="lines">${r.lines.map((l) => `<button class="line">${l}</button>`).join('')}</div>
  </section>`);
  const lines = [...section.querySelectorAll('.line')];
  const clear = () => lines.forEach((l) => l.classList.remove('active'));

  lines.forEach((el, i) =>
    el.addEventListener('click', () => {
      playToken++; clear();
      speak({ parts: [{ text: r.lines[i], lang: r.speechLang }] });
    }),
  );
  section.querySelector('.playall').addEventListener('click', async () => {
    const token = ++playToken;
    stop();
    for (let i = 0; i < lines.length; i++) {
      if (token !== playToken) return;
      lines.forEach((l, k) => l.classList.toggle('active', k === i));
      lines[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      await speakAsync([{ text: r.lines[i], lang: r.speechLang }]);
    }
    if (token === playToken) clear();
  });
  section.querySelector('.stopbtn').addEventListener('click', () => { playToken++; stop(); clear(); });
  app.replaceChildren(section);
}

/* ---------- Barakhadi ---------- */
function barakhadi() {
  backBtn.hidden = false;
  let current = CONSONANTS[0];
  const section = $(`<section>
    <h2 class="title">बारहखड़ी <span>Letter + matra</span></h2>
    <p class="hint">Pick a letter, then tap each one to hear it. Example: <b>k + aa = kaa</b>, <b>k + i = ki</b>.</p>
    <div class="chips"></div>
    <div class="grid bk"></div>
  </section>`);
  const chips = section.querySelector('.chips');
  const grid = section.querySelector('.bk');

  const drawGrid = () => {
    grid.replaceChildren(
      ...MATRAS.map((m, i) => {
        const text = current + m.sign;
        const b = $(`<button class="letter rom" style="--h:${i * 30}"><span class="l">${text}</span><span class="r1 bk">${i === 0 ? stemOf(ROMAN[current] || '') : `${stemOf(ROMAN[current] || '')} + ${MATRA_ROMAN[i]} = ${stemOf(ROMAN[current] || '') + MATRA_ROMAN[i]}`}</span><span class="r2">${m.name}</span></button>`);
        b.addEventListener('click', () => speak({ text, lang: 'hi-IN' }));
        return b;
      }),
    );
    chips.querySelectorAll('button').forEach((c) => c.classList.toggle('on', c.textContent === current));
  };

  CONSONANTS.forEach((c) => {
    const b = $(`<button class="chip">${c}</button>`);
    b.title = ROMAN[c] || '';
    b.addEventListener('click', () => { current = c; drawGrid(); speak({ text: c, lang: 'hi-IN' }); });
    chips.append(b);
  });
  app.replaceChildren(section);
  drawGrid();
}

/* ---------- Hindi letters in English ("क = k se ka") ---------- */
const seLine = (rom) => stemOf(rom); // what is written under a letter: 'kha' -> 'kh'; vowels stay as they are (a, aa, i ...)
function sounds(kind = 'vyanjan') {
  const tab = ['swar', 'extra'].includes(kind) ? kind : 'vyanjan';
  backBtn.hidden = false;
  const items = tab === 'extra'
    ? EXTRA.map(([letter, sound], i) => ({ id: `ex-${i}`, letter, sound, phrase: letter, lang: 'hi-IN' }))
    : SETS[tab].items;
  const hints = {
    vyanjan: 'Tap a letter to hear it, for example “क से कबूतर”, “ख से खरगोश”. Capital letters (T, D, N) are the hard sounds, said with the tongue curled back.',
    swar: 'Tap a letter to hear it. <b>a</b>, <b>aa</b>, <b>i</b>, <b>ee</b>, <b>u</b>, <b>oo</b> ... <b>am</b>, <b>ah</b>. The double letters (aa, ee, oo) are the long sounds.',
    extra: 'Letters with a dot underneath (क़ ख़ ग़ ज़ फ़ ड़ ढ़) and joined letters like श्र, प्र, क्र. Tap to hear each one.',
  };
  const chip = (id, label) => `<a class="chip${tab === id ? ' on' : ''}" href="#/sounds/${id}">${label}</a>`;
  const section = $(`<section>
    <h2 class="title">हिंदी → English <span>Hindi letters in English</span></h2>
    <div class="chips">${chip('vyanjan', 'व्यंजन · Consonants')}${chip('swar', 'स्वर · Vowels')}${chip('extra', 'और · More')}</div>
    <p class="hint">${hints[tab]}</p>
    <div class="grid sndgrid"></div>
  </section>`);
  const grid = section.querySelector('.sndgrid');
  items.forEach((it, i) => {
    const line = seLine(it.sound);
    const b = $(`<button class="letter rom" style="--h:${(i * 37) % 360}" aria-label="${it.letter}: ${line}">
      <span class="l">${it.letter}</span><span class="r1">${line}</span></button>`);
    b.addEventListener('click', () => speak({ id: it.id, text: it.phrase, lang: it.lang, parts: it.parts }));
    grid.append(b);
  });
  app.replaceChildren(section);
}

/* ---------- Router ---------- */
const setBack = (t) => { backTo = t; };
const M = mathsViews({ app, backBtn, $, setBack, renderStars });
const LS = lessonViews({ app, backBtn, setBack, renderStars });
const progress = progressView({ app, backBtn, $ });
const MEDIA = mediaViews({ app, backBtn, $ });
const ART = artViews({ app, backBtn, $, renderStars });
const DAILY = dailyViews({ app, backBtn, $, setBack });

const routes = {
  '': home, home,
  english: () => letters('english'),
  swar: () => letters('swar'),
  vyanjan: () => letters('vyanjan'),
  barakhadi,
  numbers,
  tables,
  rhymes,
  rhyme,
  maths: M.maths,
  practice: M.practice,
  exam: M.exam,
  today: DAILY.today,
  challenge: DAILY.challenge,
  weekly: DAILY.weekly,
  learn: LS.learn,
  progress,
  songs: () => { location.replace('#/videos/rhymes'); }, // old bookmarks
  videos: MEDIA.videos,
  sounds,
  play: () => { location.replace('#/home'); }, // the games section was removed
  colour: (id) => ART.colour(id),
  draw: () => ART.draw(),
  lesson: LS.lesson,
  game: () => { location.replace('#/home'); },
};

function route() {
  playToken++;
  stop();
  backTo = '#/home';
  if (dlg.open) dlg.close();
  const [name, arg, arg2, arg3] = location.hash.replace(/^#\/?/, '').split('/');
  (routes[name] || home)(arg, arg2, arg3);
  window.scrollTo(0, 0);
}

backBtn.addEventListener('click', () => { location.hash = backTo; });
window.addEventListener('hashchange', route);
renderStars();
initTheme();
route();
askNameOnce(() => { if (/^#?\/?(home)?$/.test(location.hash)) home(); });
greetOnOpen(); // every open/refresh, once a name is saved

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
