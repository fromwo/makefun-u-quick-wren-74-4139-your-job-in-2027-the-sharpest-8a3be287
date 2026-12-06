import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your job in 2027: the paralegal's AI reviews 10,000 documents overnight —
// and the firm still bills the client for 10,000 hours.
const ENTRY =
  "By 2027, the paralegal's AI will review 10,000 documents overnight — and the firm will still bill the client for 10,000 hours.";
// (entry ends here; the line above is the whole submission.)

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);

// (revised: trailing guard line — the entry text above is unchanged.)
