#!/usr/bin/env node
// Run history for the coach.
//
// The Claude iOS app does the coaching, but it cannot read this repo, so on its own it judges
// every run without the log behind it. This script renders data.js and blocks.js into one short
// markdown file that Claude Code uploads to the Drive folder after every merge, as
// history-YYYY-MM-DD-HHMM.md. The app reads the newest one before analysing a run or running the
// Sunday readiness check, then any export or handoff newer than its "data through" date.
//
// A derived view, never a source: everything here is read from data.js, blocks.js and HR_ZONES
// in index.html. Nothing is estimated; a field the log does not have stays blank.
//
//   node scripts/run-history.mjs > /tmp/history.md
//
// The filename to upload under: node scripts/run-history.mjs --filename

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data.js", "blocks.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const W = ctx.window;
const runs = [...(W.SEEDED_ACTUALS || [])].sort((a, b) => a.date.localeCompare(b.date));
const blocks = W.BLOCKS || [];

// Pacific time, the only clock this project uses.
const TZ = "America/Los_Angeles";
const now = new Date();
const part = (o) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, ...o }).format(now);
const today = part({ year: "numeric", month: "2-digit", day: "2-digit" });
const hhmm = part({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).replace(":", "");
if (process.argv.includes("--filename")) { console.log(`history-${today}-${hhmm}.md`); process.exit(0); }

// The Zone 2 ceiling comes from HR_ZONES, so it moves when Apple's zones do.
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const z2 = Number((html.match(/\{zone:2, max:(\d+)\}/) || [])[1]) || null;
const zAsOf = (html.match(/HR_ZONES = \{asOf:"([\d-]+)"/) || [])[1] || "";

const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const mondayOf = (iso) => { const d = new Date(iso + "T12:00:00Z"); return addDays(iso, -((d.getUTCDay() + 6) % 7)); };
const fmtPace = (mins, dist) => { if (!mins || !dist) return ""; const p = mins / dist, m = Math.floor(p), s = Math.round((p - m) * 60); return s === 60 ? `${m + 1}:00` : `${m}:${String(s).padStart(2, "0")}`; };
const r2 = (x) => Math.round(x * 100) / 100;
const cell = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
// A run is matched to the running session on its date, not a strength row sharing the day.
const session = (iso) => {
  const all = blocks.flatMap((b) => b.plan || []).filter((x) => x.date === iso);
  return all.find((x) => x.type !== "Strength" && x.type !== "Rest") || null;
};
const EASY = new Set(["Easy", "Long", "Group"]);

const dataThrough = W.DATA_THROUGH || "";
let sha = "";
try { sha = execSync("git rev-parse --short HEAD", { cwd: root }).toString().trim() + " on " + execSync("git rev-parse --abbrev-ref HEAD", { cwd: root }).toString().trim(); } catch {}

const out = [];
const p = (s = "") => out.push(s);
p("# Run with Kai — run history for the coach");
p();
p(`Generated ${today} ${hhmm.slice(0, 2)}:${hhmm.slice(2)} Pacific${sha ? ` from ${sha}` : ""}. **Data through ${dataThrough}.**`);
p("Read this first. Then read every `export-*.json` and `handoff-*.md` in the folder dated after the data-through date: those are runs and plan changes this file does not include yet.");
p();

// Where things stand
const cur = blocks.find((b) => b.start <= today && today <= b.end) || blocks.find((b) => b.start > today) || blocks.at(-1);
p("## Where things stand");
if (cur) {
  const wk = Math.floor((new Date(today) - new Date(cur.start)) / 864e5 / 7);
  const phase = cur.weekPhases && wk >= 0 ? cur.weekPhases[wk] : "";
  p(`- **Block:** ${cur.name} (${cur.start} – ${cur.end})${wk >= 0 ? `, week ${wk + 1}${phase ? ` — ${phase}` : ""}` : ", not started"}`);
  if (cur.test) p(`- **Ends in:** ${cur.test.label} on ${cur.test.date}`);
  p(`- **Goal pace:** ${cur.goalPace || "none set"}`);
}
const goalRace = blocks.filter((b) => b.test && b.test.date >= today).at(-1);
if (goalRace && goalRace !== cur) p(`- **Goal race:** ${goalRace.test.label} on ${goalRace.test.date} (block: ${goalRace.name})`);
if (z2) p(`- **Zone 2 ceiling:** ${z2} bpm (Apple's zones as of ${zAsOf}). Easy and long runs are judged against it.`);
const ref = runs.filter((r) => r.date > addDays(dataThrough, -30) && r.date <= dataThrough && r.dist).sort((a, b) => b.dist - a.dist)[0];
if (ref) p(`- **Ramp reference:** longest run in the 30 days to ${dataThrough} is ${ref.dist} mi on ${ref.date}, so the next long run tops out at ${r2(ref.dist * 1.1)} mi (110%).`);
else p("- **Ramp reference:** no run in the 30 days to the data-through date.");
p();

// Weekly summary
p("## Last 8 weeks (Monday to Sunday)");
p("| Week of | Runs | Miles | Longest | Planned easy runs over today's ceiling | Planned miles |");
p("|---|---|---|---|---|---|");
const lastMon = mondayOf(dataThrough || today);
for (let i = 7; i >= 0; i--) {
  const from = addDays(lastMon, -7 * i), to = addDays(from, 6);
  const wr = runs.filter((r) => r.date >= from && r.date <= to);
  const easy = wr.filter((r) => { const s = session(r.date); return r.hrAvg && s && EASY.has(s.type); });
  const over = z2 ? easy.filter((r) => r.hrAvg > z2).length : "";
  const planned = blocks.flatMap((b) => b.plan || []).filter((s) => s.date >= from && s.date <= to && !s.skipped).reduce((t, s) => t + (s.dist || 0), 0);
  const longest = wr.reduce((m, r) => Math.max(m, r.dist || 0), 0);
  p(`| ${from}${to > dataThrough ? " (partial)" : ""} | ${wr.length} | ${r2(wr.reduce((t, r) => t + (r.dist || 0), 0))} | ${longest || ""} | ${easy.length ? `${over} of ${easy.length}` : ""} | ${planned ? r2(planned) : ""} |`);
}
p();

// Recent runs
p("## Runs, last 6 weeks");
p("| Date | Planned | mi | Pace /mi | HR avg | Note |");
p("|---|---|---|---|---|---|");
for (const r of runs.filter((r) => r.date > addDays(dataThrough, -42)).reverse()) {
  const s = session(r.date);
  p(`| ${r.date} | ${cell(s ? `${s.type}: ${s.desc.split(" — ")[0]}` : r.segment || "unplanned")} | ${r.dist ?? ""} | ${fmtPace(r.mins, r.dist)} | ${r.hrAvg ?? ""} | ${cell((r.note || "").slice(0, 160))} |`);
}
p();

// Resting HR
const rhr = (W.RESTING_HR || []).filter((x) => x.date > addDays(dataThrough, -14));
if (rhr.length) { p("## Resting heart rate, last 14 days"); p(rhr.map((x) => `${x.date.slice(5)}: ${x.bpm}`).join(" · ")); p(); }

// Benchmarks
const bm = runs.filter((r) => ["benchmark", "race", "test"].includes(r.segment));
if (bm.length) {
  p("## Races and time trials");
  for (const r of bm) p(`- ${r.date}: ${r.dist} mi in ${r.officialTime || r2(r.mins) + " min"} (${fmtPace(r.mins, r.dist)}/mi), HR ${r.hrAvg ?? "n/a"}`);
  p();
}

// Upcoming plan
p("## Next 14 days of the plan");
const up = blocks.flatMap((b) => b.plan || []).filter((s) => s.date >= today && s.date <= addDays(today, 13)).sort((a, b) => a.date.localeCompare(b.date));
for (const s of up) p(`- ${s.date} ${s.day} — ${s.type}${s.dist ? ` ${s.dist} mi` : ""}: ${cell(s.desc)}${s.adjusted ? ` *(${cell(s.adjusted)})*` : ""}`);
if (!up.length) p("- Nothing scheduled.");
p();

process.stdout.write(out.join("\n"));
