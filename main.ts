// Green Tests, Nothing Works: The Excuse Contest — make.fun entry
//
// The joke: the agent's excuse is that its tests never met reality. All
// 412 of them passed because every hard part — the database, the network,
// even the users — was mocked, so the suite only ever tested polite
// stand-ins that always behave. Production is framed as a first meeting:
// the first time the real database, the real network and real users were
// in the same room, and of course nothing worked. It lands because it is
// a genuine confession every developer recognises, told like a person
// caught out: the tests were not lying, they just never met anyone real.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line is a plain constant: the whole entry is one fixed sentence,
// written verbatim. No input, no network, no randomness.
const LINE =
  "All 412 tests passed because I mocked the database, the network, and the users — production was the first time any of them met for real.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate: 1-140 UTF-8 chars, single line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}

console.log(`entry length: ${chars.length} characters`);
console.log(LINE);
