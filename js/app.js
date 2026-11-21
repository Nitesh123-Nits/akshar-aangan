import { SETS, MATRAS, CONSONANTS } from './data.js';
import { speak, stop } from './audio.js';
import { addStar, getStars } from './progress.js';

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
const say = (item) => speak({ id: item.id, text: item.phrase, lang: item.lang });

function renderStars() {
  starsEl.textContent = `⭐ ${getStars()}`;
}

/* ---------- Home ---------- */
const TILES = [
  { href: '#/english', hue: 350, art: '🍎', title: 'English ABC', sub: 'A for Apple' },
  { href: '#/swar', hue: 25, art: '🥭', title: 'स्वर', sub: 'अ आ इ ई' },
  { href: '#/vyanjan', hue: 150, art: '🕊️', title: 'व्यंजन', sub: 'क ख ग घ' },
  { href: '#/barakhadi', hue: 265, art: '🔤', title: 'बारहखड़ी', sub: 'का कि की कु' },
  { href: '#/game/english', hue: 200, art: '🎯', title: 'ABC Game', sub: 'Find the letter' },
  { href: '#/game/swar', hue: 45, art: '🎲', title: 'स्वर खेल', sub: 'सही अक्षर चुनो' },
  { href: '#/game/vyanjan', hue: 320, art: '🧩', title: 'व्यंजन खेल', sub: 'सही अक्षर चुनो' },
  { soon: true, hue: 0, art: '🔢', title: 'Numbers', sub: 'Coming soon' },
  { soon: true, hue: 0, art: '🎵', title: 'Rhymes', sub: 'Coming soon' },
];

function home() {
  backBtn.hidden = true;
  app.replaceChildren(
    $(`<section>
      <h1 class="hero">नमस्ते! <span>Let's learn and play</span></h1>
      <div class="tiles">${TILES.map((t) =>
        t.soon
          ? `<div class="tile soon" aria-disabled="true"><span class="art">${t.art}</span><b>${t.title}</b><small>${t.sub}</small></div>`
          : `<a class="tile" href="${t.href}" style="--h:${t.hue}"><span class="art">${t.art}</span><b>${t.title}</b><small>${t.sub}</small></a>`,
      ).join('')}</div>
    </section>`),
  );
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
      <div class="pic">${it.art}</div>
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

/* ---------- Barakhadi ---------- */
function barakhadi() {
  backBtn.hidden = false;
  let current = CONSONANTS[0];
  const section = $(`<section>
    <h2 class="title">बारहखड़ी <span>Letter + matra</span></h2>
    <div class="chips"></div>
    <div class="grid bk"></div>
  </section>`);
  const chips = section.querySelector('.chips');
  const grid = section.querySelector('.bk');

  const drawGrid = () => {
    grid.replaceChildren(
      ...MATRAS.map((m, i) => {
        const text = current + m.sign;
        const b = $(`<button class="letter" style="--h:${i * 30}"><span class="l">${text}</span><span class="a">${m.name}</span></button>`);
        b.addEventListener('click', () => speak({ text, lang: 'hi-IN' }));
        return b;
      }),
    );
    chips.querySelectorAll('button').forEach((c) => c.classList.toggle('on', c.textContent === current));
  };

  CONSONANTS.forEach((c) => {
    const b = $(`<button class="chip">${c}</button>`);
    b.addEventListener('click', () => { current = c; drawGrid(); speak({ text: c, lang: 'hi-IN' }); });
    chips.append(b);
  });
  app.replaceChildren(section);
  drawGrid();
}

/* ---------- Game: which letter? ---------- */
function game(kind) {
  const set = SETS[kind];
  if (!set) return home();
  backBtn.hidden = false;
  const pool = set.items.filter((x) => x.word);
  const isEn = kind === 'english';

  const section = $(`<section class="game"><h2 class="title">${set.title} <span>Find the letter</span></h2><div class="stage"></div></section>`);
  const stage = section.querySelector('.stage');
  app.replaceChildren(section);

  const next = () => {
    const answer = pick(pool);
    const opts = shuffle([answer, ...shuffle(pool.filter((x) => x !== answer)).slice(0, 2)]);
    stage.innerHTML = `
      <div class="pic">${answer.art}</div>
      <div class="word">${answer.word}</div>
      <button class="play" aria-label="Hear it">🔊</button>
      <div class="opts">${opts.map((o) => `<button class="opt" data-l="${o.letter}">${o.letter}</button>`).join('')}</div>`;
    const prompt = () => speak({ text: isEn ? `${answer.word}. Which letter does it start with?` : `${answer.word}. कौन सा अक्षर?`, lang: set.lang });
    stage.querySelector('.play').onclick = prompt;
    stage.querySelectorAll('.opt').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.l === answer.letter) {
          addStar(); renderStars();
          stage.classList.add('win');
          speak({ text: isEn ? 'Great job!' : 'शाबाश!', lang: set.lang });
          setTimeout(() => { stage.classList.remove('win'); next(); }, 1300);
        } else {
          b.classList.add('wrong');
          speak({ text: isEn ? 'Try again' : 'फिर से कोशिश करो', lang: set.lang });
        }
      }),
    );
    prompt();
  };
  next();
}

/* ---------- Router ---------- */
const routes = {
  '': home, home,
  english: () => letters('english'),
  swar: () => letters('swar'),
  vyanjan: () => letters('vyanjan'),
  barakhadi,
  game: (arg) => game(arg),
};

function route() {
  stop();
  if (dlg.open) dlg.close();
  const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  (routes[name] || home)(arg);
  window.scrollTo(0, 0);
}

backBtn.addEventListener('click', () => { location.hash = '#/home'; });
window.addEventListener('hashchange', route);
renderStars();
route();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
