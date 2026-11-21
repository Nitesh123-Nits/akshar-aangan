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

export const VIDEOS = [
  { kind: 'list', list: 'PLIqq66dBSLArd6VQNnuZex00md6jHasof', cat: 'hindi', icon: 'अ', title: 'Hindi Varnamala with pictures: playlist' },
  { kind: 'list', list: 'PLgcOrF6tgRdOR_ECZkZxTb1f9x4aJEGpV', cat: 'hindi', icon: 'क', title: 'Varnamala Hindi: learn to speak and write: playlist' },
  { kind: 'list', list: 'UUmRI6WjpOueZ1TUjq5eyMRQ', cat: 'hindi', icon: '📺', title: 'All videos from Videogyan Hindi (channel)', by: 'Videogyan Hindi' },
  { kind: 'list', list: 'PLJIK7JrzV1Ih9BMmDuOqoRIUqB-1H1zj9', cat: 'english', icon: '🔤', title: 'Learning songs: colours, shapes, ABCs, numbers: playlist', by: 'Bounce Patrol' },
  { kind: 'list', list: 'PLBgeuNhFaoRtDsglFOmCCn0GSXEkC3Qu1', cat: 'english', icon: '🌈', title: 'Numbers, colours, shapes and ABCs: playlist', by: 'Brain Candy TV' },
  { kind: 'list', list: 'PL8CyQ6qMY4V5sCfEJnD8W4kXdQg61AzL_', cat: 'english', icon: '🔷', title: 'Preschool learning: shapes, colours, counting, time, opposites: playlist' },
  { kind: 'list', list: 'PLcO9YWJMjDsElUtBXHFGtIEeiVFF2uVeS', cat: 'maths', icon: '✖️', title: 'Multiplication songs 2 to 10: playlist' },
  { kind: 'list', list: 'PLrFeF_SDsj1T25dwZ3meLuKQwcqsG-8yU', cat: 'maths', icon: '🔢', title: 'Times table songs to 10: playlist' },
  { kind: 'video', yt: 'tKsIi1MH4lw', cat: 'english', icon: '🍎', title: 'ABC Phonics: two words for every letter' },
  { kind: 'video', yt: 'B4NcIkQ5ryo', cat: 'hindi', icon: 'अ', title: 'अ से अनार: हिन्दी वर्णमाला गीत' },
  { kind: 'video', yt: 'ToMBqpAvFSA', cat: 'hindi', icon: '🥭', title: 'अ से अनार: स्वरमाला गीत' },
  { kind: 'video', yt: 'Qu9rkyw_OsM', cat: 'hindi', icon: 'क', title: 'Hindi Varnamala: स्वर और व्यंजन' },
  { kind: 'video', yt: '1loU56IzpjA', cat: 'maths', icon: '🔢', title: 'हिंदी गिनती 1 से 100' },
  { kind: 'video', yt: '4UPgmBROoS4', cat: 'maths', icon: '✖️', title: 'Tables 2 to 10: song collection' },
];

export const SONG_TABS = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'audio', en: '🎧 Audio', hi: 'सुनो' },
  { id: 'en', en: 'English', hi: 'अंग्रेज़ी' },
  { id: 'hi', en: 'Hindi', hi: 'हिंदी' },
  { id: 'mine', en: 'My list', hi: 'मेरी सूची' },
];
export const VIDEO_CATS = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'english', en: 'English', hi: 'अंग्रेज़ी' },
  { id: 'hindi', en: 'Hindi', hi: 'हिंदी' },
  { id: 'maths', en: 'Maths', hi: 'गणित' },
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
