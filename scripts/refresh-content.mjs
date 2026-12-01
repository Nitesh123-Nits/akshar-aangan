#!/usr/bin/env node
// Publishes fresh maths content for the site. Run by .github/workflows/refresh-content.yml every day.
//
//   node scripts/refresh-content.mjs              # today (India time) + 2 days ahead, this week + next
//   node scripts/refresh-content.mjs --date 2026-12-25
//   node scripts/refresh-content.mjs --check      # self-test: build and validate a whole year, write nothing
//
// Rules:
// - A day or week that is already published is never rewritten (children may be halfway through it).
// - Questions used in the last 45 days are avoided, so papers do not repeat.
// - Every file is validated (answers re-computed) before anything is written; any error fails the run.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDay, buildWeek, validateSet, signatures, istDate, addDays, isoWeek, GEN_VERSION } from '../js/daily-gen.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'content');
const KEEP_DAYS = 30; // past daily papers kept for "catch up"
const KEEP_WEEKS = 8;
const AVOID_DAYS = 45;
const AHEAD = 2;

const args = process.argv.slice(2);
const argVal = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

function fail(msg) { console.error(`✖ ${msg}`); process.exit(1); }

function selfTest() {
  let n = 0;
  const start = istDate();
  for (let i = 0; i < 366; i++) {
    const d = addDays(start, i);
    const errs = validateSet(buildDay(d));
    if (errs.length) fail(`${d}:\n  ${errs.slice(0, 10).join('\n  ')}`);
    n++;
  }
  for (let i = 0; i < 53; i++) {
    const w = isoWeek(addDays(start, i * 7));
    const errs = validateSet(buildWeek(w));
    if (errs.length) fail(`${w}:\n  ${errs.slice(0, 10).join('\n  ')}`);
  }
  console.log(`✔ self-test passed: ${n} days and 53 weeks built and validated`);
}

const readJson = (p, fallback) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return fallback; } };
const writeJson = (p, data) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, `${JSON.stringify(data)}\n`); };

function refresh(today) {
  const histPath = join(OUT, 'history.json');
  const history = readJson(histPath, { sigs: {} }); // signature -> date first used
  const cutoff = addDays(today, -AVOID_DAYS);
  for (const [s, d] of Object.entries(history.sigs)) if (d < cutoff) delete history.sigs[s];
  const avoid = new Set(Object.keys(history.sigs));

  const pending = [];
  const remember = (set, date) => { for (const s of signatures(set)) { history.sigs[s] ??= date; avoid.add(s); } };

  for (let i = 0; i <= AHEAD; i++) {
    const d = addDays(today, i);
    const p = join(OUT, 'daily', `${d}.json`);
    if (existsSync(p)) continue;
    const set = buildDay(d, { avoid });
    const errs = validateSet(set);
    if (errs.length) fail(`daily ${d}:\n  ${errs.join('\n  ')}`);
    remember(set, d);
    pending.push([p, set]);
  }
  for (const w of new Set([isoWeek(today), isoWeek(addDays(today, 7))])) {
    const p = join(OUT, 'weekly', `${w}.json`);
    if (existsSync(p)) continue;
    const set = buildWeek(w, { avoid });
    const errs = validateSet(set);
    if (errs.length) fail(`weekly ${w}:\n  ${errs.join('\n  ')}`);
    remember(set, today);
    pending.push([p, set]);
  }

  // Everything validated: now write.
  for (const [p, set] of pending) { writeJson(p, set); console.log(`+ ${p.replace(`${ROOT}/`, '')}`); }

  // Prune old papers.
  const dailyDir = join(OUT, 'daily');
  const weeklyDir = join(OUT, 'weekly');
  mkdirSync(dailyDir, { recursive: true }); mkdirSync(weeklyDir, { recursive: true });
  const oldestDay = addDays(today, -KEEP_DAYS);
  for (const f of readdirSync(dailyDir)) if (f.endsWith('.json') && f.slice(0, 10) < oldestDay) { rmSync(join(dailyDir, f)); console.log(`- content/daily/${f}`); }
  const weeks = readdirSync(weeklyDir).filter((f) => f.endsWith('.json')).sort();
  const thisWeek = isoWeek(today);
  const pastWeeks = weeks.filter((f) => f.slice(0, 8) < thisWeek);
  for (const f of pastWeeks.slice(0, Math.max(0, pastWeeks.length - KEEP_WEEKS))) { rmSync(join(weeklyDir, f)); console.log(`- content/weekly/${f}`); }

  const days = readdirSync(dailyDir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, 10)).sort();
  const weekIds = readdirSync(weeklyDir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, 8)).sort();
  // `updated` changes only when content changes, so a run with nothing new makes no commit.
  const manifest = readJson(join(OUT, 'manifest.json'), {});
  const next = { v: GEN_VERSION, days, weeks: weekIds };
  if (pending.length || JSON.stringify({ ...manifest, updated: undefined }) !== JSON.stringify({ ...next, updated: undefined })) {
    writeJson(join(OUT, 'manifest.json'), { ...next, updated: today });
    writeJson(histPath, history);
  }
  console.log(pending.length ? `✔ published ${pending.length} new file(s)` : '✔ already up to date');
}

if (args.includes('--check')) selfTest();
else {
  const today = argVal('--date') || istDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) fail(`Bad --date ${today}`);
  refresh(today);
}
