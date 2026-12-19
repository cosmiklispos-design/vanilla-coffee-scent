import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Velvet Vanilla-Coffee Room Scent (simmer pot, 2 hours)
You need: 600 ml water, 3 tbsp whole coffee beans, lightly cracked, 1 vanilla pod split lengthwise (or 2 tsp vanilla extract), 1 cinnamon stick, 3 strips orange peel, 1 tsp cocoa powder, 1 tbsp brown sugar, and a pinch of salt.
Method: Add everything except the extract to a saucepan. Bring just to a boil, then lower to the lowest simmer, uncovered, for 20 minutes. Stir once; top up with hot water when the level drops by a third, and never let it boil dry.
Scent: balanced and warm - espresso softened by creamy vanilla, with cinnamon and orange glowing at the edges like a hotel lobby at dusk. If using extract, stir it in off the heat. Cool, strain, refrigerate up to 3 days, and re-simmer once. Never leave it simmering unattended.`;

// Fail loudly before writing if a future edit breaks the 1-800 gate,
// instead of silently producing an ineligible entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 800) {
  throw new Error(`entry is ${charCount} characters; gate is 1-800`);
}

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
  writeFileSync(out, entry, "utf8");
}
console.log(`wrote ${out} (${charCount} characters)`);
