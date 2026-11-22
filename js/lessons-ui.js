// Lessons: chapter list per class, and the step-by-step lesson player (Chiku the chick is the guide).
import { LEVELS } from './rhymes.js';
import { LESSONS, SUBJECTS, buildSteps } from './lessons.js';
import { speak } from './audio.js';
import { addStar, getLesson, setLesson } from './progress.js';
import { enWord } from './numbers.js';
import { $, confetti, keypad, pickOne, PRAISE, toast } from './ui-kit.js';
import { cheer, getName } from './cheer.js';
import { recordActivity } from './stats.js';

const starsText = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
const partsOf = (step) => [
  { text: step.say, lang: 'en-IN' },
  { text: step.hi, lang: 'hi-IN' },
].filter((p) => p.text);

export function lessonViews({ app, backBtn, setBack, renderStars }) {
  /* ---------- Chapter list ---------- */
  function learn(levelId) {
    const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    backBtn.hidden = false;
    const mine = LESSONS.filter((l) => l.level === level.id);
    const done = mine.filter((l) => getLesson(l.id) > 0).length;
    const sections = SUBJECTS.map((s) => {
      const list = mine.filter((l) => l.subject === s.id);
      if (!list.length) return '';
      return `<h3 class="sub">${s.icon} ${s.en} · ${s.hi}</h3>
        <div class="lessons">${list.map((l) => `
          <a class="lcard" href="#/lesson/${l.id}">
            <span class="ic">${l.icon}</span>
            <span class="tx"><b>${l.title}</b><small>${l.hi}</small></span>
            <span class="st" aria-label="${getLesson(l.id)} of 3 stars">${starsText(getLesson(l.id))}</span>
          </a>`).join('')}</div>`;
    }).join('');
    app.replaceChildren($(`<section>
      <h2 class="title">पाठ <span>Lessons with Chiku</span></h2>
      <div class="chips">${LEVELS.map((l) =>
        `<a class="chip${l.id === level.id ? ' on' : ''}" href="#/learn/${l.id}">${l.en} · ${l.hi}</a>`).join('')}</div>
      <p class="blurb">🐥 ${done} of ${mine.length} lessons done in ${level.en}</p>
      ${sections}
    </section>`));
  }

  /* ---------- Lesson player ---------- */
  function lesson(id) {
    const L = LESSONS.find((x) => x.id === id);
    if (!L) return learn();
    backBtn.hidden = false;
    setBack(`#/learn/${L.level}`);

    const steps = buildSteps(L); // fresh set of questions every time the lesson is played
    const earnsStars = getLesson(L.id) < 3; // replaying a 3-star lesson is practice only, so stars cannot be farmed
    let i = 0;
    let right = 0;
    let scored = 0;

    const section = $(`<section class="lesson">
      <div class="mhead"><span class="pill">${L.icon} ${L.title}</span><span class="pill count"></span></div>
      <div class="pbar"><i></i></div>
      <div class="mascot"><span class="m" aria-hidden="true">🐥</span>
        <div class="bubble"><p class="en"></p><p class="hi"></p></div>
        <button class="hear" aria-label="Hear it again">🔊</button></div>
      <div class="qcard stage"><div class="vis"></div><div class="slot"></div><div class="msg" aria-live="polite"></div></div>
      <div class="ctl center"><button class="playall next" hidden>Next ▶</button></div>
    </section>`);
    const $count = section.querySelector('.count');
    const $bar = section.querySelector('.pbar i');
    const $en = section.querySelector('.bubble .en');
    const $hi = section.querySelector('.bubble .hi');
    const $vis = section.querySelector('.vis');
    const $slot = section.querySelector('.slot');
    const $msg = section.querySelector('.msg');
    const $next = section.querySelector('.next');
    let current;

    const advance = () => { i++; i < steps.length ? show() : finish(); };
    const say = (parts) => speak({ parts });
    /** Right answer: show praise, run the big cheer (name + reward + points), then go on. */
    const praise = (then) => {
      const [en, hi] = pickOne(PRAISE);
      $msg.textContent = `⭐ ${en} ${hi}`; $msg.className = 'msg good';
      cheer({ award: earnsStars }).then(() => { if (section.isConnected && then) then(); });
    };
    const tryAgain = () => {
      $msg.textContent = 'Try again! फिर से कोशिश करो'; $msg.className = 'msg bad';
      say([{ text: 'Try again', lang: 'en-IN' }, { text: 'फिर से कोशिश करो', lang: 'hi-IN' }]);
    };
    /** Score a step: only a first-try success counts as "right". */
    const settle = (firstTry) => { scored++; if (firstTry) right++; };

    function show() {
      const s = steps[i];
      current = s;
      $count.textContent = `${i + 1} / ${steps.length}`;
      $bar.style.width = `${(i / steps.length) * 100}%`;
      $en.textContent = s.say || '';
      $hi.textContent = s.hi || '';
      $en.hidden = !s.say;
      $slot.replaceChildren();
      $msg.textContent = ''; $msg.className = 'msg';
      $next.hidden = true;
      $vis.innerHTML = s.vis || '';
      $vis.hidden = !s.vis && s.t !== 'count';
      const parts = partsOf(s);

      if (s.t === 'teach') {
        $next.hidden = false;
      } else if (s.t === 'count') {
        let n = 0;
        $vis.replaceChildren(...Array.from({ length: s.n }, () => {
          const b = $(`<button class="cnt">${s.pic}</button>`);
          b.addEventListener('click', () => {
            if (b.disabled) return;
            b.disabled = true; b.classList.add('on'); n++;
            $msg.textContent = String(n); $msg.className = 'msg big';
            say([{ text: enWord(n), lang: 'en-IN' }]);
            if (n === s.n) { $next.hidden = false; praise(); }
          });
          return b;
        }));
      } else if (s.t === 'choose') {
        let tries = 0;
        const wrap = $('<div class="opts2"></div>');
        s.opts.forEach((o, k) => {
          const b = $(`<button class="opt2">${o}</button>`);
          b.addEventListener('click', () => {
            if (b.disabled) return;
            tries++;
            if (k === s.ans) {
              wrap.querySelectorAll('button').forEach((x) => { x.disabled = true; });
              b.classList.add('right');
              settle(tries === 1); praise(advance);
            } else {
              b.disabled = true; b.classList.add('wrong'); tryAgain();
            }
          });
          wrap.append(b);
        });
        $slot.append(wrap);
      } else if (s.t === 'type') {
        let tries = 0;
        let locked = false;
        const pad = keypad((v) => {
          if (locked) return;
          tries++;
          if (Number(v) === s.ans) {
            locked = true; settle(tries === 1); praise(advance);
          } else if (tries < 2) {
            pad.shake(); pad.clear(); tryAgain();
          } else {
            locked = true; settle(false);
            $msg.textContent = `Answer: ${s.ans}`; $msg.className = 'msg bad';
            say([{ text: `The answer is ${s.ans}`, lang: 'en-IN' }]);
            setTimeout(advance, 2200);
          }
        });
        $slot.append(pad.el);
      }
      say(parts);
    }

    function finish() {
      const pct = scored ? right / scored : 1;
      const stars = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
      const gained = setLesson(L.id, stars);
      for (let k = 0; k < gained; k++) addStar();
      renderStars(); confetti();
      recordActivity().forEach((b, k) => setTimeout(() => toast(`🏅 New badge: ${b.icon} ${b.en}`), 800 + k * 1800));
      const idx = LESSONS.indexOf(L);
      const nextL = LESSONS[idx + 1]?.level === L.level ? LESSONS[idx + 1] : null;
      const nm = getName(); const c = nm ? `, ${nm}` : ''; const h = nm ? ` ${nm}` : '';
      const msg = stars === 3 ? [`Wow, perfect${c}!`, `वाह${h}, कमाल!`] : stars === 2 ? [`Well done${c}!`, `बहुत अच्छे${h}!`] : [`Good try${c}! Do it again to get more stars.`, `अच्छा प्रयास${h}! और तारे पाने के लिए फिर से करो।`];
      say([{ text: msg[0], lang: 'en-IN' }, { text: msg[1], lang: 'hi-IN' }]);
      app.replaceChildren($(`<section class="lesson result">
        <div class="trophy">🐥</div>
        <h2 class="score">${starsText(stars)}</h2>
        <p class="grade">${msg[0]} · ${msg[1]}</p>
        <p class="earned">${right} of ${scored} right on the first try${gained ? ` · ⭐ +${gained} new` : ''}</p>
        <div class="ctl center">
          <button class="playall again">↻ Do it again</button>
          ${nextL ? `<a class="stopbtn" href="#/lesson/${nextL.id}">Next lesson ▶</a>` : ''}
          <a class="stopbtn" href="#/learn/${L.level}">All lessons</a>
        </div></section>`));
      app.querySelector('.again').addEventListener('click', () => lesson(id));
    }

    section.querySelector('.hear').addEventListener('click', () => say(partsOf(current)));
    $next.addEventListener('click', advance);
    app.replaceChildren(section);
    show();
  }

  return { learn, lesson };
}
