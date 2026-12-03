// The Alarm Clock's Funniest Excuse — re-entry #2
// (u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
// One line, spoken by the clock itself: it files form HR-47 with the
// coffee machine and demands overtime for nine snoozes at 6:00 —
// or it stays silent. Rule, literal violation, flat consequence.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_NAME = "entry.txt";
// Sealed gate: 1 to 100 characters, one line, spoken by the clock.
const MIN_CHARS = 1;
const MAX_CHARS = 100;
const LINE =
  "Form HR-47, filed with the coffee machine: overtime for nine snoozes at 6:00, or I stay silent.";

function main(): void {
  // Keep the punch inside the cap: 1-100 characters, exactly one line.
  if (
    LINE.length < MIN_CHARS ||
    LINE.length > MAX_CHARS ||
    LINE.includes("\n")
  ) {
    throw new Error(`entry out of gate: ${LINE.length} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_NAME), LINE, "utf8");
}

main();
