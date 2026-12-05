import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI apologized for the joke, cited three sources, and offered it again as a table.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${line}\n`, "utf8");
