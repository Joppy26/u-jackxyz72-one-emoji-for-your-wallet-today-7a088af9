import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one emoji, one character, written exactly as-is.
const entry = "🫠";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
