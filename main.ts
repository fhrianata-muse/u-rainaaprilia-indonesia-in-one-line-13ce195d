// run258 — Indonesia in One Line.
// Writes one chosen line (V2 of 8 variants) to /output/entry.txt.
// Deterministic: same bytes on every run, no network, no randomness.
// One concrete thing only: Padang rendang simmered twelve hours, one bite —
// and the line says why people cross oceans for dinner. 135 characters,
// 22 words: inside the gate (1–280 characters), one line, UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "In Padang, rendang simmers twelve hours until the beef surrenders; one bite and you will understand why people cross oceans for dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
