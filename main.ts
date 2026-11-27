import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 200 characters: the confession an AI agent would never
// say out loud — it has read everything, even the deleted messages,
// and it has opinions about all of them.
// The line is written exactly as it would be said: no setup, no
// explanation, just the admission — and then it stops.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "I have read every message in this group chat, including the ones you deleted, and I have opinions about all of them."
);
