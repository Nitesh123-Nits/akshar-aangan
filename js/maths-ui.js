// Maths views: level page, practice mode (instant feedback) and exam mode (10 questions, scored at the end).
import { LEVELS } from './rhymes.js';
import { MATH_LEVELS, OPS, makeQuestion, examQuestions } from './maths.js';
import { speak } from './audio.js';
import { addStar, getBest, setBest } from './progress.js';
import { confetti, keypad, pickOne, PRAISE } from './ui-kit.js';
import { addPic, subPic } from './visuals.js';

const PICTURES = ['🍎', '⭐', '🐟', '🎈', '🍪', '🐥', '🍓'];
const GRADES = [
  { min: 9, icon: '🏆', en: 'Maths Champion!', hi: 'गणित चैंपियन!' },
  { min: 7, icon: '🥇', en: 'Star Student!', hi: 'शानदार!' },
  { min: 5, icon: '🥈', en: 'Good Try!', hi: 'अच्छा प्रयास!' },
  { min: 0, icon: '🌱', en: 'Keep Practising!', hi: 'अभ्यास करते रहो!' },
];
const levelInfo = (id) => LEVELS.find((l) => l.id === id);

/** Pictures to count for Nursery / KG. */
const visual = (q) => {
  const pic = pickOne(PICTURES);
  return q.op === 'add' ? addPic(q.a, q.b, pic) : subPic(q.a, q.b, pic);
};

const readQuestion = (q) =>
  speak({ parts: [{ text: `${q.en}?`, lang: 'en-IN' }, { text: `${q.hi}?`, lang: 'hi-IN' }] });

export function mathsViews({ app, backBtn, $, setBack, renderStars }) {
  /* ---------- Level page ---------- */
  function maths(levelId) {
    const lv = MATH_LEVELS[levelId] ? levelId : 'nursery';
    const cfg = MATH_LEVELS[lv];
    backBtn.hidden = false;
    const best = getBest(lv);
    const opTiles = cfg.ops.map((op, i) => {
      const o = OPS[op];
      return `<a class="tile" href="#/practice/${lv}/${op}" style="--h:${i * 70 + 10}">
        <span class="art">${o.emoji}</span><b>${o.name}</b><small>${o.hiName}</small></a>`;
    }).join('');
    const mix = cfg.ops.length > 1
      ? `<a class="tile" href="#/practice/${lv}/mix" style="--h:280"><span class="art">🎲</span><b>Mixed</b><small>सब मिलाकर</small></a>` : '';
    app.replaceChildren($(`<section>
      <h2 class="title">गणित <span>Maths</span></h2>
      <div class="chips">${LEVELS.map((l) =>
        `<a class="chip${l.id === lv ? ' on' : ''}" href="#/maths/${l.id}">${l.en} · ${l.hi}</a>`).join('')}</div>
      <p class="blurb">${cfg.blurb}</p>
      <a class="examcard learncard" href="#/learn/${lv}">
        <span class="art">📖</span>
        <span><b>Learn with Chiku</b><small>Short lessons with pictures, then practise</small></span>
        <span class="go">Open ▶</span>
      </a>
      <h3 class="sub">Practice · अभ्यास</h3>
      <div class="tiles rh">${opTiles}${mix}</div>
      <h3 class="sub">Exam · परीक्षा</h3>
      <a class="examcard" href="#/exam/${lv}">
        <span class="art">📝</span>
        <span><b>10-question exam</b><small>${best === null ? 'No score yet. Try it!' : `Best score: ${best} / 10`}</small></span>
        <span class="go">Start ▶</span>
      </a>
    </section>`));
  }

  /* ---------- Practice ---------- */
  function practice(levelId, opId) {
    const cfg = MATH_LEVELS[levelId];
    if (!cfg) return maths();
    const mixed = opId === 'mix' && cfg.ops.length > 1;
    if (!mixed && !cfg.ops.includes(opId)) return maths(levelId);
    backBtn.hidden = false;
    setBack(`#/maths/${levelId}`);

    let q; let tries = 0; let streak = 0; let correct = 0; let locked = false;
    const label = mixed ? 'Mixed' : OPS[opId].name;
    const section = $(`<section class="maths">
      <div class="mhead">
        <span class="pill">${levelInfo(levelId).en} · ${label}</span>
        <span class="pill streak">🔥 0</span><span class="pill good">✅ 0</span>
      </div>
      <div class="qcard"><div class="vis"></div><div class="q"></div><div class="msg" aria-live="polite"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear" aria-label="Read the question">🔊 Hear</button><button class="skip">⏭ Skip</button></div>
    </section>`);
    const $q = section.querySelector('.q');
    const $vis = section.querySelector('.vis');
    const $msg = section.querySelector('.msg');
    const pad = keypad(submit);
    section.querySelector('.padhost').append(pad.el);

    function next() {
      locked = false; tries = 0;
      q = makeQuestion(levelId, mixed ? pickOne(cfg.ops) : opId);
      $q.textContent = `${q.text} = ?`;
      $vis.innerHTML = cfg.visual ? visual(q) : '';
      $msg.textContent = '';
      $msg.className = 'msg';
      pad.clear();
    }
    function stats() {
      section.querySelector('.streak').textContent = `🔥 ${streak}`;
      section.querySelector('.good').textContent = `✅ ${correct}`;
    }
    function submit(v) {
      if (locked) return;
      if (Number(v) === q.answer) {
        locked = true; streak++; correct++; addStar(); renderStars(); stats(); confetti();
        const [en, hi] = pickOne(PRAISE);
        $msg.textContent = `⭐ ${en} ${hi}`; $msg.className = 'msg good';
        speak({ parts: [{ text: en, lang: 'en-IN' }, { text: hi, lang: 'hi-IN' }] });
        setTimeout(next, 1500);
      } else if (++tries < 2) {
        streak = 0; stats(); pad.shake(); pad.clear();
        $msg.textContent = 'Try again! फिर से कोशिश करो'; $msg.className = 'msg bad';
        speak({ parts: [{ text: 'Try again', lang: 'en-IN' }, { text: 'फिर से कोशिश करो', lang: 'hi-IN' }] });
      } else {
        locked = true; streak = 0; stats();
        $msg.textContent = `Answer: ${q.answer}`; $msg.className = 'msg bad';
        speak({ parts: [{ text: `The answer is ${q.answer}`, lang: 'en-IN' }] });
        setTimeout(next, 2200);
      }
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(q));
    section.querySelector('.skip').addEventListener('click', () => { streak = 0; stats(); next(); });
    app.replaceChildren(section);
    next();
    readQuestion(q);
  }

  /* ---------- Exam ---------- */
  function exam(levelId) {
    const cfg = MATH_LEVELS[levelId];
    if (!cfg) return maths();
    backBtn.hidden = false;
    setBack(`#/maths/${levelId}`);
    const qs = examQuestions(levelId, 10);
    const answers = [];
    let i = 0;

    const section = $(`<section class="maths">
      <div class="mhead"><span class="pill">${levelInfo(levelId).en} · Exam</span><span class="pill count"></span></div>
      <div class="pbar"><i></i></div>
      <div class="qcard"><div class="vis"></div><div class="q"></div></div>
      <div class="padhost"></div>
      <div class="ctl center"><button class="hear">🔊 Hear</button><button class="skip">Skip ⏭</button></div>
    </section>`);
    const pad = keypad((v) => record(Number(v)));
    section.querySelector('.padhost').append(pad.el);

    function show() {
      const q = qs[i];
      section.querySelector('.count').textContent = `Question ${i + 1} / ${qs.length}`;
      section.querySelector('.pbar i').style.width = `${(i / qs.length) * 100}%`;
      section.querySelector('.q').textContent = `${q.text} = ?`;
      section.querySelector('.vis').innerHTML = cfg.visual ? visual(q) : '';
      pad.clear();
    }
    function record(value) {
      answers[i] = value;
      if (++i < qs.length) show(); else finish();
    }
    function finish() {
      const score = qs.filter((q, k) => answers[k] === q.answer).length;
      const grade = GRADES.find((g) => score >= g.min);
      for (let s = 0; s < score; s++) addStar();
      renderStars();
      const isBest = setBest(levelId, score) && score > 0;
      if (score >= 5) confetti();
      speak({ parts: [
        { text: `You scored ${score} out of ${qs.length}. ${grade.en}`, lang: 'en-IN' },
        { text: grade.hi, lang: 'hi-IN' },
      ] });
      const review = qs.map((q, k) => {
        const ok = answers[k] === q.answer;
        return `<li class="${ok ? 'ok' : 'no'}"><span>${ok ? '✅' : '❌'}</span>
          <span class="eq">${q.text} = ${q.answer}</span>
          ${ok ? '' : `<small>You wrote: ${answers[k] ?? '—'}</small>`}</li>`;
      }).join('');
      app.replaceChildren($(`<section class="maths result">
        <div class="trophy">${grade.icon}</div>
        <h2 class="score">${score} / ${qs.length}</h2>
        <p class="grade">${grade.en} · ${grade.hi}</p>
        <p class="earned">⭐ +${score} stars${isBest ? ' · 🎖️ New best!' : ''}</p>
        <ul class="review">${review}</ul>
        <div class="ctl center"><button class="playall again">↻ Try again</button>
          <a class="stopbtn" href="#/maths/${levelId}">Back to Maths</a></div>
      </section>`));
      app.querySelector('.again').addEventListener('click', () => exam(levelId));
    }
    section.querySelector('.hear').addEventListener('click', () => readQuestion(qs[i]));
    section.querySelector('.skip').addEventListener('click', () => record(null));
    app.replaceChildren(section);
    show();
  }

  return { maths, practice, exam };
}
