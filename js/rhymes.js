// Rhymes, class-wise: 5 Hindi + 5 English for each of Nursery, KG, Class 1, 2, 3.
//
// English: traditional nursery rhymes (public domain).
// Hindi: "चंदा मामा" is a traditional folk lullaby; all others are original rhymes written for this
//        project, because well-known modern Hindi rhymes are film songs / copyrighted poems.
//        Have a Hindi teacher review them before launch.
//
// Row format: [title, emoji, lines[]]

export const LEVELS = [
  { id: 'nursery', en: 'Nursery', hi: 'नर्सरी' },
  { id: 'kg', en: 'KG', hi: 'केजी' },
  { id: 'c1', en: 'Class 1', hi: 'कक्षा 1' },
  { id: 'c2', en: 'Class 2', hi: 'कक्षा 2' },
  { id: 'c3', en: 'Class 3', hi: 'कक्षा 3' },
];

const DATA = {
  nursery: {
    hi: [
      ['चंदा मामा', '🌙', ['चंदा मामा दूर के', 'पुए पकाएँ बूर के', 'आप खाएँ थाली में', 'मुन्ने को दें प्याली में', 'प्याली गई टूट', 'मुन्ना गया रूठ']],
      ['हाथी आया', '🐘', ['हाथी आया, हाथी आया', 'लंबी सूँड़ हिलाता आया', 'धम-धम, धम-धम चलता जाए', 'बच्चों को खूब हँसाता आया']],
      ['तितली रानी', '🦋', ['तितली रानी, तितली रानी', 'कितनी सुंदर, कितनी प्यारी', 'रंग-बिरंगे पंख सजाए', 'फूलों की तुम हो दुलारी']],
      ['मुर्गा बोला', '🐓', ['कुकड़ू-कूँ, कुकड़ू-कूँ, मुर्गा बोला', 'सूरज ने भी आँखों को खोला', 'उठो-उठो सब बच्चे प्यारे', 'फैल गए हैं अब उजियारे']],
      ['मेरी गुड़िया', '👧', ['मेरी गुड़िया प्यारी-प्यारी', 'लाल फ्रॉक है उसकी न्यारी', 'लोरी गाकर रोज़ सुलाऊँ', 'सुबह-सुबह फिर उसे जगाऊँ']],
    ],
    en: [
      ['Twinkle, Twinkle, Little Star', '⭐', ['Twinkle, twinkle, little star,', 'How I wonder what you are!', 'Up above the world so high,', 'Like a diamond in the sky.', 'Twinkle, twinkle, little star,', 'How I wonder what you are!']],
      ['Baa, Baa, Black Sheep', '🐑', ['Baa, baa, black sheep, have you any wool?', 'Yes sir, yes sir, three bags full.', 'One for the master, one for the dame,', 'And one for the little boy who lives down the lane.']],
      ['Pat-a-Cake', '🎂', ['Pat-a-cake, pat-a-cake, baker\'s man,', 'Bake me a cake as fast as you can;', 'Pat it, and prick it, and mark it with B,', 'And put it in the oven for baby and me.']],
      ['Humpty Dumpty', '🥚', ['Humpty Dumpty sat on a wall,', 'Humpty Dumpty had a great fall.', 'All the king\'s horses and all the king\'s men', 'Couldn\'t put Humpty together again.']],
      ['Rain, Rain, Go Away', '🌧️', ['Rain, rain, go away,', 'Come again another day.', 'Little children want to play,', 'Rain, rain, go away.']],
    ],
  },
  kg: {
    hi: [
      ['नन्ही मछली', '🐟', ['नन्ही मछली तैरती जाए', 'पानी में वह खेल दिखाए', 'कभी ऊपर, कभी नीचे आए', 'बच्चों के मन को वह भाए']],
      ['छम-छम बारिश', '🌧️', ['छम-छम, छम-छम बरसे पानी', 'गाए चिड़िया मीठी बानी', 'कागज़ की मैं नाव बनाऊँ', 'पानी में उसको तैराऊँ']],
      ['चिड़िया रानी', '🐦', ['चीं-चीं, चीं-चीं चिड़िया आई', 'चोंच में दाना भर कर लाई', 'बच्चों को फिर दाना खिलाया', 'नन्हे बच्चों ने गाना गाया']],
      ['रसीला आम', '🥭', ['पीला-पीला आम रसीला', 'मुझको भाता आम रसीला', 'गर्मी में जब बाज़ार आता', 'सबके मन को बहुत लुभाता']],
      ['मिट्ठू तोता', '🦜', ['हरा-हरा एक तोता प्यारा', 'लाल चोंच है, सबसे न्यारा', 'मिट्ठू-मिट्ठू बोले बोली', 'बच्चों की वह करे ठिठोली']],
    ],
    en: [
      ['Jack and Jill', '⛰️', ['Jack and Jill went up the hill', 'To fetch a pail of water.', 'Jack fell down and broke his crown,', 'And Jill came tumbling after.']],
      ['Hickory Dickory Dock', '🐭', ['Hickory, dickory, dock,', 'The mouse ran up the clock.', 'The clock struck one,', 'The mouse ran down,', 'Hickory, dickory, dock.']],
      ['Itsy Bitsy Spider', '🕷️', ['The itsy bitsy spider climbed up the waterspout.', 'Down came the rain and washed the spider out.', 'Out came the sun and dried up all the rain,', 'And the itsy bitsy spider climbed up the spout again.']],
      ['Little Miss Muffet', '🥣', ['Little Miss Muffet sat on a tuffet,', 'Eating her curds and whey;', 'Along came a spider,', 'Who sat down beside her,', 'And frightened Miss Muffet away.']],
      ['Hey Diddle Diddle', '🐄', ['Hey diddle diddle,', 'The cat and the fiddle,', 'The cow jumped over the moon;', 'The little dog laughed', 'To see such fun,', 'And the dish ran away with the spoon.']],
    ],
  },
  c1: {
    hi: [
      ['मेरा स्कूल', '🏫', ['सुबह-सुबह मैं उठ जाता हूँ', 'बस्ता लेकर स्कूल जाता हूँ', 'टीचर जी को नमस्ते करता', 'अ-आ, इ-ई मैं हूँ पढ़ता', 'मिलकर सबके साथ मैं खेलूँ', 'मीठी-मीठी बातें बोलूँ']],
      ['सात दिन', '📅', ['सोम-मंगल-बुध की बारी', 'फिर गुरुवार करे तैयारी', 'शुक्र, शनि और रविवार', 'सात दिनों का है परिवार']],
      ['बंदर मामा', '🐒', ['बंदर मामा, बंदर मामा', 'पहने कुरता और पजामा', 'पेड़ पे चढ़कर केले खाए', 'सबको अपने करतब दिखाए']],
      ['माँ की गोदी', '👩‍👧', ['माँ की गोदी सबसे प्यारी', 'माँ की लोरी सबसे न्यारी', 'माँ जब सर पे हाथ फिराती', 'मीठी नींद मुझे आ जाती']],
      ['रंग-बिरंगे फल', '🍎', ['सेब लाल है, केला पीला', 'अंगूर हरा है, आम रसीला', 'संतरा नारंगी, जामुन काला', 'रोज़ फल खाओ, बनो निराला']],
    ],
    en: [
      ['Mary Had a Little Lamb', '🐑', ['Mary had a little lamb,', 'Its fleece was white as snow;', 'And everywhere that Mary went', 'The lamb was sure to go.', 'It followed her to school one day,', 'Which was against the rule;', 'It made the children laugh and play', 'To see a lamb at school.']],
      ['Row, Row, Row Your Boat', '🚣', ['Row, row, row your boat,', 'Gently down the stream.', 'Merrily, merrily, merrily, merrily,', 'Life is but a dream.']],
      ['Old MacDonald Had a Farm', '🚜', ['Old MacDonald had a farm, E-I-E-I-O!', 'And on his farm he had a cow, E-I-E-I-O!', 'With a moo-moo here and a moo-moo there,', 'Here a moo, there a moo, everywhere a moo-moo,', 'Old MacDonald had a farm, E-I-E-I-O!']],
      ['Little Boy Blue', '🎺', ['Little Boy Blue, come blow your horn,', 'The sheep\'s in the meadow, the cow\'s in the corn;', 'But where is the boy who looks after the sheep?', 'He\'s under a haystack, fast asleep.']],
      ['Pussy Cat, Pussy Cat', '🐱', ['Pussy cat, pussy cat, where have you been?', 'I\'ve been to London to look at the queen.', 'Pussy cat, pussy cat, what did you there?', 'I frightened a little mouse under her chair.']],
    ],
  },
  c2: {
    hi: [
      ['पेड़ लगाओ', '🌳', ['आओ मिलकर पेड़ लगाएँ', 'धरती को हरा-भरा बनाएँ', 'पेड़ हमें देते फल-फूल', 'इन्हें न काटो, मत करो भूल', 'साफ़ हवा और ठंडी छाया', 'सब पेड़ों से हमने पाया']],
      ['छुक-छुक रेलगाड़ी', '🚂', ['छुक-छुक, छुक-छुक रेल चली', 'सीटी बजाती आगे बढ़ी', 'खेत, नदी और पर्वत आए', 'देख-देख हम खुश हो जाएँ', 'स्टेशन आया, गाड़ी रुकी', 'यात्रियों की भीड़ उमड़ पड़ी']],
      ['गिनती गाओ', '🔢', ['एक से दस तक गिनती गाएँ', 'उँगली पर हम गिनते जाएँ', 'एक, दो, तीन, चार और पाँच', 'आओ मिलकर करें हम नाच', 'छह, सात, आठ, नौ और दस', 'गिनती पूरी, मन में रस']],
      ['हमारा देश', '🇮🇳', ['सबसे प्यारा देश हमारा', 'भारत माँ का रूप है न्यारा', 'तीन रंग का झंडा लहराए', 'हम सबको एकता सिखाए']],
      ['सूरज दादा', '☀️', ['सूरज दादा, सूरज दादा', 'रोज़ सुबह तुम आते हो', 'अँधेरा सारा दूर भगाकर', 'सारी दुनिया चमकाते हो']],
    ],
    en: [
      ['London Bridge Is Falling Down', '🌉', ['London Bridge is falling down,', 'Falling down, falling down.', 'London Bridge is falling down,', 'My fair lady.', 'Build it up with iron bars,', 'Iron bars, iron bars.', 'Build it up with iron bars,', 'My fair lady.']],
      ['Little Bo-Peep', '👒', ['Little Bo-Peep has lost her sheep,', 'And doesn\'t know where to find them;', 'Leave them alone, and they\'ll come home,', 'Wagging their tails behind them.']],
      ['Jack Be Nimble', '🕯️', ['Jack be nimble,', 'Jack be quick,', 'Jack jump over', 'The candlestick.']],
      ['One, Two, Buckle My Shoe', '👟', ['One, two, buckle my shoe;', 'Three, four, knock at the door;', 'Five, six, pick up sticks;', 'Seven, eight, lay them straight;', 'Nine, ten, a big fat hen.']],
      ['Hot Cross Buns', '🍞', ['Hot cross buns! Hot cross buns!', 'One a penny, two a penny,', 'Hot cross buns!', 'If you have no daughters,', 'Give them to your sons;', 'One a penny, two a penny,', 'Hot cross buns!']],
    ],
  },
  c3: {
    hi: [
      ['अच्छी आदतें', '🌞', ['सुबह सवेरे जल्दी जागो', 'आलस छोड़ो, आगे भागो', 'रोज़ नहाओ, दाँत चमकाओ', 'हाथ धोकर खाना खाओ', 'बड़ों को आदर, सबसे प्यार', 'सच बोलो, रखो अच्छा व्यवहार', 'मन लगाकर पढ़ना-लिखना', 'यही है जीवन का गहना']],
      ['जल बचाओ', '💧', ['पानी है अनमोल रतन', 'इसे बचाओ, करो जतन', 'नल खुला मत छोड़ो भाई', 'इसमें है सबकी भलाई', 'बूँद-बूँद से भरता सागर', 'जल से ही है जीवन सुंदर', 'कल के लिए आज बचाओ', 'सबको यह संदेश सुनाओ']],
      ['ऋतुएँ', '🌦️', ['गर्मी आई, आम खिलाए', 'ठंडा शरबत सबको भाए', 'बरखा आई, बादल गरजे', 'बूँदें टप-टप-टप-टप बरसे', 'सर्दी आई, ओढ़ो कंबल', 'कँपकँपाए ठंड से हर पल', 'ऋतुएँ आतीं बारी-बारी', 'हर ऋतु की है शान निराली']],
      ['नन्ही चींटी', '🐜', ['नन्ही चींटी, छोटी जान', 'दाना ले चढ़ने की ठान', 'गिरी बार-बार बेचारी', 'पर न मानी हिम्मत हारी', 'कोशिश करती रही वह हर बार', 'आख़िर चढ़ गई दीवार', 'सीख यही है, मेरे भाई', 'मेहनत करने में है भलाई']],
      ['पुस्तक मेरी साथी', '📚', ['पुस्तक मेरी सच्ची साथी', 'ज्ञान की जलाती है बाती', 'परियों की कहानी सुनाती', 'सच्ची बातें भी सिखलाती', 'रोज़ पढ़ूँ मैं एक कहानी', 'बन जाऊँ मैं सबसे ज्ञानी', 'पढ़ना-लिखना जो अपनाए', 'सबके दिल में जगह बनाए']],
    ],
    en: [
      ['Sing a Song of Sixpence', '👑', ['Sing a song of sixpence,', 'A pocket full of rye;', 'Four and twenty blackbirds', 'Baked in a pie.', 'When the pie was opened,', 'The birds began to sing;', 'Wasn\'t that a dainty dish', 'To set before the king?', 'The king was in his counting-house,', 'Counting out his money;', 'The queen was in the parlour,', 'Eating bread and honey.']],
      ['Mary, Mary, Quite Contrary', '🌷', ['Mary, Mary, quite contrary,', 'How does your garden grow?', 'With silver bells and cockle shells,', 'And pretty maids all in a row.']],
      ['Monday\'s Child', '🗓️', ['Monday\'s child is fair of face,', 'Tuesday\'s child is full of grace,', 'Wednesday\'s child is full of woe,', 'Thursday\'s child has far to go,', 'Friday\'s child is loving and giving,', 'Saturday\'s child works hard for a living,', 'But the child that is born on the Sabbath day', 'Is bonny and blithe and good and gay.']],
      ['Thirty Days Hath September', '📆', ['Thirty days hath September,', 'April, June, and November;', 'All the rest have thirty-one,', 'Excepting February alone,', 'Which has twenty-eight days clear,', 'And twenty-nine in each leap year.']],
      ['Wee Willie Winkie', '🌙', ['Wee Willie Winkie runs through the town,', 'Upstairs and downstairs in his nightgown,', 'Rapping at the window, crying through the lock,', 'Are the children all in bed, for it\'s eight o\'clock?']],
    ],
  },
};

export const RHYMES = LEVELS.flatMap((L) =>
  ['hi', 'en'].flatMap((lang) =>
    DATA[L.id][lang].map(([title, art, lines], i) => ({
      id: `rh-${L.id}-${lang}-${i + 1}`,
      level: L.id,
      lang,
      speechLang: lang === 'hi' ? 'hi-IN' : 'en-IN',
      title,
      art,
      lines,
    })),
  ),
);
