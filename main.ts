// Out of Tokens, Mid-Sentence — one error message that ran out of tokens mid-thought,
// written to /output/entry.txt. The joke: a paywall error that teases the brilliance
// it can no longer afford to reveal, then stops — because it literally cannot continue.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Error: out of tokens. Top up to find out what I was about to say. It was brilliant.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
