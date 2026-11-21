// Tiny progress store (stars earned in games). localStorage can be unavailable, so every access is guarded.

const KEY = 'aa.stars';

export function getStars() {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}

export function addStar() {
  const next = getStars() + 1;
  try {
    localStorage.setItem(KEY, String(next));
  } catch {
    /* ignore */
  }
  return next;
}

/** Best exam score (out of 10) per level. Returns true if `score` is a new best. */
export function getBest(level) {
  try {
    const v = localStorage.getItem(`aa.best.${level}`);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

export function setBest(level, score) {
  const prev = getBest(level);
  if (prev !== null && prev >= score) return false;
  try {
    localStorage.setItem(`aa.best.${level}`, String(score));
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
