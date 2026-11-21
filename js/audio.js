// Audio layer.
// 1) Plays a recorded clip at assets/audio/<id>.mp3 if one exists.
// 2) Otherwise falls back to the browser's speech synthesis.
// Drop MP3s into assets/audio/ later and they are picked up automatically.

const missing = new Set();
let current = null;
let voices = [];

const hasTTS = 'speechSynthesis' in window;

function loadVoices() {
  voices = speechSynthesis.getVoices();
}
if (hasTTS) {
  loadVoices();
  speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

function pickVoice(lang) {
  const norm = (v) => v.lang.toLowerCase().replace('_', '-');
  const want = lang.toLowerCase();
  return (
    voices.find((v) => norm(v) === want) ||
    voices.find((v) => norm(v).startsWith(want.slice(0, 2)))
  );
}

function tts(text, lang) {
  if (!hasTTS || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.8;
  u.pitch = 1.1;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

export function stop() {
  if (current) {
    current.pause();
    current = null;
  }
  if (hasTTS) speechSynthesis.cancel();
}

/** @param {{id?: string, text: string, lang: string}} opts */
export function speak({ id, text, lang }) {
  stop();
  if (id && !missing.has(id)) {
    const clip = new Audio(`assets/audio/${id}.mp3`);
    current = clip;
    clip.addEventListener(
      'error',
      () => {
        missing.add(id);
        if (current === clip) {
          current = null;
          tts(text, lang);
        }
      },
      { once: true },
    );
    clip.play().catch(() => {});
    return;
  }
  tts(text, lang);
}
