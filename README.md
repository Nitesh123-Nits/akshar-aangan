# Akshar Aangan · अक्षर आँगन


## 📲 Apps: Android, Windows, macOS, Linux
**[Download from Releases → Latest](https://github.com/Nitesh123-Nits/akshar-aangan/releases/latest)**: `.apk` for Android phones, `-Setup.exe` / `-Portable.exe` for Windows, `.dmg` for Mac (M1–M4 and Intel), `.AppImage` / `.deb` for Linux. Install steps: [apps/README.md](apps/README.md).

A free, ad-free learning site for children from Nursery to Class 3: English alphabet, Hindi swar and vyanjan, barakhadi, numbers 1–100 and tables 1–20 (English and Hindi), class-wise rhymes (Nursery–Class 3, 5 Hindi + 5 English each), Maths practice + exams (add, subtract, multiply, divide) for Nursery–Class 3, and 24 illustrated Lessons taught by Chiku the chick, with tap-to-hear sound on every card.

Static site, no build step, installable offline as a PWA.

## Run locally

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

(ES modules need http, so opening `index.html` directly from disk will not work.)

## Deploy

GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
The site URL is shown on that Pages settings screen once it is built.

## Structure

```
index.html          shell
css/styles.css      base · css/fun.css theme panel · css/premium.css palettes · css/glow.css visual refresh layer
js/data.js          all letter/word content (edit here to add or fix words)
js/numbers.js       number words 0–200 (EN/HI) and table generator
js/rhymes.js        50 rhymes by class (edit here to add or fix rhymes)
js/maths.js         question generators per class and operation (pure functions)
js/maths-ui.js      maths level page, practice (with Auto levelling), tiered exams
js/daily-gen.js     daily/weekly question generator (pure; used by the Action and as browser fallback)
js/daily-ui.js      Today page: number of the day, Daily Challenge, Weekly Test, catch-up
content/            published daily + weekly papers (written by the GitHub Action, do not edit by hand)
scripts/            refresh-content.mjs (generate + validate + prune)
.github/workflows/  refresh-content.yml (runs every day at 00:05 IST)
js/stats.js         persistent scoreboard: streaks, badges, ranks, exam history
js/progress-ui.js   My Progress page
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

Three difficulty tiers (🟢 Easy, 🟡 Medium, 🔴 Hard) plus 🎯 **Auto**, which starts easy, levels up after 3 right answers in a row and steps back down after 2 misses.

| Class | Operations | Easy | Medium | Hard |
|-------|-----------|------|--------|------|
| Nursery | + (with pictures) | up to 5 | up to 7 | up to 10 |
| KG | + − (with pictures) | up to 10 | up to 15 | up to 20 |
| Class 1 | + − × | up to 20; tables 2, 5, 10 | up to 50; tables 2–5 | up to 99; tables 2–10 |
| Class 2 | + − × ÷ | 2-digit; tables 2–10; easy ÷ | 3-digit; 2-digit × 1-digit; ÷ up to 270 | 4-digit; 3-digit × 1-digit; ÷ up to 1,000 |
| Class 3 | + − × ÷ | 3-digit; 2-digit × 1-digit | 4-digit; 3-digit × 1-digit; bigger ÷ | 5-digit; 2-digit × 2-digit; 2-digit divisors |

All answers are whole numbers (no remainders, no negatives). Big sums are shown in columns, like on paper. Answers are typed on an on-screen number pad (a physical keyboard works too).

- **Practice:** instant feedback, one retry, then the answer is shown. Stars per right answer: 1 / 2 / 3 for Easy / Medium / Hard.
- **Exam:** 10 questions, no feedback until the end. Choose Easy, Medium, Hard or **Mixed** (3 easy → 4 medium → 3 hard). Result shows score, badge, stars, time and a review of every question.

## Fresh content every day (GitHub Action)

Letters, rhymes, numbers and tables stay fixed. The **Today's Challenge** section gets new maths content automatically:

| What | How often | Questions |
|------|-----------|-----------|
| ✨ Number of the day | daily | one number per class with words (EN/HI), before/after, odd/even, double, place value |
| ☀️ Daily Challenge | daily | 10 per class, easy → medium → hard, instant feedback with one retry |
| 🏁 Weekly Test | every Monday | 15 per class (5 sums + 10 word problems), scored at the end |
| 📅 Catch up | — | the last 6 days stay playable |

Question types: story sums (+ − × ÷, two-step for Class 3), counting with pictures, missing number (□), number patterns, before/after/between, place value, double/half, money (total, change, cost of many), time (days/weeks, minutes/hours, months/years), measurement (cm, m, perimeter) and legs/wheels. Every question is in English and Hindi and read aloud.

How it works:

1. `.github/workflows/refresh-content.yml` runs daily at **00:05 IST** (and on demand from the Actions tab → *Refresh maths content* → *Run workflow*).
2. `scripts/refresh-content.mjs` builds today + 2 days ahead and this week + next week, skips anything already published, and avoids every question used in the last 45 days (`content/history.json`).
3. Every answer is re-computed from its `expr` before anything is written; a year of papers is self-tested on each run. Any error fails the job and nothing is published.
4. The bot commits `content/` to `main`, and GitHub Pages redeploys. Old papers are pruned (30 days, 8 weeks).

If a day's file is missing (Action delayed, or offline with nothing cached), the browser builds the same paper itself from `js/daily-gen.js`, so the page never breaks.

```bash
npm run check                                   # self-test: build and validate a year of papers
npm run refresh                                 # publish today's content locally
node scripts/refresh-content.mjs --date 2027-01-05
```

To add a new kind of question, add a template to `T` in `js/daily-gen.js` and give it a weight in `PLAN`. Each template must return an `expr` for its answer.

## Scores and rewards (My Progress)

Saved on the device (localStorage), so children see their progress each time they return:

- **Rank** from star totals: 🐣 Little Chick → 🧭 Explorer (25⭐) → 🌟 Rising Star (100) → 🧙 Maths Wizard (250) → 🏆 Champion (500) → 👑 Legend (1000). The rank shows beside the star count in the header.
- **Daily streak**, right-answer count, accuracy and best run.
- **14 badges** (first right answer, 5/10 in a row, 50/200 right answers, perfect exam, hard hero, mixed master, 3/7-day streaks, first/7 Daily Challenges, 5 lessons, class complete).
- **Best exam score** for every class and tier, and the last exams with date and time taken.

Scores are per browser and device. Syncing across devices would need a backend or sign-in, which is not part of this static site.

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
