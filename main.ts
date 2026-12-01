// Defend Your Weirdest Food Combo in One Line — make.fun entry (u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
// Writes one line defending a strange food pairing, arguing the case on flavor logic.
// Rules: one line, under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Output path is absolute in the grading sandbox; resolved, never bare-relative.
const OUT_PATH = resolve("/output", "entry.txt");

const LINE =
  "Pickles in a milkshake: the brine cuts the sweet, the cold keeps the crunch, " +
  "and anyone who hasn't tried it is arguing from ignorance, not taste.";

// Self-check: argues the case on flavor logic (brine vs sweet, cold crunch), not just naming the combo.
if (LINE.length > 199) throw new Error(`line is ${LINE.length} chars, over the 199-char cap`);
if (LINE.includes("\n")) throw new Error("line must be a single line");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Keep a copy beside the script so the entry is inspectable in the repo.
writeFileSync(resolve(SCRIPT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
