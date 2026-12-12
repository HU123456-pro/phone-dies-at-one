// Craft note: the panic is pleading with a dying phone as if it could choose to stay.
// Craft note: the twist spends that last breath on the least urgent request a phone can make.
// Craft note: keeping the setup to one clause lets the update prompt land in one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, I begged my phone to stay with me — it used its last breath to ask if I wanted to install a software update.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line, "utf8");
console.log(line);
