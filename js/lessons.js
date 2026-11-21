// Lesson content. Every lesson is a short chapter taught by Chiku the chick 🐥.
//
// Step types:
//   T  teach   – explanation + picture, then "Next"
//   C  count   – tap each picture to count it (not scored)
//   Q  choose  – pick the right option (scored on first try)
//   N  type    – type a number on the keypad (scored on first try)
// `say` is English, `hi` is Hindi; either may be '' for single-language lessons.
// Keep `say`/`hi` free of emoji: they are read aloud.

import { BANKS, shuffle } from './lesson-bank.js';
import {
  dots, addPic, subPic, big, cmp, seq, chips, pairs, blocks, groups, array,
  plates, coins, frac, clock, shape, rectSides, triangle345,
} from './visuals.js';

const T = (say, hi, vis = '') => ({ t: 'teach', say, hi, vis });
const C = (n, pic, say, hi) => ({ t: 'count', n, pic, say, hi });
const Q = (say, hi, vis, opts, ans) => ({ t: 'choose', say, hi, vis, opts, ans });
const N = (say, hi, vis, ans) => ({ t: 'type', say, hi, vis, ans });

const sm = (kind) => shape(kind, 64);
const EVEN_ODD = ['Even', 'Odd'];
const VC = ['Vowel', 'Consonant'];
const AB = ['A', 'B'];

export const LESSONS = [
  /* ===================== NURSERY ===================== */
  {
    id: 'n-count', level: 'nursery', subject: 'maths', icon: '🔢', title: 'Let\'s Count!', hi: 'चलो गिनें!',
    steps: [
      T('Hi! I am Chiku. Let us count together!', 'नमस्ते! मैं चीकू हूँ। चलो साथ-साथ गिनें!', dots(3, '🍎')),
      C(3, '🍎', 'Tap each apple to count it.', 'हर सेब को छूकर गिनो।'),
      C(5, '🐥', 'Now count the chicks.', 'अब चूज़ों को गिनो।'),
      Q('How many stars?', 'कितने तारे हैं?', dots(4, '⭐'), ['3', '4', '5'], 1),
      Q('How many fish?', 'कितनी मछलियाँ हैं?', dots(6, '🐟'), ['5', '6', '7'], 1),
      N('Count the balloons and type the number.', 'गुब्बारे गिनकर संख्या लिखो।', dots(7, '🎈'), 7),
    ],
  },
  {
    id: 'n-moreless', level: 'nursery', subject: 'maths', icon: '⚖️', title: 'More or Less', hi: 'ज़्यादा या कम',
    steps: [
      T('Some groups have MORE and some have LESS.', 'किसी समूह में ज़्यादा और किसी में कम चीज़ें होती हैं।', cmp(5, 2, '🍎')),
      Q('Which group has MORE apples?', 'किस समूह में ज़्यादा सेब हैं?', cmp(5, 2, '🍎'), AB, 0),
      Q('Which group has LESS bananas?', 'किस समूह में कम केले हैं?', cmp(1, 4, '🍌'), AB, 0),
      Q('Which group has MORE stars?', 'किस समूह में ज़्यादा तारे हैं?', cmp(2, 6, '⭐'), AB, 1),
      Q('Are both groups the same?', 'क्या दोनों समूह बराबर हैं?', cmp(3, 3, '🐟'), ['Same', 'Different'], 0),
      Q('Which group has LESS balloons?', 'किस समूह में कम गुब्बारे हैं?', cmp(6, 3, '🎈'), AB, 1),
    ],
  },
  {
    id: 'n-shapes', level: 'nursery', subject: 'maths', icon: '🔷', title: 'Shapes Around Us', hi: 'आकार पहचानो',
    steps: [
      T('A circle is round, like a ball.', 'गोला गेंद की तरह गोल होता है।', shape('circle')),
      T('A square has 4 equal sides.', 'वर्ग की चारों भुजाएँ बराबर होती हैं।', shape('square')),
      T('A triangle has 3 sides.', 'त्रिभुज की 3 भुजाएँ होती हैं।', shape('triangle')),
      T('A rectangle has 4 sides: two long and two short.', 'आयत की 4 भुजाएँ होती हैं: दो लंबी और दो छोटी।', shape('rect')),
      Q('Which one is a triangle?', 'त्रिभुज कौन सा है?', '', [sm('square'), sm('triangle'), sm('circle')], 1),
      Q('Which one is a circle?', 'गोला कौन सा है?', '', [sm('triangle'), sm('circle'), sm('rect')], 1),
      Q('How many sides does a square have?', 'वर्ग की कितनी भुजाएँ होती हैं?', shape('square', 80), ['3', '4', '5'], 1),
    ],
  },

  /* ===================== KG ===================== */
  {
    id: 'k-order', level: 'kg', subject: 'maths', icon: '↔️', title: 'Before, After, Between', hi: 'पहले, बाद, बीच में',
    steps: [
      T('Numbers come in order. 5 comes after 4 and before 6.', 'संख्याएँ क्रम में आती हैं। 5, 4 के बाद और 6 से पहले आता है।', seq([3, 4, 5, 6, 7], 5)),
      Q('What comes AFTER 7?', '7 के बाद कौन सी संख्या आती है?', seq([5, 6, 7, '?']), ['6', '8', '9'], 1),
      Q('What comes BEFORE 10?', '10 से पहले कौन सी संख्या आती है?', seq(['?', 10]), ['9', '11', '8'], 0),
      Q('What comes BETWEEN 3 and 5?', '3 और 5 के बीच में कौन सी संख्या है?', seq([3, '?', 5]), ['2', '4', '6'], 1),
      N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq([4, 5, '?', 7, 8]), 6),
      N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq([7, '?', 9, 10]), 8),
    ],
  },
  {
    id: 'k-add', level: 'kg', subject: 'maths', icon: '➕', title: 'Joining Is Adding', hi: 'मिलाना यानी जोड़ना',
    steps: [
      T('Joining groups together is called ADDING.', 'समूहों को मिलाना जोड़ना कहलाता है।', addPic(2, 3, '🍎')),
      T('2 plus 3 equals 5. We write 2 + 3 = 5.', 'दो जमा तीन बराबर पाँच। हम लिखते हैं 2 + 3 = 5।', big('2 + 3 = 5')),
      Q('2 + 2 = ?', '2 + 2 कितना होता है?', addPic(2, 2, '🐥'), ['3', '4', '5'], 1),
      Q('3 + 1 = ?', '3 + 1 कितना होता है?', addPic(3, 1, '🎈'), ['4', '5', '2'], 0),
      N('4 + 3 = ?', '4 + 3 कितना होता है?', addPic(4, 3, '⭐'), 7),
      N('5 + 2 = ?', '5 + 2 कितना होता है?', addPic(5, 2, '🍓'), 7),
    ],
  },
  {
    id: 'k-sub', level: 'kg', subject: 'maths', icon: '➖', title: 'Taking Away', hi: 'निकालना यानी घटाना',
    steps: [
      T('Taking away is called SUBTRACTING. There are 5 birds and 2 fly away.', 'निकालने को घटाना कहते हैं। 5 चिड़ियाँ थीं और 2 उड़ गईं।', subPic(5, 2, '🐦')),
      T('5 minus 2 equals 3. We write 5 − 2 = 3.', 'पाँच घटा दो बराबर तीन। हम लिखते हैं 5 − 2 = 3।', big('5 − 2 = 3')),
      Q('4 − 1 = ?', '4 − 1 कितना होता है?', subPic(4, 1, '🍪'), ['2', '3', '5'], 1),
      Q('6 − 2 = ?', '6 − 2 कितना होता है?', subPic(6, 2, '🍎'), ['4', '3', '8'], 0),
      N('7 − 3 = ?', '7 − 3 कितना होता है?', subPic(7, 3, '🎈'), 4),
      N('9 − 5 = ?', '9 − 5 कितना होता है?', subPic(9, 5, '⭐'), 4),
    ],
  },
  {
    id: 'k-vowels', level: 'kg', subject: 'english', icon: '🔤', title: 'Vowels', hi: 'स्वर अक्षर',
    steps: [
      T('A, E, I, O and U are called vowels. All the other letters are consonants.', 'A, E, I, O और U स्वर कहलाते हैं। बाकी सब अक्षर व्यंजन हैं।', chips(['A', 'E', 'I', 'O', 'U'])),
      Q('Which one is a vowel?', 'इनमें स्वर कौन सा है?', '', ['B', 'E', 'K'], 1),
      Q('Which one is a vowel?', 'इनमें स्वर कौन सा है?', '', ['M', 'T', 'O'], 2),
      Q('Which one is NOT a vowel?', 'इनमें कौन सा स्वर नहीं है?', '', ['A', 'U', 'D'], 2),
      Q('Apple starts with a ...', 'Apple किससे शुरू होता है?', big('🍎'), VC, 0),
      Q('Ball starts with a ...', 'Ball किससे शुरू होता है?', big('⚽'), VC, 1),
    ],
  },
  {
    id: 'k-swar', level: 'kg', subject: 'hindi', icon: 'अ', title: 'स्वर पहचानो', hi: 'स्वर पहचानो',
    steps: [
      T('', 'अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः — ये सब स्वर हैं।', chips(['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ'])),
      Q('', 'इनमें स्वर कौन सा है?', '', ['क', 'आ', 'म'], 1),
      Q('', 'आम किस स्वर से शुरू होता है?', big('🥭'), ['अ', 'आ', 'ई'], 1),
      Q('', 'उल्लू किस स्वर से शुरू होता है?', big('🦉'), ['ऊ', 'उ', 'ओ'], 1),
      Q('', 'ऊन किस स्वर से शुरू होता है?', big('🧶'), ['ऊ', 'उ', 'औ'], 0),
      Q('', 'इनमें व्यंजन कौन सा है?', '', ['ए', 'ग', 'ओ'], 1),
    ],
  },

  /* ===================== CLASS 1 ===================== */
  {
    id: 'c1-place', level: 'c1', subject: 'maths', icon: '🧱', title: 'Tens and Ones', hi: 'दहाई और इकाई',
    steps: [
      T('Every number is made of tens and ones. Ten ones make one ten.', 'हर संख्या दहाई और इकाई से बनती है। दस इकाई मिलकर एक दहाई बनती हैं।', blocks(0, 1, 0)),
      T('23 means 2 tens and 3 ones.', '23 यानी 2 दहाई और 3 इकाई।', blocks(0, 2, 3)),
      Q('How many tens are in 45?', '45 में कितनी दहाई हैं?', big('45'), ['4', '5', '9'], 0),
      Q('Which number do these blocks show?', 'ये ब्लॉक कौन सी संख्या दिखाते हैं?', blocks(0, 3, 6), ['63', '36', '9'], 1),
      N('5 tens and 2 ones make which number?', '5 दहाई और 2 इकाई से कौन सी संख्या बनती है?', blocks(0, 5, 2), 52),
      N('How many ones are in 78?', '78 में कितनी इकाई हैं?', big('78'), 8),
    ],
  },
  {
    id: 'c1-evenodd', level: 'c1', subject: 'maths', icon: '👯', title: 'Even and Odd', hi: 'सम और विषम',
    steps: [
      T('Even numbers make pairs with nothing left over. 6 makes 3 pairs.', 'सम संख्याओं के जोड़े बन जाते हैं और कुछ नहीं बचता। 6 के 3 जोड़े बनते हैं।', pairs(6, '🍎')),
      T('Odd numbers always have one left over. 7 makes 3 pairs and 1 extra.', 'विषम संख्याओं में एक बच जाता है। 7 के 3 जोड़े बनते हैं और 1 बच जाता है।', pairs(7, '🍎')),
      T('Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.', 'सम संख्याएँ 0, 2, 4, 6, 8 पर खत्म होती हैं। विषम संख्याएँ 1, 3, 5, 7, 9 पर।', chips(['0', '2', '4', '6', '8'])),
      Q('Is 8 even or odd?', '8 सम है या विषम?', big('8'), EVEN_ODD, 0),
      Q('Is 13 even or odd?', '13 सम है या विषम?', big('13'), EVEN_ODD, 1),
      Q('Which number is even?', 'इनमें सम संख्या कौन सी है?', '', ['11', '14', '17'], 1),
      Q('Which number is odd?', 'इनमें विषम संख्या कौन सी है?', '', ['20', '25', '30'], 1),
    ],
  },
  {
    id: 'c1-skip', level: 'c1', subject: 'maths', icon: '🦘', title: 'Skip Counting', hi: 'छलाँग लगाकर गिनो',
    steps: [
      T('Skip count by 2s: 2, 4, 6, 8, 10.', 'दो-दो की छलाँग लगाओ: 2, 4, 6, 8, 10।', seq([2, 4, 6, 8, 10])),
      T('Skip count by 5s: 5, 10, 15, 20, 25.', 'पाँच-पाँच की छलाँग: 5, 10, 15, 20, 25।', seq([5, 10, 15, 20, 25])),
      T('Skip count by 10s: 10, 20, 30, 40, 50.', 'दस-दस की छलाँग: 10, 20, 30, 40, 50।', seq([10, 20, 30, 40, 50])),
      N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq([2, 4, 6, '?']), 8),
      N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq([5, 10, 15, '?']), 20),
      Q('What comes next?', 'अगली संख्या कौन सी है?', seq([10, 20, 30, '?']), ['35', '40', '50'], 1),
      N('Type the missing number.', 'छूटी हुई संख्या लिखो।', seq([10, 20, 30, 40, '?']), 50),
    ],
  },
  {
    id: 'c1-clock', level: 'c1', subject: 'maths', icon: '🕒', title: 'Reading the Clock', hi: 'घड़ी देखना',
    steps: [
      T('The short hand shows the hour. When the long hand points to 12, it is o\'clock. This clock shows 3 o\'clock.', 'छोटी सुई घंटा बताती है। जब बड़ी सुई 12 पर हो तो पूरे बजे होते हैं। यह घड़ी 3 बजे दिखा रही है।', clock(3, 0)),
      T('This clock shows 7 o\'clock.', 'यह घड़ी 7 बजे दिखा रही है।', clock(7, 0)),
      Q('What time is it?', 'कितने बजे हैं?', clock(5, 0), ['4 o\'clock', '5 o\'clock', '6 o\'clock'], 1),
      Q('What time is it?', 'कितने बजे हैं?', clock(9, 0), ['9 o\'clock', '3 o\'clock', '12 o\'clock'], 0),
      Q('What time is it?', 'कितने बजे हैं?', clock(12, 0), ['6 o\'clock', '12 o\'clock', '1 o\'clock'], 1),
      N('What hour does the short hand show? Type the number.', 'छोटी सुई कौन सा घंटा दिखा रही है? संख्या लिखो।', clock(2, 0), 2),
    ],
  },
  {
    id: 'c1-rhyme', level: 'c1', subject: 'english', icon: '🎶', title: 'Rhyming Words', hi: 'तुकबंदी वाले शब्द',
    steps: [
      T('Words that sound the same at the end rhyme. Cat rhymes with hat.', 'जिन शब्दों के अंत की आवाज़ एक जैसी होती है, वे तुकबंदी वाले शब्द कहलाते हैं। Cat और hat की तुक मिलती है।', big('🐱 🎩')),
      Q('Which word rhymes with cat?', 'cat से किसकी तुक मिलती है?', big('🐱'), ['hat', 'dog', 'cup'], 0),
      Q('Which word rhymes with sun?', 'sun से किसकी तुक मिलती है?', big('☀️'), ['run', 'pen', 'bag'], 0),
      Q('Which word rhymes with bee?', 'bee से किसकी तुक मिलती है?', big('🐝'), ['tree', 'cow', 'hen'], 0),
      Q('Which word rhymes with star?', 'star से किसकी तुक मिलती है?', big('⭐'), ['car', 'moon', 'tree'], 0),
      Q('Which word rhymes with ball?', 'ball से किसकी तुक मिलती है?', big('⚽'), ['wall', 'bat', 'book'], 0),
    ],
  },
  {
    id: 'c1-vilom', level: 'c1', subject: 'hindi', icon: '↔️', title: 'विलोम शब्द', hi: 'विलोम शब्द',
    steps: [
      T('', 'उल्टे अर्थ वाले शब्दों को विलोम शब्द कहते हैं। जैसे: दिन का विलोम रात।', big('☀️ ↔ 🌙')),
      Q('', 'ऊपर का विलोम क्या है?', '', ['नीचे', 'आगे', 'पीछे'], 0),
      Q('', 'बड़ा का विलोम क्या है?', '', ['छोटा', 'मोटा', 'लंबा'], 0),
      Q('', 'गरम का विलोम क्या है?', '', ['ठंडा', 'नरम', 'सख्त'], 0),
      Q('', 'अच्छा का विलोम क्या है?', '', ['बुरा', 'सच्चा', 'प्यारा'], 0),
      Q('', 'हँसना का विलोम क्या है?', '', ['रोना', 'गाना', 'खेलना'], 0),
    ],
  },

  /* ===================== CLASS 2 ===================== */
  {
    id: 'c2-groups', level: 'c2', subject: 'maths', icon: '✖️', title: 'Groups Make Multiplication', hi: 'समूह से गुणा',
    steps: [
      T('Multiplication means equal groups. Here are 3 groups of 4 apples.', 'गुणा का मतलब है बराबर समूह। यहाँ 4-4 सेबों के 3 समूह हैं।', groups(3, 4, '🍎')),
      T('3 groups of 4 is 4 + 4 + 4 = 12. We write 3 × 4 = 12.', '4 के 3 समूह यानी 4 + 4 + 4 = 12। हम लिखते हैं 3 × 4 = 12।', big('3 × 4 = 12')),
      T('We can also see it as rows and columns. 3 rows of 4 make 12.', 'इसे पंक्ति और स्तंभ में भी देख सकते हैं। 4 की 3 पंक्तियों में 12 होते हैं।', array(3, 4, '🔵')),
      Q('2 groups of 5. How many in all?', '5 के 2 समूह। कुल कितने हुए?', groups(2, 5, '⭐'), ['7', '10', '12'], 1),
      N('3 groups of 3. What is 3 × 3?', '3 के 3 समूह। 3 × 3 कितना होता है?', groups(3, 3, '🍪'), 9),
      N('4 groups of 2. What is 4 × 2?', '2 के 4 समूह। 4 × 2 कितना होता है?', groups(4, 2, '🎈'), 8),
      N('5 groups of 3. What is 5 × 3?', '3 के 5 समूह। 5 × 3 कितना होता है?', groups(5, 3, '🍓'), 15),
    ],
  },
  {
    id: 'c2-share', level: 'c2', subject: 'maths', icon: '🍪', title: 'Sharing Is Division', hi: 'बाँटना यानी भाग',
    steps: [
      T('Division means sharing equally. 12 cookies shared among 3 friends: each friend gets 4.', 'भाग का मतलब है बराबर बाँटना। 12 कुकीज़ 3 दोस्तों में बाँटें तो हर एक को 4 मिलती हैं।', plates(12, 3, '🍪')),
      T('12 divided by 3 equals 4. We write 12 ÷ 3 = 4.', '12 भाग 3 बराबर 4। हम लिखते हैं 12 ÷ 3 = 4।', big('12 ÷ 3 = 4')),
      Q('Share 10 sweets between 2 friends. How many does each get?', '10 मिठाइयाँ 2 दोस्तों में बाँटीं। हर एक को कितनी मिलीं?', plates(10, 2, '🍬'), ['4', '5', '6'], 1),
      N('15 ÷ 3 = ?', '15 ÷ 3 कितना होता है?', plates(15, 3, '🍎'), 5),
      N('20 ÷ 4 = ?', '20 ÷ 4 कितना होता है?', plates(20, 4, '⭐'), 5),
      N('18 ÷ 2 = ?', '18 ÷ 2 कितना होता है?', big('18 ÷ 2'), 9),
    ],
  },
  {
    id: 'c2-money', level: 'c2', subject: 'maths', icon: '₹', title: 'Money Time', hi: 'पैसों का हिसाब',
    steps: [
      T('In India we use rupees. These are coins of 1, 2, 5 and 10 rupees.', 'भारत में हम रुपये का इस्तेमाल करते हैं। ये 1, 2, 5 और 10 रुपये के सिक्के हैं।', coins([1, 2, 5, 10])),
      Q('5 rupees plus 2 rupees is how much?', '5 रुपये और 2 रुपये मिलाकर कितने हुए?', coins([5, 2]), ['6 rupees', '7 rupees', '8 rupees'], 1),
      Q('Which is more money?', 'कौन सा ज़्यादा पैसा है?', '', ['10 rupees', '5 rupees'], 0),
      N('10 rupees plus 5 rupees. How many rupees?', '10 रुपये और 5 रुपये। कुल कितने रुपये?', coins([10, 5]), 15),
      N('You have 20 rupees and buy a toy for 12 rupees. How many rupees are left?', 'तुम्हारे पास 20 रुपये हैं और 12 रुपये का खिलौना खरीदा। कितने रुपये बचे?', big('20 − 12'), 8),
      N('One pencil costs 5 rupees. How much do 2 pencils cost?', 'एक पेंसिल 5 रुपये की है। 2 पेंसिल कितने रुपये की होंगी?', big('✏️ ✏️'), 10),
    ],
  },
  {
    id: 'c2-frac', level: 'c2', subject: 'maths', icon: '🍕', title: 'Half and Quarter', hi: 'आधा और चौथाई',
    steps: [
      T('Half means 2 equal parts. One part is one half, written 1 over 2.', 'आधा यानी 2 बराबर भाग। एक भाग को एक बटा दो यानी आधा कहते हैं।', frac(2, 1)),
      T('A quarter means 4 equal parts. One part is one quarter, written 1 over 4.', 'चौथाई यानी 4 बराबर भाग। एक भाग को एक बटा चार यानी चौथाई कहते हैं।', frac(4, 1)),
      Q('What part is coloured?', 'कितना भाग रंगा हुआ है?', frac(2, 1), ['1/2', '1/4', '1/3'], 0),
      Q('What part is coloured?', 'कितना भाग रंगा हुआ है?', frac(4, 1), ['1/4', '1/2', '3/4'], 0),
      Q('Which is bigger, one half or one quarter?', 'कौन बड़ा है, आधा या चौथाई?', frac(2, 1) + frac(4, 1), ['1/2', '1/4'], 0),
      Q('2 parts out of 4 is the same as ...', '4 में से 2 भाग किसके बराबर है?', frac(4, 2), ['1/2', '1/4', '3/4'], 0),
    ],
  },
  {
    id: 'c2-opposite', level: 'c2', subject: 'english', icon: '🔁', title: 'Opposite Words', hi: 'विपरीत शब्द',
    steps: [
      T('Opposite words have the opposite meaning. Hot is the opposite of cold.', 'विपरीत शब्दों के अर्थ उल्टे होते हैं। Hot का उल्टा cold है।', big('🔥 ↔ ❄️')),
      Q('What is the opposite of big?', 'big का उल्टा क्या है?', '', ['small', 'tall', 'fat'], 0),
      Q('What is the opposite of hot?', 'hot का उल्टा क्या है?', '', ['cold', 'warm', 'red'], 0),
      Q('What is the opposite of up?', 'up का उल्टा क्या है?', '', ['down', 'left', 'under'], 0),
      Q('What is the opposite of day?', 'day का उल्टा क्या है?', '', ['night', 'sun', 'morning'], 0),
      Q('What is the opposite of happy?', 'happy का उल्टा क्या है?', '', ['sad', 'angry', 'sleepy'], 0),
    ],
  },

  /* ===================== CLASS 3 ===================== */
  {
    id: 'c3-place', level: 'c3', subject: 'maths', icon: '💯', title: 'Hundreds, Tens, Ones', hi: 'सैकड़ा, दहाई, इकाई',
    steps: [
      T('One hundred is ten tens. Big numbers have hundreds, tens and ones.', 'सौ यानी दस दहाई। बड़ी संख्याओं में सैकड़ा, दहाई और इकाई होती हैं।', blocks(1, 0, 0)),
      T('342 is 3 hundreds, 4 tens and 2 ones.', '342 यानी 3 सैकड़ा, 4 दहाई और 2 इकाई।', blocks(3, 4, 2)),
      Q('In 507, which digit is in the hundreds place?', '507 में सैकड़े के स्थान पर कौन सा अंक है?', big('507'), ['5', '0', '7'], 0),
      N('2 hundreds, 6 tens and 1 one make which number?', '2 सैकड़ा, 6 दहाई और 1 इकाई से कौन सी संख्या बनती है?', blocks(2, 6, 1), 261),
      N('What is the tens digit of 482?', '482 में दहाई का अंक क्या है?', big('482'), 8),
      Q('Which number is greater?', 'कौन सी संख्या बड़ी है?', '', ['345', '354'], 1),
    ],
  },
  {
    id: 'c3-clock', level: 'c3', subject: 'maths', icon: '⏰', title: 'Half Past and Quarter Past', hi: 'साढ़े और सवा बजे',
    steps: [
      T('When the long hand points to 6, it is half past. That is 30 minutes. This clock shows half past 4.', 'जब बड़ी सुई 6 पर हो तो साढ़े बजे होते हैं, यानी 30 मिनट। यह घड़ी साढ़े चार बजे दिखा रही है।', clock(4, 30)),
      T('When the long hand points to 3, it is quarter past. That is 15 minutes. This clock shows quarter past 8.', 'जब बड़ी सुई 3 पर हो तो सवा बजे होते हैं, यानी 15 मिनट। यह घड़ी सवा आठ बजे दिखा रही है।', clock(8, 15)),
      T('When the long hand points to 9, it is quarter to the next hour. That is 45 minutes. This clock shows quarter to 7.', 'जब बड़ी सुई 9 पर हो तो पौन बजे होते हैं, यानी 45 मिनट। यह घड़ी पौने सात बजे दिखा रही है।', clock(6, 45)),
      Q('What time is it?', 'कितने बजे हैं?', clock(2, 30), ['2:30', '3:30', '2:15'], 0),
      Q('What time is it?', 'कितने बजे हैं?', clock(5, 15), ['5:15', '3:25', '5:30'], 0),
      Q('What time is it?', 'कितने बजे हैं?', clock(10, 45), ['10:15', '9:45', '10:45'], 2),
      N('How many minutes are in half an hour?', 'आधे घंटे में कितने मिनट होते हैं?', big('½ hour'), 30),
    ],
  },
  {
    id: 'c3-frac', level: 'c3', subject: 'maths', icon: '🥧', title: 'Fractions', hi: 'भिन्न',
    steps: [
      T('A fraction shows part of a whole. The bottom number counts all the equal parts. The top number counts the coloured parts. Here 3 out of 4 parts are coloured.', 'भिन्न किसी पूरे का एक भाग दिखाती है। नीचे की संख्या सभी बराबर भाग गिनती है। ऊपर की संख्या रंगे हुए भाग गिनती है। यहाँ 4 में से 3 भाग रंगे हैं।', frac(4, 3)),
      Q('What fraction is coloured?', 'कितनी भिन्न रंगी हुई है?', frac(5, 2), ['2/5', '3/5', '2/3'], 0),
      Q('What fraction is coloured?', 'कितनी भिन्न रंगी हुई है?', frac(8, 3), ['3/8', '5/8', '3/5'], 0),
      Q('Which is bigger, one half or one third?', 'कौन बड़ा है, आधा या एक तिहाई?', frac(2, 1) + frac(3, 1), ['1/2', '1/3'], 0),
      N('A pizza has 8 slices. You eat 3 slices. How many slices are left?', 'एक पिज़्ज़े में 8 टुकड़े हैं। तुमने 3 खा लिए। कितने टुकड़े बचे?', frac(8, 3), 5),
      Q('Which fraction means half?', 'कौन सी भिन्न आधे को दिखाती है?', '', ['1/2', '1/4', '2/3'], 0),
    ],
  },
  {
    id: 'c3-perim', level: 'c3', subject: 'maths', icon: '📐', title: 'Perimeter', hi: 'परिमाप',
    steps: [
      T('Perimeter is the distance all the way around a shape. Add up all the sides.', 'परिमाप किसी आकृति के चारों ओर की कुल लंबाई होती है। सभी भुजाओं को जोड़ो।', rectSides(5, 3)),
      N('This rectangle is 5 long and 3 wide. Perimeter is 5 + 3 + 5 + 3. What is it?', 'इस आयत की लंबाई 5 और चौड़ाई 3 है। परिमाप 5 + 3 + 5 + 3 होगा। कितना?', rectSides(5, 3), 16),
      N('A square has all 4 sides equal to 4. What is its perimeter?', 'एक वर्ग की चारों भुजाएँ 4 की हैं। उसका परिमाप कितना है?', rectSides(4, 4), 16),
      N('A triangle has sides 3, 4 and 5. What is its perimeter?', 'एक त्रिभुज की भुजाएँ 3, 4 और 5 हैं। उसका परिमाप कितना है?', triangle345(), 12),
      Q('A rectangle is 6 long and 2 wide. What is its perimeter?', 'एक आयत की लंबाई 6 और चौड़ाई 2 है। उसका परिमाप कितना है?', rectSides(6, 2), ['12', '16', '8'], 1),
    ],
  },
  {
    id: 'c3-plural', level: 'c3', subject: 'hindi', icon: '📚', title: 'एक से अनेक', hi: 'एक से अनेक',
    steps: [
      T('', 'एक के लिए एकवचन और एक से ज़्यादा के लिए बहुवचन। जैसे: लड़का का बहुवचन लड़के।', big('👦 → 👦👦')),
      Q('', 'लड़का का बहुवचन क्या है?', '', ['लड़के', 'लड़कियाँ', 'लड़की'], 0),
      Q('', 'किताब का बहुवचन क्या है?', '', ['किताबें', 'किताबा', 'किताबी'], 0),
      Q('', 'घोड़ा का बहुवचन क्या है?', '', ['घोड़े', 'घोड़ी', 'घोड़ू'], 0),
      Q('', 'तितली का बहुवचन क्या है?', '', ['तितलियाँ', 'तितले', 'तितलू'], 0),
      Q('', 'कुर्सी का बहुवचन क्या है?', '', ['कुर्सियाँ', 'कुर्से', 'कुर्सू'], 0),
    ],
  },
];

export const SUBJECTS = [
  { id: 'maths', en: 'Maths', hi: 'गणित', icon: '🧮' },
  { id: 'english', en: 'English', hi: 'अंग्रेज़ी', icon: '🔤' },
  { id: 'hindi', en: 'Hindi', hi: 'हिंदी', icon: 'अ' },
];

/** Scored questions in one play of a lesson (hand-written ones first, then fresh generated ones). */
export const QUESTIONS_PER_LESSON = 28;

/**
 * The steps for one play of a lesson: the teaching/counting steps, the lesson's own questions,
 * then randomly generated ones (no repeats) up to QUESTIONS_PER_LESSON.
 */
export function buildSteps(L, rng = Math.random) {
  const isQ = (s) => s.t === 'choose' || s.t === 'type';
  const lead = L.steps.filter((s) => !isQ(s));
  const hand = L.steps.filter(isQ);
  const gens = BANKS[L.id] || [];
  const key = (s) => `${s.say}|${s.hi}|${s.vis}|${s.opts ? s.opts.join(',') : s.ans}`;
  const seen = new Set(hand.map(key));
  const extra = [];
  let order = [];
  for (let tries = 0; tries < 800 && gens.length && hand.length + extra.length < QUESTIONS_PER_LESSON; tries++) {
    if (!order.length) order = shuffle(gens, rng); // cycle through every question type before repeating one
    const s = order.pop()(rng);
    const k = key(s);
    if (!seen.has(k)) { seen.add(k); extra.push(s); }
  }
  return [...lead, ...hand, ...extra];
}
