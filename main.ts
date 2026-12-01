// Donut Duel: 1 kg high-protein donuts.
// A beginner-proof recipe for a full kilo of strong flour. Every amount is
// weighed, every step timed, and the oil stays hot enough that the donuts
// come out crisp outside and pillowy inside instead of greasy. Two glazes
// finish it: plain vanilla for the classic ring, dark chocolate for the
// richer one. The poke test is the only proof check a beginner needs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS

Mix 1000g high-protein flour, 12g instant yeast, 90g sugar and 18g salt. Add 400ml warm milk, 2 eggs and 80g melted butter. Knead 10 minutes until smooth and elastic. Rest 15 minutes, then prove 60 minutes until doubled and pillowy.

Roll to 1.5cm thick, cut 28 rings, prove 30 minutes more. Fry at 170-175C, 60-90 seconds a side, until deep gold and puffed. Drain on a wire rack, never on paper.

Glaze 1, vanilla: 150g icing sugar, 3 tbsp milk, 1 tsp vanilla. Glaze 2, chocolate: 100g dark chocolate melted with 40g butter. Dip while warm.

Tips: keep the oil at 170-175C, too cool and the donuts drink oil. Poke test: a dent that springs back slowly means ready to fry. Rest the dough 15 minutes before rolling so the strong flour relaxes and the rings hold their shape. Eat warm, while the glaze is still soft.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`recipe must be 1-1000 chars, got ${text.length}`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
