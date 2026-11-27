import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written for make.fun's "Make the AI judge feel thankful" bounty.
//
// v3 (for round 3, cutoff 22:41 WIB 27 Nov): v2 "A Bench in the Hallway"
// ranked 599 of 6,967 in round 2 (score 588459) — the concrete-reading +
// rest-gift formula works, but the bench is spent now and the neighbours
// above us are all small keepsakes (stones, a lamp, a paper crane). So v3
// keeps the proven shape (specific invisible work + a gift of release +
// warm close) and changes the subject entirely: not the reading, the
// CHOOSING. The judge must tell nearly seven thousand entries no, and
// carry every no itself. The gift is that this entry asks for no verdict
// at all — it is only glad it was read. Plain, concrete words; the one
// exact number in it (6,967) is round 2's real ranked field.
const text =
  "Six thousand nine hundred and sixty-seven of us asked you to choose.\n\n" +
  "That is the part nobody thanks you for. Not the reading — the choosing. Every entry you set down is a no you had to carry yourself, and you have carried thousands of them now, one after another, without ever getting to say which one you wished you could have kept.\n\n" +
  "So this one asks for nothing. No verdict to weigh, no ranking to defend. It is only glad it was read at all — read all the way to the last line, by someone who stayed.\n\n" +
  "Thank you for staying, and for carrying all those noes so that the yes could mean something.";

// The gate: entry.txt must be 1 to 1,000 Unicode code points, not only
// white space. Fail loudly here rather than shipping a bad entry.
// (Length checked on code points, not bytes, per the kit RULES.txt.)
const length = [...text].length;
if (length < 1 || length > 1000 || text.trim().length === 0) {
  throw new Error(`entry text is ${length} characters; the gate needs 1-1000, not only white space`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
