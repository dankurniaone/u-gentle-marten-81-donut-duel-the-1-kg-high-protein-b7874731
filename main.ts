// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Every amount was worked out in baker's percentages for 1 kg of flour:
// milk + eggs give 60% hydration, yeast 1.4%, salt 1.8%, sugar 12%,
// butter 10%. Total dough is about 1.85 kg, about 30 donuts of 60 g.
const RECIPE = `1 KG HIGH-PROTEIN DONUTS — crisp outside, cloud-soft inside. Makes 30.

DOUGH
1 kg bread flour, 14 g instant yeast, 120 g sugar, 18 g salt, 2 eggs (100 g), 500 ml milk at 35°C, 100 g butter.

METHOD
1. Mix flour, yeast, sugar, salt. Add eggs and milk; stir to a shaggy dough. Rest 30 min to relax the strong flour.
2. Knead 8–10 min, working butter in bit by bit, until paper-thin without tearing.
3. Cover; rise 60–90 min at 26°C until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings. Rise 30–40 min until puffy; a poke springs back slowly.
5. Fry in 1 L oil at 175°C, 60–90 sec a side, until deep golden. Drain on a rack.

TOPPINGS
Vanilla glaze: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm.
Cinnamon sugar: toss hot donuts in 100 g sugar + 2 tsp cinnamon.

TIPS
1. Oil below 170°C soaks in — hold 175°C with a thermometer.
2. Under-proved donuts stay dense; wait for the slow spring-back.
3. Fry 3–4 at a time; crowding cools the oil and makes them greasy.`;

function main(): void {
  const text = RECIPE.trim() + "\n";
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars} characters)`);
}

main();
