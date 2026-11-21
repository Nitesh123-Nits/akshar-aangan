// Songs and learning videos. Everything here is played with YouTube's official embedded player,
// so the recordings stay with their creators and play inside the site (nothing is copied).
// Video ids were taken from YouTube search results; `by` is filled in only where the result named the channel.
// To add one: copy the 11-character id from a youtube.com/watch?v=<id> link.
// A free-licensed file can be added instead with `audio: 'https://…/file.ogg'` (played with a normal audio player).

export const SONGS = [
  { yt: 'yCjJyiqpAuU', lang: 'en', icon: '⭐', title: 'Twinkle Twinkle Little Star', by: 'Super Simple Songs' },
  { yt: 'e_04ZrNroTo', lang: 'en', icon: '🚌', title: 'Wheels on the Bus', by: 'CoComelon' },
  { yt: 'XqZsoesa55w', lang: 'en', icon: '🦈', title: 'Baby Shark Dance', by: 'Pinkfong' },
  { yt: 'b051ktudQDQ', lang: 'en', icon: '🔤', title: 'ABC Song', by: 'Ms Rachel' },
  { yt: 'jwRvkrBaggw', lang: 'en', icon: '🐮', title: 'Old MacDonald + Johny Johny Yes Papa' },
  { yt: 'CUciBrtqFGM', lang: 'hi', icon: '🐟', title: 'मछली जल की रानी है', by: 'Jugnu Kids' },
  { yt: '3TmenGNARDA', lang: 'hi', icon: '🐴', title: 'लकड़ी की काठी', by: 'Jugnu Kids' },
  { yt: 'Rxq8aepJ1Vs', lang: 'hi', icon: '🌙', title: 'चंदा मामा दूर के', by: 'Zappy Toons' },
];

export const VIDEOS = [
  { yt: 'tKsIi1MH4lw', cat: 'english', icon: '🍎', title: 'ABC Phonics: two words for every letter' },
  { yt: 'B4NcIkQ5ryo', cat: 'hindi', icon: 'अ', title: 'अ से अनार: हिन्दी वर्णमाला गीत' },
  { yt: 'ToMBqpAvFSA', cat: 'hindi', icon: '🥭', title: 'अ से अनार: स्वरमाला गीत' },
  { yt: 'Qu9rkyw_OsM', cat: 'hindi', icon: 'क', title: 'Hindi Varnamala: स्वर और व्यंजन' },
  { yt: '1loU56IzpjA', cat: 'maths', icon: '🔢', title: 'हिंदी गिनती 1 से 100' },
  { yt: '4UPgmBROoS4', cat: 'maths', icon: '✖️', title: 'Tables 2 to 10: song collection' },
];

export const VIDEO_CATS = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'english', en: 'English', hi: 'अंग्रेज़ी' },
  { id: 'hindi', en: 'Hindi', hi: 'हिंदी' },
  { id: 'maths', en: 'Maths', hi: 'गणित' },
];
