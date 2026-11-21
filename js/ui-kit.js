// Small UI helpers shared by Maths and Lessons.

export const $ = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

export const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

export const PRAISE = [
  ['Great job!', 'शाबाश!'], ['Well done!', 'बहुत बढ़िया!'], ['Super!', 'वाह!'],
  ['Correct!', 'सही जवाब!'], ['You are a star!', 'तुम तो स्टार हो!'],
];

export function confetti() {
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 24; i++) {
    const s = document.createElement('span');
    s.textContent = pickOne(['🎉', '⭐', '✨', '🎈', '🌟']);
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 0.4}s`;
    s.style.fontSize = `${1.2 + Math.random() * 1.4}rem`;
    box.append(s);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 2200);
}

/** On-screen number pad. `onSubmit(valueString)` runs on ✔ / Enter. Physical keyboard works too. */
export function keypad(onSubmit) {
  const MAX = 6; // answers go up to 5 digits
  let value = '';
  const el = $(`<div class="pad">
    <div class="display" aria-live="polite"><span class="val"></span></div>
    <div class="keys">
      ${[7, 8, 9, 4, 5, 6, 1, 2, 3].map((n) => `<button data-k="${n}">${n}</button>`).join('')}
      <button data-k="back" aria-label="Delete">⌫</button>
      <button data-k="0">0</button>
      <button data-k="ok" class="ok" aria-label="Check answer">✔</button>
    </div></div>`);
  const val = el.querySelector('.val');
  const show = () => { val.textContent = value || '?'; el.classList.toggle('empty', !value); };
  const press = (k) => {
    if (k === 'ok') return value && onSubmit(value);
    if (k === 'back') value = value.slice(0, -1);
    else if (value.length < MAX) value = value === '0' ? k : value + k;
    show();
  };
  el.addEventListener('click', (e) => { const k = e.target.closest('[data-k]')?.dataset.k; if (k) press(k); });
  const onKey = (e) => {
    if (!el.isConnected) return window.removeEventListener('keydown', onKey); // pad was replaced
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('back');
    else if (e.key === 'Enter') press('ok');
  };
  window.addEventListener('keydown', onKey);
  show();
  return {
    el,
    clear: () => { value = ''; show(); },
    shake: () => { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); },
  };
}

/** Small banner at the top of the screen, e.g. for a new badge. */
export function toast(html) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = html;
  document.body.append(el);
  setTimeout(() => el.remove(), 3200);
}
