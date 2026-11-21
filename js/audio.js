// Audio layer.
// 1) Plays a recorded clip at assets/audio/<id>.mp3 if one exists.
// 2) Otherwise falls back to the browser's speech synthesis.
// Drop MP3s into assets/audio/ later and they are picked up automatically.
// `parts` = [{text, lang}, ...] lets one card speak in several languages back to back.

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

function utterance({ text, lang }) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.8;
  u.pitch = 1.1;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  return u;
}

function ttsParts(parts) {
  if (!hasTTS) return;
  parts.filter((p) => p.text).forEach((p) => speechSynthesis.speak(utterance(p)));
}

export function stop() {
  if (current) {
    current.pause();
    current = null;
  }
  if (hasTTS) speechSynthesis.cancel();
}

/** Speak and resolve when finished (or cancelled / unsupported). Used for "play all". */
export function speakAsync(parts) {
  stop();
  return new Promise((resolve) => {
    const list = parts.filter((p) => p.text);
    if (!hasTTS || !list.length) return resolve();
    list.forEach((p, i) => {
      const u = utterance(p);
      u.onerror = resolve;
      if (i === list.length - 1) u.onend = resolve;
      speechSynthesis.speak(u);
    });
  });
}

/** @param {{id?: string, text?: string, lang?: string, parts?: {text: string, lang: string}[]}} opts */
export function speak({ id, text, lang, parts }) {
  stop();
  const fallback = () => ttsParts(parts || [{ text, lang }]);
  if (id && !missing.has(id)) {
    const clip = new Audio(`assets/audio/${id}.mp3`);
    current = clip;
    clip.addEventListener(
      'error',
      () => {
        missing.add(id);
        if (current === clip) {
          current = null;
          fallback();
        }
      },
      { once: true },
    );
    clip.play().catch(() => {});
    return;
  }
  fallback();
}
