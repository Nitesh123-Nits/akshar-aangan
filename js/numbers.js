// Numbers 1–100 and multiplication tables 1–20, in English and Hindi. Words work up to 99,999 (used by Maths).

const HI = [
  'शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस',
  'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस',
  'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस', 'तीस',
  'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस', 'चालीस',
  'इकतालीस', 'बयालीस', 'तैंतालीस', 'चौवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस', 'उनचास', 'पचास',
  'इक्यावन', 'बावन', 'तिरपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ', 'साठ',
  'इकसठ', 'बासठ', 'तिरसठ', 'चौंसठ', 'पैंसठ', 'छियासठ', 'सड़सठ', 'अड़सठ', 'उनहत्तर', 'सत्तर',
  'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी', 'अस्सी',
  'इक्यासी', 'बयासी', 'तिरासी', 'चौरासी', 'पचासी', 'छियासी', 'सत्तासी', 'अट्ठासी', 'नवासी', 'नब्बे',
  'इक्यानवे', 'बानवे', 'तिरानवे', 'चौरानवे', 'पचानवे', 'छियानवे', 'सत्तानवे', 'अट्ठानवे', 'निन्यानवे', 'सौ',
];

const EN_ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** English words for 0–99,999. */
export function enWord(n) {
  if (n < 20) return EN_ONES[n];
  if (n < 100) return EN_TENS[Math.floor(n / 10)] + (n % 10 ? `-${EN_ONES[n % 10]}` : '');
  if (n < 1000) {
    const rest = n % 100;
    return `${EN_ONES[Math.floor(n / 100)]} hundred${rest ? ` and ${enWord(rest)}` : ''}`;
  }
  if (n < 100000) {
    const rest = n % 1000;
    const joiner = rest && rest < 100 ? ' and ' : ' ';
    return `${enWord(Math.floor(n / 1000))} thousand${rest ? joiner + enWord(rest) : ''}`;
  }
  throw new RangeError(`enWord supports 0–99,999, got ${n}`);
}

/** Hindi words for 0–99,999 (100 is "सौ"; 101+ is "<n> सौ ..."; thousands use "हज़ार"). */
export function hiWord(n) {
  if (n <= 100) return HI[n];
  if (n < 1000) {
    const rest = n % 100;
    return `${HI[Math.floor(n / 100)]} सौ${rest ? ` ${HI[rest]}` : ''}`;
  }
  if (n < 100000) {
    const rest = n % 1000;
    return `${HI[Math.floor(n / 1000)]} हज़ार${rest ? ` ${hiWord(rest)}` : ''}`;
  }
  throw new RangeError(`hiWord supports 0–99,999, got ${n}`);
}

export const hiDigits = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

/* ---------- Numbers 1–100 ---------- */
export const NUMBERS = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  const en = enWord(n);
  const hi = hiWord(n);
  return {
    id: `nm-${String(n).padStart(3, '0')}`,
    letter: String(n),
    word: hi,
    rom: hiDigits(n),
    en,
    // up to 20 stars so a child can count what they see
    art: n <= 20 ? '⭐'.repeat(n) : '',
    artSmall: true,
    lang: 'hi-IN',
    phrase: `${en}. ${hi}.`,
    parts: [{ text: en, lang: 'en-IN' }, { text: hi, lang: 'hi-IN' }],
  };
});

/* ---------- Tables (पहाड़े) ---------- */
const EN_PLURAL = ['ones', 'twos', 'threes', 'fours', 'fives', 'sixes', 'sevens', 'eights', 'nines', 'tens'];
const EN_SINGULAR = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
// Traditional Hindi table words: एकम, दूनी, तिया, चौके, पंजे, छक्के, सते, अट्ठे, नवे, दहा
const HI_TABLE = ['एकम', 'दूनी', 'तिया', 'चौके', 'पंजे', 'छक्के', 'सते', 'अट्ठे', 'नवे', 'दहा'];

/** Ten rows for the table of `n`: n × 1 … n × 10, with spoken English and Hindi lines. */
export function tableRows(n) {
  return Array.from({ length: 10 }, (_, i) => {
    const m = i + 1;
    const p = n * m;
    const en =
      n === 1
        ? `one ${EN_SINGULAR[i]} is ${enWord(p)}`
        : `${enWord(n)} ${EN_PLURAL[i]} are ${enWord(p)}`;
    const hi = `${hiWord(n)} ${HI_TABLE[i]} ${hiWord(p)}`;
    return { n, m, p, en, hi };
  });
}
