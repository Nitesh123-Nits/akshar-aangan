// Maths question generators (pure, no DOM) for Nursery – Class 3.
import { enWord, hiWord } from './numbers.js';

export const OPS = {
  add: { sym: '+', en: 'plus', hi: 'जमा', name: 'Addition', hiName: 'जोड़', emoji: '➕' },
  sub: { sym: '−', en: 'minus', hi: 'घटा', name: 'Subtraction', hiName: 'घटाव', emoji: '➖' },
  mul: { sym: '×', en: 'times', hi: 'गुणा', name: 'Multiplication', hiName: 'गुणा', emoji: '✖️' },
  div: { sym: '÷', en: 'divided by', hi: 'भाग', name: 'Division', hiName: 'भाग', emoji: '➗' },
};

// Which operations each class gets. `visual` = show pictures to count.
export const MATH_LEVELS = {
  nursery: { ops: ['add'], visual: true, blurb: 'Add with pictures, up to 5' },
  kg: { ops: ['add', 'sub'], visual: true, blurb: 'Add and take away, up to 10' },
  c1: { ops: ['add', 'sub', 'mul'], blurb: 'Up to 20, tables of 2, 5 and 10' },
  c2: { ops: ['add', 'sub', 'mul', 'div'], blurb: 'Up to 100, tables 2–10, simple division' },
  c3: { ops: ['add', 'sub', 'mul', 'div'], blurb: '3-digit add/subtract, 2-digit × 1-digit, division' },
};

const ri = (lo, hi, rng) => lo + Math.floor(rng() * (hi - lo + 1));
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

// Each generator returns [a, b]. Answers are always whole numbers >= 1.
const GEN = {
  nursery: {
    add: (r) => { const a = ri(1, 4, r); return [a, ri(1, 5 - a, r)]; },
  },
  kg: {
    add: (r) => { const a = ri(1, 9, r); return [a, ri(1, 10 - a, r)]; },
    sub: (r) => { const a = ri(2, 10, r); return [a, ri(1, a - 1, r)]; },
  },
  c1: {
    add: (r) => { const a = ri(1, 19, r); return [a, ri(1, 20 - a, r)]; },
    sub: (r) => { const a = ri(2, 20, r); return [a, ri(1, a - 1, r)]; },
    mul: (r) => [pick([2, 5, 10], r), ri(1, 10, r)],
  },
  c2: {
    add: (r) => { const a = ri(11, 90, r); return [a, ri(10, 100 - a, r)]; },
    sub: (r) => { const a = ri(20, 99, r); return [a, ri(10, a - 1, r)]; },
    mul: (r) => [ri(2, 10, r), ri(2, 10, r)],
    div: (r) => { const d = ri(2, 10, r); return [d * ri(2, 10, r), d]; },
  },
  c3: {
    add: (r) => { const a = ri(100, 899, r); return [a, ri(100, 999 - a, r)]; },
    sub: (r) => { const a = ri(200, 999, r); return [a, ri(100, a - 1, r)]; },
    mul: (r) => [ri(11, 99, r), ri(2, 9, r)],
    div: (r) => { const d = ri(2, 9, r); return [d * ri(5, 60, r), d]; },
  },
};

const solve = (op, a, b) => ({ add: a + b, sub: a - b, mul: a * b, div: a / b })[op];

export function makeQuestion(level, op, rng = Math.random) {
  const gen = GEN[level]?.[op];
  if (!gen) throw new Error(`No ${op} questions for ${level}`);
  const [a, b] = gen(rng);
  const o = OPS[op];
  return {
    level, op, a, b,
    answer: solve(op, a, b),
    text: `${a} ${o.sym} ${b}`,
    en: `${enWord(a)} ${o.en} ${enWord(b)}`,
    hi: `${hiWord(a)} ${o.hi} ${hiWord(b)}`,
  };
}

/** Exam paper: `n` distinct questions, operations rotated evenly. */
export function examQuestions(level, n = 10, rng = Math.random) {
  const ops = MATH_LEVELS[level].ops;
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < n && i < n * 50; i++) {
    const q = makeQuestion(level, ops[out.length % ops.length], rng);
    if (seen.has(q.text)) continue;
    seen.add(q.text);
    out.push(q);
  }
  // Rotation keeps the mix even; shuffle so the order isn't predictable.
  return out.sort(() => rng() - 0.5);
}
