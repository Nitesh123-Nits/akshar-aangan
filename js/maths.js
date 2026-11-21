// Maths question generators (pure, no DOM) for Nursery – Class 3, in three difficulty tiers.
import { enWord, hiWord } from './numbers.js';

export const OPS = {
  add: { sym: '+', en: 'plus', hi: 'जमा', name: 'Addition', hiName: 'जोड़', emoji: '➕' },
  sub: { sym: '−', en: 'minus', hi: 'घटा', name: 'Subtraction', hiName: 'घटाव', emoji: '➖' },
  mul: { sym: '×', en: 'times', hi: 'गुणा', name: 'Multiplication', hiName: 'गुणा', emoji: '✖️' },
  div: { sym: '÷', en: 'divided by', hi: 'भाग', name: 'Division', hiName: 'भाग', emoji: '➗' },
};

/** `weight` = stars earned per correct answer. */
export const DIFFS = {
  easy: { label: 'Easy', hi: 'आसान', emoji: '🟢', weight: 1 },
  medium: { label: 'Medium', hi: 'मध्यम', emoji: '🟡', weight: 2 },
  hard: { label: 'Hard', hi: 'कठिन', emoji: '🔴', weight: 3 },
};
export const DIFF_ORDER = ['easy', 'medium', 'hard'];

// Which operations each class gets. `visual` = show pictures to count (when there are few enough).
export const MATH_LEVELS = {
  nursery: { ops: ['add'], visual: true },
  kg: { ops: ['add', 'sub'], visual: true },
  c1: { ops: ['add', 'sub', 'mul'] },
  c2: { ops: ['add', 'sub', 'mul', 'div'] },
  c3: { ops: ['add', 'sub', 'mul', 'div'] },
};

/** Plain-language description of each tier, shown on the level page. */
export const TIER_NOTES = {
  nursery: { easy: 'Add up to 5', medium: 'Add up to 7', hard: 'Add up to 10' },
  kg: { easy: 'Up to 10', medium: 'Up to 15', hard: 'Up to 20' },
  c1: { easy: 'Up to 20; tables 2, 5, 10', medium: 'Up to 50; tables 2–5', hard: 'Up to 99; tables 2–10' },
  c2: {
    easy: '2-digit add/subtract; tables 2–10; easy division',
    medium: '3-digit add/subtract; 2-digit × 1-digit; division up to 270',
    hard: '4-digit add/subtract; 3-digit × 1-digit; division up to 1,000',
  },
  c3: {
    easy: '3-digit add/subtract; 2-digit × 1-digit; division',
    medium: '4-digit add/subtract; 3-digit × 1-digit; bigger division',
    hard: '5-digit add/subtract; 2-digit × 2-digit; 2-digit divisors',
  },
};

const ri = (lo, hi, r) => lo + Math.floor(r() * (hi - lo + 1));
const pick = (arr, r) => arr[Math.floor(r() * arr.length)];
const divisible = (dMin, dMax, qMin, qMax) => (r) => { const d = ri(dMin, dMax, r); return [d * ri(qMin, qMax, r), d]; };

// GEN[level][op][tier](rng) -> [a, b]. Every answer is a whole number from 1 to 99,999.
const GEN = {
  nursery: {
    add: {
      easy: (r) => { const a = ri(1, 4, r); return [a, ri(1, 5 - a, r)]; },
      medium: (r) => { const a = ri(1, 6, r); return [a, ri(Math.max(1, 6 - a), 7 - a, r)]; },
      hard: (r) => { const a = ri(2, 8, r); return [a, ri(Math.max(1, 8 - a), 10 - a, r)]; },
    },
  },
  kg: {
    add: {
      easy: (r) => { const a = ri(1, 9, r); return [a, ri(1, 10 - a, r)]; },
      medium: (r) => { const a = ri(2, 9, r); return [a, ri(Math.max(2, 11 - a), Math.min(9, 15 - a), r)]; },
      hard: (r) => { const a = ri(8, 12, r); return [a, ri(Math.max(5, 16 - a), Math.min(12, 20 - a), r)]; },
    },
    sub: {
      easy: (r) => { const a = ri(2, 10, r); return [a, ri(1, a - 1, r)]; },
      medium: (r) => { const a = ri(11, 15, r); return [a, ri(2, a - 1, r)]; },
      hard: (r) => { const a = ri(16, 20, r); return [a, ri(3, a - 2, r)]; },
    },
  },
  c1: {
    add: {
      easy: (r) => { const a = ri(1, 19, r); return [a, ri(1, 20 - a, r)]; },
      medium: (r) => { const a = ri(10, 40, r); return [a, ri(5, 50 - a, r)]; },
      hard: (r) => { const a = ri(20, 79, r); return [a, ri(10, 99 - a, r)]; },
    },
    sub: {
      easy: (r) => { const a = ri(2, 20, r); return [a, ri(1, a - 1, r)]; },
      medium: (r) => { const a = ri(21, 50, r); return [a, ri(5, a - 1, r)]; },
      hard: (r) => { const a = ri(51, 99, r); return [a, ri(10, a - 1, r)]; },
    },
    mul: {
      easy: (r) => [pick([2, 5, 10], r), ri(1, 10, r)],
      medium: (r) => [pick([2, 3, 4, 5], r), ri(2, 10, r)],
      hard: (r) => [ri(2, 10, r), ri(2, 10, r)],
    },
  },
  c2: {
    add: {
      easy: (r) => { const a = ri(11, 90, r); return [a, ri(10, 100 - a, r)]; },
      medium: (r) => { const a = ri(100, 899, r); return [a, ri(10, 999 - a, r)]; },
      hard: (r) => { const a = ri(1000, 8999, r); return [a, ri(100, 9999 - a, r)]; },
    },
    sub: {
      easy: (r) => { const a = ri(20, 99, r); return [a, ri(10, a - 1, r)]; },
      medium: (r) => { const a = ri(200, 999, r); return [a, ri(50, a - 1, r)]; },
      hard: (r) => { const a = ri(2000, 9999, r); return [a, ri(500, a - 1, r)]; },
    },
    mul: {
      easy: (r) => [ri(2, 10, r), ri(2, 10, r)],
      medium: (r) => [ri(11, 60, r), ri(2, 9, r)],
      hard: (r) => [ri(101, 400, r), ri(2, 9, r)],
    },
    div: {
      easy: divisible(2, 10, 2, 10),
      medium: divisible(2, 9, 10, 30),
      hard: divisible(2, 9, 30, 120),
    },
  },
  c3: {
    add: {
      easy: (r) => { const a = ri(100, 899, r); return [a, ri(100, 999 - a, r)]; },
      medium: (r) => { const a = ri(1000, 8999, r); return [a, ri(100, 9999 - a, r)]; },
      hard: (r) => { const a = ri(10000, 89999, r); return [a, ri(1000, 99999 - a, r)]; },
    },
    sub: {
      easy: (r) => { const a = ri(200, 999, r); return [a, ri(100, a - 1, r)]; },
      medium: (r) => { const a = ri(2000, 9999, r); return [a, ri(500, a - 1, r)]; },
      hard: (r) => { const a = ri(20000, 99999, r); return [a, ri(1000, a - 1, r)]; },
    },
    mul: {
      easy: (r) => [ri(11, 99, r), ri(2, 9, r)],
      medium: (r) => [ri(100, 999, r), ri(2, 9, r)],
      hard: (r) => [ri(12, 99, r), ri(12, 99, r)],
    },
    div: {
      easy: divisible(2, 9, 5, 60),
      medium: divisible(2, 9, 50, 150),
      hard: divisible(11, 25, 11, 60),
    },
  },
};

const solve = (op, a, b) => ({ add: a + b, sub: a - b, mul: a * b, div: a / b })[op];
/** 12345 -> "12,345" (Indian grouping is identical up to 99,999). */
export const fmt = (n) => n.toLocaleString('en-IN');

export function makeQuestion(level, op, diff = 'easy', rng = Math.random) {
  const gen = GEN[level]?.[op]?.[diff];
  if (!gen) throw new Error(`No ${diff} ${op} questions for ${level}`);
  const [a, b] = gen(rng);
  const o = OPS[op];
  const cfg = MATH_LEVELS[level];
  // Pictures only when there are few enough objects to count comfortably.
  const objects = op === 'add' ? a + b : a;
  return {
    level, op, diff, a, b,
    answer: solve(op, a, b),
    text: `${fmt(a)} ${o.sym} ${fmt(b)}`,
    en: `${enWord(a)} ${o.en} ${enWord(b)}`,
    hi: `${hiWord(a)} ${o.hi} ${hiWord(b)}`,
    visual: !!cfg.visual && objects <= 12,
  };
}

/**
 * Exam paper of `n` distinct questions.
 * diff 'easy' | 'medium' | 'hard': one tier, operations rotated, shuffled.
 * diff 'mix': progressive paper, 30% easy then 40% medium then 30% hard, in that order.
 */
export function examQuestions(level, diff = 'mix', n = 10, rng = Math.random) {
  const ops = MATH_LEVELS[level].ops;
  const seen = new Set();
  const make = (count, tier) => {
    const out = [];
    for (let i = 0; out.length < count && i < count * 60; i++) {
      const q = makeQuestion(level, ops[out.length % ops.length], tier, rng);
      if (seen.has(q.text)) continue;
      seen.add(q.text);
      out.push(q);
    }
    return out;
  };
  if (diff === 'mix') {
    const easy = Math.round(n * 0.3);
    const hard = Math.round(n * 0.3);
    const med = n - easy - hard;
    return [...make(easy, 'easy'), ...make(med, 'medium'), ...make(hard, 'hard')];
  }
  return make(n, diff).sort(() => rng() - 0.5);
}
