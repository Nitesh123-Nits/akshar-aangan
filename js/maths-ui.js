// Maths views: level page, practice (instant feedback, optional auto-levelling) and exam (10 questions, scored at the end).
import { LEVELS } from './rhymes.js';
import { MATH_LEVELS, OPS, DIFFS, DIFF_ORDER, TIER_NOTES, makeQuestion, examQuestions, fmt } from './maths.js';
import { speak } from './audio.js';
import { addStar, getBest, setBest } from './progress.js';
import { recordAnswer, recordExam } from './stats.js';
import { confetti, keypad, pickOne, PRAISE, toast } from './ui-kit.js';
import { cheer, cheerTreasure } from './cheer.js';
import { addPic, subPic } from './visuals.js';
import { enWord } from './numbers.js';

const PICTURES = ['🍎', '⭐', '🐟', '🎈', '🍪', '🐥', '🍓'];
const GRADES = [
  { min: 9, icon: '🏆', en: 'Maths Champion!', hi: 'गणित चैंपियन!' },
  { min: 7, icon: '🥇', en: 'Star Student!', hi: 'शानदार!' },
  { min: 5, icon: '🥈', en: 'Good Try!', hi: 'अच्छा प्रयास!' },
  { min: 0, icon: '🌱', en: 'Keep Practising!', hi: 'अभ्यास करते रहो!' },
];
const EXAM_TIERS = [
  { id: 'easy', emoji: '🟢', label: 'Easy' },
  { id: 'medium', emoji: '🟡', label: 'Medium' },
  { id: 'hard', emoji: '🔴', label: 'Hard' },
  { id: 'mix', emoji: '🧗', label: 'Mixed' },
];
const tierLabel = (id) => EXAM_TIERS.find((t) => t.id === id) ?? EXAM_TIERS[3];
const levelInfo = (id) => LEVELS.find((l) => l.id === id);

const visual = (q) => {
  const pic = pickOne(PICTURES);
  return q.op === 'add' ? addPic(q.a, q.b, pic) : subPic(q.a, q.b, pic);
};

/** Big sums are written in columns, like on paper. */
const vertical = (q) => ['add', 'sub', 'mul'].includes(q.op) && Math.max(q.a, q.b) >= 100;
const questionHtml = (q) =>
  vertical(q)
    ? `<span class="vcol"><span>${fmt(q.a)}</span><span><b>${OPS[q.op].sym}</b>${fmt(q.b)}</span><hr><span class="vans">?</span></span>`
    : `${q.text} = ?`;

const readQuestion = (q) =>
  speak({ parts: [{ text: `${q.en}?`, lang: 'en-IN' }, { text: `${q.hi}?`, lang: 'hi-IN' }] });

/** Toast + confetti for freshly earned badges. */
function celebrate(badges) {
  badges.forEach((b, i) => setTimeout(() => { toast(`🏅 New badge: ${b.icon} ${b.en}`); confetti(); }, 600 + i * 1800));
}

const mmss = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

export function mathsViews({ app, backBtn, $, setBack, renderStars }) {
  /* ---------- Level page ---------- */
  function maths(levelId, diffId) {
    const lv = MATH_LEVELS[levelId] ? levelId : 'nursery';
    const diff = ['auto', ...DIFF_ORDER].includes(diffId) ? diffId : 'auto';
    const cfg = MATH_LEVELS[lv];
    backBtn.hidden = false;

    const note = diff === 'auto'
      ? 'Starts easy and moves up as you get answers right. If it gets tough, it steps back down.'
      : `${DIFFS[diff].emoji} ${TIER_NOTES[lv][diff]}`;
    const opTiles = cfg.ops.map((op, i) => {
      const o = OPS[op];
      return `<a class="tile" href="#/practice/${lv}/${op}/${diff}" style="--h:${i * 70 + 10}">
        <span class="art">${o.emoji}</span><b>${o.name}</b><small>${o.hiName}</small></a>`;
    }).join('');
    const mix = cfg.ops.length > 1
      ? `<a class="tile" href="#/practice/${lv}/mix/${diff}" style="--h:280"><span class="art">🎲</span><b>Mixed</b><small>सब मिलाकर</small></a>` : '';
    const exams = EXAM_TIERS.map((t) => {
      const best = getBest(lv, t.id);
      const sub = t.id === 'mix' ? '3 easy → 4 medium → 3 hard' : TIER_NOTES[lv][t.id];
      return `<a class="exm ${t.id}" href="#/exam/${lv}/${t.id}">
        <b>${t.emoji} ${t.label}</b><small>${sub}</small>
        <span class="best">${best === null ? 'Not tried yet' : `Best: ${best} / 10`}</span></a>`;
    }).join('');

    app.replaceChildren($(`<section>
      <h2 class="title">गणित <span>Maths</span></h2>
      <div class="chips">${LEVELS.map((l) =>
        `<a class="chip${l.id === lv ? ' on' : ''}" href="#/maths/${l.id}/${diff}">${l.en} · ${l.hi}</a>`).join('')}</div>
      <a class="todaybanner slim" href="#/today/${lv}">
        <span class="tb-sun" aria-hidden="true">☀️</span>
        <span class="tb-text"><b>Today's Challenge · आज की चुनौती</b><small>Fresh story sums and puzzles every day</small></span>
        <span class="go">Open ▶</span>
      </a>
      <a class="examcard learncard" href="#/learn/${lv}">
        <span class="art">📖</span>
        <span><b>Learn with Chiku</b><small>Short lessons with pictures, then practise</small></span>
        <span class="go">Open ▶</span>
      </a>
      <h3 class="sub">Practice · अभ्यास</h3>
      <div class="seg wide" role="group" aria-label="Difficulty">
        ${[['auto', '🎯 Auto'], ...DIFF_ORDER.map((d) => [d, `${DIFFS[d].emoji} ${DIFFS[d].label}`])].map(([d, t]) =>
          `<a class="${d === diff ? 'on' : ''}" href="#/maths/${lv}/${d}">${t}</a>`).join('')}
      </div>
      <p class="blurb">${note}</p>
      <div class="tiles rh">${opTiles}${mix}</div>
      <h3 class="sub">Exam · परीक्षा <small>10 questions, saved scores</small></h3>
      <div class="exams">${exams}</div>
      <a class="examcard prog" href="#/progress"><span class="art">🏅</span>
        <span><b>My Progress</b><small>Scores, badges and streaks</small></span><span class="go">Open ▶</span></a>
    </section>`));
  }

  /* ---------- Practice ---------- */
  function practice(levelId, opId, diffId) {
    const cfg = MATH_LEVELS[levelId];
    if (!cfg) return maths();
    const mixed = opId === 'mix' && cfg.ops.length > 1;
    if (!mixed && !cfg.ops.includes(opId)) return maths(levelId, diffId);
    const auto = !DIFF_ORDER.includes(diffId);
    backBtn.hidden = false;
    setBack(`#/maths/${levelId}/${auto ? 'auto' : diffId}`);

    let tier = auto ? 'easy' : diffId;
    let q; let tries = 0; let streak = 0; let correct = 0; let locked = false;
    let run = 0; let misses = 0; // auto-levelling counters
    const label = mixed ? 'Mixed' : OPS[opId].name;
    const section = $(`<section class="maths">
      <div class="mhead">
        <span class="pill">${levelInfo(levelId).en} · ${label}</span>
        <span class="pill tier"></span>
        <span class="pill streak">🔥 0</span><span class="pill good">✅ 0</span>
      </div>
      <div class="qcard"><div class="vis"></div><div class="q"></div><div class="msg" aria-live="polite"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear" aria-label="Read the question">🔊 Hear</button><button class="skip">⏭ Skip</button></div>
    </section>`);
    const $q = section.querySelector('.q');
    const $vis = section.querySelector('.vis');
    const $msg = section.querySelector('.msg');
    const $tier = section.querySelector('.tier');
    const pad = keypad(submit);
    section.querySelector('.padhost').append(pad.el);

    const setMsg = (text, kind = '') => { $msg.textContent = text; $msg.className = `msg ${kind}`; };
    function stats() {
      section.querySelector('.streak').textContent = `🔥 ${streak}`;
      section.querySelector('.good').textContent = `✅ ${correct}`;
    }
    function next() {
      locked = false; tries = 0;
      q = makeQuestion(levelId, mixed ? pickOne(cfg.ops) : opId, tier);
      $tier.textContent = `${DIFFS[tier].emoji} ${auto ? 'Auto · ' : ''}${DIFFS[tier].label}`;
      $q.innerHTML = questionHtml(q);
      $vis.innerHTML = q.visual ? visual(q) : '';
      setMsg('');
      pad.clear();
    }
    function submit(v) {
      if (locked) return;
      if (Number(v) === q.answer) {
        locked = true; streak++; correct++;
        const w = DIFFS[tier].weight; // harder questions add extra points on top of the reward
        stats();
        const [en, hi] = pickOne(PRAISE);
        setMsg(`⭐ ${en} ${hi}`, 'good');
        run++; misses = 0;
        const badges = recordAnswer(true, streak); // recorded now, celebrated after the cheer
        let levelUp = false;
        if (auto && run >= 3 && tier !== 'hard') { tier = DIFF_ORDER[DIFF_ORDER.indexOf(tier) + 1]; run = 0; levelUp = true; }
        cheer({ extra: w - 1 }).then(() => {
          if (!section.isConnected) return;
          celebrate(badges);
          if (!levelUp) return next();
          setMsg(`🎉 Level up! ${DIFFS[tier].emoji} ${DIFFS[tier].label} · ${DIFFS[tier].hi}`, 'good');
          speak({ parts: [{ text: 'Level up!', lang: 'en-IN' }, { text: 'अगला लेवल!', lang: 'hi-IN' }] });
          setTimeout(() => { if (section.isConnected) next(); }, 1800);
        });
      } else if (++tries < 2) {
        streak = 0; stats(); pad.shake(); pad.clear();
        setMsg('Try again! फिर से कोशिश करो', 'bad');
        speak({ parts: [{ text: 'Try again', lang: 'en-IN' }, { text: 'फिर से कोशिश करो', lang: 'hi-IN' }] });
      } else {
        locked = true; streak = 0; stats(); run = 0; misses++;
        celebrate(recordAnswer(false, 0));
        let delay = 2400;
        setMsg(`Answer: ${fmt(q.answer)}`, 'bad');
        speak({ parts: [{ text: `The answer is ${enWord(q.answer)}`, lang: 'en-IN' }] });
        if (auto && misses >= 2 && tier !== 'easy') {
          tier = DIFF_ORDER[DIFF_ORDER.indexOf(tier) - 1]; misses = 0; delay = 3000;
          setMsg(`Answer: ${fmt(q.answer)} · Let's practise ${DIFFS[tier].emoji} ${DIFFS[tier].label} a bit more`, 'bad');
        }
        setTimeout(next, delay);
      }
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(q));
    section.querySelector('.skip').addEventListener('click', () => { streak = 0; stats(); next(); });
    app.replaceChildren(section);
    next();
    readQuestion(q);
  }

  /* ---------- Exam ---------- */
  function exam(levelId, diffId) {
    const cfg = MATH_LEVELS[levelId];
    if (!cfg) return maths();
    const diff = EXAM_TIERS.some((t) => t.id === diffId) ? diffId : 'mix';
    backBtn.hidden = false;
    setBack(`#/maths/${levelId}/${diff === 'mix' ? 'auto' : diff}`);
    const qs = examQuestions(levelId, diff, 10);
    const answers = [];
    const started = Date.now();
    let i = 0;

    const section = $(`<section class="maths">
      <div class="mhead"><span class="pill">${levelInfo(levelId).en} · ${tierLabel(diff).emoji} ${tierLabel(diff).label} Exam</span><span class="pill count"></span></div>
      <div class="pbar"><i></i></div>
      <div class="qcard"><div class="vis"></div><div class="q"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear">🔊 Hear</button><button class="skip">Skip ⏭</button></div>
    </section>`);
    const pad = keypad((v) => record(Number(v)));
    section.querySelector('.padhost').append(pad.el);

    function show() {
      const q = qs[i];
      section.querySelector('.count').textContent = `Question ${i + 1} / ${qs.length}${diff === 'mix' ? ` · ${DIFFS[q.diff].emoji}` : ''}`;
      section.querySelector('.pbar i').style.width = `${(i / qs.length) * 100}%`;
      section.querySelector('.q').innerHTML = questionHtml(q);
      section.querySelector('.vis').innerHTML = q.visual ? visual(q) : '';
      pad.clear();
    }
    function record(value) {
      answers[i] = value;
      if (++i < qs.length) show(); else finish();
    }
    function finish() {
      const right = qs.map((q, k) => answers[k] === q.answer);
      const score = right.filter(Boolean).length;
      const pts = qs.reduce((sum, q, k) => sum + (right[k] ? DIFFS[q.diff].weight : 0), 0);
      const secs = Math.round((Date.now() - started) / 1000);
      const grade = GRADES.find((g) => score >= g.min);
      const prevBest = getBest(levelId, diff);
      const isBest = setBest(levelId, diff, score) && score > 0;
      // one reward per right answer, shown as a treasure; harder questions add their extra points
      const treasure = cheerTreasure(score, { extra: pts - score });
      const total = treasure.pts;
      const badges = recordExam({ level: levelId, diff, score, pts: total, secs });
      treasure.done.then(() => {
        if (!app.querySelector('.maths.result')) return;
        celebrate(badges);
        speak({ parts: [
          { text: `You scored ${score} out of ${qs.length}. ${grade.en}`, lang: 'en-IN' },
          { text: grade.hi, lang: 'hi-IN' },
        ] });
      });
      const review = qs.map((q, k) => `<li class="${right[k] ? 'ok' : 'no'}"><span>${right[k] ? '✅' : '❌'}</span>
          <span class="eq">${q.text} = ${fmt(q.answer)}</span>
          ${right[k] ? `<small>${DIFFS[q.diff].emoji}</small>` : `<small>You wrote: ${answers[k] === null || answers[k] === undefined ? '—' : fmt(answers[k])}</small>`}</li>`).join('');
      const bestNow = Math.max(score, prevBest ?? 0);
      app.replaceChildren($(`<section class="maths result">
        <div class="trophy">${grade.icon}</div>
        <h2 class="score">${score} / ${qs.length}</h2>
        <p class="grade">${grade.en} · ${grade.hi}</p>
        <p class="earned">⭐ +${total} points · ⏱ ${mmss(secs)}${isBest ? ' · 🎖️ New best!' : ''}</p>
        <p class="earned">Best ${tierLabel(diff).label} score: ${bestNow} / ${qs.length}</p>
        <ul class="review">${review}</ul>
        <div class="ctl center"><button class="playall again">↻ Try again</button>
          <a class="stopbtn" href="#/maths/${levelId}/${diff === 'mix' ? 'auto' : diff}">Back to Maths</a>
          <a class="stopbtn" href="#/progress">My Progress</a></div>
      </section>`));
      app.querySelector('.again').addEventListener('click', () => exam(levelId, diff));
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(qs[i]));
    section.querySelector('.skip').addEventListener('click', () => record(null));
    app.replaceChildren(section);
    show();
  }

  return { maths, practice, exam };
}
