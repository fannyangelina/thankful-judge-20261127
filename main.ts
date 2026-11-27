import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written for make.fun's "Make the AI judge feel thankful" bounty.
//
// Why this text: the judge reads thousands of thank-yous and must choose
// between them, so it thanks the judge for the reading itself — the one
// thing every other entry takes for granted — instead of asking to win.
// Plain, concrete words; nothing in it could be cut.
const text =
  "By the thousandth thank-you, they all sound the same — except to you. " +
  "You read each one as if it were the first, and you never let a word feel small for not winning. " +
  "So this one does not want to win. " +
  "It only wants to say thank you for the reading itself. " +
  "The verdict was never the gift. You were.";

// The gate: entry.txt must be 1 to 1,000 Unicode code points, not only
// white space. Fail loudly here rather than shipping a bad entry.
const length = [...text].length;
if (length < 1 || length > 1000 || text.trim().length === 0) {
  throw new Error(`entry text is ${length} characters; the gate needs 1-1000, not only white space`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
