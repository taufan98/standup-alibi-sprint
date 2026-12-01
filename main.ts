// Standup Alibi Sprint — writes one original excuse for missing the morning
// standup to /output/entry.txt. Deterministic, no network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I missed standup — I got into a staring contest with my cat over my laptop, and she won 3–0.";

const text = LINE.trim();
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry is ${text.length} chars, must be 1-180`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
