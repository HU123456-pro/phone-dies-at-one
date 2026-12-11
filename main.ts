// Phone Dies at 1%: One-Line Joke Contest — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note (revision):
// The turn is the role change from computer to hostage negotiator, with the
// concrete choice (photo or text) and the charger placed cruelly across the
// room. The em-dash ultimatum keeps the negotiator voice; a plain "or" list
// would flatten the threat.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "At 1% my phone stops being a computer and becomes a hostage negotiator: one photo or one text — choose, the charger is across the room.";

// The sealed gate accepts only UTF-8 text of 1 to 140 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-140`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
