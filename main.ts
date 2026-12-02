import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for humans: one line, plain text.
// Gate: a single line of 1-180 characters and at most 25 words.
const LABEL =
  "WARNING: Contents may forget why they walked into this room, then stand here until it comes back.";

const wordCount = LABEL.trim().split(/\s+/).length;
if (LABEL.length < 1 || LABEL.length > 180 || wordCount > 25) {
  throw new Error(
    `Label violates the gate: ${LABEL.length} chars, ${wordCount} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(LABEL);
