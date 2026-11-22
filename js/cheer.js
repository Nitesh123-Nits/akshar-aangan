// Cheering: the child's name, a reward on every right answer, points in the header.
// - askName(): friendly "What's your name?" sheet (first visit, or ✏️ on Home).
// - cheer(): on a right answer — praise in English + Hindi, says the name, spells it
//   letter by letter, gives a reward (🍫 / silver 🪙 / gold 🪙 / 💎) and adds its points.
//   Resolves when the voice has finished, so the next question doesn't talk over it.
// - cheerTreasure(): the same, once, for a whole exam (one reward per right answer).
// localStorage can be unavailable, so every access is guarded.

import { speakAsync, stop } from './audio.js';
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
const isHindi = (s) => /[ऀ-ॿ]/.test(s);

/** Letters of the name, one per chip: graphemes, so Hindi names keep their matras (रि, या). */
function lettersOf(name) {
  const clean = name.replace(/\s+/g, '');
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(clean)].map((g) => g.segment);
  }
  return Array.from(clean);
}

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

function overlay({ icons, rewardClass, title, hindi, name, pts }) {
  open?.remove();
  const letters = name ? lettersOf(name) : [];
  const el = document.createElement('div');
  el.className = 'cheer';
  el.setAttribute('role', 'status');
  el.innerHTML = `<div class="cheer-card">
      <div class="cheer-rays" aria-hidden="true"></div>
      <div class="cheer-gift ${rewardClass}">${icons}</div>
      <p class="cheer-title">${esc(title)}</p>
      <p class="cheer-hi">${esc(hindi)}</p>
      ${letters.length ? `<div class="cheer-name" aria-label="${esc(name)}">${letters.map((l, i) => `<span style="--i:${i}">${esc(isHindi(l) ? l : l.toUpperCase())}</span>`).join('')}</div>` : ''}
      ${pts > 0 ? `<p class="cheer-pts">⭐ +${pts} points</p>` : ''}
      <p class="cheer-tap">Tap to continue · आगे बढ़ने के लिए छुओ</p>
    </div>`;
  document.body.append(el);
  open = el;
  return el;
}

/** Light up each name chip in turn while the voice spells it. */
function lightLetters(el, count, startMs, stepMs) {
  const chips = el.querySelectorAll('.cheer-name span');
  return Array.from({ length: count }, (_, i) => setTimeout(() => {
    chips.forEach((c) => c.classList.remove('now'));
    chips[i]?.classList.add('now', 'done');
  }, startMs + i * stepMs));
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

/** Voice lines: praise, the name, the name spelt out, the name again, then the reward. */
function voice(name, rewardEn, rewardHi) {
  const en = pickOne(PRAISE_EN);
  const hi = pickOne(PRAISE_HI);
  if (!name) return [{ text: `${en}! ${rewardEn}!`, lang: 'en-IN' }, { text: `${hi}! ${rewardHi}!`, lang: 'hi-IN' }];
  const hindiName = isHindi(name);
  const spell = lettersOf(name).map((l) => (hindiName ? l : l.toUpperCase())).join(', ');
  return [
    { text: `${en}, ${name}!`, lang: 'en-IN' },
    { text: `${spell}.`, lang: hindiName ? 'hi-IN' : 'en-IN' },
    { text: `${name}! ${rewardEn}!`, lang: 'en-IN' },
    { text: `${hi} ${name}! ${rewardHi}!`, lang: 'hi-IN' },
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
  const timers = name ? lightLetters(el, lettersOf(name).length, 1300, 700) : [];
  return run(el, voice(name, reward.en, reward.hi), name ? 12000 : 6000, timers);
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
  const timers = name ? lightLetters(el, lettersOf(name).length, 1300, 700) : [];
  const parts = voice(name, `You won ${listEn}`, `${rightCount} इनाम तुम्हारे लिए`);
  return { pts, done: run(el, parts, name ? 14000 : 8000, timers) };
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
      const hindiName = isHindi(typed);
      const spell = lettersOf(typed).map((l) => (hindiName ? l : l.toUpperCase())).join(', ');
      speakAsync([
        { text: `Hello ${typed}!`, lang: 'en-IN' },
        { text: `${spell}.`, lang: hindiName ? 'hi-IN' : 'en-IN' },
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

/** First visit only: ask once. Skipping counts as asked; ✏️ on Home asks again any time. */
export function askNameOnce(onDone) {
  if (!getName() && !wasAsked()) askName(onDone);
}
