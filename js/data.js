// Content for Akshar Aangan.
// Row format: [letter, word, romanisation, english meaning, art, approxArt?]
// `art` is an emoji placeholder; `approxArt` marks rows that need custom illustrations later.

const EN = [
  ['A', 'Apple', '', '', '🍎'], ['B', 'Ball', '', '', '⚽'], ['C', 'Cat', '', '', '🐱'],
  ['D', 'Dog', '', '', '🐶'], ['E', 'Elephant', '', '', '🐘'], ['F', 'Fish', '', '', '🐟'],
  ['G', 'Grapes', '', '', '🍇'], ['H', 'Hat', '', '', '🎩'], ['I', 'Ice cream', '', '', '🍦'],
  ['J', 'Juice', '', '', '🧃'], ['K', 'Kite', '', '', '🪁'], ['L', 'Lion', '', '', '🦁'],
  ['M', 'Mango', '', '', '🥭'], ['N', 'Nest', '', '', '🪺'], ['O', 'Orange', '', '', '🍊'],
  ['P', 'Parrot', '', '', '🦜'], ['Q', 'Queen', '', '', '👸'], ['R', 'Rabbit', '', '', '🐰'],
  ['S', 'Sun', '', '', '☀️'], ['T', 'Tiger', '', '', '🐯'], ['U', 'Umbrella', '', '', '☂️'],
  ['V', 'Van', '', '', '🚐'], ['W', 'Watch', '', '', '⌚'], ['X', 'Xylophone', '', '', '🎶', true],
  ['Y', 'Yo-yo', '', '', '🪀'], ['Z', 'Zebra', '', '', '🦓'],
];

const SWAR_ROWS = [
  ['अ', 'अनार', 'anaar', 'Pomegranate', '🍎', true],
  ['आ', 'आम', 'aam', 'Mango', '🥭'],
  ['इ', 'इमली', 'imli', 'Tamarind', '🌰', true],
  ['ई', 'ईख', 'eekh', 'Sugarcane', '🌾', true],
  ['उ', 'उल्लू', 'ullu', 'Owl', '🦉'],
  ['ऊ', 'ऊन', 'oon', 'Wool', '🧶'],
  ['ऋ', 'ऋषि', 'rishi', 'Sage', '🧘', true],
  ['ए', 'एक', 'ek', 'One', '1️⃣'],
  ['ऐ', 'ऐनक', 'ainak', 'Spectacles', '👓'],
  ['ओ', 'ओस', 'os', 'Dew', '💧'],
  ['औ', 'औरत', 'aurat', 'Woman', '👩'],
  ['अं', 'अंगूर', 'angoor', 'Grapes', '🍇'],
  ['अः', null, '', '', '✨'],
];

const VYANJAN_ROWS = [
  ['क', 'कबूतर', 'kabootar', 'Pigeon', '🕊️'],
  ['ख', 'खरगोश', 'khargosh', 'Rabbit', '🐰'],
  ['ग', 'गमला', 'gamla', 'Flower pot', '🪴'],
  ['घ', 'घर', 'ghar', 'House', '🏠'],
  ['ङ', null, '', '', '✨'],
  ['च', 'चम्मच', 'chammach', 'Spoon', '🥄'],
  ['छ', 'छाता', 'chhaata', 'Umbrella', '☂️'],
  ['ज', 'जहाज', 'jahaaz', 'Ship', '🚢'],
  ['झ', 'झंडा', 'jhanda', 'Flag', '🚩'],
  ['ञ', null, '', '', '✨'],
  ['ट', 'टमाटर', 'tamaatar', 'Tomato', '🍅'],
  ['ठ', 'ठेला', 'thela', 'Cart', '🛒', true],
  ['ड', 'डाकिया', 'daakiya', 'Postman', '📮', true],
  ['ढ', 'ढोल', 'dhol', 'Drum', '🥁'],
  ['ण', null, '', '', '✨'],
  ['त', 'तरबूज', 'tarbooz', 'Watermelon', '🍉'],
  ['थ', 'थैला', 'thaila', 'Bag', '👜'],
  ['द', 'दरवाज़ा', 'darwaza', 'Door', '🚪'],
  ['ध', 'धनुष', 'dhanush', 'Bow', '🏹'],
  ['न', 'नल', 'nal', 'Tap', '🚰'],
  ['प', 'पतंग', 'patang', 'Kite', '🪁'],
  ['फ', 'फूल', 'phool', 'Flower', '🌸'],
  ['ब', 'बतख', 'batakh', 'Duck', '🦆'],
  ['भ', 'भालू', 'bhaaloo', 'Bear', '🐻'],
  ['म', 'मछली', 'machhli', 'Fish', '🐟'],
  ['य', 'यान', 'yaan', 'Rocket', '🚀', true],
  ['र', 'रेल', 'rail', 'Train', '🚂'],
  ['ल', 'लड़का', 'ladka', 'Boy', '👦'],
  ['व', 'वायुयान', 'vaayuyaan', 'Aeroplane', '✈️'],
  ['श', 'शेर', 'sher', 'Lion', '🦁'],
  ['ष', 'षट्कोण', 'shatkon', 'Hexagon', '⬢', true],
  ['स', 'सेब', 'seb', 'Apple', '🍎'],
  ['ह', 'हाथी', 'haathi', 'Elephant', '🐘'],
  ['क्ष', 'क्षमा', 'kshama', 'Sorry / forgive', '🙏', true],
  ['त्र', 'त्रिशूल', 'trishool', 'Trident', '🔱'],
  ['ज्ञ', 'ज्ञान', 'gyaan', 'Knowledge', '📚', true],
];


// How each Hindi letter is written in English. Capital letters (Ta, Tha, Da, Dha, Na, Sha) are the "hard" sounds
// made with the tongue curled back; small letters (ta, tha, da, dha, na, sa) are the soft ones.
export const ROMAN = {
  'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'अं': 'am', 'अः': 'ah',
  'क': 'ka', 'ख': 'kha', 'ग': 'ga', 'घ': 'gha', 'ङ': 'nga', 'च': 'cha', 'छ': 'chha', 'ज': 'ja', 'झ': 'jha', 'ञ': 'nya',
  'ट': 'Ta', 'ठ': 'Tha', 'ड': 'Da', 'ढ': 'Dha', 'ण': 'Na', 'त': 'ta', 'थ': 'tha', 'द': 'da', 'ध': 'dha', 'न': 'na',
  'प': 'pa', 'फ': 'pha', 'ब': 'ba', 'भ': 'bha', 'म': 'ma', 'य': 'ya', 'र': 'ra', 'ल': 'la', 'व': 'va',
  'श': 'sha', 'ष': 'Sha', 'स': 'sa', 'ह': 'ha', 'क्ष': 'ksha', 'त्र': 'tra', 'ज्ञ': 'gya',
};
// More sounds: letters with a dot underneath (nukta, used for Urdu/English sounds) and joined letters (conjuncts).
export const EXTRA = [
  ['क़', 'qa'], ['ख़', 'khha'], ['ग़', 'ghha'], ['ज़', 'za'], ['फ़', 'fa'], ['ड़', 'Ra'], ['ढ़', 'Rha'],
  ['श्र', 'shra'], ['द्य', 'dya'], ['द्व', 'dva'], ['स्त', 'sta'], ['स्न', 'sna'], ['प्र', 'pra'], ['क्र', 'kra'], ['ग्र', 'gra'], ['ब्र', 'bra'],
  ['क्क', 'kka'], ['त्त', 'tta'], ['न्न', 'nna'], ['म्म', 'mma'], ['ल्ल', 'lla'], ['स्स', 'ssa'],
];
/** 'ka' -> 'k' (the consonant on its own, without the built-in "a"). */
export const stemOf = (rom) => (rom.length > 1 && rom.endsWith('a') && !/^[aeiou]/.test(rom) ? rom.slice(0, -1) : rom);
export const MATRA_ROMAN = ['a', 'aa', 'i', 'ee', 'u', 'oo', 'e', 'ai', 'o', 'au', 'am', 'ah'];

const pad = (n) => String(n + 1).padStart(2, '0');

function build(rows, prefix, lang, label) {
  return rows.map(([letter, word, rom, en, art, approx], i) => ({
    id: `${prefix}-${pad(i)}`,
    letter,
    word,
    rom,
    en,
    art,
    approx: !!approx,
    lang,
    sound: lang === 'hi-IN' ? ROMAN[letter] || '' : '',
    // Text used by browser speech until a recorded MP3 exists for this id.
    phrase: word
      ? lang === 'hi-IN'
        ? `${letter}. ${letter} से ${word}.`
        : `${letter}. ${letter} for ${word}.`
      : letter,
    label,
  }));
}

export const SETS = {
  english: {
    title: 'English ABC', hi: 'A B C', lang: 'en-IN',
    items: build(EN, 'en', 'en-IN', 'English'),
  },
  swar: {
    title: 'Swar', hi: 'स्वर', lang: 'hi-IN',
    items: build(SWAR_ROWS, 'sw', 'hi-IN', 'Swar'),
  },
  vyanjan: {
    title: 'Vyanjan', hi: 'व्यंजन', lang: 'hi-IN',
    items: build(VYANJAN_ROWS, 'vy', 'hi-IN', 'Vyanjan'),
  },
};

// Matras for barakhadi. `sign` is appended to the consonant ('' = inherent अ).
export const MATRAS = [
  { sign: '', name: 'अ' }, { sign: 'ा', name: 'आ' }, { sign: 'ि', name: 'इ' },
  { sign: 'ी', name: 'ई' }, { sign: 'ु', name: 'उ' }, { sign: 'ू', name: 'ऊ' },
  { sign: 'े', name: 'ए' }, { sign: 'ै', name: 'ऐ' }, { sign: 'ो', name: 'ओ' },
  { sign: 'ौ', name: 'औ' }, { sign: 'ं', name: 'अं' }, { sign: 'ः', name: 'अः' },
];

export const CONSONANTS = VYANJAN_ROWS.map((r) => r[0]);
