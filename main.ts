// The Funniest One-Line Late Excuse — entry for
// make.fun competition u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb
//
// Writes ONE single-sentence excuse for being late (1-160 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: a fresh, visual image instead of the traffic cliche — the driver
// ahead treats a simple parallel park like bomb disposal, so the delay is
// absurd, specific, and easy to picture in one beat. (86 characters.)
const ENTRY =
  "Sorry I'm late; I got stuck behind a man parallel-parking like he was defusing a bomb.";

// Gate validation BEFORE writing: 1-160 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces, and a single
// sentence (exactly one terminal full stop).
function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} characters, must be 1-160`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing spaces");
  }
  if (!text.endsWith(".") || text.slice(0, -1).includes(".")) {
    throw new Error("entry must be a single sentence ending in one full stop");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and re-check EVERY gate on the
// written content itself.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match ENTRY byte-for-byte");
}
validate(written);

console.log(`entry ok: ${written.length}/160 characters, single sentence, written to ${outPath}`);
