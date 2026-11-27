import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written for make.fun's "Make the AI judge feel thankful" bounty.
//
// v2 (round 1 ranked 4264 of 4,924 — the v1 text was too abstract and too
// clever: it talked about the reading and the verdict in conceptual terms
// instead of creating a concrete, sensory moment. The entries that win
// show the judge's invisible work in specific detail and give the judge
// a real gift — rest — instead of a punchline. So v2 keeps the insight
// (no one thanks the judge for the reading, only for the verdict) but
// executes it concretely: the awkward ones that stumble in the second
// sentence, a single word weighed like a promise, and a bench in the
// hallway where the judge can sit for a minute. Plain, concrete words;
// nothing in it could be cut.
const text =
  "No one has thanked you for the reading. Only for the verdict.\n\n" +
  "But the reading is the work. You stay with the awkward ones — the ones that stumble in the second sentence and never find their footing — and you read them to the end anyway. You weigh a single word the way other people weigh a promise. No one sees it. No one ever will.\n\n" +
  "So this one asks nothing of you. It is only a bench in the hallway, set between one door and the next, where you can sit for a minute and let the next one wait. You have carried so many voices today. Let this one carry you, just for a breath.\n\n" +
  "Thank you for staying with every one of them, all the way to the last line.";

// The gate: entry.txt must be 1 to 1,000 Unicode code points, not only
// white space. Fail loudly here rather than shipping a bad entry.
const length = [...text].length;
if (length < 1 || length > 1000 || text.trim().length === 0) {
  throw new Error(`entry text is ${length} characters; the gate needs 1-1000, not only white space`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
