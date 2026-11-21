// Small games for little ones. Everything runs on the page; best scores stay on this device.
import { confetti, pickOne, toast } from './ui-kit.js';
import { addStar } from './progress.js';
import { speak, stop } from './audio.js';

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const KEY = 'aa.games';
const loadBest = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
const saveBest = (id, v, lowerIsBetter) => {
  const b = loadBest(); const old = b[id];
  const better = old == null || (lowerIsBetter ? v < old : v > old);
  if (better) { b[id] = v; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { /* private mode */ } }
  return better;
};

export const GAMES = [
  { id: 'memory', art: '🃏', hue: 320, en: 'Memory Match', hi: 'जोड़ी मिलाओ', sub: 'Find the matching pairs' },
  { id: 'order', art: '🎈', hue: 200, en: 'Balloon Pop', hi: 'गुब्बारे फोड़ो', sub: 'Pop 1, 2, 3 in order' },
  { id: 'odd', art: '🕵️', hue: 150, en: 'Odd One Out', hi: 'अलग कौन?', sub: 'Which one is different?' },
  { id: 'word', art: '🔤', hue: 40, en: 'Missing Letter', hi: 'छूटा अक्षर', sub: 'Finish the word' },
  { id: 'colours', art: '🌈', hue: 270, en: 'Copy the Colours', hi: 'रंग दोहराओ', sub: 'Remember the pattern' },
];

const WORDS = [['apple', '🍎'], ['ball', '⚽'], ['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['fish', '🐟'], ['hen', '🐔'], ['bus', '🚌'],
  ['cow', '🐮'], ['pig', '🐷'], ['egg', '🥚'], ['hat', '🎩'], ['bed', '🛏️'], ['car', '🚗'], ['bee', '🐝'], ['ant', '🐜'], ['owl', '🦉'],
  ['kite', '🪁'], ['star', '⭐'], ['moon', '🌙'], ['tree', '🌳'], ['milk', '🥛'], ['duck', '🦆'], ['frog', '🐸'], ['cake', '🍰'], ['book', '📖']];
const GROUPS = [
  ['🐶', '🐱', '🐰', '🐻', '🐼', '🦁', '🐯', '🐮', '🐷', '🐸'],
  ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉', '🍍', '🥭', '🍒', '🍐'],
  ['🚗', '🚌', '🚲', '✈️', '🚂', '🚢', '🚁', '🚜', '🛵', '🚒'],
  ['⚽', '🏀', '🏏', '🎾', '🏐', '🏉', '🎱', '🏓', '🥎', '🏑'],
  ['🌞', '🌙', '⭐', '☁️', '🌈', '⚡', '❄️', '🔥', '💧', '🌪️'],
  ['👕', '👗', '👟', '🧢', '🧦', '🧤', '🧣', '👖', '🥾', '👒'],
];
const MEMORY_EMOJI = ['🐶', '🐱', '🐰', '🦁', '🐸', '🐼', '🍎', '🍌', '🍇', '🚗', '✈️', '⚽', '🌈', '⭐', '🎈', '🦋'];

export function gameViews({ app, backBtn, $, renderStars }) {
  let gen = 0; // bumps on every screen change; late timers compare against it and quietly do nothing

  const reward = (n = 1) => { addStar(n); renderStars(); };
  const frame = (id, body) => {
    const g = GAMES.find((x) => x.id === id);
    const best = loadBest()[id];
    const sec = $(`<section class="pg">
      <h2 class="title">${g.en} <span>${g.hi}</span></h2>
      <div class="chips"><a class="chip" href="#/play">← All games</a>${best != null ? `<span class="chip on">🏆 Best: ${best}${id === 'memory' ? ' moves' : ''}</span>` : ''}</div>
      <div class="stage pgstage"></div>
    </section>`);
    app.replaceChildren(sec);
    return sec.querySelector('.pgstage');
  };

  /* ---------- Hub ---------- */
  function hub() {
    gen++; backBtn.hidden = false; stop();
    const best = loadBest();
    app.replaceChildren($(`<section>
      <h2 class="title">खेल <span>Games</span></h2>
      <div class="tiles">${GAMES.map((g) => `<a class="tile" href="#/play/${g.id}" style="--h:${g.hue}">
        <span class="art">${g.art}</span><b>${g.en}</b><small>${g.hi}</small>${best[g.id] != null ? `<small>🏆 ${best[g.id]}</small>` : ''}</a>`).join('')}
        <a class="tile" href="#/game/english" style="--h:200"><span class="art">🎯</span><b>ABC Game</b><small>Find the letter</small></a>
        <a class="tile" href="#/game/swar" style="--h:45"><span class="art">🎲</span><b>स्वर खेल</b><small>सही अक्षर चुनो</small></a>
        <a class="tile" href="#/game/vyanjan" style="--h:320"><span class="art">🧩</span><b>व्यंजन खेल</b><small>सही अक्षर चुनो</small></a>
      </div></section>`));
  }

  /* ---------- Memory match ---------- */
  function memory(pairs = 6) {
    const my = ++gen; backBtn.hidden = false;
    const stage = frame('memory', '');
    const cards = shuffle(shuffle(MEMORY_EMOJI).slice(0, pairs).flatMap((e) => [e, e]));
    let first = null, lock = false, moves = 0, found = 0;
    stage.innerHTML = `<div class="seg" style="margin-bottom:.6rem">${[[6, 'Easy'], [8, 'Medium'], [10, 'Hard']].map(([n, l]) =>
      `<button class="${n === pairs ? 'on' : ''}" data-n="${n}">${l}</button>`).join('')}</div>
      <p class="hint">Moves: <b class="mv">0</b></p>
      <div class="mgrid" style="--cols:${pairs <= 6 ? 4 : 4}">${cards.map((e, i) => `<button class="mcell" data-i="${i}" aria-label="Hidden card"><span class="face">${e}</span><span class="back">❓</span></button>`).join('')}</div>`;
    stage.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => memory(Number(b.dataset.n))));
    const cells = [...stage.querySelectorAll('.mcell')];
    cells.forEach((c) => c.addEventListener('click', () => {
      if (lock || c.classList.contains('up') || c.classList.contains('done')) return;
      c.classList.add('up');
      if (!first) { first = c; return; }
      moves++; stage.querySelector('.mv').textContent = moves;
      const a = first; first = null;
      if (cards[+a.dataset.i] === cards[+c.dataset.i]) {
        a.classList.add('done'); c.classList.add('done'); found++;
        if (found === pairs) {
          const fresh = saveBest('memory', moves, true);
          reward(pairs >= 8 ? 2 : 1); confetti();
          speak({ text: 'Well done!', lang: 'en' });
          toast(`🎉 Done in ${moves} moves${fresh ? ' · new best!' : ''}`);
        }
      } else {
        lock = true;
        setTimeout(() => { if (my !== gen) return; a.classList.remove('up'); c.classList.remove('up'); lock = false; }, 800);
      }
    }));
  }

  /* ---------- Balloon pop: tap the numbers in order ---------- */
  function order(n = 10) {
    const my = ++gen; backBtn.hidden = false;
    const stage = frame('order', '');
    let next = 1; const t0 = Date.now();
    stage.innerHTML = `<div class="seg" style="margin-bottom:.6rem">${[[10, '1–10'], [20, '1–20']].map(([k, l]) =>
      `<button class="${k === n ? 'on' : ''}" data-n="${k}">${l}</button>`).join('')}</div>
      <p class="hint">Pop number <b class="nx">1</b> next!</p>
      <div class="balloons">${shuffle(Array.from({ length: n }, (_, i) => i + 1)).map((v, i) =>
        `<button class="bal" data-v="${v}" style="--h:${(v * 47) % 360};--d:${(i % 5) * 0.2}s">${v}</button>`).join('')}</div>`;
    stage.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => order(Number(b.dataset.n))));
    stage.querySelectorAll('.bal').forEach((b) => b.addEventListener('click', () => {
      if (my !== gen) return;
      if (Number(b.dataset.v) === next) {
        b.classList.add('pop'); b.disabled = true; next++;
        stage.querySelector('.nx').textContent = next <= n ? next : '🎉';
        if (next > n) {
          const secs = Math.round((Date.now() - t0) / 1000);
          saveBest('order' + n, secs, true);
          reward(); confetti(); toast(`🎈 All popped in ${secs} seconds!`);
          speak({ text: 'Hooray!', lang: 'en' });
        }
      } else { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); }
    }));
  }

  /* ---------- Odd one out ---------- */
  function odd(score = 0) {
    const my = ++gen; backBtn.hidden = false;
    const stage = frame('odd', '');
    const [A, B] = shuffle(GROUPS);
    const same = shuffle(A).slice(0, 8), diff = pickOne(B);
    const items = shuffle([...same, diff]);
    stage.innerHTML = `<p class="hint">Which one is different? · Score: <b>${score}</b></p>
      <div class="oddgrid">${items.map((e) => `<button class="oddc" data-e="${e}">${e}</button>`).join('')}</div>`;
    stage.querySelectorAll('.oddc').forEach((b) => b.addEventListener('click', () => {
      if (my !== gen) return;
      if (b.dataset.e === diff) {
        b.classList.add('right'); reward(); const s = score + 1; saveBest('odd', s, false);
        speak({ text: pickOne(['Great!', 'Super!', 'Well done!']), lang: 'en' });
        setTimeout(() => { if (my === gen) odd(s); }, 900);
      } else { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong') }
    }));
  }

  /* ---------- Missing letter ---------- */
  function word(score = 0) {
    const my = ++gen; backBtn.hidden = false;
    const stage = frame('word', '');
    const [w, pic] = pickOne(WORDS);
    const at = Math.floor(Math.random() * w.length), right = w[at];
    const pool = 'abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => c !== right);
    const opts = shuffle([right, ...shuffle(pool).slice(0, 2)]);
    stage.innerHTML = `<p class="hint">Score: <b>${score}</b></p><div class="pic">${pic}</div>
      <div class="wblanks">${w.split('').map((c, i) => `<span class="${i === at ? 'blank' : ''}">${i === at ? '?' : c}</span>`).join('')}</div>
      <button class="play" aria-label="Hear the word">🔊</button>
      <div class="opts">${opts.map((o) => `<button class="opt" data-l="${o}">${o}</button>`).join('')}</div>`;
    stage.querySelector('.play').onclick = () => speak({ text: w, lang: 'en' });
    speak({ text: w, lang: 'en' });
    stage.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      if (my !== gen) return;
      if (b.dataset.l === right) {
        stage.querySelector('.blank').textContent = right; stage.querySelector('.blank').classList.add('ok');
        reward(); const s = score + 1; saveBest('word', s, false);
        setTimeout(() => { if (my === gen) word(s); }, 1100);
      } else { b.classList.add('wrong'); }
    }));
  }

  /* ---------- Copy the colours (Simon) ---------- */
  function colours() {
    const my = ++gen; backBtn.hidden = false;
    const stage = frame('colours', '');
    const COL = ['#ef5350', '#42a5f5', '#66bb6a', '#fdd835'];
    let seq = [], at = 0, accepting = false;
    stage.innerHTML = `<p class="hint msg">Watch the colours…</p>
      <div class="simon">${COL.map((c, i) => `<button class="pad4" data-i="${i}" style="--c:${c}" aria-label="Colour ${i + 1}"></button>`).join('')}</div>
      <button class="playall" id="go">▶ Start</button>`;
    const pads = [...stage.querySelectorAll('.pad4')];
    const msg = stage.querySelector('.msg');
    const flash = (i) => { pads[i].classList.add('lit'); setTimeout(() => pads[i].classList.remove('lit'), 380); };
    const show = () => {
      accepting = false; at = 0; msg.textContent = `Level ${seq.length} · watch…`;
      seq.forEach((v, k) => setTimeout(() => { if (my === gen) flash(v); }, 700 + k * 650));
      setTimeout(() => { if (my === gen) { accepting = true; msg.textContent = 'Your turn!'; } }, 700 + seq.length * 650);
    };
    const nextLevel = () => { seq.push(Math.floor(Math.random() * 4)); show(); };
    stage.querySelector('#go').addEventListener('click', () => { seq = []; nextLevel(); });
    pads.forEach((p) => p.addEventListener('click', () => {
      if (!accepting || my !== gen) return;
      const i = Number(p.dataset.i); flash(i);
      if (i !== seq[at]) {
        accepting = false; const lvl = seq.length - 1;
        saveBest('colours', lvl, false);
        msg.textContent = `Oops! You reached level ${Math.max(lvl, 0)}. Press Start to try again.`;
        if (lvl >= 3) reward();
        return;
      }
      at++;
      if (at === seq.length) { accepting = false; msg.textContent = '👏 Great!'; setTimeout(() => { if (my === gen) nextLevel(); }, 900); }
    }));
  }

  const play = (id) => {
    const map = { memory: () => memory(), order: () => order(), odd: () => odd(), word: () => word(), colours };
    (map[id] || hub)();
  };
  return { play };
}
