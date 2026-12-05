// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when the harness sets it): a single committed Bitcoin price call.
//
// The call is grounded in the 5 Dec 2026 crash structure, not in generic
// momentum: BTC flushed to a ~$42,000 intraday low in a liquidation
// cascade of roughly $3B, then reclaimed $45,000. A cascade that violent
// clears leveraged longs and resets funding, so the next move is a
// reclaim-and-grind higher toward the broken $48,000 shelf — not a
// straight continuation down, and not a fantasy V-shaped return to $60k.
//
// Deterministic: no network, no randomness, no environment reads beyond
// the output directory. Same input, same bytes, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original sentence: direction + levels + the signal behind it.
const ENTRY =
  "Bitcoin sweeps the $42,000 liquidation cluster and reclaims $45,000, then grinds back toward $48,000 within days as funding resets after the $3B cascade.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the one line, nothing else.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
