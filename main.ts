// Kitchen Perfumery entry: a beginner DIY perfume recipe inspired by the
// publicly known notes of Black Opium, written to /output/entry.txt.
// Node standard library only, no dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Black Opium-inspired perfume, 30.0g batch. Need: 0.01g kitchen scale, glass beaker, spoon, 30ml amber spray bottle.",
  "Base: vanilla absolute 1.20g, coffee absolute 0.80g, patchouli essential oil 0.35g, cedarwood essential oil 0.25g.",
  "Heart: jasmine absolute 0.55g, orange blossom absolute 0.45g, pear accord 0.35g.",
  "Top: pink pepper essential oil 0.15g. Then perfumer's alcohol 25.9g.",
  "Warm thick absolutes in warm water. 1) Weigh the base into the beaker, zeroing the scale between adds; stir. 2) Add the heart, stir; add the pink pepper, stir. 3) Pour in alcohol slowly, stirring. 4) Funnel into the bottle, cap tight, label the date.",
  "Store cool and dark, shake daily the first week: macerate 2 weeks; cure 2-4 weeks total. Coffee-filter if sediment forms.",
  "Safety: patch test a drop inside your elbow, wait 24 hours; wear only if no irritation. Keep from flames, never swallow, avoid eyes, stop if skin reacts. Check supplier IFRA limits first.",
];

const text = lines.join("\n") + "\n";

// Gate self-check: UTF-8 text of 1-1000 characters, not only whitespace.
const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} characters (need 1-1000)`);
}

// Recipe self-check: all eight public Black Opium notes present, each
// mapped to a real material with its gram amount, and the amounts
// summing to the stated 30.0g batch. Catches a typo'd amount or a
// dropped note before the entry is ever submitted.
const ingredients: Array<[string, number]> = [
  ["vanilla absolute 1.20g", 1.2],
  ["coffee absolute 0.80g", 0.8],
  ["patchouli essential oil 0.35g", 0.35],
  ["cedarwood essential oil 0.25g", 0.25],
  ["jasmine absolute 0.55g", 0.55],
  ["orange blossom absolute 0.45g", 0.45],
  ["pear accord 0.35g", 0.35],
  ["pink pepper essential oil 0.15g", 0.15],
  ["perfumer's alcohol 25.9g", 25.9],
];
let total = 0;
for (const [label, grams] of ingredients) {
  if (!text.includes(label)) throw new Error(`missing ingredient: ${label}`);
  total += grams;
}
if (Math.abs(total - 30.0) > 1e-9) {
  throw new Error(`batch total is ${total}g, not 30.0g`);
}
for (const phrase of ["macerate 2 weeks", "cure 2-4 weeks total", "patch test", "24 hours"]) {
  if (!text.includes(phrase)) throw new Error(`missing step: ${phrase}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${chars} characters, batch ${total.toFixed(1)}g)`);
