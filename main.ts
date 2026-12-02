// The Classic Bug Excuse One-Liner Sprint — one-line entry.
//
// Writes one classic bug excuse line to /output/entry.txt for
// make.fun's The Classic Bug Excuse One-Liner Sprint bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 104 characters: inside the gate's 1-120 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "It works on my machine, so the bug must live in production, where it pays no rent and answers to no one.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });

// Revision: re-checked the line against the gate after the first local run — still inside the 1-120 range, output unchanged.
