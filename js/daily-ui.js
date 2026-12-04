// "Today" views: Number of the day, Daily Challenge (10 fresh questions every day) and Weekly Test (15, new every Monday).
// Content comes from content/daily/<date>.json and content/weekly/<week>.json, published by a GitHub Action.
// If a file is missing (not published yet, or offline with nothing cached) the same paper is built on the device.
import { LEVELS } from './rhymes.js';
import { DIFFS, fmt } from './maths.js';
import { speak } from './audio.js';
import { recordAnswer, recordDaily, recordExam } from './stats.js';
import { confetti, keypad, pickOne, PRAISE, toast } from './ui-kit.js';
import { cheer, cheerTreasure } from './cheer.js';
import { addPic, subPic } from './visuals.js';
import { buildDay, buildWeek, validateSet, isoWeek, addDays, ymd, LEVEL_IDS } from './daily-gen.js';

/* ---------- storage ---------- */
const CLASS_KEY = 'aa.class';
const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, String(v)); } catch { /* private mode */ } };
export const savedClass = () => (LEVEL_IDS.includes(get(CLASS_KEY)) ? get(CLASS_KEY) : 'nursery');
const dailyKey = (date, lv) => `aa.daily.${date}.${lv}`;
const weeklyKey = (week, lv) => `aa.weekly.${week}.${lv}`;
export const dailyScore = (date, lv) => { const v = get(dailyKey(date, lv)); return v === null ? null : Number(v); };
const weeklyBest = (week, lv) => { const v = get(weeklyKey(week, lv)); return v === null ? null : Number(v); };
const keepBest = (k, score) => { const prev = get(k); if (prev === null || Number(prev) < score) { set(k, score); return true; } return false; };

export const todayStr = () => ymd(new Date());

/* ---------- loading (published file first, device-built fallback) ---------- */
const memo = new Map();
async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}
async function load(key, url, build) {
  if (memo.has(key)) return memo.get(key);
  let data;
  try {
    const j = await fetchJson(url);
    if (validateSet(j).length) throw new Error('invalid');
    data = { ...j, source: 'published' };
  } catch {
    data = { ...build(), source: 'device' };
  }
  memo.set(key, data);
  return data;
}
const loadDay = (date) => load(`d:${date}`, `content/daily/${date}.json`, () => buildDay(date));
const loadWeek = (week) => load(`w:${week}`, `content/weekly/${week}.json`, () => buildWeek(week));
async function recentDays(today) {
  try {
    const m = await fetchJson('content/manifest.json');
    const days = (m.days || []).filter((d) => d < today).slice(-6).reverse();
    if (days.length) return days;
  } catch { /* offline */ }
  return [1, 2, 3, 4, 5, 6].map((n) => addDays(today, -n));
}

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const levelInfo = (id) => LEVELS.find((l) => l.id === id) || LEVELS[0];
const mmss = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
function niceDate(date, locale) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
}
const SYM = { add: '+', sub: '−', mul: '×' };

/** The question card body for any kind of question. */
function questionHtml(q) {
  const big = q.kind === 'sum' && SYM[q.op] && Math.max(q.a, q.b) >= 100
    ? `<span class="vcol"><span>${fmt(q.a)}</span><span><b>${SYM[q.op]}</b>${fmt(q.b)}</span><hr><span class="vans">?</span></span>`
    : q.show ? esc(q.show) : '';
  const words = q.kind === 'sum' ? '' : `<p class="qen">${esc(q.en)}</p><p class="qhi">${esc(q.hi)}</p>`;
  let vis = '';
  if (q.count) vis = `<div class="vis countvis">${Array.from({ length: q.count.n }, () => `<span>${q.count.emoji}</span>`).join('')}</div>`;
  else if (q.pic) vis = `<div class="vis">${q.pic.op === 'add' ? addPic(q.pic.a, q.pic.b, q.pic.emoji) : subPic(q.pic.a, q.pic.b, q.pic.emoji)}</div>`;
  return `${q.kind === 'sum' ? '' : `<div class="qart" aria-hidden="true">${q.art}</div>`}${words}${vis}${big ? `<div class="q qshow">${big}</div>` : ''}`;
}
const readQuestion = (q) => speak({ parts: [{ text: q.en, lang: 'en-IN' }, { text: q.hi, lang: 'hi-IN' }] });
const reviewText = (q) => esc(q.kind === 'sum' ? q.show.replace(' = ?', '') : q.show ? `${q.show.replace(/,? ?\?$/, '')} · ${q.en}` : q.en);

function celebrate(badges) {
  badges.forEach((b, i) => setTimeout(() => { toast(`🏅 New badge: ${b.icon} ${b.en}`); confetti(); }, 600 + i * 1800));
}

export function dailyViews({ app, backBtn, $, setBack }) {
  const stillHere = (hash) => location.hash === hash;
  const loading = () => app.replaceChildren($('<section class="daily"><div class="loadcard"><span>🐥</span><p>Getting today\'s questions… · आज के सवाल आ रहे हैं…</p></div></section>'));

  /* ---------- Today page ---------- */
  async function today(levelId) {
    const lv = LEVEL_IDS.includes(levelId) ? levelId : savedClass();
    set(CLASS_KEY, lv);
    backBtn.hidden = false;
    const hash = location.hash;
    const date = todayStr();
    const week = isoWeek(date);
    loading();
    const [day, wk, past] = await Promise.all([loadDay(date), loadWeek(week), recentDays(date)]);
    if (!stillHere(hash)) return;
    const nod = day.classes[lv].nod;
    const done = dailyScore(date, lv);
    const wbest = weeklyBest(week, lv);
    const nodFacts = [
      `<span>⬅️ ${fmt(nod.before)}</span>`, `<span>${fmt(nod.after)} ➡️</span>`,
      `<span>${nod.even ? '✌️ Even · सम' : '☝️ Odd · विषम'}</span>`,
      nod.double ? `<span>👯 Double · दुगना ${fmt(nod.double)}</span>` : '',
    ].join('');
    const dots = nod.n <= 20 ? `<div class="noddots">${'🟡'.repeat(nod.n)}</div>` : '';
    const placeNames = [['Ones', 'इकाई'], ['Tens', 'दहाई'], ['Hundreds', 'सैकड़ा'], ['Thousands', 'हज़ार'], ['Ten thousands', 'दस हज़ार']];
    const places = nod.n >= 10 ? `<div class="nodplaces">${nod.digits.map((d, i, a) => {
      const [en, hi] = placeNames[a.length - 1 - i];
      return `<span style="--h:${i * 70 + 20}"><b>${d}</b><small>${en}<br>${hi}</small></span>`;
    }).join('')}</div>` : '';

    const section = $(`<section class="daily">
      <div class="dhero">
        <div><small>${niceDate(date, 'en-IN')} · ${niceDate(date, 'hi-IN')}</small>
          <h2>आज की चुनौती</h2><p>Today's Challenge · new questions every morning</p></div>
        <span class="dmascot" aria-hidden="true">🐥</span>
      </div>
      <div class="chips">${LEVELS.map((l) => `<a class="chip${l.id === lv ? ' on' : ''}" href="#/today/${l.id}">${l.en} · ${l.hi}</a>`).join('')}</div>

      <button class="nod" aria-label="Number of the day ${nod.n}: hear it">
        <span class="nodtag">✨ Number of the day · आज की संख्या</span>
        <span class="nodnum">${fmt(nod.n)}</span>
        <span class="nodwords">${esc(nod.en)} · ${esc(nod.hi)}</span>
        ${dots}${places}
        <span class="nodfacts">${nodFacts}</span>
      </button>

      <a class="dcard sun${done !== null ? ' done' : ''}" href="#/challenge/${lv}/${date}">
        <span class="dicon">☀️</span>
        <span><b>Daily Challenge · दैनिक चुनौती</b><small>10 questions: stories, puzzles, patterns${done !== null ? '' : ' · new today!'}</small></span>
        <span class="go">${done !== null ? `✅ ${done}/10` : 'Start ▶'}</span>
      </a>
      <a class="dcard flag${wbest !== null ? ' done' : ''}" href="#/weekly/${lv}/${week}">
        <span class="dicon">🏁</span>
        <span><b>Weekly Test · साप्ताहिक टेस्ट</b><small>15 questions, scored at the end · new every Monday</small></span>
        <span class="go">${wbest !== null ? `🏅 ${wbest}/15` : 'Start ▶'}</span>
      </a>

      <h3 class="sub">Catch up · पिछले दिन <small>missed a day? play it here</small></h3>
      <div class="pastdays">${past.map((d) => {
        const s = dailyScore(d, lv);
        const [y, m, dd] = d.split('-').map(Number);
        const label = new Date(y, m - 1, dd).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
        return `<a class="pday${s !== null ? ' done' : ''}" href="#/challenge/${lv}/${d}"><b>${label}</b><small>${s !== null ? `✅ ${s}/10` : '▶ Play'}</small></a>`;
      }).join('')}</div>
      ${day.source === 'device' ? '<p class="legend">📴 Made on this device because today's published paper isn't available yet (offline?).</p>' : ''}
    </section>`);
    section.querySelector('.nod').addEventListener('click', () => speak({ parts: [
      { text: `Number of the day: ${nod.en}`, lang: 'en-IN' }, { text: `आज की संख्या: ${nod.hi}`, lang: 'hi-IN' },
    ] }));
    app.replaceChildren(section);
  }

  /* ---------- Daily Challenge: instant feedback, one retry ---------- */
  async function challenge(levelId, date) {
    const lv = LEVEL_IDS.includes(levelId) ? levelId : savedClass();
    const d = /^\d{4}-\d{2}-\d{2}$/.test(date || '') && date <= todayStr() ? date : todayStr();
    backBtn.hidden = false;
    setBack(`#/today/${lv}`);
    const hash = location.hash;
    loading();
    const day = await loadDay(d);
    if (!stillHere(hash)) return;
    const qs = day.classes[lv].challenge;
    const started = Date.now();
    let i = 0; let tries = 0; let streak = 0; let locked = false;
    const results = []; // 'first' | 'second' | 'miss'

    const section = $(`<section class="maths dplay">
      <div class="mhead"><span class="pill">☀️ ${levelInfo(lv).en} · ${d === todayStr() ? 'Today' : niceDate(d, 'en-IN')}</span>
        <span class="pill count"></span><span class="pill streak">🔥 0</span></div>
      <div class="dots">${qs.map(() => '<i></i>').join('')}</div>
      <div class="qcard story"><div class="qbody"></div><div class="msg" aria-live="polite"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear">🔊 Hear</button><button class="skip">⏭ Skip</button></div>
    </section>`);
    const $body = section.querySelector('.qbody');
    const $msg = section.querySelector('.msg');
    const dots = [...section.querySelectorAll('.dots i')];
    const pad = keypad(submit);
    section.querySelector('.padhost').append(pad.el);
    const setMsg = (t, k = '') => { $msg.textContent = t; $msg.className = `msg ${k}`; };

    function show() {
      const q = qs[i];
      locked = false; tries = 0;
      section.querySelector('.count').textContent = `${i + 1} / ${qs.length} · ${DIFFS[q.diff].emoji}`;
      section.querySelector('.streak').textContent = `🔥 ${streak}`;
      dots.forEach((dot, k) => { dot.className = k === i ? 'now' : results[k] ? (results[k] === 'miss' ? 'no' : 'ok') : ''; });
      $body.innerHTML = questionHtml(q);
      setMsg(''); pad.clear();
      readQuestion(q);
    }
    function advance(delay = 0) {
      setTimeout(() => { if (!section.isConnected) return; if (++i < qs.length) show(); else finish(); }, delay);
    }
    function submit(v) {
      if (locked) return;
      const q = qs[i];
      if (Number(v) === q.answer) {
        locked = true; streak++;
        results[i] = tries === 0 ? 'first' : 'second';
        const [en, hi] = pickOne(PRAISE);
        setMsg(`⭐ ${en} ${hi}`, 'good');
        const badges = recordAnswer(true, streak);
        cheer({ extra: DIFFS[q.diff].weight - 1 }).then(() => { if (!section.isConnected) return; celebrate(badges); advance(); });
      } else if (++tries < 2) {
        streak = 0; pad.shake(); pad.clear();
        setMsg('Try again! फिर से कोशिश करो', 'bad');
        speak({ parts: [{ text: 'Try again', lang: 'en-IN' }, { text: 'फिर से कोशिश करो', lang: 'hi-IN' }] });
      } else {
        locked = true; streak = 0; results[i] = 'miss';
        celebrate(recordAnswer(false, 0));
        setMsg(`Answer: ${fmt(q.answer)} · उत्तर: ${fmt(q.answer)}`, 'bad');
        speak({ parts: [{ text: `The answer is ${q.ans.en}`, lang: 'en-IN' }, { text: `सही उत्तर है ${q.ans.hi}`, lang: 'hi-IN' }] });
        advance(3000);
      }
    }
    function finish() {
      const score = results.filter((r) => r !== 'miss').length;
      const first = results.filter((r) => r === 'first').length;
      const secs = Math.round((Date.now() - started) / 1000);
      const isBest = keepBest(dailyKey(d, lv), score);
      celebrate(recordDaily(`${d}:${lv}`));
      if (score >= 8) confetti();
      const icon = score === 10 ? '🏆' : score >= 8 ? '🌟' : score >= 5 ? '👍' : '🌱';
      speak({ parts: [{ text: `You got ${score} out of 10. See you tomorrow for new questions!`, lang: 'en-IN' }, { text: `दस में से ${score} सही! कल नए सवाल आएँगे।`, lang: 'hi-IN' }] });
      app.replaceChildren($(`<section class="maths result">
        <div class="trophy">${icon}</div>
        <h2 class="score">${score} / 10</h2>
        <p class="grade">Daily Challenge done! · आज की चुनौती पूरी!</p>
        <p class="earned">🎯 ${first} right on the first try · ⏱ ${mmss(secs)}${isBest && score > 0 ? ' · 🎖️ Best for this day' : ''}</p>
        <p class="earned">New questions arrive tomorrow morning ☀️</p>
        <ul class="review">${qs.map((q, k) => `<li class="${results[k] === 'miss' ? 'no' : 'ok'}"><span>${results[k] === 'miss' ? '❌' : results[k] === 'first' ? '✅' : '☑️'}</span>
          <span class="eq">${reviewText(q)}</span><small>= ${fmt(q.answer)}</small></li>`).join('')}</ul>
        <div class="ctl center"><a class="playall" href="#/weekly/${lv}/${isoWeek(todayStr())}">🏁 Weekly Test</a>
          <a class="stopbtn" href="#/today/${lv}">Back to Today</a></div>
      </section>`));
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(qs[i]));
    section.querySelector('.skip').addEventListener('click', () => {
      if (locked) return;
      locked = true; streak = 0; results[i] = 'miss';
      recordAnswer(false, 0);
      setMsg(`Answer: ${fmt(qs[i].answer)}`, 'bad');
      advance(1500);
    });
    app.replaceChildren(section);
    show();
  }

  /* ---------- Weekly Test: exam style, scored at the end ---------- */
  async function weekly(levelId, weekId) {
    const lv = LEVEL_IDS.includes(levelId) ? levelId : savedClass();
    const week = /^\d{4}-W\d{2}$/.test(weekId || '') && weekId <= isoWeek(todayStr()) ? weekId : isoWeek(todayStr());
    backBtn.hidden = false;
    setBack(`#/today/${lv}`);
    const hash = location.hash;
    loading();
    const wk = await loadWeek(week);
    if (!stillHere(hash)) return;
    const qs = wk.classes[lv].test;
    const answers = [];
    const started = Date.now();
    let i = 0;
    const section = $(`<section class="maths dplay">
      <div class="mhead"><span class="pill">🏁 ${levelInfo(lv).en} · Weekly Test</span><span class="pill count"></span></div>
      <div class="pbar"><i></i></div>
      <div class="qcard story"><div class="qbody"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear">🔊 Hear</button><button class="skip">Skip ⏭</button></div>
    </section>`);
    const pad = keypad((v) => record(Number(v)));
    section.querySelector('.padhost').append(pad.el);
    function show() {
      const q = qs[i];
      section.querySelector('.count').textContent = `Question ${i + 1} / ${qs.length} · ${DIFFS[q.diff].emoji}`;
      section.querySelector('.pbar i').style.width = `${(i / qs.length) * 100}%`;
      section.querySelector('.qbody').innerHTML = questionHtml(q);
      pad.clear();
      readQuestion(q);
    }
    function record(value) { answers[i] = value; if (++i < qs.length) show(); else finish(); }
    function finish() {
      const right = qs.map((q, k) => answers[k] === q.answer);
      const score = right.filter(Boolean).length;
      const pts = qs.reduce((s, q, k) => s + (right[k] ? DIFFS[q.diff].weight : 0), 0);
      const secs = Math.round((Date.now() - started) / 1000);
      const isBest = keepBest(weeklyKey(week, lv), score) && score > 0;
      const treasure = cheerTreasure(score, { extra: pts - score });
      const badges = recordExam({ level: lv, diff: 'weekly', score, pts: treasure.pts, secs, total: qs.length });
      const f = score / qs.length;
      const grade = f >= 0.9 ? ['🏆', 'Weekly Champion!', 'साप्ताहिक चैंपियन!'] : f >= 0.7 ? ['🥇', 'Star Student!', 'शानदार!'] : f >= 0.5 ? ['🥈', 'Good Try!', 'अच्छा प्रयास!'] : ['🌱', 'Keep Practising!', 'अभ्यास करते रहो!'];
      treasure.done.then(() => {
        if (!app.querySelector('.maths.result')) return;
        celebrate(badges);
        speak({ parts: [{ text: `You scored ${score} out of ${qs.length}. ${grade[1]}`, lang: 'en-IN' }, { text: grade[2], lang: 'hi-IN' }] });
      });
      app.replaceChildren($(`<section class="maths result">
        <div class="trophy">${grade[0]}</div>
        <h2 class="score">${score} / ${qs.length}</h2>
        <p class="grade">${grade[1]} · ${grade[2]}</p>
        <p class="earned">⭐ +${treasure.pts} points · ⏱ ${mmss(secs)}${isBest ? ' · 🎖️ New best this week!' : ''}</p>
        <ul class="review">${qs.map((q, k) => `<li class="${right[k] ? 'ok' : 'no'}"><span>${right[k] ? '✅' : '❌'}</span>
          <span class="eq">${reviewText(q)}</span>
          <small>= ${fmt(q.answer)}${right[k] ? '' : ` · you: ${answers[k] === null || answers[k] === undefined ? '—' : fmt(answers[k])}`}</small></li>`).join('')}</ul>
        <div class="ctl center"><button class="playall again">↻ Try again</button>
          <a class="stopbtn" href="#/today/${lv}">Back to Today</a><a class="stopbtn" href="#/progress">My Progress</a></div>
      </section>`));
      app.querySelector('.again').addEventListener('click', () => weekly(lv, week));
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(qs[i]));
    section.querySelector('.skip').addEventListener('click', () => record(null));
    app.replaceChildren(section);
    show();
  }

  return { today, challenge, weekly };
}
