// Tiny progress store (stars earned in games). localStorage can be unavailable, so every access is guarded.

const KEY = 'aa.stars';

export function getStars() {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}

export function addStar(n = 1) {
  const next = getStars() + n;
  try {
    localStorage.setItem(KEY, String(next));
  } catch {
    /* ignore */
  }
  return next;
}

/** Best exam score (out of 10) per class and tier ('easy' | 'medium' | 'hard' | 'mix'). */
export function getBest(level, diff) {
  try {
    const v = localStorage.getItem(`aa.best.${level}.${diff}`);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

/** Saves `score` if it beats the previous best; returns true if it did. */
export function setBest(level, diff, score) {
  const prev = getBest(level, diff);
  if (prev !== null && prev >= score) return false;
  try {
    localStorage.setItem(`aa.best.${level}.${diff}`, String(score));
  } catch {
    /* ignore */
  }
  return true;
}

/** Lesson stars (0–3). setLesson keeps the best and returns how many NEW stars were earned. */
export function getLesson(id) {
  try {
    return Number(localStorage.getItem(`aa.lesson.${id}`)) || 0;
  } catch {
    return 0;
  }
}

export function setLesson(id, stars) {
  const prev = getLesson(id);
  if (stars <= prev) return 0;
  try {
    localStorage.setItem(`aa.lesson.${id}`, String(stars));
  } catch {
    /* ignore */
  }
  return stars - prev;
}
