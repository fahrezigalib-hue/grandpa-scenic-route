import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I told the doctor I walk five miles a day. He asked where. I said to the fridge and back, but I take the scenic route past the cookies.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
