import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "You have missed your turn. Don't worry, so have I.", "utf8");
// Revision note: the device admits the miss too — that shared fault is the joke.
