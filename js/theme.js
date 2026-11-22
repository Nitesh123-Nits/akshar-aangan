// Look and feel: light/dark mode, colour palettes, and a "surprise" button that sprinkles confetti.
import { confetti } from './ui-kit.js';

const KEY = 'aa.theme';
const root = document.documentElement;
export const PALETTES = [
  { id: 'marigold', en: 'Marigold', hi: 'गेंदा', c: '#FF9F1C' },
  { id: 'ocean', en: 'Peacock', hi: 'मोर', c: '#0B93A4' },
  { id: 'candy', en: 'Rose', hi: 'गुलाब', c: '#EE3F6E' },
  { id: 'forest', en: 'Leaf', hi: 'पत्ता', c: '#1C9C5E' },
  { id: 'grape', en: 'Iris', hi: 'नीलकमल', c: '#6D5DFC' },
  { id: 'berry', en: 'Jamun', hi: 'जामुन', c: '#A23BCC' },
  { id: 'sunny', en: 'Mango', hi: 'आम', c: '#F2650F' },
];

const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode */ } };

function apply({ mode, pal }) {
  root.dataset.mode = mode;
  if (pal && pal !== 'marigold') root.dataset.pal = pal; else delete root.dataset.pal;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#F3F6FF';
}
const current = () => ({ mode: root.dataset.mode === 'dark' ? 'dark' : 'light', pal: root.dataset.pal || 'marigold' });
const save = (patch) => { const v = { ...current(), ...patch }; write(v); apply(v); return v; };

export function initTheme() {
  apply(current());
  const btn = document.getElementById('themebtn');
  let pop = null;
  const close = () => { if (pop) { pop.remove(); pop = null; btn.setAttribute('aria-expanded', 'false'); } };
  const open = () => {
    const cur = current();
    pop = document.createElement('div');
    pop.className = 'themepop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Colours and theme');
    pop.innerHTML = `
      <b>🎨 रंग · Colours</b>
      <div class="swatches">${PALETTES.map((p) =>
        `<button class="sw${p.id === cur.pal ? ' on' : ''}" data-p="${p.id}" style="--c:${p.c}" aria-label="${p.en}" title="${p.en} · ${p.hi}"></button>`).join('')}</div>
      <div class="modes">
        <button data-m="light" class="${cur.mode === 'light' ? 'on' : ''}">☀️ Light</button>
        <button data-m="dark" class="${cur.mode === 'dark' ? 'on' : ''}">🌙 Dark</button>
      </div>
      <button class="surprise">✨ Surprise me!</button>`;
    document.body.append(pop);
    btn.setAttribute('aria-expanded', 'true');
    pop.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.p) { save({ pal: t.dataset.p }); pop.querySelectorAll('.sw').forEach((x) => x.classList.toggle('on', x === t)); }
      else if (t.dataset.m) { save({ mode: t.dataset.m }); pop.querySelectorAll('.modes button').forEach((x) => x.classList.toggle('on', x === t)); }
      else if (t.classList.contains('surprise')) {
        const others = PALETTES.filter((p) => p.id !== current().pal);
        const p = others[Math.floor(Math.random() * others.length)];
        save({ pal: p.id });
        pop.querySelectorAll('.sw').forEach((x) => x.classList.toggle('on', x.dataset.p === p.id));
        confetti();
      }
    });
  };
  btn.addEventListener('click', (e) => { e.stopPropagation(); pop ? close() : open(); });
  document.addEventListener('click', (e) => { if (pop && !pop.contains(e.target) && e.target !== btn) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', close);
}
