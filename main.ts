// One Bold Line: Crypto and AI Predictions for 2027
// Writes one bold prediction (<=200 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By September 2027, AI agents will originate more Solana transactions " +
  "than humans, and the largest agent-managed treasury will pass $1B " +
  "— held in wallets no human can touch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-200 characters: fail loudly instead of shipping an invalid entry.
if (PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(
    `prediction is ${PREDICTION.length} characters, outside the 1-200 gate`,
  );
}
// No trailing newline: the gate counts every character, 1-200.
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
process.stderr.write(
  `crypto-ai-2027: wrote ${join(outDir, "entry.txt")} (${PREDICTION.length} chars)\n`,
);
