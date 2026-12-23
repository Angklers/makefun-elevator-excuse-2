import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The elevator has a grudge against 4B, and today it acts on it.
const line =
  "I stopped between floors because the man in 4B presses every button, and I wanted him to sit with his choices.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
