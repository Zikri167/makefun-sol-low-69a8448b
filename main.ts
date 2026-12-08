import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";

const call = "$55.40 is SOL's 24h low";
const rejection = "rejected at $62.23 today";
const slip = "lows slipped $58.94 to $58.68";
const magnet = "Dec 6's $56.49 magnet pulls the next flush straight through it";
const entry = `${call}: ${rejection}, ${slip}, and ${magnet}.`;

if (entry.trim().length === 0 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1-180`);
}
if (!/^\$55\.40 is SOL's 24h low:/.test(entry)) {
  throw new Error("entry must open with the committed price");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);
