// Cheering: the child's name, a reward on every right answer, points in the header.
// - askName(): friendly "What's your name?" sheet (first visit, or ✏️ on Home).
// - cheer(): on a right answer — praise in English + Hindi, says the name,
//   gives a reward (🍫 / silver 🪙 / gold 🪙 / 💎) and adds its points.
//   Resolves when the voice has finished, so the next question doesn't talk over it.
// - cheerTreasure(): the same, once, for a whole exam (one reward per right answer).
// localStorage can be unavailable, so every access is guarded.

import { speak, speakAsync, stop } from './audio.js';
import { addStar } from './progress.js';
import { confetti, pickOne } from './ui-kit.js';

const NAME_KEY = 'aa.name';
const ASKED_KEY = 'aa.nameAsked';

export function getName() {
  try { return (localStorage.getItem(NAME_KEY) || '').trim(); } catch { return ''; }
}
function setName(name) {
  try {
    if (name) localStorage.setItem(NAME_KEY, name); else localStorage.removeItem(NAME_KEY);
    localStorage.setItem(ASKED_KEY, '1');
  } catch { /* ignore */ }
}
const wasAsked = () => { try { return localStorage.getItem(ASKED_KEY) === '1'; } catch { return true; } };

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- rewards ---------- */
export const REWARDS = [
  { id: 'chocolate', icon: '🍫', en: 'A chocolate for you', hi: 'तुम्हारे लिए चॉकलेट', label: 'Chocolate', pts: 1, weight: 34 },
  { id: 'silver', icon: '🪙', en: 'A silver coin for you', hi: 'तुम्हारे लिए चाँदी का सिक्का', label: 'Silver coin', pts: 2, weight: 30 },
  { id: 'gold', icon: '🪙', en: 'A gold coin for you', hi: 'तुम्हारे लिए सोने का सिक्का', label: 'Gold coin', pts: 3, weight: 26 },
  { id: 'diamond', icon: '💎', en: 'A diamond for you', hi: 'तुम्हारे लिए हीरा', label: 'Diamond', pts: 5, weight: 10 },
];
function drawReward() {
  let r = Math.random() * REWARDS.reduce((s, x) => s + x.weight, 0);
  return REWARDS.find((x) => (r -= x.weight) < 0) || REWARDS[0];
}
const PRAISE_EN = ['Hooray! Great job', 'Wow! Well done', 'Super', 'Fantastic', 'Yay! You got it', 'Brilliant', 'Excellent'];
const PRAISE_HI = ['शाबाश', 'बहुत बढ़िया', 'वाह! कमाल कर दिया', 'एकदम सही', 'बहुत अच्छे'];

/* ---------- points: header count + a little "+3" that flies up ---------- */
function addPoints(n) {
  if (n <= 0) return;
  addStar(n);
  window.dispatchEvent(new CustomEvent('aa:points', { detail: { added: n } }));
}

/* ---------- the reward pop-up ---------- */
let open = null; // the pop-up on screen, if any

function overlay({ icons, rewardClass, title, hindi, name, pts, tap = 'Tap to continue · आगे बढ़ने के लिए छुओ' }) {
  open?.remove();
  const el = document.createElement('div');
  el.className = 'cheer';
  el.setAttribute('role', 'status');
  el.innerHTML = `<div class="cheer-card">
      <div class="cheer-rays" aria-hidden="true"></div>
      <div class="cheer-gift ${rewardClass}">${icons}</div>
      <p class="cheer-title">${esc(title)}</p>
      <p class="cheer-hi">${esc(hindi)}</p>
      ${pts > 0 ? `<p class="cheer-pts">⭐ +${pts} points</p>` : ''}
      <p class="cheer-tap">${tap}</p>
    </div>`;
  document.body.append(el);
  open = el;
  return el;
}

/** Plays `parts`, shows `el`, and resolves when the voice ends, the child taps, or after `maxMs`. */
function run(el, parts, maxMs, timers = []) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      el.classList.add('out');
      setTimeout(() => { el.remove(); if (open === el) open = null; }, 250);
      resolve();
    };
    el.addEventListener('click', () => { stop(); finish(); });
    setTimeout(finish, maxMs);
    speakAsync(parts).then(() => setTimeout(finish, 350));
  });
}

/** Voice lines: praise with the name, the reward, then the same in Hindi. Short on purpose. */
function voice(name, rewardEn, rewardHi) {
  const en = pickOne(PRAISE_EN);
  const hi = pickOne(PRAISE_HI);
  const n = name ? ` ${name}` : '';
  return [
    { text: `${en}${name ? `, ${name}` : ''}! ${rewardEn}!`, lang: 'en-IN' },
    { text: `${hi}${n}! ${rewardHi}!`, lang: 'hi-IN' },
  ];
}

/**
 * A right answer. `extra` = points the screen already gives (e.g. harder maths = more),
 * `award: false` = practice replay: still cheered, no points.
 * @returns {Promise<void>} resolves when the cheer is over
 */
export function cheer({ extra = 0, award = true } = {}) {
  const name = getName();
  const reward = drawReward();
  const pts = award ? reward.pts + extra : 0;
  addPoints(pts);
  confetti();
  const el = overlay({
    icons: reward.icon,
    rewardClass: reward.id,
    title: `${reward.en}${name ? `, ${name}` : ''}!`,
    hindi: `${pickOne(PRAISE_HI)}${name ? ` ${name}` : ''}! ${reward.hi}!`,
    name, pts,
  });
  return run(el, voice(name, reward.en, reward.hi), 7000);
}

/** One cheer for a whole exam: one reward per right answer, all their points added together.
 *  @returns {{pts: number, done: Promise<void>}} */
export function cheerTreasure(rightCount, { extra = 0 } = {}) {
  if (rightCount <= 0) return { pts: 0, done: Promise.resolve() };
  const name = getName();
  const won = Array.from({ length: rightCount }, drawReward);
  const pts = won.reduce((s, r) => s + r.pts, 0) + extra;
  addPoints(pts);
  confetti();
  const count = (id) => won.filter((r) => r.id === id).length;
  const listEn = REWARDS.filter((r) => count(r.id)).map((r) => `${count(r.id)} ${r.label.toLowerCase()}${count(r.id) > 1 ? 's' : ''}`).join(', ');
  const el = overlay({
    icons: won.map((r) => `<i class="${r.id}">${r.icon}</i>`).join(''),
    rewardClass: 'treasure',
    title: `${rightCount} right answer${rightCount > 1 ? 's' : ''}${name ? `, ${name}` : ''}! You won ${listEn}!`,
    hindi: `शाबाश${name ? ` ${name}` : ''}! ${rightCount} सही जवाब, ${rightCount} इनाम तुम्हारे लिए!`,
    name, pts,
  });
  const parts = voice(name, `You won ${listEn}`, `${rightCount} इनाम तुम्हारे लिए`);
  return { pts, done: run(el, parts, 9000) };
}

/* ---------- "What's your name?" ---------- */
/** Opens the name sheet. `onDone(name)` runs after Start or Skip. */
export function askName(onDone = () => {}) {
  document.querySelector('dialog.namedlg')?.remove();
  const current = getName();
  const d = document.createElement('dialog');
  d.className = 'namedlg';
  d.setAttribute('aria-label', 'Your name');
  d.innerHTML = `<form method="dialog">
      <div class="nd-chick" aria-hidden="true">🐥</div>
      <h2>What's your name?</h2>
      <p class="nd-hi">तुम्हारा नाम क्या है?</p>
      <input name="n" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go"
        placeholder="Type your name · अपना नाम लिखो" value="${esc(current)}" aria-label="Your name">
      <button class="nd-go" value="go">Let's play! ▶</button>
      <button class="nd-skip" value="skip" formnovalidate>${current ? 'Cancel' : 'Skip for now'}</button>
    </form>`;
  document.body.append(d);
  const input = d.querySelector('input');
  d.addEventListener('close', () => {
    const typed = input.value.replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim(); // plain letters only: the name is shown in several places
    if (d.returnValue === 'go' && typed) {
      setName(typed);
      speakAsync([
        { text: `Hello ${typed}!`, lang: 'en-IN' },
        { text: `नमस्ते ${typed}! चलो सीखते और खेलते हैं!`, lang: 'hi-IN' },
      ]);
    } else if (!current) {
      setName('');
    }
    d.remove();
    onDone(getName());
  });
  d.showModal();
  setTimeout(() => input.focus(), 50);
}

/* ---------- greeting every time the app opens ---------- */
function greetingLines(name) {
  const h = new Date().getHours();
  const [en, hi] = h < 12 ? ['Good morning', 'सुप्रभात'] : h < 17 ? ['Good afternoon', 'नमस्ते'] : ['Good evening', 'शुभ संध्या'];
  return {
    title: `${en}, ${name}!`,
    hindi: `${hi} ${name}! चलो सीखते और खेलते हैं!`,
    parts: [
      { text: `${en}, ${name}! Welcome back!`, lang: 'en-IN' },
      { text: `${hi} ${name}! चलो सीखते और खेलते हैं!`, lang: 'hi-IN' },
    ],
  };
}

/**
 * Says hello by name each time the app is opened or refreshed.
 * Browsers often block speech until the first tap, so the greeting card stays up:
 * if the voice already started it closes by itself; otherwise the tap that closes it plays the voice.
 */
export function greetOnOpen() {
  const name = getName();
  if (!name || document.querySelector('dialog.namedlg')) return;
  const g = greetingLines(name);
  const el = overlay({ icons: '👋', rewardClass: 'wave', title: g.title, hindi: g.hindi, name, pts: 0, tap: 'Tap to start · शुरू करने के लिए छुओ' });
  let closed = false;
  let voiced = false;
  const close = () => {
    if (closed) return;
    closed = true;
    el.classList.add('out');
    setTimeout(() => { el.remove(); if (open === el) open = null; }, 250);
  };
  el.addEventListener('click', () => {
    if (!voiced) speak({ parts: g.parts }); // a tap always unlocks the voice
    close();
  });
  speakAsync(g.parts).then(() => { if (voiced) setTimeout(close, 400); });
  setTimeout(() => { voiced = 'speechSynthesis' in window && speechSynthesis.speaking; }, 700);
  setTimeout(() => { if (voiced) close(); }, 9000);
}

/* ---------- loving words every few minutes of use ---------- */
const LOVE_EVERY_MIN = 7; // minutes of on-screen use between messages
// Hindi lines avoid gendered verb endings, so they fit every child.
const LOVE = [
  ['💖', (n) => `You are great, ${n}!`, (n) => `${n}, तुम कमाल हो!`],
  ['🌟', (n) => `You are a superstar, ${n}!`, (n) => `${n}, तुम तो सुपरस्टार हो!`],
  ['🥰', (n) => `You are so lovely, ${n}!`, (n) => `${n}, तुम्हें बहुत सारा प्यार!`],
  ['🏆', (n) => `I am so proud of you, ${n}!`, (n) => `${n}, हमें तुम पर बहुत गर्व है!`],
  ['🧠', (n) => `You are so smart, ${n}!`, (n) => `${n}, तुम बहुत होशियार हो!`],
  ['🌈', (n) => `You make everyone happy, ${n}!`, (n) => `${n}, तुम्हें देखकर सब खुश हो जाते हैं!`],
  ['🤗', (n) => `Big hug for you, ${n}! Keep learning!`, (n) => `${n}, तुम्हारे लिए एक बड़ी सी झप्पी! ऐसे ही सीखते रहो!`],
];
let lastLove = -1;

/** One loving message, unless something else is on screen or talking (then it waits and tries again). */
function love() {
  const name = getName();
  if (!name || open || document.querySelector('dialog[open]')) return false;
  if (/^#\/videos/.test(location.hash)) return false; // never talk over a video
  if ('speechSynthesis' in window && speechSynthesis.speaking) return false; // a letter or question is being read
  let i; do { i = Math.floor(Math.random() * LOVE.length); } while (i === lastLove);
  lastLove = i;
  const [icon, en, hi] = LOVE[i];
  const el = overlay({ icons: icon, rewardClass: 'heart', title: en(name), hindi: hi(name), name, pts: 0 });
  run(el, [{ text: en(name), lang: 'en-IN' }, { text: hi(name), lang: 'hi-IN' }], 9000);
  return true;
}

let used = 0;
setInterval(() => {
  if (document.hidden || !getName()) return;
  if (++used >= LOVE_EVERY_MIN * 60) used = love() ? 0 : used - 20; // busy right now? try again in 20s
}, 1000);

/** First visit only: ask once. Skipping counts as asked; ✏️ on Home asks again any time. */
export function askNameOnce(onDone) {
  if (!getName() && !wasAsked()) askName(onDone);
}
