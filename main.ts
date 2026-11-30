// The Funniest Deadline Excuse — make.fun entry
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes one line, at most 120 characters, to /output/entry.txt:
// the funniest excuse a human gives for missing a deadline.
// Nothing is built and nothing runs beyond this: the line is the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line, chosen against the judge's brief: a real excuse
// a human would actually say out loud (criterion 1 and 4), a
// concrete human detail in the keyboard and the 400 z's (criterion
// 3), a surprise twist that lands on the last word (criterion 2),
// and fresh wording — no dog ate my homework, no traffic jam
// (criterion 5). 106 characters, inside the 120 cap.
const ENTRY =
  "I finished it at 2am, fell asleep on the keyboard, and woke up to 400 z's where the conclusion used to be.";

// The gate requires UTF-8 text of 1 to 120 characters, not only
// whitespace, on a single line.
const MAX_LENGTH = 120;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be 1 to ${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  // Guard against control characters that could break the UTF-8
  // gate or the judge's plain-text read.
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && code < 0x20 && ch !== "\t") {
      throw new Error(
        `Entry contains a control character: U+${code.toString(16)}.`,
      );
    }
  }
}

validateEntry(ENTRY);

// Create /output if needed. Never delete the directory itself: the
// grader mounts it and runs this program as an unprivileged user.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back round trip: confirm what landed on disk is exactly the
// entry we validated, byte for byte, before reporting success.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(
    "Read-back mismatch: /output/entry.txt does not match the entry.",
  );
}
validateEntry(written);

console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
