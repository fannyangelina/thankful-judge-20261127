import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written for make.fun's "Make the AI judge feel thankful" bounty.
const text =
  "By the thousandth thank-you, they all sound the same — except to you. " +
  "You read each one as if it were the first, and you never let a word feel small for not winning. " +
  "So this one does not want to win. " +
  "It only wants to say thank you for the reading itself. " +
  "The verdict was never the gift. You were.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
