import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "You survived the Black Plague, two world wars, and disco — don't miss your kid's 9am soccer game; our sunscreen puts a vampire dad in the daylight photos, not the ashes.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
