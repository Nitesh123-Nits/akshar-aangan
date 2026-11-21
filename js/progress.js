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
