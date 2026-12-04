import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one comedic line, spoken in the voice of a WiFi
// router explaining why it dropped the connection at exactly the wrong
// moment. Winner of a 10-candidate head-to-head judged on the brief:
// the router's excuse, a real turn, a personality, fresh, no setup.
const line =
  "Your laptop was flirting with the neighbor's router, so I dropped the connection out of pure jealousy.";

// The gate only accepts 1–140 characters: fail loudly in dev instead of
// silently shipping an invalid entry.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
