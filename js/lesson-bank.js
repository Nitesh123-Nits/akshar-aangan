// Question banks for the lessons.
// Each lesson id maps to a list of generators; every generator returns one fresh, scored step
// (choose/type) with random numbers or words. buildSteps() in lessons.js mixes them so each play
// of a lesson has ~28 different questions. `say` is English, `hi` is Hindi; neither contains emoji.

import {
  dots, addPic, subPic, big, cmp, seq, blocks, groups, array, plates, coins, frac, clock, shape, rectSides,
  pairs,
} from './visuals.js';

const Q = (say, hi, vis, opts, ans) => ({ t: 'choose', say, hi, vis, opts, ans });
const N = (say, hi, vis, ans) => ({ t: 'type', say, hi, vis, ans });

/* ---------- helpers ---------- */
const int = (a, b, rng) => a + Math.floor(rng() * (b - a + 1));
const pick = (list, rng) => list[Math.floor(rng() * list.length)];
export const shuffle = (list, rng) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
/** Choose-question: `correct` plus the first distinct `wrongs`, shuffled. */
const mk = (say, hi, vis, correct, wrongs, rng, take = 2) => {
  const seen = new Set([String(correct)]);
  const w = [];
  for (const x of wrongs) if (!seen.has(String(x))) { seen.add(String(x)); w.push(x); }
  const opts = shuffle([correct, ...w.slice(0, take)], rng);
  return Q(say, hi, vis, opts, opts.indexOf(correct));
};
/** Numbers close to n (never n, never below `min`). */
const near = (n, rng, min = 0) => shuffle([n + 1, n - 1, n + 2, n - 2, n + 10, n - 10].filter((x) => x >= min && x !== n), rng);
const w12 = (h) => ((((h - 1) % 12) + 12) % 12) + 1;
const hm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const sm = (kind) => shape(kind, 64);

const OBJ = [
  ['🍎', 'apples', 'सेब'], ['⭐', 'stars', 'तारे'], ['🐟', 'fish', 'मछलियाँ'], ['🎈', 'balloons', 'गुब्बारे'],
  ['🐥', 'chicks', 'चूज़े'], ['🍪', 'cookies', 'कुकीज़'], ['🌸', 'flowers', 'फूल'], ['🐦', 'birds', 'चिड़ियाँ'],
  ['🍌', 'bananas', 'केले'], ['🍓', 'strawberries', 'स्ट्रॉबेरी'], ['🐱', 'cats', 'बिल्लियाँ'], ['🚗', 'cars', 'कारें'],
  ['🦋', 'butterflies', 'तितलियाँ'], ['🍬', 'sweets', 'मिठाइयाँ'],
];
const ONE = [['🍎', 'apple'], ['🐦', 'bird'], ['🍪', 'cookie'], ['🍬', 'sweet'], ['🍓', 'strawberry'], ['⭐', 'star']];

/* =====================================================================
   NURSERY
   ===================================================================== */
const NURSERY_COUNT = [
  (rng) => { const [e, en] = pick(OBJ, rng); const n = int(1, 10, rng);
    return mk(`How many ${en}?`, 'कितने हैं?', dots(n, e), String(n), near(n, rng, 1).map(String), rng); },
  (rng) => { const [e, en] = pick(OBJ, rng); const n = int(1, 10, rng);
    return N(`Count the ${en} and type the number.`, 'गिनकर संख्या लिखो।', dots(n, e), n); },
];

const NURSERY_MORELESS = [
  (rng) => { const [e, en, hi] = pick(OBJ, rng); let a = int(1, 7, rng); let b = int(1, 7, rng); if (a === b) b = a + 1;
    return Q(`Which group has MORE ${en}?`, `किस समूह में ज़्यादा ${hi} हैं?`, cmp(a, b, e), ['A', 'B'], a > b ? 0 : 1); },
  (rng) => { const [e, en, hi] = pick(OBJ, rng); let a = int(1, 7, rng); let b = int(1, 7, rng); if (a === b) b = a + 1;
    return Q(`Which group has LESS ${en}?`, `किस समूह में कम ${hi} हैं?`, cmp(a, b, e), ['A', 'B'], a < b ? 0 : 1); },
  (rng) => { const [e, en, hi] = pick(OBJ, rng); const a = int(1, 7, rng);
    return Q(`Are both groups of ${en} the same?`, `क्या दोनों समूहों में ${hi} बराबर हैं?`, cmp(a, a, e), ['Same', 'Different'], 0); },
  (rng) => { const [e, en, hi] = pick(OBJ, rng); const a = int(1, 7, rng); const b = a + int(1, 3, rng);
    return Q(`Are both groups of ${en} the same?`, `क्या दोनों समूहों में ${hi} बराबर हैं?`, cmp(a, b, e), ['Same', 'Different'], 1); },
];

const SHAPES = {
  circle: ['circle', 'गोला', 0, 'round'], square: ['square', 'वर्ग', 4], triangle: ['triangle', 'त्रिभुज', 3], rect: ['rectangle', 'आयत', 4],
};
const SHAPE_KEYS = Object.keys(SHAPES);
const REAL = [
  ['🪙', 'coin', 'circle'], ['⚽', 'ball', 'circle'], ['🚪', 'door', 'rect'], ['📕', 'book', 'rect'], ['🍕', 'slice of pizza', 'triangle'],
];
const NURSERY_SHAPES = [
  (rng) => { const k = pick(SHAPE_KEYS, rng); const o = shuffle(SHAPE_KEYS.filter((x) => x !== k), rng).slice(0, 2);
    const opts = shuffle([k, ...o], rng);
    return Q(`Which one is a ${SHAPES[k][0]}?`, `${SHAPES[k][1]} कौन सा है?`, '', opts.map(sm), opts.indexOf(k)); },
  (rng) => { const k = pick(SHAPE_KEYS, rng); const o = shuffle(SHAPE_KEYS.filter((x) => x !== k), rng).slice(0, 2);
    const opts = shuffle([k, ...o], rng);
    return Q('What shape is this?', 'यह कौन सा आकार है?', shape(k, 90), opts.map((x) => `${SHAPES[x][0]} · ${SHAPES[x][1]}`), opts.indexOf(k)); },
  (rng) => { const k = pick(SHAPE_KEYS, rng); const s = SHAPES[k][2];
    return mk(`How many corners does a ${SHAPES[k][0]} have?`, `${SHAPES[k][1]} में कितने कोने होते हैं?`, shape(k, 80), String(s),
      shuffle(['0', '3', '4', '5'], rng), rng); },
  (rng) => { const k = pick(['square', 'triangle', 'rect'], rng); const s = SHAPES[k][2];
    return mk(`How many sides does a ${SHAPES[k][0]} have?`, `${SHAPES[k][1]} की कितनी भुजाएँ होती हैं?`, shape(k, 80), String(s),
      ['3', '4', '5', '6'], rng); },
  (rng) => { const [e, en, k] = pick(REAL, rng); const o = shuffle(SHAPE_KEYS.filter((x) => x !== k), rng).slice(0, 2);
    const opts = shuffle([k, ...o], rng);
    return Q(`A ${en} has the shape of a ...`, 'यह चीज़ किस आकार की होती है?', big(e), opts.map((x) => SHAPES[x][0]), opts.indexOf(k)); },
  () => Q('Which shape has NO corners?', 'किस आकार में कोई कोना नहीं होता?', '', [sm('square'), sm('circle'), sm('triangle')], 1),
  () => Q('Which shape has exactly 3 sides?', 'किस आकार की ठीक 3 भुजाएँ होती हैं?', '', [sm('triangle'), sm('rect'), sm('circle')], 0),
  () => Q('Which shape is round like a ball?', 'गेंद की तरह गोल आकार कौन सा है?', '', [sm('square'), sm('triangle'), sm('circle')], 2),
];

/* =====================================================================
   KG
   ===================================================================== */
const KG_ORDER = [
  (rng) => { const n = int(1, 19, rng); return mk(`What comes AFTER ${n}?`, `${n} के बाद कौन सी संख्या आती है?`, seq(n > 1 ? [n - 1, n, '?'] : [n, '?']), String(n + 1), near(n + 1, rng, 1).map(String), rng); },
  (rng) => { const n = int(2, 20, rng); return mk(`What comes BEFORE ${n}?`, `${n} से पहले कौन सी संख्या आती है?`, seq(['?', n]), String(n - 1), near(n - 1, rng, 1).map(String), rng); },
  (rng) => { const n = int(2, 19, rng); return mk(`What comes BETWEEN ${n - 1} and ${n + 1}?`, `${n - 1} और ${n + 1} के बीच में कौन सी संख्या है?`, seq([n - 1, '?', n + 1]), String(n), near(n, rng, 1).map(String), rng); },
  (rng) => { const s = int(1, 15, rng); const list = [s, s + 1, s + 2, s + 3, s + 4]; const m = int(0, 4, rng); const a = list[m]; list[m] = '?';
    return N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq(list), a); },
  (rng) => { const n = int(1, 19, rng); return N(`Type the number that comes after ${n}.`, `${n} के बाद आने वाली संख्या लिखो।`, big(String(n)), n + 1); },
  (rng) => { const n = int(2, 20, rng); return N(`Type the number that comes before ${n}.`, `${n} से पहले आने वाली संख्या लिखो।`, big(String(n)), n - 1); },
];

const KG_ADD = [
  (rng) => { const a = int(1, 8, rng); const b = int(1, 10 - a, rng); const [e] = pick(OBJ, rng);
    return mk(`${a} + ${b} = ?`, `${a} + ${b} कितना होता है?`, addPic(a, b, e), String(a + b), near(a + b, rng, 1).map(String), rng); },
  (rng) => { const a = int(1, 8, rng); const b = int(1, 10 - a, rng); const [e] = pick(OBJ, rng);
    return N(`${a} + ${b} = ?`, `${a} + ${b} कितना होता है?`, addPic(a, b, e), a + b); },
  (rng) => { const a = int(1, 9, rng); const b = int(1, 10 - a, rng);
    return N(`Add ${a} and ${b}. Type the answer.`, `${a} और ${b} को जोड़ो। उत्तर लिखो।`, big(`${a} + ${b}`), a + b); },
  (rng) => { const a = int(1, 9, rng); const b = int(1, 10 - a, rng); const [e, en] = pick(ONE, rng);
    return N(`You have ${a} ${en}${a > 1 ? 's' : ''}. You get ${b} more. How many now?`, `तुम्हारे पास ${a} हैं। ${b} और मिल गईं। अब कुल कितनी हुईं?`, addPic(a, b, e), a + b); },
];

const KG_SUB = [
  (rng) => { const a = int(2, 10, rng); const b = int(1, a - 1, rng); const [e] = pick(OBJ, rng);
    return mk(`${a} − ${b} = ?`, `${a} − ${b} कितना होता है?`, subPic(a, b, e), String(a - b), near(a - b, rng, 0).map(String), rng); },
  (rng) => { const a = int(2, 10, rng); const b = int(1, a - 1, rng); const [e] = pick(OBJ, rng);
    return N(`${a} − ${b} = ?`, `${a} − ${b} कितना होता है?`, subPic(a, b, e), a - b); },
  (rng) => { const a = int(2, 10, rng); const b = int(1, a, rng);
    return N(`Take ${b} away from ${a}. Type the answer.`, `${a} में से ${b} घटाओ। उत्तर लिखो।`, big(`${a} − ${b}`), a - b); },
  (rng) => { const a = int(3, 10, rng); const b = int(1, a - 1, rng); const [e, en] = pick(ONE, rng);
    return N(`There are ${a} ${en}s. ${b} are taken away. How many are left?`, `${a} चीज़ें थीं। ${b} निकाल लीं। कितनी बचीं?`, subPic(a, b, e), a - b); },
];

const VOW = ['A', 'E', 'I', 'O', 'U'];
const CONS = 'BCDFGHJKLMNPQRSTVWXYZ'.split('');
const V_WORDS = [['🍎', 'Apple'], ['🥚', 'Egg'], ['☂️', 'Umbrella'], ['🍊', 'Orange'], ['🦉', 'Owl'], ['🐘', 'Elephant'], ['🍦', 'Ice cream'], ['🐜', 'Ant'], ['🦅', 'Eagle'], ['🐙', 'Octopus']];
const C_WORDS = [['⚽', 'Ball'], ['🐱', 'Cat'], ['🐶', 'Dog'], ['☀️', 'Sun'], ['🐟', 'Fish'], ['🐔', 'Hen'], ['🐐', 'Goat'], ['🪁', 'Kite'], ['🦁', 'Lion'], ['🌙', 'Moon'], ['🐷', 'Pig'], ['🐰', 'Rabbit'], ['🐯', 'Tiger'], ['🦓', 'Zebra'], ['🚌', 'Bus'], ['🌳', 'Tree']];
const COUNT_WORDS = ['cat', 'apple', 'tree', 'sun', 'banana', 'moon', 'kite', 'fish', 'goat', 'orange', 'elephant', 'umbrella', 'dog', 'pencil', 'ball', 'school', 'book', 'queen'];
const cs = (s, rng) => (rng() < 0.5 ? s : s.toLowerCase());
const KG_VOWELS = [
  (rng) => { const v = pick(VOW, rng); const c = shuffle(CONS, rng).slice(0, 2); const o = shuffle([v, ...c], rng);
    return Q('Which letter is a vowel?', 'इनमें स्वर कौन सा अक्षर है?', '', o.map((x) => cs(x, rng)), o.indexOf(v)); },
  (rng) => { const c = pick(CONS, rng); const v = shuffle(VOW, rng).slice(0, 2); const o = shuffle([c, ...v], rng);
    return Q('Which letter is NOT a vowel?', 'इनमें कौन सा अक्षर स्वर नहीं है?', '', o, o.indexOf(c)); },
  (rng) => { const [e, w] = pick(V_WORDS, rng); return Q(`${w} starts with a ...`, `${w} किससे शुरू होता है?`, big(e), ['Vowel', 'Consonant'], 0); },
  (rng) => { const [e, w] = pick(C_WORDS, rng); return Q(`${w} starts with a ...`, `${w} किससे शुरू होता है?`, big(e), ['Vowel', 'Consonant'], 1); },
  (rng) => { const [, v] = pick(V_WORDS, rng); const c = shuffle(C_WORDS, rng).slice(0, 2).map((x) => x[1]); const o = shuffle([v, ...c], rng);
    return Q('Which word starts with a vowel?', 'किस शब्द की शुरुआत स्वर से होती है?', '', o, o.indexOf(v)); },
  (rng) => { const [, c] = pick(C_WORDS, rng); const v = shuffle(V_WORDS, rng).slice(0, 2).map((x) => x[1]); const o = shuffle([c, ...v], rng);
    return Q('Which word starts with a consonant?', 'किस शब्द की शुरुआत व्यंजन से होती है?', '', o, o.indexOf(c)); },
  (rng) => { const w = pick(COUNT_WORDS, rng); const n = [...w].filter((ch) => 'aeiou'.includes(ch)).length;
    return N(`How many vowels are in the word "${w}"?`, `"${w}" शब्द में कितने स्वर हैं?`, big(w.toUpperCase()), n); },
  () => N('How many vowels are there in the English alphabet?', 'अंग्रेज़ी वर्णमाला में कितने स्वर हैं?', big('A E I O U'), 5),
];

const SWAR = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ'];
const VYANJAN = ['क', 'ख', 'ग', 'घ', 'च', 'छ', 'ज', 'झ', 'ट', 'ठ', 'ड', 'ढ', 'त', 'थ', 'द', 'ध', 'न', 'प', 'फ', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व', 'श', 'स', 'ह'];
const SWAR_WORDS = [
  ['अनार', 'अ', ''], ['अंगूर', 'अ', '🍇'], ['आम', 'आ', '🥭'], ['आलू', 'आ', '🥔'], ['इमली', 'इ', ''], ['ईख', 'ई', ''],
  ['उल्लू', 'उ', '🦉'], ['उँगली', 'उ', ''], ['ऊन', 'ऊ', '🧶'], ['ऊँट', 'ऊ', '🐪'], ['ऐनक', 'ऐ', '👓'], ['ओखली', 'ओ', ''], ['औरत', 'औ', ''],
];
const KG_SWAR = [
  (rng) => { const v = pick(SWAR, rng); const c = shuffle(VYANJAN, rng).slice(0, 2); const o = shuffle([v, ...c], rng);
    return Q('', 'इनमें स्वर कौन सा है?', '', o, o.indexOf(v)); },
  (rng) => { const c = pick(VYANJAN, rng); const v = shuffle(SWAR, rng).slice(0, 2); const o = shuffle([c, ...v], rng);
    return Q('', 'इनमें व्यंजन कौन सा है?', '', o, o.indexOf(c)); },
  (rng) => { const [w, s, e] = pick(SWAR_WORDS, rng); return mk('', `${w} किस स्वर से शुरू होता है?`, big(e || w), s, shuffle(SWAR.filter((x) => x !== s), rng), rng); },
  (rng) => { const i = int(0, 8, rng); return mk('', `${SWAR[i]} के बाद कौन सा स्वर आता है?`, chipsOf(SWAR.slice(0, i + 1), '?'), SWAR[i + 1], shuffle(SWAR.filter((x) => x !== SWAR[i + 1] && x !== SWAR[i]), rng), rng); },
  (rng) => { const i = int(1, 9, rng); return mk('', `${SWAR[i]} से पहले कौन सा स्वर आता है?`, chipsOf(['?', SWAR[i]]), SWAR[i - 1], shuffle(SWAR.filter((x) => x !== SWAR[i - 1] && x !== SWAR[i]), rng), rng); },
];
const chipsOf = (list, tail) => list.concat(tail ? [tail] : []).map((x) => `<span class="nchip${x === '?' ? ' hi' : ''}">${x}</span>`).join('');

/* =====================================================================
   CLASS 1
   ===================================================================== */
const C1_PLACE = [
  (rng) => { const n = int(11, 99, rng); return mk(`How many tens are in ${n}?`, `${n} में कितनी दहाई हैं?`, big(String(n)), String(Math.floor(n / 10)), near(Math.floor(n / 10), rng, 1).map(String).concat([String(n % 10 || 9)]), rng); },
  (rng) => { let t = int(1, 9, rng); let o = int(0, 9, rng); if (t === o) o = (o + 1) % 10; const n = t * 10 + o;
    return mk('Which number do these blocks show?', 'ये ब्लॉक कौन सी संख्या दिखाते हैं?', blocks(0, t, o), String(n), [String(o * 10 + t), String(t + o)], rng); },
  (rng) => { const t = int(1, 9, rng); const o = int(0, 9, rng);
    return N(`${t} tens and ${o} ones make which number?`, `${t} दहाई और ${o} इकाई से कौन सी संख्या बनती है?`, blocks(0, t, o), t * 10 + o); },
  (rng) => { const n = int(11, 99, rng); return N(`How many ones are in ${n}?`, `${n} में कितनी इकाई हैं?`, big(String(n)), n % 10); },
  (rng) => { const n = int(11, 99, rng); return N(`How many tens are in ${n}?`, `${n} में कितनी दहाई हैं?`, big(String(n)), Math.floor(n / 10)); },
  (rng) => { const a = int(11, 98, rng); let b = int(11, 98, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which number is greater?', 'कौन सी संख्या बड़ी है?', '', o.map(String), o.indexOf(Math.max(a, b))); },
  (rng) => { const a = int(11, 98, rng); let b = int(11, 98, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which number is smaller?', 'कौन सी संख्या छोटी है?', '', o.map(String), o.indexOf(Math.min(a, b))); },
];

const C1_EVENODD = [
  (rng) => { const n = int(1, 99, rng); return Q(`Is ${n} even or odd?`, `${n} सम है या विषम?`, big(String(n)), ['Even', 'Odd'], n % 2); },
  (rng) => { const e = int(1, 49, rng) * 2; const od = shuffle([e + 1, e - 1, e + 3, e - 3].filter((x) => x > 0), rng).slice(0, 2); const o = shuffle([e, ...od], rng);
    return Q('Which number is even?', 'इनमें सम संख्या कौन सी है?', '', o.map(String), o.indexOf(e)); },
  (rng) => { const od = int(0, 49, rng) * 2 + 1; const ev = shuffle([od + 1, od - 1, od + 3, od - 3].filter((x) => x > 0), rng).slice(0, 2); const o = shuffle([od, ...ev], rng);
    return Q('Which number is odd?', 'इनमें विषम संख्या कौन सी है?', '', o.map(String), o.indexOf(od)); },
  (rng) => { const n = int(2, 12, rng); const [e] = pick(OBJ, rng);
    return Q(`Make pairs of ${n} things. Is ${n} even or odd?`, `${n} चीज़ों के जोड़े बनाओ। ${n} सम है या विषम?`, pairs(n, e), ['Even', 'Odd'], n % 2); },
  (rng) => { const s = int(0, 20, rng) * 2; return N('Type the next even number.', 'अगली सम संख्या लिखो।', seq([s, s + 2, s + 4, '?']), s + 6); },
  (rng) => { const s = int(0, 20, rng) * 2 + 1; return N('Type the next odd number.', 'अगली विषम संख्या लिखो।', seq([s, s + 2, s + 4, '?']), s + 6); },
  (rng) => { const n = int(1, 9, rng); return Q(`Does a number ending in ${n} have to be even or odd?`, `${n} पर खत्म होने वाली संख्या सम होती है या विषम?`, big(`...${n}`), ['Even', 'Odd'], n % 2); },
];

const C1_SKIP = [
  (rng) => { const step = pick([2, 5, 10], rng); const k = int(0, 6, rng); const start = step * k;
    const list = [start + step, start + 2 * step, start + 3 * step, start + 4 * step]; const m = int(0, 3, rng); const a = list[m]; list[m] = '?';
    return N(`Skip count by ${step}s. Type the missing number.`, `${step}-${step} की छलाँग लगाओ। छूटी संख्या लिखो।`, seq(list), a); },
  (rng) => { const step = pick([2, 5, 10], rng); const k = int(0, 6, rng); const start = step * k + step;
    const a = start + 3 * step; return mk(`Skip count by ${step}s. What comes next?`, `${step}-${step} की छलाँग। अगली संख्या कौन सी है?`, seq([start, start + step, start + 2 * step, '?']), String(a), [String(a + 1), String(a - 1), String(a + step)], rng); },
  (rng) => { const step = pick([2, 5, 10], rng); const k = int(1, 8, rng); const n = step * k;
    return N(`Count by ${step}s. What comes after ${n}?`, `${step}-${step} की छलाँग लगाओ। ${n} के बाद क्या आएगा?`, big(String(n)), n + step); },
  (rng) => { const step = pick([2, 5, 10], rng); const k = int(2, 8, rng); const n = step * k;
    return N(`Count by ${step}s. What comes before ${n}?`, `${step}-${step} की छलाँग। ${n} से पहले क्या आएगा?`, big(String(n)), n - step); },
];

const C1_CLOCK = [
  (rng) => { const h = int(1, 12, rng); return mk('What time is it?', 'कितने बजे हैं?', clock(h, 0), `${h} o'clock`, [`${w12(h + 1)} o'clock`, `${w12(h - 1)} o'clock`, `${w12(h + 6)} o'clock`], rng); },
  (rng) => { const h = int(1, 12, rng); return N('What hour does the short hand show? Type the number.', 'छोटी सुई कौन सा घंटा दिखा रही है? संख्या लिखो।', clock(h, 0), h); },
  (rng) => { const h = int(1, 12, rng); const d = int(1, 3, rng);
    return N(`It is ${h} o'clock. What time will it be after ${d} hour${d > 1 ? 's' : ''}? Type the hour.`, `अभी ${h} बजे हैं। ${d} घंटे बाद कितने बजेंगे? संख्या लिखो।`, clock(h, 0), w12(h + d)); },
  (rng) => { const h = int(1, 12, rng); const d = int(1, 3, rng);
    return N(`It is ${h} o'clock. What time was it ${d} hour${d > 1 ? 's' : ''} ago? Type the hour.`, `अभी ${h} बजे हैं। ${d} घंटे पहले कितने बजे थे? संख्या लिखो।`, clock(h, 0), w12(h - d)); },
  (rng) => { const h = int(1, 12, rng); return Q('When the long hand points to 12, it is ...', 'जब बड़ी सुई 12 पर हो तो ...', clock(h, 0), ["o'clock", 'half past'], 0); },
];

const RHYME_FAMILIES = [
  ['cat', 'hat', 'bat', 'mat', 'rat'], ['sun', 'run', 'fun', 'bun'], ['bee', 'tree', 'sea', 'key'], ['star', 'car', 'jar', 'bar'],
  ['ball', 'wall', 'tall', 'call'], ['dog', 'log', 'fog', 'frog'], ['pen', 'hen', 'ten', 'men'], ['cake', 'lake', 'snake', 'rake'],
  ['bed', 'red', 'fed'], ['fish', 'dish', 'wish'], ['bug', 'mug', 'rug', 'hug'], ['night', 'light', 'fight', 'bright'],
  ['boat', 'coat', 'goat'], ['moon', 'spoon', 'noon'], ['ring', 'king', 'sing', 'wing'], ['clock', 'sock', 'rock', 'lock'],
  ['bear', 'hair', 'chair', 'pear'], ['book', 'cook', 'look', 'hook'], ['rose', 'nose', 'hose'], ['bike', 'hike', 'like'],
];
const rhymePick = (rng) => {
  const f = pick(RHYME_FAMILIES, rng); const [a, b] = shuffle(f, rng);
  const others = shuffle(RHYME_FAMILIES.filter((x) => x !== f), rng).slice(0, 2).map((x) => pick(x, rng));
  return { f, a, b, others };
};
const C1_RHYME = [
  (rng) => { const { a, b, others } = rhymePick(rng); return mk(`Which word rhymes with ${a}?`, `${a} से किसकी तुक मिलती है?`, big(a), b, others, rng); },
  (rng) => { const { a, b, others } = rhymePick(rng); return mk(`Find the word that sounds like ${a} at the end.`, `${a} जैसी अंत की आवाज़ वाला शब्द चुनो।`, '', b, others, rng); },
  (rng) => { const { f, others } = rhymePick(rng); const [a, b] = shuffle(f, rng); const odd = others[0]; const o = shuffle([a, b, odd], rng);
    return Q('Which word does NOT rhyme with the others?', 'कौन सा शब्द बाकी शब्दों से नहीं मिलता?', '', o, o.indexOf(odd)); },
];

const VILOM = [
  ['ऊपर', 'नीचे'], ['बड़ा', 'छोटा'], ['गरम', 'ठंडा'], ['अच्छा', 'बुरा'], ['हँसना', 'रोना'], ['दिन', 'रात'], ['सुबह', 'शाम'],
  ['आगे', 'पीछे'], ['अंदर', 'बाहर'], ['मोटा', 'पतला'], ['सच', 'झूठ'], ['सुख', 'दुख'], ['जीत', 'हार'], ['दोस्त', 'दुश्मन'],
  ['मीठा', 'कड़वा'], ['नया', 'पुराना'], ['तेज़', 'धीमा'], ['भारी', 'हल्का'], ['खुला', 'बंद'], ['पास', 'दूर'], ['सस्ता', 'महँगा'],
  ['उजाला', 'अँधेरा'], ['सीधा', 'उल्टा'], ['आना', 'जाना'], ['उठना', 'बैठना'], ['गीला', 'सूखा'], ['अमीर', 'गरीब'],
  ['सफ़ेद', 'काला'], ['पूरा', 'अधूरा'], ['खरीदना', 'बेचना'], ['जागना', 'सोना'], ['कठिन', 'आसान'],
];
const ALL_VILOM = VILOM.flatMap(([a, b]) => [a, b]);
const C1_VILOM = [
  (rng) => { const [a, b] = pick(VILOM, rng); const [q, ans] = rng() < 0.5 ? [a, b] : [b, a];
    return mk('', `${q} का विलोम क्या है?`, '', ans, shuffle(ALL_VILOM.filter((x) => x !== ans && x !== q), rng), rng); },
  (rng) => { const [a, b] = pick(VILOM, rng); const [q, ans] = rng() < 0.5 ? [a, b] : [b, a];
    return mk('', `"${q}" के उल्टे अर्थ वाला शब्द चुनो।`, '', ans, shuffle(ALL_VILOM.filter((x) => x !== ans && x !== q), rng), rng); },
];

/* =====================================================================
   CLASS 2
   ===================================================================== */
const C2_GROUPS = [
  (rng) => { const g = int(2, 5, rng); const p = int(2, 5, rng); const [e] = pick(OBJ, rng);
    return N(`${g} groups of ${p}. What is ${g} × ${p}?`, `${p} के ${g} समूह। ${g} × ${p} कितना होता है?`, groups(g, p, e), g * p); },
  (rng) => { const g = int(2, 5, rng); const p = int(2, 5, rng); const [e] = pick(OBJ, rng);
    return mk(`${g} groups of ${p}. How many in all?`, `${p} के ${g} समूह। कुल कितने हुए?`, groups(g, p, e), String(g * p), [String(g * p + p), String(g * p - g), String(g + p)], rng); },
  (rng) => { const r = int(2, 5, rng); const c = int(2, 6, rng); const [e] = pick(OBJ, rng);
    return N(`${r} rows of ${c}. How many in all?`, `${c} की ${r} पंक्तियाँ। कुल कितने हुए?`, array(r, c, e), r * c); },
  (rng) => { const t = pick([2, 3, 4, 5, 10], rng); const k = int(1, 10, rng);
    return N(`${t} × ${k} = ?`, `${t} × ${k} कितना होता है?`, big(`${t} × ${k}`), t * k); },
  (rng) => { const t = pick([2, 3, 4, 5, 10], rng); const k = int(1, 10, rng);
    return mk(`${t} × ${k} = ?`, `${t} × ${k} कितना होता है?`, big(`${t} × ${k}`), String(t * k), [String(t * k + t), String(t * k - t), String(t + k)], rng); },
  (rng) => { const g = int(2, 6, rng); const p = int(2, 5, rng);
    return N(`Add ${p} a total of ${g} times. What do you get?`, `${p} को ${g} बार जोड़ो। कितना हुआ?`, big(Array(g).fill(p).join(' + ')), g * p); },
];

const C2_SHARE = [
  (rng) => { const c = int(2, 5, rng); const e = int(2, 6, rng); const [em, en] = pick(OBJ, rng);
    return N(`Share ${c * e} ${en} equally among ${c} friends. How many does each get?`, `${c * e} चीज़ें ${c} दोस्तों में बराबर बाँटो। हर एक को कितनी मिलीं?`, plates(c * e, c, em), e); },
  (rng) => { const c = int(2, 5, rng); const e = int(2, 6, rng); const [em, en] = pick(OBJ, rng);
    return mk(`Share ${c * e} ${en} among ${c} friends. How many does each get?`, `${c * e} चीज़ें ${c} दोस्तों में बाँटीं। हर एक को कितनी मिलीं?`, plates(c * e, c, em), String(e), near(e, rng, 1).map(String), rng); },
  (rng) => { const d = int(2, 5, rng); const q = int(2, 10, rng);
    return N(`${d * q} ÷ ${d} = ?`, `${d * q} ÷ ${d} कितना होता है?`, big(`${d * q} ÷ ${d}`), q); },
  (rng) => { const d = int(2, 5, rng); const q = int(2, 10, rng);
    return mk(`${d * q} ÷ ${d} = ?`, `${d * q} ÷ ${d} कितना होता है?`, big(`${d * q} ÷ ${d}`), String(q), near(q, rng, 1).map(String), rng); },
  (rng) => { const d = int(2, 5, rng); const q = int(2, 8, rng);
    return N(`${d} × ? = ${d * q}. Type the missing number.`, `${d} × ? = ${d * q}। छूटी संख्या लिखो।`, big(`${d} × ? = ${d * q}`), q); },
];

const ITEMS = [['✏️', 'pencil', 'पेंसिल'], ['🍬', 'toffee', 'टॉफ़ी'], ['🍪', 'biscuit', 'बिस्कुट'], ['🎈', 'balloon', 'गुब्बारा'], ['📒', 'notebook', 'कॉपी']];
const C2_MONEY = [
  (rng) => { const pool = [1, 2, 5, 10]; const k = int(2, 3, rng); const list = Array.from({ length: k }, () => pick(pool, rng));
    return N('Add the coins. How many rupees in all?', 'सिक्कों को जोड़ो। कुल कितने रुपये हुए?', coins(list), list.reduce((a, b) => a + b, 0)); },
  (rng) => { const pool = [1, 2, 5, 10]; const list = [pick(pool, rng), pick(pool, rng)]; const s = list[0] + list[1];
    return mk('How many rupees are these coins worth?', 'ये सिक्के कुल कितने रुपये के हैं?', coins(list), `${s} rupees`, [`${s + 1} rupees`, `${s - 1} rupees`, `${s + 2} rupees`].filter((x) => parseInt(x, 10) > 0), rng); },
  (rng) => { const x = pick([10, 15, 20, 25, 30, 50], rng); const y = int(2, x - 1, rng);
    return N(`You have ${x} rupees and spend ${y} rupees. How many rupees are left?`, `तुम्हारे पास ${x} रुपये हैं और ${y} रुपये खर्च हुए। कितने रुपये बचे?`, big(`${x} − ${y}`), x - y); },
  (rng) => { const [em, en, hi] = pick(ITEMS, rng); const p = pick([2, 3, 5, 10], rng); const n = int(2, 5, rng);
    return N(`One ${en} costs ${p} rupees. How many rupees do ${n} cost?`, `एक ${hi} ${p} रुपये की है। ${n} कितने रुपये की होंगी?`, big(Array(n).fill(em).join(' ')), p * n); },
  (rng) => { const a = int(1, 40, rng); let b = int(1, 40, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which is more money?', 'कौन सा ज़्यादा पैसा है?', '', o.map((x) => `${x} rupees`), o.indexOf(Math.max(a, b))); },
  (rng) => { const a = int(1, 40, rng); let b = int(1, 40, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which is less money?', 'कौन सा कम पैसा है?', '', o.map((x) => `${x} rupees`), o.indexOf(Math.min(a, b))); },
];

const C2_FRAC = [
  () => Q('What part is coloured?', 'कितना भाग रंगा हुआ है?', frac(2, 1), ['1/2', '1/4', '1/3'], 0),
  () => Q('What part is coloured?', 'कितना भाग रंगा हुआ है?', frac(4, 1), ['1/4', '1/2', '3/4'], 0),
  (rng) => mk('What part is coloured?', 'कितना भाग रंगा हुआ है?', frac(4, 3), '3/4', ['1/4', '1/2'], rng),
  () => Q('A pizza is cut into 2 equal parts. Each part is called a ...', 'एक पिज़्ज़ा 2 बराबर भागों में कटा है। हर भाग को क्या कहते हैं?', frac(2, 1), ['half', 'quarter'], 0),
  () => Q('A pizza is cut into 4 equal parts. Each part is called a ...', 'एक पिज़्ज़ा 4 बराबर भागों में कटा है। हर भाग को क्या कहते हैं?', frac(4, 1), ['half', 'quarter'], 1),
  () => N('How many halves make one whole?', 'कितने आधे मिलकर एक पूरा बनाते हैं?', frac(2, 2), 2),
  () => N('How many quarters make one whole?', 'कितनी चौथाई मिलकर एक पूरा बनाती हैं?', frac(4, 4), 4),
  (rng) => { const n = int(1, 20, rng) * 2; return N(`What is half of ${n}?`, `${n} का आधा कितना होता है?`, big(`½ of ${n}`), n / 2); },
  (rng) => { const n = int(1, 10, rng) * 4; return N(`What is one quarter of ${n}?`, `${n} का चौथाई कितना होता है?`, big(`¼ of ${n}`), n / 4); },
  (rng) => { const n = int(1, 10, rng) * 2; const [e, en] = pick(OBJ, rng);
    return N(`You have ${n} ${en}. You give half away. How many do you keep?`, `तुम्हारे पास ${n} चीज़ें हैं। आधी दे दीं। कितनी बचीं?`, dots(n, e), n / 2); },
  () => Q('Which is bigger, one half or one quarter?', 'कौन बड़ा है, आधा या चौथाई?', frac(2, 1) + frac(4, 1), ['1/2', '1/4'], 0),
  () => Q('Which is smaller, one half or one quarter?', 'कौन छोटा है, आधा या चौथाई?', frac(2, 1) + frac(4, 1), ['1/2', '1/4'], 1),
  (rng) => mk('Which fraction shows one half?', 'कौन सी भिन्न आधे को दिखाती है?', '', '1/2', ['1/4', '2/3', '1/3'], rng),
  (rng) => mk('Which fraction shows one quarter?', 'कौन सी भिन्न चौथाई को दिखाती है?', '', '1/4', ['1/2', '3/4', '1/3'], rng),
];

const OPPOSITES = [
  ['big', 'small'], ['hot', 'cold'], ['up', 'down'], ['day', 'night'], ['happy', 'sad'], ['hard', 'soft'], ['fast', 'slow'],
  ['open', 'shut'], ['tall', 'short'], ['full', 'empty'], ['in', 'out'], ['wet', 'dry'], ['light', 'dark'], ['clean', 'dirty'],
  ['young', 'old'], ['thick', 'thin'], ['go', 'stop'], ['front', 'back'], ['left', 'right'], ['near', 'far'], ['good', 'bad'],
  ['yes', 'no'], ['early', 'late'], ['rich', 'poor'], ['sweet', 'sour'], ['strong', 'weak'], ['laugh', 'cry'], ['win', 'lose'],
  ['buy', 'sell'], ['push', 'pull'], ['first', 'last'], ['black', 'white'],
];
const OPP_AVOID = new Set(['short', 'old']); // ambiguous when asked backwards
const ALL_OPP = [...new Set(OPPOSITES.flat())];
const C2_OPPOSITE = [
  (rng) => { let q; let ans; do { const [a, b] = pick(OPPOSITES, rng); [q, ans] = rng() < 0.5 ? [a, b] : [b, a]; } while (OPP_AVOID.has(q));
    return mk(`What is the opposite of ${q}?`, `${q} का उल्टा क्या है?`, '', ans, shuffle(ALL_OPP.filter((x) => x !== ans && x !== q), rng), rng); },
  (rng) => { let q; let ans; do { const [a, b] = pick(OPPOSITES, rng); [q, ans] = rng() < 0.5 ? [a, b] : [b, a]; } while (OPP_AVOID.has(q));
    return mk(`Choose the word that means the opposite of "${q}".`, `"${q}" के उल्टे अर्थ वाला शब्द चुनो।`, '', ans, shuffle(ALL_OPP.filter((x) => x !== ans && x !== q), rng), rng); },
];

/* =====================================================================
   CLASS 3
   ===================================================================== */
const distinct3 = (rng) => { const d = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], rng); if (d[0] === 0) [d[0], d[1]] = [d[1], d[0]]; return d.slice(0, 3); };
const PLACES = [['hundreds', 'सैकड़े'], ['tens', 'दहाई'], ['ones', 'इकाई']];
const C3_PLACE = [
  (rng) => { const d = distinct3(rng); const n = d[0] * 100 + d[1] * 10 + d[2]; const p = int(0, 2, rng); const o = shuffle(d, rng);
    return Q(`In ${n}, which digit is in the ${PLACES[p][0]} place?`, `${n} में ${PLACES[p][1]} के स्थान पर कौन सा अंक है?`, big(String(n)), o.map(String), o.indexOf(d[p])); },
  (rng) => { const h = int(1, 9, rng); const t = int(0, 9, rng); const o = int(0, 9, rng);
    return N(`${h} hundreds, ${t} tens and ${o} ones make which number?`, `${h} सैकड़ा, ${t} दहाई और ${o} इकाई से कौन सी संख्या बनती है?`, blocks(h, t, o), h * 100 + t * 10 + o); },
  (rng) => { const n = int(100, 999, rng); return N(`What is the tens digit of ${n}?`, `${n} में दहाई का अंक क्या है?`, big(String(n)), Math.floor(n / 10) % 10); },
  (rng) => { const n = int(100, 999, rng); return N(`What is the hundreds digit of ${n}?`, `${n} में सैकड़े का अंक क्या है?`, big(String(n)), Math.floor(n / 100)); },
  (rng) => { const a = int(100, 998, rng); let b = int(100, 998, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which number is greater?', 'कौन सी संख्या बड़ी है?', '', o.map(String), o.indexOf(Math.max(a, b))); },
  (rng) => { const a = int(100, 998, rng); let b = int(100, 998, rng); if (a === b) b = a + 1; const o = shuffle([a, b], rng);
    return Q('Which number is smaller?', 'कौन सी संख्या छोटी है?', '', o.map(String), o.indexOf(Math.min(a, b))); },
  (rng) => { const n = int(100, 889, rng); return N(`What is 10 more than ${n}?`, `${n} से 10 ज़्यादा कितना होता है?`, big(String(n)), n + 10); },
  (rng) => { const n = int(100, 889, rng); return N(`What is 100 more than ${n}?`, `${n} से 100 ज़्यादा कितना होता है?`, big(String(n)), n + 100); },
  (rng) => { const d = distinct3(rng); const n = d[0] * 100 + d[1] * 10 + d[2]; const p = int(0, 2, rng);
    return N(`What is the value of ${d[p]} in ${n}?`, `${n} में ${d[p]} का मान क्या है?`, big(String(n)), d[p] * [100, 10, 1][p]); },
];

const C3_CLOCK = [
  (rng) => { const h = int(1, 12, rng); const m = pick([0, 15, 30, 45], rng); const others = [0, 15, 30, 45].filter((x) => x !== m);
    return mk('What time is it?', 'कितने बजे हैं?', clock(h, m), hm(h, m), [hm(w12(h + 1), m), hm(h, pick(others, rng)), hm(w12(h - 1), m)], rng); },
  (rng) => { const h = int(1, 12, rng); const m = pick([15, 30, 45], rng);
    return mk('What time is it?', 'कितने बजे हैं?', clock(h, m), hm(h, m), [hm(w12(h + 1), m), hm(h, 60 - m === 30 ? 15 : 60 - m), hm(h, 0)], rng); },
  (rng) => { const h = int(3, 11, rng); return mk(`Half past ${h} is written as ...`, `साढ़े ${h} बजे को घड़ी के समय में कैसे लिखते हैं?`, '', hm(h, 30), [hm(w12(h + 1), 30), hm(h, 15), hm(h, 45)], rng); },
  (rng) => { const h = int(1, 12, rng); return mk(`Quarter past ${h} is written as ...`, `सवा ${h} बजे को घड़ी के समय में कैसे लिखते हैं?`, '', hm(h, 15), [hm(h, 45), hm(h, 30), hm(w12(h + 1), 15)], rng); },
  (rng) => { const h = int(2, 12, rng); return mk(`Quarter to ${h} is written as ...`, `पौने ${h} बजे को घड़ी के समय में कैसे लिखते हैं?`, '', hm(w12(h - 1), 45), [hm(h, 45), hm(h, 15), hm(w12(h - 1), 15)], rng); },
  (rng) => { const h = int(1, 12, rng); const m = pick([15, 30, 45], rng);
    return N(`How many minutes pass from ${h}:00 to ${hm(h, m)}?`, `${h}:00 से ${hm(h, m)} तक कितने मिनट बीतते हैं?`, clock(h, m), m); },
  () => N('How many minutes are in half an hour?', 'आधे घंटे में कितने मिनट होते हैं?', big('½ hour'), 30),
  () => N('How many minutes are in a quarter of an hour?', 'चौथाई घंटे में कितने मिनट होते हैं?', big('¼ hour'), 15),
  () => N('How many minutes are in one hour?', 'एक घंटे में कितने मिनट होते हैं?', big('1 hour'), 60),
  () => N('How many minutes are in three quarters of an hour?', 'पौन घंटे में कितने मिनट होते हैं?', big('¾ hour'), 45),
  (rng) => { const h = int(1, 12, rng); return N(`It is ${h}:30. How many minutes until ${w12(h + 1)}:00?`, `अभी ${h}:30 बजे हैं। ${w12(h + 1)}:00 बजने में कितने मिनट हैं?`, clock(h, 30), 30); },
];

const C3_FRAC = [
  (rng) => { const p = int(3, 8, rng); let s = int(1, p - 1, rng); if (s * 2 === p) s = s === 1 ? 2 : s - 1; if (s >= p) s = 1;
    const wrongs = [`${p - s}/${p}`, `${s}/${p + 1}`, `${s + 1}/${p}`];
    return mk('What fraction is coloured?', 'कितनी भिन्न रंगी हुई है?', frac(p, s), `${s}/${p}`, wrongs, rng); },
  (rng) => { const p = int(2, 8, rng); const s = int(1, p - 1, rng); return N('How many equal parts are there in all?', 'कुल कितने बराबर भाग हैं?', frac(p, s), p); },
  (rng) => { const p = int(2, 8, rng); const s = int(1, p - 1, rng); return N('How many parts are coloured?', 'कितने भाग रंगे हुए हैं?', frac(p, s), s); },
  (rng) => { const p = int(4, 12, rng); const e = int(1, p - 1, rng);
    return N(`A pizza has ${p} slices. You eat ${e}. How many slices are left?`, `एक पिज़्ज़े में ${p} टुकड़े हैं। तुमने ${e} खा लिए। कितने टुकड़े बचे?`, big(`🍕 ${p} − ${e}`), p - e); },
  (rng) => { const d = shuffle([2, 3, 4, 5, 6, 8], rng).slice(0, 2); const [x, y] = d; const o = shuffle([x, y], rng);
    return Q('Which is bigger?', 'कौन बड़ा है?', frac(x, 1) + frac(y, 1), o.map((v) => `1/${v}`), o.indexOf(Math.min(x, y))); },
  (rng) => { const d = shuffle([2, 3, 4, 5, 6, 8], rng).slice(0, 2); const [x, y] = d; const o = shuffle([x, y], rng);
    return Q('Which is smaller?', 'कौन छोटा है?', frac(x, 1) + frac(y, 1), o.map((v) => `1/${v}`), o.indexOf(Math.max(x, y))); },
  (rng) => { const p = pick([2, 3, 4, 5, 6, 8], rng); return mk(`In the fraction 1/${p}, what does the bottom number ${p} tell us?`, `भिन्न 1/${p} में नीचे की संख्या ${p} क्या बताती है?`, '', 'All the equal parts', ['The coloured parts', 'The number of pizzas'], rng); },
  (rng) => { const p = pick([2, 3, 4, 5, 6, 8], rng); const s = int(1, p - 1, rng); return mk(`Which fraction means ${s} out of ${p} equal parts?`, `${p} में से ${s} बराबर भाग को कौन सी भिन्न दिखाती है?`, '', `${s}/${p}`, [`${p}/${s}`, `${s}/${p + 1}`, `${p - s}/${p}`], rng); },
];

const C3_PERIM = [
  (rng) => { const w = int(2, 8, rng); const h = int(2, 6, rng); return N(`This rectangle is ${w} long and ${h} wide. What is its perimeter?`, `इस आयत की लंबाई ${w} और चौड़ाई ${h} है। उसका परिमाप कितना है?`, rectSides(w, h), 2 * (w + h)); },
  (rng) => { const w = int(2, 8, rng); const h = int(2, 6, rng); const p = 2 * (w + h);
    return mk(`A rectangle is ${w} long and ${h} wide. What is its perimeter?`, `एक आयत की लंबाई ${w} और चौड़ाई ${h} है। उसका परिमाप कितना है?`, rectSides(w, h), String(p), [String(w * h), String(w + h), String(p + 2)], rng); },
  (rng) => { const s = int(2, 9, rng); return N(`A square has all 4 sides equal to ${s}. What is its perimeter?`, `एक वर्ग की चारों भुजाएँ ${s} की हैं। उसका परिमाप कितना है?`, rectSides(s, s), 4 * s); },
  (rng) => { const a = int(2, 9, rng); const b = int(2, 9, rng); const c = Math.min(a + b - 1, int(2, 9, rng));
    return N(`A triangle has sides ${a}, ${b} and ${c}. What is its perimeter?`, `एक त्रिभुज की भुजाएँ ${a}, ${b} और ${c} हैं। उसका परिमाप कितना है?`, big(`${a} + ${b} + ${c}`), a + b + c); },
  (rng) => { const s = int(2, 9, rng); return N(`A square has a perimeter of ${4 * s}. How long is each side?`, `एक वर्ग का परिमाप ${4 * s} है। उसकी हर भुजा कितनी लंबी है?`, big(`4 × ? = ${4 * s}`), s); },
  (rng) => { const w = int(2, 8, rng); const h = int(2, 6, rng); 
    return N(`A rectangular garden is ${w} long and ${h} wide. A fence goes all the way around it. How long is the fence?`, `एक आयताकार बगीचा ${w} लंबा और ${h} चौड़ा है। उसके चारों ओर बाड़ लगानी है। बाड़ कितनी लंबी होगी?`, rectSides(w, h), 2 * (w + h)); },
];

const PLURALS_I = ['कुर्सी', 'तितली', 'टोपी', 'रोटी', 'बकरी', 'लड़की', 'बिल्ली', 'घड़ी', 'थाली', 'मछली', 'खिड़की'];
const PLURALS_C = ['किताब', 'मेज़', 'सड़क', 'आँख', 'रात', 'बात', 'पतंग', 'गेंद', 'कमीज़', 'दीवार'];
const PLURALS_A = ['लड़का', 'घोड़ा', 'कमरा', 'कुत्ता', 'केला', 'बच्चा', 'लोटा', 'तारा', 'पंखा', 'झंडा', 'चूहा', 'पत्ता', 'गमला'];
const PLURALS_Y = ['गुड़िया', 'चिड़िया'];
const pluralOf = (w, rng) => {
  if (PLURALS_A.includes(w)) { const s = w.slice(0, -1); return [`${s}े`, [`${s}ाएँ`, `${s}ू`]]; }
  if (PLURALS_I.includes(w)) { const s = w.slice(0, -1); return [`${s}ियाँ`, [`${s}े`, `${s}ू`]]; }
  if (PLURALS_Y.includes(w)) { const s = w.slice(0, -1); return [`${s}ाँ`, [`${w}ें`, `${s}े`]]; }
  return [`${w}ें`, [`${w}े`, `${w}ियाँ`]];
};
const ALL_PLURAL = [...PLURALS_A, ...PLURALS_I, ...PLURALS_C, ...PLURALS_Y];
const C3_PLURAL = [
  (rng) => { const w = pick(ALL_PLURAL, rng); const [c, wr] = pluralOf(w, rng); return mk('', `${w} का बहुवचन क्या है?`, '', c, wr, rng); },
  (rng) => { const w = pick(ALL_PLURAL, rng); const [c, wr] = pluralOf(w, rng); return mk('', `"${w}" एकवचन है। इसका बहुवचन चुनो।`, '', c, wr, rng); },
];

export const BANKS = {
  'n-count': NURSERY_COUNT, 'n-moreless': NURSERY_MORELESS, 'n-shapes': NURSERY_SHAPES,
  'k-order': KG_ORDER, 'k-add': KG_ADD, 'k-sub': KG_SUB, 'k-vowels': KG_VOWELS, 'k-swar': KG_SWAR,
  'c1-place': C1_PLACE, 'c1-evenodd': C1_EVENODD, 'c1-skip': C1_SKIP, 'c1-clock': C1_CLOCK, 'c1-rhyme': C1_RHYME, 'c1-vilom': C1_VILOM,
  'c2-groups': C2_GROUPS, 'c2-share': C2_SHARE, 'c2-money': C2_MONEY, 'c2-frac': C2_FRAC, 'c2-opposite': C2_OPPOSITE,
  'c3-place': C3_PLACE, 'c3-clock': C3_CLOCK, 'c3-frac': C3_FRAC, 'c3-perim': C3_PERIM, 'c3-plural': C3_PLURAL,
};
