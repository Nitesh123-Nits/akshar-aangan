// Songs, rhymes and learning videos.
//   kind 'audio' : a real recording played with the browser's audio player (free-licensed files on archive.org)
//   kind 'video' : one YouTube video, played in the official embedded player
//   kind 'list'  : a whole YouTube playlist or channel uploads list; "Next" moves through every video inside the site
// Nothing is copied: YouTube items stay with their creators. To add one, copy a video id (11 characters) or a
// playlist id (starts with PL or UU) into a list below, or use the "Add" button on the page (behind the parent check).
// Items that cannot be embedded are skipped automatically by the player.

const AI = 'https://archive.org/download';
const songbook = (n, title) => ({
  kind: 'audio', lang: 'en', icon: '🎶', title, by: "Baby's Songbook · LibriVox · public domain",
  src: `${AI}/babys_songbook_1102_librivox/babyssongbook_${String(n).padStart(2, '0')}_crane_64kb.mp3`,
});
const peter = (n, title) => ({
  kind: 'audio', lang: 'en', icon: '📖', title, by: 'Peter Patter Book of Nursery Rhymes · LibriVox · public domain',
  src: `${AI}/peter_patter_2103_librivox/peterpatternurseryrhymes_${String(n).padStart(2, '0')}_jackson.mp3`,
});

export const SONGS = [
  // Real audio recordings (sung)
  songbook(1, 'Girls and Boys'), songbook(2, 'The Mulberry Bush'), songbook(3, 'Oranges and Lemons'),
  songbook(4, "St. Paul's Steeple"), songbook(5, "My Lady's Garden"), songbook(6, 'Hickory Dickory Dock'),
  songbook(7, 'Baa! Baa! Black Sheep'), songbook(8, 'Polly Put the Kettle On'), songbook(9, 'Hot Cross Buns'),
  songbook(10, 'The Little Woman and the Pedlar'), songbook(11, 'The Little Disaster'), songbook(12, 'The Old Woman of Norwich'),
  songbook(13, 'Lucy Locket'), songbook(14, 'The North Wind and the Robin'),
  peter(1, 'Peter Patter rhymes: part 1 (recited)'), peter(2, 'Peter Patter rhymes: part 2 (recited)'),
  peter(3, 'Peter Patter rhymes: part 3 (recited)'), peter(4, 'Peter Patter rhymes: part 4 (recited)'),
  // Whole playlists: tap Next to go through all of them
  { kind: 'list', list: 'PLNsDW-5ZRaxna14wmoZutx8uPd189LbBB', lang: 'en', icon: '🎬', title: 'English nursery rhymes: playlist', by: 'Jingle Toons' },
  { kind: 'list', list: 'PLFOllrD7uK9FY81h9nlwD2B7m3B4r8ys2', lang: 'en', icon: '🎬', title: 'Popular children rhymes: playlist', by: 'Little BoBo · FlickBox' },
  { kind: 'list', list: 'PLcCZaVP-xWrwsLjG6Xpc8o-dT7CtqCizB', lang: 'en', icon: '🚌', title: 'Wheels on the Bus: playlist', by: 'CoComelon' },
  { kind: 'list', list: 'PLixG27jLUjdAcAytYTq6T0DD6vrpRCHq-', lang: 'hi', icon: '🎬', title: 'हिंदी कविताएँ: playlist', by: 'Jugnu Kids' },
  { kind: 'list', list: 'PLiCliKl1vdbybRyrrmbO5PU8Zh3V_qiJQ', lang: 'hi', icon: '🎬', title: 'Best of Hindi rhymes: playlist', by: 'Kids Channel India' },
  { kind: 'list', list: 'PLHRFifFQmAQ57OhL_UhLkGxJbejJ-ZkfF', lang: 'hi', icon: '🎬', title: 'Popular Hindi rhymes: playlist', by: 'Videogyan Hindi' },
  { kind: 'list', list: 'PLV5iLLq16YdqZWoC3xOIsDPJHUJCKv5_N', lang: 'hi', icon: '🎬', title: 'Hindi nursery rhymes: playlist' },
  // Single videos
  { kind: 'video', yt: 'yCjJyiqpAuU', lang: 'en', icon: '⭐', title: 'Twinkle Twinkle Little Star', by: 'Super Simple Songs' },
  { kind: 'video', yt: 'e_04ZrNroTo', lang: 'en', icon: '🚌', title: 'Wheels on the Bus', by: 'CoComelon' },
  { kind: 'video', yt: 'XqZsoesa55w', lang: 'en', icon: '🦈', title: 'Baby Shark Dance', by: 'Pinkfong' },
  { kind: 'video', yt: 'b051ktudQDQ', lang: 'en', icon: '🔤', title: 'ABC Song', by: 'Ms Rachel' },
  { kind: 'video', yt: 'jwRvkrBaggw', lang: 'en', icon: '🐮', title: 'Old MacDonald + Johny Johny Yes Papa' },
  { kind: 'video', yt: 'CUciBrtqFGM', lang: 'hi', icon: '🐟', title: 'मछली जल की रानी है', by: 'Jugnu Kids' },
  { kind: 'video', yt: '3TmenGNARDA', lang: 'hi', icon: '🐴', title: 'लकड़ी की काठी', by: 'Jugnu Kids' },
  { kind: 'video', yt: 'Rxq8aepJ1Vs', lang: 'hi', icon: '🌙', title: 'चंदा मामा दूर के', by: 'Zappy Toons' },
];

const V = (cat, yt, title, by) => ({ kind: 'video', yt, cat, title, ...(by ? { by } : {}) });
const L = (cat, list, title, by) => ({ kind: 'list', list, cat, icon: '▶▶', title, ...(by ? { by } : {}) });
const ICON = { maths: '🧮', abc: '🔤', rhymes: '🎵', hindi: 'अ', hrhymes: '🎶', stories: '📚', reasoning: '🧠', gk: '🌍' };

const RAW = [
  // ---- Maths: addition, subtraction, counting, tables, shapes, time ----
  V('maths', '0gi3l3JZ-4k', 'Addition for Grade 1: adding 1 to 20'), V('maths', 'SPY-Yi5brjE', 'Learn Addition for Kids (1 to 10)'),
  V('maths', 'K3fzAYLytgg', 'Addition for class 1: sums and word problems'), V('maths', '-ou9VvyJNOY', 'Learning to add with Dinosaurs'),
  V('maths', 'f6hKHmdlbPQ', 'Learn addition with apples'), V('maths', 'u2I2y05I-Dk', 'Basic addition: children’s maths lesson'),
  V('maths', 'c8_t_E5cG38', 'Math Whiz: subtraction song'), V('maths', 'grfW5Ij_psI', 'Take Away Song (subtraction)'),
  V('maths', 'j9t6cgJCw54', 'Subtract 1 song'), V('maths', 'zHgHCzQaGLI', 'I’m Learning Subtraction (10 to 0)', 'The Learning Station'),
  V('maths', 'aBg0cwmNPxg', 'Maths made easy: add, subtract, multiply, divide'), V('maths', 'dLOmZWzMfLY', 'Subtraction with Five Green Speckled Frogs'),
  V('maths', 'pKxC1nhjKyI', 'Learn counting 1 to 100 (English song)'), V('maths', 'niPz06NnWKk', 'Learn numbers 1 to 100 in English'),
  V('maths', 'EWrLRNx5sIQ', 'Counting 1 to 100 in English'), V('maths', 'U82HsBV3HIY', 'Count from 1 to 100 (song)'),
  V('maths', 'CI-xWIJ7Yoo', 'Count to 100 song for kids'), V('maths', '1loU56IzpjA', 'हिंदी गिनती 1 से 100'),
  V('maths', 'HYdCR6mbtdo', 'हिंदी गिनती 1 से 100 तक'), V('maths', 'sSql4_1CgN0', 'Learn Hindi numbers 1 to 100 (गिनती)'),
  V('maths', 'RGZgLXLrlvI', '1 से 100 तक गिनती'), V('maths', 'TFO-84Rtsa0', '1 से 100 तक गिनती (हिन्दी में)'),
  V('maths', 'EwCqXe35O58', 'Multiplication and division explained'), V('maths', 'YWR08-Z0C3s', 'Division using multiplication facts'),
  V('maths', 'D684OapsF_A', 'Multiplication and division for kids'), V('maths', 'yT15Bj3hUNE', 'Division and multiplication: grade 2'),
  V('maths', 'N82nieJyL8U', 'Multiplication and division fact families'), V('maths', 'oot9boeIcWg', 'Class 2 maths: multiplication and division'),
  V('maths', '4UPgmBROoS4', 'Times tables songs collection (2 to 10)'), V('maths', 'XrAhcTSVfhI', 'Table of 2 to 10 (pahada)'),
  V('maths', '93B5ara0a34', 'Tables 2 to 10 for kids'), V('maths', 'ua9e4kbDFVI', 'Learn tables 2 to 10'),
  V('maths', 'EiUbNyur00M', 'Learn 2 to 10 multiplication tables with music'), V('maths', 'K2sXj392jdk', 'Shapes and colours song'),
  V('maths', 'Q-USxee5dtM', 'Shapes song: learn 2D shapes'), V('maths', 'vGqT7YW45r0', 'Colour and shape learning song'),
  V('maths', 'rqeD1drbMIw', 'Shapes for kids'), V('maths', 'hf5wPXAz608', 'Shapes song and 31 kids songs'),
  V('maths', 'Bvq5YqyRoKU', 'How to read a clock'), V('maths', 'tOMyzYAhe_E', 'Telling the time for kids: o’clock'),
  V('maths', '3YJxNWyc-Tw', 'What time is it? O’clock, thirty, quarter after'), V('maths', 'f1o6W6ltOwo', 'Telling time to the hour'),
  V('maths', 'fuNakY51YpM', 'Telling time made easy: the clock face'),
  // ---- English ABC and phonics ----
  V('abc', 'tKsIi1MH4lw', 'ABC Phonics: two words for every letter'), V('abc', 'Ypz3bsr6SZc', 'ABC Phonics: A for Apple, B for Baby'),
  V('abc', '50SqWU6yEK0', 'ABC Phonics song'), V('abc', 'hzrxzmhlWus', 'ABC Phonics for kids, A to Z'),
  V('abc', 'Qif9K_w7aXg', 'ABC Phonics: learn 2 words A to Z'), V('abc', 'aLAVdlnVRng', 'ABC Phonics song: learn the alphabet'),
  V('abc', 'piXBum5MZs0', 'ABC Phonics: letters and sounds'), V('abc', 'QIi1a7oUwME', 'ABC Phonics: A is for Apple'),
  V('abc', 'ChqnN3cKzXQ', 'ABC Phonics chant with pictures'), V('abc', '__Yi_UeuHnk', 'ABC alphabet letter sounds A to Z'),
  V('abc', '0oq3bWjKXCg', 'A to Z alphabet and phonics'), V('abc', '2OSDL2Ia5Kw', 'ABC Phonics from A to Z'),
  V('abc', 'g0SFjRzqj94', 'Phonics A to Z letter sounds'), V('abc', '1yK4NlExw08', 'ABC Phonics with Lupi'),
  V('abc', '7IrFxzlF0oc', 'Phonics song: letters and sounds'), V('abc', '3HmR8whNJm4', 'Phonics lesson: letter sounds'),
  V('abc', 'rKnwPGt0uEU', 'ABC Phonics sounds A to Z'), V('abc', 'yQtkcRLxXjo', 'A to Z phonics sounds with pictures'),
  // ---- English rhymes ----
  V('rhymes', 'yCjJyiqpAuU', 'Twinkle Twinkle Little Star', 'Super Simple Songs'), V('rhymes', 'e_04ZrNroTo', 'Wheels on the Bus', 'CoComelon'),
  V('rhymes', 'XqZsoesa55w', 'Baby Shark Dance', 'Pinkfong'), V('rhymes', 'b051ktudQDQ', 'ABC Song', 'Ms Rachel'),
  V('rhymes', 'jwRvkrBaggw', 'Old MacDonald and Johny Johny Yes Papa'), V('rhymes', '0bjCfo5WuIA', 'Rhyme Time: Itsy Bitsy Spider, Humpty Dumpty'),
  V('rhymes', '_gfQ6_E93vY', 'Nursery rhymes finger family song'), V('rhymes', '_xgUqLPMkco', 'Mary Had a Little Lamb and more'),
  V('rhymes', 'lxwHIs_TrtE', 'Itsy Bitsy Spider'), V('rhymes', '5gZOYKHXwyQ', 'Itsy Bitsy Spider and many more'),
  V('rhymes', 'luQdB111dEw', 'The Itsy Bitsy Spider'), V('rhymes', 'yBd6OYTg7FE', 'Humpty Dumpty, Bingo, Itsy Bitsy Spider', 'Little Angel'),
  V('rhymes', 'T1FhyfsfpBs', 'Itsy Bitsy Spider: 30 minute collection'), V('rhymes', 'jMYvfuJWqLw', 'Jack and Jill Went Up the Hill'),
  V('rhymes', 'XiCgE9mQhEE', 'Pussy Cat, Itsy Bitsy Spider and more'),
  // ---- Hindi learning: varnamala, swar, vyanjan, barakhadi ----
  V('hindi', 'B4NcIkQ5ryo', 'अ से अनार: हिन्दी वर्णमाला गीत'), V('hindi', 'ToMBqpAvFSA', 'अ से अनार: स्वरमाला गीत'),
  V('hindi', 'Qu9rkyw_OsM', 'Hindi Varnamala: स्वर और व्यंजन'), V('hindi', 'UkxkGd6t3Uo', 'Hindi Varnamala for kids'),
  V('hindi', 'sbRhxodPBD4', 'Learn Hindi alphabets: स्वरमाला with pictures'), V('hindi', 'zrVNgo80QHk', 'Hindi Varnamala: swar and vyanjan'),
  V('hindi', 'PE2OrHit4Tg', 'हिन्दी वर्णमाला: अ से अनार, आ से आम'), V('hindi', 'ZJ-Zk191BKk', 'हिंदी वर्णमाला: स्वर और व्यंजन'),
  V('hindi', '8oSxSk8ECoo', 'Learn Hindi Varnamala: A to Gya'), V('hindi', 'gbRlGE1TJEk', 'Hindi alphabet A to Z with pronunciation'),
  V('hindi', 'Zv55AD9yZKc', 'Hindi Varnamala: swar, vyanjan', 'Pebbles'), V('hindi', '3GLbBRk9ar0', 'Learn Hindi Varnamala: swar aur vyanjan'),
  V('hindi', 'yPLin9wz9dA', 'Learn Barakhadi'), V('hindi', '-mKbxsaNDpQ', 'Hindi Barakhadi: क का कि की'),
  V('hindi', '06jxeTP4c_w', 'Hindi Barakhadi: K Ka Ki Kee'), V('hindi', 'SAFTyNwhrAE', 'Kha ख barakhadi'),
  V('hindi', 'TUbwh7Aplq0', 'Learn Barakhadi (च to झ) with activities'), V('hindi', 'pcLZwxXs9vU', 'ग बाराखडी: GA, GI, GEE'),
  // ---- Hindi rhymes ----
  V('hrhymes', 'CUciBrtqFGM', 'मछली जल की रानी है', 'Jugnu Kids'), V('hrhymes', '3TmenGNARDA', 'लकड़ी की काठी', 'Jugnu Kids'),
  V('hrhymes', 'Rxq8aepJ1Vs', 'चंदा मामा दूर के', 'Zappy Toons'), V('hrhymes', 'ItgMezrT1fA', 'एक मोटा हाथी, आलू कचालू और बहुत कुछ'),
  V('hrhymes', 'oFEkJbtWaRQ', 'आलू कचालू'), V('hrhymes', '2yT09NH4pVI', 'नानी तेरी मोरनी'),
  V('hrhymes', '0jruqZCj_qY', 'एक मोटा हाथी, नानी तेरी मोरनी, लकड़ी की काठी'), V('hrhymes', 'Wx463e-gwEU', 'नानी तेरी मोरनी को मोर ले गए'),
  V('hrhymes', 'XZxcqaLi6jg', 'Top 20 Hindi rhymes for children'), V('hrhymes', 'hiLVzrNx7oE', 'आलू कचालू बेटा कहाँ गए थे'),
  V('hrhymes', 'yvxyrWKlC6A', 'हाथी राजा और बहुत सी कविताएँ'), V('hrhymes', '-I5lQ3yC2z0', 'लकड़ी की काठी, नानी तेरी मोरनी', 'ZappyToons'),
  V('hrhymes', 'YH5fasvuHHk', 'नानी तेरी मोरनी'), V('hrhymes', 'jFYiT3_65kE', 'चंदा मामा दूर के', 'Toon Tv'),
  V('hrhymes', 'yeNQUKznxuo', 'चंदा मामा दूर के', 'ZappyToons'), V('hrhymes', '9k2O9atSeLE', 'चंदा मामा दूर के', 'TinyDreams'),
  // ---- Stories (Hindi and English) ----
  V('stories', 'EfAiS0VX-Es', '18 best Hindi moral stories for kids'), V('stories', 'g184laZneFE', 'Moral stories in Hindi: Smart Ant'),
  V('stories', '0vDEbKEZUXM', '8 beautiful Hindi moral stories'), V('stories', 'zwZ_emtHonc', '5 best Hindi stories for kids'),
  V('stories', '3CtXzRgL_bY', 'Moral stories for children in Hindi'), V('stories', '3aehnepCdwo', 'Magic Bell: जादुई घंटी'),
  V('stories', 'bCYFODENPFg', 'सच्चाई की अहमियत'), V('stories', 'kfXyhq4nWvM', 'Happy stories: Peter Rabbit, Goldilocks'),
  V('stories', 'mh-iamxMO8U', 'Fairy tales and bedtime stories in English', 'Kids Hut'), V('stories', 'NudTShChWsU', 'Bedtime story: Little Owl'),
  V('stories', 'bmpSNlhY9bE', 'The Moon Couldn’t Sleep'), V('stories', '-q5cgUnGino', 'The Lazy Girl story', 'Tia and Tofu'),
  V('stories', 'HzSPAntTykU', 'Short stories collection in English'), V('stories', 'AlkdffxepfY', 'Bedtime stories for children', 'Kids Hut'),
  // ---- Reasoning and puzzles ----
  V('reasoning', '5aRQifU5Cxo', 'Odd one out: 7 puzzles for kids'), V('reasoning', 'FEE5xITAJQo', 'Guess the odd one out: reasoning game'),
  V('reasoning', 'EsjUF03cYSM', 'Find the odd one out: 50 challenges'), V('reasoning', 'hXoKzaZP6hw', 'Odd one out: 30 logic puzzles'),
  V('reasoning', 'XqugrDPwa6E', 'Patterns for kids: find the odd one out'), V('reasoning', '_2QGMHDYSZQ', '30 fun brain games for kids'),
  V('reasoning', 'KPoxwvBzdpU', 'Odd one out puzzle games'), V('reasoning', 'JR3vusq9RFI', 'Odd one out: spot the difference'),
  // ---- GK: animals, fruits, days and months, good habits ----
  V('gk', 'quXs7dLut7Y', 'Animals names and sounds'), V('gk', '3CTMh5Yf9pQ', 'A to Z fruits, vegetables and animals'),
  V('gk', '0EkHcRtZdhU', 'Wild animals names and sounds with ABC'), V('gk', 'kCHeKc2R96o', 'Preschool learning: animals, birds, fruits, flowers', 'Pebbles'),
  V('gk', 'Z7EkKuw9xzE', 'Fruit names and farm animal sounds'), V('gk', 'ZJO-xr14418', 'Names of vegetables, fruits and animals'),
  V('gk', 'Sk5PaGTPr60', 'Names of fruits, vegetables, birds, animals, vehicles'), V('gk', 'VXmtH7jxOTA', 'Fruits, vegetables, animals and vehicles'),
  V('gk', 'I2_Orlvo86Q', '20 fruits and animals names in English'), V('gk', 'gTW911SYe4k', 'Months, days of the week and seasons'),
  V('gk', 'UJ4DWtkGRHE', 'Months of the year and days of the week song'), V('gk', 'vi5yn6dk3jo', 'Months of the year (play-along song)'),
  V('gk', '1qLGwFHYsWs', 'Seasons, months and days of the week'), V('gk', 'oyg6L6X5JPQ', 'The Calendar Song: days and months'),
  V('gk', 'TSZpdnWYWUs', 'Days of the week song for kids'), V('gk', 'Pq4VC0Uul6w', 'The Months of the Year song', 'Hopscotch'),
  V('gk', 'KUpKDrZXFwU', 'Good habits and nursery rhymes'), V('gk', '4OZCkH7jJ7k', 'Good habits and traffic rules'),
  V('gk', '28FOKnORoRE', 'Good habits, manners and hygiene'), V('gk', 'Sbg2aVP8MQk', 'Safety habits: fire, road and home safety', 'Wiggle Wise'),
  V('gk', 'aG3jr4ybXkE', 'Good habits vs bad habits'), V('gk', '1ZEOdU4R4ao', '30 good habits for kids', 'Sunshine Kids'),
  V('gk', 'MMSDJoTaCkk', 'Good habits and personal hygiene'), V('gk', '_Sd3JpHM6Wc', 'Good daily habits for kids'),
  // ---- Whole playlists: Next plays every video inside ----
  L('hindi', 'PLIqq66dBSLArd6VQNnuZex00md6jHasof', 'Hindi Varnamala with pictures: playlist'),
  L('hindi', 'PLgcOrF6tgRdOR_ECZkZxTb1f9x4aJEGpV', 'Varnamala Hindi: learn to speak and write: playlist'),
  L('hrhymes', 'UUmRI6WjpOueZ1TUjq5eyMRQ', 'All videos from Videogyan Hindi (channel)', 'Videogyan Hindi'),
  L('abc', 'PLJIK7JrzV1Ih9BMmDuOqoRIUqB-1H1zj9', 'Learning songs: colours, shapes, ABCs, numbers: playlist', 'Bounce Patrol'),
  L('abc', 'PLBgeuNhFaoRtDsglFOmCCn0GSXEkC3Qu1', 'Numbers, colours, shapes and ABCs: playlist', 'Brain Candy TV'),
  L('abc', 'PL8CyQ6qMY4V5sCfEJnD8W4kXdQg61AzL_', 'Preschool learning: shapes, colours, counting, time, opposites: playlist'),
  L('maths', 'PLcO9YWJMjDsElUtBXHFGtIEeiVFF2uVeS', 'Multiplication songs 2 to 10: playlist'),
  L('maths', 'PLrFeF_SDsj1T25dwZ3meLuKQwcqsG-8yU', 'Times table songs to 10: playlist'),
  L('maths', 'PLiMIqKsOLxPw622O-Buq-WiyQ5UWQNCeF', 'Multiplication and division for 3rd grade: playlist'),
  L('maths', 'PL8CyQ6qMY4V5vwhsV7krOxbakEbCYPTJY', 'What time is it? Telling time: playlist', 'Learning Time Fun'),
  L('stories', 'PL5ZmULN4pbg6rV6OzRrTBtLYVHPNp7AXm', 'Hindi short stories with moral: playlist'),
  L('stories', 'PL5QcZXxSUAQLa1lpw-B_2aAJy1Yb_DdJQ', 'Moral stories for kids in Hindi: playlist', 'Pankoo Kidz'),
  L('stories', 'PLMY7xvEDQSw56IJb_V_f1R-p3Tsro27el', 'Fairy tales and bedtime stories in English: playlist'),
  L('gk', 'PLQK2XiUY9C2g4s57gUb6MLpq9WRuwjk0Q', 'Calendar songs for each month: playlist', 'Jack Hartmann'),
  L('gk', 'PLDtwlRhm-SgzaH4xxoqYf_GGE1mh38tb-', 'Animals, vehicles, vegetables and fruits: playlist'),
  L('rhymes', 'PLNsDW-5ZRaxna14wmoZutx8uPd189LbBB', 'English nursery rhymes: playlist', 'Jingle Toons'),
  L('hrhymes', 'PLixG27jLUjdAcAytYTq6T0DD6vrpRCHq-', 'हिंदी कविताएँ: playlist', 'Jugnu Kids'),
];
export const VIDEOS = RAW.map((x) => ({ icon: ICON[x.cat], ...x }));

export const SONG_TABS = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'audio', en: '🎧 Audio', hi: 'सुनो' },
  { id: 'en', en: 'English', hi: 'अंग्रेज़ी' },
  { id: 'hi', en: 'Hindi', hi: 'हिंदी' },
  { id: 'mine', en: 'My list', hi: 'मेरी सूची' },
];
export const VIDEO_CATS = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'maths', en: 'Maths', hi: 'गणित' },
  { id: 'abc', en: 'English ABC', hi: 'अंग्रेज़ी' },
  { id: 'rhymes', en: 'English rhymes', hi: 'अंग्रेज़ी गीत' },
  { id: 'hindi', en: 'Hindi learning', hi: 'हिंदी' },
  { id: 'hrhymes', en: 'Hindi rhymes', hi: 'हिंदी कविताएँ' },
  { id: 'stories', en: 'Stories', hi: 'कहानियाँ' },
  { id: 'reasoning', en: 'Reasoning', hi: 'तर्क' },
  { id: 'gk', en: 'GK & habits', hi: 'सामान्य ज्ञान' },
  { id: 'mine', en: 'My list', hi: 'मेरी सूची' },
];

/**
 * Understand something a parent pastes: a video link, a playlist link, a channel link
 * (https://www.youtube.com/channel/UC…) or a bare id. Returns { kind, yt|list } or { error }.
 * Handles like @name cannot be turned into an id without YouTube's API, so they are explained instead.
 */
export function parseSource(raw) {
  const s = String(raw || '').trim();
  if (!s) return { error: 'Paste a YouTube link first.' };
  const list = s.match(/[?&]list=((?:PL|UU|OL|FL)[\w-]{10,})/) || s.match(/^((?:PL|UU)[\w-]{16,})$/);
  if (list) return { kind: 'list', list: list[1] };
  const ch = s.match(/\/channel\/(UC[\w-]{22})/) || s.match(/^(UC[\w-]{22})$/);
  if (ch) return { kind: 'list', list: `UU${ch[1].slice(2)}` }; // a channel's "uploads" playlist
  const vid = s.match(/(?:v=|youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{11})(?![\w-])/) || s.match(/^([\w-]{11})$/);
  if (vid) return { kind: 'video', yt: vid[1] };
  if (/@[\w.-]+/.test(s)) return { error: 'Channel @names cannot be added. Open the channel, tap its Playlists tab, and paste a playlist link instead (or a link that contains /channel/UC…).' };
  return { error: 'That does not look like a YouTube video, playlist or channel link.' };
}
