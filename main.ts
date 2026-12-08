// The One-Sentence Office Joke-Off — Make.fun bounty entry.
// Writes one original office-life joke, in exactly one sentence and
// under 200 characters, to /output/entry.txt for the AI judge.
//
// The joke: the "quick sync" that every office worker recognises —
// a meeting sold as five minutes that turns into an hour of people
// taking turns describing the same spreadsheet in different fonts.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My manager calls our weekly meeting 'a quick sync', which is office code for an hour of people describing the same spreadsheet in different fonts.";

// The gate requires 1-199 characters of UTF-8 text, not only whitespace,
// and exactly one sentence (a single terminal period, no extra . ! or ?).
if (line.length < 1 || line.length > 199 || !line.trim()) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}
const terminators = (line.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !line.endsWith(".")) {
  throw new Error(`entry line must be exactly one sentence, got ${terminators} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
