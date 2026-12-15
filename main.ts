import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const candidates = [
  ...new Set([
    join(process.cwd(), "golden-sofa.png"),
    join(dirname(process.argv[1] || "."), "golden-sofa.png"),
  ]),
];
const src = candidates.find((p) => existsSync(p));
if (!src) throw new Error("golden-sofa.png not found");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")} (${statSync(src).size} bytes)`);
