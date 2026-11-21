# Akshar Aangan · अक्षर आँगन

A free, ad-free learning site for children from Nursery to Class 3: English alphabet, Hindi swar and vyanjan, barakhadi, numbers 1–100 and tables 1–20 (English and Hindi), class-wise rhymes (Nursery–Class 3, 5 Hindi + 5 English each), Maths practice + exams (add, subtract, multiply, divide) for Nursery–Class 3, and 24 illustrated Lessons taught by Chiku the chick, with tap-to-hear sound on every card.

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
js/maths.js         question generators per class and operation (pure functions)
js/maths-ui.js      maths level page, practice mode, 10-question exam, rewards
js/lessons.js       24 lessons as data (edit here to add or fix lessons)
js/lessons-ui.js    chapter list + step-by-step lesson player
js/visuals.js       picture builders: clock, blocks, pies, shapes, groups, coins...
js/ui-kit.js        shared keypad, confetti, praise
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
4. Lessons with Chiku (done: 24 lessons); colours, animals, fruits; tracing; parent view
5. Class 1–3 words and sentences, picture dictionary

## Rhymes: sources and licensing

- **English:** traditional nursery rhymes (public domain).
- **Hindi:** "चंदा मामा" is a traditional folk lullaby. The rest are original rhymes written for this project, since popular modern Hindi rhymes are often film songs or copyrighted poems. Please have a Hindi teacher proofread them.
- **Audio:** rhymes are read aloud line by line with the browser voice (no singing). Recorded audio can be added later as `assets/audio/rh-<level>-<hi|en>-<n>.mp3`.

## Maths

| Class | Operations | Range |
|-------|-----------|-------|
| Nursery | + | up to 5, with pictures |
| KG | + − | up to 10, with pictures |
| Class 1 | + − × | up to 20; tables of 2, 5, 10 |
| Class 2 | + − × ÷ | up to 100; tables 2–10; exact division |
| Class 3 | + − × ÷ | 3-digit add/subtract; 2-digit × 1-digit; division |

Answers are typed on an on-screen number pad (physical keyboard works too). Every answer is a whole number, so children never see remainders or negatives.

- **Practice:** instant feedback, a streak counter, ⭐ per correct answer, confetti and praise in English and Hindi. A wrong answer gets one retry, then the answer is shown.
- **Exam:** 10 mixed questions, no feedback until the end, then a score, a badge (🏆 9–10, 🥇 7–8, 🥈 5–6, 🌱 below), a review of every question, stars equal to the score, and a saved best score per class.

## Lessons

Each lesson is a short chapter: Chiku explains in English and Hindi (read aloud), shows a picture, then asks the child to tap, choose or type. Stars (1–3) are based on first-try answers, and only improvements add to the star total, so replaying can't be farmed.

| Class | Maths | English | Hindi |
|-------|-------|---------|-------|
| Nursery | Counting, More or Less, Shapes | | |
| KG | Before/After/Between, Adding, Taking away | Vowels | स्वर पहचानो |
| Class 1 | Tens and Ones, Even/Odd, Skip counting, Clock (o'clock) | Rhyming words | विलोम शब्द |
| Class 2 | Groups (×), Sharing (÷), Money, Half & Quarter | Opposites | |
| Class 3 | Hundreds/Tens/Ones, Clock (half/quarter), Fractions, Perimeter | | एक से अनेक |

To add a lesson, append an entry to `LESSONS` in `js/lessons.js` using the `T` (teach), `C` (count), `Q` (choose) and `N` (type) helpers. Keep spoken text (`say`, `hi`) free of emoji.
