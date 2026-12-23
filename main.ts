import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm not broken. I'm parked between 6 and 7 until the twins on 7 apologize for pressing all twelve of my buttons and calling it a piano.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
