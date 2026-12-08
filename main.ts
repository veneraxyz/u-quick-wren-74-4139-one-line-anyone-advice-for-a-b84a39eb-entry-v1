import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Empty one drawer tonight and leave it empty for a week; you don't have to replace everything that ends.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
