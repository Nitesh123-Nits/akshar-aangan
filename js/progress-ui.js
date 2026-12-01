// "My Progress": rank, daily streak, accuracy, badges, best exam scores and recent exams.
import { LEVELS } from './rhymes.js';
import { LESSONS } from './lessons.js';
import { DIFFS } from './maths.js';
import { getStars, getBest } from './progress.js';
import { BADGES, getStats, rankFor, streakDays, lessonsDoneCount } from './stats.js';

const TIERS = [
  ['easy', DIFFS.easy.emoji], ['medium', DIFFS.medium.emoji], ['hard', DIFFS.hard.emoji], ['mix', '🧗'],
];
const EXTRA_ICONS = { weekly: '🏁 Weekly' };
const mmss = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
const levelName = (id) => LEVELS.find((l) => l.id === id)?.en ?? id;
const tierIcon = (id) => TIERS.find(([t]) => t === id)?.[1] ?? EXTRA_ICONS[id] ?? '';

export function progressView({ app, backBtn, $ }) {
  return function progress() {
    backBtn.hidden = false;
    const stars = getStars();
    const s = getStats();
    const { rank, next, pct } = rankFor(stars);
    const streak = streakDays(s);
    const accuracy = s.attempted ? Math.round((s.correct / s.attempted) * 100) : 0;

    const badges = BADGES.map((b) => {
      const got = s.badges[b.id];
      return `<div class="badge${got ? ' got' : ''}" title="${b.en}">
        <span class="bi">${got ? b.icon : '🔒'}</span><b>${b.en}</b><small>${b.hi}</small></div>`;
    }).join('');

    const table = LEVELS.map((l) => `<tr><th>${l.en}</th>${TIERS.map(([t]) => {
      const best = getBest(l.id, t);
      return `<td class="${best === null ? 'none' : best >= 8 ? 'top' : ''}">${best === null ? '–' : `${best}/10`}</td>`;
    }).join('')}</tr>`).join('');

    const recent = s.exams.length
      ? s.exams.slice(0, 8).map((e) => { const t = e.total || 10; const f = e.score / t; return `<li><span>${f >= 0.9 ? '🏆' : f >= 0.7 ? '🥇' : f >= 0.5 ? '🥈' : '🌱'}</span>
          <b>${levelName(e.level)} ${tierIcon(e.diff)}</b><span class="sc">${e.score} / ${t}</span><small>${e.d} · ⏱ ${mmss(e.secs)}</small></li>`; }).join('')
      : '<li class="none">No exams yet. Try one from the Maths page!</li>';

    app.replaceChildren($(`<section class="progress">
      <div class="rankcard">
        <div class="ri">${rank.icon}</div>
        <div class="rt"><h2>${rank.en} <small>${rank.hi}</small></h2>
          <p>⭐ ${stars} stars</p>
          <div class="pbar"><i style="width:${pct}%"></i></div>
          <small>${next ? `${next.min - stars} more ⭐ to become ${next.icon} ${next.en}` : 'You reached the top rank!'}</small></div>
      </div>
      <div class="statrow">
        <div><b>🔥 ${streak}</b><small>day streak</small></div>
        <div><b>✅ ${s.correct}</b><small>right answers</small></div>
        <div><b>🎯 ${accuracy}%</b><small>accuracy</small></div>
        <div><b>⚡ ${s.bestStreak}</b><small>best run</small></div>
        <div><b>📖 ${lessonsDoneCount()}/${LESSONS.length}</b><small>lessons</small></div>
      </div>
      <h3 class="sub">Badges · बैज <small>${Object.keys(s.badges).length} of ${BADGES.length}</small></h3>
      <div class="badges">${badges}</div>
      <h3 class="sub">Best exam scores · सबसे अच्छे अंक</h3>
      <table class="scores"><thead><tr><th></th>${TIERS.map(([, e]) => `<th>${e}</th>`).join('')}</tr></thead><tbody>${table}</tbody></table>
      <p class="legend">🟢 Easy · 🟡 Medium · 🔴 Hard · 🧗 Mixed</p>
      <h3 class="sub">Recent exams · हाल की परीक्षाएँ</h3>
      <ul class="recent">${recent}</ul>
      <p class="legend">Scores are saved on this device and browser.</p>
    </section>`));
  };
}
