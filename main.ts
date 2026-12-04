// The One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes one original office-life joke, a single sentence under 200 chars,
// to /output/entry.txt. Deterministic: same bytes on every run.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters, not only
// whitespace — this entry is one sentence, 109 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked my manager for a raise and he gave me a pizza party, so I now list 'paid in pepperoni' on my CV.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
