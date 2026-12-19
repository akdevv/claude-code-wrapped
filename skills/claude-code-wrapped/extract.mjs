// Reads ~/.claude/projects/*/*.jsonl and writes stats.js (window.STATS) for player.html.
// Usage: node extract.mjs [output path]   (default: stats.js next to this file)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const root = path.join(os.homedir(), ".claude", "projects");
const out =
  process.argv[2] ??
  path.join(path.dirname(fileURLToPath(import.meta.url)), "stats.js");

if (!fs.existsSync(root)) {
  console.error(`No Claude Code history at ${root}.`);
  process.exit(1);
}

const WORDS = [
  "quick",
  "just",
  "simple",
  "wrong",
  "why",
  "still",
  "again",
  "broken",
  "fix",
  "please",
  "hey",
  "nice",
].map((w) => [w, new RegExp(`\\b${w}\\b`, "i")]);

const days = {},
  projects = {},
  words = {},
  tools = {},
  langs = {};
const hours = Array(24).fill(0),
  weekdays = Array(7).fill(0),
  files = new Set();
let prompts = 0,
  tokens = 0,
  interrupts = 0,
  rejections = 0,
  linesWritten = 0,
  first = null,
  last = null;

const bump = (o, k) => {
  o[k] = (o[k] || 0) + 1;
};
const toolName = (name) =>
  name.replace(/^mcp__(claude-in-)?([^_]+)__/, "$2 · ");

function onAssistant(content, usage) {
  for (const b of Array.isArray(content) ? content : []) {
    if (b.type !== "tool_use") continue;
    bump(tools, toolName(b.name));
    const i = b.input || {};
    const body =
      b.name === "Write" ? i.content : b.name === "Edit" ? i.new_string : null;
    if (typeof body === "string" && i.file_path) {
      linesWritten += body.split("\n").length;
      files.add(i.file_path);
      bump(langs, path.extname(i.file_path).slice(1).toLowerCase() || "other");
    }
  }
  if (usage)
    tokens +=
      (usage.input_tokens || 0) +
      (usage.output_tokens || 0) +
      (usage.cache_creation_input_tokens || 0);
}

function onUser(e, project) {
  const c = e.message?.content;
  const text =
    typeof c === "string"
      ? c
      : (c || [])
          .map((x) =>
            x.type === "text"
              ? x.text
              : x.type === "tool_result"
                ? JSON.stringify(x.content)
                : "",
          )
          .join(" ");
  if (text.includes("doesn't want to proceed")) rejections++;
  if (text.includes("[Request interrupted")) return interrupts++;
  // Only prompts the user typed: no tool results, slash-command or system wrappers.
  if (typeof c !== "string" || (e.origin?.kind && e.origin.kind !== "human"))
    return;
  if (c.startsWith("<") || c.startsWith("Caveat:")) return;

  prompts++;
  const d = new Date(e.timestamp);
  hours[d.getHours()]++;
  weekdays[d.getDay()]++;
  bump(days, d.toLocaleDateString("en-CA")); // local YYYY-MM-DD
  if (!first || e.timestamp < first) first = e.timestamp;
  if (!last || e.timestamp > last) last = e.timestamp;
  for (const [w, re] of WORDS) if (re.test(c)) bump(words, w);
  if (project) bump(projects, project);
}

async function readSession(file) {
  let project = null;
  for await (const line of readline.createInterface({
    input: fs.createReadStream(file),
  })) {
    if (!line.includes('"type":"user"') && !line.includes('"type":"assistant"'))
      continue;
    let e;
    try {
      e = JSON.parse(line);
    } catch {
      continue;
    }
    if (!e.timestamp || e.isSidechain) continue;
    if (e.cwd) project = path.basename(e.cwd);
    if (e.type === "assistant")
      onAssistant(e.message?.content, e.message?.usage);
    else onUser(e, project);
  }
}

for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const full = path.join(root, dir.name);
  for (const f of fs.readdirSync(full))
    if (f.endsWith(".jsonl")) await readSession(path.join(full, f));
}

if (!prompts) {
  console.error("No prompts found in your Claude Code history yet.");
  process.exit(1);
}

const active = Object.keys(days).sort();
let streak = 0,
  run = 0,
  prev = null;
for (const d of active) {
  run = prev && new Date(d) - new Date(prev) === 864e5 ? run + 1 : 1;
  streak = Math.max(streak, run);
  prev = d;
}

const top = (o, n) =>
  Object.entries(o)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);
const busiestDay = active.reduce((a, d) => (days[d] > days[a] ? d : a));
const favHour = hours.indexOf(Math.max(...hours));
const nightShare =
  (hours[22] + hours[23] + hours.slice(0, 5).reduce((a, b) => a + b, 0)) /
  prompts;
const topWeekday = weekdays.indexOf(Math.max(...weekdays));
const personality =
  nightShare >= 0.2
    ? "The Night Shift"
    : favHour < 12
      ? "The Early Riser"
      : topWeekday === 0 || topWeekday === 6
        ? "The Weekend Warrior"
        : "The Daytime Builder";

const STATS = {
  prompts,
  tokens,
  interrupts,
  rejections,
  linesWritten,
  first,
  last,
  streak,
  hours,
  words,
  favHour,
  personality,
  busiestDay,
  busiestDayPrompts: days[busiestDay],
  activeDays: active.length,
  perDay: Math.round(prompts / active.length),
  filesTouched: files.size,
  tools: top(tools, 8),
  languages: top(langs, 6),
  projects: top(projects, 3).map(([name, prompts]) => ({ name, prompts })),
  // Flat ~$4 per million tokens, not per-model pricing.
  cost: Math.round((tokens / 1e6) * 4),
};

fs.writeFileSync(out, `window.STATS = ${JSON.stringify(STATS)};\n`);
console.log(
  `${prompts} prompts · ${active.length} active days · ${streak}-day streak · ${personality} -> ${out}`,
);
