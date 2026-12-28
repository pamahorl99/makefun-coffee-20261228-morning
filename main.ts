import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line excuse, in the coffee machine's own voice, for being slow
// on a Monday morning. Gate: UTF-8 text of 1 to 160 characters.
const line =
  "Sorry, my beans spent Sunday getting roasted, so this Monday they're drip-feeding your coffee like a hostage negotiation — one drop, then demands.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
