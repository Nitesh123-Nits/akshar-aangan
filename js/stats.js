// Persistent scoreboard: answers, streaks, exam history, daily streak, badges and ranks.
// Everything is stored on the device (localStorage). Reads and writes are guarded.
import { LESSONS } from './lessons.js';
import { getLesson } from './progress.js';

const KEY = 'aa.stats';
const blank = () => ({ correct: 0, attempted: 0, bestStreak: 0, days: [], exams: [], badges: {}, dailyDone: [] });

function load() {
  try {
    return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return blank();
  }
}
function save(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

const pad = (n) => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function touchDay(s) {
  const t = dayKey();
  if (!s.days.includes(t)) s.days = [...s.days, t].slice(-90);
}

/** Consecutive days of activity, ending today (or yesterday, if today hasn't started yet). */
export function streakDays(s = load()) {
  const have = new Set(s.days);
  const d = new Date();
  if (!have.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (have.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const RANKS = [
  { min: 0, icon: '🐣', en: 'Little Chick', hi: 'नन्हा चूज़ा' },
  { min: 25, icon: '🧭', en: 'Explorer', hi: 'खोजी' },
  { min: 100, icon: '🌟', en: 'Rising Star', hi: 'उभरता सितारा' },
  { min: 250, icon: '🧙', en: 'Maths Wizard', hi: 'गणित जादूगर' },
  { min: 500, icon: '🏆', en: 'Champion', hi: 'चैंपियन' },
  { min: 1000, icon: '👑', en: 'Legend', hi: 'महारथी' },
];

export function rankFor(stars) {
  let i = 0;
  RANKS.forEach((r, k) => { if (stars >= r.min) i = k; });
  const rank = RANKS[i];
  const next = RANKS[i + 1] || null;
  const pct = next ? Math.round(((stars - rank.min) / (next.min - rank.min)) * 100) : 100;
  return { rank, next, pct };
}

const lessonsDone = () => LESSONS.filter((l) => getLesson(l.id) > 0).length;
const classComplete = () => ['nursery', 'kg', 'c1', 'c2', 'c3'].some((lv) => {
  const mine = LESSONS.filter((l) => l.level === lv);
  return mine.length > 0 && mine.every((l) => getLesson(l.id) === 3);
});

export const BADGES = [
  { id: 'first', icon: '🌱', en: 'First Right Answer', hi: 'पहला सही जवाब', test: (s) => s.correct >= 1 },
  { id: 'streak5', icon: '🔥', en: '5 Right in a Row', hi: 'लगातार 5 सही', test: (s) => s.bestStreak >= 5 },
  { id: 'streak10', icon: '⚡', en: '10 Right in a Row', hi: 'लगातार 10 सही', test: (s) => s.bestStreak >= 10 },
  { id: 'c50', icon: '🎯', en: '50 Right Answers', hi: '50 सही जवाब', test: (s) => s.correct >= 50 },
  { id: 'c200', icon: '🚀', en: '200 Right Answers', hi: '200 सही जवाब', test: (s) => s.correct >= 200 },
  { id: 'perfect', icon: '🏆', en: 'Perfect Exam', hi: 'पूरे नंबर', test: (s) => s.exams.some((e) => e.score === (e.total || 10)) },
  { id: 'hard7', icon: '🔴', en: 'Hard Hero', hi: 'कठिन में शाबाश', test: (s) => s.exams.some((e) => e.diff === 'hard' && e.score >= 7) },
  { id: 'mix8', icon: '🧗', en: 'Mixed Master', hi: 'मिक्स मास्टर', test: (s) => s.exams.some((e) => e.diff === 'mix' && e.score >= 8) },
  { id: 'day3', icon: '📅', en: '3 Days in a Row', hi: 'लगातार 3 दिन', test: (s) => streakDays(s) >= 3 },
  { id: 'day7', icon: '🗓️', en: '7 Days in a Row', hi: 'लगातार 7 दिन', test: (s) => streakDays(s) >= 7 },
  { id: 'daily1', icon: '☀️', en: 'First Daily Challenge', hi: 'पहली दैनिक चुनौती', test: (s) => s.dailyDone.length >= 1 },
  { id: 'daily7', icon: '🌞', en: '7 Daily Challenges', hi: '7 दैनिक चुनौतियाँ', test: (s) => s.dailyDone.length >= 7 },
  { id: 'lessons5', icon: '📖', en: '5 Lessons Done', hi: '5 पाठ पूरे', test: () => lessonsDone() >= 5 },
  { id: 'classdone', icon: '🥇', en: 'Class Complete', hi: 'कक्षा पूरी', test: () => classComplete() },
];

/** Awards any newly earned badges; returns them so the UI can celebrate. */
function awardNew(s) {
  const fresh = BADGES.filter((b) => !s.badges[b.id] && b.test(s));
  fresh.forEach((b) => { s.badges[b.id] = dayKey(); });
  return fresh;
}

/** Call after every practice answer. `streak` = the child's current run of right answers. */
export function recordAnswer(correct, streak) {
  const s = load();
  s.attempted++;
  if (correct) s.correct++;
  s.bestStreak = Math.max(s.bestStreak, streak);
  touchDay(s);
  const fresh = awardNew(s);
  save(s);
  return fresh;
}

/** Marks today as an active day (lessons). */
export function recordActivity() {
  const s = load();
  touchDay(s);
  const fresh = awardNew(s);
  save(s);
  return fresh;
}

/** entry: { level, diff, score, pts, secs, total? } — total defaults to 10 questions. */
export function recordExam(entry) {
  const s = load();
  s.exams = [{ ...entry, d: dayKey() }, ...s.exams].slice(0, 30);
  s.attempted += entry.total || 10;
  s.correct += entry.score;
  touchDay(s);
  const fresh = awardNew(s);
  save(s);
  return fresh;
}

/** A finished Daily Challenge (`key` = "<date>:<level>", counted once). */
export function recordDaily(key) {
  const s = load();
  if (!s.dailyDone.includes(key)) s.dailyDone = [...s.dailyDone, key].slice(-400);
  touchDay(s);
  const fresh = awardNew(s);
  save(s);
  return fresh;
}

export const getStats = () => load();
export const lessonsDoneCount = lessonsDone;
