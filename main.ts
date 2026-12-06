import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const betrayal = "My Wi-Fi aced 14 straight speed tests";
const consequence = "drop all three of my final-round interviews";
const motive = "like it was allergic to employment";
const roast = `${betrayal}, only to ${consequence} ${motive}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const characterCount = [...roast].length;
const isBlank = roast.trim().length === 0;
if (isBlank || characterCount > 180) {
  throw new Error(`Roast must be non-blank and 1-180 characters; got ${characterCount}.`);
}

writeFileSync(join(outputDirectory, "entry.txt"), roast, "utf8");
