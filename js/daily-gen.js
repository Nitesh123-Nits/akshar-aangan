// Daily and weekly maths content: story sums, missing numbers, patterns, place value, money, time,
// measurement and "number of the day", in English and Hindi, for Nursery – Class 3.
//
// Pure module (no DOM, no fetch) so it runs in two places:
//   1. scripts/refresh-content.mjs (GitHub Action) writes content/daily/*.json and content/weekly/*.json.
//   2. The browser, as a fallback when today's file has not been published yet or the device is offline.
// Everything is seeded by the date, so both produce the same paper for the same day.
//
// Every question carries `expr`, a plain arithmetic expression for its answer. The validator re-evaluates it,
// so a template bug can never publish a wrong answer.

import { makeQuestion, MATH_LEVELS, fmt } from './maths.js';
import { enWord, hiWord } from './numbers.js';

export const LEVEL_IDS = ['nursery', 'kg', 'c1', 'c2', 'c3'];
export const DAILY_COUNT = 10;
export const WEEKLY_COUNT = 15;
export const GEN_VERSION = 1;

/* ---------- seeded random ---------- */
function hash(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return (h >>> 0) || 1;
}
export function rngFor(seed) {
  let a = hash(String(seed));
  return () => { // mulberry32
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ri = (lo, hi, r) => lo + Math.floor(r() * (hi - lo + 1));
const pick = (arr, r) => arr[Math.floor(r() * arr.length)];

/* ---------- dates (India time, because that is where the children are) ---------- */
export function istDate(d = new Date()) {
  const ist = new Date(d.getTime() + (330 + d.getTimezoneOffset()) * 60000);
  return ymd(ist);
}
const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return ymd(new Date(y, m - 1, d + n));
}
/** ISO week id, e.g. "2026-W49". */
export function isoWeek(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t - y0) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${pad(w)}`;
}

/* ---------- word banks ---------- */
const NAMES = [
  ['Aarav', 'आरव'], ['Diya', 'दीया'], ['Kabir', 'कबीर'], ['Meera', 'मीरा'], ['Rohan', 'रोहन'], ['Anaya', 'अनाया'],
  ['Ishaan', 'ईशान'], ['Saanvi', 'सान्वी'], ['Arjun', 'अर्जुन'], ['Pari', 'परी'], ['Vivaan', 'विवान'], ['Riya', 'रिया'],
  ['Kiaan', 'कियान'], ['Tara', 'तारा'], ['Advik', 'अद्विक'], ['Myra', 'मायरा'], ['Dev', 'देव'], ['Zoya', 'ज़ोया'],
];
// [emoji, en plural, en singular, hi plural, gender (m/f)]
const THINGS = [
  ['🍎', 'apples', 'apple', 'सेब', 'm'], ['🥭', 'mangoes', 'mango', 'आम', 'm'], ['🎈', 'balloons', 'balloon', 'गुब्बारे', 'm'],
  ['🍌', 'bananas', 'banana', 'केले', 'm'], ['🌸', 'flowers', 'flower', 'फूल', 'm'], ['🔵', 'marbles', 'marble', 'कंचे', 'm'],
  ['🟡', 'laddoos', 'laddoo', 'लड्डू', 'm'], ['✏️', 'pencils', 'pencil', 'पेंसिलें', 'f'], ['📚', 'books', 'book', 'किताबें', 'f'],
  ['🍬', 'toffees', 'toffee', 'टॉफ़ियाँ', 'f'], ['⚽', 'balls', 'ball', 'गेंदें', 'f'], ['🖍️', 'crayons', 'crayon', 'क्रेयॉन', 'm'],
  ['🍪', 'biscuits', 'biscuit', 'बिस्कुट', 'm'], ['🐟', 'fish', 'fish', 'मछलियाँ', 'f'], ['⭐', 'stickers', 'sticker', 'स्टिकर', 'm'],
];
// [emoji, en singular, en plural, hi singular, hi oblique plural]
const ITEMS = [
  ['🪁', 'kite', 'kites', 'पतंग', 'पतंगों'], ['📘', 'notebook', 'notebooks', 'कॉपी', 'कॉपियों'], ['🧢', 'cap', 'caps', 'टोपी', 'टोपियों'],
  ['🧸', 'teddy bear', 'teddy bears', 'टेडी बियर', 'टेडी बियरों'], ['🍦', 'ice cream', 'ice creams', 'आइसक्रीम', 'आइसक्रीमों'],
  ['🎒', 'school bag', 'school bags', 'बस्ता', 'बस्तों'], ['🧃', 'juice box', 'juice boxes', 'जूस', 'जूसों'], ['⚽', 'football', 'footballs', 'फ़ुटबॉल', 'फ़ुटबॉलों'],
];
// [emoji, en plural, hi oblique plural, legs or wheels, 'legs' | 'wheels']
const COUNTERS = [
  ['🐄', 'cows', 'गायों', 4, 'legs'], ['🐕', 'dogs', 'कुत्तों', 4, 'legs'], ['🐓', 'hens', 'मुर्गियों', 2, 'legs'],
  ['🦆', 'ducks', 'बत्तखों', 2, 'legs'], ['🐜', 'ants', 'चींटियों', 6, 'legs'], ['🕷️', 'spiders', 'मकड़ियों', 8, 'legs'],
  ['🐎', 'horses', 'घोड़ों', 4, 'legs'], ['🚗', 'cars', 'कारों', 4, 'wheels'], ['🚲', 'bicycles', 'साइकिलों', 2, 'wheels'],
  ['🛺', 'autos', 'ऑटो', 3, 'wheels'],
];
const v = (g, m, f) => (g === 'f' ? f : m); // Hindi verb agreement with the object's gender
const K = (g) => v(g, 'कितने', 'कितनी');
// Big numbers need believable things: a shop's bricks, not a child's 62,107 balls.
const BIG = [
  ['🧱', 'bricks', 'brick', 'ईंटें', 'f'], ['🪴', 'plants', 'plant', 'पौधे', 'm'], ['🎟️', 'tickets', 'ticket', 'टिकट', 'm'],
  ['📚', 'books', 'book', 'किताबें', 'f'], ['🌱', 'seeds', 'seed', 'बीज', 'm'], ['📒', 'notebooks', 'notebook', 'कॉपियाँ', 'f'],
  ['🥚', 'eggs', 'egg', 'अंडे', 'm'], ['🧃', 'juice packs', 'juice pack', 'जूस के पैकेट', 'm'],
];
const PLACES = [['A shop', 'एक दुकान'], ['A big store', 'एक बड़े स्टोर'], ['A market stall', 'बाज़ार की एक दुकान'], ['A wholesale shop', 'एक थोक की दुकान']];
const thingFor = (n, r) => pick(n >= 1000 ? BIG : THINGS, r);

/* ---------- per-class number ranges for the non-arithmetic templates ---------- */
const TIERS = ['easy', 'medium', 'hard'];
const MAXN = { nursery: [5, 10, 20], kg: [20, 50, 100], c1: [50, 100, 199], c2: [200, 600, 999], c3: [999, 9999, 99999] };
const maxN = (lv, tier) => MAXN[lv][TIERS.indexOf(tier)];

/* ---------- templates: (r, lv, tier) -> question fields ---------- */
const ab = (lv, op, tier, r) => { const q = makeQuestion(lv, op, tier, r); return [q.a, q.b]; };
const person = (r, not) => { let p; do { p = pick(NAMES, r); } while (not && p[0] === not[0]); return p; };

const T = {
  count(r, lv, tier) {
    const n = ri(tier === 'easy' ? 2 : 4, lv === 'nursery' ? [5, 8, 10][TIERS.indexOf(tier)] : [8, 14, 20][TIERS.indexOf(tier)], r);
    const [e, en, , hi, g] = pick(THINGS, r);
    return { kind: 'count', topic: 'count', art: e, en: `Count them! How many ${en} are there?`, hi: `गिनो! ${K(g)} ${hi} हैं?`,
      count: { emoji: e, n }, expr: `${n}` };
  },
  addStory(r, lv, tier) {
    const [a, b] = ab(lv, 'add', tier, r);
    const [e, en, , hi, g] = thingFor(a, r);
    const pic = a + b <= 12 ? { op: 'add', a, b, emoji: e } : undefined;
    const base = { kind: 'story', topic: 'add', art: e, pic, expr: `${a} + ${b}` };
    if (a >= 1000) {
      const [P, Ph] = pick(PLACES, r);
      return { ...base, en: `${P} has ${fmt(a)} ${en}. ${fmt(b)} more ${en} arrive. How many ${en} are there now?`,
        hi: `${Ph} में ${fmt(a)} ${hi} हैं। ${fmt(b)} ${hi} और ${v(g, 'आए', 'आईं')}। अब कुल ${K(g)} ${hi} हैं?` };
    }
    const [A, Ah] = person(r);
    return { ...base, ...pick([
      { en: `${A} has ${fmt(a)} ${en}. ${A} gets ${fmt(b)} more. How many ${en} does ${A} have now?`,
        hi: `${Ah} के पास ${fmt(a)} ${hi} हैं। ${fmt(b)} और ${v(g, 'मिले', 'मिलीं')}। अब ${Ah} के पास ${K(g)} ${hi} हैं?` },
      { en: `There are ${fmt(a)} ${en} in one basket and ${fmt(b)} ${en} in another. How many ${en} are there in all?`,
        hi: `एक टोकरी में ${fmt(a)} ${hi} हैं और दूसरी में ${fmt(b)}। कुल ${K(g)} ${hi} हैं?` },
    ], r) };
  },
  subStory(r, lv, tier) {
    const [a, b] = ab(lv, 'sub', tier, r);
    const [e, en, , hi, g] = thingFor(a, r);
    const pic = a <= 12 ? { op: 'sub', a, b, emoji: e } : undefined;
    const base = { kind: 'story', topic: 'sub', art: e, pic, expr: `${a} - ${b}` };
    if (a >= 1000) {
      const [P, Ph] = pick(PLACES, r);
      return { ...base, en: `${P} had ${fmt(a)} ${en} and sold ${fmt(b)}. How many ${en} are left?`,
        hi: `${Ph} में ${fmt(a)} ${hi} ${v(g, 'थे', 'थीं')}। ${fmt(b)} बिक ${v(g, 'गए', 'गईं')}। अब ${K(g)} ${hi} ${v(g, 'बचे', 'बचीं')}?` };
    }
    const [A, Ah] = person(r);
    const [B, Bh] = person(r, [A]);
    return { ...base, ...pick([
      { en: `${A} had ${fmt(a)} ${en} and gave ${fmt(b)} to ${B}. How many ${en} are left?`,
        hi: `${Ah} के पास ${fmt(a)} ${hi} ${v(g, 'थे', 'थीं')}। ${fmt(b)} ${Bh} को दे ${v(g, 'दिए', 'दीं')}। अब ${K(g)} ${hi} ${v(g, 'बचे', 'बचीं')}?` },
      { en: `${A} has ${fmt(a)} ${en}. ${B} has ${fmt(b)} ${en}. How many more ${en} does ${A} have?`,
        hi: `${Ah} के पास ${fmt(a)} ${hi} हैं और ${Bh} के पास ${fmt(b)}। ${Ah} के पास ${K(g)} ज़्यादा ${hi} हैं?` },
    ], r) };
  },
  mulStory(r, lv, tier) {
    const [a, b] = ab(lv, 'mul', tier, r);
    const [e, en, , hi, g] = thingFor(a * b, r);
    return { kind: 'story', topic: 'mul', art: e, expr: `${a} * ${b}`, ...pick([
      { en: `There are ${fmt(a)} boxes. Each box has ${fmt(b)} ${en}. How many ${en} are there in all?`,
        hi: `${fmt(a)} डिब्बे हैं। हर डिब्बे में ${fmt(b)} ${hi} हैं। कुल ${K(g)} ${hi} हैं?` },
      { en: `A teacher makes ${fmt(a)} rows with ${fmt(b)} ${en} in each row. How many ${en} is that?`,
        hi: `टीचर ने ${fmt(a)} लाइनें बनाईं, हर लाइन में ${fmt(b)} ${hi}। कुल ${K(g)} ${hi} ${v(g, 'हुए', 'हुईं')}?` },
    ], r) };
  },
  divStory(r, lv, tier) {
    const [a, b] = ab(lv, 'div', tier, r);
    const [e, en, , hi, g] = thingFor(a, r);
    return { kind: 'story', topic: 'div', art: e, expr: `${a} / ${b}`, ...pick([
      { en: `${fmt(a)} ${en} are shared equally among ${fmt(b)} children. How many ${en} does each child get?`,
        hi: `${fmt(a)} ${hi} ${fmt(b)} बच्चों में बराबर ${v(g, 'बाँटे गए', 'बाँटी गईं')}। हर बच्चे को ${K(g)} ${v(g, 'मिले', 'मिलीं')}?` },
      { en: `${fmt(a)} ${en} are packed with ${fmt(b)} in each bag. How many bags are needed?`,
        hi: `${fmt(a)} ${hi} हैं। एक थैले में ${fmt(b)} ${v(g, 'आते', 'आती')} हैं। कितने थैले चाहिए?` },
    ], r) };
  },
  twoStep(r, lv, tier) { // Class 3: get some, give some
    const a = ri(...(tier === 'hard' ? [2000, 8000] : [200, 800]), r);
    const b = ri(...(tier === 'hard' ? [500, 1500] : [50, 150]), r);
    const c = ri(...(tier === 'hard' ? [300, 1800] : [20, 200]), r);
    const [e, en, , hi, g] = thingFor(a, r);
    const [P, Ph] = pick(PLACES, r);
    return { kind: 'story', topic: 'mixed', art: e, expr: `${a} + ${b} - ${c}`,
      en: `${P} had ${fmt(a)} ${en}. ${fmt(b)} more arrived, then ${fmt(c)} were sold. How many ${en} are there now?`,
      hi: `${Ph} में ${fmt(a)} ${hi} ${v(g, 'थे', 'थीं')}। ${fmt(b)} और ${v(g, 'आए', 'आईं')}, फिर ${fmt(c)} बिक ${v(g, 'गए', 'गईं')}। अब ${K(g)} ${hi} हैं?` };
  },
  missing(r, lv, tier) {
    const ops = MATH_LEVELS[lv].ops;
    const op = pick(ops, r);
    const [a, b] = ab(lv, op, tier, r);
    const c = { add: a + b, sub: a - b, mul: a * b, div: a / b }[op];
    const left = r() < 0.5; // which side is hidden
    const sym = { add: '+', sub: '−', mul: '×', div: '÷' }[op];
    const show = left ? `□ ${sym} ${fmt(b)} = ${fmt(c)}` : `${fmt(a)} ${sym} □ = ${fmt(c)}`;
    return { kind: 'missing', topic: op, art: '🧩', show, expr: left ? `${a}` : `${b}`,
      en: 'Which number goes in the box?', hi: 'डिब्बे में कौन-सी संख्या आएगी?' };
  },
  pattern(r, lv, tier) {
    const big = maxN(lv, tier);
    const steps = { nursery: [1, 1, 2], kg: [1, 2, 5], c1: [2, 5, 10], c2: [5, 10, 25], c3: [25, 50, 100] }[lv];
    const step = lv === 'c3' && tier === 'hard' ? pick([100, 250, 500, 1000], r) : steps[TIERS.indexOf(tier)];
    const down = lv !== 'nursery' && lv !== 'kg' && r() < 0.35;
    const span = step * 4;
    const start = down ? ri(span + 1, Math.max(span + 1, big), r) : ri(1, Math.max(1, big - span), r);
    const seq = [0, 1, 2, 3].map((k) => start + (down ? -k : k) * step);
    const next = start + (down ? -4 : 4) * step;
    return { kind: 'pattern', topic: 'pattern', art: '🔢', show: `${seq.map(fmt).join(', ')}, ?`,
      expr: down ? `${start} - 4 * ${step}` : `${start} + 4 * ${step}`,
      en: 'What number comes next in the pattern?', hi: 'पैटर्न में आगे कौन-सी संख्या आएगी?', _check: next };
  },
  order(r, lv, tier) {
    const big = maxN(lv, tier);
    const n = ri(2, Math.max(3, big - 2), r);
    return { kind: 'order', topic: 'order', art: '🚂', ...pick([
      { expr: `${n} + 1`, en: `What number comes just after ${fmt(n)}?`, hi: `${fmt(n)} के ठीक बाद कौन-सी संख्या आती है?`, show: `${fmt(n)}, ?` },
      { expr: `${n} - 1`, en: `What number comes just before ${fmt(n)}?`, hi: `${fmt(n)} से ठीक पहले कौन-सी संख्या आती है?`, show: `?, ${fmt(n)}` },
      { expr: `${n}`, en: `Which number comes between ${fmt(n - 1)} and ${fmt(n + 1)}?`, hi: `${fmt(n - 1)} और ${fmt(n + 1)} के बीच कौन-सी संख्या आती है?`, show: `${fmt(n - 1)}, ?, ${fmt(n + 1)}` },
    ], r) };
  },
  place(r, lv, tier) {
    const digits = { c1: [2, 2, 2], c2: [2, 3, 3], c3: [3, 4, 5] }[lv][TIERS.indexOf(tier)];
    const ds = Array.from({ length: digits }, (_, i) => ri(1, 9, r)); // no zeros, to keep it friendly
    const n = Number(ds.join(''));
    const places = [['ones', 'इकाई', 1], ['tens', 'दहाई', 10], ['hundreds', 'सैकड़ा', 100], ['thousands', 'हज़ार', 1000], ['ten thousands', 'दस हज़ार', 10000]].slice(0, digits);
    const [pen, phi, pv] = places[digits === 2 ? ri(0, 1, r) : ri(1, digits - 1, r)];
    return { kind: 'place', topic: 'place', art: '🏠', show: fmt(n), expr: `(${n} % ${pv * 10} - ${n} % ${pv}) / ${pv}`,
      en: `Which digit is in the ${pen} place?`, hi: `${phi} के स्थान पर कौन-सा अंक है?` };
  },
  double(r, lv, tier) {
    const big = Math.floor(maxN(lv, tier) / 2);
    if (r() < 0.5) {
      const n = ri(2, Math.max(3, big), r);
      return { kind: 'double', topic: 'mul', art: '👯', expr: `2 * ${n}`, en: `What is double ${fmt(n)}?`, hi: `${fmt(n)} का दुगना कितना होता है?` };
    }
    const n = 2 * ri(2, Math.max(3, big), r);
    return { kind: 'double', topic: 'div', art: '🍕', expr: `${n} / 2`, en: `What is half of ${fmt(n)}?`, hi: `${fmt(n)} का आधा कितना होता है?` };
  },
  legs(r, lv, tier) {
    const [e, en, hiObl, k, what] = pick(COUNTERS, r);
    const n = ri([2, 4, 6][TIERS.indexOf(tier)], [5, 9, lv === 'c3' ? 25 : 12][TIERS.indexOf(tier)], r);
    return { kind: 'story', topic: 'mul', art: e, expr: `${n} * ${k}`,
      en: `How many ${what} do ${n} ${en} have altogether?`,
      hi: `${n} ${hiObl} ${what === 'legs' ? 'की कुल कितनी टाँगें' : 'के कुल कितने पहिए'} होंगे?`.replace('टाँगें होंगे', 'टाँगें होंगी') };
  },
  moneyTotal(r, lv, tier) {
    const max = { c1: [20, 40, 50], c2: [60, 150, 450], c3: [300, 900, 4500] }[lv][TIERS.indexOf(tier)];
    const a = ri(5, max, r); const b = ri(5, max, r);
    const [e1, s1, , h1] = pick(ITEMS, r); let it2; do { it2 = pick(ITEMS, r); } while (it2[1] === s1);
    return { kind: 'money', topic: 'add', art: '💰', expr: `${a} + ${b}`,
      en: `A ${s1} ${e1} costs ₹${fmt(a)} and a ${it2[1]} ${it2[0]} costs ₹${fmt(b)}. How many rupees for both?`,
      hi: `एक ${h1} ${e1} का दाम ₹${fmt(a)} है और एक ${it2[3]} ${it2[0]} का दाम ₹${fmt(b)}। दोनों के कुल कितने रुपये?` };
  },
  moneyChange(r, lv, tier) {
    const notes = { c1: [10, 20, 50], c2: [50, 100, 500], c3: [100, 500, 2000] }[lv];
    const paid = notes[TIERS.indexOf(tier)];
    const cost = ri(Math.max(1, Math.floor(paid * 0.2)), paid - 1, r);
    const [e, s, , h] = pick(ITEMS, r);
    const [A, Ah] = person(r);
    return { kind: 'money', topic: 'sub', art: '💵', expr: `${paid} - ${cost}`,
      en: `A ${s} ${e} costs ₹${fmt(cost)}. ${A} pays with a ₹${fmt(paid)} note. How many rupees come back?`,
      hi: `एक ${h} ${e} का दाम ₹${fmt(cost)} है। ${Ah} ने ₹${fmt(paid)} का नोट दिया। कितने रुपये वापस मिलेंगे?` };
  },
  moneyMul(r, lv, tier) {
    const [e, s, pl, h, obl] = pick(ITEMS, r);
    const n = ri(2, [5, 9, 12][TIERS.indexOf(tier)], r);
    const c = ri(...{ c2: [[5, 10], [10, 50], [20, 99]], c3: [[10, 50], [50, 200], [100, 999]] }[lv][TIERS.indexOf(tier)], r);
    return { kind: 'money', topic: 'mul', art: e, expr: `${n} * ${c}`,
      en: `One ${s} costs ₹${fmt(c)}. How much do ${n} ${pl} cost?`,
      hi: `एक ${h} का दाम ₹${fmt(c)} है। ${n} ${obl} का दाम कितना होगा?` };
  },
  time(r, lv, tier) {
    const opts = [
      () => { const w = ri(2, tier === 'easy' ? 4 : 9, r); return { expr: `${w} * 7`, en: `How many days are there in ${w} weeks?`, hi: `${w} हफ़्तों में कितने दिन होते हैं?`, art: '📅' }; },
      () => { const h = ri(2, tier === 'hard' ? 9 : 4, r); return { expr: `${h} * 60`, en: `How many minutes are there in ${h} hours?`, hi: `${h} घंटों में कितने मिनट होते हैं?`, art: '⏰' }; },
      () => { const y = ri(2, tier === 'hard' ? 9 : 4, r); return { expr: `${y} * 12`, en: `How many months are there in ${y} years?`, hi: `${y} साल में कितने महीने होते हैं?`, art: '🗓️' }; },
    ];
    if (lv === 'c3') opts.push(() => { const d = ri(2, tier === 'hard' ? 7 : 3, r); return { expr: `${d} * 24`, en: `How many hours are there in ${d} days?`, hi: `${d} दिनों में कितने घंटे होते हैं?`, art: '🌞' }; });
    return { kind: 'time', topic: 'mul', ...pick(opts, r)() };
  },
  measure(r, lv, tier) {
    const opts = [
      () => { const a = ri(...[[20, 60], [50, 150], [120, 500]][TIERS.indexOf(tier)], r); const b = ri(5, a - 5, r);
        return { topic: 'sub', art: '🎀', expr: `${a} - ${b}`, en: `A ribbon is ${a} cm long. ${b} cm is cut off. How many cm are left?`, hi: `एक रिबन ${a} सेमी लंबा है। उसमें से ${b} सेमी काट दिया। अब कितने सेमी बचा?` }; },
    ];
    if (lv === 'c3') {
      opts.push(
        () => { const m = ri(2, tier === 'hard' ? 25 : 9, r); return { topic: 'mul', art: '📏', expr: `${m} * 100`, en: `How many centimetres are there in ${m} metres?`, hi: `${m} मीटर में कितने सेंटीमीटर होते हैं?` }; },
        () => { const s = ri(...[[3, 12], [10, 40], [25, 99]][TIERS.indexOf(tier)], r); return { topic: 'mul', art: '🟩', expr: `4 * ${s}`, en: `Each side of a square park is ${s} m. What is its perimeter in metres?`, hi: `एक वर्गाकार पार्क की हर भुजा ${s} मीटर है। उसका परिमाप कितने मीटर है?` }; },
        () => { const l = ri(...[[5, 15], [12, 40], [30, 99]][TIERS.indexOf(tier)], r); const w = ri(2, l - 1, r); return { topic: 'add', art: '🌾', expr: `2 * (${l} + ${w})`, en: `A field is ${l} m long and ${w} m wide. What is its perimeter in metres?`, hi: `एक खेत ${l} मीटर लंबा और ${w} मीटर चौड़ा है। उसका परिमाप कितने मीटर है?` }; },
      );
    }
    return { kind: 'measure', ...pick(opts, r)() };
  },
  sum(r, lv, tier) { // plain arithmetic, written like the Maths section
    const op = pick(MATH_LEVELS[lv].ops, r);
    const q = makeQuestion(lv, op, tier, r);
    const pic = q.visual ? { op, a: q.a, b: q.b, emoji: pick(THINGS, r)[0] } : undefined;
    return { kind: 'sum', topic: op, art: { add: '➕', sub: '➖', mul: '✖️', div: '➗' }[op], show: `${q.text} = ?`,
      a: q.a, b: q.b, op, pic, expr: `${q.a} ${{ add: '+', sub: '-', mul: '*', div: '/' }[op]} ${q.b}`, en: `${q.en}?`, hi: `${q.hi}?` };
  },
};

/* Which templates each class gets, with weights. */
const PLAN = {
  nursery: { count: 4, addStory: 3, order: 2, pattern: 1, sum: 1 },
  kg: { count: 2, addStory: 3, subStory: 3, order: 2, pattern: 2, missing: 1, double: 1, sum: 1 },
  c1: { addStory: 3, subStory: 3, mulStory: 2, missing: 2, pattern: 2, place: 2, order: 1, double: 1, moneyTotal: 1, moneyChange: 1, time: 1, legs: 1 },
  c2: { addStory: 2, subStory: 2, mulStory: 2, divStory: 2, missing: 2, pattern: 1, place: 2, legs: 1, moneyTotal: 1, moneyChange: 1, moneyMul: 1, time: 2, measure: 1, double: 1 },
  c3: { addStory: 2, subStory: 2, mulStory: 2, divStory: 2, twoStep: 2, missing: 2, pattern: 1, place: 2, legs: 1, moneyChange: 1, moneyMul: 2, time: 2, measure: 3 },
};

/* ---------- safe evaluation of an `expr` (digits, + - * / % and brackets only) ---------- */
export function evalExpr(expr) {
  if (!/^[\d\s+\-*/%().]+$/.test(expr)) throw new Error(`Unsafe expression: ${expr}`);
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${expr});`)();
}

function finish(q, lv, tier, idx, prefix) {
  const answer = evalExpr(q.expr);
  const { _check, ...rest } = q;
  if (_check !== undefined && _check !== answer) throw new Error(`Template check failed: ${q.expr}`);
  return { id: `${prefix}-${lv}-${idx + 1}`, level: lv, diff: tier, ...rest, answer, ans: { en: enWord(answer), hi: hiWord(answer) } };
}

const sig = (q) => `${q.level}|${q.kind}|${q.show || ''}|${q.expr}`;
const TIER_PLAN = (n) => { const e = Math.round(n * 0.3); const h = Math.round(n * 0.3); return [...Array(e).fill('easy'), ...Array(n - e - h).fill('medium'), ...Array(h).fill('hard')]; };

/**
 * One paper for a class. `avoid` = Set of signatures used recently (the Action keeps 45 days of them),
 * so the same question does not come back for weeks.
 */
export function buildPaper(lv, seed, { count = DAILY_COUNT, prefix = 'd', avoid = new Set(), sums = 0 } = {}) {
  const r = rngFor(`${seed}:${lv}`);
  const plan = Object.entries(PLAN[lv]);
  const total = plan.reduce((s, [, w]) => s + w, 0);
  const used = {};
  const cap = Math.max(2, Math.ceil((count * 1.5) / plan.length));
  const seen = new Set();
  const tiers = TIER_PLAN(count);
  const out = [];
  let lastKind = '';
  for (let i = 0; i < count; i++) {
    const tier = tiers[i];
    let q = null;
    for (let tries = 0; tries < 80 && !q; tries++) {
      let name;
      const sumSlot = sums > 0 && i % Math.floor(count / sums) === 0 && i / Math.floor(count / sums) < sums;
      if (sumSlot) name = 'sum';
      else {
        let x = r() * total;
        name = plan.find(([, w]) => (x -= w) < 0)?.[0] ?? plan[0][0];
      }
      if (!sumSlot && tries < 50 && ((used[name] || 0) >= cap || name === lastKind)) continue;
      let cand;
      try { cand = finish(T[name](r, lv, tier), lv, tier, i, prefix); } catch (e) { if (/Unsafe|check failed/.test(e.message)) throw e; continue; }
      if (!Number.isInteger(cand.answer) || cand.answer < 0 || cand.answer > 99999) continue;
      if (cand.answer === 0 && cand.kind !== 'order') continue;
      const s = sig(cand);
      if (seen.has(s) || (tries < 60 && avoid.has(s))) continue;
      seen.add(s); used[name] = (used[name] || 0) + 1; lastKind = name;
      q = cand;
    }
    if (!q) throw new Error(`Could not build question ${i + 1} for ${lv}`);
    out.push(q);
  }
  return out;
}

/** "Number of the day" for one class. */
export function numberOfDay(lv, seed) {
  const r = rngFor(`${seed}:nod:${lv}`);
  const [lo, hi] = { nursery: [1, 10], kg: [5, 20], c1: [21, 99], c2: [101, 999], c3: [1001, 99999] }[lv];
  const n = ri(lo, hi, r);
  return {
    n, en: enWord(n), hi: hiWord(n), before: n - 1, after: n + 1, even: n % 2 === 0,
    double: n * 2 <= 99999 ? n * 2 : null,
    digits: String(n).split('').map(Number),
  };
}

export function buildDay(date, { avoid } = {}) {
  const classes = {};
  for (const lv of LEVEL_IDS) classes[lv] = { nod: numberOfDay(lv, date), challenge: buildPaper(lv, `daily:${date}`, { avoid, prefix: `d${date.replace(/-/g, '')}` }) };
  return { v: GEN_VERSION, type: 'daily', date, week: isoWeek(date), classes };
}

export function buildWeek(week, { avoid } = {}) {
  const classes = {};
  for (const lv of LEVEL_IDS) classes[lv] = { test: buildPaper(lv, `weekly:${week}`, { count: WEEKLY_COUNT, avoid, sums: 5, prefix: `w${week.replace('-', '')}` }) };
  return { v: GEN_VERSION, type: 'weekly', week, classes };
}

export const signatures = (paperSet) => Object.values(paperSet.classes).flatMap((c) => (c.challenge || c.test).map(sig));

/** Structural + arithmetic checks used by the validator and by the Action before committing. */
export function validateSet(set) {
  const errs = [];
  const ids = new Set();
  for (const lv of LEVEL_IDS) {
    const c = set.classes?.[lv];
    if (!c) { errs.push(`${lv}: missing`); continue; }
    const qs = set.type === 'daily' ? c.challenge : c.test;
    const want = set.type === 'daily' ? DAILY_COUNT : WEEKLY_COUNT;
    if (!Array.isArray(qs) || qs.length !== want) errs.push(`${lv}: expected ${want} questions, got ${qs?.length}`);
    for (const q of qs || []) {
      const where = `${lv}/${q.id}`;
      if (ids.has(q.id)) errs.push(`${where}: duplicate id`); ids.add(q.id);
      for (const f of ['en', 'hi', 'expr', 'kind', 'art']) if (!q[f]) errs.push(`${where}: missing ${f}`);
      const text = `${q.en} ${q.hi} ${q.show || ''}`;
      if (/undefined|NaN|null|\[object/.test(text)) errs.push(`${where}: broken text "${text}"`);
      if (q.hi && !/[ऀ-ॿ]/.test(q.hi)) errs.push(`${where}: Hindi text has no Devanagari`);
      let val;
      try { val = evalExpr(q.expr); } catch (e) { errs.push(`${where}: ${e.message}`); continue; }
      if (val !== q.answer) errs.push(`${where}: answer ${q.answer} but ${q.expr} = ${val}`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 99999) errs.push(`${where}: answer out of range (${q.answer})`);
      if (q.count && q.count.n !== q.answer) errs.push(`${where}: count mismatch`);
    }
    if (set.type === 'daily') {
      const n = c.nod;
      if (!n || n.after !== n.n + 1 || n.before !== n.n - 1 || n.en !== enWord(n.n)) errs.push(`${lv}: bad number of the day`);
    }
  }
  return errs;
}
