// Bitcoin Closing Price on 7 December — make.fun entry.
// A deterministic program: it writes one exact Bitcoin price call plus
// one sentence of reasoning to /output/entry.txt. No input, no network,
// no randomness, no environment secrets.
import { mkdirSync, writeFileSync } from "node:fs";

// Price basis at build time (7 Dec 2026 ~07:55 UTC, live CoinGecko):
// BTC $47,800, +8.6% in 24h, rebounding off the 6 Dec low near $43,943.
// The call sits just above the $48,000 level the bounce is pushing through,
// so the number follows from the mechanism the sentence names.
const ENTRY =
  "Bitcoin closes 7 December at $48,214. The rebound off the $43,943 low keeps pushing through $48,000 as shorts cover into the daily close.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
