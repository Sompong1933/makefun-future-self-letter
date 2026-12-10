// Letter to Your Future Self: One Crypto Lesson — make.fun entry.
// Writes one short letter (1-500 chars) to output/entry.txt:
// a letter to the writer's future self about ONE crypto lesson,
// anchored in ONE real moment, not an essay or a list of advice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Dear future me \u2014 remember the night you sold at 2 a.m. because three strangers " +
  "in a group chat typed SELL in all caps, then watched the chart climb back by breakfast " +
  "while your cold noodles sat untouched? That was the last time a red candle got your vote. " +
  "Check the chain, not the chat. Let the noise starve. " +
  "\u2014 Past you, still learning.";

const outDir = join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
console.log(`wrote output/entry.txt (${LETTER.length} chars)`);
