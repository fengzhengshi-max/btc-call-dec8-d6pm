// btc-call-dec8-d6pm: one exact Bitcoin price for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Writes it to /output/entry.txt.
// Price basis (checked 2026-12-06 afternoon, ~07:00 UTC): BTC ~$43,700 on
// Binance after the quantum-computing selloff; Dec 3 close $52,853, Dec 4
// close $45,500, Dec 5 close $45,028 — $45,000 support broke, down 26% in
// a week, and the slide has not found a floor yet.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one exact price, no range, plus one sentence of reasoning that
// names the broken level, the fresh close below it and the flow behind it.
const LINE =
  "$40,000 at 00:00 UTC on 8 December 2026 — the $45,000 support broke on the quantum-computing selloff, BTC is down 26% in a week to $43,700 with Dec 5 closing at $45,028, and forced liquidations cascade price toward the $40,000 round number where dip buyers last stepped in.";

// The gate: 1 to 280 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-280 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
