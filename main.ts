// One Line: The Funniest Excuse for Being Late
// Writes a single deadpan excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late: I sat on my bed to put my shoes on and woke up with one shoe on.";

// The gate accepts 1-200 characters of UTF-8 text on a single line.
// Fail loudly rather than writing an entry the scorer would refuse.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.includes("\n") || excuse.trim().length === 0) {
  throw new Error("Excuse must be one non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`Wrote excuse (${excuse.length} characters) to /output/entry.txt`);
