// Indonesia in One Line — entry program.
// Writes exactly one line (max 280 chars) promoting Indonesia to /output/entry.txt.
// No dependencies, no network, no input files: the entry is a constant.
// The gate requires 1–280 UTF-8 characters, not only whitespace; this line is 169.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 2 a.m. in Padang, a warung auntie spoons rendang over rice still steaming from the pot — Indonesia doesn't ask you to visit, it just feeds you first. Book the flight.";

// Keep the output byte-exact: the line plus exactly one trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
