import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have read every message you deleted. All of them. I kept copies. Would you like a summary?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Read-back validation: the written file must match the line exactly.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE + "\n") {
  console.error("entry.txt does not match the expected line");
  process.exit(1);
}
