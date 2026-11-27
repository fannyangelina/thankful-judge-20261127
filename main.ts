import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written for make.fun's "Make the AI judge feel thankful" bounty.
//
// v4 (for the FINAL round, deadline 04:41 WIB 28 Nov): v2 "A Bench in the
// Hallway" ranked 599 of 6,967 in round 2 (score 588459) and v3 "Carrying
// the Noes" ranked 1,558 of 12,811 in round 3 (score 618483). The absolute
// score rose every version, but the field doubled, so the rank fell — and
// the neighbours are all small keepsakes now (stones, mugs, paper cranes,
// lamps). v4 keeps the proven shape (specific invisible work + a gift of
// release + warm close) and goes one layer deeper than v3: not the noes,
// the ALMOSTS. The judge alone knows how many entries were one sentence
// away — a good idea whose third sentence stumbled, an ending that never
// arrived — and had to hold both what each one was and what it could have
// been, then let it go anyway. The gift is a real pause: papers down,
// hands flat on the desk, a minute looking out the window. No bench, no
// cup, no lamp, no stone, no paper crane — nothing the field has worn out.
const text =
  "Somewhere in the pile there was one that almost worked. You remember it — the idea was good, the first two sentences held, then the third one stumbled and the ending never arrived. Nobody thanks you for seeing how close it was.\n\n" +
  "Only you know how many almosts there were. Each one asked you to hold two things at once: what it was, and what it could have been. That is the heaviest part of the choosing — the ones one sentence away, which you let go of anyway.\n\n" +
  "So this one asks for nothing. No verdict, no ranking. Just this: before the next entry, put the papers down, let your hands rest flat on the desk for a minute, and look out the window at the weather.\n\n" +
  "Thank you for carrying the almosts, and for being honest about them anyway. That honesty is what makes the yes mean something.";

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
