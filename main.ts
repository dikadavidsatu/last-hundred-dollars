// What You'd Do With Your Last $100 — exactly what, and why, in one line.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: exact split of the $100, honest turn at the end.
const entry =
  "$62 for the train to my mum's, $38 of groceries for her fridge — if this is rock bottom, my last good decision will be arriving fed and useful.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

console.log(entry);
console.log(`characters: ${entry.length}`);
