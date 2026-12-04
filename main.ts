import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Next week, your wallet's only green notification is your phone's low-battery warning.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, one
// line of at most 20 words. Fail loudly here rather than ship an entry
// the sealed scorer would reject unseen.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
  throw new Error(`horoscope is ${HOROSCOPE.length} chars, outside 1-140`);
}
if (HOROSCOPE.split(/\s+/).length > 20) {
  throw new Error("horoscope exceeds 20 words");
}
if (/\n/.test(HOROSCOPE)) {
  throw new Error("horoscope must be a single line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
