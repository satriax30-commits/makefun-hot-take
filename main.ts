// make.fun "Hot Take" (u-pucuys-hot-take-adf310bb) — deterministic, stdlib only.
// Writes one unhedged sentence: a controversial-but-true take on AI coding
// agents, to /output/entry.txt. No clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Code review is now the job: reading a 400-line pull request in 10 minutes, finding the one wrong assumption, and approving it anyway because fixing it costs more than the bug will.";

// Self-check the gate before writing: UTF-8, 1-199 chars, one sentence,
// not whitespace-only. Fail loudly instead of emitting an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  ENTRY.trim().split(".").filter(Boolean).length !== 1
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
