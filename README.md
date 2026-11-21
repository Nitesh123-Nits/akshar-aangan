# Akshar Aangan · अक्षर आँगन

A free, ad-free learning site for children from Nursery to Class 3: English alphabet, Hindi swar and vyanjan, barakhadi, numbers 1–100 and tables 1–20 (English and Hindi), class-wise rhymes (Nursery–Class 3, 5 Hindi + 5 English each), with tap-to-hear sound on every card.

Static site, no build step, installable offline as a PWA.

## Run locally

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

(ES modules need http, so opening `index.html` directly from disk will not work.)

## Deploy

GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
URL will be `https://nitesh123-nits.github.io/akshar-aangan/`.

## Structure

```
index.html          shell
css/styles.css
js/data.js          all letter/word content (edit here to add or fix words)
js/numbers.js       number words 0–200 (EN/HI) and table generator
js/rhymes.js        50 rhymes by class (edit here to add or fix rhymes)
js/audio.js         recorded MP3 first, browser speech as fallback
js/app.js           hash router + views (home, letters, barakhadi, game)
js/progress.js      stars in localStorage
sw.js               offline cache
assets/audio/       drop <id>.mp3 here (ids: en-01, sw-01, vy-01, nm-001 ...)
```

## Adding real audio

Name each clip after the item id (`en-01.mp3` = "A. A for Apple", `sw-01.mp3`, `vy-01.mp3`). If the file exists it plays; if not, the browser voice is used. No code change needed.

## Art

Pictures are emoji placeholders for now. Rows flagged `approx` in `js/data.js` (e.g. अनार, इमली, ऋषि) have no exact emoji and are first in line for custom illustrations.

## Roadmap

1. Letters, barakhadi, find-the-letter game (done)
2. Numbers 1–100 and tables 1–20 in English/Hindi (done); colours, shapes, animals, fruits (next)
3. Rhymes: 50 class-wise rhymes with line-by-line highlight (done); recorded singing audio (next)
4. Tracing, more games, parent view
5. Class 1–3 words and sentences, picture dictionary

## Rhymes: sources and licensing

- **English:** traditional nursery rhymes (public domain).
- **Hindi:** "चंदा मामा" is a traditional folk lullaby. The rest are original rhymes written for this project, since popular modern Hindi rhymes are often film songs or copyrighted poems. Please have a Hindi teacher proofread them.
- **Audio:** rhymes are read aloud line by line with the browser voice (no singing). Recorded audio can be added later as `assets/audio/rh-<level>-<hi|en>-<n>.mp3`.
