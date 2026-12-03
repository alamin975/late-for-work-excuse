import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my cat sat on my laptop and submitted my resignation, so I spent the morning un-submitting it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf-8");
